import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{r as n,t as r}from"./emotion-css.esm-D2eg9Mn3.js";import{t as i}from"./jsx-runtime-MKhVqBIO.js";import{S as a,c as o,n as s,s as c}from"./iframe-C6DUpRhU.js";function l(e){let[t,n]=(0,u.useState)(`2`);return(0,d.jsx)(`div`,{className:p,children:(0,d.jsx)(c,{...e,selection:{mode:`single`,selectedKeys:t===null?[]:[t],onChange:e=>n([...e][0]??null)},expandableRow:e=>`Last updated ${e.updated} for ${e.student}.`,expandedRowKeys:t===null?[]:[t]})})}var u,d,f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{n(),u=t(),s(),d=i(),f=[{id:`1`,student:`Aino Virtanen`,course:`Credit registration import outcomes, Module CRS-IMPORT-103`,state:`Registered`,updated:`6 Sep 09:51`},{id:`2`,student:`Björn Lindqvist`,course:`Introduction to Programming, Part 1`,state:`Failed`,updated:`6 Sep 08:12`}],p=r`
  max-width: 720px;
`,m=o(),h=[m.accessor(`student`,{header:`Student`}),m.accessor(`course`,{header:`Course`}),m.accessor(`state`,{header:`State`}),m.accessor(`updated`,{header:`Updated`})],g=[m.accessor(`student`,{header:`Student`,enableSorting:!0,meta:{minWidth:`10rem`}}),m.accessor(`course`,{header:`Course`,enableSorting:!0,meta:{grow:!0}}),m.accessor(`state`,{header:`State`,meta:{nowrap:!0},cell:({getValue:e})=>(0,d.jsx)(a,{tone:e()===`Failed`?`danger`:`success`,size:`compact`,children:e()})}),m.accessor(`updated`,{header:`Updated`,meta:{nowrap:!0,align:`end`}})],_={title:`Components/Table`,component:c,parameters:{docs:{description:{component:"Data table on TanStack column definitions. Columns declare their sizing in `meta`: `width` (which switches the table to a fixed layout), `minWidth`, `grow` and `nowrap`. A column with `enableSorting` sorts from its header, and `emptyState` fills the body when there are no rows."}}}},v={args:{caption:`Registrations`,rows:f,rowKey:e=>e.id,columns:h},render:e=>(0,d.jsx)(`div`,{className:p,children:(0,d.jsx)(c,{...e})})},y={args:{...v.args,columns:g},render:v.render},b={args:{...y.args,defaultSorting:[{id:`student`,desc:!0}]},render:v.render},x={args:{...v.args,rows:[],emptyState:`No registrations on this course yet.`},render:v.render},S={args:v.args,render:e=>(0,d.jsx)(l,{...e})},C=[`Default`,`SizedColumns`,`Sorted`,`Empty`,`SingleSelection`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    caption: "Registrations",
    rows,
    rowKey: (row: Registration) => row.id,
    columns: plainColumns
  },
  render: args => <div className={wrapCss}>
      <Table {...args} />
    </div>
} satisfies Story`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    columns: sizedColumns
  },
  render: Default.render
} satisfies Story`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    ...SizedColumns.args,
    defaultSorting: [{
      id: "student",
      desc: true
    }]
  },
  render: Default.render
} satisfies Story`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    rows: [],
    emptyState: "No registrations on this course yet."
  },
  render: Default.render
} satisfies Story`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: Default.args,
  render: args => <SingleSelectionTable {...args} />
} satisfies Story`,...S.parameters?.docs?.source},description:{story:`One row picked with a radio or a press on the row; its detail opens under it.`,...S.parameters?.docs?.description}}}})))()}w();export{v as Default,x as Empty,S as SingleSelection,y as SizedColumns,b as Sorted,C as __namedExportsOrder,_ as default};