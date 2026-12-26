import{c as We}from"./chunk.YPOIK4A5.js";import{b as Ge,c as ge,d as ze,e as Ve,g as Ke,h as _e,i as Ye}from"./chunk.VEVQTIVZ.js";import{a as Ae}from"./chunk.3BHV7IKO.js";import{b as be}from"./chunk.ARJNE32C.js";import{A as X,B as ve,C as Ie,D as De,H as je,K as Fe,m as B,r as I,s as Be}from"./chunk.F4BWLOXT.js";import"./chunk.4Q5HE5QJ.js";import{d as W}from"./chunk.4C2DYMQE.js";import{a as s,c as g,d as he,e as N,f as j,g as U,h as Ue,i as me,k as $e}from"./chunk.Q3SV557R.js";import{a as He,b as Z}from"./chunk.RRHUPC23.js";var ee=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`,T={download:ee('<path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/>'),external:ee('<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),chevronDown:ee('<path d="m6 9 6 6 6-6"/>'),chevronUp:ee('<path d="m6 15 6-6 6 6"/>')};function Je(p){let o=p&&p.region;return o&&o.mode==="selected"?o.line||`Region: ${o.name||o.code}.`:"No region selected. Kleen uses the default provider routing split."}function Ws(p){let o=Je(p),$=We(p);return $?`${o} ${$}`:o}function Xs(p){let{state:o,getAccount:$,engine:se,mapUi:Qe,pill:ye,tokenPill:ae,confPill:te,estimatedPill:F,measuredPill:fe,gradeOf:Ze,hasAnySource:Xe,hasStoredKeyData:we,periodBar:ne,placeText:oe,hasCoords:A,userRegionLabel:es,siteWaterInfo:ss,siteEnergyInfo:as,factorValueHtml:G,providerChainHtml:ts,buildRows:le,countSourceRows:ns,rangeMathText:Us}=p;function k(e,a,t=""){return`<div class="kv"><span class="k">${e}${t}</span><span class="v">${a}</span></div>`}function os(e){let a=o.breakdown,t,c;a==="provider"?(t=[...e.byProvider].sort((r,n)=>n.tokens-r.tokens),c=r=>W(r.provider)):a==="month"?(t=[...e.byMonth].sort((r,n)=>r.month<n.month?1:-1),c=r=>r.month):(t=[...e.byModel].sort((r,n)=>n.tokens-r.tokens),c=r=>r.model);let l=t.map(r=>{let n=g(r.energy,"energy"),d=g(r.water,"water"),m=g(r.co2,"co2");return`<tr>
      <td><span class="model-name">${s(c(r))}</span>${a==="model"?`<span class="sub hide-mid">${s(W(r.provider))}</span>`:""}</td>
      <td class="r num">${N(r.tokens)}</td>
      <td class="r num">${n.mid}<span class="range">${n.rangeNum} ${n.unit}</span></td>
      <td class="r num">${d.mid}<span class="range">${d.rangeNum} ${d.unit}</span></td>
      <td class="r num">${m.mid}<span class="range">${m.rangeNum} ${m.unit}</span></td>
    </tr>`}).join(""),u=t.map(r=>{let n=g(r.energy,"energy"),d=g(r.water,"water"),m=g(r.co2,"co2");return`<div class="card-sm">
      <div class="c-top"><span class="c-name">${s(c(r))}</span><span class="num muted">${N(r.tokens)} tok</span></div>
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
        <button type="button" data-action="set-breakdown" data-value="model" aria-pressed="${a==="model"}">By model</button>
        <button type="button" data-action="set-breakdown" data-value="provider" aria-pressed="${a==="provider"}">By provider</button>
        <button type="button" data-action="set-breakdown" data-value="month" aria-pressed="${a==="month"}">By month</button>
      </div>
    </div>
    ${t.length===0?'<p class="hint">No breakdown for this period.</p>':`<div class="table-wrap responsive">
      <table class="table">
        <caption class="sr-only">Usage breakdown by ${s(a)}</caption>
        <thead><tr><th scope="col">Name</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${l}</tbody>
      </table>
      <div class="cards-sm">${u}</div>
    </div>`}
  </section>`}function ls(e,a,t){let c=o.sources||{},l=e.profile&&e.profile.pue?G(e.profile.pue):"not published",u=e.profile&&e.profile.wue?G(e.profile.wue):"not published",r=e.profile&&e.profile.gridCarbon?G(e.profile.gridCarbon,"g/kWh"):"not published",n=e.profile&&e.profile.gridWater?G(e.profile.gridWater,"L/kWh"):"not published",d=ss(e.siteWater),m=as(e.siteEnergy),S=d?`<span title="${s(d.title)}">${s(d.label)}</span> (${s(d.meta)})`:'<span class="dim">not published</span>',i=m?`${s(m.label)} (${s(m.meta)})`:'<span class="dim">not published</span>',b=ts(),C=A()&&o.locResolved&&(es(o.locResolved)||oe())||e.areaLabel||e.paths[0]&&e.paths[0].area&&e.paths[0].area.label||oe()||"Unknown area",w=o.location.source==="gps"?"browser location":o.location.source==="pin"?"map pin":o.location.area?"area set":"",R=g(e.energy,"energy"),x=g(e.water,"water"),E=g(e.co2,"co2"),K=e.paths.map(y=>`<div class="path-row">
      <span class="pm">${s(y.model)}</span>
      <span class="pa">${s(y.area.label)}</span>
      <span class="ps">${U(y.share)}</span>
      <span class="pc">${g(y.co2,"co2").mid}</span>
    </div>`).join(""),ie=e.sources.map(y=>{let O=c[y.id]||{},de=O.url?` href="${s(O.url)}"`:"";return`<div class="src-item">${T.external}<a${de} target="_blank" rel="noopener noreferrer">${s(O.publisher||y.publisher||"")} — ${s(O.title||y.label)} — ${s(O.date||y.date||"")}</a></div>`}).join(""),D=a.centers.length>1?`<p class="chain-note">This pin groups ${a.centers.length} centers: ${s(a.centers.map(y=>y.name).join(", "))}. Showing ${s(e.name)}.</p>`:"",ce=`${N(e.tokens.mid)} tokens`;return`<section class="chain-panel" aria-live="polite" aria-label="Selected data center">
    <div class="chain-head">
      <div>
        <h3>${s(e.name)}</h3>
        <span class="sub">${s(e.operator)} · ${s(e.region||e.country)} · ${s(e.country)}</span>
      </div>
      ${te(e.confidence)}
    </div>
    ${D}
    <div class="chain-block">
      <h4>The chain</h4>
      <div class="chain-lines">
        <div class="chain-line"><span class="cl">You</span><span class="cv">${s(C)}${w?` <span class="dim">· ${s(w)}</span>`:""}</span></div>
        <div class="chain-line"><span class="cl">Region</span><span class="cv">${s(e.region?`${e.region}, ${e.country}`:e.country)}</span></div>
        <div class="chain-line"><span class="cl">Center</span><span class="cv">${s(e.name)} · ${s(e.operator)}</span></div>
        ${b?`<div class="chain-line"><span class="cl">Provider</span><span class="cv">${b}</span></div>`:""}
        <div class="chain-line"><span class="cl">Site water</span><span class="cv">${S}</span></div>
        <div class="chain-line"><span class="cl">Site energy</span><span class="cv">${i}</span></div>
        <div class="chain-line"><span class="cl">Yearly</span><span class="cv">CO2 not published · PUE ${l} · WUE ${u}</span></div>
        <div class="chain-line"><span class="cl">Grid</span><span class="cv">carbon ${r} · water ${n}</span></div>
        <div class="chain-line"><span class="cl">÷</span><span class="cv">requests served per year: not published</span></div>
        <div class="chain-line"><span class="cl">=</span><span class="cv">per request: not published</span></div>
      </div>
    </div>
    <div class="chain-block">
      <h4>This period</h4>
      <div class="period-grid">
        <div class="pk"><span class="k">Share of tokens ${F()}</span><span class="v"><span class="mid">${U(e.share)}</span></span></div>
        <div class="pk"><span class="k">Tokens</span><span class="v"><span class="mid">${ce}</span></span></div>
        <div class="pk"><span class="k">Energy</span><span class="v"><span class="mid">${R.mid}</span><span class="rng">${R.range}</span></span></div>
        <div class="pk"><span class="k">Water</span><span class="v"><span class="mid">${x.mid}</span><span class="rng">${x.range}</span></span></div>
        <div class="pk"><span class="k">CO2</span><span class="v"><span class="mid">${E.mid}</span><span class="rng">${E.range}</span></span></div>
      </div>
    </div>
    <div class="chain-block">
      <h4>Paths in this pin</h4>
      <div class="paths">${K}</div>
    </div>
    <div class="chain-block">
      <h4>Sources</h4>
      <div class="src-list">${ie||'<span class="hint">No sources listed.</span>'}</div>
    </div>
  </section>`}let ke={model:e=>`${e.model} ${e.provider}`.toLowerCase(),area:e=>(e.area.label||"").toLowerCase(),region:e=>(e.region.name||"").toLowerCase(),center:e=>(e.center.name||"").toLowerCase(),share:e=>e.share,energy:e=>e.energy.mid,water:e=>e.water.mid,co2:e=>e.co2.mid,confidence:e=>({low:0,medium:1,high:2})[Ze(e)]??0};function Se(e){let a=[];e.assumedShare&&a.push({kind:"assumed",field:"Share",from:"OpenRouter host share"});for(let d of e.tags||[])a.push(d);if(!a.length)return"";let t=d=>d.kind==="proxy"?"Proxy":d.kind==="fallback"?"Fallback":"Assumed",c=d=>`${t(d)} ${d.field}: ${d.from}`,l=d=>{let m=d.kind==="assumed"?d.from:`${d.field}: ${d.from}`;return`<span class="tagline"><span class="pill pill-optional tag-pill">${t(d)}</span><span class="from-name">${s(m)}</span></span>`},u=a.slice(0,2),r=a.slice(2),n=r.length?`<span class="tagline dim" title="${s(r.map(c).join("; "))}">+${r.length} more</span>`:"";return`<span class="row-tags">${u.map(l).join("")}${n}</span>`}function rs(e){let{key:a,dir:t}=o.sort,c=ke[a]||ke.energy,l=t==="asc"?1:-1,u=o.groupBy,r=n=>u==="center"?`${n.center.name}|${n.center.id}`:`${n.model}|${n.provider}`;return[...e].sort((n,d)=>{let m=r(n),S=r(d);if(m!==S)return m<S?-1:1;let i=c(n),b=c(d);return i<b?-l:i>b?l:0})}function is(e){let a=rs(e.grid),t=o.isWide,c=o.groupBy,l=i=>o.selectedCenter===i.center.id,u=new Set(e.grid.map(i=>i.center.id)).size,r=(i,b,C=!1)=>{let w=o.sort.key===i,R=w&&o.sort.dir==="asc"?T.chevronUp:T.chevronDown;return`<button type="button" class="sortbtn" data-action="sort" data-key="${i}" aria-pressed="${w}" aria-label="Sort by ${s(b)}">${s(b)}${R}</button>`},n=`<tr>
    <th scope="col">${r("model","Model")}</th>
    <th scope="col">${r("area","Area")}</th>
    <th scope="col">${r("region","Region")}</th>
    <th scope="col">${r("center","Data center")}</th>
    <th scope="col" class="r">${r("share","Share")}</th>
    <th scope="col" class="r">${r("energy","Energy")}</th>
    <th scope="col" class="r">${r("water","Water")}</th>
    <th scope="col" class="r">${r("co2","CO2")}</th>
    <th scope="col">${r("confidence","Confidence")}</th>
  </tr>`,d=null,m=[],S=[];for(let i of a){let b=c==="center"?`${i.center.name} · ${i.center.operator}`:`${i.model} · ${W(i.provider)}`;b!==d&&(d=b,m.push(`<tr class="group-row"><td colspan="9">${s(b)}</td></tr>`),S.push(`<div class="group-head">${s(b)}</div>`));let C=g(i.energy,"energy"),w=g(i.water,"water"),R=g(i.co2,"co2"),x=`rg-${i.model}-${i.provider}-${i.center.id}`,E=l(i);m.push(`<tr class="route-row${E?" is-selected":""}" data-action="select-center" data-center="${s(i.center.id)}">
      <td><button type="button" class="row-btn" data-action="select-center" data-center="${s(i.center.id)}" data-focus="${s(x)}" aria-pressed="${E?"true":"false"}" aria-label="${s(`${i.model}, ${i.host?i.host+" via ":""}${i.center.name}, ${U(i.share)} of tokens, confidence ${Ae}`)}"><span class="model-name">${s(i.model)}</span></button><span class="sub hide-mid">${s(W(i.provider))}${i.host?` · ${s(i.host)}`:""}</span></td>
      <td>${s(i.area.label)}</td>
      <td>${s(i.region.name)}</td>
      <td>${s(i.center.name)}<span class="sub hide-mid">${s(i.center.operator)}</span></td>
      <td class="r num">${U(i.share)}</td>
      <td class="r num">${C.mid}<span class="range">${C.rangeNum} ${C.unit}</span></td>
      <td class="r num">${w.mid}<span class="range">${w.rangeNum} ${w.unit}</span></td>
      <td class="r num">${R.mid}<span class="range">${R.rangeNum} ${R.unit}</span></td>
      <td>${te(i.confidence)}${Se(i)}</td>
    </tr>`),S.push(`<button type="button" class="route-card" data-action="select-center" data-center="${s(i.center.id)}" data-focus="${s(x)}" aria-pressed="${E?"true":"false"}">
      <span class="rc-top"><span class="rc-model">${s(i.model)}</span>${te(i.confidence)}</span>
      <span class="rc-path">${s(i.area.label)} → ${s(i.region.name)} → ${s(i.center.name)}</span>
      <span class="rc-nums"><span><span class="lbl">Share </span>${U(i.share)}</span><span><span class="lbl">CO2 </span>${R.mid}</span><span><span class="lbl">Water </span>${w.mid}</span></span>
      ${Se(i)}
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
      <div class="rg-cards">${S.join("")}</div>
    </div>
  </section>`}function cs(e){if(!I($(),"exports")){o.exportStatus=Be($())?`Exports are locked. Your last export is available on Billing until ${new Date($().exportGraceUntil).toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric"})}.`:X($(),"exports").text,p.render({keepFocus:!0});return}if(!p.getCurrentResult())return;let a=p.getCurrentExport()||{result:p.getCurrentResult(),range:p.periodRange(),daysCovered:null,savedId:o.openResultId||null},t="",c="",l="";e==="json"?(t=ge(a,"json"),c=JSON.stringify(ze(a),null,2),l="application/json"):(t=ge(a,"csv"),c=Ve(a),l="text/csv;charset=utf-8"),p.download(t,c,l),Ge({name:t,text:c,mime:l,at:new Date().toISOString()}),o.exportStatus=`Saved ${t}.`;let u=Ke();Ye(u,{kind:"export",title:`Export ready · ${t}`,text:`Saved ${t} to your downloads. ${Ws(a.result)}`}),_e(u),p.render({keepFocus:!0,focusSel:`[data-action="export"][data-kind="${e}"]`})}let v={bottleMl:500,bulbName:"Philips LED Filament Bulb Clear 60W A19 (8 W)",bulbW:8,carName:"2026 Honda Pilot Sport 2WD",carMpg:22,co2PerGal:8887,odysseyEdition:"The Odyssey, Samuel Butler translation (Project Gutenberg eBook #1727)",odysseyWordsLow:117384,odysseyWordsMid:126689,odysseyWordsHigh:129435,odysseyTpwLow:1.29,odysseyTpwMid:1.33,odysseyTpwHigh:1.39};function f(e){return Number.isFinite(e)?e>=100?Math.round(e).toLocaleString("en-US"):e>=10?Number(e.toFixed(1)).toLocaleString("en-US"):Number(e.toFixed(2)).toLocaleString("en-US"):"—"}function re(e){return Number.isFinite(e)?e>=100?Math.round(e).toLocaleString("en-US"):e>=10?Number(e.toFixed(1)).toLocaleString("en-US"):e>=.01?Number(e.toFixed(2)).toLocaleString("en-US"):e>=.001?Number(e.toFixed(3)).toLocaleString("en-US"):e>0?"<0.001":"0":"—"}function ds(e,a){if(a>0&&a<.001)return"under 0.001";let t=c=>c>0&&c<.1?c.toFixed(3):re(c);return`${t(e)} – ${t(a)}`}function Re(e){let a=Math.max(0,Math.min(1,e)),t=26,l=a*16.5;return`<svg class="bottle" viewBox="0 0 12 28" aria-hidden="true"><path class="b-outline" d="M4 1h4v3.2c0 .8.4 1.3 1 1.9 1 1 1.4 2 1.4 3.4V24a2 2 0 0 1-2 2H3.6a2 2 0 0 1-2-2V9.5c0-1.4.5-2.4 1.4-3.4.6-.6 1-1.1 1-1.9V1Z"/>${a<=0?"":`<rect class="b-fill" x="2.7" y="${(t-l).toFixed(2)}" width="6.6" height="${l.toFixed(2)}" rx="1"/>`}</svg>`}function z(e,a){let t=!!o.eqOpen[e];return`<button type="button" class="eq-toggle" data-action="toggle-eq" data-eq="${s(e)}" data-focus="eq-toggle-${s(e)}" aria-expanded="${t?"true":"false"}" aria-pressed="${t?"true":"false"}" aria-controls="eq-panel-${s(e)}" aria-label="${s(a)}">${T.chevronDown}</button>`}function V(e){return o.eqOpen[e]?"":" hidden"}let Bs={bulb:"https://www.usa.lighting.philips.com/consumer/p/led-filament-bulb-clear-60w-a19-e26/046677573478/specifications",car:"https://www.fueleconomy.gov/feg/noframes/50113.shtml",bottle:"https://www.zephyrhillswater.com/products/spring-water/500-ml-bottled-water",odyssey:"https://www.gutenberg.org/ebooks/1727",odysseyText:"https://www.gutenberg.org/cache/epub/1727/pg1727.txt",openaiTokenizer:"https://developers.openai.com/api/docs/tokenizer",finxterTokenizer:"https://blog.finxter.com/openai-tokenizer/"};async function ps(){let e=Xe(),a=I($(),"apiKeys"),t=B($()).name;if(!e){let c='<div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">No results yet.</p></div>';if(!a){let u=we(),r=u?"Provider keys on Trial and above. 30 day history on Free.":`Enter tokens by hand on ${t}.`,n=`<button type="button" class="btn btn-primary" data-action="goto-manual">Enter tokens by hand</button>${u?`<a class="btn btn-secondary" href="${Z("Personal")}">Upgrade to Personal</a>`:'<a class="btn btn-secondary" href="#/billing">See plans</a>'}`;return`<div class="stack">
        ${c}
        ${await be(p.engine,{note:r,actions:n})}
      </div>`}return`<div class="stack">
      ${c}
      ${await be(p.engine,{note:"Add a key on Connect, or a manual row.",actions:'<a class="btn btn-primary" href="#/">Go to Connect</a>'})}
    </div>`}return`<div class="stack">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">Nothing matched the current period.</p></div>
    <section aria-label="Period">${ne("r-")}</section>
    <section class="panel empty-state">
      <h2 class="panel-title">No usage found for this period.</h2>
      <p class="hint mt8">Try a longer period.</p>
      <p class="mt16"><button type="button" class="btn btn-secondary" data-action="set-period" data-value="all">Use all dates</button></p>
    </section>
  </div>`}function us(){let e=null,a=null;for(let t of Object.keys(o.usage)){let c=o.usage[t];for(let l of c&&c.rows||[])l.day&&((!e||l.day<e)&&(e=l.day),(!a||l.day>a)&&(a=l.day))}for(let t of o.manual)t.from&&(!e||t.from<e)&&(e=t.from),t.to&&(!a||t.to>a)&&(a=t.to);return{oldest:e,newest:a}}function Ce(e){let a=B($()),t=a.historyDays||30,c=us(),l=ve($()),u=me(),r=a.name==="Free"?`Free keeps ${t} days of history.`:`${a.name} keeps ${t} days of history.`,d=!!(e&&e.to&&l&&e.to<l)?`Selected period ends ${s(e.to)}.`:`Usage is older than the ${t} day window.`;return`<div class="stack">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">Your usage is older than the history on ${s(a.name)}.</p></div>
    <section aria-label="Period">${ne("r-")}</section>
    <section class="panel lock-box" aria-label="Plan history limit">
      <div class="lock-head"><h2 class="section-title">${s(a.name)} keeps ${t} days of history</h2><span class="pill pill-optional">History limit</span></div>
      <p class="lock-line mt8">${s(r)} ${d}</p>
      <p class="hint mt8">Personal keeps full history.</p>
      <p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="set-period" data-value="30d">Show last 30 days</button><a class="btn btn-primary" href="${Z("Personal")}">Upgrade to Personal</a><a class="btn btn-secondary" href="#/billing">See plans</a></p>
    </section>
  </div>`}function qe(e,a,t){p.setCurrentResult(null),p.setCurrentExport(null);let c=e.nearest||e.routing&&e.routing.nearest||null,l=e.pair||e.routing&&e.routing.pair||"",u=e.line||"This model is not served in the selected region.",r=e.routing&&e.routing.line||"";return`<div class="stack">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">${s(a.from)} to ${s(a.to)}.</p></div>
    ${t?`<section class="panel saved-banner" aria-label="Saved result"><p class="hint">Viewing a saved result from ${s(t.day)}. <button type="button" class="linkbtn" data-action="close-saved">Back to current calculation</button></p></section>`:""}
    <section class="panel route-blocked" aria-label="Model not served in this region" data-model-unavailable data-model-routing="${s(r)}">
      <div class="panel-head"><h2 class="section-title">Model not served in this region</h2></div>
      <p class="route-blocked-line" role="status" data-route-line data-model-routing-line>${s(u)}</p>
      <p class="hint" data-route-pair data-model-region-pair>${s(l)}</p>
      ${c?`<div class="row-actions mt12"><button type="button" class="btn btn-primary" data-action="switch-model-region" data-code="${s(c.code)}" data-name="${s(c.name)}" data-model-id="${s(e.modelId||"")}">Switch region to ${s(c.name)}</button></div>`:""}
    </section>
  </div>`}async function hs(e){o.locProvider=null,p.setCurrentExport(null);let a=null;if(o.openResultId){let h=o.openResultId;a=De($(),je()).find(H=>H.id===h)||null,a||(o.openResultId=null)}let t,c,l,u=null,r={limited:!1};if(a)l=a.result,t=a.range,c=a.rowCount||0,u=a.daysCovered!=null?a.daysCovered:a.period&&a.period.daysCovered!=null?a.period.daysCovered:null,u==null&&(u=$e(t.from,t.to)+1),p.setCurrentResult(l);else{let h=p.periodRange();t=Ie($(),h.from,h.to),r={limited:t.limited};let q=B($()),H=le(t);if(H.length===0){if(r.limited&&q.historyDays)return Ce(t);if(le({from:"0000-01-01",to:"9999-12-31"}).length>0&&q.historyDays){let ue=ve($());if((ue?le({from:ue,to:me()}):[]).length===0)return Ce(t)}return await ps()}c=ns(t);let Q=I($(),"apiKeys")?Object.values(o.usage).flatMap(P=>P&&P.rows||[]):[];u=Fe(t,o.manual,Q);let M=o.location.area?o.areas.find(P=>P.id===o.location.area):null;try{l=await se.estimate({rows:H,period:{from:t.from,to:t.to},context:{region:o.location.country||null,accountCountry:o.location.country||null,area:M?M.id:null,areaLabel:oe()||(M?M.site:o.location.country?`${o.location.country} (no area set)`:null),lat:A()?o.location.lat:null,lon:A()?o.location.lon:null,locationSource:o.location.source||null}})}catch{return`<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1></div><section class="panel"><p class="err" role="alert">${typeof navigator<"u"&&navigator.onLine===!1?"Kleen could not load the estimate data while this browser is offline. Check your connection, then try again.":"Kleen could not build the estimate from these rows. Check the data and try again."}</p><p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="retry-route">Retry</button><a class="btn btn-secondary" href="#/">Open Connect</a></p></section></div>`}if(e!==p.getRenderSeq())return null;if(l&&l.unavailable)return qe(l,t,a);p.setCurrentResult(l)}if(e!==p.getRenderSeq())return null;if(l&&l.unavailable)return qe(l,t,a);if(p.setCurrentResult(l),p.setCurrentExport({result:l,range:{from:t.from,to:t.to},rowCount:c,daysCovered:u,savedId:a?a.id:null}),!o.sources||Object.keys(o.sources).length===0)try{o.sources=await se.getSources()}catch{}if(o.locProvider=null,A()){let h=[...l.grid].sort((M,P)=>P.energy.mid-M.energy.mid),q=o.selectedCenter?h.find(M=>M.center.id===o.selectedCenter):null;q||(q=h[0]||null);let H=q?q.provider:"auto",Q=q?q.model:a&&a.models&&a.models[0]||l.byModel[0]&&l.byModel[0].model;if(Q)try{o.locProvider=await se.resolveProviderLocation({lat:o.location.lat,lon:o.location.lon,provider:H,model:Q})}catch{o.locProvider=null}}if(e!==p.getRenderSeq())return null;let n=l.totals,d=l.routing||null,m=d&&d.vendorAverage?d.rangeLabel||"Vendor-average range":"",S=h=>m?`<span class="t-range-label">${s(m)}:</span> ${h}`:h,i=g(n.energy,"energy"),b=g(n.water.total,"water"),C=g(n.co2,"co2"),w=g(n.water.direct,"water"),R=g(n.water.indirect,"water"),x=v.bulbW/1e3,E=n.energy.low/x,K=n.energy.mid/x,ie=n.energy.high/x,D=v.co2PerGal/v.carMpg,ce=n.co2.low/D,y=n.co2.mid/D,O=n.co2.high/D,de=n.water.total.low/v.bottleMl*1e3,_=n.water.total.mid/v.bottleMl*1e3,Y=n.water.total.high/v.bottleMl*1e3,J=n.tokens.in+n.tokens.out,xe=v.odysseyWordsLow*v.odysseyTpwLow,Me=v.odysseyWordsMid*v.odysseyTpwMid,Ee=v.odysseyWordsHigh*v.odysseyTpwHigh,ms=J/Ee,Le=J/Me,$s=J/xe,vs=Math.min(5,Math.ceil(_)),Pe="";for(let h=0;h<vs;h++)Pe+=Re(_-h);let Te=Math.min(2e3,Math.ceil(Y)),Oe="";for(let h=0;h<Te;h++)Oe+=Re(1);let pe=!!o.eqOpen.bottles,gs=Y>5?`<button type="button" class="eq-more-toggle" data-action="toggle-eq" data-eq="bottles" data-focus="eq-toggle-bottles" aria-expanded="${pe?"true":"false"}" aria-pressed="${pe?"true":"false"}" aria-controls="eq-panel-bottles">Show every bottle (${f(Te)} at most use)<span class="eq-chev">${T.chevronDown}</span></button>
      <div class="eq-more-panel" id="eq-panel-bottles"${pe?"":" hidden"}><div class="eq-bottles mt8">${Oe}</div>${Y>2e3?'<p class="hint mt8">Showing the first 2,000 bottles.</p>':""}</div>`:"",bs=`<div class="eq-panel" id="eq-panel-energy"${V("energy")}>
      <p class="eq-detail"><strong>≈ ${f(K)} hours</strong> of running a ${s(v.bulbName)}.</p>
      <p class="eq-range">Range: ${f(E)} – ${f(ie)} hours</p>
    </div>`,ys=`<div class="eq-panel" id="eq-panel-water"${V("water")}>
      <p class="eq-detail"><strong>≈ ${f(_)} bottles</strong> of water (${v.bottleMl} mL each).</p>
      <p class="eq-range">Range: ${f(de)} – ${f(Y)} bottles</p>
      <div class="eq-bottles" aria-hidden="true">${Pe}</div>
      ${gs}
    </div>`,fs=`<div class="eq-panel" id="eq-panel-co2"${V("co2")}>
      <p class="eq-detail"><strong>≈ ${f(y)} miles</strong> in a ${s(v.carName)}.</p>
      <p class="eq-range">Range: ${f(ce)} – ${f(O)} miles</p>
    </div>`,ws=`<div class="eq-panel" id="eq-panel-tokens"${V("tokens")}>
      <p class="eq-detail"><strong>≈ ${re(Le)} copies</strong> of ${s(v.odysseyEdition)}.</p>
      <p class="eq-range">Range: ${ds(ms,$s)} copies</p>
      <p class="eq-range">Words per copy: ${v.odysseyWordsLow.toLocaleString("en-US")} – ${v.odysseyWordsHigh.toLocaleString("en-US")} (mid ${v.odysseyWordsMid.toLocaleString("en-US")})</p>
      <p class="eq-range">Tokens per copy: ≈ ${Math.round(xe).toLocaleString("en-US")} – ${Math.round(Ee).toLocaleString("en-US")} (mid ≈ ${Math.round(Me).toLocaleString("en-US")})</p>
    </div>`,ks=`<section class="panel" aria-label="Totals">
    <h2 class="sr-only">Totals</h2>
    <div class="totals">
      <div class="total">
        <div class="t-label"><span class="t-name">Tokens</span>${ae(n)}</div>
        <div class="t-value-row"><span class="t-big">${N(J)}</span><span class="t-eq">≈ ${re(Le)} copies of The Odyssey</span>${z("tokens","Token comparison details")}</div>
        <span class="t-range">in ${N(n.tokens.in)} · out ${N(n.tokens.out)}</span>
        ${ws}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">Energy</span>${F()}</div>
        <div class="t-value-row"><span class="t-big">${i.mid}</span><span class="t-eq">≈ ${f(K)} h of a Philips 8 W LED bulb</span>${z("energy","Energy comparison details")}</div>
        <span class="t-range" data-range-label="${s(m)}">${S(i.range)}</span>
        ${bs}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">Water</span>${F()}</div>
        <div class="t-value-row"><span class="t-big">${b.mid}</span><span class="t-eq">≈ ${f(_)} bottles of water</span>${z("water","Water comparison details")}</div>
        <span class="t-range" data-range-label="${s(m)}">${S(b.range)}</span>
        ${ys}
        <span class="t-detail">direct ${w.mid} · indirect ${R.mid}</span>
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">CO2</span>${F()}</div>
        <div class="t-value-row"><span class="t-big">${C.mid}</span><span class="t-eq">≈ ${f(y)} mi in a 2026 Honda Pilot</span>${z("co2","CO2 comparison details")}</div>
        <span class="t-range" data-range-label="${s(m)}">${S(C.range)}</span>
        ${fs}
      </div>
    </div>
  </section>`,Ss=u??$e(t.from,t.to)+1,L=[];n.trainingShare&&L.push(k("Training share (optional, not added)",he(n.trainingShare,"energy"),ye("optional","Optional","hollow"))),n.embodied&&L.push(k("Embodied CO2 (optional, not added)",he(n.embodied,"co2"),ye("optional","Optional","hollow"))),L.push(k("Region split","Likely, see map","")),L.push(k("CO2",`<span title="${s(C.range)}">${C.mid}</span>`)),L.push(k("Indirect water",R.mid)),L.push(k("Direct water",w.mid)),L.push(k("Energy",i.mid));let Rs=`<section class="panel" aria-label="Reported and estimated">
    <div class="panel-head"><h2 class="section-title">Reported or estimated</h2></div>
    <div class="mve">
      <div>
        <h3>Reported or entered</h3>
        ${k("Tokens in",`<span>${j(n.tokens.in)}</span> ${ae(n)}`)}
        ${k("Tokens out",`<span>${j(n.tokens.out)}</span> ${ae(n)}`)}
        ${k("Requests",n.requests.value!=null?j(n.requests.value)+" "+fe():"—")}
        ${k("Spend",n.spend.value!=null?Ue(n.spend.value)+" "+fe():"—")}
        ${k("Days covered",j(Ss))}
      </div>
      <div>
        <h3>Estimated</h3>
        ${L.join("")}
      </div>
    </div>
    ${l.notes&&l.notes.length?`<details class="mt12" ${l.notes.length<=3?"open":""}><summary class="hint" style="cursor:pointer">Engine notes (${l.notes.length})</summary><ul class="notes mt8" aria-label="Engine notes">${l.notes.map(h=>`<li>${s(h)}</li>`).join("")}</ul></details>`:""}
  </section>`,Cs="",qs=`<section class="panel" aria-label="Estimate region">
    <div class="panel-head"><h2 class="section-title">Estimate region</h2><a class="btn btn-secondary btn-sm" href="#/regions">Open Regions</a></div>
    <p class="hint" data-estimate-region>${s(Je(l))}</p>
  </section>`,xs=`<section class="panel" aria-label="Model routing" data-model-routing>
    <div class="panel-head"><h2 class="section-title">Model routing</h2></div>
    ${d?`<p class="hint" data-model-region-pair>${s(d.pair||"")}</p>
    <p class="route-line" data-route-line data-model-routing-line>${s(d.line||"")}</p>
    ${d.rangeLabel?`<p class="hint route-range" data-routing-range-label>${s(d.rangeLabel)}</p>`:""}
    ${d.items&&d.items.length>1?`<ul class="route-items mt8">${d.items.map(h=>`<li><span class="route-item-pair">${s(h.pair||"")}</span> <span class="hint">${s(h.line||"")}</span></li>`).join("")}</ul>`:""}`:'<p class="hint" data-model-region-pair>Model routing not recorded for this saved result.</p>'}
  </section>`,Ms=`<section class="panel" aria-label="By region">
    <div class="panel-head"><h2 class="section-title">By region</h2><a class="btn btn-secondary btn-sm" href="#/regions">Open Regions</a></div>
  </section>`,Es=`<div class="mt16">${p.mapMod.renderMapSection(l,Qe)}</div>`,Ls=I($(),"exports")?`<section class="panel" aria-label="Export">
    <div class="panel-head"><h2 class="section-title">Export</h2></div>
    <p class="hint">${s(t.from)} to ${s(t.to)}. No keys.</p>
    <div class="export-row mt12">
      <button type="button" class="btn btn-secondary" data-action="export" data-kind="json">${T.download}Export JSON</button>
      <button type="button" class="btn btn-secondary" data-action="export" data-kind="csv">${T.download}Export CSV</button>
    </div>
    <p class="export-status" role="status">${s(o.exportStatus)}</p>
  </section>`:`<section class="panel" aria-label="Export">
    <div class="panel-head"><h2 class="section-title">Export</h2><span class="pill pill-optional">Locked</span></div>
    <p class="hint">${s(t.from)} to ${s(t.to)}.</p>
    <p class="lock-line mt8">${s(X($(),"exports").text)}</p>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${s(X($(),"exports").ctaLabel)}</a></p>
  </section>`,Ne=[...new Set((l.byModel||[]).map(h=>h.provider))],Ps=Ne.length?` Provider: ${Ne.map(h=>W(h)).join(", ")}${l.meta&&l.meta.providerMode==="auto"?" (auto)":""}.`:"",Ts=`${a?`Saved result from ${a.day}. `:""}${t.from} to ${t.to} · ${c} usage ${c===1?"row":"rows"}.${Ps}`,Os=`<div class="result-notes mt12">
    <p class="hint"><a class="inline-link" href="${He("/kleen/mockup/method/")}">Method</a></p>
  </div>`,Ns=!a&&!I($(),"apiKeys")&&we()?`<section class="panel lock-box" aria-label="Plan provider key limit"><p class="hint">Provider keys on Trial and above. Saved keys are hidden on ${s(B($()).name)}. <a href="#/billing">See plans</a></p></section>`:"",Hs=`<section class="panel" aria-label="Save result">
    <div class="panel-head"><h2 class="section-title">Save result</h2><span class="pill pill-optional">${s(t.from)} to ${s(t.to)}</span></div>
    <div class="row-actions mt12">
      <button type="button" class="btn btn-primary" data-action="save-result">Save result</button>
    </div>
    <p class="hint mt8" role="status" data-save-note>${s(o.saveNote||"")}</p>
  </section>`;return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p>
      <h1>Results</h1>
      <p class="lead">${s(Ts)}</p>
    </div>
    ${a?`<section class="panel saved-banner" aria-label="Saved result"><p class="hint">Viewing a saved result from ${s(a.day)}. <button type="button" class="linkbtn" data-action="close-saved">Back to current calculation</button></p></section>`:""}
    ${Ns}
    <section aria-label="Period">${ne("r-")}${Cs}</section>
    ${r.limited?`<section class="panel lock-box" aria-label="Plan history limit"><p class="hint">Free keeps ${B($()).historyDays} days. Showing ${s(t.from)} to ${s(t.to)}. <a href="${Z("Personal")}">Upgrade to Personal</a> <a href="#/billing">See plans</a></p></section>`:""}
    ${Hs}
    ${qs}
    ${xs}
    ${ks}
    ${Os}
    ${Ms}
    ${Rs}
    ${os(l)}
    ${Es}
    ${is(l)}
    ${Ls}
  </div>`}return{viewResults:hs,chainPanel:ls,doExport:cs}}export{Xs as createResults};
