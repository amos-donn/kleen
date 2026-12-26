import{a as i,c as h,g as r,j as $}from"./chunk.MFQDREUJ.js";import{a as g}from"./chunk.RRHUPC23.js";var E=Object.freeze({modelId:"gpt-5",model:"GPT-5",provider:"openai",region:"NL",regionName:"Netherlands",inputTokens:1e3,outputTokens:2e3});function c(a,l,o){let s=h(o,l);return`<div class="stat">
    <div class="stat-head"><span class="stat-name">${i(a)}</span><span class="pill pill-estimated">Estimated</span></div>
    <div class="stat-big">${i(s.mid)}</div>
    <div class="stat-range">Range ${i(s.range)}</div>
  </div>`}function m(a,l){return`<section class="panel empty-state example-panel" aria-label="Example estimate">
    <div class="panel-head example-head"><h2 class="section-title">Example estimate</h2><span class="pill pill-optional">Example</span></div>
    <p class="hint mt8">The example estimate needs the Kleen engine data. Check your connection, then try again.</p>
    ${a?`<p class="hint mt12">${i(a)}</p>`:""}
    ${l?`<div class="row-actions mt16">${l}</div>`:""}
  </section>`}async function N(a,l={}){let{note:o="",actions:s="",regionLine:v=!1}=l;if(!a||typeof a.estimate!="function")return m(o,s);let t=E,p=$(),e;try{e=await a.estimate({rows:[{model:t.modelId,provider:t.provider,inputTokens:t.inputTokens,outputTokens:t.outputTokens,day:p}],period:{from:p,to:p},context:{region:t.region}})}catch{return m(o,s)}let n=e&&e.totals;if(!e||e.unavailable||!n||!n.energy||!n.water||!n.water.total||!n.co2)return m(o,s);let x=e.routing&&e.routing.modelName||t.model,f=e.region&&e.region.name||t.regionName,d=Array.isArray(e.sources)?e.sources.length:0,y=`Example: ${x} in ${f} · ${r(t.inputTokens)} input · ${r(t.outputTokens)} output tokens${d?` · ${d} sources`:""}.`,u=v&&e.region&&e.region.line?e.region.line:"";return`<section class="panel example-panel" aria-label="Example estimate" data-example-estimate>
    <div class="panel-head example-head"><h2 class="section-title">Example estimate</h2><span class="pill pill-optional">Example</span></div>
    <p class="hint">${i(y)}</p>
    ${u?`<p class="hint mt8">${i(u)}</p>`:""}
    <div class="stats example-stats">
      ${c("Energy","energy",n.energy)}
      ${c("Water","water",n.water.total)}
      ${c("CO2","co2",n.co2)}
    </div>
    <p class="meta-line"><a class="inline-link" href="${g("/kleen/mockup/method/")}">Method</a></p>
    ${o?`<p class="hint mt12">${i(o)}</p>`:""}
    ${s?`<div class="row-actions mt16">${s}</div>`:""}
  </section>`}export{E as a,N as b};
