import{b as T}from"./utils-DyU2_5R1.js";import{a as _,b as e,C as J,$ as Q,d as i,h as U,e as o,w as s,v as a,s as I,I as tt,t as k,o as w,g as nt,l as $,H as E,u as D,G as F,_ as et,f as at}from"./dom-Cp50iwIC.js";import"./iframe-BCy9MBMW.js";import"./preload-helper-PPVm8Dsz.js";const it=`<h1 style="display: flex; justify-content: space-between; align-items: center;">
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
`,m="<span></span>",d=" b",p=()=>{},C="Segmenter"in Intl?new Intl.Segmenter(void 0,{granularity:"grapheme"}):null;function ot(t){return C?[...C.segment(t)].length:[...t].length}const st=nt(0,0,0,1),S=o(1,t=>st(t,t._.j,()=>[t._.l])),O=s(0,0,S),ct=t=>{O._(t),A._(t)},A=s(0,0,S),L=w(5,t=>a(t.a,t._._.f),t=>t._._),rt=L,j=s(0,1,t=>a(t.b,t._.e)),lt=t=>{j._(t),q._(t),P._(t)},ut=k(2," <span class=clipped> </span>","bD l",rt),q=s(0,1,t=>ut(t,t._.f?0:1)),P=s(0,1,t=>a(t.a,t._.l)),_t=i("TL5dHxq",t=>{{const n=t.i?.();n&&n.setAttribute("aria-live",t.n)}}),G=o(14,_t),mt=e(13,G),H=o(12,t=>mt(t,t.l>t.e?"polite":"off")),dt=e(11,t=>{H(t),P(t),A(t)}),z=o(7,t=>dt(t,t.g!==void 0?t.g:ot(t.d??""))),x=e(3,z),f=e(6,z),b=e(4,t=>{H(t),j(t)}),pt=i("mhAS9Om",t=>{{const n=t.i?.();if(n){const c=n.getAttribute("aria-live");tt(t,0).onabort=()=>{c===null?n.removeAttribute("aria-live"):n.setAttribute("aria-live",c)}}}}),y=e(8,t=>{Q(t,0),G(t),pt(t)}),xt=i("YgfIXEc",t=>U(t,"a")),h=e(10,t=>{J(t,"a",t.k),xt(t)}),ft=k(0,"<!><!><!>","b%c",ct,"<!>/<!><!><!>","%c%b%c",lt),v=e(9,t=>{ft(t,t.j?0:1),O(t)}),bt=(t,n)=>{(({a11yText:c,content:K,count:N,inputRef:V,max:W,text:R,...X})=>h(t,X))(n),x(t,n.text),b(t,n.max),g(t,n.a11yText),f(t,n.count),y(t,n.inputRef),v(t,n.content)},yt=I(L),g=e(5,t=>{q(t),yt(t)}),ht=_("dPA7aen",m,d,p,bt),vt=m,gt=(t=>`/${t}&`)(d);function Tt(t){p(t.a)}const Rt=e(2,t=>{g(t.a,t.c.a11yText),v(t.a,t.c.content),f(t.a,t.c.count),y(t.a,t.c.inputRef),b(t.a,t.c.max),x(t.a,t.c.text),h(t.a,(({a11yText:n,content:c,count:K,inputRef:N,max:V,text:W,...R})=>R)(t.c))}),Ct=_("k3g_VZ3",vt,gt,Tt,Rt),It=`import type { Input as CharacterCountInput } from "<evo-character-count>";
export interface Input extends CharacterCountInput {}

<evo-character-count ...input/>
`,kt=(t=>`<span class=field><label class="field__label field__label--stacked" for=my-input>Field Label</label><span class=field__control><span class=textbox><input type=text aria-describedby="my-input-description my-input-charcount" class=textbox__control id=my-input></span></span><div class="field__description field__description--group"><span id=my-input-description>Brief description</span>${t}</div></span>`)(m),wt=(t=>`DbE mDb/${t}&m`)(d),$t=$("uiZyIjA",0),Et=(t,n)=>b(t.b,n),Dt=(t,n)=>Et(t,n!==void 0?n:120),B=D(8,t=>{F(t,"a",t.i,jt(t)),x(t.b,t.i)}),Ft=(t,n)=>B(t,n||""),St=i("Gz5qCfY",t=>E(t,"a"));function Ot(t){p(t.b),y(t.b,$t(t)),v(t.b),f(t.b),h(t.b,{id:"my-input-charcount"}),St(t)}const At=(t,n)=>g(t.b,n),Lt=(t,n)=>{Ft(t,n.value),Dt(t,n.max),At(t,n.a11yText)};function jt(t){return n=>{B(t,n)}}const qt=_("R0S0d0C",kt,wt,Ot,Lt),Pt=`export interface Input {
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
`,Gt=(t=>`<span class=field><label class="field__label field__label--stacked" for=my-input>Field Label</label><span class=field__control><span class=textbox><input type=text aria-describedby=my-input-charcount class=textbox__control id=my-input></span></span>${t}</span>`)(m),Ht=(t=>`DbE m/${t}&l`)(d),M=o(6,t=>{at(t.a,["field__description","field__description--group",t.f>t._.g&&"field__description--attention"]),a(t.d,t._.g-t.f)}),Y=w(6,t=>{a(t.c,t._.g),M(t)}),zt=Y,Bt=e(5,t=>{a(t.b,t.f),M(t)}),Mt=(t,n)=>Bt(t,n[0]),Yt=et("RxpgpSO","<span><!> of <!> (<!> remaining)</span>"," D%c%c%l",zt,Mt),Zt=$("ugTGyKP",0),Kt=I(Y),Nt=e(6,t=>{b(t.b,t.g),Kt(t)}),Vt=(t,n)=>Nt(t,n!==void 0?n:120),Z=D(7,t=>{F(t,"a",t.h,Ut(t)),x(t.b,t.h)}),Wt=(t,n)=>Z(t,n||""),Xt=i("FiAWi7E",t=>E(t,"a"));function Jt(t){p(t.b),v(t.b,Yt(t)),g(t.b,null),y(t.b,Zt(t)),f(t.b),h(t.b,{id:"my-input-charcount"}),Xt(t)}const Qt=(t,n)=>{Wt(t,n.value),Vt(t,n.max)};function Ut(t){return n=>{Z(t,n)}}const tn=_("PgPjzMp",Gt,Ht,Jt,Qt),nn=`export interface Input {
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
`,cn={title:"building blocks/evo-character-count",component:ht,parameters:{docs:{description:{component:it}}},argTypes:{text:{type:"string",control:"text",description:"Text whose grapheme characters are counted. Required unless count is provided."},count:{type:"number",control:"number",description:"Manual count used instead of calculating from text."},max:{type:{name:"number",required:!0},control:"number",description:'Maximum number of characters allowed. The associated input receives `aria-live="polite"` when this value is exceeded.'},a11yText:{type:{name:"string",required:!0},control:"text",description:'Clipped text announced after the count. Often something like "characters used". Pass `null` explicitly only if alternative accessibility information is present.'},inputRef:{control:!1,description:"Native input or textarea getter whose aria-live attribute is managed by the character count."}}},r=T(Ct,It,{text:"Hello world",a11yText:"characters remaining",max:120}),l=T(qt,Pt),u=T(tn,nn,{max:120});r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`buildExtensionTemplate(IsolatedTemplate, IsolatedCode, {
  text: "Hello world",
  a11yText: "characters remaining",
  max: 120
})`,...r.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"buildExtensionTemplate(InFieldTemplate, InFieldCode)",...l.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`buildExtensionTemplate(CustomTextTemplate, CustomTextCode, {
  max: 120
})`,...u.parameters?.docs?.source}}};const rn=["Default","InField","CustomText"];export{u as CustomText,r as Default,l as InField,rn as __namedExportsOrder,cn as default};
