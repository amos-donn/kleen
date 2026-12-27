import{a as Se}from"./chunk.FLQ2JNXD.js";import{b as _e,c as Ye,d as Je,e as Qe,m as Ze,n as Re,o as Xe,p as es}from"./chunk.56GSLXAC.js";import{a as Fe}from"./chunk.3BHV7IKO.js";import{A as J,B as ke,C as Ge,D as ze,H as Ke,K as Ve,m as V,r as _,s as Ae}from"./chunk.TG2QBFRB.js";import"./chunk.4Q5HE5QJ.js";import{d as F}from"./chunk.4C2DYMQE.js";import{a as s,d as g,e as be,f as ye,g as D,h as Y,i as K,j as De,k as fe,m as we}from"./chunk.7UU5SSWB.js";import{a as je,b as le}from"./chunk.RRHUPC23.js";var re=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`,I={download:re('<path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/>'),external:re('<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),chevronDown:re('<path d="m6 9 6 6 6-6"/>'),chevronUp:re('<path d="m6 15 6-6 6 6"/>')};function Ds(p){let n=p&&p.region;if(n&&n.mode==="selected"){let $=n.name||n.code||"Region",P=n.line||"",S=/\(([^)]+)\)/.exec(P),A=S?S[1].trim():"";return!A&&n.site&&(A=`${n.site}, ${n.code||""} profile`.replace(",  profile"," profile").trim()),{name:$,profile:A}}return{name:"No region selected",profile:"Kleen uses the default provider routing split."}}function Fs(p){return _e(p)}function As(p){if(!p)return p;let n=S=>String(S||"").replace(/\s*·\s*Region:\s*[^·]+$/,""),$=S=>String(S||"").replace(/(using your region):\s*[^·]+/g,"$1"),P={...p,pair:n(p.pair),line:$(p.line)};return Array.isArray(p.items)&&(P.items=p.items.map(S=>({...S,pair:n(S.pair),line:$(S.line)}))),P}function aa(p){let{state:n,getAccount:$,engine:P,mapUi:S,pill:A,tokenPill:ie,confPill:ce,estimatedPill:Q,measuredPill:Ce,gradeOf:ss,hasAnySource:as,hasStoredKeyData:Ee,periodBar:de,placeText:pe,hasCoords:Z,userRegionLabel:ts,siteWaterInfo:ns,siteEnergyInfo:os,factorValueHtml:X,providerChainHtml:ls,buildRows:ue,countSourceRows:rs,rangeMathText:Gs}=p;function R(e,a,t=""){return`<div class="kv"><span class="k">${e}${t}</span><span class="v">${a}</span></div>`}function is(e){let a=n.breakdown,t,i;a==="provider"?(t=[...e.byProvider].sort((c,l)=>l.tokens-c.tokens),i=c=>F(c.provider)):a==="month"?(t=[...e.byMonth].sort((c,l)=>c.month<l.month?1:-1),i=c=>c.month):(t=[...e.byModel].sort((c,l)=>l.tokens-c.tokens),i=c=>c.model);let o=t.map(c=>{let l=g(c.energy,"energy"),d=g(c.water,"water"),m=g(c.co2,"co2");return`<tr>
      <td><span class="model-name">${s(i(c))}</span>${a==="model"?`<span class="sub hide-mid">${s(F(c.provider))}</span>`:""}</td>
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
  </section>`}function cs(e){let a=String(e||""),t=a.match(/^(FY\d+|\d{4})/),i=a.match(/source:\s*(https?:\/\/[^\s;]+)/);return{year:t?t[1]:"",url:i?i[1]:""}}function ds(e){if(!e)return"not published";let a=cs(e.wueNote),t=e.pue==null?"not published":`${s(ye(e.pue))}${e.pueYear?` (${s(String(e.pueYear))})`:""}`,i=e.wue==null?"not published":`${s(ye(e.wue))}${a.year?` (${s(a.year)})`:""}`,o=e.pue!=null&&e.pueSource?` · <a class="inline-link" href="${s(e.pueSource)}" target="_blank" rel="noopener noreferrer">PUE source</a>`:"",u=e.wue!=null&&a.url?` · <a class="inline-link" href="${s(a.url)}" target="_blank" rel="noopener noreferrer">WUE source</a>`:"";return`${s(e.name)} (facility operator) · PUE ${t}${o} · WUE ${i}${u}`}function ps(e,a,t){let i=n.sources||{},o=e.profile&&e.profile.pue?X(e.profile.pue):"not published",u=e.profile&&e.profile.wue?X(e.profile.wue):"not published",c=e.profile&&e.profile.gridCarbon?X(e.profile.gridCarbon,"g/kWh"):"not published",l=e.profile&&e.profile.gridWater?X(e.profile.gridWater,"L/kWh"):"not published",d=ds(e.sourcedProvider||null),m=ns(e.siteWater),f=os(e.siteEnergy),r=m?`<span title="${s(m.title)}">${s(m.label)}</span> (${s(m.meta)})`:'<span class="dim">not published</span>',b=f?`${s(f.label)} (${s(f.meta)})`:'<span class="dim">not published</span>',k=ls(),C=Z()&&n.locResolved&&(ts(n.locResolved)||pe())||e.areaLabel||e.paths[0]&&e.paths[0].area&&e.paths[0].area.label||pe()||"Unknown area",E=n.location.source==="gps"?"browser location":n.location.source==="pin"?"map pin":n.location.area?"area set":"",x=g(e.energy,"energy"),N=g(e.water,"water"),O=g(e.co2,"co2"),B=e.paths.map(y=>`<div class="path-row">
      <span class="pm">${s(y.model)}</span>
      <span class="pa">${s(y.area.label)}</span>
      <span class="ps">${K(y.share)}</span>
      <span class="pc">${g(y.co2,"co2").mid}</span>
    </div>`).join(""),H=e.sources.map(y=>{let j=i[y.id]||{},G=j.url?` href="${s(j.url)}"`:"";return`<div class="src-item">${I.external}<a${G} target="_blank" rel="noopener noreferrer">${s(j.publisher||y.publisher||"")} — ${s(j.title||y.label)} — ${s(j.date||y.date||"")}</a></div>`}).join(""),L=a.centers.length>1?`<p class="chain-note">This pin groups ${a.centers.length} centers: ${s(a.centers.map(y=>y.name).join(", "))}. Showing ${s(e.name)}.</p>`:"",T=`${D(e.tokens.mid)} tokens`;return`<section class="chain-panel" aria-live="polite" aria-label="Selected data center">
    <div class="chain-head">
      <div>
        <h3>${s(e.name)}</h3>
        <span class="sub">${s(e.operator)} · ${s(e.region||e.country)} · ${s(e.country)}</span>
      </div>
      ${ce(e.confidence)}
    </div>
    ${L}
    <div class="chain-block">
      <h4>The chain</h4>
      <div class="chain-lines">
        <div class="chain-line"><span class="cl">You</span><span class="cv">${s(C)}${E?` <span class="dim">· ${s(E)}</span>`:""}</span></div>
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
        <div class="pk"><span class="k">Share of tokens ${Q()}</span><span class="v"><span class="mid">${K(e.share)}</span></span></div>
        <div class="pk"><span class="k">Tokens</span><span class="v"><span class="mid">${T}</span></span></div>
        <div class="pk"><span class="k">Energy</span><span class="v"><span class="mid">${x.mid}</span><span class="rng">${x.range}</span></span></div>
        <div class="pk"><span class="k">Water</span><span class="v"><span class="mid">${N.mid}</span><span class="rng">${N.range}</span></span></div>
        <div class="pk"><span class="k">CO2</span><span class="v"><span class="mid">${O.mid}</span><span class="rng">${O.range}</span></span></div>
      </div>
    </div>
    <div class="chain-block">
      <h4>Paths in this pin</h4>
      <div class="paths">${B}</div>
    </div>
    <div class="chain-block">
      <h4>Sources</h4>
      <div class="src-list">${H||'<span class="hint">No sources listed.</span>'}</div>
    </div>
  </section>`}let Le={model:e=>`${e.model} ${e.provider}`.toLowerCase(),area:e=>(e.area.label||"").toLowerCase(),region:e=>(e.region.name||"").toLowerCase(),center:e=>(e.center.name||"").toLowerCase(),share:e=>e.share,energy:e=>e.energy.mid,water:e=>e.water.mid,co2:e=>e.co2.mid,confidence:e=>({low:0,medium:1,high:2})[ss(e)]??0};function qe(e){let a=[];e.assumedShare&&a.push({kind:"assumed",field:"Share",from:"OpenRouter host share"});for(let d of e.tags||[])a.push(d);if(!a.length)return"";let t=d=>d.kind==="proxy"?"Proxy":d.kind==="fallback"?"Fallback":"Assumed",i=d=>`${t(d)} ${d.field}: ${d.from}`,o=d=>{let m=d.kind==="assumed"?d.from:`${d.field}: ${d.from}`;return`<span class="tagline"><span class="pill pill-optional tag-pill">${t(d)}</span><span class="from-name">${s(m)}</span></span>`},u=a.slice(0,2),c=a.slice(2),l=c.length?`<span class="tagline dim" title="${s(c.map(i).join("; "))}">+${c.length} more</span>`:"";return`<span class="row-tags">${u.map(o).join("")}${l}</span>`}function us(e){let{key:a,dir:t}=n.sort,i=Le[a]||Le.energy,o=t==="asc"?1:-1,u=n.groupBy,c=l=>u==="center"?`${l.center.name}|${l.center.id}`:`${l.model}|${l.provider}`;return[...e].sort((l,d)=>{let m=c(l),f=c(d);if(m!==f)return m<f?-1:1;let r=i(l),b=i(d);return r<b?-o:r>b?o:0})}function ms(e){let a=us(e.grid),t=n.isWide,i=n.groupBy,o=r=>n.selectedCenter===r.center.id,u=new Set(e.grid.map(r=>r.center.id)).size,c=(r,b,k=!1)=>{let C=n.sort.key===r,E=C&&n.sort.dir==="asc"?I.chevronUp:I.chevronDown;return`<button type="button" class="sortbtn" data-action="sort" data-key="${r}" aria-pressed="${C}" aria-label="Sort by ${s(b)}">${s(b)}${E}</button>`},l=`<tr>
    <th scope="col">${c("model","Model")}</th>
    <th scope="col">${c("area","Area")}</th>
    <th scope="col">${c("region","Region")}</th>
    <th scope="col">${c("center","Data center")}</th>
    <th scope="col" class="r">${c("share","Share")}</th>
    <th scope="col" class="r">${c("energy","Energy")}</th>
    <th scope="col" class="r">${c("water","Water")}</th>
    <th scope="col" class="r">${c("co2","CO2")}</th>
    <th scope="col">${c("confidence","Confidence")}</th>
  </tr>`,d=null,m=[],f=[];for(let r of a){let b=i==="center"?`${r.center.name} · ${r.center.operator}`:`${r.model} · ${F(r.provider)}`;b!==d&&(d=b,m.push(`<tr class="group-row"><td colspan="9">${s(b)}</td></tr>`),f.push(`<div class="group-head">${s(b)}</div>`));let k=g(r.energy,"energy"),C=g(r.water,"water"),E=g(r.co2,"co2"),x=`rg-${r.model}-${r.provider}-${r.center.id}`,N=o(r);m.push(`<tr class="route-row${N?" is-selected":""}" data-action="select-center" data-center="${s(r.center.id)}">
      <td><button type="button" class="row-btn" data-action="select-center" data-center="${s(r.center.id)}" data-focus="${s(x)}" aria-pressed="${N?"true":"false"}" aria-label="${s(`${r.model}, ${r.host?r.host+" via ":""}${r.center.name}, ${K(r.share)} of tokens, confidence ${Fe}`)}"><span class="model-name">${s(r.model)}</span></button><span class="sub hide-mid">${s(F(r.provider))}${r.host?` · ${s(r.host)}`:""}</span></td>
      <td>${s(r.area.label)}</td>
      <td>${s(r.region.name)}</td>
      <td>${s(r.center.name)}<span class="sub hide-mid">${s(r.center.operator)}</span></td>
      <td class="r num">${K(r.share)}</td>
      <td class="r num">${k.mid}<span class="range">${k.rangeNum} ${k.unit}</span></td>
      <td class="r num">${C.mid}<span class="range">${C.rangeNum} ${C.unit}</span></td>
      <td class="r num">${E.mid}<span class="range">${E.rangeNum} ${E.unit}</span></td>
      <td>${ce(r.confidence)}${qe(r)}</td>
    </tr>`);let O=L=>String(L||"").trim().toLowerCase().replace(/\s+/g," "),B=[];for(let L of[r.area.label,r.region.name,r.center.name])!L||B.some(T=>O(T)===O(L))||B.push(L);let H=[F(r.provider),r.host||""].filter(Boolean).filter((L,T,y)=>y.indexOf(L)===T).join(" · ");f.push(`<button type="button" class="route-card" data-action="select-center" data-center="${s(r.center.id)}" data-focus="${s(x)}" aria-pressed="${N?"true":"false"}">
      <span class="rc-top"><span class="rc-model">${s(r.model)}</span>${ce(r.confidence)}</span>
      <span class="rc-path">${s(B.join(" → "))}</span>
      ${H?`<span class="rc-meta">${s(H)}</span>`:""}
      <span class="rc-nums"><span><span class="lbl">Share </span>${K(r.share)}</span><span><span class="lbl">CO2 </span>${E.mid}</span><span><span class="lbl">Water </span>${C.mid}</span></span>
      ${qe(r)}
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
  </section>`}function hs(e){if(!_($(),"exports")){n.exportStatus=Ae($())?`Exports are locked. Your last export is available on Billing until ${new Date($().exportGraceUntil).toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric"})}.`:J($(),"exports").text,p.render({keepFocus:!0});return}if(!p.getCurrentResult())return;let a=p.getCurrentExport()||{result:p.getCurrentResult(),range:p.periodRange(),daysCovered:null,savedId:n.openResultId||null},t="",i="",o="";e==="json"?(t=Re(a,"json"),i=JSON.stringify(Xe(a),null,2),o="application/json"):(t=Re(a,"csv"),i=es(a),o="text/csv;charset=utf-8"),p.download(t,i,o),Ze({name:t,text:i,mime:o,at:new Date().toISOString()}),n.exportStatus=`Saved ${t}.`;let u=Ye();Qe(u,{kind:"export",title:`Export ready · ${t}`,text:`Saved ${t} to your downloads. ${Fs(a.result)}`}),Je(u),p.render({keepFocus:!0,focusSel:`[data-action="export"][data-kind="${e}"]`})}let v={bottleMl:500,bulbName:"Philips LED Filament Bulb Clear 60W A19 (8 W)",bulbW:8,carName:"2026 Honda Pilot Sport 2WD",carMpg:22,co2PerGal:8887,odysseyEdition:"The Odyssey, Samuel Butler translation (Project Gutenberg eBook #1727)",odysseyWordsLow:117384,odysseyWordsMid:126689,odysseyWordsHigh:129435,odysseyTpwLow:1.29,odysseyTpwMid:1.33,odysseyTpwHigh:1.39};function w(e){return Number.isFinite(e)?e>=100?Math.round(e).toLocaleString("en-US"):e>=10?Number(e.toFixed(1)).toLocaleString("en-US"):Number(e.toFixed(2)).toLocaleString("en-US"):"—"}function me(e){return Number.isFinite(e)?e>=100?Math.round(e).toLocaleString("en-US"):e>=10?Number(e.toFixed(1)).toLocaleString("en-US"):e>=.01?Number(e.toFixed(2)).toLocaleString("en-US"):e>=.001?Number(e.toFixed(3)).toLocaleString("en-US"):e>0?"<0.001":"0":"—"}function $s(e,a){if(a>0&&a<.001)return"under 0.001";let t=i=>i>0&&i<.1?i.toFixed(3):me(i);return`${t(e)} – ${t(a)}`}function xe(e){let a=Math.max(0,Math.min(1,e)),t=26,o=a*16.5;return`<svg class="bottle" viewBox="0 0 12 28" aria-hidden="true"><path class="b-outline" d="M4 1h4v3.2c0 .8.4 1.3 1 1.9 1 1 1.4 2 1.4 3.4V24a2 2 0 0 1-2 2H3.6a2 2 0 0 1-2-2V9.5c0-1.4.5-2.4 1.4-3.4.6-.6 1-1.1 1-1.9V1Z"/>${a<=0?"":`<rect class="b-fill" x="2.7" y="${(t-o).toFixed(2)}" width="6.6" height="${o.toFixed(2)}" rx="1"/>`}</svg>`}function ee(e,a){let t=!!n.eqOpen[e];return`<button type="button" class="eq-toggle" data-action="toggle-eq" data-eq="${s(e)}" data-focus="eq-toggle-${s(e)}" aria-expanded="${t?"true":"false"}" aria-pressed="${t?"true":"false"}" aria-controls="eq-panel-${s(e)}" aria-label="${s(a)}">${I.chevronDown}</button>`}function se(e){return n.eqOpen[e]?"":" hidden"}let zs={bulb:"https://www.usa.lighting.philips.com/consumer/p/led-filament-bulb-clear-60w-a19-e26/046677573478/specifications",car:"https://www.fueleconomy.gov/feg/noframes/50113.shtml",bottle:"https://www.zephyrhillswater.com/products/spring-water/500-ml-bottled-water",odyssey:"https://www.gutenberg.org/ebooks/1727",odysseyText:"https://www.gutenberg.org/cache/epub/1727/pg1727.txt",openaiTokenizer:"https://developers.openai.com/api/docs/tokenizer",finxterTokenizer:"https://blog.finxter.com/openai-tokenizer/"};async function vs(){let e=as(),a=_($(),"apiKeys"),t=V($()).name,i='<div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">Usage from your AI requests.</p></div>';if(!e){if(!a){let u=Ee()?`<p class="hint mt8">Provider keys are hidden on ${s(t)}. <a class="inline-link" href="${le("Personal")}">See plans</a></p>`:"";return`<div class="stack">
        ${i}
        <section class="panel empty-state" aria-label="No results">
          <h2 class="panel-title">No results yet.</h2>
          ${u}
          <p class="mt16"><button type="button" class="btn btn-primary" data-action="goto-manual">Enter tokens by hand</button></p>
        </section>
        ${await Se(p.engine,{title:"Example saved result"})}
      </div>`}return`<div class="stack">
      ${i}
      <section class="panel empty-state" aria-label="No results">
        <h2 class="panel-title">No results yet.</h2>
        <p class="mt16"><a class="btn btn-primary" href="#/">Go to Connect</a></p>
      </section>
      ${await Se(p.engine,{title:"Example saved result"})}
    </div>`}return`<div class="stack">
    ${i}
    <section aria-label="Period">${de("r-")}</section>
    <section class="panel empty-state">
      <h2 class="panel-title">No usage found for this period.</h2>
      <p class="hint mt8">Try a longer period.</p>
      <p class="mt16"><button type="button" class="btn btn-secondary" data-action="set-period" data-value="all">Use all dates</button></p>
    </section>
  </div>`}function gs(){let e=null,a=null;for(let t of Object.keys(n.usage)){let i=n.usage[t];for(let o of i&&i.rows||[])o.day&&((!e||o.day<e)&&(e=o.day),(!a||o.day>a)&&(a=o.day))}for(let t of n.manual)t.from&&(!e||t.from<e)&&(e=t.from),t.to&&(!a||t.to>a)&&(a=t.to);return{oldest:e,newest:a}}function Me(e){let a=V($()),t=a.historyDays||30,i=gs(),o=ke($()),u=fe(),c=a.name==="Free"?`Free keeps ${t} days of history.`:`${a.name} keeps ${t} days of history.`,d=!!(e&&e.to&&o&&e.to<o)?`Selected period ends ${s(e.to)}.`:`Usage is older than the ${t} day window.`;return`<div class="stack">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">Usage from your AI requests.</p></div>
    <section aria-label="Period">${de("r-")}</section>
    <section class="panel empty-state" aria-label="Plan history limit">
      <h2 class="panel-title">History on ${s(a.name)}</h2>
      <p class="hint mt8">${s(c)} ${d}</p>
      <p class="mt16"><a class="btn btn-primary" href="${le("Personal")}">Upgrade to Personal</a></p>
    </section>
  </div>`}function Pe(e,a,t){p.setCurrentResult(null),p.setCurrentExport(null);let i=e.nearest||e.routing&&e.routing.nearest||null,o=e.pair||e.routing&&e.routing.pair||"",u=e.reason==="region-no-data"||e.noEstimate===!0,c=e.line||(u?"No estimate for this location.":"This model is not served in the selected region."),l=e.routing&&e.routing.line||c,d=u?"No estimate":"Model not served in this region",m=u?`Switch to nearest region with data: ${i?i.name:""}`:`Switch region to ${i?i.name:""}`;return`<div class="stack">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">${s(a.from)} to ${s(a.to)}.</p></div>
    ${t?`<section class="panel saved-banner" aria-label="Saved result"><p class="hint">Viewing a saved result from ${s(t.day)}. <button type="button" class="linkbtn" data-action="close-saved">Back to current calculation</button></p></section>`:""}
    <section class="panel route-blocked" aria-label="${s(d)}" data-model-unavailable data-model-routing="${s(l)}">
      <div class="panel-head"><h2 class="section-title">${s(d)}</h2></div>
      <p class="route-blocked-line" role="status" data-route-line data-model-routing-line>${s(c)}</p>
      <p class="hint" data-route-pair data-model-region-pair>${s(o)}</p>
      ${i?`<div class="row-actions mt12"><button type="button" class="btn btn-primary" data-action="switch-model-region" data-code="${s(i.code)}" data-name="${s(i.name)}" data-model-id="${s(e.modelId||"")}">${s(m)}</button></div>`:""}
    </section>
  </div>`}async function bs(e){n.locProvider=null,p.setCurrentExport(null);let a=null;if(n.openResultId){let h=n.openResultId;a=ze($(),Ke()).find(z=>z.id===h)||null,a||(n.openResultId=null)}let t,i,o,u=null,c={limited:!1};if(a)o=a.result,t=a.range,i=a.rowCount||0,u=a.daysCovered!=null?a.daysCovered:a.period&&a.period.daysCovered!=null?a.period.daysCovered:null,u==null&&(u=we(t.from,t.to)+1),p.setCurrentResult(o);else{let h=p.periodRange();t=Ge($(),h.from,h.to),c={limited:t.limited};let q=V($()),z=ue(t);if(z.length===0){if(c.limited&&q.historyDays)return Me(t);if(ue({from:"0000-01-01",to:"9999-12-31"}).length>0&&q.historyDays){let ge=ke($());if((ge?ue({from:ge,to:fe()}):[]).length===0)return Me(t)}return await vs()}i=rs(t);let oe=_($(),"apiKeys")?Object.values(n.usage).flatMap(W=>W&&W.rows||[]):[];u=Ve(t,n.manual,oe);let M=n.location.area?n.areas.find(W=>W.id===n.location.area):null;try{o=await P.estimate({rows:z,period:{from:t.from,to:t.to},context:{region:n.location.country||null,accountCountry:n.location.country||null,area:M?M.id:null,areaLabel:pe()||(M?M.site:n.location.country?`${n.location.country} (no area set)`:null),lat:Z()?n.location.lat:null,lon:Z()?n.location.lon:null,locationSource:n.location.source||null}})}catch{return`<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1></div><section class="panel"><p class="err" role="alert">${typeof navigator<"u"&&navigator.onLine===!1?"Kleen could not load the estimate data while this browser is offline. Check your connection, then try again.":"Kleen could not build the estimate from these rows. Check the data and try again."}</p><p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="retry-route">Retry</button><a class="btn btn-secondary" href="#/">Open Connect</a></p></section></div>`}if(e!==p.getRenderSeq())return null;if(o&&o.unavailable)return Pe(o,t,a);p.setCurrentResult(o)}if(e!==p.getRenderSeq())return null;if(o&&o.unavailable)return Pe(o,t,a);if(p.setCurrentResult(o),p.setCurrentExport({result:o,range:{from:t.from,to:t.to},rowCount:i,daysCovered:u,savedId:a?a.id:null}),!n.sources||Object.keys(n.sources).length===0)try{n.sources=await P.getSources()}catch{}if(n.locProvider=null,Z()){let h=[...o.grid].sort((M,W)=>W.energy.mid-M.energy.mid),q=n.selectedCenter?h.find(M=>M.center.id===n.selectedCenter):null;q||(q=h[0]||null);let z=q?q.provider:"auto",oe=q?q.model:a&&a.models&&a.models[0]||o.byModel[0]&&o.byModel[0].model;if(oe)try{n.locProvider=await P.resolveProviderLocation({lat:n.location.lat,lon:n.location.lon,provider:z,model:oe})}catch{n.locProvider=null}}if(e!==p.getRenderSeq())return null;let l=o.totals,d=As(o.routing||null),m=d&&d.vendorAverage?d.rangeLabel||"Vendor-average range":"",f=h=>m?`<span class="t-range-label">${s(m)}:</span> ${h}`:h,r=g(l.energy,"energy"),b=g(l.water.total,"water"),k=g(l.co2,"co2"),C=g(l.water.direct,"water"),E=g(l.water.indirect,"water"),x=v.bulbW/1e3,N=l.energy.low/x,O=l.energy.mid/x,B=l.energy.high/x,H=v.co2PerGal/v.carMpg,L=l.co2.low/H,T=l.co2.mid/H,y=l.co2.high/H,j=l.water.total.low/v.bottleMl*1e3,G=l.water.total.mid/v.bottleMl*1e3,ae=l.water.total.high/v.bottleMl*1e3,te=l.tokens.in+l.tokens.out,Ne=v.odysseyWordsLow*v.odysseyTpwLow,Oe=v.odysseyWordsMid*v.odysseyTpwMid,He=v.odysseyWordsHigh*v.odysseyTpwHigh,ys=te/He,Te=te/Oe,fs=te/Ne,ws=Math.min(5,Math.ceil(G)),Ue="";for(let h=0;h<ws;h++)Ue+=xe(G-h);let We=Math.min(2e3,Math.ceil(ae)),Ie="";for(let h=0;h<We;h++)Ie+=xe(1);let he=!!n.eqOpen.bottles,ks=ae>5?`<button type="button" class="eq-more-toggle" data-action="toggle-eq" data-eq="bottles" data-focus="eq-toggle-bottles" aria-expanded="${he?"true":"false"}" aria-pressed="${he?"true":"false"}" aria-controls="eq-panel-bottles">Show every bottle (${w(We)} at most use)<span class="eq-chev">${I.chevronDown}</span></button>
      <div class="eq-more-panel" id="eq-panel-bottles"${he?"":" hidden"}><div class="eq-bottles mt8">${Ie}</div>${ae>2e3?'<p class="hint mt8">Showing the first 2,000 bottles.</p>':""}</div>`:"",Ss=`<div class="eq-panel" id="eq-panel-energy"${se("energy")}>
      <p class="eq-detail"><strong>≈ ${w(O)} hours</strong> of running a ${s(v.bulbName)}.</p>
      <p class="eq-range">Range: ${w(N)} – ${w(B)} hours</p>
    </div>`,Rs=`<div class="eq-panel" id="eq-panel-water"${se("water")}>
      <p class="eq-detail"><strong>≈ ${w(G)} bottles</strong> of water (${v.bottleMl} mL each).</p>
      <p class="eq-range">Range: ${w(j)} – ${w(ae)} bottles</p>
      <div class="eq-bottles" aria-hidden="true">${Ue}</div>
      ${ks}
    </div>`,Cs=`<div class="eq-panel" id="eq-panel-co2"${se("co2")}>
      <p class="eq-detail"><strong>≈ ${w(T)} miles</strong> in a ${s(v.carName)}.</p>
      <p class="eq-range">Range: ${w(L)} – ${w(y)} miles</p>
    </div>`,Es=`<div class="eq-panel" id="eq-panel-tokens"${se("tokens")}>
      <p class="eq-detail"><strong>≈ ${me(Te)} copies</strong> of ${s(v.odysseyEdition)}.</p>
      <p class="eq-range">Range: ${$s(ys,fs)} copies</p>
      <p class="eq-range">Words per copy: ${v.odysseyWordsLow.toLocaleString("en-US")} – ${v.odysseyWordsHigh.toLocaleString("en-US")} (mid ${v.odysseyWordsMid.toLocaleString("en-US")})</p>
      <p class="eq-range">Tokens per copy: ≈ ${Math.round(Ne).toLocaleString("en-US")} – ${Math.round(He).toLocaleString("en-US")} (mid ≈ ${Math.round(Oe).toLocaleString("en-US")})</p>
    </div>`,Ls=`<section class="panel" aria-label="Totals">
    <h2 class="sr-only">Totals</h2>
    <div class="totals">
      <div class="total">
        <div class="t-label"><span class="t-name">Tokens</span>${ie(l)}</div>
        <div class="t-value-row"><span class="t-big"><span class="t-num">${D(te)}</span></span>${ee("tokens","Token comparison details")}</div>
        <span class="t-eq">≈ ${me(Te)} copies of The Odyssey</span>
        <span class="t-range">in ${D(l.tokens.in)} · out ${D(l.tokens.out)}</span>
        ${Es}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">Energy</span>${Q()}</div>
        <div class="t-value-row"><span class="t-big"><span class="t-num">${r.midNum}</span> <span class="t-unit">${s(r.unit)}</span></span>${ee("energy","Energy comparison details")}</div>
        <span class="t-eq">≈ ${w(O)} h of a Philips 8 W LED bulb</span>
        <span class="t-range" data-range-label="${s(m)}">${f(r.range)}</span>
        ${Ss}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">Water</span>${Q()}</div>
        <div class="t-value-row"><span class="t-big"><span class="t-num">${b.midNum}</span> <span class="t-unit">${s(b.unit)}</span></span>${ee("water","Water comparison details")}</div>
        <span class="t-eq">≈ ${w(G)} bottles of water</span>
        <span class="t-detail">direct ${C.mid} · indirect ${E.mid}</span>
        <span class="t-range t-range-water" data-range-label="${s(m)}">Range ${f(b.range)}</span>
        ${Rs}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">CO2</span>${Q()}</div>
        <div class="t-value-row"><span class="t-big"><span class="t-num">${k.midNum}</span> <span class="t-unit">${s(k.unit)}</span></span>${ee("co2","CO2 comparison details")}</div>
        <span class="t-eq">≈ ${w(T)} mi in a 2026 Honda Pilot</span>
        <span class="t-range" data-range-label="${s(m)}">${f(k.range)}</span>
        ${Cs}
      </div>
    </div>
  </section>`,qs=u??we(t.from,t.to)+1,$e=a?`#/regions?result=${encodeURIComponent(a.id)}`:"#/regions",U=[];l.trainingShare&&U.push(R("Training share (optional, not added)",be(l.trainingShare,"energy"),A("optional","Optional","hollow"))),l.embodied&&U.push(R("Embodied CO2 (optional, not added)",be(l.embodied,"co2"),A("optional","Optional","hollow"))),U.push(R("Region split",`Likely, <a class="inline-link" href="${$e}">view by region</a>`,"")),U.push(R("CO2",`<span title="${s(k.range)}">${k.mid}</span>`)),U.push(R("Indirect water",E.mid)),U.push(R("Direct water",C.mid)),U.push(R("Energy",r.mid));let xs=`<section class="panel" aria-label="Reported and estimated">
    <div class="panel-head"><h2 class="section-title">Reported or estimated</h2></div>
    <div class="mve">
      <div>
        <h3>Reported or entered</h3>
        ${R("Tokens in",`<span>${Y(l.tokens.in)}</span> ${ie(l)}`)}
        ${R("Tokens out",`<span>${Y(l.tokens.out)}</span> ${ie(l)}`)}
        ${R("Requests",l.requests.value!=null?Y(l.requests.value)+" "+Ce():"—")}
        ${R("Spend",l.spend.value!=null?De(l.spend.value)+" "+Ce():"—")}
        ${R("Days covered",Y(qs))}
      </div>
      <div>
        <h3>Estimated</h3>
        ${U.join("")}
      </div>
    </div>
    ${o.notes&&o.notes.length?`<details class="mt12" ${o.notes.length<=3?"open":""}><summary class="hint" style="cursor:pointer">Engine notes (${o.notes.length})</summary><ul class="notes mt8" aria-label="Engine notes">${o.notes.map(h=>`<li>${s(h)}</li>`).join("")}</ul></details>`:""}
  </section>`,Ms="",ve=Ds(o),Ps=`<section class="panel" aria-label="Estimate region">
    <div class="panel-head"><h2 class="section-title">Estimate region</h2><a class="btn btn-secondary btn-sm" href="${$e}">Open Regions</a></div>
    <p class="region-name" data-estimate-region>${s(ve.name)}</p>
    ${ve.profile?`<p class="hint region-profile" data-estimate-region-profile>${s(ve.profile)}</p>`:""}
  </section>`,Ns=`<section class="panel" aria-label="Model routing" data-model-routing>
    <div class="panel-head"><h2 class="section-title">Model routing</h2></div>
    ${d?`<p class="hint" data-model-region-pair>${s(d.pair||"")}</p>
    <p class="route-line" data-route-line data-model-routing-line>${s(d.line||"")}</p>
    ${d.rangeLabel?`<p class="hint route-range" data-routing-range-label>${s(d.rangeLabel)}</p>`:""}
    ${d.items&&d.items.length>1?`<ul class="route-items mt8">${d.items.map(h=>`<li><span class="route-item-pair">${s(h.pair||"")}</span> <span class="hint">${s(h.line||"")}</span></li>`).join("")}</ul>`:""}`:'<p class="hint" data-model-region-pair>Model routing not recorded for this saved result.</p>'}
  </section>`,Os=`<section class="panel" aria-label="By region">
    <div class="panel-head"><h2 class="section-title">By region</h2><a class="btn btn-secondary btn-sm" href="${$e}">Open Regions</a></div>
  </section>`,Hs=`<div class="mt16">${p.mapMod.renderMapSection(o,S)}</div>`,Ts=_($(),"exports")?`<section class="panel" aria-label="Export">
    <div class="panel-head"><h2 class="section-title">Export</h2></div>
    <p class="hint">${s(t.from)} to ${s(t.to)}. No keys.</p>
    <div class="export-row mt12">
      <button type="button" class="btn btn-secondary" data-action="export" data-kind="json">${I.download}Export JSON</button>
      <button type="button" class="btn btn-secondary" data-action="export" data-kind="csv">${I.download}Export CSV</button>
    </div>
    <p class="export-status" role="status">${s(n.exportStatus)}</p>
  </section>`:`<section class="panel" aria-label="Export">
    <div class="panel-head"><h2 class="section-title">Export</h2><span class="pill pill-optional">Locked</span><span class="lock-short">${s(J($(),"exports").short)}</span></div>
    <p class="hint">${s(t.from)} to ${s(t.to)}.</p>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${s(J($(),"exports").ctaLabel)}</a></p>
  </section>`,Be=[...new Set((o.byModel||[]).map(h=>h.provider))],Us=Be.length?` Provider: ${Be.map(h=>F(h)).join(", ")}${o.meta&&o.meta.providerMode==="auto"?" (auto)":""}.`:"",Ws=`${a?`Saved result from ${a.day}. `:""}${t.from} to ${t.to} · ${i} usage ${i===1?"row":"rows"}.${Us}`,Is=`<div class="result-notes mt12">
    <p class="hint"><a class="inline-link" href="${je("/kleen/mockup/method/")}">Method</a></p>
  </div>`,ne=J($(),"apiKeys"),Bs=!a&&!_($(),"apiKeys")&&Ee()?`<section class="panel lock-box" aria-label="Plan provider key limit">
      <div class="title-row"><h2 class="panel-title">Provider keys</h2><span class="pill pill-optional">Locked</span>${ne?`<span class="lock-short">${s(ne.short)}</span>`:""}</div>
      <p class="hint mt8">Saved keys are hidden on ${s(V($()).name)}.</p>
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${ne?s(ne.ctaLabel):"See plans"}</a></p>
    </section>`:"",js=`<section class="panel" aria-label="Save result">
    <div class="panel-head"><h2 class="section-title">Save result</h2><span class="pill pill-optional">${s(t.from)} to ${s(t.to)}</span></div>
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
    ${Bs}
    <section aria-label="Period">${de("r-")}${Ms}</section>
    ${c.limited?`<section class="panel lock-box" aria-label="Plan history limit"><p class="hint">Free keeps ${V($()).historyDays} days. Showing ${s(t.from)} to ${s(t.to)}. <a href="${le("Personal")}">Upgrade to Personal</a> <a href="#/billing">See plans</a></p></section>`:""}
    ${js}
    ${Ps}
    ${Ns}
    ${Ls}
    ${Is}
    ${Os}
    ${xs}
    ${is(o)}
    ${Hs}
    ${ms(o)}
    ${Ts}
  </div>`}return{viewResults:bs,chainPanel:ps,doExport:hs}}export{aa as createResults};
