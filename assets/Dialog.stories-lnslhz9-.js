import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{n as r,r as i,t as a}from"./emotion-css.esm-D2eg9Mn3.js";import{D as o,E as s,J as c,q as l}from"./VisuallyHidden-jvTB4avF.js";import{t as u}from"./react-dom-B2lTHb2f.js";import{t as d}from"./jsx-runtime-MKhVqBIO.js";import{$ as f,Q as p,_t as m,at as h,bt as g,ct as _,dt as ee,ft as v,gt as y,ht as b,lt as x,mt as S,ot as C,pt as w,st as T,ut as E,vt as D,xt as O,yt as k}from"./iframe-C6DUpRhU.js";import{t as A,u as j}from"./styles-ScMoUagR.js";import{n as M}from"./nullability-BeJ_a4aq.js";function N(e){let{children:t}=e,n=(0,z.useContext)(V),[r,i]=(0,z.useState)(0),a=(0,z.useMemo)(()=>({parent:n,modalCount:r,addModal(){i(e=>e+1),n&&n.addModal()},removeModal(){i(e=>e-1),n&&n.removeModal()}}),[n,r]);return z.createElement(V.Provider,{value:a},t)}function P(){let e=(0,z.useContext)(V);return{modalProviderProps:{"aria-hidden":e&&e.modalCount>0?!0:void 0}}}function F(e){let{modalProviderProps:t}=P();return z.createElement(`div`,{"data-overlay-container":!0,...e,...t})}function I(e){return z.createElement(N,null,z.createElement(F,e))}function L(e){let t=l(),{portalContainer:n=t?null:document.body,...r}=e,{getContainer:i}=b();if(!e.portalContainer&&i&&(n=i()),z.useEffect(()=>{if(n?.closest(`[data-overlay-container]`))throw Error(`An OverlayContainer must not be inside another container. Please change the portalContainer prop.`)},[n]),!n)return null;let a=z.createElement(I,r);return B.createPortal(a,n)}function R(e){let t=(0,z.useContext)(V);if(!t)throw Error(`Modal is not contained within a provider`);return(0,z.useEffect)(()=>{if(!e?.isDisabled&&t&&t.parent)return t.parent.addModal(),()=>{t&&t.parent&&t.parent.removeModal()}},[t,t.parent,e?.isDisabled]),{modalProps:{"data-ismodal":!e?.isDisabled}}}var z,B,V;function H(){return(H=t((()=>{c(),y(),z=e(n(),1),B=e(u(),1),V=z.createContext(null)})))()}function te(e,t,n){let{overlayProps:r,underlayProps:i}=T({...e,isOpen:t.isOpen,onClose:t.close},n);h({isDisabled:!t.isOpen,UNSTABLE_overrideFocus:e.UNSTABLE_overrideFocus}),w();let{isEntering:a}=e;return(0,U.useEffect)(()=>{if(t.isOpen&&n.current)return a?m(n.current):D([n.current],{shouldUseInert:!0})},[t.isOpen,a,n]),{modalProps:s(r),underlayProps:i}}var U;function W(){return(W=t((()=>{k(),_(),o(),S(),C(),U=n()})))()}var G,K,q;function J(){return(J=t((()=>{i(),v(),O(),E(),H(),W(),_(),o(),f(),G=e(n()),A(),K=d(),q=({children:e,open:t,onClose:n,closeable:i=!0,noPadding:o=!1,width:c=`normal`,disableContentScroll:l=!1,preventBackgroundScroll:u=!1,lang:d,"data-testid":f,isDismissable:m=!1,shouldCloseOnBlur:h=!1,..._})=>{let v=(0,G.useRef)(null),y=p({isOpen:t,onOpenChange:e=>{e||n?.()}}),{overlayProps:b,underlayProps:S}=T({isOpen:t,...M({onClose:n}),isDismissable:m,shouldCloseOnBlur:h},v),{modalProps:C}=R(),{modalProps:w,underlayProps:E}=te({isDismissable:m},y,v),{dialogProps:D}=ee(_,v),O=u?E:S,k=s(u?w:b,D,u?{}:C);return t?(0,K.jsx)(L,{children:(0,K.jsx)(`div`,{...O,className:a`
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          overflow-y: auto;
        `,children:(0,K.jsx)(g,{contain:!0,restoreFocus:!0,autoFocus:!0,children:(0,K.jsx)(`div`,{...k,lang:d,ref:v,className:r(_.className,a`
                background: white;
                border-radius: 5px;
                width: 95%;
                max-width: ${c===`normal`?`700px`:`1200px`};
                max-height: 90vh;
                display: flex;
                flex-direction: column;
                overflow: hidden;
                outline: none;

                h1 {
                  font-size: ${j.h5};
                }
                h2,
                h3,
                h4,
                h5,
                h6 {
                  font-size: ${j.h6};
                }
              `),"data-testid":f??`dialog`,children:(0,K.jsxs)(`div`,{className:a`
                flex: 1;
                min-height: 0;
                display: flex;
                flex-direction: column;
                ${!l&&!o&&`overflow-y: auto;`}
                ${!o&&`padding: 2rem clamp(1rem, 5vw, 3rem);`}
              `,children:[e,i&&(0,K.jsx)(x,{...M({onDismiss:n})})]})})})})}):null}})))()}var Y,X,Z,Q;function $(){return($=t((()=>{J(),Y=d(),X={component:q,parameters:{docs:{description:{component:`A wrapper component for the native HTML dialog element with some additional props. All props available on the regular HTML dialog also work with this component. See: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog.`}}}},Z={args:{open:!1,onClose:()=>{console.log(`onClose`)},closeable:!0,noPadding:!1,width:`normal`,children:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`h1`,{children:`Heading inside dialog`}),(0,Y.jsx)(`p`,{children:`Paragraph inside dialog`})]})}},Q=[`Example`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    open: false,
    onClose: () => {
      console.log("onClose");
    },
    closeable: true,
    noPadding: false,
    width: "normal",
    children: <>
        <h1>Heading inside dialog</h1>
        <p>Paragraph inside dialog</p>
      </>
  }
} satisfies StoryType`,...Z.parameters?.docs?.source}}}})))()}$();export{Z as Example,Q as __namedExportsOrder,X as default};