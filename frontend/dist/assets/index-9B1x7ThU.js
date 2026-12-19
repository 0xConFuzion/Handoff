(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function s(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(n){if(n.ep)return;n.ep=!0;const i=s(n);fetch(n.href,i)}})();/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const St=globalThis,ks=St.ShadowRoot&&(St.ShadyCSS===void 0||St.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ss=Symbol(),Bs=new WeakMap;let fa=class{constructor(t,s,a){if(this._$cssResult$=!0,a!==Ss)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=s}get styleSheet(){let t=this.o;const s=this.t;if(ks&&t===void 0){const a=s!==void 0&&s.length===1;a&&(t=Bs.get(s)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),a&&Bs.set(s,t))}return t}toString(){return this.cssText}};const Ka=e=>new fa(typeof e=="string"?e:e+"",void 0,Ss),Z=(e,...t)=>{const s=e.length===1?e[0]:t.reduce((a,n,i)=>a+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+e[i+1],e[0]);return new fa(s,e,Ss)},Qa=(e,t)=>{if(ks)e.adoptedStyleSheets=t.map(s=>s instanceof CSSStyleSheet?s:s.styleSheet);else for(const s of t){const a=document.createElement("style"),n=St.litNonce;n!==void 0&&a.setAttribute("nonce",n),a.textContent=s.cssText,e.appendChild(a)}},Fs=ks?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let s="";for(const a of t.cssRules)s+=a.cssText;return Ka(s)})(e):e;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:Ja,defineProperty:Ya,getOwnPropertyDescriptor:Xa,getOwnPropertyNames:Za,getOwnPropertySymbols:en,getPrototypeOf:tn}=Object,Tt=globalThis,Us=Tt.trustedTypes,sn=Us?Us.emptyScript:"",an=Tt.reactiveElementPolyfillSupport,st=(e,t)=>e,Ct={toAttribute(e,t){switch(t){case Boolean:e=e?sn:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let s=e;switch(t){case Boolean:s=e!==null;break;case Number:s=e===null?null:Number(e);break;case Object:case Array:try{s=JSON.parse(e)}catch{s=null}}return s}},Es=(e,t)=>!Ja(e,t),js={attribute:!0,type:String,converter:Ct,reflect:!1,useDefault:!1,hasChanged:Es};Symbol.metadata??=Symbol("metadata"),Tt.litPropertyMetadata??=new WeakMap;let Ue=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,s=js){if(s.state&&(s.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((s=Object.create(s)).wrapped=!0),this.elementProperties.set(t,s),!s.noAccessor){const a=Symbol(),n=this.getPropertyDescriptor(t,a,s);n!==void 0&&Ya(this.prototype,t,n)}}static getPropertyDescriptor(t,s,a){const{get:n,set:i}=Xa(this.prototype,t)??{get(){return this[s]},set(r){this[s]=r}};return{get:n,set(r){const d=n?.call(this);i?.call(this,r),this.requestUpdate(t,d,a)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??js}static _$Ei(){if(this.hasOwnProperty(st("elementProperties")))return;const t=tn(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(st("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(st("properties"))){const s=this.properties,a=[...Za(s),...en(s)];for(const n of a)this.createProperty(n,s[n])}const t=this[Symbol.metadata];if(t!==null){const s=litPropertyMetadata.get(t);if(s!==void 0)for(const[a,n]of s)this.elementProperties.set(a,n)}this._$Eh=new Map;for(const[s,a]of this.elementProperties){const n=this._$Eu(s,a);n!==void 0&&this._$Eh.set(n,s)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const s=[];if(Array.isArray(t)){const a=new Set(t.flat(1/0).reverse());for(const n of a)s.unshift(Fs(n))}else t!==void 0&&s.push(Fs(t));return s}static _$Eu(t,s){const a=s.attribute;return a===!1?void 0:typeof a=="string"?a:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,s=this.constructor.elementProperties;for(const a of s.keys())this.hasOwnProperty(a)&&(t.set(a,this[a]),delete this[a]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Qa(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,s,a){this._$AK(t,a)}_$ET(t,s){const a=this.constructor.elementProperties.get(t),n=this.constructor._$Eu(t,a);if(n!==void 0&&a.reflect===!0){const i=(a.converter?.toAttribute!==void 0?a.converter:Ct).toAttribute(s,a.type);this._$Em=t,i==null?this.removeAttribute(n):this.setAttribute(n,i),this._$Em=null}}_$AK(t,s){const a=this.constructor,n=a._$Eh.get(t);if(n!==void 0&&this._$Em!==n){const i=a.getPropertyOptions(n),r=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:Ct;this._$Em=n;const d=r.fromAttribute(s,i.type);this[n]=d??this._$Ej?.get(n)??d,this._$Em=null}}requestUpdate(t,s,a,n=!1,i){if(t!==void 0){const r=this.constructor;if(n===!1&&(i=this[t]),a??=r.getPropertyOptions(t),!((a.hasChanged??Es)(i,s)||a.useDefault&&a.reflect&&i===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,a))))return;this.C(t,s,a)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,s,{useDefault:a,reflect:n,wrapped:i},r){a&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??s??this[t]),i!==!0||r!==void 0)||(this._$AL.has(t)||(this.hasUpdated||a||(s=void 0),this._$AL.set(t,s)),n===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(s){Promise.reject(s)}const t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[n,i]of this._$Ep)this[n]=i;this._$Ep=void 0}const a=this.constructor.elementProperties;if(a.size>0)for(const[n,i]of a){const{wrapped:r}=i,d=this[n];r!==!0||this._$AL.has(n)||d===void 0||this.C(n,void 0,i,d)}}let t=!1;const s=this._$AL;try{t=this.shouldUpdate(s),t?(this.willUpdate(s),this._$EO?.forEach(a=>a.hostUpdate?.()),this.update(s)):this._$EM()}catch(a){throw t=!1,this._$EM(),a}t&&this._$AE(s)}willUpdate(t){}_$AE(t){this._$EO?.forEach(s=>s.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(s=>this._$ET(s,this[s])),this._$EM()}updated(t){}firstUpdated(t){}};Ue.elementStyles=[],Ue.shadowRootOptions={mode:"open"},Ue[st("elementProperties")]=new Map,Ue[st("finalized")]=new Map,an?.({ReactiveElement:Ue}),(Tt.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ps=globalThis,qs=e=>e,Rt=Ps.trustedTypes,Hs=Rt?Rt.createPolicy("lit-html",{createHTML:e=>e}):void 0,ba="$lit$",_e=`lit$${Math.random().toFixed(9).slice(2)}$`,va="?"+_e,nn=`<${va}>`,Oe=document,lt=()=>Oe.createComment(""),dt=e=>e===null||typeof e!="object"&&typeof e!="function",Cs=Array.isArray,rn=e=>Cs(e)||typeof e?.[Symbol.iterator]=="function",Vt=`[ 	
\f\r]`,Xe=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ws=/-->/g,Vs=/>/g,Ie=RegExp(`>|${Vt}(?:([^\\s"'>=/]+)(${Vt}*=${Vt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Gs=/'/g,Ks=/"/g,ya=/^(?:script|style|textarea|title)$/i,on=e=>(t,...s)=>({_$litType$:e,strings:t,values:s}),o=on(1),Ne=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),Qs=new WeakMap,Ae=Oe.createTreeWalker(Oe,129);function xa(e,t){if(!Cs(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return Hs!==void 0?Hs.createHTML(t):t}const ln=(e,t)=>{const s=e.length-1,a=[];let n,i=t===2?"<svg>":t===3?"<math>":"",r=Xe;for(let d=0;d<s;d++){const l=e[d];let u,g,h=-1,c=0;for(;c<l.length&&(r.lastIndex=c,g=r.exec(l),g!==null);)c=r.lastIndex,r===Xe?g[1]==="!--"?r=Ws:g[1]!==void 0?r=Vs:g[2]!==void 0?(ya.test(g[2])&&(n=RegExp("</"+g[2],"g")),r=Ie):g[3]!==void 0&&(r=Ie):r===Ie?g[0]===">"?(r=n??Xe,h=-1):g[1]===void 0?h=-2:(h=r.lastIndex-g[2].length,u=g[1],r=g[3]===void 0?Ie:g[3]==='"'?Ks:Gs):r===Ks||r===Gs?r=Ie:r===Ws||r===Vs?r=Xe:(r=Ie,n=void 0);const b=r===Ie&&e[d+1].startsWith("/>")?" ":"";i+=r===Xe?l+nn:h>=0?(a.push(u),l.slice(0,h)+ba+l.slice(h)+_e+b):l+_e+(h===-2?d:b)}return[xa(e,i+(e[s]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),a]};class ct{constructor({strings:t,_$litType$:s},a){let n;this.parts=[];let i=0,r=0;const d=t.length-1,l=this.parts,[u,g]=ln(t,s);if(this.el=ct.createElement(u,a),Ae.currentNode=this.el.content,s===2||s===3){const h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(n=Ae.nextNode())!==null&&l.length<d;){if(n.nodeType===1){if(n.hasAttributes())for(const h of n.getAttributeNames())if(h.endsWith(ba)){const c=g[r++],b=n.getAttribute(h).split(_e),S=/([.?@])?(.*)/.exec(c);l.push({type:1,index:i,name:S[2],strings:b,ctor:S[1]==="."?cn:S[1]==="?"?pn:S[1]==="@"?un:Ot}),n.removeAttribute(h)}else h.startsWith(_e)&&(l.push({type:6,index:i}),n.removeAttribute(h));if(ya.test(n.tagName)){const h=n.textContent.split(_e),c=h.length-1;if(c>0){n.textContent=Rt?Rt.emptyScript:"";for(let b=0;b<c;b++)n.append(h[b],lt()),Ae.nextNode(),l.push({type:2,index:++i});n.append(h[c],lt())}}}else if(n.nodeType===8)if(n.data===va)l.push({type:2,index:i});else{let h=-1;for(;(h=n.data.indexOf(_e,h+1))!==-1;)l.push({type:7,index:i}),h+=_e.length-1}i++}}static createElement(t,s){const a=Oe.createElement("template");return a.innerHTML=t,a}}function Ge(e,t,s=e,a){if(t===Ne)return t;let n=a!==void 0?s._$Co?.[a]:s._$Cl;const i=dt(t)?void 0:t._$litDirective$;return n?.constructor!==i&&(n?._$AO?.(!1),i===void 0?n=void 0:(n=new i(e),n._$AT(e,s,a)),a!==void 0?(s._$Co??=[])[a]=n:s._$Cl=n),n!==void 0&&(t=Ge(e,n._$AS(e,t.values),n,a)),t}class dn{constructor(t,s){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=s}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:s},parts:a}=this._$AD,n=(t?.creationScope??Oe).importNode(s,!0);Ae.currentNode=n;let i=Ae.nextNode(),r=0,d=0,l=a[0];for(;l!==void 0;){if(r===l.index){let u;l.type===2?u=new ut(i,i.nextSibling,this,t):l.type===1?u=new l.ctor(i,l.name,l.strings,this,t):l.type===6&&(u=new hn(i,this,t)),this._$AV.push(u),l=a[++d]}r!==l?.index&&(i=Ae.nextNode(),r++)}return Ae.currentNode=Oe,n}p(t){let s=0;for(const a of this._$AV)a!==void 0&&(a.strings!==void 0?(a._$AI(t,a,s),s+=a.strings.length-2):a._$AI(t[s])),s++}}class ut{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,s,a,n){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=t,this._$AB=s,this._$AM=a,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const s=this._$AM;return s!==void 0&&t?.nodeType===11&&(t=s.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,s=this){t=Ge(this,t,s),dt(t)?t===p||t==null||t===""?(this._$AH!==p&&this._$AR(),this._$AH=p):t!==this._$AH&&t!==Ne&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):rn(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==p&&dt(this._$AH)?this._$AA.nextSibling.data=t:this.T(Oe.createTextNode(t)),this._$AH=t}$(t){const{values:s,_$litType$:a}=t,n=typeof a=="number"?this._$AC(t):(a.el===void 0&&(a.el=ct.createElement(xa(a.h,a.h[0]),this.options)),a);if(this._$AH?._$AD===n)this._$AH.p(s);else{const i=new dn(n,this),r=i.u(this.options);i.p(s),this.T(r),this._$AH=i}}_$AC(t){let s=Qs.get(t.strings);return s===void 0&&Qs.set(t.strings,s=new ct(t)),s}k(t){Cs(this._$AH)||(this._$AH=[],this._$AR());const s=this._$AH;let a,n=0;for(const i of t)n===s.length?s.push(a=new ut(this.O(lt()),this.O(lt()),this,this.options)):a=s[n],a._$AI(i),n++;n<s.length&&(this._$AR(a&&a._$AB.nextSibling,n),s.length=n)}_$AR(t=this._$AA.nextSibling,s){for(this._$AP?.(!1,!0,s);t!==this._$AB;){const a=qs(t).nextSibling;qs(t).remove(),t=a}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}}class Ot{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,s,a,n,i){this.type=1,this._$AH=p,this._$AN=void 0,this.element=t,this.name=s,this._$AM=n,this.options=i,a.length>2||a[0]!==""||a[1]!==""?(this._$AH=Array(a.length-1).fill(new String),this.strings=a):this._$AH=p}_$AI(t,s=this,a,n){const i=this.strings;let r=!1;if(i===void 0)t=Ge(this,t,s,0),r=!dt(t)||t!==this._$AH&&t!==Ne,r&&(this._$AH=t);else{const d=t;let l,u;for(t=i[0],l=0;l<i.length-1;l++)u=Ge(this,d[a+l],s,l),u===Ne&&(u=this._$AH[l]),r||=!dt(u)||u!==this._$AH[l],u===p?t=p:t!==p&&(t+=(u??"")+i[l+1]),this._$AH[l]=u}r&&!n&&this.j(t)}j(t){t===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class cn extends Ot{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===p?void 0:t}}class pn extends Ot{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==p)}}class un extends Ot{constructor(t,s,a,n,i){super(t,s,a,n,i),this.type=5}_$AI(t,s=this){if((t=Ge(this,t,s,0)??p)===Ne)return;const a=this._$AH,n=t===p&&a!==p||t.capture!==a.capture||t.once!==a.once||t.passive!==a.passive,i=t!==p&&(a===p||n);n&&this.element.removeEventListener(this.name,this,a),i&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class hn{constructor(t,s,a){this.element=t,this.type=6,this._$AN=void 0,this._$AM=s,this.options=a}get _$AU(){return this._$AM._$AU}_$AI(t){Ge(this,t)}}const gn=Ps.litHtmlPolyfillSupport;gn?.(ct,ut),(Ps.litHtmlVersions??=[]).push("3.3.3");const mn=(e,t,s)=>{const a=s?.renderBefore??t;let n=a._$litPart$;if(n===void 0){const i=s?.renderBefore??null;a._$litPart$=n=new ut(t.insertBefore(lt(),i),i,void 0,s??{})}return n._$AI(e),n};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Rs=globalThis;let V=class extends Ue{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const s=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=mn(s,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Ne}};V._$litElement$=!0,V.finalized=!0,Rs.litElementHydrateSupport?.({LitElement:V});const fn=Rs.litElementPolyfillSupport;fn?.({LitElement:V});(Rs.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const te=e=>(t,s)=>{s!==void 0?s.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const bn={attribute:!0,type:String,converter:Ct,reflect:!1,hasChanged:Es},vn=(e=bn,t,s)=>{const{kind:a,metadata:n}=s;let i=globalThis.litPropertyMetadata.get(n);if(i===void 0&&globalThis.litPropertyMetadata.set(n,i=new Map),a==="setter"&&((e=Object.create(e)).wrapped=!0),i.set(s.name,e),a==="accessor"){const{name:r}=s;return{set(d){const l=t.get.call(this);t.set.call(this,d),this.requestUpdate(r,l,e,!0,d)},init(d){return d!==void 0&&this.C(r,void 0,e,d),d}}}if(a==="setter"){const{name:r}=s;return function(d){const l=this[r];t.call(this,d),this.requestUpdate(r,l,e,!0,d)}}throw Error("Unsupported decorator location: "+a)};function ee(e){return(t,s)=>typeof s=="object"?vn(e,t,s):((a,n,i)=>{const r=n.hasOwnProperty(i);return n.constructor.createProperty(i,a),r?Object.getOwnPropertyDescriptor(n,i):void 0})(e,t,s)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function f(e){return ee({...e,state:!0,attribute:!1})}const yn=Z`
  :host { box-sizing: border-box; }
  *, *::before, *::after { box-sizing: inherit; }
`;let Js=!1;class wa extends Error{constructor(t="Your operator session has expired."){super(t),this.status=401,this.name="SessionExpiredError"}}function Nt(e){if(Js)return;Js=!0;try{document.documentElement.dataset.sessionExpired="1"}catch{}const t={message:e||"The operator session is no longer valid. Open the fresh first-run URL printed in the terminal."};window.dispatchEvent(new CustomEvent("session-expired",{detail:t,bubbles:!1}))}const at="hr-diagnostics-pending",Ee=150,xn=20,wn=5e3;let Ys=!1,$a=!1,Pe=!1,W=[],qe=[],ft,Gt=!1,Mt=!1,He="",ls=0,pe="",xe=0,ds=!1;function $n(){try{const e=new Uint8Array(8);return crypto.getRandomValues(e),Array.from(e,t=>t.toString(16).padStart(2,"0")).join("")}catch{return Math.random().toString(16).slice(2,14)}}function cs(e){if(e instanceof Error)return{name:e.name||"Error",message:String(e.message||"")};if(e&&typeof e=="object"){const t=String(e.name||"Error"),s=String(e.message||e.reason||"");return{name:t,message:s}}return e==null?{name:"Error",message:""}:{name:"Error",message:String(e)}}function ps(e){return String(e||"").replace(/[\r\n\t]+/g," ").replace(/\s+/g," ").trim().slice(0,300)}function nt(){try{if(!Pe||!W.length){localStorage.removeItem(at);return}localStorage.setItem(at,JSON.stringify(W.slice(-Ee)))}catch{}}function _n(){try{const e=localStorage.getItem(at);if(!e)return;const t=JSON.parse(e);Array.isArray(t)&&(W=[...t.filter(s=>s&&typeof s=="object"),...W].slice(-Ee)),localStorage.removeItem(at)}catch{try{localStorage.removeItem(at)}catch{}}}function oe(e){if(!Pe){!$a&&(e.kind==="js_error"||e.kind==="unhandled_rejection")&&qe.length<xn&&qe.push(e);return}W.push(e),W.length>Ee&&(W=W.slice(-Ee)),nt()}function it(e=!1){if(!Pe||Gt||Mt||!W.length)return;const t=W.splice(0,100);if(!t.length)return;Gt=!0;const s=JSON.stringify({events:t});fetch("/api/diagnostics/events",{method:"POST",headers:{"Content-Type":"application/json"},body:s,keepalive:e}).then(a=>{if(a.status===401){Mt=!0,W=[...t,...W].slice(-Ee),nt(),Nt("Your operator session expired while sending diagnostics.");return}a.ok||(W=[...t,...W].slice(-Ee)),nt()}).catch(()=>{W=[...t,...W].slice(-Ee),nt()}).finally(()=>{Gt=!1})}function kn(){if(!(!Pe||ds)){ds=!0;try{const e=performance.getEntriesByType("navigation"),t=e&&e[0];if(!t)return;const s=Number(t.startTime||0),a=Number(t.loadEventEnd||t.domContentLoadedEventEnd||performance.now()-s),n=t.responseStart?Math.max(0,t.responseStart-s):0,i=t.domContentLoadedEventEnd?Math.max(0,t.domContentLoadedEventEnd-s):0;oe({kind:"page_load",duration_ms:a,ttfb_ms:n,dom_ms:i})}catch{}}}function Sn(){!Pe||!He||(pe&&xe&&(oe({kind:"tab_time",tab:pe,duration_ms:Math.max(0,Date.now()-xe)}),xe=0),oe({kind:"session",name:"end",session_id:He,duration_ms:Math.max(0,Date.now()-ls)}),He="",it(!0))}function En(){Ys||typeof window>"u"||(Ys=!0,window.addEventListener("error",e=>{if(!e.error&&!e.message)return;const t=cs(e.error||e.message);oe({kind:"js_error",name:t.name||"Error",message:ps(t.message||e.message||"")})}),window.addEventListener("unhandledrejection",e=>{const t=cs(e.reason);oe({kind:"unhandled_rejection",name:t.name||"UnhandledRejection",message:ps(t.message||"")})}),window.addEventListener("pagehide",()=>Sn()),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&it(!0)}))}function _a(e){const t=!!e;if($a=!0,t===Pe){t&&it();return}if(!t){Pe=!1,ft!=null&&(window.clearInterval(ft),ft=void 0),W=[],qe=[],nt(),He="",ls=0,xe=0,ds=!1,Mt=!1;return}Pe=!0,Mt=!1,_n(),qe.length&&(W=[...qe,...W].slice(-Ee),qe=[]),He=$n(),ls=Date.now(),oe({kind:"session",name:"start",session_id:He}),pe&&(oe({kind:"tab_view",tab:pe,from_tab:""}),xe=Date.now()),kn(),ft=window.setInterval(()=>it(),wn),it()}function Pn(e){const t=String(e||"").trim();if(!t)return;const s=Date.now();pe&&pe!==t?(xe&&oe({kind:"tab_time",tab:pe,duration_ms:Math.max(0,s-xe)}),oe({kind:"tab_view",tab:t,from_tab:pe}),xe=s):pe||(oe({kind:"tab_view",tab:t,from_tab:""}),xe=s),pe=t}function ka(e){oe({kind:"api_request",method:e.method||"GET",route:e.path||"/",status:Number(e.status)||0,duration_ms:Math.max(0,Number(e.duration_ms)||0)})}function P(e,t){let s="";if(!t.ok&&t.error!=null){const a=cs(t.error);s=ps(a.message||a.name)}oe({kind:"action",name:e,ok:!!t.ok,duration_ms:t.duration_ms==null?void 0:Math.max(0,Number(t.duration_ms)||0),message:s})}async function v(e,t={}){const{body:s,...a}=t,n={...a};s!=null&&(n.body=typeof s=="string"?s:JSON.stringify(s));const i=new Headers(n.headers||{});n.body&&!i.has("Content-Type")&&i.set("Content-Type","application/json"),n.headers=i;let r;const d=typeof performance<"u"?performance.now():Date.now();try{r=await fetch(e,n)}catch{throw new Error("Could not reach the app server.")}const l=(typeof performance<"u"?performance.now():Date.now())-d;ka({method:String(n.method||"GET").toUpperCase(),path:e,status:r.status,duration_ms:l});let u={};const g=await r.text();if(g)try{u=JSON.parse(g)}catch{u={}}if(!r.ok){if(r.status===401){const h=u?.error||"Your operator session has expired.";throw Nt(h),new wa(h)}throw new Error(u?.error||`Request failed (${r.status})`)}return u}function ae(e,t){if(!t||t==="default")return e;const s=e.includes("?")?"&":"?";return`${e}${s}runner_id=${encodeURIComponent(t)}`}const m={async logout(){return v("/api/auth/logout",{method:"POST"})},async getRunners(){return v("/api/runners")},async createRunner(e,t="default"){return v("/api/runners",{method:"POST",body:{name:e,copy_from:t}})},async renameRunner(e,t){return v(`/api/runners/${encodeURIComponent(e)}`,{method:"PATCH",body:{name:t}})},async deleteRunner(e){return v(`/api/runners/${encodeURIComponent(e)}`,{method:"DELETE"})},async reorderQueue(e,t){return v(ae("/api/queue/order",t),{method:"POST",body:{order:e}})},async setFileEnabled(e,t,s){return v(ae("/api/queue/toggle",s),{method:"POST",body:{filename:e,enabled:t}})},async setFileMode(e,t,s,a){return v(ae("/api/queue/mode",s),{method:"POST",body:{filename:e,mode:t,...a?.importer?{importer:a.importer}:{},...a?.steps_mode?{steps_mode:a.steps_mode}:{}}})},async setStepParser(e,t,s,a){return m.setFileMode(e,"steps",s,{...a?{importer:a}:{},steps_mode:t})},async setGithubReadonly(e,t,s){return v(ae("/api/queue/github-readonly",s),{method:"POST",body:{filename:e,enabled:t}})},async setHandoffModel(e,t,s="",a){return v(ae("/api/queue/model",a),{method:"POST",body:{filename:e,model:t,engine:s}})},async setStepModel(e,t,s,a="",n){return v(ae("/api/queue/step-model",n),{method:"POST",body:{filename:e,step_key:t,model:s,engine:a}})},async patchQueueFile(e,t,s){return v(ae(`/api/queue/files/${encodeURIComponent(e)}`,s),{method:"PATCH",body:t})},async rescanQueue(e){return v(ae("/api/queue/rescan",e),{method:"POST",body:{}})},async createFile(e,t){return v("/api/files",{method:"POST",body:{filename:e,content:t}})},async updateFile(e,t){return v(`/api/files/${encodeURIComponent(e)}`,{method:"PUT",body:{content:t}})},async getFileContent(e){return v(`/api/files/${encodeURIComponent(e)}/content`)},async deleteFile(e){return v(`/api/files/${encodeURIComponent(e)}`,{method:"DELETE"})},async getQueueFileUsage(e,t){return v(ae(`/api/queue/files/${encodeURIComponent(e)}/usage`,t))},async deleteQueueFile(e,t,s=!1){return v(ae(`/api/queue/files/${encodeURIComponent(e)}`,t),{method:"DELETE",body:{delete_file:!!s}})},async runFile(e,t){return v("/api/run/start",{method:"POST",body:{filenames:[e],...t?.stepParser?{step_parser:t.stepParser}:{},...t?.runnerId?{runner_id:t.runnerId}:{}}})},async startRun(e,t){return v("/api/run/start",{method:"POST",body:{...e?{filenames:e}:{},...t?{runner_id:t}:{}}})},async stopRun(){return v("/api/run/stop",{method:"POST"})},async retryRun(e,t,s=!1){return v("/api/run/retry",{method:"POST",body:{run_id:e,item_ids:t,whole:!!s}})},async decideApproval(e,t){return v("/api/run/approval",{method:"POST",body:{id:e,decision:t}})},async getRunTasks(e){return v(`/api/runs/${e}/tasks`)},async getTaskOutput(e,t,s=0,a=200*1024){const n=new URLSearchParams({offset:String(s),limit:String(a)});return v(`/api/runs/${e}/tasks/${encodeURIComponent(t)}/output?${n.toString()}`)},async stopTask(e,t){return v(`/api/runs/${e}/tasks/${encodeURIComponent(t)}/stop`,{method:"POST",body:{}})},async getSettings(e){const[t,s]=await Promise.all([v("/api/settings/schema"),v(ae("/api/settings",e))]);return{schema:t.schema,settings:s.settings,detected:s.detected,llama:s.llama,sandbox:s.sandbox,runner:s.runner}},async saveSettings(e,t){return v(ae("/api/settings",t),{method:"POST",body:e})},async getState(e){return v(ae("/api/state",e))},async getQueue(e){return{items:((await m.getState(e)).files||[]).map(a=>({filename:a.filename,title:a.title||a.filename,enabled:!!a.enabled,position:a.position??0,lastRun:a.last_run?{run_id:a.last_run.run_id,status:a.last_run.status,note:a.last_run.note,finished_at:a.last_run.finished_at}:void 0,changedSinceRun:!!a.changed_since_run,githubReadonly:!!a.github_readonly,mode:a.mode==="steps"?"steps":"single",stepsMode:a.mode==="steps",stepsImporter:a.steps_importer||"markdown-tasks",stepParser:a.steps_mode||"auto",runnerId:a.runner_id,model:a.model||"",modelEngine:a.model_engine||"",stepModels:a.step_models&&typeof a.step_models=="object"?a.step_models:{}}))}},async getFileSteps(e,t){const s=t&&t!=="auto"?`?mode=${encodeURIComponent(t)}`:"";return((await v(`/api/files/${encodeURIComponent(e)}/steps${s}`)).tasks||[]).map(n=>({index:n.index,title:n.title,key:n.key,kind:n.kind,completed:!!n.completed,start_line:n.start_line,end_line:n.end_line,section:n.section,excerpt:n.excerpt,action:n.action&&typeof n.action=="object"?n.action:void 0}))},async getRunner(){const t=(await m.getState()).runner;return t?{runs:[{id:String(t.id||0),name:t.name||"Running",status:t.state||"idle"}]}:{runs:[]}},async getHistory(){return{history:((await v("/api/history?limit=100")).runs||[]).map(t=>({id:String(t.id),name:t.runner_name?`${t.runner_name} · ${t.command_template||""}`.trim():t.command_template||"",createdAt:t.started_at||"",status:t.status||t.state||""}))}},async getHistoryRuns(e=100){return v(`/api/history?limit=${Math.max(1,Math.min(500,Math.trunc(e)))}`)},async getHistoryRun(e,t=!1){return v(`/api/history/${e}${t?"?lazy=1":""}`)},async getHistoryItemLogs(e,t){return v(`/api/history/${e}/items/${t}/logs`)},async deleteHistoryRun(e){return v(`/api/history/${e}`,{method:"DELETE"})},async clearHistoryRuns(){return v("/api/history",{method:"DELETE"})},async getModels(){return{models:((await v("/api/models")).models||[]).map(t=>({id:t.path||"",name:t.name||"",provider:"local",enabled:!!t.enabled}))}},async getGgufModels(){return v("/api/models")},async getModelSources(){return v("/api/model-sources")},async searchModelSource(e,t={}){const s=new URLSearchParams;t.q&&s.set("q",t.q),t.sort&&s.set("sort",t.sort),t.skip!=null&&s.set("skip",String(t.skip)),t.limit!=null&&s.set("limit",String(t.limit));const a=s.toString();return v(`/api/model-sources/${encodeURIComponent(e)}/search${a?"?"+a:""}`)},async getModelSourceDetail(e,t){const s=String(t).split("/").map(a=>encodeURIComponent(a)).join("/");return v(`/api/model-sources/${encodeURIComponent(e)}/models/${s}`)},async downloadModel(e,t,s){return v(`/api/model-sources/${encodeURIComponent(e)}/download`,{method:"POST",body:{repo_id:t,filename:s}})},async cancelModelDownload(e){return v(`/api/model-sources/${encodeURIComponent(e)}/download/cancel`,{method:"POST"})},async getModelDownloadStatus(e){return v(`/api/model-sources/${encodeURIComponent(e)}/download/status`)},async getModelDownloads(){return v("/api/downloads")},async deleteModelDownload(e){return v("/api/downloads",{method:"DELETE",body:{path:e}})},async getPlugins(){return v("/api/plugins")},async reloadPlugins(){return v("/api/plugins/reload",{method:"POST"})},async enablePlugin(e,t){return v(`/api/plugins/${encodeURIComponent(e)}/enable`,{method:"POST",body:{enabled:t}})},async savePluginConfig(e,t){return v(`/api/plugins/${encodeURIComponent(e)}/config`,{method:"POST",body:t})},async runPluginAction(e,t){return v(`/api/plugins/${encodeURIComponent(e)}/action`,{method:"POST",body:{action:t}})},async testPlugin(e,t){return v(`/api/plugins/${encodeURIComponent(e)}/test`,{method:"POST",body:t})},async previewImporter(e,t){return v(`/api/importers/${encodeURIComponent(e)}/preview`,{method:"POST",body:t})},async addImporter(e,t){return v(`/api/importers/${encodeURIComponent(e)}/add`,{method:"POST",body:t})},async addImporterSubsteps(e,t){return v(`/api/importers/${encodeURIComponent(e)}/add-substeps`,{method:"POST",body:t})},async fetchImporter(e,t){return v(`/api/importers/${encodeURIComponent(e)}/fetch`,{method:"POST",body:{url:t}})},async getModelProfiles(){return v("/api/model-profiles")},async saveModelProfile(e,t){return v("/api/model-profiles",{method:"POST",body:{name:e,profile:t}})},async deleteModelProfile(e){return v(`/api/model-profiles/${encodeURIComponent(e)}`,{method:"DELETE"})},async getOpenCodeModels(e=!1){let t;const s=typeof performance<"u"?performance.now():Date.now();try{t=await fetch("/api/opencode/models"+(e?"?refresh=1":""))}catch{throw new Error("Could not reach the app server.")}ka({method:"GET",path:"/api/opencode/models",status:t.status,duration_ms:(typeof performance<"u"?performance.now():Date.now())-s});let a={};try{a=await t.json()}catch{a={}}if(t.status===401){const n=a?.error||"Your operator session has expired.";throw Nt(n),new wa(n)}if(!t.ok&&!a.error)throw new Error(a?.error||`Request failed (${t.status})`);return a},async getLocalApiModels(e,t){return v("/api/localapi/models",{method:"POST",body:{base_url:e,api_key:t}})},async getLlamaStatus(){return v("/api/llama/status")},async previewLlamaCommand(e){return v("/api/llama/preview",{method:"POST",body:e})},async llamaStart(e){return v("/api/llama/start",{method:"POST",body:{model_path:e}})},async llamaStop(){return v("/api/llama/stop",{method:"POST"})},async getLlamaInstallOptions(e=!1){return v("/api/llama/install-options"+(e?"?refresh=1":""))},async getLlamaInstallStatus(){return v("/api/llama/install/status")},async startLlamaInstall(e){return v("/api/llama/install",{method:"POST",body:{variant:e}})},async cancelLlamaInstall(){return v("/api/llama/install/cancel",{method:"POST"})},async getWorkspaceImport(){return v("/api/workspace/import")},async startWorkspaceImport(e,t){return v("/api/workspace/import",{method:"POST",body:{url:e,branch:t}})},async cancelWorkspaceImport(){return v("/api/workspace/import/cancel",{method:"POST"})},async restoreWorkspaceImportBackup(e){return v("/api/workspace/import/restore",{method:"POST",body:{path:e}})},async deleteWorkspaceImportBackup(e){return v("/api/workspace/import/delete",{method:"POST",body:{path:e}})},async getBackups(){return v("/api/backups")},async deleteBackups(e,t){const s={method:"DELETE"};return t&&(s.body={snapshots:t}),v(`/api/backups/${encodeURIComponent(e)}`,s)},async pruneBackups(){return v("/api/backups/prune",{method:"POST"})},async restoreBackup(e,t){return v(`/api/backups/${encodeURIComponent(e)}/restore`,{method:"POST",body:{snapshot:t,confirm:!0}})},async getSystem(){return v("/api/system")},async getSettingsValues(e){return(await v(ae("/api/settings",e))).settings||{}},async getPerformanceSummary(e={}){return v("/api/performance/summary"+(e.light?"?light=1":""))},async getPerformanceSeries(e=900,t=60){const s=new URLSearchParams({seconds:String(e),points:String(t)});return v(`/api/performance/series?${s.toString()}`)},async getPerformanceHistory(e=14,t=50,s=0){const a=new URLSearchParams({days:String(e),limit:String(t)});return s>0&&a.set("offset",String(s)),v(`/api/performance/history?${a.toString()}`)},async getPerformanceModels(e=30){return v(`/api/performance/models?days=${encodeURIComponent(String(e))}`)},async resetPerformance(){return v("/api/performance/reset",{method:"POST"})},async exportPerformance(){return v("/api/performance/export")},async getDiagnosticsSummary(){return v("/api/diagnostics/summary")},async resetDiagnostics(){return v("/api/diagnostics/reset",{method:"POST",body:{}})},async exportDiagnostics(){return v("/api/diagnostics/export")}},Cn=["snapshot","status","approval","review","tool","context","item","log","log_partial","run","task_spawned","task_status","task_exit","task_output","llama","llama_log","llama_install","workspace_import","model_download","service","perf","alert"];function Xs(e){if(!e)return null;try{return JSON.parse(e)}catch{return e}}class Rn{constructor(t="/api/run/stream"){this.handlers=new Map,this.statusHandlers=new Set,this.status="idle",this.reconnectAttempts=0,this.shouldConnect=!1,this.url=t}getStatus(){return this.status}connect(){this.shouldConnect=!0,!this.source&&this._open()}disconnect(){if(this.shouldConnect=!1,this.reconnectTimer!=null&&(window.clearTimeout(this.reconnectTimer),this.reconnectTimer=void 0),this.reconnectAttempts=0,this.source){const t=this.source;this.source=void 0,t.close()}this._setStatus("disconnected")}close(){this.disconnect()}reconnect(){if(this.reconnectTimer!=null&&(window.clearTimeout(this.reconnectTimer),this.reconnectTimer=void 0),this.source){const t=this.source;this.source=void 0,t.close()}this.reconnectAttempts=0,this.shouldConnect=!0,this._open()}on(t,s){let a=this.handlers.get(t);return a||(a=new Set,this.handlers.set(t,a)),a.add(s),()=>{const n=this.handlers.get(t);n&&(n.delete(s),n.size===0&&this.handlers.delete(t))}}onStatus(t){return this.statusHandlers.add(t),t(this.status),()=>{this.statusHandlers.delete(t)}}_setStatus(t){if(this.status!==t){this.status=t;for(const s of[...this.statusHandlers])try{s(t)}catch(a){console.error("SSE status handler failed",a)}}}_open(){if(typeof EventSource>"u"){this._setStatus("disconnected");return}this._setStatus("connecting");let t;try{t=new EventSource(this.url)}catch{this._setStatus("disconnected"),this._scheduleReconnect();return}this.source=t,t.onopen=()=>{this.source===t&&(this.reconnectAttempts=0,this._setStatus("connected"))},t.onerror=()=>{this.source===t&&(this._setStatus("disconnected"),t.readyState===EventSource.CLOSED&&(this.source=void 0,t.close(),this._checkSession(),this._scheduleReconnect()))};for(const s of Cn)t.addEventListener(s,a=>{this.source===t&&this._dispatch(s,Xs(String(a.data??"")))});t.onmessage=s=>{this.source===t&&this._dispatch("message",Xs(String(s.data??"")))}}async _checkSession(){try{(await fetch("/api/state",{method:"HEAD",cache:"no-store"})).status===401&&Nt()}catch{}}_scheduleReconnect(){if(!this.shouldConnect||this.reconnectTimer!=null)return;const t=Math.min(3e4,1e3*2**Math.min(this.reconnectAttempts,5));this.reconnectAttempts+=1,this.reconnectTimer=window.setTimeout(()=>{this.reconnectTimer=void 0,this.shouldConnect&&!this.source&&this._open()},t)}_dispatch(t,s){const a=this.handlers.get(t);if(a)for(const n of[...a])try{n(s)}catch(i){console.error(`SSE handler for ${t} failed`,i)}window.dispatchEvent(new CustomEvent("app-sse",{detail:{event:t,data:s},bubbles:!1}))}}const ue=new Rn("/api/run/stream");class Mn{constructor(t){this.listeners=new Set,this.current=t}get(){return this.current}set(t){const s=typeof t=="function"?t(this.current):t;Object.is(s,this.current)||(this.current=s,this._notify())}patch(t){this.set({...this.current,...t})}reset(t){this.set(t)}subscribe(t){return this.listeners.add(t),()=>{this.listeners.delete(t)}}_notify(){for(const t of[...this.listeners])try{t(this.current)}catch(s){console.error("Store listener failed",s)}}}function zt(e){return new Mn(e)}const M=e=>{const t=Number(e)||0;return t<1024?t+" B":t<1048576?(t/1024).toFixed(1)+" KB":t<1073741824?(t/1048576).toFixed(1)+" MB":t<1099511627776?(t/1073741824).toFixed(1)+" GB":(t/1099511627776).toFixed(1)+" TB"},Te=e=>{if(!e)return"—";const t=new Date(e);if(Number.isNaN(t.getTime()))return"—";const s=(Date.now()-t.getTime())/1e3;if(s<45)return"just now";if(s<3600)return Math.max(1,Math.round(s/60))+"m ago";if(s<86400)return Math.round(s/3600)+"h ago";if(s<604800)return Math.round(s/86400)+"d ago";const a={month:"short",day:"numeric"};return t.getFullYear()!==new Date().getFullYear()&&(a.year="numeric"),t.toLocaleDateString(void 0,a)},ze=e=>{if(!e)return"—";const t=new Date(e);return Number.isNaN(t.getTime())?"—":t.toLocaleString([],{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"})},Ms=e=>e&&String(e).split("/").pop()||"",Ln=e=>"'"+String(e).replace(/'/g,"'\\''")+"'",ce=e=>{if(e==null||Number.isNaN(Number(e)))return"—";const t=Math.max(0,Math.round(Number(e)/1e3));if(t<60)return t+"s";const s=Math.floor(t/60);return s<60?s+"m "+t%60+"s":Math.floor(s/60)+"h "+t%60+"m"},Se=e=>{const t=Math.max(0,Math.round(Number(e)));return t>=1e6?(t/1e6).toFixed(1).replace(/\.0$/,"")+"m":t>=1e3?(t/1e3).toFixed(1).replace(/\.0$/,"")+"k":String(t)},Sa=e=>{if(e==null||!Number.isFinite(Number(e)))return"00:00";const t=Math.floor(Math.max(0,Number(e))/1e3),s=Math.floor(t/3600),a=Math.floor(t%3600/60),n=t%60;return(s?String(s).padStart(2,"0")+":":"")+String(a).padStart(2,"0")+":"+String(n).padStart(2,"0")},ht=50,Ls=500,Ea={runs:[],loaded:!1,loading:!1,loadingMore:!1,error:null,limit:ht,filter:"",status:"all",detail:null,detailRunId:null,detailLoading:!1,detailError:null,itemLogs:{},itemLogsLoading:{},itemLogsError:{},deletingRunId:null,clearing:!1,lastError:null},w=zt(Ea);function Pa(e,t){return`${e}:${t}`}function Ca(e=w.get()){return e.runs.length>=e.limit&&e.limit<Ls&&e.runs.length>=ht}function us(e){if(!e||!e.started_at)return null;const t=new Date(e.started_at).getTime(),s=e.finished_at?new Date(e.finished_at).getTime():Date.now();return Number.isNaN(t)||Number.isNaN(s)?null:Math.max(0,s-t)}function Dn(e,t){return t?[String(e.id),e.status,e.engine||"",e.command_template||"",ze(e.started_at),...(e.items||[]).flatMap(a=>[a.filename,a.note||""])].join(" ").toLowerCase().includes(t):!0}function In(e,t="all",s=""){const a=s.trim().toLowerCase();return e.filter(n=>t!=="all"&&n.status!==t?!1:Dn(n,a))}function Zs(e){return{all:e.length,success:e.filter(t=>t.status==="success").length,failed:e.filter(t=>t.status==="failed").length,cancelled:e.filter(t=>t.status==="cancelled").length}}let We=0,Et=0;async function Ra(e={}){const t=w.get(),s=Math.max(1,Math.min(Ls,Math.trunc(e.limit??t.limit)||ht)),a=++We;w.patch({loading:!0,error:null,limit:s});try{const n=await m.getHistoryRuns(s);return a!==We?!1:(w.patch({runs:Array.isArray(n?.runs)?n.runs:[],loaded:!0,loading:!1,loadingMore:!1,error:null}),!0)}catch(n){return a!==We||w.patch({loaded:!0,loading:!1,loadingMore:!1,error:n?.message||"Could not load history."}),!1}}async function An(){const e=w.get();if(e.loading||e.loadingMore||!Ca(e))return!1;const t=Math.min(Ls,e.limit+ht),s=++We;w.patch({loadingMore:!0,error:null});try{const a=await m.getHistoryRuns(t);return s!==We?!1:(w.patch({runs:Array.isArray(a?.runs)?a.runs:[],limit:t,loadingMore:!1,loaded:!0,error:null}),!0)}catch(a){return s!==We||w.patch({loadingMore:!1,error:a?.message||"Could not load more history."}),!1}}async function Tn(e,t={}){const s=t.lazy!==!1,a=++Et;w.patch({detailRunId:e,detailLoading:!0,detailError:null,detail:null});try{const n=await m.getHistoryRun(e,s);if(a!==Et)return null;const i=n?.run||null;return w.patch({detail:i,detailRunId:e,detailLoading:!1,detailError:null}),i}catch(n){return a!==Et||w.patch({detail:null,detailRunId:e,detailLoading:!1,detailError:n?.message||"Could not load the run."}),null}}function Ds(){Et+=1,w.patch({detail:null,detailRunId:null,detailLoading:!1,detailError:null})}async function On(e,t,s={}){const a=Pa(e,t),n=w.get();if(!s.force&&(n.itemLogs[a]||n.itemLogsLoading[a]))return n.itemLogs[a]??null;w.patch({itemLogsLoading:{...n.itemLogsLoading,[a]:!0},itemLogsError:{...n.itemLogsError,[a]:null}});try{const i=await m.getHistoryItemLogs(e,t),r=Array.isArray(i?.logs)?i.logs:[],d=w.get();return w.patch({itemLogs:{...d.itemLogs,[a]:r},itemLogsLoading:{...d.itemLogsLoading,[a]:!1},itemLogsError:{...d.itemLogsError,[a]:null}}),r}catch(i){const r=w.get();return w.patch({itemLogsLoading:{...r.itemLogsLoading,[a]:!1},itemLogsError:{...r.itemLogsError,[a]:i?.message||"Could not load output."}}),null}}async function Nn(e){try{return(await m.getHistoryRun(e,!1))?.run||null}catch(t){return w.patch({lastError:t?.message||"Could not load the run."}),null}}async function zn(e){if(w.get().deletingRunId!=null)return!1;const t=Date.now();w.patch({deletingRunId:e,lastError:null});try{await m.deleteHistoryRun(e);const s=w.get();return w.patch({runs:s.runs.filter(a=>a.id!==e),deletingRunId:null,lastError:null}),s.detailRunId===e&&Ds(),P("delete_run",{ok:!0,duration_ms:Date.now()-t}),!0}catch(s){return P("delete_run",{ok:!1,duration_ms:Date.now()-t,error:s}),w.patch({deletingRunId:null,lastError:s?.message||"Could not delete the run."}),!1}}async function Bn(){if(w.get().clearing)return!1;const e=Date.now();w.patch({clearing:!0,lastError:null});try{return await m.clearHistoryRuns(),Ds(),w.patch({runs:[],limit:ht,loaded:!0,loading:!1,loadingMore:!1,clearing:!1,error:null,lastError:null}),P("clear_history",{ok:!0,duration_ms:Date.now()-e}),!0}catch(t){return P("clear_history",{ok:!1,duration_ms:Date.now()-e,error:t}),w.patch({clearing:!1,lastError:t?.message||"Could not clear history."}),!1}}function Fn(e){w.patch({filter:e})}function Un(e){w.patch({status:e})}function jn(){w.patch({filter:"",status:"all"})}let H=null;function Kt(){if(H){H.timer!=null&&window.clearTimeout(H.timer);for(const e of H.offs)try{e()}catch{}H=null}}function qn(e=ue){if(H&&H.client===e)return Kt;Kt();const t=()=>{!H||H.timer!=null||(H.timer=window.setTimeout(()=>{H&&(H.timer=void 0,Ra())},150))},s=[],a=n=>n==="running"||n==="stopping";return s.push(e.on("snapshot",n=>{H&&(H.wasRunning=a(n?.state))})),s.push(e.on("run",()=>{H&&(H.wasRunning=!1),t()})),s.push(e.on("status",n=>{const i=String(n?.state||"idle"),r=a(i);if(H){const d=H.wasRunning;H.wasRunning=r,d&&i==="idle"&&t()}})),H={client:e,offs:s,wasRunning:!1},Kt}const J={loadHistory:Ra,loadMoreHistory:An,loadRunDetail:Tn,closeRunDetail:Ds,loadItemLogs:On,getFullRun:Nn,deleteRun:zn,clearHistory:Bn,setFilter:Fn,setStatus:Un,clearFilters:jn},Hn=30,Ma={localModels:[],localDirs:[],selectedModelPath:"",localLoading:!1,localLoaded:!1,localError:null,localSearch:"",localSort:"name",sources:[],sourcesLoading:!1,sourcesLoaded:!1,sourcesError:null,sourceId:"",sourceSignature:"",query:"",sort:"downloads",skip:0,results:[],hasMore:!1,searchLoading:!1,searchError:null,browserLoaded:!1,quantizationFilter:"",fitsGpuFilter:"",detail:null,detailRepo:"",detailLoading:!1,detailError:null,download:{},downloadLoading:!1,downloadError:null,downloads:[],downloadsLoaded:!1,downloadsLoading:!1,downloadsError:null,modelPlugins:[],pluginsLoaded:!1,pluginsLoading:!1,pluginsError:null,lastError:null},y=zt(Ma);function ea(e=y.get()){return e.sources.find(t=>t.id===e.sourceId)||null}function X(e){return["resolving","downloading","verifying","cancelling"].includes(String(e?.state||""))}function ta(e){return X(e)||["done","error","cancelled"].includes(String(e?.state||""))}function hs(e){const s=String(e?.id||e?.name||"").match(/(?:IQ|Q)\d+(?:_[A-Z0-9]+)+/i);return s?s[0].toUpperCase():""}function Wn(e){return!!(e?.size&&Number(e.size)<8*1024*1024*1024)}function Vn(e=y.get()){const t=e.localSearch.trim().toLowerCase(),a=[...e.localModels.filter(n=>t?String(n.name||"").toLowerCase().includes(t)||String(n.path||"").toLowerCase().includes(t):!0)];return e.localSort==="size-asc"?a.sort((n,i)=>Number(n.size||0)-Number(i.size||0)):e.localSort==="size-desc"?a.sort((n,i)=>Number(i.size||0)-Number(n.size||0)):a.sort((n,i)=>String(n.name||"").localeCompare(String(i.name||""))),a}function bt(e=y.get()){const t=e.query.trim().toLowerCase();return e.results.filter(s=>{const a=String(s.id||s.name||"").toLowerCase();return!(t&&!a.includes(t)||e.quantizationFilter&&hs(s)!==e.quantizationFilter||e.fitsGpuFilter&&String(Wn(s))!==String(e.fitsGpuFilter))})}function Gn(e=[]){const t=new Set,s=[];for(const a of e||[]){if(a.is_mmproj){s.push({...a,groupSize:Number(a.size||0),groupFiles:[a]});continue}if(a.split&&a.shard){const n=a.shard.prefix+"-"+a.shard.count;if(t.has(n))continue;t.add(n);const i=(e||[]).filter(r=>r.split&&r.shard&&r.shard.prefix===a.shard.prefix&&r.shard.count===a.shard.count);s.push({...a,groupSize:i.reduce((r,d)=>r+Number(d.size||0),0),groupFiles:i});continue}s.push({...a,groupSize:Number(a.size||0),groupFiles:[a]})}return s}function Kn(e){const t=e.split&&e.shard?"shard "+e.shard.index+"/"+e.shard.count:"";return[e.quant||"GGUF",e.size!=null?M(e.size):"",t,e.is_mmproj?"vision projector":""].filter(Boolean).join(" · ")}function Qn(e,t){return!e||!t?!1:String(e).endsWith(String(t))}function Jn(e,t,s){const a=Number(t||0);if(!a||!e)return{text:"VRAM unknown",className:"is-muted"};const n=Number(e)+512*1024**2+(Number(s)||8192)/8192*512*1024**2;return n<=a*1024**2?{text:"Likely fits GPU",className:"is-ok"}:n<=a*1024**2*1.25?{text:"May fit GPU",className:"is-warn"}:{text:"May exceed VRAM",className:"is-warn"}}let Qt=0,Jt=0,Yt=0,Pt=0;async function Bt(){const e=++Qt;y.patch({localLoading:!0,localError:null});try{const t=await m.getGgufModels();return e!==Qt?!1:(y.patch({localModels:Array.isArray(t?.models)?t.models:[],localDirs:Array.isArray(t?.dirs)?t.dirs:[],selectedModelPath:String(t?.selected||""),localLoaded:!0,localLoading:!1,localError:null}),!0)}catch(t){return e!==Qt||y.patch({localLoaded:!0,localLoading:!1,localError:t?.message||"Could not load local models."}),!1}}function Yn(e){y.patch({localSearch:e})}function Xn(e){y.patch({localSort:e})}async function Is(){const e=++Jt;y.patch({sourcesLoading:!0,sourcesError:null});try{const t=await m.getModelSources();if(e!==Jt)return!1;const s=Array.isArray(t?.sources)?t.sources:[],a=y.get(),n=s.map(u=>u.id).join(","),i=n!==a.sourceSignature,r=s.some(u=>u.id===a.sourceId),d=r?a.sourceId:s[0]?.id||"",l={sources:s,sourcesLoaded:!0,sourcesLoading:!1,sourcesError:null,sourceId:d,sourceSignature:n};return t?.download&&(l.download=t.download),(i||!r)&&(l.results=[],l.skip=0,l.hasMore=!1,l.detail=null,l.detailRepo="",l.detailLoading=!1,l.detailError=null,l.searchError=null,l.searchLoading=!1,l.browserLoaded=!1),y.patch(l),!0}catch(t){return e!==Jt||y.patch({sources:[],sourcesLoaded:!0,sourcesLoading:!1,sourcesError:t?.message||"Could not load model sources.",sourceId:"",sourceSignature:"",results:[],skip:0,hasMore:!1,detail:null,detailRepo:"",detailLoading:!1,detailError:null,searchError:null,searchLoading:!1,browserLoaded:!1}),!1}}async function gt(e={}){const t=e.reset!==!1,s=y.get(),a=s.sourceId;if(!a)return!1;const n=e.query!==void 0?e.query:s.query,i=e.sort!==void 0?e.sort:s.sort,r=t?0:s.skip,d=e.limit??Hn,l=++Yt;y.patch({...t?{query:n,sort:i}:{},searchLoading:!0,searchError:null,...t?{results:[],skip:0,hasMore:!1,detail:null,detailRepo:"",detailLoading:!1,detailError:null}:{}});try{const u=await m.searchModelSource(a,{q:n,sort:i,skip:r,limit:d});if(l!==Yt)return!1;const g=Array.isArray(u?.models)?u.models:[],h=y.get();return y.patch({results:t?g:[...h.results,...g],hasMore:!!u?.has_more,skip:r+g.length,searchLoading:!1,browserLoaded:!0,searchError:null}),!0}catch(u){return l!==Yt||y.patch({searchLoading:!1,browserLoaded:!0,searchError:u?.message||"Could not search models.",...t?{results:[],hasMore:!1,skip:0}:{}}),!1}}async function Zn(){const e=y.get();return!e.hasMore||e.searchLoading||!e.sourceId?!1:gt({reset:!1})}async function ei(e){const t=y.get();return!t.sources.some(s=>s.id===e)||t.sourceId===e?!1:(y.patch({sourceId:e,results:[],skip:0,hasMore:!1,detail:null,detailRepo:"",detailLoading:!1,detailError:null,searchError:null,browserLoaded:!1}),gt({reset:!0}))}async function Be(){y.patch({downloadsLoading:!0,downloadsError:null});try{const e=await m.getModelDownloads(),t=Array.isArray(e?.downloads)?e.downloads:[];return y.patch({downloads:t,downloadsLoaded:!0,downloadsLoading:!1,downloadsError:null,...e?.active?{download:e.active}:{}}),!0}catch(e){return y.patch({downloadsLoaded:!0,downloadsLoading:!1,downloadsError:e?.message||"Could not load saved downloads."}),!1}}async function ti(e){const t=Date.now();try{return await m.deleteModelDownload(e),await Be(),P("delete_download",{ok:!0,duration_ms:Date.now()-t}),!0}catch(s){return P("delete_download",{ok:!1,duration_ms:Date.now()-t,error:s}),y.patch({downloadsError:s?.message||"Could not delete the download."}),!1}}async function si(e){const t=String(e.repo||"");if(!t)return y.patch({downloadError:"This download record has no repository."}),null;const s=e.primary&&String(e.primary).split(/[\\/]/).pop()||"",a=Array.isArray(e.files)?e.files.map(String):[],n=s&&a.includes(s)?s:s||a[0]||"";return n?Ia(t,n,String(e.source_id||"")||void 0):(y.patch({downloadError:"This download record has no file to resume."}),null)}async function As(){y.patch({pluginsLoading:!0,pluginsError:null});try{const e=await m.getPlugins(),t=Array.isArray(e?.plugins)?e.plugins:[];return y.patch({modelPlugins:t.filter(s=>s.kind==="model_source"),pluginsLoaded:!0,pluginsLoading:!1,pluginsError:null}),!0}catch(e){return y.patch({pluginsLoaded:!0,pluginsLoading:!1,pluginsError:e?.message||"Could not load model source plugins."}),!1}}async function ai(e,t){const s=Date.now();try{return await m.enablePlugin(e,t),await Promise.all([As(),Is()]),await Be(),t&&y.get().sources.length&&await gt({reset:!0}),P("toggle_model_source",{ok:!0,duration_ms:Date.now()-s}),!0}catch(a){return P("toggle_model_source",{ok:!1,duration_ms:Date.now()-s,error:a}),y.patch({pluginsError:a?.message||"Could not update the model source."}),!1}}async function ni(e={}){e.force&&y.patch({browserLoaded:!1,results:[],skip:0,hasMore:!1,detail:null,detailRepo:"",detailLoading:!1,detailError:null,searchError:null,localLoaded:!1});const[t,s]=await Promise.all([Is(),Bt(),Be(),As()]),a=y.get();return a.sources.length&&(e.force||!a.browserLoaded)&&!a.searchLoading&&await gt({reset:!0}),{sourcesOk:t,localOk:s}}async function ii(e){const s=y.get().sourceId;if(!s||!e)return null;const a=++Pt;y.patch({detailRepo:e,detailLoading:!0,detailError:null,detail:null});try{const n=await m.getModelSourceDetail(s,e);return a!==Pt?null:(y.patch({detail:n||null,detailRepo:e,detailLoading:!1,detailError:null}),n||null)}catch(n){return a!==Pt||y.patch({detail:null,detailLoading:!1,detailError:n?.message||"Could not load model files."}),null}}function ri(){Pt+=1,y.patch({detail:null,detailRepo:"",detailLoading:!1,detailError:null})}function oi(e){y.patch({query:e})}function li(e){y.patch({sort:e})}function di(e){y.patch({quantizationFilter:e})}function ci(e){y.patch({fitsGpuFilter:e})}const pi=1e3;function sa(e){return["done","error","cancelled"].includes(String(e||""))}function La(e=y.get()){return String(e.download?.source_id||e.sourceId||e.sources[0]?.id||"")}function Da(e){if(!e||typeof e!="object")return;const t=e,s=y.get().download||{},a=String(t.state||""),n=String(s.state||""),i=!!t.started_at&&String(t.started_at||"")===String(s.started_at||"")&&String(t.source_id||"")===String(s.source_id||"")&&String(t.repo||"")===String(s.repo||"")&&String(t.file||"")===String(s.file||"");if(X(t)&&sa(n)&&i)return;const r=a==="done"&&!!t.path&&t.path!==s.path,d=X(s);y.patch({download:t,downloadLoading:!1,downloadError:a==="error"?t.message||"Download failed.":null}),r&&Bt(),sa(a)?(we(),Be()):X(t)||(we(),d&&Be())}let rt,Xt=!1;function we(){rt!==void 0&&(window.clearInterval(rt),rt=void 0)}function Ts(){rt===void 0&&(typeof document<"u"&&document.hidden||X(y.get().download)&&(rt=window.setInterval(()=>{Ft()},pi)))}async function Ft(){if(Xt)return!1;const e=y.get();if(typeof document<"u"&&document.hidden||!X(e.download))return we(),!1;const t=La(e);if(!t)return!1;Xt=!0;try{const s=await m.getModelDownloadStatus(t);return Da(s),X(y.get().download)||we(),!0}catch{return!1}finally{Xt=!1}}async function aa(){if(typeof document<"u"&&document.hidden){we();return}const e=y.get();X(e.download)&&La(e)&&await Ft(),await Be(),X(y.get().download)?Ts():we()}async function Ia(e,t,s){const a=y.get(),n=s||a.sourceId;if(!n)return y.patch({downloadError:"Choose a model source first."}),null;if(a.downloadLoading||X(a.download))return y.patch({downloadError:"A model download is already in progress."}),null;const i=Date.now();y.patch({downloadLoading:!0,downloadError:null,lastError:null});try{const r=await m.downloadModel(n,e,t);return y.patch({download:r||{},downloadLoading:!1,downloadError:null}),X(r)&&Ce&&Ce.client.getStatus()!=="connected"&&(Ft(),Ts()),P("model_download",{ok:!0,duration_ms:Date.now()-i}),r||null}catch(r){return P("model_download",{ok:!1,duration_ms:Date.now()-i,error:r}),y.patch({downloadLoading:!1,downloadError:r?.message||"Could not start model download."}),null}}async function ui(){const e=y.get(),t=e.download?.source_id||e.sourceId;if(!t)return null;const s=Date.now();try{const a=await m.cancelModelDownload(t);return y.patch({download:a||e.download,downloadError:null}),P("model_download_cancel",{ok:!0,duration_ms:Date.now()-s}),a||null}catch(a){return P("model_download_cancel",{ok:!1,duration_ms:Date.now()-s,error:a}),y.patch({downloadError:a?.message||"Could not cancel the download."}),null}}async function hi(e){const t=y.get().selectedModelPath,s=Date.now();y.patch({selectedModelPath:e,lastError:null});try{return await m.saveSettings({model_path:e}),await Bt(),P("select_model",{ok:!0,duration_ms:Date.now()-s}),!0}catch(a){return P("select_model",{ok:!1,duration_ms:Date.now()-s,error:a}),y.patch({selectedModelPath:t,lastError:a?.message||"Could not select the model."}),!1}}let Ce=null,ot=null;function Zt(){if(Ce){we(),ot&&typeof document<"u"&&document.removeEventListener("visibilitychange",ot),ot=null;for(const e of Ce.offs)try{e()}catch{}Ce=null}}function gi(e=ue){if(Ce&&Ce.client===e)return Zt;Zt();const t=[];t.push(e.on("model_download",n=>{Da(n)}));let s=null,a=!1;return t.push(e.onStatus(n=>{const i=s;if(s=n,n==="connected"){const r=a;a=!0,(r||i!==null&&i!=="connecting"&&i!=="idle")&&aa()}else a&&(n==="disconnected"||n==="connecting")&&X(y.get().download)&&(Ft(),Ts())})),typeof document<"u"&&(ot=()=>{if(document.hidden){we();return}aa()},document.addEventListener("visibilitychange",ot)),Ce={client:e,offs:t},Zt}const D={loadLocalModels:Bt,loadModelSources:Is,loadModelsTab:ni,searchModels:gt,loadMoreModels:Zn,selectSource:ei,openModelDetail:ii,closeModelDetail:ri,setQuery:oi,setSort:li,setQuantizationFilter:di,setFitsGpuFilter:ci,setLocalSearch:Yn,setLocalSort:Xn,startModelDownload:Ia,cancelModelDownload:ui,selectModelPath:hi,loadDownloads:Be,deleteDownload:ti,resumeDownload:si,loadModelPlugins:As,setModelSourceEnabled:ai},E={filesByRunner:new Map,activeRunnerId:"default",loading:!1,error:null,privateListeners:[],subscribe(e){return this.privateListeners.push(e),()=>{this.privateListeners=this.privateListeners.filter(t=>t!==e)}},setLoading(e){this.loading=e,this.privateListeners.forEach(t=>t())},setError(e){this.error=e,this.privateListeners.forEach(t=>t())},setFiles(e,t="default"){this.filesByRunner.set(t,e),this.privateListeners.forEach(s=>s())},getFiles(e){const t=e??this.activeRunnerId;return this.filesByRunner.get(t)??[]},setActiveRunner(e){this.activeRunnerId=e,this.privateListeners.forEach(t=>t())}},gs=4e3,na=2e5,Aa={connection:"idle",state:"idle",lifecycle:"idle",operation:null,run:null,logs:[],partialLines:{},currentItemId:null,pendingApproval:null,pendingReview:null,commandReview:null,tasks:[],taskOutputs:{},context:null,toolItemId:null,toolEvent:null,seenSnapshot:!1,lastActiveItemId:null,busy:{},lastError:null},_=zt(Aa),O=_;function Re(e,t){const s=_.get();!!s.busy[e]!==t&&_.patch({busy:{...s.busy,[e]:t}})}function ms(e){return e.length>gs?e.slice(-gs):e}function Ze(e,t="info"){typeof window>"u"||window.dispatchEvent(new CustomEvent("toast",{detail:{message:e,type:t},bubbles:!0,composed:!0}))}function mi(e,t){const s=String(t)+":";let a=!1;const n={};for(const[i,r]of Object.entries(e))i.startsWith(s)?a=!0:n[i]=r;return a?n:e}function Ta(e,t){const s=e.pendingApproval?e.pendingApproval.id:null,a=t?t.id:null;return{pendingApproval:t,pendingReview:a!==s?null:e.pendingReview}}function Oa(e,t={}){if(!e)return;const s=_.get(),a=s.run?s.run.id:null,n=String(e.state||"idle"),i=e.run??null,r=i?i.id:null,d=!!(i&&a!==null&&r!==a)||!!(i&&a===null),l=n==="running"&&!!i&&a!==r,u=Array.isArray(e.tasks)?e.tasks:s.tasks;let g=s.logs,h=s.partialLines;t.rebuildLogs?(g=ms(Array.isArray(e.logs)?e.logs:[]),h={}):(l||d&&n==="running")&&(g=[],h={}),!t.rebuildLogs&&g.length===0&&Array.isArray(e.logs)&&e.logs.length&&(g=ms(e.logs)),n==="idle"&&(h={});const c=Ta(s,e.pending_approval??null);_.set({...s,state:n,lifecycle:String(e.lifecycle||n),operation:e.operation??null,run:i,logs:g,partialLines:h,currentItemId:e.current_item_id??null,pendingApproval:c.pendingApproval,pendingReview:c.pendingReview,tasks:u,taskOutputs:l?{}:s.taskOutputs,context:e.context??null,seenSnapshot:!0,lastActiveItemId:l?null:s.lastActiveItemId})}function Ut(e,t={}){Oa(e,{rebuildLogs:t.rebuildLogs??!0})}function fi(e){Oa(e,{rebuildLogs:!1})}function bi(e){if(!e)return;const t=_.get();_.set({...t,state:"idle",lifecycle:"idle",run:e,currentItemId:null,pendingApproval:null,pendingReview:null,tasks:Array.isArray(e.tasks)?e.tasks:t.tasks,context:null,partialLines:{}})}function es(e){if(!e||!e.id)return;const s=[..._.get().tasks],a=s.findIndex(n=>n.id===e.id);a>=0?s[a]={...s[a],...e}:s.push(e),_.patch({tasks:s})}function vi(e){if(!e)return;const t=_.get(),s=mi(t.partialLines,e.item_id??null),a=ms([...t.logs,e]);_.patch({logs:a,partialLines:s})}function yi(e){if(!e||!e.text)return;const t=String(e.item_id??"")+":"+String(e.stream||"stdout"),s=_.get();_.patch({partialLines:{...s.partialLines,[t]:String(e.text)}})}function xi(e){const t=_.get(),s=Ta(t,e??null);_.patch(s)}function wi(e){if(!e||!e.approval_id)return;const t=_.get();if(e.kind==="command-review"){_.patch({commandReview:e});return}if(e.kind!=="approval")return;const s=t.pendingApproval;!s||s.id!==e.approval_id||_.patch({pendingReview:e})}function $i(e){e&&_.patch({context:e})}function _i(e){e&&_.patch({toolItemId:e.item_id??null,toolEvent:e})}function Na(e){if(!e)return!1;const t=_.get(),s=e.run;return!t.run||!s?!1:t.run.id>s.id||t.run.id===s.id&&t.state==="idle"&&e.state==="running"||t.run.id===s.id&&(t.state==="running"||t.state==="stopping")}function ke(e){if(!e||!Array.isArray(e.items))return[];const t=e.items,s=new Set;for(const a of t)a.parent_id!=null&&a.status==="failed"&&s.add(a.parent_id);return t.filter(a=>!(a.status!=="failed"||a.parent_id==null&&s.has(a.id)))}let Ve=null;function ki(e=ue){if(Ve&&Ve.client===e)return ts;ts();const t=[];let s=!1,a=!1;return t.push(e.onStatus(n=>{_.patch({connection:n}),n==="disconnected"?s&&(a=!0):n==="connected"&&(s=!0,a&&(a=!1,Ba()))})),t.push(e.on("snapshot",n=>{n&&typeof n=="object"&&Ut(n,{rebuildLogs:!0})})),t.push(e.on("status",n=>{n&&typeof n=="object"&&fi(n)})),t.push(e.on("item",n=>{if(!n||!n.item)return;const r=_.get().run;if(!r)return;const d=Array.isArray(r.items)?[...r.items]:[],l=d.findIndex(g=>g.id===n.item.id);l>=0?d[l]={...d[l],...n.item}:(d.push(n.item),d.sort((g,h)=>(g.position||0)-(h.position||0)||(g.step_index||0)-(h.step_index||0)||g.id-h.id));const u={...r,items:d,completed_items:n.completed_items??r.completed_items,completed_steps:n.completed_steps!=null?n.completed_steps:r.completed_steps};_.patch({run:u,currentItemId:n.current_item_id??null})})),t.push(e.on("log",n=>{n&&typeof n=="object"&&vi(n)})),t.push(e.on("log_partial",n=>{yi(n)})),t.push(e.on("approval",n=>{xi(n)})),t.push(e.on("review",n=>{wi(n)})),t.push(e.on("tool",n=>{_i(n)})),t.push(e.on("context",n=>{$i(n)})),t.push(e.on("run",n=>{if(!n||typeof n!="object")return;const i=n.run;bi(i),i&&(i.status==="success"?Ze(`Run #${i.id} finished successfully.`,"success"):i.status==="cancelled"?Ze(`Run #${i.id} was stopped.`,"info"):Ze(`Run #${i.id} failed. Open history for details.`,"error"))})),t.push(e.on("task_spawned",n=>{es(n)})),t.push(e.on("task_status",n=>{es(n)})),t.push(e.on("task_exit",n=>{if(es(n),!n)return;const i=n.title||n.id;n.status==="success"?Ze(`Background task finished · ${i}`,"success"):(n.status==="failed"||n.status==="interrupted")&&Ze(`Background task failed · ${i}`,"error")})),t.push(e.on("task_output",n=>{if(!n||!n.id)return;const i=_.get(),r=i.tasks.map(l=>l.id===n.id?{...l,last_activity:n.ts??l.last_activity}:l);let d=(i.taskOutputs[n.id]||"")+(n.text??"")+`
`;d.length>na&&(d=d.slice(-na)),_.patch({tasks:r,taskOutputs:{...i.taskOutputs,[n.id]:d}})})),Ve={client:e,offs:t},ts}function ts(){if(Ve){for(const e of Ve.offs)try{e()}catch{}Ve=null}}async function Si(e,t){if(_.get().busy.start)return null;const s=Date.now();Re("start",!0),_.patch({lastError:null});try{const a=await m.startRun(e,t);return a&&!Na(a)&&Ut(a,{rebuildLogs:!1}),P("run_start",{ok:!0,duration_ms:Date.now()-s}),a||null}catch(a){return P("run_start",{ok:!1,duration_ms:Date.now()-s,error:a}),_.patch({lastError:a?.message||"Could not start the run."}),null}finally{Re("start",!1)}}async function Ei(){if(_.get().busy.stop)return!1;const e=Date.now();Re("stop",!0),_.patch({lastError:null});try{return await m.stopRun(),P("run_stop",{ok:!0,duration_ms:Date.now()-e}),!0}catch(t){return P("run_stop",{ok:!1,duration_ms:Date.now()-e,error:t}),_.patch({lastError:t?.message||"Could not stop the run."}),!1}finally{Re("stop",!1)}}async function Pi(e){const t=_.get().pendingApproval;if(!t||_.get().busy.approval)return!1;const s=Date.now();Re("approval",!0),_.patch({lastError:null});try{return await m.decideApproval(t.id,e),P("approval_decide",{ok:!0,duration_ms:Date.now()-s}),!0}catch(a){return P("approval_decide",{ok:!1,duration_ms:Date.now()-s,error:a}),_.patch({lastError:a?.message||"Could not answer the approval."}),!1}finally{Re("approval",!1)}}async function za(e,t,s=!1){if(!t.length||_.get().busy.retry)return null;const a=Date.now();Re("retry",!0),_.patch({lastError:null});try{const n=await m.retryRun(e,t,s);return n&&!Na(n)&&Ut(n,{rebuildLogs:!1}),P("run_retry",{ok:!0,duration_ms:Date.now()-a}),n||null}catch(n){return P("run_retry",{ok:!1,duration_ms:Date.now()-a,error:n}),_.patch({lastError:n?.message||"Could not retry the run."}),null}finally{Re("retry",!1)}}async function Ci(e=!1){const t=_.get().run;if(!t)return null;const s=ke(t);return s.length?za(t.id,s.map(a=>a.id),e):null}async function Ri(e,t={}){const s=_.get().run;if(!s)return null;const a=t.offset??0;try{const n=await m.getTaskOutput(s.id,e,a,t.limit??204800),i=_.get(),r=i.taskOutputs[e]||"",d=a>0?r+(n.text||""):n.text||"";return _.patch({taskOutputs:{...i.taskOutputs,[e]:d}}),n}catch(n){return _.patch({lastError:n?.message||"Could not load task output."}),null}}async function Mi(e){const t=_.get().run;if(!t)return!1;try{return await m.stopTask(t.id,e),!0}catch(s){return _.patch({lastError:s?.message||"Could not stop the task."}),!1}}async function Li(){try{const t=(await m.getState())?.runner;return t&&Ut(t,{rebuildLogs:!0}),t||null}catch(e){return _.patch({lastError:e?.message||"Could not load the runner state."}),null}}async function Ba(){const e=_.get().run;if(!e)return null;const t=e.id;try{const s=await m.getRunTasks(t),a=Array.isArray(s?.tasks)?s.tasks:[],n=_.get();return!n.run||n.run.id!==t?null:(_.patch({tasks:a}),a)}catch{return null}}const re={startRun:Si,stopRun:Ei,decideApproval:Pi,retryItems:za,retryFailed:Ci,loadTaskOutput:Ri,stopTask:Mi,refreshSnapshot:Li,refreshTasks:Ba},Fa="hr-active-runner";function Di(){try{return localStorage.getItem(Fa)||"default"}catch{return"default"}}const Ua={runners:[],activeRunnerId:Di(),loaded:!1,loading:!1,error:null,busy:{}},R=zt(Ua);function jt(e){try{localStorage.setItem(Fa,e)}catch{}R.patch({activeRunnerId:e})}function et(e=R.get()){return e.runners.find(t=>t.id===e.activeRunnerId)||null}async function ve(){const e=R.get();if(e.loading)return e.runners;R.patch({loading:!0,error:null});try{const t=await m.getRunners(),s=Array.isArray(t?.runners)?t.runners:[],n=s.some(i=>i.id===R.get().activeRunnerId)?R.get().activeRunnerId:"default";return n!==R.get().activeRunnerId&&jt(n),R.patch({runners:s,loaded:!0,loading:!1,error:null}),s}catch(t){return R.patch({loaded:!0,loading:!1,error:t?.message||"Could not load runners."}),R.get().runners}}function ja(e){!R.get().runners.some(s=>s.id===e)&&e!=="default"||jt(e)}async function Ii(e,t){if(R.get().busy.create)return null;R.patch({busy:{...R.get().busy,create:!0},error:null});try{const s=t||R.get().activeRunnerId||"default",a=await m.createRunner(e,s),n=Array.isArray(a?.runners)?a.runners:[];return R.patch({runners:n,activeRunnerId:a.runner.id,error:null}),jt(a.runner.id),a.runner}catch(s){throw R.patch({error:s?.message||"Could not create runner."}),s}finally{R.patch({busy:{...R.get().busy,create:!1}})}}async function Ai(e,t){R.patch({error:null});try{const s=await m.renameRunner(e,t),a=Array.isArray(s?.runners)?s.runners:[];return R.patch({runners:a,error:null}),s.runner}catch(s){throw R.patch({error:s?.message||"Could not rename runner."}),s}}async function Ti(e){R.patch({error:null});try{const t=await m.deleteRunner(e),s=Array.isArray(t?.runners)?t.runners:[],a=R.get().activeRunnerId,n=a===e?"default":a;return R.patch({runners:s,activeRunnerId:n,error:null}),n!==a&&jt(n),!0}catch(t){throw R.patch({error:t?.message||"Could not remove runner."}),t}}function Oi(){E.filesByRunner.clear(),E.activeRunnerId="default",E.loading=!1,E.error=null,E.setActiveRunner("default"),R.reset({...Ua,runners:[],activeRunnerId:"default",loaded:!1,loading:!1,error:null,busy:{}});try{localStorage.removeItem("hr-active-runner")}catch{}_.reset({...Aa,run:null,logs:[],partialLines:{},tasks:[],taskOutputs:{},context:null,pendingApproval:null,pendingReview:null,toolEvent:null,busy:{},lastError:null}),w.reset({...Ea,runs:[],detail:null,detailRunId:null,itemLogs:{},itemLogsLoading:{},itemLogsError:{},lastError:null}),y.reset({...Ma,localModels:[],localDirs:[],sources:[],results:[],detail:null,download:{},downloads:[],modelPlugins:[],lastError:null})}var Ni=Object.defineProperty,zi=Object.getOwnPropertyDescriptor,ge=(e,t,s,a)=>{for(var n=a>1?void 0:a?zi(t,s):t,i=e.length-1,r;i>=0;i--)(r=e[i])&&(n=(a?r(t,s,n):r(n))||n);return a&&n&&Ni(t,s,n),n};const ia=["queue","runner","history","models","performance","settings"],fs={engine:"settings-engine",workspace:"settings-workspace",sandbox:"settings-sandbox",data:"settings-data",performance:"settings-performance",plugins:"settings-plugins",mcps:"settings-mcps",system:"settings-system",diagnostics:"settings-diagnostics"},ra=new Set(Object.values(fs));let le=class extends V{constructor(){super(...arguments),this.tab="queue",this.collapsed=!1,this.perfEnabled=!1,this.settingsSection="settings-engine",this.historyRunId=null,this.sessionExpired=!1,this.sessionExpiredMessage="",this.sessionMenuOpen=!1,this.loggingOut=!1,this.lastHandledHash="",this.routeReady=!1,this._onDocumentClick=e=>{this.sessionMenuOpen&&(e.composedPath().some(t=>t?.classList?.contains?.("session-menu-wrap"))||(this.sessionMenuOpen=!1))},this._onLocationChange=()=>{if(!this.routeReady)return;const e=this._parseHash(),t=e.tab==="performance"&&!this.perfEnabled?{tab:"queue"}:e,s=this._hashFor(t),a=this._hashFor({tab:this.tab,section:this.settingsSection,runId:this.historyRunId});window.location.hash===s&&a===s||this._syncFromLocation()},this._onSessionExpired=e=>{this.sessionExpired=!0,this.sessionExpiredMessage=e.detail?.message||"The operator session is no longer valid. Open the fresh first-run URL printed in the terminal."},this._reloadSession=()=>{window.location.reload()},this._openCheckin=()=>{window.location.assign("/")},this._toggleSessionMenu=()=>{this.loggingOut||(this.sessionMenuOpen=!this.sessionMenuOpen)},this._logout=async()=>{if(!this.loggingOut){this.loggingOut=!0,this.sessionMenuOpen=!1;try{await m.logout(),ue.disconnect(),Oi(),window.location.replace("/")}catch(e){this.loggingOut=!1,window.dispatchEvent(new CustomEvent("toast",{detail:{message:e?.message||"Could not log out.",type:"error"},bubbles:!0,composed:!0}))}}}}connectedCallback(){super.connectedCallback(),window.addEventListener("hashchange",this._onLocationChange),window.addEventListener("popstate",this._onLocationChange),window.addEventListener("session-expired",this._onSessionExpired),document.addEventListener("click",this._onDocumentClick)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("hashchange",this._onLocationChange),window.removeEventListener("popstate",this._onLocationChange),window.removeEventListener("session-expired",this._onSessionExpired),document.removeEventListener("click",this._onDocumentClick)}_parseHash(e=window.location.hash){let t=String(e||"").replace(/^#\/?/,"");try{t=decodeURIComponent(t)}catch{}const s=t.split("/").filter(Boolean);let a=s[0]||"queue";if(a==="plugins"&&(a="settings",s.splice(0,1,"settings","plugins")),!ia.includes(a))return{tab:"queue"};if(a==="history"){const n=s[1]||"",i=/^\d+$/.test(n)?Number(n):null;return{tab:"history",runId:i&&i>0?i:null}}if(a==="settings"){const n=(s[1]||"").trim();return{tab:"settings",section:ra.has(n)?n:fs[n]||"settings-engine"}}return{tab:a}}_targetToRoute(e){if(typeof e=="string")return this._parseHash("#"+e);const t=e?.tab;if(!ia.includes(t))return{tab:"queue"};const s=t;if(s==="settings"){const a=String(e.section||"settings-engine"),n=ra.has(a)?a:fs[a]||"settings-engine";return{tab:s,section:n}}if(s==="history"){const a=Number(e.runId);return{tab:s,runId:Number.isFinite(a)&&a>0?a:null}}return{tab:s}}_hashFor(e){return e.tab==="history"&&e.runId?`#history/${e.runId}`:e.tab==="settings"&&e.section&&e.section!=="settings-engine"?`#settings/${e.section.replace(/^settings-/,"")}`:`#${e.tab}`}_applyRoute(e){this.tab=e.tab,Pn(e.tab),e.tab==="history"?this.historyRunId=e.runId??null:this.historyRunId=null,e.tab==="settings"&&(this.settingsSection=e.section||"settings-engine");const t=this._hashFor(e);this.lastHandledHash=t}async _confirmLeaveSettings(e){if(this.tab!=="settings"||e==="settings")return!0;const t=this.renderRoot.querySelector("settings-panel");return t&&typeof t.confirmLeave=="function"?!!await t.confirmLeave():!0}async _syncFromLocation(){const e=this._parseHash();let t=e.tab==="performance"&&!this.perfEnabled?{tab:"queue"}:e;const s=this._hashFor(t);if(!await this._confirmLeaveSettings(t.tab)){const a=this._hashFor({tab:this.tab,section:this.settingsSection,runId:this.historyRunId});window.history.replaceState({},"",a),this.lastHandledHash=a;return}s!==window.location.hash&&window.history.replaceState({},"",s),this._applyRoute(t)}async firstUpdated(){let e={};try{e=await m.getSettingsValues(),this.perfEnabled=!!e.perf_enabled,_a(!!e.diagnostics_enabled)}catch{}const t=this._parseHash(),s=t.tab==="performance"&&!this.perfEnabled?{tab:"queue"}:t;this._applyRoute(s),this.routeReady=!0;const a=this._hashFor(s);window.location.hash!==a&&window.history.replaceState({},"",a),this.lastHandledHash=a}_onPerfEnabledChanged(e){const t=!!e.detail;this.perfEnabled=t,!t&&this.tab==="performance"&&this._select("queue")}toggleTheme(){const e=document.documentElement,s=(e.getAttribute("data-theme")||"light")==="dark"?"light":"dark";e.setAttribute("data-theme",s);try{localStorage.setItem("theme",s)}catch{}}toggleSidebar(){this.collapsed=!this.collapsed}async _select(e){let t=this._targetToRoute(e);if(t.tab==="performance"&&!this.perfEnabled&&(t={tab:"queue"}),!await this._confirmLeaveSettings(t.tab))return;const s=this._hashFor(t),a=this._hashFor({tab:this.tab,section:this.settingsSection,runId:this.historyRunId}),n=t.tab===this.tab&&(t.tab!=="settings"||t.section===this.settingsSection)&&(t.tab!=="history"||(t.runId??null)===(this.historyRunId??null));this._applyRoute(t),s!==window.location.hash?window.history.pushState({tab:t.tab},"",s):s!==a&&window.history.replaceState({tab:t.tab},"",s),this.lastHandledHash=s,n&&t.tab==="history"&&t.runId}render(){return o`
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
          <div class="sidebar-footer">
            <div class="session-menu-wrap">
              <button
                id="sessionMenuBtn"
                type="button"
                title="Session menu"
                aria-haspopup="menu"
                aria-expanded=${this.sessionMenuOpen?"true":"false"}
                ?disabled=${this.loggingOut}
                @click=${this._toggleSessionMenu}
              >${this.loggingOut?"…":"Session"}</button>
              ${this.sessionMenuOpen?o`
                    <div class="session-menu" role="menu" aria-label="Session menu">
                      <button
                        id="logoutBtn"
                        type="button"
                        role="menuitem"
                        ?disabled=${this.loggingOut}
                        @click=${this._logout}
                      >${this.loggingOut?"Logging out…":"Log out"}</button>
                    </div>
                  `:p}
            </div>
          </div>
        </aside>
        <div class="main-col">
          <main class="content">
            ${this.tab==="queue"?o`<queue-panel></queue-panel>`:p}
            ${this.tab==="runner"?o`<runner-panel></runner-panel>`:p}
            ${this.tab==="history"?o`<history-panel .initialRunId=${this.historyRunId}></history-panel>`:p}
            ${this.tab==="models"?o`<models-panel></models-panel>`:p}
            ${this.tab==="performance"?o`<performance-panel></performance-panel>`:p}
            ${this.tab==="settings"?o`<settings-panel .initialSection=${this.settingsSection}></settings-panel>`:p}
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
                ${this.sessionExpiredMessage?o`<p><code>${this.sessionExpiredMessage}</code></p>`:p}
                <div class="session-actions">
                  <button type="button" @click=${this._reloadSession}>Reload</button>
                  <button type="button" class="primary" @click=${this._openCheckin}>Open check-in page</button>
                </div>
              </div>
            </div>
          `:p}
    `}};le.styles=[yn,Z`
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
    .sidebar-header .actions { margin-left:auto; display:flex; gap:8px; align-items:center; }
    .sidebar-header .actions button { background:transparent; border:1px solid var(--border); padding:4px 8px; border-radius:6px; cursor:pointer; color:inherit; font:inherit; }
    .session-menu-wrap { position:relative; }
    .sidebar-footer {
      margin-top:auto; padding:10px 12px; border-top:1px solid var(--border);
    }
    .sidebar-footer .session-menu-wrap > button {
      width:100%; background:transparent; border:1px solid var(--border);
      padding:6px 9px; border-radius:7px; cursor:pointer; color:inherit;
      font:inherit; font-size:12.5px; text-align:left;
    }
    .sidebar-footer .session-menu-wrap > button:hover:not(:disabled) {
      background:var(--surface-2, rgba(120,120,128,.1));
    }
    .sidebar-footer .session-menu {
      position:absolute; bottom:calc(100% + 6px); left:0; z-index:80;
      min-width:170px; display:grid; gap:2px; padding:5px;
      background:var(--surface, #ffffff); color:var(--text, #1d1d1f);
      border:1px solid var(--border);
      border-radius:9px; box-shadow:var(--shadow-md, 0 8px 24px rgba(0,0,0,.18));
    }
    :host-context([data-theme="dark"]) .sidebar-footer .session-menu {
      background:var(--surface, #1c1c1e); color:var(--text, #f5f5f7);
    }
    .sidebar-footer .session-menu button {
      width:100%; text-align:left; padding:7px 10px; border:none;
      border-radius:6px; background:transparent; color:var(--text);
      font-size:12.5px; white-space:nowrap;
    }
    .sidebar-footer .session-menu button:hover:not(:disabled) {
      background:var(--surface-2, rgba(120,120,128,.12));
    }
    .sidebar-footer .session-menu button:disabled { opacity:.5; cursor:not-allowed; }
    .sidebar.collapsed .sidebar-footer { padding:8px 6px; }
    .sidebar.collapsed .sidebar-footer .session-menu-wrap > button {
      padding:6px 0; text-align:center; font-size:11px;
    }
    .sidebar.collapsed .sidebar-footer .session-menu { left:calc(100% + 6px); bottom:0; }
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
  `];ge([f()],le.prototype,"tab",2);ge([f()],le.prototype,"collapsed",2);ge([f()],le.prototype,"perfEnabled",2);ge([f()],le.prototype,"settingsSection",2);ge([f()],le.prototype,"historyRunId",2);ge([f()],le.prototype,"sessionExpired",2);ge([f()],le.prototype,"sessionExpiredMessage",2);ge([f()],le.prototype,"sessionMenuOpen",2);ge([f()],le.prototype,"loggingOut",2);le=ge([te("app-shell")],le);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Bi={CHILD:2},Fi=e=>(...t)=>({_$litDirective$:e,values:t});class Ui{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,s,a){this._$Ct=t,this._$AM=s,this._$Ci=a}_$AS(t,s){return this.update(t,s)}update(t,s){return this.render(...s)}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class bs extends Ui{constructor(t){if(super(t),this.it=p,t.type!==Bi.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===p||t==null)return this._t=void 0,this.it=t;if(t===Ne)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;const s=[t];return s.raw=s,this._t={_$litType$:this.constructor.resultType,strings:s,values:[]}}}bs.directiveName="unsafeHTML",bs.resultType=1;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class vs extends bs{}vs.directiveName="unsafeSVG",vs.resultType=2;const Le=Fi(vs);var ji=Object.defineProperty,qi=Object.getOwnPropertyDescriptor,qt=(e,t,s,a)=>{for(var n=a>1?void 0:a?qi(t,s):t,i=e.length-1,r;i>=0;i--)(r=e[i])&&(n=(a?r(t,s,n):r(n))||n);return a&&n&&ji(t,s,n),n};const oa=[{id:"queue",label:"Queue",icon:"queue"},{id:"runner",label:"Runner",icon:"runner"},{id:"history",label:"History",icon:"history"},{id:"models",label:"Models",icon:"models"},{id:"performance",label:"Performance",icon:"performance"},{id:"settings",label:"Settings",icon:"settings"}];function Hi(e){switch(e){case"queue":return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h10"/></svg>';case"runner":return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>';case"history":return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 16 14"/></svg>';case"models":return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>';case"performance":return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 17 9 11 13 15 21 7"/><polyline points="14 7 21 7 21 14"/></svg>';case"settings":return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.09a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';default:return""}}let Ke=class extends V{constructor(){super(...arguments),this.value="queue",this.perfEnabled=!1,this.active="queue"}updated(e){e.has("value")&&oa.some(t=>t.id===this.value)&&(this.active=this.value)}_select(e){this.dispatchEvent(new CustomEvent("select",{detail:e,bubbles:!0,composed:!0}))}render(){return o`
      <nav aria-label="Main navigation">
        ${oa.filter(e=>e.id!=="performance"||this.perfEnabled).map(e=>o`
          <button
            class=${this.active===e.id?"active":""}
            @click=${()=>this._select(e.id)}
            title=${e.label}
            aria-label=${e.label}
            aria-current=${this.active===e.id?"page":"false"}
          >
            <span class="icon">${Le(Hi(e.icon))}</span>
            <span class="label">${e.label}</span>
          </button>
        `)}
      </nav>
    `}};Ke.styles=Z`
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
  `;qt([ee({type:String})],Ke.prototype,"value",2);qt([ee({type:Boolean})],Ke.prototype,"perfEnabled",2);qt([f()],Ke.prototype,"active",2);Ke=qt([te("side-nav")],Ke);var Wi=Object.defineProperty,Vi=Object.getOwnPropertyDescriptor,q=(e,t,s,a)=>{for(var n=a>1?void 0:a?Vi(t,s):t,i=e.length-1,r;i>=0;i--)(r=e[i])&&(n=(a?r(t,s,n):r(n))||n);return a&&n&&Wi(t,s,n),n};const Gi={refresh:'<path d="M20 11.5a8 8 0 1 1-2.4-5.7"/><path d="M20 4v5.2h-5.2"/>',trash:'<path d="M4 7h16M9.5 7V5h5v2M18 7l-1 13H7L6 7"/><path d="M10 11v5M14 11v5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>'};function ss(e){return Le('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(Gi[e]||"")+"</svg>")}function vt(e,t="info"){window.dispatchEvent(new CustomEvent("toast",{detail:{message:e,type:t},bubbles:!0,composed:!0}))}function ye(e){return e==null||Number.isNaN(Number(e))?"—":Math.round(Number(e))+"%"}function Ki(e){return e==null||Number.isNaN(Number(e))?"—":Number(e).toFixed(1)+" W"}function ys(e){return e==null||Number.isNaN(Number(e))?"—":Number(e).toFixed(0)+" °C"}function la(e){return e==null||Number.isNaN(Number(e))?"—":M(e)+"/s"}function da(e){if(e==null||Number.isNaN(Number(e)))return"—";const t=Number(e);return t>0&&t<1?Math.round(t*1e3)+" ms":ce(t*1e3)}function $e(e){return e==null||!Number.isFinite(Number(e))?"—":Se(e)+" tok"}function Lt(e){if(e==null||!Number.isFinite(Number(e)))return"—";const t=Number(e);return(t>=100?Math.round(t).toLocaleString():t.toFixed(1))+" tok/s"}function je(e){return e==null||!Number.isFinite(Number(e))?"—":Math.round(Number(e)).toLocaleString()}function Qi(e){if(e==null||Number.isNaN(Number(e)))return"—";const t=Number(e);return t<1e3?Math.round(t)+" ms":ce(t)}function Ji(e){if(!e)return"—";const t=new Date(e);return Number.isNaN(t.getTime())?"—":t.toLocaleString([],{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}const xs=[10,25,50,100],Dt=10;function Yi(e,t){try{const s=localStorage.getItem(e);return s===null?t:s}catch{return t}}function Xi(e,t){try{localStorage.setItem(e,t)}catch{}}function Zi(){const e=Number(Yi("hr-perf-history-limit",String(Dt)));return xs.includes(e)?e:Dt}const er=[{key:"cpu",label:"System CPU",format:ye},{key:"rss",label:"App RAM",format:M},{key:"gpu",label:"GPU",format:ye},{key:"power",label:"GPU power",format:Ki},{key:"cpu_temp",label:"CPU temp",format:ys},{key:"gpu_temp",label:"GPU temp",format:ys},{key:"disk_read",label:"Disk read",format:la},{key:"disk_write",label:"Disk write",format:la},{key:"kv_cache",label:"KV cache",format:ye},{key:"prompt_tps",label:"Prompt tok/s",format:Lt},{key:"decode_tps",label:"Decode tok/s",format:Lt},{key:"requests",label:"Active requests",format:je},{key:"context_tokens",label:"Context",format:$e},{key:"gpu_mem_used",label:"VRAM Used",format:M}];function tr(e){const t=(e||[]).map((i,r)=>[r,Number(i)]).filter(([,i])=>i!=null&&Number.isFinite(i));if(t.length<2)return null;let s=Math.min(...t.map(i=>i[1])),a=Math.max(...t.map(i=>i[1]));a-s<1e-9&&(a=s+1,s=Math.max(0,s-1));const n=Math.max(1,(e||[]).length-1);return t.map(([i,r])=>{const d=i/n*100,l=30-(r-s)/(a-s)*28;return d.toFixed(2)+","+l.toFixed(2)}).join(" ")}function sr(e){return Le('<svg class="perf-spark-svg" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true"><polyline points="'+e+'" vector-effect="non-scaling-stroke" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"></polyline></svg>')}function ar(e){const t=(e||[]).map((l,u)=>[u,Number(l)]).filter(([,l])=>l!=null&&Number.isFinite(l));if(t.length<2)return null;const s=Math.min(...t.map(l=>l[1])),a=Math.max(...t.map(l=>l[1]));let n=s,i=a;if(i-n<1e-9){const l=Math.max(1,Math.abs(n)*.05);n=Math.max(0,n-l),i=i+l,i-n<1e-9&&(i=n+1)}else{const l=(i-n)*.08;n=Math.max(0,n-l),i+=l}const r=Math.max(1,t.length-1);return{points:t.map(([l,u])=>{const g=l/r*100,h=32-(u-n)/(i-n)*28;return g.toFixed(2)+","+h.toFixed(2)}).join(" "),min:s,max:a}}function nr(e){return Le('<svg class="perf-chart-svg" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true"><polyline points="'+e+'" vector-effect="non-scaling-stroke" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"></polyline></svg>')}let B=class extends V{constructor(){super(...arguments),this.summary=null,this.series={},this.runs=[],this.models=[],this.seriesError="",this.historyError="",this.modelsError="",this.seriesRange=900,this.historyDays=14,this.historyLimit=Zi(),this.historyPage=1,this.historyTotal=0,this.modelDays=30,this.settings={},this.llama={},this.error="",this.loaded=!1,this.busy={},this.resetOpen=!1,this.resetPending=!1,this.pollTick=0,this.requestId=0,this.seriesRequestId=0,this.historyRequestId=0,this.modelsRequestId=0,this._onVisibilityChange=()=>{document.hidden||this._poll(!0)},this._onSeriesRangeChange=e=>{this.seriesRange=Number(e.target.value)||900,this._loadSeries()},this._onHistoryRangeChange=e=>{this.historyDays=Number(e.target.value)||14,this.historyPage=1,this._loadHistory()},this._onHistoryLimitChange=e=>{const t=Number(e.target.value)||Dt;this.historyLimit=xs.includes(t)?t:Dt,Xi("hr-perf-history-limit",String(this.historyLimit)),this.historyPage=1,this._loadHistory()},this._onModelsRangeChange=e=>{this.modelDays=Number(e.target.value)||30,this._loadModels()},this._refresh=async()=>{if(!this._busy("refresh")){this._setBusy("refresh",!0);try{await Promise.allSettled([this._loadSettings(),this._loadLlamaStatus(),this._loadSummary(),this._loadSeries(),this._loadHistory(),this._loadModels()])}finally{this._setBusy("refresh",!1)}}},this._exportPerformance=async()=>{if(!this._busy("export")){this._setBusy("export",!0);try{const e=await m.exportPerformance(),t=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),s=URL.createObjectURL(t),a=document.createElement("a");a.href=s,a.download="handoff-performance.json",document.body.appendChild(a),a.click(),a.remove(),window.setTimeout(()=>URL.revokeObjectURL(s),1e3),vt("Performance history exported.","success")}catch(e){vt(e?.message||"Could not export performance history.","error")}finally{this._setBusy("export",!1)}}},this._openReset=()=>{this.resetOpen=!0,this.resetPending=!1,this.updateComplete.then(()=>{this.renderRoot.querySelector("[data-focus-cancel]")?.focus()})},this._closeReset=()=>{this.resetPending||(this.resetOpen=!1,this.resetPending=!1)},this._confirmReset=async()=>{if(!this.resetPending){this.resetPending=!0;try{const e=await m.resetPerformance();this.summary=e.summary||null,this.error="",this.historyPage=1,this.historyTotal=0,await Promise.allSettled([this._loadSeries(),this._loadHistory(),this._loadModels()]),this.resetOpen=!1,this.resetPending=!1,vt("Performance history reset.","success")}catch(e){this.resetPending=!1,vt(e?.message||"Could not reset performance history.","error")}}},this._onWindowKey=e=>{this.resetOpen&&e.key==="Escape"&&(e.preventDefault(),this._closeReset())}}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._onWindowKey),document.addEventListener("visibilitychange",this._onVisibilityChange)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._onWindowKey),document.removeEventListener("visibilitychange",this._onVisibilityChange),this.pollTimer&&(window.clearInterval(this.pollTimer),this.pollTimer=void 0)}async firstUpdated(){await Promise.allSettled([this._loadSettings(),this._loadLlamaStatus(),this._loadSummary(),this._loadSeries(),this._loadHistory(),this._loadModels()]),this._startPolling()}_busy(e){return!!this.busy[e]}_setBusy(e,t){!!this.busy[e]!==t&&(this.busy={...this.busy,[e]:t})}_startPolling(){this.pollTimer||(this.pollTimer=window.setInterval(()=>this._poll(),4e3))}async _poll(e=!1){if(document.hidden)return;this.pollTick+=1;const t=[this._loadSummary(),this._loadSeries(),this._loadLlamaStatus()];(e||this.pollTick%3===0)&&t.push(this._loadHistory(),this._loadModels()),await Promise.allSettled(t)}async _loadSettings(){try{this.settings=await m.getSettingsValues()}catch{}}async _loadLlamaStatus(){try{this.llama=await m.getLlamaStatus()}catch{}}async _loadSummary(){const e=++this.requestId;try{const t=await m.getPerformanceSummary({light:!0});if(e!==this.requestId)return;if(!t||!t.enabled){this.summary=null,this.error="",this.loaded=!0,this.dispatchEvent(new CustomEvent("perf-enabled-changed",{detail:!1,bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("navigate-tab",{detail:"queue",bubbles:!0,composed:!0}));return}this.summary=t,this.error="",this.loaded=!0}catch(t){if(e!==this.requestId)return;this.error=t?.message||"Could not load performance data.",this.loaded=!0}}async _loadSeries(){const e=++this.seriesRequestId,t=this.seriesRange;try{const s=await m.getPerformanceSeries(t,60);if(e!==this.seriesRequestId)return;this.series=s&&s.enabled!==!1&&s.series&&typeof s.series=="object"?s.series:{},this.seriesError=""}catch(s){if(e!==this.seriesRequestId)return;this.seriesError=s?.message||"Could not load performance trends."}}async _loadHistory(){const e=++this.historyRequestId,t=this.historyDays,s=this.historyLimit,a=Math.max(0,(this.historyPage-1)*s);try{const n=await m.getPerformanceHistory(t,s,a);if(e!==this.historyRequestId)return;const i=n&&n.enabled!==!1&&Array.isArray(n.runs)?n.runs:[],r=Number(n?.total),d=Number.isFinite(r)?Math.max(0,r):i.length,l=Math.max(1,Math.ceil(d/s));if(this.historyPage>l){this.historyTotal=d,this.historyPage=l,this._loadHistory();return}this.runs=i,this.historyTotal=d,this.historyError=""}catch(n){if(e!==this.historyRequestId)return;this.historyError=n?.message||"Could not load run history."}}async _loadModels(){const e=++this.modelsRequestId,t=this.modelDays;try{const s=await m.getPerformanceModels(t);if(e!==this.modelsRequestId)return;this.models=s&&s.enabled!==!1&&Array.isArray(s.models)?s.models:[],this.modelsError=""}catch(s){if(e!==this.modelsRequestId)return;this.modelsError=s?.message||"Could not load model aggregates."}}_goHistoryPage(e){const t=Math.max(1,Math.ceil(this.historyTotal/this.historyLimit)),s=Math.max(1,Math.min(t,e));s!==this.historyPage&&(this.historyPage=s,this._loadHistory())}_seriesRangeLabel(){return{900:"Last 15 minutes",3600:"Last hour",21600:"Last 6 hours",86400:"Last 24 hours"}[this.seriesRange]||`Last ${Math.round(this.seriesRange/60)} minutes`}_goToHistory(e){e.preventDefault();const t=e.currentTarget,s=Number(t?.dataset?.perfRun);this.dispatchEvent(new CustomEvent("navigate-tab",{detail:Number.isFinite(s)&&s>0?{tab:"history",runId:s}:"history",bubbles:!0,composed:!0}))}_statusText(){return this.error?"Unavailable":this.summary?this.summary.enabled===!1?"Off":this.summary.status?.running?"Collecting":"Paused":this.loaded?"Paused":"Starting…"}_subText(){if(this.error)return this.error;if(this.summary?.error)return String(this.summary.error);const e=this.summary?.status?.last_error;return e?"Sampler warning: "+e:"Live app, AI, and host metrics from the background sampler."}_renderStats(){const e=this.summary?.live||{},t=this.summary?.averages||{},s=!!this.summary,a=ye(e.cpu_pct),n=s?t.cpu_pct==null?"System-wide busy time":"15m avg "+ye(t.cpu_pct)+" · load "+(e.load1==null?"—":Number(e.load1).toFixed(2)):"Waiting for the first sample",i=e.rss_bytes==null?"—":M(e.rss_bytes),r=s?t.peak_rss_bytes==null?"App process tree":"15m peak "+M(t.peak_rss_bytes)+" · "+(e.threads==null?"—":e.threads)+" threads":"—",d=Number(e.ai_processes)>0||Number(e.ai_rss_bytes)>0,l=d?M(e.ai_rss_bytes||0):"—",u=s?d?(e.ai_processes==null?0:e.ai_processes)+" processes · "+ye(e.ai_cpu_pct)+" CPU":"No AI processes running":"—",g=e.gpu_mem_used!=null&&e.gpu_mem_total?M(e.gpu_mem_used)+" / "+M(e.gpu_mem_total):"GPU memory unavailable",h=e.gpu_util==null?"—":ye(e.gpu_util),c=s?g+" · "+(e.gpu_temp_c==null?"—":ys(e.gpu_temp_c)):"—";return o`
      <div class="perf-stats" id="perfStats">
        <div class="perf-stat">
          <span class="perf-stat-label">System CPU</span>
          <strong id="perfCpu">${a}</strong>
          <span class="perf-stat-sub" id="perfCpuSub">${n}</span>
        </div>
        <div class="perf-stat">
          <span class="perf-stat-label">App memory</span>
          <strong id="perfRss">${i}</strong>
          <span class="perf-stat-sub" id="perfRssSub">${r}</span>
        </div>
        <div class="perf-stat">
          <span class="perf-stat-label">AI memory</span>
          <strong id="perfAiRss">${l}</strong>
          <span class="perf-stat-sub" id="perfAiRssSub">${u}</span>
        </div>
        <div class="perf-stat">
          <span class="perf-stat-label">GPU</span>
          <strong id="perfGpu">${h}</strong>
          <span class="perf-stat-sub" id="perfGpuSub">${c}</span>
        </div>
      </div>
    `}_renderActivity(){const e=this.summary?.live||{},t=this.summary?.totals?.today||{},s=Lt(e.llama_prompt_tps),a=Lt(e.llama_decode_tps),n=$e(t.completion_tokens),i=$e(t.prompt_tokens),r=e.llama_prompt_tps!=null||e.llama_decode_tps!=null||e.llama_prompt_tokens!=null||e.llama_predicted_tokens!=null,d=je(e.llama_requests_processing),l=je(e.llama_requests_deferred),u=je(t.requests),g=e.llama_requests_processing!=null||e.llama_requests_deferred!=null||t.requests!=null,h=$e(e.context_tokens),c=$e(e.context_window),b=e.context_tokens!=null,S=e.llama_decode_tps!=null?a:e.llama_prompt_tps!=null?s:e.llama_predicted_tokens!=null?$e(e.llama_predicted_tokens):"—",L=b&&Number(e.context_window)>0?`${Se(e.context_tokens)} / ${Se(e.context_window)}`:h,I=b&&Number(e.context_window)>0?Math.round(Math.min(100,Number(e.context_tokens)/Number(e.context_window)*100))+"% · ":"",A=b?`${I}KV ${ye(e.kv_cache_pct)} · window ${c}`:`KV ${ye(e.kv_cache_pct)} · waiting for llama-server slots`,F=e.llama_requests_processing!=null?d+" active":e.llama_requests_deferred!=null?l+" queued":"—";return o`
      <div class="perf-stats activity-stats" id="perfActivity">
        <div class="perf-stat">
          <span class="perf-stat-label">Token activity</span>
          <strong id="perfTokenActivity">${S}</strong>
          <span class="perf-stat-sub" id="perfTokenSub">
            ${r?`Decode ${a} · prompt ${s} · today ${n} out / ${i} in`:"No token telemetry yet (llama.cpp /metrics)"}
          </span>
        </div>
        <div class="perf-stat">
          <span class="perf-stat-label">Request activity</span>
          <strong id="perfRequestActivity">${F}</strong>
          <span class="perf-stat-sub" id="perfRequestSub">
            ${g?`${l==="—"?"queued —":l+" queued"} · ${u} calls today`:"No request telemetry yet (llama.cpp /metrics)"}
          </span>
        </div>
        <div class="perf-stat">
          <span class="perf-stat-label">Context activity</span>
          <strong id="perfContextActivity">${L}</strong>
          <span class="perf-stat-sub" id="perfContextSub">${A}</span>
        </div>
      </div>
    `}_renderSparks(){if(this.error)return o`<p class="muted">${this.error}</p>`;if(this.seriesError)return o`<p class="muted">${this.seriesError}</p>`;if(!this.summary)return o`<p class="muted">Waiting for samples…</p>`;const e=this.series||{};return er.map(t=>{const s=Array.isArray(e[t.key])?e[t.key]:[],a=s.filter(u=>u!=null&&Number.isFinite(Number(u))),n=a.length?a[a.length-1]:null,i=a.map(u=>Number(u)),r=i.length?Math.min(...i):null,d=i.length?Math.max(...i):null,l=tr(s);return o`
        <div class="perf-spark-row" data-perf-trend=${t.key}>
          <span class="perf-spark-label">${t.label}</span>
          <span class="perf-spark-value" title="Latest value">${t.format(n)}</span>
          <span class="perf-spark-plot">
            ${l?sr(l):o`<span class="perf-spark-empty">not enough samples</span>`}
          </span>
          <span class="perf-spark-bounds">
            <span><small>Max</small><b id=${`perfMax-${t.key}`}>${t.format(d)}</b></span>
            <span><small>Min</small><b id=${`perfMin-${t.key}`}>${t.format(r)}</b></span>
          </span>
        </div>
      `})}_renderVramChart(){if(this.seriesError)return o`<p class="muted">${this.seriesError}</p>`;if(!this.summary)return o`<p class="muted">Waiting for samples…</p>`;const e=this.series||{},t=Array.isArray(e.gpu_mem_used)?e.gpu_mem_used:[];if(!t.length)return o`<p class="muted">Waiting for samples…</p>`;const s=ar(t);return s?o`
      <span class="perf-chart-label perf-chart-max">${M(s.max)}</span>
      <span class="perf-chart-label perf-chart-min">${M(s.min)}</span>
      <div class="perf-chart-plot">${nr(s.points)}</div>
    `:o`<span class="perf-spark-empty">not enough samples</span>`}_renderHistoryPagination(){if(this.historyError||!this.historyTotal||!this.runs.length)return p;const e=Math.max(1,Math.ceil(this.historyTotal/this.historyLimit)),t=Math.min(Math.max(1,this.historyPage),e),s=(t-1)*this.historyLimit+1,a=Math.min(this.historyTotal,(t-1)*this.historyLimit+this.runs.length);return o`
      <div class="perf-pagination" id="perfHistoryPagination">
        <span class="perf-pagination-info" id="perfHistoryPageInfo">
          Showing ${s}–${a} of ${this.historyTotal} run${this.historyTotal===1?"":"s"} · Page ${t} of ${e}
        </span>
        <div class="perf-pagination-actions">
          <button
            class="btn btn-small btn-secondary"
            id="perfHistoryPrev"
            type="button"
            ?disabled=${t<=1}
            @click=${()=>this._goHistoryPage(t-1)}
          >Previous</button>
          <button
            class="btn btn-small btn-secondary"
            id="perfHistoryNext"
            type="button"
            ?disabled=${t>=e}
            @click=${()=>this._goHistoryPage(t+1)}
          >Next</button>
        </div>
      </div>
    `}_renderModels(){if(this.modelsError)return o`<p class="muted">${this.modelsError}</p>`;const e=this.models||[];return e.length?o`
      <div class="table-wrap">
        <table class="perf-table">
          <thead>
            <tr>
              <th>Model</th>
              <th>Runs</th>
              <th>Reqs</th>
              <th>Tokens</th>
              <th>OK</th>
              <th>Avg time</th>
              <th>Speed</th>
              <th>Peak ctx</th>
              <th>TTFT</th>
              <th>Last used</th>
            </tr>
          </thead>
          <tbody>
            ${e.map(t=>{const s=Number(t.runs)||0,a=Number(t.success)||0,n=Number(t.failed)||0,i=a+n?Math.round(a/(a+n)*100)+"%":"—",r=Number(t.prompt_tokens||0),d=Number(t.completion_tokens||0),l=r+d;return o`
                <tr>
                  <td><span class="perf-model-name">${t.model}</span></td>
                  <td>${s}</td>
                  <td>${je(t.requests)}</td>
                  <td>${l?Se(l):"—"}</td>
                  <td>${i}</td>
                  <td>${da(t.avg_wall_s)}</td>
                  <td>
                    ${t.avg_tokens_per_second==null?"—":Math.round(Number(t.avg_tokens_per_second))+" tok/s"}
                  </td>
                  <td>${$e(t.peak_context_tokens)}</td>
                  <td>${t.avg_ttft_ms==null?"—":Qi(t.avg_ttft_ms)}</td>
                  <td>${Te(t.last_used)}</td>
                </tr>
              `})}
          </tbody>
        </table>
      </div>
    `:o`<p class="muted">No model timings yet. Run a handoff with the local AI or OpenCode.</p>`}_renderHealth(){if(!this.summary)return o`<p class="muted">Loading…</p>`;const e=this.summary.status||{},t=e.db||{},s=this.llama||{},a=s.state?s.state+(s.model?" · "+Ms(String(s.model)):""):"—",n=[["Sampler",e.running?"Running":"Paused"],["Last sample",e.last_sample_at?Te(e.last_sample_at):"—"],["Samples stored",t.samples==null?"—":Number(t.samples).toLocaleString()],["Runs stored",t.runs==null?"—":Number(t.runs).toLocaleString()],["Database",t.bytes==null?"—":M(t.bytes)+" · perf.db"],["llama.cpp",a]];return e.last_error&&n.push(["Last warning",String(e.last_error)]),n.map(([i,r])=>o`<div class="perf-health-row"><span>${i}</span><strong>${r}</strong></div>`)}_renderRuns(){if(this.historyError)return o`<p class="muted">${this.historyError}</p>`;const e=this.runs||[];return e.length?o`
      <div class="table-wrap">
        <table class="perf-table">
          <thead>
            <tr>
              <th>Run</th>
              <th>Finished</th>
              <th>Engine</th>
              <th>Result</th>
              <th>Time</th>
              <th>Reqs</th>
              <th>Tokens</th>
              <th>Peak RAM</th>
              <th>GPU mem</th>
              <th>Speed</th>
              <th>Peak ctx</th>
              <th>Models</th>
            </tr>
          </thead>
          <tbody>
            ${e.map(t=>{const s=(t.models||[]).map(d=>d.model).filter(Boolean),a=t.failed?o`<span class="perf-result is-failed">${t.failed} failed</span>`:t.cancelled?o`<span class="perf-result is-cancelled">${t.cancelled} cancelled</span>`:o`<span class="perf-result is-ok">${t.success||0} ok</span>`,n=Number(t.prompt_tokens||0),i=Number(t.completion_tokens||0),r=n+i;return o`
                <tr>
                  <td>
                    <a
                      class="link-btn"
                      href=${"#history/"+Number(t.run_id)}
                      data-perf-run=${Number(t.run_id)}
                      @click=${this._goToHistory}
                    >#${Number(t.run_id)}</a>
                  </td>
                  <td>${Ji(t.finished_at||t.started_at)}</td>
                  <td>${t.engine||"—"}</td>
                  <td>${a}</td>
                  <td>${da(t.wall_s)}</td>
                  <td>${je(t.requests)}</td>
                  <td>${r?Se(r):"—"}</td>
                  <td>${t.peak_rss_bytes==null?"—":M(t.peak_rss_bytes)}</td>
                  <td>${t.peak_gpu_mem==null?"—":M(t.peak_gpu_mem)}</td>
                  <td>
                    ${t.tokens_per_second==null?"—":Math.round(Number(t.tokens_per_second))+" tok/s"}
                  </td>
                  <td>${$e(t.peak_context_tokens)}</td>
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
              ${ss("x")}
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
    `:p}render(){const e=this.summary,t=e?.status||{},s=t.db||{},a=!!t.running&&!this.error,n=this._statusText(),i=this._subText(),r=[],d=Number(this.settings?.perf_sample_seconds)||0;d&&r.push("every "+d+"s"),t.last_sample_at&&r.push("last sample "+Te(t.last_sample_at)),s.samples&&r.push(Number(s.samples).toLocaleString()+" samples"),s.bytes&&r.push(M(s.bytes));const l=e?r.join(" · ")||"Waiting for samples…":"—",u=this.historyTotal||this.runs.length,g=`${u.toLocaleString()} run${u===1?"":"s"} in the last ${this.historyDays} day${this.historyDays===1?"":"s"}`,h=`Last ${this.modelDays} day${this.modelDays===1?"":"s"}`,c=this._seriesRangeLabel();return o`
      <div class="page-head">
        <div>
          <p class="eyebrow">Performance</p>
          <h1>Performance</h1>
          <p class="page-sub" id="perfSub">${i}</p>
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
          >${ss("refresh")}Refresh</button>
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
          >${ss("trash")}Reset</button>
        </div>
      </div>

      ${this._renderStats()}
      ${this._renderActivity()}

      <section class="card perf-trends-card">
        <div class="card-head">
          <div>
            <h2 id="perfSeriesTitle">${c}</h2>
            <p class="muted">Averaged per sample. Values refresh as the collector writes new rows.</p>
          </div>
          <div class="perf-card-controls">
            <span class="perf-window" id="perfSampleMeta">${l}</span>
            <select
              class="perf-select"
              id="perfSeriesRange"
              aria-label="Trend time range"
              .value=${String(this.seriesRange)}
              @change=${this._onSeriesRangeChange}
            >
              <option value="900">15 minutes</option>
              <option value="3600">1 hour</option>
              <option value="21600">6 hours</option>
              <option value="86400">24 hours</option>
            </select>
          </div>
        </div>
        <div class="perf-sparks" id="perfSparks">${this._renderSparks()}</div>
      </section>

      <section class="card perf-chart-card">
        <div class="card-head">
          <div>
            <h2>VRAM Usage</h2>
            <p class="muted">GPU memory usage over time</p>
          </div>
          <span class="perf-window" id="perfVramMeta">${c}</span>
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
            <div class="perf-card-controls">
              <span class="perf-window" id="perfModelsMeta">${h}</span>
              <select
                class="perf-select"
                id="perfModelsRange"
                aria-label="Model aggregate range"
                .value=${String(this.modelDays)}
                @change=${this._onModelsRangeChange}
              >
                <option value="7">7 days</option>
                <option value="30">30 days</option>
                <option value="90">90 days</option>
                <option value="365">1 year</option>
              </select>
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
          <div class="perf-card-controls">
            <span class="perf-window" id="perfHistoryMeta">${g}</span>
            <label class="perf-page-size">
              <span class="perf-window">Max</span>
              <select
                class="perf-select"
                id="perfHistoryLimit"
                aria-label="Maximum runs per page"
                .value=${String(this.historyLimit)}
                @change=${this._onHistoryLimitChange}
              >
                ${xs.map(b=>o`<option value=${String(b)} .selected=${b===this.historyLimit}>${b}</option>`)}
              </select>
            </label>
            <select
              class="perf-select"
              id="perfHistoryRange"
              aria-label="Run history range"
              .value=${String(this.historyDays)}
              @change=${this._onHistoryRangeChange}
            >
              <option value="1">1 day</option>
              <option value="7">7 days</option>
              <option value="14">14 days</option>
              <option value="30">30 days</option>
              <option value="90">90 days</option>
            </select>
          </div>
        </div>
        <div id="perfRuns">${this._renderRuns()}</div>
        ${this._renderHistoryPagination()}
      </section>

      ${this._renderResetModal()}
    `}};B.styles=Z`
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

    .activity-stats {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      margin-top: -4px;
    }
    .perf-trends-card { margin-bottom: 18px; }
    .perf-window {
      flex: none;
      font-size: 11.5px;
      color: var(--text-tertiary);
      white-space: nowrap;
    }
    .perf-card-controls {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 8px;
      flex-wrap: wrap;
    }
    .perf-select {
      height: 30px;
      padding: 0 8px;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: var(--bg);
      color: var(--text);
      font: inherit;
      font-size: 11.5px;
    }
    .perf-sparks {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0 26px;
    }
    .perf-spark-row {
      display: grid;
      grid-template-columns: 92px 72px minmax(0, 1fr) 96px;
      align-items: center;
      gap: 8px;
      padding: 7px 0;
      border-top: 1px solid var(--border);
      min-width: 0;
    }
    .perf-spark-row:first-child,
    .perf-spark-row:nth-child(2) { border-top: 0; }
    .perf-spark-label {
      font-size: 11.5px;
      color: var(--text-secondary);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .perf-spark-value {
      font-size: 12px;
      font-weight: 600;
      text-align: right;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
    .perf-spark-plot { height: 32px; min-width: 0; color: var(--accent); opacity: 0.9; }
    .perf-spark-svg { display: block; width: 100%; height: 32px; }
    .perf-spark-empty { font-size: 10.5px; color: var(--text-tertiary); }
    .perf-spark-bounds {
      display: grid;
      gap: 2px;
      min-width: 0;
      font-variant-numeric: tabular-nums;
    }
    .perf-spark-bounds span {
      display: flex;
      align-items: baseline;
      justify-content: flex-end;
      gap: 4px;
      font-size: 10px;
      line-height: 1.25;
      color: var(--text-secondary);
      white-space: nowrap;
    }
    .perf-spark-bounds small {
      font-size: 8.5px;
      font-weight: 650;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--text-tertiary);
    }
    .perf-spark-bounds b { font-weight: 600; }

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

    .perf-pagination {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
      margin-top: 14px;
      padding-top: 12px;
      border-top: 1px solid var(--border);
    }
    .perf-pagination-info {
      font-size: 11.5px;
      color: var(--text-secondary);
      font-variant-numeric: tabular-nums;
    }
    .perf-pagination-actions { display: flex; align-items: center; gap: 6px; }
    .perf-page-size { display: inline-flex; align-items: center; gap: 6px; }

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

    .perf-chart-card { margin: 16px 0 18px; }
    .perf-chart-container {
      position: relative;
      height: 140px;
      display: grid;
      grid-template-columns: 72px minmax(0, 1fr);
      gap: 10px;
      align-items: stretch;
    }
    .perf-chart-container > .muted,
    .perf-chart-container > .perf-spark-empty {
      grid-column: 1 / -1;
      align-self: center;
    }
    .perf-chart-plot {
      grid-column: 2;
      grid-row: 1;
      position: relative;
      min-width: 0;
      min-height: 0;
      border-left: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
      background-image:
        linear-gradient(to bottom, var(--border) 1px, transparent 1px),
        linear-gradient(to bottom, var(--border) 1px, transparent 1px),
        linear-gradient(to bottom, var(--border) 1px, transparent 1px);
      background-size: 100% 1px, 100% 1px, 100% 1px;
      background-position: 0 25%, 0 50%, 0 75%;
      background-repeat: no-repeat;
    }
    .perf-chart-svg {
      display: block;
      width: 100%;
      height: 100%;
      color: var(--accent);
    }
    .perf-chart-label {
      grid-column: 1;
      grid-row: 1;
      font-size: 10px;
      line-height: 1.2;
      color: var(--text-tertiary);
      text-align: right;
      padding-right: 2px;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
    .perf-chart-max { align-self: start; }
    .perf-chart-min { align-self: end; }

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
      .perf-spark-row { grid-template-columns: 84px 62px minmax(0, 1fr) 86px; gap: 6px; }
      .perf-spark-row:nth-child(2) { border-top: 1px solid var(--border); }
      .perf-spark-bounds span { font-size: 9px; gap: 3px; }
      .perf-spark-bounds small { font-size: 8px; }
      .perf-chart-container { height: 120px; grid-template-columns: 62px minmax(0, 1fr); gap: 8px; }
      .perf-table { min-width: 560px; }
    }
    @media (max-width: 480px) {
      .perf-stats { grid-template-columns: minmax(0, 1fr); }
      .perf-stat strong { font-size: 22px; }
    }
  `;q([f()],B.prototype,"summary",2);q([f()],B.prototype,"series",2);q([f()],B.prototype,"runs",2);q([f()],B.prototype,"models",2);q([f()],B.prototype,"seriesError",2);q([f()],B.prototype,"historyError",2);q([f()],B.prototype,"modelsError",2);q([f()],B.prototype,"seriesRange",2);q([f()],B.prototype,"historyDays",2);q([f()],B.prototype,"historyLimit",2);q([f()],B.prototype,"historyPage",2);q([f()],B.prototype,"historyTotal",2);q([f()],B.prototype,"modelDays",2);q([f()],B.prototype,"settings",2);q([f()],B.prototype,"llama",2);q([f()],B.prototype,"error",2);q([f()],B.prototype,"loaded",2);q([f()],B.prototype,"busy",2);q([f()],B.prototype,"resetOpen",2);q([f()],B.prototype,"resetPending",2);B=q([te("performance-panel")],B);var ir=Object.defineProperty,rr=Object.getOwnPropertyDescriptor,se=(e,t,s,a)=>{for(var n=a>1?void 0:a?rr(t,s):t,i=e.length-1,r;i>=0;i--)(r=e[i])&&(n=(a?r(t,s,n):r(n))||n);return a&&n&&ir(t,s,n),n};const or=`# New handoff

## Context

What has already happened?

## Goal

What should the next agent accomplish?

## Constraints

- Keep changes focused.
- Leave a short summary when done.
`;function lr(e){for(const t of e.split(`
`,200)){const s=t.trim().replace(/^#+\s*/,"");if(s)return s.slice(0,120)}return"Untitled handoff"}function dr(e){return Number.isFinite(e)?e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(e<10240?1:0)} KB`:`${(e/(1024*1024)).toFixed(1)} MB`:""}function cr(e){const t=String(e?.engine||"");if(t==="api")return String(e?.api_model||"server default");if(t==="opencode")return String(e?.opencode_model||"default model");if(t==="local"){const s=String(e?.model_path||"");return s?s.split(/[\\/]/).pop()||s:"no model selected"}return t==="cli"?String(e?.cli_model||"engine default"):"not configurable"}function pr(e){return e==="checkbox"?"Checkbox":e==="numbered"?"Numbered":e==="heading"||e==="sections"?"Section":e==="document"?"Document":e||"Task"}function ur(e){if(!e)return"";if(e.type==="backup")return"backup checkpoint";if(e.type==="agent")return`change agent${e.engine?` · ${e.engine}`:""}${e.model?` · ${e.model}`:""}`;if(e.type==="command"){const t=String(e.command||"").split(`
`)[0].slice(0,70);return`custom command${t?` · ${t}`:""}`}return String(e.type||"action")}function tt(e){const t=e.replace(/\r\n?/g,`
`),s=t.endsWith(`
`),a=t.split(`
`);return s&&a.pop(),{lines:a,trailingNewline:s}}function as(e,t){return e.length?e.join(`
`)+(t?`
`:""):""}function hr(e){const t=new Set;let s=0;if(e.length&&/^(---|\.\.\.)[ \t]*$/.test(e[0])){for(let i=1;i<e.length;i+=1)if(/^(---|\.\.\.)[ \t]*$/.test(e[i])){for(let r=0;r<=i;r+=1)t.add(r);s=i+1;break}}let a="",n=0;for(;s<e.length;){const i=e[s],r=/^[ \t]{0,3}(`{3,}|~{3,})(.*)$/.exec(i);if(a){t.add(s),r&&r[1][0]===a&&r[1].length>=n&&!r[2].trim()&&(a="",n=0),s+=1;continue}r&&(a=r[1][0],n=r[1].length,t.add(s)),s+=1}return t}function gr(e,t,s){if(t<0||t>=e.length||s.has(t))return 0;const a=/^(#{1,6})[ \t]+\S/.exec(e[t]);return a?a[1].length:0}let Q=class extends V{constructor(){super(...arguments),this.loading=!0,this.runActive=!1,this.filter="",this.dragOver=!1,this.dragOverFiles=!1,this.runnerMenuOpen=!1,this.uploadDialog=null,this.newDialog=null,this.fileDialog=null,this.editDialog=null,this.importDialog=null,this.modelSettings={},this.modelSuggestions=[],this.availableEngines=[],this.dragDepth=0,this.onWindowKeyDown=e=>{if(e.key==="Escape"){if(this.runnerMenuOpen){this.runnerMenuOpen=!1;return}(this.uploadDialog||this.newDialog||this.fileDialog||this.editDialog||this.importDialog)&&this.closeDialogs()}},this.onDocumentDragEnter=e=>{this.hasDraggedFiles(e)&&(e.dataTransfer?.files&&e.dataTransfer.files.length>0&&e.preventDefault(),this.dragDepth+=1,this.dragOverFiles=!0)},this.onDocumentDragOver=e=>{this.hasDraggedFiles(e)&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect="copy"))},this.onDocumentDragLeave=e=>{this.hasDraggedFiles(e)&&(this.dragDepth=Math.max(0,this.dragDepth-1),(this.dragDepth===0||e.relatedTarget===null)&&(this.dragDepth=0,this.dragOverFiles=!1))},this.onDocumentDrop=e=>{if(!this.hasDraggedFiles(e))return;e.preventDefault(),this.dragDepth=0,this.dragOverFiles=!1;const t=e.dataTransfer?.files;t&&t.length&&this.handleUploadFiles(t)},this.closeDialogsOnBackdrop=e=>{e.target===e.currentTarget&&this.closeDialogs()},this.handlePreviewRow=e=>{const{filename:t}=e.detail;this.openFileDialog("preview",t)},this.handleEditRow=e=>{const{filename:t}=e.detail;this.runActive||this.openEditHandoff(t)}}connectedCallback(){super.connectedCallback(),this.unsubscribeQueue=E.subscribe(()=>this.requestUpdate()),this.unsubscribeRunners=R.subscribe(()=>{const e=R.get().activeRunnerId;E.activeRunnerId!==e&&E.setActiveRunner(e),this.requestUpdate()}),this.unsubscribeRunner=O.subscribe(e=>{const t=e.state==="running"||e.state==="stopping"||!!e.busy.start;t!==this.runActive&&(this.runActive=t,this.requestUpdate())}),this.runActive=O.get().state==="running"||O.get().state==="stopping",document.addEventListener("dragenter",this.onDocumentDragEnter),document.addEventListener("dragover",this.onDocumentDragOver),document.addEventListener("dragleave",this.onDocumentDragLeave),document.addEventListener("drop",this.onDocumentDrop),window.addEventListener("keydown",this.onWindowKeyDown)}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribeQueue?.(),this.unsubscribeRunners?.(),this.unsubscribeRunner?.(),document.removeEventListener("dragenter",this.onDocumentDragEnter),document.removeEventListener("dragover",this.onDocumentDragOver),document.removeEventListener("dragleave",this.onDocumentDragLeave),document.removeEventListener("drop",this.onDocumentDrop),window.removeEventListener("keydown",this.onWindowKeyDown)}currentRunnerId(){return R.get().activeRunnerId||"default"}toast(e,t="info"){window.dispatchEvent(new CustomEvent("toast",{detail:{message:e,type:t},bubbles:!0,composed:!0}))}hasDraggedFiles(e){const t=e.dataTransfer;return t?t.files&&t.files.length?!0:Array.from(t.types||[]).includes("Files"):!1}async loadQueue(e){E.setLoading(!0),E.setError(null);try{const{items:t}=await m.getQueue(e),s=await Promise.all(t.map(async a=>{try{const n=a.stepsMode?a.stepParser||"auto":void 0,i=await m.getFileSteps(a.filename,n);return{...a,runnerId:e,steps:i,stepsError:null}}catch{return{...a,runnerId:e,steps:[],stepsError:"Failed to load steps"}}}));E.setFiles(s,e)}catch(t){E.setFiles([],e),E.setError(t?.message||"Could not load the queue.")}finally{E.setLoading(!1),this.loading=!1}}async firstUpdated(){await ve();const e=this.currentRunnerId();E.setActiveRunner(e),await Promise.all([this.loadModelContext(e),this.loadQueue(e)])}async loadModelContext(e){try{const[t,s]=await Promise.all([m.getSettingsValues(e),m.getPlugins().catch(()=>null)]);this.modelSettings=t||{};const a=Array.isArray(s?.plugins)?s.plugins:[];if(this.availableEngines=a.filter(u=>u?.kind==="provider").map(u=>({id:String(u.id||""),name:String(u.name||u.id||""),enabled:u.enabled!==!1})).filter(u=>!!u.id),!t?.enable_step_models){this.modelSuggestions=[];return}const n=new Map,i=(u,g,h)=>{for(const c of u||[]){const b=typeof c=="string"?c:String(c?.[g]||"");b&&(n.has(b)||n.set(b,new Set),n.get(b).add(h))}},r=String(t.engine||""),d=!!t.step_models_all_engines,l=[];(d||r==="opencode")&&l.push(m.getOpenCodeModels().then(u=>i(u?.models||[],"id","opencode")).catch(()=>{})),(d||r==="api")&&l.push(m.getLocalApiModels(String(t.api_base_url||""),"").then(u=>i(u?.models||[],"id","api")).catch(()=>{})),(d||r==="local")&&l.push(m.getGgufModels().then(u=>i(u?.models||[],"path","local")).catch(()=>{})),await Promise.all(l),this.modelSuggestions=Array.from(n,([u,g])=>{let h="";return!g.has(r)&&g.size===1&&(h=Array.from(g)[0]),{value:u,engine:h}}).sort((u,g)=>u.value.localeCompare(g.value))}catch{this.modelSettings={},this.modelSuggestions=[]}}async refreshQueue(){await ve();const e=this.currentRunnerId();await Promise.all([this.loadModelContext(e),this.loadQueue(e)]),this.toast("Queue refreshed.","info")}engineForModel(e){const t=this.modelSuggestions.find(s=>s.value===e);return t?t.engine:""}ignoredEngineBadge(e){const t=String(this.modelSettings?.engine||"");return!e||!t||e===t?p:o`<span class="model-badge" title="Saved for another engine; ignored while running the current engine">ignored · ${e}</span>`}updateQueueFile(e,t){const s=this.currentRunnerId(),a=E.getFiles(s).map(n=>n.filename===e?{...n,...t}:n);E.setFiles(a,s)}async handleModelChange(e){const{filename:t,model:s,engine:a}=e.detail,n=this.currentRunnerId();try{await m.setHandoffModel(t,s,a,n),this.updateQueueFile(t,{model:s,modelEngine:a}),this.toast(s?"Handoff model override saved":"Handoff model override cleared")}catch(i){P("set_model_override",{ok:!1,error:i}),this.toast(i?.message||"Could not save the model override.","error"),await this.loadQueue(n)}}async handleStepModelChange(e){const{filename:t,stepKey:s,model:a,engine:n}=e.detail,i=this.currentRunnerId();try{const r=await m.setStepModel(t,s,a,n,i),d=E.getFiles(i).find(u=>u.filename===t),l=r?.steps&&typeof r.steps=="object"?r.steps:{...d?.stepModels||{},...a?{[s]:{model:a,engine:n}}:{}};!a&&r?.steps==null&&l[s]&&delete l[s],this.updateQueueFile(t,{stepModels:l}),this.toast(a?"Step model override saved":"Step model override cleared")}catch(r){P("set_step_model_override",{ok:!1,error:r}),this.toast(r?.message||"Could not save the step model override.","error"),await this.loadQueue(i)}}async handleModeChange(e){const{filename:t,mode:s}=e.detail,a=this.currentRunnerId();try{await m.setFileMode(t,s,a),this.updateQueueFile(t,{mode:s,stepsMode:s==="steps"}),this.toast(s==="steps"?"Handoff will run as steps":"Handoff will run as one handoff")}catch(n){P("queue_set_mode",{ok:!1,error:n}),this.toast(n?.message||"Could not update the run mode.","error"),await this.loadQueue(a)}}closeDialogs(){this.editDialog?.saving||(this.uploadDialog=null,this.newDialog=null,this.fileDialog=null,this.editDialog=null,this.importDialog=null)}async handleMove(e){const{dir:t,filename:s}=e.detail,a=this.currentRunnerId(),n=[...E.getFiles(a)],i=n.findIndex(d=>d.filename===s);if(i===-1)return;const r=t==="up"?i-1:i+1;r<0||r>=n.length||([n[i],n[r]]=[n[r],n[i]],await this.applyReorder(n,a))}async handleDropRow(e){const{from:t,to:s}=e.detail;if(!t||!s||t===s||this.runActive)return;const a=this.currentRunnerId(),n=[...E.getFiles(a)],i=n.findIndex(u=>u.filename===t),r=n.findIndex(u=>u.filename===s);if(i===-1||r===-1)return;const[d]=n.splice(i,1),l=i<r?r-1:r;n.splice(l,0,d),await this.applyReorder(n,a)}async applyReorder(e,t){const s=e.map(a=>a.filename);try{await m.reorderQueue(s,t),E.setFiles(e,t),this.toast("Queue reordered")}catch(a){P("queue_reorder",{ok:!1,error:a}),E.setError(a?.message||"Failed to reorder queue"),this.toast(a?.message||"Reorder failed","error")}}async handleToggle(e){const{filename:t,enabled:s}=e.detail,a=this.currentRunnerId();try{await m.setFileEnabled(t,s,a);const n=E.getFiles(a).map(i=>i.filename===t?{...i,enabled:s}:i);E.setFiles(n,a),await ve(),this.toast(s?"Handoff enabled":"Handoff paused")}catch(n){P("queue_toggle",{ok:!1,error:n}),E.setError(n?.message||"Failed to toggle handoff"),this.toast(n?.message||"Toggle failed","error")}}async handleGithubReadonly(e){const{filename:t,enabled:s}=e.detail,a=this.currentRunnerId();try{await m.setGithubReadonly(t,s,a);const n=E.getFiles(a).map(i=>i.filename===t?{...i,githubReadonly:s}:i);E.setFiles(n,a),this.toast(`GitHub read-only ${s?"enabled":"disabled"} for ${t}`)}catch(n){P("queue_github_readonly",{ok:!1,error:n}),this.toast(n?.message||"Could not update GitHub read-only.","error")}}async handleDelete(e){const{filename:t}=e.detail,s=this.currentRunnerId();if(!this.runActive)try{const a=await m.getQueueFileUsage(t,s),i=et()?.name||s,r=!!a?.shared,d=(a?.other_runners||[]).map(h=>String(h?.name||h?.id||"")).filter(Boolean).join(", "),l=r?`Remove handoff "${t}" from runner "${i}"? It will remain available in: ${d}.`:`Delete handoff "${t}" globally? It is not used by any other runner. This removes the file from the handoff folder.`;if(!confirm(l))return;const u=await m.deleteQueueFile(t,s,!r),g=E.getFiles(s).filter(h=>h.filename!==t);E.setFiles(g,s),await ve(),this.toast(u?.file_deleted?"Handoff deleted":"Removed from this runner")}catch(a){P("delete_handoff",{ok:!1,error:a}),E.setError(a?.message||"Failed to delete handoff"),this.toast(a?.message||"Delete failed","error")}}async handleParserChange(e){const{filename:t,parser:s}=e.detail,a=this.currentRunnerId();try{await m.setStepParser(t,s,a);let n=[];try{n=await m.getFileSteps(t,s)}catch{n=[]}const i=E.getFiles(a).map(r=>r.filename===t?{...r,stepParser:s,steps:n}:r);E.setFiles(i,a),this.toast(`Step parser set to ${s}`)}catch(n){P("set_step_parser",{ok:!1,error:n}),this.toast(n?.message||"Parser update failed","error")}}updateEdit(e){this.editDialog&&(this.editDialog={...this.editDialog,...e})}closeEditDialog(){this.editDialog?.saving||(this.editDialog=null)}migrateStepInputs(e,t,s){const a={},n=new Set(t.map(l=>l.key)),i=new Set;for(const l of t)s[l.key]!==void 0&&(a[l.key]=s[l.key],i.add(l.key));const r=[],d=new Map(e.map(l=>[l.key,l]));for(const[l,u]of Object.entries(s)){if(!u.trim()||n.has(l))continue;const g=d.get(l),h=g?.title||l;if(!g){r.push(h);continue}const c=t.filter(S=>!i.has(S.key)&&!(a[S.key]||"").trim()&&S.title===g.title&&(S.section||"")===(g.section||""));let b=c.length===1?c[0]:null;if(!b){const S=t.filter(L=>!i.has(L.key)&&!(a[L.key]||"").trim()&&L.title===g.title);S.length===1&&(b=S[0])}b?(a[b.key]=u,i.add(b.key)):r.push(h)}return{inputs:a,dropped:r}}normalizeParsedSteps(e){return(e||[]).map(t=>({index:Number(t.index)||0,title:String(t.title||""),key:String(t.key||""),kind:String(t.kind||"task"),completed:!!t.completed,start_line:Number(t.start_line)||0,end_line:Number(t.end_line)||0,section:t.section?String(t.section):void 0,excerpt:String(t.excerpt||""),action:t.action&&typeof t.action=="object"?t.action:void 0}))}editStepBlocks(e){const{lines:t}=tt(e.content),s=hr(t),a=this.editStepFormat(e),n=e.parsedSteps.map(r=>Math.max(0,r.start_line-1)).filter(r=>r<t.length).sort((r,d)=>r-d),i=r=>{const d=n.find(l=>l>r);return d===void 0?t.length:d};return e.parsedSteps.map(r=>{const d=Math.max(0,r.start_line-1);if(d>=t.length)return{step:r,start:d,end:d};if(r.kind==="document")return{step:r,start:d,end:t.length};if(r.kind==="heading"||r.kind==="sections"||r.kind==="action"&&a==="heading"){const h=i(d),c=Math.max(d+1,Number(r.end_line)||d+1);let b=Math.min(t.length,c);return h<b&&(b=h),{step:r,start:d,end:Math.max(d+1,b)}}const l=i(d);let u=d+1,g=d+1;for(;g<t.length&&g<l;){const h=t[g];if(!h.trim()){g+=1;continue}if(gr(t,g,s)>0)break;if(/^[ \t]+/.test(h)){u=g+1,g+=1;continue}break}return{step:r,start:d,end:u}})}editStepFormat(e){if(e.parser==="document")return null;if(e.parser==="checkbox")return"checkbox";if(e.parser==="numbered")return"numbered";if(e.parser==="sections")return"heading";const t=e.parsedSteps.find(a=>a.kind!=="action");if(t?.kind==="document")return null;if(t?.kind==="numbered")return"numbered";if(t?.kind==="heading"||t?.kind==="sections")return"heading";if(t?.kind==="checkbox")return"checkbox";const{lines:s}=tt(e.content);for(const a of e.parsedSteps){const n=s[Math.max(0,a.start_line-1)]||"";if(/^[ \t]*#{1,6}[ \t]+/.test(n))return"heading";if(/^[ \t]*\d{1,3}[.)][ \t]+/.test(n))return"numbered";if(/^[ \t]*[-*+][ \t]+\[[ xX]\]/.test(n))return"checkbox"}return"checkbox"}updateStepDraft(e){this.editDialog&&this.updateEdit({stepDraft:{...this.editDialog.stepDraft,...e}})}async applyEditMarkdown(e,t={}){this.editDialog&&(this.editDialog={...this.editDialog,...t,content:e,parseError:"",stepDraft:t.stepDraft||{...this.editDialog.stepDraft,placement:"end"}},await this.reparseEditTasks())}moveEditStep(e,t){const s=this.editDialog;if(!s||s.loading||s.saving||s.reparsing)return;const a=this.editStepBlocks(s),n=e+t;if(e<0||n<0||e>=a.length||n>=a.length)return;const i=Math.min(e,n),r=Math.max(e,n),d=a[i],l=a[r];if(d.end>l.start)return;const{lines:u,trailingNewline:g}=tt(s.content),h=u.slice(d.start,d.end),c=u.slice(l.start,l.end),b=u.slice(d.end,l.start),S=[...u.slice(0,d.start),...c,...b,...h,...u.slice(l.end)];this.applyEditMarkdown(as(S,g))}deleteEditStep(e){const t=this.editDialog;if(!t||t.loading||t.saving||t.reparsing)return;const s=this.editStepBlocks(t)[e];if(!s||s.end<=s.start)return;const{lines:a,trailingNewline:n}=tt(t.content),i=[...a.slice(0,s.start),...a.slice(s.end)];this.applyEditMarkdown(as(i,n))}addEditStep(){const e=this.editDialog;if(!e||e.loading||e.saving||e.reparsing)return;const t=e.stepDraft,s=this.editStepFormat(e);if(!s){this.updateEdit({parseError:"Whole-document mode runs this file as one step. Choose another step parser to add steps."});return}const a=t.type||"prompt";let n=null,i=t.title.trim();if(a==="prompt"){if(!i){this.updateEdit({parseError:"Enter a title for the new step."});return}}else if(a==="backup")n={type:"backup"},i=i||"Backup checkpoint";else if(a==="agent"){const T=t.engine.trim(),U=t.model.trim();if(!T&&!U){this.updateEdit({parseError:"Choose an engine or enter a model for the change agent action."});return}n={type:"agent",...T?{engine:T}:{},...U?{model:U}:{}},i=i||"Change agent"}else if(a==="command"){const T=t.command.replace(/\r\n?/g,`
`).trim();if(!T){this.updateEdit({parseError:"Enter the command for the custom action."});return}if(T.includes("\0")){this.updateEdit({parseError:"The command cannot contain a null byte."});return}const U=t.timeout.trim();let z;if(U){if(!/^\d+$/.test(U)){this.updateEdit({parseError:"Timeout must be a whole number of seconds between 1 and 86400."});return}if(z=Number(U),!Number.isInteger(z)||z<1||z>86400){this.updateEdit({parseError:"Timeout must be between 1 and 86400 seconds."});return}}n={type:"command",command:T,...z!==void 0?{timeout:z}:{}},i=i||"Custom action"}else{this.updateEdit({parseError:"Unknown step type."});return}const{lines:r,trailingNewline:d}=tt(e.content),l=this.editStepBlocks(e),u=t.placement||"end",g=/^after:(\d+)$/.exec(u),h=g?Number(g[1]):-1,c=h>=0?l[h]:void 0;let b=t.type==="prompt"?t.body.replace(/\r\n?/g,`
`).trim():"";if(n){const T={...n};delete T.type,b=Object.keys(T).length?JSON.stringify(T,null,2):""}const S=n?`[action:${n.type}] ${i}`:i;let L;if(s==="heading"){let T=2;if(c){const U=r[c.start]||"",z=/^(#{1,6})[ \t]+/.exec(U);z&&(T=z[1].length)}else if(e.parsedSteps.length){const U=r[Math.max(0,e.parsedSteps[0].start_line-1)]||"",z=/^(#{1,6})[ \t]+/.exec(U);z&&(T=z[1].length)}L=[`${"#".repeat(T)} ${S}`],b&&L.push("",...b.split(`
`))}else if(s==="numbered"){let T=e.parsedSteps.length+1;if(c){const U=/^[ \t]*(\d{1,3})[.)][ \t]+/.exec(r[c.start]||"");U&&(T=Number(U[1])+1)}L=[`${T}. ${S}`],b&&L.push(...b.split(`
`).map(U=>U?`  ${U}`:""))}else L=[`- [ ] ${S}`],b&&L.push(...b.split(`
`).map(T=>T?`  ${T}`:""));let I;if(c)I=c.end;else for(I=r.length;I>0&&!r[I-1].trim();)I-=1;const A=[];s==="heading"?(I>0&&r[I-1]?.trim()&&A.push(""),A.push(...L),I<r.length&&r[I]?.trim()&&A.push("")):!c&&I>0&&r[I-1]?.trim()?(A.push(""),A.push(...L)):A.push(...L);const F=[...r.slice(0,I),...A,...r.slice(I)],fe={type:"prompt",title:"",body:"",placement:"end",engine:"",model:"",command:"",timeout:""};this.applyEditMarkdown(as(F,d),{stepDraft:fe})}async openEditHandoff(e){const t=this.currentRunnerId(),s=E.getFiles(t).find(r=>r.filename===e);if(!s)return;const a={...s.stepModels||{}},n={};for(const[r,d]of Object.entries(a))n[r]=d?.model||"";const i=s.stepParser||"auto";this.editDialog={filename:e,content:"",originalContent:"",loading:!0,saving:!1,error:"",mode:s.mode==="steps"?"steps":"single",stepsImporter:s.stepsImporter||"markdown-tasks",parser:i,enabled:s.enabled,model:s.model||"",modelEngine:s.modelEngine||"",rawModel:s.model||"",parsedSteps:s.steps||[],stepInputs:n,savedStepModels:a,reparsing:!1,parseError:"",droppedOverrides:[],stepDraft:{type:"prompt",title:"",body:"",placement:"end",engine:"",model:"",command:"",timeout:""}};try{const[r,d]=await Promise.all([m.getFileContent(e),m.getFileSteps(e,i).catch(()=>s.steps||[])]);if(!this.editDialog||this.editDialog.filename!==e)return;this.editDialog={...this.editDialog,content:r.content||"",originalContent:r.content||"",parsedSteps:d||[],loading:!1}}catch(r){if(!this.editDialog||this.editDialog.filename!==e)return;this.editDialog={...this.editDialog,loading:!1,error:r?.message||"Could not load the handoff."}}}async reparseEditTasks(e=!0){const t=this.editDialog;if(!t||t.reparsing)return null;e&&(this.editDialog={...t,reparsing:!0,parseError:""});try{const s=await m.previewImporter(t.stepsImporter||"markdown-tasks",{content:t.content,source_name:t.filename,mode:t.parser}),a=this.normalizeParsedSteps(s?.tasks||[]),n=this.editDialog;if(!n||n.filename!==t.filename)return null;const i=this.migrateStepInputs(n.parsedSteps,a,n.stepInputs);return this.editDialog={...n,parsedSteps:a,stepInputs:i.inputs,droppedOverrides:i.dropped,reparsing:!1,parseError:""},a}catch(s){return e&&this.editDialog&&(this.editDialog={...this.editDialog,reparsing:!1,parseError:s?.message||"Could not parse tasks in this handoff."}),null}}async saveEditHandoff(){const e=this.editDialog;if(!e||e.loading||e.saving)return;if(this.runActive){this.toast("Stop the active run before editing a handoff.","info");return}const t=this.currentRunnerId();this.editDialog={...e,saving:!0,reparsing:!1,error:"",parseError:""};try{let s=this.editDialog,a;try{a=await m.previewImporter(s.stepsImporter||"markdown-tasks",{content:s.content,source_name:s.filename,mode:s.parser})}catch(g){this.editDialog={...s,saving:!1,reparsing:!1,error:g?.message||"Could not parse tasks before saving."};return}const n=this.normalizeParsedSteps(a.tasks||[]),i=this.migrateStepInputs(s.parsedSteps,n,s.stepInputs);s={...s,parsedSteps:n,stepInputs:i.inputs,droppedOverrides:i.dropped},this.editDialog=s;const r=s.content.replace(/\r\n?/g,`
`),d=s.originalContent.replace(/\r\n?/g,`
`);r!==d&&(await m.updateFile(s.filename,r),s={...s,content:r,originalContent:r},this.editDialog=s);const l={filename:s.filename,mode:s.mode,importer:s.stepsImporter||"markdown-tasks",steps_mode:s.parser,enabled:s.enabled};if(!!(this.modelSettings?.enable_step_models&&this.modelSettings?.model_supported)){const g=s.model.trim(),h=g&&g===s.rawModel?s.modelEngine||"":this.engineForModel(g);l.model=g,l.engine=h;const c={};for(const b of s.parsedSteps){if(b.action||b.kind==="action")continue;const S=String(s.stepInputs[b.key]??"").trim();if(!S)continue;const L=s.savedStepModels?.[b.key],I=L&&L.model===S?L.engine||"":this.engineForModel(S);c[b.key]={model:S,engine:I}}l.replace_step_models=!0,l.step_models=c}await m.patchQueueFile(s.filename,l,t),this.editDialog=null,this.toast("Handoff saved.","success"),await ve(),await this.loadQueue(t)}catch(s){P("edit_handoff",{ok:!1,error:s}),this.editDialog&&(this.editDialog={...this.editDialog,saving:!1,reparsing:!1,error:s?.message||"Could not save the handoff."})}}async handleRun(e){const{filename:t}=e.detail,s=this.currentRunnerId();await re.startRun([t],s)?(this.toast("Run started","success"),this.dispatchEvent(new CustomEvent("navigate-tab",{detail:"runner",bubbles:!0,composed:!0}))):this.toast(O.get().lastError||"Could not start the run.","error")}async runQueue(){const e=this.currentRunnerId(),t=E.getFiles(e).filter(a=>a.enabled);if(!t.length){this.toast("Enable at least one handoff before starting the queue.","info");return}await re.startRun(t.map(a=>a.filename),e)?(this.toast("Queue started","success"),this.dispatchEvent(new CustomEvent("navigate-tab",{detail:"runner",bubbles:!0,composed:!0}))):this.toast(O.get().lastError||"Could not start the queue.","error")}async stopQueue(){await re.stopRun()?this.toast("Stopping run…","info"):this.toast(O.get().lastError||"No run is in progress.","info")}async handleRunnerChange(e){const s=e.target.value;ja(s),E.setActiveRunner(s),this.runnerMenuOpen=!1,await Promise.all([this.loadModelContext(s),this.loadQueue(s)])}async addRunner(){const e=`Runner ${R.get().runners.length+1}`,t=window.prompt("New runner name",e);if(!(!t||!t.trim()))try{const s=await Ii(t.trim(),this.currentRunnerId());if(!s)return;E.setActiveRunner(s.id),await this.loadQueue(s.id),this.toast(`Runner "${s.name}" added`)}catch(s){P("add_runner",{ok:!1,error:s}),this.toast(s?.message||"Could not add runner.","error")}}async renameRunner(){const e=et();if(!e||e.is_default)return;const t=window.prompt("Rename runner",e.name);if(!(!t||!t.trim()||t.trim()===e.name))try{await Ai(e.id,t.trim()),this.toast("Runner renamed")}catch(s){P("rename_runner",{ok:!1,error:s}),this.toast(s?.message||"Could not rename runner.","error")}}async removeRunner(){const e=et();if(!(!e||e.is_default)&&confirm(`Remove runner "${e.name}"? Its saved queue and configuration will be deleted.`))try{await Ti(e.id);const t=this.currentRunnerId();E.setActiveRunner(t),await this.loadQueue(t),this.toast("Runner removed")}catch(t){P("remove_runner",{ok:!1,error:t}),this.toast(t?.message||"Could not remove runner.","error")}}configureRunner(){this.runnerMenuOpen=!1,this.dispatchEvent(new CustomEvent("navigate-tab",{detail:"settings",bubbles:!0,composed:!0}))}triggerFilePicker(){this.renderRoot.querySelector("#queueFileInput")?.click()}onFileInputChange(e){const t=e.target,s=Array.from(t.files||[]);t.value="",s.length&&this.handleUploadFiles(s)}async resolveImporterId(){try{const e=await m.getPlugins(),s=(Array.isArray(e?.plugins)?e.plugins:[]).find(a=>a.kind==="importer"&&a.enabled&&a.healthy!==!1);return s?String(s.id):""}catch{return""}}async handleUploadFiles(e){const t=Array.from(e),s=t.filter(i=>/\.md$/i.test(i.name));if(!s.length){this.toast("Only .md files can be added.","error");return}s.length<t.length&&this.toast(`${t.length-s.length} non-markdown file(s) skipped.`,"info");const a=await Promise.all(s.map(async i=>{const r=await i.text();return{name:i.name,content:r,title:lr(r),tasks:null,error:""}})),n=await this.resolveImporterId();n&&await Promise.all(a.map(async i=>{try{const r=await m.previewImporter(n,{content:i.content,source_name:i.name,mode:"auto",include_completed:!1});i.tasks=(r.tasks||[]).filter(d=>!d.completed).length}catch(r){i.error=r?.message||"Preview failed"}})),this.uploadDialog={entries:a,asSteps:!!n,enabled:!0,importerId:n,saving:!1}}uploadModeLabel(e,t){if(e.error)return"Preview failed";const s=e.tasks??0;return t&&s>=2?`Steps · ${s} tasks`:s===1?"Single task":s===0?"No tasks":"Single handoff"}async confirmUploads(){const e=this.uploadDialog;if(!e||e.saving)return;const t=this.currentRunnerId();this.uploadDialog={...e,saving:!0};const s=[],a=[];try{for(const n of e.entries)try{const r=(await m.createFile(n.name,n.content)).filename||n.name;r!==n.name&&a.push(`${n.name} → ${r}`),s.push({filename:r,steps:e.asSteps&&(n.tasks??0)>=2})}catch(i){this.toast(`${n.name}: ${i?.message||"Could not add file."}`,"error")}for(const n of s)try{n.steps&&await m.setFileMode(n.filename,"steps",t,{importer:e.importerId||"markdown-tasks"}),e.enabled||await m.setFileEnabled(n.filename,!1,t)}catch(i){this.toast(`${n.filename}: ${i?.message||"Could not update queue row."}`,"error")}}finally{this.uploadDialog&&(this.uploadDialog={...this.uploadDialog,saving:!1})}this.uploadDialog=null,s.length&&(this.toast(`Added ${s.length} handoff${s.length===1?"":"s"}`+(a.length?` · saved as ${a.join(", ")}`:"")+".","success"),await ve(),await this.loadQueue(t))}openNewHandoff(){this.newDialog={filename:"handoff.md",content:or,saving:!1}}async confirmNewHandoff(){const e=this.newDialog;if(!e||e.saving)return;const t=e.filename.trim()||"handoff.md";this.newDialog={...e,saving:!0};try{const s=await m.createFile(t,e.content);this.newDialog=null,this.toast(`Handoff created as ${s.filename||t}.`,"success"),await ve(),await this.loadQueue(this.currentRunnerId())}catch(s){P("create_handoff",{ok:!1,error:s}),this.toast(s?.message||"Could not create the handoff.","error"),this.newDialog&&(this.newDialog={...this.newDialog,saving:!1})}}async openFileDialog(e,t){this.fileDialog={mode:e,filename:t,content:"",loading:!0,saving:!1,error:""};try{const s=await m.getFileContent(t);if(!this.fileDialog||this.fileDialog.filename!==t)return;this.fileDialog={...this.fileDialog,content:s.content||"",loading:!1}}catch(s){if(!this.fileDialog||this.fileDialog.filename!==t)return;this.fileDialog={...this.fileDialog,loading:!1,error:s?.message||"Could not load the file."}}}async saveFileDialog(){const e=this.fileDialog;if(!(!e||e.mode!=="edit"||e.saving)){this.fileDialog={...e,saving:!0,error:""};try{await m.updateFile(e.filename,e.content),this.fileDialog=null,this.toast(`Saved ${e.filename}.`,"success"),await this.loadQueue(this.currentRunnerId())}catch(t){P("edit_handoff",{ok:!1,error:t}),this.fileDialog&&(this.fileDialog={...this.fileDialog,saving:!1,error:t?.message||"Could not save the file."})}}}async openImportDialog(){const e=await this.resolveImporterId();if(!e){this.toast("No enabled task importer is available. Enable one in Settings → Plugins.","info");return}this.importDialog={importerId:e,content:"",sourceName:"tasks.md",mode:"auto",url:"",loading:!1,fetching:!1,saving:!1,error:"",preview:null,selected:[],includeCompleted:!1,enabled:!0,addMode:"files"}}updateImport(e){this.importDialog&&(this.importDialog={...this.importDialog,...e})}async fetchImportUrl(){const e=this.importDialog;if(!e||e.fetching)return;const t=e.url.trim();if(!t){this.updateImport({error:"Enter a URL to fetch."});return}this.updateImport({fetching:!0,error:""});try{const s=await m.fetchImporter(e.importerId,t);this.updateImport({fetching:!1,content:s.content||"",sourceName:s.source_name||e.sourceName||"imported.md",preview:null,selected:[]}),this.toast("Fetched markdown; review and preview tasks.","success")}catch(s){P("fetch_import",{ok:!1,error:s}),this.updateImport({fetching:!1,error:s?.message||"Could not fetch URL."})}}async previewImport(){const e=this.importDialog;if(!(!e||e.loading)){if(!e.content.trim()){this.updateImport({error:"Paste or fetch some markdown first."});return}this.updateImport({loading:!0,error:"",preview:null});try{const t=await m.previewImporter(e.importerId,{content:e.content,source_name:e.sourceName||"tasks.md",mode:e.mode}),s=t.tasks||[],a=s.filter(n=>!n.completed).map(n=>n.index);this.updateImport({loading:!1,preview:t,selected:a,addMode:(s.length>=2,"files")})}catch(t){P("preview_import",{ok:!1,error:t}),this.updateImport({loading:!1,preview:null,error:t?.message||"Could not preview tasks."})}}}toggleImportTask(e){const t=this.importDialog;if(!t||e.completed&&!t.includeCompleted)return;const a=t.selected.includes(e.index)?t.selected.filter(n=>n!==e.index):[...t.selected,e.index];this.updateImport({selected:a})}toggleIncludeCompleted(e){const t=this.importDialog;if(!t)return;const s=e.target.checked,a=t.preview?.tasks||[],n=new Set(a.filter(r=>r.completed).map(r=>r.index)),i=s?[...t.selected,...a.filter(r=>r.completed&&!t.selected.includes(r.index)).map(r=>r.index)]:t.selected.filter(r=>!n.has(r));this.updateImport({includeCompleted:s,selected:i})}async commitImport(){const e=this.importDialog;if(!e||e.saving)return;const t=e.preview;if(!t||!t.preview_hash||!t.source?.hash){this.updateImport({error:"Preview the source before adding tasks."});return}if(!e.selected.length){this.updateImport({error:"Select at least one task to add."});return}this.updateImport({saving:!0,error:""});const s={content:e.content,source_name:t.source?.name||e.sourceName||"tasks.md",source_hash:t.source.hash,preview_hash:t.preview_hash,indexes:e.selected,mode:e.mode,include_completed:e.includeCompleted,enabled:e.enabled};try{const a=e.addMode==="substeps"&&e.selected.length>=2?await m.addImporterSubsteps(e.importerId,s):await m.addImporter(e.importerId,s),n=Array.isArray(a?.added)?a.added.length:0;this.importDialog=null,this.toast(`Added ${n} handoff${n===1?"":"s"}.`,"success"),await ve(),await this.loadQueue(this.currentRunnerId())}catch(a){P("import_tasks",{ok:!1,error:a}),this.importDialog&&(this.importDialog={...this.importDialog,saving:!1,error:a?.message||"The import failed."})}}handleDrop(e){e.dataTransfer?.files&&e.dataTransfer.files.length&&(e.preventDefault(),e.stopPropagation(),this.dragOver=!1,this.dragOverFiles=!1,this.handleUploadFiles(e.dataTransfer.files))}renderRunnerMenu(){const e=et();return o`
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
                      <span class="muted">${t.error||`${t.title} · ${dr(new Blob([t.content]).size)}`}</span>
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
                `:p}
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
    `:p}renderNewDialog(){const e=this.newDialog;return e?o`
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
    `:p}renderFileDialog(){const e=this.fileDialog;if(!e)return p;const t=e.mode==="edit";return o`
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
            ${e.error?o`<div class="error">${e.error}</div>`:p}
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
                `:p}
          </div>
        </div>
      </div>
    `}renderEditDialog(){const e=this.editDialog;if(!e)return p;const t=!!this.modelSettings?.enable_step_models,s=!!(t&&this.modelSettings?.model_supported);String(this.modelSettings?.engine||"");const a=cr(this.modelSettings),n="edit-handoff-model-options",i=e.model.trim(),r=i&&i===e.rawModel?e.modelEngine:this.engineForModel(i),d=String(this.modelSettings?.engine||""),l=[{id:"opencode",name:"OpenCode",enabled:!0},{id:"cli",name:"Custom CLI",enabled:!0},{id:"local",name:"Local llama.cpp",enabled:!0},{id:"api",name:"Local API",enabled:!0}],u=[...this.availableEngines.length?this.availableEngines:l];d&&!u.some(c=>c.id===d)&&u.unshift({id:d,name:`${d} (current)`,enabled:!0});const g=e.stepDraft.type||"prompt",h={prompt:"e.g. Update the changelog",backup:"Backup checkpoint",agent:"Change agent",command:"Custom action"};return o`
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
            ${e.error?o`<div class="notice is-error">${e.error}</div>`:p}
            ${e.loading?o`<p class="hint">Loading handoff…</p>`:o`
                  <label class="field">
                    <span>Content</span>
                    <textarea
                      class="code"
                      spellcheck="false"
                      .value=${e.content}
                      ?disabled=${e.saving}
                      @input=${c=>this.updateEdit({content:c.target.value})}
                    ></textarea>
                  </label>
                  <div class="edit-state-grid">
                    <label class="field">
                      <span>Run mode</span>
                      <select
                        .value=${e.mode}
                        ?disabled=${e.saving}
                        @change=${c=>this.updateEdit({mode:c.target.value})}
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
                        @change=${c=>{this.updateEdit({parser:c.target.value}),this.reparseEditTasks()}}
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
                        @change=${c=>this.updateEdit({enabled:c.target.checked})}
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
                                @input=${c=>this.updateEdit({model:c.target.value})}
                              >
                              ${this.ignoredEngineBadge(r||"")}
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
                    ${e.parseError?o`<div class="notice is-error">${e.parseError}</div>`:p}
                    ${e.droppedOverrides.length?o`<div class="notice is-warn">Saved model override${e.droppedOverrides.length===1?"":"s"} for ${e.droppedOverrides.join(", ")} no longer match a task after re-parsing and will be removed on save.</div>`:p}
                    ${e.reparsing?o`<p class="hint">Parsing tasks…</p>`:e.parsedSteps.length?e.parsedSteps.map(c=>{const b=e.stepInputs[c.key]??"",S=e.savedStepModels?.[c.key],L=b.trim(),I=L&&S&&S.model===L?S.engine||"":this.engineForModel(L),A=e.loading||e.saving||e.reparsing;return o`
                              <div class="edit-step-row">
                                <div class="edit-step-main">
                                  <strong>${c.index+1}. ${c.title}${c.completed?" ✓":""}</strong>
                                  <span>${c.action?`action · ${ur(c.action)} · lines ${c.start_line}–${c.end_line}${c.section?` · ${c.section}`:""}`:`${c.kind} · lines ${c.start_line}–${c.end_line}${c.section?` · ${c.section}`:""}`}</span>
                                </div>
                                <div class="edit-step-side">
                                  ${s&&!c.action&&c.kind!=="action"?o`
                                        <label class="edit-step-model">
                                          <span>Model</span>
                                          <input
                                            type="text"
                                            list=${n}
                                            spellcheck="false"
                                            placeholder=${`Default · ${e.model.trim()||a}`}
                                            .value=${b}
                                            ?disabled=${e.saving}
                                            @input=${F=>this.updateEdit({stepInputs:{...e.stepInputs,[c.key]:F.target.value}})}
                                          >
                                          ${this.ignoredEngineBadge(I||"")}
                                        </label>
                                      `:p}
                                  ${this.editStepFormat(e)?o`
                                        <div class="edit-step-actions">
                                          <button
                                            class="btn step-mini"
                                            type="button"
                                            title="Move step up"
                                            aria-label=${`Move ${c.title} up`}
                                            ?disabled=${A||c.index===0}
                                            @click=${()=>this.moveEditStep(c.index,-1)}
                                          >↑</button>
                                          <button
                                            class="btn step-mini"
                                            type="button"
                                            title="Move step down"
                                            aria-label=${`Move ${c.title} down`}
                                            ?disabled=${A||c.index===e.parsedSteps.length-1}
                                            @click=${()=>this.moveEditStep(c.index,1)}
                                          >↓</button>
                                          <button
                                            class="btn btn-small btn-danger"
                                            type="button"
                                            title="Delete step from markdown"
                                            aria-label=${`Delete ${c.title}`}
                                            ?disabled=${A}
                                            @click=${()=>this.deleteEditStep(c.index)}
                                          >Delete</button>
                                        </div>
                                      `:p}
                                </div>
                              </div>
                            `}):o`<p class="hint">No tasks detected. In single mode this handoff still runs as one step.</p>`}
                    ${this.editStepFormat(e)?o`
                          <div class="edit-step-add">
                            <div class="edit-step-add-head">
                              <strong>Add step or action</strong>
                              <span class="hint">Writes a new task into the markdown; the parser stays the source of truth.</span>
                            </div>
                            <div class="edit-step-add-grid ${g!=="prompt"?"is-action":""}">
                              <label class="field">
                                <span>Type</span>
                                <select
                                  class="step-add-type"
                                  .value=${g}
                                  ?disabled=${e.saving||e.reparsing}
                                  @change=${c=>this.updateStepDraft({type:c.target.value})}
                                >
                                  <option value="prompt">Prompt step</option>
                                  <option value="backup">Action · Backup checkpoint</option>
                                  <option value="agent">Action · Change agent</option>
                                  <option value="command">Action · Custom command</option>
                                </select>
                              </label>
                              <label class="field">
                                <span>Insert after</span>
                                <select
                                  class="step-add-placement"
                                  .value=${e.stepDraft.placement}
                                  ?disabled=${e.saving||e.reparsing}
                                  @change=${c=>this.updateStepDraft({placement:c.target.value})}
                                >
                                  <option value="end">End of handoff</option>
                                  ${e.parsedSteps.map(c=>o`<option value=${`after:${c.index}`}>Step ${c.index+1}: ${c.title}</option>`)}
                                </select>
                              </label>
                              <label class="field">
                                <span>Title</span>
                                <input
                                  type="text"
                                  spellcheck="false"
                                  placeholder=${h[g]||h.prompt}
                                  .value=${e.stepDraft.title}
                                  ?disabled=${e.saving||e.reparsing}
                                  @input=${c=>this.updateStepDraft({title:c.target.value})}
                                >
                              </label>
                            </div>
                            ${g==="prompt"?o`
                                  <label class="field">
                                    <span>Step body (optional)</span>
                                    <textarea
                                      rows="3"
                                      spellcheck="false"
                                      placeholder="Extra instructions for this step"
                                      .value=${e.stepDraft.body}
                                      ?disabled=${e.saving||e.reparsing}
                                      @input=${c=>this.updateStepDraft({body:c.target.value})}
                                    ></textarea>
                                  </label>
                                `:p}
                            ${g==="agent"?o`
                                  <div class="edit-step-add-grid">
                                    <label class="field">
                                      <span>Engine</span>
                                      <select
                                        class="step-add-engine"
                                        .value=${e.stepDraft.engine}
                                        ?disabled=${e.saving||e.reparsing}
                                        @change=${c=>this.updateStepDraft({engine:c.target.value})}
                                      >
                                        <option value="">Keep current engine</option>
                                        ${u.map(c=>o`<option value=${c.id} ?disabled=${!c.enabled}>${c.name}${c.enabled?"":" (disabled)"}</option>`)}
                                      </select>
                                    </label>
                                    <label class="field">
                                      <span>Model (optional)</span>
                                      <input
                                        type="text"
                                        list=${n}
                                        spellcheck="false"
                                        placeholder="Keep engine default"
                                        .value=${e.stepDraft.model}
                                        ?disabled=${e.saving||e.reparsing}
                                        @input=${c=>this.updateStepDraft({model:c.target.value})}
                                      >
                                    </label>
                                  </div>
                                `:p}
                            ${g==="command"?o`
                                  <div class="edit-step-add-grid">
                                    <label class="field">
                                      <span>Command</span>
                                      <textarea
                                        rows="3"
                                        spellcheck="false"
                                        placeholder="npm test"
                                        .value=${e.stepDraft.command}
                                        ?disabled=${e.saving||e.reparsing}
                                        @input=${c=>this.updateStepDraft({command:c.target.value})}
                                      ></textarea>
                                    </label>
                                    <label class="field">
                                      <span>Timeout (seconds)</span>
                                      <input
                                        type="number"
                                        min="1"
                                        max="86400"
                                        step="1"
                                        placeholder="Use run timeout"
                                        .value=${e.stepDraft.timeout}
                                        ?disabled=${e.saving||e.reparsing}
                                        @input=${c=>this.updateStepDraft({timeout:c.target.value})}
                                      >
                                    </label>
                                  </div>
                                `:p}
                            ${g==="backup"?o`<p class="hint">Creates a backup checkpoint snapshot in the backups folder before the following step runs.</p>`:p}
                            <div class="edit-step-add-actions">
                              <button
                                class="btn btn-small"
                                type="button"
                                ?disabled=${e.saving||e.reparsing}
                                @click=${this.addEditStep}
                              >+ ${g==="prompt"?"Add step":"Add action"}</button>
                              <span class="hint">Reordering and deleting also rewrite the markdown task lines.</span>
                            </div>
                          </div>
                        `:o`<p class="hint">Whole-document mode runs the file as one step. Choose another step parser to add, reorder, or delete steps.</p>`}
                  </div>
                  <datalist id=${n}>
                    ${this.modelSuggestions.map(c=>o`<option value=${c.value}>${c.engine||""}</option>`)}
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
    `}renderImportDialog(){const e=this.importDialog;if(!e)return p;const t=e.preview,s=t?.tasks||[];return o`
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
            ${e.error?o`<div class="error">${e.error}</div>`:p}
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
                    ${s.map(a=>{const n=a.completed&&!e.includeCompleted,i=e.selected.includes(a.index);return o`
                        <label class="import-row ${n?"is-disabled":""}">
                          <input
                            type="checkbox"
                            .checked=${i}
                            ?disabled=${n}
                            @change=${()=>this.toggleImportTask(a)}
                          >
                          <div class="upload-row-main">
                            <strong>${a.index+1}. ${a.title}</strong>
                            <span class="muted">
                              ${pr(a.kind)} · lines ${a.start_line}–${a.end_line}${a.section?` · ${a.section}`:""}
                              ${a.completed?" · completed":""}
                            </span>
                          </div>
                        </label>
                      `})}
                  </div>
                `:p}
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
    `}render(){const e=et(),t=this.currentRunnerId(),s=E.getFiles(t),a=this.filter.trim().toLowerCase(),n=s.filter(l=>!a||l.filename.toLowerCase().includes(a)||l.title.toLowerCase().includes(a)),i=s.some(l=>l.enabled),r=R.get().runners,d=s.filter(l=>l.enabled).length;return o`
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
          <button class="btn" type="button" ?disabled=${this.runActive||this.loading||E.loading} @click=${this.refreshQueue}>Refresh</button>
          ${this.runActive?o`<button class="btn btn-danger" type="button" @click=${this.stopQueue}>Stop run</button>`:o`<button class="btn btn-primary" type="button" @click=${this.runQueue} ?disabled=${!i||!!R.get().busy.create}>▶ Run queue</button>`}
        </div>
      </div>

      <section class="card">
        <div class="queue-toolbar">
          <div class="runner-control">
            <span class="control-label">Runner</span>
            <div class="runner-row">
              <select class="runner-select" aria-label="Runner" @change=${this.handleRunnerChange} ?disabled=${this.runActive}>
                ${r.map(l=>o`<option value=${l.id} ?selected=${l.id===t}>
                      ${l.name}${l.is_default?"":` (${l.enabled_count}/${l.queue_count})`}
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
              @input=${l=>this.filter=l.target.value}
            >
            ${this.filter?o`<button class="search-clear" type="button" title="Clear filter" aria-label="Clear filter" @click=${()=>this.filter=""}>✕</button>`:p}
          </label>
          <span class="list-count">
            ${s.length?`${n.length} shown · ${d} enabled of ${s.length}`:"No handoffs"}
          </span>
        </div>

        ${!i&&s.length?o`<div class="notice is-warn">No handoff enabled — enable at least one file to run this runner's queue.</div>`:p}
        ${E.error?o`<div class="notice is-error">Error: ${E.error}</div>`:p}
        ${R.get().error?o`<div class="notice is-error">Error: ${R.get().error}</div>`:p}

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
          @dragover=${l=>{l.preventDefault(),this.dragOver=!0}}
          @dragleave=${()=>this.dragOver=!1}
          @drop=${this.handleDrop}
        >
          ${this.loading||E.loading?o`<div class="spinner">Loading queue…</div>`:n.length?n.map((l,u)=>o`<queue-row
                      .file=${l}
                      .index=${u}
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
    `}};Q.styles=Z`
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
    .runner-menu { position:absolute; top:calc(100% + 6px); left:0; z-index:40; background:var(--surface, #ffffff); color:var(--text, #1d1d1f); border:1px solid var(--border); border-radius:10px; padding:5px 0; box-shadow:var(--shadow-md, 0 8px 24px rgba(0,0,0,.18)); min-width:220px; display:grid; }
    :host-context([data-theme="dark"]) .runner-menu { background:var(--surface, #1c1c1e); color:var(--text, #f5f5f7); }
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
    .edit-step-add-grid { display:grid; grid-template-columns:200px minmax(0, 1fr); gap:8px; }
    .edit-step-add-grid.is-action { grid-template-columns:200px minmax(0, 1fr) 200px; }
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
  `;se([f()],Q.prototype,"loading",2);se([f()],Q.prototype,"runActive",2);se([f()],Q.prototype,"filter",2);se([f()],Q.prototype,"dragOver",2);se([f()],Q.prototype,"dragOverFiles",2);se([f()],Q.prototype,"runnerMenuOpen",2);se([f()],Q.prototype,"uploadDialog",2);se([f()],Q.prototype,"newDialog",2);se([f()],Q.prototype,"fileDialog",2);se([f()],Q.prototype,"editDialog",2);se([f()],Q.prototype,"importDialog",2);se([f()],Q.prototype,"modelSettings",2);se([f()],Q.prototype,"modelSuggestions",2);se([f()],Q.prototype,"availableEngines",2);Q=se([te("queue-panel")],Q);var mr=Object.defineProperty,fr=Object.getOwnPropertyDescriptor,De=(e,t,s,a)=>{for(var n=a>1?void 0:a?fr(t,s):t,i=e.length-1,r;i>=0;i--)(r=e[i])&&(n=(a?r(t,s,n):r(n))||n);return a&&n&&mr(t,s,n),n};const br={play:'<path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none"/>',eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',more:'<path d="M12 5h.01M12 12h.01M12 19h.01" stroke-width="2.6"/>',edit:'<path d="M4 20h4l10-10-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>'};function yt(e){return Le('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(br[e]||"")+"</svg>")}function vr(e){return e==="success"?"Success":e==="failed"?"Failed":e==="cancelled"?"Cancelled":e==="running"?"Running":e==="skipped"?"Skipped":e||""}function ca(e){if(!e)return"";if(e.type==="backup")return"backup checkpoint";if(e.type==="agent")return`change agent${e.engine?` · ${e.engine}`:""}${e.model?` · ${e.model}`:""}`;if(e.type==="command"){const t=String(e.command||"").split(`
`)[0].slice(0,60);return`custom command${t?` · ${t}`:""}`}return String(e.type||"action")}function yr(e){const t=String(e?.engine||"");if(t==="api")return String(e?.api_model||"server default");if(t==="opencode")return String(e?.opencode_model||"default model");if(t==="local"){const s=String(e?.model_path||"");return s?s.split(/[\\/]/).pop()||s:"no model selected"}return t==="cli"?String(e?.cli_model||"engine default"):"not configurable"}let he=class extends V{constructor(){super(...arguments),this.index=0,this.total=0,this.isRunning=!1,this.modelSettings={},this.modelSuggestions=[],this.menuOpen=!1,this.showPreview=!1,this.dragging=!1,this.dragOver=!1,this.repositionMenu=()=>{if(!this.menuOpen)return;const e=this.shadowRoot?.querySelector(".row-menu");e&&this.positionMenu(e)},this.onDocumentClick=e=>{this.menuOpen&&(e.composedPath().includes(this)||this.setMenuOpen(!1))}}relTime(e){if(!e)return"";const t=new Date(e),s=Date.now()-t.getTime(),a=Math.floor(s/1e3);if(a<60)return`${a}s ago`;const n=Math.floor(a/60);if(n<60)return`${n}m ago`;const i=Math.floor(n/60);return i<24?`${i}h ago`:`${Math.floor(i/24)}d ago`}connectedCallback(){super.connectedCallback(),document.addEventListener("click",this.onDocumentClick),window.addEventListener("resize",this.repositionMenu),window.addEventListener("scroll",this.repositionMenu,!0)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("click",this.onDocumentClick),window.removeEventListener("resize",this.repositionMenu),window.removeEventListener("scroll",this.repositionMenu,!0)}updated(){if(!this.menuOpen)return;const e=this.shadowRoot?.querySelector(".row-menu");if(e){if(typeof e.showPopover=="function")try{e.matches(":popover-open")||e.showPopover()}catch{}this.positionMenu(e)}}positionMenu(e){const t=this.shadowRoot?.querySelector(".row-menu-trigger");if(!t)return;const s=t.getBoundingClientRect(),a=e.getBoundingClientRect(),n=a.width||207,i=a.height||222,r=8,d=Math.max(r,Math.min(s.right-n,window.innerWidth-n-r));let l=s.bottom+5;if(l+i>window.innerHeight-r){const u=s.top-i-5;l=u>=r?u:Math.max(r,window.innerHeight-i-r)}e.style.left=`${Math.round(d)}px`,e.style.top=`${Math.round(l)}px`}setMenuOpen(e){this.menuOpen=e,e?this.setAttribute("data-menu-open",""):this.removeAttribute("data-menu-open"),this.requestUpdate()}move(e){this.dispatchEvent(new CustomEvent("queue-row-move",{detail:{dir:e,filename:this.file.filename},bubbles:!0,composed:!0}))}toggleEnabled(e){const t=e?.target?.checked??!this.file.enabled;this.dispatchEvent(new CustomEvent("queue-row-toggle",{detail:{filename:this.file.filename,enabled:t},bubbles:!0,composed:!0}))}deleteFile(){this.dispatchEvent(new CustomEvent("queue-row-delete",{detail:{filename:this.file.filename},bubbles:!0,composed:!0}))}runFile(){this.dispatchEvent(new CustomEvent("queue-row-run",{detail:{filename:this.file.filename},bubbles:!0,composed:!0}))}editFile(){this.dispatchEvent(new CustomEvent("queue-row-edit",{detail:{filename:this.file.filename},bubbles:!0,composed:!0}))}openMenu(){this.setMenuOpen(!this.menuOpen),this.dispatchEvent(new CustomEvent("queue-row-menu",{detail:{filename:this.file.filename,open:this.menuOpen},bubbles:!0,composed:!0}))}menuAction(e){this.setMenuOpen(!1);const t={filename:this.file.filename};e==="preview"?this.dispatchEvent(new CustomEvent("queue-row-preview",{detail:t,bubbles:!0,composed:!0})):e==="edit"?this.dispatchEvent(new CustomEvent("queue-row-edit",{detail:t,bubbles:!0,composed:!0})):e==="mode"?this.dispatchEvent(new CustomEvent("queue-row-set-mode",{detail:{...t,mode:this.file.mode==="steps"?"single":"steps"},bubbles:!0,composed:!0})):e==="github-readonly"?this.dispatchEvent(new CustomEvent("queue-row-github-readonly",{detail:{...t,enabled:!this.file.githubReadonly},bubbles:!0,composed:!0})):e==="up"?this.move("up"):e==="down"?this.move("down"):e==="delete"&&this.deleteFile()}togglePreview(){this.showPreview=!this.showPreview,this.requestUpdate()}onKeyDown(e){e.altKey&&(e.key==="ArrowUp"?(e.preventDefault(),this.move("up")):e.key==="ArrowDown"&&(e.preventDefault(),this.move("down")))}onDragStart(e){if(this.isRunning||this.showPreview){e.preventDefault();return}this.dragging=!0,this.requestUpdate(),e.dataTransfer.effectAllowed="move",e.dataTransfer.setData("text/plain",this.file.filename),this.dispatchEvent(new CustomEvent("queue-row-drag-start",{detail:{filename:this.file.filename},bubbles:!0,composed:!0}))}onDragOver(e){this.isRunning||this.showPreview||(e.preventDefault(),e.dataTransfer.dropEffect="move",this.dragOver=!0,this.requestUpdate())}onDragLeave(){this.dragOver=!1,this.requestUpdate()}onDrop(e){if(this.isRunning)return;e.preventDefault(),e.stopPropagation(),this.dragOver=!1,this.requestUpdate();const t=e.dataTransfer?.getData("text/plain");!t||t===this.file.filename||this.dispatchEvent(new CustomEvent("queue-row-drop",{detail:{from:t,to:this.file.filename},bubbles:!0,composed:!0}))}onDragEnd(){this.dragging=!1,this.dragOver=!1,this.requestUpdate(),this.dispatchEvent(new CustomEvent("queue-row-drag-end",{detail:{filename:this.file.filename},bubbles:!0,composed:!0}))}modelEditingEnabled(){return!!(this.modelSettings?.enable_step_models&&this.modelSettings?.model_supported)}activeEngine(){return String(this.modelSettings?.engine||"")}engineForModel(e){const t=this.modelSuggestions.find(s=>s.value===e);return t?t.engine:""}ignoredBadge(e){const t=this.activeEngine();return!e||!t||e===t?p:o`<span class="model-badge" title="Saved for another engine; ignored while running the current engine">ignored · ${e}</span>`}changeHandoffModel(e){const t=e.target.value.trim(),s=t&&t===(this.file.model||"")?this.file.modelEngine||"":this.engineForModel(t);this.dispatchEvent(new CustomEvent("queue-row-model-change",{detail:{filename:this.file.filename,model:t,engine:s},bubbles:!0,composed:!0}))}changeStepModel(e,t){const s=t.target.value.trim(),a=this.file.stepModels?.[e],n=s&&a&&a.model===s?a.engine||"":this.engineForModel(s);this.dispatchEvent(new CustomEvent("queue-row-step-model-change",{detail:{filename:this.file.filename,stepKey:e,model:s,engine:n},bubbles:!0,composed:!0}))}modelOptionsList(e){return o`
      <datalist id=${e}>
        ${this.modelSuggestions.map(t=>o`
          <option value=${t.value}>${t.engine?`${t.engine}`:""}</option>
        `)}
      </datalist>
    `}renderModelConfig(e){if(!this.modelSettings?.enable_step_models)return p;if(!this.modelSettings?.model_supported)return o`<div class="model-hint">Model overrides are not available for this engine.</div>`;const t=this.activeEngine(),s=yr(this.modelSettings),a=`queue-row-models-${this.file.filename.replace(/[^a-zA-Z0-9_-]+/g,"-")}`,n=this.file.model||"",i=this.file.modelEngine||"",r=e.length?e.map(d=>{if(d.action)return o`
              <div class="preview-item">
                <div class="preview-item-main">
                  <span class="preview-title">${d.index+1}. ${d.title}</span>
                  <span class="preview-meta">action · ${ca(d.action)} · lines ${d.start_line}–${d.end_line}</span>
                </div>
              </div>
            `;const l=this.file.stepModels?.[d.key],u=l?.model||"",g=`Default · ${n||s}`;return o`
            <div class="preview-item">
              <div class="preview-item-main">
                <span class="preview-title">${d.index+1}. ${d.title}</span>
                <span class="preview-meta">${d.kind} · lines ${d.start_line}–${d.end_line}${d.completed?" · completed":""}${d.modelOverride?` · ${d.modelOverride}`:""}</span>
              </div>
              <label class="model-field step-model">
                <span>Model</span>
                <input
                  class="model-input"
                  type="text"
                  list=${a}
                  spellcheck="false"
                  .value=${u}
                  placeholder=${g}
                  ?disabled=${this.isRunning}
                  @change=${h=>this.changeStepModel(d.key,h)}
                >
                ${this.ignoredBadge(l?.engine||"")}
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
          ${this.ignoredBadge(i||"")}
        </label>
        <span class="model-hint">Applies to all steps unless overridden below${t?` · engine ${t}`:""}.</span>
      </div>
      ${this.file.stepsError?o`<div class="error">Error: ${this.file.stepsError}</div>`:p}
      ${e.length?o`<div class="preview-section">${r}</div>`:r[0]}
      ${this.modelOptionsList(a)}
    `}renderPreview(e){const t=new Map;for(const i of e){const r=i.section?.trim()||"General";t.has(r)||t.set(r,[]),t.get(r).push(i)}const s=Array.from(t.entries()),a=!!(this.modelSettings?.enable_step_models&&this.modelSettings?.model_supported),n=s.length?s.map(([i,r])=>o`
          <div class="preview-section">
            <div class="preview-section-title">${i}</div>
            ${r.map(d=>o`
              <div class="preview-item">
                <div class="preview-item-main">
                  <span class="preview-title">${d.index+1}. ${d.title}${d.completed?o`<span class="done-tag">Done</span>`:p}</span>
                  <span class="preview-meta">${d.action?`action · ${ca(d.action)}`:d.kind} · lines ${d.start_line}–${d.end_line}</span>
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
            ${yt("edit")}Edit handoff &amp; steps…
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
              ${this.file.githubReadonly?o`<span class="badge">GitHub RO</span>`:p}
              ${this.file.stepsMode?o`<span class="badge is-steps">Steps</span>`:p}
              ${this.file.changedSinceRun?o`<span class="badge is-warn">Changed</span>`:p}
              ${this.isRunning?o`<span class="badge is-live">Working</span>`:p}
              ${this.file.lastRun?o`<span class="badge is-${this.file.lastRun.status}">${vr(this.file.lastRun.status)} ${this.relTime(this.file.lastRun.finished_at)}</span>`:p}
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
                  `:p}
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
            >${yt("play")}</button>
            <button
              class="icon-btn"
              type="button"
              @click=${this.togglePreview}
              title="Tasks & models"
              aria-label="Tasks & models"
              aria-expanded=${this.showPreview?"true":"false"}
            >${yt("eye")}</button>
            <span class="row-menu-wrap">
              <button
                class="icon-btn row-menu-trigger"
                type="button"
                @click=${this.openMenu}
                title="More actions"
                aria-label="More actions"
                aria-haspopup="menu"
                aria-expanded=${this.menuOpen?"true":"false"}
              >${yt("more")}</button>
              ${this.menuOpen?o`
                    <div class="row-menu" role="menu" popover="manual">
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
                  `:p}
            </span>
          </div>
        </div>
        ${this.showPreview?this.renderPreview(e):p}
      </div>
    `}};he.styles=Z`
    :host { display:block; position:relative; }
    :host([data-menu-open]) { z-index:50; }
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
    .row-menu {
      position:fixed;
      inset:auto;
      margin:0;
      z-index:999;
      background:var(--surface, #ffffff);
      color:var(--text, #1d1d1f);
      border:1px solid var(--border);
      border-radius:10px;
      padding:5px 0;
      min-width:205px;
      max-height:min(70dvh, 360px);
      overflow-y:auto;
      box-shadow:var(--shadow-md, 0 8px 24px rgba(0,0,0,.18));
      display:grid;
    }
    .row-menu:not(:popover-open) { display:none; }
    :host-context([data-theme="dark"]) .row-menu {
      background:var(--surface, #1c1c1e);
      color:var(--text, #f5f5f7);
    }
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
  `;De([ee({type:Object})],he.prototype,"file",2);De([ee({type:Number})],he.prototype,"index",2);De([ee({type:Number})],he.prototype,"total",2);De([ee({type:Boolean})],he.prototype,"isRunning",2);De([ee({attribute:!1})],he.prototype,"modelSettings",2);De([ee({attribute:!1})],he.prototype,"modelSuggestions",2);De([f()],he.prototype,"menuOpen",2);he=De([te("queue-row")],he);var xr=Object.defineProperty,wr=Object.getOwnPropertyDescriptor,me=(e,t,s,a)=>{for(var n=a>1?void 0:a?wr(t,s):t,i=e.length-1,r;i>=0;i--)(r=e[i])&&(n=(a?r(t,s,n):r(n))||n);return a&&n&&xr(t,s,n),n};const $r={stop:'<rect x="6" y="6" width="12" height="12" rx="2.6" fill="currentColor" stroke="none"/>',refresh:'<path d="M20 11.5a8 8 0 1 1-2.4-5.7"/><path d="M20 4v5.2h-5.2"/>',history:'<path d="M3 12a9 9 0 1 0 2.6-6.3"/><path d="M3 4.5V9h4.5"/><path d="M12 8v4.5l3 1.8"/>'};function xt(e){return Le('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+($r[e]||"")+"</svg>")}function ne(e,t="info"){window.dispatchEvent(new CustomEvent("toast",{detail:{message:e,type:t},bubbles:!0,composed:!0}))}function _r(e,t){try{const s=localStorage.getItem(e);return s===null?t:s}catch{return t}}function kr(e,t){try{localStorage.setItem(e,t)}catch{}}const pa={preview:"Preview",opencode:"OpenCode",cli:"Custom CLI",local:"llama.cpp",api:"Local API"};let de=class extends V{constructor(){super(...arguments),this.now=Date.now(),this.settings={},this.showLlamaLogs=!0,this.llama={},this.llamaLastLog="",this.plugins=[],this.taskOutputTaskId=null,this.switchingLlama=!1,this.retryWhole=_r("hr-retry-whole","0")==="1",this.offs=[],this.lastActiveItemId=null}connectedCallback(){super.connectedCallback(),this.unsubscribe=O.subscribe(()=>this.requestUpdate()),this.offs.push(ue.on("llama",e=>{this.llama=e&&typeof e=="object"?e:{}})),this.offs.push(ue.on("llama_log",e=>{e&&e.text!=null&&(this.llamaLastLog=String(e.text))})),this.timer=window.setInterval(()=>{const e=O.get(),t=e.state==="running"||e.state==="stopping",s=e.tasks.some(a=>a.status==="running"||a.status==="waiting");(t||s)&&(this.now=Date.now())},1e3),this._loadInitial()}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribe?.(),this.unsubscribe=void 0,this.timer&&(window.clearInterval(this.timer),this.timer=void 0);for(const e of this.offs)try{e()}catch{}this.offs=[]}async _loadInitial(){const[e,t,s]=await Promise.allSettled([m.getSettingsValues(),m.getLlamaStatus(),m.getPlugins()]);if(e.status==="fulfilled"){this.settings=e.value||{};const a=this.settings.llama_log_window;this.showLlamaLogs=a==null?!0:!["0","","false","no","off"].includes(String(a).trim().toLowerCase())}t.status==="fulfilled"&&(this.llama=t.value||{}),s.status==="fulfilled"&&(this.plugins=Array.isArray(s.value?.plugins)?s.value.plugins:[]),O.get().seenSnapshot||await re.refreshSnapshot(),await re.refreshTasks()}updated(){const t=O.get().run,s=this._currentItem(t);if(s&&this.lastActiveItemId!==s.id){this.lastActiveItemId=s.id;const a=this.shadowRoot?.querySelector("#runItems"),n=this.shadowRoot?.querySelector(`#runItems [data-item-id="${s.id}"]`);if(a&&n){const i=a.getBoundingClientRect(),r=n.getBoundingClientRect();(r.top<i.top||r.bottom>i.bottom)&&(a.scrollTop+=r.top-i.top-(a.clientHeight-r.height)/2)}}else t||(this.lastActiveItemId=null)}_engineLabel(e){if(!e)return"—";if(pa[e])return pa[e];const t=this.plugins.find(s=>s.kind==="provider"&&s.id===e);return t?t.name:e}_runEngineLabel(e){if(!e)return"—";if(e.engine)return this._engineLabel(e.engine);const t=String(e.command_template||"");return t.startsWith("OpenCode")?"OpenCode":t.startsWith("llama.cpp")?"llama.cpp":t.startsWith("Local API")?"Local API":"Custom CLI"}_currentItem(e){if(!e||!Array.isArray(e.items))return null;const t=e.items.filter(s=>s.status==="running");return t.find(s=>s.parent_id)||t[0]||null}_shortModel(e){const t=String(e||""),s=t.split(/[\\/]/).pop()||t;return s.length>24?s.slice(0,23)+"…":s}_durationOf(e){if(!e||!e.started_at)return null;const t=new Date(e.started_at).getTime(),s=e.finished_at?new Date(e.finished_at).getTime():this.now;return Number.isNaN(t)||Number.isNaN(s)?null:Math.max(0,s-t)}_taskElapsed(e){const t=e.started_at||e.created_at;if(!t)return"";const s=e.finished_at?new Date(e.finished_at).getTime():this.now,a=new Date(t).getTime();return Number.isNaN(a)||Number.isNaN(s)?"":ce(Math.max(0,s-a))}_formatApprovalDetail(e){const t=e.tool_name||"tool",s=e.arguments&&typeof e.arguments=="object"?e.arguments:{};let a="";if(t==="run_command")a=String(s.command||e.summary||"");else if(t==="write_file")a="Path: "+String(s.path||"")+`

`+String(s.content||"");else if(t==="edit_file")a="Path: "+String(s.path||"")+`

--- old ---
`+String(s.old_text||"")+`

+++ new +++
`+String(s.new_text||"");else try{a=JSON.stringify(s,null,2)}catch{a=String(s)}return a.length>8e3&&(a=a.slice(0,8e3)+`
…`),a}_approvalVerdict(e,t){if(!e)return null;const s=t.pendingReview;return!s||s.approval_id!==e.id||!s.verdict?null:s.verdict}_verdictLabel(e){return{allow:"Review says: safe to allow",deny:"Review says: do not run",escalate:"Review says: your call"}[String(e.decision||"")]||"Review verdict"}_verdictClass(e){const t=String(e.decision||"");return t==="allow"||t==="deny"||t==="escalate"?"is-"+t:""}_verdictMeta(e){return[e.risk+" risk",e.confidence+" confidence",e.source==="model"?"local model":"deterministic judge"].join(" · ")}async _stopRun(){if(O.get().busy.stop)return;await re.stopRun()?ne("Stopping the run…","info"):ne(O.get().lastError||"Could not stop the run.","error")}async _rerun(){const e=O.get().run;if(!e||!Array.isArray(e.items)||!e.items.length)return;const t=[...new Set(e.items.filter(i=>!i.parent_id).map(i=>i.filename))];if(!t.length)return;let s=new Set;try{const i=await m.getQueue();s=new Set((i.items||[]).map(r=>r.filename))}catch{s=new Set}const a=t.filter(i=>s.has(i));if(!a.length){ne("Those handoff files are no longer in the folder.","error");return}a.length<t.length&&ne(t.length-a.length+" missing file(s) will be skipped.","info"),await re.startRun(a)||ne(O.get().lastError||"Could not start the run.","error")}async _retryFailed(){const t=O.get().run;if(!t)return;if(!ke(t).length){ne("There are no failed handoffs to retry.","info");return}await re.retryFailed(this.retryWhole)||ne(O.get().lastError||"Could not retry the run.","error")}_onRetryWholeChange(e){this.retryWhole=e.target.checked,kr("hr-retry-whole",this.retryWhole?"1":"0")}_goHistory(){this.dispatchEvent(new CustomEvent("navigate-tab",{detail:"history",bubbles:!0,composed:!0}))}async _decideApproval(e){await re.decideApproval(e)||ne(O.get().lastError||"Could not answer the approval.","error")}async _showTaskOutput(e){this.taskOutputTaskId=e,await re.loadTaskOutput(e,{offset:0})||ne(O.get().lastError||"Could not load task output.","error")}async _refreshTaskOutput(){if(!this.taskOutputTaskId)return;await re.loadTaskOutput(this.taskOutputTaskId,{offset:0})||ne(O.get().lastError||"Could not load task output.","error")}_closeTaskOutput(){this.taskOutputTaskId=null}async _stopTask(e){const t=await re.stopTask(e);ne(t?"Stopping background task…":O.get().lastError||"Could not stop the task.",t?"info":"error")}async _toggleLlama(){if(this.switchingLlama)return;const e=String(this.llama?.state||"stopped"),t=e==="running"||e==="loading"||e==="stopping";this.switchingLlama=!0;try{if(t){const s=await m.llamaStop();s&&(this.llama=s),ne("Stopping the local model…","info")}else{const s=await m.llamaStart(String(this.settings.model_path||""));s?.status&&(this.llama=s.status),ne("Loading the local model…","info")}}catch(s){ne(s?.message||"Could not control the local model.","error")}finally{this.switchingLlama=!1}}_renderApproval(e){const t=e.pendingApproval;if(!t)return o`<section class="card approval-banner" id="approvalBanner" hidden aria-live="assertive"></section>`;const s=t.tool_name||"tool",a=this._approvalVerdict(t,e),n=!!e.busy.approval;return o`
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
              `:p}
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
    `}_renderLlamaStrip(){const e=this.llama||{},t=String(e.state||"stopped"),s=this.settings.engine==="local"||O.get().run?.engine==="local",a=t==="running"?"is-running":t==="loading"?"is-loading":t==="error"?"is-error":"",n=t==="running"?"Local model ready":t==="loading"?"Loading model…":t==="error"?"Model error":t==="stopping"?"Stopping model…":"Local model idle",i=this.llamaLastLog||e.message||Ms(this.settings.model_path)||"No model loaded",r=t==="running"||t==="loading"||t==="stopping";return o`
      <div class="llama-strip" id="llamaStrip" ?hidden=${!s}>
        <div class="llama-strip-main">
          <span class="status-dot ${a}" id="llamaDot"></span>
          <div>
            <strong id="llamaTitle">${n}</strong>
            <p id="llamaLine" title=${i}>${i}</p>
          </div>
        </div>
        <button
          class="btn btn-small btn-secondary"
          id="llamaToggle"
          type="button"
          aria-label="Start local model"
          ?disabled=${this.switchingLlama}
          @click=${this._toggleLlama}
        >${r?"Stop model":"Start model"}</button>
      </div>
    `}_renderRunItemRow(e,t,s,a){const n=e.status,r=n==="running"||n==="waiting_on_tasks"?o`<span class="mini-spinner"></span>`:o`<span
          class="status-dot ${n==="success"?"is-running":n==="failed"?"is-error":""}"
        ></span>`;let d="";if(e.started_at&&e.finished_at){const c=new Date(e.started_at).getTime(),b=new Date(e.finished_at).getTime();!Number.isNaN(c)&&!Number.isNaN(b)&&(d=" · "+ce(b-c))}const l=e.note&&n!=="success"?String(e.note):"",u=!!l&&(n==="skipped"||n==="cancelled"),g=t?(e.step_index||0)+"/"+s+" · "+(e.title||e.filename):e.filename,h=!!(a&&a.id===e.id&&(t||s===0));return o`
      <div
        class="run-item ${t?"is-substep":""} is-${n}"
        data-item-id=${e.id}
        aria-current=${h?"step":p}
        title=${e.note||""}
      >
        ${r}
        <span class="run-item-name">${g}</span>
        ${e.kind==="action"?o`<span class="run-item-badge is-action">Action</span>`:p}
        ${!t&&s?o`<span class="run-item-badge">${s} step${s===1?"":"s"}</span>`:p}
        ${e.model?o`<span class="run-item-model" title=${e.model}>${this._shortModel(e.model)}</span>`:p}
        ${l?o`<span class="run-item-note" title=${l}>${l}</span>`:p}
        <span class="run-item-state">
          ${u?"":n+d}
        </span>
      </div>
    `}_renderRunItems(e,t){if(!e||!Array.isArray(e.items)||!e.items.length)return o`<div class="run-item"><span class="run-item-name muted">No steps yet</span></div>`;const s=e.items.filter(n=>!n.parent_id),a=new Map;for(const n of e.items)if(n.parent_id!=null){const i=a.get(n.parent_id)||[];i.push(n),a.set(n.parent_id,i)}return s.map(n=>{const i=a.get(n.id)||[];return o`
        ${this._renderRunItemRow(n,!1,i.length,t)}
        ${i.map(r=>this._renderRunItemRow(r,!0,i.length,t))}
      `})}_renderTaskRow(e){const t=e.status,s=t==="running"||t==="waiting",a=s?o`<span class="mini-spinner"></span>`:o`<span
          class="status-dot ${t==="success"?"is-running":t==="failed"||t==="interrupted"?"is-error":""}"
        ></span>`,n=this._taskElapsed(e);return o`
      <div class="run-task is-${t}" data-task-id=${e.id}>
        ${a}
        <span class="run-task-name" title=${e.title||e.id}>${e.title||e.id}</span>
        <span class="run-task-state">${t}${n?" · "+n:""}</span>
        <span class="run-task-actions">
          <button class="term-tool" type="button" @click=${()=>this._showTaskOutput(e.id)}>Output</button>
          ${s?o`<button class="term-tool is-danger" type="button" @click=${()=>this._stopTask(e.id)}>Stop</button>`:p}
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
    `}render(){const e=O.get(),t=e.run,s=e.state,a=s==="running"||s==="stopping",n=this._currentItem(t),i=a?s==="stopping"?"stopping":"running":t?t.status:"idle",r=i.charAt(0).toUpperCase()+i.slice(1),d=a?i==="stopping"?"is-stopping":"is-running":t?"is-"+t.status:"",l=this._durationOf(t),u=this._runEngineLabel(t);let g="No active run",h="Start the queue and every handoff will stream here.";if(t){g=a?n?n.filename:s==="stopping"?"Stopping…":"Starting…":"Run #"+t.id;const C=t.completed_steps??t.completed_items??0,Wa=t.total_steps??t.total_items??0,Ns=t.completed_items??0,zs=t.total_items??0,Va=t.total_steps!=null&&t.total_steps!==t.total_items,Wt=(e.tasks||[]).filter(mt=>mt.status==="running"||mt.status==="waiting"),Ga=Array.isArray(t.items)&&t.items.some(mt=>mt.status==="waiting_on_tasks");h=a?Ga&&Wt.length?"Agent finished · waiting for "+Wt.length+" background task"+(Wt.length===1?"":"s")+".":Va?"Working through "+C+" of "+Wa+" steps · "+Ns+" of "+zs+" files.":"Working through "+Ns+" of "+zs+" handoffs.":t.status==="success"?"Everything finished cleanly.":t.status==="cancelled"?"Stopped before the queue finished.":t.status==="failed"?"One or more handoffs failed. Open history for the full output.":"Run finished."}let c="Start the queue and every handoff will stream here.";a&&t?c="Running "+(t.completed_items||0)+" of "+t.total_items+(n?" · "+n.filename:" · preparing"):t&&(c="Last run #"+t.id+" · "+t.status+" · "+ce(l)+(t.runner_name?" · "+t.runner_name:""));const b=t?t.completed_steps??t.completed_items??0:0,S=t?t.total_steps??t.total_items??0:0,L=S?Math.min(100,Math.round(b/S*100)):0,I=a?n?n.filename:"…":"—",A=ke(t).length,fe=(e.context||{}).kv_cache_pct,T=fe!=null&&Number.isFinite(Number(fe)),U=T?Math.max(0,Math.min(100,Number(fe))):0,z=e.tasks||[],Ye=z.filter(C=>C.status==="running"||C.status==="waiting").length;return o`
      <div class="page-head">
        <div>
          <p class="eyebrow">Runner</p>
          <h1>Live output</h1>
          <p class="page-sub" id="runnerHeadSub">${c}</p>
        </div>
        <div class="page-head-actions">
          <button
            class="btn btn-small btn-secondary"
            id="runnerRetryBtn"
            type="button"
            ?disabled=${a||A===0||!!e.busy.retry}
            title=${A?`Retry ${A} failed item(s)`:"No failed items"}
            aria-label="Retry failed steps"
            @click=${this._retryFailed}
          >${xt("refresh")}<span>Retry failed${A?` (${A})`:""}</span></button>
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
          >${xt("history")}<span>Open history</span></button>
        </div>
      </div>

      ${this._renderApproval(e)}

      <div class="grid runner-grid">
        <section class="card run-card">
          <div class="run-head">
            <span class="pill ${d}" id="runPill">${r}</span>
            <span class="mono muted" id="runElapsed">${Sa(l)}</span>
          </div>
          <h2 id="runTitle">${g}</h2>
          <p class="muted" id="runSubtitle">${h}</p>

          <div class="progress-track" aria-hidden="true">
            <div class="progress-fill" id="runProgress" style=${`width:${L}%`}></div>
          </div>

          <div class="run-stats">
            <div>
              <span>Current</span>
              <strong id="runCurrent" title=${n?n.filename:""}>${I}</strong>
            </div>
            <div>
              <span>Completed</span>
              <strong id="runCount">${b} / ${S}</strong>
            </div>
            <div>
              <span>Engine</span>
              <strong id="runEngine">${u}</strong>
            </div>
            ${t?.runner_name?o`<div>
                  <span>Runner</span>
                  <strong id="runRunner">${t.runner_name}</strong>
                </div>`:p}
            ${T?o`<div id="runKvStat" title=${`llama.cpp KV cache ${Number(fe).toFixed(1)}% full`}>
                  <span>KV cache</span>
                  <strong id="runKv">${Math.round(U)}%</strong>
                </div>`:p}
          </div>

          <div class="run-controls">
            <button
              class="btn btn-danger"
              id="stopBtn"
              type="button"
              ?disabled=${!a||!!e.busy.stop}
              aria-label="Stop current run"
              @click=${this._stopRun}
            >${xt("stop")}<span>Stop</span></button>
            <button
              class="btn btn-secondary"
              id="rerunBtn"
              type="button"
              ?disabled=${a||!t||!t.items||!t.items.length||!!e.busy.start}
              aria-label="Run again"
              @click=${this._rerun}
            >${xt("refresh")}<span>Run again</span></button>
          </div>

          ${this._renderLlamaStrip()}

          <div class="run-items-wrap">
            <h3>Steps</h3>
            <div class="run-items" id="runItems">${this._renderRunItems(t,n)}</div>
          </div>

          <div class="run-tasks-wrap" id="runTasksWrap" ?hidden=${z.length===0}>
            <h3>
              Background tasks
              <span class="muted" id="runTasksCount">
                ${Ye?`(${Ye} active)`:`(${z.length})`}
              </span>
            </h3>
            <div class="run-tasks" id="runTasks">${z.map(C=>this._renderTaskRow(C))}</div>
          </div>

          ${this._renderTaskOutput(e)}
        </section>

        <section class="card terminal-card">
          <terminal-view
            .engineLabel=${u}
            .showLlamaLogs=${this.showLlamaLogs}
          ></terminal-view>
        </section>
      </div>
    `}};de.styles=Z`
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
    .run-item-badge.is-action { background: var(--accent-soft); color: var(--accent); }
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
  `;me([f()],de.prototype,"now",2);me([f()],de.prototype,"settings",2);me([f()],de.prototype,"showLlamaLogs",2);me([f()],de.prototype,"llama",2);me([f()],de.prototype,"llamaLastLog",2);me([f()],de.prototype,"plugins",2);me([f()],de.prototype,"taskOutputTaskId",2);me([f()],de.prototype,"switchingLlama",2);me([f()],de.prototype,"retryWhole",2);de=me([te("runner-panel")],de);var Sr=Object.defineProperty,Er=Object.getOwnPropertyDescriptor,G=(e,t,s,a)=>{for(var n=a>1?void 0:a?Er(t,s):t,i=e.length-1,r;i>=0;i--)(r=e[i])&&(n=(a?r(t,s,n):r(n))||n);return a&&n&&Sr(t,s,n),n};function Pr(e){return Le('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+{terminal:'<path d="m4 17 6-6-6-6"/><path d="M12 19h8"/>'}[e]+"</svg>")}function Fe(e,t="info"){window.dispatchEvent(new CustomEvent("toast",{detail:{message:e,type:t},bubbles:!0,composed:!0}))}function ns(e,t){try{const s=localStorage.getItem(e);return s===null?t:s}catch{return t}}function wt(e,t){try{localStorage.setItem(e,t)}catch{}}function is(e){if(!e)return"";const t=new Date(e);return Number.isNaN(t.getTime())?"":t.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}function ua(e){if(!e||!Array.isArray(e.items))return null;const t=e.items.filter(s=>s.status==="running");return t.find(s=>s.parent_id)||t[0]||null}let j=class extends V{constructor(){super(...arguments),this.engineLabel="—",this.showLlamaLogs=!0,this.logs=[],this.partialLines={},this.run=null,this.runState="idle",this.context=null,this.showTime=ns("hr-term-time",window.innerWidth<600?"0":"1")==="1",this.wrap=ns("hr-term-wrap","1")==="1",this.autoScroll=ns("hr-auto-scroll","1")==="1",this.pinned=!0,this.unseen=0,this.clearedCount=0,this.hiddenPartials={},this.llamaPinned=!0,this.llamaUnseen=0,this.llamaScrollPending=!0,this.now=Date.now(),this.previousRunId=null,this.scrollPending=!0}connectedCallback(){super.connectedCallback(),this._sync(O.get()),this.unsubscribe=O.subscribe(e=>this._sync(e)),this.timer=window.setInterval(()=>{(this.runState==="running"||this.runState==="stopping")&&(this.now=Date.now())},1e3)}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribe?.(),this.unsubscribe=void 0,this.timer&&(window.clearInterval(this.timer),this.timer=void 0)}_sync(e){const t=this.logs,s=e.logs||[],a=t.filter(F=>F.stream!=="llama"),n=s.filter(F=>F.stream!=="llama"),i=t.filter(F=>F.stream==="llama"),r=s.filter(F=>F.stream==="llama"),d=e.run,l=d?d.id:null,u=l!==this.previousRunId,g=this.partialLines;let h=this.clearedCount,c=this.unseen,b=this.pinned,S=this.hiddenPartials,L=this.llamaPinned,I=this.llamaUnseen,A=this.llamaScrollPending;if(u)h=0,c=0,b=!0,S={},this.scrollPending=!0,L=!0,I=0,A=!0;else if(s.length<t.length)h=0,c=0,b=!0,S={},this.scrollPending=!0,L=!0,I=0,A=!0;else{if(n.length<a.length)h=0,c=0,b=!0,S={},this.scrollPending=!0;else if(n.length>a.length){const F=n.length-a.length;this.autoScroll&&b?this.scrollPending=!0:c+=F}else a.length>0&&n.length>0&&n[0]!==a[0]&&(h=0,c=0,b=!0,S={},this.scrollPending=!0);if(r.length<i.length)L=!0,I=0,A=!0;else if(r.length>i.length){const F=r.length-i.length;L?A=!0:I+=F}else i.length>0&&r.length>0&&r[0]!==i[0]&&(L=!0,I=0,A=!0)}e.partialLines!==g&&this.autoScroll&&b&&(this.scrollPending=!0),this.previousRunId=l,this.logs=s,this.partialLines=e.partialLines||{},this.run=d,this.runState=e.state,this.context=e.context,this.clearedCount=h,this.unseen=c,this.pinned=b,this.hiddenPartials=S,this.llamaPinned=L,this.llamaUnseen=I,this.llamaScrollPending=A}updated(){if(this.scrollPending){const e=this.shadowRoot?.querySelector("#terminal");e&&(e.scrollTop=e.scrollHeight,this.scrollPending=!1)}if(this.llamaScrollPending){const e=this.shadowRoot?.querySelector("#llamaTerminal");e&&(e.scrollTop=e.scrollHeight,this.llamaScrollPending=!1)}}_visibleLogs(){const e=Math.min(this.clearedCount,this.logs.length);return this.logs.slice(e)}_visibleMainLogs(){return this._visibleLogs().filter(e=>e.stream!=="llama")}_visibleLlamaLogs(){return this._visibleLogs().filter(e=>e.stream==="llama")}_visiblePartials(e=!1){return Object.entries(this.partialLines||{}).filter(([t,s])=>this.hiddenPartials[t]===s?!1:(t.split(":").slice(1).join(":")||"stdout")==="llama"===e)}_terminalText(){return this._visibleMainLogs().map(e=>(e.ts?`[${is(e.ts)}] `:"")+e.text).join(`
`)}_runDurationMs(){const e=this.run;if(!e||!e.started_at)return null;const t=new Date(e.started_at).getTime(),s=e.finished_at?new Date(e.finished_at).getTime():this.now;return Number.isNaN(t)||Number.isNaN(s)?null:Math.max(0,s-t)}_onScroll(e){const t=e.currentTarget;t.scrollHeight-t.scrollTop-t.clientHeight<40?(this.pinned=!0,this.unseen=0):this.pinned=!1}_onLlamaScroll(e){const t=e.currentTarget;t.scrollHeight-t.scrollTop-t.clientHeight<40?(this.llamaPinned=!0,this.llamaUnseen=0):this.llamaPinned=!1}_jumpLlamaLatest(){this.llamaPinned=!0,this.llamaUnseen=0,this.llamaScrollPending=!0}_toggleTime(){this.showTime=!this.showTime,wt("hr-term-time",this.showTime?"1":"0")}_toggleWrap(){this.wrap=!this.wrap,wt("hr-term-wrap",this.wrap?"1":"0")}_onAutoScroll(e){const t=e.target.checked;this.autoScroll=t,wt("hr-auto-scroll",t?"1":"0"),t&&(this.pinned=!0,this.unseen=0,this.scrollPending=!0)}_jumpLatest(){this.autoScroll=!0,wt("hr-auto-scroll","1"),this.pinned=!0,this.unseen=0,this.scrollPending=!0}async _copy(){const e=this._terminalText();if(!e){Fe("There is no output to copy yet.","info");return}try{await navigator.clipboard.writeText(e),Fe("Output copied.","success")}catch{Fe("Could not copy the output.","error")}}_download(){const e=this._terminalText();if(!e){Fe("There is no output to save yet.","info");return}const t=new Blob([e],{type:"text/plain;charset=utf-8"}),s=URL.createObjectURL(t),a=document.createElement("a");a.href=s,a.download="handoff-run-"+(this.run?this.run.id:"output")+".log",document.body.appendChild(a),a.click(),a.remove(),window.setTimeout(()=>URL.revokeObjectURL(s),1e3),Fe("Output saved.","success")}_clear(){this.clearedCount=this.logs.length,this.hiddenPartials={...this.partialLines},this.unseen=0,this.llamaUnseen=0,this.llamaPinned=!0,Fe("Visible output cleared. New output will keep streaming.","info")}_streamClass(e){const t=e.stream||"stdout",s=String(e.text||"");let a="";return t==="tool"&&(s.startsWith("→")?a=" log-tool-start":s.startsWith("←")&&(a=" log-tool-result")),`log-line log-${t}${a}`}_renderStatusBar(){const t=(this.runState==="running"||this.runState==="stopping")&&!!this.run,s=this.context||{},a=s.context_tokens,n=s.context_window,i=a!=null&&Number.isFinite(Number(a)),r=n!=null&&Number.isFinite(Number(n))&&Number(n)>0;let d="—";if(i){const c=Math.max(0,Math.round(Number(a)));d=r?Se(c)+" / "+Se(Math.round(Number(n))):Se(c)+" tok"}const l=s.kv_cache_pct,u=l!=null&&Number.isFinite(Number(l))?Math.round(Math.max(0,Math.min(100,Number(l))))+"%":"—",g=ua(this.run);let h="—";return g?h=g.filename||"—":this.runState==="stopping"?h="Stopping…":t&&(h="Starting…"),o`
      <div class="runner-status-bar ${t?"is-active":""}" id="runnerStatusBar" ?hidden=${!t}>
        <div class="status-bar-content">
          <div class="status-item">
            <span class="status-label">Context</span>
            <span class="status-value" id="statusContext">${d}</span>
          </div>
          <div class="status-item">
            <span class="status-label">KV Cache</span>
            <span class="status-value" id="statusKv">${u}</span>
          </div>
          <div class="status-item">
            <span class="status-label">Engine</span>
            <span class="status-value" id="statusEngine">${this.engineLabel}</span>
          </div>
          <div class="status-item">
            <span class="status-label">Elapsed</span>
            <span class="status-value" id="statusElapsed">${Sa(this._runDurationMs())}</span>
          </div>
          <div class="status-item">
            <span class="status-label">Step</span>
            <span class="status-value" id="statusStep">${h}</span>
          </div>
        </div>
      </div>
    `}render(){const e=this.run?`Live output · Run #${this.run.id}`:"Live output",t=this._visibleMainLogs(),s=this._visibleLlamaLogs(),a=this._visiblePartials(!1),n=this._visiblePartials(!0),i=this.runState==="running"||this.runState==="stopping",r=ua(this.run);let d="Waiting for a run",l="Output will stream here line by line.";i&&(d=r?`Starting ${r.filename}…`:"Preparing the run…",l="Output will appear as soon as the engine writes to the log.");const u=this.logs.length>=gs&&this.clearedCount===0,g=`${this.showTime?"":"hide-time"} ${this.wrap?"":"nowrap"}`;return o`
      <div class="terminal-pane main-pane">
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
          class="terminal ${g}"
          id="terminal"
          role="log"
          aria-live="off"
          aria-relevant="additions"
          @scroll=${this._onScroll}
        >
          ${t.length===0&&a.length===0?o`
                <div class="terminal-empty">
                  ${Pr("terminal")}
                  <strong>${d}</strong>
                  <span>${l}</span>
                </div>
              `:o`
                ${u?o`<div class="log-line log-meta log-more">
                      <span class="log-time"></span>
                      <span class="log-text">Earlier output omitted — open History for the full log.</span>
                    </div>`:p}
                ${t.map(h=>o`<div class=${this._streamClass(h)}>
                    <span class="log-time" ?hidden=${!h.ts}>${h.ts?is(h.ts):""}</span>
                    <span class="log-text">${h.text}</span>
                  </div>`)}
                ${a.map(([h,c])=>{const b=h.split(":").slice(1).join(":")||"stdout";return o`<div class="log-line log-${b} log-partial" data-partial=${h}>
                    <span class="log-time"></span>
                    <span class="log-text">${c}</span>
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
      </div>

      <div class="llama-window" id="llamaLogWindow" ?hidden=${!this.showLlamaLogs}>
        <div class="terminal-head llama-head">
          <div class="terminal-dots" aria-hidden="true"><span></span><span></span></div>
          <span class="terminal-title" id="llamaTitle">llama.cpp logs</span>
          <div class="terminal-tools">
            <span class="llama-meta" id="llamaLogCount">
              ${s.length} line${s.length===1?"":"s"}
            </span>
            ${this.llamaUnseen>0?o`<button
                  class="term-tool"
                  id="llamaJumpLatestBtn"
                  type="button"
                  @click=${this._jumpLlamaLatest}
                >Latest (${this.llamaUnseen})</button>`:p}
          </div>
        </div>
        <div
          class="terminal llama-terminal ${g}"
          id="llamaTerminal"
          role="log"
          aria-live="off"
          aria-relevant="additions"
          aria-label="llama.cpp logs"
          @scroll=${this._onLlamaScroll}
        >
          ${s.length===0&&n.length===0?o`
                <div class="terminal-empty">
                  <strong>No llama.cpp output yet</strong>
                  <span>llama-server logs will stream here during local model runs.</span>
                </div>
              `:o`
                ${s.map(h=>o`<div class=${this._streamClass(h)}>
                    <span class="log-time" ?hidden=${!h.ts}>${h.ts?is(h.ts):""}</span>
                    <span class="log-text">${h.text}</span>
                  </div>`)}
                ${n.map(([h,c])=>o`<div class="log-line log-llama log-partial" data-partial=${h}>
                  <span class="log-time"></span>
                  <span class="log-text">${c}</span>
                </div>`)}
              `}
        </div>
      </div>

      ${this._renderStatusBar()}
    `}};j.styles=Z`
    :host {
      display: flex;
      flex-direction: column;
      flex: 1;
      min-height: 0;
      position: relative;
    }
    .terminal-pane {
      display: flex;
      flex-direction: column;
      flex: 1 1 58%;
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
    .llama-window {
      display: flex;
      flex-direction: column;
      flex: 1 1 34%;
      min-height: 150px;
      border-top: 1px solid var(--terminal-line);
      background: var(--terminal-bg);
    }
    .llama-window[hidden] { display: none; }
    .llama-head {
      min-height: 36px;
      padding: 5px 12px;
      background: rgba(255, 255, 255, 0.025);
    }
    .llama-meta {
      font-size: 10px;
      color: #7f8794;
      font-variant-numeric: tabular-nums;
    }
    .llama-terminal {
      padding: 10px 17px 14px;
      font-size: 11.5px;
    }
    .llama-window .terminal-empty {
      min-height: 0;
      padding: 10px;
      gap: 4px;
      font-size: 11.5px;
    }
    .llama-window .terminal-empty svg { display: none; }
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
      bottom: 12px;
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
  `;G([ee({type:String})],j.prototype,"engineLabel",2);G([ee({type:Boolean})],j.prototype,"showLlamaLogs",2);G([f()],j.prototype,"logs",2);G([f()],j.prototype,"partialLines",2);G([f()],j.prototype,"run",2);G([f()],j.prototype,"runState",2);G([f()],j.prototype,"context",2);G([f()],j.prototype,"showTime",2);G([f()],j.prototype,"wrap",2);G([f()],j.prototype,"autoScroll",2);G([f()],j.prototype,"pinned",2);G([f()],j.prototype,"unseen",2);G([f()],j.prototype,"clearedCount",2);G([f()],j.prototype,"hiddenPartials",2);G([f()],j.prototype,"llamaPinned",2);G([f()],j.prototype,"llamaUnseen",2);G([f()],j.prototype,"llamaScrollPending",2);G([f()],j.prototype,"now",2);j=G([te("terminal-view")],j);var Cr=Object.defineProperty,Rr=Object.getOwnPropertyDescriptor,Je=(e,t,s,a)=>{for(var n=a>1?void 0:a?Rr(t,s):t,i=e.length-1,r;i>=0;i--)(r=e[i])&&(n=(a?r(t,s,n):r(n))||n);return a&&n&&Cr(t,s,n),n};const Mr={preview:"Preview",opencode:"OpenCode",cli:"Custom CLI",local:"llama.cpp",api:"Local API"};function ie(e,t="info"){window.dispatchEvent(new CustomEvent("toast",{detail:{message:e,type:t},bubbles:!0,composed:!0}))}function ha(e){if(!e)return"";const t=new Date(e);return Number.isNaN(t.getTime())?"":t.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}function Lr(e){if(!e.length)return null;const t=[...e].sort((a,n)=>a-n),s=Math.floor(t.length/2);return t.length%2?t[s]:Math.round((t[s-1]+t[s])/2)}function ws(e){if(!e)return"—";if(e.engine)return Mr[e.engine]||e.engine;const t=String(e.command_template||"");return t.startsWith("OpenCode")?"OpenCode":t.startsWith("llama.cpp")?"llama.cpp":t.startsWith("Local API")?"Local API":t.startsWith("Preview")?"Preview":"Custom CLI"}function $t(e){return e==="success"?"Success":e==="failed"?"Failed":e==="cancelled"?"Cancelled":e==="skipped"?"Skipped":e==="running"?"Running":e||"idle"}function ga(e){const t=ws(e),s=[];return e.runner_name&&s.push(e.runner_name),s.push(t),e.command_template&&!String(e.command_template).startsWith(t)&&s.push(String(e.command_template)),s.filter(Boolean).join(" · ")}function Dr(e){const t=String(e||""),s=t.split(/[\\/]/).pop()||t;return s.length>24?s.slice(0,23)+"…":s}function Ir(e,t,s="text/plain;charset=utf-8"){const a=new Blob([t],{type:s}),n=URL.createObjectURL(a),i=document.createElement("a");i.href=n,i.download=e,document.body.appendChild(i),i.click(),i.remove(),window.setTimeout(()=>URL.revokeObjectURL(n),1e3)}let Me=class extends V{constructor(){super(...arguments),this.initialRunId=null,this.openItemIds=new Set,this.hideLlamaLogs=!1,this.retryWhole=!1,this.now=Date.now(),this.lastRouteRunId=void 0,this.onWindowKeyDown=e=>{e.key==="Escape"&&w.get().detailRunId!=null&&this.closeDetail()}}connectedCallback(){super.connectedCallback(),this.unsubscribeHistory=w.subscribe(()=>this.requestUpdate()),this.unsubscribeRunner=O.subscribe(()=>this.requestUpdate()),window.addEventListener("keydown",this.onWindowKeyDown),this.timer=window.setInterval(()=>{const e=O.get();(e.state==="running"||e.state==="stopping")&&(this.now=Date.now())},1e3)}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribeHistory?.(),this.unsubscribeRunner?.(),window.removeEventListener("keydown",this.onWindowKeyDown),this.timer&&(window.clearInterval(this.timer),this.timer=void 0)}async firstUpdated(){await J.loadHistory(),await this.syncRoute(this.initialRunId)}updated(e){e.has("initialRunId")&&this.syncRoute(this.initialRunId)}async syncRoute(e){const t=e??null;if(this.lastRouteRunId!==t){if(this.lastRouteRunId=t,t==null){w.get().detailRunId!=null&&J.closeRunDetail(),this.openItemIds=new Set;return}(w.get().detailRunId!==t||!w.get().detail)&&this.openDetail(t,!1)}}isRunningActive(){const e=O.get();return e.state==="running"||e.state==="stopping"}runIsActive(e){const t=O.get();return(t.state==="running"||t.state==="stopping")&&t.run?.id===e}duration(e){if(!e)return null;if(e.started_at&&!e.finished_at){const t=new Date(e.started_at).getTime();if(!Number.isNaN(t))return Math.max(0,this.now-t)}return us(e)}async openDetail(e,t=!0){if(this.openItemIds=new Set,this.hideLlamaLogs=!1,t){this.lastRouteRunId=e;const n=`#history/${e}`;window.location.hash!==n&&window.history.pushState({tab:"history",runId:e},"",n)}await J.loadRunDetail(e,{lazy:!0});const s=w.get().detail;if(!s||s.id!==e)return;const a=(s.items||[]).filter(n=>n.status==="failed");this.openItemIds=new Set(a.map(n=>n.id)),await Promise.all(a.map(n=>J.loadItemLogs(s.id,n.id)))}closeDetail(){J.closeRunDetail(),this.openItemIds=new Set,this.lastRouteRunId=null,window.location.hash.startsWith("#history/")&&window.history.replaceState({tab:"history"},"","#history")}newCounts(e){return Zs(e)}renderFilters(e){const t=this.newCounts(e.runs),s=[["all","All",t.all],["success","Success",t.success],["failed","Failed",t.failed],["cancelled","Cancelled",t.cancelled]];return o`
      <div class="filters" role="group" aria-label="Filter runs by status">
        ${s.map(([a,n,i])=>o`
            <button
              class="filter-chip ${e.status===a?"is-active":""}"
              type="button"
              aria-pressed=${e.status===a?"true":"false"}
              @click=${()=>J.setStatus(a)}
            >${n} <span>${i}</span></button>
          `)}
      </div>
    `}renderCounts(e){const t=Number(e.success_count||0),s=Number(e.failed_count||0),a=Number(e.cancelled_count||0),n=Number(e.skipped_count||0),i=Number(e.llama_errors||0),r=Number(e.llama_warnings||0);return o`
      ${t?o`<span class="count-chip ok">${t} ok</span>`:p}
      ${s?o`<span class="count-chip bad">${s} failed</span>`:p}
      ${a?o`<span class="count-chip warn">${a} stopped</span>`:p}
      ${n?o`<span class="count-chip">${n} skipped</span>`:p}
      ${i?o`<span class="count-chip bad" title="llama.cpp errors">${i} llama error${i===1?"":"s"}</span>`:p}
      ${r?o`<span class="count-chip warn" title="llama.cpp warnings">${r} llama warning${r===1?"":"s"}</span>`:p}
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
          <span class="pill is-${e.status}">${$t(e.status)}</span>
          <div style="min-width:0">
            <div class="history-title">
              Run #${e.id} <span>· ${e.total_items||e.item_count||0} file${(e.total_items||e.item_count||0)===1?"":"s"}</span>
            </div>
            <div class="history-sub" title=${ga(e)}>${ga(e)}</div>
            ${s.length?o`<div class="failed-note" title=${s.join(`
`)}>${s[0]}</div>`:p}
          </div>
        </div>
        <div class="history-meta">${ze(e.started_at)} · ${ce(t)}</div>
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
    `}async confirmDelete(e){if(this.runIsActive(e.id)){ie("Stop the current run before deleting it.","info");return}if(!confirm(`Delete run #${e.id}? This deletes the recorded run and all of its output. Handoff files are untouched.`))return;await J.deleteRun(e.id)?(w.get().detailRunId===e.id&&this.closeDetail(),ie(`Run #${e.id} deleted.`,"success")):ie(w.get().lastError||"Could not delete the run.","error")}async clearHistory(){if(this.isRunningActive()){ie("Stop the current run before clearing history.","info");return}if(!w.get().runs.length||!confirm("Clear all run history? This deletes every recorded run and its output. Handoff files are untouched."))return;await J.clearHistory()?(this.closeDetail(),this.openItemIds=new Set,ie("History cleared.","success")):ie(w.get().lastError||"Could not clear history.","error")}async exportRun(e){let t=w.get().detail&&w.get().detail?.id===e?w.get().detail:null;if((!t||!t.logs||!t.logs.length)&&(t=await J.getFullRun(e)),!t){ie(w.get().lastError||"Could not load the run for export.","error");return}const s=[`Handoff Runner — Run #${t.id}`,`Status: ${t.status}`,`Started: ${t.started_at}`,`Finished: ${t.finished_at||"—"}`,`Runner: ${t.runner_name||"Default"}`,`Engine: ${ws(t)}`,`Command: ${t.command_template||""}`,`Workdir: ${t.workdir||""}`,""];for(const a of t.items||[]){const n=a.parent_id?`${a.filename} step ${a.step_index||0}: ${a.title||""}`.trim():a.filename;s.push(`=== ${n} [${a.status}] ===`),a.note&&s.push(`Note: ${a.note}`),a.exit_code!=null&&s.push(`Exit code: ${a.exit_code}`);const i=(t.logs||[]).filter(r=>r.item_id===a.id);for(const r of i)s.push(`[${ha(r.ts)}] ${r.text}`);s.push("")}Ir(`handoff-run-${t.id}.log`,s.join(`
`)),ie("Log exported.","success")}async onItemToggle(e,t){const s=t.currentTarget.open,a=new Set(this.openItemIds);s?a.add(e):a.delete(e),this.openItemIds=a;const n=w.get().detail;s&&n&&await J.loadItemLogs(n.id,e)}failedIds(e){return(e.items||[]).filter(t=>t.status==="failed").map(t=>t.id)}async expandFailed(){const e=w.get().detail;if(!e)return;const t=this.failedIds(e);this.openItemIds=new Set([...this.openItemIds,...t]),await Promise.all(t.map(s=>J.loadItemLogs(e.id,s)))}collapseAll(){this.openItemIds=new Set}async jumpToFailure(){const e=w.get().detail;if(!e)return;const t=ke(e);if(!t.length){ie("This run has no failed steps.","info");return}const s=t[0].id;this.openItemIds=new Set([...this.openItemIds,s]),await J.loadItemLogs(e.id,s),await this.updateComplete,this.renderRoot.querySelector(`[data-item-id="${s}"]`)?.scrollIntoView({block:"nearest",behavior:"smooth"})}async retryFailed(){const e=w.get().detail;if(!e)return;const t=ke(e);if(!t.length){ie("There are no failed handoffs to retry.","info");return}if(this.isRunningActive()){ie("A run is already in progress. Stop it before starting a new one.","error");return}await re.retryItems(e.id,t.map(a=>a.id),this.retryWhole)?(this.closeDetail(),ie("Retry started.","success"),this.dispatchEvent(new CustomEvent("navigate-tab",{detail:"runner",bubbles:!0,composed:!0}))):ie(O.get().lastError||"Could not retry the run.","error")}formatLogs(e,t,s){const a=this.hideLlamaLogs?s.filter(n=>n.stream!=="llama"):s;return s.length?this.hideLlamaLogs&&!a.length?"(llama.cpp output hidden)":a.map(n=>`[${ha(n.ts)}] ${n.text}`).join(`
`):"(no output recorded)"}renderItemLogs(e,t){const s=w.get(),a=Pa(e.id,t.id);if(s.itemLogsLoading[a])return o`Loading output…`;if(s.itemLogsError[a])return o`(could not load output: ${s.itemLogsError[a]})`;const n=s.itemLogs[a];return n?o`${this.formatLogs(e.id,t.id,n)}`:o`Expand to load output.`}renderItem(e,t,s){const a=this.openItemIds.has(t.id),n=t.started_at&&t.finished_at?ce(new Date(t.finished_at).getTime()-new Date(t.started_at).getTime()):"",i=s?`${t.step_index||0}/${s} · ${t.title||t.filename}`:t.filename;return o`
      <details
        class="history-item is-${t.status} ${s?"is-substep":""}"
        data-item-id=${t.id}
        ?open=${a}
        @toggle=${r=>this.onItemToggle(t.id,r)}
      >
        <summary>
          <span class="pill is-${t.status}">${$t(t.status)}</span>
          <span class="hi-name">${i}</span>
          ${t.kind==="action"?o`<span class="hi-action">Action</span>`:p}
          ${t.model?o`<span class="hi-model" title=${t.model}>${Dr(t.model)}</span>`:p}
          <span class="item-note" title=${t.note||""}>
            ${t.note||(t.exit_code!=null?`exit ${t.exit_code}`:"")}
          </span>
          <span class="hi-duration">${n}</span>
        </summary>
        <pre>${this.renderItemLogs(e,t)}</pre>
      </details>
    `}renderIssues(e){const t=Array.isArray(e.llama_issues)?e.llama_issues:[];if(!t.length)return p;const s=i=>t.filter(r=>r.severity===i).reduce((r,d)=>r+(Number(d.count)||1),0),a=s("error"),n=s("warning");return o`
      <div class="llama-issues">
        <div class="llama-issues-head">
          <strong>llama.cpp issues</strong>
          <span class="llama-issues-counts">
            ${[a?`${a} error${a===1?"":"s"}`:"",n?`${n} warning${n===1?"":"s"}`:""].filter(Boolean).join(" · ")}
          </span>
        </div>
        <ul>
          ${t.map(i=>o`
            <li class="llama-issue is-${i.severity||"info"}">
              <span class="llama-issue-msg">${i.message||i.category||"Issue"}${Number(i.count)>1?` ×${i.count}`:""}</span>
              ${i.line?o`<code>${i.line}</code>`:p}
            </li>
          `)}
        </ul>
      </div>
    `}renderDetail(){const e=w.get();if(e.detailRunId==null&&!e.detail&&!e.detailLoading&&!e.detailError)return p;const s=e.detail;return o`
      <div class="modal-backdrop" @mousedown=${a=>{a.target===a.currentTarget&&this.closeDetail()}}>
        <div class="modal" role="dialog" aria-modal="true" aria-label=${s?`Run #${s.id}`:"Run detail"}>
          <div class="modal-head">
            <div>
              <h2>${s?`Run #${s.id}`:e.detailLoading?"Loading run…":"Run detail"}</h2>
              ${s?o`<p class="modal-sub">${s.command_template||""}${s.workdir?` · ${s.workdir}`:""}</p>`:p}
            </div>
            <button class="btn" type="button" @click=${()=>this.closeDetail()} aria-label="Close">✕</button>
          </div>
          <div class="modal-body">
            ${e.detailLoading?o`<div class="spinner">Loading run details…</div>`:e.detailError?o`<div class="error">${e.detailError}</div>`:s?o`
                      <div class="detail-summary">
                        <div class="detail-stat"><span>Status</span><strong>${$t(s.status)}</strong></div>
                        <div class="detail-stat"><span>Started</span><strong>${ze(s.started_at)}</strong></div>
                        <div class="detail-stat"><span>Duration</span><strong>${ce(this.duration(s))}</strong></div>
                        <div class="detail-stat"><span>Engine</span><strong>${ws(s)}</strong></div>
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
                            `:p}
                      </div>
                      ${this.renderIssues(s)}
                      ${this.renderDetailItems(s)}
                    `:p}
          </div>
          ${s?o`
                <div class="modal-foot">
                  <button class="btn" type="button" @click=${()=>this.exportRun(s.id)}>Export log</button>
                  <button
                    class="btn"
                    type="button"
                    ?disabled=${!ke(s).length||this.isRunningActive()}
                    @click=${()=>this.retryFailed()}
                  >Retry failed${ke(s).length?` (${ke(s).length})`:""}</button>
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
              `:p}
        </div>
      </div>
    `}renderDetailItems(e){const t=e.items||[],s=t.filter(n=>!n.parent_id),a=new Map;for(const n of t)n.parent_id!=null&&(a.has(n.parent_id)||a.set(n.parent_id,[]),a.get(n.parent_id).push(n));return s.length?o`
      <div class="history-items">
        ${s.map(n=>{const i=a.get(n.id)||[];return i.length?o`
            <div class="history-group">
              <span class="pill is-${n.status}">${$t(n.status)}</span>
              <span class="hi-name">${n.filename}</span>
              <span class="history-group-count">${i.length} steps</span>
            </div>
            ${i.map(r=>this.renderItem(e,r,i.length))}
          `:this.renderItem(e,n,0)})}
      </div>
    `:o`<p class="spinner">This run has no recorded items.</p>`}render(){const e=w.get(),t=In(e.runs,e.status,e.filter);Zs(e.runs);const s=e.runs.reduce((h,c)=>h+Number(c.total_items||0),0),a=e.runs.reduce((h,c)=>h+Number(c.success_count||0),0),n=e.runs.filter(h=>h.finished_at).map(h=>us(h)).filter(h=>h!=null),i=s?Math.round(a/s*100):0,r=Lr(n),d=e.filter.trim();let l="Every run, with full output.";e.runs.length&&(e.status!=="all"||d?l=`${t.length} of ${e.runs.length} runs shown`:l=`${e.runs.length} run${e.runs.length===1?"":"s"} · ${s} handoff${s===1?"":"s"} · ${i}% success`+(r!=null?` · median ${ce(r)}`:""));const u=this.isRunningActive(),g=Ca(e);return o`
      <div class="page-head">
        <div>
          <p class="eyebrow">History</p>
          <h1>Runs</h1>
          <p class="page-sub">${l}</p>
        </div>
        <div class="head-actions">
          <div class="search">
            <span aria-hidden="true">🔍</span>
            <input
              placeholder="Search runs"
              aria-label="Search runs"
              .value=${e.filter}
              @input=${h=>J.setFilter(h.target.value)}
            >
          </div>
          <button class="btn" type="button" ?disabled=${e.loading} @click=${()=>J.loadHistory({})}>
            ${e.loading?"Refreshing…":"Refresh"}
          </button>
          <button
            class="btn btn-danger"
            type="button"
            title=${u?"Stop the current run before clearing history":"Delete every recorded run"}
            ?disabled=${u||!e.runs.length||e.clearing}
            @click=${()=>this.clearHistory()}
          >${e.clearing?"Clearing…":"Clear history"}</button>
        </div>
      </div>

      ${this.renderFilters(e)}
      ${e.error?o`<div class="error" style="margin-bottom:12px">${e.error}</div>`:p}
      ${e.lastError?o`<div class="error" style="margin-bottom:12px">${e.lastError}</div>`:p}

      <section class="card">
        ${e.loading&&!e.loaded?o`<div class="spinner">Loading history…</div>`:e.runs.length?t.length?o`
                  <div class="history-list">
                    ${t.slice(0,500).map(h=>this.renderRow(h))}
                  </div>
                  ${g?o`
                        <div class="load-more">
                          <button
                            class="btn"
                            type="button"
                            ?disabled=${e.loadingMore}
                            @click=${()=>J.loadMoreHistory()}
                          >${e.loadingMore?"Loading more…":`Load more (${e.runs.length} of up to 500)`}</button>
                        </div>
                      `:p}
                `:o`
                  <div class="empty">
                    <h3>No runs match${d?` “${d}”`:""}</h3>
                    <p>Try another search or status filter.</p>
                    <button
                      class="btn"
                      type="button"
                      @click=${()=>J.clearFilters()}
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
    `}};Me.styles=Z`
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
    .hi-action { padding:1px 6px; border-radius:999px; background:var(--accent-soft); color:var(--accent); font-size:10px; font-weight:650; }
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
  `;Je([ee({attribute:!1})],Me.prototype,"initialRunId",2);Je([f()],Me.prototype,"openItemIds",2);Je([f()],Me.prototype,"hideLlamaLogs",2);Je([f()],Me.prototype,"retryWhole",2);Je([f()],Me.prototype,"now",2);Me=Je([te("history-panel")],Me);var Ar=Object.defineProperty,Tr=Object.getOwnPropertyDescriptor,qa=(e,t,s,a)=>{for(var n=a>1?void 0:a?Tr(t,s):t,i=e.length-1,r;i>=0;i--)(r=e[i])&&(n=(a?r(t,s,n):r(n))||n);return a&&n&&Ar(t,s,n),n};let It=class extends V{constructor(){super(...arguments),this.run=null}render(){const e=this.run;if(!e)return o``;const t=e.total_items||e.item_count||0;return o`
      <div class="card">
        <span class="pill is-${e.status}">${e.status}</span>
        <span class="title">Run #${e.id} · ${t} file${t===1?"":"s"}</span>
        <span class="meta">${ze(e.started_at)} · ${ce(us(e))}</span>
      </div>
    `}};It.styles=Z`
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
  `;qa([ee({type:Object})],It.prototype,"run",2);It=qa([te("history-card")],It);var Or=Object.defineProperty,Nr=Object.getOwnPropertyDescriptor,Ht=(e,t,s,a)=>{for(var n=a>1?void 0:a?Nr(t,s):t,i=e.length-1,r;i>=0;i--)(r=e[i])&&(n=(a?r(t,s,n):r(n))||n);return a&&n&&Or(t,s,n),n};function K(e,t="info"){window.dispatchEvent(new CustomEvent("toast",{detail:{message:e,type:t},bubbles:!0,composed:!0}))}function _t(e){return String(e||"").split(/[\\/]/).pop()||String(e||"")}function zr(e){const t=Number(e||0);return t>0?` · ${M(t)}/s`:""}function Br(e){if(e==null||!Number.isFinite(Number(e)))return"";const t=Math.max(0,Math.round(Number(e)));return t<60?` · ETA ${t}s`:` · ETA ${Math.floor(t/60)}m ${t%60}s`}function Fr(e){return typeof e!="string"?"":/^https?:\/\//i.test(e)?e:""}let Qe=class extends V{constructor(){super(...arguments),this.view="local",this.vramMb=0,this.llamaCtx=8192}connectedCallback(){super.connectedCallback(),this.unsubscribe=y.subscribe(()=>this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribe?.(),this.searchTimer&&(window.clearTimeout(this.searchTimer),this.searchTimer=void 0)}async firstUpdated(){await Promise.all([D.loadModelsTab(),this.loadContext()])}async loadContext(){const[e,t]=await Promise.allSettled([m.getSettingsValues(),m.getState()]);if(e.status==="fulfilled"){const s=Number(e.value?.llama_ctx);this.llamaCtx=Number.isFinite(s)&&s>0?s:8192}if(t.status==="fulfilled"){const s=t.value?.gpu||{},a=Number(s.vram_mb??s.vramMb??0);this.vramMb=Number.isFinite(a)?a:0}}async refresh(){await Promise.all([D.loadModelsTab({force:!0}),this.loadContext()]);const e=y.get();e.sourcesError||e.localError||e.downloadsError?K(e.sourcesError||e.localError||e.downloadsError||"Models refresh failed.","error"):K("Models refreshed.","info")}goPlugins(){this.dispatchEvent(new CustomEvent("navigate-tab",{detail:{tab:"settings",section:"settings-plugins"},bubbles:!0,composed:!0}))}async selectModelPath(e){await D.selectModelPath(e)?(K(`Selected ${_t(e)}.`,"success"),await this.loadContext()):K(y.get().lastError||"Could not select the model.","error")}localSearch(e){D.setLocalSearch(e.target.value)}localSort(e){D.setLocalSort(e.target.value)}browseQueryInput(e){D.setQuery(e.target.value),this.searchTimer&&window.clearTimeout(this.searchTimer),this.searchTimer=window.setTimeout(()=>{this.searchTimer=void 0,D.searchModels({reset:!0})},350)}async browseSearchNow(){this.searchTimer&&(window.clearTimeout(this.searchTimer),this.searchTimer=void 0),await D.searchModels({reset:!0})}browseSort(e){D.setSort(e.target.value),this.browseSearchNow()}async changeSource(e){const t=e.target.value;await D.selectSource(t)}async openDetail(e){await D.openModelDetail(e)}async toggleSource(e,t,s){await D.setModelSourceEnabled(e,t)?K(`${s} ${t?"enabled":"disabled"}.`,"success"):K(y.get().pluginsError||"Could not update the model source.","error")}async startDownload(e,t){await D.startModelDownload(e,t)?K(`Downloading ${t}…`,"info"):K(y.get().downloadError||"Could not start the download.","error")}async useExisting(e){await D.loadLocalModels();const t=y.get(),s=t.localModels.find(i=>String(i.path).endsWith(e)),a=t.selectedModelPath&&t.selectedModelPath.endsWith(e)?t.selectedModelPath:t.download?.path&&t.download.path.endsWith(e)?t.download.path:"",n=s?.path||a;if(!n){K("That file is not in the local model list yet. Refresh and try again.","info");return}await this.selectModelPath(n)}manifestFor(e,t){return y.get().downloads.find(s=>!s.orphan&&s.repo===e&&(s.files||[]).includes(t)&&s.state!=="done")||null}async cancelDownload(){await D.cancelModelDownload()?K("Cancelling model download…","info"):K(y.get().downloadError||"Could not cancel the download.","error")}async resumeActiveDownload(){const e=y.get().download;if(!e.repo||!e.file)return;await D.startModelDownload(e.repo,e.file,e.source_id||void 0)?K(`Resuming ${e.file}…`,"info"):K(y.get().downloadError||"Could not resume the download.","error")}async resumeManifest(e){await D.resumeDownload(e)?K(`Resuming ${e.repo||"download"}…`,"info"):K(y.get().downloadError||"Could not resume the download.","error")}async deleteManifest(e){const t=e.manifest||e.path||"";if(!t)return;const s=e.orphan?_t(e.path):e.repo||"download record";if(!confirm(`Delete ${s} and its partial files? The model folder is not otherwise changed.`))return;await D.deleteDownload(t)?K("Saved download deleted.","success"):K(y.get().downloadsError||"Could not delete the download.","error")}renderSourceManager(){const e=y.get();return e.pluginsLoading&&!e.pluginsLoaded?o`<div class="source-manager"><span class="muted">Loading model sources…</span></div>`:e.pluginsError?o`
        <div class="source-manager">
          <span class="source-error">${e.pluginsError}</span>
          <button class="link-btn" type="button" @click=${()=>D.loadModelPlugins()}>Retry</button>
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
            ${!t.healthy&&t.error?o`<span class="source-error" title=${t.error}>unhealthy</span>`:p}
          </span>
        `)}
      </div>
    `:p}renderDownloadCard(e){const t=e.download;if(!(ta(t)||!!e.downloadError))return p;const a=X(t),n=String(t.state||""),i=Number(t.percent||0),r=n==="done"?"is-done":n==="error"?"is-error":n==="cancelled"?"is-cancelled":"",d=!!(t.path&&e.selectedModelPath===t.path);return o`
      <div class="download-card" role="status" aria-live="polite">
        <div class="download-head">
          <strong>${t.repo?`${t.repo}${t.file?` · ${t.file}`:""}`:"Model download"}</strong>
          ${n?o`<span class="badge ${n==="done"?"is-ok":n==="error"?"is-bad":n==="cancelled"?"is-warn":"is-steps"}">${n}</span>`:p}
        </div>
        <div class="download-line">
          ${t.message||"Preparing download…"}
          ${t.percent!=null?` · ${t.percent}%`:""}
          ${t.bytes&&t.total?` · ${M(t.bytes)} / ${M(t.total)}`:""}
          ${zr(t.speed)}${Br(t.eta)}
        </div>
        <div class="progress-track">
          <div class="progress-fill ${r}" style=${`width:${Math.max(0,Math.min(100,i))}%`}></div>
        </div>
        ${e.downloadError?o`<div class="error-box"><span>${e.downloadError}</span></div>`:p}
        <div class="download-actions">
          ${a?o`<button class="btn btn-small" type="button" @click=${this.cancelDownload}>Cancel</button>`:p}
          ${!a&&(n==="cancelled"||n==="error")&&t.repo&&t.file?o`<button class="btn btn-small btn-primary" type="button" @click=${this.resumeActiveDownload}>Resume</button>`:p}
          ${n==="done"&&t.path?o`<button class="btn btn-small ${d?"":"btn-primary"}" type="button" ?disabled=${d} @click=${()=>this.selectModelPath(t.path)}>${d?"Selected":"Use model"}</button>`:p}
        </div>
      </div>
    `}renderLocalView(e){const t=Vn(e),s=e.localModels.reduce((n,i)=>n+Number(i.size||0),0);let a;return e.localLoading&&!e.localLoaded?a="Scanning for GGUF files…":e.localError&&!e.localModels.length?a="Could not scan for local GGUF files.":e.localModels.length?a=`${e.localModels.length} GGUF file${e.localModels.length===1?"":"s"} · ${M(s)} total`:a="No GGUF files found in your models folders.",o`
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
        ${e.localDirs.length?o`<div class="status-line">Folders: ${e.localDirs.join(" · ")}</div>`:p}
        ${e.localError?o`
              <div class="error-box">
                <span>${e.localError}</span>
                <button class="btn btn-small" type="button" @click=${()=>D.loadLocalModels()}>Retry</button>
              </div>
            `:p}
        ${e.localLoading&&!e.localLoaded?o`<div class="spinner">Scanning for GGUF files…</div>`:e.localModels.length?t.length?o`
                  <div class="local-list">
                    ${t.map(n=>o`
                      <model-card
                        .model=${n}
                        .selected=${!!(e.selectedModelPath&&e.selectedModelPath===n.path)}
                        @model-use=${i=>this.selectModelPath(i.detail.path)}
                      ></model-card>
                    `)}
                  </div>
                `:o`
                  <div class="empty">
                    <h3>No local models match “${e.localSearch}”</h3>
                    <button class="btn btn-small" type="button" @click=${()=>D.setLocalSearch("")}>Clear search</button>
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
          <button class="link-btn" type="button" @click=${()=>D.closeModelDetail()}>← Back to results</button>
          <div class="spinner" style="text-align:left;padding-left:0">Loading model files…</div>
        </div>
      `;if(e.detailError)return o`
        <div class="detail-head">
          <button class="link-btn" type="button" @click=${()=>D.closeModelDetail()}>← Back to results</button>
        </div>
        <div class="error-box">
          <span>${e.detailError}</span>
          <button class="btn btn-small" type="button" @click=${()=>this.openDetail(e.detailRepo)}>Retry</button>
        </div>
      `;const s=e.detail;if(!s)return p;const a=Gn(s.files||[]),n=Fr(s.url),i=X(e.download);return o`
      <div class="detail-head">
        <button class="link-btn" type="button" @click=${()=>D.closeModelDetail()}>← Back to results</button>
        <h3>${s.id}</h3>
        <div class="detail-meta">
          ${s.license||"License unknown"} · ${s.pipeline_tag||"GGUF model"} ·
          ${Number(s.downloads||0).toLocaleString()} downloads
          ${s.gated?o`<span class="badge is-warn" style="margin-left:6px">Gated</span>`:p}
        </div>
        ${n?o`<a class="link-btn" href=${n} target="_blank" rel="noreferrer">Open on ${t?.name||"source"} ↗</a>`:p}
      </div>
      <div class="file-list">
        ${a.length?a.map(r=>{const d=Qn(e.selectedModelPath,r.name),l=e.localModels.find(S=>String(S.path).endsWith(r.name)),u=this.manifestFor(s.id,r.name),g=i&&e.download.repo===s.id&&e.download.file===r.name,h=Jn(r.groupSize,this.vramMb,this.llamaCtx),c=r.is_mmproj||e.downloadLoading||i&&!d,b=d?"Use existing":r.is_mmproj?"Projector":g?"Downloading…":u?"Resume":"Download";return o`
                <div class="file-row ${r.name===s.recommended?"is-recommended":""}">
                  <div class="file-main">
                    <strong>
                      ${r.name}${r.name===s.recommended?o`<span class="rec">Recommended</span>`:""}
                    </strong>
                    <span>
                      ${Kn(r)}
                      ${r.groupFiles.length>1?` · ${r.groupFiles.length} shards · ${M(r.groupSize)}`:""}
                    </span>
                  </div>
                  <span class="fit ${h.className}">${h.text}</span>
                  <button
                    class="btn btn-small ${d?"":"btn-primary"}"
                    type="button"
                    ?disabled=${c}
                    @click=${()=>{d?l?this.selectModelPath(l.path):this.useExisting(r.name):u?this.resumeManifest(u):this.startDownload(s.id,r.name)}}
                  >${b}</button>
                </div>
              `}):o`<div class="empty"><h3>No downloadable files</h3><p>This repository did not list any GGUF files.</p></div>`}
      </div>
    `}renderBrowseView(e){if(e.sourcesLoading&&!e.sourcesLoaded)return o`<section class="card"><div class="spinner">Loading model sources…</div></section>`;if(e.sourcesError)return o`
        <section class="card">
          <div class="error-box">
            <span>${e.sourcesError}</span>
            <button class="btn btn-small" type="button" @click=${()=>D.loadModelSources()}>Retry</button>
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
      `;const t=ea(e),s=bt(e),a=Array.from(new Set(["Q4_K_M","Q5_K_M","Q6_K","Q8_0",...e.results.map(i=>hs(i)).filter(Boolean)]));let n="";return e.searchLoading?n=`Searching ${t?.name||"model source"}…`:e.browserLoaded&&(n=`${bt(e).length} model${bt(e).length===1?"":"s"} found`+(bt(e).length!==e.results.length?` of ${e.results.length} shown`:"")),o`
      <section class="card">
        <div class="card-head">
          <div>
            <h2>Browse models</h2>
            <p>Search an enabled model source and download GGUF files.</p>
          </div>
          <div class="head-actions">
            <select aria-label="Model source" .value=${e.sourceId} @change=${this.changeSource}>
              ${e.sources.map(i=>o`<option value=${i.id}>${i.name}</option>`)}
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
              @keydown=${i=>{i.key==="Enter"&&(i.preventDefault(),this.browseSearchNow())}}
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
            @change=${i=>D.setQuantizationFilter(i.target.value)}
          >
            <option value="">All quantizations</option>
            ${a.map(i=>o`<option value=${i}>${i}</option>`)}
          </select>
          <select
            aria-label="Fits GPU filter"
            .value=${e.fitsGpuFilter}
            @change=${i=>D.setFitsGpuFilter(i.target.value)}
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
        ${e.detailRepo?this.renderModelDetail(e):e.searchLoading&&!e.results.length?o`<div class="spinner">Searching ${t?.name||"model source"}…</div>`:e.searchError?p:e.results.length?s.length?o`
                      <div class="result-list">
                        ${s.map(i=>{const r=hs(i);return o`
                            <div
                              class="model-result"
                              role="button"
                              tabindex="0"
                              @click=${()=>this.openDetail(i.id)}
                              @keydown=${d=>{(d.key==="Enter"||d.key===" ")&&(d.preventDefault(),this.openDetail(i.id))}}
                            >
                              <div class="model-result-main">
                                <strong title=${i.id}>${i.id}</strong>
                                <span>
                                  ${i.pipeline_tag||"GGUF"} · ${Number(i.downloads||0).toLocaleString()} downloads ·
                                  ${Number(i.likes||0).toLocaleString()} likes
                                </span>
                              </div>
                              ${r?o`<span class="badge">${r}</span>`:p}
                              ${i.gated?o`<span class="badge is-warn">Gated</span>`:p}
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
                                @click=${()=>D.loadMoreModels()}
                              >${e.searchLoading?"Loading more…":"Load more"}</button>
                            </div>
                          `:p}
                    `:o`
                      <div class="empty">
                        <h3>No models match the current filters</h3>
                        <button class="btn btn-small" type="button" @click=${()=>{D.setQuery(""),D.setQuantizationFilter(""),D.setFitsGpuFilter(""),this.browseSearchNow()}}>Clear filters</button>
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
            <button class="btn btn-small" type="button" @click=${()=>D.loadDownloads()}>Retry</button>
          </div>
        </section>
      `;const t=e.downloads,s=X(e.download);return!(ta(e.download)||!!e.downloadError)&&!t.length?o`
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
          <button class="btn btn-small" type="button" @click=${()=>D.loadDownloads()}>Refresh</button>
        </div>
        ${t.length?o`
              <div class="manifest-list">
                ${t.map(n=>{const i=!!n.orphan,r=i?"orphan partial":String(n.state||"unknown"),d=i?_t(n.path):n.repo||"Download",l=Array.isArray(n.files)?n.files:[],u=n.primary?_t(n.primary):"",g=i?M(Number(n.bytes||0)):n.total?M(Number(n.total)):"",h=!i&&r!=="done"&&!!n.repo&&(l.length>0||!!u)&&!s&&!e.downloadLoading,c=r==="done"&&!!n.primary&&e.selectedModelPath===n.primary;return o`
                    <div class="manifest-row">
                      <div class="manifest-main">
                        <strong>
                          ${d}
                          <span class="badge ${r==="done"?"is-ok":r==="error"?"is-bad":r==="cancelled"||i?"is-warn":"is-steps"}" style="margin-left:6px">${r}</span>
                        </strong>
                        <span>
                          ${!i&&u?`${u} · `:""}${g}
                          ${n.updated_at?` · ${Te(n.updated_at)}`:""}
                          ${n.error?` · ${n.error}`:""}
                        </span>
                        ${!i&&l.length>1?o`<span>${l.length} files: ${l.join(", ")}</span>`:p}
                      </div>
                      <div class="manifest-actions">
                        ${h?o`<button class="btn btn-small btn-primary" type="button" @click=${()=>this.resumeManifest(n)}>Resume</button>`:p}
                        ${r==="done"&&n.primary?o`<button class="btn btn-small ${c?"":"btn-primary"}" type="button" ?disabled=${c} @click=${()=>this.selectModelPath(n.primary)}>${c?"Selected":"Use"}</button>`:p}
                        <button
                          class="btn btn-small btn-danger"
                          type="button"
                          @click=${()=>this.deleteManifest(n)}
                        >${i?"Delete":"Delete record"}</button>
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
    `}render(){const e=y.get(),t=e.localModels.length,s=e.downloads.length+(X(e.download)?1:0);return o`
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
    `}};Qe.styles=Z`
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
  `;Ht([f()],Qe.prototype,"view",2);Ht([f()],Qe.prototype,"vramMb",2);Ht([f()],Qe.prototype,"llamaCtx",2);Qe=Ht([te("models-panel")],Qe);var Ur=Object.defineProperty,jr=Object.getOwnPropertyDescriptor,Os=(e,t,s,a)=>{for(var n=a>1?void 0:a?jr(t,s):t,i=e.length-1,r;i>=0;i--)(r=e[i])&&(n=(a?r(t,s,n):r(n))||n);return a&&n&&Ur(t,s,n),n};function qr(e){const t=String(e||"").match(/(IQ\d+_[A-Z0-9]+|Q\d+_K_[SML]|Q\d+_K|Q\d+_\d|Q\d+_[A-Z0-9]+)/i);return t?t[0].toUpperCase():"GGUF"}function ma(e,t="info"){window.dispatchEvent(new CustomEvent("toast",{detail:{message:e,type:t},bubbles:!0,composed:!0}))}let pt=class extends V{constructor(){super(...arguments),this.selected=!1}use(){this.dispatchEvent(new CustomEvent("model-use",{detail:{path:this.model.path},bubbles:!0,composed:!0}))}async copyPath(){try{await navigator.clipboard.writeText(this.model.path),ma("Model path copied.","success")}catch{ma("Could not copy the model path.","error")}}render(){const e=this.model,t=qr(e.name);return o`
      <div class="row ${this.selected?"is-selected":""}">
        <div class="main">
          <div class="name">
            <strong title=${e.name}>${e.name}</strong>
            ${this.selected?o`<span class="badge">Selected</span>`:""}
          </div>
          <span class="meta" title=${e.path}>
            ${t} · ${M(e.size)}${e.directory?` · ${e.directory}`:""}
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
    `}};pt.styles=Z`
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
  `;Os([ee({type:Object})],pt.prototype,"model",2);Os([ee({type:Boolean})],pt.prototype,"selected",2);pt=Os([te("model-card")],pt);/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const be=e=>e??p;var Hr=Object.defineProperty,Wr=Object.getOwnPropertyDescriptor,k=(e,t,s,a)=>{for(var n=a>1?void 0:a?Wr(t,s):t,i=e.length-1,r;i>=0;i--)(r=e[i])&&(n=(a?r(t,s,n):r(n))||n);return a&&n&&Hr(t,s,n),n};const Vr={eye:'<path d="M2.5 12S6 5.6 12 5.6 21.5 12 21.5 12 18 18.4 12 18.4 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',spark:'<path d="M12 3.5l1.6 4.9 4.9 1.6-4.9 1.6L12 16.5l-1.6-4.9L5.5 10l4.9-1.6z"/><path d="M18.5 16.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',terminal:'<path d="m4 17 6-6-6-6"/><path d="M12 19h8"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="2.5"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/>',server:'<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.1M7 16.5h.1"/>',alert:'<path d="M12 3.5 2.8 20h18.4z"/><path d="M12 9v5M12 17.2v.1"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 10.5v6M12 7.4v.1"/>',download:'<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5"/><path d="M4.5 19.5h15"/>',file:'<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5"/>',monitor:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',refresh:'<path d="M20 11.5a8 8 0 1 1-2.4-5.7"/><path d="M20 4v5.2h-5.2"/>',folder:'<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h4l2 2.2h9A1.5 1.5 0 0 1 21 8.7v9.8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',chevronDown:'<path d="m6 9 6 6 6-6"/>',chevronUp:'<path d="m6 15 6-6 6 6"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>'};function N(e){return Le('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(Vr[e]||"")+"</svg>")}function x(e,t="info"){window.dispatchEvent(new CustomEvent("toast",{detail:{message:e,type:t},bubbles:!0,composed:!0}))}function rs(e,t){try{const s=localStorage.getItem(e);return s===null?t:s}catch{return t}}function os(e,t){try{localStorage.setItem(e,t)}catch{}}function Y(e){if(e==null||!Number.isFinite(Number(e)))return"—";const t=Math.max(0,Number(e));return t<1e3?`${Math.round(t)} ms`:ce(t)}function kt(e){const t=Number(e);if(!Number.isFinite(t)||t<=0)return"—";try{return ze(new Date(t*1e3).toISOString())}catch{return"—"}}const Gr=["cloning","backing-up","clearing","restoring","cancelling"],Kr=[{kind:"provider",root:"pluginProviders",heading:"Providers",description:"Choose how handoffs reach a model. Built-in providers are locked on.",label:"providers",singular:"provider",icon:"server",empty:"No providers installed."},{kind:"model_source",root:"pluginModelSources",heading:"Model sources",description:"Where the Models tab browses and downloads GGUF files from.",label:"model sources",singular:"model source",icon:"download",empty:"No model sources installed."},{kind:"importer",root:"pluginImporters",heading:"Importers",description:"Turn documents into individual queue items. File writes and queue order stay core-owned.",label:"importers",singular:"importer",icon:"file",empty:"No importers installed."},{kind:"workflow",root:"pluginWorkflows",heading:"Workflows",description:"Hooks that run before or after each handoff. Queue order stays core-owned.",label:"workflows",singular:"workflow",icon:"refresh",empty:"No workflows installed."},{kind:"service",root:"pluginServices",heading:"Services",description:"Background workers that keep running beside the app, such as the watchdog. Their options only appear while enabled.",label:"services",singular:"service",icon:"monitor",empty:"No services installed."}];let $=class extends V{constructor(){super(...arguments),this.schema=[],this.loaded=!1,this.loadError="",this.values={},this.meta={},this.savedValues={},this.detected=[],this.llama={},this.sandbox=null,this.gpu=null,this.pluginList=[],this.pluginErrors=[],this.system=null,this.modelProfiles=null,this.selectedProfile="",this.opencodeModels=[],this.opencodeAuth=[],this.opencodeTotal=0,this.opencodeError="",this.opencodeLoading=!0,this.apiModels=[],this.ggufModels=[],this.installOptions=null,this.installer={},this.llamaVariant="",this.llamaInstallOptionsError="",this.workspaceImport={},this.workspaceRepoUrl="",this.workspaceRepoBranch="",this.backups=null,this.backupsError="",this.backupsOpen=rs("hr-backups-open","0")==="1",this.collapsedBackupRuns={},this.backupChecks={},this.engineCollapsed=rs("hr-engine-open","1")!=="1",this.pluginsCollapsed=rs("hr-plugins-open","1")!=="1",this.openPluginPanels={},this.pluginDrafts={},this.pluginProbeLines={},this.pending={},this.modal=null,this.activeSection="settings-engine",this.initialSection="settings-engine",this.runnerId="default",this.runnerOptions=[],this.runnerIsDefault=!0,this.diagnostics=null,this.diagnosticsLoading=!1,this.diagnosticsError="",this.pollInFlight=!1,this.seenInstallBinary="",this.seenInstallError="",this.installerInitialized=!1,this.prevWorkspaceState="",this._confirmRestoreBackup=async()=>{const e=this.modal;if(!(!e||e.kind!=="backup-restore"||e.pending||!e.confirmChecked)){this.modal={...e,pending:!0};try{const t=await m.restoreBackup(e.run,e.snapshotName);this.backups=t.backups,this.backupChecks={},this.collapsedBackupRuns={},this.modal&&this.modal.kind==="backup-restore"&&(this.modal=null),x(`Restored ${e.snapshotName}.`,"success")}catch(t){this.modal&&this.modal.kind==="backup-restore"&&(this.modal={...e,pending:!1}),x(t?.message||"Could not restore backup.","error")}}},this._onProfileChange=e=>{const t=e.target.value;this.selectedProfile=t;const s=this.modelProfiles?.profiles?.[t];s&&this._applyModelProfile(s)},this._reloadProfiles=async()=>{await this._loadModelProfiles()},this._openProfileSaveModal=()=>{this._openModal({kind:"profile-name",nameValue:"",pending:!1})},this._confirmProfileName=async()=>{const e=this.modal;if(!e||e.kind!=="profile-name"||e.pending)return;const t=e.nameValue||"";if(!t){this._closeModal();return}this.modal={...e,pending:!0};try{const s=await m.saveModelProfile(t,this._profilePayload());this._applyModelProfiles(s),this.modal&&this.modal.kind==="profile-name"&&(this.modal=null),x("Profile saved successfully.","success")}catch(s){this.modal&&this.modal.kind==="profile-name"&&(this.modal={...e,pending:!1}),x("Failed to save profile: "+(s?.message||"Unknown error"),"error")}},this._updateProfile=async()=>{if(!this.selectedProfile){x("Please select a profile to update.","info");return}this._setBusy("profileUpdate",!0);try{const e=await m.saveModelProfile(this.selectedProfile,this._profilePayload());this._applyModelProfiles(e),x("Profile updated successfully.","success")}catch(e){x("Failed to update profile: "+(e?.message||"Unknown error"),"error")}finally{this._setBusy("profileUpdate",!1)}},this._deleteProfile=()=>{if(!this.selectedProfile){x("Please select a profile to delete.","info");return}const e=this.selectedProfile;this._openConfirm({title:"Delete model profile?",text:`Are you sure you want to delete the profile "${e}"?`,confirm:"Delete profile",danger:!0,onConfirm:async()=>{try{const t=await m.deleteModelProfile(e);this._applyModelProfiles(t),x("Profile deleted successfully.","success")}catch(t){throw new Error("Failed to delete profile: "+(t?.message||"Unknown error"))}}})},this._discardSettings=()=>{this._discardSilent(),x("Changes discarded.","info")},this._onFormEvent=e=>{const t=e.target;if(!t)return;const s=t.name;if(!s||s==="opencode_auto")return;let a;t instanceof HTMLInputElement&&t.type==="checkbox"?a=t.checked?"1":"0":a=t.value,this._setValue(s,a)},this._onSubmit=e=>{e.preventDefault(),this._saveSettings()},this._onAutoApproveChange=e=>{const t=e.target;if(!t.checked){this._setValue("opencode_auto","0");return}t.checked=!1,this._openConfirm({title:"Enable auto-approve?",text:"With --auto, the agent can modify files and run tools without asking for confirmation. Only enable this for handoffs you trust.",confirm:"Enable auto-approve",danger:!0,onConfirm:()=>{this._setValue("opencode_auto","1")}})},this._dirtyDialogDiscard=e=>{this._discardSilent(),e.kind==="dirty-leave"?this._finishDirtyLeave(!0):(this.modal=null,this._runDirtyActionAfter(e))},this._dirtyDialogSave=async e=>{if(e.pending)return;const t=e.kind,s={...e,pending:!0};this.modal=s;const a=await this._saveSettings({silent:!0}),n=this.modal;if(!a){n&&n.kind===t&&(this.modal={...s,pending:!1});return}t==="dirty-leave"?n&&n.kind==="dirty-leave"&&this._finishDirtyLeave(!0):n&&n.kind==="dirty-action"&&(this.modal=null,this._runDirtyActionAfter(n))},this._closeModal=()=>{const e=this.modal;if(e&&e.kind==="dirty-leave"){this._finishDirtyLeave(!1);return}this.modal=null},this._confirmModalAction=async()=>{const e=this.modal;if(!e||e.kind!=="confirm"||e.pending)return;const t={...e,pending:!0};this.modal=t;try{await e.onConfirm(),this.modal===t&&(this.modal=null)}catch(s){this.modal===t&&(this.modal={...t,pending:!1}),x(s?.message||"Action failed.","error")}},this._onWindowKey=e=>{if(this.modal){if(e.key==="Escape"){e.preventDefault(),this._closeModal();return}if(e.key==="Tab"){const t=this.renderRoot,s=t.querySelector(".modal");if(!s)return;const a=Array.from(s.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(d=>d.offsetParent!==null);if(!a.length){e.preventDefault();return}const n=a[0],i=a[a.length-1],r=t.activeElement;e.shiftKey&&r===n?(e.preventDefault(),i.focus()):!e.shiftKey&&r===i&&(e.preventDefault(),n.focus())}return}(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="s"&&(e.preventDefault(),this._saveSettings())},this._onBeforeUnload=e=>{this._isDirty()&&(e.preventDefault(),e.returnValue="")}}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._onWindowKey),window.addEventListener("beforeunload",this._onBeforeUnload)}disconnectedCallback(){if(super.disconnectedCallback(),window.removeEventListener("keydown",this._onWindowKey),window.removeEventListener("beforeunload",this._onBeforeUnload),this.pollTimer&&(window.clearInterval(this.pollTimer),this.pollTimer=void 0),this.dirtyLeaveResolver){const e=this.dirtyLeaveResolver;this.dirtyLeaveResolver=void 0,e(!1)}}updated(e){e.has("initialSection")&&this.initialSection&&this.activeSection!==this.initialSection&&(this.activeSection=this.initialSection,this.activeSection==="settings-diagnostics"&&this._loadDiagnostics())}async firstUpdated(){this.initialSection&&(this.activeSection=this.initialSection),await ve(),this.runnerOptions=R.get().runners,this.runnerId=R.get().activeRunnerId||"default";const e=this.runnerOptions.find(t=>t.id===this.runnerId);this.runnerIsDefault=!e||e.is_default,await this._loadAll(),this.activeSection==="settings-diagnostics"&&this._loadDiagnostics()}async _onRunnerChange(e){const t=e.target,s=t.value||"default";if(s===this.runnerId)return;if(this._isDirty()&&!window.confirm("Discard unsaved settings changes and switch runner configuration?")){t.value=this.runnerId;return}ja(s),this.runnerId=s;const a=this.runnerOptions.find(n=>n.id===s);this.runnerIsDefault=!a||a.is_default,await this._loadAll()}_busy(e){return!!this.pending[e]}_setBusy(e,t){!!this.pending[e]!==t&&(this.pending={...this.pending,[e]:t})}_val(e){return this.values[e]??""}_checked(e){return this._val(e)==="1"}_formSchema(){return this.schema.filter(e=>e.key!=="llama_variant"&&e.key!=="llama_tag")}_booleanKeys(){return new Set(this.schema.filter(e=>e.type==="boolean").map(e=>e.key))}_buildValues(e){const t={},s=this._booleanKeys(),a=e||{};for(const n of this._formSchema()){const i=a[n.key];s.has(n.key)?t[n.key]=i?"1":"0":t[n.key]=i==null?"":String(i)}return t.engine=String(a.engine||t.engine||"opencode"),t.api_key="",t}_buildPayload(){const e={},t=this._booleanKeys();for(const s of this._formSchema()){const a=s.key,n=this._val(a);t.has(a)?e[a]=n==="1":s.type==="integer"||s.type==="float"||s.type==="number"?e[a]=n===""?0:Number(n):e[a]=n}return e.engine=this._val("engine")||"opencode",e}_isDirty(){const e=this.savedValues||{},t=this.values||{},s=new Set([...Object.keys(e),...Object.keys(t)]);for(const a of s)if((e[a]??"")!==(t[a]??""))return!0;return!1}_notifyPerfEnabled(){this.dispatchEvent(new CustomEvent("perf-enabled-changed",{detail:!!this.meta?.perf_enabled,bubbles:!0,composed:!0}))}_setValue(e,t){this.values[e]!==t&&(this.values={...this.values,[e]:t})}_pluginById(e){return(this.pluginList||[]).find(t=>t.id===e)}_hintDot(e){const t=this.schema.find(a=>a.key===e),s=t?.hint;return s?o`<button
      type="button"
      class="info-dot"
      data-hint=${s}
      aria-label=${"About "+(t?.label||e)}
      title=${s}
    >i</button>`:p}_renderField(e,t,s={}){const a=!!s.hidden||!!s.planOnly&&!this._checked("plan_then_code"),n=o`<span>${t}${s.optional?o` <em>${s.optional}</em>`:p}${this._hintDot(e)}</span>`;let i;return s.textarea?i=o`<textarea
        name=${e}
        rows=${s.rows??3}
        .value=${s.valueOverride??this._val(e)}
        spellcheck=${be(s.spellcheck===void 0?void 0:s.spellcheck?"true":"false")}
        ?disabled=${!!s.disabled}
      ></textarea>`:i=o`<input
        name=${e}
        type=${s.type??"text"}
        .value=${s.valueOverride??this._val(e)}
        placeholder=${be(s.placeholder)}
        list=${be(s.list)}
        min=${be(s.min)}
        max=${be(s.max)}
        step=${be(s.step)}
        autocomplete=${be(s.autocomplete)}
        spellcheck=${be(s.spellcheck===void 0?void 0:s.spellcheck?"true":"false")}
        ?disabled=${!!s.disabled}
      >`,o`
      <label class="field" ?hidden=${a}>
        ${n}
        ${i}
        ${s.fieldHint?o`<small class="field-hint">${s.fieldHint}</small>`:p}
      </label>
    `}_renderSelect(e,t,s,a={}){const n=!!a.hidden||!!a.planOnly&&!this._checked("plan_then_code");return o`
      <label class="field" ?hidden=${n}>
        <span>${t}${a.optional?o` <em>${a.optional}</em>`:p}${this._hintDot(e)}</span>
        <select name=${e} ?disabled=${!!a.disabled}>
          ${s.map(i=>o`<option value=${i.value} .selected=${this._val(e)===i.value}>${i.label}</option>`)}
        </select>
        ${a.fieldHint?o`<small class="field-hint">${a.fieldHint}</small>`:p}
      </label>
    `}_renderSwitch(e,t,s,a={}){const n=!!a.hidden||!!a.planOnly&&!this._checked("plan_then_code"),i="switch-row"+(a.compact?" compact":"")+(a.track?" switch-row-compact":""),r=typeof t=="string"?t:e;return o`
      <div class=${i} ?hidden=${n}>
        <div>
          <strong>${t}${this._hintDot(e)}</strong>
          <p class="muted">${s}</p>
        </div>
        <label class="switch">
          <input
            type="checkbox"
            name=${e}
            .checked=${this._checked(e)}
            aria-label=${r}
            @change=${a.autoConfirm?this._onAutoApproveChange:void 0}
          >
          <span></span>
        </label>
      </div>
    `}async _loadAll(){this.loadError="";const e=await Promise.allSettled([m.getSettings(this.runnerId),m.getPlugins(),m.getSystem(),m.getModelProfiles()]),[t,s,a,n]=e;if(t.status==="fulfilled"){const i=t.value;this.schema=i.schema||[],this.meta=i.settings||{},i.runner&&(this.runnerIsDefault=!!i.runner.is_default),this.detected=i.detected||[],this.llama=i.llama||{},this.sandbox=i.sandbox||this.sandbox;const r=this._buildValues(this.meta);this.values=r,this.savedValues={...r},this._notifyPerfEnabled()}else this.loadError=t.reason?.message||"Could not load settings.";if(s.status==="fulfilled"&&(this.pluginList=s.value.plugins||[],this.pluginErrors=s.value.errors||[]),a.status==="fulfilled"&&this._applySystem(a.value),n.status==="fulfilled"&&this._applyModelProfiles(n.value),this.loaded=!0,this.loadError){x(this.loadError,"error");return}await Promise.allSettled([this._loadInstallerStatus(!0),this._loadWorkspaceImport(),this._loadBackups()]),this._startPolling(),await this.updateComplete,this._val("engine")==="opencode"&&this._loadOpenCodeModels(!1),this._loadGgufModels(!1),this._loadLlamaInstallOptions(!1)}_applySystem(e){this.system=e,e?.sandbox&&(this.sandbox=e.sandbox),e?.gpu&&(this.gpu=e.gpu)}async _loadSystem(){try{const e=await m.getSystem();return this._applySystem(e),this._loadBackups(),!0}catch{return!1}}_applyModelProfiles(e){this.modelProfiles=e;const t=e.profiles||{},s=this.selectedProfile;s&&t[s]||(e.active&&t[e.active]?this.selectedProfile=e.active:this.selectedProfile="")}async _loadModelProfiles(){try{const e=await m.getModelProfiles();this._applyModelProfiles(e)}catch{}}_startPolling(){this.pollTimer||(this.pollTimer=window.setInterval(()=>this._poll(),1500))}async _poll(){if(!this.pollInFlight){this.pollInFlight=!0;try{const e=await Promise.allSettled([m.getLlamaStatus(),m.getLlamaInstallStatus(),m.getWorkspaceImport()]),[t,s,a]=e;if(t.status==="fulfilled"){const n=t.value||{};JSON.stringify(n)!==JSON.stringify(this.llama)&&(this.llama=n)}s.status==="fulfilled"&&this._handleInstallerPoll(s.value),a.status==="fulfilled"&&this._handleWorkspaceStatus(a.value)}finally{this.pollInFlight=!1}}}async _loadOpenCodeModels(e=!1){this.opencodeModels.length||(this.opencodeLoading=!0);try{const t=await m.getOpenCodeModels(e);if(t?.error)throw new Error(t.error);return this.opencodeModels=t.models||[],this.opencodeAuth=t.auth||[],this.opencodeTotal=Number(t.total)||0,this.opencodeError="",this.opencodeLoading=!1,!0}catch(t){return this.opencodeModels=[],this.opencodeAuth=[],this.opencodeTotal=0,this.opencodeError=t?.message||"Could not load OpenCode models.",this.opencodeLoading=!1,!1}}async _refreshOpenCode(){this._setBusy("opencodeRefresh",!0);const e=await this._loadOpenCodeModels(!0);this._setBusy("opencodeRefresh",!1),e?x("Models refreshed.","success"):x("Could not refresh OpenCode models.","error")}async _loadGgufModels(e=!1){try{const t=await m.getGgufModels();return this.ggufModels=t.models||[],!0}catch(t){return e&&x(t?.message||"Could not scan for models.","error"),!1}}async _refreshGguf(){this._setBusy("ggufRefresh",!0);const e=await this._loadGgufModels(!0);if(this._setBusy("ggufRefresh",!1),e){const t=this.ggufModels.length;x(`${t} model file${t===1?"":"s"} found.`,"success")}else x("Could not scan for models.","error")}async _loadApiModels(){const e=this._val("api_base_url").trim(),t=this._val("api_key");if(!e){x("Set the Local API base URL first.","info");return}this._setBusy("apiRefresh",!0);try{const s=await m.getLocalApiModels(e,t);this.apiModels=s.models||[],this.apiModels.length&&!this._val("api_model").trim()&&this._setValue("api_model",this.apiModels[0].id);const a=this.apiModels.length;x(`${a} model${a===1?"":"s"} loaded.`,"success")}catch(s){this.apiModels=[],x(s?.message||"Could not load Local API models.","error")}finally{this._setBusy("apiRefresh",!1)}}_variantLabel(e){const s=(this.installOptions?.variants||[]).find(n=>n.id===e);return s?s.label:{cpu:"CPU",vulkan:"Vulkan",rocm:"ROCm",metal:"Metal",cuda12:"CUDA 12.x",cuda13:"CUDA 13.x","cuda12-bundled":"CUDA 12.x + runtime","cuda13-bundled":"CUDA 13.x + runtime"}[e]||e||""}_platformText(){const e=this.installOptions?.gpu||this.gpu||this.system?.gpu||{},t=[];return e.platform&&t.push(`${e.platform.os||""} ${e.platform.arch||""}`.trim()),e.name&&t.push(String(e.name).split(`
`)[0]),e.vram_mb&&t.push(`${Math.round(Number(e.vram_mb)/1024)} GB VRAM`),e.vulkan&&t.push("Vulkan"),e.rocm&&t.push("ROCm"),t.filter(Boolean).join(" · ")}_formatSpeed(e){const t=Number(e)||0;return t?" · "+M(t)+"/s":""}async _loadLlamaInstallOptions(e=!1){try{const t=await m.getLlamaInstallOptions(e);this.installOptions=t,this.llamaInstallOptionsError="",t?.gpu&&(this.gpu=t.gpu)}catch(t){this.llamaInstallOptionsError=t?.message||"Could not load llama.cpp install options."}}async _loadInstallerStatus(e=!1){try{const s=await m.getLlamaInstallStatus()||{};if(e){this.installer=s,this.installerInitialized=!0;return}this._handleInstallerPoll(s)}catch{e&&(this.installerInitialized=!0)}}_handleInstallerPoll(e){const t=e||{},s=this.installer?.state||"";if(JSON.stringify(t)!==JSON.stringify(this.installer)&&(this.installer=t),!this.installerInitialized){this.installerInitialized=!0;return}t.state==="done"&&s!=="done"&&this._applyInstalledBinary(t),t.state==="error"&&s!=="error"&&t.message&&this.seenInstallError!==t.message&&(this.seenInstallError=t.message,x(t.message,"error"))}_applyInstalledBinary(e){if(!e||e.state!=="done"||!e.binary||this.seenInstallBinary===e.binary)return;this.seenInstallBinary=e.binary;const t=e.variant==="cpu"?"0":"99";this.values={...this.values,llama_binary:e.binary,llama_gpu_layers:t},this.savedValues={...this.savedValues,llama_binary:e.binary,llama_gpu_layers:t},this.meta={...this.meta,llama_binary:e.binary,llama_gpu_layers:t,llama_variant:e.variant||"",llama_tag:e.tag||""},this._loadGgufModels(!1),x("llama.cpp installed and selected.","success")}_effectiveVariant(){const e=this.installOptions?.variants||[];return this.llamaVariant&&e.some(s=>s.id===this.llamaVariant)?this.llamaVariant:e.find(s=>s.recommended)?.id||e[0]?.id||""}async _installLlama(){const e=this._effectiveVariant();if(!e){x("Choose a llama.cpp variant first.","info");return}this._setBusy("llamaInstall",!0);try{const t=await m.startLlamaInstall(e);this.seenInstallBinary="",this.seenInstallError="",this.installer=t||{},x("Downloading llama.cpp…","info")}catch(t){x(t?.message||"Could not start the llama.cpp install.","error")}finally{this._setBusy("llamaInstall",!1)}}async _cancelLlamaInstall(){try{const e=await m.cancelLlamaInstall();this.installer=e||{},x("Cancelling install…","info")}catch(e){x(e?.message||"Could not cancel the install.","error")}}async _startLlama(){this._setBusy("llamaStart",!0);try{if(this._isDirty()&&!await this._saveSettings({silent:!0}))return;const e=this._val("model_path");await m.llamaStart(e),x("Loading the local model…","info")}catch(e){x(e?.message||"Could not start the local model.","error")}finally{this._setBusy("llamaStart",!1)}}async _stopLlama(){this._setBusy("llamaStop",!0);try{await m.llamaStop(),x("Stopping the local model…","info")}catch(e){x(e?.message||"Could not stop the local model.","error")}finally{this._setBusy("llamaStop",!1)}}async _previewLlamaCommand(){this._setBusy("llamaPreview",!0);try{const e=await m.previewLlamaCommand({llama_binary:this._val("llama_binary"),model_path:this._val("model_path"),llama_port:this._val("llama_port"),llama_ctx:this._val("llama_ctx"),llama_gpu_layers:this._val("llama_gpu_layers"),llama_threads:this._val("llama_threads"),llama_extra_args:this._val("llama_extra_args"),llama_flash_attn:this._val("llama_flash_attn"),llama_kv_type_k:this._val("llama_kv_type_k"),llama_kv_type_v:this._val("llama_kv_type_v"),llama_batch_size:this._val("llama_batch_size"),llama_ubatch_size:this._val("llama_ubatch_size"),llama_parallel:this._val("llama_parallel"),llama_jinja:this._val("llama_jinja"),llama_mmap:this._val("llama_mmap"),llama_mlock:this._val("llama_mlock"),llama_split_mode:this._val("llama_split_mode"),llama_tensor_split:this._val("llama_tensor_split"),llama_main_gpu:this._val("llama_main_gpu"),llama_cache_reuse:this._val("llama_cache_reuse")});this._openModal({kind:"llama-preview",command:String(e.command||""),missingBinary:!!e.missing?.binary,missingModel:!!e.missing?.model,skipped:Array.isArray(e.skipped)?e.skipped.map(String):[]})}catch(e){x(e?.message||"Could not build the command preview.","error")}finally{this._setBusy("llamaPreview",!1)}}async _loadWorkspaceImport(){try{const e=await m.getWorkspaceImport();this._handleWorkspaceStatus(e)}catch{}}_handleWorkspaceStatus(e){const t=e||{},s=this.prevWorkspaceState;this.prevWorkspaceState=t.state||"",JSON.stringify(t)!==JSON.stringify(this.workspaceImport)&&(this.workspaceImport=t),t.state==="done"&&s!=="done"&&this._mirrorWorkspaceDone(t)}_mirrorWorkspaceDone(e){if(e.state!=="done"||!e.workdir)return;const t={...this.values};let s=!1;t.workdir!==e.workdir&&(t.workdir=e.workdir,s=!0),e.workspace_root&&t.workspace_root!==e.workspace_root&&(t.workspace_root=e.workspace_root,s=!0),s&&(this.values=t);const a={...this.savedValues,workdir:String(e.workdir)};e.workspace_root&&(a.workspace_root=String(e.workspace_root)),this.savedValues=a,this.meta={...this.meta,workdir:e.workdir,...e.workspace_root?{workspace_root:e.workspace_root}:{}}}async _startWorkspaceImport(){const e=this.workspaceRepoUrl.trim();if(!e){x("Enter a repository URL first.","info");return}this._setBusy("workspaceImport",!0);try{const t=await m.startWorkspaceImport(e,this.workspaceRepoBranch.trim());this.workspaceImport=t||{},this.prevWorkspaceState=t?.state||""}catch(t){x(t?.message||"Could not start the repository import.","error")}finally{this._setBusy("workspaceImport",!1)}}async _cancelWorkspaceImport(){try{const e=await m.cancelWorkspaceImport();this.workspaceImport={...this.workspaceImport,...e||{}},this.prevWorkspaceState=e?.state||this.prevWorkspaceState}catch(e){x(e?.message||"Could not cancel the import.","error")}}_restoreWorkspaceBackup(e){this._openConfirm({title:"Restore workspace backup?",text:"Restore this backup over its workspace folder? The current contents are backed up first.",confirm:"Restore",onConfirm:async()=>{const t=await m.restoreWorkspaceImportBackup(e);this.workspaceImport=t||{},this.prevWorkspaceState=t?.state||""}})}async _deleteWorkspaceBackup(e){try{const t=await m.deleteWorkspaceImportBackup(e);this.workspaceImport={...this.workspaceImport,backups:t.backups||[]}}catch(t){x(t?.message||"Could not delete the backup.","error")}}async _loadBackups(){try{const e=await m.getBackups();return this.backups=e,this.backupsError="",this.backupChecks={},this.collapsedBackupRuns={},!0}catch(e){return this.backupsError=e?.message||"Unknown error",!1}}async _refreshBackupList(){this._setBusy("backupsRefresh",!0);const e=await this._loadBackups();this._setBusy("backupsRefresh",!1),e?x("Backups refreshed.","success"):x("Could not load backups.","error")}async _pruneBackups(){this._setBusy("backupPrune",!0);try{const e=await m.pruneBackups();this.backups=e.backups,this.backupChecks={},this.collapsedBackupRuns={};const t=e.prune&&e.prune.deleted&&e.prune.deleted.length||0;x(t?`Deleted ${t} old snapshot${t===1?"":"s"}.`:"No snapshots needed pruning.","success")}catch(e){x(e?.message||"Could not prune backups.","error")}finally{this._setBusy("backupPrune",!1)}}_backupFormatLabel(e){return e.format==="zip"?".zip":e.format==="tar.gz"?"legacy .tar.gz":"folder"}_setBackupCheck(e,t){this.backupChecks={...this.backupChecks,[e]:t}}_toggleBackupRun(e){this.collapsedBackupRuns={...this.collapsedBackupRuns,[e]:!this.collapsedBackupRuns[e]}}async _deleteBackupSelection(e,t){const s=await m.deleteBackups(e,t??void 0);this.backups=s.backups,this.backupChecks={},this.collapsedBackupRuns={}}_confirmDeleteBackupRun(e){this._openConfirm({title:"Delete this backup run?",text:`This removes every snapshot in ${e}. Handoff files and the working directory are untouched.`,confirm:"Delete run",danger:!0,onConfirm:async()=>{await this._deleteBackupSelection(e,null),x("Backup run deleted.","success")}})}_confirmDeleteBackupSnapshots(e,t){t.length&&this._openConfirm({title:"Delete selected snapshots?",text:`This removes ${t.length} snapshot${t.length===1?"":"s"} from ${e}.`,confirm:"Delete snapshots",danger:!0,onConfirm:async()=>{await this._deleteBackupSelection(e,t),x("Selected snapshots deleted.","success")}})}_findBackupSnapshot(e,t){const a=(this.backups&&this.backups.runs||[]).find(i=>i.name===e);return a&&(a.snapshots||[]).find(i=>i.name===t)||null}_openBackupRestoreModal(e,t){const s=this._findBackupSnapshot(e,t);s&&this._openModal({kind:"backup-restore",run:e,snapshotName:s.name,workdir:String(this.meta?.workdir||""),confirmChecked:!1,pending:!1})}_renderStatusLine(e){return o`<p class="hint plugin-status">${e}</p>`}_serviceStatusLine(e){if(!e)return p;const t=[e.running?"Running":"Stopped"];if(e.sent&&t.push(e.sent+" sent"),e.failed&&t.push(e.failed+" failed"),e.dropped&&t.push(e.dropped+" dropped"),e.last_alert){const s=e.last_alert;t.push("last: "+s.rule+" → "+s.provider+(s.ok?"":" (failed)")+" · "+Te(s.at))}return e.stopped_runs&&t.push(e.stopped_runs+" run"+(e.stopped_runs===1?"":"s")+" stopped"),e.retries&&t.push(e.retries+" retr"+(e.retries===1?"y":"ies")),e.last_error&&t.push("error: "+e.last_error),this._renderStatusLine(t.join(" · "))}_commandReviewStatusLine(e){if(!e)return p;const t=[e.running?"Running":"Stopped"];if(e.reviewed&&t.push(e.reviewed+" reviewed"),e.auto_allowed&&t.push(e.auto_allowed+" auto-allowed"),e.auto_denied&&t.push(e.auto_denied+" auto-denied"),e.escalated&&t.push(e.escalated+" escalated"),t.push("model: "+(e.model||"unknown")+(e.model_name?" · "+e.model_name:"")),e.last_verdict){const s=e.last_verdict;t.push("last: "+s.decision+" ("+s.risk+" risk, "+(s.source==="model"?"local model":"judge")+") · "+Te(s.at))}if(e.last_triage){const s=e.last_triage;t.push("triage: "+s.severity+" "+s.category+(s.real?"":" (expected)"))}return e.last_error&&t.push("error: "+e.last_error),this._renderStatusLine(t.join(" · "))}_toolSourceStatusLine(e){if(!e)return p;const t=[e.configured?"Configured":"Not configured"];return e.transport&&t.push(e.transport),this._renderStatusLine(t.join(" · "))}_probeStatusLine(e){if(!e)return p;if(e.ok){const t=(e.tools||[]).slice(0,5).join(", "),s=Number(e.tool_count)||0;return this._renderStatusLine("Last test: reachable · "+s+" tool"+(s===1?"":"s")+(t?" ("+t+(s>5?", …":"")+")":""))}return o`<p class="plugin-error">${N("alert")}<span>${"Last test failed: "+(e.error||"unreachable")}</span></p>`}_initPluginDraft(e){const t=e.config||{},s={};for(const a of e.config_schema||[]){const n=a.key,i=t[n];a.type==="switch"?s[n]=["1","true","on","yes"].includes(String(i??"").toLowerCase()):a.type==="secret"||a.type==="secret_textarea"?s[n]="":s[n]=i==null?"":String(i)}this.pluginDrafts={...this.pluginDrafts,[e.id]:s}}_setPluginDraft(e,t,s){const a=this.pluginDrafts[e];a&&(this.pluginDrafts={...this.pluginDrafts,[e]:{...a,[t]:s}})}_collectPluginPayload(e){const t=this.pluginDrafts[e.id]||{},s={};for(const a of e.config_schema||[]){const n=a.key,i=t[n];s[n]=a.type==="switch"?!!i:i==null?"":String(i)}return s}_expandPluginConfig(e,t={}){const s=this._pluginById(e);if(!s||!(!s.builtin&&!!s.config_schema&&s.config_schema.length>0&&s.id!=="opencode"))return;this._initPluginDraft(s),this.openPluginPanels={...this.openPluginPanels,[e]:!0};const n={...this.pluginProbeLines};delete n[e],this.pluginProbeLines=n,t.focus!==!1&&this.updateComplete.then(()=>{const r=this.renderRoot.querySelector(`[data-plugin-row="${e}"]`);if(!r)return;const d=r.querySelector("[data-plugin-field]");d&&d.focus(),r.scrollIntoView({behavior:"smooth",block:"nearest"})})}_collapsePluginConfig(e){const t={...this.openPluginPanels};delete t[e],this.openPluginPanels=t;const s={...this.pluginDrafts};delete s[e],this.pluginDrafts=s;const a={...this.pluginProbeLines};delete a[e],this.pluginProbeLines=a}_togglePluginPanel(e){this.openPluginPanels[e]?this._collapsePluginConfig(e):this._expandPluginConfig(e)}_resetPluginPanels(e){if(this.pluginProbeLines={},e){this.openPluginPanels={[e]:!0};const t={},s=this._pluginById(e);if(s){const a=s.config||{},n={};for(const i of s.config_schema||[]){const r=i.key,d=a[r];i.type==="switch"?n[r]=["1","true","on","yes"].includes(String(d??"").toLowerCase()):i.type==="secret"||i.type==="secret_textarea"?n[r]="":n[r]=d==null?"":String(d)}t[e]=n}this.pluginDrafts=t}else this.openPluginPanels={},this.pluginDrafts={}}async _reloadPlugins(){this._setBusy("pluginsReload",!0);try{const e=await m.reloadPlugins();this.pluginList=e.plugins||[],this.pluginErrors=e.errors||[],this._resetPluginPanels(),x("Plugins reloaded.","success")}catch(e){x(e?.message||"Could not reload plugins.","error")}finally{this._setBusy("pluginsReload",!1)}}async _togglePlugin(e,t,s){try{const a=await m.enablePlugin(e,t);if(this.pluginList=a.plugins||this.pluginList,this.pluginErrors=a.errors||this.pluginErrors,a.settings){this.meta=a.settings;const n=this.meta.plan_then_code?"1":"0";(this.values.plan_then_code!==n||this.savedValues.plan_then_code!==n)&&(this.values={...this.values,plan_then_code:n},this.savedValues={...this.savedValues,plan_then_code:n})}this._resetPluginPanels(),x(`${t?"Enabled ":"Disabled "}${e}.`,"success")}catch(a){s&&(s.checked=!t),x(a?.message||"Could not update the plugin.","error"),this.requestUpdate()}}_copyPluginsFolder(){const e=(this.system?.paths?.base||"")+"/plugins";navigator.clipboard.writeText(e).then(()=>x("Plugins folder path copied.","success"),()=>x("Could not copy the plugins folder path.","error"))}_gotoPlugin(e){const t=this.renderRoot.querySelector(`[data-plugin-row="${e}"]`);t&&t.scrollIntoView({behavior:"smooth",block:"center"})}_opencodePluginSettings(){this._jumpTo("settings-engine")}_browseModels(){this.dispatchEvent(new CustomEvent("navigate-tab",{detail:"models",bubbles:!0,composed:!0}))}_configurePluginFromEngine(e){const t=()=>{this.activeSection="settings-plugins",this._expandPluginConfig(e)};this._isDirty()?this._openDirtyActionDialog("settings",t):t()}async _runPluginAction(e,t){const s=`plugin:${e}:action:${t}`;this._setBusy(s,!0);try{const n=(await m.runPluginAction(e,t)).result||{};if(n.ok)x(n.message||(n.results?"Test notification sent.":"Action completed."),"success");else{const i=(n.results||[]).filter(r=>!r.ok).map(r=>`${r.provider}: ${r.error}`).join(" · ");x("Some notifications failed. "+(i||"Unknown error"),"error")}}catch(a){x(a?.message||"Plugin action failed.","error")}finally{this._setBusy(s,!1)}}async _testPlugin(e){const t=this._pluginById(e);if(!t)return;const s=this._collectPluginPayload(t),a=`plugin:${e}:test`;this._setBusy(a,!0);try{const n=await m.testPlugin(e,s);this.pluginList=n.plugins||this.pluginList,this._resetPluginPanels(e);const i=n.probe;if(i){const r=Number(i.tool_count)||0,d=i.tools||[],l=i.ok?`Reachable · ${r} tool${r===1?"":"s"}${d.length?": "+d.slice(0,8).join(", "):""}.`:`${i.error||"Unreachable."}${i.hint?" "+i.hint:""}`;this.pluginProbeLines={[e]:{ok:!!i.ok,text:l}}}x(i&&i.ok?"Server reachable.":"Server unreachable.",i&&i.ok?"success":"error")}catch(n){x(n?.message||"Could not test the plugin.","error")}finally{this._setBusy(a,!1)}}async _savePluginConfig(e){const t=this._pluginById(e);if(!t)return;const s=this._collectPluginPayload(t),a=`plugin:${e}:save`;this._setBusy(a,!0);try{const n=await m.savePluginConfig(e,s);if(this.pluginList=n.plugins||this.pluginList,this.pluginErrors=n.errors||this.pluginErrors,n.settings){this.meta=n.settings;const i=this._buildValues(this.meta);this.values=i,this.savedValues={...i},this._loadModelProfiles()}this._resetPluginPanels(e),x("Plugin settings saved.","success")}catch(n){x(n?.message||"Could not save plugin settings.","error")}finally{this._setBusy(a,!1)}}async _previewCliCommand(){const e=this._val("command_template")||"";let t=null;try{t=((await m.getState()).files||[])[0]||null}catch{t=null}if(!t){x("Add a handoff first so the command can be previewed.","info");return}if(!e.trim()){x("Set a command template first.","info");return}const s=String(this.meta?.handoff_dir||"").replace(/\/$/,""),n={file:s+"/"+t.filename,filename:t.filename,content:"<handoff contents>",dir:s,workdir:String(this.meta?.workdir||""),model:this._val("cli_model")},i=e.replace(/\{(file|filename|content|dir|workdir|model)\}/g,(r,d)=>d==="content"?"'<handoff contents>'":Ln(n[d]));this._openModal({kind:"cli-preview",command:i})}_profileHint(){const e=this.modelProfiles;if(!e)return"Profiles fill the engine and model fields. They live in data/model-profiles.json, which git ignores.";const t=e.errors||[];return t.length?`Profile file: ${t[0]}`:e.active&&e.profiles&&e.profiles[e.active]?`Active profile "${e.active}" applies at startup. File: ${e.path||""}`:"Profiles fill the engine and model fields. They live in data/model-profiles.json, which git ignores."}_applyModelProfile(e){const t={...this.values},s={...e.settings||{}};e.engine&&(s.engine=e.engine);const a=this._booleanKeys(),n=new Set(this._formSchema().map(i=>i.key));for(const[i,r]of Object.entries(s))n.has(i)&&(a.has(i)?t[i]=String(r)==="1"||r===!0?"1":"0":t[i]=r==null?"":String(r));this.values=t}_profilePayload(){const e={};for(const t of this._formSchema())e[t.key]=this._val(t.key);return{engine:this._val("engine")||"",settings:e}}async _saveSettings(e={}){if(!this.loaded||this.loadError||this._busy("save"))return!1;const t=Date.now();this._setBusy("save",!0);try{const s=this._buildPayload(),a=await m.saveSettings(s,this.runnerId),n=a.settings||{};this.meta=n;const i=this._buildValues(this.meta);return this.values=i,this.savedValues={...i},a.detected&&(this.detected=a.detected),a.llama&&(this.llama=a.llama),a.sandbox&&(this.sandbox=a.sandbox),this._notifyPerfEnabled(),_a(!!n.diagnostics_enabled),this._loadModelProfiles(),e.silent||x("Settings saved.","success"),(this.activeSection==="settings-diagnostics"||"diagnostics_enabled"in s)&&this._loadDiagnostics(),this._val("engine")==="opencode"&&this._loadOpenCodeModels(!1),this._loadSystem(),P("save_settings",{ok:!0,duration_ms:Date.now()-t}),!0}catch(s){return P("save_settings",{ok:!1,duration_ms:Date.now()-t,error:s}),x(s?.message||"Could not save settings.","error"),!1}finally{this._setBusy("save",!1)}}_discardSilent(){const e=this._buildValues(this.meta);this.values=e,this.savedValues={...e}}async confirmLeave(){return this._isDirty()?this.modal?!1:new Promise(e=>{this.dirtyLeaveResolver=e,this._openModal({kind:"dirty-leave",pending:!1})}):!0}_openDirtyActionDialog(e,t){this._openModal({kind:"dirty-action",nextTab:e,after:t,pending:!1})}_runDirtyActionAfter(e){e.nextTab&&e.nextTab!=="settings"&&this.dispatchEvent(new CustomEvent("navigate-tab",{detail:e.nextTab,bubbles:!0,composed:!0})),e.after&&e.after()}_finishDirtyLeave(e){this.modal=null;const t=this.dirtyLeaveResolver;this.dirtyLeaveResolver=void 0,t?.(e)}_openModal(e){this.modal=e,this.updateComplete.then(()=>{const t=this.renderRoot,s=e.kind==="profile-name"?"[data-modal-input]":e.kind==="cli-preview"||e.kind==="llama-preview"?".modal-close":"[data-focus-cancel]",a=t.querySelector(s)||t.querySelector(".modal");a&&(a.focus(),a instanceof HTMLInputElement&&a.select())})}_openConfirm(e){this._openModal({kind:"confirm",title:e.title,text:e.text,confirm:e.confirm,danger:e.danger,pending:!1,onConfirm:e.onConfirm})}async _refreshSystem(){this._setBusy("systemRefresh",!0);const e=await this._loadSystem();this._setBusy("systemRefresh",!1),e?x("System information refreshed.","success"):x("Could not load system information.","error")}_copyPath(e){navigator.clipboard.writeText(e).then(()=>x("Path copied.","success"),()=>x("Could not copy the path.","error"))}_copyField(e){navigator.clipboard.writeText(e).then(()=>x("Path copied.","success"),()=>x("Could not copy the path.","error"))}_toggleEngineCollapsed(){this.engineCollapsed=!this.engineCollapsed,os("hr-engine-open",this.engineCollapsed?"0":"1")}_togglePluginsCollapsed(){this.pluginsCollapsed=!this.pluginsCollapsed,os("hr-plugins-open",this.pluginsCollapsed?"0":"1")}_toggleBackupsOpen(){this.backupsOpen=!this.backupsOpen,os("hr-backups-open",this.backupsOpen?"1":"0")}async _jumpTo(e){if(this.activeSection===e){e==="settings-diagnostics"&&this._loadDiagnostics();return}this.activeSection=e,e==="settings-diagnostics"&&this._loadDiagnostics(),await this.updateComplete,this.scrollIntoView({behavior:"auto",block:"start"})}_engineOptions(){const t=[{id:"preview",label:"Preview (cat)",description:"Stream the handoff file without running a model or command.",icon:"eye"},{id:"opencode",label:"OpenCode Go",description:"Paid Go subscription models through the OpenCode CLI.",icon:"spark"},{id:"cli",label:"Custom CLI",description:"Any command template: Claude Code, Codex, Aider, or your own.",icon:"terminal"},{id:"local",label:"Local llama.cpp",description:"Download or run a managed GGUF model locally.",icon:"chip"},{id:"api",label:"Local API",description:"Use an existing OpenAI-compatible server such as LM Studio, Ollama, or vLLM.",icon:"server"}].map(s=>{const a=this._pluginById(s.id);let n=!1,i="";if(!a)s.id==="opencode"&&(n=!0,i="The OpenCode plugin is not installed.");else{const r=!a.healthy||!a.enabled;n=r,r?i=a.error||(a.enabled?"Plugin is unhealthy":"Plugin is disabled in Plugins."):i=a.description||""}return{...s,disabled:n,title:i}});for(const s of this.pluginList||[]){if(s.kind!=="provider"||s.builtin||s.id==="opencode")continue;const a=!s.healthy||!s.enabled;t.push({id:s.id,label:s.name,description:s.description||"External provider plugin.",icon:"server",disabled:a,title:a?s.error||(s.enabled?"Plugin is unhealthy":"Plugin is disabled in Plugins."):s.description||"",plugin:!0})}return t}_resolveEngine(e){const t=e.find(n=>n.id===this._val("engine"));if(t&&!t.disabled)return{engine:t.id,usable:!0};const a=e.find(n=>n.id==="preview"&&!n.disabled)||e.find(n=>!n.disabled)||null;return{engine:a?a.id:this._val("engine"),usable:!1}}_selectEngine(e){const t=this._engineOptions().find(s=>s.id===e);!t||t.disabled||(this._setValue("engine",e),e==="opencode"&&this._loadOpenCodeModels(!1),e==="local"&&(this._loadGgufModels(!1),this._loadLlamaInstallOptions(!1)))}_renderSavebar(e){return o`
      <div class="settings-savebar ${e?"is-dirty":"hidden"}" id="settingsSavebar">
        <span class="save-state ${e?"is-dirty":""}" id="saveState">${e?"Unsaved changes":"All changes saved"}</span>
        <div class="settings-savebar-actions">
          <button class="btn btn-secondary" id="discardBtn" type="button" ?disabled=${!e} @click=${this._discardSettings}>Discard</button>
          <button class="btn btn-primary" id="saveBtn" type="submit" ?disabled=${this._busy("save")}>${this._busy("save")?"Saving…":"Save settings"}</button>
        </div>
      </div>
    `}_renderEngineSection(e,t){const s=this.modelProfiles?.profiles||{},a=e.find(r=>r.id===t.engine),n=a?a.description:"",i=this.engineCollapsed?"Expand engine settings":"Collapse engine settings";return o`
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
            aria-label=${i}
            title=${i}
            @click=${this._toggleEngineCollapsed}
          >${N(this.engineCollapsed?"chevronDown":"chevronUp")}</button>
        </div>

        <input type="hidden" id="engineInput" name="engine" .value=${this._val("engine")||"opencode"}>
        <div class="engine-layout" id="engineBody" ?hidden=${this.engineCollapsed}>
          <div class="field-row model-profile-row">
            <label class="field">
              <span>Model profile <em>optional, per machine</em></span>
              <select id="modelProfileSelect" aria-label="Model profile" @change=${this._onProfileChange}>
                <option value="" .selected=${!this.selectedProfile}>Custom / saved settings</option>
                ${Object.entries(s).map(([r,d])=>o`<option value=${r} .selected=${this.selectedProfile===r}>${d.label&&d.label!==r?`${d.label} · ${r}`:r}</option>`)}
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
            ${e.map(r=>o`
                <button
                  class="engine-option ${t.engine===r.id?"is-selected":""}"
                  type="button"
                  data-engine=${r.id}
                  aria-pressed=${t.engine===r.id?"true":"false"}
                  ?disabled=${r.disabled}
                  title=${r.title||""}
                  @click=${()=>this._selectEngine(r.id)}
                >
                  <span class="engine-option-icon">${N(r.icon)}</span>
                  <strong>${r.label}</strong>
                  <small>${r.description}</small>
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
            ${e.filter(r=>r.plugin).map(r=>this._renderPluginProviderPanel(r,t.engine!==r.id))}
          </div>
          <datalist id="opencodeModels">
            ${this.opencodeModels.map(r=>o`<option value=${r.id}></option>`)}
          </datalist>
          <datalist id="apiModels">
            ${this.apiModels.map(r=>o`<option value=${r.id}>${r.name||r.id}</option>`)}
          </datalist>
          <datalist id="ggufModels">
            ${this.ggufModels.map(r=>o`<option value=${r.path}>${`${r.name} · ${M(r.size)}`}</option>`)}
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
        ${this._renderField("opencode_model",o`Go model${n?o` <em>${n}</em>`:p}`,{list:"opencodeModels",placeholder:"opencode-go/deepseek-v4-pro",spellcheck:!1})}
        <div class="chips" id="opencodeProviders">${s}</div>
        ${this._renderField("opencode_agent","Agent",{optional:"optional",placeholder:"build",spellcheck:!1})}
        ${this._renderField("opencode_plan_agent","Plan agent",{optional:"used for plan-then-code",placeholder:"plan",spellcheck:!1,planOnly:!0})}
        ${this._renderField("opencode_plan_model","Plan model",{optional:"optional, plan-then-code",list:"opencodeModels",placeholder:"Defaults to the Go model",spellcheck:!1,planOnly:!0})}
        ${this._renderSwitch("opencode_auto","Auto-approve tool actions",o`Passes <code>--auto</code>. Only use on handoffs you trust.`,{autoConfirm:!0})}
        <div class="safety-note is-warning" id="autoSafetyNote" ?hidden=${!this._checked("opencode_auto")}>
          ${N("alert")}<span>Auto-approve is on. The agent can change files without asking.</span>
        </div>
        ${this._renderSwitch("opencode_attach_file","Attach file instead of inlining","Better for long handoffs; the model is told to read the attachment.")}
        ${this._renderSwitch("opencode_thinking","Show thinking blocks",o`Passes <code>--thinking</code> so model reasoning blocks appear in the output.`)}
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
        ${this._renderField("api_model",o`Model${s?o` <em>${s}</em>`:p}`,{list:"apiModels",placeholder:"model-id",spellcheck:!1})}
        <div class="note" id="apiNote">${a}</div>
        ${this._renderField("api_plan_model","Plan model",{optional:"optional, plan-then-code",list:"apiModels",placeholder:"Defaults to the model above",spellcheck:!1,planOnly:!0})}
        ${this._renderField("api_key","API key",{optional:"optional, stored server-side",type:"password",placeholder:n,autocomplete:"new-password",spellcheck:!1})}
        ${this._renderField("api_system_prompt","System prompt",{textarea:!0,rows:3})}
        <div class="field-grid two">
          ${this._renderField("api_temperature","Temperature",{type:"number",min:0,max:2,step:.1})}
          ${this._renderField("api_max_tokens","Max tokens",{type:"number",min:-1,step:1})}
        </div>
        <div class="field-grid two">
          ${this._renderSelect("api_thinking","Thinking",[{value:"auto",label:"auto (server default)"},{value:"on",label:"on"},{value:"off",label:"off"}])}
          ${this._renderSelect("api_reasoning_effort","Thinking effort",[{value:"default",label:"default"},{value:"none",label:"none"},{value:"minimal",label:"minimal"},{value:"low",label:"low"},{value:"medium",label:"medium"},{value:"high",label:"high"},{value:"xhigh",label:"xhigh"},{value:"max",label:"max"}])}
        </div>
      </div>
    `}_renderInstallerCard(){const e=this.installer||{},t=this.installOptions,s=this.meta?.llama_binary||"",a=["resolving","downloading","extracting","verifying","cancelling"].includes(e.state),n=!!s,i=e.state==="error"?"is-error":a?"is-loading":n?"is-running":"",r=n?"llama-server ready":"llama-server not found",d=n?s+(this.meta?.llama_variant?" · "+this._variantLabel(this.meta.llama_variant):""):"Download a managed build, or point the binary field at an existing llama-server.",l=t?.variants||[],u=this._effectiveVariant(),g=l.find(b=>b.recommended),h=a&&(e.percent!=null||e.state==="downloading"||e.state==="extracting");let c;return e.state==="error"?c=e.message||"Install failed.":a?c=(e.message||"Working…")+(e.percent!=null?" · "+e.percent+"%":"")+(e.bytes&&e.total?" · "+M(e.bytes)+" / "+M(e.total):"")+this._formatSpeed(e.speed):t?c=this._platformText()+" · "+t.tag+(g?" · recommended "+g.label+" ("+M(g.size)+")":""):this.llamaInstallOptionsError?c=this.llamaInstallOptionsError:c=this._platformText()||"Detecting platform and GPU…",o`
      <div class="toolchain-card" id="llamaToolchain">
        <div class="toolchain-main">
          <span class="status-dot ${i}" id="llamaInstallDot"></span>
          <div>
            <strong id="llamaInstallTitle">${r}</strong>
            <p class="muted" id="llamaInstallLine">${d}</p>
          </div>
        </div>
        <div class="toolchain-actions">
          <select
            id="llamaVariant"
            aria-label="llama.cpp acceleration variant"
            @change=${b=>{this.llamaVariant=b.target.value}}
          >
            ${l.map(b=>o`<option value=${b.id} .selected=${b.id===u}>${b.label+(b.recommended?" · recommended":"")+" · "+M(b.size)}</option>`)}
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
        <div class="download-progress" id="llamaInstallProgress" ?hidden=${!h}>
          <div
            class="download-progress-fill"
            id="llamaInstallProgressFill"
            style=${`width:${h&&e.percent||0}%`}
          ></div>
        </div>
        <p class="hint" id="llamaInstallMeta">${c}</p>
      </div>
    `}_renderLlamaStatusCard(){const e=this.llama?.state||"stopped",t=e==="running"?"is-running":e==="loading"?"is-loading":e==="error"?"is-error":"",s=e==="running"?"Local model ready":e==="loading"?"Loading model…":e==="error"?"Model error":e==="stopping"?"Stopping model…":"Local model idle",a=this.llama?.message||Ms(this.meta?.model_path)||"No model loaded",n=e==="running"||e==="loading"||e==="stopping";return o`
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
    `}_renderLocalPanel(e){const t=!!this.meta?.llama_binary,s=[{value:"auto",label:"auto"},{value:"on",label:"on"},{value:"off",label:"off"}],a=[{value:"default",label:"default"},{value:"minimal",label:"minimal"},{value:"low",label:"low"},{value:"medium",label:"medium"},{value:"high",label:"high"},{value:"xhigh",label:"xhigh"},{value:"max",label:"max"}],n=[{value:"auto",label:"auto (server default)"},{value:"none",label:"none"},{value:"deepseek",label:"deepseek"},{value:"deepseek-legacy",label:"deepseek-legacy"}],i=[{value:"default",label:"server default"},{value:"f16",label:"f16"},{value:"q8_0",label:"q8_0"},{value:"q4_0",label:"q4_0"},{value:"q4_1",label:"q4_1"},{value:"iq4_nl",label:"iq4_nl"},{value:"q5_0",label:"q5_0"},{value:"q5_1",label:"q5_1"}];return o`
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

        <div class="field-grid two">
          ${this._renderSelect("llama_reasoning","Thinking",[{value:"auto",label:"auto (template default)"},{value:"on",label:"on"},{value:"off",label:"off"}])}
          ${this._renderSelect("llama_reasoning_effort","Thinking effort",a)}
        </div>
        <div class="field-grid two">
          ${this._renderField("llama_reasoning_budget","Thinking budget",{optional:"tokens",type:"number",min:-1,max:4e6,step:1,placeholder:"-1"})}
          ${this._renderSelect("llama_reasoning_format","Thinking format",n)}
        </div>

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
            ${this._renderSelect("llama_kv_type_k","KV cache K",i)}
            ${this._renderSelect("llama_kv_type_v","KV cache V",i)}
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

        ${t?p:o`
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
    `}_renderWorkspaceSection(){const e=this.workspaceImport||{},t=Gr.includes(e.state),s=Array.isArray(e.backups)?e.backups:[],a=e.state==="error"?"is-error":t?"is-loading":e.state==="done"?"is-running":"",n=e.target?"Target: "+e.target:"Clone a GitHub repository into the workspace and make it the working directory.",i=e.retention_days||3;let r;e.state==="error"?r=e.error||e.message||"Import failed.":t?r=(e.message||"Working…")+(e.percent!=null?" · "+e.percent+"%":""):e.state==="done"||e.state==="cancelled"?r=e.message||"":r="The repository is cloned into the workspace folder and the folder it replaces is backed up for "+i+" days.";const d=t&&e.percent!=null;return o`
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
                @input=${l=>{this.workspaceRepoUrl=l.target.value}}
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
                @input=${l=>{this.workspaceRepoBranch=l.target.value}}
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
          <div class="download-progress" id="workspaceImportProgress" ?hidden=${!d}>
            <div
              class="download-progress-fill"
              id="workspaceImportProgressFill"
              style=${`width:${t&&e.percent||0}%`}
            ></div>
          </div>
          <p class="hint" id="workspaceImportMeta">${r}</p>
          <div class="workspace-import-backups" id="workspaceImportBackups" ?hidden=${s.length===0}>
            ${s.map(l=>{const u=l.created_at?Te(l.created_at):"",g=l.archive_bytes?M(l.archive_bytes):"",h=l.target||l.name||l.path;return o`
                <div class="workspace-backup">
                  <div class="workspace-backup-main">
                    <strong>${h}</strong>
                    <span>${[u,g].filter(Boolean).join(" · ")}</span>
                  </div>
                  <button
                    class="btn btn-secondary btn-small"
                    type="button"
                    ?disabled=${t||!l.restorable}
                    @click=${()=>this._restoreWorkspaceBackup(String(l.path))}
                  >Restore</button>
                  <button
                    class="btn btn-secondary btn-small"
                    type="button"
                    ?disabled=${t}
                    @click=${()=>this._deleteWorkspaceBackup(String(l.path))}
                  >Delete</button>
                </div>
              `})}
          </div>
        </div>

        ${this._renderSwitch("stop_on_failure","Stop on failure","Don't continue the queue after a failed handoff.",{compact:!0})}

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
          ${N("alert")}<span>Tool approval is off. The local model can write files and run commands without asking.</span>
        </div>

        <div class="note">Confinement and resource limits live in <strong>Sandbox &amp; limits</strong>.</div>
      </section>
    `}_renderSandboxSection(){const e=this.sandbox?this.sandbox.available!==!1:!0,t=this.sandbox?this.sandbox.prlimit!==!1:!0,s=this._checked("sandbox_runs"),a="safety-note "+(e?"is-ok":"is-warning"),n=e?s?"bubblewrap detected. Agent commands and custom actions are confined to the working directory.":"bubblewrap detected. Turn this on to confine agent commands and custom actions.":"bubblewrap was not found. Runs continue without confinement, even when this is on.",r=["sandbox_memory_limit_mb","sandbox_max_file_size_mb","sandbox_cpu_seconds","sandbox_max_procs","sandbox_max_open_files","sandbox_tmpfs_size_mb"].some(d=>Number(this._val(d)||0)>0);return o`
      <section class="card settings-card" id="settings-sandbox">
        <div class="card-head">
          <div>
            <h2>Sandbox &amp; limits</h2>
            <p class="muted">Confinement and resource limits for agent commands and custom actions.</p>
          </div>
        </div>

        ${this._renderSwitch("sandbox_runs","Confine agents to the working directory","Uses bubblewrap when installed so commands can only write inside the working directory (and their own config folders).")}
        <div class=${a} id="sandboxNote">${n}</div>

        <h3 class="settings-subhead">Network, processes &amp; timeouts</h3>
        <div class="field-grid two">
          ${this._renderSelect("sandbox_unshare_net","Network isolation",[{value:"off",label:"Off — network allowed"},{value:"plan_only",label:"Read-only planning passes only"},{value:"all_runs",label:"Every run — no network"}],{fieldHint:"Give the sandbox its own network namespace so it cannot reach the network."})}
          ${this._renderField("per_file_timeout","Per-file timeout",{optional:"seconds",type:"number",min:0,step:30,fieldHint:"Wall-clock seconds one handoff or custom action may run. 0 = no timeout."})}
        </div>
        ${this._renderSwitch("sandbox_unshare_pid","Isolate process IDs","Give the sandbox its own PID namespace so agent processes only see themselves. Needs bubblewrap and may confuse tools that inspect host processes.")}

        <h3 class="settings-subhead">Resource limits <em>0 = off</em></h3>
        <div class="field-grid two">
          ${this._renderField("sandbox_memory_limit_mb","Memory limit",{optional:"MB",type:"number",min:0,max:524288,step:64,placeholder:"0",fieldHint:"Address space per process in MB (RLIMIT_AS). Too low a value can break memory-mapped tools."})}
          ${this._renderField("sandbox_max_file_size_mb","Max file size",{optional:"MB",type:"number",min:0,max:102400,step:16,placeholder:"0",fieldHint:"Largest single file an agent may write (RLIMIT_FSIZE)."})}
          ${this._renderField("sandbox_cpu_seconds","CPU time limit",{optional:"seconds",type:"number",min:0,max:86400,step:30,placeholder:"0",fieldHint:"CPU-seconds one process may consume (RLIMIT_CPU), not wall-clock time."})}
          ${this._renderField("sandbox_max_procs","Max processes",{optional:"processes",type:"number",min:0,max:16384,step:1,placeholder:"0",fieldHint:"Processes/threads one agent may create (RLIMIT_NPROC); stops fork bombs."})}
          ${this._renderField("sandbox_max_open_files","Max open files",{optional:"files",type:"number",min:0,max:1048576,step:64,placeholder:"0",fieldHint:"Open file descriptors one agent may hold (RLIMIT_NOFILE); 0 keeps the server default."})}
          ${this._renderField("sandbox_tmpfs_size_mb","Scratch space size",{optional:"MB",type:"number",min:0,max:32768,step:64,placeholder:"0",fieldHint:"Private /tmp inside the sandbox; 0 uses the system default. Thrown away when the command ends."})}
        </div>
        ${!t&&r?o`<div class="safety-note is-warning" id="sandboxLimitsNote">
              ${N("alert")}<span>Resource limits are configured but prlimit is missing; runs will be refused until it is installed.</span>
            </div>`:p}
      </section>
    `}_renderDataSection(){const e=this._val("backup_retention_mode")||"keep_all",t=e==="keep_last",s=e==="keep_days",a=this.backups?.totals||{},n=this.backups?`${a.runs||0} run${a.runs===1?"":"s"} · ${a.snapshots||0} snapshot${a.snapshots===1?"":"s"} · ${M(a.bytes||0)}`:"Loading snapshots…",i=this.backups?.runs||[];return o`
      <section class="card settings-card" id="settings-data">
        <div class="card-head">
          <div>
            <h2>Data &amp; backups</h2>
            <p class="muted">Run history, snapshots, and what gets pruned.</p>
          </div>
        </div>

        ${this._renderField("history_retention_runs","Keep history",{optional:"runs",type:"number",min:0,step:1,fieldHint:"0 = keep every run. Older runs are pruned at startup."})}
        ${this._renderSwitch("llama_log_window","Show llama.cpp log window",o`Stream <code>llama-server</code> output in a separate window below Live output. Logs are always saved in the background so load errors, OOM, and GPU failures can be inspected later.`)}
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
          >${N("refresh")}${this._busy("backupPrune")?"Pruning…":"Prune backups now"}</button>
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
            <span class="data-browser-chevron">${N("chevronDown")}</span>
          </button>
          <div class="data-browser-body" id="backupsBody" ?hidden=${!this.backupsOpen}>
            <div class="inline-actions">
              <button
                class="btn btn-small btn-secondary"
                id="backupsRefreshBtn"
                type="button"
                ?disabled=${this._busy("backupsRefresh")}
                @click=${this._refreshBackupList}
              >${N("refresh")}Refresh</button>
            </div>
            <div class="backups-error" id="backupsError" ?hidden=${!this.backupsError}>
              ${this.backupsError?"Could not load backups: "+this.backupsError:""}
            </div>
            <div class="backups-list" id="backupsList">
              ${i.map(r=>{const d=r.snapshots||[],l=!!this.collapsedBackupRuns[r.name],u=d.filter(c=>this.backupChecks[`${r.name}|${c.name}`]).map(c=>c.name),g=u.length,h=r.loose?"Loose snapshots":r.name;return o`
                  <article class="backup-run ${g?"has-selection":""}" data-backup-run=${r.name}>
                    <div class="backup-run-head">
                      <button
                        class="backup-run-toggle ${l?"is-collapsed":""}"
                        type="button"
                        data-backup-toggle
                        aria-expanded=${l?"false":"true"}
                        @click=${()=>this._toggleBackupRun(r.name)}
                      >${N("chevronDown")}<span class="backup-run-name">${h}</span></button>
                      <div class="backup-run-meta">
                        <span>${ze(r.created_at)}</span>
                        <span>${d.length} snapshot${d.length===1?"":"s"}</span>
                        <span>${M(r.bytes||0)}</span>
                      </div>
                      <div class="backup-run-actions">
                        <button class="link-btn" type="button" data-copy-path=${r.path} @click=${()=>this._copyPath(String(r.path))}>Copy path</button>
                        ${r.loose?p:o`<button
                              class="btn btn-small btn-danger"
                              type="button"
                              data-backup-delete-run
                              data-run=${r.name}
                              @click=${()=>this._confirmDeleteBackupRun(r.name)}
                            >Delete run</button>`}
                      </div>
                    </div>
                    <div class="backup-snapshots" ?hidden=${l}>
                      ${d.map(c=>{const b=`${r.name}|${c.name}`;return o`
                          <div class="backup-snapshot-row">
                            <label class="backup-check-wrap">
                              <input
                                type="checkbox"
                                data-backup-check
                                data-run=${r.name}
                                data-snapshot=${c.name}
                                .checked=${!!this.backupChecks[b]}
                                aria-label=${"Select "+c.name}
                                @change=${S=>this._setBackupCheck(b,S.target.checked)}
                              >
                            </label>
                            <div class="backup-snapshot-main">
                              <span class="backup-snapshot-name">${c.name}</span>
                              <span class="backup-snapshot-meta">${ze(c.modified_at)} · ${c.files||0} file${c.files===1?"":"s"} · ${M(c.bytes||0)}</span>
                            </div>
                            <span class="backup-badge ${c.format==="zip"?"is-current":""}">${this._backupFormatLabel(c)}</span>
                            <div class="backup-snapshot-actions">
                              <button class="link-btn" type="button" data-copy-path=${c.path} @click=${()=>this._copyPath(String(c.path))}>Copy path</button>
                              <button
                                class="link-btn"
                                type="button"
                                data-backup-restore
                                data-run=${r.name}
                                data-snapshot=${c.name}
                                @click=${()=>this._openBackupRestoreModal(r.name,c.name)}
                              >Restore…</button>
                            </div>
                          </div>
                        `})}
                      <div class="backup-run-foot">
                        <button
                          class="btn btn-small btn-danger"
                          type="button"
                          data-backup-delete-selected
                          data-run=${r.name}
                          ?disabled=${g===0}
                          @click=${()=>this._confirmDeleteBackupSnapshots(r.name,u)}
                        >${g?`Delete selected (${g})`:"Delete selected"}</button>
                      </div>
                    </div>
                  </article>
                `})}
            </div>
            <div class="empty backup-empty" id="backupsEmpty" ?hidden=${!this.backups||i.length!==0}>
              <span class="empty-icon">${N("folder")}</span>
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
    `}_renderPluginField(e,t,s){const a=t.key,n=this.pluginDrafts[e]||{},i=s.config||{},r=n[a],d=t.description?o`<button
          type="button"
          class="info-dot"
          data-hint=${t.description}
          title=${t.description}
          aria-label=${"About "+(t.label||a)}
        >i</button>`:p,l=o`<span>${t.label||a}${t.optional?o` <em>optional</em>`:p}${d}</span>`;if(t.type==="switch")return o`
        <div class="switch-row compact">
          <div>
            <strong>${t.label||a}${d}</strong>
          </div>
          <label class="switch">
            <input
              type="checkbox"
              data-plugin-field=${a}
              .checked=${!!r}
              aria-label=${t.label||a}
              @change=${c=>this._setPluginDraft(e,a,c.target.checked)}
            >
            <span></span>
          </label>
        </div>
      `;if(t.type==="secret_textarea"){const c=i[a+"__set"]?"Saved secret — leave blank to keep":"Optional secret";return o`
        <label class="field">
          ${l}
          <textarea
            data-plugin-field=${a}
            rows="3"
            placeholder=${c}
            spellcheck="false"
            .value=${String(r??"")}
            @input=${b=>this._setPluginDraft(e,a,b.target.value)}
          ></textarea>
        </label>
      `}if(t.type==="textarea")return o`
        <label class="field">
          ${l}
          <textarea
            data-plugin-field=${a}
            rows="3"
            spellcheck="false"
            .value=${String(r??"")}
            @input=${c=>this._setPluginDraft(e,a,c.target.value)}
          ></textarea>
        </label>
      `;if(t.type==="select")return o`
        <label class="field">
          ${l}
          <select
            data-plugin-field=${a}
            @change=${c=>this._setPluginDraft(e,a,c.target.value)}
          >
            ${(t.options||[]).map(c=>o`<option
                  value=${c.value}
                  .selected=${String(c.value)===String(r??"")}
                >${c.label}</option>`)}
          </select>
        </label>
      `;const u=t.type==="secret"?"password":t.type==="number"?"number":"text",g=t.type==="secret"?i[a+"__set"]?"Saved secret — leave blank to keep":"Optional secret":"",h=t.type==="secret"?"":String(r??"");return o`
      <label class="field">
        ${l}
        <input
          type=${u}
          data-plugin-field=${a}
          .value=${h}
          placeholder=${g}
          spellcheck="false"
          @input=${c=>this._setPluginDraft(e,a,c.target.value)}
        >
      </label>
    `}_renderPluginConfigInner(e){const t=e.id,s=this._busy(`plugin:${t}:test`),a=this._busy(`plugin:${t}:save`),n=this.pluginProbeLines[t];return o`
      <div class="plugin-config-form">
        ${(e.config_schema||[]).map(i=>this._renderPluginField(t,i,e))}
      </div>
      <div class="inline-actions">
        ${(e.config_actions||[]).map(i=>{const r=this._busy(`plugin:${t}:action:${i.id}`);return o`
            <button
              class="btn btn-secondary btn-small"
              type="button"
              data-plugin-action=${i.id}
              ?disabled=${r}
              @click=${()=>this._runPluginAction(t,i.id)}
            >${r?"Sending…":i.label||i.id}</button>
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
    `}_renderPluginRow(e){const t=e.kind==="service",s=e.kind==="model_source",a=e.kind==="tool_source",n=e.kind==="workflow"?"Workflow":e.kind==="importer"?"Importer":t?"Service":s?"Model source":a?"MCP":"Provider",i=e.kind==="workflow"?"refresh":e.kind==="importer"?"file":t?"monitor":s?"download":a?"terminal":"server",r=[e.builtin?"Built-in":e.bundled?"Bundled":"Installed",n,"v"+(e.version||"?")];e.healthy?e.enabled||r.push("Disabled"):r.push("Error");const d=!e.builtin&&!!e.config_schema&&e.config_schema.length>0&&e.id!=="opencode",l=e.kind==="tool_source",u=d&&(e.enabled||l),g=u&&!!this.openPluginPanels[e.id];let h=p;t&&e.enabled&&e.id==="command-review"?h=this._commandReviewStatusLine(e.status):t&&e.enabled?h=this._serviceStatusLine(e.status):a&&(h=this._toolSourceStatusLine(e.status));const c=a?this._probeStatusLine(e.last_probe):p;return o`
      <div
        class="plugin-row ${e.healthy?"":"is-error"} ${e.enabled?"":"is-disabled"}"
        data-plugin-row=${e.id}
      >
        <div class="plugin-head">
          <span class="plugin-icon" aria-hidden="true">${N(i)}</span>
          <div class="plugin-main">
            <div class="plugin-name-row">
              <strong>${e.name}</strong>
              ${r.map(b=>o`<span
                    class="plugin-badge ${b==="Error"?"is-error":b==="Disabled"?"is-muted":""}"
                  >${b}</span>`)}
            </div>
            <p>${e.description||""}</p>
            ${!e.healthy&&e.error?o`<p class="plugin-error">${N("alert")}<span>${e.error}</span></p>`:p}
            ${h}
            ${c}
            ${e.id==="opencode"?o`<button class="link-btn" type="button" data-plugin-settings="1" @click=${this._opencodePluginSettings}>Configure in Settings</button>`:p}
          </div>
          <div class="plugin-actions">
            ${s?o`<button
                  class="btn btn-small btn-secondary"
                  type="button"
                  data-model-browse=${e.id}
                  ?disabled=${!e.enabled}
                  @click=${this._browseModels}
                >Browse</button>`:p}
            ${d&&u?o`<button
                  class="btn btn-small btn-secondary"
                  type="button"
                  data-plugin-expand=${e.id}
                  aria-expanded=${g?"true":"false"}
                  @click=${()=>this._togglePluginPanel(e.id)}
                >${g?"Close":"Configure"}</button>`:p}
            ${e.builtin?p:o`<label class="switch" title="Enable plugin">
                  <input
                    type="checkbox"
                    data-plugin-toggle=${e.id}
                    .checked=${e.enabled}
                    aria-label=${"Enable "+e.name}
                    @change=${b=>{const S=b.target;this._togglePlugin(e.id,S.checked,S)}}
                  >
                  <span></span>
                </label>`}
          </div>
        </div>
        ${d?o`<div class="plugin-config" data-plugin-config-panel=${e.id} ?hidden=${!g}>
              ${g?this._renderPluginConfigInner(e):p}
            </div>`:p}
      </div>
    `}_renderPluginErrorBanner(e,t="pluginErrors"){const s=e.filter(a=>!a.healthy);return o`
      <div class="app-error" id=${t} ?hidden=${s.length===0}>
        ${N("alert")}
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
          >${N(this.pluginsCollapsed?"chevronDown":"chevronUp")}</button>
        </div>

        <div id="pluginsBody" ?hidden=${this.pluginsCollapsed}>
          ${this._renderPluginErrorBanner(e)}

          ${Kr.map(s=>{const a=e.filter(n=>n.kind===s.kind);return o`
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
            >${N("folder")}Plugins folder</button>
            <button
              class="btn btn-small btn-secondary"
              id="pluginsReloadBtn"
              type="button"
              ?disabled=${this._busy("pluginsReload")}
              @click=${this._reloadPlugins}
            >${N("refresh")}Reload plugins</button>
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
          >${N("folder")}Plugins folder</button>
          <button
            class="btn btn-small btn-secondary"
            id="mcpsReloadBtn"
            type="button"
            ?disabled=${this._busy("pluginsReload")}
            @click=${this._reloadPlugins}
          >${N("refresh")}Reload plugins</button>
        </div>
        <p class="hint plugins-hint">
          Drop an MCP plugin folder into <code>plugins/</code> with a <code>plugin.json</code>
          manifest, then press Reload. Plugins are trusted local Python code.
        </p>
      </section>
    `}async _loadDiagnostics(){if(!this.diagnosticsLoading){this.diagnosticsLoading=!0,this.diagnosticsError="";try{this.diagnostics=await m.getDiagnosticsSummary()}catch(e){this.diagnosticsError=e?.message||"Could not load diagnostics."}finally{this.diagnosticsLoading=!1}}}_resetDiagnostics(){this._openConfirm({title:"Reset local diagnostics?",text:"Delete all locally stored diagnostic events. This cannot be undone and does not affect runs or settings.",confirm:"Reset diagnostics",danger:!0,onConfirm:async()=>{const e=await m.resetDiagnostics();this.diagnostics=e,x("Local diagnostics reset.","success")}})}async _exportDiagnostics(){try{const e=await m.exportDiagnostics(),t=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),s=URL.createObjectURL(t),a=document.createElement("a");a.href=s,a.download="handoff-diagnostics.json",document.body.appendChild(a),a.click(),a.remove(),window.setTimeout(()=>URL.revokeObjectURL(s),1e3),x("Diagnostics exported.","success")}catch(e){x(e?.message||"Could not export diagnostics.","error")}}_renderDiagnosticsSection(){const e=this.diagnostics,t=e?.enabled===!0&&this._checked("diagnostics_enabled"),s=e?.totals||{},a=e?.js||{},n=e?.api||{},i=e?.tabs||{},r=e?.sessions||{},d=e?.actions||{},l=e?.timings||{},u=e?.performance,g=e?.privacy||"Stored only on this machine in data/diagnostics.db. No prompts, file contents, request bodies, query strings, or model data are recorded.",h=n.errors_by_status||{},c=Array.from(new Set(["401","404","409","500",...Object.keys(h).sort()])),b=Array.isArray(a.recent)?a.recent:[],S=Array.isArray(n.recent_errors)?n.recent_errors:[],L=Array.isArray(d.recent_failures)?d.recent_failures:[],I=Array.isArray(d.by_name)?d.by_name:[],A=i.views||{},F=i.durations||{},fe=Array.from(new Set([...Object.keys(A),...Object.keys(F)])),T=l.page_load?.latest||null,U=u?.enabled===!0,z=u?.averages||{},Ye=u?.totals?.today||{};return o`
      <section class="card settings-card" id="settings-diagnostics">
        <div class="card-head">
          <div>
            <h2>Diagnostics</h2>
            <p class="muted">Local, opt-in product diagnostics. Nothing is sent off this machine.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-small btn-secondary" type="button" ?disabled=${this.diagnosticsLoading} @click=${()=>this._loadDiagnostics()}>
              ${N("refresh")}Refresh
            </button>
            <button class="btn btn-small btn-secondary" type="button" ?disabled=${!t} @click=${()=>this._exportDiagnostics()}>
              ${N("download")}Export JSON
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
                        <strong>${Number(d.failure||0)} / ${Number(d.total||0)}</strong>
                      </div>
                      <div class="system-row">
                        <span>Sessions</span>
                        <strong>${Number(r.starts||0)} · ${Y(r.avg_ms)} avg</strong>
                      </div>
                    </div>
                    <div class="diag-grid">
                      <div class="diag-block">
                        <h3>JS errors <em>${Number(a.errors||0)} errors · ${Number(a.rejections||0)} rejections</em></h3>
                        <div class="diag-list">
                          ${b.length?b.map(C=>o`
                                <div class="diag-item">
                                  <strong>${C.name||C.kind}</strong>
                                  <span>${C.message||"(no message)"}</span>
                                  <span>${kt(C.ts)} · ${C.kind}</span>
                                </div>
                              `):o`<span class="hint">No JavaScript errors recorded.</span>`}
                        </div>
                      </div>
                      <div class="diag-block">
                        <h3>API errors <em>${Number(n.error_total||0)} total</em></h3>
                        <div class="diag-statuses">
                          ${c.map(C=>o`
                            <span class="diag-status ${Number(h[C]||0)?"is-bad":""}">
                              ${C}: ${Number(h[C]||0)}
                            </span>
                          `)}
                        </div>
                        <div class="diag-list">
                          ${S.length?S.map(C=>o`
                                <div class="diag-item">
                                  <strong>${C.method} ${C.route} → ${C.status}</strong>
                                  <span>${kt(C.ts)}${C.duration_ms!=null?` · ${Y(C.duration_ms)}`:""}</span>
                                </div>
                              `):o`<span class="hint">No API errors recorded.</span>`}
                        </div>
                      </div>
                      <div class="diag-block">
                        <h3>Tab &amp; session usage <em>${Number(r.starts||0)} sessions</em></h3>
                        <div class="diag-row"><span>Completed session time</span><strong>${Y(r.total_ms)}</strong></div>
                        <div class="diag-row"><span>Average session</span><strong>${Y(r.avg_ms)}</strong></div>
                        <div class="diag-list">
                          ${fe.length?fe.map(C=>o`
                                <div class="diag-row">
                                  <span>${C}</span>
                                  <strong>${Number(A[C]||0)} views · ${Y(F[C]?.total_ms)}</strong>
                                </div>
                              `):o`<span class="hint">No tab usage recorded yet.</span>`}
                        </div>
                      </div>
                      <div class="diag-block">
                        <h3>Action failures <em>${Number(d.success||0)} ok · ${Number(d.failure||0)} failed</em></h3>
                        <div class="diag-list">
                          ${I.length?I.map(C=>o`
                                <div class="diag-row">
                                  <span>${C.name}</span>
                                  <strong>${Number(C.failure||0)} failed / ${Number(C.total||0)} · ${Y(C.avg_ms)} avg</strong>
                                </div>
                              `):o`<span class="hint">No actions recorded yet.</span>`}
                        </div>
                        ${L.length?o`
                              <div class="diag-list">
                                ${L.slice(0,6).map(C=>o`
                                  <div class="diag-item">
                                    <strong>${C.name}: ${C.message||"failed"}</strong>
                                    <span>${kt(C.ts)}${C.duration_ms!=null?` · ${Y(C.duration_ms)}`:""}</span>
                                  </div>
                                `)}
                              </div>
                            `:p}
                      </div>
                    </div>
                    <div class="diag-block">
                      <h3>Performance summary timings</h3>
                      <div class="diag-grid" style="margin:0">
                        <div class="diag-row"><span>API requests</span><strong>${Y(l.api?.avg_ms)} avg · ${Y(l.api?.max_ms)} max (${Number(l.api?.count||0)})</strong></div>
                        <div class="diag-row"><span>Client actions</span><strong>${Y(l.actions?.avg_ms)} avg · ${Y(l.actions?.max_ms)} max (${Number(l.actions?.count||0)})</strong></div>
                        <div class="diag-row"><span>Tab dwell</span><strong>${Y(l.tabs?.avg_ms)} avg · ${Y(l.tabs?.max_ms)} max (${Number(l.tabs?.count||0)})</strong></div>
                        <div class="diag-row"><span>Page load</span><strong>${T?`${Y(T.duration_ms)} load · ${Y(T.ttfb_ms)} TTFB · ${Y(T.dom_ms)} DOM`:"—"}</strong></div>
                      </div>
                      ${U?o`
                            <div class="diag-note">
                              Performance sampler: ${u?.running?"running":"not running"} ·
                              ${Number(u?.status?.samples||0)} samples ·
                              today ${Number(Ye.runs||0)} run${Number(Ye.runs||0)===1?"":"s"} ·
                              avg CPU ${z.cpu_pct!=null?Number(z.cpu_pct).toFixed(1)+"%":"—"} ·
                              avg app RAM ${z.rss_bytes!=null?M(z.rss_bytes):"—"} ·
                              avg GPU ${z.gpu_util!=null?Number(z.gpu_util).toFixed(0)+"%":"—"} ·
                              avg KV ${z.kv_cache_pct!=null?Number(z.kv_cache_pct).toFixed(1)+"%":"—"}
                            </div>
                          `:o`<p class="hint">Performance tracking is off. Enable it in Settings → Performance to include sampler timings here.</p>`}
                    </div>
                    <p class="hint">
                      Stored events: ${Number(s.events||0)} · database ${M(Number(s.db_bytes||0))}${s.last_event_at?` · last event ${kt(s.last_event_at)}`:""}
                    </p>
                  `:p:o`<p class="hint">Local diagnostics are off. Enable them above and save settings to start collecting.</p>`}
      </section>
    `}_renderSystemSection(){const e=this.system;let t="—";if(e?.backups){const n=e.backups.runs||0,i=(e.backups.archives||0)+(e.backups.legacy||0);t=`${n} run${n===1?"":"s"} · ${i} snapshot${i===1?"":"s"} · ${M(e.backups.bytes||0)}`}const s=e?.paths?.data||"",a=e?.paths?.backups||"";return o`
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
          >${N("refresh")}Refresh</button>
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
            >${N("copy")}</button>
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
            >${N("copy")}</button>
          </div>
        </label>
      </section>
    `}_renderModal(){const e=this.modal;if(!e)return p;let t="",s="",a=p,n=p;return e.kind==="dirty-leave"||e.kind==="dirty-action"?(t="Unsaved settings",s="You have changes that have not been saved.",a=o`<p class="modal-text">Save them before leaving Settings, discard them, or stay here and keep editing.</p>`,n=o`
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
            @input=${i=>{const r=this.modal;r&&r.kind==="profile-name"&&(this.modal={...r,nameValue:i.target.value})}}
            @keydown=${i=>{i.key==="Enter"&&(i.preventDefault(),this._confirmProfileName())}}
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
            `:p}
        ${e.skipped.length?o`<p class="hint">
              This llama-server build does not support ${e.skipped.join(", ")}; those flags are
              omitted.
            </p>`:p}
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
          ${N("alert")}<span>Files in the snapshot are overwritten. Files created after the snapshot and absent from it are left alone.</span>
        </div>
        <p class="hint">A pre-restore backup is created in <code>data/backups/</code> before anything is written.</p>
        <label class="backup-confirm">
          <input
            type="checkbox"
            id="restoreConfirm"
            .checked=${e.confirmChecked}
            @change=${i=>{const r=this.modal;r&&r.kind==="backup-restore"&&(this.modal={...r,confirmChecked:i.target.checked})}}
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
        @mousedown=${i=>{i.target===i.currentTarget&&this._closeModal()}}
      >
        <div
          class="modal is-active"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modalTitle"
          aria-describedby=${be(s?"modalSub":void 0)}
          tabindex="-1"
        >
          <div class="modal-head">
            <div>
              <h2 id="modalTitle">${t}</h2>
              ${s?o`<p class="modal-sub" id="modalSub">${s}</p>`:p}
            </div>
            <button class="modal-close" type="button" aria-label="Close dialog" @click=${this._closeModal}>
              ${N("x")}
            </button>
          </div>
          <div class="modal-body" id="modalBody">${a}</div>
          <div class="modal-foot">${n}</div>
        </div>
      </div>
    `}render(){const e=this._isDirty(),t=this._engineOptions(),s=this._resolveEngine(t),a=[{id:"settings-engine",label:"Engine"},{id:"settings-workspace",label:"Workspace"},{id:"settings-sandbox",label:"Sandbox & limits"},{id:"settings-data",label:"Data & backups"},{id:"settings-performance",label:"Performance"},{id:"settings-diagnostics",label:"Diagnostics"},{id:"settings-plugins",label:"Plugins"},{id:"settings-mcps",label:"MCPs"},{id:"settings-system",label:"System"}];return o`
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
              ${N("alert")}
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
              ${this.runnerIsDefault?p:o`
                    <div class="app-error" style="background:var(--surface-2);border:1px solid var(--border);color:var(--text);padding:10px 12px;border-radius:8px;">
                      <span>
                        Editing saved runner “${this.runnerOptions.find(n=>n.id===this.runnerId)?.name||this.runnerId}”.
                        Execution settings (engine, models, timeouts, approvals, llama.cpp, working folder) are stored on this runner.
                        Workspace import, backups, plugins, MCPs, performance, and system paths stay global.
                      </span>
                    </div>
                  `}
              ${this.activeSection==="settings-engine"?this._renderEngineSection(t,s):p}
              ${this.activeSection==="settings-workspace"?this._renderWorkspaceSection():p}
              ${this.activeSection==="settings-sandbox"?this._renderSandboxSection():p}
              ${this.activeSection==="settings-data"?this._renderDataSection():p}
              ${this.activeSection==="settings-performance"?this._renderPerformanceSection():p}
              ${this.activeSection==="settings-diagnostics"?this._renderDiagnosticsSection():p}
              ${this.activeSection==="settings-plugins"?this._renderPluginsSection():p}
              ${this.activeSection==="settings-mcps"?this._renderMcpsSection():p}
              ${this.activeSection==="settings-system"?this._renderSystemSection():p}
            </form>
          `:o`<div class="card"><p class="muted">Loading settings…</p></div>`}
      ${this._renderModal()}
    `}};$.styles=Z`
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
  `;k([f()],$.prototype,"schema",2);k([f()],$.prototype,"loaded",2);k([f()],$.prototype,"loadError",2);k([f()],$.prototype,"values",2);k([f()],$.prototype,"meta",2);k([f()],$.prototype,"savedValues",2);k([f()],$.prototype,"detected",2);k([f()],$.prototype,"llama",2);k([f()],$.prototype,"sandbox",2);k([f()],$.prototype,"gpu",2);k([f()],$.prototype,"pluginList",2);k([f()],$.prototype,"pluginErrors",2);k([f()],$.prototype,"system",2);k([f()],$.prototype,"modelProfiles",2);k([f()],$.prototype,"selectedProfile",2);k([f()],$.prototype,"opencodeModels",2);k([f()],$.prototype,"opencodeAuth",2);k([f()],$.prototype,"opencodeTotal",2);k([f()],$.prototype,"opencodeError",2);k([f()],$.prototype,"opencodeLoading",2);k([f()],$.prototype,"apiModels",2);k([f()],$.prototype,"ggufModels",2);k([f()],$.prototype,"installOptions",2);k([f()],$.prototype,"installer",2);k([f()],$.prototype,"llamaVariant",2);k([f()],$.prototype,"llamaInstallOptionsError",2);k([f()],$.prototype,"workspaceImport",2);k([f()],$.prototype,"workspaceRepoUrl",2);k([f()],$.prototype,"workspaceRepoBranch",2);k([f()],$.prototype,"backups",2);k([f()],$.prototype,"backupsError",2);k([f()],$.prototype,"backupsOpen",2);k([f()],$.prototype,"collapsedBackupRuns",2);k([f()],$.prototype,"backupChecks",2);k([f()],$.prototype,"engineCollapsed",2);k([f()],$.prototype,"pluginsCollapsed",2);k([f()],$.prototype,"openPluginPanels",2);k([f()],$.prototype,"pluginDrafts",2);k([f()],$.prototype,"pluginProbeLines",2);k([f()],$.prototype,"pending",2);k([f()],$.prototype,"modal",2);k([f()],$.prototype,"activeSection",2);k([ee({type:String})],$.prototype,"initialSection",2);k([f()],$.prototype,"runnerId",2);k([f()],$.prototype,"runnerOptions",2);k([f()],$.prototype,"runnerIsDefault",2);k([f()],$.prototype,"diagnostics",2);k([f()],$.prototype,"diagnosticsLoading",2);k([f()],$.prototype,"diagnosticsError",2);$=k([te("settings-panel")],$);var Qr=Object.getOwnPropertyDescriptor,Jr=(e,t,s,a)=>{for(var n=a>1?void 0:a?Qr(t,s):t,i=e.length-1,r;i>=0;i--)(r=e[i])&&(n=r(n)||n);return n};let $s=class extends V{render(){return o`<div>SettingsSection – TODO</div>`}};$s.styles=Z`
    :host { display:block; }
  `;$s=Jr([te("settings-section")],$s);var Yr=Object.getOwnPropertyDescriptor,Xr=(e,t,s,a)=>{for(var n=a>1?void 0:a?Yr(t,s):t,i=e.length-1,r;i>=0;i--)(r=e[i])&&(n=r(n)||n);return n};let _s=class extends V{render(){return o``}};_s.styles=Z`
    :host { display:block; }
  `;_s=Xr([te("modal-dialog")],_s);var Zr=Object.defineProperty,eo=Object.getOwnPropertyDescriptor,Ha=(e,t,s,a)=>{for(var n=a>1?void 0:a?eo(t,s):t,i=e.length-1,r;i>=0;i--)(r=e[i])&&(n=(a?r(t,s,n):r(n))||n);return a&&n&&Zr(t,s,n),n};let At=class extends V{constructor(){super(...arguments),this.messages=[],this.nextId=1,this._onSessionExpired=()=>{this.messages=[]},this._onToast=e=>{if(document.documentElement.dataset.sessionExpired==="1")return;const t=e.detail?.message;if(!t)return;const s=["success","error","info"].includes(String(e.detail?.type))?String(e.detail.type):"info",a=this.nextId++,n={id:a,message:String(t),type:s};this.messages=[...this.messages.slice(-3),n],window.setTimeout(()=>{this.messages=this.messages.filter(i=>i.id!==a)},s==="error"?4500:3200)}}connectedCallback(){super.connectedCallback(),window.addEventListener("toast",this._onToast),window.addEventListener("session-expired",this._onSessionExpired)}disconnectedCallback(){window.removeEventListener("toast",this._onToast),window.removeEventListener("session-expired",this._onSessionExpired),super.disconnectedCallback()}render(){return o`
      ${this.messages.map(e=>o`
        <div class="toast is-${e.type}" role=${e.type==="error"?"alert":"status"}>
          <span class="dot" aria-hidden="true"></span>
          <span class="message">${e.message}</span>
        </div>
      `)}
    `}};At.styles=Z`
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
  `;Ha([f()],At.prototype,"messages",2);At=Ha([te("toast-notif")],At);(function(){try{const t=localStorage.getItem("theme"),s=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches,a=t||(s?"dark":"light");document.documentElement.setAttribute("data-theme",a)}catch{}})();En();ki(ue);qn(ue);gi(ue);ue.connect();
