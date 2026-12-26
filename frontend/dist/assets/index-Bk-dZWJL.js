(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var o=globalThis,h=o.ShadowRoot&&(o.ShadyCSS===void 0||o.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,g=Symbol(),ee=new WeakMap,i=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==g)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(h&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=ee.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&ee.set(t,e))}return e}toString(){return this.cssText}},a=e=>new i(typeof e==`string`?e:e+``,void 0,g),e=(e,...t)=>new i(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,g),s=(e,t)=>{if(h)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=o.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},c=h?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return a(t)})(e):e,{is:l,defineProperty:u,getOwnPropertyDescriptor:d,getOwnPropertyNames:f,getOwnPropertySymbols:p,getPrototypeOf:m}=Object,t=globalThis,n=t.trustedTypes,_=n?n.emptyScript:``,r=t.reactiveElementPolyfillSupport,te=(e,t)=>e,ne={toAttribute(e,t){switch(t){case Boolean:e=e?_:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},re=(e,t)=>!l(e,t),v={attribute:!0,type:String,converter:ne,reflect:!1,useDefault:!1,hasChanged:re};Symbol.metadata??=Symbol(`metadata`),t.litPropertyMetadata??=new WeakMap;var ie=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=v){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&u(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??v}static _$Ei(){if(this.hasOwnProperty(te(`elementProperties`)))return;let e=m(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(te(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(te(`properties`))){let e=this.properties,t=[...f(e),...p(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(c(e))}else e!==void 0&&t.push(c(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return s(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?ne:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?ne:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??re)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{(e=this.shouldUpdate(t))?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};ie.elementStyles=[],ie.shadowRootOptions={mode:`open`},ie[te(`elementProperties`)]=new Map,ie[te(`finalized`)]=new Map,r?.({ReactiveElement:ie}),(t.reactiveElementVersions??=[]).push(`2.1.2`);var ae=globalThis,oe=e=>e,se=ae.trustedTypes,ce=se?se.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,le=`$lit$`,ue=`lit$${Math.random().toFixed(9).slice(2)}$`,de=`?`+ue,et=`<${de}>`,tt=document,nt=()=>tt.createComment(``),rt=e=>e===null||typeof e!=`object`&&typeof e!=`function`,it=Array.isArray,at=`[ 	
\f\r]`,ot=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,st=/--!?>/g,ct=/>/g,lt=RegExp(`>|${at}(?:([^\\s"'>=/]+)(${at}*=${at}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,`g`),ut=/'/g,dt=/"/g,en=/^(?:script|style|textarea|title)$/i,y=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),tn=Symbol.for(`lit-noChange`),b=Symbol.for(`lit-nothing`),nn=new WeakMap,rn=tt.createTreeWalker(tt,129);function an(e,t){if(!it(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return ce===void 0?t:ce.createHTML(t)}var on=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=ot;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,(c=o.exec(n))!==null);)u=o.lastIndex,o===ot?c[1]===`!--`?o=st:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=lt):(en.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=lt):o=ct:o===lt?c[0]===`>`?(o=i??ot,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?lt:c[3]===`"`?dt:ut):o===dt||o===ut?o=lt:o===st||o===ct?o=ot:(o=lt,i=void 0);let d=o===lt&&e[t+1].startsWith(`/>`)?` `:``;a+=o===ot?n+et:l>=0?(r.push(s),n.slice(0,l)+le+n.slice(l)+ue+d):n+ue+(l===-2?t:d)}return[an(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},sn=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=on(t,n);if(this.el=e.createElement(l,r),rn.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=rn.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(le)){let t=u[o++],n=i.getAttribute(e).split(ue),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?er:r[1]===`?`?tr:r[1]===`@`?nr:dn}),i.removeAttribute(e)}else e.startsWith(ue)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(en.test(i.tagName)){let e=i.textContent.split(ue),t=e.length-1;if(t>0){i.textContent=se?se.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],nt()),rn.nextNode(),c.push({type:2,index:++a});i.append(e[t],nt())}}}else if(i.nodeType===8){if(i.data===de)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(ue,e+1))!==-1;)c.push({type:7,index:a}),e+=ue.length-1}}a++}}static createElement(e,t){let n=tt.createElement(`template`);return n.innerHTML=e,n}};function cn(e,t,n=e,r){if(t===tn)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=rt(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e))._$AT(e,n,r),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=cn(e,i._$AS(e,t.values),i,r)),t}var ln=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??tt).importNode(t,!0);rn.currentNode=r;let i=rn.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new un(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new rr(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=rn.nextNode(),a++)}return rn.currentNode=tt,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},un=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=b,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=cn(this,e,t),rt(e)?e===b||e==null||e===``?(this._$AH!==b&&this._$AR(),this._$AH=b):e!==this._$AH&&e!==tn&&this._(e):e._$litType$===void 0?e.nodeType===void 0?(e=>it(e)||typeof e?.[Symbol.iterator]==`function`)(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==b&&rt(this._$AH)?this._$AA.nextSibling.data=e:this.T(tt.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=sn.createElement(an(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new ln(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=nn.get(e.strings);return t===void 0&&nn.set(e.strings,t=new sn(e)),t}k(t){it(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(nt()),this.O(nt()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=oe(e).nextSibling;oe(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},dn=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=b,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=b}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=cn(this,e,t,0),(a=!rt(e)||e!==this._$AH&&e!==tn)&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)(s=cn(this,r[n+o],t,o))===tn&&(s=this._$AH[o]),a||=!rt(s)||s!==this._$AH[o],s===b?e=b:e!==b&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===b?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},er=class extends dn{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===b?void 0:e}},tr=class extends dn{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==b)}},nr=class extends dn{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=cn(this,e,t,0)??b)===tn)return;let n=this._$AH,r=e===b&&n!==b||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==b&&(n===b||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},rr=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){cn(this,e)}};(0,ae.litHtmlPolyfillSupport)?.(sn,un),(ae.litHtmlVersions??=[]).push(`3.3.3`);var ir=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new un(t.insertBefore(nt(),e),e,void 0,n??{})}return i._$AI(e),i},ar=globalThis,x=class extends ie{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=ir(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return tn}};x._$litElement$=!0,x.finalized=!0,ar.litElementHydrateSupport?.({LitElement:x}),(0,ar.litElementPolyfillSupport)?.({LitElement:x}),(ar.litElementVersions??=[]).push(`4.2.2`);var S=e=>(t,n)=>{n===void 0?customElements.define(e,t):n.addInitializer(()=>{customElements.define(e,t)})},or={attribute:!0,type:String,converter:ne,reflect:!1,hasChanged:re},sr=(e=or,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function C(e){return(t,n)=>typeof n==`object`?sr(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function w(e){return C({...e,state:!0,attribute:!1})}var cr=e`
  :host { box-sizing: border-box; }
  *, *::before, *::after { box-sizing: inherit; }
`,lr=!1,ur=class extends Error{constructor(e=`Your operator session has expired.`){super(e),this.status=401,this.name=`SessionExpiredError`}};function dr(e){if(lr)return;lr=!0;try{document.documentElement.dataset.sessionExpired=`1`}catch{}let t={message:e||`The operator session is no longer valid. Open the fresh first-run URL printed in the terminal.`};window.dispatchEvent(new CustomEvent(`session-expired`,{detail:t,bubbles:!1}))}var ei=`hr-diagnostics-pending`,ti=150,ni=20,ri=5e3,ii=!1,ai=!1,oi=!1,T=[],si=[],ci,li=!1,ui=!1,di=``,ea=0,ta=``,na=0,ra=!1;function ia(e){return e instanceof Error?{name:e.name||`Error`,message:String(e.message||``)}:e&&typeof e==`object`?{name:String(e.name||`Error`),message:String(e.message||e.reason||``)}:e==null?{name:`Error`,message:``}:{name:`Error`,message:String(e)}}function aa(e){return String(e||``).replace(/[\r\n\t]+/g,` `).replace(/\s+/g,` `).trim().slice(0,300)}function oa(){try{if(!oi||!T.length){localStorage.removeItem(ei);return}localStorage.setItem(ei,JSON.stringify(T.slice(-150)))}catch{}}function E(e){oi?(T.push(e),T.length>ti&&(T=T.slice(-150)),oa()):!ai&&(e.kind===`js_error`||e.kind===`unhandled_rejection`)&&si.length<ni&&si.push(e)}function sa(e=!1){if(!oi||li||ui||!T.length)return;let t=T.splice(0,100);if(!t.length)return;li=!0;let n=JSON.stringify({events:t});fetch(`/api/diagnostics/events`,{method:`POST`,headers:{"Content-Type":`application/json`},body:n,keepalive:e}).then(e=>{e.status===401?(ui=!0,T=[...t,...T].slice(-150),oa(),dr(`Your operator session expired while sending diagnostics.`)):(e.ok||(T=[...t,...T].slice(-150)),oa())}).catch(()=>{T=[...t,...T].slice(-150),oa()}).finally(()=>{li=!1})}function ca(e){let t=!!e;ai=!0,t===oi?t&&sa():t?(oi=!0,ui=!1,function(){try{let e=localStorage.getItem(ei);if(!e)return;let t=JSON.parse(e);Array.isArray(t)&&(T=[...t.filter(e=>e&&typeof e==`object`),...T].slice(-150)),localStorage.removeItem(ei)}catch{try{localStorage.removeItem(ei)}catch{}}}(),si.length&&(T=[...si,...T].slice(-150),si=[]),di=function(){try{let e=new Uint8Array(8);return crypto.getRandomValues(e),Array.from(e,e=>e.toString(16).padStart(2,`0`)).join(``)}catch{return Math.random().toString(16).slice(2,14)}}(),ea=Date.now(),E({kind:`session`,name:`start`,session_id:di}),ta&&(E({kind:`tab_view`,tab:ta,from_tab:``}),na=Date.now()),function(){if(oi&&!ra){ra=!0;try{let e=performance.getEntriesByType(`navigation`),t=e&&e[0];if(!t)return;let n=Number(t.startTime||0);E({kind:`page_load`,duration_ms:Number(t.loadEventEnd||t.domContentLoadedEventEnd||performance.now()-n),ttfb_ms:t.responseStart?Math.max(0,t.responseStart-n):0,dom_ms:t.domContentLoadedEventEnd?Math.max(0,t.domContentLoadedEventEnd-n):0})}catch{}}}(),ci=window.setInterval(()=>sa(),ri),sa()):(oi=!1,ci!=null&&(window.clearInterval(ci),ci=void 0),T=[],si=[],oa(),di=``,na=ea=0,ui=ra=!1)}function la(e){E({kind:`api_request`,method:e.method||`GET`,route:e.path||`/`,status:Number(e.status)||0,duration_ms:Math.max(0,Number(e.duration_ms)||0)})}function D(e,t){let n=``;if(!t.ok&&t.error!=null){let e=ia(t.error);n=aa(e.message||e.name)}E({kind:`action`,name:e,ok:!!t.ok,duration_ms:t.duration_ms==null?void 0:Math.max(0,Number(t.duration_ms)||0),message:n})}async function O(e,t={}){let{body:n,...r}=t,i={...r};n!=null&&(i.body=typeof n==`string`?n:JSON.stringify(n));let a=new Headers(i.headers||{});i.body&&!a.has(`Content-Type`)&&a.set(`Content-Type`,`application/json`),i.headers=a;let o,s=typeof performance<`u`?performance.now():Date.now();try{o=await fetch(e,i)}catch{throw Error(`Could not reach the app server.`)}let c=(typeof performance<`u`?performance.now():Date.now())-s;la({method:String(i.method||`GET`).toUpperCase(),path:e,status:o.status,duration_ms:c});let l={},u=await o.text();if(u)try{l=JSON.parse(u)}catch{l={}}if(!o.ok){if(o.status===401){let e=l?.error||`Your operator session has expired.`;throw dr(e),new ur(e)}throw Error(l?.error||`Request failed (${o.status})`)}return l}function k(e,t){return!t||t==="default"?e:`${e}${e.includes(`?`)?`&`:`?`}runner_id=${encodeURIComponent(t)}`}var A={async logout(){return O(`/api/auth/logout`,{method:`POST`})},async getRunners(){return O(`/api/runners`)},async createRunner(e,t=`default`){return O(`/api/runners`,{method:`POST`,body:{name:e,copy_from:t}})},async renameRunner(e,t){return O(`/api/runners/${encodeURIComponent(e)}`,{method:`PATCH`,body:{name:t}})},async deleteRunner(e){return O(`/api/runners/${encodeURIComponent(e)}`,{method:`DELETE`})},async reorderQueue(e,t){return O(k(`/api/queue/order`,t),{method:`POST`,body:{order:e}})},async setFileEnabled(e,t,n){return O(k(`/api/queue/toggle`,n),{method:`POST`,body:{filename:e,enabled:t}})},async setFileMode(e,t,n,r){return O(k(`/api/queue/mode`,n),{method:`POST`,body:{filename:e,mode:t,...r?.importer?{importer:r.importer}:{},...r?.steps_mode?{steps_mode:r.steps_mode}:{}}})},async setStepParser(e,t,n,r){return A.setFileMode(e,`steps`,n,{...r?{importer:r}:{},steps_mode:t})},async setGithubReadonly(e,t,n){return O(k(`/api/queue/github-readonly`,n),{method:`POST`,body:{filename:e,enabled:t}})},async setHandoffModel(e,t,n=``,r){return O(k(`/api/queue/model`,r),{method:`POST`,body:{filename:e,model:t,engine:n}})},async setStepModel(e,t,n,r=``,i){return O(k(`/api/queue/step-model`,i),{method:`POST`,body:{filename:e,step_key:t,model:n,engine:r}})},async patchQueueFile(e,t,n){return O(k(`/api/queue/files/${encodeURIComponent(e)}`,n),{method:`PATCH`,body:t})},async rescanQueue(e){return O(k(`/api/queue/rescan`,e),{method:`POST`,body:{}})},async createFile(e,t){return O(`/api/files`,{method:`POST`,body:{filename:e,content:t}})},async updateFile(e,t){return O(`/api/files/${encodeURIComponent(e)}`,{method:`PUT`,body:{content:t}})},async getFileContent(e){return O(`/api/files/${encodeURIComponent(e)}/content`)},async deleteFile(e){return O(`/api/files/${encodeURIComponent(e)}`,{method:`DELETE`})},async getQueueFileUsage(e,t){return O(k(`/api/queue/files/${encodeURIComponent(e)}/usage`,t))},async deleteQueueFile(e,t,n=!1){return O(k(`/api/queue/files/${encodeURIComponent(e)}`,t),{method:`DELETE`,body:{delete_file:!!n}})},async runFile(e,t){return O(`/api/run/start`,{method:`POST`,body:{filenames:[e],...t?.stepParser?{step_parser:t.stepParser}:{},...t?.runnerId?{runner_id:t.runnerId}:{}}})},async startRun(e,t){return O(`/api/run/start`,{method:`POST`,body:{...e?{filenames:e}:{},...t?{runner_id:t}:{}}})},async stopRun(){return O(`/api/run/stop`,{method:`POST`})},async retryRun(e,t,n=!1){return O(`/api/run/retry`,{method:`POST`,body:{run_id:e,item_ids:t,whole:!!n}})},async decideApproval(e,t){return O(`/api/run/approval`,{method:`POST`,body:{id:e,decision:t}})},async getRunTasks(e){return O(`/api/runs/${e}/tasks`)},async getTaskOutput(e,t,n=0,r=204800){let i=new URLSearchParams({offset:String(n),limit:String(r)});return O(`/api/runs/${e}/tasks/${encodeURIComponent(t)}/output?${i.toString()}`)},async stopTask(e,t){return O(`/api/runs/${e}/tasks/${encodeURIComponent(t)}/stop`,{method:`POST`,body:{}})},async getSettings(e){let[t,n]=await Promise.all([O(`/api/settings/schema`),O(k(`/api/settings`,e))]);return{schema:t.schema,settings:n.settings,detected:n.detected,llama:n.llama,sandbox:n.sandbox,runner:n.runner}},async saveSettings(e,t){return O(k(`/api/settings`,t),{method:`POST`,body:e})},async getState(e){return O(k(`/api/state`,e))},async getQueue(e){return{items:((await A.getState(e)).files||[]).map(e=>({filename:e.filename,title:e.title||e.filename,enabled:!!e.enabled,position:e.position??0,lastRun:e.last_run?{run_id:e.last_run.run_id,status:e.last_run.status,note:e.last_run.note,finished_at:e.last_run.finished_at}:void 0,changedSinceRun:!!e.changed_since_run,githubReadonly:!!e.github_readonly,mode:e.mode===`steps`?`steps`:`single`,stepsMode:e.mode===`steps`,stepsImporter:e.steps_importer||`markdown-tasks`,stepParser:e.steps_mode||`auto`,runnerId:e.runner_id,model:e.model||``,modelEngine:e.model_engine||``,stepModels:e.step_models&&typeof e.step_models==`object`?e.step_models:{}}))}},async getFileSteps(e,t){let n=t&&t!==`auto`?`?mode=${encodeURIComponent(t)}`:``;return((await O(`/api/files/${encodeURIComponent(e)}/steps${n}`)).tasks||[]).map(e=>({index:e.index,title:e.title,key:e.key,kind:e.kind,completed:!!e.completed,start_line:e.start_line,end_line:e.end_line,section:e.section,excerpt:e.excerpt,action:e.action&&typeof e.action==`object`?e.action:void 0}))},async getRunner(){let e=(await A.getState()).runner;return e?{runs:[{id:String(e.id||0),name:e.name||`Running`,status:e.state||`idle`}]}:{runs:[]}},async getHistory(){return{history:((await O(`/api/history?limit=100`)).runs||[]).map(e=>({id:String(e.id),name:e.runner_name?`${e.runner_name} · ${e.command_template||``}`.trim():e.command_template||``,createdAt:e.started_at||``,status:e.status||e.state||``}))}},async getHistoryRuns(e=100){return O(`/api/history?limit=${Math.max(1,Math.min(500,Math.trunc(e)))}`)},async getHistoryRun(e,t=!1){return O(`/api/history/${e}${t?`?lazy=1`:``}`)},async getHistoryItemLogs(e,t){return O(`/api/history/${e}/items/${t}/logs`)},async deleteHistoryRun(e){return O(`/api/history/${e}`,{method:`DELETE`})},async clearHistoryRuns(){return O(`/api/history`,{method:`DELETE`})},async getModels(){return{models:((await O(`/api/models`)).models||[]).map(e=>({id:e.path||``,name:e.name||``,provider:`local`,enabled:!!e.enabled}))}},async getGgufModels(){return O(`/api/models`)},async getModelSources(){return O(`/api/model-sources`)},async searchModelSource(e,t={}){let n=new URLSearchParams;t.q&&n.set(`q`,t.q),t.sort&&n.set(`sort`,t.sort),t.skip!=null&&n.set(`skip`,String(t.skip)),t.limit!=null&&n.set(`limit`,String(t.limit));let r=n.toString();return O(`/api/model-sources/${encodeURIComponent(e)}/search${r?`?`+r:``}`)},async getModelSourceDetail(e,t){let n=String(t).split(`/`).map(e=>encodeURIComponent(e)).join(`/`);return O(`/api/model-sources/${encodeURIComponent(e)}/models/${n}`)},async downloadModel(e,t,n){return O(`/api/model-sources/${encodeURIComponent(e)}/download`,{method:`POST`,body:{repo_id:t,filename:n}})},async cancelModelDownload(e){return O(`/api/model-sources/${encodeURIComponent(e)}/download/cancel`,{method:`POST`})},async getModelDownloadStatus(e){return O(`/api/model-sources/${encodeURIComponent(e)}/download/status`)},async getModelDownloads(){return O(`/api/downloads`)},async deleteModelDownload(e){return O(`/api/downloads`,{method:`DELETE`,body:{path:e}})},async getPlugins(){return O(`/api/plugins`)},async reloadPlugins(){return O(`/api/plugins/reload`,{method:`POST`})},async enablePlugin(e,t){return O(`/api/plugins/${encodeURIComponent(e)}/enable`,{method:`POST`,body:{enabled:t}})},async savePluginConfig(e,t){return O(`/api/plugins/${encodeURIComponent(e)}/config`,{method:`POST`,body:t})},async runPluginAction(e,t){return O(`/api/plugins/${encodeURIComponent(e)}/action`,{method:`POST`,body:{action:t}})},async testPlugin(e,t){return O(`/api/plugins/${encodeURIComponent(e)}/test`,{method:`POST`,body:t})},async previewImporter(e,t){return O(`/api/importers/${encodeURIComponent(e)}/preview`,{method:`POST`,body:t})},async addImporter(e,t){return O(`/api/importers/${encodeURIComponent(e)}/add`,{method:`POST`,body:t})},async addImporterSubsteps(e,t){return O(`/api/importers/${encodeURIComponent(e)}/add-substeps`,{method:`POST`,body:t})},async fetchImporter(e,t){return O(`/api/importers/${encodeURIComponent(e)}/fetch`,{method:`POST`,body:{url:t}})},async getModelProfiles(){return O(`/api/model-profiles`)},async saveModelProfile(e,t){return O(`/api/model-profiles`,{method:`POST`,body:{name:e,profile:t}})},async deleteModelProfile(e){return O(`/api/model-profiles/${encodeURIComponent(e)}`,{method:`DELETE`})},async getOpenCodeModels(e=!1){let t,n=typeof performance<`u`?performance.now():Date.now();try{t=await fetch(`/api/opencode/models`+(e?`?refresh=1`:``))}catch{throw Error(`Could not reach the app server.`)}la({method:`GET`,path:`/api/opencode/models`,status:t.status,duration_ms:(typeof performance<`u`?performance.now():Date.now())-n});let r={};try{r=await t.json()}catch{r={}}if(t.status===401){let e=r?.error||`Your operator session has expired.`;throw dr(e),new ur(e)}if(!t.ok&&!r.error)throw Error(r?.error||`Request failed (${t.status})`);return r},async getLocalApiModels(e,t){return O(`/api/localapi/models`,{method:`POST`,body:{base_url:e,api_key:t}})},async getLlamaStatus(){return O(`/api/llama/status`)},async previewLlamaCommand(e){return O(`/api/llama/preview`,{method:`POST`,body:e})},async llamaStart(e){return O(`/api/llama/start`,{method:`POST`,body:{model_path:e}})},async llamaStop(){return O(`/api/llama/stop`,{method:`POST`})},async getLlamaInstallOptions(e=!1){return O(`/api/llama/install-options`+(e?`?refresh=1`:``))},async getLlamaInstallStatus(){return O(`/api/llama/install/status`)},async startLlamaInstall(e){return O(`/api/llama/install`,{method:`POST`,body:{variant:e}})},async cancelLlamaInstall(){return O(`/api/llama/install/cancel`,{method:`POST`})},async getWorkspaceImport(){return O(`/api/workspace/import`)},async startWorkspaceImport(e,t){return O(`/api/workspace/import`,{method:`POST`,body:{url:e,branch:t}})},async cancelWorkspaceImport(){return O(`/api/workspace/import/cancel`,{method:`POST`})},async restoreWorkspaceImportBackup(e){return O(`/api/workspace/import/restore`,{method:`POST`,body:{path:e}})},async deleteWorkspaceImportBackup(e){return O(`/api/workspace/import/delete`,{method:`POST`,body:{path:e}})},async getBackups(){return O(`/api/backups`)},async deleteBackups(e,t){let n={method:`DELETE`};return t&&(n.body={snapshots:t}),O(`/api/backups/${encodeURIComponent(e)}`,n)},async pruneBackups(){return O(`/api/backups/prune`,{method:`POST`})},async restoreBackup(e,t){return O(`/api/backups/${encodeURIComponent(e)}/restore`,{method:`POST`,body:{snapshot:t,confirm:!0}})},async getSystem(){return O(`/api/system`)},async getSettingsValues(e){return(await O(k(`/api/settings`,e))).settings||{}},async getPerformanceSummary(e={}){return O(`/api/performance/summary`+(e.light?`?light=1`:``))},async getPerformanceSeries(e=900,t=60){return O(`/api/performance/series?${new URLSearchParams({seconds:String(e),points:String(t)}).toString()}`)},async getPerformanceHistory(e=14,t=50,n=0){let r=new URLSearchParams({days:String(e),limit:String(t)});return n>0&&r.set(`offset`,String(n)),O(`/api/performance/history?${r.toString()}`)},async getPerformanceModels(e=30){return O(`/api/performance/models?days=${encodeURIComponent(String(e))}`)},async resetPerformance(){return O(`/api/performance/reset`,{method:`POST`})},async exportPerformance(){return O(`/api/performance/export`)},async getDiagnosticsSummary(){return O(`/api/diagnostics/summary`)},async resetDiagnostics(){return O(`/api/diagnostics/reset`,{method:`POST`,body:{}})},async exportDiagnostics(){return O(`/api/diagnostics/export`)}},ua=[`snapshot`,`status`,`approval`,`review`,`tool`,`context`,`item`,`log`,`log_partial`,`run`,`task_spawned`,`task_status`,`task_exit`,`task_output`,`llama`,`llama_log`,`llama_install`,`workspace_import`,`model_download`,`service`,`perf`,`alert`];function da(e){if(!e)return null;try{return JSON.parse(e)}catch{return e}}var eo=new class{constructor(e=`/api/run/stream`){this.handlers=new Map,this.statusHandlers=new Set,this.status=`idle`,this.reconnectAttempts=0,this.shouldConnect=!1,this.url=e}getStatus(){return this.status}connect(){this.shouldConnect=!0,this.source||this._open()}disconnect(){if(this.shouldConnect=!1,this.reconnectTimer!=null&&(window.clearTimeout(this.reconnectTimer),this.reconnectTimer=void 0),this.reconnectAttempts=0,this.source){let e=this.source;this.source=void 0,e.close()}this._setStatus(`disconnected`)}close(){this.disconnect()}reconnect(){if(this.reconnectTimer!=null&&(window.clearTimeout(this.reconnectTimer),this.reconnectTimer=void 0),this.source){let e=this.source;this.source=void 0,e.close()}this.reconnectAttempts=0,this.shouldConnect=!0,this._open()}on(e,t){let n=this.handlers.get(e);return n||(n=new Set,this.handlers.set(e,n)),n.add(t),()=>{let n=this.handlers.get(e);n&&(n.delete(t),n.size===0&&this.handlers.delete(e))}}onStatus(e){return this.statusHandlers.add(e),e(this.status),()=>{this.statusHandlers.delete(e)}}_setStatus(e){if(this.status!==e){this.status=e;for(let t of[...this.statusHandlers])try{t(e)}catch(e){console.error(`SSE status handler failed`,e)}}}_open(){if(typeof EventSource>`u`){this._setStatus(`disconnected`);return}this._setStatus(`connecting`);let e;try{e=new EventSource(this.url)}catch{this._setStatus(`disconnected`),this._scheduleReconnect();return}this.source=e,e.onopen=()=>{this.source===e&&(this.reconnectAttempts=0,this._setStatus(`connected`))},e.onerror=()=>{this.source===e&&(this._setStatus(`disconnected`),e.readyState===EventSource.CLOSED&&(this.source=void 0,e.close(),this._checkSession(),this._scheduleReconnect()))};for(let t of ua)e.addEventListener(t,n=>{this.source===e&&this._dispatch(t,da(String(n.data??``)))});e.onmessage=t=>{this.source===e&&this._dispatch(`message`,da(String(t.data??``)))}}async _checkSession(){try{(await fetch(`/api/state`,{method:`HEAD`,cache:`no-store`})).status===401&&dr()}catch{}}_scheduleReconnect(){if(!this.shouldConnect||this.reconnectTimer!=null)return;let e=Math.min(3e4,1e3*2**Math.min(this.reconnectAttempts,5));this.reconnectAttempts+=1,this.reconnectTimer=window.setTimeout(()=>{this.reconnectTimer=void 0,this.shouldConnect&&!this.source&&this._open()},e)}_dispatch(e,t){let n=this.handlers.get(e);if(n)for(let r of[...n])try{r(t)}catch(t){console.error(`SSE handler for ${e} failed`,t)}window.dispatchEvent(new CustomEvent(`app-sse`,{detail:{event:e,data:t},bubbles:!1}))}}(`/api/run/stream`),to=class{constructor(e){this.listeners=new Set,this.current=e}get(){return this.current}set(e){let t=typeof e==`function`?e(this.current):e;Object.is(t,this.current)||(this.current=t,this._notify())}patch(e){this.set({...this.current,...e})}reset(e){this.set(e)}subscribe(e){return this.listeners.add(e),()=>{this.listeners.delete(e)}}_notify(){for(let e of[...this.listeners])try{e(this.current)}catch(e){console.error(`Store listener failed`,e)}}};function no(e){return new to(e)}var j=e=>{let t=Number(e)||0;return t<1024?t+` B`:t<1048576?(t/1024).toFixed(1)+` KB`:t<0x40000000?(t/1048576).toFixed(1)+` MB`:t<0x10000000000?(t/0x40000000).toFixed(1)+` GB`:(t/0x10000000000).toFixed(1)+` TB`},ro=e=>{if(!e)return`—`;let t=new Date(e);if(Number.isNaN(t.getTime()))return`—`;let n=(Date.now()-t.getTime())/1e3;if(n<45)return`just now`;if(n<3600)return Math.max(1,Math.round(n/60))+`m ago`;if(n<86400)return Math.round(n/3600)+`h ago`;if(n<604800)return Math.round(n/86400)+`d ago`;let r={month:`short`,day:`numeric`};return t.getFullYear()!==new Date().getFullYear()&&(r.year=`numeric`),t.toLocaleDateString(void 0,r)},io=e=>{if(!e)return`—`;let t=new Date(e);return Number.isNaN(t.getTime())?`—`:t.toLocaleString([],{month:`short`,day:`numeric`,hour:`numeric`,minute:`2-digit`})},ao=e=>e&&String(e).split(`/`).pop()||``,oo=e=>{if(e==null||Number.isNaN(Number(e)))return`—`;let t=Math.max(0,Math.round(Number(e)/1e3));if(t<60)return t+`s`;let n=Math.floor(t/60);return n<60?n+`m `+t%60+`s`:Math.floor(n/60)+`h `+t%60+`m`},so=e=>{let t=Math.max(0,Math.round(Number(e)));return t>=1e6?(t/1e6).toFixed(1).replace(/\.0$/,``)+`m`:t>=1e3?(t/1e3).toFixed(1).replace(/\.0$/,``)+`k`:String(t)},co=e=>{if(e==null||!Number.isFinite(Number(e)))return`00:00`;let t=Math.floor(Math.max(0,Number(e))/1e3),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return(n?String(n).padStart(2,`0`)+`:`:``)+String(r).padStart(2,`0`)+`:`+String(i).padStart(2,`0`)},lo={runs:[],loaded:!1,loading:!1,loadingMore:!1,error:null,limit:50,filter:``,status:`all`,detail:null,detailRunId:null,detailLoading:!1,detailError:null,itemLogs:{},itemLogsLoading:{},itemLogsError:{},deletingRunId:null,clearing:!1,lastError:null},M=no(lo);function uo(e,t){return`${e}:${t}`}function es(e=M.get()){return e.runs.length>=e.limit&&e.limit<500&&e.runs.length>=50}function ts(e){if(!e||!e.started_at)return null;let t=new Date(e.started_at).getTime(),n=e.finished_at?new Date(e.finished_at).getTime():Date.now();return Number.isNaN(t)||Number.isNaN(n)?null:Math.max(0,n-t)}function ns(e,t=`all`,n=``){let r=n.trim().toLowerCase();return e.filter(e=>t!==`all`&&e.status!==t?!1:function(e,t){return!t||[String(e.id),e.status,e.engine||``,e.command_template||``,io(e.started_at),...(e.items||[]).flatMap(e=>[e.filename,e.note||``])].join(` `).toLowerCase().includes(t)}(e,r))}function rs(e){return{all:e.length,success:e.filter(e=>e.status===`success`).length,failed:e.filter(e=>e.status===`failed`).length,cancelled:e.filter(e=>e.status===`cancelled`).length}}var is=0,as=0;async function os(e={}){let t=M.get(),n=Math.max(1,Math.min(500,Math.trunc(e.limit??t.limit)||50)),r=++is;M.patch({loading:!0,error:null,limit:n});try{let e=await A.getHistoryRuns(n);return r===is&&(M.patch({runs:Array.isArray(e?.runs)?e.runs:[],loaded:!0,loading:!1,loadingMore:!1,error:null}),!0)}catch(e){return r===is&&M.patch({loaded:!0,loading:!1,loadingMore:!1,error:e?.message||`Could not load history.`}),!1}}function ss(){as+=1,M.patch({detail:null,detailRunId:null,detailLoading:!1,detailError:null})}var N=null;function cs(){if(N){N.timer!=null&&window.clearTimeout(N.timer);for(let e of N.offs)try{e()}catch{}N=null}}var P={loadHistory:os,loadMoreHistory:async function(){let e=M.get();if(e.loading||e.loadingMore||!es(e))return!1;let t=Math.min(500,e.limit+50),n=++is;M.patch({loadingMore:!0,error:null});try{let e=await A.getHistoryRuns(t);return n===is&&(M.patch({runs:Array.isArray(e?.runs)?e.runs:[],limit:t,loadingMore:!1,loaded:!0,error:null}),!0)}catch(e){return n===is&&M.patch({loadingMore:!1,error:e?.message||`Could not load more history.`}),!1}},loadRunDetail:async function(e,t={}){let n=t.lazy!==!1,r=++as;M.patch({detailRunId:e,detailLoading:!0,detailError:null,detail:null});try{let t=await A.getHistoryRun(e,n);if(r!==as)return null;let i=t?.run||null;return M.patch({detail:i,detailRunId:e,detailLoading:!1,detailError:null}),i}catch(t){return r===as&&M.patch({detail:null,detailRunId:e,detailLoading:!1,detailError:t?.message||`Could not load the run.`}),null}},closeRunDetail:ss,loadItemLogs:async function(e,t,n={}){let r=uo(e,t),i=M.get();if(!n.force&&(i.itemLogs[r]||i.itemLogsLoading[r]))return i.itemLogs[r]??null;M.patch({itemLogsLoading:{...i.itemLogsLoading,[r]:!0},itemLogsError:{...i.itemLogsError,[r]:null}});try{let n=await A.getHistoryItemLogs(e,t),i=Array.isArray(n?.logs)?n.logs:[],a=M.get();return M.patch({itemLogs:{...a.itemLogs,[r]:i},itemLogsLoading:{...a.itemLogsLoading,[r]:!1},itemLogsError:{...a.itemLogsError,[r]:null}}),i}catch(e){let t=M.get();return M.patch({itemLogsLoading:{...t.itemLogsLoading,[r]:!1},itemLogsError:{...t.itemLogsError,[r]:e?.message||`Could not load output.`}}),null}},getFullRun:async function(e){try{return(await A.getHistoryRun(e,!1))?.run||null}catch(e){return M.patch({lastError:e?.message||`Could not load the run.`}),null}},deleteRun:async function(e){if(M.get().deletingRunId!=null)return!1;let t=Date.now();M.patch({deletingRunId:e,lastError:null});try{await A.deleteHistoryRun(e);let n=M.get();return M.patch({runs:n.runs.filter(t=>t.id!==e),deletingRunId:null,lastError:null}),n.detailRunId===e&&ss(),D(`delete_run`,{ok:!0,duration_ms:Date.now()-t}),!0}catch(e){return D(`delete_run`,{ok:!1,duration_ms:Date.now()-t,error:e}),M.patch({deletingRunId:null,lastError:e?.message||`Could not delete the run.`}),!1}},clearHistory:async function(){if(M.get().clearing)return!1;let e=Date.now();M.patch({clearing:!0,lastError:null});try{return await A.clearHistoryRuns(),ss(),M.patch({runs:[],limit:50,loaded:!0,loading:!1,loadingMore:!1,clearing:!1,error:null,lastError:null}),D(`clear_history`,{ok:!0,duration_ms:Date.now()-e}),!0}catch(t){return D(`clear_history`,{ok:!1,duration_ms:Date.now()-e,error:t}),M.patch({clearing:!1,lastError:t?.message||`Could not clear history.`}),!1}},setFilter:function(e){M.patch({filter:e})},setStatus:function(e){M.patch({status:e})},clearFilters:function(){M.patch({filter:``,status:`all`})}},ls={localModels:[],localDirs:[],selectedModelPath:``,localLoading:!1,localLoaded:!1,localError:null,localSearch:``,localSort:`name`,sources:[],sourcesLoading:!1,sourcesLoaded:!1,sourcesError:null,sourceId:``,sourceSignature:``,query:``,sort:`downloads`,skip:0,results:[],hasMore:!1,searchLoading:!1,searchError:null,browserLoaded:!1,quantizationFilter:``,fitsGpuFilter:``,detail:null,detailRepo:``,detailLoading:!1,detailError:null,download:{},downloadLoading:!1,downloadError:null,downloads:[],downloadsLoaded:!1,downloadsLoading:!1,downloadsError:null,modelPlugins:[],pluginsLoaded:!1,pluginsLoading:!1,pluginsError:null,lastError:null},F=no(ls);function us(e=F.get()){return e.sources.find(t=>t.id===e.sourceId)||null}function I(e){return[`resolving`,`downloading`,`verifying`,`cancelling`].includes(String(e?.state||``))}function ds(e){return I(e)||[`done`,`error`,`cancelled`].includes(String(e?.state||``))}function ec(e){let t=String(e?.id||e?.name||``).match(/(?:IQ|Q)\d+(?:_[A-Z0-9]+)+/i);return t?t[0].toUpperCase():``}function tc(e=F.get()){let t=e.localSearch.trim().toLowerCase(),n=[...e.localModels.filter(e=>!t||String(e.name||``).toLowerCase().includes(t)||String(e.path||``).toLowerCase().includes(t))];return e.localSort===`size-asc`?n.sort((e,t)=>Number(e.size||0)-Number(t.size||0)):e.localSort===`size-desc`?n.sort((e,t)=>Number(t.size||0)-Number(e.size||0)):n.sort((e,t)=>String(e.name||``).localeCompare(String(t.name||``))),n}function nc(e=F.get()){let t=e.query.trim().toLowerCase();return e.results.filter(n=>{let r=String(n.id||n.name||``).toLowerCase();return!(t&&!r.includes(t)||e.quantizationFilter&&ec(n)!==e.quantizationFilter||e.fitsGpuFilter&&String(!!(n?.size&&Number(n.size)<8589934592))!==String(e.fitsGpuFilter))})}function rc(e=[]){let t=new Set,n=[];for(let r of e||[])if(r.is_mmproj)n.push({...r,groupSize:Number(r.size||0),groupFiles:[r]});else if(r.split&&r.shard){let i=r.shard.prefix+`-`+r.shard.count;if(t.has(i))continue;t.add(i);let a=(e||[]).filter(e=>e.split&&e.shard&&e.shard.prefix===r.shard.prefix&&e.shard.count===r.shard.count);n.push({...r,groupSize:a.reduce((e,t)=>e+Number(t.size||0),0),groupFiles:a})}else n.push({...r,groupSize:Number(r.size||0),groupFiles:[r]});return n}var ic=0,ac=0,oc=0,sc=0;async function cc(){let e=++ic;F.patch({localLoading:!0,localError:null});try{let t=await A.getGgufModels();return e===ic&&(F.patch({localModels:Array.isArray(t?.models)?t.models:[],localDirs:Array.isArray(t?.dirs)?t.dirs:[],selectedModelPath:String(t?.selected||``),localLoaded:!0,localLoading:!1,localError:null}),!0)}catch(t){return e===ic&&F.patch({localLoaded:!0,localLoading:!1,localError:t?.message||`Could not load local models.`}),!1}}async function lc(){let e=++ac;F.patch({sourcesLoading:!0,sourcesError:null});try{let t=await A.getModelSources();if(e!==ac)return!1;let n=Array.isArray(t?.sources)?t.sources:[],r=F.get(),i=n.map(e=>e.id).join(`,`),a=i!==r.sourceSignature,o=n.some(e=>e.id===r.sourceId),s={sources:n,sourcesLoaded:!0,sourcesLoading:!1,sourcesError:null,sourceId:o?r.sourceId:n[0]?.id||``,sourceSignature:i};return t?.download&&(s.download=t.download),(a||!o)&&(s.results=[],s.skip=0,s.hasMore=!1,s.detail=null,s.detailRepo=``,s.detailLoading=!1,s.detailError=null,s.searchError=null,s.searchLoading=!1,s.browserLoaded=!1),F.patch(s),!0}catch(t){return e===ac&&F.patch({sources:[],sourcesLoaded:!0,sourcesLoading:!1,sourcesError:t?.message||`Could not load model sources.`,sourceId:``,sourceSignature:``,results:[],skip:0,hasMore:!1,detail:null,detailRepo:``,detailLoading:!1,detailError:null,searchError:null,searchLoading:!1,browserLoaded:!1}),!1}}async function uc(e={}){let t=e.reset!==!1,n=F.get(),r=n.sourceId;if(!r)return!1;let i=e.query===void 0?n.query:e.query,a=e.sort===void 0?n.sort:e.sort,o=t?0:n.skip,s=e.limit??30,c=++oc;F.patch({...t?{query:i,sort:a}:{},searchLoading:!0,searchError:null,...t?{results:[],skip:0,hasMore:!1,detail:null,detailRepo:``,detailLoading:!1,detailError:null}:{}});try{let e=await A.searchModelSource(r,{q:i,sort:a,skip:o,limit:s});if(c!==oc)return!1;let n=Array.isArray(e?.models)?e.models:[],l=F.get();return F.patch({results:t?n:[...l.results,...n],hasMore:!!e?.has_more,skip:o+n.length,searchLoading:!1,browserLoaded:!0,searchError:null}),!0}catch(e){return c===oc&&F.patch({searchLoading:!1,browserLoaded:!0,searchError:e?.message||`Could not search models.`,...t?{results:[],hasMore:!1,skip:0}:{}}),!1}}async function dc(){F.patch({downloadsLoading:!0,downloadsError:null});try{let e=await A.getModelDownloads(),t=Array.isArray(e?.downloads)?e.downloads:[];return F.patch({downloads:t,downloadsLoaded:!0,downloadsLoading:!1,downloadsError:null,...e?.active?{download:e.active}:{}}),!0}catch(e){return F.patch({downloadsLoaded:!0,downloadsLoading:!1,downloadsError:e?.message||`Could not load saved downloads.`}),!1}}async function el(){F.patch({pluginsLoading:!0,pluginsError:null});try{let e=await A.getPlugins(),t=Array.isArray(e?.plugins)?e.plugins:[];return F.patch({modelPlugins:t.filter(e=>e.kind===`model_source`),pluginsLoaded:!0,pluginsLoading:!1,pluginsError:null}),!0}catch(e){return F.patch({pluginsLoaded:!0,pluginsLoading:!1,pluginsError:e?.message||`Could not load model source plugins.`}),!1}}var tl=1e3;function nl(e){return[`done`,`error`,`cancelled`].includes(String(e||``))}function rl(e=F.get()){return String(e.download?.source_id||e.sourceId||e.sources[0]?.id||``)}function il(e){if(!e||typeof e!=`object`)return;let t=F.get().download||{},n=String(e.state||``),r=String(t.state||``),i=!!e.started_at&&String(e.started_at||``)===String(t.started_at||``)&&String(e.source_id||``)===String(t.source_id||``)&&String(e.repo||``)===String(t.repo||``)&&String(e.file||``)===String(t.file||``);if(I(e)&&nl(r)&&i)return;let a=n===`done`&&!!e.path&&e.path!==t.path,o=I(t);F.patch({download:e,downloadLoading:!1,downloadError:n===`error`?e.message||`Download failed.`:null}),a&&cc(),nl(n)?(sl(),dc()):I(e)||(sl(),o&&dc())}var al,ol=!1;function sl(){al!==void 0&&(window.clearInterval(al),al=void 0)}function cl(){al===void 0&&(typeof document<`u`&&document.hidden||I(F.get().download)&&(al=window.setInterval(()=>{ll()},tl)))}async function ll(){if(ol)return!1;let e=F.get();if(typeof document<`u`&&document.hidden||!I(e.download))return sl(),!1;let t=rl(e);if(!t)return!1;ol=!0;try{return il(await A.getModelDownloadStatus(t)),I(F.get().download)||sl(),!0}catch{return!1}finally{ol=!1}}async function ul(){if(typeof document<`u`&&document.hidden){sl();return}let e=F.get();I(e.download)&&rl(e)&&await ll(),await dc(),I(F.get().download)?cl():sl()}async function dl(e,t,n){let r=F.get(),i=n||r.sourceId;if(!i)return F.patch({downloadError:`Choose a model source first.`}),null;if(r.downloadLoading||I(r.download))return F.patch({downloadError:`A model download is already in progress.`}),null;let a=Date.now();F.patch({downloadLoading:!0,downloadError:null,lastError:null});try{let n=await A.downloadModel(i,e,t);return F.patch({download:n||{},downloadLoading:!1,downloadError:null}),I(n)&&eu&&eu.client.getStatus()!==`connected`&&(ll(),cl()),D(`model_download`,{ok:!0,duration_ms:Date.now()-a}),n||null}catch(e){return D(`model_download`,{ok:!1,duration_ms:Date.now()-a,error:e}),F.patch({downloadLoading:!1,downloadError:e?.message||`Could not start model download.`}),null}}var eu=null,tu=null;function nu(){if(eu){sl(),tu&&typeof document<`u`&&document.removeEventListener(`visibilitychange`,tu),tu=null;for(let e of eu.offs)try{e()}catch{}eu=null}}var L={loadLocalModels:cc,loadModelSources:lc,loadModelsTab:async function(e={}){e.force&&F.patch({browserLoaded:!1,results:[],skip:0,hasMore:!1,detail:null,detailRepo:``,detailLoading:!1,detailError:null,searchError:null,localLoaded:!1});let[t,n]=await Promise.all([lc(),cc(),dc(),el()]),r=F.get();return r.sources.length&&(e.force||!r.browserLoaded)&&!r.searchLoading&&await uc({reset:!0}),{sourcesOk:t,localOk:n}},searchModels:uc,loadMoreModels:async function(){let e=F.get();return!e.hasMore||e.searchLoading||!e.sourceId?!1:uc({reset:!1})},selectSource:async function(e){let t=F.get();return!t.sources.some(t=>t.id===e)||t.sourceId===e?!1:(F.patch({sourceId:e,results:[],skip:0,hasMore:!1,detail:null,detailRepo:``,detailLoading:!1,detailError:null,searchError:null,browserLoaded:!1}),uc({reset:!0}))},openModelDetail:async function(e){let t=F.get().sourceId;if(!t||!e)return null;let n=++sc;F.patch({detailRepo:e,detailLoading:!0,detailError:null,detail:null});try{let r=await A.getModelSourceDetail(t,e);return n===sc?(F.patch({detail:r||null,detailRepo:e,detailLoading:!1,detailError:null}),r||null):null}catch(e){return n===sc&&F.patch({detail:null,detailLoading:!1,detailError:e?.message||`Could not load model files.`}),null}},closeModelDetail:function(){sc+=1,F.patch({detail:null,detailRepo:``,detailLoading:!1,detailError:null})},setQuery:function(e){F.patch({query:e})},setSort:function(e){F.patch({sort:e})},setQuantizationFilter:function(e){F.patch({quantizationFilter:e})},setFitsGpuFilter:function(e){F.patch({fitsGpuFilter:e})},setLocalSearch:function(e){F.patch({localSearch:e})},setLocalSort:function(e){F.patch({localSort:e})},startModelDownload:dl,cancelModelDownload:async function(){let e=F.get(),t=e.download?.source_id||e.sourceId;if(!t)return null;let n=Date.now();try{let r=await A.cancelModelDownload(t);return F.patch({download:r||e.download,downloadError:null}),D(`model_download_cancel`,{ok:!0,duration_ms:Date.now()-n}),r||null}catch(e){return D(`model_download_cancel`,{ok:!1,duration_ms:Date.now()-n,error:e}),F.patch({downloadError:e?.message||`Could not cancel the download.`}),null}},selectModelPath:async function(e){let t=F.get().selectedModelPath,n=Date.now();F.patch({selectedModelPath:e,lastError:null});try{return await A.saveSettings({model_path:e}),await cc(),D(`select_model`,{ok:!0,duration_ms:Date.now()-n}),!0}catch(e){return D(`select_model`,{ok:!1,duration_ms:Date.now()-n,error:e}),F.patch({selectedModelPath:t,lastError:e?.message||`Could not select the model.`}),!1}},loadDownloads:dc,deleteDownload:async function(e){let t=Date.now();try{return await A.deleteModelDownload(e),await dc(),D(`delete_download`,{ok:!0,duration_ms:Date.now()-t}),!0}catch(e){return D(`delete_download`,{ok:!1,duration_ms:Date.now()-t,error:e}),F.patch({downloadsError:e?.message||`Could not delete the download.`}),!1}},resumeDownload:async function(e){let t=String(e.repo||``);if(!t)return F.patch({downloadError:`This download record has no repository.`}),null;let n=e.primary&&String(e.primary).split(/[\\/]/).pop()||``,r=Array.isArray(e.files)?e.files.map(String):[],i=n&&r.includes(n)?n:n||r[0]||``;return i?dl(t,i,String(e.source_id||``)||void 0):(F.patch({downloadError:`This download record has no file to resume.`}),null)},loadModelPlugins:el,setModelSourceEnabled:async function(e,t){let n=Date.now();try{return await A.enablePlugin(e,t),await Promise.all([el(),lc()]),await dc(),t&&F.get().sources.length&&await uc({reset:!0}),D(`toggle_model_source`,{ok:!0,duration_ms:Date.now()-n}),!0}catch(e){return D(`toggle_model_source`,{ok:!1,duration_ms:Date.now()-n,error:e}),F.patch({pluginsError:e?.message||`Could not update the model source.`}),!1}}},R={filesByRunner:new Map,activeRunnerId:`default`,loading:!1,error:null,privateListeners:[],subscribe(e){return this.privateListeners.push(e),()=>{this.privateListeners=this.privateListeners.filter(t=>t!==e)}},setLoading(e){this.loading=e,this.privateListeners.forEach(e=>e())},setError(e){this.error=e,this.privateListeners.forEach(e=>e())},setFiles(e,t=`default`){this.filesByRunner.set(t,e),this.privateListeners.forEach(e=>e())},getFiles(e){let t=e??this.activeRunnerId;return this.filesByRunner.get(t)??[]},setActiveRunner(e){this.activeRunnerId=e,this.privateListeners.forEach(e=>e())}},ru={connection:`idle`,state:`idle`,lifecycle:`idle`,operation:null,run:null,logs:[],partialLines:{},currentItemId:null,pendingApproval:null,pendingReview:null,commandReview:null,tasks:[],taskOutputs:{},context:null,toolItemId:null,toolEvent:null,seenSnapshot:!1,lastActiveItemId:null,busy:{},lastError:null},z=no(ru),B=z;function iu(e,t){let n=z.get();!!n.busy[e]!==t&&z.patch({busy:{...n.busy,[e]:t}})}function au(e){return e.length>4e3?e.slice(-4e3):e}function ou(e,t=`info`){typeof window<`u`&&window.dispatchEvent(new CustomEvent(`toast`,{detail:{message:e,type:t},bubbles:!0,composed:!0}))}function su(e,t){let n=e.pendingApproval?e.pendingApproval.id:null;return{pendingApproval:t,pendingReview:(t?t.id:null)===n?e.pendingReview:null}}function cu(e,t={}){if(!e)return;let n=z.get(),r=n.run?n.run.id:null,i=String(e.state||`idle`),a=e.run??null,o=a?a.id:null,s=!!(a&&r!==null&&o!==r)||!!(a&&r===null),c=i===`running`&&!!a&&r!==o,l=Array.isArray(e.tasks)?e.tasks:n.tasks,u=n.logs,d=n.partialLines;t.rebuildLogs?(u=au(Array.isArray(e.logs)?e.logs:[]),d={}):(c||s&&i===`running`)&&(u=[],d={}),!t.rebuildLogs&&u.length===0&&Array.isArray(e.logs)&&e.logs.length&&(u=au(e.logs)),i===`idle`&&(d={});let f=su(n,e.pending_approval??null);z.set({...n,state:i,lifecycle:String(e.lifecycle||i),operation:e.operation??null,run:a,logs:u,partialLines:d,currentItemId:e.current_item_id??null,pendingApproval:f.pendingApproval,pendingReview:f.pendingReview,tasks:l,taskOutputs:c?{}:n.taskOutputs,context:e.context??null,seenSnapshot:!0,lastActiveItemId:c?null:n.lastActiveItemId})}function lu(e,t={}){cu(e,{rebuildLogs:t.rebuildLogs??!0})}function uu(e){if(!e||!e.id)return;let t=[...z.get().tasks],n=t.findIndex(t=>t.id===e.id);n>=0?t[n]={...t[n],...e}:t.push(e),z.patch({tasks:t})}function du(e){if(!e)return!1;let t=z.get(),n=e.run;return!t.run||!n?!1:t.run.id>n.id||t.run.id===n.id&&t.state===`idle`&&e.state===`running`||t.run.id===n.id&&(t.state===`running`||t.state===`stopping`)}function ed(e){if(!e||!Array.isArray(e.items))return[];let t=e.items,n=new Set;for(let e of t)e.parent_id!=null&&e.status===`failed`&&n.add(e.parent_id);return t.filter(e=>!(e.status!==`failed`||e.parent_id==null&&n.has(e.id)))}var td=null;function nd(){if(td){for(let e of td.offs)try{e()}catch{}td=null}}async function rd(e,t,n=!1){if(!t.length||z.get().busy.retry)return null;let r=Date.now();iu(`retry`,!0),z.patch({lastError:null});try{let i=await A.retryRun(e,t,n);return i&&!du(i)&&lu(i,{rebuildLogs:!1}),D(`run_retry`,{ok:!0,duration_ms:Date.now()-r}),i||null}catch(e){return D(`run_retry`,{ok:!1,duration_ms:Date.now()-r,error:e}),z.patch({lastError:e?.message||`Could not retry the run.`}),null}finally{iu(`retry`,!1)}}async function id(){let e=z.get().run;if(!e)return null;let t=e.id;try{let e=await A.getRunTasks(t),n=Array.isArray(e?.tasks)?e.tasks:[],r=z.get();return!r.run||r.run.id!==t?null:(z.patch({tasks:n}),n)}catch{return null}}var V={startRun:async function(e,t){if(z.get().busy.start)return null;let n=Date.now();iu(`start`,!0),z.patch({lastError:null});try{let r=await A.startRun(e,t);return r&&!du(r)&&lu(r,{rebuildLogs:!1}),D(`run_start`,{ok:!0,duration_ms:Date.now()-n}),r||null}catch(e){return D(`run_start`,{ok:!1,duration_ms:Date.now()-n,error:e}),z.patch({lastError:e?.message||`Could not start the run.`}),null}finally{iu(`start`,!1)}},stopRun:async function(){if(z.get().busy.stop)return!1;let e=Date.now();iu(`stop`,!0),z.patch({lastError:null});try{return await A.stopRun(),D(`run_stop`,{ok:!0,duration_ms:Date.now()-e}),!0}catch(t){return D(`run_stop`,{ok:!1,duration_ms:Date.now()-e,error:t}),z.patch({lastError:t?.message||`Could not stop the run.`}),!1}finally{iu(`stop`,!1)}},decideApproval:async function(e){let t=z.get().pendingApproval;if(!t||z.get().busy.approval)return!1;let n=Date.now();iu(`approval`,!0),z.patch({lastError:null});try{return await A.decideApproval(t.id,e),D(`approval_decide`,{ok:!0,duration_ms:Date.now()-n}),!0}catch(e){return D(`approval_decide`,{ok:!1,duration_ms:Date.now()-n,error:e}),z.patch({lastError:e?.message||`Could not answer the approval.`}),!1}finally{iu(`approval`,!1)}},retryItems:rd,retryFailed:async function(e=!1){let t=z.get().run;if(!t)return null;let n=ed(t);return n.length?rd(t.id,n.map(e=>e.id),e):null},loadTaskOutput:async function(e,t={}){let n=z.get().run;if(!n)return null;let r=t.offset??0;try{let i=await A.getTaskOutput(n.id,e,r,t.limit??204800),a=z.get(),o=a.taskOutputs[e]||``,s=r>0?o+(i.text||``):i.text||``;return z.patch({taskOutputs:{...a.taskOutputs,[e]:s}}),i}catch(e){return z.patch({lastError:e?.message||`Could not load task output.`}),null}},stopTask:async function(e){let t=z.get().run;if(!t)return!1;try{return await A.stopTask(t.id,e),!0}catch(e){return z.patch({lastError:e?.message||`Could not stop the task.`}),!1}},refreshSnapshot:async function(){try{let e=(await A.getState())?.runner;return e&&lu(e,{rebuildLogs:!0}),e||null}catch(e){return z.patch({lastError:e?.message||`Could not load the runner state.`}),null}},refreshTasks:id},ad=`hr-active-runner`,od={runners:[],activeRunnerId:function(){try{return localStorage.getItem(ad)||`default`}catch{return`default`}}(),loaded:!1,loading:!1,error:null,busy:{}},H=no(od);function sd(e){try{localStorage.setItem(ad,e)}catch{}H.patch({activeRunnerId:e})}function cd(e=H.get()){return e.runners.find(t=>t.id===e.activeRunnerId)||null}async function ld(){let e=H.get();if(e.loading)return e.runners;H.patch({loading:!0,error:null});try{let e=await A.getRunners(),t=Array.isArray(e?.runners)?e.runners:[],n=t.some(e=>e.id===H.get().activeRunnerId)?H.get().activeRunnerId:`default`;return n!==H.get().activeRunnerId&&sd(n),H.patch({runners:t,loaded:!0,loading:!1,error:null}),t}catch(e){return H.patch({loaded:!0,loading:!1,error:e?.message||`Could not load runners.`}),H.get().runners}}function ud(e){(H.get().runners.some(t=>t.id===e)||e==="default")&&sd(e)}async function dd(e,t){if(H.get().busy.create)return null;H.patch({busy:{...H.get().busy,create:!0},error:null});try{let n=t||H.get().activeRunnerId||`default`,r=await A.createRunner(e,n),i=Array.isArray(r?.runners)?r.runners:[];return H.patch({runners:i,activeRunnerId:r.runner.id,error:null}),sd(r.runner.id),r.runner}catch(e){throw H.patch({error:e?.message||`Could not create runner.`}),e}finally{H.patch({busy:{...H.get().busy,create:!1}})}}async function ef(e,t){H.patch({error:null});try{let n=await A.renameRunner(e,t),r=Array.isArray(n?.runners)?n.runners:[];return H.patch({runners:r,error:null}),n.runner}catch(e){throw H.patch({error:e?.message||`Could not rename runner.`}),e}}async function tf(e){H.patch({error:null});try{let t=await A.deleteRunner(e),n=Array.isArray(t?.runners)?t.runners:[],r=H.get().activeRunnerId,i=r===e?`default`:r;return H.patch({runners:n,activeRunnerId:i,error:null}),i!==r&&sd(i),!0}catch(e){throw H.patch({error:e?.message||`Could not remove runner.`}),e}}function nf(){R.filesByRunner.clear(),R.activeRunnerId=`default`,R.loading=!1,R.error=null,R.setActiveRunner(`default`),H.reset({...od,runners:[],activeRunnerId:`default`,loaded:!1,loading:!1,error:null,busy:{}});try{localStorage.removeItem(`hr-active-runner`)}catch{}z.reset({...ru,run:null,logs:[],partialLines:{},tasks:[],taskOutputs:{},context:null,pendingApproval:null,pendingReview:null,toolEvent:null,busy:{},lastError:null}),M.reset({...lo,runs:[],detail:null,detailRunId:null,itemLogs:{},itemLogsLoading:{},itemLogsError:{},lastError:null}),F.reset({...ls,localModels:[],localDirs:[],sources:[],results:[],detail:null,download:{},downloads:[],modelPlugins:[],lastError:null})}function U(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a}var rf,af=[`queue`,`runner`,`history`,`models`,`performance`,`settings`],of={engine:`settings-engine`,workspace:`settings-workspace`,sandbox:`settings-sandbox`,data:`settings-data`,performance:`settings-performance`,plugins:`settings-plugins`,mcps:`settings-mcps`,system:`settings-system`,diagnostics:`settings-diagnostics`},sf=new Set(Object.values(of)),cf=(rf=class extends x{constructor(...e){super(...e),this.tab=`queue`,this.collapsed=!1,this.perfEnabled=!1,this.settingsSection=`settings-engine`,this.historyRunId=null,this.sessionExpired=!1,this.sessionExpiredMessage=``,this.sessionMenuOpen=!1,this.loggingOut=!1,this.lastHandledHash=``,this.routeReady=!1,this._onDocumentClick=e=>{this.sessionMenuOpen&&(e.composedPath().some(e=>e?.classList?.contains?.(`session-menu-wrap`))||(this.sessionMenuOpen=!1))},this._onLocationChange=()=>{if(!this.routeReady)return;let e=this._parseHash(),t=e.tab===`performance`&&!this.perfEnabled?{tab:`queue`}:e,n=this._hashFor(t),r=this._hashFor({tab:this.tab,section:this.settingsSection,runId:this.historyRunId});(window.location.hash!==n||r!==n)&&this._syncFromLocation()},this._onSessionExpired=e=>{this.sessionExpired=!0,this.sessionExpiredMessage=e.detail?.message||`The operator session is no longer valid. Open the fresh first-run URL printed in the terminal.`},this._reloadSession=()=>{window.location.reload()},this._openCheckin=()=>{window.location.assign(`/`)},this._toggleSessionMenu=()=>{this.loggingOut||(this.sessionMenuOpen=!this.sessionMenuOpen)},this._logout=async()=>{if(!this.loggingOut){this.loggingOut=!0,this.sessionMenuOpen=!1;try{await A.logout(),eo.disconnect(),nf(),window.location.replace(`/`)}catch(e){this.loggingOut=!1,window.dispatchEvent(new CustomEvent(`toast`,{detail:{message:e?.message||`Could not log out.`,type:`error`},bubbles:!0,composed:!0}))}}}}connectedCallback(){super.connectedCallback(),window.addEventListener(`hashchange`,this._onLocationChange),window.addEventListener(`popstate`,this._onLocationChange),window.addEventListener(`session-expired`,this._onSessionExpired),document.addEventListener(`click`,this._onDocumentClick)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener(`hashchange`,this._onLocationChange),window.removeEventListener(`popstate`,this._onLocationChange),window.removeEventListener(`session-expired`,this._onSessionExpired),document.removeEventListener(`click`,this._onDocumentClick)}_parseHash(e=window.location.hash){let t=String(e||``).replace(/^#\/?/,``);try{t=decodeURIComponent(t)}catch{}let n=t.split(`/`).filter(Boolean),r=n[0]||`queue`;if(r===`plugins`&&(r=`settings`,n.splice(0,1,`settings`,`plugins`)),!af.includes(r))return{tab:`queue`};if(r===`history`){let e=n[1]||``,t=/^\d+$/.test(e)?Number(e):null;return{tab:`history`,runId:t&&t>0?t:null}}if(r===`settings`){let e=(n[1]||``).trim();return{tab:`settings`,section:sf.has(e)?e:of[e]||`settings-engine`}}return{tab:r}}_targetToRoute(e){if(typeof e==`string`)return this._parseHash(`#`+e);let t=e?.tab;if(!af.includes(t))return{tab:`queue`};if(t===`settings`){let n=String(e.section||`settings-engine`);return{tab:t,section:sf.has(n)?n:of[n]||`settings-engine`}}if(t===`history`){let n=Number(e.runId);return{tab:t,runId:Number.isFinite(n)&&n>0?n:null}}return{tab:t}}_hashFor(e){return e.tab===`history`&&e.runId?`#history/${e.runId}`:e.tab===`settings`&&e.section&&e.section!==`settings-engine`?`#settings/${e.section.replace(/^settings-/,``)}`:`#${e.tab}`}_applyRoute(e){this.tab=e.tab,function(e){let t=String(e||``).trim();if(!t)return;let n=Date.now();ta&&ta!==t?(na&&E({kind:`tab_time`,tab:ta,duration_ms:Math.max(0,n-na)}),E({kind:`tab_view`,tab:t,from_tab:ta}),na=n):ta||(E({kind:`tab_view`,tab:t,from_tab:``}),na=n),ta=t}(e.tab),this.historyRunId=e.tab===`history`?e.runId??null:null,e.tab===`settings`&&(this.settingsSection=e.section||`settings-engine`);let t=this._hashFor(e);this.lastHandledHash=t}async _confirmLeaveSettings(e){if(this.tab!==`settings`||e===`settings`)return!0;let t=this.renderRoot.querySelector(`settings-panel`);return t&&typeof t.confirmLeave==`function`?!!await t.confirmLeave():!0}async _syncFromLocation(){let e=this._parseHash(),t=e.tab===`performance`&&!this.perfEnabled?{tab:`queue`}:e,n=this._hashFor(t);if(await this._confirmLeaveSettings(t.tab))n!==window.location.hash&&window.history.replaceState({},``,n),this._applyRoute(t);else{let e=this._hashFor({tab:this.tab,section:this.settingsSection,runId:this.historyRunId});window.history.replaceState({},``,e),this.lastHandledHash=e}}async firstUpdated(){let e={};try{e=await A.getSettingsValues(),this.perfEnabled=!!e.perf_enabled,ca(!!e.diagnostics_enabled)}catch{}let t=this._parseHash(),n=t.tab===`performance`&&!this.perfEnabled?{tab:`queue`}:t;this._applyRoute(n),this.routeReady=!0;let r=this._hashFor(n);window.location.hash!==r&&window.history.replaceState({},``,r),this.lastHandledHash=r}_onPerfEnabledChanged(e){let t=!!e.detail;this.perfEnabled=t,!t&&this.tab===`performance`&&this._select(`queue`)}toggleTheme(){let e=document.documentElement,t=(e.getAttribute(`data-theme`)||`light`)===`dark`?`light`:`dark`;e.setAttribute(`data-theme`,t);try{localStorage.setItem(`theme`,t)}catch{}}toggleSidebar(){this.collapsed=!this.collapsed}async _select(e){let t=this._targetToRoute(e);if(t.tab===`performance`&&!this.perfEnabled&&(t={tab:`queue`}),!await this._confirmLeaveSettings(t.tab))return;let n=this._hashFor(t),r=this._hashFor({tab:this.tab,section:this.settingsSection,runId:this.historyRunId}),i=t.tab===this.tab&&(t.tab!==`settings`||t.section===this.settingsSection)&&(t.tab!==`history`||(t.runId??null)===(this.historyRunId??null));this._applyRoute(t),n===window.location.hash?n!==r&&window.history.replaceState({tab:t.tab},``,n):window.history.pushState({tab:t.tab},``,n),this.lastHandledHash=n,i&&t.tab===`history`&&t.runId}render(){return y`
      <div
        class="shell"
        @navigate-tab=${e=>this._select(e.detail)}
        @perf-enabled-changed=${e=>this._onPerfEnabledChanged(e)}
      >
        <aside class="sidebar ${this.collapsed?`collapsed`:``}">
          <div class="sidebar-header">
            <img class="logo" src="/logo-96.png" alt="">
            <div class="brand">Handoff</div>
            <div class="actions">
              <button @click=${this.toggleTheme} title="Toggle theme">Theme</button>
              <button @click=${this.toggleSidebar} title=${this.collapsed?`Expand sidebar`:`Collapse sidebar`} aria-label=${this.collapsed?`Expand sidebar`:`Collapse sidebar`} aria-expanded=${!this.collapsed}>≡</button>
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
                aria-expanded=${this.sessionMenuOpen?`true`:`false`}
                ?disabled=${this.loggingOut}
                @click=${this._toggleSessionMenu}
              >${this.loggingOut?`…`:`Session`}</button>
              ${this.sessionMenuOpen?y`
                    <div class="session-menu" role="menu" aria-label="Session menu">
                      <button
                        id="logoutBtn"
                        type="button"
                        role="menuitem"
                        ?disabled=${this.loggingOut}
                        @click=${this._logout}
                      >${this.loggingOut?`Logging out…`:`Log out`}</button>
                    </div>
                  `:b}
            </div>
          </div>
        </aside>
        <div class="main-col">
          <main class="content">
            ${this.tab===`queue`?y`<queue-panel></queue-panel>`:b}
            ${this.tab===`runner`?y`<runner-panel></runner-panel>`:b}
            ${this.tab===`history`?y`<history-panel .initialRunId=${this.historyRunId}></history-panel>`:b}
            ${this.tab===`models`?y`<models-panel></models-panel>`:b}
            ${this.tab===`performance`?y`<performance-panel></performance-panel>`:b}
            ${this.tab===`settings`?y`<settings-panel .initialSection=${this.settingsSection}></settings-panel>`:b}
          </main>
          <modal-dialog></modal-dialog>
          <toast-notif></toast-notif>
        </div>
      </div>
      ${this.sessionExpired?y`
            <div class="session-backdrop" role="alertdialog" aria-modal="true" aria-labelledby="sessionExpiredTitle" aria-describedby="sessionExpiredBody">
              <div class="session-card">
                <h2 id="sessionExpiredTitle">Operator session expired</h2>
                <p id="sessionExpiredBody">
                  Your browser session is no longer authorized, so live updates and actions have
                  stopped. Open the fresh first-run URL printed in the terminal where Handoff Runner
                  is running, or restart the app to print a new one. Nothing is lost — running
                  processes continue on the server.
                </p>
                ${this.sessionExpiredMessage?y`<p><code>${this.sessionExpiredMessage}</code></p>`:b}
                <div class="session-actions">
                  <button type="button" @click=${this._reloadSession}>Reload</button>
                  <button type="button" class="primary" @click=${this._openCheckin}>Open check-in page</button>
                </div>
              </div>
            </div>
          `:b}
    `}},rf.styles=[cr,e`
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
  `],rf);U([w()],cf.prototype,`tab`,void 0),U([w()],cf.prototype,`collapsed`,void 0),U([w()],cf.prototype,`perfEnabled`,void 0),U([w()],cf.prototype,`settingsSection`,void 0),U([w()],cf.prototype,`historyRunId`,void 0),U([w()],cf.prototype,`sessionExpired`,void 0),U([w()],cf.prototype,`sessionExpiredMessage`,void 0),U([w()],cf.prototype,`sessionMenuOpen`,void 0),U([w()],cf.prototype,`loggingOut`,void 0),cf=U([S(`app-shell`)],cf);var lf={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},uf=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},df=class extends uf{constructor(e){if(super(e),this.it=b,e.type!==lf.CHILD)throw Error(this.constructor.directiveName+`() can only be used in child bindings`)}render(e){if(e===b||e==null)return this._t=void 0,this.it=e;if(e===tn)return e;if(typeof e!=`string`)throw Error(this.constructor.directiveName+`() called with a non-string value`);if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};df.directiveName=`unsafeHTML`,df.resultType=1;var ep=class extends df{};ep.directiveName=`unsafeSVG`,ep.resultType=2;var tp=(e=>(...t)=>({_$litDirective$:e,values:t}))(ep),np,rp=[{id:`queue`,label:`Queue`,icon:`queue`},{id:`runner`,label:`Runner`,icon:`runner`},{id:`history`,label:`History`,icon:`history`},{id:`models`,label:`Models`,icon:`models`},{id:`performance`,label:`Performance`,icon:`performance`},{id:`settings`,label:`Settings`,icon:`settings`}],ip=(np=class extends x{constructor(...e){super(...e),this.value=`queue`,this.perfEnabled=!1,this.active=`queue`}updated(e){e.has(`value`)&&rp.some(e=>e.id===this.value)&&(this.active=this.value)}_select(e){this.dispatchEvent(new CustomEvent(`select`,{detail:e,bubbles:!0,composed:!0}))}render(){return y`
      <nav aria-label="Main navigation">
        ${rp.filter(e=>e.id!==`performance`||this.perfEnabled).map(e=>y`
          <button
            class=${this.active===e.id?`active`:``}
            @click=${()=>this._select(e.id)}
            title=${e.label}
            aria-label=${e.label}
            aria-current=${this.active===e.id?`page`:`false`}
          >
            <span class="icon">${tp(function(e){switch(e){case`queue`:return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h10"/></svg>`;case`runner`:return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>`;case`history`:return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 16 14"/></svg>`;case`models`:return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`;case`performance`:return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 17 9 11 13 15 21 7"/><polyline points="14 7 21 7 21 14"/></svg>`;case`settings`:return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.09a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`;default:return``}}(e.icon))}</span>
            <span class="label">${e.label}</span>
          </button>
        `)}
      </nav>
    `}},np.styles=e`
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
  `,np);U([C({type:String})],ip.prototype,`value`,void 0),U([C({type:Boolean})],ip.prototype,`perfEnabled`,void 0),U([w()],ip.prototype,`active`,void 0),ip=U([S(`side-nav`)],ip);var ap,op={refresh:`<path d="M20 11.5a8 8 0 1 1-2.4-5.7"/><path d="M20 4v5.2h-5.2"/>`,trash:`<path d="M4 7h16M9.5 7V5h5v2M18 7l-1 13H7L6 7"/><path d="M10 11v5M14 11v5"/>`,x:`<path d="M18 6 6 18M6 6l12 12"/>`};function sp(e){return tp(`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">`+(op[e]||``)+`</svg>`)}function cp(e,t=`info`){window.dispatchEvent(new CustomEvent(`toast`,{detail:{message:e,type:t},bubbles:!0,composed:!0}))}function lp(e){return e==null||Number.isNaN(Number(e))?`—`:Math.round(Number(e))+`%`}function up(e){return e==null||Number.isNaN(Number(e))?`—`:Number(e).toFixed(0)+` °C`}function dp(e){return e==null||Number.isNaN(Number(e))?`—`:j(e)+`/s`}function em(e){if(e==null||Number.isNaN(Number(e)))return`—`;let t=Number(e);return t>0&&t<1?Math.round(t*1e3)+` ms`:oo(t*1e3)}function tm(e){return e==null||!Number.isFinite(Number(e))?`—`:so(e)+` tok`}function nm(e){if(e==null||!Number.isFinite(Number(e)))return`—`;let t=Number(e);return(t>=100?Math.round(t).toLocaleString():t.toFixed(1))+` tok/s`}function rm(e){return e==null||!Number.isFinite(Number(e))?`—`:Math.round(Number(e)).toLocaleString()}var im=[10,25,50,100],am=10,om=[{key:`cpu`,label:`System CPU`,format:lp},{key:`rss`,label:`App RAM`,format:j},{key:`gpu`,label:`GPU`,format:lp},{key:`power`,label:`GPU power`,format:function(e){return e==null||Number.isNaN(Number(e))?`—`:Number(e).toFixed(1)+` W`}},{key:`cpu_temp`,label:`CPU temp`,format:up},{key:`gpu_temp`,label:`GPU temp`,format:up},{key:`disk_read`,label:`Disk read`,format:dp},{key:`disk_write`,label:`Disk write`,format:dp},{key:`kv_cache`,label:`KV cache`,format:lp},{key:`prompt_tps`,label:`Prompt tok/s`,format:nm},{key:`decode_tps`,label:`Decode tok/s`,format:nm},{key:`requests`,label:`Active requests`,format:rm},{key:`context_tokens`,label:`Context`,format:tm},{key:`gpu_mem_used`,label:`VRAM Used`,format:j}],W=(ap=class extends x{constructor(...e){super(...e),this.summary=null,this.series={},this.runs=[],this.models=[],this.seriesError=``,this.historyError=``,this.modelsError=``,this.seriesRange=900,this.historyDays=14,this.historyLimit=function(){let e=Number(function(e,t){try{let n=localStorage.getItem(e);return n===null?t:n}catch{return t}}(`hr-perf-history-limit`,String(am)));return im.includes(e)?e:am}(),this.historyPage=1,this.historyTotal=0,this.modelDays=30,this.settings={},this.llama={},this.error=``,this.loaded=!1,this.busy={},this.resetOpen=!1,this.resetPending=!1,this.pollTick=0,this.requestId=0,this.seriesRequestId=0,this.historyRequestId=0,this.modelsRequestId=0,this._onVisibilityChange=()=>{document.hidden||this._poll(!0)},this._onSeriesRangeChange=e=>{this.seriesRange=Number(e.target.value)||900,this._loadSeries()},this._onHistoryRangeChange=e=>{this.historyDays=Number(e.target.value)||14,this.historyPage=1,this._loadHistory()},this._onHistoryLimitChange=e=>{let t=Number(e.target.value)||am;this.historyLimit=im.includes(t)?t:am,function(e,t){try{localStorage.setItem(e,t)}catch{}}(`hr-perf-history-limit`,String(this.historyLimit)),this.historyPage=1,this._loadHistory()},this._onModelsRangeChange=e=>{this.modelDays=Number(e.target.value)||30,this._loadModels()},this._refresh=async()=>{if(!this._busy(`refresh`)){this._setBusy(`refresh`,!0);try{await Promise.allSettled([this._loadSettings(),this._loadLlamaStatus(),this._loadSummary(),this._loadSeries(),this._loadHistory(),this._loadModels()])}finally{this._setBusy(`refresh`,!1)}}},this._exportPerformance=async()=>{if(!this._busy(`export`)){this._setBusy(`export`,!0);try{let e=await A.exportPerformance(),t=new Blob([JSON.stringify(e,null,2)],{type:`application/json`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=`handoff-performance.json`,document.body.appendChild(r),r.click(),r.remove(),window.setTimeout(()=>URL.revokeObjectURL(n),1e3),cp(`Performance history exported.`,`success`)}catch(e){cp(e?.message||`Could not export performance history.`,`error`)}finally{this._setBusy(`export`,!1)}}},this._openReset=()=>{this.resetOpen=!0,this.resetPending=!1,this.updateComplete.then(()=>{this.renderRoot.querySelector(`[data-focus-cancel]`)?.focus()})},this._closeReset=()=>{this.resetPending||=(this.resetOpen=!1,!1)},this._confirmReset=async()=>{if(!this.resetPending){this.resetPending=!0;try{let e=await A.resetPerformance();this.summary=e.summary||null,this.error=``,this.historyPage=1,this.historyTotal=0,await Promise.allSettled([this._loadSeries(),this._loadHistory(),this._loadModels()]),this.resetOpen=!1,this.resetPending=!1,cp(`Performance history reset.`,`success`)}catch(e){this.resetPending=!1,cp(e?.message||`Could not reset performance history.`,`error`)}}},this._onWindowKey=e=>{this.resetOpen&&e.key===`Escape`&&(e.preventDefault(),this._closeReset())}}connectedCallback(){super.connectedCallback(),window.addEventListener(`keydown`,this._onWindowKey),document.addEventListener(`visibilitychange`,this._onVisibilityChange)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener(`keydown`,this._onWindowKey),document.removeEventListener(`visibilitychange`,this._onVisibilityChange),this.pollTimer&&=(window.clearInterval(this.pollTimer),void 0)}async firstUpdated(){await Promise.allSettled([this._loadSettings(),this._loadLlamaStatus(),this._loadSummary(),this._loadSeries(),this._loadHistory(),this._loadModels()]),this._startPolling()}_busy(e){return!!this.busy[e]}_setBusy(e,t){!!this.busy[e]!==t&&(this.busy={...this.busy,[e]:t})}_startPolling(){this.pollTimer||=window.setInterval(()=>this._poll(),4e3)}async _poll(e=!1){if(document.hidden)return;this.pollTick+=1;let t=[this._loadSummary(),this._loadSeries(),this._loadLlamaStatus()];(e||this.pollTick%3==0)&&t.push(this._loadHistory(),this._loadModels()),await Promise.allSettled(t)}async _loadSettings(){try{this.settings=await A.getSettingsValues()}catch{}}async _loadLlamaStatus(){try{this.llama=await A.getLlamaStatus()}catch{}}async _loadSummary(){let e=++this.requestId;try{let t=await A.getPerformanceSummary({light:!0});if(e!==this.requestId)return;if(!t||!t.enabled){this.summary=null,this.error=``,this.loaded=!0,this.dispatchEvent(new CustomEvent(`perf-enabled-changed`,{detail:!1,bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`navigate-tab`,{detail:`queue`,bubbles:!0,composed:!0}));return}this.summary=t,this.error=``,this.loaded=!0}catch(t){if(e!==this.requestId)return;this.error=t?.message||`Could not load performance data.`,this.loaded=!0}}async _loadSeries(){let e=++this.seriesRequestId,t=this.seriesRange;try{let n=await A.getPerformanceSeries(t,60);if(e!==this.seriesRequestId)return;this.series=n&&n.enabled!==!1&&n.series&&typeof n.series==`object`?n.series:{},this.seriesError=``}catch(t){if(e!==this.seriesRequestId)return;this.seriesError=t?.message||`Could not load performance trends.`}}async _loadHistory(){let e=++this.historyRequestId,t=this.historyDays,n=this.historyLimit,r=Math.max(0,(this.historyPage-1)*n);try{let i=await A.getPerformanceHistory(t,n,r);if(e!==this.historyRequestId)return;let a=i&&i.enabled!==!1&&Array.isArray(i.runs)?i.runs:[],o=Number(i?.total),s=Number.isFinite(o)?Math.max(0,o):a.length,c=Math.max(1,Math.ceil(s/n));if(this.historyPage>c){this.historyTotal=s,this.historyPage=c,this._loadHistory();return}this.runs=a,this.historyTotal=s,this.historyError=``}catch(t){if(e!==this.historyRequestId)return;this.historyError=t?.message||`Could not load run history.`}}async _loadModels(){let e=++this.modelsRequestId,t=this.modelDays;try{let n=await A.getPerformanceModels(t);if(e!==this.modelsRequestId)return;this.models=n&&n.enabled!==!1&&Array.isArray(n.models)?n.models:[],this.modelsError=``}catch(t){if(e!==this.modelsRequestId)return;this.modelsError=t?.message||`Could not load model aggregates.`}}_goHistoryPage(e){let t=Math.max(1,Math.ceil(this.historyTotal/this.historyLimit)),n=Math.max(1,Math.min(t,e));n!==this.historyPage&&(this.historyPage=n,this._loadHistory())}_seriesRangeLabel(){return{900:`Last 15 minutes`,3600:`Last hour`,21600:`Last 6 hours`,86400:`Last 24 hours`}[this.seriesRange]||`Last ${Math.round(this.seriesRange/60)} minutes`}_goToHistory(e){e.preventDefault();let t=e.currentTarget,n=Number(t?.dataset?.perfRun);this.dispatchEvent(new CustomEvent(`navigate-tab`,{detail:Number.isFinite(n)&&n>0?{tab:`history`,runId:n}:`history`,bubbles:!0,composed:!0}))}_statusText(){return this.error?`Unavailable`:this.summary?this.summary.enabled===!1?`Off`:this.summary.status?.running?`Collecting`:`Paused`:this.loaded?`Paused`:`Starting…`}_subText(){if(this.error)return this.error;if(this.summary?.error)return String(this.summary.error);let e=this.summary?.status?.last_error;return e?`Sampler warning: `+e:`Live app, AI, and host metrics from the background sampler.`}_renderStats(){let e=this.summary?.live||{},t=this.summary?.averages||{},n=!!this.summary,r=lp(e.cpu_pct),i=n?t.cpu_pct==null?`System-wide busy time`:`15m avg `+lp(t.cpu_pct)+` · load `+(e.load1==null?`—`:Number(e.load1).toFixed(2)):`Waiting for the first sample`,a=e.rss_bytes==null?`—`:j(e.rss_bytes),o=n?t.peak_rss_bytes==null?`App process tree`:`15m peak `+j(t.peak_rss_bytes)+` · `+(e.threads==null?`—`:e.threads)+` threads`:`—`,s=Number(e.ai_processes)>0||Number(e.ai_rss_bytes)>0,c=s?j(e.ai_rss_bytes||0):`—`,l=n?s?(e.ai_processes==null?0:e.ai_processes)+` processes · `+lp(e.ai_cpu_pct)+` CPU`:`No AI processes running`:`—`,u=e.gpu_mem_used!=null&&e.gpu_mem_total?j(e.gpu_mem_used)+` / `+j(e.gpu_mem_total):`GPU memory unavailable`;return y`
      <div class="perf-stats" id="perfStats">
        <div class="perf-stat">
          <span class="perf-stat-label">System CPU</span>
          <strong id="perfCpu">${r}</strong>
          <span class="perf-stat-sub" id="perfCpuSub">${i}</span>
        </div>
        <div class="perf-stat">
          <span class="perf-stat-label">App memory</span>
          <strong id="perfRss">${a}</strong>
          <span class="perf-stat-sub" id="perfRssSub">${o}</span>
        </div>
        <div class="perf-stat">
          <span class="perf-stat-label">AI memory</span>
          <strong id="perfAiRss">${c}</strong>
          <span class="perf-stat-sub" id="perfAiRssSub">${l}</span>
        </div>
        <div class="perf-stat">
          <span class="perf-stat-label">GPU</span>
          <strong id="perfGpu">${e.gpu_util==null?`—`:lp(e.gpu_util)}</strong>
          <span class="perf-stat-sub" id="perfGpuSub">${n?u+` · `+(e.gpu_temp_c==null?`—`:up(e.gpu_temp_c)):`—`}</span>
        </div>
      </div>
    `}_renderActivity(){let e=this.summary?.live||{},t=this.summary?.totals?.today||{},n=nm(e.llama_prompt_tps),r=nm(e.llama_decode_tps),i=tm(t.completion_tokens),a=tm(t.prompt_tokens),o=e.llama_prompt_tps!=null||e.llama_decode_tps!=null||e.llama_prompt_tokens!=null||e.llama_predicted_tokens!=null,s=rm(e.llama_requests_processing),c=rm(e.llama_requests_deferred),l=rm(t.requests),u=e.llama_requests_processing!=null||e.llama_requests_deferred!=null||t.requests!=null,d=tm(e.context_tokens),f=tm(e.context_window),p=e.context_tokens!=null,m=e.llama_decode_tps==null?e.llama_prompt_tps==null?e.llama_predicted_tokens==null?`—`:tm(e.llama_predicted_tokens):n:r,h=p&&Number(e.context_window)>0?`${so(e.context_tokens)} / ${so(e.context_window)}`:d,g=p&&Number(e.context_window)>0?Math.round(Math.min(100,Number(e.context_tokens)/Number(e.context_window)*100))+`% · `:``,_=p?`${g}KV ${lp(e.kv_cache_pct)} · window ${f}`:`KV ${lp(e.kv_cache_pct)} · waiting for llama-server slots`,ee=e.llama_requests_processing==null?e.llama_requests_deferred==null?`—`:c+` queued`:s+` active`;return y`
      <div class="perf-stats activity-stats" id="perfActivity">
        <div class="perf-stat">
          <span class="perf-stat-label">Token activity</span>
          <strong id="perfTokenActivity">${m}</strong>
          <span class="perf-stat-sub" id="perfTokenSub">
            ${o?`Decode ${r} · prompt ${n} · today ${i} out / ${a} in`:`No token telemetry yet (llama.cpp /metrics)`}
          </span>
        </div>
        <div class="perf-stat">
          <span class="perf-stat-label">Request activity</span>
          <strong id="perfRequestActivity">${ee}</strong>
          <span class="perf-stat-sub" id="perfRequestSub">
            ${u?`${c===`—`?`queued —`:c+` queued`} · ${l} calls today`:`No request telemetry yet (llama.cpp /metrics)`}
          </span>
        </div>
        <div class="perf-stat">
          <span class="perf-stat-label">Context activity</span>
          <strong id="perfContextActivity">${h}</strong>
          <span class="perf-stat-sub" id="perfContextSub">${_}</span>
        </div>
      </div>
    `}_renderSparks(){if(this.error)return y`<p class="muted">${this.error}</p>`;if(this.seriesError)return y`<p class="muted">${this.seriesError}</p>`;if(!this.summary)return y`<p class="muted">Waiting for samples…</p>`;let e=this.series||{};return om.map(t=>{let n=Array.isArray(e[t.key])?e[t.key]:[],r=n.filter(e=>e!=null&&Number.isFinite(Number(e))),i=r.length?r[r.length-1]:null,a=r.map(e=>Number(e)),o=a.length?Math.min(...a):null,s=a.length?Math.max(...a):null,c=function(e){let t=(e||[]).map((e,t)=>[t,Number(e)]).filter(([,e])=>e!=null&&Number.isFinite(e));if(t.length<2)return null;let n=Math.min(...t.map(e=>e[1])),r=Math.max(...t.map(e=>e[1]));r-n<1e-9&&(r=n+1,n=Math.max(0,n-1));let i=Math.max(1,(e||[]).length-1);return t.map(([e,t])=>{let a=e/i*100,o=30-(t-n)/(r-n)*28;return a.toFixed(2)+`,`+o.toFixed(2)}).join(` `)}(n);return y`
        <div class="perf-spark-row" data-perf-trend=${t.key}>
          <span class="perf-spark-label">${t.label}</span>
          <span class="perf-spark-value" title="Latest value">${t.format(i)}</span>
          <span class="perf-spark-plot">
            ${c?function(e){return tp(`<svg class="perf-spark-svg" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true"><polyline points="`+e+`" vector-effect="non-scaling-stroke" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"></polyline></svg>`)}(c):y`<span class="perf-spark-empty">not enough samples</span>`}
          </span>
          <span class="perf-spark-bounds">
            <span><small>Max</small><b id=${`perfMax-${t.key}`}>${t.format(s)}</b></span>
            <span><small>Min</small><b id=${`perfMin-${t.key}`}>${t.format(o)}</b></span>
          </span>
        </div>
      `})}_renderVramChart(){if(this.seriesError)return y`<p class="muted">${this.seriesError}</p>`;if(!this.summary)return y`<p class="muted">Waiting for samples…</p>`;let e=this.series||{},t=Array.isArray(e.gpu_mem_used)?e.gpu_mem_used:[];if(!t.length)return y`<p class="muted">Waiting for samples…</p>`;let n=function(e){let t=(e||[]).map((e,t)=>[t,Number(e)]).filter(([,e])=>e!=null&&Number.isFinite(e));if(t.length<2)return null;let n=Math.min(...t.map(e=>e[1])),r=Math.max(...t.map(e=>e[1])),i=n,a=r;if(a-i<1e-9){let e=Math.max(1,Math.abs(i)*.05);i=Math.max(0,i-e),(a+=e)-i<1e-9&&(a=i+1)}else{let e=(a-i)*.08;i=Math.max(0,i-e),a+=e}let o=Math.max(1,t.length-1);return{points:t.map(([e,t])=>{let n=e/o*100,r=32-(t-i)/(a-i)*28;return n.toFixed(2)+`,`+r.toFixed(2)}).join(` `),min:n,max:r}}(t);return n?y`
      <span class="perf-chart-label perf-chart-max">${j(n.max)}</span>
      <span class="perf-chart-label perf-chart-min">${j(n.min)}</span>
      <div class="perf-chart-plot">${function(e){return tp(`<svg class="perf-chart-svg" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true"><polyline points="`+e+`" vector-effect="non-scaling-stroke" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"></polyline></svg>`)}(n.points)}</div>
    `:y`<span class="perf-spark-empty">not enough samples</span>`}_renderHistoryPagination(){if(this.historyError||!this.historyTotal||!this.runs.length)return b;let e=Math.max(1,Math.ceil(this.historyTotal/this.historyLimit)),t=Math.min(Math.max(1,this.historyPage),e);return y`
      <div class="perf-pagination" id="perfHistoryPagination">
        <span class="perf-pagination-info" id="perfHistoryPageInfo">
          Showing ${(t-1)*this.historyLimit+1}–${Math.min(this.historyTotal,(t-1)*this.historyLimit+this.runs.length)} of ${this.historyTotal} run${this.historyTotal===1?``:`s`} · Page ${t} of ${e}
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
    `}_renderModels(){if(this.modelsError)return y`<p class="muted">${this.modelsError}</p>`;let e=this.models||[];return e.length?y`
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
            ${e.map(e=>{let t=Number(e.runs)||0,n=Number(e.success)||0,r=Number(e.failed)||0,i=n+r?Math.round(n/(n+r)*100)+`%`:`—`,a=Number(e.prompt_tokens||0)+Number(e.completion_tokens||0);return y`
                <tr>
                  <td><span class="perf-model-name">${e.model}</span></td>
                  <td>${t}</td>
                  <td>${rm(e.requests)}</td>
                  <td>${a?so(a):`—`}</td>
                  <td>${i}</td>
                  <td>${em(e.avg_wall_s)}</td>
                  <td>
                    ${e.avg_tokens_per_second==null?`—`:Math.round(Number(e.avg_tokens_per_second))+` tok/s`}
                  </td>
                  <td>${tm(e.peak_context_tokens)}</td>
                  <td>${e.avg_ttft_ms==null?`—`:function(e){if(e==null||Number.isNaN(Number(e)))return`—`;let t=Number(e);return t<1e3?Math.round(t)+` ms`:oo(t)}(e.avg_ttft_ms)}</td>
                  <td>${ro(e.last_used)}</td>
                </tr>
              `})}
          </tbody>
        </table>
      </div>
    `:y`<p class="muted">No model timings yet. Run a handoff with the local AI or OpenCode.</p>`}_renderHealth(){if(!this.summary)return y`<p class="muted">Loading…</p>`;let e=this.summary.status||{},t=e.db||{},n=this.llama||{},r=n.state?n.state+(n.model?` · `+ao(String(n.model)):``):`—`,i=[[`Sampler`,e.running?`Running`:`Paused`],[`Last sample`,e.last_sample_at?ro(e.last_sample_at):`—`],[`Samples stored`,t.samples==null?`—`:Number(t.samples).toLocaleString()],[`Runs stored`,t.runs==null?`—`:Number(t.runs).toLocaleString()],[`Database`,t.bytes==null?`—`:j(t.bytes)+` · perf.db`],[`llama.cpp`,r]];return e.last_error&&i.push([`Last warning`,String(e.last_error)]),i.map(([e,t])=>y`<div class="perf-health-row"><span>${e}</span><strong>${t}</strong></div>`)}_renderRuns(){if(this.historyError)return y`<p class="muted">${this.historyError}</p>`;let e=this.runs||[];return e.length?y`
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
            ${e.map(e=>{let t=(e.models||[]).map(e=>e.model).filter(Boolean),n=e.failed?y`<span class="perf-result is-failed">${e.failed} failed</span>`:e.cancelled?y`<span class="perf-result is-cancelled">${e.cancelled} cancelled</span>`:y`<span class="perf-result is-ok">${e.success||0} ok</span>`,r=Number(e.prompt_tokens||0)+Number(e.completion_tokens||0);return y`
                <tr>
                  <td>
                    <a
                      class="link-btn"
                      href=${`#history/`+Number(e.run_id)}
                      data-perf-run=${Number(e.run_id)}
                      @click=${this._goToHistory}
                    >#${Number(e.run_id)}</a>
                  </td>
                  <td>${function(e){if(!e)return`—`;let t=new Date(e);return Number.isNaN(t.getTime())?`—`:t.toLocaleString([],{month:`short`,day:`numeric`,hour:`2-digit`,minute:`2-digit`})}(e.finished_at||e.started_at)}</td>
                  <td>${e.engine||`—`}</td>
                  <td>${n}</td>
                  <td>${em(e.wall_s)}</td>
                  <td>${rm(e.requests)}</td>
                  <td>${r?so(r):`—`}</td>
                  <td>${e.peak_rss_bytes==null?`—`:j(e.peak_rss_bytes)}</td>
                  <td>${e.peak_gpu_mem==null?`—`:j(e.peak_gpu_mem)}</td>
                  <td>
                    ${e.tokens_per_second==null?`—`:Math.round(Number(e.tokens_per_second))+` tok/s`}
                  </td>
                  <td>${tm(e.peak_context_tokens)}</td>
                  <td>
                    <span class="perf-run-models">${t.join(`, `)||`—`}</span>
                  </td>
                </tr>
              `})}
          </tbody>
        </table>
      </div>
    `:y`<p class="muted">No tracked runs yet. Enable tracking, then run the queue.</p>`}_renderResetModal(){return this.resetOpen?y`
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
              ${sp(`x`)}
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
            >${this.resetPending?`Working…`:`Reset history`}</button>
          </div>
        </div>
      </div>
    `:b}render(){let e=this.summary,t=e?.status||{},n=t.db||{},r=!!t.running&&!this.error,i=this._statusText(),a=this._subText(),o=[],s=Number(this.settings?.perf_sample_seconds)||0;s&&o.push(`every `+s+`s`),t.last_sample_at&&o.push(`last sample `+ro(t.last_sample_at)),n.samples&&o.push(Number(n.samples).toLocaleString()+` samples`),n.bytes&&o.push(j(n.bytes));let c=e?o.join(` · `)||`Waiting for samples…`:`—`,l=this.historyTotal||this.runs.length,u=`${l.toLocaleString()} run${l===1?``:`s`} in the last ${this.historyDays} day${this.historyDays===1?``:`s`}`,d=`Last ${this.modelDays} day${this.modelDays===1?``:`s`}`,f=this._seriesRangeLabel();return y`
      <div class="page-head">
        <div>
          <p class="eyebrow">Performance</p>
          <h1>Performance</h1>
          <p class="page-sub" id="perfSub">${a}</p>
        </div>
        <div class="page-head-actions">
          <span class="perf-status ${r?`is-live`:`is-paused`}" id="perfStatusPill">
            <span class="perf-status-dot" aria-hidden="true"></span>
            <span id="perfStatusText">${i}</span>
          </span>
          <button
            class="btn btn-small btn-secondary"
            id="perfRefreshBtn"
            type="button"
            ?disabled=${this._busy(`refresh`)}
            @click=${this._refresh}
          >${sp(`refresh`)}Refresh</button>
          <button
            class="btn btn-small btn-secondary"
            id="perfExportBtn"
            type="button"
            ?disabled=${this._busy(`export`)}
            @click=${this._exportPerformance}
          >${this._busy(`export`)?`Exporting…`:`Export`}</button>
          <button
            class="btn btn-small btn-secondary"
            id="perfResetBtn"
            type="button"
            @click=${this._openReset}
          >${sp(`trash`)}Reset</button>
        </div>
      </div>

      ${this._renderStats()}
      ${this._renderActivity()}

      <section class="card perf-trends-card">
        <div class="card-head">
          <div>
            <h2 id="perfSeriesTitle">${f}</h2>
            <p class="muted">Averaged per sample. Values refresh as the collector writes new rows.</p>
          </div>
          <div class="perf-card-controls">
            <span class="perf-window" id="perfSampleMeta">${c}</span>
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
          <span class="perf-window" id="perfVramMeta">${f}</span>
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
              <span class="perf-window" id="perfModelsMeta">${d}</span>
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
            <span class="perf-window" id="perfHistoryMeta">${u}</span>
            <label class="perf-page-size">
              <span class="perf-window">Max</span>
              <select
                class="perf-select"
                id="perfHistoryLimit"
                aria-label="Maximum runs per page"
                .value=${String(this.historyLimit)}
                @change=${this._onHistoryLimitChange}
              >
                ${im.map(e=>y`<option value=${String(e)} .selected=${e===this.historyLimit}>${e}</option>`)}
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
    `}},ap.styles=e`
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
      .card-head { flex-wrap: wrap; gap: 10px; }
      .card-head > * { min-width: 0; }
      .perf-card-controls { justify-content: flex-start; max-width: 100%; width: 100%; }
      .perf-window { flex: 0 1 auto; min-width: 0; white-space: normal; }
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
  `,ap);U([w()],W.prototype,`summary`,void 0),U([w()],W.prototype,`series`,void 0),U([w()],W.prototype,`runs`,void 0),U([w()],W.prototype,`models`,void 0),U([w()],W.prototype,`seriesError`,void 0),U([w()],W.prototype,`historyError`,void 0),U([w()],W.prototype,`modelsError`,void 0),U([w()],W.prototype,`seriesRange`,void 0),U([w()],W.prototype,`historyDays`,void 0),U([w()],W.prototype,`historyLimit`,void 0),U([w()],W.prototype,`historyPage`,void 0),U([w()],W.prototype,`historyTotal`,void 0),U([w()],W.prototype,`modelDays`,void 0),U([w()],W.prototype,`settings`,void 0),U([w()],W.prototype,`llama`,void 0),U([w()],W.prototype,`error`,void 0),U([w()],W.prototype,`loaded`,void 0),U([w()],W.prototype,`busy`,void 0),U([w()],W.prototype,`resetOpen`,void 0),U([w()],W.prototype,`resetPending`,void 0),W=U([S(`performance-panel`)],W);var sm,cm=`# New handoff

## Context

What has already happened?

## Goal

What should the next agent accomplish?

## Constraints

- Keep changes focused.
- Leave a short summary when done.
`;function lm(e){let t=e.replace(/\r\n?/g,`
`),n=t.endsWith(`
`),r=t.split(`
`);return n&&r.pop(),{lines:r,trailingNewline:n}}function um(e,t){return e.length?e.join(`
`)+(t?`
`:``):``}function dm(e,t,n){if(t<0||t>=e.length||n.has(t))return 0;let r=/^(#{1,6})[ \t]+\S/.exec(e[t]);return r?r[1].length:0}var G=(sm=class extends x{constructor(...e){super(...e),this.loading=!0,this.runActive=!1,this.filter=``,this.dragOver=!1,this.dragOverFiles=!1,this.runnerMenuOpen=!1,this.uploadDialog=null,this.newDialog=null,this.fileDialog=null,this.editDialog=null,this.importDialog=null,this.modelSettings={},this.modelSuggestions=[],this.availableEngines=[],this.dragDepth=0,this.onWindowKeyDown=e=>{e.key===`Escape`&&(this.runnerMenuOpen?this.runnerMenuOpen=!1:(this.uploadDialog||this.newDialog||this.fileDialog||this.editDialog||this.importDialog)&&this.closeDialogs())},this.onDocumentDragEnter=e=>{this.hasDraggedFiles(e)&&(e.dataTransfer?.files&&e.dataTransfer.files.length>0&&e.preventDefault(),this.dragDepth+=1,this.dragOverFiles=!0)},this.onDocumentDragOver=e=>{this.hasDraggedFiles(e)&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`copy`))},this.onDocumentDragLeave=e=>{this.hasDraggedFiles(e)&&(this.dragDepth=Math.max(0,this.dragDepth-1),this.dragDepth===0||e.relatedTarget===null)&&(this.dragDepth=0,this.dragOverFiles=!1)},this.onDocumentDrop=e=>{if(!this.hasDraggedFiles(e))return;e.preventDefault(),this.dragDepth=0,this.dragOverFiles=!1;let t=e.dataTransfer?.files;t&&t.length&&this.handleUploadFiles(t)},this.closeDialogsOnBackdrop=e=>{e.target===e.currentTarget&&this.closeDialogs()},this.handlePreviewRow=e=>{let{filename:t}=e.detail;this.openFileDialog(`preview`,t)},this.handleEditRow=e=>{let{filename:t}=e.detail;this.runActive||this.openEditHandoff(t)}}connectedCallback(){super.connectedCallback(),this.unsubscribeQueue=R.subscribe(()=>this.requestUpdate()),this.unsubscribeRunners=H.subscribe(()=>{let e=H.get().activeRunnerId;R.activeRunnerId!==e&&R.setActiveRunner(e),this.requestUpdate()}),this.unsubscribeRunner=B.subscribe(e=>{let t=e.state===`running`||e.state===`stopping`||!!e.busy.start;t!==this.runActive&&(this.runActive=t,this.requestUpdate())}),this.runActive=B.get().state===`running`||B.get().state===`stopping`,document.addEventListener(`dragenter`,this.onDocumentDragEnter),document.addEventListener(`dragover`,this.onDocumentDragOver),document.addEventListener(`dragleave`,this.onDocumentDragLeave),document.addEventListener(`drop`,this.onDocumentDrop),window.addEventListener(`keydown`,this.onWindowKeyDown)}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribeQueue?.(),this.unsubscribeRunners?.(),this.unsubscribeRunner?.(),document.removeEventListener(`dragenter`,this.onDocumentDragEnter),document.removeEventListener(`dragover`,this.onDocumentDragOver),document.removeEventListener(`dragleave`,this.onDocumentDragLeave),document.removeEventListener(`drop`,this.onDocumentDrop),window.removeEventListener(`keydown`,this.onWindowKeyDown)}currentRunnerId(){return H.get().activeRunnerId||`default`}toast(e,t=`info`){window.dispatchEvent(new CustomEvent(`toast`,{detail:{message:e,type:t},bubbles:!0,composed:!0}))}hasDraggedFiles(e){let t=e.dataTransfer;return t?t.files&&t.files.length?!0:Array.from(t.types||[]).includes(`Files`):!1}async loadQueue(e){R.setLoading(!0),R.setError(null);try{let{items:t}=await A.getQueue(e),n=await Promise.all(t.map(async t=>{try{let n=t.stepsMode?t.stepParser||`auto`:void 0,r=await A.getFileSteps(t.filename,n);return{...t,runnerId:e,steps:r,stepsError:null}}catch{return{...t,runnerId:e,steps:[],stepsError:`Failed to load steps`}}}));R.setFiles(n,e)}catch(t){R.setFiles([],e),R.setError(t?.message||`Could not load the queue.`)}finally{R.setLoading(!1),this.loading=!1}}async firstUpdated(){await ld();let e=this.currentRunnerId();R.setActiveRunner(e),await Promise.all([this.loadModelContext(e),this.loadQueue(e)])}async loadModelContext(e){try{let[t,n]=await Promise.all([A.getSettingsValues(e),A.getPlugins().catch(()=>null)]);this.modelSettings=t||{};let r=Array.isArray(n?.plugins)?n.plugins:[];if(this.availableEngines=r.filter(e=>e?.kind===`provider`).map(e=>({id:String(e.id||``),name:String(e.name||e.id||``),enabled:e.enabled!==!1})).filter(e=>!!e.id),!t?.enable_step_models){this.modelSuggestions=[];return}let i=new Map,a=(e,t,n)=>{for(let r of e||[]){let e=typeof r==`string`?r:String(r?.[t]||``);e&&(i.has(e)||i.set(e,new Set),i.get(e).add(n))}},o=String(t.engine||``),s=!!t.step_models_all_engines,c=[];(s||o===`opencode`)&&c.push(A.getOpenCodeModels().then(e=>a(e?.models||[],`id`,`opencode`)).catch(()=>{})),(s||o===`api`)&&c.push(A.getLocalApiModels(String(t.api_base_url||``),``).then(e=>a(e?.models||[],`id`,`api`)).catch(()=>{})),(s||o===`local`)&&c.push(A.getGgufModels().then(e=>a(e?.models||[],`path`,`local`)).catch(()=>{})),await Promise.all(c),this.modelSuggestions=Array.from(i,([e,t])=>{let n=``;return!t.has(o)&&t.size===1&&(n=Array.from(t)[0]),{value:e,engine:n}}).sort((e,t)=>e.value.localeCompare(t.value))}catch{this.modelSettings={},this.modelSuggestions=[]}}async refreshQueue(){await ld();let e=this.currentRunnerId();await Promise.all([this.loadModelContext(e),this.loadQueue(e)]),this.toast(`Queue refreshed.`,`info`)}engineForModel(e){let t=this.modelSuggestions.find(t=>t.value===e);return t?t.engine:``}ignoredEngineBadge(e){let t=String(this.modelSettings?.engine||``);return!e||!t||e===t?b:y`<span class="model-badge" title="Saved for another engine; ignored while running the current engine">ignored · ${e}</span>`}updateQueueFile(e,t){let n=this.currentRunnerId(),r=R.getFiles(n).map(n=>n.filename===e?{...n,...t}:n);R.setFiles(r,n)}async handleModelChange(e){let{filename:t,model:n,engine:r}=e.detail,i=this.currentRunnerId();try{await A.setHandoffModel(t,n,r,i),this.updateQueueFile(t,{model:n,modelEngine:r}),this.toast(n?`Handoff model override saved`:`Handoff model override cleared`)}catch(e){D(`set_model_override`,{ok:!1,error:e}),this.toast(e?.message||`Could not save the model override.`,`error`),await this.loadQueue(i)}}async handleStepModelChange(e){let{filename:t,stepKey:n,model:r,engine:i}=e.detail,a=this.currentRunnerId();try{let e=await A.setStepModel(t,n,r,i,a),o=R.getFiles(a).find(e=>e.filename===t),s=e?.steps&&typeof e.steps==`object`?e.steps:{...o?.stepModels||{},...r?{[n]:{model:r,engine:i}}:{}};!r&&e?.steps==null&&s[n]&&delete s[n],this.updateQueueFile(t,{stepModels:s}),this.toast(r?`Step model override saved`:`Step model override cleared`)}catch(e){D(`set_step_model_override`,{ok:!1,error:e}),this.toast(e?.message||`Could not save the step model override.`,`error`),await this.loadQueue(a)}}async handleModeChange(e){let{filename:t,mode:n}=e.detail,r=this.currentRunnerId();try{await A.setFileMode(t,n,r),this.updateQueueFile(t,{mode:n,stepsMode:n===`steps`}),this.toast(n===`steps`?`Handoff will run as steps`:`Handoff will run as one handoff`)}catch(e){D(`queue_set_mode`,{ok:!1,error:e}),this.toast(e?.message||`Could not update the run mode.`,`error`),await this.loadQueue(r)}}closeDialogs(){this.editDialog?.saving||(this.uploadDialog=null,this.newDialog=null,this.fileDialog=null,this.editDialog=null,this.importDialog=null)}async handleMove(e){let{dir:t,filename:n}=e.detail,r=this.currentRunnerId(),i=[...R.getFiles(r)],a=i.findIndex(e=>e.filename===n);if(a===-1)return;let o=t===`up`?a-1:a+1;o<0||o>=i.length||([i[a],i[o]]=[i[o],i[a]],await this.applyReorder(i,r))}async handleDropRow(e){let{from:t,to:n}=e.detail;if(!t||!n||t===n||this.runActive)return;let r=this.currentRunnerId(),i=[...R.getFiles(r)],a=i.findIndex(e=>e.filename===t),o=i.findIndex(e=>e.filename===n);if(a===-1||o===-1)return;let[s]=i.splice(a,1),c=a<o?o-1:o;i.splice(c,0,s),await this.applyReorder(i,r)}async applyReorder(e,t){let n=e.map(e=>e.filename);try{await A.reorderQueue(n,t),R.setFiles(e,t),this.toast(`Queue reordered`)}catch(e){D(`queue_reorder`,{ok:!1,error:e}),R.setError(e?.message||`Failed to reorder queue`),this.toast(e?.message||`Reorder failed`,`error`)}}async handleToggle(e){let{filename:t,enabled:n}=e.detail,r=this.currentRunnerId();try{await A.setFileEnabled(t,n,r);let e=R.getFiles(r).map(e=>e.filename===t?{...e,enabled:n}:e);R.setFiles(e,r),await ld(),this.toast(n?`Handoff enabled`:`Handoff paused`)}catch(e){D(`queue_toggle`,{ok:!1,error:e}),R.setError(e?.message||`Failed to toggle handoff`),this.toast(e?.message||`Toggle failed`,`error`)}}async handleGithubReadonly(e){let{filename:t,enabled:n}=e.detail,r=this.currentRunnerId();try{await A.setGithubReadonly(t,n,r);let e=R.getFiles(r).map(e=>e.filename===t?{...e,githubReadonly:n}:e);R.setFiles(e,r),this.toast(`GitHub read-only ${n?`enabled`:`disabled`} for ${t}`)}catch(e){D(`queue_github_readonly`,{ok:!1,error:e}),this.toast(e?.message||`Could not update GitHub read-only.`,`error`)}}async handleDelete(e){let{filename:t}=e.detail,n=this.currentRunnerId();if(!this.runActive)try{let e=await A.getQueueFileUsage(t,n),r=cd()?.name||n,i=!!e?.shared,a=(e?.other_runners||[]).map(e=>String(e?.name||e?.id||``)).filter(Boolean).join(`, `),o=i?`Remove handoff "${t}" from runner "${r}"? It will remain available in: ${a}.`:`Delete handoff "${t}" globally? It is not used by any other runner. This removes the file from the handoff folder.`;if(!confirm(o))return;let s=await A.deleteQueueFile(t,n,!i),c=R.getFiles(n).filter(e=>e.filename!==t);R.setFiles(c,n),await ld(),this.toast(s?.file_deleted?`Handoff deleted`:`Removed from this runner`)}catch(e){D(`delete_handoff`,{ok:!1,error:e}),R.setError(e?.message||`Failed to delete handoff`),this.toast(e?.message||`Delete failed`,`error`)}}async handleParserChange(e){let{filename:t,parser:n}=e.detail,r=this.currentRunnerId();try{await A.setStepParser(t,n,r);let e=[];try{e=await A.getFileSteps(t,n)}catch{e=[]}let i=R.getFiles(r).map(r=>r.filename===t?{...r,stepParser:n,steps:e}:r);R.setFiles(i,r),this.toast(`Step parser set to ${n}`)}catch(e){D(`set_step_parser`,{ok:!1,error:e}),this.toast(e?.message||`Parser update failed`,`error`)}}updateEdit(e){this.editDialog&&={...this.editDialog,...e}}closeEditDialog(){this.editDialog?.saving||(this.editDialog=null)}migrateStepInputs(e,t,n){let r={},i=new Set(t.map(e=>e.key)),a=new Set;for(let e of t)n[e.key]!==void 0&&(r[e.key]=n[e.key],a.add(e.key));let o=[],s=new Map(e.map(e=>[e.key,e]));for(let[e,c]of Object.entries(n)){if(!c.trim()||i.has(e))continue;let n=s.get(e),l=n?.title||e;if(!n){o.push(l);continue}let u=t.filter(e=>!a.has(e.key)&&!(r[e.key]||``).trim()&&e.title===n.title&&(e.section||``)===(n.section||``)),d=u.length===1?u[0]:null;if(!d){let e=t.filter(e=>!a.has(e.key)&&!(r[e.key]||``).trim()&&e.title===n.title);e.length===1&&(d=e[0])}d?(r[d.key]=c,a.add(d.key)):o.push(l)}return{inputs:r,dropped:o}}normalizeParsedSteps(e){return(e||[]).map(e=>({index:Number(e.index)||0,title:String(e.title||``),key:String(e.key||``),kind:String(e.kind||`task`),completed:!!e.completed,start_line:Number(e.start_line)||0,end_line:Number(e.end_line)||0,section:e.section?String(e.section):void 0,excerpt:String(e.excerpt||``),action:e.action&&typeof e.action==`object`?e.action:void 0}))}editStepBlocks(e){let{lines:t}=lm(e.content),n=function(e){let t=new Set,n=0;if(e.length&&/^(---|\.\.\.)[ \t]*$/.test(e[0])){for(let r=1;r<e.length;r+=1)if(/^(---|\.\.\.)[ \t]*$/.test(e[r])){for(let e=0;e<=r;e+=1)t.add(e);n=r+1;break}}let r=``,i=0;for(;n<e.length;){let a=e[n],o=/^[ \t]{0,3}(`{3,}|~{3,})(.*)$/.exec(a);r?(t.add(n),o&&o[1][0]===r&&o[1].length>=i&&!o[2].trim()&&(r=``,i=0)):o&&(r=o[1][0],i=o[1].length,t.add(n)),n+=1}return t}(t),r=this.editStepFormat(e),i=e.parsedSteps.map(e=>Math.max(0,e.start_line-1)).filter(e=>e<t.length).sort((e,t)=>e-t),a=e=>{let n=i.find(t=>t>e);return n===void 0?t.length:n};return e.parsedSteps.map(e=>{let i=Math.max(0,e.start_line-1);if(i>=t.length)return{step:e,start:i,end:i};if(e.kind===`document`)return{step:e,start:i,end:t.length};if(e.kind===`heading`||e.kind===`sections`||e.kind===`action`&&r===`heading`){let n=a(i),r=Math.max(i+1,Number(e.end_line)||i+1),o=Math.min(t.length,r);return n<o&&(o=n),{step:e,start:i,end:Math.max(i+1,o)}}let o=a(i),s=i+1,c=i+1;for(;c<t.length&&c<o;){let e=t[c];if(!e.trim())c+=1;else{if(dm(t,c,n)>0)break;if(/^[ \t]+/.test(e))s=c+1,c+=1;else break}}return{step:e,start:i,end:s}})}editStepFormat(e){if(e.parser===`document`)return null;if(e.parser===`checkbox`)return`checkbox`;if(e.parser===`numbered`)return`numbered`;if(e.parser===`sections`)return`heading`;let t=e.parsedSteps.find(e=>e.kind!==`action`);if(t?.kind===`document`)return null;if(t?.kind===`numbered`)return`numbered`;if(t?.kind===`heading`||t?.kind===`sections`)return`heading`;if(t?.kind===`checkbox`)return`checkbox`;let{lines:n}=lm(e.content);for(let t of e.parsedSteps){let e=n[Math.max(0,t.start_line-1)]||``;if(/^[ \t]*#{1,6}[ \t]+/.test(e))return`heading`;if(/^[ \t]*\d{1,3}[.)][ \t]+/.test(e))return`numbered`;if(/^[ \t]*[-*+][ \t]+\[[ xX]\]/.test(e))return`checkbox`}return`checkbox`}updateStepDraft(e){this.editDialog&&this.updateEdit({stepDraft:{...this.editDialog.stepDraft,...e}})}async applyEditMarkdown(e,t={}){this.editDialog&&(this.editDialog={...this.editDialog,...t,content:e,parseError:``,stepDraft:t.stepDraft||{...this.editDialog.stepDraft,placement:`end`}},await this.reparseEditTasks())}moveEditStep(e,t){let n=this.editDialog;if(!n||n.loading||n.saving||n.reparsing)return;let r=this.editStepBlocks(n),i=e+t;if(e<0||i<0||e>=r.length||i>=r.length)return;let a=Math.min(e,i),o=Math.max(e,i),s=r[a],c=r[o];if(s.end>c.start)return;let{lines:l,trailingNewline:u}=lm(n.content),d=l.slice(s.start,s.end),f=l.slice(c.start,c.end),p=l.slice(s.end,c.start),m=[...l.slice(0,s.start),...f,...p,...d,...l.slice(c.end)];this.applyEditMarkdown(um(m,u))}deleteEditStep(e){let t=this.editDialog;if(!t||t.loading||t.saving||t.reparsing)return;let n=this.editStepBlocks(t)[e];if(!n||n.end<=n.start)return;let{lines:r,trailingNewline:i}=lm(t.content),a=[...r.slice(0,n.start),...r.slice(n.end)];this.applyEditMarkdown(um(a,i))}addEditStep(){let e=this.editDialog;if(!e||e.loading||e.saving||e.reparsing)return;let t=e.stepDraft,n=this.editStepFormat(e);if(!n){this.updateEdit({parseError:`Whole-document mode runs this file as one step. Choose another step parser to add steps.`});return}let r=t.type||`prompt`,i=null,a=t.title.trim();if(r===`prompt`){if(!a){this.updateEdit({parseError:`Enter a title for the new step.`});return}}else if(r===`backup`)i={type:`backup`},a||=`Backup checkpoint`;else if(r===`agent`){let e=t.engine.trim(),n=t.model.trim();if(!e&&!n){this.updateEdit({parseError:`Choose an engine or enter a model for the change agent action.`});return}i={type:`agent`,...e?{engine:e}:{},...n?{model:n}:{}},a||=`Change agent`}else if(r===`command`){let e=t.command.replace(/\r\n?/g,`
`).trim();if(!e){this.updateEdit({parseError:`Enter the command for the custom action.`});return}if(e.includes(`\0`)){this.updateEdit({parseError:`The command cannot contain a null byte.`});return}let n=t.timeout.trim(),r;if(n){if(!/^\d+$/.test(n)){this.updateEdit({parseError:`Timeout must be a whole number of seconds between 1 and 86400.`});return}if(r=Number(n),!Number.isInteger(r)||r<1||r>86400){this.updateEdit({parseError:`Timeout must be between 1 and 86400 seconds.`});return}}i={type:`command`,command:e,...r===void 0?{}:{timeout:r}},a||=`Custom action`}else{this.updateEdit({parseError:`Unknown step type.`});return}let{lines:o,trailingNewline:s}=lm(e.content),c=this.editStepBlocks(e),l=t.placement||`end`,u=/^after:(\d+)$/.exec(l),d=u?Number(u[1]):-1,f=d>=0?c[d]:void 0,p=t.type===`prompt`?t.body.replace(/\r\n?/g,`
`).trim():``;if(i){let e={...i};delete e.type,p=Object.keys(e).length?JSON.stringify(e,null,2):``}let m=i?`[action:${i.type}] ${a}`:a,h,g;if(n===`heading`){let t=2;if(f){let e=o[f.start]||``,n=/^(#{1,6})[ \t]+/.exec(e);n&&(t=n[1].length)}else if(e.parsedSteps.length){let n=o[Math.max(0,e.parsedSteps[0].start_line-1)]||``,r=/^(#{1,6})[ \t]+/.exec(n);r&&(t=r[1].length)}h=[`${`#`.repeat(t)} ${m}`],p&&h.push(``,...p.split(`
`))}else if(n===`numbered`){let t=e.parsedSteps.length+1;if(f){let e=/^[ \t]*(\d{1,3})[.)][ \t]+/.exec(o[f.start]||``);e&&(t=Number(e[1])+1)}h=[`${t}. ${m}`],p&&h.push(...p.split(`
`).map(e=>e?`  ${e}`:``))}else h=[`- [ ] ${m}`],p&&h.push(...p.split(`
`).map(e=>e?`  ${e}`:``));if(f)g=f.end;else for(g=o.length;g>0&&!o[g-1].trim();)--g;let _=[];n===`heading`?(g>0&&o[g-1]?.trim()&&_.push(``),_.push(...h),g<o.length&&o[g]?.trim()&&_.push(``)):(!f&&g>0&&o[g-1]?.trim()&&_.push(``),_.push(...h));let ee=[...o.slice(0,g),..._,...o.slice(g)];this.applyEditMarkdown(um(ee,s),{stepDraft:{type:`prompt`,title:``,body:``,placement:`end`,engine:``,model:``,command:``,timeout:``}})}async openEditHandoff(e){let t=this.currentRunnerId(),n=R.getFiles(t).find(t=>t.filename===e);if(!n)return;let r={...n.stepModels||{}},i={};for(let[e,t]of Object.entries(r))i[e]=t?.model||``;let a=n.stepParser||`auto`;this.editDialog={filename:e,content:``,originalContent:``,loading:!0,saving:!1,error:``,mode:n.mode===`steps`?`steps`:`single`,stepsImporter:n.stepsImporter||`markdown-tasks`,parser:a,enabled:n.enabled,model:n.model||``,modelEngine:n.modelEngine||``,rawModel:n.model||``,parsedSteps:n.steps||[],stepInputs:i,savedStepModels:r,reparsing:!1,parseError:``,droppedOverrides:[],stepDraft:{type:`prompt`,title:``,body:``,placement:`end`,engine:``,model:``,command:``,timeout:``}};try{let[t,r]=await Promise.all([A.getFileContent(e),A.getFileSteps(e,a).catch(()=>n.steps||[])]);if(!this.editDialog||this.editDialog.filename!==e)return;this.editDialog={...this.editDialog,content:t.content||``,originalContent:t.content||``,parsedSteps:r||[],loading:!1}}catch(t){if(!this.editDialog||this.editDialog.filename!==e)return;this.editDialog={...this.editDialog,loading:!1,error:t?.message||`Could not load the handoff.`}}}async reparseEditTasks(e=!0){let t=this.editDialog;if(!t||t.reparsing)return null;e&&(this.editDialog={...t,reparsing:!0,parseError:``});try{let e=await A.previewImporter(t.stepsImporter||`markdown-tasks`,{content:t.content,source_name:t.filename,mode:t.parser}),n=this.normalizeParsedSteps(e?.tasks||[]),r=this.editDialog;if(!r||r.filename!==t.filename)return null;let i=this.migrateStepInputs(r.parsedSteps,n,r.stepInputs);return this.editDialog={...r,parsedSteps:n,stepInputs:i.inputs,droppedOverrides:i.dropped,reparsing:!1,parseError:``},n}catch(t){return e&&this.editDialog&&(this.editDialog={...this.editDialog,reparsing:!1,parseError:t?.message||`Could not parse tasks in this handoff.`}),null}}async saveEditHandoff(){let e=this.editDialog;if(!e||e.loading||e.saving)return;if(this.runActive){this.toast(`Stop the active run before editing a handoff.`,`info`);return}let t=this.currentRunnerId();this.editDialog={...e,saving:!0,reparsing:!1,error:``,parseError:``};try{let e=this.editDialog,n;try{n=await A.previewImporter(e.stepsImporter||`markdown-tasks`,{content:e.content,source_name:e.filename,mode:e.parser})}catch(t){this.editDialog={...e,saving:!1,reparsing:!1,error:t?.message||`Could not parse tasks before saving.`};return}let r=this.normalizeParsedSteps(n.tasks||[]),i=this.migrateStepInputs(e.parsedSteps,r,e.stepInputs);e={...e,parsedSteps:r,stepInputs:i.inputs,droppedOverrides:i.dropped},this.editDialog=e;let a=e.content.replace(/\r\n?/g,`
`);a!==e.originalContent.replace(/\r\n?/g,`
`)&&(await A.updateFile(e.filename,a),e={...e,content:a,originalContent:a},this.editDialog=e);let o={filename:e.filename,mode:e.mode,importer:e.stepsImporter||`markdown-tasks`,steps_mode:e.parser,enabled:e.enabled};if(this.modelSettings?.enable_step_models&&this.modelSettings?.model_supported){let t=e.model.trim(),n=t&&t===e.rawModel?e.modelEngine||``:this.engineForModel(t);o.model=t,o.engine=n;let r={};for(let t of e.parsedSteps){if(t.action||t.kind===`action`)continue;let n=String(e.stepInputs[t.key]??``).trim();if(!n)continue;let i=e.savedStepModels?.[t.key],a=i&&i.model===n?i.engine||``:this.engineForModel(n);r[t.key]={model:n,engine:a}}o.replace_step_models=!0,o.step_models=r}await A.patchQueueFile(e.filename,o,t),this.editDialog=null,this.toast(`Handoff saved.`,`success`),await ld(),await this.loadQueue(t)}catch(e){D(`edit_handoff`,{ok:!1,error:e}),this.editDialog&&={...this.editDialog,saving:!1,reparsing:!1,error:e?.message||`Could not save the handoff.`}}}async handleRun(e){let{filename:t}=e.detail,n=this.currentRunnerId();await V.startRun([t],n)?(this.toast(`Run started`,`success`),this.dispatchEvent(new CustomEvent(`navigate-tab`,{detail:`runner`,bubbles:!0,composed:!0}))):this.toast(B.get().lastError||`Could not start the run.`,`error`)}async runQueue(){let e=this.currentRunnerId(),t=R.getFiles(e).filter(e=>e.enabled);t.length?await V.startRun(t.map(e=>e.filename),e)?(this.toast(`Queue started`,`success`),this.dispatchEvent(new CustomEvent(`navigate-tab`,{detail:`runner`,bubbles:!0,composed:!0}))):this.toast(B.get().lastError||`Could not start the queue.`,`error`):this.toast(`Enable at least one handoff before starting the queue.`,`info`)}async stopQueue(){await V.stopRun()?this.toast(`Stopping run…`,`info`):this.toast(B.get().lastError||`No run is in progress.`,`info`)}async handleRunnerChange(e){let t=e.target.value;ud(t),R.setActiveRunner(t),this.runnerMenuOpen=!1,await Promise.all([this.loadModelContext(t),this.loadQueue(t)])}async addRunner(){let e=`Runner ${H.get().runners.length+1}`,t=window.prompt(`New runner name`,e);if(t&&t.trim())try{let e=await dd(t.trim(),this.currentRunnerId());if(!e)return;R.setActiveRunner(e.id),await this.loadQueue(e.id),this.toast(`Runner "${e.name}" added`)}catch(e){D(`add_runner`,{ok:!1,error:e}),this.toast(e?.message||`Could not add runner.`,`error`)}}async renameRunner(){let e=cd();if(!e||e.is_default)return;let t=window.prompt(`Rename runner`,e.name);if(t&&t.trim()&&t.trim()!==e.name)try{await ef(e.id,t.trim()),this.toast(`Runner renamed`)}catch(e){D(`rename_runner`,{ok:!1,error:e}),this.toast(e?.message||`Could not rename runner.`,`error`)}}async removeRunner(){let e=cd();if(e&&!e.is_default&&confirm(`Remove runner "${e.name}"? Its saved queue and configuration will be deleted.`))try{await tf(e.id);let t=this.currentRunnerId();R.setActiveRunner(t),await this.loadQueue(t),this.toast(`Runner removed`)}catch(e){D(`remove_runner`,{ok:!1,error:e}),this.toast(e?.message||`Could not remove runner.`,`error`)}}configureRunner(){this.runnerMenuOpen=!1,this.dispatchEvent(new CustomEvent(`navigate-tab`,{detail:`settings`,bubbles:!0,composed:!0}))}triggerFilePicker(){this.renderRoot.querySelector(`#queueFileInput`)?.click()}onFileInputChange(e){let t=e.target,n=Array.from(t.files||[]);t.value=``,n.length&&this.handleUploadFiles(n)}async resolveImporterId(){try{let e=await A.getPlugins(),t=(Array.isArray(e?.plugins)?e.plugins:[]).find(e=>e.kind===`importer`&&e.enabled&&e.healthy!==!1);return t?String(t.id):``}catch{return``}}async handleUploadFiles(e){let t=Array.from(e),n=t.filter(e=>/\.md$/i.test(e.name));if(!n.length){this.toast(`Only .md files can be added.`,`error`);return}n.length<t.length&&this.toast(`${t.length-n.length} non-markdown file(s) skipped.`,`info`);let r=await Promise.all(n.map(async e=>{let t=await e.text();return{name:e.name,content:t,title:function(e){for(let t of e.split(`
`,200)){let e=t.trim().replace(/^#+\s*/,``);if(e)return e.slice(0,120)}return`Untitled handoff`}(t),tasks:null,error:``}})),i=await this.resolveImporterId();i&&await Promise.all(r.map(async e=>{try{e.tasks=((await A.previewImporter(i,{content:e.content,source_name:e.name,mode:`auto`,include_completed:!1})).tasks||[]).filter(e=>!e.completed).length}catch(t){e.error=t?.message||`Preview failed`}})),this.uploadDialog={entries:r,asSteps:!!i,enabled:!0,importerId:i,saving:!1}}uploadModeLabel(e,t){if(e.error)return`Preview failed`;let n=e.tasks??0;return t&&n>=2?`Steps · ${n} tasks`:n===1?`Single task`:n===0?`No tasks`:`Single handoff`}async confirmUploads(){let e=this.uploadDialog;if(!e||e.saving)return;let t=this.currentRunnerId();this.uploadDialog={...e,saving:!0};let n=[],r=[];try{for(let t of e.entries)try{let i=(await A.createFile(t.name,t.content)).filename||t.name;i!==t.name&&r.push(`${t.name} → ${i}`),n.push({filename:i,steps:e.asSteps&&(t.tasks??0)>=2})}catch(e){this.toast(`${t.name}: ${e?.message||`Could not add file.`}`,`error`)}for(let r of n)try{r.steps&&await A.setFileMode(r.filename,`steps`,t,{importer:e.importerId||`markdown-tasks`}),e.enabled||await A.setFileEnabled(r.filename,!1,t)}catch(e){this.toast(`${r.filename}: ${e?.message||`Could not update queue row.`}`,`error`)}}finally{this.uploadDialog&&={...this.uploadDialog,saving:!1}}this.uploadDialog=null,n.length&&(this.toast(`Added ${n.length} handoff${n.length===1?``:`s`}`+(r.length?` · saved as ${r.join(`, `)}`:``)+`.`,`success`),await ld(),await this.loadQueue(t))}openNewHandoff(){this.newDialog={filename:`handoff.md`,content:cm,saving:!1}}async confirmNewHandoff(){let e=this.newDialog;if(!e||e.saving)return;let t=e.filename.trim()||`handoff.md`;this.newDialog={...e,saving:!0};try{let n=await A.createFile(t,e.content);this.newDialog=null,this.toast(`Handoff created as ${n.filename||t}.`,`success`),await ld(),await this.loadQueue(this.currentRunnerId())}catch(e){D(`create_handoff`,{ok:!1,error:e}),this.toast(e?.message||`Could not create the handoff.`,`error`),this.newDialog&&={...this.newDialog,saving:!1}}}async openFileDialog(e,t){this.fileDialog={mode:e,filename:t,content:``,loading:!0,saving:!1,error:``};try{let e=await A.getFileContent(t);if(!this.fileDialog||this.fileDialog.filename!==t)return;this.fileDialog={...this.fileDialog,content:e.content||``,loading:!1}}catch(e){if(!this.fileDialog||this.fileDialog.filename!==t)return;this.fileDialog={...this.fileDialog,loading:!1,error:e?.message||`Could not load the file.`}}}async saveFileDialog(){let e=this.fileDialog;if(e&&e.mode===`edit`&&!e.saving){this.fileDialog={...e,saving:!0,error:``};try{await A.updateFile(e.filename,e.content),this.fileDialog=null,this.toast(`Saved ${e.filename}.`,`success`),await this.loadQueue(this.currentRunnerId())}catch(e){D(`edit_handoff`,{ok:!1,error:e}),this.fileDialog&&={...this.fileDialog,saving:!1,error:e?.message||`Could not save the file.`}}}}async openImportDialog(){let e=await this.resolveImporterId();e?this.importDialog={importerId:e,content:``,sourceName:`tasks.md`,mode:`auto`,url:``,loading:!1,fetching:!1,saving:!1,error:``,preview:null,selected:[],includeCompleted:!1,enabled:!0,addMode:`files`}:this.toast(`No enabled task importer is available. Enable one in Settings → Plugins.`,`info`)}updateImport(e){this.importDialog&&={...this.importDialog,...e}}async fetchImportUrl(){let e=this.importDialog;if(!e||e.fetching)return;let t=e.url.trim();if(!t)this.updateImport({error:`Enter a URL to fetch.`});else{this.updateImport({fetching:!0,error:``});try{let n=await A.fetchImporter(e.importerId,t);this.updateImport({fetching:!1,content:n.content||``,sourceName:n.source_name||e.sourceName||`imported.md`,preview:null,selected:[]}),this.toast(`Fetched markdown; review and preview tasks.`,`success`)}catch(e){D(`fetch_import`,{ok:!1,error:e}),this.updateImport({fetching:!1,error:e?.message||`Could not fetch URL.`})}}}async previewImport(){let e=this.importDialog;if(e&&!e.loading){if(!e.content.trim())this.updateImport({error:`Paste or fetch some markdown first.`});else{this.updateImport({loading:!0,error:``,preview:null});try{let t=await A.previewImporter(e.importerId,{content:e.content,source_name:e.sourceName||`tasks.md`,mode:e.mode}),n=t.tasks||[],r=n.filter(e=>!e.completed).map(e=>e.index);this.updateImport({loading:!1,preview:t,selected:r,addMode:(n.length,`files`)})}catch(e){D(`preview_import`,{ok:!1,error:e}),this.updateImport({loading:!1,preview:null,error:e?.message||`Could not preview tasks.`})}}}}toggleImportTask(e){let t=this.importDialog;if(!t||e.completed&&!t.includeCompleted)return;let n=t.selected.includes(e.index)?t.selected.filter(t=>t!==e.index):[...t.selected,e.index];this.updateImport({selected:n})}toggleIncludeCompleted(e){let t=this.importDialog;if(!t)return;let n=e.target.checked,r=t.preview?.tasks||[],i=new Set(r.filter(e=>e.completed).map(e=>e.index)),a=n?[...t.selected,...r.filter(e=>e.completed&&!t.selected.includes(e.index)).map(e=>e.index)]:t.selected.filter(e=>!i.has(e));this.updateImport({includeCompleted:n,selected:a})}async commitImport(){let e=this.importDialog;if(!e||e.saving)return;let t=e.preview;if(!t||!t.preview_hash||!t.source?.hash){this.updateImport({error:`Preview the source before adding tasks.`});return}if(!e.selected.length){this.updateImport({error:`Select at least one task to add.`});return}this.updateImport({saving:!0,error:``});let n={content:e.content,source_name:t.source?.name||e.sourceName||`tasks.md`,source_hash:t.source.hash,preview_hash:t.preview_hash,indexes:e.selected,mode:e.mode,include_completed:e.includeCompleted,enabled:e.enabled};try{let t=e.addMode===`substeps`&&e.selected.length>=2?await A.addImporterSubsteps(e.importerId,n):await A.addImporter(e.importerId,n),r=Array.isArray(t?.added)?t.added.length:0;this.importDialog=null,this.toast(`Added ${r} handoff${r===1?``:`s`}.`,`success`),await ld(),await this.loadQueue(this.currentRunnerId())}catch(e){D(`import_tasks`,{ok:!1,error:e}),this.importDialog&&={...this.importDialog,saving:!1,error:e?.message||`The import failed.`}}}handleDrop(e){e.dataTransfer?.files&&e.dataTransfer.files.length&&(e.preventDefault(),e.stopPropagation(),this.dragOver=!1,this.dragOverFiles=!1,this.handleUploadFiles(e.dataTransfer.files))}renderRunnerMenu(){let e=cd();return y`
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
    `}renderUploadDialog(){let e=this.uploadDialog;return e?y`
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
              ${e.entries.map((t,n)=>{var r;let i=this.uploadModeLabel(t,e.asSteps);return y`
                  <div class="upload-row">
                    <div class="upload-row-main">
                      <strong title=${t.name}>${t.name}</strong>
                      <span class="muted">${t.error||`${t.title} · ${r=new Blob([t.content]).size,Number.isFinite(r)?r<1024?`${r} B`:r<1048576?`${(r/1024).toFixed(+(r<10240))} KB`:`${(r/1048576).toFixed(1)} MB`:``}`}</span>
                    </div>
                    <span class="badge ${i.startsWith(`Steps`)?`is-steps`:``}">${i}</span>
                  </div>
                `})}
            </div>
            ${e.importerId?y`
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
                `:b}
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
              ${e.saving?`Adding…`:`Add ${e.entries.length} handoff${e.entries.length===1?``:`s`}`}
            </button>
          </div>
        </div>
      </div>
    `:b}renderNewDialog(){let e=this.newDialog;return e?y`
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
                @keydown=${e=>{(e.metaKey||e.ctrlKey)&&e.key===`Enter`&&this.confirmNewHandoff()}}
              ></textarea>
            </label>
          </div>
          <div class="modal-foot">
            <button class="btn" @click=${()=>this.newDialog=null} ?disabled=${e.saving}>Cancel</button>
            <button class="btn btn-primary" @click=${this.confirmNewHandoff} ?disabled=${e.saving}>
              ${e.saving?`Creating…`:`Create handoff`}
            </button>
          </div>
        </div>
      </div>
    `:b}renderFileDialog(){let e=this.fileDialog;if(!e)return b;let t=e.mode===`edit`;return y`
      <div class="modal-backdrop" @mousedown=${this.closeDialogsOnBackdrop}>
        <div class="modal is-wide" role="dialog" aria-modal="true" aria-label=${t?`Edit handoff`:`Preview handoff`}>
          <div class="modal-head">
            <div>
              <h3>${t?`Edit handoff`:`Preview handoff`}</h3>
              <p class="modal-sub">${e.filename}</p>
            </div>
            <button class="btn" @click=${()=>this.fileDialog=null} aria-label="Close">✕</button>
          </div>
          <div class="modal-body">
            ${e.error?y`<div class="error">${e.error}</div>`:b}
            ${e.loading?y`<p class="hint">Loading…</p>`:t?y`
                    <label class="field">
                      <span>Content</span>
                      <textarea
                        class="code"
                        .value=${e.content}
                        @input=${t=>this.fileDialog={...e,content:t.target.value}}
                      ></textarea>
                    </label>
                  `:y`<pre class="content">${e.content}</pre>`}
          </div>
          <div class="modal-foot">
            <button class="btn" @click=${()=>this.fileDialog=null} ?disabled=${e.saving}>
              ${t?`Cancel`:`Close`}
            </button>
            ${t?y`
                  <button
                    class="btn btn-primary"
                    @click=${this.saveFileDialog}
                    ?disabled=${e.loading||e.saving}
                  >${e.saving?`Saving…`:`Save file`}</button>
                `:b}
          </div>
        </div>
      </div>
    `}renderEditDialog(){let e=this.editDialog;if(!e)return b;let t=!!this.modelSettings?.enable_step_models,n=!!(t&&this.modelSettings?.model_supported);String(this.modelSettings?.engine||``);let r=function(e){let t=String(e?.engine||``);if(t===`api`)return String(e?.api_model||`server default`);if(t===`opencode`)return String(e?.opencode_model||`default model`);if(t===`local`){let t=String(e?.model_path||``);return t?t.split(/[\\/]/).pop()||t:`no model selected`}return t===`cli`?String(e?.cli_model||`engine default`):`not configurable`}(this.modelSettings),i=`edit-handoff-model-options`,a=e.model.trim(),o=a&&a===e.rawModel?e.modelEngine:this.engineForModel(a),s=String(this.modelSettings?.engine||``),c=[...this.availableEngines.length?this.availableEngines:[{id:`opencode`,name:`OpenCode`,enabled:!0},{id:`cli`,name:`Custom CLI`,enabled:!0},{id:`local`,name:`Local llama.cpp`,enabled:!0},{id:`api`,name:`Local API`,enabled:!0}]];s&&!c.some(e=>e.id===s)&&c.unshift({id:s,name:`${s} (current)`,enabled:!0});let l=e.stepDraft.type||`prompt`,u={prompt:`e.g. Update the changelog`,backup:`Backup checkpoint`,agent:`Change agent`,command:`Custom action`};return y`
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
            ${e.error?y`<div class="notice is-error">${e.error}</div>`:b}
            ${e.loading?y`<p class="hint">Loading handoff…</p>`:y`
                  <label class="field">
                    <span>Content</span>
                    <textarea
                      class="code"
                      spellcheck="false"
                      .value=${e.content}
                      ?disabled=${e.saving}
                      @input=${e=>this.updateEdit({content:e.target.value})}
                    ></textarea>
                  </label>
                  <div class="edit-state-grid">
                    <label class="field">
                      <span>Run mode</span>
                      <select
                        .value=${e.mode}
                        ?disabled=${e.saving}
                        @change=${e=>this.updateEdit({mode:e.target.value})}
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
                        @change=${e=>{this.updateEdit({parser:e.target.value}),this.reparseEditTasks()}}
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
                        @change=${e=>this.updateEdit({enabled:e.target.checked})}
                      >
                      <span>Enabled in queue</span>
                    </label>
                  </div>
                  ${t?this.modelSettings?.model_supported?y`
                          <label class="field model-edit-field">
                            <span>Handoff model override</span>
                            <div class="model-edit-line">
                              <input
                                type="text"
                                list=${i}
                                spellcheck="false"
                                placeholder=${`Default · ${r}`}
                                .value=${e.model}
                                ?disabled=${e.saving}
                                @input=${e=>this.updateEdit({model:e.target.value})}
                              >
                              ${this.ignoredEngineBadge(o||``)}
                            </div>
                          </label>
                        `:y`<p class="hint">Model overrides are not available for this engine.</p>`:y`<p class="hint">Model overrides are off. Enable “Per-step model overrides” in Settings → Engine to configure handoff and step models.</p>`}
                  <div class="edit-steps-section">
                    <div class="edit-steps-head">
                      <div>
                        <strong>Tasks &amp; step models</strong>
                        <span class="hint">${e.parsedSteps.length} task${e.parsedSteps.length===1?``:`s`} · applied when run mode is Steps</span>
                      </div>
                      <button
                        class="btn btn-small"
                        type="button"
                        ?disabled=${e.loading||e.saving||e.reparsing}
                        @click=${()=>void this.reparseEditTasks()}
                      >${e.reparsing?`Parsing…`:`Reparse tasks`}</button>
                    </div>
                    ${e.parseError?y`<div class="notice is-error">${e.parseError}</div>`:b}
                    ${e.droppedOverrides.length?y`<div class="notice is-warn">Saved model override${e.droppedOverrides.length===1?``:`s`} for ${e.droppedOverrides.join(`, `)} no longer match a task after re-parsing and will be removed on save.</div>`:b}
                    ${e.reparsing?y`<p class="hint">Parsing tasks…</p>`:e.parsedSteps.length?e.parsedSteps.map(t=>{let a=e.stepInputs[t.key]??``,o=e.savedStepModels?.[t.key],s=a.trim(),c=s&&o&&o.model===s?o.engine||``:this.engineForModel(s),l=e.loading||e.saving||e.reparsing;return y`
                              <div class="edit-step-row">
                                <div class="edit-step-main">
                                  <strong>${t.index+1}. ${t.title}${t.completed?` ✓`:``}</strong>
                                  <span>${t.action?`action · ${function(e){if(!e)return``;if(e.type===`backup`)return`backup checkpoint`;if(e.type===`agent`)return`change agent${e.engine?` · ${e.engine}`:``}${e.model?` · ${e.model}`:``}`;if(e.type===`command`){let t=String(e.command||``).split(`
`)[0].slice(0,70);return`custom command${t?` · ${t}`:``}`}return String(e.type||`action`)}(t.action)} · lines ${t.start_line}–${t.end_line}${t.section?` · ${t.section}`:``}`:`${t.kind} · lines ${t.start_line}–${t.end_line}${t.section?` · ${t.section}`:``}`}</span>
                                </div>
                                <div class="edit-step-side">
                                  ${n&&!t.action&&t.kind!==`action`?y`
                                        <label class="edit-step-model">
                                          <span>Model</span>
                                          <input
                                            type="text"
                                            list=${i}
                                            spellcheck="false"
                                            placeholder=${`Default · ${e.model.trim()||r}`}
                                            .value=${a}
                                            ?disabled=${e.saving}
                                            @input=${n=>this.updateEdit({stepInputs:{...e.stepInputs,[t.key]:n.target.value}})}
                                          >
                                          ${this.ignoredEngineBadge(c||``)}
                                        </label>
                                      `:b}
                                  ${this.editStepFormat(e)?y`
                                        <div class="edit-step-actions">
                                          <button
                                            class="btn step-mini"
                                            type="button"
                                            title="Move step up"
                                            aria-label=${`Move ${t.title} up`}
                                            ?disabled=${l||t.index===0}
                                            @click=${()=>this.moveEditStep(t.index,-1)}
                                          >↑</button>
                                          <button
                                            class="btn step-mini"
                                            type="button"
                                            title="Move step down"
                                            aria-label=${`Move ${t.title} down`}
                                            ?disabled=${l||t.index===e.parsedSteps.length-1}
                                            @click=${()=>this.moveEditStep(t.index,1)}
                                          >↓</button>
                                          <button
                                            class="btn btn-small btn-danger"
                                            type="button"
                                            title="Delete step from markdown"
                                            aria-label=${`Delete ${t.title}`}
                                            ?disabled=${l}
                                            @click=${()=>this.deleteEditStep(t.index)}
                                          >Delete</button>
                                        </div>
                                      `:b}
                                </div>
                              </div>
                            `}):y`<p class="hint">No tasks detected. In single mode this handoff still runs as one step.</p>`}
                    ${this.editStepFormat(e)?y`
                          <div class="edit-step-add">
                            <div class="edit-step-add-head">
                              <strong>Add step or action</strong>
                              <span class="hint">Writes a new task into the markdown; the parser stays the source of truth.</span>
                            </div>
                            <div class="edit-step-add-grid ${l===`prompt`?``:`is-action`}">
                              <label class="field">
                                <span>Type</span>
                                <select
                                  class="step-add-type"
                                  .value=${l}
                                  ?disabled=${e.saving||e.reparsing}
                                  @change=${e=>this.updateStepDraft({type:e.target.value})}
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
                                  @change=${e=>this.updateStepDraft({placement:e.target.value})}
                                >
                                  <option value="end">End of handoff</option>
                                  ${e.parsedSteps.map(e=>y`<option value=${`after:${e.index}`}>Step ${e.index+1}: ${e.title}</option>`)}
                                </select>
                              </label>
                              <label class="field">
                                <span>Title</span>
                                <input
                                  type="text"
                                  spellcheck="false"
                                  placeholder=${u[l]||u.prompt}
                                  .value=${e.stepDraft.title}
                                  ?disabled=${e.saving||e.reparsing}
                                  @input=${e=>this.updateStepDraft({title:e.target.value})}
                                >
                              </label>
                            </div>
                            ${l===`prompt`?y`
                                  <label class="field">
                                    <span>Step body (optional)</span>
                                    <textarea
                                      rows="3"
                                      spellcheck="false"
                                      placeholder="Extra instructions for this step"
                                      .value=${e.stepDraft.body}
                                      ?disabled=${e.saving||e.reparsing}
                                      @input=${e=>this.updateStepDraft({body:e.target.value})}
                                    ></textarea>
                                  </label>
                                `:b}
                            ${l===`agent`?y`
                                  <div class="edit-step-add-grid">
                                    <label class="field">
                                      <span>Engine</span>
                                      <select
                                        class="step-add-engine"
                                        .value=${e.stepDraft.engine}
                                        ?disabled=${e.saving||e.reparsing}
                                        @change=${e=>this.updateStepDraft({engine:e.target.value})}
                                      >
                                        <option value="">Keep current engine</option>
                                        ${c.map(e=>y`<option value=${e.id} ?disabled=${!e.enabled}>${e.name}${e.enabled?``:` (disabled)`}</option>`)}
                                      </select>
                                    </label>
                                    <label class="field">
                                      <span>Model (optional)</span>
                                      <input
                                        type="text"
                                        list=${i}
                                        spellcheck="false"
                                        placeholder="Keep engine default"
                                        .value=${e.stepDraft.model}
                                        ?disabled=${e.saving||e.reparsing}
                                        @input=${e=>this.updateStepDraft({model:e.target.value})}
                                      >
                                    </label>
                                  </div>
                                `:b}
                            ${l===`command`?y`
                                  <div class="edit-step-add-grid">
                                    <label class="field">
                                      <span>Command</span>
                                      <textarea
                                        rows="3"
                                        spellcheck="false"
                                        placeholder="npm test"
                                        .value=${e.stepDraft.command}
                                        ?disabled=${e.saving||e.reparsing}
                                        @input=${e=>this.updateStepDraft({command:e.target.value})}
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
                                        @input=${e=>this.updateStepDraft({timeout:e.target.value})}
                                      >
                                    </label>
                                  </div>
                                `:b}
                            ${l===`backup`?y`<p class="hint">Creates a backup checkpoint snapshot in the backups folder before the following step runs.</p>`:b}
                            <div class="edit-step-add-actions">
                              <button
                                class="btn btn-small"
                                type="button"
                                ?disabled=${e.saving||e.reparsing}
                                @click=${this.addEditStep}
                              >+ ${l===`prompt`?`Add step`:`Add action`}</button>
                              <span class="hint">Reordering and deleting also rewrite the markdown task lines.</span>
                            </div>
                          </div>
                        `:y`<p class="hint">Whole-document mode runs the file as one step. Choose another step parser to add, reorder, or delete steps.</p>`}
                  </div>
                  <datalist id=${i}>
                    ${this.modelSuggestions.map(e=>y`<option value=${e.value}>${e.engine||``}</option>`)}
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
            >${e.saving?`Saving…`:`Save changes`}</button>
          </div>
        </div>
      </div>
    `}renderImportDialog(){let e=this.importDialog;if(!e)return b;let t=e.preview,n=t?.tasks||[];return y`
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
            ${e.error?y`<div class="error">${e.error}</div>`:b}
            <div class="row-actions">
              <label class="field" style="flex:1;min-width:220px">
                <span>Fetch markdown URL</span>
                <input
                  placeholder="https://example.com/plan.md"
                  .value=${e.url}
                  @input=${e=>this.updateImport({url:e.target.value})}
                >
              </label>
              <button class="btn" @click=${this.fetchImportUrl} ?disabled=${e.fetching}>
                ${e.fetching?`Fetching…`:`Fetch`}
              </button>
            </div>
            <div class="row-actions">
              <label class="field" style="min-width:220px">
                <span>Source name</span>
                <input
                  .value=${e.sourceName}
                  @input=${e=>this.updateImport({sourceName:e.target.value})}
                >
              </label>
              <label class="field">
                <span>Mode</span>
                <select
                  .value=${e.mode}
                  @change=${e=>this.updateImport({mode:e.target.value})}
                >
                  <option value="auto">Auto (detect)</option>
                  <option value="checkbox">Checkboxes</option>
                  <option value="numbered">Numbered list</option>
                  <option value="sections">Sections (headings)</option>
                  <option value="document">Whole document</option>
                </select>
              </label>
              <button class="btn" @click=${this.previewImport} ?disabled=${e.loading}>
                ${e.loading?`Previewing…`:`Preview tasks`}
              </button>
            </div>
            <label class="field">
              <span>Markdown source</span>
              <textarea
                class="code"
                style="min-height:150px"
                placeholder="# Plan&#10;&#10;- [ ] First task&#10;- [ ] Second task"
                .value=${e.content}
                @input=${e=>this.updateImport({content:e.target.value,preview:null,selected:[]})}
              ></textarea>
            </label>
            ${t?y`
                  <div class="switch-row">
                    <div>
                      <strong>${n.length} task${n.length===1?``:`s`} found</strong>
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
                      @change=${e=>this.updateImport({addMode:e.target.value})}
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
                        @change=${e=>this.updateImport({enabled:e.target.checked})}
                      >
                      Enabled
                    </label>
                  </div>
                  <div class="preview-list">
                    ${n.map(t=>{var n;let r=t.completed&&!e.includeCompleted,i=e.selected.includes(t.index);return y`
                        <label class="import-row ${r?`is-disabled`:``}">
                          <input
                            type="checkbox"
                            .checked=${i}
                            ?disabled=${r}
                            @change=${()=>this.toggleImportTask(t)}
                          >
                          <div class="upload-row-main">
                            <strong>${t.index+1}. ${t.title}</strong>
                            <span class="muted">
                              ${(n=t.kind)===`checkbox`?`Checkbox`:n===`numbered`?`Numbered`:n===`heading`||n===`sections`?`Section`:n===`document`?`Document`:n||`Task`} · lines ${t.start_line}–${t.end_line}${t.section?` · ${t.section}`:``}
                              ${t.completed?` · completed`:``}
                            </span>
                          </div>
                        </label>
                      `})}
                  </div>
                `:b}
          </div>
          <div class="modal-foot">
            <button class="btn" @click=${()=>this.importDialog=null} ?disabled=${e.saving}>Cancel</button>
            <button
              class="btn btn-primary"
              @click=${this.commitImport}
              ?disabled=${e.saving||!t||!e.selected.length}
            >${e.saving?`Adding…`:`Add ${e.selected.length||``} selected`}</button>
          </div>
        </div>
      </div>
    `}render(){let e=cd(),t=this.currentRunnerId(),n=R.getFiles(t),r=this.filter.trim().toLowerCase(),i=n.filter(e=>!r||e.filename.toLowerCase().includes(r)||e.title.toLowerCase().includes(r)),a=n.some(e=>e.enabled),o=H.get().runners,s=n.filter(e=>e.enabled).length;return y`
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
          <button class="btn" type="button" ?disabled=${this.runActive||this.loading||R.loading} @click=${this.refreshQueue}>Refresh</button>
          ${this.runActive?y`<button class="btn btn-danger" type="button" @click=${this.stopQueue}>Stop run</button>`:y`<button class="btn btn-primary" type="button" @click=${this.runQueue} ?disabled=${!a||!!H.get().busy.create}>▶ Run queue</button>`}
        </div>
      </div>

      <section class="card">
        <div class="queue-toolbar">
          <div class="runner-control">
            <span class="control-label">Runner</span>
            <div class="runner-row">
              <select class="runner-select" aria-label="Runner" @change=${this.handleRunnerChange} ?disabled=${this.runActive}>
                ${o.map(e=>y`<option value=${e.id} ?selected=${e.id===t}>
                      ${e.name}${e.is_default?``:` (${e.enabled_count}/${e.queue_count})`}
                    </option>`)}
              </select>
              <button
                class="icon-btn"
                type="button"
                @click=${()=>this.runnerMenuOpen=!this.runnerMenuOpen}
                title="Runner settings"
                aria-label="Runner settings"
                aria-expanded=${this.runnerMenuOpen?`true`:`false`}
              >⚙</button>
              ${this.runnerMenuOpen?this.renderRunnerMenu():``}
            </div>
            <span class="runner-meta">
              ${e?`${e.enabled_count} enabled of ${e.queue_count} handoff${e.queue_count===1?``:`s`}`:``}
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
              @input=${e=>this.filter=e.target.value}
            >
            ${this.filter?y`<button class="search-clear" type="button" title="Clear filter" aria-label="Clear filter" @click=${()=>this.filter=``}>✕</button>`:b}
          </label>
          <span class="list-count">
            ${n.length?`${i.length} shown · ${s} enabled of ${n.length}`:`No handoffs`}
          </span>
        </div>

        ${!a&&n.length?y`<div class="notice is-warn">No handoff enabled — enable at least one file to run this runner's queue.</div>`:b}
        ${R.error?y`<div class="notice is-error">Error: ${R.error}</div>`:b}
        ${H.get().error?y`<div class="notice is-error">Error: ${H.get().error}</div>`:b}

        <div
          class="tree ${this.dragOver?`dragover`:``}"
          @queue-row-move=${this.handleMove}
          @queue-row-toggle=${this.handleToggle}
          @queue-row-delete=${this.handleDelete}
          @queue-row-run=${this.handleRun}
          @queue-row-preview=${this.handlePreviewRow}
          @queue-row-edit=${this.handleEditRow}
          @queue-row-github-readonly=${this.handleGithubReadonly}
          @queue-row-parser-change=${this.handleParserChange}
          @queue-row-drop=${this.handleDropRow}
          @dragover=${e=>{e.preventDefault(),this.dragOver=!0}}
          @dragleave=${()=>this.dragOver=!1}
          @drop=${this.handleDrop}
        >
          ${this.loading||R.loading?y`<div class="spinner">Loading queue…</div>`:i.length?i.map((e,t)=>y`<queue-row
                      .file=${e}
                      .index=${t}
                      .total=${i.length}
                      .isRunning=${this.runActive}
                      .modelSettings=${this.modelSettings}
                      .modelSuggestions=${this.modelSuggestions}
                      @queue-row-model-change=${this.handleModelChange}
                      @queue-row-step-model-change=${this.handleStepModelChange}
                      @queue-row-set-mode=${this.handleModeChange}
                    ></queue-row>`):n.length&&r?y`
                    <div class="empty">
                      <h3>No handoffs match “${this.filter.trim()}”</h3>
                      <p>Try a different filename or title, or clear the filter.</p>
                      <div class="empty-actions">
                        <button class="btn btn-small" type="button" @click=${()=>this.filter=``}>Clear filter</button>
                      </div>
                    </div>
                  `:y`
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
    `}},sm.styles=e`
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
  `,sm);U([w()],G.prototype,`loading`,void 0),U([w()],G.prototype,`runActive`,void 0),U([w()],G.prototype,`filter`,void 0),U([w()],G.prototype,`dragOver`,void 0),U([w()],G.prototype,`dragOverFiles`,void 0),U([w()],G.prototype,`runnerMenuOpen`,void 0),U([w()],G.prototype,`uploadDialog`,void 0),U([w()],G.prototype,`newDialog`,void 0),U([w()],G.prototype,`fileDialog`,void 0),U([w()],G.prototype,`editDialog`,void 0),U([w()],G.prototype,`importDialog`,void 0),U([w()],G.prototype,`modelSettings`,void 0),U([w()],G.prototype,`modelSuggestions`,void 0),U([w()],G.prototype,`availableEngines`,void 0),G=U([S(`queue-panel`)],G);var eh,th={play:`<path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none"/>`,eye:`<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>`,more:`<path d="M12 5h.01M12 12h.01M12 19h.01" stroke-width="2.6"/>`,edit:`<path d="M4 20h4l10-10-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>`};function nh(e){return tp(`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">`+(th[e]||``)+`</svg>`)}function rh(e){if(!e)return``;if(e.type===`backup`)return`backup checkpoint`;if(e.type===`agent`)return`change agent${e.engine?` · ${e.engine}`:``}${e.model?` · ${e.model}`:``}`;if(e.type===`command`){let t=String(e.command||``).split(`
`)[0].slice(0,60);return`custom command${t?` · ${t}`:``}`}return String(e.type||`action`)}var ih=(eh=class extends x{constructor(...e){super(...e),this.index=0,this.total=0,this.isRunning=!1,this.modelSettings={},this.modelSuggestions=[],this.menuOpen=!1,this.showPreview=!1,this.dragging=!1,this.dragOver=!1,this.repositionMenu=()=>{if(!this.menuOpen)return;let e=this.shadowRoot?.querySelector(`.row-menu`);e&&this.positionMenu(e)},this.onDocumentClick=e=>{this.menuOpen&&(e.composedPath().includes(this)||this.setMenuOpen(!1))}}relTime(e){if(!e)return``;let t=new Date(e),n=Date.now()-t.getTime(),r=Math.floor(n/1e3);if(r<60)return`${r}s ago`;let i=Math.floor(r/60);if(i<60)return`${i}m ago`;let a=Math.floor(i/60);return a<24?`${a}h ago`:`${Math.floor(a/24)}d ago`}connectedCallback(){super.connectedCallback(),document.addEventListener(`click`,this.onDocumentClick),window.addEventListener(`resize`,this.repositionMenu),window.addEventListener(`scroll`,this.repositionMenu,!0)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(`click`,this.onDocumentClick),window.removeEventListener(`resize`,this.repositionMenu),window.removeEventListener(`scroll`,this.repositionMenu,!0)}updated(){if(!this.menuOpen)return;let e=this.shadowRoot?.querySelector(`.row-menu`);if(e){if(typeof e.showPopover==`function`)try{e.matches(`:popover-open`)||e.showPopover()}catch{}this.positionMenu(e)}}positionMenu(e){let t=this.shadowRoot?.querySelector(`.row-menu-trigger`);if(!t)return;let n=t.getBoundingClientRect(),r=e.getBoundingClientRect(),i=r.width||207,a=r.height||222,o=Math.max(8,Math.min(n.right-i,window.innerWidth-i-8)),s=n.bottom+5;if(s+a>window.innerHeight-8){let e=n.top-a-5;s=e>=8?e:Math.max(8,window.innerHeight-a-8)}e.style.left=`${Math.round(o)}px`,e.style.top=`${Math.round(s)}px`}setMenuOpen(e){this.menuOpen=e,e?this.setAttribute(`data-menu-open`,``):this.removeAttribute(`data-menu-open`),this.requestUpdate()}move(e){this.dispatchEvent(new CustomEvent(`queue-row-move`,{detail:{dir:e,filename:this.file.filename},bubbles:!0,composed:!0}))}toggleEnabled(e){let t=e?.target?.checked??!this.file.enabled;this.dispatchEvent(new CustomEvent(`queue-row-toggle`,{detail:{filename:this.file.filename,enabled:t},bubbles:!0,composed:!0}))}deleteFile(){this.dispatchEvent(new CustomEvent(`queue-row-delete`,{detail:{filename:this.file.filename},bubbles:!0,composed:!0}))}runFile(){this.dispatchEvent(new CustomEvent(`queue-row-run`,{detail:{filename:this.file.filename},bubbles:!0,composed:!0}))}editFile(){this.dispatchEvent(new CustomEvent(`queue-row-edit`,{detail:{filename:this.file.filename},bubbles:!0,composed:!0}))}openMenu(){this.setMenuOpen(!this.menuOpen),this.dispatchEvent(new CustomEvent(`queue-row-menu`,{detail:{filename:this.file.filename,open:this.menuOpen},bubbles:!0,composed:!0}))}menuAction(e){this.setMenuOpen(!1);let t={filename:this.file.filename};e===`preview`?this.dispatchEvent(new CustomEvent(`queue-row-preview`,{detail:t,bubbles:!0,composed:!0})):e===`edit`?this.dispatchEvent(new CustomEvent(`queue-row-edit`,{detail:t,bubbles:!0,composed:!0})):e===`mode`?this.dispatchEvent(new CustomEvent(`queue-row-set-mode`,{detail:{...t,mode:this.file.mode===`steps`?`single`:`steps`},bubbles:!0,composed:!0})):e===`github-readonly`?this.dispatchEvent(new CustomEvent(`queue-row-github-readonly`,{detail:{...t,enabled:!this.file.githubReadonly},bubbles:!0,composed:!0})):e===`up`?this.move(`up`):e===`down`?this.move(`down`):e===`delete`&&this.deleteFile()}togglePreview(){this.showPreview=!this.showPreview,this.requestUpdate()}onKeyDown(e){e.altKey&&(e.key===`ArrowUp`?(e.preventDefault(),this.move(`up`)):e.key===`ArrowDown`&&(e.preventDefault(),this.move(`down`)))}onDragStart(e){this.isRunning||this.showPreview?e.preventDefault():(this.dragging=!0,this.requestUpdate(),e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,this.file.filename),this.dispatchEvent(new CustomEvent(`queue-row-drag-start`,{detail:{filename:this.file.filename},bubbles:!0,composed:!0})))}onDragOver(e){this.isRunning||this.showPreview||(e.preventDefault(),e.dataTransfer.dropEffect=`move`,this.dragOver=!0,this.requestUpdate())}onDragLeave(){this.dragOver=!1,this.requestUpdate()}onDrop(e){if(this.isRunning)return;e.preventDefault(),e.stopPropagation(),this.dragOver=!1,this.requestUpdate();let t=e.dataTransfer?.getData(`text/plain`);t&&t!==this.file.filename&&this.dispatchEvent(new CustomEvent(`queue-row-drop`,{detail:{from:t,to:this.file.filename},bubbles:!0,composed:!0}))}onDragEnd(){this.dragging=!1,this.dragOver=!1,this.requestUpdate(),this.dispatchEvent(new CustomEvent(`queue-row-drag-end`,{detail:{filename:this.file.filename},bubbles:!0,composed:!0}))}modelEditingEnabled(){return!!(this.modelSettings?.enable_step_models&&this.modelSettings?.model_supported)}activeEngine(){return String(this.modelSettings?.engine||``)}engineForModel(e){let t=this.modelSuggestions.find(t=>t.value===e);return t?t.engine:``}ignoredBadge(e){let t=this.activeEngine();return!e||!t||e===t?b:y`<span class="model-badge" title="Saved for another engine; ignored while running the current engine">ignored · ${e}</span>`}changeHandoffModel(e){let t=e.target.value.trim(),n=t&&t===(this.file.model||``)?this.file.modelEngine||``:this.engineForModel(t);this.dispatchEvent(new CustomEvent(`queue-row-model-change`,{detail:{filename:this.file.filename,model:t,engine:n},bubbles:!0,composed:!0}))}changeStepModel(e,t){let n=t.target.value.trim(),r=this.file.stepModels?.[e],i=n&&r&&r.model===n?r.engine||``:this.engineForModel(n);this.dispatchEvent(new CustomEvent(`queue-row-step-model-change`,{detail:{filename:this.file.filename,stepKey:e,model:n,engine:i},bubbles:!0,composed:!0}))}modelOptionsList(e){return y`
      <datalist id=${e}>
        ${this.modelSuggestions.map(e=>y`
          <option value=${e.value}>${e.engine?`${e.engine}`:``}</option>
        `)}
      </datalist>
    `}renderModelConfig(e){if(!this.modelSettings?.enable_step_models)return b;if(!this.modelSettings?.model_supported)return y`<div class="model-hint">Model overrides are not available for this engine.</div>`;let t=this.activeEngine(),n=function(e){let t=String(e?.engine||``);if(t===`api`)return String(e?.api_model||`server default`);if(t===`opencode`)return String(e?.opencode_model||`default model`);if(t===`local`){let t=String(e?.model_path||``);return t?t.split(/[\\/]/).pop()||t:`no model selected`}return t===`cli`?String(e?.cli_model||`engine default`):`not configurable`}(this.modelSettings),r=`queue-row-models-${this.file.filename.replace(/[^a-zA-Z0-9_-]+/g,`-`)}`,i=this.file.model||``,a=this.file.modelEngine||``,o=e.length?e.map(e=>{if(e.action)return y`
              <div class="preview-item">
                <div class="preview-item-main">
                  <span class="preview-title">${e.index+1}. ${e.title}</span>
                  <span class="preview-meta">action · ${rh(e.action)} · lines ${e.start_line}–${e.end_line}</span>
                </div>
              </div>
            `;let t=this.file.stepModels?.[e.key],a=t?.model||``,o=`Default · ${i||n}`;return y`
            <div class="preview-item">
              <div class="preview-item-main">
                <span class="preview-title">${e.index+1}. ${e.title}</span>
                <span class="preview-meta">${e.kind} · lines ${e.start_line}–${e.end_line}${e.completed?` · completed`:``}${e.modelOverride?` · ${e.modelOverride}`:``}</span>
              </div>
              <label class="model-field step-model">
                <span>Model</span>
                <input
                  class="model-input"
                  type="text"
                  list=${r}
                  spellcheck="false"
                  .value=${a}
                  placeholder=${o}
                  ?disabled=${this.isRunning}
                  @change=${t=>this.changeStepModel(e.key,t)}
                >
                ${this.ignoredBadge(t?.engine||``)}
              </label>
            </div>
          `}):[y`<div class="empty">No tasks detected; this handoff runs as one step.</div>`];return y`
      <div class="model-config">
        <label class="model-field">
          <span>Handoff model</span>
          <input
            class="model-input"
            type="text"
            list=${r}
            spellcheck="false"
            .value=${i}
            placeholder=${`Default · ${n}`}
            ?disabled=${this.isRunning}
            @change=${this.changeHandoffModel}
          >
          ${this.ignoredBadge(a||``)}
        </label>
        <span class="model-hint">Applies to all steps unless overridden below${t?` · engine ${t}`:``}.</span>
      </div>
      ${this.file.stepsError?y`<div class="error">Error: ${this.file.stepsError}</div>`:b}
      ${e.length?y`<div class="preview-section">${o}</div>`:o[0]}
      ${this.modelOptionsList(r)}
    `}renderPreview(e){let t=new Map;for(let n of e){let e=n.section?.trim()||`General`;t.has(e)||t.set(e,[]),t.get(e).push(n)}let n=Array.from(t.entries()),r=!!(this.modelSettings?.enable_step_models&&this.modelSettings?.model_supported),i=n.length?n.map(([e,t])=>y`
          <div class="preview-section">
            <div class="preview-section-title">${e}</div>
            ${t.map(e=>y`
              <div class="preview-item">
                <div class="preview-item-main">
                  <span class="preview-title">${e.index+1}. ${e.title}${e.completed?y`<span class="done-tag">Done</span>`:b}</span>
                  <span class="preview-meta">${e.action?`action · ${rh(e.action)}`:e.kind} · lines ${e.start_line}–${e.end_line}</span>
                </div>
              </div>
            `)}
          </div>
        `):y`<div class="empty">No tasks detected; this handoff runs as one step.</div>`;return y`
      <div class="subpanel preview">
        <div class="subpanel-head">
          <div>
            <strong>Tasks &amp; models</strong>
            <span class="subpanel-meta">${e.length} task${e.length===1?``:`s`}</span>
          </div>
          <button class="btn-small" type="button" @click=${this.editFile} ?disabled=${this.isRunning}>
            ${nh(`edit`)}Edit handoff &amp; steps…
          </button>
        </div>
        ${r?this.renderModelConfig(e):y`
              ${this.renderModelConfig(e)}
              ${i}
            `}
      </div>
    `}render(){var e;if(!this.file)return y``;let t=this.file.steps||[];return y`
      <div
        class=${[`task`,this.file.enabled?``:`paused`,this.isRunning?`running`:``,this.dragging?`dragging`:``,this.dragOver?`dragover`:``].filter(Boolean).join(` `)}
        draggable=${!this.isRunning&&!this.showPreview}
        tabindex="0"
        @keydown=${this.onKeyDown}
        @dragstart=${this.onDragStart}
        @dragover=${this.onDragOver}
        @dragleave=${this.onDragLeave}
        @drop=${this.onDrop}
        @dragend=${this.onDragEnd}
        role="listitem"
        aria-grabbed=${this.isRunning?`true`:`false`}
      >
        <div class="task-head">
          <span class="handle" title="Drag to reorder" ?aria-disabled=${this.isRunning} aria-label="Drag handle">⋮⋮</span>
          <span class="index" title=${`Position ${this.index+1} of ${this.total}`}>${String(this.index+1).padStart(2,`0`)}</span>
          <div class="task-main">
            <div class="title-row">
              <span class="task-title" title=${this.file.filename}>${this.file.title}</span>
              ${this.file.enabled?y`<span class="badge is-on">Enabled</span>`:y`<span class="badge">Paused</span>`}
              ${this.file.githubReadonly?y`<span class="badge">GitHub RO</span>`:b}
              ${this.file.stepsMode?y`<span class="badge is-steps">Steps</span>`:b}
              ${this.file.changedSinceRun?y`<span class="badge is-warn">Changed</span>`:b}
              ${this.isRunning?y`<span class="badge is-live">Working</span>`:b}
              ${this.file.lastRun?y`<span class="badge is-${this.file.lastRun.status}">${(e=this.file.lastRun.status)===`success`?`Success`:e===`failed`?`Failed`:e===`cancelled`?`Cancelled`:e===`running`?`Running`:e===`skipped`?`Skipped`:e||``} ${this.relTime(this.file.lastRun.finished_at)}</span>`:b}
            </div>
            <div class="task-sub">
              <span class="filename" title=${this.file.filename}>${this.file.filename}</span>
              ${this.file.stepsMode?y`
                    <select
                      class="parser-select"
                      aria-label=${`Step parser for ${this.file.filename}`}
                      ?disabled=${this.isRunning}
                      .value=${this.file.stepParser||`auto`}
                      @change=${e=>this.dispatchEvent(new CustomEvent(`queue-row-parser-change`,{detail:{filename:this.file.filename,parser:e.target.value},bubbles:!0,composed:!0}))}
                    >
                      <option value="auto">auto parser</option>
                      <option value="checkbox">checkbox</option>
                      <option value="numbered">numbered</option>
                      <option value="headings">headings</option>
                    </select>
                  `:b}
            </div>
          </div>
          <div class="task-actions">
            <label class="switch" title=${this.file.enabled?`Pause handoff`:`Enable handoff`}>
              <input type="checkbox" ?checked=${this.file.enabled} ?disabled=${this.isRunning} @change=${this.toggleEnabled} aria-label=${`Enable ${this.file.filename}`}>
              <span class="slider"></span>
            </label>
            <button
              class="icon-btn run-btn"
              type="button"
              @click=${this.runFile}
              ?disabled=${this.isRunning||!this.file.enabled}
              title=${this.isRunning?`Running`:this.file.enabled?`Run handoff`:`Enable handoff to run`}
              aria-label=${`Run ${this.file.filename}`}
            >${nh(`play`)}</button>
            <button
              class="icon-btn"
              type="button"
              @click=${this.togglePreview}
              title="Tasks & models"
              aria-label="Tasks & models"
              aria-expanded=${this.showPreview?`true`:`false`}
            >${nh(`eye`)}</button>
            <span class="row-menu-wrap">
              <button
                class="icon-btn row-menu-trigger"
                type="button"
                @click=${this.openMenu}
                title="More actions"
                aria-label="More actions"
                aria-haspopup="menu"
                aria-expanded=${this.menuOpen?`true`:`false`}
              >${nh(`more`)}</button>
              ${this.menuOpen?y`
                    <div class="row-menu" role="menu" popover="manual">
                      <button role="menuitem" type="button" @click=${()=>this.menuAction(`preview`)}>Preview content</button>
                      <button role="menuitem" type="button" @click=${()=>this.menuAction(`edit`)} ?disabled=${this.isRunning}>Edit handoff, steps &amp; models…</button>
                      <button role="menuitem" type="button" @click=${()=>this.menuAction(`mode`)} ?disabled=${this.isRunning}>
                        ${this.file.mode===`steps`?`Run as single handoff`:`Run as steps`}
                      </button>
                      <button role="menuitem" type="button" @click=${()=>this.menuAction(`github-readonly`)} ?disabled=${this.isRunning}>
                        GitHub read-only: ${this.file.githubReadonly?`on`:`off`}
                      </button>
                      <button role="menuitem" type="button" @click=${()=>this.menuAction(`up`)} ?disabled=${this.isRunning||this.index===0}>Move up</button>
                      <button role="menuitem" type="button" @click=${()=>this.menuAction(`down`)} ?disabled=${this.isRunning||this.index===this.total-1}>Move down</button>
                      <button class="is-danger" role="menuitem" type="button" @click=${()=>this.menuAction(`delete`)} ?disabled=${this.isRunning}>Delete</button>
                    </div>
                  `:b}
            </span>
          </div>
        </div>
        ${this.showPreview?this.renderPreview(t):b}
      </div>
    `}},eh.styles=e`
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
  `,eh);U([C({type:Object})],ih.prototype,`file`,void 0),U([C({type:Number})],ih.prototype,`index`,void 0),U([C({type:Number})],ih.prototype,`total`,void 0),U([C({type:Boolean})],ih.prototype,`isRunning`,void 0),U([C({attribute:!1})],ih.prototype,`modelSettings`,void 0),U([C({attribute:!1})],ih.prototype,`modelSuggestions`,void 0),U([w()],ih.prototype,`menuOpen`,void 0),ih=U([S(`queue-row`)],ih);var ah,oh={stop:`<rect x="6" y="6" width="12" height="12" rx="2.6" fill="currentColor" stroke="none"/>`,refresh:`<path d="M20 11.5a8 8 0 1 1-2.4-5.7"/><path d="M20 4v5.2h-5.2"/>`,history:`<path d="M3 12a9 9 0 1 0 2.6-6.3"/><path d="M3 4.5V9h4.5"/><path d="M12 8v4.5l3 1.8"/>`};function sh(e){return tp(`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">`+(oh[e]||``)+`</svg>`)}function K(e,t=`info`){window.dispatchEvent(new CustomEvent(`toast`,{detail:{message:e,type:t},bubbles:!0,composed:!0}))}var ch={preview:`Preview`,opencode:`OpenCode`,cli:`Custom CLI`,local:`llama.cpp`,api:`Local API`},lh=(ah=class extends x{constructor(...e){super(...e),this.now=Date.now(),this.settings={},this.showLlamaLogs=!0,this.llama={},this.llamaLastLog=``,this.plugins=[],this.taskOutputTaskId=null,this.switchingLlama=!1,this.retryWhole=function(e,t){try{let n=localStorage.getItem(e);return n===null?t:n}catch{return t}}(`hr-retry-whole`,`0`)===`1`,this.offs=[],this.lastActiveItemId=null}connectedCallback(){super.connectedCallback(),this.unsubscribe=B.subscribe(()=>this.requestUpdate()),this.offs.push(eo.on(`llama`,e=>{this.llama=e&&typeof e==`object`?e:{}})),this.offs.push(eo.on(`llama_log`,e=>{e&&e.text!=null&&(this.llamaLastLog=String(e.text))})),this.timer=window.setInterval(()=>{let e=B.get(),t=e.state===`running`||e.state===`stopping`,n=e.tasks.some(e=>e.status===`running`||e.status===`waiting`);(t||n)&&(this.now=Date.now())},1e3),this._loadInitial()}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribe?.(),this.unsubscribe=void 0,this.timer&&=(window.clearInterval(this.timer),void 0);for(let e of this.offs)try{e()}catch{}this.offs=[]}async _loadInitial(){let[e,t,n]=await Promise.allSettled([A.getSettingsValues(),A.getLlamaStatus(),A.getPlugins()]);if(e.status===`fulfilled`){this.settings=e.value||{};let t=this.settings.llama_log_window;this.showLlamaLogs=t==null||![`0`,``,`false`,`no`,`off`].includes(String(t).trim().toLowerCase())}t.status===`fulfilled`&&(this.llama=t.value||{}),n.status===`fulfilled`&&(this.plugins=Array.isArray(n.value?.plugins)?n.value.plugins:[]),B.get().seenSnapshot||await V.refreshSnapshot(),await V.refreshTasks()}updated(){let e=B.get().run,t=this._currentItem(e);if(t&&this.lastActiveItemId!==t.id){this.lastActiveItemId=t.id;let e=this.shadowRoot?.querySelector(`#runItems`),n=this.shadowRoot?.querySelector(`#runItems [data-item-id="${t.id}"]`);if(e&&n){let t=e.getBoundingClientRect(),r=n.getBoundingClientRect();(r.top<t.top||r.bottom>t.bottom)&&(e.scrollTop+=r.top-t.top-(e.clientHeight-r.height)/2)}}else e||(this.lastActiveItemId=null)}_engineLabel(e){if(!e)return`—`;if(ch[e])return ch[e];let t=this.plugins.find(t=>t.kind===`provider`&&t.id===e);return t?t.name:e}_runEngineLabel(e){if(!e)return`—`;if(e.engine)return this._engineLabel(e.engine);let t=String(e.command_template||``);return t.startsWith(`OpenCode`)?`OpenCode`:t.startsWith(`llama.cpp`)?`llama.cpp`:t.startsWith(`Local API`)?`Local API`:`Custom CLI`}_currentItem(e){if(!e||!Array.isArray(e.items))return null;let t=e.items.filter(e=>e.status===`running`);return t.find(e=>e.parent_id)||t[0]||null}_shortModel(e){let t=String(e||``),n=t.split(/[\\/]/).pop()||t;return n.length>24?n.slice(0,23)+`…`:n}_durationOf(e){if(!e||!e.started_at)return null;let t=new Date(e.started_at).getTime(),n=e.finished_at?new Date(e.finished_at).getTime():this.now;return Number.isNaN(t)||Number.isNaN(n)?null:Math.max(0,n-t)}_taskElapsed(e){let t=e.started_at||e.created_at;if(!t)return``;let n=e.finished_at?new Date(e.finished_at).getTime():this.now,r=new Date(t).getTime();return Number.isNaN(r)||Number.isNaN(n)?``:oo(Math.max(0,n-r))}_formatApprovalDetail(e){let t=e.tool_name||`tool`,n=e.arguments&&typeof e.arguments==`object`?e.arguments:{},r=``;if(t===`run_command`)r=String(n.command||e.summary||``);else if(t===`write_file`)r=`Path: `+String(n.path||``)+`

`+String(n.content||``);else if(t===`edit_file`)r=`Path: `+String(n.path||``)+`

--- old ---
`+String(n.old_text||``)+`

+++ new +++
`+String(n.new_text||``);else try{r=JSON.stringify(n,null,2)}catch{r=String(n)}return r.length>8e3&&(r=r.slice(0,8e3)+`
…`),r}_approvalVerdict(e,t){if(!e)return null;let n=t.pendingReview;return!n||n.approval_id!==e.id||!n.verdict?null:n.verdict}_verdictLabel(e){return{allow:`Review says: safe to allow`,deny:`Review says: do not run`,escalate:`Review says: your call`}[String(e.decision||``)]||`Review verdict`}_verdictClass(e){let t=String(e.decision||``);return t===`allow`||t===`deny`||t===`escalate`?`is-`+t:``}_verdictMeta(e){return[e.risk+` risk`,e.confidence+` confidence`,e.source===`model`?`local model`:`deterministic judge`].join(` · `)}async _stopRun(){B.get().busy.stop||(await V.stopRun()?K(`Stopping the run…`,`info`):K(B.get().lastError||`Could not stop the run.`,`error`))}async _rerun(){let e=B.get().run;if(!e||!Array.isArray(e.items)||!e.items.length)return;let t=[...new Set(e.items.filter(e=>!e.parent_id).map(e=>e.filename))];if(!t.length)return;let n=new Set;try{let e=await A.getQueue();n=new Set((e.items||[]).map(e=>e.filename))}catch{n=new Set}let r=t.filter(e=>n.has(e));r.length?(r.length<t.length&&K(t.length-r.length+` missing file(s) will be skipped.`,`info`),await V.startRun(r)||K(B.get().lastError||`Could not start the run.`,`error`)):K(`Those handoff files are no longer in the folder.`,`error`)}async _retryFailed(){let e=B.get().run;e&&(ed(e).length?await V.retryFailed(this.retryWhole)||K(B.get().lastError||`Could not retry the run.`,`error`):K(`There are no failed handoffs to retry.`,`info`))}_onRetryWholeChange(e){this.retryWhole=e.target.checked,function(e,t){try{localStorage.setItem(e,t)}catch{}}(`hr-retry-whole`,this.retryWhole?`1`:`0`)}_goHistory(){this.dispatchEvent(new CustomEvent(`navigate-tab`,{detail:`history`,bubbles:!0,composed:!0}))}async _decideApproval(e){await V.decideApproval(e)||K(B.get().lastError||`Could not answer the approval.`,`error`)}async _showTaskOutput(e){this.taskOutputTaskId=e,await V.loadTaskOutput(e,{offset:0})||K(B.get().lastError||`Could not load task output.`,`error`)}async _refreshTaskOutput(){this.taskOutputTaskId&&(await V.loadTaskOutput(this.taskOutputTaskId,{offset:0})||K(B.get().lastError||`Could not load task output.`,`error`))}_closeTaskOutput(){this.taskOutputTaskId=null}async _stopTask(e){let t=await V.stopTask(e);K(t?`Stopping background task…`:B.get().lastError||`Could not stop the task.`,t?`info`:`error`)}async _toggleLlama(){if(this.switchingLlama)return;let e=String(this.llama?.state||`stopped`),t=e===`running`||e===`loading`||e===`stopping`;this.switchingLlama=!0;try{if(t){let e=await A.llamaStop();e&&(this.llama=e),K(`Stopping the local model…`,`info`)}else{let e=await A.llamaStart(String(this.settings.model_path||``));e?.status&&(this.llama=e.status),K(`Loading the local model…`,`info`)}}catch(e){K(e?.message||`Could not control the local model.`,`error`)}finally{this.switchingLlama=!1}}_renderApproval(e){let t=e.pendingApproval;if(!t)return y`<section class="card approval-banner" id="approvalBanner" hidden aria-live="assertive"></section>`;let n=t.tool_name||`tool`,r=this._approvalVerdict(t,e),i=!!e.busy.approval;return y`
      <section class="card approval-banner" id="approvalBanner" aria-live="assertive">
        <div class="approval-head">
          <span class="status-dot is-warning" aria-hidden="true"></span>
          <div>
            <strong id="approvalTitle">Approval needed · ${n}</strong>
            <p class="muted" id="approvalSub">
              ${t.summary?`Requested: `+t.summary:`The local model wants to use a tool that can change the workspace.`}
            </p>
          </div>
        </div>
        <pre class="approval-args" id="approvalArgs">${this._formatApprovalDetail(t)}</pre>
        <div class="approval-verdict" id="approvalVerdict" ?hidden=${!r}>
          ${r?y`
                <span class="approval-verdict-badge ${this._verdictClass(r)}" id="approvalVerdictBadge">${this._verdictLabel(r)}</span>
                <div class="approval-verdict-body">
                  <p class="muted" id="approvalVerdictMeta">${this._verdictMeta(r)}</p>
                  <p id="approvalVerdictReason">${r.reason||``}</p>
                </div>
              `:b}
        </div>
        <div class="approval-actions">
          <button
            class="btn btn-danger btn-small"
            id="approvalDenyBtn"
            type="button"
            ?disabled=${i}
            @click=${()=>this._decideApproval(`deny`)}
          >Deny</button>
          <button
            class="btn btn-secondary btn-small"
            id="approvalRunBtn"
            type="button"
            ?disabled=${i}
            @click=${()=>this._decideApproval(`allow_all_run`)}
          >Allow for this run</button>
          <button
            class="btn btn-primary btn-small"
            id="approvalAllowBtn"
            type="button"
            ?disabled=${i}
            @click=${()=>this._decideApproval(`allow`)}
          >Allow</button>
        </div>
      </section>
    `}_renderLlamaStrip(){let e=this.llama||{},t=String(e.state||`stopped`),n=this.settings.engine===`local`||B.get().run?.engine===`local`,r=t===`running`?`is-running`:t===`loading`?`is-loading`:t===`error`?`is-error`:``,i=t===`running`?`Local model ready`:t===`loading`?`Loading model…`:t===`error`?`Model error`:t===`stopping`?`Stopping model…`:`Local model idle`,a=this.llamaLastLog||e.message||ao(this.settings.model_path)||`No model loaded`,o=t===`running`||t===`loading`||t===`stopping`;return y`
      <div class="llama-strip" id="llamaStrip" ?hidden=${!n}>
        <div class="llama-strip-main">
          <span class="status-dot ${r}" id="llamaDot"></span>
          <div>
            <strong id="llamaTitle">${i}</strong>
            <p id="llamaLine" title=${a}>${a}</p>
          </div>
        </div>
        <button
          class="btn btn-small btn-secondary"
          id="llamaToggle"
          type="button"
          aria-label="Start local model"
          ?disabled=${this.switchingLlama}
          @click=${this._toggleLlama}
        >${o?`Stop model`:`Start model`}</button>
      </div>
    `}_renderRunItemRow(e,t,n,r){let i=e.status,a=i===`running`||i===`waiting_on_tasks`?y`<span class="mini-spinner"></span>`:y`<span
          class="status-dot ${i===`success`?`is-running`:i===`failed`?`is-error`:``}"
        ></span>`,o=``;if(e.started_at&&e.finished_at){let t=new Date(e.started_at).getTime(),n=new Date(e.finished_at).getTime();!Number.isNaN(t)&&!Number.isNaN(n)&&(o=` · `+oo(n-t))}let s=e.note&&i!==`success`?String(e.note):``,c=!!s&&(i===`skipped`||i===`cancelled`),l=t?(e.step_index||0)+`/`+n+` · `+(e.title||e.filename):e.filename,u=!(!r||r.id!==e.id||!t&&n!==0);return y`
      <div
        class="run-item ${t?`is-substep`:``} is-${i}"
        data-item-id=${e.id}
        aria-current=${u?`step`:b}
        title=${e.note||``}
      >
        ${a}
        <span class="run-item-name">${l}</span>
        ${e.kind===`action`?y`<span class="run-item-badge is-action">Action</span>`:b}
        ${!t&&n?y`<span class="run-item-badge">${n} step${n===1?``:`s`}</span>`:b}
        ${e.model?y`<span class="run-item-model" title=${e.model}>${this._shortModel(e.model)}</span>`:b}
        ${s?y`<span class="run-item-note" title=${s}>${s}</span>`:b}
        <span class="run-item-state">
          ${c?``:i+o}
        </span>
      </div>
    `}_renderRunItems(e,t){if(!e||!Array.isArray(e.items)||!e.items.length)return y`<div class="run-item"><span class="run-item-name muted">No steps yet</span></div>`;let n=e.items.filter(e=>!e.parent_id),r=new Map;for(let t of e.items)if(t.parent_id!=null){let e=r.get(t.parent_id)||[];e.push(t),r.set(t.parent_id,e)}return n.map(e=>{let n=r.get(e.id)||[];return y`
        ${this._renderRunItemRow(e,!1,n.length,t)}
        ${n.map(e=>this._renderRunItemRow(e,!0,n.length,t))}
      `})}_renderTaskRow(e){let t=e.status,n=t===`running`||t===`waiting`,r=n?y`<span class="mini-spinner"></span>`:y`<span
          class="status-dot ${t===`success`?`is-running`:t===`failed`||t===`interrupted`?`is-error`:``}"
        ></span>`,i=this._taskElapsed(e);return y`
      <div class="run-task is-${t}" data-task-id=${e.id}>
        ${r}
        <span class="run-task-name" title=${e.title||e.id}>${e.title||e.id}</span>
        <span class="run-task-state">${t}${i?` · `+i:``}</span>
        <span class="run-task-actions">
          <button class="term-tool" type="button" @click=${()=>this._showTaskOutput(e.id)}>Output</button>
          ${n?y`<button class="term-tool is-danger" type="button" @click=${()=>this._stopTask(e.id)}>Stop</button>`:b}
        </span>
      </div>
    `}_renderTaskOutput(e){let t=this.taskOutputTaskId,n=t?e.tasks.find(e=>e.id===t):null,r=t?e.taskOutputs[t]||`(no output yet)`:``;return y`
      <div class="task-output" id="taskOutput" ?hidden=${!t}>
        <div class="task-output-head">
          <strong id="taskOutputTitle">
            ${n?n.title||t:t?`Task `+t:`Task output`}
          </strong>
          <div>
            <button class="term-tool" id="taskOutputRefresh" type="button" @click=${this._refreshTaskOutput}>Refresh</button>
            <button class="term-tool" id="taskOutputClose" type="button" @click=${this._closeTaskOutput}>Close</button>
          </div>
        </div>
        <pre id="taskOutputText">${r}</pre>
      </div>
    `}render(){let e=B.get(),t=e.run,n=e.state,r=n===`running`||n===`stopping`,i=this._currentItem(t),a=r?n===`stopping`?`stopping`:`running`:t?t.status:`idle`,o=a.charAt(0).toUpperCase()+a.slice(1),s=r?a===`stopping`?`is-stopping`:`is-running`:t?`is-`+t.status:``,c=this._durationOf(t),l=this._runEngineLabel(t),u=`No active run`,d=`Start the queue and every handoff will stream here.`;if(t){u=r?i?i.filename:n===`stopping`?`Stopping…`:`Starting…`:`Run #`+t.id;let a=t.completed_steps??t.completed_items??0,o=t.total_steps??t.total_items??0,s=t.completed_items??0,c=t.total_items??0,l=t.total_steps!=null&&t.total_steps!==t.total_items,f=(e.tasks||[]).filter(e=>e.status===`running`||e.status===`waiting`),p=Array.isArray(t.items)&&t.items.some(e=>e.status===`waiting_on_tasks`);d=r?p&&f.length?`Agent finished · waiting for `+f.length+` background task`+(f.length===1?``:`s`)+`.`:l?`Working through `+a+` of `+o+` steps · `+s+` of `+c+` files.`:`Working through `+s+` of `+c+` handoffs.`:t.status===`success`?`Everything finished cleanly.`:t.status===`cancelled`?`Stopped before the queue finished.`:t.status===`failed`?`One or more handoffs failed. Open history for the full output.`:`Run finished.`}let f=`Start the queue and every handoff will stream here.`;r&&t?f=`Running `+(t.completed_items||0)+` of `+t.total_items+(i?` · `+i.filename:` · preparing`):t&&(f=`Last run #`+t.id+` · `+t.status+` · `+oo(c)+(t.runner_name?` · `+t.runner_name:``));let p=t?t.completed_steps??t.completed_items??0:0,m=t?t.total_steps??t.total_items??0:0,h=m?Math.min(100,Math.round(p/m*100)):0,g=r?i?i.filename:`…`:`—`,_=ed(t).length,ee=(e.context||{}).kv_cache_pct,te=ee!=null&&Number.isFinite(Number(ee)),ne=te?Math.max(0,Math.min(100,Number(ee))):0,re=e.tasks||[],v=re.filter(e=>e.status===`running`||e.status===`waiting`).length;return y`
      <div class="page-head">
        <div>
          <p class="eyebrow">Runner</p>
          <h1>Live output</h1>
          <p class="page-sub" id="runnerHeadSub">${f}</p>
        </div>
        <div class="page-head-actions">
          <button
            class="btn btn-small btn-secondary"
            id="runnerRetryBtn"
            type="button"
            ?disabled=${r||_===0||!!e.busy.retry}
            title=${_?`Retry ${_} failed item(s)`:`No failed items`}
            aria-label="Retry failed steps"
            @click=${this._retryFailed}
          >${sh(`refresh`)}<span>Retry failed${_?` (${_})`:``}</span></button>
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
          >${sh(`history`)}<span>Open history</span></button>
        </div>
      </div>

      ${this._renderApproval(e)}

      <div class="grid runner-grid">
        <section class="card run-card">
          <div class="run-head">
            <span class="pill ${s}" id="runPill">${o}</span>
            <span class="mono muted" id="runElapsed">${co(c)}</span>
          </div>
          <h2 id="runTitle">${u}</h2>
          <p class="muted" id="runSubtitle">${d}</p>

          <div class="progress-track" aria-hidden="true">
            <div class="progress-fill" id="runProgress" style=${`width:${h}%`}></div>
          </div>

          <div class="run-stats">
            <div>
              <span>Current</span>
              <strong id="runCurrent" title=${i?i.filename:``}>${g}</strong>
            </div>
            <div>
              <span>Completed</span>
              <strong id="runCount">${p} / ${m}</strong>
            </div>
            <div>
              <span>Engine</span>
              <strong id="runEngine">${l}</strong>
            </div>
            ${t?.runner_name?y`<div>
                  <span>Runner</span>
                  <strong id="runRunner">${t.runner_name}</strong>
                </div>`:b}
            ${te?y`<div id="runKvStat" title=${`llama.cpp KV cache ${Number(ee).toFixed(1)}% full`}>
                  <span>KV cache</span>
                  <strong id="runKv">${Math.round(ne)}%</strong>
                </div>`:b}
          </div>

          <div class="run-controls">
            <button
              class="btn btn-danger"
              id="stopBtn"
              type="button"
              ?disabled=${!r||!!e.busy.stop}
              aria-label="Stop current run"
              @click=${this._stopRun}
            >${sh(`stop`)}<span>Stop</span></button>
            <button
              class="btn btn-secondary"
              id="rerunBtn"
              type="button"
              ?disabled=${r||!t||!t.items||!t.items.length||!!e.busy.start}
              aria-label="Run again"
              @click=${this._rerun}
            >${sh(`refresh`)}<span>Run again</span></button>
          </div>

          ${this._renderLlamaStrip()}

          <div class="run-items-wrap">
            <h3>Steps</h3>
            <div class="run-items" id="runItems">${this._renderRunItems(t,i)}</div>
          </div>

          <div class="run-tasks-wrap" id="runTasksWrap" ?hidden=${re.length===0}>
            <h3>
              Background tasks
              <span class="muted" id="runTasksCount">
                ${v?`(${v} active)`:`(${re.length})`}
              </span>
            </h3>
            <div class="run-tasks" id="runTasks">${re.map(e=>this._renderTaskRow(e))}</div>
          </div>

          ${this._renderTaskOutput(e)}
        </section>

        <section class="card terminal-card">
          <terminal-view
            .engineLabel=${l}
            .showLlamaLogs=${this.showLlamaLogs}
          ></terminal-view>
        </section>
      </div>
    `}},ah.styles=e`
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
  `,ah);U([w()],lh.prototype,`now`,void 0),U([w()],lh.prototype,`settings`,void 0),U([w()],lh.prototype,`showLlamaLogs`,void 0),U([w()],lh.prototype,`llama`,void 0),U([w()],lh.prototype,`llamaLastLog`,void 0),U([w()],lh.prototype,`plugins`,void 0),U([w()],lh.prototype,`taskOutputTaskId`,void 0),U([w()],lh.prototype,`switchingLlama`,void 0),U([w()],lh.prototype,`retryWhole`,void 0),lh=U([S(`runner-panel`)],lh);var uh;function dh(e,t=`info`){window.dispatchEvent(new CustomEvent(`toast`,{detail:{message:e,type:t},bubbles:!0,composed:!0}))}function eg(e,t){try{let n=localStorage.getItem(e);return n===null?t:n}catch{return t}}function tg(e,t){try{localStorage.setItem(e,t)}catch{}}function ng(e){if(!e)return``;let t=new Date(e);return Number.isNaN(t.getTime())?``:t.toLocaleTimeString([],{hour:`2-digit`,minute:`2-digit`,second:`2-digit`,hour12:!1})}function rg(e){if(!e||!Array.isArray(e.items))return null;let t=e.items.filter(e=>e.status===`running`);return t.find(e=>e.parent_id)||t[0]||null}var q=(uh=class extends x{constructor(...e){super(...e),this.engineLabel=`—`,this.showLlamaLogs=!0,this.logs=[],this.partialLines={},this.run=null,this.runState=`idle`,this.context=null,this.showTime=eg(`hr-term-time`,window.innerWidth<600?`0`:`1`)===`1`,this.wrap=eg(`hr-term-wrap`,`1`)===`1`,this.autoScroll=eg(`hr-auto-scroll`,`1`)===`1`,this.pinned=!0,this.unseen=0,this.clearedCount=0,this.hiddenPartials={},this.llamaPinned=!0,this.llamaUnseen=0,this.llamaScrollPending=!0,this.now=Date.now(),this.previousRunId=null,this.scrollPending=!0}connectedCallback(){super.connectedCallback(),this._sync(B.get()),this.unsubscribe=B.subscribe(e=>this._sync(e)),this.timer=window.setInterval(()=>{(this.runState===`running`||this.runState===`stopping`)&&(this.now=Date.now())},1e3)}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribe?.(),this.unsubscribe=void 0,this.timer&&=(window.clearInterval(this.timer),void 0)}_sync(e){let t=this.logs,n=e.logs||[],r=t.filter(e=>e.stream!==`llama`),i=n.filter(e=>e.stream!==`llama`),a=t.filter(e=>e.stream===`llama`),o=n.filter(e=>e.stream===`llama`),s=e.run,c=s?s.id:null,l=c!==this.previousRunId,u=this.partialLines,d=this.clearedCount,f=this.unseen,p=this.pinned,m=this.hiddenPartials,h=this.llamaPinned,g=this.llamaUnseen,_=this.llamaScrollPending;if(l)f=d=0,p=!0,m={},this.scrollPending=!0,h=!0,g=0,_=!0;else if(n.length<t.length)f=d=0,p=!0,m={},this.scrollPending=!0,h=!0,g=0,_=!0;else{if(i.length<r.length)f=d=0,p=!0,m={},this.scrollPending=!0;else if(i.length>r.length){let e=i.length-r.length;this.autoScroll&&p?this.scrollPending=!0:f+=e}else r.length>0&&i.length>0&&i[0]!==r[0]&&(f=d=0,p=!0,m={},this.scrollPending=!0);if(o.length<a.length)h=!0,g=0,_=!0;else if(o.length>a.length){let e=o.length-a.length;h?_=!0:g+=e}else a.length>0&&o.length>0&&o[0]!==a[0]&&(h=!0,g=0,_=!0)}e.partialLines!==u&&this.autoScroll&&p&&(this.scrollPending=!0),this.previousRunId=c,this.logs=n,this.partialLines=e.partialLines||{},this.run=s,this.runState=e.state,this.context=e.context,this.clearedCount=d,this.unseen=f,this.pinned=p,this.hiddenPartials=m,this.llamaPinned=h,this.llamaUnseen=g,this.llamaScrollPending=_}updated(){if(this.scrollPending){let e=this.shadowRoot?.querySelector(`#terminal`);e&&(e.scrollTop=e.scrollHeight,this.scrollPending=!1)}if(this.llamaScrollPending){let e=this.shadowRoot?.querySelector(`#llamaTerminal`);e&&(e.scrollTop=e.scrollHeight,this.llamaScrollPending=!1)}}_visibleLogs(){let e=Math.min(this.clearedCount,this.logs.length);return this.logs.slice(e)}_visibleMainLogs(){return this._visibleLogs().filter(e=>e.stream!==`llama`)}_visibleLlamaLogs(){return this._visibleLogs().filter(e=>e.stream===`llama`)}_visiblePartials(e=!1){return Object.entries(this.partialLines||{}).filter(([t,n])=>this.hiddenPartials[t]!==n&&(t.split(`:`).slice(1).join(`:`)||`stdout`)===`llama`===e)}_terminalText(){return this._visibleMainLogs().map(e=>(e.ts?`[${ng(e.ts)}] `:``)+e.text).join(`
`)}_runDurationMs(){let e=this.run;if(!e||!e.started_at)return null;let t=new Date(e.started_at).getTime(),n=e.finished_at?new Date(e.finished_at).getTime():this.now;return Number.isNaN(t)||Number.isNaN(n)?null:Math.max(0,n-t)}_onScroll(e){let t=e.currentTarget;t.scrollHeight-t.scrollTop-t.clientHeight<40?(this.pinned=!0,this.unseen=0):this.pinned=!1}_onLlamaScroll(e){let t=e.currentTarget;t.scrollHeight-t.scrollTop-t.clientHeight<40?(this.llamaPinned=!0,this.llamaUnseen=0):this.llamaPinned=!1}_jumpLlamaLatest(){this.llamaPinned=!0,this.llamaUnseen=0,this.llamaScrollPending=!0}_toggleTime(){this.showTime=!this.showTime,tg(`hr-term-time`,this.showTime?`1`:`0`)}_toggleWrap(){this.wrap=!this.wrap,tg(`hr-term-wrap`,this.wrap?`1`:`0`)}_onAutoScroll(e){let t=e.target.checked;this.autoScroll=t,tg(`hr-auto-scroll`,t?`1`:`0`),t&&(this.pinned=!0,this.unseen=0,this.scrollPending=!0)}_jumpLatest(){this.autoScroll=!0,tg(`hr-auto-scroll`,`1`),this.pinned=!0,this.unseen=0,this.scrollPending=!0}async _copy(){let e=this._terminalText();if(!e)dh(`There is no output to copy yet.`,`info`);else try{await navigator.clipboard.writeText(e),dh(`Output copied.`,`success`)}catch{dh(`Could not copy the output.`,`error`)}}_download(){let e=this._terminalText();if(!e){dh(`There is no output to save yet.`,`info`);return}let t=new Blob([e],{type:`text/plain;charset=utf-8`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=`handoff-run-`+(this.run?this.run.id:`output`)+`.log`,document.body.appendChild(r),r.click(),r.remove(),window.setTimeout(()=>URL.revokeObjectURL(n),1e3),dh(`Output saved.`,`success`)}_clear(){this.clearedCount=this.logs.length,this.hiddenPartials={...this.partialLines},this.unseen=0,this.llamaUnseen=0,this.llamaPinned=!0,dh(`Visible output cleared. New output will keep streaming.`,`info`)}_streamClass(e){let t=e.stream||`stdout`,n=String(e.text||``),r=``;return t===`tool`&&(n.startsWith(`→`)?r=` log-tool-start`:n.startsWith(`←`)&&(r=` log-tool-result`)),`log-line log-${t}${r}`}_renderStatusBar(){let e=(this.runState===`running`||this.runState===`stopping`)&&!!this.run,t=this.context||{},n=t.context_tokens,r=t.context_window,i=n!=null&&Number.isFinite(Number(n)),a=r!=null&&Number.isFinite(Number(r))&&Number(r)>0,o=`—`;if(i){let e=Math.max(0,Math.round(Number(n)));o=a?so(e)+` / `+so(Math.round(Number(r))):so(e)+` tok`}let s=t.kv_cache_pct,c=s!=null&&Number.isFinite(Number(s))?Math.round(Math.max(0,Math.min(100,Number(s))))+`%`:`—`,l=rg(this.run),u=`—`;return l?u=l.filename||`—`:this.runState===`stopping`?u=`Stopping…`:e&&(u=`Starting…`),y`
      <div class="runner-status-bar ${e?`is-active`:``}" id="runnerStatusBar" ?hidden=${!e}>
        <div class="status-bar-content">
          <div class="status-item">
            <span class="status-label">Context</span>
            <span class="status-value" id="statusContext">${o}</span>
          </div>
          <div class="status-item">
            <span class="status-label">KV Cache</span>
            <span class="status-value" id="statusKv">${c}</span>
          </div>
          <div class="status-item">
            <span class="status-label">Engine</span>
            <span class="status-value" id="statusEngine">${this.engineLabel}</span>
          </div>
          <div class="status-item">
            <span class="status-label">Elapsed</span>
            <span class="status-value" id="statusElapsed">${co(this._runDurationMs())}</span>
          </div>
          <div class="status-item">
            <span class="status-label">Step</span>
            <span class="status-value" id="statusStep">${u}</span>
          </div>
        </div>
      </div>
    `}render(){let e=this.run?`Live output · Run #${this.run.id}`:`Live output`,t=this._visibleMainLogs(),n=this._visibleLlamaLogs(),r=this._visiblePartials(!1),i=this._visiblePartials(!0),a=this.runState===`running`||this.runState===`stopping`,o=rg(this.run),s=`Waiting for a run`,c=`Output will stream here line by line.`;a&&(s=o?`Starting ${o.filename}…`:`Preparing the run…`,c=`Output will appear as soon as the engine writes to the log.`);let l=this.logs.length>=4e3&&this.clearedCount===0,u=`${this.showTime?``:`hide-time`} ${this.wrap?``:`nowrap`}`;return y`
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
              aria-pressed=${this.showTime?`true`:`false`}
              @click=${this._toggleTime}
            >12:00</button>
            <button
              class="term-tool"
              id="termWrapBtn"
              type="button"
              title="Toggle line wrapping"
              aria-pressed=${this.wrap?`true`:`false`}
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
          class="terminal ${u}"
          id="terminal"
          role="log"
          aria-live="off"
          aria-relevant="additions"
          @scroll=${this._onScroll}
        >
          ${t.length===0&&r.length===0?y`
                <div class="terminal-empty">
                  ${tp(`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 17 6-6-6-6"/><path d="M12 19h8"/></svg>`)}
                  <strong>${s}</strong>
                  <span>${c}</span>
                </div>
              `:y`
                ${l?y`<div class="log-line log-meta log-more">
                      <span class="log-time"></span>
                      <span class="log-text">Earlier output omitted — open History for the full log.</span>
                    </div>`:b}
                ${t.map(e=>y`<div class=${this._streamClass(e)}>
                    <span class="log-time" ?hidden=${!e.ts}>${e.ts?ng(e.ts):``}</span>
                    <span class="log-text">${e.text}</span>
                  </div>`)}
                ${r.map(([e,t])=>y`<div class="log-line log-${e.split(`:`).slice(1).join(`:`)||`stdout`} log-partial" data-partial=${e}>
                    <span class="log-time"></span>
                    <span class="log-text">${t}</span>
                  </div>`)}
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
              ${n.length} line${n.length===1?``:`s`}
            </span>
            ${this.llamaUnseen>0?y`<button
                  class="term-tool"
                  id="llamaJumpLatestBtn"
                  type="button"
                  @click=${this._jumpLlamaLatest}
                >Latest (${this.llamaUnseen})</button>`:b}
          </div>
        </div>
        <div
          class="terminal llama-terminal ${u}"
          id="llamaTerminal"
          role="log"
          aria-live="off"
          aria-relevant="additions"
          aria-label="llama.cpp logs"
          @scroll=${this._onLlamaScroll}
        >
          ${n.length===0&&i.length===0?y`
                <div class="terminal-empty">
                  <strong>No llama.cpp output yet</strong>
                  <span>llama-server logs will stream here during local model runs.</span>
                </div>
              `:y`
                ${n.map(e=>y`<div class=${this._streamClass(e)}>
                    <span class="log-time" ?hidden=${!e.ts}>${e.ts?ng(e.ts):``}</span>
                    <span class="log-text">${e.text}</span>
                  </div>`)}
                ${i.map(([e,t])=>y`<div class="log-line log-llama log-partial" data-partial=${e}>
                  <span class="log-time"></span>
                  <span class="log-text">${t}</span>
                </div>`)}
              `}
        </div>
      </div>

      ${this._renderStatusBar()}
    `}},uh.styles=e`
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
  `,uh);U([C({type:String})],q.prototype,`engineLabel`,void 0),U([C({type:Boolean})],q.prototype,`showLlamaLogs`,void 0),U([w()],q.prototype,`logs`,void 0),U([w()],q.prototype,`partialLines`,void 0),U([w()],q.prototype,`run`,void 0),U([w()],q.prototype,`runState`,void 0),U([w()],q.prototype,`context`,void 0),U([w()],q.prototype,`showTime`,void 0),U([w()],q.prototype,`wrap`,void 0),U([w()],q.prototype,`autoScroll`,void 0),U([w()],q.prototype,`pinned`,void 0),U([w()],q.prototype,`unseen`,void 0),U([w()],q.prototype,`clearedCount`,void 0),U([w()],q.prototype,`hiddenPartials`,void 0),U([w()],q.prototype,`llamaPinned`,void 0),U([w()],q.prototype,`llamaUnseen`,void 0),U([w()],q.prototype,`llamaScrollPending`,void 0),U([w()],q.prototype,`now`,void 0),q=U([S(`terminal-view`)],q);var ig,ag={preview:`Preview`,opencode:`OpenCode`,cli:`Custom CLI`,local:`llama.cpp`,api:`Local API`};function J(e,t=`info`){window.dispatchEvent(new CustomEvent(`toast`,{detail:{message:e,type:t},bubbles:!0,composed:!0}))}function og(e){if(!e)return``;let t=new Date(e);return Number.isNaN(t.getTime())?``:t.toLocaleTimeString([],{hour:`2-digit`,minute:`2-digit`,second:`2-digit`,hour12:!1})}function sg(e){if(!e)return`—`;if(e.engine)return ag[e.engine]||e.engine;let t=String(e.command_template||``);return t.startsWith(`OpenCode`)?`OpenCode`:t.startsWith(`llama.cpp`)?`llama.cpp`:t.startsWith(`Local API`)?`Local API`:t.startsWith(`Preview`)?`Preview`:`Custom CLI`}function cg(e){return e===`success`?`Success`:e===`failed`?`Failed`:e===`cancelled`?`Cancelled`:e===`skipped`?`Skipped`:e===`running`?`Running`:e||`idle`}function lg(e){let t=sg(e),n=[];return e.runner_name&&n.push(e.runner_name),n.push(t),e.command_template&&!String(e.command_template).startsWith(t)&&n.push(String(e.command_template)),n.filter(Boolean).join(` · `)}function ug(e,t,n=`text/plain;charset=utf-8`){let r=new Blob([t],{type:n}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=e,document.body.appendChild(a),a.click(),a.remove(),window.setTimeout(()=>URL.revokeObjectURL(i),1e3)}var dg=(ig=class extends x{constructor(...e){super(...e),this.initialRunId=null,this.openItemIds=new Set,this.hideLlamaLogs=!1,this.retryWhole=!1,this.now=Date.now(),this.lastRouteRunId=void 0,this.onWindowKeyDown=e=>{e.key===`Escape`&&M.get().detailRunId!=null&&this.closeDetail()}}connectedCallback(){super.connectedCallback(),this.unsubscribeHistory=M.subscribe(()=>this.requestUpdate()),this.unsubscribeRunner=B.subscribe(()=>this.requestUpdate()),window.addEventListener(`keydown`,this.onWindowKeyDown),this.timer=window.setInterval(()=>{let e=B.get();(e.state===`running`||e.state===`stopping`)&&(this.now=Date.now())},1e3)}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribeHistory?.(),this.unsubscribeRunner?.(),window.removeEventListener(`keydown`,this.onWindowKeyDown),this.timer&&=(window.clearInterval(this.timer),void 0)}async firstUpdated(){await P.loadHistory(),await this.syncRoute(this.initialRunId)}updated(e){e.has(`initialRunId`)&&this.syncRoute(this.initialRunId)}async syncRoute(e){let t=e??null;this.lastRouteRunId!==t&&(this.lastRouteRunId=t,t==null?(M.get().detailRunId!=null&&P.closeRunDetail(),this.openItemIds=new Set):M.get().detailRunId===t&&M.get().detail||this.openDetail(t,!1))}isRunningActive(){let e=B.get();return e.state===`running`||e.state===`stopping`}runIsActive(e){let t=B.get();return(t.state===`running`||t.state===`stopping`)&&t.run?.id===e}duration(e){if(!e)return null;if(e.started_at&&!e.finished_at){let t=new Date(e.started_at).getTime();if(!Number.isNaN(t))return Math.max(0,this.now-t)}return ts(e)}async openDetail(e,t=!0){if(this.openItemIds=new Set,this.hideLlamaLogs=!1,t){this.lastRouteRunId=e;let t=`#history/${e}`;window.location.hash!==t&&window.history.pushState({tab:`history`,runId:e},``,t)}await P.loadRunDetail(e,{lazy:!0});let n=M.get().detail;if(!n||n.id!==e)return;let r=(n.items||[]).filter(e=>e.status===`failed`);this.openItemIds=new Set(r.map(e=>e.id)),await Promise.all(r.map(e=>P.loadItemLogs(n.id,e.id)))}closeDetail(){P.closeRunDetail(),this.openItemIds=new Set,this.lastRouteRunId=null,window.location.hash.startsWith(`#history/`)&&window.history.replaceState({tab:`history`},``,`#history`)}newCounts(e){return rs(e)}renderFilters(e){let t=this.newCounts(e.runs);return y`
      <div class="filters" role="group" aria-label="Filter runs by status">
        ${[[`all`,`All`,t.all],[`success`,`Success`,t.success],[`failed`,`Failed`,t.failed],[`cancelled`,`Cancelled`,t.cancelled]].map(([t,n,r])=>y`
            <button
              class="filter-chip ${e.status===t?`is-active`:``}"
              type="button"
              aria-pressed=${e.status===t?`true`:`false`}
              @click=${()=>P.setStatus(t)}
            >${n} <span>${r}</span></button>
          `)}
      </div>
    `}renderCounts(e){let t=Number(e.success_count||0),n=Number(e.failed_count||0),r=Number(e.cancelled_count||0),i=Number(e.skipped_count||0),a=Number(e.llama_errors||0),o=Number(e.llama_warnings||0);return y`
      ${t?y`<span class="count-chip ok">${t} ok</span>`:b}
      ${n?y`<span class="count-chip bad">${n} failed</span>`:b}
      ${r?y`<span class="count-chip warn">${r} stopped</span>`:b}
      ${i?y`<span class="count-chip">${i} skipped</span>`:b}
      ${a?y`<span class="count-chip bad" title="llama.cpp errors">${a} llama error${a===1?``:`s`}</span>`:b}
      ${o?y`<span class="count-chip warn" title="llama.cpp warnings">${o} llama warning${o===1?``:`s`}</span>`:b}
    `}renderRow(e){let t=this.duration(e),n=(e.items||[]).filter(e=>e.status===`failed`).map(e=>e.note||`${e.filename} failed`).filter(Boolean),r=this.runIsActive(e.id);return y`
      <div
        class="history-row"
        data-run-id=${e.id}
        tabindex="0"
        role="button"
        aria-label=${`Run #${e.id}, ${e.status}, ${e.total_items||0} files`}
        @click=${()=>this.openDetail(e.id)}
        @keydown=${t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),this.openDetail(e.id))}}
      >
        <div class="history-main">
          <span class="pill is-${e.status}">${cg(e.status)}</span>
          <div style="min-width:0">
            <div class="history-title">
              Run #${e.id} <span>· ${e.total_items||e.item_count||0} file${(e.total_items||e.item_count||0)===1?``:`s`}</span>
            </div>
            <div class="history-sub" title=${lg(e)}>${lg(e)}</div>
            ${n.length?y`<div class="failed-note" title=${n.join(`
`)}>${n[0]}</div>`:b}
          </div>
        </div>
        <div class="history-meta">${io(e.started_at)} · ${oo(t)}</div>
        <div class="history-counts">${this.renderCounts(e)}</div>
        <div class="history-actions">
          <button
            class="icon-btn"
            type="button"
            title="Export log"
            aria-label=${`Export log for run ${e.id}`}
            @click=${t=>{t.stopPropagation(),this.exportRun(e.id)}}
          >⇩</button>
          <button
            class="icon-btn is-danger"
            type="button"
            title=${r?`Stop the current run before deleting it`:`Delete run`}
            aria-label=${`Delete run ${e.id}`}
            ?disabled=${r||M.get().deletingRunId!=null}
            @click=${t=>{t.stopPropagation(),this.confirmDelete(e)}}
          >🗑</button>
        </div>
      </div>
    `}async confirmDelete(e){this.runIsActive(e.id)?J(`Stop the current run before deleting it.`,`info`):confirm(`Delete run #${e.id}? This deletes the recorded run and all of its output. Handoff files are untouched.`)&&(await P.deleteRun(e.id)?(M.get().detailRunId===e.id&&this.closeDetail(),J(`Run #${e.id} deleted.`,`success`)):J(M.get().lastError||`Could not delete the run.`,`error`))}async clearHistory(){this.isRunningActive()?J(`Stop the current run before clearing history.`,`info`):M.get().runs.length&&confirm(`Clear all run history? This deletes every recorded run and its output. Handoff files are untouched.`)&&(await P.clearHistory()?(this.closeDetail(),this.openItemIds=new Set,J(`History cleared.`,`success`)):J(M.get().lastError||`Could not clear history.`,`error`))}async exportRun(e){let t=M.get().detail&&M.get().detail?.id===e?M.get().detail:null;if(t&&t.logs&&t.logs.length||(t=await P.getFullRun(e)),!t){J(M.get().lastError||`Could not load the run for export.`,`error`);return}let n=[`Handoff Runner — Run #${t.id}`,`Status: ${t.status}`,`Started: ${t.started_at}`,`Finished: ${t.finished_at||`—`}`,`Runner: ${t.runner_name||`Default`}`,`Engine: ${sg(t)}`,`Command: ${t.command_template||``}`,`Workdir: ${t.workdir||``}`,``];for(let e of t.items||[]){let r=e.parent_id?`${e.filename} step ${e.step_index||0}: ${e.title||``}`.trim():e.filename;n.push(`=== ${r} [${e.status}] ===`),e.note&&n.push(`Note: ${e.note}`),e.exit_code!=null&&n.push(`Exit code: ${e.exit_code}`);let i=(t.logs||[]).filter(t=>t.item_id===e.id);for(let e of i)n.push(`[${og(e.ts)}] ${e.text}`);n.push(``)}ug(`handoff-run-${t.id}.log`,n.join(`
`)),J(`Log exported.`,`success`)}async onItemToggle(e,t){let n=t.currentTarget.open,r=new Set(this.openItemIds);n?r.add(e):r.delete(e),this.openItemIds=r;let i=M.get().detail;n&&i&&await P.loadItemLogs(i.id,e)}failedIds(e){return(e.items||[]).filter(e=>e.status===`failed`).map(e=>e.id)}async expandFailed(){let e=M.get().detail;if(!e)return;let t=this.failedIds(e);this.openItemIds=new Set([...this.openItemIds,...t]),await Promise.all(t.map(t=>P.loadItemLogs(e.id,t)))}collapseAll(){this.openItemIds=new Set}async jumpToFailure(){let e=M.get().detail;if(!e)return;let t=ed(e);if(!t.length){J(`This run has no failed steps.`,`info`);return}let n=t[0].id;this.openItemIds=new Set([...this.openItemIds,n]),await P.loadItemLogs(e.id,n),await this.updateComplete,this.renderRoot.querySelector(`[data-item-id="${n}"]`)?.scrollIntoView({block:`nearest`,behavior:`smooth`})}async retryFailed(){let e=M.get().detail;if(!e)return;let t=ed(e);t.length?this.isRunningActive()?J(`A run is already in progress. Stop it before starting a new one.`,`error`):await V.retryItems(e.id,t.map(e=>e.id),this.retryWhole)?(this.closeDetail(),J(`Retry started.`,`success`),this.dispatchEvent(new CustomEvent(`navigate-tab`,{detail:`runner`,bubbles:!0,composed:!0}))):J(B.get().lastError||`Could not retry the run.`,`error`):J(`There are no failed handoffs to retry.`,`info`)}formatLogs(e,t,n){let r=this.hideLlamaLogs?n.filter(e=>e.stream!==`llama`):n;return n.length?this.hideLlamaLogs&&!r.length?`(llama.cpp output hidden)`:r.map(e=>`[${og(e.ts)}] ${e.text}`).join(`
`):`(no output recorded)`}renderItemLogs(e,t){let n=M.get(),r=uo(e.id,t.id);if(n.itemLogsLoading[r])return y`Loading output…`;if(n.itemLogsError[r])return y`(could not load output: ${n.itemLogsError[r]})`;let i=n.itemLogs[r];return i?y`${this.formatLogs(e.id,t.id,i)}`:y`Expand to load output.`}renderItem(e,t,n){let r=this.openItemIds.has(t.id),i=t.started_at&&t.finished_at?oo(new Date(t.finished_at).getTime()-new Date(t.started_at).getTime()):``,a=n?`${t.step_index||0}/${n} · ${t.title||t.filename}`:t.filename;return y`
      <details
        class="history-item is-${t.status} ${n?`is-substep`:``}"
        data-item-id=${t.id}
        ?open=${r}
        @toggle=${e=>this.onItemToggle(t.id,e)}
      >
        <summary>
          <span class="pill is-${t.status}">${cg(t.status)}</span>
          <span class="hi-name">${a}</span>
          ${t.kind===`action`?y`<span class="hi-action">Action</span>`:b}
          ${t.model?y`<span class="hi-model" title=${t.model}>${function(e){let t=String(e||``),n=t.split(/[\\/]/).pop()||t;return n.length>24?n.slice(0,23)+`…`:n}(t.model)}</span>`:b}
          <span class="item-note" title=${t.note||``}>
            ${t.note||(t.exit_code==null?``:`exit ${t.exit_code}`)}
          </span>
          <span class="hi-duration">${i}</span>
        </summary>
        <pre>${this.renderItemLogs(e,t)}</pre>
      </details>
    `}renderIssues(e){let t=Array.isArray(e.llama_issues)?e.llama_issues:[];if(!t.length)return b;let n=e=>t.filter(t=>t.severity===e).reduce((e,t)=>e+(Number(t.count)||1),0),r=n(`error`),i=n(`warning`);return y`
      <div class="llama-issues">
        <div class="llama-issues-head">
          <strong>llama.cpp issues</strong>
          <span class="llama-issues-counts">
            ${[r?`${r} error${r===1?``:`s`}`:``,i?`${i} warning${i===1?``:`s`}`:``].filter(Boolean).join(` · `)}
          </span>
        </div>
        <ul>
          ${t.map(e=>y`
            <li class="llama-issue is-${e.severity||`info`}">
              <span class="llama-issue-msg">${e.message||e.category||`Issue`}${Number(e.count)>1?` ×${e.count}`:``}</span>
              ${e.line?y`<code>${e.line}</code>`:b}
            </li>
          `)}
        </ul>
      </div>
    `}renderDetail(){let e=M.get();if(e.detailRunId==null&&!e.detail&&!e.detailLoading&&!e.detailError)return b;let t=e.detail;return y`
      <div class="modal-backdrop" @mousedown=${e=>{e.target===e.currentTarget&&this.closeDetail()}}>
        <div class="modal" role="dialog" aria-modal="true" aria-label=${t?`Run #${t.id}`:`Run detail`}>
          <div class="modal-head">
            <div>
              <h2>${t?`Run #${t.id}`:e.detailLoading?`Loading run…`:`Run detail`}</h2>
              ${t?y`<p class="modal-sub">${t.command_template||``}${t.workdir?` · ${t.workdir}`:``}</p>`:b}
            </div>
            <button class="btn" type="button" @click=${()=>this.closeDetail()} aria-label="Close">✕</button>
          </div>
          <div class="modal-body">
            ${e.detailLoading?y`<div class="spinner">Loading run details…</div>`:e.detailError?y`<div class="error">${e.detailError}</div>`:t?y`
                      <div class="detail-summary">
                        <div class="detail-stat"><span>Status</span><strong>${cg(t.status)}</strong></div>
                        <div class="detail-stat"><span>Started</span><strong>${io(t.started_at)}</strong></div>
                        <div class="detail-stat"><span>Duration</span><strong>${oo(this.duration(t))}</strong></div>
                        <div class="detail-stat"><span>Engine</span><strong>${sg(t)}</strong></div>
                      </div>
                      <div class="detail-path">
                        <span>Working directory</span>
                        <code>${t.workdir||`—`}</code>
                      </div>
                      <div class="detail-toolbar">
                        <button class="link-btn" type="button" @click=${()=>this.expandFailed()}>Expand failed</button>
                        <button class="link-btn" type="button" @click=${()=>this.collapseAll()}>Collapse all</button>
                        <button class="link-btn" type="button" @click=${()=>this.jumpToFailure()}>Jump to first failure</button>
                        ${Number(t.llama_log_lines||0)>0?y`
                              <button
                                class="link-btn"
                                type="button"
                                aria-pressed=${this.hideLlamaLogs?`true`:`false`}
                                @click=${()=>{this.hideLlamaLogs=!this.hideLlamaLogs}}
                              >${this.hideLlamaLogs?`Show llama.cpp logs`:`Hide llama.cpp logs`}</button>
                            `:b}
                      </div>
                      ${this.renderIssues(t)}
                      ${this.renderDetailItems(t)}
                    `:b}
          </div>
          ${t?y`
                <div class="modal-foot">
                  <button class="btn" type="button" @click=${()=>this.exportRun(t.id)}>Export log</button>
                  <button
                    class="btn"
                    type="button"
                    ?disabled=${!ed(t).length||this.isRunningActive()}
                    @click=${()=>this.retryFailed()}
                  >Retry failed${ed(t).length?` (${ed(t).length})`:``}</button>
                  <label class="mini-check" title="Retry the whole handoff instead of only the failed steps">
                    <input
                      type="checkbox"
                      .checked=${this.retryWhole}
                      @change=${e=>{this.retryWhole=e.target.checked}}
                    >Whole handoff
                  </label>
                  <button
                    class="btn btn-danger"
                    type="button"
                    ?disabled=${this.runIsActive(t.id)||M.get().deletingRunId!=null}
                    @click=${()=>this.confirmDelete(t)}
                  >Delete run</button>
                  <span class="spacer"></span>
                  <button class="btn" type="button" @click=${()=>this.closeDetail()}>Close</button>
                </div>
              `:b}
        </div>
      </div>
    `}renderDetailItems(e){let t=e.items||[],n=t.filter(e=>!e.parent_id),r=new Map;for(let e of t)e.parent_id!=null&&(r.has(e.parent_id)||r.set(e.parent_id,[]),r.get(e.parent_id).push(e));return n.length?y`
      <div class="history-items">
        ${n.map(t=>{let n=r.get(t.id)||[];return n.length?y`
            <div class="history-group">
              <span class="pill is-${t.status}">${cg(t.status)}</span>
              <span class="hi-name">${t.filename}</span>
              <span class="history-group-count">${n.length} steps</span>
            </div>
            ${n.map(t=>this.renderItem(e,t,n.length))}
          `:this.renderItem(e,t,0)})}
      </div>
    `:y`<p class="spinner">This run has no recorded items.</p>`}render(){let e=M.get(),t=ns(e.runs,e.status,e.filter);rs(e.runs);let n=e.runs.reduce((e,t)=>e+Number(t.total_items||0),0),r=e.runs.reduce((e,t)=>e+Number(t.success_count||0),0),i=e.runs.filter(e=>e.finished_at).map(e=>ts(e)).filter(e=>e!=null),a=n?Math.round(r/n*100):0,o=function(e){if(!e.length)return null;let t=[...e].sort((e,t)=>e-t),n=Math.floor(t.length/2);return t.length%2?t[n]:Math.round((t[n-1]+t[n])/2)}(i),s=e.filter.trim(),c=`Every run, with full output.`;e.runs.length&&(c=e.status!==`all`||s?`${t.length} of ${e.runs.length} runs shown`:`${e.runs.length} run${e.runs.length===1?``:`s`} · ${n} handoff${n===1?``:`s`} · ${a}% success`+(o==null?``:` · median ${oo(o)}`));let l=this.isRunningActive(),u=es(e);return y`
      <div class="page-head">
        <div>
          <p class="eyebrow">History</p>
          <h1>Runs</h1>
          <p class="page-sub">${c}</p>
        </div>
        <div class="head-actions">
          <div class="search">
            <span aria-hidden="true">🔍</span>
            <input
              placeholder="Search runs"
              aria-label="Search runs"
              .value=${e.filter}
              @input=${e=>P.setFilter(e.target.value)}
            >
          </div>
          <button class="btn" type="button" ?disabled=${e.loading} @click=${()=>P.loadHistory({force:!0})}>
            ${e.loading?`Refreshing…`:`Refresh`}
          </button>
          <button
            class="btn btn-danger"
            type="button"
            title=${l?`Stop the current run before clearing history`:`Delete every recorded run`}
            ?disabled=${l||!e.runs.length||e.clearing}
            @click=${()=>this.clearHistory()}
          >${e.clearing?`Clearing…`:`Clear history`}</button>
        </div>
      </div>

      ${this.renderFilters(e)}
      ${e.error?y`<div class="error" style="margin-bottom:12px">${e.error}</div>`:b}
      ${e.lastError?y`<div class="error" style="margin-bottom:12px">${e.lastError}</div>`:b}

      <section class="card">
        ${e.loading&&!e.loaded?y`<div class="spinner">Loading history…</div>`:e.runs.length?t.length?y`
                  <div class="history-list">
                    ${t.slice(0,500).map(e=>this.renderRow(e))}
                  </div>
                  ${u?y`
                        <div class="load-more">
                          <button
                            class="btn"
                            type="button"
                            ?disabled=${e.loadingMore}
                            @click=${()=>P.loadMoreHistory()}
                          >${e.loadingMore?`Loading more…`:`Load more (${e.runs.length} of up to 500)`}</button>
                        </div>
                      `:b}
                `:y`
                  <div class="empty">
                    <h3>No runs match${s?` “${s}”`:``}</h3>
                    <p>Try another search or status filter.</p>
                    <button
                      class="btn"
                      type="button"
                      @click=${()=>P.clearFilters()}
                    >Clear filters</button>
                  </div>
                `:y`
                <div class="empty">
                  <h3>No runs yet</h3>
                  <p>Queue a handoff and press Run. Results land here.</p>
                </div>
              `}
      </section>
      ${this.renderDetail()}
    `}},ig.styles=e`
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
  `,ig);U([C({attribute:!1})],dg.prototype,`initialRunId`,void 0),U([w()],dg.prototype,`openItemIds`,void 0),U([w()],dg.prototype,`hideLlamaLogs`,void 0),U([w()],dg.prototype,`retryWhole`,void 0),U([w()],dg.prototype,`now`,void 0),dg=U([S(`history-panel`)],dg);var e_=class extends x{constructor(...e){super(...e),this.run=null}render(){let e=this.run;if(!e)return y``;let t=e.total_items||e.item_count||0;return y`
      <div class="card">
        <span class="pill is-${e.status}">${e.status}</span>
        <span class="title">Run #${e.id} · ${t} file${t===1?``:`s`}</span>
        <span class="meta">${io(e.started_at)} · ${oo(ts(e))}</span>
      </div>
    `}},t_=(e_.styles=e`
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
  `,e_);U([C({type:Object})],t_.prototype,`run`,void 0),t_=U([S(`history-card`)],t_);var n_;function Y(e,t=`info`){window.dispatchEvent(new CustomEvent(`toast`,{detail:{message:e,type:t},bubbles:!0,composed:!0}))}function r_(e){return String(e||``).split(/[\\/]/).pop()||String(e||``)}var i_=(n_=class extends x{constructor(...e){super(...e),this.view=`local`,this.vramMb=0,this.llamaCtx=8192}connectedCallback(){super.connectedCallback(),this.unsubscribe=F.subscribe(()=>this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribe?.(),this.searchTimer&&=(window.clearTimeout(this.searchTimer),void 0)}async firstUpdated(){await Promise.all([L.loadModelsTab(),this.loadContext()])}async loadContext(){let[e,t]=await Promise.allSettled([A.getSettingsValues(),A.getState()]);if(e.status===`fulfilled`){let t=Number(e.value?.llama_ctx);this.llamaCtx=Number.isFinite(t)&&t>0?t:8192}if(t.status===`fulfilled`){let e=t.value?.gpu||{},n=Number(e.vram_mb??e.vramMb??0);this.vramMb=Number.isFinite(n)?n:0}}async refresh(){await Promise.all([L.loadModelsTab({force:!0}),this.loadContext()]);let e=F.get();e.sourcesError||e.localError||e.downloadsError?Y(e.sourcesError||e.localError||e.downloadsError||`Models refresh failed.`,`error`):Y(`Models refreshed.`,`info`)}goPlugins(){this.dispatchEvent(new CustomEvent(`navigate-tab`,{detail:{tab:`settings`,section:`settings-plugins`},bubbles:!0,composed:!0}))}async selectModelPath(e){await L.selectModelPath(e)?(Y(`Selected ${r_(e)}.`,`success`),await this.loadContext()):Y(F.get().lastError||`Could not select the model.`,`error`)}localSearch(e){L.setLocalSearch(e.target.value)}localSort(e){L.setLocalSort(e.target.value)}browseQueryInput(e){L.setQuery(e.target.value),this.searchTimer&&window.clearTimeout(this.searchTimer),this.searchTimer=window.setTimeout(()=>{this.searchTimer=void 0,L.searchModels({reset:!0})},350)}async browseSearchNow(){this.searchTimer&&=(window.clearTimeout(this.searchTimer),void 0),await L.searchModels({reset:!0})}browseSort(e){L.setSort(e.target.value),this.browseSearchNow()}async changeSource(e){let t=e.target.value;await L.selectSource(t)}async openDetail(e){await L.openModelDetail(e)}async toggleSource(e,t,n){await L.setModelSourceEnabled(e,t)?Y(`${n} ${t?`enabled`:`disabled`}.`,`success`):Y(F.get().pluginsError||`Could not update the model source.`,`error`)}async startDownload(e,t){await L.startModelDownload(e,t)?Y(`Downloading ${t}…`,`info`):Y(F.get().downloadError||`Could not start the download.`,`error`)}async useExisting(e){await L.loadLocalModels();let t=F.get(),n=t.localModels.find(t=>String(t.path).endsWith(e)),r=t.selectedModelPath&&t.selectedModelPath.endsWith(e)?t.selectedModelPath:t.download?.path&&t.download.path.endsWith(e)?t.download.path:``,i=n?.path||r;i?await this.selectModelPath(i):Y(`That file is not in the local model list yet. Refresh and try again.`,`info`)}manifestFor(e,t){return F.get().downloads.find(n=>!n.orphan&&n.repo===e&&(n.files||[]).includes(t)&&n.state!==`done`)||null}async cancelDownload(){await L.cancelModelDownload()?Y(`Cancelling model download…`,`info`):Y(F.get().downloadError||`Could not cancel the download.`,`error`)}async resumeActiveDownload(){let e=F.get().download;e.repo&&e.file&&(await L.startModelDownload(e.repo,e.file,e.source_id||void 0)?Y(`Resuming ${e.file}…`,`info`):Y(F.get().downloadError||`Could not resume the download.`,`error`))}async resumeManifest(e){await L.resumeDownload(e)?Y(`Resuming ${e.repo||`download`}…`,`info`):Y(F.get().downloadError||`Could not resume the download.`,`error`)}async deleteManifest(e){let t=e.manifest||e.path||``;if(!t)return;let n=e.orphan?r_(e.path):e.repo||`download record`;confirm(`Delete ${n} and its partial files? The model folder is not otherwise changed.`)&&(await L.deleteDownload(t)?Y(`Saved download deleted.`,`success`):Y(F.get().downloadsError||`Could not delete the download.`,`error`))}renderSourceManager(){let e=F.get();return e.pluginsLoading&&!e.pluginsLoaded?y`<div class="source-manager"><span class="muted">Loading model sources…</span></div>`:e.pluginsError?y`
        <div class="source-manager">
          <span class="source-error">${e.pluginsError}</span>
          <button class="link-btn" type="button" @click=${()=>L.loadModelPlugins()}>Retry</button>
        </div>
      `:e.modelPlugins.length?y`
      <div class="source-manager">
        <span class="label">Model sources</span>
        ${e.modelPlugins.map(e=>y`
          <span class="source-chip ${e.enabled?``:`is-disabled`}">
            <span class="dot ${e.enabled?e.healthy?``:`is-error`:`is-off`}"></span>
            <span>${e.name}</span>
            ${e.enabled?y`
                  <button class="link-btn" type="button" @click=${this.goPlugins}>Configure</button>
                  <button class="link-btn" type="button" @click=${()=>this.toggleSource(e.id,!1,e.name)}>Disable</button>
                `:y`
                  <button class="link-btn" type="button" @click=${()=>this.toggleSource(e.id,!0,e.name)}>Enable</button>
                  <button class="link-btn" type="button" @click=${this.goPlugins}>Configure</button>
                `}
            ${!e.healthy&&e.error?y`<span class="source-error" title=${e.error}>unhealthy</span>`:b}
          </span>
        `)}
      </div>
    `:b}renderDownloadCard(e){let t=e.download;if(!(ds(t)||e.downloadError))return b;let n=I(t),r=String(t.state||``),i=Number(t.percent||0),a=r===`done`?`is-done`:r===`error`?`is-error`:r===`cancelled`?`is-cancelled`:``,o=!!(t.path&&e.selectedModelPath===t.path);return y`
      <div class="download-card" role="status" aria-live="polite">
        <div class="download-head">
          <strong>${t.repo?`${t.repo}${t.file?` · ${t.file}`:``}`:`Model download`}</strong>
          ${r?y`<span class="badge ${r===`done`?`is-ok`:r===`error`?`is-bad`:r===`cancelled`?`is-warn`:`is-steps`}">${r}</span>`:b}
        </div>
        <div class="download-line">
          ${t.message||`Preparing download…`}
          ${t.percent==null?``:` · ${t.percent}%`}
          ${t.bytes&&t.total?` · ${j(t.bytes)} / ${j(t.total)}`:``}
          ${function(e){let t=Number(e||0);return t>0?` · ${j(t)}/s`:``}(t.speed)}${function(e){if(e==null||!Number.isFinite(Number(e)))return``;let t=Math.max(0,Math.round(Number(e)));return t<60?` · ETA ${t}s`:` · ETA ${Math.floor(t/60)}m ${t%60}s`}(t.eta)}
        </div>
        <div class="progress-track">
          <div class="progress-fill ${a}" style=${`width:${Math.max(0,Math.min(100,i))}%`}></div>
        </div>
        ${e.downloadError?y`<div class="error-box"><span>${e.downloadError}</span></div>`:b}
        <div class="download-actions">
          ${n?y`<button class="btn btn-small" type="button" @click=${this.cancelDownload}>Cancel</button>`:b}
          ${!n&&(r===`cancelled`||r===`error`)&&t.repo&&t.file?y`<button class="btn btn-small btn-primary" type="button" @click=${this.resumeActiveDownload}>Resume</button>`:b}
          ${r===`done`&&t.path?y`<button class="btn btn-small ${o?``:`btn-primary`}" type="button" ?disabled=${o} @click=${()=>this.selectModelPath(t.path)}>${o?`Selected`:`Use model`}</button>`:b}
        </div>
      </div>
    `}renderLocalView(e){let t=tc(e),n=e.localModels.reduce((e,t)=>e+Number(t.size||0),0),r;return r=e.localLoading&&!e.localLoaded?`Scanning for GGUF files…`:e.localError&&!e.localModels.length?`Could not scan for local GGUF files.`:e.localModels.length?`${e.localModels.length} GGUF file${e.localModels.length===1?``:`s`} · ${j(n)} total`:`No GGUF files found in your models folders.`,y`
      <section class="card">
        <div class="card-head">
          <div>
            <h2>Local models</h2>
            <p>${r}</p>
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
        ${e.localDirs.length?y`<div class="status-line">Folders: ${e.localDirs.join(` · `)}</div>`:b}
        ${e.localError?y`
              <div class="error-box">
                <span>${e.localError}</span>
                <button class="btn btn-small" type="button" @click=${()=>L.loadLocalModels()}>Retry</button>
              </div>
            `:b}
        ${e.localLoading&&!e.localLoaded?y`<div class="spinner">Scanning for GGUF files…</div>`:e.localModels.length?t.length?y`
                  <div class="local-list">
                    ${t.map(t=>y`
                      <model-card
                        .model=${t}
                        .selected=${!!(e.selectedModelPath&&e.selectedModelPath===t.path)}
                        @model-use=${e=>this.selectModelPath(e.detail.path)}
                      ></model-card>
                    `)}
                  </div>
                `:y`
                  <div class="empty">
                    <h3>No local models match “${e.localSearch}”</h3>
                    <button class="btn btn-small" type="button" @click=${()=>L.setLocalSearch(``)}>Clear search</button>
                  </div>
                `:y`
                <div class="empty">
                  <h3>No GGUF models yet</h3>
                  <p>Download one from a model source, drop files into your models folder, or select a model path in Settings.</p>
                  <button class="btn btn-small" type="button" @click=${()=>this.view=`browse`}>Browse models</button>
                </div>
              `}
      </section>
    `}renderModelDetail(e){var t;let n=us(e);if(e.detailLoading)return y`
        <div class="detail-head">
          <button class="link-btn" type="button" @click=${()=>L.closeModelDetail()}>← Back to results</button>
          <div class="spinner" style="text-align:left;padding-left:0">Loading model files…</div>
        </div>
      `;if(e.detailError)return y`
        <div class="detail-head">
          <button class="link-btn" type="button" @click=${()=>L.closeModelDetail()}>← Back to results</button>
        </div>
        <div class="error-box">
          <span>${e.detailError}</span>
          <button class="btn btn-small" type="button" @click=${()=>this.openDetail(e.detailRepo)}>Retry</button>
        </div>
      `;let r=e.detail;if(!r)return b;let i=rc(r.files||[]),a=typeof(t=r.url)==`string`&&/^https?:\/\//i.test(t)?t:``,o=I(e.download);return y`
      <div class="detail-head">
        <button class="link-btn" type="button" @click=${()=>L.closeModelDetail()}>← Back to results</button>
        <h3>${r.id}</h3>
        <div class="detail-meta">
          ${r.license||`License unknown`} · ${r.pipeline_tag||`GGUF model`} ·
          ${Number(r.downloads||0).toLocaleString()} downloads
          ${r.gated?y`<span class="badge is-warn" style="margin-left:6px">Gated</span>`:b}
        </div>
        ${a?y`<a class="link-btn" href=${a} target="_blank" rel="noreferrer">Open on ${n?.name||`source`} ↗</a>`:b}
      </div>
      <div class="file-list">
        ${i.length?i.map(t=>{let n=function(e,t){return!e||!t?!1:String(e).endsWith(String(t))}(e.selectedModelPath,t.name),i=e.localModels.find(e=>String(e.path).endsWith(t.name)),a=this.manifestFor(r.id,t.name),s=o&&e.download.repo===r.id&&e.download.file===t.name,c=function(e,t,n){let r=Number(t||0);if(!r||!e)return{text:`VRAM unknown`,className:`is-muted`};let i=Number(e)+512*1024**2+(Number(n)||8192)/8192*512*1024**2;return i<=r*1024**2?{text:`Likely fits GPU`,className:`is-ok`}:i<=r*1024**2*1.25?{text:`May fit GPU`,className:`is-warn`}:{text:`May exceed VRAM`,className:`is-warn`}}(t.groupSize,this.vramMb,this.llamaCtx),l=t.is_mmproj||e.downloadLoading||o&&!n,u=n?`Use existing`:t.is_mmproj?`Projector`:s?`Downloading…`:a?`Resume`:`Download`;return y`
                <div class="file-row ${t.name===r.recommended?`is-recommended`:``}">
                  <div class="file-main">
                    <strong>
                      ${t.name}${t.name===r.recommended?y`<span class="rec">Recommended</span>`:``}
                    </strong>
                    <span>
                      ${function(e){let t=e.split&&e.shard?`shard `+e.shard.index+`/`+e.shard.count:``;return[e.quant||`GGUF`,e.size==null?``:j(e.size),t,e.is_mmproj?`vision projector`:``].filter(Boolean).join(` · `)}(t)}
                      ${t.groupFiles.length>1?` · ${t.groupFiles.length} shards · ${j(t.groupSize)}`:``}
                    </span>
                  </div>
                  <span class="fit ${c.className}">${c.text}</span>
                  <button
                    class="btn btn-small ${n?``:`btn-primary`}"
                    type="button"
                    ?disabled=${l}
                    @click=${()=>{n?i?this.selectModelPath(i.path):this.useExisting(t.name):a?this.resumeManifest(a):this.startDownload(r.id,t.name)}}
                  >${u}</button>
                </div>
              `}):y`<div class="empty"><h3>No downloadable files</h3><p>This repository did not list any GGUF files.</p></div>`}
      </div>
    `}renderBrowseView(e){if(e.sourcesLoading&&!e.sourcesLoaded)return y`<section class="card"><div class="spinner">Loading model sources…</div></section>`;if(e.sourcesError)return y`
        <section class="card">
          <div class="error-box">
            <span>${e.sourcesError}</span>
            <button class="btn btn-small" type="button" @click=${()=>L.loadModelSources()}>Retry</button>
          </div>
        </section>
      `;if(!e.sources.length)return y`
        <section class="card">
          <div class="empty">
            <h3>No model sources enabled</h3>
            <p>Enable Hugging Face, ModelScope, or another model source in Settings → Plugins to browse and download models.</p>
            <button class="btn btn-small" type="button" @click=${this.goPlugins}>Open Plugins</button>
          </div>
          ${this.renderSourceManager()}
        </section>
      `;let t=us(e),n=nc(e),r=Array.from(new Set([`Q4_K_M`,`Q5_K_M`,`Q6_K`,`Q8_0`,...e.results.map(e=>ec(e)).filter(Boolean)])),i=``;return e.searchLoading?i=`Searching ${t?.name||`model source`}…`:e.browserLoaded&&(i=`${nc(e).length} model${nc(e).length===1?``:`s`} found`+(nc(e).length===e.results.length?``:` of ${e.results.length} shown`)),y`
      <section class="card">
        <div class="card-head">
          <div>
            <h2>Browse models</h2>
            <p>Search an enabled model source and download GGUF files.</p>
          </div>
          <div class="head-actions">
            <select aria-label="Model source" .value=${e.sourceId} @change=${this.changeSource}>
              ${e.sources.map(e=>y`<option value=${e.id}>${e.name}</option>`)}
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
              @keydown=${e=>{e.key===`Enter`&&(e.preventDefault(),this.browseSearchNow())}}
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
            ${e.searchLoading?`Searching…`:`Search`}
          </button>
        </div>
        <div class="filters">
          <select
            aria-label="Quantization filter"
            .value=${e.quantizationFilter}
            @change=${e=>L.setQuantizationFilter(e.target.value)}
          >
            <option value="">All quantizations</option>
            ${r.map(e=>y`<option value=${e}>${e}</option>`)}
          </select>
          <select
            aria-label="Fits GPU filter"
            .value=${e.fitsGpuFilter}
            @change=${e=>L.setFitsGpuFilter(e.target.value)}
          >
            <option value="">All sizes</option>
            <option value="true">Fits in GPU memory</option>
            <option value="false">Too large for GPU</option>
          </select>
          <span class="result-count">${e.browserLoaded?`${n.length} model${n.length===1?``:`s`} found`:``}</span>
        </div>
        ${e.searchError?y`
              <div class="error-box">
                <span>${e.searchError}</span>
                <button class="btn btn-small" type="button" @click=${this.browseSearchNow}>Retry</button>
              </div>
            `:y`<div class="status-line">${i}</div>`}
        ${e.detailRepo?this.renderModelDetail(e):e.searchLoading&&!e.results.length?y`<div class="spinner">Searching ${t?.name||`model source`}…</div>`:e.searchError?b:e.results.length?n.length?y`
                      <div class="result-list">
                        ${n.map(e=>{let t=ec(e);return y`
                            <div
                              class="model-result"
                              role="button"
                              tabindex="0"
                              @click=${()=>this.openDetail(e.id)}
                              @keydown=${t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),this.openDetail(e.id))}}
                            >
                              <div class="model-result-main">
                                <strong title=${e.id}>${e.id}</strong>
                                <span>
                                  ${e.pipeline_tag||`GGUF`} · ${Number(e.downloads||0).toLocaleString()} downloads ·
                                  ${Number(e.likes||0).toLocaleString()} likes
                                </span>
                              </div>
                              ${t?y`<span class="badge">${t}</span>`:b}
                              ${e.gated?y`<span class="badge is-warn">Gated</span>`:b}
                              <span aria-hidden="true">›</span>
                            </div>
                          `})}
                      </div>
                      ${e.hasMore?y`
                            <div class="load-more">
                              <button
                                class="btn btn-small"
                                type="button"
                                ?disabled=${e.searchLoading}
                                @click=${()=>L.loadMoreModels()}
                              >${e.searchLoading?`Loading more…`:`Load more`}</button>
                            </div>
                          `:b}
                    `:y`
                      <div class="empty">
                        <h3>No models match the current filters</h3>
                        <button class="btn btn-small" type="button" @click=${()=>{L.setQuery(``),L.setQuantizationFilter(``),L.setFitsGpuFilter(``),this.browseSearchNow()}}>Clear filters</button>
                      </div>
                    `:y`
                    <div class="empty">
                      <h3>${e.browserLoaded?`No models found`:`Search model source`}</h3>
                      <p>${e.browserLoaded?`Try a different search query or source.`:`Search ${t?.name||`the selected source`} for GGUF repositories.`}</p>
                    </div>
                  `}
      </section>
    `}renderDownloadsView(e){if(e.downloadsLoading&&!e.downloadsLoaded)return y`<section class="card"><div class="spinner">Loading downloads…</div></section>`;if(e.downloadsError)return y`
        <section class="card">
          <div class="error-box">
            <span>${e.downloadsError}</span>
            <button class="btn btn-small" type="button" @click=${()=>L.loadDownloads()}>Retry</button>
          </div>
        </section>
      `;let t=e.downloads,n=I(e.download);return!(ds(e.download)||e.downloadError)&&!t.length?y`
        <section class="card">
          <div class="empty">
            <h3>No saved downloads yet</h3>
            <p>Downloads you start appear here with progress, resume, and cleanup controls.</p>
            <button class="btn btn-small" type="button" @click=${()=>this.view=`browse`}>Browse models</button>
          </div>
        </section>
      `:y`
      <section class="card">
        <div class="card-head">
          <div>
            <h2>Saved downloads</h2>
            <p>Persisted download records and partial files in your models folder.</p>
          </div>
          <button class="btn btn-small" type="button" @click=${()=>L.loadDownloads()}>Refresh</button>
        </div>
        ${t.length?y`
              <div class="manifest-list">
                ${t.map(t=>{let r=!!t.orphan,i=r?`orphan partial`:String(t.state||`unknown`),a=r?r_(t.path):t.repo||`Download`,o=Array.isArray(t.files)?t.files:[],s=t.primary?r_(t.primary):``,c=r?j(Number(t.bytes||0)):t.total?j(Number(t.total)):``,l=!r&&i!==`done`&&!!t.repo&&(o.length>0||!!s)&&!n&&!e.downloadLoading,u=i===`done`&&!!t.primary&&e.selectedModelPath===t.primary;return y`
                    <div class="manifest-row">
                      <div class="manifest-main">
                        <strong>
                          ${a}
                          <span class="badge ${i===`done`?`is-ok`:i===`error`?`is-bad`:i===`cancelled`||r?`is-warn`:`is-steps`}" style="margin-left:6px">${i}</span>
                        </strong>
                        <span>
                          ${!r&&s?`${s} · `:``}${c}
                          ${t.updated_at?` · ${ro(t.updated_at)}`:``}
                          ${t.error?` · ${t.error}`:``}
                        </span>
                        ${!r&&o.length>1?y`<span>${o.length} files: ${o.join(`, `)}</span>`:b}
                      </div>
                      <div class="manifest-actions">
                        ${l?y`<button class="btn btn-small btn-primary" type="button" @click=${()=>this.resumeManifest(t)}>Resume</button>`:b}
                        ${i===`done`&&t.primary?y`<button class="btn btn-small ${u?``:`btn-primary`}" type="button" ?disabled=${u} @click=${()=>this.selectModelPath(t.primary)}>${u?`Selected`:`Use`}</button>`:b}
                        <button
                          class="btn btn-small btn-danger"
                          type="button"
                          @click=${()=>this.deleteManifest(t)}
                        >${r?`Delete`:`Delete record`}</button>
                      </div>
                    </div>
                  `})}
              </div>
            `:y`
              <div class="empty">
                <h3>No saved download records</h3>
                <p>The active download above will appear here as a saved record when it finishes or is cancelled.</p>
              </div>
            `}
      </section>
    `}render(){let e=F.get(),t=e.localModels.length,n=e.downloads.length+ +!!I(e.download);return y`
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
          aria-selected=${this.view===`local`?`true`:`false`}
          class=${this.view===`local`?`is-active`:``}
          @click=${()=>this.view=`local`}
        >Local models<span class="count">${t||``}</span></button>
        <button
          type="button"
          role="tab"
          aria-selected=${this.view===`browse`?`true`:`false`}
          class=${this.view===`browse`?`is-active`:``}
          @click=${()=>this.view=`browse`}
        >Browse models</button>
        <button
          type="button"
          role="tab"
          aria-selected=${this.view===`downloads`?`true`:`false`}
          class=${this.view===`downloads`?`is-active`:``}
          @click=${()=>this.view=`downloads`}
        >Downloads<span class="count">${n||``}</span></button>
      </nav>

      ${this.renderDownloadCard(e)}
      ${this.view===`local`?this.renderLocalView(e):this.view===`browse`?this.renderBrowseView(e):this.renderDownloadsView(e)}
    `}},n_.styles=e`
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
  `,n_);U([w()],i_.prototype,`view`,void 0),U([w()],i_.prototype,`vramMb`,void 0),U([w()],i_.prototype,`llamaCtx`,void 0),i_=U([S(`models-panel`)],i_);var a_;function o_(e,t=`info`){window.dispatchEvent(new CustomEvent(`toast`,{detail:{message:e,type:t},bubbles:!0,composed:!0}))}var s_=(a_=class extends x{constructor(...e){super(...e),this.selected=!1}use(){this.dispatchEvent(new CustomEvent(`model-use`,{detail:{path:this.model.path},bubbles:!0,composed:!0}))}async copyPath(){try{await navigator.clipboard.writeText(this.model.path),o_(`Model path copied.`,`success`)}catch{o_(`Could not copy the model path.`,`error`)}}render(){let e=this.model,t=function(e){let t=String(e||``).match(/(IQ\d+_[A-Z0-9]+|Q\d+_K_[SML]|Q\d+_K|Q\d+_\d|Q\d+_[A-Z0-9]+)/i);return t?t[0].toUpperCase():`GGUF`}(e.name);return y`
      <div class="row ${this.selected?`is-selected`:``}">
        <div class="main">
          <div class="name">
            <strong title=${e.name}>${e.name}</strong>
            ${this.selected?y`<span class="badge">Selected</span>`:``}
          </div>
          <span class="meta" title=${e.path}>
            ${t} · ${j(e.size)}${e.directory?` · ${e.directory}`:``}
          </span>
        </div>
        <div class="actions">
          <button type="button" @click=${this.copyPath} title="Copy full path">Copy path</button>
          <button
            type="button"
            class=${this.selected?``:`primary`}
            ?disabled=${this.selected}
            @click=${this.use}
          >${this.selected?`Selected`:`Use`}</button>
        </div>
      </div>
    `}},a_.styles=e`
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
  `,a_);U([C({type:Object})],s_.prototype,`model`,void 0),U([C({type:Boolean})],s_.prototype,`selected`,void 0),s_=U([S(`model-card`)],s_);var c_=e=>e??b,l_,u_={eye:`<path d="M2.5 12S6 5.6 12 5.6 21.5 12 21.5 12 18 18.4 12 18.4 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>`,spark:`<path d="M12 3.5l1.6 4.9 4.9 1.6-4.9 1.6L12 16.5l-1.6-4.9L5.5 10l4.9-1.6z"/><path d="M18.5 16.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>`,terminal:`<path d="m4 17 6-6-6-6"/><path d="M12 19h8"/>`,chip:`<rect x="6" y="6" width="12" height="12" rx="2.5"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/>`,server:`<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.1M7 16.5h.1"/>`,alert:`<path d="M12 3.5 2.8 20h18.4z"/><path d="M12 9v5M12 17.2v.1"/>`,info:`<circle cx="12" cy="12" r="9"/><path d="M12 10.5v6M12 7.4v.1"/>`,download:`<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5"/><path d="M4.5 19.5h15"/>`,file:`<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5"/>`,monitor:`<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>`,refresh:`<path d="M20 11.5a8 8 0 1 1-2.4-5.7"/><path d="M20 4v5.2h-5.2"/>`,folder:`<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h4l2 2.2h9A1.5 1.5 0 0 1 21 8.7v9.8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/>`,copy:`<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>`,chevronDown:`<path d="m6 9 6 6 6-6"/>`,chevronUp:`<path d="m6 15 6-6 6 6"/>`,x:`<path d="M18 6 6 18M6 6l12 12"/>`};function X(e){return tp(`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">`+(u_[e]||``)+`</svg>`)}function Z(e,t=`info`){window.dispatchEvent(new CustomEvent(`toast`,{detail:{message:e,type:t},bubbles:!0,composed:!0}))}function d_(e,t){try{let n=localStorage.getItem(e);return n===null?t:n}catch{return t}}function e1(e,t){try{localStorage.setItem(e,t)}catch{}}function Q(e){if(e==null||!Number.isFinite(Number(e)))return`—`;let t=Math.max(0,Number(e));return t<1e3?`${Math.round(t)} ms`:oo(t)}function t1(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return`—`;try{return io(new Date(t*1e3).toISOString())}catch{return`—`}}var n1=[`cloning`,`backing-up`,`clearing`,`restoring`,`cancelling`],r1=[{kind:`provider`,root:`pluginProviders`,heading:`Providers`,description:`Choose how handoffs reach a model. Built-in providers are locked on.`,label:`providers`,singular:`provider`,icon:`server`,empty:`No providers installed.`},{kind:`model_source`,root:`pluginModelSources`,heading:`Model sources`,description:`Where the Models tab browses and downloads GGUF files from.`,label:`model sources`,singular:`model source`,icon:`download`,empty:`No model sources installed.`},{kind:`importer`,root:`pluginImporters`,heading:`Importers`,description:`Turn documents into individual queue items. File writes and queue order stay core-owned.`,label:`importers`,singular:`importer`,icon:`file`,empty:`No importers installed.`},{kind:`workflow`,root:`pluginWorkflows`,heading:`Workflows`,description:`Hooks that run before or after each handoff. Queue order stays core-owned.`,label:`workflows`,singular:`workflow`,icon:`refresh`,empty:`No workflows installed.`},{kind:`service`,root:`pluginServices`,heading:`Services`,description:`Background workers that keep running beside the app, such as the watchdog. Their options only appear while enabled.`,label:`services`,singular:`service`,icon:`monitor`,empty:`No services installed.`}],$=(l_=class extends x{constructor(...e){super(...e),this.schema=[],this.loaded=!1,this.loadError=``,this.values={},this.meta={},this.savedValues={},this.detected=[],this.llama={},this.sandbox=null,this.gpu=null,this.pluginList=[],this.pluginErrors=[],this.system=null,this.modelProfiles=null,this.selectedProfile=``,this.opencodeModels=[],this.opencodeAuth=[],this.opencodeTotal=0,this.opencodeError=``,this.opencodeLoading=!0,this.apiModels=[],this.ggufModels=[],this.installOptions=null,this.installer={},this.llamaVariant=``,this.llamaInstallOptionsError=``,this.workspaceImport={},this.workspaceRepoUrl=``,this.workspaceRepoBranch=``,this.backups=null,this.backupsError=``,this.backupsOpen=d_(`hr-backups-open`,`0`)===`1`,this.collapsedBackupRuns={},this.backupChecks={},this.engineCollapsed=d_(`hr-engine-open`,`1`)!==`1`,this.pluginsCollapsed=d_(`hr-plugins-open`,`1`)!==`1`,this.openPluginPanels={},this.pluginDrafts={},this.pluginProbeLines={},this.pending={},this.modal=null,this.activeSection=`settings-engine`,this.initialSection=`settings-engine`,this.runnerId=`default`,this.runnerOptions=[],this.runnerIsDefault=!0,this.diagnostics=null,this.diagnosticsLoading=!1,this.diagnosticsError=``,this.pollInFlight=!1,this.seenInstallBinary=``,this.seenInstallError=``,this.installerInitialized=!1,this.prevWorkspaceState=``,this._confirmRestoreBackup=async()=>{let e=this.modal;if(e&&e.kind===`backup-restore`&&!e.pending&&e.confirmChecked){this.modal={...e,pending:!0};try{let t=await A.restoreBackup(e.run,e.snapshotName);this.backups=t.backups,this.backupChecks={},this.collapsedBackupRuns={},this.modal&&this.modal.kind===`backup-restore`&&(this.modal=null),Z(`Restored ${e.snapshotName}.`,`success`)}catch(t){this.modal&&this.modal.kind===`backup-restore`&&(this.modal={...e,pending:!1}),Z(t?.message||`Could not restore backup.`,`error`)}}},this._onProfileChange=e=>{let t=e.target.value;this.selectedProfile=t;let n=this.modelProfiles?.profiles?.[t];n&&this._applyModelProfile(n)},this._reloadProfiles=async()=>{await this._loadModelProfiles()},this._openProfileSaveModal=()=>{this._openModal({kind:`profile-name`,nameValue:``,pending:!1})},this._confirmProfileName=async()=>{let e=this.modal;if(!e||e.kind!==`profile-name`||e.pending)return;let t=e.nameValue||``;if(!t)this._closeModal();else{this.modal={...e,pending:!0};try{let e=await A.saveModelProfile(t,this._profilePayload());this._applyModelProfiles(e),this.modal&&this.modal.kind===`profile-name`&&(this.modal=null),Z(`Profile saved successfully.`,`success`)}catch(t){this.modal&&this.modal.kind===`profile-name`&&(this.modal={...e,pending:!1}),Z(`Failed to save profile: `+(t?.message||`Unknown error`),`error`)}}},this._updateProfile=async()=>{if(!this.selectedProfile)Z(`Please select a profile to update.`,`info`);else{this._setBusy(`profileUpdate`,!0);try{let e=await A.saveModelProfile(this.selectedProfile,this._profilePayload());this._applyModelProfiles(e),Z(`Profile updated successfully.`,`success`)}catch(e){Z(`Failed to update profile: `+(e?.message||`Unknown error`),`error`)}finally{this._setBusy(`profileUpdate`,!1)}}},this._deleteProfile=()=>{if(!this.selectedProfile){Z(`Please select a profile to delete.`,`info`);return}let e=this.selectedProfile;this._openConfirm({title:`Delete model profile?`,text:`Are you sure you want to delete the profile "${e}"?`,confirm:`Delete profile`,danger:!0,onConfirm:async()=>{try{let t=await A.deleteModelProfile(e);this._applyModelProfiles(t),Z(`Profile deleted successfully.`,`success`)}catch(e){throw Error(`Failed to delete profile: `+(e?.message||`Unknown error`))}}})},this._discardSettings=()=>{this._discardSilent(),Z(`Changes discarded.`,`info`)},this._onFormEvent=e=>{let t=e.target;if(!t)return;let n=t.name,r;n&&n!==`opencode_auto`&&(r=t instanceof HTMLInputElement&&t.type===`checkbox`?t.checked?`1`:`0`:t.value,this._setValue(n,r))},this._onSubmit=e=>{e.preventDefault(),this._saveSettings()},this._onAutoApproveChange=e=>{let t=e.target;t.checked?(t.checked=!1,this._openConfirm({title:`Enable auto-approve?`,text:`With --auto, the agent can modify files and run tools without asking for confirmation. Only enable this for handoffs you trust.`,confirm:`Enable auto-approve`,danger:!0,onConfirm:()=>{this._setValue(`opencode_auto`,`1`)}})):this._setValue(`opencode_auto`,`0`)},this._dirtyDialogDiscard=e=>{this._discardSilent(),e.kind===`dirty-leave`?this._finishDirtyLeave(!0):(this.modal=null,this._runDirtyActionAfter(e))},this._dirtyDialogSave=async e=>{if(e.pending)return;let t=e.kind,n={...e,pending:!0};this.modal=n;let r=await this._saveSettings({silent:!0}),i=this.modal;r?t===`dirty-leave`?i&&i.kind===`dirty-leave`&&this._finishDirtyLeave(!0):i&&i.kind===`dirty-action`&&(this.modal=null,this._runDirtyActionAfter(i)):i&&i.kind===t&&(this.modal={...n,pending:!1})},this._closeModal=()=>{let e=this.modal;e&&e.kind===`dirty-leave`?this._finishDirtyLeave(!1):this.modal=null},this._confirmModalAction=async()=>{let e=this.modal;if(!e||e.kind!==`confirm`||e.pending)return;let t={...e,pending:!0};this.modal=t;try{await e.onConfirm(),this.modal===t&&(this.modal=null)}catch(e){this.modal===t&&(this.modal={...t,pending:!1}),Z(e?.message||`Action failed.`,`error`)}},this._onWindowKey=e=>{if(this.modal){if(e.key===`Escape`){e.preventDefault(),this._closeModal();return}if(e.key===`Tab`){let t=this.renderRoot,n=t.querySelector(`.modal`);if(!n)return;let r=Array.from(n.querySelectorAll(`button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])`)).filter(e=>e.offsetParent!==null);if(!r.length){e.preventDefault();return}let i=r[0],a=r[r.length-1],o=t.activeElement;e.shiftKey&&o===i?(e.preventDefault(),a.focus()):!e.shiftKey&&o===a&&(e.preventDefault(),i.focus())}}else(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()===`s`&&(e.preventDefault(),this._saveSettings())},this._onBeforeUnload=e=>{this._isDirty()&&(e.preventDefault(),e.returnValue=``)}}connectedCallback(){super.connectedCallback(),window.addEventListener(`keydown`,this._onWindowKey),window.addEventListener(`beforeunload`,this._onBeforeUnload)}disconnectedCallback(){if(super.disconnectedCallback(),window.removeEventListener(`keydown`,this._onWindowKey),window.removeEventListener(`beforeunload`,this._onBeforeUnload),this.pollTimer&&=(window.clearInterval(this.pollTimer),void 0),this.dirtyLeaveResolver){let e=this.dirtyLeaveResolver;this.dirtyLeaveResolver=void 0,e(!1)}}updated(e){e.has(`initialSection`)&&this.initialSection&&this.activeSection!==this.initialSection&&(this.activeSection=this.initialSection,this.activeSection===`settings-diagnostics`&&this._loadDiagnostics())}async firstUpdated(){this.initialSection&&(this.activeSection=this.initialSection),await ld(),this.runnerOptions=H.get().runners,this.runnerId=H.get().activeRunnerId||`default`;let e=this.runnerOptions.find(e=>e.id===this.runnerId);this.runnerIsDefault=!e||e.is_default,await this._loadAll(),this.activeSection===`settings-diagnostics`&&this._loadDiagnostics()}async _onRunnerChange(e){let t=e.target,n=t.value||`default`;if(n===this.runnerId)return;if(this._isDirty()&&!window.confirm(`Discard unsaved settings changes and switch runner configuration?`)){t.value=this.runnerId;return}ud(n),this.runnerId=n;let r=this.runnerOptions.find(e=>e.id===n);this.runnerIsDefault=!r||r.is_default,await this._loadAll()}_busy(e){return!!this.pending[e]}_setBusy(e,t){!!this.pending[e]!==t&&(this.pending={...this.pending,[e]:t})}_val(e){return this.values[e]??``}_checked(e){return this._val(e)===`1`}_formSchema(){return this.schema.filter(e=>e.key!==`llama_variant`&&e.key!==`llama_tag`)}_booleanKeys(){return new Set(this.schema.filter(e=>e.type===`boolean`).map(e=>e.key))}_buildValues(e){let t={},n=this._booleanKeys(),r=e||{};for(let e of this._formSchema()){let i=r[e.key];n.has(e.key)?t[e.key]=i?`1`:`0`:t[e.key]=i==null?``:String(i)}return t.engine=String(r.engine||t.engine||`opencode`),t.api_key=``,t}_buildPayload(){let e={},t=this._booleanKeys();for(let n of this._formSchema()){let r=n.key,i=this._val(r);e[r]=t.has(r)?i===`1`:n.type===`integer`||n.type===`float`||n.type===`number`?i===``?0:Number(i):i}return e.engine=this._val(`engine`)||`opencode`,e}_isDirty(){let e=this.savedValues||{},t=this.values||{},n=new Set([...Object.keys(e),...Object.keys(t)]);for(let r of n)if((e[r]??``)!==(t[r]??``))return!0;return!1}_notifyPerfEnabled(){this.dispatchEvent(new CustomEvent(`perf-enabled-changed`,{detail:!!this.meta?.perf_enabled,bubbles:!0,composed:!0}))}_setValue(e,t){this.values[e]!==t&&(this.values={...this.values,[e]:t})}_pluginById(e){return(this.pluginList||[]).find(t=>t.id===e)}_hintDot(e){let t=this.schema.find(t=>t.key===e),n=t?.hint;return n?y`<button
      type="button"
      class="info-dot"
      data-hint=${n}
      aria-label=${`About `+(t?.label||e)}
      title=${n}
    >i</button>`:b}_renderField(e,t,n={}){let r=!!n.hidden||!!n.planOnly&&!this._checked(`plan_then_code`),i=y`<span>${t}${n.optional?y` <em>${n.optional}</em>`:b}${this._hintDot(e)}</span>`,a;return a=n.textarea?y`<textarea
        name=${e}
        rows=${n.rows??3}
        .value=${n.valueOverride??this._val(e)}
        spellcheck=${c_(n.spellcheck===void 0?void 0:n.spellcheck?`true`:`false`)}
        ?disabled=${!!n.disabled}
      ></textarea>`:y`<input
        name=${e}
        type=${n.type??`text`}
        .value=${n.valueOverride??this._val(e)}
        placeholder=${c_(n.placeholder)}
        list=${c_(n.list)}
        min=${c_(n.min)}
        max=${c_(n.max)}
        step=${c_(n.step)}
        autocomplete=${c_(n.autocomplete)}
        spellcheck=${c_(n.spellcheck===void 0?void 0:n.spellcheck?`true`:`false`)}
        ?disabled=${!!n.disabled}
      >`,y`
      <label class="field" ?hidden=${r}>
        ${i}
        ${a}
        ${n.fieldHint?y`<small class="field-hint">${n.fieldHint}</small>`:b}
      </label>
    `}_renderSelect(e,t,n,r={}){return y`
      <label class="field" ?hidden=${!!r.hidden||!!r.planOnly&&!this._checked(`plan_then_code`)}>
        <span>${t}${r.optional?y` <em>${r.optional}</em>`:b}${this._hintDot(e)}</span>
        <select name=${e} ?disabled=${!!r.disabled}>
          ${n.map(t=>y`<option value=${t.value} .selected=${this._val(e)===t.value}>${t.label}</option>`)}
        </select>
        ${r.fieldHint?y`<small class="field-hint">${r.fieldHint}</small>`:b}
      </label>
    `}_renderSwitch(e,t,n,r={}){let i=!!r.hidden||!!r.planOnly&&!this._checked(`plan_then_code`),a=`switch-row`+(r.compact?` compact`:``)+(r.track?` switch-row-compact`:``),o=typeof t==`string`?t:e;return y`
      <div class=${a} ?hidden=${i}>
        <div>
          <strong>${t}${this._hintDot(e)}</strong>
          <p class="muted">${n}</p>
        </div>
        <label class="switch">
          <input
            type="checkbox"
            name=${e}
            .checked=${this._checked(e)}
            aria-label=${o}
            @change=${r.autoConfirm?this._onAutoApproveChange:void 0}
          >
          <span></span>
        </label>
      </div>
    `}async _loadAll(){this.loadError=``;let[e,t,n,r]=await Promise.allSettled([A.getSettings(this.runnerId),A.getPlugins(),A.getSystem(),A.getModelProfiles()]);if(e.status===`fulfilled`){let t=e.value;this.schema=t.schema||[],this.meta=t.settings||{},t.runner&&(this.runnerIsDefault=!!t.runner.is_default),this.detected=t.detected||[],this.llama=t.llama||{},this.sandbox=t.sandbox||this.sandbox;let n=this._buildValues(this.meta);this.values=n,this.savedValues={...n},this._notifyPerfEnabled()}else this.loadError=e.reason?.message||`Could not load settings.`;t.status===`fulfilled`&&(this.pluginList=t.value.plugins||[],this.pluginErrors=t.value.errors||[]),n.status===`fulfilled`&&this._applySystem(n.value),r.status===`fulfilled`&&this._applyModelProfiles(r.value),this.loaded=!0,this.loadError?Z(this.loadError,`error`):(await Promise.allSettled([this._loadInstallerStatus(!0),this._loadWorkspaceImport(),this._loadBackups()]),this._startPolling(),await this.updateComplete,this._val(`engine`)===`opencode`&&this._loadOpenCodeModels(!1),this._loadGgufModels(!1),this._loadLlamaInstallOptions(!1))}_applySystem(e){this.system=e,e?.sandbox&&(this.sandbox=e.sandbox),e?.gpu&&(this.gpu=e.gpu)}async _loadSystem(){try{let e=await A.getSystem();return this._applySystem(e),this._loadBackups(),!0}catch{return!1}}_applyModelProfiles(e){this.modelProfiles=e;let t=e.profiles||{},n=this.selectedProfile;n&&t[n]||(this.selectedProfile=e.active&&t[e.active]?e.active:``)}async _loadModelProfiles(){try{let e=await A.getModelProfiles();this._applyModelProfiles(e)}catch{}}_startPolling(){this.pollTimer||=window.setInterval(()=>this._poll(),1500)}async _poll(){if(!this.pollInFlight){this.pollInFlight=!0;try{let[e,t,n]=await Promise.allSettled([A.getLlamaStatus(),A.getLlamaInstallStatus(),A.getWorkspaceImport()]);if(e.status===`fulfilled`){let t=e.value||{};JSON.stringify(t)!==JSON.stringify(this.llama)&&(this.llama=t)}t.status===`fulfilled`&&this._handleInstallerPoll(t.value),n.status===`fulfilled`&&this._handleWorkspaceStatus(n.value)}finally{this.pollInFlight=!1}}}async _loadOpenCodeModels(e=!1){this.opencodeModels.length||(this.opencodeLoading=!0);try{let t=await A.getOpenCodeModels(e);if(t?.error)throw Error(t.error);return this.opencodeModels=t.models||[],this.opencodeAuth=t.auth||[],this.opencodeTotal=Number(t.total)||0,this.opencodeError=``,this.opencodeLoading=!1,!0}catch(e){return this.opencodeModels=[],this.opencodeAuth=[],this.opencodeTotal=0,this.opencodeError=e?.message||`Could not load OpenCode models.`,this.opencodeLoading=!1,!1}}async _refreshOpenCode(){this._setBusy(`opencodeRefresh`,!0);let e=await this._loadOpenCodeModels(!0);this._setBusy(`opencodeRefresh`,!1),e?Z(`Models refreshed.`,`success`):Z(`Could not refresh OpenCode models.`,`error`)}async _loadGgufModels(e=!1){try{let e=await A.getGgufModels();return this.ggufModels=e.models||[],!0}catch(t){return e&&Z(t?.message||`Could not scan for models.`,`error`),!1}}async _refreshGguf(){this._setBusy(`ggufRefresh`,!0);let e=await this._loadGgufModels(!0);if(this._setBusy(`ggufRefresh`,!1),e){let e=this.ggufModels.length;Z(`${e} model file${e===1?``:`s`} found.`,`success`)}else Z(`Could not scan for models.`,`error`)}async _loadApiModels(){let e=this._val(`api_base_url`).trim(),t=this._val(`api_key`);if(!e)Z(`Set the Local API base URL first.`,`info`);else{this._setBusy(`apiRefresh`,!0);try{let n=await A.getLocalApiModels(e,t);this.apiModels=n.models||[],this.apiModels.length&&!this._val(`api_model`).trim()&&this._setValue(`api_model`,this.apiModels[0].id);let r=this.apiModels.length;Z(`${r} model${r===1?``:`s`} loaded.`,`success`)}catch(e){this.apiModels=[],Z(e?.message||`Could not load Local API models.`,`error`)}finally{this._setBusy(`apiRefresh`,!1)}}}_variantLabel(e){let t=(this.installOptions?.variants||[]).find(t=>t.id===e);return t?t.label:{cpu:`CPU`,vulkan:`Vulkan`,rocm:`ROCm`,metal:`Metal`,cuda12:`CUDA 12.x`,cuda13:`CUDA 13.x`,"cuda12-bundled":`CUDA 12.x + runtime`,"cuda13-bundled":`CUDA 13.x + runtime`}[e]||e||``}_platformText(){let e=this.installOptions?.gpu||this.gpu||this.system?.gpu||{},t=[];return e.platform&&t.push(`${e.platform.os||``} ${e.platform.arch||``}`.trim()),e.name&&t.push(String(e.name).split(`
`)[0]),e.vram_mb&&t.push(`${Math.round(Number(e.vram_mb)/1024)} GB VRAM`),e.vulkan&&t.push(`Vulkan`),e.rocm&&t.push(`ROCm`),t.filter(Boolean).join(` · `)}_formatSpeed(e){let t=Number(e)||0;return t?` · `+j(t)+`/s`:``}async _loadLlamaInstallOptions(e=!1){try{let t=await A.getLlamaInstallOptions(e);this.installOptions=t,this.llamaInstallOptionsError=``,t?.gpu&&(this.gpu=t.gpu)}catch(e){this.llamaInstallOptionsError=e?.message||`Could not load llama.cpp install options.`}}async _loadInstallerStatus(e=!1){try{let t=await A.getLlamaInstallStatus()||{};if(e){this.installer=t,this.installerInitialized=!0;return}this._handleInstallerPoll(t)}catch{e&&(this.installerInitialized=!0)}}_handleInstallerPoll(e){let t=e||{},n=this.installer?.state||``;JSON.stringify(t)!==JSON.stringify(this.installer)&&(this.installer=t),this.installerInitialized?(t.state===`done`&&n!==`done`&&this._applyInstalledBinary(t),t.state===`error`&&n!==`error`&&t.message&&this.seenInstallError!==t.message&&(this.seenInstallError=t.message,Z(t.message,`error`))):this.installerInitialized=!0}_applyInstalledBinary(e){if(!e||e.state!==`done`||!e.binary||this.seenInstallBinary===e.binary)return;this.seenInstallBinary=e.binary;let t=e.variant===`cpu`?`0`:`99`;this.values={...this.values,llama_binary:e.binary,llama_gpu_layers:t},this.savedValues={...this.savedValues,llama_binary:e.binary,llama_gpu_layers:t},this.meta={...this.meta,llama_binary:e.binary,llama_gpu_layers:t,llama_variant:e.variant||``,llama_tag:e.tag||``},this._loadGgufModels(!1),Z(`llama.cpp installed and selected.`,`success`)}_effectiveVariant(){let e=this.installOptions?.variants||[];return this.llamaVariant&&e.some(e=>e.id===this.llamaVariant)?this.llamaVariant:e.find(e=>e.recommended)?.id||e[0]?.id||``}async _installLlama(){let e=this._effectiveVariant();if(!e)Z(`Choose a llama.cpp variant first.`,`info`);else{this._setBusy(`llamaInstall`,!0);try{let t=await A.startLlamaInstall(e);this.seenInstallBinary=``,this.seenInstallError=``,this.installer=t||{},Z(`Downloading llama.cpp…`,`info`)}catch(e){Z(e?.message||`Could not start the llama.cpp install.`,`error`)}finally{this._setBusy(`llamaInstall`,!1)}}}async _cancelLlamaInstall(){try{let e=await A.cancelLlamaInstall();this.installer=e||{},Z(`Cancelling install…`,`info`)}catch(e){Z(e?.message||`Could not cancel the install.`,`error`)}}async _startLlama(){this._setBusy(`llamaStart`,!0);try{if(this._isDirty()&&!await this._saveSettings({silent:!0}))return;let e=this._val(`model_path`);await A.llamaStart(e),Z(`Loading the local model…`,`info`)}catch(e){Z(e?.message||`Could not start the local model.`,`error`)}finally{this._setBusy(`llamaStart`,!1)}}async _stopLlama(){this._setBusy(`llamaStop`,!0);try{await A.llamaStop(),Z(`Stopping the local model…`,`info`)}catch(e){Z(e?.message||`Could not stop the local model.`,`error`)}finally{this._setBusy(`llamaStop`,!1)}}async _previewLlamaCommand(){this._setBusy(`llamaPreview`,!0);try{let e=await A.previewLlamaCommand({llama_binary:this._val(`llama_binary`),model_path:this._val(`model_path`),llama_port:this._val(`llama_port`),llama_ctx:this._val(`llama_ctx`),llama_gpu_layers:this._val(`llama_gpu_layers`),llama_threads:this._val(`llama_threads`),llama_extra_args:this._val(`llama_extra_args`),llama_flash_attn:this._val(`llama_flash_attn`),llama_kv_type_k:this._val(`llama_kv_type_k`),llama_kv_type_v:this._val(`llama_kv_type_v`),llama_batch_size:this._val(`llama_batch_size`),llama_ubatch_size:this._val(`llama_ubatch_size`),llama_parallel:this._val(`llama_parallel`),llama_jinja:this._val(`llama_jinja`),llama_mmap:this._val(`llama_mmap`),llama_mlock:this._val(`llama_mlock`),llama_split_mode:this._val(`llama_split_mode`),llama_tensor_split:this._val(`llama_tensor_split`),llama_main_gpu:this._val(`llama_main_gpu`),llama_cache_reuse:this._val(`llama_cache_reuse`)});this._openModal({kind:`llama-preview`,command:String(e.command||``),missingBinary:!!e.missing?.binary,missingModel:!!e.missing?.model,skipped:Array.isArray(e.skipped)?e.skipped.map(String):[]})}catch(e){Z(e?.message||`Could not build the command preview.`,`error`)}finally{this._setBusy(`llamaPreview`,!1)}}async _loadWorkspaceImport(){try{let e=await A.getWorkspaceImport();this._handleWorkspaceStatus(e)}catch{}}_handleWorkspaceStatus(e){let t=e||{},n=this.prevWorkspaceState;this.prevWorkspaceState=t.state||``,JSON.stringify(t)!==JSON.stringify(this.workspaceImport)&&(this.workspaceImport=t),t.state===`done`&&n!==`done`&&this._mirrorWorkspaceDone(t)}_mirrorWorkspaceDone(e){if(e.state!==`done`||!e.workdir)return;let t={...this.values},n=!1;t.workdir!==e.workdir&&(t.workdir=e.workdir,n=!0),e.workspace_root&&t.workspace_root!==e.workspace_root&&(t.workspace_root=e.workspace_root,n=!0),n&&(this.values=t);let r={...this.savedValues,workdir:String(e.workdir)};e.workspace_root&&(r.workspace_root=String(e.workspace_root)),this.savedValues=r,this.meta={...this.meta,workdir:e.workdir,...e.workspace_root?{workspace_root:e.workspace_root}:{}}}async _startWorkspaceImport(){let e=this.workspaceRepoUrl.trim();if(!e)Z(`Enter a repository URL first.`,`info`);else{this._setBusy(`workspaceImport`,!0);try{let t=await A.startWorkspaceImport(e,this.workspaceRepoBranch.trim());this.workspaceImport=t||{},this.prevWorkspaceState=t?.state||``}catch(e){Z(e?.message||`Could not start the repository import.`,`error`)}finally{this._setBusy(`workspaceImport`,!1)}}}async _cancelWorkspaceImport(){try{let e=await A.cancelWorkspaceImport();this.workspaceImport={...this.workspaceImport,...e||{}},this.prevWorkspaceState=e?.state||this.prevWorkspaceState}catch(e){Z(e?.message||`Could not cancel the import.`,`error`)}}_restoreWorkspaceBackup(e){this._openConfirm({title:`Restore workspace backup?`,text:`Restore this backup over its workspace folder? The current contents are backed up first.`,confirm:`Restore`,onConfirm:async()=>{let t=await A.restoreWorkspaceImportBackup(e);this.workspaceImport=t||{},this.prevWorkspaceState=t?.state||``}})}async _deleteWorkspaceBackup(e){try{let t=await A.deleteWorkspaceImportBackup(e);this.workspaceImport={...this.workspaceImport,backups:t.backups||[]}}catch(e){Z(e?.message||`Could not delete the backup.`,`error`)}}async _loadBackups(){try{let e=await A.getBackups();return this.backups=e,this.backupsError=``,this.backupChecks={},this.collapsedBackupRuns={},!0}catch(e){return this.backupsError=e?.message||`Unknown error`,!1}}async _refreshBackupList(){this._setBusy(`backupsRefresh`,!0);let e=await this._loadBackups();this._setBusy(`backupsRefresh`,!1),e?Z(`Backups refreshed.`,`success`):Z(`Could not load backups.`,`error`)}async _pruneBackups(){this._setBusy(`backupPrune`,!0);try{let e=await A.pruneBackups();this.backups=e.backups,this.backupChecks={},this.collapsedBackupRuns={};let t=e.prune&&e.prune.deleted&&e.prune.deleted.length||0;Z(t?`Deleted ${t} old snapshot${t===1?``:`s`}.`:`No snapshots needed pruning.`,`success`)}catch(e){Z(e?.message||`Could not prune backups.`,`error`)}finally{this._setBusy(`backupPrune`,!1)}}_backupFormatLabel(e){return e.format===`zip`?`.zip`:e.format===`tar.gz`?`legacy .tar.gz`:`folder`}_setBackupCheck(e,t){this.backupChecks={...this.backupChecks,[e]:t}}_toggleBackupRun(e){this.collapsedBackupRuns={...this.collapsedBackupRuns,[e]:!this.collapsedBackupRuns[e]}}async _deleteBackupSelection(e,t){let n=await A.deleteBackups(e,t??void 0);this.backups=n.backups,this.backupChecks={},this.collapsedBackupRuns={}}_confirmDeleteBackupRun(e){this._openConfirm({title:`Delete this backup run?`,text:`This removes every snapshot in ${e}. Handoff files and the working directory are untouched.`,confirm:`Delete run`,danger:!0,onConfirm:async()=>{await this._deleteBackupSelection(e,null),Z(`Backup run deleted.`,`success`)}})}_confirmDeleteBackupSnapshots(e,t){t.length&&this._openConfirm({title:`Delete selected snapshots?`,text:`This removes ${t.length} snapshot${t.length===1?``:`s`} from ${e}.`,confirm:`Delete snapshots`,danger:!0,onConfirm:async()=>{await this._deleteBackupSelection(e,t),Z(`Selected snapshots deleted.`,`success`)}})}_findBackupSnapshot(e,t){let n=(this.backups&&this.backups.runs||[]).find(t=>t.name===e);return n&&(n.snapshots||[]).find(e=>e.name===t)||null}_openBackupRestoreModal(e,t){let n=this._findBackupSnapshot(e,t);n&&this._openModal({kind:`backup-restore`,run:e,snapshotName:n.name,workdir:String(this.meta?.workdir||``),confirmChecked:!1,pending:!1})}_renderStatusLine(e){return y`<p class="hint plugin-status">${e}</p>`}_serviceStatusLine(e){if(!e)return b;let t=[e.running?`Running`:`Stopped`];if(e.sent&&t.push(e.sent+` sent`),e.failed&&t.push(e.failed+` failed`),e.dropped&&t.push(e.dropped+` dropped`),e.last_alert){let n=e.last_alert;t.push(`last: `+n.rule+` → `+n.provider+(n.ok?``:` (failed)`)+` · `+ro(n.at))}return e.stopped_runs&&t.push(e.stopped_runs+` run`+(e.stopped_runs===1?``:`s`)+` stopped`),e.retries&&t.push(e.retries+` retr`+(e.retries===1?`y`:`ies`)),e.last_error&&t.push(`error: `+e.last_error),this._renderStatusLine(t.join(` · `))}_commandReviewStatusLine(e){if(!e)return b;let t=[e.running?`Running`:`Stopped`];if(e.reviewed&&t.push(e.reviewed+` reviewed`),e.auto_allowed&&t.push(e.auto_allowed+` auto-allowed`),e.auto_denied&&t.push(e.auto_denied+` auto-denied`),e.escalated&&t.push(e.escalated+` escalated`),t.push(`model: `+(e.model||`unknown`)+(e.model_name?` · `+e.model_name:``)),e.last_verdict){let n=e.last_verdict;t.push(`last: `+n.decision+` (`+n.risk+` risk, `+(n.source===`model`?`local model`:`judge`)+`) · `+ro(n.at))}if(e.last_triage){let n=e.last_triage;t.push(`triage: `+n.severity+` `+n.category+(n.real?``:` (expected)`))}return e.last_error&&t.push(`error: `+e.last_error),this._renderStatusLine(t.join(` · `))}_toolSourceStatusLine(e){if(!e)return b;let t=[e.configured?`Configured`:`Not configured`];return e.transport&&t.push(e.transport),this._renderStatusLine(t.join(` · `))}_probeStatusLine(e){if(!e)return b;if(e.ok){let t=(e.tools||[]).slice(0,5).join(`, `),n=Number(e.tool_count)||0;return this._renderStatusLine(`Last test: reachable · `+n+` tool`+(n===1?``:`s`)+(t?` (`+t+(n>5?`, …`:``)+`)`:``))}return y`<p class="plugin-error">${X(`alert`)}<span>${`Last test failed: `+(e.error||`unreachable`)}</span></p>`}_initPluginDraft(e){let t=e.config||{},n={};for(let r of e.config_schema||[]){let e=r.key,i=t[e];n[e]=r.type===`switch`?[`1`,`true`,`on`,`yes`].includes(String(i??``).toLowerCase()):r.type===`secret`||r.type===`secret_textarea`||i==null?``:String(i)}this.pluginDrafts={...this.pluginDrafts,[e.id]:n}}_setPluginDraft(e,t,n){let r=this.pluginDrafts[e];r&&(this.pluginDrafts={...this.pluginDrafts,[e]:{...r,[t]:n}})}_collectPluginPayload(e){let t=this.pluginDrafts[e.id]||{},n={};for(let r of e.config_schema||[]){let e=r.key,i=t[e];n[e]=r.type===`switch`?!!i:i==null?``:String(i)}return n}_expandPluginConfig(e,t={}){let n=this._pluginById(e);if(!n||!(!n.builtin&&n.config_schema&&n.config_schema.length>0&&n.id!==`opencode`))return;this._initPluginDraft(n),this.openPluginPanels={...this.openPluginPanels,[e]:!0};let r={...this.pluginProbeLines};delete r[e],this.pluginProbeLines=r,t.focus!==!1&&this.updateComplete.then(()=>{let t=this.renderRoot.querySelector(`[data-plugin-row="${e}"]`);if(!t)return;let n=t.querySelector(`[data-plugin-field]`);n&&n.focus(),t.scrollIntoView({behavior:`smooth`,block:`nearest`})})}_collapsePluginConfig(e){let t={...this.openPluginPanels};delete t[e],this.openPluginPanels=t;let n={...this.pluginDrafts};delete n[e],this.pluginDrafts=n;let r={...this.pluginProbeLines};delete r[e],this.pluginProbeLines=r}_togglePluginPanel(e){this.openPluginPanels[e]?this._collapsePluginConfig(e):this._expandPluginConfig(e)}_resetPluginPanels(e){if(this.pluginProbeLines={},e){this.openPluginPanels={[e]:!0};let t={},n=this._pluginById(e);if(n){let r=n.config||{},i={};for(let e of n.config_schema||[]){let t=e.key,n=r[t];i[t]=e.type===`switch`?[`1`,`true`,`on`,`yes`].includes(String(n??``).toLowerCase()):e.type===`secret`||e.type===`secret_textarea`||n==null?``:String(n)}t[e]=i}this.pluginDrafts=t}else this.openPluginPanels={},this.pluginDrafts={}}async _reloadPlugins(){this._setBusy(`pluginsReload`,!0);try{let e=await A.reloadPlugins();this.pluginList=e.plugins||[],this.pluginErrors=e.errors||[],this._resetPluginPanels(),Z(`Plugins reloaded.`,`success`)}catch(e){Z(e?.message||`Could not reload plugins.`,`error`)}finally{this._setBusy(`pluginsReload`,!1)}}async _togglePlugin(e,t,n){try{let n=await A.enablePlugin(e,t);if(this.pluginList=n.plugins||this.pluginList,this.pluginErrors=n.errors||this.pluginErrors,n.settings){this.meta=n.settings;let e=this.meta.plan_then_code?`1`:`0`;(this.values.plan_then_code!==e||this.savedValues.plan_then_code!==e)&&(this.values={...this.values,plan_then_code:e},this.savedValues={...this.savedValues,plan_then_code:e})}this._resetPluginPanels(),Z(`${t?`Enabled `:`Disabled `}${e}.`,`success`)}catch(e){n&&(n.checked=!t),Z(e?.message||`Could not update the plugin.`,`error`),this.requestUpdate()}}_copyPluginsFolder(){let e=(this.system?.paths?.base||``)+`/plugins`;navigator.clipboard.writeText(e).then(()=>Z(`Plugins folder path copied.`,`success`),()=>Z(`Could not copy the plugins folder path.`,`error`))}_gotoPlugin(e){let t=this.renderRoot.querySelector(`[data-plugin-row="${e}"]`);t&&t.scrollIntoView({behavior:`smooth`,block:`center`})}_opencodePluginSettings(){this._jumpTo(`settings-engine`)}_browseModels(){this.dispatchEvent(new CustomEvent(`navigate-tab`,{detail:`models`,bubbles:!0,composed:!0}))}_configurePluginFromEngine(e){let t=()=>{this.activeSection=`settings-plugins`,this._expandPluginConfig(e)};this._isDirty()?this._openDirtyActionDialog(`settings`,t):t()}async _runPluginAction(e,t){let n=`plugin:${e}:action:${t}`;this._setBusy(n,!0);try{let n=(await A.runPluginAction(e,t)).result||{};n.ok?Z(n.message||(n.results?`Test notification sent.`:`Action completed.`),`success`):Z(`Some notifications failed. `+((n.results||[]).filter(e=>!e.ok).map(e=>`${e.provider}: ${e.error}`).join(` · `)||`Unknown error`),`error`)}catch(e){Z(e?.message||`Plugin action failed.`,`error`)}finally{this._setBusy(n,!1)}}async _testPlugin(e){let t=this._pluginById(e);if(!t)return;let n=this._collectPluginPayload(t),r=`plugin:${e}:test`;this._setBusy(r,!0);try{let t=await A.testPlugin(e,n);this.pluginList=t.plugins||this.pluginList,this._resetPluginPanels(e);let r=t.probe;if(r){let t=Number(r.tool_count)||0,n=r.tools||[],i=r.ok?`Reachable · ${t} tool${t===1?``:`s`}${n.length?`: `+n.slice(0,8).join(`, `):``}.`:`${r.error||`Unreachable.`}${r.hint?` `+r.hint:``}`;this.pluginProbeLines={[e]:{ok:!!r.ok,text:i}}}Z(r&&r.ok?`Server reachable.`:`Server unreachable.`,r&&r.ok?`success`:`error`)}catch(e){Z(e?.message||`Could not test the plugin.`,`error`)}finally{this._setBusy(r,!1)}}async _savePluginConfig(e){let t=this._pluginById(e);if(!t)return;let n=this._collectPluginPayload(t),r=`plugin:${e}:save`;this._setBusy(r,!0);try{let t=await A.savePluginConfig(e,n);if(this.pluginList=t.plugins||this.pluginList,this.pluginErrors=t.errors||this.pluginErrors,t.settings){this.meta=t.settings;let e=this._buildValues(this.meta);this.values=e,this.savedValues={...e},this._loadModelProfiles()}this._resetPluginPanels(e),Z(`Plugin settings saved.`,`success`)}catch(e){Z(e?.message||`Could not save plugin settings.`,`error`)}finally{this._setBusy(r,!1)}}async _previewCliCommand(){let e=this._val(`command_template`)||``,t=null;try{t=((await A.getState()).files||[])[0]||null}catch{t=null}if(!t){Z(`Add a handoff first so the command can be previewed.`,`info`);return}if(!e.trim()){Z(`Set a command template first.`,`info`);return}let n=String(this.meta?.handoff_dir||``).replace(/\/$/,``),r={file:n+`/`+t.filename,filename:t.filename,content:`<handoff contents>`,dir:n,workdir:String(this.meta?.workdir||``),model:this._val(`cli_model`)},i=e.replace(/\{(file|filename|content|dir|workdir|model)\}/g,(e,t)=>t===`content`?`'<handoff contents>'`:(e=>`'`+String(e).replace(/'/g,`'\\''`)+`'`)(r[t]));this._openModal({kind:`cli-preview`,command:i})}_profileHint(){let e=this.modelProfiles;if(!e)return`Profiles fill the engine and model fields. They live in data/model-profiles.json, which git ignores.`;let t=e.errors||[];return t.length?`Profile file: ${t[0]}`:e.active&&e.profiles&&e.profiles[e.active]?`Active profile "${e.active}" applies at startup. File: ${e.path||``}`:`Profiles fill the engine and model fields. They live in data/model-profiles.json, which git ignores.`}_applyModelProfile(e){let t={...this.values},n={...e.settings||{}};e.engine&&(n.engine=e.engine);let r=this._booleanKeys(),i=new Set(this._formSchema().map(e=>e.key));for(let[e,a]of Object.entries(n))i.has(e)&&(t[e]=r.has(e)?String(a)===`1`||a===!0?`1`:`0`:a==null?``:String(a));this.values=t}_profilePayload(){let e={};for(let t of this._formSchema())e[t.key]=this._val(t.key);return{engine:this._val(`engine`)||``,settings:e}}async _saveSettings(e={}){if(!this.loaded||this.loadError||this._busy(`save`))return!1;let t=Date.now();this._setBusy(`save`,!0);try{let n=this._buildPayload(),r=await A.saveSettings(n,this.runnerId),i=r.settings||{};this.meta=i;let a=this._buildValues(this.meta);return this.values=a,this.savedValues={...a},r.detected&&(this.detected=r.detected),r.llama&&(this.llama=r.llama),r.sandbox&&(this.sandbox=r.sandbox),this._notifyPerfEnabled(),ca(!!i.diagnostics_enabled),this._loadModelProfiles(),e.silent||Z(`Settings saved.`,`success`),(this.activeSection===`settings-diagnostics`||`diagnostics_enabled`in n)&&this._loadDiagnostics(),this._val(`engine`)===`opencode`&&this._loadOpenCodeModels(!1),this._loadSystem(),D(`save_settings`,{ok:!0,duration_ms:Date.now()-t}),!0}catch(e){return D(`save_settings`,{ok:!1,duration_ms:Date.now()-t,error:e}),Z(e?.message||`Could not save settings.`,`error`),!1}finally{this._setBusy(`save`,!1)}}_discardSilent(){let e=this._buildValues(this.meta);this.values=e,this.savedValues={...e}}async confirmLeave(){return!this._isDirty()||!this.modal&&new Promise(e=>{this.dirtyLeaveResolver=e,this._openModal({kind:`dirty-leave`,pending:!1})})}_openDirtyActionDialog(e,t){this._openModal({kind:`dirty-action`,nextTab:e,after:t,pending:!1})}_runDirtyActionAfter(e){e.nextTab&&e.nextTab!==`settings`&&this.dispatchEvent(new CustomEvent(`navigate-tab`,{detail:e.nextTab,bubbles:!0,composed:!0})),e.after&&e.after()}_finishDirtyLeave(e){this.modal=null;let t=this.dirtyLeaveResolver;this.dirtyLeaveResolver=void 0,t?.(e)}_openModal(e){this.modal=e,this.updateComplete.then(()=>{let t=this.renderRoot,n=e.kind===`profile-name`?`[data-modal-input]`:e.kind===`cli-preview`||e.kind===`llama-preview`?`.modal-close`:`[data-focus-cancel]`,r=t.querySelector(n)||t.querySelector(`.modal`);r&&(r.focus(),r instanceof HTMLInputElement&&r.select())})}_openConfirm(e){this._openModal({kind:`confirm`,title:e.title,text:e.text,confirm:e.confirm,danger:e.danger,pending:!1,onConfirm:e.onConfirm})}async _refreshSystem(){this._setBusy(`systemRefresh`,!0);let e=await this._loadSystem();this._setBusy(`systemRefresh`,!1),e?Z(`System information refreshed.`,`success`):Z(`Could not load system information.`,`error`)}_copyPath(e){navigator.clipboard.writeText(e).then(()=>Z(`Path copied.`,`success`),()=>Z(`Could not copy the path.`,`error`))}_copyField(e){navigator.clipboard.writeText(e).then(()=>Z(`Path copied.`,`success`),()=>Z(`Could not copy the path.`,`error`))}_toggleEngineCollapsed(){this.engineCollapsed=!this.engineCollapsed,e1(`hr-engine-open`,this.engineCollapsed?`0`:`1`)}_togglePluginsCollapsed(){this.pluginsCollapsed=!this.pluginsCollapsed,e1(`hr-plugins-open`,this.pluginsCollapsed?`0`:`1`)}_toggleBackupsOpen(){this.backupsOpen=!this.backupsOpen,e1(`hr-backups-open`,this.backupsOpen?`1`:`0`)}async _jumpTo(e){this.activeSection===e?e===`settings-diagnostics`&&this._loadDiagnostics():(this.activeSection=e,e===`settings-diagnostics`&&this._loadDiagnostics(),await this.updateComplete,this.scrollIntoView({behavior:`auto`,block:`start`}))}_engineOptions(){let e=[{id:`preview`,label:`Preview (cat)`,description:`Stream the handoff file without running a model or command.`,icon:`eye`},{id:`opencode`,label:`OpenCode Go`,description:`Paid Go subscription models through the OpenCode CLI.`,icon:`spark`},{id:`cli`,label:`Custom CLI`,description:`Any command template: Claude Code, Codex, Aider, or your own.`,icon:`terminal`},{id:`local`,label:`Local llama.cpp`,description:`Download or run a managed GGUF model locally.`,icon:`chip`},{id:`api`,label:`Local API`,description:`Use an existing OpenAI-compatible server such as LM Studio, Ollama, or vLLM.`,icon:`server`}].map(e=>{let t=this._pluginById(e.id),n=!1,r=``;if(!t)e.id===`opencode`&&(n=!0,r=`The OpenCode plugin is not installed.`);else{let e=!t.healthy||!t.enabled;n=e,r=e?t.error||(t.enabled?`Plugin is unhealthy`:`Plugin is disabled in Plugins.`):t.description||``}return{...e,disabled:n,title:r}});for(let t of this.pluginList||[]){if(t.kind!==`provider`||t.builtin||t.id===`opencode`)continue;let n=!t.healthy||!t.enabled;e.push({id:t.id,label:t.name,description:t.description||`External provider plugin.`,icon:`server`,disabled:n,title:n?t.error||(t.enabled?`Plugin is unhealthy`:`Plugin is disabled in Plugins.`):t.description||``,plugin:!0})}return e}_resolveEngine(e){let t=e.find(e=>e.id===this._val(`engine`));if(t&&!t.disabled)return{engine:t.id,usable:!0};let n=e.find(e=>e.id===`preview`&&!e.disabled)||e.find(e=>!e.disabled)||null;return{engine:n?n.id:this._val(`engine`),usable:!1}}_selectEngine(e){let t=this._engineOptions().find(t=>t.id===e);t&&!t.disabled&&(this._setValue(`engine`,e),e===`opencode`&&this._loadOpenCodeModels(!1),e===`local`&&(this._loadGgufModels(!1),this._loadLlamaInstallOptions(!1)))}_renderSavebar(e){return y`
      <div class="settings-savebar ${e?`is-dirty`:`hidden`}" id="settingsSavebar">
        <span class="save-state ${e?`is-dirty`:``}" id="saveState">${e?`Unsaved changes`:`All changes saved`}</span>
        <div class="settings-savebar-actions">
          <button class="btn btn-secondary" id="discardBtn" type="button" ?disabled=${!e} @click=${this._discardSettings}>Discard</button>
          <button class="btn btn-primary" id="saveBtn" type="submit" ?disabled=${this._busy(`save`)}>${this._busy(`save`)?`Saving…`:`Save settings`}</button>
        </div>
      </div>
    `}_renderEngineSection(e,t){let n=this.modelProfiles?.profiles||{},r=e.find(e=>e.id===t.engine),i=r?r.description:``,a=this.engineCollapsed?`Expand engine settings`:`Collapse engine settings`;return y`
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
            aria-label=${a}
            title=${a}
            @click=${this._toggleEngineCollapsed}
          >${X(this.engineCollapsed?`chevronDown`:`chevronUp`)}</button>
        </div>

        <input type="hidden" id="engineInput" name="engine" .value=${this._val(`engine`)||`opencode`}>
        <div class="engine-layout" id="engineBody" ?hidden=${this.engineCollapsed}>
          <div class="field-row model-profile-row">
            <label class="field">
              <span>Model profile <em>optional, per machine</em></span>
              <select id="modelProfileSelect" aria-label="Model profile" @change=${this._onProfileChange}>
                <option value="" .selected=${!this.selectedProfile}>Custom / saved settings</option>
                ${Object.entries(n).map(([e,t])=>y`<option value=${e} .selected=${this.selectedProfile===e}>${t.label&&t.label!==e?`${t.label} · ${e}`:e}</option>`)}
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
              ?disabled=${this._busy(`profileUpdate`)}
              @click=${this._updateProfile}
            >${this._busy(`profileUpdate`)?`Updating...`:`Update`}</button>
            <button
              class="btn btn-danger btn-small field-button"
              id="modelProfileDelete"
              type="button"
              ?disabled=${this._busy(`profileDelete`)}
              @click=${this._deleteProfile}
            >${this._busy(`profileDelete`)?`Deleting...`:`Delete`}</button>
          </div>
          <p class="hint" id="modelProfileHint">${this._profileHint()}</p>

          <div class="engine-picker" id="enginePicker" role="tablist" aria-label="Execution engine">
            ${e.map(e=>y`
                <button
                  class="engine-option ${t.engine===e.id?`is-selected`:``}"
                  type="button"
                  data-engine=${e.id}
                  aria-pressed=${t.engine===e.id?`true`:`false`}
                  ?disabled=${e.disabled}
                  title=${e.title||``}
                  @click=${()=>this._selectEngine(e.id)}
                >
                  <span class="engine-option-icon">${X(e.icon)}</span>
                  <strong>${e.label}</strong>
                  <small>${e.description}</small>
                </button>
              `)}
          </div>

          <div class="engine-panels">
            <p class="engine-description" id="engineDescription">${i}</p>
            <div class="safety-note is-warning" id="engineUnavailableNote" ?hidden=${t.usable}>
              ${t.usable?``:`The saved engine “${this._val(`engine`)}” is unavailable. Pick another engine before running.`}
            </div>
            ${this._renderPreviewPanel(t.engine!==`preview`)}
            ${this._renderOpenCodePanel(t.engine!==`opencode`)}
            ${this._renderCliPanel(t.engine!==`cli`)}
            ${this._renderApiPanel(t.engine!==`api`)}
            ${this._renderLocalPanel(t.engine!==`local`)}
            ${e.filter(e=>e.plugin).map(e=>this._renderPluginProviderPanel(e,t.engine!==e.id))}
          </div>
          <datalist id="opencodeModels">
            ${this.opencodeModels.map(e=>y`<option value=${e.id}></option>`)}
          </datalist>
          <datalist id="apiModels">
            ${this.apiModels.map(e=>y`<option value=${e.id}>${e.name||e.id}</option>`)}
          </datalist>
          <datalist id="ggufModels">
            ${this.ggufModels.map(e=>y`<option value=${e.path}>${`${e.name} · ${j(e.size)}`}</option>`)}
          </datalist>
        </div>
      </section>
    `}_renderPreviewPanel(e){return y`
      <div class="engine-panel" data-engine-panel="preview" ?hidden=${e}>
        <div class="note">
          Preview reads each handoff file and streams it to the Runner. No model, shell command,
          or filesystem write is performed. This is the safest queue smoke test.
        </div>
      </div>
    `}_renderOpenCodePanel(e){let t;t=this.opencodeLoading?`Checking your OpenCode Go models…`:this.opencodeError?this.opencodeError:this.opencodeAuth.length?`Signed in · `+this.opencodeAuth.join(` · `)+(this.opencodeModels.length?``:` — no opencode-go models on this account.`):`No OpenCode credentials found. Run “opencode auth login” in a terminal.`;let n=[];this.opencodeModels.length&&n.push(y`<span class="chip"><span class="dot"></span>opencode-go · ${this.opencodeModels.length}</span>`);let r=Math.max(0,(this.opencodeTotal||0)-this.opencodeModels.length);r&&n.push(y`<span class="chip is-muted">${r} other models</span>`);let i=this.opencodeModels.length?`${this.opencodeModels.length} Go models`:``;return y`
      <div class="engine-panel" data-engine-panel="opencode" ?hidden=${e}>
        <div class="field-row">
          ${this._renderField(`opencode_binary`,`opencode binary`,{placeholder:`opencode`,spellcheck:!1})}
          <button
            class="btn btn-secondary btn-small field-button"
            id="opencodeRefresh"
            type="button"
            ?disabled=${this._busy(`opencodeRefresh`)}
            @click=${this._refreshOpenCode}
          >${this._busy(`opencodeRefresh`)?`Refreshing…`:`Refresh models`}</button>
        </div>
        ${this._renderField(`opencode_model`,y`Go model${i?y` <em>${i}</em>`:b}`,{list:`opencodeModels`,placeholder:`opencode-go/deepseek-v4-pro`,spellcheck:!1})}
        <div class="chips" id="opencodeProviders">${n}</div>
        ${this._renderField(`opencode_agent`,`Agent`,{optional:`optional`,placeholder:`build`,spellcheck:!1})}
        ${this._renderField(`opencode_plan_agent`,`Plan agent`,{optional:`used for plan-then-code`,placeholder:`plan`,spellcheck:!1,planOnly:!0})}
        ${this._renderField(`opencode_plan_model`,`Plan model`,{optional:`optional, plan-then-code`,list:`opencodeModels`,placeholder:`Defaults to the Go model`,spellcheck:!1,planOnly:!0})}
        ${this._renderSwitch(`opencode_auto`,`Auto-approve tool actions`,y`Passes <code>--auto</code>. Only use on handoffs you trust.`,{autoConfirm:!0})}
        <div class="safety-note is-warning" id="autoSafetyNote" ?hidden=${!this._checked(`opencode_auto`)}>
          ${X(`alert`)}<span>Auto-approve is on. The agent can change files without asking.</span>
        </div>
        ${this._renderSwitch(`opencode_attach_file`,`Attach file instead of inlining`,`Better for long handoffs; the model is told to read the attachment.`)}
        ${this._renderSwitch(`opencode_thinking`,`Show thinking blocks`,y`Passes <code>--thinking</code> so model reasoning blocks appear in the output.`)}
        ${this._renderSwitch(`opencode_live_output`,`Stream output in a terminal`,`Uses a pseudo-terminal so the OpenCode CLI flushes progress live.`)}
        <div class="note" id="opencodeAuth">${t}</div>
      </div>
    `}_renderCliPanel(e){let t=[{label:`Preview (cat)`,command:`cat {file}`}];for(let e of this.detected||[])t.push({label:String(e.label??``),command:String(e.preset??``)});return y`
      <div class="engine-panel" data-engine-panel="cli" ?hidden=${e}>
        <label class="field">
          <span>Command template${this._hintDot(`command_template`)}</span>
          <textarea name="command_template" rows="3" spellcheck="false" .value=${this._val(`command_template`)}></textarea>
        </label>
        <div class="chips" id="cliPresets">
          ${t.map(e=>y`
              <button
                class="chip"
                type="button"
                data-preset=${e.command}
                @click=${()=>this._setValue(`command_template`,e.command)}
              ><span class="dot"></span>${e.label}</button>
            `)}
        </div>
        ${this._renderField(`cli_model`,`Model`,{optional:`optional`,placeholder:`Model name passed to {model} and HANDOFF_MODEL`,spellcheck:!1})}
        ${this._renderField(`cli_plan_model`,`Plan model`,{optional:`optional, plan-then-code`,placeholder:`Defaults to the model above`,spellcheck:!1,planOnly:!0})}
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
    `}_renderApiPanel(e){let t=this.apiModels.length,n=t?`${t} models`:``,r;r=t?`Found ${t} model${t===1?``:`s`} on ${this.meta?.api_base_url||`the local API`}.`:this.meta?.api_key_set?`A server-side API key is saved. Enter a base URL and load models.`:`Enter a base URL and load models, or type a model id manually.`;let i=this.meta?.api_key_set?`Saved key — leave blank to keep`:`Optional bearer token`;return y`
      <div class="engine-panel" data-engine-panel="api" ?hidden=${e}>
        <div class="field-row">
          ${this._renderField(`api_base_url`,`Base URL`,{placeholder:`http://127.0.0.1:1234`,spellcheck:!1})}
          <button
            class="btn btn-secondary btn-small field-button"
            id="apiRefresh"
            type="button"
            ?disabled=${this._busy(`apiRefresh`)}
            @click=${this._loadApiModels}
          >${this._busy(`apiRefresh`)?`Loading…`:`Refresh models`}</button>
        </div>
        <p class="hint">
          OpenAI-compatible endpoint. <code>/v1</code> is added when needed. Works with LM Studio,
          Ollama, vLLM, and llama.cpp servers.
        </p>
        ${this._renderField(`api_model`,y`Model${n?y` <em>${n}</em>`:b}`,{list:`apiModels`,placeholder:`model-id`,spellcheck:!1})}
        <div class="note" id="apiNote">${r}</div>
        ${this._renderField(`api_plan_model`,`Plan model`,{optional:`optional, plan-then-code`,list:`apiModels`,placeholder:`Defaults to the model above`,spellcheck:!1,planOnly:!0})}
        ${this._renderField(`api_key`,`API key`,{optional:`optional, stored server-side`,type:`password`,placeholder:i,autocomplete:`new-password`,spellcheck:!1})}
        ${this._renderField(`api_system_prompt`,`System prompt`,{textarea:!0,rows:3})}
        <div class="field-grid two">
          ${this._renderField(`api_temperature`,`Temperature`,{type:`number`,min:0,max:2,step:.1})}
          ${this._renderField(`api_max_tokens`,`Max tokens`,{type:`number`,min:-1,step:1})}
        </div>
        <div class="field-grid two">
          ${this._renderSelect(`api_thinking`,`Thinking`,[{value:`auto`,label:`auto (server default)`},{value:`on`,label:`on`},{value:`off`,label:`off`}])}
          ${this._renderSelect(`api_reasoning_effort`,`Thinking effort`,[{value:`default`,label:`default`},{value:`none`,label:`none`},{value:`minimal`,label:`minimal`},{value:`low`,label:`low`},{value:`medium`,label:`medium`},{value:`high`,label:`high`},{value:`xhigh`,label:`xhigh`},{value:`max`,label:`max`}])}
        </div>
      </div>
    `}_renderInstallerCard(){let e=this.installer||{},t=this.installOptions,n=this.meta?.llama_binary||``,r=[`resolving`,`downloading`,`extracting`,`verifying`,`cancelling`].includes(e.state),i=!!n,a=e.state===`error`?`is-error`:r?`is-loading`:i?`is-running`:``,o=i?`llama-server ready`:`llama-server not found`,s=i?n+(this.meta?.llama_variant?` · `+this._variantLabel(this.meta.llama_variant):``):`Download a managed build, or point the binary field at an existing llama-server.`,c=t?.variants||[],l=this._effectiveVariant(),u=c.find(e=>e.recommended),d=r&&(e.percent!=null||e.state===`downloading`||e.state===`extracting`),f;return f=e.state===`error`?e.message||`Install failed.`:r?(e.message||`Working…`)+(e.percent==null?``:` · `+e.percent+`%`)+(e.bytes&&e.total?` · `+j(e.bytes)+` / `+j(e.total):``)+this._formatSpeed(e.speed):t?this._platformText()+` · `+t.tag+(u?` · recommended `+u.label+` (`+j(u.size)+`)`:``):this.llamaInstallOptionsError?this.llamaInstallOptionsError:this._platformText()||`Detecting platform and GPU…`,y`
      <div class="toolchain-card" id="llamaToolchain">
        <div class="toolchain-main">
          <span class="status-dot ${a}" id="llamaInstallDot"></span>
          <div>
            <strong id="llamaInstallTitle">${o}</strong>
            <p class="muted" id="llamaInstallLine">${s}</p>
          </div>
        </div>
        <div class="toolchain-actions">
          <select
            id="llamaVariant"
            aria-label="llama.cpp acceleration variant"
            @change=${e=>{this.llamaVariant=e.target.value}}
          >
            ${c.map(e=>y`<option value=${e.id} .selected=${e.id===l}>${e.label+(e.recommended?` · recommended`:``)+` · `+j(e.size)}</option>`)}
          </select>
          <button
            class="btn btn-secondary btn-small"
            id="llamaInstallBtn"
            type="button"
            ?disabled=${r||!t||this._busy(`llamaInstall`)}
            @click=${this._installLlama}
          >${r?`Installing…`:i?`Update / reinstall`:`Download llama.cpp`}</button>
          <button
            class="btn btn-secondary btn-small"
            id="llamaInstallCancel"
            type="button"
            ?hidden=${!r}
            @click=${this._cancelLlamaInstall}
          >Cancel</button>
        </div>
        <div class="download-progress" id="llamaInstallProgress" ?hidden=${!d}>
          <div
            class="download-progress-fill"
            id="llamaInstallProgressFill"
            style=${`width:${d&&e.percent||0}%`}
          ></div>
        </div>
        <p class="hint" id="llamaInstallMeta">${f}</p>
      </div>
    `}_renderLlamaStatusCard(){let e=this.llama?.state||`stopped`,t=e===`running`?`is-running`:e===`loading`?`is-loading`:e===`error`?`is-error`:``,n=e===`running`?`Local model ready`:e===`loading`?`Loading model…`:e===`error`?`Model error`:e===`stopping`?`Stopping model…`:`Local model idle`,r=this.llama?.message||ao(this.meta?.model_path)||`No model loaded`,i=e===`running`||e===`loading`||e===`stopping`;return y`
      <div class="llama-status-card" id="llamaSettingsStatus">
        <div class="llama-status-main">
          <span class="status-dot ${t}" id="llamaSettingsDot"></span>
          <div>
            <strong id="llamaSettingsTitle">${n}</strong>
            <p class="muted" id="llamaSettingsLine">${r}</p>
          </div>
        </div>
        <div class="head-actions">
          <button
            class="btn btn-secondary btn-small"
            id="llamaStartBtn"
            type="button"
            ?disabled=${i||this._busy(`llamaStart`)}
            @click=${this._startLlama}
          >Start</button>
          <button
            class="btn btn-secondary btn-small"
            id="llamaStopBtn"
            type="button"
            ?disabled=${!i||this._busy(`llamaStop`)}
            @click=${this._stopLlama}
          >Stop</button>
        </div>
      </div>
    `}_renderLocalPanel(e){let t=!!this.meta?.llama_binary,n=[{value:`auto`,label:`auto`},{value:`on`,label:`on`},{value:`off`,label:`off`}],r=[{value:`default`,label:`default`},{value:`minimal`,label:`minimal`},{value:`low`,label:`low`},{value:`medium`,label:`medium`},{value:`high`,label:`high`},{value:`xhigh`,label:`xhigh`},{value:`max`,label:`max`}],i=[{value:`auto`,label:`auto (server default)`},{value:`none`,label:`none`},{value:`deepseek`,label:`deepseek`},{value:`deepseek-legacy`,label:`deepseek-legacy`}],a=[{value:`default`,label:`server default`},{value:`f16`,label:`f16`},{value:`q8_0`,label:`q8_0`},{value:`q4_0`,label:`q4_0`},{value:`q4_1`,label:`q4_1`},{value:`iq4_nl`,label:`iq4_nl`},{value:`q5_0`,label:`q5_0`},{value:`q5_1`,label:`q5_1`}];return y`
      <div class="engine-panel" data-engine-panel="local" ?hidden=${e}>
        ${this._renderInstallerCard()}

        <div class="field-row">
          ${this._renderField(`llama_binary`,`llama-server binary`,{placeholder:`/path/to/llama-server`,spellcheck:!1})}
          <button
            class="btn btn-secondary btn-small field-button"
            id="llamaRefresh"
            type="button"
            ?disabled=${this._busy(`ggufRefresh`)}
            @click=${this._refreshGguf}
          >${this._busy(`ggufRefresh`)?`Scanning…`:`Refresh models`}</button>
        </div>

        ${this._renderField(`model_path`,`Model file`,{placeholder:`/path/to/model.gguf`,list:`ggufModels`,spellcheck:!1})}
        <div class="inline-actions">
          <button class="btn btn-secondary btn-small" id="browseModelsBtn" type="button" @click=${this._browseModels}>Browse models</button>
        </div>
        ${this._renderField(`local_plan_model`,`Plan model`,{optional:`optional, plan-then-code`,placeholder:`A smaller GGUF, loaded only for planning`,list:`ggufModels`,spellcheck:!1,planOnly:!0,fieldHint:`The managed server swaps models between the plan and code passes.`})}
        ${this._renderField(`models_dir`,`Models folder`,{placeholder:`/path/to/models`,spellcheck:!1})}
        ${this._renderField(`llama_port`,`Port`,{type:`number`,min:1,max:65535})}

        <div class="field-grid two">
          ${this._renderSelect(`llama_reasoning`,`Thinking`,[{value:`auto`,label:`auto (template default)`},{value:`on`,label:`on`},{value:`off`,label:`off`}])}
          ${this._renderSelect(`llama_reasoning_effort`,`Thinking effort`,r)}
        </div>
        <div class="field-grid two">
          ${this._renderField(`llama_reasoning_budget`,`Thinking budget`,{optional:`tokens`,type:`number`,min:-1,max:4e6,step:1,placeholder:`-1`})}
          ${this._renderSelect(`llama_reasoning_format`,`Thinking format`,i)}
        </div>

        <details class="advanced">
          <summary>Advanced model options</summary>
          <div class="field-grid two">
            ${this._renderField(`llama_threads`,`Threads`,{optional:`optional`,placeholder:`auto`,spellcheck:!1})}
            ${this._renderField(`llama_extra_args`,`Extra args`,{placeholder:`--flash-attn on`,spellcheck:!1})}
          </div>
          ${this._renderField(`local_system_prompt`,`System prompt`,{textarea:!0,rows:3})}
          <div class="field-grid two">
            ${this._renderField(`local_temperature`,`Temperature`,{type:`number`,min:0,max:2,step:.1})}
            ${this._renderField(`local_max_tokens`,`Max tokens`,{type:`number`,min:-1,step:1})}
          </div>
          <div class="field-grid two">
            ${this._renderField(`local_seed`,`Seed`,{optional:`-1 random`,type:`number`,min:-1,max:0x7fffffff,step:1})}
            ${this._renderField(`local_top_k`,`Top K`,{optional:`0 off`,type:`number`,min:0,max:1e3,step:1})}
          </div>
          <div class="field-grid two">
            ${this._renderField(`local_top_p`,`Top P`,{type:`number`,min:0,max:1,step:.01})}
            ${this._renderField(`local_repeat_penalty`,`Repeat penalty`,{type:`number`,min:0,max:2,step:.01})}
          </div>
        </details>

        <details class="advanced">
          <summary>Server tuning</summary>
          <div class="field-grid three">
            ${this._renderField(`llama_ctx`,`Context`,{type:`number`,min:0,step:512})}
            ${this._renderField(`llama_gpu_layers`,`GPU layers`,{placeholder:`auto`})}
            ${this._renderField(`llama_parallel`,`Parallel slots`,{optional:`0 default`,type:`number`,min:0,max:256,step:1})}
          </div>
          <div class="field-grid two">
            ${this._renderSelect(`llama_flash_attn`,`Flash attention`,n)}
            ${this._renderSelect(`llama_jinja`,`Jinja templates`,n)}
          </div>
          <div class="field-grid three">
            ${this._renderField(`llama_batch_size`,`Batch size`,{optional:`0 default`,type:`number`,min:0,max:65536,step:1})}
            ${this._renderField(`llama_ubatch_size`,`Micro-batch`,{optional:`0 default`,type:`number`,min:0,max:65536,step:1})}
            ${this._renderField(`llama_cache_reuse`,`Prefix cache`,{optional:`0 off`,type:`number`,min:0,max:65536,step:1})}
          </div>
          <div class="field-grid two">
            ${this._renderSelect(`llama_kv_type_k`,`KV cache K`,a)}
            ${this._renderSelect(`llama_kv_type_v`,`KV cache V`,a)}
          </div>
          ${this._renderSwitch(`llama_mmap`,`Memory-map model file`,`Off loads the whole model into RAM instead of mapping it.`)}
          ${this._renderSwitch(`llama_mlock`,`Lock model in RAM`,`Prevents swapping; needs enough memory for the full model.`)}
          <div class="field-grid three">
            ${this._renderSelect(`llama_split_mode`,`Split mode`,[{value:`default`,label:`server default`},{value:`none`,label:`none`},{value:`layer`,label:`layer`},{value:`row`,label:`row`},{value:`tensor`,label:`tensor`}])}
            ${this._renderField(`llama_tensor_split`,`Tensor split`,{placeholder:`3,1`,spellcheck:!1})}
            ${this._renderField(`llama_main_gpu`,`Main GPU`,{optional:`0 default`,type:`number`,min:0,max:16,step:1})}
          </div>
        </details>

        ${this._renderLlamaStatusCard()}

        <div class="inline-actions">
          <button
            class="btn btn-secondary btn-small"
            id="llamaPreviewBtn"
            type="button"
            ?disabled=${this._busy(`llamaPreview`)}
            @click=${this._previewLlamaCommand}
          >${this._busy(`llamaPreview`)?`Building…`:`Preview command`}</button>
        </div>

        ${t?b:y`
              <div class="note" id="llamaBuildNote">
                Needs <code>llama-server</code>. Build it from llama.cpp with
                <code>cmake -B build &amp;&amp; cmake --build build -t llama-server</code>,
                then point the binary field at it.
              </div>
            `}
      </div>
    `}_renderPluginProviderPanel(e,t){return y`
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
    `}_renderWorkspaceSection(){let e=this.workspaceImport||{},t=n1.includes(e.state),n=Array.isArray(e.backups)?e.backups:[],r=e.state===`error`?`is-error`:t?`is-loading`:e.state===`done`?`is-running`:``,i=e.target?`Target: `+e.target:`Clone a GitHub repository into the workspace and make it the working directory.`,a=e.retention_days||3,o;o=e.state===`error`?e.error||e.message||`Import failed.`:t?(e.message||`Working…`)+(e.percent==null?``:` · `+e.percent+`%`):e.state===`done`||e.state===`cancelled`?e.message||``:`The repository is cloned into the workspace folder and the folder it replaces is backed up for `+a+` days.`;let s=t&&e.percent!=null;return y`
      <section class="card settings-card" id="settings-workspace">
        <div class="card-head">
          <div>
            <h2>Workspace &amp; safety</h2>
            <p class="muted">Where handoffs live and where agents do their work.</p>
          </div>
        </div>

        ${this._renderField(`handoff_dir`,`Handoff folder`,{spellcheck:!1})}
        ${this._renderField(`workdir`,`Working directory`,{spellcheck:!1})}
        ${this._renderField(`workspace_root`,`Workspace root`,{optional:`optional`,spellcheck:!1,fieldHint:`Repository imports are placed here. Leave blank to use the working directory.`})}

        <div class="toolchain-card" id="workspaceImport">
          <div class="toolchain-main">
            <span class="status-dot ${r}" id="workspaceImportDot"></span>
            <div>
              <strong id="workspaceImportTitle">Import a repository</strong>
              <p class="muted" id="workspaceImportLine">${i}</p>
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
                @input=${e=>{this.workspaceRepoUrl=e.target.value}}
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
                @input=${e=>{this.workspaceRepoBranch=e.target.value}}
              >
            </label>
          </div>
          <div class="toolchain-actions">
            <button
              class="btn btn-secondary btn-small"
              id="workspaceImportBtn"
              type="button"
              ?disabled=${t||this._busy(`workspaceImport`)}
              @click=${this._startWorkspaceImport}
            >${t?`Importing…`:`Import repository`}</button>
            <button
              class="btn btn-secondary btn-small"
              id="workspaceImportCancel"
              type="button"
              ?hidden=${!t}
              @click=${this._cancelWorkspaceImport}
            >Cancel</button>
          </div>
          <div class="download-progress" id="workspaceImportProgress" ?hidden=${!s}>
            <div
              class="download-progress-fill"
              id="workspaceImportProgressFill"
              style=${`width:${t&&e.percent||0}%`}
            ></div>
          </div>
          <p class="hint" id="workspaceImportMeta">${o}</p>
          <div class="workspace-import-backups" id="workspaceImportBackups" ?hidden=${n.length===0}>
            ${n.map(e=>{let n=e.created_at?ro(e.created_at):``,r=e.archive_bytes?j(e.archive_bytes):``;return y`
                <div class="workspace-backup">
                  <div class="workspace-backup-main">
                    <strong>${e.target||e.name||e.path}</strong>
                    <span>${[n,r].filter(Boolean).join(` · `)}</span>
                  </div>
                  <button
                    class="btn btn-secondary btn-small"
                    type="button"
                    ?disabled=${t||!e.restorable}
                    @click=${()=>this._restoreWorkspaceBackup(String(e.path))}
                  >Restore</button>
                  <button
                    class="btn btn-secondary btn-small"
                    type="button"
                    ?disabled=${t}
                    @click=${()=>this._deleteWorkspaceBackup(String(e.path))}
                  >Delete</button>
                </div>
              `})}
          </div>
        </div>

        ${this._renderSwitch(`stop_on_failure`,`Stop on failure`,`Don't continue the queue after a failed handoff.`,{compact:!0})}

        ${this._renderSwitch(`plan_then_code`,`Plan first, then code`,`Run a read-only planning session, save the result as a new handoff, then execute that handoff. Each engine can use a separate, faster plan model.`)}
        ${this._renderSwitch(`enable_step_models`,`Per-step model overrides`,`Choose a different model for the handoff and for individual sub-steps.`)}
        ${this._renderSwitch(`step_models_all_engines`,`Suggest models from every engine`,`Include OpenCode, Local API, and llama.cpp models in the override suggestions.`,{hidden:!this._checked(`enable_step_models`)})}

        <h3 class="settings-subhead">Local agent loop <em>Local API &amp; llama.cpp</em></h3>
        <div class="field-grid two">
          ${this._renderField(`local_max_steps`,`Max tool steps`,{type:`number`,min:0,max:200,step:1,fieldHint:`1–200 steps per handoff. Set to 0 for unlimited.`})}
          ${this._renderSelect(`tool_approval_mode`,`Tool approval`,[{value:`auto_safe`,label:`Ask before writes & commands`},{value:`always`,label:`Ask before every tool`},{value:`command_review`,label:`Auto (Command Review) — prompt, auto-allow safe`},{value:`never`,label:`Never ask (unsafe)`}])}
        </div>
        ${this._renderSelect(`live_output_detail`,`Live output detail`,[{value:`quiet`,label:`Quiet — final text, writes & commands`},{value:`normal`,label:`Normal — text, tools, steps`},{value:`verbose`,label:`Verbose — also reasoning & token streaming`}],{fieldHint:`How much agent activity appears in the live output.`})}
        <div
          class="safety-note is-warning"
          id="approvalSafetyNote"
          ?hidden=${this._val(`tool_approval_mode`)!==`never`}
        >
          ${X(`alert`)}<span>Tool approval is off. The local model can write files and run commands without asking.</span>
        </div>

        <div class="note">Confinement and resource limits live in <strong>Sandbox &amp; limits</strong>.</div>
      </section>
    `}_renderSandboxSection(){let e=!this.sandbox||this.sandbox.available!==!1,t=!this.sandbox||this.sandbox.prlimit!==!1,n=this._checked(`sandbox_runs`),r=`safety-note `+(e?`is-ok`:`is-warning`),i=e?n?`bubblewrap detected. Agent commands and custom actions are confined to the working directory.`:`bubblewrap detected. Turn this on to confine agent commands and custom actions.`:`bubblewrap was not found. Runs continue without confinement, even when this is on.`,a=[`sandbox_memory_limit_mb`,`sandbox_max_file_size_mb`,`sandbox_cpu_seconds`,`sandbox_max_procs`,`sandbox_max_open_files`,`sandbox_tmpfs_size_mb`].some(e=>Number(this._val(e)||0)>0);return y`
      <section class="card settings-card" id="settings-sandbox">
        <div class="card-head">
          <div>
            <h2>Sandbox &amp; limits</h2>
            <p class="muted">Confinement and resource limits for agent commands and custom actions.</p>
          </div>
        </div>

        ${this._renderSwitch(`sandbox_runs`,`Confine agents to the working directory`,`Uses bubblewrap when installed so commands can only write inside the working directory (and their own config folders).`)}
        <div class=${r} id="sandboxNote">${i}</div>

        <h3 class="settings-subhead">Network, processes &amp; timeouts</h3>
        <div class="field-grid two">
          ${this._renderSelect(`sandbox_unshare_net`,`Network isolation`,[{value:`off`,label:`Off — network allowed`},{value:`plan_only`,label:`Read-only planning passes only`},{value:`all_runs`,label:`Every run — no network`}],{fieldHint:`Give the sandbox its own network namespace so it cannot reach the network.`})}
          ${this._renderField(`per_file_timeout`,`Per-file timeout`,{optional:`seconds`,type:`number`,min:0,step:30,fieldHint:`Wall-clock seconds one handoff or custom action may run. 0 = no timeout.`})}
        </div>
        ${this._renderSwitch(`sandbox_unshare_pid`,`Isolate process IDs`,`Give the sandbox its own PID namespace so agent processes only see themselves. Needs bubblewrap and may confuse tools that inspect host processes.`)}

        <h3 class="settings-subhead">Resource limits <em>0 = off</em></h3>
        <div class="field-grid two">
          ${this._renderField(`sandbox_memory_limit_mb`,`Memory limit`,{optional:`MB`,type:`number`,min:0,max:524288,step:64,placeholder:`0`,fieldHint:`Address space per process in MB (RLIMIT_AS). Too low a value can break memory-mapped tools.`})}
          ${this._renderField(`sandbox_max_file_size_mb`,`Max file size`,{optional:`MB`,type:`number`,min:0,max:102400,step:16,placeholder:`0`,fieldHint:`Largest single file an agent may write (RLIMIT_FSIZE).`})}
          ${this._renderField(`sandbox_cpu_seconds`,`CPU time limit`,{optional:`seconds`,type:`number`,min:0,max:86400,step:30,placeholder:`0`,fieldHint:`CPU-seconds one process may consume (RLIMIT_CPU), not wall-clock time.`})}
          ${this._renderField(`sandbox_max_procs`,`Max processes`,{optional:`processes`,type:`number`,min:0,max:16384,step:1,placeholder:`0`,fieldHint:`Processes/threads one agent may create (RLIMIT_NPROC); stops fork bombs.`})}
          ${this._renderField(`sandbox_max_open_files`,`Max open files`,{optional:`files`,type:`number`,min:0,max:1048576,step:64,placeholder:`0`,fieldHint:`Open file descriptors one agent may hold (RLIMIT_NOFILE); 0 keeps the server default.`})}
          ${this._renderField(`sandbox_tmpfs_size_mb`,`Scratch space size`,{optional:`MB`,type:`number`,min:0,max:32768,step:64,placeholder:`0`,fieldHint:`Private /tmp inside the sandbox; 0 uses the system default. Thrown away when the command ends.`})}
        </div>
        ${!t&&a?y`<div class="safety-note is-warning" id="sandboxLimitsNote">
              ${X(`alert`)}<span>Resource limits are configured but prlimit is missing; runs will be refused until it is installed.</span>
            </div>`:b}
      </section>
    `}_renderDataSection(){let e=this._val(`backup_retention_mode`)||`keep_all`,t=e===`keep_last`,n=e===`keep_days`,r=this.backups?.totals||{},i=this.backups?`${r.runs||0} run${r.runs===1?``:`s`} · ${r.snapshots||0} snapshot${r.snapshots===1?``:`s`} · ${j(r.bytes||0)}`:`Loading snapshots…`,a=this.backups?.runs||[];return y`
      <section class="card settings-card" id="settings-data">
        <div class="card-head">
          <div>
            <h2>Data &amp; backups</h2>
            <p class="muted">Run history, snapshots, and what gets pruned.</p>
          </div>
        </div>

        ${this._renderField(`history_retention_runs`,`Keep history`,{optional:`runs`,type:`number`,min:0,step:1,fieldHint:`0 = keep every run. Older runs are pruned at startup.`})}
        ${this._renderSwitch(`llama_log_window`,`Show llama.cpp log window`,y`Stream <code>llama-server</code> output in a separate window below Live output. Logs are always saved in the background so load errors, OOM, and GPU failures can be inspected later.`)}
        ${this._renderField(`llama_log_max_lines`,`llama.cpp log lines`,{optional:`per run`,type:`number`,min:100,max:1e5,step:100,fieldHint:`Caps how much server output is stored for one run. 100–100000 lines.`})}

        <h3 class="settings-subhead">Backups</h3>
        ${this._renderSwitch(`backup_before_run`,`Back up before each handoff`,y`Copy the working directory to <code>data/backups/</code> before every handoff, so you can roll back to the step that broke.`)}
        ${this._renderSwitch(`backup_per_substep`,`Back up before each sub-step`,`Take a fresh snapshot before every task inside a handoff, not just once per handoff.`,{hidden:!this._checked(`backup_before_run`)})}
        ${this._renderSelect(`backup_retention_mode`,`Backup retention policy`,[{value:`keep_all`,label:`Never prune`},{value:`keep_last`,label:`Keep last N runs`},{value:`keep_days`,label:`Keep snapshots for N days`}])}
        <div class="field-grid two">
          ${this._renderField(`max_backups`,`Keep last`,{optional:`runs`,type:`number`,min:1,step:1,hidden:!t,disabled:!t})}
          ${this._renderField(`backup_retention_days`,`Keep for`,{optional:`days`,type:`number`,min:1,step:1,hidden:!n,disabled:!n})}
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
            ?disabled=${this._busy(`backupPrune`)}
            @click=${this._pruneBackups}
          >${X(`refresh`)}${this._busy(`backupPrune`)?`Pruning…`:`Prune backups now`}</button>
        </div>

        <div class="data-browser">
          <button
            class="data-browser-toggle"
            id="backupsCollapseBtn"
            type="button"
            aria-expanded=${this.backupsOpen?`true`:`false`}
            aria-controls="backupsBody"
            @click=${this._toggleBackupsOpen}
          >
            <span class="data-browser-title">Browse snapshots</span>
            <span class="muted" id="backupsSummary">${i}</span>
            <span class="data-browser-chevron">${X(`chevronDown`)}</span>
          </button>
          <div class="data-browser-body" id="backupsBody" ?hidden=${!this.backupsOpen}>
            <div class="inline-actions">
              <button
                class="btn btn-small btn-secondary"
                id="backupsRefreshBtn"
                type="button"
                ?disabled=${this._busy(`backupsRefresh`)}
                @click=${this._refreshBackupList}
              >${X(`refresh`)}Refresh</button>
            </div>
            <div class="backups-error" id="backupsError" ?hidden=${!this.backupsError}>
              ${this.backupsError?`Could not load backups: `+this.backupsError:``}
            </div>
            <div class="backups-list" id="backupsList">
              ${a.map(e=>{let t=e.snapshots||[],n=!!this.collapsedBackupRuns[e.name],r=t.filter(t=>this.backupChecks[`${e.name}|${t.name}`]).map(e=>e.name),i=r.length,a=e.loose?`Loose snapshots`:e.name;return y`
                  <article class="backup-run ${i?`has-selection`:``}" data-backup-run=${e.name}>
                    <div class="backup-run-head">
                      <button
                        class="backup-run-toggle ${n?`is-collapsed`:``}"
                        type="button"
                        data-backup-toggle
                        aria-expanded=${n?`false`:`true`}
                        @click=${()=>this._toggleBackupRun(e.name)}
                      >${X(`chevronDown`)}<span class="backup-run-name">${a}</span></button>
                      <div class="backup-run-meta">
                        <span>${io(e.created_at)}</span>
                        <span>${t.length} snapshot${t.length===1?``:`s`}</span>
                        <span>${j(e.bytes||0)}</span>
                      </div>
                      <div class="backup-run-actions">
                        <button class="link-btn" type="button" data-copy-path=${e.path} @click=${()=>this._copyPath(String(e.path))}>Copy path</button>
                        ${e.loose?b:y`<button
                              class="btn btn-small btn-danger"
                              type="button"
                              data-backup-delete-run
                              data-run=${e.name}
                              @click=${()=>this._confirmDeleteBackupRun(e.name)}
                            >Delete run</button>`}
                      </div>
                    </div>
                    <div class="backup-snapshots" ?hidden=${n}>
                      ${t.map(t=>{let n=`${e.name}|${t.name}`;return y`
                          <div class="backup-snapshot-row">
                            <label class="backup-check-wrap">
                              <input
                                type="checkbox"
                                data-backup-check
                                data-run=${e.name}
                                data-snapshot=${t.name}
                                .checked=${!!this.backupChecks[n]}
                                aria-label=${`Select `+t.name}
                                @change=${e=>this._setBackupCheck(n,e.target.checked)}
                              >
                            </label>
                            <div class="backup-snapshot-main">
                              <span class="backup-snapshot-name">${t.name}</span>
                              <span class="backup-snapshot-meta">${io(t.modified_at)} · ${t.files||0} file${t.files===1?``:`s`} · ${j(t.bytes||0)}</span>
                            </div>
                            <span class="backup-badge ${t.format===`zip`?`is-current`:``}">${this._backupFormatLabel(t)}</span>
                            <div class="backup-snapshot-actions">
                              <button class="link-btn" type="button" data-copy-path=${t.path} @click=${()=>this._copyPath(String(t.path))}>Copy path</button>
                              <button
                                class="link-btn"
                                type="button"
                                data-backup-restore
                                data-run=${e.name}
                                data-snapshot=${t.name}
                                @click=${()=>this._openBackupRestoreModal(e.name,t.name)}
                              >Restore…</button>
                            </div>
                          </div>
                        `})}
                      <div class="backup-run-foot">
                        <button
                          class="btn btn-small btn-danger"
                          type="button"
                          data-backup-delete-selected
                          data-run=${e.name}
                          ?disabled=${i===0}
                          @click=${()=>this._confirmDeleteBackupSnapshots(e.name,r)}
                        >${i?`Delete selected (${i})`:`Delete selected`}</button>
                      </div>
                    </div>
                  </article>
                `})}
            </div>
            <div class="empty backup-empty" id="backupsEmpty" ?hidden=${!this.backups||a.length!==0}>
              <span class="empty-icon">${X(`folder`)}</span>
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
    `}_renderPerformanceSection(){return y`
      <section class="card settings-card" id="settings-performance">
        <div class="card-head">
          <div>
            <h2>Performance</h2>
            <p class="muted">Opt-in telemetry for the app, the local AI, and the host.</p>
          </div>
        </div>
        ${this._renderSwitch(`perf_enabled`,`Track performance`,`Samples CPU, memory, GPU, temperatures, and disk I/O in the background and shows a Performance tab. Off by default; no database is created until you enable it.`)}
        <div class="field-grid two">
          ${this._renderField(`perf_sample_seconds`,`Sample every`,{optional:`seconds`,type:`number`,min:1,max:3600,step:1,fieldHint:`1–3600 seconds. 5 seconds is a good balance.`})}
          ${this._renderField(`perf_history_days`,`Keep`,{optional:`days of history`,type:`number`,min:1,max:3650,step:1,fieldHint:`Older samples are pruned automatically.`})}
        </div>
        ${this._renderField(`perf_max_mb`,`Storage cap`,{optional:`MB`,type:`number`,min:0,max:1e5,step:1,fieldHint:`0 = no size cap. The oldest samples are dropped first.`})}
        <h3 class="settings-subhead">What to sample</h3>
        <div class="perf-track-grid">
          ${this._renderSwitch(`perf_track_ai`,`AI processes`,`RSS and CPU for llama.cpp and agent subprocesses.`,{track:!0})}
          ${this._renderSwitch(`perf_track_gpu`,`GPU`,y`Utilisation, VRAM, and temperature via <code>nvidia-smi</code> or sysfs.`,{track:!0})}
          ${this._renderSwitch(`perf_track_power`,`Power`,`GPU watts plus RAPL package energy when readable.`,{track:!0})}
          ${this._renderSwitch(`perf_track_temps`,`Temperatures`,y`CPU, GPU, and NVMe sensors from <code>/sys/class/hwmon</code>.`,{track:!0})}
          ${this._renderSwitch(`perf_track_disk_io`,`Disk I/O`,y`Physical device throughput from <code>/proc/diskstats</code>.`,{track:!0})}
        </div>
        <div class="note">
          <strong>Running in Docker?</strong>
          Temperatures and package power need <code>/sys/class/hwmon</code> and
          <code>/sys/class/powercap</code> mounted read-only into the container.
          Everything else degrades to “unavailable” when a probe is missing.
        </div>
      </section>
    `}_renderPluginField(e,t,n){let r=t.key,i=this.pluginDrafts[e]||{},a=n.config||{},o=i[r],s=t.description?y`<button
          type="button"
          class="info-dot"
          data-hint=${t.description}
          title=${t.description}
          aria-label=${`About `+(t.label||r)}
        >i</button>`:b,c=y`<span>${t.label||r}${t.optional?y` <em>optional</em>`:b}${s}</span>`;if(t.type===`switch`)return y`
        <div class="switch-row compact">
          <div>
            <strong>${t.label||r}${s}</strong>
          </div>
          <label class="switch">
            <input
              type="checkbox"
              data-plugin-field=${r}
              .checked=${!!o}
              aria-label=${t.label||r}
              @change=${t=>this._setPluginDraft(e,r,t.target.checked)}
            >
            <span></span>
          </label>
        </div>
      `;if(t.type===`secret_textarea`)return y`
        <label class="field">
          ${c}
          <textarea
            data-plugin-field=${r}
            rows="3"
            placeholder=${a[r+`__set`]?`Saved secret — leave blank to keep`:`Optional secret`}
            spellcheck="false"
            .value=${String(o??``)}
            @input=${t=>this._setPluginDraft(e,r,t.target.value)}
          ></textarea>
        </label>
      `;if(t.type===`textarea`)return y`
        <label class="field">
          ${c}
          <textarea
            data-plugin-field=${r}
            rows="3"
            spellcheck="false"
            .value=${String(o??``)}
            @input=${t=>this._setPluginDraft(e,r,t.target.value)}
          ></textarea>
        </label>
      `;if(t.type===`select`)return y`
        <label class="field">
          ${c}
          <select
            data-plugin-field=${r}
            @change=${t=>this._setPluginDraft(e,r,t.target.value)}
          >
            ${(t.options||[]).map(e=>y`<option
                  value=${e.value}
                  .selected=${String(e.value)===String(o??``)}
                >${e.label}</option>`)}
          </select>
        </label>
      `;let l=t.type===`secret`?`password`:t.type===`number`?`number`:`text`,u=t.type===`secret`?a[r+`__set`]?`Saved secret — leave blank to keep`:`Optional secret`:``;return y`
      <label class="field">
        ${c}
        <input
          type=${l}
          data-plugin-field=${r}
          .value=${t.type===`secret`?``:String(o??``)}
          placeholder=${u}
          spellcheck="false"
          @input=${t=>this._setPluginDraft(e,r,t.target.value)}
        >
      </label>
    `}_renderPluginConfigInner(e){let t=e.id,n=this._busy(`plugin:${t}:test`),r=this._busy(`plugin:${t}:save`),i=this.pluginProbeLines[t];return y`
      <div class="plugin-config-form">
        ${(e.config_schema||[]).map(n=>this._renderPluginField(t,n,e))}
      </div>
      <div class="inline-actions">
        ${(e.config_actions||[]).map(e=>{let n=this._busy(`plugin:${t}:action:${e.id}`);return y`
            <button
              class="btn btn-secondary btn-small"
              type="button"
              data-plugin-action=${e.id}
              ?disabled=${n}
              @click=${()=>this._runPluginAction(t,e.id)}
            >${n?`Sending…`:e.label||e.id}</button>
          `})}
        <button
          class="btn btn-secondary btn-small"
          type="button"
          data-plugin-test
          ?disabled=${n||r}
          @click=${()=>this._testPlugin(t)}
        >${n?`Testing…`:`Test connection`}</button>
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
          ?disabled=${r}
          @click=${()=>this._savePluginConfig(t)}
        >${r?`Saving…`:`Save plugin settings`}</button>
      </div>
      <p
        class="hint plugin-probe ${i&&!i.ok?`is-error`:``}"
        ?hidden=${!i}
        data-plugin-probe
      >${i?i.text:``}</p>
    `}_renderPluginRow(e){let t=e.kind===`service`,n=e.kind===`model_source`,r=e.kind===`tool_source`,i=e.kind===`workflow`?`Workflow`:e.kind===`importer`?`Importer`:t?`Service`:n?`Model source`:r?`MCP`:`Provider`,a=e.kind===`workflow`?`refresh`:e.kind===`importer`?`file`:t?`monitor`:n?`download`:r?`terminal`:`server`,o=[e.builtin?`Built-in`:e.bundled?`Bundled`:`Installed`,i,`v`+(e.version||`?`)];e.healthy?e.enabled||o.push(`Disabled`):o.push(`Error`);let s=!e.builtin&&!!e.config_schema&&e.config_schema.length>0&&e.id!==`opencode`,c=e.kind===`tool_source`,l=s&&(e.enabled||c),u=l&&!!this.openPluginPanels[e.id],d=b;t&&e.enabled&&e.id===`command-review`?d=this._commandReviewStatusLine(e.status):t&&e.enabled?d=this._serviceStatusLine(e.status):r&&(d=this._toolSourceStatusLine(e.status));let f=r?this._probeStatusLine(e.last_probe):b;return y`
      <div
        class="plugin-row ${e.healthy?``:`is-error`} ${e.enabled?``:`is-disabled`}"
        data-plugin-row=${e.id}
      >
        <div class="plugin-head">
          <span class="plugin-icon" aria-hidden="true">${X(a)}</span>
          <div class="plugin-main">
            <div class="plugin-name-row">
              <strong>${e.name}</strong>
              ${o.map(e=>y`<span
                    class="plugin-badge ${e===`Error`?`is-error`:e===`Disabled`?`is-muted`:``}"
                  >${e}</span>`)}
            </div>
            <p>${e.description||``}</p>
            ${!e.healthy&&e.error?y`<p class="plugin-error">${X(`alert`)}<span>${e.error}</span></p>`:b}
            ${d}
            ${f}
            ${e.id===`opencode`?y`<button class="link-btn" type="button" data-plugin-settings="1" @click=${this._opencodePluginSettings}>Configure in Settings</button>`:b}
          </div>
          <div class="plugin-actions">
            ${n?y`<button
                  class="btn btn-small btn-secondary"
                  type="button"
                  data-model-browse=${e.id}
                  ?disabled=${!e.enabled}
                  @click=${this._browseModels}
                >Browse</button>`:b}
            ${s&&l?y`<button
                  class="btn btn-small btn-secondary"
                  type="button"
                  data-plugin-expand=${e.id}
                  aria-expanded=${u?`true`:`false`}
                  @click=${()=>this._togglePluginPanel(e.id)}
                >${u?`Close`:`Configure`}</button>`:b}
            ${e.builtin?b:y`<label class="switch" title="Enable plugin">
                  <input
                    type="checkbox"
                    data-plugin-toggle=${e.id}
                    .checked=${e.enabled}
                    aria-label=${`Enable `+e.name}
                    @change=${t=>{let n=t.target;this._togglePlugin(e.id,n.checked,n)}}
                  >
                  <span></span>
                </label>`}
          </div>
        </div>
        ${s?y`<div class="plugin-config" data-plugin-config-panel=${e.id} ?hidden=${!u}>
              ${u?this._renderPluginConfigInner(e):b}
            </div>`:b}
      </div>
    `}_renderPluginErrorBanner(e,t=`pluginErrors`){let n=e.filter(e=>!e.healthy);return y`
      <div class="app-error" id=${t} ?hidden=${n.length===0}>
        ${X(`alert`)}
        <span id=${t+`Text`}>
          ${n.map((e,t)=>y`${t>0?` `:``}<button
                class="link-btn"
                type="button"
                data-plugin-goto=${e.id}
                @click=${()=>this._gotoPlugin(e.id)}
              >${e.id}${e.error?`: `+e.error:``}</button>`)}
        </span>
      </div>
    `}_renderPluginsSection(){let e=(this.pluginList||[]).filter(e=>e.kind!==`tool_source`),t=this.pluginsCollapsed?`Expand plugins settings`:`Collapse plugins settings`;return y`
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
          >${X(this.pluginsCollapsed?`chevronDown`:`chevronUp`)}</button>
        </div>

        <div id="pluginsBody" ?hidden=${this.pluginsCollapsed}>
          ${this._renderPluginErrorBanner(e)}

          ${r1.map(t=>{let n=e.filter(e=>e.kind===t.kind);return y`
              <section class="card plugins-card">
                <div class="card-head">
                  <div>
                    <h2>${t.heading}</h2>
                    <p class="muted">${t.description}</p>
                  </div>
                </div>
                <div class="plugin-list" id=${t.root}>
                  ${n.length?n.map(e=>this._renderPluginRow(e)):y`<div class="empty compact"><p>${t.empty}</p></div>`}
                </div>
              </section>
            `})}

          <div class="card-foot">
            <button
              class="btn btn-small btn-secondary"
              id="pluginsFolderBtn"
              type="button"
              @click=${this._copyPluginsFolder}
            >${X(`folder`)}Plugins folder</button>
            <button
              class="btn btn-small btn-secondary"
              id="pluginsReloadBtn"
              type="button"
              ?disabled=${this._busy(`pluginsReload`)}
              @click=${this._reloadPlugins}
            >${X(`refresh`)}Reload plugins</button>
          </div>
          <p class="hint plugins-hint">
            Drop a plugin folder into <code>plugins/</code> with a <code>plugin.json</code> manifest,
            then press Reload. Plugins are trusted local Python code.
          </p>
        </div>
      </section>
    `}_renderMcpsSection(){let e=(this.pluginList||[]).filter(e=>e.kind===`tool_source`);return y`
      <section class="card settings-card" id="settings-mcps">
        <div class="card-head">
          <div>
            <h2>MCPs</h2>
            <p class="muted">
              MCP servers that add tools to the local agent loop (llama.cpp and Local API engines).
            </p>
          </div>
        </div>

        ${this._renderPluginErrorBanner(e,`mcpErrors`)}
        <div class="plugin-list" id="pluginToolSources">
          ${e.length?e.map(e=>this._renderPluginRow(e)):y`<div class="empty compact"><p>No MCP servers installed.</p></div>`}
        </div>

        <div class="card-foot">
          <button
            class="btn btn-small btn-secondary"
            id="mcpsFolderBtn"
            type="button"
            @click=${this._copyPluginsFolder}
          >${X(`folder`)}Plugins folder</button>
          <button
            class="btn btn-small btn-secondary"
            id="mcpsReloadBtn"
            type="button"
            ?disabled=${this._busy(`pluginsReload`)}
            @click=${this._reloadPlugins}
          >${X(`refresh`)}Reload plugins</button>
        </div>
        <p class="hint plugins-hint">
          Drop an MCP plugin folder into <code>plugins/</code> with a <code>plugin.json</code>
          manifest, then press Reload. Plugins are trusted local Python code.
        </p>
      </section>
    `}async _loadDiagnostics(){if(!this.diagnosticsLoading){this.diagnosticsLoading=!0,this.diagnosticsError=``;try{this.diagnostics=await A.getDiagnosticsSummary()}catch(e){this.diagnosticsError=e?.message||`Could not load diagnostics.`}finally{this.diagnosticsLoading=!1}}}_resetDiagnostics(){this._openConfirm({title:`Reset local diagnostics?`,text:`Delete all locally stored diagnostic events. This cannot be undone and does not affect runs or settings.`,confirm:`Reset diagnostics`,danger:!0,onConfirm:async()=>{let e=await A.resetDiagnostics();this.diagnostics=e,Z(`Local diagnostics reset.`,`success`)}})}async _exportDiagnostics(){try{let e=await A.exportDiagnostics(),t=new Blob([JSON.stringify(e,null,2)],{type:`application/json`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=`handoff-diagnostics.json`,document.body.appendChild(r),r.click(),r.remove(),window.setTimeout(()=>URL.revokeObjectURL(n),1e3),Z(`Diagnostics exported.`,`success`)}catch(e){Z(e?.message||`Could not export diagnostics.`,`error`)}}_renderDiagnosticsSection(){let e=this.diagnostics,t=e?.enabled===!0&&this._checked(`diagnostics_enabled`),n=e?.totals||{},r=e?.js||{},i=e?.api||{},a=e?.tabs||{},o=e?.sessions||{},s=e?.actions||{},c=e?.timings||{},l=e?.performance,u=e?.privacy||`Stored only on this machine in data/diagnostics.db. No prompts, file contents, request bodies, query strings, or model data are recorded.`,d=i.errors_by_status||{},f=Array.from(new Set([`401`,`404`,`409`,`500`,...Object.keys(d).sort()])),p=Array.isArray(r.recent)?r.recent:[],m=Array.isArray(i.recent_errors)?i.recent_errors:[],h=Array.isArray(s.recent_failures)?s.recent_failures:[],g=Array.isArray(s.by_name)?s.by_name:[],_=a.views||{},ee=a.durations||{},te=Array.from(new Set([...Object.keys(_),...Object.keys(ee)])),ne=c.page_load?.latest||null,re=l?.enabled===!0,v=l?.averages||{},ie=l?.totals?.today||{};return y`
      <section class="card settings-card" id="settings-diagnostics">
        <div class="card-head">
          <div>
            <h2>Diagnostics</h2>
            <p class="muted">Local, opt-in product diagnostics. Nothing is sent off this machine.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-small btn-secondary" type="button" ?disabled=${this.diagnosticsLoading} @click=${()=>this._loadDiagnostics()}>
              ${X(`refresh`)}Refresh
            </button>
            <button class="btn btn-small btn-secondary" type="button" ?disabled=${!t} @click=${()=>this._exportDiagnostics()}>
              ${X(`download`)}Export JSON
            </button>
            <button class="btn btn-small btn-danger" type="button" ?disabled=${!t} @click=${()=>this._resetDiagnostics()}>
              Reset
            </button>
          </div>
        </div>
        ${this._renderSwitch(`diagnostics_enabled`,`Save local diagnostics`,`Opt-in, local-only collection of JavaScript errors, API error counts, tab/session usage, action failures, and timing summaries. Off by default; no database is created until enabled.`)}
        <div class="diag-note">
          <strong>Privacy:</strong> ${u}
          Diagnostics never include prompts, handoff contents, file contents, request bodies, query strings, cookies, or model payloads. Turning this off stops collection and clears unsent client diagnostics.
        </div>
        ${this.diagnosticsLoading&&!e?y`<p class="hint">Loading diagnostics…</p>`:this.diagnosticsError?y`<div class="app-error"><span>${this.diagnosticsError}</span><button class="btn btn-small" type="button" @click=${()=>this._loadDiagnostics()}>Retry</button></div>`:t?e?y`
                    <div class="diag-grid">
                      <div class="system-row">
                        <span>JS errors</span>
                        <strong>${Number(r.total||0)} total</strong>
                      </div>
                      <div class="system-row">
                        <span>API errors</span>
                        <strong>${Number(i.error_total||0)} total</strong>
                      </div>
                      <div class="system-row">
                        <span>Action failures</span>
                        <strong>${Number(s.failure||0)} / ${Number(s.total||0)}</strong>
                      </div>
                      <div class="system-row">
                        <span>Sessions</span>
                        <strong>${Number(o.starts||0)} · ${Q(o.avg_ms)} avg</strong>
                      </div>
                    </div>
                    <div class="diag-grid">
                      <div class="diag-block">
                        <h3>JS errors <em>${Number(r.errors||0)} errors · ${Number(r.rejections||0)} rejections</em></h3>
                        <div class="diag-list">
                          ${p.length?p.map(e=>y`
                                <div class="diag-item">
                                  <strong>${e.name||e.kind}</strong>
                                  <span>${e.message||`(no message)`}</span>
                                  <span>${t1(e.ts)} · ${e.kind}</span>
                                </div>
                              `):y`<span class="hint">No JavaScript errors recorded.</span>`}
                        </div>
                      </div>
                      <div class="diag-block">
                        <h3>API errors <em>${Number(i.error_total||0)} total</em></h3>
                        <div class="diag-statuses">
                          ${f.map(e=>y`
                            <span class="diag-status ${Number(d[e]||0)?`is-bad`:``}">
                              ${e}: ${Number(d[e]||0)}
                            </span>
                          `)}
                        </div>
                        <div class="diag-list">
                          ${m.length?m.map(e=>y`
                                <div class="diag-item">
                                  <strong>${e.method} ${e.route} → ${e.status}</strong>
                                  <span>${t1(e.ts)}${e.duration_ms==null?``:` · ${Q(e.duration_ms)}`}</span>
                                </div>
                              `):y`<span class="hint">No API errors recorded.</span>`}
                        </div>
                      </div>
                      <div class="diag-block">
                        <h3>Tab &amp; session usage <em>${Number(o.starts||0)} sessions</em></h3>
                        <div class="diag-row"><span>Completed session time</span><strong>${Q(o.total_ms)}</strong></div>
                        <div class="diag-row"><span>Average session</span><strong>${Q(o.avg_ms)}</strong></div>
                        <div class="diag-list">
                          ${te.length?te.map(e=>y`
                                <div class="diag-row">
                                  <span>${e}</span>
                                  <strong>${Number(_[e]||0)} views · ${Q(ee[e]?.total_ms)}</strong>
                                </div>
                              `):y`<span class="hint">No tab usage recorded yet.</span>`}
                        </div>
                      </div>
                      <div class="diag-block">
                        <h3>Action failures <em>${Number(s.success||0)} ok · ${Number(s.failure||0)} failed</em></h3>
                        <div class="diag-list">
                          ${g.length?g.map(e=>y`
                                <div class="diag-row">
                                  <span>${e.name}</span>
                                  <strong>${Number(e.failure||0)} failed / ${Number(e.total||0)} · ${Q(e.avg_ms)} avg</strong>
                                </div>
                              `):y`<span class="hint">No actions recorded yet.</span>`}
                        </div>
                        ${h.length?y`
                              <div class="diag-list">
                                ${h.slice(0,6).map(e=>y`
                                  <div class="diag-item">
                                    <strong>${e.name}: ${e.message||`failed`}</strong>
                                    <span>${t1(e.ts)}${e.duration_ms==null?``:` · ${Q(e.duration_ms)}`}</span>
                                  </div>
                                `)}
                              </div>
                            `:b}
                      </div>
                    </div>
                    <div class="diag-block">
                      <h3>Performance summary timings</h3>
                      <div class="diag-grid" style="margin:0">
                        <div class="diag-row"><span>API requests</span><strong>${Q(c.api?.avg_ms)} avg · ${Q(c.api?.max_ms)} max (${Number(c.api?.count||0)})</strong></div>
                        <div class="diag-row"><span>Client actions</span><strong>${Q(c.actions?.avg_ms)} avg · ${Q(c.actions?.max_ms)} max (${Number(c.actions?.count||0)})</strong></div>
                        <div class="diag-row"><span>Tab dwell</span><strong>${Q(c.tabs?.avg_ms)} avg · ${Q(c.tabs?.max_ms)} max (${Number(c.tabs?.count||0)})</strong></div>
                        <div class="diag-row"><span>Page load</span><strong>${ne?`${Q(ne.duration_ms)} load · ${Q(ne.ttfb_ms)} TTFB · ${Q(ne.dom_ms)} DOM`:`—`}</strong></div>
                      </div>
                      ${re?y`
                            <div class="diag-note">
                              Performance sampler: ${l?.running?`running`:`not running`} ·
                              ${Number(l?.status?.samples||0)} samples ·
                              today ${Number(ie.runs||0)} run${Number(ie.runs||0)===1?``:`s`} ·
                              avg CPU ${v.cpu_pct==null?`—`:Number(v.cpu_pct).toFixed(1)+`%`} ·
                              avg app RAM ${v.rss_bytes==null?`—`:j(v.rss_bytes)} ·
                              avg GPU ${v.gpu_util==null?`—`:Number(v.gpu_util).toFixed(0)+`%`} ·
                              avg KV ${v.kv_cache_pct==null?`—`:Number(v.kv_cache_pct).toFixed(1)+`%`}
                            </div>
                          `:y`<p class="hint">Performance tracking is off. Enable it in Settings → Performance to include sampler timings here.</p>`}
                    </div>
                    <p class="hint">
                      Stored events: ${Number(n.events||0)} · database ${j(Number(n.db_bytes||0))}${n.last_event_at?` · last event ${t1(n.last_event_at)}`:``}
                    </p>
                  `:b:y`<p class="hint">Local diagnostics are off. Enable them above and save settings to start collecting.</p>`}
      </section>
    `}_renderSystemSection(){let e=this.system,t=`—`;if(e?.backups){let n=e.backups.runs||0,r=(e.backups.archives||0)+(e.backups.legacy||0);t=`${n} run${n===1?``:`s`} · ${r} snapshot${r===1?``:`s`} · ${j(e.backups.bytes||0)}`}let n=e?.paths?.data||``,r=e?.paths?.backups||``;return y`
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
            ?disabled=${this._busy(`systemRefresh`)}
            @click=${this._refreshSystem}
          >${X(`refresh`)}Refresh</button>
        </div>
        <div class="system-grid">
          <div class="system-row">
            <span>Version</span>
            <strong id="systemVersion">${e?.version||`—`}</strong>
          </div>
          <div class="system-row">
            <span>Backups</span>
            <strong id="systemBackups">${t}</strong>
          </div>
        </div>
        <label class="field">
          <span>Data folder</span>
          <div class="path-field">
            <input id="systemDataPath" readonly spellcheck="false" .value=${n}>
            <button
              class="icon-btn"
              type="button"
              aria-label="Copy data folder path"
              @click=${()=>this._copyField(n)}
            >${X(`copy`)}</button>
          </div>
        </label>
        <label class="field">
          <span>Backups folder</span>
          <div class="path-field">
            <input id="systemBackupsPath" readonly spellcheck="false" .value=${r}>
            <button
              class="icon-btn"
              type="button"
              aria-label="Copy backups folder path"
              @click=${()=>this._copyField(r)}
            >${X(`copy`)}</button>
          </div>
        </label>
      </section>
    `}_renderModal(){let e=this.modal;if(!e)return b;let t=``,n=``,r=b,i=b;return e.kind===`dirty-leave`||e.kind===`dirty-action`?(t=`Unsaved settings`,n=`You have changes that have not been saved.`,r=y`<p class="modal-text">Save them before leaving Settings, discard them, or stay here and keep editing.</p>`,i=y`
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
        >${e.pending?`Saving…`:`Save & continue`}</button>
      `):e.kind===`confirm`?(t=e.title,r=y`<p class="modal-text">${e.text}</p>`,i=y`
        <button class="btn btn-secondary" type="button" data-focus-cancel @click=${this._closeModal}>Cancel</button>
        <button
          class="btn ${e.danger?`btn-danger`:`btn-primary`}"
          type="button"
          ?disabled=${!!e.pending}
          @click=${this._confirmModalAction}
        >${e.pending?`Working…`:e.confirm}</button>
      `):e.kind===`profile-name`?(t=`Save model profile`,r=y`
        <label class="field">
          <span>Profile name</span>
          <input
            type="text"
            data-modal-input
            spellcheck="false"
            placeholder="e.g. work-laptop"
            .value=${e.nameValue}
            @input=${e=>{let t=this.modal;t&&t.kind===`profile-name`&&(this.modal={...t,nameValue:e.target.value})}}
            @keydown=${e=>{e.key===`Enter`&&(e.preventDefault(),this._confirmProfileName())}}
          >
        </label>
        <p class="hint">
          Profiles fill the engine and model fields. They live in <code>data/model-profiles.json</code>,
          which git ignores.
        </p>
      `,i=y`
        <button class="btn btn-secondary" type="button" data-focus-cancel @click=${this._closeModal}>Cancel</button>
        <button
          class="btn btn-primary"
          type="button"
          ?disabled=${!!e.pending}
          @click=${this._confirmProfileName}
        >${e.pending?`Saving…`:`Save profile`}</button>
      `):e.kind===`cli-preview`?(t=`Command preview`,n=`The first handoff, with placeholders shell-quoted exactly as the runner does.`,r=y`
        <pre class="code-block" id="commandPreview">${e.command}</pre>
        <p class="hint">
          This preview does not execute anything. The real command substitutes the full handoff
          contents for <code>{content}</code>.
        </p>
      `,i=y`<button class="btn btn-secondary" type="button" @click=${this._closeModal}>Close</button>`):e.kind===`llama-preview`?(t=`Command preview`,n=`The llama-server command from the current Local llama.cpp settings.`,r=y`
        <pre class="code-block" id="commandPreview">${e.command}</pre>
        ${e.missingBinary||e.missingModel?y`
              <p class="hint">
                ${e.missingBinary&&e.missingModel?`The llama-server binary and model paths are placeholders until you set them.`:e.missingBinary?`The llama-server binary path is a placeholder until you set it.`:`The model path is a placeholder until you set it.`}
              </p>
            `:b}
        ${e.skipped.length?y`<p class="hint">
              This llama-server build does not support ${e.skipped.join(`, `)}; those flags are
              omitted.
            </p>`:b}
        <p class="hint">
          This preview does not launch anything. Host, port, alias, and server-owned flags are
          included exactly as the app passes them.
        </p>
      `,i=y`<button class="btn btn-secondary" type="button" @click=${this._closeModal}>Close</button>`):e.kind===`backup-restore`&&(t=`Restore snapshot?`,n=e.snapshotName,r=y`
        <p class="modal-text">Restore this snapshot into your saved working directory?</p>
        <label class="field">
          <span>Target working directory</span>
          <input class="mono" .value=${e.workdir} readonly>
        </label>
        <div class="safety-note is-warning">
          ${X(`alert`)}<span>Files in the snapshot are overwritten. Files created after the snapshot and absent from it are left alone.</span>
        </div>
        <p class="hint">A pre-restore backup is created in <code>data/backups/</code> before anything is written.</p>
        <label class="backup-confirm">
          <input
            type="checkbox"
            id="restoreConfirm"
            .checked=${e.confirmChecked}
            @change=${e=>{let t=this.modal;t&&t.kind===`backup-restore`&&(this.modal={...t,confirmChecked:e.target.checked})}}
          >
          <span>I understand that this overwrites files in the working directory.</span>
        </label>
      `,i=y`
        <button class="btn btn-secondary" type="button" data-focus-cancel @click=${this._closeModal}>Cancel</button>
        <button
          class="btn btn-danger"
          type="button"
          ?disabled=${!e.confirmChecked||!!e.pending}
          @click=${this._confirmRestoreBackup}
        >${e.pending?`Restoring…`:`Restore snapshot`}</button>
      `),y`
      <div
        class="modal-backdrop is-active"
        @mousedown=${e=>{e.target===e.currentTarget&&this._closeModal()}}
      >
        <div
          class="modal is-active"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modalTitle"
          aria-describedby=${c_(n?`modalSub`:void 0)}
          tabindex="-1"
        >
          <div class="modal-head">
            <div>
              <h2 id="modalTitle">${t}</h2>
              ${n?y`<p class="modal-sub" id="modalSub">${n}</p>`:b}
            </div>
            <button class="modal-close" type="button" aria-label="Close dialog" @click=${this._closeModal}>
              ${X(`x`)}
            </button>
          </div>
          <div class="modal-body" id="modalBody">${r}</div>
          <div class="modal-foot">${i}</div>
        </div>
      </div>
    `}render(){let e=this._isDirty(),t=this._engineOptions(),n=this._resolveEngine(t);return y`
      <div class="page-head">
        <div>
          <p class="eyebrow">Settings</p>
          <h1>Configuration</h1>
          <p class="page-sub">Choose how handoffs run, where files live, and what is backed up.</p>
        </div>
        <label class="field" style="min-width:220px">
          <span>Runner configuration</span>
          <select @change=${this._onRunnerChange}>
            ${this.runnerOptions.map(e=>y`<option value=${e.id} ?selected=${e.id===this.runnerId}>
                ${e.name}${e.is_default?` (global default)`:``}
              </option>`)}
          </select>
        </label>
      </div>

      <nav class="settings-nav" aria-label="Settings categories" role="tablist">
        ${[{id:`settings-engine`,label:`Engine`},{id:`settings-workspace`,label:`Workspace`},{id:`settings-sandbox`,label:`Sandbox & limits`},{id:`settings-data`,label:`Data & backups`},{id:`settings-performance`,label:`Performance`},{id:`settings-diagnostics`,label:`Diagnostics`},{id:`settings-plugins`,label:`Plugins`},{id:`settings-mcps`,label:`MCPs`},{id:`settings-system`,label:`System`}].map(e=>y`
            <button
              type="button"
              role="tab"
              aria-selected=${this.activeSection===e.id?`true`:`false`}
              class=${this.activeSection===e.id?`is-active`:``}
              data-settings-jump=${e.id}
              @click=${()=>this._jumpTo(e.id)}
            >${e.label}</button>
          `)}
      </nav>

      ${this.loaded?this.loadError?y`
            <div class="app-error">
              ${X(`alert`)}
              <span>${this.loadError}</span>
              <button class="btn btn-small btn-secondary" type="button" @click=${()=>this._loadAll()}>Retry</button>
            </div>
          `:y`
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
              ${this.runnerIsDefault?b:y`
                    <div class="app-error" style="background:var(--surface-2);border:1px solid var(--border);color:var(--text);padding:10px 12px;border-radius:8px;">
                      <span>
                        Editing saved runner “${this.runnerOptions.find(e=>e.id===this.runnerId)?.name||this.runnerId}”.
                        Execution settings (engine, models, timeouts, approvals, llama.cpp, working folder) are stored on this runner.
                        Workspace import, backups, plugins, MCPs, performance, and system paths stay global.
                      </span>
                    </div>
                  `}
              ${this.activeSection===`settings-engine`?this._renderEngineSection(t,n):b}
              ${this.activeSection===`settings-workspace`?this._renderWorkspaceSection():b}
              ${this.activeSection===`settings-sandbox`?this._renderSandboxSection():b}
              ${this.activeSection===`settings-data`?this._renderDataSection():b}
              ${this.activeSection===`settings-performance`?this._renderPerformanceSection():b}
              ${this.activeSection===`settings-diagnostics`?this._renderDiagnosticsSection():b}
              ${this.activeSection===`settings-plugins`?this._renderPluginsSection():b}
              ${this.activeSection===`settings-mcps`?this._renderMcpsSection():b}
              ${this.activeSection===`settings-system`?this._renderSystemSection():b}
            </form>
          `:y`<div class="card"><p class="muted">Loading settings…</p></div>`}
      ${this._renderModal()}
    `}},l_.styles=e`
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
      .card-head { flex-wrap: wrap; gap: 10px; }
      .card-head > * { min-width: 0; }
      .card-foot { flex-wrap: wrap; }
      .field-row { flex-wrap: wrap; }
      .field-row .field { min-width: 0; }
      .model-profile-row .field { flex: 1 1 100%; }
      .model-profile-row .field-button { flex: 1 1 auto; }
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
        width: auto;
        transform: none;
        max-width: none;
      }
    }
  `,l_);U([w()],$.prototype,`schema`,void 0),U([w()],$.prototype,`loaded`,void 0),U([w()],$.prototype,`loadError`,void 0),U([w()],$.prototype,`values`,void 0),U([w()],$.prototype,`meta`,void 0),U([w()],$.prototype,`savedValues`,void 0),U([w()],$.prototype,`detected`,void 0),U([w()],$.prototype,`llama`,void 0),U([w()],$.prototype,`sandbox`,void 0),U([w()],$.prototype,`gpu`,void 0),U([w()],$.prototype,`pluginList`,void 0),U([w()],$.prototype,`pluginErrors`,void 0),U([w()],$.prototype,`system`,void 0),U([w()],$.prototype,`modelProfiles`,void 0),U([w()],$.prototype,`selectedProfile`,void 0),U([w()],$.prototype,`opencodeModels`,void 0),U([w()],$.prototype,`opencodeAuth`,void 0),U([w()],$.prototype,`opencodeTotal`,void 0),U([w()],$.prototype,`opencodeError`,void 0),U([w()],$.prototype,`opencodeLoading`,void 0),U([w()],$.prototype,`apiModels`,void 0),U([w()],$.prototype,`ggufModels`,void 0),U([w()],$.prototype,`installOptions`,void 0),U([w()],$.prototype,`installer`,void 0),U([w()],$.prototype,`llamaVariant`,void 0),U([w()],$.prototype,`llamaInstallOptionsError`,void 0),U([w()],$.prototype,`workspaceImport`,void 0),U([w()],$.prototype,`workspaceRepoUrl`,void 0),U([w()],$.prototype,`workspaceRepoBranch`,void 0),U([w()],$.prototype,`backups`,void 0),U([w()],$.prototype,`backupsError`,void 0),U([w()],$.prototype,`backupsOpen`,void 0),U([w()],$.prototype,`collapsedBackupRuns`,void 0),U([w()],$.prototype,`backupChecks`,void 0),U([w()],$.prototype,`engineCollapsed`,void 0),U([w()],$.prototype,`pluginsCollapsed`,void 0),U([w()],$.prototype,`openPluginPanels`,void 0),U([w()],$.prototype,`pluginDrafts`,void 0),U([w()],$.prototype,`pluginProbeLines`,void 0),U([w()],$.prototype,`pending`,void 0),U([w()],$.prototype,`modal`,void 0),U([w()],$.prototype,`activeSection`,void 0),U([C({type:String})],$.prototype,`initialSection`,void 0),U([w()],$.prototype,`runnerId`,void 0),U([w()],$.prototype,`runnerOptions`,void 0),U([w()],$.prototype,`runnerIsDefault`,void 0),U([w()],$.prototype,`diagnostics`,void 0),U([w()],$.prototype,`diagnosticsLoading`,void 0),U([w()],$.prototype,`diagnosticsError`,void 0),$=U([S(`settings-panel`)],$);var i1=class extends x{render(){return y`<div>SettingsSection – TODO</div>`}},a1=(i1.styles=e`
    :host { display:block; }
  `,i1);a1=U([S(`settings-section`)],a1);var o1=class extends x{render(){return y``}},s1=(o1.styles=e`
    :host { display:block; }
  `,o1);s1=U([S(`modal-dialog`)],s1);var c1=class extends x{constructor(...e){super(...e),this.messages=[],this.nextId=1,this._onSessionExpired=()=>{this.messages=[]},this._onToast=e=>{if(document.documentElement.dataset.sessionExpired===`1`)return;let t=e.detail?.message;if(!t)return;let n=[`success`,`error`,`info`].includes(String(e.detail?.type))?String(e.detail.type):`info`,r=this.nextId++,i={id:r,message:String(t),type:n};this.messages=[...this.messages.slice(-3),i],window.setTimeout(()=>{this.messages=this.messages.filter(e=>e.id!==r)},n===`error`?4500:3200)}}connectedCallback(){super.connectedCallback(),window.addEventListener(`toast`,this._onToast),window.addEventListener(`session-expired`,this._onSessionExpired)}disconnectedCallback(){window.removeEventListener(`toast`,this._onToast),window.removeEventListener(`session-expired`,this._onSessionExpired),super.disconnectedCallback()}render(){return y`
      ${this.messages.map(e=>y`
        <div class="toast is-${e.type}" role=${e.type===`error`?`alert`:`status`}>
          <span class="dot" aria-hidden="true"></span>
          <span class="message">${e.message}</span>
        </div>
      `)}
    `}},l1=(c1.styles=e`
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
  `,c1);U([w()],l1.prototype,`messages`,void 0),l1=U([S(`toast-notif`)],l1);try{let e=localStorage.getItem(`theme`),t=window.matchMedia&&window.matchMedia(`(prefers-color-scheme: dark)`).matches,n=e||(t?`dark`:`light`);document.documentElement.setAttribute(`data-theme`,n)}catch{}ii||typeof window>`u`||(ii=!0,window.addEventListener(`error`,e=>{if(!e.error&&!e.message)return;let t=ia(e.error||e.message);E({kind:`js_error`,name:t.name||`Error`,message:aa(t.message||e.message||``)})}),window.addEventListener(`unhandledrejection`,e=>{let t=ia(e.reason);E({kind:`unhandled_rejection`,name:t.name||`UnhandledRejection`,message:aa(t.message||``)})}),window.addEventListener(`pagehide`,()=>(oi&&di&&(ta&&na&&(E({kind:`tab_time`,tab:ta,duration_ms:Math.max(0,Date.now()-na)}),na=0),E({kind:`session`,name:`end`,session_id:di,duration_ms:Math.max(0,Date.now()-ea)}),di=``,sa(!0)),void 0)),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`&&sa(!0)})),function(e=eo){if(td&&td.client===e)return nd;nd();let t=[],n=!1,r=!1;return t.push(e.onStatus(e=>{z.patch({connection:e}),e===`disconnected`?n&&(r=!0):e===`connected`&&(n=!0,r&&(r=!1,id()))})),t.push(e.on(`snapshot`,e=>{e&&typeof e==`object`&&lu(e,{rebuildLogs:!0})})),t.push(e.on(`status`,e=>{e&&typeof e==`object`&&function(e){cu(e,{rebuildLogs:!1})}(e)})),t.push(e.on(`item`,e=>{if(!e||!e.item)return;let t=z.get().run;if(!t)return;let n=Array.isArray(t.items)?[...t.items]:[],r=n.findIndex(t=>t.id===e.item.id);r>=0?n[r]={...n[r],...e.item}:(n.push(e.item),n.sort((e,t)=>(e.position||0)-(t.position||0)||(e.step_index||0)-(t.step_index||0)||e.id-t.id));let i={...t,items:n,completed_items:e.completed_items??t.completed_items,completed_steps:e.completed_steps==null?t.completed_steps:e.completed_steps};z.patch({run:i,currentItemId:e.current_item_id??null})})),t.push(e.on(`log`,e=>{e&&typeof e==`object`&&function(e){if(!e)return;let t=z.get(),n=function(e,t){let n=String(t)+`:`,r=!1,i={};for(let[t,a]of Object.entries(e))t.startsWith(n)?r=!0:i[t]=a;return r?i:e}(t.partialLines,e.item_id??null),r=au([...t.logs,e]);z.patch({logs:r,partialLines:n})}(e)})),t.push(e.on(`log_partial`,e=>{(function(e){if(!e||!e.text)return;let t=String(e.item_id??``)+`:`+String(e.stream||`stdout`),n=z.get();z.patch({partialLines:{...n.partialLines,[t]:String(e.text)}})})(e)})),t.push(e.on(`approval`,e=>{{let t=su(z.get(),e??null);z.patch(t)}})),t.push(e.on(`review`,e=>{(function(e){if(!e||!e.approval_id)return;let t=z.get();if(e.kind===`command-review`){z.patch({commandReview:e});return}if(e.kind!==`approval`)return;let n=t.pendingApproval;n&&n.id===e.approval_id&&z.patch({pendingReview:e})})(e)})),t.push(e.on(`tool`,e=>{e&&z.patch({toolItemId:e.item_id??null,toolEvent:e})})),t.push(e.on(`context`,e=>{e&&z.patch({context:e})})),t.push(e.on(`run`,e=>{if(!e||typeof e!=`object`)return;let t=e.run;(function(e){if(!e)return;let t=z.get();z.set({...t,state:`idle`,lifecycle:`idle`,run:e,currentItemId:null,pendingApproval:null,pendingReview:null,tasks:Array.isArray(e.tasks)?e.tasks:t.tasks,context:null,partialLines:{}})})(t),t&&(t.status===`success`?ou(`Run #${t.id} finished successfully.`,`success`):t.status===`cancelled`?ou(`Run #${t.id} was stopped.`,`info`):ou(`Run #${t.id} failed. Open history for details.`,`error`))})),t.push(e.on(`task_spawned`,e=>{uu(e)})),t.push(e.on(`task_status`,e=>{uu(e)})),t.push(e.on(`task_exit`,e=>{if(uu(e),!e)return;let t=e.title||e.id;e.status===`success`?ou(`Background task finished · ${t}`,`success`):(e.status===`failed`||e.status===`interrupted`)&&ou(`Background task failed · ${t}`,`error`)})),t.push(e.on(`task_output`,e=>{if(!e||!e.id)return;let t=z.get(),n=t.tasks.map(t=>t.id===e.id?{...t,last_activity:e.ts??t.last_activity}:t),r=(t.taskOutputs[e.id]||``)+(e.text??``)+`
`;r.length>2e5&&(r=r.slice(-2e5)),z.patch({tasks:n,taskOutputs:{...t.taskOutputs,[e.id]:r}})})),td={client:e,offs:t},nd}(eo),function(e=eo){if(N&&N.client===e)return cs;cs();let t=()=>{N&&N.timer==null&&(N.timer=window.setTimeout(()=>{N&&(N.timer=void 0,os())},150))},n=[],r=e=>e===`running`||e===`stopping`;return n.push(e.on(`snapshot`,e=>{N&&(N.wasRunning=r(e?.state))})),n.push(e.on(`run`,()=>{N&&(N.wasRunning=!1),t()})),n.push(e.on(`status`,e=>{let n=String(e?.state||`idle`),i=r(n);if(N){let e=N.wasRunning;N.wasRunning=i,e&&n===`idle`&&t()}})),N={client:e,offs:n,wasRunning:!1},cs}(eo),function(e=eo){if(eu&&eu.client===e)return nu;nu();let t=[];t.push(e.on(`model_download`,e=>{il(e)}));let n=null,r=!1;return t.push(e.onStatus(e=>{let t=n;if(n=e,e===`connected`){let e=r;r=!0,(e||t!==null&&t!==`connecting`&&t!==`idle`)&&ul()}else r&&(e===`disconnected`||e===`connecting`)&&I(F.get().download)&&(ll(),cl())})),typeof document<`u`&&(tu=()=>{document.hidden?sl():ul()},document.addEventListener(`visibilitychange`,tu)),eu={client:e,offs:t},nu}(eo),eo.connect();