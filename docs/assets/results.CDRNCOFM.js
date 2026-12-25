import{c as He,d as Ue}from"./chunk.KNX64JTT.js";import{b as _e,c as be,d as Ve,e as Ke,g as Ye,h as Je,i as Qe}from"./chunk.P6J4FPSP.js";import{a as ze,b as Ge}from"./chunk.XBU2AASJ.js";import{A as ee,B as ve,C as Be,D as De,H as Fe,K as je,m as B,r as D,s as Ae}from"./chunk.OTQACHA5.js";import"./chunk.4Q5HE5QJ.js";import{d as I}from"./chunk.4C2DYMQE.js";import{a as s,c as v,d as me,e as W,f as j,g as A,h as Ie,i as ge,k as $e}from"./chunk.Q3SV557R.js";import{b as X}from"./chunk.RRHUPC23.js";var se=u=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${u}</svg>`,O={download:se('<path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/>'),external:se('<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),chevronDown:se('<path d="m6 9 6 6 6-6"/>'),chevronUp:se('<path d="m6 15 6-6 6 6"/>')};function Ze(u){let n=u&&u.region;return n&&n.mode==="selected"?n.line||`Region: ${n.name||n.code}.`:"No region selected. Kleen uses the default provider routing split."}function As(u){let n=Ze(u),$=He(u);return $?`${n} ${$}`:n}function Zs(u){let{state:n,getAccount:$,engine:ae,mapUi:Xe,pill:ye,tokenPill:te,confPill:ne,estimatedPill:z,measuredPill:fe,gradeOf:es,hasAnySource:ss,hasStoredKeyData:we,periodBar:oe,placeText:re,hasCoords:G,userRegionLabel:as,siteWaterInfo:ts,siteEnergyInfo:ns,factorValueHtml:_,providerChainHtml:os,buildRows:le,countSourceRows:rs,rangeMathText:ls}=u;function k(e,a,t=""){return`<div class="kv"><span class="k">${e}${t}</span><span class="v">${a}</span></div>`}function is(e){let a=n.breakdown,t,i;a==="provider"?(t=[...e.byProvider].sort((c,r)=>r.tokens-c.tokens),i=c=>I(c.provider)):a==="month"?(t=[...e.byMonth].sort((c,r)=>c.month<r.month?1:-1),i=c=>c.month):(t=[...e.byModel].sort((c,r)=>r.tokens-c.tokens),i=c=>c.model);let o=t.map(c=>{let r=v(c.energy,"energy"),d=v(c.water,"water"),g=v(c.co2,"co2");return`<tr>
      <td><span class="model-name">${s(i(c))}</span>${a==="model"?`<span class="sub hide-mid">${s(I(c.provider))}</span>`:""}</td>
      <td class="r num">${W(c.tokens)}</td>
      <td class="r num">${r.mid}<span class="range">${r.rangeNum} ${r.unit}</span></td>
      <td class="r num">${d.mid}<span class="range">${d.rangeNum} ${d.unit}</span></td>
      <td class="r num">${g.mid}<span class="range">${g.rangeNum} ${g.unit}</span></td>
    </tr>`}).join(""),m=t.map(c=>{let r=v(c.energy,"energy"),d=v(c.water,"water"),g=v(c.co2,"co2");return`<div class="card-sm">
      <div class="c-top"><span class="c-name">${s(i(c))}</span><span class="num muted">${W(c.tokens)} tok</span></div>
      <div class="c-pairs">
        <div class="c-pair"><span>Energy</span><span class="v">${r.mid}</span></div>
        <div class="c-pair"><span>Water</span><span class="v">${d.mid}</span></div>
        <div class="c-pair"><span>CO2</span><span class="v">${g.mid}</span></div>
        <div class="c-pair"><span>Range</span><span class="v">${r.range}</span></div>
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
        <tbody>${o}</tbody>
      </table>
      <div class="cards-sm">${m}</div>
    </div>`}
  </section>`}function cs(e,a,t){let i=n.sources||{},o=e.profile&&e.profile.pue?_(e.profile.pue):"not published",m=e.profile&&e.profile.wue?_(e.profile.wue):"not published",c=e.profile&&e.profile.gridCarbon?_(e.profile.gridCarbon,"g/kWh"):"not published",r=e.profile&&e.profile.gridWater?_(e.profile.gridWater,"L/kWh"):"not published",d=ts(e.siteWater),g=ns(e.siteEnergy),S=d?`<span title="${s(d.title)}">${s(d.label)}</span> (${s(d.meta)})`:'<span class="dim">not published</span>',l=g?`${s(g.label)} (${s(g.meta)})`:'<span class="dim">not published</span>',b=os(),R=G()&&n.locResolved&&(as(n.locResolved)||re())||e.areaLabel||e.paths[0]&&e.paths[0].area&&e.paths[0].area.label||re()||"Unknown area",w=n.location.source==="gps"?"browser location":n.location.source==="pin"?"map pin":n.location.area?"area set":"",C=v(e.energy,"energy"),E=v(e.water,"water"),M=v(e.co2,"co2"),Y=e.paths.map(y=>`<div class="path-row">
      <span class="pm">${s(y.model)}</span>
      <span class="pa">${s(y.area.label)}</span>
      <span class="ps">${A(y.share)}</span>
      <span class="pc">${v(y.co2,"co2").mid}</span>
    </div>`).join(""),ce=e.sources.map(y=>{let N=i[y.id]||{},pe=N.url?` href="${s(N.url)}"`:"";return`<div class="src-item">${O.external}<a${pe} target="_blank" rel="noopener noreferrer">${s(N.publisher||y.publisher||"")} — ${s(N.title||y.label)} — ${s(N.date||y.date||"")}</a></div>`}).join(""),F=a.centers.length>1?`<p class="chain-note">This pin groups ${a.centers.length} centers: ${s(a.centers.map(y=>y.name).join(", "))}. Showing ${s(e.name)}.</p>`:"",de=`${W(e.tokens.mid)} tokens`;return`<section class="chain-panel" aria-live="polite" aria-label="Selected data center">
    <div class="chain-head">
      <div>
        <h3>${s(e.name)}</h3>
        <span class="sub">${s(e.operator)} · ${s(e.region||e.country)} · ${s(e.country)}</span>
      </div>
      ${ne(e.confidence)}
    </div>
    ${F}
    <div class="chain-block">
      <h4>The chain</h4>
      <div class="chain-lines">
        <div class="chain-line"><span class="cl">You</span><span class="cv">${s(R)}${w?` <span class="dim">· ${s(w)}</span>`:""}</span></div>
        <div class="chain-line"><span class="cl">Region</span><span class="cv">${s(e.region?`${e.region}, ${e.country}`:e.country)}</span></div>
        <div class="chain-line"><span class="cl">Center</span><span class="cv">${s(e.name)} · ${s(e.operator)}</span></div>
        ${b?`<div class="chain-line"><span class="cl">Provider</span><span class="cv">${b}</span></div>`:""}
        <div class="chain-line"><span class="cl">Site water</span><span class="cv">${S}</span></div>
        <div class="chain-line"><span class="cl">Site energy</span><span class="cv">${l}</span></div>
        <div class="chain-line"><span class="cl">Yearly</span><span class="cv">CO2 not published · PUE ${o} · WUE ${m}</span></div>
        <div class="chain-line"><span class="cl">Grid</span><span class="cv">carbon ${c} · water ${r}</span></div>
        <div class="chain-line"><span class="cl">÷</span><span class="cv">requests served per year: not published</span></div>
        <div class="chain-line"><span class="cl">=</span><span class="cv">per request: not published</span></div>
      </div>
      <p class="chain-note">Site water and site energy are shown only where the operator reports them. PUE, WUE and grid factors come from the area profile row; proxies and fallbacks carry their row name. Per-request figure = yearly reported total ÷ requests served per year, which is not published.</p>
    </div>
    <div class="chain-block">
      <h4>This period</h4>
      <div class="period-grid">
        <div class="pk"><span class="k">Share of tokens ${z()}</span><span class="v"><span class="mid">${A(e.share)}</span></span></div>
        <div class="pk"><span class="k">Tokens</span><span class="v"><span class="mid">${de}</span></span></div>
        <div class="pk"><span class="k">Energy</span><span class="v"><span class="mid">${C.mid}</span><span class="rng">${C.range}</span></span></div>
        <div class="pk"><span class="k">Water</span><span class="v"><span class="mid">${E.mid}</span><span class="rng">${E.range}</span></span></div>
        <div class="pk"><span class="k">CO2</span><span class="v"><span class="mid">${M.mid}</span><span class="rng">${M.range}</span></span></div>
      </div>
    </div>
    <div class="chain-block">
      <h4>Paths in this pin</h4>
      <div class="paths">${Y}</div>
    </div>
    <div class="chain-block">
      <h4>Sources</h4>
      <div class="src-list">${ce||'<span class="hint">No sources listed.</span>'}</div>
    </div>
  </section>`}let ke={model:e=>`${e.model} ${e.provider}`.toLowerCase(),area:e=>(e.area.label||"").toLowerCase(),region:e=>(e.region.name||"").toLowerCase(),center:e=>(e.center.name||"").toLowerCase(),share:e=>e.share,energy:e=>e.energy.mid,water:e=>e.water.mid,co2:e=>e.co2.mid,confidence:e=>({low:0,medium:1,high:2})[es(e)]??0};function Se(e){let a=[];e.assumedShare&&a.push({kind:"assumed",field:"Share",from:"OpenRouter host share"});for(let d of e.tags||[])a.push(d);if(!a.length)return"";let t=d=>d.kind==="proxy"?"Proxy":d.kind==="fallback"?"Fallback":"Assumed",i=d=>`${t(d)} ${d.field}: ${d.from}`,o=d=>{let g=d.kind==="assumed"?d.from:`${d.field}: ${d.from}`;return`<span class="tagline"><span class="pill pill-optional tag-pill">${t(d)}</span><span class="from-name">${s(g)}</span></span>`},m=a.slice(0,2),c=a.slice(2),r=c.length?`<span class="tagline dim" title="${s(c.map(i).join("; "))}">+${c.length} more</span>`:"";return`<span class="row-tags">${m.map(o).join("")}${r}</span>`}function ds(e){let{key:a,dir:t}=n.sort,i=ke[a]||ke.energy,o=t==="asc"?1:-1,m=n.groupBy,c=r=>m==="center"?`${r.center.name}|${r.center.id}`:`${r.model}|${r.provider}`;return[...e].sort((r,d)=>{let g=c(r),S=c(d);if(g!==S)return g<S?-1:1;let l=i(r),b=i(d);return l<b?-o:l>b?o:0})}function ps(e){let a=ds(e.grid),t=n.isWide,i=n.groupBy,o=l=>n.selectedCenter===l.center.id,m=new Set(e.grid.map(l=>l.center.id)).size,c=(l,b,R=!1)=>{let w=n.sort.key===l,C=w&&n.sort.dir==="asc"?O.chevronUp:O.chevronDown;return`<button type="button" class="sortbtn" data-action="sort" data-key="${l}" aria-pressed="${w}" aria-label="Sort by ${s(b)}">${s(b)}${C}</button>`},r=`<tr>
    <th scope="col">${c("model","Model")}</th>
    <th scope="col">${c("area","Area")}</th>
    <th scope="col">${c("region","Region")}</th>
    <th scope="col">${c("center","Data center")}</th>
    <th scope="col" class="r">${c("share","Share")}</th>
    <th scope="col" class="r">${c("energy","Energy")}</th>
    <th scope="col" class="r">${c("water","Water")}</th>
    <th scope="col" class="r">${c("co2","CO2")}</th>
    <th scope="col">${c("confidence","Confidence")}</th>
  </tr>`,d=null,g=[],S=[];for(let l of a){let b=i==="center"?`${l.center.name} · ${l.center.operator}`:`${l.model} · ${I(l.provider)}`;b!==d&&(d=b,g.push(`<tr class="group-row"><td colspan="9">${s(b)}</td></tr>`),S.push(`<div class="group-head">${s(b)}</div>`));let R=v(l.energy,"energy"),w=v(l.water,"water"),C=v(l.co2,"co2"),E=`rg-${l.model}-${l.provider}-${l.center.id}`,M=o(l);g.push(`<tr class="route-row${M?" is-selected":""}" data-action="select-center" data-center="${s(l.center.id)}">
      <td><button type="button" class="row-btn" data-action="select-center" data-center="${s(l.center.id)}" data-focus="${s(E)}" aria-pressed="${M?"true":"false"}" aria-label="${s(`${l.model}, ${l.host?l.host+" via ":""}${l.center.name}, ${A(l.share)} of tokens, confidence ${ze}`)}"><span class="model-name">${s(l.model)}</span></button><span class="sub hide-mid">${s(I(l.provider))}${l.host?` · ${s(l.host)}`:""}</span></td>
      <td>${s(l.area.label)}</td>
      <td>${s(l.region.name)}</td>
      <td>${s(l.center.name)}<span class="sub hide-mid">${s(l.center.operator)}</span></td>
      <td class="r num">${A(l.share)}</td>
      <td class="r num">${R.mid}<span class="range">${R.rangeNum} ${R.unit}</span></td>
      <td class="r num">${w.mid}<span class="range">${w.rangeNum} ${w.unit}</span></td>
      <td class="r num">${C.mid}<span class="range">${C.rangeNum} ${C.unit}</span></td>
      <td>${ne(l.confidence)}${Se(l)}</td>
    </tr>`),S.push(`<button type="button" class="route-card" data-action="select-center" data-center="${s(l.center.id)}" data-focus="${s(E)}" aria-pressed="${M?"true":"false"}">
      <span class="rc-top"><span class="rc-model">${s(l.model)}</span>${ne(l.confidence)}</span>
      <span class="rc-path">${s(l.area.label)} → ${s(l.region.name)} → ${s(l.center.name)}</span>
      <span class="rc-nums"><span><span class="lbl">Share </span>${A(l.share)}</span><span><span class="lbl">CO2 </span>${C.mid}</span><span><span class="lbl">Water </span>${w.mid}</span></span>
      ${Se(l)}
    </button>`)}return`<section class="panel" aria-label="Every route">
    <div class="panel-head">
      <div>
        <h2 class="section-title">Every route</h2>
        <p class="hint mt8">${e.grid.length} rows · ${m} data centers</p>
      </div>
      <div class="route-tools">
        <div class="seg" role="group" aria-label="Group rows">
          <button type="button" data-action="set-group" data-value="model" aria-pressed="${i==="model"}">Rows by model</button>
          <button type="button" data-action="set-group" data-value="center" aria-pressed="${i==="center"}">Rows by center</button>
        </div>
      </div>
    </div>
    <div class="table-wrap scroll" tabindex="0" role="region" aria-label="Every route table, scroll sideways if needed">
      <table class="rg-table">
        <caption class="sr-only">Every route</caption>
        <thead>${r}</thead>
        <tbody>${g.join("")}</tbody>
      </table>
      <div class="rg-cards">${S.join("")}</div>
    </div>
  </section>`}function us(e){if(!D($(),"exports")){n.exportStatus=Ae($())?`Exports are locked. Your last export is available on Billing until ${new Date($().exportGraceUntil).toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric"})}.`:ee($(),"exports").text,u.render({keepFocus:!0});return}if(!u.getCurrentResult())return;let a=u.getCurrentExport()||{result:u.getCurrentResult(),range:u.periodRange(),daysCovered:null,savedId:n.openResultId||null},t="",i="",o="";e==="json"?(t=be(a,"json"),i=JSON.stringify(Ve(a),null,2),o="application/json"):(t=be(a,"csv"),i=Ke(a),o="text/csv;charset=utf-8"),u.download(t,i,o),_e({name:t,text:i,mime:o,at:new Date().toISOString()}),n.exportStatus=`Saved ${t}.`;let m=Ye();Qe(m,{kind:"export",title:`Export ready · ${t}`,text:`Saved ${t} to your downloads. ${As(a.result)}`}),Je(m),u.render({keepFocus:!0,focusSel:`[data-action="export"][data-kind="${e}"]`})}let p={bottleMl:500,bulbName:"Philips LED Filament Bulb Clear 60W A19 (8 W)",bulbW:8,carName:"2026 Honda Pilot Sport 2WD",carMpg:22,co2PerGal:8887,odysseyEdition:"The Odyssey, Samuel Butler translation (Project Gutenberg eBook #1727)",odysseyWordsLow:117384,odysseyWordsMid:126689,odysseyWordsHigh:129435,odysseyTpwLow:1.29,odysseyTpwMid:1.33,odysseyTpwHigh:1.39};function f(e){return Number.isFinite(e)?e>=100?Math.round(e).toLocaleString("en-US"):e>=10?Number(e.toFixed(1)).toLocaleString("en-US"):Number(e.toFixed(2)).toLocaleString("en-US"):"—"}function ie(e){return Number.isFinite(e)?e>=100?Math.round(e).toLocaleString("en-US"):e>=10?Number(e.toFixed(1)).toLocaleString("en-US"):e>=.01?Number(e.toFixed(2)).toLocaleString("en-US"):e>=.001?Number(e.toFixed(3)).toLocaleString("en-US"):e>0?"<0.001":"0":"—"}function hs(e,a){if(a>0&&a<.001)return"under 0.001";let t=i=>i>0&&i<.1?i.toFixed(3):ie(i);return`${t(e)} – ${t(a)}`}function Ce(e){let a=Math.max(0,Math.min(1,e)),t=26,o=a*16.5;return`<svg class="bottle" viewBox="0 0 12 28" aria-hidden="true"><path class="b-outline" d="M4 1h4v3.2c0 .8.4 1.3 1 1.9 1 1 1.4 2 1.4 3.4V24a2 2 0 0 1-2 2H3.6a2 2 0 0 1-2-2V9.5c0-1.4.5-2.4 1.4-3.4.6-.6 1-1.1 1-1.9V1Z"/>${a<=0?"":`<rect class="b-fill" x="2.7" y="${(t-o).toFixed(2)}" width="6.6" height="${o.toFixed(2)}" rx="1"/>`}</svg>`}function V(e,a){let t=!!n.eqOpen[e];return`<button type="button" class="eq-toggle" data-action="toggle-eq" data-eq="${s(e)}" data-focus="eq-toggle-${s(e)}" aria-expanded="${t?"true":"false"}" aria-pressed="${t?"true":"false"}" aria-controls="eq-panel-${s(e)}" aria-label="${s(a)}">${O.chevronDown}</button>`}function K(e){return n.eqOpen[e]?"":" hidden"}let T={bulb:"https://www.usa.lighting.philips.com/consumer/p/led-filament-bulb-clear-60w-a19-e26/046677573478/specifications",car:"https://www.fueleconomy.gov/feg/noframes/50113.shtml",bottle:"https://www.zephyrhillswater.com/products/spring-water/500-ml-bottled-water",odyssey:"https://www.gutenberg.org/ebooks/1727",odysseyText:"https://www.gutenberg.org/cache/epub/1727/pg1727.txt",openaiTokenizer:"https://developers.openai.com/api/docs/tokenizer",finxterTokenizer:"https://blog.finxter.com/openai-tokenizer/"};function ms(){let e=ss(),a=D($(),"apiKeys"),t=B($()).name;if(!e){if(!a){let i=we();return`<div class="stack">
        <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">Your results will show here once a source is added.</p></div>
        <section class="panel empty-state" aria-label="${i?"Provider keys locked":"No source yet"}">
          <h2 class="panel-title">${i?"Your provider keys are locked on Free.":"Nothing to show yet."}</h2>
          <p class="hint mt8">${i?`Provider keys connect on Trial and above. Free keeps 30 days of history. Your saved keys and synced usage stay in this browser and come back when you upgrade. On ${s(t)}, enter tokens by hand.`:`On ${s(t)}, enter tokens by hand. Provider keys and exports are on Trial and above.`}</p>
          <p class="mt16 row-actions"><button type="button" class="btn btn-primary" data-action="goto-manual">Enter tokens by hand</button>${i?`<a class="btn btn-secondary" href="${X("Personal")}">Upgrade to Personal</a>`:'<a class="btn btn-secondary" href="#/billing">See plans</a>'}</p>
        </section>
      </div>`}return`<div class="stack">
      <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">Your results will show here once a source is added.</p></div>
      <section class="panel empty-state" aria-label="No source yet">
        <h2 class="panel-title">Nothing to show yet.</h2>
        <p class="hint mt8">Add a key on Connect, or add a manual row.</p>
        <p class="mt16"><a class="btn btn-primary" href="#/">Go to Connect</a></p>
      </section>
    </div>`}return`<div class="stack">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">Nothing matched the current period.</p></div>
    <section aria-label="Period">${oe("r-")}</section>
    <section class="panel empty-state">
      <h2 class="panel-title">No usage found for this period.</h2>
      <p class="hint mt8">Try a longer period, or check the dates on your manual rows.</p>
      <p class="mt16"><button type="button" class="btn btn-secondary" data-action="set-period" data-value="all">Use all dates</button></p>
    </section>
  </div>`}function gs(){let e=null,a=null;for(let t of Object.keys(n.usage)){let i=n.usage[t];for(let o of i&&i.rows||[])o.day&&((!e||o.day<e)&&(e=o.day),(!a||o.day>a)&&(a=o.day))}for(let t of n.manual)t.from&&(!e||t.from<e)&&(e=t.from),t.to&&(!a||t.to>a)&&(a=t.to);return{oldest:e,newest:a}}function Re(e){let a=B($()),t=a.historyDays||30,i=gs(),o=ve($()),m=ge(),c=a.name==="Free"?`Free keeps ${t} days of history.`:`${a.name} keeps ${t} days of history.`,d=!!(e&&e.to&&o&&e.to<o)?`The selected period ends ${s(e.to)}, before the ${t} day window from ${s(o)} to ${s(m)}.`:`You have usage${i.oldest&&i.newest?` from ${s(i.oldest)} to ${s(i.newest)}`:""}, which is outside the ${t} day window ending ${s(m)}.`;return`<div class="stack">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">Your usage is older than the history on ${s(a.name)}.</p></div>
    <section aria-label="Period">${oe("r-")}</section>
    <section class="panel lock-box" aria-label="Plan history limit">
      <div class="lock-head"><h2 class="section-title">${s(a.name)} keeps ${t} days of history</h2><span class="pill pill-optional">History limit</span></div>
      <p class="lock-line mt8">${s(c)} ${d}</p>
      <p class="hint mt8">Personal keeps full history. Upgrade to open all of your past usage.</p>
      <p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="set-period" data-value="30d">Show last 30 days</button><a class="btn btn-primary" href="${X("Personal")}">Upgrade to Personal</a><a class="btn btn-secondary" href="#/billing">See plans</a></p>
    </section>
  </div>`}function xe(e,a,t){u.setCurrentResult(null),u.setCurrentExport(null);let i=e.nearest||e.routing&&e.routing.nearest||null,o=e.pair||e.routing&&e.routing.pair||"",m=e.line||"This model is not served in the selected region.",c=e.routing&&e.routing.line||"";return`<div class="stack">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">${s(a.from)} to ${s(a.to)}.</p></div>
    ${t?`<section class="panel saved-banner" aria-label="Saved result"><p class="hint">Viewing a saved result from ${s(t.day)}. <button type="button" class="linkbtn" data-action="close-saved">Back to current calculation</button></p></section>`:""}
    <section class="panel route-blocked" aria-label="Model not served in this region" data-model-unavailable data-model-routing="${s(c)}">
      <div class="panel-head"><h2 class="section-title">Model not served in this region</h2></div>
      <p class="route-blocked-line" role="status" data-route-line data-model-routing-line>${s(m)}</p>
      <p class="hint" data-route-pair data-model-region-pair>${s(o)}</p>
      ${i?`<div class="row-actions mt12"><button type="button" class="btn btn-primary" data-action="switch-model-region" data-code="${s(i.code)}" data-name="${s(i.name)}" data-model-id="${s(e.modelId||"")}">Switch region to ${s(i.name)}</button></div>`:""}
      <p class="hint mt12">No estimate is shown for this model and region pair.</p>
    </section>
  </div>`}async function $s(e){n.locProvider=null,u.setCurrentExport(null);let a=null;if(n.openResultId){let h=n.openResultId;a=De($(),Fe()).find(U=>U.id===h)||null,a||(n.openResultId=null)}let t,i,o,m=null,c={limited:!1};if(a)o=a.result,t=a.range,i=a.rowCount||0,m=a.daysCovered!=null?a.daysCovered:a.period&&a.period.daysCovered!=null?a.period.daysCovered:null,m==null&&(m=$e(t.from,t.to)+1),u.setCurrentResult(o);else{let h=u.periodRange();t=Be($(),h.from,h.to),c={limited:t.limited};let x=B($()),U=le(t);if(U.length===0){if(c.limited&&x.historyDays)return Re(t);if(le({from:"0000-01-01",to:"9999-12-31"}).length>0&&x.historyDays){let he=ve($());if((he?le({from:he,to:ge()}):[]).length===0)return Re(t)}return ms()}i=rs(t);let Z=D($(),"apiKeys")?Object.values(n.usage).flatMap(q=>q&&q.rows||[]):[];m=je(t,n.manual,Z);let L=n.location.area?n.areas.find(q=>q.id===n.location.area):null;try{o=await ae.estimate({rows:U,period:{from:t.from,to:t.to},context:{region:n.location.country||null,accountCountry:n.location.country||null,area:L?L.id:null,areaLabel:re()||(L?L.site:n.location.country?`${n.location.country} (no area set)`:null),lat:G()?n.location.lat:null,lon:G()?n.location.lon:null,locationSource:n.location.source||null}})}catch{return`<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1></div><section class="panel"><p class="err" role="alert">${typeof navigator<"u"&&navigator.onLine===!1?"Kleen could not load the estimate data while this browser is offline. Check your connection, then try again.":"Kleen could not build the estimate from these rows. Check the data and try again."}</p><p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="retry-route">Retry</button><a class="btn btn-secondary" href="#/">Open Connect</a></p></section></div>`}if(e!==u.getRenderSeq())return null;if(o&&o.unavailable)return xe(o,t,a);u.setCurrentResult(o)}if(e!==u.getRenderSeq())return null;if(o&&o.unavailable)return xe(o,t,a);if(u.setCurrentResult(o),u.setCurrentExport({result:o,range:{from:t.from,to:t.to},rowCount:i,daysCovered:m,savedId:a?a.id:null}),!n.sources||Object.keys(n.sources).length===0)try{n.sources=await ae.getSources()}catch{}if(n.locProvider=null,G()){let h=[...o.grid].sort((L,q)=>q.energy.mid-L.energy.mid),x=n.selectedCenter?h.find(L=>L.center.id===n.selectedCenter):null;x||(x=h[0]||null);let U=x?x.provider:"auto",Z=x?x.model:a&&a.models&&a.models[0]||o.byModel[0]&&o.byModel[0].model;if(Z)try{n.locProvider=await ae.resolveProviderLocation({lat:n.location.lat,lon:n.location.lon,provider:U,model:Z})}catch{n.locProvider=null}}if(e!==u.getRenderSeq())return null;let r=o.totals,d=o.routing||null,g=d&&d.vendorAverage?d.rangeLabel||"Vendor-average range":"",S=h=>g?`<span class="t-range-label">${s(g)}:</span> ${h}`:h,l=v(r.energy,"energy"),b=v(r.water.total,"water"),R=v(r.co2,"co2"),w=v(r.water.direct,"water"),C=v(r.water.indirect,"water"),E=p.bulbW/1e3,M=r.energy.low/E,Y=r.energy.mid/E,ce=r.energy.high/E,F=p.co2PerGal/p.carMpg,de=r.co2.low/F,y=r.co2.mid/F,N=r.co2.high/F,pe=r.water.total.low/p.bottleMl*1e3,H=r.water.total.mid/p.bottleMl*1e3,J=r.water.total.high/p.bottleMl*1e3,Q=r.tokens.in+r.tokens.out,Ee=p.odysseyWordsLow*p.odysseyTpwLow,Le=p.odysseyWordsMid*p.odysseyTpwMid,Me=p.odysseyWordsHigh*p.odysseyTpwHigh,vs=Q/Me,Pe=Q/Le,bs=Q/Ee,ys=Math.min(5,Math.ceil(H)),qe="";for(let h=0;h<ys;h++)qe+=Ce(H-h);let Oe=Math.min(2e3,Math.ceil(J)),Te="";for(let h=0;h<Oe;h++)Te+=Ce(1);let ue=!!n.eqOpen.bottles,fs=J>5?`<button type="button" class="eq-more-toggle" data-action="toggle-eq" data-eq="bottles" data-focus="eq-toggle-bottles" aria-expanded="${ue?"true":"false"}" aria-pressed="${ue?"true":"false"}" aria-controls="eq-panel-bottles">Show every bottle (${f(Oe)} at most use)<span class="eq-chev">${O.chevronDown}</span></button>
      <div class="eq-more-panel" id="eq-panel-bottles"${ue?"":" hidden"}><div class="eq-bottles mt8">${Te}</div>${J>2e3?'<p class="hint mt8">Showing the first 2,000 bottles.</p>':""}</div>`:"",ws=`<div class="eq-panel" id="eq-panel-energy"${K("energy")}>
      <p class="eq-detail"><strong>≈ ${f(Y)} hours</strong> of running a ${s(p.bulbName)}.</p>
      <p class="eq-range">Range: ${f(M)} – ${f(ce)} hours</p>
      <p class="hint">Comparison figure: ${p.bulbW} W bulb. One hour uses ${p.bulbW} Wh. Source: <a href="${T.bulb}" target="_blank" rel="noopener noreferrer">Philips product specifications, wattage 8 W</a>.</p>
    </div>`,ks=`<div class="eq-panel" id="eq-panel-water"${K("water")}>
      <p class="eq-detail"><strong>≈ ${f(H)} bottles</strong> of water (${p.bottleMl} mL each).</p>
      <p class="eq-range">Range: ${f(pe)} – ${f(J)} bottles</p>
      <div class="eq-bottles" aria-hidden="true">${qe}</div>
      ${fs}
      <p class="hint">Comparison figure: ${p.bottleMl} mL bottle.${Math.abs(H-Math.floor(H))>.05?" Part-filled bottles show the part.":""} Source: <a href="${T.bottle}" target="_blank" rel="noopener noreferrer">Zephyrhills, 500 mL bottled water</a>.</p>
    </div>`,Ss=`<div class="eq-panel" id="eq-panel-co2"${K("co2")}>
      <p class="eq-detail"><strong>≈ ${f(y)} miles</strong> in a ${s(p.carName)}.</p>
      <p class="eq-range">Range: ${f(de)} – ${f(N)} miles</p>
      <p class="hint">Comparison figures: EPA combined ${p.carMpg} mpg and ${p.co2PerGal.toLocaleString("en-US")} g CO2 per gallon of gasoline. Source: <a href="${T.car}" target="_blank" rel="noopener noreferrer">fueleconomy.gov, 2026 Honda Pilot FWD</a>.</p>
    </div>`,Cs=`<div class="eq-panel" id="eq-panel-tokens"${K("tokens")}>
      <p class="eq-detail"><strong>≈ ${ie(Pe)} copies</strong> of ${s(p.odysseyEdition)}.</p>
      <p class="eq-range">Range: ${hs(vs,bs)} copies</p>
      <p class="eq-range">Words per copy: ${p.odysseyWordsLow.toLocaleString("en-US")} – ${p.odysseyWordsHigh.toLocaleString("en-US")} (mid ${p.odysseyWordsMid.toLocaleString("en-US")})</p>
      <p class="eq-range">Tokens per copy: ≈ ${Math.round(Ee).toLocaleString("en-US")} – ${Math.round(Me).toLocaleString("en-US")} (mid ≈ ${Math.round(Le).toLocaleString("en-US")})</p>
      <p class="hint">Edition and word count: Samuel Butler translation, Project Gutenberg eBook #1727. Word count counted for Kleen from the <a href="${T.odysseyText}" target="_blank" rel="noopener noreferrer">Project Gutenberg plain text</a> (also on the <a href="${T.odyssey}" target="_blank" rel="noopener noreferrer">eBook page</a>): ${p.odysseyWordsLow.toLocaleString("en-US")} words in the 24 books only; ${p.odysseyWordsMid.toLocaleString("en-US")} with the translator's footnotes; ${p.odysseyWordsHigh.toLocaleString("en-US")} for the whole edition with front matter and footnotes.</p>
      <p class="hint">Assumption: English prose with a modern OpenAI tokenizer. OpenAI's rule of thumb is 100 tokens ≈ 75 words (${p.odysseyTpwMid} tokens per word): <a href="${T.openaiTokenizer}" target="_blank" rel="noopener noreferrer">OpenAI Tokenizer docs</a>. Measured English prose on OpenAI's o200k_base tokenizer is ${p.odysseyTpwLow} tokens per word on average and up to ${p.odysseyTpwHigh} across 10 Gutenberg books: <a href="${T.finxterTokenizer}" target="_blank" rel="noopener noreferrer">Finxter, OpenAI Tokenizer Tested</a>. Other tokenizers can differ.</p>
    </div>`,Rs=`<section class="panel" aria-label="Totals">
    <h2 class="sr-only">Totals</h2>
    <div class="totals">
      <div class="total">
        <div class="t-label"><span class="t-name">Tokens</span>${te(r)}</div>
        <div class="t-value-row"><span class="t-big">${W(Q)}</span><span class="t-eq">≈ ${ie(Pe)} copies of The Odyssey</span>${V("tokens","Token comparison details")}</div>
        <span class="t-range">in ${W(r.tokens.in)} · out ${W(r.tokens.out)}</span>
        ${Cs}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">Energy</span>${z()}</div>
        <div class="t-value-row"><span class="t-big">${l.mid}</span><span class="t-eq">≈ ${f(Y)} h of a Philips 8 W LED bulb</span>${V("energy","Energy comparison details")}</div>
        <span class="t-range" data-range-label="${s(g)}">${S(l.range)}</span>
        ${ws}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">Water</span>${z()}</div>
        <div class="t-value-row"><span class="t-big">${b.mid}</span><span class="t-eq">≈ ${f(H)} bottles of water</span>${V("water","Water comparison details")}</div>
        <span class="t-range" data-range-label="${s(g)}">${S(b.range)}</span>
        ${ks}
        <span class="t-detail">direct ${w.mid} · indirect ${C.mid}</span>
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">CO2</span>${z()}</div>
        <div class="t-value-row"><span class="t-big">${R.mid}</span><span class="t-eq">≈ ${f(y)} mi in a 2026 Honda Pilot</span>${V("co2","CO2 comparison details")}</div>
        <span class="t-range" data-range-label="${s(g)}">${S(R.range)}</span>
        ${Ss}
      </div>
    </div>
  </section>`,xs=m??$e(t.from,t.to)+1,P=[];r.trainingShare&&P.push(k("Training share (optional, not added)",me(r.trainingShare,"energy"),ye("optional","Optional","hollow"))),r.embodied&&P.push(k("Embodied CO2 (optional, not added)",me(r.embodied,"co2"),ye("optional","Optional","hollow"))),P.push(k("Region split","Likely, see map","")),P.push(k("CO2",`<span title="${s(R.range)}">${R.mid}</span>`)),P.push(k("Indirect water",C.mid)),P.push(k("Direct water",w.mid)),P.push(k("Energy",l.mid));let Es=`<section class="panel" aria-label="Reported and estimated">
    <div class="panel-head"><h2 class="section-title">Reported or estimated</h2></div>
    <div class="mve">
      <div>
        <h3>Reported or entered</h3>
        ${k("Tokens in",`<span>${j(r.tokens.in)}</span> ${te(r)}`)}
        ${k("Tokens out",`<span>${j(r.tokens.out)}</span> ${te(r)}`)}
        ${k("Requests",r.requests.value!=null?j(r.requests.value)+" "+fe():"—")}
        ${k("Spend",r.spend.value!=null?Ie(r.spend.value)+" "+fe():"—")}
        ${k("Days covered",j(xs))}
      </div>
      <div>
        <h3>Estimated</h3>
        ${P.join("")}
      </div>
    </div>
    ${o.notes&&o.notes.length?`<details class="mt12" ${o.notes.length<=3?"open":""}><summary class="hint" style="cursor:pointer">Engine notes (${o.notes.length})</summary><ul class="notes mt8" aria-label="Engine notes">${o.notes.map(h=>`<li>${s(h)}</li>`).join("")}</ul></details>`:""}
  </section>`,Ls="",Ms=`<section class="panel" aria-label="Estimate region">
    <div class="panel-head"><h2 class="section-title">Estimate region</h2><a class="btn btn-secondary btn-sm" href="#/regions">Open Regions</a></div>
    <p class="hint" data-estimate-region>${s(Ze(o))}</p>
  </section>`,Ps=`<section class="panel" aria-label="Model routing" data-model-routing>
    <div class="panel-head"><h2 class="section-title">Model routing</h2></div>
    ${d?`<p class="hint" data-model-region-pair>${s(d.pair||"")}</p>
    <p class="route-line" data-route-line data-model-routing-line>${s(d.line||"")}</p>
    ${d.rangeLabel?`<p class="hint route-range" data-routing-range-label>${s(d.rangeLabel)}</p>`:""}
    ${d.items&&d.items.length>1?`<ul class="route-items mt8">${d.items.map(h=>`<li><span class="route-item-pair">${s(h.pair||"")}</span> <span class="hint">${s(h.line||"")}</span></li>`).join("")}</ul>`:""}`:'<p class="hint" data-model-region-pair>Model routing not recorded for this saved result.</p>'}
  </section>`,qs=`<section class="panel" aria-label="By region">
    <div class="panel-head"><h2 class="section-title">By region</h2><a class="btn btn-secondary btn-sm" href="#/regions">Open Regions</a></div>
    <p class="hint">See where this estimate came from: the same regions on a map, in a bar chart and in ranked rows, for CO2, water and energy. Every figure keeps its low-to-high range.</p>
  </section>`,Os=`<div class="mt16">${u.mapMod.renderMapSection(o,Xe)}</div>`,Ts=D($(),"exports")?`<section class="panel" aria-label="Export">
    <div class="panel-head"><h2 class="section-title">Export</h2></div>
    <p class="hint">Exports cover the period on screen, from ${s(t.from)} to ${s(t.to)}. JSON holds the full result. CSV holds one row per route with tokens, units, ranges and source ids. Neither file holds a key.</p>
    <div class="export-row mt12">
      <button type="button" class="btn btn-secondary" data-action="export" data-kind="json">${O.download}Export JSON</button>
      <button type="button" class="btn btn-secondary" data-action="export" data-kind="csv">${O.download}Export CSV</button>
    </div>
    <p class="export-status" role="status">${s(n.exportStatus)}</p>
  </section>`:`<section class="panel" aria-label="Export">
    <div class="panel-head"><h2 class="section-title">Export</h2><span class="pill pill-optional">Locked</span></div>
    <p class="hint">Exports cover the period on screen, from ${s(t.from)} to ${s(t.to)}. JSON holds the full result. CSV holds one row per route with tokens, units, ranges and source ids.</p>
    <p class="lock-line mt8">${s(ee($(),"exports").text)}</p>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${s(ee($(),"exports").ctaLabel)}</a></p>
  </section>`,Ne=[...new Set((o.byModel||[]).map(h=>h.provider))],Ns=Ne.length?` Provider used: ${Ne.map(h=>I(h)).join(", ")}${o.meta&&o.meta.providerMode==="auto"?" (auto route)":""}.`:"",Ws=`${a?`Saved result from ${a.day}. `:""}${t.from} to ${t.to}. ${i} usage ${i===1?"row":"rows"} went into the engine.${Ns}`,We=Ue(d),Hs=`<div class="result-notes mt12">
    <p class="hint range-math" data-range-arithmetic>${s(ls)}</p>
    <p class="hint" data-confidence-note>${s(Ge)}</p>
    ${We?`<p class="hint" data-routing-footnote>${s(We)}</p>`:""}
  </div>`,Us=!a&&!D($(),"apiKeys")&&we()?`<section class="panel lock-box" aria-label="Plan provider key limit"><p class="hint">Provider keys connect on Trial and above. Your saved keys and synced usage are hidden on ${s(B($()).name)}. <a href="#/billing">See plans</a></p></section>`:"",Is=`<section class="panel" aria-label="Save result">
    <div class="panel-head"><h2 class="section-title">Save result</h2><span class="pill pill-optional">${s(t.from)} to ${s(t.to)}</span></div>
    <p class="hint">Viewing Results does not save anything. Save result adds one row for this period to Dashboard. Saving the same period again updates that row.</p>
    <div class="row-actions mt12">
      <button type="button" class="btn btn-primary" data-action="save-result">Save result</button>
    </div>
    <p class="hint mt8" role="status" data-save-note>${s(n.saveNote||"")}</p>
  </section>`;return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p>
      <h1>Results</h1>
      <p class="lead">${s(Ws)}</p>
    </div>
    ${a?`<section class="panel saved-banner" aria-label="Saved result"><p class="hint">Viewing a saved result from ${s(a.day)}. <button type="button" class="linkbtn" data-action="close-saved">Back to current calculation</button></p></section>`:""}
    ${Us}
    <section aria-label="Period">${oe("r-")}${Ls}</section>
    ${c.limited?`<section class="panel lock-box" aria-label="Plan history limit"><p class="hint">Free keeps ${B($()).historyDays} days of history. Showing ${s(t.from)} to ${s(t.to)}. Longer periods are on Trial and above. <a href="${X("Personal")}">Upgrade to Personal</a> <a href="#/billing">See plans</a></p></section>`:""}
    ${Is}
    ${Ms}
    ${Ps}
    ${Rs}
    ${Hs}
    ${qs}
    ${Es}
    ${is(o)}
    ${Os}
    ${ps(o)}
    ${Ts}
  </div>`}return{viewResults:$s,chainPanel:cs,doExport:us}}export{Zs as createResults};
