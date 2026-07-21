import{b as g}from"./utils-DyU2_5R1.js";import{a as l,b as e,C as X,d as u,h as J,e as i,w as o,v as a,s as R,t as I,o as k,Y as Q,g as tt,l as E,H as w,u as $,G as D,_ as nt,f as et}from"./dom-R7GspBfm.js";import"./iframe-Bu4-Uo7Q.js";import"./preload-helper-PPVm8Dsz.js";const at=`<h1 style="display: flex; justify-content: space-between; align-items: center;">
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
`,_="<span></span>",m=" b",p=()=>{},C="Segmenter"in Intl?new Intl.Segmenter(void 0,{granularity:"grapheme"}):null;function it(t){return C?[...C.segment(t)].length:[...t].length}const ot=tt(0,0,0,1),A=i(1,t=>ot(t,t._.j,()=>[t._.l])),F=o(0,0,A),st=t=>{F._(t),L._(t)},L=o(0,0,A),S=k(5,t=>a(t.a,t._._.f),t=>t._._),rt=S,O=o(0,1,t=>a(t.b,t._.e)),ct=t=>{O._(t),j._(t),q._(t)},lt=I(2," <span class=clipped> </span>","bD l",rt),j=o(0,1,t=>lt(t,t._.f?0:1)),q=o(0,1,t=>a(t.a,t._.l)),ut=u("TL5dHxq",t=>Q(t,{onMount:function(){this.inputElement=t.i?.(),this.previousAriaLive=this.inputElement?.getAttribute("aria-live")??null,this.inputElement?.setAttribute("aria-live",t.n)},onUpdate:function(){this.inputElement?.setAttribute("aria-live",t.n)},onDestroy:function(){this.inputElement&&(this.previousAriaLive==null?this.inputElement.removeAttribute("aria-live"):this.inputElement.setAttribute("aria-live",this.previousAriaLive))}})),P=i(14,ut),_t=e(13,P),G=i(12,t=>_t(t,t.l>t.e?"polite":"off")),mt=e(11,t=>{G(t),q(t),L(t)}),H=i(7,t=>mt(t,t.g!==void 0?t.g:it(t.d??""))),d=e(3,H),x=e(6,H),f=e(4,t=>{G(t),O(t)}),b=e(8,P),pt=u("YgfIXEc",t=>J(t,"a")),h=e(10,t=>{X(t,"a",t.k),pt(t)}),dt=I(0,"<!><!><!>","b%c",st,"<!>/<!><!><!>","%c%b%c",ct),y=e(9,t=>{dt(t,t.j?0:1),F(t)}),xt=(t,n)=>{(({a11yText:Z,content:K,count:N,inputRef:U,max:V,text:T,...W})=>h(t,W))(n),d(t,n.text),f(t,n.max),v(t,n.a11yText),x(t,n.count),b(t,n.inputRef),y(t,n.content)},ft=R(S),v=e(5,t=>{j(t),ft(t)}),bt=l("dPA7aen",_,m,p,xt),ht=_,yt=(t=>`/${t}&`)(m);function vt(t){p(t.a)}const gt=e(2,t=>{v(t.a,t.c.a11yText),y(t.a,t.c.content),x(t.a,t.c.count),b(t.a,t.c.inputRef),f(t.a,t.c.max),d(t.a,t.c.text),h(t.a,(({a11yText:n,content:Z,count:K,inputRef:N,max:U,text:V,...T})=>T)(t.c))}),Tt=l("k3g_VZ3",ht,yt,vt,gt),Ct=`import type { Input as CharacterCountInput } from "<evo-character-count>";
export interface Input extends CharacterCountInput {}

<evo-character-count ...input/>
`,Rt=(t=>`<span class=field><label class="field__label field__label--stacked" for=my-input>Field Label</label><span class=field__control><span class=textbox><input type=text aria-describedby="my-input-description my-input-charcount" class=textbox__control id=my-input></span></span><div class="field__description field__description--group"><span id=my-input-description>Brief description</span>${t}</div></span>`)(_),It=(t=>`DbE mDb/${t}&m`)(m),kt=E("uiZyIjA",0),Et=(t,n)=>f(t.b,n),wt=(t,n)=>Et(t,n!==void 0?n:120),M=$(8,t=>{D(t,"a",t.i,St(t)),d(t.b,t.i)}),$t=(t,n)=>M(t,n||""),Dt=u("Gz5qCfY",t=>w(t,"a"));function At(t){p(t.b),b(t.b,kt(t)),y(t.b),x(t.b),h(t.b,{id:"my-input-charcount"}),Dt(t)}const Ft=(t,n)=>v(t.b,n),Lt=(t,n)=>{$t(t,n.value),wt(t,n.max),Ft(t,n.a11yText)};function St(t){return n=>{M(t,n)}}const Ot=l("R0S0d0C",Rt,It,At,Lt),jt=`export interface Input {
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
`,qt=(t=>`<span class=field><label class="field__label field__label--stacked" for=my-input>Field Label</label><span class=field__control><span class=textbox><input type=text aria-describedby=my-input-charcount class=textbox__control id=my-input></span></span>${t}</span>`)(_),Pt=(t=>`DbE m/${t}&l`)(m),z=i(6,t=>{et(t.a,["field__description","field__description--group",t.f>t._.g&&"field__description--attention"]),a(t.d,t._.g-t.f)}),B=k(6,t=>{a(t.c,t._.g),z(t)}),Gt=B,Ht=e(5,t=>{a(t.b,t.f),z(t)}),Mt=(t,n)=>Ht(t,n[0]),zt=nt("RxpgpSO","<span><!> of <!> (<!> remaining)</span>"," D%c%c%l",Gt,Mt),Bt=E("ugTGyKP",0),Yt=R(B),Zt=e(6,t=>{f(t.b,t.g),Yt(t)}),Kt=(t,n)=>Zt(t,n!==void 0?n:120),Y=$(7,t=>{D(t,"a",t.h,Xt(t)),d(t.b,t.h)}),Nt=(t,n)=>Y(t,n||""),Ut=u("FiAWi7E",t=>w(t,"a"));function Vt(t){p(t.b),y(t.b,zt(t)),v(t.b,null),b(t.b,Bt(t)),x(t.b),h(t.b,{id:"my-input-charcount"}),Ut(t)}const Wt=(t,n)=>{Nt(t,n.value),Kt(t,n.max)};function Xt(t){return n=>{Y(t,n)}}const Jt=l("PgPjzMp",qt,Pt,Vt,Wt),Qt=`export interface Input {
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
`,on={title:"building blocks/evo-character-count",component:bt,parameters:{docs:{description:{component:at}}},argTypes:{text:{type:"string",control:"text",description:"Text whose grapheme characters are counted. Required unless count is provided."},count:{type:"number",control:"number",description:"Manual count used instead of calculating from text."},max:{type:{name:"number",required:!0},control:"number",description:'Maximum number of characters allowed. The associated input receives `aria-live="polite"` when this value is exceeded.'},a11yText:{type:{name:"string",required:!0},control:"text",description:'Clipped text announced after the count. Often something like "characters used". Pass `null` explicitly only if alternative accessibility information is present.'},inputRef:{control:!1,description:"Native input or textarea getter whose aria-live attribute is managed by the character count."}}},s=g(Tt,Ct,{text:"Hello world",a11yText:"characters remaining",max:120}),r=g(Ot,jt),c=g(Jt,Qt,{max:120});s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`buildExtensionTemplate(IsolatedTemplate, IsolatedCode, {
  text: "Hello world",
  a11yText: "characters remaining",
  max: 120
})`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"buildExtensionTemplate(InFieldTemplate, InFieldCode)",...r.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`buildExtensionTemplate(CustomTextTemplate, CustomTextCode, {
  max: 120
})`,...c.parameters?.docs?.source}}};const sn=["Default","InField","CustomText"];export{c as CustomText,s as Default,r as InField,sn as __namedExportsOrder,on as default};
