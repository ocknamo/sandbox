/**
 * The ranking and the sharing: plain DOM over the canvas, and the one part of
 * the page that cannot be shorn. It is offered on the title and after a finish.
 */
import { For, Show, computed, css, effect, onCleanup, onMount, signal } from "@kanabun/core";
import type * as Nostr from "./nostr";
import { FEAT_COUNT, boast, clock, rankOf, type Run } from "./score";
import { finished, save, scene } from "./state";

const SHOWN = 100;

const look = css`
  position: absolute;
  inset: 0;
  pointer-events: none;
  color: #2a1230;
  font: 15px/1.6 system-ui, "Hiragino Sans", "Noto Sans JP", sans-serif;

  > * {
    pointer-events: auto;
  }
  button {
    font: 15px/1.2 "Dela Gothic One", system-ui, sans-serif;
    color: #2a1230;
    background: #ffd84f;
    border: 3px solid #a3562b;
    border-radius: 12px;
    padding: 9px 15px;
    cursor: pointer;
  }
  button:hover {
    background: #ffe37d;
  }
  button:disabled {
    opacity: 0.55;
    cursor: default;
  }
  :focus-visible {
    outline: 3px solid #b3261e;
    outline-offset: 2px;
  }
  .open {
    position: absolute;
    right: 10px;
    bottom: calc(10px + env(safe-area-inset-bottom));
    padding: 6px 11px;
    font-size: 13px;
  }
  .open.done {
    /* Right above もう一回, and louder than it. */
    right: auto;
    bottom: auto;
    left: 50%;
    top: 76.5%;
    translate: -50% -50%;
    padding: 0.5em 1.2em;
    font-size: min(25px, 4.3vh);
    white-space: nowrap;
    color: #fff3dc;
    background: #d5352b;
    border: 4px solid #ffd84f;
    border-radius: 18px;
    box-shadow: 0 5px 0 #7d1a14;
  }
  .open.done:hover {
    background: #e8473c;
  }
  .veil {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    padding: 12px;
    background: rgb(20 8 28 / 0.6);
  }
  .panel {
    box-sizing: border-box;
    width: min(460px, 100%);
    max-height: 100%;
    overflow: auto;
    overscroll-behavior: contain;
    padding: 18px;
    background: #fff3dc;
    border: 5px solid #a3562b;
    border-radius: 20px;
  }
  header,
  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }
  header {
    justify-content: space-between;
  }
  h2,
  h3 {
    margin: 0;
    font: 22px/1.3 "Dela Gothic One", system-ui, sans-serif;
  }
  h3 {
    font-size: 16px;
  }
  section {
    margin-top: 14px;
    padding-top: 14px;
    border-top: 2px dashed #d8b98a;
  }
  .plain {
    background: none;
    border-color: #d8b98a;
  }
  .run {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-top: 10px;
  }
  .rank {
    font: 58px/1 "Dela Gothic One", system-ui, sans-serif;
    color: #b3261e;
  }
  .run strong {
    display: block;
    font: 24px/1.2 "Dela Gothic One", system-ui, sans-serif;
  }
  p {
    margin: 8px 0;
  }
  .small {
    font-size: 13px;
    color: #6b4a3a;
  }
  .news {
    position: sticky;
    bottom: -18px;
    margin: 14px -18px -18px;
    padding: 12px 18px;
    background: #ffe9a6;
    border-top: 2px solid #a3562b;
  }
  .bad {
    color: #a31515;
  }
  pre {
    margin: 8px 0;
    padding: 9px;
    font: inherit;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    background: #fffaf0;
    border-radius: 10px;
  }
  label {
    display: block;
    margin-top: 12px;
  }
  textarea {
    box-sizing: border-box;
    width: 100%;
    margin: 4px 0 8px;
    padding: 9px;
    font: inherit;
    font-size: 16px;
    color: inherit;
    background: #fffaf0;
    border: 2px solid #d8b98a;
    border-radius: 10px;
    resize: vertical;
  }
  ol {
    margin: 8px 0 0;
    padding: 0;
    list-style: none;
  }
  li {
    display: grid;
    grid-template-columns: 2.2em 28px minmax(0, 1fr) auto;
    align-items: center;
    gap: 8px;
    padding: 5px 6px;
    border-radius: 8px;
  }
  li.me {
    background: #ffe9a6;
  }
  li b {
    text-align: right;
    font: 16px/1 "Dela Gothic One", system-ui, sans-serif;
  }
  li img,
  li i {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    object-fit: cover;
    background: #e6cfa6;
  }
  li a {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: inherit;
  }
  li span {
    text-align: right;
    font-variant-numeric: tabular-nums;
  }
`;

type Net = typeof Nostr;
interface Line { place: number; who: Nostr.Entry; me: boolean; name: string; picture?: string }

export function Board() {
  const open = signal(false);
  const offered = () => finished() || scene() === "title";

  return (
    <div class={look}>
      <Show when={() => offered() && !open()}>
        <button type="button" class={() => (finished() ? "open done" : "open")} onClick={() => open.set(true)}>
          {() => (finished() ? "記録・共有" : "ランキング")}
        </button>
      </Show>
      <Show when={open}>
        {/* A function, so that it is made only when it is shown. */}
        {() => <Panel close={() => open.set(false)} />}
      </Show>
    </div>
  );
}

function Panel(props: { close: () => void }) {
  let net: Net | undefined;
  let gone = false;
  const { last, top } = save.peek();
  /** After a finish it is about that run; from the title, about the best one. */
  const run: Run | null = finished.peek() ? last : (top ?? last);
  const entries = signal<Nostr.Entry[] | null>(null);
  const names = signal<Map<string, Nostr.Profile>>(new Map());
  const pubkey = signal("");
  const busy = signal(false);
  const said = signal("");
  const bad = signal("");
  const trouble = signal("");
  /** Anything the player wants to say. It goes above the result. */
  const word = signal("");

  const lines = computed((): Line[] => {
    const me = pubkey();
    const who = names();
    const all = (entries() ?? []).map((e, i) => {
      const p = who.get(e.pubkey);
      return { place: i + 1, who: e, me: e.pubkey === me, name: p?.name ?? `${net!.npub(e.pubkey).slice(0, 12)}…`, picture: p?.picture };
    });
    return all.filter((l) => l.place <= SHOWN || l.me);
  });

  const load = async () => (net ??= await import("./nostr"));
  const name = async (pubkeys: string[]) => {
    const found = await net!.profiles(pubkeys);
    if (!gone) names.set(new Map(found));
  };
  const session = async () => (await load()).login((p) => {
    pubkey.set(p);
    if (p) void name([p]).catch(() => {});
  });

  async function refresh() {
    trouble.set("");
    entries.set(null);
    try {
      const list = await (await load()).ranking();
      if (gone) return;
      entries.set(list);
      void name(list.slice(0, SHOWN).map((e) => e.pubkey)).catch(() => {});
    } catch (e) {
      trouble.set(net ? net.reason(e) : "読み込めませんでした。");
    }
  }

  /** Runs one thing at a time, and says how it went. */
  async function attempt(job: () => Promise<string>) {
    if (busy.peek()) return;
    busy.set(true);
    said.set("");
    bad.set("");
    try {
      said.set(await job());
    } catch (e) {
      bad.set(net ? net.reason(e) : "読み込めませんでした。通信を確かめてください。");
    } finally {
      busy.set(false);
    }
  }
  /** The account to sign with, after a login if there is none. Null when that was called off. */
  async function account() {
    const keytten = await session();
    await keytten.restore();
    if (!keytten.session.value.isAuthenticated) await keytten.open();
    return keytten.session.value.pubkey || null;
  }

  const enter = () => attempt(async () => {
    const best = save.peek().top ?? run!;
    const me = await account();
    if (!me) return "";
    const { said, entry } = await net!.enter(best, me);
    const others = (entries.peek() ?? []).filter((e) => e.pubkey !== me);
    if (entries.peek()) entries.set(net!.sorted([...others, entry]));
    void name([me]).catch(() => {});
    return said;
  });
  const post = () => attempt(async () => {
    const me = await account();
    return me ? net!.post([word.peek().trim(), boast(run!)].filter(Boolean).join("\n\n"), me) : "";
  });
  const copy = () => attempt(async () => {
    await navigator.clipboard.writeText(boast(run!)).catch(() => {
      // Not every browser lets a page write there; the old way works in more of them.
      getSelection()?.selectAllChildren(result!);
      if (!document.execCommand("copy")) throw new Error("コピーできませんでした。結果を選んでコピーしてください。");
    });
    return "コピーしました。";
  });

  let result: HTMLElement | undefined;
  let panel: HTMLElement | undefined;
  const back = document.activeElement;
  const key = (e: KeyboardEvent) => {
    // A login dialog in front of this one closes itself first.
    if (e.key === "Escape" && !e.defaultPrevented && !busy.peek()) props.close();
  };
  onMount(() => {
    panel?.focus();
    addEventListener("keydown", key);
    void refresh();
    if (Object.keys(localStorage).some((k) => k.startsWith("hitsuji:keytten:"))) void session().then((k) => k.restore()).catch(() => {});
  });
  onCleanup(() => {
    gone = true;
    removeEventListener("keydown", key);
    if (back instanceof HTMLElement) back.focus();
  });
  effect(() => {
    // Leaving the scene it was opened on closes it.
    if (!finished() && scene() !== "title") props.close();
  });

  return (
    <div class="veil" onClick={(e: Event) => e.target === e.currentTarget && !busy.peek() && props.close()}>
      <div class="panel" role="dialog" aria-modal="true" aria-label="記録とランキング" tabindex={-1} ref={(el: Element) => (panel = el as HTMLElement)}>
        <header>
          <h2>{run ? (finished.peek() ? "こんかいの記録" : "自己ベスト") : "ランキング"}</h2>
          <button type="button" class="plain" onClick={() => props.close()}>とじる</button>
        </header>
        <Show when={() => run}>
          {() => (
            <>
              <div class="run">
                <div class="rank" aria-label={`ランク${rankOf(run!.ms)}`}>{rankOf(run!.ms)}</div>
                <div>
                  <strong>{clock(run!.ms)}</strong>
                  {`${run!.sheep}匹 / 実績 ${run!.feats}/${FEAT_COUNT}`}
                </div>
              </div>
              <section>
                <h3>共有</h3>
                <pre ref={(el: Element) => (result = el as HTMLElement)}>{boast(run!)}</pre>
                <button type="button" class="plain" disabled={busy} onClick={copy}>結果をコピー</button>
                <label>
                  ひとこと（なくてもOK）
                  <textarea rows={2} maxlength={500} onInput={(e: Event) => word.set((e.target as HTMLTextAreaElement).value)} />
                </label>
                <button type="button" disabled={busy} onClick={post}>Nostrに投稿</button>
              </section>
            </>
          )}
        </Show>
        <section>
          <div class="row">
            <h3>ランキング</h3>
            <span class="small">{() => {
              const all = entries();
              const mine = all?.findIndex((e) => e.pubkey === pubkey()) ?? -1;
              return all ? `${all.length}人${mine >= 0 ? `中 ${mine + 1}位` : ""}` : "";
            }}</span>
          </div>
          <Show when={() => run} fallback={<p class="small">最後まで遊ぶと登録できます。</p>}>
            <div class="row">
              <button type="button" disabled={busy} onClick={enter}>自己ベストを登録</button>
              <span class="small">名前と記録が公開されます</span>
            </div>
          </Show>
          <Show when={() => pubkey()}>
            {() => (
              <div class="row small">
                {() => `${names().get(pubkey())?.name ?? `${net!.npub(pubkey()).slice(0, 12)}…`} でログイン中`}
                <button type="button" class="plain" disabled={busy} onClick={() => attempt(async () => { await (await session()).openAccount(); return ""; })}>アカウント</button>
              </div>
            )}
          </Show>
          <Show when={() => !entries() && !trouble()}><p class="small">読み込み中…</p></Show>
          <Show when={trouble}>
            <p class="bad">{trouble}</p>
            <button type="button" class="plain" onClick={() => void refresh()}>もう一度読み込む</button>
          </Show>
          <Show when={() => entries()?.length === 0}><p class="small">まだ誰もいません。</p></Show>
          <ol>
            <For each={lines}>
              {(l) => (
                <li class={l.me ? "me" : ""}>
                  <b>{l.place}</b>
                  {l.picture ? <img src={l.picture} alt="" loading="lazy" referrerpolicy="no-referrer" onError={(e: Event) => (e.target as Element).replaceWith(document.createElement("i"))} /> : <i />}
                  <a href={`https://njump.me/${net!.npub(l.who.pubkey)}`} target="_blank" rel="noopener noreferrer">{l.name}</a>
                  <span>{`${clock(l.who.ms)}　${rankOf(l.who.ms)}`}</span>
                </li>
              )}
            </For>
          </ol>
        </section>
        <div class={() => (said() || bad() || busy() ? "news" : "")} role="status">
          <Show when={busy}>…</Show>
          {said}
          <Show when={bad}><span class="bad">{bad}</span></Show>
        </div>
      </div>
    </div>
  );
}
