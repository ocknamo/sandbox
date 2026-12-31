/**
 * The page: two stacked canvases, and the few things a canvas cannot do by itself.
 *
 * Everything on screen can be shorn, so everything on screen is pixels the
 * engine owns. What is left for the DOM is the loading line and a real
 * <button> behind the painted one, for the keyboard and for screen readers.
 * It follows the painted button: shear that away and this one goes too.
 */
import { Show, css, effect, onCleanup, onMount, signal } from "@kanabun/core";
import { probe, start } from "./engine";
import { TITLE } from "./stages";
import { action, focused, save } from "./state";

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
    <div class={page}>
      <canvas ref={(el: Element) => (fur = el as HTMLCanvasElement)} aria-hidden="true" />
      <canvas
        ref={(el: Element) => (canvas = el as HTMLCanvasElement)}
        role="img"
        aria-label="ヒツジの毛を刈るゲーム"
      />
      <Show when={() => action() !== null}>
        <button
          type="button"
          onClick={() => action.peek()?.run()}
          onFocus={() => focused.set(true)}
          onBlur={() => focused.set(false)}
        >
          {() => action()?.label ?? ""}
        </button>
      </Show>
      <Show when={() => !ready()}>
        <p>メェ…</p>
      </Show>
    </div>
  );
}
