import{b as n}from"./utils-DyU2_5R1.js";import{a as o,b as r}from"./dom-Cp50iwIC.js";import{c as i,d as p,e as l,f as c,b as m,$ as u,a as d,P as b}from"./index-DO3gB3U2.js";import"./iframe-BCy9MBMW.js";import"./preload-helper-PPVm8Dsz.js";import"./evo-icon-spinner-24-BusglA5M.js";import"./index-CQLnex17.js";const g=d,y=(e=>`/${e}&`)(u);function h(e){m(e.a)}const f=r(2,e=>{const s={a11yText:"Busy",...e.c};i(e.a,s.a11yText),p(e.a,s.class),l(e.a,s.size),c(e.a,(({a11yText:$,class:z,size:D,...a})=>a)(s))}),v=o("jVeJV5z",g,y,h,f),x=`<evo-progress-spinner a11yText="Busy" ...input/>
`,T=`<h1 style='display: flex; justify-content: space-between; align-items: center;'>
    <span>
        evo-progress-spinner
    </span>
    <span style='font-weight: normal; font-size: medium; margin-bottom: -15px;'>
        DS v2.1.0
    </span>
</h1>

\`\`\`marko
<evo-progress-spinner size="large" aria-label="busy"/>
\`\`\`

## Examples and Documentation

- [Storybook](https://ebay.github.io/evo-web/ebayui-core/?path=/story/progress-evo-progress-spinner)
- [Storybook Docs](https://ebay.github.io/evo-web/ebayui-core/?path=/docs/progress-evo-progress-spinner)
- [Code Examples](https://github.com/eBay/evo-web/tree/main/packages/ebayui-core/src/components/evo-progress-spinner/examples)
`,B={title:"progress/evo-progress-spinner",component:b,parameters:{docs:{description:{component:T}}},argTypes:{size:{options:["normal (default)","small","large"],control:"inline-radio",description:'size of spinner. Default is `24`, can be "small" (`20`) or "large" (`30`).'},a11yText:{type:{name:"string",required:!0},control:"text",description:'Localized, the accessibility label for the progress spinner. This is for internationalization. It should describe the purpose of the spinner, such as "Loading". May be set to `null` only if accessibility is provided through other means.'},"<span> attributes":{description:"All attributes and event handlers from [the native HTML `<span>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span) will be passed through"}}},t=n(v,x);t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"buildExtensionTemplate(DefaultTemplate, DefaultTemplateCode)",...t.parameters?.docs?.source}}};const M=["Default"];export{t as Default,M as __namedExportsOrder,B as default};
