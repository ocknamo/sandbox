/**
 * The page: two stacked canvases, and the few things a canvas cannot do by itself.
 *
 * Everything on screen can be shorn, so everything on screen is pixels the
 * engine owns. What is left for the DOM is the loading line and a real
 * <button> behind each painted one, for the keyboard and for screen readers.
 * Shear a painted button away and its real one goes too.
 */
import { For, Show, css, effect, onCleanup, onMount, signal } from "@kanabun/core";
import { Board } from "./Board";
import { probe, start } from "./engine";
import { TITLE } from "./stages";
import { actions, focused, save } from "./state";

const page = css`
  position: relative;
  height: 100%;

  canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    cursor: none;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
  }

  button {
    position: absolute;
    left: 0;
    top: 0;
    width: 1px;
    height: 1px;
    padding: 0;
    border: 0;
    overflow: hidden;
    clip-path: inset(50%);
  }

  p {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    margin: 0;
    font: 24px/1 sans-serif;
  }
`;

export function App() {
  const ready = signal(false);
  // The name on the browser's tab is shorn along with the one on the title screen.
  // Not <Title>: it adds a second <title>, and the one in index.html would win.
  effect(() => {
    const { gone } = save();
    document.title = [...TITLE].filter((_, i) => !gone[`t${i}`]).join("") || "メェ";
  });
  let fur: HTMLCanvasElement | undefined;
  let canvas: HTMLCanvasElement | undefined;
  let stop: (() => void) | undefined;

  onMount(() => {
    if (canvas && fur) stop = start(canvas, fur, () => ready.set(true));
    Object.assign(window, { hitsuji: probe });
  });
  onCleanup(() => stop?.());

  return (
    <>
    <div class={page}>
      <canvas ref={(el: Element) => (fur = el as HTMLCanvasElement)} aria-hidden="true" />
      <canvas
        ref={(el: Element) => (canvas = el as HTMLCanvasElement)}
        role="img"
        aria-label="ヒツジの毛を刈るゲーム"
      />
      <For each={() => actions()}>
        {(a) => (
          <button type="button" onClick={a.run} onFocus={() => focused.set(a)} onBlur={() => focused.set(null)}>
            {a.label}
          </button>
        )}
      </For>
      <Show when={() => !ready()}>
        <p>メェ…</p>
      </Show>
    </div>
    <Board />
    </>
  );
}
