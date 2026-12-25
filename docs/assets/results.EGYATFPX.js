import{b as Ie,c as me,d as De,e as Be,g as Fe,h as je,i as Ae}from"./chunk.XAMKE7ET.js";import{a as He,b as Ue}from"./chunk.XBU2AASJ.js";import{A as Q,B as he,C as qe,D as Me,H as Ne,K as We,m as B,r as F,s as Te}from"./chunk.756GBOQE.js";import"./chunk.SVJIWZUA.js";import{d as D}from"./chunk.4C2DYMQE.js";import{a as s,c as v,d as de,e as W,f as j,g as I,h as Oe,i as pe,k as ue}from"./chunk.Q3SV557R.js";import{b as J}from"./chunk.RRHUPC23.js";function Is(g){let{state:r,getAccount:$,engine:Z,ICON:O,mapUi:Ge,pill:$e,tokenPill:X,confPill:ee,estimatedPill:A,measuredPill:ve,gradeOf:_e,hasAnySource:ze,hasStoredKeyData:ge,periodBar:se,placeText:te,hasCoords:G,userRegionLabel:Ye,siteWaterInfo:Ke,siteEnergyInfo:Ve,factorValueHtml:_,providerChainHtml:Je,buildRows:ae,countSourceRows:Qe,rangeMathText:Ze}=g;function k(e,a,t=""){return`<div class="kv"><span class="k">${e}${t}</span><span class="v">${a}</span></div>`}function Xe(e){let a=r.breakdown,t,c;a==="provider"?(t=[...e.byProvider].sort((i,n)=>n.tokens-i.tokens),c=i=>D(i.provider)):a==="month"?(t=[...e.byMonth].sort((i,n)=>i.month<n.month?1:-1),c=i=>i.month):(t=[...e.byModel].sort((i,n)=>n.tokens-i.tokens),c=i=>i.model);let l=t.map(i=>{let n=v(i.energy,"energy"),d=v(i.water,"water"),h=v(i.co2,"co2");return`<tr>
      <td><span class="model-name">${s(c(i))}</span>${a==="model"?`<span class="sub hide-mid">${s(D(i.provider))}</span>`:""}</td>
      <td class="r num">${W(i.tokens)}</td>
      <td class="r num">${n.mid}<span class="range">${n.rangeNum} ${n.unit}</span></td>
      <td class="r num">${d.mid}<span class="range">${d.rangeNum} ${d.unit}</span></td>
      <td class="r num">${h.mid}<span class="range">${h.rangeNum} ${h.unit}</span></td>
    </tr>`}).join(""),u=t.map(i=>{let n=v(i.energy,"energy"),d=v(i.water,"water"),h=v(i.co2,"co2");return`<div class="card-sm">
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
  </section>`}function es(e,a,t){let c=r.sources||{},l=e.profile&&e.profile.pue?_(e.profile.pue):"not published",u=e.profile&&e.profile.wue?_(e.profile.wue):"not published",i=e.profile&&e.profile.gridCarbon?_(e.profile.gridCarbon,"g/kWh"):"not published",n=e.profile&&e.profile.gridWater?_(e.profile.gridWater,"L/kWh"):"not published",d=Ke(e.siteWater),h=Ve(e.siteEnergy),w=d?`<span title="${s(d.title)}">${s(d.label)}</span> (${s(d.meta)})`:'<span class="dim">not published</span>',o=h?`${s(h.label)} (${s(h.meta)})`:'<span class="dim">not published</span>',y=Je(),x=G()&&r.locResolved&&(Ye(r.locResolved)||te())||e.areaLabel||e.paths[0]&&e.paths[0].area&&e.paths[0].area.label||te()||"Unknown area",S=r.location.source==="gps"?"browser location":r.location.source==="pin"?"map pin":r.location.area?"area set":"",C=v(e.energy,"energy"),N=v(e.water,"water"),R=v(e.co2,"co2"),oe=e.paths.map(b=>`<div class="path-row">
      <span class="pm">${s(b.model)}</span>
      <span class="pa">${s(b.area.label)}</span>
      <span class="ps">${I(b.share)}</span>
      <span class="pc">${v(b.co2,"co2").mid}</span>
    </div>`).join(""),K=e.sources.map(b=>{let E=c[b.id]||{},H=E.url?` href="${s(E.url)}"`:"";return`<div class="src-item">${O.external}<a${H} target="_blank" rel="noopener noreferrer">${s(E.publisher||b.publisher||"")} — ${s(E.title||b.label)} — ${s(E.date||b.date||"")}</a></div>`}).join(""),re=a.centers.length>1?`<p class="chain-note">This pin groups ${a.centers.length} centers: ${s(a.centers.map(b=>b.name).join(", "))}. Showing ${s(e.name)}.</p>`:"",le=`${W(e.tokens.mid)} tokens`;return`<section class="chain-panel" aria-live="polite" aria-label="Selected data center">
    <div class="chain-head">
      <div>
        <h3>${s(e.name)}</h3>
        <span class="sub">${s(e.operator)} · ${s(e.region||e.country)} · ${s(e.country)}</span>
      </div>
      ${ee(e.confidence)}
    </div>
    ${re}
    <div class="chain-block">
      <h4>The chain</h4>
      <div class="chain-lines">
        <div class="chain-line"><span class="cl">You</span><span class="cv">${s(x)}${S?` <span class="dim">· ${s(S)}</span>`:""}</span></div>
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
        <div class="pk"><span class="k">Share of tokens ${A()}</span><span class="v"><span class="mid">${I(e.share)}</span></span></div>
        <div class="pk"><span class="k">Tokens</span><span class="v"><span class="mid">${le}</span></span></div>
        <div class="pk"><span class="k">Energy</span><span class="v"><span class="mid">${C.mid}</span><span class="rng">${C.range}</span></span></div>
        <div class="pk"><span class="k">Water</span><span class="v"><span class="mid">${N.mid}</span><span class="rng">${N.range}</span></span></div>
        <div class="pk"><span class="k">CO2</span><span class="v"><span class="mid">${R.mid}</span><span class="rng">${R.range}</span></span></div>
      </div>
    </div>
    <div class="chain-block">
      <h4>Paths in this pin</h4>
      <div class="paths">${oe}</div>
    </div>
    <div class="chain-block">
      <h4>Sources</h4>
      <div class="src-list">${K||'<span class="hint">No sources listed.</span>'}</div>
    </div>
  </section>`}let be={model:e=>`${e.model} ${e.provider}`.toLowerCase(),area:e=>(e.area.label||"").toLowerCase(),region:e=>(e.region.name||"").toLowerCase(),center:e=>(e.center.name||"").toLowerCase(),share:e=>e.share,energy:e=>e.energy.mid,water:e=>e.water.mid,co2:e=>e.co2.mid,confidence:e=>({low:0,medium:1,high:2})[_e(e)]??0};function ye(e){let a=[];e.assumedShare&&a.push({kind:"assumed",field:"Share",from:"OpenRouter host share"});for(let d of e.tags||[])a.push(d);if(!a.length)return"";let t=d=>d.kind==="proxy"?"Proxy":d.kind==="fallback"?"Fallback":"Assumed",c=d=>`${t(d)} ${d.field}: ${d.from}`,l=d=>{let h=d.kind==="assumed"?d.from:`${d.field}: ${d.from}`;return`<span class="tagline"><span class="pill pill-optional tag-pill">${t(d)}</span><span class="from-name">${s(h)}</span></span>`},u=a.slice(0,2),i=a.slice(2),n=i.length?`<span class="tagline dim" title="${s(i.map(c).join("; "))}">+${i.length} more</span>`:"";return`<span class="row-tags">${u.map(l).join("")}${n}</span>`}function ss(e){let{key:a,dir:t}=r.sort,c=be[a]||be.energy,l=t==="asc"?1:-1,u=r.groupBy,i=n=>u==="center"?`${n.center.name}|${n.center.id}`:`${n.model}|${n.provider}`;return[...e].sort((n,d)=>{let h=i(n),w=i(d);if(h!==w)return h<w?-1:1;let o=c(n),y=c(d);return o<y?-l:o>y?l:0})}function ts(e){let a=ss(e.grid),t=r.isWide,c=r.groupBy,l=o=>r.selectedCenter===o.center.id,u=new Set(e.grid.map(o=>o.center.id)).size,i=(o,y,x=!1)=>{let S=r.sort.key===o,C=S&&r.sort.dir==="asc"?O.chevronUp:O.chevronDown;return`<button type="button" class="sortbtn" data-action="sort" data-key="${o}" aria-pressed="${S}" aria-label="Sort by ${s(y)}">${s(y)}${C}</button>`},n=`<tr>
    <th scope="col">${i("model","Model")}</th>
    <th scope="col">${i("area","Area")}</th>
    <th scope="col">${i("region","Region")}</th>
    <th scope="col">${i("center","Data center")}</th>
    <th scope="col" class="r">${i("share","Share")}</th>
    <th scope="col" class="r">${i("energy","Energy")}</th>
    <th scope="col" class="r">${i("water","Water")}</th>
    <th scope="col" class="r">${i("co2","CO2")}</th>
    <th scope="col">${i("confidence","Confidence")}</th>
  </tr>`,d=null,h=[],w=[];for(let o of a){let y=c==="center"?`${o.center.name} · ${o.center.operator}`:`${o.model} · ${D(o.provider)}`;y!==d&&(d=y,h.push(`<tr class="group-row"><td colspan="9">${s(y)}</td></tr>`),w.push(`<div class="group-head">${s(y)}</div>`));let x=v(o.energy,"energy"),S=v(o.water,"water"),C=v(o.co2,"co2"),N=`rg-${o.model}-${o.provider}-${o.center.id}`,R=l(o);h.push(`<tr class="route-row${R?" is-selected":""}" data-action="select-center" data-center="${s(o.center.id)}">
      <td><button type="button" class="row-btn" data-action="select-center" data-center="${s(o.center.id)}" data-focus="${s(N)}" aria-pressed="${R?"true":"false"}" aria-label="${s(`${o.model}, ${o.host?o.host+" via ":""}${o.center.name}, ${I(o.share)} of tokens, confidence ${He}`)}"><span class="model-name">${s(o.model)}</span></button><span class="sub hide-mid">${s(D(o.provider))}${o.host?` · ${s(o.host)}`:""}</span></td>
      <td>${s(o.area.label)}</td>
      <td>${s(o.region.name)}</td>
      <td>${s(o.center.name)}<span class="sub hide-mid">${s(o.center.operator)}</span></td>
      <td class="r num">${I(o.share)}</td>
      <td class="r num">${x.mid}<span class="range">${x.rangeNum} ${x.unit}</span></td>
      <td class="r num">${S.mid}<span class="range">${S.rangeNum} ${S.unit}</span></td>
      <td class="r num">${C.mid}<span class="range">${C.rangeNum} ${C.unit}</span></td>
      <td>${ee(o.confidence)}${ye(o)}</td>
    </tr>`),w.push(`<button type="button" class="route-card" data-action="select-center" data-center="${s(o.center.id)}" data-focus="${s(N)}" aria-pressed="${R?"true":"false"}">
      <span class="rc-top"><span class="rc-model">${s(o.model)}</span>${ee(o.confidence)}</span>
      <span class="rc-path">${s(o.area.label)} → ${s(o.region.name)} → ${s(o.center.name)}</span>
      <span class="rc-nums"><span><span class="lbl">Share </span>${I(o.share)}</span><span><span class="lbl">CO2 </span>${C.mid}</span><span><span class="lbl">Water </span>${S.mid}</span></span>
      ${ye(o)}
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
  </section>`}function as(e){if(!F($(),"exports")){r.exportStatus=Te($())?`Exports are locked. Your last export is available on Billing until ${new Date($().exportGraceUntil).toLocaleDateString("en-US",{day:"numeric",month:"short",year:"numeric"})}.`:Q($(),"exports").text,g.render({keepFocus:!0});return}if(!g.getCurrentResult())return;let a=g.getCurrentExport()||{result:g.getCurrentResult(),range:g.periodRange(),daysCovered:null,savedId:r.openResultId||null},t="",c="",l="";e==="json"?(t=me(a,"json"),c=JSON.stringify(De(a),null,2),l="application/json"):(t=me(a,"csv"),c=Be(a),l="text/csv;charset=utf-8"),g.download(t,c,l),Ie({name:t,text:c,mime:l,at:new Date().toISOString()}),r.exportStatus=`Saved ${t}.`;let u=Fe();Ae(u,{kind:"export",title:`Export ready · ${t}`,text:`Saved ${t} to your downloads.`}),je(u),g.render({keepFocus:!0,focusSel:`[data-action="export"][data-kind="${e}"]`})}let p={bottleMl:500,bulbName:"Philips LED Filament Bulb Clear 60W A19 (8 W)",bulbW:8,carName:"2026 Honda Pilot Sport 2WD",carMpg:22,co2PerGal:8887,odysseyEdition:"The Odyssey, Samuel Butler translation (Project Gutenberg eBook #1727)",odysseyWordsLow:117384,odysseyWordsMid:126689,odysseyWordsHigh:129435,odysseyTpwLow:1.29,odysseyTpwMid:1.33,odysseyTpwHigh:1.39};function f(e){return Number.isFinite(e)?e>=100?Math.round(e).toLocaleString("en-US"):e>=10?Number(e.toFixed(1)).toLocaleString("en-US"):Number(e.toFixed(2)).toLocaleString("en-US"):"—"}function ne(e){return Number.isFinite(e)?e>=100?Math.round(e).toLocaleString("en-US"):e>=10?Number(e.toFixed(1)).toLocaleString("en-US"):e>=.01?Number(e.toFixed(2)).toLocaleString("en-US"):e>=.001?Number(e.toFixed(3)).toLocaleString("en-US"):e>0?"<0.001":"0":"—"}function ns(e,a){if(a>0&&a<.001)return"under 0.001";let t=c=>c>0&&c<.1?c.toFixed(3):ne(c);return`${t(e)} – ${t(a)}`}function fe(e){let a=Math.max(0,Math.min(1,e)),t=26,l=a*16.5;return`<svg class="bottle" viewBox="0 0 12 28" aria-hidden="true"><path class="b-outline" d="M4 1h4v3.2c0 .8.4 1.3 1 1.9 1 1 1.4 2 1.4 3.4V24a2 2 0 0 1-2 2H3.6a2 2 0 0 1-2-2V9.5c0-1.4.5-2.4 1.4-3.4.6-.6 1-1.1 1-1.9V1Z"/>${a<=0?"":`<rect class="b-fill" x="2.7" y="${(t-l).toFixed(2)}" width="6.6" height="${l.toFixed(2)}" rx="1"/>`}</svg>`}function z(e,a){let t=!!r.eqOpen[e];return`<button type="button" class="eq-toggle" data-action="toggle-eq" data-eq="${s(e)}" data-focus="eq-toggle-${s(e)}" aria-expanded="${t?"true":"false"}" aria-pressed="${t?"true":"false"}" aria-controls="eq-panel-${s(e)}" aria-label="${s(a)}">${O.chevronDown}</button>`}function Y(e){return r.eqOpen[e]?"":" hidden"}let M={bulb:"https://www.usa.lighting.philips.com/consumer/p/led-filament-bulb-clear-60w-a19-e26/046677573478/specifications",car:"https://www.fueleconomy.gov/feg/noframes/50113.shtml",bottle:"https://www.zephyrhillswater.com/products/spring-water/500-ml-bottled-water",odyssey:"https://www.gutenberg.org/ebooks/1727",odysseyText:"https://www.gutenberg.org/cache/epub/1727/pg1727.txt",openaiTokenizer:"https://developers.openai.com/api/docs/tokenizer",finxterTokenizer:"https://blog.finxter.com/openai-tokenizer/"};function os(){let e=ze(),a=F($(),"apiKeys"),t=B($()).name;if(!e){if(!a){let c=ge();return`<div class="stack">
        <div class="page-head"><h1>Results</h1><p class="lead">Your results will show here once a source is added.</p></div>
        <section class="panel empty-state" aria-label="${c?"Provider keys locked":"No source yet"}">
          <h2 class="panel-title">${c?"Your provider keys are locked on Free.":"Nothing to show yet."}</h2>
          <p class="hint mt8">${c?`Provider keys connect on Trial and above. Free keeps 30 days of history. Your saved keys and synced usage stay in this browser and come back when you upgrade. On ${s(t)}, enter tokens by hand.`:`On ${s(t)}, enter tokens by hand. Provider keys and exports are on Trial and above.`}</p>
          <p class="mt16 row-actions"><button type="button" class="btn btn-primary" data-action="goto-manual">Enter tokens by hand</button>${c?`<a class="btn btn-secondary" href="${J("Personal")}">Upgrade to Personal</a>`:'<a class="btn btn-secondary" href="#/billing">See Personal plans</a>'}</p>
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
    <section aria-label="Period">${se("r-")}</section>
    <section class="panel empty-state">
      <h2 class="panel-title">No usage found for this period.</h2>
      <p class="hint mt8">Try a longer period, or check the dates on your manual rows.</p>
      <p class="mt16"><button type="button" class="btn btn-secondary" data-action="set-period" data-value="all">Use all dates</button></p>
    </section>
  </div>`}function rs(){let e=null,a=null;for(let t of Object.keys(r.usage)){let c=r.usage[t];for(let l of c&&c.rows||[])l.day&&((!e||l.day<e)&&(e=l.day),(!a||l.day>a)&&(a=l.day))}for(let t of r.manual)t.from&&(!e||t.from<e)&&(e=t.from),t.to&&(!a||t.to>a)&&(a=t.to);return{oldest:e,newest:a}}function we(e){let a=B($()),t=a.historyDays||30,c=rs(),l=he($()),u=pe(),i=a.name==="Free"?`Free keeps ${t} days of history.`:`${a.name} keeps ${t} days of history.`,d=!!(e&&e.to&&l&&e.to<l)?`The selected period ends ${s(e.to)}, before the ${t} day window from ${s(l)} to ${s(u)}.`:`You have usage${c.oldest&&c.newest?` from ${s(c.oldest)} to ${s(c.newest)}`:""}, which is outside the ${t} day window ending ${s(u)}.`;return`<div class="stack">
    <div class="page-head"><h1>Results</h1><p class="lead">Your usage is older than the history on ${s(a.name)}.</p></div>
    <section aria-label="Period">${se("r-")}</section>
    <section class="panel lock-box" aria-label="Plan history limit">
      <div class="lock-head"><h2 class="section-title">${s(a.name)} keeps ${t} days of history</h2><span class="pill pill-optional">History limit</span></div>
      <p class="lock-line mt8">${s(i)} ${d}</p>
      <p class="hint mt8">Personal keeps full history. Upgrade to open all of your past usage.</p>
      <p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="set-period" data-value="30d">Show last 30 days</button><a class="btn btn-primary" href="${J("Personal")}">Upgrade to Personal</a><a class="btn btn-secondary" href="#/billing">See plans</a></p>
    </section>
  </div>`}async function ls(e){r.locProvider=null,g.setCurrentExport(null);let a=null;if(r.openResultId){let m=r.openResultId;a=Me($(),Ne()).find(U=>U.id===m)||null,a||(r.openResultId=null)}let t,c,l,u=null,i={limited:!1};if(a)l=a.result,t=a.range,c=a.rowCount||0,u=a.daysCovered!=null?a.daysCovered:a.period&&a.period.daysCovered!=null?a.period.daysCovered:null,u==null&&(u=ue(t.from,t.to)+1),g.setCurrentResult(l);else{let m=g.periodRange();t=qe($(),m.from,m.to),i={limited:t.limited};let P=B($()),U=ae(t);if(U.length===0){if(i.limited&&P.historyDays)return we(t);if(ae({from:"0000-01-01",to:"9999-12-31"}).length>0&&P.historyDays){let ce=he($());if((ce?ae({from:ce,to:pe()}):[]).length===0)return we(t)}return os()}c=Qe(t);let V=F($(),"apiKeys")?Object.values(r.usage).flatMap(q=>q&&q.rows||[]):[];u=We(t,r.manual,V);let L=r.location.area?r.areas.find(q=>q.id===r.location.area):null;try{l=await Z.estimate({rows:U,period:{from:t.from,to:t.to},context:{accountCountry:r.location.country||null,area:L?L.id:null,areaLabel:te()||(L?L.site:r.location.country?`${r.location.country} (no area set)`:null),lat:G()?r.location.lat:null,lon:G()?r.location.lon:null,locationSource:r.location.source||null}})}catch{return`<div class="stack"><div class="page-head"><h1>Results</h1></div><section class="panel"><p class="err" role="alert">${typeof navigator<"u"&&navigator.onLine===!1?"Kleen could not load the estimate data while this browser is offline. Check your connection, then try again.":"Kleen could not build the estimate from these rows. Check the data and try again."}</p><p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="retry-route">Retry</button><a class="btn btn-secondary" href="#/">Open Connect</a></p></section></div>`}if(e!==g.getRenderSeq())return null;g.setCurrentResult(l)}if(e!==g.getRenderSeq())return null;if(g.setCurrentResult(l),g.setCurrentExport({result:l,range:{from:t.from,to:t.to},rowCount:c,daysCovered:u,savedId:a?a.id:null}),!r.sources||Object.keys(r.sources).length===0)try{r.sources=await Z.getSources()}catch{}if(r.locProvider=null,G()){let m=[...l.grid].sort((L,q)=>q.energy.mid-L.energy.mid),P=r.selectedCenter?m.find(L=>L.center.id===r.selectedCenter):null;P||(P=m[0]||null);let U=P?P.provider:"auto",V=P?P.model:a&&a.models&&a.models[0]||l.byModel[0]&&l.byModel[0].model;if(V)try{r.locProvider=await Z.resolveProviderLocation({lat:r.location.lat,lon:r.location.lon,provider:U,model:V})}catch{r.locProvider=null}}if(e!==g.getRenderSeq())return null;let n=l.totals,d=v(n.energy,"energy"),h=v(n.water.total,"water"),w=v(n.co2,"co2"),o=v(n.water.direct,"water"),y=v(n.water.indirect,"water"),x=p.bulbW/1e3,S=n.energy.low/x,C=n.energy.mid/x,N=n.energy.high/x,R=p.co2PerGal/p.carMpg,oe=n.co2.low/R,K=n.co2.mid/R,re=n.co2.high/R,le=n.water.total.low/p.bottleMl*1e3,b=n.water.total.mid/p.bottleMl*1e3,E=n.water.total.high/p.bottleMl*1e3,H=n.tokens.in+n.tokens.out,ke=p.odysseyWordsLow*p.odysseyTpwLow,Se=p.odysseyWordsMid*p.odysseyTpwMid,Ce=p.odysseyWordsHigh*p.odysseyTpwHigh,is=H/Ce,xe=H/Se,cs=H/ke,ds=Math.min(5,Math.ceil(b)),Re="";for(let m=0;m<ds;m++)Re+=fe(b-m);let Ee=Math.min(2e3,Math.ceil(E)),Pe="";for(let m=0;m<Ee;m++)Pe+=fe(1);let ie=!!r.eqOpen.bottles,ps=E>5?`<button type="button" class="eq-more-toggle" data-action="toggle-eq" data-eq="bottles" data-focus="eq-toggle-bottles" aria-expanded="${ie?"true":"false"}" aria-pressed="${ie?"true":"false"}" aria-controls="eq-panel-bottles">Show every bottle (${f(Ee)} at most use)<span class="eq-chev">${O.chevronDown}</span></button>
      <div class="eq-more-panel" id="eq-panel-bottles"${ie?"":" hidden"}><div class="eq-bottles mt8">${Pe}</div>${E>2e3?'<p class="hint mt8">Showing the first 2,000 bottles.</p>':""}</div>`:"",us=`<div class="eq-panel" id="eq-panel-energy"${Y("energy")}>
      <p class="eq-detail"><strong>≈ ${f(C)} hours</strong> of running a ${s(p.bulbName)}.</p>
      <p class="eq-range">Range: ${f(S)} – ${f(N)} hours</p>
      <p class="hint">Comparison figure: ${p.bulbW} W bulb. One hour uses ${p.bulbW} Wh. Source: <a href="${M.bulb}" target="_blank" rel="noopener noreferrer">Philips product specifications, wattage 8 W</a>.</p>
    </div>`,hs=`<div class="eq-panel" id="eq-panel-water"${Y("water")}>
      <p class="eq-detail"><strong>≈ ${f(b)} bottles</strong> of water (${p.bottleMl} mL each).</p>
      <p class="eq-range">Range: ${f(le)} – ${f(E)} bottles</p>
      <div class="eq-bottles" aria-hidden="true">${Re}</div>
      ${ps}
      <p class="hint">Comparison figure: ${p.bottleMl} mL bottle.${Math.abs(b-Math.floor(b))>.05?" Part-filled bottles show the part.":""} Source: <a href="${M.bottle}" target="_blank" rel="noopener noreferrer">Zephyrhills, 500 mL bottled water</a>.</p>
    </div>`,ms=`<div class="eq-panel" id="eq-panel-co2"${Y("co2")}>
      <p class="eq-detail"><strong>≈ ${f(K)} miles</strong> in a ${s(p.carName)}.</p>
      <p class="eq-range">Range: ${f(oe)} – ${f(re)} miles</p>
      <p class="hint">Comparison figures: EPA combined ${p.carMpg} mpg and ${p.co2PerGal.toLocaleString("en-US")} g CO2 per gallon of gasoline. Source: <a href="${M.car}" target="_blank" rel="noopener noreferrer">fueleconomy.gov, 2026 Honda Pilot FWD</a>.</p>
    </div>`,$s=`<div class="eq-panel" id="eq-panel-tokens"${Y("tokens")}>
      <p class="eq-detail"><strong>≈ ${ne(xe)} copies</strong> of ${s(p.odysseyEdition)}.</p>
      <p class="eq-range">Range: ${ns(is,cs)} copies</p>
      <p class="eq-range">Words per copy: ${p.odysseyWordsLow.toLocaleString("en-US")} – ${p.odysseyWordsHigh.toLocaleString("en-US")} (mid ${p.odysseyWordsMid.toLocaleString("en-US")})</p>
      <p class="eq-range">Tokens per copy: ≈ ${Math.round(ke).toLocaleString("en-US")} – ${Math.round(Ce).toLocaleString("en-US")} (mid ≈ ${Math.round(Se).toLocaleString("en-US")})</p>
      <p class="hint">Edition and word count: Samuel Butler translation, Project Gutenberg eBook #1727. Word count counted for Kleen from the <a href="${M.odysseyText}" target="_blank" rel="noopener noreferrer">Project Gutenberg plain text</a> (also on the <a href="${M.odyssey}" target="_blank" rel="noopener noreferrer">eBook page</a>): ${p.odysseyWordsLow.toLocaleString("en-US")} words in the 24 books only; ${p.odysseyWordsMid.toLocaleString("en-US")} with the translator's footnotes; ${p.odysseyWordsHigh.toLocaleString("en-US")} for the whole edition with front matter and footnotes.</p>
      <p class="hint">Assumption: English prose with a modern OpenAI tokenizer. OpenAI's rule of thumb is 100 tokens ≈ 75 words (${p.odysseyTpwMid} tokens per word): <a href="${M.openaiTokenizer}" target="_blank" rel="noopener noreferrer">OpenAI Tokenizer docs</a>. Measured English prose on OpenAI's o200k_base tokenizer is ${p.odysseyTpwLow} tokens per word on average and up to ${p.odysseyTpwHigh} across 10 Gutenberg books: <a href="${M.finxterTokenizer}" target="_blank" rel="noopener noreferrer">Finxter, OpenAI Tokenizer Tested</a>. Other tokenizers can differ.</p>
    </div>`,vs=`<section class="panel" aria-label="Totals">
    <h2 class="sr-only">Totals</h2>
    <div class="totals">
      <div class="total">
        <div class="t-label"><span class="t-name">Tokens</span>${X(n)}</div>
        <div class="t-value-row"><span class="t-big">${W(H)}</span><span class="t-eq">≈ ${ne(xe)} copies of The Odyssey</span>${z("tokens","Token comparison details")}</div>
        <span class="t-range">in ${W(n.tokens.in)} · out ${W(n.tokens.out)}</span>
        ${$s}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">Energy</span>${A()}</div>
        <div class="t-value-row"><span class="t-big">${d.mid}</span><span class="t-eq">≈ ${f(C)} h of a Philips 8 W LED bulb</span>${z("energy","Energy comparison details")}</div>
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
        <div class="t-value-row"><span class="t-big">${w.mid}</span><span class="t-eq">≈ ${f(K)} mi in a 2026 Honda Pilot</span>${z("co2","CO2 comparison details")}</div>
        <span class="t-range">${w.range}</span>
        ${ms}
      </div>
    </div>
  </section>`,gs=u??ue(t.from,t.to)+1,T=[];n.trainingShare&&T.push(k("Training share (optional, not added)",de(n.trainingShare,"energy"),$e("optional","Optional","hollow"))),n.embodied&&T.push(k("Embodied CO2 (optional, not added)",de(n.embodied,"co2"),$e("optional","Optional","hollow"))),T.push(k("Region split","Likely, see map","")),T.push(k("CO2",`<span title="${s(w.range)}">${w.mid}</span>`)),T.push(k("Indirect water",y.mid)),T.push(k("Direct water",o.mid)),T.push(k("Energy",d.mid));let bs=`<section class="panel" aria-label="Reported and estimated">
    <div class="panel-head"><h2 class="section-title">Reported or estimated</h2></div>
    <div class="mve">
      <div>
        <h3>Reported or entered</h3>
        ${k("Tokens in",`<span>${j(n.tokens.in)}</span> ${X(n)}`)}
        ${k("Tokens out",`<span>${j(n.tokens.out)}</span> ${X(n)}`)}
        ${k("Requests",n.requests.value!=null?j(n.requests.value)+" "+ve():"—")}
        ${k("Spend",n.spend.value!=null?Oe(n.spend.value)+" "+ve():"—")}
        ${k("Days covered",j(gs))}
      </div>
      <div>
        <h3>Estimated</h3>
        ${T.join("")}
      </div>
    </div>
    ${l.notes&&l.notes.length?`<details class="mt12" ${l.notes.length<=3?"open":""}><summary class="hint" style="cursor:pointer">Engine notes (${l.notes.length})</summary><ul class="notes mt8" aria-label="Engine notes">${l.notes.map(m=>`<li>${s(m)}</li>`).join("")}</ul></details>`:""}
  </section>`,ys="",fs=`<div class="mt16">${g.mapMod.renderMapSection(l,Ge)}</div>`,ws=F($(),"exports")?`<section class="panel" aria-label="Export">
    <div class="panel-head"><h2 class="section-title">Export</h2></div>
    <p class="hint">Exports cover the period on screen, from ${s(t.from)} to ${s(t.to)}. JSON holds the full result. CSV holds one row per route with tokens, units, ranges and source ids. Neither file holds a key.</p>
    <div class="export-row mt12">
      <button type="button" class="btn btn-secondary" data-action="export" data-kind="json">${O.download}Export JSON</button>
      <button type="button" class="btn btn-secondary" data-action="export" data-kind="csv">${O.download}Export CSV</button>
    </div>
    <p class="export-status" role="status">${s(r.exportStatus)}</p>
  </section>`:`<section class="panel" aria-label="Export">
    <div class="panel-head"><h2 class="section-title">Export</h2><span class="pill pill-optional">Locked</span></div>
    <p class="hint">Exports cover the period on screen, from ${s(t.from)} to ${s(t.to)}. JSON holds the full result. CSV holds one row per route with tokens, units, ranges and source ids.</p>
    <p class="lock-line mt8">${s(Q($(),"exports").text)}</p>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${s(Q($(),"exports").ctaLabel)}</a></p>
  </section>`,Le=[...new Set((l.byModel||[]).map(m=>m.provider))],ks=Le.length?` Provider used: ${Le.map(m=>D(m)).join(", ")}${l.meta&&l.meta.providerMode==="auto"?" (auto route)":""}.`:"",Ss=`${a?`Saved result from ${a.day}. `:""}${t.from} to ${t.to}. ${c} usage ${c===1?"row":"rows"} went into the engine.${ks}`,Cs=`<div class="result-notes mt12">
    <p class="hint range-math" data-range-arithmetic>${s(Ze)}</p>
    <p class="hint" data-confidence-note>${s(Ue)}</p>
  </div>`,xs=!a&&!F($(),"apiKeys")&&ge()?`<section class="panel lock-box" aria-label="Plan provider key limit"><p class="hint">Provider keys connect on Trial and above. Your saved keys and synced usage are hidden on ${s(B($()).name)}. <a href="#/billing">See plans</a></p></section>`:"",Rs=`<section class="panel" aria-label="Save result">
    <div class="panel-head"><h2 class="section-title">Save result</h2><span class="pill pill-optional">${s(t.from)} to ${s(t.to)}</span></div>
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
    ${a?`<section class="panel saved-banner" aria-label="Saved result"><p class="hint">Viewing a saved result from ${s(a.day)}. <button type="button" class="linkbtn" data-action="close-saved">Back to current calculation</button></p></section>`:""}
    ${xs}
    <section aria-label="Period">${se("r-")}${ys}</section>
    ${i.limited?`<section class="panel lock-box" aria-label="Plan history limit"><p class="hint">Free keeps ${B($()).historyDays} days of history. Showing ${s(t.from)} to ${s(t.to)}. Longer periods are on Trial and above. <a href="${J("Personal")}">Upgrade to Personal</a> <a href="#/billing">See plans</a></p></section>`:""}
    ${Rs}
    ${vs}
    ${Cs}
    ${bs}
    ${Xe(l)}
    ${fs}
    ${ts(l)}
    ${ws}
  </div>`}return{viewResults:ls,chainPanel:es,doExport:as}}export{Is as createResults};
