import{j as n}from"./iframe-CPcvh0wh.js";import{c as j}from"./index-B2z-4U5m.js";/* empty css               */import{E as L}from"./badge-CJpBLZkq.js";import{E as B,a as A,b as D,c as V}from"./chat-16-Co3fIIuq.js";import"./preload-helper-PPVm8Dsz.js";import"./icon-DUpgm9bl.js";function t({href:e,as:o,transparent:a,priority:x="none",size:f,partiallyDisabled:I,a11yText:h="button",children:v,className:k,onKeyDown:T,onEscape:C,disabled:y,...g}){const r=e?"icon-link":"icon-btn",_={primary:`${r}--primary`,secondary:`${r}--secondary`,tertiary:`${r}--tertiary`,none:""},S={large:`${r}--large`,small:`${r}--small`},E=j(k,r,_[x],f&&S[f],a&&`${r}--transparent`),b=s=>{T?.(s),s.key==="Escape"&&!y&&C?.(s)};if(e){const s=o??"a";return n.jsx(s,{...g,"aria-label":h??void 0,className:E,href:y?void 0:e,onKeyDown:b,children:v})}return n.jsx("button",{...g,type:"button","aria-label":h??void 0,"aria-disabled":I?"true":void 0,disabled:y,className:E,onKeyDown:b,children:v})}try{t.displayName="EvoIconButton",t.__docgenInfo={description:"",displayName:"EvoIconButton",props:{transparent:{defaultValue:null,description:"",name:"transparent",required:!1,type:{name:"boolean"}},priority:{defaultValue:{value:"none"},description:"",name:"priority",required:!1,type:{name:"Priority"}},size:{defaultValue:null,description:"",name:"size",required:!1,type:{name:"Size"}},partiallyDisabled:{defaultValue:null,description:"",name:"partiallyDisabled",required:!1,type:{name:"boolean"}},a11yText:{defaultValue:{value:"button"},description:"",name:"a11yText",required:!1,type:{name:"string"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"ComponentType<DetailedHTMLProps<AnchorHTMLAttributes<HTMLAnchorElement>, HTMLAnchorElement>>"}},ref:{defaultValue:null,description:"",name:"ref",required:!1,type:{name:"Ref<HTMLAnchorElement>"}},onEscape:{defaultValue:null,description:"",name:"onEscape",required:!1,type:{name:"(e: KeyboardEvent<HTMLAnchorElement>) => void"}},disabled:{defaultValue:null,description:"",name:"disabled",required:!1,type:{name:"boolean"}}}}}catch{}function i(e){return n.jsx(L,{...e,type:"icon",a11yText:null})}try{i.displayName="EvoIconButtonBadge",i.__docgenInfo={description:"",displayName:"EvoIconButtonBadge",props:{number:{defaultValue:null,description:"",name:"number",required:!1,type:{name:"string | number"}}}}}catch{}const{action:c}=__STORYBOOK_MODULE_ACTIONS__,R={title:"buttons/evo-icon-button",component:t,subcomponents:{EvoIconButtonBadge:i},tags:["autodocs"],parameters:{docs:{description:{component:'\nA circular button that contains an icon only. Renders as `<button>` or `<a>` based on the `href` prop.\n\n## Usage\n\n```tsx\nimport { EvoIconButton } from "@evo-web/react/icon-button";\n```\n        '}}},argTypes:{a11yText:{description:"Accessible label for the button (mapped to `aria-label`). Pass `null` only if alternative a11y info is present.",type:{name:"string",required:!0},control:"text"},href:{description:"Renders as an anchor element when provided",control:"text"},as:{control:!1,description:"Override the anchor element with a custom component (e.g. React Router's `Link`). Only applies when `href` is provided."},priority:{description:"Button priority level",options:["primary","secondary","tertiary","none"],control:{type:"select"}},size:{description:"Alternative size: `large` or `small`",options:["large","small"],control:{type:"select"}},transparent:{description:"Transparent background",control:"boolean"},partiallyDisabled:{description:"Visually disabled but still focusable (`aria-disabled`)",control:"boolean"},disabled:{description:"Fully disabled",control:"boolean"},onClick:{description:"Triggered on click",action:"onClick",table:{category:"Events",defaultValue:{summary:"`(MouseEvent)`"}}},onEscape:{description:"Triggered on Esc key press",action:"onEscape",table:{category:"Events",defaultValue:{summary:"`(KeyboardEvent)`"}}},onFocus:{description:"Triggered on keyboard focus",action:"onFocus",table:{category:"Events",defaultValue:{summary:"`(FocusEvent)`"}}},onBlur:{description:"Triggered on focus lost",action:"onBlur",table:{category:"Events",defaultValue:{summary:"`(FocusEvent)`"}}}},args:{a11yText:"Menu",priority:"none"}},l={render:e=>n.jsx(t,{...e,onClick:c("onClick"),onFocus:c("onFocus"),onBlur:c("onBlur"),onEscape:c("onEscape"),children:n.jsx(A,{})})},u={render:e=>n.jsxs(t,{...e,a11yText:"Cart",children:[n.jsx(D,{}),n.jsx(i,{number:3})]})},p={render:e=>n.jsx(t,{...e,href:"https://ebay.com",a11yText:"Settings",onClick:o=>o.preventDefault(),children:n.jsx(B,{})})};function w({to:e,...o}){return n.jsx("a",{"data-custom-link":"true",...o,href:e,onClick:a=>{a.preventDefault(),alert("client side navigation")}})}const d={render:e=>n.jsx(t,{...e,href:"/home",a11yText:"Settings",as:({href:o,...a})=>n.jsx(w,{...a,to:o}),children:n.jsx(B,{})}),parameters:{docs:{description:{story:`
Pass a custom component via the \`as\` prop to replace the native \`<a>\`. Only applies when \`href\` is set.

\`\`\`tsx
import { Link, href } from "react-router";

<EvoIconButton
  href={href("/home")}
  a11yText="Settings"
  as={({ href, ...rest }) => <Link {...rest} to={href} />}
>
  <EvoIconSettings16 />
</EvoIconButton>
\`\`\`
`}}}},m={render:e=>n.jsxs(t,{...e,href:"https://ebay.com",a11yText:"Chat",onClick:o=>o.preventDefault(),children:[n.jsx(V,{}),n.jsx(i,{number:99})]})};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: args => <EvoIconButton {...args} onClick={action("onClick")} onFocus={action("onFocus")} onBlur={action("onBlur")} onEscape={action("onEscape")}>
      <EvoIconMenu20 />
    </EvoIconButton>
}`,...l.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: args => <EvoIconButton {...args} a11yText="Cart">
      <EvoIconCart16 />
      <EvoIconButtonBadge number={3} />
    </EvoIconButton>
}`,...u.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: args => <EvoIconButton {...args as unknown as AnchorIconButtonProps} href="https://ebay.com" a11yText="Settings" onClick={e => e.preventDefault()}>
      <EvoIconSettings16 />
    </EvoIconButton>
}`,...p.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: args => <EvoIconButton {...args as unknown as AnchorIconButtonProps} href="/home" a11yText="Settings" as={({
    href,
    ...rest
  }) => <Link {...rest} to={href} />}>
      <EvoIconSettings16 />
    </EvoIconButton>,
  parameters: {
    docs: {
      description: {
        story: \`
Pass a custom component via the \\\`as\\\` prop to replace the native \\\`<a>\\\`. Only applies when \\\`href\\\` is set.

\\\`\\\`\\\`tsx
import { Link, href } from "react-router";

<EvoIconButton
  href={href("/home")}
  a11yText="Settings"
  as={({ href, ...rest }) => <Link {...rest} to={href} />}
>
  <EvoIconSettings16 />
</EvoIconButton>
\\\`\\\`\\\`
\`
      }
    }
  }
}`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: args => <EvoIconButton {...args as unknown as AnchorIconButtonProps} href="https://ebay.com" a11yText="Chat" onClick={e => e.preventDefault()}>
      <EvoIconChat16 />
      <EvoIconButtonBadge number={99} />
    </EvoIconButton>
}`,...m.parameters?.docs?.source}}};const W=["Default","WithBadge","AsLink","WithCustomLinkComponent","WithChat"];export{p as AsLink,l as Default,u as WithBadge,m as WithChat,d as WithCustomLinkComponent,W as __namedExportsOrder,R as default};
