import{b as Be,c as $e,d as De,e as Fe,g as je,h as Ae,i as Ge}from"./chunk.63UYN3XJ.js";import{a as Ue,b as Ie}from"./chunk.XBU2AASJ.js";import{A as Q,B as me,C as qe,D as Ne,H as We,K as He,m as D,r as F,s as Te}from"./chunk.HME2GBCC.js";import"./chunk.4Q5HE5QJ.js";import{d as B}from"./chunk.4C2DYMQE.js";import{a as s,c as v,d as pe,e as W,f as j,g as I,h as Me,i as ue,k as he}from"./chunk.Q3SV557R.js";import{b as J}from"./chunk.RRHUPC23.js";var Z=h=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${h}</svg>`,T={download:Z('<path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/>'),external:Z('<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),chevronDown:Z('<path d="m6 9 6 6 6-6"/>'),chevronUp:Z('<path d="m6 15 6-6 6 6"/>')};function _e(h){let o=h&&h.region;return o&&o.mode==="selected"?o.line||`Region: ${o.name||o.code}.`:"No region selected. Kleen uses the default provider routing split."}function js(h){let{state:o,getAccount:g,engine:X,mapUi:ze,pill:ge,tokenPill:ee,confPill:se,estimatedPill:A,measuredPill:ve,gradeOf:Ve,hasAnySource:Ke,hasStoredKeyData:be,periodBar:te,placeText:ae,hasCoords:G,userRegionLabel:Ye,siteWaterInfo:Je,siteEnergyInfo:Qe,factorValueHtml:_,providerChainHtml:Ze,buildRows:ne,countSourceRows:Xe,rangeMathText:es}=h;function k(e,t,a=""){return`<div class="kv"><span class="k">${e}${a}</span><span class="v">${t}</span></div>`}function ss(e){let t=o.breakdown,a,c;t==="provider"?(a=[...e.byProvider].sort((i,n)=>n.tokens-i.tokens),c=i=>B(i.provider)):t==="month"?(a=[...e.byMonth].sort((i,n)=>i.month<n.month?1:-1),c=i=>i.month):(a=[...e.byModel].sort((i,n)=>n.tokens-i.tokens),c=i=>i.model);let l=a.map(i=>{let n=v(i.energy,"energy"),d=v(i.water,"water"),m=v(i.co2,"co2");return`<tr>
      <td><span class="model-name">${s(c(i))}</span>${t==="model"?`<span class="sub hide-mid">${s(B(i.provider))}</span>`:""}</td>
      <td class="r num">${W(i.tokens)}</td>
      <td class="r num">${n.mid}<span class="range">${n.rangeNum} ${n.unit}</span></td>
      <td class="r num">${d.mid}<span class="range">${d.rangeNum} ${d.unit}</span></td>
      <td class="r num">${m.mid}<span class="range">${m.rangeNum} ${m.unit}</span></td>
    </tr>`}).join(""),u=a.map(i=>{let n=v(i.energy,"energy"),d=v(i.water,"water"),m=v(i.co2,"co2");return`<div class="card-sm">
      <div class="c-top"><span class="c-name">${s(c(i))}</span><span class="num muted">${W(i.tokens)} tok</span></div>
      <div class="c-pairs">
        <div class="c-pair"><span>Energy</span><span class="v">${n.mid}</span></div>
        <div class="c-pair"><span>Water</span><span class="v">${d.mid}</span></div>
        <div class="c-pair"><span>CO2</span><span class="v">${m.mid}</span></div>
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
  </section>`}function ts(e,t,a){let c=o.sources||{},l=e.profile&&e.profile.pue?_(e.profile.pue):"not published",u=e.profile&&e.profile.wue?_(e.profile.wue):"not published",i=e.profile&&e.profile.gridCarbon?_(e.profile.gridCarbon,"g/kWh"):"not published",n=e.profile&&e.profile.gridWater?_(e.profile.gridWater,"L/kWh"):"not published",d=Je(e.siteWater),m=Qe(e.siteEnergy),w=d?`<span title="${s(d.title)}">${s(d.label)}</span> (${s(d.meta)})`:'<span class="dim">not published</span>',r=m?`${s(m.label)} (${s(m.meta)})`:'<span class="dim">not published</span>',y=Ze(),R=G()&&o.locResolved&&(Ye(o.locResolved)||ae())||e.areaLabel||e.paths[0]&&e.paths[0].area&&e.paths[0].area.label||ae()||"Unknown area",S=o.location.source==="gps"?"browser location":o.location.source==="pin"?"map pin":o.location.area?"area set":"",C=v(e.energy,"energy"),N=v(e.water,"water"),x=v(e.co2,"co2"),re=e.paths.map(b=>`<div class="path-row">
      <span class="pm">${s(b.model)}</span>
      <span class="pa">${s(b.area.label)}</span>
      <span class="ps">${I(b.share)}</span>
      <span class="pc">${v(b.co2,"co2").mid}</span>
    </div>`).join(""),K=e.sources.map(b=>{let E=c[b.id]||{},H=E.url?` href="${s(E.url)}"`:"";return`<div class="src-item">${T.external}<a${H} target="_blank" rel="noopener noreferrer">${s(E.publisher||b.publisher||"")} — ${s(E.title||b.label)} — ${s(E.date||b.date||"")}</a></div>`}).join(""),le=t.centers.length>1?`<p class="chain-note">This pin groups ${t.centers.length} centers: ${s(t.centers.map(b=>b.name).join(", "))}. Showing ${s(e.name)}.</p>`:"",ie=`${W(e.tokens.mid)} tokens`;return`<section class="chain-panel" aria-live="polite" aria-label="Selected data center">
    <div class="chain-head">
      <div>
        <h3>${s(e.name)}</h3>
        <span class="sub">${s(e.operator)} · ${s(e.region||e.country)} · ${s(e.country)}</span>
      </div>
      ${se(e.confidence)}
    </div>
    ${le}
    <div class="chain-block">
      <h4>The chain</h4>
      <div class="chain-lines">
        <div class="chain-line"><span class="cl">You</span><span class="cv">${s(R)}${S?` <span class="dim">· ${s(S)}</span>`:""}</span></div>
        <div class="chain-line"><span class="cl">Region</span><span class="cv">${s(e.region?`${e.region}, ${e.country}`:e.country)}</span></div>
        <div class="chain-line"><span class="cl">Center</span><span class="cv">${s(e.name)} · ${s(e.operator)}</span></div>
        ${y?`<div class="chain-line"><span class="cl">Provider</span><span class="cv">${y}</span></div>`:""}
        <div class="chain-line"><span class="cl">Site water</span><span class="cv">${w}</span></div>
        <div class="chain-line"><span class="cl">Site energy</span><span class="cv">${r}</span></div>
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
        <div class="pk"><span class="k">Share of tokens ${A()}</span><span class="v"><span class="mid">${I(e.share)}</span></span></div>
        <div class="pk"><span class="k">Tokens</span><span class="v"><span class="mid">${ie}</span></span></div>
        <div class="pk"><span class="k">Energy</span><span class="v"><span class="mid">${C.mid}</span><span class="rng">${C.range}</span></span></div>
        <div class="pk"><span class="k">Water</span><span class="v"><span class="mid">${N.mid}</span><span class="rng">${N.range}</span></span></div>
        <div class="pk"><span class="k">CO2</span><span class="v"><span class="mid">${x.mid}</span><span class="rng">${x.range}</span></span></div>
      </div>
    </div>
    <div class="chain-block">
      <h4>Paths in this pin</h4>
      <div class="paths">${re}</div>
    </div>
    <div class="chain-block">
      <h4>Sources</h4>
      <div class="src-list">${K||'<span class="hint">No sources listed.</span>'}</div>
    </div>
  </section>`}let ye={model:e=>`${e.model} ${e.provider}`.toLowerCase(),area:e=>(e.area.label||"").toLowerCase(),region:e=>(e.region.name||"").toLowerCase(),center:e=>(e.center.name||"").toLowerCase(),share:e=>e.share,energy:e=>e.energy.mid,water:e=>e.water.mid,co2:e=>e.co2.mid,confidence:e=>({low:0,medium:1,high:2})[Ve(e)]??0};function fe(e){let t=[];e.assumedShare&&t.push({kind:"assumed",field:"Share",from:"OpenRouter host share"});for(let d of e.tags||[])t.push(d);if(!t.length)return"";let a=d=>d.kind==="proxy"?"Proxy":d.kind==="fallback"?"Fallback":"Assumed",c=d=>`${a(d)} ${d.field}: ${d.from}`,l=d=>{let m=d.kind==="assumed"?d.from:`${d.field}: ${d.from}`;return`<span class="tagline"><span class="pill pill-optional tag-pill">${a(d)}</span><span class="from-name">${s(m)}</span></span>`},u=t.slice(0,2),i=t.slice(2),n=i.length?`<span class="tagline dim" title="${s(i.map(c).join("; "))}">+${i.length} more</span>`:"";return`<span class="row-tags">${u.map(l).join("")}${n}</span>`}function as(e){let{key:t,dir:a}=o.sort,c=ye[t]||ye.energy,l=a==="asc"?1:-1,u=o.groupBy,i=n=>u==="center"?`${n.center.name}|${n.center.id}`:`${n.model}|${n.provider}`;return[...e].sort((n,d)=>{let m=i(n),w=i(d);if(m!==w)return m<w?-1:1;let r=c(n),y=c(d);return r<y?-l:r>y?l:0})}function ns(e){let t=as(e.grid),a=o.isWide,c=o.groupBy,l=r=>o.selectedCenter===r.center.id,u=new Set(e.grid.map(r=>r.center.id)).size,i=(r,y,R=!1)=>{let S=o.sort.key===r,C=S&&o.sort.dir==="asc"?T.chevronUp:T.chevronDown;return`<button type="button" class="sortbtn" data-action="sort" data-key="${r}" aria-pressed="${S}" aria-label="Sort by ${s(y)}">${s(y)}${C}</button>`},n=`<tr>
    <th scope="col">${i("model","Model")}</th>
    <th scope="col">${i("area","Area")}</th>
    <th scope="col">${i("region","Region")}</th>
    <th scope="col">${i("center","Data center")}</th>
    <th scope="col" class="r">${i("share","Share")}</th>
    <th scope="col" class="r">${i("energy","Energy")}</th>
    <th scope="col" class="r">${i("water","Water")}</th>
    <th scope="col" class="r">${i("co2","CO2")}</th>
    <th scope="col">${i("confidence","Confidence")}</th>
  </tr>`,d=null,m=[],w=[];for(let r of t){let y=c==="center"?`${r.center.name} · ${r.center.operator}`:`${r.model} · ${B(r.provider)}`;y!==d&&(d=y,m.push(`<tr class="group-row"><td colspan="9">${s(y)}</td></tr>`),w.push(`<div class="group-head">${s(y)}</div>`));let R=v(r.energy,"energy"),S=v(r.water,"water"),C=v(r.co2,"co2"),N=`rg-${r.model}-${r.provider}-${r.center.id}`,x=l(r);m.push(`<tr class="route-row${x?" is-selected":""}" data-action="select-center" data-center="${s(r.center.id)}">
      <td><button type="button" class="row-btn" data-action="select-center" data-center="${s(r.center.id)}" data-focus="${s(N)}" aria-pressed="${x?"true":"false"}" aria-label="${s(`${r.model}, ${r.host?r.host+" via ":""}${r.center.name}, ${I(r.share)} of tokens, confidence ${Ue}`)}"><span class="model-name">${s(r.model)}</span></button><span class="sub hide-mid">${s(B(r.provider))}${r.host?` · ${s(r.host)}`:""}</span></td>
      <td>${s(r.area.label)}</td>
      <td>${s(r.region.name)}</td>
      <td>${s(r.center.name)}<span class="sub hide-mid">${s(r.center.operator)}</span></td>
      <td class="r num">${I(r.share)}</td>
      <td class="r num">${R.mid}<span class="range">${R.rangeNum} ${R.unit}</span></td>
      <td class="r num">${S.mid}<span class="range">${S.rangeNum} ${S.unit}</span></td>
      <td class="r num">${C.mid}<span class="range">${C.rangeNum} ${C.unit}</span></td>
      <td>${se(r.confidence)}${fe(r)}</td>
    </tr>`),w.push(`<button type="button" class="route-card" data-action="select-center" data-center="${s(r.center.id)}" data-focus="${s(N)}" aria-pressed="${x?"true":"false"}">
      <span class="rc-top"><span class="rc-model">${s(r.model)}</span>${se(r.confidence)}</span>
      <span class="rc-path">${s(r.area.label)} → ${s(r.region.name)} → ${s(r.center.name)}</span>
      <span class="rc-nums"><span><span class="lbl">Share </span>${I(r.share)}</span><span><span class="lbl">CO2 </span>${C.mid}</span><span><span class="lbl">Water </span>${S.mid}</span></span>
      ${fe(r)}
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
        <tbody>${m.join("")}</tbody>
      </table>
      <div class="rg-cards">${w.join("")}</div>
    </div>
  </section>`}function os(e){if(!F(g(),"exports")){o.exportStatus=Te(g())?`Exports are locked. Your last export is available on Billing until ${new Date(g().exportGraceUntil).toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric"})}.`:Q(g(),"exports").text,h.render({keepFocus:!0});return}if(!h.getCurrentResult())return;let t=h.getCurrentExport()||{result:h.getCurrentResult(),range:h.periodRange(),daysCovered:null,savedId:o.openResultId||null},a="",c="",l="";e==="json"?(a=$e(t,"json"),c=JSON.stringify(De(t),null,2),l="application/json"):(a=$e(t,"csv"),c=Fe(t),l="text/csv;charset=utf-8"),h.download(a,c,l),Be({name:a,text:c,mime:l,at:new Date().toISOString()}),o.exportStatus=`Saved ${a}.`;let u=je();Ge(u,{kind:"export",title:`Export ready · ${a}`,text:`Saved ${a} to your downloads. ${_e(t.result)}`}),Ae(u),h.render({keepFocus:!0,focusSel:`[data-action="export"][data-kind="${e}"]`})}let p={bottleMl:500,bulbName:"Philips LED Filament Bulb Clear 60W A19 (8 W)",bulbW:8,carName:"2026 Honda Pilot Sport 2WD",carMpg:22,co2PerGal:8887,odysseyEdition:"The Odyssey, Samuel Butler translation (Project Gutenberg eBook #1727)",odysseyWordsLow:117384,odysseyWordsMid:126689,odysseyWordsHigh:129435,odysseyTpwLow:1.29,odysseyTpwMid:1.33,odysseyTpwHigh:1.39};function f(e){return Number.isFinite(e)?e>=100?Math.round(e).toLocaleString("en-US"):e>=10?Number(e.toFixed(1)).toLocaleString("en-US"):Number(e.toFixed(2)).toLocaleString("en-US"):"—"}function oe(e){return Number.isFinite(e)?e>=100?Math.round(e).toLocaleString("en-US"):e>=10?Number(e.toFixed(1)).toLocaleString("en-US"):e>=.01?Number(e.toFixed(2)).toLocaleString("en-US"):e>=.001?Number(e.toFixed(3)).toLocaleString("en-US"):e>0?"<0.001":"0":"—"}function rs(e,t){if(t>0&&t<.001)return"under 0.001";let a=c=>c>0&&c<.1?c.toFixed(3):oe(c);return`${a(e)} – ${a(t)}`}function we(e){let t=Math.max(0,Math.min(1,e)),a=26,l=t*16.5;return`<svg class="bottle" viewBox="0 0 12 28" aria-hidden="true"><path class="b-outline" d="M4 1h4v3.2c0 .8.4 1.3 1 1.9 1 1 1.4 2 1.4 3.4V24a2 2 0 0 1-2 2H3.6a2 2 0 0 1-2-2V9.5c0-1.4.5-2.4 1.4-3.4.6-.6 1-1.1 1-1.9V1Z"/>${t<=0?"":`<rect class="b-fill" x="2.7" y="${(a-l).toFixed(2)}" width="6.6" height="${l.toFixed(2)}" rx="1"/>`}</svg>`}function z(e,t){let a=!!o.eqOpen[e];return`<button type="button" class="eq-toggle" data-action="toggle-eq" data-eq="${s(e)}" data-focus="eq-toggle-${s(e)}" aria-expanded="${a?"true":"false"}" aria-pressed="${a?"true":"false"}" aria-controls="eq-panel-${s(e)}" aria-label="${s(t)}">${T.chevronDown}</button>`}function V(e){return o.eqOpen[e]?"":" hidden"}let q={bulb:"https://www.usa.lighting.philips.com/consumer/p/led-filament-bulb-clear-60w-a19-e26/046677573478/specifications",car:"https://www.fueleconomy.gov/feg/noframes/50113.shtml",bottle:"https://www.zephyrhillswater.com/products/spring-water/500-ml-bottled-water",odyssey:"https://www.gutenberg.org/ebooks/1727",odysseyText:"https://www.gutenberg.org/cache/epub/1727/pg1727.txt",openaiTokenizer:"https://developers.openai.com/api/docs/tokenizer",finxterTokenizer:"https://blog.finxter.com/openai-tokenizer/"};function ls(){let e=Ke(),t=F(g(),"apiKeys"),a=D(g()).name;if(!e){if(!t){let c=be();return`<div class="stack">
        <div class="page-head"><h1>Results</h1><p class="lead">Your results will show here once a source is added.</p></div>
        <section class="panel empty-state" aria-label="${c?"Provider keys locked":"No source yet"}">
          <h2 class="panel-title">${c?"Your provider keys are locked on Free.":"Nothing to show yet."}</h2>
          <p class="hint mt8">${c?`Provider keys connect on Trial and above. Free keeps 30 days of history. Your saved keys and synced usage stay in this browser and come back when you upgrade. On ${s(a)}, enter tokens by hand.`:`On ${s(a)}, enter tokens by hand. Provider keys and exports are on Trial and above.`}</p>
          <p class="mt16 row-actions"><button type="button" class="btn btn-primary" data-action="goto-manual">Enter tokens by hand</button>${c?`<a class="btn btn-secondary" href="${J("Personal")}">Upgrade to Personal</a>`:'<a class="btn btn-secondary" href="#/billing">See plans</a>'}</p>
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
    <section aria-label="Period">${te("r-")}</section>
    <section class="panel empty-state">
      <h2 class="panel-title">No usage found for this period.</h2>
      <p class="hint mt8">Try a longer period, or check the dates on your manual rows.</p>
      <p class="mt16"><button type="button" class="btn btn-secondary" data-action="set-period" data-value="all">Use all dates</button></p>
    </section>
  </div>`}function is(){let e=null,t=null;for(let a of Object.keys(o.usage)){let c=o.usage[a];for(let l of c&&c.rows||[])l.day&&((!e||l.day<e)&&(e=l.day),(!t||l.day>t)&&(t=l.day))}for(let a of o.manual)a.from&&(!e||a.from<e)&&(e=a.from),a.to&&(!t||a.to>t)&&(t=a.to);return{oldest:e,newest:t}}function ke(e){let t=D(g()),a=t.historyDays||30,c=is(),l=me(g()),u=ue(),i=t.name==="Free"?`Free keeps ${a} days of history.`:`${t.name} keeps ${a} days of history.`,d=!!(e&&e.to&&l&&e.to<l)?`The selected period ends ${s(e.to)}, before the ${a} day window from ${s(l)} to ${s(u)}.`:`You have usage${c.oldest&&c.newest?` from ${s(c.oldest)} to ${s(c.newest)}`:""}, which is outside the ${a} day window ending ${s(u)}.`;return`<div class="stack">
    <div class="page-head"><h1>Results</h1><p class="lead">Your usage is older than the history on ${s(t.name)}.</p></div>
    <section aria-label="Period">${te("r-")}</section>
    <section class="panel lock-box" aria-label="Plan history limit">
      <div class="lock-head"><h2 class="section-title">${s(t.name)} keeps ${a} days of history</h2><span class="pill pill-optional">History limit</span></div>
      <p class="lock-line mt8">${s(i)} ${d}</p>
      <p class="hint mt8">Personal keeps full history. Upgrade to open all of your past usage.</p>
      <p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="set-period" data-value="30d">Show last 30 days</button><a class="btn btn-primary" href="${J("Personal")}">Upgrade to Personal</a><a class="btn btn-secondary" href="#/billing">See plans</a></p>
    </section>
  </div>`}async function cs(e){o.locProvider=null,h.setCurrentExport(null);let t=null;if(o.openResultId){let $=o.openResultId;t=Ne(g(),We()).find(U=>U.id===$)||null,t||(o.openResultId=null)}let a,c,l,u=null,i={limited:!1};if(t)l=t.result,a=t.range,c=t.rowCount||0,u=t.daysCovered!=null?t.daysCovered:t.period&&t.period.daysCovered!=null?t.period.daysCovered:null,u==null&&(u=he(a.from,a.to)+1),h.setCurrentResult(l);else{let $=h.periodRange();a=qe(g(),$.from,$.to),i={limited:a.limited};let O=D(g()),U=ne(a);if(U.length===0){if(i.limited&&O.historyDays)return ke(a);if(ne({from:"0000-01-01",to:"9999-12-31"}).length>0&&O.historyDays){let de=me(g());if((de?ne({from:de,to:ue()}):[]).length===0)return ke(a)}return ls()}c=Xe(a);let Y=F(g(),"apiKeys")?Object.values(o.usage).flatMap(M=>M&&M.rows||[]):[];u=He(a,o.manual,Y);let P=o.location.area?o.areas.find(M=>M.id===o.location.area):null;try{l=await X.estimate({rows:U,period:{from:a.from,to:a.to},context:{region:o.location.country||null,accountCountry:o.location.country||null,area:P?P.id:null,areaLabel:ae()||(P?P.site:o.location.country?`${o.location.country} (no area set)`:null),lat:G()?o.location.lat:null,lon:G()?o.location.lon:null,locationSource:o.location.source||null}})}catch{return`<div class="stack"><div class="page-head"><h1>Results</h1></div><section class="panel"><p class="err" role="alert">${typeof navigator<"u"&&navigator.onLine===!1?"Kleen could not load the estimate data while this browser is offline. Check your connection, then try again.":"Kleen could not build the estimate from these rows. Check the data and try again."}</p><p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="retry-route">Retry</button><a class="btn btn-secondary" href="#/">Open Connect</a></p></section></div>`}if(e!==h.getRenderSeq())return null;h.setCurrentResult(l)}if(e!==h.getRenderSeq())return null;if(h.setCurrentResult(l),h.setCurrentExport({result:l,range:{from:a.from,to:a.to},rowCount:c,daysCovered:u,savedId:t?t.id:null}),!o.sources||Object.keys(o.sources).length===0)try{o.sources=await X.getSources()}catch{}if(o.locProvider=null,G()){let $=[...l.grid].sort((P,M)=>M.energy.mid-P.energy.mid),O=o.selectedCenter?$.find(P=>P.center.id===o.selectedCenter):null;O||(O=$[0]||null);let U=O?O.provider:"auto",Y=O?O.model:t&&t.models&&t.models[0]||l.byModel[0]&&l.byModel[0].model;if(Y)try{o.locProvider=await X.resolveProviderLocation({lat:o.location.lat,lon:o.location.lon,provider:U,model:Y})}catch{o.locProvider=null}}if(e!==h.getRenderSeq())return null;let n=l.totals,d=v(n.energy,"energy"),m=v(n.water.total,"water"),w=v(n.co2,"co2"),r=v(n.water.direct,"water"),y=v(n.water.indirect,"water"),R=p.bulbW/1e3,S=n.energy.low/R,C=n.energy.mid/R,N=n.energy.high/R,x=p.co2PerGal/p.carMpg,re=n.co2.low/x,K=n.co2.mid/x,le=n.co2.high/x,ie=n.water.total.low/p.bottleMl*1e3,b=n.water.total.mid/p.bottleMl*1e3,E=n.water.total.high/p.bottleMl*1e3,H=n.tokens.in+n.tokens.out,Se=p.odysseyWordsLow*p.odysseyTpwLow,Ce=p.odysseyWordsMid*p.odysseyTpwMid,Re=p.odysseyWordsHigh*p.odysseyTpwHigh,ds=H/Re,xe=H/Ce,ps=H/Se,us=Math.min(5,Math.ceil(b)),Ee="";for(let $=0;$<us;$++)Ee+=we(b-$);let Oe=Math.min(2e3,Math.ceil(E)),Pe="";for(let $=0;$<Oe;$++)Pe+=we(1);let ce=!!o.eqOpen.bottles,hs=E>5?`<button type="button" class="eq-more-toggle" data-action="toggle-eq" data-eq="bottles" data-focus="eq-toggle-bottles" aria-expanded="${ce?"true":"false"}" aria-pressed="${ce?"true":"false"}" aria-controls="eq-panel-bottles">Show every bottle (${f(Oe)} at most use)<span class="eq-chev">${T.chevronDown}</span></button>
      <div class="eq-more-panel" id="eq-panel-bottles"${ce?"":" hidden"}><div class="eq-bottles mt8">${Pe}</div>${E>2e3?'<p class="hint mt8">Showing the first 2,000 bottles.</p>':""}</div>`:"",ms=`<div class="eq-panel" id="eq-panel-energy"${V("energy")}>
      <p class="eq-detail"><strong>≈ ${f(C)} hours</strong> of running a ${s(p.bulbName)}.</p>
      <p class="eq-range">Range: ${f(S)} – ${f(N)} hours</p>
      <p class="hint">Comparison figure: ${p.bulbW} W bulb. One hour uses ${p.bulbW} Wh. Source: <a href="${q.bulb}" target="_blank" rel="noopener noreferrer">Philips product specifications, wattage 8 W</a>.</p>
    </div>`,$s=`<div class="eq-panel" id="eq-panel-water"${V("water")}>
      <p class="eq-detail"><strong>≈ ${f(b)} bottles</strong> of water (${p.bottleMl} mL each).</p>
      <p class="eq-range">Range: ${f(ie)} – ${f(E)} bottles</p>
      <div class="eq-bottles" aria-hidden="true">${Ee}</div>
      ${hs}
      <p class="hint">Comparison figure: ${p.bottleMl} mL bottle.${Math.abs(b-Math.floor(b))>.05?" Part-filled bottles show the part.":""} Source: <a href="${q.bottle}" target="_blank" rel="noopener noreferrer">Zephyrhills, 500 mL bottled water</a>.</p>
    </div>`,gs=`<div class="eq-panel" id="eq-panel-co2"${V("co2")}>
      <p class="eq-detail"><strong>≈ ${f(K)} miles</strong> in a ${s(p.carName)}.</p>
      <p class="eq-range">Range: ${f(re)} – ${f(le)} miles</p>
      <p class="hint">Comparison figures: EPA combined ${p.carMpg} mpg and ${p.co2PerGal.toLocaleString("en-US")} g CO2 per gallon of gasoline. Source: <a href="${q.car}" target="_blank" rel="noopener noreferrer">fueleconomy.gov, 2026 Honda Pilot FWD</a>.</p>
    </div>`,vs=`<div class="eq-panel" id="eq-panel-tokens"${V("tokens")}>
      <p class="eq-detail"><strong>≈ ${oe(xe)} copies</strong> of ${s(p.odysseyEdition)}.</p>
      <p class="eq-range">Range: ${rs(ds,ps)} copies</p>
      <p class="eq-range">Words per copy: ${p.odysseyWordsLow.toLocaleString("en-US")} – ${p.odysseyWordsHigh.toLocaleString("en-US")} (mid ${p.odysseyWordsMid.toLocaleString("en-US")})</p>
      <p class="eq-range">Tokens per copy: ≈ ${Math.round(Se).toLocaleString("en-US")} – ${Math.round(Re).toLocaleString("en-US")} (mid ≈ ${Math.round(Ce).toLocaleString("en-US")})</p>
      <p class="hint">Edition and word count: Samuel Butler translation, Project Gutenberg eBook #1727. Word count counted for Kleen from the <a href="${q.odysseyText}" target="_blank" rel="noopener noreferrer">Project Gutenberg plain text</a> (also on the <a href="${q.odyssey}" target="_blank" rel="noopener noreferrer">eBook page</a>): ${p.odysseyWordsLow.toLocaleString("en-US")} words in the 24 books only; ${p.odysseyWordsMid.toLocaleString("en-US")} with the translator's footnotes; ${p.odysseyWordsHigh.toLocaleString("en-US")} for the whole edition with front matter and footnotes.</p>
      <p class="hint">Assumption: English prose with a modern OpenAI tokenizer. OpenAI's rule of thumb is 100 tokens ≈ 75 words (${p.odysseyTpwMid} tokens per word): <a href="${q.openaiTokenizer}" target="_blank" rel="noopener noreferrer">OpenAI Tokenizer docs</a>. Measured English prose on OpenAI's o200k_base tokenizer is ${p.odysseyTpwLow} tokens per word on average and up to ${p.odysseyTpwHigh} across 10 Gutenberg books: <a href="${q.finxterTokenizer}" target="_blank" rel="noopener noreferrer">Finxter, OpenAI Tokenizer Tested</a>. Other tokenizers can differ.</p>
    </div>`,bs=`<section class="panel" aria-label="Totals">
    <h2 class="sr-only">Totals</h2>
    <div class="totals">
      <div class="total">
        <div class="t-label"><span class="t-name">Tokens</span>${ee(n)}</div>
        <div class="t-value-row"><span class="t-big">${W(H)}</span><span class="t-eq">≈ ${oe(xe)} copies of The Odyssey</span>${z("tokens","Token comparison details")}</div>
        <span class="t-range">in ${W(n.tokens.in)} · out ${W(n.tokens.out)}</span>
        ${vs}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">Energy</span>${A()}</div>
        <div class="t-value-row"><span class="t-big">${d.mid}</span><span class="t-eq">≈ ${f(C)} h of a Philips 8 W LED bulb</span>${z("energy","Energy comparison details")}</div>
        <span class="t-range">${d.range}</span>
        ${ms}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">Water</span>${A()}</div>
        <div class="t-value-row"><span class="t-big">${m.mid}</span><span class="t-eq">≈ ${f(b)} bottles of water</span>${z("water","Water comparison details")}</div>
        <span class="t-range">${m.range}</span>
        ${$s}
        <span class="t-detail">direct ${r.mid} · indirect ${y.mid}</span>
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">CO2</span>${A()}</div>
        <div class="t-value-row"><span class="t-big">${w.mid}</span><span class="t-eq">≈ ${f(K)} mi in a 2026 Honda Pilot</span>${z("co2","CO2 comparison details")}</div>
        <span class="t-range">${w.range}</span>
        ${gs}
      </div>
    </div>
  </section>`,ys=u??he(a.from,a.to)+1,L=[];n.trainingShare&&L.push(k("Training share (optional, not added)",pe(n.trainingShare,"energy"),ge("optional","Optional","hollow"))),n.embodied&&L.push(k("Embodied CO2 (optional, not added)",pe(n.embodied,"co2"),ge("optional","Optional","hollow"))),L.push(k("Region split","Likely, see map","")),L.push(k("CO2",`<span title="${s(w.range)}">${w.mid}</span>`)),L.push(k("Indirect water",y.mid)),L.push(k("Direct water",r.mid)),L.push(k("Energy",d.mid));let fs=`<section class="panel" aria-label="Reported and estimated">
    <div class="panel-head"><h2 class="section-title">Reported or estimated</h2></div>
    <div class="mve">
      <div>
        <h3>Reported or entered</h3>
        ${k("Tokens in",`<span>${j(n.tokens.in)}</span> ${ee(n)}`)}
        ${k("Tokens out",`<span>${j(n.tokens.out)}</span> ${ee(n)}`)}
        ${k("Requests",n.requests.value!=null?j(n.requests.value)+" "+ve():"—")}
        ${k("Spend",n.spend.value!=null?Me(n.spend.value)+" "+ve():"—")}
        ${k("Days covered",j(ys))}
      </div>
      <div>
        <h3>Estimated</h3>
        ${L.join("")}
      </div>
    </div>
    ${l.notes&&l.notes.length?`<details class="mt12" ${l.notes.length<=3?"open":""}><summary class="hint" style="cursor:pointer">Engine notes (${l.notes.length})</summary><ul class="notes mt8" aria-label="Engine notes">${l.notes.map($=>`<li>${s($)}</li>`).join("")}</ul></details>`:""}
  </section>`,ws="",ks=`<section class="panel" aria-label="Estimate region">
    <div class="panel-head"><h2 class="section-title">Estimate region</h2><a class="btn btn-secondary btn-sm" href="#/regions">Open Regions</a></div>
    <p class="hint" data-estimate-region>${s(_e(l))}</p>
  </section>`,Ss=`<section class="panel" aria-label="By region">
    <div class="panel-head"><h2 class="section-title">By region</h2><a class="btn btn-primary btn-sm" href="#/regions">Open Regions</a></div>
    <p class="hint">See where this estimate came from: the same regions on a map, in a bar chart and in ranked rows, for CO2, water and energy. Every figure keeps its low-to-high range.</p>
  </section>`,Cs=`<div class="mt16">${h.mapMod.renderMapSection(l,ze)}</div>`,Rs=F(g(),"exports")?`<section class="panel" aria-label="Export">
    <div class="panel-head"><h2 class="section-title">Export</h2></div>
    <p class="hint">Exports cover the period on screen, from ${s(a.from)} to ${s(a.to)}. JSON holds the full result. CSV holds one row per route with tokens, units, ranges and source ids. Neither file holds a key.</p>
    <div class="export-row mt12">
      <button type="button" class="btn btn-secondary" data-action="export" data-kind="json">${T.download}Export JSON</button>
      <button type="button" class="btn btn-secondary" data-action="export" data-kind="csv">${T.download}Export CSV</button>
    </div>
    <p class="export-status" role="status">${s(o.exportStatus)}</p>
  </section>`:`<section class="panel" aria-label="Export">
    <div class="panel-head"><h2 class="section-title">Export</h2><span class="pill pill-optional">Locked</span></div>
    <p class="hint">Exports cover the period on screen, from ${s(a.from)} to ${s(a.to)}. JSON holds the full result. CSV holds one row per route with tokens, units, ranges and source ids.</p>
    <p class="lock-line mt8">${s(Q(g(),"exports").text)}</p>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${s(Q(g(),"exports").ctaLabel)}</a></p>
  </section>`,Le=[...new Set((l.byModel||[]).map($=>$.provider))],xs=Le.length?` Provider used: ${Le.map($=>B($)).join(", ")}${l.meta&&l.meta.providerMode==="auto"?" (auto route)":""}.`:"",Es=`${t?`Saved result from ${t.day}. `:""}${a.from} to ${a.to}. ${c} usage ${c===1?"row":"rows"} went into the engine.${xs}`,Os=`<div class="result-notes mt12">
    <p class="hint range-math" data-range-arithmetic>${s(es)}</p>
    <p class="hint" data-confidence-note>${s(Ie)}</p>
  </div>`,Ps=!t&&!F(g(),"apiKeys")&&be()?`<section class="panel lock-box" aria-label="Plan provider key limit"><p class="hint">Provider keys connect on Trial and above. Your saved keys and synced usage are hidden on ${s(D(g()).name)}. <a href="#/billing">See plans</a></p></section>`:"",Ls=`<section class="panel" aria-label="Save result">
    <div class="panel-head"><h2 class="section-title">Save result</h2><span class="pill pill-optional">${s(a.from)} to ${s(a.to)}</span></div>
    <p class="hint">Viewing Results does not save anything. Save result adds one row for this period to Dashboard. Saving the same period again updates that row.</p>
    <div class="row-actions mt12">
      <button type="button" class="btn btn-primary" data-action="save-result">Save result</button>
    </div>
    <p class="hint mt8" role="status" data-save-note>${s(o.saveNote||"")}</p>
  </section>`;return`<div class="stack">
    <div class="page-head">
      <h1>Results</h1>
      <p class="lead">${s(Es)}</p>
    </div>
    ${t?`<section class="panel saved-banner" aria-label="Saved result"><p class="hint">Viewing a saved result from ${s(t.day)}. <button type="button" class="linkbtn" data-action="close-saved">Back to current calculation</button></p></section>`:""}
    ${Ps}
    <section aria-label="Period">${te("r-")}${ws}</section>
    ${i.limited?`<section class="panel lock-box" aria-label="Plan history limit"><p class="hint">Free keeps ${D(g()).historyDays} days of history. Showing ${s(a.from)} to ${s(a.to)}. Longer periods are on Trial and above. <a href="${J("Personal")}">Upgrade to Personal</a> <a href="#/billing">See plans</a></p></section>`:""}
    ${Ls}
    ${ks}
    ${bs}
    ${Os}
    ${Ss}
    ${fs}
    ${ss(l)}
    ${Cs}
    ${ns(l)}
    ${Rs}
  </div>`}return{viewResults:cs,chainPanel:ts,doExport:os}}export{js as createResults};
