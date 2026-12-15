import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{r as t,t as n}from"./emotion-css.esm-D2eg9Mn3.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{S as i,c as a,n as o,s}from"./iframe-DBNkC1Yk.js";var c,l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{t(),o(),c=r(),l=[{id:`1`,student:`Aino Virtanen`,course:`Credit registration import outcomes, Module CRS-IMPORT-103`,state:`Registered`,updated:`6 Sep 09:51`},{id:`2`,student:`Björn Lindqvist`,course:`Introduction to Programming, Part 1`,state:`Failed`,updated:`6 Sep 08:12`}],u=n`
  max-width: 720px;
`,d=a(),f=[d.accessor(`student`,{header:`Student`}),d.accessor(`course`,{header:`Course`}),d.accessor(`state`,{header:`State`}),d.accessor(`updated`,{header:`Updated`})],p=[d.accessor(`student`,{header:`Student`,enableSorting:!0,meta:{minWidth:`10rem`}}),d.accessor(`course`,{header:`Course`,enableSorting:!0,meta:{grow:!0}}),d.accessor(`state`,{header:`State`,meta:{nowrap:!0},cell:({getValue:e})=>(0,c.jsx)(i,{tone:e()===`Failed`?`danger`:`success`,size:`compact`,children:e()})}),d.accessor(`updated`,{header:`Updated`,meta:{nowrap:!0,align:`end`}})],m={title:`Components/Table`,component:s,parameters:{docs:{description:{component:"Data table on TanStack column definitions. Columns declare their sizing in `meta`: `width` (which switches the table to a fixed layout), `minWidth`, `grow` and `nowrap`. A column with `enableSorting` sorts from its header, and `emptyState` fills the body when there are no rows."}}}},h={args:{caption:`Registrations`,rows:l,rowKey:e=>e.id,columns:f},render:e=>(0,c.jsx)(`div`,{className:u,children:(0,c.jsx)(s,{...e})})},g={args:{...h.args,columns:p},render:h.render},_={args:{...g.args,defaultSorting:[{id:`student`,desc:!0}]},render:h.render},v={args:{...h.args,rows:[],emptyState:`No registrations on this course yet.`},render:h.render},y=[`Default`,`SizedColumns`,`Sorted`,`Empty`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    caption: "Registrations",
    rows,
    rowKey: (row: Registration) => row.id,
    columns: plainColumns
  },
  render: args => <div className={wrapCss}>
      <Table {...args} />
    </div>
} satisfies Story`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    columns: sizedColumns
  },
  render: Default.render
} satisfies Story`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    ...SizedColumns.args,
    defaultSorting: [{
      id: "student",
      desc: true
    }]
  },
  render: Default.render
} satisfies Story`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    rows: [],
    emptyState: "No registrations on this course yet."
  },
  render: Default.render
} satisfies Story`,...v.parameters?.docs?.source}}}})))()}b();export{h as Default,v as Empty,g as SizedColumns,_ as Sorted,y as __namedExportsOrder,m as default};