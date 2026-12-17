(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const n of r)if(n.type==="childList")for(const a of n.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function s(r){const n={};return r.integrity&&(n.integrity=r.integrity),r.referrerPolicy&&(n.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?n.credentials="include":r.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function i(r){if(r.ep)return;r.ep=!0;const n=s(r);fetch(r.href,n)}})();/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const B=globalThis,oe=B.ShadowRoot&&(B.ShadyCSS===void 0||B.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,le=Symbol(),fe=new WeakMap;let Ee=class{constructor(e,s,i){if(this._$cssResult$=!0,i!==le)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=s}get styleSheet(){let e=this.o;const s=this.t;if(oe&&e===void 0){const i=s!==void 0&&s.length===1;i&&(e=fe.get(s)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&fe.set(s,e))}return e}toString(){return this.cssText}};const Ue=t=>new Ee(typeof t=="string"?t:t+"",void 0,le),v=(t,...e)=>{const s=t.length===1?t[0]:e.reduce((i,r,n)=>i+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+t[n+1],t[0]);return new Ee(s,t,le)},Ie=(t,e)=>{if(oe)t.adoptedStyleSheets=e.map(s=>s instanceof CSSStyleSheet?s:s.styleSheet);else for(const s of e){const i=document.createElement("style"),r=B.litNonce;r!==void 0&&i.setAttribute("nonce",r),i.textContent=s.cssText,t.appendChild(i)}},ge=oe?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let s="";for(const i of e.cssRules)s+=i.cssText;return Ue(s)})(t):t;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:qe,defineProperty:Le,getOwnPropertyDescriptor:je,getOwnPropertyNames:Ne,getOwnPropertySymbols:He,getPrototypeOf:Fe}=Object,K=globalThis,ve=K.trustedTypes,ze=ve?ve.emptyScript:"",Be=K.reactiveElementPolyfillSupport,U=(t,e)=>t,W={toAttribute(t,e){switch(e){case Boolean:t=t?ze:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let s=t;switch(e){case Boolean:s=t!==null;break;case Number:s=t===null?null:Number(t);break;case Object:case Array:try{s=JSON.parse(t)}catch{s=null}}return s}},de=(t,e)=>!qe(t,e),me={attribute:!0,type:String,converter:W,reflect:!1,useDefault:!1,hasChanged:de};Symbol.metadata??=Symbol("metadata"),K.litPropertyMetadata??=new WeakMap;let C=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,s=me){if(s.state&&(s.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((s=Object.create(s)).wrapped=!0),this.elementProperties.set(e,s),!s.noAccessor){const i=Symbol(),r=this.getPropertyDescriptor(e,i,s);r!==void 0&&Le(this.prototype,e,r)}}static getPropertyDescriptor(e,s,i){const{get:r,set:n}=je(this.prototype,e)??{get(){return this[s]},set(a){this[s]=a}};return{get:r,set(a){const d=r?.call(this);n?.call(this,a),this.requestUpdate(e,d,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??me}static _$Ei(){if(this.hasOwnProperty(U("elementProperties")))return;const e=Fe(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(U("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(U("properties"))){const s=this.properties,i=[...Ne(s),...He(s)];for(const r of i)this.createProperty(r,s[r])}const e=this[Symbol.metadata];if(e!==null){const s=litPropertyMetadata.get(e);if(s!==void 0)for(const[i,r]of s)this.elementProperties.set(i,r)}this._$Eh=new Map;for(const[s,i]of this.elementProperties){const r=this._$Eu(s,i);r!==void 0&&this._$Eh.set(r,s)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const s=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const r of i)s.unshift(ge(r))}else e!==void 0&&s.push(ge(e));return s}static _$Eu(e,s){const i=s.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,s=this.constructor.elementProperties;for(const i of s.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ie(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,s,i){this._$AK(e,i)}_$ET(e,s){const i=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,i);if(r!==void 0&&i.reflect===!0){const n=(i.converter?.toAttribute!==void 0?i.converter:W).toAttribute(s,i.type);this._$Em=e,n==null?this.removeAttribute(r):this.setAttribute(r,n),this._$Em=null}}_$AK(e,s){const i=this.constructor,r=i._$Eh.get(e);if(r!==void 0&&this._$Em!==r){const n=i.getPropertyOptions(r),a=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:W;this._$Em=r;const d=a.fromAttribute(s,n.type);this[r]=d??this._$Ej?.get(r)??d,this._$Em=null}}requestUpdate(e,s,i,r=!1,n){if(e!==void 0){const a=this.constructor;if(r===!1&&(n=this[e]),i??=a.getPropertyOptions(e),!((i.hasChanged??de)(n,s)||i.useDefault&&i.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,i))))return;this.C(e,s,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,s,{useDefault:i,reflect:r,wrapped:n},a){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??s??this[e]),n!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(s=void 0),this._$AL.set(e,s)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(s){Promise.reject(s)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[r,n]of this._$Ep)this[r]=n;this._$Ep=void 0}const i=this.constructor.elementProperties;if(i.size>0)for(const[r,n]of i){const{wrapped:a}=n,d=this[r];a!==!0||this._$AL.has(r)||d===void 0||this.C(r,void 0,n,d)}}let e=!1;const s=this._$AL;try{e=this.shouldUpdate(s),e?(this.willUpdate(s),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(s)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(s)}willUpdate(e){}_$AE(e){this._$EO?.forEach(s=>s.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(s=>this._$ET(s,this[s])),this._$EM()}updated(e){}firstUpdated(e){}};C.elementStyles=[],C.shadowRootOptions={mode:"open"},C[U("elementProperties")]=new Map,C[U("finalized")]=new Map,Be?.({ReactiveElement:C}),(K.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const pe=globalThis,be=t=>t,Q=pe.trustedTypes,$e=Q?Q.createPolicy("lit-html",{createHTML:t=>t}):void 0,Se="$lit$",_=`lit$${Math.random().toFixed(9).slice(2)}$`,Oe="?"+_,We=`<${Oe}>`,S=document,I=()=>S.createComment(""),q=t=>t===null||typeof t!="object"&&typeof t!="function",ce=Array.isArray,Qe=t=>ce(t)||typeof t?.[Symbol.iterator]=="function",ee=`[ 	
\f\r]`,M=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ye=/-->/g,xe=/>/g,A=RegExp(`>|${ee}(?:([^\\s"'>=/]+)(${ee}*=${ee}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),we=/'/g,_e=/"/g,Pe=/^(?:script|style|textarea|title)$/i,Ve=t=>(e,...s)=>({_$litType$:t,strings:e,values:s}),o=Ve(1),R=Symbol.for("lit-noChange"),g=Symbol.for("lit-nothing"),Ae=new WeakMap,E=S.createTreeWalker(S,129);function ke(t,e){if(!ce(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return $e!==void 0?$e.createHTML(e):e}const Je=(t,e)=>{const s=t.length-1,i=[];let r,n=e===2?"<svg>":e===3?"<math>":"",a=M;for(let d=0;d<s;d++){const p=t[d];let h,u,c=-1,y=0;for(;y<p.length&&(a.lastIndex=y,u=a.exec(p),u!==null);)y=a.lastIndex,a===M?u[1]==="!--"?a=ye:u[1]!==void 0?a=xe:u[2]!==void 0?(Pe.test(u[2])&&(r=RegExp("</"+u[2],"g")),a=A):u[3]!==void 0&&(a=A):a===A?u[0]===">"?(a=r??M,c=-1):u[1]===void 0?c=-2:(c=a.lastIndex-u[2].length,h=u[1],a=u[3]===void 0?A:u[3]==='"'?_e:we):a===_e||a===we?a=A:a===ye||a===xe?a=M:(a=A,r=void 0);const x=a===A&&t[d+1].startsWith("/>")?" ":"";n+=a===M?p+We:c>=0?(i.push(h),p.slice(0,c)+Se+p.slice(c)+_+x):p+_+(c===-2?d:x)}return[ke(t,n+(t[s]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]};class L{constructor({strings:e,_$litType$:s},i){let r;this.parts=[];let n=0,a=0;const d=e.length-1,p=this.parts,[h,u]=Je(e,s);if(this.el=L.createElement(h,i),E.currentNode=this.el.content,s===2||s===3){const c=this.el.content.firstChild;c.replaceWith(...c.childNodes)}for(;(r=E.nextNode())!==null&&p.length<d;){if(r.nodeType===1){if(r.hasAttributes())for(const c of r.getAttributeNames())if(c.endsWith(Se)){const y=u[a++],x=r.getAttribute(c).split(_),z=/([.?@])?(.*)/.exec(y);p.push({type:1,index:n,name:z[2],strings:x,ctor:z[1]==="."?Ze:z[1]==="?"?Ge:z[1]==="@"?Ke:Y}),r.removeAttribute(c)}else c.startsWith(_)&&(p.push({type:6,index:n}),r.removeAttribute(c));if(Pe.test(r.tagName)){const c=r.textContent.split(_),y=c.length-1;if(y>0){r.textContent=Q?Q.emptyScript:"";for(let x=0;x<y;x++)r.append(c[x],I()),E.nextNode(),p.push({type:2,index:++n});r.append(c[y],I())}}}else if(r.nodeType===8)if(r.data===Oe)p.push({type:2,index:n});else{let c=-1;for(;(c=r.data.indexOf(_,c+1))!==-1;)p.push({type:7,index:n}),c+=_.length-1}n++}}static createElement(e,s){const i=S.createElement("template");return i.innerHTML=e,i}}function D(t,e,s=t,i){if(e===R)return e;let r=i!==void 0?s._$Co?.[i]:s._$Cl;const n=q(e)?void 0:e._$litDirective$;return r?.constructor!==n&&(r?._$AO?.(!1),n===void 0?r=void 0:(r=new n(t),r._$AT(t,s,i)),i!==void 0?(s._$Co??=[])[i]=r:s._$Cl=r),r!==void 0&&(e=D(t,r._$AS(t,e.values),r,i)),e}class Xe{constructor(e,s){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=s}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:s},parts:i}=this._$AD,r=(e?.creationScope??S).importNode(s,!0);E.currentNode=r;let n=E.nextNode(),a=0,d=0,p=i[0];for(;p!==void 0;){if(a===p.index){let h;p.type===2?h=new N(n,n.nextSibling,this,e):p.type===1?h=new p.ctor(n,p.name,p.strings,this,e):p.type===6&&(h=new Ye(n,this,e)),this._$AV.push(h),p=i[++d]}a!==p?.index&&(n=E.nextNode(),a++)}return E.currentNode=S,r}p(e){let s=0;for(const i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,s),s+=i.strings.length-2):i._$AI(e[s])),s++}}class N{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,s,i,r){this.type=2,this._$AH=g,this._$AN=void 0,this._$AA=e,this._$AB=s,this._$AM=i,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const s=this._$AM;return s!==void 0&&e?.nodeType===11&&(e=s.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,s=this){e=D(this,e,s),q(e)?e===g||e==null||e===""?(this._$AH!==g&&this._$AR(),this._$AH=g):e!==this._$AH&&e!==R&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Qe(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==g&&q(this._$AH)?this._$AA.nextSibling.data=e:this.T(S.createTextNode(e)),this._$AH=e}$(e){const{values:s,_$litType$:i}=e,r=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=L.createElement(ke(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===r)this._$AH.p(s);else{const n=new Xe(r,this),a=n.u(this.options);n.p(s),this.T(a),this._$AH=n}}_$AC(e){let s=Ae.get(e.strings);return s===void 0&&Ae.set(e.strings,s=new L(e)),s}k(e){ce(this._$AH)||(this._$AH=[],this._$AR());const s=this._$AH;let i,r=0;for(const n of e)r===s.length?s.push(i=new N(this.O(I()),this.O(I()),this,this.options)):i=s[r],i._$AI(n),r++;r<s.length&&(this._$AR(i&&i._$AB.nextSibling,r),s.length=r)}_$AR(e=this._$AA.nextSibling,s){for(this._$AP?.(!1,!0,s);e!==this._$AB;){const i=be(e).nextSibling;be(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}}class Y{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,s,i,r,n){this.type=1,this._$AH=g,this._$AN=void 0,this.element=e,this.name=s,this._$AM=r,this.options=n,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=g}_$AI(e,s=this,i,r){const n=this.strings;let a=!1;if(n===void 0)e=D(this,e,s,0),a=!q(e)||e!==this._$AH&&e!==R,a&&(this._$AH=e);else{const d=e;let p,h;for(e=n[0],p=0;p<n.length-1;p++)h=D(this,d[i+p],s,p),h===R&&(h=this._$AH[p]),a||=!q(h)||h!==this._$AH[p],h===g?e=g:e!==g&&(e+=(h??"")+n[p+1]),this._$AH[p]=h}a&&!r&&this.j(e)}j(e){e===g?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class Ze extends Y{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===g?void 0:e}}class Ge extends Y{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==g)}}class Ke extends Y{constructor(e,s,i,r,n){super(e,s,i,r,n),this.type=5}_$AI(e,s=this){if((e=D(this,e,s,0)??g)===R)return;const i=this._$AH,r=e===g&&i!==g||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,n=e!==g&&(i===g||r);r&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class Ye{constructor(e,s,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=s,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){D(this,e)}}const et=pe.litHtmlPolyfillSupport;et?.(L,N),(pe.litHtmlVersions??=[]).push("3.3.3");const tt=(t,e,s)=>{const i=s?.renderBefore??e;let r=i._$litPart$;if(r===void 0){const n=s?.renderBefore??null;i._$litPart$=r=new N(e.insertBefore(I(),n),n,void 0,s??{})}return r._$AI(t),r};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const he=globalThis;class f extends C{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const s=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=tt(s,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return R}}f._$litElement$=!0,f.finalized=!0,he.litElementHydrateSupport?.({LitElement:f});const st=he.litElementPolyfillSupport;st?.({LitElement:f});(he.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const $=t=>(e,s)=>{s!==void 0?s.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const it={attribute:!0,type:String,converter:W,reflect:!1,hasChanged:de},rt=(t=it,e,s)=>{const{kind:i,metadata:r}=s;let n=globalThis.litPropertyMetadata.get(r);if(n===void 0&&globalThis.litPropertyMetadata.set(r,n=new Map),i==="setter"&&((t=Object.create(t)).wrapped=!0),n.set(s.name,t),i==="accessor"){const{name:a}=s;return{set(d){const p=e.get.call(this);e.set.call(this,d),this.requestUpdate(a,p,t,!0,d)},init(d){return d!==void 0&&this.C(a,void 0,t,d),d}}}if(i==="setter"){const{name:a}=s;return function(d){const p=this[a];e.call(this,d),this.requestUpdate(a,p,t,!0,d)}}throw Error("Unsupported decorator location: "+i)};function T(t){return(e,s)=>typeof s=="object"?rt(t,e,s):((i,r,n)=>{const a=r.hasOwnProperty(n);return r.constructor.createProperty(n,i),a?Object.getOwnPropertyDescriptor(r,n):void 0})(t,e,s)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function m(t){return T({...t,state:!0,attribute:!1})}const nt=v`
  :host { box-sizing: border-box; }
  *, *::before, *::after { box-sizing: inherit; }
`;var at=Object.defineProperty,ot=Object.getOwnPropertyDescriptor,Ce=(t,e,s,i)=>{for(var r=i>1?void 0:i?ot(e,s):e,n=t.length-1,a;n>=0;n--)(a=t[n])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&at(e,s,r),r};let V=class extends f{constructor(){super(...arguments),this.tab="queue"}_select(t){this.tab=t}render(){return o`
      <div class="shell">
        <top-bar></top-bar>
        <segmented-nav .value=${this.tab} @select=${t=>this._select(t.detail)}></segmented-nav>
        <main class="content">
          ${this.tab==="queue"?o`<queue-panel></queue-panel>`:""}
          ${this.tab==="runner"?o`<runner-panel></runner-panel>`:""}
          ${this.tab==="history"?o`<history-panel></history-panel>`:""}
          ${this.tab==="models"?o`<models-panel></models-panel>`:""}
          ${this.tab==="settings"?o`<settings-panel></settings-panel>`:""}
        </main>
        <modal-dialog></modal-dialog>
        <toast-notif></toast-notif>
      </div>
    `}};V.styles=[nt,v`
    :host { display:block; height:100vh; }
    .shell { display:flex; flex-direction:column; height:100%; }
    .content { flex:1; overflow:auto; }
    header, nav { padding:12px 16px; }
  `];Ce([m()],V.prototype,"tab",2);V=Ce([$("app-shell")],V);var lt=Object.getOwnPropertyDescriptor,dt=(t,e,s,i)=>{for(var r=i>1?void 0:i?lt(e,s):e,n=t.length-1,a;n>=0;n--)(a=t[n])&&(r=a(r)||r);return r};let te=class extends f{toggleTheme(){const t=document.documentElement,s=(t.getAttribute("data-theme")||"light")==="dark"?"light":"dark";t.setAttribute("data-theme",s);try{localStorage.setItem("theme",s)}catch{}}render(){return o`<header><div class="title">Handoff Runner</div><button @click=${this.toggleTheme}>Toggle Theme</button></header>`}};te.styles=v`
    :host { display:block; }
    header { display:flex; align-items:center; justify-content:space-between; gap:12px; padding:8px 16px; border-bottom:1px solid var(--border); }
    .title { font-weight:600; }
    button { background:transparent; border:1px solid var(--border); padding:4px 8px; border-radius:6px; cursor:pointer; }
  `;te=dt([$("top-bar")],te);var pt=Object.defineProperty,ct=Object.getOwnPropertyDescriptor,ue=(t,e,s,i)=>{for(var r=i>1?void 0:i?ct(e,s):e,n=t.length-1,a;n>=0;n--)(a=t[n])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&pt(e,s,r),r};let j=class extends f{constructor(){super(...arguments),this.value="queue",this.active="queue",this.tabs=["queue","runner","history","models","settings"]}_select(t){this.active=t,this.value=t,this.dispatchEvent(new CustomEvent("select",{detail:t,bubbles:!0,composed:!0}))}updated(t){t.has("value")&&this.tabs.includes(this.value)&&(this.active=this.value)}render(){return o`
      <nav aria-label="Main">
        ${this.tabs.map(t=>o`<button class=${this.active===t?"active":""} @click=${()=>this._select(t)}>${t}</button>`)}
      </nav>
    `}};j.styles=v`
    :host { display:block; }
    nav { display:flex; gap:8px; }
    button { padding:6px 12px; border:1px solid var(--border); background:var(--bg); color:var(--fg); border-radius:6px; cursor:pointer; }
    button.active { background:var(--accent); color:white; border-color:var(--accent); }
  `;ue([T({type:String})],j.prototype,"value",2);ue([m()],j.prototype,"active",2);j=ue([$("segmented-nav")],j);const b={async reorderQueue(t){const e=await fetch("/api/queue/order",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({order:t})});if(!e.ok)throw new Error("reorder failed");return e.json()},async setFileEnabled(t,e){const s=await fetch("/api/queue/toggle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({filename:t,enabled:e})});if(!s.ok)throw new Error("toggle failed");return s.json()},async deleteFile(t){const e=await fetch(`/api/files/${encodeURIComponent(t)}`,{method:"DELETE"});if(!e.ok)throw new Error("delete failed");return e.json()},async runFile(t,e){const s=await fetch("/api/run/start",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({names:[t],step_parser:e?.stepParser})});if(!s.ok)throw new Error("run failed");return s.json()},async getSettings(){const[t,e]=await Promise.all([fetch("/api/settings/schema"),fetch("/api/settings")]);if(!t.ok)throw new Error("schema fetch failed");if(!e.ok)throw new Error("settings fetch failed");const s=await t.json(),i=await e.json();return{schema:s.schema,settings:i.settings}},async saveSettings(t){const e=await fetch("/api/settings",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});if(!e.ok)throw new Error("settings save failed");return e.json()},async getState(){const t=await fetch("/api/state");if(!t.ok)throw new Error("state fetch failed");return t.json()},async getQueue(){return{items:((await b.getState()).files||[]).map(s=>({filename:s.filename,title:s.title||s.filename,enabled:!!s.enabled,position:s.position??0,lastRun:s.last_run?{run_id:s.last_run.run_id,status:s.last_run.status,note:s.last_run.note,finished_at:s.last_run.finished_at}:void 0,changedSinceRun:!!s.changed_since_run,githubReadonly:!!s.github_readonly,stepsMode:!!s.steps_mode,stepParser:s.step_parser||"auto",runnerId:s.runner_id}))}},async getFileSteps(t){const e=await fetch(`/api/files/${encodeURIComponent(t)}/steps`);if(!e.ok)throw new Error("steps fetch failed");return((await e.json()).tasks||[]).map(i=>({index:i.index,title:i.title,key:i.key,kind:i.kind,completed:!!i.completed,start_line:i.start_line,end_line:i.end_line,section:i.section,excerpt:i.excerpt}))},async getRunner(){const e=(await b.getState()).runner;return e?{runs:[{id:String(e.id||0),name:e.name||"Running",status:e.state||"idle"}]}:{runs:[]}},async getHistory(){const t=await fetch("/api/history?limit=100");if(!t.ok)throw new Error("history fetch failed");return{history:((await t.json()).runs||[]).map(s=>({id:String(s.id),name:s.name||"",createdAt:s.started_at||"",status:s.state||""}))}},async getModels(){const t=await fetch("/api/models");if(!t.ok)throw new Error("models fetch failed");return{models:((await t.json()).models||[]).map(s=>({id:s.path||"",name:s.name||"",provider:"local",enabled:!!s.enabled}))}}},l={filesByRunner:new Map,activeRunnerId:"default",loading:!1,error:null,privateListeners:[],subscribe(t){return this.privateListeners.push(t),()=>{this.privateListeners=this.privateListeners.filter(e=>e!==t)}},setLoading(t){this.loading=t,this.privateListeners.forEach(e=>e())},setError(t){this.error=t,this.privateListeners.forEach(e=>e())},setFiles(t,e="default"){this.filesByRunner.set(e,t),this.privateListeners.forEach(s=>s())},getFiles(t){return this.filesByRunner.get(t??this.activeRunnerId)??[]},setActiveRunner(t){this.activeRunnerId=t,this.privateListeners.forEach(e=>e())}},ht=[{filename:"demo-handoff.md",title:"Demo Handoff – Task Breakdown",enabled:!0,position:0,runnerId:"default",steps:[{index:0,title:"Implement feature X",key:"step-0",kind:"task",completed:!1,start_line:1,end_line:200,section:"General",excerpt:"This is the main task for feature X implementation"}],subSteps:[{title:"Design API contract",start_line:10,end_line:30,kind:"substep"},{title:"Create data models",start_line:31,end_line:60,kind:"substep"},{title:"Write unit tests",start_line:61,end_line:90,kind:"substep"},{title:"Implement service layer",start_line:91,end_line:120,kind:"substep"},{title:"Add validation",start_line:121,end_line:140,kind:"substep"},{title:"Integration tests",start_line:141,end_line:160,kind:"substep"},{title:"Update docs",start_line:161,end_line:180,kind:"substep"},{title:"Code review prep",start_line:181,end_line:200,kind:"substep"}]}];var ut=Object.defineProperty,ft=Object.getOwnPropertyDescriptor,k=(t,e,s,i)=>{for(var r=i>1?void 0:i?ft(e,s):e,n=t.length-1,a;n>=0;n--)(a=t[n])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&ut(e,s,r),r};let w=class extends f{constructor(){super(...arguments),this.loading=!0,this.runActive=!1,this.filter="",this.dragOver=!1,this.runners=["default","runner-1"],this.runnerMenuOpen=!1}connectedCallback(){super.connectedCallback(),this.unsubscribe=l.subscribe(()=>this.requestUpdate()),this.pollRunState(),this.pollId=window.setInterval(()=>this.pollRunState(),2e3)}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribe?.(),this.pollId&&window.clearInterval(this.pollId)}async pollRunState(){try{const e=(await b.getRunner()).runs.some(s=>s.status==="running");e!==this.runActive&&(this.runActive=e,this.requestUpdate())}catch{}}async firstUpdated(){l.setLoading(!0),l.setError(null);try{const{items:t}=await b.getQueue(),e=t,s=await Promise.all(e.map(async r=>{try{const n=await b.getFileSteps(r.filename);return{...r,steps:n,stepsError:null}}catch{return{...r,steps:[],stepsError:"Failed to load steps"}}}));l.setFiles(s,"default");const i=await b.getRunner();this.runActive=i.runs.some(r=>r.status==="running"),this.requestUpdate()}catch{const e=ht.map(s=>({...s,steps:[...s.steps||[],...s.subSteps?s.subSteps.map((i,r)=>({index:r+1,title:i.title,key:`sub-${r}`,kind:i.kind,completed:!1,start_line:i.start_line,end_line:i.end_line,section:"Demo Sub-steps",excerpt:""})):[]],stepsError:null}));l.setFiles(e,"default"),l.setFiles(e.map(s=>({...s,runnerId:"runner-1"})),"runner-1"),this.toast("Using demo data")}finally{l.setLoading(!1),this.loading=!1}}async handleMove(t){const{dir:e,filename:s}=t.detail,i=[...l.getFiles()],r=i.findIndex(a=>a.filename===s);if(r===-1)return;const n=e==="up"?r-1:r+1;n<0||n>=i.length||([i[r],i[n]]=[i[n],i[r]],await this.applyReorder(i))}async handleDropRow(t){const{from:e,to:s}=t.detail;if(!e||!s||e===s)return;const i=[...l.getFiles()],r=i.findIndex(p=>p.filename===e),n=i.findIndex(p=>p.filename===s);if(r===-1||n===-1)return;const[a]=i.splice(r,1),d=r<n?n-1:n;i.splice(d,0,a),await this.applyReorder(i)}async applyReorder(t){const e=t.map(s=>s.filename);try{await b.reorderQueue(e),l.setFiles(t,l.activeRunnerId),this.toast("Queue reordered")}catch{l.setError("Failed to reorder queue"),this.toast("Reorder failed")}}async handleToggle(t){const{filename:e,enabled:s}=t.detail;try{await b.setFileEnabled(e,s);const i=l.getFiles().map(r=>r.filename===e?{...r,enabled:s}:r);l.setFiles(i,l.activeRunnerId),this.toast(s?"Handoff enabled":"Handoff paused")}catch{l.setError("Failed to toggle handoff"),this.toast("Toggle failed")}}async handleDelete(t){const{filename:e}=t.detail;try{await b.deleteFile(e);const s=l.getFiles().filter(i=>i.filename!==e);l.setFiles(s,l.activeRunnerId),this.toast("Handoff deleted")}catch{l.setError("Failed to delete handoff"),this.toast("Delete failed")}}async handleParserChange(t){const{filename:e,parser:s}=t.detail;try{const i=l.getFiles().map(r=>r.filename===e?{...r,stepParser:s}:r);l.setFiles(i,l.activeRunnerId),this.toast("Parser updated")}catch{this.toast("Parser update failed")}}async handleStepsUpdate(t){const{filename:e,steps:s}=t.detail,i=l.getFiles().map(r=>r.filename===e?{...r,steps:s}:r);l.setFiles(i,l.activeRunnerId),this.toast("Steps updated")}toast(t){window.dispatchEvent(new CustomEvent("toast",{detail:{message:t},bubbles:!0,composed:!0}))}async handleRun(t){const{filename:e}=t.detail;try{const i=l.getFiles().find(r=>r.filename===e);await b.runFile(e,{stepParser:i?.stepParser})}catch{}}async handleRunnerChange(t){const e=t.target;l.setActiveRunner(e.value)}addRunner(){const t=window.prompt("Runner name");if(t){if(this.runners.includes(t)){this.toast("Runner already exists");return}this.runners=[...this.runners,t],l.setActiveRunner(t),l.setFiles([],t),this.requestUpdate(),this.toast("Runner added")}}renameRunner(){const t=l.activeRunnerId;if(t==="default")return;const e=window.prompt("New runner name",t);if(!e||e===t)return;if(this.runners.includes(e)){this.toast("Runner already exists");return}const s=this.runners.indexOf(t),i=[...this.runners];i[s]=e,this.runners=i;const r=l.filesByRunner.get(t)??[];l.filesByRunner.set(e,r),l.filesByRunner.delete(t),l.setActiveRunner(e),this.requestUpdate(),this.toast("Runner renamed")}removeRunner(){const t=l.activeRunnerId;if(t==="default"||!confirm(`Remove runner "${t}"?`))return;const e=this.runners.filter(s=>s!==t);this.runners=e,l.filesByRunner.delete(t),l.setActiveRunner(e[0]||"default"),this.requestUpdate(),this.toast("Runner removed")}handleMenu(t){}onChooseFiles(){}onNewHandoff(){}onImportTasks(){}handleDrop(t){}render(){const t=l.getFiles().filter(s=>!this.filter||s.filename.toLowerCase().includes(this.filter.toLowerCase())||s.title.toLowerCase().includes(this.filter.toLowerCase())),e=t.some(s=>s.enabled);return o`
      <h2>Queue</h2>
      <div class="toolbar">
        <div style="display:flex;align-items:center;gap:6px">
          <label>Runner:
            <select @change=${this.handleRunnerChange} .value=${l.activeRunnerId}>
              ${this.runners.map(s=>o`<option value=${s}>${s}</option>`)}
            </select>
          </label>
          <button @click=${()=>this.runnerMenuOpen=!this.runnerMenuOpen} title="Runner settings" style="padding:4px 8px">⚙️</button>
          ${this.runnerMenuOpen?o`
            <div style="position:absolute;background:var(--bg);border:1px solid var(--border);border-radius:6px;padding:4px 0;box-shadow:0 4px 12px rgba(0,0,0,.15);margin-top:32px">
              <button @click=${()=>{this.runnerMenuOpen=!1,this.addRunner()}} style="display:block;width:100%;text-align:left;padding:6px 12px;background:transparent;border:none;cursor:pointer">Add runner</button>
              <button @click=${()=>{this.runnerMenuOpen=!1,this.renameRunner()}} ?disabled=${l.activeRunnerId==="default"} style="display:block;width:100%;text-align:left;padding:6px 12px;background:transparent;border:none;cursor:pointer">Rename runner</button>
              <button @click=${()=>{this.runnerMenuOpen=!1,this.removeRunner()}} ?disabled=${l.activeRunnerId==="default"} style="display:block;width:100%;text-align:left;padding:6px 12px;background:transparent;border:none;cursor:pointer">Remove runner</button>
            </div>
          `:""}
        </div>
        <div style="display:flex;gap:8px;margin-left:auto">
          <button @click=${this.onChooseFiles}>Choose files</button>
          <button @click=${this.onNewHandoff}>+ New handoff</button>
          <button @click=${this.onImportTasks}>Import tasks</button>
        </div>
      </div>
      ${!e&&t.length?o`<div class="warning">No handoff enabled — enable at least one file to run</div>`:""}
      ${l.error?o`<div class="error">Error: ${l.error}</div>`:""}
      <input class="filter" placeholder="Filter handoffs" .value=${this.filter} @input=${s=>this.filter=s.target.value} />
      <div class="tree ${this.dragOver?"dragover":""}"
        @queue-row-move=${this.handleMove}
        @queue-row-toggle=${this.handleToggle}
        @queue-row-delete=${this.handleDelete}
        @queue-row-run=${this.handleRun}
        @queue-row-menu=${this.handleMenu}
        @queue-row-parser-change=${this.handleParserChange}
        @queue-row-drop=${this.handleDropRow}
        @queue-row-steps-update=${this.handleStepsUpdate}
        @dragover=${s=>{s.preventDefault(),this.dragOver=!0}}
        @dragleave=${()=>this.dragOver=!1}
        @drop=${s=>{s.preventDefault(),this.dragOver=!1,this.handleDrop(s)}}>
        ${l.loading?o`<div>Loading…</div>`:t.length?t.map((s,i)=>o`<queue-row .file=${s} .index=${i} .total=${t.length} .isRunning=${this.runActive}></queue-row>`):o`<div class="empty">Queue empty</div>`}
      </div>
    `}};w.styles=v`
    :host { display:block; padding:16px; }
    .toolbar { display:flex; gap:8px; margin-bottom:12px; flex-wrap:wrap; align-items:center; }
    .toolbar button { padding:6px 10px; border-radius:6px; border:1px solid var(--border); background:var(--bg); cursor:pointer; }
    .toolbar select { padding:4px 6px; border-radius:4px; border:1px solid var(--border); background:var(--bg); }
    .filter { width:20%; margin:8px 0 12px; padding:6px 8px; border-radius:6px; border:1px solid var(--border); background:var(--bg); }
    .tree { font-family: ui-monospace, monospace; font-size:13px; min-height:40px; }
    .tree.dragover { outline:2px dashed var(--accent); }
    .empty { color:var(--muted); padding:12px; }
    .warning { background:var(--warn-bg, #fff3cd); border:1px solid var(--warn-border, #ffeeba); color:var(--warn-fg, #856404); padding:8px 10px; border-radius:6px; margin-bottom:10px; font-size:13px; }
    .error { color:var(--error, #c00); background:#fee; border:1px solid #fcc; padding:8px 10px; border-radius:6px; margin-bottom:10px; font-size:13px; }
  `;k([m()],w.prototype,"loading",2);k([m()],w.prototype,"runActive",2);k([m()],w.prototype,"filter",2);k([m()],w.prototype,"dragOver",2);k([m()],w.prototype,"runners",2);k([m()],w.prototype,"runnerMenuOpen",2);w=k([$("queue-panel")],w);var gt=Object.defineProperty,vt=Object.getOwnPropertyDescriptor,H=(t,e,s,i)=>{for(var r=i>1?void 0:i?vt(e,s):e,n=t.length-1,a;n>=0;n--)(a=t[n])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&gt(e,s,r),r};let O=class extends f{constructor(){super(...arguments),this.index=0,this.total=0,this.isRunning=!1,this.showSteps=!1,this.showPreview=!1,this.dragging=!1,this.dragOver=!1,this.editStepsMode=!1,this.stepsLocal=[]}relTime(t){if(!t)return"";const e=new Date(t),s=Date.now()-e.getTime(),i=Math.floor(s/1e3);if(i<60)return`${i}s ago`;const r=Math.floor(i/60);if(r<60)return`${r}m ago`;const n=Math.floor(r/60);return n<24?`${n}h ago`:`${Math.floor(n/24)}d ago`}updated(t){t.has("file")&&(this.stepsLocal=(this.file.steps||[]).map(e=>({...e})))}move(t){this.dispatchEvent(new CustomEvent("queue-row-move",{detail:{dir:t,filename:this.file.filename},bubbles:!0,composed:!0}))}toggleEnabled(t){const e=t?.target?.checked??!this.file.enabled;this.dispatchEvent(new CustomEvent("queue-row-toggle",{detail:{filename:this.file.filename,enabled:e},bubbles:!0,composed:!0}))}deleteFile(){this.dispatchEvent(new CustomEvent("queue-row-delete",{detail:{filename:this.file.filename},bubbles:!0,composed:!0}))}runFile(){this.dispatchEvent(new CustomEvent("queue-row-run",{detail:{filename:this.file.filename},bubbles:!0,composed:!0}))}openMenu(){this.dispatchEvent(new CustomEvent("queue-row-menu",{detail:{filename:this.file.filename},bubbles:!0,composed:!0}))}toggleSteps(){this.showSteps=!this.showSteps,this.requestUpdate()}togglePreview(){this.showPreview=!this.showPreview,this.requestUpdate()}onKeyDown(t){t.altKey&&(t.key==="ArrowUp"?(t.preventDefault(),this.move("up")):t.key==="ArrowDown"&&(t.preventDefault(),this.move("down")))}onDragStart(t){if(this.isRunning||this.showPreview){t.preventDefault();return}this.dragging=!0,this.requestUpdate(),t.dataTransfer.effectAllowed="move",t.dataTransfer.setData("text/plain",this.file.filename),this.dispatchEvent(new CustomEvent("queue-row-drag-start",{detail:{filename:this.file.filename},bubbles:!0,composed:!0}))}onDragOver(t){this.isRunning||this.showPreview||(t.preventDefault(),t.dataTransfer.dropEffect="move",this.dragOver=!0,this.requestUpdate())}onDragLeave(){this.dragOver=!1,this.requestUpdate()}onDrop(t){if(this.isRunning)return;t.preventDefault(),t.stopPropagation(),this.dragOver=!1,this.requestUpdate();const e=t.dataTransfer?.getData("text/plain");!e||e===this.file.filename||this.dispatchEvent(new CustomEvent("queue-row-drop",{detail:{from:e,to:this.file.filename},bubbles:!0,composed:!0}))}onDragEnd(){this.dragging=!1,this.dragOver=!1,this.requestUpdate(),this.dispatchEvent(new CustomEvent("queue-row-drag-end",{detail:{filename:this.file.filename},bubbles:!0,composed:!0}))}toggleEditSteps(){this.editStepsMode=!this.editStepsMode,this.requestUpdate()}onStepDragStart(t,e){t.stopPropagation(),t.dataTransfer.effectAllowed="move",t.dataTransfer.setData("text/plain",`step:${e}`)}onStepDragOver(t){t.stopPropagation(),t.preventDefault(),t.dataTransfer.dropEffect="move"}onStepDrop(t,e,s=!0){t.preventDefault(),t.stopPropagation();const i=t.dataTransfer?.getData("text/plain")||"";if(i.startsWith("action:")){const r=i.split(":")[1];this.insertAction(r,e,s)}else if(i.startsWith("step:")){const r=i.split(":")[1];e&&r!==e&&this.reorderSteps(r,e)}this.requestUpdate()}onDangerDrop(t){t.preventDefault(),t.stopPropagation();const e=t.dataTransfer?.getData("text/plain")||"";if(e.startsWith("step:")){const s=e.split(":")[1],r=this.stepsLocal.find(n=>n.key===s)?.title||"this step";confirm(`Remove "${r}"? This cannot be undone.`)&&this.removeStep(s)}this.requestUpdate()}removeStep(t){const e=this.stepsLocal.filter(s=>s.key!==t);this.stepsLocal=e,this.dispatchEvent(new CustomEvent("queue-row-steps-update",{detail:{filename:this.file.filename,steps:this.stepsLocal},bubbles:!0,composed:!0})),window.dispatchEvent(new CustomEvent("toast",{detail:{message:"Step removed"},bubbles:!0,composed:!0}))}toast(t){window.dispatchEvent(new CustomEvent("toast",{detail:{message:t},bubbles:!0,composed:!0}))}insertAction(t,e,s=!0){const i={index:0,title:t==="backup"?"Backup checkpoint":t==="agent-change"?"Change Agent":"Custom Action",key:`action-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,kind:"action",completed:!1,start_line:0,end_line:0,section:"Actions",excerpt:"",modelOverride:t==="agent-change"?"agent":void 0},r=[...this.stepsLocal];if(!e)r.push(i);else{const n=r.findIndex(d=>d.key===e),a=s?n:n+1;n!==-1?r.splice(a>=0?a:0,0,i):r.push(i)}this.stepsLocal=r,this.dispatchEvent(new CustomEvent("queue-row-steps-update",{detail:{filename:this.file.filename,steps:this.stepsLocal},bubbles:!0,composed:!0}))}reorderSteps(t,e){const s=[...this.stepsLocal],i=s.findIndex(d=>d.key===t),r=s.findIndex(d=>d.key===e);if(i===-1||r===-1||i===r)return;const[n]=s.splice(i,1),a=i<r?r-1:r;s.splice(a,0,n),this.stepsLocal=s,this.dispatchEvent(new CustomEvent("queue-row-steps-update",{detail:{filename:this.file.filename,steps:this.stepsLocal},bubbles:!0,composed:!0}))}render(){if(!this.file)return o``;const t=this.file.steps||[],e=new Map;for(const i of t){const r=i.section?.trim()||"General";e.has(r)||e.set(r,[]),e.get(r).push(i)}const s=Array.from(e.entries());return o`
      <div class=${["task",this.file.enabled?"":"paused",this.isRunning?"running":"",this.dragging?"dragging":"",this.dragOver?"dragover":""].filter(Boolean).join(" ")} draggable=${!this.isRunning&&!this.showPreview} tabindex="0" @keydown=${this.onKeyDown} @dragstart=${this.onDragStart} @dragover=${this.onDragOver} @dragleave=${this.onDragLeave} @drop=${this.onDrop} @dragend=${this.onDragEnd} role="listitem" aria-grabbed=${this.isRunning?"true":"false"}>
        <div class="task-head">
          <span class="handle" title="Drag to reorder" ?aria-disabled=${this.isRunning} aria-label="Drag handle">☰</span>
          <span>├─</span>
          <button @click=${()=>this.move("up")} ?disabled=${this.index===0||this.isRunning}>↑</button>
          <button @click=${()=>this.move("down")} ?disabled=${this.index===this.total-1||this.isRunning}>↓</button>
          <label class="switch" title=${this.file.enabled?"Pause":"Enable"}>
            <input type="checkbox" ?checked=${this.file.enabled} ?disabled=${this.isRunning} @change=${this.toggleEnabled}>
            <span class="slider"></span>
          </label>
          <button @click=${this.runFile} ?disabled=${this.isRunning||!this.file.enabled} title=${this.isRunning?"Running":this.file.enabled?"":"Enable handoff to run"}>▶</button>
          <button @click=${this.deleteFile} ?disabled=${this.isRunning}>🗑️</button>
          <button @click=${this.toggleSteps} title="Toggle steps">${this.showSteps?"✨":"⋯"}</button>
          <button @click=${this.togglePreview} title="Preview tasks">${this.showPreview?"▼":"▶"}</button>
          <button @click=${this.openMenu} title="Menu">⋮</button>
          <span class="task-title">${this.file.title}</span>
          <span class="badge">${this.file.enabled?"enabled":"Paused"}</span>
          ${this.file.githubReadonly?o`<span class="badge">GitHub RO</span>`:""}
          ${this.file.stepsMode?o`<span class="badge">Steps</span>`:""}
          ${this.file.changedSinceRun?o`<span class="badge">Changed</span>`:""}
          ${this.file.lastRun?o`<span class="badge">${this.file.lastRun.status} ${this.relTime(this.file.lastRun.finished_at)}</span>`:""}
          <span class="badge">#${this.index+1}/${this.total}</span>
          <span class="badge">${this.isRunning?"running":"idle"}</span>
          ${this.file.stepsMode?o`
            <select class="parser-select" ?disabled=${this.isRunning} @change=${i=>this.dispatchEvent(new CustomEvent("queue-row-parser-change",{detail:{filename:this.file.filename,parser:i.target.value},bubbles:!0,composed:!0}))} .value=${this.file.stepParser||"auto"}>
              <option value="auto">auto</option>
              <option value="checkbox">checkbox</option>
              <option value="numbered">numbered</option>
              <option value="headings">headings</option>
            </select>
          `:""}
        </div>
        ${this.showPreview?o`
          <div class="preview">
            <div class="preview-header" style="display:flex;gap:8px;align-items:center;margin-bottom:6px">
              ${this.file.runnerId?o`<div class="preview-meta">Runner: ${this.file.runnerId}</div>`:""}
              <button @click=${this.toggleEditSteps} style="margin-left:auto;font-size:11px;padding:2px 6px">${this.editStepsMode?"Done":"Edit steps"}</button>
            </div>
            ${this.file.stepsError?o`<div class="error">Error: ${this.file.stepsError}</div>`:""}
            ${this.editStepsMode?o`
              <div class="steps-editor" style="display:grid;grid-template-columns:180px 1fr;gap:12px">
                <div class="actions-palette" style="border:1px solid var(--border);border-radius:6px;padding:6px;background:var(--bg)">
                  <div style="font-weight:600;font-size:12px;margin-bottom:6px">Insert actions</div>
                  ${["backup","agent-change","custom"].map(i=>o`
                    <button @click=${()=>this.insertAction(i)} style="width:100%;text-align:left;padding:6px 8px;border:1px solid var(--border);border-radius:4px;margin-bottom:6px;background:var(--bg);cursor:pointer">${i==="backup"?"Backup checkpoint":i==="agent-change"?"Change Agent":"Custom Action"}</button>
                  `)}
                </div>
                <div class="steps-list" @dragover=${this.onStepDragOver} @drop=${i=>this.onStepDrop(i)} style="border:1px dashed var(--border);border-radius:6px;padding:6px;min-height:80px">
                  ${this.stepsLocal.length?this.stepsLocal.map(i=>o`
                    <div draggable="true" @dragstart=${r=>this.onStepDragStart(r,i.key)} @dragover=${this.onStepDragOver} @drop=${r=>this.onStepDrop(r,i.key,!0)} style="padding:6px 8px;border:1px solid var(--border);border-radius:4px;margin-bottom:6px;background:var(--bg);cursor:grab">
                      <div style="font-weight:500">${i.title}</div>
                      <div style="font-size:11px;color:var(--muted)">${i.kind} · lines ${i.start_line}-${i.end_line}${i.modelOverride?" · model: "+i.modelOverride:""}</div>
                    </div>
                  `):o`<div class="empty">No steps detected</div>`}
                  <div style="margin-top:12px;padding:6px 8px;border:1px dashed #c00;border-radius:4px;background:#fee;color:#900;font-weight:600;text-align:center" @dragover=${this.onStepDragOver} @drop=${this.onDangerDrop}>Danger Zone</div>
                </div>
              </div>
            `:o`
              ${t.length?s.map(([i,r])=>o`
                <div class="preview-section">
                  <div class="preview-section-title">${i}</div>
                  ${r.map(n=>o`
                    <div class="preview-item ${n.kind==="substep"?"indent":""}">
                      <span class="preview-title">${n.title}</span>
                      <span class="preview-meta">lines ${n.start_line}-${n.end_line} · ${n.kind}${n.modelOverride?` · model: ${n.modelOverride}`:""}</span>
                    </div>
                  `)}
                </div>
              `):o`<div class="empty">No steps detected</div>`}
            `}
          </div>
        `:""}
        ${this.showSteps&&t.length?o`
          <div class="steps">
            ${s.map(([i,r],n)=>{const a=n===s.length-1;return o`
                <div class="section">
                  <div class="step">
                    <span class="step-connector">${a?"└─":"├─"}</span>
                    <div class="step-body">
                      <div class="step-title">${i}</div>
                    </div>
                  </div>
                  <div class="substeps">
                    ${r.map((d,p)=>{const h=p===r.length-1,u=(d.excerpt||"").split(`
`).filter(c=>c.trim());return o`
                        <div class="step">
                          <span class="step-connector">${a&&h?"   ":"│  "}${h?"└─":"├─"}</span>
                          <div class="step-body">
                            <div class="step-title">${d.title} ${d.completed?"✓":""}</div>
                            <div class="step-meta">${d.kind} · lines ${d.start_line}-${d.end_line}</div>
                            ${u.length?o`
                              <div class="substeps">
                                ${u.map((c,y)=>{const x=y===u.length-1;return o`
                                    <div class="step">
                                      <span class="step-connector">${a&&h&&x?"   ":"│   "}${x?"└─":"├─"}</span>
                                      <div class="step-body">
                                        <div class="step-meta">${c}</div>
                                      </div>
                                    </div>
                                  `})}
                              </div>
                            `:""}
                          </div>
                        </div>
                      `})}
                  </div>
                </div>
              `})}
          </div>
        `:""}
      </div>
    `}};O.styles=v`
    :host { display:block; }
    .task { margin:10px 0; opacity:1; transition:opacity .2s, box-shadow .15s; border:1px solid var(--border); border-radius:8px; padding:8px 10px; background:var(--bg); }
    .task.paused { opacity:.6; }
    .task.running { opacity:.85; }
    .task.dragging { opacity:.35; }
    .task.dragover { box-shadow:0 0 0 2px var(--accent, #3b82f6) inset; }
    .task:focus-within { outline:2px solid var(--focus, #3b82f6); outline-offset:2px; }
    .task-head { display:flex; align-items:center; gap:6px; font-weight:600; flex-wrap:wrap; }
    .task-title { flex:1 1 220px; min-width:160px; }
    .badge { padding:2px 6px; border-radius:4px; background:var(--muted); font-size:11px; white-space:nowrap; }
    .handle { cursor:grab; user-select:none; padding:0 6px; }
    .handle[aria-disabled="true"] { cursor:not-allowed; opacity:.5; }
    .steps { margin-left:20px; border-left:1px solid var(--border); padding-left:12px; }
    .step { display:flex; gap:8px; padding:4px 0; }
    .step-connector { width:12px; text-align:center; color:var(--muted); }
    .step-body { flex:1; }
    .step-title { font-weight:500; }
    .step-meta { font-size:11px; color:var(--muted); }
    .empty { color:var(--muted); }
    .preview { margin:8px 0 0 20px; font-size:13px; }
    .preview-section { margin:6px 0; }
    .preview-section-title { font-weight:600; font-size:12px; text-transform:uppercase; letter-spacing:.03em; color:var(--muted); margin:6px 0 4px; }
    .preview-item { padding:3px 0; display:flex; gap:10px; align-items:baseline; }
    .preview-item.indent { margin-left:16px; color:var(--muted); }
    .preview-title { font-weight:500; }
    .preview-meta { color:var(--muted); font-size:11px; }
    .error { color:var(--error, #c00); font-size:12px; margin-bottom:4px; }
    .parser-select { font-size:12px; padding:2px 6px; border-radius:4px; border:1px solid var(--border); background:var(--bg); }
    button { padding:2px 6px; border-radius:4px; border:1px solid var(--border); background:var(--bg); cursor:pointer; }
    button:disabled { opacity:.5; cursor:not-allowed; }
    .switch { position:relative; display:inline-block; width:36px; height:20px; }
    .switch input { opacity:0; width:0; height:0; }
    .slider { position:absolute; cursor:pointer; top:0; left:0; right:0; bottom:0; background:#ccc; transition:.2s; border-radius:20px; }
    .slider:before { position:absolute; content:""; height:16px; width:16px; left:2px; bottom:2px; background:white; transition:.2s; border-radius:50%; }
    input:checked + .slider { background:var(--accent, #3b82f6); }
    input:checked + .slider:before { transform:translateX(16px); }
    .switch input:disabled + .slider { opacity:.5; cursor:not-allowed; }
  `;H([T({type:Object})],O.prototype,"file",2);H([T({type:Number})],O.prototype,"index",2);H([T({type:Number})],O.prototype,"total",2);H([T({type:Boolean})],O.prototype,"isRunning",2);O=H([$("queue-row")],O);var mt=Object.defineProperty,bt=Object.getOwnPropertyDescriptor,Re=(t,e,s,i)=>{for(var r=i>1?void 0:i?bt(e,s):e,n=t.length-1,a;n>=0;n--)(a=t[n])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&mt(e,s,r),r};let J=class extends f{constructor(){super(...arguments),this.runs=[]}async firstUpdated(){try{const{runs:t}=await b.getRunner();this.runs=t}catch{}}render(){const e=l.getFiles().find(s=>s.stepsMode&&s.steps&&s.steps.length);return o`
      <h2>Runner</h2>
      <ul>
        ${this.runs.map(s=>o`<li>
          ${s.name||s.id} — ${s.status}
          ${e?o`
            <div class="steps">
              ${e.steps.map(i=>o`
                <div class="step ${i.kind==="substep"?"indent":""}">
                  <span class="step-title">${i.title}</span>
                  <span class="step-meta">lines ${i.start_line}-${i.end_line} · ${i.kind}</span>
                </div>
              `)}
            </div>
          `:""}
        </li>`)} 
      </ul>
      <terminal-view></terminal-view>
    `}};J.styles=v`
    :host { display:block; padding:16px; }
    ul { list-style:none; padding:0; margin:0; }
    li { padding:10px 12px; border:1px solid var(--border); border-radius:8px; background:var(--bg); margin-bottom:10px; }
    .steps { margin:8px 0 0 20px; border-left:1px solid var(--border); padding-left:12px; }
    .step { padding:4px 0; font-size:13px; }
    .step-title { font-weight:500; }
    .step-meta { color:var(--muted); font-size:11px; }
    .step.indent { margin-left:16px; color:var(--muted); }
    terminal-view { margin-top:16px; }
  `;Re([m()],J.prototype,"runs",2);J=Re([$("runner-panel")],J);var $t=Object.getOwnPropertyDescriptor,yt=(t,e,s,i)=>{for(var r=i>1?void 0:i?$t(e,s):e,n=t.length-1,a;n>=0;n--)(a=t[n])&&(r=a(r)||r);return r};let se=class extends f{constructor(){super(...arguments),this.lines=0,this.buffer=[]}firstUpdated(){this.container=this.shadowRoot.querySelector("#log"),this.es=new EventSource("/api/run/stream"),this.es.onmessage=t=>{this.buffer.push(t.data),this.raf||(this.raf=requestAnimationFrame(()=>this.flush()))}}disconnectedCallback(){super.disconnectedCallback(),this.es?.close(),this.raf&&cancelAnimationFrame(this.raf)}flush(){if(this.container){for(const t of this.buffer){const e=document.createElement("div");e.textContent=t,this.container.appendChild(e)}if(this.lines+=this.buffer.length,this.lines>4e3)for(;this.container.firstChild&&this.lines>4e3;)this.container.removeChild(this.container.firstChild),this.lines--;this.buffer=[],this.raf=void 0}}render(){return o`<div id="log"></div>`}};se.styles=v`
    :host { display:block; }
    #log { font-family: ui-monospace, monospace; white-space:pre-wrap; max-height:400px; overflow:auto; background:var(--bg); padding:8px; border:1px solid var(--border); border-radius:6px; }
  `;se=yt([$("terminal-view")],se);var xt=Object.defineProperty,wt=Object.getOwnPropertyDescriptor,De=(t,e,s,i)=>{for(var r=i>1?void 0:i?wt(e,s):e,n=t.length-1,a;n>=0;n--)(a=t[n])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&xt(e,s,r),r};let X=class extends f{constructor(){super(...arguments),this.history=[]}async firstUpdated(){try{const{history:t}=await b.getHistory();this.history=t}catch{}}render(){return o`
      <h2>History</h2>
      <ul>
        ${this.history.map(t=>o`<li>${t.name||t.id} — ${t.status} @ ${t.createdAt}</li>`)}
      </ul>
    `}};X.styles=v`
    :host { display:block; padding:16px; }
    ul { list-style:none; padding:0; }
    li { padding:8px; border-bottom:1px solid var(--border); }
  `;De([m()],X.prototype,"history",2);X=De([$("history-panel")],X);var _t=Object.getOwnPropertyDescriptor,At=(t,e,s,i)=>{for(var r=i>1?void 0:i?_t(e,s):e,n=t.length-1,a;n>=0;n--)(a=t[n])&&(r=a(r)||r);return r};let ie=class extends f{render(){return o`<div>HistoryCard – TODO</div>`}};ie.styles=v`
    :host { display:block; }
  `;ie=At([$("history-card")],ie);var Et=Object.defineProperty,St=Object.getOwnPropertyDescriptor,Te=(t,e,s,i)=>{for(var r=i>1?void 0:i?St(e,s):e,n=t.length-1,a;n>=0;n--)(a=t[n])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&Et(e,s,r),r};let Z=class extends f{constructor(){super(...arguments),this.models=[]}async firstUpdated(){try{const{models:t}=await b.getModels();this.models=t}catch{}}render(){return o`
      <h2>Models</h2>
      <ul>
        ${this.models.map(t=>o`<li>${t.name} (${t.provider}) — ${t.enabled?"enabled":"disabled"}</li>`)}
      </ul>
    `}};Z.styles=v`
    :host { display:block; padding:16px; }
    ul { list-style:none; padding:0; }
    li { padding:8px; border-bottom:1px solid var(--border); }
  `;Te([m()],Z.prototype,"models",2);Z=Te([$("models-panel")],Z);var Ot=Object.getOwnPropertyDescriptor,Pt=(t,e,s,i)=>{for(var r=i>1?void 0:i?Ot(e,s):e,n=t.length-1,a;n>=0;n--)(a=t[n])&&(r=a(r)||r);return r};let re=class extends f{render(){return o`<div>ModelCard – TODO</div>`}};re.styles=v`
    :host { display:block; }
  `;re=Pt([$("model-card")],re);var kt=Object.defineProperty,Ct=Object.getOwnPropertyDescriptor,F=(t,e,s,i)=>{for(var r=i>1?void 0:i?Ct(e,s):e,n=t.length-1,a;n>=0;n--)(a=t[n])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&kt(e,s,r),r};let P=class extends f{constructor(){super(...arguments),this.schema=[],this.values={},this.dirty=!1,this.showAdvanced=!1}async firstUpdated(){try{const t=await b.getSettings();this.schema=t.schema,this.values=t.settings??{}}catch{}}_onInput(t){const e=t.target;let s=e.value;e.type==="checkbox"&&(s=e.checked),e.type==="number"&&(s=e.valueAsNumber),this.values={...this.values,[e.name]:s},this.dirty=!0}async _save(){try{await b.saveSettings(this.values),this.dirty=!1}catch{}}normType(t){return!t||t==="string"?"text":t==="number"?"number":t}buildOptions(t){const e=t.options||[];return e.length===0?o``:typeof e[0]=="string"?e.map(s=>o`<option value="${s}" ?selected=${this.values[t.key]===s}>${s}</option>`):e.map(s=>o`<option value="${s.value}" ?selected=${this.values[t.key]===s.value}>${s.label??s.value}</option>`)}get sections(){const t=new Map;for(const e of this.schema){const s=e.section||"general";t.has(s)||t.set(s,[]),t.get(s).push(e)}return Array.from(t.entries()).sort(([e],[s])=>e.localeCompare(s))}renderField(t){const e=this.normType(t.type),s=this.values[t.key]??"",i=`name="${t.key}"`;let r;if(e==="textarea")r=o`<textarea ${i}>${s}</textarea>`;else if(e==="select")r=o`<select ${i}>${this.buildOptions(t)}</select>`;else if(e==="boolean")r=o`<input ${i} type="checkbox" ?checked=${!!s}>`;else{const n=[i,`type="${e}"`,`value="${s}"`,t.placeholder?`placeholder="${t.placeholder}"`:"",t.min!==void 0?`min="${t.min}"`:"",t.max!==void 0?`max="${t.max}"`:"",t.step!==void 0?`step="${t.step}"`:""].filter(Boolean).join(" ");r=o`<input ${n}>`}return o`
      <div class="field">
        <label>
          <span>${t.label}${t.unit?` <small>(${t.unit})</small>`:""}</span>
          ${r}
        </label>
        ${t.hint?o`<div class="hint">${t.hint}</div>`:""}
      </div>
    `}render(){return o`
      <h2>Settings</h2>
      <div class="toggle">
        <label><input type="checkbox" ?checked=${this.showAdvanced} @change=${t=>this.showAdvanced=t.target.checked}> Show advanced options</label>
      </div>
      <form @submit=${t=>t.preventDefault()} @input=${this._onInput}>
        ${this.sections.map(([t,e])=>{const s=e.filter(i=>!i.advanced||this.showAdvanced);return s.length===0?o``:o`
            <section class="section">
              <h3>${t}</h3>
              ${s.map(i=>this.renderField(i))}
            </section>
          `})}
        <div class="actions">
          <button type="button" class="primary" ?disabled=${!this.dirty} @click=${this._save}>Save</button>
        </div>
      </form>
    `}};P.styles=v`
    :host { display:block; padding:16px; }
    h2 { margin:0 0 12px; }
    .toggle { margin:8px 0 16px; font-size:13px; }
    .section { margin:24px 0 12px; }
    .section h3 { margin:0 0 12px; font-size:16px; text-transform:capitalize; }
    form { display:grid; gap:20px; }
    .field { display:grid; gap:6px; }
    label { display:flex; flex-direction:column; font-size:13px; gap:4px; }
    .hint { font-size:12px; opacity:0.7; }
    input, select, textarea { padding:8px; border:1px solid var(--border); background:var(--bg); color:var(--fg); border-radius:6px; font:inherit; }
    input[type="number"] { width:140px; }
    .actions { display:flex; gap:8px; margin-top:12px; }
    button { padding:8px 12px; border-radius:6px; border:1px solid var(--border); background:var(--bg); color:var(--fg); cursor:pointer; }
    button.primary { background:var(--accent); color:white; border-color:var(--accent); }
    button:disabled { opacity:0.5; cursor:not-allowed; }
  `;F([m()],P.prototype,"schema",2);F([m()],P.prototype,"values",2);F([m()],P.prototype,"dirty",2);F([m()],P.prototype,"showAdvanced",2);P=F([$("settings-panel")],P);var Rt=Object.getOwnPropertyDescriptor,Dt=(t,e,s,i)=>{for(var r=i>1?void 0:i?Rt(e,s):e,n=t.length-1,a;n>=0;n--)(a=t[n])&&(r=a(r)||r);return r};let ne=class extends f{render(){return o`<div>SettingsSection – TODO</div>`}};ne.styles=v`
    :host { display:block; }
  `;ne=Dt([$("settings-section")],ne);var Tt=Object.getOwnPropertyDescriptor,Mt=(t,e,s,i)=>{for(var r=i>1?void 0:i?Tt(e,s):e,n=t.length-1,a;n>=0;n--)(a=t[n])&&(r=a(r)||r);return r};let ae=class extends f{render(){return o`<div>ModalDialog – TODO</div>`}};ae.styles=v`
    :host { display:block; }
  `;ae=Mt([$("modal-dialog")],ae);var Ut=Object.defineProperty,It=Object.getOwnPropertyDescriptor,Me=(t,e,s,i)=>{for(var r=i>1?void 0:i?It(e,s):e,n=t.length-1,a;n>=0;n--)(a=t[n])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&Ut(e,s,r),r};let G=class extends f{constructor(){super(...arguments),this.messages=[],this._onToast=t=>{const e=t.detail?.message;e&&(this.messages=[...this.messages,e],setTimeout(()=>{this.messages=this.messages.slice(1)},3e3))}}connectedCallback(){super.connectedCallback(),window.addEventListener("toast",this._onToast)}disconnectedCallback(){window.removeEventListener("toast",this._onToast),super.disconnectedCallback()}render(){return o`
      ${this.messages.map(t=>o`<div class="toast">${t}</div>`)}
    `}};G.styles=v`
    :host { position:fixed; top:16px; left:50%; transform:translateX(-50%); z-index:1000; display:flex; flex-direction:column; gap:8px; pointer-events:none; }
    .toast { pointer-events:auto; background:var(--bg); border:1px solid var(--border); border-radius:8px; padding:8px 12px; box-shadow:0 4px 12px rgba(0,0,0,.15); font-size:13px; opacity:0; transform:translateY(-8px); animation: in .2s ease forwards; }
    @keyframes in { to { opacity:1; transform:translateY(0); } }
  `;Me([m()],G.prototype,"messages",2);G=Me([$("toast-notif")],G);console.log("Lit frontend scaffold loaded");
