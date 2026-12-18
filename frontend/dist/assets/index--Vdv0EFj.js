(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&a(i)}).observe(document,{childList:!0,subtree:!0});function s(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function a(n){if(n.ep)return;n.ep=!0;const r=s(n);fetch(n.href,r)}})();/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const vt=globalThis,hs=vt.ShadowRoot&&(vt.ShadyCSS===void 0||vt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,gs=Symbol(),Cs=new WeakMap;let aa=class{constructor(t,s,a){if(this._$cssResult$=!0,a!==gs)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=s}get styleSheet(){let t=this.o;const s=this.t;if(hs&&t===void 0){const a=s!==void 0&&s.length===1;a&&(t=Cs.get(s)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),a&&Cs.set(s,t))}return t}toString(){return this.cssText}};const Pa=e=>new aa(typeof e=="string"?e:e+"",void 0,gs),W=(e,...t)=>{const s=e.length===1?e[0]:t.reduce((a,n,r)=>a+(i=>{if(i._$cssResult$===!0)return i.cssText;if(typeof i=="number")return i;throw Error("Value passed to 'css' function must be a 'css' function result: "+i+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+e[r+1],e[0]);return new aa(s,e,gs)},Ra=(e,t)=>{if(hs)e.adoptedStyleSheets=t.map(s=>s instanceof CSSStyleSheet?s:s.styleSheet);else for(const s of t){const a=document.createElement("style"),n=vt.litNonce;n!==void 0&&a.setAttribute("nonce",n),a.textContent=s.cssText,e.appendChild(a)}},Ps=hs?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let s="";for(const a of t.cssRules)s+=a.cssText;return Pa(s)})(e):e;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:Da,defineProperty:Ma,getOwnPropertyDescriptor:La,getOwnPropertyNames:Ia,getOwnPropertySymbols:Aa,getPrototypeOf:Ta}=Object,Ct=globalThis,Rs=Ct.trustedTypes,Oa=Rs?Rs.emptyScript:"",Na=Ct.reactiveElementPolyfillSupport,Ke=(e,t)=>e,$t={toAttribute(e,t){switch(t){case Boolean:e=e?Oa:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let s=e;switch(t){case Boolean:s=e!==null;break;case Number:s=e===null?null:Number(e);break;case Object:case Array:try{s=JSON.parse(e)}catch{s=null}}return s}},fs=(e,t)=>!Da(e,t),Ds={attribute:!0,type:String,converter:$t,reflect:!1,useDefault:!1,hasChanged:fs};Symbol.metadata??=Symbol("metadata"),Ct.litPropertyMetadata??=new WeakMap;let Ae=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,s=Ds){if(s.state&&(s.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((s=Object.create(s)).wrapped=!0),this.elementProperties.set(t,s),!s.noAccessor){const a=Symbol(),n=this.getPropertyDescriptor(t,a,s);n!==void 0&&Ma(this.prototype,t,n)}}static getPropertyDescriptor(t,s,a){const{get:n,set:r}=La(this.prototype,t)??{get(){return this[s]},set(i){this[s]=i}};return{get:n,set(i){const l=n?.call(this);r?.call(this,i),this.requestUpdate(t,l,a)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Ds}static _$Ei(){if(this.hasOwnProperty(Ke("elementProperties")))return;const t=Ta(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Ke("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Ke("properties"))){const s=this.properties,a=[...Ia(s),...Aa(s)];for(const n of a)this.createProperty(n,s[n])}const t=this[Symbol.metadata];if(t!==null){const s=litPropertyMetadata.get(t);if(s!==void 0)for(const[a,n]of s)this.elementProperties.set(a,n)}this._$Eh=new Map;for(const[s,a]of this.elementProperties){const n=this._$Eu(s,a);n!==void 0&&this._$Eh.set(n,s)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const s=[];if(Array.isArray(t)){const a=new Set(t.flat(1/0).reverse());for(const n of a)s.unshift(Ps(n))}else t!==void 0&&s.push(Ps(t));return s}static _$Eu(t,s){const a=s.attribute;return a===!1?void 0:typeof a=="string"?a:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,s=this.constructor.elementProperties;for(const a of s.keys())this.hasOwnProperty(a)&&(t.set(a,this[a]),delete this[a]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ra(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,s,a){this._$AK(t,a)}_$ET(t,s){const a=this.constructor.elementProperties.get(t),n=this.constructor._$Eu(t,a);if(n!==void 0&&a.reflect===!0){const r=(a.converter?.toAttribute!==void 0?a.converter:$t).toAttribute(s,a.type);this._$Em=t,r==null?this.removeAttribute(n):this.setAttribute(n,r),this._$Em=null}}_$AK(t,s){const a=this.constructor,n=a._$Eh.get(t);if(n!==void 0&&this._$Em!==n){const r=a.getPropertyOptions(n),i=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:$t;this._$Em=n;const l=i.fromAttribute(s,r.type);this[n]=l??this._$Ej?.get(n)??l,this._$Em=null}}requestUpdate(t,s,a,n=!1,r){if(t!==void 0){const i=this.constructor;if(n===!1&&(r=this[t]),a??=i.getPropertyOptions(t),!((a.hasChanged??fs)(r,s)||a.useDefault&&a.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(i._$Eu(t,a))))return;this.C(t,s,a)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,s,{useDefault:a,reflect:n,wrapped:r},i){a&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,i??s??this[t]),r!==!0||i!==void 0)||(this._$AL.has(t)||(this.hasUpdated||a||(s=void 0),this._$AL.set(t,s)),n===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(s){Promise.reject(s)}const t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[n,r]of this._$Ep)this[n]=r;this._$Ep=void 0}const a=this.constructor.elementProperties;if(a.size>0)for(const[n,r]of a){const{wrapped:i}=r,l=this[n];i!==!0||this._$AL.has(n)||l===void 0||this.C(n,void 0,r,l)}}let t=!1;const s=this._$AL;try{t=this.shouldUpdate(s),t?(this.willUpdate(s),this._$EO?.forEach(a=>a.hostUpdate?.()),this.update(s)):this._$EM()}catch(a){throw t=!1,this._$EM(),a}t&&this._$AE(s)}willUpdate(t){}_$AE(t){this._$EO?.forEach(s=>s.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(s=>this._$ET(s,this[s])),this._$EM()}updated(t){}firstUpdated(t){}};Ae.elementStyles=[],Ae.shadowRootOptions={mode:"open"},Ae[Ke("elementProperties")]=new Map,Ae[Ke("finalized")]=new Map,Na?.({ReactiveElement:Ae}),(Ct.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ms=globalThis,Ms=e=>e,_t=ms.trustedTypes,Ls=_t?_t.createPolicy("lit-html",{createHTML:e=>e}):void 0,na="$lit$",fe=`lit$${Math.random().toFixed(9).slice(2)}$`,ra="?"+fe,za=`<${ra}>`,De=document,Xe=()=>De.createComment(""),Ze=e=>e===null||typeof e!="object"&&typeof e!="function",bs=Array.isArray,Ba=e=>bs(e)||typeof e?.[Symbol.iterator]=="function",zt=`[ 	
\f\r]`,Ve=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Is=/-->/g,As=/>/g,Ee=RegExp(`>|${zt}(?:([^\\s"'>=/]+)(${zt}*=${zt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ts=/'/g,Os=/"/g,ia=/^(?:script|style|textarea|title)$/i,Fa=e=>(t,...s)=>({_$litType$:e,strings:t,values:s}),o=Fa(1),Me=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),Ns=new WeakMap,Ce=De.createTreeWalker(De,129);function oa(e,t){if(!bs(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ls!==void 0?Ls.createHTML(t):t}const Ua=(e,t)=>{const s=e.length-1,a=[];let n,r=t===2?"<svg>":t===3?"<math>":"",i=Ve;for(let l=0;l<s;l++){const d=e[l];let p,g,f=-1,u=0;for(;u<d.length&&(i.lastIndex=u,g=i.exec(d),g!==null);)u=i.lastIndex,i===Ve?g[1]==="!--"?i=Is:g[1]!==void 0?i=As:g[2]!==void 0?(ia.test(g[2])&&(n=RegExp("</"+g[2],"g")),i=Ee):g[3]!==void 0&&(i=Ee):i===Ee?g[0]===">"?(i=n??Ve,f=-1):g[1]===void 0?f=-2:(f=i.lastIndex-g[2].length,p=g[1],i=g[3]===void 0?Ee:g[3]==='"'?Os:Ts):i===Os||i===Ts?i=Ee:i===Is||i===As?i=Ve:(i=Ee,n=void 0);const y=i===Ee&&e[l+1].startsWith("/>")?" ":"";r+=i===Ve?d+za:f>=0?(a.push(p),d.slice(0,f)+na+d.slice(f)+fe+y):d+fe+(f===-2?l:y)}return[oa(e,r+(e[s]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),a]};class et{constructor({strings:t,_$litType$:s},a){let n;this.parts=[];let r=0,i=0;const l=t.length-1,d=this.parts,[p,g]=Ua(t,s);if(this.el=et.createElement(p,a),Ce.currentNode=this.el.content,s===2||s===3){const f=this.el.content.firstChild;f.replaceWith(...f.childNodes)}for(;(n=Ce.nextNode())!==null&&d.length<l;){if(n.nodeType===1){if(n.hasAttributes())for(const f of n.getAttributeNames())if(f.endsWith(na)){const u=g[i++],y=n.getAttribute(f).split(fe),C=/([.?@])?(.*)/.exec(u);d.push({type:1,index:r,name:C[2],strings:y,ctor:C[1]==="."?qa:C[1]==="?"?Ha:C[1]==="@"?Wa:Pt}),n.removeAttribute(f)}else f.startsWith(fe)&&(d.push({type:6,index:r}),n.removeAttribute(f));if(ia.test(n.tagName)){const f=n.textContent.split(fe),u=f.length-1;if(u>0){n.textContent=_t?_t.emptyScript:"";for(let y=0;y<u;y++)n.append(f[y],Xe()),Ce.nextNode(),d.push({type:2,index:++r});n.append(f[u],Xe())}}}else if(n.nodeType===8)if(n.data===ra)d.push({type:2,index:r});else{let f=-1;for(;(f=n.data.indexOf(fe,f+1))!==-1;)d.push({type:7,index:r}),f+=fe.length-1}r++}}static createElement(t,s){const a=De.createElement("template");return a.innerHTML=t,a}}function Ue(e,t,s=e,a){if(t===Me)return t;let n=a!==void 0?s._$Co?.[a]:s._$Cl;const r=Ze(t)?void 0:t._$litDirective$;return n?.constructor!==r&&(n?._$AO?.(!1),r===void 0?n=void 0:(n=new r(e),n._$AT(e,s,a)),a!==void 0?(s._$Co??=[])[a]=n:s._$Cl=n),n!==void 0&&(t=Ue(e,n._$AS(e,t.values),n,a)),t}class ja{constructor(t,s){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=s}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:s},parts:a}=this._$AD,n=(t?.creationScope??De).importNode(s,!0);Ce.currentNode=n;let r=Ce.nextNode(),i=0,l=0,d=a[0];for(;d!==void 0;){if(i===d.index){let p;d.type===2?p=new st(r,r.nextSibling,this,t):d.type===1?p=new d.ctor(r,d.name,d.strings,this,t):d.type===6&&(p=new Va(r,this,t)),this._$AV.push(p),d=a[++l]}i!==d?.index&&(r=Ce.nextNode(),i++)}return Ce.currentNode=De,n}p(t){let s=0;for(const a of this._$AV)a!==void 0&&(a.strings!==void 0?(a._$AI(t,a,s),s+=a.strings.length-2):a._$AI(t[s])),s++}}class st{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,s,a,n){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=t,this._$AB=s,this._$AM=a,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const s=this._$AM;return s!==void 0&&t?.nodeType===11&&(t=s.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,s=this){t=Ue(this,t,s),Ze(t)?t===c||t==null||t===""?(this._$AH!==c&&this._$AR(),this._$AH=c):t!==this._$AH&&t!==Me&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Ba(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==c&&Ze(this._$AH)?this._$AA.nextSibling.data=t:this.T(De.createTextNode(t)),this._$AH=t}$(t){const{values:s,_$litType$:a}=t,n=typeof a=="number"?this._$AC(t):(a.el===void 0&&(a.el=et.createElement(oa(a.h,a.h[0]),this.options)),a);if(this._$AH?._$AD===n)this._$AH.p(s);else{const r=new ja(n,this),i=r.u(this.options);r.p(s),this.T(i),this._$AH=r}}_$AC(t){let s=Ns.get(t.strings);return s===void 0&&Ns.set(t.strings,s=new et(t)),s}k(t){bs(this._$AH)||(this._$AH=[],this._$AR());const s=this._$AH;let a,n=0;for(const r of t)n===s.length?s.push(a=new st(this.O(Xe()),this.O(Xe()),this,this.options)):a=s[n],a._$AI(r),n++;n<s.length&&(this._$AR(a&&a._$AB.nextSibling,n),s.length=n)}_$AR(t=this._$AA.nextSibling,s){for(this._$AP?.(!1,!0,s);t!==this._$AB;){const a=Ms(t).nextSibling;Ms(t).remove(),t=a}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}}class Pt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,s,a,n,r){this.type=1,this._$AH=c,this._$AN=void 0,this.element=t,this.name=s,this._$AM=n,this.options=r,a.length>2||a[0]!==""||a[1]!==""?(this._$AH=Array(a.length-1).fill(new String),this.strings=a):this._$AH=c}_$AI(t,s=this,a,n){const r=this.strings;let i=!1;if(r===void 0)t=Ue(this,t,s,0),i=!Ze(t)||t!==this._$AH&&t!==Me,i&&(this._$AH=t);else{const l=t;let d,p;for(t=r[0],d=0;d<r.length-1;d++)p=Ue(this,l[a+d],s,d),p===Me&&(p=this._$AH[d]),i||=!Ze(p)||p!==this._$AH[d],p===c?t=c:t!==c&&(t+=(p??"")+r[d+1]),this._$AH[d]=p}i&&!n&&this.j(t)}j(t){t===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class qa extends Pt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===c?void 0:t}}class Ha extends Pt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==c)}}class Wa extends Pt{constructor(t,s,a,n,r){super(t,s,a,n,r),this.type=5}_$AI(t,s=this){if((t=Ue(this,t,s,0)??c)===Me)return;const a=this._$AH,n=t===c&&a!==c||t.capture!==a.capture||t.once!==a.once||t.passive!==a.passive,r=t!==c&&(a===c||n);n&&this.element.removeEventListener(this.name,this,a),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class Va{constructor(t,s,a){this.element=t,this.type=6,this._$AN=void 0,this._$AM=s,this.options=a}get _$AU(){return this._$AM._$AU}_$AI(t){Ue(this,t)}}const Ga=ms.litHtmlPolyfillSupport;Ga?.(et,st),(ms.litHtmlVersions??=[]).push("3.3.3");const Ka=(e,t,s)=>{const a=s?.renderBefore??t;let n=a._$litPart$;if(n===void 0){const r=s?.renderBefore??null;a._$litPart$=n=new st(t.insertBefore(Xe(),r),r,void 0,s??{})}return n._$AI(e),n};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const vs=globalThis;let O=class extends Ae{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const s=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Ka(s,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Me}};O._$litElement$=!0,O.finalized=!0,vs.litElementHydrateSupport?.({LitElement:O});const Qa=vs.litElementPolyfillSupport;Qa?.({LitElement:O});(vs.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const V=e=>(t,s)=>{s!==void 0?s.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ja={attribute:!0,type:String,converter:$t,reflect:!1,hasChanged:fs},Ya=(e=Ja,t,s)=>{const{kind:a,metadata:n}=s;let r=globalThis.litPropertyMetadata.get(n);if(r===void 0&&globalThis.litPropertyMetadata.set(n,r=new Map),a==="setter"&&((e=Object.create(e)).wrapped=!0),r.set(s.name,e),a==="accessor"){const{name:i}=s;return{set(l){const d=t.get.call(this);t.set.call(this,l),this.requestUpdate(i,d,e,!0,l)},init(l){return l!==void 0&&this.C(i,void 0,e,l),l}}}if(a==="setter"){const{name:i}=s;return function(l){const d=this[i];t.call(this,l),this.requestUpdate(i,d,e,!0,l)}}throw Error("Unsupported decorator location: "+a)};function G(e){return(t,s)=>typeof s=="object"?Ya(e,t,s):((a,n,r)=>{const i=n.hasOwnProperty(r);return n.constructor.createProperty(r,a),i?Object.getOwnPropertyDescriptor(n,r):void 0})(e,t,s)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function m(e){return G({...e,state:!0,attribute:!1})}const Xa=W`
  :host { box-sizing: border-box; }
  *, *::before, *::after { box-sizing: inherit; }
`;let zs=!1;class la extends Error{constructor(t="Your operator session has expired."){super(t),this.status=401,this.name="SessionExpiredError"}}function Rt(e){if(zs)return;zs=!0;try{document.documentElement.dataset.sessionExpired="1"}catch{}const t={message:e||"The operator session is no longer valid. Open the fresh first-run URL printed in the terminal."};window.dispatchEvent(new CustomEvent("session-expired",{detail:t,bubbles:!1}))}const Qe="hr-diagnostics-pending",be=150,Za=20,en=5e3;let Bs=!1,da=!1,ve=!1,T=[],Te=[],ot,Bt=!1,kt=!1,Ne="",Xt=0,re="",pe=0,Zt=!1;function tn(){try{const e=new Uint8Array(8);return crypto.getRandomValues(e),Array.from(e,t=>t.toString(16).padStart(2,"0")).join("")}catch{return Math.random().toString(16).slice(2,14)}}function es(e){if(e instanceof Error)return{name:e.name||"Error",message:String(e.message||"")};if(e&&typeof e=="object"){const t=String(e.name||"Error"),s=String(e.message||e.reason||"");return{name:t,message:s}}return e==null?{name:"Error",message:""}:{name:"Error",message:String(e)}}function ts(e){return String(e||"").replace(/[\r\n\t]+/g," ").replace(/\s+/g," ").trim().slice(0,300)}function Je(){try{if(!ve||!T.length){localStorage.removeItem(Qe);return}localStorage.setItem(Qe,JSON.stringify(T.slice(-be)))}catch{}}function sn(){try{const e=localStorage.getItem(Qe);if(!e)return;const t=JSON.parse(e);Array.isArray(t)&&(T=[...t.filter(s=>s&&typeof s=="object"),...T].slice(-be)),localStorage.removeItem(Qe)}catch{try{localStorage.removeItem(Qe)}catch{}}}function te(e){if(!ve){!da&&(e.kind==="js_error"||e.kind==="unhandled_rejection")&&Te.length<Za&&Te.push(e);return}T.push(e),T.length>be&&(T=T.slice(-be)),Je()}function Ye(e=!1){if(!ve||Bt||kt||!T.length)return;const t=T.splice(0,100);if(!t.length)return;Bt=!0;const s=JSON.stringify({events:t});fetch("/api/diagnostics/events",{method:"POST",headers:{"Content-Type":"application/json"},body:s,keepalive:e}).then(a=>{if(a.status===401){kt=!0,T=[...t,...T].slice(-be),Je(),Rt("Your operator session expired while sending diagnostics.");return}a.ok||(T=[...t,...T].slice(-be)),Je()}).catch(()=>{T=[...t,...T].slice(-be),Je()}).finally(()=>{Bt=!1})}function an(){if(!(!ve||Zt)){Zt=!0;try{const e=performance.getEntriesByType("navigation"),t=e&&e[0];if(!t)return;const s=Number(t.startTime||0),a=Number(t.loadEventEnd||t.domContentLoadedEventEnd||performance.now()-s),n=t.responseStart?Math.max(0,t.responseStart-s):0,r=t.domContentLoadedEventEnd?Math.max(0,t.domContentLoadedEventEnd-s):0;te({kind:"page_load",duration_ms:a,ttfb_ms:n,dom_ms:r})}catch{}}}function nn(){!ve||!Ne||(re&&pe&&(te({kind:"tab_time",tab:re,duration_ms:Math.max(0,Date.now()-pe)}),pe=0),te({kind:"session",name:"end",session_id:Ne,duration_ms:Math.max(0,Date.now()-Xt)}),Ne="",Ye(!0))}function rn(){Bs||typeof window>"u"||(Bs=!0,window.addEventListener("error",e=>{if(!e.error&&!e.message)return;const t=es(e.error||e.message);te({kind:"js_error",name:t.name||"Error",message:ts(t.message||e.message||"")})}),window.addEventListener("unhandledrejection",e=>{const t=es(e.reason);te({kind:"unhandled_rejection",name:t.name||"UnhandledRejection",message:ts(t.message||"")})}),window.addEventListener("pagehide",()=>nn()),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&Ye(!0)}))}function ca(e){const t=!!e;if(da=!0,t===ve){t&&Ye();return}if(!t){ve=!1,ot!=null&&(window.clearInterval(ot),ot=void 0),T=[],Te=[],Je(),Ne="",Xt=0,pe=0,Zt=!1,kt=!1;return}ve=!0,kt=!1,sn(),Te.length&&(T=[...Te,...T].slice(-be),Te=[]),Ne=tn(),Xt=Date.now(),te({kind:"session",name:"start",session_id:Ne}),re&&(te({kind:"tab_view",tab:re,from_tab:""}),pe=Date.now()),an(),ot=window.setInterval(()=>Ye(),en),Ye()}function on(e){const t=String(e||"").trim();if(!t)return;const s=Date.now();re&&re!==t?(pe&&te({kind:"tab_time",tab:re,duration_ms:Math.max(0,s-pe)}),te({kind:"tab_view",tab:t,from_tab:re}),pe=s):re||(te({kind:"tab_view",tab:t,from_tab:""}),pe=s),re=t}function pa(e){te({kind:"api_request",method:e.method||"GET",route:e.path||"/",status:Number(e.status)||0,duration_ms:Math.max(0,Number(e.duration_ms)||0)})}function S(e,t){let s="";if(!t.ok&&t.error!=null){const a=es(t.error);s=ts(a.message||a.name)}te({kind:"action",name:e,ok:!!t.ok,duration_ms:t.duration_ms==null?void 0:Math.max(0,Number(t.duration_ms)||0),message:s})}async function b(e,t={}){const{body:s,...a}=t,n={...a};s!=null&&(n.body=typeof s=="string"?s:JSON.stringify(s));const r=new Headers(n.headers||{});n.body&&!r.has("Content-Type")&&r.set("Content-Type","application/json"),n.headers=r;let i;const l=typeof performance<"u"?performance.now():Date.now();try{i=await fetch(e,n)}catch{throw new Error("Could not reach the app server.")}const d=(typeof performance<"u"?performance.now():Date.now())-l;pa({method:String(n.method||"GET").toUpperCase(),path:e,status:i.status,duration_ms:d});let p={};const g=await i.text();if(g)try{p=JSON.parse(g)}catch{p={}}if(!i.ok){if(i.status===401){const f=p?.error||"Your operator session has expired.";throw Rt(f),new la(f)}throw new Error(p?.error||`Request failed (${i.status})`)}return p}function Z(e,t){if(!t||t==="default")return e;const s=e.includes("?")?"&":"?";return`${e}${s}runner_id=${encodeURIComponent(t)}`}const h={async getRunners(){return b("/api/runners")},async createRunner(e,t="default"){return b("/api/runners",{method:"POST",body:{name:e,copy_from:t}})},async renameRunner(e,t){return b(`/api/runners/${encodeURIComponent(e)}`,{method:"PATCH",body:{name:t}})},async deleteRunner(e){return b(`/api/runners/${encodeURIComponent(e)}`,{method:"DELETE"})},async reorderQueue(e,t){return b(Z("/api/queue/order",t),{method:"POST",body:{order:e}})},async setFileEnabled(e,t,s){return b(Z("/api/queue/toggle",s),{method:"POST",body:{filename:e,enabled:t}})},async setFileMode(e,t,s,a){return b(Z("/api/queue/mode",s),{method:"POST",body:{filename:e,mode:t,...a?.importer?{importer:a.importer}:{},...a?.steps_mode?{steps_mode:a.steps_mode}:{}}})},async setStepParser(e,t,s,a){return h.setFileMode(e,"steps",s,{...a?{importer:a}:{},steps_mode:t})},async setGithubReadonly(e,t,s){return b(Z("/api/queue/github-readonly",s),{method:"POST",body:{filename:e,enabled:t}})},async setHandoffModel(e,t,s="",a){return b(Z("/api/queue/model",a),{method:"POST",body:{filename:e,model:t,engine:s}})},async setStepModel(e,t,s,a="",n){return b(Z("/api/queue/step-model",n),{method:"POST",body:{filename:e,step_key:t,model:s,engine:a}})},async patchQueueFile(e,t,s){return b(Z(`/api/queue/files/${encodeURIComponent(e)}`,s),{method:"PATCH",body:t})},async rescanQueue(e){return b(Z("/api/queue/rescan",e),{method:"POST",body:{}})},async createFile(e,t){return b("/api/files",{method:"POST",body:{filename:e,content:t}})},async updateFile(e,t){return b(`/api/files/${encodeURIComponent(e)}`,{method:"PUT",body:{content:t}})},async getFileContent(e){return b(`/api/files/${encodeURIComponent(e)}/content`)},async deleteFile(e){return b(`/api/files/${encodeURIComponent(e)}`,{method:"DELETE"})},async runFile(e,t){return b("/api/run/start",{method:"POST",body:{filenames:[e],...t?.stepParser?{step_parser:t.stepParser}:{},...t?.runnerId?{runner_id:t.runnerId}:{}}})},async startRun(e,t){return b("/api/run/start",{method:"POST",body:{...e?{filenames:e}:{},...t?{runner_id:t}:{}}})},async stopRun(){return b("/api/run/stop",{method:"POST"})},async retryRun(e,t,s=!1){return b("/api/run/retry",{method:"POST",body:{run_id:e,item_ids:t,whole:!!s}})},async decideApproval(e,t){return b("/api/run/approval",{method:"POST",body:{id:e,decision:t}})},async getTaskOutput(e,t,s=0,a=200*1024){const n=new URLSearchParams({offset:String(s),limit:String(a)});return b(`/api/runs/${e}/tasks/${encodeURIComponent(t)}/output?${n.toString()}`)},async stopTask(e,t){return b(`/api/runs/${e}/tasks/${encodeURIComponent(t)}/stop`,{method:"POST",body:{}})},async getSettings(e){const[t,s]=await Promise.all([b("/api/settings/schema"),b(Z("/api/settings",e))]);return{schema:t.schema,settings:s.settings,detected:s.detected,llama:s.llama,sandbox:s.sandbox,runner:s.runner}},async saveSettings(e,t){return b(Z("/api/settings",t),{method:"POST",body:e})},async getState(e){return b(Z("/api/state",e))},async getQueue(e){return{items:((await h.getState(e)).files||[]).map(a=>({filename:a.filename,title:a.title||a.filename,enabled:!!a.enabled,position:a.position??0,lastRun:a.last_run?{run_id:a.last_run.run_id,status:a.last_run.status,note:a.last_run.note,finished_at:a.last_run.finished_at}:void 0,changedSinceRun:!!a.changed_since_run,githubReadonly:!!a.github_readonly,mode:a.mode==="steps"?"steps":"single",stepsMode:a.mode==="steps",stepsImporter:a.steps_importer||"markdown-tasks",stepParser:a.steps_mode||"auto",runnerId:a.runner_id,model:a.model||"",modelEngine:a.model_engine||"",stepModels:a.step_models&&typeof a.step_models=="object"?a.step_models:{}}))}},async getFileSteps(e,t){const s=t&&t!=="auto"?`?mode=${encodeURIComponent(t)}`:"";return((await b(`/api/files/${encodeURIComponent(e)}/steps${s}`)).tasks||[]).map(n=>({index:n.index,title:n.title,key:n.key,kind:n.kind,completed:!!n.completed,start_line:n.start_line,end_line:n.end_line,section:n.section,excerpt:n.excerpt}))},async getRunner(){const t=(await h.getState()).runner;return t?{runs:[{id:String(t.id||0),name:t.name||"Running",status:t.state||"idle"}]}:{runs:[]}},async getHistory(){return{history:((await b("/api/history?limit=100")).runs||[]).map(t=>({id:String(t.id),name:t.runner_name?`${t.runner_name} · ${t.command_template||""}`.trim():t.command_template||"",createdAt:t.started_at||"",status:t.status||t.state||""}))}},async getHistoryRuns(e=100){return b(`/api/history?limit=${Math.max(1,Math.min(500,Math.trunc(e)))}`)},async getHistoryRun(e,t=!1){return b(`/api/history/${e}${t?"?lazy=1":""}`)},async getHistoryItemLogs(e,t){return b(`/api/history/${e}/items/${t}/logs`)},async deleteHistoryRun(e){return b(`/api/history/${e}`,{method:"DELETE"})},async clearHistoryRuns(){return b("/api/history",{method:"DELETE"})},async getModels(){return{models:((await b("/api/models")).models||[]).map(t=>({id:t.path||"",name:t.name||"",provider:"local",enabled:!!t.enabled}))}},async getGgufModels(){return b("/api/models")},async getModelSources(){return b("/api/model-sources")},async searchModelSource(e,t={}){const s=new URLSearchParams;t.q&&s.set("q",t.q),t.sort&&s.set("sort",t.sort),t.skip!=null&&s.set("skip",String(t.skip)),t.limit!=null&&s.set("limit",String(t.limit));const a=s.toString();return b(`/api/model-sources/${encodeURIComponent(e)}/search${a?"?"+a:""}`)},async getModelSourceDetail(e,t){const s=String(t).split("/").map(a=>encodeURIComponent(a)).join("/");return b(`/api/model-sources/${encodeURIComponent(e)}/models/${s}`)},async downloadModel(e,t,s){return b(`/api/model-sources/${encodeURIComponent(e)}/download`,{method:"POST",body:{repo_id:t,filename:s}})},async cancelModelDownload(e){return b(`/api/model-sources/${encodeURIComponent(e)}/download/cancel`,{method:"POST"})},async getModelDownloads(){return b("/api/downloads")},async deleteModelDownload(e){return b("/api/downloads",{method:"DELETE",body:{path:e}})},async getPlugins(){return b("/api/plugins")},async reloadPlugins(){return b("/api/plugins/reload",{method:"POST"})},async enablePlugin(e,t){return b(`/api/plugins/${encodeURIComponent(e)}/enable`,{method:"POST",body:{enabled:t}})},async savePluginConfig(e,t){return b(`/api/plugins/${encodeURIComponent(e)}/config`,{method:"POST",body:t})},async runPluginAction(e,t){return b(`/api/plugins/${encodeURIComponent(e)}/action`,{method:"POST",body:{action:t}})},async testPlugin(e,t){return b(`/api/plugins/${encodeURIComponent(e)}/test`,{method:"POST",body:t})},async previewImporter(e,t){return b(`/api/importers/${encodeURIComponent(e)}/preview`,{method:"POST",body:t})},async addImporter(e,t){return b(`/api/importers/${encodeURIComponent(e)}/add`,{method:"POST",body:t})},async addImporterSubsteps(e,t){return b(`/api/importers/${encodeURIComponent(e)}/add-substeps`,{method:"POST",body:t})},async fetchImporter(e,t){return b(`/api/importers/${encodeURIComponent(e)}/fetch`,{method:"POST",body:{url:t}})},async getModelProfiles(){return b("/api/model-profiles")},async saveModelProfile(e,t){return b("/api/model-profiles",{method:"POST",body:{name:e,profile:t}})},async deleteModelProfile(e){return b(`/api/model-profiles/${encodeURIComponent(e)}`,{method:"DELETE"})},async getOpenCodeModels(e=!1){let t;const s=typeof performance<"u"?performance.now():Date.now();try{t=await fetch("/api/opencode/models"+(e?"?refresh=1":""))}catch{throw new Error("Could not reach the app server.")}pa({method:"GET",path:"/api/opencode/models",status:t.status,duration_ms:(typeof performance<"u"?performance.now():Date.now())-s});let a={};try{a=await t.json()}catch{a={}}if(t.status===401){const n=a?.error||"Your operator session has expired.";throw Rt(n),new la(n)}if(!t.ok&&!a.error)throw new Error(a?.error||`Request failed (${t.status})`);return a},async getLocalApiModels(e,t){return b("/api/localapi/models",{method:"POST",body:{base_url:e,api_key:t}})},async getLlamaStatus(){return b("/api/llama/status")},async previewLlamaCommand(e){return b("/api/llama/preview",{method:"POST",body:e})},async llamaStart(e){return b("/api/llama/start",{method:"POST",body:{model_path:e}})},async llamaStop(){return b("/api/llama/stop",{method:"POST"})},async getLlamaInstallOptions(e=!1){return b("/api/llama/install-options"+(e?"?refresh=1":""))},async getLlamaInstallStatus(){return b("/api/llama/install/status")},async startLlamaInstall(e){return b("/api/llama/install",{method:"POST",body:{variant:e}})},async cancelLlamaInstall(){return b("/api/llama/install/cancel",{method:"POST"})},async getWorkspaceImport(){return b("/api/workspace/import")},async startWorkspaceImport(e,t){return b("/api/workspace/import",{method:"POST",body:{url:e,branch:t}})},async cancelWorkspaceImport(){return b("/api/workspace/import/cancel",{method:"POST"})},async restoreWorkspaceImportBackup(e){return b("/api/workspace/import/restore",{method:"POST",body:{path:e}})},async deleteWorkspaceImportBackup(e){return b("/api/workspace/import/delete",{method:"POST",body:{path:e}})},async getBackups(){return b("/api/backups")},async deleteBackups(e,t){const s={method:"DELETE"};return t&&(s.body={snapshots:t}),b(`/api/backups/${encodeURIComponent(e)}`,s)},async pruneBackups(){return b("/api/backups/prune",{method:"POST"})},async restoreBackup(e,t){return b(`/api/backups/${encodeURIComponent(e)}/restore`,{method:"POST",body:{snapshot:t,confirm:!0}})},async getSystem(){return b("/api/system")},async getSettingsValues(e){return(await b(Z("/api/settings",e))).settings||{}},async getPerformanceSummary(){return b("/api/performance/summary")},async resetPerformance(){return b("/api/performance/reset",{method:"POST"})},async exportPerformance(){return b("/api/performance/export")},async getDiagnosticsSummary(){return b("/api/diagnostics/summary")},async resetDiagnostics(){return b("/api/diagnostics/reset",{method:"POST",body:{}})},async exportDiagnostics(){return b("/api/diagnostics/export")}};var ln=Object.defineProperty,dn=Object.getOwnPropertyDescriptor,we=(e,t,s,a)=>{for(var n=a>1?void 0:a?dn(t,s):t,r=e.length-1,i;r>=0;r--)(i=e[r])&&(n=(a?i(t,s,n):i(n))||n);return a&&n&&ln(t,s,n),n};const Fs=["queue","runner","history","models","performance","settings"],ss={engine:"settings-engine",workspace:"settings-workspace",data:"settings-data",performance:"settings-performance",plugins:"settings-plugins",mcps:"settings-mcps",system:"settings-system",diagnostics:"settings-diagnostics"},Us=new Set(Object.values(ss));let ie=class extends O{constructor(){super(...arguments),this.tab="queue",this.collapsed=!1,this.perfEnabled=!1,this.settingsSection="settings-engine",this.historyRunId=null,this.sessionExpired=!1,this.sessionExpiredMessage="",this.lastHandledHash="",this.routeReady=!1,this._onLocationChange=()=>{if(!this.routeReady)return;const e=this._parseHash(),t=e.tab==="performance"&&!this.perfEnabled?{tab:"queue"}:e,s=this._hashFor(t),a=this._hashFor({tab:this.tab,section:this.settingsSection,runId:this.historyRunId});window.location.hash===s&&a===s||this._syncFromLocation()},this._onSessionExpired=e=>{this.sessionExpired=!0,this.sessionExpiredMessage=e.detail?.message||"The operator session is no longer valid. Open the fresh first-run URL printed in the terminal."},this._reloadSession=()=>{window.location.reload()},this._openCheckin=()=>{window.location.assign("/")}}connectedCallback(){super.connectedCallback(),window.addEventListener("hashchange",this._onLocationChange),window.addEventListener("popstate",this._onLocationChange),window.addEventListener("session-expired",this._onSessionExpired)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("hashchange",this._onLocationChange),window.removeEventListener("popstate",this._onLocationChange),window.removeEventListener("session-expired",this._onSessionExpired)}_parseHash(e=window.location.hash){let t=String(e||"").replace(/^#\/?/,"");try{t=decodeURIComponent(t)}catch{}const s=t.split("/").filter(Boolean);let a=s[0]||"queue";if(a==="plugins"&&(a="settings",s.splice(0,1,"settings","plugins")),!Fs.includes(a))return{tab:"queue"};if(a==="history"){const n=s[1]||"",r=/^\d+$/.test(n)?Number(n):null;return{tab:"history",runId:r&&r>0?r:null}}if(a==="settings"){const n=(s[1]||"").trim();return{tab:"settings",section:Us.has(n)?n:ss[n]||"settings-engine"}}return{tab:a}}_targetToRoute(e){if(typeof e=="string")return this._parseHash("#"+e);const t=e?.tab;if(!Fs.includes(t))return{tab:"queue"};const s=t;if(s==="settings"){const a=String(e.section||"settings-engine"),n=Us.has(a)?a:ss[a]||"settings-engine";return{tab:s,section:n}}if(s==="history"){const a=Number(e.runId);return{tab:s,runId:Number.isFinite(a)&&a>0?a:null}}return{tab:s}}_hashFor(e){return e.tab==="history"&&e.runId?`#history/${e.runId}`:e.tab==="settings"&&e.section&&e.section!=="settings-engine"?`#settings/${e.section.replace(/^settings-/,"")}`:`#${e.tab}`}_applyRoute(e){this.tab=e.tab,on(e.tab),e.tab==="history"?this.historyRunId=e.runId??null:this.historyRunId=null,e.tab==="settings"&&(this.settingsSection=e.section||"settings-engine");const t=this._hashFor(e);this.lastHandledHash=t}async _confirmLeaveSettings(e){if(this.tab!=="settings"||e==="settings")return!0;const t=this.renderRoot.querySelector("settings-panel");return t&&typeof t.confirmLeave=="function"?!!await t.confirmLeave():!0}async _syncFromLocation(){const e=this._parseHash();let t=e.tab==="performance"&&!this.perfEnabled?{tab:"queue"}:e;const s=this._hashFor(t);if(!await this._confirmLeaveSettings(t.tab)){const a=this._hashFor({tab:this.tab,section:this.settingsSection,runId:this.historyRunId});window.history.replaceState({},"",a),this.lastHandledHash=a;return}s!==window.location.hash&&window.history.replaceState({},"",s),this._applyRoute(t)}async firstUpdated(){let e={};try{e=await h.getSettingsValues(),this.perfEnabled=!!e.perf_enabled,ca(!!e.diagnostics_enabled)}catch{}const t=this._parseHash(),s=t.tab==="performance"&&!this.perfEnabled?{tab:"queue"}:t;this._applyRoute(s),this.routeReady=!0;const a=this._hashFor(s);window.location.hash!==a&&window.history.replaceState({},"",a),this.lastHandledHash=a}_onPerfEnabledChanged(e){const t=!!e.detail;this.perfEnabled=t,!t&&this.tab==="performance"&&this._select("queue")}toggleTheme(){const e=document.documentElement,s=(e.getAttribute("data-theme")||"light")==="dark"?"light":"dark";e.setAttribute("data-theme",s);try{localStorage.setItem("theme",s)}catch{}}toggleSidebar(){this.collapsed=!this.collapsed}async _select(e){let t=this._targetToRoute(e);if(t.tab==="performance"&&!this.perfEnabled&&(t={tab:"queue"}),!await this._confirmLeaveSettings(t.tab))return;const s=this._hashFor(t),a=this._hashFor({tab:this.tab,section:this.settingsSection,runId:this.historyRunId}),n=t.tab===this.tab&&(t.tab!=="settings"||t.section===this.settingsSection)&&(t.tab!=="history"||(t.runId??null)===(this.historyRunId??null));this._applyRoute(t),s!==window.location.hash?window.history.pushState({tab:t.tab},"",s):s!==a&&window.history.replaceState({tab:t.tab},"",s),this.lastHandledHash=s,n&&t.tab==="history"&&t.runId}render(){return o`
      <div
        class="shell"
        @navigate-tab=${e=>this._select(e.detail)}
        @perf-enabled-changed=${e=>this._onPerfEnabledChanged(e)}
      >
        <aside class="sidebar ${this.collapsed?"collapsed":""}">
          <div class="sidebar-header">
            <img class="logo" src="/logo-96.png" alt="">
            <div class="brand">Handoff</div>
            <div class="actions">
              <button @click=${this.toggleTheme} title="Toggle theme">Theme</button>
              <button @click=${this.toggleSidebar} title=${this.collapsed?"Expand sidebar":"Collapse sidebar"} aria-label=${this.collapsed?"Expand sidebar":"Collapse sidebar"} aria-expanded=${!this.collapsed}>≡</button>
            </div>
          </div>
          <side-nav .value=${this.tab} .perfEnabled=${this.perfEnabled} ?collapsed=${this.collapsed} @select=${e=>this._select(e.detail)}></side-nav>
        </aside>
        <div class="main-col">
          <main class="content">
            ${this.tab==="queue"?o`<queue-panel></queue-panel>`:c}
            ${this.tab==="runner"?o`<runner-panel></runner-panel>`:c}
            ${this.tab==="history"?o`<history-panel .initialRunId=${this.historyRunId}></history-panel>`:c}
            ${this.tab==="models"?o`<models-panel></models-panel>`:c}
            ${this.tab==="performance"?o`<performance-panel></performance-panel>`:c}
            ${this.tab==="settings"?o`<settings-panel .initialSection=${this.settingsSection}></settings-panel>`:c}
          </main>
          <modal-dialog></modal-dialog>
          <toast-notif></toast-notif>
        </div>
      </div>
      ${this.sessionExpired?o`
            <div class="session-backdrop" role="alertdialog" aria-modal="true" aria-labelledby="sessionExpiredTitle" aria-describedby="sessionExpiredBody">
              <div class="session-card">
                <h2 id="sessionExpiredTitle">Operator session expired</h2>
                <p id="sessionExpiredBody">
                  Your browser session is no longer authorized, so live updates and actions have
                  stopped. Open the fresh first-run URL printed in the terminal where Handoff Runner
                  is running, or restart the app to print a new one. Nothing is lost — running
                  processes continue on the server.
                </p>
                ${this.sessionExpiredMessage?o`<p><code>${this.sessionExpiredMessage}</code></p>`:c}
                <div class="session-actions">
                  <button type="button" @click=${this._reloadSession}>Reload</button>
                  <button type="button" class="primary" @click=${this._openCheckin}>Open check-in page</button>
                </div>
              </div>
            </div>
          `:c}
    `}};ie.styles=[Xa,W`
    :host { display:block; height:100vh; }
    .shell { display:flex; flex-direction:row; height:100%; }
    .sidebar {
      width:240px;
      background:var(--surface);
      border-right:1px solid var(--border);
      display:flex; flex-direction:column;
      transition:width 200ms var(--ease);
    }
    .sidebar.collapsed { width:72px; }
    .sidebar-header {
      display:flex; align-items:center; gap:12px;
      padding:12px 16px; border-bottom:1px solid var(--border);
    }
    .sidebar-header .brand { font-weight:600; white-space:nowrap; }
    .sidebar-header .logo { width:28px; height:28px; flex-shrink:0; }
    .sidebar-header .actions { margin-left:auto; display:flex; gap:8px; }
    .sidebar-header .actions button { background:transparent; border:1px solid var(--border); padding:4px 8px; border-radius:6px; cursor:pointer; color:inherit; font:inherit; }
    .sidebar.collapsed .sidebar-header {
      flex-direction:column; align-items:center; gap:8px; padding:10px 6px;
    }
    .sidebar.collapsed .brand { display:block; font-size:12px; }
    .sidebar.collapsed .actions { margin-left:0; flex-direction:column; width:100%; gap:6px; }
    .sidebar.collapsed .actions button { width:100%; padding:4px 0; font-size:11px; text-align:center; }
    .main-col { flex:1; display:flex; flex-direction:column; min-width:0; }
    .content { flex:1; overflow:auto; }
    .session-backdrop {
      position:fixed; inset:0; z-index:2000;
      background:rgba(0,0,0,.5);
      display:flex; align-items:center; justify-content:center; padding:24px;
    }
    .session-card {
      width:min(500px, 100%);
      background:var(--surface, var(--bg));
      color:var(--text);
      border:1px solid var(--border);
      border-radius:14px;
      padding:22px;
      box-shadow:0 24px 80px rgba(0,0,0,.42);
      display:grid; gap:12px;
    }
    .session-card h2 { margin:0; font-size:20px; }
    .session-card p { margin:0; color:var(--text-secondary); line-height:1.55; font-size:13px; }
    .session-card code { font-family:ui-monospace, monospace; font-size:12px; }
    .session-actions { display:flex; justify-content:flex-end; gap:8px; flex-wrap:wrap; margin-top:4px; }
    .session-actions button {
      padding:8px 13px; border:1px solid var(--border); border-radius:8px;
      background:var(--bg); color:var(--text); cursor:pointer; font:inherit; font-size:13px;
    }
    .session-actions button.primary {
      background:var(--accent); border-color:var(--accent); color:white;
    }
  `];we([m()],ie.prototype,"tab",2);we([m()],ie.prototype,"collapsed",2);we([m()],ie.prototype,"perfEnabled",2);we([m()],ie.prototype,"settingsSection",2);we([m()],ie.prototype,"historyRunId",2);we([m()],ie.prototype,"sessionExpired",2);we([m()],ie.prototype,"sessionExpiredMessage",2);ie=we([V("app-shell")],ie);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const cn={CHILD:2},pn=e=>(...t)=>({_$litDirective$:e,values:t});class un{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,s,a){this._$Ct=t,this._$AM=s,this._$Ci=a}_$AS(t,s){return this.update(t,s)}update(t,s){return this.render(...s)}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class as extends un{constructor(t){if(super(t),this.it=c,t.type!==cn.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===c||t==null)return this._t=void 0,this.it=t;if(t===Me)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;const s=[t];return s.raw=s,this._t={_$litType$:this.constructor.resultType,strings:s,values:[]}}}as.directiveName="unsafeHTML",as.resultType=1;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class ns extends as{}ns.directiveName="unsafeSVG",ns.resultType=2;const $e=pn(ns);var hn=Object.defineProperty,gn=Object.getOwnPropertyDescriptor,Dt=(e,t,s,a)=>{for(var n=a>1?void 0:a?gn(t,s):t,r=e.length-1,i;r>=0;r--)(i=e[r])&&(n=(a?i(t,s,n):i(n))||n);return a&&n&&hn(t,s,n),n};const js=[{id:"queue",label:"Queue",icon:"queue"},{id:"runner",label:"Runner",icon:"runner"},{id:"history",label:"History",icon:"history"},{id:"models",label:"Models",icon:"models"},{id:"performance",label:"Performance",icon:"performance"},{id:"settings",label:"Settings",icon:"settings"}];function fn(e){switch(e){case"queue":return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h10"/></svg>';case"runner":return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>';case"history":return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 16 14"/></svg>';case"models":return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>';case"performance":return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 17 9 11 13 15 21 7"/><polyline points="14 7 21 7 21 14"/></svg>';case"settings":return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.09a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';default:return""}}let je=class extends O{constructor(){super(...arguments),this.value="queue",this.perfEnabled=!1,this.active="queue"}updated(e){e.has("value")&&js.some(t=>t.id===this.value)&&(this.active=this.value)}_select(e){this.dispatchEvent(new CustomEvent("select",{detail:e,bubbles:!0,composed:!0}))}render(){return o`
      <nav aria-label="Main navigation">
        ${js.filter(e=>e.id!=="performance"||this.perfEnabled).map(e=>o`
          <button
            class=${this.active===e.id?"active":""}
            @click=${()=>this._select(e.id)}
            title=${e.label}
            aria-label=${e.label}
            aria-current=${this.active===e.id?"page":"false"}
          >
            <span class="icon">${$e(fn(e.icon))}</span>
            <span class="label">${e.label}</span>
          </button>
        `)}
      </nav>
    `}};je.styles=W`
    :host { display:block; }
    nav { display:flex; flex-direction:column; gap:4px; padding:8px 0; }
    button {
      display:flex; align-items:center; gap:12px;
      width:100%; padding:10px 16px;
      background:transparent; border:none; color:var(--text);
      border-radius:8px; cursor:pointer; text-align:left;
      font:inherit;
    }
    button { transition:background .16s var(--ease, ease), color .16s var(--ease, ease); }
    button:hover { background:var(--surface-2); }
    button:focus-visible { outline:2px solid var(--accent); outline-offset:-2px; }
    button.active { background:var(--accent-soft); color:var(--accent); }
    .icon { width:20px; height:20px; display:inline-block; flex:none; }
    .icon svg { width:100%; height:100%; }
    :host([collapsed]) button { justify-content:center; padding:10px; }
    :host([collapsed]) .label { display:none; }
  `;Dt([G({type:String})],je.prototype,"value",2);Dt([G({type:Boolean})],je.prototype,"perfEnabled",2);Dt([m()],je.prototype,"active",2);je=Dt([V("side-nav")],je);const R=e=>{const t=Number(e)||0;return t<1024?t+" B":t<1048576?(t/1024).toFixed(1)+" KB":t<1073741824?(t/1048576).toFixed(1)+" MB":t<1099511627776?(t/1073741824).toFixed(1)+" GB":(t/1099511627776).toFixed(1)+" TB"},Re=e=>{if(!e)return"—";const t=new Date(e);if(Number.isNaN(t.getTime()))return"—";const s=(Date.now()-t.getTime())/1e3;if(s<45)return"just now";if(s<3600)return Math.max(1,Math.round(s/60))+"m ago";if(s<86400)return Math.round(s/3600)+"h ago";if(s<604800)return Math.round(s/86400)+"d ago";const a={month:"short",day:"numeric"};return t.getFullYear()!==new Date().getFullYear()&&(a.year="numeric"),t.toLocaleDateString(void 0,a)},Le=e=>{if(!e)return"—";const t=new Date(e);return Number.isNaN(t.getTime())?"—":t.toLocaleString([],{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"})},xs=e=>e&&String(e).split("/").pop()||"",mn=e=>"'"+String(e).replace(/'/g,"'\\''")+"'",se=e=>{if(e==null||Number.isNaN(Number(e)))return"—";const t=Math.max(0,Math.round(Number(e)/1e3));if(t<60)return t+"s";const s=Math.floor(t/60);return s<60?s+"m "+t%60+"s":Math.floor(s/60)+"h "+t%60+"m"},xt=e=>{const t=Math.max(0,Math.round(Number(e)));return t>=1e6?(t/1e6).toFixed(1).replace(/\.0$/,"")+"m":t>=1e3?(t/1e3).toFixed(1).replace(/\.0$/,"")+"k":String(t)},ua=e=>{if(e==null||!Number.isFinite(Number(e)))return"00:00";const t=Math.floor(Math.max(0,Number(e))/1e3),s=Math.floor(t/3600),a=Math.floor(t%3600/60),n=t%60;return(s?String(s).padStart(2,"0")+":":"")+String(a).padStart(2,"0")+":"+String(n).padStart(2,"0")};var bn=Object.defineProperty,vn=Object.getOwnPropertyDescriptor,he=(e,t,s,a)=>{for(var n=a>1?void 0:a?vn(t,s):t,r=e.length-1,i;r>=0;r--)(i=e[r])&&(n=(a?i(t,s,n):i(n))||n);return a&&n&&bn(t,s,n),n};const xn={refresh:'<path d="M20 11.5a8 8 0 1 1-2.4-5.7"/><path d="M20 4v5.2h-5.2"/>',trash:'<path d="M4 7h16M9.5 7V5h5v2M18 7l-1 13H7L6 7"/><path d="M10 11v5M14 11v5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>'};function Ft(e){return $e('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(xn[e]||"")+"</svg>")}function lt(e,t="info"){window.dispatchEvent(new CustomEvent("toast",{detail:{message:e,type:t},bubbles:!0,composed:!0}))}function Pe(e){return e==null||Number.isNaN(Number(e))?"—":Math.round(Number(e))+"%"}function yn(e){return e==null||Number.isNaN(Number(e))?"—":Number(e).toFixed(1)+" W"}function rs(e){return e==null||Number.isNaN(Number(e))?"—":Number(e).toFixed(0)+" °C"}function qs(e){return e==null||Number.isNaN(Number(e))?"—":R(e)+"/s"}function Hs(e){if(e==null||Number.isNaN(Number(e)))return"—";const t=Number(e);return t>0&&t<1?Math.round(t*1e3)+" ms":se(t*1e3)}function Ws(e){return e==null||!Number.isFinite(Number(e))?"—":xt(e)+" tok"}function wn(e){if(e==null||Number.isNaN(Number(e)))return"—";const t=Number(e);return t<1e3?Math.round(t)+" ms":se(t)}function $n(e){if(!e)return"—";const t=new Date(e);return Number.isNaN(t.getTime())?"—":t.toLocaleString([],{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}const _n=[{key:"cpu",label:"System CPU",format:Pe},{key:"rss",label:"App RAM",format:R},{key:"gpu",label:"GPU",format:Pe},{key:"power",label:"GPU power",format:yn},{key:"cpu_temp",label:"CPU temp",format:rs},{key:"gpu_temp",label:"GPU temp",format:rs},{key:"disk_read",label:"Disk read",format:qs},{key:"disk_write",label:"Disk write",format:qs},{key:"kv_cache",label:"KV cache",format:Pe},{key:"gpu_mem_used",label:"VRAM Used",format:R}];function kn(e){const t=(e||[]).map((r,i)=>[i,Number(r)]).filter(([,r])=>r!=null&&Number.isFinite(r));if(t.length<2)return null;let s=Math.min(...t.map(r=>r[1])),a=Math.max(...t.map(r=>r[1]));a-s<1e-9&&(a=s+1,s=Math.max(0,s-1));const n=Math.max(1,(e||[]).length-1);return t.map(([r,i])=>{const l=r/n*100,d=30-(i-s)/(a-s)*28;return l.toFixed(2)+","+d.toFixed(2)}).join(" ")}function Sn(e){return $e('<svg class="perf-spark-svg" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true"><polyline points="'+e+'" vector-effect="non-scaling-stroke" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"></polyline></svg>')}function En(e){const t=(e||[]).map((l,d)=>[d,Number(l)]).filter(([,l])=>l!=null&&Number.isFinite(l));if(t.length<2)return null;let s=Math.min(...t.map(l=>l[1])),a=Math.max(...t.map(l=>l[1]));a-s<1e-9&&(a=s+1,s=Math.max(0,s-1));const n=a-s;s-=n*.1,a+=n*.1;const r=Math.max(1,(e||[]).length-1);return{points:t.map(([l,d])=>{const p=l/r*100,g=30-(d-s)/(a-s)*28;return p.toFixed(2)+","+g.toFixed(2)}).join(" "),min:s,max:a}}function Cn(e){return $e('<svg class="perf-chart-svg" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true"><polyline points="'+e+'" vector-effect="non-scaling-stroke" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"></polyline></svg>')}let ae=class extends O{constructor(){super(...arguments),this.summary=null,this.settings={},this.llama={},this.error="",this.loaded=!1,this.busy={},this.resetOpen=!1,this.resetPending=!1,this.requestId=0,this._onVisibilityChange=()=>{document.hidden||this._poll()},this._refresh=async()=>{if(!this._busy("refresh")){this._setBusy("refresh",!0);try{await Promise.allSettled([this._loadSettings(),this._loadLlamaStatus(),this._loadSummary()])}finally{this._setBusy("refresh",!1)}}},this._exportPerformance=async()=>{if(!this._busy("export")){this._setBusy("export",!0);try{const e=await h.exportPerformance(),t=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),s=URL.createObjectURL(t),a=document.createElement("a");a.href=s,a.download="handoff-performance.json",document.body.appendChild(a),a.click(),a.remove(),window.setTimeout(()=>URL.revokeObjectURL(s),1e3),lt("Performance history exported.","success")}catch(e){lt(e?.message||"Could not export performance history.","error")}finally{this._setBusy("export",!1)}}},this._openReset=()=>{this.resetOpen=!0,this.resetPending=!1,this.updateComplete.then(()=>{this.renderRoot.querySelector("[data-focus-cancel]")?.focus()})},this._closeReset=()=>{this.resetPending||(this.resetOpen=!1,this.resetPending=!1)},this._confirmReset=async()=>{if(!this.resetPending){this.resetPending=!0;try{const e=await h.resetPerformance();this.summary=e.summary||null,this.error="",this.resetOpen=!1,this.resetPending=!1,lt("Performance history reset.","success")}catch(e){this.resetPending=!1,lt(e?.message||"Could not reset performance history.","error")}}},this._onWindowKey=e=>{this.resetOpen&&e.key==="Escape"&&(e.preventDefault(),this._closeReset())}}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._onWindowKey),document.addEventListener("visibilitychange",this._onVisibilityChange)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._onWindowKey),document.removeEventListener("visibilitychange",this._onVisibilityChange),this.pollTimer&&(window.clearInterval(this.pollTimer),this.pollTimer=void 0)}async firstUpdated(){await Promise.allSettled([this._loadSettings(),this._loadLlamaStatus(),this._loadSummary()]),this._startPolling()}_busy(e){return!!this.busy[e]}_setBusy(e,t){!!this.busy[e]!==t&&(this.busy={...this.busy,[e]:t})}_startPolling(){this.pollTimer||(this.pollTimer=window.setInterval(()=>this._poll(),4e3))}async _poll(){document.hidden||await Promise.allSettled([this._loadSummary(),this._loadLlamaStatus()])}async _loadSettings(){try{this.settings=await h.getSettingsValues()}catch{}}async _loadLlamaStatus(){try{this.llama=await h.getLlamaStatus()}catch{}}async _loadSummary(){const e=++this.requestId;try{const t=await h.getPerformanceSummary();if(e!==this.requestId)return;if(!t||!t.enabled){this.summary=null,this.error="",this.loaded=!0,this.dispatchEvent(new CustomEvent("perf-enabled-changed",{detail:!1,bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("navigate-tab",{detail:"queue",bubbles:!0,composed:!0}));return}this.summary=t,this.error="",this.loaded=!0}catch(t){if(e!==this.requestId)return;this.error=t?.message||"Could not load performance data.",this.loaded=!0}}_goToHistory(e){e.preventDefault();const t=e.currentTarget,s=Number(t?.dataset?.perfRun);this.dispatchEvent(new CustomEvent("navigate-tab",{detail:Number.isFinite(s)&&s>0?{tab:"history",runId:s}:"history",bubbles:!0,composed:!0}))}_statusText(){return this.error?"Unavailable":this.summary?this.summary.enabled===!1?"Off":this.summary.status?.running?"Collecting":"Paused":this.loaded?"Paused":"Starting…"}_subText(){if(this.error)return this.error;if(this.summary?.error)return String(this.summary.error);const e=this.summary?.status?.last_error;return e?"Sampler warning: "+e:"Live app, AI, and host metrics from the background sampler."}_renderStats(){const e=this.summary?.live||{},t=this.summary?.averages||{},s=!!this.summary,a=Pe(e.cpu_pct),n=s?t.cpu_pct==null?"System-wide busy time":"15m avg "+Pe(t.cpu_pct)+" · load "+(e.load1==null?"—":Number(e.load1).toFixed(2)):"Waiting for the first sample",r=e.rss_bytes==null?"—":R(e.rss_bytes),i=s?t.peak_rss_bytes==null?"App process tree":"15m peak "+R(t.peak_rss_bytes)+" · "+(e.threads==null?"—":e.threads)+" threads":"—",l=Number(e.ai_processes)>0||Number(e.ai_rss_bytes)>0,d=l?R(e.ai_rss_bytes||0):"—",p=s?l?(e.ai_processes==null?0:e.ai_processes)+" processes · "+Pe(e.ai_cpu_pct)+" CPU":"No AI processes running":"—",g=e.gpu_mem_used!=null&&e.gpu_mem_total?R(e.gpu_mem_used)+" / "+R(e.gpu_mem_total):"GPU memory unavailable",f=e.gpu_util==null?"—":Pe(e.gpu_util),u=s?g+" · "+(e.gpu_temp_c==null?"—":rs(e.gpu_temp_c)):"—";return o`
      <div class="perf-stats" id="perfStats">
        <div class="perf-stat">
          <span class="perf-stat-label">System CPU</span>
          <strong id="perfCpu">${a}</strong>
          <span class="perf-stat-sub" id="perfCpuSub">${n}</span>
        </div>
        <div class="perf-stat">
          <span class="perf-stat-label">App memory</span>
          <strong id="perfRss">${r}</strong>
          <span class="perf-stat-sub" id="perfRssSub">${i}</span>
        </div>
        <div class="perf-stat">
          <span class="perf-stat-label">AI memory</span>
          <strong id="perfAiRss">${d}</strong>
          <span class="perf-stat-sub" id="perfAiRssSub">${p}</span>
        </div>
        <div class="perf-stat">
          <span class="perf-stat-label">GPU</span>
          <strong id="perfGpu">${f}</strong>
          <span class="perf-stat-sub" id="perfGpuSub">${u}</span>
        </div>
      </div>
    `}_renderSparks(){if(this.error)return o`<p class="muted">${this.error}</p>`;if(!this.summary)return o`<p class="muted">Waiting for samples…</p>`;const e=this.summary.series||{};return _n.map(t=>{const s=Array.isArray(e[t.key])?e[t.key]:[],a=s.filter(i=>i!=null&&Number.isFinite(Number(i))),n=a.length?a[a.length-1]:null,r=kn(s);return o`
        <div class="perf-spark-row">
          <span class="perf-spark-label">${t.label}</span>
          <span class="perf-spark-value">${t.format(n)}</span>
          <span class="perf-spark-plot">
            ${r?Sn(r):o`<span class="perf-spark-empty">not enough samples</span>`}
          </span>
        </div>
      `})}_renderVramChart(){if(!this.summary)return o`<p class="muted">Waiting for samples…</p>`;const e=this.summary.series||{},t=Array.isArray(e.gpu_mem_used)?e.gpu_mem_used:[];if(!t.length)return o`<p class="muted">Waiting for samples…</p>`;const s=En(t);return s?o`
      <span class="perf-chart-label perf-chart-min">${R(s.min)}</span>
      ${Cn(s.points)}
      <span class="perf-chart-label perf-chart-max">${R(s.max)}</span>
    `:o`<span class="perf-spark-empty">not enough samples</span>`}_renderModels(){if(!this.summary)return o`<p class="muted">No model timings yet.</p>`;const e=this.summary.models||[];return e.length?o`
      <div class="table-wrap">
        <table class="perf-table">
          <thead>
            <tr>
              <th>Model</th>
              <th>Runs</th>
              <th>OK</th>
              <th>Avg time</th>
              <th>Speed</th>
              <th>Peak ctx</th>
              <th>TTFT</th>
              <th>Last used</th>
            </tr>
          </thead>
          <tbody>
            ${e.map(t=>{const s=Number(t.runs)||0,a=Number(t.success)||0,n=Number(t.failed)||0,r=a+n?Math.round(a/(a+n)*100)+"%":"—";return o`
                <tr>
                  <td><span class="perf-model-name">${t.model}</span></td>
                  <td>${s}</td>
                  <td>${r}</td>
                  <td>${Hs(t.avg_wall_s)}</td>
                  <td>
                    ${t.avg_tokens_per_second==null?"—":Math.round(Number(t.avg_tokens_per_second))+" tok/s"}
                  </td>
                  <td>${Ws(t.peak_context_tokens)}</td>
                  <td>${t.avg_ttft_ms==null?"—":wn(t.avg_ttft_ms)}</td>
                  <td>${Re(t.last_used)}</td>
                </tr>
              `})}
          </tbody>
        </table>
      </div>
    `:o`<p class="muted">No model timings yet. Run a handoff with the local AI or OpenCode.</p>`}_renderHealth(){if(!this.summary)return o`<p class="muted">Loading…</p>`;const e=this.summary.status||{},t=e.db||{},s=this.llama||{},a=s.state?s.state+(s.model?" · "+xs(String(s.model)):""):"—",n=[["Sampler",e.running?"Running":"Paused"],["Last sample",e.last_sample_at?Re(e.last_sample_at):"—"],["Samples stored",t.samples==null?"—":Number(t.samples).toLocaleString()],["Runs stored",t.runs==null?"—":Number(t.runs).toLocaleString()],["Database",t.bytes==null?"—":R(t.bytes)+" · perf.db"],["llama.cpp",a]];return e.last_error&&n.push(["Last warning",String(e.last_error)]),n.map(([r,i])=>o`<div class="perf-health-row"><span>${r}</span><strong>${i}</strong></div>`)}_renderRuns(){if(!this.summary)return o`<p class="muted">No tracked runs yet.</p>`;const e=this.summary.runs||[];return e.length?o`
      <div class="table-wrap">
        <table class="perf-table">
          <thead>
            <tr>
              <th>Run</th>
              <th>Finished</th>
              <th>Engine</th>
              <th>Result</th>
              <th>Time</th>
              <th>Peak RAM</th>
              <th>GPU mem</th>
              <th>Speed</th>
              <th>Peak ctx</th>
              <th>Models</th>
            </tr>
          </thead>
          <tbody>
            ${e.map(t=>{const s=(t.models||[]).map(n=>n.model).filter(Boolean),a=t.failed?o`<span class="perf-result is-failed">${t.failed} failed</span>`:t.cancelled?o`<span class="perf-result is-cancelled">${t.cancelled} cancelled</span>`:o`<span class="perf-result is-ok">${t.success||0} ok</span>`;return o`
                <tr>
                  <td>
                    <a
                      class="link-btn"
                      href=${"#history/"+Number(t.run_id)}
                      data-perf-run=${Number(t.run_id)}
                      @click=${this._goToHistory}
                    >#${Number(t.run_id)}</a>
                  </td>
                  <td>${$n(t.finished_at||t.started_at)}</td>
                  <td>${t.engine||"—"}</td>
                  <td>${a}</td>
                  <td>${Hs(t.wall_s)}</td>
                  <td>${t.peak_rss_bytes==null?"—":R(t.peak_rss_bytes)}</td>
                  <td>${t.peak_gpu_mem==null?"—":R(t.peak_gpu_mem)}</td>
                  <td>
                    ${t.tokens_per_second==null?"—":Math.round(Number(t.tokens_per_second))+" tok/s"}
                  </td>
                  <td>${Ws(t.peak_context_tokens)}</td>
                  <td>
                    <span class="perf-run-models">${s.join(", ")||"—"}</span>
                  </td>
                </tr>
              `})}
          </tbody>
        </table>
      </div>
    `:o`<p class="muted">No tracked runs yet. Enable tracking, then run the queue.</p>`}_renderResetModal(){return this.resetOpen?o`
      <div
        class="modal-backdrop"
        @mousedown=${e=>{e.target===e.currentTarget&&this._closeReset()}}
      >
        <div
          class="modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="perfModalTitle"
          tabindex="-1"
        >
          <div class="modal-head">
            <div>
              <h2 id="perfModalTitle">Reset performance history?</h2>
            </div>
            <button class="modal-close" type="button" aria-label="Close dialog" @click=${this._closeReset}>
              ${Ft("x")}
            </button>
          </div>
          <div class="modal-body">
            <p class="modal-text">
              Every sample, run summary, and model timing is deleted. This cannot be undone.
            </p>
          </div>
          <div class="modal-foot">
            <button
              class="btn btn-secondary"
              type="button"
              data-focus-cancel
              @click=${this._closeReset}
            >Cancel</button>
            <button
              class="btn btn-danger"
              type="button"
              ?disabled=${this.resetPending}
              @click=${this._confirmReset}
            >${this.resetPending?"Working…":"Reset history"}</button>
          </div>
        </div>
      </div>
    `:c}render(){const e=this.summary,t=e?.status||{},s=t.db||{},a=!!t.running&&!this.error,n=this._statusText(),r=this._subText(),i=[],l=Number(this.settings?.perf_sample_seconds)||0;l&&i.push("every "+l+"s"),t.last_sample_at&&i.push("last sample "+Re(t.last_sample_at)),s.samples&&i.push(Number(s.samples).toLocaleString()+" samples"),s.bytes&&i.push(R(s.bytes));const d=e?i.join(" · ")||"Waiting for samples…":"—",p=e?.totals?.today||{};let g="—";return e&&(g=p.runs?p.runs+" run"+(p.runs===1?"":"s")+" in the last 24h":"No runs tracked in the last 24h"),o`
      <div class="page-head">
        <div>
          <p class="eyebrow">Performance</p>
          <h1>Performance</h1>
          <p class="page-sub" id="perfSub">${r}</p>
        </div>
        <div class="page-head-actions">
          <span class="perf-status ${a?"is-live":"is-paused"}" id="perfStatusPill">
            <span class="perf-status-dot" aria-hidden="true"></span>
            <span id="perfStatusText">${n}</span>
          </span>
          <button
            class="btn btn-small btn-secondary"
            id="perfRefreshBtn"
            type="button"
            ?disabled=${this._busy("refresh")}
            @click=${this._refresh}
          >${Ft("refresh")}Refresh</button>
          <button
            class="btn btn-small btn-secondary"
            id="perfExportBtn"
            type="button"
            ?disabled=${this._busy("export")}
            @click=${this._exportPerformance}
          >${this._busy("export")?"Exporting…":"Export"}</button>
          <button
            class="btn btn-small btn-secondary"
            id="perfResetBtn"
            type="button"
            @click=${this._openReset}
          >${Ft("trash")}Reset</button>
        </div>
      </div>

      ${this._renderStats()}

      <section class="card perf-trends-card">
        <div class="card-head">
          <div>
            <h2>Last 15 minutes</h2>
            <p class="muted">Averaged per sample. Values refresh as the collector writes new rows.</p>
          </div>
          <span class="perf-window" id="perfSampleMeta">${d}</span>
        </div>
        <div class="perf-sparks" id="perfSparks">${this._renderSparks()}</div>
      </section>

      <section class="card perf-chart-card">
        <div class="card-head">
          <div>
            <h2>VRAM Usage</h2>
            <p class="muted">GPU memory usage over time</p>
          </div>
          <span class="perf-window" id="perfVramMeta">—</span>
        </div>
        <div class="perf-chart-container" id="perfVramChart">${this._renderVramChart()}</div>
      </section>

      <div class="perf-columns">
        <section class="card">
          <div class="card-head">
            <div>
              <h2>Models in use</h2>
              <p class="muted">Grouped from run records and per-step timings.</p>
            </div>
          </div>
          <div id="perfModels">${this._renderModels()}</div>
        </section>

        <section class="card">
          <div class="card-head">
            <div>
              <h2>Health</h2>
              <p class="muted">Sampler, storage, and the local model server.</p>
            </div>
          </div>
          <div class="perf-health" id="perfHealth">${this._renderHealth()}</div>
        </section>
      </div>

      <section class="card">
        <div class="card-head">
          <div>
            <h2>Run history</h2>
            <p class="muted">Per-run peaks and totals captured while the sampler was enabled.</p>
          </div>
          <span class="perf-window" id="perfHistoryMeta">${g}</span>
        </div>
        <div id="perfRuns">${this._renderRuns()}</div>
      </section>

      ${this._renderResetModal()}
    `}};ae.styles=W`
    :host {
      display: block;
      max-width: 1140px;
      margin: 0 auto;
      padding: 0 28px 88px;
    }
    *, *::before, *::after { box-sizing: border-box; }
    button { font: inherit; cursor: pointer; }
    h1, h2, p { margin: 0; }
    .muted { color: var(--text-secondary); }
    .page-head {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 24px;
      padding: 30px 0 22px;
      flex-wrap: wrap;
    }
    .eyebrow {
      font-size: 11.5px;
      font-weight: 650;
      letter-spacing: 0.09em;
      text-transform: uppercase;
      color: var(--accent);
      margin-bottom: 7px;
    }
    .page-head h1 {
      font-size: 27px;
      line-height: 1.15;
      font-weight: 700;
      letter-spacing: -0.035em;
    }
    .page-sub {
      margin-top: 6px;
      font-size: 13px;
      color: var(--text-secondary);
      max-width: 720px;
    }
    .page-head-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      flex: none;
    }
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      height: 40px;
      padding: 0 19px;
      border: 0;
      border-radius: 999px;
      font-size: 13.5px;
      font-weight: 600;
      letter-spacing: -0.01em;
      white-space: nowrap;
      transition: background 0.2s var(--ease), color 0.2s var(--ease),
        transform 0.15s var(--ease), box-shadow 0.2s var(--ease), opacity 0.2s;
      outline: none;
    }
    .btn svg { width: 15px; height: 15px; flex: none; }
    .btn:active { transform: scale(0.97); }
    .btn:focus-visible { box-shadow: 0 0 0 4px var(--accent-soft); }
    .btn:disabled { opacity: 0.38; pointer-events: none; }
    .btn-secondary { background: rgba(120, 120, 128, 0.13); color: var(--text); }
    .btn-secondary:hover { background: rgba(120, 120, 128, 0.2); }
    .btn-danger { background: var(--red-soft); color: var(--red); }
    .btn-danger:hover { background: rgba(255, 59, 48, 0.2); }
    .btn-small { height: 32px; padding: 0 13px; font-size: 12.5px; }
    .link-btn {
      border: 0;
      background: none;
      padding: 0;
      color: var(--accent);
      font-size: 11.5px;
      font-weight: 600;
      border-radius: 4px;
      text-decoration: none;
    }
    .link-btn:hover { opacity: 0.72; }

    .card {
      position: relative;
      min-width: 0;
      background: var(--surface-raised);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      box-shadow: var(--shadow-sm);
      backdrop-filter: saturate(160%) blur(24px);
      -webkit-backdrop-filter: saturate(160%) blur(24px);
      padding: 24px;
    }
    .card-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 18px;
      margin-bottom: 18px;
    }
    .card-head h2 { font-size: 19px; font-weight: 650; letter-spacing: -0.025em; }
    .card-head p { margin-top: 4px; font-size: 12.5px; }

    .perf-status {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 5px 11px;
      border: 1px solid var(--border);
      border-radius: 999px;
      background: var(--surface-2);
      font-size: 11.5px;
      font-weight: 600;
      letter-spacing: -0.005em;
      color: var(--text-secondary);
      white-space: nowrap;
    }
    .perf-status-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--text-tertiary);
    }
    .perf-status.is-live { color: var(--green); }
    .perf-status.is-live .perf-status-dot {
      background: var(--green-bright);
      box-shadow: 0 0 0 3px var(--green-soft);
      animation: perf-pulse 2.4s ease-in-out infinite;
    }
    @keyframes perf-pulse {
      50% { box-shadow: 0 0 0 5px rgba(52, 199, 89, 0.04); }
    }

    .perf-stats {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 14px;
      margin-bottom: 18px;
    }
    .perf-stat {
      display: flex;
      flex-direction: column;
      gap: 4px;
      min-width: 0;
      min-height: 104px;
      padding: 16px 18px;
      background: var(--surface-raised);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      box-shadow: var(--shadow-sm);
      backdrop-filter: saturate(160%) blur(24px);
      -webkit-backdrop-filter: saturate(160%) blur(24px);
    }
    .perf-stat-label {
      font-size: 10.5px;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--text-tertiary);
    }
    .perf-stat strong {
      font-size: 26px;
      font-weight: 650;
      letter-spacing: -0.03em;
      font-variant-numeric: tabular-nums;
    }
    .perf-stat-sub {
      margin-top: auto;
      font-size: 11.5px;
      line-height: 1.45;
      color: var(--text-secondary);
      overflow-wrap: anywhere;
    }

    .perf-trends-card { margin-bottom: 18px; }
    .perf-window {
      flex: none;
      font-size: 11.5px;
      color: var(--text-tertiary);
      white-space: nowrap;
    }
    .perf-sparks {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0 26px;
    }
    .perf-spark-row {
      display: grid;
      grid-template-columns: 92px 66px minmax(0, 1fr);
      align-items: center;
      gap: 10px;
      padding: 7px 0;
      border-top: 1px solid var(--border);
      min-width: 0;
    }
    .perf-spark-row:first-child,
    .perf-spark-row:nth-child(2) { border-top: 0; }
    .perf-spark-label { font-size: 11.5px; color: var(--text-secondary); }
    .perf-spark-value {
      font-size: 12px;
      font-weight: 600;
      text-align: right;
      font-variant-numeric: tabular-nums;
    }
    .perf-spark-plot { height: 32px; min-width: 0; color: var(--accent); opacity: 0.9; }
    .perf-spark-svg { display: block; width: 100%; height: 32px; }
    .perf-spark-empty { font-size: 10.5px; color: var(--text-tertiary); }

    .perf-columns {
      display: grid;
      grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
      gap: 18px;
      margin-bottom: 18px;
    }
    .perf-columns > * { min-width: 0; }
    .perf-health { display: flex; flex-direction: column; }
    .perf-health-row {
      display: flex;
      justify-content: space-between;
      gap: 14px;
      padding: 8px 0;
      border-top: 1px solid var(--border);
      font-size: 12px;
    }
    .perf-health-row:first-child { border-top: 0; }
    .perf-health-row span { color: var(--text-secondary); flex: none; }
    .perf-health-row strong {
      font-weight: 600;
      text-align: right;
      word-break: break-word;
      min-width: 0;
    }

    .table-wrap { overflow-x: auto; margin: 0 -4px; }
    .perf-table {
      width: 100%;
      min-width: 640px;
      border-collapse: collapse;
      font-size: 11.5px;
    }
    .perf-table th {
      padding: 0 10px 8px;
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-align: left;
      text-transform: uppercase;
      color: var(--text-tertiary);
      white-space: nowrap;
    }
    .perf-table td {
      padding: 9px 10px;
      border-top: 1px solid var(--border);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
    .perf-table th:first-child,
    .perf-table td:first-child { padding-left: 0; }
    .perf-table th:last-child,
    .perf-table td:last-child { padding-right: 0; }
    .perf-model-name { font-weight: 600; }
    .perf-run-models {
      display: inline-block;
      max-width: 260px;
      overflow: hidden;
      text-overflow: ellipsis;
      vertical-align: bottom;
    }
    .perf-result {
      display: inline-flex;
      align-items: center;
      padding: 2px 8px;
      border-radius: 999px;
      font-size: 10.5px;
      font-weight: 600;
    }
    .perf-result.is-ok { background: var(--green-soft); color: var(--green); }
    .perf-result.is-failed { background: var(--red-soft); color: var(--red); }
    .perf-result.is-cancelled { background: var(--surface-2); color: var(--text-secondary); }

    .perf-chart-card { margin-top: 16px; }
    .perf-chart-container {
      position: relative;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 4px;
    }
    .perf-chart-svg { flex: 1; height: 100%; width: 100%; }
    .perf-chart-label {
      position: absolute;
      font-size: 9px;
      color: var(--text-tertiary);
      white-space: nowrap;
    }
    .perf-chart-min { top: 2px; left: 0; }
    .perf-chart-max { top: 2px; right: 0; }

    .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 100;
      display: grid;
      place-items: center;
      padding: 24px;
      background: rgba(0, 0, 0, 0.28);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
    }
    .modal {
      width: min(620px, 100%);
      max-height: min(86vh, 860px);
      display: flex;
      flex-direction: column;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 24px;
      box-shadow: var(--shadow-lg);
      overflow: hidden;
      outline: none;
    }
    .modal-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 20px;
      padding: 22px 24px 0;
      flex: none;
    }
    .modal-head h2 { font-size: 19px; font-weight: 650; letter-spacing: -0.03em; line-height: 1.25; }
    .modal-close {
      width: 30px;
      height: 30px;
      display: grid;
      place-items: center;
      border: 0;
      border-radius: 50%;
      background: rgba(120, 120, 128, 0.13);
      color: var(--text-secondary);
      flex: none;
    }
    .modal-close:hover { background: rgba(120, 120, 128, 0.22); color: var(--text); }
    .modal-close svg { width: 14px; height: 14px; }
    .modal-body { padding: 20px 24px 6px; overflow-y: auto; flex: 1; min-height: 0; }
    .modal-body p.modal-text { font-size: 13.5px; line-height: 1.6; color: var(--text-secondary); }
    .modal-foot {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      flex-wrap: wrap;
      gap: 9px;
      padding: 16px 24px 20px;
      flex: none;
    }

    @media (max-width: 1080px) {
      .perf-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .perf-columns { grid-template-columns: minmax(0, 1fr); }
    }
    @media (max-width: 760px) {
      :host { padding: 0 14px 64px; }
      .page-head { flex-direction: column; align-items: flex-start; gap: 14px; padding: 22px 0 18px; }
      .page-head h1 { font-size: 24px; }
      .page-head-actions { width: 100%; flex-wrap: wrap; }
      .card { padding: 18px; }
      .perf-sparks { grid-template-columns: minmax(0, 1fr); gap: 0; }
      .perf-spark-row { grid-template-columns: 84px 62px minmax(0, 1fr); }
      .perf-spark-row:nth-child(2) { border-top: 1px solid var(--border); }
      .perf-table { min-width: 560px; }
    }
    @media (max-width: 480px) {
      .perf-stats { grid-template-columns: minmax(0, 1fr); }
      .perf-stat strong { font-size: 22px; }
    }
  `;he([m()],ae.prototype,"summary",2);he([m()],ae.prototype,"settings",2);he([m()],ae.prototype,"llama",2);he([m()],ae.prototype,"error",2);he([m()],ae.prototype,"loaded",2);he([m()],ae.prototype,"busy",2);he([m()],ae.prototype,"resetOpen",2);he([m()],ae.prototype,"resetPending",2);ae=he([V("performance-panel")],ae);const P={filesByRunner:new Map,activeRunnerId:"default",loading:!1,error:null,privateListeners:[],subscribe(e){return this.privateListeners.push(e),()=>{this.privateListeners=this.privateListeners.filter(t=>t!==e)}},setLoading(e){this.loading=e,this.privateListeners.forEach(t=>t())},setError(e){this.error=e,this.privateListeners.forEach(t=>t())},setFiles(e,t="default"){this.filesByRunner.set(t,e),this.privateListeners.forEach(s=>s())},getFiles(e){const t=e??this.activeRunnerId;return this.filesByRunner.get(t)??[]},setActiveRunner(e){this.activeRunnerId=e,this.privateListeners.forEach(t=>t())}};class Pn{constructor(t){this.listeners=new Set,this.current=t}get(){return this.current}set(t){const s=typeof t=="function"?t(this.current):t;Object.is(s,this.current)||(this.current=s,this._notify())}patch(t){this.set({...this.current,...t})}reset(t){this.set(t)}subscribe(t){return this.listeners.add(t),()=>{this.listeners.delete(t)}}_notify(){for(const t of[...this.listeners])try{t(this.current)}catch(s){console.error("Store listener failed",s)}}}function Mt(e){return new Pn(e)}const ha="hr-active-runner";function Rn(){try{return localStorage.getItem(ha)||"default"}catch{return"default"}}const Dn={runners:[],activeRunnerId:Rn(),loaded:!1,loading:!1,error:null,busy:{}},D=Mt(Dn);function Lt(e){try{localStorage.setItem(ha,e)}catch{}D.patch({activeRunnerId:e})}function dt(e=D.get()){return e.runners.find(t=>t.id===e.activeRunnerId)||null}async function ce(){const e=D.get();if(e.loading)return e.runners;D.patch({loading:!0,error:null});try{const t=await h.getRunners(),s=Array.isArray(t?.runners)?t.runners:[],n=s.some(r=>r.id===D.get().activeRunnerId)?D.get().activeRunnerId:"default";return n!==D.get().activeRunnerId&&Lt(n),D.patch({runners:s,loaded:!0,loading:!1,error:null}),s}catch(t){return D.patch({loaded:!0,loading:!1,error:t?.message||"Could not load runners."}),D.get().runners}}function ga(e){!D.get().runners.some(s=>s.id===e)&&e!=="default"||Lt(e)}async function Mn(e,t){if(D.get().busy.create)return null;D.patch({busy:{...D.get().busy,create:!0},error:null});try{const s=t||D.get().activeRunnerId||"default",a=await h.createRunner(e,s),n=Array.isArray(a?.runners)?a.runners:[];return D.patch({runners:n,activeRunnerId:a.runner.id,error:null}),Lt(a.runner.id),a.runner}catch(s){throw D.patch({error:s?.message||"Could not create runner."}),s}finally{D.patch({busy:{...D.get().busy,create:!1}})}}async function Ln(e,t){D.patch({error:null});try{const s=await h.renameRunner(e,t),a=Array.isArray(s?.runners)?s.runners:[];return D.patch({runners:a,error:null}),s.runner}catch(s){throw D.patch({error:s?.message||"Could not rename runner."}),s}}async function In(e){D.patch({error:null});try{const t=await h.deleteRunner(e),s=Array.isArray(t?.runners)?t.runners:[],a=D.get().activeRunnerId,n=a===e?"default":a;return D.patch({runners:s,activeRunnerId:n,error:null}),n!==a&&Lt(n),!0}catch(t){throw D.patch({error:t?.message||"Could not remove runner."}),t}}const An=["snapshot","status","approval","review","tool","context","item","log","log_partial","run","task_spawned","task_status","task_exit","task_output","llama","llama_log","llama_install","workspace_import","model_download","service","perf","alert"];function Vs(e){if(!e)return null;try{return JSON.parse(e)}catch{return e}}class Tn{constructor(t="/api/run/stream"){this.handlers=new Map,this.statusHandlers=new Set,this.status="idle",this.reconnectAttempts=0,this.shouldConnect=!1,this.url=t}getStatus(){return this.status}connect(){this.shouldConnect=!0,!this.source&&this._open()}disconnect(){if(this.shouldConnect=!1,this.reconnectTimer!=null&&(window.clearTimeout(this.reconnectTimer),this.reconnectTimer=void 0),this.reconnectAttempts=0,this.source){const t=this.source;this.source=void 0,t.close()}this._setStatus("disconnected")}close(){this.disconnect()}reconnect(){if(this.reconnectTimer!=null&&(window.clearTimeout(this.reconnectTimer),this.reconnectTimer=void 0),this.source){const t=this.source;this.source=void 0,t.close()}this.reconnectAttempts=0,this.shouldConnect=!0,this._open()}on(t,s){let a=this.handlers.get(t);return a||(a=new Set,this.handlers.set(t,a)),a.add(s),()=>{const n=this.handlers.get(t);n&&(n.delete(s),n.size===0&&this.handlers.delete(t))}}onStatus(t){return this.statusHandlers.add(t),t(this.status),()=>{this.statusHandlers.delete(t)}}_setStatus(t){if(this.status!==t){this.status=t;for(const s of[...this.statusHandlers])try{s(t)}catch(a){console.error("SSE status handler failed",a)}}}_open(){if(typeof EventSource>"u"){this._setStatus("disconnected");return}this._setStatus("connecting");let t;try{t=new EventSource(this.url)}catch{this._setStatus("disconnected"),this._scheduleReconnect();return}this.source=t,t.onopen=()=>{this.source===t&&(this.reconnectAttempts=0,this._setStatus("connected"))},t.onerror=()=>{this.source===t&&(this._setStatus("disconnected"),t.readyState===EventSource.CLOSED&&(this.source=void 0,t.close(),this._checkSession(),this._scheduleReconnect()))};for(const s of An)t.addEventListener(s,a=>{this.source===t&&this._dispatch(s,Vs(String(a.data??"")))});t.onmessage=s=>{this.source===t&&this._dispatch("message",Vs(String(s.data??"")))}}async _checkSession(){try{(await fetch("/api/state",{method:"HEAD",cache:"no-store"})).status===401&&Rt()}catch{}}_scheduleReconnect(){if(!this.shouldConnect||this.reconnectTimer!=null)return;const t=Math.min(3e4,1e3*2**Math.min(this.reconnectAttempts,5));this.reconnectAttempts+=1,this.reconnectTimer=window.setTimeout(()=>{this.reconnectTimer=void 0,this.shouldConnect&&!this.source&&this._open()},t)}_dispatch(t,s){const a=this.handlers.get(t);if(a)for(const n of[...a])try{n(s)}catch(r){console.error(`SSE handler for ${t} failed`,r)}window.dispatchEvent(new CustomEvent("app-sse",{detail:{event:t,data:s},bubbles:!1}))}}const ue=new Tn("/api/run/stream"),is=4e3,Gs=2e5,On={connection:"idle",state:"idle",lifecycle:"idle",operation:null,run:null,logs:[],partialLines:{},currentItemId:null,pendingApproval:null,pendingReview:null,commandReview:null,tasks:[],taskOutputs:{},context:null,toolItemId:null,toolEvent:null,seenSnapshot:!1,lastActiveItemId:null,busy:{},lastError:null},k=Mt(On),L=k;function xe(e,t){const s=k.get();!!s.busy[e]!==t&&k.patch({busy:{...s.busy,[e]:t}})}function os(e){return e.length>is?e.slice(-is):e}function Ge(e,t="info"){typeof window>"u"||window.dispatchEvent(new CustomEvent("toast",{detail:{message:e,type:t},bubbles:!0,composed:!0}))}function Nn(e,t){const s=String(t)+":";let a=!1;const n={};for(const[r,i]of Object.entries(e))r.startsWith(s)?a=!0:n[r]=i;return a?n:e}function fa(e,t){const s=e.pendingApproval?e.pendingApproval.id:null,a=t?t.id:null;return{pendingApproval:t,pendingReview:a!==s?null:e.pendingReview}}function ma(e,t={}){if(!e)return;const s=k.get(),a=s.run?s.run.id:null,n=String(e.state||"idle"),r=e.run??null,i=r?r.id:null,l=!!(r&&a!==null&&i!==a)||!!(r&&a===null),d=n==="running"&&!!r&&a!==i,p=Array.isArray(e.tasks)?e.tasks:s.tasks;let g=s.logs,f=s.partialLines;t.rebuildLogs?(g=os(Array.isArray(e.logs)?e.logs:[]),f={}):(d||l&&n==="running")&&(g=[],f={}),!t.rebuildLogs&&g.length===0&&Array.isArray(e.logs)&&e.logs.length&&(g=os(e.logs)),n==="idle"&&(f={});const u=fa(s,e.pending_approval??null);k.set({...s,state:n,lifecycle:String(e.lifecycle||n),operation:e.operation??null,run:r,logs:g,partialLines:f,currentItemId:e.current_item_id??null,pendingApproval:u.pendingApproval,pendingReview:u.pendingReview,tasks:p,taskOutputs:d?{}:s.taskOutputs,context:e.context??null,seenSnapshot:!0,lastActiveItemId:d?null:s.lastActiveItemId})}function It(e,t={}){ma(e,{rebuildLogs:t.rebuildLogs??!0})}function zn(e){ma(e,{rebuildLogs:!1})}function Bn(e){if(!e)return;const t=k.get();k.set({...t,state:"idle",lifecycle:"idle",run:e,currentItemId:null,pendingApproval:null,pendingReview:null,tasks:Array.isArray(e.tasks)?e.tasks:t.tasks,context:null,partialLines:{}})}function Ut(e){if(!e||!e.id)return;const s=[...k.get().tasks],a=s.findIndex(n=>n.id===e.id);a>=0?s[a]={...s[a],...e}:s.push(e),k.patch({tasks:s})}function Fn(e){if(!e)return;const t=k.get(),s=Nn(t.partialLines,e.item_id??null),a=os([...t.logs,e]);k.patch({logs:a,partialLines:s})}function Un(e){if(!e||!e.text)return;const t=String(e.item_id??"")+":"+String(e.stream||"stdout"),s=k.get();k.patch({partialLines:{...s.partialLines,[t]:String(e.text)}})}function jn(e){const t=k.get(),s=fa(t,e??null);k.patch(s)}function qn(e){if(!e||!e.approval_id)return;const t=k.get();if(e.kind==="command-review"){k.patch({commandReview:e});return}if(e.kind!=="approval")return;const s=t.pendingApproval;!s||s.id!==e.approval_id||k.patch({pendingReview:e})}function Hn(e){e&&k.patch({context:e})}function Wn(e){e&&k.patch({toolItemId:e.item_id??null,toolEvent:e})}function ba(e){if(!e)return!1;const t=k.get(),s=e.run;return!t.run||!s?!1:t.run.id>s.id||t.run.id===s.id&&t.state==="idle"&&e.state==="running"||t.run.id===s.id&&(t.state==="running"||t.state==="stopping")}function me(e){if(!e||!Array.isArray(e.items))return[];const t=e.items,s=new Set;for(const a of t)a.parent_id!=null&&a.status==="failed"&&s.add(a.parent_id);return t.filter(a=>!(a.status!=="failed"||a.parent_id==null&&s.has(a.id)))}let ze=null;function Vn(e=ue){if(ze&&ze.client===e)return jt;jt();const t=[];return t.push(e.onStatus(s=>{k.patch({connection:s})})),t.push(e.on("snapshot",s=>{s&&typeof s=="object"&&It(s,{rebuildLogs:!0})})),t.push(e.on("status",s=>{s&&typeof s=="object"&&zn(s)})),t.push(e.on("item",s=>{if(!s||!s.item)return;const n=k.get().run;if(!n)return;const r=Array.isArray(n.items)?[...n.items]:[],i=r.findIndex(d=>d.id===s.item.id);i>=0?r[i]={...r[i],...s.item}:(r.push(s.item),r.sort((d,p)=>(d.position||0)-(p.position||0)||(d.step_index||0)-(p.step_index||0)||d.id-p.id));const l={...n,items:r,completed_items:s.completed_items??n.completed_items,completed_steps:s.completed_steps!=null?s.completed_steps:n.completed_steps};k.patch({run:l,currentItemId:s.current_item_id??null})})),t.push(e.on("log",s=>{s&&typeof s=="object"&&Fn(s)})),t.push(e.on("log_partial",s=>{Un(s)})),t.push(e.on("approval",s=>{jn(s)})),t.push(e.on("review",s=>{qn(s)})),t.push(e.on("tool",s=>{Wn(s)})),t.push(e.on("context",s=>{Hn(s)})),t.push(e.on("run",s=>{if(!s||typeof s!="object")return;const a=s.run;Bn(a),a&&(a.status==="success"?Ge(`Run #${a.id} finished successfully.`,"success"):a.status==="cancelled"?Ge(`Run #${a.id} was stopped.`,"info"):Ge(`Run #${a.id} failed. Open history for details.`,"error"))})),t.push(e.on("task_spawned",s=>{Ut(s)})),t.push(e.on("task_status",s=>{Ut(s)})),t.push(e.on("task_exit",s=>{if(Ut(s),!s)return;const a=s.title||s.id;s.status==="success"?Ge(`Background task finished · ${a}`,"success"):(s.status==="failed"||s.status==="interrupted")&&Ge(`Background task failed · ${a}`,"error")})),t.push(e.on("task_output",s=>{if(!s||!s.id)return;const a=k.get(),n=a.tasks.map(i=>i.id===s.id?{...i,last_activity:s.ts??i.last_activity}:i);let r=(a.taskOutputs[s.id]||"")+(s.text??"")+`
`;r.length>Gs&&(r=r.slice(-Gs)),k.patch({tasks:n,taskOutputs:{...a.taskOutputs,[s.id]:r}})})),ze={client:e,offs:t},jt}function jt(){if(ze){for(const e of ze.offs)try{e()}catch{}ze=null}}async function Gn(e,t){if(k.get().busy.start)return null;const s=Date.now();xe("start",!0),k.patch({lastError:null});try{const a=await h.startRun(e,t);return a&&!ba(a)&&It(a,{rebuildLogs:!1}),S("run_start",{ok:!0,duration_ms:Date.now()-s}),a||null}catch(a){return S("run_start",{ok:!1,duration_ms:Date.now()-s,error:a}),k.patch({lastError:a?.message||"Could not start the run."}),null}finally{xe("start",!1)}}async function Kn(){if(k.get().busy.stop)return!1;const e=Date.now();xe("stop",!0),k.patch({lastError:null});try{return await h.stopRun(),S("run_stop",{ok:!0,duration_ms:Date.now()-e}),!0}catch(t){return S("run_stop",{ok:!1,duration_ms:Date.now()-e,error:t}),k.patch({lastError:t?.message||"Could not stop the run."}),!1}finally{xe("stop",!1)}}async function Qn(e){const t=k.get().pendingApproval;if(!t||k.get().busy.approval)return!1;const s=Date.now();xe("approval",!0),k.patch({lastError:null});try{return await h.decideApproval(t.id,e),S("approval_decide",{ok:!0,duration_ms:Date.now()-s}),!0}catch(a){return S("approval_decide",{ok:!1,duration_ms:Date.now()-s,error:a}),k.patch({lastError:a?.message||"Could not answer the approval."}),!1}finally{xe("approval",!1)}}async function va(e,t,s=!1){if(!t.length||k.get().busy.retry)return null;const a=Date.now();xe("retry",!0),k.patch({lastError:null});try{const n=await h.retryRun(e,t,s);return n&&!ba(n)&&It(n,{rebuildLogs:!1}),S("run_retry",{ok:!0,duration_ms:Date.now()-a}),n||null}catch(n){return S("run_retry",{ok:!1,duration_ms:Date.now()-a,error:n}),k.patch({lastError:n?.message||"Could not retry the run."}),null}finally{xe("retry",!1)}}async function Jn(e=!1){const t=k.get().run;if(!t)return null;const s=me(t);return s.length?va(t.id,s.map(a=>a.id),e):null}async function Yn(e,t={}){const s=k.get().run;if(!s)return null;const a=t.offset??0;try{const n=await h.getTaskOutput(s.id,e,a,t.limit??204800),r=k.get(),i=r.taskOutputs[e]||"",l=a>0?i+(n.text||""):n.text||"";return k.patch({taskOutputs:{...r.taskOutputs,[e]:l}}),n}catch(n){return k.patch({lastError:n?.message||"Could not load task output."}),null}}async function Xn(e){const t=k.get().run;if(!t)return!1;try{return await h.stopTask(t.id,e),!0}catch(s){return k.patch({lastError:s?.message||"Could not stop the task."}),!1}}async function Zn(){try{const t=(await h.getState())?.runner;return t&&It(t,{rebuildLogs:!0}),t||null}catch(e){return k.patch({lastError:e?.message||"Could not load the runner state."}),null}}const ee={startRun:Gn,stopRun:Kn,decideApproval:Qn,retryItems:va,retryFailed:Jn,loadTaskOutput:Yn,stopTask:Xn,refreshSnapshot:Zn};var er=Object.defineProperty,tr=Object.getOwnPropertyDescriptor,J=(e,t,s,a)=>{for(var n=a>1?void 0:a?tr(t,s):t,r=e.length-1,i;r>=0;r--)(i=e[r])&&(n=(a?i(t,s,n):i(n))||n);return a&&n&&er(t,s,n),n};const sr=`# New handoff

## Context

What has already happened?

## Goal

What should the next agent accomplish?

## Constraints

- Keep changes focused.
- Leave a short summary when done.
`;function ar(e){for(const t of e.split(`
`,200)){const s=t.trim().replace(/^#+\s*/,"");if(s)return s.slice(0,120)}return"Untitled handoff"}function nr(e){return Number.isFinite(e)?e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(e<10240?1:0)} KB`:`${(e/(1024*1024)).toFixed(1)} MB`:""}function rr(e){const t=String(e?.engine||"");if(t==="api")return String(e?.api_model||"server default");if(t==="opencode")return String(e?.opencode_model||"default model");if(t==="local"){const s=String(e?.model_path||"");return s?s.split(/[\\/]/).pop()||s:"no model selected"}return t==="cli"?String(e?.cli_model||"engine default"):"not configurable"}function ir(e){return e==="checkbox"?"Checkbox":e==="numbered"?"Numbered":e==="heading"||e==="sections"?"Section":e==="document"?"Document":e||"Task"}function ct(e){const t=e.replace(/\r\n?/g,`
`),s=t.endsWith(`
`),a=t.split(`
`);return s&&a.pop(),{lines:a,trailingNewline:s}}function qt(e,t){return e.length?e.join(`
`)+(t?`
`:""):""}function or(e){const t=new Set;let s=0;if(e.length&&/^(---|\.\.\.)[ \t]*$/.test(e[0])){for(let r=1;r<e.length;r+=1)if(/^(---|\.\.\.)[ \t]*$/.test(e[r])){for(let i=0;i<=r;i+=1)t.add(i);s=r+1;break}}let a="",n=0;for(;s<e.length;){const r=e[s],i=/^[ \t]{0,3}(`{3,}|~{3,})(.*)$/.exec(r);if(a){t.add(s),i&&i[1][0]===a&&i[1].length>=n&&!i[2].trim()&&(a="",n=0),s+=1;continue}i&&(a=i[1][0],n=i[1].length,t.add(s)),s+=1}return t}function lr(e,t,s){if(t<0||t>=e.length||s.has(t))return 0;const a=/^(#{1,6})[ \t]+\S/.exec(e[t]);return a?a[1].length:0}let H=class extends O{constructor(){super(...arguments),this.loading=!0,this.runActive=!1,this.filter="",this.dragOver=!1,this.dragOverFiles=!1,this.runnerMenuOpen=!1,this.uploadDialog=null,this.newDialog=null,this.fileDialog=null,this.editDialog=null,this.importDialog=null,this.modelSettings={},this.modelSuggestions=[],this.dragDepth=0,this.onWindowKeyDown=e=>{if(e.key==="Escape"){if(this.runnerMenuOpen){this.runnerMenuOpen=!1;return}(this.uploadDialog||this.newDialog||this.fileDialog||this.editDialog||this.importDialog)&&this.closeDialogs()}},this.onDocumentDragEnter=e=>{this.hasDraggedFiles(e)&&(e.dataTransfer?.files&&e.dataTransfer.files.length>0&&e.preventDefault(),this.dragDepth+=1,this.dragOverFiles=!0)},this.onDocumentDragOver=e=>{this.hasDraggedFiles(e)&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect="copy"))},this.onDocumentDragLeave=e=>{this.hasDraggedFiles(e)&&(this.dragDepth=Math.max(0,this.dragDepth-1),(this.dragDepth===0||e.relatedTarget===null)&&(this.dragDepth=0,this.dragOverFiles=!1))},this.onDocumentDrop=e=>{if(!this.hasDraggedFiles(e))return;e.preventDefault(),this.dragDepth=0,this.dragOverFiles=!1;const t=e.dataTransfer?.files;t&&t.length&&this.handleUploadFiles(t)},this.closeDialogsOnBackdrop=e=>{e.target===e.currentTarget&&this.closeDialogs()},this.handlePreviewRow=e=>{const{filename:t}=e.detail;this.openFileDialog("preview",t)},this.handleEditRow=e=>{const{filename:t}=e.detail;this.runActive||this.openEditHandoff(t)}}connectedCallback(){super.connectedCallback(),this.unsubscribeQueue=P.subscribe(()=>this.requestUpdate()),this.unsubscribeRunners=D.subscribe(()=>{const e=D.get().activeRunnerId;P.activeRunnerId!==e&&P.setActiveRunner(e),this.requestUpdate()}),this.unsubscribeRunner=L.subscribe(e=>{const t=e.state==="running"||e.state==="stopping"||!!e.busy.start;t!==this.runActive&&(this.runActive=t,this.requestUpdate())}),this.runActive=L.get().state==="running"||L.get().state==="stopping",document.addEventListener("dragenter",this.onDocumentDragEnter),document.addEventListener("dragover",this.onDocumentDragOver),document.addEventListener("dragleave",this.onDocumentDragLeave),document.addEventListener("drop",this.onDocumentDrop),window.addEventListener("keydown",this.onWindowKeyDown)}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribeQueue?.(),this.unsubscribeRunners?.(),this.unsubscribeRunner?.(),document.removeEventListener("dragenter",this.onDocumentDragEnter),document.removeEventListener("dragover",this.onDocumentDragOver),document.removeEventListener("dragleave",this.onDocumentDragLeave),document.removeEventListener("drop",this.onDocumentDrop),window.removeEventListener("keydown",this.onWindowKeyDown)}currentRunnerId(){return D.get().activeRunnerId||"default"}toast(e,t="info"){window.dispatchEvent(new CustomEvent("toast",{detail:{message:e,type:t},bubbles:!0,composed:!0}))}hasDraggedFiles(e){const t=e.dataTransfer;return t?t.files&&t.files.length?!0:Array.from(t.types||[]).includes("Files"):!1}async loadQueue(e){P.setLoading(!0),P.setError(null);try{const{items:t}=await h.getQueue(e),s=await Promise.all(t.map(async a=>{try{const n=a.stepsMode?a.stepParser||"auto":void 0,r=await h.getFileSteps(a.filename,n);return{...a,runnerId:e,steps:r,stepsError:null}}catch{return{...a,runnerId:e,steps:[],stepsError:"Failed to load steps"}}}));P.setFiles(s,e)}catch(t){P.setFiles([],e),P.setError(t?.message||"Could not load the queue.")}finally{P.setLoading(!1),this.loading=!1}}async firstUpdated(){await ce();const e=this.currentRunnerId();P.setActiveRunner(e),await Promise.all([this.loadModelContext(e),this.loadQueue(e)])}async loadModelContext(e){try{const t=await h.getSettingsValues(e);if(this.modelSettings=t||{},!t?.enable_step_models){this.modelSuggestions=[];return}const s=new Map,a=(l,d,p)=>{for(const g of l||[]){const f=typeof g=="string"?g:String(g?.[d]||"");f&&(s.has(f)||s.set(f,new Set),s.get(f).add(p))}},n=String(t.engine||""),r=!!t.step_models_all_engines,i=[];(r||n==="opencode")&&i.push(h.getOpenCodeModels().then(l=>a(l?.models||[],"id","opencode")).catch(()=>{})),(r||n==="api")&&i.push(h.getLocalApiModels(String(t.api_base_url||""),"").then(l=>a(l?.models||[],"id","api")).catch(()=>{})),(r||n==="local")&&i.push(h.getGgufModels().then(l=>a(l?.models||[],"path","local")).catch(()=>{})),await Promise.all(i),this.modelSuggestions=Array.from(s,([l,d])=>{let p="";return!d.has(n)&&d.size===1&&(p=Array.from(d)[0]),{value:l,engine:p}}).sort((l,d)=>l.value.localeCompare(d.value))}catch{this.modelSettings={},this.modelSuggestions=[]}}async refreshQueue(){await ce();const e=this.currentRunnerId();await Promise.all([this.loadModelContext(e),this.loadQueue(e)]),this.toast("Queue refreshed.","info")}engineForModel(e){const t=this.modelSuggestions.find(s=>s.value===e);return t?t.engine:""}ignoredEngineBadge(e){const t=String(this.modelSettings?.engine||"");return!e||!t||e===t?c:o`<span class="model-badge" title="Saved for another engine; ignored while running the current engine">ignored · ${e}</span>`}updateQueueFile(e,t){const s=this.currentRunnerId(),a=P.getFiles(s).map(n=>n.filename===e?{...n,...t}:n);P.setFiles(a,s)}async handleModelChange(e){const{filename:t,model:s,engine:a}=e.detail,n=this.currentRunnerId();try{await h.setHandoffModel(t,s,a,n),this.updateQueueFile(t,{model:s,modelEngine:a}),this.toast(s?"Handoff model override saved":"Handoff model override cleared")}catch(r){S("set_model_override",{ok:!1,error:r}),this.toast(r?.message||"Could not save the model override.","error"),await this.loadQueue(n)}}async handleStepModelChange(e){const{filename:t,stepKey:s,model:a,engine:n}=e.detail,r=this.currentRunnerId();try{const i=await h.setStepModel(t,s,a,n,r),l=P.getFiles(r).find(p=>p.filename===t),d=i?.steps&&typeof i.steps=="object"?i.steps:{...l?.stepModels||{},...a?{[s]:{model:a,engine:n}}:{}};!a&&i?.steps==null&&d[s]&&delete d[s],this.updateQueueFile(t,{stepModels:d}),this.toast(a?"Step model override saved":"Step model override cleared")}catch(i){S("set_step_model_override",{ok:!1,error:i}),this.toast(i?.message||"Could not save the step model override.","error"),await this.loadQueue(r)}}async handleModeChange(e){const{filename:t,mode:s}=e.detail,a=this.currentRunnerId();try{await h.setFileMode(t,s,a),this.updateQueueFile(t,{mode:s,stepsMode:s==="steps"}),this.toast(s==="steps"?"Handoff will run as steps":"Handoff will run as one handoff")}catch(n){S("queue_set_mode",{ok:!1,error:n}),this.toast(n?.message||"Could not update the run mode.","error"),await this.loadQueue(a)}}closeDialogs(){this.editDialog?.saving||(this.uploadDialog=null,this.newDialog=null,this.fileDialog=null,this.editDialog=null,this.importDialog=null)}async handleMove(e){const{dir:t,filename:s}=e.detail,a=this.currentRunnerId(),n=[...P.getFiles(a)],r=n.findIndex(l=>l.filename===s);if(r===-1)return;const i=t==="up"?r-1:r+1;i<0||i>=n.length||([n[r],n[i]]=[n[i],n[r]],await this.applyReorder(n,a))}async handleDropRow(e){const{from:t,to:s}=e.detail;if(!t||!s||t===s||this.runActive)return;const a=this.currentRunnerId(),n=[...P.getFiles(a)],r=n.findIndex(p=>p.filename===t),i=n.findIndex(p=>p.filename===s);if(r===-1||i===-1)return;const[l]=n.splice(r,1),d=r<i?i-1:i;n.splice(d,0,l),await this.applyReorder(n,a)}async applyReorder(e,t){const s=e.map(a=>a.filename);try{await h.reorderQueue(s,t),P.setFiles(e,t),this.toast("Queue reordered")}catch(a){S("queue_reorder",{ok:!1,error:a}),P.setError(a?.message||"Failed to reorder queue"),this.toast(a?.message||"Reorder failed","error")}}async handleToggle(e){const{filename:t,enabled:s}=e.detail,a=this.currentRunnerId();try{await h.setFileEnabled(t,s,a);const n=P.getFiles(a).map(r=>r.filename===t?{...r,enabled:s}:r);P.setFiles(n,a),await ce(),this.toast(s?"Handoff enabled":"Handoff paused")}catch(n){S("queue_toggle",{ok:!1,error:n}),P.setError(n?.message||"Failed to toggle handoff"),this.toast(n?.message||"Toggle failed","error")}}async handleGithubReadonly(e){const{filename:t,enabled:s}=e.detail,a=this.currentRunnerId();try{await h.setGithubReadonly(t,s,a);const n=P.getFiles(a).map(r=>r.filename===t?{...r,githubReadonly:s}:r);P.setFiles(n,a),this.toast(`GitHub read-only ${s?"enabled":"disabled"} for ${t}`)}catch(n){S("queue_github_readonly",{ok:!1,error:n}),this.toast(n?.message||"Could not update GitHub read-only.","error")}}async handleDelete(e){const{filename:t}=e.detail,s=this.currentRunnerId();if(!this.runActive&&confirm(`Delete handoff "${t}"? This removes the file from the handoff folder.`))try{await h.deleteFile(t);const a=P.getFiles(s).filter(n=>n.filename!==t);P.setFiles(a,s),await ce(),this.toast("Handoff deleted")}catch(a){S("delete_handoff",{ok:!1,error:a}),P.setError(a?.message||"Failed to delete handoff"),this.toast(a?.message||"Delete failed","error")}}async handleParserChange(e){const{filename:t,parser:s}=e.detail,a=this.currentRunnerId();try{await h.setStepParser(t,s,a);let n=[];try{n=await h.getFileSteps(t,s)}catch{n=[]}const r=P.getFiles(a).map(i=>i.filename===t?{...i,stepParser:s,steps:n}:i);P.setFiles(r,a),this.toast(`Step parser set to ${s}`)}catch(n){S("set_step_parser",{ok:!1,error:n}),this.toast(n?.message||"Parser update failed","error")}}updateEdit(e){this.editDialog&&(this.editDialog={...this.editDialog,...e})}closeEditDialog(){this.editDialog?.saving||(this.editDialog=null)}migrateStepInputs(e,t,s){const a={},n=new Set(t.map(d=>d.key)),r=new Set;for(const d of t)s[d.key]!==void 0&&(a[d.key]=s[d.key],r.add(d.key));const i=[],l=new Map(e.map(d=>[d.key,d]));for(const[d,p]of Object.entries(s)){if(!p.trim()||n.has(d))continue;const g=l.get(d),f=g?.title||d;if(!g){i.push(f);continue}const u=t.filter(C=>!r.has(C.key)&&!(a[C.key]||"").trim()&&C.title===g.title&&(C.section||"")===(g.section||""));let y=u.length===1?u[0]:null;if(!y){const C=t.filter(F=>!r.has(F.key)&&!(a[F.key]||"").trim()&&F.title===g.title);C.length===1&&(y=C[0])}y?(a[y.key]=p,r.add(y.key)):i.push(f)}return{inputs:a,dropped:i}}normalizeParsedSteps(e){return(e||[]).map(t=>({index:Number(t.index)||0,title:String(t.title||""),key:String(t.key||""),kind:String(t.kind||"task"),completed:!!t.completed,start_line:Number(t.start_line)||0,end_line:Number(t.end_line)||0,section:t.section?String(t.section):void 0,excerpt:String(t.excerpt||"")}))}editStepBlocks(e){const{lines:t}=ct(e.content),s=or(t),a=e.parsedSteps.map(r=>Math.max(0,r.start_line-1)).filter(r=>r<t.length).sort((r,i)=>r-i),n=r=>{const i=a.find(l=>l>r);return i===void 0?t.length:i};return e.parsedSteps.map(r=>{const i=Math.max(0,r.start_line-1);if(i>=t.length)return{step:r,start:i,end:i};if(r.kind==="document")return{step:r,start:i,end:t.length};if(r.kind==="heading"||r.kind==="sections"){const g=n(i),f=Math.max(i+1,Number(r.end_line)||i+1);let u=Math.min(t.length,f);return g<u&&(u=g),{step:r,start:i,end:Math.max(i+1,u)}}const l=n(i);let d=i+1,p=i+1;for(;p<t.length&&p<l;){const g=t[p];if(!g.trim()){p+=1;continue}if(lr(t,p,s)>0)break;if(/^[ \t]+/.test(g)){d=p+1,p+=1;continue}break}return{step:r,start:i,end:d}})}editStepFormat(e){if(e.parser==="document")return null;const t=e.parsedSteps[0]?.kind;return t==="document"?null:t==="numbered"?"numbered":t==="heading"||t==="sections"?"heading":t==="checkbox"?"checkbox":e.parser==="numbered"?"numbered":e.parser==="sections"?"heading":"checkbox"}updateStepDraft(e){this.editDialog&&this.updateEdit({stepDraft:{...this.editDialog.stepDraft,...e}})}async applyEditMarkdown(e,t={}){this.editDialog&&(this.editDialog={...this.editDialog,...t,content:e,parseError:"",stepDraft:{...t.stepDraft||this.editDialog.stepDraft,placement:t.stepDraft?.placement??"end"}},await this.reparseEditTasks())}moveEditStep(e,t){const s=this.editDialog;if(!s||s.loading||s.saving||s.reparsing)return;const a=this.editStepBlocks(s),n=e+t;if(e<0||n<0||e>=a.length||n>=a.length)return;const r=Math.min(e,n),i=Math.max(e,n),l=a[r],d=a[i];if(l.end>d.start)return;const{lines:p,trailingNewline:g}=ct(s.content),f=p.slice(l.start,l.end),u=p.slice(d.start,d.end),y=p.slice(l.end,d.start),C=[...p.slice(0,l.start),...u,...y,...f,...p.slice(d.end)];this.applyEditMarkdown(qt(C,g))}deleteEditStep(e){const t=this.editDialog;if(!t||t.loading||t.saving||t.reparsing)return;const s=this.editStepBlocks(t)[e];if(!s||s.end<=s.start)return;const{lines:a,trailingNewline:n}=ct(t.content),r=[...a.slice(0,s.start),...a.slice(s.end)];this.applyEditMarkdown(qt(r,n))}addEditStep(){const e=this.editDialog;if(!e||e.loading||e.saving||e.reparsing)return;const t=e.stepDraft.title.trim();if(!t){this.updateEdit({parseError:"Enter a title for the new step."});return}const s=this.editStepFormat(e);if(!s){this.updateEdit({parseError:"Whole-document mode runs this file as one step. Choose another step parser to add steps."});return}const{lines:a,trailingNewline:n}=ct(e.content),r=this.editStepBlocks(e),i=e.stepDraft.placement||"end",l=/^after:(\d+)$/.exec(i),d=l?Number(l[1]):-1,p=d>=0?r[d]:void 0,g=e.stepDraft.body.replace(/\r\n?/g,`
`).trim();let f;if(s==="heading"){let U=2;if(p){const N=a[p.start]||"",le=/^(#{1,6})[ \t]+/.exec(N);le&&(U=le[1].length)}else if(e.parsedSteps.length){const N=a[Math.max(0,e.parsedSteps[0].start_line-1)]||"",le=/^(#{1,6})[ \t]+/.exec(N);le&&(U=le[1].length)}f=[`${"#".repeat(U)} ${t}`],g&&f.push("",...g.split(`
`))}else if(s==="numbered"){let U=e.parsedSteps.length+1;if(p){const N=/^[ \t]*(\d{1,3})[.)][ \t]+/.exec(a[p.start]||"");N&&(U=Number(N[1])+1)}f=[`${U}. ${t}`],g&&f.push(...g.split(`
`).map(N=>N?`  ${N}`:""))}else f=[`- [ ] ${t}`],g&&f.push(...g.split(`
`).map(U=>U?`  ${U}`:""));let u;if(p)u=p.end;else for(u=a.length;u>0&&!a[u-1].trim();)u-=1;const y=[];s==="heading"?(u>0&&a[u-1]?.trim()&&y.push(""),y.push(...f),u<a.length&&a[u]?.trim()&&y.push("")):!p&&u>0&&a[u-1]?.trim()?(y.push(""),y.push(...f)):y.push(...f);const C=[...a.slice(0,u),...y,...a.slice(u)],F={title:"",body:"",placement:"end"};this.applyEditMarkdown(qt(C,n),{stepDraft:F})}async openEditHandoff(e){const t=this.currentRunnerId(),s=P.getFiles(t).find(i=>i.filename===e);if(!s)return;const a={...s.stepModels||{}},n={};for(const[i,l]of Object.entries(a))n[i]=l?.model||"";const r=s.stepParser||"auto";this.editDialog={filename:e,content:"",originalContent:"",loading:!0,saving:!1,error:"",mode:s.mode==="steps"?"steps":"single",stepsImporter:s.stepsImporter||"markdown-tasks",parser:r,enabled:s.enabled,model:s.model||"",modelEngine:s.modelEngine||"",rawModel:s.model||"",parsedSteps:s.steps||[],stepInputs:n,savedStepModels:a,reparsing:!1,parseError:"",droppedOverrides:[],stepDraft:{title:"",body:"",placement:"end"}};try{const[i,l]=await Promise.all([h.getFileContent(e),h.getFileSteps(e,r).catch(()=>s.steps||[])]);if(!this.editDialog||this.editDialog.filename!==e)return;this.editDialog={...this.editDialog,content:i.content||"",originalContent:i.content||"",parsedSteps:l||[],loading:!1}}catch(i){if(!this.editDialog||this.editDialog.filename!==e)return;this.editDialog={...this.editDialog,loading:!1,error:i?.message||"Could not load the handoff."}}}async reparseEditTasks(e=!0){const t=this.editDialog;if(!t||t.reparsing)return null;e&&(this.editDialog={...t,reparsing:!0,parseError:""});try{const s=await h.previewImporter(t.stepsImporter||"markdown-tasks",{content:t.content,source_name:t.filename,mode:t.parser}),a=this.normalizeParsedSteps(s?.tasks||[]),n=this.editDialog;if(!n||n.filename!==t.filename)return null;const r=this.migrateStepInputs(n.parsedSteps,a,n.stepInputs);return this.editDialog={...n,parsedSteps:a,stepInputs:r.inputs,droppedOverrides:r.dropped,reparsing:!1,parseError:""},a}catch(s){return e&&this.editDialog&&(this.editDialog={...this.editDialog,reparsing:!1,parseError:s?.message||"Could not parse tasks in this handoff."}),null}}async saveEditHandoff(){const e=this.editDialog;if(!e||e.loading||e.saving)return;if(this.runActive){this.toast("Stop the active run before editing a handoff.","info");return}const t=this.currentRunnerId();this.editDialog={...e,saving:!0,reparsing:!1,error:"",parseError:""};try{let s=this.editDialog,a;try{a=await h.previewImporter(s.stepsImporter||"markdown-tasks",{content:s.content,source_name:s.filename,mode:s.parser})}catch(g){this.editDialog={...s,saving:!1,reparsing:!1,error:g?.message||"Could not parse tasks before saving."};return}const n=this.normalizeParsedSteps(a.tasks||[]),r=this.migrateStepInputs(s.parsedSteps,n,s.stepInputs);s={...s,parsedSteps:n,stepInputs:r.inputs,droppedOverrides:r.dropped},this.editDialog=s;const i=s.content.replace(/\r\n?/g,`
`),l=s.originalContent.replace(/\r\n?/g,`
`);i!==l&&(await h.updateFile(s.filename,i),s={...s,content:i,originalContent:i},this.editDialog=s);const d={filename:s.filename,mode:s.mode,importer:s.stepsImporter||"markdown-tasks",steps_mode:s.parser,enabled:s.enabled};if(!!(this.modelSettings?.enable_step_models&&this.modelSettings?.model_supported)){const g=s.model.trim(),f=g&&g===s.rawModel?s.modelEngine||"":this.engineForModel(g);d.model=g,d.engine=f;const u={};for(const y of s.parsedSteps){const C=String(s.stepInputs[y.key]??"").trim();if(!C)continue;const F=s.savedStepModels?.[y.key],U=F&&F.model===C?F.engine||"":this.engineForModel(C);u[y.key]={model:C,engine:U}}d.replace_step_models=!0,d.step_models=u}await h.patchQueueFile(s.filename,d,t),this.editDialog=null,this.toast("Handoff saved.","success"),await ce(),await this.loadQueue(t)}catch(s){S("edit_handoff",{ok:!1,error:s}),this.editDialog&&(this.editDialog={...this.editDialog,saving:!1,reparsing:!1,error:s?.message||"Could not save the handoff."})}}async handleRun(e){const{filename:t}=e.detail,s=this.currentRunnerId();await ee.startRun([t],s)?(this.toast("Run started","success"),this.dispatchEvent(new CustomEvent("navigate-tab",{detail:"runner",bubbles:!0,composed:!0}))):this.toast(L.get().lastError||"Could not start the run.","error")}async runQueue(){const e=this.currentRunnerId(),t=P.getFiles(e).filter(a=>a.enabled);if(!t.length){this.toast("Enable at least one handoff before starting the queue.","info");return}await ee.startRun(t.map(a=>a.filename),e)?(this.toast("Queue started","success"),this.dispatchEvent(new CustomEvent("navigate-tab",{detail:"runner",bubbles:!0,composed:!0}))):this.toast(L.get().lastError||"Could not start the queue.","error")}async stopQueue(){await ee.stopRun()?this.toast("Stopping run…","info"):this.toast(L.get().lastError||"No run is in progress.","info")}async handleRunnerChange(e){const s=e.target.value;ga(s),P.setActiveRunner(s),this.runnerMenuOpen=!1,await Promise.all([this.loadModelContext(s),this.loadQueue(s)])}async addRunner(){const e=`Runner ${D.get().runners.length+1}`,t=window.prompt("New runner name",e);if(!(!t||!t.trim()))try{const s=await Mn(t.trim(),this.currentRunnerId());if(!s)return;P.setActiveRunner(s.id),await this.loadQueue(s.id),this.toast(`Runner "${s.name}" added`)}catch(s){S("add_runner",{ok:!1,error:s}),this.toast(s?.message||"Could not add runner.","error")}}async renameRunner(){const e=dt();if(!e||e.is_default)return;const t=window.prompt("Rename runner",e.name);if(!(!t||!t.trim()||t.trim()===e.name))try{await Ln(e.id,t.trim()),this.toast("Runner renamed")}catch(s){S("rename_runner",{ok:!1,error:s}),this.toast(s?.message||"Could not rename runner.","error")}}async removeRunner(){const e=dt();if(!(!e||e.is_default)&&confirm(`Remove runner "${e.name}"? Its saved queue and configuration will be deleted.`))try{await In(e.id);const t=this.currentRunnerId();P.setActiveRunner(t),await this.loadQueue(t),this.toast("Runner removed")}catch(t){S("remove_runner",{ok:!1,error:t}),this.toast(t?.message||"Could not remove runner.","error")}}configureRunner(){this.runnerMenuOpen=!1,this.dispatchEvent(new CustomEvent("navigate-tab",{detail:"settings",bubbles:!0,composed:!0}))}triggerFilePicker(){this.renderRoot.querySelector("#queueFileInput")?.click()}onFileInputChange(e){const t=e.target,s=Array.from(t.files||[]);t.value="",s.length&&this.handleUploadFiles(s)}async resolveImporterId(){try{const e=await h.getPlugins(),s=(Array.isArray(e?.plugins)?e.plugins:[]).find(a=>a.kind==="importer"&&a.enabled&&a.healthy!==!1);return s?String(s.id):""}catch{return""}}async handleUploadFiles(e){const t=Array.from(e),s=t.filter(r=>/\.md$/i.test(r.name));if(!s.length){this.toast("Only .md files can be added.","error");return}s.length<t.length&&this.toast(`${t.length-s.length} non-markdown file(s) skipped.`,"info");const a=await Promise.all(s.map(async r=>{const i=await r.text();return{name:r.name,content:i,title:ar(i),tasks:null,error:""}})),n=await this.resolveImporterId();n&&await Promise.all(a.map(async r=>{try{const i=await h.previewImporter(n,{content:r.content,source_name:r.name,mode:"auto",include_completed:!1});r.tasks=(i.tasks||[]).filter(l=>!l.completed).length}catch(i){r.error=i?.message||"Preview failed"}})),this.uploadDialog={entries:a,asSteps:!!n,enabled:!0,importerId:n,saving:!1}}uploadModeLabel(e,t){if(e.error)return"Preview failed";const s=e.tasks??0;return t&&s>=2?`Steps · ${s} tasks`:s===1?"Single task":s===0?"No tasks":"Single handoff"}async confirmUploads(){const e=this.uploadDialog;if(!e||e.saving)return;const t=this.currentRunnerId();this.uploadDialog={...e,saving:!0};const s=[],a=[];try{for(const n of e.entries)try{const i=(await h.createFile(n.name,n.content)).filename||n.name;i!==n.name&&a.push(`${n.name} → ${i}`),s.push({filename:i,steps:e.asSteps&&(n.tasks??0)>=2})}catch(r){this.toast(`${n.name}: ${r?.message||"Could not add file."}`,"error")}for(const n of s)try{n.steps&&await h.setFileMode(n.filename,"steps",t,{importer:e.importerId||"markdown-tasks"}),e.enabled||await h.setFileEnabled(n.filename,!1,t)}catch(r){this.toast(`${n.filename}: ${r?.message||"Could not update queue row."}`,"error")}}finally{this.uploadDialog&&(this.uploadDialog={...this.uploadDialog,saving:!1})}this.uploadDialog=null,s.length&&(this.toast(`Added ${s.length} handoff${s.length===1?"":"s"}`+(a.length?` · saved as ${a.join(", ")}`:"")+".","success"),await ce(),await this.loadQueue(t))}openNewHandoff(){this.newDialog={filename:"handoff.md",content:sr,saving:!1}}async confirmNewHandoff(){const e=this.newDialog;if(!e||e.saving)return;const t=e.filename.trim()||"handoff.md";this.newDialog={...e,saving:!0};try{const s=await h.createFile(t,e.content);this.newDialog=null,this.toast(`Handoff created as ${s.filename||t}.`,"success"),await ce(),await this.loadQueue(this.currentRunnerId())}catch(s){S("create_handoff",{ok:!1,error:s}),this.toast(s?.message||"Could not create the handoff.","error"),this.newDialog&&(this.newDialog={...this.newDialog,saving:!1})}}async openFileDialog(e,t){this.fileDialog={mode:e,filename:t,content:"",loading:!0,saving:!1,error:""};try{const s=await h.getFileContent(t);if(!this.fileDialog||this.fileDialog.filename!==t)return;this.fileDialog={...this.fileDialog,content:s.content||"",loading:!1}}catch(s){if(!this.fileDialog||this.fileDialog.filename!==t)return;this.fileDialog={...this.fileDialog,loading:!1,error:s?.message||"Could not load the file."}}}async saveFileDialog(){const e=this.fileDialog;if(!(!e||e.mode!=="edit"||e.saving)){this.fileDialog={...e,saving:!0,error:""};try{await h.updateFile(e.filename,e.content),this.fileDialog=null,this.toast(`Saved ${e.filename}.`,"success"),await this.loadQueue(this.currentRunnerId())}catch(t){S("edit_handoff",{ok:!1,error:t}),this.fileDialog&&(this.fileDialog={...this.fileDialog,saving:!1,error:t?.message||"Could not save the file."})}}}async openImportDialog(){const e=await this.resolveImporterId();if(!e){this.toast("No enabled task importer is available. Enable one in Settings → Plugins.","info");return}this.importDialog={importerId:e,content:"",sourceName:"tasks.md",mode:"auto",url:"",loading:!1,fetching:!1,saving:!1,error:"",preview:null,selected:[],includeCompleted:!1,enabled:!0,addMode:"files"}}updateImport(e){this.importDialog&&(this.importDialog={...this.importDialog,...e})}async fetchImportUrl(){const e=this.importDialog;if(!e||e.fetching)return;const t=e.url.trim();if(!t){this.updateImport({error:"Enter a URL to fetch."});return}this.updateImport({fetching:!0,error:""});try{const s=await h.fetchImporter(e.importerId,t);this.updateImport({fetching:!1,content:s.content||"",sourceName:s.source_name||e.sourceName||"imported.md",preview:null,selected:[]}),this.toast("Fetched markdown; review and preview tasks.","success")}catch(s){S("fetch_import",{ok:!1,error:s}),this.updateImport({fetching:!1,error:s?.message||"Could not fetch URL."})}}async previewImport(){const e=this.importDialog;if(!(!e||e.loading)){if(!e.content.trim()){this.updateImport({error:"Paste or fetch some markdown first."});return}this.updateImport({loading:!0,error:"",preview:null});try{const t=await h.previewImporter(e.importerId,{content:e.content,source_name:e.sourceName||"tasks.md",mode:e.mode}),s=t.tasks||[],a=s.filter(n=>!n.completed).map(n=>n.index);this.updateImport({loading:!1,preview:t,selected:a,addMode:(s.length>=2,"files")})}catch(t){S("preview_import",{ok:!1,error:t}),this.updateImport({loading:!1,preview:null,error:t?.message||"Could not preview tasks."})}}}toggleImportTask(e){const t=this.importDialog;if(!t||e.completed&&!t.includeCompleted)return;const a=t.selected.includes(e.index)?t.selected.filter(n=>n!==e.index):[...t.selected,e.index];this.updateImport({selected:a})}toggleIncludeCompleted(e){const t=this.importDialog;if(!t)return;const s=e.target.checked,a=t.preview?.tasks||[],n=new Set(a.filter(i=>i.completed).map(i=>i.index)),r=s?[...t.selected,...a.filter(i=>i.completed&&!t.selected.includes(i.index)).map(i=>i.index)]:t.selected.filter(i=>!n.has(i));this.updateImport({includeCompleted:s,selected:r})}async commitImport(){const e=this.importDialog;if(!e||e.saving)return;const t=e.preview;if(!t||!t.preview_hash||!t.source?.hash){this.updateImport({error:"Preview the source before adding tasks."});return}if(!e.selected.length){this.updateImport({error:"Select at least one task to add."});return}this.updateImport({saving:!0,error:""});const s={content:e.content,source_name:t.source?.name||e.sourceName||"tasks.md",source_hash:t.source.hash,preview_hash:t.preview_hash,indexes:e.selected,mode:e.mode,include_completed:e.includeCompleted,enabled:e.enabled};try{const a=e.addMode==="substeps"&&e.selected.length>=2?await h.addImporterSubsteps(e.importerId,s):await h.addImporter(e.importerId,s),n=Array.isArray(a?.added)?a.added.length:0;this.importDialog=null,this.toast(`Added ${n} handoff${n===1?"":"s"}.`,"success"),await ce(),await this.loadQueue(this.currentRunnerId())}catch(a){S("import_tasks",{ok:!1,error:a}),this.importDialog&&(this.importDialog={...this.importDialog,saving:!1,error:a?.message||"The import failed."})}}handleDrop(e){e.dataTransfer?.files&&e.dataTransfer.files.length&&(e.preventDefault(),e.stopPropagation(),this.dragOver=!1,this.dragOverFiles=!1,this.handleUploadFiles(e.dataTransfer.files))}renderRunnerMenu(){const e=dt();return o`
      <div class="runner-menu" role="menu">
        <button role="menuitem" @click=${()=>{this.runnerMenuOpen=!1,this.addRunner()}}>
          Add runner…
        </button>
        <button
          role="menuitem"
          @click=${()=>{this.runnerMenuOpen=!1,this.renameRunner()}}
          ?disabled=${!e||e.is_default}
        >Rename runner…</button>
        <button
          role="menuitem"
          @click=${()=>{this.runnerMenuOpen=!1,this.removeRunner()}}
          ?disabled=${!e||e.is_default}
        >Remove runner…</button>
        <button role="menuitem" @click=${()=>this.configureRunner()}>
          Configure runner settings…
        </button>
      </div>
    `}renderUploadDialog(){const e=this.uploadDialog;return e?o`
      <div class="modal-backdrop" @mousedown=${this.closeDialogsOnBackdrop}>
        <div class="modal is-wide" role="dialog" aria-modal="true" aria-label="Add handoffs">
          <div class="modal-head">
            <div>
              <h3>Add handoffs</h3>
              <p class="modal-sub">Review what will be added before it reaches the queue.</p>
            </div>
            <button class="btn" @click=${()=>this.uploadDialog=null} aria-label="Close">✕</button>
          </div>
          <div class="modal-body">
            <div class="preview-list">
              ${e.entries.map((t,s)=>{const a=this.uploadModeLabel(t,e.asSteps);return o`
                  <div class="upload-row">
                    <div class="upload-row-main">
                      <strong title=${t.name}>${t.name}</strong>
                      <span class="muted">${t.error||`${t.title} · ${nr(new Blob([t.content]).size)}`}</span>
                    </div>
                    <span class="badge ${a.startsWith("Steps")?"is-steps":""}">${a}</span>
                  </div>
                `})}
            </div>
            ${e.importerId?o`
                  <div class="switch-row">
                    <div>
                      <strong>Auto-detect sub-steps</strong>
                      <p>Files with 2+ tasks are added in Steps mode.</p>
                    </div>
                    <label>
                      <input
                        type="checkbox"
                        .checked=${e.asSteps}
                        @change=${t=>this.uploadDialog={...e,asSteps:t.target.checked}}
                      >
                      On
                    </label>
                  </div>
                `:c}
            <div class="switch-row">
              <div>
                <strong>Add enabled</strong>
                <p>Uncheck to add the new handoffs paused.</p>
              </div>
              <label>
                <input
                  type="checkbox"
                  .checked=${e.enabled}
                  @change=${t=>this.uploadDialog={...e,enabled:t.target.checked}}
                >
                Enabled
              </label>
            </div>
          </div>
          <div class="modal-foot">
            <button class="btn" @click=${()=>this.uploadDialog=null} ?disabled=${e.saving}>Cancel</button>
            <button class="btn btn-primary" @click=${this.confirmUploads} ?disabled=${e.saving}>
              ${e.saving?"Adding…":`Add ${e.entries.length} handoff${e.entries.length===1?"":"s"}`}
            </button>
          </div>
        </div>
      </div>
    `:c}renderNewDialog(){const e=this.newDialog;return e?o`
      <div class="modal-backdrop" @mousedown=${this.closeDialogsOnBackdrop}>
        <div class="modal is-wide" role="dialog" aria-modal="true" aria-label="New handoff">
          <div class="modal-head">
            <div>
              <h3>New handoff</h3>
              <p class="modal-sub">Saved into your handoff folder and added to the queue.</p>
            </div>
            <button class="btn" @click=${()=>this.newDialog=null} aria-label="Close">✕</button>
          </div>
          <div class="modal-body">
            <label class="field">
              <span>Filename</span>
              <input
                .value=${e.filename}
                spellcheck="false"
                @input=${t=>this.newDialog={...e,filename:t.target.value}}
              >
            </label>
            <label class="field">
              <span>Content</span>
              <textarea
                class="code"
                .value=${e.content}
                @input=${t=>this.newDialog={...e,content:t.target.value}}
                @keydown=${t=>{(t.metaKey||t.ctrlKey)&&t.key==="Enter"&&this.confirmNewHandoff()}}
              ></textarea>
            </label>
          </div>
          <div class="modal-foot">
            <button class="btn" @click=${()=>this.newDialog=null} ?disabled=${e.saving}>Cancel</button>
            <button class="btn btn-primary" @click=${this.confirmNewHandoff} ?disabled=${e.saving}>
              ${e.saving?"Creating…":"Create handoff"}
            </button>
          </div>
        </div>
      </div>
    `:c}renderFileDialog(){const e=this.fileDialog;if(!e)return c;const t=e.mode==="edit";return o`
      <div class="modal-backdrop" @mousedown=${this.closeDialogsOnBackdrop}>
        <div class="modal is-wide" role="dialog" aria-modal="true" aria-label=${t?"Edit handoff":"Preview handoff"}>
          <div class="modal-head">
            <div>
              <h3>${t?"Edit handoff":"Preview handoff"}</h3>
              <p class="modal-sub">${e.filename}</p>
            </div>
            <button class="btn" @click=${()=>this.fileDialog=null} aria-label="Close">✕</button>
          </div>
          <div class="modal-body">
            ${e.error?o`<div class="error">${e.error}</div>`:c}
            ${e.loading?o`<p class="hint">Loading…</p>`:t?o`
                    <label class="field">
                      <span>Content</span>
                      <textarea
                        class="code"
                        .value=${e.content}
                        @input=${s=>this.fileDialog={...e,content:s.target.value}}
                      ></textarea>
                    </label>
                  `:o`<pre class="content">${e.content}</pre>`}
          </div>
          <div class="modal-foot">
            <button class="btn" @click=${()=>this.fileDialog=null} ?disabled=${e.saving}>
              ${t?"Cancel":"Close"}
            </button>
            ${t?o`
                  <button
                    class="btn btn-primary"
                    @click=${this.saveFileDialog}
                    ?disabled=${e.loading||e.saving}
                  >${e.saving?"Saving…":"Save file"}</button>
                `:c}
          </div>
        </div>
      </div>
    `}renderEditDialog(){const e=this.editDialog;if(!e)return c;const t=!!this.modelSettings?.enable_step_models,s=!!(t&&this.modelSettings?.model_supported);String(this.modelSettings?.engine||"");const a=rr(this.modelSettings),n="edit-handoff-model-options",r=e.model.trim(),i=r&&r===e.rawModel?e.modelEngine:this.engineForModel(r);return o`
      <div class="modal-backdrop" @mousedown=${this.closeDialogsOnBackdrop}>
        <div class="modal is-wide" role="dialog" aria-modal="true" aria-label=${`Edit ${e.filename}`}>
          <div class="modal-head">
            <div>
              <h3>Edit ${e.filename}</h3>
              <p class="modal-sub">Update the markdown and how this handoff runs.</p>
            </div>
            <button class="btn" type="button" @click=${this.closeEditDialog} aria-label="Close">✕</button>
          </div>
          <div class="modal-body">
            ${e.error?o`<div class="notice is-error">${e.error}</div>`:c}
            ${e.loading?o`<p class="hint">Loading handoff…</p>`:o`
                  <label class="field">
                    <span>Content</span>
                    <textarea
                      class="code"
                      spellcheck="false"
                      .value=${e.content}
                      ?disabled=${e.saving}
                      @input=${l=>this.updateEdit({content:l.target.value})}
                    ></textarea>
                  </label>
                  <div class="edit-state-grid">
                    <label class="field">
                      <span>Run mode</span>
                      <select
                        .value=${e.mode}
                        ?disabled=${e.saving}
                        @change=${l=>this.updateEdit({mode:l.target.value})}
                      >
                        <option value="single">Single run</option>
                        <option value="steps">Steps</option>
                      </select>
                    </label>
                    <label class="field">
                      <span>Step parser</span>
                      <select
                        .value=${e.parser}
                        ?disabled=${e.saving||e.reparsing}
                        @change=${l=>{this.updateEdit({parser:l.target.value}),this.reparseEditTasks()}}
                      >
                        <option value="auto">Auto (detect)</option>
                        <option value="checkbox">Checkboxes</option>
                        <option value="numbered">Numbered list</option>
                        <option value="sections">Sections (headings)</option>
                        <option value="document">Whole document</option>
                      </select>
                    </label>
                    <label class="check-field">
                      <input
                        type="checkbox"
                        .checked=${e.enabled}
                        ?disabled=${e.saving}
                        @change=${l=>this.updateEdit({enabled:l.target.checked})}
                      >
                      <span>Enabled in queue</span>
                    </label>
                  </div>
                  ${t?this.modelSettings?.model_supported?o`
                          <label class="field model-edit-field">
                            <span>Handoff model override</span>
                            <div class="model-edit-line">
                              <input
                                type="text"
                                list=${n}
                                spellcheck="false"
                                placeholder=${`Default · ${a}`}
                                .value=${e.model}
                                ?disabled=${e.saving}
                                @input=${l=>this.updateEdit({model:l.target.value})}
                              >
                              ${this.ignoredEngineBadge(i||"")}
                            </div>
                          </label>
                        `:o`<p class="hint">Model overrides are not available for this engine.</p>`:o`<p class="hint">Model overrides are off. Enable “Per-step model overrides” in Settings → Engine to configure handoff and step models.</p>`}
                  <div class="edit-steps-section">
                    <div class="edit-steps-head">
                      <div>
                        <strong>Tasks &amp; step models</strong>
                        <span class="hint">${e.parsedSteps.length} task${e.parsedSteps.length===1?"":"s"} · applied when run mode is Steps</span>
                      </div>
                      <button
                        class="btn btn-small"
                        type="button"
                        ?disabled=${e.loading||e.saving||e.reparsing}
                        @click=${()=>void this.reparseEditTasks()}
                      >${e.reparsing?"Parsing…":"Reparse tasks"}</button>
                    </div>
                    ${e.parseError?o`<div class="notice is-error">${e.parseError}</div>`:c}
                    ${e.droppedOverrides.length?o`<div class="notice is-warn">Saved model override${e.droppedOverrides.length===1?"":"s"} for ${e.droppedOverrides.join(", ")} no longer match a task after re-parsing and will be removed on save.</div>`:c}
                    ${e.reparsing?o`<p class="hint">Parsing tasks…</p>`:e.parsedSteps.length?e.parsedSteps.map(l=>{const d=e.stepInputs[l.key]??"",p=e.savedStepModels?.[l.key],g=d.trim(),f=g&&p&&p.model===g?p.engine||"":this.engineForModel(g),u=e.loading||e.saving||e.reparsing;return o`
                              <div class="edit-step-row">
                                <div class="edit-step-main">
                                  <strong>${l.index+1}. ${l.title}${l.completed?" ✓":""}</strong>
                                  <span>${l.kind} · lines ${l.start_line}–${l.end_line}${l.section?` · ${l.section}`:""}</span>
                                </div>
                                <div class="edit-step-side">
                                  ${s?o`
                                        <label class="edit-step-model">
                                          <span>Model</span>
                                          <input
                                            type="text"
                                            list=${n}
                                            spellcheck="false"
                                            placeholder=${`Default · ${e.model.trim()||a}`}
                                            .value=${d}
                                            ?disabled=${e.saving}
                                            @input=${y=>this.updateEdit({stepInputs:{...e.stepInputs,[l.key]:y.target.value}})}
                                          >
                                          ${this.ignoredEngineBadge(f||"")}
                                        </label>
                                      `:c}
                                  ${this.editStepFormat(e)?o`
                                        <div class="edit-step-actions">
                                          <button
                                            class="btn step-mini"
                                            type="button"
                                            title="Move step up"
                                            aria-label=${`Move ${l.title} up`}
                                            ?disabled=${u||l.index===0}
                                            @click=${()=>this.moveEditStep(l.index,-1)}
                                          >↑</button>
                                          <button
                                            class="btn step-mini"
                                            type="button"
                                            title="Move step down"
                                            aria-label=${`Move ${l.title} down`}
                                            ?disabled=${u||l.index===e.parsedSteps.length-1}
                                            @click=${()=>this.moveEditStep(l.index,1)}
                                          >↓</button>
                                          <button
                                            class="btn btn-small btn-danger"
                                            type="button"
                                            title="Delete step from markdown"
                                            aria-label=${`Delete ${l.title}`}
                                            ?disabled=${u}
                                            @click=${()=>this.deleteEditStep(l.index)}
                                          >Delete</button>
                                        </div>
                                      `:c}
                                </div>
                              </div>
                            `}):o`<p class="hint">No tasks detected. In single mode this handoff still runs as one step.</p>`}
                    ${this.editStepFormat(e)?o`
                          <div class="edit-step-add">
                            <div class="edit-step-add-head">
                              <strong>Add custom step</strong>
                              <span class="hint">Writes a new task into the markdown; the parser stays the source of truth.</span>
                            </div>
                            <div class="edit-step-add-grid">
                              <label class="field">
                                <span>Step title</span>
                                <input
                                  type="text"
                                  spellcheck="false"
                                  placeholder="e.g. Update the changelog"
                                  .value=${e.stepDraft.title}
                                  ?disabled=${e.saving||e.reparsing}
                                  @input=${l=>this.updateStepDraft({title:l.target.value})}
                                >
                              </label>
                              <label class="field">
                                <span>Insert after</span>
                                <select
                                  .value=${e.stepDraft.placement}
                                  ?disabled=${e.saving||e.reparsing}
                                  @change=${l=>this.updateStepDraft({placement:l.target.value})}
                                >
                                  <option value="end">End of handoff</option>
                                  ${e.parsedSteps.map(l=>o`<option value=${`after:${l.index}`}>Step ${l.index+1}: ${l.title}</option>`)}
                                </select>
                              </label>
                            </div>
                            <label class="field">
                              <span>Step body (optional)</span>
                              <textarea
                                rows="3"
                                spellcheck="false"
                                placeholder="Extra instructions for this step"
                                .value=${e.stepDraft.body}
                                ?disabled=${e.saving||e.reparsing}
                                @input=${l=>this.updateStepDraft({body:l.target.value})}
                              ></textarea>
                            </label>
                            <div class="edit-step-add-actions">
                              <button
                                class="btn btn-small"
                                type="button"
                                ?disabled=${e.saving||e.reparsing}
                                @click=${this.addEditStep}
                              >+ Add step</button>
                              <span class="hint">Reordering and deleting also rewrite the markdown task lines.</span>
                            </div>
                          </div>
                        `:o`<p class="hint">Whole-document mode runs the file as one step. Choose another step parser to add, reorder, or delete steps.</p>`}
                  </div>
                  <datalist id=${n}>
                    ${this.modelSuggestions.map(l=>o`<option value=${l.value}>${l.engine||""}</option>`)}
                  </datalist>
                `}
          </div>
          <div class="modal-foot">
            <button class="btn" type="button" @click=${this.closeEditDialog} ?disabled=${e.saving}>Cancel</button>
            <button
              class="btn btn-primary"
              type="button"
              @click=${this.saveEditHandoff}
              ?disabled=${e.loading||e.saving||e.reparsing}
            >${e.saving?"Saving…":"Save changes"}</button>
          </div>
        </div>
      </div>
    `}renderImportDialog(){const e=this.importDialog;if(!e)return c;const t=e.preview,s=t?.tasks||[];return o`
      <div class="modal-backdrop" @mousedown=${this.closeDialogsOnBackdrop}>
        <div class="modal is-wide" role="dialog" aria-modal="true" aria-label="Import tasks">
          <div class="modal-head">
            <div>
              <h3>Import tasks</h3>
              <p class="modal-sub">Paste markdown or fetch a URL, preview the tasks, then add selected tasks.</p>
            </div>
            <button class="btn" @click=${()=>this.importDialog=null} aria-label="Close">✕</button>
          </div>
          <div class="modal-body">
            ${e.error?o`<div class="error">${e.error}</div>`:c}
            <div class="row-actions">
              <label class="field" style="flex:1;min-width:220px">
                <span>Fetch markdown URL</span>
                <input
                  placeholder="https://example.com/plan.md"
                  .value=${e.url}
                  @input=${a=>this.updateImport({url:a.target.value})}
                >
              </label>
              <button class="btn" @click=${this.fetchImportUrl} ?disabled=${e.fetching}>
                ${e.fetching?"Fetching…":"Fetch"}
              </button>
            </div>
            <div class="row-actions">
              <label class="field" style="min-width:220px">
                <span>Source name</span>
                <input
                  .value=${e.sourceName}
                  @input=${a=>this.updateImport({sourceName:a.target.value})}
                >
              </label>
              <label class="field">
                <span>Mode</span>
                <select
                  .value=${e.mode}
                  @change=${a=>this.updateImport({mode:a.target.value})}
                >
                  <option value="auto">Auto (detect)</option>
                  <option value="checkbox">Checkboxes</option>
                  <option value="numbered">Numbered list</option>
                  <option value="sections">Sections (headings)</option>
                  <option value="document">Whole document</option>
                </select>
              </label>
              <button class="btn" @click=${this.previewImport} ?disabled=${e.loading}>
                ${e.loading?"Previewing…":"Preview tasks"}
              </button>
            </div>
            <label class="field">
              <span>Markdown source</span>
              <textarea
                class="code"
                style="min-height:150px"
                placeholder="# Plan&#10;&#10;- [ ] First task&#10;- [ ] Second task"
                .value=${e.content}
                @input=${a=>this.updateImport({content:a.target.value,preview:null,selected:[]})}
              ></textarea>
            </label>
            ${t?o`
                  <div class="switch-row">
                    <div>
                      <strong>${s.length} task${s.length===1?"":"s"} found</strong>
                      <p>${t.completed||0} already completed. Source: ${t.source?.name||e.sourceName}</p>
                    </div>
                    <label>
                      <input
                        type="checkbox"
                        .checked=${e.includeCompleted}
                        @change=${this.toggleIncludeCompleted}
                      >
                      Include completed
                    </label>
                  </div>
                  <div class="switch-row">
                    <div>
                      <strong>Add as</strong>
                      <p>One handoff per task, or one combined handoff with steps.</p>
                    </div>
                    <select
                      .value=${e.addMode}
                      @change=${a=>this.updateImport({addMode:a.target.value})}
                    >
                      <option value="files">Separate handoffs</option>
                      <option value="substeps" ?disabled=${e.selected.length<2}>Combined steps handoff</option>
                    </select>
                  </div>
                  <div class="switch-row">
                    <div>
                      <strong>Add enabled</strong>
                      <p>Uncheck to add the new handoffs paused.</p>
                    </div>
                    <label>
                      <input
                        type="checkbox"
                        .checked=${e.enabled}
                        @change=${a=>this.updateImport({enabled:a.target.checked})}
                      >
                      Enabled
                    </label>
                  </div>
                  <div class="preview-list">
                    ${s.map(a=>{const n=a.completed&&!e.includeCompleted,r=e.selected.includes(a.index);return o`
                        <label class="import-row ${n?"is-disabled":""}">
                          <input
                            type="checkbox"
                            .checked=${r}
                            ?disabled=${n}
                            @change=${()=>this.toggleImportTask(a)}
                          >
                          <div class="upload-row-main">
                            <strong>${a.index+1}. ${a.title}</strong>
                            <span class="muted">
                              ${ir(a.kind)} · lines ${a.start_line}–${a.end_line}${a.section?` · ${a.section}`:""}
                              ${a.completed?" · completed":""}
                            </span>
                          </div>
                        </label>
                      `})}
                  </div>
                `:c}
          </div>
          <div class="modal-foot">
            <button class="btn" @click=${()=>this.importDialog=null} ?disabled=${e.saving}>Cancel</button>
            <button
              class="btn btn-primary"
              @click=${this.commitImport}
              ?disabled=${e.saving||!t||!e.selected.length}
            >${e.saving?"Adding…":`Add ${e.selected.length||""} selected`}</button>
          </div>
        </div>
      </div>
    `}render(){const e=dt(),t=this.currentRunnerId(),s=P.getFiles(t),a=this.filter.trim().toLowerCase(),n=s.filter(d=>!a||d.filename.toLowerCase().includes(a)||d.title.toLowerCase().includes(a)),r=s.some(d=>d.enabled),i=D.get().runners,l=s.filter(d=>d.enabled).length;return o`
      <input
        id="queueFileInput"
        type="file"
        accept=".md,text/markdown"
        multiple
        style="display:none"
        @change=${this.onFileInputChange}
      >
      <div class="drop-overlay" ?hidden=${!this.dragOverFiles}>Drop markdown files to add handoffs</div>
      <div class="page-head">
        <div>
          <p class="eyebrow">Queue</p>
          <h1>Handoffs</h1>
          <p class="page-sub">
            Each saved runner keeps its own queue and configuration. Only one run executes at a time.
          </p>
        </div>
        <div class="head-actions">
          <button class="btn" type="button" ?disabled=${this.runActive||this.loading||P.loading} @click=${this.refreshQueue}>Refresh</button>
          ${this.runActive?o`<button class="btn btn-danger" type="button" @click=${this.stopQueue}>Stop run</button>`:o`<button class="btn btn-primary" type="button" @click=${this.runQueue} ?disabled=${!r||!!D.get().busy.create}>▶ Run queue</button>`}
        </div>
      </div>

      <section class="card">
        <div class="queue-toolbar">
          <div class="runner-control">
            <span class="control-label">Runner</span>
            <div class="runner-row">
              <select class="runner-select" aria-label="Runner" @change=${this.handleRunnerChange} ?disabled=${this.runActive}>
                ${i.map(d=>o`<option value=${d.id} ?selected=${d.id===t}>
                      ${d.name}${d.is_default?"":` (${d.enabled_count}/${d.queue_count})`}
                    </option>`)}
              </select>
              <button
                class="icon-btn"
                type="button"
                @click=${()=>this.runnerMenuOpen=!this.runnerMenuOpen}
                title="Runner settings"
                aria-label="Runner settings"
                aria-expanded=${this.runnerMenuOpen?"true":"false"}
              >⚙</button>
              ${this.runnerMenuOpen?this.renderRunnerMenu():""}
            </div>
            <span class="runner-meta">
              ${e?`${e.enabled_count} enabled of ${e.queue_count} handoff${e.queue_count===1?"":"s"}`:""}
            </span>
          </div>
          <div class="toolbar-actions">
            <button class="btn" type="button" @click=${this.triggerFilePicker} ?disabled=${this.runActive}>Choose files</button>
            <button class="btn" type="button" @click=${this.openNewHandoff} ?disabled=${this.runActive}>+ New handoff</button>
            <button class="btn" type="button" @click=${this.openImportDialog} ?disabled=${this.runActive}>Import tasks</button>
          </div>
        </div>

        <div class="list-toolbar">
          <label class="search">
            <span aria-hidden="true">🔍</span>
            <input
              type="search"
              placeholder="Filter handoffs"
              aria-label="Filter handoffs"
              .value=${this.filter}
              @input=${d=>this.filter=d.target.value}
            >
            ${this.filter?o`<button class="search-clear" type="button" title="Clear filter" aria-label="Clear filter" @click=${()=>this.filter=""}>✕</button>`:c}
          </label>
          <span class="list-count">
            ${s.length?`${n.length} shown · ${l} enabled of ${s.length}`:"No handoffs"}
          </span>
        </div>

        ${!r&&s.length?o`<div class="notice is-warn">No handoff enabled — enable at least one file to run this runner's queue.</div>`:c}
        ${P.error?o`<div class="notice is-error">Error: ${P.error}</div>`:c}
        ${D.get().error?o`<div class="notice is-error">Error: ${D.get().error}</div>`:c}

        <div
          class="tree ${this.dragOver?"dragover":""}"
          @queue-row-move=${this.handleMove}
          @queue-row-toggle=${this.handleToggle}
          @queue-row-delete=${this.handleDelete}
          @queue-row-run=${this.handleRun}
          @queue-row-preview=${this.handlePreviewRow}
          @queue-row-edit=${this.handleEditRow}
          @queue-row-github-readonly=${this.handleGithubReadonly}
          @queue-row-parser-change=${this.handleParserChange}
          @queue-row-drop=${this.handleDropRow}
          @dragover=${d=>{d.preventDefault(),this.dragOver=!0}}
          @dragleave=${()=>this.dragOver=!1}
          @drop=${this.handleDrop}
        >
          ${this.loading||P.loading?o`<div class="spinner">Loading queue…</div>`:n.length?n.map((d,p)=>o`<queue-row
                      .file=${d}
                      .index=${p}
                      .total=${n.length}
                      .isRunning=${this.runActive}
                      .modelSettings=${this.modelSettings}
                      .modelSuggestions=${this.modelSuggestions}
                      @queue-row-model-change=${this.handleModelChange}
                      @queue-row-step-model-change=${this.handleStepModelChange}
                      @queue-row-set-mode=${this.handleModeChange}
                    ></queue-row>`):s.length&&a?o`
                    <div class="empty">
                      <h3>No handoffs match “${this.filter.trim()}”</h3>
                      <p>Try a different filename or title, or clear the filter.</p>
                      <div class="empty-actions">
                        <button class="btn btn-small" type="button" @click=${()=>this.filter=""}>Clear filter</button>
                      </div>
                    </div>
                  `:o`
                    <div class="empty">
                      <h3>Queue empty</h3>
                      <p>Drop markdown handoffs here, choose files from disk, or create a new handoff.</p>
                      <div class="empty-actions">
                        <button class="btn btn-small" type="button" ?disabled=${this.runActive} @click=${this.triggerFilePicker}>Choose files</button>
                        <button class="btn btn-small btn-primary" type="button" ?disabled=${this.runActive} @click=${this.openNewHandoff}>+ New handoff</button>
                      </div>
                    </div>
                  `}
        </div>
      </section>
      ${this.renderUploadDialog()}
      ${this.renderNewDialog()}
      ${this.renderFileDialog()}
      ${this.renderEditDialog()}
      ${this.renderImportDialog()}
    `}};H.styles=W`
    :host { display:block; max-width:1140px; margin:0 auto; padding:0 28px 88px; color:var(--text); position:relative; }
    *, *::before, *::after { box-sizing:border-box; }
    button, input, select, textarea { font:inherit; }
    h1, h2, h3, p { margin:0; }
    .page-head { display:flex; justify-content:space-between; align-items:flex-end; gap:24px; padding:30px 0 22px; flex-wrap:wrap; }
    .eyebrow { color:var(--accent); margin:0 0 7px; font-size:11.5px; font-weight:650; text-transform:uppercase; letter-spacing:.09em; }
    h1 { margin:0; font-size:27px; line-height:1.15; font-weight:700; letter-spacing:-.035em; }
    .page-sub { color:var(--text-secondary); margin:6px 0 0; font-size:13px; max-width:720px; }
    .head-actions { display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
    .btn { display:inline-flex; align-items:center; justify-content:center; gap:6px; padding:7px 12px; border:1px solid var(--border); border-radius:8px; background:var(--surface, var(--bg)); color:var(--text); cursor:pointer; font-size:13px; white-space:nowrap; }
    .btn:hover:not(:disabled) { background:var(--surface-2, rgba(120,120,128,.12)); }
    .btn:disabled { opacity:.48; cursor:not-allowed; }
    .btn-primary { background:var(--accent); border-color:var(--accent); color:var(--accent-ink, #fff); }
    .btn-primary:hover:not(:disabled) { background:var(--accent-hover, var(--accent)); }
    .btn-danger { color:var(--red, #c00); }
    .btn-small { padding:5px 9px; font-size:12px; }
    .icon-btn { width:34px; height:34px; display:inline-flex; align-items:center; justify-content:center; border:1px solid var(--border); border-radius:8px; background:var(--bg); color:var(--text); cursor:pointer; padding:0; }
    .icon-btn:hover:not(:disabled) { background:var(--surface-2); }
    .icon-btn:disabled { opacity:.45; cursor:not-allowed; }
    .card { background:var(--surface, var(--bg)); border:1px solid var(--border); border-radius:16px; padding:18px; box-shadow:var(--shadow-sm, none); display:grid; gap:14px; }
    .queue-toolbar { display:flex; align-items:flex-start; justify-content:space-between; gap:14px; flex-wrap:wrap; }
    .runner-control { display:flex; align-items:center; gap:10px; flex-wrap:wrap; position:relative; }
    .control-label { font-size:10.5px; font-weight:650; text-transform:uppercase; letter-spacing:.05em; color:var(--text-tertiary); }
    .runner-row { display:flex; align-items:center; gap:6px; position:relative; }
    select, .field select, .field input, .field textarea { padding:7px 9px; border-radius:8px; border:1px solid var(--border); background:var(--bg); color:var(--text); font:inherit; }
    .runner-select { min-width:190px; font-weight:600; }
    .runner-meta { font-size:12px; color:var(--text-secondary); }
    .runner-menu { position:absolute; top:calc(100% + 6px); left:0; z-index:40; background:var(--surface, var(--bg)); border:1px solid var(--border); border-radius:10px; padding:5px 0; box-shadow:var(--shadow-md, 0 8px 24px rgba(0,0,0,.18)); min-width:220px; display:grid; }
    .runner-menu button { display:block; width:100%; text-align:left; padding:8px 12px; background:transparent; border:none; border-radius:0; cursor:pointer; color:var(--text); font-size:12.5px; }
    .runner-menu button:hover:not(:disabled) { background:var(--surface-2); }
    .runner-menu button:disabled { opacity:.45; cursor:not-allowed; }
    .toolbar-actions { display:flex; gap:8px; flex-wrap:wrap; align-items:center; }
    .list-toolbar { display:flex; align-items:center; gap:10px; flex-wrap:wrap; }
    .search { display:flex; align-items:center; gap:6px; padding:6px 10px; border:1px solid var(--border); border-radius:8px; background:var(--bg); flex:1; min-width:210px; max-width:380px; }
    .search input { border:none; background:transparent; outline:none; color:var(--text); width:100%; padding:0; }
    .search-clear { border:none; background:transparent; color:var(--text-secondary); cursor:pointer; padding:0 2px; font-size:14px; line-height:1; }
    .list-count { color:var(--text-secondary); font-size:12px; margin-left:auto; white-space:nowrap; }
    .tree { display:grid; gap:10px; min-height:60px; }
    .tree.dragover { outline:2px dashed var(--accent); outline-offset:4px; border-radius:12px; }
    .notice { display:flex; align-items:center; gap:8px; padding:9px 11px; border-radius:9px; font-size:12.5px; border:1px solid var(--border); background:var(--surface-2, rgba(120,120,128,.05)); color:var(--text-secondary); line-height:1.45; }
    .notice.is-warn { border-color:rgba(255,149,0,.35); background:var(--amber-soft, rgba(255,149,0,.12)); color:var(--amber, #b25000); }
    .notice.is-error { border-color:rgba(255,59,48,.3); background:var(--red-soft, rgba(255,59,48,.1)); color:var(--red, #d70015); }
    .empty { display:grid; justify-items:center; gap:8px; padding:44px 20px; text-align:center; color:var(--text-secondary); border:1px dashed var(--border-strong, var(--border)); border-radius:12px; background:var(--surface-2, rgba(120,120,128,.04)); }
    .empty h3 { margin:0; font-size:15px; color:var(--text); }
    .empty p { max-width:520px; font-size:12.5px; line-height:1.5; }
    .empty-actions { display:flex; gap:8px; flex-wrap:wrap; justify-content:center; margin-top:2px; }
    .spinner { color:var(--text-secondary); font-size:12.5px; padding:26px; text-align:center; }
    .drop-overlay { position:fixed; inset:0; z-index:100; background:rgba(4,120,87,.12); backdrop-filter:blur(2px); border:3px dashed var(--accent); display:flex; align-items:center; justify-content:center; pointer-events:none; color:var(--text); font-size:20px; font-weight:650; }
    .drop-overlay[hidden] { display:none; }
    .modal-backdrop { position:fixed; inset:0; z-index:90; background:rgba(0,0,0,.42); display:flex; align-items:center; justify-content:center; padding:24px; }
    .modal { width:min(680px, 100%); max-height:calc(100vh - 48px); display:flex; flex-direction:column; background:var(--surface, var(--bg)); border:1px solid var(--border); border-radius:16px; box-shadow:var(--shadow-lg, 0 18px 60px rgba(0,0,0,.35)); overflow:hidden; }
    .modal.is-wide { width:min(820px, 100%); }
    .modal-head { display:flex; justify-content:space-between; align-items:flex-start; gap:12px; padding:16px 18px; border-bottom:1px solid var(--border); }
    .modal-head h3 { margin:0; font-size:17px; }
    .modal-sub { margin:4px 0 0; color:var(--text-secondary); font-size:12.5px; }
    .modal-body { padding:16px 18px; overflow:auto; display:grid; gap:12px; }
    .modal-foot { display:flex; justify-content:flex-end; gap:8px; padding:12px 18px; border-top:1px solid var(--border); }
    .field { display:grid; gap:5px; font-size:12.5px; color:var(--text-secondary); }
    .field input, .field select, .field textarea { width:100%; color:var(--text); }
    .field textarea { resize:vertical; font-family:inherit; }
    .field textarea.code { min-height:240px; font-family:var(--mono, ui-monospace, monospace); font-size:12.5px; }
    .row-actions { display:flex; gap:8px; flex-wrap:wrap; align-items:end; }
    .upload-row, .import-row { display:flex; align-items:flex-start; gap:10px; padding:10px 11px; border:1px solid var(--border); border-radius:9px; background:var(--surface-2, var(--bg)); }
    .upload-row-main { flex:1; min-width:0; display:grid; gap:2px; }
    .upload-row-main strong { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .muted { color:var(--text-secondary); font-size:12px; }
    .badge { padding:2px 6px; border-radius:4px; background:var(--surface-2, rgba(120,120,128,.14)); color:var(--text-secondary); font-size:10.5px; font-weight:600; white-space:nowrap; }
    .badge.is-steps { background:var(--accent-soft, rgba(4,120,87,.12)); color:var(--accent); }
    .preview-list { display:grid; gap:6px; max-height:270px; overflow:auto; }
    .import-row { cursor:pointer; }
    .import-row.is-disabled { opacity:.55; cursor:not-allowed; }
    .import-row input { margin-top:3px; }
    .switch-row { display:flex; align-items:center; justify-content:space-between; gap:12px; padding:9px 11px; border:1px solid var(--border); border-radius:9px; }
    .switch-row strong { display:block; font-size:12.5px; }
    .switch-row p { margin:2px 0 0; color:var(--text-secondary); font-size:11.5px; }
    .switch-row label { display:inline-flex; align-items:center; gap:6px; font-size:12px; }
    pre.content { margin:0; padding:12px; border:1px solid var(--border); border-radius:8px; background:var(--surface-2, var(--bg)); white-space:pre-wrap; overflow-wrap:anywhere; max-height:55vh; overflow:auto; font-family:var(--mono, ui-monospace, monospace); font-size:12.5px; }
    .hint { font-size:12px; color:var(--text-secondary); }
    .model-badge { padding:2px 6px; border-radius:5px; background:var(--amber-soft, rgba(255,149,0,.14)); color:var(--amber, #b25000); font-size:10.5px; font-weight:600; white-space:nowrap; }
    .edit-state-grid { display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:10px; align-items:end; }
    .edit-state-grid .check-field { display:flex; align-items:center; gap:7px; font-size:12.5px; color:var(--text); padding:8px 0; }
    .check-field input { accent-color:var(--accent); }
    .model-edit-field input { max-width:420px; }
    .model-edit-line { display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
    .edit-steps-section { border:1px solid var(--border); border-radius:10px; padding:12px; display:grid; gap:9px; background:var(--surface-2, rgba(120,120,128,.05)); }
    .edit-steps-head { display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; }
    .edit-steps-head strong { font-size:12.5px; }
    .edit-steps-head .hint { margin-left:6px; }
    .edit-step-row { display:flex; align-items:center; justify-content:space-between; gap:12px; padding:8px 10px; border:1px solid var(--border); border-radius:8px; background:var(--surface, var(--bg)); }
    .edit-step-main { min-width:0; display:grid; gap:2px; }
    .edit-step-main strong { font-size:12px; font-weight:600; }
    .edit-step-main span { font-size:11px; color:var(--text-secondary); }
    .edit-step-side { flex:none; display:flex; align-items:center; gap:6px; flex-wrap:wrap; justify-content:flex-end; }
    .edit-step-model { flex:none; display:flex; align-items:center; gap:6px; font-size:11.5px; color:var(--text-secondary); }
    .edit-step-model input { width:210px; max-width:100%; }
    .edit-step-actions { display:flex; align-items:center; gap:4px; }
    .step-mini { padding:4px 7px; min-width:28px; font-size:11.5px; line-height:1.2; }
    .edit-step-add { border:1px dashed var(--border-strong, var(--border)); border-radius:9px; padding:10px; display:grid; gap:8px; background:var(--surface, var(--bg)); }
    .edit-step-add-head { display:flex; align-items:baseline; justify-content:space-between; gap:10px; flex-wrap:wrap; }
    .edit-step-add-head strong { font-size:12px; }
    .edit-step-add-grid { display:grid; grid-template-columns:minmax(0, 1fr) 200px; gap:8px; }
    .edit-step-add textarea { min-height:54px; font-family:var(--mono, ui-monospace, monospace); font-size:12px; }
    .edit-step-add-actions { display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
    .filter { display:none; }
    @media (max-width: 760px) {
      :host { padding:0 14px 64px; }
      .page-head { align-items:flex-start; flex-direction:column; gap:14px; padding:22px 0 18px; }
      .page-head h1 { font-size:24px; }
      .card { padding:14px; border-radius:13px; }
      .queue-toolbar { align-items:stretch; }
      .runner-control, .toolbar-actions { width:100%; }
      .runner-select { flex:1; min-width:0; }
      .list-count { margin-left:0; }
      .search { max-width:none; }
      .edit-state-grid { grid-template-columns:1fr; }
      .edit-step-row { align-items:flex-start; flex-direction:column; }
      .edit-step-side { width:100%; justify-content:flex-start; }
      .edit-step-model, .edit-step-model input { width:100%; }
      .edit-step-add-grid { grid-template-columns:1fr; }
    }
  `;J([m()],H.prototype,"loading",2);J([m()],H.prototype,"runActive",2);J([m()],H.prototype,"filter",2);J([m()],H.prototype,"dragOver",2);J([m()],H.prototype,"dragOverFiles",2);J([m()],H.prototype,"runnerMenuOpen",2);J([m()],H.prototype,"uploadDialog",2);J([m()],H.prototype,"newDialog",2);J([m()],H.prototype,"fileDialog",2);J([m()],H.prototype,"editDialog",2);J([m()],H.prototype,"importDialog",2);J([m()],H.prototype,"modelSettings",2);J([m()],H.prototype,"modelSuggestions",2);H=J([V("queue-panel")],H);var dr=Object.defineProperty,cr=Object.getOwnPropertyDescriptor,_e=(e,t,s,a)=>{for(var n=a>1?void 0:a?cr(t,s):t,r=e.length-1,i;r>=0;r--)(i=e[r])&&(n=(a?i(t,s,n):i(n))||n);return a&&n&&dr(t,s,n),n};const pr={play:'<path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none"/>',eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',more:'<path d="M12 5h.01M12 12h.01M12 19h.01" stroke-width="2.6"/>',edit:'<path d="M4 20h4l10-10-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>'};function pt(e){return $e('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(pr[e]||"")+"</svg>")}function ur(e){return e==="success"?"Success":e==="failed"?"Failed":e==="cancelled"?"Cancelled":e==="running"?"Running":e==="skipped"?"Skipped":e||""}function hr(e){const t=String(e?.engine||"");if(t==="api")return String(e?.api_model||"server default");if(t==="opencode")return String(e?.opencode_model||"default model");if(t==="local"){const s=String(e?.model_path||"");return s?s.split(/[\\/]/).pop()||s:"no model selected"}return t==="cli"?String(e?.cli_model||"engine default"):"not configurable"}let oe=class extends O{constructor(){super(...arguments),this.index=0,this.total=0,this.isRunning=!1,this.modelSettings={},this.modelSuggestions=[],this.menuOpen=!1,this.showPreview=!1,this.dragging=!1,this.dragOver=!1,this.onDocumentClick=e=>{this.menuOpen&&(e.composedPath().includes(this)||(this.menuOpen=!1,this.requestUpdate()))}}relTime(e){if(!e)return"";const t=new Date(e),s=Date.now()-t.getTime(),a=Math.floor(s/1e3);if(a<60)return`${a}s ago`;const n=Math.floor(a/60);if(n<60)return`${n}m ago`;const r=Math.floor(n/60);return r<24?`${r}h ago`:`${Math.floor(r/24)}d ago`}connectedCallback(){super.connectedCallback(),document.addEventListener("click",this.onDocumentClick)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("click",this.onDocumentClick)}move(e){this.dispatchEvent(new CustomEvent("queue-row-move",{detail:{dir:e,filename:this.file.filename},bubbles:!0,composed:!0}))}toggleEnabled(e){const t=e?.target?.checked??!this.file.enabled;this.dispatchEvent(new CustomEvent("queue-row-toggle",{detail:{filename:this.file.filename,enabled:t},bubbles:!0,composed:!0}))}deleteFile(){this.dispatchEvent(new CustomEvent("queue-row-delete",{detail:{filename:this.file.filename},bubbles:!0,composed:!0}))}runFile(){this.dispatchEvent(new CustomEvent("queue-row-run",{detail:{filename:this.file.filename},bubbles:!0,composed:!0}))}editFile(){this.dispatchEvent(new CustomEvent("queue-row-edit",{detail:{filename:this.file.filename},bubbles:!0,composed:!0}))}openMenu(){this.menuOpen=!this.menuOpen,this.requestUpdate(),this.dispatchEvent(new CustomEvent("queue-row-menu",{detail:{filename:this.file.filename,open:this.menuOpen},bubbles:!0,composed:!0}))}menuAction(e){this.menuOpen=!1,this.requestUpdate();const t={filename:this.file.filename};e==="preview"?this.dispatchEvent(new CustomEvent("queue-row-preview",{detail:t,bubbles:!0,composed:!0})):e==="edit"?this.dispatchEvent(new CustomEvent("queue-row-edit",{detail:t,bubbles:!0,composed:!0})):e==="mode"?this.dispatchEvent(new CustomEvent("queue-row-set-mode",{detail:{...t,mode:this.file.mode==="steps"?"single":"steps"},bubbles:!0,composed:!0})):e==="github-readonly"?this.dispatchEvent(new CustomEvent("queue-row-github-readonly",{detail:{...t,enabled:!this.file.githubReadonly},bubbles:!0,composed:!0})):e==="up"?this.move("up"):e==="down"?this.move("down"):e==="delete"&&this.deleteFile()}togglePreview(){this.showPreview=!this.showPreview,this.requestUpdate()}onKeyDown(e){e.altKey&&(e.key==="ArrowUp"?(e.preventDefault(),this.move("up")):e.key==="ArrowDown"&&(e.preventDefault(),this.move("down")))}onDragStart(e){if(this.isRunning||this.showPreview){e.preventDefault();return}this.dragging=!0,this.requestUpdate(),e.dataTransfer.effectAllowed="move",e.dataTransfer.setData("text/plain",this.file.filename),this.dispatchEvent(new CustomEvent("queue-row-drag-start",{detail:{filename:this.file.filename},bubbles:!0,composed:!0}))}onDragOver(e){this.isRunning||this.showPreview||(e.preventDefault(),e.dataTransfer.dropEffect="move",this.dragOver=!0,this.requestUpdate())}onDragLeave(){this.dragOver=!1,this.requestUpdate()}onDrop(e){if(this.isRunning)return;e.preventDefault(),e.stopPropagation(),this.dragOver=!1,this.requestUpdate();const t=e.dataTransfer?.getData("text/plain");!t||t===this.file.filename||this.dispatchEvent(new CustomEvent("queue-row-drop",{detail:{from:t,to:this.file.filename},bubbles:!0,composed:!0}))}onDragEnd(){this.dragging=!1,this.dragOver=!1,this.requestUpdate(),this.dispatchEvent(new CustomEvent("queue-row-drag-end",{detail:{filename:this.file.filename},bubbles:!0,composed:!0}))}modelEditingEnabled(){return!!(this.modelSettings?.enable_step_models&&this.modelSettings?.model_supported)}activeEngine(){return String(this.modelSettings?.engine||"")}engineForModel(e){const t=this.modelSuggestions.find(s=>s.value===e);return t?t.engine:""}ignoredBadge(e){const t=this.activeEngine();return!e||!t||e===t?c:o`<span class="model-badge" title="Saved for another engine; ignored while running the current engine">ignored · ${e}</span>`}changeHandoffModel(e){const t=e.target.value.trim(),s=t&&t===(this.file.model||"")?this.file.modelEngine||"":this.engineForModel(t);this.dispatchEvent(new CustomEvent("queue-row-model-change",{detail:{filename:this.file.filename,model:t,engine:s},bubbles:!0,composed:!0}))}changeStepModel(e,t){const s=t.target.value.trim(),a=this.file.stepModels?.[e],n=s&&a&&a.model===s?a.engine||"":this.engineForModel(s);this.dispatchEvent(new CustomEvent("queue-row-step-model-change",{detail:{filename:this.file.filename,stepKey:e,model:s,engine:n},bubbles:!0,composed:!0}))}modelOptionsList(e){return o`
      <datalist id=${e}>
        ${this.modelSuggestions.map(t=>o`
          <option value=${t.value}>${t.engine?`${t.engine}`:""}</option>
        `)}
      </datalist>
    `}renderModelConfig(e){if(!this.modelSettings?.enable_step_models)return c;if(!this.modelSettings?.model_supported)return o`<div class="model-hint">Model overrides are not available for this engine.</div>`;const t=this.activeEngine(),s=hr(this.modelSettings),a=`queue-row-models-${this.file.filename.replace(/[^a-zA-Z0-9_-]+/g,"-")}`,n=this.file.model||"",r=this.file.modelEngine||"",i=e.length?e.map(l=>{const d=this.file.stepModels?.[l.key],p=d?.model||"",g=`Default · ${n||s}`;return o`
            <div class="preview-item">
              <div class="preview-item-main">
                <span class="preview-title">${l.index+1}. ${l.title}</span>
                <span class="preview-meta">${l.kind} · lines ${l.start_line}–${l.end_line}${l.completed?" · completed":""}${l.modelOverride?` · ${l.modelOverride}`:""}</span>
              </div>
              <label class="model-field step-model">
                <span>Model</span>
                <input
                  class="model-input"
                  type="text"
                  list=${a}
                  spellcheck="false"
                  .value=${p}
                  placeholder=${g}
                  ?disabled=${this.isRunning}
                  @change=${f=>this.changeStepModel(l.key,f)}
                >
                ${this.ignoredBadge(d?.engine||"")}
              </label>
            </div>
          `}):[o`<div class="empty">No tasks detected; this handoff runs as one step.</div>`];return o`
      <div class="model-config">
        <label class="model-field">
          <span>Handoff model</span>
          <input
            class="model-input"
            type="text"
            list=${a}
            spellcheck="false"
            .value=${n}
            placeholder=${`Default · ${s}`}
            ?disabled=${this.isRunning}
            @change=${this.changeHandoffModel}
          >
          ${this.ignoredBadge(r||"")}
        </label>
        <span class="model-hint">Applies to all steps unless overridden below${t?` · engine ${t}`:""}.</span>
      </div>
      ${this.file.stepsError?o`<div class="error">Error: ${this.file.stepsError}</div>`:c}
      ${e.length?o`<div class="preview-section">${i}</div>`:i[0]}
      ${this.modelOptionsList(a)}
    `}renderPreview(e){const t=new Map;for(const r of e){const i=r.section?.trim()||"General";t.has(i)||t.set(i,[]),t.get(i).push(r)}const s=Array.from(t.entries()),a=!!(this.modelSettings?.enable_step_models&&this.modelSettings?.model_supported),n=s.length?s.map(([r,i])=>o`
          <div class="preview-section">
            <div class="preview-section-title">${r}</div>
            ${i.map(l=>o`
              <div class="preview-item">
                <div class="preview-item-main">
                  <span class="preview-title">${l.index+1}. ${l.title}${l.completed?o`<span class="done-tag">Done</span>`:c}</span>
                  <span class="preview-meta">${l.kind} · lines ${l.start_line}–${l.end_line}</span>
                </div>
              </div>
            `)}
          </div>
        `):o`<div class="empty">No tasks detected; this handoff runs as one step.</div>`;return o`
      <div class="subpanel preview">
        <div class="subpanel-head">
          <div>
            <strong>Tasks &amp; models</strong>
            <span class="subpanel-meta">${e.length} task${e.length===1?"":"s"}</span>
          </div>
          <button class="btn-small" type="button" @click=${this.editFile} ?disabled=${this.isRunning}>
            ${pt("edit")}Edit handoff &amp; steps…
          </button>
        </div>
        ${a?this.renderModelConfig(e):o`
              ${this.renderModelConfig(e)}
              ${n}
            `}
      </div>
    `}render(){if(!this.file)return o``;const e=this.file.steps||[],t=["task",this.file.enabled?"":"paused",this.isRunning?"running":"",this.dragging?"dragging":"",this.dragOver?"dragover":""].filter(Boolean).join(" ");return o`
      <div
        class=${t}
        draggable=${!this.isRunning&&!this.showPreview}
        tabindex="0"
        @keydown=${this.onKeyDown}
        @dragstart=${this.onDragStart}
        @dragover=${this.onDragOver}
        @dragleave=${this.onDragLeave}
        @drop=${this.onDrop}
        @dragend=${this.onDragEnd}
        role="listitem"
        aria-grabbed=${this.isRunning?"true":"false"}
      >
        <div class="task-head">
          <span class="handle" title="Drag to reorder" ?aria-disabled=${this.isRunning} aria-label="Drag handle">⋮⋮</span>
          <span class="index" title=${`Position ${this.index+1} of ${this.total}`}>${String(this.index+1).padStart(2,"0")}</span>
          <div class="task-main">
            <div class="title-row">
              <span class="task-title" title=${this.file.filename}>${this.file.title}</span>
              ${this.file.enabled?o`<span class="badge is-on">Enabled</span>`:o`<span class="badge">Paused</span>`}
              ${this.file.githubReadonly?o`<span class="badge">GitHub RO</span>`:c}
              ${this.file.stepsMode?o`<span class="badge is-steps">Steps</span>`:c}
              ${this.file.changedSinceRun?o`<span class="badge is-warn">Changed</span>`:c}
              ${this.isRunning?o`<span class="badge is-live">Working</span>`:c}
              ${this.file.lastRun?o`<span class="badge is-${this.file.lastRun.status}">${ur(this.file.lastRun.status)} ${this.relTime(this.file.lastRun.finished_at)}</span>`:c}
            </div>
            <div class="task-sub">
              <span class="filename" title=${this.file.filename}>${this.file.filename}</span>
              ${this.file.stepsMode?o`
                    <select
                      class="parser-select"
                      aria-label=${`Step parser for ${this.file.filename}`}
                      ?disabled=${this.isRunning}
                      .value=${this.file.stepParser||"auto"}
                      @change=${s=>this.dispatchEvent(new CustomEvent("queue-row-parser-change",{detail:{filename:this.file.filename,parser:s.target.value},bubbles:!0,composed:!0}))}
                    >
                      <option value="auto">auto parser</option>
                      <option value="checkbox">checkbox</option>
                      <option value="numbered">numbered</option>
                      <option value="headings">headings</option>
                    </select>
                  `:c}
            </div>
          </div>
          <div class="task-actions">
            <label class="switch" title=${this.file.enabled?"Pause handoff":"Enable handoff"}>
              <input type="checkbox" ?checked=${this.file.enabled} ?disabled=${this.isRunning} @change=${this.toggleEnabled} aria-label=${`Enable ${this.file.filename}`}>
              <span class="slider"></span>
            </label>
            <button
              class="icon-btn run-btn"
              type="button"
              @click=${this.runFile}
              ?disabled=${this.isRunning||!this.file.enabled}
              title=${this.isRunning?"Running":this.file.enabled?"Run handoff":"Enable handoff to run"}
              aria-label=${`Run ${this.file.filename}`}
            >${pt("play")}</button>
            <button
              class="icon-btn"
              type="button"
              @click=${this.togglePreview}
              title="Tasks & models"
              aria-label="Tasks & models"
              aria-expanded=${this.showPreview?"true":"false"}
            >${pt("eye")}</button>
            <span class="row-menu-wrap">
              <button
                class="icon-btn"
                type="button"
                @click=${this.openMenu}
                title="More actions"
                aria-label="More actions"
                aria-haspopup="menu"
                aria-expanded=${this.menuOpen?"true":"false"}
              >${pt("more")}</button>
              ${this.menuOpen?o`
                    <div class="row-menu" role="menu">
                      <button role="menuitem" type="button" @click=${()=>this.menuAction("preview")}>Preview content</button>
                      <button role="menuitem" type="button" @click=${()=>this.menuAction("edit")} ?disabled=${this.isRunning}>Edit handoff, steps &amp; models…</button>
                      <button role="menuitem" type="button" @click=${()=>this.menuAction("mode")} ?disabled=${this.isRunning}>
                        ${this.file.mode==="steps"?"Run as single handoff":"Run as steps"}
                      </button>
                      <button role="menuitem" type="button" @click=${()=>this.menuAction("github-readonly")} ?disabled=${this.isRunning}>
                        GitHub read-only: ${this.file.githubReadonly?"on":"off"}
                      </button>
                      <button role="menuitem" type="button" @click=${()=>this.menuAction("up")} ?disabled=${this.isRunning||this.index===0}>Move up</button>
                      <button role="menuitem" type="button" @click=${()=>this.menuAction("down")} ?disabled=${this.isRunning||this.index===this.total-1}>Move down</button>
                      <button class="is-danger" role="menuitem" type="button" @click=${()=>this.menuAction("delete")} ?disabled=${this.isRunning}>Delete</button>
                    </div>
                  `:c}
            </span>
          </div>
        </div>
        ${this.showPreview?this.renderPreview(e):c}
      </div>
    `}};oe.styles=W`
    :host { display:block; }
    .task {
      position:relative;
      padding:12px 14px;
      border:1px solid var(--border);
      border-radius:12px;
      background:var(--surface-2, rgba(120,120,128,.05));
      transition:border-color .18s var(--ease, ease), box-shadow .18s var(--ease, ease), opacity .18s ease;
    }
    .task:hover { border-color:var(--border-strong, var(--border)); }
    .task.paused { opacity:.68; }
    .task.running { border-color:var(--accent); }
    .task.dragging { opacity:.38; }
    .task.dragover { box-shadow:0 0 0 2px var(--accent) inset; }
    .task:focus-within { outline:2px solid var(--accent-soft, rgba(4,120,87,.18)); outline-offset:2px; }
    .task-head { display:flex; align-items:center; gap:10px; }
    .handle { cursor:grab; user-select:none; color:var(--text-tertiary); font-size:15px; line-height:1; padding:0 2px; letter-spacing:-2px; flex:none; }
    .handle[aria-disabled="true"] { cursor:not-allowed; opacity:.4; }
    .index { flex:none; width:28px; height:28px; display:grid; place-items:center; border-radius:8px; background:var(--surface, var(--bg)); border:1px solid var(--border); color:var(--text-secondary); font-family:var(--mono, ui-monospace, monospace); font-size:11px; font-weight:600; }
    .task-main { flex:1; min-width:0; display:grid; gap:4px; }
    .title-row { display:flex; align-items:center; gap:6px; flex-wrap:wrap; min-width:0; }
    .task-title { font-size:13.5px; font-weight:650; letter-spacing:-.01em; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:100%; }
    .task-sub { display:flex; align-items:center; gap:8px; flex-wrap:wrap; min-width:0; }
    .filename { color:var(--text-secondary); font-size:11.5px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .badge { padding:2px 6px; border-radius:5px; background:rgba(120,120,128,.14); color:var(--text-secondary); font-size:10.5px; font-weight:600; white-space:nowrap; }
    .badge.is-on { background:var(--green-soft, rgba(52,199,89,.14)); color:var(--green, #248a3d); }
    .badge.is-steps { background:var(--accent-soft, rgba(4,120,87,.12)); color:var(--accent); }
    .badge.is-warn { background:var(--amber-soft, rgba(255,149,0,.14)); color:var(--amber, #b25000); }
    .badge.is-live { background:var(--live-soft, rgba(14,116,144,.12)); color:var(--live, #0e7490); }
    .badge.is-success { background:var(--green-soft, rgba(52,199,89,.14)); color:var(--green, #248a3d); }
    .badge.is-failed { background:var(--red-soft, rgba(255,59,48,.12)); color:var(--red, #d70015); }
    .badge.is-cancelled { background:var(--amber-soft, rgba(255,149,0,.14)); color:var(--amber, #b25000); }
    .task-actions { display:flex; align-items:center; gap:6px; flex:none; }
    .icon-btn { width:32px; height:32px; display:inline-flex; align-items:center; justify-content:center; border:1px solid var(--border); border-radius:8px; background:var(--surface, var(--bg)); color:var(--text); cursor:pointer; padding:0; }
    .icon-btn:hover:not(:disabled) { background:var(--surface-2, rgba(120,120,128,.12)); }
    .icon-btn:disabled { opacity:.4; cursor:not-allowed; }
    .icon-btn svg { width:15px; height:15px; }
    .icon-btn.run-btn { background:var(--accent); border-color:var(--accent); color:var(--accent-ink, #fff); }
    .icon-btn.run-btn:hover:not(:disabled) { background:var(--accent-hover, var(--accent)); }
    .icon-btn.run-btn:disabled { background:var(--surface, var(--bg)); color:var(--text-secondary); }
    .parser-select, .model-input { font-size:11.5px; padding:4px 7px; border-radius:6px; border:1px solid var(--border); background:var(--bg); color:var(--text); }
    .switch { position:relative; display:inline-block; width:36px; height:20px; flex:none; }
    .switch input { opacity:0; width:0; height:0; }
    .slider { position:absolute; cursor:pointer; inset:0; background:rgba(120,120,128,.32); transition:.2s; border-radius:20px; }
    .slider:before { position:absolute; content:""; height:16px; width:16px; left:2px; bottom:2px; background:white; transition:.2s; border-radius:50%; box-shadow:0 1px 2px rgba(0,0,0,.2); }
    input:checked + .slider { background:var(--switch-on, var(--accent)); }
    input:checked + .slider:before { transform:translateX(16px); }
    .switch input:disabled + .slider { opacity:.5; cursor:not-allowed; }
    .row-menu-wrap { position:relative; display:inline-block; }
    .row-menu { position:absolute; right:0; top:calc(100% + 5px); z-index:30; background:var(--surface, var(--bg)); border:1px solid var(--border); border-radius:10px; padding:5px 0; min-width:205px; box-shadow:var(--shadow-md, 0 8px 24px rgba(0,0,0,.18)); display:grid; }
    .row-menu button { display:block; width:100%; text-align:left; padding:8px 12px; border:none; border-radius:0; background:transparent; color:var(--text); white-space:nowrap; font-size:12.5px; cursor:pointer; }
    .row-menu button:hover:not(:disabled) { background:var(--surface-2, rgba(120,120,128,.1)); }
    .row-menu button:disabled { opacity:.42; cursor:not-allowed; }
    .row-menu button.is-danger { color:var(--red, #d70015); }
    .subpanel { margin-top:12px; padding-top:12px; border-top:1px solid var(--border); display:grid; gap:10px; }
    .subpanel-head { display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; }
    .subpanel-head strong { font-size:12.5px; }
    .subpanel-meta { color:var(--text-secondary); font-size:11.5px; margin-left:6px; }
    .btn-small { display:inline-flex; align-items:center; gap:5px; padding:4px 8px; border-radius:6px; border:1px solid var(--border); background:var(--bg); color:var(--text); cursor:pointer; font-size:11.5px; }
    .btn-small:hover:not(:disabled) { background:var(--surface-2); }
    .btn-small svg { width:12px; height:12px; }
    .model-config { display:flex; align-items:center; gap:10px; flex-wrap:wrap; padding:9px 10px; border:1px solid var(--border); border-radius:9px; background:var(--surface, var(--bg)); }
    .model-field { display:flex; align-items:center; gap:6px; font-size:11.5px; color:var(--text-secondary); min-width:0; }
    .model-field input { width:220px; max-width:100%; }
    .model-field.step-model input { width:190px; }
    .model-hint { color:var(--text-tertiary); font-size:11px; }
    .model-badge { padding:2px 6px; border-radius:5px; background:var(--amber-soft, rgba(255,149,0,.14)); color:var(--amber, #b25000); font-size:10.5px; font-weight:600; white-space:nowrap; }
    .preview-section { display:grid; gap:4px; }
    .preview-section-title { font-size:10.5px; font-weight:650; text-transform:uppercase; letter-spacing:.05em; color:var(--text-tertiary); margin-top:2px; }
    .preview-item { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:6px 0; border-bottom:1px solid var(--border); font-size:12px; }
    .preview-item:last-child { border-bottom:none; }
    .preview-item-main { min-width:0; display:grid; gap:2px; }
    .preview-title { font-weight:550; }
    .preview-meta { color:var(--text-secondary); font-size:11px; }
    .done-tag { color:var(--green, #248a3d); font-size:10.5px; font-weight:600; margin-left:4px; }
    .empty { color:var(--text-secondary); font-size:12px; padding:4px 0; }
    .error { color:var(--red, #d70015); font-size:12px; }
    @media (max-width: 760px) {
      .task-head { flex-wrap:wrap; align-items:flex-start; }
      .task-main { flex-basis:calc(100% - 80px); }
      .task-actions { width:100%; justify-content:flex-end; padding-top:2px; }
      .model-config { align-items:stretch; }
      .model-field { flex-direction:column; align-items:flex-start; }
      .model-field input { width:100%; }
      .preview-item { align-items:flex-start; flex-direction:column; }
    }
  `;_e([G({type:Object})],oe.prototype,"file",2);_e([G({type:Number})],oe.prototype,"index",2);_e([G({type:Number})],oe.prototype,"total",2);_e([G({type:Boolean})],oe.prototype,"isRunning",2);_e([G({attribute:!1})],oe.prototype,"modelSettings",2);_e([G({attribute:!1})],oe.prototype,"modelSuggestions",2);_e([m()],oe.prototype,"menuOpen",2);oe=_e([V("queue-row")],oe);var gr=Object.defineProperty,fr=Object.getOwnPropertyDescriptor,ge=(e,t,s,a)=>{for(var n=a>1?void 0:a?fr(t,s):t,r=e.length-1,i;r>=0;r--)(i=e[r])&&(n=(a?i(t,s,n):i(n))||n);return a&&n&&gr(t,s,n),n};const mr={stop:'<rect x="6" y="6" width="12" height="12" rx="2.6" fill="currentColor" stroke="none"/>',refresh:'<path d="M20 11.5a8 8 0 1 1-2.4-5.7"/><path d="M20 4v5.2h-5.2"/>',history:'<path d="M3 12a9 9 0 1 0 2.6-6.3"/><path d="M3 4.5V9h4.5"/><path d="M12 8v4.5l3 1.8"/>'};function ut(e){return $e('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(mr[e]||"")+"</svg>")}function Q(e,t="info"){window.dispatchEvent(new CustomEvent("toast",{detail:{message:e,type:t},bubbles:!0,composed:!0}))}function br(e,t){try{const s=localStorage.getItem(e);return s===null?t:s}catch{return t}}function vr(e,t){try{localStorage.setItem(e,t)}catch{}}const Ks={preview:"Preview",opencode:"OpenCode",cli:"Custom CLI",local:"llama.cpp",api:"Local API"};let ne=class extends O{constructor(){super(...arguments),this.now=Date.now(),this.settings={},this.llama={},this.llamaLastLog="",this.plugins=[],this.taskOutputTaskId=null,this.switchingLlama=!1,this.retryWhole=br("hr-retry-whole","0")==="1",this.offs=[],this.lastActiveItemId=null}connectedCallback(){super.connectedCallback(),this.unsubscribe=L.subscribe(()=>this.requestUpdate()),this.offs.push(ue.on("llama",e=>{this.llama=e&&typeof e=="object"?e:{}})),this.offs.push(ue.on("llama_log",e=>{e&&e.text!=null&&(this.llamaLastLog=String(e.text))})),this.timer=window.setInterval(()=>{const e=L.get(),t=e.state==="running"||e.state==="stopping",s=e.tasks.some(a=>a.status==="running"||a.status==="waiting");(t||s)&&(this.now=Date.now())},1e3),this._loadInitial()}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribe?.(),this.unsubscribe=void 0,this.timer&&(window.clearInterval(this.timer),this.timer=void 0);for(const e of this.offs)try{e()}catch{}this.offs=[]}async _loadInitial(){const[e,t,s]=await Promise.allSettled([h.getSettingsValues(),h.getLlamaStatus(),h.getPlugins()]);e.status==="fulfilled"&&(this.settings=e.value||{}),t.status==="fulfilled"&&(this.llama=t.value||{}),s.status==="fulfilled"&&(this.plugins=Array.isArray(s.value?.plugins)?s.value.plugins:[]),L.get().seenSnapshot||ee.refreshSnapshot()}updated(){const t=L.get().run,s=this._currentItem(t);if(s&&this.lastActiveItemId!==s.id){this.lastActiveItemId=s.id;const a=this.shadowRoot?.querySelector("#runItems"),n=this.shadowRoot?.querySelector(`#runItems [data-item-id="${s.id}"]`);if(a&&n){const r=a.getBoundingClientRect(),i=n.getBoundingClientRect();(i.top<r.top||i.bottom>r.bottom)&&(a.scrollTop+=i.top-r.top-(a.clientHeight-i.height)/2)}}else t||(this.lastActiveItemId=null)}_engineLabel(e){if(!e)return"—";if(Ks[e])return Ks[e];const t=this.plugins.find(s=>s.kind==="provider"&&s.id===e);return t?t.name:e}_runEngineLabel(e){if(!e)return"—";if(e.engine)return this._engineLabel(e.engine);const t=String(e.command_template||"");return t.startsWith("OpenCode")?"OpenCode":t.startsWith("llama.cpp")?"llama.cpp":t.startsWith("Local API")?"Local API":"Custom CLI"}_currentItem(e){if(!e||!Array.isArray(e.items))return null;const t=e.items.filter(s=>s.status==="running");return t.find(s=>s.parent_id)||t[0]||null}_shortModel(e){const t=String(e||""),s=t.split(/[\\/]/).pop()||t;return s.length>24?s.slice(0,23)+"…":s}_durationOf(e){if(!e||!e.started_at)return null;const t=new Date(e.started_at).getTime(),s=e.finished_at?new Date(e.finished_at).getTime():this.now;return Number.isNaN(t)||Number.isNaN(s)?null:Math.max(0,s-t)}_taskElapsed(e){const t=e.started_at||e.created_at;if(!t)return"";const s=e.finished_at?new Date(e.finished_at).getTime():this.now,a=new Date(t).getTime();return Number.isNaN(a)||Number.isNaN(s)?"":se(Math.max(0,s-a))}_formatApprovalDetail(e){const t=e.tool_name||"tool",s=e.arguments&&typeof e.arguments=="object"?e.arguments:{};let a="";if(t==="run_command")a=String(s.command||e.summary||"");else if(t==="write_file")a="Path: "+String(s.path||"")+`

`+String(s.content||"");else if(t==="edit_file")a="Path: "+String(s.path||"")+`

--- old ---
`+String(s.old_text||"")+`

+++ new +++
`+String(s.new_text||"");else try{a=JSON.stringify(s,null,2)}catch{a=String(s)}return a.length>8e3&&(a=a.slice(0,8e3)+`
…`),a}_approvalVerdict(e,t){if(!e)return null;const s=t.pendingReview;return!s||s.approval_id!==e.id||!s.verdict?null:s.verdict}_verdictLabel(e){return{allow:"Review says: safe to allow",deny:"Review says: do not run",escalate:"Review says: your call"}[String(e.decision||"")]||"Review verdict"}_verdictClass(e){const t=String(e.decision||"");return t==="allow"||t==="deny"||t==="escalate"?"is-"+t:""}_verdictMeta(e){return[e.risk+" risk",e.confidence+" confidence",e.source==="model"?"local model":"deterministic judge"].join(" · ")}async _stopRun(){if(L.get().busy.stop)return;await ee.stopRun()?Q("Stopping the run…","info"):Q(L.get().lastError||"Could not stop the run.","error")}async _rerun(){const e=L.get().run;if(!e||!Array.isArray(e.items)||!e.items.length)return;const t=[...new Set(e.items.filter(r=>!r.parent_id).map(r=>r.filename))];if(!t.length)return;let s=new Set;try{const r=await h.getQueue();s=new Set((r.items||[]).map(i=>i.filename))}catch{s=new Set}const a=t.filter(r=>s.has(r));if(!a.length){Q("Those handoff files are no longer in the folder.","error");return}a.length<t.length&&Q(t.length-a.length+" missing file(s) will be skipped.","info"),await ee.startRun(a)||Q(L.get().lastError||"Could not start the run.","error")}async _retryFailed(){const t=L.get().run;if(!t)return;if(!me(t).length){Q("There are no failed handoffs to retry.","info");return}await ee.retryFailed(this.retryWhole)||Q(L.get().lastError||"Could not retry the run.","error")}_onRetryWholeChange(e){this.retryWhole=e.target.checked,vr("hr-retry-whole",this.retryWhole?"1":"0")}_goHistory(){this.dispatchEvent(new CustomEvent("navigate-tab",{detail:"history",bubbles:!0,composed:!0}))}async _decideApproval(e){await ee.decideApproval(e)||Q(L.get().lastError||"Could not answer the approval.","error")}async _showTaskOutput(e){this.taskOutputTaskId=e,await ee.loadTaskOutput(e,{offset:0})||Q(L.get().lastError||"Could not load task output.","error")}async _refreshTaskOutput(){if(!this.taskOutputTaskId)return;await ee.loadTaskOutput(this.taskOutputTaskId,{offset:0})||Q(L.get().lastError||"Could not load task output.","error")}_closeTaskOutput(){this.taskOutputTaskId=null}async _stopTask(e){const t=await ee.stopTask(e);Q(t?"Stopping background task…":L.get().lastError||"Could not stop the task.",t?"info":"error")}async _toggleLlama(){if(this.switchingLlama)return;const e=String(this.llama?.state||"stopped"),t=e==="running"||e==="loading"||e==="stopping";this.switchingLlama=!0;try{if(t){const s=await h.llamaStop();s&&(this.llama=s),Q("Stopping the local model…","info")}else{const s=await h.llamaStart(String(this.settings.model_path||""));s?.status&&(this.llama=s.status),Q("Loading the local model…","info")}}catch(s){Q(s?.message||"Could not control the local model.","error")}finally{this.switchingLlama=!1}}_renderApproval(e){const t=e.pendingApproval;if(!t)return o`<section class="card approval-banner" id="approvalBanner" hidden aria-live="assertive"></section>`;const s=t.tool_name||"tool",a=this._approvalVerdict(t,e),n=!!e.busy.approval;return o`
      <section class="card approval-banner" id="approvalBanner" aria-live="assertive">
        <div class="approval-head">
          <span class="status-dot is-warning" aria-hidden="true"></span>
          <div>
            <strong id="approvalTitle">Approval needed · ${s}</strong>
            <p class="muted" id="approvalSub">
              ${t.summary?"Requested: "+t.summary:"The local model wants to use a tool that can change the workspace."}
            </p>
          </div>
        </div>
        <pre class="approval-args" id="approvalArgs">${this._formatApprovalDetail(t)}</pre>
        <div class="approval-verdict" id="approvalVerdict" ?hidden=${!a}>
          ${a?o`
                <span class="approval-verdict-badge ${this._verdictClass(a)}" id="approvalVerdictBadge">${this._verdictLabel(a)}</span>
                <div class="approval-verdict-body">
                  <p class="muted" id="approvalVerdictMeta">${this._verdictMeta(a)}</p>
                  <p id="approvalVerdictReason">${a.reason||""}</p>
                </div>
              `:c}
        </div>
        <div class="approval-actions">
          <button
            class="btn btn-danger btn-small"
            id="approvalDenyBtn"
            type="button"
            ?disabled=${n}
            @click=${()=>this._decideApproval("deny")}
          >Deny</button>
          <button
            class="btn btn-secondary btn-small"
            id="approvalRunBtn"
            type="button"
            ?disabled=${n}
            @click=${()=>this._decideApproval("allow_all_run")}
          >Allow for this run</button>
          <button
            class="btn btn-primary btn-small"
            id="approvalAllowBtn"
            type="button"
            ?disabled=${n}
            @click=${()=>this._decideApproval("allow")}
          >Allow</button>
        </div>
      </section>
    `}_renderLlamaStrip(){const e=this.llama||{},t=String(e.state||"stopped"),s=this.settings.engine==="local"||L.get().run?.engine==="local",a=t==="running"?"is-running":t==="loading"?"is-loading":t==="error"?"is-error":"",n=t==="running"?"Local model ready":t==="loading"?"Loading model…":t==="error"?"Model error":t==="stopping"?"Stopping model…":"Local model idle",r=this.llamaLastLog||e.message||xs(this.settings.model_path)||"No model loaded",i=t==="running"||t==="loading"||t==="stopping";return o`
      <div class="llama-strip" id="llamaStrip" ?hidden=${!s}>
        <div class="llama-strip-main">
          <span class="status-dot ${a}" id="llamaDot"></span>
          <div>
            <strong id="llamaTitle">${n}</strong>
            <p id="llamaLine" title=${r}>${r}</p>
          </div>
        </div>
        <button
          class="btn btn-small btn-secondary"
          id="llamaToggle"
          type="button"
          aria-label="Start local model"
          ?disabled=${this.switchingLlama}
          @click=${this._toggleLlama}
        >${i?"Stop model":"Start model"}</button>
      </div>
    `}_renderRunItemRow(e,t,s,a){const n=e.status,i=n==="running"||n==="waiting_on_tasks"?o`<span class="mini-spinner"></span>`:o`<span
          class="status-dot ${n==="success"?"is-running":n==="failed"?"is-error":""}"
        ></span>`;let l="";if(e.started_at&&e.finished_at){const u=new Date(e.started_at).getTime(),y=new Date(e.finished_at).getTime();!Number.isNaN(u)&&!Number.isNaN(y)&&(l=" · "+se(y-u))}const d=e.note&&n!=="success"?String(e.note):"",p=!!d&&(n==="skipped"||n==="cancelled"),g=t?(e.step_index||0)+"/"+s+" · "+(e.title||e.filename):e.filename,f=!!(a&&a.id===e.id&&(t||s===0));return o`
      <div
        class="run-item ${t?"is-substep":""} is-${n}"
        data-item-id=${e.id}
        aria-current=${f?"step":c}
        title=${e.note||""}
      >
        ${i}
        <span class="run-item-name">${g}</span>
        ${!t&&s?o`<span class="run-item-badge">${s} step${s===1?"":"s"}</span>`:c}
        ${e.model?o`<span class="run-item-model" title=${e.model}>${this._shortModel(e.model)}</span>`:c}
        ${d?o`<span class="run-item-note" title=${d}>${d}</span>`:c}
        <span class="run-item-state">
          ${p?"":n+l}
        </span>
      </div>
    `}_renderRunItems(e,t){if(!e||!Array.isArray(e.items)||!e.items.length)return o`<div class="run-item"><span class="run-item-name muted">No steps yet</span></div>`;const s=e.items.filter(n=>!n.parent_id),a=new Map;for(const n of e.items)if(n.parent_id!=null){const r=a.get(n.parent_id)||[];r.push(n),a.set(n.parent_id,r)}return s.map(n=>{const r=a.get(n.id)||[];return o`
        ${this._renderRunItemRow(n,!1,r.length,t)}
        ${r.map(i=>this._renderRunItemRow(i,!0,r.length,t))}
      `})}_renderTaskRow(e){const t=e.status,s=t==="running"||t==="waiting",a=s?o`<span class="mini-spinner"></span>`:o`<span
          class="status-dot ${t==="success"?"is-running":t==="failed"||t==="interrupted"?"is-error":""}"
        ></span>`,n=this._taskElapsed(e);return o`
      <div class="run-task is-${t}" data-task-id=${e.id}>
        ${a}
        <span class="run-task-name" title=${e.title||e.id}>${e.title||e.id}</span>
        <span class="run-task-state">${t}${n?" · "+n:""}</span>
        <span class="run-task-actions">
          <button class="term-tool" type="button" @click=${()=>this._showTaskOutput(e.id)}>Output</button>
          ${s?o`<button class="term-tool is-danger" type="button" @click=${()=>this._stopTask(e.id)}>Stop</button>`:c}
        </span>
      </div>
    `}_renderTaskOutput(e){const t=this.taskOutputTaskId,s=t?e.tasks.find(n=>n.id===t):null,a=t?e.taskOutputs[t]||"(no output yet)":"";return o`
      <div class="task-output" id="taskOutput" ?hidden=${!t}>
        <div class="task-output-head">
          <strong id="taskOutputTitle">
            ${s?s.title||t:t?"Task "+t:"Task output"}
          </strong>
          <div>
            <button class="term-tool" id="taskOutputRefresh" type="button" @click=${this._refreshTaskOutput}>Refresh</button>
            <button class="term-tool" id="taskOutputClose" type="button" @click=${this._closeTaskOutput}>Close</button>
          </div>
        </div>
        <pre id="taskOutputText">${a}</pre>
      </div>
    `}render(){const e=L.get(),t=e.run,s=e.state,a=s==="running"||s==="stopping",n=this._currentItem(t),r=a?s==="stopping"?"stopping":"running":t?t.status:"idle",i=r.charAt(0).toUpperCase()+r.slice(1),l=a?r==="stopping"?"is-stopping":"is-running":t?"is-"+t.status:"",d=this._durationOf(t),p=this._runEngineLabel(t);let g="No active run",f="Start the queue and every handoff will stream here.";if(t){g=a?n?n.filename:s==="stopping"?"Stopping…":"Starting…":"Run #"+t.id;const E=t.completed_steps??t.completed_items??0,Sa=t.total_steps??t.total_items??0,Ss=t.completed_items??0,Es=t.total_items??0,Ea=t.total_steps!=null&&t.total_steps!==t.total_items,Nt=(e.tasks||[]).filter(it=>it.status==="running"||it.status==="waiting"),Ca=Array.isArray(t.items)&&t.items.some(it=>it.status==="waiting_on_tasks");f=a?Ca&&Nt.length?"Agent finished · waiting for "+Nt.length+" background task"+(Nt.length===1?"":"s")+".":Ea?"Working through "+E+" of "+Sa+" steps · "+Ss+" of "+Es+" files.":"Working through "+Ss+" of "+Es+" handoffs.":t.status==="success"?"Everything finished cleanly.":t.status==="cancelled"?"Stopped before the queue finished.":t.status==="failed"?"One or more handoffs failed. Open history for the full output.":"Run finished."}let u="Start the queue and every handoff will stream here.";a&&t?u="Running "+(t.completed_items||0)+" of "+t.total_items+(n?" · "+n.filename:" · preparing"):t&&(u="Last run #"+t.id+" · "+t.status+" · "+se(d)+(t.runner_name?" · "+t.runner_name:""));const y=t?t.completed_steps??t.completed_items??0:0,C=t?t.total_steps??t.total_items??0:0,F=C?Math.min(100,Math.round(y/C*100)):0,U=a?n?n.filename:"…":"—",N=me(t).length,ke=(e.context||{}).kv_cache_pct,Se=ke!=null&&Number.isFinite(Number(ke)),Ot=Se?Math.max(0,Math.min(100,Number(ke))):0,Y=e.tasks||[],We=Y.filter(E=>E.status==="running"||E.status==="waiting").length;return o`
      <div class="page-head">
        <div>
          <p class="eyebrow">Runner</p>
          <h1>Live output</h1>
          <p class="page-sub" id="runnerHeadSub">${u}</p>
        </div>
        <div class="page-head-actions">
          <button
            class="btn btn-small btn-secondary"
            id="runnerRetryBtn"
            type="button"
            ?disabled=${a||N===0||!!e.busy.retry}
            title=${N?`Retry ${N} failed item(s)`:"No failed items"}
            aria-label="Retry failed steps"
            @click=${this._retryFailed}
          >${ut("refresh")}<span>Retry failed${N?` (${N})`:""}</span></button>
          <label class="mini-check" title="Retry the whole handoff instead of only the failed steps">
            <input
              type="checkbox"
              id="retryWholeHandoff"
              .checked=${this.retryWhole}
              @change=${this._onRetryWholeChange}
            ><span>Whole handoff</span>
          </label>
          <button
            class="btn btn-small btn-secondary"
            id="runnerHistoryBtn"
            type="button"
            aria-label="Open history"
            @click=${this._goHistory}
          >${ut("history")}<span>Open history</span></button>
        </div>
      </div>

      ${this._renderApproval(e)}

      <div class="grid runner-grid">
        <section class="card run-card">
          <div class="run-head">
            <span class="pill ${l}" id="runPill">${i}</span>
            <span class="mono muted" id="runElapsed">${ua(d)}</span>
          </div>
          <h2 id="runTitle">${g}</h2>
          <p class="muted" id="runSubtitle">${f}</p>

          <div class="progress-track" aria-hidden="true">
            <div class="progress-fill" id="runProgress" style=${`width:${F}%`}></div>
          </div>

          <div class="run-stats">
            <div>
              <span>Current</span>
              <strong id="runCurrent" title=${n?n.filename:""}>${U}</strong>
            </div>
            <div>
              <span>Completed</span>
              <strong id="runCount">${y} / ${C}</strong>
            </div>
            <div>
              <span>Engine</span>
              <strong id="runEngine">${p}</strong>
            </div>
            ${t?.runner_name?o`<div>
                  <span>Runner</span>
                  <strong id="runRunner">${t.runner_name}</strong>
                </div>`:c}
            ${Se?o`<div id="runKvStat" title=${`llama.cpp KV cache ${Number(ke).toFixed(1)}% full`}>
                  <span>KV cache</span>
                  <strong id="runKv">${Math.round(Ot)}%</strong>
                </div>`:c}
          </div>

          <div class="run-controls">
            <button
              class="btn btn-danger"
              id="stopBtn"
              type="button"
              ?disabled=${!a||!!e.busy.stop}
              aria-label="Stop current run"
              @click=${this._stopRun}
            >${ut("stop")}<span>Stop</span></button>
            <button
              class="btn btn-secondary"
              id="rerunBtn"
              type="button"
              ?disabled=${a||!t||!t.items||!t.items.length||!!e.busy.start}
              aria-label="Run again"
              @click=${this._rerun}
            >${ut("refresh")}<span>Run again</span></button>
          </div>

          ${this._renderLlamaStrip()}

          <div class="run-items-wrap">
            <h3>Steps</h3>
            <div class="run-items" id="runItems">${this._renderRunItems(t,n)}</div>
          </div>

          <div class="run-tasks-wrap" id="runTasksWrap" ?hidden=${Y.length===0}>
            <h3>
              Background tasks
              <span class="muted" id="runTasksCount">
                ${We?`(${We} active)`:`(${Y.length})`}
              </span>
            </h3>
            <div class="run-tasks" id="runTasks">${Y.map(E=>this._renderTaskRow(E))}</div>
          </div>

          ${this._renderTaskOutput(e)}
        </section>

        <section class="card terminal-card">
          <terminal-view .engineLabel=${p}></terminal-view>
        </section>
      </div>
    `}};ne.styles=W`
    :host {
      display: block;
      max-width: 1140px;
      margin: 0 auto;
      padding: 0 28px 88px;
    }
    *, *::before, *::after { box-sizing: border-box; }
    button { font: inherit; cursor: pointer; }
    h1, h2, h3, p { margin: 0; }
    .muted { color: var(--text-secondary); }
    .mono { font-family: var(--mono); }
    .page-head {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 24px;
      padding: 30px 0 22px;
      flex-wrap: wrap;
    }
    .eyebrow {
      font-size: 11.5px;
      font-weight: 650;
      letter-spacing: 0.09em;
      text-transform: uppercase;
      color: var(--accent);
      margin-bottom: 7px;
    }
    .page-head h1 {
      font-size: 27px;
      line-height: 1.15;
      font-weight: 700;
      letter-spacing: -0.035em;
    }
    .page-sub {
      margin-top: 6px;
      font-size: 13px;
      color: var(--text-secondary);
      max-width: 720px;
    }
    .page-head-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      flex: none;
      flex-wrap: wrap;
    }
    .mini-check {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 11px;
      color: var(--text-secondary);
      cursor: pointer;
      user-select: none;
    }
    .mini-check input {
      width: 13px;
      height: 13px;
      accent-color: var(--accent);
      cursor: pointer;
    }
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      height: 40px;
      padding: 0 19px;
      border: 0;
      border-radius: 999px;
      font-size: 13.5px;
      font-weight: 600;
      letter-spacing: -0.01em;
      white-space: nowrap;
      transition: background 0.2s var(--ease), color 0.2s var(--ease),
        transform 0.15s var(--ease), box-shadow 0.2s var(--ease), opacity 0.2s;
      outline: none;
    }
    .btn svg { width: 15px; height: 15px; flex: none; }
    .btn:active { transform: scale(0.97); }
    .btn:focus-visible { box-shadow: 0 0 0 4px var(--accent-soft); }
    .btn:disabled { opacity: 0.38; pointer-events: none; }
    .btn-primary { background: var(--brand-gradient); color: var(--brand-surface); }
    .btn-secondary { background: rgba(120, 120, 128, 0.13); color: var(--text); }
    .btn-secondary:hover { background: rgba(120, 120, 128, 0.2); }
    .btn-danger { background: var(--red-soft); color: var(--red); }
    .btn-danger:hover { background: rgba(255, 59, 48, 0.2); }
    .btn-small { height: 32px; padding: 0 13px; font-size: 12.5px; }

    .card {
      position: relative;
      background: var(--surface-raised);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      box-shadow: var(--shadow-sm);
      backdrop-filter: saturate(160%) blur(24px);
      -webkit-backdrop-filter: saturate(160%) blur(24px);
      padding: 24px;
    }
    .grid { display: grid; gap: 20px; }
    .runner-grid {
      grid-template-columns: 370px minmax(0, 1fr);
      align-items: stretch;
      height: calc(100dvh - 221px);
      min-height: 520px;
    }
    .run-card {
      display: flex;
      flex-direction: column;
      min-height: 0;
      min-width: 0;
      overflow: hidden;
    }
    .run-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 15px;
    }
    .pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      height: 24px;
      padding: 0 10px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 650;
      letter-spacing: 0.015em;
      background: rgba(120, 120, 128, 0.13);
      color: var(--text-secondary);
    }
    .pill.is-running { background: var(--live-soft); color: var(--live); }
    .pill.is-stopping { background: var(--amber-soft); color: var(--amber); }
    .pill.is-success { background: var(--green-soft); color: var(--green); }
    .pill.is-failed { background: var(--red-soft); color: var(--red); }
    .pill.is-cancelled { background: var(--amber-soft); color: var(--amber); }
    .run-card h2 {
      font-size: 21px;
      font-weight: 650;
      letter-spacing: -0.03em;
      line-height: 1.2;
      overflow-wrap: anywhere;
    }
    .run-card > .muted {
      margin-top: 5px;
      font-size: 12.5px;
      line-height: 1.5;
    }
    .progress-track {
      height: 6px;
      border-radius: 99px;
      background: rgba(120, 120, 128, 0.18);
      overflow: hidden;
      margin: 22px 0 18px;
    }
    .progress-fill {
      height: 100%;
      width: 0;
      border-radius: inherit;
      background: var(--brand-gradient);
      transition: width 0.5s var(--spring);
      box-shadow: 0 0 12px rgba(16, 185, 129, 0.28);
    }
    .run-stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(72px, 1fr));
      gap: 10px;
      padding-bottom: 20px;
      border-bottom: 1px solid var(--border);
    }
    .run-stats div { min-width: 0; }
    .run-stats span {
      display: block;
      font-size: 10.5px;
      font-weight: 550;
      color: var(--text-tertiary);
      letter-spacing: 0.02em;
      text-transform: uppercase;
      margin-bottom: 3px;
    }
    .run-stats strong {
      display: block;
      font-size: 12.5px;
      font-weight: 600;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .run-controls { display: flex; gap: 9px; margin-top: 18px; }
    .run-controls .btn { flex: 1; }
    .llama-strip {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-top: 14px;
      padding: 11px 13px;
      border-radius: 13px;
      background: var(--surface-2);
      border: 1px solid var(--border);
    }
    .llama-strip-main { display: flex; align-items: flex-start; gap: 9px; min-width: 0; }
    .llama-strip-main .status-dot { margin-top: 6px; }
    .llama-strip-main strong { display: block; font-size: 12px; font-weight: 650; }
    .llama-strip-main p {
      font-size: 10.5px;
      color: var(--text-tertiary);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      max-width: 190px;
    }
    .status-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--text-tertiary);
      flex: none;
      transition: background 0.25s, box-shadow 0.25s;
    }
    .status-dot.is-warning {
      background: #f5a524;
      box-shadow: 0 0 0 4px rgba(245, 165, 36, 0.15);
    }
    .status-dot.is-running {
      background: var(--green-bright);
      box-shadow: 0 0 0 3px var(--green-soft);
    }
    .status-dot.is-loading {
      background: var(--amber-bright);
      box-shadow: 0 0 0 3px var(--amber-soft);
      animation: pulse 1.4s infinite;
    }
    .status-dot.is-error {
      background: var(--red-bright);
      box-shadow: 0 0 0 3px var(--red-soft);
    }
    @keyframes pulse { 50% { opacity: 0.5; } }
    @keyframes spin { to { transform: rotate(360deg); } }
    .mini-spinner {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      border: 1.6px solid var(--accent-soft);
      border-top-color: var(--accent);
      animation: spin 0.8s linear infinite;
      flex: none;
    }

    .run-items-wrap {
      margin-top: 20px;
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: column;
    }
    .run-items-wrap h3,
    .run-tasks-wrap h3 {
      font-size: 10.5px;
      font-weight: 650;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--text-tertiary);
      margin-bottom: 9px;
    }
    .run-items {
      display: flex;
      flex-direction: column;
      gap: 2px;
      max-height: none;
      flex: 1;
      min-height: 0;
      overflow-y: auto;
    }
    .run-items::-webkit-scrollbar { width: 10px; }
    .run-items::-webkit-scrollbar-thumb {
      background: rgba(120, 120, 128, 0.28);
      border-radius: 99px;
      border: 3px solid transparent;
      background-clip: padding-box;
    }
    .run-item {
      display: flex;
      align-items: center;
      gap: 9px;
      padding: 7px 8px;
      border-radius: 8px;
      font-size: 12px;
      color: var(--text-secondary);
      flex: none;
      min-width: 0;
    }
    .run-item.is-substep { padding-left: 28px; }
    .run-item.is-running { background: var(--accent-soft); color: var(--text); }
    .run-item.is-waiting_on_tasks {
      background: var(--amber-soft, var(--accent-soft));
      color: var(--text);
    }
    .run-item.is-waiting_on_tasks .run-item-state { color: var(--amber); }
    .run-item-name {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      flex: 1;
    }
    .run-item-badge {
      flex: none;
      padding: 1px 6px;
      border-radius: 999px;
      background: var(--code-bg);
      color: var(--text-secondary);
      font-size: 10px;
      font-weight: 600;
      white-space: nowrap;
    }
    .run-item-model {
      flex: none;
      max-width: 130px;
      padding: 1px 6px;
      border-radius: 999px;
      background: var(--code-bg);
      color: var(--text-tertiary);
      font-family: var(--mono);
      font-size: 10px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .run-item-note {
      flex: 0 1 auto;
      max-width: 38%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: 10.5px;
      color: var(--red);
    }
    .run-item.is-cancelled .run-item-note,
    .run-item.is-skipped .run-item-note { color: var(--amber); }
    .run-item-state {
      flex: none;
      margin-left: auto;
      font-size: 10.5px;
      color: var(--text-tertiary);
      text-transform: capitalize;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
    .run-item.is-success .run-item-state { color: var(--green); }
    .run-item.is-failed .run-item-state { color: var(--red); }
    .run-item.is-cancelled .run-item-state,
    .run-item.is-skipped .run-item-state { color: var(--amber); }

    .run-tasks-wrap { margin-top: 18px; }
    .run-tasks {
      display: flex;
      flex-direction: column;
      gap: 2px;
      max-height: 180px;
      overflow-y: auto;
    }
    .run-task {
      display: flex;
      align-items: center;
      gap: 9px;
      padding: 7px 8px;
      border-radius: 8px;
      font-size: 12px;
      color: var(--text-secondary);
    }
    .run-task.is-running,
    .run-task.is-waiting { background: var(--accent-soft); color: var(--text); }
    .run-task-name {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      flex: 1;
    }
    .run-task-state { flex: none; font-size: 10.5px; color: var(--text-tertiary); }
    .run-task.is-success .run-task-state { color: var(--green); }
    .run-task.is-failed .run-task-state,
    .run-task.is-interrupted .run-task-state { color: var(--red); }
    .run-task-actions { flex: none; display: flex; gap: 4px; }
    .term-tool {
      height: 24px;
      padding: 0 8px;
      border: 1px solid var(--border);
      border-radius: 6px;
      background: var(--surface);
      color: var(--text-secondary);
      font-size: 10px;
      font-weight: 600;
    }
    .term-tool:hover { background: var(--surface-2); color: var(--text); }
    .term-tool.is-danger { color: var(--red); }

    .task-output {
      margin-top: 14px;
      border: 1px solid var(--border);
      border-radius: 10px;
      background: var(--terminal-bg);
      overflow: hidden;
    }
    .task-output-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 8px 10px;
      border-bottom: 1px solid var(--border);
      font-size: 12px;
      color: var(--terminal-text);
    }
    .task-output pre {
      margin: 0;
      padding: 10px;
      max-height: 260px;
      overflow: auto;
      font-family: var(--mono);
      font-size: 11.5px;
      line-height: 1.5;
      color: var(--terminal-text);
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }

    .terminal-card {
      display: flex;
      flex-direction: column;
      padding: 0;
      overflow: hidden;
      background: var(--terminal-bg);
      border-color: rgba(255, 255, 255, 0.08);
      box-shadow: var(--shadow-md);
      min-height: 520px;
      min-width: 0;
    }

    .approval-banner {
      margin-bottom: 16px;
      border: 1px solid rgba(245, 165, 36, 0.45);
      background: rgba(245, 165, 36, 0.07);
    }
    .approval-head { display: flex; align-items: flex-start; gap: 12px; }
    .approval-head .status-dot { margin-top: 5px; }
    .approval-head p { margin: 4px 0 0; }
    .approval-args {
      margin: 14px 0;
      padding: 12px 14px;
      max-height: 280px;
      overflow: auto;
      border-radius: 10px;
      background: rgba(0, 0, 0, 0.28);
      color: var(--text);
      font-family: var(--mono);
      font-size: 12px;
      line-height: 1.5;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }
    .approval-verdict {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      margin: 0 0 14px;
      padding: 10px 14px;
      border-radius: 10px;
      background: var(--code-bg);
    }
    .approval-verdict[hidden] { display: none; }
    .approval-verdict-badge {
      flex: none;
      padding: 3px 10px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 600;
      white-space: nowrap;
    }
    .approval-verdict-badge.is-allow { color: var(--green); background: var(--green-soft); }
    .approval-verdict-badge.is-deny { color: var(--red); background: var(--red-soft); }
    .approval-verdict-badge.is-escalate { color: var(--amber); background: var(--amber-soft); }
    .approval-verdict-body { min-width: 0; }
    .approval-verdict-body p { margin: 0; }
    .approval-verdict-body .muted { margin-bottom: 2px; font-size: 11px; }
    .approval-actions {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      flex-wrap: wrap;
    }

    @media (max-width: 980px) {
      .runner-grid { grid-template-columns: minmax(0, 1fr); height: auto; min-height: 0; }
      .terminal-card { min-height: 420px; }
    }
    @media (max-width: 760px) {
      :host { padding: 0 14px 64px; }
      .page-head { align-items: flex-start; flex-direction: column; gap: 14px; padding: 22px 0 18px; }
      .page-head h1 { font-size: 24px; }
      .page-head-actions { width: 100%; }
      .runner-grid { display: flex; flex-direction: column; }
      .terminal-card { order: 1; min-height: 60dvh; }
      .run-card { order: 2; }
      .run-item { flex-wrap: wrap; row-gap: 2px; }
      .run-item-note { max-width: 52%; }
      .run-item-state { font-size: 9.5px; }
      .card { padding: 18px; }
      .terminal-card { padding: 0; }
    }
  `;ge([m()],ne.prototype,"now",2);ge([m()],ne.prototype,"settings",2);ge([m()],ne.prototype,"llama",2);ge([m()],ne.prototype,"llamaLastLog",2);ge([m()],ne.prototype,"plugins",2);ge([m()],ne.prototype,"taskOutputTaskId",2);ge([m()],ne.prototype,"switchingLlama",2);ge([m()],ne.prototype,"retryWhole",2);ne=ge([V("runner-panel")],ne);var xr=Object.defineProperty,yr=Object.getOwnPropertyDescriptor,K=(e,t,s,a)=>{for(var n=a>1?void 0:a?yr(t,s):t,r=e.length-1,i;r>=0;r--)(i=e[r])&&(n=(a?i(t,s,n):i(n))||n);return a&&n&&xr(t,s,n),n};function wr(e){return $e('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+{terminal:'<path d="m4 17 6-6-6-6"/><path d="M12 19h8"/>'}[e]+"</svg>")}function Ie(e,t="info"){window.dispatchEvent(new CustomEvent("toast",{detail:{message:e,type:t},bubbles:!0,composed:!0}))}function Ht(e,t){try{const s=localStorage.getItem(e);return s===null?t:s}catch{return t}}function ht(e,t){try{localStorage.setItem(e,t)}catch{}}function Qs(e){if(!e)return"";const t=new Date(e);return Number.isNaN(t.getTime())?"":t.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}function Js(e){if(!e||!Array.isArray(e.items))return null;const t=e.items.filter(s=>s.status==="running");return t.find(s=>s.parent_id)||t[0]||null}let B=class extends O{constructor(){super(...arguments),this.engineLabel="—",this.logs=[],this.partialLines={},this.run=null,this.runState="idle",this.context=null,this.showTime=Ht("hr-term-time",window.innerWidth<600?"0":"1")==="1",this.wrap=Ht("hr-term-wrap","1")==="1",this.autoScroll=Ht("hr-auto-scroll","1")==="1",this.pinned=!0,this.unseen=0,this.clearedCount=0,this.hiddenPartials={},this.now=Date.now(),this.previousRunId=null,this.scrollPending=!0}connectedCallback(){super.connectedCallback(),this._sync(L.get()),this.unsubscribe=L.subscribe(e=>this._sync(e)),this.timer=window.setInterval(()=>{(this.runState==="running"||this.runState==="stopping")&&(this.now=Date.now())},1e3)}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribe?.(),this.unsubscribe=void 0,this.timer&&(window.clearInterval(this.timer),this.timer=void 0)}_sync(e){const t=this.logs,s=e.logs||[],a=e.run,n=a?a.id:null,r=n!==this.previousRunId,i=this.partialLines;let l=this.clearedCount,d=this.unseen,p=this.pinned,g=this.hiddenPartials;if(r)l=0,d=0,p=!0,g={},this.scrollPending=!0;else if(s.length<t.length)l=0,d=0,p=!0,g={},this.scrollPending=!0;else if(s.length>t.length){const f=s.length-t.length;this.autoScroll&&p?this.scrollPending=!0:d+=f}else t.length>0&&s.length>0&&s[0]!==t[0]&&(l=0,d=0,p=!0,g={},this.scrollPending=!0);e.partialLines!==i&&this.autoScroll&&p&&(this.scrollPending=!0),this.previousRunId=n,this.logs=s,this.partialLines=e.partialLines||{},this.run=a,this.runState=e.state,this.context=e.context,this.clearedCount=l,this.unseen=d,this.pinned=p,this.hiddenPartials=g}updated(){if(!this.scrollPending)return;const e=this.shadowRoot?.querySelector("#terminal");e&&(e.scrollTop=e.scrollHeight,this.scrollPending=!1)}_visibleLogs(){const e=Math.min(this.clearedCount,this.logs.length);return this.logs.slice(e)}_visiblePartials(){return Object.entries(this.partialLines||{}).filter(([e,t])=>this.hiddenPartials[e]!==t)}_terminalText(){return this._visibleLogs().map(e=>(e.ts?`[${Qs(e.ts)}] `:"")+e.text).join(`
`)}_runDurationMs(){const e=this.run;if(!e||!e.started_at)return null;const t=new Date(e.started_at).getTime(),s=e.finished_at?new Date(e.finished_at).getTime():this.now;return Number.isNaN(t)||Number.isNaN(s)?null:Math.max(0,s-t)}_onScroll(e){const t=e.currentTarget;t.scrollHeight-t.scrollTop-t.clientHeight<40?(this.pinned=!0,this.unseen=0):this.pinned=!1}_toggleTime(){this.showTime=!this.showTime,ht("hr-term-time",this.showTime?"1":"0")}_toggleWrap(){this.wrap=!this.wrap,ht("hr-term-wrap",this.wrap?"1":"0")}_onAutoScroll(e){const t=e.target.checked;this.autoScroll=t,ht("hr-auto-scroll",t?"1":"0"),t&&(this.pinned=!0,this.unseen=0,this.scrollPending=!0)}_jumpLatest(){this.autoScroll=!0,ht("hr-auto-scroll","1"),this.pinned=!0,this.unseen=0,this.scrollPending=!0}async _copy(){const e=this._terminalText();if(!e){Ie("There is no output to copy yet.","info");return}try{await navigator.clipboard.writeText(e),Ie("Output copied.","success")}catch{Ie("Could not copy the output.","error")}}_download(){const e=this._terminalText();if(!e){Ie("There is no output to save yet.","info");return}const t=new Blob([e],{type:"text/plain;charset=utf-8"}),s=URL.createObjectURL(t),a=document.createElement("a");a.href=s,a.download="handoff-run-"+(this.run?this.run.id:"output")+".log",document.body.appendChild(a),a.click(),a.remove(),window.setTimeout(()=>URL.revokeObjectURL(s),1e3),Ie("Output saved.","success")}_clear(){this.clearedCount=this.logs.length,this.hiddenPartials={...this.partialLines},this.unseen=0,Ie("Visible output cleared. New output will keep streaming.","info")}_streamClass(e){const t=e.stream||"stdout",s=String(e.text||"");let a="";return t==="tool"&&(s.startsWith("→")?a=" log-tool-start":s.startsWith("←")&&(a=" log-tool-result")),`log-line log-${t}${a}`}_renderStatusBar(){const t=(this.runState==="running"||this.runState==="stopping")&&!!this.run,s=this.context||{},a=s.context_tokens,n=s.context_window,r=a!=null&&Number.isFinite(Number(a)),i=n!=null&&Number.isFinite(Number(n))&&Number(n)>0;let l="—";if(r){const u=Math.max(0,Math.round(Number(a)));l=i?xt(u)+" / "+xt(Math.round(Number(n))):xt(u)+" tok"}const d=s.kv_cache_pct,p=d!=null&&Number.isFinite(Number(d))?Math.round(Math.max(0,Math.min(100,Number(d))))+"%":"—",g=Js(this.run);let f="—";return g?f=g.filename||"—":this.runState==="stopping"?f="Stopping…":t&&(f="Starting…"),o`
      <div class="runner-status-bar ${t?"is-active":""}" id="runnerStatusBar" ?hidden=${!t}>
        <div class="status-bar-content">
          <div class="status-item">
            <span class="status-label">Context</span>
            <span class="status-value" id="statusContext">${l}</span>
          </div>
          <div class="status-item">
            <span class="status-label">KV Cache</span>
            <span class="status-value" id="statusKv">${p}</span>
          </div>
          <div class="status-item">
            <span class="status-label">Engine</span>
            <span class="status-value" id="statusEngine">${this.engineLabel}</span>
          </div>
          <div class="status-item">
            <span class="status-label">Elapsed</span>
            <span class="status-value" id="statusElapsed">${ua(this._runDurationMs())}</span>
          </div>
          <div class="status-item">
            <span class="status-label">Step</span>
            <span class="status-value" id="statusStep">${f}</span>
          </div>
        </div>
      </div>
    `}render(){const e=this.run?`Live output · Run #${this.run.id}`:"Live output",t=this._visibleLogs(),s=this._visiblePartials(),a=this.runState==="running"||this.runState==="stopping",n=Js(this.run);let r="Waiting for a run",i="Output will stream here line by line.";a&&(r=n?`Starting ${n.filename}…`:"Preparing the run…",i="Output will appear as soon as the engine writes to the log.");const l=this.logs.length>=is&&this.clearedCount===0;return o`
      <div class="terminal-head">
        <div class="terminal-dots" aria-hidden="true"><span></span><span></span><span></span></div>
        <span class="terminal-title" id="termTitle">${e}</span>
        <div class="terminal-tools">
          <button
            class="term-tool"
            id="termTimeBtn"
            type="button"
            title="Show timestamps"
            aria-pressed=${this.showTime?"true":"false"}
            @click=${this._toggleTime}
          >12:00</button>
          <button
            class="term-tool"
            id="termWrapBtn"
            type="button"
            title="Toggle line wrapping"
            aria-pressed=${this.wrap?"true":"false"}
            @click=${this._toggleWrap}
          >Wrap</button>
          <button class="term-tool" id="termCopyBtn" type="button" title="Copy all output" @click=${this._copy}>Copy</button>
          <button class="term-tool" id="termDownloadBtn" type="button" title="Download output" @click=${this._download}>Save</button>
          <button class="term-tool" id="termClearBtn" type="button" title="Clear the visible output" @click=${this._clear}>Clear</button>
          <label class="mini-check">
            <input
              type="checkbox"
              id="autoScroll"
              .checked=${this.autoScroll}
              @change=${this._onAutoScroll}
            ><span>Auto-scroll</span>
          </label>
        </div>
      </div>

      <div
        class="terminal ${this.showTime?"":"hide-time"} ${this.wrap?"":"nowrap"}"
        id="terminal"
        role="log"
        aria-live="off"
        aria-relevant="additions"
        @scroll=${this._onScroll}
      >
        ${t.length===0&&s.length===0?o`
              <div class="terminal-empty">
                ${wr("terminal")}
                <strong>${r}</strong>
                <span>${i}</span>
              </div>
            `:o`
              ${l?o`<div class="log-line log-meta log-more">
                    <span class="log-time"></span>
                    <span class="log-text">Earlier output omitted — open History for the full log.</span>
                  </div>`:c}
              ${t.map(d=>o`<div class=${this._streamClass(d)}>
                  <span class="log-time" ?hidden=${!d.ts}>${d.ts?Qs(d.ts):""}</span>
                  <span class="log-text">${d.text}</span>
                </div>`)}
              ${s.map(([d,p])=>{const g=d.split(":").slice(1).join(":")||"stdout";return o`<div class="log-line log-${g} log-partial" data-partial=${d}>
                  <span class="log-time"></span>
                  <span class="log-text">${p}</span>
                </div>`})}
            `}
      </div>

      <button
        class="jump-latest"
        id="jumpLatestBtn"
        type="button"
        ?hidden=${this.unseen<=0}
        @click=${this._jumpLatest}
      >Jump to latest <span id="jumpLatestCount">${this.unseen}</span></button>

      ${this._renderStatusBar()}
    `}};B.styles=W`
    :host {
      display: flex;
      flex-direction: column;
      flex: 1;
      min-height: 0;
      position: relative;
    }
    *, *::before, *::after { box-sizing: border-box; }
    button { font: inherit; cursor: pointer; }
    .terminal-head {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px 10px;
      min-height: 46px;
      padding: 7px 12px;
      background: var(--terminal-head);
      border-bottom: 1px solid var(--terminal-line);
      flex: none;
    }
    .terminal-dots { display: flex; gap: 6px; }
    .terminal-dots span {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #3a3d44;
    }
    .terminal-dots span:nth-child(1) { background: #ff5f57; }
    .terminal-dots span:nth-child(2) { background: #febc2e; }
    .terminal-dots span:nth-child(3) { background: #28c840; }
    .terminal-title {
      flex: 1;
      min-width: 90px;
      font-size: 11.5px;
      font-weight: 550;
      color: #9aa1ad;
      letter-spacing: 0.01em;
    }
    .terminal-tools {
      display: flex;
      align-items: center;
      gap: 5px;
      flex-wrap: wrap;
      margin-left: auto;
    }
    .term-tool {
      height: 24px;
      padding: 0 8px;
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: 6px;
      background: rgba(255, 255, 255, 0.05);
      color: #9aa1ad;
      font-size: 10px;
      font-weight: 600;
      transition: background 0.15s, color 0.15s;
    }
    .term-tool:hover { background: rgba(255, 255, 255, 0.12); color: #e7ebf1; }
    .term-tool[aria-pressed="false"] { opacity: 0.55; }
    .mini-check {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 11px;
      color: #8b929e;
      cursor: pointer;
      user-select: none;
    }
    .mini-check input {
      width: 13px;
      height: 13px;
      accent-color: var(--accent);
      cursor: pointer;
    }
    .terminal {
      flex: 1;
      min-height: 0;
      overflow-y: auto;
      overscroll-behavior: contain;
      padding: 14px 17px 20px;
      font-family: var(--mono);
      font-size: 12px;
      line-height: 1.62;
      color: var(--terminal-text);
      scrollbar-color: rgba(255, 255, 255, 0.16) transparent;
    }
    .terminal-empty {
      height: 100%;
      min-height: 360px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      gap: 7px;
      color: #69707d;
      font-family: var(--font);
      font-size: 12.5px;
      line-height: 1.5;
    }
    .terminal-empty strong { color: #9ba3b0; font-size: 13.5px; font-weight: 600; }
    .terminal-empty svg { width: 26px; height: 26px; margin-bottom: 4px; opacity: 0.55; }
    .log-line {
      display: flex;
      gap: 12px;
      padding: 1px 0;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      animation: log-in 0.16s ease-out both;
    }
    .log-time {
      flex: none;
      width: 58px;
      color: var(--terminal-dim);
      font-size: 10.5px;
      padding-top: 1px;
      user-select: none;
    }
    .log-text { min-width: 0; flex: 1; }
    .log-system .log-text { color: #8fb7ff; }
    .log-system .log-time { color: #42506a; }
    .log-error .log-text { color: #ff8b84; }
    .log-meta .log-text { color: #8b929e; font-style: italic; }
    .log-llama .log-text { color: #7d8aa0; }
    .log-tool .log-text { color: #c9a7ff; }
    .log-tool .log-time { color: #5e5473; }
    .log-tool.log-tool-start .log-text { color: #8fb7ff; }
    .log-tool.log-tool-result .log-text { color: #9be7b0; }
    .terminal.hide-time .log-time { display: none; }
    .terminal.nowrap .log-line { white-space: pre; }
    .terminal.nowrap .log-text { white-space: pre; overflow-wrap: normal; }
    .log-more .log-text { color: #c7a96b; }
    .log-partial { opacity: 0.75; }
    .terminal::-webkit-scrollbar { width: 10px; }
    .terminal::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.14);
      border-radius: 99px;
      border: 3px solid transparent;
      background-clip: padding-box;
    }
    .jump-latest {
      position: absolute;
      right: 18px;
      bottom: 50px;
      z-index: 2;
      height: 30px;
      padding: 0 12px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      border-radius: 999px;
      background: rgba(20, 21, 24, 0.92);
      color: #dbe1ea;
      font-size: 11px;
      font-weight: 600;
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);
      backdrop-filter: blur(10px);
    }
    .jump-latest span {
      display: inline-grid;
      place-items: center;
      min-width: 18px;
      height: 18px;
      margin-left: 4px;
      padding: 0 5px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.12);
      font-size: 10px;
      font-variant-numeric: tabular-nums;
    }
    .runner-status-bar {
      background: var(--surface-2);
      border-top: 1px solid var(--border);
      padding: 8px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 12px;
      color: var(--text-secondary);
      flex: none;
    }
    .status-bar-content {
      display: flex;
      align-items: center;
      gap: 16px;
      width: 100%;
      flex-wrap: wrap;
    }
    .status-item { display: flex; align-items: center; gap: 4px; }
    .status-label { white-space: nowrap; }
    .status-value {
      font-family: var(--mono);
      font-size: 11px;
      color: var(--text);
      font-variant-numeric: tabular-nums;
    }
    @keyframes log-in {
      from { opacity: 0; transform: translateY(2px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @media (prefers-reduced-motion: reduce) {
      .log-line { animation: none; }
    }
    @media (max-width: 760px) {
      .terminal-dots { display: none; }
      .terminal-tools { gap: 3px; }
      .term-tool { height: 22px; padding: 0 6px; font-size: 9px; }
      .mini-check { width: 100%; justify-content: flex-end; margin-top: 2px; }
      .terminal { padding: 12px 12px 16px; font-size: 11.5px; }
      .log-time { width: 56px; font-size: 9.5px; }
      .runner-status-bar { padding: 6px 12px; font-size: 11px; }
      .status-bar-content { gap: 8px; }
      .status-item { flex-direction: column; align-items: flex-start; gap: 0; }
      .status-label { font-size: 9px; color: var(--text-tertiary); }
      .status-value { font-size: 10px; }
    }
  `;K([G({type:String})],B.prototype,"engineLabel",2);K([m()],B.prototype,"logs",2);K([m()],B.prototype,"partialLines",2);K([m()],B.prototype,"run",2);K([m()],B.prototype,"runState",2);K([m()],B.prototype,"context",2);K([m()],B.prototype,"showTime",2);K([m()],B.prototype,"wrap",2);K([m()],B.prototype,"autoScroll",2);K([m()],B.prototype,"pinned",2);K([m()],B.prototype,"unseen",2);K([m()],B.prototype,"clearedCount",2);K([m()],B.prototype,"hiddenPartials",2);K([m()],B.prototype,"now",2);B=K([V("terminal-view")],B);const at=50,ys=500,$r={runs:[],loaded:!1,loading:!1,loadingMore:!1,error:null,limit:at,filter:"",status:"all",detail:null,detailRunId:null,detailLoading:!1,detailError:null,itemLogs:{},itemLogsLoading:{},itemLogsError:{},deletingRunId:null,clearing:!1,lastError:null},w=Mt($r);function xa(e,t){return`${e}:${t}`}function ya(e=w.get()){return e.runs.length>=e.limit&&e.limit<ys&&e.runs.length>=at}function ls(e){if(!e||!e.started_at)return null;const t=new Date(e.started_at).getTime(),s=e.finished_at?new Date(e.finished_at).getTime():Date.now();return Number.isNaN(t)||Number.isNaN(s)?null:Math.max(0,s-t)}function _r(e,t){return t?[String(e.id),e.status,e.engine||"",e.command_template||"",Le(e.started_at),...(e.items||[]).flatMap(a=>[a.filename,a.note||""])].join(" ").toLowerCase().includes(t):!0}function kr(e,t="all",s=""){const a=s.trim().toLowerCase();return e.filter(n=>t!=="all"&&n.status!==t?!1:_r(n,a))}function Ys(e){return{all:e.length,success:e.filter(t=>t.status==="success").length,failed:e.filter(t=>t.status==="failed").length,cancelled:e.filter(t=>t.status==="cancelled").length}}let Be=0,yt=0;async function wa(e={}){const t=w.get(),s=Math.max(1,Math.min(ys,Math.trunc(e.limit??t.limit)||at)),a=++Be;w.patch({loading:!0,error:null,limit:s});try{const n=await h.getHistoryRuns(s);return a!==Be?!1:(w.patch({runs:Array.isArray(n?.runs)?n.runs:[],loaded:!0,loading:!1,loadingMore:!1,error:null}),!0)}catch(n){return a!==Be||w.patch({loaded:!0,loading:!1,loadingMore:!1,error:n?.message||"Could not load history."}),!1}}async function Sr(){const e=w.get();if(e.loading||e.loadingMore||!ya(e))return!1;const t=Math.min(ys,e.limit+at),s=++Be;w.patch({loadingMore:!0,error:null});try{const a=await h.getHistoryRuns(t);return s!==Be?!1:(w.patch({runs:Array.isArray(a?.runs)?a.runs:[],limit:t,loadingMore:!1,loaded:!0,error:null}),!0)}catch(a){return s!==Be||w.patch({loadingMore:!1,error:a?.message||"Could not load more history."}),!1}}async function Er(e,t={}){const s=t.lazy!==!1,a=++yt;w.patch({detailRunId:e,detailLoading:!0,detailError:null,detail:null});try{const n=await h.getHistoryRun(e,s);if(a!==yt)return null;const r=n?.run||null;return w.patch({detail:r,detailRunId:e,detailLoading:!1,detailError:null}),r}catch(n){return a!==yt||w.patch({detail:null,detailRunId:e,detailLoading:!1,detailError:n?.message||"Could not load the run."}),null}}function ws(){yt+=1,w.patch({detail:null,detailRunId:null,detailLoading:!1,detailError:null})}async function Cr(e,t,s={}){const a=xa(e,t),n=w.get();if(!s.force&&(n.itemLogs[a]||n.itemLogsLoading[a]))return n.itemLogs[a]??null;w.patch({itemLogsLoading:{...n.itemLogsLoading,[a]:!0},itemLogsError:{...n.itemLogsError,[a]:null}});try{const r=await h.getHistoryItemLogs(e,t),i=Array.isArray(r?.logs)?r.logs:[],l=w.get();return w.patch({itemLogs:{...l.itemLogs,[a]:i},itemLogsLoading:{...l.itemLogsLoading,[a]:!1},itemLogsError:{...l.itemLogsError,[a]:null}}),i}catch(r){const i=w.get();return w.patch({itemLogsLoading:{...i.itemLogsLoading,[a]:!1},itemLogsError:{...i.itemLogsError,[a]:r?.message||"Could not load output."}}),null}}async function Pr(e){try{return(await h.getHistoryRun(e,!1))?.run||null}catch(t){return w.patch({lastError:t?.message||"Could not load the run."}),null}}async function Rr(e){if(w.get().deletingRunId!=null)return!1;const t=Date.now();w.patch({deletingRunId:e,lastError:null});try{await h.deleteHistoryRun(e);const s=w.get();return w.patch({runs:s.runs.filter(a=>a.id!==e),deletingRunId:null,lastError:null}),s.detailRunId===e&&ws(),S("delete_run",{ok:!0,duration_ms:Date.now()-t}),!0}catch(s){return S("delete_run",{ok:!1,duration_ms:Date.now()-t,error:s}),w.patch({deletingRunId:null,lastError:s?.message||"Could not delete the run."}),!1}}async function Dr(){if(w.get().clearing)return!1;const e=Date.now();w.patch({clearing:!0,lastError:null});try{return await h.clearHistoryRuns(),ws(),w.patch({runs:[],limit:at,loaded:!0,loading:!1,loadingMore:!1,clearing:!1,error:null,lastError:null}),S("clear_history",{ok:!0,duration_ms:Date.now()-e}),!0}catch(t){return S("clear_history",{ok:!1,duration_ms:Date.now()-e,error:t}),w.patch({clearing:!1,lastError:t?.message||"Could not clear history."}),!1}}function Mr(e){w.patch({filter:e})}function Lr(e){w.patch({status:e})}function Ir(){w.patch({filter:"",status:"all"})}let A=null;function Wt(){if(A){A.timer!=null&&window.clearTimeout(A.timer);for(const e of A.offs)try{e()}catch{}A=null}}function Ar(e=ue){if(A&&A.client===e)return Wt;Wt();const t=()=>{!A||A.timer!=null||(A.timer=window.setTimeout(()=>{A&&(A.timer=void 0,wa())},150))},s=[],a=n=>n==="running"||n==="stopping";return s.push(e.on("snapshot",n=>{A&&(A.wasRunning=a(n?.state))})),s.push(e.on("run",()=>{A&&(A.wasRunning=!1),t()})),s.push(e.on("status",n=>{const r=String(n?.state||"idle"),i=a(r);if(A){const l=A.wasRunning;A.wasRunning=i,l&&r==="idle"&&t()}})),A={client:e,offs:s,wasRunning:!1},Wt}const j={loadHistory:wa,loadMoreHistory:Sr,loadRunDetail:Er,closeRunDetail:ws,loadItemLogs:Cr,getFullRun:Pr,deleteRun:Rr,clearHistory:Dr,setFilter:Mr,setStatus:Lr,clearFilters:Ir};var Tr=Object.defineProperty,Or=Object.getOwnPropertyDescriptor,He=(e,t,s,a)=>{for(var n=a>1?void 0:a?Or(t,s):t,r=e.length-1,i;r>=0;r--)(i=e[r])&&(n=(a?i(t,s,n):i(n))||n);return a&&n&&Tr(t,s,n),n};const Nr={preview:"Preview",opencode:"OpenCode",cli:"Custom CLI",local:"llama.cpp",api:"Local API"};function X(e,t="info"){window.dispatchEvent(new CustomEvent("toast",{detail:{message:e,type:t},bubbles:!0,composed:!0}))}function Xs(e){if(!e)return"";const t=new Date(e);return Number.isNaN(t.getTime())?"":t.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}function zr(e){if(!e.length)return null;const t=[...e].sort((a,n)=>a-n),s=Math.floor(t.length/2);return t.length%2?t[s]:Math.round((t[s-1]+t[s])/2)}function ds(e){if(!e)return"—";if(e.engine)return Nr[e.engine]||e.engine;const t=String(e.command_template||"");return t.startsWith("OpenCode")?"OpenCode":t.startsWith("llama.cpp")?"llama.cpp":t.startsWith("Local API")?"Local API":t.startsWith("Preview")?"Preview":"Custom CLI"}function gt(e){return e==="success"?"Success":e==="failed"?"Failed":e==="cancelled"?"Cancelled":e==="skipped"?"Skipped":e==="running"?"Running":e||"idle"}function Zs(e){const t=ds(e),s=[];return e.runner_name&&s.push(e.runner_name),s.push(t),e.command_template&&!String(e.command_template).startsWith(t)&&s.push(String(e.command_template)),s.filter(Boolean).join(" · ")}function Br(e){const t=String(e||""),s=t.split(/[\\/]/).pop()||t;return s.length>24?s.slice(0,23)+"…":s}function Fr(e,t,s="text/plain;charset=utf-8"){const a=new Blob([t],{type:s}),n=URL.createObjectURL(a),r=document.createElement("a");r.href=n,r.download=e,document.body.appendChild(r),r.click(),r.remove(),window.setTimeout(()=>URL.revokeObjectURL(n),1e3)}let ye=class extends O{constructor(){super(...arguments),this.initialRunId=null,this.openItemIds=new Set,this.hideLlamaLogs=!1,this.retryWhole=!1,this.now=Date.now(),this.lastRouteRunId=void 0,this.onWindowKeyDown=e=>{e.key==="Escape"&&w.get().detailRunId!=null&&this.closeDetail()}}connectedCallback(){super.connectedCallback(),this.unsubscribeHistory=w.subscribe(()=>this.requestUpdate()),this.unsubscribeRunner=L.subscribe(()=>this.requestUpdate()),window.addEventListener("keydown",this.onWindowKeyDown),this.timer=window.setInterval(()=>{const e=L.get();(e.state==="running"||e.state==="stopping")&&(this.now=Date.now())},1e3)}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribeHistory?.(),this.unsubscribeRunner?.(),window.removeEventListener("keydown",this.onWindowKeyDown),this.timer&&(window.clearInterval(this.timer),this.timer=void 0)}async firstUpdated(){await j.loadHistory(),await this.syncRoute(this.initialRunId)}updated(e){e.has("initialRunId")&&this.syncRoute(this.initialRunId)}async syncRoute(e){const t=e??null;if(this.lastRouteRunId!==t){if(this.lastRouteRunId=t,t==null){w.get().detailRunId!=null&&j.closeRunDetail(),this.openItemIds=new Set;return}(w.get().detailRunId!==t||!w.get().detail)&&this.openDetail(t,!1)}}isRunningActive(){const e=L.get();return e.state==="running"||e.state==="stopping"}runIsActive(e){const t=L.get();return(t.state==="running"||t.state==="stopping")&&t.run?.id===e}duration(e){if(!e)return null;if(e.started_at&&!e.finished_at){const t=new Date(e.started_at).getTime();if(!Number.isNaN(t))return Math.max(0,this.now-t)}return ls(e)}async openDetail(e,t=!0){if(this.openItemIds=new Set,this.hideLlamaLogs=!1,t){this.lastRouteRunId=e;const n=`#history/${e}`;window.location.hash!==n&&window.history.pushState({tab:"history",runId:e},"",n)}await j.loadRunDetail(e,{lazy:!0});const s=w.get().detail;if(!s||s.id!==e)return;const a=(s.items||[]).filter(n=>n.status==="failed");this.openItemIds=new Set(a.map(n=>n.id)),await Promise.all(a.map(n=>j.loadItemLogs(s.id,n.id)))}closeDetail(){j.closeRunDetail(),this.openItemIds=new Set,this.lastRouteRunId=null,window.location.hash.startsWith("#history/")&&window.history.replaceState({tab:"history"},"","#history")}newCounts(e){return Ys(e)}renderFilters(e){const t=this.newCounts(e.runs),s=[["all","All",t.all],["success","Success",t.success],["failed","Failed",t.failed],["cancelled","Cancelled",t.cancelled]];return o`
      <div class="filters" role="group" aria-label="Filter runs by status">
        ${s.map(([a,n,r])=>o`
            <button
              class="filter-chip ${e.status===a?"is-active":""}"
              type="button"
              aria-pressed=${e.status===a?"true":"false"}
              @click=${()=>j.setStatus(a)}
            >${n} <span>${r}</span></button>
          `)}
      </div>
    `}renderCounts(e){const t=Number(e.success_count||0),s=Number(e.failed_count||0),a=Number(e.cancelled_count||0),n=Number(e.skipped_count||0),r=Number(e.llama_errors||0),i=Number(e.llama_warnings||0);return o`
      ${t?o`<span class="count-chip ok">${t} ok</span>`:c}
      ${s?o`<span class="count-chip bad">${s} failed</span>`:c}
      ${a?o`<span class="count-chip warn">${a} stopped</span>`:c}
      ${n?o`<span class="count-chip">${n} skipped</span>`:c}
      ${r?o`<span class="count-chip bad" title="llama.cpp errors">${r} llama error${r===1?"":"s"}</span>`:c}
      ${i?o`<span class="count-chip warn" title="llama.cpp warnings">${i} llama warning${i===1?"":"s"}</span>`:c}
    `}renderRow(e){const t=this.duration(e),s=(e.items||[]).filter(n=>n.status==="failed").map(n=>n.note||`${n.filename} failed`).filter(Boolean),a=this.runIsActive(e.id);return o`
      <div
        class="history-row"
        data-run-id=${e.id}
        tabindex="0"
        role="button"
        aria-label=${`Run #${e.id}, ${e.status}, ${e.total_items||0} files`}
        @click=${()=>this.openDetail(e.id)}
        @keydown=${n=>{(n.key==="Enter"||n.key===" ")&&(n.preventDefault(),this.openDetail(e.id))}}
      >
        <div class="history-main">
          <span class="pill is-${e.status}">${gt(e.status)}</span>
          <div style="min-width:0">
            <div class="history-title">
              Run #${e.id} <span>· ${e.total_items||e.item_count||0} file${(e.total_items||e.item_count||0)===1?"":"s"}</span>
            </div>
            <div class="history-sub" title=${Zs(e)}>${Zs(e)}</div>
            ${s.length?o`<div class="failed-note" title=${s.join(`
`)}>${s[0]}</div>`:c}
          </div>
        </div>
        <div class="history-meta">${Le(e.started_at)} · ${se(t)}</div>
        <div class="history-counts">${this.renderCounts(e)}</div>
        <div class="history-actions">
          <button
            class="icon-btn"
            type="button"
            title="Export log"
            aria-label=${`Export log for run ${e.id}`}
            @click=${n=>{n.stopPropagation(),this.exportRun(e.id)}}
          >⇩</button>
          <button
            class="icon-btn is-danger"
            type="button"
            title=${a?"Stop the current run before deleting it":"Delete run"}
            aria-label=${`Delete run ${e.id}`}
            ?disabled=${a||w.get().deletingRunId!=null}
            @click=${n=>{n.stopPropagation(),this.confirmDelete(e)}}
          >🗑</button>
        </div>
      </div>
    `}async confirmDelete(e){if(this.runIsActive(e.id)){X("Stop the current run before deleting it.","info");return}if(!confirm(`Delete run #${e.id}? This deletes the recorded run and all of its output. Handoff files are untouched.`))return;await j.deleteRun(e.id)?(w.get().detailRunId===e.id&&this.closeDetail(),X(`Run #${e.id} deleted.`,"success")):X(w.get().lastError||"Could not delete the run.","error")}async clearHistory(){if(this.isRunningActive()){X("Stop the current run before clearing history.","info");return}if(!w.get().runs.length||!confirm("Clear all run history? This deletes every recorded run and its output. Handoff files are untouched."))return;await j.clearHistory()?(this.closeDetail(),this.openItemIds=new Set,X("History cleared.","success")):X(w.get().lastError||"Could not clear history.","error")}async exportRun(e){let t=w.get().detail&&w.get().detail?.id===e?w.get().detail:null;if((!t||!t.logs||!t.logs.length)&&(t=await j.getFullRun(e)),!t){X(w.get().lastError||"Could not load the run for export.","error");return}const s=[`Handoff Runner — Run #${t.id}`,`Status: ${t.status}`,`Started: ${t.started_at}`,`Finished: ${t.finished_at||"—"}`,`Runner: ${t.runner_name||"Default"}`,`Engine: ${ds(t)}`,`Command: ${t.command_template||""}`,`Workdir: ${t.workdir||""}`,""];for(const a of t.items||[]){const n=a.parent_id?`${a.filename} step ${a.step_index||0}: ${a.title||""}`.trim():a.filename;s.push(`=== ${n} [${a.status}] ===`),a.note&&s.push(`Note: ${a.note}`),a.exit_code!=null&&s.push(`Exit code: ${a.exit_code}`);const r=(t.logs||[]).filter(i=>i.item_id===a.id);for(const i of r)s.push(`[${Xs(i.ts)}] ${i.text}`);s.push("")}Fr(`handoff-run-${t.id}.log`,s.join(`
`)),X("Log exported.","success")}async onItemToggle(e,t){const s=t.currentTarget.open,a=new Set(this.openItemIds);s?a.add(e):a.delete(e),this.openItemIds=a;const n=w.get().detail;s&&n&&await j.loadItemLogs(n.id,e)}failedIds(e){return(e.items||[]).filter(t=>t.status==="failed").map(t=>t.id)}async expandFailed(){const e=w.get().detail;if(!e)return;const t=this.failedIds(e);this.openItemIds=new Set([...this.openItemIds,...t]),await Promise.all(t.map(s=>j.loadItemLogs(e.id,s)))}collapseAll(){this.openItemIds=new Set}async jumpToFailure(){const e=w.get().detail;if(!e)return;const t=me(e);if(!t.length){X("This run has no failed steps.","info");return}const s=t[0].id;this.openItemIds=new Set([...this.openItemIds,s]),await j.loadItemLogs(e.id,s),await this.updateComplete,this.renderRoot.querySelector(`[data-item-id="${s}"]`)?.scrollIntoView({block:"nearest",behavior:"smooth"})}async retryFailed(){const e=w.get().detail;if(!e)return;const t=me(e);if(!t.length){X("There are no failed handoffs to retry.","info");return}if(this.isRunningActive()){X("A run is already in progress. Stop it before starting a new one.","error");return}await ee.retryItems(e.id,t.map(a=>a.id),this.retryWhole)?(this.closeDetail(),X("Retry started.","success"),this.dispatchEvent(new CustomEvent("navigate-tab",{detail:"runner",bubbles:!0,composed:!0}))):X(L.get().lastError||"Could not retry the run.","error")}formatLogs(e,t,s){const a=this.hideLlamaLogs?s.filter(n=>n.stream!=="llama"):s;return s.length?this.hideLlamaLogs&&!a.length?"(llama.cpp output hidden)":a.map(n=>`[${Xs(n.ts)}] ${n.text}`).join(`
`):"(no output recorded)"}renderItemLogs(e,t){const s=w.get(),a=xa(e.id,t.id);if(s.itemLogsLoading[a])return o`Loading output…`;if(s.itemLogsError[a])return o`(could not load output: ${s.itemLogsError[a]})`;const n=s.itemLogs[a];return n?o`${this.formatLogs(e.id,t.id,n)}`:o`Expand to load output.`}renderItem(e,t,s){const a=this.openItemIds.has(t.id),n=t.started_at&&t.finished_at?se(new Date(t.finished_at).getTime()-new Date(t.started_at).getTime()):"",r=s?`${t.step_index||0}/${s} · ${t.title||t.filename}`:t.filename;return o`
      <details
        class="history-item is-${t.status} ${s?"is-substep":""}"
        data-item-id=${t.id}
        ?open=${a}
        @toggle=${i=>this.onItemToggle(t.id,i)}
      >
        <summary>
          <span class="pill is-${t.status}">${gt(t.status)}</span>
          <span class="hi-name">${r}</span>
          ${t.model?o`<span class="hi-model" title=${t.model}>${Br(t.model)}</span>`:c}
          <span class="item-note" title=${t.note||""}>
            ${t.note||(t.exit_code!=null?`exit ${t.exit_code}`:"")}
          </span>
          <span class="hi-duration">${n}</span>
        </summary>
        <pre>${this.renderItemLogs(e,t)}</pre>
      </details>
    `}renderIssues(e){const t=Array.isArray(e.llama_issues)?e.llama_issues:[];if(!t.length)return c;const s=r=>t.filter(i=>i.severity===r).reduce((i,l)=>i+(Number(l.count)||1),0),a=s("error"),n=s("warning");return o`
      <div class="llama-issues">
        <div class="llama-issues-head">
          <strong>llama.cpp issues</strong>
          <span class="llama-issues-counts">
            ${[a?`${a} error${a===1?"":"s"}`:"",n?`${n} warning${n===1?"":"s"}`:""].filter(Boolean).join(" · ")}
          </span>
        </div>
        <ul>
          ${t.map(r=>o`
            <li class="llama-issue is-${r.severity||"info"}">
              <span class="llama-issue-msg">${r.message||r.category||"Issue"}${Number(r.count)>1?` ×${r.count}`:""}</span>
              ${r.line?o`<code>${r.line}</code>`:c}
            </li>
          `)}
        </ul>
      </div>
    `}renderDetail(){const e=w.get();if(e.detailRunId==null&&!e.detail&&!e.detailLoading&&!e.detailError)return c;const s=e.detail;return o`
      <div class="modal-backdrop" @mousedown=${a=>{a.target===a.currentTarget&&this.closeDetail()}}>
        <div class="modal" role="dialog" aria-modal="true" aria-label=${s?`Run #${s.id}`:"Run detail"}>
          <div class="modal-head">
            <div>
              <h2>${s?`Run #${s.id}`:e.detailLoading?"Loading run…":"Run detail"}</h2>
              ${s?o`<p class="modal-sub">${s.command_template||""}${s.workdir?` · ${s.workdir}`:""}</p>`:c}
            </div>
            <button class="btn" type="button" @click=${()=>this.closeDetail()} aria-label="Close">✕</button>
          </div>
          <div class="modal-body">
            ${e.detailLoading?o`<div class="spinner">Loading run details…</div>`:e.detailError?o`<div class="error">${e.detailError}</div>`:s?o`
                      <div class="detail-summary">
                        <div class="detail-stat"><span>Status</span><strong>${gt(s.status)}</strong></div>
                        <div class="detail-stat"><span>Started</span><strong>${Le(s.started_at)}</strong></div>
                        <div class="detail-stat"><span>Duration</span><strong>${se(this.duration(s))}</strong></div>
                        <div class="detail-stat"><span>Engine</span><strong>${ds(s)}</strong></div>
                      </div>
                      <div class="detail-path">
                        <span>Working directory</span>
                        <code>${s.workdir||"—"}</code>
                      </div>
                      <div class="detail-toolbar">
                        <button class="link-btn" type="button" @click=${()=>this.expandFailed()}>Expand failed</button>
                        <button class="link-btn" type="button" @click=${()=>this.collapseAll()}>Collapse all</button>
                        <button class="link-btn" type="button" @click=${()=>this.jumpToFailure()}>Jump to first failure</button>
                        ${Number(s.llama_log_lines||0)>0?o`
                              <button
                                class="link-btn"
                                type="button"
                                aria-pressed=${this.hideLlamaLogs?"true":"false"}
                                @click=${()=>{this.hideLlamaLogs=!this.hideLlamaLogs}}
                              >${this.hideLlamaLogs?"Show llama.cpp logs":"Hide llama.cpp logs"}</button>
                            `:c}
                      </div>
                      ${this.renderIssues(s)}
                      ${this.renderDetailItems(s)}
                    `:c}
          </div>
          ${s?o`
                <div class="modal-foot">
                  <button class="btn" type="button" @click=${()=>this.exportRun(s.id)}>Export log</button>
                  <button
                    class="btn"
                    type="button"
                    ?disabled=${!me(s).length||this.isRunningActive()}
                    @click=${()=>this.retryFailed()}
                  >Retry failed${me(s).length?` (${me(s).length})`:""}</button>
                  <label class="mini-check" title="Retry the whole handoff instead of only the failed steps">
                    <input
                      type="checkbox"
                      .checked=${this.retryWhole}
                      @change=${a=>{this.retryWhole=a.target.checked}}
                    >Whole handoff
                  </label>
                  <button
                    class="btn btn-danger"
                    type="button"
                    ?disabled=${this.runIsActive(s.id)||w.get().deletingRunId!=null}
                    @click=${()=>this.confirmDelete(s)}
                  >Delete run</button>
                  <span class="spacer"></span>
                  <button class="btn" type="button" @click=${()=>this.closeDetail()}>Close</button>
                </div>
              `:c}
        </div>
      </div>
    `}renderDetailItems(e){const t=e.items||[],s=t.filter(n=>!n.parent_id),a=new Map;for(const n of t)n.parent_id!=null&&(a.has(n.parent_id)||a.set(n.parent_id,[]),a.get(n.parent_id).push(n));return s.length?o`
      <div class="history-items">
        ${s.map(n=>{const r=a.get(n.id)||[];return r.length?o`
            <div class="history-group">
              <span class="pill is-${n.status}">${gt(n.status)}</span>
              <span class="hi-name">${n.filename}</span>
              <span class="history-group-count">${r.length} steps</span>
            </div>
            ${r.map(i=>this.renderItem(e,i,r.length))}
          `:this.renderItem(e,n,0)})}
      </div>
    `:o`<p class="spinner">This run has no recorded items.</p>`}render(){const e=w.get(),t=kr(e.runs,e.status,e.filter);Ys(e.runs);const s=e.runs.reduce((f,u)=>f+Number(u.total_items||0),0),a=e.runs.reduce((f,u)=>f+Number(u.success_count||0),0),n=e.runs.filter(f=>f.finished_at).map(f=>ls(f)).filter(f=>f!=null),r=s?Math.round(a/s*100):0,i=zr(n),l=e.filter.trim();let d="Every run, with full output.";e.runs.length&&(e.status!=="all"||l?d=`${t.length} of ${e.runs.length} runs shown`:d=`${e.runs.length} run${e.runs.length===1?"":"s"} · ${s} handoff${s===1?"":"s"} · ${r}% success`+(i!=null?` · median ${se(i)}`:""));const p=this.isRunningActive(),g=ya(e);return o`
      <div class="page-head">
        <div>
          <p class="eyebrow">History</p>
          <h1>Runs</h1>
          <p class="page-sub">${d}</p>
        </div>
        <div class="head-actions">
          <div class="search">
            <span aria-hidden="true">🔍</span>
            <input
              placeholder="Search runs"
              aria-label="Search runs"
              .value=${e.filter}
              @input=${f=>j.setFilter(f.target.value)}
            >
          </div>
          <button class="btn" type="button" ?disabled=${e.loading} @click=${()=>j.loadHistory({})}>
            ${e.loading?"Refreshing…":"Refresh"}
          </button>
          <button
            class="btn btn-danger"
            type="button"
            title=${p?"Stop the current run before clearing history":"Delete every recorded run"}
            ?disabled=${p||!e.runs.length||e.clearing}
            @click=${()=>this.clearHistory()}
          >${e.clearing?"Clearing…":"Clear history"}</button>
        </div>
      </div>

      ${this.renderFilters(e)}
      ${e.error?o`<div class="error" style="margin-bottom:12px">${e.error}</div>`:c}
      ${e.lastError?o`<div class="error" style="margin-bottom:12px">${e.lastError}</div>`:c}

      <section class="card">
        ${e.loading&&!e.loaded?o`<div class="spinner">Loading history…</div>`:e.runs.length?t.length?o`
                  <div class="history-list">
                    ${t.slice(0,500).map(f=>this.renderRow(f))}
                  </div>
                  ${g?o`
                        <div class="load-more">
                          <button
                            class="btn"
                            type="button"
                            ?disabled=${e.loadingMore}
                            @click=${()=>j.loadMoreHistory()}
                          >${e.loadingMore?"Loading more…":`Load more (${e.runs.length} of up to 500)`}</button>
                        </div>
                      `:c}
                `:o`
                  <div class="empty">
                    <h3>No runs match${l?` “${l}”`:""}</h3>
                    <p>Try another search or status filter.</p>
                    <button
                      class="btn"
                      type="button"
                      @click=${()=>j.clearFilters()}
                    >Clear filters</button>
                  </div>
                `:o`
                <div class="empty">
                  <h3>No runs yet</h3>
                  <p>Queue a handoff and press Run. Results land here.</p>
                </div>
              `}
      </section>
      ${this.renderDetail()}
    `}};ye.styles=W`
    :host { display:block; max-width:1140px; margin:0 auto; padding:0 28px 88px; color:var(--text); }
    *, *::before, *::after { box-sizing:border-box; }
    button, input, select, textarea { font:inherit; }
    h1, h2, h3, p { margin:0; }
    .page-head { display:flex; justify-content:space-between; align-items:flex-end; gap:24px; padding:30px 0 22px; flex-wrap:wrap; }
    .eyebrow { color:var(--accent); margin:0 0 7px; font-size:11.5px; font-weight:650; text-transform:uppercase; letter-spacing:.09em; }
    h1 { margin:0; font-size:27px; line-height:1.15; font-weight:700; letter-spacing:-.035em; }
    .page-sub { color:var(--text-secondary); margin:6px 0 0; font-size:13px; max-width:720px; }
    .head-actions { display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
    .btn { display:inline-flex; align-items:center; justify-content:center; gap:6px; padding:7px 12px; border:1px solid var(--border); border-radius:8px; background:var(--surface, var(--bg)); color:var(--text); cursor:pointer; font-size:13px; }
    .btn:hover:not(:disabled) { background:var(--surface-2, rgba(120,120,128,.12)); }
    .btn:disabled { opacity:.48; cursor:not-allowed; }
    .btn-primary { background:var(--accent); border-color:var(--accent); color:white; }
    .btn-danger { color:var(--red, #c00); }
    .search { display:flex; align-items:center; gap:6px; padding:6px 10px; border:1px solid var(--border); border-radius:8px; background:var(--surface, var(--bg)); }
    .search input { border:none; background:transparent; outline:none; color:var(--text); min-width:190px; }
    .filters { display:flex; flex-wrap:wrap; gap:6px; margin-bottom:14px; }
    .filter-chip { display:inline-flex; align-items:center; gap:6px; padding:5px 10px; border:1px solid var(--border); border-radius:999px; background:transparent; color:var(--text-secondary); cursor:pointer; font-size:12px; }
    .filter-chip span { font-size:11px; opacity:.8; }
    .filter-chip.is-active { background:var(--accent-soft, rgba(59,130,246,.15)); color:var(--accent); border-color:var(--accent); }
    .card { background:var(--surface, var(--bg)); border:1px solid var(--border); border-radius:12px; padding:14px; box-shadow:var(--shadow-sm, none); }
    .history-list { display:grid; gap:8px; }
    .history-row { display:grid; grid-template-columns:minmax(220px, 1fr) auto auto auto; gap:14px; align-items:center; padding:12px 14px; border:1px solid var(--border); border-radius:10px; background:var(--surface-2, rgba(120,120,128,.05)); cursor:pointer; outline:none; }
    .history-row:hover { border-color:var(--accent); }
    .history-row:focus-visible { box-shadow:0 0 0 3px var(--accent-soft, rgba(59,130,246,.2)); }
    .history-main { display:flex; align-items:center; gap:10px; min-width:0; }
    .history-title { font-weight:650; font-size:14px; }
    .history-title span { color:var(--text-secondary); font-weight:450; }
    .history-sub { color:var(--text-secondary); font-size:12px; margin-top:3px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:620px; }
    .history-meta { color:var(--text-secondary); font-size:12px; white-space:nowrap; text-align:right; }
    .history-counts { display:flex; gap:5px; flex-wrap:wrap; justify-content:flex-end; max-width:260px; }
    .count-chip { padding:2px 6px; border-radius:4px; background:rgba(120,120,128,.14); font-size:11px; white-space:nowrap; }
    .count-chip.ok { color:var(--green, #16803c); background:var(--green-soft, rgba(22,128,60,.12)); }
    .count-chip.bad { color:var(--red, #c00); background:var(--red-soft, rgba(220,38,38,.12)); }
    .count-chip.warn { color:var(--amber, #b45309); background:var(--amber-soft, rgba(245,158,11,.14)); }
    .history-actions { display:flex; align-items:center; gap:5px; }
    .icon-btn { width:30px; height:30px; display:inline-flex; align-items:center; justify-content:center; border:1px solid var(--border); border-radius:7px; background:var(--bg); color:var(--text); cursor:pointer; }
    .icon-btn:hover:not(:disabled) { background:var(--surface-2); }
    .icon-btn:disabled { opacity:.4; cursor:not-allowed; }
    .icon-btn.is-danger { color:var(--red, #c00); }
    .pill { display:inline-flex; align-items:center; padding:2px 8px; border-radius:999px; font-size:11px; font-weight:650; text-transform:capitalize; background:rgba(120,120,128,.14); color:var(--text-secondary); white-space:nowrap; }
    .pill.is-success { background:var(--green-soft, rgba(22,128,60,.14)); color:var(--green, #16803c); }
    .pill.is-failed { background:var(--red-soft, rgba(220,38,38,.14)); color:var(--red, #c00); }
    .pill.is-cancelled { background:var(--amber-soft, rgba(245,158,11,.16)); color:var(--amber, #b45309); }
    .pill.is-running { background:var(--accent-soft, rgba(59,130,246,.15)); color:var(--accent); }
    .empty { text-align:center; padding:42px 20px; color:var(--text-secondary); display:grid; gap:8px; justify-items:center; }
    .empty h3 { color:var(--text); margin:0; }
    .error { color:var(--red, #c00); background:var(--red-soft, rgba(220,38,38,.08)); border:1px solid rgba(220,38,38,.25); padding:9px 11px; border-radius:8px; font-size:13px; }
    .load-more { display:flex; justify-content:center; padding-top:12px; }
    .failed-note { color:var(--red, #c00); font-size:12px; margin-top:3px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .modal-backdrop { position:fixed; inset:0; z-index:90; background:rgba(0,0,0,.44); display:flex; align-items:center; justify-content:center; padding:22px; }
    .modal { width:min(920px, 100%); max-height:calc(100vh - 44px); display:flex; flex-direction:column; background:var(--surface, var(--bg)); border:1px solid var(--border); border-radius:14px; box-shadow:0 22px 70px rgba(0,0,0,.4); overflow:hidden; }
    .modal-head { display:flex; justify-content:space-between; align-items:flex-start; gap:12px; padding:16px 18px; border-bottom:1px solid var(--border); }
    .modal-head h2 { font-size:19px; margin:0; }
    .modal-sub { color:var(--text-secondary); font-size:12px; margin-top:4px; overflow-wrap:anywhere; }
    .modal-body { padding:16px 18px; overflow:auto; display:grid; gap:14px; }
    .modal-foot { display:flex; align-items:center; gap:8px; flex-wrap:wrap; padding:12px 18px; border-top:1px solid var(--border); }
    .spacer { flex:1; }
    .detail-summary { display:grid; grid-template-columns:repeat(4, minmax(120px, 1fr)); gap:10px; }
    .detail-stat { padding:10px 12px; border:1px solid var(--border); border-radius:9px; background:var(--surface-2, rgba(120,120,128,.05)); display:grid; gap:3px; }
    .detail-stat span { color:var(--text-secondary); font-size:11px; text-transform:uppercase; letter-spacing:.04em; }
    .detail-stat strong { font-size:13px; overflow-wrap:anywhere; }
    .detail-path { display:flex; gap:10px; align-items:center; padding:9px 11px; border:1px solid var(--border); border-radius:8px; font-size:12px; overflow-wrap:anywhere; }
    .detail-path span { color:var(--text-secondary); flex:none; }
    .detail-path code { font-family:ui-monospace, monospace; }
    .detail-toolbar { display:flex; gap:10px; flex-wrap:wrap; align-items:center; }
    .link-btn { border:none; background:transparent; color:var(--accent); cursor:pointer; padding:2px 0; font-size:12px; }
    .link-btn:hover { text-decoration:underline; }
    .llama-issues { border:1px solid rgba(245,158,11,.35); border-radius:10px; padding:11px 12px; background:rgba(245,158,11,.06); display:grid; gap:8px; }
    .llama-issues-head { display:flex; justify-content:space-between; gap:10px; align-items:center; }
    .llama-issues-counts { color:var(--text-secondary); font-size:12px; }
    .llama-issues ul { margin:0; padding-left:18px; display:grid; gap:6px; }
    .llama-issue { font-size:12.5px; }
    .llama-issue.is-error { color:var(--red, #c00); }
    .llama-issue.is-warning { color:var(--amber, #b45309); }
    .llama-issue-msg { font-weight:600; }
    .llama-issue code { display:block; margin-top:3px; padding:5px 7px; border-radius:5px; background:rgba(0,0,0,.06); color:var(--text); font-family:ui-monospace, monospace; font-size:11px; white-space:pre-wrap; overflow-wrap:anywhere; }
    .history-items { display:grid; gap:8px; }
    .history-group { display:flex; align-items:center; gap:9px; padding:8px 4px 2px; font-weight:600; font-size:13px; }
    .history-group-count { color:var(--text-secondary); font-weight:450; font-size:12px; margin-left:auto; }
    details.history-item { border:1px solid var(--border); border-radius:9px; background:var(--surface-2, rgba(120,120,128,.05)); overflow:hidden; }
    details.history-item.is-failed { border-color:rgba(220,38,38,.35); }
    details.history-item.is-substep { margin-left:18px; }
    details.history-item summary { display:flex; align-items:center; gap:8px; padding:9px 11px; cursor:pointer; list-style:none; font-size:12.5px; }
    details.history-item summary::-webkit-details-marker { display:none; }
    details.history-item summary::after { content:'▸'; margin-left:auto; color:var(--text-secondary); }
    details.history-item[open] summary::after { content:'▾'; }
    .hi-name { font-weight:600; overflow-wrap:anywhere; }
    .hi-model { color:var(--text-secondary); font-family:ui-monospace, monospace; font-size:11px; }
    .item-note { color:var(--text-secondary); font-size:11.5px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:280px; }
    .hi-duration { color:var(--text-secondary); font-size:11px; white-space:nowrap; }
    details.history-item pre { margin:0; padding:11px 12px; border-top:1px solid var(--border); background:rgba(0,0,0,.04); font-family:ui-monospace, monospace; font-size:11.5px; line-height:1.5; white-space:pre-wrap; overflow-wrap:anywhere; max-height:380px; overflow:auto; }
    .mini-check { display:inline-flex; align-items:center; gap:5px; font-size:12px; color:var(--text-secondary); cursor:pointer; }
    .spinner { color:var(--text-secondary); padding:24px; text-align:center; }
    @media (max-width: 820px) {
      :host { padding:0 14px 64px; }
      .page-head { align-items:flex-start; flex-direction:column; gap:14px; padding:22px 0 18px; }
      .page-head h1 { font-size:24px; }
      .history-row { grid-template-columns:1fr auto; }
      .history-meta, .history-counts { grid-column:1 / -1; text-align:left; justify-content:flex-start; }
      .detail-summary { grid-template-columns:repeat(2, minmax(120px, 1fr)); }
    }
  `;He([G({attribute:!1})],ye.prototype,"initialRunId",2);He([m()],ye.prototype,"openItemIds",2);He([m()],ye.prototype,"hideLlamaLogs",2);He([m()],ye.prototype,"retryWhole",2);He([m()],ye.prototype,"now",2);ye=He([V("history-panel")],ye);var Ur=Object.defineProperty,jr=Object.getOwnPropertyDescriptor,$a=(e,t,s,a)=>{for(var n=a>1?void 0:a?jr(t,s):t,r=e.length-1,i;r>=0;r--)(i=e[r])&&(n=(a?i(t,s,n):i(n))||n);return a&&n&&Ur(t,s,n),n};let St=class extends O{constructor(){super(...arguments),this.run=null}render(){const e=this.run;if(!e)return o``;const t=e.total_items||e.item_count||0;return o`
      <div class="card">
        <span class="pill is-${e.status}">${e.status}</span>
        <span class="title">Run #${e.id} · ${t} file${t===1?"":"s"}</span>
        <span class="meta">${Le(e.started_at)} · ${se(ls(e))}</span>
      </div>
    `}};St.styles=W`
    :host { display:block; }
    .card {
      display:flex;
      align-items:center;
      gap:10px;
      padding:10px 12px;
      border:1px solid var(--border);
      border-radius:9px;
      background:var(--surface-2, rgba(120,120,128,.05));
      font-size:13px;
    }
    .title { font-weight:650; }
    .meta { color:var(--text-secondary); font-size:12px; margin-left:auto; white-space:nowrap; }
    .pill {
      padding:2px 8px;
      border-radius:999px;
      font-size:11px;
      font-weight:650;
      text-transform:capitalize;
      background:rgba(120,120,128,.14);
    }
    .pill.is-success { color:var(--green, #16803c); background:var(--green-soft, rgba(22,128,60,.14)); }
    .pill.is-failed { color:var(--red, #c00); background:var(--red-soft, rgba(220,38,38,.14)); }
    .pill.is-cancelled { color:var(--amber, #b45309); background:var(--amber-soft, rgba(245,158,11,.16)); }
  `;$a([G({type:Object})],St.prototype,"run",2);St=$a([V("history-card")],St);const qr=30,Hr={localModels:[],localDirs:[],selectedModelPath:"",localLoading:!1,localLoaded:!1,localError:null,localSearch:"",localSort:"name",sources:[],sourcesLoading:!1,sourcesLoaded:!1,sourcesError:null,sourceId:"",sourceSignature:"",query:"",sort:"downloads",skip:0,results:[],hasMore:!1,searchLoading:!1,searchError:null,browserLoaded:!1,quantizationFilter:"",fitsGpuFilter:"",detail:null,detailRepo:"",detailLoading:!1,detailError:null,download:{},downloadLoading:!1,downloadError:null,downloads:[],downloadsLoaded:!1,downloadsLoading:!1,downloadsError:null,modelPlugins:[],pluginsLoaded:!1,pluginsLoading:!1,pluginsError:null,lastError:null},v=Mt(Hr);function ea(e=v.get()){return e.sources.find(t=>t.id===e.sourceId)||null}function Oe(e){return["resolving","downloading","verifying","cancelling"].includes(String(e?.state||""))}function ta(e){return Oe(e)||["done","error","cancelled"].includes(String(e?.state||""))}function cs(e){const s=String(e?.id||e?.name||"").match(/(?:IQ|Q)\d+(?:_[A-Z0-9]+)+/i);return s?s[0].toUpperCase():""}function Wr(e){return!!(e?.size&&Number(e.size)<8*1024*1024*1024)}function Vr(e=v.get()){const t=e.localSearch.trim().toLowerCase(),a=[...e.localModels.filter(n=>t?String(n.name||"").toLowerCase().includes(t)||String(n.path||"").toLowerCase().includes(t):!0)];return e.localSort==="size-asc"?a.sort((n,r)=>Number(n.size||0)-Number(r.size||0)):e.localSort==="size-desc"?a.sort((n,r)=>Number(r.size||0)-Number(n.size||0)):a.sort((n,r)=>String(n.name||"").localeCompare(String(r.name||""))),a}function ft(e=v.get()){const t=e.query.trim().toLowerCase();return e.results.filter(s=>{const a=String(s.id||s.name||"").toLowerCase();return!(t&&!a.includes(t)||e.quantizationFilter&&cs(s)!==e.quantizationFilter||e.fitsGpuFilter&&String(Wr(s))!==String(e.fitsGpuFilter))})}function Gr(e=[]){const t=new Set,s=[];for(const a of e||[]){if(a.is_mmproj){s.push({...a,groupSize:Number(a.size||0),groupFiles:[a]});continue}if(a.split&&a.shard){const n=a.shard.prefix+"-"+a.shard.count;if(t.has(n))continue;t.add(n);const r=(e||[]).filter(i=>i.split&&i.shard&&i.shard.prefix===a.shard.prefix&&i.shard.count===a.shard.count);s.push({...a,groupSize:r.reduce((i,l)=>i+Number(l.size||0),0),groupFiles:r});continue}s.push({...a,groupSize:Number(a.size||0),groupFiles:[a]})}return s}function Kr(e){const t=e.split&&e.shard?"shard "+e.shard.index+"/"+e.shard.count:"";return[e.quant||"GGUF",e.size!=null?R(e.size):"",t,e.is_mmproj?"vision projector":""].filter(Boolean).join(" · ")}function Qr(e,t){return!e||!t?!1:String(e).endsWith(String(t))}function Jr(e,t,s){const a=Number(t||0);if(!a||!e)return{text:"VRAM unknown",className:"is-muted"};const n=Number(e)+512*1024**2+(Number(s)||8192)/8192*512*1024**2;return n<=a*1024**2?{text:"Likely fits GPU",className:"is-ok"}:n<=a*1024**2*1.25?{text:"May fit GPU",className:"is-warn"}:{text:"May exceed VRAM",className:"is-warn"}}let Vt=0,Gt=0,Kt=0,wt=0;async function At(){const e=++Vt;v.patch({localLoading:!0,localError:null});try{const t=await h.getGgufModels();return e!==Vt?!1:(v.patch({localModels:Array.isArray(t?.models)?t.models:[],localDirs:Array.isArray(t?.dirs)?t.dirs:[],selectedModelPath:String(t?.selected||""),localLoaded:!0,localLoading:!1,localError:null}),!0)}catch(t){return e!==Vt||v.patch({localLoaded:!0,localLoading:!1,localError:t?.message||"Could not load local models."}),!1}}function Yr(e){v.patch({localSearch:e})}function Xr(e){v.patch({localSort:e})}async function $s(){const e=++Gt;v.patch({sourcesLoading:!0,sourcesError:null});try{const t=await h.getModelSources();if(e!==Gt)return!1;const s=Array.isArray(t?.sources)?t.sources:[],a=v.get(),n=s.map(p=>p.id).join(","),r=n!==a.sourceSignature,i=s.some(p=>p.id===a.sourceId),l=i?a.sourceId:s[0]?.id||"",d={sources:s,sourcesLoaded:!0,sourcesLoading:!1,sourcesError:null,sourceId:l,sourceSignature:n};return t?.download&&(d.download=t.download),(r||!i)&&(d.results=[],d.skip=0,d.hasMore=!1,d.detail=null,d.detailRepo="",d.detailLoading=!1,d.detailError=null,d.searchError=null,d.searchLoading=!1,d.browserLoaded=!1),v.patch(d),!0}catch(t){return e!==Gt||v.patch({sources:[],sourcesLoaded:!0,sourcesLoading:!1,sourcesError:t?.message||"Could not load model sources.",sourceId:"",sourceSignature:"",results:[],skip:0,hasMore:!1,detail:null,detailRepo:"",detailLoading:!1,detailError:null,searchError:null,searchLoading:!1,browserLoaded:!1}),!1}}async function nt(e={}){const t=e.reset!==!1,s=v.get(),a=s.sourceId;if(!a)return!1;const n=e.query!==void 0?e.query:s.query,r=e.sort!==void 0?e.sort:s.sort,i=t?0:s.skip,l=e.limit??qr,d=++Kt;v.patch({...t?{query:n,sort:r}:{},searchLoading:!0,searchError:null,...t?{results:[],skip:0,hasMore:!1,detail:null,detailRepo:"",detailLoading:!1,detailError:null}:{}});try{const p=await h.searchModelSource(a,{q:n,sort:r,skip:i,limit:l});if(d!==Kt)return!1;const g=Array.isArray(p?.models)?p.models:[],f=v.get();return v.patch({results:t?g:[...f.results,...g],hasMore:!!p?.has_more,skip:i+g.length,searchLoading:!1,browserLoaded:!0,searchError:null}),!0}catch(p){return d!==Kt||v.patch({searchLoading:!1,browserLoaded:!0,searchError:p?.message||"Could not search models.",...t?{results:[],hasMore:!1,skip:0}:{}}),!1}}async function Zr(){const e=v.get();return!e.hasMore||e.searchLoading||!e.sourceId?!1:nt({reset:!1})}async function ei(e){const t=v.get();return!t.sources.some(s=>s.id===e)||t.sourceId===e?!1:(v.patch({sourceId:e,results:[],skip:0,hasMore:!1,detail:null,detailRepo:"",detailLoading:!1,detailError:null,searchError:null,browserLoaded:!1}),nt({reset:!0}))}async function rt(){v.patch({downloadsLoading:!0,downloadsError:null});try{const e=await h.getModelDownloads(),t=Array.isArray(e?.downloads)?e.downloads:[];return v.patch({downloads:t,downloadsLoaded:!0,downloadsLoading:!1,downloadsError:null,...e?.active?{download:e.active}:{}}),!0}catch(e){return v.patch({downloadsLoaded:!0,downloadsLoading:!1,downloadsError:e?.message||"Could not load saved downloads."}),!1}}async function ti(e){const t=Date.now();try{return await h.deleteModelDownload(e),await rt(),S("delete_download",{ok:!0,duration_ms:Date.now()-t}),!0}catch(s){return S("delete_download",{ok:!1,duration_ms:Date.now()-t,error:s}),v.patch({downloadsError:s?.message||"Could not delete the download."}),!1}}async function si(e){const t=String(e.repo||"");if(!t)return v.patch({downloadError:"This download record has no repository."}),null;const s=e.primary&&String(e.primary).split(/[\\/]/).pop()||"",a=Array.isArray(e.files)?e.files.map(String):[],n=s&&a.includes(s)?s:s||a[0]||"";return n?_a(t,n,String(e.source_id||"")||void 0):(v.patch({downloadError:"This download record has no file to resume."}),null)}async function _s(){v.patch({pluginsLoading:!0,pluginsError:null});try{const e=await h.getPlugins(),t=Array.isArray(e?.plugins)?e.plugins:[];return v.patch({modelPlugins:t.filter(s=>s.kind==="model_source"),pluginsLoaded:!0,pluginsLoading:!1,pluginsError:null}),!0}catch(e){return v.patch({pluginsLoaded:!0,pluginsLoading:!1,pluginsError:e?.message||"Could not load model source plugins."}),!1}}async function ai(e,t){const s=Date.now();try{return await h.enablePlugin(e,t),await Promise.all([_s(),$s()]),await rt(),t&&v.get().sources.length&&await nt({reset:!0}),S("toggle_model_source",{ok:!0,duration_ms:Date.now()-s}),!0}catch(a){return S("toggle_model_source",{ok:!1,duration_ms:Date.now()-s,error:a}),v.patch({pluginsError:a?.message||"Could not update the model source."}),!1}}async function ni(e={}){e.force&&v.patch({browserLoaded:!1,results:[],skip:0,hasMore:!1,detail:null,detailRepo:"",detailLoading:!1,detailError:null,searchError:null,localLoaded:!1});const[t,s]=await Promise.all([$s(),At(),rt(),_s()]),a=v.get();return a.sources.length&&(e.force||!a.browserLoaded)&&!a.searchLoading&&await nt({reset:!0}),{sourcesOk:t,localOk:s}}async function ri(e){const s=v.get().sourceId;if(!s||!e)return null;const a=++wt;v.patch({detailRepo:e,detailLoading:!0,detailError:null,detail:null});try{const n=await h.getModelSourceDetail(s,e);return a!==wt?null:(v.patch({detail:n||null,detailRepo:e,detailLoading:!1,detailError:null}),n||null)}catch(n){return a!==wt||v.patch({detail:null,detailLoading:!1,detailError:n?.message||"Could not load model files."}),null}}function ii(){wt+=1,v.patch({detail:null,detailRepo:"",detailLoading:!1,detailError:null})}function oi(e){v.patch({query:e})}function li(e){v.patch({sort:e})}function di(e){v.patch({quantizationFilter:e})}function ci(e){v.patch({fitsGpuFilter:e})}async function _a(e,t,s){const a=v.get(),n=s||a.sourceId;if(!n)return v.patch({downloadError:"Choose a model source first."}),null;if(a.downloadLoading||Oe(a.download))return v.patch({downloadError:"A model download is already in progress."}),null;const r=Date.now();v.patch({downloadLoading:!0,downloadError:null,lastError:null});try{const i=await h.downloadModel(n,e,t);return v.patch({download:i||{},downloadLoading:!1,downloadError:null}),S("model_download",{ok:!0,duration_ms:Date.now()-r}),i||null}catch(i){return S("model_download",{ok:!1,duration_ms:Date.now()-r,error:i}),v.patch({downloadLoading:!1,downloadError:i?.message||"Could not start model download."}),null}}async function pi(){const e=v.get(),t=e.download?.source_id||e.sourceId;if(!t)return null;const s=Date.now();try{const a=await h.cancelModelDownload(t);return v.patch({download:a||e.download,downloadError:null}),S("model_download_cancel",{ok:!0,duration_ms:Date.now()-s}),a||null}catch(a){return S("model_download_cancel",{ok:!1,duration_ms:Date.now()-s,error:a}),v.patch({downloadError:a?.message||"Could not cancel the download."}),null}}async function ui(e){const t=v.get().selectedModelPath,s=Date.now();v.patch({selectedModelPath:e,lastError:null});try{return await h.saveSettings({model_path:e}),await At(),S("select_model",{ok:!0,duration_ms:Date.now()-s}),!0}catch(a){return S("select_model",{ok:!1,duration_ms:Date.now()-s,error:a}),v.patch({selectedModelPath:t,lastError:a?.message||"Could not select the model."}),!1}}let Fe=null;function Qt(){if(Fe){for(const e of Fe.offs)try{e()}catch{}Fe=null}}function hi(e=ue){if(Fe&&Fe.client===e)return Qt;Qt();const t=[];return t.push(e.on("model_download",s=>{if(!s||typeof s!="object")return;const a=s,n=a.state==="done"&&!!a.path&&a.path!==v.get().download?.path;v.patch({download:a,downloadLoading:!1,downloadError:a.state==="error"?a.message||"Download failed.":null}),n&&At(),["done","error","cancelled"].includes(String(a.state||""))&&rt()})),Fe={client:e,offs:t},Qt}const M={loadLocalModels:At,loadModelSources:$s,loadModelsTab:ni,searchModels:nt,loadMoreModels:Zr,selectSource:ei,openModelDetail:ri,closeModelDetail:ii,setQuery:oi,setSort:li,setQuantizationFilter:di,setFitsGpuFilter:ci,setLocalSearch:Yr,setLocalSort:Xr,startModelDownload:_a,cancelModelDownload:pi,selectModelPath:ui,loadDownloads:rt,deleteDownload:ti,resumeDownload:si,loadModelPlugins:_s,setModelSourceEnabled:ai};var gi=Object.defineProperty,fi=Object.getOwnPropertyDescriptor,Tt=(e,t,s,a)=>{for(var n=a>1?void 0:a?fi(t,s):t,r=e.length-1,i;r>=0;r--)(i=e[r])&&(n=(a?i(t,s,n):i(n))||n);return a&&n&&gi(t,s,n),n};function z(e,t="info"){window.dispatchEvent(new CustomEvent("toast",{detail:{message:e,type:t},bubbles:!0,composed:!0}))}function mt(e){return String(e||"").split(/[\\/]/).pop()||String(e||"")}function mi(e){const t=Number(e||0);return t>0?` · ${R(t)}/s`:""}function bi(e){if(e==null||!Number.isFinite(Number(e)))return"";const t=Math.max(0,Math.round(Number(e)));return t<60?` · ETA ${t}s`:` · ETA ${Math.floor(t/60)}m ${t%60}s`}function vi(e){return typeof e!="string"?"":/^https?:\/\//i.test(e)?e:""}let qe=class extends O{constructor(){super(...arguments),this.view="local",this.vramMb=0,this.llamaCtx=8192}connectedCallback(){super.connectedCallback(),this.unsubscribe=v.subscribe(()=>this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribe?.(),this.searchTimer&&(window.clearTimeout(this.searchTimer),this.searchTimer=void 0)}async firstUpdated(){await Promise.all([M.loadModelsTab(),this.loadContext()])}async loadContext(){const[e,t]=await Promise.allSettled([h.getSettingsValues(),h.getState()]);if(e.status==="fulfilled"){const s=Number(e.value?.llama_ctx);this.llamaCtx=Number.isFinite(s)&&s>0?s:8192}if(t.status==="fulfilled"){const s=t.value?.gpu||{},a=Number(s.vram_mb??s.vramMb??0);this.vramMb=Number.isFinite(a)?a:0}}async refresh(){await Promise.all([M.loadModelsTab({force:!0}),this.loadContext()]);const e=v.get();e.sourcesError||e.localError||e.downloadsError?z(e.sourcesError||e.localError||e.downloadsError||"Models refresh failed.","error"):z("Models refreshed.","info")}goPlugins(){this.dispatchEvent(new CustomEvent("navigate-tab",{detail:{tab:"settings",section:"settings-plugins"},bubbles:!0,composed:!0}))}async selectModelPath(e){await M.selectModelPath(e)?(z(`Selected ${mt(e)}.`,"success"),await this.loadContext()):z(v.get().lastError||"Could not select the model.","error")}localSearch(e){M.setLocalSearch(e.target.value)}localSort(e){M.setLocalSort(e.target.value)}browseQueryInput(e){M.setQuery(e.target.value),this.searchTimer&&window.clearTimeout(this.searchTimer),this.searchTimer=window.setTimeout(()=>{this.searchTimer=void 0,M.searchModels({reset:!0})},350)}async browseSearchNow(){this.searchTimer&&(window.clearTimeout(this.searchTimer),this.searchTimer=void 0),await M.searchModels({reset:!0})}browseSort(e){M.setSort(e.target.value),this.browseSearchNow()}async changeSource(e){const t=e.target.value;await M.selectSource(t)}async openDetail(e){await M.openModelDetail(e)}async toggleSource(e,t,s){await M.setModelSourceEnabled(e,t)?z(`${s} ${t?"enabled":"disabled"}.`,"success"):z(v.get().pluginsError||"Could not update the model source.","error")}async startDownload(e,t){await M.startModelDownload(e,t)?z(`Downloading ${t}…`,"info"):z(v.get().downloadError||"Could not start the download.","error")}async useExisting(e){await M.loadLocalModels();const t=v.get(),s=t.localModels.find(r=>String(r.path).endsWith(e)),a=t.selectedModelPath&&t.selectedModelPath.endsWith(e)?t.selectedModelPath:t.download?.path&&t.download.path.endsWith(e)?t.download.path:"",n=s?.path||a;if(!n){z("That file is not in the local model list yet. Refresh and try again.","info");return}await this.selectModelPath(n)}manifestFor(e,t){return v.get().downloads.find(s=>!s.orphan&&s.repo===e&&(s.files||[]).includes(t)&&s.state!=="done")||null}async cancelDownload(){await M.cancelModelDownload()?z("Cancelling model download…","info"):z(v.get().downloadError||"Could not cancel the download.","error")}async resumeActiveDownload(){const e=v.get().download;if(!e.repo||!e.file)return;await M.startModelDownload(e.repo,e.file,e.source_id||void 0)?z(`Resuming ${e.file}…`,"info"):z(v.get().downloadError||"Could not resume the download.","error")}async resumeManifest(e){await M.resumeDownload(e)?z(`Resuming ${e.repo||"download"}…`,"info"):z(v.get().downloadError||"Could not resume the download.","error")}async deleteManifest(e){const t=e.manifest||e.path||"";if(!t)return;const s=e.orphan?mt(e.path):e.repo||"download record";if(!confirm(`Delete ${s} and its partial files? The model folder is not otherwise changed.`))return;await M.deleteDownload(t)?z("Saved download deleted.","success"):z(v.get().downloadsError||"Could not delete the download.","error")}renderSourceManager(){const e=v.get();return e.pluginsLoading&&!e.pluginsLoaded?o`<div class="source-manager"><span class="muted">Loading model sources…</span></div>`:e.pluginsError?o`
        <div class="source-manager">
          <span class="source-error">${e.pluginsError}</span>
          <button class="link-btn" type="button" @click=${()=>M.loadModelPlugins()}>Retry</button>
        </div>
      `:e.modelPlugins.length?o`
      <div class="source-manager">
        <span class="label">Model sources</span>
        ${e.modelPlugins.map(t=>o`
          <span class="source-chip ${t.enabled?"":"is-disabled"}">
            <span class="dot ${t.enabled?t.healthy?"":"is-error":"is-off"}"></span>
            <span>${t.name}</span>
            ${t.enabled?o`
                  <button class="link-btn" type="button" @click=${this.goPlugins}>Configure</button>
                  <button class="link-btn" type="button" @click=${()=>this.toggleSource(t.id,!1,t.name)}>Disable</button>
                `:o`
                  <button class="link-btn" type="button" @click=${()=>this.toggleSource(t.id,!0,t.name)}>Enable</button>
                  <button class="link-btn" type="button" @click=${this.goPlugins}>Configure</button>
                `}
            ${!t.healthy&&t.error?o`<span class="source-error" title=${t.error}>unhealthy</span>`:c}
          </span>
        `)}
      </div>
    `:c}renderDownloadCard(e){const t=e.download;if(!(ta(t)||!!e.downloadError))return c;const a=Oe(t),n=String(t.state||""),r=Number(t.percent||0),i=n==="done"?"is-done":n==="error"?"is-error":n==="cancelled"?"is-cancelled":"",l=!!(t.path&&e.selectedModelPath===t.path);return o`
      <div class="download-card" role="status" aria-live="polite">
        <div class="download-head">
          <strong>${t.repo?`${t.repo}${t.file?` · ${t.file}`:""}`:"Model download"}</strong>
          ${n?o`<span class="badge ${n==="done"?"is-ok":n==="error"?"is-bad":n==="cancelled"?"is-warn":"is-steps"}">${n}</span>`:c}
        </div>
        <div class="download-line">
          ${t.message||"Preparing download…"}
          ${t.percent!=null?` · ${t.percent}%`:""}
          ${t.bytes&&t.total?` · ${R(t.bytes)} / ${R(t.total)}`:""}
          ${mi(t.speed)}${bi(t.eta)}
        </div>
        <div class="progress-track">
          <div class="progress-fill ${i}" style=${`width:${Math.max(0,Math.min(100,r))}%`}></div>
        </div>
        ${e.downloadError?o`<div class="error-box"><span>${e.downloadError}</span></div>`:c}
        <div class="download-actions">
          ${a?o`<button class="btn btn-small" type="button" @click=${this.cancelDownload}>Cancel</button>`:c}
          ${!a&&(n==="cancelled"||n==="error")&&t.repo&&t.file?o`<button class="btn btn-small btn-primary" type="button" @click=${this.resumeActiveDownload}>Resume</button>`:c}
          ${n==="done"&&t.path?o`<button class="btn btn-small ${l?"":"btn-primary"}" type="button" ?disabled=${l} @click=${()=>this.selectModelPath(t.path)}>${l?"Selected":"Use model"}</button>`:c}
        </div>
      </div>
    `}renderLocalView(e){const t=Vr(e),s=e.localModels.reduce((n,r)=>n+Number(r.size||0),0);let a;return e.localLoading&&!e.localLoaded?a="Scanning for GGUF files…":e.localError&&!e.localModels.length?a="Could not scan for local GGUF files.":e.localModels.length?a=`${e.localModels.length} GGUF file${e.localModels.length===1?"":"s"} · ${R(s)} total`:a="No GGUF files found in your models folders.",o`
      <section class="card">
        <div class="card-head">
          <div>
            <h2>Local models</h2>
            <p>${a}</p>
          </div>
          <div class="head-actions">
            <div class="search">
              <span aria-hidden="true">🔍</span>
              <input
                type="search"
                placeholder="Search local models"
                aria-label="Search local models"
                .value=${e.localSearch}
                @input=${this.localSearch}
              >
            </div>
            <select aria-label="Sort local models" .value=${e.localSort} @change=${this.localSort}>
              <option value="name">Name (A-Z)</option>
              <option value="size-asc">Size (smallest first)</option>
              <option value="size-desc">Size (largest first)</option>
            </select>
          </div>
        </div>
        ${e.localDirs.length?o`<div class="status-line">Folders: ${e.localDirs.join(" · ")}</div>`:c}
        ${e.localError?o`
              <div class="error-box">
                <span>${e.localError}</span>
                <button class="btn btn-small" type="button" @click=${()=>M.loadLocalModels()}>Retry</button>
              </div>
            `:c}
        ${e.localLoading&&!e.localLoaded?o`<div class="spinner">Scanning for GGUF files…</div>`:e.localModels.length?t.length?o`
                  <div class="local-list">
                    ${t.map(n=>o`
                      <model-card
                        .model=${n}
                        .selected=${!!(e.selectedModelPath&&e.selectedModelPath===n.path)}
                        @model-use=${r=>this.selectModelPath(r.detail.path)}
                      ></model-card>
                    `)}
                  </div>
                `:o`
                  <div class="empty">
                    <h3>No local models match “${e.localSearch}”</h3>
                    <button class="btn btn-small" type="button" @click=${()=>M.setLocalSearch("")}>Clear search</button>
                  </div>
                `:o`
                <div class="empty">
                  <h3>No GGUF models yet</h3>
                  <p>Download one from a model source, drop files into your models folder, or select a model path in Settings.</p>
                  <button class="btn btn-small" type="button" @click=${()=>this.view="browse"}>Browse models</button>
                </div>
              `}
      </section>
    `}renderModelDetail(e){const t=ea(e);if(e.detailLoading)return o`
        <div class="detail-head">
          <button class="link-btn" type="button" @click=${()=>M.closeModelDetail()}>← Back to results</button>
          <div class="spinner" style="text-align:left;padding-left:0">Loading model files…</div>
        </div>
      `;if(e.detailError)return o`
        <div class="detail-head">
          <button class="link-btn" type="button" @click=${()=>M.closeModelDetail()}>← Back to results</button>
        </div>
        <div class="error-box">
          <span>${e.detailError}</span>
          <button class="btn btn-small" type="button" @click=${()=>this.openDetail(e.detailRepo)}>Retry</button>
        </div>
      `;const s=e.detail;if(!s)return c;const a=Gr(s.files||[]),n=vi(s.url),r=Oe(e.download);return o`
      <div class="detail-head">
        <button class="link-btn" type="button" @click=${()=>M.closeModelDetail()}>← Back to results</button>
        <h3>${s.id}</h3>
        <div class="detail-meta">
          ${s.license||"License unknown"} · ${s.pipeline_tag||"GGUF model"} ·
          ${Number(s.downloads||0).toLocaleString()} downloads
          ${s.gated?o`<span class="badge is-warn" style="margin-left:6px">Gated</span>`:c}
        </div>
        ${n?o`<a class="link-btn" href=${n} target="_blank" rel="noreferrer">Open on ${t?.name||"source"} ↗</a>`:c}
      </div>
      <div class="file-list">
        ${a.length?a.map(i=>{const l=Qr(e.selectedModelPath,i.name),d=e.localModels.find(C=>String(C.path).endsWith(i.name)),p=this.manifestFor(s.id,i.name),g=r&&e.download.repo===s.id&&e.download.file===i.name,f=Jr(i.groupSize,this.vramMb,this.llamaCtx),u=i.is_mmproj||e.downloadLoading||r&&!l,y=l?"Use existing":i.is_mmproj?"Projector":g?"Downloading…":p?"Resume":"Download";return o`
                <div class="file-row ${i.name===s.recommended?"is-recommended":""}">
                  <div class="file-main">
                    <strong>
                      ${i.name}${i.name===s.recommended?o`<span class="rec">Recommended</span>`:""}
                    </strong>
                    <span>
                      ${Kr(i)}
                      ${i.groupFiles.length>1?` · ${i.groupFiles.length} shards · ${R(i.groupSize)}`:""}
                    </span>
                  </div>
                  <span class="fit ${f.className}">${f.text}</span>
                  <button
                    class="btn btn-small ${l?"":"btn-primary"}"
                    type="button"
                    ?disabled=${u}
                    @click=${()=>{l?d?this.selectModelPath(d.path):this.useExisting(i.name):p?this.resumeManifest(p):this.startDownload(s.id,i.name)}}
                  >${y}</button>
                </div>
              `}):o`<div class="empty"><h3>No downloadable files</h3><p>This repository did not list any GGUF files.</p></div>`}
      </div>
    `}renderBrowseView(e){if(e.sourcesLoading&&!e.sourcesLoaded)return o`<section class="card"><div class="spinner">Loading model sources…</div></section>`;if(e.sourcesError)return o`
        <section class="card">
          <div class="error-box">
            <span>${e.sourcesError}</span>
            <button class="btn btn-small" type="button" @click=${()=>M.loadModelSources()}>Retry</button>
          </div>
        </section>
      `;if(!e.sources.length)return o`
        <section class="card">
          <div class="empty">
            <h3>No model sources enabled</h3>
            <p>Enable Hugging Face, ModelScope, or another model source in Settings → Plugins to browse and download models.</p>
            <button class="btn btn-small" type="button" @click=${this.goPlugins}>Open Plugins</button>
          </div>
          ${this.renderSourceManager()}
        </section>
      `;const t=ea(e),s=ft(e),a=Array.from(new Set(["Q4_K_M","Q5_K_M","Q6_K","Q8_0",...e.results.map(r=>cs(r)).filter(Boolean)]));let n="";return e.searchLoading?n=`Searching ${t?.name||"model source"}…`:e.browserLoaded&&(n=`${ft(e).length} model${ft(e).length===1?"":"s"} found`+(ft(e).length!==e.results.length?` of ${e.results.length} shown`:"")),o`
      <section class="card">
        <div class="card-head">
          <div>
            <h2>Browse models</h2>
            <p>Search an enabled model source and download GGUF files.</p>
          </div>
          <div class="head-actions">
            <select aria-label="Model source" .value=${e.sourceId} @change=${this.changeSource}>
              ${e.sources.map(r=>o`<option value=${r.id}>${r.name}</option>`)}
            </select>
            <button class="btn btn-small" type="button" @click=${this.goPlugins}>Configure sources</button>
          </div>
        </div>
        ${this.renderSourceManager()}
        <div class="search-row">
          <div class="search">
            <span aria-hidden="true">🔍</span>
            <input
              type="search"
              placeholder="Search GGUF models"
              aria-label="Search models"
              .value=${e.query}
              @input=${this.browseQueryInput}
              @keydown=${r=>{r.key==="Enter"&&(r.preventDefault(),this.browseSearchNow())}}
            >
          </div>
          <select aria-label="Sort models" .value=${e.sort} @change=${this.browseSort}>
            <option value="downloads">Most downloaded</option>
            <option value="likes">Most liked</option>
            <option value="recent">Recently updated</option>
            <option value="size">Size (smallest first)</option>
            <option value="-size">Size (largest first)</option>
          </select>
          <button class="btn btn-small" type="button" ?disabled=${e.searchLoading} @click=${this.browseSearchNow}>
            ${e.searchLoading?"Searching…":"Search"}
          </button>
        </div>
        <div class="filters">
          <select
            aria-label="Quantization filter"
            .value=${e.quantizationFilter}
            @change=${r=>M.setQuantizationFilter(r.target.value)}
          >
            <option value="">All quantizations</option>
            ${a.map(r=>o`<option value=${r}>${r}</option>`)}
          </select>
          <select
            aria-label="Fits GPU filter"
            .value=${e.fitsGpuFilter}
            @change=${r=>M.setFitsGpuFilter(r.target.value)}
          >
            <option value="">All sizes</option>
            <option value="true">Fits in GPU memory</option>
            <option value="false">Too large for GPU</option>
          </select>
          <span class="result-count">${e.browserLoaded?`${s.length} model${s.length===1?"":"s"} found`:""}</span>
        </div>
        ${e.searchError?o`
              <div class="error-box">
                <span>${e.searchError}</span>
                <button class="btn btn-small" type="button" @click=${this.browseSearchNow}>Retry</button>
              </div>
            `:o`<div class="status-line">${n}</div>`}
        ${e.detailRepo?this.renderModelDetail(e):e.searchLoading&&!e.results.length?o`<div class="spinner">Searching ${t?.name||"model source"}…</div>`:e.searchError?c:e.results.length?s.length?o`
                      <div class="result-list">
                        ${s.map(r=>{const i=cs(r);return o`
                            <div
                              class="model-result"
                              role="button"
                              tabindex="0"
                              @click=${()=>this.openDetail(r.id)}
                              @keydown=${l=>{(l.key==="Enter"||l.key===" ")&&(l.preventDefault(),this.openDetail(r.id))}}
                            >
                              <div class="model-result-main">
                                <strong title=${r.id}>${r.id}</strong>
                                <span>
                                  ${r.pipeline_tag||"GGUF"} · ${Number(r.downloads||0).toLocaleString()} downloads ·
                                  ${Number(r.likes||0).toLocaleString()} likes
                                </span>
                              </div>
                              ${i?o`<span class="badge">${i}</span>`:c}
                              ${r.gated?o`<span class="badge is-warn">Gated</span>`:c}
                              <span aria-hidden="true">›</span>
                            </div>
                          `})}
                      </div>
                      ${e.hasMore?o`
                            <div class="load-more">
                              <button
                                class="btn btn-small"
                                type="button"
                                ?disabled=${e.searchLoading}
                                @click=${()=>M.loadMoreModels()}
                              >${e.searchLoading?"Loading more…":"Load more"}</button>
                            </div>
                          `:c}
                    `:o`
                      <div class="empty">
                        <h3>No models match the current filters</h3>
                        <button class="btn btn-small" type="button" @click=${()=>{M.setQuery(""),M.setQuantizationFilter(""),M.setFitsGpuFilter(""),this.browseSearchNow()}}>Clear filters</button>
                      </div>
                    `:o`
                    <div class="empty">
                      <h3>${e.browserLoaded?"No models found":"Search model source"}</h3>
                      <p>${e.browserLoaded?"Try a different search query or source.":`Search ${t?.name||"the selected source"} for GGUF repositories.`}</p>
                    </div>
                  `}
      </section>
    `}renderDownloadsView(e){if(e.downloadsLoading&&!e.downloadsLoaded)return o`<section class="card"><div class="spinner">Loading downloads…</div></section>`;if(e.downloadsError)return o`
        <section class="card">
          <div class="error-box">
            <span>${e.downloadsError}</span>
            <button class="btn btn-small" type="button" @click=${()=>M.loadDownloads()}>Retry</button>
          </div>
        </section>
      `;const t=e.downloads,s=Oe(e.download);return!(ta(e.download)||!!e.downloadError)&&!t.length?o`
        <section class="card">
          <div class="empty">
            <h3>No saved downloads yet</h3>
            <p>Downloads you start appear here with progress, resume, and cleanup controls.</p>
            <button class="btn btn-small" type="button" @click=${()=>this.view="browse"}>Browse models</button>
          </div>
        </section>
      `:o`
      <section class="card">
        <div class="card-head">
          <div>
            <h2>Saved downloads</h2>
            <p>Persisted download records and partial files in your models folder.</p>
          </div>
          <button class="btn btn-small" type="button" @click=${()=>M.loadDownloads()}>Refresh</button>
        </div>
        ${t.length?o`
              <div class="manifest-list">
                ${t.map(n=>{const r=!!n.orphan,i=r?"orphan partial":String(n.state||"unknown"),l=r?mt(n.path):n.repo||"Download",d=Array.isArray(n.files)?n.files:[],p=n.primary?mt(n.primary):"",g=r?R(Number(n.bytes||0)):n.total?R(Number(n.total)):"",f=!r&&i!=="done"&&!!n.repo&&(d.length>0||!!p)&&!s&&!e.downloadLoading,u=i==="done"&&!!n.primary&&e.selectedModelPath===n.primary;return o`
                    <div class="manifest-row">
                      <div class="manifest-main">
                        <strong>
                          ${l}
                          <span class="badge ${i==="done"?"is-ok":i==="error"?"is-bad":i==="cancelled"||r?"is-warn":"is-steps"}" style="margin-left:6px">${i}</span>
                        </strong>
                        <span>
                          ${!r&&p?`${p} · `:""}${g}
                          ${n.updated_at?` · ${Re(n.updated_at)}`:""}
                          ${n.error?` · ${n.error}`:""}
                        </span>
                        ${!r&&d.length>1?o`<span>${d.length} files: ${d.join(", ")}</span>`:c}
                      </div>
                      <div class="manifest-actions">
                        ${f?o`<button class="btn btn-small btn-primary" type="button" @click=${()=>this.resumeManifest(n)}>Resume</button>`:c}
                        ${i==="done"&&n.primary?o`<button class="btn btn-small ${u?"":"btn-primary"}" type="button" ?disabled=${u} @click=${()=>this.selectModelPath(n.primary)}>${u?"Selected":"Use"}</button>`:c}
                        <button
                          class="btn btn-small btn-danger"
                          type="button"
                          @click=${()=>this.deleteManifest(n)}
                        >${r?"Delete":"Delete record"}</button>
                      </div>
                    </div>
                  `})}
              </div>
            `:o`
              <div class="empty">
                <h3>No saved download records</h3>
                <p>The active download above will appear here as a saved record when it finishes or is cancelled.</p>
              </div>
            `}
      </section>
    `}render(){const e=v.get(),t=e.localModels.length,s=e.downloads.length+(Oe(e.download)?1:0);return o`
      <div class="page-head">
        <div>
          <p class="eyebrow">Models</p>
          <h1>Model library</h1>
          <p class="page-sub">Browse local GGUF files, search model sources, and manage downloads for llama.cpp.</p>
        </div>
        <div class="head-actions">
          <button class="btn btn-small" type="button" @click=${this.refresh}>Refresh</button>
        </div>
      </div>

      <nav class="models-nav" role="tablist" aria-label="Models sections">
        <button
          type="button"
          role="tab"
          aria-selected=${this.view==="local"?"true":"false"}
          class=${this.view==="local"?"is-active":""}
          @click=${()=>this.view="local"}
        >Local models<span class="count">${t||""}</span></button>
        <button
          type="button"
          role="tab"
          aria-selected=${this.view==="browse"?"true":"false"}
          class=${this.view==="browse"?"is-active":""}
          @click=${()=>this.view="browse"}
        >Browse models</button>
        <button
          type="button"
          role="tab"
          aria-selected=${this.view==="downloads"?"true":"false"}
          class=${this.view==="downloads"?"is-active":""}
          @click=${()=>this.view="downloads"}
        >Downloads<span class="count">${s||""}</span></button>
      </nav>

      ${this.renderDownloadCard(e)}
      ${this.view==="local"?this.renderLocalView(e):this.view==="browse"?this.renderBrowseView(e):this.renderDownloadsView(e)}
    `}};qe.styles=W`
    :host { display:block; max-width:1140px; margin:0 auto; padding:0 28px 88px; color:var(--text); }
    *, *::before, *::after { box-sizing:border-box; }
    button, input, select, textarea { font:inherit; }
    h1, h2, h3, p { margin:0; }
    .page-head { display:flex; justify-content:space-between; align-items:flex-end; gap:24px; padding:30px 0 22px; flex-wrap:wrap; }
    .eyebrow { color:var(--accent); margin:0 0 7px; font-size:11.5px; font-weight:650; text-transform:uppercase; letter-spacing:.09em; }
    h1 { margin:0; font-size:27px; line-height:1.15; font-weight:700; letter-spacing:-.035em; }
    .page-sub { color:var(--text-secondary); margin:6px 0 0; font-size:13px; max-width:720px; }
    .btn { display:inline-flex; align-items:center; justify-content:center; gap:6px; padding:7px 12px; border:1px solid var(--border); border-radius:8px; background:var(--surface, var(--bg)); color:var(--text); cursor:pointer; font-size:13px; }
    .btn:hover:not(:disabled) { background:var(--surface-2, rgba(120,120,128,.12)); }
    .btn:disabled { opacity:.48; cursor:not-allowed; }
    .btn-primary { background:var(--accent); border-color:var(--accent); color:white; }
    .btn-small { padding:5px 9px; font-size:12px; }
    .btn-danger { color:var(--red, #c00); }
    .link-btn { border:none; background:transparent; color:var(--accent); cursor:pointer; padding:2px 0; font-size:12px; text-decoration:none; }
    .link-btn:hover { text-decoration:underline; }
    .models-nav { display:flex; gap:6px; flex-wrap:wrap; border-bottom:1px solid var(--border); margin-bottom:16px; padding-bottom:8px; }
    .models-nav button { padding:6px 12px; border-radius:999px; border:1px solid transparent; background:transparent; color:var(--text-secondary); cursor:pointer; font-size:12.5px; font-weight:550; }
    .models-nav button:hover { background:var(--surface-2, rgba(120,120,128,.1)); color:var(--text); }
    .models-nav button.is-active { background:var(--accent-soft, rgba(59,130,246,.15)); color:var(--accent); border-color:var(--accent); }
    .models-nav .count { font-size:11px; opacity:.75; margin-left:4px; }
    .card { background:var(--surface, var(--bg)); border:1px solid var(--border); border-radius:12px; padding:16px; box-shadow:var(--shadow-sm, none); display:grid; gap:12px; }
    .card-head { display:flex; align-items:flex-start; justify-content:space-between; gap:12px; flex-wrap:wrap; }
    .card-head h2 { margin:0; font-size:17px; }
    .card-head p { margin:4px 0 0; color:var(--text-secondary); font-size:12.5px; }
    .head-actions { display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
    .search { display:flex; align-items:center; gap:6px; padding:5px 9px; border:1px solid var(--border); border-radius:8px; background:var(--bg); }
    .search input { border:none; background:transparent; outline:none; color:var(--text); min-width:170px; }
    .search-row { display:flex; gap:8px; flex-wrap:wrap; align-items:center; }
    .search-row .search { flex:1; min-width:220px; }
    select { padding:6px 8px; border-radius:7px; border:1px solid var(--border); background:var(--bg); color:var(--text); }
    .local-list { display:grid; gap:8px; }
    .source-manager { display:flex; align-items:center; gap:7px; flex-wrap:wrap; padding:9px 10px; border:1px solid var(--border); border-radius:9px; background:var(--surface-2, rgba(120,120,128,.04)); font-size:12px; }
    .source-manager > span.label { color:var(--text-secondary); font-weight:600; }
    .source-chip { display:inline-flex; align-items:center; gap:6px; padding:3px 7px; border:1px solid var(--border); border-radius:999px; background:var(--bg); }
    .source-chip.is-disabled { opacity:.75; }
    .dot { width:7px; height:7px; border-radius:50%; background:var(--green, #16803c); flex:none; }
    .dot.is-off { background:var(--muted, #999); }
    .dot.is-error { background:var(--red, #c00); }
    .source-error { color:var(--red, #c00); font-size:11px; }
    .filters { display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
    .result-count { color:var(--text-secondary); font-size:12px; margin-left:auto; }
    .status-line { min-height:18px; font-size:12.5px; color:var(--text-secondary); }
    .status-line.is-error { color:var(--red, #c00); }
    .result-list { display:grid; gap:8px; }
    .model-result { display:flex; align-items:center; gap:10px; width:100%; text-align:left; padding:10px 12px; border:1px solid var(--border); border-radius:9px; background:var(--surface-2, rgba(120,120,128,.05)); color:var(--text); cursor:pointer; }
    .model-result:hover, .model-result:focus-visible { border-color:var(--accent); outline:none; }
    .model-result-main { flex:1; min-width:0; display:grid; gap:3px; }
    .model-result-main strong { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:13px; }
    .model-result-main span { color:var(--text-secondary); font-size:11.5px; }
    .badge { padding:2px 6px; border-radius:4px; background:rgba(120,120,128,.14); color:var(--text-secondary); font-size:10.5px; font-weight:600; white-space:nowrap; }
    .badge.is-warn { background:var(--amber-soft, rgba(245,158,11,.15)); color:var(--amber, #b45309); }
    .badge.is-ok { background:var(--green-soft, rgba(22,128,60,.13)); color:var(--green, #16803c); }
    .badge.is-bad { background:var(--red-soft, rgba(220,38,38,.13)); color:var(--red, #c00); }
    .badge.is-steps { background:var(--accent-soft, rgba(59,130,246,.15)); color:var(--accent); }
    .detail-head { display:flex; flex-direction:column; gap:5px; padding-bottom:9px; border-bottom:1px solid var(--border); }
    .detail-head h3 { margin:0; font-size:16px; overflow-wrap:anywhere; }
    .detail-meta { color:var(--text-secondary); font-size:12px; }
    .file-list { display:grid; gap:8px; }
    .file-row { display:flex; align-items:center; gap:10px; padding:10px 12px; border:1px solid var(--border); border-radius:9px; background:var(--surface-2, rgba(120,120,128,.05)); }
    .file-row.is-recommended { border-color:var(--accent); }
    .file-main { flex:1; min-width:0; display:grid; gap:3px; }
    .file-main strong { font-size:12.5px; overflow-wrap:anywhere; }
    .file-main span { color:var(--text-secondary); font-size:11.5px; }
    .rec { display:inline-block; padding:1px 5px; border-radius:4px; background:var(--accent-soft, rgba(59,130,246,.15)); color:var(--accent); font-size:10px; margin-left:5px; }
    .fit { font-size:11px; white-space:nowrap; }
    .fit.is-ok { color:var(--green, #16803c); }
    .fit.is-warn { color:var(--amber, #b45309); }
    .fit.is-muted { color:var(--text-secondary); }
    .load-more { display:flex; justify-content:center; padding-top:4px; }
    .empty { text-align:center; padding:30px 18px; color:var(--text-secondary); display:grid; gap:8px; justify-items:center; }
    .empty h3 { color:var(--text); margin:0; font-size:15px; }
    .empty p { max-width:520px; line-height:1.5; font-size:12.5px; }
    .error-box { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:9px 11px; border:1px solid rgba(220,38,38,.3); border-radius:8px; background:var(--red-soft, rgba(220,38,38,.08)); color:var(--red, #c00); font-size:12.5px; }
    .spinner { color:var(--text-secondary); font-size:12.5px; padding:12px; text-align:center; }
    .download-card { border:1px solid var(--border); border-radius:12px; padding:13px 14px; background:var(--surface, var(--bg)); display:grid; gap:9px; margin-bottom:16px; }
    .download-head { display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; }
    .download-head strong { overflow-wrap:anywhere; }
    .download-line { color:var(--text-secondary); font-size:12px; line-height:1.5; }
    .progress-track { height:7px; border-radius:999px; background:rgba(120,120,128,.18); overflow:hidden; }
    .progress-fill { height:100%; border-radius:999px; background:var(--accent); transition:width .25s ease; }
    .progress-fill.is-done { background:var(--green, #16803c); }
    .progress-fill.is-error { background:var(--red, #c00); }
    .progress-fill.is-cancelled { background:var(--amber, #b45309); }
    .download-actions { display:flex; gap:8px; flex-wrap:wrap; }
    .manifest-list { display:grid; gap:9px; }
    .manifest-row { display:flex; align-items:center; gap:10px; padding:11px 12px; border:1px solid var(--border); border-radius:9px; background:var(--surface-2, rgba(120,120,128,.05)); }
    .manifest-main { flex:1; min-width:0; display:grid; gap:3px; }
    .manifest-main strong { font-size:13px; overflow-wrap:anywhere; }
    .manifest-main span { color:var(--text-secondary); font-size:11.5px; overflow-wrap:anywhere; }
    .manifest-actions { display:flex; gap:6px; align-items:center; flex-wrap:wrap; flex:none; }
    @media (max-width: 760px) {
      :host { padding:0 14px 64px; }
      .page-head { align-items:flex-start; flex-direction:column; gap:14px; padding:22px 0 18px; }
      .page-head h1 { font-size:24px; }
      .file-row, .manifest-row { flex-wrap:wrap; }
      .result-count { margin-left:0; }
    }
  `;Tt([m()],qe.prototype,"view",2);Tt([m()],qe.prototype,"vramMb",2);Tt([m()],qe.prototype,"llamaCtx",2);qe=Tt([V("models-panel")],qe);var xi=Object.defineProperty,yi=Object.getOwnPropertyDescriptor,ks=(e,t,s,a)=>{for(var n=a>1?void 0:a?yi(t,s):t,r=e.length-1,i;r>=0;r--)(i=e[r])&&(n=(a?i(t,s,n):i(n))||n);return a&&n&&xi(t,s,n),n};function wi(e){const t=String(e||"").match(/(IQ\d+_[A-Z0-9]+|Q\d+_K_[SML]|Q\d+_K|Q\d+_\d|Q\d+_[A-Z0-9]+)/i);return t?t[0].toUpperCase():"GGUF"}function sa(e,t="info"){window.dispatchEvent(new CustomEvent("toast",{detail:{message:e,type:t},bubbles:!0,composed:!0}))}let tt=class extends O{constructor(){super(...arguments),this.selected=!1}use(){this.dispatchEvent(new CustomEvent("model-use",{detail:{path:this.model.path},bubbles:!0,composed:!0}))}async copyPath(){try{await navigator.clipboard.writeText(this.model.path),sa("Model path copied.","success")}catch{sa("Could not copy the model path.","error")}}render(){const e=this.model,t=wi(e.name);return o`
      <div class="row ${this.selected?"is-selected":""}">
        <div class="main">
          <div class="name">
            <strong title=${e.name}>${e.name}</strong>
            ${this.selected?o`<span class="badge">Selected</span>`:""}
          </div>
          <span class="meta" title=${e.path}>
            ${t} · ${R(e.size)}${e.directory?` · ${e.directory}`:""}
          </span>
        </div>
        <div class="actions">
          <button type="button" @click=${this.copyPath} title="Copy full path">Copy path</button>
          <button
            type="button"
            class=${this.selected?"":"primary"}
            ?disabled=${this.selected}
            @click=${this.use}
          >${this.selected?"Selected":"Use"}</button>
        </div>
      </div>
    `}};tt.styles=W`
    :host { display:block; }
    .row {
      display:flex;
      align-items:center;
      gap:10px;
      padding:10px 12px;
      border:1px solid var(--border);
      border-radius:9px;
      background:var(--surface-2, rgba(120,120,128,.05));
    }
    .row.is-selected { border-color:var(--accent); box-shadow:0 0 0 1px var(--accent) inset; }
    .main { flex:1; min-width:0; display:grid; gap:3px; }
    .name { display:flex; align-items:center; gap:7px; font-weight:650; font-size:13px; min-width:0; }
    .name strong { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .meta { color:var(--text-secondary); font-size:11.5px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .badge { padding:2px 6px; border-radius:4px; background:var(--accent-soft, rgba(59,130,246,.15)); color:var(--accent); font-size:10px; font-weight:650; white-space:nowrap; }
    .actions { display:flex; gap:6px; flex:none; }
    button { padding:5px 9px; border:1px solid var(--border); border-radius:7px; background:var(--bg); color:var(--text); cursor:pointer; font:inherit; font-size:12px; }
    button:hover:not(:disabled) { background:var(--surface); }
    button.primary { background:var(--accent); border-color:var(--accent); color:white; }
    button:disabled { opacity:.55; cursor:default; }
  `;ks([G({type:Object})],tt.prototype,"model",2);ks([G({type:Boolean})],tt.prototype,"selected",2);tt=ks([V("model-card")],tt);/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const de=e=>e??c;var $i=Object.defineProperty,_i=Object.getOwnPropertyDescriptor,_=(e,t,s,a)=>{for(var n=a>1?void 0:a?_i(t,s):t,r=e.length-1,i;r>=0;r--)(i=e[r])&&(n=(a?i(t,s,n):i(n))||n);return a&&n&&$i(t,s,n),n};const ki={eye:'<path d="M2.5 12S6 5.6 12 5.6 21.5 12 21.5 12 18 18.4 12 18.4 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',spark:'<path d="M12 3.5l1.6 4.9 4.9 1.6-4.9 1.6L12 16.5l-1.6-4.9L5.5 10l4.9-1.6z"/><path d="M18.5 16.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',terminal:'<path d="m4 17 6-6-6-6"/><path d="M12 19h8"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="2.5"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/>',server:'<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.1M7 16.5h.1"/>',alert:'<path d="M12 3.5 2.8 20h18.4z"/><path d="M12 9v5M12 17.2v.1"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 10.5v6M12 7.4v.1"/>',download:'<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5"/><path d="M4.5 19.5h15"/>',file:'<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5"/>',monitor:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',refresh:'<path d="M20 11.5a8 8 0 1 1-2.4-5.7"/><path d="M20 4v5.2h-5.2"/>',folder:'<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h4l2 2.2h9A1.5 1.5 0 0 1 21 8.7v9.8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',chevronDown:'<path d="m6 9 6 6 6-6"/>',chevronUp:'<path d="m6 15 6-6 6 6"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>'};function I(e){return $e('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ki[e]||"")+"</svg>")}function x(e,t="info"){window.dispatchEvent(new CustomEvent("toast",{detail:{message:e,type:t},bubbles:!0,composed:!0}))}function Jt(e,t){try{const s=localStorage.getItem(e);return s===null?t:s}catch{return t}}function Yt(e,t){try{localStorage.setItem(e,t)}catch{}}function q(e){if(e==null||!Number.isFinite(Number(e)))return"—";const t=Math.max(0,Number(e));return t<1e3?`${Math.round(t)} ms`:se(t)}function bt(e){const t=Number(e);if(!Number.isFinite(t)||t<=0)return"—";try{return Le(new Date(t*1e3).toISOString())}catch{return"—"}}const Si=["cloning","backing-up","clearing","restoring","cancelling"],Ei=[{kind:"provider",root:"pluginProviders",heading:"Providers",description:"Choose how handoffs reach a model. Built-in providers are locked on.",label:"providers",singular:"provider",icon:"server",empty:"No providers installed."},{kind:"model_source",root:"pluginModelSources",heading:"Model sources",description:"Where the Models tab browses and downloads GGUF files from.",label:"model sources",singular:"model source",icon:"download",empty:"No model sources installed."},{kind:"importer",root:"pluginImporters",heading:"Importers",description:"Turn documents into individual queue items. File writes and queue order stay core-owned.",label:"importers",singular:"importer",icon:"file",empty:"No importers installed."},{kind:"workflow",root:"pluginWorkflows",heading:"Workflows",description:"Hooks that run before or after each handoff. Queue order stays core-owned.",label:"workflows",singular:"workflow",icon:"refresh",empty:"No workflows installed."},{kind:"service",root:"pluginServices",heading:"Services",description:"Background workers that keep running beside the app, such as the watchdog. Their options only appear while enabled.",label:"services",singular:"service",icon:"monitor",empty:"No services installed."}];let $=class extends O{constructor(){super(...arguments),this.schema=[],this.loaded=!1,this.loadError="",this.values={},this.meta={},this.savedValues={},this.detected=[],this.llama={},this.sandbox=null,this.gpu=null,this.pluginList=[],this.pluginErrors=[],this.system=null,this.modelProfiles=null,this.selectedProfile="",this.opencodeModels=[],this.opencodeAuth=[],this.opencodeTotal=0,this.opencodeError="",this.opencodeLoading=!0,this.apiModels=[],this.ggufModels=[],this.installOptions=null,this.installer={},this.llamaVariant="",this.llamaInstallOptionsError="",this.workspaceImport={},this.workspaceRepoUrl="",this.workspaceRepoBranch="",this.backups=null,this.backupsError="",this.backupsOpen=Jt("hr-backups-open","0")==="1",this.collapsedBackupRuns={},this.backupChecks={},this.engineCollapsed=Jt("hr-engine-open","1")!=="1",this.pluginsCollapsed=Jt("hr-plugins-open","1")!=="1",this.openPluginPanels={},this.pluginDrafts={},this.pluginProbeLines={},this.pending={},this.modal=null,this.activeSection="settings-engine",this.initialSection="settings-engine",this.runnerId="default",this.runnerOptions=[],this.runnerIsDefault=!0,this.diagnostics=null,this.diagnosticsLoading=!1,this.diagnosticsError="",this.pollInFlight=!1,this.seenInstallBinary="",this.seenInstallError="",this.installerInitialized=!1,this.prevWorkspaceState="",this._confirmRestoreBackup=async()=>{const e=this.modal;if(!(!e||e.kind!=="backup-restore"||e.pending||!e.confirmChecked)){this.modal={...e,pending:!0};try{const t=await h.restoreBackup(e.run,e.snapshotName);this.backups=t.backups,this.backupChecks={},this.collapsedBackupRuns={},this.modal&&this.modal.kind==="backup-restore"&&(this.modal=null),x(`Restored ${e.snapshotName}.`,"success")}catch(t){this.modal&&this.modal.kind==="backup-restore"&&(this.modal={...e,pending:!1}),x(t?.message||"Could not restore backup.","error")}}},this._onProfileChange=e=>{const t=e.target.value;this.selectedProfile=t;const s=this.modelProfiles?.profiles?.[t];s&&this._applyModelProfile(s)},this._reloadProfiles=async()=>{await this._loadModelProfiles()},this._openProfileSaveModal=()=>{this._openModal({kind:"profile-name",nameValue:"",pending:!1})},this._confirmProfileName=async()=>{const e=this.modal;if(!e||e.kind!=="profile-name"||e.pending)return;const t=e.nameValue||"";if(!t){this._closeModal();return}this.modal={...e,pending:!0};try{const s=await h.saveModelProfile(t,this._profilePayload());this._applyModelProfiles(s),this.modal&&this.modal.kind==="profile-name"&&(this.modal=null),x("Profile saved successfully.","success")}catch(s){this.modal&&this.modal.kind==="profile-name"&&(this.modal={...e,pending:!1}),x("Failed to save profile: "+(s?.message||"Unknown error"),"error")}},this._updateProfile=async()=>{if(!this.selectedProfile){x("Please select a profile to update.","info");return}this._setBusy("profileUpdate",!0);try{const e=await h.saveModelProfile(this.selectedProfile,this._profilePayload());this._applyModelProfiles(e),x("Profile updated successfully.","success")}catch(e){x("Failed to update profile: "+(e?.message||"Unknown error"),"error")}finally{this._setBusy("profileUpdate",!1)}},this._deleteProfile=()=>{if(!this.selectedProfile){x("Please select a profile to delete.","info");return}const e=this.selectedProfile;this._openConfirm({title:"Delete model profile?",text:`Are you sure you want to delete the profile "${e}"?`,confirm:"Delete profile",danger:!0,onConfirm:async()=>{try{const t=await h.deleteModelProfile(e);this._applyModelProfiles(t),x("Profile deleted successfully.","success")}catch(t){throw new Error("Failed to delete profile: "+(t?.message||"Unknown error"))}}})},this._discardSettings=()=>{this._discardSilent(),x("Changes discarded.","info")},this._onFormEvent=e=>{const t=e.target;if(!t)return;const s=t.name;if(!s||s==="opencode_auto")return;let a;t instanceof HTMLInputElement&&t.type==="checkbox"?a=t.checked?"1":"0":a=t.value,this._setValue(s,a)},this._onSubmit=e=>{e.preventDefault(),this._saveSettings()},this._onAutoApproveChange=e=>{const t=e.target;if(!t.checked){this._setValue("opencode_auto","0");return}t.checked=!1,this._openConfirm({title:"Enable auto-approve?",text:"With --auto, the agent can modify files and run tools without asking for confirmation. Only enable this for handoffs you trust.",confirm:"Enable auto-approve",danger:!0,onConfirm:()=>{this._setValue("opencode_auto","1")}})},this._dirtyDialogDiscard=e=>{this._discardSilent(),e.kind==="dirty-leave"?this._finishDirtyLeave(!0):(this.modal=null,this._runDirtyActionAfter(e))},this._dirtyDialogSave=async e=>{if(e.pending)return;const t=e.kind,s={...e,pending:!0};this.modal=s;const a=await this._saveSettings({silent:!0}),n=this.modal;if(!a){n&&n.kind===t&&(this.modal={...s,pending:!1});return}t==="dirty-leave"?n&&n.kind==="dirty-leave"&&this._finishDirtyLeave(!0):n&&n.kind==="dirty-action"&&(this.modal=null,this._runDirtyActionAfter(n))},this._closeModal=()=>{const e=this.modal;if(e&&e.kind==="dirty-leave"){this._finishDirtyLeave(!1);return}this.modal=null},this._confirmModalAction=async()=>{const e=this.modal;if(!e||e.kind!=="confirm"||e.pending)return;const t={...e,pending:!0};this.modal=t;try{await e.onConfirm(),this.modal===t&&(this.modal=null)}catch(s){this.modal===t&&(this.modal={...t,pending:!1}),x(s?.message||"Action failed.","error")}},this._onWindowKey=e=>{if(this.modal){if(e.key==="Escape"){e.preventDefault(),this._closeModal();return}if(e.key==="Tab"){const t=this.renderRoot,s=t.querySelector(".modal");if(!s)return;const a=Array.from(s.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(l=>l.offsetParent!==null);if(!a.length){e.preventDefault();return}const n=a[0],r=a[a.length-1],i=t.activeElement;e.shiftKey&&i===n?(e.preventDefault(),r.focus()):!e.shiftKey&&i===r&&(e.preventDefault(),n.focus())}return}(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="s"&&(e.preventDefault(),this._saveSettings())},this._onBeforeUnload=e=>{this._isDirty()&&(e.preventDefault(),e.returnValue="")}}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._onWindowKey),window.addEventListener("beforeunload",this._onBeforeUnload)}disconnectedCallback(){if(super.disconnectedCallback(),window.removeEventListener("keydown",this._onWindowKey),window.removeEventListener("beforeunload",this._onBeforeUnload),this.pollTimer&&(window.clearInterval(this.pollTimer),this.pollTimer=void 0),this.dirtyLeaveResolver){const e=this.dirtyLeaveResolver;this.dirtyLeaveResolver=void 0,e(!1)}}async firstUpdated(){this.initialSection&&(this.activeSection=this.initialSection),await ce(),this.runnerOptions=D.get().runners,this.runnerId=D.get().activeRunnerId||"default";const e=this.runnerOptions.find(t=>t.id===this.runnerId);this.runnerIsDefault=!e||e.is_default,await this._loadAll(),this.activeSection==="settings-diagnostics"&&this._loadDiagnostics()}async _onRunnerChange(e){const t=e.target,s=t.value||"default";if(s===this.runnerId)return;if(this._isDirty()&&!window.confirm("Discard unsaved settings changes and switch runner configuration?")){t.value=this.runnerId;return}ga(s),this.runnerId=s;const a=this.runnerOptions.find(n=>n.id===s);this.runnerIsDefault=!a||a.is_default,await this._loadAll()}_busy(e){return!!this.pending[e]}_setBusy(e,t){!!this.pending[e]!==t&&(this.pending={...this.pending,[e]:t})}_val(e){return this.values[e]??""}_checked(e){return this._val(e)==="1"}_formSchema(){return this.schema.filter(e=>e.key!=="llama_variant"&&e.key!=="llama_tag")}_booleanKeys(){return new Set(this.schema.filter(e=>e.type==="boolean").map(e=>e.key))}_buildValues(e){const t={},s=this._booleanKeys(),a=e||{};for(const n of this._formSchema()){const r=a[n.key];s.has(n.key)?t[n.key]=r?"1":"0":t[n.key]=r==null?"":String(r)}return t.engine=String(a.engine||t.engine||"opencode"),t.api_key="",t}_buildPayload(){const e={},t=this._booleanKeys();for(const s of this._formSchema()){const a=s.key,n=this._val(a);t.has(a)?e[a]=n==="1":s.type==="integer"||s.type==="float"||s.type==="number"?e[a]=n===""?0:Number(n):e[a]=n}return e.engine=this._val("engine")||"opencode",e}_isDirty(){const e=this.savedValues||{},t=this.values||{},s=new Set([...Object.keys(e),...Object.keys(t)]);for(const a of s)if((e[a]??"")!==(t[a]??""))return!0;return!1}_notifyPerfEnabled(){this.dispatchEvent(new CustomEvent("perf-enabled-changed",{detail:!!this.meta?.perf_enabled,bubbles:!0,composed:!0}))}_setValue(e,t){this.values[e]!==t&&(this.values={...this.values,[e]:t})}_pluginById(e){return(this.pluginList||[]).find(t=>t.id===e)}_hintDot(e){const t=this.schema.find(a=>a.key===e),s=t?.hint;return s?o`<button
      type="button"
      class="info-dot"
      data-hint=${s}
      aria-label=${"About "+(t?.label||e)}
      title=${s}
    >i</button>`:c}_renderField(e,t,s={}){const a=!!s.hidden||!!s.planOnly&&!this._checked("plan_then_code"),n=o`<span>${t}${s.optional?o` <em>${s.optional}</em>`:c}${this._hintDot(e)}</span>`;let r;return s.textarea?r=o`<textarea
        name=${e}
        rows=${s.rows??3}
        .value=${s.valueOverride??this._val(e)}
        spellcheck=${de(s.spellcheck===void 0?void 0:s.spellcheck?"true":"false")}
        ?disabled=${!!s.disabled}
      ></textarea>`:r=o`<input
        name=${e}
        type=${s.type??"text"}
        .value=${s.valueOverride??this._val(e)}
        placeholder=${de(s.placeholder)}
        list=${de(s.list)}
        min=${de(s.min)}
        max=${de(s.max)}
        step=${de(s.step)}
        autocomplete=${de(s.autocomplete)}
        spellcheck=${de(s.spellcheck===void 0?void 0:s.spellcheck?"true":"false")}
        ?disabled=${!!s.disabled}
      >`,o`
      <label class="field" ?hidden=${a}>
        ${n}
        ${r}
        ${s.fieldHint?o`<small class="field-hint">${s.fieldHint}</small>`:c}
      </label>
    `}_renderSelect(e,t,s,a={}){const n=!!a.hidden||!!a.planOnly&&!this._checked("plan_then_code");return o`
      <label class="field" ?hidden=${n}>
        <span>${t}${a.optional?o` <em>${a.optional}</em>`:c}${this._hintDot(e)}</span>
        <select name=${e} ?disabled=${!!a.disabled}>
          ${s.map(r=>o`<option value=${r.value} .selected=${this._val(e)===r.value}>${r.label}</option>`)}
        </select>
        ${a.fieldHint?o`<small class="field-hint">${a.fieldHint}</small>`:c}
      </label>
    `}_renderSwitch(e,t,s,a={}){const n=!!a.hidden||!!a.planOnly&&!this._checked("plan_then_code"),r="switch-row"+(a.compact?" compact":"")+(a.track?" switch-row-compact":""),i=typeof t=="string"?t:e;return o`
      <div class=${r} ?hidden=${n}>
        <div>
          <strong>${t}${this._hintDot(e)}</strong>
          <p class="muted">${s}</p>
        </div>
        <label class="switch">
          <input
            type="checkbox"
            name=${e}
            .checked=${this._checked(e)}
            aria-label=${i}
            @change=${a.autoConfirm?this._onAutoApproveChange:void 0}
          >
          <span></span>
        </label>
      </div>
    `}async _loadAll(){this.loadError="";const e=await Promise.allSettled([h.getSettings(this.runnerId),h.getPlugins(),h.getSystem(),h.getModelProfiles()]),[t,s,a,n]=e;if(t.status==="fulfilled"){const r=t.value;this.schema=r.schema||[],this.meta=r.settings||{},r.runner&&(this.runnerIsDefault=!!r.runner.is_default),this.detected=r.detected||[],this.llama=r.llama||{},this.sandbox=r.sandbox||this.sandbox;const i=this._buildValues(this.meta);this.values=i,this.savedValues={...i},this._notifyPerfEnabled()}else this.loadError=t.reason?.message||"Could not load settings.";if(s.status==="fulfilled"&&(this.pluginList=s.value.plugins||[],this.pluginErrors=s.value.errors||[]),a.status==="fulfilled"&&this._applySystem(a.value),n.status==="fulfilled"&&this._applyModelProfiles(n.value),this.loaded=!0,this.loadError){x(this.loadError,"error");return}await Promise.allSettled([this._loadInstallerStatus(!0),this._loadWorkspaceImport(),this._loadBackups()]),this._startPolling(),await this.updateComplete,this._loadOpenCodeModels(!1),this._loadGgufModels(!1),this._loadLlamaInstallOptions(!1)}_applySystem(e){this.system=e,e?.sandbox&&(this.sandbox=e.sandbox),e?.gpu&&(this.gpu=e.gpu)}async _loadSystem(){try{const e=await h.getSystem();return this._applySystem(e),this._loadBackups(),!0}catch{return!1}}_applyModelProfiles(e){this.modelProfiles=e;const t=e.profiles||{},s=this.selectedProfile;s&&t[s]||(e.active&&t[e.active]?this.selectedProfile=e.active:this.selectedProfile="")}async _loadModelProfiles(){try{const e=await h.getModelProfiles();this._applyModelProfiles(e)}catch{}}_startPolling(){this.pollTimer||(this.pollTimer=window.setInterval(()=>this._poll(),1500))}async _poll(){if(!this.pollInFlight){this.pollInFlight=!0;try{const e=await Promise.allSettled([h.getLlamaStatus(),h.getLlamaInstallStatus(),h.getWorkspaceImport()]),[t,s,a]=e;if(t.status==="fulfilled"){const n=t.value||{};JSON.stringify(n)!==JSON.stringify(this.llama)&&(this.llama=n)}s.status==="fulfilled"&&this._handleInstallerPoll(s.value),a.status==="fulfilled"&&this._handleWorkspaceStatus(a.value)}finally{this.pollInFlight=!1}}}async _loadOpenCodeModels(e=!1){this.opencodeModels.length||(this.opencodeLoading=!0);try{const t=await h.getOpenCodeModels(e);if(t?.error)throw new Error(t.error);return this.opencodeModels=t.models||[],this.opencodeAuth=t.auth||[],this.opencodeTotal=Number(t.total)||0,this.opencodeError="",this.opencodeLoading=!1,!0}catch(t){return this.opencodeModels=[],this.opencodeAuth=[],this.opencodeTotal=0,this.opencodeError=t?.message||"Could not load OpenCode models.",this.opencodeLoading=!1,!1}}async _refreshOpenCode(){this._setBusy("opencodeRefresh",!0);const e=await this._loadOpenCodeModels(!0);this._setBusy("opencodeRefresh",!1),e?x("Models refreshed.","success"):x("Could not refresh OpenCode models.","error")}async _loadGgufModels(e=!1){try{const t=await h.getGgufModels();return this.ggufModels=t.models||[],!0}catch(t){return e&&x(t?.message||"Could not scan for models.","error"),!1}}async _refreshGguf(){this._setBusy("ggufRefresh",!0);const e=await this._loadGgufModels(!0);if(this._setBusy("ggufRefresh",!1),e){const t=this.ggufModels.length;x(`${t} model file${t===1?"":"s"} found.`,"success")}else x("Could not scan for models.","error")}async _loadApiModels(){const e=this._val("api_base_url").trim(),t=this._val("api_key");if(!e){x("Set the Local API base URL first.","info");return}this._setBusy("apiRefresh",!0);try{const s=await h.getLocalApiModels(e,t);this.apiModels=s.models||[],this.apiModels.length&&!this._val("api_model").trim()&&this._setValue("api_model",this.apiModels[0].id);const a=this.apiModels.length;x(`${a} model${a===1?"":"s"} loaded.`,"success")}catch(s){this.apiModels=[],x(s?.message||"Could not load Local API models.","error")}finally{this._setBusy("apiRefresh",!1)}}_variantLabel(e){const s=(this.installOptions?.variants||[]).find(n=>n.id===e);return s?s.label:{cpu:"CPU",vulkan:"Vulkan",rocm:"ROCm",metal:"Metal",cuda12:"CUDA 12.x",cuda13:"CUDA 13.x","cuda12-bundled":"CUDA 12.x + runtime","cuda13-bundled":"CUDA 13.x + runtime"}[e]||e||""}_platformText(){const e=this.installOptions?.gpu||this.gpu||this.system?.gpu||{},t=[];return e.platform&&t.push(`${e.platform.os||""} ${e.platform.arch||""}`.trim()),e.name&&t.push(String(e.name).split(`
`)[0]),e.vram_mb&&t.push(`${Math.round(Number(e.vram_mb)/1024)} GB VRAM`),e.vulkan&&t.push("Vulkan"),e.rocm&&t.push("ROCm"),t.filter(Boolean).join(" · ")}_formatSpeed(e){const t=Number(e)||0;return t?" · "+R(t)+"/s":""}async _loadLlamaInstallOptions(e=!1){try{const t=await h.getLlamaInstallOptions(e);this.installOptions=t,this.llamaInstallOptionsError="",t?.gpu&&(this.gpu=t.gpu)}catch(t){this.llamaInstallOptionsError=t?.message||"Could not load llama.cpp install options."}}async _loadInstallerStatus(e=!1){try{const s=await h.getLlamaInstallStatus()||{};if(e){this.installer=s,this.installerInitialized=!0;return}this._handleInstallerPoll(s)}catch{e&&(this.installerInitialized=!0)}}_handleInstallerPoll(e){const t=e||{},s=this.installer?.state||"";if(JSON.stringify(t)!==JSON.stringify(this.installer)&&(this.installer=t),!this.installerInitialized){this.installerInitialized=!0;return}t.state==="done"&&s!=="done"&&this._applyInstalledBinary(t),t.state==="error"&&s!=="error"&&t.message&&this.seenInstallError!==t.message&&(this.seenInstallError=t.message,x(t.message,"error"))}_applyInstalledBinary(e){if(!e||e.state!=="done"||!e.binary||this.seenInstallBinary===e.binary)return;this.seenInstallBinary=e.binary;const t=e.variant==="cpu"?"0":"99";this.values={...this.values,llama_binary:e.binary,llama_gpu_layers:t},this.savedValues={...this.savedValues,llama_binary:e.binary,llama_gpu_layers:t},this.meta={...this.meta,llama_binary:e.binary,llama_gpu_layers:t,llama_variant:e.variant||"",llama_tag:e.tag||""},this._loadGgufModels(!1),x("llama.cpp installed and selected.","success")}_effectiveVariant(){const e=this.installOptions?.variants||[];return this.llamaVariant&&e.some(s=>s.id===this.llamaVariant)?this.llamaVariant:e.find(s=>s.recommended)?.id||e[0]?.id||""}async _installLlama(){const e=this._effectiveVariant();if(!e){x("Choose a llama.cpp variant first.","info");return}this._setBusy("llamaInstall",!0);try{const t=await h.startLlamaInstall(e);this.seenInstallBinary="",this.seenInstallError="",this.installer=t||{},x("Downloading llama.cpp…","info")}catch(t){x(t?.message||"Could not start the llama.cpp install.","error")}finally{this._setBusy("llamaInstall",!1)}}async _cancelLlamaInstall(){try{const e=await h.cancelLlamaInstall();this.installer=e||{},x("Cancelling install…","info")}catch(e){x(e?.message||"Could not cancel the install.","error")}}async _startLlama(){this._setBusy("llamaStart",!0);try{if(this._isDirty()&&!await this._saveSettings({silent:!0}))return;const e=this._val("model_path");await h.llamaStart(e),x("Loading the local model…","info")}catch(e){x(e?.message||"Could not start the local model.","error")}finally{this._setBusy("llamaStart",!1)}}async _stopLlama(){this._setBusy("llamaStop",!0);try{await h.llamaStop(),x("Stopping the local model…","info")}catch(e){x(e?.message||"Could not stop the local model.","error")}finally{this._setBusy("llamaStop",!1)}}async _previewLlamaCommand(){this._setBusy("llamaPreview",!0);try{const e=await h.previewLlamaCommand({llama_binary:this._val("llama_binary"),model_path:this._val("model_path"),llama_port:this._val("llama_port"),llama_ctx:this._val("llama_ctx"),llama_gpu_layers:this._val("llama_gpu_layers"),llama_threads:this._val("llama_threads"),llama_extra_args:this._val("llama_extra_args"),llama_flash_attn:this._val("llama_flash_attn"),llama_kv_type_k:this._val("llama_kv_type_k"),llama_kv_type_v:this._val("llama_kv_type_v"),llama_batch_size:this._val("llama_batch_size"),llama_ubatch_size:this._val("llama_ubatch_size"),llama_parallel:this._val("llama_parallel"),llama_jinja:this._val("llama_jinja"),llama_mmap:this._val("llama_mmap"),llama_mlock:this._val("llama_mlock"),llama_split_mode:this._val("llama_split_mode"),llama_tensor_split:this._val("llama_tensor_split"),llama_main_gpu:this._val("llama_main_gpu"),llama_cache_reuse:this._val("llama_cache_reuse")});this._openModal({kind:"llama-preview",command:String(e.command||""),missingBinary:!!e.missing?.binary,missingModel:!!e.missing?.model,skipped:Array.isArray(e.skipped)?e.skipped.map(String):[]})}catch(e){x(e?.message||"Could not build the command preview.","error")}finally{this._setBusy("llamaPreview",!1)}}async _loadWorkspaceImport(){try{const e=await h.getWorkspaceImport();this._handleWorkspaceStatus(e)}catch{}}_handleWorkspaceStatus(e){const t=e||{},s=this.prevWorkspaceState;this.prevWorkspaceState=t.state||"",JSON.stringify(t)!==JSON.stringify(this.workspaceImport)&&(this.workspaceImport=t),t.state==="done"&&s!=="done"&&this._mirrorWorkspaceDone(t)}_mirrorWorkspaceDone(e){if(e.state!=="done"||!e.workdir)return;const t={...this.values};let s=!1;t.workdir!==e.workdir&&(t.workdir=e.workdir,s=!0),e.workspace_root&&t.workspace_root!==e.workspace_root&&(t.workspace_root=e.workspace_root,s=!0),s&&(this.values=t);const a={...this.savedValues,workdir:String(e.workdir)};e.workspace_root&&(a.workspace_root=String(e.workspace_root)),this.savedValues=a,this.meta={...this.meta,workdir:e.workdir,...e.workspace_root?{workspace_root:e.workspace_root}:{}}}async _startWorkspaceImport(){const e=this.workspaceRepoUrl.trim();if(!e){x("Enter a repository URL first.","info");return}this._setBusy("workspaceImport",!0);try{const t=await h.startWorkspaceImport(e,this.workspaceRepoBranch.trim());this.workspaceImport=t||{},this.prevWorkspaceState=t?.state||""}catch(t){x(t?.message||"Could not start the repository import.","error")}finally{this._setBusy("workspaceImport",!1)}}async _cancelWorkspaceImport(){try{const e=await h.cancelWorkspaceImport();this.workspaceImport={...this.workspaceImport,...e||{}},this.prevWorkspaceState=e?.state||this.prevWorkspaceState}catch(e){x(e?.message||"Could not cancel the import.","error")}}_restoreWorkspaceBackup(e){this._openConfirm({title:"Restore workspace backup?",text:"Restore this backup over its workspace folder? The current contents are backed up first.",confirm:"Restore",onConfirm:async()=>{const t=await h.restoreWorkspaceImportBackup(e);this.workspaceImport=t||{},this.prevWorkspaceState=t?.state||""}})}async _deleteWorkspaceBackup(e){try{const t=await h.deleteWorkspaceImportBackup(e);this.workspaceImport={...this.workspaceImport,backups:t.backups||[]}}catch(t){x(t?.message||"Could not delete the backup.","error")}}async _loadBackups(){try{const e=await h.getBackups();return this.backups=e,this.backupsError="",this.backupChecks={},this.collapsedBackupRuns={},!0}catch(e){return this.backupsError=e?.message||"Unknown error",!1}}async _refreshBackupList(){this._setBusy("backupsRefresh",!0);const e=await this._loadBackups();this._setBusy("backupsRefresh",!1),e?x("Backups refreshed.","success"):x("Could not load backups.","error")}async _pruneBackups(){this._setBusy("backupPrune",!0);try{const e=await h.pruneBackups();this.backups=e.backups,this.backupChecks={},this.collapsedBackupRuns={};const t=e.prune&&e.prune.deleted&&e.prune.deleted.length||0;x(t?`Deleted ${t} old snapshot${t===1?"":"s"}.`:"No snapshots needed pruning.","success")}catch(e){x(e?.message||"Could not prune backups.","error")}finally{this._setBusy("backupPrune",!1)}}_backupFormatLabel(e){return e.format==="zip"?".zip":e.format==="tar.gz"?"legacy .tar.gz":"folder"}_setBackupCheck(e,t){this.backupChecks={...this.backupChecks,[e]:t}}_toggleBackupRun(e){this.collapsedBackupRuns={...this.collapsedBackupRuns,[e]:!this.collapsedBackupRuns[e]}}async _deleteBackupSelection(e,t){const s=await h.deleteBackups(e,t??void 0);this.backups=s.backups,this.backupChecks={},this.collapsedBackupRuns={}}_confirmDeleteBackupRun(e){this._openConfirm({title:"Delete this backup run?",text:`This removes every snapshot in ${e}. Handoff files and the working directory are untouched.`,confirm:"Delete run",danger:!0,onConfirm:async()=>{await this._deleteBackupSelection(e,null),x("Backup run deleted.","success")}})}_confirmDeleteBackupSnapshots(e,t){t.length&&this._openConfirm({title:"Delete selected snapshots?",text:`This removes ${t.length} snapshot${t.length===1?"":"s"} from ${e}.`,confirm:"Delete snapshots",danger:!0,onConfirm:async()=>{await this._deleteBackupSelection(e,t),x("Selected snapshots deleted.","success")}})}_findBackupSnapshot(e,t){const a=(this.backups&&this.backups.runs||[]).find(r=>r.name===e);return a&&(a.snapshots||[]).find(r=>r.name===t)||null}_openBackupRestoreModal(e,t){const s=this._findBackupSnapshot(e,t);s&&this._openModal({kind:"backup-restore",run:e,snapshotName:s.name,workdir:String(this.meta?.workdir||""),confirmChecked:!1,pending:!1})}_renderStatusLine(e){return o`<p class="hint plugin-status">${e}</p>`}_serviceStatusLine(e){if(!e)return c;const t=[e.running?"Running":"Stopped"];if(e.sent&&t.push(e.sent+" sent"),e.failed&&t.push(e.failed+" failed"),e.dropped&&t.push(e.dropped+" dropped"),e.last_alert){const s=e.last_alert;t.push("last: "+s.rule+" → "+s.provider+(s.ok?"":" (failed)")+" · "+Re(s.at))}return e.stopped_runs&&t.push(e.stopped_runs+" run"+(e.stopped_runs===1?"":"s")+" stopped"),e.retries&&t.push(e.retries+" retr"+(e.retries===1?"y":"ies")),e.last_error&&t.push("error: "+e.last_error),this._renderStatusLine(t.join(" · "))}_commandReviewStatusLine(e){if(!e)return c;const t=[e.running?"Running":"Stopped"];if(e.reviewed&&t.push(e.reviewed+" reviewed"),e.auto_allowed&&t.push(e.auto_allowed+" auto-allowed"),e.auto_denied&&t.push(e.auto_denied+" auto-denied"),e.escalated&&t.push(e.escalated+" escalated"),t.push("model: "+(e.model||"unknown")+(e.model_name?" · "+e.model_name:"")),e.last_verdict){const s=e.last_verdict;t.push("last: "+s.decision+" ("+s.risk+" risk, "+(s.source==="model"?"local model":"judge")+") · "+Re(s.at))}if(e.last_triage){const s=e.last_triage;t.push("triage: "+s.severity+" "+s.category+(s.real?"":" (expected)"))}return e.last_error&&t.push("error: "+e.last_error),this._renderStatusLine(t.join(" · "))}_toolSourceStatusLine(e){if(!e)return c;const t=[e.configured?"Configured":"Not configured"];return e.transport&&t.push(e.transport),this._renderStatusLine(t.join(" · "))}_probeStatusLine(e){if(!e)return c;if(e.ok){const t=(e.tools||[]).slice(0,5).join(", "),s=Number(e.tool_count)||0;return this._renderStatusLine("Last test: reachable · "+s+" tool"+(s===1?"":"s")+(t?" ("+t+(s>5?", …":"")+")":""))}return o`<p class="plugin-error">${I("alert")}<span>${"Last test failed: "+(e.error||"unreachable")}</span></p>`}_initPluginDraft(e){const t=e.config||{},s={};for(const a of e.config_schema||[]){const n=a.key,r=t[n];a.type==="switch"?s[n]=["1","true","on","yes"].includes(String(r??"").toLowerCase()):a.type==="secret"||a.type==="secret_textarea"?s[n]="":s[n]=r==null?"":String(r)}this.pluginDrafts={...this.pluginDrafts,[e.id]:s}}_setPluginDraft(e,t,s){const a=this.pluginDrafts[e];a&&(this.pluginDrafts={...this.pluginDrafts,[e]:{...a,[t]:s}})}_collectPluginPayload(e){const t=this.pluginDrafts[e.id]||{},s={};for(const a of e.config_schema||[]){const n=a.key,r=t[n];s[n]=a.type==="switch"?!!r:r==null?"":String(r)}return s}_expandPluginConfig(e,t={}){const s=this._pluginById(e);if(!s||!(!s.builtin&&!!s.config_schema&&s.config_schema.length>0&&s.id!=="opencode"))return;this._initPluginDraft(s),this.openPluginPanels={...this.openPluginPanels,[e]:!0};const n={...this.pluginProbeLines};delete n[e],this.pluginProbeLines=n,t.focus!==!1&&this.updateComplete.then(()=>{const i=this.renderRoot.querySelector(`[data-plugin-row="${e}"]`);if(!i)return;const l=i.querySelector("[data-plugin-field]");l&&l.focus(),i.scrollIntoView({behavior:"smooth",block:"nearest"})})}_collapsePluginConfig(e){const t={...this.openPluginPanels};delete t[e],this.openPluginPanels=t;const s={...this.pluginDrafts};delete s[e],this.pluginDrafts=s;const a={...this.pluginProbeLines};delete a[e],this.pluginProbeLines=a}_togglePluginPanel(e){this.openPluginPanels[e]?this._collapsePluginConfig(e):this._expandPluginConfig(e)}_resetPluginPanels(e){if(this.pluginProbeLines={},e){this.openPluginPanels={[e]:!0};const t={},s=this._pluginById(e);if(s){const a=s.config||{},n={};for(const r of s.config_schema||[]){const i=r.key,l=a[i];r.type==="switch"?n[i]=["1","true","on","yes"].includes(String(l??"").toLowerCase()):r.type==="secret"||r.type==="secret_textarea"?n[i]="":n[i]=l==null?"":String(l)}t[e]=n}this.pluginDrafts=t}else this.openPluginPanels={},this.pluginDrafts={}}async _reloadPlugins(){this._setBusy("pluginsReload",!0);try{const e=await h.reloadPlugins();this.pluginList=e.plugins||[],this.pluginErrors=e.errors||[],this._resetPluginPanels(),x("Plugins reloaded.","success")}catch(e){x(e?.message||"Could not reload plugins.","error")}finally{this._setBusy("pluginsReload",!1)}}async _togglePlugin(e,t,s){try{const a=await h.enablePlugin(e,t);if(this.pluginList=a.plugins||this.pluginList,this.pluginErrors=a.errors||this.pluginErrors,a.settings){this.meta=a.settings;const n=this.meta.plan_then_code?"1":"0";(this.values.plan_then_code!==n||this.savedValues.plan_then_code!==n)&&(this.values={...this.values,plan_then_code:n},this.savedValues={...this.savedValues,plan_then_code:n})}this._resetPluginPanels(),x(`${t?"Enabled ":"Disabled "}${e}.`,"success")}catch(a){s&&(s.checked=!t),x(a?.message||"Could not update the plugin.","error"),this.requestUpdate()}}_copyPluginsFolder(){const e=(this.system?.paths?.base||"")+"/plugins";navigator.clipboard.writeText(e).then(()=>x("Plugins folder path copied.","success"),()=>x("Could not copy the plugins folder path.","error"))}_gotoPlugin(e){const t=this.renderRoot.querySelector(`[data-plugin-row="${e}"]`);t&&t.scrollIntoView({behavior:"smooth",block:"center"})}_opencodePluginSettings(){this._jumpTo("settings-engine")}_browseModels(){this.dispatchEvent(new CustomEvent("navigate-tab",{detail:"models",bubbles:!0,composed:!0}))}_configurePluginFromEngine(e){const t=()=>{this.activeSection="settings-plugins",this._expandPluginConfig(e)};this._isDirty()?this._openDirtyActionDialog("settings",t):t()}async _runPluginAction(e,t){const s=`plugin:${e}:action:${t}`;this._setBusy(s,!0);try{const n=(await h.runPluginAction(e,t)).result||{};if(n.ok)x(n.message||(n.results?"Test notification sent.":"Action completed."),"success");else{const r=(n.results||[]).filter(i=>!i.ok).map(i=>`${i.provider}: ${i.error}`).join(" · ");x("Some notifications failed. "+(r||"Unknown error"),"error")}}catch(a){x(a?.message||"Plugin action failed.","error")}finally{this._setBusy(s,!1)}}async _testPlugin(e){const t=this._pluginById(e);if(!t)return;const s=this._collectPluginPayload(t),a=`plugin:${e}:test`;this._setBusy(a,!0);try{const n=await h.testPlugin(e,s);this.pluginList=n.plugins||this.pluginList,this._resetPluginPanels(e);const r=n.probe;if(r){const i=Number(r.tool_count)||0,l=r.tools||[],d=r.ok?`Reachable · ${i} tool${i===1?"":"s"}${l.length?": "+l.slice(0,8).join(", "):""}.`:`${r.error||"Unreachable."}${r.hint?" "+r.hint:""}`;this.pluginProbeLines={[e]:{ok:!!r.ok,text:d}}}x(r&&r.ok?"Server reachable.":"Server unreachable.",r&&r.ok?"success":"error")}catch(n){x(n?.message||"Could not test the plugin.","error")}finally{this._setBusy(a,!1)}}async _savePluginConfig(e){const t=this._pluginById(e);if(!t)return;const s=this._collectPluginPayload(t),a=`plugin:${e}:save`;this._setBusy(a,!0);try{const n=await h.savePluginConfig(e,s);if(this.pluginList=n.plugins||this.pluginList,this.pluginErrors=n.errors||this.pluginErrors,n.settings){this.meta=n.settings;const r=this._buildValues(this.meta);this.values=r,this.savedValues={...r},this._loadModelProfiles()}this._resetPluginPanels(e),x("Plugin settings saved.","success")}catch(n){x(n?.message||"Could not save plugin settings.","error")}finally{this._setBusy(a,!1)}}async _previewCliCommand(){const e=this._val("command_template")||"";let t=null;try{t=((await h.getState()).files||[])[0]||null}catch{t=null}if(!t){x("Add a handoff first so the command can be previewed.","info");return}if(!e.trim()){x("Set a command template first.","info");return}const s=String(this.meta?.handoff_dir||"").replace(/\/$/,""),n={file:s+"/"+t.filename,filename:t.filename,content:"<handoff contents>",dir:s,workdir:String(this.meta?.workdir||""),model:this._val("cli_model")},r=e.replace(/\{(file|filename|content|dir|workdir|model)\}/g,(i,l)=>l==="content"?"'<handoff contents>'":mn(n[l]));this._openModal({kind:"cli-preview",command:r})}_profileHint(){const e=this.modelProfiles;if(!e)return"Profiles fill the engine and model fields. They live in data/model-profiles.json, which git ignores.";const t=e.errors||[];return t.length?`Profile file: ${t[0]}`:e.active&&e.profiles&&e.profiles[e.active]?`Active profile "${e.active}" applies at startup. File: ${e.path||""}`:"Profiles fill the engine and model fields. They live in data/model-profiles.json, which git ignores."}_applyModelProfile(e){const t={...this.values},s={...e.settings||{}};e.engine&&(s.engine=e.engine);const a=this._booleanKeys(),n=new Set(this._formSchema().map(r=>r.key));for(const[r,i]of Object.entries(s))n.has(r)&&(a.has(r)?t[r]=String(i)==="1"||i===!0?"1":"0":t[r]=i==null?"":String(i));this.values=t}_profilePayload(){const e={};for(const t of this._formSchema())e[t.key]=this._val(t.key);return{engine:this._val("engine")||"",settings:e}}async _saveSettings(e={}){if(!this.loaded||this.loadError||this._busy("save"))return!1;const t=Date.now();this._setBusy("save",!0);try{const s=this._buildPayload(),a=await h.saveSettings(s,this.runnerId),n=a.settings||{};this.meta=n;const r=this._buildValues(this.meta);return this.values=r,this.savedValues={...r},a.detected&&(this.detected=a.detected),a.llama&&(this.llama=a.llama),a.sandbox&&(this.sandbox=a.sandbox),this._notifyPerfEnabled(),ca(!!n.diagnostics_enabled),this._loadModelProfiles(),e.silent||x("Settings saved.","success"),(this.activeSection==="settings-diagnostics"||"diagnostics_enabled"in s)&&this._loadDiagnostics(),this._loadOpenCodeModels(!1),this._loadSystem(),S("save_settings",{ok:!0,duration_ms:Date.now()-t}),!0}catch(s){return S("save_settings",{ok:!1,duration_ms:Date.now()-t,error:s}),x(s?.message||"Could not save settings.","error"),!1}finally{this._setBusy("save",!1)}}_discardSilent(){const e=this._buildValues(this.meta);this.values=e,this.savedValues={...e}}async confirmLeave(){return this._isDirty()?this.modal?!1:new Promise(e=>{this.dirtyLeaveResolver=e,this._openModal({kind:"dirty-leave",pending:!1})}):!0}_openDirtyActionDialog(e,t){this._openModal({kind:"dirty-action",nextTab:e,after:t,pending:!1})}_runDirtyActionAfter(e){e.nextTab&&e.nextTab!=="settings"&&this.dispatchEvent(new CustomEvent("navigate-tab",{detail:e.nextTab,bubbles:!0,composed:!0})),e.after&&e.after()}_finishDirtyLeave(e){this.modal=null;const t=this.dirtyLeaveResolver;this.dirtyLeaveResolver=void 0,t?.(e)}_openModal(e){this.modal=e,this.updateComplete.then(()=>{const t=this.renderRoot,s=e.kind==="profile-name"?"[data-modal-input]":e.kind==="cli-preview"||e.kind==="llama-preview"?".modal-close":"[data-focus-cancel]",a=t.querySelector(s)||t.querySelector(".modal");a&&(a.focus(),a instanceof HTMLInputElement&&a.select())})}_openConfirm(e){this._openModal({kind:"confirm",title:e.title,text:e.text,confirm:e.confirm,danger:e.danger,pending:!1,onConfirm:e.onConfirm})}async _refreshSystem(){this._setBusy("systemRefresh",!0);const e=await this._loadSystem();this._setBusy("systemRefresh",!1),e?x("System information refreshed.","success"):x("Could not load system information.","error")}_copyPath(e){navigator.clipboard.writeText(e).then(()=>x("Path copied.","success"),()=>x("Could not copy the path.","error"))}_copyField(e){navigator.clipboard.writeText(e).then(()=>x("Path copied.","success"),()=>x("Could not copy the path.","error"))}_toggleEngineCollapsed(){this.engineCollapsed=!this.engineCollapsed,Yt("hr-engine-open",this.engineCollapsed?"0":"1")}_togglePluginsCollapsed(){this.pluginsCollapsed=!this.pluginsCollapsed,Yt("hr-plugins-open",this.pluginsCollapsed?"0":"1")}_toggleBackupsOpen(){this.backupsOpen=!this.backupsOpen,Yt("hr-backups-open",this.backupsOpen?"1":"0")}async _jumpTo(e){if(this.activeSection===e){e==="settings-diagnostics"&&this._loadDiagnostics();return}this.activeSection=e,e==="settings-diagnostics"&&this._loadDiagnostics(),await this.updateComplete,this.scrollIntoView({behavior:"auto",block:"start"})}_engineOptions(){const t=[{id:"preview",label:"Preview (cat)",description:"Stream the handoff file without running a model or command.",icon:"eye"},{id:"opencode",label:"OpenCode Go",description:"Paid Go subscription models through the OpenCode CLI.",icon:"spark"},{id:"cli",label:"Custom CLI",description:"Any command template: Claude Code, Codex, Aider, or your own.",icon:"terminal"},{id:"local",label:"Local llama.cpp",description:"Download or run a managed GGUF model locally.",icon:"chip"},{id:"api",label:"Local API",description:"Use an existing OpenAI-compatible server such as LM Studio, Ollama, or vLLM.",icon:"server"}].map(s=>{const a=this._pluginById(s.id);let n=!1,r="";if(!a)s.id==="opencode"&&(n=!0,r="The OpenCode plugin is not installed.");else{const i=!a.healthy||!a.enabled;n=i,i?r=a.error||(a.enabled?"Plugin is unhealthy":"Plugin is disabled in Plugins."):r=a.description||""}return{...s,disabled:n,title:r}});for(const s of this.pluginList||[]){if(s.kind!=="provider"||s.builtin||s.id==="opencode")continue;const a=!s.healthy||!s.enabled;t.push({id:s.id,label:s.name,description:s.description||"External provider plugin.",icon:"server",disabled:a,title:a?s.error||(s.enabled?"Plugin is unhealthy":"Plugin is disabled in Plugins."):s.description||"",plugin:!0})}return t}_resolveEngine(e){const t=e.find(n=>n.id===this._val("engine"));if(t&&!t.disabled)return{engine:t.id,usable:!0};const a=e.find(n=>n.id==="preview"&&!n.disabled)||e.find(n=>!n.disabled)||null;return{engine:a?a.id:this._val("engine"),usable:!1}}_selectEngine(e){const t=this._engineOptions().find(s=>s.id===e);!t||t.disabled||(this._setValue("engine",e),e==="opencode"&&this._loadOpenCodeModels(!1),e==="local"&&(this._loadGgufModels(!1),this._loadLlamaInstallOptions(!1)))}_renderSavebar(e){return o`
      <div class="settings-savebar ${e?"is-dirty":"hidden"}" id="settingsSavebar">
        <span class="save-state ${e?"is-dirty":""}" id="saveState">${e?"Unsaved changes":"All changes saved"}</span>
        <div class="settings-savebar-actions">
          <button class="btn btn-secondary" id="discardBtn" type="button" ?disabled=${!e} @click=${this._discardSettings}>Discard</button>
          <button class="btn btn-primary" id="saveBtn" type="submit" ?disabled=${this._busy("save")}>${this._busy("save")?"Saving…":"Save settings"}</button>
        </div>
      </div>
    `}_renderEngineSection(e,t){const s=this.modelProfiles?.profiles||{},a=e.find(i=>i.id===t.engine),n=a?a.description:"",r=this.engineCollapsed?"Expand engine settings":"Collapse engine settings";return o`
      <section class="card settings-card" id="settings-engine">
        <div class="card-head">
          <div>
            <h2>Execution engine</h2>
            <p class="muted">Choose how each handoff reaches a model.</p>
          </div>
          <button
            class="icon-btn"
            id="engineCollapseBtn"
            type="button"
            aria-expanded=${!this.engineCollapsed}
            aria-controls="engineBody"
            aria-label=${r}
            title=${r}
            @click=${this._toggleEngineCollapsed}
          >${I(this.engineCollapsed?"chevronDown":"chevronUp")}</button>
        </div>

        <input type="hidden" id="engineInput" name="engine" .value=${this._val("engine")||"opencode"}>
        <div class="engine-layout" id="engineBody" ?hidden=${this.engineCollapsed}>
          <div class="field-row model-profile-row">
            <label class="field">
              <span>Model profile <em>optional, per machine</em></span>
              <select id="modelProfileSelect" aria-label="Model profile" @change=${this._onProfileChange}>
                <option value="" .selected=${!this.selectedProfile}>Custom / saved settings</option>
                ${Object.entries(s).map(([i,l])=>o`<option value=${i} .selected=${this.selectedProfile===i}>${l.label&&l.label!==i?`${l.label} · ${i}`:i}</option>`)}
              </select>
            </label>
            <button
              class="btn btn-secondary btn-small field-button"
              id="modelProfileReload"
              type="button"
              @click=${this._reloadProfiles}
            >Reload profiles</button>
            <button
              class="btn btn-secondary btn-small field-button"
              id="modelProfileSave"
              type="button"
              @click=${this._openProfileSaveModal}
            >Save current as profile</button>
          </div>
          <div class="field-row model-profile-actions">
            <button
              class="btn btn-secondary btn-small field-button"
              id="modelProfileUpdate"
              type="button"
              ?disabled=${this._busy("profileUpdate")}
              @click=${this._updateProfile}
            >${this._busy("profileUpdate")?"Updating...":"Update"}</button>
            <button
              class="btn btn-danger btn-small field-button"
              id="modelProfileDelete"
              type="button"
              ?disabled=${this._busy("profileDelete")}
              @click=${this._deleteProfile}
            >${this._busy("profileDelete")?"Deleting...":"Delete"}</button>
          </div>
          <p class="hint" id="modelProfileHint">${this._profileHint()}</p>

          <div class="engine-picker" id="enginePicker" role="tablist" aria-label="Execution engine">
            ${e.map(i=>o`
                <button
                  class="engine-option ${t.engine===i.id?"is-selected":""}"
                  type="button"
                  data-engine=${i.id}
                  aria-pressed=${t.engine===i.id?"true":"false"}
                  ?disabled=${i.disabled}
                  title=${i.title||""}
                  @click=${()=>this._selectEngine(i.id)}
                >
                  <span class="engine-option-icon">${I(i.icon)}</span>
                  <strong>${i.label}</strong>
                  <small>${i.description}</small>
                </button>
              `)}
          </div>

          <div class="engine-panels">
            <p class="engine-description" id="engineDescription">${n}</p>
            <div class="safety-note is-warning" id="engineUnavailableNote" ?hidden=${t.usable}>
              ${t.usable?"":`The saved engine “${this._val("engine")}” is unavailable. Pick another engine before running.`}
            </div>
            ${this._renderPreviewPanel(t.engine!=="preview")}
            ${this._renderOpenCodePanel(t.engine!=="opencode")}
            ${this._renderCliPanel(t.engine!=="cli")}
            ${this._renderApiPanel(t.engine!=="api")}
            ${this._renderLocalPanel(t.engine!=="local")}
            ${e.filter(i=>i.plugin).map(i=>this._renderPluginProviderPanel(i,t.engine!==i.id))}
          </div>
          <datalist id="opencodeModels">
            ${this.opencodeModels.map(i=>o`<option value=${i.id}></option>`)}
          </datalist>
          <datalist id="apiModels">
            ${this.apiModels.map(i=>o`<option value=${i.id}>${i.name||i.id}</option>`)}
          </datalist>
          <datalist id="ggufModels">
            ${this.ggufModels.map(i=>o`<option value=${i.path}>${`${i.name} · ${R(i.size)}`}</option>`)}
          </datalist>
        </div>
      </section>
    `}_renderPreviewPanel(e){return o`
      <div class="engine-panel" data-engine-panel="preview" ?hidden=${e}>
        <div class="note">
          Preview reads each handoff file and streams it to the Runner. No model, shell command,
          or filesystem write is performed. This is the safest queue smoke test.
        </div>
      </div>
    `}_renderOpenCodePanel(e){let t;this.opencodeLoading?t="Checking your OpenCode Go models…":this.opencodeError?t=this.opencodeError:this.opencodeAuth.length?t="Signed in · "+this.opencodeAuth.join(" · ")+(this.opencodeModels.length?"":" — no opencode-go models on this account."):t="No OpenCode credentials found. Run “opencode auth login” in a terminal.";const s=[];this.opencodeModels.length&&s.push(o`<span class="chip"><span class="dot"></span>opencode-go · ${this.opencodeModels.length}</span>`);const a=Math.max(0,(this.opencodeTotal||0)-this.opencodeModels.length);a&&s.push(o`<span class="chip is-muted">${a} other models</span>`);const n=this.opencodeModels.length?`${this.opencodeModels.length} Go models`:"";return o`
      <div class="engine-panel" data-engine-panel="opencode" ?hidden=${e}>
        <div class="field-row">
          ${this._renderField("opencode_binary","opencode binary",{placeholder:"opencode",spellcheck:!1})}
          <button
            class="btn btn-secondary btn-small field-button"
            id="opencodeRefresh"
            type="button"
            ?disabled=${this._busy("opencodeRefresh")}
            @click=${this._refreshOpenCode}
          >${this._busy("opencodeRefresh")?"Refreshing…":"Refresh models"}</button>
        </div>
        ${this._renderField("opencode_model",o`Go model${n?o` <em>${n}</em>`:c}`,{list:"opencodeModels",placeholder:"opencode-go/deepseek-v4-pro",spellcheck:!1})}
        <div class="chips" id="opencodeProviders">${s}</div>
        ${this._renderField("opencode_agent","Agent",{optional:"optional",placeholder:"build",spellcheck:!1})}
        ${this._renderField("opencode_plan_agent","Plan agent",{optional:"used for plan-then-code",placeholder:"plan",spellcheck:!1,planOnly:!0})}
        ${this._renderField("opencode_plan_model","Plan model",{optional:"optional, plan-then-code",list:"opencodeModels",placeholder:"Defaults to the Go model",spellcheck:!1,planOnly:!0})}
        ${this._renderSwitch("opencode_auto","Auto-approve tool actions",o`Passes <code>--auto</code>. Only use on handoffs you trust.`,{autoConfirm:!0})}
        <div class="safety-note is-warning" id="autoSafetyNote" ?hidden=${!this._checked("opencode_auto")}>
          ${I("alert")}<span>Auto-approve is on. The agent can change files without asking.</span>
        </div>
        ${this._renderSwitch("opencode_attach_file","Attach file instead of inlining","Better for long handoffs; the model is told to read the attachment.")}
        ${this._renderSwitch("opencode_live_output","Stream output in a terminal","Uses a pseudo-terminal so the OpenCode CLI flushes progress live.")}
        <div class="note" id="opencodeAuth">${t}</div>
      </div>
    `}_renderCliPanel(e){const t=[{label:"Preview (cat)",command:"cat {file}"}];for(const s of this.detected||[])t.push({label:String(s.label??""),command:String(s.preset??"")});return o`
      <div class="engine-panel" data-engine-panel="cli" ?hidden=${e}>
        <label class="field">
          <span>Command template${this._hintDot("command_template")}</span>
          <textarea name="command_template" rows="3" spellcheck="false" .value=${this._val("command_template")}></textarea>
        </label>
        <div class="chips" id="cliPresets">
          ${t.map(s=>o`
              <button
                class="chip"
                type="button"
                data-preset=${s.command}
                @click=${()=>this._setValue("command_template",s.command)}
              ><span class="dot"></span>${s.label}</button>
            `)}
        </div>
        ${this._renderField("cli_model","Model",{optional:"optional",placeholder:"Model name passed to {model} and HANDOFF_MODEL",spellcheck:!1})}
        ${this._renderField("cli_plan_model","Plan model",{optional:"optional, plan-then-code",placeholder:"Defaults to the model above",spellcheck:!1,planOnly:!0})}
        <p class="hint">
          Placeholders: <code>{file}</code> <code>{filename}</code> <code>{content}</code>
          <code>{dir}</code> <code>{workdir}</code> <code>{model}</code>. Values are shell-quoted for you.
        </p>
        <div class="inline-actions">
          <button
            class="btn btn-secondary btn-small"
            id="cliPreviewBtn"
            type="button"
            @click=${this._previewCliCommand}
          >Preview command</button>
        </div>
      </div>
    `}_renderApiPanel(e){const t=this.apiModels.length,s=t?`${t} models`:"";let a;t?a=`Found ${t} model${t===1?"":"s"} on ${this.meta?.api_base_url||"the local API"}.`:this.meta?.api_key_set?a="A server-side API key is saved. Enter a base URL and load models.":a="Enter a base URL and load models, or type a model id manually.";const n=this.meta?.api_key_set?"Saved key — leave blank to keep":"Optional bearer token";return o`
      <div class="engine-panel" data-engine-panel="api" ?hidden=${e}>
        <div class="field-row">
          ${this._renderField("api_base_url","Base URL",{placeholder:"http://127.0.0.1:1234",spellcheck:!1})}
          <button
            class="btn btn-secondary btn-small field-button"
            id="apiRefresh"
            type="button"
            ?disabled=${this._busy("apiRefresh")}
            @click=${this._loadApiModels}
          >${this._busy("apiRefresh")?"Loading…":"Refresh models"}</button>
        </div>
        <p class="hint">
          OpenAI-compatible endpoint. <code>/v1</code> is added when needed. Works with LM Studio,
          Ollama, vLLM, and llama.cpp servers.
        </p>
        ${this._renderField("api_model",o`Model${s?o` <em>${s}</em>`:c}`,{list:"apiModels",placeholder:"model-id",spellcheck:!1})}
        <div class="note" id="apiNote">${a}</div>
        ${this._renderField("api_plan_model","Plan model",{optional:"optional, plan-then-code",list:"apiModels",placeholder:"Defaults to the model above",spellcheck:!1,planOnly:!0})}
        ${this._renderField("api_key","API key",{optional:"optional, stored server-side",type:"password",placeholder:n,autocomplete:"new-password",spellcheck:!1})}
        ${this._renderField("api_system_prompt","System prompt",{textarea:!0,rows:3})}
        <div class="field-grid two">
          ${this._renderField("api_temperature","Temperature",{type:"number",min:0,max:2,step:.1})}
          ${this._renderField("api_max_tokens","Max tokens",{type:"number",min:-1,step:1})}
        </div>
      </div>
    `}_renderInstallerCard(){const e=this.installer||{},t=this.installOptions,s=this.meta?.llama_binary||"",a=["resolving","downloading","extracting","verifying","cancelling"].includes(e.state),n=!!s,r=e.state==="error"?"is-error":a?"is-loading":n?"is-running":"",i=n?"llama-server ready":"llama-server not found",l=n?s+(this.meta?.llama_variant?" · "+this._variantLabel(this.meta.llama_variant):""):"Download a managed build, or point the binary field at an existing llama-server.",d=t?.variants||[],p=this._effectiveVariant(),g=d.find(y=>y.recommended),f=a&&(e.percent!=null||e.state==="downloading"||e.state==="extracting");let u;return e.state==="error"?u=e.message||"Install failed.":a?u=(e.message||"Working…")+(e.percent!=null?" · "+e.percent+"%":"")+(e.bytes&&e.total?" · "+R(e.bytes)+" / "+R(e.total):"")+this._formatSpeed(e.speed):t?u=this._platformText()+" · "+t.tag+(g?" · recommended "+g.label+" ("+R(g.size)+")":""):this.llamaInstallOptionsError?u=this.llamaInstallOptionsError:u=this._platformText()||"Detecting platform and GPU…",o`
      <div class="toolchain-card" id="llamaToolchain">
        <div class="toolchain-main">
          <span class="status-dot ${r}" id="llamaInstallDot"></span>
          <div>
            <strong id="llamaInstallTitle">${i}</strong>
            <p class="muted" id="llamaInstallLine">${l}</p>
          </div>
        </div>
        <div class="toolchain-actions">
          <select
            id="llamaVariant"
            aria-label="llama.cpp acceleration variant"
            @change=${y=>{this.llamaVariant=y.target.value}}
          >
            ${d.map(y=>o`<option value=${y.id} .selected=${y.id===p}>${y.label+(y.recommended?" · recommended":"")+" · "+R(y.size)}</option>`)}
          </select>
          <button
            class="btn btn-secondary btn-small"
            id="llamaInstallBtn"
            type="button"
            ?disabled=${a||!t||this._busy("llamaInstall")}
            @click=${this._installLlama}
          >${a?"Installing…":n?"Update / reinstall":"Download llama.cpp"}</button>
          <button
            class="btn btn-secondary btn-small"
            id="llamaInstallCancel"
            type="button"
            ?hidden=${!a}
            @click=${this._cancelLlamaInstall}
          >Cancel</button>
        </div>
        <div class="download-progress" id="llamaInstallProgress" ?hidden=${!f}>
          <div
            class="download-progress-fill"
            id="llamaInstallProgressFill"
            style=${`width:${f&&e.percent||0}%`}
          ></div>
        </div>
        <p class="hint" id="llamaInstallMeta">${u}</p>
      </div>
    `}_renderLlamaStatusCard(){const e=this.llama?.state||"stopped",t=e==="running"?"is-running":e==="loading"?"is-loading":e==="error"?"is-error":"",s=e==="running"?"Local model ready":e==="loading"?"Loading model…":e==="error"?"Model error":e==="stopping"?"Stopping model…":"Local model idle",a=this.llama?.message||xs(this.meta?.model_path)||"No model loaded",n=e==="running"||e==="loading"||e==="stopping";return o`
      <div class="llama-status-card" id="llamaSettingsStatus">
        <div class="llama-status-main">
          <span class="status-dot ${t}" id="llamaSettingsDot"></span>
          <div>
            <strong id="llamaSettingsTitle">${s}</strong>
            <p class="muted" id="llamaSettingsLine">${a}</p>
          </div>
        </div>
        <div class="head-actions">
          <button
            class="btn btn-secondary btn-small"
            id="llamaStartBtn"
            type="button"
            ?disabled=${n||this._busy("llamaStart")}
            @click=${this._startLlama}
          >Start</button>
          <button
            class="btn btn-secondary btn-small"
            id="llamaStopBtn"
            type="button"
            ?disabled=${!n||this._busy("llamaStop")}
            @click=${this._stopLlama}
          >Stop</button>
        </div>
      </div>
    `}_renderLocalPanel(e){const t=!!this.meta?.llama_binary,s=[{value:"auto",label:"auto"},{value:"on",label:"on"},{value:"off",label:"off"}],a=[{value:"default",label:"server default"},{value:"f16",label:"f16"},{value:"q8_0",label:"q8_0"},{value:"q4_0",label:"q4_0"},{value:"q4_1",label:"q4_1"},{value:"iq4_nl",label:"iq4_nl"},{value:"q5_0",label:"q5_0"},{value:"q5_1",label:"q5_1"}];return o`
      <div class="engine-panel" data-engine-panel="local" ?hidden=${e}>
        ${this._renderInstallerCard()}

        <div class="field-row">
          ${this._renderField("llama_binary","llama-server binary",{placeholder:"/path/to/llama-server",spellcheck:!1})}
          <button
            class="btn btn-secondary btn-small field-button"
            id="llamaRefresh"
            type="button"
            ?disabled=${this._busy("ggufRefresh")}
            @click=${this._refreshGguf}
          >${this._busy("ggufRefresh")?"Scanning…":"Refresh models"}</button>
        </div>

        ${this._renderField("model_path","Model file",{placeholder:"/path/to/model.gguf",list:"ggufModels",spellcheck:!1})}
        <div class="inline-actions">
          <button class="btn btn-secondary btn-small" id="browseModelsBtn" type="button" @click=${this._browseModels}>Browse models</button>
        </div>
        ${this._renderField("local_plan_model","Plan model",{optional:"optional, plan-then-code",placeholder:"A smaller GGUF, loaded only for planning",list:"ggufModels",spellcheck:!1,planOnly:!0,fieldHint:"The managed server swaps models between the plan and code passes."})}
        ${this._renderField("models_dir","Models folder",{placeholder:"/path/to/models",spellcheck:!1})}
        ${this._renderField("llama_port","Port",{type:"number",min:1,max:65535})}

        <details class="advanced">
          <summary>Advanced model options</summary>
          <div class="field-grid two">
            ${this._renderField("llama_threads","Threads",{optional:"optional",placeholder:"auto",spellcheck:!1})}
            ${this._renderField("llama_extra_args","Extra args",{placeholder:"--flash-attn on",spellcheck:!1})}
          </div>
          ${this._renderField("local_system_prompt","System prompt",{textarea:!0,rows:3})}
          <div class="field-grid two">
            ${this._renderField("local_temperature","Temperature",{type:"number",min:0,max:2,step:.1})}
            ${this._renderField("local_max_tokens","Max tokens",{type:"number",min:-1,step:1})}
          </div>
          <div class="field-grid two">
            ${this._renderField("local_seed","Seed",{optional:"-1 random",type:"number",min:-1,max:2147483647,step:1})}
            ${this._renderField("local_top_k","Top K",{optional:"0 off",type:"number",min:0,max:1e3,step:1})}
          </div>
          <div class="field-grid two">
            ${this._renderField("local_top_p","Top P",{type:"number",min:0,max:1,step:.01})}
            ${this._renderField("local_repeat_penalty","Repeat penalty",{type:"number",min:0,max:2,step:.01})}
          </div>
        </details>

        <details class="advanced">
          <summary>Server tuning</summary>
          <div class="field-grid three">
            ${this._renderField("llama_ctx","Context",{type:"number",min:0,step:512})}
            ${this._renderField("llama_gpu_layers","GPU layers",{placeholder:"auto"})}
            ${this._renderField("llama_parallel","Parallel slots",{optional:"0 default",type:"number",min:0,max:256,step:1})}
          </div>
          <div class="field-grid two">
            ${this._renderSelect("llama_flash_attn","Flash attention",s)}
            ${this._renderSelect("llama_jinja","Jinja templates",s)}
          </div>
          <div class="field-grid three">
            ${this._renderField("llama_batch_size","Batch size",{optional:"0 default",type:"number",min:0,max:65536,step:1})}
            ${this._renderField("llama_ubatch_size","Micro-batch",{optional:"0 default",type:"number",min:0,max:65536,step:1})}
            ${this._renderField("llama_cache_reuse","Prefix cache",{optional:"0 off",type:"number",min:0,max:65536,step:1})}
          </div>
          <div class="field-grid two">
            ${this._renderSelect("llama_kv_type_k","KV cache K",a)}
            ${this._renderSelect("llama_kv_type_v","KV cache V",a)}
          </div>
          ${this._renderSwitch("llama_mmap","Memory-map model file","Off loads the whole model into RAM instead of mapping it.")}
          ${this._renderSwitch("llama_mlock","Lock model in RAM","Prevents swapping; needs enough memory for the full model.")}
          <div class="field-grid three">
            ${this._renderSelect("llama_split_mode","Split mode",[{value:"default",label:"server default"},{value:"none",label:"none"},{value:"layer",label:"layer"},{value:"row",label:"row"},{value:"tensor",label:"tensor"}])}
            ${this._renderField("llama_tensor_split","Tensor split",{placeholder:"3,1",spellcheck:!1})}
            ${this._renderField("llama_main_gpu","Main GPU",{optional:"0 default",type:"number",min:0,max:16,step:1})}
          </div>
        </details>

        ${this._renderLlamaStatusCard()}

        <div class="inline-actions">
          <button
            class="btn btn-secondary btn-small"
            id="llamaPreviewBtn"
            type="button"
            ?disabled=${this._busy("llamaPreview")}
            @click=${this._previewLlamaCommand}
          >${this._busy("llamaPreview")?"Building…":"Preview command"}</button>
        </div>

        ${t?c:o`
              <div class="note" id="llamaBuildNote">
                Needs <code>llama-server</code>. Build it from llama.cpp with
                <code>cmake -B build &amp;&amp; cmake --build build -t llama-server</code>,
                then point the binary field at it.
              </div>
            `}
      </div>
    `}_renderPluginProviderPanel(e,t){return o`
      <div class="engine-panel" data-engine-panel=${e.id} data-plugin-panel="1" ?hidden=${t}>
        <div class="note">${e.description}</div>
        <p class="hint">Configure this provider in Settings → Plugins.</p>
        <div class="inline-actions">
          <button
            class="btn btn-secondary btn-small"
            type="button"
            data-plugin-configure=${e.id}
            @click=${()=>this._configurePluginFromEngine(e.id)}
          >Configure in Settings</button>
        </div>
      </div>
    `}_renderWorkspaceSection(){const e=this.workspaceImport||{},t=Si.includes(e.state),s=Array.isArray(e.backups)?e.backups:[],a=e.state==="error"?"is-error":t?"is-loading":e.state==="done"?"is-running":"",n=e.target?"Target: "+e.target:"Clone a GitHub repository into the workspace and make it the working directory.",r=e.retention_days||3;let i;e.state==="error"?i=e.error||e.message||"Import failed.":t?i=(e.message||"Working…")+(e.percent!=null?" · "+e.percent+"%":""):e.state==="done"||e.state==="cancelled"?i=e.message||"":i="The repository is cloned into the workspace folder and the folder it replaces is backed up for "+r+" days.";const l=t&&e.percent!=null,d=this.sandbox?this.sandbox.available!==!1:!0,p=this._checked("sandbox_runs"),g="safety-note "+(d?"is-ok":"is-warning"),f=d?p?"bubblewrap detected. Commands are confined to the working directory.":"bubblewrap detected. Turn this on to confine agents.":"bubblewrap was not found. Runs continue without confinement, even when this is on.";return o`
      <section class="card settings-card" id="settings-workspace">
        <div class="card-head">
          <div>
            <h2>Workspace &amp; safety</h2>
            <p class="muted">Where handoffs live and where agents do their work.</p>
          </div>
        </div>

        ${this._renderField("handoff_dir","Handoff folder",{spellcheck:!1})}
        ${this._renderField("workdir","Working directory",{spellcheck:!1})}
        ${this._renderField("workspace_root","Workspace root",{optional:"optional",spellcheck:!1,fieldHint:"Repository imports are placed here. Leave blank to use the working directory."})}

        <div class="toolchain-card" id="workspaceImport">
          <div class="toolchain-main">
            <span class="status-dot ${a}" id="workspaceImportDot"></span>
            <div>
              <strong id="workspaceImportTitle">Import a repository</strong>
              <p class="muted" id="workspaceImportLine">${n}</p>
            </div>
          </div>
          <div class="field-grid two">
            <label class="field">
              <span>Repository URL</span>
              <input
                id="workspaceRepoUrl"
                spellcheck="false"
                placeholder="https://github.com/owner/repo"
                autocomplete="off"
                .value=${this.workspaceRepoUrl}
                @input=${u=>{this.workspaceRepoUrl=u.target.value}}
              >
              <small class="field-hint">HTTPS uses the GitHub token; SSH needs a server-side SSH client and key.</small>
            </label>
            <label class="field">
              <span>Branch <em>optional</em></span>
              <input
                id="workspaceRepoBranch"
                spellcheck="false"
                placeholder="Default branch"
                autocomplete="off"
                .value=${this.workspaceRepoBranch}
                @input=${u=>{this.workspaceRepoBranch=u.target.value}}
              >
            </label>
          </div>
          <div class="toolchain-actions">
            <button
              class="btn btn-secondary btn-small"
              id="workspaceImportBtn"
              type="button"
              ?disabled=${t||this._busy("workspaceImport")}
              @click=${this._startWorkspaceImport}
            >${t?"Importing…":"Import repository"}</button>
            <button
              class="btn btn-secondary btn-small"
              id="workspaceImportCancel"
              type="button"
              ?hidden=${!t}
              @click=${this._cancelWorkspaceImport}
            >Cancel</button>
          </div>
          <div class="download-progress" id="workspaceImportProgress" ?hidden=${!l}>
            <div
              class="download-progress-fill"
              id="workspaceImportProgressFill"
              style=${`width:${t&&e.percent||0}%`}
            ></div>
          </div>
          <p class="hint" id="workspaceImportMeta">${i}</p>
          <div class="workspace-import-backups" id="workspaceImportBackups" ?hidden=${s.length===0}>
            ${s.map(u=>{const y=u.created_at?Re(u.created_at):"",C=u.archive_bytes?R(u.archive_bytes):"",F=u.target||u.name||u.path;return o`
                <div class="workspace-backup">
                  <div class="workspace-backup-main">
                    <strong>${F}</strong>
                    <span>${[y,C].filter(Boolean).join(" · ")}</span>
                  </div>
                  <button
                    class="btn btn-secondary btn-small"
                    type="button"
                    ?disabled=${t||!u.restorable}
                    @click=${()=>this._restoreWorkspaceBackup(String(u.path))}
                  >Restore</button>
                  <button
                    class="btn btn-secondary btn-small"
                    type="button"
                    ?disabled=${t}
                    @click=${()=>this._deleteWorkspaceBackup(String(u.path))}
                  >Delete</button>
                </div>
              `})}
          </div>
        </div>

        <div class="field-grid two">
          ${this._renderField("per_file_timeout","Per-file timeout",{optional:"seconds",type:"number",min:0,step:30,fieldHint:"0 = no timeout"})}
          ${this._renderSwitch("stop_on_failure","Stop on failure","Don't continue the queue after a failed handoff.",{compact:!0})}
        </div>

        ${this._renderSwitch("plan_then_code","Plan first, then code","Run a read-only planning session, save the result as a new handoff, then execute that handoff. Each engine can use a separate, faster plan model.")}
        ${this._renderSwitch("enable_step_models","Per-step model overrides","Choose a different model for the handoff and for individual sub-steps.")}
        ${this._renderSwitch("step_models_all_engines","Suggest models from every engine","Include OpenCode, Local API, and llama.cpp models in the override suggestions.",{hidden:!this._checked("enable_step_models")})}

        <h3 class="settings-subhead">Local agent loop <em>Local API &amp; llama.cpp</em></h3>
        <div class="field-grid two">
          ${this._renderField("local_max_steps","Max tool steps",{type:"number",min:0,max:200,step:1,fieldHint:"1–200 steps per handoff. Set to 0 for unlimited."})}
          ${this._renderSelect("tool_approval_mode","Tool approval",[{value:"auto_safe",label:"Ask before writes & commands"},{value:"always",label:"Ask before every tool"},{value:"command_review",label:"Auto (Command Review) — prompt, auto-allow safe"},{value:"never",label:"Never ask (unsafe)"}])}
        </div>
        ${this._renderSelect("live_output_detail","Live output detail",[{value:"quiet",label:"Quiet — final text, writes & commands"},{value:"normal",label:"Normal — text, tools, steps"},{value:"verbose",label:"Verbose — also reasoning & token streaming"}],{fieldHint:"How much agent activity appears in the live output."})}
        <div
          class="safety-note is-warning"
          id="approvalSafetyNote"
          ?hidden=${this._val("tool_approval_mode")!=="never"}
        >
          ${I("alert")}<span>Tool approval is off. The local model can write files and run commands without asking.</span>
        </div>

        <div id="sandboxRow">
          ${this._renderSwitch("sandbox_runs","Confine agents to the working directory","Uses bubblewrap when installed so commands can only write inside the working directory (and their own config folders).")}
        </div>
        <div class=${g} id="sandboxNote">${f}</div>
      </section>
    `}_renderDataSection(){const e=this._val("backup_retention_mode")||"keep_all",t=e==="keep_last",s=e==="keep_days",a=this.backups?.totals||{},n=this.backups?`${a.runs||0} run${a.runs===1?"":"s"} · ${a.snapshots||0} snapshot${a.snapshots===1?"":"s"} · ${R(a.bytes||0)}`:"Loading snapshots…",r=this.backups?.runs||[];return o`
      <section class="card settings-card" id="settings-data">
        <div class="card-head">
          <div>
            <h2>Data &amp; backups</h2>
            <p class="muted">Run history, snapshots, and what gets pruned.</p>
          </div>
        </div>

        ${this._renderField("history_retention_runs","Keep history",{optional:"runs",type:"number",min:0,step:1,fieldHint:"0 = keep every run. Older runs are pruned at startup."})}
        ${this._renderSwitch("llama_log_history","Keep llama.cpp server logs",o`Store <code>llama-server</code> output as part of each run, so load errors, OOM, and GPU failures can be inspected later.`)}
        ${this._renderField("llama_log_max_lines","llama.cpp log lines",{optional:"per run",type:"number",min:100,max:1e5,step:100,fieldHint:"Caps how much server output is stored for one run. 100–100000 lines."})}

        <h3 class="settings-subhead">Backups</h3>
        ${this._renderSwitch("backup_before_run","Back up before each handoff",o`Copy the working directory to <code>data/backups/</code> before every handoff, so you can roll back to the step that broke.`)}
        ${this._renderSwitch("backup_per_substep","Back up before each sub-step","Take a fresh snapshot before every task inside a handoff, not just once per handoff.",{hidden:!this._checked("backup_before_run")})}
        ${this._renderSelect("backup_retention_mode","Backup retention policy",[{value:"keep_all",label:"Never prune"},{value:"keep_last",label:"Keep last N runs"},{value:"keep_days",label:"Keep snapshots for N days"}])}
        <div class="field-grid two">
          ${this._renderField("max_backups","Keep last",{optional:"runs",type:"number",min:1,step:1,hidden:!t,disabled:!t})}
          ${this._renderField("backup_retention_days","Keep for",{optional:"days",type:"number",min:1,step:1,hidden:!s,disabled:!s})}
        </div>
        <p class="hint">
          Backups are never pruned automatically until you choose a policy. The active run's backup
          folder is always protected.
        </p>
        <div class="inline-actions">
          <button
            class="btn btn-small btn-secondary"
            id="backupPruneBtn"
            type="button"
            ?disabled=${this._busy("backupPrune")}
            @click=${this._pruneBackups}
          >${I("refresh")}${this._busy("backupPrune")?"Pruning…":"Prune backups now"}</button>
        </div>

        <div class="data-browser">
          <button
            class="data-browser-toggle"
            id="backupsCollapseBtn"
            type="button"
            aria-expanded=${this.backupsOpen?"true":"false"}
            aria-controls="backupsBody"
            @click=${this._toggleBackupsOpen}
          >
            <span class="data-browser-title">Browse snapshots</span>
            <span class="muted" id="backupsSummary">${n}</span>
            <span class="data-browser-chevron">${I("chevronDown")}</span>
          </button>
          <div class="data-browser-body" id="backupsBody" ?hidden=${!this.backupsOpen}>
            <div class="inline-actions">
              <button
                class="btn btn-small btn-secondary"
                id="backupsRefreshBtn"
                type="button"
                ?disabled=${this._busy("backupsRefresh")}
                @click=${this._refreshBackupList}
              >${I("refresh")}Refresh</button>
            </div>
            <div class="backups-error" id="backupsError" ?hidden=${!this.backupsError}>
              ${this.backupsError?"Could not load backups: "+this.backupsError:""}
            </div>
            <div class="backups-list" id="backupsList">
              ${r.map(i=>{const l=i.snapshots||[],d=!!this.collapsedBackupRuns[i.name],p=l.filter(u=>this.backupChecks[`${i.name}|${u.name}`]).map(u=>u.name),g=p.length,f=i.loose?"Loose snapshots":i.name;return o`
                  <article class="backup-run ${g?"has-selection":""}" data-backup-run=${i.name}>
                    <div class="backup-run-head">
                      <button
                        class="backup-run-toggle ${d?"is-collapsed":""}"
                        type="button"
                        data-backup-toggle
                        aria-expanded=${d?"false":"true"}
                        @click=${()=>this._toggleBackupRun(i.name)}
                      >${I("chevronDown")}<span class="backup-run-name">${f}</span></button>
                      <div class="backup-run-meta">
                        <span>${Le(i.created_at)}</span>
                        <span>${l.length} snapshot${l.length===1?"":"s"}</span>
                        <span>${R(i.bytes||0)}</span>
                      </div>
                      <div class="backup-run-actions">
                        <button class="link-btn" type="button" data-copy-path=${i.path} @click=${()=>this._copyPath(String(i.path))}>Copy path</button>
                        ${i.loose?c:o`<button
                              class="btn btn-small btn-danger"
                              type="button"
                              data-backup-delete-run
                              data-run=${i.name}
                              @click=${()=>this._confirmDeleteBackupRun(i.name)}
                            >Delete run</button>`}
                      </div>
                    </div>
                    <div class="backup-snapshots" ?hidden=${d}>
                      ${l.map(u=>{const y=`${i.name}|${u.name}`;return o`
                          <div class="backup-snapshot-row">
                            <label class="backup-check-wrap">
                              <input
                                type="checkbox"
                                data-backup-check
                                data-run=${i.name}
                                data-snapshot=${u.name}
                                .checked=${!!this.backupChecks[y]}
                                aria-label=${"Select "+u.name}
                                @change=${C=>this._setBackupCheck(y,C.target.checked)}
                              >
                            </label>
                            <div class="backup-snapshot-main">
                              <span class="backup-snapshot-name">${u.name}</span>
                              <span class="backup-snapshot-meta">${Le(u.modified_at)} · ${u.files||0} file${u.files===1?"":"s"} · ${R(u.bytes||0)}</span>
                            </div>
                            <span class="backup-badge ${u.format==="zip"?"is-current":""}">${this._backupFormatLabel(u)}</span>
                            <div class="backup-snapshot-actions">
                              <button class="link-btn" type="button" data-copy-path=${u.path} @click=${()=>this._copyPath(String(u.path))}>Copy path</button>
                              <button
                                class="link-btn"
                                type="button"
                                data-backup-restore
                                data-run=${i.name}
                                data-snapshot=${u.name}
                                @click=${()=>this._openBackupRestoreModal(i.name,u.name)}
                              >Restore…</button>
                            </div>
                          </div>
                        `})}
                      <div class="backup-run-foot">
                        <button
                          class="btn btn-small btn-danger"
                          type="button"
                          data-backup-delete-selected
                          data-run=${i.name}
                          ?disabled=${g===0}
                          @click=${()=>this._confirmDeleteBackupSnapshots(i.name,p)}
                        >${g?`Delete selected (${g})`:"Delete selected"}</button>
                      </div>
                    </div>
                  </article>
                `})}
            </div>
            <div class="empty backup-empty" id="backupsEmpty" ?hidden=${!this.backups||r.length!==0}>
              <span class="empty-icon">${I("folder")}</span>
              <h3>No backups yet</h3>
              <p>Turn on “Back up before each handoff” and run the queue to create a snapshot.</p>
            </div>
            <div class="note backup-restore-note">
              <strong>Restoring merges files.</strong>
              A restore writes the snapshot over your working directory. Files that exist in the
              snapshot are overwritten; files created later and absent from the snapshot are left
              alone. The restore action creates a pre-restore backup first.
            </div>
          </div>
        </div>
      </section>
    `}_renderPerformanceSection(){return o`
      <section class="card settings-card" id="settings-performance">
        <div class="card-head">
          <div>
            <h2>Performance</h2>
            <p class="muted">Opt-in telemetry for the app, the local AI, and the host.</p>
          </div>
        </div>
        ${this._renderSwitch("perf_enabled","Track performance","Samples CPU, memory, GPU, temperatures, and disk I/O in the background and shows a Performance tab. Off by default; no database is created until you enable it.")}
        <div class="field-grid two">
          ${this._renderField("perf_sample_seconds","Sample every",{optional:"seconds",type:"number",min:1,max:3600,step:1,fieldHint:"1–3600 seconds. 5 seconds is a good balance."})}
          ${this._renderField("perf_history_days","Keep",{optional:"days of history",type:"number",min:1,max:3650,step:1,fieldHint:"Older samples are pruned automatically."})}
        </div>
        ${this._renderField("perf_max_mb","Storage cap",{optional:"MB",type:"number",min:0,max:1e5,step:1,fieldHint:"0 = no size cap. The oldest samples are dropped first."})}
        <h3 class="settings-subhead">What to sample</h3>
        <div class="perf-track-grid">
          ${this._renderSwitch("perf_track_ai","AI processes","RSS and CPU for llama.cpp and agent subprocesses.",{track:!0})}
          ${this._renderSwitch("perf_track_gpu","GPU",o`Utilisation, VRAM, and temperature via <code>nvidia-smi</code> or sysfs.`,{track:!0})}
          ${this._renderSwitch("perf_track_power","Power","GPU watts plus RAPL package energy when readable.",{track:!0})}
          ${this._renderSwitch("perf_track_temps","Temperatures",o`CPU, GPU, and NVMe sensors from <code>/sys/class/hwmon</code>.`,{track:!0})}
          ${this._renderSwitch("perf_track_disk_io","Disk I/O",o`Physical device throughput from <code>/proc/diskstats</code>.`,{track:!0})}
        </div>
        <div class="note">
          <strong>Running in Docker?</strong>
          Temperatures and package power need <code>/sys/class/hwmon</code> and
          <code>/sys/class/powercap</code> mounted read-only into the container.
          Everything else degrades to “unavailable” when a probe is missing.
        </div>
      </section>
    `}_renderPluginField(e,t,s){const a=t.key,n=this.pluginDrafts[e]||{},r=s.config||{},i=n[a],l=t.description?o`<button
          type="button"
          class="info-dot"
          data-hint=${t.description}
          title=${t.description}
          aria-label=${"About "+(t.label||a)}
        >i</button>`:c,d=o`<span>${t.label||a}${t.optional?o` <em>optional</em>`:c}${l}</span>`;if(t.type==="switch")return o`
        <div class="switch-row compact">
          <div>
            <strong>${t.label||a}${l}</strong>
          </div>
          <label class="switch">
            <input
              type="checkbox"
              data-plugin-field=${a}
              .checked=${!!i}
              aria-label=${t.label||a}
              @change=${u=>this._setPluginDraft(e,a,u.target.checked)}
            >
            <span></span>
          </label>
        </div>
      `;if(t.type==="secret_textarea"){const u=r[a+"__set"]?"Saved secret — leave blank to keep":"Optional secret";return o`
        <label class="field">
          ${d}
          <textarea
            data-plugin-field=${a}
            rows="3"
            placeholder=${u}
            spellcheck="false"
            .value=${String(i??"")}
            @input=${y=>this._setPluginDraft(e,a,y.target.value)}
          ></textarea>
        </label>
      `}if(t.type==="textarea")return o`
        <label class="field">
          ${d}
          <textarea
            data-plugin-field=${a}
            rows="3"
            spellcheck="false"
            .value=${String(i??"")}
            @input=${u=>this._setPluginDraft(e,a,u.target.value)}
          ></textarea>
        </label>
      `;if(t.type==="select")return o`
        <label class="field">
          ${d}
          <select
            data-plugin-field=${a}
            @change=${u=>this._setPluginDraft(e,a,u.target.value)}
          >
            ${(t.options||[]).map(u=>o`<option
                  value=${u.value}
                  .selected=${String(u.value)===String(i??"")}
                >${u.label}</option>`)}
          </select>
        </label>
      `;const p=t.type==="secret"?"password":t.type==="number"?"number":"text",g=t.type==="secret"?r[a+"__set"]?"Saved secret — leave blank to keep":"Optional secret":"",f=t.type==="secret"?"":String(i??"");return o`
      <label class="field">
        ${d}
        <input
          type=${p}
          data-plugin-field=${a}
          .value=${f}
          placeholder=${g}
          spellcheck="false"
          @input=${u=>this._setPluginDraft(e,a,u.target.value)}
        >
      </label>
    `}_renderPluginConfigInner(e){const t=e.id,s=this._busy(`plugin:${t}:test`),a=this._busy(`plugin:${t}:save`),n=this.pluginProbeLines[t];return o`
      <div class="plugin-config-form">
        ${(e.config_schema||[]).map(r=>this._renderPluginField(t,r,e))}
      </div>
      <div class="inline-actions">
        ${(e.config_actions||[]).map(r=>{const i=this._busy(`plugin:${t}:action:${r.id}`);return o`
            <button
              class="btn btn-secondary btn-small"
              type="button"
              data-plugin-action=${r.id}
              ?disabled=${i}
              @click=${()=>this._runPluginAction(t,r.id)}
            >${i?"Sending…":r.label||r.id}</button>
          `})}
        <button
          class="btn btn-secondary btn-small"
          type="button"
          data-plugin-test
          ?disabled=${s||a}
          @click=${()=>this._testPlugin(t)}
        >${s?"Testing…":"Test connection"}</button>
        <span class="spacer"></span>
        <button
          class="btn btn-secondary btn-small"
          type="button"
          data-plugin-collapse
          @click=${()=>this._collapsePluginConfig(t)}
        >Cancel</button>
        <button
          class="btn btn-primary btn-small"
          type="button"
          data-plugin-save
          ?disabled=${a}
          @click=${()=>this._savePluginConfig(t)}
        >${a?"Saving…":"Save plugin settings"}</button>
      </div>
      <p
        class="hint plugin-probe ${n&&!n.ok?"is-error":""}"
        ?hidden=${!n}
        data-plugin-probe
      >${n?n.text:""}</p>
    `}_renderPluginRow(e){const t=e.kind==="service",s=e.kind==="model_source",a=e.kind==="tool_source",n=e.kind==="workflow"?"Workflow":e.kind==="importer"?"Importer":t?"Service":s?"Model source":a?"MCP":"Provider",r=e.kind==="workflow"?"refresh":e.kind==="importer"?"file":t?"monitor":s?"download":a?"terminal":"server",i=[e.builtin?"Built-in":e.bundled?"Bundled":"Installed",n,"v"+(e.version||"?")];e.healthy?e.enabled||i.push("Disabled"):i.push("Error");const l=!e.builtin&&!!e.config_schema&&e.config_schema.length>0&&e.id!=="opencode",d=e.kind==="tool_source",p=l&&(e.enabled||d),g=p&&!!this.openPluginPanels[e.id];let f=c;t&&e.enabled&&e.id==="command-review"?f=this._commandReviewStatusLine(e.status):t&&e.enabled?f=this._serviceStatusLine(e.status):a&&(f=this._toolSourceStatusLine(e.status));const u=a?this._probeStatusLine(e.last_probe):c;return o`
      <div
        class="plugin-row ${e.healthy?"":"is-error"} ${e.enabled?"":"is-disabled"}"
        data-plugin-row=${e.id}
      >
        <div class="plugin-head">
          <span class="plugin-icon" aria-hidden="true">${I(r)}</span>
          <div class="plugin-main">
            <div class="plugin-name-row">
              <strong>${e.name}</strong>
              ${i.map(y=>o`<span
                    class="plugin-badge ${y==="Error"?"is-error":y==="Disabled"?"is-muted":""}"
                  >${y}</span>`)}
            </div>
            <p>${e.description||""}</p>
            ${!e.healthy&&e.error?o`<p class="plugin-error">${I("alert")}<span>${e.error}</span></p>`:c}
            ${f}
            ${u}
            ${e.id==="opencode"?o`<button class="link-btn" type="button" data-plugin-settings="1" @click=${this._opencodePluginSettings}>Configure in Settings</button>`:c}
          </div>
          <div class="plugin-actions">
            ${s?o`<button
                  class="btn btn-small btn-secondary"
                  type="button"
                  data-model-browse=${e.id}
                  ?disabled=${!e.enabled}
                  @click=${this._browseModels}
                >Browse</button>`:c}
            ${l&&p?o`<button
                  class="btn btn-small btn-secondary"
                  type="button"
                  data-plugin-expand=${e.id}
                  aria-expanded=${g?"true":"false"}
                  @click=${()=>this._togglePluginPanel(e.id)}
                >${g?"Close":"Configure"}</button>`:c}
            ${e.builtin?c:o`<label class="switch" title="Enable plugin">
                  <input
                    type="checkbox"
                    data-plugin-toggle=${e.id}
                    .checked=${e.enabled}
                    aria-label=${"Enable "+e.name}
                    @change=${y=>{const C=y.target;this._togglePlugin(e.id,C.checked,C)}}
                  >
                  <span></span>
                </label>`}
          </div>
        </div>
        ${l?o`<div class="plugin-config" data-plugin-config-panel=${e.id} ?hidden=${!g}>
              ${g?this._renderPluginConfigInner(e):c}
            </div>`:c}
      </div>
    `}_renderPluginErrorBanner(e,t="pluginErrors"){const s=e.filter(a=>!a.healthy);return o`
      <div class="app-error" id=${t} ?hidden=${s.length===0}>
        ${I("alert")}
        <span id=${t+"Text"}>
          ${s.map((a,n)=>o`${n>0?" ":""}<button
                class="link-btn"
                type="button"
                data-plugin-goto=${a.id}
                @click=${()=>this._gotoPlugin(a.id)}
              >${a.id}${a.error?": "+a.error:""}</button>`)}
        </span>
      </div>
    `}_renderPluginsSection(){const e=(this.pluginList||[]).filter(s=>s.kind!=="tool_source"),t=this.pluginsCollapsed?"Expand plugins settings":"Collapse plugins settings";return o`
      <section class="card settings-card" id="settings-plugins">
        <div class="card-head">
          <div>
            <h2>Plugins</h2>
            <p class="muted">Enable, configure, and inspect extensions.</p>
          </div>
          <button
            class="icon-btn"
            id="pluginsCollapseBtn"
            type="button"
            aria-expanded=${!this.pluginsCollapsed}
            aria-controls="pluginsBody"
            aria-label=${t}
            title=${t}
            @click=${this._togglePluginsCollapsed}
          >${I(this.pluginsCollapsed?"chevronDown":"chevronUp")}</button>
        </div>

        <div id="pluginsBody" ?hidden=${this.pluginsCollapsed}>
          ${this._renderPluginErrorBanner(e)}

          ${Ei.map(s=>{const a=e.filter(n=>n.kind===s.kind);return o`
              <section class="card plugins-card">
                <div class="card-head">
                  <div>
                    <h2>${s.heading}</h2>
                    <p class="muted">${s.description}</p>
                  </div>
                </div>
                <div class="plugin-list" id=${s.root}>
                  ${a.length?a.map(n=>this._renderPluginRow(n)):o`<div class="empty compact"><p>${s.empty}</p></div>`}
                </div>
              </section>
            `})}

          <div class="card-foot">
            <button
              class="btn btn-small btn-secondary"
              id="pluginsFolderBtn"
              type="button"
              @click=${this._copyPluginsFolder}
            >${I("folder")}Plugins folder</button>
            <button
              class="btn btn-small btn-secondary"
              id="pluginsReloadBtn"
              type="button"
              ?disabled=${this._busy("pluginsReload")}
              @click=${this._reloadPlugins}
            >${I("refresh")}Reload plugins</button>
          </div>
          <p class="hint plugins-hint">
            Drop a plugin folder into <code>plugins/</code> with a <code>plugin.json</code> manifest,
            then press Reload. Plugins are trusted local Python code.
          </p>
        </div>
      </section>
    `}_renderMcpsSection(){const e=(this.pluginList||[]).filter(t=>t.kind==="tool_source");return o`
      <section class="card settings-card" id="settings-mcps">
        <div class="card-head">
          <div>
            <h2>MCPs</h2>
            <p class="muted">
              MCP servers that add tools to the local agent loop (llama.cpp and Local API engines).
            </p>
          </div>
        </div>

        ${this._renderPluginErrorBanner(e,"mcpErrors")}
        <div class="plugin-list" id="pluginToolSources">
          ${e.length?e.map(t=>this._renderPluginRow(t)):o`<div class="empty compact"><p>No MCP servers installed.</p></div>`}
        </div>

        <div class="card-foot">
          <button
            class="btn btn-small btn-secondary"
            id="mcpsFolderBtn"
            type="button"
            @click=${this._copyPluginsFolder}
          >${I("folder")}Plugins folder</button>
          <button
            class="btn btn-small btn-secondary"
            id="mcpsReloadBtn"
            type="button"
            ?disabled=${this._busy("pluginsReload")}
            @click=${this._reloadPlugins}
          >${I("refresh")}Reload plugins</button>
        </div>
        <p class="hint plugins-hint">
          Drop an MCP plugin folder into <code>plugins/</code> with a <code>plugin.json</code>
          manifest, then press Reload. Plugins are trusted local Python code.
        </p>
      </section>
    `}async _loadDiagnostics(){if(!this.diagnosticsLoading){this.diagnosticsLoading=!0,this.diagnosticsError="";try{this.diagnostics=await h.getDiagnosticsSummary()}catch(e){this.diagnosticsError=e?.message||"Could not load diagnostics."}finally{this.diagnosticsLoading=!1}}}_resetDiagnostics(){this._openConfirm({title:"Reset local diagnostics?",text:"Delete all locally stored diagnostic events. This cannot be undone and does not affect runs or settings.",confirm:"Reset diagnostics",danger:!0,onConfirm:async()=>{const e=await h.resetDiagnostics();this.diagnostics=e,x("Local diagnostics reset.","success")}})}async _exportDiagnostics(){try{const e=await h.exportDiagnostics(),t=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),s=URL.createObjectURL(t),a=document.createElement("a");a.href=s,a.download="handoff-diagnostics.json",document.body.appendChild(a),a.click(),a.remove(),window.setTimeout(()=>URL.revokeObjectURL(s),1e3),x("Diagnostics exported.","success")}catch(e){x(e?.message||"Could not export diagnostics.","error")}}_renderDiagnosticsSection(){const e=this.diagnostics,t=e?.enabled===!0&&this._checked("diagnostics_enabled"),s=e?.totals||{},a=e?.js||{},n=e?.api||{},r=e?.tabs||{},i=e?.sessions||{},l=e?.actions||{},d=e?.timings||{},p=e?.performance,g=e?.privacy||"Stored only on this machine in data/diagnostics.db. No prompts, file contents, request bodies, query strings, or model data are recorded.",f=n.errors_by_status||{},u=Array.from(new Set(["401","404","409","500",...Object.keys(f).sort()])),y=Array.isArray(a.recent)?a.recent:[],C=Array.isArray(n.recent_errors)?n.recent_errors:[],F=Array.isArray(l.recent_failures)?l.recent_failures:[],U=Array.isArray(l.by_name)?l.by_name:[],N=r.views||{},le=r.durations||{},ke=Array.from(new Set([...Object.keys(N),...Object.keys(le)])),Se=d.page_load?.latest||null,Ot=p?.enabled===!0,Y=p?.averages||{},We=p?.totals?.today||{};return o`
      <section class="card settings-card" id="settings-diagnostics">
        <div class="card-head">
          <div>
            <h2>Diagnostics</h2>
            <p class="muted">Local, opt-in product diagnostics. Nothing is sent off this machine.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-small btn-secondary" type="button" ?disabled=${this.diagnosticsLoading} @click=${()=>this._loadDiagnostics()}>
              ${I("refresh")}Refresh
            </button>
            <button class="btn btn-small btn-secondary" type="button" ?disabled=${!t} @click=${()=>this._exportDiagnostics()}>
              ${I("download")}Export JSON
            </button>
            <button class="btn btn-small btn-danger" type="button" ?disabled=${!t} @click=${()=>this._resetDiagnostics()}>
              Reset
            </button>
          </div>
        </div>
        ${this._renderSwitch("diagnostics_enabled","Save local diagnostics","Opt-in, local-only collection of JavaScript errors, API error counts, tab/session usage, action failures, and timing summaries. Off by default; no database is created until enabled.")}
        <div class="diag-note">
          <strong>Privacy:</strong> ${g}
          Diagnostics never include prompts, handoff contents, file contents, request bodies, query strings, cookies, or model payloads. Turning this off stops collection and clears unsent client diagnostics.
        </div>
        ${this.diagnosticsLoading&&!e?o`<p class="hint">Loading diagnostics…</p>`:this.diagnosticsError?o`<div class="app-error"><span>${this.diagnosticsError}</span><button class="btn btn-small" type="button" @click=${()=>this._loadDiagnostics()}>Retry</button></div>`:t?e?o`
                    <div class="diag-grid">
                      <div class="system-row">
                        <span>JS errors</span>
                        <strong>${Number(a.total||0)} total</strong>
                      </div>
                      <div class="system-row">
                        <span>API errors</span>
                        <strong>${Number(n.error_total||0)} total</strong>
                      </div>
                      <div class="system-row">
                        <span>Action failures</span>
                        <strong>${Number(l.failure||0)} / ${Number(l.total||0)}</strong>
                      </div>
                      <div class="system-row">
                        <span>Sessions</span>
                        <strong>${Number(i.starts||0)} · ${q(i.avg_ms)} avg</strong>
                      </div>
                    </div>
                    <div class="diag-grid">
                      <div class="diag-block">
                        <h3>JS errors <em>${Number(a.errors||0)} errors · ${Number(a.rejections||0)} rejections</em></h3>
                        <div class="diag-list">
                          ${y.length?y.map(E=>o`
                                <div class="diag-item">
                                  <strong>${E.name||E.kind}</strong>
                                  <span>${E.message||"(no message)"}</span>
                                  <span>${bt(E.ts)} · ${E.kind}</span>
                                </div>
                              `):o`<span class="hint">No JavaScript errors recorded.</span>`}
                        </div>
                      </div>
                      <div class="diag-block">
                        <h3>API errors <em>${Number(n.error_total||0)} total</em></h3>
                        <div class="diag-statuses">
                          ${u.map(E=>o`
                            <span class="diag-status ${Number(f[E]||0)?"is-bad":""}">
                              ${E}: ${Number(f[E]||0)}
                            </span>
                          `)}
                        </div>
                        <div class="diag-list">
                          ${C.length?C.map(E=>o`
                                <div class="diag-item">
                                  <strong>${E.method} ${E.route} → ${E.status}</strong>
                                  <span>${bt(E.ts)}${E.duration_ms!=null?` · ${q(E.duration_ms)}`:""}</span>
                                </div>
                              `):o`<span class="hint">No API errors recorded.</span>`}
                        </div>
                      </div>
                      <div class="diag-block">
                        <h3>Tab &amp; session usage <em>${Number(i.starts||0)} sessions</em></h3>
                        <div class="diag-row"><span>Completed session time</span><strong>${q(i.total_ms)}</strong></div>
                        <div class="diag-row"><span>Average session</span><strong>${q(i.avg_ms)}</strong></div>
                        <div class="diag-list">
                          ${ke.length?ke.map(E=>o`
                                <div class="diag-row">
                                  <span>${E}</span>
                                  <strong>${Number(N[E]||0)} views · ${q(le[E]?.total_ms)}</strong>
                                </div>
                              `):o`<span class="hint">No tab usage recorded yet.</span>`}
                        </div>
                      </div>
                      <div class="diag-block">
                        <h3>Action failures <em>${Number(l.success||0)} ok · ${Number(l.failure||0)} failed</em></h3>
                        <div class="diag-list">
                          ${U.length?U.map(E=>o`
                                <div class="diag-row">
                                  <span>${E.name}</span>
                                  <strong>${Number(E.failure||0)} failed / ${Number(E.total||0)} · ${q(E.avg_ms)} avg</strong>
                                </div>
                              `):o`<span class="hint">No actions recorded yet.</span>`}
                        </div>
                        ${F.length?o`
                              <div class="diag-list">
                                ${F.slice(0,6).map(E=>o`
                                  <div class="diag-item">
                                    <strong>${E.name}: ${E.message||"failed"}</strong>
                                    <span>${bt(E.ts)}${E.duration_ms!=null?` · ${q(E.duration_ms)}`:""}</span>
                                  </div>
                                `)}
                              </div>
                            `:c}
                      </div>
                    </div>
                    <div class="diag-block">
                      <h3>Performance summary timings</h3>
                      <div class="diag-grid" style="margin:0">
                        <div class="diag-row"><span>API requests</span><strong>${q(d.api?.avg_ms)} avg · ${q(d.api?.max_ms)} max (${Number(d.api?.count||0)})</strong></div>
                        <div class="diag-row"><span>Client actions</span><strong>${q(d.actions?.avg_ms)} avg · ${q(d.actions?.max_ms)} max (${Number(d.actions?.count||0)})</strong></div>
                        <div class="diag-row"><span>Tab dwell</span><strong>${q(d.tabs?.avg_ms)} avg · ${q(d.tabs?.max_ms)} max (${Number(d.tabs?.count||0)})</strong></div>
                        <div class="diag-row"><span>Page load</span><strong>${Se?`${q(Se.duration_ms)} load · ${q(Se.ttfb_ms)} TTFB · ${q(Se.dom_ms)} DOM`:"—"}</strong></div>
                      </div>
                      ${Ot?o`
                            <div class="diag-note">
                              Performance sampler: ${p?.running?"running":"not running"} ·
                              ${Number(p?.status?.samples||0)} samples ·
                              today ${Number(We.runs||0)} run${Number(We.runs||0)===1?"":"s"} ·
                              avg CPU ${Y.cpu_pct!=null?Number(Y.cpu_pct).toFixed(1)+"%":"—"} ·
                              avg app RAM ${Y.rss_bytes!=null?R(Y.rss_bytes):"—"} ·
                              avg GPU ${Y.gpu_util!=null?Number(Y.gpu_util).toFixed(0)+"%":"—"} ·
                              avg KV ${Y.kv_cache_pct!=null?Number(Y.kv_cache_pct).toFixed(1)+"%":"—"}
                            </div>
                          `:o`<p class="hint">Performance tracking is off. Enable it in Settings → Performance to include sampler timings here.</p>`}
                    </div>
                    <p class="hint">
                      Stored events: ${Number(s.events||0)} · database ${R(Number(s.db_bytes||0))}${s.last_event_at?` · last event ${bt(s.last_event_at)}`:""}
                    </p>
                  `:c:o`<p class="hint">Local diagnostics are off. Enable them above and save settings to start collecting.</p>`}
      </section>
    `}_renderSystemSection(){const e=this.system;let t="—";if(e?.backups){const n=e.backups.runs||0,r=(e.backups.archives||0)+(e.backups.legacy||0);t=`${n} run${n===1?"":"s"} · ${r} snapshot${r===1?"":"s"} · ${R(e.backups.bytes||0)}`}const s=e?.paths?.data||"",a=e?.paths?.backups||"";return o`
      <section class="card settings-card" id="settings-system">
        <div class="card-head">
          <div>
            <h2>System</h2>
            <p class="muted">Version, local paths, and backup usage.</p>
          </div>
          <button
            class="btn btn-small btn-secondary"
            id="systemRefreshBtn"
            type="button"
            ?disabled=${this._busy("systemRefresh")}
            @click=${this._refreshSystem}
          >${I("refresh")}Refresh</button>
        </div>
        <div class="system-grid">
          <div class="system-row">
            <span>Version</span>
            <strong id="systemVersion">${e?.version||"—"}</strong>
          </div>
          <div class="system-row">
            <span>Backups</span>
            <strong id="systemBackups">${t}</strong>
          </div>
        </div>
        <label class="field">
          <span>Data folder</span>
          <div class="path-field">
            <input id="systemDataPath" readonly spellcheck="false" .value=${s}>
            <button
              class="icon-btn"
              type="button"
              aria-label="Copy data folder path"
              @click=${()=>this._copyField(s)}
            >${I("copy")}</button>
          </div>
        </label>
        <label class="field">
          <span>Backups folder</span>
          <div class="path-field">
            <input id="systemBackupsPath" readonly spellcheck="false" .value=${a}>
            <button
              class="icon-btn"
              type="button"
              aria-label="Copy backups folder path"
              @click=${()=>this._copyField(a)}
            >${I("copy")}</button>
          </div>
        </label>
      </section>
    `}_renderModal(){const e=this.modal;if(!e)return c;let t="",s="",a=c,n=c;return e.kind==="dirty-leave"||e.kind==="dirty-action"?(t="Unsaved settings",s="You have changes that have not been saved.",a=o`<p class="modal-text">Save them before leaving Settings, discard them, or stay here and keep editing.</p>`,n=o`
        <button class="btn btn-secondary" type="button" data-focus-cancel @click=${this._closeModal}>Cancel</button>
        <button
          class="btn btn-secondary"
          type="button"
          @click=${()=>this._dirtyDialogDiscard(e)}
        >Discard changes</button>
        <button
          class="btn btn-primary"
          type="button"
          ?disabled=${!!e.pending}
          @click=${()=>this._dirtyDialogSave(e)}
        >${e.pending?"Saving…":"Save & continue"}</button>
      `):e.kind==="confirm"?(t=e.title,a=o`<p class="modal-text">${e.text}</p>`,n=o`
        <button class="btn btn-secondary" type="button" data-focus-cancel @click=${this._closeModal}>Cancel</button>
        <button
          class="btn ${e.danger?"btn-danger":"btn-primary"}"
          type="button"
          ?disabled=${!!e.pending}
          @click=${this._confirmModalAction}
        >${e.pending?"Working…":e.confirm}</button>
      `):e.kind==="profile-name"?(t="Save model profile",a=o`
        <label class="field">
          <span>Profile name</span>
          <input
            type="text"
            data-modal-input
            spellcheck="false"
            placeholder="e.g. work-laptop"
            .value=${e.nameValue}
            @input=${r=>{const i=this.modal;i&&i.kind==="profile-name"&&(this.modal={...i,nameValue:r.target.value})}}
            @keydown=${r=>{r.key==="Enter"&&(r.preventDefault(),this._confirmProfileName())}}
          >
        </label>
        <p class="hint">
          Profiles fill the engine and model fields. They live in <code>data/model-profiles.json</code>,
          which git ignores.
        </p>
      `,n=o`
        <button class="btn btn-secondary" type="button" data-focus-cancel @click=${this._closeModal}>Cancel</button>
        <button
          class="btn btn-primary"
          type="button"
          ?disabled=${!!e.pending}
          @click=${this._confirmProfileName}
        >${e.pending?"Saving…":"Save profile"}</button>
      `):e.kind==="cli-preview"?(t="Command preview",s="The first handoff, with placeholders shell-quoted exactly as the runner does.",a=o`
        <pre class="code-block" id="commandPreview">${e.command}</pre>
        <p class="hint">
          This preview does not execute anything. The real command substitutes the full handoff
          contents for <code>{content}</code>.
        </p>
      `,n=o`<button class="btn btn-secondary" type="button" @click=${this._closeModal}>Close</button>`):e.kind==="llama-preview"?(t="Command preview",s="The llama-server command from the current Local llama.cpp settings.",a=o`
        <pre class="code-block" id="commandPreview">${e.command}</pre>
        ${e.missingBinary||e.missingModel?o`
              <p class="hint">
                ${e.missingBinary&&e.missingModel?"The llama-server binary and model paths are placeholders until you set them.":e.missingBinary?"The llama-server binary path is a placeholder until you set it.":"The model path is a placeholder until you set it."}
              </p>
            `:c}
        ${e.skipped.length?o`<p class="hint">
              This llama-server build does not support ${e.skipped.join(", ")}; those flags are
              omitted.
            </p>`:c}
        <p class="hint">
          This preview does not launch anything. Host, port, alias, and server-owned flags are
          included exactly as the app passes them.
        </p>
      `,n=o`<button class="btn btn-secondary" type="button" @click=${this._closeModal}>Close</button>`):e.kind==="backup-restore"&&(t="Restore snapshot?",s=e.snapshotName,a=o`
        <p class="modal-text">Restore this snapshot into your saved working directory?</p>
        <label class="field">
          <span>Target working directory</span>
          <input class="mono" .value=${e.workdir} readonly>
        </label>
        <div class="safety-note is-warning">
          ${I("alert")}<span>Files in the snapshot are overwritten. Files created after the snapshot and absent from it are left alone.</span>
        </div>
        <p class="hint">A pre-restore backup is created in <code>data/backups/</code> before anything is written.</p>
        <label class="backup-confirm">
          <input
            type="checkbox"
            id="restoreConfirm"
            .checked=${e.confirmChecked}
            @change=${r=>{const i=this.modal;i&&i.kind==="backup-restore"&&(this.modal={...i,confirmChecked:r.target.checked})}}
          >
          <span>I understand that this overwrites files in the working directory.</span>
        </label>
      `,n=o`
        <button class="btn btn-secondary" type="button" data-focus-cancel @click=${this._closeModal}>Cancel</button>
        <button
          class="btn btn-danger"
          type="button"
          ?disabled=${!e.confirmChecked||!!e.pending}
          @click=${this._confirmRestoreBackup}
        >${e.pending?"Restoring…":"Restore snapshot"}</button>
      `),o`
      <div
        class="modal-backdrop is-active"
        @mousedown=${r=>{r.target===r.currentTarget&&this._closeModal()}}
      >
        <div
          class="modal is-active"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modalTitle"
          aria-describedby=${de(s?"modalSub":void 0)}
          tabindex="-1"
        >
          <div class="modal-head">
            <div>
              <h2 id="modalTitle">${t}</h2>
              ${s?o`<p class="modal-sub" id="modalSub">${s}</p>`:c}
            </div>
            <button class="modal-close" type="button" aria-label="Close dialog" @click=${this._closeModal}>
              ${I("x")}
            </button>
          </div>
          <div class="modal-body" id="modalBody">${a}</div>
          <div class="modal-foot">${n}</div>
        </div>
      </div>
    `}render(){const e=this._isDirty(),t=this._engineOptions(),s=this._resolveEngine(t),a=[{id:"settings-engine",label:"Engine"},{id:"settings-workspace",label:"Workspace"},{id:"settings-data",label:"Data & backups"},{id:"settings-performance",label:"Performance"},{id:"settings-diagnostics",label:"Diagnostics"},{id:"settings-plugins",label:"Plugins"},{id:"settings-mcps",label:"MCPs"},{id:"settings-system",label:"System"}];return o`
      <div class="page-head">
        <div>
          <p class="eyebrow">Settings</p>
          <h1>Configuration</h1>
          <p class="page-sub">Choose how handoffs run, where files live, and what is backed up.</p>
        </div>
        <label class="field" style="min-width:220px">
          <span>Runner configuration</span>
          <select @change=${this._onRunnerChange}>
            ${this.runnerOptions.map(n=>o`<option value=${n.id} ?selected=${n.id===this.runnerId}>
                ${n.name}${n.is_default?" (global default)":""}
              </option>`)}
          </select>
        </label>
      </div>

      <nav class="settings-nav" aria-label="Settings categories" role="tablist">
        ${a.map(n=>o`
            <button
              type="button"
              role="tab"
              aria-selected=${this.activeSection===n.id?"true":"false"}
              class=${this.activeSection===n.id?"is-active":""}
              data-settings-jump=${n.id}
              @click=${()=>this._jumpTo(n.id)}
            >${n.label}</button>
          `)}
      </nav>

      ${this.loaded?this.loadError?o`
            <div class="app-error">
              ${I("alert")}
              <span>${this.loadError}</span>
              <button class="btn btn-small btn-secondary" type="button" @click=${()=>this._loadAll()}>Retry</button>
            </div>
          `:o`
            <form
              id="settingsForm"
              class="settings-grid"
              autocomplete="off"
              novalidate
              @submit=${this._onSubmit}
              @input=${this._onFormEvent}
              @change=${this._onFormEvent}
            >
              ${this._renderSavebar(e)}
              ${this.runnerIsDefault?c:o`
                    <div class="app-error" style="background:var(--surface-2);border:1px solid var(--border);color:var(--text);padding:10px 12px;border-radius:8px;">
                      <span>
                        Editing saved runner “${this.runnerOptions.find(n=>n.id===this.runnerId)?.name||this.runnerId}”.
                        Execution settings (engine, models, timeouts, approvals, llama.cpp, working folder) are stored on this runner.
                        Workspace import, backups, plugins, MCPs, performance, and system paths stay global.
                      </span>
                    </div>
                  `}
              ${this.activeSection==="settings-engine"?this._renderEngineSection(t,s):c}
              ${this.activeSection==="settings-workspace"?this._renderWorkspaceSection():c}
              ${this.activeSection==="settings-data"?this._renderDataSection():c}
              ${this.activeSection==="settings-performance"?this._renderPerformanceSection():c}
              ${this.activeSection==="settings-diagnostics"?this._renderDiagnosticsSection():c}
              ${this.activeSection==="settings-plugins"?this._renderPluginsSection():c}
              ${this.activeSection==="settings-mcps"?this._renderMcpsSection():c}
              ${this.activeSection==="settings-system"?this._renderSystemSection():c}
            </form>
          `:o`<div class="card"><p class="muted">Loading settings…</p></div>`}
      ${this._renderModal()}
    `}};$.styles=W`
    :host {
      display: block;
      max-width: 1140px;
      margin: 0 auto;
      padding: 0 28px 88px;
    }
    *, *::before, *::after { box-sizing: border-box; }
    [hidden] { display: none !important; }
    button { font: inherit; cursor: pointer; }
    h1, h2, h3, p { margin: 0; }
    code {
      font-family: var(--mono);
      font-size: 0.92em;
      background: var(--code-bg);
      padding: 1px 4px;
      border-radius: 4px;
    }
    .page-head {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 24px;
      padding: 30px 0 22px;
      flex-wrap: wrap;
    }
    .eyebrow {
      font-size: 11.5px;
      font-weight: 650;
      letter-spacing: 0.09em;
      text-transform: uppercase;
      color: var(--accent);
      margin-bottom: 7px;
    }
    .page-head h1 {
      font-size: 27px;
      line-height: 1.15;
      font-weight: 700;
      letter-spacing: -0.035em;
    }
    .page-sub {
      margin-top: 6px;
      font-size: 13px;
      color: var(--text-secondary);
      max-width: 720px;
    }
    .muted { color: var(--text-secondary); }
    .hint { color: var(--text-tertiary); font-size: 12.5px; line-height: 1.55; }
    .mono { font-family: var(--mono); font-size: 12.5px; }

    .settings-nav {
      position: sticky;
      top: 8px;
      z-index: 16;
      display: flex;
      gap: 5px;
      margin-bottom: 14px;
      padding: 6px;
      overflow-x: auto;
      scrollbar-width: none;
      background: color-mix(in srgb, var(--surface) 92%, transparent);
      border: 1px solid var(--border);
      border-radius: 13px;
      backdrop-filter: saturate(170%) blur(16px);
      -webkit-backdrop-filter: saturate(170%) blur(16px);
    }
    .settings-nav::-webkit-scrollbar { display: none; }
    .settings-nav button {
      flex: none;
      padding: 5px 11px;
      border: 0;
      border-radius: 8px;
      background: transparent;
      color: var(--text-secondary);
      font-size: 12px;
      font-weight: 600;
      white-space: nowrap;
    }
    .settings-nav button:hover { background: var(--surface-2); color: var(--text); }
    .settings-nav button.is-active { background: var(--accent-soft); color: var(--accent); }

    .settings-grid { display: grid; gap: 16px; grid-template-columns: minmax(0, 1fr); }
    .card {
      position: relative;
      background: var(--surface-raised);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      box-shadow: var(--shadow-sm);
      backdrop-filter: saturate(160%) blur(24px);
      -webkit-backdrop-filter: saturate(160%) blur(24px);
      padding: 24px;
    }
    .settings-card { padding: 26px; scroll-margin-top: 120px; }
    .card-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 18px;
      margin-bottom: 18px;
    }
    .card-head h2 { font-size: 19px; font-weight: 650; letter-spacing: -0.025em; }
    .card-head p { margin-top: 4px; font-size: 12.5px; }
    .card-foot {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-top: 16px;
      padding-top: 15px;
      border-top: 1px solid var(--border);
    }
    .settings-subhead {
      display: flex;
      align-items: baseline;
      gap: 8px;
      margin: 26px 0 12px;
      padding-top: 18px;
      border-top: 1px solid var(--border);
      font-size: 0.95rem;
    }
    .settings-subhead em {
      font-style: normal;
      font-weight: 500;
      font-size: 0.78rem;
      color: var(--muted, var(--text-secondary));
    }
    .settings-subhead + .field-grid,
    .settings-subhead + .field { margin-top: 0; }
    .settings-card > .field + .field,
    .field-grid + .field,
    .field + .field-grid,
    .note + .field,
    .field-row + .field { margin-top: 14px; }

    .settings-savebar {
      position: sticky;
      top: 62px;
      z-index: 20;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 18px;
      padding: 11px 14px;
      border: 1px solid var(--border);
      border-radius: 15px;
      background: var(--surface);
      box-shadow: var(--shadow-md);
      backdrop-filter: saturate(170%) blur(20px);
      -webkit-backdrop-filter: saturate(170%) blur(20px);
      min-height: 40px;
      transition: opacity 0.2s ease, transform 0.2s ease;
      visibility: visible;
      opacity: 1;
    }
    .settings-savebar.hidden {
      visibility: hidden;
      opacity: 0;
      transform: translateY(-10px);
      height: 0;
      padding: 0;
      border: none;
      box-shadow: none;
    }
    .settings-savebar.is-dirty { border-color: color-mix(in srgb, var(--amber) 38%, var(--border)); }
    .settings-savebar-actions { display: flex; gap: 8px; flex: none; }
    .save-state { font-size: 11.5px; color: var(--text-secondary); }
    .save-state.is-dirty { color: var(--amber); }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      height: 40px;
      padding: 0 19px;
      border: 0;
      border-radius: 999px;
      font-size: 13.5px;
      font-weight: 600;
      letter-spacing: -0.01em;
      white-space: nowrap;
      transition: background 0.2s var(--ease), color 0.2s var(--ease),
        transform 0.15s var(--ease), box-shadow 0.2s var(--ease), opacity 0.2s;
      outline: none;
    }
    .btn svg { width: 15px; height: 15px; flex: none; }
    .btn:active { transform: scale(0.97); }
    .btn:focus-visible { box-shadow: 0 0 0 4px var(--accent-soft); }
    .btn:disabled { opacity: 0.38; pointer-events: none; }
    .btn-primary {
      background: var(--brand-gradient);
      color: var(--brand-surface);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.12), 0 6px 18px rgba(16, 185, 129, 0.24);
    }
    .btn-primary:hover { filter: brightness(1.07); }
    .btn-secondary { background: rgba(120, 120, 128, 0.13); color: var(--text); }
    .btn-secondary:hover { background: rgba(120, 120, 128, 0.2); }
    :host-context([data-theme="dark"]) .btn-secondary { background: rgba(255, 255, 255, 0.11); }
    .btn-danger { background: var(--red-soft); color: var(--red); }
    .btn-danger:hover { background: rgba(255, 59, 48, 0.2); }
    .btn-small { height: 32px; padding: 0 13px; font-size: 12.5px; }
    .icon-btn {
      width: 34px;
      height: 34px;
      display: inline-grid;
      place-items: center;
      padding: 0;
      border: 0;
      border-radius: 50%;
      background: transparent;
      color: var(--text-secondary);
      transition: background 0.18s var(--ease), color 0.18s var(--ease);
      outline: none;
      flex: none;
    }
    .icon-btn svg { width: 17px; height: 17px; }
    .icon-btn:hover { background: rgba(120, 120, 128, 0.13); color: var(--text); }
    .icon-btn:focus-visible { box-shadow: 0 0 0 3px var(--accent-soft); }
    .link-btn {
      border: 0;
      background: none;
      padding: 0;
      color: var(--accent);
      font-size: 12.5px;
      font-weight: 550;
      border-radius: 4px;
    }
    .link-btn:hover { opacity: 0.72; }

    .engine-picker {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 9px;
      margin-bottom: 22px;
    }
    .engine-option {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 3px;
      padding: 13px 14px 14px;
      text-align: left;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 15px;
      color: var(--text);
      transition: border-color 0.2s, background 0.2s, transform 0.15s, box-shadow 0.2s;
      min-height: 108px;
    }
    .engine-option:hover { border-color: var(--border-strong); box-shadow: var(--shadow-sm); }
    .engine-option:active { transform: scale(0.99); }
    .engine-option:focus-visible { outline: none; box-shadow: 0 0 0 4px var(--accent-soft); }
    .engine-option.is-selected { border-color: var(--accent); background: var(--accent-soft); box-shadow: 0 0 0 0.5px var(--accent); }
    .engine-option:disabled { opacity: 0.45; cursor: not-allowed; }
    .engine-option-icon {
      display: grid;
      place-items: center;
      width: 27px;
      height: 27px;
      border-radius: 8px;
      background: var(--surface-2);
      color: var(--text-secondary);
      margin-bottom: 5px;
    }
    .engine-option.is-selected .engine-option-icon { background: var(--accent); color: var(--accent-ink); }
    .engine-option-icon svg { width: 15px; height: 15px; }
    .engine-option strong { font-size: 13px; font-weight: 650; letter-spacing: -0.012em; }
    .engine-option small { font-size: 11px; line-height: 1.42; color: var(--text-tertiary); }
    .engine-panel { padding-top: 2px; }
    .engine-panel + .engine-panel { border-top: 1px solid var(--border); margin-top: 20px; padding-top: 20px; }
    .engine-description { margin-top: 6px; font-size: 12px; color: var(--text-secondary); }

    .field { display: flex; flex-direction: column; gap: 7px; min-width: 0; }
    .field > span {
      display: flex;
      align-items: baseline;
      gap: 6px;
      font-size: 12px;
      font-weight: 600;
      color: var(--text-secondary);
      letter-spacing: -0.005em;
      flex-wrap: wrap;
    }
    .field > span em { font-style: normal; font-weight: 500; font-size: 11px; color: var(--text-tertiary); }
    .field input, .field textarea, .field select {
      width: 100%;
      border: 1px solid var(--border);
      background: var(--surface);
      border-radius: 10px;
      padding: 0 12px;
      height: 39px;
      font: inherit;
      font-size: 13px;
      letter-spacing: -0.005em;
      outline: none;
      transition: border-color 0.18s, box-shadow 0.18s, background 0.18s;
      color: var(--text);
    }
    .field textarea { height: auto; min-height: 78px; padding: 10px 12px; resize: vertical; line-height: 1.5; }
    .field input::placeholder, .field textarea::placeholder { color: var(--text-tertiary); }
    .field input:focus, .field textarea:focus, .field select:focus {
      border-color: var(--accent);
      box-shadow: 0 0 0 3.5px var(--accent-soft);
    }
    .field input:disabled { opacity: 0.5; }
    .field-row { display: flex; align-items: flex-end; gap: 10px; margin-top: 14px; }
    .field-row .field { flex: 1; }
    .field-button { margin-bottom: 0; flex: none; height: 39px; }
    .model-profile-actions { display: flex; align-items: center; gap: 10px; margin-top: 8px; }
    .field-grid { display: grid; gap: 12px; margin-top: 14px; }
    .field-grid.two { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .field-grid.three { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .field-hint { font-size: 10.5px; color: var(--text-tertiary); }
    .inline-actions { display: flex; gap: 8px; margin-top: 12px; flex-wrap: wrap; }

    .switch-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 22px;
      padding: 14px 0;
      margin-top: 6px;
      border-top: 1px solid var(--border);
    }
    .switch-row.compact { margin-top: 0; padding: 0; border-top: 0; min-height: 72px; }
    .switch-row strong { display: block; font-size: 12.5px; font-weight: 600; letter-spacing: -0.005em; }
    .switch-row p { margin-top: 2px; font-size: 11.5px; line-height: 1.45; color: var(--text-secondary); }
    .switch-row.compact p { margin-top: 2px; }
    .switch-row-compact { align-items: flex-start; }
    .switch-row-compact > .switch { margin-top: 2px; }
    .switch { position: relative; display: inline-flex; flex: none; width: 42px; height: 26px; cursor: pointer; }
    .switch input {
      position: absolute; inset: 0; width: 100%; height: 100%; margin: 0;
      opacity: 0; cursor: pointer; z-index: 1;
    }
    .switch > span {
      position: relative; width: 42px; height: 26px; border-radius: 999px;
      background: rgba(120, 120, 128, 0.3);
      transition: background 0.24s var(--ease);
      pointer-events: none;
    }
    :host-context([data-theme="dark"]) .switch > span { background: rgba(120, 120, 128, 0.42); }
    .switch > span::after {
      content: ""; position: absolute; top: 2px; left: 2px; width: 22px; height: 22px;
      border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.22);
      transition: transform 0.24s var(--spring);
    }
    .switch input:checked + span { background: var(--switch-on); }
    .switch input:checked + span::after { transform: translateX(16px); }
    .switch input:focus-visible + span { box-shadow: 0 0 0 4px var(--accent-soft); }
    .switch input[name="opencode_auto"]:checked + span { background: var(--amber-bright); }

    .note {
      margin-top: 16px;
      padding: 12px 14px;
      border-radius: 12px;
      background: var(--surface-2);
      border: 1px solid var(--border);
      font-size: 11.5px;
      line-height: 1.55;
      color: var(--text-secondary);
    }
    .note code { font-size: 10.5px; }
    .chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
    .chip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      height: 26px;
      padding: 0 10px;
      border: 1px solid var(--border);
      border-radius: 999px;
      background: var(--surface);
      color: var(--text-secondary);
      font-size: 11px;
      font-weight: 550;
      transition: border-color 0.18s, background 0.18s, color 0.18s;
    }
    .chip:hover { border-color: var(--accent); color: var(--accent); background: var(--accent-soft); }
    .chip .dot { width: 5px; height: 5px; border-radius: 50%; background: var(--green-bright); }
    .chip.is-muted { background: transparent; color: var(--text-tertiary); }

    .safety-note {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      margin-top: 10px;
      padding: 9px 11px;
      border-radius: 10px;
      background: var(--surface-2);
      border: 1px solid var(--border);
      color: var(--text-secondary);
      font-size: 11px;
      line-height: 1.45;
    }
    .safety-note svg { width: 14px; height: 14px; flex: none; margin-top: 1px; }
    .safety-note.is-warning { color: var(--amber); background: var(--amber-soft); border-color: transparent; }
    .safety-note.is-ok { color: var(--text-secondary); background: var(--green-soft); border-color: transparent; }

    .advanced {
      margin-top: 16px;
      padding: 12px 14px;
      border: 1px solid var(--border);
      border-radius: 12px;
      background: var(--surface-2);
    }
    .advanced summary { cursor: pointer; font-size: 12px; font-weight: 600; color: var(--text-secondary); list-style: none; }
    .advanced summary::-webkit-details-marker { display: none; }
    .advanced summary::before {
      content: "";
      display: inline-block;
      width: 6px;
      height: 6px;
      margin: 0 8px 2px 2px;
      border-right: 1.5px solid var(--text-tertiary);
      border-bottom: 1.5px solid var(--text-tertiary);
      transform: rotate(-45deg);
      transition: transform 0.15s;
    }
    .advanced[open] summary::before { transform: rotate(45deg); }
    .advanced .field, .advanced .field-grid { margin-top: 12px; }

    .status-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--text-tertiary);
      flex: none;
      transition: background 0.25s, box-shadow 0.25s;
    }
    .status-dot.is-running { background: var(--green-bright); box-shadow: 0 0 0 3px var(--green-soft); }
    .status-dot.is-loading { background: var(--amber-bright); box-shadow: 0 0 0 3px var(--amber-soft); animation: pulse 1.4s infinite; }
    .status-dot.is-error { background: var(--red-bright); box-shadow: 0 0 0 3px var(--red-soft); }
    @keyframes pulse { 50% { opacity: 0.55; } }

    .toolchain-card {
      margin-bottom: 16px;
      padding: 13px 14px;
      border: 1px solid var(--border);
      border-radius: 14px;
      background: var(--surface-2);
    }
    .toolchain-main { display: flex; align-items: flex-start; gap: 10px; min-width: 0; }
    .toolchain-main .status-dot { margin-top: 6px; flex: none; }
    .toolchain-main strong { display: block; font-size: 12.5px; font-weight: 650; }
    .toolchain-main p { margin-top: 2px; font-size: 11px; overflow-wrap: anywhere; color: var(--text-secondary); }
    .toolchain-actions { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; margin-top: 11px; }
    .toolchain-actions select {
      min-width: 0;
      flex: 1 1 220px;
      height: 32px;
      padding: 0 9px;
      border: 1px solid var(--border);
      border-radius: 9px;
      background: var(--surface);
      color: var(--text);
      font: inherit;
      font-size: 11.5px;
    }
    .download-progress {
      height: 7px;
      margin-top: 11px;
      overflow: hidden;
      border-radius: 99px;
      background: rgba(120, 120, 128, 0.18);
    }
    .download-progress-fill {
      width: 0;
      height: 100%;
      border-radius: inherit;
      background: var(--brand-gradient);
      transition: width 0.35s var(--spring);
    }
    .llama-status-card {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 18px;
      margin-top: 16px;
      padding: 13px 14px;
      border: 1px solid var(--border);
      border-radius: 13px;
      background: var(--surface);
    }
    .llama-status-main { display: flex; align-items: flex-start; gap: 10px; min-width: 0; }
    .llama-status-main .status-dot { margin-top: 6px; }
    .llama-status-main strong { display: block; font-size: 12.5px; font-weight: 650; }
    .llama-status-main p { font-size: 11px; line-height: 1.45; overflow-wrap: anywhere; color: var(--text-secondary); }
    .head-actions { display: flex; align-items: center; gap: 4px; flex: none; }
    .workspace-import-backups { display: grid; gap: 8px; margin-top: 12px; }
    .workspace-backup {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 9px 11px;
      border: 1px solid var(--border);
      border-radius: 11px;
      background: var(--surface);
      font-size: 11.5px;
    }
    .workspace-backup-main { flex: 1; min-width: 0; }
    .workspace-backup strong { display: block; overflow-wrap: anywhere; }
    .workspace-backup span { color: var(--text-secondary); }
    .workspace-backup button { flex: none; }

    .data-browser { margin-top: 18px; border: 1px solid var(--border); border-radius: var(--radius-sm); overflow: hidden; }
    .data-browser-toggle {
      display: flex;
      align-items: center;
      gap: 9px;
      width: 100%;
      padding: 11px 13px;
      border: 0;
      background: var(--surface-2);
      color: var(--text);
      text-align: left;
      font-size: 12.5px;
    }
    .data-browser-toggle:hover { background: var(--surface); }
    .data-browser-title { font-weight: 650; flex: none; }
    .data-browser-toggle .muted {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: 11px;
    }
    .data-browser-chevron { margin-left: auto; flex: none; display: grid; place-items: center; color: var(--text-tertiary); transition: transform 0.15s; }
    .data-browser-chevron svg { width: 14px; height: 14px; }
    .data-browser-toggle[aria-expanded="true"] .data-browser-chevron { transform: rotate(180deg); }
    .data-browser-body { padding: 12px 13px 14px; border-top: 1px solid var(--border); }
    .backups-error {
      margin-bottom: 12px;
      padding: 10px 12px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: color-mix(in srgb, var(--red) 10%, var(--surface-2));
      color: var(--red);
      font-size: 12px;
    }
    .backups-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
      max-height: min(55vh, 460px);
      overflow-y: auto;
      padding-right: 4px;
      scrollbar-width: thin;
      overscroll-behavior: contain;
    }
    .backups-list > * { flex: none; }
    .backup-run {
      border: 1px solid var(--border);
      border-radius: 12px;
      background: var(--surface-2);
      overflow: hidden;
    }
    .backup-run.has-selection { border-color: color-mix(in srgb, var(--accent) 45%, var(--border)); }
    .backup-run-head { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; padding: 10px 12px; }
    .backup-run-toggle {
      display: flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
      padding: 0;
      border: 0;
      background: none;
      color: var(--text);
      font-size: 12.5px;
      font-weight: 600;
    }
    .backup-run-toggle svg { width: 14px; height: 14px; flex: none; color: var(--text-tertiary); transition: transform 0.15s; }
    .backup-run-toggle.is-collapsed svg { transform: rotate(-90deg); }
    .backup-run-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .backup-run-meta {
      display: flex;
      align-items: center;
      gap: 6px 12px;
      flex-wrap: wrap;
      min-width: 0;
      font-size: 10.5px;
      color: var(--text-tertiary);
      font-variant-numeric: tabular-nums;
    }
    .backup-run-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-left: auto; }
    .backup-snapshots { border-top: 1px solid var(--border); padding: 4px 12px 10px; }
    .backup-snapshot-row {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      padding: 8px 0;
      border-bottom: 1px solid color-mix(in srgb, var(--border) 65%, transparent);
    }
    .backup-snapshot-row:last-of-type { border-bottom: 0; }
    .backup-check-wrap { display: flex; align-items: center; flex: none; }
    .backup-check-wrap input { width: 15px; height: 15px; accent-color: var(--accent); }
    .backup-snapshot-main { display: flex; flex-direction: column; gap: 2px; flex: 1 1 180px; min-width: 0; }
    .backup-snapshot-name { font-family: var(--mono); font-size: 11.5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .backup-snapshot-meta { font-size: 10.5px; color: var(--text-tertiary); font-variant-numeric: tabular-nums; }
    .backup-badge {
      flex: none;
      padding: 2px 7px;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: var(--surface);
      font-size: 9.5px;
      font-weight: 600;
      color: var(--text-secondary);
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    .backup-badge.is-current { border-color: color-mix(in srgb, var(--accent) 45%, var(--border)); color: var(--accent); }
    .backup-snapshot-actions { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
    .backup-run-foot { display: flex; justify-content: flex-end; padding-top: 8px; }
    .backup-confirm {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      margin-top: 14px;
      font-size: 12px;
      color: var(--text-secondary);
    }
    .backup-confirm input { margin-top: 2px; accent-color: var(--accent); }
    .backup-restore-note { margin-top: 14px; }
    .empty { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 18px; text-align: center; color: var(--text-secondary); }
    .empty.compact { padding: 10px; font-size: 12px; }
    .empty-icon { display: grid; place-items: center; color: var(--text-tertiary); }
    .empty-icon svg { width: 22px; height: 22px; }
    .empty h3 { font-size: 13px; }
    .empty p { font-size: 11.5px; color: var(--text-tertiary); }

    .perf-track-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 22px; }
    .system-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; margin-bottom: 14px; }
    .system-row { min-width: 0; padding: 10px 12px; border-radius: 11px; background: var(--surface-2); border: 1px solid var(--border); }
    .system-row span { display: block; font-size: 9.5px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-tertiary); }
    .system-row strong { display: block; margin-top: 2px; font-size: 11.5px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .diag-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin: 12px 0; }
    .diag-block { border: 1px solid var(--border); border-radius: 10px; padding: 12px; background: var(--surface); display: grid; gap: 8px; }
    .diag-block h3 { margin: 0; font-size: 12.5px; font-weight: 650; }
    .diag-block h3 em { font-style: normal; font-weight: 450; color: var(--text-tertiary); font-size: 11px; }
    .diag-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; font-size: 11.5px; }
    .diag-row span { color: var(--text-tertiary); }
    .diag-row strong { font-weight: 600; }
    .diag-statuses { display: flex; flex-wrap: wrap; gap: 6px; }
    .diag-status { padding: 3px 7px; border-radius: 6px; background: var(--surface-2); border: 1px solid var(--border); font-size: 11px; font-family: var(--mono); }
    .diag-status.is-bad { color: var(--red); border-color: var(--red-soft); background: var(--red-soft); }
    .diag-list { display: grid; gap: 5px; max-height: 210px; overflow: auto; }
    .diag-item { display: grid; gap: 2px; padding: 6px 8px; border-radius: 7px; background: var(--surface-2); font-size: 11px; overflow-wrap: anywhere; }
    .diag-item strong { font-size: 11px; }
    .diag-item span { color: var(--text-tertiary); }
    .diag-note { font-size: 11.5px; color: var(--text-secondary); line-height: 1.5; padding: 10px 12px; border-radius: 9px; background: var(--surface-2); border: 1px solid var(--border); }
    .path-field { display: flex; align-items: center; gap: 6px; }
    .path-field input { font-family: var(--mono); font-size: 11.5px; }
    .path-field .icon-btn { flex: none; }

    .plugins-card { margin-bottom: 16px; padding: 18px 20px; }
    .plugins-card .card-head { margin-bottom: 12px; }
    .plugins-card .card-head h2 { font-size: 16px; }
    .plugin-list { display: flex; flex-direction: column; gap: 7px; }
    .plugin-row { padding: 11px 12px; border: 1px solid var(--border); border-radius: 12px; background: var(--surface); }
    .plugin-row.is-disabled { opacity: 0.78; }
    .plugin-row.is-error { border-color: var(--red-soft); background: var(--red-soft); }
    .plugin-head { display: flex; align-items: center; gap: 12px; }
    .plugin-icon {
      display: grid;
      place-items: center;
      flex: none;
      width: 34px;
      height: 34px;
      border-radius: 10px;
      background: var(--surface-2);
      color: var(--text-secondary);
    }
    .plugin-icon svg { width: 17px; height: 17px; }
    .plugin-main { min-width: 0; flex: 1; }
    .plugin-name-row { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; min-width: 0; }
    .plugin-name-row strong { font-size: 13px; font-weight: 650; letter-spacing: -0.01em; }
    .plugin-main p { margin-top: 2px; font-size: 11px; color: var(--text-tertiary); overflow-wrap: anywhere; }
    .plugin-main .link-btn { margin-top: 4px; }
    .plugin-error { display: flex; align-items: flex-start; gap: 5px; color: var(--red); font-weight: 600; }
    .plugin-error svg { flex: none; width: 12px; height: 12px; margin-top: 1px; }
    .plugin-badge {
      display: inline-flex;
      align-items: center;
      height: 18px;
      padding: 0 6px;
      border-radius: 999px;
      background: var(--surface-2);
      color: var(--text-tertiary);
      font-size: 9px;
      font-weight: 650;
      text-transform: uppercase;
      letter-spacing: 0.03em;
    }
    .plugin-badge.is-muted { opacity: 0.7; }
    .plugin-badge.is-error { color: var(--red); background: var(--red-soft); }
    .plugin-actions { display: flex; align-items: center; gap: 7px; flex: none; }
    .plugins-hint { margin-top: 4px; }
    .plugin-config {
      margin-top: 10px;
      padding: 12px;
      border-top: 1px solid var(--border);
      background: var(--surface-2);
      border-radius: 0 0 8px 8px;
    }
    .plugin-config-form { display: flex; flex-direction: column; gap: 13px; }
    .plugin-config .inline-actions { margin-top: 12px; }
    .plugin-config .spacer { flex: 1; }
    .plugin-probe.is-error { color: var(--red); }
    .app-error {
      display: flex;
      align-items: center;
      gap: 10px;
      margin: 20px 0 0;
      padding: 12px 14px;
      border: 1px solid var(--red-soft);
      background: var(--red-soft);
      color: var(--red);
      border-radius: 13px;
      font-size: 12.5px;
      font-weight: 550;
    }
    .app-error svg { width: 17px; height: 17px; flex: none; }
    .app-error .btn { margin-left: auto; flex: none; }

    .info-dot {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex: none;
      width: 18px;
      height: 18px;
      margin-left: 6px;
      padding: 0;
      border: 1px solid var(--border-strong);
      border-radius: 50%;
      background: transparent;
      color: var(--text-secondary);
      font-size: 11px;
      font-style: italic;
      font-weight: 700;
      line-height: 1;
      cursor: help;
      vertical-align: middle;
      position: relative;
    }
    .info-dot:hover, .info-dot:focus-visible { border-color: var(--accent); color: var(--accent); outline: none; }
    .info-dot:focus-visible { box-shadow: 0 0 0 2px var(--accent-soft); }
    .info-dot::after {
      content: attr(data-hint);
      position: absolute;
      bottom: calc(100% + 8px);
      left: 50%;
      transform: translateX(-50%);
      width: max-content;
      max-width: 240px;
      padding: 6px 10px;
      border-radius: 8px;
      background: var(--text);
      color: var(--surface);
      font-size: 12px;
      font-style: normal;
      font-weight: 400;
      line-height: 1.4;
      text-align: left;
      white-space: normal;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.15s ease;
      z-index: 60;
    }
    .info-dot:hover::after, .info-dot:focus-visible::after { opacity: 1; }

    .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 100;
      display: grid;
      place-items: center;
      padding: 24px;
      background: rgba(0, 0, 0, 0.28);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
    }
    .modal {
      width: min(620px, 100%);
      max-height: min(86vh, 860px);
      display: flex;
      flex-direction: column;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 24px;
      box-shadow: var(--shadow-lg);
      overflow: hidden;
      outline: none;
    }
    .modal-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 20px;
      padding: 22px 24px 0;
      flex: none;
    }
    .modal-head h2 { font-size: 19px; font-weight: 650; letter-spacing: -0.03em; line-height: 1.25; }
    .modal-sub { margin-top: 4px; font-size: 12px; color: var(--text-secondary); }
    .modal-close {
      width: 30px;
      height: 30px;
      display: grid;
      place-items: center;
      border: 0;
      border-radius: 50%;
      background: rgba(120, 120, 128, 0.13);
      color: var(--text-secondary);
      flex: none;
    }
    .modal-close:hover { background: rgba(120, 120, 128, 0.22); color: var(--text); }
    .modal-close svg { width: 14px; height: 14px; }
    .modal-body { padding: 20px 24px 6px; overflow-y: auto; flex: 1; min-height: 0; }
    .modal-body .field { margin-bottom: 14px; }
    .modal-foot { display: flex; align-items: center; justify-content: flex-end; flex-wrap: wrap; gap: 9px; padding: 16px 24px 20px; flex: none; }
    .modal p.modal-text { font-size: 13.5px; line-height: 1.6; color: var(--text-secondary); margin-bottom: 12px; }
    .code-block {
      margin: 0 0 10px;
      max-height: 52vh;
      overflow: auto;
      padding: 16px;
      border-radius: 13px;
      background: var(--surface-2);
      border: 1px solid var(--border);
      font-family: var(--mono);
      font-size: 12px;
      line-height: 1.6;
      white-space: pre-wrap;
      word-break: break-word;
      color: var(--text);
    }

    @media (max-width: 760px) {
      :host { padding: 0 14px 64px; }
      .page-head { align-items: flex-start; flex-direction: column; gap: 14px; padding: 22px 0 18px; }
      .page-head h1 { font-size: 24px; }
      .field-grid.two, .field-grid.three, .perf-track-grid, .system-grid, .diag-grid { grid-template-columns: minmax(0, 1fr); }
      .plugin-head { align-items: flex-start; flex-wrap: wrap; }
      .plugin-main { flex: 1 1 calc(100% - 50px); }
      .plugin-actions { width: 100%; justify-content: flex-end; padding-top: 6px; border-top: 1px solid var(--border); }
      .backup-run-actions { margin-left: 0; }
      .backup-snapshot-main { flex-basis: 100%; order: 3; }
      .backup-snapshot-actions { width: 100%; order: 4; }
      .info-dot::after {
        position: fixed;
        bottom: auto;
        top: 12px;
        left: 12px;
        right: 12px;
        transform: none;
        max-width: none;
      }
    }
  `;_([m()],$.prototype,"schema",2);_([m()],$.prototype,"loaded",2);_([m()],$.prototype,"loadError",2);_([m()],$.prototype,"values",2);_([m()],$.prototype,"meta",2);_([m()],$.prototype,"savedValues",2);_([m()],$.prototype,"detected",2);_([m()],$.prototype,"llama",2);_([m()],$.prototype,"sandbox",2);_([m()],$.prototype,"gpu",2);_([m()],$.prototype,"pluginList",2);_([m()],$.prototype,"pluginErrors",2);_([m()],$.prototype,"system",2);_([m()],$.prototype,"modelProfiles",2);_([m()],$.prototype,"selectedProfile",2);_([m()],$.prototype,"opencodeModels",2);_([m()],$.prototype,"opencodeAuth",2);_([m()],$.prototype,"opencodeTotal",2);_([m()],$.prototype,"opencodeError",2);_([m()],$.prototype,"opencodeLoading",2);_([m()],$.prototype,"apiModels",2);_([m()],$.prototype,"ggufModels",2);_([m()],$.prototype,"installOptions",2);_([m()],$.prototype,"installer",2);_([m()],$.prototype,"llamaVariant",2);_([m()],$.prototype,"llamaInstallOptionsError",2);_([m()],$.prototype,"workspaceImport",2);_([m()],$.prototype,"workspaceRepoUrl",2);_([m()],$.prototype,"workspaceRepoBranch",2);_([m()],$.prototype,"backups",2);_([m()],$.prototype,"backupsError",2);_([m()],$.prototype,"backupsOpen",2);_([m()],$.prototype,"collapsedBackupRuns",2);_([m()],$.prototype,"backupChecks",2);_([m()],$.prototype,"engineCollapsed",2);_([m()],$.prototype,"pluginsCollapsed",2);_([m()],$.prototype,"openPluginPanels",2);_([m()],$.prototype,"pluginDrafts",2);_([m()],$.prototype,"pluginProbeLines",2);_([m()],$.prototype,"pending",2);_([m()],$.prototype,"modal",2);_([m()],$.prototype,"activeSection",2);_([G({type:String})],$.prototype,"initialSection",2);_([m()],$.prototype,"runnerId",2);_([m()],$.prototype,"runnerOptions",2);_([m()],$.prototype,"runnerIsDefault",2);_([m()],$.prototype,"diagnostics",2);_([m()],$.prototype,"diagnosticsLoading",2);_([m()],$.prototype,"diagnosticsError",2);$=_([V("settings-panel")],$);var Ci=Object.getOwnPropertyDescriptor,Pi=(e,t,s,a)=>{for(var n=a>1?void 0:a?Ci(t,s):t,r=e.length-1,i;r>=0;r--)(i=e[r])&&(n=i(n)||n);return n};let ps=class extends O{render(){return o`<div>SettingsSection – TODO</div>`}};ps.styles=W`
    :host { display:block; }
  `;ps=Pi([V("settings-section")],ps);var Ri=Object.getOwnPropertyDescriptor,Di=(e,t,s,a)=>{for(var n=a>1?void 0:a?Ri(t,s):t,r=e.length-1,i;r>=0;r--)(i=e[r])&&(n=i(n)||n);return n};let us=class extends O{render(){return o``}};us.styles=W`
    :host { display:block; }
  `;us=Di([V("modal-dialog")],us);var Mi=Object.defineProperty,Li=Object.getOwnPropertyDescriptor,ka=(e,t,s,a)=>{for(var n=a>1?void 0:a?Li(t,s):t,r=e.length-1,i;r>=0;r--)(i=e[r])&&(n=(a?i(t,s,n):i(n))||n);return a&&n&&Mi(t,s,n),n};let Et=class extends O{constructor(){super(...arguments),this.messages=[],this.nextId=1,this._onSessionExpired=()=>{this.messages=[]},this._onToast=e=>{if(document.documentElement.dataset.sessionExpired==="1")return;const t=e.detail?.message;if(!t)return;const s=["success","error","info"].includes(String(e.detail?.type))?String(e.detail.type):"info",a=this.nextId++,n={id:a,message:String(t),type:s};this.messages=[...this.messages.slice(-3),n],window.setTimeout(()=>{this.messages=this.messages.filter(r=>r.id!==a)},s==="error"?4500:3200)}}connectedCallback(){super.connectedCallback(),window.addEventListener("toast",this._onToast),window.addEventListener("session-expired",this._onSessionExpired)}disconnectedCallback(){window.removeEventListener("toast",this._onToast),window.removeEventListener("session-expired",this._onSessionExpired),super.disconnectedCallback()}render(){return o`
      ${this.messages.map(e=>o`
        <div class="toast is-${e.type}" role=${e.type==="error"?"alert":"status"}>
          <span class="dot" aria-hidden="true"></span>
          <span class="message">${e.message}</span>
        </div>
      `)}
    `}};Et.styles=W`
    :host { position:fixed; top:16px; left:50%; transform:translateX(-50%); z-index:1000; display:flex; flex-direction:column; align-items:center; gap:8px; pointer-events:none; width:min(440px, calc(100vw - 32px)); }
    .toast { pointer-events:auto; max-width:100%; display:flex; align-items:flex-start; gap:8px; background:var(--surface, var(--bg)); color:var(--text); border:1px solid var(--border); border-radius:10px; padding:9px 12px; box-shadow:var(--shadow-md, 0 4px 12px rgba(0,0,0,.15)); font-size:13px; line-height:1.4; opacity:0; transform:translateY(-8px); animation: in .2s var(--ease, ease) forwards; }
    .toast.is-success { border-color:rgba(52,199,89,.35); }
    .toast.is-error { border-color:rgba(255,59,48,.4); color:var(--red, #d70015); }
    .toast.is-info { border-color:var(--border-strong, var(--border)); }
    .dot { width:7px; height:7px; border-radius:50%; margin-top:5px; flex:none; background:var(--accent); }
    .toast.is-success .dot { background:var(--green, #248a3d); }
    .toast.is-error .dot { background:var(--red, #d70015); }
    .toast.is-info .dot { background:var(--live, #0e7490); }
    .message { overflow-wrap:anywhere; }
    @keyframes in { to { opacity:1; transform:translateY(0); } }
  `;ka([m()],Et.prototype,"messages",2);Et=ka([V("toast-notif")],Et);(function(){try{const t=localStorage.getItem("theme"),s=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches,a=t||(s?"dark":"light");document.documentElement.setAttribute("data-theme",a)}catch{}})();rn();Vn(ue);Ar(ue);hi(ue);ue.connect();
