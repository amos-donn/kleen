import{b as Ue,c as pe,d as Ie,e as De,g as Be,h as Fe,i as je}from"./chunk.7P3N2IRF.js";import{a as We,b as He}from"./chunk.XBU2AASJ.js";import{E as J,F as Te,G as qe,H as Oe,L as Me,O as Ne,c as K,q as D,v as B,w as Le}from"./chunk.3BC4UIXR.js";import{d as I}from"./chunk.4C2DYMQE.js";import{a as s,c as $,d as ie,e as W,f as j,g as U,h as Pe,i as ce,k as de}from"./chunk.Q3SV557R.js";function Is(v){let{state:r,getAccount:g,engine:Q,ICON:T,mapUi:Ae,pill:ue,tokenPill:Z,confPill:X,estimatedPill:A,measuredPill:he,gradeOf:Ge,hasAnySource:_e,hasStoredKeyData:me,periodBar:ee,placeText:se,hasCoords:G,userRegionLabel:ze,siteWaterInfo:Ye,siteEnergyInfo:Ve,factorValueHtml:_,providerChainHtml:Ke,buildRows:te,countSourceRows:Je,rangeMathText:Qe}=v;function k(e,t,a=""){return`<div class="kv"><span class="k">${e}${a}</span><span class="v">${t}</span></div>`}function Ze(e){let t=r.breakdown,a,c;t==="provider"?(a=[...e.byProvider].sort((i,n)=>n.tokens-i.tokens),c=i=>I(i.provider)):t==="month"?(a=[...e.byMonth].sort((i,n)=>i.month<n.month?1:-1),c=i=>i.month):(a=[...e.byModel].sort((i,n)=>n.tokens-i.tokens),c=i=>i.model);let l=a.map(i=>{let n=$(i.energy,"energy"),d=$(i.water,"water"),h=$(i.co2,"co2");return`<tr>
      <td><span class="model-name">${s(c(i))}</span>${t==="model"?`<span class="sub hide-mid">${s(I(i.provider))}</span>`:""}</td>
      <td class="r num">${W(i.tokens)}</td>
      <td class="r num">${n.mid}<span class="range">${n.rangeNum} ${n.unit}</span></td>
      <td class="r num">${d.mid}<span class="range">${d.rangeNum} ${d.unit}</span></td>
      <td class="r num">${h.mid}<span class="range">${h.rangeNum} ${h.unit}</span></td>
    </tr>`}).join(""),u=a.map(i=>{let n=$(i.energy,"energy"),d=$(i.water,"water"),h=$(i.co2,"co2");return`<div class="card-sm">
      <div class="c-top"><span class="c-name">${s(c(i))}</span><span class="num muted">${W(i.tokens)} tok</span></div>
      <div class="c-pairs">
        <div class="c-pair"><span>Energy</span><span class="v">${n.mid}</span></div>
        <div class="c-pair"><span>Water</span><span class="v">${d.mid}</span></div>
        <div class="c-pair"><span>CO2</span><span class="v">${h.mid}</span></div>
        <div class="c-pair"><span>Range</span><span class="v">${n.range}</span></div>
      </div>
    </div>`}).join("");return`<section class="panel" aria-label="Breakdown">
    <div class="panel-head">
      <h2 class="section-title">Breakdown</h2>
      <div class="seg" role="group" aria-label="Breakdown by">
        <button type="button" data-action="set-breakdown" data-value="model" aria-pressed="${t==="model"}">By model</button>
        <button type="button" data-action="set-breakdown" data-value="provider" aria-pressed="${t==="provider"}">By provider</button>
        <button type="button" data-action="set-breakdown" data-value="month" aria-pressed="${t==="month"}">By month</button>
      </div>
    </div>
    ${a.length===0?'<p class="hint">No breakdown for this period.</p>':`<div class="table-wrap responsive">
      <table class="table">
        <caption class="sr-only">Usage breakdown by ${s(t)}</caption>
        <thead><tr><th scope="col">Name</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${l}</tbody>
      </table>
      <div class="cards-sm">${u}</div>
    </div>`}
  </section>`}function Xe(e,t,a){let c=r.sources||{},l=e.profile&&e.profile.pue?_(e.profile.pue):"not published",u=e.profile&&e.profile.wue?_(e.profile.wue):"not published",i=e.profile&&e.profile.gridCarbon?_(e.profile.gridCarbon,"g/kWh"):"not published",n=e.profile&&e.profile.gridWater?_(e.profile.gridWater,"L/kWh"):"not published",d=Ye(e.siteWater),h=Ve(e.siteEnergy),w=d?`<span title="${s(d.title)}">${s(d.label)}</span> (${s(d.meta)})`:'<span class="dim">not published</span>',o=h?`${s(h.label)} (${s(h.meta)})`:'<span class="dim">not published</span>',y=Ke(),E=G()&&r.locResolved&&(ze(r.locResolved)||se())||e.areaLabel||e.paths[0]&&e.paths[0].area&&e.paths[0].area.label||se()||"Unknown area",S=r.location.source==="gps"?"browser location":r.location.source==="pin"?"map pin":r.location.area?"area set":"",x=$(e.energy,"energy"),M=$(e.water,"water"),R=$(e.co2,"co2"),ne=e.paths.map(b=>`<div class="path-row">
      <span class="pm">${s(b.model)}</span>
      <span class="pa">${s(b.area.label)}</span>
      <span class="ps">${U(b.share)}</span>
      <span class="pc">${$(b.co2,"co2").mid}</span>
    </div>`).join(""),V=e.sources.map(b=>{let P=c[b.id]||{},H=P.url?` href="${s(P.url)}"`:"";return`<div class="src-item">${T.external}<a${H} target="_blank" rel="noopener noreferrer">${s(P.publisher||b.publisher||"")} — ${s(P.title||b.label)} — ${s(P.date||b.date||"")}</a></div>`}).join(""),oe=t.centers.length>1?`<p class="chain-note">This pin groups ${t.centers.length} centers: ${s(t.centers.map(b=>b.name).join(", "))}. Showing ${s(e.name)}.</p>`:"",re=`${W(e.tokens.mid)} tokens`;return`<section class="chain-panel" aria-live="polite" aria-label="Selected data center">
    <div class="chain-head">
      <div>
        <h3>${s(e.name)}</h3>
        <span class="sub">${s(e.operator)} · ${s(e.region||e.country)} · ${s(e.country)}</span>
      </div>
      ${X(e.confidence)}
    </div>
    ${oe}
    <div class="chain-block">
      <h4>The chain</h4>
      <div class="chain-lines">
        <div class="chain-line"><span class="cl">You</span><span class="cv">${s(E)}${S?` <span class="dim">· ${s(S)}</span>`:""}</span></div>
        <div class="chain-line"><span class="cl">Region</span><span class="cv">${s(e.region?`${e.region}, ${e.country}`:e.country)}</span></div>
        <div class="chain-line"><span class="cl">Center</span><span class="cv">${s(e.name)} · ${s(e.operator)}</span></div>
        ${y?`<div class="chain-line"><span class="cl">Provider</span><span class="cv">${y}</span></div>`:""}
        <div class="chain-line"><span class="cl">Site water</span><span class="cv">${w}</span></div>
        <div class="chain-line"><span class="cl">Site energy</span><span class="cv">${o}</span></div>
        <div class="chain-line"><span class="cl">Yearly</span><span class="cv">CO2 not published · PUE ${l} · WUE ${u}</span></div>
        <div class="chain-line"><span class="cl">Grid</span><span class="cv">carbon ${i} · water ${n}</span></div>
        <div class="chain-line"><span class="cl">÷</span><span class="cv">requests served per year: not published</span></div>
        <div class="chain-line"><span class="cl">=</span><span class="cv">per request: not published</span></div>
      </div>
      <p class="chain-note">Site water and site energy are shown only where the operator reports them. PUE, WUE and grid factors come from the area profile row; proxies and fallbacks carry their row name. Per-request figure = yearly reported total ÷ requests served per year, which is not published.</p>
    </div>
    <div class="chain-block">
      <h4>This period</h4>
      <div class="period-grid">
        <div class="pk"><span class="k">Share of tokens ${A()}</span><span class="v"><span class="mid">${U(e.share)}</span></span></div>
        <div class="pk"><span class="k">Tokens</span><span class="v"><span class="mid">${re}</span></span></div>
        <div class="pk"><span class="k">Energy</span><span class="v"><span class="mid">${x.mid}</span><span class="rng">${x.range}</span></span></div>
        <div class="pk"><span class="k">Water</span><span class="v"><span class="mid">${M.mid}</span><span class="rng">${M.range}</span></span></div>
        <div class="pk"><span class="k">CO2</span><span class="v"><span class="mid">${R.mid}</span><span class="rng">${R.range}</span></span></div>
      </div>
    </div>
    <div class="chain-block">
      <h4>Paths in this pin</h4>
      <div class="paths">${ne}</div>
    </div>
    <div class="chain-block">
      <h4>Sources</h4>
      <div class="src-list">${V||'<span class="hint">No sources listed.</span>'}</div>
    </div>
  </section>`}let $e={model:e=>`${e.model} ${e.provider}`.toLowerCase(),area:e=>(e.area.label||"").toLowerCase(),region:e=>(e.region.name||"").toLowerCase(),center:e=>(e.center.name||"").toLowerCase(),share:e=>e.share,energy:e=>e.energy.mid,water:e=>e.water.mid,co2:e=>e.co2.mid,confidence:e=>({low:0,medium:1,high:2})[Ge(e)]??0};function ve(e){let t=[];e.assumedShare&&t.push({kind:"assumed",field:"Share",from:"OpenRouter host share"});for(let d of e.tags||[])t.push(d);if(!t.length)return"";let a=d=>d.kind==="proxy"?"Proxy":d.kind==="fallback"?"Fallback":"Assumed",c=d=>`${a(d)} ${d.field}: ${d.from}`,l=d=>{let h=d.kind==="assumed"?d.from:`${d.field}: ${d.from}`;return`<span class="tagline"><span class="pill pill-optional tag-pill">${a(d)}</span><span class="from-name">${s(h)}</span></span>`},u=t.slice(0,2),i=t.slice(2),n=i.length?`<span class="tagline dim" title="${s(i.map(c).join("; "))}">+${i.length} more</span>`:"";return`<span class="row-tags">${u.map(l).join("")}${n}</span>`}function es(e){let{key:t,dir:a}=r.sort,c=$e[t]||$e.energy,l=a==="asc"?1:-1,u=r.groupBy,i=n=>u==="center"?`${n.center.name}|${n.center.id}`:`${n.model}|${n.provider}`;return[...e].sort((n,d)=>{let h=i(n),w=i(d);if(h!==w)return h<w?-1:1;let o=c(n),y=c(d);return o<y?-l:o>y?l:0})}function ss(e){let t=es(e.grid),a=r.isWide,c=r.groupBy,l=o=>r.selectedCenter===o.center.id,u=new Set(e.grid.map(o=>o.center.id)).size,i=(o,y,E=!1)=>{let S=r.sort.key===o,x=S&&r.sort.dir==="asc"?T.chevronUp:T.chevronDown;return`<button type="button" class="sortbtn" data-action="sort" data-key="${o}" aria-pressed="${S}" aria-label="Sort by ${s(y)}">${s(y)}${x}</button>`},n=`<tr>
    <th scope="col">${i("model","Model")}</th>
    <th scope="col">${i("area","Area")}</th>
    <th scope="col">${i("region","Region")}</th>
    <th scope="col">${i("center","Data center")}</th>
    <th scope="col" class="r">${i("share","Share")}</th>
    <th scope="col" class="r">${i("energy","Energy")}</th>
    <th scope="col" class="r">${i("water","Water")}</th>
    <th scope="col" class="r">${i("co2","CO2")}</th>
    <th scope="col">${i("confidence","Confidence")}</th>
  </tr>`,d=null,h=[],w=[];for(let o of t){let y=c==="center"?`${o.center.name} · ${o.center.operator}`:`${o.model} · ${I(o.provider)}`;y!==d&&(d=y,h.push(`<tr class="group-row"><td colspan="9">${s(y)}</td></tr>`),w.push(`<div class="group-head">${s(y)}</div>`));let E=$(o.energy,"energy"),S=$(o.water,"water"),x=$(o.co2,"co2"),M=`rg-${o.model}-${o.provider}-${o.center.id}`,R=l(o);h.push(`<tr class="route-row${R?" is-selected":""}" data-action="select-center" data-center="${s(o.center.id)}">
      <td><button type="button" class="row-btn" data-action="select-center" data-center="${s(o.center.id)}" data-focus="${s(M)}" aria-pressed="${R?"true":"false"}" aria-label="${s(`${o.model}, ${o.host?o.host+" via ":""}${o.center.name}, ${U(o.share)} of tokens, confidence ${We}`)}"><span class="model-name">${s(o.model)}</span></button><span class="sub hide-mid">${s(I(o.provider))}${o.host?` · ${s(o.host)}`:""}</span></td>
      <td>${s(o.area.label)}</td>
      <td>${s(o.region.name)}</td>
      <td>${s(o.center.name)}<span class="sub hide-mid">${s(o.center.operator)}</span></td>
      <td class="r num">${U(o.share)}</td>
      <td class="r num">${E.mid}<span class="range">${E.rangeNum} ${E.unit}</span></td>
      <td class="r num">${S.mid}<span class="range">${S.rangeNum} ${S.unit}</span></td>
      <td class="r num">${x.mid}<span class="range">${x.rangeNum} ${x.unit}</span></td>
      <td>${X(o.confidence)}${ve(o)}</td>
    </tr>`),w.push(`<button type="button" class="route-card" data-action="select-center" data-center="${s(o.center.id)}" data-focus="${s(M)}" aria-pressed="${R?"true":"false"}">
      <span class="rc-top"><span class="rc-model">${s(o.model)}</span>${X(o.confidence)}</span>
      <span class="rc-path">${s(o.area.label)} → ${s(o.region.name)} → ${s(o.center.name)}</span>
      <span class="rc-nums"><span><span class="lbl">Share </span>${U(o.share)}</span><span><span class="lbl">CO2 </span>${x.mid}</span><span><span class="lbl">Water </span>${S.mid}</span></span>
      ${ve(o)}
    </button>`)}return`<section class="panel" aria-label="Every route">
    <div class="panel-head">
      <div>
        <h2 class="section-title">Every route</h2>
        <p class="hint mt8">${e.grid.length} rows · ${u} data centers</p>
      </div>
      <div class="route-tools">
        <div class="seg" role="group" aria-label="Group rows">
          <button type="button" data-action="set-group" data-value="model" aria-pressed="${c==="model"}">Rows by model</button>
          <button type="button" data-action="set-group" data-value="center" aria-pressed="${c==="center"}">Rows by center</button>
        </div>
      </div>
    </div>
    <div class="table-wrap scroll" tabindex="0" role="region" aria-label="Every route table, scroll sideways if needed">
      <table class="rg-table">
        <caption class="sr-only">Every route</caption>
        <thead>${n}</thead>
        <tbody>${h.join("")}</tbody>
      </table>
      <div class="rg-cards">${w.join("")}</div>
    </div>
  </section>`}function ts(e){if(!B(g(),"exports")){r.exportStatus=Le(g())?`Exports are locked. Your last export is available on Billing until ${new Date(g().exportGraceUntil).toLocaleDateString("en-US",{day:"numeric",month:"short",year:"numeric"})}.`:J(g(),"exports").text,v.render({keepFocus:!0});return}if(!v.getCurrentResult())return;let t=v.getCurrentExport()||{result:v.getCurrentResult(),range:v.periodRange(),daysCovered:null,savedId:r.openResultId||null},a="",c="",l="";e==="json"?(a=pe(t,"json"),c=JSON.stringify(Ie(t),null,2),l="application/json"):(a=pe(t,"csv"),c=De(t),l="text/csv;charset=utf-8"),v.download(a,c,l),Ue({name:a,text:c,mime:l,at:new Date().toISOString()}),r.exportStatus=`Saved ${a}.`;let u=Be();je(u,{kind:"export",title:`Export ready · ${a}`,text:`Saved ${a} to your downloads.`}),Fe(u),v.render({keepFocus:!0,focusSel:`[data-action="export"][data-kind="${e}"]`})}let p={bottleMl:500,bulbName:"Philips LED Filament Bulb Clear 60W A19 (8 W)",bulbW:8,carName:"2026 Honda Pilot Sport 2WD",carMpg:22,co2PerGal:8887,odysseyEdition:"The Odyssey, Samuel Butler translation (Project Gutenberg eBook #1727)",odysseyWordsLow:117384,odysseyWordsMid:126689,odysseyWordsHigh:129435,odysseyTpwLow:1.29,odysseyTpwMid:1.33,odysseyTpwHigh:1.39};function f(e){return Number.isFinite(e)?e>=100?Math.round(e).toLocaleString("en-US"):e>=10?Number(e.toFixed(1)).toLocaleString("en-US"):Number(e.toFixed(2)).toLocaleString("en-US"):"—"}function ae(e){return Number.isFinite(e)?e>=100?Math.round(e).toLocaleString("en-US"):e>=10?Number(e.toFixed(1)).toLocaleString("en-US"):e>=.01?Number(e.toFixed(2)).toLocaleString("en-US"):e>=.001?Number(e.toFixed(3)).toLocaleString("en-US"):e>0?"<0.001":"0":"—"}function as(e,t){if(t>0&&t<.001)return"under 0.001";let a=c=>c>0&&c<.1?c.toFixed(3):ae(c);return`${a(e)} – ${a(t)}`}function ge(e){let t=Math.max(0,Math.min(1,e)),a=26,l=t*16.5;return`<svg class="bottle" viewBox="0 0 12 28" aria-hidden="true"><path class="b-outline" d="M4 1h4v3.2c0 .8.4 1.3 1 1.9 1 1 1.4 2 1.4 3.4V24a2 2 0 0 1-2 2H3.6a2 2 0 0 1-2-2V9.5c0-1.4.5-2.4 1.4-3.4.6-.6 1-1.1 1-1.9V1Z"/>${t<=0?"":`<rect class="b-fill" x="2.7" y="${(a-l).toFixed(2)}" width="6.6" height="${l.toFixed(2)}" rx="1"/>`}</svg>`}function z(e,t){let a=!!r.eqOpen[e];return`<button type="button" class="eq-toggle" data-action="toggle-eq" data-eq="${s(e)}" data-focus="eq-toggle-${s(e)}" aria-expanded="${a?"true":"false"}" aria-pressed="${a?"true":"false"}" aria-controls="eq-panel-${s(e)}" aria-label="${s(t)}">${T.chevronDown}</button>`}function Y(e){return r.eqOpen[e]?"":" hidden"}let O={bulb:"https://www.usa.lighting.philips.com/consumer/p/led-filament-bulb-clear-60w-a19-e26/046677573478/specifications",car:"https://www.fueleconomy.gov/feg/noframes/50113.shtml",bottle:"https://www.zephyrhillswater.com/products/spring-water/500-ml-bottled-water",odyssey:"https://www.gutenberg.org/ebooks/1727",odysseyText:"https://www.gutenberg.org/cache/epub/1727/pg1727.txt",openaiTokenizer:"https://developers.openai.com/api/docs/tokenizer",finxterTokenizer:"https://blog.finxter.com/openai-tokenizer/"};function ns(){let e=_e(),t=B(g(),"apiKeys"),a=D(g()).name;if(!e){if(!t){let c=me();return`<div class="stack">
        <div class="page-head"><h1>Results</h1><p class="lead">Your results will show here once a source is added.</p></div>
        <section class="panel empty-state" aria-label="${c?"Provider keys locked":"No source yet"}">
          <h2 class="panel-title">${c?"Your provider keys are locked on Free.":"Nothing to show yet."}</h2>
          <p class="hint mt8">${c?`Provider keys connect on Trial and above. Free keeps 30 days of history. Your saved keys and synced usage stay in this browser and come back when you upgrade. On ${s(a)}, enter tokens by hand.`:`On ${s(a)}, enter tokens by hand. Provider keys and exports are on Trial and above.`}</p>
          <p class="mt16 row-actions"><button type="button" class="btn btn-primary" data-action="goto-manual">Enter tokens by hand</button>${c?`<a class="btn btn-secondary" href="${K("Personal")}">Upgrade to Personal</a>`:'<a class="btn btn-secondary" href="#/billing">See Personal plans</a>'}</p>
        </section>
      </div>`}return`<div class="stack">
      <div class="page-head"><h1>Results</h1><p class="lead">Your results will show here once a source is added.</p></div>
      <section class="panel empty-state" aria-label="No source yet">
        <h2 class="panel-title">Nothing to show yet.</h2>
        <p class="hint mt8">Add a key on Connect, or add a manual row.</p>
        <p class="mt16"><a class="btn btn-primary" href="#/">Go to Connect</a></p>
      </section>
    </div>`}return`<div class="stack">
    <div class="page-head"><h1>Results</h1><p class="lead">Nothing matched the current period.</p></div>
    <section aria-label="Period">${ee("r-")}</section>
    <section class="panel empty-state">
      <h2 class="panel-title">No usage found for this period.</h2>
      <p class="hint mt8">Try a longer period, or check the dates on your manual rows.</p>
      <p class="mt16"><button type="button" class="btn btn-secondary" data-action="set-period" data-value="all">Use all dates</button></p>
    </section>
  </div>`}function os(){let e=null,t=null;for(let a of Object.keys(r.usage)){let c=r.usage[a];for(let l of c&&c.rows||[])l.day&&((!e||l.day<e)&&(e=l.day),(!t||l.day>t)&&(t=l.day))}for(let a of r.manual)a.from&&(!e||a.from<e)&&(e=a.from),a.to&&(!t||a.to>t)&&(t=a.to);return{oldest:e,newest:t}}function rs(){let e=D(g()),t=e.historyDays||30,a=os(),c=e.name==="Free"?`Free keeps ${t} days of history.`:`${e.name} keeps ${t} days of history.`;return`<div class="stack">
    <div class="page-head"><h1>Results</h1><p class="lead">Your usage is older than the history on ${s(e.name)}.</p></div>
    <section aria-label="Period">${ee("r-")}</section>
    <section class="panel lock-box" aria-label="Plan history limit">
      <div class="lock-head"><h2 class="section-title">${s(e.name)} keeps ${t} days of history</h2><span class="pill pill-optional">History limit</span></div>
      <p class="lock-line mt8">${s(c)} You have usage${a.oldest&&a.newest?` from ${s(a.oldest)} to ${s(a.newest)}`:""}, which is outside the ${t} day window ending ${s(ce())}.</p>
      <p class="hint mt8">Personal keeps full history. Upgrade to open all of your past usage.</p>
      <p class="mt12 row-actions"><a class="btn btn-primary" href="${K("Personal")}">Upgrade to Personal</a><a class="btn btn-secondary" href="#/billing">See plans</a></p>
    </section>
  </div>`}async function ls(e){r.locProvider=null,v.setCurrentExport(null);let t=null;if(r.openResultId){let m=r.openResultId;t=Oe(g(),Me()).find(F=>F.id===m)||null,t||(r.openResultId=null)}let a,c,l,u=null,i={limited:!1};if(t)l=t.result,a=t.range,c=t.rowCount||0,u=t.daysCovered!=null?t.daysCovered:t.period&&t.period.daysCovered!=null?t.period.daysCovered:null,u==null&&(u=de(a.from,a.to)+1),v.setCurrentResult(l);else{let m=v.periodRange();a=qe(g(),m.from,m.to),i={limited:a.limited};let L=te(a);if(L.length===0){let C=D(g());if(te({from:"0000-01-01",to:"9999-12-31"}).length>0&&C.historyDays){let Re=Te(g());if((Re?te({from:Re,to:ce()}):[]).length===0)return rs()}return ns()}c=Je(a);let F=B(g(),"apiKeys")?Object.values(r.usage).flatMap(C=>C&&C.rows||[]):[];u=Ne(a,r.manual,F);let N=r.location.area?r.areas.find(C=>C.id===r.location.area):null;try{l=await Q.estimate({rows:L,period:{from:a.from,to:a.to},context:{accountCountry:r.location.country||null,area:N?N.id:null,areaLabel:se()||(N?N.site:r.location.country?`${r.location.country} (no area set)`:null),lat:G()?r.location.lat:null,lon:G()?r.location.lon:null,locationSource:r.location.source||null}})}catch{return'<div class="stack"><div class="page-head"><h1>Results</h1></div><section class="panel"><p class="err" role="alert">Could not build the estimate from these rows.</p></section></div>'}if(e!==v.getRenderSeq())return null;v.setCurrentResult(l)}if(e!==v.getRenderSeq())return null;if(v.setCurrentResult(l),v.setCurrentExport({result:l,range:{from:a.from,to:a.to},rowCount:c,daysCovered:u,savedId:t?t.id:null}),!r.sources||Object.keys(r.sources).length===0)try{r.sources=await Q.getSources()}catch{}if(r.locProvider=null,G()){let m=[...l.grid].sort((C,Ee)=>Ee.energy.mid-C.energy.mid),L=r.selectedCenter?m.find(C=>C.center.id===r.selectedCenter):null;L||(L=m[0]||null);let F=L?L.provider:"auto",N=L?L.model:t&&t.models&&t.models[0]||l.byModel[0]&&l.byModel[0].model;if(N)try{r.locProvider=await Q.resolveProviderLocation({lat:r.location.lat,lon:r.location.lon,provider:F,model:N})}catch{r.locProvider=null}}if(e!==v.getRenderSeq())return null;let n=l.totals,d=$(n.energy,"energy"),h=$(n.water.total,"water"),w=$(n.co2,"co2"),o=$(n.water.direct,"water"),y=$(n.water.indirect,"water"),E=p.bulbW/1e3,S=n.energy.low/E,x=n.energy.mid/E,M=n.energy.high/E,R=p.co2PerGal/p.carMpg,ne=n.co2.low/R,V=n.co2.mid/R,oe=n.co2.high/R,re=n.water.total.low/p.bottleMl*1e3,b=n.water.total.mid/p.bottleMl*1e3,P=n.water.total.high/p.bottleMl*1e3,H=n.tokens.in+n.tokens.out,be=p.odysseyWordsLow*p.odysseyTpwLow,ye=p.odysseyWordsMid*p.odysseyTpwMid,fe=p.odysseyWordsHigh*p.odysseyTpwHigh,is=H/fe,we=H/ye,cs=H/be,ds=Math.min(5,Math.ceil(b)),ke="";for(let m=0;m<ds;m++)ke+=ge(b-m);let Se=Math.min(2e3,Math.ceil(P)),xe="";for(let m=0;m<Se;m++)xe+=ge(1);let le=!!r.eqOpen.bottles,ps=P>5?`<button type="button" class="eq-more-toggle" data-action="toggle-eq" data-eq="bottles" data-focus="eq-toggle-bottles" aria-expanded="${le?"true":"false"}" aria-pressed="${le?"true":"false"}" aria-controls="eq-panel-bottles">Show every bottle (${f(Se)} at most use)<span class="eq-chev">${T.chevronDown}</span></button>
      <div class="eq-more-panel" id="eq-panel-bottles"${le?"":" hidden"}><div class="eq-bottles mt8">${xe}</div>${P>2e3?'<p class="hint mt8">Showing the first 2,000 bottles.</p>':""}</div>`:"",us=`<div class="eq-panel" id="eq-panel-energy"${Y("energy")}>
      <p class="eq-detail"><strong>≈ ${f(x)} hours</strong> of running a ${s(p.bulbName)}.</p>
      <p class="eq-range">Range: ${f(S)} – ${f(M)} hours</p>
      <p class="hint">Comparison figure: ${p.bulbW} W bulb. One hour uses ${p.bulbW} Wh. Source: <a href="${O.bulb}" target="_blank" rel="noopener noreferrer">Philips product specifications, wattage 8 W</a>.</p>
    </div>`,hs=`<div class="eq-panel" id="eq-panel-water"${Y("water")}>
      <p class="eq-detail"><strong>≈ ${f(b)} bottles</strong> of water (${p.bottleMl} mL each).</p>
      <p class="eq-range">Range: ${f(re)} – ${f(P)} bottles</p>
      <div class="eq-bottles" aria-hidden="true">${ke}</div>
      ${ps}
      <p class="hint">Comparison figure: ${p.bottleMl} mL bottle.${Math.abs(b-Math.floor(b))>.05?" Part-filled bottles show the part.":""} Source: <a href="${O.bottle}" target="_blank" rel="noopener noreferrer">Zephyrhills, 500 mL bottled water</a>.</p>
    </div>`,ms=`<div class="eq-panel" id="eq-panel-co2"${Y("co2")}>
      <p class="eq-detail"><strong>≈ ${f(V)} miles</strong> in a ${s(p.carName)}.</p>
      <p class="eq-range">Range: ${f(ne)} – ${f(oe)} miles</p>
      <p class="hint">Comparison figures: EPA combined ${p.carMpg} mpg and ${p.co2PerGal.toLocaleString("en-US")} g CO2 per gallon of gasoline. Source: <a href="${O.car}" target="_blank" rel="noopener noreferrer">fueleconomy.gov, 2026 Honda Pilot FWD</a>.</p>
    </div>`,$s=`<div class="eq-panel" id="eq-panel-tokens"${Y("tokens")}>
      <p class="eq-detail"><strong>≈ ${ae(we)} copies</strong> of ${s(p.odysseyEdition)}.</p>
      <p class="eq-range">Range: ${as(is,cs)} copies</p>
      <p class="eq-range">Words per copy: ${p.odysseyWordsLow.toLocaleString("en-US")} – ${p.odysseyWordsHigh.toLocaleString("en-US")} (mid ${p.odysseyWordsMid.toLocaleString("en-US")})</p>
      <p class="eq-range">Tokens per copy: ≈ ${Math.round(be).toLocaleString("en-US")} – ${Math.round(fe).toLocaleString("en-US")} (mid ≈ ${Math.round(ye).toLocaleString("en-US")})</p>
      <p class="hint">Edition and word count: Samuel Butler translation, Project Gutenberg eBook #1727. Word count counted for Kleen from the <a href="${O.odysseyText}" target="_blank" rel="noopener noreferrer">Project Gutenberg plain text</a> (also on the <a href="${O.odyssey}" target="_blank" rel="noopener noreferrer">eBook page</a>): ${p.odysseyWordsLow.toLocaleString("en-US")} words in the 24 books only; ${p.odysseyWordsMid.toLocaleString("en-US")} with the translator's footnotes; ${p.odysseyWordsHigh.toLocaleString("en-US")} for the whole edition with front matter and footnotes.</p>
      <p class="hint">Assumption: English prose with a modern OpenAI tokenizer. OpenAI's rule of thumb is 100 tokens ≈ 75 words (${p.odysseyTpwMid} tokens per word): <a href="${O.openaiTokenizer}" target="_blank" rel="noopener noreferrer">OpenAI Tokenizer docs</a>. Measured English prose on OpenAI's o200k_base tokenizer is ${p.odysseyTpwLow} tokens per word on average and up to ${p.odysseyTpwHigh} across 10 Gutenberg books: <a href="${O.finxterTokenizer}" target="_blank" rel="noopener noreferrer">Finxter, OpenAI Tokenizer Tested</a>. Other tokenizers can differ.</p>
    </div>`,vs=`<section class="panel" aria-label="Totals">
    <h2 class="sr-only">Totals</h2>
    <div class="totals">
      <div class="total">
        <div class="t-label"><span class="t-name">Tokens</span>${Z(n)}</div>
        <div class="t-value-row"><span class="t-big">${W(H)}</span><span class="t-eq">≈ ${ae(we)} copies of The Odyssey</span>${z("tokens","Token comparison details")}</div>
        <span class="t-range">in ${W(n.tokens.in)} · out ${W(n.tokens.out)}</span>
        ${$s}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">Energy</span>${A()}</div>
        <div class="t-value-row"><span class="t-big">${d.mid}</span><span class="t-eq">≈ ${f(x)} h of a Philips 8 W LED bulb</span>${z("energy","Energy comparison details")}</div>
        <span class="t-range">${d.range}</span>
        ${us}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">Water</span>${A()}</div>
        <div class="t-value-row"><span class="t-big">${h.mid}</span><span class="t-eq">≈ ${f(b)} bottles of water</span>${z("water","Water comparison details")}</div>
        <span class="t-range">${h.range}</span>
        ${hs}
        <span class="t-detail">direct ${o.mid} · indirect ${y.mid}</span>
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">CO2</span>${A()}</div>
        <div class="t-value-row"><span class="t-big">${w.mid}</span><span class="t-eq">≈ ${f(V)} mi in a 2026 Honda Pilot</span>${z("co2","CO2 comparison details")}</div>
        <span class="t-range">${w.range}</span>
        ${ms}
      </div>
    </div>
  </section>`,gs=u??de(a.from,a.to)+1,q=[];n.trainingShare&&q.push(k("Training share (optional, not added)",ie(n.trainingShare,"energy"),ue("optional","Optional","hollow"))),n.embodied&&q.push(k("Embodied CO2 (optional, not added)",ie(n.embodied,"co2"),ue("optional","Optional","hollow"))),q.push(k("Region split","Likely, see map","")),q.push(k("CO2",`<span title="${s(w.range)}">${w.mid}</span>`)),q.push(k("Indirect water",y.mid)),q.push(k("Direct water",o.mid)),q.push(k("Energy",d.mid));let bs=`<section class="panel" aria-label="Reported and estimated">
    <div class="panel-head"><h2 class="section-title">Reported or estimated</h2></div>
    <div class="mve">
      <div>
        <h3>Reported or entered</h3>
        ${k("Tokens in",`<span>${j(n.tokens.in)}</span> ${Z(n)}`)}
        ${k("Tokens out",`<span>${j(n.tokens.out)}</span> ${Z(n)}`)}
        ${k("Requests",n.requests.value!=null?j(n.requests.value)+" "+he():"—")}
        ${k("Spend",n.spend.value!=null?Pe(n.spend.value)+" "+he():"—")}
        ${k("Days covered",j(gs))}
      </div>
      <div>
        <h3>Estimated</h3>
        ${q.join("")}
      </div>
    </div>
    ${l.notes&&l.notes.length?`<details class="mt12" ${l.notes.length<=3?"open":""}><summary class="hint" style="cursor:pointer">Engine notes (${l.notes.length})</summary><ul class="notes mt8" aria-label="Engine notes">${l.notes.map(m=>`<li>${s(m)}</li>`).join("")}</ul></details>`:""}
  </section>`,ys="",fs=`<div class="mt16">${v.mapMod.renderMapSection(l,Ae)}</div>`,ws=B(g(),"exports")?`<section class="panel" aria-label="Export">
    <div class="panel-head"><h2 class="section-title">Export</h2></div>
    <p class="hint">Exports cover the period on screen, from ${s(a.from)} to ${s(a.to)}. JSON holds the full result. CSV holds one row per route with tokens, units, ranges and source ids. Neither file holds a key.</p>
    <div class="export-row mt12">
      <button type="button" class="btn btn-secondary" data-action="export" data-kind="json">${T.download}Export JSON</button>
      <button type="button" class="btn btn-secondary" data-action="export" data-kind="csv">${T.download}Export CSV</button>
    </div>
    <p class="export-status" role="status">${s(r.exportStatus)}</p>
  </section>`:`<section class="panel" aria-label="Export">
    <div class="panel-head"><h2 class="section-title">Export</h2><span class="pill pill-optional">Locked</span></div>
    <p class="hint">Exports cover the period on screen, from ${s(a.from)} to ${s(a.to)}. JSON holds the full result. CSV holds one row per route with tokens, units, ranges and source ids.</p>
    <p class="lock-line mt8">${s(J(g(),"exports").text)}</p>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${s(J(g(),"exports").ctaLabel)}</a></p>
  </section>`,Ce=[...new Set((l.byModel||[]).map(m=>m.provider))],ks=Ce.length?` Provider used: ${Ce.map(m=>I(m)).join(", ")}${l.meta&&l.meta.providerMode==="auto"?" (auto route)":""}.`:"",Ss=`${t?`Saved result from ${t.day}. `:""}${a.from} to ${a.to}. ${c} usage ${c===1?"row":"rows"} went into the engine.${ks}`,xs=`<div class="result-notes mt12">
    <p class="hint range-math" data-range-arithmetic>${s(Qe)}</p>
    <p class="hint" data-confidence-note>${s(He)}</p>
  </div>`,Cs=!t&&!B(g(),"apiKeys")&&me()?`<section class="panel lock-box" aria-label="Plan provider key limit"><p class="hint">Provider keys connect on Trial and above. Your saved keys and synced usage are hidden on ${s(D(g()).name)}. <a href="#/billing">See plans</a></p></section>`:"",Es=`<section class="panel" aria-label="Save result">
    <div class="panel-head"><h2 class="section-title">Save result</h2><span class="pill pill-optional">${s(a.from)} to ${s(a.to)}</span></div>
    <p class="hint">Viewing Results does not save anything. Save result adds one row for this period to Dashboard. Saving the same period again updates that row.</p>
    <div class="row-actions mt12">
      <button type="button" class="btn btn-primary" data-action="save-result">Save result</button>
    </div>
    <p class="hint mt8" role="status" data-save-note>${s(r.saveNote||"")}</p>
  </section>`;return`<div class="stack">
    <div class="page-head">
      <h1>Results</h1>
      <p class="lead">${s(Ss)}</p>
    </div>
    ${t?`<section class="panel saved-banner" aria-label="Saved result"><p class="hint">Viewing a saved result from ${s(t.day)}. <button type="button" class="linkbtn" data-action="close-saved">Back to current calculation</button></p></section>`:""}
    ${Cs}
    <section aria-label="Period">${ee("r-")}${ys}</section>
    ${i.limited?`<section class="panel lock-box" aria-label="Plan history limit"><p class="hint">Free keeps ${D(g()).historyDays} days of history. Showing ${s(a.from)} to ${s(a.to)}. Longer periods are on Trial and above. <a href="${K("Personal")}">Upgrade to Personal</a> <a href="#/billing">See plans</a></p></section>`:""}
    ${Es}
    ${vs}
    ${xs}
    ${bs}
    ${Ze(l)}
    ${fs}
    ${ss(l)}
    ${ws}
  </div>`}return{viewResults:ls,chainPanel:Xe,doExport:ts}}export{Is as createResults};
