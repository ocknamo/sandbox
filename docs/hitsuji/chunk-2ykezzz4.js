var Zr=Object.defineProperty;var C=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var Nn=(e,t,n)=>{for(var o in t)Zr(e,o,{get:t[o],set:n[o],enumerable:!0,configurable:!0})};var Po,$n,fn,j=(e,t)=>{for(var[n,o,r]of Po||[])for(var i=[e],a=globalThis,u=a.document,p,c,d,v,x;c=i.pop();)if(!$n[c]&&(d=o[c])){$n[c]=1;for(v=1;v<d.length;v++)i.push(r[d[v]]);if(!t&&c!==e&&(p=u&&u.head)){if(fn===void 0)fn=(v=u.querySelector("meta[property=csp-nonce]"))&&(v.nonce||v.getAttribute("nonce"))||"";if(x=u.createElement("link"),x.rel="modulepreload",x.crossOrigin="",fn)x.nonce=fn;x.href=new a.URL(d[0],n),p.appendChild(x)}}},ei=(e,t,n,o)=>{for(var r={},i=0;i<t.length;i++)r[t[i]]=n[i];(Po||=[]).push([e,r,t]),$n||={},j(t[o],1)};ei(import.meta.url,["2ykezzz4","saprqdf5","pmqqn1n0","vk3zac8k","hrgwctdh","d6trcwst","25z5sxd1","qz8g810g","ya1vzxfm","ze4r9s1x","mjr1bc09","bqg818nk","9221zm00","d1chjndd","4n0a6hd8","278m34zt","zqde5r15","340xn2nb","9tpnt3g6","z5p73b93"],[["./chunk-2ykezzz4.js"],["./chunk-saprqdf5.js",0,11],["./chunk-pmqqn1n0.js",13,0,11,14,15,16],["./chunk-vk3zac8k.js"],["./chunk-hrgwctdh.js",13,17,18,11,14,15,16],["./chunk-d6trcwst.js",17,18,11,16],["./chunk-25z5sxd1.js",11],["./chunk-qz8g810g.js",11],["./chunk-ya1vzxfm.js"],["./chunk-ze4r9s1x.js",15,16],["./chunk-mjr1bc09.js",14,15,16],["./chunk-bqg818nk.js",0],["./chunk-9221zm00.js",0],["./chunk-d1chjndd.js",18,11,16],["./chunk-4n0a6hd8.js"],["./chunk-278m34zt.js",16],["./chunk-zqde5r15.js"],["./chunk-340xn2nb.js",16],["./chunk-9tpnt3g6.js",16],["./chunk-z5p73b93.js",11]],0);
var ti=!1,Ho=new Set,ni=(e)=>console.warn(e),oi=ni,ri="kanabun [dev]: ";function ii(){return ti||globalThis.__KANABUN_DEV__===!0}function ot(e){if(!ii())return;if(Ho.has(e))return;Ho.add(e),oi(ri+e)}var Ct=0,Fo=1,Lt=2,rt=3,Ue=null,de=null,Wn=0,Un=!1,dn=[],si=1e6,pn=(e,t)=>e===t,ai=()=>!1;function Oo(e){if(!e||e.equals===void 0)return pn;if(e.equals===!1)return ai;return e.equals}class Pt{value;fn;observers=null;sources=null;collecting=null;color;isEffect;cleanups=null;owned=null;owner=null;context=null;equals;constructor(e,t,n,o){if(this.equals=n,this.isEffect=t,o){if(this.fn=e,this.value=void 0,this.color=Lt,de!==null)(de.owned??=[]).push(this),this.owner=de}else this.fn=null,this.value=e,this.color=Ct}read(){if(this.color===rt)return this.value;if(Ue!==null)(Ue.collecting??=[]).push(this);if(this.fn!==null)this.updateIfNecessary();return this.value}write(e){if(Ue!==null&&!Ue.isEffect)ot("a signal was written while a computed was evaluating. Derivations must "+"be pure (no side effects) — move the write into an effect or an "+"event handler.");if(this.equals(this.value,e))return;if(this.value=e,this.observers!==null)for(let t of this.observers)t.markStale(Lt)}markStale(e){if(this.color>=e)return;let t=this.color===Ct;if(this.color=e,t&&this.isEffect)Do(this);if(this.observers!==null)for(let n of this.observers)n.markStale(Fo)}updateIfNecessary(){if(this.color===Ct||this.color===rt)return;if(this.color===Fo&&this.sources!==null){for(let e of this.sources)if(e.updateIfNecessary(),this.color===Lt)break}if(this.color===Lt)this.update();this.color=Ct}update(){this.cleanNode();let e=Ue,t=de;Ue=this,de=this,this.collecting=[];let n,o,r=!1;try{n=this.fn()}catch(a){r=!0,o=a}finally{Ue=e,de=t}if(r){this.collecting=null,this.color=Ct,ui(o,this.owner);return}this.reconcileSources();let i=!this.equals(this.value,n);if(this.value=n,this.color=Ct,i&&this.observers!==null){for(let a of this.observers)if(a.color!==rt&&a.color<Lt)a.color=Lt}}reconcileSources(){let e=this.collecting;this.collecting=null;let t=[];for(let n of e)if(!t.includes(n))t.push(n);if(this.sources!==null){for(let n of this.sources)if(!t.includes(n))No(n,this)}for(let n of t)if(this.sources===null||!this.sources.includes(n))li(n,this);this.sources=t.length>0?t:null}disposeOwned(){if(this.owned===null)return;let e=this.owned;this.owned=null;for(let t=e.length-1;t>=0;t--)e[t].dispose()}runCleanups(){if(this.cleanups===null)return;let e=this.cleanups;this.cleanups=null;for(let t=e.length-1;t>=0;t--)e[t]()}cleanNode(){this.disposeOwned(),this.runCleanups()}dispose(){if(this.color===rt)return;if(this.cleanNode(),this.sources!==null){for(let e of this.sources)No(e,this);this.sources=null}this.observers=null,this.collecting=null,this.owner=null,this.color=rt}}function li(e,t){if(e.observers===null)e.observers=[t];else e.observers.push(t)}function No(e,t){let n=e.observers;if(n===null)return;let o=n.indexOf(t);if(o===-1)return;if(n[o]=n[n.length-1],n.pop(),n.length===0)e.observers=null}function Do(e){dn.push(e)}function zn(){if(Un)return;Un=!0;let e=0,t=0;try{while(e<dn.length){if(++t>si)throw Error("kanabun: effect flush did not stabilize — likely an effect that "+"writes a signal it also depends on (infinite update loop).");let n=dn[e++];if(n.color!==rt)n.updateIfNecessary()}}finally{dn.length=0,Un=!1}}function Vn(e,t){let n=de,o=Ue;de=e,Ue=null;try{return t()}finally{de=n,Ue=o}}function J(e,t){let n=new Pt(e,!1,Oo(t),!1),o=()=>n.read(),r=o;return r.set=(i)=>{if(n.write(i),Wn===0)zn()},r.update=(i)=>{if(n.write(i(n.value)),Wn===0)zn()},r.peek=()=>n.value,o}function Wt(e,t){let n=new Pt(e,!1,Oo(t),!0);return()=>n.read()}function Ae(e){if(de===null)ot("effect() was created outside any owner (createRoot/render). It won't be "+"disposed automatically — keep the returned disposer and call it, or "+"create the effect inside a root.");let t=new Pt(()=>{let n=e();if(typeof n==="function")(t.cleanups??=[]).push(n)},!0,pn,!0);if(Do(t),Wn===0)zn();return()=>t.dispose()}var _o=Symbol("error-handler");function ui(e,t){for(let n=t;n!==null;n=n.owner)if(n.context!==null&&_o in n.context){n.context[_o](e);return}throw e}function ft(e){if(de===null){ot("onCleanup() was called outside an owner; the cleanup will never run. Call it during a render or inside an effect/createRoot.");return}(de.cleanups??=[]).push(e)}function zt(e){let t=new Pt(void 0,!1,pn,!1);return t.owner=de,Vn(t,()=>e(()=>t.dispose()))}function Vt(e){if(de===null)ot("onMount() was called outside an owner. It will run, but isn't tied to a component lifecycle (onCleanup inside it won't be honoured). Call it during a render or inside an effect/createRoot.");let t=de;queueMicrotask(()=>{if(t!==null&&t.color===rt)return;Vn(t,e)})}function Gn(){let e=globalThis.document;if(!e)throw Error("kanabun: no `document` is available — the DOM runtime needs a browser "+"(or a DOM mock on globalThis.document).");return e}function ci(e){return e!=null&&typeof e.nodeType==="number"}function fi(e){return e.nodeType===3}var di=new Set(["script","style"]);function Xn(e,t){let n=Gn().createElement(e);if(t!==null){for(let o in t){if(o==="children"||o==="ref")continue;mi(n,o,t[o])}if(t.ref!==void 0)hi(t.ref,n);if("children"in t)pi(e,t.children),hn(n,t.children)}return n}function pi(e,t){if(t==null||t==="")return;if(Array.isArray(t)&&t.length===0)return;if(!di.has(e.toLowerCase()))return;ot(`a child of <${e.toLowerCase()}> is treated as raw text and is not `+"HTML-escaped — never place untrusted data here (it can execute or "+"inject markup); use the css helper for styles.")}function hi(e,t){if(typeof e==="function")e(t);else if(e!==null&&typeof e==="object")e.current=t}function mi(e,t,n){if(t.length>2&&t[0]==="o"&&t[1]==="n"){e.addEventListener(t.slice(2).toLowerCase(),n);return}if(t==="style"&&n!==null&&typeof n==="object"){bi(e,n);return}if(typeof n==="function")Ae(()=>Bo(e,t,n()));else Bo(e,t,n)}function bi(e,t){for(let n in t){let o=t[n];if(typeof o==="function")Ae(()=>Io(e,n,o()));else Io(e,n,o)}}function Io(e,t,n){e.style.setProperty(t,n==null?"":String(n))}function Bo(e,t,n){if(t==="value"||t==="checked"||t==="selected"){e[t]=n;return}if(t==="className")t="class";if(n==null||n===!1)e.removeAttribute(t);else if(n===!0)e.setAttribute(t,"");else e.setAttribute(t,String(n))}function hn(e,t,n=null){if(Array.isArray(t)){for(let o of t)hn(e,o,n);return}if(typeof t==="function"){let o=e.insertBefore(Gn().createComment(""),n);qo(e,t,o,{current:null});return}$o(e,t,null,n)}function qo(e,t,n,o){Ae(()=>{let r=t();if(typeof r==="function")qo(e,r,n,o);else o.current=$o(e,r,o.current,n)})}function $o(e,t,n,o){if(n!==null&&n.length===1&&fi(n[0])&&(typeof t==="string"||typeof t==="number"))return n[0].data=String(t),n;let r=vi(t);return Uo(e,n??[],r,o),r.length>0?r:null}function Uo(e,t,n,o){if(t.length>0){let i=new Set(n);for(let a of t)if(!i.has(a)&&a.parentNode===e)e.removeChild(a)}let r=o;for(let i=n.length-1;i>=0;i--){let a=n[i];if(a.parentNode!==e||a.nextSibling!==r)e.insertBefore(a,r);r=a}}function vi(e){let t=[];return jn(t,e),t}function jn(e,t){if(t==null||t===!1||t===!0||t==="")return;if(Array.isArray(t)){for(let n of t)jn(e,n);return}if(ci(t)){e.push(t);return}if(typeof t==="function"){jn(e,t());return}e.push(Gn().createTextNode(String(t)))}function Kn(e,t){let n;return zt((o)=>{n=o,hn(t,e())}),()=>{n(),t.textContent=""}}function Wo(e,t){let n=[],o=[],r=[];return ft(()=>{for(let i of r)i()}),()=>{let i=e(),a=i.length,u=Array(a),p=Array(a),c=new Map;for(let v=0;v<n.length;v++){let x=c.get(n[v]);if(x)x.push(v);else c.set(n[v],[v])}let d=Array(n.length).fill(!1);for(let v=0;v<a;v++){let x=i[v],y=c.get(x);if(y!==void 0&&y.length>0){let P=y.shift();d[P]=!0,u[v]=o[P],p[v]=r[P]}else{let P,M=zt((V)=>(P=t(x,v),V));u[v]=P,p[v]=M}}for(let v=0;v<r.length;v++)if(!d[v])r[v]();return n=i.slice(),o=u,r=p,u}}function le(e){let t=Wt(()=>!!e.when());return()=>t()?e.children:e.fallback??null}function jt(e){let t=Wo(()=>e.each()??[],(n,o)=>e.children(n,o));return()=>{let n=t();return n.length>0?n:e.fallback??null}}var yi=/^@(media|supports|container|document|layer)\b/i;function Xt(e,...t){let n=typeof e==="string"?e:e.reduce((i,a,u)=>i+a+(u<t.length?String(t[u]):""),""),o=Ei(n),r="k-"+o;return ki(o,Yn(n,"."+r)),r}function wi(e){let t=[],n="",o=0,r="",i="",a="";for(let u=0;u<e.length;u++){let p=e[u];if(p==="{"){if(o===0){let c=r.lastIndexOf(";");n+=r.slice(0,c+1),a=r.slice(c+1),r="",i=""}else i+=p;o++}else if(p==="}")if(o--,o===0)t.push({prelude:a,inner:i});else if(o>0)i+=p;else o=0;else if(o===0)r+=p;else i+=p}return n+=r,{decls:n,blocks:t}}function Yn(e,t){let{decls:n,blocks:o}=wi(e),r="",i=n.trim();if(i)r+=`${t}{${i}}`;for(let{prelude:a,inner:u}of o){let p=a.trim();if(p[0]==="@")r+=yi.test(p)?`${p}{${Yn(u,t)}}`:`${p}{${u.trim()}}`;else r+=Yn(u,Ti(p,t))}return r}function Ti(e,t){return Ai(e,",").map((n)=>{let o=n.trim();return o.includes("&")?o.replace(/&/g,t):`${t} ${o}`}).join(",")}function Ai(e,t){let n=[],o=0,r="";for(let i=0;i<e.length;i++){let a=e[i];if(a==="("||a==="[")o++;else if(a===")"||a==="]")o--;if(a===t&&o===0)n.push(r),r="";else r+=a}return n.push(r),n}var zo=new Map;function ki(e,t){let n=globalThis.document;if(!n){if(!zo.has(e))zo.set(e,t);return}Mi(n,e,t)}function Mi(e,t,n){let o=e.head;for(let i of o.childNodes)if(i.nodeType===1&&i.getAttribute("data-k")===t)return;let r=e.createElement("style");r.setAttribute("data-k",t),r.textContent=n,o.appendChild(r)}function Ei(e){let t=5381,n=2166136261;for(let o=0;o<e.length;o++){let r=e.charCodeAt(o);t=(t<<5)+t^r,n=Math.imul(n^r,16777619)}return(t>>>0).toString(36)+(n>>>0).toString(36)}var Vo=12,bt="https://ocknamo.github.io/sandbox/hitsuji/",Qe="ひつじの毛刈り",Si=[["S",6],["A",8],["B",12],["C",20]],Kt=(e)=>Si.find(([,t])=>e<t*60000)?.[0]??"D";function mn(e){let t=Math.floor(e/1000),[n,o]=[Math.floor(t/3600),Math.floor(t/60)%60];return`${n?`${n}時間`:""}${o}分${String(t%60).padStart(2,"0")}秒`}var bn=(e)=>`「${"ひつじの毛刈り"}」ランク${Kt(e.ms)}
${mn(e.ms)} / ${e.sheep}匹 / 実績${e.feats}/${12}
#${"ひつじの毛刈り"}
${"https://ocknamo.github.io/sandbox/hitsuji/"}`;function Gt(e){let t;try{t=JSON.parse(e)}catch{return null}let n=(o,r,i)=>Number.isSafeInteger(o)&&o>=r&&o<=i;if(!t||!n(t.ms,60000,32000000000)||!n(t.sheep,1000,1e9)||!n(t.feats,0,12))return null;return{ms:t.ms,sheep:t.sheep,feats:t.feats}}var jo="hitsuji-kegari-2027",Jn=()=>({stage:1,gone:{},sheep:0,other:0,ms:0,done:!1,quiet:!1,farm:null,best:null,last:null,top:null});function Ri(){try{return{...Jn(),...JSON.parse(localStorage.getItem(jo)??"{}")}}catch{return Jn()}}var _=J(Ri()),Qn=_.peek().ms,Go=(e)=>void(Qn+=e*1000),ue=(e)=>_.update((t)=>({...t,ms:Qn,...e})),vn=(e)=>ue({gone:{..._.peek().gone,[e]:1}}),Ye=(e)=>_.peek().gone[e]===1,xn=()=>_.peek().quiet||Ye("speaker");function Zn(){Qn=0;let{quiet:e,best:t,last:n,top:o}=_.peek();_.set({...Jn(),quiet:e,best:t,last:n,top:o})}function Xo(){return Ae(()=>{let e=JSON.stringify(_());try{localStorage.setItem(jo,e)}catch{}})}var Yt=J(null),xe=J(!1),gn=J([]),Ht=J(null);function Ko(e,t,n){if(typeof e==="function")return e(t??{});return Xn(e,t??null)}function Jt(e){return e.children}function w(e,t,n,o,r,i){return Ko(e,t,n)}var Yo=100,Ci=Xt`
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
  .toast {
    position: absolute;
    left: 50%;
    top: calc(8px + env(safe-area-inset-top));
    translate: -50%;
    width: max-content;
    max-width: calc(100% - 20px);
    box-sizing: border-box;
    margin: 0;
    padding: 6px 14px;
    background: #ffe9a6;
    border-radius: 10px;
    font-size: 14px;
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
`,ke,Je=J(null),yn,Zo=(e)=>yn?ke.sorted([...e.filter((t)=>t.pubkey!==yn.pubkey),yn]):e,eo=J(new Map),Se=J(""),ge=J(!1),dt=J(""),it=J(""),Jo=()=>!!Se()&&_().top?.by===Se(),er=async()=>ke??=await (j("saprqdf5"),import("./chunk-saprqdf5.js")),tr=async(e)=>{eo.set(new Map(await ke.profiles(e)))},to=async()=>(await er()).login((e)=>{if(Se.set(e),e)tr([e]).catch(()=>{})}),nr=()=>{try{return Object.keys(localStorage).some((e)=>e.startsWith("hitsuji:keytten:"))}catch{return!1}};async function Qt(e){if(ge.peek())return;ge.set(!0),dt.set(""),it.set("");try{dt.set(await e())}catch(t){it.set(ke?ke.reason(t):"読み込めませんでした。通信を確かめてください。")}finally{ge.set(!1)}}async function no(e){let{top:t}=_.peek();if(!t||t.by===e)return"";let{said:n,entry:o}=await ke.enter(t,e);if(_.peek().top===t)ue({top:{...t,by:e}});if(yn=o,Je.peek())Je.set(Zo(Je.peek()));return n}var or=()=>Qt(async()=>{let e=await to();await e.restore();let t=e.session.value.pubkey;return t&&!_.peek().top?.by?no(t):""});async function rr(){let e=await to();if(await e.restore(),!e.session.value.isAuthenticated)await e.open();return e.session.value.pubkey||null}var Qo=()=>Qt(async()=>{let e=await rr();return e?await no(e)||"ログインしました。":""});function ir(){let e=J(!1),t=()=>xe()||Yt()==="title";return Ae(()=>{if(xe()){if(nr())or()}else if(!ge.peek())dt.set(""),it.set("")}),w("div",{class:Ci,children:[w(le,{when:()=>t()&&!e(),children:w("button",{type:"button",class:()=>xe()?"open done":"open",onClick:()=>e.set(!0),children:()=>xe()?"記録・共有":"ランキング"},void 0,!1,void 0,this)},void 0,!1,void 0,this),w(le,{when:()=>xe()&&!e()&&(dt()||it()),children:w("p",{class:"toast",role:"status",children:()=>dt()||`ランキングに登録できませんでした。${it()}`},void 0,!1,void 0,this)},void 0,!1,void 0,this),w(le,{when:e,children:()=>w(Li,{close:()=>e.set(!1)},void 0,!1,void 0,this)},void 0,!1,void 0,this)]},void 0,!0,void 0,this)}function Li(e){let t=!1,{last:n,top:o}=_.peek(),r=xe.peek()?n:o??n,i=J(""),a=J(""),u=Wt(()=>{let M=Se(),V=eo();return(Je()??[]).map((G,wt)=>{let Oe=V.get(G.pubkey);return{place:wt+1,who:G,me:G.pubkey===M,name:Oe?.name??`${ke.npub(G.pubkey).slice(0,12)}…`,picture:Oe?.picture}}).filter((G)=>G.place<=Yo||G.me)});async function p(){i.set(""),Je.set(null);try{let M=Zo(await(await er()).ranking());if(t)return;Je.set(M),tr(M.slice(0,Yo).map((V)=>V.pubkey)).catch(()=>{})}catch(M){i.set(ke?ke.reason(M):"読み込めませんでした。")}}let c=()=>Qt(async()=>{let M=await rr();if(!M)return"";return[await ke.post([a.peek().trim(),bn(r)].filter(Boolean).join(`

`),M),_.peek().top?.by?"":await no(M)].filter(Boolean).join(" ")}),d=()=>Qt(async()=>(await navigator.clipboard.writeText(bn(r)).catch(()=>{if(getSelection()?.selectAllChildren(v),!document.execCommand("copy"))throw Error("コピーできませんでした。結果を選んでコピーしてください。")}),"コピーしました。")),v,x,y=document.activeElement,P=(M)=>{if(M.key==="Escape"&&!M.defaultPrevented&&!ge.peek())e.close()};return Vt(()=>{if(x?.focus(),addEventListener("keydown",P),p(),nr())or()}),ft(()=>{if(t=!0,removeEventListener("keydown",P),y instanceof HTMLElement)y.focus()}),Ae(()=>{if(!xe()&&Yt()!=="title")e.close()}),w("div",{class:"veil",onClick:(M)=>M.target===M.currentTarget&&!ge.peek()&&e.close(),children:w("div",{class:"panel",role:"dialog","aria-modal":"true","aria-label":"記録とランキング",tabindex:-1,ref:(M)=>x=M,children:[w("header",{children:[w("h2",{children:r?xe.peek()?"こんかいの記録":"自己ベスト":"ランキング"},void 0,!1,void 0,this),w("button",{type:"button",class:"plain",onClick:()=>e.close(),children:"とじる"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),w(le,{when:()=>r,children:()=>w(Jt,{children:[w("div",{class:"run",children:[w("div",{class:"rank","aria-label":`ランク${Kt(r.ms)}`,children:Kt(r.ms)},void 0,!1,void 0,this),w("div",{children:[w("strong",{children:mn(r.ms)},void 0,!1,void 0,this),`${r.sheep}匹 / 実績 ${r.feats}/${Vo}`]},void 0,!0,void 0,this)]},void 0,!0,void 0,this),w("section",{children:[w("h3",{children:"共有"},void 0,!1,void 0,this),w("pre",{ref:(M)=>v=M,children:bn(r)},void 0,!1,void 0,this),w("button",{type:"button",class:"plain",disabled:ge,onClick:d,children:"結果をコピー"},void 0,!1,void 0,this),w("label",{children:["ひとこと（なくてもOK）",w("textarea",{rows:2,maxlength:500,onInput:(M)=>a.set(M.target.value)},void 0,!1,void 0,this)]},void 0,!0,void 0,this),w("div",{class:"row",children:[w("button",{type:"button",disabled:ge,onClick:c,children:"Nostrに投稿"},void 0,!1,void 0,this),w(le,{when:()=>!Se(),children:w("span",{class:"small",children:"ログインすると、ランキングにも登録されます"},void 0,!1,void 0,this)},void 0,!1,void 0,this)]},void 0,!0,void 0,this)]},void 0,!0,void 0,this)]},void 0,!0,void 0,this)},void 0,!1,void 0,this),w("section",{children:[w("div",{class:"row",children:[w("h3",{children:"ランキング"},void 0,!1,void 0,this),w("span",{class:"small",children:()=>{let M=Je(),V=M?.findIndex((W)=>W.pubkey===Se())??-1;return M?`${M.length}人${V>=0?`中 ${V+1}位`:""}`:""}},void 0,!1,void 0,this)]},void 0,!0,void 0,this),w(le,{when:()=>!Se(),children:[w("button",{type:"button",disabled:ge,onClick:Qo,children:"Nostrでログイン"},void 0,!1,void 0,this),w("p",{class:"small",children:[o?"ログインすると、ランキングにも登録されます。":"ログインしておくと、クリアしたときにランキングにも登録されます。","名前と記録が公開されます。"]},void 0,!0,void 0,this)]},void 0,!0,void 0,this),w(le,{when:()=>Se()&&_().top&&!Jo(),children:w("button",{type:"button",disabled:ge,onClick:Qo,children:"ランキングに登録"},void 0,!1,void 0,this)},void 0,!1,void 0,this),w(le,{when:()=>Se(),children:()=>w("div",{class:"row small",children:[()=>`${eo().get(Se())?.name??`${ke.npub(Se()).slice(0,12)}…`} でログイン中${Jo()?"（登録済み）":""}`,w("button",{type:"button",class:"plain",disabled:ge,onClick:()=>Qt(async()=>(await(await to()).openAccount(),"")),children:"アカウント"},void 0,!1,void 0,this)]},void 0,!0,void 0,this)},void 0,!1,void 0,this),w(le,{when:()=>!Je()&&!i(),children:w("p",{class:"small",children:"読み込み中…"},void 0,!1,void 0,this)},void 0,!1,void 0,this),w(le,{when:i,children:[w("p",{class:"bad",children:i},void 0,!1,void 0,this),w("button",{type:"button",class:"plain",onClick:()=>void p(),children:"もう一度読み込む"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),w(le,{when:()=>Je()?.length===0,children:w("p",{class:"small",children:"まだ誰もいません。"},void 0,!1,void 0,this)},void 0,!1,void 0,this),w("ol",{children:w(jt,{each:u,children:(M)=>w("li",{class:M.me?"me":"",children:[w("b",{children:M.place},void 0,!1,void 0,this),M.picture?w("img",{src:M.picture,alt:"",loading:"lazy",referrerpolicy:"no-referrer",onError:(V)=>V.target.replaceWith(document.createElement("i"))},void 0,!1,void 0,this):w("i",{},void 0,!1,void 0,this),w("a",{href:`https://njump.me/${ke.npub(M.who.pubkey)}`,target:"_blank",rel:"noopener noreferrer",children:M.name},void 0,!1,void 0,this),w("span",{children:`${mn(M.who.ms)}　${Kt(M.who.ms)}`},void 0,!1,void 0,this)]},void 0,!0,void 0,this)},void 0,!1,void 0,this)},void 0,!1,void 0,this)]},void 0,!0,void 0,this),w("div",{class:()=>dt()||it()||ge()?"news":"",role:"status",children:[w(le,{when:ge,children:"…"},void 0,!1,void 0,this),dt,w(le,{when:it,children:w("span",{class:"bad",children:it},void 0,!1,void 0,this)},void 0,!1,void 0,this)]},void 0,!0,void 0,this)]},void 0,!0,void 0,this)},void 0,!1,void 0,this)}var Ce=Math.PI*2,Le="#2b1730",Z="#fff3dc",me='"Dela Gothic One","Hiragino Kaku Gothic StdN","Yu Gothic",sans-serif',Pe=matchMedia("(prefers-reduced-motion: reduce)").matches,A=(e=1,t)=>t===void 0?Math.random()*e:e+Math.random()*(t-e),ee=(e,t,n)=>Math.max(t,Math.min(n,e)),ye,E,Ze=!0,f=430,T=600,pe=300,H=1,O={k:1,x:0,y:0};function sr(e,t){ye=e,Ze=t,E=e.getContext("2d")}var Zt={pin:!1,turbo:1},Re=()=>Math.min(devicePixelRatio||1,2);function oo(){let e=ye.clientWidth,t=ye.clientHeight;ye.width=e*Re(),ye.height=t*Re(),O.k=Math.min(e/f,t/T),O.x=(e-f*O.k)/2,O.y=(t-T*O.k)/2}function ar(){let e=Math.max(ye.clientWidth,1),t=Math.max(ye.clientHeight,1),n=Math.min(e/430,t/600);f=Math.min(e/n,1500),T=Math.min(t/n,1100),pe=T*0.56,H=ee(n*Re(),1,2),oo()}var s;function lr(e,t){s={id:e,t:0,list:[],buttons:[],queue:[],mode:"play",time:null,limit:0,fence:[],night:t?1:0,dirty:!1,itched:0,stop:0,kick:0,real:0},pt.length=st.length=et.length=Ft.length=Nt.length=0}var U=(e,t)=>void s.queue.push({at:s.t+e,fn:t}),h={x:0,y:0,vx:0,vy:0,pulse:0,held:!1,moved:0,fluff:0,life:1,seen:!1,on:!1},pt=[],et=[],Ft=[],Nt=[],we=(e,t,n,o=1)=>void pt.push({x:e,y:t,col:n,s:o}),st=[];function ro(e,t,n,o=1){if(st.length>24)st.shift();st.push({x:ee(e,40,f-40),y:Math.max(t,90),text:n,big:o,t:0})}var wn=(e,t,n=1)=>void Ft.push({x:ee(e,60,f-60),y:Math.max(t,50),big:n,t:0});function ur(e){let t=e.getContext("2d"),n=[];return{resize(){e.width=e.clientWidth*Re(),e.height=e.clientHeight*Re()},reset:()=>void(n=[]),stop(){},draw(o,r,i){let a=Re(),u=1-0.62*s.night;t.setTransform(1,0,0,1,0,0),t.fillStyle="#1f5f4a",t.fillRect(0,0,e.width,e.height);let p=(c)=>{for(let d of c)t.setTransform(O.k*a,0,0,O.k*a,(O.x+d.x*O.k)*a,(O.y+d.y*O.k)*a),t.rotate(d.rot),t.filter=d.dim&&s.night>0?`brightness(${u})`:"none",t.drawImage(d.cv,-d.w/2,-d.h/2,d.w,d.h);t.filter="none"};p(o),t.setTransform(O.k*a,0,0,O.k*a,O.x*a,O.y*a);for(let c of pt.splice(0))n.push({x:c.x,y:c.y,vx:A(-70,70),vy:A(-150,-20),a:A(Ce),va:A(-5,5),s:c.s*A(3.4,6.4),arc:A(3.4,5.4),floor:s.floor?Math.max(s.floor(c.x),c.y+A(10,60)):T*A(0.86,0.985),col:`rgb(${c.col.join()})`});n=n.slice(-300),t.lineCap="round";for(let c of n){if(c.y<c.floor)c.vy=Math.min(c.vy+420*i,210),c.x+=c.vx*i,c.y=Math.min(c.y+c.vy*i,c.floor),c.a+=c.va*i;else c.s=Math.max(0,c.s-(s.melt??0)*i);if(!c.s)continue;t.strokeStyle=c.col,t.lineWidth=c.s*0.62,t.beginPath(),t.arc(c.x,c.y,c.s,c.a,c.a+c.arc),t.stroke()}p(r)}}}var He=`#version 300 es
precision highp float;
`,Pi=`${He}
layout(location=0) in vec2 corner;
uniform vec4 uBox;   // centre, size (device px)
uniform float uRot;
uniform vec2 uRes;
out vec2 uv;
void main() {
  uv = corner + .5;
  vec2 p = corner * uBox.zw;
  float s = sin(uRot), c = cos(uRot);
  p = vec2(p.x * c - p.y * s, p.x * s + p.y * c) + uBox.xy;
  gl_Position = vec4(p / uRes * vec2(2, -2) + vec2(-1, 1), 0, 1);
}`,Hi=`${He}
in vec2 uv;
uniform sampler2D uTex;
uniform float uFur, uRank; // hair length, place in the drawing order
uniform float uHigh;       // how far it stands out, for its shadow
uniform vec3 uTint;
layout(location=0) out vec4 colour;
layout(location=1) out vec4 pile;
void main() {
  colour = texture(uTex, uv);
  colour.rgb *= uTint;
  pile = vec4(vec3(uFur, uRank, uHigh) * colour.a, colour.a);
}`,dr=6,Fi=80000,ao=11,Ni=`${He}
uniform sampler2D uTex;
uniform vec4 uBox;    // centre, size (device px)
uniform float uRot, uUnit, uCurl, uTime, uWind;
uniform vec2 uRes;
uniform ivec3 uCount; // columns, rows, strands in a lock
uniform vec4 uBlade;  // position (device px), strength, half width (device px)
uniform vec2 uSun;    // which way the light is
uniform vec3 uTint;
out vec3 col;
out float across;
float hash(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
void main() {
  int lock = gl_InstanceID / uCount.z;
  // From the bottom up, so that every lock lies over the roots of the one below.
  ivec2 cell = ivec2(lock % uCount.x, uCount.y - 1 - lock / uCount.x);
  float id = float(lock) + 1., one = float(gl_InstanceID) + 1.;
  float l1 = hash(id), l2 = hash(id + .37), l3 = hash(id + .71), l4 = hash(id + .13);
  float s1 = hash(one * .731), s2 = hash(one * .517 + 3.), s3 = hash(one * .293 + 7.);
  vec2 size = uBox.zw;
  float u = uUnit * uCurl; // device px per unit of a full-size sheep
  vec2 middle = (vec2(cell) + vec2((lock / uCount.x) % 2) * vec2(.5, 0) + .1 + .8 * vec2(l1, l2)) / vec2(uCount.xy);
  vec2 off = sqrt(s1) * vec2(cos(s2 * 6.283), sin(s2 * 6.283)) * ${(ao*0.85).toFixed(2)} * u;
  vec2 uv = middle + off / size;
  vec4 under = textureLod(uTex, uv, 0.);
  gl_Position = vec4(2, 2, 2, 1);
  col = vec3(0); across = 0.;
  if (under.a < .6 || uv.x < 0. || uv.y < 0. || uv.x > 1. || uv.y > 1.) return;

  // Outwards at an edge; elsewhere it hangs, a little away from the middle.
  vec2 e = 13. * u / size;
  vec2 edge = vec2(
    textureLod(uTex, uv - vec2(e.x, 0), 0.).a - textureLod(uTex, uv + vec2(e.x, 0), 0.).a,
    textureLod(uTex, uv - vec2(0, e.y), 0.).a - textureLod(uTex, uv + vec2(0, e.y), 0.).a);
  vec2 round_ = (uv - .5) * 2.;
  float rim = min(1., length(edge));
  vec2 way = edge * 1.5 + round_ * .45 + vec2(0, .4) + (vec2(l3, l4) - .5) * 1.5;
  float gust = sin(uTime * 1.7 + middle.x * 5. + l1 * 1.5) * .5 + sin(uTime * 2.9 + middle.y * 7.) * .25;
  way.x += gust * uWind * .16;
  float a0 = atan(way.y, way.x) + (s3 - .5) * 1.1;

  // The lock coils, and its strands draw together towards the tip.
  float t = float(gl_VertexID / 2) / ${dr}.;
  float len = (12. + 7. * l2 + 6. * s1) * u * mix(1., .72, rim);
  float coil = (l1 < .5 ? -1. : 1.) * mix(2.2 + 2.6 * l4, 1.2 + 1.8 * l4, rim) + (s2 - .5) * 1.5;
  float a = a0 + coil * t;
  vec2 along = vec2(cos(a), sin(a)), side = vec2(-along.y, along.x);
  vec2 p = (uv - .5) * size - off * .5 * t * t
    + len / coil * vec2(sin(a) - sin(a0), cos(a0) - cos(a))
    + side * sin(t * 15. + l3 * 6. + s3 * 1.2) * .55 * u * t;

  float c = cos(uRot), s = sin(uRot);
  p = vec2(p.x * c - p.y * s, p.x * s + p.y * c) + uBox.xy;
  along = vec2(along.x * c - along.y * s, along.x * s + along.y * c);
  vec2 d = p - uBlade.xy;
  p += normalize(d + .01) * uBlade.z * exp(-dot(d, d) / (uBlade.w * uBlade.w * 3.)) * t * 7. * u;
  across = float(gl_VertexID % 2) * 2. - 1.;
  // Never thinner than a pixel can show; fewer strands are thicker ones.
  float wide = max(.62, .66 * u * sqrt(38. / float(uCount.z)) * mix(1.1, .4, t * t));
  p += vec2(-along.y, along.x) * across * wide;

  // Dark and warm at the root, pale at the tip; the body is round, and so is each lock.
  float lit = dot(round_, uSun) * .55 + .12;
  float gleam = sqrt(1. - pow(dot(along, uSun), 2.));
  float curve = dot(normalize(p - uBox.xy - (middle - .5) * size + .01), uSun);
  float light = .9 + .12 * t + .13 * lit + .08 * gleam + .05 * curve + (s3 - .5) * .12 + (l3 - .5) * .05;
  vec3 tone = mix(vec3(.74, .6, .46), vec3(1), smoothstep(-.1, .6, t + lit * .3));
  tone *= mix(vec3(1), vec3(.84, .76, .76), clamp(-lit * 1.1, 0., 1.));
  tone += vec3(.12, .06, 0) * rim * t * max(0., lit + .2);
  col = under.rgb / under.a * tone * light * uTint;
  gl_Position = vec4(p / uRes * vec2(2, -2) + vec2(-1, 1), 0, 1);
}`,_i=`${He}
in vec3 col;
in float across;
uniform float uRank;
layout(location=0) out vec4 colour;
layout(location=1) out vec4 pile;
void main() {
  float a = (1. - smoothstep(.2, 1., abs(across))) * .88;
  colour = vec4(min(col, 1.) * a, a);
  pile = vec4(0, uRank, .85, 1) * a;
}`,cr=192,en=1024,Oi=`${He}
in vec2 uv;
out vec4 o;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float value(vec2 p, float n) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  #define V(d) hash(mod(i + d, n))
  return mix(mix(V(vec2(0)), V(vec2(1, 0)), f.x), mix(V(vec2(0, 1)), V(vec2(1)), f.x), f.y);
}
vec3 lock(vec2 p, float n) { // distance to the nearest centre, and that lock's own number
  vec2 i = floor(p), f = fract(p); float best = 9.; vec2 id = vec2(0);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 c = mod(i + vec2(x, y), n), d = vec2(x, y) + .15 + .7 * vec2(hash(c), hash(c + 71.)) - f;
    if (dot(d, d) < best) { best = dot(d, d); id = c; }
  }
  return vec3(sqrt(best), id);
}
void main() {
  vec2 bend = vec2(value(uv * 24., 24.), value(uv * 24. + 7., 24.)) - .5;
  vec3 big = lock(uv * 13. + bend * .55, 13.), fine = lock(uv * 31. + bend * .8, 31.);
  float dome = (1. - smoothstep(0., .95, big.x)) * .62 + (1. - smoothstep(0., .9, fine.x)) * .38;
  vec2 cell = uv * 150.;
  vec2 at = fract(cell) - .5;
  float n = hash(floor(cell));
  float strand = (.35 + .65 * n) * (1. - smoothstep(.12, .62, length(at - (vec2(hash(floor(cell) + 9.), n) - .5) * .4)));
  vec2 way = vec2(hash(big.yz + 3.), hash(big.yz + 17.)) * .6 + vec2(hash(fine.yz + 5.), hash(fine.yz + 29.)) * .4;
  o = vec4(dome, strand, way);
}`,fr=`${He}
layout(location=0) in vec2 corner;
out vec2 uv;
void main() { uv = corner + .5; gl_Position = vec4(corner * 2., 0, 1); }`,Di=`${He}
in vec2 uv;
uniform sampler2D uCol, uPile, uHair;
uniform vec2 uRes;    // device px
uniform float uUnit;  // device px per world unit
uniform vec2 uOrigin; // where the world starts, device px
uniform vec2 uSun;
uniform vec4 uBlade;  // position, strength, half width
uniform float uTime, uWind;
out vec4 o;
const float LONG = 27.; // the longest hair, in world units

vec2 toUv(vec2 w) { vec2 p = w * uUnit + uOrigin; return vec2(p.x, uRes.y - p.y) / uRes; }
/** The pile, blurred over about \`r\` world units: hair length, and height. */
vec2 soft(vec2 w, float r) { return textureLod(uPile, toUv(w), log2(max(1., r * uUnit))).rb; }
vec4 hair(vec2 w, float lod) { return textureLod(uHair, w / ${cr}., lod); }

void main() {
  vec2 px = vec2(uv.x, 1. - uv.y) * uRes;
  vec2 w = (px - uOrigin) / uUnit;
  float lod = max(0., log2(${(en/cr).toFixed(3)} / uUnit) - .6);
  vec3 base = texture(uPile, uv).rgb;
  float rank = base.g - .002;

  // Hair falls outwards where the pile ends.
  const float E = 7.;
  float e0 = soft(w + vec2(E, 0), 9.).r, e1 = soft(w - vec2(E, 0), 9.).r, e2 = soft(w + vec2(0, E), 9.).r, e3 = soft(w - vec2(0, E), 9.).r;
  vec2 hill = vec2(e0 - e1, e2 - e3);
  // Nothing much stands higher than this around here, so start looking there.
  float top = min(1., base.r + 5. * max(0., max(max(e0, e1), max(e2, e3)) - base.r) + .01);
  int layers = int(ceil(mix(2., 12., smoothstep(.05, .6, top))));
  vec2 d = w - uBlade.xy;
  vec2 pull = -hill * 2.6 + vec2(sin(uTime * 1.3 + w.x * .03 + w.y * .01) * uWind * .1, 0)
    + normalize(d + .001) * uBlade.z * exp(-dot(d, d) / (uBlade.w * uBlade.w * 4.)) * 1.2;

  vec3 sum = vec3(0);
  float seen = 0., depth = 0.;
  float jitter = fract(52.9829189 * fract(dot(px, vec2(.06711056, .00583715))));
  vec2 way = hair(w, lod + 1.5).ba - .5;
  float grass = smoothstep(.3, .5, top);
  vec2 lean = way * .8 + vec2(0, mix(.2, -.75, grass)) + pull;
  for (int i = layers; i > 0; i--) {
    float h = top * pow((float(i) - jitter * .9) / float(layers), 1.35);
    vec2 p = w - lean * h * LONG;
    vec4 at = textureLod(uPile, toUv(p), 0.);
    if (at.r < h || at.g < rank) continue;
    float g = hair(p, lod).g;
    float up = h / (at.r * (.72 + .28 * g));
    if (up > 1.) continue;
    float cover = smoothstep(up * .62 - .1, up * .62 + .16, g);
    if (cover < .02) continue;
    vec3 c = texture(uCol, toUv(p)).rgb * mix(mix(.86, .66, grass), 1.05, smoothstep(0., .9, up)) * (.95 + .1 * g);
    float take = (1. - seen) * cover;
    sum += c * take;
    depth += h * take;
    seen += take;
    if (seen > .97) break;
  }
  vec3 c = sum + texture(uCol, uv).rgb * mix(1., .6, smoothstep(.12, .5, base.r)) * (1. - seen);

  // Light on the slopes, and the shade of taller neighbours.
  vec2 L = normalize(uSun - w);
  c *= 1. + clamp(-dot(hill, L) * 1.5, -.4, .3);
  float mine = max(depth, base.b), shade = 0.;
  for (int i = 1; i <= 3; i++) shade = max(shade, soft(w + L * float(i) * 6., 3.).g - mine - .08 * float(i));
  c *= 1. - clamp(shade, 0., 1.) * .45;
  c *= 1. - clamp(soft(w, 16.).g - mine, 0., 1.) * .35;
  o = vec4(c, 1);
}`,Ii=`${He}
layout(location=0) in vec4 a; // position, velocity
layout(location=1) in vec4 b; // angle, spin, size, floor
layout(location=2) in vec4 d; // colour, curl
uniform float uDt, uTime, uMelt;
uniform vec4 uBlade; // position, movement since the last frame
out vec4 vA, vB, vD;
void main() {
  vA = a; vB = b; vD = d;
  if (b.z <= 0.) return;
  vec2 away = a.xy - uBlade.xy;
  float near = exp(-dot(away, away) / 700.);
  float push = near * min(length(uBlade.zw), 30.);
  vA.zw += (normalize(away + .001) * 16. + vec2(0, -22)) * push * uDt * 14.;
  bool resting = a.y >= b.w && vA.w >= 0.;
  if (resting) { vA.zw = vec2(0); vB.z = max(0., b.z - uMelt * uDt); return; }
  vA.w = min(vA.w + 330. * uDt, 150.);
  vA.z *= 1. - 1.3 * uDt;
  vA.x += (vA.z + sin(uTime * 4. + b.x * 3.) * 34.) * uDt;
  vA.y = min(vA.y + vA.w * uDt, max(b.w, a.y));
  vB.x += b.y * uDt;
}`,Bi=`${He} void main() {}`,qi=`${He}
layout(location=0) in vec4 a;
layout(location=1) in vec4 b;
layout(location=2) in vec4 d;
uniform vec2 uRes, uOrigin;
uniform float uUnit;
uniform vec3 uTint;
out vec3 col;
out vec2 q;
out vec2 seed;
void main() {
  q = vec2(gl_VertexID % 2, gl_VertexID / 2) * 2. - 1.;
  float c = cos(b.x), s = sin(b.x);
  vec2 e = q * vec2(1.25, .85) * b.z * 2.1;
  vec2 p = (a.xy + vec2(e.x * c - e.y * s, e.x * s + e.y * c)) * uUnit + uOrigin;
  col = d.rgb * uTint;
  seed = vec2(d.w * 7.31, d.w * 3.17);
  gl_Position = vec4(p / uRes * vec2(2, -2) + vec2(-1, 1), 0, 1);
}`,$i=`${He}
in vec3 col;
in vec2 q, seed;
uniform sampler2D uHair;
out vec4 o;
void main() {
  float r = length(q);
  float ang = atan(q.y, q.x);
  vec4 t = texture(uHair, seed + q * .05);
  float hairs = texture(uHair, seed + vec2(ang * .055 + r * .03, r * .012)).g;
  float body = 1. - smoothstep(.1, .78, r + (t.r - .5) * .7);
  float a = max(body * (.6 + .4 * t.g), smoothstep(.2, .6, hairs) * (1. - smoothstep(.45, 1., r)) * .7);
  if (a < .03) discard;
  vec3 c = col * (.8 + .22 * t.r + .12 * t.g - q.y * .05);
  o = vec4(c * a, a);
}`,io=6000,so=12,Ui=3;function pr(e){let t=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,powerPreference:"high-performance"});if(!t)return null;let n=(m,I,te)=>{let B=t.createProgram();for(let[K,fe]of[[t.VERTEX_SHADER,m],[t.FRAGMENT_SHADER,I]]){let Y=t.createShader(K);t.shaderSource(Y,fe),t.compileShader(Y),t.attachShader(B,Y)}if(te)t.transformFeedbackVaryings(B,te,t.INTERLEAVED_ATTRIBS);if(t.linkProgram(B),!t.getProgramParameter(B,t.LINK_STATUS)){let K=t.getAttachedShaders(B)?.map((fe)=>t.getShaderInfoLog(fe)).join(`
`);throw Error(`shader: ${t.getProgramInfoLog(B)}
${K}`)}let X=new Map;return{p:B,u:(K)=>{if(!X.has(K))X.set(K,t.getUniformLocation(B,K));return X.get(K)}}},o;function r(m){let I=m.createBuffer(),te=m.createVertexArray();m.bindVertexArray(te),m.bindBuffer(m.ARRAY_BUFFER,I),m.bufferData(m.ARRAY_BUFFER,new Float32Array([-0.5,-0.5,0.5,-0.5,-0.5,0.5,0.5,0.5]),m.STATIC_DRAW),m.enableVertexAttribArray(0),m.vertexAttribPointer(0,2,m.FLOAT,!1,0,0);let B=[0,1].map(()=>{let X=m.createBuffer(),De=(K)=>{let fe=m.createVertexArray();m.bindVertexArray(fe),m.bindBuffer(m.ARRAY_BUFFER,X);for(let Y=0;Y<3;Y++)m.enableVertexAttribArray(Y),m.vertexAttribPointer(Y,4,m.FLOAT,!1,so*4,Y*16),m.vertexAttribDivisor(Y,K);return fe};return m.bindBuffer(m.ARRAY_BUFFER,X),m.bufferData(m.ARRAY_BUFFER,io*so*4,m.DYNAMIC_COPY),{buf:X,move:De(0),draw:De(1)}});return m.bindVertexArray(null),m.bindBuffer(m.ARRAY_BUFFER,null),{sprite:n(Pi,Hi),strand:n(Ni,_i),fur:n(fr,Di),bake:n(fr,Oi),move:n(Ii,Bi,["vA","vB","vD"]),tuft:n(qi,$i),feedback:m.createTransformFeedback(),quad:te,herd:B,fbo:m.createFramebuffer(),col:m.createTexture(),pile:m.createTexture(),hair:m.createTexture()}}let i=(m)=>{t.bindTexture(t.TEXTURE_2D,m);for(let[I,te]of[[t.TEXTURE_MIN_FILTER,t.LINEAR],[t.TEXTURE_MAG_FILTER,t.LINEAR],[t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE],[t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE]])t.texParameteri(t.TEXTURE_2D,I,te)},a=new Map,u=0,p=0,c=0,d=1,v=0,x=1,y={x:0,y:0};function P(){let m=t,I=[m.COLOR_ATTACHMENT0,m.COLOR_ATTACHMENT1];for(let[te,B]of[o.col,o.pile].entries()){if(i(B),B===o.pile)m.texParameteri(m.TEXTURE_2D,m.TEXTURE_MIN_FILTER,m.LINEAR_MIPMAP_LINEAR);m.texImage2D(m.TEXTURE_2D,0,m.RGBA8,e.width,e.height,0,m.RGBA,m.UNSIGNED_BYTE,null),m.bindFramebuffer(m.FRAMEBUFFER,o.fbo),m.framebufferTexture2D(m.FRAMEBUFFER,I[te],m.TEXTURE_2D,B,0)}m.drawBuffers(I)}function M(){let m=t;i(o.hair),m.texStorage2D(m.TEXTURE_2D,11,m.RGBA8,en,en);let I=m.createFramebuffer();m.bindFramebuffer(m.FRAMEBUFFER,I),m.framebufferTexture2D(m.FRAMEBUFFER,m.COLOR_ATTACHMENT0,m.TEXTURE_2D,o.hair,0),m.viewport(0,0,en,en),m.disable(m.BLEND),m.useProgram(o.bake.p),m.bindVertexArray(o.quad),m.drawArrays(m.TRIANGLE_STRIP,0,4),m.deleteFramebuffer(I),m.bindTexture(m.TEXTURE_2D,o.hair),m.generateMipmap(m.TEXTURE_2D);for(let[te,B]of[[m.TEXTURE_MIN_FILTER,m.LINEAR_MIPMAP_LINEAR],[m.TEXTURE_WRAP_S,m.REPEAT],[m.TEXTURE_WRAP_T,m.REPEAT]])m.texParameteri(m.TEXTURE_2D,te,B)}function V(){o=r(t),a=new Map,p=c=0,t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),M()}V();let W=(m)=>m.preventDefault(),G=()=>{V(),nt.resize()};e.addEventListener("webglcontextlost",W),e.addEventListener("webglcontextrestored",G);let wt=(m)=>{let I=a.get(m.cv);if(!I)I={tex:t.createTexture(),v:-1,used:0},i(I.tex),a.set(m.cv,I);if(t.bindTexture(t.TEXTURE_2D,I.tex),I.v!==m.v)t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,m.cv),I.v=m.v;I.used=u},Oe=()=>Math.min(Re(),1.5)*d,nt={resize(){e.width=Math.max(1,Math.round(e.clientWidth*Oe())),e.height=Math.max(1,Math.round(e.clientHeight*Oe())),P()},reset(){p=c=0},stop(){e.removeEventListener("webglcontextlost",W),e.removeEventListener("webglcontextrestored",G),t.getExtension("WEBGL_lose_context")?.loseContext()},draw(m,I,te){if(t.isContextLost())return;if(v=v*0.95+(te>0.026?0.05:0),v>0.8&&d>0.5&&!Zt.pin)d-=0.2,v=0,nt.resize();u++;let B=Oe(),X=O.k*B,De=O.x*B,K=O.y*B,{width:fe,height:Y}=e,Tt=[1-0.74*s.night,1-0.7*s.night,1-0.48*s.night];t.viewport(0,0,fe,Y),t.bindFramebuffer(t.FRAMEBUFFER,o.fbo),t.clearColor(0.12,0.37,0.29,1),t.clear(t.COLOR_BUFFER_BIT),t.clearBufferfv(t.COLOR,1,[0,0,0,1]),t.enable(t.BLEND),t.activeTexture(t.TEXTURE0),t.bindVertexArray(o.quad);let he=o.sprite,ne=o.strand,At=h.seen&&h.life>0?h.on?1:0.4:0,Ve=[f*0.78,T*0.05];for(let{p:ve,u:L}of[ne,he])t.useProgram(ve),t.uniform2f(L("uRes"),fe,Y),t.uniform1i(L("uTex"),0);t.useProgram(ne.p),t.uniform4f(ne.u("uBlade"),h.x*X+De,h.y*X+K,At,(s.blade??19)*X),t.uniform1f(ne.u("uTime"),Pe?0:s.t),t.uniform1f(ne.u("uWind"),Pe?0:1),t.uniform1f(ne.u("uUnit"),X),t.useProgram(he.p);let Ie=0,Be=0;for(let ve of[m,I])for(let L of ve){let ae=[L.x*X+De,L.y*X+K,L.w*X,L.h*X],Ge=Math.hypot(ae[2],ae[3])/2+30*X;if(ae[0]<-Ge||ae[0]>fe+Ge||ae[1]<-Ge||ae[1]>Y+Ge)continue;wt(L);let $e=L.dim?Tt:[1,1,1],Mt=Math.min(++Ie,255)/255;if(t.uniform4f(he.u("uBox"),...ae),t.uniform1f(he.u("uRot"),L.rot),t.uniform1f(he.u("uFur"),L.curl?0:L.fur),t.uniform1f(he.u("uHigh"),L.fur),t.uniform1f(he.u("uRank"),Mt),L.curl)t.uniform3f(he.u("uTint"),$e[0]*0.86,$e[1]*0.75,$e[2]*0.6);else t.uniform3f(he.u("uTint"),...$e);if(t.drawArrays(t.TRIANGLE_STRIP,0,4),!L.curl)continue;let $t=Math.max(1,Math.round(L.w/(ao*L.curl))),Et=Math.max(1,Math.round(L.h/(ao*L.curl))),ct=Math.round(ee(34*Math.min(L.curl,1/L.curl)*X*x,6,40));Be+=$t*Et*ct,t.useProgram(ne.p),t.uniform4f(ne.u("uBox"),...ae),t.uniform1f(ne.u("uRot"),L.rot),t.uniform1f(ne.u("uRank"),Mt),t.uniform1f(ne.u("uCurl"),L.curl),t.uniform3i(ne.u("uCount"),$t,Et,ct);let[St,Xe]=[Ve[0]-L.x,Ve[1]-L.y-60],Ut=Math.hypot(St,Xe)||1;t.uniform2f(ne.u("uSun"),St/Ut,Xe/Ut),t.uniform3f(ne.u("uTint"),...$e),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,(dr+1)*2,$t*Et*ct),t.useProgram(he.p)}if(x=ee(x*Fi/Math.max(1,Be),x*0.9,Math.min(1,x*1.02)),u%60===0){for(let[ve,L]of a)if(L.used<u-60)t.deleteTexture(L.tex),a.delete(ve)}t.bindFramebuffer(t.FRAMEBUFFER,null),t.disable(t.BLEND);let se=o.fur;t.useProgram(se.p);for(let[ve,[L,ae]]of[["uHair",o.hair],["uPile",o.pile],["uCol",o.col]].entries()){if(t.activeTexture(t.TEXTURE0+2-ve),t.bindTexture(t.TEXTURE_2D,ae),ae===o.pile)t.generateMipmap(t.TEXTURE_2D);t.uniform1i(se.u(L),2-ve)}t.uniform2f(se.u("uRes"),fe,Y),t.uniform1f(se.u("uUnit"),X),t.uniform2f(se.u("uOrigin"),De,K),t.uniform2f(se.u("uSun"),...Ve),t.uniform4f(se.u("uBlade"),h.x,h.y,At,s.blade??19),t.uniform1f(se.u("uTime"),Pe?0:s.t),t.uniform1f(se.u("uWind"),Pe?0:1.5),t.drawArrays(t.TRIANGLE_STRIP,0,4);let[kt,ut]=o.herd;if(pt.length){t.bindBuffer(t.ARRAY_BUFFER,kt.buf);let ve=(L)=>s.floor?s.floor(L):T*A(0.84,0.99);for(let L of pt.splice(0))for(let ae=0;ae<Ui;ae++)t.bufferSubData(t.ARRAY_BUFFER,p*so*4,new Float32Array([L.x+A(-9,9),L.y+A(-9,9),A(-90,90),A(-190,-20),A(6.28),A(-6,6),L.s*A(1.6,5),Math.max(ve(L.x),L.y+A(10,60)),...L.col.map((Ge)=>Ge/255),A(2.6,5.6)])),p=(p+1)%io,c=Math.min(c+1,io);t.bindBuffer(t.ARRAY_BUFFER,null)}if(!c)return;let je=o.move;t.useProgram(je.p),t.uniform1f(je.u("uDt"),te),t.uniform1f(je.u("uTime"),s.t),t.uniform1f(je.u("uMelt"),s.melt??0),t.uniform4f(je.u("uBlade"),h.x,h.y,h.x-y.x,h.y-y.y),y={x:h.x,y:h.y},t.bindVertexArray(kt.move),t.bindTransformFeedback(t.TRANSFORM_FEEDBACK,o.feedback),t.bindBufferBase(t.TRANSFORM_FEEDBACK_BUFFER,0,ut.buf),t.enable(t.RASTERIZER_DISCARD),t.beginTransformFeedback(t.POINTS),t.drawArrays(t.POINTS,0,c),t.endTransformFeedback(),t.disable(t.RASTERIZER_DISCARD),t.bindBufferBase(t.TRANSFORM_FEEDBACK_BUFFER,0,null),t.bindTransformFeedback(t.TRANSFORM_FEEDBACK,null);let qe=o.tuft;t.useProgram(qe.p),t.uniform2f(qe.u("uRes"),fe,Y),t.uniform2f(qe.u("uOrigin"),De,K),t.uniform1f(qe.u("uUnit"),X),t.uniform3f(qe.u("uTint"),...Tt),t.bindVertexArray(ut.draw),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,o.hair),t.uniform1i(qe.u("uHair"),0),t.enable(t.BLEND),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,c),t.bindVertexArray(null),o.herd.reverse()}};return nt}var N=null,Tn,lo,uo,co;function fo(){if(N){if(N.state==="suspended")N.resume();return}try{N=new AudioContext,Tn=new OscillatorNode(N,{type:"sawtooth",frequency:92}),lo=new GainNode(N,{gain:0}),Tn.connect(new BiquadFilterNode(N,{type:"lowpass",frequency:620})).connect(lo).connect(N.destination),Tn.start();let e=new AudioBuffer({length:N.sampleRate,sampleRate:N.sampleRate}),t=e.getChannelData(0);for(let o=0;o<t.length;o++)t[o]=(Math.random()*2-1)*(o%520<330?1:0.25);let n=new AudioBufferSourceNode(N,{buffer:e,loop:!0});uo=new BiquadFilterNode(N,{type:"bandpass",frequency:2600,Q:0.8}),co=new GainNode(N,{gain:0}),n.connect(uo).connect(co).connect(N.destination),n.start()}catch{N=null}}function mr(){N?.close(),N=null}function po(e,t,n){if(!N)return;let o=N.currentTime,r=e&&!xn()?1:0;lo.gain.setTargetAtTime(r*(0.03+0.03*t),o,0.03),Tn.frequency.setTargetAtTime(100+120*n-22*t,o,0.03),co.gain.setTargetAtTime(r*0.32*Math.sqrt(t),o,t>0?0.012:0.04),uo.frequency.setTargetAtTime(3000-1500*n+900*t,o,0.03)}function tt(e,t,n,o,r,i=0){if(!N||xn())return;let a=N.currentTime+i,u=new OscillatorNode(N,{type:e}),p=new GainNode(N);u.frequency.setValueAtTime(t,a),u.frequency.exponentialRampToValueAtTime(n,a+o),p.gain.setValueAtTime(r,a),p.gain.exponentialRampToValueAtTime(0.0008,a+o),u.connect(p).connect(N.destination),u.start(a),u.stop(a+o)}function Fe(e=1){if(!N||xn())return;let t=N.currentTime,n=0.62,o=new OscillatorNode(N,{type:"sawtooth"}),r=new OscillatorNode(N,{frequency:11}),i=new GainNode(N,{gain:0.42}),a=new GainNode(N,{gain:0.6}),u=new GainNode(N);o.frequency.setValueAtTime(300*e,t),o.frequency.linearRampToValueAtTime(365*e,t+0.1),o.frequency.linearRampToValueAtTime(255*e,t+n),u.gain.setValueAtTime(0.001,t),u.gain.linearRampToValueAtTime(0.2,t+0.05),u.gain.linearRampToValueAtTime(0.001,t+n),r.connect(i).connect(a.gain),o.connect(new BiquadFilterNode(N,{type:"bandpass",frequency:1050,Q:1.1})).connect(a).connect(u).connect(N.destination);for(let p of[o,r])p.start(t),p.stop(t+n)}var An=()=>tt("triangle",520,130,0.16,0.2);function ho(e){let t=[0,2,4,7,9],n=Math.min(e,17),o=392*2**((t[n%5]+12*Math.floor(n/5))/12);tt("triangle",o,o*1.01,0.22,0.2),tt("sine",190,48,0.16,0.34)}var hr=0;function br(){if(!N||N.currentTime-hr<0.08)return;hr=N.currentTime,tt("triangle",330+Math.random()*60,180,0.07,0.06)}var mo=(e)=>[0,0.05].forEach((t,n)=>tt("square",1200+e*90+n*700,2600+e*90,0.18,0.035,t)),tn=()=>tt("square",2300,1700,0.07,0.05),vr=()=>tt("square",900,880,0.04,0.03),ht=()=>[523,587,784,880,1047].forEach((e,t)=>tt("triangle",e,e*0.995,0.5,0.16,t*0.1)),xr=()=>[392,330,262,196].forEach((e,t)=>tt("triangle",e,e*0.97,0.45,0.18,t*0.17));var re=9;class Q{o;cv=document.createElement("canvas");dead=!1;v=0;left=0;total=0;c;cw;rows;cell;px;alive;cuts=[];last=0;constructor(e,t){if(this.o=e,this.cell=e.cell??4,this.cw=Math.ceil((e.w+re*2)/this.cell),this.rows=Math.ceil((e.h+re*2)/this.cell),this.cv.width=Math.ceil((e.w+re*2)*H),this.cv.height=Math.ceil((e.h+re*2)*H),this.c=this.cv.getContext("2d"),!t){this.paint();return}this.c.drawImage(t.cv,0,0),this.c.setTransform(H,0,0,H,re*H,re*H),this.px=t.px,this.alive=t.alive.slice(),this.total=this.left=t.total,this.v=1}get x(){return this.o.x+(this.o.group?.x??0)}get y(){return this.o.y+(this.o.group?.y??0)}get w(){return this.cv.width/H}get h(){return this.cv.height/H}get mid(){return[this.x+this.o.w/2,this.y+this.o.h/2]}paint(){let{c:e,cell:t}=this;e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,this.cv.width,this.cv.height),e.setTransform(H,0,0,H,re*H,re*H),e.save(),this.o.draw(e),e.restore();let n=document.createElement("canvas");n.width=this.cw,n.height=this.rows;let o=n.getContext("2d",{willReadFrequently:!0});o.scale(1/t,1/t),o.drawImage(this.cv,0,0,this.w,this.h),this.px=o.getImageData(0,0,this.cw,this.rows).data,this.alive=new Uint8Array(this.cw*this.rows),this.total=0;for(let i=0;i<this.alive.length;i++)if(this.px[i*4+3]>90)this.alive[i]=1,this.total++;if(this.left=this.total,this.v++,!Ze&&this.o.fur!==0)this.comb();let r=this.cuts;this.cuts=[];for(let[i,a,u]of r)this.wipe(i,a,u)}tint(e,t){let n=(o)=>ee(Math.round(this.px[e*4+o]+t),0,255);return[n(0),n(1),n(2)]}get hue(){return this.tint(Math.max(0,this.alive.indexOf(1)),6)}comb(){let{c:e,cell:t,cw:n,alive:o}=this,{fur:r=1,len:i=6,flow:a=1.4}=this.o;e.lineCap="round";for(let u=0;u<this.rows;u++)for(let p=0;p<n;p++){let c=u*n+p;if(!o[c])continue;let d=(o[c+1]?0:1)-(o[c-1]?0:1),v=(o[c+n]?0:1)-(o[c-n]?0:1),x=d!==0||v!==0,y=x?2:Math.floor(r+Math.random());for(let P=0;P<y;P++){let M=x?Math.atan2(v,d)+A(-0.8,0.8):a+A(-0.7,0.7),V=i*A(0.6,1.2),W=p*t-re+A(t),G=u*t-re+A(t);e.strokeStyle=`rgb(${this.tint(c,A(-16,16)).join()})`,e.lineWidth=A(0.8,1.7),e.beginPath(),e.moveTo(W,G),e.quadraticCurveTo(W+Math.cos(M+0.5)*V*0.6,G+Math.sin(M+0.5)*V*0.6,W+Math.cos(M)*V,G+Math.sin(M)*V),e.stroke()}}}some(e,t,n,o){let r=this.cell;e+=re,t+=re;let i=Math.min(this.cw-1,Math.floor((e+n)/r)),a=Math.min(this.rows-1,Math.floor((t+n)/r));for(let u=Math.max(0,Math.floor((t-n)/r));u<=a;u++)for(let p=Math.max(0,Math.floor((e-n)/r));p<=i;p++){let c=u*this.cw+p;if(this.alive[c]&&Math.hypot((p+0.5)*r-e,(u+0.5)*r-t)<=n&&o(c))return!0}return!1}touches(e,t,n){return this.some(e-this.x,t-this.y,n,()=>!0)}wipe(e,t,n){let o=0;if(this.some(e,t,n,(i)=>{this.alive[i]=0,this.last=i,o++}),!o)return 0;this.left-=o,this.v++;let r=this.c;r.globalCompositeOperation="destination-out",r.fillStyle="#000",r.beginPath(),r.arc(e,t,n,0,Ce);for(let i=0;i<5;i++){let a=A(Ce);r.moveTo(e,t),r.arc(e+Math.cos(a)*n*0.8,t+Math.sin(a)*n*0.8,n*0.33,0,Ce)}if(r.fill(),r.globalCompositeOperation="source-over",this.o.live)this.cuts.push([e,t,n]);return o}cut(e,t,n,o=1){if(this.dead||this.o.solid)return 0;if(e+n<this.x-re||t+n<this.y-re||e-n>this.x+this.o.w+re||t-n>this.y+this.o.h+re)return 0;let r=this.wipe(e-this.x,t-this.y,n);if(!r)return 0;s.dirty=!0;for(let i=Math.min(5,r*0.14)*o;i>0;i--){if(Math.random()>Math.min(0.9,i))continue;we(e+A(-n,n)*0.7,t+A(-n,n)*0.7,this.tint(this.last,6),this.o.wool?1.35:0.8)}if(1-this.left/this.total>=(this.o.pop??0.5))this.fall();return r}drop(){if(this.dead)return;this.dead=!0,et.push({sprite:this.sprite(),vx:A(-60,60),vy:-140,va:A(-2,2)})}fall(){let{o:e}=this,t=this.hue;this.drop();for(let n=0;n<(e.wool?8:7);n++)we(this.x+A(e.w),this.y+A(e.h),t,e.wool?1.4:0.9);if(An(),e.keep)vn(e.id);if(!e.wool)ue({other:_.peek().other+1});e.onpop?.()}sprite(){let[e,t]=this.mid,n=s.itch&&s.t%2.2<0.55&&s.itch()===this;return{cv:this.cv,v:this.v,w:this.w,h:this.h,fur:this.o.nap??0.15,curl:this.o.curl,x:e-this.o.w/2-re+this.w/2,y:t-this.o.h/2-re+this.h/2,rot:n?Math.sin(s.t*38)*0.1:0,dim:!this.o.loose&&!this.o.ov}}}var z=(e,t,n,o,r,i=0)=>{e.beginPath(),e.ellipse(t,n,o,r,i,0,Ce),e.fill()},be=(e,t,n,o,r,i)=>{e.beginPath(),e.roundRect(t,n,o,r,i),e.fill()},kn=(e,t)=>{for(let[n,o,r]of t)e.moveTo(n+r,o),e.arc(n,o,r,0,Ce)},We=(e,t,n)=>{e.fillStyle=t,e.beginPath(),kn(e,n),e.fill()};function _t(e,t="#d3312b",n="#98201f",o=17){e.save(),e.rotate(-0.5),e.fillStyle=n,be(e,-14,13,30,66,12),e.fillStyle=t,be(e,-15,11,25,64,11),e.fillStyle=Z,be(e,-7,34,8,17,4),e.fillStyle="#8d97a6",be(e,-o,1,o*2,14,3),e.fillStyle="#dfe6ee",be(e,-o,0,o*2,8,2);for(let r=-o+1;r<o-2;r+=4.8)e.fillRect(r,-6,2.8,8);e.restore()}var Wi=[[108,74,"#ecd9b5","#cbaa7b",0.6],[127,90,"#fbf0da","#dcc49c",0.86],[148,108,"#fffaf0","#e6d4b6",1]];function vo(e,t){let[n,o,r,i,a]=Wi[e],u=(n*2+20)*t,p=(o*2+20)*t;return{id:"wool",curl:t,x:-u/2,y:-p/2-6*t,w:u,h:p,cell:t>1.3?9:t<0.5?4:6,nap:a*Math.min(1,0.4+t*0.6),fur:2,len:9*t+2,pop:0.8,wool:!0,drag:4,draw(c){c.translate(u/2,p/2),c.scale(t,t);let d=Array.from({length:15},(v,x)=>{let y=x/15*Ce;return[Math.cos(y)*(n-20),Math.sin(y)*(o-20),26+x*7%5]});if(We(c,i,d),z(c,0,0,n-10,o-10),c.beginPath(),kn(c,d),c.ellipse(0,0,n-10,o-10,0,0,Ce),c.clip(),We(c,r,d.map(([v,x,y])=>[v-5,x-13,y])),z(c,-5,-12,n-12,o-12),Ze)return;c.strokeStyle=i,c.lineWidth=3.5,c.lineCap="round";for(let v=-o+28,x=0;v<o-20;v+=30,x++)for(let y=-n+26+x%2*18;y<n-14;y+=38){if(Math.hypot(y/n,v/o)>0.85)continue;c.beginPath(),c.arc(y,v,9,2.6,6.6),c.stroke()}}}}class bo{s;fur;cv=document.createElement("canvas");c=this.cv.getContext("2d");v=0;constructor(e,t,n,o){this.s=n;this.fur=o;this.cv.width=Math.ceil(e*n*H),this.cv.height=Math.ceil(t*n*H)}draw(e,t,n){let{c:o,cv:r,s:i}=this;return o.setTransform(1,0,0,1,0,0),o.clearRect(0,0,r.width,r.height),o.setTransform(H*i,0,0,H*i,r.width/2,r.height/2),n(o),{cv:r,v:++this.v,x:e,y:t,w:r.width/H,h:r.height/H,rot:0,fur:this.fur,dim:!0}}}class ce{s;at;dead=!1;hop=0;hopV=0;fall=0;landed=!1;o;wools=[];done=!1;blink=A(3);body;face;constructor(e,t,n,o,r={}){this.s=n;if(this.at={x:e,y:t},this.o=r,this.body=new bo(r.barber?520:360,460,n,0.09),this.face=new bo(130,110,n,0.07),r.ghost)return;s.list.push(this);for(let i of o)this.grow(i);s.list.push(new Mn(this))}get bald(){return this.o.ghost?!!this.o.air:this.wools.every((e)=>e.dead)}headAt(){let{at:e,s:t,hop:n}=this;return this.o.barber?[e.x,e.y-n-112*t]:[e.x-122*t,e.y-n-34*t]}handAt(){let e=this.at.x+104*this.s,t=this.at.y-this.hop-78*this.s+Math.sin(s.t*5)*7;if(!h.seen||h.life<=0)return[e,t];let n=h.x-e,o=h.y-t,r=Math.hypot(n,o)+0.01,i=Math.min(Math.max(r-12,0),58*this.s)*ee((260-r)/120,0,1);return[e+n/r*i,t+o/r*i]}hit(e,t){let[n,o]=this.o.barber?[60,88]:[98,64];return Math.hypot((e-this.at.x)/n,(t-this.at.y)/o)<this.s}jump(e){this.hopV=e}cry(e=1,t=1){let[n,o]=this.headAt();wn(n,o-60*this.s,e),Fe(t)}grow(e){let t=new Q({...vo(e,this.s),group:this.at,onpop:()=>{if(!this.bald||this.done)return;this.done=!0,ue({sheep:_.peek().sheep+1}),this.jump(330),this.cry(1.2,1.15),this.o.onbald?.()}});this.wools.push(t),s.list.push(t)}sprite(){return this.body.draw(this.at.x,this.at.y,(e)=>this.paint(e))}paintBarber(e){let t=this.hop/this.s,n=(...u)=>{e.beginPath(),e.moveTo(u[0],u[1]),e.quadraticCurveTo(u[2],u[3],u[4],u[5]),e.stroke()};e.fillStyle="rgba(16,45,44,.4)",z(e,0,134,88,15),e.translate(0,-t),e.strokeStyle="#3b2330",e.lineWidth=18,e.lineCap="round",n(-26,60,-28,95,-28,124),n(26,60,28,95,28,124),n(-48,-34,-112,0,-52,30),e.fillStyle="#d98f7e",z(e,0,4,62,90),e.save(),e.clip(),e.fillStyle="#f3b8a2",z(e,-5,-6,60,88),e.fillStyle="#2f63a8",be(e,-40,-36,80,160,12),e.fillRect(-70,14,140,100),e.fillStyle=Z,be(e,-24,30,48,32,5),e.restore(),e.strokeStyle="#2f63a8",e.lineWidth=7,n(-34,-32,-34,-56,-22,-76),n(34,-32,34,-56,22,-76);let[o,r]=this.handAt(),i=(o-this.at.x)/this.s,a=(r-this.at.y)/this.s+t;e.strokeStyle="#4a2c3a",e.lineWidth=19,n(44,-36,74,34,i+26,a+52),e.save(),e.translate(i,a),e.scale(1.3,1.3),_t(e,"#2f63a8","#1f4478"),e.restore(),e.fillStyle="#3b2330",z(e,i+28,a+53,17,12,0.5)}paint(e){if(this.o.barber)return this.paintBarber(e);let t=this.o.step??(this.o.walk?Math.sin(s.t*9)*7:0),n=this.hop/this.s;if(!this.o.air)e.fillStyle="rgba(16,45,44,.4)",z(e,0,134,122,17);e.translate(0,-n),e.strokeStyle="#3b2330",e.lineWidth=17,e.lineCap="round";for(let[o,r]of[[-62,t],[-28,-t],[38,t],[70,-t]])e.beginPath(),e.moveTo(o,40),e.lineTo(o+r,122),e.stroke();e.fillStyle="#d98f7e",z(e,0,2,100,67),e.save(),e.clip(),e.fillStyle="#f3b8a2",z(e,-6,-10,98,62),e.strokeStyle="#c97a6c",e.lineWidth=2.5;for(let[o,r]of[[-50,-20],[-12,18],[30,-28],[60,10],[8,-44],[-34,36]])e.beginPath(),e.moveTo(o,r),e.lineTo(o+6,r-9),e.moveTo(o+7,r+2),e.lineTo(o+13,r-6),e.stroke();e.restore(),e.fillStyle="#f3b8a2",z(e,101,-14+Math.sin(s.t*12)*3,14,9,-0.6)}faceSprite(){let[e,t]=this.headAt();return this.face.draw(e,t,(n)=>this.paintFace(n))}paintFace(e){let t=this.o.sleepy||!this.o.ghost&&(s.t+this.blink)%3.4<0.13;e.rotate(Math.sin(s.t*1.7+this.blink)*0.05),e.fillStyle="#2f1a28",z(e,32,-14,25,10,0.4),z(e,-30,-12,23,9,-0.4),e.fillStyle="#4a2c3a",z(e,0,4,29,40),e.fillStyle="#5d3a49",z(e,-5,-3,21,30),e.lineCap="round";for(let n of[-1,1])e.save(),e.scale(n,1),e.lineWidth=11,e.strokeStyle="#d8b48c",e.beginPath(),e.arc(27,-25,14,3.4,7.4),e.stroke(),e.restore();for(let n of[-12,12])if(t)e.strokeStyle=Z,e.lineWidth=3,e.beginPath(),e.moveTo(n-7,-2),e.lineTo(n+7,-2),e.stroke();else e.fillStyle=Z,z(e,n,-3,9,10),e.fillStyle="#1b0d18",be(e,n-6,-5,12,5,2);if(e.strokeStyle="#f0b6a4",e.lineWidth=3,e.beginPath(),e.moveTo(-6,24),e.lineTo(0,29),e.lineTo(6,24),e.moveTo(0,29),e.lineTo(0,34),e.stroke(),this.bald)e.fillStyle="rgba(240,110,100,.55)",z(e,-18,12,7,4),z(e,18,12,7,4)}tick(e){if(!this.hopV&&this.hop<=0)return;if(this.hop+=this.hopV*e,this.hopV-=1300*e,this.hop<=0)this.hop=this.hopV=0}}class Mn{sheep;constructor(e){this.sheep=e}get dead(){return this.sheep.dead}sprite(){return this.sheep.faceSprite()}hit(e,t){let[n,o]=this.sheep.headAt();return Math.hypot(e-n,(t-o)*0.8)<36*this.sheep.s}}var Ne=(e)=>{let t=new Q(e);return s.list.push(t),t},Sn=(e,t)=>(E.font=`${t}px ${me}`,E.measureText(e).width);function yr(e,t,n,o,r=Le,i={}){let a=Sn(e,o),u=o*1.12,p={id:e,ch:e,x:t,y:n-u/2,w:a,h:u,cell:o>60?5:o>30?3.5:3,loose:!0,drag:3,nap:o<24?0:ee(o/420,0.05,0.24),fur:o>30?1:0,len:ee(o/13,2.4,7),draw(x){x.font=`${o}px ${me}`,x.textBaseline="middle",x.textAlign="center",x.fillStyle=r,x.fillText(e,a/2,u/2+o*0.03)},...i},c=`${e} ${o} ${r} ${H} ${Ze}`,d=En.get(c);if(!d){if(En.size>60)En.clear();En.set(c,d=new Q(p))}let v=new Q(p,d);return s.list.push(v),v}var En=new Map;function q(e,t,n,o,r={}){let{col:i,key:a,from:u=0,...p}=r,c=[...e].map((x)=>Sn(x,o)),d=t-c.reduce((x,y)=>x+y,0)/2,v=[];return[...e].forEach((x,y)=>{let P=a?a+(u+y):x;if(!a||!Ye(P))v.push(yr(x,d,n,o,i,{...p,id:P,keep:a!==void 0}));d+=c[y]}),v}var Dt=(e,t,n,o)=>yr(e,t-Sn(e,o)/2,n,o,Le,{id:"note"});function ze(e,t,n,o,r="#f3cf93",i={}){return Ne({id:"board",x:e-n/2,y:t-o/2,w:n,h:o,cell:6,nap:0.16,len:5,flow:0,pop:0.6,draw(a){a.fillStyle="#8f4f2b",be(a,0,3,n,o-3,12),a.fillStyle=r,be(a,5,6,n-10,o-14,8)},...i})}function mt(e,t,n,o,r,i={}){let{key:a,ov:u}=i,p=[...e].length;if(a&&[...e].every((y,P)=>Ye(a+P)))return;let c=Sn(e,o)+54,d=o+34,v=ze(t,n,c,d,"#ffd84f",{ov:u,onpop(){if(x.forEach((y)=>y.drop()),a)for(let y=0;y<p;y++)vn(a+y)}}),x=q(e,t,n-1,o,{key:a,ov:u,onpop(){let y=x.filter((P)=>!P.dead);if(!y.length)v.drop();i.after?.(y)}});s.buttons.push({x:t-c/2,y:n-d/2,w:c,h:d,label:e,act:r,ov:u,main:!0,ok:()=>!v.dead&&x.some((y)=>!y.dead)})}function Rn(e,t,n,o){let r=190*n,i=92*n,a=[[38,60,28],[72,42,36],[112,38,34],[150,58,30],[95,64,28]];return Ne({id:"cloud",x:e-r/2,y:t-i/2,w:r,h:i,cell:6,nap:0.9,curl:1,fur:1.5,len:7,pop:0.62,onpop:o,draw(u){u.scale(n,n),We(u,"#f2b9a4",a),u.beginPath(),kn(u,a),u.clip(),We(u,"#ffeadb",a.map(([p,c,d])=>[p-3,c-9,d]))}})}function wr(e,t){return Ne({id:"pole",x:e-23,y:t-95,w:46,h:190,cell:5,nap:0.12,len:4,pop:0.55,draw(r){r.fillStyle="#8d97a6";for(let i of[0,164])be(r,0,i,46,26,8);r.beginPath(),r.rect(5,24,36,142),r.clip(),r.fillStyle=Z,r.fillRect(0,0,46,190),r.lineWidth=13;for(let i=-1;i<8;i++)r.strokeStyle=i%2?"#d3312b":"#2f63a8",r.beginPath(),r.moveTo(-6,i*27+40),r.lineTo(52,i*27),r.stroke()}})}function xo(e,t,n){s.time=s.limit=n,s.clock=Ne({id:"clock",live:!0,loose:!0,drag:3,x:e-41,y:t-41-8,w:82,h:90,cell:5,nap:0.14,len:5,onpop:()=>void(s.time=null),draw(r){r.fillStyle="#98201f",be(r,33,0,16,12,4),z(r,41,49,41,41),r.fillStyle="#d3312b",z(r,40,47,39,39),r.fillStyle=Z,z(r,41,48,32,32),r.fillStyle=Le,r.font=`44px ${me}`,r.textAlign="center",r.textBaseline="middle",r.fillText(String(Math.max(0,Math.ceil(s.time??0))),41,51)}})}function Tr(e){let t=Ne({id:"restart",loose:!0,solid:!0,top:!0,x:14,y:14,w:38,h:38,nap:0.08,len:4,draw(i){i.fillStyle="#ffd84f",i.beginPath(),i.arc(19,19,19,0,7),i.fill(),i.translate(19,19),i.scale(0.8,0.8),i.translate(-19,-19),i.strokeStyle=i.fillStyle=Le,i.lineWidth=5,i.lineCap="round",i.beginPath(),i.arc(19,20,12,-0.6,4.4),i.stroke(),i.beginPath();for(let[a,u]of[[13,1],[27,8],[14,16]])i.lineTo(a,u);i.fill()}}),n,o=[],r=()=>{n?.forEach((i)=>i.drop()),n=void 0,s.buttons=s.buttons.filter((i)=>!o.includes(i))};s.buttons.push({x:8,y:8,w:50,h:50,label:"さいしょから",ok:()=>!t.dead,act(){if(n)return r();let[i,a]=[s.list.length,s.buttons.length],u=T*0.36;ze(f/2,u,340,190,void 0,{nap:0.05}),q("さいしょから？",f/2,u-45,36),mt("はい",f/2-82,u+38,27,()=>{r(),e()}),mt("やめる",f/2+70,u+38,27,r),n=s.list.slice(i).filter((p)=>p instanceof Q);for(let p of n)p.o.top=!0;o=s.buttons.slice(a)}})}function Ar(){if(Ye("speaker"))return;let e=(n,o)=>{n.moveTo(21+o*Math.cos(-0.9),19+o*Math.sin(-0.9)),n.arc(21,19,o,-0.9,0.9)},t=Ne({id:"speaker",keep:!0,live:!0,loose:!0,x:f-52,y:14,w:38,h:38,nap:0.08,len:4,draw(n){n.fillStyle=n.strokeStyle=Le,n.beginPath();for(let[o,r]of[[2,13],[10,13],[20,4],[20,34],[10,25],[2,25]])n.lineTo(o,r);if(n.fill(),n.lineWidth=4,n.lineCap="round",n.beginPath(),_.peek().quiet)n.moveTo(26,14),n.lineTo(35,24),n.moveTo(35,14),n.lineTo(26,24);else e(n,6),e(n,14);n.stroke()}});s.buttons.push({x:f-58,y:8,w:50,h:50,label:"音",ok:()=>!t.dead,act(){ue({quiet:!_.peek().quiet}),t.paint()}})}function Me(e={}){e.behind?.();let t=(d)=>void(e.fresh?Ne(d):Ye(d.id)||Ne({...d,keep:!0}));s.sky=Ne({id:"sky",x:-2,y:-2,w:f+4,h:pe+70,cell:9,nap:0.3,len:15,flow:0,pop:9,drag:1.4,draw(d){let v=d.createLinearGradient(0,0,0,pe);v.addColorStop(0,"#ee5b45"),v.addColorStop(0.55,"#fb9a69"),v.addColorStop(1,"#ffd59c"),d.fillStyle=v,d.fillRect(0,0,f+4,pe+70)}});let n=58,[o,r]=e.sun??[0.78,0.4];t({id:"sun",x:f*o-n,y:pe*r-n,w:n*2,h:n*2,cell:6,nap:0.7,curl:1,fur:2,len:9,pop:0.55,draw(d){d.fillStyle="#ffe9b0",z(d,n,n,n,n),d.fillStyle="#fff6d6",z(d,n-5,n-7,n-13,n-13)}});let i=380,a=150;t({id:"fuji",x:f*0.64-i/2,y:pe-a+18,w:i,h:a,cell:7,nap:0.35,fur:1.5,len:7,flow:1.9,draw(d){d.beginPath(),d.moveTo(0,a),d.quadraticCurveTo(120,a-34,160,6),d.quadraticCurveTo(190,-2,220,6),d.quadraticCurveTo(260,a-34,i,a),d.closePath(),d.fillStyle="#6a4a86",d.fill(),d.clip();let v=(x,y)=>{d.fillStyle=x,d.beginPath();for(let[P,M]of y)d.lineTo(P,M);d.fill()};v("#563a72",[[196,0],[i,0],[i,a],[226,a]]),v("#fff1e4",[[130,-4],[250,-4],[243,52],[224,38],[207,60],[190,40],[170,58],[156,40],[136,54]])}});for(let[d,v,x]of e.clouds??[])Rn(d*f,v*pe,x);let u=T-pe+40;if(s.ground=Ne({id:"ground",x:-2,y:pe-26,w:f+4,h:u,cell:9,nap:0.55,fur:2.4,len:13,flow:-1.5,pop:9,drag:1.6,draw(d){let v=(x,y,P)=>{d.fillStyle=P,d.beginPath(),d.moveTo(0,x+y),d.bezierCurveTo(f*0.3,x-y,f*0.6,x+y*1.6,f+4,x-y*0.3),d.lineTo(f+4,u),d.lineTo(0,u),d.fill()};v(20,18,"#3f9468"),v(66,20,"#2f7d5b"),v(158,16,"#256a50")}}),!e.fence)return;let p=Math.ceil(f/96),c=f/p;for(let d=0;d<p;d++)s.fence.push(Ne({id:"fence",x:d*c,y:pe+14,w:c,h:74,cell:5,nap:0.14,len:5,draw(v){for(let x of[20,44])v.fillStyle="#c98a55",v.fillRect(0,x,c,11),v.fillStyle="#8f4f2b",v.fillRect(0,x+11,c,3);v.fillStyle="#dba06a",be(v,c/2-9,0,18,74,5),v.fillStyle="#a7653a",v.fillRect(c/2+4,4,5,68)}}))}function kr(){let e=document.createElement("canvas");e.width=Math.ceil(f*H),e.height=Math.ceil(T*H);let t=e.getContext("2d");t.scale(H,H),t.fillStyle="#21142b",t.fillRect(0,0,f,T),t.strokeStyle="#3a2743",t.lineWidth=15,t.beginPath();for(let n=-40;n<f+200;n+=170)t.moveTo(n,T),t.lineTo(n,0),t.lineTo(n+170,T*0.5),t.lineTo(n,T);for(let n of[0.27,0.7])t.moveTo(0,T*n),t.lineTo(f,T*n);t.stroke(),t.font=`26px ${me}`,t.fillStyle="#7b5c86",t.textAlign="center";for(let n=85,o=0;n<f+80;n+=170,o++)for(let r=70;r<T;r+=128)t.fillText("うら",n+o%2*24,r);return{cv:e,v:1,x:f/2,y:T/2,w:f,h:T,rot:0,fur:0,dim:!0}}var Ot;function Mr(e){if(!Ot){Ot=document.createElement("canvas"),Ot.width=Ot.height=160;let o=Ot.getContext("2d");We(o,"#e2c9a4",[[80,84,74]]),We(o,"#fff5e2",[[78,76,70]])}let t=[],n=92;for(let o=-10,r=0;o<T+n;o+=n*0.8,r++)for(let i=r%2*(n/2)-10;i<f+n;i+=n){let a=ee(e*1.7-Math.hypot(i-f/2,o-T/2)/Math.hypot(f,T)*0.9,0,1);if(a>0)t.push({cv:Ot,v:1,x:i,y:o,w:a*n*1.6,h:a*n*1.6,rot:0,curl:1.7,fur:0.9*a,dim:!0})}return t}var vt=6,xt=18,Er=1.8,Rr=1.5,Sr=11*Rr;class go{n;dead=!1;cols;art=document.createElement("canvas");c;v=0;tall=0;drawn=-1;wait=0;sunk=0;fall=0;holes=[];constructor(e){this.n=e;this.c=this.art.getContext("2d"),this.cols=new Float32Array(Math.ceil((f+xt*2)/vt)+1);let t=this.goal(),[n,o]=[A(6),A(6)];this.cols.forEach((r,i)=>this.cols[i]=t*(1+0.13*Math.sin(i*0.09+n)+0.07*Math.sin(i*0.23+o)))}goal(){return T*Math.min(1.2,0.85*(this.n/1000)**0.55)}at(e){let t=ee(Math.round((e+xt)/vt),0,this.cols.length-1);return T-this.cols[t]+this.sunk}add(e){this.n++;let t=0;for(let o of this.cols)t+=o;let n=Math.max(0,this.goal()*this.cols.length-t)*vt;for(let o=0;o<5;o++){let r=o<3?e+A(-70,70):A(f),i=A(28,60),a=Math.min(n/5/(i*1.77),60);this.cols.forEach((u,p)=>this.cols[p]=u+a*Math.exp(-(((p*vt-xt-r)/i)**2)))}this.v++}tick(e){if(this.fall)this.fall+=1500*e,this.sunk+=this.fall*e;if(this.dig(),this.wait-=e,this.v===this.drawn&&!this.holes.length||this.wait>0)return;this.wait=0.05;let t=this.cols;for(let n=0;n<3;n++)for(let o=1;o<t.length;o++){let r=t[o]-t[o-1],i=(Math.abs(r)-vt*0.8)*0.3;if(i<=0)continue;t[o]-=Math.sign(r)*i,t[o-1]+=Math.sign(r)*i}this.holes=this.holes.filter((n)=>s.t-n.t<Er),this.drawn=++this.v,this.paint()}dig(){if(!h.seen||h.life<=0||h.y<this.at(h.x)-20)return;let{x:e,y:t}=h,n=this.holes.at(-1);if(n&&Math.hypot(n.x-e,n.y-t)<12){n.t=s.t;return}if(this.holes.push({x:e,y:t,r:(s.blade??19)*1.1+22,t:s.t}),h.on&&Math.random()<0.4)we(e,t,[255,245,226],1)}drop(){this.fall||=60}hit(){return!1}paint(){let{c:e,cols:t,art:n}=this,o=Math.max(...t);this.tall=Math.ceil((o+14)/Sr)*Sr,n.width=Math.ceil((f+xt*2)/2),n.height=Math.ceil(this.tall/2),e.setTransform(0.5,0,0,0.5,0,0);let r=e.createLinearGradient(0,this.tall-o,0,this.tall);r.addColorStop(0,"#fffaf0"),r.addColorStop(Math.min(0.9,90/Math.max(o,1)),"#f3eadb"),r.addColorStop(1,"#d9cec0"),e.fillStyle=r,e.beginPath(),e.moveTo(0,this.tall),t.forEach((i,a)=>e.lineTo(a*vt,this.tall-i)),e.lineTo(f+xt*2,this.tall),e.fill(),t.forEach((i,a)=>{if(a%4||i<8)return;e.beginPath(),e.arc(a*vt,this.tall-i+6,Math.min(i*0.6,13+a*7%6),0,7),e.fill()}),e.globalCompositeOperation="destination-out";for(let i of this.holes){let a=1-((s.t-i.t)/Er)**2;if(a<=0)continue;e.beginPath(),e.arc(i.x+xt,i.y-(T-this.tall),i.r*a,0,7),e.fill()}e.globalCompositeOperation="source-over"}sprite(){return{cv:this.art,v:this.drawn,x:f/2,y:T-this.tall/2+this.sunk,w:f+xt*2,h:Math.max(1,this.tall),rot:0,curl:Rr,fur:0.5,dim:!0}}}var yo;function Pn(){if(yo?.key===H)return yo;let e=(t,n)=>new ce(0,0,1,[],{ghost:!0,air:t,step:n,walk:!0});return yo={key:H,legs:[-7,7].map((t)=>e(!1,t).sprite()),air:e(!0,7).sprite(),face:e(!1,0).faceSprite(),shy:e(!0,0).faceSprite()}}var Cn=new Map;function zi(e,t,n,o){let r={...vo(t,e),group:n,pop:0.5,onpop:o},i=`${t} ${e} ${H} ${Ze}`,a=Cn.get(i);if(!a){if(Cn.size>12)Cn.clear();Cn.set(i,a=new Q(r))}return new Q(r,a)}class nn{ty;s;dead=!1;bald=!1;at;wool;face=new Pr(this);flying=!1;lane=0;vx=0;vy=0;rot=0;spin=0;phase=A(9);constructor(e,t,n,o,r){this.ty=t;this.s=n;this.at={x:e,y:t},this.wool=zi(n,o,this.at,()=>{this.bald=!0,r(this)})}hit(){return!1}launch(e){let t=Math.hypot(h.vx,h.vy)+1;this.vx=h.vx/t*420*e+A(-160,160),this.vy=-A(620,900)*e,this.spin=A(6,13)*(this.vx<0?-1:1),this.flying=!0}tick(e,t=0){let{at:n}=this;if(this.flying){if(this.vy+=1500*e,n.x+=this.vx*e,n.y+=this.vy*e,this.rot+=this.spin*e,n.y>T+300)this.dead=!0;return}if(n.x-=t*e,n.y+=this.vy*e,this.vy+=1500*e,n.y>=this.ty)n.y=this.ty,this.vy=0}put(e,t,n){let{at:o,s:r,rot:i}=this,a=Math.cos(i)*r,u=Math.sin(i)*r;return{...e,x:o.x+t*a-n*u,y:o.y+t*u+n*a,w:e.w*r,h:e.h*r,rot:i}}sprite(){let e=Pn();return this.put(this.flying?e.air:e.legs[Math.floor(s.t*9+this.phase)%2],0,0)}faceSprite(){return this.put(this.bald?Pn().shy:Pn().face,-122,-34)}}class Pr{lamb;constructor(e){this.lamb=e}get dead(){return this.lamb.dead}hit(){return!1}sprite(){return this.lamb.faceSprite()}}var It=(e,t,n,...o)=>{e.strokeStyle=t,e.lineWidth=n,e.lineCap=e.lineJoin="round",e.beginPath();for(let[r,i]of o)e.lineTo(r,i);e.stroke()},at=(e,t,n,o,r)=>{e.fillStyle=t,e.beginPath(),e.arc(n,o,r,0,7),e.fill()},Cr=(e,t,n,o,r,i)=>{e.save(),e.translate(n,o),e.scale(t,t),_t(e,r,i),e.restore()},on=0,Hn=1,rn=2,Hr=3,Fn=4,_n=5,Lr=236,Ee=[{name:"刃",price:5,grow:1.75,max:12,icon:(e)=>Cr(e,0.42,-6,-12)},{name:"ヒツジ",price:3,grow:1.5,max:11,icon(e){for(let[t,n]of[[-6,-3],[4,-5],[9,2],[-1,4]])at(e,"#fff5e2",t,n,8);at(e,"#4a2c3a",-13,0,6)}},{name:"機械",price:8,grow:1.5,max:20,icon(e){It(e,"#5c6675",5,[12,-16],[-8,-16],[-8,-4]),Cr(e,0.3,-12,-2,"#2f63a8","#1f4478")}},{name:"毛なみ",price:18,grow:3.05,max:9,icon(e){for(let t of[-10,-2,6,14])It(e,t>0?"#e2a72e":"#c0925d",4,[t,13],[t+3,0],[t-3,-13])}},{name:"ライン",price:45,grow:4.6,max:4,icon(e){It(e,"#5c6675",16,[-12,4],[12,4]),It(e,"#2b1730",10,[-12,4],[12,4]),at(e,Z,-11,4,3),at(e,Z,11,4,3)}},{name:"全部",price:1080000,grow:1,max:1,icon:(e)=>{at(e,"#d3312b",0,0,15)}}],wo=(e,t)=>Math.round(Ee[e].price*Ee[e].grow**t),Vi=()=>({wool:0,levels:Ee.map(()=>0),steel:Ee.map(()=>0),shorn:0,feats:[],ms:0,rate:0,at:Date.now()}),Ln=[{id:"first",name:"見習い",at:10,opens:on},{id:"belt",name:"流れ作業",at:25,opens:Hn},{id:"arm",name:"機械化",at:40,opens:rn},{id:"nap",name:"いい毛",at:80,opens:Hr},{id:"108",name:"煩悩",at:108},{id:"line",name:"増築",at:150,opens:Fn},{id:"1000",name:"千匹",at:1000,opens:_n},{id:"combo",name:"ノリノリ"},{id:"haggle",name:"値切り上手"},{id:"sky",name:"空も毛"},{id:"self",name:"自腹"},{id:"feat",name:"実績も毛"}],To;function ji(){if(To?.key===H)return To;let e=(t,n,o)=>{let r=document.createElement("canvas");r.width=t*H,r.height=n*H;let i=r.getContext("2d");return i.scale(H,H),i.translate(t/2,n/2),o(i),r};return To={key:H,post:e(60,300,(t)=>{It(t,"#454d5a",20,[8,-140],[8,140]),It(t,"#8d97a6",11,[5,-140],[5,140])}),head:e(120,160,(t)=>{t.translate(-18,-40),t.scale(1.3,1.3),_t(t,"#2f63a8","#1f4478",24)})}}function Gi(e){let t=ee((Date.now()-e.at)/1000,0,28800);return t>20?Math.floor(e.rate*t*0.5):0}function Fr(){let e=_.peek().farm,t=e?.feats?structuredClone(e):Vi(),n=t.levels,o=(l)=>n[l]>0||t.shorn>=Ln.find((b)=>b.opens===l).at,r=!o(Hn),i=f>760,a=i?6:3,u=i?106:92,p=T-(u+7)*(6/a)-5,c=98;Me({fence:!0,fresh:!0,clouds:[[0.18,0.4,0.7]]}),s.night=0,s.hover=!0,s.swift=9000;let d=new go(t.shorn);s.floor=(l)=>Math.min(d.at(l)+A(0,34),T-4),s.melt=5;let v=()=>{let l=s.list.filter((S)=>S instanceof Q&&S.o.top||W&&(S===W||S===W.wool||S===W.face)),b=s.list.length-l.length-1;if(s.list[b]===d)return;s.list=[...s.list.filter((S)=>S!==d&&!l.includes(S)),d,...l]},x=!1,y=[],P=[],M=[],V=[],W,G=0,wt=-9,Oe=!1,nt=0,m=()=>2**n[Hr],I=()=>1+n[Fn],te=()=>(p-c)/I(),B=()=>r?1:Math.round(Math.min(0.85,te()/262,f/520)*50)/50,X=()=>1*1.18**n[Hn],De=()=>Math.max(62,X()*Lr*B()),K=(l)=>r?Math.min(p-125,T*0.6):c+te()*(l+0.5)-6*B();s.blade=25+n[on]*7;let fe=()=>{t.at=Date.now(),ue({farm:structuredClone(t)})},Y="",Tt=[],he,ne=()=>{let l=String(Math.floor(t.wool));if(l===Y||x||!t.shorn)return;Y=l;for(let b of Tt)b.dead=!0;Tt=q(l,f/2,40,Math.min(56,(f-120)/l.length/0.86),{col:Z,onpop(){Xe("self"),t.wool=parseInt(Tt.filter((b)=>!b.dead).map((b)=>b.o.ch).join("")||"0",10)}})},At=()=>{if(he)he.dead=!0;he=r?t.shorn?Dt(`${t.shorn}匹`,f/2,82,22):void 0:t.rate>=0.1?Dt(`毎秒 ${t.rate<10?t.rate.toFixed(1):Math.round(t.rate)}`,f/2,82,22):void 0},Ve=Ee.map(()=>[]),Ie=[],Be=Ee.map((l,b)=>wo(b,n[b])),se=(l)=>n[l]>=Ee[l].max,kt=(l)=>!se(l)&&t.wool>=Be[l],ut=Ee.map((l,b)=>kt(b)),je=(l)=>{let b=(f-10)/a;return[5+b*(l%a+0.5),p+(u+7)*(Math.floor(l/a)+0.5),b-7]},qe=(l)=>{for(let D of Ve[l])D.dead=!0;let[b,S,g]=je(l),R=se(l)?"済":String(Be[l]),k=t.steel[l]>0;Ve[l]=q(R,b,S+u*0.25,Math.min(25,(g-16)/R.length/0.86),{col:se(l)?"#8a6a4a":k?"#5c6675":"#c0271f",onpop(){Be[l]=parseInt(Ve[l].filter((D)=>!D.dead).map((D)=>D.o.ch).join("")||"0",10),mo(3),Xe("haggle")}})},ve=(l)=>{let b=Ee[l],[S,g,R]=je(l);Ie[l]=ze(S,g,R,u,void 0,{id:"card",live:!0,nap:0.04,draw(k){let D=ut[l]||se(l);k.fillStyle=D?"#8f4f2b":"#5e4540",k.beginPath(),k.roundRect(0,3,R,u-3,12),k.fill(),k.fillStyle=se(l)?"#d8bf95":D?"#ffd84f":"#c4a984",k.beginPath(),k.roundRect(5,6,R-10,u-14,8),k.fill(),k.save(),k.translate(27,u*0.35),k.scale(0.95,0.95),b.icon(k),k.restore(),k.fillStyle=Le,k.textBaseline="middle";let oe=Math.min(23,(R-84)/b.name.length);if(k.font=`${oe}px ${me}`,k.fillText(b.name,47,u*0.35),n[l]>0&&b.max>1)k.font=`15px ${me}`,k.textAlign="right",k.fillText(String(n[l]),R-12,u*0.35)},onpop(){for(let k of Ve[l])k.drop();U(1.2,()=>{if(x)return;ve(l),qe(l)})}})},L=(l)=>{if(x||se(l))return;if(t.wool<Be[l])return tn();if(t.wool-=Be[l],Be[l]<wo(l,n[l]))t.steel[l]=4;else t.steel[l]=Math.max(0,t.steel[l]-1);if(n[l]++,Be[l]=wo(l,n[l]),mo(n[l]),s.kick=0.7,s.blade=25+n[on]*7,l===on)h.pulse=1;if(l===rn||l===Fn)$e();if(l===Fn)for(let b of y.splice(0))b.launch(1);if(l===_n)Ro();Ie[l]?.paint(),qe(l),Y="",fe()},ae=(l)=>{let b=Ee[l];ut[l]=kt(l),ve(l),qe(l);let[S,g,R]=je(l);s.buttons.push({x:S-R/2,y:g-u/2,w:R,h:u,label:b.name,ok:()=>!x&&!Ie[l]?.dead,act:()=>L(l)})};Ee.forEach((l,b)=>o(b)&&ae(b));let Ge=()=>{let l=Ie.find((b)=>b&&!b.dead);return l?s.list.indexOf(l):s.list.length};function $e(){for(let R of M)R.dead=!0;let l=B(),b=30*l,S=s.list.indexOf(s.fence.at(-1))+1;M=Array.from({length:r?0:I()},(R,k)=>new Q({id:"belt",x:-14,y:K(k)+116*l,w:f+28,h:b,cell:5,nap:0.05,len:3,pop:0.5,draw(D){D.fillStyle="#454d5a",D.beginPath(),D.roundRect(0,0,f+28,b,b/2),D.fill(),D.fillStyle="#8d97a6",D.fillRect(0,0,f+28,b*0.3);for(let oe=12;oe<f+28;oe+=46*l)at(D,"#a8b2c0",oe,b*0.66,b*0.2)},onpop(){U(3,()=>x||$e())}})),s.list.splice(S,0,...M),V=M.map((R,k)=>s.t+k*0.23);let g=Math.min(n[rn],I()*3);P=Array.from({length:g},(R,k)=>{let D=k%I(),oe=Math.floor((g-1-D)/I())+1;return{line:D,x:f*(0.12+0.76*(Math.floor(k/I())+0.5)/oe),y:K(D),phase:k*1.7}})}$e();let Mt={dead:!1,hit:()=>!1,draw(){let l=ji(),b=B();return P.flatMap((S)=>{let g=K(S.line)-te()/2,R=S.y+24*b-g;return[{cv:l.post,v:1,x:S.x+14*b,y:g+R/2,w:60*b,h:R,rot:0,fur:0.03,dim:!0},{cv:l.head,v:1,x:S.x+18*b,y:S.y+40*b,w:120*b,h:160*b,rot:0,fur:0.05,dim:!0}]})},sprite:()=>Mt.draw()[0]??Pn().face},$t=(l)=>{let b=B(),S=Math.max(0,n[rn]-P.length),g=(2.6+n[rn]*0.1+S*0.5)*6.28,R=(30+n[on]*1.6)*b;Oe=!1;for(let k of P){let D=k.y||K(k.line),oe=K(k.line)+Math.sin(s.t*g+k.phase)*78*b,Rt=y.filter((Te)=>Te.lane===k.line&&!Te.bald&&!Te.flying&&Math.abs(Te.at.x-k.x)<150*b),Ke=ee(Math.ceil(Math.abs(oe-D)/(R*0.9)),1,5);for(let Te=1;Te<=Ke;Te++)for(let Qr of Rt)Qr.wool.cut(k.x,D+(oe-D)*Te/Ke,R,0.3);k.y=oe}},Et=(l)=>{let b=et.at(-1);if(b)b.home={x:f/2,y:40,t:0,x0:b.sprite.x,y0:b.sprite.y,w:b.sprite.w,h:b.sprite.h,bend:A(-70,70)};if(t.shorn++,d.add(l.at.x),l===W)return Yr(l);if(t.shorn===1)Y="";let S=m();if(Oe){if(G=s.t-wt<1.3?G+1:0,G>=10)Xe("combo");if(wt=s.t,S*=1+Math.min(G,8)*0.5,ho(G),navigator.vibrate?.(14),s.stop=Math.max(0,0.05-G*0.006),s.kick=Math.max(s.kick,0.8),l.vy=-420,G%4===0)Fe(A(1.1,1.6));S=Math.ceil(S),ro(l.at.x,l.at.y-90*l.s,`+${S}`,1+Math.min(G,9)*0.07)}else br(),l.vy=-160;if(t.wool+=S,nt+=S,r)l.launch(0.9),y=y.filter((g)=>g!==l),U(0.1,()=>r&&un(0,f+150)),ne(),At();for(let g of Ln)if(g.at!==void 0&&t.shorn>=g.at)Xe(g.id)},ct=[],St;function Xe(l){if(x||t.feats.includes(l))return;t.feats.push(l);let b=Ln.find((S)=>S.id===l);if(ct.push(b),b.opens!==void 0)Kr(b.opens);if(!St)Ut()}function Ut(){let l=ct.shift();if(!l||x)return;let b=Math.min(f-40,380),S=St=ze(f/2,152,b,96,"#c0271f",{id:"feat",top:!0,nap:0,pop:0.45,draw(g){g.fillStyle="#e2a72e",g.beginPath(),g.roundRect(0,0,b,96,16),g.fill(),g.fillStyle="#c0271f",g.beginPath(),g.roundRect(6,6,b-12,84,11),g.fill();for(let R=0;R<9;R++)at(g,"#e2c9a4",50+Math.cos(R*0.7)*19,48+Math.sin(R*0.7)*19,11);if(at(g,"#fff5e2",50,48,20),g.textBaseline="middle",g.fillStyle="#ffd84f",g.font=`22px ${me}`,g.fillText("実績解除",88,28),g.fillStyle=Z,g.font=`38px ${me}`,g.fillText(l.name,88,64),l.at===void 0)return;g.textAlign="right",g.font=`22px ${me}`,g.fillText(`${l.at}匹`,b-20,28)},onpop:()=>Xe("feat")});ht(),s.kick=Math.max(s.kick,1),navigator.vibrate?.([20,40,20]);for(let g=0;g<16;g++)we(f/2+A(-b/2,b/2),150+A(-40,40),g%2?[255,216,79]:[255,245,226],1.2);U(ct.length?1.6:2.6,()=>{S.drop(),St=void 0,Ut()})}function Kr(l){if(l===Hn){for(let b of y.splice(0))b.launch(1);r=!1,$e(),s.kick=2,Fe(0.6)}if(!Ie[l])ae(l);fe()}let un=(l,b=f+170*B())=>{let S=B(),g=new nn(b,K(l),S,1,Et);g.lane=l,y.push(g),s.list.splice(s.list.indexOf(Mt),0,g,g.wool,g.face)};if(s.list.splice(Ge(),0,Mt),r)un(0,f+150);else for(let l=0;l<I();l++)un(l,f*0.56);let Ro=()=>{for(let l of y.splice(0))l.launch(1);P=[],s.blade=Math.max(s.blade??0,60),U(0.8,()=>{let l=Math.round(Math.min(f/300,(p-20)/225)*50)/50;W=new nn(f/2+12*l,p/2+14,l,2,Et),W.at.y=-T*0.7,W.wool.o.pop=0.72,y.push(W),s.list.splice(Ge(),0,W,W.wool,W.face),Fe(0.45)})},Yr=(l)=>{x=!0,s.hover=!1,s.floor=()=>T*1.1,s.mode="clear",s.stop=0.32,s.kick=3,navigator.vibrate?.(200),ho(12),U(0.05,()=>{l.launch(1.4),d.drop();for(let b of s.list)if(b instanceof Q&&b.o.id!=="wool"&&b.o.id!=="speaker")b.drop();for(let b=0;b<90;b++)we(A(f),A(T*0.8),[255,240,214],1.5);s.fence=[],s.kick=2.5,ht()}),U(1.2,Jr)},Jr=()=>{s.mode="play",s.blade=s.swift=s.bite=void 0;let l=t.ms/1000,{best:b}=_.peek(),S=b===null||l<b,{top:g}=_.peek(),R={ms:Math.round(t.ms),sheep:t.shorn,feats:t.feats.length};ue({farm:null,best:S?l:b,last:R,top:g&&g.ms<=R.ms?g:R}),xe.set(!0);let k=(Ke)=>`${Math.floor(Ke/60)}分${Math.floor(Ke%60)}秒`,D=String(t.shorn),oe=Math.min(f*0.86/D.length/0.86,150);q("刈ったヒツジ",f/2,T*0.1,34,{col:Z}),q(D,f/2,T*0.25,oe,{col:"#ff6a55"}),q(k(l),f/2,T*0.415,44,{col:Z}),q(S?"いちばん速い":`いちばんは${k(b)}`,f/2,T*0.495,24,{col:"#ffd84f"}),q(`実績 ${t.feats.length}/${Ln.length}`,f/2,T*0.555,24,{col:Z}),mt("もう一回",f/2,T*0.89,32,()=>gt.go("farm"));let Rt=f>700?7:4;for(let Ke=0;Ke<Rt;Ke++){let Te=new nn(f*(Ke+0.5)/Rt+8,T*0.64,0.27,1,()=>{});Te.bald=!0,s.list.unshift(Te,Te.face)}},cn=0,Bn=0,Co=0,qn=Gi(t);if(qn)t.wool+=qn,U(1,()=>ro(f/2,130,`+${qn}`,1.6));if(ne(),At(),n[_n])Ro();s.tick=(l)=>{if(d.tick(l),!x)v();let b=x||W||n[_n]?0:De();for(let g of s.list)if(g instanceof nn)g.tick(l,g===W?0:r?Math.max(0,g.at.x-f/2-14)*10:b);if(x)return;if(t.ms+=s.real*1000,b&&!r)V.forEach((g,R)=>{if(s.t<g)return;un(R),V[R]=s.t+Lr*B()/b*A(1,1.12)}),$t(l);let S=-170*B();if(y=y.filter((g)=>{if(g.at.x<S&&g!==W)g.dead=g.wool.dead=!0;return!g.dead}),Bn+=s.real,Bn>0.1)Bn=0,ne(),Ee.map((R,k)=>kt(k)).forEach((R,k)=>{if(R===ut[k])return;if(ut[k]=R,Ie[k]&&!Ie[k].dead)Ie[k].paint()});if(cn+=s.real,cn>1){if(t.rate+=(nt/cn-t.rate)*(Co<4?0.5:0.2),nt=cn=0,At(),++Co%4===0)fe()}},s.bite=(l,b,S)=>{let g=0;Oe=!0;for(let R of[...y])if(!R.flying)g+=R.wool.cut(l,b,S);if(g||!h.held)return g;for(let R=s.list.length-1;R>=0;R--){let k=s.list[R];if(!(k instanceof Q)||k.dead||k.o.wool||k.o.id==="speaker")continue;if(k.o.loose){let oe=Ve.findIndex((Rt)=>Rt.includes(k));if(oe>=0&&(t.steel[oe]>0||se(oe))){if(k.touches(l,b,9))return tn(),0}else g+=k.cut(l,b,oe>=0?9:14);continue}if(g)return g;if(!k.touches(l,b,12))continue;g=k.cut(l,b,k.o.id==="card"?14:S*0.8);let D=Math.ceil(g*0.02*m());if(k.o.id==="sky"&&g)Xe("sky");if(k.o.id!=="card"&&D&&t.shorn)t.wool+=D,nt+=D;return g}return g};let Lo=()=>{if(x)return;for(let l of[s.sky,s.ground])if(l.left<l.total*0.55)l.paint();U(9,Lo)};U(9,Lo)}var Xi=2027,an="ひつじの毛刈り",ln={},gt={go:(e)=>{},spin:()=>{}},lt=(e)=>gt.go(e),sn=()=>[f/2+18,T*0.665],Bt=(e)=>e.filter((t)=>!t.dead),Ao=(e)=>parseInt(Bt(e).map((t)=>t.o.ch).join("")||"0",10);function yt(){if(s.mode==="clear")return;if(s.mode!=="play")Nr();s.mode="clear",s.itch=void 0,ht();let e=s.id+1;U(1.9,()=>lt(e))}function Nr(){for(let e of s.list){if(!(e instanceof Q)||!e.o.ov)continue;if(e.o.id==="dark")e.dead=!0;else e.drop()}s.buttons=s.buttons.filter((e)=>!e.ov),s.itch=void 0}function _r(){s.mode="over";let e=ln[s.id]=(ln[s.id]??0)+1;xr(),s.list.push(new Q({id:"dark",ov:!0,x:-2,y:-2,w:f+4,h:T+4,cell:9,nap:0.35,fur:0.5,len:12,pop:9,drag:1.4,draw(u){u.fillStyle="rgba(43,23,48,.86)",u.fillRect(0,0,f+4,T+4)}}));let t=Math.min(f*0.235,T*0.2),n=T*0.27,o=()=>{if(s.mode!=="over")return;if(!Bt(i).length)s.mode="wait",U(0.7,()=>{if(s.mode!=="wait")return;if(Nr(),s.mode="play",!s.clock||s.clock.dead)return;if(s.limit>0)s.time=s.limit,s.clock.paint();else s.time=null,s.clock.drop()});else if(!Bt(r).length)s.mode="wait",U(1,()=>s.mode==="wait"&&lt("title"))},r=q("GAME",f/2,n,t,{col:"#fff3dc",ov:!0,onpop:o}),i=q("OVER",f/2,n+t*1.08,t,{col:"#ff6a55",ov:!0,onpop:o}),a=s.id;if(mt("もう一回",f/2,Math.min(n+t*2.35,T-70),30,()=>lt(a),{ov:!0,after:(u)=>void(u.length===1&&u[0].o.ch==="回"&&!Pe&&gt.spin())}),a===4&&e>=3)s.itch=()=>Bt(i)[0]}var Ki=[()=>{},()=>{Me({fence:!0,clouds:[[0.18,0.3,0.8]]});let[e,t]=sn();if(new ce(e,t,1,[0,1,2],{onbald:yt}),xo(e+104,t-108,7),(ln[1]??0)>=2)s.itch=()=>s.clock},()=>{Me({fence:!0,clouds:[[0.14,0.62,0.6]]});let[e,t]=sn(),n=Math.min(T*0.15,120),o=[],r;ze(f/2,n,366,100),q("あと",f/2-126,n-2,38),q("匹",f/2+142,n-2,38);let i=(p)=>{for(let c of o)c.dead=!0;o=q(String(p),f/2+18,n-2,72,{col:"#c0271f",onpop(){if(s.mode!=="play"||Ao(o)>0)return;a(),yt()}})},a=()=>Object.assign(r.o,{tx:-260,walk:!0}),u=()=>{r=new ce(f+220,t,1,[1],{tx:e,walk:!0,onbald(){let p=Ao(o)-1;if(p<=0){for(let c of o)c.drop();yt();return}i(p),U(0.7,a),U(1.5,u)}})};i(100),u(),s.itch=()=>s.t>35?Bt(o).pop():null},()=>{Me({fence:!0});let[e,t]=sn(),n;if(f>640)ze(f/2,T*0.17,600,86),n=q("このヒツジは刈れません",f/2,T*0.17-2,46);else{let i=T*0.15+8;ze(f/2,i,340,142),q("このヒツジは",f/2,i-34,46),n=q("刈れません",f/2,i+28,54,{col:"#c0271f"})}let o=n.find((i)=>i.o.ch==="ん"),r=new ce(e,t,1,[1,2],{onbald:yt,sleepy:!0});s.hard=()=>!o.dead,o.o.onpop=()=>{r.o.sleepy=!1,r.jump(260),r.cry(1,1.3)},s.itch=()=>s.t>25&&!o.dead?o:null},()=>{Me({fence:!0,clouds:[[0.2,0.3,0.7],[0.52,0.62,0.5]]});let[e,t]=sn();new ce(e,t,1,[1,2],{onbald:yt}),xo(e+104,t-108,0)},()=>{Me({fence:!0,clouds:[[0.8,0.82,0.55]]});let e=f*0.3,t=pe*0.36;Rn(f*0.58,pe*0.13,0.6);let n=Rn(e,t,1.05,()=>{s.itch=void 0;let{sheep:r,other:i}=_.peek();ue({sheep:r+1,other:i-1}),new ce(e,t,0.62,[],{air:!0,landY:T*0.7,onland:yt}).cry(1,1.4)}),o=()=>{if(n.dead||s.mode!=="play")return;wn(e+20,t-48,0.8),Fe(0.95),U(4.5,o)};U(1.6,o),s.itch=()=>s.t>16?n:null},()=>{let e=f*0.33,t=pe*0.5,n;Me({fence:!0,behind:()=>void(n=new ce(e,t,0.62,[1],{onbald:yt,air:!0,stay:!0}))});let o=()=>{if(s.mode!=="play"||n.bald)return;n.cry(0.8,0.8),U(4,o)};U(1.2,o),s.tick=()=>void(s.itchAt=s.t>14&&s.sky.left>s.sky.total*0.9?[e,t]:null)},()=>{Me({fence:!0,clouds:[[0.2,0.3,0.7]]});let[e,t]=sn();h.fluff=0,h.life=1,wr(e-158,t+34);let n=new ce(e-32,t,1,[],{barber:!0,stay:!0}),o=()=>{if(s.mode!=="play")return;n.cry(1,1.05),U(5,o)};U(1,o),s.tick=(r)=>{let i=h.moved;if(h.moved=0,s.mode!=="play")return;let[a,u]=n.handAt();if(!h.seen||Math.hypot(h.x-a,h.y-u)>52){h.fluff=Math.min(1,h.fluff+r/5);return}let p=i/900+r*0.16;if(h.fluff>0)h.fluff=Math.max(0,h.fluff-p);else h.life-=p*1.3;let c=h.fluff>0;if(Math.random()<0.5)we(h.x+A(-20,20),h.y+A(-20,20),c?[255,240,214]:[211,49,43],1.1);if(h.life>0)return;s.mode="clear";for(let d=0;d<26;d++)we(h.x+A(-24,24),h.y+A(10,60),d%3?[211,49,43]:[223,230,238],1.2);An(),n.jump(330),Fe(1.2),U(1,ht),U(2.4,()=>{ue({done:!0}),lt("end")})}}];function Yi(){let e=f>780;if(Me({sun:[0.86,0.78],clouds:[[0.16,0.66,0.62]]}),q("2027",f/2,T*0.065+6,34,{key:"y"}),e)q(an,f/2,T*0.22,104,{key:"t"});else q(an.slice(0,4),f/2,T*0.17,96,{key:"t"}),q(an.slice(4),f/2,T*0.17+98,96,{key:"t",from:4});new ce(f/2+14,e?T*0.58:T*0.625,e?0.95:0.74,[0,1,2]),mt("はじめる",f/2,T*0.9,32,()=>lt("farm"),{key:"s"});let t;s.tick=()=>{if(s.buttons.some((n)=>n.main&&n.ok()))return;if(t??=s.t,s.sky.left<s.sky.total*0.8)lt("farm");if(s.t-t>7)s.itchAt=[f*0.2,pe*0.3]}}function Ji(){let{sheep:e,other:t,ms:n}=_.peek(),o=f>700;h.life=h.fluff=0,Me({fence:!0,sun:[0.86,0.78],clouds:[[0.18,0.7,0.6]]});let r=Math.min(e,o?6:3);for(let d=0;d<r;d++)new ce(0,T*0.66,0.34,[],{roam:d/r,walk:!0});new ce(f/2,T*0.745,o?0.62:0.56,[],{barber:!0,stay:!0});let i=[],a=!1,u=()=>{if(a||Ao(i)>Xi)return;a=!0,ht(),U(1.5,()=>{Zn();for(let d in ln)delete ln[d];lt("title")})},p=T*0.17;if(o)q("次回は",f/2-256,p,62),i=q("2039",f/2-24,p,92,{col:"#fff7e6",onpop:u}),q("年です",f/2+212,p,62);else q("次回は",f/2,p-62,44),i=q("2039",f/2,p+12,104,{col:"#fff7e6",onpop:u}),q("年です",f/2,p+92,44);let c=Math.floor(n/1000);ze(f/2,T-44,330,78),Dt(`ヒツジ ${e}匹　それ以外 ${t}個`,f/2,T-60,21),Dt(`${Math.floor(c/60)}分${c%60}秒`,f/2,T-33,21),s.itch=()=>s.t>14&&!a?Bt(i)[0]:null}function Qi(){s.tick=s.bite=void 0,s.hover=!1,s.queue=[],s.buttons=[],Zn(),lt("title")}function Or(e){if(e==="title")h.life=1,h.fluff=0,Yi();else if(e==="farm")h.life=1,h.fluff=0,Fr();else if(e==="end")Ji();else Ki[e]();let{farm:t,gone:n}=_.peek();if(e==="farm"||e==="title"&&(t||Object.keys(n).length))Tr(Qi)}var In=0.4,qt,$r,ie=null;function ko(e){ar(),qt.resize(),qt.reset(),lr(e,Ye("sun")),$r=kr(),Or(e),Ar(),xe.set(!1),Yt.set(e)}function Ur(e){if(ie)return;if(typeof e==="number")ue({stage:e});ie={t:0,id:e,built:!1}}var Dr=0,Ir=0;function Zi(e,t,n){if(s.id===7&&h.fluff>0.45)return 1;let o=!1,r=0;for(let i of[...s.list].reverse()){if(i.dead)continue;if(!(i instanceof Q)){if(!i.hit(e,t))continue;let u=i instanceof ce?i:i instanceof Mn?i.sheep:null;if(!u)continue;if(!o&&Math.abs(s.t-Dr)>1.1){if(Dr=s.t,!u.hop)u.jump(120);Fe(A(1.2,1.5))}break}let{o:a}=i;if(a.loose){if(i.cut(e,t,n))o=!0,r=Math.max(r,a.drag??3);continue}if(!i.touches(e,t,n*0.6))continue;if(o&&!a.wool)break;if(a.wool&&s.hard?.()){if(Math.abs(s.t-Ir)>0.09){Ir=s.t,tn();for(let u=0;u<3;u++)Nt.push({x:e,y:t,vx:A(-260,260),vy:A(-300,60),t:0})}break}if(i.cut(e,t,n))r=Math.max(r,a.drag??2);break}return r}var F={x:0,y:0,down:!1,id:0,sx:0,sy:0,far:!1,at:0,touch:!1,force:0.5},_e=[],So=()=>F.touch?30:0,Wr=(e)=>{let t=ye.getBoundingClientRect();return[(e.clientX-t.left-O.x)/O.k,(e.clientY-t.top-O.y)/O.k]},zr=(e,t)=>s.buttons.find((n)=>e>=n.x&&e<=n.x+n.w&&t>=n.y&&t<=n.y+n.h&&n.ok()),Dn=null;async function es(){if(Dn&&!Dn.released)return;try{Dn=await navigator.wakeLock?.request("screen")??null}catch{}}function ts(e){if(F.down)return;e.preventDefault(),fo(),es();try{ye.setPointerCapture(e.pointerId)}catch{}let[t,n]=Wr(e);Object.assign(F,{x:t,y:n,sx:t,sy:n,down:!0,id:e.pointerId,far:!1,at:performance.now(),touch:e.pointerType==="touch"}),h.x=t,h.y=n-So(),h.seen=!0,_e=[]}function ns(e){if(F.down&&e.pointerId!==F.id)return;F.touch=e.pointerType==="touch";let t=e.getCoalescedEvents?.()??[];for(let n of t.length?t:[e]){let[o,r]=Wr(n);if(h.moved+=Math.hypot(o-F.x,r-F.y),F.x=o,F.y=r,F.down||s.hover)_e.push([o,r-So()])}if(F.force=e.pointerType==="pen"?e.pressure:0.5,h.seen=!0,F.down&&Math.hypot(F.x-F.sx,F.y-F.sy)>8)F.far=!0}function Br(e){if(!F.down||e.pointerId!==F.id)return;if(F.down=!1,e.type==="pointerup"&&!F.far&&!ie)zr(F.x,F.y)?.act()}function os(){let e=F.y-So(),t=s.hover&&h.seen&&(!F.touch||F.down),n=!ie&&s.mode!=="clear"&&(t||F.down&&(F.far||performance.now()-F.at>160&&!zr(F.x,F.y)));h.held=F.down&&F.far;let[o,r]=[h.x,h.y],i=0,a=0;if(!n)_e=[],h.x=F.x,h.y=e;else{let u=s.blade??13+12*F.force,p=s.blade?Math.max(7,u*0.3):7,c=(s.swift??2000)*s.real,d=0;for(let v=_e.length-1;v>0;v--)if(d+=Math.hypot(_e[v][0]-_e[v-1][0],_e[v][1]-_e[v-1][1]),d>(s.swift?900:90)){_e.splice(0,v);break}do{let[v,x]=_e[0]??[F.x,e],y=Math.hypot(v-h.x,x-h.y),P=Math.min(p,y);if(y>0.01)h.x+=(v-h.x)/y*P,h.y+=(x-h.y)/y*P;if(s.bite)a+=s.bite(h.x,h.y,u);let M=s.bite?0:Zi(h.x,h.y,u);if(i=Math.max(i,M),c-=Math.max(P,3)*(1+M),y<=p&&!_e.shift())break}while(c>0);if(i&&!Pe)navigator.vibrate?.(8)}if(h.on=n,s.real>0)h.vx+=((h.x-o)/s.real-h.vx)*0.5,h.vy+=((h.y-r)/s.real-h.vy)*0.5;if(s.bite){let u=Math.hypot(h.vx,h.vy)>30;po(n&&(u||a>0),Math.min(1,a/60),Math.min(1,((s.blade??27)-27)/113))}else po(n,i>0?0.35:0,0)}function rs(e){let t=s.fence.filter((n)=>n.dead).length>=2;for(let n of s.list){if(!(n instanceof ce))continue;n.tick(e);let{o,at:r}=n;if(o.tx!==void 0){let i=o.tx-r.x;if(Math.abs(i)>780*e)r.x+=Math.sign(i)*780*e;else if(o.tx<0)n.dead=!0;else r.x=o.tx,o.tx=void 0,o.walk=!1}else if(o.landY&&!n.landed){if(n.fall+=700*e,r.y+=n.fall*e,r.y>=o.landY)r.y=o.landY,n.landed=!0,o.air=!1,n.jump(240),o.onland?.()}else if(o.roam!==void 0)r.x=f+80-(s.t*26+(1-o.roam)*(f+160))%(f+160);else if(t&&!o.stay&&s.mode==="play"&&s.id!=="title"){if(o.walk=!0,r.x-=95*e,r.x<-190)r.x=f+190}else if(s.mode==="clear")o.walk=!1}}function is(e){if(s.t+=e,typeof s.id==="number"&&s.mode!=="clear")Go(e);if(s.night<1&&Ye("sun")&&s.id!=="farm")s.night=Math.min(1,s.night+e);let t=s.queue.filter((i)=>i.at<=s.t);s.queue=s.queue.filter((i)=>i.at>s.t);for(let i of t)i.fn();if(os(),s.tick?.(e),s.time!==null&&s.mode==="play"&&!ie&&s.clock&&!s.clock.dead){let i=Math.ceil(s.time);if(s.time-=e,s.time<=(s.limit>0?0:-0.9))s.time=0,s.clock.paint(),_r();else if(s.time>0&&Math.ceil(s.time)!==i)s.clock.paint(),vr()}if(rs(e),s.list.some((i)=>i.dead))s.list=s.list.filter((i)=>!i.dead);let n=s.itch?.(),o=s.itchAt??n?.mid;if(o&&s.t-s.itched>2.2){s.itched=s.t;for(let i=0;i<4;i++)we(o[0]+A(-16,16),o[1]+A(-16,16),n?n.hue:[255,178,124],0.8)}for(let i of et){let{home:a,sprite:u}=i;if(a){a.t+=s.real*2.1;let p=Math.min(1,a.t),c=p*p*(3-2*p);u.x=a.x0+(a.x-a.x0)*c+Math.sin(c*3.14)*a.bend,u.y=a.y0+(a.y-a.y0)*c-Math.sin(c*3.14)*40,u.w=a.w*(1-0.85*c),u.h=a.h*(1-0.85*c),u.rot=c*i.va*1.5;continue}i.vy+=900*e,i.sprite.x+=i.vx*e,i.sprite.y+=i.vy*e,i.sprite.rot+=i.va*e}On(et,(i)=>i.home?i.home.t>=1:i.sprite.y-i.sprite.h/2>T+40);for(let i of st)i.t+=s.real;On(st,(i)=>i.t>0.9);for(let i of Ft)i.t+=e;On(Ft,(i)=>i.t>1.5);for(let i of Nt)i.t+=e,i.vy+=900*e,i.x+=i.vx*e,i.y+=i.vy*e;On(Nt,(i)=>i.t>0.35),s.kick*=Math.exp(-s.real*13),h.pulse*=Math.exp(-s.real*7);let r=ie?[]:s.buttons.filter((i)=>i.ok());if(r.length!==Mo.length||r.some((i,a)=>i!==Mo[a]))Mo=r,gn.set(r.map(ss))}var Mo=[],Eo=new WeakMap;function ss(e){let t=Eo.get(e);if(!t)Eo.set(e,t={label:e.label,run:()=>as(e)});return t}function as(e){if(ie||!e.ok())return;fo(),e.act()}function On(e,t){for(let n=e.length-1;n>=0;n--)if(t(e[n]))e.splice(n,1)}var qr=[[2,2,1],[-14,14,1],[16,12,1],[4,26,1],[26,30,1],[12,46,1],[34,50,1],[24,64,1],[40,68,1]];function ls(){let e=Re();E.setTransform(1,0,0,1,0,0),E.clearRect(0,0,ye.width,ye.height),E.setTransform(e*O.k,0,0,e*O.k,O.x*e,O.y*e);for(let t of Ft){let n=Math.min(1,t.t*9)*t.big;E.save(),E.globalAlpha=t.t>1.2?Math.max(0,(1.5-t.t)/0.3):1,E.translate(t.x,t.y-8),E.scale(n,n),E.fillStyle=Z,z(E,0,0,50,30),E.beginPath(),E.moveTo(-4,24),E.lineTo(18,22),E.lineTo(14,46),E.fill(),E.fillStyle=Le,E.font=`27px ${me}`,E.textAlign="center",E.textBaseline="middle",E.fillText("メェ",0,1),E.restore()}E.textAlign="center",E.textBaseline="middle",E.lineJoin="round";for(let t of st){let n=Math.min(1,t.t*12);E.globalAlpha=Math.min(1,(0.9-t.t)/0.25),E.font=`${24*t.big*(1.35-0.35*n)}px ${me}`,E.lineWidth=7,E.strokeStyle=Le,E.strokeText(t.text,t.x,t.y-t.t*60),E.fillStyle="#ffd84f",E.fillText(t.text,t.x,t.y-t.t*60)}E.globalAlpha=1,E.strokeStyle="#fff3a8",E.lineWidth=3;for(let t of Nt)E.beginPath(),E.moveTo(t.x,t.y),E.lineTo(t.x-t.vx*0.04,t.y-t.vy*0.04),E.stroke();if(Ht.peek()){let t=s.buttons.find((n)=>Eo.get(n)===Ht.peek()&&n.ok());if(t)E.strokeStyle=Z,E.lineWidth=5,E.beginPath(),E.roundRect(t.x-7,t.y-7,t.w+14,t.h+14,18),E.stroke()}if(h.seen&&h.life>0){let t=h.on&&!Pe?1.3:0,n=s.blade??17,o=(0.4+0.6*h.life)*Math.min(n/17,2.1)*(1+0.35*h.pulse),r=h.fluff;if(E.save(),E.translate(h.x+A(-t,t),h.y+A(-t,t)),E.scale(o,o),_t(E,void 0,void 0,Math.max(17,n/o)),r>0)We(E,"#e2c9a4",qr.map(([i,a])=>[i+2,a+3,19*r])),We(E,"#fff5e2",qr.map(([i,a])=>[i,a-1,18*r]));E.restore()}}function us(e){let t=[$r];for(let i of s.list){if(i.dead)continue;if("draw"in i&&i.draw)t.push(...i.draw());else t.push(i.sprite())}for(let i of et)t.push(i.sprite);let n=ie?Mr(1-Math.abs(ie.t-In)/In):[];qt.draw(t,n,e),ls();let o=ye.parentElement,r=Pe||s.kick<0.02?0:s.kick;o.style.transform=r?`translate(${A(-0.6,0.6)*r}%, ${A(-0.6,0.6)*r}%) scale(${1+0.022*r})`:""}var cs="さいしょから？はいやめる実績解除見習流作業化煩悩増築千ノリ値切上手空も自腹/刃機械毛なみライン全部済毎秒刈ったいちばん速+.ひつじの毛刈りはじめる年です次回はGAMEOVERもう一回あと匹このヒツジは刈れませんメェうらそれ以外個分秒0123456789";function Vr(e,t,n){let o=null;try{o=pr(t)}catch(x){console.warn(x);let y=t.cloneNode();t.replaceWith(y),t=y}sr(e,o!==null),qt=o??ur(t);let r=Xo();gt.go=Ur,gt.spin=()=>{for(let x of[e,t])x.animate([{rotate:"0turn"},{rotate:"1turn"}],{duration:1400,easing:"ease-in-out"})};let i=new AbortController,{signal:a}=i;e.addEventListener("pointerdown",ts,{signal:a}),e.addEventListener("pointermove",ns,{signal:a}),e.addEventListener("pointerup",Br,{signal:a}),e.addEventListener("pointercancel",Br,{signal:a}),e.addEventListener("contextmenu",(x)=>x.preventDefault(),{signal:a});let u=0,p=0,c=(x)=>{let y=Math.min(Math.max(x-p,0)/1000,0.05);if(p=x,ie){if(ie.t+=y,!ie.built&&ie.t>=In)ie.built=!0,ko(ie.id);if(ie.t>=In*2)ie=null}s.real=y;let P=s.stop>0?0.03:1;s.stop=Math.max(0,s.stop-y);for(let M=0;M<Zt.turbo;M++)is(y*P);us(y*P),u=requestAnimationFrame(c)},d=new ResizeObserver(()=>{if(s.dirty||s.mode!=="play"||ie)oo(),qt.resize();else ko(s.id)}),v=document.fonts.load('40px "Dela Gothic One"',cs).catch(()=>[]);return Promise.race([v,new Promise((x)=>setTimeout(x,3000))]).then(()=>{if(a.aborted)return;ko("title"),d.observe(e),u=requestAnimationFrame(c),n()}),()=>{i.abort(),cancelAnimationFrame(u),d.disconnect(),r(),qt.stop(),mr(),Dn?.release()}}var jr={get scene(){return s},get save(){return _.peek()},blade:h,tuning:Zt,go:Ur,toScreen:(e,t)=>[e*O.k+O.x,t*O.k+O.y]};var fs=Xt`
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
`;function Gr(){let e=J(!1);Ae(()=>{let{gone:r}=_();document.title=[...an].filter((i,a)=>!r[`t${a}`]).join("")||"メェ"});let t,n,o;return Vt(()=>{if(n&&t)o=Vr(n,t,()=>e.set(!0));Object.assign(window,{hitsuji:jr})}),ft(()=>o?.()),w(Jt,{children:[w("div",{class:fs,children:[w("canvas",{ref:(r)=>t=r,"aria-hidden":"true"},void 0,!1,void 0,this),w("canvas",{ref:(r)=>n=r,role:"img","aria-label":"ヒツジの毛を刈るゲーム"},void 0,!1,void 0,this),w(jt,{each:()=>gn(),children:(r)=>w("button",{type:"button",onClick:r.run,onFocus:()=>Ht.set(r),onBlur:()=>Ht.set(null),children:r.label},void 0,!1,void 0,this)},void 0,!1,void 0,this),w(le,{when:()=>!e(),children:w("p",{children:"メェ…"},void 0,!1,void 0,this)},void 0,!1,void 0,this)]},void 0,!0,void 0,this),w(ir,{},void 0,!1,void 0,this)]},void 0,!0,void 0,this)}var Xr=document.getElementById("app");if(Xr)Kn(()=>w(Gr,{},void 0,!1,void 0,this),Xr);export{C,Nn,j,bt,Qe,Gt};
