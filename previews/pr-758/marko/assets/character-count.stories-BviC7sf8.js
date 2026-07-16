import{b as T}from"./utils-DyU2_5R1.js";import{a as u,b as e,C as J,d as _,h as Q,e as i,w as o,v as a,s as I,$ as U,t as k,o as w,I as tt,g as nt,l as $,H as E,u as D,G as F,_ as et,f as at}from"./dom-kD9kchY0.js";import"./iframe-Dd0qlSKQ.js";import"./preload-helper-PPVm8Dsz.js";const it=`<h1 style="display: flex; justify-content: space-between; align-items: center;">
    <span>
        evo-character-count
    </span>
    <span style="font-weight: normal; font-size: medium; margin-bottom: -15px;">
        DS v1.0.0
    </span>
</h1>

Displays the number of grapheme characters in text relative to a maximum.

## Examples and Documentation

- [Storybook](https://opensource.ebay.com/evo-web/marko/?path=/story/building-blocks-evo-character-count)
- [Storybook Docs](https://opensource.ebay.com/evo-web/marko/?path=/docs/building-blocks-evo-character-count)
- [Code Examples](https://github.com/eBay/evo-web/tree/main/packages/evo-marko/src/tags/evo-character-count/examples)
`,d="<span></span>",m=" b",p=()=>{},R="Segmenter"in Intl?new Intl.Segmenter(void 0,{granularity:"grapheme"}):null;function ot(t){return R?[...R.segment(t)].length:[...t].length}const st=nt(0,0,0,1),L=i(1,t=>st(t,t._.j,()=>[t._.l])),S=o(0,0,L),ct=t=>{S._(t),O._(t)},O=o(0,0,L),A=w(5,t=>a(t.a,t._._.f),t=>t._._),rt=A,j=o(0,1,t=>a(t.b,t._.e)),lt=t=>{j._(t),q._(t),P._(t)},ut=k(2," <span class=clipped> </span>","bD l",rt),q=o(0,1,t=>ut(t,t._.f?0:1)),P=o(0,1,t=>a(t.a,t._.l)),_t=_("TL5dHxq",t=>{{const n=t.i?.();if(n){const s=n.getAttribute("aria-live");n.setAttribute("aria-live",t.n),tt(t,0).addEventListener("abort",()=>{s===null?n.removeAttribute("aria-live"):n.setAttribute("aria-live",s)},{once:!0})}}}),G=i(14,t=>{U(t,0),_t(t)}),dt=e(13,G),H=i(12,t=>dt(t,t.l>t.e?"polite":"off")),mt=e(11,t=>{H(t),P(t),O(t)}),z=i(7,t=>mt(t,t.g!==void 0?t.g:ot(t.d??""))),x=e(3,z),f=e(6,z),b=e(4,t=>{H(t),j(t)}),y=e(8,G),pt=_("YgfIXEc",t=>Q(t,"a")),v=e(10,t=>{J(t,"a",t.k),pt(t)}),xt=k(0,"<!><!><!>","b%c",ct,"<!>/<!><!><!>","%c%b%c",lt),h=e(9,t=>{xt(t,t.j?0:1),S(t)}),ft=(t,n)=>{(({a11yText:s,content:K,count:N,inputRef:V,max:W,text:C,...X})=>v(t,X))(n),x(t,n.text),b(t,n.max),g(t,n.a11yText),f(t,n.count),y(t,n.inputRef),h(t,n.content)},bt=I(A),g=e(5,t=>{q(t),bt(t)}),yt=u("dPA7aen",d,m,p,ft),vt=d,ht=(t=>`/${t}&`)(m);function gt(t){p(t.a)}const Tt=e(2,t=>{g(t.a,t.c.a11yText),h(t.a,t.c.content),f(t.a,t.c.count),y(t.a,t.c.inputRef),b(t.a,t.c.max),x(t.a,t.c.text),v(t.a,(({a11yText:n,content:s,count:K,inputRef:N,max:V,text:W,...C})=>C)(t.c))}),Ct=u("k3g_VZ3",vt,ht,gt,Tt),Rt=`import type { Input as CharacterCountInput } from "<evo-character-count>";
export interface Input extends CharacterCountInput {}

<evo-character-count ...input/>
`,It=(t=>`<span class=field><label class="field__label field__label--stacked" for=my-input>Field Label</label><span class=field__control><span class=textbox><input type=text aria-describedby="my-input-description my-input-charcount" class=textbox__control id=my-input></span></span><div class="field__description field__description--group"><span id=my-input-description>Brief description</span>${t}</div></span>`)(d),kt=(t=>`DbE mDb/${t}&m`)(m),wt=$("uiZyIjA",0),$t=(t,n)=>b(t.b,n),Et=(t,n)=>$t(t,n!==void 0?n:120),B=D(8,t=>{F(t,"a",t.i,At(t)),x(t.b,t.i)}),Dt=(t,n)=>B(t,n||""),Ft=_("Gz5qCfY",t=>E(t,"a"));function Lt(t){p(t.b),y(t.b,wt(t)),h(t.b),f(t.b),v(t.b,{id:"my-input-charcount"}),Ft(t)}const St=(t,n)=>g(t.b,n),Ot=(t,n)=>{Dt(t,n.value),Et(t,n.max),St(t,n.a11yText)};function At(t){return n=>{B(t,n)}}const jt=u("R0S0d0C",It,kt,Lt,Ot),qt=`export interface Input {
  value?: string;
  max?: number;
  a11yText?: string | null;
}
<const/{ max = 120, a11yText }=input>
<let/value=input.value || "">

<span class="field">
  <label class="field__label field__label--stacked" for="my-input">
    Field Label
  </label>
  <span class="field__control">
    <span class="textbox">
      <input/inputRef
        value:=value
        type="text"
        aria-describedby="my-input-description my-input-charcount"
        class="textbox__control"
        id="my-input">
    </span>
  </span>
  <div class="field__description field__description--group">
    <span id="my-input-description">
      Brief description
    </span>
    <evo-character-count
      text=value
      max=max
      a11yText=a11yText
      inputRef=inputRef
      id="my-input-charcount"/>
  </div>
</span>
`,Pt=(t=>`<span class=field><label class="field__label field__label--stacked" for=my-input>Field Label</label><span class=field__control><span class=textbox><input type=text aria-describedby=my-input-charcount class=textbox__control id=my-input></span></span>${t}</span>`)(d),Gt=(t=>`DbE m/${t}&l`)(m),M=i(6,t=>{at(t.a,["field__description","field__description--group",t.f>t._.g&&"field__description--attention"]),a(t.d,t._.g-t.f)}),Y=w(6,t=>{a(t.c,t._.g),M(t)}),Ht=Y,zt=e(5,t=>{a(t.b,t.f),M(t)}),Bt=(t,n)=>zt(t,n[0]),Mt=et("RxpgpSO","<span><!> of <!> (<!> remaining)</span>"," D%c%c%l",Ht,Bt),Yt=$("ugTGyKP",0),Zt=I(Y),Kt=e(6,t=>{b(t.b,t.g),Zt(t)}),Nt=(t,n)=>Kt(t,n!==void 0?n:120),Z=D(7,t=>{F(t,"a",t.h,Qt(t)),x(t.b,t.h)}),Vt=(t,n)=>Z(t,n||""),Wt=_("FiAWi7E",t=>E(t,"a"));function Xt(t){p(t.b),h(t.b,Mt(t)),g(t.b,null),y(t.b,Yt(t)),f(t.b),v(t.b,{id:"my-input-charcount"}),Wt(t)}const Jt=(t,n)=>{Vt(t,n.value),Nt(t,n.max)};function Qt(t){return n=>{Z(t,n)}}const Ut=u("PgPjzMp",Pt,Gt,Xt,Jt),tn=`export interface Input {
  value?: string;
  max?: number;
}
<const/{ max = 120 }=input>
<let/value=input.value || "">

<span class="field">
  <label class="field__label field__label--stacked" for="my-input">
    Field Label
  </label>
  <span class="field__control">
    <span class="textbox">
      <input/inputRef
        value:=value
        type="text"
        aria-describedby="my-input-charcount"
        class="textbox__control"
        id="my-input">
    </span>
  </span>
  <evo-character-count|count|
    text=value
    max=max
    a11yText=null
    inputRef=inputRef
    id="my-input-charcount">
    <span class=[
      "field__description",
      "field__description--group",
      count > max && "field__description--attention",
    ]>
      \${count} of \${max} (\${max - count} remaining)
    </span>
  </evo-character-count>
</span>
`,sn={title:"building blocks/evo-character-count",component:yt,parameters:{docs:{description:{component:it}}},argTypes:{text:{type:"string",control:"text",description:"Text whose grapheme characters are counted. Required unless count is provided."},count:{type:"number",control:"number",description:"Manual count used instead of calculating from text."},max:{type:{name:"number",required:!0},control:"number",description:'Maximum number of characters allowed. The associated input receives `aria-live="polite"` when this value is exceeded.'},a11yText:{type:{name:"string",required:!0},control:"text",description:'Clipped text announced after the count. Often something like "characters used". Pass `null` explicitly only if alternative accessibility information is present.'},inputRef:{control:!1,description:"Native input or textarea getter whose aria-live attribute is managed by the character count."}}},c=T(Ct,Rt,{text:"Hello world",a11yText:"characters remaining",max:120}),r=T(jt,qt),l=T(Ut,tn,{max:120});c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`buildExtensionTemplate(IsolatedTemplate, IsolatedCode, {
  text: "Hello world",
  a11yText: "characters remaining",
  max: 120
})`,...c.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"buildExtensionTemplate(InFieldTemplate, InFieldCode)",...r.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`buildExtensionTemplate(CustomTextTemplate, CustomTextCode, {
  max: 120
})`,...l.parameters?.docs?.source}}};const cn=["Default","InField","CustomText"];export{l as CustomText,c as Default,r as InField,cn as __namedExportsOrder,sn as default};
