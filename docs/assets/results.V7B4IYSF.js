import{a as qe}from"./chunk.MBYO5EA5.js";import{C as rs,D as Le,M as is,N as Me,O as cs,P as ds,d as Je,o as Ce,q as ts,r as ns,s as os,t as ls}from"./chunk.WQ65DX6T.js";import{a as Qe}from"./chunk.3BHV7IKO.js";import{a as ss,d as as}from"./chunk.QPLX2ECX.js";import{H as Z,I as Ee,J as Xe,K as es,t as _,y as Y,z as Ze}from"./chunk.YGJKTW3F.js";import{e as B}from"./chunk.C2MQRZBB.js";import{a as s,d as b,e as ke,f as Se,g as F,h as Q,i as K,j as Ye,k as ce,m as Re}from"./chunk.XZXMBXBS.js";import{a as J,b as ie}from"./chunk.RRHUPC23.js";var Xs=["patterns-2026","openai-inference"];function ea(u){let o=s(u);for(let $ of Xs){let W=s(J("/kleen/mockup/carbon/sources/#src-"+$));o=o.split($).join(`<a class="inline-link" href="${W}">${$}</a>`)}return o}var de=u=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${u}</svg>`,U={download:de('<path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/>'),external:de('<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),chevronDown:de('<path d="m6 9 6 6 6-6"/>'),chevronUp:de('<path d="m6 15 6-6 6 6"/>')};function sa(u){let o=u&&u.region;if(o&&o.mode==="selected"){let $=o.name||o.code||"Region",W=o.line||"",X=/\((.+)\)\s*\.\s*$/.exec(W),A=X?X[1].trim():"";return!A&&o.site&&(A=`${o.site}, ${o.code||""} profile`.replace(",  profile"," profile").trim()),{name:$,profile:A}}return{name:"No region selected",profile:"Kleen uses the default provider routing split."}}function aa(u){return ts(u)}function ba(u){let{state:o,getAccount:$,engine:W,mapUi:X,pill:A,tokenPill:pe,confPill:ue,estimatedPill:ee,measuredPill:Ne,gradeOf:ps,hasAnySource:us,hasStoredKeyData:xe,periodBar:me,placeText:he,hasCoords:se,userRegionLabel:ms,siteWaterInfo:hs,siteEnergyInfo:$s,factorValueHtml:ae,providerChainHtml:vs,buildRows:$e,countSourceRows:gs,rangeMathText:ta}=u;function v(e,a,t=""){return`<div class="kv"><span class="k">${e}${t}</span><span class="v">${a}</span></div>`}function bs(e){let a=o.breakdown,t,i;a==="provider"?(t=[...e.byProvider].sort((c,l)=>l.tokens-c.tokens),i=c=>B(c.provider)):a==="month"?(t=[...e.byMonth].sort((c,l)=>c.month<l.month?1:-1),i=c=>c.month):(t=[...e.byModel].sort((c,l)=>l.tokens-c.tokens),i=c=>c.model);let n=t.map(c=>{let l=b(c.energy,"energy"),d=b(c.water,"water"),h=b(c.co2,"co2");return`<tr>
      <td><span class="model-name">${s(i(c))}</span>${a==="model"?`<span class="sub hide-mid">${s(B(c.provider))}</span>`:""}</td>
      <td class="r num">${F(c.tokens)}</td>
      <td class="r num">${l.mid}<span class="range">${l.rangeNum} ${l.unit}</span></td>
      <td class="r num">${d.mid}<span class="range">${d.rangeNum} ${d.unit}</span></td>
      <td class="r num">${h.mid}<span class="range">${h.rangeNum} ${h.unit}</span></td>
    </tr>`}).join(""),m=t.map(c=>{let l=b(c.energy,"energy"),d=b(c.water,"water"),h=b(c.co2,"co2");return`<div class="card-sm">
      <div class="c-top"><span class="c-name">${s(i(c))}</span><span class="num muted">${F(c.tokens)} tok</span></div>
      <div class="c-pairs">
        <div class="c-pair"><span>Energy</span><span class="v">${l.mid}</span></div>
        <div class="c-pair"><span>Water</span><span class="v">${d.mid}</span></div>
        <div class="c-pair"><span>CO2</span><span class="v">${h.mid}</span></div>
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
        <tbody>${n}</tbody>
      </table>
      <div class="cards-sm">${m}</div>
    </div>`}
  </section>`}function ys(e){let a=String(e||""),t=a.match(/^(FY\d+|\d{4})/),i=a.match(/source:\s*(https?:\/\/[^\s;]+)/);return{year:t?t[1]:"",url:i?i[1]:""}}function fs(e){if(!e)return"not published";let a=ys(e.wueNote),t=e.pue==null?"not published":`${s(Se(e.pue))}${e.pueYear?` (${s(String(e.pueYear))})`:""}`,i=e.wue==null?"not published":`${s(Se(e.wue))}${a.year?` (${s(a.year)})`:""}`,n=e.pue!=null&&e.pueSource?` · <a class="inline-link" href="${s(e.pueSource)}" target="_blank" rel="noopener noreferrer">PUE source</a>`:"",m=e.wue!=null&&a.url?` · <a class="inline-link" href="${s(a.url)}" target="_blank" rel="noopener noreferrer">WUE source</a>`:"";return`${s(e.name)} (facility operator) · PUE ${t}${n} · WUE ${i}${m}`}function ws(e,a,t){let i=o.sources||{},n=e.profile&&e.profile.pue?ae(e.profile.pue):"not published",m=e.profile&&e.profile.wue?ae(e.profile.wue):"not published",c=e.profile&&e.profile.gridCarbon?ae(e.profile.gridCarbon,"g/kWh"):"not published",l=e.profile&&e.profile.gridWater?ae(e.profile.gridWater,"L/kWh"):"not published",d=fs(e.sourcedProvider||null),h=hs(e.siteWater),w=$s(e.siteEnergy),r=h?`<span title="${s(h.title)}">${s(h.label)}</span> (${s(h.meta)})`:'<span class="dim">not published</span>',y=w?`${s(w.label)} (${s(w.meta)})`:'<span class="dim">not published</span>',S=vs(),R=se()&&o.locResolved&&(ms(o.locResolved)||he())||e.areaLabel||e.paths[0]&&e.paths[0].area&&e.paths[0].area.label||he()||"Unknown area",C=o.location.source==="gps"?"browser location":o.location.source==="pin"?"map pin":o.location.area?"area set":"",M=b(e.energy,"energy"),x=b(e.water,"water"),P=b(e.co2,"co2"),I=e.paths.map(f=>`<div class="path-row">
      <span class="pm">${s(f.model)}</span>
      <span class="pa">${s(f.area.label)}</span>
      <span class="ps">${K(f.share)}</span>
      <span class="pc">${b(f.co2,"co2").mid}</span>
    </div>`).join(""),H=e.sources.map(f=>{let j=i[f.id]||{},D=j.url?` href="${s(j.url)}"`:"";return`<div class="src-item">${U.external}<a${D} target="_blank" rel="noopener noreferrer">${s(j.publisher||f.publisher||"")} — ${s(j.title||f.label)} — ${s(j.date||f.date||"")}</a></div>`}).join(""),E=a.centers.length>1?`<p class="chain-note">This pin groups ${a.centers.length} centers: ${s(a.centers.map(f=>f.name).join(", "))}. Showing ${s(e.name)}.</p>`:"",O=`${F(e.tokens.mid)} tokens`;return`<section class="chain-panel" aria-live="polite" aria-label="Selected data center">
    <div class="chain-head">
      <div>
        <h3>${s(e.name)}</h3>
        <span class="sub">${s(e.operator)} · ${s(e.region||e.country)} · ${s(e.country)}</span>
      </div>
      ${ue(e.confidence)}
    </div>
    ${E}
    <div class="chain-block">
      <h4>The chain</h4>
      <div class="chain-lines">
        <div class="chain-line"><span class="cl">You</span><span class="cv">${s(R)}${C?` <span class="dim">· ${s(C)}</span>`:""}</span></div>
        <div class="chain-line"><span class="cl">Region</span><span class="cv">${s(e.region?`${e.region}, ${e.country}`:e.country)}</span></div>
        <div class="chain-line"><span class="cl">Center</span><span class="cv">${s(e.name)} · ${s(e.operator)}</span></div>
        ${S?`<div class="chain-line"><span class="cl">Provider</span><span class="cv">${S}</span></div>`:""}
        <div class="chain-line"><span class="cl">Site water</span><span class="cv">${r}</span></div>
        <div class="chain-line"><span class="cl">Site energy</span><span class="cv">${y}</span></div>
        <div class="chain-line"><span class="cl">Yearly</span><span class="cv">CO2 not published · PUE ${n} · WUE ${m}</span></div>
        <div class="chain-line"><span class="cl">Operator PUE/WUE</span><span class="cv">${d}</span></div>
        <div class="chain-line"><span class="cl">Grid</span><span class="cv">carbon ${c} · water ${l}</span></div>
        <div class="chain-line"><span class="cl">÷</span><span class="cv">requests served per year: not published</span></div>
        <div class="chain-line"><span class="cl">=</span><span class="cv">per request: not published</span></div>
      </div>
    </div>
    <div class="chain-block">
      <h4>This period</h4>
      <div class="period-grid">
        <div class="pk"><span class="k">Share of tokens ${ee()}</span><span class="v"><span class="mid">${K(e.share)}</span></span></div>
        <div class="pk"><span class="k">Tokens</span><span class="v"><span class="mid">${O}</span></span></div>
        <div class="pk"><span class="k">Energy</span><span class="v"><span class="mid">${M.mid}</span><span class="rng">${M.range}</span></span></div>
        <div class="pk"><span class="k">Water</span><span class="v"><span class="mid">${x.mid}</span><span class="rng">${x.range}</span></span></div>
        <div class="pk"><span class="k">CO2</span><span class="v"><span class="mid">${P.mid}</span><span class="rng">${P.range}</span></span></div>
      </div>
    </div>
    <div class="chain-block">
      <h4>Paths in this pin</h4>
      <div class="paths">${I}</div>
    </div>
    <div class="chain-block">
      <h4>Sources</h4>
      <div class="src-list">${H||'<span class="hint">No sources listed.</span>'}</div>
    </div>
  </section>`}let Pe={model:e=>`${e.model} ${e.provider}`.toLowerCase(),area:e=>(e.area.label||"").toLowerCase(),region:e=>(e.region.name||"").toLowerCase(),center:e=>(e.center.name||"").toLowerCase(),share:e=>e.share,energy:e=>e.energy.mid,water:e=>e.water.mid,co2:e=>e.co2.mid,confidence:e=>({low:0,medium:1,high:2})[ps(e)]??0};function He(e){let a=[];e.assumedShare&&a.push({kind:"assumed",field:"Share",from:"OpenRouter host share"});for(let d of e.tags||[])a.push(d);if(!a.length)return"";let t=d=>d.kind==="proxy"?"Proxy":d.kind==="fallback"?"Fallback":"Assumed",i=d=>`${t(d)} ${d.field}: ${d.from}`,n=d=>{let h=d.kind==="assumed"?d.from:`${d.field}: ${d.from}`;return`<span class="tagline"><span class="pill pill-optional tag-pill">${t(d)}</span><span class="from-name">${s(h)}</span></span>`},m=a.slice(0,2),c=a.slice(2),l=c.length?`<span class="tagline dim" title="${s(c.map(i).join("; "))}">+${c.length} more</span>`:"";return`<span class="row-tags">${m.map(n).join("")}${l}</span>`}function ks(e){let{key:a,dir:t}=o.sort,i=Pe[a]||Pe.energy,n=t==="asc"?1:-1,m=o.groupBy,c=l=>m==="center"?`${l.center.name}|${l.center.id}`:`${l.model}|${l.provider}`;return[...e].sort((l,d)=>{let h=c(l),w=c(d);if(h!==w)return h<w?-1:1;let r=i(l),y=i(d);return r<y?-n:r>y?n:0})}function Ss(e){let a=ks(e.grid),t=o.isWide,i=o.groupBy,n=r=>o.selectedCenter===r.center.id,m=new Set(e.grid.map(r=>r.center.id)).size,c=(r,y,S=!1)=>{let R=o.sort.key===r,C=R&&o.sort.dir==="asc"?U.chevronUp:U.chevronDown;return`<button type="button" class="sortbtn" data-action="sort" data-key="${r}" aria-pressed="${R}" aria-label="Sort by ${s(y)}">${s(y)}${C}</button>`},l=`<tr>
    <th scope="col">${c("model","Model")}</th>
    <th scope="col">${c("area","Area")}</th>
    <th scope="col">${c("region","Region")}</th>
    <th scope="col">${c("center","Data center")}</th>
    <th scope="col" class="r">${c("share","Share")}</th>
    <th scope="col" class="r">${c("energy","Energy")}</th>
    <th scope="col" class="r">${c("water","Water")}</th>
    <th scope="col" class="r">${c("co2","CO2")}</th>
    <th scope="col">${c("confidence","Confidence")}</th>
  </tr>`,d=null,h=[],w=[];for(let r of a){let y=i==="center"?`${r.center.name} · ${r.center.operator}`:`${r.model} · ${B(r.provider)}`;y!==d&&(d=y,h.push(`<tr class="group-row"><td colspan="9">${s(y)}</td></tr>`),w.push(`<div class="group-head">${s(y)}</div>`));let S=b(r.energy,"energy"),R=b(r.water,"water"),C=b(r.co2,"co2"),M=`rg-${r.model}-${r.provider}-${r.center.id}`,x=n(r);h.push(`<tr class="route-row${x?" is-selected":""}" data-action="select-center" data-center="${s(r.center.id)}">
      <td><button type="button" class="row-btn" data-action="select-center" data-center="${s(r.center.id)}" data-focus="${s(M)}" aria-pressed="${x?"true":"false"}" aria-label="${s(`${r.model}, ${r.host?r.host+" via ":""}${r.center.name}, ${K(r.share)} of tokens, confidence ${Qe}`)}"><span class="model-name">${s(r.model)}</span></button><span class="sub hide-mid">${s(B(r.provider))}${r.host?` · ${s(r.host)}`:""}</span></td>
      <td>${s(r.area.label)}</td>
      <td>${s(r.region.name)}</td>
      <td>${s(r.center.name)}<span class="sub hide-mid">${s(r.center.operator)}</span></td>
      <td class="r num">${K(r.share)}</td>
      <td class="r num">${S.mid}<span class="range">${S.rangeNum} ${S.unit}</span></td>
      <td class="r num">${R.mid}<span class="range">${R.rangeNum} ${R.unit}</span></td>
      <td class="r num">${C.mid}<span class="range">${C.rangeNum} ${C.unit}</span></td>
      <td>${ue(r.confidence)}${He(r)}</td>
    </tr>`);let P=E=>String(E||"").trim().toLowerCase().replace(/\s+/g," "),I=[];for(let E of[r.area.label,r.region.name,r.center.name])!E||I.some(O=>P(O)===P(E))||I.push(E);let H=[B(r.provider),r.host||""].filter(Boolean).filter((E,O,f)=>f.indexOf(E)===O).join(" · ");w.push(`<button type="button" class="route-card" data-action="select-center" data-center="${s(r.center.id)}" data-focus="${s(M)}" aria-pressed="${x?"true":"false"}">
      <span class="rc-top"><span class="rc-model">${s(r.model)}</span>${ue(r.confidence)}</span>
      <span class="rc-path">${s(I.join(" → "))}</span>
      ${H?`<span class="rc-meta">${s(H)}</span>`:""}
      <span class="rc-nums"><span><span class="lbl">Share </span>${K(r.share)}</span><span><span class="lbl">CO2 </span>${C.mid}</span><span><span class="lbl">Water </span>${R.mid}</span></span>
      ${He(r)}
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
    <div class="table-wrap rg-wrap">
      <table class="rg-table">
        <caption class="sr-only">Every route</caption>
        <thead>${l}</thead>
        <tbody>${h.join("")}</tbody>
      </table>
      <div class="rg-cards">${w.join("")}</div>
    </div>
  </section>`}function Rs(e){if(!Y($(),"exports")){o.exportStatus=Ze($())?`Exports are locked. Your last export is available on Billing until ${new Date($().exportGraceUntil).toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric"})}.`:Z($(),"exports").text,u.render({keepFocus:!0});return}if(!u.getCurrentResult())return;let a=u.getCurrentExport()||{result:u.getCurrentResult(),range:u.periodRange(),daysCovered:null,savedId:o.openResultId||null},t="",i="",n="";e==="json"?(t=Me(a,"json"),i=JSON.stringify(cs(a),null,2),n="application/json"):(t=Me(a,"csv"),i=ds(a),n="text/csv;charset=utf-8"),u.download(t,i,n),is({name:t,text:i,mime:n,at:new Date().toISOString()}),o.exportStatus=`Saved ${t}.`;let m=ns();ls(m,{kind:"export",title:`Export ready · ${t}`,text:`Saved ${t} to your downloads. ${aa(a.result)}`}),os(m),u.render({keepFocus:!0,focusSel:`[data-action="export"][data-kind="${e}"]`})}let g={bottleMl:500,bulbName:"Philips LED Filament Bulb Clear 60W A19 (8 W)",bulbW:8,carName:"2026 Honda Pilot Sport 2WD",carMpg:22,co2PerGal:8887,odysseyEdition:"The Odyssey, Samuel Butler translation (Project Gutenberg eBook #1727)",odysseyWordsLow:117384,odysseyWordsMid:126689,odysseyWordsHigh:129435,odysseyTpwLow:1.29,odysseyTpwMid:1.33,odysseyTpwHigh:1.39};function k(e){return Number.isFinite(e)?e>=100?Math.round(e).toLocaleString("en-US"):e>=10?Number(e.toFixed(1)).toLocaleString("en-US"):Number(e.toFixed(2)).toLocaleString("en-US"):"—"}function ve(e){return Number.isFinite(e)?e>=100?Math.round(e).toLocaleString("en-US"):e>=10?Number(e.toFixed(1)).toLocaleString("en-US"):e>=.01?Number(e.toFixed(2)).toLocaleString("en-US"):e>=.001?Number(e.toFixed(3)).toLocaleString("en-US"):e>0?"<0.001":"0":"—"}function Cs(e,a){if(a>0&&a<.001)return"under 0.001";let t=i=>i>0&&i<.1?i.toFixed(3):ve(i);return`${t(e)} – ${t(a)}`}function Oe(e){let a=Math.max(0,Math.min(1,e)),t=26,n=a*16.5;return`<svg class="bottle" viewBox="0 0 12 28" aria-hidden="true"><path class="b-outline" d="M4 1h4v3.2c0 .8.4 1.3 1 1.9 1 1 1.4 2 1.4 3.4V24a2 2 0 0 1-2 2H3.6a2 2 0 0 1-2-2V9.5c0-1.4.5-2.4 1.4-3.4.6-.6 1-1.1 1-1.9V1Z"/>${a<=0?"":`<rect class="b-fill" x="2.7" y="${(t-n).toFixed(2)}" width="6.6" height="${n.toFixed(2)}" rx="1"/>`}</svg>`}function te(e,a){let t=!!o.eqOpen[e];return`<button type="button" class="eq-toggle" data-action="toggle-eq" data-eq="${s(e)}" data-focus="eq-toggle-${s(e)}" aria-expanded="${t?"true":"false"}" aria-pressed="${t?"true":"false"}" aria-controls="eq-panel-${s(e)}" aria-label="${s(a)}">${U.chevronDown}</button>`}function ne(e){return o.eqOpen[e]?"":" hidden"}let na={bulb:"https://www.usa.lighting.philips.com/consumer/p/led-filament-bulb-clear-60w-a19-e26/046677573478/specifications",car:"https://www.fueleconomy.gov/feg/noframes/50113.shtml",bottle:"https://www.zephyrhillswater.com/products/spring-water/500-ml-bottled-water",odyssey:"https://www.gutenberg.org/ebooks/1727",odysseyText:"https://www.gutenberg.org/cache/epub/1727/pg1727.txt",openaiTokenizer:"https://developers.openai.com/api/docs/tokenizer",finxterTokenizer:"https://blog.finxter.com/openai-tokenizer/"};async function Es(){let e=us(),a=Y($(),"apiKeys"),t=_($()).name,i='<div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">Usage from your AI requests.</p></div>';if(!e){if(!a){let m=xe()?`<p class="hint mt8">Provider keys are hidden on ${s(t)}. <a class="inline-link" href="${ie("Personal")}">See plans</a></p>`:"";return`<div class="stack">
        ${i}
        <section class="panel empty-state" aria-label="No results">
          <h2 class="panel-title">No results yet.</h2>
          ${m}
          <p class="mt16"><button type="button" class="btn btn-primary" data-action="goto-manual">Enter tokens by hand</button></p>
        </section>
        ${await qe(u.engine,{title:"Example saved result"})}
      </div>`}return`<div class="stack">
      ${i}
      <section class="panel empty-state" aria-label="No results">
        <h2 class="panel-title">No results yet.</h2>
        <p class="mt16"><a class="btn btn-primary" href="#/">Go to Analyze home</a></p>
      </section>
      ${await qe(u.engine,{title:"Example saved result"})}
    </div>`}return`<div class="stack">
    ${i}
    <section aria-label="Period">${me("r-")}</section>
    <section class="panel empty-state">
      <h2 class="panel-title">No usage found for this period.</h2>
      <p class="hint mt8">Try a longer period.</p>
      <p class="mt16"><button type="button" class="btn btn-secondary" data-action="set-period" data-value="all">Use all dates</button></p>
    </section>
  </div>`}function Ls(){let e=null,a=null;for(let t of Object.keys(o.usage)){let i=o.usage[t];for(let n of i&&i.rows||[])n.day&&((!e||n.day<e)&&(e=n.day),(!a||n.day>a)&&(a=n.day))}for(let t of o.manual)Ce(t).valid&&(t.from&&(!e||t.from<e)&&(e=t.from),t.to&&(!a||t.to>a)&&(a=t.to));return{oldest:e,newest:a}}function Te(e){let a=_($()),t=a.historyDays||30,i=Ls(),n=Ee($()),m=ce(),c=a.name==="Free"?`Free keeps ${t} days of history.`:`${a.name} keeps ${t} days of history.`,d=!!(e&&e.to&&n&&e.to<n)?`Selected period ends ${s(e.to)}.`:`Usage is older than the ${t} day window.`;return`<div class="stack">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">Usage from your AI requests.</p></div>
    <section aria-label="Period">${me("r-")}</section>
    <section class="panel empty-state" aria-label="Plan history limit">
      <h2 class="panel-title">History on ${s(a.name)}</h2>
      <p class="hint mt8">${s(c)} ${d}</p>
      <p class="mt16"><a class="btn btn-primary" href="${ie("Personal")}">Upgrade to Personal</a></p>
    </section>
  </div>`}function Ue(e,a,t){u.setCurrentResult(null),u.setCurrentExport(null);let i=e.nearest||e.routing&&e.routing.nearest||null,n=e.pair||e.routing&&e.routing.pair||"",m=e.reason==="region-no-data"||e.noEstimate===!0,c=e.line||(m?"No estimate for this location.":"This model is not served in the selected region."),l=e.routing&&e.routing.line||c,d=m?"No estimate":"Model not served in this region",h=m?`Switch to nearest region with data: ${i?i.name:""}`:`Switch region to ${i?i.name:""}`;return`<div class="stack">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">${s(a.from)} to ${s(a.to)}.</p></div>
    ${t?`<section class="panel saved-banner" aria-label="Saved result"><p class="hint">Viewing a saved result from ${s(t.day)}. <button type="button" class="linkbtn" data-action="close-saved">Back to current calculation</button></p></section>`:""}
    <section class="panel route-blocked" aria-label="${s(d)}" data-model-unavailable data-model-routing="${s(l)}">
      <div class="panel-head"><h2 class="section-title">${s(d)}</h2></div>
      <p class="route-blocked-line" role="status" data-route-line data-model-routing-line>${s(c)}</p>
      <p class="hint" data-route-pair data-model-region-pair>${s(n)}</p>
      ${i?`<div class="row-actions mt12"><button type="button" class="btn btn-primary" data-action="switch-model-region" data-code="${s(i.code)}" data-name="${s(i.name)}" data-model-id="${s(e.modelId||"")}">${s(h)}</button></div>`:""}
    </section>
  </div>`}async function qs(e){o.locProvider=null,u.setCurrentExport(null);let a=null;if(o.openResultId){let p=o.openResultId;a=es($(),ss()).find(z=>z.id===p)||null,a||(o.openResultId=null)}let t,i,n,m=null,c={limited:!1};if(a)n=a.result,t=a.range,i=a.rowCount||0,m=a.daysCovered!=null?a.daysCovered:a.period&&a.period.daysCovered!=null?a.period.daysCovered:null,m==null&&(m=Re(t.from,t.to)+1),u.setCurrentResult(n);else{let p=u.periodRange();t=Xe($(),p.from,p.to),c={limited:t.limited};let L=_($()),z=$e(t);if(z.length===0){if(c.limited&&L.historyDays)return Te(t);if($e({from:"0000-01-01",to:"9999-12-31"}).length>0&&L.historyDays){let we=Ee($());if((we?$e({from:we,to:ce()}):[]).length===0)return Te(t)}return await Es()}i=gs(t);let re=Y($(),"apiKeys")?Object.values(o.usage).flatMap(q=>q&&q.rows||[]):[];m=as(t,o.manual.filter(q=>Ce(q).valid),re);let N=o.location.area?o.areas.find(q=>q.id===o.location.area):null;try{n=await W.estimate({rows:z,period:{from:t.from,to:t.to},context:{region:o.location.country||null,accountCountry:o.location.country||null,area:N?N.id:null,areaLabel:he()||(N?N.site:o.location.country?`${o.location.country} (no area set)`:null),lat:se()?o.location.lat:null,lon:se()?o.location.lon:null,locationSource:o.location.source||null}})}catch{return`<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1></div><section class="panel"><p class="err" role="alert">${typeof navigator<"u"&&navigator.onLine===!1?"Kleen could not load the estimate data while this browser is offline. Check your connection, then try again.":"Kleen could not build the estimate from these rows. Check the data and try again."}</p><p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="retry-route">Retry</button><a class="btn btn-secondary" href="#/">Open Analyze home</a></p></section></div>`}if(e!==u.getRenderSeq())return null;if(n&&n.unavailable)return Ue(n,t,a);u.setCurrentResult(n)}if(e!==u.getRenderSeq())return null;if(n&&n.unavailable)return Ue(n,t,a);if(u.setCurrentResult(n),u.setCurrentExport({result:n,range:{from:t.from,to:t.to},rowCount:i,daysCovered:m,savedId:a?a.id:null}),!o.sources||Object.keys(o.sources).length===0)try{o.sources=await W.getSources()}catch{}if(o.locProvider=null,se()){let p=[...n.grid].sort((N,q)=>q.energy.mid-N.energy.mid),L=o.selectedCenter?p.find(N=>N.center.id===o.selectedCenter):null;L||(L=p[0]||null);let z=L?L.provider:"auto",re=L?L.model:a&&a.models&&a.models[0]||n.byModel[0]&&n.byModel[0].model;if(re)try{o.locProvider=await W.resolveProviderLocation({lat:o.location.lat,lon:o.location.lon,provider:z,model:re})}catch{o.locProvider=null}}if(e!==u.getRenderSeq())return null;let l=n.totals,d=rs(n.routing||null),h=d&&d.vendorAverage?d.rangeLabel||"Vendor-average range":"",w=p=>h?`<span class="t-range-label">${s(h)}:</span> ${p}`:p,r=b(l.energy,"energy"),y=b(l.water.total,"water"),S=b(l.co2,"co2"),R=b(l.water.direct,"water"),C=b(l.water.indirect,"water"),M=g.bulbW/1e3,x=l.energy.low/M,P=l.energy.mid/M,I=l.energy.high/M,H=g.co2PerGal/g.carMpg,E=l.co2.low/H,O=l.co2.mid/H,f=l.co2.high/H,j=l.water.total.low/g.bottleMl*1e3,D=l.water.total.mid/g.bottleMl*1e3,oe=l.water.total.high/g.bottleMl*1e3,le=l.tokens.in+l.tokens.out,We=g.odysseyWordsLow*g.odysseyTpwLow,Ie=g.odysseyWordsMid*g.odysseyTpwMid,je=g.odysseyWordsHigh*g.odysseyTpwHigh,Ms=le/je,Fe=le/Ie,Ns=le/We,xs=Math.min(5,Math.ceil(D)),Be="";for(let p=0;p<xs;p++)Be+=Oe(D-p);let Ae=Math.min(2e3,Math.ceil(oe)),De="";for(let p=0;p<Ae;p++)De+=Oe(1);let ge=!!o.eqOpen.bottles,Ps=oe>5?`<button type="button" class="eq-more-toggle" data-action="toggle-eq" data-eq="bottles" data-focus="eq-toggle-bottles" aria-expanded="${ge?"true":"false"}" aria-pressed="${ge?"true":"false"}" aria-controls="eq-panel-bottles">Show every bottle (${k(Ae)} at most use)<span class="eq-chev">${U.chevronDown}</span></button>
      <div class="eq-more-panel" id="eq-panel-bottles"${ge?"":" hidden"}><div class="eq-bottles mt8">${De}</div>${oe>2e3?'<p class="hint mt8">Showing the first 2,000 bottles.</p>':""}</div>`:"",Hs=`<div class="eq-panel" id="eq-panel-energy"${ne("energy")}>
      <p class="eq-detail"><strong>≈ ${k(P)} hours</strong> of running a ${s(g.bulbName)}.</p>
      <p class="eq-range">Range: ${k(x)} – ${k(I)} hours</p>
    </div>`,Os=`<div class="eq-panel" id="eq-panel-water"${ne("water")}>
      <p class="eq-detail"><strong>≈ ${k(D)} bottles</strong> of water (${g.bottleMl} mL each).</p>
      <p class="eq-range">Range: ${k(j)} – ${k(oe)} bottles</p>
      <div class="eq-bottles" aria-hidden="true">${Be}</div>
      ${Ps}
    </div>`,Ts=`<div class="eq-panel" id="eq-panel-co2"${ne("co2")}>
      <p class="eq-detail"><strong>≈ ${k(O)} miles</strong> in a ${s(g.carName)}.</p>
      <p class="eq-range">Range: ${k(E)} – ${k(f)} miles</p>
    </div>`,Us=`<div class="eq-panel" id="eq-panel-tokens"${ne("tokens")}>
      <p class="eq-detail"><strong>≈ ${ve(Fe)} copies</strong> of ${s(g.odysseyEdition)}.</p>
      <p class="eq-range">Range: ${Cs(Ms,Ns)} copies</p>
      <p class="eq-range">Words per copy: ${g.odysseyWordsLow.toLocaleString("en-US")} – ${g.odysseyWordsHigh.toLocaleString("en-US")} (mid ${g.odysseyWordsMid.toLocaleString("en-US")})</p>
      <p class="eq-range">Tokens per copy: ≈ ${Math.round(We).toLocaleString("en-US")} – ${Math.round(je).toLocaleString("en-US")} (mid ≈ ${Math.round(Ie).toLocaleString("en-US")})</p>
    </div>`,Ws=`<section class="panel" aria-label="Totals">
    <h2 class="sr-only">Totals</h2>
    <div class="totals">
      <div class="total">
        <div class="t-label"><span class="t-name">Tokens</span>${pe(l)}</div>
        <div class="t-value-row"><span class="t-big"><span class="t-num">${F(le)}</span></span>${te("tokens","Token comparison details")}</div>
        <span class="t-eq">≈ ${ve(Fe)} copies of The Odyssey</span>
        <span class="t-range">in ${F(l.tokens.in)} · out ${F(l.tokens.out)}</span>
        ${Us}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">Energy</span>${ee()}</div>
        <div class="t-value-row"><span class="t-big"><span class="t-num">${r.midNum}</span> <span class="t-unit">${s(r.unit)}</span></span>${te("energy","Energy comparison details")}</div>
        <span class="t-eq">≈ ${k(P)} h of a Philips 8 W LED bulb</span>
        <span class="t-range" data-range-label="${s(h)}">${w(r.range)}</span>
        ${Hs}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">Water</span>${ee()}</div>
        <div class="t-value-row"><span class="t-big"><span class="t-num">${y.midNum}</span> <span class="t-unit">${s(y.unit)}</span></span>${te("water","Water comparison details")}</div>
        <span class="t-eq">≈ ${k(D)} bottles of water</span>
        <span class="t-detail">direct ${R.mid} · indirect ${C.mid}</span>
        <span class="t-range t-range-water" data-range-label="${s(h)}">Range ${w(y.range)}</span>
        ${Os}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">CO2</span>${ee()}</div>
        <div class="t-value-row"><span class="t-big"><span class="t-num">${S.midNum}</span> <span class="t-unit">${s(S.unit)}</span></span>${te("co2","CO2 comparison details")}</div>
        <span class="t-eq">≈ ${k(O)} mi in a 2026 Honda Pilot</span>
        <span class="t-range" data-range-label="${s(h)}">${w(S.range)}</span>
        ${Ts}
      </div>
    </div>
  </section>`,Is=m??Re(t.from,t.to)+1,be=a?`#/regions?result=${encodeURIComponent(a.id)}`:"#/regions",T=[];l.trainingShare&&T.push(v("Training share (optional, not added)",ke(l.trainingShare,"energy"),A("optional","Optional","hollow"))),l.embodied&&T.push(v("Embodied CO2 (optional, not added)",ke(l.embodied,"co2"),A("optional","Optional","hollow"))),T.push(v("Region split",`Likely, <a class="inline-link" href="${be}">view by region</a>`,"")),T.push(v("CO2",`<span title="${s(S.range)}">${S.mid}</span>`)),T.push(v("Indirect water",C.mid)),T.push(v("Direct water",R.mid)),T.push(v("Energy",r.mid));let js=`<section class="panel" aria-label="Reported and estimated">
    <div class="panel-head"><h2 class="section-title">Reported or estimated</h2></div>
    <div class="mve">
      <div>
        <h3>Reported or entered</h3>
        ${v("Tokens in",`<span>${Q(l.tokens.in)}</span> ${pe(l)}`)}
        ${v("Tokens out",`<span>${Q(l.tokens.out)}</span> ${pe(l)}`)}
        ${v("Requests",l.requests.value!=null?Q(l.requests.value)+" "+Ne():"—")}
        ${v("Spend",l.spend.value!=null?Ye(l.spend.value)+" "+Ne():"—")}
        ${v("Days covered",Q(Is))}
      </div>
      <div>
        <h3>Estimated</h3>
        ${T.join("")}
      </div>
    </div>
    ${n.notes&&n.notes.length?`<details class="mt12" ${n.notes.length<=3?"open":""}><summary class="hint" style="cursor:pointer">Engine notes (${n.notes.length})</summary><ul class="notes mt8" aria-label="Engine notes">${n.notes.map(p=>`<li>${ea(p)}</li>`).join("")}</ul></details>`:""}
  </section>`,ye=sa(n),Fs=`<section class="panel" aria-label="Estimate region">
    <div class="panel-head"><h2 class="section-title">Estimate region</h2><a class="btn btn-secondary btn-sm" href="${be}">Open Regions</a></div>
    <p class="region-name" data-estimate-region>${s(ye.name)}</p>
    ${ye.profile?`<p class="hint region-profile" data-estimate-region-profile>${s(ye.profile)}</p>`:""}
  </section>`,Bs=`<section class="panel" aria-label="Model routing" data-model-routing>
    <div class="panel-head"><h2 class="section-title">Model routing</h2></div>
    ${d?`<p class="hint" data-model-region-pair>${s(d.pair||"")}</p>
    <p class="route-line" data-route-line data-model-routing-line>${s(d.line||"")}</p>
    ${d.rangeLabel?`<p class="hint route-range" data-routing-range-label>${s(d.rangeLabel)}</p>`:""}
    ${d.items&&d.items.length>1?`<ul class="route-items mt8">${d.items.map(p=>`<li><span class="route-item-pair">${s(p.pair||"")}</span> <span class="hint">${s(p.line||"")}</span></li>`).join("")}</ul>`:""}`:'<p class="hint" data-model-region-pair>Model routing not recorded for this saved result.</p>'}
  </section>`,As=`<section class="panel" aria-label="By region">
    <div class="panel-head"><h2 class="section-title">By region</h2><a class="btn btn-secondary btn-sm" href="${be}">View all regions</a></div>
  </section>`,Ds=`<div class="mt16">${u.mapMod.renderMapSection(n,X)}</div>`,Gs=Y($(),"exports")?`<section class="panel" aria-label="Export">
    <div class="panel-head"><h2 class="section-title">Export</h2></div>
    <p class="hint">Current result. No keys.</p>
    <div class="export-row mt12">
      <button type="button" class="btn btn-secondary" data-action="export" data-kind="json">${U.download}Export JSON</button>
      <button type="button" class="btn btn-secondary" data-action="export" data-kind="csv">${U.download}Export CSV</button>
    </div>
    <p class="export-status" role="status">${s(o.exportStatus)}</p>
  </section>`:`<section class="panel" aria-label="Export">
    <div class="panel-head"><h2 class="section-title">Export</h2>${Le(Z($(),"exports"))}</div>
    <p class="hint">Current result.</p>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${s(Z($(),"exports").ctaLabel)}</a></p>
  </section>`,Ge=[...new Set((n.byModel||[]).map(p=>p.provider))],Vs=Ge.length?` Provider: ${Ge.map(p=>B(p)).join(", ")}${n.meta&&n.meta.providerMode==="auto"?" (auto)":""}.`:"",zs=`${a?`Saved result from ${a.day}. `:""}${t.from} to ${t.to} · ${i} usage ${i===1?"row":"rows"}.${Vs}`,Ks=p=>J("/kleen/mockup/carbon/sources/#src-"+encodeURIComponent(p)),Ve=p=>`<a class="inline-link" href="${s(Ks(p))}">${s(p)}</a>`,G=n.sourceRoles&&typeof n.sourceRoles=="object"?n.sourceRoles:null,V=p=>Array.isArray(p)&&p.length?p.map(Ve).join(", "):'<span class="dim">Not listed</span>',ze=Array.isArray(n.fallbacks)?n.fallbacks:[],Ke=ze.length?ze.map(p=>`${s(p.field||"Factor")}${p.kind?` (${s(p.kind)})`:""}${p.source?`: ${Ve(p.source)}`:""}`).join("; "):'<span class="dim">None used</span>',_s=`<section class="panel result-sources" aria-label="Result sources" data-result-sources>
    <div class="panel-head"><h2 class="section-title">Sources for this result</h2></div>
    <p class="hint mt8">Routing uses a region profile, not a provider routing report.</p>
    <div class="mt8">${(G?[v("Model energy",V(G.modelEnergy)),v("PUE",V(G.pue)),v("WUE",V(G.wue)),v("Grid carbon",V(G.gridCarbon)),v("Grid water",V(G.gridWater)),v("Fallbacks in use",Ke)]:[v("All source ids",V(n.sources)),v("Fallbacks in use",Ke)]).join("")}</div>
    <p class="hint mt8"><a class="inline-link" href="${J("/kleen/mockup/carbon/sources/")}">View all source rows</a></p>
  </section>`,Ys=`<div class="result-notes mt12">
    <p class="hint"><a class="inline-link" href="${J("/kleen/mockup/method/")}">Method</a></p>
  </div>`,fe=Z($(),"apiKeys"),Js=!a&&!Y($(),"apiKeys")&&xe()?`<section class="panel lock-box" aria-label="Plan provider key limit">
      <div class="title-row"><h2 class="panel-title">Provider keys</h2>${Le(fe)}</div>
      <p class="hint mt8">Saved keys are hidden on ${s(_($()).name)}.</p>
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${fe?s(fe.ctaLabel):"See plans"}</a></p>
    </section>`:"",Qs=Je(o,"r-",ce()),_e=o.period.preset==="custom"&&!Qs.pair.valid,Zs=`<section class="panel" aria-label="Save this estimate">
    <div class="panel-head"><h2 class="section-title">Save this estimate</h2></div>
    <div class="row-actions mt12">
      <button type="button" class="btn btn-primary" data-action="save-result"${_e?' disabled aria-disabled="true"':""}>Save result</button>
    </div>
    <p class="hint mt8" role="status" data-save-note>${s(_e?"Fix the date range before saving.":o.saveNote||"")}</p>
  </section>`;return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p>
      <h1>Results</h1>
      <p class="lead">${s(zs)}</p>
    </div>
    ${a?`<section class="panel saved-banner" aria-label="Saved result"><p class="hint">Viewing a saved result from ${s(a.day)}. <button type="button" class="linkbtn" data-action="close-saved">Back to current calculation</button></p></section>`:""}
    ${Js}
    <section aria-label="Period">${me("r-")}</section>
    ${c.limited?`<section class="panel lock-box" aria-label="Plan history limit"><p class="hint">Free keeps ${_($()).historyDays} days. Showing ${s(t.from)} to ${s(t.to)}. <a href="${ie("Personal")}">Upgrade to Personal</a> <a href="#/billing">See plans</a></p></section>`:""}
    ${Zs}
    ${Fs}
    ${Bs}
    ${Ws}
    ${_s}
    ${Ys}
    ${As}
    ${js}
    ${bs(n)}
    ${Ds}
    ${Ss(n)}
    ${Gs}
  </div>`}return{viewResults:qs,chainPanel:ws,doExport:Rs}}export{ba as createResults};
