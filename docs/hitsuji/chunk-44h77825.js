import{l,o,w}from"./chunk-8qdwd668.js";var r=l('<span class="skeleton svelte-xetv0s" aria-hidden="true"></span>'),v={hash:"svelte-xetv0s",code:`.skeleton.svelte-xetv0s {display:inline-block;width:100%;height:100%;vertical-align:middle;background:var(--line);border-radius:inherit;
        animation:
            svelte-xetv0s-appear 200ms ease-out 200ms backwards,
            svelte-xetv0s-pulse 1200ms ease-in-out 400ms infinite alternate;}

    @keyframes svelte-xetv0s-appear {
        from {
            opacity: 0;
        }
    }

    @keyframes svelte-xetv0s-pulse {
        to {
            opacity: 0.4;
        }
    }

    @media (prefers-reduced-motion: reduce) {.skeleton.svelte-xetv0s {
            animation: svelte-xetv0s-appear 1ms 200ms backwards;}
    }`};function Ee(e){w(e,v);var t=r();o(e,t)}var p=8000;function Xe(e,t){let s=!0,i=setTimeout(n,p);function a(){s=!1,clearTimeout(i)}function n(){if(!s)return;a(),t()}return e.then(n,n),a}
export{Ee,Xe};
