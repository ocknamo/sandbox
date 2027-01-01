/**
 * The ranking, kept on Nostr relays, and the login to write to it.
 *
 * Everyone has one record: an addressable event that a faster run replaces. The
 * ranking is all of them, sorted here. There is no server, so nothing stops a
 * made-up record but the signature under it.
 *
 * Kind 30762 is in no NIP. It is what Gamestr (https://gamestr.io/developers)
 * collects game scores from, and the tags are the ones it documents for scores
 * that players sign themselves. NIP-78 is for data only its author should see.
 *
 * Heavy, and only for those who open the ranking: import it dynamically.
 */
import { createKeytten, type Keytten } from "keytten";
import type { Event, EventTemplate } from "nostr-tools";
import { npubEncode } from "nostr-tools/nip19";
import { SimplePool } from "nostr-tools/pool";
import { TAG, URL_, parseRun, type Run } from "./score";

const KIND = 30762;
const GAME = "hitsuji-kegari-2027";
const idOf = (pubkey: string) => `${GAME}:${pubkey}:default`;
const tag = (e: Event, name: string) => e.tags.find(([k]) => k === name)?.[1];
const LOCAL = ["localhost", "127.0.0.1"].includes(location.hostname);
/** For tests: `?relay=ws://localhost:…`, on this machine only. */
const only = LOCAL ? new URLSearchParams(location.search).get("relay") : null;
const RELAYS = only
  ? [only]
  : ["wss://yabu.me", "wss://relay.damus.io", "wss://nos.lol", "wss://relay.nostr.wirednet.jp", "wss://x.kojira.io", "wss://nostr.mom"];
const PROFILES = only ? [only] : ["wss://directory.yabu.me", "wss://purplepag.es", "wss://yabu.me", "wss://relay.damus.io"];
const WAIT = 5000;

const pool = new SimplePool();

export interface Profile { name: string; picture?: string }
export interface Entry extends Run { pubkey: string; at: number }

/** The newest event of each author. */
function newest(events: Event[]) {
  const by = new Map<string, Event>();
  for (const e of events) if (e.created_at > (by.get(e.pubkey)?.created_at ?? -1)) by.set(e.pubkey, e);
  return by;
}

/** An empty answer must mean that there is nothing, not that nobody was there. */
async function connected() {
  const tries = await Promise.allSettled(RELAYS.map((r) => pool.ensureRelay(r, { connectionTimeout: WAIT })));
  if (!tries.some((t) => t.status === "fulfilled")) throw new Error("リレーにつながりませんでした。");
}

async function records(authors?: string[]): Promise<Entry[]> {
  await connected();
  const events = await pool.querySync(RELAYS, { kinds: [KIND], "#i": [URL_], ...(authors ? { authors } : {}), limit: 500 }, { maxWait: WAIT });
  const soon = Date.now() / 1000 + 600;
  const mine = events.filter((e) => e.kind === KIND && e.created_at < soon && tag(e, "d") === idOf(e.pubkey) && tag(e, "game") === GAME);
  return [...newest(mine).values()].flatMap((e) => {
    const run = parseRun(tag(e, "score"), tag(e, "sheep"), tag(e, "feats"));
    return run ? [{ ...run, pubkey: e.pubkey, at: e.created_at }] : [];
  });
}

export const sorted = (entries: Entry[]) => entries.sort((a, b) => a.ms - b.ms || a.at - b.at);
export const ranking = async () => sorted(await records());

const known = new Map<string, Profile>();
export async function profiles(pubkeys: string[]): Promise<Map<string, Profile>> {
  const authors = pubkeys.filter((p) => !known.has(p));
  if (authors.length) {
    const found = newest(await pool.querySync(PROFILES, { kinds: [0], authors }, { maxWait: WAIT }));
    for (const [pubkey, e] of found) {
      try {
        const { name, display_name, picture } = JSON.parse(e.content) as Record<string, unknown>;
        const text = [display_name, name].find((v): v is string => typeof v === "string" && v.trim() !== "");
        const safe = typeof picture === "string" && picture.startsWith("https://");
        if (text) known.set(pubkey, { name: text.trim().slice(0, 40), ...(safe ? { picture } : {}) });
      } catch {
        // Not a profile. The npub will do.
      }
    }
  }
  return known;
}

export const npub = (pubkey: string) => npubEncode(pubkey);

// ---- the account ----

/** Other pages share this origin, so the name has to be this game's own. */
export const LOGIN_KEY = "hitsuji:keytten:";
let keytten: Keytten | undefined;

/** `follow` hears of every change of account; the pubkey is empty while there is none. */
export function login(follow: (pubkey: string) => void) {
  if (keytten) return keytten;
  keytten = createKeytten({
    appName: TAG,
    storagePrefix: LOGIN_KEY,
    methods: ["nip07", "nosskey", "nip46", "nsec"],
    permissions: ["sign_event:1", `sign_event:${KIND}`],
    locale: "ja",
    theme: "light",
    colors: { background: "#fff3dc", accent: "#b3261e" },
    getProfile: async (pubkey) => (await profiles([pubkey])).get(pubkey) ?? null,
    ...(only ? { publishNewAccount: false as const } : {}),
  });
  keytten.session.subscribe((s) => follow(s.pubkey));
  return keytten;
}

const REASONS: Record<string, string> = {
  not_logged_in: "ログインしてください。",
  session_changed: "途中でアカウントが変わりました。もう一度試してください。",
  identity_mismatch: "拡張機能や署名アプリで、別のアカウントが選ばれています。",
  signer_unavailable: "拡張機能や署名アプリにつながりません。",
  declined: "署名が断られました。",
  timeout: "署名の返事がありませんでした。",
};
export function reason(e: unknown) {
  const { code = "", message = "" } = (e ?? {}) as { code?: string; message?: string };
  return REASONS[code] ?? (message || "うまくいきませんでした。");
}

async function send(relays: string[], event: EventTemplate) {
  if (!keytten) throw new Error(REASONS.not_logged_in);
  const signed = await keytten.signEvent(event);
  const late = new Promise<never>((_, no) => setTimeout(() => no(new Error("timeout")), WAIT * 2));
  const sent = await Promise.allSettled(pool.publish(relays, signed).map((p) => Promise.race([p, late])));
  const ok = sent.filter((s) => s.status === "fulfilled").length;
  if (!ok) throw new Error("どのリレーにも届きませんでした。時間をおいて試してください。");
  return `${ok}/${relays.length} のリレーに届きました。`;
}

const now = () => Math.floor(Date.now() / 1000);

/** Puts a run in the ranking, unless a faster one of the same account is there. */
export async function enter(run: Run, pubkey: string) {
  const [old] = await records([pubkey]);
  if (old && old.ms <= run.ms) return { said: old.ms === run.ms ? "この記録は登録済みです。" : "前の記録のほうが速いので、そのままにしました。", entry: old };
  const at = Math.max(now(), (old?.at ?? 0) + 1);
  const { ms, sheep, feats } = run;
  const said = await send(RELAYS, {
    kind: KIND, created_at: at, content: "",
    tags: [
      ["d", idOf(pubkey)], ["game", GAME], ["i", URL_], ["k", "web"], ["p", pubkey], ["state", "active"],
      ["score", String(ms)], ["duration", String(Math.floor(ms / 1000))], ["sheep", String(sheep)], ["feats", String(feats)],
      ["alt", `${TAG}の記録`],
    ],
  });
  return { said: `ランキングに登録しました。${said}`, entry: { ms, sheep, feats, pubkey, at } };
}

/** An ordinary note. It also goes where the author's followers look (NIP-65). */
export async function post(text: string, pubkey: string) {
  const list = newest(await pool.querySync(PROFILES, { kinds: [10002], authors: [pubkey] }, { maxWait: WAIT })).get(pubkey);
  const own = only ? [] : (list?.tags ?? []).flatMap(([k, url, mode]) => (k === "r" && url?.startsWith("wss://") && mode !== "read" ? [url] : []));
  const relays = [...new Set([...own.slice(0, 6), ...RELAYS].map((u) => u.replace(/\/+$/, "")))];
  const tags = [...(text.includes(`#${TAG}`) ? [["t", TAG]] : []), ...(text.includes(URL_) ? [["r", URL_]] : [])];
  return `投稿しました。${await send(relays, { kind: 1, created_at: now(), content: text, tags })}`;
}
