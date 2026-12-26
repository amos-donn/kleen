import{a,c as h,f as r,i as v}from"./chunk.Q3SV557R.js";var T=Object.freeze({modelId:"gpt-5",model:"GPT-5",provider:"openai",region:"NL",regionName:"Netherlands",inputTokens:1e3,outputTokens:2e3});function c(s,l,i){let n=h(i,l);return`<div class="stat">
    <div class="stat-head"><span class="stat-name">${a(s)}</span><span class="pill pill-estimated">Estimated</span></div>
    <div class="stat-big">${a(n.mid)}</div>
    <div class="stat-range">Range ${a(n.range)}</div>
  </div>`}function m(s,l){return`<section class="panel empty-state example-panel" aria-label="Example estimate">
    <div class="panel-head example-head"><h2 class="section-title">Example estimate</h2><span class="pill pill-optional">Example</span></div>
    <p class="hint mt8">The example estimate needs the Kleen engine data. Check your connection, then try again.</p>
    ${s?`<p class="hint mt12">${a(s)}</p>`:""}
    ${l?`<div class="row-actions mt16">${l}</div>`:""}
  </section>`}async function w(s,l={}){let{note:i="",actions:n="",regionLine:x=!1}=l;if(!s||typeof s.estimate!="function")return m(i,n);let t=T,p=v(),e;try{e=await s.estimate({rows:[{model:t.modelId,provider:t.provider,inputTokens:t.inputTokens,outputTokens:t.outputTokens,day:p}],period:{from:p,to:p},context:{region:t.region}})}catch{return m(i,n)}let o=e&&e.totals;if(!e||e.unavailable||!o||!o.energy||!o.water||!o.water.total||!o.co2)return m(i,n);let d=e.routing&&e.routing.modelName||t.model,u=e.region&&e.region.name||t.regionName,g=Array.isArray(e.sources)?e.sources.length:0,f=`A real Kleen estimate for ${d} in ${u}, with ${r(t.inputTokens)} input and ${r(t.outputTokens)} output tokens. This is an example, not your usage.`,y=`Source: Kleen engine estimate for ${d} in ${u} (${r(t.inputTokens)} input, ${r(t.outputTokens)} output tokens)${g?`, ${g} sources`:""}; ranges run low to high.`,$=x&&e.region&&e.region.line?e.region.line:"";return`<section class="panel example-panel" aria-label="Example estimate" data-example-estimate>
    <div class="panel-head example-head"><h2 class="section-title">Example estimate</h2><span class="pill pill-optional">Example</span></div>
    <p class="hint">${a(f)}</p>
    ${$?`<p class="hint mt8">${a($)}</p>`:""}
    <div class="stats example-stats">
      ${c("Energy","energy",o.energy)}
      ${c("Water","water",o.water.total)}
      ${c("CO2","co2",o.co2)}
    </div>
    <p class="meta-line">${a(y)}</p>
    ${i?`<p class="hint mt12">${a(i)}</p>`:""}
    ${n?`<div class="row-actions mt16">${n}</div>`:""}
  </section>`}export{T as a,w as b};
