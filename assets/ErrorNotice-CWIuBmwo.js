import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{n as r,t as i}from"./useTranslation-BnXjhgRp.js";import{a,n as o,r as s,t as c}from"./emotion-css.esm-D2eg9Mn3.js";import{$ as l,At as u,D as d,Dt as f,E as p,L as m,N as h,Ot as g,Q as _,R as v,St as y,Y as b,Z as x,_ as S,_t as C,a as ee,b as w,c as T,ct as te,d as E,dt as D,et as O,f as k,jt as ne,l as re,lt as ie,m as A,n as j,nt as M,o as ae,ot as N,p as P,rt as oe,s as se,st as F,t as ce,u as le,ut as ue,x as de,xt as I,y as fe}from"./VisuallyHidden-CgoBJi3y.js";import{t as pe}from"./react-dom-B2lTHb2f.js";import{t as L}from"./jsx-runtime-MKhVqBIO.js";import{i as me,m as he,o as ge,p as _e,s as ve}from"./atlas-icons-react-IMxafroS.js";function ye(e){let t=(0,be.useRef)(null),n=(0,be.useRef)(void 0),r=(0,be.useCallback)(t=>{if(typeof e==`function`){let n=e,r=n(t);return()=>{typeof r==`function`?r():n(null)}}if(e)return e.current=t,()=>{e.current=null}},[e]);return(0,be.useMemo)(()=>({get current(){return t.current},set current(e){t.current=e,n.current&&=(n.current(),void 0),e!=null&&(n.current=r(e))}}),[r])}var be;function xe(){return(xe=t((()=>{be=n()})))()}function Se(e){if(N()&&M()){if(R==="default"){let t=f(e);we=t.documentElement.style.webkitUserSelect,t.documentElement.style.webkitUserSelect=`none`}R=`disabled`}else if(e instanceof HTMLElement||e instanceof SVGElement){let t=`userSelect`in e.style?`userSelect`:`webkitUserSelect`;z.set(e,e.style[t]),e.style[t]=`none`}}function Ce(e){if(N()&&M()){if(R!==`disabled`)return;R=`restoring`,setTimeout(()=>{m(()=>{if(R===`restoring`){let t=f(e);t.documentElement.style.webkitUserSelect===`none`&&(t.documentElement.style.webkitUserSelect=we||``),we=``,R=`default`}})},300)}else if((e instanceof HTMLElement||e instanceof SVGElement)&&e&&z.has(e)){let t=z.get(e),n=`userSelect`in e.style?`userSelect`:`webkitUserSelect`;e.style[n]===`none`&&(e.style[n]=t),e.getAttribute(`style`)===``&&e.removeAttribute(`style`),z.delete(e)}}var R,we,z;function Te(){return(Te=t((()=>{u(),F(),v(),R=`default`,we=``,z=new WeakMap})))()}function Ee(e){let t=(0,V.useContext)(se);if(t){let{register:n,ref:r,...i}=t;e=p(i,e),n()}return w(t,e.ref),e}function De(e){let{onPress:t,onPressChange:n,onPressStart:r,onPressEnd:i,onPressUp:a,onClick:o,isDisabled:s,isPressed:c,preventFocusOnPress:u,shouldCancelOnPointerExit:d,allowTextSelectionOnPress:m,ref:g,...v}=Ee(e),[y,x]=(0,V.useState)(!1),S=(0,V.useRef)({isPressed:!1,ignoreEmulatedMouseEvents:!1,didFirePressStart:!1,isTriggeringEvent:!1,activePointerId:null,target:null,isOverTarget:!1,pointerType:null,disposables:[]}),{addGlobalListener:w,removeAllGlobalListeners:T}=ee(),E=(0,V.useCallback)((e,t)=>{let i=S.current;if(s||i.didFirePressStart)return!1;let a=!0;if(i.isTriggeringEvent=!0,r){let n=new H(`pressstart`,t,e);r(n),a=n.shouldStopPropagation}return n&&n(!0),i.isTriggeringEvent=!1,i.didFirePressStart=!0,x(!0),a},[s,r,n]),D=(0,V.useCallback)((e,r,a=!0)=>{let o=S.current;if(!o.didFirePressStart)return!1;o.didFirePressStart=!1,o.isTriggeringEvent=!0;let c=!0;if(i){let t=new H(`pressend`,r,e);i(t),c=t.shouldStopPropagation}if(n&&n(!1),x(!1),t&&a&&!s){let n=new H(`press`,r,e);t(n),c&&=n.shouldStopPropagation}return o.isTriggeringEvent=!1,c},[s,i,n,t]),O=P(D),k=(0,V.useCallback)((e,t)=>{let n=S.current;if(s)return!1;if(a){n.isTriggeringEvent=!0;let r=new H(`pressup`,t,e);return a(r),n.isTriggeringEvent=!1,r.shouldStopPropagation}return!0},[s,a]),A=P(k),j=(0,V.useCallback)(e=>{let t=S.current;if(t.isPressed&&t.target){t.didFirePressStart&&t.pointerType!=null&&D(B(t.target,e),t.pointerType,!1),t.isPressed=!1,t.isOverTarget=!1,t.activePointerId=null,t.pointerType=null,T(),m||Ce(t.target);for(let e of t.disposables)e();t.disposables=[]}},[m,T,D]),M=P(j);(0,V.useEffect)(()=>{s&&S.current.isPressed&&M({currentTarget:S.current.target,shiftKey:!1,ctrlKey:!1,metaKey:!1,altKey:!1})},[s]);let ae=(0,V.useCallback)(e=>{d&&j(e)},[d,j]),N=(0,V.useCallback)(e=>{s||o?.(e)},[s,o]),se=(0,V.useCallback)((e,t)=>{if(!s&&o){let n=new MouseEvent(`click`,e);ie(n,t),o(te(n))}},[s,o]),F=(0,V.useMemo)(()=>{let e=S.current,t={onKeyDown(t){if(ke(t.nativeEvent,t.currentTarget)&&C(t.currentTarget,I(t))){je(I(t),t.key)&&t.preventDefault();let r=!0;!e.isPressed&&!t.repeat&&(e.target=t.currentTarget,e.isPressed=!0,e.pointerType=`keyboard`,r=E(t,`keyboard`));let i=t.currentTarget;w(f(t.currentTarget),`keyup`,h(t=>{ke(t,i)&&!t.repeat&&C(i,I(t))&&e.target&&A(B(e.target,t),`keyboard`)},n),!0),r&&t.stopPropagation(),t.metaKey&&oe()&&e.metaKeyEvents?.set(t.key,t.nativeEvent)}else t.key===`Meta`&&(e.metaKeyEvents=new Map)},onClick(t){if((!t||C(t.currentTarget,I(t)))&&t&&t.button===0&&!e.isTriggeringEvent&&!b.isOpening){let n=!0;if(s&&t.preventDefault(),!e.ignoreEmulatedMouseEvents&&!e.isPressed&&(e.pointerType===`virtual`||l(t.nativeEvent))){let e=E(t,`virtual`),r=A(t,`virtual`),i=O(t,`virtual`);N(t),n=e&&r&&i}else if(e.isPressed&&e.pointerType!==`keyboard`){let r=e.pointerType||t.nativeEvent.pointerType||`virtual`,i=A(B(t.currentTarget,t),r),a=O(B(t.currentTarget,t),r,!0);n=i&&a,e.isOverTarget=!1,N(t),M(t)}e.ignoreEmulatedMouseEvents=!1,n&&t.stopPropagation()}}},n=t=>{if(e.isPressed&&e.target&&ke(t,e.target)){je(I(t),t.key)&&t.preventDefault();let n=I(t),r=C(e.target,n);O(B(e.target,t),`keyboard`,r),r&&se(t,e.target),T(),t.key!==`Enter`&&Oe(e.target)&&C(e.target,n)&&!t[Ne]&&(t[Ne]=!0,b(e.target,t,!1)),e.isPressed=!1,e.metaKeyEvents?.delete(t.key)}else if(t.key===`Meta`&&e.metaKeyEvents?.size){let t=e.metaKeyEvents;e.metaKeyEvents=void 0;for(let n of t.values())e.target?.dispatchEvent(new KeyboardEvent(`keyup`,n))}};if(typeof PointerEvent<`u`){t.onPointerDown=t=>{if(t.button!==0||!C(t.currentTarget,I(t)))return;if(_(t.nativeEvent)){e.pointerType=`virtual`;return}e.pointerType=t.pointerType;let i=!0;if(!e.isPressed){e.isPressed=!0,e.isOverTarget=!0,e.activePointerId=t.pointerId,e.target=t.currentTarget,m||Se(e.target),i=E(t,e.pointerType);let a=I(t);`releasePointerCapture`in a&&(`hasPointerCapture`in a?a.hasPointerCapture(t.pointerId)&&a.releasePointerCapture(t.pointerId):a.releasePointerCapture(t.pointerId)),w(f(t.currentTarget),`pointerup`,n,!1),w(f(t.currentTarget),`pointercancel`,r,!1)}i&&t.stopPropagation()},t.onMouseDown=t=>{if(C(t.currentTarget,I(t))&&t.button===0){if(u){let n=ue(t.target);n&&e.disposables.push(n)}t.stopPropagation()}},t.onPointerUp=t=>{C(t.currentTarget,I(t))&&e.pointerType!==`virtual`&&t.button===0&&!e.isPressed&&A(t,e.pointerType||t.pointerType)},t.onPointerEnter=t=>{t.pointerId===e.activePointerId&&e.target&&!e.isOverTarget&&e.pointerType!=null&&(e.isOverTarget=!0,E(B(e.target,t),e.pointerType))},t.onPointerLeave=t=>{t.pointerId===e.activePointerId&&e.target&&e.isOverTarget&&e.pointerType!=null&&(e.isOverTarget=!1,O(B(e.target,t),e.pointerType,!1),ae(t))};let n=t=>{if(t.pointerId===e.activePointerId&&e.isPressed&&t.button===0&&e.target){if(C(e.target,I(t))&&e.pointerType!=null){let n=!1,r=setTimeout(()=>{e.isPressed&&e.target instanceof HTMLElement&&(n?M(t):(ne(e.target),e.target.click()))},80);w(t.currentTarget,`click`,()=>n=!0,!0),e.disposables.push(()=>clearTimeout(r))}else M(t);e.isOverTarget=!1}},r=e=>{M(e)};t.onDragStart=e=>{C(e.currentTarget,I(e))&&M(e)}}return t},[w,s,u,T,m,ae,E,N,se]);return(0,V.useEffect)(()=>{if(!g)return;let e=f(g.current);if(!e||!e.head||e.getElementById(Pe))return;let t=e.createElement(`style`);t.id=Pe;let n=re(e);n&&(t.nonce=n),t.textContent=`
@layer {
  [${Fe}] {
    touch-action: pan-x pan-y pinch-zoom;
  }
}
    `.trim(),e.head.prepend(t)},[g]),(0,V.useEffect)(()=>{let e=S.current;return()=>{m||Ce(e.target??void 0);for(let t of e.disposables)t();e.disposables=[]}},[m]),{isPressed:c||y,pressProps:p(v,F,{[Fe]:!0})}}function Oe(e){return e.tagName===`A`&&e.hasAttribute(`href`)}function ke(e,t){let{key:n,code:r}=e,i=t,a=i.getAttribute(`role`);return(n===`Enter`||n===` `||n===`Spacebar`||r===`Space`)&&!(i instanceof g(i).HTMLInputElement&&!Me(i,n)||i instanceof g(i).HTMLTextAreaElement||i.isContentEditable)&&!((a===`link`||!a&&Oe(i))&&n!==`Enter`)}function B(e,t){let n=t.clientX,r=t.clientY;return{currentTarget:e,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,metaKey:t.metaKey,altKey:t.altKey,clientX:n,clientY:r,key:t.key}}function Ae(e){return e instanceof HTMLInputElement?!1:e instanceof HTMLButtonElement?e.type!==`submit`&&e.type!==`reset`:!Oe(e)}function je(e,t){return oe()&&t===`Enter`?!1:e instanceof HTMLInputElement?t===`Enter`&&(e.type===`checkbox`||e.type===`radio`)?!1:!Me(e,t):Ae(e)}function Me(e,t){return e.type===`checkbox`||e.type===`radio`?t===` `:Ie.has(e.type)}var V,H,Ne,Pe,Fe,Ie;function Le(){return(Le=t((()=>{D(),Te(),y(),le(),u(),F(),O(),d(),x(),T(),A(),ae(),de(),pe(),V=n(),H=class{#e;constructor(e,t,n,r){this.#e=!0;let i=(r?.target??n.currentTarget)?.getBoundingClientRect(),a,o=0,s,c=null;n.clientX!=null&&n.clientY!=null&&(s=n.clientX,c=n.clientY),i&&(s!=null&&c!=null?(a=s-i.left,o=c-i.top):(a=i.width/2,o=i.height/2)),this.type=e,this.pointerType=t,this.target=n.currentTarget,this.shiftKey=n.shiftKey,this.metaKey=n.metaKey,this.ctrlKey=n.ctrlKey,this.altKey=n.altKey,this.x=a,this.y=o,this.key=n.key}continuePropagation(){this.#e=!1}get shouldStopPropagation(){return this.#e}},Ne=Symbol(`linkClicked`),Pe=`react-aria-pressable-style`,Fe=`data-react-aria-pressable`,Ie=new Set([`checkbox`,`radio`,`range`,`color`,`file`,`image`,`button`,`submit`,`reset`])})))()}function Re(e,t){let{elementType:n=`button`,isDisabled:r,onPress:i,onPressStart:a,onPressEnd:o,onPressUp:s,onPressChange:c,preventFocusOnPress:l,allowFocusWhenDisabled:u,onClick:d,href:f,target:m,rel:h,type:g=`button`}=e,_;_=n===`button`?{type:g,disabled:r,form:e.form,formAction:e.formAction,formEncType:e.formEncType,formMethod:e.formMethod,formNoValidate:e.formNoValidate,formTarget:e.formTarget,name:e.name,value:e.value}:{role:`button`,href:n===`a`&&!r?f:void 0,target:n===`a`?m:void 0,type:n===`input`?g:void 0,disabled:n===`input`?r:void 0,"aria-disabled":!r||n===`input`?void 0:r,rel:n===`a`?h:void 0};let{pressProps:v,isPressed:y}=De({onPressStart:a,onPressEnd:o,onPressChange:c,onPress:i,onPressUp:s,onClick:d,isDisabled:r,preventFocusOnPress:l,ref:t}),{focusableProps:b}=S(e,t);u&&(b.tabIndex=r?-1:b.tabIndex);let x=p(b,v,E(e,{labelable:!0}));return{isPressed:y,buttonProps:p(_,x,{"aria-haspopup":e[`aria-haspopup`],"aria-expanded":e[`aria-expanded`],"aria-controls":e[`aria-controls`],"aria-pressed":e[`aria-pressed`],"aria-current":e[`aria-current`],"aria-disabled":e[`aria-disabled`]})}}function U(){return(U=t((()=>{k(),d(),fe(),Le()})))()}function ze(){Ue=!0,setTimeout(()=>{Ue=!1},500)}function Be(e){e.pointerType===`touch`&&ze()}function Ve(){let e=f(null);if(e!==void 0)return We===0&&typeof PointerEvent<`u`&&e.addEventListener(`pointerup`,Be),We++,()=>{We--,!(We>0)&&typeof PointerEvent<`u`&&e.removeEventListener(`pointerup`,Be)}}function He(e){let{onHoverStart:t,onHoverChange:n,onHoverEnd:r,isDisabled:i}=e,[a,o]=(0,W.useState)(!1),s=(0,W.useRef)({isHovered:!1,ignoreEmulatedMouseEvents:!1,pointerType:``,target:null}).current;(0,W.useEffect)(Ve,[]);let{addGlobalListener:c,removeAllGlobalListeners:l}=ee(),{hoverProps:u,triggerHoverEnd:d}=(0,W.useMemo)(()=>{let e=(e,r)=>{if(s.pointerType=r,i||r===`touch`||s.isHovered||!C(e.currentTarget,I(e)))return;s.isHovered=!0;let l=e.currentTarget;s.target=l,c(f(I(e)),`pointerover`,e=>{s.isHovered&&s.target&&!C(s.target,I(e))&&a(e,e.pointerType)},{capture:!0}),t&&t({type:`hoverstart`,target:l,pointerType:r}),n&&n(!0),o(!0)},a=(e,t)=>{let i=s.target;s.pointerType=``,s.target=null,t!==`touch`&&s.isHovered&&i&&(s.isHovered=!1,l(),r&&r({type:`hoverend`,target:i,pointerType:t}),n&&n(!1),o(!1))},u={};return typeof PointerEvent<`u`&&(u.onPointerEnter=t=>{Ue&&t.pointerType===`mouse`||e(t,t.pointerType)},u.onPointerLeave=e=>{!i&&C(e.currentTarget,I(e))&&a(e,e.pointerType)}),{hoverProps:u,triggerHoverEnd:a}},[t,n,r,i,s,c,l]);return(0,W.useEffect)(()=>{i&&d({currentTarget:s.target},s.pointerType)},[i]),{hoverProps:u,isHovered:a}}var W,Ue,We;function Ge(){return(Ge=t((()=>{y(),u(),ae(),W=n(),Ue=!1,We=0})))()}function Ke(...e){let t=e.filter(e=>typeof e==`string`&&e.length>0).join(` `);return t.length>0?t:void 0}var qe;function Je(){return(Je=t((()=>{qe=`aria`})))()}function Ye(e){let t={};for(let[n,r]of Object.entries(e))r!==void 0&&(t[n]=r);return t}function Xe(e,t){return e?t:{}}function Ze(){return(Ze=t((()=>{})))()}function Qe(e){return Ct[e]}function $e(e){return o(nt,e.variant===`link`?void 0:St[e.size],Qe(e.variant),e.variant===`icon`?wt[e.size]:void 0,e.isFullWidth&&e.variant!==`link`?ut:void 0)}var et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt;function Tt(){return(Tt=t((()=>{s(),c`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
`,et=`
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
`,tt=c`
  ${et}

  &[aria-disabled="true"] {
    text-decoration: none;
  }
`,nt=c`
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

  ${et}

  /* Pressed state (hook-driven) */
  &[data-pressed="true"] {
    transform: translateY(var(--btn-pressed-offset)) scale(0.98);
    transition: var(--btn-press-transition);
  }

  /* Subtle loading hint */
  &[aria-busy="true"] {
    opacity: var(--btn-loading-opacity);
  }
`,rt=c`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--control-gap);
`,it=c`
  opacity: 0;
`,at=c`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  line-height: 0;

  & > svg {
    width: 1em;
    height: 1em;
  }
`,ot=c`
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  pointer-events: none;
`,st=c`
  height: var(--control-height-sm);
  padding: 0 var(--control-padding-x-sm);
  font-size: var(--font-size-sm);
`,ct=c`
  height: var(--control-height-md);
  padding: 0 var(--control-padding-x-md);
  font-size: var(--font-size-md);
`,lt=c`
  height: var(--control-height-lg);
  padding: 0 var(--control-padding-x-lg);
  font-size: var(--font-size-lg);
`,ut=c`
  width: 100%;
`,dt=c`
  padding-inline: var(--btn-icon-padding-x-sm);
`,ft=c`
  padding-inline: var(--btn-icon-padding-x-md);
`,pt=c`
  padding-inline: var(--btn-icon-padding-x-lg);
`,mt=(e,t,n=`hover`)=>{let r=n===`hover`?`-hover`:``;return c`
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
  `},ht=mt(`primary`,`var(--btn-primary-bg)`),gt=mt(`secondary`,`var(--btn-secondary-bg)`),_t=mt(`tertiary`,`var(--btn-tertiary-bg-hover)`),vt=c`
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
`,yt=mt(`primary`,`var(--btn-primary-bg)`,`resting`),bt=c`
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
`,xt=c`
  display: inline;
  height: auto;
  padding: 0;
  border: 0;
  color: var(--link-fg);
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
    color: var(--link-fg-hover);
  }

  &[data-pressed="true"] {
    transform: none;
  }
`,St={small:st,medium:ct,large:lt},Ct={primary:ht,secondary:gt,tertiary:_t,icon:bt,danger:vt,selected:yt,link:xt},wt={small:dt,medium:ft,large:pt}})))()}function Et(e,t){let n=Dt[e],r=Ot[e],i=kt[t];return c`
    display: inline-block;
    width: ${n}px;
    height: ${n}px;
    border-radius: var(--radius-full);
    border: ${r}px solid ${i};
    border-right-color: transparent;
    animation: ${At} var(--duration-spin) var(--ease-linear) infinite;

    @media (prefers-reduced-motion: reduce) {
      animation: ${jt} var(--duration-slow) steps(2, jump-none) infinite;
    }

    @media (forced-colors: active) {
      border-color: CanvasText;
      border-right-color: transparent;
    }
  `}var Dt,Ot,kt,At,jt;function Mt(){return(Mt=t((()=>{s(),Dt={sm:16,md:20,lg:24},Ot={sm:2,md:2,lg:3},kt={accent:`var(--color-green-600)`,current:`currentColor`,inverse:`var(--color-clear-50)`},At=a`
  to {
    transform: rotate(360deg);
  }
`,jt=a`
  0%, 49.99% {
    opacity: 1;
  }
  50%, 100% {
    opacity: 0.45;
  }
`})))()}var Nt,G,Pt;function Ft(){return(Ft=t((()=>{s(),Nt=e(n()),d(),U(),xe(),j(),i(),Je(),Tt(),Mt(),G=L(),Pt=Nt.forwardRef(function(e,t){let{variant:n=`primary`,size:i=`medium`,icon:a,iconPosition:s=`start`,isLoading:c=!1,loadingLabel:l,isFullWidth:u=!1,disabled:d=!1,disabledReason:f,children:m,onPress:h,onPressStart:g,onPressEnd:_,onPressChange:v,onPressUp:y,"aria-describedby":b,"aria-labelledby":x,"aria-label":S,formAction:C,autoFocus:ee,onClick:w,onPointerDown:T,onPointerUp:te,onPointerCancel:E,onKeyDown:D,onKeyUp:O,onFocus:k,onBlur:ne,className:re,domProps:ie,name:A,"data-testid":j}=e,{t:M}=r(`shared-module`),ae=l??M(`button.loading`),N=d||c,P=!N&&!!f,oe=Nt.useId(),se=Nt.useId(),F=Nt.useId(),le=Ke(b,c?oe:void 0,P?se:void 0),ue=S,de=ue?void 0:x??F,I=ye(t),{buttonProps:fe,isPressed:pe}=Re({isDisabled:N,...Ye({...P?{}:{onPress:h,onClick:w,onPressStart:g,onPressEnd:_,onPressChange:v,onPressUp:y},"aria-label":ue,"aria-describedby":le,"aria-labelledby":de,autoFocus:ee})},I),L=o($e({size:i,variant:n,isFullWidth:u}),re),me=p(fe,ie??{},{onPointerDown:T,onPointerUp:te,onPointerCancel:E,onKeyDown:D,onKeyUp:O,onFocus:k,onBlur:ne},P?{"aria-disabled":!0,onClick:e=>e.preventDefault()}:{});return(0,G.jsxs)(`button`,{...me,ref:I,className:L,"data-pressed":pe?`true`:`false`,"data-disabled-reason":c?`loading`:N||P?`disabled`:void 0,"data-testid":j,"aria-busy":c?`true`:void 0,formAction:C,disabled:N,type:e.type??`button`,name:A,children:[(0,G.jsxs)(`span`,{className:o(rt,c?it:void 0),children:[a&&s===`start`?(0,G.jsx)(`span`,{className:at,children:a}):null,(0,G.jsx)(`span`,{id:de===F?F:void 0,children:m}),a&&s===`end`?(0,G.jsx)(`span`,{className:at,children:a}):null]}),c?(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(`span`,{className:ot,"aria-hidden":`true`,children:(0,G.jsx)(`span`,{className:Et(`sm`,`current`)})}),(0,G.jsx)(ce,{id:oe,children:ae})]}):null,P?(0,G.jsx)(ce,{id:se,children:f}):null]})})})))()}function It(e){return`@media (min-width: ${Rt[e]}px)`}function Lt(e){return`@media (max-width: ${Rt[e]-.02}px)`}var Rt;function zt(){return(zt=t((()=>{Rt={xs:480,sm:576,md:768,lg:992,xl:1200}})))()}function Bt({direction:e,className:t}){return(0,Vt.jsx)(`svg`,{"aria-hidden":`true`,className:o(Ht,t),fill:`none`,viewBox:`0 0 12 12`,xmlns:`http://www.w3.org/2000/svg`,children:(0,Vt.jsx)(`path`,{d:e===`left`?`M7.5 2.25L3.75 6l3.75 3.75`:`M4.5 2.25L8.25 6 4.5 9.75`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`})})}var Vt,Ht;function Ut(){return(Ut=t((()=>{s(),Vt=L(),Ht=c`
  width: 1em;
  height: 1em;
`})))()}function Wt(){return(Wt=t((()=>{})))()}async function Gt(e){if(navigator.clipboard?.writeText)try{await navigator.clipboard.writeText(e);return}catch{}let t=document.createElement(`textarea`);t.value=e,t.style.position=Kt,t.style.opacity=`0`,document.body.append(t),t.select();let n=document.execCommand(qt);if(t.remove(),!n)throw Error(Jt)}var K,q,Kt,qt,Jt,Yt,J,Xt,Zt,Qt,$t,en,tn,nn,rn;function an(){return(an=t((()=>{s(),he(),K=e(n()),d(),U(),Ge(),j(),i(),Wt(),q=L(),Kt=`fixed`,qt=`copy`,Jt=`Copy command was unsuccessful`,Yt=2e3,J={IDLE:`idle`,COPIED:`copied`,ERROR:`error`},Xt=a`
  from {
    transform: scale(0.6);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
`,Zt=c`
  position: relative;
  display: inline-flex;
`,Qt=c`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-1) var(--space-2);
  border: 1px solid var(--color-clear-400);
  border-radius: var(--control-radius);
  background: var(--color-clear-50);
  color: var(--color-gray-500);
  cursor: pointer;
  font-size: var(--font-size-1);
  line-height: 1;
  transition:
    color 0.15s,
    border-color 0.15s;

  &[data-pressed="true"] {
    background: var(--color-clear-200);
  }
  &:hover {
    color: var(--color-gray-700);
    border-color: var(--color-gray-300);
  }
  &:focus-visible {
    outline: var(--focus-ring-width) solid var(--focus-ring-color);
    outline-offset: var(--focus-ring-offset);
  }
  &[aria-disabled="true"] {
    cursor: not-allowed;
    opacity: 0.5;
  }
  &[aria-disabled="true"]:hover {
    color: var(--color-gray-500);
    border-color: var(--color-clear-400);
  }
`,$t=c`
  padding: 0;
  border: 0;
  background: none;
  font-size: var(--font-size-0);
  line-height: 1.4;
  text-decoration: underline;
  text-underline-offset: 2px;

  &[data-pressed="true"] {
    background: none;
  }
`,en=c`
  display: inline-flex;
  animation: ${Xt} 0.18s ease;

  &[data-status="copied"] {
    color: var(--color-green-600);
  }
  &[data-status="error"] {
    color: var(--color-red-500);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,tn=c`
  position: absolute;
  bottom: calc(100% + 6px);
  left: 50%;
  transform: translateX(-50%);
  white-space: nowrap;
  padding: 2px 8px;
  border-radius: 4px;
  background: var(--color-gray-700);
  color: var(--color-gray-100);
  font-size: var(--font-size-1);
  line-height: 1.4;
  pointer-events: none;

  /* display: none, not visibility: hidden -- an absolutely positioned nowrap label still
     contributes scrollable overflow when merely invisible, pushing a page with a bare copy button
     past its right edge and into horizontal panning on a 390px viewport. */
  display: none;

  &[data-show="true"] {
    display: block;
  }
`,nn=c`
  width: 11px;
  height: 11px;
  color: currentColor;
`,rn=({value:e,label:t,children:n,disabled:i=!1,disabledReason:a,appearance:s=`button`,className:c,"data-testid":l})=>{let{t:u}=r(`shared-module`),d=K.useRef(null),[f,m]=K.useState(J.IDLE),[h,g]=K.useState(!1),_=K.useRef(null);K.useEffect(()=>()=>{_.current&&clearTimeout(_.current)},[]);let{buttonProps:v,isPressed:y}=Re({"aria-label":t,onPress:async()=>{if(i)return;let t=J.COPIED;try{await Gt(e)}catch{t=J.ERROR}m(t),_.current&&clearTimeout(_.current),_.current=setTimeout(()=>m(J.IDLE),Yt)}},d),{hoverProps:b,isHovered:x}=He({}),S=i?a??t:f===J.COPIED?u(`copy-button.copied`):f===J.ERROR?u(`copy-button.failed`):``;return(0,q.jsxs)(`span`,{className:Zt,children:[(0,q.jsx)(`button`,{...p(v,b),ref:d,className:o(Qt,s===`link`&&$t,c),type:`button`,"aria-disabled":i||void 0,"data-pressed":y,"data-testid":l,onFocus:()=>g(!0),onBlur:()=>g(!1),children:n??(0,q.jsxs)(`span`,{"aria-hidden":`true`,className:en,"data-status":f,children:[f===J.IDLE&&(0,q.jsx)(`data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'%20standalone='no'?%3e%3c!--%20Modified%20from%20Atlas%20Icons%20page%20icon%20(MIT%20License)%20-%20https://github.com/Vectopus/Atlas-icons-font%20--%3e%3csvg%20viewBox='0%200%2024%2024'%20stroke-width='1.5'%20width='24'%20height='24'%20color='%23000000'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%3e%3cdefs%3e%3cstyle%3epolygon,%20polyline%20{fill:none;stroke:currentColor;stroke-miterlimit:10;}%3c/style%3e%3c/defs%3e%3cpolygon%20points='16.77%208.18%2016.77%2022.5%203.41%2022.5%203.41%205.32%2016.77%205.32%2016.77%208.18'%20/%3e%3cpolyline%20points='16.77%2018.68%2020.59%2018.68%2020.59%204.36%2020.59%201.5%207.23%201.5%207.23%205.32'%20/%3e%3c/svg%3e`,{viewBox:`0 0 24 24`,className:nn}),f===J.COPIED&&(0,q.jsx)(me,{size:11}),f===J.ERROR&&(0,q.jsx)(_e,{size:11})]},f)}),(0,q.jsx)(`span`,{className:tn,"data-show":x||h||f!==J.IDLE,"aria-hidden":`true`,children:S||t}),(0,q.jsx)(ce,{children:(0,q.jsx)(`span`,{"aria-live":`polite`,children:S})})]})}})))()}var Y,on,sn,cn,ln,un,dn,fn,pn;function mn(){return(mn=t((()=>{s(),n(),Y=L(),on=`30rem`,sn=c`
  display: grid;
  /* minmax(0, …) on both: without it the longest unwrapped label sets the label column and a long
     unbroken value (a masked address, an id) overflows the value column. */
  grid-template-columns: minmax(0, max-content) minmax(0, 1fr);
  gap: var(--space-2) var(--space-4);
  /* The label is smaller than its value; top-aligned, it would sit above the value's line. */
  align-items: baseline;
  margin: 0;

  @media (max-width: ${on}) {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-3);
  }
`,cn=c`
  display: grid;
  gap: var(--space-3);
  margin: 0;
`,ln=c`
  display: contents;

  @media (max-width: ${on}) {
    display: grid;
    gap: var(--space-1);
  }
`,un=c`
  color: var(--color-gray-500);
  font-size: var(--font-size-1);
  font-weight: 500;
`,dn=c`
  margin: 0;
  min-width: 0;
  color: var(--color-gray-700);
  font-size: var(--font-size-2);
  overflow-wrap: anywhere;
`,fn=c`
  display: block;
  color: var(--color-gray-500);
  font-size: var(--font-size-1);
`,pn=({items:e,layout:t=`inline`,className:n,"data-testid":r})=>(0,Y.jsx)(`dl`,{className:o(t===`inline`?sn:cn,n),"data-testid":r,children:e.map((e,n)=>(0,Y.jsxs)(`div`,{className:t===`inline`?ln:void 0,children:[(0,Y.jsx)(`dt`,{className:un,children:e.label}),(0,Y.jsxs)(`dd`,{className:dn,children:[e.value,e.secondary?(0,Y.jsx)(`span`,{className:fn,children:e.secondary}):null]})]},n))})})))()}var hn,X,gn,_n,vn,yn,bn,xn,Sn,Cn,wn,Tn,En,Dn;function On(){return(On=t((()=>{s(),hn=e(n()),U(),Ut(),X=L(),gn=`right`,_n=c`
  border: 1px solid var(--color-clear-300);
  border-radius: var(--surface-radius);
  overflow: hidden;
  background: var(--color-clear-50);
`,vn=c`
  border: none;
  border-radius: 0;
  overflow: visible;
  background: none;
`,yn=c`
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
`,bn=c`
  padding: var(--space-2) 0;
`,xn=c`
  display: flex;
  align-items: center;
  gap: var(--space-3);
  flex: 1 1 auto;
  min-width: 0;
`,Sn=c`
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
`,Cn=c`
  flex: 1 1 auto;
  min-width: 0;
  font-weight: 600;
`,wn=c`
  /* Shrinkable, so a summary too long for the row drops under the title instead of crushing it
     to nothing and painting over it. */
  flex: 0 1 auto;
  min-width: 0;
  color: var(--color-gray-500);
  font-size: var(--font-size-1);
  font-weight: 400;
`,Tn=c`
  padding: 0 var(--space-4) var(--space-4);
`,En=c`
  padding: 0 0 var(--space-3);
`,Dn=({title:e,summary:t,defaultExpanded:n=!1,expanded:r,onExpandedChange:i,children:a,variant:s=`card`,"aria-label":c,className:l,"data-testid":u})=>{let d=s===`plain`,[f,p]=hn.useState(n),m=r!==void 0,h=m?r:f,g=hn.useRef(null),_=hn.useId(),v=hn.useId(),y=()=>{let e=!h;m||p(e),i?.(e)},{buttonProps:b}=Re(c===void 0?{onPress:y}:{onPress:y,"aria-label":c},g);return(0,X.jsxs)(`div`,{className:o(_n,d&&vn,l),children:[(0,X.jsxs)(`button`,{...b,ref:g,id:v,type:`button`,className:o(yn,d&&bn),"aria-expanded":h,"aria-controls":_,"data-testid":u,children:[(0,X.jsxs)(`span`,{className:xn,children:[(0,X.jsx)(`span`,{className:Sn,"data-expanded":h,children:(0,X.jsx)(Bt,{direction:gn})}),(0,X.jsx)(`span`,{className:Cn,children:e})]}),t===void 0?null:(0,X.jsx)(`span`,{className:wn,children:t})]}),(0,X.jsx)(`section`,{id:_,"aria-labelledby":v,hidden:!h,className:o(Tn,d&&En),children:h?a:null})]})}})))()}function Z(e){return typeof e==`object`&&!!e}function kn(e){return e instanceof Error&&e.name===`AppApiError`}function An(e){return e instanceof Error&&e.name===Kn&&Array.isArray(e.issues)}function jn(e){return e===null?`unknown`:e===401||e===403?`auth`:e===404?`not_found`:e===422?`validation`:e===429?`rate_limit`:e>=500?`server`:e>=400?`client`:`unknown`}function Mn(e){return e===`rate_limit`||e===`unknown`?`warning`:`error`}function Nn(e){return!Z(e)||e instanceof Error?!1:typeof e.type==`string`||typeof e.message_key==`string`||typeof e.message==`string`||Array.isArray(e.errors)}function Pn(e){return Z(e)&&!(e instanceof Error)&&typeof e.message==`string`&&(e.stack===void 0||typeof e.stack==`string`)&&e.type===void 0&&e.message_key===void 0&&e.errors===void 0}function Fn(e,t){return{category:`client`,severity:`error`,title:e.message||t(`error-unexpected-error`),message:null,requestId:null,status:null,messageKey:null,type:null,code:null,retryable:!0,retryAfterSeconds:null,issues:[],blockId:null,technicalDetails:e.stack===void 0?null:{stack:e.stack,detail:e.message},raw:e}}function In(e){if(typeof e==`string`)return e;if(Array.isArray(e))return e.filter(e=>typeof e==`string`||typeof e==`number`).join(`.`)}function Ln(e){return Array.isArray(e)?e.flatMap(e=>!Z(e)||typeof e.message!=`string`?[]:[{message:e.message,path:In(e.path),code:typeof e.code==`string`?e.code:void 0}]):[]}function Rn(e,t){if(e.code===`invalid_type`&&`expected`in e&&`received`in e)return t(`error-zod-issue.invalid_type`,{expected:String(e.expected),received:String(e.received)});if(e.code===`invalid_format`){if(`format`in e&&e.format)return t(`error-zod-issue.invalid_format`,{format:String(e.format)});if(`pattern`in e&&e.pattern)return t(`error-zod-issue.invalid_format_pattern`,{pattern:String(e.pattern)})}return e.code===`too_big`&&`maximum`in e&&`inclusive`in e?t(`error-zod-issue.too_big`,{comparator:e.inclusive?`<=`:`<`,maximum:String(e.maximum)}):e.code===`too_small`&&`minimum`in e&&`inclusive`in e?t(`error-zod-issue.too_small`,{comparator:e.inclusive?`>=`:`>`,minimum:String(e.minimum)}):e.code===`unrecognized_keys`&&`keys`in e&&Array.isArray(e.keys)?t(`error-zod-issue.unrecognized_keys`,{keys:e.keys.join(`, `)}):e.message}function zn(e){if(!Z(e))return null;let t=e.validation_error_with_cms_anchor_block_id;return Z(t)&&typeof t.block_id==`string`?t.block_id:null}function Bn(e){return Z(e)&&Xn.some(t=>t in e)}function Vn(e){return Z(e)&&typeof e.title==`string`&&typeof e.message==`string`&&(e.source===void 0||typeof e.source==`string`)}function Hn(e){return Z(e)&&e.name===Jn&&Array.isArray(e.errors)}function Un(e,t){let n=typeof e.message_key==`string`||typeof e.message_key==`object`?e.message_key:null,r=typeof e.type==`string`?e.type:null,i=typeof e.message==`string`?e.message:null,a=zn(n),o=n===`rate_limited`?`rate_limit`:n===`validation_error`||n===`course_slug_already_taken`||n===`response_validation_error`||Z(n)&&`validation_error_with_cms_anchor_block_id`in n||Bn(n)?`validation`:n===`unauthorized`||n===`chapter_not_open_yet`||n===`chapter_not_unlocked_yet`||n===`chapter_completed_and_locked`||n===`chapter_points_requirement_not_met`||n===`authentication_required_for_exam_exercise`||n===`forbidden`?`auth`:n===`not_found`?`not_found`:`client`;return{category:o,severity:Mn(o),title:i??r??t(`error-request-failed`),message:i,requestId:null,status:null,messageKey:n,type:r,code:null,retryable:o===`rate_limit`,retryAfterSeconds:null,issues:Ln(e.errors),blockId:a,technicalDetails:null,raw:e}}function Wn(e,t){let n=e.status??null,r=e.kind===`abort`?`abort`:e.kind===`network`?`network`:e.kind===`parse`?`client`:jn(n),i=zn(e.messageKey);return{category:r,severity:Mn(r),title:e.message||t(`error-request-failed`),message:e.userMessage??e.detail??null,requestId:e.requestId??null,status:n,messageKey:e.messageKey??null,type:e.type??null,code:e.code??null,retryable:n===null||n>=500||n===429,retryAfterSeconds:e.retryAfterSeconds??null,issues:e.issues??[],blockId:i,technicalDetails:{detail:e.detail??null,method:e.method??null,url:e.url??null,raw:{type:e.type??null,messageKey:e.messageKey??null,code:e.code??null,message:e.userMessage??null,status:n,issues:e.issues??[],extra:e.extra??null,body:e.body,rawText:e.rawText??null}},raw:e}}function Gn(e,t){if(kn(e))return Wn(e,t);if(Vn(e)){let t=Z(e.data)?e.data:null,n=typeof e.status==`number`?e.status:null,r=jn(n);return{category:r,severity:Mn(r),title:String(e.title),message:String(e.message),requestId:null,status:n,messageKey:null,type:null,code:null,retryable:n===null||n>=500||n===429,retryAfterSeconds:null,issues:[],blockId:t&&typeof t.block_id==`string`?t.block_id:null,technicalDetails:{detail:typeof e.source==`string`?e.source:null},raw:e}}if(Pn(e))return Fn(e,t);if(Nn(e))return Un(e,t);if(Z(e)&&e.error===`too_many_requests`)return Un({type:`rate_limit`,message_key:`rate_limited`,message:t(`error-too-many-requests`),errors:[]},t);if(Z(e)&&typeof e.error==`string`)return Un({type:`oauth_error`,message_key:`oauth_error`,message:typeof e.error_description==`string`?e.error_description:e.error,errors:[]},t);if(Hn(e)){let n=e.errors?.[0],r=n?Gn(n,t):null;return{category:r?.category??`client`,severity:r?.severity??`error`,title:(typeof e.message==`string`?e.message:null)||t(`error-multiple-errors-occurred`),message:r?.message??null,requestId:r?.requestId??null,status:r?.status??null,messageKey:r?.messageKey??null,type:r?.type??null,code:r?.code??null,retryable:!0,retryAfterSeconds:r?.retryAfterSeconds??null,issues:r?.issues??[],blockId:r?.blockId??null,technicalDetails:{detail:`AggregateError(${String(e.errors?.length??0)})`},raw:e}}if(An(e)){let n=e.issues.map(e=>({message:Rn(e,t),path:In(e.path),code:typeof e.code==`string`?e.code:void 0}));return{category:`validation`,severity:`error`,title:t(`error-message-key.response_validation_error.title`),message:null,requestId:null,status:422,messageKey:`response_validation_error`,type:`response_validation_error`,code:null,retryable:!1,retryAfterSeconds:null,issues:n,blockId:null,technicalDetails:{raw:e.issues},raw:e}}return e instanceof Error&&e.name===qn?{category:`abort`,severity:`info`,title:t(`error-request-cancelled`),message:e.message||null,requestId:null,status:null,messageKey:null,type:null,code:null,retryable:!0,retryAfterSeconds:null,issues:[],blockId:null,technicalDetails:null,raw:e}:e instanceof Error?{category:e.message.toLowerCase().includes(Yn)?`timeout`:`client`,severity:`error`,title:e.message||t(`error-unexpected-error`),message:null,requestId:null,status:null,messageKey:null,type:null,code:null,retryable:!0,retryAfterSeconds:null,issues:[],blockId:null,technicalDetails:{stack:e.stack??null,detail:e.message},raw:e}:{category:`unknown`,severity:`warning`,title:t(`error-unexpected-error`),message:typeof e==`string`?e:(()=>{try{return JSON.stringify(e)}catch{return String(e)}})(),requestId:null,status:null,messageKey:null,type:null,code:null,retryable:!0,retryAfterSeconds:null,issues:[],blockId:null,technicalDetails:null,raw:e}}var Kn,qn,Jn,Yn,Xn;function Zn(){return(Zn=t((()=>{Kn=`ZodError`,qn=`AbortError`,Jn=`AggregateError`,Yn=`timeout`,Xn=[`chapters_open_by_points_with_teacher_reviewed_exercises`,`chapter_done_requires_points_with_teacher_reviewed_exercises`,`teacher_reviewed_exercises_in_points_course`,`modules_without_chapter_unlock_points_percentage`]})))()}function Qn(e){return typeof e==`object`&&!!e}function $n(e){if(typeof e==`string`)return e?{key:e}:null;if(!Qn(e))return null;if(`database_constraint`in e){let t=e.database_constraint;return Qn(t)&&typeof t.constraint==`string`?{key:t.constraint,databaseConstraint:t.constraint}:null}let[t,n]=Object.entries(e)[0]??[];return t?{key:t,translationVariables:Qn(n)?n:void 0}:null}function er(e,t){let n={};return Array.isArray(e.exercises)&&(n.exercises=e.exercises.filter(Qn).map(e=>t(`error-metadata.exercise-in-chapter`,{name:e.exercise_name,chapterNumber:e.chapter_number,chapterName:e.chapter_name})).join(`, `)),Array.isArray(e.module_names)&&(n.modules=e.module_names.map(e=>typeof e==`string`?t(`error-metadata.named-module`,{name:e}):t(`error-metadata.default-module`)).join(`, `)),n}function tr(e,t,n,r){return e(`${t.databaseConstraint?`database-constraint-error`:`error-message-key`}.${t.databaseConstraint?t.databaseConstraint:t.key}.${n}`,{defaultValue:r,replace:t.translationVariables&&{...t.translationVariables,...er(t.translationVariables,e)}})}function nr(e,t){let n=e.issues.find(e=>typeof e.code==`string`)?.code;if(!n)return null;let r=t(`error-issue-code.${n}.message`,{defaultValue:``});return r.trim()===``?null:r}function rr(e,t){let n=$n(e.messageKey),r=n?tr(t,n,`title`,e.title):e.title,i=nr(e,t);if(i)return{title:r,message:i};if(n){let e=tr(t,n,`message`,``);if(e.trim())return{title:r,message:e}}return{title:r,message:e.message}}function ir(e){return e!==null&&e>=400&&e<500&&e!==408&&e!==429}function ar(e){return c`
    max-height: ${e};
  `}function or(e){if(typeof e==`string`)return e;try{return JSON.stringify(e,void 0,2)??String(e)}catch{return String(e)}}function sr(e){return e.path?`${e.path}: ${e.message}`:e.message}function cr(e){if(typeof e==`object`&&e){let t=Object.entries(e)[0];if(t&&t.length===2){let e=t[0],n=t[1];if(typeof n==`object`&&n)return`${e} (${Object.entries(n).map(([e,t])=>`${e}: ${t}`).join(`, `)})`}return t?t[0]:``}return e}function lr(e){let t=[e.title];e.message&&t.push(e.message);for(let n of e.view.issues)t.push(`- ${sr(n)}`);e.view.requestId&&t.push(`${e.requestIdLabel}: ${e.view.requestId}`);for(let n of e.details)t.push(`${n.label}: ${n.value}`);typeof window<`u`&&t.push(`${e.pageLabel}: ${window.location.href}`),t.push(`${e.timeLabel}: ${new Date().toISOString()}`);for(let n of e.blocks)t.push(``,`${n.label}:`,n.text.replaceAll(`
`,`\n${vr}`));return t.join(`
`)}var Q,$,ur,dr,fr,pr,mr,hr,gr,_r,vr,yr,br,xr,Sr,Cr,wr,Tr,Er,Dr,Or,kr,Ar,jr,Mr,Nr,Pr,Fr,Ir,Lr,Rr,zr,Br,Vr,Hr,Ur,Wr,Gr,Kr,qr,Jr,Yr,Xr,Zr,Qr,$r;function ei(){return(ei=t((()=>{s(),he(),Q=e(n()),i(),Zn(),zt(),Ft(),an(),mn(),On(),$=L(),ur=(0,Q.createContext)(null),dr=`comfortable`,fr=`compact`,pr={assertive:`alert`,polite:`status`,off:void 0},mr={error:_e,warning:ge,info:ve},hr={comfortable:20,compact:16},gr={comfortable:`button`,compact:`link`},_r=`calc(${hr.compact}px + var(--space-3))`,vr=`  `,yr=a`
  from {
    opacity: 0;
    transform: translateY(-2px);
  }
`,br=c`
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
  animation: ${yr} var(--duration-base) var(--ease-entrance);

  /* Tints and the accent edge are flattened in high contrast mode, leaving the notice unbounded. */
  @media (forced-colors: active) {
    border-color: CanvasText;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,xr={comfortable:c`
    padding: var(--space-5);
  `,compact:c`
    gap: var(--space-2);
    padding: var(--space-3-5) var(--space-4);
    border-left-width: 3px;
    font-size: var(--font-size-1);
  `},Sr={error:c`
    border-color: var(--color-crimson-100);
    border-left-color: var(--color-crimson-700);
  `,warning:c`
    border-color: var(--color-red-100);
    border-left-color: var(--color-red-700);
  `,info:c`
    border-color: var(--color-blue-100);
    border-left-color: var(--color-blue-600);
  `},Cr={error:c`
    background: var(--color-crimson-50);
    border-left-color: var(--color-crimson-700);
  `,warning:c`
    background: var(--color-red-50);
    border-left-color: var(--color-red-700);
  `,info:c`
    background: var(--color-blue-50);
    border-left-color: var(--color-blue-600);
  `},wr={error:c`
    color: var(--color-crimson-700);
  `,warning:c`
    color: var(--color-red-700);
  `,info:c`
    color: var(--color-blue-600);
  `},Tr=c`
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
`,Er=c`
  display: inline-flex;
  flex: none;
  padding-top: 2px;
`,Dr=c`
  margin: 0;
  font-size: var(--font-size-3);
  font-weight: 600;
  line-height: 1.3;
  overflow-wrap: anywhere;
`,Or=c`
  align-items: center;
`,kr=c`
  padding-top: 0;
`,Ar=c`
  font-size: var(--font-size-2);
  color: var(--color-gray-800);
`,jr=c`
  display: flex;
  align-items: center;
  gap: var(--space-2) var(--space-4);

  ${Lt(`xs`)} {
    flex-direction: column;
    align-items: flex-start;
  }
`,Mr=c`
  display: grid;
  flex: 1 1 auto;
  min-width: 0;
  gap: var(--space-1);
`,Nr=c`
  display: grid;
  margin-left: ${_r};

  &:empty {
    display: none;
  }
`,Pr=c`
  gap: var(--space-1);
`,Fr=c`
  gap: var(--space-2);
`,Ir=c`
  flex: none;

  ${Lt(`xs`)} {
    padding-left: ${_r};
  }
`,Lr=c`
  margin: 0;
  color: var(--color-gray-600);
  overflow-wrap: anywhere;
`,Rr=c`
  margin: 0;
  padding-left: var(--space-4);
  display: grid;
  gap: var(--space-2);
  color: var(--color-gray-600);
`,zr=c`
  margin-right: var(--space-2);
  font-family: var(--font-mono);
  font-size: var(--font-size-1);
  color: var(--color-gray-700);
`,Br=c`
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-2) var(--space-3);
  border: 1px solid var(--color-clear-400);
  border-radius: var(--radius-2);
  background: var(--color-clear-50);
`,Vr=c`
  display: flex;
  flex: 1 1 auto;
  min-width: 0;
  align-items: baseline;
  gap: var(--space-3);
  margin: 0;
`,Hr=c`
  flex: none;
  color: var(--color-gray-500);
  font-size: var(--font-size-1);
  font-weight: 600;
`,Ur=c`
  min-width: 0;
  margin: 0;
  font-family: var(--font-mono);
  font-size: var(--font-size-1);
  color: var(--color-gray-700);
  overflow-wrap: anywhere;
  /* One click grabs the whole id: it is always copied or read out whole. */
  user-select: all;
`,Wr=c`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
`,Gr=c`
  display: grid;
  justify-items: start;
  gap: var(--space-3);
`,Kr=c`
  display: contents;
`,qr={comfortable:Gr,compact:Wr},Jr={comfortable:Wr,compact:Kr},Yr=c`
  color: var(--color-blue-700);

  &:focus-visible {
    outline: var(--focus-ring-width) solid var(--focus-ring-color);
    outline-offset: var(--focus-ring-offset);
  }
`,Xr=c`
  display: grid;
  gap: var(--space-4);
  overflow: auto;
`,Zr=c`
  display: block;
  margin-bottom: var(--space-2);
  color: var(--color-gray-500);
  font-size: var(--font-size-1);
  font-weight: 500;
`,Qr=c`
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
`,$r=({error:e,context:t,severity:n,announce:i=`assertive`,headingLevel:a=2,density:s=`comfortable`,maxHeight:c,detailsMaxHeight:l,className:u,retry:d,"data-testid":f})=>{let{t:p}=r(`errors`),m=(0,Q.useMemo)(()=>Gn(e,p),[e,p]),h=(0,Q.useMemo)(()=>rr(m,p),[m,p]),g=(0,Q.useMemo)(()=>{let e=m.technicalDetails,t=[];return m.status!==null&&t.push({label:p(`errorNotice.status`),value:String(m.status)}),m.retryAfterSeconds!==null&&t.push({label:p(`errorNotice.retryAfter`),value:p(`errorNotice.seconds`,{seconds:m.retryAfterSeconds})}),m.type&&t.push({label:p(`errorNotice.type`),value:m.type}),m.message&&m.message!==h.message&&t.push({label:p(`errorNotice.message`),value:m.message}),m.messageKey&&t.push({label:p(`errorNotice.messageKey`),value:cr(m.messageKey)}),m.code&&m.code!==m.type&&t.push({label:p(`errorNotice.code`),value:m.code}),e?.method&&t.push({label:p(`errorNotice.method`),value:e.method}),e?.url&&t.push({label:p(`errorNotice.url`),value:e.url}),t},[m,p,h]),_=(0,Q.useMemo)(()=>{let e=m.technicalDetails,t=[];return e?.detail&&t.push({label:p(`errorNotice.detail`),text:e.detail}),e?.stack&&t.push({label:p(`errorNotice.stackTrace`),text:e.stack}),e?.raw!==void 0&&t.push({label:p(`errorNotice.rawResponse`),text:or(e.raw)}),t},[m,p]),v=(0,Q.useMemo)(()=>lr({title:h.title,message:h.message,view:m,requestIdLabel:p(`errorNotice.requestId`),details:g,blocks:_,pageLabel:p(`errorNotice.page`),timeLabel:p(`errorNotice.time`)}),[h,m,g,_,p]),y=(0,Q.useContext)(ur),b=a===1?h.title:null;(0,Q.useLayoutEffect)(()=>{if(y!==null&&b!==null)return y(b),()=>y(null)},[y,b]);let x=d!==void 0&&!ir(m.status),S=n??m.severity,C=mr[S],ee=`h${a}`,w=h.message===h.title?null:h.message,T=s===fr,te=T&&!x&&!m.blockId,E=(0,$.jsxs)(`div`,{className:o(Tr,T&&Or),children:[(0,$.jsx)(`span`,{className:o(Er,wr[S],T&&kr),"aria-hidden":`true`,children:(0,$.jsx)(C,{size:hr[s]})}),(0,$.jsx)(ee,{className:o(Dr,T&&Ar),children:h.title})]}),D=(0,$.jsxs)($.Fragment,{children:[t?(0,$.jsx)(`div`,{className:Lr,children:t}):null,w?(0,$.jsx)(`p`,{className:Lr,children:w}):null]}),O=(0,$.jsxs)(`div`,{className:o(qr[s],te&&Ir),children:[x&&(0,$.jsx)(Pt,{type:`button`,variant:`secondary`,size:`small`,onPress:d,children:p(`errorNotice.retry`)}),(0,$.jsxs)(`div`,{className:Jr[s],children:[(0,$.jsx)(rn,{value:v,label:p(`errorNotice.copyReport`),appearance:gr[s],children:p(`errorNotice.copyReport`)}),m.blockId?(0,$.jsx)(`a`,{className:Yr,href:`#${m.blockId}`,children:p(`go-to-error`)}):null]})]}),k=(0,$.jsxs)($.Fragment,{children:[m.issues.length>0?(0,$.jsx)(`ul`,{className:Rr,children:m.issues.map((e,t)=>(0,$.jsxs)(`li`,{children:[e.path?(0,$.jsx)(`code`,{className:zr,children:e.path}):null,e.message]},`${e.path??e.code??``}-${t}`))}):null,m.requestId?(0,$.jsx)(`div`,{className:Br,children:(0,$.jsxs)(`dl`,{className:Vr,children:[(0,$.jsx)(`dt`,{className:Hr,children:p(`errorNotice.requestId`)}),(0,$.jsx)(`dd`,{className:Ur,"data-mask-over-this-in-system-tests":`true`,children:m.requestId})]})}):null,!te&&O,g.length>0||_.length>0?(0,$.jsx)(Dn,{title:p(`errorNotice.technicalDetails`),children:(0,$.jsxs)(`div`,{className:o(Xr,l===void 0?void 0:ar(l)),children:[g.length>0?(0,$.jsx)(pn,{items:g}):null,_.map(e=>(0,$.jsxs)(`div`,{children:[(0,$.jsx)(`span`,{className:Zr,children:e.label}),(0,$.jsx)(`pre`,{className:Qr,children:e.text})]},e.label))]})}):null]});return(0,$.jsx)(`div`,{className:o(br,xr[s],Cr[S],T&&Sr[S],c===void 0?void 0:ar(c),u),role:pr[i],"data-testid":f,children:T?(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(`div`,{className:jr,children:[(0,$.jsxs)(`div`,{className:Mr,children:[E,(0,$.jsx)(`div`,{className:o(Nr,Pr),children:D})]}),te&&O]}),(0,$.jsx)(`div`,{className:o(Nr,Fr),children:k})]}):(0,$.jsxs)($.Fragment,{children:[E,D,k]})})}})))()}export{qe as A,xe as B,at as C,Xe as D,ot as E,Re as F,U as I,De as L,Ke as M,He as N,Ze as O,Ge as P,Le as R,tt as S,$e as T,Ft as _,Dn as a,rt as b,mn as c,Bt as d,Ut as f,Pt as g,zt as h,ei as i,Je as j,Ye as k,rn as l,Lt as m,fr as n,On as o,It as p,$r as r,pn as s,dr as t,an as u,Mt as v,Tt as w,it as x,Et as y,ye as z};