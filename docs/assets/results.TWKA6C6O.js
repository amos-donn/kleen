import{d as Ke}from"./chunk.3X7MUUYB.js";import{b as Ge,c as ze,d as Ve,l as Ye,m as ye,n as _e,o as Je}from"./chunk.HYPPWANK.js";import{a as Be}from"./chunk.3BHV7IKO.js";import{b as be}from"./chunk.7HHOEX6X.js";import{A as ee,B as ge,C as De,D as Fe,H as je,K as Ae,m as B,r as I,s as Ie}from"./chunk.HG7SHBTW.js";import"./chunk.4Q5HE5QJ.js";import{d as D}from"./chunk.4C2DYMQE.js";import{a as s,c as g,d as he,e as me,f as T,g as A,h as W,i as We,j as $e,l as ve}from"./chunk.2DN2S365.js";import{a as Ue,b as X}from"./chunk.RRHUPC23.js";var se=u=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${u}</svg>`,N={download:se('<path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/>'),external:se('<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),chevronDown:se('<path d="m6 9 6 6 6-6"/>'),chevronUp:se('<path d="m6 15 6-6 6 6"/>')};function Qe(u){let l=u&&u.region;return l&&l.mode==="selected"?l.line||`Region: ${l.name||l.code}.`:"No region selected. Kleen uses the default provider routing split."}function Is(u){let l=Qe(u),$=Ke(u);return $?`${l} ${$}`:l}function Xs(u){let{state:l,getAccount:$,engine:ae,mapUi:Ze,pill:fe,tokenPill:te,confPill:ne,estimatedPill:G,measuredPill:we,gradeOf:Xe,hasAnySource:es,hasStoredKeyData:ke,periodBar:oe,placeText:le,hasCoords:z,userRegionLabel:ss,siteWaterInfo:as,siteEnergyInfo:ts,factorValueHtml:V,providerChainHtml:ns,buildRows:re,countSourceRows:os,rangeMathText:Ds}=u;function k(e,a,t=""){return`<div class="kv"><span class="k">${e}${t}</span><span class="v">${a}</span></div>`}function ls(e){let a=l.breakdown,t,i;a==="provider"?(t=[...e.byProvider].sort((r,n)=>n.tokens-r.tokens),i=r=>D(r.provider)):a==="month"?(t=[...e.byMonth].sort((r,n)=>r.month<n.month?1:-1),i=r=>r.month):(t=[...e.byModel].sort((r,n)=>n.tokens-r.tokens),i=r=>r.model);let o=t.map(r=>{let n=g(r.energy,"energy"),d=g(r.water,"water"),h=g(r.co2,"co2");return`<tr>
      <td><span class="model-name">${s(i(r))}</span>${a==="model"?`<span class="sub hide-mid">${s(D(r.provider))}</span>`:""}</td>
      <td class="r num">${T(r.tokens)}</td>
      <td class="r num">${n.mid}<span class="range">${n.rangeNum} ${n.unit}</span></td>
      <td class="r num">${d.mid}<span class="range">${d.rangeNum} ${d.unit}</span></td>
      <td class="r num">${h.mid}<span class="range">${h.rangeNum} ${h.unit}</span></td>
    </tr>`}).join(""),p=t.map(r=>{let n=g(r.energy,"energy"),d=g(r.water,"water"),h=g(r.co2,"co2");return`<div class="card-sm">
      <div class="c-top"><span class="c-name">${s(i(r))}</span><span class="num muted">${T(r.tokens)} tok</span></div>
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
        <tbody>${o}</tbody>
      </table>
      <div class="cards-sm">${p}</div>
    </div>`}
  </section>`}function rs(e){let a=String(e||""),t=a.match(/^(FY\d+|\d{4})/),i=a.match(/source:\s*(https?:\/\/[^\s;]+)/);return{year:t?t[1]:"",url:i?i[1]:""}}function is(e){if(!e)return"not published";let a=rs(e.wueNote),t=e.pue==null?"not published":`${s(me(e.pue))}${e.pueYear?` (${s(String(e.pueYear))})`:""}`,i=e.wue==null?"not published":`${s(me(e.wue))}${a.year?` (${s(a.year)})`:""}`,o=e.pue!=null&&e.pueSource?` · <a class="inline-link" href="${s(e.pueSource)}" target="_blank" rel="noopener noreferrer">PUE source</a>`:"",p=e.wue!=null&&a.url?` · <a class="inline-link" href="${s(a.url)}" target="_blank" rel="noopener noreferrer">WUE source</a>`:"";return`${s(e.name)} (facility operator) · PUE ${t}${o} · WUE ${i}${p}`}function cs(e,a,t){let i=l.sources||{},o=e.profile&&e.profile.pue?V(e.profile.pue):"not published",p=e.profile&&e.profile.wue?V(e.profile.wue):"not published",r=e.profile&&e.profile.gridCarbon?V(e.profile.gridCarbon,"g/kWh"):"not published",n=e.profile&&e.profile.gridWater?V(e.profile.gridWater,"L/kWh"):"not published",d=is(e.sourcedProvider||null),h=as(e.siteWater),y=ts(e.siteEnergy),c=h?`<span title="${s(h.title)}">${s(h.label)}</span> (${s(h.meta)})`:'<span class="dim">not published</span>',b=y?`${s(y.label)} (${s(y.meta)})`:'<span class="dim">not published</span>',S=ns(),R=z()&&l.locResolved&&(ss(l.locResolved)||le())||e.areaLabel||e.paths[0]&&e.paths[0].area&&e.paths[0].area.label||le()||"Unknown area",C=l.location.source==="gps"?"browser location":l.location.source==="pin"?"map pin":l.location.area?"area set":"",L=g(e.energy,"energy"),x=g(e.water,"water"),F=g(e.co2,"co2"),ce=e.paths.map(w=>`<div class="path-row">
      <span class="pm">${s(w.model)}</span>
      <span class="pa">${s(w.area.label)}</span>
      <span class="ps">${W(w.share)}</span>
      <span class="pc">${g(w.co2,"co2").mid}</span>
    </div>`).join(""),j=e.sources.map(w=>{let O=i[w.id]||{},H=O.url?` href="${s(O.url)}"`:"";return`<div class="src-item">${N.external}<a${H} target="_blank" rel="noopener noreferrer">${s(O.publisher||w.publisher||"")} — ${s(O.title||w.label)} — ${s(O.date||w.date||"")}</a></div>`}).join(""),de=a.centers.length>1?`<p class="chain-note">This pin groups ${a.centers.length} centers: ${s(a.centers.map(w=>w.name).join(", "))}. Showing ${s(e.name)}.</p>`:"",_=`${T(e.tokens.mid)} tokens`;return`<section class="chain-panel" aria-live="polite" aria-label="Selected data center">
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
        ${S?`<div class="chain-line"><span class="cl">Provider</span><span class="cv">${S}</span></div>`:""}
        <div class="chain-line"><span class="cl">Site water</span><span class="cv">${c}</span></div>
        <div class="chain-line"><span class="cl">Site energy</span><span class="cv">${b}</span></div>
        <div class="chain-line"><span class="cl">Yearly</span><span class="cv">CO2 not published · PUE ${o} · WUE ${p}</span></div>
        <div class="chain-line"><span class="cl">Operator PUE/WUE</span><span class="cv">${d}</span></div>
        <div class="chain-line"><span class="cl">Grid</span><span class="cv">carbon ${r} · water ${n}</span></div>
        <div class="chain-line"><span class="cl">÷</span><span class="cv">requests served per year: not published</span></div>
        <div class="chain-line"><span class="cl">=</span><span class="cv">per request: not published</span></div>
      </div>
    </div>
    <div class="chain-block">
      <h4>This period</h4>
      <div class="period-grid">
        <div class="pk"><span class="k">Share of tokens ${G()}</span><span class="v"><span class="mid">${W(e.share)}</span></span></div>
        <div class="pk"><span class="k">Tokens</span><span class="v"><span class="mid">${_}</span></span></div>
        <div class="pk"><span class="k">Energy</span><span class="v"><span class="mid">${L.mid}</span><span class="rng">${L.range}</span></span></div>
        <div class="pk"><span class="k">Water</span><span class="v"><span class="mid">${x.mid}</span><span class="rng">${x.range}</span></span></div>
        <div class="pk"><span class="k">CO2</span><span class="v"><span class="mid">${F.mid}</span><span class="rng">${F.range}</span></span></div>
      </div>
    </div>
    <div class="chain-block">
      <h4>Paths in this pin</h4>
      <div class="paths">${ce}</div>
    </div>
    <div class="chain-block">
      <h4>Sources</h4>
      <div class="src-list">${j||'<span class="hint">No sources listed.</span>'}</div>
    </div>
  </section>`}let Se={model:e=>`${e.model} ${e.provider}`.toLowerCase(),area:e=>(e.area.label||"").toLowerCase(),region:e=>(e.region.name||"").toLowerCase(),center:e=>(e.center.name||"").toLowerCase(),share:e=>e.share,energy:e=>e.energy.mid,water:e=>e.water.mid,co2:e=>e.co2.mid,confidence:e=>({low:0,medium:1,high:2})[Xe(e)]??0};function Re(e){let a=[];e.assumedShare&&a.push({kind:"assumed",field:"Share",from:"OpenRouter host share"});for(let d of e.tags||[])a.push(d);if(!a.length)return"";let t=d=>d.kind==="proxy"?"Proxy":d.kind==="fallback"?"Fallback":"Assumed",i=d=>`${t(d)} ${d.field}: ${d.from}`,o=d=>{let h=d.kind==="assumed"?d.from:`${d.field}: ${d.from}`;return`<span class="tagline"><span class="pill pill-optional tag-pill">${t(d)}</span><span class="from-name">${s(h)}</span></span>`},p=a.slice(0,2),r=a.slice(2),n=r.length?`<span class="tagline dim" title="${s(r.map(i).join("; "))}">+${r.length} more</span>`:"";return`<span class="row-tags">${p.map(o).join("")}${n}</span>`}function ds(e){let{key:a,dir:t}=l.sort,i=Se[a]||Se.energy,o=t==="asc"?1:-1,p=l.groupBy,r=n=>p==="center"?`${n.center.name}|${n.center.id}`:`${n.model}|${n.provider}`;return[...e].sort((n,d)=>{let h=r(n),y=r(d);if(h!==y)return h<y?-1:1;let c=i(n),b=i(d);return c<b?-o:c>b?o:0})}function ps(e){let a=ds(e.grid),t=l.isWide,i=l.groupBy,o=c=>l.selectedCenter===c.center.id,p=new Set(e.grid.map(c=>c.center.id)).size,r=(c,b,S=!1)=>{let R=l.sort.key===c,C=R&&l.sort.dir==="asc"?N.chevronUp:N.chevronDown;return`<button type="button" class="sortbtn" data-action="sort" data-key="${c}" aria-pressed="${R}" aria-label="Sort by ${s(b)}">${s(b)}${C}</button>`},n=`<tr>
    <th scope="col">${r("model","Model")}</th>
    <th scope="col">${r("area","Area")}</th>
    <th scope="col">${r("region","Region")}</th>
    <th scope="col">${r("center","Data center")}</th>
    <th scope="col" class="r">${r("share","Share")}</th>
    <th scope="col" class="r">${r("energy","Energy")}</th>
    <th scope="col" class="r">${r("water","Water")}</th>
    <th scope="col" class="r">${r("co2","CO2")}</th>
    <th scope="col">${r("confidence","Confidence")}</th>
  </tr>`,d=null,h=[],y=[];for(let c of a){let b=i==="center"?`${c.center.name} · ${c.center.operator}`:`${c.model} · ${D(c.provider)}`;b!==d&&(d=b,h.push(`<tr class="group-row"><td colspan="9">${s(b)}</td></tr>`),y.push(`<div class="group-head">${s(b)}</div>`));let S=g(c.energy,"energy"),R=g(c.water,"water"),C=g(c.co2,"co2"),L=`rg-${c.model}-${c.provider}-${c.center.id}`,x=o(c);h.push(`<tr class="route-row${x?" is-selected":""}" data-action="select-center" data-center="${s(c.center.id)}">
      <td><button type="button" class="row-btn" data-action="select-center" data-center="${s(c.center.id)}" data-focus="${s(L)}" aria-pressed="${x?"true":"false"}" aria-label="${s(`${c.model}, ${c.host?c.host+" via ":""}${c.center.name}, ${W(c.share)} of tokens, confidence ${Be}`)}"><span class="model-name">${s(c.model)}</span></button><span class="sub hide-mid">${s(D(c.provider))}${c.host?` · ${s(c.host)}`:""}</span></td>
      <td>${s(c.area.label)}</td>
      <td>${s(c.region.name)}</td>
      <td>${s(c.center.name)}<span class="sub hide-mid">${s(c.center.operator)}</span></td>
      <td class="r num">${W(c.share)}</td>
      <td class="r num">${S.mid}<span class="range">${S.rangeNum} ${S.unit}</span></td>
      <td class="r num">${R.mid}<span class="range">${R.rangeNum} ${R.unit}</span></td>
      <td class="r num">${C.mid}<span class="range">${C.rangeNum} ${C.unit}</span></td>
      <td>${ne(c.confidence)}${Re(c)}</td>
    </tr>`),y.push(`<button type="button" class="route-card" data-action="select-center" data-center="${s(c.center.id)}" data-focus="${s(L)}" aria-pressed="${x?"true":"false"}">
      <span class="rc-top"><span class="rc-model">${s(c.model)}</span>${ne(c.confidence)}</span>
      <span class="rc-path">${s(c.area.label)} → ${s(c.region.name)} → ${s(c.center.name)}</span>
      <span class="rc-nums"><span><span class="lbl">Share </span>${W(c.share)}</span><span><span class="lbl">CO2 </span>${C.mid}</span><span><span class="lbl">Water </span>${R.mid}</span></span>
      ${Re(c)}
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
    <div class="table-wrap scroll" tabindex="0" role="region" aria-label="Every route table, scroll sideways if needed">
      <table class="rg-table">
        <caption class="sr-only">Every route</caption>
        <thead>${n}</thead>
        <tbody>${h.join("")}</tbody>
      </table>
      <div class="rg-cards">${y.join("")}</div>
    </div>
  </section>`}function us(e){if(!I($(),"exports")){l.exportStatus=Ie($())?`Exports are locked. Your last export is available on Billing until ${new Date($().exportGraceUntil).toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric"})}.`:ee($(),"exports").text,u.render({keepFocus:!0});return}if(!u.getCurrentResult())return;let a=u.getCurrentExport()||{result:u.getCurrentResult(),range:u.periodRange(),daysCovered:null,savedId:l.openResultId||null},t="",i="",o="";e==="json"?(t=ye(a,"json"),i=JSON.stringify(_e(a),null,2),o="application/json"):(t=ye(a,"csv"),i=Je(a),o="text/csv;charset=utf-8"),u.download(t,i,o),Ye({name:t,text:i,mime:o,at:new Date().toISOString()}),l.exportStatus=`Saved ${t}.`;let p=Ge();Ve(p,{kind:"export",title:`Export ready · ${t}`,text:`Saved ${t} to your downloads. ${Is(a.result)}`}),ze(p),u.render({keepFocus:!0,focusSel:`[data-action="export"][data-kind="${e}"]`})}let v={bottleMl:500,bulbName:"Philips LED Filament Bulb Clear 60W A19 (8 W)",bulbW:8,carName:"2026 Honda Pilot Sport 2WD",carMpg:22,co2PerGal:8887,odysseyEdition:"The Odyssey, Samuel Butler translation (Project Gutenberg eBook #1727)",odysseyWordsLow:117384,odysseyWordsMid:126689,odysseyWordsHigh:129435,odysseyTpwLow:1.29,odysseyTpwMid:1.33,odysseyTpwHigh:1.39};function f(e){return Number.isFinite(e)?e>=100?Math.round(e).toLocaleString("en-US"):e>=10?Number(e.toFixed(1)).toLocaleString("en-US"):Number(e.toFixed(2)).toLocaleString("en-US"):"—"}function ie(e){return Number.isFinite(e)?e>=100?Math.round(e).toLocaleString("en-US"):e>=10?Number(e.toFixed(1)).toLocaleString("en-US"):e>=.01?Number(e.toFixed(2)).toLocaleString("en-US"):e>=.001?Number(e.toFixed(3)).toLocaleString("en-US"):e>0?"<0.001":"0":"—"}function hs(e,a){if(a>0&&a<.001)return"under 0.001";let t=i=>i>0&&i<.1?i.toFixed(3):ie(i);return`${t(e)} – ${t(a)}`}function Ce(e){let a=Math.max(0,Math.min(1,e)),t=26,o=a*16.5;return`<svg class="bottle" viewBox="0 0 12 28" aria-hidden="true"><path class="b-outline" d="M4 1h4v3.2c0 .8.4 1.3 1 1.9 1 1 1.4 2 1.4 3.4V24a2 2 0 0 1-2 2H3.6a2 2 0 0 1-2-2V9.5c0-1.4.5-2.4 1.4-3.4.6-.6 1-1.1 1-1.9V1Z"/>${a<=0?"":`<rect class="b-fill" x="2.7" y="${(t-o).toFixed(2)}" width="6.6" height="${o.toFixed(2)}" rx="1"/>`}</svg>`}function K(e,a){let t=!!l.eqOpen[e];return`<button type="button" class="eq-toggle" data-action="toggle-eq" data-eq="${s(e)}" data-focus="eq-toggle-${s(e)}" aria-expanded="${t?"true":"false"}" aria-pressed="${t?"true":"false"}" aria-controls="eq-panel-${s(e)}" aria-label="${s(a)}">${N.chevronDown}</button>`}function Y(e){return l.eqOpen[e]?"":" hidden"}let Fs={bulb:"https://www.usa.lighting.philips.com/consumer/p/led-filament-bulb-clear-60w-a19-e26/046677573478/specifications",car:"https://www.fueleconomy.gov/feg/noframes/50113.shtml",bottle:"https://www.zephyrhillswater.com/products/spring-water/500-ml-bottled-water",odyssey:"https://www.gutenberg.org/ebooks/1727",odysseyText:"https://www.gutenberg.org/cache/epub/1727/pg1727.txt",openaiTokenizer:"https://developers.openai.com/api/docs/tokenizer",finxterTokenizer:"https://blog.finxter.com/openai-tokenizer/"};async function ms(){let e=es(),a=I($(),"apiKeys"),t=B($()).name;if(!e){let i='<div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">No results yet.</p></div>';if(!a){let p=ke(),r=p?"Provider keys on Trial and above. 30 day history on Free.":`Enter tokens by hand on ${t}.`,n=`<button type="button" class="btn btn-primary" data-action="goto-manual">Enter tokens by hand</button>${p?`<a class="btn btn-secondary" href="${X("Personal")}">Upgrade to Personal</a>`:'<a class="btn btn-secondary" href="#/billing">See plans</a>'}`;return`<div class="stack">
        ${i}
        ${await be(u.engine,{note:r,actions:n})}
      </div>`}return`<div class="stack">
      ${i}
      ${await be(u.engine,{note:"Add a key on Connect, or a manual row.",actions:'<a class="btn btn-primary" href="#/">Go to Connect</a>'})}
    </div>`}return`<div class="stack">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">Nothing matched the current period.</p></div>
    <section aria-label="Period">${oe("r-")}</section>
    <section class="panel empty-state">
      <h2 class="panel-title">No usage found for this period.</h2>
      <p class="hint mt8">Try a longer period.</p>
      <p class="mt16"><button type="button" class="btn btn-secondary" data-action="set-period" data-value="all">Use all dates</button></p>
    </section>
  </div>`}function $s(){let e=null,a=null;for(let t of Object.keys(l.usage)){let i=l.usage[t];for(let o of i&&i.rows||[])o.day&&((!e||o.day<e)&&(e=o.day),(!a||o.day>a)&&(a=o.day))}for(let t of l.manual)t.from&&(!e||t.from<e)&&(e=t.from),t.to&&(!a||t.to>a)&&(a=t.to);return{oldest:e,newest:a}}function Ee(e){let a=B($()),t=a.historyDays||30,i=$s(),o=ge($()),p=$e(),r=a.name==="Free"?`Free keeps ${t} days of history.`:`${a.name} keeps ${t} days of history.`,d=!!(e&&e.to&&o&&e.to<o)?`Selected period ends ${s(e.to)}.`:`Usage is older than the ${t} day window.`;return`<div class="stack">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">Your usage is older than the history on ${s(a.name)}.</p></div>
    <section aria-label="Period">${oe("r-")}</section>
    <section class="panel lock-box" aria-label="Plan history limit">
      <div class="lock-head"><h2 class="section-title">${s(a.name)} keeps ${t} days of history</h2><span class="pill pill-optional">History limit</span></div>
      <p class="lock-line mt8">${s(r)} ${d}</p>
      <p class="hint mt8">Personal keeps full history.</p>
      <p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="set-period" data-value="30d">Show last 30 days</button><a class="btn btn-primary" href="${X("Personal")}">Upgrade to Personal</a><a class="btn btn-secondary" href="#/billing">See plans</a></p>
    </section>
  </div>`}function Le(e,a,t){u.setCurrentResult(null),u.setCurrentExport(null);let i=e.nearest||e.routing&&e.routing.nearest||null,o=e.pair||e.routing&&e.routing.pair||"",p=e.reason==="region-no-data"||e.noEstimate===!0,r=e.line||(p?"No estimate for this location.":"This model is not served in the selected region."),n=e.routing&&e.routing.line||r,d=p?"No estimate":"Model not served in this region",h=p?`Switch to nearest region with data: ${i?i.name:""}`:`Switch region to ${i?i.name:""}`;return`<div class="stack">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">${s(a.from)} to ${s(a.to)}.</p></div>
    ${t?`<section class="panel saved-banner" aria-label="Saved result"><p class="hint">Viewing a saved result from ${s(t.day)}. <button type="button" class="linkbtn" data-action="close-saved">Back to current calculation</button></p></section>`:""}
    <section class="panel route-blocked" aria-label="${s(d)}" data-model-unavailable data-model-routing="${s(n)}">
      <div class="panel-head"><h2 class="section-title">${s(d)}</h2></div>
      <p class="route-blocked-line" role="status" data-route-line data-model-routing-line>${s(r)}</p>
      <p class="hint" data-route-pair data-model-region-pair>${s(o)}</p>
      ${i?`<div class="row-actions mt12"><button type="button" class="btn btn-primary" data-action="switch-model-region" data-code="${s(i.code)}" data-name="${s(i.name)}" data-model-id="${s(e.modelId||"")}">${s(h)}</button></div>`:""}
    </section>
  </div>`}async function vs(e){l.locProvider=null,u.setCurrentExport(null);let a=null;if(l.openResultId){let m=l.openResultId;a=Fe($(),je()).find(U=>U.id===m)||null,a||(l.openResultId=null)}let t,i,o,p=null,r={limited:!1};if(a)o=a.result,t=a.range,i=a.rowCount||0,p=a.daysCovered!=null?a.daysCovered:a.period&&a.period.daysCovered!=null?a.period.daysCovered:null,p==null&&(p=ve(t.from,t.to)+1),u.setCurrentResult(o);else{let m=u.periodRange();t=De($(),m.from,m.to),r={limited:t.limited};let E=B($()),U=re(t);if(U.length===0){if(r.limited&&E.historyDays)return Ee(t);if(re({from:"0000-01-01",to:"9999-12-31"}).length>0&&E.historyDays){let ue=ge($());if((ue?re({from:ue,to:$e()}):[]).length===0)return Ee(t)}return await ms()}i=os(t);let Z=I($(),"apiKeys")?Object.values(l.usage).flatMap(P=>P&&P.rows||[]):[];p=Ae(t,l.manual,Z);let q=l.location.area?l.areas.find(P=>P.id===l.location.area):null;try{o=await ae.estimate({rows:U,period:{from:t.from,to:t.to},context:{region:l.location.country||null,accountCountry:l.location.country||null,area:q?q.id:null,areaLabel:le()||(q?q.site:l.location.country?`${l.location.country} (no area set)`:null),lat:z()?l.location.lat:null,lon:z()?l.location.lon:null,locationSource:l.location.source||null}})}catch{return`<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1></div><section class="panel"><p class="err" role="alert">${typeof navigator<"u"&&navigator.onLine===!1?"Kleen could not load the estimate data while this browser is offline. Check your connection, then try again.":"Kleen could not build the estimate from these rows. Check the data and try again."}</p><p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="retry-route">Retry</button><a class="btn btn-secondary" href="#/">Open Connect</a></p></section></div>`}if(e!==u.getRenderSeq())return null;if(o&&o.unavailable)return Le(o,t,a);u.setCurrentResult(o)}if(e!==u.getRenderSeq())return null;if(o&&o.unavailable)return Le(o,t,a);if(u.setCurrentResult(o),u.setCurrentExport({result:o,range:{from:t.from,to:t.to},rowCount:i,daysCovered:p,savedId:a?a.id:null}),!l.sources||Object.keys(l.sources).length===0)try{l.sources=await ae.getSources()}catch{}if(l.locProvider=null,z()){let m=[...o.grid].sort((q,P)=>P.energy.mid-q.energy.mid),E=l.selectedCenter?m.find(q=>q.center.id===l.selectedCenter):null;E||(E=m[0]||null);let U=E?E.provider:"auto",Z=E?E.model:a&&a.models&&a.models[0]||o.byModel[0]&&o.byModel[0].model;if(Z)try{l.locProvider=await ae.resolveProviderLocation({lat:l.location.lat,lon:l.location.lon,provider:U,model:Z})}catch{l.locProvider=null}}if(e!==u.getRenderSeq())return null;let n=o.totals,d=o.routing||null,h=d&&d.vendorAverage?d.rangeLabel||"Vendor-average range":"",y=m=>h?`<span class="t-range-label">${s(h)}:</span> ${m}`:m,c=g(n.energy,"energy"),b=g(n.water.total,"water"),S=g(n.co2,"co2"),R=g(n.water.direct,"water"),C=g(n.water.indirect,"water"),L=v.bulbW/1e3,x=n.energy.low/L,F=n.energy.mid/L,ce=n.energy.high/L,j=v.co2PerGal/v.carMpg,de=n.co2.low/j,_=n.co2.mid/j,w=n.co2.high/j,O=n.water.total.low/v.bottleMl*1e3,H=n.water.total.mid/v.bottleMl*1e3,J=n.water.total.high/v.bottleMl*1e3,Q=n.tokens.in+n.tokens.out,qe=v.odysseyWordsLow*v.odysseyTpwLow,xe=v.odysseyWordsMid*v.odysseyTpwMid,Me=v.odysseyWordsHigh*v.odysseyTpwHigh,gs=Q/Me,Pe=Q/xe,bs=Q/qe,ys=Math.min(5,Math.ceil(H)),Ne="";for(let m=0;m<ys;m++)Ne+=Ce(H-m);let Oe=Math.min(2e3,Math.ceil(J)),Te="";for(let m=0;m<Oe;m++)Te+=Ce(1);let pe=!!l.eqOpen.bottles,fs=J>5?`<button type="button" class="eq-more-toggle" data-action="toggle-eq" data-eq="bottles" data-focus="eq-toggle-bottles" aria-expanded="${pe?"true":"false"}" aria-pressed="${pe?"true":"false"}" aria-controls="eq-panel-bottles">Show every bottle (${f(Oe)} at most use)<span class="eq-chev">${N.chevronDown}</span></button>
      <div class="eq-more-panel" id="eq-panel-bottles"${pe?"":" hidden"}><div class="eq-bottles mt8">${Te}</div>${J>2e3?'<p class="hint mt8">Showing the first 2,000 bottles.</p>':""}</div>`:"",ws=`<div class="eq-panel" id="eq-panel-energy"${Y("energy")}>
      <p class="eq-detail"><strong>≈ ${f(F)} hours</strong> of running a ${s(v.bulbName)}.</p>
      <p class="eq-range">Range: ${f(x)} – ${f(ce)} hours</p>
    </div>`,ks=`<div class="eq-panel" id="eq-panel-water"${Y("water")}>
      <p class="eq-detail"><strong>≈ ${f(H)} bottles</strong> of water (${v.bottleMl} mL each).</p>
      <p class="eq-range">Range: ${f(O)} – ${f(J)} bottles</p>
      <div class="eq-bottles" aria-hidden="true">${Ne}</div>
      ${fs}
    </div>`,Ss=`<div class="eq-panel" id="eq-panel-co2"${Y("co2")}>
      <p class="eq-detail"><strong>≈ ${f(_)} miles</strong> in a ${s(v.carName)}.</p>
      <p class="eq-range">Range: ${f(de)} – ${f(w)} miles</p>
    </div>`,Rs=`<div class="eq-panel" id="eq-panel-tokens"${Y("tokens")}>
      <p class="eq-detail"><strong>≈ ${ie(Pe)} copies</strong> of ${s(v.odysseyEdition)}.</p>
      <p class="eq-range">Range: ${hs(gs,bs)} copies</p>
      <p class="eq-range">Words per copy: ${v.odysseyWordsLow.toLocaleString("en-US")} – ${v.odysseyWordsHigh.toLocaleString("en-US")} (mid ${v.odysseyWordsMid.toLocaleString("en-US")})</p>
      <p class="eq-range">Tokens per copy: ≈ ${Math.round(qe).toLocaleString("en-US")} – ${Math.round(Me).toLocaleString("en-US")} (mid ≈ ${Math.round(xe).toLocaleString("en-US")})</p>
    </div>`,Cs=`<section class="panel" aria-label="Totals">
    <h2 class="sr-only">Totals</h2>
    <div class="totals">
      <div class="total">
        <div class="t-label"><span class="t-name">Tokens</span>${te(n)}</div>
        <div class="t-value-row"><span class="t-big">${T(Q)}</span><span class="t-eq">≈ ${ie(Pe)} copies of The Odyssey</span>${K("tokens","Token comparison details")}</div>
        <span class="t-range">in ${T(n.tokens.in)} · out ${T(n.tokens.out)}</span>
        ${Rs}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">Energy</span>${G()}</div>
        <div class="t-value-row"><span class="t-big">${c.mid}</span><span class="t-eq">≈ ${f(F)} h of a Philips 8 W LED bulb</span>${K("energy","Energy comparison details")}</div>
        <span class="t-range" data-range-label="${s(h)}">${y(c.range)}</span>
        ${ws}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">Water</span>${G()}</div>
        <div class="t-value-row"><span class="t-big">${b.mid}</span><span class="t-eq">≈ ${f(H)} bottles of water</span>${K("water","Water comparison details")}</div>
        <span class="t-range" data-range-label="${s(h)}">${y(b.range)}</span>
        ${ks}
        <span class="t-detail">direct ${R.mid} · indirect ${C.mid}</span>
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">CO2</span>${G()}</div>
        <div class="t-value-row"><span class="t-big">${S.mid}</span><span class="t-eq">≈ ${f(_)} mi in a 2026 Honda Pilot</span>${K("co2","CO2 comparison details")}</div>
        <span class="t-range" data-range-label="${s(h)}">${y(S.range)}</span>
        ${Ss}
      </div>
    </div>
  </section>`,Es=p??ve(t.from,t.to)+1,M=[];n.trainingShare&&M.push(k("Training share (optional, not added)",he(n.trainingShare,"energy"),fe("optional","Optional","hollow"))),n.embodied&&M.push(k("Embodied CO2 (optional, not added)",he(n.embodied,"co2"),fe("optional","Optional","hollow"))),M.push(k("Region split","Likely, see map","")),M.push(k("CO2",`<span title="${s(S.range)}">${S.mid}</span>`)),M.push(k("Indirect water",C.mid)),M.push(k("Direct water",R.mid)),M.push(k("Energy",c.mid));let Ls=`<section class="panel" aria-label="Reported and estimated">
    <div class="panel-head"><h2 class="section-title">Reported or estimated</h2></div>
    <div class="mve">
      <div>
        <h3>Reported or entered</h3>
        ${k("Tokens in",`<span>${A(n.tokens.in)}</span> ${te(n)}`)}
        ${k("Tokens out",`<span>${A(n.tokens.out)}</span> ${te(n)}`)}
        ${k("Requests",n.requests.value!=null?A(n.requests.value)+" "+we():"—")}
        ${k("Spend",n.spend.value!=null?We(n.spend.value)+" "+we():"—")}
        ${k("Days covered",A(Es))}
      </div>
      <div>
        <h3>Estimated</h3>
        ${M.join("")}
      </div>
    </div>
    ${o.notes&&o.notes.length?`<details class="mt12" ${o.notes.length<=3?"open":""}><summary class="hint" style="cursor:pointer">Engine notes (${o.notes.length})</summary><ul class="notes mt8" aria-label="Engine notes">${o.notes.map(m=>`<li>${s(m)}</li>`).join("")}</ul></details>`:""}
  </section>`,qs="",xs=`<section class="panel" aria-label="Estimate region">
    <div class="panel-head"><h2 class="section-title">Estimate region</h2><a class="btn btn-secondary btn-sm" href="#/regions">Open Regions</a></div>
    <p class="hint" data-estimate-region>${s(Qe(o))}</p>
  </section>`,Ms=`<section class="panel" aria-label="Model routing" data-model-routing>
    <div class="panel-head"><h2 class="section-title">Model routing</h2></div>
    ${d?`<p class="hint" data-model-region-pair>${s(d.pair||"")}</p>
    <p class="route-line" data-route-line data-model-routing-line>${s(d.line||"")}</p>
    ${d.rangeLabel?`<p class="hint route-range" data-routing-range-label>${s(d.rangeLabel)}</p>`:""}
    ${d.items&&d.items.length>1?`<ul class="route-items mt8">${d.items.map(m=>`<li><span class="route-item-pair">${s(m.pair||"")}</span> <span class="hint">${s(m.line||"")}</span></li>`).join("")}</ul>`:""}`:'<p class="hint" data-model-region-pair>Model routing not recorded for this saved result.</p>'}
  </section>`,Ps=`<section class="panel" aria-label="By region">
    <div class="panel-head"><h2 class="section-title">By region</h2><a class="btn btn-secondary btn-sm" href="#/regions">Open Regions</a></div>
  </section>`,Ns=`<div class="mt16">${u.mapMod.renderMapSection(o,Ze)}</div>`,Os=I($(),"exports")?`<section class="panel" aria-label="Export">
    <div class="panel-head"><h2 class="section-title">Export</h2></div>
    <p class="hint">${s(t.from)} to ${s(t.to)}. No keys.</p>
    <div class="export-row mt12">
      <button type="button" class="btn btn-secondary" data-action="export" data-kind="json">${N.download}Export JSON</button>
      <button type="button" class="btn btn-secondary" data-action="export" data-kind="csv">${N.download}Export CSV</button>
    </div>
    <p class="export-status" role="status">${s(l.exportStatus)}</p>
  </section>`:`<section class="panel" aria-label="Export">
    <div class="panel-head"><h2 class="section-title">Export</h2><span class="pill pill-optional">Locked</span></div>
    <p class="hint">${s(t.from)} to ${s(t.to)}.</p>
    <p class="lock-line mt8">${s(ee($(),"exports").text)}</p>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${s(ee($(),"exports").ctaLabel)}</a></p>
  </section>`,He=[...new Set((o.byModel||[]).map(m=>m.provider))],Ts=He.length?` Provider: ${He.map(m=>D(m)).join(", ")}${o.meta&&o.meta.providerMode==="auto"?" (auto)":""}.`:"",Hs=`${a?`Saved result from ${a.day}. `:""}${t.from} to ${t.to} · ${i} usage ${i===1?"row":"rows"}.${Ts}`,Us=`<div class="result-notes mt12">
    <p class="hint"><a class="inline-link" href="${Ue("/kleen/mockup/method/")}">Method</a></p>
  </div>`,Ws=!a&&!I($(),"apiKeys")&&ke()?`<section class="panel lock-box" aria-label="Plan provider key limit"><p class="hint">Provider keys on Trial and above. Saved keys are hidden on ${s(B($()).name)}. <a href="#/billing">See plans</a></p></section>`:"",Bs=`<section class="panel" aria-label="Save result">
    <div class="panel-head"><h2 class="section-title">Save result</h2><span class="pill pill-optional">${s(t.from)} to ${s(t.to)}</span></div>
    <div class="row-actions mt12">
      <button type="button" class="btn btn-primary" data-action="save-result">Save result</button>
    </div>
    <p class="hint mt8" role="status" data-save-note>${s(l.saveNote||"")}</p>
  </section>`;return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p>
      <h1>Results</h1>
      <p class="lead">${s(Hs)}</p>
    </div>
    ${a?`<section class="panel saved-banner" aria-label="Saved result"><p class="hint">Viewing a saved result from ${s(a.day)}. <button type="button" class="linkbtn" data-action="close-saved">Back to current calculation</button></p></section>`:""}
    ${Ws}
    <section aria-label="Period">${oe("r-")}${qs}</section>
    ${r.limited?`<section class="panel lock-box" aria-label="Plan history limit"><p class="hint">Free keeps ${B($()).historyDays} days. Showing ${s(t.from)} to ${s(t.to)}. <a href="${X("Personal")}">Upgrade to Personal</a> <a href="#/billing">See plans</a></p></section>`:""}
    ${Bs}
    ${xs}
    ${Ms}
    ${Cs}
    ${Us}
    ${Ps}
    ${Ls}
    ${ls(o)}
    ${Ns}
    ${ps(o)}
    ${Os}
  </div>`}return{viewResults:vs,chainPanel:cs,doExport:us}}export{Xs as createResults};
