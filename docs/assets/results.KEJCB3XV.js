import{a as Ee}from"./chunk.QKYN562I.js";import{C as as,D as Ce,M as ts,N as Le,O as ns,P as os,d as Ge,o as Se,q as Ze,r as Xe,s as es,t as ss}from"./chunk.PKFL6IYX.js";import{a as Ke}from"./chunk.3BHV7IKO.js";import{a as Je,d as Qe}from"./chunk.DJWOAQ5M.js";import{H as Y,I as Re,J as _e,K as Ye,t as K,y as V,z as Ve}from"./chunk.EIGT37PR.js";import{e as j}from"./chunk.C2MQRZBB.js";import{a as s,d as g,e as fe,f as we,g as D,h as _,i as G,j as ze,k as le,m as ke}from"./chunk.GGWITC7H.js";import{a as ye,b as oe}from"./chunk.RRHUPC23.js";var Ks=["patterns-2026","openai-inference"];function Vs(p){let n=s(p);for(let $ of Ks){let W=s(ye("/kleen/mockup/carbon/sources/#src-"+$));n=n.split($).join(`<a class="inline-link" href="${W}">${$}</a>`)}return n}var re=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`,U={download:re('<path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/>'),external:re('<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),chevronDown:re('<path d="m6 9 6 6 6-6"/>'),chevronUp:re('<path d="m6 15 6-6 6 6"/>')};function _s(p){let n=p&&p.region;if(n&&n.mode==="selected"){let $=n.name||n.code||"Region",W=n.line||"",J=/\((.+)\)\s*\.\s*$/.exec(W),F=J?J[1].trim():"";return!F&&n.site&&(F=`${n.site}, ${n.code||""} profile`.replace(",  profile"," profile").trim()),{name:$,profile:F}}return{name:"No region selected",profile:"Kleen uses the default provider routing split."}}function Ys(p){return Ze(p)}function da(p){let{state:n,getAccount:$,engine:W,mapUi:J,pill:F,tokenPill:ie,confPill:ce,estimatedPill:Q,measuredPill:qe,gradeOf:ls,hasAnySource:rs,hasStoredKeyData:xe,periodBar:de,placeText:pe,hasCoords:Z,userRegionLabel:is,siteWaterInfo:cs,siteEnergyInfo:ds,factorValueHtml:X,providerChainHtml:ps,buildRows:ue,countSourceRows:us,rangeMathText:Js}=p;function S(e,a,t=""){return`<div class="kv"><span class="k">${e}${t}</span><span class="v">${a}</span></div>`}function ms(e){let a=n.breakdown,t,i;a==="provider"?(t=[...e.byProvider].sort((c,l)=>l.tokens-c.tokens),i=c=>j(c.provider)):a==="month"?(t=[...e.byMonth].sort((c,l)=>c.month<l.month?1:-1),i=c=>c.month):(t=[...e.byModel].sort((c,l)=>l.tokens-c.tokens),i=c=>c.model);let o=t.map(c=>{let l=g(c.energy,"energy"),d=g(c.water,"water"),m=g(c.co2,"co2");return`<tr>
      <td><span class="model-name">${s(i(c))}</span>${a==="model"?`<span class="sub hide-mid">${s(j(c.provider))}</span>`:""}</td>
      <td class="r num">${D(c.tokens)}</td>
      <td class="r num">${l.mid}<span class="range">${l.rangeNum} ${l.unit}</span></td>
      <td class="r num">${d.mid}<span class="range">${d.rangeNum} ${d.unit}</span></td>
      <td class="r num">${m.mid}<span class="range">${m.rangeNum} ${m.unit}</span></td>
    </tr>`}).join(""),u=t.map(c=>{let l=g(c.energy,"energy"),d=g(c.water,"water"),m=g(c.co2,"co2");return`<div class="card-sm">
      <div class="c-top"><span class="c-name">${s(i(c))}</span><span class="num muted">${D(c.tokens)} tok</span></div>
      <div class="c-pairs">
        <div class="c-pair"><span>Energy</span><span class="v">${l.mid}</span></div>
        <div class="c-pair"><span>Water</span><span class="v">${d.mid}</span></div>
        <div class="c-pair"><span>CO2</span><span class="v">${m.mid}</span></div>
        <div class="c-pair"><span>Range</span><span class="v">${l.range}</span></div>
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
      <div class="cards-sm">${u}</div>
    </div>`}
  </section>`}function hs(e){let a=String(e||""),t=a.match(/^(FY\d+|\d{4})/),i=a.match(/source:\s*(https?:\/\/[^\s;]+)/);return{year:t?t[1]:"",url:i?i[1]:""}}function $s(e){if(!e)return"not published";let a=hs(e.wueNote),t=e.pue==null?"not published":`${s(we(e.pue))}${e.pueYear?` (${s(String(e.pueYear))})`:""}`,i=e.wue==null?"not published":`${s(we(e.wue))}${a.year?` (${s(a.year)})`:""}`,o=e.pue!=null&&e.pueSource?` · <a class="inline-link" href="${s(e.pueSource)}" target="_blank" rel="noopener noreferrer">PUE source</a>`:"",u=e.wue!=null&&a.url?` · <a class="inline-link" href="${s(a.url)}" target="_blank" rel="noopener noreferrer">WUE source</a>`:"";return`${s(e.name)} (facility operator) · PUE ${t}${o} · WUE ${i}${u}`}function vs(e,a,t){let i=n.sources||{},o=e.profile&&e.profile.pue?X(e.profile.pue):"not published",u=e.profile&&e.profile.wue?X(e.profile.wue):"not published",c=e.profile&&e.profile.gridCarbon?X(e.profile.gridCarbon,"g/kWh"):"not published",l=e.profile&&e.profile.gridWater?X(e.profile.gridWater,"L/kWh"):"not published",d=$s(e.sourcedProvider||null),m=cs(e.siteWater),f=ds(e.siteEnergy),r=m?`<span title="${s(m.title)}">${s(m.label)}</span> (${s(m.meta)})`:'<span class="dim">not published</span>',b=f?`${s(f.label)} (${s(f.meta)})`:'<span class="dim">not published</span>',k=ps(),R=Z()&&n.locResolved&&(is(n.locResolved)||pe())||e.areaLabel||e.paths[0]&&e.paths[0].area&&e.paths[0].area.label||pe()||"Unknown area",C=n.location.source==="gps"?"browser location":n.location.source==="pin"?"map pin":n.location.area?"area set":"",x=g(e.energy,"energy"),N=g(e.water,"water"),P=g(e.co2,"co2"),I=e.paths.map(y=>`<div class="path-row">
      <span class="pm">${s(y.model)}</span>
      <span class="pa">${s(y.area.label)}</span>
      <span class="ps">${G(y.share)}</span>
      <span class="pc">${g(y.co2,"co2").mid}</span>
    </div>`).join(""),O=e.sources.map(y=>{let B=i[y.id]||{},A=B.url?` href="${s(B.url)}"`:"";return`<div class="src-item">${U.external}<a${A} target="_blank" rel="noopener noreferrer">${s(B.publisher||y.publisher||"")} — ${s(B.title||y.label)} — ${s(B.date||y.date||"")}</a></div>`}).join(""),E=a.centers.length>1?`<p class="chain-note">This pin groups ${a.centers.length} centers: ${s(a.centers.map(y=>y.name).join(", "))}. Showing ${s(e.name)}.</p>`:"",H=`${D(e.tokens.mid)} tokens`;return`<section class="chain-panel" aria-live="polite" aria-label="Selected data center">
    <div class="chain-head">
      <div>
        <h3>${s(e.name)}</h3>
        <span class="sub">${s(e.operator)} · ${s(e.region||e.country)} · ${s(e.country)}</span>
      </div>
      ${ce(e.confidence)}
    </div>
    ${E}
    <div class="chain-block">
      <h4>The chain</h4>
      <div class="chain-lines">
        <div class="chain-line"><span class="cl">You</span><span class="cv">${s(R)}${C?` <span class="dim">· ${s(C)}</span>`:""}</span></div>
        <div class="chain-line"><span class="cl">Region</span><span class="cv">${s(e.region?`${e.region}, ${e.country}`:e.country)}</span></div>
        <div class="chain-line"><span class="cl">Center</span><span class="cv">${s(e.name)} · ${s(e.operator)}</span></div>
        ${k?`<div class="chain-line"><span class="cl">Provider</span><span class="cv">${k}</span></div>`:""}
        <div class="chain-line"><span class="cl">Site water</span><span class="cv">${r}</span></div>
        <div class="chain-line"><span class="cl">Site energy</span><span class="cv">${b}</span></div>
        <div class="chain-line"><span class="cl">Yearly</span><span class="cv">CO2 not published · PUE ${o} · WUE ${u}</span></div>
        <div class="chain-line"><span class="cl">Operator PUE/WUE</span><span class="cv">${d}</span></div>
        <div class="chain-line"><span class="cl">Grid</span><span class="cv">carbon ${c} · water ${l}</span></div>
        <div class="chain-line"><span class="cl">÷</span><span class="cv">requests served per year: not published</span></div>
        <div class="chain-line"><span class="cl">=</span><span class="cv">per request: not published</span></div>
      </div>
    </div>
    <div class="chain-block">
      <h4>This period</h4>
      <div class="period-grid">
        <div class="pk"><span class="k">Share of tokens ${Q()}</span><span class="v"><span class="mid">${G(e.share)}</span></span></div>
        <div class="pk"><span class="k">Tokens</span><span class="v"><span class="mid">${H}</span></span></div>
        <div class="pk"><span class="k">Energy</span><span class="v"><span class="mid">${x.mid}</span><span class="rng">${x.range}</span></span></div>
        <div class="pk"><span class="k">Water</span><span class="v"><span class="mid">${N.mid}</span><span class="rng">${N.range}</span></span></div>
        <div class="pk"><span class="k">CO2</span><span class="v"><span class="mid">${P.mid}</span><span class="rng">${P.range}</span></span></div>
      </div>
    </div>
    <div class="chain-block">
      <h4>Paths in this pin</h4>
      <div class="paths">${I}</div>
    </div>
    <div class="chain-block">
      <h4>Sources</h4>
      <div class="src-list">${O||'<span class="hint">No sources listed.</span>'}</div>
    </div>
  </section>`}let Me={model:e=>`${e.model} ${e.provider}`.toLowerCase(),area:e=>(e.area.label||"").toLowerCase(),region:e=>(e.region.name||"").toLowerCase(),center:e=>(e.center.name||"").toLowerCase(),share:e=>e.share,energy:e=>e.energy.mid,water:e=>e.water.mid,co2:e=>e.co2.mid,confidence:e=>({low:0,medium:1,high:2})[ls(e)]??0};function Ne(e){let a=[];e.assumedShare&&a.push({kind:"assumed",field:"Share",from:"OpenRouter host share"});for(let d of e.tags||[])a.push(d);if(!a.length)return"";let t=d=>d.kind==="proxy"?"Proxy":d.kind==="fallback"?"Fallback":"Assumed",i=d=>`${t(d)} ${d.field}: ${d.from}`,o=d=>{let m=d.kind==="assumed"?d.from:`${d.field}: ${d.from}`;return`<span class="tagline"><span class="pill pill-optional tag-pill">${t(d)}</span><span class="from-name">${s(m)}</span></span>`},u=a.slice(0,2),c=a.slice(2),l=c.length?`<span class="tagline dim" title="${s(c.map(i).join("; "))}">+${c.length} more</span>`:"";return`<span class="row-tags">${u.map(o).join("")}${l}</span>`}function gs(e){let{key:a,dir:t}=n.sort,i=Me[a]||Me.energy,o=t==="asc"?1:-1,u=n.groupBy,c=l=>u==="center"?`${l.center.name}|${l.center.id}`:`${l.model}|${l.provider}`;return[...e].sort((l,d)=>{let m=c(l),f=c(d);if(m!==f)return m<f?-1:1;let r=i(l),b=i(d);return r<b?-o:r>b?o:0})}function bs(e){let a=gs(e.grid),t=n.isWide,i=n.groupBy,o=r=>n.selectedCenter===r.center.id,u=new Set(e.grid.map(r=>r.center.id)).size,c=(r,b,k=!1)=>{let R=n.sort.key===r,C=R&&n.sort.dir==="asc"?U.chevronUp:U.chevronDown;return`<button type="button" class="sortbtn" data-action="sort" data-key="${r}" aria-pressed="${R}" aria-label="Sort by ${s(b)}">${s(b)}${C}</button>`},l=`<tr>
    <th scope="col">${c("model","Model")}</th>
    <th scope="col">${c("area","Area")}</th>
    <th scope="col">${c("region","Region")}</th>
    <th scope="col">${c("center","Data center")}</th>
    <th scope="col" class="r">${c("share","Share")}</th>
    <th scope="col" class="r">${c("energy","Energy")}</th>
    <th scope="col" class="r">${c("water","Water")}</th>
    <th scope="col" class="r">${c("co2","CO2")}</th>
    <th scope="col">${c("confidence","Confidence")}</th>
  </tr>`,d=null,m=[],f=[];for(let r of a){let b=i==="center"?`${r.center.name} · ${r.center.operator}`:`${r.model} · ${j(r.provider)}`;b!==d&&(d=b,m.push(`<tr class="group-row"><td colspan="9">${s(b)}</td></tr>`),f.push(`<div class="group-head">${s(b)}</div>`));let k=g(r.energy,"energy"),R=g(r.water,"water"),C=g(r.co2,"co2"),x=`rg-${r.model}-${r.provider}-${r.center.id}`,N=o(r);m.push(`<tr class="route-row${N?" is-selected":""}" data-action="select-center" data-center="${s(r.center.id)}">
      <td><button type="button" class="row-btn" data-action="select-center" data-center="${s(r.center.id)}" data-focus="${s(x)}" aria-pressed="${N?"true":"false"}" aria-label="${s(`${r.model}, ${r.host?r.host+" via ":""}${r.center.name}, ${G(r.share)} of tokens, confidence ${Ke}`)}"><span class="model-name">${s(r.model)}</span></button><span class="sub hide-mid">${s(j(r.provider))}${r.host?` · ${s(r.host)}`:""}</span></td>
      <td>${s(r.area.label)}</td>
      <td>${s(r.region.name)}</td>
      <td>${s(r.center.name)}<span class="sub hide-mid">${s(r.center.operator)}</span></td>
      <td class="r num">${G(r.share)}</td>
      <td class="r num">${k.mid}<span class="range">${k.rangeNum} ${k.unit}</span></td>
      <td class="r num">${R.mid}<span class="range">${R.rangeNum} ${R.unit}</span></td>
      <td class="r num">${C.mid}<span class="range">${C.rangeNum} ${C.unit}</span></td>
      <td>${ce(r.confidence)}${Ne(r)}</td>
    </tr>`);let P=E=>String(E||"").trim().toLowerCase().replace(/\s+/g," "),I=[];for(let E of[r.area.label,r.region.name,r.center.name])!E||I.some(H=>P(H)===P(E))||I.push(E);let O=[j(r.provider),r.host||""].filter(Boolean).filter((E,H,y)=>y.indexOf(E)===H).join(" · ");f.push(`<button type="button" class="route-card" data-action="select-center" data-center="${s(r.center.id)}" data-focus="${s(x)}" aria-pressed="${N?"true":"false"}">
      <span class="rc-top"><span class="rc-model">${s(r.model)}</span>${ce(r.confidence)}</span>
      <span class="rc-path">${s(I.join(" → "))}</span>
      ${O?`<span class="rc-meta">${s(O)}</span>`:""}
      <span class="rc-nums"><span><span class="lbl">Share </span>${G(r.share)}</span><span><span class="lbl">CO2 </span>${C.mid}</span><span><span class="lbl">Water </span>${R.mid}</span></span>
      ${Ne(r)}
    </button>`)}return`<section class="panel" aria-label="Every route">
    <div class="panel-head">
      <div>
        <h2 class="section-title">Every route</h2>
        <p class="hint mt8">${e.grid.length} rows · ${u} data centers</p>
      </div>
      <div class="route-tools">
        <div class="seg" role="group" aria-label="Group rows">
          <button type="button" data-action="set-group" data-value="model" aria-pressed="${i==="model"}">Rows by model</button>
          <button type="button" data-action="set-group" data-value="center" aria-pressed="${i==="center"}">Rows by center</button>
        </div>
      </div>
    </div>
    <div class="table-wrap rg-wrap">
      <table class="rg-table">
        <caption class="sr-only">Every route</caption>
        <thead>${l}</thead>
        <tbody>${m.join("")}</tbody>
      </table>
      <div class="rg-cards">${f.join("")}</div>
    </div>
  </section>`}function ys(e){if(!V($(),"exports")){n.exportStatus=Ve($())?`Exports are locked. Your last export is available on Billing until ${new Date($().exportGraceUntil).toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric"})}.`:Y($(),"exports").text,p.render({keepFocus:!0});return}if(!p.getCurrentResult())return;let a=p.getCurrentExport()||{result:p.getCurrentResult(),range:p.periodRange(),daysCovered:null,savedId:n.openResultId||null},t="",i="",o="";e==="json"?(t=Le(a,"json"),i=JSON.stringify(ns(a),null,2),o="application/json"):(t=Le(a,"csv"),i=os(a),o="text/csv;charset=utf-8"),p.download(t,i,o),ts({name:t,text:i,mime:o,at:new Date().toISOString()}),n.exportStatus=`Saved ${t}.`;let u=Xe();ss(u,{kind:"export",title:`Export ready · ${t}`,text:`Saved ${t} to your downloads. ${Ys(a.result)}`}),es(u),p.render({keepFocus:!0,focusSel:`[data-action="export"][data-kind="${e}"]`})}let v={bottleMl:500,bulbName:"Philips LED Filament Bulb Clear 60W A19 (8 W)",bulbW:8,carName:"2026 Honda Pilot Sport 2WD",carMpg:22,co2PerGal:8887,odysseyEdition:"The Odyssey, Samuel Butler translation (Project Gutenberg eBook #1727)",odysseyWordsLow:117384,odysseyWordsMid:126689,odysseyWordsHigh:129435,odysseyTpwLow:1.29,odysseyTpwMid:1.33,odysseyTpwHigh:1.39};function w(e){return Number.isFinite(e)?e>=100?Math.round(e).toLocaleString("en-US"):e>=10?Number(e.toFixed(1)).toLocaleString("en-US"):Number(e.toFixed(2)).toLocaleString("en-US"):"—"}function me(e){return Number.isFinite(e)?e>=100?Math.round(e).toLocaleString("en-US"):e>=10?Number(e.toFixed(1)).toLocaleString("en-US"):e>=.01?Number(e.toFixed(2)).toLocaleString("en-US"):e>=.001?Number(e.toFixed(3)).toLocaleString("en-US"):e>0?"<0.001":"0":"—"}function fs(e,a){if(a>0&&a<.001)return"under 0.001";let t=i=>i>0&&i<.1?i.toFixed(3):me(i);return`${t(e)} – ${t(a)}`}function Pe(e){let a=Math.max(0,Math.min(1,e)),t=26,o=a*16.5;return`<svg class="bottle" viewBox="0 0 12 28" aria-hidden="true"><path class="b-outline" d="M4 1h4v3.2c0 .8.4 1.3 1 1.9 1 1 1.4 2 1.4 3.4V24a2 2 0 0 1-2 2H3.6a2 2 0 0 1-2-2V9.5c0-1.4.5-2.4 1.4-3.4.6-.6 1-1.1 1-1.9V1Z"/>${a<=0?"":`<rect class="b-fill" x="2.7" y="${(t-o).toFixed(2)}" width="6.6" height="${o.toFixed(2)}" rx="1"/>`}</svg>`}function ee(e,a){let t=!!n.eqOpen[e];return`<button type="button" class="eq-toggle" data-action="toggle-eq" data-eq="${s(e)}" data-focus="eq-toggle-${s(e)}" aria-expanded="${t?"true":"false"}" aria-pressed="${t?"true":"false"}" aria-controls="eq-panel-${s(e)}" aria-label="${s(a)}">${U.chevronDown}</button>`}function se(e){return n.eqOpen[e]?"":" hidden"}let Qs={bulb:"https://www.usa.lighting.philips.com/consumer/p/led-filament-bulb-clear-60w-a19-e26/046677573478/specifications",car:"https://www.fueleconomy.gov/feg/noframes/50113.shtml",bottle:"https://www.zephyrhillswater.com/products/spring-water/500-ml-bottled-water",odyssey:"https://www.gutenberg.org/ebooks/1727",odysseyText:"https://www.gutenberg.org/cache/epub/1727/pg1727.txt",openaiTokenizer:"https://developers.openai.com/api/docs/tokenizer",finxterTokenizer:"https://blog.finxter.com/openai-tokenizer/"};async function ws(){let e=rs(),a=V($(),"apiKeys"),t=K($()).name,i='<div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">Usage from your AI requests.</p></div>';if(!e){if(!a){let u=xe()?`<p class="hint mt8">Provider keys are hidden on ${s(t)}. <a class="inline-link" href="${oe("Personal")}">See plans</a></p>`:"";return`<div class="stack">
        ${i}
        <section class="panel empty-state" aria-label="No results">
          <h2 class="panel-title">No results yet.</h2>
          ${u}
          <p class="mt16"><button type="button" class="btn btn-primary" data-action="goto-manual">Enter tokens by hand</button></p>
        </section>
        ${await Ee(p.engine,{title:"Example saved result"})}
      </div>`}return`<div class="stack">
      ${i}
      <section class="panel empty-state" aria-label="No results">
        <h2 class="panel-title">No results yet.</h2>
        <p class="mt16"><a class="btn btn-primary" href="#/">Go to Analyze home</a></p>
      </section>
      ${await Ee(p.engine,{title:"Example saved result"})}
    </div>`}return`<div class="stack">
    ${i}
    <section aria-label="Period">${de("r-")}</section>
    <section class="panel empty-state">
      <h2 class="panel-title">No usage found for this period.</h2>
      <p class="hint mt8">Try a longer period.</p>
      <p class="mt16"><button type="button" class="btn btn-secondary" data-action="set-period" data-value="all">Use all dates</button></p>
    </section>
  </div>`}function ks(){let e=null,a=null;for(let t of Object.keys(n.usage)){let i=n.usage[t];for(let o of i&&i.rows||[])o.day&&((!e||o.day<e)&&(e=o.day),(!a||o.day>a)&&(a=o.day))}for(let t of n.manual)Se(t).valid&&(t.from&&(!e||t.from<e)&&(e=t.from),t.to&&(!a||t.to>a)&&(a=t.to));return{oldest:e,newest:a}}function Oe(e){let a=K($()),t=a.historyDays||30,i=ks(),o=Re($()),u=le(),c=a.name==="Free"?`Free keeps ${t} days of history.`:`${a.name} keeps ${t} days of history.`,d=!!(e&&e.to&&o&&e.to<o)?`Selected period ends ${s(e.to)}.`:`Usage is older than the ${t} day window.`;return`<div class="stack">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">Usage from your AI requests.</p></div>
    <section aria-label="Period">${de("r-")}</section>
    <section class="panel empty-state" aria-label="Plan history limit">
      <h2 class="panel-title">History on ${s(a.name)}</h2>
      <p class="hint mt8">${s(c)} ${d}</p>
      <p class="mt16"><a class="btn btn-primary" href="${oe("Personal")}">Upgrade to Personal</a></p>
    </section>
  </div>`}function He(e,a,t){p.setCurrentResult(null),p.setCurrentExport(null);let i=e.nearest||e.routing&&e.routing.nearest||null,o=e.pair||e.routing&&e.routing.pair||"",u=e.reason==="region-no-data"||e.noEstimate===!0,c=e.line||(u?"No estimate for this location.":"This model is not served in the selected region."),l=e.routing&&e.routing.line||c,d=u?"No estimate":"Model not served in this region",m=u?`Switch to nearest region with data: ${i?i.name:""}`:`Switch region to ${i?i.name:""}`;return`<div class="stack">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">${s(a.from)} to ${s(a.to)}.</p></div>
    ${t?`<section class="panel saved-banner" aria-label="Saved result"><p class="hint">Viewing a saved result from ${s(t.day)}. <button type="button" class="linkbtn" data-action="close-saved">Back to current calculation</button></p></section>`:""}
    <section class="panel route-blocked" aria-label="${s(d)}" data-model-unavailable data-model-routing="${s(l)}">
      <div class="panel-head"><h2 class="section-title">${s(d)}</h2></div>
      <p class="route-blocked-line" role="status" data-route-line data-model-routing-line>${s(c)}</p>
      <p class="hint" data-route-pair data-model-region-pair>${s(o)}</p>
      ${i?`<div class="row-actions mt12"><button type="button" class="btn btn-primary" data-action="switch-model-region" data-code="${s(i.code)}" data-name="${s(i.name)}" data-model-id="${s(e.modelId||"")}">${s(m)}</button></div>`:""}
    </section>
  </div>`}async function Ss(e){n.locProvider=null,p.setCurrentExport(null);let a=null;if(n.openResultId){let h=n.openResultId;a=Ye($(),Je()).find(z=>z.id===h)||null,a||(n.openResultId=null)}let t,i,o,u=null,c={limited:!1};if(a)o=a.result,t=a.range,i=a.rowCount||0,u=a.daysCovered!=null?a.daysCovered:a.period&&a.period.daysCovered!=null?a.period.daysCovered:null,u==null&&(u=ke(t.from,t.to)+1),p.setCurrentResult(o);else{let h=p.periodRange();t=_e($(),h.from,h.to),c={limited:t.limited};let L=K($()),z=ue(t);if(z.length===0){if(c.limited&&L.historyDays)return Oe(t);if(ue({from:"0000-01-01",to:"9999-12-31"}).length>0&&L.historyDays){let be=Re($());if((be?ue({from:be,to:le()}):[]).length===0)return Oe(t)}return await ws()}i=us(t);let ne=V($(),"apiKeys")?Object.values(n.usage).flatMap(q=>q&&q.rows||[]):[];u=Qe(t,n.manual.filter(q=>Se(q).valid),ne);let M=n.location.area?n.areas.find(q=>q.id===n.location.area):null;try{o=await W.estimate({rows:z,period:{from:t.from,to:t.to},context:{region:n.location.country||null,accountCountry:n.location.country||null,area:M?M.id:null,areaLabel:pe()||(M?M.site:n.location.country?`${n.location.country} (no area set)`:null),lat:Z()?n.location.lat:null,lon:Z()?n.location.lon:null,locationSource:n.location.source||null}})}catch{return`<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1></div><section class="panel"><p class="err" role="alert">${typeof navigator<"u"&&navigator.onLine===!1?"Kleen could not load the estimate data while this browser is offline. Check your connection, then try again.":"Kleen could not build the estimate from these rows. Check the data and try again."}</p><p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="retry-route">Retry</button><a class="btn btn-secondary" href="#/">Open Analyze home</a></p></section></div>`}if(e!==p.getRenderSeq())return null;if(o&&o.unavailable)return He(o,t,a);p.setCurrentResult(o)}if(e!==p.getRenderSeq())return null;if(o&&o.unavailable)return He(o,t,a);if(p.setCurrentResult(o),p.setCurrentExport({result:o,range:{from:t.from,to:t.to},rowCount:i,daysCovered:u,savedId:a?a.id:null}),!n.sources||Object.keys(n.sources).length===0)try{n.sources=await W.getSources()}catch{}if(n.locProvider=null,Z()){let h=[...o.grid].sort((M,q)=>q.energy.mid-M.energy.mid),L=n.selectedCenter?h.find(M=>M.center.id===n.selectedCenter):null;L||(L=h[0]||null);let z=L?L.provider:"auto",ne=L?L.model:a&&a.models&&a.models[0]||o.byModel[0]&&o.byModel[0].model;if(ne)try{n.locProvider=await W.resolveProviderLocation({lat:n.location.lat,lon:n.location.lon,provider:z,model:ne})}catch{n.locProvider=null}}if(e!==p.getRenderSeq())return null;let l=o.totals,d=as(o.routing||null),m=d&&d.vendorAverage?d.rangeLabel||"Vendor-average range":"",f=h=>m?`<span class="t-range-label">${s(m)}:</span> ${h}`:h,r=g(l.energy,"energy"),b=g(l.water.total,"water"),k=g(l.co2,"co2"),R=g(l.water.direct,"water"),C=g(l.water.indirect,"water"),x=v.bulbW/1e3,N=l.energy.low/x,P=l.energy.mid/x,I=l.energy.high/x,O=v.co2PerGal/v.carMpg,E=l.co2.low/O,H=l.co2.mid/O,y=l.co2.high/O,B=l.water.total.low/v.bottleMl*1e3,A=l.water.total.mid/v.bottleMl*1e3,ae=l.water.total.high/v.bottleMl*1e3,te=l.tokens.in+l.tokens.out,Te=v.odysseyWordsLow*v.odysseyTpwLow,Ue=v.odysseyWordsMid*v.odysseyTpwMid,We=v.odysseyWordsHigh*v.odysseyTpwHigh,Rs=te/We,Ie=te/Ue,Cs=te/Te,Es=Math.min(5,Math.ceil(A)),Be="";for(let h=0;h<Es;h++)Be+=Pe(A-h);let De=Math.min(2e3,Math.ceil(ae)),je="";for(let h=0;h<De;h++)je+=Pe(1);let he=!!n.eqOpen.bottles,Ls=ae>5?`<button type="button" class="eq-more-toggle" data-action="toggle-eq" data-eq="bottles" data-focus="eq-toggle-bottles" aria-expanded="${he?"true":"false"}" aria-pressed="${he?"true":"false"}" aria-controls="eq-panel-bottles">Show every bottle (${w(De)} at most use)<span class="eq-chev">${U.chevronDown}</span></button>
      <div class="eq-more-panel" id="eq-panel-bottles"${he?"":" hidden"}><div class="eq-bottles mt8">${je}</div>${ae>2e3?'<p class="hint mt8">Showing the first 2,000 bottles.</p>':""}</div>`:"",qs=`<div class="eq-panel" id="eq-panel-energy"${se("energy")}>
      <p class="eq-detail"><strong>≈ ${w(P)} hours</strong> of running a ${s(v.bulbName)}.</p>
      <p class="eq-range">Range: ${w(N)} – ${w(I)} hours</p>
    </div>`,xs=`<div class="eq-panel" id="eq-panel-water"${se("water")}>
      <p class="eq-detail"><strong>≈ ${w(A)} bottles</strong> of water (${v.bottleMl} mL each).</p>
      <p class="eq-range">Range: ${w(B)} – ${w(ae)} bottles</p>
      <div class="eq-bottles" aria-hidden="true">${Be}</div>
      ${Ls}
    </div>`,Ms=`<div class="eq-panel" id="eq-panel-co2"${se("co2")}>
      <p class="eq-detail"><strong>≈ ${w(H)} miles</strong> in a ${s(v.carName)}.</p>
      <p class="eq-range">Range: ${w(E)} – ${w(y)} miles</p>
    </div>`,Ns=`<div class="eq-panel" id="eq-panel-tokens"${se("tokens")}>
      <p class="eq-detail"><strong>≈ ${me(Ie)} copies</strong> of ${s(v.odysseyEdition)}.</p>
      <p class="eq-range">Range: ${fs(Rs,Cs)} copies</p>
      <p class="eq-range">Words per copy: ${v.odysseyWordsLow.toLocaleString("en-US")} – ${v.odysseyWordsHigh.toLocaleString("en-US")} (mid ${v.odysseyWordsMid.toLocaleString("en-US")})</p>
      <p class="eq-range">Tokens per copy: ≈ ${Math.round(Te).toLocaleString("en-US")} – ${Math.round(We).toLocaleString("en-US")} (mid ≈ ${Math.round(Ue).toLocaleString("en-US")})</p>
    </div>`,Ps=`<section class="panel" aria-label="Totals">
    <h2 class="sr-only">Totals</h2>
    <div class="totals">
      <div class="total">
        <div class="t-label"><span class="t-name">Tokens</span>${ie(l)}</div>
        <div class="t-value-row"><span class="t-big"><span class="t-num">${D(te)}</span></span>${ee("tokens","Token comparison details")}</div>
        <span class="t-eq">≈ ${me(Ie)} copies of The Odyssey</span>
        <span class="t-range">in ${D(l.tokens.in)} · out ${D(l.tokens.out)}</span>
        ${Ns}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">Energy</span>${Q()}</div>
        <div class="t-value-row"><span class="t-big"><span class="t-num">${r.midNum}</span> <span class="t-unit">${s(r.unit)}</span></span>${ee("energy","Energy comparison details")}</div>
        <span class="t-eq">≈ ${w(P)} h of a Philips 8 W LED bulb</span>
        <span class="t-range" data-range-label="${s(m)}">${f(r.range)}</span>
        ${qs}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">Water</span>${Q()}</div>
        <div class="t-value-row"><span class="t-big"><span class="t-num">${b.midNum}</span> <span class="t-unit">${s(b.unit)}</span></span>${ee("water","Water comparison details")}</div>
        <span class="t-eq">≈ ${w(A)} bottles of water</span>
        <span class="t-detail">direct ${R.mid} · indirect ${C.mid}</span>
        <span class="t-range t-range-water" data-range-label="${s(m)}">Range ${f(b.range)}</span>
        ${xs}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">CO2</span>${Q()}</div>
        <div class="t-value-row"><span class="t-big"><span class="t-num">${k.midNum}</span> <span class="t-unit">${s(k.unit)}</span></span>${ee("co2","CO2 comparison details")}</div>
        <span class="t-eq">≈ ${w(H)} mi in a 2026 Honda Pilot</span>
        <span class="t-range" data-range-label="${s(m)}">${f(k.range)}</span>
        ${Ms}
      </div>
    </div>
  </section>`,Os=u??ke(t.from,t.to)+1,$e=a?`#/regions?result=${encodeURIComponent(a.id)}`:"#/regions",T=[];l.trainingShare&&T.push(S("Training share (optional, not added)",fe(l.trainingShare,"energy"),F("optional","Optional","hollow"))),l.embodied&&T.push(S("Embodied CO2 (optional, not added)",fe(l.embodied,"co2"),F("optional","Optional","hollow"))),T.push(S("Region split",`Likely, <a class="inline-link" href="${$e}">view by region</a>`,"")),T.push(S("CO2",`<span title="${s(k.range)}">${k.mid}</span>`)),T.push(S("Indirect water",C.mid)),T.push(S("Direct water",R.mid)),T.push(S("Energy",r.mid));let Hs=`<section class="panel" aria-label="Reported and estimated">
    <div class="panel-head"><h2 class="section-title">Reported or estimated</h2></div>
    <div class="mve">
      <div>
        <h3>Reported or entered</h3>
        ${S("Tokens in",`<span>${_(l.tokens.in)}</span> ${ie(l)}`)}
        ${S("Tokens out",`<span>${_(l.tokens.out)}</span> ${ie(l)}`)}
        ${S("Requests",l.requests.value!=null?_(l.requests.value)+" "+qe():"—")}
        ${S("Spend",l.spend.value!=null?ze(l.spend.value)+" "+qe():"—")}
        ${S("Days covered",_(Os))}
      </div>
      <div>
        <h3>Estimated</h3>
        ${T.join("")}
      </div>
    </div>
    ${o.notes&&o.notes.length?`<details class="mt12" ${o.notes.length<=3?"open":""}><summary class="hint" style="cursor:pointer">Engine notes (${o.notes.length})</summary><ul class="notes mt8" aria-label="Engine notes">${o.notes.map(h=>`<li>${Vs(h)}</li>`).join("")}</ul></details>`:""}
  </section>`,ve=_s(o),Ts=`<section class="panel" aria-label="Estimate region">
    <div class="panel-head"><h2 class="section-title">Estimate region</h2><a class="btn btn-secondary btn-sm" href="${$e}">Open Regions</a></div>
    <p class="region-name" data-estimate-region>${s(ve.name)}</p>
    ${ve.profile?`<p class="hint region-profile" data-estimate-region-profile>${s(ve.profile)}</p>`:""}
  </section>`,Us=`<section class="panel" aria-label="Model routing" data-model-routing>
    <div class="panel-head"><h2 class="section-title">Model routing</h2></div>
    ${d?`<p class="hint" data-model-region-pair>${s(d.pair||"")}</p>
    <p class="route-line" data-route-line data-model-routing-line>${s(d.line||"")}</p>
    ${d.rangeLabel?`<p class="hint route-range" data-routing-range-label>${s(d.rangeLabel)}</p>`:""}
    ${d.items&&d.items.length>1?`<ul class="route-items mt8">${d.items.map(h=>`<li><span class="route-item-pair">${s(h.pair||"")}</span> <span class="hint">${s(h.line||"")}</span></li>`).join("")}</ul>`:""}`:'<p class="hint" data-model-region-pair>Model routing not recorded for this saved result.</p>'}
  </section>`,Ws=`<section class="panel" aria-label="By region">
    <div class="panel-head"><h2 class="section-title">By region</h2><a class="btn btn-secondary btn-sm" href="${$e}">View all regions</a></div>
  </section>`,Is=`<div class="mt16">${p.mapMod.renderMapSection(o,J)}</div>`,Bs=V($(),"exports")?`<section class="panel" aria-label="Export">
    <div class="panel-head"><h2 class="section-title">Export</h2></div>
    <p class="hint">Current result. No keys.</p>
    <div class="export-row mt12">
      <button type="button" class="btn btn-secondary" data-action="export" data-kind="json">${U.download}Export JSON</button>
      <button type="button" class="btn btn-secondary" data-action="export" data-kind="csv">${U.download}Export CSV</button>
    </div>
    <p class="export-status" role="status">${s(n.exportStatus)}</p>
  </section>`:`<section class="panel" aria-label="Export">
    <div class="panel-head"><h2 class="section-title">Export</h2>${Ce(Y($(),"exports"))}</div>
    <p class="hint">Current result.</p>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${s(Y($(),"exports").ctaLabel)}</a></p>
  </section>`,Fe=[...new Set((o.byModel||[]).map(h=>h.provider))],Ds=Fe.length?` Provider: ${Fe.map(h=>j(h)).join(", ")}${o.meta&&o.meta.providerMode==="auto"?" (auto)":""}.`:"",js=`${a?`Saved result from ${a.day}. `:""}${t.from} to ${t.to} · ${i} usage ${i===1?"row":"rows"}.${Ds}`,Fs=`<div class="result-notes mt12">
    <p class="hint"><a class="inline-link" href="${ye("/kleen/mockup/method/")}">Method</a></p>
  </div>`,ge=Y($(),"apiKeys"),As=!a&&!V($(),"apiKeys")&&xe()?`<section class="panel lock-box" aria-label="Plan provider key limit">
      <div class="title-row"><h2 class="panel-title">Provider keys</h2>${Ce(ge)}</div>
      <p class="hint mt8">Saved keys are hidden on ${s(K($()).name)}.</p>
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${ge?s(ge.ctaLabel):"See plans"}</a></p>
    </section>`:"",zs=Ge(n,"r-",le()),Ae=n.period.preset==="custom"&&!zs.pair.valid,Gs=`<section class="panel" aria-label="Save this estimate">
    <div class="panel-head"><h2 class="section-title">Save this estimate</h2></div>
    <div class="row-actions mt12">
      <button type="button" class="btn btn-primary" data-action="save-result"${Ae?' disabled aria-disabled="true"':""}>Save result</button>
    </div>
    <p class="hint mt8" role="status" data-save-note>${s(Ae?"Fix the date range before saving.":n.saveNote||"")}</p>
  </section>`;return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p>
      <h1>Results</h1>
      <p class="lead">${s(js)}</p>
    </div>
    ${a?`<section class="panel saved-banner" aria-label="Saved result"><p class="hint">Viewing a saved result from ${s(a.day)}. <button type="button" class="linkbtn" data-action="close-saved">Back to current calculation</button></p></section>`:""}
    ${As}
    <section aria-label="Period">${de("r-")}</section>
    ${c.limited?`<section class="panel lock-box" aria-label="Plan history limit"><p class="hint">Free keeps ${K($()).historyDays} days. Showing ${s(t.from)} to ${s(t.to)}. <a href="${oe("Personal")}">Upgrade to Personal</a> <a href="#/billing">See plans</a></p></section>`:""}
    ${Gs}
    ${Ts}
    ${Us}
    ${Ps}
    ${Fs}
    ${Ws}
    ${Hs}
    ${ms(o)}
    ${Is}
    ${bs(o)}
    ${Bs}
  </div>`}return{viewResults:Ss,chainPanel:vs,doExport:ys}}export{da as createResults};
