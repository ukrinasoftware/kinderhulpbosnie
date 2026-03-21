/**
 * Bundled by jsDelivr using Rollup v2.79.2 and Terser v5.39.0.
 * Original file: /npm/delegate-it@6.3.0/index.js
 *
 * Do NOT use SRI with dynamically generated files! More information: https://www.jsdelivr.com/using-sri-with-dynamic-files
 */
const e=new WeakMap;function t(t,n,o,a){if(!t&&!e.has(n))return!1;const r=e.get(n)??new WeakMap;e.set(n,r);const s=r.get(o)??new Set;r.set(o,s);const c=s.has(a);return t?s.add(a):s.delete(a),c&&t}function n(e,n,o,a={}){const{signal:r,base:s=document}=a;if(r?.aborted)return;const{once:c,...i}=a,d=s instanceof Document?s.documentElement:s,u=Boolean("object"==typeof a?a.capture:a),f=a=>{const r=function(e,t){let n=e.target;if(n instanceof Text&&(n=n.parentElement),n instanceof Element&&e.currentTarget instanceof Node){const o=n.closest(t);if(o&&e.currentTarget.contains(o))return o}}(a,String(e));if(r){const e=Object.assign(a,{delegateTarget:r});o.call(d,e),c&&(d.removeEventListener(n,f,i),t(!1,d,o,l))}},l=JSON.stringify({selector:e,type:n,capture:u});t(!0,d,o,l)||d.addEventListener(n,f,i),r?.addEventListener("abort",(()=>{t(!1,d,o,l)}))}async function o(e,t,o={}){return new Promise((a=>{o.once=!0,o.signal?.aborted&&a(void 0),o.signal?.addEventListener("abort",(()=>{a(void 0)})),n(e,t,a,o)}))}export{n as default,o as oneEvent};
