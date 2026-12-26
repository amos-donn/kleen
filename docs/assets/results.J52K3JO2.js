import{c as Ue,d as Ie}from"./chunk.KNX64JTT.js";import{b as Ve,c as be,d as Ke,e as Ye,g as Je,h as Qe,i as Ze}from"./chunk.P6J4FPSP.js";import{a as Ge,b as _e}from"./chunk.XBU2AASJ.js";import{b as ye}from"./chunk.7HY6SMMF.js";import{A as ee,B as ve,C as De,D as Fe,H as je,K as ze,m as A,r as D,s as Ae}from"./chunk.ZCRFMKR3.js";import"./chunk.4Q5HE5QJ.js";import{d as I}from"./chunk.4C2DYMQE.js";import{b as X}from"./chunk.RRHUPC23.js";import{a as s,c as v,d as me,e as H,f as j,g as B,h as Be,i as ge,k as $e}from"./chunk.Q3SV557R.js";var se=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`,q={download:se('<path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/>'),external:se('<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),chevronDown:se('<path d="m6 9 6 6 6-6"/>'),chevronUp:se('<path d="m6 15 6-6 6 6"/>')};function Xe(p){let r=p&&p.region;return r&&r.mode==="selected"?r.line||`Region: ${r.name||r.code}.`:"No region selected. Kleen uses the default provider routing split."}function As(p){let r=Xe(p),$=Ue(p);return $?`${r} ${$}`:r}function ea(p){let{state:r,getAccount:$,engine:ae,mapUi:es,pill:fe,tokenPill:te,confPill:ne,estimatedPill:z,measuredPill:we,gradeOf:ss,hasAnySource:as,hasStoredKeyData:ke,periodBar:oe,placeText:re,hasCoords:G,userRegionLabel:ts,siteWaterInfo:ns,siteEnergyInfo:os,factorValueHtml:_,providerChainHtml:rs,buildRows:le,countSourceRows:ls,rangeMathText:is}=p;function k(e,a,t=""){return`<div class="kv"><span class="k">${e}${t}</span><span class="v">${a}</span></div>`}function cs(e){let a=r.breakdown,t,c;a==="provider"?(t=[...e.byProvider].sort((l,o)=>o.tokens-l.tokens),c=l=>I(l.provider)):a==="month"?(t=[...e.byMonth].sort((l,o)=>l.month<o.month?1:-1),c=l=>l.month):(t=[...e.byModel].sort((l,o)=>o.tokens-l.tokens),c=l=>l.model);let n=t.map(l=>{let o=v(l.energy,"energy"),d=v(l.water,"water"),g=v(l.co2,"co2");return`<tr>
      <td><span class="model-name">${s(c(l))}</span>${a==="model"?`<span class="sub hide-mid">${s(I(l.provider))}</span>`:""}</td>
      <td class="r num">${H(l.tokens)}</td>
      <td class="r num">${o.mid}<span class="range">${o.rangeNum} ${o.unit}</span></td>
      <td class="r num">${d.mid}<span class="range">${d.rangeNum} ${d.unit}</span></td>
      <td class="r num">${g.mid}<span class="range">${g.rangeNum} ${g.unit}</span></td>
    </tr>`}).join(""),h=t.map(l=>{let o=v(l.energy,"energy"),d=v(l.water,"water"),g=v(l.co2,"co2");return`<div class="card-sm">
      <div class="c-top"><span class="c-name">${s(c(l))}</span><span class="num muted">${H(l.tokens)} tok</span></div>
      <div class="c-pairs">
        <div class="c-pair"><span>Energy</span><span class="v">${o.mid}</span></div>
        <div class="c-pair"><span>Water</span><span class="v">${d.mid}</span></div>
        <div class="c-pair"><span>CO2</span><span class="v">${g.mid}</span></div>
        <div class="c-pair"><span>Range</span><span class="v">${o.range}</span></div>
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
        <tbody>${n}</tbody>
      </table>
      <div class="cards-sm">${h}</div>
    </div>`}
  </section>`}function ds(e,a,t){let c=r.sources||{},n=e.profile&&e.profile.pue?_(e.profile.pue):"not published",h=e.profile&&e.profile.wue?_(e.profile.wue):"not published",l=e.profile&&e.profile.gridCarbon?_(e.profile.gridCarbon,"g/kWh"):"not published",o=e.profile&&e.profile.gridWater?_(e.profile.gridWater,"L/kWh"):"not published",d=ns(e.siteWater),g=os(e.siteEnergy),S=d?`<span title="${s(d.title)}">${s(d.label)}</span> (${s(d.meta)})`:'<span class="dim">not published</span>',i=g?`${s(g.label)} (${s(g.meta)})`:'<span class="dim">not published</span>',b=rs(),R=G()&&r.locResolved&&(ts(r.locResolved)||re())||e.areaLabel||e.paths[0]&&e.paths[0].area&&e.paths[0].area.label||re()||"Unknown area",w=r.location.source==="gps"?"browser location":r.location.source==="pin"?"map pin":r.location.area?"area set":"",C=v(e.energy,"energy"),x=v(e.water,"water"),M=v(e.co2,"co2"),Y=e.paths.map(y=>`<div class="path-row">
      <span class="pm">${s(y.model)}</span>
      <span class="pa">${s(y.area.label)}</span>
      <span class="ps">${B(y.share)}</span>
      <span class="pc">${v(y.co2,"co2").mid}</span>
    </div>`).join(""),ce=e.sources.map(y=>{let N=c[y.id]||{},pe=N.url?` href="${s(N.url)}"`:"";return`<div class="src-item">${q.external}<a${pe} target="_blank" rel="noopener noreferrer">${s(N.publisher||y.publisher||"")} — ${s(N.title||y.label)} — ${s(N.date||y.date||"")}</a></div>`}).join(""),F=a.centers.length>1?`<p class="chain-note">This pin groups ${a.centers.length} centers: ${s(a.centers.map(y=>y.name).join(", "))}. Showing ${s(e.name)}.</p>`:"",de=`${H(e.tokens.mid)} tokens`;return`<section class="chain-panel" aria-live="polite" aria-label="Selected data center">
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
        <div class="chain-line"><span class="cl">Site energy</span><span class="cv">${i}</span></div>
        <div class="chain-line"><span class="cl">Yearly</span><span class="cv">CO2 not published · PUE ${n} · WUE ${h}</span></div>
        <div class="chain-line"><span class="cl">Grid</span><span class="cv">carbon ${l} · water ${o}</span></div>
        <div class="chain-line"><span class="cl">÷</span><span class="cv">requests served per year: not published</span></div>
        <div class="chain-line"><span class="cl">=</span><span class="cv">per request: not published</span></div>
      </div>
      <p class="chain-note">Site water and site energy are shown only where the operator reports them. PUE, WUE and grid factors come from the area profile row; proxies and fallbacks carry their row name. Per-request figure = yearly reported total ÷ requests served per year, which is not published.</p>
    </div>
    <div class="chain-block">
      <h4>This period</h4>
      <div class="period-grid">
        <div class="pk"><span class="k">Share of tokens ${z()}</span><span class="v"><span class="mid">${B(e.share)}</span></span></div>
        <div class="pk"><span class="k">Tokens</span><span class="v"><span class="mid">${de}</span></span></div>
        <div class="pk"><span class="k">Energy</span><span class="v"><span class="mid">${C.mid}</span><span class="rng">${C.range}</span></span></div>
        <div class="pk"><span class="k">Water</span><span class="v"><span class="mid">${x.mid}</span><span class="rng">${x.range}</span></span></div>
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
  </section>`}let Se={model:e=>`${e.model} ${e.provider}`.toLowerCase(),area:e=>(e.area.label||"").toLowerCase(),region:e=>(e.region.name||"").toLowerCase(),center:e=>(e.center.name||"").toLowerCase(),share:e=>e.share,energy:e=>e.energy.mid,water:e=>e.water.mid,co2:e=>e.co2.mid,confidence:e=>({low:0,medium:1,high:2})[ss(e)]??0};function Ce(e){let a=[];e.assumedShare&&a.push({kind:"assumed",field:"Share",from:"OpenRouter host share"});for(let d of e.tags||[])a.push(d);if(!a.length)return"";let t=d=>d.kind==="proxy"?"Proxy":d.kind==="fallback"?"Fallback":"Assumed",c=d=>`${t(d)} ${d.field}: ${d.from}`,n=d=>{let g=d.kind==="assumed"?d.from:`${d.field}: ${d.from}`;return`<span class="tagline"><span class="pill pill-optional tag-pill">${t(d)}</span><span class="from-name">${s(g)}</span></span>`},h=a.slice(0,2),l=a.slice(2),o=l.length?`<span class="tagline dim" title="${s(l.map(c).join("; "))}">+${l.length} more</span>`:"";return`<span class="row-tags">${h.map(n).join("")}${o}</span>`}function ps(e){let{key:a,dir:t}=r.sort,c=Se[a]||Se.energy,n=t==="asc"?1:-1,h=r.groupBy,l=o=>h==="center"?`${o.center.name}|${o.center.id}`:`${o.model}|${o.provider}`;return[...e].sort((o,d)=>{let g=l(o),S=l(d);if(g!==S)return g<S?-1:1;let i=c(o),b=c(d);return i<b?-n:i>b?n:0})}function us(e){let a=ps(e.grid),t=r.isWide,c=r.groupBy,n=i=>r.selectedCenter===i.center.id,h=new Set(e.grid.map(i=>i.center.id)).size,l=(i,b,R=!1)=>{let w=r.sort.key===i,C=w&&r.sort.dir==="asc"?q.chevronUp:q.chevronDown;return`<button type="button" class="sortbtn" data-action="sort" data-key="${i}" aria-pressed="${w}" aria-label="Sort by ${s(b)}">${s(b)}${C}</button>`},o=`<tr>
    <th scope="col">${l("model","Model")}</th>
    <th scope="col">${l("area","Area")}</th>
    <th scope="col">${l("region","Region")}</th>
    <th scope="col">${l("center","Data center")}</th>
    <th scope="col" class="r">${l("share","Share")}</th>
    <th scope="col" class="r">${l("energy","Energy")}</th>
    <th scope="col" class="r">${l("water","Water")}</th>
    <th scope="col" class="r">${l("co2","CO2")}</th>
    <th scope="col">${l("confidence","Confidence")}</th>
  </tr>`,d=null,g=[],S=[];for(let i of a){let b=c==="center"?`${i.center.name} · ${i.center.operator}`:`${i.model} · ${I(i.provider)}`;b!==d&&(d=b,g.push(`<tr class="group-row"><td colspan="9">${s(b)}</td></tr>`),S.push(`<div class="group-head">${s(b)}</div>`));let R=v(i.energy,"energy"),w=v(i.water,"water"),C=v(i.co2,"co2"),x=`rg-${i.model}-${i.provider}-${i.center.id}`,M=n(i);g.push(`<tr class="route-row${M?" is-selected":""}" data-action="select-center" data-center="${s(i.center.id)}">
      <td><button type="button" class="row-btn" data-action="select-center" data-center="${s(i.center.id)}" data-focus="${s(x)}" aria-pressed="${M?"true":"false"}" aria-label="${s(`${i.model}, ${i.host?i.host+" via ":""}${i.center.name}, ${B(i.share)} of tokens, confidence ${Ge}`)}"><span class="model-name">${s(i.model)}</span></button><span class="sub hide-mid">${s(I(i.provider))}${i.host?` · ${s(i.host)}`:""}</span></td>
      <td>${s(i.area.label)}</td>
      <td>${s(i.region.name)}</td>
      <td>${s(i.center.name)}<span class="sub hide-mid">${s(i.center.operator)}</span></td>
      <td class="r num">${B(i.share)}</td>
      <td class="r num">${R.mid}<span class="range">${R.rangeNum} ${R.unit}</span></td>
      <td class="r num">${w.mid}<span class="range">${w.rangeNum} ${w.unit}</span></td>
      <td class="r num">${C.mid}<span class="range">${C.rangeNum} ${C.unit}</span></td>
      <td>${ne(i.confidence)}${Ce(i)}</td>
    </tr>`),S.push(`<button type="button" class="route-card" data-action="select-center" data-center="${s(i.center.id)}" data-focus="${s(x)}" aria-pressed="${M?"true":"false"}">
      <span class="rc-top"><span class="rc-model">${s(i.model)}</span>${ne(i.confidence)}</span>
      <span class="rc-path">${s(i.area.label)} → ${s(i.region.name)} → ${s(i.center.name)}</span>
      <span class="rc-nums"><span><span class="lbl">Share </span>${B(i.share)}</span><span><span class="lbl">CO2 </span>${C.mid}</span><span><span class="lbl">Water </span>${w.mid}</span></span>
      ${Ce(i)}
    </button>`)}return`<section class="panel" aria-label="Every route">
    <div class="panel-head">
      <div>
        <h2 class="section-title">Every route</h2>
        <p class="hint mt8">${e.grid.length} rows · ${h} data centers</p>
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
        <thead>${o}</thead>
        <tbody>${g.join("")}</tbody>
      </table>
      <div class="rg-cards">${S.join("")}</div>
    </div>
  </section>`}function hs(e){if(!D($(),"exports")){r.exportStatus=Ae($())?`Exports are locked. Your last export is available on Billing until ${new Date($().exportGraceUntil).toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric"})}.`:ee($(),"exports").text,p.render({keepFocus:!0});return}if(!p.getCurrentResult())return;let a=p.getCurrentExport()||{result:p.getCurrentResult(),range:p.periodRange(),daysCovered:null,savedId:r.openResultId||null},t="",c="",n="";e==="json"?(t=be(a,"json"),c=JSON.stringify(Ke(a),null,2),n="application/json"):(t=be(a,"csv"),c=Ye(a),n="text/csv;charset=utf-8"),p.download(t,c,n),Ve({name:t,text:c,mime:n,at:new Date().toISOString()}),r.exportStatus=`Saved ${t}.`;let h=Je();Ze(h,{kind:"export",title:`Export ready · ${t}`,text:`Saved ${t} to your downloads. ${As(a.result)}`}),Qe(h),p.render({keepFocus:!0,focusSel:`[data-action="export"][data-kind="${e}"]`})}let u={bottleMl:500,bulbName:"Philips LED Filament Bulb Clear 60W A19 (8 W)",bulbW:8,carName:"2026 Honda Pilot Sport 2WD",carMpg:22,co2PerGal:8887,odysseyEdition:"The Odyssey, Samuel Butler translation (Project Gutenberg eBook #1727)",odysseyWordsLow:117384,odysseyWordsMid:126689,odysseyWordsHigh:129435,odysseyTpwLow:1.29,odysseyTpwMid:1.33,odysseyTpwHigh:1.39};function f(e){return Number.isFinite(e)?e>=100?Math.round(e).toLocaleString("en-US"):e>=10?Number(e.toFixed(1)).toLocaleString("en-US"):Number(e.toFixed(2)).toLocaleString("en-US"):"—"}function ie(e){return Number.isFinite(e)?e>=100?Math.round(e).toLocaleString("en-US"):e>=10?Number(e.toFixed(1)).toLocaleString("en-US"):e>=.01?Number(e.toFixed(2)).toLocaleString("en-US"):e>=.001?Number(e.toFixed(3)).toLocaleString("en-US"):e>0?"<0.001":"0":"—"}function ms(e,a){if(a>0&&a<.001)return"under 0.001";let t=c=>c>0&&c<.1?c.toFixed(3):ie(c);return`${t(e)} – ${t(a)}`}function Re(e){let a=Math.max(0,Math.min(1,e)),t=26,n=a*16.5;return`<svg class="bottle" viewBox="0 0 12 28" aria-hidden="true"><path class="b-outline" d="M4 1h4v3.2c0 .8.4 1.3 1 1.9 1 1 1.4 2 1.4 3.4V24a2 2 0 0 1-2 2H3.6a2 2 0 0 1-2-2V9.5c0-1.4.5-2.4 1.4-3.4.6-.6 1-1.1 1-1.9V1Z"/>${a<=0?"":`<rect class="b-fill" x="2.7" y="${(t-n).toFixed(2)}" width="6.6" height="${n.toFixed(2)}" rx="1"/>`}</svg>`}function V(e,a){let t=!!r.eqOpen[e];return`<button type="button" class="eq-toggle" data-action="toggle-eq" data-eq="${s(e)}" data-focus="eq-toggle-${s(e)}" aria-expanded="${t?"true":"false"}" aria-pressed="${t?"true":"false"}" aria-controls="eq-panel-${s(e)}" aria-label="${s(a)}">${q.chevronDown}</button>`}function K(e){return r.eqOpen[e]?"":" hidden"}let T={bulb:"https://www.usa.lighting.philips.com/consumer/p/led-filament-bulb-clear-60w-a19-e26/046677573478/specifications",car:"https://www.fueleconomy.gov/feg/noframes/50113.shtml",bottle:"https://www.zephyrhillswater.com/products/spring-water/500-ml-bottled-water",odyssey:"https://www.gutenberg.org/ebooks/1727",odysseyText:"https://www.gutenberg.org/cache/epub/1727/pg1727.txt",openaiTokenizer:"https://developers.openai.com/api/docs/tokenizer",finxterTokenizer:"https://blog.finxter.com/openai-tokenizer/"};async function gs(){let e=as(),a=D($(),"apiKeys"),t=A($()).name;if(!e){let c='<div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">Your results will show here once a source is added.</p></div>';if(!a){let h=ke(),l=h?`Your provider keys are locked on Free. Provider keys connect on Trial and above. Free keeps 30 days of history. Your saved keys and synced usage stay in this browser and come back when you upgrade. On ${t}, enter tokens by hand.`:`Nothing to show yet. On ${t}, enter tokens by hand. Provider keys and exports are on Trial and above.`,o=`<button type="button" class="btn btn-primary" data-action="goto-manual">Enter tokens by hand</button>${h?`<a class="btn btn-secondary" href="${X("Personal")}">Upgrade to Personal</a>`:'<a class="btn btn-secondary" href="#/billing">See plans</a>'}`;return`<div class="stack">
        ${c}
        ${await ye(p.engine,{note:l,actions:o})}
      </div>`}return`<div class="stack">
      ${c}
      ${await ye(p.engine,{note:"Nothing to show yet. Add a key on Connect, or add a manual row.",actions:'<a class="btn btn-primary" href="#/">Go to Connect</a>'})}
    </div>`}return`<div class="stack">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">Nothing matched the current period.</p></div>
    <section aria-label="Period">${oe("r-")}</section>
    <section class="panel empty-state">
      <h2 class="panel-title">No usage found for this period.</h2>
      <p class="hint mt8">Try a longer period, or check the dates on your manual rows.</p>
      <p class="mt16"><button type="button" class="btn btn-secondary" data-action="set-period" data-value="all">Use all dates</button></p>
    </section>
  </div>`}function $s(){let e=null,a=null;for(let t of Object.keys(r.usage)){let c=r.usage[t];for(let n of c&&c.rows||[])n.day&&((!e||n.day<e)&&(e=n.day),(!a||n.day>a)&&(a=n.day))}for(let t of r.manual)t.from&&(!e||t.from<e)&&(e=t.from),t.to&&(!a||t.to>a)&&(a=t.to);return{oldest:e,newest:a}}function Ee(e){let a=A($()),t=a.historyDays||30,c=$s(),n=ve($()),h=ge(),l=a.name==="Free"?`Free keeps ${t} days of history.`:`${a.name} keeps ${t} days of history.`,d=!!(e&&e.to&&n&&e.to<n)?`The selected period ends ${s(e.to)}, before the ${t} day window from ${s(n)} to ${s(h)}.`:`You have usage${c.oldest&&c.newest?` from ${s(c.oldest)} to ${s(c.newest)}`:""}, which is outside the ${t} day window ending ${s(h)}.`;return`<div class="stack">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">Your usage is older than the history on ${s(a.name)}.</p></div>
    <section aria-label="Period">${oe("r-")}</section>
    <section class="panel lock-box" aria-label="Plan history limit">
      <div class="lock-head"><h2 class="section-title">${s(a.name)} keeps ${t} days of history</h2><span class="pill pill-optional">History limit</span></div>
      <p class="lock-line mt8">${s(l)} ${d}</p>
      <p class="hint mt8">Personal keeps full history. Upgrade to open all of your past usage.</p>
      <p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="set-period" data-value="30d">Show last 30 days</button><a class="btn btn-primary" href="${X("Personal")}">Upgrade to Personal</a><a class="btn btn-secondary" href="#/billing">See plans</a></p>
    </section>
  </div>`}function xe(e,a,t){p.setCurrentResult(null),p.setCurrentExport(null);let c=e.nearest||e.routing&&e.routing.nearest||null,n=e.pair||e.routing&&e.routing.pair||"",h=e.line||"This model is not served in the selected region.",l=e.routing&&e.routing.line||"";return`<div class="stack">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">${s(a.from)} to ${s(a.to)}.</p></div>
    ${t?`<section class="panel saved-banner" aria-label="Saved result"><p class="hint">Viewing a saved result from ${s(t.day)}. <button type="button" class="linkbtn" data-action="close-saved">Back to current calculation</button></p></section>`:""}
    <section class="panel route-blocked" aria-label="Model not served in this region" data-model-unavailable data-model-routing="${s(l)}">
      <div class="panel-head"><h2 class="section-title">Model not served in this region</h2></div>
      <p class="route-blocked-line" role="status" data-route-line data-model-routing-line>${s(h)}</p>
      <p class="hint" data-route-pair data-model-region-pair>${s(n)}</p>
      ${c?`<div class="row-actions mt12"><button type="button" class="btn btn-primary" data-action="switch-model-region" data-code="${s(c.code)}" data-name="${s(c.name)}" data-model-id="${s(e.modelId||"")}">Switch region to ${s(c.name)}</button></div>`:""}
      <p class="hint mt12">No estimate is shown for this model and region pair.</p>
    </section>
  </div>`}async function vs(e){r.locProvider=null,p.setCurrentExport(null);let a=null;if(r.openResultId){let m=r.openResultId;a=Fe($(),je()).find(U=>U.id===m)||null,a||(r.openResultId=null)}let t,c,n,h=null,l={limited:!1};if(a)n=a.result,t=a.range,c=a.rowCount||0,h=a.daysCovered!=null?a.daysCovered:a.period&&a.period.daysCovered!=null?a.period.daysCovered:null,h==null&&(h=$e(t.from,t.to)+1),p.setCurrentResult(n);else{let m=p.periodRange();t=De($(),m.from,m.to),l={limited:t.limited};let E=A($()),U=le(t);if(U.length===0){if(l.limited&&E.historyDays)return Ee(t);if(le({from:"0000-01-01",to:"9999-12-31"}).length>0&&E.historyDays){let he=ve($());if((he?le({from:he,to:ge()}):[]).length===0)return Ee(t)}return await gs()}c=ls(t);let Z=D($(),"apiKeys")?Object.values(r.usage).flatMap(P=>P&&P.rows||[]):[];h=ze(t,r.manual,Z);let L=r.location.area?r.areas.find(P=>P.id===r.location.area):null;try{n=await ae.estimate({rows:U,period:{from:t.from,to:t.to},context:{region:r.location.country||null,accountCountry:r.location.country||null,area:L?L.id:null,areaLabel:re()||(L?L.site:r.location.country?`${r.location.country} (no area set)`:null),lat:G()?r.location.lat:null,lon:G()?r.location.lon:null,locationSource:r.location.source||null}})}catch{return`<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1></div><section class="panel"><p class="err" role="alert">${typeof navigator<"u"&&navigator.onLine===!1?"Kleen could not load the estimate data while this browser is offline. Check your connection, then try again.":"Kleen could not build the estimate from these rows. Check the data and try again."}</p><p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="retry-route">Retry</button><a class="btn btn-secondary" href="#/">Open Connect</a></p></section></div>`}if(e!==p.getRenderSeq())return null;if(n&&n.unavailable)return xe(n,t,a);p.setCurrentResult(n)}if(e!==p.getRenderSeq())return null;if(n&&n.unavailable)return xe(n,t,a);if(p.setCurrentResult(n),p.setCurrentExport({result:n,range:{from:t.from,to:t.to},rowCount:c,daysCovered:h,savedId:a?a.id:null}),!r.sources||Object.keys(r.sources).length===0)try{r.sources=await ae.getSources()}catch{}if(r.locProvider=null,G()){let m=[...n.grid].sort((L,P)=>P.energy.mid-L.energy.mid),E=r.selectedCenter?m.find(L=>L.center.id===r.selectedCenter):null;E||(E=m[0]||null);let U=E?E.provider:"auto",Z=E?E.model:a&&a.models&&a.models[0]||n.byModel[0]&&n.byModel[0].model;if(Z)try{r.locProvider=await ae.resolveProviderLocation({lat:r.location.lat,lon:r.location.lon,provider:U,model:Z})}catch{r.locProvider=null}}if(e!==p.getRenderSeq())return null;let o=n.totals,d=n.routing||null,g=d&&d.vendorAverage?d.rangeLabel||"Vendor-average range":"",S=m=>g?`<span class="t-range-label">${s(g)}:</span> ${m}`:m,i=v(o.energy,"energy"),b=v(o.water.total,"water"),R=v(o.co2,"co2"),w=v(o.water.direct,"water"),C=v(o.water.indirect,"water"),x=u.bulbW/1e3,M=o.energy.low/x,Y=o.energy.mid/x,ce=o.energy.high/x,F=u.co2PerGal/u.carMpg,de=o.co2.low/F,y=o.co2.mid/F,N=o.co2.high/F,pe=o.water.total.low/u.bottleMl*1e3,W=o.water.total.mid/u.bottleMl*1e3,J=o.water.total.high/u.bottleMl*1e3,Q=o.tokens.in+o.tokens.out,Le=u.odysseyWordsLow*u.odysseyTpwLow,Me=u.odysseyWordsMid*u.odysseyTpwMid,Oe=u.odysseyWordsHigh*u.odysseyTpwHigh,bs=Q/Oe,Pe=Q/Me,ys=Q/Le,fs=Math.min(5,Math.ceil(W)),qe="";for(let m=0;m<fs;m++)qe+=Re(W-m);let Te=Math.min(2e3,Math.ceil(J)),Ne="";for(let m=0;m<Te;m++)Ne+=Re(1);let ue=!!r.eqOpen.bottles,ws=J>5?`<button type="button" class="eq-more-toggle" data-action="toggle-eq" data-eq="bottles" data-focus="eq-toggle-bottles" aria-expanded="${ue?"true":"false"}" aria-pressed="${ue?"true":"false"}" aria-controls="eq-panel-bottles">Show every bottle (${f(Te)} at most use)<span class="eq-chev">${q.chevronDown}</span></button>
      <div class="eq-more-panel" id="eq-panel-bottles"${ue?"":" hidden"}><div class="eq-bottles mt8">${Ne}</div>${J>2e3?'<p class="hint mt8">Showing the first 2,000 bottles.</p>':""}</div>`:"",ks=`<div class="eq-panel" id="eq-panel-energy"${K("energy")}>
      <p class="eq-detail"><strong>≈ ${f(Y)} hours</strong> of running a ${s(u.bulbName)}.</p>
      <p class="eq-range">Range: ${f(M)} – ${f(ce)} hours</p>
      <p class="hint">Comparison figure: ${u.bulbW} W bulb. One hour uses ${u.bulbW} Wh. Source: <a href="${T.bulb}" target="_blank" rel="noopener noreferrer">Philips product specifications, wattage 8 W</a>.</p>
    </div>`,Ss=`<div class="eq-panel" id="eq-panel-water"${K("water")}>
      <p class="eq-detail"><strong>≈ ${f(W)} bottles</strong> of water (${u.bottleMl} mL each).</p>
      <p class="eq-range">Range: ${f(pe)} – ${f(J)} bottles</p>
      <div class="eq-bottles" aria-hidden="true">${qe}</div>
      ${ws}
      <p class="hint">Comparison figure: ${u.bottleMl} mL bottle.${Math.abs(W-Math.floor(W))>.05?" Part-filled bottles show the part.":""} Source: <a href="${T.bottle}" target="_blank" rel="noopener noreferrer">Zephyrhills, 500 mL bottled water</a>.</p>
    </div>`,Cs=`<div class="eq-panel" id="eq-panel-co2"${K("co2")}>
      <p class="eq-detail"><strong>≈ ${f(y)} miles</strong> in a ${s(u.carName)}.</p>
      <p class="eq-range">Range: ${f(de)} – ${f(N)} miles</p>
      <p class="hint">Comparison figures: EPA combined ${u.carMpg} mpg and ${u.co2PerGal.toLocaleString("en-US")} g CO2 per gallon of gasoline. Source: <a href="${T.car}" target="_blank" rel="noopener noreferrer">fueleconomy.gov, 2026 Honda Pilot FWD</a>.</p>
    </div>`,Rs=`<div class="eq-panel" id="eq-panel-tokens"${K("tokens")}>
      <p class="eq-detail"><strong>≈ ${ie(Pe)} copies</strong> of ${s(u.odysseyEdition)}.</p>
      <p class="eq-range">Range: ${ms(bs,ys)} copies</p>
      <p class="eq-range">Words per copy: ${u.odysseyWordsLow.toLocaleString("en-US")} – ${u.odysseyWordsHigh.toLocaleString("en-US")} (mid ${u.odysseyWordsMid.toLocaleString("en-US")})</p>
      <p class="eq-range">Tokens per copy: ≈ ${Math.round(Le).toLocaleString("en-US")} – ${Math.round(Oe).toLocaleString("en-US")} (mid ≈ ${Math.round(Me).toLocaleString("en-US")})</p>
      <p class="hint">Edition and word count: Samuel Butler translation, Project Gutenberg eBook #1727. Word count counted for Kleen from the <a href="${T.odysseyText}" target="_blank" rel="noopener noreferrer">Project Gutenberg plain text</a> (also on the <a href="${T.odyssey}" target="_blank" rel="noopener noreferrer">eBook page</a>): ${u.odysseyWordsLow.toLocaleString("en-US")} words in the 24 books only; ${u.odysseyWordsMid.toLocaleString("en-US")} with the translator's footnotes; ${u.odysseyWordsHigh.toLocaleString("en-US")} for the whole edition with front matter and footnotes.</p>
      <p class="hint">Assumption: English prose with a modern OpenAI tokenizer. OpenAI's rule of thumb is 100 tokens ≈ 75 words (${u.odysseyTpwMid} tokens per word): <a href="${T.openaiTokenizer}" target="_blank" rel="noopener noreferrer">OpenAI Tokenizer docs</a>. Measured English prose on OpenAI's o200k_base tokenizer is ${u.odysseyTpwLow} tokens per word on average and up to ${u.odysseyTpwHigh} across 10 Gutenberg books: <a href="${T.finxterTokenizer}" target="_blank" rel="noopener noreferrer">Finxter, OpenAI Tokenizer Tested</a>. Other tokenizers can differ.</p>
    </div>`,Es=`<section class="panel" aria-label="Totals">
    <h2 class="sr-only">Totals</h2>
    <div class="totals">
      <div class="total">
        <div class="t-label"><span class="t-name">Tokens</span>${te(o)}</div>
        <div class="t-value-row"><span class="t-big">${H(Q)}</span><span class="t-eq">≈ ${ie(Pe)} copies of The Odyssey</span>${V("tokens","Token comparison details")}</div>
        <span class="t-range">in ${H(o.tokens.in)} · out ${H(o.tokens.out)}</span>
        ${Rs}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">Energy</span>${z()}</div>
        <div class="t-value-row"><span class="t-big">${i.mid}</span><span class="t-eq">≈ ${f(Y)} h of a Philips 8 W LED bulb</span>${V("energy","Energy comparison details")}</div>
        <span class="t-range" data-range-label="${s(g)}">${S(i.range)}</span>
        ${ks}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">Water</span>${z()}</div>
        <div class="t-value-row"><span class="t-big">${b.mid}</span><span class="t-eq">≈ ${f(W)} bottles of water</span>${V("water","Water comparison details")}</div>
        <span class="t-range" data-range-label="${s(g)}">${S(b.range)}</span>
        ${Ss}
        <span class="t-detail">direct ${w.mid} · indirect ${C.mid}</span>
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">CO2</span>${z()}</div>
        <div class="t-value-row"><span class="t-big">${R.mid}</span><span class="t-eq">≈ ${f(y)} mi in a 2026 Honda Pilot</span>${V("co2","CO2 comparison details")}</div>
        <span class="t-range" data-range-label="${s(g)}">${S(R.range)}</span>
        ${Cs}
      </div>
    </div>
  </section>`,xs=h??$e(t.from,t.to)+1,O=[];o.trainingShare&&O.push(k("Training share (optional, not added)",me(o.trainingShare,"energy"),fe("optional","Optional","hollow"))),o.embodied&&O.push(k("Embodied CO2 (optional, not added)",me(o.embodied,"co2"),fe("optional","Optional","hollow"))),O.push(k("Region split","Likely, see map","")),O.push(k("CO2",`<span title="${s(R.range)}">${R.mid}</span>`)),O.push(k("Indirect water",C.mid)),O.push(k("Direct water",w.mid)),O.push(k("Energy",i.mid));let Ls=`<section class="panel" aria-label="Reported and estimated">
    <div class="panel-head"><h2 class="section-title">Reported or estimated</h2></div>
    <div class="mve">
      <div>
        <h3>Reported or entered</h3>
        ${k("Tokens in",`<span>${j(o.tokens.in)}</span> ${te(o)}`)}
        ${k("Tokens out",`<span>${j(o.tokens.out)}</span> ${te(o)}`)}
        ${k("Requests",o.requests.value!=null?j(o.requests.value)+" "+we():"—")}
        ${k("Spend",o.spend.value!=null?Be(o.spend.value)+" "+we():"—")}
        ${k("Days covered",j(xs))}
      </div>
      <div>
        <h3>Estimated</h3>
        ${O.join("")}
      </div>
    </div>
    ${n.notes&&n.notes.length?`<details class="mt12" ${n.notes.length<=3?"open":""}><summary class="hint" style="cursor:pointer">Engine notes (${n.notes.length})</summary><ul class="notes mt8" aria-label="Engine notes">${n.notes.map(m=>`<li>${s(m)}</li>`).join("")}</ul></details>`:""}
  </section>`,Ms="",Os=`<section class="panel" aria-label="Estimate region">
    <div class="panel-head"><h2 class="section-title">Estimate region</h2><a class="btn btn-secondary btn-sm" href="#/regions">Open Regions</a></div>
    <p class="hint" data-estimate-region>${s(Xe(n))}</p>
  </section>`,Ps=`<section class="panel" aria-label="Model routing" data-model-routing>
    <div class="panel-head"><h2 class="section-title">Model routing</h2></div>
    ${d?`<p class="hint" data-model-region-pair>${s(d.pair||"")}</p>
    <p class="route-line" data-route-line data-model-routing-line>${s(d.line||"")}</p>
    ${d.rangeLabel?`<p class="hint route-range" data-routing-range-label>${s(d.rangeLabel)}</p>`:""}
    ${d.items&&d.items.length>1?`<ul class="route-items mt8">${d.items.map(m=>`<li><span class="route-item-pair">${s(m.pair||"")}</span> <span class="hint">${s(m.line||"")}</span></li>`).join("")}</ul>`:""}`:'<p class="hint" data-model-region-pair>Model routing not recorded for this saved result.</p>'}
  </section>`,qs=`<section class="panel" aria-label="By region">
    <div class="panel-head"><h2 class="section-title">By region</h2><a class="btn btn-secondary btn-sm" href="#/regions">Open Regions</a></div>
    <p class="hint">See where this estimate came from: the same regions on a map, in a bar chart and in ranked rows, for CO2, water and energy. Every figure keeps its low-to-high range.</p>
  </section>`,Ts=`<div class="mt16">${p.mapMod.renderMapSection(n,es)}</div>`,Ns=D($(),"exports")?`<section class="panel" aria-label="Export">
    <div class="panel-head"><h2 class="section-title">Export</h2></div>
    <p class="hint">Exports cover the period on screen, from ${s(t.from)} to ${s(t.to)}. JSON holds the full result. CSV holds one row per route with tokens, units, ranges and source ids. Neither file holds a key.</p>
    <div class="export-row mt12">
      <button type="button" class="btn btn-secondary" data-action="export" data-kind="json">${q.download}Export JSON</button>
      <button type="button" class="btn btn-secondary" data-action="export" data-kind="csv">${q.download}Export CSV</button>
    </div>
    <p class="export-status" role="status">${s(r.exportStatus)}</p>
  </section>`:`<section class="panel" aria-label="Export">
    <div class="panel-head"><h2 class="section-title">Export</h2><span class="pill pill-optional">Locked</span></div>
    <p class="hint">Exports cover the period on screen, from ${s(t.from)} to ${s(t.to)}. JSON holds the full result. CSV holds one row per route with tokens, units, ranges and source ids.</p>
    <p class="lock-line mt8">${s(ee($(),"exports").text)}</p>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${s(ee($(),"exports").ctaLabel)}</a></p>
  </section>`,He=[...new Set((n.byModel||[]).map(m=>m.provider))],Hs=He.length?` Provider used: ${He.map(m=>I(m)).join(", ")}${n.meta&&n.meta.providerMode==="auto"?" (auto route)":""}.`:"",Ws=`${a?`Saved result from ${a.day}. `:""}${t.from} to ${t.to}. ${c} usage ${c===1?"row":"rows"} went into the engine.${Hs}`,We=Ie(d),Us=`<div class="result-notes mt12">
    <p class="hint range-math" data-range-arithmetic>${s(is)}</p>
    <p class="hint" data-confidence-note>${s(_e)}</p>
    ${We?`<p class="hint" data-routing-footnote>${s(We)}</p>`:""}
  </div>`,Is=!a&&!D($(),"apiKeys")&&ke()?`<section class="panel lock-box" aria-label="Plan provider key limit"><p class="hint">Provider keys connect on Trial and above. Your saved keys and synced usage are hidden on ${s(A($()).name)}. <a href="#/billing">See plans</a></p></section>`:"",Bs=`<section class="panel" aria-label="Save result">
    <div class="panel-head"><h2 class="section-title">Save result</h2><span class="pill pill-optional">${s(t.from)} to ${s(t.to)}</span></div>
    <p class="hint">Viewing Results does not save anything. Save result adds one row for this period to Dashboard. Saving the same period again updates that row.</p>
    <div class="row-actions mt12">
      <button type="button" class="btn btn-primary" data-action="save-result">Save result</button>
    </div>
    <p class="hint mt8" role="status" data-save-note>${s(r.saveNote||"")}</p>
  </section>`;return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p>
      <h1>Results</h1>
      <p class="lead">${s(Ws)}</p>
    </div>
    ${a?`<section class="panel saved-banner" aria-label="Saved result"><p class="hint">Viewing a saved result from ${s(a.day)}. <button type="button" class="linkbtn" data-action="close-saved">Back to current calculation</button></p></section>`:""}
    ${Is}
    <section aria-label="Period">${oe("r-")}${Ms}</section>
    ${l.limited?`<section class="panel lock-box" aria-label="Plan history limit"><p class="hint">Free keeps ${A($()).historyDays} days of history. Showing ${s(t.from)} to ${s(t.to)}. Longer periods are on Trial and above. <a href="${X("Personal")}">Upgrade to Personal</a> <a href="#/billing">See plans</a></p></section>`:""}
    ${Bs}
    ${Os}
    ${Ps}
    ${Es}
    ${Us}
    ${qs}
    ${Ls}
    ${cs(n)}
    ${Ts}
    ${us(n)}
    ${Ns}
  </div>`}return{viewResults:vs,chainPanel:ds,doExport:hs}}export{ea as createResults};
