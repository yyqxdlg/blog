(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e){let t=Object.create(null);for(let n of e.split(`,`))t[n]=1;return e=>e in t}var t={},n=[],r=()=>{},i=()=>!1,a=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),o=e=>e.startsWith(`onUpdate:`),s=Object.assign,c=(e,t)=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)},l=Object.prototype.hasOwnProperty,u=(e,t)=>l.call(e,t),d=Array.isArray,f=e=>x(e)===`[object Map]`,p=e=>x(e)===`[object Set]`,m=e=>x(e)===`[object Date]`,h=e=>typeof e==`function`,g=e=>typeof e==`string`,_=e=>typeof e==`symbol`,v=e=>typeof e==`object`&&!!e,y=e=>(v(e)||h(e))&&h(e.then)&&h(e.catch),b=Object.prototype.toString,x=e=>b.call(e),ee=e=>x(e).slice(8,-1),S=e=>x(e)===`[object Object]`,te=e=>g(e)&&e!==`NaN`&&e[0]!==`-`&&``+parseInt(e,10)===e,ne=e(`,key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted`),re=e=>{let t=Object.create(null);return(n=>t[n]||(t[n]=e(n)))},ie=/-\w/g,C=re(e=>e.replace(ie,e=>e.slice(1).toUpperCase())),ae=/\B([A-Z])/g,w=re(e=>e.replace(ae,`-$1`).toLowerCase()),oe=re(e=>e.charAt(0).toUpperCase()+e.slice(1)),se=re(e=>e?`on${oe(e)}`:``),T=(e,t)=>!Object.is(e,t),ce=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},E=(e,t,n,r=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:r,value:n})},le=e=>{let t=parseFloat(e);return isNaN(t)?e:t},ue,de=()=>ue||=typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{};function fe(e){if(d(e)){let t={};for(let n=0;n<e.length;n++){let r=e[n],i=g(r)?ge(r):fe(r);if(i)for(let e in i)t[e]=i[e]}return t}else if(g(e)||v(e))return e}var pe=/;(?![^(]*\))/g,me=/:([^]+)/,he=/\/\*[^]*?\*\//g;function ge(e){let t={};return e.replace(he,``).split(pe).forEach(e=>{if(e){let n=e.split(me);n.length>1&&(t[n[0].trim()]=n[1].trim())}}),t}function D(e){let t=``;if(g(e))t=e;else if(d(e))for(let n=0;n<e.length;n++){let r=D(e[n]);r&&(t+=r+` `)}else if(v(e))for(let n in e)e[n]&&(t+=n+` `);return t.trim()}var _e=`itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly`,ve=e(_e);_e+``;function ye(e){return!!e||e===``}function be(e,t){if(e.length!==t.length)return!1;let n=!0;for(let r=0;n&&r<e.length;r++)n=xe(e[r],t[r]);return n}function xe(e,t){if(e===t)return!0;let n=m(e),r=m(t);if(n||r)return n&&r?e.getTime()===t.getTime():!1;if(n=_(e),r=_(t),n||r)return e===t;if(n=d(e),r=d(t),n||r)return n&&r?be(e,t):!1;if(n=v(e),r=v(t),n||r){if(!n||!r||Object.keys(e).length!==Object.keys(t).length)return!1;for(let n in e){let r=e.hasOwnProperty(n),i=t.hasOwnProperty(n);if(r&&!i||!r&&i||!xe(e[n],t[n]))return!1}}return String(e)===String(t)}function Se(e,t){return e.findIndex(e=>xe(e,t))}var Ce=e=>!!(e&&e.__v_isRef===!0),O=e=>g(e)?e:e==null?``:d(e)||v(e)&&(e.toString===b||!h(e.toString))?Ce(e)?O(e.value):JSON.stringify(e,we,2):String(e),we=(e,t)=>Ce(t)?we(e,t.value):f(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((e,[t,n],r)=>(e[Te(t,r)+` =>`]=n,e),{})}:p(t)?{[`Set(${t.size})`]:[...t.values()].map(e=>Te(e))}:_(t)?Te(t):v(t)&&!d(t)&&!S(t)?String(t):t,Te=(e,t=``)=>_(e)?`Symbol(${e.description??t})`:e,k,Ee=class{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.__v_skip=!0,this.parent=k,!e&&k&&(this.index=(k.scopes||=[]).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes)for(e=0,t=this.scopes.length;e<t;e++)this.scopes[e].pause();for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes)for(e=0,t=this.scopes.length;e<t;e++)this.scopes[e].resume();for(e=0,t=this.effects.length;e<t;e++)this.effects[e].resume()}}run(e){if(this._active){let t=k;try{return k=this,e()}finally{k=t}}}on(){++this._on===1&&(this.prevScope=k,k=this)}off(){this._on>0&&--this._on===0&&(k=this.prevScope,this.prevScope=void 0)}stop(e){if(this._active){this._active=!1;let t,n;for(t=0,n=this.effects.length;t<n;t++)this.effects[t].stop();for(this.effects.length=0,t=0,n=this.cleanups.length;t<n;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){for(t=0,n=this.scopes.length;t<n;t++)this.scopes[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){let e=this.parent.scopes.pop();e&&e!==this&&(this.parent.scopes[this.index]=e,e.index=this.index)}this.parent=void 0}}};function De(){return k}var A,Oe=new WeakSet,ke=class{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,k&&k.active&&k.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Oe.has(this)&&(Oe.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Ne(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Ke(this),Ie(this);let e=A,t=He;A=this,He=!0;try{return this.fn()}finally{Le(this),A=e,He=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Be(e);this.deps=this.depsTail=void 0,Ke(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Oe.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Re(this)&&this.run()}get dirty(){return Re(this)}},Ae=0,je,Me;function Ne(e,t=!1){if(e.flags|=8,t){e.next=Me,Me=e;return}e.next=je,je=e}function Pe(){Ae++}function Fe(){if(--Ae>0)return;if(Me){let e=Me;for(Me=void 0;e;){let t=e.next;e.next=void 0,e.flags&=-9,e=t}}let e;for(;je;){let t=je;for(je=void 0;t;){let n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(t){e||=t}t=n}}if(e)throw e}function Ie(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function Le(e){let t,n=e.depsTail,r=n;for(;r;){let e=r.prevDep;r.version===-1?(r===n&&(n=e),Be(r),Ve(r)):t=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=e}e.deps=t,e.depsTail=n}function Re(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(ze(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function ze(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===qe)||(e.globalVersion=qe,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!Re(e))))return;e.flags|=2;let t=e.dep,n=A,r=He;A=e,He=!0;try{Ie(e);let n=e.fn(e._value);(t.version===0||T(n,e._value))&&(e.flags|=128,e._value=n,t.version++)}catch(e){throw t.version++,e}finally{A=n,He=r,Le(e),e.flags&=-3}}function Be(e,t=!1){let{dep:n,prevSub:r,nextSub:i}=e;if(r&&(r.nextSub=i,e.prevSub=void 0),i&&(i.prevSub=r,e.nextSub=void 0),n.subs===e&&(n.subs=r,!r&&n.computed)){n.computed.flags&=-5;for(let e=n.computed.deps;e;e=e.nextDep)Be(e,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function Ve(e){let{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}var He=!0,Ue=[];function We(){Ue.push(He),He=!1}function Ge(){let e=Ue.pop();He=e===void 0?!0:e}function Ke(e){let{cleanup:t}=e;if(e.cleanup=void 0,t){let e=A;A=void 0;try{t()}finally{A=e}}}var qe=0,Je=class{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},Ye=class{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!A||!He||A===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==A)t=this.activeLink=new Je(A,this),A.deps?(t.prevDep=A.depsTail,A.depsTail.nextDep=t,A.depsTail=t):A.deps=A.depsTail=t,Xe(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){let e=t.nextDep;e.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=e),t.prevDep=A.depsTail,t.nextDep=void 0,A.depsTail.nextDep=t,A.depsTail=t,A.deps===t&&(A.deps=e)}return t}trigger(e){this.version++,qe++,this.notify(e)}notify(e){Pe();try{for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{Fe()}}};function Xe(e){if(e.dep.sc++,e.sub.flags&4){let t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let e=t.deps;e;e=e.nextDep)Xe(e)}let n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}var Ze=new WeakMap,Qe=Symbol(``),$e=Symbol(``),et=Symbol(``);function j(e,t,n){if(He&&A){let t=Ze.get(e);t||Ze.set(e,t=new Map);let r=t.get(n);r||(t.set(n,r=new Ye),r.map=t,r.key=n),r.track()}}function tt(e,t,n,r,i,a){let o=Ze.get(e);if(!o){qe++;return}let s=e=>{e&&e.trigger()};if(Pe(),t===`clear`)o.forEach(s);else{let i=d(e),a=i&&te(n);if(i&&n===`length`){let e=Number(r);o.forEach((t,n)=>{(n===`length`||n===et||!_(n)&&n>=e)&&s(t)})}else switch((n!==void 0||o.has(void 0))&&s(o.get(n)),a&&s(o.get(et)),t){case`add`:i?a&&s(o.get(`length`)):(s(o.get(Qe)),f(e)&&s(o.get($e)));break;case`delete`:i||(s(o.get(Qe)),f(e)&&s(o.get($e)));break;case`set`:f(e)&&s(o.get(Qe));break}}Fe()}function nt(e){let t=M(e);return t===e?t:(j(t,`iterate`,et),Ht(e)?t:t.map(Gt))}function rt(e){return j(e=M(e),`iterate`,et),e}function it(e,t){return Vt(e)?Kt(Bt(e)?Gt(t):t):Gt(t)}var at={__proto__:null,[Symbol.iterator](){return ot(this,Symbol.iterator,e=>it(this,e))},concat(...e){return nt(this).concat(...e.map(e=>d(e)?nt(e):e))},entries(){return ot(this,`entries`,e=>(e[1]=it(this,e[1]),e))},every(e,t){return ct(this,`every`,e,t,void 0,arguments)},filter(e,t){return ct(this,`filter`,e,t,e=>e.map(e=>it(this,e)),arguments)},find(e,t){return ct(this,`find`,e,t,e=>it(this,e),arguments)},findIndex(e,t){return ct(this,`findIndex`,e,t,void 0,arguments)},findLast(e,t){return ct(this,`findLast`,e,t,e=>it(this,e),arguments)},findLastIndex(e,t){return ct(this,`findLastIndex`,e,t,void 0,arguments)},forEach(e,t){return ct(this,`forEach`,e,t,void 0,arguments)},includes(...e){return ut(this,`includes`,e)},indexOf(...e){return ut(this,`indexOf`,e)},join(e){return nt(this).join(e)},lastIndexOf(...e){return ut(this,`lastIndexOf`,e)},map(e,t){return ct(this,`map`,e,t,void 0,arguments)},pop(){return dt(this,`pop`)},push(...e){return dt(this,`push`,e)},reduce(e,...t){return lt(this,`reduce`,e,t)},reduceRight(e,...t){return lt(this,`reduceRight`,e,t)},shift(){return dt(this,`shift`)},some(e,t){return ct(this,`some`,e,t,void 0,arguments)},splice(...e){return dt(this,`splice`,e)},toReversed(){return nt(this).toReversed()},toSorted(e){return nt(this).toSorted(e)},toSpliced(...e){return nt(this).toSpliced(...e)},unshift(...e){return dt(this,`unshift`,e)},values(){return ot(this,`values`,e=>it(this,e))}};function ot(e,t,n){let r=rt(e),i=r[t]();return r!==e&&!Ht(e)&&(i._next=i.next,i.next=()=>{let e=i._next();return e.done||(e.value=n(e.value)),e}),i}var st=Array.prototype;function ct(e,t,n,r,i,a){let o=rt(e),s=o!==e&&!Ht(e),c=o[t];if(c!==st[t]){let t=c.apply(e,a);return s?Gt(t):t}let l=n;o!==e&&(s?l=function(t,r){return n.call(this,it(e,t),r,e)}:n.length>2&&(l=function(t,r){return n.call(this,t,r,e)}));let u=c.call(o,l,r);return s&&i?i(u):u}function lt(e,t,n,r){let i=rt(e),a=i!==e&&!Ht(e),o=n,s=!1;i!==e&&(a?(s=r.length===0,o=function(t,r,i){return s&&(s=!1,t=it(e,t)),n.call(this,t,it(e,r),i,e)}):n.length>3&&(o=function(t,r,i){return n.call(this,t,r,i,e)}));let c=i[t](o,...r);return s?it(e,c):c}function ut(e,t,n){let r=M(e);j(r,`iterate`,et);let i=r[t](...n);return(i===-1||i===!1)&&Ut(n[0])?(n[0]=M(n[0]),r[t](...n)):i}function dt(e,t,n=[]){We(),Pe();let r=M(e)[t].apply(e,n);return Fe(),Ge(),r}var ft=e(`__proto__,__v_isRef,__isVue`),pt=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!==`arguments`&&e!==`caller`).map(e=>Symbol[e]).filter(_));function mt(e){_(e)||(e=String(e));let t=M(this);return j(t,`has`,e),t.hasOwnProperty(e)}var ht=class{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,n){if(t===`__v_skip`)return e.__v_skip;let r=this._isReadonly,i=this._isShallow;if(t===`__v_isReactive`)return!r;if(t===`__v_isReadonly`)return r;if(t===`__v_isShallow`)return i;if(t===`__v_raw`)return n===(r?i?Nt:Mt:i?jt:At).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(n)?e:void 0;let a=d(e);if(!r){let e;if(a&&(e=at[t]))return e;if(t===`hasOwnProperty`)return mt}let o=Reflect.get(e,t,N(e)?e:n);if((_(t)?pt.has(t):ft(t))||(r||j(e,`get`,t),i))return o;if(N(o)){let e=a&&te(t)?o:o.value;return r&&v(e)?Rt(e):e}return v(o)?r?Rt(o):It(o):o}},gt=class extends ht{constructor(e=!1){super(!1,e)}set(e,t,n,r){let i=e[t],a=d(e)&&te(t);if(!this._isShallow){let e=Vt(i);if(!Ht(n)&&!Vt(n)&&(i=M(i),n=M(n)),!a&&N(i)&&!N(n))return e||(i.value=n),!0}let o=a?Number(t)<e.length:u(e,t),s=Reflect.set(e,t,n,N(e)?e:r);return e===M(r)&&(o?T(n,i)&&tt(e,`set`,t,n,i):tt(e,`add`,t,n)),s}deleteProperty(e,t){let n=u(e,t),r=e[t],i=Reflect.deleteProperty(e,t);return i&&n&&tt(e,`delete`,t,void 0,r),i}has(e,t){let n=Reflect.has(e,t);return(!_(t)||!pt.has(t))&&j(e,`has`,t),n}ownKeys(e){return j(e,`iterate`,d(e)?`length`:Qe),Reflect.ownKeys(e)}},_t=class extends ht{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}},vt=new gt,yt=new _t,bt=new gt(!0),xt=e=>e,St=e=>Reflect.getPrototypeOf(e);function Ct(e,t,n){return function(...r){let i=this.__v_raw,a=M(i),o=f(a),c=e===`entries`||e===Symbol.iterator&&o,l=e===`keys`&&o,u=i[e](...r),d=n?xt:t?Kt:Gt;return!t&&j(a,`iterate`,l?$e:Qe),s(Object.create(u),{next(){let{value:e,done:t}=u.next();return t?{value:e,done:t}:{value:c?[d(e[0]),d(e[1])]:d(e),done:t}}})}}function wt(e){return function(...t){return e===`delete`?!1:e===`clear`?void 0:this}}function Tt(e,t){let n={get(n){let r=this.__v_raw,i=M(r),a=M(n);e||(T(n,a)&&j(i,`get`,n),j(i,`get`,a));let{has:o}=St(i),s=t?xt:e?Kt:Gt;if(o.call(i,n))return s(r.get(n));if(o.call(i,a))return s(r.get(a));r!==i&&r.get(n)},get size(){let t=this.__v_raw;return!e&&j(M(t),`iterate`,Qe),t.size},has(t){let n=this.__v_raw,r=M(n),i=M(t);return e||(T(t,i)&&j(r,`has`,t),j(r,`has`,i)),t===i?n.has(t):n.has(t)||n.has(i)},forEach(n,r){let i=this,a=i.__v_raw,o=M(a),s=t?xt:e?Kt:Gt;return!e&&j(o,`iterate`,Qe),a.forEach((e,t)=>n.call(r,s(e),s(t),i))}};return s(n,e?{add:wt(`add`),set:wt(`set`),delete:wt(`delete`),clear:wt(`clear`)}:{add(e){let n=M(this),r=St(n),i=M(e),a=!t&&!Ht(e)&&!Vt(e)?i:e;return r.has.call(n,a)||T(e,a)&&r.has.call(n,e)||T(i,a)&&r.has.call(n,i)||(n.add(a),tt(n,`add`,a,a)),this},set(e,n){!t&&!Ht(n)&&!Vt(n)&&(n=M(n));let r=M(this),{has:i,get:a}=St(r),o=i.call(r,e);o||=(e=M(e),i.call(r,e));let s=a.call(r,e);return r.set(e,n),o?T(n,s)&&tt(r,`set`,e,n,s):tt(r,`add`,e,n),this},delete(e){let t=M(this),{has:n,get:r}=St(t),i=n.call(t,e);i||=(e=M(e),n.call(t,e));let a=r?r.call(t,e):void 0,o=t.delete(e);return i&&tt(t,`delete`,e,void 0,a),o},clear(){let e=M(this),t=e.size!==0,n=e.clear();return t&&tt(e,`clear`,void 0,void 0,void 0),n}}),[`keys`,`values`,`entries`,Symbol.iterator].forEach(r=>{n[r]=Ct(r,e,t)}),n}function Et(e,t){let n=Tt(e,t);return(t,r,i)=>r===`__v_isReactive`?!e:r===`__v_isReadonly`?e:r===`__v_raw`?t:Reflect.get(u(n,r)&&r in t?n:t,r,i)}var Dt={get:Et(!1,!1)},Ot={get:Et(!1,!0)},kt={get:Et(!0,!1)},At=new WeakMap,jt=new WeakMap,Mt=new WeakMap,Nt=new WeakMap;function Pt(e){switch(e){case`Object`:case`Array`:return 1;case`Map`:case`Set`:case`WeakMap`:case`WeakSet`:return 2;default:return 0}}function Ft(e){return e.__v_skip||!Object.isExtensible(e)?0:Pt(ee(e))}function It(e){return Vt(e)?e:zt(e,!1,vt,Dt,At)}function Lt(e){return zt(e,!1,bt,Ot,jt)}function Rt(e){return zt(e,!0,yt,kt,Mt)}function zt(e,t,n,r,i){if(!v(e)||e.__v_raw&&!(t&&e.__v_isReactive))return e;let a=Ft(e);if(a===0)return e;let o=i.get(e);if(o)return o;let s=new Proxy(e,a===2?r:n);return i.set(e,s),s}function Bt(e){return Vt(e)?Bt(e.__v_raw):!!(e&&e.__v_isReactive)}function Vt(e){return!!(e&&e.__v_isReadonly)}function Ht(e){return!!(e&&e.__v_isShallow)}function Ut(e){return e?!!e.__v_raw:!1}function M(e){let t=e&&e.__v_raw;return t?M(t):e}function Wt(e){return!u(e,`__v_skip`)&&Object.isExtensible(e)&&E(e,`__v_skip`,!0),e}var Gt=e=>v(e)?It(e):e,Kt=e=>v(e)?Rt(e):e;function N(e){return e?e.__v_isRef===!0:!1}function qt(e){return Yt(e,!1)}function Jt(e){return Yt(e,!0)}function Yt(e,t){return N(e)?e:new Xt(e,t)}var Xt=class{constructor(e,t){this.dep=new Ye,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:M(e),this._value=t?e:Gt(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){let t=this._rawValue,n=this.__v_isShallow||Ht(e)||Vt(e);e=n?e:M(e),T(e,t)&&(this._rawValue=e,this._value=n?e:Gt(e),this.dep.trigger())}};function P(e){return N(e)?e.value:e}var Zt={get:(e,t,n)=>t===`__v_raw`?e:P(Reflect.get(e,t,n)),set:(e,t,n,r)=>{let i=e[t];return N(i)&&!N(n)?(i.value=n,!0):Reflect.set(e,t,n,r)}};function Qt(e){return Bt(e)?e:new Proxy(e,Zt)}var $t=class{constructor(e,t,n){this.fn=e,this.setter=t,this._value=void 0,this.dep=new Ye(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=qe-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=n}notify(){if(this.flags|=16,!(this.flags&8)&&A!==this)return Ne(this,!0),!0}get value(){let e=this.dep.track();return ze(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}};function en(e,t,n=!1){let r,i;return h(e)?r=e:(r=e.get,i=e.set),new $t(r,i,n)}var tn={},nn=new WeakMap,rn=void 0;function an(e,t=!1,n=rn){if(n){let t=nn.get(n);t||nn.set(n,t=[]),t.push(e)}}function on(e,n,i=t){let{immediate:a,deep:o,once:s,scheduler:l,augmentJob:u,call:f}=i,p=e=>o?e:Ht(e)||o===!1||o===0?sn(e,1):sn(e),m,g,_,v,y=!1,b=!1;if(N(e)?(g=()=>e.value,y=Ht(e)):Bt(e)?(g=()=>p(e),y=!0):d(e)?(b=!0,y=e.some(e=>Bt(e)||Ht(e)),g=()=>e.map(e=>{if(N(e))return e.value;if(Bt(e))return p(e);if(h(e))return f?f(e,2):e()})):g=h(e)?n?f?()=>f(e,2):e:()=>{if(_){We();try{_()}finally{Ge()}}let t=rn;rn=m;try{return f?f(e,3,[v]):e(v)}finally{rn=t}}:r,n&&o){let e=g,t=o===!0?1/0:o;g=()=>sn(e(),t)}let x=De(),ee=()=>{m.stop(),x&&x.active&&c(x.effects,m)};if(s&&n){let e=n;n=(...t)=>{e(...t),ee()}}let S=b?Array(e.length).fill(tn):tn,te=e=>{if(!(!(m.flags&1)||!m.dirty&&!e))if(n){let e=m.run();if(o||y||(b?e.some((e,t)=>T(e,S[t])):T(e,S))){_&&_();let t=rn;rn=m;try{let t=[e,S===tn?void 0:b&&S[0]===tn?[]:S,v];S=e,f?f(n,3,t):n(...t)}finally{rn=t}}}else m.run()};return u&&u(te),m=new ke(g),m.scheduler=l?()=>l(te,!1):te,v=e=>an(e,!1,m),_=m.onStop=()=>{let e=nn.get(m);if(e){if(f)f(e,4);else for(let t of e)t();nn.delete(m)}},n?a?te(!0):S=m.run():l?l(te.bind(null,!0),!0):m.run(),ee.pause=m.pause.bind(m),ee.resume=m.resume.bind(m),ee.stop=ee,ee}function sn(e,t=1/0,n){if(t<=0||!v(e)||e.__v_skip||(n||=new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,N(e))sn(e.value,t,n);else if(d(e))for(let r=0;r<e.length;r++)sn(e[r],t,n);else if(p(e)||f(e))e.forEach(e=>{sn(e,t,n)});else if(S(e)){for(let r in e)sn(e[r],t,n);for(let r of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,r)&&sn(e[r],t,n)}return e}function cn(e,t,n,r){try{return r?e(...r):e()}catch(e){un(e,t,n)}}function ln(e,t,n,r){if(h(e)){let i=cn(e,t,n,r);return i&&y(i)&&i.catch(e=>{un(e,t,n)}),i}if(d(e)){let i=[];for(let a=0;a<e.length;a++)i.push(ln(e[a],t,n,r));return i}}function un(e,n,r,i=!0){let a=n?n.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:s}=n&&n.appContext.config||t;if(n){let t=n.parent,i=n.proxy,a=`https://vuejs.org/error-reference/#runtime-${r}`;for(;t;){let n=t.ec;if(n){for(let t=0;t<n.length;t++)if(n[t](e,i,a)===!1)return}t=t.parent}if(o){We(),cn(o,null,10,[e,i,a]),Ge();return}}dn(e,r,a,i,s)}function dn(e,t,n,r=!0,i=!1){if(i)throw e;console.error(e)}var F=[],fn=-1,pn=[],mn=null,hn=0,gn=Promise.resolve(),_n=null;function vn(e){let t=_n||gn;return e?t.then(this?e.bind(this):e):t}function yn(e){let t=fn+1,n=F.length;for(;t<n;){let r=t+n>>>1,i=F[r],a=Tn(i);a<e||a===e&&i.flags&2?t=r+1:n=r}return t}function bn(e){if(!(e.flags&1)){let t=Tn(e),n=F[F.length-1];!n||!(e.flags&2)&&t>=Tn(n)?F.push(e):F.splice(yn(t),0,e),e.flags|=1,xn()}}function xn(){_n||=gn.then(En)}function Sn(e){d(e)?pn.push(...e):mn&&e.id===-1?mn.splice(hn+1,0,e):e.flags&1||(pn.push(e),e.flags|=1),xn()}function Cn(e,t,n=fn+1){for(;n<F.length;n++){let t=F[n];if(t&&t.flags&2){if(e&&t.id!==e.uid)continue;F.splice(n,1),n--,t.flags&4&&(t.flags&=-2),t(),t.flags&4||(t.flags&=-2)}}}function wn(e){if(pn.length){let e=[...new Set(pn)].sort((e,t)=>Tn(e)-Tn(t));if(pn.length=0,mn){mn.push(...e);return}for(mn=e,hn=0;hn<mn.length;hn++){let e=mn[hn];e.flags&4&&(e.flags&=-2),e.flags&8||e(),e.flags&=-2}mn=null,hn=0}}var Tn=e=>e.id==null?e.flags&2?-1:1/0:e.id;function En(e){try{for(fn=0;fn<F.length;fn++){let e=F[fn];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),cn(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;fn<F.length;fn++){let e=F[fn];e&&(e.flags&=-2)}fn=-1,F.length=0,wn(e),_n=null,(F.length||pn.length)&&En(e)}}var I=null,Dn=null;function On(e){let t=I;return I=e,Dn=e&&e.type.__scopeId||null,t}function L(e,t=I,n){if(!t||e._n)return e;let r=(...n)=>{r._d&&Ii(-1);let i=On(t),a;try{a=e(...n)}finally{On(i),r._d&&Ii(1)}return a};return r._n=!0,r._c=!0,r._d=!0,r}function kn(e,n){if(I===null)return e;let r=ga(I),i=e.dirs||=[];for(let e=0;e<n.length;e++){let[a,o,s,c=t]=n[e];a&&(h(a)&&(a={mounted:a,updated:a}),a.deep&&sn(o),i.push({dir:a,instance:r,value:o,oldValue:void 0,arg:s,modifiers:c}))}return e}function An(e,t,n,r){let i=e.dirs,a=t&&t.dirs;for(let o=0;o<i.length;o++){let s=i[o];a&&(s.oldValue=a[o].value);let c=s.dir[r];c&&(We(),ln(c,n,8,[e.el,s,e,t]),Ge())}}function jn(e,t){if(J){let n=J.provides,r=J.parent&&J.parent.provides;r===n&&(n=J.provides=Object.create(r)),n[e]=t}}function Mn(e,t,n=!1){let r=ta();if(r||Br){let i=Br?Br._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(i&&e in i)return i[e];if(arguments.length>1)return n&&h(t)?t.call(r&&r.proxy):t}}var Nn=Symbol.for(`v-scx`),Pn=()=>Mn(Nn);function Fn(e,t,n){return In(e,t,n)}function In(e,n,i=t){let{immediate:a,deep:o,flush:c,once:l}=i,u=s({},i),d=n&&a||!n&&c!==`post`,f;if(sa){if(c===`sync`){let e=Pn();f=e.__watcherHandles||=[]}else if(!d){let e=()=>{};return e.stop=r,e.resume=r,e.pause=r,e}}let p=J;u.call=(e,t,n)=>ln(e,p,t,n);let m=!1;c===`post`?u.scheduler=e=>{B(e,p&&p.suspense)}:c!==`sync`&&(m=!0,u.scheduler=(e,t)=>{t?e():bn(e)}),u.augmentJob=e=>{n&&(e.flags|=4),m&&(e.flags|=2,p&&(e.id=p.uid,e.i=p))};let h=on(e,n,u);return sa&&(f?f.push(h):d&&h()),h}function Ln(e,t,n){let r=this.proxy,i=g(e)?e.includes(`.`)?Rn(r,e):()=>r[e]:e.bind(r,r),a;h(t)?a=t:(a=t.handler,n=t);let o=ia(this),s=In(i,a.bind(r),n);return o(),s}function Rn(e,t){let n=t.split(`.`);return()=>{let t=e;for(let e=0;e<n.length&&t;e++)t=t[n[e]];return t}}var zn=Symbol(`_vte`),Bn=e=>e.__isTeleport,Vn=Symbol(`_leaveCb`);function Hn(e,t){e.shapeFlag&6&&e.component?(e.transition=t,Hn(e.component.subTree,t)):e.shapeFlag&128?(e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)):e.transition=t}function Un(e,t){return h(e)?s({name:e.name},t,{setup:e}):e}function Wn(e){e.ids=[e.ids[0]+ e.ids[2]+++`-`,0,0]}function Gn(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}var Kn=new WeakMap;function qn(e,n,r,a,o=!1){if(d(e)){e.forEach((e,t)=>qn(e,n&&(d(n)?n[t]:n),r,a,o));return}if(Yn(a)&&!o){a.shapeFlag&512&&a.type.__asyncResolved&&a.component.subTree.component&&qn(e,n,r,a.component.subTree);return}let s=a.shapeFlag&4?ga(a.component):a.el,l=o?null:s,{i:f,r:p}=e,m=n&&n.r,_=f.refs===t?f.refs={}:f.refs,v=f.setupState,y=M(v),b=v===t?i:e=>Gn(_,e)?!1:u(y,e),x=(e,t)=>!(t&&Gn(_,t));if(m!=null&&m!==p){if(Jn(n),g(m))_[m]=null,b(m)&&(v[m]=null);else if(N(m)){let e=n;x(m,e.k)&&(m.value=null),e.k&&(_[e.k]=null)}}if(h(p))cn(p,f,12,[l,_]);else{let t=g(p),n=N(p);if(t||n){let i=()=>{if(e.f){let n=t?b(p)?v[p]:_[p]:x(p)||!e.k?p.value:_[e.k];if(o)d(n)&&c(n,s);else if(d(n))n.includes(s)||n.push(s);else if(t)_[p]=[s],b(p)&&(v[p]=_[p]);else{let t=[s];x(p,e.k)&&(p.value=t),e.k&&(_[e.k]=t)}}else t?(_[p]=l,b(p)&&(v[p]=l)):n&&(x(p,e.k)&&(p.value=l),e.k&&(_[e.k]=l))};if(l){let t=()=>{i(),Kn.delete(e)};t.id=-1,Kn.set(e,t),B(t,r)}else Jn(e),i()}}}function Jn(e){let t=Kn.get(e);t&&(t.flags|=8,Kn.delete(e))}de().requestIdleCallback,de().cancelIdleCallback;var Yn=e=>!!e.type.__asyncLoader,Xn=e=>e.type.__isKeepAlive;function Zn(e,t){$n(e,`a`,t)}function Qn(e,t){$n(e,`da`,t)}function $n(e,t,n=J){let r=e.__wdc||=()=>{let t=n;for(;t;){if(t.isDeactivated)return;t=t.parent}return e()};if(tr(t,r,n),n){let e=n.parent;for(;e&&e.parent;)Xn(e.parent.vnode)&&er(r,t,n,e),e=e.parent}}function er(e,t,n,r){let i=tr(t,e,r,!0);cr(()=>{c(r[t],i)},n)}function tr(e,t,n=J,r=!1){if(n){let i=n[e]||(n[e]=[]),a=t.__weh||=(...r)=>{We();let i=ia(n),a=ln(t,n,e,r);return i(),Ge(),a};return r?i.unshift(a):i.push(a),a}}var nr=e=>(t,n=J)=>{(!sa||e===`sp`)&&tr(e,(...e)=>t(...e),n)},rr=nr(`bm`),ir=nr(`m`),ar=nr(`bu`),or=nr(`u`),sr=nr(`bum`),cr=nr(`um`),lr=nr(`sp`),ur=nr(`rtg`),dr=nr(`rtc`);function fr(e,t=J){tr(`ec`,e,t)}var pr=`components`;function mr(e,t){return gr(pr,e,!0,t)||e}var hr=Symbol.for(`v-ndc`);function gr(e,t,n=!0,r=!1){let i=I||J;if(i){let n=i.type;if(e===pr){let e=_a(n,!1);if(e&&(e===t||e===C(t)||e===oe(C(t))))return n}let a=_r(i[e]||n[e],t)||_r(i.appContext[e],t);return!a&&r?n:a}}function _r(e,t){return e&&(e[t]||e[C(t)]||e[oe(C(t))])}function R(e,t,n,r){let i,a=n&&n[r],o=d(e);if(o||g(e)){let n=o&&Bt(e),r=!1,s=!1;n&&(r=!Ht(e),s=Vt(e),e=rt(e)),i=Array(e.length);for(let n=0,o=e.length;n<o;n++)i[n]=t(r?s?Kt(Gt(e[n])):Gt(e[n]):e[n],n,void 0,a&&a[n])}else if(typeof e==`number`){i=Array(e);for(let n=0;n<e;n++)i[n]=t(n+1,n,void 0,a&&a[n])}else if(v(e))if(e[Symbol.iterator])i=Array.from(e,(e,n)=>t(e,n,void 0,a&&a[n]));else{let n=Object.keys(e);i=Array(n.length);for(let r=0,o=n.length;r<o;r++){let o=n[r];i[r]=t(e[o],o,r,a&&a[r])}}else i=[];return n&&(n[r]=i),i}var vr=e=>e?oa(e)?ga(e):vr(e.parent):null,yr=s(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>vr(e.parent),$root:e=>vr(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Or(e),$forceUpdate:e=>e.f||=()=>{bn(e.update)},$nextTick:e=>e.n||=vn.bind(e.proxy),$watch:e=>Ln.bind(e)}),br=(e,n)=>e!==t&&!e.__isScriptSetup&&u(e,n),xr={get({_:e},n){if(n===`__v_skip`)return!0;let{ctx:r,setupState:i,data:a,props:o,accessCache:s,type:c,appContext:l}=e;if(n[0]!==`$`){let e=s[n];if(e!==void 0)switch(e){case 1:return i[n];case 2:return a[n];case 4:return r[n];case 3:return o[n]}else if(br(i,n))return s[n]=1,i[n];else if(a!==t&&u(a,n))return s[n]=2,a[n];else if(u(o,n))return s[n]=3,o[n];else if(r!==t&&u(r,n))return s[n]=4,r[n];else Cr&&(s[n]=0)}let d=yr[n],f,p;if(d)return n===`$attrs`&&j(e.attrs,`get`,``),d(e);if((f=c.__cssModules)&&(f=f[n]))return f;if(r!==t&&u(r,n))return s[n]=4,r[n];if(p=l.config.globalProperties,u(p,n))return p[n]},set({_:e},n,r){let{data:i,setupState:a,ctx:o}=e;return br(a,n)?(a[n]=r,!0):i!==t&&u(i,n)?(i[n]=r,!0):u(e.props,n)||n[0]===`$`&&n.slice(1)in e?!1:(o[n]=r,!0)},has({_:{data:e,setupState:n,accessCache:r,ctx:i,appContext:a,props:o,type:s}},c){let l;return!!(r[c]||e!==t&&c[0]!==`$`&&u(e,c)||br(n,c)||u(o,c)||u(i,c)||u(yr,c)||u(a.config.globalProperties,c)||(l=s.__cssModules)&&l[c])},defineProperty(e,t,n){return n.get==null?u(n,`value`)&&this.set(e,t,n.value,null):e._.accessCache[t]=0,Reflect.defineProperty(e,t,n)}};function Sr(e){return d(e)?e.reduce((e,t)=>(e[t]=null,e),{}):e}var Cr=!0;function wr(e){let t=Or(e),n=e.proxy,i=e.ctx;Cr=!1,t.beforeCreate&&Er(t.beforeCreate,e,`bc`);let{data:a,computed:o,methods:s,watch:c,provide:l,inject:u,created:f,beforeMount:p,mounted:m,beforeUpdate:g,updated:_,activated:y,deactivated:b,beforeDestroy:x,beforeUnmount:ee,destroyed:S,unmounted:te,render:ne,renderTracked:re,renderTriggered:ie,errorCaptured:C,serverPrefetch:ae,expose:w,inheritAttrs:oe,components:se,directives:T,filters:ce}=t;if(u&&Tr(u,i,null),s)for(let e in s){let t=s[e];h(t)&&(i[e]=t.bind(n))}if(a){let t=a.call(n,n);v(t)&&(e.data=It(t))}if(Cr=!0,o)for(let e in o){let t=o[e],a=Y({get:h(t)?t.bind(n,n):h(t.get)?t.get.bind(n,n):r,set:!h(t)&&h(t.set)?t.set.bind(n):r});Object.defineProperty(i,e,{enumerable:!0,configurable:!0,get:()=>a.value,set:e=>a.value=e})}if(c)for(let e in c)Dr(c[e],i,n,e);if(l){let e=h(l)?l.call(n):l;Reflect.ownKeys(e).forEach(t=>{jn(t,e[t])})}f&&Er(f,e,`c`);function E(e,t){d(t)?t.forEach(t=>e(t.bind(n))):t&&e(t.bind(n))}if(E(rr,p),E(ir,m),E(ar,g),E(or,_),E(Zn,y),E(Qn,b),E(fr,C),E(dr,re),E(ur,ie),E(sr,ee),E(cr,te),E(lr,ae),d(w))if(w.length){let t=e.exposed||={};w.forEach(e=>{Object.defineProperty(t,e,{get:()=>n[e],set:t=>n[e]=t,enumerable:!0})})}else e.exposed||={};ne&&e.render===r&&(e.render=ne),oe!=null&&(e.inheritAttrs=oe),se&&(e.components=se),T&&(e.directives=T),ae&&Wn(e)}function Tr(e,t,n=r){d(e)&&(e=Nr(e));for(let n in e){let r=e[n],i;i=v(r)?`default`in r?Mn(r.from||n,r.default,!0):Mn(r.from||n):Mn(r),N(i)?Object.defineProperty(t,n,{enumerable:!0,configurable:!0,get:()=>i.value,set:e=>i.value=e}):t[n]=i}}function Er(e,t,n){ln(d(e)?e.map(e=>e.bind(t.proxy)):e.bind(t.proxy),t,n)}function Dr(e,t,n,r){let i=r.includes(`.`)?Rn(n,r):()=>n[r];if(g(e)){let n=t[e];h(n)&&Fn(i,n)}else if(h(e))Fn(i,e.bind(n));else if(v(e))if(d(e))e.forEach(e=>Dr(e,t,n,r));else{let r=h(e.handler)?e.handler.bind(n):t[e.handler];h(r)&&Fn(i,r,e)}}function Or(e){let t=e.type,{mixins:n,extends:r}=t,{mixins:i,optionsCache:a,config:{optionMergeStrategies:o}}=e.appContext,s=a.get(t),c;return s?c=s:!i.length&&!n&&!r?c=t:(c={},i.length&&i.forEach(e=>kr(c,e,o,!0)),kr(c,t,o)),v(t)&&a.set(t,c),c}function kr(e,t,n,r=!1){let{mixins:i,extends:a}=t;a&&kr(e,a,n,!0),i&&i.forEach(t=>kr(e,t,n,!0));for(let i in t)if(!(r&&i===`expose`)){let r=Ar[i]||n&&n[i];e[i]=r?r(e[i],t[i]):t[i]}return e}var Ar={data:jr,props:Fr,emits:Fr,methods:Pr,computed:Pr,beforeCreate:z,created:z,beforeMount:z,mounted:z,beforeUpdate:z,updated:z,beforeDestroy:z,beforeUnmount:z,destroyed:z,unmounted:z,activated:z,deactivated:z,errorCaptured:z,serverPrefetch:z,components:Pr,directives:Pr,watch:Ir,provide:jr,inject:Mr};function jr(e,t){return t?e?function(){return s(h(e)?e.call(this,this):e,h(t)?t.call(this,this):t)}:t:e}function Mr(e,t){return Pr(Nr(e),Nr(t))}function Nr(e){if(d(e)){let t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function z(e,t){return e?[...new Set([].concat(e,t))]:t}function Pr(e,t){return e?s(Object.create(null),e,t):t}function Fr(e,t){return e?d(e)&&d(t)?[...new Set([...e,...t])]:s(Object.create(null),Sr(e),Sr(t??{})):t}function Ir(e,t){if(!e)return t;if(!t)return e;let n=s(Object.create(null),e);for(let r in t)n[r]=z(e[r],t[r]);return n}function Lr(){return{app:null,config:{isNativeTag:i,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}var Rr=0;function zr(e,t){return function(n,r=null){h(n)||(n=s({},n)),r!=null&&!v(r)&&(r=null);let i=Lr(),a=new WeakSet,o=[],c=!1,l=i.app={_uid:Rr++,_component:n,_props:r,_container:null,_context:i,_instance:null,version:ba,get config(){return i.config},set config(e){},use(e,...t){return a.has(e)||(e&&h(e.install)?(a.add(e),e.install(l,...t)):h(e)&&(a.add(e),e(l,...t))),l},mixin(e){return i.mixins.includes(e)||i.mixins.push(e),l},component(e,t){return t?(i.components[e]=t,l):i.components[e]},directive(e,t){return t?(i.directives[e]=t,l):i.directives[e]},mount(a,o,s){if(!c){let u=l._ceVNode||G(n,r);return u.appContext=i,s===!0?s=`svg`:s===!1&&(s=void 0),o&&t?t(u,a):e(u,a,s),c=!0,l._container=a,a.__vue_app__=l,ga(u.component)}},onUnmount(e){o.push(e)},unmount(){c&&(ln(o,l._instance,16),e(null,l._container),delete l._container.__vue_app__)},provide(e,t){return i.provides[e]=t,l},runWithContext(e){let t=Br;Br=l;try{return e()}finally{Br=t}}};return l}}var Br=null,Vr=(e,t)=>t===`modelValue`||t===`model-value`?e.modelModifiers:e[`${t}Modifiers`]||e[`${C(t)}Modifiers`]||e[`${w(t)}Modifiers`];function Hr(e,n,...r){if(e.isUnmounted)return;let i=e.vnode.props||t,a=r,o=n.startsWith(`update:`),s=o&&Vr(i,n.slice(7));s&&(s.trim&&(a=r.map(e=>g(e)?e.trim():e)),s.number&&(a=r.map(le)));let c,l=i[c=se(n)]||i[c=se(C(n))];!l&&o&&(l=i[c=se(w(n))]),l&&ln(l,e,6,a);let u=i[c+`Once`];if(u){if(!e.emitted)e.emitted={};else if(e.emitted[c])return;e.emitted[c]=!0,ln(u,e,6,a)}}var Ur=new WeakMap;function Wr(e,t,n=!1){let r=n?Ur:t.emitsCache,i=r.get(e);if(i!==void 0)return i;let a=e.emits,o={},c=!1;if(!h(e)){let r=e=>{let n=Wr(e,t,!0);n&&(c=!0,s(o,n))};!n&&t.mixins.length&&t.mixins.forEach(r),e.extends&&r(e.extends),e.mixins&&e.mixins.forEach(r)}return!a&&!c?(v(e)&&r.set(e,null),null):(d(a)?a.forEach(e=>o[e]=null):s(o,a),v(e)&&r.set(e,o),o)}function Gr(e,t){return!e||!a(t)?!1:(t=t.slice(2).replace(/Once$/,``),u(e,t[0].toLowerCase()+t.slice(1))||u(e,w(t))||u(e,t))}function Kr(e){let{type:t,vnode:n,proxy:r,withProxy:i,propsOptions:[a],slots:s,attrs:c,emit:l,render:u,renderCache:d,props:f,data:p,setupState:m,ctx:h,inheritAttrs:g}=e,_=On(e),v,y;try{if(n.shapeFlag&4){let e=i||r,t=e;v=qi(u.call(t,e,d,f,m,p,h)),y=c}else{let e=t;v=qi(e.length>1?e(f,{attrs:c,slots:s,emit:l}):e(f,null)),y=t.props?c:qr(c)}}catch(t){Mi.length=0,un(t,e,1),v=G(Ai)}let b=v;if(y&&g!==!1){let e=Object.keys(y),{shapeFlag:t}=b;e.length&&t&7&&(a&&e.some(o)&&(y=Jr(y,a)),b=Gi(b,y,!1,!0))}return n.dirs&&(b=Gi(b,null,!1,!0),b.dirs=b.dirs?b.dirs.concat(n.dirs):n.dirs),n.transition&&Hn(b,n.transition),v=b,On(_),v}var qr=e=>{let t;for(let n in e)(n===`class`||n===`style`||a(n))&&((t||={})[n]=e[n]);return t},Jr=(e,t)=>{let n={};for(let r in e)(!o(r)||!(r.slice(9)in t))&&(n[r]=e[r]);return n};function Yr(e,t,n){let{props:r,children:i,component:a}=e,{props:o,children:s,patchFlag:c}=t,l=a.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&c>=0){if(c&1024)return!0;if(c&16)return r?Xr(r,o,l):!!o;if(c&8){let e=t.dynamicProps;for(let t=0;t<e.length;t++){let n=e[t];if(Zr(o,r,n)&&!Gr(l,n))return!0}}}else return(i||s)&&(!s||!s.$stable)?!0:r===o?!1:r?o?Xr(r,o,l):!0:!!o;return!1}function Xr(e,t,n){let r=Object.keys(t);if(r.length!==Object.keys(e).length)return!0;for(let i=0;i<r.length;i++){let a=r[i];if(Zr(t,e,a)&&!Gr(n,a))return!0}return!1}function Zr(e,t,n){let r=e[n],i=t[n];return n===`style`&&v(r)&&v(i)?!xe(r,i):r!==i}function Qr({vnode:e,parent:t},n){for(;t;){let r=t.subTree;if(r.suspense&&r.suspense.activeBranch===e&&(r.el=e.el),r===e)(e=t.vnode).el=n,t=t.parent;else break}}var $r={},ei=()=>Object.create($r),ti=e=>Object.getPrototypeOf(e)===$r;function ni(e,t,n,r=!1){let i={},a=ei();e.propsDefaults=Object.create(null),ii(e,t,i,a);for(let t in e.propsOptions[0])t in i||(i[t]=void 0);n?e.props=r?i:Lt(i):e.type.props?e.props=i:e.props=a,e.attrs=a}function ri(e,t,n,r){let{props:i,attrs:a,vnode:{patchFlag:o}}=e,s=M(i),[c]=e.propsOptions,l=!1;if((r||o>0)&&!(o&16)){if(o&8){let n=e.vnode.dynamicProps;for(let r=0;r<n.length;r++){let o=n[r];if(Gr(e.emitsOptions,o))continue;let d=t[o];if(c)if(u(a,o))d!==a[o]&&(a[o]=d,l=!0);else{let t=C(o);i[t]=ai(c,s,t,d,e,!1)}else d!==a[o]&&(a[o]=d,l=!0)}}}else{ii(e,t,i,a)&&(l=!0);let r;for(let a in s)(!t||!u(t,a)&&((r=w(a))===a||!u(t,r)))&&(c?n&&(n[a]!==void 0||n[r]!==void 0)&&(i[a]=ai(c,s,a,void 0,e,!0)):delete i[a]);if(a!==s)for(let e in a)(!t||!u(t,e))&&(delete a[e],l=!0)}l&&tt(e.attrs,`set`,``)}function ii(e,n,r,i){let[a,o]=e.propsOptions,s=!1,c;if(n)for(let t in n){if(ne(t))continue;let l=n[t],d;a&&u(a,d=C(t))?!o||!o.includes(d)?r[d]=l:(c||={})[d]=l:Gr(e.emitsOptions,t)||(!(t in i)||l!==i[t])&&(i[t]=l,s=!0)}if(o){let n=M(r),i=c||t;for(let t=0;t<o.length;t++){let s=o[t];r[s]=ai(a,n,s,i[s],e,!u(i,s))}}return s}function ai(e,t,n,r,i,a){let o=e[n];if(o!=null){let e=u(o,`default`);if(e&&r===void 0){let e=o.default;if(o.type!==Function&&!o.skipFactory&&h(e)){let{propsDefaults:a}=i;if(n in a)r=a[n];else{let o=ia(i);r=a[n]=e.call(null,t),o()}}else r=e;i.ce&&i.ce._setProp(n,r)}o[0]&&(a&&!e?r=!1:o[1]&&(r===``||r===w(n))&&(r=!0))}return r}var oi=new WeakMap;function si(e,r,i=!1){let a=i?oi:r.propsCache,o=a.get(e);if(o)return o;let c=e.props,l={},f=[],p=!1;if(!h(e)){let t=e=>{p=!0;let[t,n]=si(e,r,!0);s(l,t),n&&f.push(...n)};!i&&r.mixins.length&&r.mixins.forEach(t),e.extends&&t(e.extends),e.mixins&&e.mixins.forEach(t)}if(!c&&!p)return v(e)&&a.set(e,n),n;if(d(c))for(let e=0;e<c.length;e++){let n=C(c[e]);ci(n)&&(l[n]=t)}else if(c)for(let e in c){let t=C(e);if(ci(t)){let n=c[e],r=l[t]=d(n)||h(n)?{type:n}:s({},n),i=r.type,a=!1,o=!0;if(d(i))for(let e=0;e<i.length;++e){let t=i[e],n=h(t)&&t.name;if(n===`Boolean`){a=!0;break}else n===`String`&&(o=!1)}else a=h(i)&&i.name===`Boolean`;r[0]=a,r[1]=o,(a||u(r,`default`))&&f.push(t)}}let m=[l,f];return v(e)&&a.set(e,m),m}function ci(e){return e[0]!==`$`&&!ne(e)}var li=e=>e===`_`||e===`_ctx`||e===`$stable`,ui=e=>d(e)?e.map(qi):[qi(e)],di=(e,t,n)=>{if(t._n)return t;let r=L((...e)=>ui(t(...e)),n);return r._c=!1,r},fi=(e,t,n)=>{let r=e._ctx;for(let n in e){if(li(n))continue;let i=e[n];if(h(i))t[n]=di(n,i,r);else if(i!=null){let e=ui(i);t[n]=()=>e}}},pi=(e,t)=>{let n=ui(t);e.slots.default=()=>n},mi=(e,t,n)=>{for(let r in t)(n||!li(r))&&(e[r]=t[r])},hi=(e,t,n)=>{let r=e.slots=ei();if(e.vnode.shapeFlag&32){let e=t._;e?(mi(r,t,n),n&&E(r,`_`,e,!0)):fi(t,r)}else t&&pi(e,t)},gi=(e,n,r)=>{let{vnode:i,slots:a}=e,o=!0,s=t;if(i.shapeFlag&32){let e=n._;e?r&&e===1?o=!1:mi(a,n,r):(o=!n.$stable,fi(n,a)),s=n}else n&&(pi(e,n),s={default:1});if(o)for(let e in a)!li(e)&&s[e]==null&&delete a[e]},B=Oi;function _i(e){return vi(e)}function vi(e,i){let a=de();a.__VUE__=!0;let{insert:o,remove:s,patchProp:c,createElement:l,createText:u,createComment:d,setText:f,setElementText:p,parentNode:m,nextSibling:h,setScopeId:g=r,insertStaticContent:_}=e,v=(e,t,n,r=null,i=null,a=null,o=void 0,s=null,c=!!t.dynamicChildren)=>{if(e===t)return;e&&!Bi(e,t)&&(r=xe(e),D(e,i,a,!0),e=null),t.patchFlag===-2&&(c=!1,t.dynamicChildren=null);let{type:l,ref:u,shapeFlag:d}=t;switch(l){case ki:y(e,t,n,r);break;case Ai:b(e,t,n,r);break;case ji:e??x(t,n,r,o);break;case V:se(e,t,n,r,i,a,o,s,c);break;default:d&1?te(e,t,n,r,i,a,o,s,c):d&6?T(e,t,n,r,i,a,o,s,c):(d&64||d&128)&&l.process(e,t,n,r,i,a,o,s,c,O)}u!=null&&i?qn(u,e&&e.ref,a,t||e,!t):u==null&&e&&e.ref!=null&&qn(e.ref,null,a,e,!0)},y=(e,t,n,r)=>{if(e==null)o(t.el=u(t.children),n,r);else{let n=t.el=e.el;t.children!==e.children&&f(n,t.children)}},b=(e,t,n,r)=>{e==null?o(t.el=d(t.children||``),n,r):t.el=e.el},x=(e,t,n,r)=>{[e.el,e.anchor]=_(e.children,t,n,r,e.el,e.anchor)},ee=({el:e,anchor:t},n,r)=>{let i;for(;e&&e!==t;)i=h(e),o(e,n,r),e=i;o(t,n,r)},S=({el:e,anchor:t})=>{let n;for(;e&&e!==t;)n=h(e),s(e),e=n;s(t)},te=(e,t,n,r,i,a,o,s,c)=>{if(t.type===`svg`?o=`svg`:t.type===`math`&&(o=`mathml`),e==null)re(t,n,r,i,a,o,s,c);else{let n=e.el&&e.el._isVueCE?e.el:null;try{n&&n._beginPatch(),ae(e,t,i,a,o,s,c)}finally{n&&n._endPatch()}}},re=(e,t,n,r,i,a,s,u)=>{let d,f,{props:m,shapeFlag:h,transition:g,dirs:_}=e;if(d=e.el=l(e.type,a,m&&m.is,m),h&8?p(d,e.children):h&16&&C(e.children,d,null,r,i,yi(e,a),s,u),_&&An(e,null,r,`created`),ie(d,e,e.scopeId,s,r),m){for(let e in m)e!==`value`&&!ne(e)&&c(d,e,null,m[e],a,r);`value`in m&&c(d,`value`,null,m.value,a),(f=m.onVnodeBeforeMount)&&Zi(f,r,e)}_&&An(e,null,r,`beforeMount`);let v=xi(i,g);v&&g.beforeEnter(d),o(d,t,n),((f=m&&m.onVnodeMounted)||v||_)&&B(()=>{f&&Zi(f,r,e),v&&g.enter(d),_&&An(e,null,r,`mounted`)},i)},ie=(e,t,n,r,i)=>{if(n&&g(e,n),r)for(let t=0;t<r.length;t++)g(e,r[t]);if(i){let n=i.subTree;if(t===n||Di(n.type)&&(n.ssContent===t||n.ssFallback===t)){let t=i.vnode;ie(e,t,t.scopeId,t.slotScopeIds,i.parent)}}},C=(e,t,n,r,i,a,o,s,c=0)=>{for(let l=c;l<e.length;l++)v(null,e[l]=s?Ji(e[l]):qi(e[l]),t,n,r,i,a,o,s)},ae=(e,n,r,i,a,o,s)=>{let l=n.el=e.el,{patchFlag:u,dynamicChildren:d,dirs:f}=n;u|=e.patchFlag&16;let m=e.props||t,h=n.props||t,g;if(r&&bi(r,!1),(g=h.onVnodeBeforeUpdate)&&Zi(g,r,n,e),f&&An(n,e,r,`beforeUpdate`),r&&bi(r,!0),(m.innerHTML&&h.innerHTML==null||m.textContent&&h.textContent==null)&&p(l,``),d?w(e.dynamicChildren,d,l,r,i,yi(n,a),o):s||pe(e,n,l,null,r,i,yi(n,a),o,!1),u>0){if(u&16)oe(l,m,h,r,a);else if(u&2&&m.class!==h.class&&c(l,`class`,null,h.class,a),u&4&&c(l,`style`,m.style,h.style,a),u&8){let e=n.dynamicProps;for(let t=0;t<e.length;t++){let n=e[t],i=m[n],o=h[n];(o!==i||n===`value`)&&c(l,n,i,o,a,r)}}u&1&&e.children!==n.children&&p(l,n.children)}else !s&&d==null&&oe(l,m,h,r,a);((g=h.onVnodeUpdated)||f)&&B(()=>{g&&Zi(g,r,n,e),f&&An(n,e,r,`updated`)},i)},w=(e,t,n,r,i,a,o)=>{for(let s=0;s<t.length;s++){let c=e[s],l=t[s];v(c,l,c.el&&(c.type===V||!Bi(c,l)||c.shapeFlag&198)?m(c.el):n,null,r,i,a,o,!0)}},oe=(e,n,r,i,a)=>{if(n!==r){if(n!==t)for(let t in n)!ne(t)&&!(t in r)&&c(e,t,n[t],null,a,i);for(let t in r){if(ne(t))continue;let o=r[t],s=n[t];o!==s&&t!==`value`&&c(e,t,s,o,a,i)}`value`in r&&c(e,`value`,n.value,r.value,a)}},se=(e,t,n,r,i,a,s,c,l)=>{let d=t.el=e?e.el:u(``),f=t.anchor=e?e.anchor:u(``),{patchFlag:p,dynamicChildren:m,slotScopeIds:h}=t;h&&(c=c?c.concat(h):h),e==null?(o(d,n,r),o(f,n,r),C(t.children||[],n,f,i,a,s,c,l)):p>0&&p&64&&m&&e.dynamicChildren&&e.dynamicChildren.length===m.length?(w(e.dynamicChildren,m,n,i,a,s,c),(t.key!=null||i&&t===i.subTree)&&Si(e,t,!0)):pe(e,t,n,f,i,a,s,c,l)},T=(e,t,n,r,i,a,o,s,c)=>{t.slotScopeIds=s,e==null?t.shapeFlag&512?i.ctx.activate(t,n,r,o,c):E(t,n,r,i,a,o,c):le(e,t,c)},E=(e,t,n,r,i,a,o)=>{let s=e.component=ea(e,r,i);if(Xn(e)&&(s.ctx.renderer=O),ca(s,!1,o),s.asyncDep){if(i&&i.registerDep(s,ue,o),!e.el){let r=s.subTree=G(Ai);b(null,r,t,n),e.placeholder=r.el}}else ue(s,e,t,n,i,a,o)},le=(e,t,n)=>{let r=t.component=e.component;if(Yr(e,t,n))if(r.asyncDep&&!r.asyncResolved){fe(r,t,n);return}else r.next=t,r.update();else t.el=e.el,r.vnode=t},ue=(e,t,n,r,i,a,o)=>{let s=()=>{if(e.isMounted){let{next:t,bu:n,u:r,parent:s,vnode:c}=e;{let n=wi(e);if(n){t&&(t.el=c.el,fe(e,t,o)),n.asyncDep.then(()=>{B(()=>{e.isUnmounted||l()},i)});return}}let u=t,d;bi(e,!1),t?(t.el=c.el,fe(e,t,o)):t=c,n&&ce(n),(d=t.props&&t.props.onVnodeBeforeUpdate)&&Zi(d,s,t,c),bi(e,!0);let f=Kr(e),p=e.subTree;e.subTree=f,v(p,f,m(p.el),xe(p),e,i,a),t.el=f.el,u===null&&Qr(e,f.el),r&&B(r,i),(d=t.props&&t.props.onVnodeUpdated)&&B(()=>Zi(d,s,t,c),i)}else{let o,{el:s,props:c}=t,{bm:l,m:u,parent:d,root:f,type:p}=e,m=Yn(t);if(bi(e,!1),l&&ce(l),!m&&(o=c&&c.onVnodeBeforeMount)&&Zi(o,d,t),bi(e,!0),s&&Te){let t=()=>{e.subTree=Kr(e),Te(s,e.subTree,e,i,null)};m&&p.__asyncHydrate?p.__asyncHydrate(s,e,t):t()}else{f.ce&&f.ce._hasShadowRoot()&&f.ce._injectChildStyle(p,e.parent?e.parent.type:void 0);let o=e.subTree=Kr(e);v(null,o,n,r,e,i,a),t.el=o.el}if(u&&B(u,i),!m&&(o=c&&c.onVnodeMounted)){let e=t;B(()=>Zi(o,d,e),i)}(t.shapeFlag&256||d&&Yn(d.vnode)&&d.vnode.shapeFlag&256)&&e.a&&B(e.a,i),e.isMounted=!0,t=n=r=null}};e.scope.on();let c=e.effect=new ke(s);e.scope.off();let l=e.update=c.run.bind(c),u=e.job=c.runIfDirty.bind(c);u.i=e,u.id=e.uid,c.scheduler=()=>bn(u),bi(e,!0),l()},fe=(e,t,n)=>{t.component=e;let r=e.vnode.props;e.vnode=t,e.next=null,ri(e,t.props,r,n),gi(e,t.children,n),We(),Cn(e),Ge()},pe=(e,t,n,r,i,a,o,s,c=!1)=>{let l=e&&e.children,u=e?e.shapeFlag:0,d=t.children,{patchFlag:f,shapeFlag:m}=t;if(f>0){if(f&128){he(l,d,n,r,i,a,o,s,c);return}else if(f&256){me(l,d,n,r,i,a,o,s,c);return}}m&8?(u&16&&be(l,i,a),d!==l&&p(n,d)):u&16?m&16?he(l,d,n,r,i,a,o,s,c):be(l,i,a,!0):(u&8&&p(n,``),m&16&&C(d,n,r,i,a,o,s,c))},me=(e,t,r,i,a,o,s,c,l)=>{e||=n,t||=n;let u=e.length,d=t.length,f=Math.min(u,d),p;for(p=0;p<f;p++){let n=t[p]=l?Ji(t[p]):qi(t[p]);v(e[p],n,r,null,a,o,s,c,l)}u>d?be(e,a,o,!0,!1,f):C(t,r,i,a,o,s,c,l,f)},he=(e,t,r,i,a,o,s,c,l)=>{let u=0,d=t.length,f=e.length-1,p=d-1;for(;u<=f&&u<=p;){let n=e[u],i=t[u]=l?Ji(t[u]):qi(t[u]);if(Bi(n,i))v(n,i,r,null,a,o,s,c,l);else break;u++}for(;u<=f&&u<=p;){let n=e[f],i=t[p]=l?Ji(t[p]):qi(t[p]);if(Bi(n,i))v(n,i,r,null,a,o,s,c,l);else break;f--,p--}if(u>f){if(u<=p){let e=p+1,n=e<d?t[e].el:i;for(;u<=p;)v(null,t[u]=l?Ji(t[u]):qi(t[u]),r,n,a,o,s,c,l),u++}}else if(u>p)for(;u<=f;)D(e[u],a,o,!0),u++;else{let m=u,h=u,g=new Map;for(u=h;u<=p;u++){let e=t[u]=l?Ji(t[u]):qi(t[u]);e.key!=null&&g.set(e.key,u)}let _,y=0,b=p-h+1,x=!1,ee=0,S=Array(b);for(u=0;u<b;u++)S[u]=0;for(u=m;u<=f;u++){let n=e[u];if(y>=b){D(n,a,o,!0);continue}let i;if(n.key!=null)i=g.get(n.key);else for(_=h;_<=p;_++)if(S[_-h]===0&&Bi(n,t[_])){i=_;break}i===void 0?D(n,a,o,!0):(S[i-h]=u+1,i>=ee?ee=i:x=!0,v(n,t[i],r,null,a,o,s,c,l),y++)}let te=x?Ci(S):n;for(_=te.length-1,u=b-1;u>=0;u--){let e=h+u,n=t[e],f=t[e+1],p=e+1<d?f.el||Ei(f):i;S[u]===0?v(null,n,r,p,a,o,s,c,l):x&&(_<0||u!==te[_]?ge(n,r,p,2):_--)}}},ge=(e,t,n,r,i=null)=>{let{el:a,type:c,transition:l,children:u,shapeFlag:d}=e;if(d&6){ge(e.component.subTree,t,n,r);return}if(d&128){e.suspense.move(t,n,r);return}if(d&64){c.move(e,t,n,O);return}if(c===V){o(a,t,n);for(let e=0;e<u.length;e++)ge(u[e],t,n,r);o(e.anchor,t,n);return}if(c===ji){ee(e,t,n);return}if(r!==2&&d&1&&l)if(r===0)l.beforeEnter(a),o(a,t,n),B(()=>l.enter(a),i);else{let{leave:r,delayLeave:i,afterLeave:c}=l,u=()=>{e.ctx.isUnmounted?s(a):o(a,t,n)},d=()=>{a._isLeaving&&a[Vn](!0),r(a,()=>{u(),c&&c()})};i?i(a,u,d):d()}else o(a,t,n)},D=(e,t,n,r=!1,i=!1)=>{let{type:a,props:o,ref:s,children:c,dynamicChildren:l,shapeFlag:u,patchFlag:d,dirs:f,cacheIndex:p}=e;if(d===-2&&(i=!1),s!=null&&(We(),qn(s,null,n,e,!0),Ge()),p!=null&&(t.renderCache[p]=void 0),u&256){t.ctx.deactivate(e);return}let m=u&1&&f,h=!Yn(e),g;if(h&&(g=o&&o.onVnodeBeforeUnmount)&&Zi(g,t,e),u&6)ye(e.component,n,r);else{if(u&128){e.suspense.unmount(n,r);return}m&&An(e,null,t,`beforeUnmount`),u&64?e.type.remove(e,t,n,O,r):l&&!l.hasOnce&&(a!==V||d>0&&d&64)?be(l,t,n,!1,!0):(a===V&&d&384||!i&&u&16)&&be(c,t,n),r&&_e(e)}(h&&(g=o&&o.onVnodeUnmounted)||m)&&B(()=>{g&&Zi(g,t,e),m&&An(e,null,t,`unmounted`)},n)},_e=e=>{let{type:t,el:n,anchor:r,transition:i}=e;if(t===V){ve(n,r);return}if(t===ji){S(e);return}let a=()=>{s(n),i&&!i.persisted&&i.afterLeave&&i.afterLeave()};if(e.shapeFlag&1&&i&&!i.persisted){let{leave:t,delayLeave:r}=i,o=()=>t(n,a);r?r(e.el,a,o):o()}else a()},ve=(e,t)=>{let n;for(;e!==t;)n=h(e),s(e),e=n;s(t)},ye=(e,t,n)=>{let{bum:r,scope:i,job:a,subTree:o,um:s,m:c,a:l}=e;Ti(c),Ti(l),r&&ce(r),i.stop(),a&&(a.flags|=8,D(o,e,t,n)),s&&B(s,t),B(()=>{e.isUnmounted=!0},t)},be=(e,t,n,r=!1,i=!1,a=0)=>{for(let o=a;o<e.length;o++)D(e[o],t,n,r,i)},xe=e=>{if(e.shapeFlag&6)return xe(e.component.subTree);if(e.shapeFlag&128)return e.suspense.next();let t=h(e.anchor||e.el),n=t&&t[zn];return n?h(n):t},Se=!1,Ce=(e,t,n)=>{let r;e==null?t._vnode&&(D(t._vnode,null,null,!0),r=t._vnode.component):v(t._vnode||null,e,t,null,null,null,n),t._vnode=e,Se||=(Se=!0,Cn(r),wn(),!1)},O={p:v,um:D,m:ge,r:_e,mt:E,mc:C,pc:pe,pbc:w,n:xe,o:e},we,Te;return i&&([we,Te]=i(O)),{render:Ce,hydrate:we,createApp:zr(Ce,we)}}function yi({type:e,props:t},n){return n===`svg`&&e===`foreignObject`||n===`mathml`&&e===`annotation-xml`&&t&&t.encoding&&t.encoding.includes(`html`)?void 0:n}function bi({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function xi(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function Si(e,t,n=!1){let r=e.children,i=t.children;if(d(r)&&d(i))for(let e=0;e<r.length;e++){let t=r[e],a=i[e];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=i[e]=Ji(i[e]),a.el=t.el),!n&&a.patchFlag!==-2&&Si(t,a)),a.type===ki&&(a.patchFlag===-1&&(a=i[e]=Ji(a)),a.el=t.el),a.type===Ai&&!a.el&&(a.el=t.el)}}function Ci(e){let t=e.slice(),n=[0],r,i,a,o,s,c=e.length;for(r=0;r<c;r++){let c=e[r];if(c!==0){if(i=n[n.length-1],e[i]<c){t[r]=i,n.push(r);continue}for(a=0,o=n.length-1;a<o;)s=a+o>>1,e[n[s]]<c?a=s+1:o=s;c<e[n[a]]&&(a>0&&(t[r]=n[a-1]),n[a]=r)}}for(a=n.length,o=n[a-1];a-- >0;)n[a]=o,o=t[o];return n}function wi(e){let t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:wi(t)}function Ti(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function Ei(e){if(e.placeholder)return e.placeholder;let t=e.component;return t?Ei(t.subTree):null}var Di=e=>e.__isSuspense;function Oi(e,t){t&&t.pendingBranch?d(e)?t.effects.push(...e):t.effects.push(e):Sn(e)}var V=Symbol.for(`v-fgt`),ki=Symbol.for(`v-txt`),Ai=Symbol.for(`v-cmt`),ji=Symbol.for(`v-stc`),Mi=[],Ni=null;function H(e=!1){Mi.push(Ni=e?null:[])}function Pi(){Mi.pop(),Ni=Mi[Mi.length-1]||null}var Fi=1;function Ii(e,t=!1){Fi+=e,e<0&&Ni&&t&&(Ni.hasOnce=!0)}function Li(e){return e.dynamicChildren=Fi>0?Ni||n:null,Pi(),Fi>0&&Ni&&Ni.push(e),e}function U(e,t,n,r,i,a){return Li(W(e,t,n,r,i,a,!0))}function Ri(e,t,n,r,i){return Li(G(e,t,n,r,i,!0))}function zi(e){return e?e.__v_isVNode===!0:!1}function Bi(e,t){return e.type===t.type&&e.key===t.key}var Vi=({key:e})=>e??null,Hi=({ref:e,ref_key:t,ref_for:n})=>(typeof e==`number`&&(e=``+e),e==null?null:g(e)||N(e)||h(e)?{i:I,r:e,k:t,f:!!n}:e);function W(e,t=null,n=null,r=0,i=null,a=e===V?0:1,o=!1,s=!1){let c={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&Vi(t),ref:t&&Hi(t),scopeId:Dn,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:a,patchFlag:r,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:I};return s?(Yi(c,n),a&128&&e.normalize(c)):n&&(c.shapeFlag|=g(n)?8:16),Fi>0&&!o&&Ni&&(c.patchFlag>0||a&6)&&c.patchFlag!==32&&Ni.push(c),c}var G=Ui;function Ui(e,t=null,n=null,r=0,i=null,a=!1){if((!e||e===hr)&&(e=Ai),zi(e)){let r=Gi(e,t,!0);return n&&Yi(r,n),Fi>0&&!a&&Ni&&(r.shapeFlag&6?Ni[Ni.indexOf(e)]=r:Ni.push(r)),r.patchFlag=-2,r}if(va(e)&&(e=e.__vccOpts),t){t=Wi(t);let{class:e,style:n}=t;e&&!g(e)&&(t.class=D(e)),v(n)&&(Ut(n)&&!d(n)&&(n=s({},n)),t.style=fe(n))}let o=g(e)?1:Di(e)?128:Bn(e)?64:v(e)?4:h(e)?2:0;return W(e,t,n,r,i,o,a,!0)}function Wi(e){return e?Ut(e)||ti(e)?s({},e):e:null}function Gi(e,t,n=!1,r=!1){let{props:i,ref:a,patchFlag:o,children:s,transition:c}=e,l=t?Xi(i||{},t):i,u={__v_isVNode:!0,__v_skip:!0,type:e.type,props:l,key:l&&Vi(l),ref:t&&t.ref?n&&a?d(a)?a.concat(Hi(t)):[a,Hi(t)]:Hi(t):a,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:s,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==V?o===-1?16:o|16:o,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:c,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&Gi(e.ssContent),ssFallback:e.ssFallback&&Gi(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce};return c&&r&&Hn(u,c.clone(u)),u}function K(e=` `,t=0){return G(ki,null,e,t)}function Ki(e,t){let n=G(ji,null,e);return n.staticCount=t,n}function q(e=``,t=!1){return t?(H(),Ri(Ai,null,e)):G(Ai,null,e)}function qi(e){return e==null||typeof e==`boolean`?G(Ai):d(e)?G(V,null,e.slice()):zi(e)?Ji(e):G(ki,null,String(e))}function Ji(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:Gi(e)}function Yi(e,t){let n=0,{shapeFlag:r}=e;if(t==null)t=null;else if(d(t))n=16;else if(typeof t==`object`)if(r&65){let n=t.default;n&&(n._c&&(n._d=!1),Yi(e,n()),n._c&&(n._d=!0));return}else{n=32;let r=t._;!r&&!ti(t)?t._ctx=I:r===3&&I&&(I.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else h(t)?(t={default:t,_ctx:I},n=32):(t=String(t),r&64?(n=16,t=[K(t)]):n=8);e.children=t,e.shapeFlag|=n}function Xi(...e){let t={};for(let n=0;n<e.length;n++){let r=e[n];for(let e in r)if(e===`class`)t.class!==r.class&&(t.class=D([t.class,r.class]));else if(e===`style`)t.style=fe([t.style,r.style]);else if(a(e)){let n=t[e],i=r[e];i&&n!==i&&!(d(n)&&n.includes(i))&&(t[e]=n?[].concat(n,i):i)}else e!==``&&(t[e]=r[e])}return t}function Zi(e,t,n,r=null){ln(e,t,7,[n,r])}var Qi=Lr(),$i=0;function ea(e,n,r){let i=e.type,a=(n?n.appContext:e.appContext)||Qi,o={uid:$i++,vnode:e,type:i,parent:n,appContext:a,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Ee(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:n?n.provides:Object.create(a.provides),ids:n?n.ids:[``,0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:si(i,a),emitsOptions:Wr(i,a),emit:null,emitted:null,propsDefaults:t,inheritAttrs:i.inheritAttrs,ctx:t,data:t,props:t,attrs:t,slots:t,refs:t,setupState:t,setupContext:null,suspense:r,suspenseId:r?r.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return o.ctx={_:o},o.root=n?n.root:o,o.emit=Hr.bind(null,o),e.ce&&e.ce(o),o}var J=null,ta=()=>J||I,na,ra;{let e=de(),t=(t,n)=>{let r;return(r=e[t])||(r=e[t]=[]),r.push(n),e=>{r.length>1?r.forEach(t=>t(e)):r[0](e)}};na=t(`__VUE_INSTANCE_SETTERS__`,e=>J=e),ra=t(`__VUE_SSR_SETTERS__`,e=>sa=e)}var ia=e=>{let t=J;return na(e),e.scope.on(),()=>{e.scope.off(),na(t)}},aa=()=>{J&&J.scope.off(),na(null)};function oa(e){return e.vnode.shapeFlag&4}var sa=!1;function ca(e,t=!1,n=!1){t&&ra(t);let{props:r,children:i}=e.vnode,a=oa(e);ni(e,r,a,t),hi(e,i,n||t);let o=a?la(e,t):void 0;return t&&ra(!1),o}function la(e,t){let n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,xr);let{setup:r}=n;if(r){We();let n=e.setupContext=r.length>1?ha(e):null,i=ia(e),a=cn(r,e,0,[e.props,n]),o=y(a);if(Ge(),i(),(o||e.sp)&&!Yn(e)&&Wn(e),o){if(a.then(aa,aa),t)return a.then(n=>{ua(e,n,t)}).catch(t=>{un(t,e,0)});e.asyncDep=a}else ua(e,a,t)}else pa(e,t)}function ua(e,t,n){h(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:v(t)&&(e.setupState=Qt(t)),pa(e,n)}var da,fa;function pa(e,t,n){let i=e.type;if(!e.render){if(!t&&da&&!i.render){let t=i.template||Or(e).template;if(t){let{isCustomElement:n,compilerOptions:r}=e.appContext.config,{delimiters:a,compilerOptions:o}=i;i.render=da(t,s(s({isCustomElement:n,delimiters:a},r),o))}}e.render=i.render||r,fa&&fa(e)}{let t=ia(e);We();try{wr(e)}finally{Ge(),t()}}}var ma={get(e,t){return j(e,`get`,``),e[t]}};function ha(e){return{attrs:new Proxy(e.attrs,ma),slots:e.slots,emit:e.emit,expose:t=>{e.exposed=t||{}}}}function ga(e){return e.exposed?e.exposeProxy||=new Proxy(Qt(Wt(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in yr)return yr[n](e)},has(e,t){return t in e||t in yr}}):e.proxy}function _a(e,t=!0){return h(e)?e.displayName||e.name:e.name||t&&e.__name}function va(e){return h(e)&&`__vccOpts`in e}var Y=(e,t)=>en(e,t,sa);function ya(e,t,n){try{Ii(-1);let r=arguments.length;return r===2?v(t)&&!d(t)?zi(t)?G(e,null,[t]):G(e,t):G(e,null,t):(r>3?n=Array.prototype.slice.call(arguments,2):r===3&&zi(n)&&(n=[n]),G(e,t,n))}finally{Ii(1)}}var ba=`3.5.30`,xa=void 0,Sa=typeof window<`u`&&window.trustedTypes;if(Sa)try{xa=Sa.createPolicy(`vue`,{createHTML:e=>e})}catch{}var Ca=xa?e=>xa.createHTML(e):e=>e,wa=`http://www.w3.org/2000/svg`,Ta=`http://www.w3.org/1998/Math/MathML`,Ea=typeof document<`u`?document:null,Da=Ea&&Ea.createElement(`template`),Oa={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{let t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,r)=>{let i=t===`svg`?Ea.createElementNS(wa,e):t===`mathml`?Ea.createElementNS(Ta,e):n?Ea.createElement(e,{is:n}):Ea.createElement(e);return e===`select`&&r&&r.multiple!=null&&i.setAttribute(`multiple`,r.multiple),i},createText:e=>Ea.createTextNode(e),createComment:e=>Ea.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>Ea.querySelector(e),setScopeId(e,t){e.setAttribute(t,``)},insertStaticContent(e,t,n,r,i,a){let o=n?n.previousSibling:t.lastChild;if(i&&(i===a||i.nextSibling))for(;t.insertBefore(i.cloneNode(!0),n),!(i===a||!(i=i.nextSibling)););else{Da.innerHTML=Ca(r===`svg`?`<svg>${e}</svg>`:r===`mathml`?`<math>${e}</math>`:e);let i=Da.content;if(r===`svg`||r===`mathml`){let e=i.firstChild;for(;e.firstChild;)i.appendChild(e.firstChild);i.removeChild(e)}t.insertBefore(i,n)}return[o?o.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},ka=Symbol(`_vtc`);function Aa(e,t,n){let r=e[ka];r&&(t=(t?[t,...r]:[...r]).join(` `)),t==null?e.removeAttribute(`class`):n?e.setAttribute(`class`,t):e.className=t}var ja=Symbol(`_vod`),Ma=Symbol(`_vsh`),Na=Symbol(``),Pa=/(?:^|;)\s*display\s*:/;function Fa(e,t,n){let r=e.style,i=g(n),a=!1;if(n&&!i){if(t)if(g(t))for(let e of t.split(`;`)){let t=e.slice(0,e.indexOf(`:`)).trim();n[t]??La(r,t,``)}else for(let e in t)n[e]??La(r,e,``);for(let e in n)e===`display`&&(a=!0),La(r,e,n[e])}else if(i){if(t!==n){let e=r[Na];e&&(n+=`;`+e),r.cssText=n,a=Pa.test(n)}}else t&&e.removeAttribute(`style`);ja in e&&(e[ja]=a?r.display:``,e[Ma]&&(r.display=`none`))}var Ia=/\s*!important$/;function La(e,t,n){if(d(n))n.forEach(n=>La(e,t,n));else if(n??=``,t.startsWith(`--`))e.setProperty(t,n);else{let r=Ba(e,t);Ia.test(n)?e.setProperty(w(r),n.replace(Ia,``),`important`):e[r]=n}}var Ra=[`Webkit`,`Moz`,`ms`],za={};function Ba(e,t){let n=za[t];if(n)return n;let r=C(t);if(r!==`filter`&&r in e)return za[t]=r;r=oe(r);for(let n=0;n<Ra.length;n++){let i=Ra[n]+r;if(i in e)return za[t]=i}return t}var Va=`http://www.w3.org/1999/xlink`;function Ha(e,t,n,r,i,a=ve(t)){r&&t.startsWith(`xlink:`)?n==null?e.removeAttributeNS(Va,t.slice(6,t.length)):e.setAttributeNS(Va,t,n):n==null||a&&!ye(n)?e.removeAttribute(t):e.setAttribute(t,a?``:_(n)?String(n):n)}function Ua(e,t,n,r,i){if(t===`innerHTML`||t===`textContent`){n!=null&&(e[t]=t===`innerHTML`?Ca(n):n);return}let a=e.tagName;if(t===`value`&&a!==`PROGRESS`&&!a.includes(`-`)){let r=a===`OPTION`?e.getAttribute(`value`)||``:e.value,i=n==null?e.type===`checkbox`?`on`:``:String(n);(r!==i||!(`_value`in e))&&(e.value=i),n??e.removeAttribute(t),e._value=n;return}let o=!1;if(n===``||n==null){let r=typeof e[t];r===`boolean`?n=ye(n):n==null&&r===`string`?(n=``,o=!0):r===`number`&&(n=0,o=!0)}try{e[t]=n}catch{}o&&e.removeAttribute(i||t)}function Wa(e,t,n,r){e.addEventListener(t,n,r)}function Ga(e,t,n,r){e.removeEventListener(t,n,r)}var Ka=Symbol(`_vei`);function qa(e,t,n,r,i=null){let a=e[Ka]||(e[Ka]={}),o=a[t];if(r&&o)o.value=r;else{let[n,s]=Ya(t);r?Wa(e,n,a[t]=$a(r,i),s):o&&(Ga(e,n,o,s),a[t]=void 0)}}var Ja=/(?:Once|Passive|Capture)$/;function Ya(e){let t;if(Ja.test(e)){t={};let n;for(;n=e.match(Ja);)e=e.slice(0,e.length-n[0].length),t[n[0].toLowerCase()]=!0}return[e[2]===`:`?e.slice(3):w(e.slice(2)),t]}var Xa=0,Za=Promise.resolve(),Qa=()=>Xa||=(Za.then(()=>Xa=0),Date.now());function $a(e,t){let n=e=>{if(!e._vts)e._vts=Date.now();else if(e._vts<=n.attached)return;ln(eo(e,n.value),t,5,[e])};return n.value=e,n.attached=Qa(),n}function eo(e,t){if(d(t)){let n=e.stopImmediatePropagation;return e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0},t.map(e=>t=>!t._stopped&&e&&e(t))}else return t}var to=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,no=(e,t,n,r,i,s)=>{let c=i===`svg`;t===`class`?Aa(e,r,c):t===`style`?Fa(e,n,r):a(t)?o(t)||qa(e,t,n,r,s):(t[0]===`.`?(t=t.slice(1),!0):t[0]===`^`?(t=t.slice(1),!1):ro(e,t,r,c))?(Ua(e,t,r),!e.tagName.includes(`-`)&&(t===`value`||t===`checked`||t===`selected`)&&Ha(e,t,r,c,s,t!==`value`)):e._isVueCE&&(io(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!g(r)))?Ua(e,C(t),r,s,t):(t===`true-value`?e._trueValue=r:t===`false-value`&&(e._falseValue=r),Ha(e,t,r,c))};function ro(e,t,n,r){if(r)return!!(t===`innerHTML`||t===`textContent`||t in e&&to(t)&&h(n));if(t===`spellcheck`||t===`draggable`||t===`translate`||t===`autocorrect`||t===`sandbox`&&e.tagName===`IFRAME`||t===`form`||t===`list`&&e.tagName===`INPUT`||t===`type`&&e.tagName===`TEXTAREA`)return!1;if(t===`width`||t===`height`){let t=e.tagName;if(t===`IMG`||t===`VIDEO`||t===`CANVAS`||t===`SOURCE`)return!1}return to(t)&&g(n)?!1:t in e}function io(e,t){let n=e._def.props;if(!n)return!1;let r=C(t);return Array.isArray(n)?n.some(e=>C(e)===r):Object.keys(n).some(e=>C(e)===r)}var ao=e=>{let t=e.props[`onUpdate:modelValue`]||!1;return d(t)?e=>ce(t,e):t};function oo(e){e.target.composing=!0}function so(e){let t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event(`input`)))}var co=Symbol(`_assign`);function lo(e,t,n){return t&&(e=e.trim()),n&&(e=le(e)),e}var uo={created(e,{modifiers:{lazy:t,trim:n,number:r}},i){e[co]=ao(i);let a=r||i.props&&i.props.type===`number`;Wa(e,t?`change`:`input`,t=>{t.target.composing||e[co](lo(e.value,n,a))}),(n||a)&&Wa(e,`change`,()=>{e.value=lo(e.value,n,a)}),t||(Wa(e,`compositionstart`,oo),Wa(e,`compositionend`,so),Wa(e,`change`,so))},mounted(e,{value:t}){e.value=t??``},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:r,trim:i,number:a}},o){if(e[co]=ao(o),e.composing)return;let s=(a||e.type===`number`)&&!/^0\d/.test(e.value)?le(e.value):e.value,c=t??``;s!==c&&(document.activeElement===e&&e.type!==`range`&&(r&&t===n||i&&e.value.trim()===c)||(e.value=c))}},fo={deep:!0,created(e,{value:t,modifiers:{number:n}},r){let i=p(t);Wa(e,`change`,()=>{let t=Array.prototype.filter.call(e.options,e=>e.selected).map(e=>n?le(mo(e)):mo(e));e[co](e.multiple?i?new Set(t):t:t[0]),e._assigning=!0,vn(()=>{e._assigning=!1})}),e[co]=ao(r)},mounted(e,{value:t}){po(e,t)},beforeUpdate(e,t,n){e[co]=ao(n)},updated(e,{value:t}){e._assigning||po(e,t)}};function po(e,t){let n=e.multiple,r=d(t);if(!(n&&!r&&!p(t))){for(let i=0,a=e.options.length;i<a;i++){let a=e.options[i],o=mo(a);if(n)if(r){let e=typeof o;e===`string`||e===`number`?a.selected=t.some(e=>String(e)===String(o)):a.selected=Se(t,o)>-1}else a.selected=t.has(o);else if(xe(mo(a),t)){e.selectedIndex!==i&&(e.selectedIndex=i);return}}!n&&e.selectedIndex!==-1&&(e.selectedIndex=-1)}}function mo(e){return`_value`in e?e._value:e.value}var ho=[`ctrl`,`shift`,`alt`,`meta`],go={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>`button`in e&&e.button!==0,middle:e=>`button`in e&&e.button!==1,right:e=>`button`in e&&e.button!==2,exact:(e,t)=>ho.some(n=>e[`${n}Key`]&&!t.includes(n))},_o=(e,t)=>{if(!e)return e;let n=e._withMods||={},r=t.join(`.`);return n[r]||(n[r]=((n,...r)=>{for(let e=0;e<t.length;e++){let r=go[t[e]];if(r&&r(n,t))return}return e(n,...r)}))},vo=s({patchProp:no},Oa),yo;function bo(){return yo||=_i(vo)}var xo=((...e)=>{let t=bo().createApp(...e),{mount:n}=t;return t.mount=e=>{let r=Co(e);if(!r)return;let i=t._component;!h(i)&&!i.render&&!i.template&&(i.template=r.innerHTML),r.nodeType===1&&(r.textContent=``);let a=n(r,!1,So(r));return r instanceof Element&&(r.removeAttribute(`v-cloak`),r.setAttribute(`data-v-app`,``)),a},t});function So(e){if(e instanceof SVGElement)return`svg`;if(typeof MathMLElement==`function`&&e instanceof MathMLElement)return`mathml`}function Co(e){return g(e)?document.querySelector(e):e}var wo={class:`site-shell`},To={class:`site-header`},Eo={class:`container nav-wrap`},Do={class:`nav`},Oo={class:`container page-main`},ko={class:`site-footer`},Ao={class:`container footer-inner`},jo={__name:`App`,setup(e){let t=new Date().getFullYear();return(e,n)=>{let r=mr(`RouterLink`),i=mr(`RouterView`);return H(),U(`div`,wo,[W(`header`,To,[W(`div`,Eo,[G(r,{class:`brand`,to:`/`},{default:L(()=>[...n[0]||=[K(`Your Learning Space`,-1)]]),_:1}),W(`nav`,Do,[G(r,{to:`/`},{default:L(()=>[...n[1]||=[K(`Home`,-1)]]),_:1}),G(r,{to:`/notes`},{default:L(()=>[...n[2]||=[K(`Writing`,-1)]]),_:1}),G(r,{to:`/projects`},{default:L(()=>[...n[3]||=[K(`Projects`,-1)]]),_:1}),G(r,{to:`/categories`},{default:L(()=>[...n[4]||=[K(`Topics`,-1)]]),_:1}),G(r,{to:`/about`},{default:L(()=>[...n[5]||=[K(`Workflow`,-1)]]),_:1})])])]),W(`main`,Oo,[G(i)]),W(`footer`,ko,[W(`div`,Ao,[W(`p`,null,`© `+O(P(t))+` Your Learning Space`,1),n[6]||=W(`p`,null,`Public writing in Markdown, private notes outside the public build.`,-1)])])])}}},Mo=typeof document<`u`;function No(e){return typeof e==`object`||`displayName`in e||`props`in e||`__vccOpts`in e}function Po(e){return e.__esModule||e[Symbol.toStringTag]===`Module`||e.default&&No(e.default)}var X=Object.assign;function Fo(e,t){let n={};for(let r in t){let i=t[r];n[r]=Lo(i)?i.map(e):e(i)}return n}var Io=()=>{},Lo=Array.isArray;function Ro(e,t){let n={};for(let r in e)n[r]=r in t?t[r]:e[r];return n}var zo=/#/g,Bo=/&/g,Vo=/\//g,Ho=/=/g,Uo=/\?/g,Wo=/\+/g,Go=/%5B/g,Ko=/%5D/g,qo=/%5E/g,Jo=/%60/g,Yo=/%7B/g,Xo=/%7C/g,Zo=/%7D/g,Qo=/%20/g;function $o(e){return e==null?``:encodeURI(``+e).replace(Xo,`|`).replace(Go,`[`).replace(Ko,`]`)}function es(e){return $o(e).replace(Yo,`{`).replace(Zo,`}`).replace(qo,`^`)}function ts(e){return $o(e).replace(Wo,`%2B`).replace(Qo,`+`).replace(zo,`%23`).replace(Bo,`%26`).replace(Jo,"`").replace(Yo,`{`).replace(Zo,`}`).replace(qo,`^`)}function ns(e){return ts(e).replace(Ho,`%3D`)}function rs(e){return $o(e).replace(zo,`%23`).replace(Uo,`%3F`)}function is(e){return rs(e).replace(Vo,`%2F`)}function as(e){if(e==null)return null;try{return decodeURIComponent(``+e)}catch{}return``+e}var os=/\/$/,ss=e=>e.replace(os,``);function cs(e,t,n=`/`){let r,i={},a=``,o=``,s=t.indexOf(`#`),c=t.indexOf(`?`);return c=s>=0&&c>s?-1:c,c>=0&&(r=t.slice(0,c),a=t.slice(c,s>0?s:t.length),i=e(a.slice(1))),s>=0&&(r||=t.slice(0,s),o=t.slice(s,t.length)),r=gs(r??t,n),{fullPath:r+a+o,path:r,query:i,hash:as(o)}}function ls(e,t){let n=t.query?e(t.query):``;return t.path+(n&&`?`)+n+(t.hash||``)}function us(e,t){return!t||!e.toLowerCase().startsWith(t.toLowerCase())?e:e.slice(t.length)||`/`}function ds(e,t,n){let r=t.matched.length-1,i=n.matched.length-1;return r>-1&&r===i&&fs(t.matched[r],n.matched[i])&&ps(t.params,n.params)&&e(t.query)===e(n.query)&&t.hash===n.hash}function fs(e,t){return(e.aliasOf||e)===(t.aliasOf||t)}function ps(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(var n in e)if(!ms(e[n],t[n]))return!1;return!0}function ms(e,t){return Lo(e)?hs(e,t):Lo(t)?hs(t,e):e?.valueOf()===t?.valueOf()}function hs(e,t){return Lo(t)?e.length===t.length&&e.every((e,n)=>e===t[n]):e.length===1&&e[0]===t}function gs(e,t){if(e.startsWith(`/`))return e;if(!e)return t;let n=t.split(`/`),r=e.split(`/`),i=r[r.length-1];(i===`..`||i===`.`)&&r.push(``);let a=n.length-1,o,s;for(o=0;o<r.length;o++)if(s=r[o],s!==`.`)if(s===`..`)a>1&&a--;else break;return n.slice(0,a).join(`/`)+`/`+r.slice(o).join(`/`)}var _s={path:`/`,name:void 0,params:{},query:{},hash:``,fullPath:`/`,matched:[],meta:{},redirectedFrom:void 0},vs=function(e){return e.pop=`pop`,e.push=`push`,e}({}),ys=function(e){return e.back=`back`,e.forward=`forward`,e.unknown=``,e}({});function bs(e){if(!e)if(Mo){let t=document.querySelector(`base`);e=t&&t.getAttribute(`href`)||`/`,e=e.replace(/^\w+:\/\/[^\/]+/,``)}else e=`/`;return e[0]!==`/`&&e[0]!==`#`&&(e=`/`+e),ss(e)}var xs=/^[^#]+#/;function Ss(e,t){return e.replace(xs,`#`)+t}function Cs(e,t){let n=document.documentElement.getBoundingClientRect(),r=e.getBoundingClientRect();return{behavior:t.behavior,left:r.left-n.left-(t.left||0),top:r.top-n.top-(t.top||0)}}var ws=()=>({left:window.scrollX,top:window.scrollY});function Ts(e){let t;if(`el`in e){let n=e.el,r=typeof n==`string`&&n.startsWith(`#`),i=typeof n==`string`?r?document.getElementById(n.slice(1)):document.querySelector(n):n;if(!i)return;t=Cs(i,e)}else t=e;`scrollBehavior`in document.documentElement.style?window.scrollTo(t):window.scrollTo(t.left==null?window.scrollX:t.left,t.top==null?window.scrollY:t.top)}function Es(e,t){return(history.state?history.state.position-t:-1)+e}var Ds=new Map;function Os(e,t){Ds.set(e,t)}function ks(e){let t=Ds.get(e);return Ds.delete(e),t}function As(e){return typeof e==`string`||e&&typeof e==`object`}function js(e){return typeof e==`string`||typeof e==`symbol`}var Z=function(e){return e[e.MATCHER_NOT_FOUND=1]=`MATCHER_NOT_FOUND`,e[e.NAVIGATION_GUARD_REDIRECT=2]=`NAVIGATION_GUARD_REDIRECT`,e[e.NAVIGATION_ABORTED=4]=`NAVIGATION_ABORTED`,e[e.NAVIGATION_CANCELLED=8]=`NAVIGATION_CANCELLED`,e[e.NAVIGATION_DUPLICATED=16]=`NAVIGATION_DUPLICATED`,e}({}),Ms=Symbol(``);Z.MATCHER_NOT_FOUND,Z.NAVIGATION_GUARD_REDIRECT,Z.NAVIGATION_ABORTED,Z.NAVIGATION_CANCELLED,Z.NAVIGATION_DUPLICATED;function Ns(e,t){return X(Error(),{type:e,[Ms]:!0},t)}function Ps(e,t){return e instanceof Error&&Ms in e&&(t==null||!!(e.type&t))}function Fs(e){let t={};if(e===``||e===`?`)return t;let n=(e[0]===`?`?e.slice(1):e).split(`&`);for(let e=0;e<n.length;++e){let r=n[e].replace(Wo,` `),i=r.indexOf(`=`),a=as(i<0?r:r.slice(0,i)),o=i<0?null:as(r.slice(i+1));if(a in t){let e=t[a];Lo(e)||(e=t[a]=[e]),e.push(o)}else t[a]=o}return t}function Is(e){let t=``;for(let n in e){let r=e[n];if(n=ns(n),r==null){r!==void 0&&(t+=(t.length?`&`:``)+n);continue}(Lo(r)?r.map(e=>e&&ts(e)):[r&&ts(r)]).forEach(e=>{e!==void 0&&(t+=(t.length?`&`:``)+n,e!=null&&(t+=`=`+e))})}return t}function Ls(e){let t={};for(let n in e){let r=e[n];r!==void 0&&(t[n]=Lo(r)?r.map(e=>e==null?null:``+e):r==null?r:``+r)}return t}var Rs=Symbol(``),zs=Symbol(``),Bs=Symbol(``),Vs=Symbol(``),Hs=Symbol(``);function Us(){let e=[];function t(t){return e.push(t),()=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)}}function n(){e=[]}return{add:t,list:()=>e.slice(),reset:n}}function Ws(e,t,n,r,i,a=e=>e()){let o=r&&(r.enterCallbacks[i]=r.enterCallbacks[i]||[]);return()=>new Promise((s,c)=>{let l=e=>{e===!1?c(Ns(Z.NAVIGATION_ABORTED,{from:n,to:t})):e instanceof Error?c(e):As(e)?c(Ns(Z.NAVIGATION_GUARD_REDIRECT,{from:t,to:e})):(o&&r.enterCallbacks[i]===o&&typeof e==`function`&&o.push(e),s())},u=a(()=>e.call(r&&r.instances[i],t,n,l)),d=Promise.resolve(u);e.length<3&&(d=d.then(l)),d.catch(e=>c(e))})}function Gs(e,t,n,r,i=e=>e()){let a=[];for(let o of e)for(let e in o.components){let s=o.components[e];if(!(t!==`beforeRouteEnter`&&!o.instances[e]))if(No(s)){let c=(s.__vccOpts||s)[t];c&&a.push(Ws(c,n,r,o,e,i))}else{let c=s();a.push(()=>c.then(a=>{if(!a)throw Error(`Couldn't resolve component "${e}" at "${o.path}"`);let s=Po(a)?a.default:a;o.mods[e]=a,o.components[e]=s;let c=(s.__vccOpts||s)[t];return c&&Ws(c,n,r,o,e,i)()}))}}return a}function Ks(e,t){let n=[],r=[],i=[],a=Math.max(t.matched.length,e.matched.length);for(let o=0;o<a;o++){let a=t.matched[o];a&&(e.matched.find(e=>fs(e,a))?r.push(a):n.push(a));let s=e.matched[o];s&&(t.matched.find(e=>fs(e,s))||i.push(s))}return[n,r,i]}var qs=()=>location.protocol+`//`+location.host;function Js(e,t){let{pathname:n,search:r,hash:i}=t,a=e.indexOf(`#`);if(a>-1){let t=i.includes(e.slice(a))?e.slice(a).length:1,n=i.slice(t);return n[0]!==`/`&&(n=`/`+n),us(n,``)}return us(n,e)+r+i}function Ys(e,t,n,r){let i=[],a=[],o=null,s=({state:a})=>{let s=Js(e,location),c=n.value,l=t.value,u=0;if(a){if(n.value=s,t.value=a,o&&o===c){o=null;return}u=l?a.position-l.position:0}else r(s);i.forEach(e=>{e(n.value,c,{delta:u,type:vs.pop,direction:u?u>0?ys.forward:ys.back:ys.unknown})})};function c(){o=n.value}function l(e){i.push(e);let t=()=>{let t=i.indexOf(e);t>-1&&i.splice(t,1)};return a.push(t),t}function u(){if(document.visibilityState===`hidden`){let{history:e}=window;if(!e.state)return;e.replaceState(X({},e.state,{scroll:ws()}),``)}}function d(){for(let e of a)e();a=[],window.removeEventListener(`popstate`,s),window.removeEventListener(`pagehide`,u),document.removeEventListener(`visibilitychange`,u)}return window.addEventListener(`popstate`,s),window.addEventListener(`pagehide`,u),document.addEventListener(`visibilitychange`,u),{pauseListeners:c,listen:l,destroy:d}}function Xs(e,t,n,r=!1,i=!1){return{back:e,current:t,forward:n,replaced:r,position:window.history.length,scroll:i?ws():null}}function Zs(e){let{history:t,location:n}=window,r={value:Js(e,n)},i={value:t.state};i.value||a(r.value,{back:null,current:r.value,forward:null,position:t.length-1,replaced:!0,scroll:null},!0);function a(r,a,o){let s=e.indexOf(`#`),c=s>-1?(n.host&&document.querySelector(`base`)?e:e.slice(s))+r:qs()+e+r;try{t[o?`replaceState`:`pushState`](a,``,c),i.value=a}catch(e){console.error(e),n[o?`replace`:`assign`](c)}}function o(e,n){a(e,X({},t.state,Xs(i.value.back,e,i.value.forward,!0),n,{position:i.value.position}),!0),r.value=e}function s(e,n){let o=X({},i.value,t.state,{forward:e,scroll:ws()});a(o.current,o,!0),a(e,X({},Xs(r.value,e,null),{position:o.position+1},n),!1),r.value=e}return{location:r,state:i,push:s,replace:o}}function Qs(e){e=bs(e);let t=Zs(e),n=Ys(e,t.state,t.location,t.replace);function r(e,t=!0){t||n.pauseListeners(),history.go(e)}let i=X({location:``,base:e,go:r,createHref:Ss.bind(null,e)},t,n);return Object.defineProperty(i,`location`,{enumerable:!0,get:()=>t.location.value}),Object.defineProperty(i,`state`,{enumerable:!0,get:()=>t.state.value}),i}function $s(e){return e=location.host?e||location.pathname+location.search:``,e.includes(`#`)||(e+=`#`),Qs(e)}var ec=function(e){return e[e.Static=0]=`Static`,e[e.Param=1]=`Param`,e[e.Group=2]=`Group`,e}({}),Q=function(e){return e[e.Static=0]=`Static`,e[e.Param=1]=`Param`,e[e.ParamRegExp=2]=`ParamRegExp`,e[e.ParamRegExpEnd=3]=`ParamRegExpEnd`,e[e.EscapeNext=4]=`EscapeNext`,e}(Q||{}),tc={type:ec.Static,value:``},nc=/[a-zA-Z0-9_]/;function rc(e){if(!e)return[[]];if(e===`/`)return[[tc]];if(!e.startsWith(`/`))throw Error(`Invalid path "${e}"`);function t(e){throw Error(`ERR (${n})/"${l}": ${e}`)}let n=Q.Static,r=n,i=[],a;function o(){a&&i.push(a),a=[]}let s=0,c,l=``,u=``;function d(){l&&=(n===Q.Static?a.push({type:ec.Static,value:l}):n===Q.Param||n===Q.ParamRegExp||n===Q.ParamRegExpEnd?(a.length>1&&(c===`*`||c===`+`)&&t(`A repeatable param (${l}) must be alone in its segment. eg: '/:ids+.`),a.push({type:ec.Param,value:l,regexp:u,repeatable:c===`*`||c===`+`,optional:c===`*`||c===`?`})):t(`Invalid state to consume buffer`),``)}function f(){l+=c}for(;s<e.length;){if(c=e[s++],c===`\\`&&n!==Q.ParamRegExp){r=n,n=Q.EscapeNext;continue}switch(n){case Q.Static:c===`/`?(l&&d(),o()):c===`:`?(d(),n=Q.Param):f();break;case Q.EscapeNext:f(),n=r;break;case Q.Param:c===`(`?n=Q.ParamRegExp:nc.test(c)?f():(d(),n=Q.Static,c!==`*`&&c!==`?`&&c!==`+`&&s--);break;case Q.ParamRegExp:c===`)`?u[u.length-1]==`\\`?u=u.slice(0,-1)+c:n=Q.ParamRegExpEnd:u+=c;break;case Q.ParamRegExpEnd:d(),n=Q.Static,c!==`*`&&c!==`?`&&c!==`+`&&s--,u=``;break;default:t(`Unknown state`);break}}return n===Q.ParamRegExp&&t(`Unfinished custom RegExp for param "${l}"`),d(),o(),i}var ic=`[^/]+?`,ac={sensitive:!1,strict:!1,start:!0,end:!0},$=function(e){return e[e._multiplier=10]=`_multiplier`,e[e.Root=90]=`Root`,e[e.Segment=40]=`Segment`,e[e.SubSegment=30]=`SubSegment`,e[e.Static=40]=`Static`,e[e.Dynamic=20]=`Dynamic`,e[e.BonusCustomRegExp=10]=`BonusCustomRegExp`,e[e.BonusWildcard=-50]=`BonusWildcard`,e[e.BonusRepeatable=-20]=`BonusRepeatable`,e[e.BonusOptional=-8]=`BonusOptional`,e[e.BonusStrict=.7000000000000001]=`BonusStrict`,e[e.BonusCaseSensitive=.25]=`BonusCaseSensitive`,e}($||{}),oc=/[.+*?^${}()[\]/\\]/g;function sc(e,t){let n=X({},ac,t),r=[],i=n.start?`^`:``,a=[];for(let t of e){let e=t.length?[]:[$.Root];n.strict&&!t.length&&(i+=`/`);for(let r=0;r<t.length;r++){let o=t[r],s=$.Segment+(n.sensitive?$.BonusCaseSensitive:0);if(o.type===ec.Static)r||(i+=`/`),i+=o.value.replace(oc,`\\$&`),s+=$.Static;else if(o.type===ec.Param){let{value:e,repeatable:n,optional:c,regexp:l}=o;a.push({name:e,repeatable:n,optional:c});let u=l||ic;if(u!==ic){s+=$.BonusCustomRegExp;try{`${u}`}catch(t){throw Error(`Invalid custom RegExp for param "${e}" (${u}): `+t.message)}}let d=n?`((?:${u})(?:/(?:${u}))*)`:`(${u})`;r||(d=c&&t.length<2?`(?:/${d})`:`/`+d),c&&(d+=`?`),i+=d,s+=$.Dynamic,c&&(s+=$.BonusOptional),n&&(s+=$.BonusRepeatable),u===`.*`&&(s+=$.BonusWildcard)}e.push(s)}r.push(e)}if(n.strict&&n.end){let e=r.length-1;r[e][r[e].length-1]+=$.BonusStrict}n.strict||(i+=`/?`),n.end?i+=`$`:n.strict&&!i.endsWith(`/`)&&(i+=`(?:/|$)`);let o=new RegExp(i,n.sensitive?``:`i`);function s(e){let t=e.match(o),n={};if(!t)return null;for(let e=1;e<t.length;e++){let r=t[e]||``,i=a[e-1];n[i.name]=r&&i.repeatable?r.split(`/`):r}return n}function c(t){let n=``,r=!1;for(let i of e){(!r||!n.endsWith(`/`))&&(n+=`/`),r=!1;for(let e of i)if(e.type===ec.Static)n+=e.value;else if(e.type===ec.Param){let{value:a,repeatable:o,optional:s}=e,c=a in t?t[a]:``;if(Lo(c)&&!o)throw Error(`Provided param "${a}" is an array but it is not repeatable (* or + modifiers)`);let l=Lo(c)?c.join(`/`):c;if(!l)if(s)i.length<2&&(n.endsWith(`/`)?n=n.slice(0,-1):r=!0);else throw Error(`Missing required param "${a}"`);n+=l}}return n||`/`}return{re:o,score:r,keys:a,parse:s,stringify:c}}function cc(e,t){let n=0;for(;n<e.length&&n<t.length;){let r=t[n]-e[n];if(r)return r;n++}return e.length<t.length?e.length===1&&e[0]===$.Static+$.Segment?-1:1:e.length>t.length?t.length===1&&t[0]===$.Static+$.Segment?1:-1:0}function lc(e,t){let n=0,r=e.score,i=t.score;for(;n<r.length&&n<i.length;){let e=cc(r[n],i[n]);if(e)return e;n++}if(Math.abs(i.length-r.length)===1){if(uc(r))return 1;if(uc(i))return-1}return i.length-r.length}function uc(e){let t=e[e.length-1];return e.length>0&&t[t.length-1]<0}var dc={strict:!1,end:!0,sensitive:!1};function fc(e,t,n){let r=X(sc(rc(e.path),n),{record:e,parent:t,children:[],alias:[]});return t&&!r.record.aliasOf==!t.record.aliasOf&&t.children.push(r),r}function pc(e,t){let n=[],r=new Map;t=Ro(dc,t);function i(e){return r.get(e)}function a(e,n,r){let i=!r,s=hc(e);s.aliasOf=r&&r.record;let l=Ro(t,e),u=[s];if(`alias`in e){let t=typeof e.alias==`string`?[e.alias]:e.alias;for(let e of t)u.push(hc(X({},s,{components:r?r.record.components:s.components,path:e,aliasOf:r?r.record:s})))}let d,f;for(let t of u){let{path:u}=t;if(n&&u[0]!==`/`){let e=n.record.path,r=e[e.length-1]===`/`?``:`/`;t.path=n.record.path+(u&&r+u)}if(d=fc(t,n,l),r?r.alias.push(d):(f||=d,f!==d&&f.alias.push(d),i&&e.name&&!_c(d)&&o(e.name)),xc(d)&&c(d),s.children){let e=s.children;for(let t=0;t<e.length;t++)a(e[t],d,r&&r.children[t])}r||=d}return f?()=>{o(f)}:Io}function o(e){if(js(e)){let t=r.get(e);t&&(r.delete(e),n.splice(n.indexOf(t),1),t.children.forEach(o),t.alias.forEach(o))}else{let t=n.indexOf(e);t>-1&&(n.splice(t,1),e.record.name&&r.delete(e.record.name),e.children.forEach(o),e.alias.forEach(o))}}function s(){return n}function c(e){let t=yc(e,n);n.splice(t,0,e),e.record.name&&!_c(e)&&r.set(e.record.name,e)}function l(e,t){let i,a={},o,s;if(`name`in e&&e.name){if(i=r.get(e.name),!i)throw Ns(Z.MATCHER_NOT_FOUND,{location:e});s=i.record.name,a=X(mc(t.params,i.keys.filter(e=>!e.optional).concat(i.parent?i.parent.keys.filter(e=>e.optional):[]).map(e=>e.name)),e.params&&mc(e.params,i.keys.map(e=>e.name))),o=i.stringify(a)}else if(e.path!=null)o=e.path,i=n.find(e=>e.re.test(o)),i&&(a=i.parse(o),s=i.record.name);else{if(i=t.name?r.get(t.name):n.find(e=>e.re.test(t.path)),!i)throw Ns(Z.MATCHER_NOT_FOUND,{location:e,currentLocation:t});s=i.record.name,a=X({},t.params,e.params),o=i.stringify(a)}let c=[],l=i;for(;l;)c.unshift(l.record),l=l.parent;return{name:s,path:o,params:a,matched:c,meta:vc(c)}}e.forEach(e=>a(e));function u(){n.length=0,r.clear()}return{addRoute:a,resolve:l,removeRoute:o,clearRoutes:u,getRoutes:s,getRecordMatcher:i}}function mc(e,t){let n={};for(let r of t)r in e&&(n[r]=e[r]);return n}function hc(e){let t={path:e.path,redirect:e.redirect,name:e.name,meta:e.meta||{},aliasOf:e.aliasOf,beforeEnter:e.beforeEnter,props:gc(e),children:e.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:`components`in e?e.components||null:e.component&&{default:e.component}};return Object.defineProperty(t,`mods`,{value:{}}),t}function gc(e){let t={},n=e.props||!1;if(`component`in e)t.default=n;else for(let r in e.components)t[r]=typeof n==`object`?n[r]:n;return t}function _c(e){for(;e;){if(e.record.aliasOf)return!0;e=e.parent}return!1}function vc(e){return e.reduce((e,t)=>X(e,t.meta),{})}function yc(e,t){let n=0,r=t.length;for(;n!==r;){let i=n+r>>1;lc(e,t[i])<0?r=i:n=i+1}let i=bc(e);return i&&(r=t.lastIndexOf(i,r-1)),r}function bc(e){let t=e;for(;t=t.parent;)if(xc(t)&&lc(e,t)===0)return t}function xc({record:e}){return!!(e.name||e.components&&Object.keys(e.components).length||e.redirect)}function Sc(e){let t=Mn(Bs),n=Mn(Vs),r=Y(()=>{let n=P(e.to);return t.resolve(n)}),i=Y(()=>{let{matched:e}=r.value,{length:t}=e,i=e[t-1],a=n.matched;if(!i||!a.length)return-1;let o=a.findIndex(fs.bind(null,i));if(o>-1)return o;let s=Dc(e[t-2]);return t>1&&Dc(i)===s&&a[a.length-1].path!==s?a.findIndex(fs.bind(null,e[t-2])):o}),a=Y(()=>i.value>-1&&Ec(n.params,r.value.params)),o=Y(()=>i.value>-1&&i.value===n.matched.length-1&&ps(n.params,r.value.params));function s(n={}){if(Tc(n)){let n=t[P(e.replace)?`replace`:`push`](P(e.to)).catch(Io);return e.viewTransition&&typeof document<`u`&&`startViewTransition`in document&&document.startViewTransition(()=>n),n}return Promise.resolve()}return{route:r,href:Y(()=>r.value.href),isActive:a,isExactActive:o,navigate:s}}function Cc(e){return e.length===1?e[0]:e}var wc=Un({name:`RouterLink`,compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:`page`},viewTransition:Boolean},useLink:Sc,setup(e,{slots:t}){let n=It(Sc(e)),{options:r}=Mn(Bs),i=Y(()=>({[Oc(e.activeClass,r.linkActiveClass,`router-link-active`)]:n.isActive,[Oc(e.exactActiveClass,r.linkExactActiveClass,`router-link-exact-active`)]:n.isExactActive}));return()=>{let r=t.default&&Cc(t.default(n));return e.custom?r:ya(`a`,{"aria-current":n.isExactActive?e.ariaCurrentValue:null,href:n.href,onClick:n.navigate,class:i.value},r)}}});function Tc(e){if(!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)&&!e.defaultPrevented&&!(e.button!==void 0&&e.button!==0)){if(e.currentTarget&&e.currentTarget.getAttribute){let t=e.currentTarget.getAttribute(`target`);if(/\b_blank\b/i.test(t))return}return e.preventDefault&&e.preventDefault(),!0}}function Ec(e,t){for(let n in t){let r=t[n],i=e[n];if(typeof r==`string`){if(r!==i)return!1}else if(!Lo(i)||i.length!==r.length||r.some((e,t)=>e.valueOf()!==i[t].valueOf()))return!1}return!0}function Dc(e){return e?e.aliasOf?e.aliasOf.path:e.path:``}var Oc=(e,t,n)=>e??t??n,kc=Un({name:`RouterView`,inheritAttrs:!1,props:{name:{type:String,default:`default`},route:Object},compatConfig:{MODE:3},setup(e,{attrs:t,slots:n}){let r=Mn(Hs),i=Y(()=>e.route||r.value),a=Mn(zs,0),o=Y(()=>{let e=P(a),{matched:t}=i.value,n;for(;(n=t[e])&&!n.components;)e++;return e}),s=Y(()=>i.value.matched[o.value]);jn(zs,Y(()=>o.value+1)),jn(Rs,s),jn(Hs,i);let c=qt();return Fn(()=>[c.value,s.value,e.name],([e,t,n],[r,i,a])=>{t&&(t.instances[n]=e,i&&i!==t&&e&&e===r&&(t.leaveGuards.size||(t.leaveGuards=i.leaveGuards),t.updateGuards.size||(t.updateGuards=i.updateGuards))),e&&t&&(!i||!fs(t,i)||!r)&&(t.enterCallbacks[n]||[]).forEach(t=>t(e))},{flush:`post`}),()=>{let r=i.value,a=e.name,o=s.value,l=o&&o.components[a];if(!l)return Ac(n.default,{Component:l,route:r});let u=o.props[a],d=ya(l,X({},u?u===!0?r.params:typeof u==`function`?u(r):u:null,t,{onVnodeUnmounted:e=>{e.component.isUnmounted&&(o.instances[a]=null)},ref:c}));return Ac(n.default,{Component:d,route:r})||d}}});function Ac(e,t){if(!e)return null;let n=e(t);return n.length===1?n[0]:n}var jc=kc;function Mc(e){let t=pc(e.routes,e),n=e.parseQuery||Fs,r=e.stringifyQuery||Is,i=e.history,a=Us(),o=Us(),s=Us(),c=Jt(_s),l=_s;Mo&&e.scrollBehavior&&`scrollRestoration`in history&&(history.scrollRestoration=`manual`);let u=Fo.bind(null,e=>``+e),d=Fo.bind(null,is),f=Fo.bind(null,as);function p(e,n){let r,i;return js(e)?(r=t.getRecordMatcher(e),i=n):i=e,t.addRoute(i,r)}function m(e){let n=t.getRecordMatcher(e);n&&t.removeRoute(n)}function h(){return t.getRoutes().map(e=>e.record)}function g(e){return!!t.getRecordMatcher(e)}function _(e,a){if(a=X({},a||c.value),typeof e==`string`){let r=cs(n,e,a.path),o=t.resolve({path:r.path},a),s=i.createHref(r.fullPath);return X(r,o,{params:f(o.params),hash:as(r.hash),redirectedFrom:void 0,href:s})}let o;if(e.path!=null)o=X({},e,{path:cs(n,e.path,a.path).path});else{let t=X({},e.params);for(let e in t)t[e]??delete t[e];o=X({},e,{params:d(t)}),a.params=d(a.params)}let s=t.resolve(o,a),l=e.hash||``;s.params=u(f(s.params));let p=ls(r,X({},e,{hash:es(l),path:s.path})),m=i.createHref(p);return X({fullPath:p,hash:l,query:r===Is?Ls(e.query):e.query||{}},s,{redirectedFrom:void 0,href:m})}function v(e){return typeof e==`string`?cs(n,e,c.value.path):X({},e)}function y(e,t){if(l!==e)return Ns(Z.NAVIGATION_CANCELLED,{from:t,to:e})}function b(e){return S(e)}function x(e){return b(X(v(e),{replace:!0}))}function ee(e,t){let n=e.matched[e.matched.length-1];if(n&&n.redirect){let{redirect:r}=n,i=typeof r==`function`?r(e,t):r;return typeof i==`string`&&(i=i.includes(`?`)||i.includes(`#`)?i=v(i):{path:i},i.params={}),X({query:e.query,hash:e.hash,params:i.path==null?e.params:{}},i)}}function S(e,t){let n=l=_(e),i=c.value,a=e.state,o=e.force,s=e.replace===!0,u=ee(n,i);if(u)return S(X(v(u),{state:typeof u==`object`?X({},a,u.state):a,force:o,replace:s}),t||n);let d=n;d.redirectedFrom=t;let f;return!o&&ds(r,i,n)&&(f=Ns(Z.NAVIGATION_DUPLICATED,{to:d,from:i}),ue(i,i,!0,!1)),(f?Promise.resolve(f):re(d,i)).catch(e=>Ps(e)?Ps(e,Z.NAVIGATION_GUARD_REDIRECT)?e:le(e):ce(e,d,i)).then(e=>{if(e){if(Ps(e,Z.NAVIGATION_GUARD_REDIRECT))return S(X({replace:s},v(e.to),{state:typeof e.to==`object`?X({},a,e.to.state):a,force:o}),t||d)}else e=C(d,i,!0,s,a);return ie(d,i,e),e})}function te(e,t){let n=y(e,t);return n?Promise.reject(n):Promise.resolve()}function ne(e){let t=pe.values().next().value;return t&&typeof t.runWithContext==`function`?t.runWithContext(e):e()}function re(e,t){let n,[r,i,s]=Ks(e,t);n=Gs(r.reverse(),`beforeRouteLeave`,e,t);for(let i of r)i.leaveGuards.forEach(r=>{n.push(Ws(r,e,t))});let c=te.bind(null,e,t);return n.push(c),he(n).then(()=>{n=[];for(let r of a.list())n.push(Ws(r,e,t));return n.push(c),he(n)}).then(()=>{n=Gs(i,`beforeRouteUpdate`,e,t);for(let r of i)r.updateGuards.forEach(r=>{n.push(Ws(r,e,t))});return n.push(c),he(n)}).then(()=>{n=[];for(let r of s)if(r.beforeEnter)if(Lo(r.beforeEnter))for(let i of r.beforeEnter)n.push(Ws(i,e,t));else n.push(Ws(r.beforeEnter,e,t));return n.push(c),he(n)}).then(()=>(e.matched.forEach(e=>e.enterCallbacks={}),n=Gs(s,`beforeRouteEnter`,e,t,ne),n.push(c),he(n))).then(()=>{n=[];for(let r of o.list())n.push(Ws(r,e,t));return n.push(c),he(n)}).catch(e=>Ps(e,Z.NAVIGATION_CANCELLED)?e:Promise.reject(e))}function ie(e,t,n){s.list().forEach(r=>ne(()=>r(e,t,n)))}function C(e,t,n,r,a){let o=y(e,t);if(o)return o;let s=t===_s,l=Mo?history.state:{};n&&(r||s?i.replace(e.fullPath,X({scroll:s&&l&&l.scroll},a)):i.push(e.fullPath,a)),c.value=e,ue(e,t,n,s),le()}let ae;function w(){ae||=i.listen((e,t,n)=>{if(!me.listening)return;let r=_(e),a=ee(r,me.currentRoute.value);if(a){S(X(a,{replace:!0,force:!0}),r).catch(Io);return}l=r;let o=c.value;Mo&&Os(Es(o.fullPath,n.delta),ws()),re(r,o).catch(e=>Ps(e,Z.NAVIGATION_ABORTED|Z.NAVIGATION_CANCELLED)?e:Ps(e,Z.NAVIGATION_GUARD_REDIRECT)?(S(X(v(e.to),{force:!0}),r).then(e=>{Ps(e,Z.NAVIGATION_ABORTED|Z.NAVIGATION_DUPLICATED)&&!n.delta&&n.type===vs.pop&&i.go(-1,!1)}).catch(Io),Promise.reject()):(n.delta&&i.go(-n.delta,!1),ce(e,r,o))).then(e=>{e||=C(r,o,!1),e&&(n.delta&&!Ps(e,Z.NAVIGATION_CANCELLED)?i.go(-n.delta,!1):n.type===vs.pop&&Ps(e,Z.NAVIGATION_ABORTED|Z.NAVIGATION_DUPLICATED)&&i.go(-1,!1)),ie(r,o,e)}).catch(Io)})}let oe=Us(),se=Us(),T;function ce(e,t,n){le(e);let r=se.list();return r.length?r.forEach(r=>r(e,t,n)):console.error(e),Promise.reject(e)}function E(){return T&&c.value!==_s?Promise.resolve():new Promise((e,t)=>{oe.add([e,t])})}function le(e){return T||(T=!e,w(),oe.list().forEach(([t,n])=>e?n(e):t()),oe.reset()),e}function ue(t,n,r,i){let{scrollBehavior:a}=e;if(!Mo||!a)return Promise.resolve();let o=!r&&ks(Es(t.fullPath,0))||(i||!r)&&history.state&&history.state.scroll||null;return vn().then(()=>a(t,n,o)).then(e=>e&&Ts(e)).catch(e=>ce(e,t,n))}let de=e=>i.go(e),fe,pe=new Set,me={currentRoute:c,listening:!0,addRoute:p,removeRoute:m,clearRoutes:t.clearRoutes,hasRoute:g,getRoutes:h,resolve:_,options:e,push:b,replace:x,go:de,back:()=>de(-1),forward:()=>de(1),beforeEach:a.add,beforeResolve:o.add,afterEach:s.add,onError:se.add,isReady:E,install(e){e.component(`RouterLink`,wc),e.component(`RouterView`,jc),e.config.globalProperties.$router=me,Object.defineProperty(e.config.globalProperties,`$route`,{enumerable:!0,get:()=>P(c)}),Mo&&!fe&&c.value===_s&&(fe=!0,b(i.location).catch(e=>{}));let t={};for(let e in _s)Object.defineProperty(t,e,{get:()=>c.value[e],enumerable:!0});e.provide(Bs,me),e.provide(Vs,Lt(t)),e.provide(Hs,c);let n=e.unmount;pe.add(e),e.unmount=function(){pe.delete(e),pe.size<1&&(l=_s,ae&&ae(),ae=null,c.value=_s,fe=!1,T=!1),n()}}};function he(e){return e.reduce((e,t)=>e.then(()=>ne(t)),Promise.resolve())}return me}function Nc(e){return Mn(Vs)}var Pc=`---
title: Game design log 02
slug: game-design-log-02
date: 2026-04-27
type: project-log
relatedProjects:
  - game-design
category: Game Dev
tags:
  - code
  - unity
  - git
excerpt: Before submitting the code, do testing!
---
## Development Update: Combat Slice & Bug Fixes

### 1. Room Logic and Gameplay Loop

I completed the **Room code** today. The basic combat flow is now working:

- When the player gets close to a \`RoomDoor\`, the door disappears.
    
- Enemies are spawned immediately.
    
- Once all enemies are defeated, a **Key** drops.
    
- The player can successfully pick up the key.
    

### 2. Workflow and Collaboration

I encountered some compilation errors after merging a teammate's branch. To avoid this, we should follow these rules:

- **Check locally:** Always make sure the code runs without errors before uploading.
    
- **Stay Updated:** Merge the latest code from others before pushing your own changes.
    

### 3. Key Technical Concepts

I fixed several bugs by clarifying the differences between these objects:

- **GameObject**: Every object in the Unity **Hierarchy** is a \`GameObject\`.
    
- **NetworkObject**: A special component used for network syncing. If a \`GameObject\` has this, it can be **Spawned** or **Despawned** across the network. It tracks the \`OwnerId\` and \`CreatorId\`.
    
- **PlayerObject**: This is the "Main Player" assigned to each client by Netcode. \`client.PlayerObject\` points directly to this object.
    

---

### Important Reminder

Always use **Null Checks** in the code. We must confirm an object exists before using it to prevent the game from crashing.
`,Fc=`---
title: Game design log 03
slug: game-design-log-03
date: 2026-05-02
type: project-log
relatedProjects:
  - game-design
category: Game Dev
tags:
  - code
  - unity
  - git
excerpt: The room elements need complex layers
---
## Development Update: Room design & What I learnt

## Key Rules

Layer controls collisions.  
Sorting Layer controls visual order.

Trigger does not block the player.  
Blocker is used to block the player.

RoomDoorTrigger should use \`Is Trigger = true\`.

GateBlock and Wall should use \`Is Trigger = false\`.

Floor should not have a collider.  
Walls and obstacles should have colliders.

Player must have \`Tag = Player\`.

Player visual order should be controlled by \`Sorting Group\` or \`SpriteRenderer → Sorting Layer / Order in Layer\`.

---

## Recommended Room Structure

### Visual Layer

This layer is only for display.

Examples:

- Floor
- Decoration
- WallTop
- DoorSprite

It controls what the room looks like.

### Collision Layer

This layer is only for blocking movement.

Examples:

- Wall Collider
- Obstacle Collider
- GateBlock Collider

It controls where the player and enemies cannot walk.

### Gameplay Layer

This layer is only for game logic.

Examples:

- RoomDoorTrigger
- SpawnPoints
- EntryPoints
- Gate script

It controls room events, enemy spawning, player entry positions, and locked doors.
`,Ic=`---
title: Game design log 04
slug: game-design-log-04
date: 2026-05-06
type: project-log
relatedProjects:
  - game-design
category: Game Dev
tags:
  - code
  - unity
  - animation
excerpt: How to make character move with animation
---
## Development Update: 2D Character Animation in Unity

## Key Rules

Use a \`PNG Sprite Sheet\`, not a GIF, for player and enemy animations.

\`Animation Clip\` controls one action.  
Example: \`Walk_Down\`, \`Idle_Up\`, \`Walk_Side\`.

\`Animator Controller\` controls when each animation plays.

\`SpriteRenderer\` displays the character sprite.

\`Animator\` plays the animation clips.

\`Animator\` and \`SpriteRenderer\` should usually be on the same GameObject.

---

## Sprite Sheet Setup

Select the character image in the Project window.

Set:

\`\`\`
Texture Type = Sprite (2D and UI)Sprite Mode = MultiplePixels Per Unit = same as other charactersFilter Mode = Point (no filter)Compression = None
\`\`\`

Use \`Sprite Editor → Slice\` to cut the sheet into small sprites.

For grid sprites, use:

\`\`\`
Slice → Grid By Cell SizeCell Size = 32 x 32Apply
\`\`\`

After slicing, expand the sprite sheet in Project to see individual sprites.

---

## Animation Clip Setup

One animation clip should represent one action.

Examples:

\`\`\`
Skeleton_Idle_DownSkeleton_Idle_UpSkeleton_Idle_SideSkeleton_Walk_DownSkeleton_Walk_UpSkeleton_Walk_Side
\`\`\`

To create a clip:

1. Select the sliced sprites for one action.
2. Drag them into the Scene or Animation timeline.
3. Save the file as \`.anim\`.

Walk animations should have multiple frames.

Idle animations can have one frame or multiple frames.

Enable:

\`\`\`
Loop Time = true
\`\`\`

Recommended sample rates:

\`\`\`
Idle = 4–6Walk = 8–12
\`\`\`

---

## Animator Controller Setup

Create an Animator Controller:

\`\`\`
Right Click → Create → Animator Controller
\`\`\`

Name it like:

\`\`\`
Skeleton.controller
\`\`\`

Add these parameters:

\`\`\`
IsMoving : BoolFacing : Int
\`\`\`

Recommended \`Facing\` values:

\`\`\`
0 = Down1 = Left2 = Right3 = Up
\`\`\`

Drag the animation clips into the Animator Controller.

Set \`Idle_Down\` as the default state.

---

## Transition Rules

Use \`Any State\` transitions.

Examples:

\`\`\`
Any State → Idle_DownIsMoving = falseFacing = 0
\`\`\`

\`\`\`
Any State → Walk_DownIsMoving = trueFacing = 0
\`\`\`

For side movement, left and right can use the same side animation.

\`\`\`
Any State → Walk_SideIsMoving = trueFacing = 1
\`\`\`

\`\`\`
Any State → Walk_SideIsMoving = trueFacing = 2
\`\`\`

For every transition, set:

\`\`\`
Has Exit Time = falseTransition Duration = 0Can Transition To Self = false
\`\`\`

This prevents the animation from getting stuck on the first frame.

---

## Left and Right Movement

If the side sprite faces left, use this rule:

\`\`\`
Facing = 1 → flipX = falseFacing = 2 → flipX = true
\`\`\`

If the side sprite faces right, reverse it:

\`\`\`
Facing = 1 → flipX = trueFacing = 2 → flipX = false
\`\`\`

Do not animate \`Flip X\` inside the animation clip.

The clip should only animate:

\`\`\`
SpriteRenderer → Sprite
\`\`\`

---

## Prefab Setup

The character prefab should have:

\`\`\`
SpriteRendererAnimatorRigidbody2DCollider2DCharacter / Enemy Script
\`\`\`

Assign:

\`\`\`
Animator → Controller = Your Animator Controller
\`\`\`

If editing a prefab in the Scene, remember:

\`\`\`
Overrides → Apply All
\`\`\`

If editing in Prefab Mode, changes are saved directly to the prefab.

---

## Code Setup

The script should update Animator parameters.

Example:

\`\`\`
animator.SetBool("IsMoving", isMoving);animator.SetInteger("Facing", facing);
\`\`\`

The script should also handle side flipping:

\`\`\`
if (facing == 1)    spriteRenderer.flipX = false;else if (facing == 2)    spriteRenderer.flipX = true;
\`\`\`

---

## How to Preview Animation

Use \`Animation Window\` to preview the animation clip.

\`\`\`
Window → Animation → Animation
\`\`\`

Select the character GameObject, choose an animation clip, and press Play.

Watch the character in the \`Scene\` view.

Use \`Animator Window\` to check runtime state changes.

\`\`\`
Window → Animation → Animator
\`\`\`

During Play Mode, check whether the highlighted state changes correctly.

Use \`Game View\` to check the final in-game result.

---

## Can We Use GIFs?

Do not use GIFs directly for character animation.

Use this instead:

\`\`\`
GIF → PNG framesorGIF → PNG sprite sheet
\`\`\`

Then slice the PNG and create normal Unity animation clips.

GIFs are not recommended because they are hard to control with Animator states, directions, attacks, idle, damage, and death animations.`,Lc=`---
title: Game design log 05
slug: game-design-log-05
date: 2026-05-19
type: project-log
relatedProjects:
  - game-design
category: Game Dev
tags:
  - code
  - unity
excerpt: Learning from Dungeon Map Iteration
---
## Development Update: Learning from Dungeon Map Iteration

### 1. Initial Map Design

At the beginning, my map design was very simple and functional. Most of the rooms were similar in shape, and many of them were basically rectangular spaces connected together. This was useful for testing gameplay systems such as enemy spawning, doors, keys, and room progression, but it did not feel like a real game level yet.

The early version helped us test whether the basic loop worked:

- players enter a room;
- enemies spawn;
- players fight;
- a key or reward appears;
- the party moves forward.

However, after testing it, I realized that a working map is not always an interesting map.

### 2. Seeing the Improved Map

Later, another teammate redesigned the map in a much more interesting way. The new version felt more like an actual game level instead of a set of repeated rectangular rooms.

The improved map had more variation in:

- room shapes;
- paths and connections;
- encounter spaces;
- optional areas;
- movement flow;
- visual identity.

This made the dungeon feel more natural and less repetitive. It also made exploration more interesting, because players could not immediately predict that every room would work the same way.

### 3. What Made the New Map Better

The biggest difference was that the new map had stronger level design intention. Rooms were not just empty boxes for enemies. They had different roles.

Some spaces worked better for combat. Some helped players transition between encounters. Some created uncertainty or encouraged exploration. This made the player experience more dynamic.

I learned that a dungeon map should not only answer the question:

\`\`\`
Can the player move through it?
\`\`\`

It should also answer:

\`\`\`
Is it interesting to move through?
Does each room feel different?
Does the layout support the intended gameplay?
\`\`\`

### 4. What I Learned

This was an important lesson for me because my first instinct was to make the map clear and easy to test. That was useful during development, but the final map needed more variety and personality.

I learned that good map design needs both technical function and player experience. A level should support the gameplay systems, but it should also create pacing, surprise, and memorable spaces.

In future projects, I would still start with a simple functional layout for testing, but I would move earlier into designing room variety and player flow instead of leaving the map as repeated rectangle rooms for too long.`,Rc=`---
title: Game design log 06
slug: game-design-log-06
date: 2026-05-21
type: project-log
relatedProjects:
  - game-design
category: Game Dev
tags:
  - code
  - unity
  - DifficultyScaling
excerpt: Learning About Dynamic Difficulty Scaling
---
## Development Update: Learning About Dynamic Difficulty Scaling

### 1. Initial Idea

When we first discussed enemy scaling, my initial idea was to use fixed enemy counts for different player numbers. For example, we could manually decide how many enemies should appear for one player, two players, three players, and four players.

This approach is easy to understand because every case is explicitly written out:

\`\`\`text
1 player → spawn this many enemies
2 players → spawn this many enemies
3 players → spawn this many enemies
4 players → spawn this many enemies
\`\`\`

At the time, this felt like a safe solution because it gave direct control over each situation.

### 2. A More Flexible Approach

Another teammate later implemented a more flexible scaling approach. Instead of hardcoding every possible case, the system uses configurable values and scaling logic to decide how many enemies should spawn depending on the number of living players.

This was a better long-term solution because it is easier to extend. If we want to adjust the difficulty later, we do not need to rewrite the whole system. We can tune the values instead.

The same idea also appears in the economy system, where the interest requirement increases based on player count:

\`\`\`text
Current Interest = Base Interest + Base Interest × (Player Count - 1) / 2
\`\`\`

This makes the game scale from solo play to four-player co-op without needing a completely separate design for each party size.

### 3. Why This Is Better Than Hardcoding

My original approach was more like enumeration: define each player-count case manually. That works for a small prototype, but it becomes harder to maintain as the game grows.

The more flexible approach has several advantages:

- it is easier to balance later;
    
- it avoids duplicating logic;
    
- it supports more enemy types and rooms;
    
- it can be reused in different parts of the game;
    
- it makes the game easier to expand beyond the current setup.
    

This helped me understand why scalable systems are better than fixed rules when working on multiplayer games.

### 4. Design Impact

Dynamic scaling is important because one-player and four-player sessions feel very different. More players means more damage, more survivability, and more ability coverage. If the game spawned the same number of enemies for every party size, larger groups would become too easy.

At the same time, scaling cannot be too aggressive, or solo players will feel punished. The goal is to increase difficulty in a controlled way without making the game unfair.

### 5. What I Learned

I learned that system design is not only about making something work once. It is also about making it easy to adjust, balance, and expand.

My initial idea of fixed enemy numbers was useful for understanding the problem, but the final approach showed me why formulas and configurable scaling are stronger for a co-op game. This was a good example of learning from a teammate’s implementation and understanding how to design systems that can grow with the project.`,zc=`---
title: Game design log 07
slug: game-design-log-07
date: 2026-05-23
type: project-log
relatedProjects:
  - game-design
category: Game Dev
tags:
  - code
  - unity
  - UIInterface
excerpt: UI Layout, Anchors, and Menu Flow
---
## Development Update: UI Layout, Anchors, and Menu Flow

### 1. Goal

Today I worked on the UI layout and menu flow for the game. My main focus was making the menu screens feel stable and readable, especially because the UI uses background images with buttons and text placed on top of them.

The goal was to make the interface look consistent while still supporting the full multiplayer flow:

- entering a player name;
    
- hosting or joining a room;
    
- displaying the room code;
    
- showing the lobby player list;
    
- selecting a hero;
    
- starting the game from the lobby.
    

### 2. Using Anchors for Stable UI Placement

One of the main things I worked on was using Unity UI anchors to keep buttons and text fixed relative to the background image.

At first, UI elements could easily shift around when the screen size or aspect ratio changed. This was a problem because many buttons and labels were visually designed to sit at specific positions on top of the menu background. If the text moved away from the background frame, the UI immediately looked broken.

To solve this, I adjusted the anchors and RectTransform settings so that important elements stay attached to the correct part of the layout. This helped keep the buttons, labels, and input fields visually aligned with the background design.

This was especially important for:

- main menu buttons;
    
- settings input fields;
    
- join code input;
    
- lobby room code text;
    
- character selection buttons;
    
- hero preview image;
    
- player list rows.
    

### 3. Panel-Based Page Switching

The menu is built inside the \`UIPage\` scene. Instead of loading a different Unity scene for every menu page, the UI uses panel-based switching.

The main panels are:

- Main Menu Panel;
    
- Settings Panel;
    
- Multiplayer Panel;
    
- Join Code Panel;
    
- Lobby Panel;
    
- Character Select Panel.
    

Only the relevant panel is shown at a time. This makes the flow easier to control and avoids unnecessary scene loading before the actual dungeon starts.

The player flow is:

1. Main Menu;
    
2. Settings, if the player wants to set a name;
    
3. Play;
    
4. Host or Join;
    
5. Lobby;
    
6. Character Select;
    
7. Start Game.
    

### 4. Lobby and Character Selection UI

I also worked on the lobby and character selection presentation. The lobby needs to show enough information for players to understand the multiplayer state.

The lobby displays:

- the room code;
    
- the connected player list;
    
- default icons for players who have not selected a hero;
    
- selected hero icons after a player chooses a class;
    
- a Choose Character button;
    
- the host-only Start Game button.
    

The character selection panel includes four hero choices and a preview image. This makes the choice more visual and helps players understand their selected class before the game starts.

A small but important UI detail was making sure the player list updates correctly. If a player has not selected a hero, the list shows a default icon. After the player confirms a hero, the icon changes to the matching character. This gives the lobby clearer feedback and helps the host know when everyone is ready.

### 5. Room Code and WebGL Limitations

The room code UI was also important because the game uses Relay multiplayer. The host needs to see the room code clearly, and joining players need to enter it correctly.

One issue was that copying text behaves differently in WebGL. On localhost, the copy button worked more reliably, but after publishing to Unity Play, browser clipboard permissions became stricter. Because of this, the UI should not depend only on the copy button.

To make the flow more robust, the room code is always visible in the lobby. Even if the browser blocks automatic copying, players can still manually copy or type the code.

### 6. What I Learned

I learned that UI design in Unity is not only about placing images and buttons. The technical setup of anchors, RectTransforms, and panel switching is very important, especially when the UI has to work across different screen sizes and WebGL builds.

I also learned that multiplayer UI needs to communicate state clearly. Players need to know where they are in the flow, whether they are connected, what the room code is, who has joined, who has selected a character, and when the game can start.

The biggest lesson was that stable UI layout and clear feedback are both necessary. If the UI moves around or does not update clearly, players may think the game is broken even when the underlying system is working.`,Bc=`---
title: Game design log 08
slug: game-design-log-08
date: 2026-05-27
type: project-log
relatedProjects:
  - game-design
category: Game Dev
tags:
  - code
  - unity
excerpt: WebGL Relay Debugging and Multiplayer Fixes
---
## Development Update: WebGL Relay Debugging and Multiplayer Fixes

### 1. Goal

Today I worked mainly on debugging and stabilizing the multiplayer flow for the WebGL build. The Relay system itself was already part of the project, but several problems appeared when we tried to run the game through WebGL and Unity Play.

The goal was not to rewrite the whole networking system, but to make the existing Relay-based multiplayer setup work more reliably in the browser version.

### 2. WebGL Connection Type Issue

One important bug came from the difference between desktop networking and WebGL networking.

In the Unity Editor or desktop builds, Relay can use \`dtls\`. However, WebGL runs inside a browser, and the browser version needs to use secure WebSockets:

\`\`\`csharp
wss
\`\`\`

If WebGL tries to use the wrong connection type, the game can create or request a room but still fail when the transport tries to connect to the Relay server.

The fix was to make the Relay connection type platform-dependent:

\`\`\`csharp
#if UNITY_WEBGL
    return "wss";
#else
    return "dtls";
#endif
\`\`\`

This made the WebGL version use the correct transport type while still keeping desktop testing compatible.

### 3. Unity Play and Services Configuration

Another issue was that publishing to Unity Play is not the same as configuring Unity Services. The Unity Play link only hosts the WebGL build, while Relay and Authentication depend on the Unity Cloud Project linked in Unity Editor.

I helped check and relink the project through:

\`\`\`text
Edit → Project Settings → Services
\`\`\`

Then we confirmed that the project was connected to the correct Unity Cloud Project and that the required services, especially Relay and Player Authentication, were available. This was important because the WebGL build can fail to connect if it is linked to a Unity Services project where we do not have access or where Relay is not enabled.

### 4. Transport Failure Handling

When the WebGL build failed to connect to Relay, the NetworkManager shut down and the UI could remain in a confusing state. To make this easier to recover from, I helped add safer handling around transport failure.

The improved behavior is:

- clear pending join state;
    
- shut down the broken NetworkManager state;
    
- return the player to the multiplayer menu;
    
- show an error message explaining that the player should create or join a new room.
    

This prevents the player from getting stuck after a failed Relay connection.

### 5. Room Code Copying in WebGL

The room code copy button also behaved differently between local testing and Unity Play. On localhost, copying the room code worked, but after publishing to Unity Play, browser clipboard permissions became stricter.

To make the UI more reliable, we made sure that the room code is always visible to the player. This means that even if browser clipboard permissions block the copy action, the player can still manually copy or type the room code.

### 6. What I Learned

I learned that multiplayer debugging is not only about gameplay code. Platform differences, browser security rules, Unity Services configuration, cached builds, and project permissions can all affect whether networking works.

The most important lesson was to test WebGL separately from the Unity Editor. A feature can work in the Editor or on localhost, but still fail after publishing if the WebGL connection type, Unity Cloud Project, or browser permissions are not correct.`,Vc=`---
title: Game Design
slug: game-design
year: 2026
category: Game Project
featured: false
stack:
  - Unity
  - Animation
tags:
  - animation
  - game-design
  - prototype
excerpt: A playable game design project with meetings, technical docs, combat ideas, and implementation logs attached to one project page.
---
## Overview
This project holds the public-facing explanation of my game design work. Instead of keeping design notes, implementation notes, and learning notes in totally separate places, I link them back here.

## What belongs here
Project logs track progress, meeting notes capture decisions, and technical notes document reusable implementation details like animation setup.

## Why this matters
It lets one project page behave like a project hub, while the same entries still show up again under topic tags such as animation or workflow.
`,Hc=`---
title: Personal Learning Space
slug: personal-learning-space
year: 2026
category: Blog System
featured: true
stack:
  - Vue 3
  - Vite
  - Markdown
  - Obsidian
tags:
  - content-system
  - workflow
  - knowledge-base
github: https://github.com/yourname/personal-learning-space
demo: https://your-demo-link.example.com
excerpt: A public learning blog that treats projects, technical docs, logs, and topic notes as one connected knowledge system.
---
# Overview
This project turns a portfolio-style starter into a writing-first blog. The public side is driven by Markdown files so the source of truth can live in Obsidian and Git.

## Structure
Projects describe the larger thing you are building. Public notes hold topic writing. Logs, meeting notes, and technical docs can all link back to the same project with \`relatedProjects\`, so the project page becomes both an archive and a timeline.

## Next steps
The next technical step is to add a private Supabase-backed area for finance logs and diary-style entries that should never ship with the public site.
`,Uc=`---
title: Study Notes Dashboard
slug: study-notes-dashboard
year: 2025
category: Study Tool
featured: true
stack:
  - Vue 3
  - Pinia
  - Charts
tags:
  - analytics
  - study-system
  - dashboard
github: https://github.com/yourname/study-notes-dashboard
demo: https://your-demo-link.example.com
excerpt: A small dashboard for reviewing study sessions, organizing note collections, and tracking weekly output.
---
## Overview
This project started as a way to review study progress without digging through scattered folders. It combines note groups, weekly review prompts, and lightweight progress snapshots.

## What worked
The biggest improvement came from reducing friction. A clean overview page was more valuable than adding extra metrics.

## What I would change
The content model should have been clearer from the beginning. Project work and general notes deserve different surfaces even when they are related.
`;function Wc(e){return new Intl.DateTimeFormat(`en-US`,{year:`numeric`,month:`long`,day:`numeric`}).format(new Date(e))}function Gc(e){return String(e).toLowerCase().trim().replace(/\s+/g,`-`).replace(/[^a-z0-9-]/g,``)}var Kc=Object.assign({"../content/public/2026-04-20.md":``,"../content/public/2026-04-23.md":``,"../content/public/2026-04-27.md":``,"../content/public/2026-05-06.md":``,"../content/public/2026-05-07.md":``,"../content/public/logs/game-design-log-02.md":Pc,"../content/public/logs/game-design-log-03.md":Fc,"../content/public/logs/game-design-log-04.md":Ic,"../content/public/logs/game-design-log-05.md":Lc,"../content/public/logs/game-design-log-06.md":Rc,"../content/public/logs/game-design-log-07.md":zc,"../content/public/logs/game-design-log-08.md":Bc,"../content/public/projects/game-design.md":Vc,"../content/public/projects/personal-learning-space.md":Hc,"../content/public/projects/study-notes-dashboard.md":Uc}),qc=[{value:`topic-note`,label:`Topic note`},{value:`technical-note`,label:`Technical doc`},{value:`meeting-note`,label:`Meeting note`},{value:`project-log`,label:`Project log`},{value:`quick-note`,label:`Quick note`}],Jc=qc.map(e=>e.value),Yc=[{value:`all`,label:`All writing`},...qc];function Xc(e){let t=e.trim();return t.length?t.startsWith(`"`)&&t.endsWith(`"`)||t.startsWith(`'`)&&t.endsWith(`'`)?t.slice(1,-1):t===`true`?!0:t===`false`?!1:/^-?\d+(\.\d+)?$/.test(t)?Number(t):t.startsWith(`[`)&&t.endsWith(`]`)?t.slice(1,-1).split(`,`).map(e=>Xc(e)).filter(Boolean):t:``}function Zc(e){let t=e.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);if(!t)return{data:{},content:e.trim()};let[,n,r]=t,i=n.split(/\r?\n/),a={},o=null;for(let e of i){if(!e.trim())continue;let t=e.match(/^\s*-\s+(.*)$/);if(t&&o){Array.isArray(a[o])||(a[o]=[]),a[o].push(Xc(t[1]));continue}let n=e.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);if(n){let[,e,t]=n;o=e,a[e]=t===``?[]:Xc(t);continue}o=null}return{data:a,content:r.trim()}}function Qc(e){if(Array.isArray(e))return e.map(e=>String(e).trim()).filter(Boolean);if(typeof e==`string`){let t=e.trim();return t?[t]:[]}return[]}function $c(e){return Array.from(new Set(e.map(e=>String(e).trim()).filter(Boolean)))}function el(e){return String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function tl(e){return el(e).replace(/`([^`]+)`/g,`<code>$1</code>`).replace(/\*\*([^*]+)\*\*/g,`<strong>$1</strong>`).replace(/\*([^*]+)\*/g,`<em>$1</em>`).replace(/\[([^\]]+)\]\(([^)]+)\)/g,`<a href="$2" target="_blank" rel="noreferrer">$1</a>`)}function nl(e,t){e.length&&=(t.push(`<p>${tl(e.join(` `))}</p>`),0)}function rl(e,t){e.length&&=(t.push(`<ul>${e.map(e=>`<li>${tl(e)}</li>`).join(``)}</ul>`),0)}function il(e){let t=e.split(/\r?\n/),n=[],r=[],i=[],a=[],o=!1;for(let e of t){if(e.trim().startsWith("```")){nl(r,n),rl(i,n),o?(n.push(`<pre><code>${el(a.join(`
`))}</code></pre>`),a.length=0,o=!1):o=!0;continue}if(o){a.push(e);continue}let t=e.match(/^(#{1,3})\s+(.*)$/);if(t){nl(r,n),rl(i,n);let e=t[1].length,a=t[2].trim(),o=Gc(a);n.push(`<h${e} id="${o}">${tl(a)}</h${e}>`);continue}let s=e.match(/^\s*-\s+(.*)$/);if(s){nl(r,n),i.push(s[1].trim());continue}if(!e.trim()){nl(r,n),rl(i,n);continue}r.push(e.trim())}return nl(r,n),rl(i,n),a.length&&n.push(`<pre><code>${el(a.join(`
`))}</code></pre>`),n.join(``)}function al(e){return e.replace(/^---[\s\S]*?---/,``).replace(/```[\s\S]*?```/g,` `).replace(/!\[[^\]]*\]\([^)]*\)/g,` `).replace(/\[[^\]]+\]\(([^)]+)\)/g,` `).replace(/[#>*`_-]/g,` `).replace(/\s+/g,` `).trim()}function ol(e){let t=e.split(/\r?\n/).map(e=>e.match(/^##\s+(.*)$/)).filter(Boolean).map(e=>({heading:e[1].trim(),anchor:Gc(e[1].trim())}));return t.length?t:[{heading:`Overview`,anchor:`overview`}]}function sl(e,t){return t.length?t:$c([e.category||`General`])}function cl(e,t){let{data:n,content:r}=Zc(t),i=e.includes(`/projects/`)?`project`:`entry`,a=ol(r),o={...n,slug:n.slug||Gc(n.title||e.split(`/`).pop().replace(`.md`,``)),content:r,html:il(r),sections:a,excerpt:n.excerpt||al(r).slice(0,180),sourcePath:e};if(i===`project`){let e=$c(Qc(n.tags));return{...o,kind:i,type:`project`,year:String(n.year||new Date().getFullYear()),category:n.category||`Project`,stack:$c(Qc(n.stack)),tags:e,topics:sl(n,e),featured:!!n.featured,links:{github:n.github||``,demo:n.demo||``}}}let s=$c(Qc(n.tags)),c=$c([...Qc(n.relatedProjects),...Qc(n.relatedProject)]);return{...o,kind:i,type:Jc.includes(n.type)?n.type:`topic-note`,date:n.date||`2026-04-21`,category:n.category||`General`,tags:s,topics:sl(n,s),relatedProjects:c,primaryProjectSlug:c[0]||``,visibility:n.visibility||`public`,featured:!!n.featured}}var ll=Object.entries(Kc).map(([e,t])=>cl(e,t)),ul=ll.filter(e=>e.kind===`project`),dl=ll.filter(e=>e.kind===`entry`&&e.visibility!==`private`).sort((e,t)=>new Date(t.date)-new Date(e.date)),fl=new Map(ul.map(e=>[e.slug,[]]));for(let e of dl)for(let t of e.relatedProjects)fl.has(t)||fl.set(t,[]),fl.get(t).push(e);var pl=ul.map(e=>{let t=(fl.get(e.slug)||[]).slice().sort((e,t)=>new Date(e.date)-new Date(t.date));return{...e,relatedEntryCount:t.length,projectLogCount:t.filter(e=>e.type===`project-log`).length,meetingCount:t.filter(e=>e.type===`meeting-note`).length,technicalCount:t.filter(e=>e.type===`technical-note`).length,relatedTopics:$c(t.flatMap(e=>e.topics))}}).sort((e,t)=>String(t.year).localeCompare(String(e.year))),ml=dl,hl=pl.filter(e=>e.featured),gl=new Map;for(let e of ml)for(let t of e.topics)gl.has(t)||gl.set(t,[]),gl.get(t).push(e);var _l=Array.from(gl.entries()).map(([e,t])=>({name:e,count:t.length,items:t.slice().sort((e,t)=>new Date(t.date)-new Date(e.date))})).sort((e,t)=>e.name.localeCompare(t.name,`en`)),vl=_l.map(({name:e,count:t})=>({name:e,count:t}));function yl(e){return ml.find(t=>t.slug===e)}function bl(e){return pl.find(t=>t.slug===e)}function xl(e){return e?.relatedProjects?.length?pl.filter(t=>e.relatedProjects.includes(t.slug)):[]}function Sl(e){return ml.filter(t=>t.relatedProjects.includes(e)).sort((e,t)=>new Date(e.date)-new Date(t.date))}function Cl(e){let t=new Map;for(let n of Sl(e))t.has(n.type)||t.set(n.type,[]),t.get(n.type).push(n);return Array.from(t.entries()).map(([e,t])=>({type:e,label:Tl(e),items:t.slice().sort((e,t)=>new Date(t.date)-new Date(e.date))})).sort((e,t)=>Jc.indexOf(e.type)-Jc.indexOf(t.type))}function wl(e){let t=yl(e);if(!t||t.type!==`project-log`||!t.primaryProjectSlug)return{previous:null,next:null};let n=Sl(t.primaryProjectSlug).filter(e=>e.type===`project-log`),r=n.findIndex(t=>t.slug===e);return{previous:r>0?n[r-1]:null,next:r>=0&&r<n.length-1?n[r+1]:null}}function Tl(e){return Yc.find(t=>t.value===e)?.label||e}var El={class:`hero hero-home`},Dl={class:`hero-actions`},Ol={class:`hero-side hero-side-grid`},kl={class:`stat-card`},Al={class:`stat-card`},jl={class:`stat-card`},Ml={class:`stat-card`},Nl={class:`home-overview home-three`},Pl={class:`panel overview-main`},Fl={class:`overview-head`},Il={class:`stack-list`},Ll={class:`card-tags`},Rl={class:`tag`},zl={key:0,class:`mini-tag`},Bl={key:0},Vl={class:`card-tags`},Hl={class:`panel overview-side`},Ul={class:`overview-head`},Wl={class:`stack-list compact-stack`},Gl={class:`tag`},Kl={class:`project-metrics`},ql={class:`mini-tag`},Jl={class:`mini-tag`},Yl={class:`panel overview-side`},Xl={class:`overview-head`},Zl={class:`toc-tags`},Ql={__name:`HomeView`,setup(e){let t=Y(()=>ml.slice(0,5)),n=Y(()=>ml.filter(e=>e.relatedProjects.length).length);return(e,r)=>{let i=mr(`RouterLink`);return H(),U(`section`,null,[W(`div`,El,[W(`div`,null,[r[2]||=W(`span`,{class:`eyebrow`},`Obsidian → Git → Blog`,-1),r[3]||=W(`h1`,null,`One project can hold docs, logs, meetings, and learning notes`,-1),r[4]||=W(`p`,null,` Public writing lives in Markdown. Each entry can belong to multiple projects, multiple topic tags, and one content type, so your blog works like a lightweight knowledge base instead of a flat post list. `,-1),W(`div`,Dl,[G(i,{class:`button primary`,to:`/notes`},{default:L(()=>[...r[0]||=[K(`Open writing`,-1)]]),_:1}),G(i,{class:`button ghost`,to:`/projects`},{default:L(()=>[...r[1]||=[K(`View projects`,-1)]]),_:1})])]),W(`aside`,Ol,[W(`div`,kl,[W(`strong`,null,O(P(ml).length),1),r[5]||=W(`span`,null,`Public entries`,-1)]),W(`div`,Al,[W(`strong`,null,O(P(pl).length),1),r[6]||=W(`span`,null,`Projects`,-1)]),W(`div`,jl,[W(`strong`,null,O(P(vl).length),1),r[7]||=W(`span`,null,`Topics`,-1)]),W(`div`,Ml,[W(`strong`,null,O(n.value),1),r[8]||=W(`span`,null,`Project-linked notes`,-1)])])]),r[17]||=W(`div`,{class:`section-head`},[W(`h2`,null,`How this version is organized`),W(`p`,null,`Every public Markdown file now has three useful dimensions: type, related projects, and topic tags.`)],-1),W(`div`,Nl,[W(`section`,Pl,[W(`div`,Fl,[r[10]||=W(`h3`,null,`Latest writing`,-1),G(i,{class:`text-link`,to:`/notes`},{default:L(()=>[...r[9]||=[K(`All writing`,-1)]]),_:1})]),W(`div`,Il,[(H(!0),U(V,null,R(t.value,e=>(H(),U(`article`,{key:e.slug,class:`stack-item`},[W(`div`,Ll,[W(`span`,Rl,O(P(Tl)(e.type)),1),e.relatedProjects.length?(H(),U(`span`,zl,[K(O(e.relatedProjects.length)+` project link`,1),e.relatedProjects.length>1?(H(),U(`span`,Bl,`s`)):q(``,!0)])):q(``,!0)]),W(`h3`,null,O(e.title),1),W(`p`,null,O(e.excerpt),1),W(`div`,Vl,[(H(!0),U(V,null,R(e.topics.slice(0,4),e=>(H(),U(`span`,{key:e,class:`mini-tag`},`#`+O(e),1))),128))]),G(i,{class:`text-link`,to:`/notes/${e.slug}`},{default:L(()=>[...r[11]||=[K(`Read entry →`,-1)]]),_:1},8,[`to`])]))),128))])]),W(`section`,Hl,[W(`div`,Ul,[r[13]||=W(`h3`,null,`Featured projects`,-1),G(i,{class:`text-link`,to:`/projects`},{default:L(()=>[...r[12]||=[K(`All projects`,-1)]]),_:1})]),W(`div`,Wl,[(H(!0),U(V,null,R(P(hl),e=>(H(),U(`article`,{key:e.slug,class:`stack-item compact-item`},[W(`span`,Gl,O(e.category),1),W(`h3`,null,O(e.title),1),W(`p`,null,O(e.excerpt),1),W(`div`,Kl,[W(`span`,ql,O(e.relatedEntryCount)+` linked entries`,1),W(`span`,Jl,O(e.projectLogCount)+` logs`,1)]),G(i,{class:`text-link`,to:`/projects/${e.slug}`},{default:L(()=>[...r[14]||=[K(`View project →`,-1)]]),_:1},8,[`to`])]))),128))])]),W(`section`,Yl,[W(`div`,Xl,[r[16]||=W(`h3`,null,`Topics`,-1),G(i,{class:`text-link`,to:`/categories`},{default:L(()=>[...r[15]||=[K(`Open topics`,-1)]]),_:1})]),W(`div`,Zl,[(H(!0),U(V,null,R(P(vl),e=>(H(),Ri(i,{key:e.name,class:`mini-tag mini-tag-link`,to:`/categories#${P(Gc)(e.name)}`},{default:L(()=>[K(O(e.name)+` · `+O(e.count),1)]),_:2},1032,[`to`]))),128))])])])])}}},$l={class:`sidebar-card`},eu={class:`sidebar-title`},tu={class:`sidebar-group`},nu={class:`sidebar-count`},ru=[`onClick`],iu={class:`sidebar-count`},au={__name:`CategorySidebar`,props:{categories:{type:Array,required:!0},modelValue:{type:String,required:!0},total:{type:Number,required:!0},title:{type:String,default:`Topics`},allLabel:{type:String,default:`All topics`}},emits:[`update:modelValue`],setup(e){return(t,n)=>(H(),U(`aside`,$l,[W(`div`,eu,O(e.title),1),W(`div`,tu,[W(`button`,{class:D([`sidebar-link`,{active:e.modelValue===`All`}]),onClick:n[0]||=e=>t.$emit(`update:modelValue`,`All`)},[W(`span`,null,O(e.allLabel),1),W(`span`,nu,O(e.total),1)],2),(H(!0),U(V,null,R(e.categories,n=>(H(),U(`button`,{key:n.name,class:D([`sidebar-link`,{active:e.modelValue===n.name}]),onClick:e=>t.$emit(`update:modelValue`,n.name)},[W(`span`,null,O(n.name),1),W(`span`,iu,O(n.count),1)],10,ru))),128))])]))}},ou={class:`toc-card`},su={class:`toc-list`},cu={key:0,class:`toc-section`},lu={class:`toc-tags`},uu={__name:`SiteOutline`,props:{categories:{type:Array,default:()=>[]}},setup(e){return(t,n)=>{let r=mr(`RouterLink`);return H(),U(`aside`,ou,[n[6]||=W(`div`,{class:`sidebar-title`},`Site outline`,-1),W(`div`,su,[G(r,{class:`toc-link`,to:`/`},{default:L(()=>[...n[0]||=[K(`Home`,-1)]]),_:1}),G(r,{class:`toc-link`,to:`/notes`},{default:L(()=>[...n[1]||=[K(`Writing`,-1)]]),_:1}),G(r,{class:`toc-link`,to:`/projects`},{default:L(()=>[...n[2]||=[K(`Projects`,-1)]]),_:1}),G(r,{class:`toc-link`,to:`/categories`},{default:L(()=>[...n[3]||=[K(`Topics`,-1)]]),_:1}),G(r,{class:`toc-link`,to:`/about`},{default:L(()=>[...n[4]||=[K(`Workflow`,-1)]]),_:1})]),e.categories?.length?(H(),U(`div`,cu,[n[5]||=W(`div`,{class:`toc-label`},`Topic snapshot`,-1),W(`div`,lu,[(H(!0),U(V,null,R(e.categories,e=>(H(),Ri(r,{key:e.name,class:`mini-tag mini-tag-link`,to:`/categories#${P(Gc)(e.name)}`},{default:L(()=>[K(O(e.name)+` · `+O(e.count),1)]),_:2},1032,[`to`]))),128))])])):q(``,!0)])}}},du={class:`type-tabs`},fu=[`onClick`],pu={__name:`TypeTabs`,props:{items:{type:Array,required:!0},modelValue:{type:String,required:!0}},emits:[`update:modelValue`],setup(e){return(t,n)=>(H(),U(`div`,du,[(H(!0),U(V,null,R(e.items,n=>(H(),U(`button`,{key:n.value,class:D([`type-tab`,{active:e.modelValue===n.value}]),onClick:e=>t.$emit(`update:modelValue`,n.value)},O(n.label),11,fu))),128))]))}},mu={class:`library-layout`},hu={key:0,class:`post-list-stack`},gu={class:`list-post-top`},_u={class:`tag`},vu={class:`post-meta`},yu={class:`post-excerpt`},bu={class:`card-tags`},xu={class:`mini-tag`},Su={class:`list-post-foot`},Cu={key:0,class:`inline-toc`},wu={key:0,class:`section-head tight`},Tu={class:`timeline-stack`},Eu={class:`timeline-group-head`},Du={class:`tag`},Ou={class:`post-excerpt`},ku={class:`timeline-list`},Au={class:`timeline-date`},ju={class:`timeline-card`},Mu={class:`card-tags`},Nu={class:`mini-tag`},Pu={class:`post-excerpt`},Fu={key:0,class:`empty-state`},Iu={__name:`NotesView`,setup(e){let t=qt(`All`),n=qt(`all`),r=Y(()=>ml.filter(e=>{let r=t.value===`All`||e.topics.includes(t.value),i=n.value===`all`||e.type===n.value;return r&&i})),i=Y(()=>r.value.filter(e=>e.type!==`project-log`)),a=Y(()=>{let e=ml.filter(e=>{let n=t.value===`All`||e.topics.includes(t.value);return e.type===`project-log`&&n}),n=new Map;for(let t of e)for(let e of t.relatedProjects){if(!n.has(e)){let t=pl.find(t=>t.slug===e);if(!t)continue;n.set(e,{project:t,items:[]})}n.get(e).items.push(t)}return Array.from(n.values()).map(e=>({...e,items:e.items.sort((e,t)=>new Date(e.date)-new Date(t.date))})).sort((e,t)=>e.project.title.localeCompare(t.project.title,`en`))});function o(e){return xl(e).map(e=>e.title)}return(e,r)=>{let s=mr(`RouterLink`);return H(),U(`section`,mu,[G(au,{modelValue:t.value,"onUpdate:modelValue":r[0]||=e=>t.value=e,categories:P(vl),total:P(ml).length,title:`Topics`,"all-label":`All topics`},null,8,[`modelValue`,`categories`,`total`]),W(`div`,null,[r[7]||=W(`div`,{class:`post-list-head panel compact-panel`},[W(`div`,null,[W(`h1`,null,`Writing library`),W(`p`,{class:`post-count`},` Filter by topic tags and content type. A single entry can appear under multiple projects and still stay linked to learning themes like animation, AI, or Unity. `)])],-1),G(pu,{modelValue:n.value,"onUpdate:modelValue":r[1]||=e=>n.value=e,items:P(Yc)},null,8,[`modelValue`,`items`]),n.value===`project-log`?q(``,!0):(H(),U(`div`,hu,[(H(!0),U(V,null,R(i.value,e=>(H(),U(`article`,{key:e.slug,class:`panel list-post-card`},[W(`div`,gu,[W(`span`,_u,O(P(Tl)(e.type)),1),W(`span`,vu,O(P(Wc)(e.date)),1)]),W(`h2`,null,O(e.title),1),W(`p`,yu,O(e.excerpt),1),W(`div`,bu,[W(`span`,xu,O(e.category),1),(H(!0),U(V,null,R(e.topics,e=>(H(),U(`span`,{key:e,class:`mini-tag`},`#`+O(e),1))),128))]),W(`div`,Su,[o(e).length?(H(),U(`span`,Cu,` Projects: `+O(o(e).join(` · `)),1)):q(``,!0),G(s,{class:`button ghost`,to:`/notes/${e.slug}`},{default:L(()=>[...r[2]||=[K(`Read entry`,-1)]]),_:1},8,[`to`])])]))),128))])),n.value===`project-log`||n.value===`all`&&a.value.length?(H(),U(V,{key:1},[n.value===`all`?(H(),U(`div`,wu,[...r[3]||=[W(`h2`,null,`Project timelines`,-1),W(`p`,null,`Project logs stay together by project, even when your other notes are filtered by topic.`,-1)]])):q(``,!0),W(`div`,Tu,[(H(!0),U(V,null,R(a.value,e=>(H(),U(`section`,{key:e.project.slug,class:`panel timeline-group`},[W(`div`,Eu,[W(`div`,null,[W(`span`,Du,O(e.project.category),1),W(`h2`,null,O(e.project.title),1),W(`p`,Ou,O(e.project.excerpt),1)]),G(s,{class:`button ghost`,to:`/projects/${e.project.slug}`},{default:L(()=>[...r[4]||=[K(`Open project`,-1)]]),_:1},8,[`to`])]),W(`div`,ku,[(H(!0),U(V,null,R(e.items,t=>(H(),U(`article`,{key:`${e.project.slug}-${t.slug}`,class:`timeline-item`},[W(`div`,Au,O(P(Wc)(t.date)),1),W(`div`,ju,[W(`div`,Mu,[W(`span`,Nu,O(P(Tl)(t.type)),1),(H(!0),U(V,null,R(t.topics,e=>(H(),U(`span`,{key:e,class:`mini-tag`},`#`+O(e),1))),128))]),W(`h3`,null,O(t.title),1),W(`p`,Pu,O(t.excerpt),1),G(s,{class:`text-link`,to:`/notes/${t.slug}`},{default:L(()=>[...r[5]||=[K(`Read log →`,-1)]]),_:1},8,[`to`])])]))),128))])]))),128)),a.value.length?q(``,!0):(H(),U(`section`,Fu,[...r[6]||=[W(`h2`,null,`No project logs in this filter`,-1),W(`p`,null,[K(`Add a Markdown file with `),W(`code`,null,`type: project-log`),K(` and `),W(`code`,null,`relatedProjects`),K(` to link it.`)],-1)]]))])],64)):q(``,!0)]),G(uu,{categories:P(vl)},null,8,[`categories`])])}}},Lu={class:`toc-card toc-sticky`},Ru={class:`toc-list`},zu=[`href`],Bu={__name:`TableOfContents`,props:{sections:{type:Array,default:()=>[]}},setup(e){return(t,n)=>(H(),U(`aside`,Lu,[n[0]||=W(`div`,{class:`sidebar-title`},`On this page`,-1),W(`div`,Ru,[(H(!0),U(V,null,R(e.sections,e=>(H(),U(`a`,{key:e.anchor,class:`toc-link`,href:`#${e.anchor}`},O(e.heading),9,zu))),128))])]))}},Vu={key:0},Hu={class:`reading-layout`},Uu={class:`post-content`},Wu={class:`detail-top`},Gu={class:`tag`},Ku={class:`card-tags`},qu={class:`mini-tag`},Ju={class:`post-meta`},Yu={key:0,class:`linked-project panel compact-callout`},Xu={class:`card-tags`},Zu=[`innerHTML`],Qu={key:1,class:`log-nav`},$u={key:1,class:`empty-state`},ed={__name:`NoteDetailView`,setup(e){let t=Nc(),n=Y(()=>yl(t.params.slug)),r=Y(()=>xl(n.value||{})),i=Y(()=>wl(t.params.slug));return(e,t)=>{let a=mr(`RouterLink`);return n.value?(H(),U(`section`,Vu,[G(a,{class:`back-link`,to:`/notes`},{default:L(()=>[...t[0]||=[K(`← Back to writing`,-1)]]),_:1}),W(`div`,Hu,[W(`article`,Uu,[W(`div`,Wu,[W(`span`,Gu,O(P(Tl)(n.value.type)),1),W(`div`,Ku,[W(`span`,qu,O(n.value.category),1),(H(!0),U(V,null,R(n.value.topics,e=>(H(),U(`span`,{key:e,class:`mini-tag`},`#`+O(e),1))),128))])]),W(`h1`,null,O(n.value.title),1),W(`div`,Ju,O(P(Wc)(n.value.date)),1),r.value.length?(H(),U(`div`,Yu,[W(`div`,null,[t[1]||=W(`strong`,null,`Linked projects`,-1),W(`p`,null,O(r.value.map(e=>e.title).join(` · `)),1)]),W(`div`,Xu,[(H(!0),U(V,null,R(r.value,e=>(H(),Ri(a,{key:e.slug,class:`button ghost`,to:`/projects/${e.slug}`},{default:L(()=>[K(` Open `+O(e.title),1)]),_:2},1032,[`to`]))),128))])])):q(``,!0),W(`div`,{class:`post-body markdown-body`,innerHTML:n.value.html},null,8,Zu),n.value.type===`project-log`?(H(),U(`div`,Qu,[i.value.previous?(H(),Ri(a,{key:0,class:`button ghost`,to:`/notes/${i.value.previous.slug}`},{default:L(()=>[...t[2]||=[K(` ← Previous log `,-1)]]),_:1},8,[`to`])):q(``,!0),i.value.next?(H(),Ri(a,{key:1,class:`button ghost`,to:`/notes/${i.value.next.slug}`},{default:L(()=>[...t[3]||=[K(`Next log →`,-1)]]),_:1},8,[`to`])):q(``,!0)])):q(``,!0)]),G(Bu,{sections:n.value.sections},null,8,[`sections`])])])):(H(),U(`section`,$u,[t[5]||=W(`h1`,null,`Entry not found`,-1),t[6]||=W(`p`,null,[K(`Create a Markdown file in `),W(`code`,null,`src/content/public`),K(` and add frontmatter with a matching slug.`)],-1),G(a,{class:`button primary`,to:`/notes`},{default:L(()=>[...t[4]||=[K(`Back to writing`,-1)]]),_:1})]))}}},td={class:`panel project-card`},nd={class:`project-cover`},rd={class:`project-badge`},id={class:`project-year`},ad={class:`project-body`},od={class:`post-excerpt`},sd={class:`project-metrics`},cd={class:`mini-tag`},ld={class:`mini-tag`},ud={key:0,class:`mini-tag`},dd={key:1,class:`mini-tag`},fd={class:`card-tags`},pd={class:`project-actions`},md={__name:`ProjectCard`,props:{project:{type:Object,required:!0}},setup(e){return(t,n)=>{let r=mr(`RouterLink`);return H(),U(`article`,td,[W(`div`,nd,[W(`span`,rd,O(e.project.category),1),W(`div`,id,O(e.project.year),1)]),W(`div`,ad,[W(`h3`,null,O(e.project.title),1),W(`p`,od,O(e.project.excerpt),1),W(`div`,sd,[W(`span`,cd,O(e.project.relatedEntryCount)+` linked entries`,1),W(`span`,ld,O(e.project.projectLogCount)+` logs`,1),e.project.technicalCount?(H(),U(`span`,ud,O(e.project.technicalCount)+` tech docs`,1)):q(``,!0),e.project.meetingCount?(H(),U(`span`,dd,O(e.project.meetingCount)+` meetings`,1)):q(``,!0)]),W(`div`,fd,[(H(!0),U(V,null,R(e.project.stack,e=>(H(),U(`span`,{key:e,class:`mini-tag`},O(e),1))),128))]),W(`div`,pd,[G(r,{class:`button ghost`,to:`/projects/${e.project.slug}`},{default:L(()=>[...n[0]||=[K(`View project`,-1)]]),_:1},8,[`to`])])])])}}},hd={class:`project-grid`},gd={__name:`ProjectsView`,setup(e){return(e,t)=>(H(),U(`section`,null,[t[0]||=W(`div`,{class:`post-list-head panel compact-panel project-head`},[W(`div`,null,[W(`h1`,null,`Projects`),W(`p`,{class:`post-count`},`Each project page can hold its own public case study and a time-ordered build log.`)])],-1),W(`div`,hd,[(H(!0),U(V,null,R(P(pl),e=>(H(),Ri(md,{key:e.slug,project:e},null,8,[`project`]))),128))])]))}},_d={key:0},vd={class:`reading-layout`},yd={class:`post-content`},bd={class:`detail-top`},xd={class:`tag`},Sd={class:`card-tags`},Cd={class:`post-meta`},wd={class:`project-intro`},Td={class:`project-metrics summary-row`},Ed={class:`mini-tag`},Dd={class:`mini-tag`},Od={class:`mini-tag`},kd={class:`mini-tag`},Ad={class:`project-link-row`},jd=[`href`],Md=[`href`],Nd=[`innerHTML`],Pd={key:0,class:`timeline-panel`},Fd={class:`section-head tight`},Id={class:`type-group-stack`},Ld={class:`overview-head`},Rd={class:`post-count`},zd={class:`stack-list compact-stack`},Bd={class:`list-post-top`},Vd={class:`tag`},Hd={class:`card-tags`},Ud={key:1,class:`timeline-panel`},Wd={class:`timeline-list`},Gd={class:`timeline-date`},Kd={class:`timeline-card`},qd={class:`card-tags`},Jd={class:`mini-tag`},Yd={class:`post-excerpt`},Xd={key:1,class:`empty-state`},Zd={__name:`ProjectDetailView`,setup(e){let t=Nc(),n=Y(()=>bl(t.params.slug)),r=Y(()=>Sl(t.params.slug)),i=Y(()=>Cl(t.params.slug));return(e,t)=>{let a=mr(`RouterLink`);return n.value?(H(),U(`section`,_d,[G(a,{class:`back-link`,to:`/projects`},{default:L(()=>[...t[0]||=[K(`← Back to projects`,-1)]]),_:1}),W(`div`,vd,[W(`article`,yd,[W(`div`,bd,[W(`span`,xd,O(n.value.category),1),W(`div`,Sd,[(H(!0),U(V,null,R(n.value.stack,e=>(H(),U(`span`,{key:e,class:`mini-tag`},O(e),1))),128)),(H(!0),U(V,null,R(n.value.relatedTopics.slice(0,5),e=>(H(),U(`span`,{key:e,class:`mini-tag`},`#`+O(e),1))),128))])]),W(`h1`,null,O(n.value.title),1),W(`div`,Cd,O(n.value.year)+` project`,1),W(`p`,wd,O(n.value.excerpt),1),W(`div`,Td,[W(`span`,Ed,O(n.value.relatedEntryCount)+` linked entries`,1),W(`span`,Dd,O(n.value.projectLogCount)+` logs`,1),W(`span`,Od,O(n.value.technicalCount)+` tech docs`,1),W(`span`,kd,O(n.value.meetingCount)+` meetings`,1)]),W(`div`,Ad,[n.value.links.github?(H(),U(`a`,{key:0,class:`button ghost`,href:n.value.links.github,target:`_blank`,rel:`noreferrer`},`GitHub`,8,jd)):q(``,!0),n.value.links.demo?(H(),U(`a`,{key:1,class:`button ghost`,href:n.value.links.demo,target:`_blank`,rel:`noreferrer`},`Live demo`,8,Md)):q(``,!0)]),W(`div`,{class:`post-body markdown-body`,innerHTML:n.value.html},null,8,Nd),i.value.length?(H(),U(`section`,Pd,[W(`div`,Fd,[t[3]||=W(`h2`,null,`Related writing by type`,-1),W(`p`,null,[t[1]||=K(`Any public entry with `,-1),W(`code`,null,`relatedProjects: [`+O(n.value.slug)+`]`,1),t[2]||=K(` appears here automatically.`,-1)])]),W(`div`,Id,[(H(!0),U(V,null,R(i.value,e=>(H(),U(`section`,{key:e.type,class:`panel compact-panel inner-panel`},[W(`div`,Ld,[W(`div`,null,[W(`h3`,null,O(e.label),1),W(`p`,Rd,O(e.items.length)+` entries`,1)])]),W(`div`,zd,[(H(!0),U(V,null,R(e.items,e=>(H(),U(`article`,{key:e.slug,class:`stack-item`},[W(`div`,Bd,[W(`span`,Vd,O(P(Wc)(e.date)),1),W(`div`,Hd,[(H(!0),U(V,null,R(e.topics,e=>(H(),U(`span`,{key:e,class:`mini-tag`},`#`+O(e),1))),128))])]),W(`h3`,null,O(e.title),1),W(`p`,null,O(e.excerpt),1),G(a,{class:`text-link`,to:`/notes/${e.slug}`},{default:L(()=>[...t[4]||=[K(`Read entry →`,-1)]]),_:1},8,[`to`])]))),128))])]))),128))])])):q(``,!0),r.value.length?(H(),U(`section`,Ud,[t[6]||=W(`div`,{class:`section-head tight`},[W(`h2`,null,`Chronological timeline`),W(`p`,null,`This keeps meetings, technical docs, logs, and learning notes in one ordered project trail.`)],-1),W(`div`,Wd,[(H(!0),U(V,null,R(r.value,e=>(H(),U(`article`,{key:e.slug,class:`timeline-item`},[W(`div`,Gd,O(P(Wc)(e.date)),1),W(`div`,Kd,[W(`div`,qd,[W(`span`,Jd,O(P(Tl)(e.type)),1),(H(!0),U(V,null,R(e.topics,e=>(H(),U(`span`,{key:e,class:`mini-tag`},`#`+O(e),1))),128))]),W(`h3`,null,O(e.title),1),W(`p`,Yd,O(e.excerpt),1),G(a,{class:`text-link`,to:`/notes/${e.slug}`},{default:L(()=>[...t[5]||=[K(`Read entry →`,-1)]]),_:1},8,[`to`])])]))),128))])])):q(``,!0)]),G(Bu,{sections:n.value.sections},null,8,[`sections`])])])):(H(),U(`section`,Xd,[t[8]||=W(`h1`,null,`Project not found`,-1),t[9]||=W(`p`,null,[K(`Create a Markdown file inside `),W(`code`,null,`src/content/public/projects`),K(` with matching frontmatter.`)],-1),G(a,{class:`button primary`,to:`/projects`},{default:L(()=>[...t[7]||=[K(`Back to projects`,-1)]]),_:1})]))}}},Qd={class:`category-sections`},$d=[`id`],ef={class:`category-panel-head`},tf={class:`post-count`},nf={class:`category-note-list`},rf={class:`timeline-date`},af={class:`card-tags`},of={class:`mini-tag`},sf={class:`post-excerpt`},cf={__name:`CategoriesView`,setup(e){function t(e){return xl(e).map(e=>e.title)}return(e,n)=>{let r=mr(`RouterLink`);return H(),U(`section`,null,[n[2]||=W(`div`,{class:`post-list-head panel compact-panel`},[W(`div`,null,[W(`h1`,null,`Topics`),W(`p`,{class:`post-count`},`Topic pages are now driven by tags, so one entry can belong to several learning themes at once.`)])],-1),W(`div`,Qd,[(H(!0),U(V,null,R(P(_l),e=>(H(),U(`section`,{id:P(Gc)(e.name),key:e.name,class:`panel category-panel`},[W(`div`,ef,[W(`div`,null,[W(`h2`,null,O(e.name),1),W(`p`,tf,O(e.items.length)+` entries`,1)]),G(r,{class:`button ghost`,to:`/notes`},{default:L(()=>[...n[0]||=[K(`Open writing library`,-1)]]),_:1})]),W(`div`,nf,[(H(!0),U(V,null,R(e.items,e=>(H(),U(`article`,{key:e.slug,class:`category-note-item`},[W(`div`,rf,O(P(Wc)(e.date)),1),W(`div`,null,[W(`div`,af,[W(`span`,of,O(P(Tl)(e.type)),1),(H(!0),U(V,null,R(t(e),e=>(H(),U(`span`,{key:e,class:`mini-tag`},O(e),1))),128))]),W(`h3`,null,O(e.title),1),W(`p`,sf,O(e.excerpt),1),G(r,{class:`text-link`,to:`/notes/${e.slug}`},{default:L(()=>[...n[1]||=[K(`Read entry →`,-1)]]),_:1},8,[`to`])])]))),128))])],8,$d))),128))])])}}},lf=(e,t)=>{let n=e.__vccOpts||e;for(let[e,r]of t)n[e]=r;return n},uf={},df={class:`about-card`};function ff(e,t){return H(),U(`section`,df,[...t[0]||=[Ki(`<h1>How to use this version</h1><p> Public writing now lives in <code>src/content/public</code>. Open the repo in Obsidian, create Markdown files, and use frontmatter to describe the entry type, linked projects, and topic tags. </p><div class="checklist-block"><h2>Folder plan</h2><ul><li><code>src/content/public/projects</code> for project overview pages</li><li><code>src/content/public/notes</code> for learning notes and technical docs</li><li><code>src/content/public/logs</code> for project logs, meeting notes, and quick notes</li></ul></div><div class="checklist-block"><h2>Recommended frontmatter</h2><pre><code>---
title: Character animation pipeline
author: You
slug: character-animation-pipeline
date: 2026-04-21
type: technical-note
category: Game Dev
relatedProjects:
  - game-design
tags:
  - animation
  - unity
  - workflow
excerpt: Short one-line summary.
---</code></pre></div><div class="checklist-block"><h2>Type meanings</h2><ul><li><code>topic-note</code> for learning notes or concept summaries</li><li><code>technical-note</code> for process docs, implementation notes, or setup guides</li><li><code>meeting-note</code> for project meetings and discussions</li><li><code>project-log</code> for progress updates in a project timeline</li><li><code>quick-note</code> for short ideas and reflections</li></ul></div><div class="checklist-block"><h2>What stays out of Git</h2><p> Private finance logs and diary entries should stay outside the public build. Keep those in Supabase later, or in a separate private local vault today. </p><p> The hidden utility route <code>/#/ledger-room</code> in this starter still saves only to this browser so you can capture a private draft today without publishing it. </p></div>`,6)]])}var pf=lf(uf,[[`render`,ff]]),mf={class:`ledger-layout`},hf={class:`panel ledger-editor`},gf={class:`panel ledger-history`},_f={key:0,class:`stack-list compact-stack`},vf={class:`tag`},yf={class:`post-meta`},bf={key:1,class:`empty-mini`},xf=`private-ledger-local-v1`,Sf=Mc({history:$s(),routes:[{path:`/`,name:`home`,component:Ql},{path:`/notes`,name:`notes`,component:Iu},{path:`/notes/:slug`,name:`note-detail`,component:ed},{path:`/projects`,name:`projects`,component:gd},{path:`/projects/:slug`,name:`project-detail`,component:Zd},{path:`/categories`,name:`categories`,component:cf},{path:`/about`,name:`about`,component:pf},{path:`/ledger-room`,name:`ledger-room`,component:{__name:`LedgerView`,setup(e){let t=It({title:``,entryType:`money-log`,content:``}),n=qt(r());function r(){try{let e=window.localStorage.getItem(xf);return e?JSON.parse(e):[]}catch{return[]}}function i(){window.localStorage.setItem(xf,JSON.stringify(n.value))}function a(){!t.title||!t.content||(n.value.unshift({id:crypto.randomUUID(),title:t.title,entryType:t.entryType,content:t.content,createdAt:new Date().toISOString()}),i(),t.title=``,t.entryType=`money-log`,t.content=``)}function o(){let e=new Blob([JSON.stringify(n.value,null,2)],{type:`application/json`}),t=URL.createObjectURL(e),r=document.createElement(`a`);r.href=t,r.download=`private-ledger-export.json`,r.click(),URL.revokeObjectURL(t)}function s(){n.value=[],i()}return(e,r)=>(H(),U(`section`,mf,[W(`article`,hf,[r[8]||=W(`div`,{class:`post-list-head`},[W(`div`,null,[W(`h1`,null,`Local private capture`),W(`p`,{class:`post-count`},`This saves only in the current browser. Replace it with Supabase when you are ready.`)])],-1),W(`form`,{class:`ledger-form`,onSubmit:_o(a,[`prevent`])},[W(`label`,null,[r[3]||=W(`span`,null,`Title`,-1),kn(W(`input`,{"onUpdate:modelValue":r[0]||=e=>t.title=e,type:`text`,placeholder:`Today’s finance log`},null,512),[[uo,t.title,void 0,{trim:!0}]])]),W(`label`,null,[r[5]||=W(`span`,null,`Type`,-1),kn(W(`select`,{"onUpdate:modelValue":r[1]||=e=>t.entryType=e},[...r[4]||=[W(`option`,{value:`money-log`},`Money log`,-1),W(`option`,{value:`private-diary`},`Private diary`,-1)]],512),[[fo,t.entryType]])]),W(`label`,null,[r[6]||=W(`span`,null,`Content`,-1),kn(W(`textarea`,{"onUpdate:modelValue":r[2]||=e=>t.content=e,rows:`12`,placeholder:`Write here...`},null,512),[[uo,t.content,void 0,{trim:!0}]])]),W(`div`,{class:`hero-actions`},[r[7]||=W(`button`,{class:`button primary`,type:`submit`},`Save in this browser`,-1),W(`button`,{class:`button ghost`,type:`button`,onClick:o},`Export JSON`)])],32)]),W(`aside`,gf,[W(`div`,{class:`overview-head`},[r[9]||=W(`h2`,null,`Saved entries`,-1),W(`button`,{class:`button ghost`,type:`button`,onClick:s},`Clear all`)]),n.value.length?(H(),U(`div`,_f,[(H(!0),U(V,null,R(n.value,e=>(H(),U(`article`,{key:e.id,class:`stack-item`},[W(`span`,vf,O(e.entryType),1),W(`h3`,null,O(e.title),1),W(`p`,null,O(e.content),1),W(`div`,yf,O(P(Wc)(e.createdAt)),1)]))),128))])):(H(),U(`div`,bf,` No local entries yet. `))])]))}}}],scrollBehavior(e){return e.hash?{el:e.hash,top:88,behavior:`smooth`}:{top:0}}});xo(jo).use(Sf).mount(`#app`);