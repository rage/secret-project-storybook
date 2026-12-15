import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{n as r,t as i}from"./useTranslation-BnXjhgRp.js";import{a,n as o,r as s,t as c}from"./emotion-css.esm-D2eg9Mn3.js";import{$ as l,At as u,Ct as d,D as f,E as p,G as m,L as h,Mt as g,N as _,Nt as v,R as y,T as b,U as x,W as S,X as ee,_ as C,a as w,at as T,b as E,c as D,ct as O,d as k,dt as te,et as ne,f as re,ft as ie,i as A,it as ae,kt as j,l as oe,lt as M,m as N,n as P,nt as se,o as ce,p as F,pt as le,r as ue,s as de,t as fe,tt as pe,u as me,ut as he,w as ge,wt as _e,x as ve,y as ye,yt as I}from"./VisuallyHidden-B3y9XSeU.js";import{t as be}from"./react-dom-B2lTHb2f.js";import{t as L}from"./jsx-runtime-MKhVqBIO.js";import{c as xe,h as Se,i as Ce,m as we,s as Te}from"./atlas-icons-react-DGKOeW6E.js";function Ee(e){let t=(0,R.useRef)(null),n=(0,R.useRef)(void 0),r=(0,R.useCallback)(t=>{if(typeof e==`function`){let n=e,r=n(t);return()=>{typeof r==`function`?r():n(null)}}if(e)return e.current=t,()=>{e.current=null}},[e]);return(0,R.useMemo)(()=>({get current(){return t.current},set current(e){t.current=e,n.current&&=(n.current(),void 0),e!=null&&(n.current=r(e))}}),[r])}var R;function De(){return(De=t((()=>{R=n()})))()}function Oe(e){if(O()&&ae()){if(z==="default"){let t=j(e);Ae=t.documentElement.style.webkitUserSelect,t.documentElement.style.webkitUserSelect=`none`}z=`disabled`}else if(e instanceof HTMLElement||e instanceof SVGElement){let t=`userSelect`in e.style?`userSelect`:`webkitUserSelect`;B.set(e,e.style[t]),e.style[t]=`none`}}function ke(e){if(O()&&ae()){if(z!==`disabled`)return;z=`restoring`,setTimeout(()=>{h(()=>{if(z===`restoring`){let t=j(e);t.documentElement.style.webkitUserSelect===`none`&&(t.documentElement.style.webkitUserSelect=Ae||``),Ae=``,z=`default`}})},300)}else if((e instanceof HTMLElement||e instanceof SVGElement)&&e&&B.has(e)){let t=B.get(e),n=`userSelect`in e.style?`userSelect`:`webkitUserSelect`;e.style[n]===`none`&&(e.style[n]=t),e.getAttribute(`style`)===``&&e.removeAttribute(`style`),B.delete(e)}}var z,Ae,B;function je(){return(je=t((()=>{g(),M(),y(),z=`default`,Ae=``,B=new WeakMap})))()}function Me(e){let t=(0,H.useContext)(de);if(t){let{register:n,ref:r,...i}=t;e=p(i,e),n()}return E(t,e.ref),e}function Ne(e){let{onPress:t,onPressChange:n,onPressStart:r,onPressEnd:i,onPressUp:a,onClick:o,isDisabled:s,isPressed:c,preventFocusOnPress:l,shouldCancelOnPointerExit:u,allowTextSelectionOnPress:f,ref:m,...h}=Me(e),[g,y]=(0,H.useState)(!1),b=(0,H.useRef)({isPressed:!1,ignoreEmulatedMouseEvents:!1,didFirePressStart:!1,isTriggeringEvent:!1,activePointerId:null,target:null,isOverTarget:!1,pointerType:null,disposables:[]}),{addGlobalListener:x,removeAllGlobalListeners:S}=w(),C=(0,H.useCallback)((e,t)=>{let i=b.current;if(s||i.didFirePressStart)return!1;let a=!0;if(i.isTriggeringEvent=!0,r){let n=new ze(`pressstart`,t,e);r(n),a=n.shouldStopPropagation}return n&&n(!0),i.isTriggeringEvent=!1,i.didFirePressStart=!0,y(!0),a},[s,r,n]),E=(0,H.useCallback)((e,r,a=!0)=>{let o=b.current;if(!o.didFirePressStart)return!1;o.didFirePressStart=!1,o.isTriggeringEvent=!0;let c=!0;if(i){let t=new ze(`pressend`,r,e);i(t),c=t.shouldStopPropagation}if(n&&n(!1),y(!1),t&&a&&!s){let n=new ze(`press`,r,e);t(n),c&&=n.shouldStopPropagation}return o.isTriggeringEvent=!1,c},[s,i,n,t]),D=F(E),O=(0,H.useCallback)((e,t)=>{let n=b.current;if(s)return!1;if(a){n.isTriggeringEvent=!0;let r=new ze(`pressup`,t,e);return a(r),n.isTriggeringEvent=!1,r.shouldStopPropagation}return!0},[s,a]),k=F(O),re=(0,H.useCallback)(e=>{let t=b.current;if(t.isPressed&&t.target){t.didFirePressStart&&t.pointerType!=null&&E(V(t.target,e),t.pointerType,!1),t.isPressed=!1,t.isOverTarget=!1,t.activePointerId=null,t.pointerType=null,S(),f||ke(t.target);for(let e of t.disposables)e();t.disposables=[]}},[f,S,E]),A=F(re);(0,H.useEffect)(()=>{s&&b.current.isPressed&&A({currentTarget:b.current.target,shiftKey:!1,ctrlKey:!1,metaKey:!1,altKey:!1})},[s]);let ae=(0,H.useCallback)(e=>{u&&re(e)},[u,re]),M=(0,H.useCallback)(e=>{s||o?.(e)},[s,o]),N=(0,H.useCallback)((e,t)=>{if(!s&&o){let n=new MouseEvent(`click`,e);te(n,t),o(he(n))}},[s,o]),P=(0,H.useMemo)(()=>{let e=b.current,t={onKeyDown(t){if(Fe(t.nativeEvent,t.currentTarget)&&I(t.currentTarget,d(t))){Le(d(t),t.key)&&t.preventDefault();let r=!0;!e.isPressed&&!t.repeat&&(e.target=t.currentTarget,e.isPressed=!0,e.pointerType=`keyboard`,r=C(t,`keyboard`));let i=t.currentTarget;x(j(t.currentTarget),`keyup`,_(t=>{Fe(t,i)&&!t.repeat&&I(i,d(t))&&e.target&&k(V(e.target,t),`keyboard`)},n),!0),r&&t.stopPropagation(),t.metaKey&&T()&&e.metaKeyEvents?.set(t.key,t.nativeEvent)}else t.key===`Meta`&&(e.metaKeyEvents=new Map)},onClick(t){if((!t||I(t.currentTarget,d(t)))&&t&&t.button===0&&!e.isTriggeringEvent&&!ee.isOpening){let n=!0;if(s&&t.preventDefault(),!e.ignoreEmulatedMouseEvents&&!e.isPressed&&(e.pointerType===`virtual`||pe(t.nativeEvent))){let e=C(t,`virtual`),r=k(t,`virtual`),i=D(t,`virtual`);M(t),n=e&&r&&i}else if(e.isPressed&&e.pointerType!==`keyboard`){let r=e.pointerType||t.nativeEvent.pointerType||`virtual`,i=k(V(t.currentTarget,t),r),a=D(V(t.currentTarget,t),r,!0);n=i&&a,e.isOverTarget=!1,M(t),A(t)}e.ignoreEmulatedMouseEvents=!1,n&&t.stopPropagation()}}},n=t=>{if(e.isPressed&&e.target&&Fe(t,e.target)){Le(d(t),t.key)&&t.preventDefault();let n=d(t),r=I(e.target,n);D(V(e.target,t),`keyboard`,r),r&&N(t,e.target),S(),t.key!==`Enter`&&Pe(e.target)&&I(e.target,n)&&!t[Be]&&(t[Be]=!0,ee(e.target,t,!1)),e.isPressed=!1,e.metaKeyEvents?.delete(t.key)}else if(t.key===`Meta`&&e.metaKeyEvents?.size){let t=e.metaKeyEvents;e.metaKeyEvents=void 0;for(let n of t.values())e.target?.dispatchEvent(new KeyboardEvent(`keyup`,n))}};if(typeof PointerEvent<`u`){t.onPointerDown=t=>{if(t.button!==0||!I(t.currentTarget,d(t)))return;if(ne(t.nativeEvent)){e.pointerType=`virtual`;return}e.pointerType=t.pointerType;let i=!0;if(!e.isPressed){e.isPressed=!0,e.isOverTarget=!0,e.activePointerId=t.pointerId,e.target=t.currentTarget,f||Oe(e.target),i=C(t,e.pointerType);let a=d(t);`releasePointerCapture`in a&&(`hasPointerCapture`in a?a.hasPointerCapture(t.pointerId)&&a.releasePointerCapture(t.pointerId):a.releasePointerCapture(t.pointerId)),x(j(t.currentTarget),`pointerup`,n,!1),x(j(t.currentTarget),`pointercancel`,r,!1)}i&&t.stopPropagation()},t.onMouseDown=t=>{if(I(t.currentTarget,d(t))&&t.button===0){if(l){let n=ie(t.target);n&&e.disposables.push(n)}t.stopPropagation()}},t.onPointerUp=t=>{I(t.currentTarget,d(t))&&e.pointerType!==`virtual`&&t.button===0&&!e.isPressed&&k(t,e.pointerType||t.pointerType)},t.onPointerEnter=t=>{t.pointerId===e.activePointerId&&e.target&&!e.isOverTarget&&e.pointerType!=null&&(e.isOverTarget=!0,C(V(e.target,t),e.pointerType))},t.onPointerLeave=t=>{t.pointerId===e.activePointerId&&e.target&&e.isOverTarget&&e.pointerType!=null&&(e.isOverTarget=!1,D(V(e.target,t),e.pointerType,!1),ae(t))};let n=t=>{if(t.pointerId===e.activePointerId&&e.isPressed&&t.button===0&&e.target){if(I(e.target,d(t))&&e.pointerType!=null){let n=!1,r=setTimeout(()=>{e.isPressed&&e.target instanceof HTMLElement&&(n?A(t):(v(e.target),e.target.click()))},80);x(t.currentTarget,`click`,()=>n=!0,!0),e.disposables.push(()=>clearTimeout(r))}else A(t);e.isOverTarget=!1}},r=e=>{A(e)};t.onDragStart=e=>{I(e.currentTarget,d(e))&&A(e)}}return t},[x,s,l,S,f,ae,C,M,N]);return(0,H.useEffect)(()=>{if(!m)return;let e=j(m.current);if(!e||!e.head||e.getElementById(Ve))return;let t=e.createElement(`style`);t.id=Ve;let n=oe(e);n&&(t.nonce=n),t.textContent=`
@layer {
  [${He}] {
    touch-action: pan-x pan-y pinch-zoom;
  }
}
    `.trim(),e.head.prepend(t)},[m]),(0,H.useEffect)(()=>{let e=b.current;return()=>{f||ke(e.target??void 0);for(let t of e.disposables)t();e.disposables=[]}},[f]),{isPressed:c||g,pressProps:p(h,P,{[He]:!0})}}function Pe(e){return e.tagName===`A`&&e.hasAttribute(`href`)}function Fe(e,t){let{key:n,code:r}=e,i=t,a=i.getAttribute(`role`);return(n===`Enter`||n===` `||n===`Spacebar`||r===`Space`)&&!(i instanceof u(i).HTMLInputElement&&!Re(i,n)||i instanceof u(i).HTMLTextAreaElement||i.isContentEditable)&&!((a===`link`||!a&&Pe(i))&&n!==`Enter`)}function V(e,t){let n=t.clientX,r=t.clientY;return{currentTarget:e,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,metaKey:t.metaKey,altKey:t.altKey,clientX:n,clientY:r,key:t.key}}function Ie(e){return e instanceof HTMLInputElement?!1:e instanceof HTMLButtonElement?e.type!==`submit`&&e.type!==`reset`:!Pe(e)}function Le(e,t){return T()&&t===`Enter`?!1:e instanceof HTMLInputElement?t===`Enter`&&(e.type===`checkbox`||e.type===`radio`)?!1:!Re(e,t):Ie(e)}function Re(e,t){return e.type===`checkbox`||e.type===`radio`?t===` `:Ue.has(e.type)}var H,ze,Be,Ve,He,Ue;function We(){return(We=t((()=>{le(),je(),_e(),me(),g(),M(),se(),f(),l(),D(),N(),ce(),ve(),be(),H=n(),ze=class{#e;constructor(e,t,n,r){this.#e=!0;let i=(r?.target??n.currentTarget)?.getBoundingClientRect(),a,o=0,s,c=null;n.clientX!=null&&n.clientY!=null&&(s=n.clientX,c=n.clientY),i&&(s!=null&&c!=null?(a=s-i.left,o=c-i.top):(a=i.width/2,o=i.height/2)),this.type=e,this.pointerType=t,this.target=n.currentTarget,this.shiftKey=n.shiftKey,this.metaKey=n.metaKey,this.ctrlKey=n.ctrlKey,this.altKey=n.altKey,this.x=a,this.y=o,this.key=n.key}continuePropagation(){this.#e=!1}get shouldStopPropagation(){return this.#e}},Be=Symbol(`linkClicked`),Ve=`react-aria-pressable-style`,He=`data-react-aria-pressable`,Ue=new Set([`checkbox`,`radio`,`range`,`color`,`file`,`image`,`button`,`submit`,`reset`])})))()}function Ge(e,t){let{elementType:n=`button`,isDisabled:r,onPress:i,onPressStart:a,onPressEnd:o,onPressUp:s,onPressChange:c,preventFocusOnPress:l,allowFocusWhenDisabled:u,onClick:d,href:f,target:m,rel:h,type:g=`button`}=e,_;_=n===`button`?{type:g,disabled:r,form:e.form,formAction:e.formAction,formEncType:e.formEncType,formMethod:e.formMethod,formNoValidate:e.formNoValidate,formTarget:e.formTarget,name:e.name,value:e.value}:{role:`button`,href:n===`a`&&!r?f:void 0,target:n===`a`?m:void 0,type:n===`input`?g:void 0,disabled:n===`input`?r:void 0,"aria-disabled":!r||n===`input`?void 0:r,rel:n===`a`?h:void 0};let{pressProps:v,isPressed:y}=Ne({onPressStart:a,onPressEnd:o,onPressChange:c,onPress:i,onPressUp:s,onClick:d,isDisabled:r,preventFocusOnPress:l,ref:t}),{focusableProps:b}=C(e,t);u&&(b.tabIndex=r?-1:b.tabIndex);let x=p(b,v,k(e,{labelable:!0}));return{isPressed:y,buttonProps:p(_,x,{"aria-haspopup":e[`aria-haspopup`],"aria-expanded":e[`aria-expanded`],"aria-controls":e[`aria-controls`],"aria-pressed":e[`aria-pressed`],"aria-current":e[`aria-current`],"aria-disabled":e[`aria-disabled`]})}}function Ke(){return(Ke=t((()=>{re(),f(),ye(),We()})))()}function qe(e={}){let{autoFocus:t=!1,isTextInput:n,within:r}=e,i=(0,U.useRef)({isFocused:!1,isFocusVisible:t||x()}),[a,o]=(0,U.useState)(!1),[s,c]=(0,U.useState)(()=>i.current.isFocused&&i.current.isFocusVisible),l=(0,U.useCallback)(()=>c(i.current.isFocused&&i.current.isFocusVisible),[]),u=(0,U.useCallback)(e=>{i.current.isFocused=e,i.current.isFocusVisible=x(),o(e),l()},[l]);S(e=>{i.current.isFocusVisible=e,l()},[n,a],{enabled:a,isTextInput:n});let{focusProps:d}=ge({isDisabled:r,onFocusChange:u}),{focusWithinProps:f}=ue({isDisabled:!r,onFocusWithinChange:u});return{isFocused:a,isFocusVisible:s,focusProps:r?f:d}}var U;function Je(){return(Je=t((()=>{m(),b(),A(),U=n()})))()}function Ye(){$e=!0,setTimeout(()=>{$e=!1},500)}function Xe(e){e.pointerType===`touch`&&Ye()}function Ze(){let e=j(null);if(e!==void 0)return et===0&&typeof PointerEvent<`u`&&e.addEventListener(`pointerup`,Xe),et++,()=>{et--,!(et>0)&&typeof PointerEvent<`u`&&e.removeEventListener(`pointerup`,Xe)}}function Qe(e){let{onHoverStart:t,onHoverChange:n,onHoverEnd:r,isDisabled:i}=e,[a,o]=(0,W.useState)(!1),s=(0,W.useRef)({isHovered:!1,ignoreEmulatedMouseEvents:!1,pointerType:``,target:null}).current;(0,W.useEffect)(Ze,[]);let{addGlobalListener:c,removeAllGlobalListeners:l}=w(),{hoverProps:u,triggerHoverEnd:f}=(0,W.useMemo)(()=>{let e=(e,r)=>{if(s.pointerType=r,i||r===`touch`||s.isHovered||!I(e.currentTarget,d(e)))return;s.isHovered=!0;let l=e.currentTarget;s.target=l,c(j(d(e)),`pointerover`,e=>{s.isHovered&&s.target&&!I(s.target,d(e))&&a(e,e.pointerType)},{capture:!0}),t&&t({type:`hoverstart`,target:l,pointerType:r}),n&&n(!0),o(!0)},a=(e,t)=>{let i=s.target;s.pointerType=``,s.target=null,t!==`touch`&&s.isHovered&&i&&(s.isHovered=!1,l(),r&&r({type:`hoverend`,target:i,pointerType:t}),n&&n(!1),o(!1))},u={};return typeof PointerEvent<`u`&&(u.onPointerEnter=t=>{$e&&t.pointerType===`mouse`||e(t,t.pointerType)},u.onPointerLeave=e=>{!i&&I(e.currentTarget,d(e))&&a(e,e.pointerType)}),{hoverProps:u,triggerHoverEnd:a}},[t,n,r,i,s,c,l]);return(0,W.useEffect)(()=>{i&&f({currentTarget:s.target},s.pointerType)},[i]),{hoverProps:u,isHovered:a}}var W,$e,et;function tt(){return(tt=t((()=>{_e(),g(),ce(),W=n(),$e=!1,et=0})))()}function nt(...e){let t=e.filter(e=>typeof e==`string`&&e.length>0).join(` `);return t.length>0?t:void 0}var rt;function it(){return(it=t((()=>{rt=`aria`})))()}function at(e){let t={};for(let[n,r]of Object.entries(e))r!==void 0&&(t[n]=r);return t}function ot(e,t){return e?t:{}}function st(){return(st=t((()=>{})))()}function ct(e){return Pt[e]}function lt(e){return o(ft,e.variant===`link`?void 0:Nt[e.size],ct(e.variant),e.variant===`icon`?Ft[e.size]:void 0,e.variant===`link`&&e.linkAppearance===`quiet`?Mt:void 0,e.isFullWidth&&e.variant!==`link`?bt:void 0)}var ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,Dt,Ot,kt,At,jt,Mt,Nt,Pt,Ft;function It(){return(It=t((()=>{s(),c`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
`,ut=`
  &[aria-disabled="true"],
  &:disabled {
    opacity: var(--btn-disabled-opacity);
    cursor: default;
    transition: none;
  }

  /* An aria-disabled anchor stays tabbable and would otherwise still navigate when clicked. */
  &[aria-disabled="true"] {
    pointer-events: none;
  }

  &:disabled:hover {
    cursor: not-allowed;
  }
`,dt=c`
  ${ut}

  &[aria-disabled="true"] {
    text-decoration: none;
  }
`,ft=c`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  vertical-align: middle;
  gap: var(--control-gap);

  border-radius: var(--control-radius);
  font-weight: 600;
  line-height: 1;
  text-decoration: none;
  /* A button that wraps to two lines has already lost its shape. A label too long to fit wants
     shortening; a caller that cannot shorten it overrides this through its own className. */
  white-space: nowrap;

  border: 1px solid transparent;
  background: transparent;
  color: inherit;

  cursor: pointer;
  user-select: none;

  transition: var(--btn-transition);

  outline: none;
  &:focus-visible {
    box-shadow:
      0 0 0 var(--focus-ring-offset) var(--focus-ring-offset-color),
      0 0 0 calc(var(--focus-ring-offset) + var(--focus-ring-width)) var(--focus-ring-color);
  }

  ${ut}

  /* Pressed state (hook-driven) */
  &[data-pressed="true"] {
    transform: translateY(var(--btn-pressed-offset)) scale(0.98);
    transition: var(--btn-press-transition);
  }

  /* Subtle loading hint */
  &[aria-busy="true"] {
    opacity: var(--btn-loading-opacity);
  }
`,pt=c`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--control-gap);
`,mt=c`
  opacity: 0;
`,ht=c`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  line-height: 0;

  & > svg {
    width: 1em;
    height: 1em;
  }
`,gt=c`
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  pointer-events: none;
`,_t=c`
  height: var(--control-height-sm);
  padding: 0 var(--control-padding-x-sm);
  font-size: var(--font-size-sm);
`,vt=c`
  height: var(--control-height-md);
  padding: 0 var(--control-padding-x-md);
  font-size: var(--font-size-md);
`,yt=c`
  height: var(--control-height-lg);
  padding: 0 var(--control-padding-x-lg);
  font-size: var(--font-size-lg);
`,bt=c`
  width: 100%;
`,xt=c`
  padding-inline: var(--btn-icon-padding-x-sm);
`,St=c`
  padding-inline: var(--btn-icon-padding-x-md);
`,Ct=c`
  padding-inline: var(--btn-icon-padding-x-lg);
`,wt=(e,t,n=`hover`)=>{let r=n===`hover`?`-hover`:``;return c`
    background: var(--btn-${e}-bg);
    color: var(--btn-${e}-fg);
    border-color: var(--btn-${e}-border);

    &:hover:not(:disabled):not([aria-disabled="true"]),
    &:focus-visible:not(:disabled):not([aria-disabled="true"]) {
      background: var(--btn-${e}-bg${r});
      color: var(--btn-${e}-fg${r});
      border-color: var(--btn-${e}-border${r});

      box-shadow:
        var(--btn-${e}-shadow-hover),
        inset 0 0 0 var(--btn-${e}-outline-width) ${t};
    }

    &[data-pressed="true"] {
      background: var(--btn-${e}-bg-pressed);
      box-shadow: var(--btn-pressed-shadow);
    }
  `},Tt=wt(`primary`,`var(--btn-primary-bg)`),Et=wt(`secondary`,`var(--btn-secondary-bg)`),Dt=wt(`tertiary`,`var(--btn-tertiary-bg-hover)`),Ot=c`
  background: var(--btn-danger-bg);
  color: var(--btn-danger-fg);
  border-color: var(--btn-danger-border);

  &:hover:not(:disabled):not([aria-disabled="true"]) {
    background: var(--btn-danger-bg-hover);
    border-color: var(--btn-danger-bg-hover);
  }

  /* Danger communicates pressed state by fill weight alone: cancels rootBaseCss's press translate. */
  &[data-pressed="true"] {
    background: var(--btn-danger-bg-pressed);
    border-color: var(--btn-danger-bg-pressed);
    box-shadow: var(--btn-pressed-shadow);
    transform: none;
  }
`,kt=wt(`primary`,`var(--btn-primary-bg)`,`resting`),At=c`
  background: var(--btn-icon-bg);
  color: var(--btn-icon-fg);
  border-color: var(--btn-icon-border);
  box-shadow: none;

  &:hover:not(:disabled):not([aria-disabled="true"]) {
    background: var(--btn-icon-bg-hover);
    color: var(--btn-icon-fg-hover);
    border-color: var(--btn-icon-border-hover);
    box-shadow: var(--btn-icon-shadow-hover);
  }

  &:focus-visible:not(:disabled):not([aria-disabled="true"]) {
    background: var(--btn-icon-bg-hover);
    color: var(--btn-icon-fg-hover);
    border-color: var(--btn-icon-border-hover);
  }

  &[data-pressed="true"] {
    background: var(--btn-icon-bg-pressed);
    color: var(--btn-icon-fg-pressed);
    box-shadow: none;
  }
`,jt=c`
  display: inline;
  height: auto;
  padding: 0;
  border: 0;
  color: var(--btn-link-fg);
  font: inherit;
  line-height: inherit;
  text-align: start;
  text-decoration: underline;
  text-underline-offset: 0.15em;
  white-space: normal;

  /* An inline-flex child would not carry the underline. */
  > span {
    display: inline;
  }

  &:hover:not(:disabled):not([aria-disabled="true"]) {
    color: var(--btn-link-fg-hover);
  }

  &[data-pressed="true"] {
    transform: none;
  }
`,Mt=c`
  text-decoration: none;

  &:hover:not(:disabled):not([aria-disabled="true"]),
  &:focus-visible {
    text-decoration: underline;
  }
`,Nt={small:_t,medium:vt,large:yt},Pt={primary:Tt,secondary:Et,tertiary:Dt,icon:At,danger:Ot,selected:kt,link:jt},Ft={small:xt,medium:St,large:Ct}})))()}function Lt(e,t){let n=Rt[e],r=zt[e],i=Bt[t];return c`
    display: inline-block;
    width: ${n}px;
    height: ${n}px;
    border-radius: var(--radius-full);
    border: ${r}px solid ${i};
    border-right-color: transparent;
    animation: ${Vt} var(--duration-spin) var(--ease-linear) infinite;

    @media (prefers-reduced-motion: reduce) {
      animation: ${Ht} var(--duration-slow) steps(2, jump-none) infinite;
    }

    @media (forced-colors: active) {
      border-color: CanvasText;
      border-right-color: transparent;
    }
  `}var Rt,zt,Bt,Vt,Ht;function Ut(){return(Ut=t((()=>{s(),Rt={sm:16,md:20,lg:24},zt={sm:2,md:2,lg:3},Bt={accent:`var(--color-green-600)`,current:`currentColor`,inverse:`var(--color-clear-50)`},Vt=a`
  to {
    transform: rotate(360deg);
  }
`,Ht=a`
  0%, 49.99% {
    opacity: 1;
  }
  50%, 100% {
    opacity: 0.45;
  }
`})))()}var Wt,G,Gt;function Kt(){return(Kt=t((()=>{s(),Wt=e(n()),f(),Ke(),De(),P(),i(),it(),It(),Ut(),G=L(),Gt=Wt.forwardRef(function(e,t){let{variant:n=`primary`,size:i=`medium`,icon:a,iconPosition:s=`start`,isLoading:c=!1,loadingLabel:l,isFullWidth:u=!1,appearance:d,disabled:f=!1,disabledReason:m,children:h,onPress:g,onPressStart:_,onPressEnd:v,onPressChange:y,onPressUp:b,"aria-describedby":x,"aria-labelledby":S,"aria-label":ee,formAction:C,autoFocus:w,onClick:T,onPointerDown:E,onPointerUp:D,onPointerCancel:O,onKeyDown:k,onKeyUp:te,onFocus:ne,onBlur:re,className:ie,domProps:A,name:ae,"data-testid":j}=e,{t:oe}=r(`shared-module`),M=l??oe(`button.loading`),N=f||c,P=!N&&!!m,se=Wt.useId(),ce=Wt.useId(),F=Wt.useId(),le=nt(x,c?se:void 0,P?ce:void 0),ue=ee,de=ue?void 0:S??F,pe=Ee(t),{buttonProps:me,isPressed:he}=Ge({isDisabled:N,...at({...P?{}:{onPress:g,onClick:T,onPressStart:_,onPressEnd:v,onPressChange:y,onPressUp:b},"aria-label":ue,"aria-describedby":le,"aria-labelledby":de,autoFocus:w})},pe),ge=o(lt({size:i,variant:n,isFullWidth:u,linkAppearance:d}),ie),_e=p(me,A??{},{onPointerDown:E,onPointerUp:D,onPointerCancel:O,onKeyDown:k,onKeyUp:te,onFocus:ne,onBlur:re},P?{"aria-disabled":!0,onClick:e=>e.preventDefault()}:{});return(0,G.jsxs)(`button`,{..._e,ref:pe,className:ge,"data-pressed":he?`true`:`false`,"data-disabled-reason":c?`loading`:N||P?`disabled`:void 0,"data-testid":j,"aria-busy":c?`true`:void 0,formAction:C,disabled:N,type:e.type??`button`,name:ae,children:[(0,G.jsxs)(`span`,{className:o(pt,c?mt:void 0),children:[a&&s===`start`?(0,G.jsx)(`span`,{className:ht,children:a}):null,(0,G.jsx)(`span`,{id:de===F?F:void 0,children:h}),a&&s===`end`?(0,G.jsx)(`span`,{className:ht,children:a}):null]}),c?(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(`span`,{className:gt,"aria-hidden":`true`,children:(0,G.jsx)(`span`,{className:Lt(`sm`,`current`)})}),(0,G.jsx)(fe,{id:se,children:M})]}):null,P?(0,G.jsx)(fe,{id:ce,children:m}):null]})})})))()}function qt(e){return`@media (min-width: ${Yt[e]}px)`}function Jt(e){return`@media (max-width: ${Yt[e]-.02}px)`}var Yt;function Xt(){return(Xt=t((()=>{Yt={xs:480,sm:576,md:768,lg:992,xl:1200}})))()}function Zt({direction:e,className:t}){return(0,Qt.jsx)(`svg`,{"aria-hidden":`true`,className:o($t,t),fill:`none`,viewBox:`0 0 12 12`,xmlns:`http://www.w3.org/2000/svg`,children:(0,Qt.jsx)(`path`,{d:e===`left`?`M7.5 2.25L3.75 6l3.75 3.75`:`M4.5 2.25L8.25 6 4.5 9.75`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`})})}var Qt,$t;function en(){return(en=t((()=>{s(),Qt=L(),$t=c`
  width: 1em;
  height: 1em;
`})))()}function tn(){return(tn=t((()=>{})))()}async function nn(e){if(navigator.clipboard?.writeText&&await navigator.clipboard.writeText(e).then(()=>!0,()=>!1))return;let t=document.createElement(`textarea`);t.value=e,t.style.position=an,t.style.opacity=`0`,document.body.append(t),t.select();let n=document.execCommand(on);if(t.remove(),!n)throw Error(sn)}function rn(e,t,n){K.useLayoutEffect(()=>{let r=t.current,i=n.current;if(!e||!r||!i)return;let a=typeof i.showPopover==`function`,o=()=>{let e=r.getBoundingClientRect();i.style.left=`${e.left+e.width/2}px`,i.style.top=`${e.top}px`};return o(),a&&i.showPopover(),window.addEventListener(`scroll`,o,{capture:!0,passive:!0}),window.addEventListener(`resize`,o),()=>{window.removeEventListener(`scroll`,o,{capture:!0}),window.removeEventListener(`resize`,o),a&&i.isConnected&&i.hidePopover()}},[e,t,n])}var K,q,an,on,sn,cn,ln,un,J,dn,fn,pn,mn,hn,gn,_n,vn,yn,bn;function xn(){return(xn=t((()=>{s(),Se(),K=e(n()),f(),Ke(),Je(),tt(),P(),i(),tn(),q=L(),an=`fixed`,on=`copy`,sn=`Copy command was unsuccessful`,cn=`manual`,ln=2e3,un=16,J={IDLE:`idle`,COPIED:`copied`,ERROR:`error`},dn=a`
  from {
    transform: scale(0.6);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
`,fn=c`
  display: inline-flex;
  flex: none;
`,pn=c`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: var(--copy-button-target);
  min-height: var(--copy-button-target);
  padding: 0;
  border: 0;
  border-radius: var(--radius-1);
  background: none;
  color: var(--copy-button-fg);
  cursor: pointer;
  font: inherit;
  font-size: var(--font-size-1);
  line-height: 1;
  transition:
    color var(--duration-fast) var(--ease-standard),
    background-color var(--duration-fast) var(--ease-standard);

  &:hover,
  &[data-pressed="true"] {
    background: var(--copy-button-surface-hover);
    color: var(--copy-button-fg-hover);
  }
  &:focus-visible {
    outline: var(--focus-ring-width) solid var(--copy-button-focus-ring);
    outline-offset: var(--focus-ring-offset);
  }
  &[aria-disabled="true"] {
    cursor: not-allowed;
    opacity: 0.5;
  }
  &[aria-disabled="true"]:hover {
    background: none;
    color: var(--copy-button-fg);
  }
`,mn={small:c`
    --copy-button-target: 24px;
  `,medium:c`
    --copy-button-target: 32px;
  `},hn=c`
  padding-inline: var(--space-2);
`,gn=c`
  min-width: 0;
  min-height: 0;
  padding: 0;
  font-size: var(--font-size-0);
  line-height: 1.4;
  text-decoration: underline;
  text-underline-offset: 2px;

  &:hover,
  &[data-pressed="true"] {
    background: none;
  }
`,_n=c`
  display: inline-flex;
  animation: ${dn} var(--duration-fast) var(--ease-standard);

  &[data-status="copied"] {
    color: var(--copy-button-success-fg);
  }
  &[data-status="error"] {
    color: var(--copy-button-error-fg);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,vn=c`
  width: ${un}px;
  height: ${un}px;
  color: currentColor;
`,yn=c`
  position: fixed;
  inset: auto;
  margin: 0;
  overflow: visible;
  transform: translate(-50%, calc(-100% - var(--space-2)));
  padding: var(--space-1) var(--space-3);
  border: 0;
  border-radius: var(--radius-1);
  background: var(--copy-button-tooltip-surface);
  color: var(--copy-button-tooltip-fg);
  font-family: var(--font-sans);
  font-size: var(--font-size-1);
  line-height: 1.4;
  white-space: nowrap;
  pointer-events: none;
  display: none;

  &[data-show="true"] {
    display: block;
  }
`,bn=({value:e,label:t,children:n,disabled:i=!1,disabledReason:a,appearance:s=`button`,size:c=`small`,className:l,"data-testid":u})=>{let{t:d}=r(`shared-module`),f=t??d(`copy-button.copy`),m=K.useRef(null),h=K.useRef(null),[g,_]=K.useState(J.IDLE),v=K.useRef(null);K.useEffect(()=>()=>{v.current&&clearTimeout(v.current)},[]);let{buttonProps:y,isPressed:b}=Ge({"aria-label":f,onPress:async()=>{if(i)return;let t=J.COPIED;try{await nn(e)}catch{t=J.ERROR}_(t),v.current&&clearTimeout(v.current),v.current=setTimeout(()=>_(J.IDLE),ln)}},m),{hoverProps:x,isHovered:S}=Qe({}),{focusProps:ee,isFocusVisible:C}=qe(),w=g===J.COPIED?d(`copy-button.copied`):g===J.ERROR?d(`copy-button.failed`):``,T=i?a??f:w||f,E=S||C||g!==J.IDLE;return rn(E,m,h),(0,q.jsxs)(`span`,{className:fn,children:[(0,q.jsx)(`button`,{...p(y,x,ee),ref:m,className:o(pn,mn[c],n!==void 0&&hn,s===`link`&&gn,l),type:`button`,"aria-disabled":i||void 0,"data-pressed":b,"data-testid":u,children:n??(0,q.jsxs)(`span`,{"aria-hidden":`true`,className:_n,"data-status":g,children:[g===J.IDLE&&(0,q.jsx)(`data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'%20standalone='no'?%3e%3c!--%20Modified%20from%20Atlas%20Icons%20page%20icon%20(MIT%20License)%20-%20https://github.com/Vectopus/Atlas-icons-font%20--%3e%3csvg%20viewBox='0%200%2024%2024'%20stroke-width='1.5'%20width='24'%20height='24'%20color='%23000000'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%3e%3cdefs%3e%3cstyle%3epolygon,%20polyline%20{fill:none;stroke:currentColor;stroke-miterlimit:10;}%3c/style%3e%3c/defs%3e%3cpolygon%20points='16.77%208.18%2016.77%2022.5%203.41%2022.5%203.41%205.32%2016.77%205.32%2016.77%208.18'%20/%3e%3cpolyline%20points='16.77%2018.68%2020.59%2018.68%2020.59%204.36%2020.59%201.5%207.23%201.5%207.23%205.32'%20/%3e%3c/svg%3e`,{viewBox:`0 0 24 24`,className:vn}),g===J.COPIED&&(0,q.jsx)(Ce,{size:un}),g===J.ERROR&&(0,q.jsx)(we,{size:un})]},g)}),(0,q.jsx)(`span`,{ref:h,popover:cn,className:yn,"data-show":E,"aria-hidden":`true`,children:T}),(0,q.jsx)(fe,{children:(0,q.jsx)(`span`,{"aria-live":`polite`,children:w})})]})}})))()}var Y,Sn,Cn,wn,Tn,En,Dn,On,kn,An,jn,Mn,Nn,Pn,Fn,In,Ln,Rn,zn,Bn,Vn;function Hn(){return(Hn=t((()=>{s(),n(),Y=L(),Sn=`30rem`,Cn=c`
  display: grid;
  /* minmax(0, …) on both: without it the longest unwrapped label sets the label column and a long
     unbroken value (a masked address, an id) overflows the value column. */
  grid-template-columns: minmax(0, max-content) minmax(0, 1fr);
  gap: var(--space-2) var(--space-4);
  /* The label is smaller than its value; top-aligned, it would sit above the value's line. */
  align-items: baseline;
  margin: 0;

  @media (max-width: ${Sn}) {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-3);
  }
`,wn=c`
  display: grid;
  gap: var(--space-3);
  margin: 0;
`,Tn=c`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--space-2) var(--space-4-5);
  margin: 0;
`,En=c`
  --description-list-label-size: var(--font-size-0);
  --description-list-value-size: var(--font-size-1);
  row-gap: var(--space-2);
`,Dn=c`
  display: contents;

  @media (max-width: ${Sn}) {
    display: grid;
    gap: var(--space-1);
  }
`,On=c`
  display: inline-flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--space-2);
  min-width: 0;
`,kn=c`
  color: var(--description-list-label-fg);
  font-size: var(--description-list-label-size, var(--font-size-1));
  font-weight: 500;
`,An=c`
  margin: 0;
  min-width: 0;
  color: var(--description-list-value-fg);
  font-size: var(--description-list-value-size, var(--font-size-2));
  overflow-wrap: anywhere;
`,jn=c`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--space-1) var(--space-4);
`,Mn=c`
  flex: 1 1 auto;
  min-width: 0;
`,Nn=c`
  display: inline-flex;
  flex-wrap: wrap;
  gap: var(--space-3-5);
  margin-inline-start: auto;
  font-size: var(--font-size-1);
`,Pn=c`
  display: block;
  color: var(--description-list-secondary-fg);
  font-size: var(--font-size-1);
`,Fn=c`
  display: grid;
  gap: var(--space-4-5);
`,In=c`
  display: grid;
  gap: var(--space-3);
  min-width: 0;
`,Ln=c`
  margin: 0;
  color: var(--description-list-section-fg);
  font-size: var(--font-size-1);
  font-weight: 600;
  line-height: 1.3;
`,Rn={inline:Cn,stacked:wn,row:Tn},zn={inline:Dn,stacked:void 0,row:On},Bn=({items:e,layout:t,size:n,className:r,"data-testid":i})=>(0,Y.jsx)(`dl`,{className:o(Rn[t],n===`compact`&&En,r),"data-testid":i,children:e.map((e,n)=>{let r=e.secondary?(0,Y.jsx)(`span`,{className:Pn,children:e.secondary}):null;return(0,Y.jsxs)(`div`,{className:zn[t],children:[(0,Y.jsx)(`dt`,{className:kn,children:e.label}),e.aside?(0,Y.jsxs)(`dd`,{className:o(An,jn),children:[(0,Y.jsxs)(`span`,{className:Mn,children:[e.value,r]}),(0,Y.jsx)(`span`,{className:Nn,children:e.aside})]}):(0,Y.jsxs)(`dd`,{className:An,children:[e.value,r]})]},n)})}),Vn=({items:e,sections:t,sectionHeadingLevel:n=3,layout:r=`inline`,size:i=`default`,className:a,"data-testid":s})=>{if(t===void 0)return(0,Y.jsx)(Bn,{items:e,layout:r,size:i,className:a,"data-testid":s});let c=`h${n}`;return(0,Y.jsx)(`div`,{className:o(Fn,a),"data-testid":s,children:t.map((e,t)=>(0,Y.jsxs)(`div`,{className:In,children:[(0,Y.jsx)(c,{className:Ln,children:e.label}),(0,Y.jsx)(Bn,{items:e.items,layout:r,size:i})]},t))})}})))()}var Un,X,Wn,Gn,Kn,qn,Jn,Yn,Xn,Zn,Qn,$n,er,tr;function nr(){return(nr=t((()=>{s(),Un=e(n()),Ke(),en(),X=L(),Wn=`right`,Gn=c`
  border: 1px solid var(--color-clear-300);
  border-radius: var(--surface-radius);
  overflow: hidden;
  background: var(--color-clear-50);
`,Kn=c`
  border: none;
  border-radius: 0;
  overflow: visible;
  background: none;
`,qn=c`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
  width: 100%;
  padding: var(--space-4);
  border: none;
  background: transparent;
  text-align: left;
  cursor: pointer;
  color: var(--color-gray-700);
  font: inherit;

  &:focus-visible {
    outline: var(--focus-ring-width) solid var(--focus-ring-color);
    outline-offset: calc(var(--focus-ring-offset) * -1);
  }
`,Jn=c`
  padding: var(--space-2) 0;
`,Yn=c`
  display: flex;
  align-items: center;
  gap: var(--space-3);
  flex: 1 1 auto;
  min-width: 0;
`,Xn=c`
  display: inline-flex;
  flex: none;
  transition: transform 0.2s ease;
  color: var(--color-gray-600);

  &[data-expanded="true"] {
    transform: rotate(90deg);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Zn=c`
  flex: 1 1 auto;
  min-width: 0;
  font-weight: 600;
`,Qn=c`
  /* Shrinkable, so a summary too long for the row drops under the title instead of crushing it
     to nothing and painting over it. */
  flex: 0 1 auto;
  min-width: 0;
  color: var(--color-gray-500);
  font-size: var(--font-size-1);
  font-weight: 400;
`,$n=c`
  padding: 0 var(--space-4) var(--space-4);
`,er=c`
  padding: 0 0 var(--space-3);
`,tr=({title:e,summary:t,defaultExpanded:n=!1,expanded:r,onExpandedChange:i,children:a,variant:s=`card`,"aria-label":c,className:l,"data-testid":u})=>{let d=s===`plain`,[f,p]=Un.useState(n),m=r!==void 0,h=m?r:f,g=Un.useRef(null),_=Un.useId(),v=Un.useId(),y=()=>{let e=!h;m||p(e),i?.(e)},{buttonProps:b}=Ge(c===void 0?{onPress:y}:{onPress:y,"aria-label":c},g);return(0,X.jsxs)(`div`,{className:o(Gn,d&&Kn,l),children:[(0,X.jsxs)(`button`,{...b,ref:g,id:v,type:`button`,className:o(qn,d&&Jn),"aria-expanded":h,"aria-controls":_,"data-testid":u,children:[(0,X.jsxs)(`span`,{className:Yn,children:[(0,X.jsx)(`span`,{className:Xn,"data-expanded":h,children:(0,X.jsx)(Zt,{direction:Wn})}),(0,X.jsx)(`span`,{className:Zn,children:e})]}),t===void 0?null:(0,X.jsx)(`span`,{className:Qn,children:t})]}),(0,X.jsx)(`section`,{id:_,"aria-labelledby":v,hidden:!h,className:o($n,d&&er),children:h?a:null})]})}})))()}function Z(e){return typeof e==`object`&&!!e}function rr(e){return e instanceof Error&&e.name===`AppApiError`}function ir(e){return e instanceof Error&&e.name===br&&Array.isArray(e.issues)}function ar(e){return e===null?`unknown`:e===401||e===403?`auth`:e===404?`not_found`:e===422?`validation`:e===429?`rate_limit`:e>=500?`server`:e>=400?`client`:`unknown`}function or(e){return e===`rate_limit`||e===`unknown`?`warning`:`error`}function sr(e){return!Z(e)||e instanceof Error?!1:typeof e.type==`string`||typeof e.message_key==`string`||typeof e.message==`string`||Array.isArray(e.errors)}function cr(e){return Z(e)&&!(e instanceof Error)&&typeof e.message==`string`&&(e.stack===void 0||typeof e.stack==`string`)&&e.type===void 0&&e.message_key===void 0&&e.errors===void 0}function lr(e,t){return{category:`client`,severity:`error`,title:e.message||t(`error-unexpected-error`),message:null,requestId:null,status:null,messageKey:null,type:null,code:null,retryable:!0,retryAfterSeconds:null,issues:[],blockId:null,technicalDetails:e.stack===void 0?null:{stack:e.stack,detail:e.message},raw:e}}function ur(e){if(typeof e==`string`)return e;if(Array.isArray(e))return e.filter(e=>typeof e==`string`||typeof e==`number`).join(`.`)}function dr(e){return Array.isArray(e)?e.flatMap(e=>!Z(e)||typeof e.message!=`string`?[]:[{message:e.message,path:ur(e.path),code:typeof e.code==`string`?e.code:void 0}]):[]}function fr(e,t){if(e.code===`invalid_type`&&`expected`in e&&`received`in e)return t(`error-zod-issue.invalid_type`,{expected:String(e.expected),received:String(e.received)});if(e.code===`invalid_format`){if(`format`in e&&e.format)return t(`error-zod-issue.invalid_format`,{format:String(e.format)});if(`pattern`in e&&e.pattern)return t(`error-zod-issue.invalid_format_pattern`,{pattern:String(e.pattern)})}return e.code===`too_big`&&`maximum`in e&&`inclusive`in e?t(`error-zod-issue.too_big`,{comparator:e.inclusive?`<=`:`<`,maximum:String(e.maximum)}):e.code===`too_small`&&`minimum`in e&&`inclusive`in e?t(`error-zod-issue.too_small`,{comparator:e.inclusive?`>=`:`>`,minimum:String(e.minimum)}):e.code===`unrecognized_keys`&&`keys`in e&&Array.isArray(e.keys)?t(`error-zod-issue.unrecognized_keys`,{keys:e.keys.join(`, `)}):e.message}function pr(e){if(!Z(e))return null;let t=e.validation_error_with_cms_anchor_block_id;return Z(t)&&typeof t.block_id==`string`?t.block_id:null}function mr(e){return Z(e)&&wr.some(t=>t in e)}function hr(e){return Z(e)&&typeof e.title==`string`&&typeof e.message==`string`&&(e.source===void 0||typeof e.source==`string`)}function gr(e){return Z(e)&&e.name===Sr&&Array.isArray(e.errors)}function _r(e,t){let n=typeof e.message_key==`string`||typeof e.message_key==`object`?e.message_key:null,r=typeof e.type==`string`?e.type:null,i=typeof e.message==`string`?e.message:null,a=pr(n),o=n===`rate_limited`?`rate_limit`:n===`validation_error`||n===`course_slug_already_taken`||n===`response_validation_error`||Z(n)&&`validation_error_with_cms_anchor_block_id`in n||mr(n)?`validation`:n===`unauthorized`||n===`chapter_not_open_yet`||n===`chapter_not_unlocked_yet`||n===`chapter_completed_and_locked`||n===`chapter_points_requirement_not_met`||n===`authentication_required_for_exam_exercise`||n===`forbidden`?`auth`:n===`not_found`?`not_found`:`client`;return{category:o,severity:or(o),title:i??r??t(`error-request-failed`),message:i,requestId:null,status:null,messageKey:n,type:r,code:null,retryable:o===`rate_limit`,retryAfterSeconds:null,issues:dr(e.errors),blockId:a,technicalDetails:null,raw:e}}function vr(e,t){let n=e.status??null,r=e.kind===`abort`?`abort`:e.kind===`network`?`network`:e.kind===`parse`?`client`:ar(n),i=pr(e.messageKey);return{category:r,severity:or(r),title:e.message||t(`error-request-failed`),message:e.userMessage??e.detail??null,requestId:e.requestId??null,status:n,messageKey:e.messageKey??null,type:e.type??null,code:e.code??null,retryable:n===null||n>=500||n===429,retryAfterSeconds:e.retryAfterSeconds??null,issues:e.issues??[],blockId:i,technicalDetails:{detail:e.detail??null,method:e.method??null,url:e.url??null,raw:{type:e.type??null,messageKey:e.messageKey??null,code:e.code??null,message:e.userMessage??null,status:n,issues:e.issues??[],extra:e.extra??null,body:e.body,rawText:e.rawText??null}},raw:e}}function yr(e,t){if(rr(e))return vr(e,t);if(hr(e)){let t=Z(e.data)?e.data:null,n=typeof e.status==`number`?e.status:null,r=ar(n);return{category:r,severity:or(r),title:String(e.title),message:String(e.message),requestId:null,status:n,messageKey:null,type:null,code:null,retryable:n===null||n>=500||n===429,retryAfterSeconds:null,issues:[],blockId:t&&typeof t.block_id==`string`?t.block_id:null,technicalDetails:{detail:typeof e.source==`string`?e.source:null},raw:e}}if(cr(e))return lr(e,t);if(sr(e))return _r(e,t);if(Z(e)&&e.error===`too_many_requests`)return _r({type:`rate_limit`,message_key:`rate_limited`,message:t(`error-too-many-requests`),errors:[]},t);if(Z(e)&&typeof e.error==`string`)return _r({type:`oauth_error`,message_key:`oauth_error`,message:typeof e.error_description==`string`?e.error_description:e.error,errors:[]},t);if(gr(e)){let n=e.errors?.[0],r=n?yr(n,t):null;return{category:r?.category??`client`,severity:r?.severity??`error`,title:(typeof e.message==`string`?e.message:null)||t(`error-multiple-errors-occurred`),message:r?.message??null,requestId:r?.requestId??null,status:r?.status??null,messageKey:r?.messageKey??null,type:r?.type??null,code:r?.code??null,retryable:!0,retryAfterSeconds:r?.retryAfterSeconds??null,issues:r?.issues??[],blockId:r?.blockId??null,technicalDetails:{detail:`AggregateError(${String(e.errors?.length??0)})`},raw:e}}if(ir(e)){let n=e.issues.map(e=>({message:fr(e,t),path:ur(e.path),code:typeof e.code==`string`?e.code:void 0}));return{category:`validation`,severity:`error`,title:t(`error-message-key.response_validation_error.title`),message:null,requestId:null,status:422,messageKey:`response_validation_error`,type:`response_validation_error`,code:null,retryable:!1,retryAfterSeconds:null,issues:n,blockId:null,technicalDetails:{raw:e.issues},raw:e}}return e instanceof Error&&e.name===xr?{category:`abort`,severity:`info`,title:t(`error-request-cancelled`),message:e.message||null,requestId:null,status:null,messageKey:null,type:null,code:null,retryable:!0,retryAfterSeconds:null,issues:[],blockId:null,technicalDetails:null,raw:e}:e instanceof Error?{category:e.message.toLowerCase().includes(Cr)?`timeout`:`client`,severity:`error`,title:e.message||t(`error-unexpected-error`),message:null,requestId:null,status:null,messageKey:null,type:null,code:null,retryable:!0,retryAfterSeconds:null,issues:[],blockId:null,technicalDetails:{stack:e.stack??null,detail:e.message},raw:e}:{category:`unknown`,severity:`warning`,title:t(`error-unexpected-error`),message:typeof e==`string`?e:(()=>{try{return JSON.stringify(e)}catch{return String(e)}})(),requestId:null,status:null,messageKey:null,type:null,code:null,retryable:!0,retryAfterSeconds:null,issues:[],blockId:null,technicalDetails:null,raw:e}}var br,xr,Sr,Cr,wr;function Tr(){return(Tr=t((()=>{br=`ZodError`,xr=`AbortError`,Sr=`AggregateError`,Cr=`timeout`,wr=[`chapters_open_by_points_with_teacher_reviewed_exercises`,`chapter_done_requires_points_with_teacher_reviewed_exercises`,`teacher_reviewed_exercises_in_points_course`,`modules_without_chapter_unlock_points_percentage`]})))()}function Er(e){return typeof e==`object`&&!!e}function Dr(e){if(typeof e==`string`)return e?{key:e}:null;if(!Er(e))return null;if(`database_constraint`in e){let t=e.database_constraint;return Er(t)&&typeof t.constraint==`string`?{key:t.constraint,databaseConstraint:t.constraint}:null}let[t,n]=Object.entries(e)[0]??[];return t?{key:t,translationVariables:Er(n)?n:void 0}:null}function Or(e,t){let n={};return Array.isArray(e.exercises)&&(n.exercises=e.exercises.filter(Er).map(e=>t(`error-metadata.exercise-in-chapter`,{name:e.exercise_name,chapterNumber:e.chapter_number,chapterName:e.chapter_name})).join(`, `)),Array.isArray(e.module_names)&&(n.modules=e.module_names.map(e=>typeof e==`string`?t(`error-metadata.named-module`,{name:e}):t(`error-metadata.default-module`)).join(`, `)),n}function kr(e,t,n,r){return e(`${t.databaseConstraint?`database-constraint-error`:`error-message-key`}.${t.databaseConstraint?t.databaseConstraint:t.key}.${n}`,{defaultValue:r,replace:t.translationVariables&&{...t.translationVariables,...Or(t.translationVariables,e)}})}function Ar(e,t){let n=e.issues.find(e=>typeof e.code==`string`)?.code;if(!n)return null;let r=t(`error-issue-code.${n}.message`,{defaultValue:``});return r.trim()===``?null:r}function jr(e,t){let n=Dr(e.messageKey),r=n?kr(t,n,`title`,e.title):e.title,i=Ar(e,t);if(i)return{title:r,message:i};if(n){let e=kr(t,n,`message`,``);if(e.trim())return{title:r,message:e}}return{title:r,message:e.message}}function Mr(e){return e!==null&&e>=400&&e<500&&e!==408&&e!==429}function Nr(e){return c`
    max-height: ${e};
  `}function Pr(e){if(typeof e==`string`)return e;try{return JSON.stringify(e,void 0,2)??String(e)}catch{return String(e)}}function Fr(e){return e.path?`${e.path}: ${e.message}`:e.message}function Ir(e){if(typeof e==`object`&&e){let t=Object.entries(e)[0];if(t&&t.length===2){let e=t[0],n=t[1];if(typeof n==`object`&&n)return`${e} (${Object.entries(n).map(([e,t])=>`${e}: ${t}`).join(`, `)})`}return t?t[0]:``}return e}function Lr(e){let t=[e.title];e.message&&t.push(e.message);for(let n of e.view.issues)t.push(`- ${Fr(n)}`);e.view.requestId&&t.push(`${e.requestIdLabel}: ${e.view.requestId}`);for(let n of e.details)t.push(`${n.label}: ${n.value}`);typeof window<`u`&&t.push(`${e.pageLabel}: ${window.location.href}`),t.push(`${e.timeLabel}: ${new Date().toISOString()}`);for(let n of e.blocks)t.push(``,`${n.label}:`,n.text.replaceAll(`
`,`\n${Kr}`));return t.join(`
`)}var Q,$,Rr,zr,Br,Vr,Hr,Ur,Wr,Gr,Kr,qr,Jr,Yr,Xr,Zr,Qr,$r,ei,ti,ni,ri,ii,ai,oi,si,ci,li,ui,di,fi,pi,mi,hi,gi,_i,vi,yi,bi,xi,Si,Ci,wi,Ti,Ei,Di;function Oi(){return(Oi=t((()=>{s(),Se(),Q=e(n()),i(),Tr(),Xt(),Kt(),xn(),Hn(),nr(),$=L(),Rr=(0,Q.createContext)(null),zr=`comfortable`,Br=`compact`,Vr={assertive:`alert`,polite:`status`,off:void 0},Hr={error:we,warning:Te,info:xe},Ur={comfortable:20,compact:16},Wr={comfortable:`button`,compact:`link`},Gr=`calc(${Ur.compact}px + var(--space-3))`,Kr=`  `,qr=a`
  from {
    opacity: 0;
    transform: translateY(-2px);
  }
`,Jr=c`
  display: grid;
  gap: var(--space-3);
  width: 100%;
  border: 1px solid transparent;
  border-left-width: 4px;
  border-radius: var(--radius-3);
  color: var(--color-gray-700);
  font-family: var(--font-sans);
  font-size: var(--font-size-2);
  line-height: 1.5;
  overflow: auto;
  animation: ${qr} var(--duration-base) var(--ease-entrance);

  /* Tints and the accent edge are flattened in high contrast mode, leaving the notice unbounded. */
  @media (forced-colors: active) {
    border-color: CanvasText;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Yr={comfortable:c`
    padding: var(--space-5);
  `,compact:c`
    gap: var(--space-2);
    padding: var(--space-3-5) var(--space-4);
    border-left-width: 3px;
    font-size: var(--font-size-1);
  `},Xr={error:c`
    border-color: var(--color-crimson-100);
    border-left-color: var(--color-crimson-700);
  `,warning:c`
    border-color: var(--color-red-100);
    border-left-color: var(--color-red-700);
  `,info:c`
    border-color: var(--color-blue-100);
    border-left-color: var(--color-blue-600);
  `},Zr={error:c`
    background: var(--color-crimson-50);
    border-left-color: var(--color-crimson-700);
  `,warning:c`
    background: var(--color-red-50);
    border-left-color: var(--color-red-700);
  `,info:c`
    background: var(--color-blue-50);
    border-left-color: var(--color-blue-600);
  `},Qr={error:c`
    color: var(--color-crimson-700);
  `,warning:c`
    color: var(--color-red-700);
  `,info:c`
    color: var(--color-blue-600);
  `},$r=c`
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
`,ei=c`
  display: inline-flex;
  flex: none;
  padding-top: 2px;
`,ti=c`
  margin: 0;
  font-size: var(--font-size-3);
  font-weight: 600;
  line-height: 1.3;
  overflow-wrap: anywhere;
`,ni=c`
  align-items: center;
`,ri=c`
  padding-top: 0;
`,ii=c`
  font-size: var(--font-size-2);
  color: var(--color-gray-800);
`,ai=c`
  display: flex;
  align-items: center;
  gap: var(--space-2) var(--space-4);

  ${Jt(`xs`)} {
    flex-direction: column;
    align-items: flex-start;
  }
`,oi=c`
  display: grid;
  flex: 1 1 auto;
  min-width: 0;
  gap: var(--space-1);
`,si=c`
  display: grid;
  margin-left: ${Gr};

  &:empty {
    display: none;
  }
`,ci=c`
  gap: var(--space-1);
`,li=c`
  gap: var(--space-2);
`,ui=c`
  flex: none;

  ${Jt(`xs`)} {
    padding-left: ${Gr};
  }
`,di=c`
  margin: 0;
  color: var(--color-gray-600);
  overflow-wrap: anywhere;
`,fi=c`
  margin: 0;
  padding-left: var(--space-4);
  display: grid;
  gap: var(--space-2);
  color: var(--color-gray-600);
`,pi=c`
  margin-right: var(--space-2);
  font-family: var(--font-mono);
  font-size: var(--font-size-1);
  color: var(--color-gray-700);
`,mi=c`
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-2) var(--space-3);
  border: 1px solid var(--color-clear-400);
  border-radius: var(--radius-2);
  background: var(--color-clear-50);
`,hi=c`
  display: flex;
  flex: 1 1 auto;
  min-width: 0;
  align-items: baseline;
  gap: var(--space-3);
  margin: 0;
`,gi=c`
  flex: none;
  color: var(--color-gray-500);
  font-size: var(--font-size-1);
  font-weight: 600;
`,_i=c`
  min-width: 0;
  margin: 0;
  font-family: var(--font-mono);
  font-size: var(--font-size-1);
  color: var(--color-gray-700);
  overflow-wrap: anywhere;
  /* One click grabs the whole id: it is always copied or read out whole. */
  user-select: all;
`,vi=c`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
`,yi=c`
  display: grid;
  justify-items: start;
  gap: var(--space-3);
`,bi=c`
  display: contents;
`,xi={comfortable:yi,compact:vi},Si={comfortable:vi,compact:bi},Ci=c`
  color: var(--color-blue-700);

  &:focus-visible {
    outline: var(--focus-ring-width) solid var(--focus-ring-color);
    outline-offset: var(--focus-ring-offset);
  }
`,wi=c`
  display: grid;
  gap: var(--space-4);
  overflow: auto;
`,Ti=c`
  display: block;
  margin-bottom: var(--space-2);
  color: var(--color-gray-500);
  font-size: var(--font-size-1);
  font-weight: 500;
`,Ei=c`
  margin: 0;
  padding: var(--space-3);
  border-radius: var(--radius-2);
  background: var(--color-gray-50);
  color: var(--color-gray-700);
  font-family: var(--font-mono);
  font-size: var(--font-size-1);
  line-height: 1.6;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
`,Di=({error:e,context:t,severity:n,announce:i=`assertive`,headingLevel:a=2,density:s=`comfortable`,maxHeight:c,detailsMaxHeight:l,className:u,retry:d,"data-testid":f})=>{let{t:p}=r(`errors`),m=(0,Q.useMemo)(()=>yr(e,p),[e,p]),h=(0,Q.useMemo)(()=>jr(m,p),[m,p]),g=(0,Q.useMemo)(()=>{let e=m.technicalDetails,t=[];return m.status!==null&&t.push({label:p(`errorNotice.status`),value:String(m.status)}),m.retryAfterSeconds!==null&&t.push({label:p(`errorNotice.retryAfter`),value:p(`errorNotice.seconds`,{seconds:m.retryAfterSeconds})}),m.type&&t.push({label:p(`errorNotice.type`),value:m.type}),m.message&&m.message!==h.message&&t.push({label:p(`errorNotice.message`),value:m.message}),m.messageKey&&t.push({label:p(`errorNotice.messageKey`),value:Ir(m.messageKey)}),m.code&&m.code!==m.type&&t.push({label:p(`errorNotice.code`),value:m.code}),e?.method&&t.push({label:p(`errorNotice.method`),value:e.method}),e?.url&&t.push({label:p(`errorNotice.url`),value:e.url}),t},[m,p,h]),_=(0,Q.useMemo)(()=>{let e=m.technicalDetails,t=[];return e?.detail&&t.push({label:p(`errorNotice.detail`),text:e.detail}),e?.stack&&t.push({label:p(`errorNotice.stackTrace`),text:e.stack}),e?.raw!==void 0&&t.push({label:p(`errorNotice.rawResponse`),text:Pr(e.raw)}),t},[m,p]),v=(0,Q.useMemo)(()=>Lr({title:h.title,message:h.message,view:m,requestIdLabel:p(`errorNotice.requestId`),details:g,blocks:_,pageLabel:p(`errorNotice.page`),timeLabel:p(`errorNotice.time`)}),[h,m,g,_,p]),y=(0,Q.useContext)(Rr),b=a===1?h.title:null;(0,Q.useLayoutEffect)(()=>{if(y!==null&&b!==null)return y(b),()=>y(null)},[y,b]);let x=d!==void 0&&!Mr(m.status),S=n??m.severity,ee=Hr[S],C=`h${a}`,w=h.message===h.title?null:h.message,T=s===Br,E=T&&!x&&!m.blockId,D=(0,$.jsxs)(`div`,{className:o($r,T&&ni),children:[(0,$.jsx)(`span`,{className:o(ei,Qr[S],T&&ri),"aria-hidden":`true`,children:(0,$.jsx)(ee,{size:Ur[s]})}),(0,$.jsx)(C,{className:o(ti,T&&ii),children:h.title})]}),O=(0,$.jsxs)($.Fragment,{children:[t?(0,$.jsx)(`div`,{className:di,children:t}):null,w?(0,$.jsx)(`p`,{className:di,children:w}):null]}),k=(0,$.jsxs)(`div`,{className:o(xi[s],E&&ui),children:[x&&(0,$.jsx)(Gt,{type:`button`,variant:`secondary`,size:`small`,onPress:d,children:p(`errorNotice.retry`)}),(0,$.jsxs)(`div`,{className:Si[s],children:[(0,$.jsx)(bn,{value:v,label:p(`errorNotice.copyReport`),appearance:Wr[s],children:p(`errorNotice.copyReport`)}),m.blockId?(0,$.jsx)(`a`,{className:Ci,href:`#${m.blockId}`,children:p(`go-to-error`)}):null]})]}),te=(0,$.jsxs)($.Fragment,{children:[m.issues.length>0?(0,$.jsx)(`ul`,{className:fi,children:m.issues.map((e,t)=>(0,$.jsxs)(`li`,{children:[e.path?(0,$.jsx)(`code`,{className:pi,children:e.path}):null,e.message]},`${e.path??e.code??``}-${t}`))}):null,m.requestId?(0,$.jsx)(`div`,{className:mi,children:(0,$.jsxs)(`dl`,{className:hi,children:[(0,$.jsx)(`dt`,{className:gi,children:p(`errorNotice.requestId`)}),(0,$.jsx)(`dd`,{className:_i,"data-mask-over-this-in-system-tests":`true`,children:m.requestId})]})}):null,!E&&k,g.length>0||_.length>0?(0,$.jsx)(tr,{title:p(`errorNotice.technicalDetails`),children:(0,$.jsxs)(`div`,{className:o(wi,l===void 0?void 0:Nr(l)),children:[g.length>0?(0,$.jsx)(Vn,{items:g}):null,_.map(e=>(0,$.jsxs)(`div`,{children:[(0,$.jsx)(`span`,{className:Ti,children:e.label}),(0,$.jsx)(`pre`,{className:Ei,children:e.text})]},e.label))]})}):null]});return(0,$.jsx)(`div`,{className:o(Jr,Yr[s],Zr[S],T&&Xr[S],c===void 0?void 0:Nr(c),u),role:Vr[i],"data-testid":f,children:T?(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(`div`,{className:ai,children:[(0,$.jsxs)(`div`,{className:oi,children:[D,(0,$.jsx)(`div`,{className:o(si,ci),children:O})]}),E&&k]}),(0,$.jsx)(`div`,{className:o(si,li),children:te})]}):(0,$.jsxs)($.Fragment,{children:[D,O,te]})})}})))()}export{rt as A,We as B,ht as C,ot as D,gt as E,qe as F,De as H,Je as I,Ge as L,nt as M,Qe as N,st as O,tt as P,Ke as R,dt as S,lt as T,Ee as V,Kt as _,tr as a,pt as b,Hn as c,Zt as d,en as f,Gt as g,Xt as h,Oi as i,it as j,at as k,bn as l,Jt as m,Br as n,nr as o,qt as p,Di as r,Vn as s,zr as t,xn as u,Ut as v,It as w,mt as x,Lt as y,Ne as z};