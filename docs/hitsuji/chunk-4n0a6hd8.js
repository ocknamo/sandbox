function xe(){let e=document.activeElement;while(e?.shadowRoot?.activeElement)e=e.shadowRoot.activeElement;return()=>{if(e instanceof HTMLElement&&e.isConnected)e.focus()}}
export{xe};
