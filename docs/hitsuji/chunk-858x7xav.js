var Nr=Object.defineProperty;var C=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports);var Nn=(t,e,n)=>{for(var o in e)Nr(t,o,{get:e[o],set:n[o],enumerable:!0,configurable:!0})};var yo,Hn,on,j=(t,e)=>{for(var[n,o,i]of yo||[])for(var r=[t],a=globalThis,u=a.document,p,c,d,v,x;c=r.pop();)if(!Hn[c]&&(d=o[c])){Hn[c]=1;for(v=1;v<d.length;v++)r.push(i[d[v]]);if(!e&&c!==t&&(p=u&&u.head)){if(on===void 0)on=(v=u.querySelector("meta[property=csp-nonce]"))&&(v.nonce||v.getAttribute("nonce"))||"";if(x=u.createElement("link"),x.rel="modulepreload",x.crossOrigin="",on)x.nonce=on;x.href=new a.URL(d[0],n),p.appendChild(x)}}},_r=(t,e,n,o)=>{for(var i={},r=0;r<e.length;r++)i[e[r]]=n[r];(yo||=[]).push([t,i,e]),Hn||={},j(e[o],1)};_r(import.meta.url,["858x7xav","vacwez06","6x76mv9x","vk3zac8k","g6drjx0m","d566v8eq","xqj03wvz","63gprya1","ya1vzxfm","zg3zkk0n","266h5v85","kqtr5gqv","prtk86qa","9m8d4wkh","4n0a6hd8","5nphnb0v","bcw3mwq2","1b7wrec6","xefynwp3","8h9dwsag"],[["./chunk-858x7xav.js"],["./chunk-vacwez06.js",0,11],["./chunk-6x76mv9x.js",13,0,11,14,15,16],["./chunk-vk3zac8k.js"],["./chunk-g6drjx0m.js",13,17,18,11,14,15,16],["./chunk-d566v8eq.js",17,18,11,16],["./chunk-xqj03wvz.js",11],["./chunk-63gprya1.js",11],["./chunk-ya1vzxfm.js"],["./chunk-zg3zkk0n.js",15,16],["./chunk-266h5v85.js",14,15,16],["./chunk-kqtr5gqv.js",0],["./chunk-prtk86qa.js",0],["./chunk-9m8d4wkh.js",18,11,16],["./chunk-4n0a6hd8.js"],["./chunk-5nphnb0v.js",16],["./chunk-bcw3mwq2.js"],["./chunk-1b7wrec6.js",16],["./chunk-xefynwp3.js",16],["./chunk-8h9dwsag.js",11]],0);
var Or=!1,wo=new Set,Dr=(t)=>console.warn(t),Ir=Dr,Br="kanabun [dev]: ";function qr(){return Or||globalThis.__KANABUN_DEV__===!0}function tt(t){if(!qr())return;if(wo.has(t))return;wo.add(t),Ir(Br+t)}var At=0,To=1,kt=2,nt=3,$e=null,de=null,_n=0,Fn=!1,rn=[],$r=1e6,sn=(t,e)=>t===e,Ur=()=>!1;function Mo(t){if(!t||t.equals===void 0)return sn;if(t.equals===!1)return Ur;return t.equals}class Mt{value;fn;observers=null;sources=null;collecting=null;color;isEffect;cleanups=null;owned=null;owner=null;context=null;equals;constructor(t,e,n,o){if(this.equals=n,this.isEffect=e,o){if(this.fn=t,this.value=void 0,this.color=kt,de!==null)(de.owned??=[]).push(this),this.owner=de}else this.fn=null,this.value=t,this.color=At}read(){if(this.color===nt)return this.value;if($e!==null)($e.collecting??=[]).push(this);if(this.fn!==null)this.updateIfNecessary();return this.value}write(t){if($e!==null&&!$e.isEffect)tt("a signal was written while a computed was evaluating. Derivations must "+"be pure (no side effects) — move the write into an effect or an "+"event handler.");if(this.equals(this.value,t))return;if(this.value=t,this.observers!==null)for(let e of this.observers)e.markStale(kt)}markStale(t){if(this.color>=t)return;let e=this.color===At;if(this.color=t,e&&this.isEffect)Eo(this);if(this.observers!==null)for(let n of this.observers)n.markStale(To)}updateIfNecessary(){if(this.color===At||this.color===nt)return;if(this.color===To&&this.sources!==null){for(let t of this.sources)if(t.updateIfNecessary(),this.color===kt)break}if(this.color===kt)this.update();this.color=At}update(){this.cleanNode();let t=$e,e=de;$e=this,de=this,this.collecting=[];let n,o,i=!1;try{n=this.fn()}catch(a){i=!0,o=a}finally{$e=t,de=e}if(i){this.collecting=null,this.color=At,Vr(o,this.owner);return}this.reconcileSources();let r=!this.equals(this.value,n);if(this.value=n,this.color=At,r&&this.observers!==null){for(let a of this.observers)if(a.color!==nt&&a.color<kt)a.color=kt}}reconcileSources(){let t=this.collecting;this.collecting=null;let e=[];for(let n of t)if(!e.includes(n))e.push(n);if(this.sources!==null){for(let n of this.sources)if(!e.includes(n))Ao(n,this)}for(let n of e)if(this.sources===null||!this.sources.includes(n))Wr(n,this);this.sources=e.length>0?e:null}disposeOwned(){if(this.owned===null)return;let t=this.owned;this.owned=null;for(let e=t.length-1;e>=0;e--)t[e].dispose()}runCleanups(){if(this.cleanups===null)return;let t=this.cleanups;this.cleanups=null;for(let e=t.length-1;e>=0;e--)t[e]()}cleanNode(){this.disposeOwned(),this.runCleanups()}dispose(){if(this.color===nt)return;if(this.cleanNode(),this.sources!==null){for(let t of this.sources)Ao(t,this);this.sources=null}this.observers=null,this.collecting=null,this.owner=null,this.color=nt}}function Wr(t,e){if(t.observers===null)t.observers=[e];else t.observers.push(e)}function Ao(t,e){let n=t.observers;if(n===null)return;let o=n.indexOf(e);if(o===-1)return;if(n[o]=n[n.length-1],n.pop(),n.length===0)t.observers=null}function Eo(t){rn.push(t)}function On(){if(Fn)return;Fn=!0;let t=0,e=0;try{while(t<rn.length){if(++e>$r)throw Error("kanabun: effect flush did not stabilize — likely an effect that "+"writes a signal it also depends on (infinite update loop).");let n=rn[t++];if(n.color!==nt)n.updateIfNecessary()}}finally{rn.length=0,Fn=!1}}function Dn(t,e){let n=de,o=$e;de=t,$e=null;try{return e()}finally{de=n,$e=o}}function Q(t,e){let n=new Mt(t,!1,Mo(e),!1),o=()=>n.read(),i=o;return i.set=(r)=>{if(n.write(r),_n===0)On()},i.update=(r)=>{if(n.write(r(n.value)),_n===0)On()},i.peek=()=>n.value,o}function Dt(t,e){let n=new Mt(t,!1,Mo(e),!0);return()=>n.read()}function Me(t){if(de===null)tt("effect() was created outside any owner (createRoot/render). It won't be "+"disposed automatically — keep the returned disposer and call it, or "+"create the effect inside a root.");let e=new Mt(()=>{let n=t();if(typeof n==="function")(e.cleanups??=[]).push(n)},!0,sn,!0);if(Eo(e),_n===0)On();return()=>e.dispose()}var ko=Symbol("error-handler");function Vr(t,e){for(let n=e;n!==null;n=n.owner)if(n.context!==null&&ko in n.context){n.context[ko](t);return}throw t}function lt(t){if(de===null){tt("onCleanup() was called outside an owner; the cleanup will never run. Call it during a render or inside an effect/createRoot.");return}(de.cleanups??=[]).push(t)}function It(t){let e=new Mt(void 0,!1,sn,!1);return e.owner=de,Dn(e,()=>t(()=>e.dispose()))}function Bt(t){if(de===null)tt("onMount() was called outside an owner. It will run, but isn't tied to a component lifecycle (onCleanup inside it won't be honoured). Call it during a render or inside an effect/createRoot.");let e=de;queueMicrotask(()=>{if(e!==null&&e.color===nt)return;Dn(e,t)})}function Bn(){let t=globalThis.document;if(!t)throw Error("kanabun: no `document` is available — the DOM runtime needs a browser "+"(or a DOM mock on globalThis.document).");return t}function zr(t){return t!=null&&typeof t.nodeType==="number"}function Gr(t){return t.nodeType===3}var jr=new Set(["script","style"]);function qn(t,e){let n=Bn().createElement(t);if(e!==null){for(let o in e){if(o==="children"||o==="ref")continue;Yr(n,o,e[o])}if(e.ref!==void 0)Kr(e.ref,n);if("children"in e)Xr(t,e.children),an(n,e.children)}return n}function Xr(t,e){if(e==null||e==="")return;if(Array.isArray(e)&&e.length===0)return;if(!jr.has(t.toLowerCase()))return;tt(`a child of <${t.toLowerCase()}> is treated as raw text and is not `+"HTML-escaped — never place untrusted data here (it can execute or "+"inject markup); use the css helper for styles.")}function Kr(t,e){if(typeof t==="function")t(e);else if(t!==null&&typeof t==="object")t.current=e}function Yr(t,e,n){if(e.length>2&&e[0]==="o"&&e[1]==="n"){t.addEventListener(e.slice(2).toLowerCase(),n);return}if(e==="style"&&n!==null&&typeof n==="object"){Jr(t,n);return}if(typeof n==="function")Me(()=>Ro(t,e,n()));else Ro(t,e,n)}function Jr(t,e){for(let n in e){let o=e[n];if(typeof o==="function")Me(()=>So(t,n,o()));else So(t,n,o)}}function So(t,e,n){t.style.setProperty(e,n==null?"":String(n))}function Ro(t,e,n){if(e==="value"||e==="checked"||e==="selected"){t[e]=n;return}if(e==="className")e="class";if(n==null||n===!1)t.removeAttribute(e);else if(n===!0)t.setAttribute(e,"");else t.setAttribute(e,String(n))}function an(t,e,n=null){if(Array.isArray(e)){for(let o of e)an(t,o,n);return}if(typeof e==="function"){let o=t.insertBefore(Bn().createComment(""),n);Co(t,e,o,{current:null});return}Lo(t,e,null,n)}function Co(t,e,n,o){Me(()=>{let i=e();if(typeof i==="function")Co(t,i,n,o);else o.current=Lo(t,i,o.current,n)})}function Lo(t,e,n,o){if(n!==null&&n.length===1&&Gr(n[0])&&(typeof e==="string"||typeof e==="number"))return n[0].data=String(e),n;let i=Qr(e);return Po(t,n??[],i,o),i.length>0?i:null}function Po(t,e,n,o){if(e.length>0){let r=new Set(n);for(let a of e)if(!r.has(a)&&a.parentNode===t)t.removeChild(a)}let i=o;for(let r=n.length-1;r>=0;r--){let a=n[r];if(a.parentNode!==t||a.nextSibling!==i)t.insertBefore(a,i);i=a}}function Qr(t){let e=[];return In(e,t),e}function In(t,e){if(e==null||e===!1||e===!0||e==="")return;if(Array.isArray(e)){for(let n of e)In(t,n);return}if(zr(e)){t.push(e);return}if(typeof e==="function"){In(t,e());return}t.push(Bn().createTextNode(String(e)))}function $n(t,e){let n;return It((o)=>{n=o,an(e,t())}),()=>{n(),e.textContent=""}}function Ho(t,e){let n=[],o=[],i=[];return lt(()=>{for(let r of i)r()}),()=>{let r=t(),a=r.length,u=Array(a),p=Array(a),c=new Map;for(let v=0;v<n.length;v++){let x=c.get(n[v]);if(x)x.push(v);else c.set(n[v],[v])}let d=Array(n.length).fill(!1);for(let v=0;v<a;v++){let x=r[v],w=c.get(x);if(w!==void 0&&w.length>0){let P=w.shift();d[P]=!0,u[v]=o[P],p[v]=i[P]}else{let P,K=It((ae)=>(P=e(x,v),ae));u[v]=P,p[v]=K}}for(let v=0;v<i.length;v++)if(!d[v])i[v]();return n=r.slice(),o=u,i=p,u}}function me(t){let e=Dt(()=>!!t.when());return()=>e()?t.children:t.fallback??null}function qt(t){let e=Ho(()=>t.each()??[],(n,o)=>t.children(n,o));return()=>{let n=e();return n.length>0?n:t.fallback??null}}var ti=/^@(media|supports|container|document|layer)\b/i;function $t(t,...e){let n=typeof t==="string"?t:t.reduce((r,a,u)=>r+a+(u<e.length?String(e[u]):""),""),o=ai(n),i="k-"+o;return ii(o,Un(n,"."+i)),i}function ni(t){let e=[],n="",o=0,i="",r="",a="";for(let u=0;u<t.length;u++){let p=t[u];if(p==="{"){if(o===0){let c=i.lastIndexOf(";");n+=i.slice(0,c+1),a=i.slice(c+1),i="",r=""}else r+=p;o++}else if(p==="}")if(o--,o===0)e.push({prelude:a,inner:r});else if(o>0)r+=p;else o=0;else if(o===0)i+=p;else r+=p}return n+=i,{decls:n,blocks:e}}function Un(t,e){let{decls:n,blocks:o}=ni(t),i="",r=n.trim();if(r)i+=`${e}{${r}}`;for(let{prelude:a,inner:u}of o){let p=a.trim();if(p[0]==="@")i+=ti.test(p)?`${p}{${Un(u,e)}}`:`${p}{${u.trim()}}`;else i+=Un(u,oi(p,e))}return i}function oi(t,e){return ri(t,",").map((n)=>{let o=n.trim();return o.includes("&")?o.replace(/&/g,e):`${e} ${o}`}).join(",")}function ri(t,e){let n=[],o=0,i="";for(let r=0;r<t.length;r++){let a=t[r];if(a==="("||a==="[")o++;else if(a===")"||a==="]")o--;if(a===e&&o===0)n.push(i),i="";else i+=a}return n.push(i),n}var Fo=new Map;function ii(t,e){let n=globalThis.document;if(!n){if(!Fo.has(t))Fo.set(t,e);return}si(n,t,e)}function si(t,e,n){let o=t.head;for(let r of o.childNodes)if(r.nodeType===1&&r.getAttribute("data-k")===e)return;let i=t.createElement("style");i.setAttribute("data-k",e),i.textContent=n,o.appendChild(i)}function ai(t){let e=5381,n=2166136261;for(let o=0;o<t.length;o++){let i=t.charCodeAt(o);e=(e<<5)+e^i,n=Math.imul(n^i,16777619)}return(e>>>0).toString(36)+(n>>>0).toString(36)}var No=12,vt="https://ocknamo.github.io/sandbox/hitsuji/",Qe="ひつじの毛刈り",li=[["S",6],["A",8],["B",12],["C",20]],Ut=(t)=>li.find(([,e])=>t<e*60000)?.[0]??"D";function ln(t){let e=Math.floor(t/1000),[n,o]=[Math.floor(e/3600),Math.floor(e/60)%60];return`${n?`${n}時間`:""}${o}分${String(e%60).padStart(2,"0")}秒`}var un=(t)=>`「${"ひつじの毛刈り"}」ランク${Ut(t.ms)}
${ln(t.ms)} / ${t.sheep}匹 / 実績${t.feats}/${12}
#${"ひつじの毛刈り"}
${"https://ocknamo.github.io/sandbox/hitsuji/"}`;function Gt(t){let e;try{e=JSON.parse(t)}catch{return null}let n=(o,i,r)=>Number.isSafeInteger(o)&&o>=i&&o<=r;if(!e||!n(e.ms,60000,32000000000)||!n(e.sheep,1000,1e9)||!n(e.feats,0,12))return null;return{ms:e.ms,sheep:e.sheep,feats:e.feats}}var _o="hitsuji-kegari-2027",Wn=()=>({stage:1,gone:{},sheep:0,other:0,ms:0,done:!1,quiet:!1,farm:null,best:null,last:null,top:null});function ui(){try{return{...Wn(),...JSON.parse(localStorage.getItem(_o)??"{}")}}catch{return Wn()}}var q=Q(ui()),Vn=q.peek().ms,Oo=(t)=>void(Vn+=t*1000),he=(t)=>q.update((e)=>({...e,ms:Vn,...t})),cn=(t)=>he({gone:{...q.peek().gone,[t]:1}}),Ye=(t)=>q.peek().gone[t]===1,fn=()=>q.peek().quiet||Ye("speaker");function zn(){Vn=0;let{quiet:t,best:e,last:n,top:o}=q.peek();q.set({...Wn(),quiet:t,best:e,last:n,top:o})}function Do(){return Me(()=>{let t=JSON.stringify(q());try{localStorage.setItem(_o,t)}catch{}})}var Wt=Q(null),Ee=Q(!1),dn=Q([]),Et=Q(null);function Io(t,e,n){if(typeof t==="function")return t(e??{});return qn(t,e??null)}function Vt(t){return t.children}function k(t,e,n,o,i,r){return Io(t,e,n)}var Bo=100,ci=$t`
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
`;function qo(){let t=Q(!1),e=()=>Ee()||Wt()==="title";return k("div",{class:ci,children:[k(me,{when:()=>e()&&!t(),children:k("button",{type:"button",class:()=>Ee()?"open done":"open",onClick:()=>t.set(!0),children:()=>Ee()?"記録・共有":"ランキング"},void 0,!1,void 0,this)},void 0,!1,void 0,this),k(me,{when:t,children:()=>k(fi,{close:()=>t.set(!1)},void 0,!1,void 0,this)},void 0,!1,void 0,this)]},void 0,!0,void 0,this)}function fi(t){let e,n=!1,{last:o,top:i}=q.peek(),r=Ee.peek()?o:i??o,a=Q(null),u=Q(new Map),p=Q(""),c=Q(!1),d=Q(""),v=Q(""),x=Q(""),w=Q(""),P=Dt(()=>{let y=p(),_=u();return(a()??[]).map((fe,oe)=>{let Y=_.get(fe.pubkey);return{place:oe+1,who:fe,me:fe.pubkey===y,name:Y?.name??`${e.npub(fe.pubkey).slice(0,12)}…`,picture:Y?.picture}}).filter((fe)=>fe.place<=Bo||fe.me)}),K=async()=>e??=await (j("vacwez06"),import("./chunk-vacwez06.js")),ae=async(y)=>{let _=await e.profiles(y);if(!n)u.set(new Map(_))},W=async()=>(await K()).login((y)=>{if(p.set(y),y)ae([y]).catch(()=>{})});async function ne(){x.set(""),a.set(null);try{let y=await(await K()).ranking();if(n)return;a.set(y),ae(y.slice(0,Bo).map((_)=>_.pubkey)).catch(()=>{})}catch(y){x.set(e?e.reason(y):"読み込めませんでした。")}}async function Ve(y){if(c.peek())return;c.set(!0),d.set(""),v.set("");try{d.set(await y())}catch(_){v.set(e?e.reason(_):"読み込めませんでした。通信を確かめてください。")}finally{c.set(!1)}}async function _e(){let y=await W();if(await y.restore(),!y.session.value.isAuthenticated)await y.open();return y.session.value.pubkey||null}let Oe=()=>Ve(async()=>{let y=q.peek().top??r,_=await _e();if(!_)return"";let{said:V,entry:fe}=await e.enter(y,_),oe=(a.peek()??[]).filter((Y)=>Y.pubkey!==_);if(a.peek())a.set(e.sorted([...oe,fe]));return ae([_]).catch(()=>{}),V}),h=()=>Ve(async()=>{let y=await _e();return y?e.post([w.peek().trim(),un(r)].filter(Boolean).join(`

`),y):""}),I=()=>Ve(async()=>(await navigator.clipboard.writeText(un(r)).catch(()=>{if(getSelection()?.selectAllChildren(J),!document.execCommand("copy"))throw Error("コピーできませんでした。結果を選んでコピーしてください。")}),"コピーしました。")),J,O,G=document.activeElement,xe=(y)=>{if(y.key==="Escape"&&!y.defaultPrevented&&!c.peek())t.close()};return Bt(()=>{if(O?.focus(),addEventListener("keydown",xe),ne(),Object.keys(localStorage).some((y)=>y.startsWith("hitsuji:keytten:")))W().then((y)=>y.restore()).catch(()=>{})}),lt(()=>{if(n=!0,removeEventListener("keydown",xe),G instanceof HTMLElement)G.focus()}),Me(()=>{if(!Ee()&&Wt()!=="title")t.close()}),k("div",{class:"veil",onClick:(y)=>y.target===y.currentTarget&&!c.peek()&&t.close(),children:k("div",{class:"panel",role:"dialog","aria-modal":"true","aria-label":"記録とランキング",tabindex:-1,ref:(y)=>O=y,children:[k("header",{children:[k("h2",{children:r?Ee.peek()?"こんかいの記録":"自己ベスト":"ランキング"},void 0,!1,void 0,this),k("button",{type:"button",class:"plain",onClick:()=>t.close(),children:"とじる"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),k(me,{when:()=>r,children:()=>k(Vt,{children:[k("div",{class:"run",children:[k("div",{class:"rank","aria-label":`ランク${Ut(r.ms)}`,children:Ut(r.ms)},void 0,!1,void 0,this),k("div",{children:[k("strong",{children:ln(r.ms)},void 0,!1,void 0,this),`${r.sheep}匹 / 実績 ${r.feats}/${No}`]},void 0,!0,void 0,this)]},void 0,!0,void 0,this),k("section",{children:[k("h3",{children:"共有"},void 0,!1,void 0,this),k("pre",{ref:(y)=>J=y,children:un(r)},void 0,!1,void 0,this),k("button",{type:"button",class:"plain",disabled:c,onClick:I,children:"結果をコピー"},void 0,!1,void 0,this),k("label",{children:["ひとこと（なくてもOK）",k("textarea",{rows:2,maxlength:500,onInput:(y)=>w.set(y.target.value)},void 0,!1,void 0,this)]},void 0,!0,void 0,this),k("button",{type:"button",disabled:c,onClick:h,children:"Nostrに投稿"},void 0,!1,void 0,this)]},void 0,!0,void 0,this)]},void 0,!0,void 0,this)},void 0,!1,void 0,this),k("section",{children:[k("div",{class:"row",children:[k("h3",{children:"ランキング"},void 0,!1,void 0,this),k("span",{class:"small",children:()=>{let y=a(),_=y?.findIndex((V)=>V.pubkey===p())??-1;return y?`${y.length}人${_>=0?`中 ${_+1}位`:""}`:""}},void 0,!1,void 0,this)]},void 0,!0,void 0,this),k(me,{when:()=>r,fallback:k("p",{class:"small",children:"最後まで遊ぶと登録できます。"},void 0,!1,void 0,this),children:k("div",{class:"row",children:[k("button",{type:"button",disabled:c,onClick:Oe,children:"自己ベストを登録"},void 0,!1,void 0,this),k("span",{class:"small",children:"名前と記録が公開されます"},void 0,!1,void 0,this)]},void 0,!0,void 0,this)},void 0,!1,void 0,this),k(me,{when:()=>p(),children:()=>k("div",{class:"row small",children:[()=>`${u().get(p())?.name??`${e.npub(p()).slice(0,12)}…`} でログイン中`,k("button",{type:"button",class:"plain",disabled:c,onClick:()=>Ve(async()=>(await(await W()).openAccount(),"")),children:"アカウント"},void 0,!1,void 0,this)]},void 0,!0,void 0,this)},void 0,!1,void 0,this),k(me,{when:()=>!a()&&!x(),children:k("p",{class:"small",children:"読み込み中…"},void 0,!1,void 0,this)},void 0,!1,void 0,this),k(me,{when:x,children:[k("p",{class:"bad",children:x},void 0,!1,void 0,this),k("button",{type:"button",class:"plain",onClick:()=>void ne(),children:"もう一度読み込む"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),k(me,{when:()=>a()?.length===0,children:k("p",{class:"small",children:"まだ誰もいません。"},void 0,!1,void 0,this)},void 0,!1,void 0,this),k("ol",{children:k(qt,{each:P,children:(y)=>k("li",{class:y.me?"me":"",children:[k("b",{children:y.place},void 0,!1,void 0,this),y.picture?k("img",{src:y.picture,alt:"",loading:"lazy",referrerpolicy:"no-referrer",onError:(_)=>_.target.replaceWith(document.createElement("i"))},void 0,!1,void 0,this):k("i",{},void 0,!1,void 0,this),k("a",{href:`https://njump.me/${e.npub(y.who.pubkey)}`,target:"_blank",rel:"noopener noreferrer",children:y.name},void 0,!1,void 0,this),k("span",{children:`${ln(y.who.ms)}　${Ut(y.who.ms)}`},void 0,!1,void 0,this)]},void 0,!0,void 0,this)},void 0,!1,void 0,this)},void 0,!1,void 0,this)]},void 0,!0,void 0,this),k("div",{class:()=>d()||v()||c()?"news":"",role:"status",children:[k(me,{when:c,children:"…"},void 0,!1,void 0,this),d,k(me,{when:v,children:k("span",{class:"bad",children:v},void 0,!1,void 0,this)},void 0,!1,void 0,this)]},void 0,!0,void 0,this)]},void 0,!0,void 0,this)},void 0,!1,void 0,this)}var Re=Math.PI*2,Ce="#2b1730",ee="#fff3dc",be='"Dela Gothic One","Hiragino Kaku Gothic StdN","Yu Gothic",sans-serif',Le=matchMedia("(prefers-reduced-motion: reduce)").matches,A=(t=1,e)=>e===void 0?Math.random()*t:t+Math.random()*(e-t),te=(t,e,n)=>Math.max(e,Math.min(n,t)),ye,E,Je=!0,f=430,T=600,pe=300,H=1,D={k:1,x:0,y:0};function $o(t,e){ye=t,Je=e,E=t.getContext("2d")}var zt={pin:!1,turbo:1},Se=()=>Math.min(devicePixelRatio||1,2);function Gn(){let t=ye.clientWidth,e=ye.clientHeight;ye.width=t*Se(),ye.height=e*Se(),D.k=Math.min(t/f,e/T),D.x=(t-f*D.k)/2,D.y=(e-T*D.k)/2}function Uo(){let t=Math.max(ye.clientWidth,1),e=Math.max(ye.clientHeight,1),n=Math.min(t/430,e/600);f=Math.min(t/n,1500),T=Math.min(e/n,1100),pe=T*0.56,H=te(n*Se(),1,2),Gn()}var s;function Wo(t,e){s={id:t,t:0,list:[],buttons:[],queue:[],mode:"play",time:null,limit:0,fence:[],night:e?1:0,dirty:!1,itched:0,stop:0,kick:0,real:0},ut.length=ot.length=Ze.length=St.length=Rt.length=0}var z=(t,e)=>void s.queue.push({at:s.t+t,fn:e}),m={x:0,y:0,vx:0,vy:0,pulse:0,held:!1,moved:0,fluff:0,life:1,seen:!1,on:!1},ut=[],Ze=[],St=[],Rt=[],we=(t,e,n,o=1)=>void ut.push({x:t,y:e,col:n,s:o}),ot=[];function jn(t,e,n,o=1){if(ot.length>24)ot.shift();ot.push({x:te(t,40,f-40),y:Math.max(e,90),text:n,big:o,t:0})}var pn=(t,e,n=1)=>void St.push({x:te(t,60,f-60),y:Math.max(e,50),big:n,t:0});function Vo(t){let e=t.getContext("2d"),n=[];return{resize(){t.width=t.clientWidth*Se(),t.height=t.clientHeight*Se()},reset:()=>void(n=[]),stop(){},draw(o,i,r){let a=Se(),u=1-0.62*s.night;e.setTransform(1,0,0,1,0,0),e.fillStyle="#1f5f4a",e.fillRect(0,0,t.width,t.height);let p=(c)=>{for(let d of c)e.setTransform(D.k*a,0,0,D.k*a,(D.x+d.x*D.k)*a,(D.y+d.y*D.k)*a),e.rotate(d.rot),e.filter=d.dim&&s.night>0?`brightness(${u})`:"none",e.drawImage(d.cv,-d.w/2,-d.h/2,d.w,d.h);e.filter="none"};p(o),e.setTransform(D.k*a,0,0,D.k*a,D.x*a,D.y*a);for(let c of ut.splice(0))n.push({x:c.x,y:c.y,vx:A(-70,70),vy:A(-150,-20),a:A(Re),va:A(-5,5),s:c.s*A(3.4,6.4),arc:A(3.4,5.4),floor:s.floor?Math.max(s.floor(c.x),c.y+A(10,60)):T*A(0.86,0.985),col:`rgb(${c.col.join()})`});n=n.slice(-300),e.lineCap="round";for(let c of n){if(c.y<c.floor)c.vy=Math.min(c.vy+420*r,210),c.x+=c.vx*r,c.y=Math.min(c.y+c.vy*r,c.floor),c.a+=c.va*r;else c.s=Math.max(0,c.s-(s.melt??0)*r);if(!c.s)continue;e.strokeStyle=c.col,e.lineWidth=c.s*0.62,e.beginPath(),e.arc(c.x,c.y,c.s,c.a,c.a+c.arc),e.stroke()}p(i)}}}var Pe=`#version 300 es
precision highp float;
`,di=`${Pe}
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
}`,pi=`${Pe}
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
}`,jo=6,hi=80000,Yn=11,mi=`${Pe}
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
  vec2 off = sqrt(s1) * vec2(cos(s2 * 6.283), sin(s2 * 6.283)) * ${(Yn*0.85).toFixed(2)} * u;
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
  float t = float(gl_VertexID / 2) / ${jo}.;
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
}`,bi=`${Pe}
in vec3 col;
in float across;
uniform float uRank;
layout(location=0) out vec4 colour;
layout(location=1) out vec4 pile;
void main() {
  float a = (1. - smoothstep(.2, 1., abs(across))) * .88;
  colour = vec4(min(col, 1.) * a, a);
  pile = vec4(0, uRank, .85, 1) * a;
}`,zo=192,jt=1024,vi=`${Pe}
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
}`,Go=`${Pe}
layout(location=0) in vec2 corner;
out vec2 uv;
void main() { uv = corner + .5; gl_Position = vec4(corner * 2., 0, 1); }`,xi=`${Pe}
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
vec4 hair(vec2 w, float lod) { return textureLod(uHair, w / ${zo}., lod); }

void main() {
  vec2 px = vec2(uv.x, 1. - uv.y) * uRes;
  vec2 w = (px - uOrigin) / uUnit;
  float lod = max(0., log2(${(jt/zo).toFixed(3)} / uUnit) - .6);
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
}`,gi=`${Pe}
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
}`,yi=`${Pe} void main() {}`,wi=`${Pe}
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
}`,Ti=`${Pe}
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
}`,Xn=6000,Kn=12,Ai=3;function Xo(t){let e=t.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,powerPreference:"high-performance"});if(!e)return null;let n=(h,I,J)=>{let O=e.createProgram();for(let[y,_]of[[e.VERTEX_SHADER,h],[e.FRAGMENT_SHADER,I]]){let V=e.createShader(y);e.shaderSource(V,_),e.compileShader(V),e.attachShader(O,V)}if(J)e.transformFeedbackVaryings(O,J,e.INTERLEAVED_ATTRIBS);if(e.linkProgram(O),!e.getProgramParameter(O,e.LINK_STATUS)){let y=e.getAttachedShaders(O)?.map((_)=>e.getShaderInfoLog(_)).join(`
`);throw Error(`shader: ${e.getProgramInfoLog(O)}
${y}`)}let G=new Map;return{p:O,u:(y)=>{if(!G.has(y))G.set(y,e.getUniformLocation(O,y));return G.get(y)}}},o;function i(h){let I=h.createBuffer(),J=h.createVertexArray();h.bindVertexArray(J),h.bindBuffer(h.ARRAY_BUFFER,I),h.bufferData(h.ARRAY_BUFFER,new Float32Array([-0.5,-0.5,0.5,-0.5,-0.5,0.5,0.5,0.5]),h.STATIC_DRAW),h.enableVertexAttribArray(0),h.vertexAttribPointer(0,2,h.FLOAT,!1,0,0);let O=[0,1].map(()=>{let G=h.createBuffer(),xe=(y)=>{let _=h.createVertexArray();h.bindVertexArray(_),h.bindBuffer(h.ARRAY_BUFFER,G);for(let V=0;V<3;V++)h.enableVertexAttribArray(V),h.vertexAttribPointer(V,4,h.FLOAT,!1,Kn*4,V*16),h.vertexAttribDivisor(V,y);return _};return h.bindBuffer(h.ARRAY_BUFFER,G),h.bufferData(h.ARRAY_BUFFER,Xn*Kn*4,h.DYNAMIC_COPY),{buf:G,move:xe(0),draw:xe(1)}});return h.bindVertexArray(null),h.bindBuffer(h.ARRAY_BUFFER,null),{sprite:n(di,pi),strand:n(mi,bi),fur:n(Go,xi),bake:n(Go,vi),move:n(gi,yi,["vA","vB","vD"]),tuft:n(wi,Ti),feedback:h.createTransformFeedback(),quad:J,herd:O,fbo:h.createFramebuffer(),col:h.createTexture(),pile:h.createTexture(),hair:h.createTexture()}}let r=(h)=>{e.bindTexture(e.TEXTURE_2D,h);for(let[I,J]of[[e.TEXTURE_MIN_FILTER,e.LINEAR],[e.TEXTURE_MAG_FILTER,e.LINEAR],[e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE],[e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE]])e.texParameteri(e.TEXTURE_2D,I,J)},a=new Map,u=0,p=0,c=0,d=1,v=0,x=1,w={x:0,y:0};function P(){let h=e,I=[h.COLOR_ATTACHMENT0,h.COLOR_ATTACHMENT1];for(let[J,O]of[o.col,o.pile].entries()){if(r(O),O===o.pile)h.texParameteri(h.TEXTURE_2D,h.TEXTURE_MIN_FILTER,h.LINEAR_MIPMAP_LINEAR);h.texImage2D(h.TEXTURE_2D,0,h.RGBA8,t.width,t.height,0,h.RGBA,h.UNSIGNED_BYTE,null),h.bindFramebuffer(h.FRAMEBUFFER,o.fbo),h.framebufferTexture2D(h.FRAMEBUFFER,I[J],h.TEXTURE_2D,O,0)}h.drawBuffers(I)}function K(){let h=e;r(o.hair),h.texStorage2D(h.TEXTURE_2D,11,h.RGBA8,jt,jt);let I=h.createFramebuffer();h.bindFramebuffer(h.FRAMEBUFFER,I),h.framebufferTexture2D(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0,h.TEXTURE_2D,o.hair,0),h.viewport(0,0,jt,jt),h.disable(h.BLEND),h.useProgram(o.bake.p),h.bindVertexArray(o.quad),h.drawArrays(h.TRIANGLE_STRIP,0,4),h.deleteFramebuffer(I),h.bindTexture(h.TEXTURE_2D,o.hair),h.generateMipmap(h.TEXTURE_2D);for(let[J,O]of[[h.TEXTURE_MIN_FILTER,h.LINEAR_MIPMAP_LINEAR],[h.TEXTURE_WRAP_S,h.REPEAT],[h.TEXTURE_WRAP_T,h.REPEAT]])h.texParameteri(h.TEXTURE_2D,J,O)}function ae(){o=i(e),a=new Map,p=c=0,e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),K()}ae();let W=(h)=>h.preventDefault(),ne=()=>{ae(),Oe.resize()};t.addEventListener("webglcontextlost",W),t.addEventListener("webglcontextrestored",ne);let Ve=(h)=>{let I=a.get(h.cv);if(!I)I={tex:e.createTexture(),v:-1,used:0},r(I.tex),a.set(h.cv,I);if(e.bindTexture(e.TEXTURE_2D,I.tex),I.v!==h.v)e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,h.cv),I.v=h.v;I.used=u},_e=()=>Math.min(Se(),1.5)*d,Oe={resize(){t.width=Math.max(1,Math.round(t.clientWidth*_e())),t.height=Math.max(1,Math.round(t.clientHeight*_e())),P()},reset(){p=c=0},stop(){t.removeEventListener("webglcontextlost",W),t.removeEventListener("webglcontextrestored",ne),e.getExtension("WEBGL_lose_context")?.loseContext()},draw(h,I,J){if(e.isContextLost())return;if(v=v*0.95+(J>0.026?0.05:0),v>0.8&&d>0.5&&!zt.pin)d-=0.2,v=0,Oe.resize();u++;let O=_e(),G=D.k*O,xe=D.x*O,y=D.y*O,{width:_,height:V}=t,fe=[1-0.74*s.night,1-0.7*s.night,1-0.48*s.night];e.viewport(0,0,_,V),e.bindFramebuffer(e.FRAMEBUFFER,o.fbo),e.clearColor(0.12,0.37,0.29,1),e.clear(e.COLOR_BUFFER_BIT),e.clearBufferfv(e.COLOR,1,[0,0,0,1]),e.enable(e.BLEND),e.activeTexture(e.TEXTURE0),e.bindVertexArray(o.quad);let oe=o.sprite,Y=o.strand,bt=m.seen&&m.life>0?m.on?1:0.4:0,ze=[f*0.78,T*0.05];for(let{p:ge,u:L}of[Y,oe])e.useProgram(ge),e.uniform2f(L("uRes"),_,V),e.uniform1i(L("uTex"),0);e.useProgram(Y.p),e.uniform4f(Y.u("uBlade"),m.x*G+xe,m.y*G+y,bt,(s.blade??19)*G),e.uniform1f(Y.u("uTime"),Le?0:s.t),e.uniform1f(Y.u("uWind"),Le?0:1),e.uniform1f(Y.u("uUnit"),G),e.useProgram(oe.p);let De=0,Ie=0;for(let ge of[h,I])for(let L of ge){let ue=[L.x*G+xe,L.y*G+y,L.w*G,L.h*G],je=Math.hypot(ue[2],ue[3])/2+30*G;if(ue[0]<-je||ue[0]>_+je||ue[1]<-je||ue[1]>V+je)continue;Ve(L);let qe=L.dim?fe:[1,1,1],gt=Math.min(++De,255)/255;if(e.uniform4f(oe.u("uBox"),...ue),e.uniform1f(oe.u("uRot"),L.rot),e.uniform1f(oe.u("uFur"),L.curl?0:L.fur),e.uniform1f(oe.u("uHigh"),L.fur),e.uniform1f(oe.u("uRank"),gt),L.curl)e.uniform3f(oe.u("uTint"),qe[0]*0.86,qe[1]*0.75,qe[2]*0.6);else e.uniform3f(oe.u("uTint"),...qe);if(e.drawArrays(e.TRIANGLE_STRIP,0,4),!L.curl)continue;let _t=Math.max(1,Math.round(L.w/(Yn*L.curl))),yt=Math.max(1,Math.round(L.h/(Yn*L.curl))),at=Math.round(te(34*Math.min(L.curl,1/L.curl)*G*x,6,40));Ie+=_t*yt*at,e.useProgram(Y.p),e.uniform4f(Y.u("uBox"),...ue),e.uniform1f(Y.u("uRot"),L.rot),e.uniform1f(Y.u("uRank"),gt),e.uniform1f(Y.u("uCurl"),L.curl),e.uniform3i(Y.u("uCount"),_t,yt,at);let[wt,Xe]=[ze[0]-L.x,ze[1]-L.y-60],Ot=Math.hypot(wt,Xe)||1;e.uniform2f(Y.u("uSun"),wt/Ot,Xe/Ot),e.uniform3f(Y.u("uTint"),...qe),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,(jo+1)*2,_t*yt*at),e.useProgram(oe.p)}if(x=te(x*hi/Math.max(1,Ie),x*0.9,Math.min(1,x*1.02)),u%60===0){for(let[ge,L]of a)if(L.used<u-60)e.deleteTexture(L.tex),a.delete(ge)}e.bindFramebuffer(e.FRAMEBUFFER,null),e.disable(e.BLEND);let le=o.fur;e.useProgram(le.p);for(let[ge,[L,ue]]of[["uHair",o.hair],["uPile",o.pile],["uCol",o.col]].entries()){if(e.activeTexture(e.TEXTURE0+2-ge),e.bindTexture(e.TEXTURE_2D,ue),ue===o.pile)e.generateMipmap(e.TEXTURE_2D);e.uniform1i(le.u(L),2-ge)}e.uniform2f(le.u("uRes"),_,V),e.uniform1f(le.u("uUnit"),G),e.uniform2f(le.u("uOrigin"),xe,y),e.uniform2f(le.u("uSun"),...ze),e.uniform4f(le.u("uBlade"),m.x,m.y,bt,s.blade??19),e.uniform1f(le.u("uTime"),Le?0:s.t),e.uniform1f(le.u("uWind"),Le?0:1.5),e.drawArrays(e.TRIANGLE_STRIP,0,4);let[xt,st]=o.herd;if(ut.length){e.bindBuffer(e.ARRAY_BUFFER,xt.buf);let ge=(L)=>s.floor?s.floor(L):T*A(0.84,0.99);for(let L of ut.splice(0))for(let ue=0;ue<Ai;ue++)e.bufferSubData(e.ARRAY_BUFFER,p*Kn*4,new Float32Array([L.x+A(-9,9),L.y+A(-9,9),A(-90,90),A(-190,-20),A(6.28),A(-6,6),L.s*A(1.6,5),Math.max(ge(L.x),L.y+A(10,60)),...L.col.map((je)=>je/255),A(2.6,5.6)])),p=(p+1)%Xn,c=Math.min(c+1,Xn);e.bindBuffer(e.ARRAY_BUFFER,null)}if(!c)return;let Ge=o.move;e.useProgram(Ge.p),e.uniform1f(Ge.u("uDt"),J),e.uniform1f(Ge.u("uTime"),s.t),e.uniform1f(Ge.u("uMelt"),s.melt??0),e.uniform4f(Ge.u("uBlade"),m.x,m.y,m.x-w.x,m.y-w.y),w={x:m.x,y:m.y},e.bindVertexArray(xt.move),e.bindTransformFeedback(e.TRANSFORM_FEEDBACK,o.feedback),e.bindBufferBase(e.TRANSFORM_FEEDBACK_BUFFER,0,st.buf),e.enable(e.RASTERIZER_DISCARD),e.beginTransformFeedback(e.POINTS),e.drawArrays(e.POINTS,0,c),e.endTransformFeedback(),e.disable(e.RASTERIZER_DISCARD),e.bindBufferBase(e.TRANSFORM_FEEDBACK_BUFFER,0,null),e.bindTransformFeedback(e.TRANSFORM_FEEDBACK,null);let Be=o.tuft;e.useProgram(Be.p),e.uniform2f(Be.u("uRes"),_,V),e.uniform2f(Be.u("uOrigin"),xe,y),e.uniform1f(Be.u("uUnit"),G),e.uniform3f(Be.u("uTint"),...fe),e.bindVertexArray(st.draw),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,o.hair),e.uniform1i(Be.u("uHair"),0),e.enable(e.BLEND),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,c),e.bindVertexArray(null),o.herd.reverse()}};return Oe}var N=null,hn,Jn,Qn,Zn;function eo(){if(N){if(N.state==="suspended")N.resume();return}try{N=new AudioContext,hn=new OscillatorNode(N,{type:"sawtooth",frequency:92}),Jn=new GainNode(N,{gain:0}),hn.connect(new BiquadFilterNode(N,{type:"lowpass",frequency:620})).connect(Jn).connect(N.destination),hn.start();let t=new AudioBuffer({length:N.sampleRate,sampleRate:N.sampleRate}),e=t.getChannelData(0);for(let o=0;o<e.length;o++)e[o]=(Math.random()*2-1)*(o%520<330?1:0.25);let n=new AudioBufferSourceNode(N,{buffer:t,loop:!0});Qn=new BiquadFilterNode(N,{type:"bandpass",frequency:2600,Q:0.8}),Zn=new GainNode(N,{gain:0}),n.connect(Qn).connect(Zn).connect(N.destination),n.start()}catch{N=null}}function Yo(){N?.close(),N=null}function to(t,e,n){if(!N)return;let o=N.currentTime,i=t&&!fn()?1:0;Jn.gain.setTargetAtTime(i*(0.03+0.03*e),o,0.03),hn.frequency.setTargetAtTime(100+120*n-22*e,o,0.03),Zn.gain.setTargetAtTime(i*0.32*Math.sqrt(e),o,e>0?0.012:0.04),Qn.frequency.setTargetAtTime(3000-1500*n+900*e,o,0.03)}function et(t,e,n,o,i,r=0){if(!N||fn())return;let a=N.currentTime+r,u=new OscillatorNode(N,{type:t}),p=new GainNode(N);u.frequency.setValueAtTime(e,a),u.frequency.exponentialRampToValueAtTime(n,a+o),p.gain.setValueAtTime(i,a),p.gain.exponentialRampToValueAtTime(0.0008,a+o),u.connect(p).connect(N.destination),u.start(a),u.stop(a+o)}function He(t=1){if(!N||fn())return;let e=N.currentTime,n=0.62,o=new OscillatorNode(N,{type:"sawtooth"}),i=new OscillatorNode(N,{frequency:11}),r=new GainNode(N,{gain:0.42}),a=new GainNode(N,{gain:0.6}),u=new GainNode(N);o.frequency.setValueAtTime(300*t,e),o.frequency.linearRampToValueAtTime(365*t,e+0.1),o.frequency.linearRampToValueAtTime(255*t,e+n),u.gain.setValueAtTime(0.001,e),u.gain.linearRampToValueAtTime(0.2,e+0.05),u.gain.linearRampToValueAtTime(0.001,e+n),i.connect(r).connect(a.gain),o.connect(new BiquadFilterNode(N,{type:"bandpass",frequency:1050,Q:1.1})).connect(a).connect(u).connect(N.destination);for(let p of[o,i])p.start(e),p.stop(e+n)}var mn=()=>et("triangle",520,130,0.16,0.2);function no(t){let e=[0,2,4,7,9],n=Math.min(t,17),o=392*2**((e[n%5]+12*Math.floor(n/5))/12);et("triangle",o,o*1.01,0.22,0.2),et("sine",190,48,0.16,0.34)}var Ko=0;function Jo(){if(!N||N.currentTime-Ko<0.08)return;Ko=N.currentTime,et("triangle",330+Math.random()*60,180,0.07,0.06)}var oo=(t)=>[0,0.05].forEach((e,n)=>et("square",1200+t*90+n*700,2600+t*90,0.18,0.035,e)),Xt=()=>et("square",2300,1700,0.07,0.05),Qo=()=>et("square",900,880,0.04,0.03),ct=()=>[523,587,784,880,1047].forEach((t,e)=>et("triangle",t,t*0.995,0.5,0.16,e*0.1)),Zo=()=>[392,330,262,196].forEach((t,e)=>et("triangle",t,t*0.97,0.45,0.18,e*0.17));var ie=9;class Z{o;cv=document.createElement("canvas");dead=!1;v=0;left=0;total=0;c;cw;rows;cell;px;alive;cuts=[];last=0;constructor(t,e){if(this.o=t,this.cell=t.cell??4,this.cw=Math.ceil((t.w+ie*2)/this.cell),this.rows=Math.ceil((t.h+ie*2)/this.cell),this.cv.width=Math.ceil((t.w+ie*2)*H),this.cv.height=Math.ceil((t.h+ie*2)*H),this.c=this.cv.getContext("2d"),!e){this.paint();return}this.c.drawImage(e.cv,0,0),this.c.setTransform(H,0,0,H,ie*H,ie*H),this.px=e.px,this.alive=e.alive.slice(),this.total=this.left=e.total,this.v=1}get x(){return this.o.x+(this.o.group?.x??0)}get y(){return this.o.y+(this.o.group?.y??0)}get w(){return this.cv.width/H}get h(){return this.cv.height/H}get mid(){return[this.x+this.o.w/2,this.y+this.o.h/2]}paint(){let{c:t,cell:e}=this;t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,this.cv.width,this.cv.height),t.setTransform(H,0,0,H,ie*H,ie*H),t.save(),this.o.draw(t),t.restore();let n=document.createElement("canvas");n.width=this.cw,n.height=this.rows;let o=n.getContext("2d",{willReadFrequently:!0});o.scale(1/e,1/e),o.drawImage(this.cv,0,0,this.w,this.h),this.px=o.getImageData(0,0,this.cw,this.rows).data,this.alive=new Uint8Array(this.cw*this.rows),this.total=0;for(let r=0;r<this.alive.length;r++)if(this.px[r*4+3]>90)this.alive[r]=1,this.total++;if(this.left=this.total,this.v++,!Je&&this.o.fur!==0)this.comb();let i=this.cuts;this.cuts=[];for(let[r,a,u]of i)this.wipe(r,a,u)}tint(t,e){let n=(o)=>te(Math.round(this.px[t*4+o]+e),0,255);return[n(0),n(1),n(2)]}get hue(){return this.tint(Math.max(0,this.alive.indexOf(1)),6)}comb(){let{c:t,cell:e,cw:n,alive:o}=this,{fur:i=1,len:r=6,flow:a=1.4}=this.o;t.lineCap="round";for(let u=0;u<this.rows;u++)for(let p=0;p<n;p++){let c=u*n+p;if(!o[c])continue;let d=(o[c+1]?0:1)-(o[c-1]?0:1),v=(o[c+n]?0:1)-(o[c-n]?0:1),x=d!==0||v!==0,w=x?2:Math.floor(i+Math.random());for(let P=0;P<w;P++){let K=x?Math.atan2(v,d)+A(-0.8,0.8):a+A(-0.7,0.7),ae=r*A(0.6,1.2),W=p*e-ie+A(e),ne=u*e-ie+A(e);t.strokeStyle=`rgb(${this.tint(c,A(-16,16)).join()})`,t.lineWidth=A(0.8,1.7),t.beginPath(),t.moveTo(W,ne),t.quadraticCurveTo(W+Math.cos(K+0.5)*ae*0.6,ne+Math.sin(K+0.5)*ae*0.6,W+Math.cos(K)*ae,ne+Math.sin(K)*ae),t.stroke()}}}some(t,e,n,o){let i=this.cell;t+=ie,e+=ie;let r=Math.min(this.cw-1,Math.floor((t+n)/i)),a=Math.min(this.rows-1,Math.floor((e+n)/i));for(let u=Math.max(0,Math.floor((e-n)/i));u<=a;u++)for(let p=Math.max(0,Math.floor((t-n)/i));p<=r;p++){let c=u*this.cw+p;if(this.alive[c]&&Math.hypot((p+0.5)*i-t,(u+0.5)*i-e)<=n&&o(c))return!0}return!1}touches(t,e,n){return this.some(t-this.x,e-this.y,n,()=>!0)}wipe(t,e,n){let o=0;if(this.some(t,e,n,(r)=>{this.alive[r]=0,this.last=r,o++}),!o)return 0;this.left-=o,this.v++;let i=this.c;i.globalCompositeOperation="destination-out",i.fillStyle="#000",i.beginPath(),i.arc(t,e,n,0,Re);for(let r=0;r<5;r++){let a=A(Re);i.moveTo(t,e),i.arc(t+Math.cos(a)*n*0.8,e+Math.sin(a)*n*0.8,n*0.33,0,Re)}if(i.fill(),i.globalCompositeOperation="source-over",this.o.live)this.cuts.push([t,e,n]);return o}cut(t,e,n,o=1){if(this.dead||this.o.solid)return 0;if(t+n<this.x-ie||e+n<this.y-ie||t-n>this.x+this.o.w+ie||e-n>this.y+this.o.h+ie)return 0;let i=this.wipe(t-this.x,e-this.y,n);if(!i)return 0;s.dirty=!0;for(let r=Math.min(5,i*0.14)*o;r>0;r--){if(Math.random()>Math.min(0.9,r))continue;we(t+A(-n,n)*0.7,e+A(-n,n)*0.7,this.tint(this.last,6),this.o.wool?1.35:0.8)}if(1-this.left/this.total>=(this.o.pop??0.5))this.fall();return i}drop(){if(this.dead)return;this.dead=!0,Ze.push({sprite:this.sprite(),vx:A(-60,60),vy:-140,va:A(-2,2)})}fall(){let{o:t}=this,e=this.hue;this.drop();for(let n=0;n<(t.wool?8:7);n++)we(this.x+A(t.w),this.y+A(t.h),e,t.wool?1.4:0.9);if(mn(),t.keep)cn(t.id);if(!t.wool)he({other:q.peek().other+1});t.onpop?.()}sprite(){let[t,e]=this.mid,n=s.itch&&s.t%2.2<0.55&&s.itch()===this;return{cv:this.cv,v:this.v,w:this.w,h:this.h,fur:this.o.nap??0.15,curl:this.o.curl,x:t-this.o.w/2-ie+this.w/2,y:e-this.o.h/2-ie+this.h/2,rot:n?Math.sin(s.t*38)*0.1:0,dim:!this.o.loose&&!this.o.ov}}}var X=(t,e,n,o,i,r=0)=>{t.beginPath(),t.ellipse(e,n,o,i,r,0,Re),t.fill()},ve=(t,e,n,o,i,r)=>{t.beginPath(),t.roundRect(e,n,o,i,r),t.fill()},bn=(t,e)=>{for(let[n,o,i]of e)t.moveTo(n+i,o),t.arc(n,o,i,0,Re)},Ue=(t,e,n)=>{t.fillStyle=e,t.beginPath(),bn(t,n),t.fill()};function Ct(t,e="#d3312b",n="#98201f",o=17){t.save(),t.rotate(-0.5),t.fillStyle=n,ve(t,-14,13,30,66,12),t.fillStyle=e,ve(t,-15,11,25,64,11),t.fillStyle=ee,ve(t,-7,34,8,17,4),t.fillStyle="#8d97a6",ve(t,-o,1,o*2,14,3),t.fillStyle="#dfe6ee",ve(t,-o,0,o*2,8,2);for(let i=-o+1;i<o-2;i+=4.8)t.fillRect(i,-6,2.8,8);t.restore()}var ki=[[108,74,"#ecd9b5","#cbaa7b",0.6],[127,90,"#fbf0da","#dcc49c",0.86],[148,108,"#fffaf0","#e6d4b6",1]];function io(t,e){let[n,o,i,r,a]=ki[t],u=(n*2+20)*e,p=(o*2+20)*e;return{id:"wool",curl:e,x:-u/2,y:-p/2-6*e,w:u,h:p,cell:e>1.3?9:e<0.5?4:6,nap:a*Math.min(1,0.4+e*0.6),fur:2,len:9*e+2,pop:0.8,wool:!0,drag:4,draw(c){c.translate(u/2,p/2),c.scale(e,e);let d=Array.from({length:15},(v,x)=>{let w=x/15*Re;return[Math.cos(w)*(n-20),Math.sin(w)*(o-20),26+x*7%5]});if(Ue(c,r,d),X(c,0,0,n-10,o-10),c.beginPath(),bn(c,d),c.ellipse(0,0,n-10,o-10,0,0,Re),c.clip(),Ue(c,i,d.map(([v,x,w])=>[v-5,x-13,w])),X(c,-5,-12,n-12,o-12),Je)return;c.strokeStyle=r,c.lineWidth=3.5,c.lineCap="round";for(let v=-o+28,x=0;v<o-20;v+=30,x++)for(let w=-n+26+x%2*18;w<n-14;w+=38){if(Math.hypot(w/n,v/o)>0.85)continue;c.beginPath(),c.arc(w,v,9,2.6,6.6),c.stroke()}}}}class ro{s;fur;cv=document.createElement("canvas");c=this.cv.getContext("2d");v=0;constructor(t,e,n,o){this.s=n;this.fur=o;this.cv.width=Math.ceil(t*n*H),this.cv.height=Math.ceil(e*n*H)}draw(t,e,n){let{c:o,cv:i,s:r}=this;return o.setTransform(1,0,0,1,0,0),o.clearRect(0,0,i.width,i.height),o.setTransform(H*r,0,0,H*r,i.width/2,i.height/2),n(o),{cv:i,v:++this.v,x:t,y:e,w:i.width/H,h:i.height/H,rot:0,fur:this.fur,dim:!0}}}class ce{s;at;dead=!1;hop=0;hopV=0;fall=0;landed=!1;o;wools=[];done=!1;blink=A(3);body;face;constructor(t,e,n,o,i={}){this.s=n;if(this.at={x:t,y:e},this.o=i,this.body=new ro(i.barber?520:360,460,n,0.09),this.face=new ro(130,110,n,0.07),i.ghost)return;s.list.push(this);for(let r of o)this.grow(r);s.list.push(new vn(this))}get bald(){return this.o.ghost?!!this.o.air:this.wools.every((t)=>t.dead)}headAt(){let{at:t,s:e,hop:n}=this;return this.o.barber?[t.x,t.y-n-112*e]:[t.x-122*e,t.y-n-34*e]}handAt(){let t=this.at.x+104*this.s,e=this.at.y-this.hop-78*this.s+Math.sin(s.t*5)*7;if(!m.seen||m.life<=0)return[t,e];let n=m.x-t,o=m.y-e,i=Math.hypot(n,o)+0.01,r=Math.min(Math.max(i-12,0),58*this.s)*te((260-i)/120,0,1);return[t+n/i*r,e+o/i*r]}hit(t,e){let[n,o]=this.o.barber?[60,88]:[98,64];return Math.hypot((t-this.at.x)/n,(e-this.at.y)/o)<this.s}jump(t){this.hopV=t}cry(t=1,e=1){let[n,o]=this.headAt();pn(n,o-60*this.s,t),He(e)}grow(t){let e=new Z({...io(t,this.s),group:this.at,onpop:()=>{if(!this.bald||this.done)return;this.done=!0,he({sheep:q.peek().sheep+1}),this.jump(330),this.cry(1.2,1.15),this.o.onbald?.()}});this.wools.push(e),s.list.push(e)}sprite(){return this.body.draw(this.at.x,this.at.y,(t)=>this.paint(t))}paintBarber(t){let e=this.hop/this.s,n=(...u)=>{t.beginPath(),t.moveTo(u[0],u[1]),t.quadraticCurveTo(u[2],u[3],u[4],u[5]),t.stroke()};t.fillStyle="rgba(16,45,44,.4)",X(t,0,134,88,15),t.translate(0,-e),t.strokeStyle="#3b2330",t.lineWidth=18,t.lineCap="round",n(-26,60,-28,95,-28,124),n(26,60,28,95,28,124),n(-48,-34,-112,0,-52,30),t.fillStyle="#d98f7e",X(t,0,4,62,90),t.save(),t.clip(),t.fillStyle="#f3b8a2",X(t,-5,-6,60,88),t.fillStyle="#2f63a8",ve(t,-40,-36,80,160,12),t.fillRect(-70,14,140,100),t.fillStyle=ee,ve(t,-24,30,48,32,5),t.restore(),t.strokeStyle="#2f63a8",t.lineWidth=7,n(-34,-32,-34,-56,-22,-76),n(34,-32,34,-56,22,-76);let[o,i]=this.handAt(),r=(o-this.at.x)/this.s,a=(i-this.at.y)/this.s+e;t.strokeStyle="#4a2c3a",t.lineWidth=19,n(44,-36,74,34,r+26,a+52),t.save(),t.translate(r,a),t.scale(1.3,1.3),Ct(t,"#2f63a8","#1f4478"),t.restore(),t.fillStyle="#3b2330",X(t,r+28,a+53,17,12,0.5)}paint(t){if(this.o.barber)return this.paintBarber(t);let e=this.o.step??(this.o.walk?Math.sin(s.t*9)*7:0),n=this.hop/this.s;if(!this.o.air)t.fillStyle="rgba(16,45,44,.4)",X(t,0,134,122,17);t.translate(0,-n),t.strokeStyle="#3b2330",t.lineWidth=17,t.lineCap="round";for(let[o,i]of[[-62,e],[-28,-e],[38,e],[70,-e]])t.beginPath(),t.moveTo(o,40),t.lineTo(o+i,122),t.stroke();t.fillStyle="#d98f7e",X(t,0,2,100,67),t.save(),t.clip(),t.fillStyle="#f3b8a2",X(t,-6,-10,98,62),t.strokeStyle="#c97a6c",t.lineWidth=2.5;for(let[o,i]of[[-50,-20],[-12,18],[30,-28],[60,10],[8,-44],[-34,36]])t.beginPath(),t.moveTo(o,i),t.lineTo(o+6,i-9),t.moveTo(o+7,i+2),t.lineTo(o+13,i-6),t.stroke();t.restore(),t.fillStyle="#f3b8a2",X(t,101,-14+Math.sin(s.t*12)*3,14,9,-0.6)}faceSprite(){let[t,e]=this.headAt();return this.face.draw(t,e,(n)=>this.paintFace(n))}paintFace(t){let e=this.o.sleepy||!this.o.ghost&&(s.t+this.blink)%3.4<0.13;t.rotate(Math.sin(s.t*1.7+this.blink)*0.05),t.fillStyle="#2f1a28",X(t,32,-14,25,10,0.4),X(t,-30,-12,23,9,-0.4),t.fillStyle="#4a2c3a",X(t,0,4,29,40),t.fillStyle="#5d3a49",X(t,-5,-3,21,30),t.lineCap="round";for(let n of[-1,1])t.save(),t.scale(n,1),t.lineWidth=11,t.strokeStyle="#d8b48c",t.beginPath(),t.arc(27,-25,14,3.4,7.4),t.stroke(),t.restore();for(let n of[-12,12])if(e)t.strokeStyle=ee,t.lineWidth=3,t.beginPath(),t.moveTo(n-7,-2),t.lineTo(n+7,-2),t.stroke();else t.fillStyle=ee,X(t,n,-3,9,10),t.fillStyle="#1b0d18",ve(t,n-6,-5,12,5,2);if(t.strokeStyle="#f0b6a4",t.lineWidth=3,t.beginPath(),t.moveTo(-6,24),t.lineTo(0,29),t.lineTo(6,24),t.moveTo(0,29),t.lineTo(0,34),t.stroke(),this.bald)t.fillStyle="rgba(240,110,100,.55)",X(t,-18,12,7,4),X(t,18,12,7,4)}tick(t){if(!this.hopV&&this.hop<=0)return;if(this.hop+=this.hopV*t,this.hopV-=1300*t,this.hop<=0)this.hop=this.hopV=0}}class vn{sheep;constructor(t){this.sheep=t}get dead(){return this.sheep.dead}sprite(){return this.sheep.faceSprite()}hit(t,e){let[n,o]=this.sheep.headAt();return Math.hypot(t-n,(e-o)*0.8)<36*this.sheep.s}}var Fe=(t)=>{let e=new Z(t);return s.list.push(e),e},gn=(t,e)=>(E.font=`${e}px ${be}`,E.measureText(t).width);function tr(t,e,n,o,i=Ce,r={}){let a=gn(t,o),u=o*1.12,p={id:t,ch:t,x:e,y:n-u/2,w:a,h:u,cell:o>60?5:o>30?3.5:3,loose:!0,drag:3,nap:o<24?0:te(o/420,0.05,0.24),fur:o>30?1:0,len:te(o/13,2.4,7),draw(x){x.font=`${o}px ${be}`,x.textBaseline="middle",x.textAlign="center",x.fillStyle=i,x.fillText(t,a/2,u/2+o*0.03)},...r},c=`${t} ${o} ${i} ${H} ${Je}`,d=xn.get(c);if(!d){if(xn.size>60)xn.clear();xn.set(c,d=new Z(p))}let v=new Z(p,d);return s.list.push(v),v}var xn=new Map;function U(t,e,n,o,i={}){let{col:r,key:a,from:u=0,...p}=i,c=[...t].map((x)=>gn(x,o)),d=e-c.reduce((x,w)=>x+w,0)/2,v=[];return[...t].forEach((x,w)=>{let P=a?a+(u+w):x;if(!a||!Ye(P))v.push(tr(x,d,n,o,r,{...p,id:P,keep:a!==void 0}));d+=c[w]}),v}var Pt=(t,e,n,o)=>tr(t,e-gn(t,o)/2,n,o,Ce,{id:"note"});function We(t,e,n,o,i="#f3cf93",r={}){return Fe({id:"board",x:t-n/2,y:e-o/2,w:n,h:o,cell:6,nap:0.16,len:5,flow:0,pop:0.6,draw(a){a.fillStyle="#8f4f2b",ve(a,0,3,n,o-3,12),a.fillStyle=i,ve(a,5,6,n-10,o-14,8)},...r})}function ft(t,e,n,o,i,r={}){let{key:a,ov:u}=r,p=[...t].length;if(a&&[...t].every((w,P)=>Ye(a+P)))return;let c=gn(t,o)+54,d=o+34,v=We(e,n,c,d,"#ffd84f",{ov:u,onpop(){if(x.forEach((w)=>w.drop()),a)for(let w=0;w<p;w++)cn(a+w)}}),x=U(t,e,n-1,o,{key:a,ov:u,onpop(){let w=x.filter((P)=>!P.dead);if(!w.length)v.drop();r.after?.(w)}});s.buttons.push({x:e-c/2,y:n-d/2,w:c,h:d,label:t,act:i,ov:u,main:!0,ok:()=>!v.dead&&x.some((w)=>!w.dead)})}function yn(t,e,n,o){let i=190*n,r=92*n,a=[[38,60,28],[72,42,36],[112,38,34],[150,58,30],[95,64,28]];return Fe({id:"cloud",x:t-i/2,y:e-r/2,w:i,h:r,cell:6,nap:0.9,curl:1,fur:1.5,len:7,pop:0.62,onpop:o,draw(u){u.scale(n,n),Ue(u,"#f2b9a4",a),u.beginPath(),bn(u,a),u.clip(),Ue(u,"#ffeadb",a.map(([p,c,d])=>[p-3,c-9,d]))}})}function nr(t,e){return Fe({id:"pole",x:t-23,y:e-95,w:46,h:190,cell:5,nap:0.12,len:4,pop:0.55,draw(i){i.fillStyle="#8d97a6";for(let r of[0,164])ve(i,0,r,46,26,8);i.beginPath(),i.rect(5,24,36,142),i.clip(),i.fillStyle=ee,i.fillRect(0,0,46,190),i.lineWidth=13;for(let r=-1;r<8;r++)i.strokeStyle=r%2?"#d3312b":"#2f63a8",i.beginPath(),i.moveTo(-6,r*27+40),i.lineTo(52,r*27),i.stroke()}})}function so(t,e,n){s.time=s.limit=n,s.clock=Fe({id:"clock",live:!0,loose:!0,drag:3,x:t-41,y:e-41-8,w:82,h:90,cell:5,nap:0.14,len:5,onpop:()=>void(s.time=null),draw(i){i.fillStyle="#98201f",ve(i,33,0,16,12,4),X(i,41,49,41,41),i.fillStyle="#d3312b",X(i,40,47,39,39),i.fillStyle=ee,X(i,41,48,32,32),i.fillStyle=Ce,i.font=`44px ${be}`,i.textAlign="center",i.textBaseline="middle",i.fillText(String(Math.max(0,Math.ceil(s.time??0))),41,51)}})}function or(t){let e=Fe({id:"restart",loose:!0,solid:!0,top:!0,x:14,y:14,w:38,h:38,nap:0.08,len:4,draw(r){r.fillStyle="#ffd84f",r.beginPath(),r.arc(19,19,19,0,7),r.fill(),r.translate(19,19),r.scale(0.8,0.8),r.translate(-19,-19),r.strokeStyle=r.fillStyle=Ce,r.lineWidth=5,r.lineCap="round",r.beginPath(),r.arc(19,20,12,-0.6,4.4),r.stroke(),r.beginPath();for(let[a,u]of[[13,1],[27,8],[14,16]])r.lineTo(a,u);r.fill()}}),n,o=[],i=()=>{n?.forEach((r)=>r.drop()),n=void 0,s.buttons=s.buttons.filter((r)=>!o.includes(r))};s.buttons.push({x:8,y:8,w:50,h:50,label:"さいしょから",ok:()=>!e.dead,act(){if(n)return i();let[r,a]=[s.list.length,s.buttons.length],u=T*0.36;We(f/2,u,340,190,void 0,{nap:0.05}),U("さいしょから？",f/2,u-45,36),ft("はい",f/2-82,u+38,27,()=>{i(),t()}),ft("やめる",f/2+70,u+38,27,i),n=s.list.slice(r).filter((p)=>p instanceof Z);for(let p of n)p.o.top=!0;o=s.buttons.slice(a)}})}function rr(){if(Ye("speaker"))return;let t=(n,o)=>{n.moveTo(21+o*Math.cos(-0.9),19+o*Math.sin(-0.9)),n.arc(21,19,o,-0.9,0.9)},e=Fe({id:"speaker",keep:!0,live:!0,loose:!0,x:f-52,y:14,w:38,h:38,nap:0.08,len:4,draw(n){n.fillStyle=n.strokeStyle=Ce,n.beginPath();for(let[o,i]of[[2,13],[10,13],[20,4],[20,34],[10,25],[2,25]])n.lineTo(o,i);if(n.fill(),n.lineWidth=4,n.lineCap="round",n.beginPath(),q.peek().quiet)n.moveTo(26,14),n.lineTo(35,24),n.moveTo(35,14),n.lineTo(26,24);else t(n,6),t(n,14);n.stroke()}});s.buttons.push({x:f-58,y:8,w:50,h:50,label:"音",ok:()=>!e.dead,act(){he({quiet:!q.peek().quiet}),e.paint()}})}function Ae(t={}){t.behind?.();let e=(d)=>void(t.fresh?Fe(d):Ye(d.id)||Fe({...d,keep:!0}));s.sky=Fe({id:"sky",x:-2,y:-2,w:f+4,h:pe+70,cell:9,nap:0.3,len:15,flow:0,pop:9,drag:1.4,draw(d){let v=d.createLinearGradient(0,0,0,pe);v.addColorStop(0,"#ee5b45"),v.addColorStop(0.55,"#fb9a69"),v.addColorStop(1,"#ffd59c"),d.fillStyle=v,d.fillRect(0,0,f+4,pe+70)}});let n=58,[o,i]=t.sun??[0.78,0.4];e({id:"sun",x:f*o-n,y:pe*i-n,w:n*2,h:n*2,cell:6,nap:0.7,curl:1,fur:2,len:9,pop:0.55,draw(d){d.fillStyle="#ffe9b0",X(d,n,n,n,n),d.fillStyle="#fff6d6",X(d,n-5,n-7,n-13,n-13)}});let r=380,a=150;e({id:"fuji",x:f*0.64-r/2,y:pe-a+18,w:r,h:a,cell:7,nap:0.35,fur:1.5,len:7,flow:1.9,draw(d){d.beginPath(),d.moveTo(0,a),d.quadraticCurveTo(120,a-34,160,6),d.quadraticCurveTo(190,-2,220,6),d.quadraticCurveTo(260,a-34,r,a),d.closePath(),d.fillStyle="#6a4a86",d.fill(),d.clip();let v=(x,w)=>{d.fillStyle=x,d.beginPath();for(let[P,K]of w)d.lineTo(P,K);d.fill()};v("#563a72",[[196,0],[r,0],[r,a],[226,a]]),v("#fff1e4",[[130,-4],[250,-4],[243,52],[224,38],[207,60],[190,40],[170,58],[156,40],[136,54]])}});for(let[d,v,x]of t.clouds??[])yn(d*f,v*pe,x);let u=T-pe+40;if(s.ground=Fe({id:"ground",x:-2,y:pe-26,w:f+4,h:u,cell:9,nap:0.55,fur:2.4,len:13,flow:-1.5,pop:9,drag:1.6,draw(d){let v=(x,w,P)=>{d.fillStyle=P,d.beginPath(),d.moveTo(0,x+w),d.bezierCurveTo(f*0.3,x-w,f*0.6,x+w*1.6,f+4,x-w*0.3),d.lineTo(f+4,u),d.lineTo(0,u),d.fill()};v(20,18,"#3f9468"),v(66,20,"#2f7d5b"),v(158,16,"#256a50")}}),!t.fence)return;let p=Math.ceil(f/96),c=f/p;for(let d=0;d<p;d++)s.fence.push(Fe({id:"fence",x:d*c,y:pe+14,w:c,h:74,cell:5,nap:0.14,len:5,draw(v){for(let x of[20,44])v.fillStyle="#c98a55",v.fillRect(0,x,c,11),v.fillStyle="#8f4f2b",v.fillRect(0,x+11,c,3);v.fillStyle="#dba06a",ve(v,c/2-9,0,18,74,5),v.fillStyle="#a7653a",v.fillRect(c/2+4,4,5,68)}}))}function ir(){let t=document.createElement("canvas");t.width=Math.ceil(f*H),t.height=Math.ceil(T*H);let e=t.getContext("2d");e.scale(H,H),e.fillStyle="#21142b",e.fillRect(0,0,f,T),e.strokeStyle="#3a2743",e.lineWidth=15,e.beginPath();for(let n=-40;n<f+200;n+=170)e.moveTo(n,T),e.lineTo(n,0),e.lineTo(n+170,T*0.5),e.lineTo(n,T);for(let n of[0.27,0.7])e.moveTo(0,T*n),e.lineTo(f,T*n);e.stroke(),e.font=`26px ${be}`,e.fillStyle="#7b5c86",e.textAlign="center";for(let n=85,o=0;n<f+80;n+=170,o++)for(let i=70;i<T;i+=128)e.fillText("うら",n+o%2*24,i);return{cv:t,v:1,x:f/2,y:T/2,w:f,h:T,rot:0,fur:0,dim:!0}}var Lt;function sr(t){if(!Lt){Lt=document.createElement("canvas"),Lt.width=Lt.height=160;let o=Lt.getContext("2d");Ue(o,"#e2c9a4",[[80,84,74]]),Ue(o,"#fff5e2",[[78,76,70]])}let e=[],n=92;for(let o=-10,i=0;o<T+n;o+=n*0.8,i++)for(let r=i%2*(n/2)-10;r<f+n;r+=n){let a=te(t*1.7-Math.hypot(r-f/2,o-T/2)/Math.hypot(f,T)*0.9,0,1);if(a>0)e.push({cv:Lt,v:1,x:r,y:o,w:a*n*1.6,h:a*n*1.6,rot:0,curl:1.7,fur:0.9*a,dim:!0})}return e}var dt=6,pt=18,ar=1.8,ur=1.5,lr=11*ur;class ao{n;dead=!1;cols;art=document.createElement("canvas");c;v=0;tall=0;drawn=-1;wait=0;sunk=0;fall=0;holes=[];constructor(t){this.n=t;this.c=this.art.getContext("2d"),this.cols=new Float32Array(Math.ceil((f+pt*2)/dt)+1);let e=this.goal(),[n,o]=[A(6),A(6)];this.cols.forEach((i,r)=>this.cols[r]=e*(1+0.13*Math.sin(r*0.09+n)+0.07*Math.sin(r*0.23+o)))}goal(){return T*Math.min(1.2,0.85*(this.n/1000)**0.55)}at(t){let e=te(Math.round((t+pt)/dt),0,this.cols.length-1);return T-this.cols[e]+this.sunk}add(t){this.n++;let e=0;for(let o of this.cols)e+=o;let n=Math.max(0,this.goal()*this.cols.length-e)*dt;for(let o=0;o<5;o++){let i=o<3?t+A(-70,70):A(f),r=A(28,60),a=Math.min(n/5/(r*1.77),60);this.cols.forEach((u,p)=>this.cols[p]=u+a*Math.exp(-(((p*dt-pt-i)/r)**2)))}this.v++}tick(t){if(this.fall)this.fall+=1500*t,this.sunk+=this.fall*t;if(this.dig(),this.wait-=t,this.v===this.drawn&&!this.holes.length||this.wait>0)return;this.wait=0.05;let e=this.cols;for(let n=0;n<3;n++)for(let o=1;o<e.length;o++){let i=e[o]-e[o-1],r=(Math.abs(i)-dt*0.8)*0.3;if(r<=0)continue;e[o]-=Math.sign(i)*r,e[o-1]+=Math.sign(i)*r}this.holes=this.holes.filter((n)=>s.t-n.t<ar),this.drawn=++this.v,this.paint()}dig(){if(!m.seen||m.life<=0||m.y<this.at(m.x)-20)return;let{x:t,y:e}=m,n=this.holes.at(-1);if(n&&Math.hypot(n.x-t,n.y-e)<12){n.t=s.t;return}if(this.holes.push({x:t,y:e,r:(s.blade??19)*1.1+22,t:s.t}),m.on&&Math.random()<0.4)we(t,e,[255,245,226],1)}drop(){this.fall||=60}hit(){return!1}paint(){let{c:t,cols:e,art:n}=this,o=Math.max(...e);this.tall=Math.ceil((o+14)/lr)*lr,n.width=Math.ceil((f+pt*2)/2),n.height=Math.ceil(this.tall/2),t.setTransform(0.5,0,0,0.5,0,0);let i=t.createLinearGradient(0,this.tall-o,0,this.tall);i.addColorStop(0,"#fffaf0"),i.addColorStop(Math.min(0.9,90/Math.max(o,1)),"#f3eadb"),i.addColorStop(1,"#d9cec0"),t.fillStyle=i,t.beginPath(),t.moveTo(0,this.tall),e.forEach((r,a)=>t.lineTo(a*dt,this.tall-r)),t.lineTo(f+pt*2,this.tall),t.fill(),e.forEach((r,a)=>{if(a%4||r<8)return;t.beginPath(),t.arc(a*dt,this.tall-r+6,Math.min(r*0.6,13+a*7%6),0,7),t.fill()}),t.globalCompositeOperation="destination-out";for(let r of this.holes){let a=1-((s.t-r.t)/ar)**2;if(a<=0)continue;t.beginPath(),t.arc(r.x+pt,r.y-(T-this.tall),r.r*a,0,7),t.fill()}t.globalCompositeOperation="source-over"}sprite(){return{cv:this.art,v:this.drawn,x:f/2,y:T-this.tall/2+this.sunk,w:f+pt*2,h:Math.max(1,this.tall),rot:0,curl:ur,fur:0.5,dim:!0}}}var lo;function An(){if(lo?.key===H)return lo;let t=(e,n)=>new ce(0,0,1,[],{ghost:!0,air:e,step:n,walk:!0});return lo={key:H,legs:[-7,7].map((e)=>t(!1,e).sprite()),air:t(!0,7).sprite(),face:t(!1,0).faceSprite(),shy:t(!0,0).faceSprite()}}var wn=new Map;function Mi(t,e,n,o){let i={...io(e,t),group:n,pop:0.5,onpop:o},r=`${e} ${t} ${H} ${Je}`,a=wn.get(r);if(!a){if(wn.size>12)wn.clear();wn.set(r,a=new Z(i))}return new Z(i,a)}class Kt{ty;s;dead=!1;bald=!1;at;wool;face=new dr(this);flying=!1;lane=0;vx=0;vy=0;rot=0;spin=0;phase=A(9);constructor(t,e,n,o,i){this.ty=e;this.s=n;this.at={x:t,y:e},this.wool=Mi(n,o,this.at,()=>{this.bald=!0,i(this)})}hit(){return!1}launch(t){let e=Math.hypot(m.vx,m.vy)+1;this.vx=m.vx/e*420*t+A(-160,160),this.vy=-A(620,900)*t,this.spin=A(6,13)*(this.vx<0?-1:1),this.flying=!0}tick(t,e=0){let{at:n}=this;if(this.flying){if(this.vy+=1500*t,n.x+=this.vx*t,n.y+=this.vy*t,this.rot+=this.spin*t,n.y>T+300)this.dead=!0;return}if(n.x-=e*t,n.y+=this.vy*t,this.vy+=1500*t,n.y>=this.ty)n.y=this.ty,this.vy=0}put(t,e,n){let{at:o,s:i,rot:r}=this,a=Math.cos(r)*i,u=Math.sin(r)*i;return{...t,x:o.x+e*a-n*u,y:o.y+e*u+n*a,w:t.w*i,h:t.h*i,rot:r}}sprite(){let t=An();return this.put(this.flying?t.air:t.legs[Math.floor(s.t*9+this.phase)%2],0,0)}faceSprite(){return this.put(this.bald?An().shy:An().face,-122,-34)}}class dr{lamb;constructor(t){this.lamb=t}get dead(){return this.lamb.dead}hit(){return!1}sprite(){return this.lamb.faceSprite()}}var Ht=(t,e,n,...o)=>{t.strokeStyle=e,t.lineWidth=n,t.lineCap=t.lineJoin="round",t.beginPath();for(let[i,r]of o)t.lineTo(i,r);t.stroke()},rt=(t,e,n,o,i)=>{t.fillStyle=e,t.beginPath(),t.arc(n,o,i,0,7),t.fill()},cr=(t,e,n,o,i,r)=>{t.save(),t.translate(n,o),t.scale(e,e),Ct(t,i,r),t.restore()},Yt=0,kn=1,Jt=2,pr=3,Mn=4,En=5,fr=236,ke=[{name:"刃",price:5,grow:1.75,max:12,icon:(t)=>cr(t,0.42,-6,-12)},{name:"ヒツジ",price:3,grow:1.5,max:11,icon(t){for(let[e,n]of[[-6,-3],[4,-5],[9,2],[-1,4]])rt(t,"#fff5e2",e,n,8);rt(t,"#4a2c3a",-13,0,6)}},{name:"機械",price:8,grow:1.5,max:20,icon(t){Ht(t,"#5c6675",5,[12,-16],[-8,-16],[-8,-4]),cr(t,0.3,-12,-2,"#2f63a8","#1f4478")}},{name:"毛なみ",price:18,grow:3.05,max:9,icon(t){for(let e of[-10,-2,6,14])Ht(t,e>0?"#e2a72e":"#c0925d",4,[e,13],[e+3,0],[e-3,-13])}},{name:"ライン",price:45,grow:4.6,max:4,icon(t){Ht(t,"#5c6675",16,[-12,4],[12,4]),Ht(t,"#2b1730",10,[-12,4],[12,4]),rt(t,ee,-11,4,3),rt(t,ee,11,4,3)}},{name:"全部",price:1080000,grow:1,max:1,icon:(t)=>{rt(t,"#d3312b",0,0,15)}}],uo=(t,e)=>Math.round(ke[t].price*ke[t].grow**e),Ei=()=>({wool:0,levels:ke.map(()=>0),steel:ke.map(()=>0),shorn:0,feats:[],ms:0,rate:0,at:Date.now()}),Tn=[{id:"first",name:"見習い",at:10,opens:Yt},{id:"belt",name:"流れ作業",at:25,opens:kn},{id:"arm",name:"機械化",at:40,opens:Jt},{id:"nap",name:"いい毛",at:80,opens:pr},{id:"108",name:"煩悩",at:108},{id:"line",name:"増築",at:150,opens:Mn},{id:"1000",name:"千匹",at:1000,opens:En},{id:"combo",name:"ノリノリ"},{id:"haggle",name:"値切り上手"},{id:"sky",name:"空も毛"},{id:"self",name:"自腹"},{id:"feat",name:"実績も毛"}],co;function Si(){if(co?.key===H)return co;let t=(e,n,o)=>{let i=document.createElement("canvas");i.width=e*H,i.height=n*H;let r=i.getContext("2d");return r.scale(H,H),r.translate(e/2,n/2),o(r),i};return co={key:H,post:t(60,300,(e)=>{Ht(e,"#454d5a",20,[8,-140],[8,140]),Ht(e,"#8d97a6",11,[5,-140],[5,140])}),head:t(120,160,(e)=>{e.translate(-18,-40),e.scale(1.3,1.3),Ct(e,"#2f63a8","#1f4478",24)})}}function Ri(t){let e=te((Date.now()-t.at)/1000,0,28800);return e>20?Math.floor(t.rate*e*0.5):0}function hr(){let t=q.peek().farm,e=t?.feats?structuredClone(t):Ei(),n=e.levels,o=(l)=>n[l]>0||e.shorn>=Tn.find((b)=>b.opens===l).at,i=!o(kn),r=f>760,a=r?6:3,u=r?106:92,p=T-(u+7)*(6/a)-5,c=98;Ae({fence:!0,fresh:!0,clouds:[[0.18,0.4,0.7]]}),s.night=0,s.hover=!0,s.swift=9000;let d=new ao(e.shorn);s.floor=(l)=>Math.min(d.at(l)+A(0,34),T-4),s.melt=5;let v=()=>{let l=s.list.filter((S)=>S instanceof Z&&S.o.top||W&&(S===W||S===W.wool||S===W.face)),b=s.list.length-l.length-1;if(s.list[b]===d)return;s.list=[...s.list.filter((S)=>S!==d&&!l.includes(S)),d,...l]},x=!1,w=[],P=[],K=[],ae=[],W,ne=0,Ve=-9,_e=!1,Oe=0,h=()=>2**n[pr],I=()=>1+n[Mn],J=()=>(p-c)/I(),O=()=>i?1:Math.round(Math.min(0.85,J()/262,f/520)*50)/50,G=()=>1*1.18**n[kn],xe=()=>Math.max(62,G()*fr*O()),y=(l)=>i?Math.min(p-125,T*0.6):c+J()*(l+0.5)-6*O();s.blade=25+n[Yt]*7;let _=()=>{e.at=Date.now(),he({farm:structuredClone(e)})},V="",fe=[],oe,Y=()=>{let l=String(Math.floor(e.wool));if(l===V||x||!e.shorn)return;V=l;for(let b of fe)b.dead=!0;fe=U(l,f/2,40,Math.min(56,(f-120)/l.length/0.86),{col:ee,onpop(){Xe("self"),e.wool=parseInt(fe.filter((b)=>!b.dead).map((b)=>b.o.ch).join("")||"0",10)}})},bt=()=>{if(oe)oe.dead=!0;oe=i?e.shorn?Pt(`${e.shorn}匹`,f/2,82,22):void 0:e.rate>=0.1?Pt(`毎秒 ${e.rate<10?e.rate.toFixed(1):Math.round(e.rate)}`,f/2,82,22):void 0},ze=ke.map(()=>[]),De=[],Ie=ke.map((l,b)=>uo(b,n[b])),le=(l)=>n[l]>=ke[l].max,xt=(l)=>!le(l)&&e.wool>=Ie[l],st=ke.map((l,b)=>xt(b)),Ge=(l)=>{let b=(f-10)/a;return[5+b*(l%a+0.5),p+(u+7)*(Math.floor(l/a)+0.5),b-7]},Be=(l)=>{for(let B of ze[l])B.dead=!0;let[b,S,g]=Ge(l),R=le(l)?"済":String(Ie[l]),M=e.steel[l]>0;ze[l]=U(R,b,S+u*0.25,Math.min(25,(g-16)/R.length/0.86),{col:le(l)?"#8a6a4a":M?"#5c6675":"#c0271f",onpop(){Ie[l]=parseInt(ze[l].filter((B)=>!B.dead).map((B)=>B.o.ch).join("")||"0",10),oo(3),Xe("haggle")}})},ge=(l)=>{let b=ke[l],[S,g,R]=Ge(l);De[l]=We(S,g,R,u,void 0,{id:"card",live:!0,nap:0.04,draw(M){let B=st[l]||le(l);M.fillStyle=B?"#8f4f2b":"#5e4540",M.beginPath(),M.roundRect(0,3,R,u-3,12),M.fill(),M.fillStyle=le(l)?"#d8bf95":B?"#ffd84f":"#c4a984",M.beginPath(),M.roundRect(5,6,R-10,u-14,8),M.fill(),M.save(),M.translate(27,u*0.35),M.scale(0.95,0.95),b.icon(M),M.restore(),M.fillStyle=Ce,M.textBaseline="middle";let re=Math.min(23,(R-84)/b.name.length);if(M.font=`${re}px ${be}`,M.fillText(b.name,47,u*0.35),n[l]>0&&b.max>1)M.font=`15px ${be}`,M.textAlign="right",M.fillText(String(n[l]),R-12,u*0.35)},onpop(){for(let M of ze[l])M.drop();z(1.2,()=>{if(x)return;ge(l),Be(l)})}})},L=(l)=>{if(x||le(l))return;if(e.wool<Ie[l])return Xt();if(e.wool-=Ie[l],Ie[l]<uo(l,n[l]))e.steel[l]=4;else e.steel[l]=Math.max(0,e.steel[l]-1);if(n[l]++,Ie[l]=uo(l,n[l]),oo(n[l]),s.kick=0.7,s.blade=25+n[Yt]*7,l===Yt)m.pulse=1;if(l===Jt||l===Mn)qe();if(l===Mn)for(let b of w.splice(0))b.launch(1);if(l===En)vo();De[l]?.paint(),Be(l),V="",_()},ue=(l)=>{let b=ke[l];st[l]=xt(l),ge(l),Be(l);let[S,g,R]=Ge(l);s.buttons.push({x:S-R/2,y:g-u/2,w:R,h:u,label:b.name,ok:()=>!x&&!De[l]?.dead,act:()=>L(l)})};ke.forEach((l,b)=>o(b)&&ue(b));let je=()=>{let l=De.find((b)=>b&&!b.dead);return l?s.list.indexOf(l):s.list.length};function qe(){for(let R of K)R.dead=!0;let l=O(),b=30*l,S=s.list.indexOf(s.fence.at(-1))+1;K=Array.from({length:i?0:I()},(R,M)=>new Z({id:"belt",x:-14,y:y(M)+116*l,w:f+28,h:b,cell:5,nap:0.05,len:3,pop:0.5,draw(B){B.fillStyle="#454d5a",B.beginPath(),B.roundRect(0,0,f+28,b,b/2),B.fill(),B.fillStyle="#8d97a6",B.fillRect(0,0,f+28,b*0.3);for(let re=12;re<f+28;re+=46*l)rt(B,"#a8b2c0",re,b*0.66,b*0.2)},onpop(){z(3,()=>x||qe())}})),s.list.splice(S,0,...K),ae=K.map((R,M)=>s.t+M*0.23);let g=Math.min(n[Jt],I()*3);P=Array.from({length:g},(R,M)=>{let B=M%I(),re=Math.floor((g-1-B)/I())+1;return{line:B,x:f*(0.12+0.76*(Math.floor(M/I())+0.5)/re),y:y(B),phase:M*1.7}})}qe();let gt={dead:!1,hit:()=>!1,draw(){let l=Si(),b=O();return P.flatMap((S)=>{let g=y(S.line)-J()/2,R=S.y+24*b-g;return[{cv:l.post,v:1,x:S.x+14*b,y:g+R/2,w:60*b,h:R,rot:0,fur:0.03,dim:!0},{cv:l.head,v:1,x:S.x+18*b,y:S.y+40*b,w:120*b,h:160*b,rot:0,fur:0.05,dim:!0}]})},sprite:()=>gt.draw()[0]??An().face},_t=(l)=>{let b=O(),S=Math.max(0,n[Jt]-P.length),g=(2.6+n[Jt]*0.1+S*0.5)*6.28,R=(30+n[Yt]*1.6)*b;_e=!1;for(let M of P){let B=M.y||y(M.line),re=y(M.line)+Math.sin(s.t*g+M.phase)*78*b,Tt=w.filter((Te)=>Te.lane===M.line&&!Te.bald&&!Te.flying&&Math.abs(Te.at.x-M.x)<150*b),Ke=te(Math.ceil(Math.abs(re-B)/(R*0.9)),1,5);for(let Te=1;Te<=Ke;Te++)for(let Fr of Tt)Fr.wool.cut(M.x,B+(re-B)*Te/Ke,R,0.3);M.y=re}},yt=(l)=>{let b=Ze.at(-1);if(b)b.home={x:f/2,y:40,t:0,x0:b.sprite.x,y0:b.sprite.y,w:b.sprite.w,h:b.sprite.h,bend:A(-70,70)};if(e.shorn++,d.add(l.at.x),l===W)return Pr(l);if(e.shorn===1)V="";let S=h();if(_e){if(ne=s.t-Ve<1.3?ne+1:0,ne>=10)Xe("combo");if(Ve=s.t,S*=1+Math.min(ne,8)*0.5,no(ne),navigator.vibrate?.(14),s.stop=Math.max(0,0.05-ne*0.006),s.kick=Math.max(s.kick,0.8),l.vy=-420,ne%4===0)He(A(1.1,1.6));S=Math.ceil(S),jn(l.at.x,l.at.y-90*l.s,`+${S}`,1+Math.min(ne,9)*0.07)}else Jo(),l.vy=-160;if(e.wool+=S,Oe+=S,i)l.launch(0.9),w=w.filter((g)=>g!==l),z(0.1,()=>i&&tn(0,f+150)),Y(),bt();for(let g of Tn)if(g.at!==void 0&&e.shorn>=g.at)Xe(g.id)},at=[],wt;function Xe(l){if(x||e.feats.includes(l))return;e.feats.push(l);let b=Tn.find((S)=>S.id===l);if(at.push(b),b.opens!==void 0)Lr(b.opens);if(!wt)Ot()}function Ot(){let l=at.shift();if(!l||x)return;let b=Math.min(f-40,380),S=wt=We(f/2,152,b,96,"#c0271f",{id:"feat",top:!0,nap:0,pop:0.45,draw(g){g.fillStyle="#e2a72e",g.beginPath(),g.roundRect(0,0,b,96,16),g.fill(),g.fillStyle="#c0271f",g.beginPath(),g.roundRect(6,6,b-12,84,11),g.fill();for(let R=0;R<9;R++)rt(g,"#e2c9a4",50+Math.cos(R*0.7)*19,48+Math.sin(R*0.7)*19,11);if(rt(g,"#fff5e2",50,48,20),g.textBaseline="middle",g.fillStyle="#ffd84f",g.font=`22px ${be}`,g.fillText("実績解除",88,28),g.fillStyle=ee,g.font=`38px ${be}`,g.fillText(l.name,88,64),l.at===void 0)return;g.textAlign="right",g.font=`22px ${be}`,g.fillText(`${l.at}匹`,b-20,28)},onpop:()=>Xe("feat")});ct(),s.kick=Math.max(s.kick,1),navigator.vibrate?.([20,40,20]);for(let g=0;g<16;g++)we(f/2+A(-b/2,b/2),150+A(-40,40),g%2?[255,216,79]:[255,245,226],1.2);z(at.length?1.6:2.6,()=>{S.drop(),wt=void 0,Ot()})}function Lr(l){if(l===kn){for(let b of w.splice(0))b.launch(1);i=!1,qe(),s.kick=2,He(0.6)}if(!De[l])ue(l);_()}let tn=(l,b=f+170*O())=>{let S=O(),g=new Kt(b,y(l),S,1,yt);g.lane=l,w.push(g),s.list.splice(s.list.indexOf(gt),0,g,g.wool,g.face)};if(s.list.splice(je(),0,gt),i)tn(0,f+150);else for(let l=0;l<I();l++)tn(l,f*0.56);let vo=()=>{for(let l of w.splice(0))l.launch(1);P=[],s.blade=Math.max(s.blade??0,60),z(0.8,()=>{let l=Math.round(Math.min(f/300,(p-20)/225)*50)/50;W=new Kt(f/2+12*l,p/2+14,l,2,yt),W.at.y=-T*0.7,W.wool.o.pop=0.72,w.push(W),s.list.splice(je(),0,W,W.wool,W.face),He(0.45)})},Pr=(l)=>{x=!0,s.hover=!1,s.floor=()=>T*1.1,s.mode="clear",s.stop=0.32,s.kick=3,navigator.vibrate?.(200),no(12),z(0.05,()=>{l.launch(1.4),d.drop();for(let b of s.list)if(b instanceof Z&&b.o.id!=="wool"&&b.o.id!=="speaker")b.drop();for(let b=0;b<90;b++)we(A(f),A(T*0.8),[255,240,214],1.5);s.fence=[],s.kick=2.5,ct()}),z(1.2,Hr)},Hr=()=>{s.mode="play",s.blade=s.swift=s.bite=void 0;let l=e.ms/1000,{best:b}=q.peek(),S=b===null||l<b,{top:g}=q.peek(),R={ms:Math.round(e.ms),sheep:e.shorn,feats:e.feats.length};he({farm:null,best:S?l:b,last:R,top:g&&g.ms<=R.ms?g:R}),Ee.set(!0);let M=(Ke)=>`${Math.floor(Ke/60)}分${Math.floor(Ke%60)}秒`,B=String(e.shorn),re=Math.min(f*0.86/B.length/0.86,150);U("刈ったヒツジ",f/2,T*0.1,34,{col:ee}),U(B,f/2,T*0.25,re,{col:"#ff6a55"}),U(M(l),f/2,T*0.415,44,{col:ee}),U(S?"いちばん速い":`いちばんは${M(b)}`,f/2,T*0.495,24,{col:"#ffd84f"}),U(`実績 ${e.feats.length}/${Tn.length}`,f/2,T*0.555,24,{col:ee}),ft("もう一回",f/2,T*0.89,32,()=>ht.go("farm"));let Tt=f>700?7:4;for(let Ke=0;Ke<Tt;Ke++){let Te=new Kt(f*(Ke+0.5)/Tt+8,T*0.64,0.27,1,()=>{});Te.bald=!0,s.list.unshift(Te,Te.face)}},nn=0,Ln=0,xo=0,Pn=Ri(e);if(Pn)e.wool+=Pn,z(1,()=>jn(f/2,130,`+${Pn}`,1.6));if(Y(),bt(),n[En])vo();s.tick=(l)=>{if(d.tick(l),!x)v();let b=x||W||n[En]?0:xe();for(let g of s.list)if(g instanceof Kt)g.tick(l,g===W?0:i?Math.max(0,g.at.x-f/2-14)*10:b);if(x)return;if(e.ms+=s.real*1000,b&&!i)ae.forEach((g,R)=>{if(s.t<g)return;tn(R),ae[R]=s.t+fr*O()/b*A(1,1.12)}),_t(l);let S=-170*O();if(w=w.filter((g)=>{if(g.at.x<S&&g!==W)g.dead=g.wool.dead=!0;return!g.dead}),Ln+=s.real,Ln>0.1)Ln=0,Y(),ke.map((R,M)=>xt(M)).forEach((R,M)=>{if(R===st[M])return;if(st[M]=R,De[M]&&!De[M].dead)De[M].paint()});if(nn+=s.real,nn>1){if(e.rate+=(Oe/nn-e.rate)*(xo<4?0.5:0.2),Oe=nn=0,bt(),++xo%4===0)_()}},s.bite=(l,b,S)=>{let g=0;_e=!0;for(let R of[...w])if(!R.flying)g+=R.wool.cut(l,b,S);if(g||!m.held)return g;for(let R=s.list.length-1;R>=0;R--){let M=s.list[R];if(!(M instanceof Z)||M.dead||M.o.wool||M.o.id==="speaker")continue;if(M.o.loose){let re=ze.findIndex((Tt)=>Tt.includes(M));if(re>=0&&(e.steel[re]>0||le(re))){if(M.touches(l,b,9))return Xt(),0}else g+=M.cut(l,b,re>=0?9:14);continue}if(g)return g;if(!M.touches(l,b,12))continue;g=M.cut(l,b,M.o.id==="card"?14:S*0.8);let B=Math.ceil(g*0.02*h());if(M.o.id==="sky"&&g)Xe("sky");if(M.o.id!=="card"&&B&&e.shorn)e.wool+=B,Oe+=B;return g}return g};let go=()=>{if(x)return;for(let l of[s.sky,s.ground])if(l.left<l.total*0.55)l.paint();z(9,go)};z(9,go)}var Ci=2027,Zt="ひつじの毛刈り",en={},ht={go:(t)=>{},spin:()=>{}},it=(t)=>ht.go(t),Qt=()=>[f/2+18,T*0.665],Ft=(t)=>t.filter((e)=>!e.dead),fo=(t)=>parseInt(Ft(t).map((e)=>e.o.ch).join("")||"0",10);function mt(){if(s.mode==="clear")return;if(s.mode!=="play")mr();s.mode="clear",s.itch=void 0,ct();let t=s.id+1;z(1.9,()=>it(t))}function mr(){for(let t of s.list){if(!(t instanceof Z)||!t.o.ov)continue;if(t.o.id==="dark")t.dead=!0;else t.drop()}s.buttons=s.buttons.filter((t)=>!t.ov),s.itch=void 0}function br(){s.mode="over";let t=en[s.id]=(en[s.id]??0)+1;Zo(),s.list.push(new Z({id:"dark",ov:!0,x:-2,y:-2,w:f+4,h:T+4,cell:9,nap:0.35,fur:0.5,len:12,pop:9,drag:1.4,draw(u){u.fillStyle="rgba(43,23,48,.86)",u.fillRect(0,0,f+4,T+4)}}));let e=Math.min(f*0.235,T*0.2),n=T*0.27,o=()=>{if(s.mode!=="over")return;if(!Ft(r).length)s.mode="wait",z(0.7,()=>{if(s.mode!=="wait")return;if(mr(),s.mode="play",!s.clock||s.clock.dead)return;if(s.limit>0)s.time=s.limit,s.clock.paint();else s.time=null,s.clock.drop()});else if(!Ft(i).length)s.mode="wait",z(1,()=>s.mode==="wait"&&it("title"))},i=U("GAME",f/2,n,e,{col:"#fff3dc",ov:!0,onpop:o}),r=U("OVER",f/2,n+e*1.08,e,{col:"#ff6a55",ov:!0,onpop:o}),a=s.id;if(ft("もう一回",f/2,Math.min(n+e*2.35,T-70),30,()=>it(a),{ov:!0,after:(u)=>void(u.length===1&&u[0].o.ch==="回"&&!Le&&ht.spin())}),a===4&&t>=3)s.itch=()=>Ft(r)[0]}var Li=[()=>{},()=>{Ae({fence:!0,clouds:[[0.18,0.3,0.8]]});let[t,e]=Qt();if(new ce(t,e,1,[0,1,2],{onbald:mt}),so(t+104,e-108,7),(en[1]??0)>=2)s.itch=()=>s.clock},()=>{Ae({fence:!0,clouds:[[0.14,0.62,0.6]]});let[t,e]=Qt(),n=Math.min(T*0.15,120),o=[],i;We(f/2,n,366,100),U("あと",f/2-126,n-2,38),U("匹",f/2+142,n-2,38);let r=(p)=>{for(let c of o)c.dead=!0;o=U(String(p),f/2+18,n-2,72,{col:"#c0271f",onpop(){if(s.mode!=="play"||fo(o)>0)return;a(),mt()}})},a=()=>Object.assign(i.o,{tx:-260,walk:!0}),u=()=>{i=new ce(f+220,e,1,[1],{tx:t,walk:!0,onbald(){let p=fo(o)-1;if(p<=0){for(let c of o)c.drop();mt();return}r(p),z(0.7,a),z(1.5,u)}})};r(100),u(),s.itch=()=>s.t>35?Ft(o).pop():null},()=>{Ae({fence:!0});let[t,e]=Qt(),n;if(f>640)We(f/2,T*0.17,600,86),n=U("このヒツジは刈れません",f/2,T*0.17-2,46);else{let r=T*0.15+8;We(f/2,r,340,142),U("このヒツジは",f/2,r-34,46),n=U("刈れません",f/2,r+28,54,{col:"#c0271f"})}let o=n.find((r)=>r.o.ch==="ん"),i=new ce(t,e,1,[1,2],{onbald:mt,sleepy:!0});s.hard=()=>!o.dead,o.o.onpop=()=>{i.o.sleepy=!1,i.jump(260),i.cry(1,1.3)},s.itch=()=>s.t>25&&!o.dead?o:null},()=>{Ae({fence:!0,clouds:[[0.2,0.3,0.7],[0.52,0.62,0.5]]});let[t,e]=Qt();new ce(t,e,1,[1,2],{onbald:mt}),so(t+104,e-108,0)},()=>{Ae({fence:!0,clouds:[[0.8,0.82,0.55]]});let t=f*0.3,e=pe*0.36;yn(f*0.58,pe*0.13,0.6);let n=yn(t,e,1.05,()=>{s.itch=void 0;let{sheep:i,other:r}=q.peek();he({sheep:i+1,other:r-1}),new ce(t,e,0.62,[],{air:!0,landY:T*0.7,onland:mt}).cry(1,1.4)}),o=()=>{if(n.dead||s.mode!=="play")return;pn(t+20,e-48,0.8),He(0.95),z(4.5,o)};z(1.6,o),s.itch=()=>s.t>16?n:null},()=>{let t=f*0.33,e=pe*0.5,n;Ae({fence:!0,behind:()=>void(n=new ce(t,e,0.62,[1],{onbald:mt,air:!0,stay:!0}))});let o=()=>{if(s.mode!=="play"||n.bald)return;n.cry(0.8,0.8),z(4,o)};z(1.2,o),s.tick=()=>void(s.itchAt=s.t>14&&s.sky.left>s.sky.total*0.9?[t,e]:null)},()=>{Ae({fence:!0,clouds:[[0.2,0.3,0.7]]});let[t,e]=Qt();m.fluff=0,m.life=1,nr(t-158,e+34);let n=new ce(t-32,e,1,[],{barber:!0,stay:!0}),o=()=>{if(s.mode!=="play")return;n.cry(1,1.05),z(5,o)};z(1,o),s.tick=(i)=>{let r=m.moved;if(m.moved=0,s.mode!=="play")return;let[a,u]=n.handAt();if(!m.seen||Math.hypot(m.x-a,m.y-u)>52){m.fluff=Math.min(1,m.fluff+i/5);return}let p=r/900+i*0.16;if(m.fluff>0)m.fluff=Math.max(0,m.fluff-p);else m.life-=p*1.3;let c=m.fluff>0;if(Math.random()<0.5)we(m.x+A(-20,20),m.y+A(-20,20),c?[255,240,214]:[211,49,43],1.1);if(m.life>0)return;s.mode="clear";for(let d=0;d<26;d++)we(m.x+A(-24,24),m.y+A(10,60),d%3?[211,49,43]:[223,230,238],1.2);mn(),n.jump(330),He(1.2),z(1,ct),z(2.4,()=>{he({done:!0}),it("end")})}}];function Pi(){let t=f>780;if(Ae({sun:[0.86,0.78],clouds:[[0.16,0.66,0.62]]}),U("2027",f/2,T*0.065+6,34,{key:"y"}),t)U(Zt,f/2,T*0.22,104,{key:"t"});else U(Zt.slice(0,4),f/2,T*0.17,96,{key:"t"}),U(Zt.slice(4),f/2,T*0.17+98,96,{key:"t",from:4});new ce(f/2+14,t?T*0.58:T*0.625,t?0.95:0.74,[0,1,2]),ft("はじめる",f/2,T*0.9,32,()=>it("farm"),{key:"s"});let e;s.tick=()=>{if(s.buttons.some((n)=>n.main&&n.ok()))return;if(e??=s.t,s.sky.left<s.sky.total*0.8)it("farm");if(s.t-e>7)s.itchAt=[f*0.2,pe*0.3]}}function Hi(){let{sheep:t,other:e,ms:n}=q.peek(),o=f>700;m.life=m.fluff=0,Ae({fence:!0,sun:[0.86,0.78],clouds:[[0.18,0.7,0.6]]});let i=Math.min(t,o?6:3);for(let d=0;d<i;d++)new ce(0,T*0.66,0.34,[],{roam:d/i,walk:!0});new ce(f/2,T*0.745,o?0.62:0.56,[],{barber:!0,stay:!0});let r=[],a=!1,u=()=>{if(a||fo(r)>Ci)return;a=!0,ct(),z(1.5,()=>{zn();for(let d in en)delete en[d];it("title")})},p=T*0.17;if(o)U("次回は",f/2-256,p,62),r=U("2039",f/2-24,p,92,{col:"#fff7e6",onpop:u}),U("年です",f/2+212,p,62);else U("次回は",f/2,p-62,44),r=U("2039",f/2,p+12,104,{col:"#fff7e6",onpop:u}),U("年です",f/2,p+92,44);let c=Math.floor(n/1000);We(f/2,T-44,330,78),Pt(`ヒツジ ${t}匹　それ以外 ${e}個`,f/2,T-60,21),Pt(`${Math.floor(c/60)}分${c%60}秒`,f/2,T-33,21),s.itch=()=>s.t>14&&!a?Ft(r)[0]:null}function Fi(){s.tick=s.bite=void 0,s.hover=!1,s.queue=[],s.buttons=[],zn(),it("title")}function vr(t){if(t==="title")m.life=1,m.fluff=0,Pi();else if(t==="farm")m.life=1,m.fluff=0,hr();else if(t==="end")Hi();else Li[t]();let{farm:e,gone:n}=q.peek();if(t==="farm"||t==="title"&&(e||Object.keys(n).length))or(Fi)}var Cn=0.4,Nt,Tr,se=null;function po(t){Uo(),Nt.resize(),Nt.reset(),Wo(t,Ye("sun")),Tr=ir(),vr(t),rr(),Ee.set(!1),Wt.set(t)}function Ar(t){if(se)return;if(typeof t==="number")he({stage:t});se={t:0,id:t,built:!1}}var xr=0,gr=0;function Ni(t,e,n){if(s.id===7&&m.fluff>0.45)return 1;let o=!1,i=0;for(let r of[...s.list].reverse()){if(r.dead)continue;if(!(r instanceof Z)){if(!r.hit(t,e))continue;let u=r instanceof ce?r:r instanceof vn?r.sheep:null;if(!u)continue;if(!o&&Math.abs(s.t-xr)>1.1){if(xr=s.t,!u.hop)u.jump(120);He(A(1.2,1.5))}break}let{o:a}=r;if(a.loose){if(r.cut(t,e,n))o=!0,i=Math.max(i,a.drag??3);continue}if(!r.touches(t,e,n*0.6))continue;if(o&&!a.wool)break;if(a.wool&&s.hard?.()){if(Math.abs(s.t-gr)>0.09){gr=s.t,Xt();for(let u=0;u<3;u++)Rt.push({x:t,y:e,vx:A(-260,260),vy:A(-300,60),t:0})}break}if(r.cut(t,e,n))i=Math.max(i,a.drag??2);break}return i}var F={x:0,y:0,down:!1,id:0,sx:0,sy:0,far:!1,at:0,touch:!1,force:0.5},Ne=[],bo=()=>F.touch?30:0,kr=(t)=>{let e=ye.getBoundingClientRect();return[(t.clientX-e.left-D.x)/D.k,(t.clientY-e.top-D.y)/D.k]},Mr=(t,e)=>s.buttons.find((n)=>t>=n.x&&t<=n.x+n.w&&e>=n.y&&e<=n.y+n.h&&n.ok()),Rn=null;async function _i(){if(Rn&&!Rn.released)return;try{Rn=await navigator.wakeLock?.request("screen")??null}catch{}}function Oi(t){if(F.down)return;t.preventDefault(),eo(),_i();try{ye.setPointerCapture(t.pointerId)}catch{}let[e,n]=kr(t);Object.assign(F,{x:e,y:n,sx:e,sy:n,down:!0,id:t.pointerId,far:!1,at:performance.now(),touch:t.pointerType==="touch"}),m.x=e,m.y=n-bo(),m.seen=!0,Ne=[]}function Di(t){if(F.down&&t.pointerId!==F.id)return;F.touch=t.pointerType==="touch";let e=t.getCoalescedEvents?.()??[];for(let n of e.length?e:[t]){let[o,i]=kr(n);if(m.moved+=Math.hypot(o-F.x,i-F.y),F.x=o,F.y=i,F.down||s.hover)Ne.push([o,i-bo()])}if(F.force=t.pointerType==="pen"?t.pressure:0.5,m.seen=!0,F.down&&Math.hypot(F.x-F.sx,F.y-F.sy)>8)F.far=!0}function yr(t){if(!F.down||t.pointerId!==F.id)return;if(F.down=!1,t.type==="pointerup"&&!F.far&&!se)Mr(F.x,F.y)?.act()}function Ii(){let t=F.y-bo(),e=s.hover&&m.seen&&(!F.touch||F.down),n=!se&&s.mode!=="clear"&&(e||F.down&&(F.far||performance.now()-F.at>160&&!Mr(F.x,F.y)));m.held=F.down&&F.far;let[o,i]=[m.x,m.y],r=0,a=0;if(!n)Ne=[],m.x=F.x,m.y=t;else{let u=s.blade??13+12*F.force,p=s.blade?Math.max(7,u*0.3):7,c=(s.swift??2000)*s.real,d=0;for(let v=Ne.length-1;v>0;v--)if(d+=Math.hypot(Ne[v][0]-Ne[v-1][0],Ne[v][1]-Ne[v-1][1]),d>(s.swift?900:90)){Ne.splice(0,v);break}do{let[v,x]=Ne[0]??[F.x,t],w=Math.hypot(v-m.x,x-m.y),P=Math.min(p,w);if(w>0.01)m.x+=(v-m.x)/w*P,m.y+=(x-m.y)/w*P;if(s.bite)a+=s.bite(m.x,m.y,u);let K=s.bite?0:Ni(m.x,m.y,u);if(r=Math.max(r,K),c-=Math.max(P,3)*(1+K),w<=p&&!Ne.shift())break}while(c>0);if(r&&!Le)navigator.vibrate?.(8)}if(m.on=n,s.real>0)m.vx+=((m.x-o)/s.real-m.vx)*0.5,m.vy+=((m.y-i)/s.real-m.vy)*0.5;if(s.bite){let u=Math.hypot(m.vx,m.vy)>30;to(n&&(u||a>0),Math.min(1,a/60),Math.min(1,((s.blade??27)-27)/113))}else to(n,r>0?0.35:0,0)}function Bi(t){let e=s.fence.filter((n)=>n.dead).length>=2;for(let n of s.list){if(!(n instanceof ce))continue;n.tick(t);let{o,at:i}=n;if(o.tx!==void 0){let r=o.tx-i.x;if(Math.abs(r)>780*t)i.x+=Math.sign(r)*780*t;else if(o.tx<0)n.dead=!0;else i.x=o.tx,o.tx=void 0,o.walk=!1}else if(o.landY&&!n.landed){if(n.fall+=700*t,i.y+=n.fall*t,i.y>=o.landY)i.y=o.landY,n.landed=!0,o.air=!1,n.jump(240),o.onland?.()}else if(o.roam!==void 0)i.x=f+80-(s.t*26+(1-o.roam)*(f+160))%(f+160);else if(e&&!o.stay&&s.mode==="play"&&s.id!=="title"){if(o.walk=!0,i.x-=95*t,i.x<-190)i.x=f+190}else if(s.mode==="clear")o.walk=!1}}function qi(t){if(s.t+=t,typeof s.id==="number"&&s.mode!=="clear")Oo(t);if(s.night<1&&Ye("sun")&&s.id!=="farm")s.night=Math.min(1,s.night+t);let e=s.queue.filter((r)=>r.at<=s.t);s.queue=s.queue.filter((r)=>r.at>s.t);for(let r of e)r.fn();if(Ii(),s.tick?.(t),s.time!==null&&s.mode==="play"&&!se&&s.clock&&!s.clock.dead){let r=Math.ceil(s.time);if(s.time-=t,s.time<=(s.limit>0?0:-0.9))s.time=0,s.clock.paint(),br();else if(s.time>0&&Math.ceil(s.time)!==r)s.clock.paint(),Qo()}if(Bi(t),s.list.some((r)=>r.dead))s.list=s.list.filter((r)=>!r.dead);let n=s.itch?.(),o=s.itchAt??n?.mid;if(o&&s.t-s.itched>2.2){s.itched=s.t;for(let r=0;r<4;r++)we(o[0]+A(-16,16),o[1]+A(-16,16),n?n.hue:[255,178,124],0.8)}for(let r of Ze){let{home:a,sprite:u}=r;if(a){a.t+=s.real*2.1;let p=Math.min(1,a.t),c=p*p*(3-2*p);u.x=a.x0+(a.x-a.x0)*c+Math.sin(c*3.14)*a.bend,u.y=a.y0+(a.y-a.y0)*c-Math.sin(c*3.14)*40,u.w=a.w*(1-0.85*c),u.h=a.h*(1-0.85*c),u.rot=c*r.va*1.5;continue}r.vy+=900*t,r.sprite.x+=r.vx*t,r.sprite.y+=r.vy*t,r.sprite.rot+=r.va*t}Sn(Ze,(r)=>r.home?r.home.t>=1:r.sprite.y-r.sprite.h/2>T+40);for(let r of ot)r.t+=s.real;Sn(ot,(r)=>r.t>0.9);for(let r of St)r.t+=t;Sn(St,(r)=>r.t>1.5);for(let r of Rt)r.t+=t,r.vy+=900*t,r.x+=r.vx*t,r.y+=r.vy*t;Sn(Rt,(r)=>r.t>0.35),s.kick*=Math.exp(-s.real*13),m.pulse*=Math.exp(-s.real*7);let i=se?[]:s.buttons.filter((r)=>r.ok());if(i.length!==ho.length||i.some((r,a)=>r!==ho[a]))ho=i,dn.set(i.map($i))}var ho=[],mo=new WeakMap;function $i(t){let e=mo.get(t);if(!e)mo.set(t,e={label:t.label,run:()=>Ui(t)});return e}function Ui(t){if(se||!t.ok())return;eo(),t.act()}function Sn(t,e){for(let n=t.length-1;n>=0;n--)if(e(t[n]))t.splice(n,1)}var wr=[[2,2,1],[-14,14,1],[16,12,1],[4,26,1],[26,30,1],[12,46,1],[34,50,1],[24,64,1],[40,68,1]];function Wi(){let t=Se();E.setTransform(1,0,0,1,0,0),E.clearRect(0,0,ye.width,ye.height),E.setTransform(t*D.k,0,0,t*D.k,D.x*t,D.y*t);for(let e of St){let n=Math.min(1,e.t*9)*e.big;E.save(),E.globalAlpha=e.t>1.2?Math.max(0,(1.5-e.t)/0.3):1,E.translate(e.x,e.y-8),E.scale(n,n),E.fillStyle=ee,X(E,0,0,50,30),E.beginPath(),E.moveTo(-4,24),E.lineTo(18,22),E.lineTo(14,46),E.fill(),E.fillStyle=Ce,E.font=`27px ${be}`,E.textAlign="center",E.textBaseline="middle",E.fillText("メェ",0,1),E.restore()}E.textAlign="center",E.textBaseline="middle",E.lineJoin="round";for(let e of ot){let n=Math.min(1,e.t*12);E.globalAlpha=Math.min(1,(0.9-e.t)/0.25),E.font=`${24*e.big*(1.35-0.35*n)}px ${be}`,E.lineWidth=7,E.strokeStyle=Ce,E.strokeText(e.text,e.x,e.y-e.t*60),E.fillStyle="#ffd84f",E.fillText(e.text,e.x,e.y-e.t*60)}E.globalAlpha=1,E.strokeStyle="#fff3a8",E.lineWidth=3;for(let e of Rt)E.beginPath(),E.moveTo(e.x,e.y),E.lineTo(e.x-e.vx*0.04,e.y-e.vy*0.04),E.stroke();if(Et.peek()){let e=s.buttons.find((n)=>mo.get(n)===Et.peek()&&n.ok());if(e)E.strokeStyle=ee,E.lineWidth=5,E.beginPath(),E.roundRect(e.x-7,e.y-7,e.w+14,e.h+14,18),E.stroke()}if(m.seen&&m.life>0){let e=m.on&&!Le?1.3:0,n=s.blade??17,o=(0.4+0.6*m.life)*Math.min(n/17,2.1)*(1+0.35*m.pulse),i=m.fluff;if(E.save(),E.translate(m.x+A(-e,e),m.y+A(-e,e)),E.scale(o,o),Ct(E,void 0,void 0,Math.max(17,n/o)),i>0)Ue(E,"#e2c9a4",wr.map(([r,a])=>[r+2,a+3,19*i])),Ue(E,"#fff5e2",wr.map(([r,a])=>[r,a-1,18*i]));E.restore()}}function Vi(t){let e=[Tr];for(let r of s.list){if(r.dead)continue;if("draw"in r&&r.draw)e.push(...r.draw());else e.push(r.sprite())}for(let r of Ze)e.push(r.sprite);let n=se?sr(1-Math.abs(se.t-Cn)/Cn):[];Nt.draw(e,n,t),Wi();let o=ye.parentElement,i=Le||s.kick<0.02?0:s.kick;o.style.transform=i?`translate(${A(-0.6,0.6)*i}%, ${A(-0.6,0.6)*i}%) scale(${1+0.022*i})`:""}var zi="さいしょから？はいやめる実績解除見習流作業化煩悩増築千ノリ値切上手空も自腹/刃機械毛なみライン全部済毎秒刈ったいちばん速+.ひつじの毛刈りはじめる年です次回はGAMEOVERもう一回あと匹このヒツジは刈れませんメェうらそれ以外個分秒0123456789";function Er(t,e,n){let o=null;try{o=Xo(e)}catch(x){console.warn(x);let w=e.cloneNode();e.replaceWith(w),e=w}$o(t,o!==null),Nt=o??Vo(e);let i=Do();ht.go=Ar,ht.spin=()=>{for(let x of[t,e])x.animate([{rotate:"0turn"},{rotate:"1turn"}],{duration:1400,easing:"ease-in-out"})};let r=new AbortController,{signal:a}=r;t.addEventListener("pointerdown",Oi,{signal:a}),t.addEventListener("pointermove",Di,{signal:a}),t.addEventListener("pointerup",yr,{signal:a}),t.addEventListener("pointercancel",yr,{signal:a}),t.addEventListener("contextmenu",(x)=>x.preventDefault(),{signal:a});let u=0,p=0,c=(x)=>{let w=Math.min(Math.max(x-p,0)/1000,0.05);if(p=x,se){if(se.t+=w,!se.built&&se.t>=Cn)se.built=!0,po(se.id);if(se.t>=Cn*2)se=null}s.real=w;let P=s.stop>0?0.03:1;s.stop=Math.max(0,s.stop-w);for(let K=0;K<zt.turbo;K++)qi(w*P);Vi(w*P),u=requestAnimationFrame(c)},d=new ResizeObserver(()=>{if(s.dirty||s.mode!=="play"||se)Gn(),Nt.resize();else po(s.id)}),v=document.fonts.load('40px "Dela Gothic One"',zi).catch(()=>[]);return Promise.race([v,new Promise((x)=>setTimeout(x,3000))]).then(()=>{if(a.aborted)return;po("title"),d.observe(t),u=requestAnimationFrame(c),n()}),()=>{r.abort(),cancelAnimationFrame(u),d.disconnect(),i(),Nt.stop(),Yo(),Rn?.release()}}var Sr={get scene(){return s},get save(){return q.peek()},blade:m,tuning:zt,go:Ar,toScreen:(t,e)=>[t*D.k+D.x,e*D.k+D.y]};var Gi=$t`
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
`;function Rr(){let t=Q(!1);Me(()=>{let{gone:i}=q();document.title=[...Zt].filter((r,a)=>!i[`t${a}`]).join("")||"メェ"});let e,n,o;return Bt(()=>{if(n&&e)o=Er(n,e,()=>t.set(!0));Object.assign(window,{hitsuji:Sr})}),lt(()=>o?.()),k(Vt,{children:[k("div",{class:Gi,children:[k("canvas",{ref:(i)=>e=i,"aria-hidden":"true"},void 0,!1,void 0,this),k("canvas",{ref:(i)=>n=i,role:"img","aria-label":"ヒツジの毛を刈るゲーム"},void 0,!1,void 0,this),k(qt,{each:()=>dn(),children:(i)=>k("button",{type:"button",onClick:i.run,onFocus:()=>Et.set(i),onBlur:()=>Et.set(null),children:i.label},void 0,!1,void 0,this)},void 0,!1,void 0,this),k(me,{when:()=>!t(),children:k("p",{children:"メェ…"},void 0,!1,void 0,this)},void 0,!1,void 0,this)]},void 0,!0,void 0,this),k(qo,{},void 0,!1,void 0,this)]},void 0,!0,void 0,this)}var Cr=document.getElementById("app");if(Cr)$n(()=>k(Rr,{},void 0,!1,void 0,this),Cr);export{C,Nn,j,vt,Qe,Gt};
