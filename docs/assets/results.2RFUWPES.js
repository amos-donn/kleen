import{a as ke}from"./chunk.FLQ2JNXD.js";import{b as Ve,c as _e,d as Ye,e as Je,m as Qe,n as Se,o as Ze,p as Xe}from"./chunk.3P7EOL4L.js";import{a as Fe}from"./chunk.3BHV7IKO.js";import{A as te,B as we,C as Ae,D as Ge,H as ze,K as Ke,m as F,r as j,s as je}from"./chunk.4Y5HRLVP.js";import"./chunk.4Q5HE5QJ.js";import{d as A}from"./chunk.4C2DYMQE.js";import{a as s,d as v,e as ve,f as be,g as U,h as K,i as D,j as De,k as ye,m as fe}from"./chunk.7UU5SSWB.js";import{a as Be,b as ae}from"./chunk.RRHUPC23.js";var ne=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`,O={download:ne('<path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/>'),external:ne('<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),chevronDown:ne('<path d="m6 9 6 6 6-6"/>'),chevronUp:ne('<path d="m6 15 6-6 6 6"/>')};function Ds(p){let n=p&&p.region;if(n&&n.mode==="selected"){let $=n.name||n.code||"Region",M=n.line||"",S=/\(([^)]+)\)/.exec(M),W=S?S[1].trim():"";return!W&&n.site&&(W=`${n.site}, ${n.code||""} profile`.replace(",  profile"," profile").trim()),{name:$,profile:W}}return{name:"No region selected",profile:"Kleen uses the default provider routing split."}}function Fs(p){return Ve(p)}function js(p){if(!p)return p;let n=S=>String(S||"").replace(/\s*·\s*Region:\s*[^·]+$/,""),$=S=>String(S||"").replace(/(using your region):\s*[^·]+/g,"$1"),M={...p,pair:n(p.pair),line:$(p.line)};return Array.isArray(p.items)&&(M.items=p.items.map(S=>({...S,pair:n(S.pair),line:$(S.line)}))),M}function sa(p){let{state:n,getAccount:$,engine:M,mapUi:S,pill:W,tokenPill:oe,confPill:le,estimatedPill:V,measuredPill:Re,gradeOf:es,hasAnySource:ss,hasStoredKeyData:Ce,periodBar:re,placeText:ie,hasCoords:_,userRegionLabel:as,siteWaterInfo:ts,siteEnergyInfo:ns,factorValueHtml:Y,providerChainHtml:os,buildRows:ce,countSourceRows:ls,rangeMathText:As}=p;function R(e,a,t=""){return`<div class="kv"><span class="k">${e}${t}</span><span class="v">${a}</span></div>`}function rs(e){let a=n.breakdown,t,r;a==="provider"?(t=[...e.byProvider].sort((c,l)=>l.tokens-c.tokens),r=c=>A(c.provider)):a==="month"?(t=[...e.byMonth].sort((c,l)=>c.month<l.month?1:-1),r=c=>c.month):(t=[...e.byModel].sort((c,l)=>l.tokens-c.tokens),r=c=>c.model);let o=t.map(c=>{let l=v(c.energy,"energy"),d=v(c.water,"water"),m=v(c.co2,"co2");return`<tr>
      <td><span class="model-name">${s(r(c))}</span>${a==="model"?`<span class="sub hide-mid">${s(A(c.provider))}</span>`:""}</td>
      <td class="r num">${U(c.tokens)}</td>
      <td class="r num">${l.mid}<span class="range">${l.rangeNum} ${l.unit}</span></td>
      <td class="r num">${d.mid}<span class="range">${d.rangeNum} ${d.unit}</span></td>
      <td class="r num">${m.mid}<span class="range">${m.rangeNum} ${m.unit}</span></td>
    </tr>`}).join(""),u=t.map(c=>{let l=v(c.energy,"energy"),d=v(c.water,"water"),m=v(c.co2,"co2");return`<div class="card-sm">
      <div class="c-top"><span class="c-name">${s(r(c))}</span><span class="num muted">${U(c.tokens)} tok</span></div>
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
  </section>`}function is(e){let a=String(e||""),t=a.match(/^(FY\d+|\d{4})/),r=a.match(/source:\s*(https?:\/\/[^\s;]+)/);return{year:t?t[1]:"",url:r?r[1]:""}}function cs(e){if(!e)return"not published";let a=is(e.wueNote),t=e.pue==null?"not published":`${s(be(e.pue))}${e.pueYear?` (${s(String(e.pueYear))})`:""}`,r=e.wue==null?"not published":`${s(be(e.wue))}${a.year?` (${s(a.year)})`:""}`,o=e.pue!=null&&e.pueSource?` · <a class="inline-link" href="${s(e.pueSource)}" target="_blank" rel="noopener noreferrer">PUE source</a>`:"",u=e.wue!=null&&a.url?` · <a class="inline-link" href="${s(a.url)}" target="_blank" rel="noopener noreferrer">WUE source</a>`:"";return`${s(e.name)} (facility operator) · PUE ${t}${o} · WUE ${r}${u}`}function ds(e,a,t){let r=n.sources||{},o=e.profile&&e.profile.pue?Y(e.profile.pue):"not published",u=e.profile&&e.profile.wue?Y(e.profile.wue):"not published",c=e.profile&&e.profile.gridCarbon?Y(e.profile.gridCarbon,"g/kWh"):"not published",l=e.profile&&e.profile.gridWater?Y(e.profile.gridWater,"L/kWh"):"not published",d=cs(e.sourcedProvider||null),m=ts(e.siteWater),y=ns(e.siteEnergy),i=m?`<span title="${s(m.title)}">${s(m.label)}</span> (${s(m.meta)})`:'<span class="dim">not published</span>',b=y?`${s(y.label)} (${s(y.meta)})`:'<span class="dim">not published</span>',w=os(),C=_()&&n.locResolved&&(as(n.locResolved)||ie())||e.areaLabel||e.paths[0]&&e.paths[0].area&&e.paths[0].area.label||ie()||"Unknown area",E=n.location.source==="gps"?"browser location":n.location.source==="pin"?"map pin":n.location.area?"area set":"",q=v(e.energy,"energy"),N=v(e.water,"water"),G=v(e.co2,"co2"),pe=e.paths.map(k=>`<div class="path-row">
      <span class="pm">${s(k.model)}</span>
      <span class="pa">${s(k.area.label)}</span>
      <span class="ps">${D(k.share)}</span>
      <span class="pc">${v(k.co2,"co2").mid}</span>
    </div>`).join(""),z=e.sources.map(k=>{let T=r[k.id]||{},I=T.url?` href="${s(T.url)}"`:"";return`<div class="src-item">${O.external}<a${I} target="_blank" rel="noopener noreferrer">${s(T.publisher||k.publisher||"")} — ${s(T.title||k.label)} — ${s(T.date||k.date||"")}</a></div>`}).join(""),ue=a.centers.length>1?`<p class="chain-note">This pin groups ${a.centers.length} centers: ${s(a.centers.map(k=>k.name).join(", "))}. Showing ${s(e.name)}.</p>`:"",Z=`${U(e.tokens.mid)} tokens`;return`<section class="chain-panel" aria-live="polite" aria-label="Selected data center">
    <div class="chain-head">
      <div>
        <h3>${s(e.name)}</h3>
        <span class="sub">${s(e.operator)} · ${s(e.region||e.country)} · ${s(e.country)}</span>
      </div>
      ${le(e.confidence)}
    </div>
    ${ue}
    <div class="chain-block">
      <h4>The chain</h4>
      <div class="chain-lines">
        <div class="chain-line"><span class="cl">You</span><span class="cv">${s(C)}${E?` <span class="dim">· ${s(E)}</span>`:""}</span></div>
        <div class="chain-line"><span class="cl">Region</span><span class="cv">${s(e.region?`${e.region}, ${e.country}`:e.country)}</span></div>
        <div class="chain-line"><span class="cl">Center</span><span class="cv">${s(e.name)} · ${s(e.operator)}</span></div>
        ${w?`<div class="chain-line"><span class="cl">Provider</span><span class="cv">${w}</span></div>`:""}
        <div class="chain-line"><span class="cl">Site water</span><span class="cv">${i}</span></div>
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
        <div class="pk"><span class="k">Share of tokens ${V()}</span><span class="v"><span class="mid">${D(e.share)}</span></span></div>
        <div class="pk"><span class="k">Tokens</span><span class="v"><span class="mid">${Z}</span></span></div>
        <div class="pk"><span class="k">Energy</span><span class="v"><span class="mid">${q.mid}</span><span class="rng">${q.range}</span></span></div>
        <div class="pk"><span class="k">Water</span><span class="v"><span class="mid">${N.mid}</span><span class="rng">${N.range}</span></span></div>
        <div class="pk"><span class="k">CO2</span><span class="v"><span class="mid">${G.mid}</span><span class="rng">${G.range}</span></span></div>
      </div>
    </div>
    <div class="chain-block">
      <h4>Paths in this pin</h4>
      <div class="paths">${pe}</div>
    </div>
    <div class="chain-block">
      <h4>Sources</h4>
      <div class="src-list">${z||'<span class="hint">No sources listed.</span>'}</div>
    </div>
  </section>`}let Ee={model:e=>`${e.model} ${e.provider}`.toLowerCase(),area:e=>(e.area.label||"").toLowerCase(),region:e=>(e.region.name||"").toLowerCase(),center:e=>(e.center.name||"").toLowerCase(),share:e=>e.share,energy:e=>e.energy.mid,water:e=>e.water.mid,co2:e=>e.co2.mid,confidence:e=>({low:0,medium:1,high:2})[es(e)]??0};function Le(e){let a=[];e.assumedShare&&a.push({kind:"assumed",field:"Share",from:"OpenRouter host share"});for(let d of e.tags||[])a.push(d);if(!a.length)return"";let t=d=>d.kind==="proxy"?"Proxy":d.kind==="fallback"?"Fallback":"Assumed",r=d=>`${t(d)} ${d.field}: ${d.from}`,o=d=>{let m=d.kind==="assumed"?d.from:`${d.field}: ${d.from}`;return`<span class="tagline"><span class="pill pill-optional tag-pill">${t(d)}</span><span class="from-name">${s(m)}</span></span>`},u=a.slice(0,2),c=a.slice(2),l=c.length?`<span class="tagline dim" title="${s(c.map(r).join("; "))}">+${c.length} more</span>`:"";return`<span class="row-tags">${u.map(o).join("")}${l}</span>`}function ps(e){let{key:a,dir:t}=n.sort,r=Ee[a]||Ee.energy,o=t==="asc"?1:-1,u=n.groupBy,c=l=>u==="center"?`${l.center.name}|${l.center.id}`:`${l.model}|${l.provider}`;return[...e].sort((l,d)=>{let m=c(l),y=c(d);if(m!==y)return m<y?-1:1;let i=r(l),b=r(d);return i<b?-o:i>b?o:0})}function us(e){let a=ps(e.grid),t=n.isWide,r=n.groupBy,o=i=>n.selectedCenter===i.center.id,u=new Set(e.grid.map(i=>i.center.id)).size,c=(i,b,w=!1)=>{let C=n.sort.key===i,E=C&&n.sort.dir==="asc"?O.chevronUp:O.chevronDown;return`<button type="button" class="sortbtn" data-action="sort" data-key="${i}" aria-pressed="${C}" aria-label="Sort by ${s(b)}">${s(b)}${E}</button>`},l=`<tr>
    <th scope="col">${c("model","Model")}</th>
    <th scope="col">${c("area","Area")}</th>
    <th scope="col">${c("region","Region")}</th>
    <th scope="col">${c("center","Data center")}</th>
    <th scope="col" class="r">${c("share","Share")}</th>
    <th scope="col" class="r">${c("energy","Energy")}</th>
    <th scope="col" class="r">${c("water","Water")}</th>
    <th scope="col" class="r">${c("co2","CO2")}</th>
    <th scope="col">${c("confidence","Confidence")}</th>
  </tr>`,d=null,m=[],y=[];for(let i of a){let b=r==="center"?`${i.center.name} · ${i.center.operator}`:`${i.model} · ${A(i.provider)}`;b!==d&&(d=b,m.push(`<tr class="group-row"><td colspan="9">${s(b)}</td></tr>`),y.push(`<div class="group-head">${s(b)}</div>`));let w=v(i.energy,"energy"),C=v(i.water,"water"),E=v(i.co2,"co2"),q=`rg-${i.model}-${i.provider}-${i.center.id}`,N=o(i);m.push(`<tr class="route-row${N?" is-selected":""}" data-action="select-center" data-center="${s(i.center.id)}">
      <td><button type="button" class="row-btn" data-action="select-center" data-center="${s(i.center.id)}" data-focus="${s(q)}" aria-pressed="${N?"true":"false"}" aria-label="${s(`${i.model}, ${i.host?i.host+" via ":""}${i.center.name}, ${D(i.share)} of tokens, confidence ${Fe}`)}"><span class="model-name">${s(i.model)}</span></button><span class="sub hide-mid">${s(A(i.provider))}${i.host?` · ${s(i.host)}`:""}</span></td>
      <td>${s(i.area.label)}</td>
      <td>${s(i.region.name)}</td>
      <td>${s(i.center.name)}<span class="sub hide-mid">${s(i.center.operator)}</span></td>
      <td class="r num">${D(i.share)}</td>
      <td class="r num">${w.mid}<span class="range">${w.rangeNum} ${w.unit}</span></td>
      <td class="r num">${C.mid}<span class="range">${C.rangeNum} ${C.unit}</span></td>
      <td class="r num">${E.mid}<span class="range">${E.rangeNum} ${E.unit}</span></td>
      <td>${le(i.confidence)}${Le(i)}</td>
    </tr>`),y.push(`<button type="button" class="route-card" data-action="select-center" data-center="${s(i.center.id)}" data-focus="${s(q)}" aria-pressed="${N?"true":"false"}">
      <span class="rc-top"><span class="rc-model">${s(i.model)}</span>${le(i.confidence)}</span>
      <span class="rc-path">${s(i.area.label)} → ${s(i.region.name)} → ${s(i.center.name)}</span>
      <span class="rc-nums"><span><span class="lbl">Share </span>${D(i.share)}</span><span><span class="lbl">CO2 </span>${E.mid}</span><span><span class="lbl">Water </span>${C.mid}</span></span>
      ${Le(i)}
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
        <thead>${l}</thead>
        <tbody>${m.join("")}</tbody>
      </table>
      <div class="rg-cards">${y.join("")}</div>
    </div>
  </section>`}function ms(e){if(!j($(),"exports")){n.exportStatus=je($())?`Exports are locked. Your last export is available on Billing until ${new Date($().exportGraceUntil).toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric"})}.`:te($(),"exports").text,p.render({keepFocus:!0});return}if(!p.getCurrentResult())return;let a=p.getCurrentExport()||{result:p.getCurrentResult(),range:p.periodRange(),daysCovered:null,savedId:n.openResultId||null},t="",r="",o="";e==="json"?(t=Se(a,"json"),r=JSON.stringify(Ze(a),null,2),o="application/json"):(t=Se(a,"csv"),r=Xe(a),o="text/csv;charset=utf-8"),p.download(t,r,o),Qe({name:t,text:r,mime:o,at:new Date().toISOString()}),n.exportStatus=`Saved ${t}.`;let u=_e();Je(u,{kind:"export",title:`Export ready · ${t}`,text:`Saved ${t} to your downloads. ${Fs(a.result)}`}),Ye(u),p.render({keepFocus:!0,focusSel:`[data-action="export"][data-kind="${e}"]`})}let g={bottleMl:500,bulbName:"Philips LED Filament Bulb Clear 60W A19 (8 W)",bulbW:8,carName:"2026 Honda Pilot Sport 2WD",carMpg:22,co2PerGal:8887,odysseyEdition:"The Odyssey, Samuel Butler translation (Project Gutenberg eBook #1727)",odysseyWordsLow:117384,odysseyWordsMid:126689,odysseyWordsHigh:129435,odysseyTpwLow:1.29,odysseyTpwMid:1.33,odysseyTpwHigh:1.39};function f(e){return Number.isFinite(e)?e>=100?Math.round(e).toLocaleString("en-US"):e>=10?Number(e.toFixed(1)).toLocaleString("en-US"):Number(e.toFixed(2)).toLocaleString("en-US"):"—"}function de(e){return Number.isFinite(e)?e>=100?Math.round(e).toLocaleString("en-US"):e>=10?Number(e.toFixed(1)).toLocaleString("en-US"):e>=.01?Number(e.toFixed(2)).toLocaleString("en-US"):e>=.001?Number(e.toFixed(3)).toLocaleString("en-US"):e>0?"<0.001":"0":"—"}function hs(e,a){if(a>0&&a<.001)return"under 0.001";let t=r=>r>0&&r<.1?r.toFixed(3):de(r);return`${t(e)} – ${t(a)}`}function qe(e){let a=Math.max(0,Math.min(1,e)),t=26,o=a*16.5;return`<svg class="bottle" viewBox="0 0 12 28" aria-hidden="true"><path class="b-outline" d="M4 1h4v3.2c0 .8.4 1.3 1 1.9 1 1 1.4 2 1.4 3.4V24a2 2 0 0 1-2 2H3.6a2 2 0 0 1-2-2V9.5c0-1.4.5-2.4 1.4-3.4.6-.6 1-1.1 1-1.9V1Z"/>${a<=0?"":`<rect class="b-fill" x="2.7" y="${(t-o).toFixed(2)}" width="6.6" height="${o.toFixed(2)}" rx="1"/>`}</svg>`}function J(e,a){let t=!!n.eqOpen[e];return`<button type="button" class="eq-toggle" data-action="toggle-eq" data-eq="${s(e)}" data-focus="eq-toggle-${s(e)}" aria-expanded="${t?"true":"false"}" aria-pressed="${t?"true":"false"}" aria-controls="eq-panel-${s(e)}" aria-label="${s(a)}">${O.chevronDown}</button>`}function Q(e){return n.eqOpen[e]?"":" hidden"}let Gs={bulb:"https://www.usa.lighting.philips.com/consumer/p/led-filament-bulb-clear-60w-a19-e26/046677573478/specifications",car:"https://www.fueleconomy.gov/feg/noframes/50113.shtml",bottle:"https://www.zephyrhillswater.com/products/spring-water/500-ml-bottled-water",odyssey:"https://www.gutenberg.org/ebooks/1727",odysseyText:"https://www.gutenberg.org/cache/epub/1727/pg1727.txt",openaiTokenizer:"https://developers.openai.com/api/docs/tokenizer",finxterTokenizer:"https://blog.finxter.com/openai-tokenizer/"};async function $s(){let e=ss(),a=j($(),"apiKeys"),t=F($()).name,r='<div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">Usage from your AI requests.</p></div>';if(!e){if(!a){let u=Ce()?`<p class="hint mt8">Provider keys are hidden on ${s(t)}. <a class="inline-link" href="${ae("Personal")}">See plans</a></p>`:"";return`<div class="stack">
        ${r}
        <section class="panel empty-state" aria-label="No results">
          <h2 class="panel-title">No results yet.</h2>
          ${u}
          <p class="mt16"><button type="button" class="btn btn-primary" data-action="goto-manual">Enter tokens by hand</button></p>
        </section>
        ${await ke(p.engine,{title:"Example saved result"})}
      </div>`}return`<div class="stack">
      ${r}
      <section class="panel empty-state" aria-label="No results">
        <h2 class="panel-title">No results yet.</h2>
        <p class="mt16"><a class="btn btn-primary" href="#/">Go to Connect</a></p>
      </section>
      ${await ke(p.engine,{title:"Example saved result"})}
    </div>`}return`<div class="stack">
    ${r}
    <section aria-label="Period">${re("r-")}</section>
    <section class="panel empty-state">
      <h2 class="panel-title">No usage found for this period.</h2>
      <p class="hint mt8">Try a longer period.</p>
      <p class="mt16"><button type="button" class="btn btn-secondary" data-action="set-period" data-value="all">Use all dates</button></p>
    </section>
  </div>`}function gs(){let e=null,a=null;for(let t of Object.keys(n.usage)){let r=n.usage[t];for(let o of r&&r.rows||[])o.day&&((!e||o.day<e)&&(e=o.day),(!a||o.day>a)&&(a=o.day))}for(let t of n.manual)t.from&&(!e||t.from<e)&&(e=t.from),t.to&&(!a||t.to>a)&&(a=t.to);return{oldest:e,newest:a}}function xe(e){let a=F($()),t=a.historyDays||30,r=gs(),o=we($()),u=ye(),c=a.name==="Free"?`Free keeps ${t} days of history.`:`${a.name} keeps ${t} days of history.`,d=!!(e&&e.to&&o&&e.to<o)?`Selected period ends ${s(e.to)}.`:`Usage is older than the ${t} day window.`;return`<div class="stack">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">Usage from your AI requests.</p></div>
    <section aria-label="Period">${re("r-")}</section>
    <section class="panel empty-state" aria-label="Plan history limit">
      <h2 class="panel-title">History on ${s(a.name)}</h2>
      <p class="hint mt8">${s(c)} ${d}</p>
      <p class="mt16"><a class="btn btn-primary" href="${ae("Personal")}">Upgrade to Personal</a></p>
    </section>
  </div>`}function Me(e,a,t){p.setCurrentResult(null),p.setCurrentExport(null);let r=e.nearest||e.routing&&e.routing.nearest||null,o=e.pair||e.routing&&e.routing.pair||"",u=e.reason==="region-no-data"||e.noEstimate===!0,c=e.line||(u?"No estimate for this location.":"This model is not served in the selected region."),l=e.routing&&e.routing.line||c,d=u?"No estimate":"Model not served in this region",m=u?`Switch to nearest region with data: ${r?r.name:""}`:`Switch region to ${r?r.name:""}`;return`<div class="stack">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">${s(a.from)} to ${s(a.to)}.</p></div>
    ${t?`<section class="panel saved-banner" aria-label="Saved result"><p class="hint">Viewing a saved result from ${s(t.day)}. <button type="button" class="linkbtn" data-action="close-saved">Back to current calculation</button></p></section>`:""}
    <section class="panel route-blocked" aria-label="${s(d)}" data-model-unavailable data-model-routing="${s(l)}">
      <div class="panel-head"><h2 class="section-title">${s(d)}</h2></div>
      <p class="route-blocked-line" role="status" data-route-line data-model-routing-line>${s(c)}</p>
      <p class="hint" data-route-pair data-model-region-pair>${s(o)}</p>
      ${r?`<div class="row-actions mt12"><button type="button" class="btn btn-primary" data-action="switch-model-region" data-code="${s(r.code)}" data-name="${s(r.name)}" data-model-id="${s(e.modelId||"")}">${s(m)}</button></div>`:""}
    </section>
  </div>`}async function vs(e){n.locProvider=null,p.setCurrentExport(null);let a=null;if(n.openResultId){let h=n.openResultId;a=Ge($(),ze()).find(B=>B.id===h)||null,a||(n.openResultId=null)}let t,r,o,u=null,c={limited:!1};if(a)o=a.result,t=a.range,r=a.rowCount||0,u=a.daysCovered!=null?a.daysCovered:a.period&&a.period.daysCovered!=null?a.period.daysCovered:null,u==null&&(u=fe(t.from,t.to)+1),p.setCurrentResult(o);else{let h=p.periodRange();t=Ae($(),h.from,h.to),c={limited:t.limited};let L=F($()),B=ce(t);if(B.length===0){if(c.limited&&L.historyDays)return xe(t);if(ce({from:"0000-01-01",to:"9999-12-31"}).length>0&&L.historyDays){let ge=we($());if((ge?ce({from:ge,to:ye()}):[]).length===0)return xe(t)}return await $s()}r=ls(t);let se=j($(),"apiKeys")?Object.values(n.usage).flatMap(H=>H&&H.rows||[]):[];u=Ke(t,n.manual,se);let x=n.location.area?n.areas.find(H=>H.id===n.location.area):null;try{o=await M.estimate({rows:B,period:{from:t.from,to:t.to},context:{region:n.location.country||null,accountCountry:n.location.country||null,area:x?x.id:null,areaLabel:ie()||(x?x.site:n.location.country?`${n.location.country} (no area set)`:null),lat:_()?n.location.lat:null,lon:_()?n.location.lon:null,locationSource:n.location.source||null}})}catch{return`<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1></div><section class="panel"><p class="err" role="alert">${typeof navigator<"u"&&navigator.onLine===!1?"Kleen could not load the estimate data while this browser is offline. Check your connection, then try again.":"Kleen could not build the estimate from these rows. Check the data and try again."}</p><p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="retry-route">Retry</button><a class="btn btn-secondary" href="#/">Open Connect</a></p></section></div>`}if(e!==p.getRenderSeq())return null;if(o&&o.unavailable)return Me(o,t,a);p.setCurrentResult(o)}if(e!==p.getRenderSeq())return null;if(o&&o.unavailable)return Me(o,t,a);if(p.setCurrentResult(o),p.setCurrentExport({result:o,range:{from:t.from,to:t.to},rowCount:r,daysCovered:u,savedId:a?a.id:null}),!n.sources||Object.keys(n.sources).length===0)try{n.sources=await M.getSources()}catch{}if(n.locProvider=null,_()){let h=[...o.grid].sort((x,H)=>H.energy.mid-x.energy.mid),L=n.selectedCenter?h.find(x=>x.center.id===n.selectedCenter):null;L||(L=h[0]||null);let B=L?L.provider:"auto",se=L?L.model:a&&a.models&&a.models[0]||o.byModel[0]&&o.byModel[0].model;if(se)try{n.locProvider=await M.resolveProviderLocation({lat:n.location.lat,lon:n.location.lon,provider:B,model:se})}catch{n.locProvider=null}}if(e!==p.getRenderSeq())return null;let l=o.totals,d=js(o.routing||null),m=d&&d.vendorAverage?d.rangeLabel||"Vendor-average range":"",y=h=>m?`<span class="t-range-label">${s(m)}:</span> ${h}`:h,i=v(l.energy,"energy"),b=v(l.water.total,"water"),w=v(l.co2,"co2"),C=v(l.water.direct,"water"),E=v(l.water.indirect,"water"),q=g.bulbW/1e3,N=l.energy.low/q,G=l.energy.mid/q,pe=l.energy.high/q,z=g.co2PerGal/g.carMpg,ue=l.co2.low/z,Z=l.co2.mid/z,k=l.co2.high/z,T=l.water.total.low/g.bottleMl*1e3,I=l.water.total.mid/g.bottleMl*1e3,X=l.water.total.high/g.bottleMl*1e3,ee=l.tokens.in+l.tokens.out,Ne=g.odysseyWordsLow*g.odysseyTpwLow,Pe=g.odysseyWordsMid*g.odysseyTpwMid,He=g.odysseyWordsHigh*g.odysseyTpwHigh,bs=ee/He,Oe=ee/Pe,ys=ee/Ne,fs=Math.min(5,Math.ceil(I)),Te="";for(let h=0;h<fs;h++)Te+=qe(I-h);let Ue=Math.min(2e3,Math.ceil(X)),We="";for(let h=0;h<Ue;h++)We+=qe(1);let me=!!n.eqOpen.bottles,ws=X>5?`<button type="button" class="eq-more-toggle" data-action="toggle-eq" data-eq="bottles" data-focus="eq-toggle-bottles" aria-expanded="${me?"true":"false"}" aria-pressed="${me?"true":"false"}" aria-controls="eq-panel-bottles">Show every bottle (${f(Ue)} at most use)<span class="eq-chev">${O.chevronDown}</span></button>
      <div class="eq-more-panel" id="eq-panel-bottles"${me?"":" hidden"}><div class="eq-bottles mt8">${We}</div>${X>2e3?'<p class="hint mt8">Showing the first 2,000 bottles.</p>':""}</div>`:"",ks=`<div class="eq-panel" id="eq-panel-energy"${Q("energy")}>
      <p class="eq-detail"><strong>≈ ${f(G)} hours</strong> of running a ${s(g.bulbName)}.</p>
      <p class="eq-range">Range: ${f(N)} – ${f(pe)} hours</p>
    </div>`,Ss=`<div class="eq-panel" id="eq-panel-water"${Q("water")}>
      <p class="eq-detail"><strong>≈ ${f(I)} bottles</strong> of water (${g.bottleMl} mL each).</p>
      <p class="eq-range">Range: ${f(T)} – ${f(X)} bottles</p>
      <div class="eq-bottles" aria-hidden="true">${Te}</div>
      ${ws}
    </div>`,Rs=`<div class="eq-panel" id="eq-panel-co2"${Q("co2")}>
      <p class="eq-detail"><strong>≈ ${f(Z)} miles</strong> in a ${s(g.carName)}.</p>
      <p class="eq-range">Range: ${f(ue)} – ${f(k)} miles</p>
    </div>`,Cs=`<div class="eq-panel" id="eq-panel-tokens"${Q("tokens")}>
      <p class="eq-detail"><strong>≈ ${de(Oe)} copies</strong> of ${s(g.odysseyEdition)}.</p>
      <p class="eq-range">Range: ${hs(bs,ys)} copies</p>
      <p class="eq-range">Words per copy: ${g.odysseyWordsLow.toLocaleString("en-US")} – ${g.odysseyWordsHigh.toLocaleString("en-US")} (mid ${g.odysseyWordsMid.toLocaleString("en-US")})</p>
      <p class="eq-range">Tokens per copy: ≈ ${Math.round(Ne).toLocaleString("en-US")} – ${Math.round(He).toLocaleString("en-US")} (mid ≈ ${Math.round(Pe).toLocaleString("en-US")})</p>
    </div>`,Es=`<section class="panel" aria-label="Totals">
    <h2 class="sr-only">Totals</h2>
    <div class="totals">
      <div class="total">
        <div class="t-label"><span class="t-name">Tokens</span>${oe(l)}</div>
        <div class="t-value-row"><span class="t-big"><span class="t-num">${U(ee)}</span></span>${J("tokens","Token comparison details")}</div>
        <span class="t-eq">≈ ${de(Oe)} copies of The Odyssey</span>
        <span class="t-range">in ${U(l.tokens.in)} · out ${U(l.tokens.out)}</span>
        ${Cs}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">Energy</span>${V()}</div>
        <div class="t-value-row"><span class="t-big"><span class="t-num">${i.midNum}</span> <span class="t-unit">${s(i.unit)}</span></span>${J("energy","Energy comparison details")}</div>
        <span class="t-eq">≈ ${f(G)} h of a Philips 8 W LED bulb</span>
        <span class="t-range" data-range-label="${s(m)}">${y(i.range)}</span>
        ${ks}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">Water</span>${V()}</div>
        <div class="t-value-row"><span class="t-big"><span class="t-num">${b.midNum}</span> <span class="t-unit">${s(b.unit)}</span></span>${J("water","Water comparison details")}</div>
        <span class="t-eq">≈ ${f(I)} bottles of water</span>
        <span class="t-detail">direct ${C.mid} · indirect ${E.mid}</span>
        <span class="t-range t-range-water" data-range-label="${s(m)}">Range ${y(b.range)}</span>
        ${Ss}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">CO2</span>${V()}</div>
        <div class="t-value-row"><span class="t-big"><span class="t-num">${w.midNum}</span> <span class="t-unit">${s(w.unit)}</span></span>${J("co2","CO2 comparison details")}</div>
        <span class="t-eq">≈ ${f(Z)} mi in a 2026 Honda Pilot</span>
        <span class="t-range" data-range-label="${s(m)}">${y(w.range)}</span>
        ${Rs}
      </div>
    </div>
  </section>`,Ls=u??fe(t.from,t.to)+1,he=a?`#/regions?result=${encodeURIComponent(a.id)}`:"#/regions",P=[];l.trainingShare&&P.push(R("Training share (optional, not added)",ve(l.trainingShare,"energy"),W("optional","Optional","hollow"))),l.embodied&&P.push(R("Embodied CO2 (optional, not added)",ve(l.embodied,"co2"),W("optional","Optional","hollow"))),P.push(R("Region split",`Likely, <a class="inline-link" href="${he}">view by region</a>`,"")),P.push(R("CO2",`<span title="${s(w.range)}">${w.mid}</span>`)),P.push(R("Indirect water",E.mid)),P.push(R("Direct water",C.mid)),P.push(R("Energy",i.mid));let qs=`<section class="panel" aria-label="Reported and estimated">
    <div class="panel-head"><h2 class="section-title">Reported or estimated</h2></div>
    <div class="mve">
      <div>
        <h3>Reported or entered</h3>
        ${R("Tokens in",`<span>${K(l.tokens.in)}</span> ${oe(l)}`)}
        ${R("Tokens out",`<span>${K(l.tokens.out)}</span> ${oe(l)}`)}
        ${R("Requests",l.requests.value!=null?K(l.requests.value)+" "+Re():"—")}
        ${R("Spend",l.spend.value!=null?De(l.spend.value)+" "+Re():"—")}
        ${R("Days covered",K(Ls))}
      </div>
      <div>
        <h3>Estimated</h3>
        ${P.join("")}
      </div>
    </div>
    ${o.notes&&o.notes.length?`<details class="mt12" ${o.notes.length<=3?"open":""}><summary class="hint" style="cursor:pointer">Engine notes (${o.notes.length})</summary><ul class="notes mt8" aria-label="Engine notes">${o.notes.map(h=>`<li>${s(h)}</li>`).join("")}</ul></details>`:""}
  </section>`,xs="",$e=Ds(o),Ms=`<section class="panel" aria-label="Estimate region">
    <div class="panel-head"><h2 class="section-title">Estimate region</h2><a class="btn btn-secondary btn-sm" href="${he}">Open Regions</a></div>
    <p class="region-name" data-estimate-region>${s($e.name)}</p>
    ${$e.profile?`<p class="hint region-profile" data-estimate-region-profile>${s($e.profile)}</p>`:""}
  </section>`,Ns=`<section class="panel" aria-label="Model routing" data-model-routing>
    <div class="panel-head"><h2 class="section-title">Model routing</h2></div>
    ${d?`<p class="hint" data-model-region-pair>${s(d.pair||"")}</p>
    <p class="route-line" data-route-line data-model-routing-line>${s(d.line||"")}</p>
    ${d.rangeLabel?`<p class="hint route-range" data-routing-range-label>${s(d.rangeLabel)}</p>`:""}
    ${d.items&&d.items.length>1?`<ul class="route-items mt8">${d.items.map(h=>`<li><span class="route-item-pair">${s(h.pair||"")}</span> <span class="hint">${s(h.line||"")}</span></li>`).join("")}</ul>`:""}`:'<p class="hint" data-model-region-pair>Model routing not recorded for this saved result.</p>'}
  </section>`,Ps=`<section class="panel" aria-label="By region">
    <div class="panel-head"><h2 class="section-title">By region</h2><a class="btn btn-secondary btn-sm" href="${he}">Open Regions</a></div>
  </section>`,Hs=`<div class="mt16">${p.mapMod.renderMapSection(o,S)}</div>`,Os=j($(),"exports")?`<section class="panel" aria-label="Export">
    <div class="panel-head"><h2 class="section-title">Export</h2></div>
    <p class="hint">${s(t.from)} to ${s(t.to)}. No keys.</p>
    <div class="export-row mt12">
      <button type="button" class="btn btn-secondary" data-action="export" data-kind="json">${O.download}Export JSON</button>
      <button type="button" class="btn btn-secondary" data-action="export" data-kind="csv">${O.download}Export CSV</button>
    </div>
    <p class="export-status" role="status">${s(n.exportStatus)}</p>
  </section>`:`<section class="panel" aria-label="Export">
    <div class="panel-head"><h2 class="section-title">Export</h2><span class="pill pill-optional">Locked</span></div>
    <p class="hint">${s(t.from)} to ${s(t.to)}.</p>
    <p class="lock-line mt8">${s(te($(),"exports").text)}</p>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${s(te($(),"exports").ctaLabel)}</a></p>
  </section>`,Ie=[...new Set((o.byModel||[]).map(h=>h.provider))],Ts=Ie.length?` Provider: ${Ie.map(h=>A(h)).join(", ")}${o.meta&&o.meta.providerMode==="auto"?" (auto)":""}.`:"",Us=`${a?`Saved result from ${a.day}. `:""}${t.from} to ${t.to} · ${r} usage ${r===1?"row":"rows"}.${Ts}`,Ws=`<div class="result-notes mt12">
    <p class="hint"><a class="inline-link" href="${Be("/kleen/mockup/method/")}">Method</a></p>
  </div>`,Is=!a&&!j($(),"apiKeys")&&Ce()?`<section class="panel lock-box" aria-label="Plan provider key limit"><p class="hint">Provider keys on Trial and above. Saved keys are hidden on ${s(F($()).name)}. <a href="#/billing">See plans</a></p></section>`:"",Bs=`<section class="panel" aria-label="Save result">
    <div class="panel-head"><h2 class="section-title">Save result</h2><span class="pill pill-optional">${s(t.from)} to ${s(t.to)}</span></div>
    <div class="row-actions mt12">
      <button type="button" class="btn btn-primary" data-action="save-result">Save result</button>
    </div>
    <p class="hint mt8" role="status" data-save-note>${s(n.saveNote||"")}</p>
  </section>`;return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p>
      <h1>Results</h1>
      <p class="lead">${s(Us)}</p>
    </div>
    ${a?`<section class="panel saved-banner" aria-label="Saved result"><p class="hint">Viewing a saved result from ${s(a.day)}. <button type="button" class="linkbtn" data-action="close-saved">Back to current calculation</button></p></section>`:""}
    ${Is}
    <section aria-label="Period">${re("r-")}${xs}</section>
    ${c.limited?`<section class="panel lock-box" aria-label="Plan history limit"><p class="hint">Free keeps ${F($()).historyDays} days. Showing ${s(t.from)} to ${s(t.to)}. <a href="${ae("Personal")}">Upgrade to Personal</a> <a href="#/billing">See plans</a></p></section>`:""}
    ${Bs}
    ${Ms}
    ${Ns}
    ${Es}
    ${Ws}
    ${Ps}
    ${qs}
    ${rs(o)}
    ${Hs}
    ${us(o)}
    ${Os}
  </div>`}return{viewResults:vs,chainPanel:ds,doExport:ms}}export{sa as createResults};
