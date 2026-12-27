import{a,c as d,g as r,j as m}from"./chunk.2DN2S365.js";var h=Object.freeze({modelId:"gpt-5",model:"GPT-5",provider:"openai",region:"NL",regionName:"Netherlands",inputTokens:1e3,outputTokens:2e3});function c(n,i,o){let e=d(o,i);return`<div class="stat">
    <div class="stat-head"><span class="stat-name">${a(n)}</span><span class="pill pill-estimated">Estimated</span></div>
    <div class="stat-big">${a(e.mid)}</div>
    <div class="stat-range">Range ${a(e.range)}</div>
  </div>`}function p(n){return`<section class="panel example-panel" aria-label="${a(n)}">
    <div class="panel-head example-head"><h2 class="section-title">${a(n)}</h2></div>
    <p class="hint mt8">This example needs the Kleen engine data. Check your connection, then try again.</p>
  </section>`}async function x(n,i={}){let{title:o="Example estimate"}=i;if(!n||typeof n.estimate!="function")return p(o);let e=h,l=m(),t;try{t=await n.estimate({rows:[{model:e.modelId,provider:e.provider,inputTokens:e.inputTokens,outputTokens:e.outputTokens,day:l}],period:{from:l,to:l},context:{region:e.region}})}catch{return p(o)}let s=t&&t.totals;if(!t||t.unavailable||!s||!s.energy||!s.water||!s.water.total||!s.co2)return p(o);let u=t.routing&&t.routing.modelName||e.model,g=t.region&&t.region.name||e.regionName,v=`${u} in ${g} · ${r(e.inputTokens)} input · ${r(e.outputTokens)} output tokens.`;return`<section class="panel example-panel" aria-label="${a(o)}" data-example-estimate>
    <div class="panel-head example-head"><h2 class="section-title">${a(o)}</h2></div>
    <p class="hint">${a(v)}</p>
    <div class="stats example-stats">
      ${c("Energy","energy",s.energy)}
      ${c("Water","water",s.water.total)}
      ${c("CO2","co2",s.co2)}
    </div>
  </section>`}export{h as a,x as b};
