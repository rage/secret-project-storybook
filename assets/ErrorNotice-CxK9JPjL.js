import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{n as r,t as i}from"./useTranslation-BnXjhgRp.js";import{a,n as o,r as s,t as c}from"./emotion-css.esm-D2eg9Mn3.js";import{At as l,D as u,E as d,K as f,L as p,N as m,Nt as h,Pt as g,R as _,T as v,Tt as y,U as b,W as x,Z as S,_ as C,a as ee,at as w,b as T,bt as E,c as D,d as te,dt as ne,et as O,f as re,ft as ie,i as k,jt as ae,l as oe,lt as A,m as se,mt as ce,n as le,nt as j,o as M,ot as ue,p as N,pt as de,r as fe,rt as pe,s as me,t as he,tt as ge,u as _e,ut as ve,w as ye,wt as P,x as be,y as xe}from"./VisuallyHidden-jvTB4avF.js";import{t as Se}from"./react-dom-B2lTHb2f.js";import{t as F}from"./jsx-runtime-MKhVqBIO.js";import{c as Ce,h as we,i as Te,m as Ee,s as De}from"./atlas-icons-react-DGKOeW6E.js";function Oe(e){let t=(0,I.useRef)(null),n=(0,I.useRef)(void 0),r=(0,I.useCallback)(t=>{if(typeof e==`function`){let n=e,r=n(t);return()=>{typeof r==`function`?r():n(null)}}if(e)return e.current=t,()=>{e.current=null}},[e]);return(0,I.useMemo)(()=>({get current(){return t.current},set current(e){t.current=e,n.current&&=(n.current(),void 0),e!=null&&(n.current=r(e))}}),[r])}var I;function ke(){return(ke=t((()=>{I=n()})))()}function Ae(e){if(A()&&w()){if(L==="default"){let t=l(e);Me=t.documentElement.style.webkitUserSelect,t.documentElement.style.webkitUserSelect=`none`}L=`disabled`}else if(e instanceof HTMLElement||e instanceof SVGElement){let t=`userSelect`in e.style?`userSelect`:`webkitUserSelect`;R.set(e,e.style[t]),e.style[t]=`none`}}function je(e){if(A()&&w()){if(L!==`disabled`)return;L=`restoring`,setTimeout(()=>{p(()=>{if(L===`restoring`){let t=l(e);t.documentElement.style.webkitUserSelect===`none`&&(t.documentElement.style.webkitUserSelect=Me||``),Me=``,L=`default`}})},300)}else if((e instanceof HTMLElement||e instanceof SVGElement)&&e&&R.has(e)){let t=R.get(e),n=`userSelect`in e.style?`userSelect`:`webkitUserSelect`;e.style[n]===`none`&&(e.style[n]=t),e.getAttribute(`style`)===``&&e.removeAttribute(`style`),R.delete(e)}}var L,Me,R;function Ne(){return(Ne=t((()=>{h(),ve(),_(),L=`default`,Me=``,R=new WeakMap})))()}function Pe(e){let t=(0,B.useContext)(me);if(t){let{register:n,ref:r,...i}=t;e=d(i,e),n()}return T(t,e.ref),e}function Fe(e){let{onPress:t,onPressChange:n,onPressStart:r,onPressEnd:i,onPressUp:a,onClick:o,isDisabled:s,isPressed:c,preventFocusOnPress:u,shouldCancelOnPointerExit:f,allowTextSelectionOnPress:p,ref:h,..._}=Pe(e),[v,y]=(0,B.useState)(!1),b=(0,B.useRef)({isPressed:!1,ignoreEmulatedMouseEvents:!1,didFirePressStart:!1,isTriggeringEvent:!1,activePointerId:null,target:null,isOverTarget:!1,pointerType:null,disposables:[]}),{addGlobalListener:x,removeAllGlobalListeners:C}=ee(),w=(0,B.useCallback)((e,t)=>{let i=b.current;if(s||i.didFirePressStart)return!1;let a=!0;if(i.isTriggeringEvent=!0,r){let n=new V(`pressstart`,t,e);r(n),a=n.shouldStopPropagation}return n&&n(!0),i.isTriggeringEvent=!1,i.didFirePressStart=!0,y(!0),a},[s,r,n]),T=(0,B.useCallback)((e,r,a=!0)=>{let o=b.current;if(!o.didFirePressStart)return!1;o.didFirePressStart=!1,o.isTriggeringEvent=!0;let c=!0;if(i){let t=new V(`pressend`,r,e);i(t),c=t.shouldStopPropagation}if(n&&n(!1),y(!1),t&&a&&!s){let n=new V(`press`,r,e);t(n),c&&=n.shouldStopPropagation}return o.isTriggeringEvent=!1,c},[s,i,n,t]),D=N(T),te=(0,B.useCallback)((e,t)=>{let n=b.current;if(s)return!1;if(a){n.isTriggeringEvent=!0;let r=new V(`pressup`,t,e);return a(r),n.isTriggeringEvent=!1,r.shouldStopPropagation}return!0},[s,a]),O=N(te),re=(0,B.useCallback)(e=>{let t=b.current;if(t.isPressed&&t.target){t.didFirePressStart&&t.pointerType!=null&&T(z(t.target,e),t.pointerType,!1),t.isPressed=!1,t.isOverTarget=!1,t.activePointerId=null,t.pointerType=null,C(),p||je(t.target);for(let e of t.disposables)e();t.disposables=[]}},[p,C,T]),k=N(re);(0,B.useEffect)(()=>{s&&b.current.isPressed&&k({currentTarget:b.current.target,shiftKey:!1,ctrlKey:!1,metaKey:!1,altKey:!1})},[s]);let ae=(0,B.useCallback)(e=>{f&&re(e)},[f,re]),A=(0,B.useCallback)(e=>{s||o?.(e)},[s,o]),se=(0,B.useCallback)((e,t)=>{if(!s&&o){let n=new MouseEvent(`click`,e);ie(n,t),o(ne(n))}},[s,o]),ce=(0,B.useMemo)(()=>{let e=b.current,t={onKeyDown(t){if(Le(t.nativeEvent,t.currentTarget)&&E(t.currentTarget,P(t))){ze(P(t),t.key)&&t.preventDefault();let r=!0;!e.isPressed&&!t.repeat&&(e.target=t.currentTarget,e.isPressed=!0,e.pointerType=`keyboard`,r=w(t,`keyboard`));let i=t.currentTarget;x(l(t.currentTarget),`keyup`,m(t=>{Le(t,i)&&!t.repeat&&E(i,P(t))&&e.target&&O(z(e.target,t),`keyboard`)},n),!0),r&&t.stopPropagation(),t.metaKey&&ue()&&e.metaKeyEvents?.set(t.key,t.nativeEvent)}else t.key===`Meta`&&(e.metaKeyEvents=new Map)},onClick(t){if((!t||E(t.currentTarget,P(t)))&&t&&t.button===0&&!e.isTriggeringEvent&&!S.isOpening){let n=!0;if(s&&t.preventDefault(),!e.ignoreEmulatedMouseEvents&&!e.isPressed&&(e.pointerType===`virtual`||j(t.nativeEvent))){let e=w(t,`virtual`),r=O(t,`virtual`),i=D(t,`virtual`);A(t),n=e&&r&&i}else if(e.isPressed&&e.pointerType!==`keyboard`){let r=e.pointerType||t.nativeEvent.pointerType||`virtual`,i=O(z(t.currentTarget,t),r),a=D(z(t.currentTarget,t),r,!0);n=i&&a,e.isOverTarget=!1,A(t),k(t)}e.ignoreEmulatedMouseEvents=!1,n&&t.stopPropagation()}}},n=t=>{if(e.isPressed&&e.target&&Le(t,e.target)){ze(P(t),t.key)&&t.preventDefault();let n=P(t),r=E(e.target,n);D(z(e.target,t),`keyboard`,r),r&&se(t,e.target),C(),t.key!==`Enter`&&Ie(e.target)&&E(e.target,n)&&!t[Ve]&&(t[Ve]=!0,S(e.target,t,!1)),e.isPressed=!1,e.metaKeyEvents?.delete(t.key)}else if(t.key===`Meta`&&e.metaKeyEvents?.size){let t=e.metaKeyEvents;e.metaKeyEvents=void 0;for(let n of t.values())e.target?.dispatchEvent(new KeyboardEvent(`keyup`,n))}};if(typeof PointerEvent<`u`){t.onPointerDown=t=>{if(t.button!==0||!E(t.currentTarget,P(t)))return;if(ge(t.nativeEvent)){e.pointerType=`virtual`;return}e.pointerType=t.pointerType;let i=!0;if(!e.isPressed){e.isPressed=!0,e.isOverTarget=!0,e.activePointerId=t.pointerId,e.target=t.currentTarget,p||Ae(e.target),i=w(t,e.pointerType);let a=P(t);`releasePointerCapture`in a&&(`hasPointerCapture`in a?a.hasPointerCapture(t.pointerId)&&a.releasePointerCapture(t.pointerId):a.releasePointerCapture(t.pointerId)),x(l(t.currentTarget),`pointerup`,n,!1),x(l(t.currentTarget),`pointercancel`,r,!1)}i&&t.stopPropagation()},t.onMouseDown=t=>{if(E(t.currentTarget,P(t))&&t.button===0){if(u){let n=de(t.target);n&&e.disposables.push(n)}t.stopPropagation()}},t.onPointerUp=t=>{E(t.currentTarget,P(t))&&e.pointerType!==`virtual`&&t.button===0&&!e.isPressed&&O(t,e.pointerType||t.pointerType)},t.onPointerEnter=t=>{t.pointerId===e.activePointerId&&e.target&&!e.isOverTarget&&e.pointerType!=null&&(e.isOverTarget=!0,w(z(e.target,t),e.pointerType))},t.onPointerLeave=t=>{t.pointerId===e.activePointerId&&e.target&&e.isOverTarget&&e.pointerType!=null&&(e.isOverTarget=!1,D(z(e.target,t),e.pointerType,!1),ae(t))};let n=t=>{if(t.pointerId===e.activePointerId&&e.isPressed&&t.button===0&&e.target){if(E(e.target,P(t))&&e.pointerType!=null){let n=!1,r=setTimeout(()=>{e.isPressed&&e.target instanceof HTMLElement&&(n?k(t):(g(e.target),e.target.click()))},80);x(t.currentTarget,`click`,()=>n=!0,!0),e.disposables.push(()=>clearTimeout(r))}else k(t);e.isOverTarget=!1}},r=e=>{k(e)};t.onDragStart=e=>{E(e.currentTarget,P(e))&&k(e)}}return t},[x,s,u,C,p,ae,w,A,se]);return(0,B.useEffect)(()=>{if(!h)return;let e=l(h.current);if(!e||!e.head||e.getElementById(He))return;let t=e.createElement(`style`);t.id=He;let n=oe(e);n&&(t.nonce=n),t.textContent=`
@layer {
  [${Ue}] {
    touch-action: pan-x pan-y pinch-zoom;
  }
}
    `.trim(),e.head.prepend(t)},[h]),(0,B.useEffect)(()=>{let e=b.current;return()=>{p||je(e.target??void 0);for(let t of e.disposables)t();e.disposables=[]}},[p]),{isPressed:c||v,pressProps:d(_,ce,{[Ue]:!0})}}function Ie(e){return e.tagName===`A`&&e.hasAttribute(`href`)}function Le(e,t){let{key:n,code:r}=e,i=t,a=i.getAttribute(`role`);return(n===`Enter`||n===` `||n===`Spacebar`||r===`Space`)&&!(i instanceof ae(i).HTMLInputElement&&!Be(i,n)||i instanceof ae(i).HTMLTextAreaElement||i.isContentEditable)&&!((a===`link`||!a&&Ie(i))&&n!==`Enter`)}function z(e,t){let n=t.clientX,r=t.clientY;return{currentTarget:e,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,metaKey:t.metaKey,altKey:t.altKey,clientX:n,clientY:r,key:t.key}}function Re(e){return e instanceof HTMLInputElement?!1:e instanceof HTMLButtonElement?e.type!==`submit`&&e.type!==`reset`:!Ie(e)}function ze(e,t){return ue()&&t===`Enter`?!1:e instanceof HTMLInputElement?t===`Enter`&&(e.type===`checkbox`||e.type===`radio`)?!1:!Be(e,t):Re(e)}function Be(e,t){return e.type===`checkbox`||e.type===`radio`?t===` `:We.has(e.type)}var B,V,Ve,He,Ue,We;function Ge(){return(Ge=t((()=>{ce(),Ne(),y(),_e(),h(),ve(),pe(),u(),O(),D(),se(),M(),be(),Se(),B=n(),V=class{#e;constructor(e,t,n,r){this.#e=!0;let i=(r?.target??n.currentTarget)?.getBoundingClientRect(),a,o=0,s,c=null;n.clientX!=null&&n.clientY!=null&&(s=n.clientX,c=n.clientY),i&&(s!=null&&c!=null?(a=s-i.left,o=c-i.top):(a=i.width/2,o=i.height/2)),this.type=e,this.pointerType=t,this.target=n.currentTarget,this.shiftKey=n.shiftKey,this.metaKey=n.metaKey,this.ctrlKey=n.ctrlKey,this.altKey=n.altKey,this.x=a,this.y=o,this.key=n.key}continuePropagation(){this.#e=!1}get shouldStopPropagation(){return this.#e}},Ve=Symbol(`linkClicked`),He=`react-aria-pressable-style`,Ue=`data-react-aria-pressable`,We=new Set([`checkbox`,`radio`,`range`,`color`,`file`,`image`,`button`,`submit`,`reset`])})))()}function Ke(e,t){let{elementType:n=`button`,isDisabled:r,onPress:i,onPressStart:a,onPressEnd:o,onPressUp:s,onPressChange:c,preventFocusOnPress:l,allowFocusWhenDisabled:u,onClick:f,href:p,target:m,rel:h,type:g=`button`}=e,_;_=n===`button`?{type:g,disabled:r,form:e.form,formAction:e.formAction,formEncType:e.formEncType,formMethod:e.formMethod,formNoValidate:e.formNoValidate,formTarget:e.formTarget,name:e.name,value:e.value}:{role:`button`,href:n===`a`&&!r?p:void 0,target:n===`a`?m:void 0,type:n===`input`?g:void 0,disabled:n===`input`?r:void 0,"aria-disabled":!r||n===`input`?void 0:r,rel:n===`a`?h:void 0};let{pressProps:v,isPressed:y}=Fe({onPressStart:a,onPressEnd:o,onPressChange:c,onPress:i,onPressUp:s,onClick:f,isDisabled:r,preventFocusOnPress:l,ref:t}),{focusableProps:b}=C(e,t);u&&(b.tabIndex=r?-1:b.tabIndex);let x=d(b,v,te(e,{labelable:!0}));return{isPressed:y,buttonProps:d(_,x,{"aria-haspopup":e[`aria-haspopup`],"aria-expanded":e[`aria-expanded`],"aria-controls":e[`aria-controls`],"aria-pressed":e[`aria-pressed`],"aria-current":e[`aria-current`],"aria-disabled":e[`aria-disabled`]})}}function H(){return(H=t((()=>{re(),u(),xe(),Ge()})))()}function qe(e={}){let{autoFocus:t=!1,isTextInput:n,within:r}=e,i=(0,U.useRef)({isFocused:!1,isFocusVisible:t||b()}),[a,o]=(0,U.useState)(!1),[s,c]=(0,U.useState)(()=>i.current.isFocused&&i.current.isFocusVisible),l=(0,U.useCallback)(()=>c(i.current.isFocused&&i.current.isFocusVisible),[]),u=(0,U.useCallback)(e=>{i.current.isFocused=e,i.current.isFocusVisible=b(),o(e),l()},[l]);x(e=>{i.current.isFocusVisible=e,l()},[n,a],{enabled:a,isTextInput:n});let{focusProps:d}=ye({isDisabled:r,onFocusChange:u}),{focusWithinProps:f}=fe({isDisabled:!r,onFocusWithinChange:u});return{isFocused:a,isFocusVisible:s,focusProps:r?f:d}}var U;function Je(){return(Je=t((()=>{f(),v(),k(),U=n()})))()}function Ye(){$e=!0,setTimeout(()=>{$e=!1},500)}function Xe(e){e.pointerType===`touch`&&Ye()}function Ze(){let e=l(null);if(e!==void 0)return et===0&&typeof PointerEvent<`u`&&e.addEventListener(`pointerup`,Xe),et++,()=>{et--,!(et>0)&&typeof PointerEvent<`u`&&e.removeEventListener(`pointerup`,Xe)}}function Qe(e){let{onHoverStart:t,onHoverChange:n,onHoverEnd:r,isDisabled:i}=e,[a,o]=(0,W.useState)(!1),s=(0,W.useRef)({isHovered:!1,ignoreEmulatedMouseEvents:!1,pointerType:``,target:null}).current;(0,W.useEffect)(Ze,[]);let{addGlobalListener:c,removeAllGlobalListeners:u}=ee(),{hoverProps:d,triggerHoverEnd:f}=(0,W.useMemo)(()=>{let e=(e,r)=>{if(s.pointerType=r,i||r===`touch`||s.isHovered||!E(e.currentTarget,P(e)))return;s.isHovered=!0;let u=e.currentTarget;s.target=u,c(l(P(e)),`pointerover`,e=>{s.isHovered&&s.target&&!E(s.target,P(e))&&a(e,e.pointerType)},{capture:!0}),t&&t({type:`hoverstart`,target:u,pointerType:r}),n&&n(!0),o(!0)},a=(e,t)=>{let i=s.target;s.pointerType=``,s.target=null,t!==`touch`&&s.isHovered&&i&&(s.isHovered=!1,u(),r&&r({type:`hoverend`,target:i,pointerType:t}),n&&n(!1),o(!1))},d={};return typeof PointerEvent<`u`&&(d.onPointerEnter=t=>{$e&&t.pointerType===`mouse`||e(t,t.pointerType)},d.onPointerLeave=e=>{!i&&E(e.currentTarget,P(e))&&a(e,e.pointerType)}),{hoverProps:d,triggerHoverEnd:a}},[t,n,r,i,s,c,u]);return(0,W.useEffect)(()=>{i&&f({currentTarget:s.target},s.pointerType)},[i]),{hoverProps:d,isHovered:a}}var W,$e,et;function tt(){return(tt=t((()=>{y(),h(),M(),W=n(),$e=!1,et=0})))()}function nt(...e){let t=e.filter(e=>typeof e==`string`&&e.length>0).join(` `);return t.length>0?t:void 0}var rt;function it(){return(it=t((()=>{rt=`aria`})))()}function at(e){let t={};for(let[n,r]of Object.entries(e))r!==void 0&&(t[n]=r);return t}function ot(e,t){return e?t:{}}function st(){return(st=t((()=>{})))()}function ct(e){return Ft[e]}function lt(e){return o(ft,e.variant===`link`?void 0:Pt[e.size],ct(e.variant),e.variant===`icon`?It[e.size]:void 0,Lt.has(e.variant)?At:void 0,e.variant===`link`&&e.linkAppearance===`quiet`?Nt:void 0,e.isFullWidth&&e.variant!==`link`?bt:void 0)}var ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,Dt,Ot,kt,At,jt,Mt,Nt,Pt,Ft,It,Lt;function Rt(){return(Rt=t((()=>{s(),c`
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
  &[aria-disabled="true"],
  &:disabled:where(:not([aria-busy="true"])) {
    opacity: 1;
    background: var(--btn-disabled-surface);
    border-color: var(--btn-disabled-surface);
    color: var(--btn-disabled-fg);
  }
`,jt=c`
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
`,Mt=c`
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
`,Nt=c`
  text-decoration: none;

  &:hover:not(:disabled):not([aria-disabled="true"]),
  &:focus-visible {
    text-decoration: underline;
  }
`,Pt={small:_t,medium:vt,large:yt},Ft={primary:Tt,secondary:Et,tertiary:Dt,icon:jt,danger:Ot,selected:kt,link:Mt},It={small:xt,medium:St,large:Ct},Lt=new Set([`primary`,`secondary`,`danger`,`selected`])})))()}function zt(e,t){let n=Bt[e],r=Vt[e],i=Ht[t];return c`
    display: inline-block;
    width: ${n}px;
    height: ${n}px;
    border-radius: var(--radius-full);
    border: ${r}px solid ${i};
    border-right-color: transparent;
    animation: ${Ut} var(--duration-spin) var(--ease-linear) infinite;

    @media (prefers-reduced-motion: reduce) {
      animation: ${Wt} var(--duration-slow) steps(2, jump-none) infinite;
    }

    @media (forced-colors: active) {
      border-color: CanvasText;
      border-right-color: transparent;
    }
  `}var Bt,Vt,Ht,Ut,Wt;function Gt(){return(Gt=t((()=>{s(),Bt={sm:16,md:20,lg:24},Vt={sm:2,md:2,lg:3},Ht={accent:`var(--color-green-600)`,current:`currentColor`,inverse:`var(--color-clear-50)`},Ut=a`
  to {
    transform: rotate(360deg);
  }
`,Wt=a`
  0%, 49.99% {
    opacity: 1;
  }
  50%, 100% {
    opacity: 0.45;
  }
`})))()}var Kt,G,qt,Jt;function Yt(){return(Yt=t((()=>{s(),Kt=e(n()),u(),H(),ke(),le(),i(),it(),Rt(),Gt(),G=F(),qt=c`
  color: var(--btn-disabled-reason-fg);
  font-size: var(--font-size-1);
  line-height: 1.4;
`,Jt=Kt.forwardRef(function(e,t){let{variant:n=`primary`,size:i=`medium`,icon:a,iconPosition:s=`start`,isLoading:c=!1,loadingLabel:l,isFullWidth:u=!1,appearance:f,disabled:p=!1,disabledReason:m,disabledReasonDisplay:h=`hidden`,children:g,onPress:_,onPressStart:v,onPressEnd:y,onPressChange:b,onPressUp:x,"aria-describedby":S,"aria-labelledby":C,"aria-label":ee,formAction:w,autoFocus:T,onClick:E,onPointerDown:D,onPointerUp:te,onPointerCancel:ne,onKeyDown:O,onKeyUp:re,onFocus:ie,onBlur:k,className:ae,domProps:oe,name:A,"data-testid":se}=e,{t:ce}=r(`shared-module`),le=l??ce(`button.loading`),j=p||c,M=!j&&!!m,ue=Kt.useId(),N=Kt.useId(),de=Kt.useId(),fe=nt(S,c?ue:void 0,M?N:void 0),pe=ee,me=pe?void 0:C??de,ge=Oe(t),{buttonProps:_e,isPressed:ve}=Ke({isDisabled:j,...at({...M?{}:{onPress:_,onClick:E,onPressStart:v,onPressEnd:y,onPressChange:b,onPressUp:x},"aria-label":pe,"aria-describedby":fe,"aria-labelledby":me,autoFocus:T})},ge),ye=o(lt({size:i,variant:n,isFullWidth:u,linkAppearance:f}),ae),P=d(_e,oe??{},{onPointerDown:D,onPointerUp:te,onPointerCancel:ne,onKeyDown:O,onKeyUp:re,onFocus:ie,onBlur:k},M?{"aria-disabled":!0,onClick:e=>e.preventDefault()}:{}),be=(0,G.jsxs)(`button`,{...P,ref:ge,className:ye,"data-pressed":ve?`true`:`false`,"data-disabled-reason":c?`loading`:j||M?`disabled`:void 0,"data-testid":se,"aria-busy":c?`true`:void 0,formAction:w,disabled:j,type:e.type??`button`,name:A,children:[(0,G.jsxs)(`span`,{className:o(pt,c?mt:void 0),children:[a&&s===`start`?(0,G.jsx)(`span`,{className:ht,children:a}):null,(0,G.jsx)(`span`,{id:me===de?de:void 0,children:g}),a&&s===`end`?(0,G.jsx)(`span`,{className:ht,children:a}):null]}),c?(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(`span`,{className:gt,"aria-hidden":`true`,children:(0,G.jsx)(`span`,{className:zt(`sm`,`current`)})}),(0,G.jsx)(he,{id:ue,children:le})]}):null,M&&h===`hidden`?(0,G.jsx)(he,{id:N,children:m}):null]});return!M||h===`hidden`?be:(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(`span`,{id:N,className:qt,children:m}),be]})})})))()}function Xt(e){return`@media (min-width: ${Qt[e]}px)`}function Zt(e){return`@media (max-width: ${Qt[e]-.02}px)`}var Qt;function $t(){return($t=t((()=>{Qt={xs:480,sm:576,md:768,lg:992,xl:1200}})))()}function en({direction:e,className:t}){return(0,tn.jsx)(`svg`,{"aria-hidden":`true`,className:o(nn,t),fill:`none`,viewBox:`0 0 12 12`,xmlns:`http://www.w3.org/2000/svg`,children:(0,tn.jsx)(`path`,{d:e===`left`?`M7.5 2.25L3.75 6l3.75 3.75`:`M4.5 2.25L8.25 6 4.5 9.75`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`})})}var tn,nn;function rn(){return(rn=t((()=>{s(),tn=F(),nn=c`
  width: 1em;
  height: 1em;
`})))()}function an(){return(an=t((()=>{})))()}async function on(e){if(navigator.clipboard?.writeText&&await navigator.clipboard.writeText(e).then(()=>!0,()=>!1))return;let t=document.createElement(`textarea`);t.value=e,t.style.position=cn,t.style.opacity=`0`,document.body.append(t),t.select();let n=document.execCommand(ln);if(t.remove(),!n)throw Error(un)}function sn(e,t,n){K.useLayoutEffect(()=>{let r=t.current,i=n.current;if(!e||!r||!i)return;let a=typeof i.showPopover==`function`,o=()=>{let e=r.getBoundingClientRect();i.style.left=`${e.left+e.width/2}px`,i.style.top=`${e.top}px`};return o(),a&&i.showPopover(),window.addEventListener(`scroll`,o,{capture:!0,passive:!0}),window.addEventListener(`resize`,o),()=>{window.removeEventListener(`scroll`,o,{capture:!0}),window.removeEventListener(`resize`,o),a&&i.isConnected&&i.hidePopover()}},[e,t,n])}var K,q,cn,ln,un,dn,fn,pn,J,mn,hn,gn,_n,vn,yn,bn,xn,Sn,Cn;function wn(){return(wn=t((()=>{s(),we(),K=e(n()),u(),H(),Je(),tt(),le(),i(),an(),q=F(),cn=`fixed`,ln=`copy`,un=`Copy command was unsuccessful`,dn=`manual`,fn=2e3,pn=16,J={IDLE:`idle`,COPIED:`copied`,ERROR:`error`},mn=a`
  from {
    transform: scale(0.6);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
`,hn=c`
  display: inline-flex;
  flex: none;
`,gn=c`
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
`,_n={small:c`
    --copy-button-target: 24px;
  `,medium:c`
    --copy-button-target: 32px;
  `},vn=c`
  padding-inline: var(--space-2);
`,yn=c`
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
`,bn=c`
  display: inline-flex;
  animation: ${mn} var(--duration-fast) var(--ease-standard);

  &[data-status="copied"] {
    color: var(--copy-button-success-fg);
  }
  &[data-status="error"] {
    color: var(--copy-button-error-fg);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,xn=c`
  width: ${pn}px;
  height: ${pn}px;
  color: currentColor;
`,Sn=c`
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
`,Cn=({value:e,label:t,children:n,disabled:i=!1,disabledReason:a,appearance:s=`button`,size:c=`small`,className:l,"data-testid":u})=>{let{t:f}=r(`shared-module`),p=t??f(`copy-button.copy`),m=K.useRef(null),h=K.useRef(null),[g,_]=K.useState(J.IDLE),v=K.useRef(null);K.useEffect(()=>()=>{v.current&&clearTimeout(v.current)},[]);let{buttonProps:y,isPressed:b}=Ke({"aria-label":p,onPress:async()=>{if(i)return;let t=J.COPIED;try{await on(e)}catch{t=J.ERROR}_(t),v.current&&clearTimeout(v.current),v.current=setTimeout(()=>_(J.IDLE),fn)}},m),{hoverProps:x,isHovered:S}=Qe({}),{focusProps:C,isFocusVisible:ee}=qe(),w=g===J.COPIED?f(`copy-button.copied`):g===J.ERROR?f(`copy-button.failed`):``,T=i?a??p:w||p,E=S||ee||g!==J.IDLE;return sn(E,m,h),(0,q.jsxs)(`span`,{className:hn,children:[(0,q.jsx)(`button`,{...d(y,x,C),ref:m,className:o(gn,_n[c],n!==void 0&&vn,s===`link`&&yn,l),type:`button`,"aria-disabled":i||void 0,"data-pressed":b,"data-testid":u,children:n??(0,q.jsxs)(`span`,{"aria-hidden":`true`,className:bn,"data-status":g,children:[g===J.IDLE&&(0,q.jsx)(`data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'%20standalone='no'?%3e%3c!--%20Modified%20from%20Atlas%20Icons%20page%20icon%20(MIT%20License)%20-%20https://github.com/Vectopus/Atlas-icons-font%20--%3e%3csvg%20viewBox='0%200%2024%2024'%20stroke-width='1.5'%20width='24'%20height='24'%20color='%23000000'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%3e%3cdefs%3e%3cstyle%3epolygon,%20polyline%20{fill:none;stroke:currentColor;stroke-miterlimit:10;}%3c/style%3e%3c/defs%3e%3cpolygon%20points='16.77%208.18%2016.77%2022.5%203.41%2022.5%203.41%205.32%2016.77%205.32%2016.77%208.18'%20/%3e%3cpolyline%20points='16.77%2018.68%2020.59%2018.68%2020.59%204.36%2020.59%201.5%207.23%201.5%207.23%205.32'%20/%3e%3c/svg%3e`,{viewBox:`0 0 24 24`,className:xn}),g===J.COPIED&&(0,q.jsx)(Te,{size:pn}),g===J.ERROR&&(0,q.jsx)(Ee,{size:pn})]},g)}),(0,q.jsx)(`span`,{ref:h,popover:dn,className:Sn,"data-show":E,"aria-hidden":`true`,children:T}),(0,q.jsx)(he,{children:(0,q.jsx)(`span`,{"aria-live":`polite`,children:w})})]})}})))()}var Y,Tn,En,Dn,On,kn,An,jn,Mn,Nn,Pn,Fn,In,Ln,Rn,zn,Bn,Vn,Hn,Un,Wn;function Gn(){return(Gn=t((()=>{s(),n(),Y=F(),Tn=`30rem`,En=c`
  display: grid;
  /* minmax(0, …) on both: without it the longest unwrapped label sets the label column and a long
     unbroken value (a masked address, an id) overflows the value column. */
  grid-template-columns: minmax(0, max-content) minmax(0, 1fr);
  gap: var(--space-2) var(--space-4);
  /* The label is smaller than its value; top-aligned, it would sit above the value's line. */
  align-items: baseline;
  margin: 0;

  @media (max-width: ${Tn}) {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-3);
  }
`,Dn=c`
  display: grid;
  gap: var(--space-3);
  margin: 0;
`,On=c`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--space-2) var(--space-4-5);
  margin: 0;
`,kn=c`
  --description-list-label-size: var(--font-size-0);
  --description-list-value-size: var(--font-size-1);
  row-gap: var(--space-2);
`,An=c`
  display: contents;

  @media (max-width: ${Tn}) {
    display: grid;
    gap: var(--space-1);
  }
`,jn=c`
  display: inline-flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--space-2);
  min-width: 0;
`,Mn=c`
  color: var(--description-list-label-fg);
  font-size: var(--description-list-label-size, var(--font-size-1));
  font-weight: 500;
`,Nn=c`
  margin: 0;
  min-width: 0;
  color: var(--description-list-value-fg);
  font-size: var(--description-list-value-size, var(--font-size-2));
  overflow-wrap: anywhere;
`,Pn=c`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--space-1) var(--space-4);
`,Fn=c`
  flex: 1 1 auto;
  min-width: 0;
`,In=c`
  display: inline-flex;
  flex-wrap: wrap;
  gap: var(--space-3-5);
  margin-inline-start: auto;
  font-size: var(--font-size-1);
`,Ln=c`
  display: block;
  color: var(--description-list-secondary-fg);
  font-size: var(--font-size-1);
`,Rn=c`
  display: grid;
  gap: var(--space-4-5);
`,zn=c`
  display: grid;
  gap: var(--space-3);
  min-width: 0;
`,Bn=c`
  margin: 0;
  color: var(--description-list-section-fg);
  font-size: var(--font-size-1);
  font-weight: 600;
  line-height: 1.3;
`,Vn={inline:En,stacked:Dn,row:On},Hn={inline:An,stacked:void 0,row:jn},Un=({items:e,layout:t,size:n,className:r,"data-testid":i})=>(0,Y.jsx)(`dl`,{className:o(Vn[t],n===`compact`&&kn,r),"data-testid":i,children:e.map((e,n)=>{let r=e.secondary?(0,Y.jsx)(`span`,{className:Ln,children:e.secondary}):null;return(0,Y.jsxs)(`div`,{className:Hn[t],children:[(0,Y.jsx)(`dt`,{className:Mn,children:e.label}),e.aside?(0,Y.jsxs)(`dd`,{className:o(Nn,Pn),children:[(0,Y.jsxs)(`span`,{className:Fn,children:[e.value,r]}),(0,Y.jsx)(`span`,{className:In,children:e.aside})]}):(0,Y.jsxs)(`dd`,{className:Nn,children:[e.value,r]})]},n)})}),Wn=({items:e,sections:t,sectionHeadingLevel:n=3,layout:r=`inline`,size:i=`default`,className:a,"data-testid":s})=>{if(t===void 0)return(0,Y.jsx)(Un,{items:e,layout:r,size:i,className:a,"data-testid":s});let c=`h${n}`;return(0,Y.jsx)(`div`,{className:o(Rn,a),"data-testid":s,children:t.map((e,t)=>(0,Y.jsxs)(`div`,{className:zn,children:[(0,Y.jsx)(c,{className:Bn,children:e.label}),(0,Y.jsx)(Un,{items:e.items,layout:r,size:i})]},t))})}})))()}var Kn,X,qn,Jn,Yn,Xn,Zn,Qn,$n,er,tr,nr,rr,ir;function ar(){return(ar=t((()=>{s(),Kn=e(n()),H(),rn(),X=F(),qn=`right`,Jn=c`
  border: 1px solid var(--color-clear-300);
  border-radius: var(--surface-radius);
  overflow: hidden;
  background: var(--color-clear-50);
`,Yn=c`
  border: none;
  border-radius: 0;
  overflow: visible;
  background: none;
`,Xn=c`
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
`,Zn=c`
  padding: var(--space-2) 0;
`,Qn=c`
  display: flex;
  align-items: center;
  gap: var(--space-3);
  flex: 1 1 auto;
  min-width: 0;
`,$n=c`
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
`,er=c`
  flex: 1 1 auto;
  min-width: 0;
  font-weight: 600;
`,tr=c`
  /* Shrinkable, so a summary too long for the row drops under the title instead of crushing it
     to nothing and painting over it. */
  flex: 0 1 auto;
  min-width: 0;
  color: var(--color-gray-500);
  font-size: var(--font-size-1);
  font-weight: 400;
`,nr=c`
  padding: 0 var(--space-4) var(--space-4);
`,rr=c`
  padding: 0 0 var(--space-3);
`,ir=({title:e,summary:t,defaultExpanded:n=!1,expanded:r,onExpandedChange:i,children:a,variant:s=`card`,"aria-label":c,className:l,"data-testid":u})=>{let d=s===`plain`,[f,p]=Kn.useState(n),m=r!==void 0,h=m?r:f,g=Kn.useRef(null),_=Kn.useId(),v=Kn.useId(),y=()=>{let e=!h;m||p(e),i?.(e)},{buttonProps:b}=Ke(c===void 0?{onPress:y}:{onPress:y,"aria-label":c},g);return(0,X.jsxs)(`div`,{className:o(Jn,d&&Yn,l),children:[(0,X.jsxs)(`button`,{...b,ref:g,id:v,type:`button`,className:o(Xn,d&&Zn),"aria-expanded":h,"aria-controls":_,"data-testid":u,children:[(0,X.jsxs)(`span`,{className:Qn,children:[(0,X.jsx)(`span`,{className:$n,"data-expanded":h,children:(0,X.jsx)(en,{direction:qn})}),(0,X.jsx)(`span`,{className:er,children:e})]}),t===void 0?null:(0,X.jsx)(`span`,{className:tr,children:t})]}),(0,X.jsx)(`section`,{id:_,"aria-labelledby":v,hidden:!h,className:o(nr,d&&rr),children:h?a:null})]})}})))()}function Z(e){return typeof e==`object`&&!!e}function or(e){return e instanceof Error&&e.name===`AppApiError`}function sr(e){return e instanceof Error&&e.name===Cr&&Array.isArray(e.issues)}function cr(e){return e===null?`unknown`:e===401||e===403?`auth`:e===404?`not_found`:e===422?`validation`:e===429?`rate_limit`:e>=500?`server`:e>=400?`client`:`unknown`}function lr(e){return e===`rate_limit`||e===`unknown`?`warning`:`error`}function ur(e){return!Z(e)||e instanceof Error?!1:typeof e.type==`string`||typeof e.message_key==`string`||typeof e.message==`string`||Array.isArray(e.errors)}function dr(e){return Z(e)&&!(e instanceof Error)&&typeof e.message==`string`&&(e.stack===void 0||typeof e.stack==`string`)&&e.type===void 0&&e.message_key===void 0&&e.errors===void 0}function fr(e,t){return{category:`client`,severity:`error`,title:e.message||t(`error-unexpected-error`),message:null,requestId:null,status:null,messageKey:null,type:null,code:null,retryable:!0,retryAfterSeconds:null,issues:[],blockId:null,technicalDetails:e.stack===void 0?null:{stack:e.stack,detail:e.message},raw:e}}function pr(e){if(typeof e==`string`)return e;if(Array.isArray(e))return e.filter(e=>typeof e==`string`||typeof e==`number`).join(`.`)}function mr(e){return Array.isArray(e)?e.flatMap(e=>!Z(e)||typeof e.message!=`string`?[]:[{message:e.message,path:pr(e.path),code:typeof e.code==`string`?e.code:void 0}]):[]}function hr(e,t){if(e.code===`invalid_type`&&`expected`in e&&`received`in e)return t(`error-zod-issue.invalid_type`,{expected:String(e.expected),received:String(e.received)});if(e.code===`invalid_format`){if(`format`in e&&e.format)return t(`error-zod-issue.invalid_format`,{format:String(e.format)});if(`pattern`in e&&e.pattern)return t(`error-zod-issue.invalid_format_pattern`,{pattern:String(e.pattern)})}return e.code===`too_big`&&`maximum`in e&&`inclusive`in e?t(`error-zod-issue.too_big`,{comparator:e.inclusive?`<=`:`<`,maximum:String(e.maximum)}):e.code===`too_small`&&`minimum`in e&&`inclusive`in e?t(`error-zod-issue.too_small`,{comparator:e.inclusive?`>=`:`>`,minimum:String(e.minimum)}):e.code===`unrecognized_keys`&&`keys`in e&&Array.isArray(e.keys)?t(`error-zod-issue.unrecognized_keys`,{keys:e.keys.join(`, `)}):e.message}function gr(e){if(!Z(e))return null;let t=e.validation_error_with_cms_anchor_block_id;return Z(t)&&typeof t.block_id==`string`?t.block_id:null}function _r(e){return Z(e)&&Dr.some(t=>t in e)}function vr(e){return Z(e)&&typeof e.title==`string`&&typeof e.message==`string`&&(e.source===void 0||typeof e.source==`string`)}function yr(e){return Z(e)&&e.name===Tr&&Array.isArray(e.errors)}function br(e,t){let n=typeof e.message_key==`string`||typeof e.message_key==`object`?e.message_key:null,r=typeof e.type==`string`?e.type:null,i=typeof e.message==`string`?e.message:null,a=gr(n),o=n===`rate_limited`?`rate_limit`:n===`validation_error`||n===`course_slug_already_taken`||n===`response_validation_error`||Z(n)&&`validation_error_with_cms_anchor_block_id`in n||_r(n)?`validation`:n===`unauthorized`||n===`chapter_not_open_yet`||n===`chapter_not_unlocked_yet`||n===`chapter_completed_and_locked`||n===`chapter_points_requirement_not_met`||n===`authentication_required_for_exam_exercise`||n===`forbidden`?`auth`:n===`not_found`?`not_found`:`client`;return{category:o,severity:lr(o),title:i??r??t(`error-request-failed`),message:i,requestId:null,status:null,messageKey:n,type:r,code:null,retryable:o===`rate_limit`,retryAfterSeconds:null,issues:mr(e.errors),blockId:a,technicalDetails:null,raw:e}}function xr(e,t){let n=e.status??null,r=e.kind===`abort`?`abort`:e.kind===`network`?`network`:e.kind===`parse`?`client`:cr(n),i=gr(e.messageKey);return{category:r,severity:lr(r),title:e.message||t(`error-request-failed`),message:e.userMessage??e.detail??null,requestId:e.requestId??null,status:n,messageKey:e.messageKey??null,type:e.type??null,code:e.code??null,retryable:n===null||n>=500||n===429,retryAfterSeconds:e.retryAfterSeconds??null,issues:e.issues??[],blockId:i,technicalDetails:{detail:e.detail??null,method:e.method??null,url:e.url??null,raw:{type:e.type??null,messageKey:e.messageKey??null,code:e.code??null,message:e.userMessage??null,status:n,issues:e.issues??[],extra:e.extra??null,body:e.body,rawText:e.rawText??null}},raw:e}}function Sr(e,t){if(or(e))return xr(e,t);if(vr(e)){let t=Z(e.data)?e.data:null,n=typeof e.status==`number`?e.status:null,r=cr(n);return{category:r,severity:lr(r),title:String(e.title),message:String(e.message),requestId:null,status:n,messageKey:null,type:null,code:null,retryable:n===null||n>=500||n===429,retryAfterSeconds:null,issues:[],blockId:t&&typeof t.block_id==`string`?t.block_id:null,technicalDetails:{detail:typeof e.source==`string`?e.source:null},raw:e}}if(dr(e))return fr(e,t);if(ur(e))return br(e,t);if(Z(e)&&e.error===`too_many_requests`)return br({type:`rate_limit`,message_key:`rate_limited`,message:t(`error-too-many-requests`),errors:[]},t);if(Z(e)&&typeof e.error==`string`)return br({type:`oauth_error`,message_key:`oauth_error`,message:typeof e.error_description==`string`?e.error_description:e.error,errors:[]},t);if(yr(e)){let n=e.errors?.[0],r=n?Sr(n,t):null;return{category:r?.category??`client`,severity:r?.severity??`error`,title:(typeof e.message==`string`?e.message:null)||t(`error-multiple-errors-occurred`),message:r?.message??null,requestId:r?.requestId??null,status:r?.status??null,messageKey:r?.messageKey??null,type:r?.type??null,code:r?.code??null,retryable:!0,retryAfterSeconds:r?.retryAfterSeconds??null,issues:r?.issues??[],blockId:r?.blockId??null,technicalDetails:{detail:`AggregateError(${String(e.errors?.length??0)})`},raw:e}}if(sr(e)){let n=e.issues.map(e=>({message:hr(e,t),path:pr(e.path),code:typeof e.code==`string`?e.code:void 0}));return{category:`validation`,severity:`error`,title:t(`error-message-key.response_validation_error.title`),message:null,requestId:null,status:422,messageKey:`response_validation_error`,type:`response_validation_error`,code:null,retryable:!1,retryAfterSeconds:null,issues:n,blockId:null,technicalDetails:{raw:e.issues},raw:e}}return e instanceof Error&&e.name===wr?{category:`abort`,severity:`info`,title:t(`error-request-cancelled`),message:e.message||null,requestId:null,status:null,messageKey:null,type:null,code:null,retryable:!0,retryAfterSeconds:null,issues:[],blockId:null,technicalDetails:null,raw:e}:e instanceof Error?{category:e.message.toLowerCase().includes(Er)?`timeout`:`client`,severity:`error`,title:e.message||t(`error-unexpected-error`),message:null,requestId:null,status:null,messageKey:null,type:null,code:null,retryable:!0,retryAfterSeconds:null,issues:[],blockId:null,technicalDetails:{stack:e.stack??null,detail:e.message},raw:e}:{category:`unknown`,severity:`warning`,title:t(`error-unexpected-error`),message:typeof e==`string`?e:(()=>{try{return JSON.stringify(e)}catch{return String(e)}})(),requestId:null,status:null,messageKey:null,type:null,code:null,retryable:!0,retryAfterSeconds:null,issues:[],blockId:null,technicalDetails:null,raw:e}}var Cr,wr,Tr,Er,Dr;function Or(){return(Or=t((()=>{Cr=`ZodError`,wr=`AbortError`,Tr=`AggregateError`,Er=`timeout`,Dr=[`chapters_open_by_points_with_teacher_reviewed_exercises`,`chapter_done_requires_points_with_teacher_reviewed_exercises`,`teacher_reviewed_exercises_in_points_course`,`modules_without_chapter_unlock_points_percentage`]})))()}function kr(e){return typeof e==`object`&&!!e}function Ar(e){if(typeof e==`string`)return e?{key:e}:null;if(!kr(e))return null;if(`database_constraint`in e){let t=e.database_constraint;return kr(t)&&typeof t.constraint==`string`?{key:t.constraint,databaseConstraint:t.constraint}:null}let[t,n]=Object.entries(e)[0]??[];return t?{key:t,translationVariables:kr(n)?n:void 0}:null}function jr(e,t){let n={};return Array.isArray(e.exercises)&&(n.exercises=e.exercises.filter(kr).map(e=>t(`error-metadata.exercise-in-chapter`,{name:e.exercise_name,chapterNumber:e.chapter_number,chapterName:e.chapter_name})).join(`, `)),Array.isArray(e.module_names)&&(n.modules=e.module_names.map(e=>typeof e==`string`?t(`error-metadata.named-module`,{name:e}):t(`error-metadata.default-module`)).join(`, `)),n}function Mr(e,t,n,r){return e(`${t.databaseConstraint?`database-constraint-error`:`error-message-key`}.${t.databaseConstraint?t.databaseConstraint:t.key}.${n}`,{defaultValue:r,replace:t.translationVariables&&{...t.translationVariables,...jr(t.translationVariables,e)}})}function Nr(e,t){let n=e.issues.find(e=>typeof e.code==`string`)?.code;if(!n)return null;let r=t(`error-issue-code.${n}.message`,{defaultValue:``});return r.trim()===``?null:r}function Pr(e,t){let n=Ar(e.messageKey),r=n?Mr(t,n,`title`,e.title):e.title,i=Nr(e,t);if(i)return{title:r,message:i};if(n){let e=Mr(t,n,`message`,``);if(e.trim())return{title:r,message:e}}return{title:r,message:e.message}}function Fr(e){return e!==null&&e>=400&&e<500&&e!==408&&e!==429}function Ir(e){return c`
    max-height: ${e};
  `}function Lr(e){if(typeof e==`string`)return e;try{return JSON.stringify(e,void 0,2)??String(e)}catch{return String(e)}}function Rr(e){return e.path?`${e.path}: ${e.message}`:e.message}function zr(e){if(typeof e==`object`&&e){let t=Object.entries(e)[0];if(t&&t.length===2){let e=t[0],n=t[1];if(typeof n==`object`&&n)return`${e} (${Object.entries(n).map(([e,t])=>`${e}: ${t}`).join(`, `)})`}return t?t[0]:``}return e}function Br(e){let t=[e.title];e.message&&t.push(e.message);for(let n of e.view.issues)t.push(`- ${Rr(n)}`);e.view.requestId&&t.push(`${e.requestIdLabel}: ${e.view.requestId}`);for(let n of e.details)t.push(`${n.label}: ${n.value}`);typeof window<`u`&&t.push(`${e.pageLabel}: ${window.location.href}`),t.push(`${e.timeLabel}: ${new Date().toISOString()}`);for(let n of e.blocks)t.push(``,`${n.label}:`,n.text.replaceAll(`
`,`\n${Yr}`));return t.join(`
`)}var Q,$,Vr,Hr,Ur,Wr,Gr,Kr,qr,Jr,Yr,Xr,Zr,Qr,$r,ei,ti,ni,ri,ii,ai,oi,si,ci,li,ui,di,fi,pi,mi,hi,gi,_i,vi,yi,bi,xi,Si,Ci,wi,Ti,Ei,Di,Oi,ki,Ai;function ji(){return(ji=t((()=>{s(),we(),Q=e(n()),i(),Or(),$t(),Yt(),wn(),Gn(),ar(),$=F(),Vr=(0,Q.createContext)(null),Hr=`comfortable`,Ur=`compact`,Wr={assertive:`alert`,polite:`status`,off:void 0},Gr={error:Ee,warning:De,info:Ce},Kr={comfortable:20,compact:16},qr={comfortable:`button`,compact:`link`},Jr=`calc(${Kr.compact}px + var(--space-3))`,Yr=`  `,Xr=a`
  from {
    opacity: 0;
    transform: translateY(-2px);
  }
`,Zr=c`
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
  animation: ${Xr} var(--duration-base) var(--ease-entrance);

  /* Tints and the accent edge are flattened in high contrast mode, leaving the notice unbounded. */
  @media (forced-colors: active) {
    border-color: CanvasText;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Qr={comfortable:c`
    padding: var(--space-5);
  `,compact:c`
    gap: var(--space-2);
    padding: var(--space-3-5) var(--space-4);
    border-left-width: 3px;
    font-size: var(--font-size-1);
  `},$r={error:c`
    border-color: var(--color-crimson-100);
    border-left-color: var(--color-crimson-700);
  `,warning:c`
    border-color: var(--color-red-100);
    border-left-color: var(--color-red-700);
  `,info:c`
    border-color: var(--color-blue-100);
    border-left-color: var(--color-blue-600);
  `},ei={error:c`
    background: var(--color-crimson-50);
    border-left-color: var(--color-crimson-700);
  `,warning:c`
    background: var(--color-red-50);
    border-left-color: var(--color-red-700);
  `,info:c`
    background: var(--color-blue-50);
    border-left-color: var(--color-blue-600);
  `},ti={error:c`
    color: var(--color-crimson-700);
  `,warning:c`
    color: var(--color-red-700);
  `,info:c`
    color: var(--color-blue-600);
  `},ni=c`
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
`,ri=c`
  display: inline-flex;
  flex: none;
  padding-top: 2px;
`,ii=c`
  margin: 0;
  font-size: var(--font-size-3);
  font-weight: 600;
  line-height: 1.3;
  overflow-wrap: anywhere;
`,ai=c`
  align-items: center;
`,oi=c`
  padding-top: 0;
`,si=c`
  font-size: var(--font-size-2);
  color: var(--color-gray-800);
`,ci=c`
  display: flex;
  align-items: center;
  gap: var(--space-2) var(--space-4);

  ${Zt(`xs`)} {
    flex-direction: column;
    align-items: flex-start;
  }
`,li=c`
  display: grid;
  flex: 1 1 auto;
  min-width: 0;
  gap: var(--space-1);
`,ui=c`
  display: grid;
  margin-left: ${Jr};

  &:empty {
    display: none;
  }
`,di=c`
  gap: var(--space-1);
`,fi=c`
  gap: var(--space-2);
`,pi=c`
  flex: none;

  ${Zt(`xs`)} {
    padding-left: ${Jr};
  }
`,mi=c`
  margin: 0;
  color: var(--color-gray-600);
  overflow-wrap: anywhere;
`,hi=c`
  margin: 0;
  padding-left: var(--space-4);
  display: grid;
  gap: var(--space-2);
  color: var(--color-gray-600);
`,gi=c`
  margin-right: var(--space-2);
  font-family: var(--font-mono);
  font-size: var(--font-size-1);
  color: var(--color-gray-700);
`,_i=c`
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-2) var(--space-3);
  border: 1px solid var(--color-clear-400);
  border-radius: var(--radius-2);
  background: var(--color-clear-50);
`,vi=c`
  display: flex;
  flex: 1 1 auto;
  min-width: 0;
  align-items: baseline;
  gap: var(--space-3);
  margin: 0;
`,yi=c`
  flex: none;
  color: var(--color-gray-500);
  font-size: var(--font-size-1);
  font-weight: 600;
`,bi=c`
  min-width: 0;
  margin: 0;
  font-family: var(--font-mono);
  font-size: var(--font-size-1);
  color: var(--color-gray-700);
  overflow-wrap: anywhere;
  /* One click grabs the whole id: it is always copied or read out whole. */
  user-select: all;
`,xi=c`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
`,Si=c`
  display: grid;
  justify-items: start;
  gap: var(--space-3);
`,Ci=c`
  display: contents;
`,wi={comfortable:Si,compact:xi},Ti={comfortable:xi,compact:Ci},Ei=c`
  color: var(--color-blue-700);

  &:focus-visible {
    outline: var(--focus-ring-width) solid var(--focus-ring-color);
    outline-offset: var(--focus-ring-offset);
  }
`,Di=c`
  display: grid;
  gap: var(--space-4);
  overflow: auto;
`,Oi=c`
  display: block;
  margin-bottom: var(--space-2);
  color: var(--color-gray-500);
  font-size: var(--font-size-1);
  font-weight: 500;
`,ki=c`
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
`,Ai=({error:e,context:t,severity:n,announce:i=`assertive`,headingLevel:a=2,density:s=`comfortable`,maxHeight:c,detailsMaxHeight:l,className:u,retry:d,"data-testid":f})=>{let{t:p}=r(`errors`),m=(0,Q.useMemo)(()=>Sr(e,p),[e,p]),h=(0,Q.useMemo)(()=>Pr(m,p),[m,p]),g=(0,Q.useMemo)(()=>{let e=m.technicalDetails,t=[];return m.status!==null&&t.push({label:p(`errorNotice.status`),value:String(m.status)}),m.retryAfterSeconds!==null&&t.push({label:p(`errorNotice.retryAfter`),value:p(`errorNotice.seconds`,{seconds:m.retryAfterSeconds})}),m.type&&t.push({label:p(`errorNotice.type`),value:m.type}),m.message&&m.message!==h.message&&t.push({label:p(`errorNotice.message`),value:m.message}),m.messageKey&&t.push({label:p(`errorNotice.messageKey`),value:zr(m.messageKey)}),m.code&&m.code!==m.type&&t.push({label:p(`errorNotice.code`),value:m.code}),e?.method&&t.push({label:p(`errorNotice.method`),value:e.method}),e?.url&&t.push({label:p(`errorNotice.url`),value:e.url}),t},[m,p,h]),_=(0,Q.useMemo)(()=>{let e=m.technicalDetails,t=[];return e?.detail&&t.push({label:p(`errorNotice.detail`),text:e.detail}),e?.stack&&t.push({label:p(`errorNotice.stackTrace`),text:e.stack}),e?.raw!==void 0&&t.push({label:p(`errorNotice.rawResponse`),text:Lr(e.raw)}),t},[m,p]),v=(0,Q.useMemo)(()=>Br({title:h.title,message:h.message,view:m,requestIdLabel:p(`errorNotice.requestId`),details:g,blocks:_,pageLabel:p(`errorNotice.page`),timeLabel:p(`errorNotice.time`)}),[h,m,g,_,p]),y=(0,Q.useContext)(Vr),b=a===1?h.title:null;(0,Q.useLayoutEffect)(()=>{if(y!==null&&b!==null)return y(b),()=>y(null)},[y,b]);let x=d!==void 0&&!Fr(m.status),S=n??m.severity,C=Gr[S],ee=`h${a}`,w=h.message===h.title?null:h.message,T=s===Ur,E=T&&!x&&!m.blockId,D=(0,$.jsxs)(`div`,{className:o(ni,T&&ai),children:[(0,$.jsx)(`span`,{className:o(ri,ti[S],T&&oi),"aria-hidden":`true`,children:(0,$.jsx)(C,{size:Kr[s]})}),(0,$.jsx)(ee,{className:o(ii,T&&si),children:h.title})]}),te=(0,$.jsxs)($.Fragment,{children:[t?(0,$.jsx)(`div`,{className:mi,children:t}):null,w?(0,$.jsx)(`p`,{className:mi,children:w}):null]}),ne=(0,$.jsxs)(`div`,{className:o(wi[s],E&&pi),children:[x&&(0,$.jsx)(Jt,{type:`button`,variant:`secondary`,size:`small`,onPress:d,children:p(`errorNotice.retry`)}),(0,$.jsxs)(`div`,{className:Ti[s],children:[(0,$.jsx)(Cn,{value:v,label:p(`errorNotice.copyReport`),appearance:qr[s],children:p(`errorNotice.copyReport`)}),m.blockId?(0,$.jsx)(`a`,{className:Ei,href:`#${m.blockId}`,children:p(`go-to-error`)}):null]})]}),O=(0,$.jsxs)($.Fragment,{children:[m.issues.length>0?(0,$.jsx)(`ul`,{className:hi,children:m.issues.map((e,t)=>(0,$.jsxs)(`li`,{children:[e.path?(0,$.jsx)(`code`,{className:gi,children:e.path}):null,e.message]},`${e.path??e.code??``}-${t}`))}):null,m.requestId?(0,$.jsx)(`div`,{className:_i,children:(0,$.jsxs)(`dl`,{className:vi,children:[(0,$.jsx)(`dt`,{className:yi,children:p(`errorNotice.requestId`)}),(0,$.jsx)(`dd`,{className:bi,"data-mask-over-this-in-system-tests":`true`,children:m.requestId})]})}):null,!E&&ne,g.length>0||_.length>0?(0,$.jsx)(ir,{title:p(`errorNotice.technicalDetails`),children:(0,$.jsxs)(`div`,{className:o(Di,l===void 0?void 0:Ir(l)),children:[g.length>0?(0,$.jsx)(Wn,{items:g}):null,_.map(e=>(0,$.jsxs)(`div`,{children:[(0,$.jsx)(`span`,{className:Oi,children:e.label}),(0,$.jsx)(`pre`,{className:ki,children:e.text})]},e.label))]})}):null]});return(0,$.jsx)(`div`,{className:o(Zr,Qr[s],ei[S],T&&$r[S],c===void 0?void 0:Ir(c),u),role:Wr[i],"data-testid":f,children:T?(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(`div`,{className:ci,children:[(0,$.jsxs)(`div`,{className:li,children:[D,(0,$.jsx)(`div`,{className:o(ui,di),children:te})]}),E&&ne]}),(0,$.jsx)(`div`,{className:o(ui,fi),children:O})]}):(0,$.jsxs)($.Fragment,{children:[D,te,O]})})}})))()}export{rt as A,Ge as B,ht as C,ot as D,gt as E,qe as F,ke as H,Je as I,Ke as L,nt as M,Qe as N,st as O,tt as P,H as R,dt as S,lt as T,Oe as V,Yt as _,ir as a,pt as b,Gn as c,en as d,rn as f,Jt as g,$t as h,ji as i,it as j,at as k,Cn as l,Zt as m,Ur as n,ar as o,Xt as p,Ai as r,Wn as s,Hr as t,wn as u,Gt as v,Rt as w,mt as x,zt as y,Fe as z};