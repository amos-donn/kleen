import{a as fe}from"./chunk.FLQ2JNXD.js";import{b as Ke,c as Ve,d as _e,e as Ye,m as Je,n as we,o as Qe,p as Ze}from"./chunk.AMSKKDDD.js";import{a as De}from"./chunk.3BHV7IKO.js";import{A as ae,B as ye,C as Fe,D as Ae,H as Ge,K as ze,m as D,r as j,s as je}from"./chunk.4Y5HRLVP.js";import"./chunk.4Q5HE5QJ.js";import{d as F}from"./chunk.4C2DYMQE.js";import{a as s,d as g,e as $e,f as ve,g as T,h as z,i as B,j as Be,k as ge,m as be}from"./chunk.7UU5SSWB.js";import{a as Ie,b as se}from"./chunk.RRHUPC23.js";var te=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`,H={download:te('<path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/>'),external:te('<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),chevronDown:te('<path d="m6 9 6 6 6-6"/>'),chevronUp:te('<path d="m6 15 6-6 6 6"/>')};function Bs(p){let l=p&&p.region;return l&&l.mode==="selected"?l.line||`Region: ${l.name||l.code}.`:"No region selected. Kleen uses the default provider routing split."}function Ds(p){return Ke(p)}function js(p){if(!p)return p;let l=L=>String(L||"").replace(/\s*·\s*Region:\s*[^·]+$/,""),$=L=>String(L||"").replace(/(using your region):\s*[^·]+/g,"$1"),U={...p,pair:l(p.pair),line:$(p.line)};return Array.isArray(p.items)&&(U.items=p.items.map(L=>({...L,pair:l(L.pair),line:$(L.line)}))),U}function ea(p){let{state:l,getAccount:$,engine:U,mapUi:L,pill:ke,tokenPill:ne,confPill:oe,estimatedPill:K,measuredPill:Se,gradeOf:Xe,hasAnySource:es,hasStoredKeyData:Re,periodBar:le,placeText:re,hasCoords:V,userRegionLabel:ss,siteWaterInfo:as,siteEnergyInfo:ts,factorValueHtml:_,providerChainHtml:ns,buildRows:ie,countSourceRows:os,rangeMathText:Fs}=p;function S(e,a,t=""){return`<div class="kv"><span class="k">${e}${t}</span><span class="v">${a}</span></div>`}function ls(e){let a=l.breakdown,t,r;a==="provider"?(t=[...e.byProvider].sort((c,o)=>o.tokens-c.tokens),r=c=>F(c.provider)):a==="month"?(t=[...e.byMonth].sort((c,o)=>c.month<o.month?1:-1),r=c=>c.month):(t=[...e.byModel].sort((c,o)=>o.tokens-c.tokens),r=c=>c.model);let n=t.map(c=>{let o=g(c.energy,"energy"),d=g(c.water,"water"),m=g(c.co2,"co2");return`<tr>
      <td><span class="model-name">${s(r(c))}</span>${a==="model"?`<span class="sub hide-mid">${s(F(c.provider))}</span>`:""}</td>
      <td class="r num">${T(c.tokens)}</td>
      <td class="r num">${o.mid}<span class="range">${o.rangeNum} ${o.unit}</span></td>
      <td class="r num">${d.mid}<span class="range">${d.rangeNum} ${d.unit}</span></td>
      <td class="r num">${m.mid}<span class="range">${m.rangeNum} ${m.unit}</span></td>
    </tr>`}).join(""),u=t.map(c=>{let o=g(c.energy,"energy"),d=g(c.water,"water"),m=g(c.co2,"co2");return`<div class="card-sm">
      <div class="c-top"><span class="c-name">${s(r(c))}</span><span class="num muted">${T(c.tokens)} tok</span></div>
      <div class="c-pairs">
        <div class="c-pair"><span>Energy</span><span class="v">${o.mid}</span></div>
        <div class="c-pair"><span>Water</span><span class="v">${d.mid}</span></div>
        <div class="c-pair"><span>CO2</span><span class="v">${m.mid}</span></div>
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
      <div class="cards-sm">${u}</div>
    </div>`}
  </section>`}function rs(e){let a=String(e||""),t=a.match(/^(FY\d+|\d{4})/),r=a.match(/source:\s*(https?:\/\/[^\s;]+)/);return{year:t?t[1]:"",url:r?r[1]:""}}function is(e){if(!e)return"not published";let a=rs(e.wueNote),t=e.pue==null?"not published":`${s(ve(e.pue))}${e.pueYear?` (${s(String(e.pueYear))})`:""}`,r=e.wue==null?"not published":`${s(ve(e.wue))}${a.year?` (${s(a.year)})`:""}`,n=e.pue!=null&&e.pueSource?` · <a class="inline-link" href="${s(e.pueSource)}" target="_blank" rel="noopener noreferrer">PUE source</a>`:"",u=e.wue!=null&&a.url?` · <a class="inline-link" href="${s(a.url)}" target="_blank" rel="noopener noreferrer">WUE source</a>`:"";return`${s(e.name)} (facility operator) · PUE ${t}${n} · WUE ${r}${u}`}function cs(e,a,t){let r=l.sources||{},n=e.profile&&e.profile.pue?_(e.profile.pue):"not published",u=e.profile&&e.profile.wue?_(e.profile.wue):"not published",c=e.profile&&e.profile.gridCarbon?_(e.profile.gridCarbon,"g/kWh"):"not published",o=e.profile&&e.profile.gridWater?_(e.profile.gridWater,"L/kWh"):"not published",d=is(e.sourcedProvider||null),m=as(e.siteWater),y=ts(e.siteEnergy),i=m?`<span title="${s(m.title)}">${s(m.label)}</span> (${s(m.meta)})`:'<span class="dim">not published</span>',b=y?`${s(y.label)} (${s(y.meta)})`:'<span class="dim">not published</span>',w=ns(),R=V()&&l.locResolved&&(ss(l.locResolved)||re())||e.areaLabel||e.paths[0]&&e.paths[0].area&&e.paths[0].area.label||re()||"Unknown area",C=l.location.source==="gps"?"browser location":l.location.source==="pin"?"map pin":l.location.area?"area set":"",q=g(e.energy,"energy"),M=g(e.water,"water"),A=g(e.co2,"co2"),de=e.paths.map(k=>`<div class="path-row">
      <span class="pm">${s(k.model)}</span>
      <span class="pa">${s(k.area.label)}</span>
      <span class="ps">${B(k.share)}</span>
      <span class="pc">${g(k.co2,"co2").mid}</span>
    </div>`).join(""),G=e.sources.map(k=>{let O=r[k.id]||{},W=O.url?` href="${s(O.url)}"`:"";return`<div class="src-item">${H.external}<a${W} target="_blank" rel="noopener noreferrer">${s(O.publisher||k.publisher||"")} — ${s(O.title||k.label)} — ${s(O.date||k.date||"")}</a></div>`}).join(""),pe=a.centers.length>1?`<p class="chain-note">This pin groups ${a.centers.length} centers: ${s(a.centers.map(k=>k.name).join(", "))}. Showing ${s(e.name)}.</p>`:"",Q=`${T(e.tokens.mid)} tokens`;return`<section class="chain-panel" aria-live="polite" aria-label="Selected data center">
    <div class="chain-head">
      <div>
        <h3>${s(e.name)}</h3>
        <span class="sub">${s(e.operator)} · ${s(e.region||e.country)} · ${s(e.country)}</span>
      </div>
      ${oe(e.confidence)}
    </div>
    ${pe}
    <div class="chain-block">
      <h4>The chain</h4>
      <div class="chain-lines">
        <div class="chain-line"><span class="cl">You</span><span class="cv">${s(R)}${C?` <span class="dim">· ${s(C)}</span>`:""}</span></div>
        <div class="chain-line"><span class="cl">Region</span><span class="cv">${s(e.region?`${e.region}, ${e.country}`:e.country)}</span></div>
        <div class="chain-line"><span class="cl">Center</span><span class="cv">${s(e.name)} · ${s(e.operator)}</span></div>
        ${w?`<div class="chain-line"><span class="cl">Provider</span><span class="cv">${w}</span></div>`:""}
        <div class="chain-line"><span class="cl">Site water</span><span class="cv">${i}</span></div>
        <div class="chain-line"><span class="cl">Site energy</span><span class="cv">${b}</span></div>
        <div class="chain-line"><span class="cl">Yearly</span><span class="cv">CO2 not published · PUE ${n} · WUE ${u}</span></div>
        <div class="chain-line"><span class="cl">Operator PUE/WUE</span><span class="cv">${d}</span></div>
        <div class="chain-line"><span class="cl">Grid</span><span class="cv">carbon ${c} · water ${o}</span></div>
        <div class="chain-line"><span class="cl">÷</span><span class="cv">requests served per year: not published</span></div>
        <div class="chain-line"><span class="cl">=</span><span class="cv">per request: not published</span></div>
      </div>
    </div>
    <div class="chain-block">
      <h4>This period</h4>
      <div class="period-grid">
        <div class="pk"><span class="k">Share of tokens ${K()}</span><span class="v"><span class="mid">${B(e.share)}</span></span></div>
        <div class="pk"><span class="k">Tokens</span><span class="v"><span class="mid">${Q}</span></span></div>
        <div class="pk"><span class="k">Energy</span><span class="v"><span class="mid">${q.mid}</span><span class="rng">${q.range}</span></span></div>
        <div class="pk"><span class="k">Water</span><span class="v"><span class="mid">${M.mid}</span><span class="rng">${M.range}</span></span></div>
        <div class="pk"><span class="k">CO2</span><span class="v"><span class="mid">${A.mid}</span><span class="rng">${A.range}</span></span></div>
      </div>
    </div>
    <div class="chain-block">
      <h4>Paths in this pin</h4>
      <div class="paths">${de}</div>
    </div>
    <div class="chain-block">
      <h4>Sources</h4>
      <div class="src-list">${G||'<span class="hint">No sources listed.</span>'}</div>
    </div>
  </section>`}let Ce={model:e=>`${e.model} ${e.provider}`.toLowerCase(),area:e=>(e.area.label||"").toLowerCase(),region:e=>(e.region.name||"").toLowerCase(),center:e=>(e.center.name||"").toLowerCase(),share:e=>e.share,energy:e=>e.energy.mid,water:e=>e.water.mid,co2:e=>e.co2.mid,confidence:e=>({low:0,medium:1,high:2})[Xe(e)]??0};function Ee(e){let a=[];e.assumedShare&&a.push({kind:"assumed",field:"Share",from:"OpenRouter host share"});for(let d of e.tags||[])a.push(d);if(!a.length)return"";let t=d=>d.kind==="proxy"?"Proxy":d.kind==="fallback"?"Fallback":"Assumed",r=d=>`${t(d)} ${d.field}: ${d.from}`,n=d=>{let m=d.kind==="assumed"?d.from:`${d.field}: ${d.from}`;return`<span class="tagline"><span class="pill pill-optional tag-pill">${t(d)}</span><span class="from-name">${s(m)}</span></span>`},u=a.slice(0,2),c=a.slice(2),o=c.length?`<span class="tagline dim" title="${s(c.map(r).join("; "))}">+${c.length} more</span>`:"";return`<span class="row-tags">${u.map(n).join("")}${o}</span>`}function ds(e){let{key:a,dir:t}=l.sort,r=Ce[a]||Ce.energy,n=t==="asc"?1:-1,u=l.groupBy,c=o=>u==="center"?`${o.center.name}|${o.center.id}`:`${o.model}|${o.provider}`;return[...e].sort((o,d)=>{let m=c(o),y=c(d);if(m!==y)return m<y?-1:1;let i=r(o),b=r(d);return i<b?-n:i>b?n:0})}function ps(e){let a=ds(e.grid),t=l.isWide,r=l.groupBy,n=i=>l.selectedCenter===i.center.id,u=new Set(e.grid.map(i=>i.center.id)).size,c=(i,b,w=!1)=>{let R=l.sort.key===i,C=R&&l.sort.dir==="asc"?H.chevronUp:H.chevronDown;return`<button type="button" class="sortbtn" data-action="sort" data-key="${i}" aria-pressed="${R}" aria-label="Sort by ${s(b)}">${s(b)}${C}</button>`},o=`<tr>
    <th scope="col">${c("model","Model")}</th>
    <th scope="col">${c("area","Area")}</th>
    <th scope="col">${c("region","Region")}</th>
    <th scope="col">${c("center","Data center")}</th>
    <th scope="col" class="r">${c("share","Share")}</th>
    <th scope="col" class="r">${c("energy","Energy")}</th>
    <th scope="col" class="r">${c("water","Water")}</th>
    <th scope="col" class="r">${c("co2","CO2")}</th>
    <th scope="col">${c("confidence","Confidence")}</th>
  </tr>`,d=null,m=[],y=[];for(let i of a){let b=r==="center"?`${i.center.name} · ${i.center.operator}`:`${i.model} · ${F(i.provider)}`;b!==d&&(d=b,m.push(`<tr class="group-row"><td colspan="9">${s(b)}</td></tr>`),y.push(`<div class="group-head">${s(b)}</div>`));let w=g(i.energy,"energy"),R=g(i.water,"water"),C=g(i.co2,"co2"),q=`rg-${i.model}-${i.provider}-${i.center.id}`,M=n(i);m.push(`<tr class="route-row${M?" is-selected":""}" data-action="select-center" data-center="${s(i.center.id)}">
      <td><button type="button" class="row-btn" data-action="select-center" data-center="${s(i.center.id)}" data-focus="${s(q)}" aria-pressed="${M?"true":"false"}" aria-label="${s(`${i.model}, ${i.host?i.host+" via ":""}${i.center.name}, ${B(i.share)} of tokens, confidence ${De}`)}"><span class="model-name">${s(i.model)}</span></button><span class="sub hide-mid">${s(F(i.provider))}${i.host?` · ${s(i.host)}`:""}</span></td>
      <td>${s(i.area.label)}</td>
      <td>${s(i.region.name)}</td>
      <td>${s(i.center.name)}<span class="sub hide-mid">${s(i.center.operator)}</span></td>
      <td class="r num">${B(i.share)}</td>
      <td class="r num">${w.mid}<span class="range">${w.rangeNum} ${w.unit}</span></td>
      <td class="r num">${R.mid}<span class="range">${R.rangeNum} ${R.unit}</span></td>
      <td class="r num">${C.mid}<span class="range">${C.rangeNum} ${C.unit}</span></td>
      <td>${oe(i.confidence)}${Ee(i)}</td>
    </tr>`),y.push(`<button type="button" class="route-card" data-action="select-center" data-center="${s(i.center.id)}" data-focus="${s(q)}" aria-pressed="${M?"true":"false"}">
      <span class="rc-top"><span class="rc-model">${s(i.model)}</span>${oe(i.confidence)}</span>
      <span class="rc-path">${s(i.area.label)} → ${s(i.region.name)} → ${s(i.center.name)}</span>
      <span class="rc-nums"><span><span class="lbl">Share </span>${B(i.share)}</span><span><span class="lbl">CO2 </span>${C.mid}</span><span><span class="lbl">Water </span>${R.mid}</span></span>
      ${Ee(i)}
    </button>`)}return`<section class="panel" aria-label="Every route">
    <div class="panel-head">
      <div>
        <h2 class="section-title">Every route</h2>
        <p class="hint mt8">${e.grid.length} rows · ${u} data centers</p>
      </div>
      <div class="route-tools">
        <div class="seg" role="group" aria-label="Group rows">
          <button type="button" data-action="set-group" data-value="model" aria-pressed="${r==="model"}">Rows by model</button>
          <button type="button" data-action="set-group" data-value="center" aria-pressed="${r==="center"}">Rows by center</button>
        </div>
      </div>
    </div>
    <div class="table-wrap rg-wrap">
      <table class="rg-table">
        <caption class="sr-only">Every route</caption>
        <thead>${o}</thead>
        <tbody>${m.join("")}</tbody>
      </table>
      <div class="rg-cards">${y.join("")}</div>
    </div>
  </section>`}function us(e){if(!j($(),"exports")){l.exportStatus=je($())?`Exports are locked. Your last export is available on Billing until ${new Date($().exportGraceUntil).toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric"})}.`:ae($(),"exports").text,p.render({keepFocus:!0});return}if(!p.getCurrentResult())return;let a=p.getCurrentExport()||{result:p.getCurrentResult(),range:p.periodRange(),daysCovered:null,savedId:l.openResultId||null},t="",r="",n="";e==="json"?(t=we(a,"json"),r=JSON.stringify(Qe(a),null,2),n="application/json"):(t=we(a,"csv"),r=Ze(a),n="text/csv;charset=utf-8"),p.download(t,r,n),Je({name:t,text:r,mime:n,at:new Date().toISOString()}),l.exportStatus=`Saved ${t}.`;let u=Ve();Ye(u,{kind:"export",title:`Export ready · ${t}`,text:`Saved ${t} to your downloads. ${Ds(a.result)}`}),_e(u),p.render({keepFocus:!0,focusSel:`[data-action="export"][data-kind="${e}"]`})}let v={bottleMl:500,bulbName:"Philips LED Filament Bulb Clear 60W A19 (8 W)",bulbW:8,carName:"2026 Honda Pilot Sport 2WD",carMpg:22,co2PerGal:8887,odysseyEdition:"The Odyssey, Samuel Butler translation (Project Gutenberg eBook #1727)",odysseyWordsLow:117384,odysseyWordsMid:126689,odysseyWordsHigh:129435,odysseyTpwLow:1.29,odysseyTpwMid:1.33,odysseyTpwHigh:1.39};function f(e){return Number.isFinite(e)?e>=100?Math.round(e).toLocaleString("en-US"):e>=10?Number(e.toFixed(1)).toLocaleString("en-US"):Number(e.toFixed(2)).toLocaleString("en-US"):"—"}function ce(e){return Number.isFinite(e)?e>=100?Math.round(e).toLocaleString("en-US"):e>=10?Number(e.toFixed(1)).toLocaleString("en-US"):e>=.01?Number(e.toFixed(2)).toLocaleString("en-US"):e>=.001?Number(e.toFixed(3)).toLocaleString("en-US"):e>0?"<0.001":"0":"—"}function ms(e,a){if(a>0&&a<.001)return"under 0.001";let t=r=>r>0&&r<.1?r.toFixed(3):ce(r);return`${t(e)} – ${t(a)}`}function Le(e){let a=Math.max(0,Math.min(1,e)),t=26,n=a*16.5;return`<svg class="bottle" viewBox="0 0 12 28" aria-hidden="true"><path class="b-outline" d="M4 1h4v3.2c0 .8.4 1.3 1 1.9 1 1 1.4 2 1.4 3.4V24a2 2 0 0 1-2 2H3.6a2 2 0 0 1-2-2V9.5c0-1.4.5-2.4 1.4-3.4.6-.6 1-1.1 1-1.9V1Z"/>${a<=0?"":`<rect class="b-fill" x="2.7" y="${(t-n).toFixed(2)}" width="6.6" height="${n.toFixed(2)}" rx="1"/>`}</svg>`}function Y(e,a){let t=!!l.eqOpen[e];return`<button type="button" class="eq-toggle" data-action="toggle-eq" data-eq="${s(e)}" data-focus="eq-toggle-${s(e)}" aria-expanded="${t?"true":"false"}" aria-pressed="${t?"true":"false"}" aria-controls="eq-panel-${s(e)}" aria-label="${s(a)}">${H.chevronDown}</button>`}function J(e){return l.eqOpen[e]?"":" hidden"}let As={bulb:"https://www.usa.lighting.philips.com/consumer/p/led-filament-bulb-clear-60w-a19-e26/046677573478/specifications",car:"https://www.fueleconomy.gov/feg/noframes/50113.shtml",bottle:"https://www.zephyrhillswater.com/products/spring-water/500-ml-bottled-water",odyssey:"https://www.gutenberg.org/ebooks/1727",odysseyText:"https://www.gutenberg.org/cache/epub/1727/pg1727.txt",openaiTokenizer:"https://developers.openai.com/api/docs/tokenizer",finxterTokenizer:"https://blog.finxter.com/openai-tokenizer/"};async function hs(){let e=es(),a=j($(),"apiKeys"),t=D($()).name,r='<div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">Usage from your AI requests.</p></div>';if(!e){if(!a){let u=Re()?`<p class="hint mt8">Provider keys are hidden on ${s(t)}. <a class="inline-link" href="${se("Personal")}">See plans</a></p>`:"";return`<div class="stack">
        ${r}
        <section class="panel empty-state" aria-label="No results">
          <h2 class="panel-title">No results yet.</h2>
          ${u}
          <p class="mt16"><button type="button" class="btn btn-primary" data-action="goto-manual">Enter tokens by hand</button></p>
        </section>
        ${await fe(p.engine,{title:"Example saved result"})}
      </div>`}return`<div class="stack">
      ${r}
      <section class="panel empty-state" aria-label="No results">
        <h2 class="panel-title">No results yet.</h2>
        <p class="mt16"><a class="btn btn-primary" href="#/">Go to Connect</a></p>
      </section>
      ${await fe(p.engine,{title:"Example saved result"})}
    </div>`}return`<div class="stack">
    ${r}
    <section aria-label="Period">${le("r-")}</section>
    <section class="panel empty-state">
      <h2 class="panel-title">No usage found for this period.</h2>
      <p class="hint mt8">Try a longer period.</p>
      <p class="mt16"><button type="button" class="btn btn-secondary" data-action="set-period" data-value="all">Use all dates</button></p>
    </section>
  </div>`}function $s(){let e=null,a=null;for(let t of Object.keys(l.usage)){let r=l.usage[t];for(let n of r&&r.rows||[])n.day&&((!e||n.day<e)&&(e=n.day),(!a||n.day>a)&&(a=n.day))}for(let t of l.manual)t.from&&(!e||t.from<e)&&(e=t.from),t.to&&(!a||t.to>a)&&(a=t.to);return{oldest:e,newest:a}}function qe(e){let a=D($()),t=a.historyDays||30,r=$s(),n=ye($()),u=ge(),c=a.name==="Free"?`Free keeps ${t} days of history.`:`${a.name} keeps ${t} days of history.`,d=!!(e&&e.to&&n&&e.to<n)?`Selected period ends ${s(e.to)}.`:`Usage is older than the ${t} day window.`;return`<div class="stack">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">Usage from your AI requests.</p></div>
    <section aria-label="Period">${le("r-")}</section>
    <section class="panel empty-state" aria-label="Plan history limit">
      <h2 class="panel-title">History on ${s(a.name)}</h2>
      <p class="hint mt8">${s(c)} ${d}</p>
      <p class="mt16"><a class="btn btn-primary" href="${se("Personal")}">Upgrade to Personal</a></p>
    </section>
  </div>`}function xe(e,a,t){p.setCurrentResult(null),p.setCurrentExport(null);let r=e.nearest||e.routing&&e.routing.nearest||null,n=e.pair||e.routing&&e.routing.pair||"",u=e.reason==="region-no-data"||e.noEstimate===!0,c=e.line||(u?"No estimate for this location.":"This model is not served in the selected region."),o=e.routing&&e.routing.line||c,d=u?"No estimate":"Model not served in this region",m=u?`Switch to nearest region with data: ${r?r.name:""}`:`Switch region to ${r?r.name:""}`;return`<div class="stack">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">${s(a.from)} to ${s(a.to)}.</p></div>
    ${t?`<section class="panel saved-banner" aria-label="Saved result"><p class="hint">Viewing a saved result from ${s(t.day)}. <button type="button" class="linkbtn" data-action="close-saved">Back to current calculation</button></p></section>`:""}
    <section class="panel route-blocked" aria-label="${s(d)}" data-model-unavailable data-model-routing="${s(o)}">
      <div class="panel-head"><h2 class="section-title">${s(d)}</h2></div>
      <p class="route-blocked-line" role="status" data-route-line data-model-routing-line>${s(c)}</p>
      <p class="hint" data-route-pair data-model-region-pair>${s(n)}</p>
      ${r?`<div class="row-actions mt12"><button type="button" class="btn btn-primary" data-action="switch-model-region" data-code="${s(r.code)}" data-name="${s(r.name)}" data-model-id="${s(e.modelId||"")}">${s(m)}</button></div>`:""}
    </section>
  </div>`}async function vs(e){l.locProvider=null,p.setCurrentExport(null);let a=null;if(l.openResultId){let h=l.openResultId;a=Ae($(),Ge()).find(I=>I.id===h)||null,a||(l.openResultId=null)}let t,r,n,u=null,c={limited:!1};if(a)n=a.result,t=a.range,r=a.rowCount||0,u=a.daysCovered!=null?a.daysCovered:a.period&&a.period.daysCovered!=null?a.period.daysCovered:null,u==null&&(u=be(t.from,t.to)+1),p.setCurrentResult(n);else{let h=p.periodRange();t=Fe($(),h.from,h.to),c={limited:t.limited};let E=D($()),I=ie(t);if(I.length===0){if(c.limited&&E.historyDays)return qe(t);if(ie({from:"0000-01-01",to:"9999-12-31"}).length>0&&E.historyDays){let he=ye($());if((he?ie({from:he,to:ge()}):[]).length===0)return qe(t)}return await hs()}r=os(t);let ee=j($(),"apiKeys")?Object.values(l.usage).flatMap(P=>P&&P.rows||[]):[];u=ze(t,l.manual,ee);let x=l.location.area?l.areas.find(P=>P.id===l.location.area):null;try{n=await U.estimate({rows:I,period:{from:t.from,to:t.to},context:{region:l.location.country||null,accountCountry:l.location.country||null,area:x?x.id:null,areaLabel:re()||(x?x.site:l.location.country?`${l.location.country} (no area set)`:null),lat:V()?l.location.lat:null,lon:V()?l.location.lon:null,locationSource:l.location.source||null}})}catch{return`<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1></div><section class="panel"><p class="err" role="alert">${typeof navigator<"u"&&navigator.onLine===!1?"Kleen could not load the estimate data while this browser is offline. Check your connection, then try again.":"Kleen could not build the estimate from these rows. Check the data and try again."}</p><p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="retry-route">Retry</button><a class="btn btn-secondary" href="#/">Open Connect</a></p></section></div>`}if(e!==p.getRenderSeq())return null;if(n&&n.unavailable)return xe(n,t,a);p.setCurrentResult(n)}if(e!==p.getRenderSeq())return null;if(n&&n.unavailable)return xe(n,t,a);if(p.setCurrentResult(n),p.setCurrentExport({result:n,range:{from:t.from,to:t.to},rowCount:r,daysCovered:u,savedId:a?a.id:null}),!l.sources||Object.keys(l.sources).length===0)try{l.sources=await U.getSources()}catch{}if(l.locProvider=null,V()){let h=[...n.grid].sort((x,P)=>P.energy.mid-x.energy.mid),E=l.selectedCenter?h.find(x=>x.center.id===l.selectedCenter):null;E||(E=h[0]||null);let I=E?E.provider:"auto",ee=E?E.model:a&&a.models&&a.models[0]||n.byModel[0]&&n.byModel[0].model;if(ee)try{l.locProvider=await U.resolveProviderLocation({lat:l.location.lat,lon:l.location.lon,provider:I,model:ee})}catch{l.locProvider=null}}if(e!==p.getRenderSeq())return null;let o=n.totals,d=js(n.routing||null),m=d&&d.vendorAverage?d.rangeLabel||"Vendor-average range":"",y=h=>m?`<span class="t-range-label">${s(m)}:</span> ${h}`:h,i=g(o.energy,"energy"),b=g(o.water.total,"water"),w=g(o.co2,"co2"),R=g(o.water.direct,"water"),C=g(o.water.indirect,"water"),q=v.bulbW/1e3,M=o.energy.low/q,A=o.energy.mid/q,de=o.energy.high/q,G=v.co2PerGal/v.carMpg,pe=o.co2.low/G,Q=o.co2.mid/G,k=o.co2.high/G,O=o.water.total.low/v.bottleMl*1e3,W=o.water.total.mid/v.bottleMl*1e3,Z=o.water.total.high/v.bottleMl*1e3,X=o.tokens.in+o.tokens.out,Me=v.odysseyWordsLow*v.odysseyTpwLow,Ne=v.odysseyWordsMid*v.odysseyTpwMid,Pe=v.odysseyWordsHigh*v.odysseyTpwHigh,gs=X/Pe,He=X/Ne,bs=X/Me,ys=Math.min(5,Math.ceil(W)),Oe="";for(let h=0;h<ys;h++)Oe+=Le(W-h);let Te=Math.min(2e3,Math.ceil(Z)),Ue="";for(let h=0;h<Te;h++)Ue+=Le(1);let ue=!!l.eqOpen.bottles,fs=Z>5?`<button type="button" class="eq-more-toggle" data-action="toggle-eq" data-eq="bottles" data-focus="eq-toggle-bottles" aria-expanded="${ue?"true":"false"}" aria-pressed="${ue?"true":"false"}" aria-controls="eq-panel-bottles">Show every bottle (${f(Te)} at most use)<span class="eq-chev">${H.chevronDown}</span></button>
      <div class="eq-more-panel" id="eq-panel-bottles"${ue?"":" hidden"}><div class="eq-bottles mt8">${Ue}</div>${Z>2e3?'<p class="hint mt8">Showing the first 2,000 bottles.</p>':""}</div>`:"",ws=`<div class="eq-panel" id="eq-panel-energy"${J("energy")}>
      <p class="eq-detail"><strong>≈ ${f(A)} hours</strong> of running a ${s(v.bulbName)}.</p>
      <p class="eq-range">Range: ${f(M)} – ${f(de)} hours</p>
    </div>`,ks=`<div class="eq-panel" id="eq-panel-water"${J("water")}>
      <p class="eq-detail"><strong>≈ ${f(W)} bottles</strong> of water (${v.bottleMl} mL each).</p>
      <p class="eq-range">Range: ${f(O)} – ${f(Z)} bottles</p>
      <div class="eq-bottles" aria-hidden="true">${Oe}</div>
      ${fs}
    </div>`,Ss=`<div class="eq-panel" id="eq-panel-co2"${J("co2")}>
      <p class="eq-detail"><strong>≈ ${f(Q)} miles</strong> in a ${s(v.carName)}.</p>
      <p class="eq-range">Range: ${f(pe)} – ${f(k)} miles</p>
    </div>`,Rs=`<div class="eq-panel" id="eq-panel-tokens"${J("tokens")}>
      <p class="eq-detail"><strong>≈ ${ce(He)} copies</strong> of ${s(v.odysseyEdition)}.</p>
      <p class="eq-range">Range: ${ms(gs,bs)} copies</p>
      <p class="eq-range">Words per copy: ${v.odysseyWordsLow.toLocaleString("en-US")} – ${v.odysseyWordsHigh.toLocaleString("en-US")} (mid ${v.odysseyWordsMid.toLocaleString("en-US")})</p>
      <p class="eq-range">Tokens per copy: ≈ ${Math.round(Me).toLocaleString("en-US")} – ${Math.round(Pe).toLocaleString("en-US")} (mid ≈ ${Math.round(Ne).toLocaleString("en-US")})</p>
    </div>`,Cs=`<section class="panel" aria-label="Totals">
    <h2 class="sr-only">Totals</h2>
    <div class="totals">
      <div class="total">
        <div class="t-label"><span class="t-name">Tokens</span>${ne(o)}</div>
        <div class="t-value-row"><span class="t-big"><span class="t-num">${T(X)}</span></span>${Y("tokens","Token comparison details")}</div>
        <span class="t-eq">≈ ${ce(He)} copies of The Odyssey</span>
        <span class="t-range">in ${T(o.tokens.in)} · out ${T(o.tokens.out)}</span>
        ${Rs}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">Energy</span>${K()}</div>
        <div class="t-value-row"><span class="t-big"><span class="t-num">${i.midNum}</span> <span class="t-unit">${s(i.unit)}</span></span>${Y("energy","Energy comparison details")}</div>
        <span class="t-eq">≈ ${f(A)} h of a Philips 8 W LED bulb</span>
        <span class="t-range" data-range-label="${s(m)}">${y(i.range)}</span>
        ${ws}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">Water</span>${K()}</div>
        <div class="t-value-row"><span class="t-big"><span class="t-num">${b.midNum}</span> <span class="t-unit">${s(b.unit)}</span></span>${Y("water","Water comparison details")}</div>
        <span class="t-eq">≈ ${f(W)} bottles of water</span>
        <span class="t-detail">direct ${R.mid} · indirect ${C.mid}</span>
        <span class="t-range t-range-water" data-range-label="${s(m)}">Range ${y(b.range)}</span>
        ${ks}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">CO2</span>${K()}</div>
        <div class="t-value-row"><span class="t-big"><span class="t-num">${w.midNum}</span> <span class="t-unit">${s(w.unit)}</span></span>${Y("co2","CO2 comparison details")}</div>
        <span class="t-eq">≈ ${f(Q)} mi in a 2026 Honda Pilot</span>
        <span class="t-range" data-range-label="${s(m)}">${y(w.range)}</span>
        ${Ss}
      </div>
    </div>
  </section>`,Es=u??be(t.from,t.to)+1,me=a?`#/regions?result=${encodeURIComponent(a.id)}`:"#/regions",N=[];o.trainingShare&&N.push(S("Training share (optional, not added)",$e(o.trainingShare,"energy"),ke("optional","Optional","hollow"))),o.embodied&&N.push(S("Embodied CO2 (optional, not added)",$e(o.embodied,"co2"),ke("optional","Optional","hollow"))),N.push(S("Region split",`Likely, <a class="inline-link" href="${me}">view by region</a>`,"")),N.push(S("CO2",`<span title="${s(w.range)}">${w.mid}</span>`)),N.push(S("Indirect water",C.mid)),N.push(S("Direct water",R.mid)),N.push(S("Energy",i.mid));let Ls=`<section class="panel" aria-label="Reported and estimated">
    <div class="panel-head"><h2 class="section-title">Reported or estimated</h2></div>
    <div class="mve">
      <div>
        <h3>Reported or entered</h3>
        ${S("Tokens in",`<span>${z(o.tokens.in)}</span> ${ne(o)}`)}
        ${S("Tokens out",`<span>${z(o.tokens.out)}</span> ${ne(o)}`)}
        ${S("Requests",o.requests.value!=null?z(o.requests.value)+" "+Se():"—")}
        ${S("Spend",o.spend.value!=null?Be(o.spend.value)+" "+Se():"—")}
        ${S("Days covered",z(Es))}
      </div>
      <div>
        <h3>Estimated</h3>
        ${N.join("")}
      </div>
    </div>
    ${n.notes&&n.notes.length?`<details class="mt12" ${n.notes.length<=3?"open":""}><summary class="hint" style="cursor:pointer">Engine notes (${n.notes.length})</summary><ul class="notes mt8" aria-label="Engine notes">${n.notes.map(h=>`<li>${s(h)}</li>`).join("")}</ul></details>`:""}
  </section>`,qs="",xs=`<section class="panel" aria-label="Estimate region">
    <div class="panel-head"><h2 class="section-title">Estimate region</h2><a class="btn btn-secondary btn-sm" href="${me}">Open Regions</a></div>
    <p class="hint" data-estimate-region>${s(Bs(n))}</p>
  </section>`,Ms=`<section class="panel" aria-label="Model routing" data-model-routing>
    <div class="panel-head"><h2 class="section-title">Model routing</h2></div>
    ${d?`<p class="hint" data-model-region-pair>${s(d.pair||"")}</p>
    <p class="route-line" data-route-line data-model-routing-line>${s(d.line||"")}</p>
    ${d.rangeLabel?`<p class="hint route-range" data-routing-range-label>${s(d.rangeLabel)}</p>`:""}
    ${d.items&&d.items.length>1?`<ul class="route-items mt8">${d.items.map(h=>`<li><span class="route-item-pair">${s(h.pair||"")}</span> <span class="hint">${s(h.line||"")}</span></li>`).join("")}</ul>`:""}`:'<p class="hint" data-model-region-pair>Model routing not recorded for this saved result.</p>'}
  </section>`,Ns=`<section class="panel" aria-label="By region">
    <div class="panel-head"><h2 class="section-title">By region</h2><a class="btn btn-secondary btn-sm" href="${me}">Open Regions</a></div>
  </section>`,Ps=`<div class="mt16">${p.mapMod.renderMapSection(n,L)}</div>`,Hs=j($(),"exports")?`<section class="panel" aria-label="Export">
    <div class="panel-head"><h2 class="section-title">Export</h2></div>
    <p class="hint">${s(t.from)} to ${s(t.to)}. No keys.</p>
    <div class="export-row mt12">
      <button type="button" class="btn btn-secondary" data-action="export" data-kind="json">${H.download}Export JSON</button>
      <button type="button" class="btn btn-secondary" data-action="export" data-kind="csv">${H.download}Export CSV</button>
    </div>
    <p class="export-status" role="status">${s(l.exportStatus)}</p>
  </section>`:`<section class="panel" aria-label="Export">
    <div class="panel-head"><h2 class="section-title">Export</h2><span class="pill pill-optional">Locked</span></div>
    <p class="hint">${s(t.from)} to ${s(t.to)}.</p>
    <p class="lock-line mt8">${s(ae($(),"exports").text)}</p>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${s(ae($(),"exports").ctaLabel)}</a></p>
  </section>`,We=[...new Set((n.byModel||[]).map(h=>h.provider))],Os=We.length?` Provider: ${We.map(h=>F(h)).join(", ")}${n.meta&&n.meta.providerMode==="auto"?" (auto)":""}.`:"",Ts=`${a?`Saved result from ${a.day}. `:""}${t.from} to ${t.to} · ${r} usage ${r===1?"row":"rows"}.${Os}`,Us=`<div class="result-notes mt12">
    <p class="hint"><a class="inline-link" href="${Ie("/kleen/mockup/method/")}">Method</a></p>
  </div>`,Ws=!a&&!j($(),"apiKeys")&&Re()?`<section class="panel lock-box" aria-label="Plan provider key limit"><p class="hint">Provider keys on Trial and above. Saved keys are hidden on ${s(D($()).name)}. <a href="#/billing">See plans</a></p></section>`:"",Is=`<section class="panel" aria-label="Save result">
    <div class="panel-head"><h2 class="section-title">Save result</h2><span class="pill pill-optional">${s(t.from)} to ${s(t.to)}</span></div>
    <div class="row-actions mt12">
      <button type="button" class="btn btn-primary" data-action="save-result">Save result</button>
    </div>
    <p class="hint mt8" role="status" data-save-note>${s(l.saveNote||"")}</p>
  </section>`;return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p>
      <h1>Results</h1>
      <p class="lead">${s(Ts)}</p>
    </div>
    ${a?`<section class="panel saved-banner" aria-label="Saved result"><p class="hint">Viewing a saved result from ${s(a.day)}. <button type="button" class="linkbtn" data-action="close-saved">Back to current calculation</button></p></section>`:""}
    ${Ws}
    <section aria-label="Period">${le("r-")}${qs}</section>
    ${c.limited?`<section class="panel lock-box" aria-label="Plan history limit"><p class="hint">Free keeps ${D($()).historyDays} days. Showing ${s(t.from)} to ${s(t.to)}. <a href="${se("Personal")}">Upgrade to Personal</a> <a href="#/billing">See plans</a></p></section>`:""}
    ${Is}
    ${xs}
    ${Ms}
    ${Cs}
    ${Us}
    ${Ns}
    ${Ls}
    ${ls(n)}
    ${Ps}
    ${ps(n)}
    ${Hs}
  </div>`}return{viewResults:vs,chainPanel:cs,doExport:us}}export{ea as createResults};
