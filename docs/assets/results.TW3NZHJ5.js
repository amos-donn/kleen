import{a as Ce}from"./chunk.FLQ2JNXD.js";import{I as ss,J as Ee,K as as,L as ts,k as ke,m as Je,n as Qe,o as Ze,p as Xe,y as es,z as Re}from"./chunk.ARPC3FWA.js";import{a as Ge}from"./chunk.3BHV7IKO.js";import{a as _e,d as Ye}from"./chunk.32ILYB4T.js";import{H as Y,I as Se,J as Ke,K as Ve,t as z,y as K,z as ze}from"./chunk.RJUVREWP.js";import{d as j}from"./chunk.4C2DYMQE.js";import{a as s,d as g,e as be,f as ye,g as B,h as _,i as G,j as Ae,k as fe,m as we}from"./chunk.7UU5SSWB.js";import{a as Fe,b as oe}from"./chunk.RRHUPC23.js";var le=u=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${u}</svg>`,U={download:le('<path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/>'),external:le('<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),chevronDown:le('<path d="m6 9 6 6 6-6"/>'),chevronUp:le('<path d="m6 15 6-6 6 6"/>')};function As(u){let l=u&&u.region;if(l&&l.mode==="selected"){let $=l.name||l.code||"Region",V=l.line||"",J=/\(([^)]+)\)/.exec(V),D=J?J[1].trim():"";return!D&&l.site&&(D=`${l.site}, ${l.code||""} profile`.replace(",  profile"," profile").trim()),{name:$,profile:D}}return{name:"No region selected",profile:"Kleen uses the default provider routing split."}}function Gs(u){return Je(u)}function oa(u){let{state:l,getAccount:$,engine:V,mapUi:J,pill:D,tokenPill:re,confPill:ie,estimatedPill:Q,measuredPill:Le,gradeOf:ns,hasAnySource:os,hasStoredKeyData:qe,periodBar:ce,placeText:de,hasCoords:Z,userRegionLabel:ls,siteWaterInfo:rs,siteEnergyInfo:is,factorValueHtml:X,providerChainHtml:cs,buildRows:pe,countSourceRows:ds,rangeMathText:zs}=u;function S(e,a,t=""){return`<div class="kv"><span class="k">${e}${t}</span><span class="v">${a}</span></div>`}function ps(e){let a=l.breakdown,t,i;a==="provider"?(t=[...e.byProvider].sort((c,o)=>o.tokens-c.tokens),i=c=>j(c.provider)):a==="month"?(t=[...e.byMonth].sort((c,o)=>c.month<o.month?1:-1),i=c=>c.month):(t=[...e.byModel].sort((c,o)=>o.tokens-c.tokens),i=c=>c.model);let n=t.map(c=>{let o=g(c.energy,"energy"),d=g(c.water,"water"),m=g(c.co2,"co2");return`<tr>
      <td><span class="model-name">${s(i(c))}</span>${a==="model"?`<span class="sub hide-mid">${s(j(c.provider))}</span>`:""}</td>
      <td class="r num">${B(c.tokens)}</td>
      <td class="r num">${o.mid}<span class="range">${o.rangeNum} ${o.unit}</span></td>
      <td class="r num">${d.mid}<span class="range">${d.rangeNum} ${d.unit}</span></td>
      <td class="r num">${m.mid}<span class="range">${m.rangeNum} ${m.unit}</span></td>
    </tr>`}).join(""),p=t.map(c=>{let o=g(c.energy,"energy"),d=g(c.water,"water"),m=g(c.co2,"co2");return`<div class="card-sm">
      <div class="c-top"><span class="c-name">${s(i(c))}</span><span class="num muted">${B(c.tokens)} tok</span></div>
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
      <div class="cards-sm">${p}</div>
    </div>`}
  </section>`}function us(e){let a=String(e||""),t=a.match(/^(FY\d+|\d{4})/),i=a.match(/source:\s*(https?:\/\/[^\s;]+)/);return{year:t?t[1]:"",url:i?i[1]:""}}function ms(e){if(!e)return"not published";let a=us(e.wueNote),t=e.pue==null?"not published":`${s(ye(e.pue))}${e.pueYear?` (${s(String(e.pueYear))})`:""}`,i=e.wue==null?"not published":`${s(ye(e.wue))}${a.year?` (${s(a.year)})`:""}`,n=e.pue!=null&&e.pueSource?` · <a class="inline-link" href="${s(e.pueSource)}" target="_blank" rel="noopener noreferrer">PUE source</a>`:"",p=e.wue!=null&&a.url?` · <a class="inline-link" href="${s(a.url)}" target="_blank" rel="noopener noreferrer">WUE source</a>`:"";return`${s(e.name)} (facility operator) · PUE ${t}${n} · WUE ${i}${p}`}function hs(e,a,t){let i=l.sources||{},n=e.profile&&e.profile.pue?X(e.profile.pue):"not published",p=e.profile&&e.profile.wue?X(e.profile.wue):"not published",c=e.profile&&e.profile.gridCarbon?X(e.profile.gridCarbon,"g/kWh"):"not published",o=e.profile&&e.profile.gridWater?X(e.profile.gridWater,"L/kWh"):"not published",d=ms(e.sourcedProvider||null),m=rs(e.siteWater),f=is(e.siteEnergy),r=m?`<span title="${s(m.title)}">${s(m.label)}</span> (${s(m.meta)})`:'<span class="dim">not published</span>',b=f?`${s(f.label)} (${s(f.meta)})`:'<span class="dim">not published</span>',k=cs(),R=Z()&&l.locResolved&&(ls(l.locResolved)||de())||e.areaLabel||e.paths[0]&&e.paths[0].area&&e.paths[0].area.label||de()||"Unknown area",C=l.location.source==="gps"?"browser location":l.location.source==="pin"?"map pin":l.location.area?"area set":"",M=g(e.energy,"energy"),P=g(e.water,"water"),N=g(e.co2,"co2"),W=e.paths.map(y=>`<div class="path-row">
      <span class="pm">${s(y.model)}</span>
      <span class="pa">${s(y.area.label)}</span>
      <span class="ps">${G(y.share)}</span>
      <span class="pc">${g(y.co2,"co2").mid}</span>
    </div>`).join(""),H=e.sources.map(y=>{let I=i[y.id]||{},F=I.url?` href="${s(I.url)}"`:"";return`<div class="src-item">${U.external}<a${F} target="_blank" rel="noopener noreferrer">${s(I.publisher||y.publisher||"")} — ${s(I.title||y.label)} — ${s(I.date||y.date||"")}</a></div>`}).join(""),E=a.centers.length>1?`<p class="chain-note">This pin groups ${a.centers.length} centers: ${s(a.centers.map(y=>y.name).join(", "))}. Showing ${s(e.name)}.</p>`:"",O=`${B(e.tokens.mid)} tokens`;return`<section class="chain-panel" aria-live="polite" aria-label="Selected data center">
    <div class="chain-head">
      <div>
        <h3>${s(e.name)}</h3>
        <span class="sub">${s(e.operator)} · ${s(e.region||e.country)} · ${s(e.country)}</span>
      </div>
      ${ie(e.confidence)}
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
        <div class="chain-line"><span class="cl">Yearly</span><span class="cv">CO2 not published · PUE ${n} · WUE ${p}</span></div>
        <div class="chain-line"><span class="cl">Operator PUE/WUE</span><span class="cv">${d}</span></div>
        <div class="chain-line"><span class="cl">Grid</span><span class="cv">carbon ${c} · water ${o}</span></div>
        <div class="chain-line"><span class="cl">÷</span><span class="cv">requests served per year: not published</span></div>
        <div class="chain-line"><span class="cl">=</span><span class="cv">per request: not published</span></div>
      </div>
    </div>
    <div class="chain-block">
      <h4>This period</h4>
      <div class="period-grid">
        <div class="pk"><span class="k">Share of tokens ${Q()}</span><span class="v"><span class="mid">${G(e.share)}</span></span></div>
        <div class="pk"><span class="k">Tokens</span><span class="v"><span class="mid">${O}</span></span></div>
        <div class="pk"><span class="k">Energy</span><span class="v"><span class="mid">${M.mid}</span><span class="rng">${M.range}</span></span></div>
        <div class="pk"><span class="k">Water</span><span class="v"><span class="mid">${P.mid}</span><span class="rng">${P.range}</span></span></div>
        <div class="pk"><span class="k">CO2</span><span class="v"><span class="mid">${N.mid}</span><span class="rng">${N.range}</span></span></div>
      </div>
    </div>
    <div class="chain-block">
      <h4>Paths in this pin</h4>
      <div class="paths">${W}</div>
    </div>
    <div class="chain-block">
      <h4>Sources</h4>
      <div class="src-list">${H||'<span class="hint">No sources listed.</span>'}</div>
    </div>
  </section>`}let Me={model:e=>`${e.model} ${e.provider}`.toLowerCase(),area:e=>(e.area.label||"").toLowerCase(),region:e=>(e.region.name||"").toLowerCase(),center:e=>(e.center.name||"").toLowerCase(),share:e=>e.share,energy:e=>e.energy.mid,water:e=>e.water.mid,co2:e=>e.co2.mid,confidence:e=>({low:0,medium:1,high:2})[ns(e)]??0};function xe(e){let a=[];e.assumedShare&&a.push({kind:"assumed",field:"Share",from:"OpenRouter host share"});for(let d of e.tags||[])a.push(d);if(!a.length)return"";let t=d=>d.kind==="proxy"?"Proxy":d.kind==="fallback"?"Fallback":"Assumed",i=d=>`${t(d)} ${d.field}: ${d.from}`,n=d=>{let m=d.kind==="assumed"?d.from:`${d.field}: ${d.from}`;return`<span class="tagline"><span class="pill pill-optional tag-pill">${t(d)}</span><span class="from-name">${s(m)}</span></span>`},p=a.slice(0,2),c=a.slice(2),o=c.length?`<span class="tagline dim" title="${s(c.map(i).join("; "))}">+${c.length} more</span>`:"";return`<span class="row-tags">${p.map(n).join("")}${o}</span>`}function $s(e){let{key:a,dir:t}=l.sort,i=Me[a]||Me.energy,n=t==="asc"?1:-1,p=l.groupBy,c=o=>p==="center"?`${o.center.name}|${o.center.id}`:`${o.model}|${o.provider}`;return[...e].sort((o,d)=>{let m=c(o),f=c(d);if(m!==f)return m<f?-1:1;let r=i(o),b=i(d);return r<b?-n:r>b?n:0})}function vs(e){let a=$s(e.grid),t=l.isWide,i=l.groupBy,n=r=>l.selectedCenter===r.center.id,p=new Set(e.grid.map(r=>r.center.id)).size,c=(r,b,k=!1)=>{let R=l.sort.key===r,C=R&&l.sort.dir==="asc"?U.chevronUp:U.chevronDown;return`<button type="button" class="sortbtn" data-action="sort" data-key="${r}" aria-pressed="${R}" aria-label="Sort by ${s(b)}">${s(b)}${C}</button>`},o=`<tr>
    <th scope="col">${c("model","Model")}</th>
    <th scope="col">${c("area","Area")}</th>
    <th scope="col">${c("region","Region")}</th>
    <th scope="col">${c("center","Data center")}</th>
    <th scope="col" class="r">${c("share","Share")}</th>
    <th scope="col" class="r">${c("energy","Energy")}</th>
    <th scope="col" class="r">${c("water","Water")}</th>
    <th scope="col" class="r">${c("co2","CO2")}</th>
    <th scope="col">${c("confidence","Confidence")}</th>
  </tr>`,d=null,m=[],f=[];for(let r of a){let b=i==="center"?`${r.center.name} · ${r.center.operator}`:`${r.model} · ${j(r.provider)}`;b!==d&&(d=b,m.push(`<tr class="group-row"><td colspan="9">${s(b)}</td></tr>`),f.push(`<div class="group-head">${s(b)}</div>`));let k=g(r.energy,"energy"),R=g(r.water,"water"),C=g(r.co2,"co2"),M=`rg-${r.model}-${r.provider}-${r.center.id}`,P=n(r);m.push(`<tr class="route-row${P?" is-selected":""}" data-action="select-center" data-center="${s(r.center.id)}">
      <td><button type="button" class="row-btn" data-action="select-center" data-center="${s(r.center.id)}" data-focus="${s(M)}" aria-pressed="${P?"true":"false"}" aria-label="${s(`${r.model}, ${r.host?r.host+" via ":""}${r.center.name}, ${G(r.share)} of tokens, confidence ${Ge}`)}"><span class="model-name">${s(r.model)}</span></button><span class="sub hide-mid">${s(j(r.provider))}${r.host?` · ${s(r.host)}`:""}</span></td>
      <td>${s(r.area.label)}</td>
      <td>${s(r.region.name)}</td>
      <td>${s(r.center.name)}<span class="sub hide-mid">${s(r.center.operator)}</span></td>
      <td class="r num">${G(r.share)}</td>
      <td class="r num">${k.mid}<span class="range">${k.rangeNum} ${k.unit}</span></td>
      <td class="r num">${R.mid}<span class="range">${R.rangeNum} ${R.unit}</span></td>
      <td class="r num">${C.mid}<span class="range">${C.rangeNum} ${C.unit}</span></td>
      <td>${ie(r.confidence)}${xe(r)}</td>
    </tr>`);let N=E=>String(E||"").trim().toLowerCase().replace(/\s+/g," "),W=[];for(let E of[r.area.label,r.region.name,r.center.name])!E||W.some(O=>N(O)===N(E))||W.push(E);let H=[j(r.provider),r.host||""].filter(Boolean).filter((E,O,y)=>y.indexOf(E)===O).join(" · ");f.push(`<button type="button" class="route-card" data-action="select-center" data-center="${s(r.center.id)}" data-focus="${s(M)}" aria-pressed="${P?"true":"false"}">
      <span class="rc-top"><span class="rc-model">${s(r.model)}</span>${ie(r.confidence)}</span>
      <span class="rc-path">${s(W.join(" → "))}</span>
      ${H?`<span class="rc-meta">${s(H)}</span>`:""}
      <span class="rc-nums"><span><span class="lbl">Share </span>${G(r.share)}</span><span><span class="lbl">CO2 </span>${C.mid}</span><span><span class="lbl">Water </span>${R.mid}</span></span>
      ${xe(r)}
    </button>`)}return`<section class="panel" aria-label="Every route">
    <div class="panel-head">
      <div>
        <h2 class="section-title">Every route</h2>
        <p class="hint mt8">${e.grid.length} rows · ${p} data centers</p>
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
        <thead>${o}</thead>
        <tbody>${m.join("")}</tbody>
      </table>
      <div class="rg-cards">${f.join("")}</div>
    </div>
  </section>`}function gs(e){if(!K($(),"exports")){l.exportStatus=ze($())?`Exports are locked. Your last export is available on Billing until ${new Date($().exportGraceUntil).toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric"})}.`:Y($(),"exports").text,u.render({keepFocus:!0});return}if(!u.getCurrentResult())return;let a=u.getCurrentExport()||{result:u.getCurrentResult(),range:u.periodRange(),daysCovered:null,savedId:l.openResultId||null},t="",i="",n="";e==="json"?(t=Ee(a,"json"),i=JSON.stringify(as(a),null,2),n="application/json"):(t=Ee(a,"csv"),i=ts(a),n="text/csv;charset=utf-8"),u.download(t,i,n),ss({name:t,text:i,mime:n,at:new Date().toISOString()}),l.exportStatus=`Saved ${t}.`;let p=Qe();Xe(p,{kind:"export",title:`Export ready · ${t}`,text:`Saved ${t} to your downloads. ${Gs(a.result)}`}),Ze(p),u.render({keepFocus:!0,focusSel:`[data-action="export"][data-kind="${e}"]`})}let v={bottleMl:500,bulbName:"Philips LED Filament Bulb Clear 60W A19 (8 W)",bulbW:8,carName:"2026 Honda Pilot Sport 2WD",carMpg:22,co2PerGal:8887,odysseyEdition:"The Odyssey, Samuel Butler translation (Project Gutenberg eBook #1727)",odysseyWordsLow:117384,odysseyWordsMid:126689,odysseyWordsHigh:129435,odysseyTpwLow:1.29,odysseyTpwMid:1.33,odysseyTpwHigh:1.39};function w(e){return Number.isFinite(e)?e>=100?Math.round(e).toLocaleString("en-US"):e>=10?Number(e.toFixed(1)).toLocaleString("en-US"):Number(e.toFixed(2)).toLocaleString("en-US"):"—"}function ue(e){return Number.isFinite(e)?e>=100?Math.round(e).toLocaleString("en-US"):e>=10?Number(e.toFixed(1)).toLocaleString("en-US"):e>=.01?Number(e.toFixed(2)).toLocaleString("en-US"):e>=.001?Number(e.toFixed(3)).toLocaleString("en-US"):e>0?"<0.001":"0":"—"}function bs(e,a){if(a>0&&a<.001)return"under 0.001";let t=i=>i>0&&i<.1?i.toFixed(3):ue(i);return`${t(e)} – ${t(a)}`}function Pe(e){let a=Math.max(0,Math.min(1,e)),t=26,n=a*16.5;return`<svg class="bottle" viewBox="0 0 12 28" aria-hidden="true"><path class="b-outline" d="M4 1h4v3.2c0 .8.4 1.3 1 1.9 1 1 1.4 2 1.4 3.4V24a2 2 0 0 1-2 2H3.6a2 2 0 0 1-2-2V9.5c0-1.4.5-2.4 1.4-3.4.6-.6 1-1.1 1-1.9V1Z"/>${a<=0?"":`<rect class="b-fill" x="2.7" y="${(t-n).toFixed(2)}" width="6.6" height="${n.toFixed(2)}" rx="1"/>`}</svg>`}function ee(e,a){let t=!!l.eqOpen[e];return`<button type="button" class="eq-toggle" data-action="toggle-eq" data-eq="${s(e)}" data-focus="eq-toggle-${s(e)}" aria-expanded="${t?"true":"false"}" aria-pressed="${t?"true":"false"}" aria-controls="eq-panel-${s(e)}" aria-label="${s(a)}">${U.chevronDown}</button>`}function se(e){return l.eqOpen[e]?"":" hidden"}let Ks={bulb:"https://www.usa.lighting.philips.com/consumer/p/led-filament-bulb-clear-60w-a19-e26/046677573478/specifications",car:"https://www.fueleconomy.gov/feg/noframes/50113.shtml",bottle:"https://www.zephyrhillswater.com/products/spring-water/500-ml-bottled-water",odyssey:"https://www.gutenberg.org/ebooks/1727",odysseyText:"https://www.gutenberg.org/cache/epub/1727/pg1727.txt",openaiTokenizer:"https://developers.openai.com/api/docs/tokenizer",finxterTokenizer:"https://blog.finxter.com/openai-tokenizer/"};async function ys(){let e=os(),a=K($(),"apiKeys"),t=z($()).name,i='<div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">Usage from your AI requests.</p></div>';if(!e){if(!a){let p=qe()?`<p class="hint mt8">Provider keys are hidden on ${s(t)}. <a class="inline-link" href="${oe("Personal")}">See plans</a></p>`:"";return`<div class="stack">
        ${i}
        <section class="panel empty-state" aria-label="No results">
          <h2 class="panel-title">No results yet.</h2>
          ${p}
          <p class="mt16"><button type="button" class="btn btn-primary" data-action="goto-manual">Enter tokens by hand</button></p>
        </section>
        ${await Ce(u.engine,{title:"Example saved result"})}
      </div>`}return`<div class="stack">
      ${i}
      <section class="panel empty-state" aria-label="No results">
        <h2 class="panel-title">No results yet.</h2>
        <p class="mt16"><a class="btn btn-primary" href="#/">Go to Connect</a></p>
      </section>
      ${await Ce(u.engine,{title:"Example saved result"})}
    </div>`}return`<div class="stack">
    ${i}
    <section aria-label="Period">${ce("r-")}</section>
    <section class="panel empty-state">
      <h2 class="panel-title">No usage found for this period.</h2>
      <p class="hint mt8">Try a longer period.</p>
      <p class="mt16"><button type="button" class="btn btn-secondary" data-action="set-period" data-value="all">Use all dates</button></p>
    </section>
  </div>`}function fs(){let e=null,a=null;for(let t of Object.keys(l.usage)){let i=l.usage[t];for(let n of i&&i.rows||[])n.day&&((!e||n.day<e)&&(e=n.day),(!a||n.day>a)&&(a=n.day))}for(let t of l.manual)ke(t).valid&&(t.from&&(!e||t.from<e)&&(e=t.from),t.to&&(!a||t.to>a)&&(a=t.to));return{oldest:e,newest:a}}function Ne(e){let a=z($()),t=a.historyDays||30,i=fs(),n=Se($()),p=fe(),c=a.name==="Free"?`Free keeps ${t} days of history.`:`${a.name} keeps ${t} days of history.`,d=!!(e&&e.to&&n&&e.to<n)?`Selected period ends ${s(e.to)}.`:`Usage is older than the ${t} day window.`;return`<div class="stack">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">Usage from your AI requests.</p></div>
    <section aria-label="Period">${ce("r-")}</section>
    <section class="panel empty-state" aria-label="Plan history limit">
      <h2 class="panel-title">History on ${s(a.name)}</h2>
      <p class="hint mt8">${s(c)} ${d}</p>
      <p class="mt16"><a class="btn btn-primary" href="${oe("Personal")}">Upgrade to Personal</a></p>
    </section>
  </div>`}function He(e,a,t){u.setCurrentResult(null),u.setCurrentExport(null);let i=e.nearest||e.routing&&e.routing.nearest||null,n=e.pair||e.routing&&e.routing.pair||"",p=e.reason==="region-no-data"||e.noEstimate===!0,c=e.line||(p?"No estimate for this location.":"This model is not served in the selected region."),o=e.routing&&e.routing.line||c,d=p?"No estimate":"Model not served in this region",m=p?`Switch to nearest region with data: ${i?i.name:""}`:`Switch region to ${i?i.name:""}`;return`<div class="stack">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">${s(a.from)} to ${s(a.to)}.</p></div>
    ${t?`<section class="panel saved-banner" aria-label="Saved result"><p class="hint">Viewing a saved result from ${s(t.day)}. <button type="button" class="linkbtn" data-action="close-saved">Back to current calculation</button></p></section>`:""}
    <section class="panel route-blocked" aria-label="${s(d)}" data-model-unavailable data-model-routing="${s(o)}">
      <div class="panel-head"><h2 class="section-title">${s(d)}</h2></div>
      <p class="route-blocked-line" role="status" data-route-line data-model-routing-line>${s(c)}</p>
      <p class="hint" data-route-pair data-model-region-pair>${s(n)}</p>
      ${i?`<div class="row-actions mt12"><button type="button" class="btn btn-primary" data-action="switch-model-region" data-code="${s(i.code)}" data-name="${s(i.name)}" data-model-id="${s(e.modelId||"")}">${s(m)}</button></div>`:""}
    </section>
  </div>`}async function ws(e){l.locProvider=null,u.setCurrentExport(null);let a=null;if(l.openResultId){let h=l.openResultId;a=Ve($(),_e()).find(A=>A.id===h)||null,a||(l.openResultId=null)}let t,i,n,p=null,c={limited:!1};if(a)n=a.result,t=a.range,i=a.rowCount||0,p=a.daysCovered!=null?a.daysCovered:a.period&&a.period.daysCovered!=null?a.period.daysCovered:null,p==null&&(p=we(t.from,t.to)+1),u.setCurrentResult(n);else{let h=u.periodRange();t=Ke($(),h.from,h.to),c={limited:t.limited};let L=z($()),A=pe(t);if(A.length===0){if(c.limited&&L.historyDays)return Ne(t);if(pe({from:"0000-01-01",to:"9999-12-31"}).length>0&&L.historyDays){let ge=Se($());if((ge?pe({from:ge,to:fe()}):[]).length===0)return Ne(t)}return await ys()}i=ds(t);let ne=K($(),"apiKeys")?Object.values(l.usage).flatMap(q=>q&&q.rows||[]):[];p=Ye(t,l.manual.filter(q=>ke(q).valid),ne);let x=l.location.area?l.areas.find(q=>q.id===l.location.area):null;try{n=await V.estimate({rows:A,period:{from:t.from,to:t.to},context:{region:l.location.country||null,accountCountry:l.location.country||null,area:x?x.id:null,areaLabel:de()||(x?x.site:l.location.country?`${l.location.country} (no area set)`:null),lat:Z()?l.location.lat:null,lon:Z()?l.location.lon:null,locationSource:l.location.source||null}})}catch{return`<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1></div><section class="panel"><p class="err" role="alert">${typeof navigator<"u"&&navigator.onLine===!1?"Kleen could not load the estimate data while this browser is offline. Check your connection, then try again.":"Kleen could not build the estimate from these rows. Check the data and try again."}</p><p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="retry-route">Retry</button><a class="btn btn-secondary" href="#/">Open Connect</a></p></section></div>`}if(e!==u.getRenderSeq())return null;if(n&&n.unavailable)return He(n,t,a);u.setCurrentResult(n)}if(e!==u.getRenderSeq())return null;if(n&&n.unavailable)return He(n,t,a);if(u.setCurrentResult(n),u.setCurrentExport({result:n,range:{from:t.from,to:t.to},rowCount:i,daysCovered:p,savedId:a?a.id:null}),!l.sources||Object.keys(l.sources).length===0)try{l.sources=await V.getSources()}catch{}if(l.locProvider=null,Z()){let h=[...n.grid].sort((x,q)=>q.energy.mid-x.energy.mid),L=l.selectedCenter?h.find(x=>x.center.id===l.selectedCenter):null;L||(L=h[0]||null);let A=L?L.provider:"auto",ne=L?L.model:a&&a.models&&a.models[0]||n.byModel[0]&&n.byModel[0].model;if(ne)try{l.locProvider=await V.resolveProviderLocation({lat:l.location.lat,lon:l.location.lon,provider:A,model:ne})}catch{l.locProvider=null}}if(e!==u.getRenderSeq())return null;let o=n.totals,d=es(n.routing||null),m=d&&d.vendorAverage?d.rangeLabel||"Vendor-average range":"",f=h=>m?`<span class="t-range-label">${s(m)}:</span> ${h}`:h,r=g(o.energy,"energy"),b=g(o.water.total,"water"),k=g(o.co2,"co2"),R=g(o.water.direct,"water"),C=g(o.water.indirect,"water"),M=v.bulbW/1e3,P=o.energy.low/M,N=o.energy.mid/M,W=o.energy.high/M,H=v.co2PerGal/v.carMpg,E=o.co2.low/H,O=o.co2.mid/H,y=o.co2.high/H,I=o.water.total.low/v.bottleMl*1e3,F=o.water.total.mid/v.bottleMl*1e3,ae=o.water.total.high/v.bottleMl*1e3,te=o.tokens.in+o.tokens.out,Oe=v.odysseyWordsLow*v.odysseyTpwLow,Te=v.odysseyWordsMid*v.odysseyTpwMid,Ue=v.odysseyWordsHigh*v.odysseyTpwHigh,ks=te/Ue,We=te/Te,Ss=te/Oe,Rs=Math.min(5,Math.ceil(F)),Ie="";for(let h=0;h<Rs;h++)Ie+=Pe(F-h);let Be=Math.min(2e3,Math.ceil(ae)),je="";for(let h=0;h<Be;h++)je+=Pe(1);let me=!!l.eqOpen.bottles,Cs=ae>5?`<button type="button" class="eq-more-toggle" data-action="toggle-eq" data-eq="bottles" data-focus="eq-toggle-bottles" aria-expanded="${me?"true":"false"}" aria-pressed="${me?"true":"false"}" aria-controls="eq-panel-bottles">Show every bottle (${w(Be)} at most use)<span class="eq-chev">${U.chevronDown}</span></button>
      <div class="eq-more-panel" id="eq-panel-bottles"${me?"":" hidden"}><div class="eq-bottles mt8">${je}</div>${ae>2e3?'<p class="hint mt8">Showing the first 2,000 bottles.</p>':""}</div>`:"",Es=`<div class="eq-panel" id="eq-panel-energy"${se("energy")}>
      <p class="eq-detail"><strong>≈ ${w(N)} hours</strong> of running a ${s(v.bulbName)}.</p>
      <p class="eq-range">Range: ${w(P)} – ${w(W)} hours</p>
    </div>`,Ls=`<div class="eq-panel" id="eq-panel-water"${se("water")}>
      <p class="eq-detail"><strong>≈ ${w(F)} bottles</strong> of water (${v.bottleMl} mL each).</p>
      <p class="eq-range">Range: ${w(I)} – ${w(ae)} bottles</p>
      <div class="eq-bottles" aria-hidden="true">${Ie}</div>
      ${Cs}
    </div>`,qs=`<div class="eq-panel" id="eq-panel-co2"${se("co2")}>
      <p class="eq-detail"><strong>≈ ${w(O)} miles</strong> in a ${s(v.carName)}.</p>
      <p class="eq-range">Range: ${w(E)} – ${w(y)} miles</p>
    </div>`,Ms=`<div class="eq-panel" id="eq-panel-tokens"${se("tokens")}>
      <p class="eq-detail"><strong>≈ ${ue(We)} copies</strong> of ${s(v.odysseyEdition)}.</p>
      <p class="eq-range">Range: ${bs(ks,Ss)} copies</p>
      <p class="eq-range">Words per copy: ${v.odysseyWordsLow.toLocaleString("en-US")} – ${v.odysseyWordsHigh.toLocaleString("en-US")} (mid ${v.odysseyWordsMid.toLocaleString("en-US")})</p>
      <p class="eq-range">Tokens per copy: ≈ ${Math.round(Oe).toLocaleString("en-US")} – ${Math.round(Ue).toLocaleString("en-US")} (mid ≈ ${Math.round(Te).toLocaleString("en-US")})</p>
    </div>`,xs=`<section class="panel" aria-label="Totals">
    <h2 class="sr-only">Totals</h2>
    <div class="totals">
      <div class="total">
        <div class="t-label"><span class="t-name">Tokens</span>${re(o)}</div>
        <div class="t-value-row"><span class="t-big"><span class="t-num">${B(te)}</span></span>${ee("tokens","Token comparison details")}</div>
        <span class="t-eq">≈ ${ue(We)} copies of The Odyssey</span>
        <span class="t-range">in ${B(o.tokens.in)} · out ${B(o.tokens.out)}</span>
        ${Ms}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">Energy</span>${Q()}</div>
        <div class="t-value-row"><span class="t-big"><span class="t-num">${r.midNum}</span> <span class="t-unit">${s(r.unit)}</span></span>${ee("energy","Energy comparison details")}</div>
        <span class="t-eq">≈ ${w(N)} h of a Philips 8 W LED bulb</span>
        <span class="t-range" data-range-label="${s(m)}">${f(r.range)}</span>
        ${Es}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">Water</span>${Q()}</div>
        <div class="t-value-row"><span class="t-big"><span class="t-num">${b.midNum}</span> <span class="t-unit">${s(b.unit)}</span></span>${ee("water","Water comparison details")}</div>
        <span class="t-eq">≈ ${w(F)} bottles of water</span>
        <span class="t-detail">direct ${R.mid} · indirect ${C.mid}</span>
        <span class="t-range t-range-water" data-range-label="${s(m)}">Range ${f(b.range)}</span>
        ${Ls}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">CO2</span>${Q()}</div>
        <div class="t-value-row"><span class="t-big"><span class="t-num">${k.midNum}</span> <span class="t-unit">${s(k.unit)}</span></span>${ee("co2","CO2 comparison details")}</div>
        <span class="t-eq">≈ ${w(O)} mi in a 2026 Honda Pilot</span>
        <span class="t-range" data-range-label="${s(m)}">${f(k.range)}</span>
        ${qs}
      </div>
    </div>
  </section>`,Ps=p??we(t.from,t.to)+1,he=a?`#/regions?result=${encodeURIComponent(a.id)}`:"#/regions",T=[];o.trainingShare&&T.push(S("Training share (optional, not added)",be(o.trainingShare,"energy"),D("optional","Optional","hollow"))),o.embodied&&T.push(S("Embodied CO2 (optional, not added)",be(o.embodied,"co2"),D("optional","Optional","hollow"))),T.push(S("Region split",`Likely, <a class="inline-link" href="${he}">view by region</a>`,"")),T.push(S("CO2",`<span title="${s(k.range)}">${k.mid}</span>`)),T.push(S("Indirect water",C.mid)),T.push(S("Direct water",R.mid)),T.push(S("Energy",r.mid));let Ns=`<section class="panel" aria-label="Reported and estimated">
    <div class="panel-head"><h2 class="section-title">Reported or estimated</h2></div>
    <div class="mve">
      <div>
        <h3>Reported or entered</h3>
        ${S("Tokens in",`<span>${_(o.tokens.in)}</span> ${re(o)}`)}
        ${S("Tokens out",`<span>${_(o.tokens.out)}</span> ${re(o)}`)}
        ${S("Requests",o.requests.value!=null?_(o.requests.value)+" "+Le():"—")}
        ${S("Spend",o.spend.value!=null?Ae(o.spend.value)+" "+Le():"—")}
        ${S("Days covered",_(Ps))}
      </div>
      <div>
        <h3>Estimated</h3>
        ${T.join("")}
      </div>
    </div>
    ${n.notes&&n.notes.length?`<details class="mt12" ${n.notes.length<=3?"open":""}><summary class="hint" style="cursor:pointer">Engine notes (${n.notes.length})</summary><ul class="notes mt8" aria-label="Engine notes">${n.notes.map(h=>`<li>${s(h)}</li>`).join("")}</ul></details>`:""}
  </section>`,$e=As(n),Hs=`<section class="panel" aria-label="Estimate region">
    <div class="panel-head"><h2 class="section-title">Estimate region</h2><a class="btn btn-secondary btn-sm" href="${he}">Open Regions</a></div>
    <p class="region-name" data-estimate-region>${s($e.name)}</p>
    ${$e.profile?`<p class="hint region-profile" data-estimate-region-profile>${s($e.profile)}</p>`:""}
  </section>`,Os=`<section class="panel" aria-label="Model routing" data-model-routing>
    <div class="panel-head"><h2 class="section-title">Model routing</h2></div>
    ${d?`<p class="hint" data-model-region-pair>${s(d.pair||"")}</p>
    <p class="route-line" data-route-line data-model-routing-line>${s(d.line||"")}</p>
    ${d.rangeLabel?`<p class="hint route-range" data-routing-range-label>${s(d.rangeLabel)}</p>`:""}
    ${d.items&&d.items.length>1?`<ul class="route-items mt8">${d.items.map(h=>`<li><span class="route-item-pair">${s(h.pair||"")}</span> <span class="hint">${s(h.line||"")}</span></li>`).join("")}</ul>`:""}`:'<p class="hint" data-model-region-pair>Model routing not recorded for this saved result.</p>'}
  </section>`,Ts=`<section class="panel" aria-label="By region">
    <div class="panel-head"><h2 class="section-title">By region</h2><a class="btn btn-secondary btn-sm" href="${he}">View all regions</a></div>
  </section>`,Us=`<div class="mt16">${u.mapMod.renderMapSection(n,J)}</div>`,Ws=K($(),"exports")?`<section class="panel" aria-label="Export">
    <div class="panel-head"><h2 class="section-title">Export</h2></div>
    <p class="hint">Current result. No keys.</p>
    <div class="export-row mt12">
      <button type="button" class="btn btn-secondary" data-action="export" data-kind="json">${U.download}Export JSON</button>
      <button type="button" class="btn btn-secondary" data-action="export" data-kind="csv">${U.download}Export CSV</button>
    </div>
    <p class="export-status" role="status">${s(l.exportStatus)}</p>
  </section>`:`<section class="panel" aria-label="Export">
    <div class="panel-head"><h2 class="section-title">Export</h2>${Re(Y($(),"exports"))}</div>
    <p class="hint">Current result.</p>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${s(Y($(),"exports").ctaLabel)}</a></p>
  </section>`,De=[...new Set((n.byModel||[]).map(h=>h.provider))],Is=De.length?` Provider: ${De.map(h=>j(h)).join(", ")}${n.meta&&n.meta.providerMode==="auto"?" (auto)":""}.`:"",Bs=`${a?`Saved result from ${a.day}. `:""}${t.from} to ${t.to} · ${i} usage ${i===1?"row":"rows"}.${Is}`,js=`<div class="result-notes mt12">
    <p class="hint"><a class="inline-link" href="${Fe("/kleen/mockup/method/")}">Method</a></p>
  </div>`,ve=Y($(),"apiKeys"),Ds=!a&&!K($(),"apiKeys")&&qe()?`<section class="panel lock-box" aria-label="Plan provider key limit">
      <div class="title-row"><h2 class="panel-title">Provider keys</h2>${Re(ve)}</div>
      <p class="hint mt8">Saved keys are hidden on ${s(z($()).name)}.</p>
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${ve?s(ve.ctaLabel):"See plans"}</a></p>
    </section>`:"",Fs=`<section class="panel" aria-label="Save this estimate">
    <div class="panel-head"><h2 class="section-title">Save this estimate</h2></div>
    <div class="row-actions mt12">
      <button type="button" class="btn btn-primary" data-action="save-result">Save result</button>
    </div>
    <p class="hint mt8" role="status" data-save-note>${s(l.saveNote||"")}</p>
  </section>`;return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p>
      <h1>Results</h1>
      <p class="lead">${s(Bs)}</p>
    </div>
    ${a?`<section class="panel saved-banner" aria-label="Saved result"><p class="hint">Viewing a saved result from ${s(a.day)}. <button type="button" class="linkbtn" data-action="close-saved">Back to current calculation</button></p></section>`:""}
    ${Ds}
    <section aria-label="Period">${ce("r-")}</section>
    ${c.limited?`<section class="panel lock-box" aria-label="Plan history limit"><p class="hint">Free keeps ${z($()).historyDays} days. Showing ${s(t.from)} to ${s(t.to)}. <a href="${oe("Personal")}">Upgrade to Personal</a> <a href="#/billing">See plans</a></p></section>`:""}
    ${Fs}
    ${Hs}
    ${Os}
    ${xs}
    ${js}
    ${Ts}
    ${Ns}
    ${ps(n)}
    ${Us}
    ${vs(n)}
    ${Ws}
  </div>`}return{viewResults:ws,chainPanel:hs,doExport:gs}}export{oa as createResults};
