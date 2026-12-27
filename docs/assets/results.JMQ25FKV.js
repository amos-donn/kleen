import{d as _e}from"./chunk.3X7MUUYB.js";import{a as ye}from"./chunk.FLQ2JNXD.js";import{b as ze,c as Ke,d as Ve,l as Ye,m as fe,n as Je,o as Qe}from"./chunk.HYPPWANK.js";import{a as Be}from"./chunk.3BHV7IKO.js";import{A as ee,B as be,C as je,D as Fe,H as Ae,K as Ge,m as I,r as B,s as De}from"./chunk.4Y5HRLVP.js";import"./chunk.4Q5HE5QJ.js";import{d as D}from"./chunk.4C2DYMQE.js";import{a as s,d as g,e as he,f as $e,g as O,h as A,i as W,j as Ie,k as ve,m as ge}from"./chunk.7UU5SSWB.js";import{a as We,b as X}from"./chunk.RRHUPC23.js";var se=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`,P={download:se('<path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/>'),external:se('<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),chevronDown:se('<path d="m6 9 6 6 6-6"/>'),chevronUp:se('<path d="m6 15 6-6 6 6"/>')};function Ze(p){let l=p&&p.region;return l&&l.mode==="selected"?l.line||`Region: ${l.name||l.code}.`:"No region selected. Kleen uses the default provider routing split."}function Ds(p){let l=Ze(p),$=_e(p);return $?`${l} ${$}`:l}function ea(p){let{state:l,getAccount:$,engine:ae,mapUi:Xe,pill:we,tokenPill:te,confPill:ne,estimatedPill:G,measuredPill:ke,gradeOf:es,hasAnySource:ss,hasStoredKeyData:Se,periodBar:oe,placeText:le,hasCoords:z,userRegionLabel:as,siteWaterInfo:ts,siteEnergyInfo:ns,factorValueHtml:K,providerChainHtml:os,buildRows:re,countSourceRows:ls,rangeMathText:js}=p;function S(e,a,t=""){return`<div class="kv"><span class="k">${e}${t}</span><span class="v">${a}</span></div>`}function rs(e){let a=l.breakdown,t,r;a==="provider"?(t=[...e.byProvider].sort((c,o)=>o.tokens-c.tokens),r=c=>D(c.provider)):a==="month"?(t=[...e.byMonth].sort((c,o)=>c.month<o.month?1:-1),r=c=>c.month):(t=[...e.byModel].sort((c,o)=>o.tokens-c.tokens),r=c=>c.model);let n=t.map(c=>{let o=g(c.energy,"energy"),d=g(c.water,"water"),m=g(c.co2,"co2");return`<tr>
      <td><span class="model-name">${s(r(c))}</span>${a==="model"?`<span class="sub hide-mid">${s(D(c.provider))}</span>`:""}</td>
      <td class="r num">${O(c.tokens)}</td>
      <td class="r num">${o.mid}<span class="range">${o.rangeNum} ${o.unit}</span></td>
      <td class="r num">${d.mid}<span class="range">${d.rangeNum} ${d.unit}</span></td>
      <td class="r num">${m.mid}<span class="range">${m.rangeNum} ${m.unit}</span></td>
    </tr>`}).join(""),u=t.map(c=>{let o=g(c.energy,"energy"),d=g(c.water,"water"),m=g(c.co2,"co2");return`<div class="card-sm">
      <div class="c-top"><span class="c-name">${s(r(c))}</span><span class="num muted">${O(c.tokens)} tok</span></div>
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
  </section>`}function is(e){let a=String(e||""),t=a.match(/^(FY\d+|\d{4})/),r=a.match(/source:\s*(https?:\/\/[^\s;]+)/);return{year:t?t[1]:"",url:r?r[1]:""}}function cs(e){if(!e)return"not published";let a=is(e.wueNote),t=e.pue==null?"not published":`${s($e(e.pue))}${e.pueYear?` (${s(String(e.pueYear))})`:""}`,r=e.wue==null?"not published":`${s($e(e.wue))}${a.year?` (${s(a.year)})`:""}`,n=e.pue!=null&&e.pueSource?` · <a class="inline-link" href="${s(e.pueSource)}" target="_blank" rel="noopener noreferrer">PUE source</a>`:"",u=e.wue!=null&&a.url?` · <a class="inline-link" href="${s(a.url)}" target="_blank" rel="noopener noreferrer">WUE source</a>`:"";return`${s(e.name)} (facility operator) · PUE ${t}${n} · WUE ${r}${u}`}function ds(e,a,t){let r=l.sources||{},n=e.profile&&e.profile.pue?K(e.profile.pue):"not published",u=e.profile&&e.profile.wue?K(e.profile.wue):"not published",c=e.profile&&e.profile.gridCarbon?K(e.profile.gridCarbon,"g/kWh"):"not published",o=e.profile&&e.profile.gridWater?K(e.profile.gridWater,"L/kWh"):"not published",d=cs(e.sourcedProvider||null),m=ts(e.siteWater),y=ns(e.siteEnergy),i=m?`<span title="${s(m.title)}">${s(m.label)}</span> (${s(m.meta)})`:'<span class="dim">not published</span>',b=y?`${s(y.label)} (${s(y.meta)})`:'<span class="dim">not published</span>',w=os(),R=z()&&l.locResolved&&(as(l.locResolved)||le())||e.areaLabel||e.paths[0]&&e.paths[0].area&&e.paths[0].area.label||le()||"Unknown area",C=l.location.source==="gps"?"browser location":l.location.source==="pin"?"map pin":l.location.area?"area set":"",q=g(e.energy,"energy"),x=g(e.water,"water"),j=g(e.co2,"co2"),ce=e.paths.map(k=>`<div class="path-row">
      <span class="pm">${s(k.model)}</span>
      <span class="pa">${s(k.area.label)}</span>
      <span class="ps">${W(k.share)}</span>
      <span class="pc">${g(k.co2,"co2").mid}</span>
    </div>`).join(""),F=e.sources.map(k=>{let H=r[k.id]||{},T=H.url?` href="${s(H.url)}"`:"";return`<div class="src-item">${P.external}<a${T} target="_blank" rel="noopener noreferrer">${s(H.publisher||k.publisher||"")} — ${s(H.title||k.label)} — ${s(H.date||k.date||"")}</a></div>`}).join(""),de=a.centers.length>1?`<p class="chain-note">This pin groups ${a.centers.length} centers: ${s(a.centers.map(k=>k.name).join(", "))}. Showing ${s(e.name)}.</p>`:"",Y=`${O(e.tokens.mid)} tokens`;return`<section class="chain-panel" aria-live="polite" aria-label="Selected data center">
    <div class="chain-head">
      <div>
        <h3>${s(e.name)}</h3>
        <span class="sub">${s(e.operator)} · ${s(e.region||e.country)} · ${s(e.country)}</span>
      </div>
      ${ne(e.confidence)}
    </div>
    ${de}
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
        <div class="pk"><span class="k">Share of tokens ${G()}</span><span class="v"><span class="mid">${W(e.share)}</span></span></div>
        <div class="pk"><span class="k">Tokens</span><span class="v"><span class="mid">${Y}</span></span></div>
        <div class="pk"><span class="k">Energy</span><span class="v"><span class="mid">${q.mid}</span><span class="rng">${q.range}</span></span></div>
        <div class="pk"><span class="k">Water</span><span class="v"><span class="mid">${x.mid}</span><span class="rng">${x.range}</span></span></div>
        <div class="pk"><span class="k">CO2</span><span class="v"><span class="mid">${j.mid}</span><span class="rng">${j.range}</span></span></div>
      </div>
    </div>
    <div class="chain-block">
      <h4>Paths in this pin</h4>
      <div class="paths">${ce}</div>
    </div>
    <div class="chain-block">
      <h4>Sources</h4>
      <div class="src-list">${F||'<span class="hint">No sources listed.</span>'}</div>
    </div>
  </section>`}let Re={model:e=>`${e.model} ${e.provider}`.toLowerCase(),area:e=>(e.area.label||"").toLowerCase(),region:e=>(e.region.name||"").toLowerCase(),center:e=>(e.center.name||"").toLowerCase(),share:e=>e.share,energy:e=>e.energy.mid,water:e=>e.water.mid,co2:e=>e.co2.mid,confidence:e=>({low:0,medium:1,high:2})[es(e)]??0};function Ce(e){let a=[];e.assumedShare&&a.push({kind:"assumed",field:"Share",from:"OpenRouter host share"});for(let d of e.tags||[])a.push(d);if(!a.length)return"";let t=d=>d.kind==="proxy"?"Proxy":d.kind==="fallback"?"Fallback":"Assumed",r=d=>`${t(d)} ${d.field}: ${d.from}`,n=d=>{let m=d.kind==="assumed"?d.from:`${d.field}: ${d.from}`;return`<span class="tagline"><span class="pill pill-optional tag-pill">${t(d)}</span><span class="from-name">${s(m)}</span></span>`},u=a.slice(0,2),c=a.slice(2),o=c.length?`<span class="tagline dim" title="${s(c.map(r).join("; "))}">+${c.length} more</span>`:"";return`<span class="row-tags">${u.map(n).join("")}${o}</span>`}function ps(e){let{key:a,dir:t}=l.sort,r=Re[a]||Re.energy,n=t==="asc"?1:-1,u=l.groupBy,c=o=>u==="center"?`${o.center.name}|${o.center.id}`:`${o.model}|${o.provider}`;return[...e].sort((o,d)=>{let m=c(o),y=c(d);if(m!==y)return m<y?-1:1;let i=r(o),b=r(d);return i<b?-n:i>b?n:0})}function us(e){let a=ps(e.grid),t=l.isWide,r=l.groupBy,n=i=>l.selectedCenter===i.center.id,u=new Set(e.grid.map(i=>i.center.id)).size,c=(i,b,w=!1)=>{let R=l.sort.key===i,C=R&&l.sort.dir==="asc"?P.chevronUp:P.chevronDown;return`<button type="button" class="sortbtn" data-action="sort" data-key="${i}" aria-pressed="${R}" aria-label="Sort by ${s(b)}">${s(b)}${C}</button>`},o=`<tr>
    <th scope="col">${c("model","Model")}</th>
    <th scope="col">${c("area","Area")}</th>
    <th scope="col">${c("region","Region")}</th>
    <th scope="col">${c("center","Data center")}</th>
    <th scope="col" class="r">${c("share","Share")}</th>
    <th scope="col" class="r">${c("energy","Energy")}</th>
    <th scope="col" class="r">${c("water","Water")}</th>
    <th scope="col" class="r">${c("co2","CO2")}</th>
    <th scope="col">${c("confidence","Confidence")}</th>
  </tr>`,d=null,m=[],y=[];for(let i of a){let b=r==="center"?`${i.center.name} · ${i.center.operator}`:`${i.model} · ${D(i.provider)}`;b!==d&&(d=b,m.push(`<tr class="group-row"><td colspan="9">${s(b)}</td></tr>`),y.push(`<div class="group-head">${s(b)}</div>`));let w=g(i.energy,"energy"),R=g(i.water,"water"),C=g(i.co2,"co2"),q=`rg-${i.model}-${i.provider}-${i.center.id}`,x=n(i);m.push(`<tr class="route-row${x?" is-selected":""}" data-action="select-center" data-center="${s(i.center.id)}">
      <td><button type="button" class="row-btn" data-action="select-center" data-center="${s(i.center.id)}" data-focus="${s(q)}" aria-pressed="${x?"true":"false"}" aria-label="${s(`${i.model}, ${i.host?i.host+" via ":""}${i.center.name}, ${W(i.share)} of tokens, confidence ${Be}`)}"><span class="model-name">${s(i.model)}</span></button><span class="sub hide-mid">${s(D(i.provider))}${i.host?` · ${s(i.host)}`:""}</span></td>
      <td>${s(i.area.label)}</td>
      <td>${s(i.region.name)}</td>
      <td>${s(i.center.name)}<span class="sub hide-mid">${s(i.center.operator)}</span></td>
      <td class="r num">${W(i.share)}</td>
      <td class="r num">${w.mid}<span class="range">${w.rangeNum} ${w.unit}</span></td>
      <td class="r num">${R.mid}<span class="range">${R.rangeNum} ${R.unit}</span></td>
      <td class="r num">${C.mid}<span class="range">${C.rangeNum} ${C.unit}</span></td>
      <td>${ne(i.confidence)}${Ce(i)}</td>
    </tr>`),y.push(`<button type="button" class="route-card" data-action="select-center" data-center="${s(i.center.id)}" data-focus="${s(q)}" aria-pressed="${x?"true":"false"}">
      <span class="rc-top"><span class="rc-model">${s(i.model)}</span>${ne(i.confidence)}</span>
      <span class="rc-path">${s(i.area.label)} → ${s(i.region.name)} → ${s(i.center.name)}</span>
      <span class="rc-nums"><span><span class="lbl">Share </span>${W(i.share)}</span><span><span class="lbl">CO2 </span>${C.mid}</span><span><span class="lbl">Water </span>${R.mid}</span></span>
      ${Ce(i)}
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
  </section>`}function ms(e){if(!B($(),"exports")){l.exportStatus=De($())?`Exports are locked. Your last export is available on Billing until ${new Date($().exportGraceUntil).toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric"})}.`:ee($(),"exports").text,p.render({keepFocus:!0});return}if(!p.getCurrentResult())return;let a=p.getCurrentExport()||{result:p.getCurrentResult(),range:p.periodRange(),daysCovered:null,savedId:l.openResultId||null},t="",r="",n="";e==="json"?(t=fe(a,"json"),r=JSON.stringify(Je(a),null,2),n="application/json"):(t=fe(a,"csv"),r=Qe(a),n="text/csv;charset=utf-8"),p.download(t,r,n),Ye({name:t,text:r,mime:n,at:new Date().toISOString()}),l.exportStatus=`Saved ${t}.`;let u=ze();Ve(u,{kind:"export",title:`Export ready · ${t}`,text:`Saved ${t} to your downloads. ${Ds(a.result)}`}),Ke(u),p.render({keepFocus:!0,focusSel:`[data-action="export"][data-kind="${e}"]`})}let v={bottleMl:500,bulbName:"Philips LED Filament Bulb Clear 60W A19 (8 W)",bulbW:8,carName:"2026 Honda Pilot Sport 2WD",carMpg:22,co2PerGal:8887,odysseyEdition:"The Odyssey, Samuel Butler translation (Project Gutenberg eBook #1727)",odysseyWordsLow:117384,odysseyWordsMid:126689,odysseyWordsHigh:129435,odysseyTpwLow:1.29,odysseyTpwMid:1.33,odysseyTpwHigh:1.39};function f(e){return Number.isFinite(e)?e>=100?Math.round(e).toLocaleString("en-US"):e>=10?Number(e.toFixed(1)).toLocaleString("en-US"):Number(e.toFixed(2)).toLocaleString("en-US"):"—"}function ie(e){return Number.isFinite(e)?e>=100?Math.round(e).toLocaleString("en-US"):e>=10?Number(e.toFixed(1)).toLocaleString("en-US"):e>=.01?Number(e.toFixed(2)).toLocaleString("en-US"):e>=.001?Number(e.toFixed(3)).toLocaleString("en-US"):e>0?"<0.001":"0":"—"}function hs(e,a){if(a>0&&a<.001)return"under 0.001";let t=r=>r>0&&r<.1?r.toFixed(3):ie(r);return`${t(e)} – ${t(a)}`}function Ee(e){let a=Math.max(0,Math.min(1,e)),t=26,n=a*16.5;return`<svg class="bottle" viewBox="0 0 12 28" aria-hidden="true"><path class="b-outline" d="M4 1h4v3.2c0 .8.4 1.3 1 1.9 1 1 1.4 2 1.4 3.4V24a2 2 0 0 1-2 2H3.6a2 2 0 0 1-2-2V9.5c0-1.4.5-2.4 1.4-3.4.6-.6 1-1.1 1-1.9V1Z"/>${a<=0?"":`<rect class="b-fill" x="2.7" y="${(t-n).toFixed(2)}" width="6.6" height="${n.toFixed(2)}" rx="1"/>`}</svg>`}function V(e,a){let t=!!l.eqOpen[e];return`<button type="button" class="eq-toggle" data-action="toggle-eq" data-eq="${s(e)}" data-focus="eq-toggle-${s(e)}" aria-expanded="${t?"true":"false"}" aria-pressed="${t?"true":"false"}" aria-controls="eq-panel-${s(e)}" aria-label="${s(a)}">${P.chevronDown}</button>`}function _(e){return l.eqOpen[e]?"":" hidden"}let Fs={bulb:"https://www.usa.lighting.philips.com/consumer/p/led-filament-bulb-clear-60w-a19-e26/046677573478/specifications",car:"https://www.fueleconomy.gov/feg/noframes/50113.shtml",bottle:"https://www.zephyrhillswater.com/products/spring-water/500-ml-bottled-water",odyssey:"https://www.gutenberg.org/ebooks/1727",odysseyText:"https://www.gutenberg.org/cache/epub/1727/pg1727.txt",openaiTokenizer:"https://developers.openai.com/api/docs/tokenizer",finxterTokenizer:"https://blog.finxter.com/openai-tokenizer/"};async function $s(){let e=ss(),a=B($(),"apiKeys"),t=I($()).name,r='<div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">Usage from your AI requests.</p></div>';if(!e){if(!a){let u=Se()?`<p class="hint mt8">Provider keys are hidden on ${s(t)}. <a class="inline-link" href="${X("Personal")}">See plans</a></p>`:"";return`<div class="stack">
        ${r}
        <section class="panel empty-state" aria-label="No results">
          <h2 class="panel-title">No results yet.</h2>
          ${u}
          <p class="mt16"><button type="button" class="btn btn-primary" data-action="goto-manual">Enter tokens by hand</button></p>
        </section>
        ${await ye(p.engine,{title:"Example saved result"})}
      </div>`}return`<div class="stack">
      ${r}
      <section class="panel empty-state" aria-label="No results">
        <h2 class="panel-title">No results yet.</h2>
        <p class="mt16"><a class="btn btn-primary" href="#/">Go to Connect</a></p>
      </section>
      ${await ye(p.engine,{title:"Example saved result"})}
    </div>`}return`<div class="stack">
    ${r}
    <section aria-label="Period">${oe("r-")}</section>
    <section class="panel empty-state">
      <h2 class="panel-title">No usage found for this period.</h2>
      <p class="hint mt8">Try a longer period.</p>
      <p class="mt16"><button type="button" class="btn btn-secondary" data-action="set-period" data-value="all">Use all dates</button></p>
    </section>
  </div>`}function vs(){let e=null,a=null;for(let t of Object.keys(l.usage)){let r=l.usage[t];for(let n of r&&r.rows||[])n.day&&((!e||n.day<e)&&(e=n.day),(!a||n.day>a)&&(a=n.day))}for(let t of l.manual)t.from&&(!e||t.from<e)&&(e=t.from),t.to&&(!a||t.to>a)&&(a=t.to);return{oldest:e,newest:a}}function qe(e){let a=I($()),t=a.historyDays||30,r=vs(),n=be($()),u=ve(),c=a.name==="Free"?`Free keeps ${t} days of history.`:`${a.name} keeps ${t} days of history.`,d=!!(e&&e.to&&n&&e.to<n)?`Selected period ends ${s(e.to)}.`:`Usage is older than the ${t} day window.`;return`<div class="stack">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">Usage from your AI requests.</p></div>
    <section aria-label="Period">${oe("r-")}</section>
    <section class="panel empty-state" aria-label="Plan history limit">
      <h2 class="panel-title">History on ${s(a.name)}</h2>
      <p class="hint mt8">${s(c)} ${d}</p>
      <p class="mt16"><a class="btn btn-primary" href="${X("Personal")}">Upgrade to Personal</a></p>
    </section>
  </div>`}function Le(e,a,t){p.setCurrentResult(null),p.setCurrentExport(null);let r=e.nearest||e.routing&&e.routing.nearest||null,n=e.pair||e.routing&&e.routing.pair||"",u=e.reason==="region-no-data"||e.noEstimate===!0,c=e.line||(u?"No estimate for this location.":"This model is not served in the selected region."),o=e.routing&&e.routing.line||c,d=u?"No estimate":"Model not served in this region",m=u?`Switch to nearest region with data: ${r?r.name:""}`:`Switch region to ${r?r.name:""}`;return`<div class="stack">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">${s(a.from)} to ${s(a.to)}.</p></div>
    ${t?`<section class="panel saved-banner" aria-label="Saved result"><p class="hint">Viewing a saved result from ${s(t.day)}. <button type="button" class="linkbtn" data-action="close-saved">Back to current calculation</button></p></section>`:""}
    <section class="panel route-blocked" aria-label="${s(d)}" data-model-unavailable data-model-routing="${s(o)}">
      <div class="panel-head"><h2 class="section-title">${s(d)}</h2></div>
      <p class="route-blocked-line" role="status" data-route-line data-model-routing-line>${s(c)}</p>
      <p class="hint" data-route-pair data-model-region-pair>${s(n)}</p>
      ${r?`<div class="row-actions mt12"><button type="button" class="btn btn-primary" data-action="switch-model-region" data-code="${s(r.code)}" data-name="${s(r.name)}" data-model-id="${s(e.modelId||"")}">${s(m)}</button></div>`:""}
    </section>
  </div>`}async function gs(e){l.locProvider=null,p.setCurrentExport(null);let a=null;if(l.openResultId){let h=l.openResultId;a=Fe($(),Ae()).find(U=>U.id===h)||null,a||(l.openResultId=null)}let t,r,n,u=null,c={limited:!1};if(a)n=a.result,t=a.range,r=a.rowCount||0,u=a.daysCovered!=null?a.daysCovered:a.period&&a.period.daysCovered!=null?a.period.daysCovered:null,u==null&&(u=ge(t.from,t.to)+1),p.setCurrentResult(n);else{let h=p.periodRange();t=je($(),h.from,h.to),c={limited:t.limited};let E=I($()),U=re(t);if(U.length===0){if(c.limited&&E.historyDays)return qe(t);if(re({from:"0000-01-01",to:"9999-12-31"}).length>0&&E.historyDays){let me=be($());if((me?re({from:me,to:ve()}):[]).length===0)return qe(t)}return await $s()}r=ls(t);let Z=B($(),"apiKeys")?Object.values(l.usage).flatMap(N=>N&&N.rows||[]):[];u=Ge(t,l.manual,Z);let L=l.location.area?l.areas.find(N=>N.id===l.location.area):null;try{n=await ae.estimate({rows:U,period:{from:t.from,to:t.to},context:{region:l.location.country||null,accountCountry:l.location.country||null,area:L?L.id:null,areaLabel:le()||(L?L.site:l.location.country?`${l.location.country} (no area set)`:null),lat:z()?l.location.lat:null,lon:z()?l.location.lon:null,locationSource:l.location.source||null}})}catch{return`<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1></div><section class="panel"><p class="err" role="alert">${typeof navigator<"u"&&navigator.onLine===!1?"Kleen could not load the estimate data while this browser is offline. Check your connection, then try again.":"Kleen could not build the estimate from these rows. Check the data and try again."}</p><p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="retry-route">Retry</button><a class="btn btn-secondary" href="#/">Open Connect</a></p></section></div>`}if(e!==p.getRenderSeq())return null;if(n&&n.unavailable)return Le(n,t,a);p.setCurrentResult(n)}if(e!==p.getRenderSeq())return null;if(n&&n.unavailable)return Le(n,t,a);if(p.setCurrentResult(n),p.setCurrentExport({result:n,range:{from:t.from,to:t.to},rowCount:r,daysCovered:u,savedId:a?a.id:null}),!l.sources||Object.keys(l.sources).length===0)try{l.sources=await ae.getSources()}catch{}if(l.locProvider=null,z()){let h=[...n.grid].sort((L,N)=>N.energy.mid-L.energy.mid),E=l.selectedCenter?h.find(L=>L.center.id===l.selectedCenter):null;E||(E=h[0]||null);let U=E?E.provider:"auto",Z=E?E.model:a&&a.models&&a.models[0]||n.byModel[0]&&n.byModel[0].model;if(Z)try{l.locProvider=await ae.resolveProviderLocation({lat:l.location.lat,lon:l.location.lon,provider:U,model:Z})}catch{l.locProvider=null}}if(e!==p.getRenderSeq())return null;let o=n.totals,d=n.routing||null,m=d&&d.vendorAverage?d.rangeLabel||"Vendor-average range":"",y=h=>m?`<span class="t-range-label">${s(m)}:</span> ${h}`:h,i=g(o.energy,"energy"),b=g(o.water.total,"water"),w=g(o.co2,"co2"),R=g(o.water.direct,"water"),C=g(o.water.indirect,"water"),q=v.bulbW/1e3,x=o.energy.low/q,j=o.energy.mid/q,ce=o.energy.high/q,F=v.co2PerGal/v.carMpg,de=o.co2.low/F,Y=o.co2.mid/F,k=o.co2.high/F,H=o.water.total.low/v.bottleMl*1e3,T=o.water.total.mid/v.bottleMl*1e3,J=o.water.total.high/v.bottleMl*1e3,Q=o.tokens.in+o.tokens.out,xe=v.odysseyWordsLow*v.odysseyTpwLow,Me=v.odysseyWordsMid*v.odysseyTpwMid,Ne=v.odysseyWordsHigh*v.odysseyTpwHigh,bs=Q/Ne,Pe=Q/Me,ys=Q/xe,fs=Math.min(5,Math.ceil(T)),He="";for(let h=0;h<fs;h++)He+=Ee(T-h);let Oe=Math.min(2e3,Math.ceil(J)),Te="";for(let h=0;h<Oe;h++)Te+=Ee(1);let pe=!!l.eqOpen.bottles,ws=J>5?`<button type="button" class="eq-more-toggle" data-action="toggle-eq" data-eq="bottles" data-focus="eq-toggle-bottles" aria-expanded="${pe?"true":"false"}" aria-pressed="${pe?"true":"false"}" aria-controls="eq-panel-bottles">Show every bottle (${f(Oe)} at most use)<span class="eq-chev">${P.chevronDown}</span></button>
      <div class="eq-more-panel" id="eq-panel-bottles"${pe?"":" hidden"}><div class="eq-bottles mt8">${Te}</div>${J>2e3?'<p class="hint mt8">Showing the first 2,000 bottles.</p>':""}</div>`:"",ks=`<div class="eq-panel" id="eq-panel-energy"${_("energy")}>
      <p class="eq-detail"><strong>≈ ${f(j)} hours</strong> of running a ${s(v.bulbName)}.</p>
      <p class="eq-range">Range: ${f(x)} – ${f(ce)} hours</p>
    </div>`,Ss=`<div class="eq-panel" id="eq-panel-water"${_("water")}>
      <p class="eq-detail"><strong>≈ ${f(T)} bottles</strong> of water (${v.bottleMl} mL each).</p>
      <p class="eq-range">Range: ${f(H)} – ${f(J)} bottles</p>
      <div class="eq-bottles" aria-hidden="true">${He}</div>
      ${ws}
    </div>`,Rs=`<div class="eq-panel" id="eq-panel-co2"${_("co2")}>
      <p class="eq-detail"><strong>≈ ${f(Y)} miles</strong> in a ${s(v.carName)}.</p>
      <p class="eq-range">Range: ${f(de)} – ${f(k)} miles</p>
    </div>`,Cs=`<div class="eq-panel" id="eq-panel-tokens"${_("tokens")}>
      <p class="eq-detail"><strong>≈ ${ie(Pe)} copies</strong> of ${s(v.odysseyEdition)}.</p>
      <p class="eq-range">Range: ${hs(bs,ys)} copies</p>
      <p class="eq-range">Words per copy: ${v.odysseyWordsLow.toLocaleString("en-US")} – ${v.odysseyWordsHigh.toLocaleString("en-US")} (mid ${v.odysseyWordsMid.toLocaleString("en-US")})</p>
      <p class="eq-range">Tokens per copy: ≈ ${Math.round(xe).toLocaleString("en-US")} – ${Math.round(Ne).toLocaleString("en-US")} (mid ≈ ${Math.round(Me).toLocaleString("en-US")})</p>
    </div>`,Es=`<section class="panel" aria-label="Totals">
    <h2 class="sr-only">Totals</h2>
    <div class="totals">
      <div class="total">
        <div class="t-label"><span class="t-name">Tokens</span>${te(o)}</div>
        <div class="t-value-row"><span class="t-big"><span class="t-num">${O(Q)}</span></span><span class="t-eq">≈ ${ie(Pe)} copies of The Odyssey</span>${V("tokens","Token comparison details")}</div>
        <span class="t-range">in ${O(o.tokens.in)} · out ${O(o.tokens.out)}</span>
        ${Cs}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">Energy</span>${G()}</div>
        <div class="t-value-row"><span class="t-big"><span class="t-num">${i.midNum}</span> <span class="t-unit">${s(i.unit)}</span></span><span class="t-eq">≈ ${f(j)} h of a Philips 8 W LED bulb</span>${V("energy","Energy comparison details")}</div>
        <span class="t-range" data-range-label="${s(m)}">${y(i.range)}</span>
        ${ks}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">Water</span>${G()}</div>
        <div class="t-value-row"><span class="t-big"><span class="t-num">${b.midNum}</span> <span class="t-unit">${s(b.unit)}</span></span><span class="t-eq">≈ ${f(T)} bottles of water</span>${V("water","Water comparison details")}</div>
        <span class="t-range" data-range-label="${s(m)}">${y(b.range)}</span>
        ${Ss}
        <span class="t-detail">direct ${R.mid} · indirect ${C.mid}</span>
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">CO2</span>${G()}</div>
        <div class="t-value-row"><span class="t-big"><span class="t-num">${w.midNum}</span> <span class="t-unit">${s(w.unit)}</span></span><span class="t-eq">≈ ${f(Y)} mi in a 2026 Honda Pilot</span>${V("co2","CO2 comparison details")}</div>
        <span class="t-range" data-range-label="${s(m)}">${y(w.range)}</span>
        ${Rs}
      </div>
    </div>
  </section>`,qs=u??ge(t.from,t.to)+1,ue=a?`#/regions?result=${encodeURIComponent(a.id)}`:"#/regions",M=[];o.trainingShare&&M.push(S("Training share (optional, not added)",he(o.trainingShare,"energy"),we("optional","Optional","hollow"))),o.embodied&&M.push(S("Embodied CO2 (optional, not added)",he(o.embodied,"co2"),we("optional","Optional","hollow"))),M.push(S("Region split",`Likely, <a class="inline-link" href="${ue}">view by region</a>`,"")),M.push(S("CO2",`<span title="${s(w.range)}">${w.mid}</span>`)),M.push(S("Indirect water",C.mid)),M.push(S("Direct water",R.mid)),M.push(S("Energy",i.mid));let Ls=`<section class="panel" aria-label="Reported and estimated">
    <div class="panel-head"><h2 class="section-title">Reported or estimated</h2></div>
    <div class="mve">
      <div>
        <h3>Reported or entered</h3>
        ${S("Tokens in",`<span>${A(o.tokens.in)}</span> ${te(o)}`)}
        ${S("Tokens out",`<span>${A(o.tokens.out)}</span> ${te(o)}`)}
        ${S("Requests",o.requests.value!=null?A(o.requests.value)+" "+ke():"—")}
        ${S("Spend",o.spend.value!=null?Ie(o.spend.value)+" "+ke():"—")}
        ${S("Days covered",A(qs))}
      </div>
      <div>
        <h3>Estimated</h3>
        ${M.join("")}
      </div>
    </div>
    ${n.notes&&n.notes.length?`<details class="mt12" ${n.notes.length<=3?"open":""}><summary class="hint" style="cursor:pointer">Engine notes (${n.notes.length})</summary><ul class="notes mt8" aria-label="Engine notes">${n.notes.map(h=>`<li>${s(h)}</li>`).join("")}</ul></details>`:""}
  </section>`,xs="",Ms=`<section class="panel" aria-label="Estimate region">
    <div class="panel-head"><h2 class="section-title">Estimate region</h2><a class="btn btn-secondary btn-sm" href="${ue}">Open Regions</a></div>
    <p class="hint" data-estimate-region>${s(Ze(n))}</p>
  </section>`,Ns=`<section class="panel" aria-label="Model routing" data-model-routing>
    <div class="panel-head"><h2 class="section-title">Model routing</h2></div>
    ${d?`<p class="hint" data-model-region-pair>${s(d.pair||"")}</p>
    <p class="route-line" data-route-line data-model-routing-line>${s(d.line||"")}</p>
    ${d.rangeLabel?`<p class="hint route-range" data-routing-range-label>${s(d.rangeLabel)}</p>`:""}
    ${d.items&&d.items.length>1?`<ul class="route-items mt8">${d.items.map(h=>`<li><span class="route-item-pair">${s(h.pair||"")}</span> <span class="hint">${s(h.line||"")}</span></li>`).join("")}</ul>`:""}`:'<p class="hint" data-model-region-pair>Model routing not recorded for this saved result.</p>'}
  </section>`,Ps=`<section class="panel" aria-label="By region">
    <div class="panel-head"><h2 class="section-title">By region</h2><a class="btn btn-secondary btn-sm" href="${ue}">Open Regions</a></div>
  </section>`,Hs=`<div class="mt16">${p.mapMod.renderMapSection(n,Xe)}</div>`,Os=B($(),"exports")?`<section class="panel" aria-label="Export">
    <div class="panel-head"><h2 class="section-title">Export</h2></div>
    <p class="hint">${s(t.from)} to ${s(t.to)}. No keys.</p>
    <div class="export-row mt12">
      <button type="button" class="btn btn-secondary" data-action="export" data-kind="json">${P.download}Export JSON</button>
      <button type="button" class="btn btn-secondary" data-action="export" data-kind="csv">${P.download}Export CSV</button>
    </div>
    <p class="export-status" role="status">${s(l.exportStatus)}</p>
  </section>`:`<section class="panel" aria-label="Export">
    <div class="panel-head"><h2 class="section-title">Export</h2><span class="pill pill-optional">Locked</span></div>
    <p class="hint">${s(t.from)} to ${s(t.to)}.</p>
    <p class="lock-line mt8">${s(ee($(),"exports").text)}</p>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${s(ee($(),"exports").ctaLabel)}</a></p>
  </section>`,Ue=[...new Set((n.byModel||[]).map(h=>h.provider))],Ts=Ue.length?` Provider: ${Ue.map(h=>D(h)).join(", ")}${n.meta&&n.meta.providerMode==="auto"?" (auto)":""}.`:"",Us=`${a?`Saved result from ${a.day}. `:""}${t.from} to ${t.to} · ${r} usage ${r===1?"row":"rows"}.${Ts}`,Ws=`<div class="result-notes mt12">
    <p class="hint"><a class="inline-link" href="${We("/kleen/mockup/method/")}">Method</a></p>
  </div>`,Is=!a&&!B($(),"apiKeys")&&Se()?`<section class="panel lock-box" aria-label="Plan provider key limit"><p class="hint">Provider keys on Trial and above. Saved keys are hidden on ${s(I($()).name)}. <a href="#/billing">See plans</a></p></section>`:"",Bs=`<section class="panel" aria-label="Save result">
    <div class="panel-head"><h2 class="section-title">Save result</h2><span class="pill pill-optional">${s(t.from)} to ${s(t.to)}</span></div>
    <div class="row-actions mt12">
      <button type="button" class="btn btn-primary" data-action="save-result">Save result</button>
    </div>
    <p class="hint mt8" role="status" data-save-note>${s(l.saveNote||"")}</p>
  </section>`;return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p>
      <h1>Results</h1>
      <p class="lead">${s(Us)}</p>
    </div>
    ${a?`<section class="panel saved-banner" aria-label="Saved result"><p class="hint">Viewing a saved result from ${s(a.day)}. <button type="button" class="linkbtn" data-action="close-saved">Back to current calculation</button></p></section>`:""}
    ${Is}
    <section aria-label="Period">${oe("r-")}${xs}</section>
    ${c.limited?`<section class="panel lock-box" aria-label="Plan history limit"><p class="hint">Free keeps ${I($()).historyDays} days. Showing ${s(t.from)} to ${s(t.to)}. <a href="${X("Personal")}">Upgrade to Personal</a> <a href="#/billing">See plans</a></p></section>`:""}
    ${Bs}
    ${Ms}
    ${Ns}
    ${Es}
    ${Ws}
    ${Ps}
    ${Ls}
    ${rs(n)}
    ${Hs}
    ${us(n)}
    ${Os}
  </div>`}return{viewResults:gs,chainPanel:ds,doExport:ms}}export{ea as createResults};
