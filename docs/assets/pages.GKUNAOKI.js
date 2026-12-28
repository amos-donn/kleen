import{a as yt,b as Tt,d as Na,e as dt,f as Rt}from"./chunk.W6GG3A54.js";import{a as Ra}from"./chunk.QKYN562I.js";import{B as Ca,C as Da,D as Zt,E as zt,F as pt,G as Ta,H as Qt,I as Y,J as Ot,K as Et,L as Oa,e as na,j as la,q as fa,r as ka,x as wa,y as xa,z as Sa}from"./chunk.PKFL6IYX.js";import"./chunk.3BHV7IKO.js";import{a as st,c as Ct,f as va,g as _t,h as Dt,i as ya}from"./chunk.DJWOAQ5M.js";import{A as vt,B as St,C as ma,D as ua,E as ba,F as Yt,G as ot,H as Gt,I as ha,K as rt,L as $a,N as Nt,g as oa,h as at,i as C,j as kt,k as ia,s as ca,t as z,u as ra,v as da,w as pa,x as Vt,y as wt,z as xt}from"./chunk.EIGT37PR.js";import{e as ga,g as Jt}from"./chunk.C2MQRZBB.js";import{a as Ea}from"./chunk.JJTZJYIO.js";import{a as t,b as tt,d as I,g as ct,h as aa,i as qt,j as lt,k as sa,l as $t,p as ea}from"./chunk.GGWITC7H.js";import{a as nt,b as ta}from"./chunk.RRHUPC23.js";async function Aa(i,n,d){let $=z(n),m=sa(),v=st(),b=rt(n,v),o=i.dash||{preset:"30d",trend:"day"},g=na(i,m),h=$t(m,-29),k=m;if(o.preset==="7d")h=$t(m,-6);else if(o.preset==="all")h="0000-01-01";else if(o.preset==="custom"){let a=la(i,"dash","",m);h=a.from,k=a.to}let D=!1;if($.historyDays){let a=ha(n);h<a&&(h=a,D=!0)}let r=va(b,h,k),x=Ct(r),S=r.length-x.length,w=Dt(x),u=o.trend==="week"?"week":"day",T=ya(x,u),M=x.map(a=>a.day||String(a.savedAt||"").slice(0,10)).filter(ea).sort(),U=o.preset==="all"&&!D&&M.length?M[0]:h,K=v.length-b.length,j=D||K>0,q=`<div class="period-row">
    <div class="seg" role="group" aria-label="Dashboard period">
      <button type="button" data-action="dash-period" data-value="7d" aria-pressed="${o.preset==="7d"}">7 days</button>
      <button type="button" data-action="dash-period" data-value="30d" aria-pressed="${o.preset==="30d"}">30 days</button>
      <button type="button" data-action="dash-period" data-value="all" aria-pressed="${o.preset==="all"}">All</button>
      <button type="button" data-action="dash-period" data-value="custom" aria-pressed="${o.preset==="custom"}">Custom</button>
    </div>
    <div class="seg" role="group" aria-label="Trend by">
      <button type="button" data-action="dash-trend" data-value="day" aria-pressed="${u==="day"}">By day</button>
      <button type="button" data-action="dash-trend" data-value="week" aria-pressed="${u==="week"}">By week</button>
    </div>
    ${o.preset==="custom"?`<div class="custom-dates">
      <label><span class="field-label">From</span>${zt({id:"dash-from",label:"From",error:g.fromErr,attrs:'data-dash-date="from" data-field="dash-from"',value:g.from,enter:"next"})}</label>
      <label><span class="field-label">To</span>${zt({id:"dash-to",label:"To",error:g.toErr,attrs:'data-dash-date="to" data-field="dash-to"',value:g.to,enter:"done"})}</label>
    </div>`:""}
  </div>`,G=r.length===0?"":` Showing ${r.length} of ${v.length} saved ${v.length===1?"result":"results"}${$.historyDays?` from ${t(h)} to ${t(k)}`:""}.`,B=j?`<section class="panel lock-box" aria-label="Plan history limits">
        <p class="hint">${$.historyDays?`Free keeps ${$.historyDays} days of history and ${$.maxSavedResults} saved results.`:""}${G} <a href="#/billing">See plans</a></p>
      </section>`:"",A=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Dashboard</h1>
    <p class="lead">Usage from saved results${r.length?` (${t(U)} to ${t(k)})`:""}.</p>
  </div>`,V=new Date().getMonth()===11?`<section class="panel wrapped-card" aria-label="Wrapped">
        <div class="panel-head"><h2 class="section-title">Wrapped ${new Date().getFullYear()}</h2><span class="pill pill-optional">December</span></div>
        <p class="hint">Your year in saved results.</p>
        <p class="mt12"><a class="btn btn-primary" href="#/wrapped/${new Date().getFullYear()}" data-focus="open-wrapped">Open Wrapped ${new Date().getFullYear()}</a></p>
      </section>`:"";if(b.length===0){let a=v.length>0,l=a?`${v.length} saved ${v.length===1?"result":"results"} outside your plan limits.${$.historyDays?` Free keeps the newest ${$.maxSavedResults} from the last ${$.historyDays} days.`:""}`:"",s=a?`${l}${i.savedNote?` ${i.savedNote}`:""}`:i.savedNote||"",e=a?`<section class="panel empty-state" aria-label="Saved results outside plan limits">
          <h2 class="panel-title">No saved results to show.</h2>
          <p class="hint mt8">${t(s)}</p>
          <p class="mt16"><a class="btn btn-primary" href="#/billing">See plans</a></p>
        </section>`:`<section class="panel empty-state" aria-label="No saved results">
          <h2 class="panel-title">No saved results yet.</h2>
          ${s?`<p class="hint mt8" role="status">${t(s)}</p>`:""}
          <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
        </section>`,y=(await Ra(d,{title:"Example estimate"})).replace(/<div class="stat-big">([^<]+)<\/div>/g,(N,_)=>{let Z=_.lastIndexOf(" ");return Z<0?N:`<div class="stat-big"><span class="example-num">${_.slice(0,Z)}</span> <span class="stat-unit">${_.slice(Z+1)}</span></div>`});return`<div class="stack">
      ${A}
      ${e}
      ${y}
      ${V}
    </div>`}if(r.length===0)return`<div class="stack">
      ${A}
      <section aria-label="Dashboard period">${q}</section>
      ${B}
      <section class="panel empty-state" aria-label="No saved results in period">
        <h2 class="panel-title">No saved results in this period.</h2>
        <p class="hint mt8">${b.length} saved ${b.length===1?"result":"results"} in total.</p>
        <p class="mt16"><button type="button" class="btn btn-primary" data-action="dash-period" data-value="all">Show all saved results</button></p>
      </section>
      ${V}
    </div>`;let R=w.totals,f=`<section class="panel" aria-label="Totals for the chosen period">
    <div class="panel-head"><h2 class="section-title">Totals</h2><span class="pill pill-measured">${R.count} counted</span></div>
    <div class="stats">
      ${Et("Energy","energy",R.energy,"")}
      ${Et("Water","water",R.water,"")}
      ${Et("CO2","co2",R.co2,"")}
    </div>
    <p class="hint mt12">Counted: ${ct(R.tokens.total)} tokens (in ${ct(R.tokens.in)}, out ${ct(R.tokens.out)})${R.requests!=null?`, ${aa(R.requests)} measured requests`:""}.${S>0?` ${S} overlapping ${S===1?"result counts":"results count"} once.`:""} <a class="inline-link" href="${nt("/kleen/mockup/method/")}">Method</a></p>
  </section>`,O=Math.max(...T.map(a=>a.energy.mid),0),p=new Map(T.map(a=>[a.key,a])),E=h,H=k;o.preset==="all"&&!D&&(E=M[0]||m,H=m);let J=[];if(u==="week"){let a=_t(E),l=_t(H),s=0;for(;a<=l&&s<3e3;)J.push(a),a=$t(a,7),s++}else{let a=E,l=0;for(;a<=H&&l<4e3;)J.push(a),a=$t(a,1),l++}let L=J.map(a=>({key:a,bucket:p.get(a)||{key:a,count:0,energy:{low:0,mid:0,high:0}}})),it=a=>new Date(a+"T00:00:00Z"),gt=a=>{let l=it(a);return Number.isNaN(l.getTime())?a:l.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric",timeZone:"UTC"})},It=a=>{let l=it(a);return Number.isNaN(l.getTime())?a:`Week of ${l.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric",timeZone:"UTC"})}`},Q=a=>{let l=it(a);return Number.isNaN(l.getTime())?a:l.toLocaleDateString("en-US",{month:"short",day:"numeric",timeZone:"UTC"})},Mt=a=>{let l=it(a);return Number.isNaN(l.getTime())?a:l.toLocaleDateString("en-US",{month:"short",timeZone:"UTC"})},W=L.length,mt=[];L.forEach((a,l)=>{a.bucket.count>0&&mt.push(l)});let et=mt.length===1,F=new Set,P=new Map,X=new Map,ut=new Set,ft=new Set(L.map(a=>a.key.slice(0,4))).size>1;if(u==="day"&&o.preset==="all"&&W>1){let a=[],l="";L.forEach((s,e)=>{let c=s.key.slice(0,7);c!==l&&(a.push(e),l=c)}),a.forEach((s,e)=>{F.add(s),P.set(s,Mt(L[s].key)),ft&&(e===0||L[s].key.slice(5,7)==="01")&&X.set(s,L[s].key.slice(0,4)),a.length>12&&e%2===1&&ut.add(s)})}else if(W<=8)L.forEach((a,l)=>{F.add(l),P.set(l,Q(a.key))});else{let a=Math.min(6,W);for(let l=0;l<a;l++){let s=a>1?Math.round(l*(W-1)/(a-1)):0;F.add(s),P.set(s,Q(L[s].key))}}if(W===1&&(F.add(0),P.set(0,Q(L[0].key))),et){let a=mt[0];if(W===1)F.add(0),P.set(0,Q(L[0].key));else if(F.has(a))P.set(a,Q(L[a].key));else{let l=-1,s=1/0;F.forEach(e=>{let c=Math.abs(e-a);c<s&&(s=c,l=e)}),l>=0&&s<=Math.max(2,Math.round(W/12))&&(F.delete(l),P.delete(l),X.delete(l),ut.delete(l)),F.add(a),P.set(a,Q(L[a].key))}ft&&X.set(a,L[a].key.slice(0,4))}let At=L.map(a=>{let l=a.bucket;if(!l||!l.count)return'<div class="trend-slot" aria-hidden="true"></div>';let s=I(l.energy,"energy"),e=O>0?Math.max(2,Math.round(l.energy.mid/O*100)):2,c=u==="week"?It(a.key):gt(a.key),y=`${c}: ${s.mid} energy, range ${s.range}${l.count>1?`, ${l.count} saved results`:""}`;return`<div class="trend-slot"><button type="button" class="trend-bar" aria-label="${t(y)}"><span class="trend-tip"><span class="trend-tip-date">${t(c)}</span><span class="trend-tip-value">${t(s.mid)}</span></span><span class="trend-stack" style="height:${e}%">${et?`<span class="trend-single-val">${t(s.mid)}</span>`:""}<span class="trend-fill"></span></span></button></div>`}).join(""),Xt=L.map((a,l)=>{let s=["trend-tick",l===0?"is-first":"",l===W-1?"is-last":"",ut.has(l)?"is-thin":""].filter(Boolean).join(" "),e=F.has(l),c=e?`<span class="trend-tick-main">${t(P.get(l)||"")}</span>`:"",y=e&&X.has(l)?`<span class="trend-tick-yr">${t(X.get(l))}</span>`:"";return`<span class="${s}">${c}${y}</span>`}).join(""),Pt=T.map(a=>{let l=I(a.energy,"energy"),s=I(a.water,"water"),e=I(a.co2,"co2"),c=u==="week"?`Week of ${a.key}`:a.key;return`<tr>
      <td class="num stack-lead-a" data-label="${u==="week"?"Week starting":"Day"}">${t(c)}</td>
      <td class="r num stack-pair" data-label="Saved"><span class="stack-val">${a.count}</span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${l.mid}<span class="range">${l.rangeNum} ${l.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${s.mid}<span class="range">${s.rangeNum} ${s.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${e.mid}<span class="range">${e.rangeNum} ${e.unit}</span></span></td>
    </tr>`}).join(""),bt=`<section class="panel trend-panel" aria-label="Trend">
    <div class="panel-head"><h2 class="section-title">Trend by ${u}</h2><span class="pill pill-estimated">Estimated</span></div>
    <div class="trend-chart" role="group" aria-label="Energy by ${u} chart">
      <span class="trend-hint" aria-hidden="true">Hover or focus a bar for the date and value.</span>
      <div class="trend-scroll" data-trend-scroll>
        <div class="trend-inner" style="--trend-cols:${W}">
          <div class="trend-plot">
            <div class="trend-grid" style="--trend-cols:${W}">${At}</div>
          </div>
          <div class="trend-axis" style="--trend-cols:${W}" aria-hidden="true">${Xt}</div>
        </div>
      </div>
    </div>
    <div class="table-wrap stack-wrap mt12">
      <table class="table stack-table">
        <caption class="sr-only">Energy trend by ${u}</caption>
        <thead><tr><th scope="col">${u==="week"?"Week starting":"Day"}</th><th scope="col" class="r">Saved</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${Pt}</tbody>
      </table>
    </div>
  </section>`,Ut=w.models.slice(0,5).map(a=>{let l=I(a.energy,"energy"),s=I(a.water,"water"),e=I(a.co2,"co2");return`<tr>
      <td class="stack-lead-a" data-label="Model"><span class="model-name">${t(Jt(a.model))}</span><span class="sub">${t(ga(a.provider))}</span></td>
      <td class="r num stack-pair" data-label="Tokens"><span class="stack-val">${ct(a.tokens)}<span class="range">${qt(a.share)} of tokens</span></span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${l.mid}<span class="range">${l.rangeNum} ${l.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${s.mid}<span class="range">${s.rangeNum} ${s.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${e.mid}<span class="range">${e.rangeNum} ${e.unit}</span></span></td>
    </tr>`}).join(""),jt=`<section class="panel" aria-label="Top models">
    <div class="panel-head"><h2 class="section-title">Top models</h2><span class="pill pill-estimated">Estimated</span></div>
    ${w.models.length===0?'<p class="hint">No model rows in these saved results.</p>':`<div class="table-wrap stack-wrap">
      <table class="table stack-table">
        <caption class="sr-only">Top models by energy use</caption>
        <thead><tr><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${Ut}</tbody>
      </table>
    </div>`}
  </section>`,ht=w.regions.slice(0,5).map(a=>{let l=I(a.energy,"energy"),s=I(a.water,"water"),e=I(a.co2,"co2");return`<tr>
      <td class="stack-lead-a" data-label="Data center"><span class="model-name">${t(a.name)}</span><span class="sub">${t(a.operator)} · ${t(a.region||a.country)}</span></td>
      <td class="r num stack-pair" data-label="Token share"><span class="stack-val">${qt(a.share)}<span class="range">of tokens</span></span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${l.mid}<span class="range">${l.rangeNum} ${l.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${s.mid}<span class="range">${s.rangeNum} ${s.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${e.mid}<span class="range">${e.rangeNum} ${e.unit}</span></span></td>
    </tr>`}).join(""),Bt=`<section class="panel" aria-label="Top regions">
    <div class="panel-head"><h2 class="section-title">Top regions</h2><span class="pill pill-estimated">Likely</span></div>
    ${w.regions.length===0?'<p class="hint">No region rows in these saved results.</p>':`<div class="table-wrap stack-wrap">
      <table class="table stack-table">
        <caption class="sr-only">Top data centers by energy use</caption>
        <thead><tr><th scope="col">Data center</th><th scope="col" class="r">Token share</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${ht}</tbody>
      </table>
    </div>`}
  </section>`,Wt=r.map(a=>{let l=a.result&&a.result.region,s=l&&l.mode==="selected"?` · Region ${t(l.name||l.code)}`:"",e=a.result&&a.result.routing||a.routing||null,c=e&&e.pair?e.pair:"",y=e&&e.line&&Da(e).line||"",N=c?`Period ${t(a.range.from)} to ${t(a.range.to)} · ${t(c)}`:`Period ${t(a.range.from)} to ${t(a.range.to)}${s}`,_=y?`${N} · ${t(y)}`:N,Z=I(a.energy,"energy"),Ht=I(a.water,"water"),Kt=I(a.co2,"co2"),La=(a.models||[]).map(Ma=>Jt(Ma)).join(", ")||"Unknown model",Ia=i.confirmDeleteId===a.id?`<tr class="confirm-row stack-confirm">
      <td colspan="7" class="stack-span">
        <div class="confirm-row-in">
          <p class="hint grow">Delete this saved result (${t(a.range.from)} to ${t(a.range.to)})? This cannot be undone.</p>
          <div class="row-actions">
            ${wt(n,"exports")?`<button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="json" data-id="${t(a.id)}">Export first (JSON)</button><button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="csv" data-id="${t(a.id)}">Export first (CSV)</button>`:""}
            <button type="button" class="btn btn-danger btn-sm" data-action="delete-saved-confirm" data-id="${t(a.id)}">Delete</button>
            <button type="button" class="btn btn-secondary btn-sm" data-action="delete-saved-cancel">Cancel</button>
          </div>
        </div>
      </td>
    </tr>`:"";return`<tr>
      <td class="num stack-lead-a" data-label="Saved">${t(a.day||String(a.savedAt).slice(0,10))}</td>
      <td class="stack-pair" data-label="Model"><span class="stack-val"><span class="model-name">${t(La)}</span><span class="sub" data-saved-pair="${t(c)}"${y?` data-saved-routing="${t(y)}"`:""}>${_}</span></span></td>
      <td class="r num stack-pair" data-label="Tokens"><span class="stack-val">${ct(a.tokens&&a.tokens.total||0)}</span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${Z.mid}<span class="range">${Z.rangeNum} ${Z.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${Ht.mid}<span class="range">${Ht.rangeNum} ${Ht.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${Kt.mid}<span class="range">${Kt.rangeNum} ${Kt.unit}</span></span></td>
      <td class="r stack-action"><div class="row-actions"><button type="button" class="btn btn-secondary btn-sm" data-action="open-saved" data-id="${t(a.id)}">Open</button><button type="button" class="btn btn-quiet btn-sm" data-action="delete-saved-ask" data-id="${t(a.id)}">Delete</button></div></td>
    </tr>${Ia}`}).join(""),Ft=`<section class="panel" aria-label="Saved results list">
    <div class="panel-head"><h2 class="section-title">Saved results</h2><span class="pill pill-measured">${r.length}</span></div>
    ${i.savedNote?`<p class="hint mt8" role="status">${t(i.savedNote)}</p>`:""}
    <div class="table-wrap stack-wrap mt12">
      <table class="table stack-table saved-table">
        <caption class="sr-only">Saved result rows</caption>
        <thead><tr><th scope="col">Saved</th><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
        <tbody>${Wt}</tbody>
      </table>
    </div>
  </section>`;return`<div class="stack">
    ${A}
    <section aria-label="Dashboard period">${q}</section>
    ${B}
    ${f}
    ${bt}
    <div class="dash-cols">
      ${jt}
      ${Bt}
    </div>
    ${Ft}
    ${V}
  </div>`}async function Pa(i,n){let d=i.integrations&&i.integrations.apps||{},$=i.fields||{},m=[{id:"slack",name:"Slack",label:"Channel",def:"#ai-footprint",opts:[["daily","Daily summary"],["weekly","Weekly summary"]]},{id:"sheets",name:"Google Sheets",label:"Spreadsheet",def:"AI footprint",opts:[["save","On save"],["daily","Daily"]]},{id:"webhook",name:"Webhook",label:"Endpoint URL",def:"https://hooks.myteam.dev/kleen",opts:[["save","On save"],["daily","Daily"]]}],v=i.intTestSaved||{};return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
      <h1>Integrations</h1>
      <p class="lead"><span class="pill pill-optional">Preview</span> Slack, Google Sheets and webhook settings.</p>
    </div>
    <div class="int-list">${m.map(o=>{let g=d[o.id],h=!!(g&&g.connected),k=h?"":String($[`int-${o.id}-target`]||""),D=!h&&k.trim()!=="",r=h?g.target:k,x=h?g.when||o.opts[0][0]:$[`int-${o.id}-when`]||o.opts[0][0],S=i.integrationSaved&&i.integrationSaved.app===o.id?i.integrationsNote:"",w=h?"saved":D?"dirty":"not saved";return`<section class="int-row" aria-label="${t(o.name)}" data-status="${w}">
        <div class="int-id">
          <h2 class="int-name">${t(o.name)}</h2><span class="int-state">${h?"Saved":D?"Unsaved changes":"Not saved"}</span>
        </div>
        <div class="int-form">
          <label><span class="field-label">${t(o.label)}</span><input class="input" id="int-${o.id}-target" data-field="int-${o.id}-target" type="${o.id==="webhook"?"url":"text"}" inputmode="${o.id==="webhook"?"url":"text"}" enterkeyhint="done" value="${t(r)}" placeholder="Example: ${t(o.def)}" autocomplete="off"${h?" disabled":""}></label>
          <label><span class="field-label">When</span><select class="input" id="int-${o.id}-when" data-field="int-${o.id}-when"${h?" disabled":""}>${o.opts.map(([u,T])=>`<option value="${u}"${x===u?" selected":""}>${T}</option>`).join("")}</select></label>
        </div>
        <div class="int-act">
          <p class="row-actions">${h?`<button type="button" class="btn btn-secondary btn-sm${v[o.id]?" btn-wrap":""}" data-action="int-test" data-id="${o.id}">${v[o.id]?"Saved to Inbox":"Save test to Inbox"}</button><button type="button" class="btn btn-quiet btn-sm" data-action="int-disconnect" data-id="${o.id}">Remove</button>`:D?`<button type="button" class="btn btn-primary btn-sm" data-action="int-connect" data-id="${o.id}">Save in browser</button>`:`<button type="button" class="btn btn-secondary btn-sm" data-action="int-connect" data-id="${o.id}" disabled aria-disabled="true">Save in browser</button>`}</p>
          ${S?`<p class="hint mt8" data-int-result role="status">${t(S)}</p>`:""}
        </div>
      </section>`}).join("")}</div>
  </div>`}var Lt=[["value","Value",12],["impactLite","Impact Lite",16],["impact","Impact",20]];async function Ua(i,n){let{default:d}=await import("./ledger-payments.YKKQE7UK.js"),$=rt(n,st()),m=Ct($),b=Dt(m).totals,o=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Carbon</p>
    <h1>Carbon test batches</h1>
    <p class="lead">${b.count>0?"Test orders from saved results.":"No saved result linked - test order only."} Public ledger batches are demo test batches with no registry record.</p>
  </div>`,g=I(b.co2,"co2"),h=b.co2.mid/1e6,k=b.co2.low/1e6,D=b.co2.high/1e6,r=p=>tt(p,3),x=p=>Number(p)>0&&Number(p)<.001?"<0.001":r(p),S=(p,E)=>{let H=Number(p),J=Number(E);return J>0&&J<.001?"<0.001":`${H>0&&H<.001?"<0.001":r(H)} – ${r(J)}`},w=p=>`${(Number(p)||0).toLocaleString("en-US",{minimumFractionDigits:1,maximumFractionDigits:1})} kg`,u=b.count===0?`<section class="panel empty-state" aria-label="No saved usage">
        <h2 class="panel-title">No saved result linked - test order only.</h2>
        <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
      </section>`:`<section class="panel carbon-saved-panel" aria-label="Saved usage">
        <div class="panel-head"><h2 class="section-title">CO2 from saved results</h2><span class="pill pill-estimated">Estimated</span></div>
        <div class="stats stats-2 carbon-stats">
          <div class="stat">
            <div class="stat-head"><span class="stat-name">Total CO2</span></div>
            <div class="stat-big">${g.mid}</div>
            <div class="stat-range">Range ${g.range}</div>
          </div>
          <div class="stat">
            <div class="stat-head"><span class="stat-name">Test tonnes (tCO2e)</span><span class="pill pill-optional">1 tCO2e test batch = 1,000 kg CO2</span></div>
            <div class="stat-big">${x(h)} tCO2e test batch</div>
            <div class="stat-range">Range ${S(k,D)} tCO2e</div>
          </div>
        </div>
        <p class="hint mt8">These are tCO2e test batch estimates, not registry credits; public ledger batches are demo test batches with no registry record.</p>
      </section>`,T=Tt().filter(p=>p.kind==="credit"),M=T.reduce((p,E)=>p+(Number(E.tonnes)||0),0),U=T.reduce((p,E)=>p+(Number(E.amountUsd)||0),0),K=i.fields||{},j=K["cr-portfolio"]||"value",q=K["cr-tonnes"]!==void 0?K["cr-tonnes"]:"1",G=Lt.find(p=>p[0]===j)||Lt[0],B=Number(q)>0?Number(q)*G[2]:0,A=T.map(p=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${t(dt(p))}</td>
      <td class="stack-pair" data-label="Order"><span class="stack-val"><span class="model-name">${t(p.id)}</span><span class="sub">${t(p.portfolioName||p.portfolio)}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${t(tt(Number(p.tonnes)||0,3))} t</span></td>
      <td class="r num stack-pair" data-label="Amount"><span class="stack-val">${t(lt(Number(p.amountUsd)||0))}</span></td>
      <td class="r stack-action"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${t(p.id)}">Download receipt</button></td>
    </tr>`).join(""),V=d.filter(p=>p.status==="paid"),R=p=>Qt(p,"Not issued (test ledger)"),f=p=>{let E=[];return E.push(`Project ${R(p.projectName)}`),E.push(`Registry ${R(p.registryName)}`),E.push(`Retirement date ${R(p.retirementDate)}`),E.join(" · ")},O=V.map(p=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${t(Ta(p.ts))}</td>
      <td class="stack-pair" data-label="Batch"><span class="stack-val"><span class="model-name">${t(p.id)}</span><span class="sub">${t(p.portfolioName||p.portfolio)}</span>${f(p)?`<span class="batch-registry-note">${t(f(p))}</span>`:""}</span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${t(w(p.paidOffKg||p.kg))}</span></td>
      <td class="stack-pair" data-label="Reference"><span class="stack-val">${t(Qt(p.referenceId))}</span></td>
    </tr>`).join("");return`<div class="stack">
    ${o}
    ${u}
    <div class="dash-cols">
      <section class="panel" aria-label="Test order">
        <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-optional">1 tCO2e test batch = 1,000 kg CO2</span></div>
        <div class="int-form">
          <label><span class="field-label">Portfolio</span><select class="input" id="cr-portfolio" data-field="cr-portfolio">${Lt.map(([p,E,H])=>`<option value="${p}"${j===p?" selected":""}>${E} · $${H} per tonne</option>`).join("")}</select></label>
          <label><span class="field-label">Tonnes of CO2</span><input class="input mono" id="cr-tonnes" data-field="cr-tonnes" type="number" inputmode="decimal" enterkeyhint="done" autocomplete="off" min="0.01" step="0.01" value="${t(q)}"></label>
        </div>
        <p class="hint mt8">Test total: <strong class="mono" id="cr-total">${t(lt(B))}</strong></p>
        <p class="hint mt8">Batch weights are rounded to the nearest kg; portfolio prices are assumptions.</p>
        <p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="credits-buy">Start test order</button></p>
        ${i.creditsNote?`<p class="hint mt8" role="status">${t(i.creditsNote)}</p>`:""}
      </section>
      <section class="panel" aria-label="Test receipts">
        <div class="panel-head"><h2 class="section-title">Test receipts</h2><span class="pill pill-measured">${T.length}</span></div>
        ${T.length===0?'<p class="hint">No test orders yet.</p>':`<p class="hint">Test tonnes: <strong class="mono">${t(tt(M,3))} tCO2e</strong> · ${t(lt(U))}.</p><div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Carbon test batch receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">CO2</th><th scope="col" class="r">Amount</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${A}</tbody></table></div>`}
      </section>
    </div>
    <section class="panel" aria-label="Carbon ledger">
      <div class="panel-head"><h2 class="section-title">Public ledger test batches</h2><span class="pill pill-measured">${V.length} demo test</span></div>
      <p class="hint mt8">Demo test batches with no registry record.</p>
      ${O?`<div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Public ledger test batches</caption><thead><tr><th scope="col">Date</th><th scope="col">Batch</th><th scope="col" class="r">CO2</th><th scope="col">Reference</th></tr></thead><tbody>${O}</tbody></table></div>`:""}
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="${nt("/kleen/ledger/")}">View the public ledger</a></p>
    </section>
  </div>`}function ja(i,n){let d=n&&Array.isArray(n.members)?n.members:[];return[{id:"self",email:i.email||"Account",role:i.role,status:"active",self:!0},...d]}function Ba(i,n){let d=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Team</h1>
    <p class="lead">Members, roles and seats in this workspace.</p>
  </div>`;if(!wt(n,"teamDashboard"))return`<div class="stack">${d}
      <section class="panel lock-box" aria-label="Team is locked on Business">
        <div class="lock-head"><h2 class="section-title">Team is locked on Business</h2><span class="pill pill-optional">Locked</span></div>
        <p class="lock-line mt8">Team holds a shared member list, roles and ${C.business.seats} seats.</p>
        <p class="hint mt8">Business unlocks the team list, roles and ${C.business.seats} seats. You are on ${t(z(n).name)}.</p>
        <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">See Business plans</a></p>
      </section>
    </div>`;let $=z(n),m=ja(n,i.team),v=Nt(n,i.team),b=$.seats,o=typeof b=="number"&&v>=b,g=m[0],h=ua(n),k=ba(n)&&vt(n),D=m.map(u=>{let T=!!u.self,M;return T||!h?M=`<span class="role-tag">${t(Yt(u.role))}</span>`:M=`<select class="input input-sm" data-role-for="${t(u.id)}" aria-label="Role for ${t(u.email)}">
        <option value="owner" ${u.role==="owner"?"selected":""}>Owner</option>
        <option value="member" ${u.role==="member"?"selected":""}>Member</option>
        <option value="viewer" ${u.role==="viewer"?"selected":""}>Viewer</option>
      </select>`,`<tr>
      <td class="stack-lead-a" data-label="Person"><span class="model-name">${t(u.email)}</span>${T?'<span class="sub">You</span>':""}</td>
      <td class="stack-pair" data-label="Role"><span class="stack-val">${M}</span></td>
      <td class="stack-pair" data-label="Status"><span class="stack-val"><span class="pill ${u.status==="active"?"pill-connected":"pill-off"}">${u.status==="active"?"Active":"In team list"}</span></span></td>
      <td class="r stack-action">${!T&&h?`<button type="button" class="btn btn-quiet btn-sm" data-action="team-remove" data-id="${t(u.id)}" aria-label="Remove ${t(u.email)}">Remove</button>`:""}</td>
    </tr>`}).join(""),r=typeof b=="number"?`${v} of ${b} included ${b===1?"seat":"seats"} used.`:`${v} ${v===1?"seat":"seats"} used. Seats for ${t($.name)} are set by custom terms.`,x=i.fields||{},S=x["team-role-select"]==="viewer"?"viewer":"member",w=vt(n)?k?`<div class="invite-grid">
          <label><span class="field-label">Email</span><input class="input" id="team-email" data-field="team-email" type="email" inputmode="email" enterkeyhint="send" autocomplete="off" placeholder="name@company.com" value="${t(x["team-email"]||"")}"></label>
          <label><span class="field-label">Role</span><select class="input" id="team-role-select" data-field="team-role-select">
            <option value="member" ${S==="member"?"selected":""}>Member</option>
            <option value="viewer" ${S==="viewer"?"selected":""}>Viewer</option>
          </select></label>
          <div class="invite-act"><button type="button" class="btn btn-primary" data-action="team-invite"${o?' disabled aria-disabled="true"':""}>Add to team list</button></div>
        </div>
        ${o?`<p class="hint mt8">All included seats are in use.${typeof $.seats=="number"?" More seats are available on Enterprise.":""}</p>`:""}`:`<p class="hint">${t(ot(n)||"Only owners and members can invite.")}</p>`:`<p class="hint">${t(ot(n))}</p>`;return`<div class="stack">
    ${d}
    ${Ot(n)}
    <section class="panel" aria-label="Seats">
      <div class="panel-head"><h2 class="section-title">Seats</h2><span class="pill pill-measured">${t($.name)}</span></div>
      <p class="hint">${r}</p>
      <div class="meter mt12" role="img" aria-label="${v} of ${typeof b=="number"?b:"custom"} seats used">
        <div class="meter-track"><span class="meter-fill" style="width:${typeof b=="number"?Math.min(100,Math.round(v/b*100)):v>0?100:0}%"></span></div>
        <div class="meter-meta"><span>${v} used</span><span>${typeof b=="number"?`${b} included`:"Custom terms"}</span></div>
      </div>
    </section>
    <section class="panel" aria-label="View as role">
      <div class="panel-head"><h2 class="section-title">Your role</h2></div>
      <div class="period-row mt12">
        <div class="seg" role="group" aria-label="View as role">
          ${["owner","member","viewer"].map(u=>`<button type="button" data-action="set-role" data-role="${u}" aria-pressed="${n.role===u}">${Yt(u)}</button>`).join("")}
        </div>
      </div>
      ${ot(n)?`<p class="hint mt8">${t(ot(n))}</p>`:""}
    </section>
    <section class="panel" aria-label="Members">
      <div class="panel-head"><h2 class="section-title">Members</h2><span class="pill pill-measured">${m.length}</span></div>
      <div class="table-wrap stack-wrap">
        <table class="table stack-table team-table">
          <caption class="sr-only">Team members</caption>
          <thead><tr><th scope="col">Email</th><th scope="col">Role</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
          <tbody>${D}</tbody>
        </table>
      </div>
      ${i.teamMemberNote?`<p class="hint mt8" role="status">${t(i.teamMemberNote)}</p>`:""}
    </section>
    <section class="panel" aria-label="Invite">
      <div class="panel-head"><h2 class="section-title">Add to team list</h2><span class="pill pill-optional">Team list</span></div>
      <div class="mt12">${w}</div>
      ${i.teamInviteNote?`<p class="hint mt8" role="status">${t(i.teamInviteNote)}</p>`:""}
    </section>
  </div>`}function Wa(i,n){let d=z(n),$=ra(n),m=ca(n),v=st(),b=rt(n,v).length,o=Object.keys(i.keys||{}).filter(s=>i.keys[s]).length,g=Nt(n,i.team),h=ma(n),k=da(n),D=pa(n),r=n.plan==="trial"?k?`<section class="panel lock-box" aria-label="Trial ended"><p class="hint">Trial ended ${t(Vt(n))}. You are on Free.</p></section>`:`<section class="panel trial-panel" aria-label="Trial countdown"><p class="hint"><strong class="k-inline">Trial:</strong> ${D} ${D===1?"day":"days"} left, ends ${t(Vt(n))}.</p></section>`:"",x=s=>ta(s,"/kleen/#/billing"),S=m==="personal"||m==="business",w=!!n.canceled,u=n.renewalAt||(n.purchasedAt?n.purchasedAt+30*Ca:null),T=n.accessEnds||u,M=pt(T),U=pt(u),K=at.indexOf(m),j=m==="business"?"personal":m==="personal"||m==="trial"?"free":"",q=at.map(s=>{let e=C[s],c=m===s,y="";return c?y="":s==="trial"?y=m==="free"?n.signedIn?'<button type="button" class="btn btn-primary btn-sm" data-action="start-trial">Start 14 day trial</button>':`<a class="btn btn-primary btn-sm" href="${x("Trial")}">Start 14 day trial</a>`:'<button type="button" class="btn btn-quiet btn-sm" disabled aria-disabled="true" title="Trial is available on Free">Start 14 day trial</button>':s==="personal"?y=m==="business"?'<button type="button" class="btn btn-quiet btn-sm" data-action="downgrade-ask" data-plan="personal">Downgrade to Personal</button>':'<button type="button" class="btn btn-primary btn-sm" data-action="checkout-plan" data-plan="personal">Choose Personal</button>':s==="business"?y='<button type="button" class="btn btn-primary btn-sm" data-action="checkout-plan" data-plan="business">Choose Business</button>':s==="free"?y=n.signedIn&&K>at.indexOf("free")?'<button type="button" class="btn btn-quiet btn-sm" data-action="downgrade-ask" data-plan="free">Switch to Free</button>':"":y=`<a class="btn btn-secondary btn-sm" href="${nt("/kleen/contact/")}">Contact Kleen</a>`,`<div class="plan-card${c?" is-current":""}" role="group" aria-label="${t(e.name)} plan${c?", current plan":""}">
      <span class="plan-top"><span class="plan-name">${t(e.name)}</span></span>
      <span class="plan-who">${t(e.who)}</span>
      <span class="plan-price">${t(e.price)}</span>
      <div class="plan-act">${c?'<span class="plan-current">Current</span>':y}</div>
    </div>`}).join(""),G=n.signedIn&&n.role!=="owner"?ot(n)||"Only an owner can change the plan.":"";function B(s,e,c=null,y=!1){let N=typeof c=="number";return`<div class="usage-row${N?" has-meter":""}">
      <div class="usage-top">
        <span class="usage-name">${t(s)}</span>
        ${y?'<span class="pill pill-optional">Locked</span>':""}
        ${N?`<span class="usage-meter" aria-hidden="true"><span style="width:${c}%"></span></span>`:""}
        <span class="usage-val num">${t(e)}</span>
      </div>
    </div>`}let A=d.maxSavedResults,V=typeof A=="number",R=V&&A>0?Math.min(100,Math.round(b/A*100)):null,f=V?`${b} / ${A}`:`${b} / Unlimited`,O=d.historyDays?`${d.historyDays} days`:"Full history",p=typeof d.seats=="number",E=d.teamDashboard&&p&&d.seats>0?Math.min(100,Math.round(g/d.seats*100)):null,H=!d.teamDashboard,J=!d.apiKeys,L=H?kt("teamDashboard"):p?`${g} / ${d.seats}`:`${g} / Custom seats`,it=d.apiKeys?`${o} connected`:kt("apiKeys"),gt=xt(n),It=!d.exports,Q=d.exports?"On":gt?"Last export only":kt("exports"),Mt=`<section class="panel" aria-label="Usage against plan limits">
    <div class="panel-head"><h2 class="section-title">Usage against plan limits</h2></div>
    <div class="usage-list">
      ${B("Saved results",f,R)}
      ${B("History kept",O)}
      ${B("Seats in team list",L,E,H)}
      ${B("Provider keys",it,null,J)}
      ${B("Exports",Q,null,It)}
    </div>
  </section>`,W=(s,e)=>`<svg class="cmp-mark" role="img" aria-label="${t(s)}: Yes for ${t(e)}" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>`,mt=(s,e)=>`<svg class="cmp-mark is-no" role="img" aria-label="${t(s)}: No for ${t(e)}" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 6l12 12M18 6l-12 12"/></svg>`,et=(s,e,c)=>c?W(s.name,e):mt(s.name,e),F=[["Who it is for",s=>t(s.who)],["Price",s=>t(s.price)],["Account",s=>t(s.account)],["Enter tokens by hand",(s,e)=>et(s,e,!0)],["Provider keys",(s,e)=>et(s,e,s.apiKeys)],["History kept",s=>t(s.historyDays?`${s.historyDays} days`:"Full")],["Saved results",s=>t(s.maxSavedResults?String(s.maxSavedResults):"Unlimited")],["Exports (JSON and CSV)",(s,e)=>et(s,e,s.exports)],["API and SDK",()=>"Preview"],["Integrations",()=>"Preview"],["Carbon credit purchase",()=>"Test"],["Seats in team list",s=>t(s.teamDashboard?typeof s.seats=="number"?s.id==="business"?`${s.seats} seats included`:String(s.seats):"Custom seats":"No team list")],["Team workspace and dashboard",(s,e)=>et(s,e,s.teamDashboard)]],P=["free","personal"],X=(s,e)=>`<label class="compare-m-pick"><span class="compare-m-label">Plan ${s.toUpperCase()}</span><select class="input compare-m-select" data-compare-select="${s}" aria-label="Plan ${s.toUpperCase()}">${at.map(c=>`<option value="${t(C[c].name)}"${c===e?" selected":""}>${t(C[c].name)}</option>`).join("")}</select></label>`,ut=`<div class="matrix-compact" data-compare-m>
      <div class="compare-m-picks">${X("a",P[0])}${X("b",P[1])}</div>
      <table class="compare-m-table">
        <caption class="sr-only">Compare two Kleen plans</caption>
        <thead><tr><th scope="col">Feature</th>${P.map((s,e)=>`<th scope="col" data-compare-head="${e===0?"a":"b"}">${t(C[s].name)}</th>`).join("")}</tr></thead>
        <tbody>
          ${F.map(([s,e])=>`<tr><th scope="row">${t(s)}</th>${P.map((c,y)=>{let N=e(C[c],s);return`<td${/class="cmp-mark is-no"/.test(N)?' class="no"':/class="cmp-mark"/.test(N)?' class="yes"':""} data-compare-cell="${y===0?"a":"b"}">${N}</td>`}).join("")}</tr>`).join("")}
        </tbody>
      </table>
    </div>`,ft=`<section class="panel" aria-label="Plan matrix">
    <div class="panel-head"><h2 class="section-title">Compare plans</h2><span class="pill pill-optional">Prices</span></div>
    <p class="hint mt8 matrix-note">Carbon test batch orders are demo test orders with no registry record.</p>
    <div class="table-wrap matrix-wrap">
      <table class="table matrix-table">
        <caption class="sr-only">Compare plans</caption>
        <thead><tr><th scope="col">Feature</th>${at.map(s=>`<th scope="col" class="${s===m?"is-current":""}">${t(C[s].name)}${s===m?'<span class="sub">Current</span>':""}</th>`).join("")}</tr></thead>
        <tbody>
          ${F.map(([s,e])=>`<tr><th scope="row">${t(s)}</th>${at.map(c=>`<td class="${c===m?"is-current":""}" data-plan="${t(C[c].name)}">${e(C[c],s)}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
      ${ut}
    </div>
  </section>`,At=s=>{let e=d,c=C[s];if(!c)return"";let y=_=>_?"On":"Locked",N=[];return e.price!==c.price&&N.push(["Price",`${e.price} -> ${c.price}`]),e.historyDays!==c.historyDays&&N.push(["History kept",`${e.historyDays?`${e.historyDays} days`:"Full"} -> ${c.historyDays?`${c.historyDays} days`:"Full"}`]),N.push(["Saved results",`${typeof e.maxSavedResults=="number"?e.maxSavedResults:"Unlimited"} -> ${typeof c.maxSavedResults=="number"?c.maxSavedResults:"Unlimited"}`]),e.exports!==c.exports&&N.push(["Exports (JSON and CSV)",`${y(e.exports)} -> ${y(c.exports)}`]),e.apiKeys!==c.apiKeys&&N.push(["Provider keys",`${y(e.apiKeys)} -> ${y(c.apiKeys)}`]),e.teamDashboard!==c.teamDashboard&&N.push(["Team workspace and dashboard",`${y(e.teamDashboard)} -> ${y(c.teamDashboard)}`]),e.seats!==c.seats&&N.push(["Seats",`${typeof e.seats=="number"?e.seats:"Custom"} -> ${typeof c.seats=="number"?c.seats:"Custom"}`]),e.support!==c.support&&N.push(["Support",`${e.support} -> ${c.support}`]),N.map(([_,Z])=>`<tr><th scope="row">${t(_)}</th><td>${t(Z)}</td></tr>`).join("")},Pt=i.downgrade&&C[i.downgrade]&&i.downgrade!==m&&at.indexOf(i.downgrade)<K?(()=>{let s=C[i.downgrade],e=!s.exports&&d.exports?"Last export stays available for 30 days.":"";return`<section class="panel lock-box" aria-label="Downgrade preview">
      <div class="lock-head"><h2 class="section-title">Downgrade to ${t(s.name)}?</h2><span class="pill pill-optional">Before you confirm</span></div>
      <p class="hint mt8">What changes:</p>
      <div class="table-wrap mt12" tabindex="0" role="region" aria-label="Downgrade changes">
        <table class="table"><caption class="sr-only">Plan changes after downgrade</caption><thead><tr><th scope="col">Feature</th><th scope="col">Now -> After</th></tr></thead><tbody>${At(i.downgrade)}</tbody></table>
      </div>
      <p class="hint mt8">${e}${e?" Older or over-limit data stays hidden.":""}</p>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="downgrade-confirm" data-plan="${t(i.downgrade)}">Confirm downgrade to ${t(s.name)}</button>
        <button type="button" class="btn btn-secondary" data-action="downgrade-cancel">Keep ${t(d.name)}</button>
      </div>
    </section>`})():"",bt=Tt(),Ut=bt.map(s=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${t(dt(s))}</td>
      <td class="stack-pair" data-label="Order"><span class="stack-val"><span class="model-name">${t(s.id)}</span><span class="sub">${t(s.title)}</span></span></td>
      <td class="r num stack-pair" data-label="Amount"><span class="stack-val">${t(Rt(s.amountUsd))}</span></td>
      <td class="r stack-action"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${t(s.id)}">Download receipt</button></td>
    </tr>`).join(""),jt=`<section class="panel" aria-label="Receipts">
    <div class="panel-head"><h2 class="section-title">Receipts</h2><span class="pill pill-measured">${bt.length}</span></div>
    ${bt.length===0?'<p class="hint mt8">No receipts yet.</p>':`<div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Plan and credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">Amount</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${Ut}</tbody></table></div>`}
  </section>`,ht=Oa(),Bt=gt?`<section class="panel" aria-label="Last export">
    <div class="panel-head"><h2 class="section-title">Last export</h2><span class="pill pill-optional">30 day access</span></div>
    <p class="hint">Available until ${t(pt(n.exportGraceUntil))}.</p>
    ${ht?`<p class="hint mt8">${t(ht.name)} · saved ${t(String(ht.at||"").slice(0,10))}</p><p class="mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="export-last">Download last export</button></p>`:'<p class="hint mt8">No export file saved before the downgrade.</p>'}
  </section>`:"",Wt=n.signedIn?`<p class="hint mt8">Signed in as ${t(n.email||"Account")}.</p>`:n.email?`<p class="hint mt8">Signed out. ${t(n.email)}. <a href="${ia}">Sign in</a></p>`:'<p class="hint mt8">Browser only. No account yet.</p>',Ft=S?`<div class="mt12">
    ${w?`<p class="hint"><strong class="k-inline">Renewal canceled.</strong> ${t(d.name)} stays active until ${t(M)}.</p>
         <p class="mt8"><button type="button" class="btn btn-secondary btn-sm" data-action="resume-renewal">Resume renewal</button></p>`:`<p class="hint"><strong class="k-inline">Renewal:</strong> ${U?t(U):"not set"}.</p>`}
    <div class="row-actions mt12">
      ${w?"":'<button type="button" class="btn btn-secondary btn-sm" data-action="cancel-renewal">Cancel renewal</button>'}
      ${j?`<button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="${t(j)}">Downgrade to ${t(C[j].name)}</button>`:""}
    </div>
  </div>`:m==="trial"&&j?'<div class="row-actions mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="free">Downgrade to Free</button></div>':"",a=`<section class="panel" aria-label="Kleen Chat preview">
    <div class="panel-head"><h2 class="section-title">Kleen Chat</h2><span class="pill pill-optional">Preview</span></div>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="${nt("/kleen/mockup/chat/")}">Open Kleen Chat preview</a></p>
  </section>`,l=`${d.price}.`;return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Billing</h1>
      <p class="lead">Current plan, usage and limits. Carbon test batches are demo test orders with no registry record.</p>
    </div>
    ${r}
    <section class="panel" aria-label="Current plan">
      <div class="panel-head"><h2 class="section-title">Current plan</h2><span class="pill pill-measured">${t(d.name)}</span></div>
      <p class="hint"><strong class="k-inline">${t(d.name)}</strong> · ${t(l)}</p>
      ${Wt}
      ${Ft}
      ${Pt}
    </section>
    ${Bt}
    ${jt}
    <section class="panel" aria-label="Change plan">
      <div class="panel-head"><h2 class="section-title">Change plan</h2></div>
      ${G?`<p class="hint">${t(G)}</p>`:""}
      <p class="hint plans-demo-line">Demo price · test checkout.</p>
      <div class="plan-grid mt12">${q}</div>
    </section>
    ${Mt}
    ${a}
    ${ft}
  </div>`}function Fa(i,n){let d=i.checkout;if(!d)return'<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Checkout</h1></div><section class="panel"><p class="hint">No checkout is open.</p><p class="mt12"><a class="btn btn-primary" href="#/billing">Go to Billing</a></p></section></div>';if(d.receiptId){let r=Na(d.receiptId);if(r){let x=Number(r.tonnes)||0,S=r.kind==="credit"?`${tt(x,3)} tCO2e test batch (not retired)`:`${C[r.plan||"personal"]?C[r.plan||"personal"].name:"Kleen"} plan test order`;return`<div class="stack">
        <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Test receipt</h1><p class="lead">${t(r.id)}</p></div>
        <section class="panel" aria-label="Test receipt" data-receipt="${t(r.id)}">
          <div class="panel-head"><h2 class="section-title">${t(r.title)}</h2><span class="pill pill-measured">${t(r.id)}</span></div>
          <div class="mt12">
            ${Y("Order number",t(r.id))}
            ${Y("Test amount",t(Rt(r.amountUsd)))}
            ${Y("Date",t(dt(r)))}
            ${Y("Item",t(S))}
            ${Y("Status","Test order")}
            ${r.kind==="credit"?`${Y("Reference",t(r.referenceId||yt))}${Y("Project",t(r.projectName||yt))}${Y("Registry",t(r.registryName||yt))}${Y("Retirement date",t(r.retirementDate||yt))}`:""}
            ${r.cardLast4?Y("Card",`test card ending ${t(r.cardLast4)}`):""}
          </div>
          <div class="row-actions mt12">
            <button type="button" class="btn btn-primary" data-action="download-receipt" data-id="${t(r.id)}">Download receipt</button>
            <a class="btn btn-secondary" href="#/billing">Go to Billing</a>
            ${r.kind==="credit"?'<a class="btn btn-secondary" href="#/carbon">Go to Carbon</a>':""}
          </div>
        </section>
      </div>`}}let $=d.kind==="credit",m=$?null:C[d.plan]||C.personal,v=$?Number(d.amountUsd)||0:oa[d.plan]||0,b=$?`${tt(Number(d.tonnes)||0,3)} tCO2e test batch`:`${m.name} test order`,o=Number(d.tonnes)||0,g=$?`${d.portfolioName||"Carbon"} portfolio · ${tt(o,3)} tCO2e test batch at $${d.pricePerTonne} per tonne. Not a registry credit.`:`$${v} per month for the ${m.name} plan.`,h=i.fields||{},k=i.checkoutError?`<p class="key-status error mt8" role="alert">${t(i.checkoutError)}${i.checkoutOffline?' <button type="button" class="btn btn-secondary btn-sm" data-action="checkout-confirm">Retry</button>':""}</p>`:"",D=$?"#/carbon":"#/billing";return`<div class="stack checkout">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Checkout</p>
      <h1>Test checkout</h1>
      <p class="lead">${t(g)}</p>
    </div>
    <section class="panel" aria-label="Test order summary">
      <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-measured">${t(b)}</span></div>
      <p class="hint mt8">Test total <strong class="mono">${t(lt(v))}</strong></p>
    </section>
    <section class="panel" aria-label="Card details">
      <div class="panel-head"><h2 class="section-title">Card</h2></div>
      <p class="hint">Test card: 4242 4242 4242 4242, any future date, any 3 digits.</p>
      <div class="int-form mt12">
        <label><span class="field-label">Name on card</span><input class="input" id="co-name" data-field="co-name" type="text" autocomplete="off" value="${t(h["co-name"]||"")}"></label>
        <label><span class="field-label">Card number</span><input class="input mono" id="co-card" data-field="co-card" type="text" inputmode="numeric" autocomplete="off" placeholder="4242 4242 4242 4242" value="${t(h["co-card"]||"")}"></label>
        <label><span class="field-label">Expiry</span><input class="input mono" id="co-exp" data-field="co-exp" type="text" inputmode="numeric" autocomplete="off" placeholder="MM/YY" maxlength="5" value="${t(h["co-exp"]||"")}"></label>
        <label><span class="field-label">CVC</span><input class="input mono" id="co-cvc" data-field="co-cvc" type="text" inputmode="numeric" autocomplete="off" placeholder="123" maxlength="4" value="${t(h["co-cvc"]||"")}"></label>
      </div>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="checkout-confirm">Confirm test order · ${t(lt(v))}</button>
        <button type="button" class="btn btn-secondary" data-action="checkout-cancel">Cancel</button>
      </div>
      ${i.checkoutError?k:""}
    </section>
  </div>`}function Ha(i,n){let d=z(n),$=St(n),m=vt(n),v=d.workspace&&$&&m,b=d.workspace?null:Gt(n,"workspace"),o=d.workspace?$?"":"Only an owner can rename the workspace.":"",g=$a(n),h=i.fields||{},k=h["ws-name"]!==void 0?h["ws-name"]:g,D=v&&k.trim()!==g.trim(),r=i.location||{},x=new Map;for(let f of i.areas||[])f.kind!=="anchor"&&f.countryCode&&f.country&&x.set(f.countryCode,f.country);let S=[...x.entries()].sort((f,O)=>f[1].localeCompare(O[1])),w='<option value="">No country selected</option>'+S.map(([f,O])=>`<option value="${t(f)}" ${r.country===f?"selected":""}>${t(O)}</option>`).join(""),u="";if(r.country){let f=(i.areas||[]).filter(O=>O.countryCode===r.country&&O.kind!=="anchor");f.length&&(u=`<label><span class="field-label">Area</span><select class="input" id="set-area" data-setting="region-area">
        <option value="">Default area for this country</option>
        ${f.map(O=>`<option value="${t(O.id)}" ${r.area===O.id?"selected":""}>${t(O.site)}</option>`).join("")}
      </select></label>`)}let T=r.country?S.find(([f])=>f===r.country)?.[1]||r.country:"",M=r.place||r.area&&(i.areas||[]).find(f=>f.id===r.area)?.site||T||"Not set",U=d.exports,K=xt(n),j=U?null:Gt(n,"exports"),q=U?"JSON. Saved keys are left out.":K?`Last export available until ${pt(n.exportGraceUntil)}.`:"",G=St(n)&&m,B=G?"":"Only an owner can clear browser data.",A=!!(n.email||n.name||n.plan!=="free"),V=A&&St(n)&&m,R=f=>i.settingsNote&&i.noteAt===f?`<p class="hint mt8" role="status">${t(i.settingsNote)}</p>`:"";return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Settings</h1>
      <p class="lead">Workspace, region, units and stored data.</p>
    </div>
    ${Ot(n)}
    <section class="panel" aria-label="Tour">
      <div class="panel-head"><h2 class="section-title">Tour</h2><span class="pill pill-optional">4 steps</span></div>
      <p class="hint">Name, region, first estimate and connections.</p>
      <p class="mt12"><button type="button" class="btn btn-secondary" id="show-tour-btn" data-action="show-tour">Show the tour</button></p>
    </section>
    <section class="panel" aria-label="Workspace">
      <div class="panel-head"><h2 class="section-title">Workspace</h2>${b?Zt(b):`<span class="pill pill-optional">${t(d.name)}</span>`}</div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Workspace name</span><input class="input${v?"":" is-locked"}" id="ws-input" data-field="ws-name" data-ws-value="${t(g)}" type="text" maxlength="60" autocomplete="off" enterkeyhint="done" value="${t(k)}"${v?"":" disabled"}></label>
        <button type="button" class="btn btn-primary" data-action="save-workspace"${D?"":' hidden disabled aria-disabled="true"'}>Save name</button>
      </div>
      ${b?`<div class="row-actions mt8"><a class="btn btn-secondary btn-sm" href="#/billing">${t(b.ctaLabel)}</a></div>`:""}
      ${o?`<p class="hint mt8">${o}</p>`:b?"":'<p class="hint mt8">Shown in the top bar.</p>'}
      ${R("workspace")}
    </section>
    <section class="panel" aria-label="Default region">
      <div class="panel-head"><h2 class="section-title">Default region</h2><span class="pill ${M==="Not set"?"pill-optional":"pill-measured"}">${t(M)}</span></div>
      <p class="hint">Sets the region for Results and Regions.</p>
      <div class="location-grid mt12">
        <label><span class="field-label">Country</span><select class="input" id="set-country" data-setting="region-country"${m?"":" disabled"}>${w}</select></label>
        ${u}
      </div>
      ${R("region")}
    </section>
    <section class="panel" aria-label="Units">
      <div class="panel-head"><h2 class="section-title">Display units</h2><span class="pill pill-optional">Metric</span></div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Units</span><select class="input" id="set-units" disabled aria-disabled="true"><option value="metric">Metric: kWh, L, kg CO2</option></select></label>
      </div>
      <p class="hint mt8">Wh or kWh, L, g or kg.</p>
    </section>
    <section class="panel" aria-label="Export all data">
      <div class="panel-head"><h2 class="section-title">Export all data</h2>${U?'<span class="pill pill-measured">Included</span>':Zt(j)}</div>
      ${q?`<p class="hint">${t(q)}</p>`:""}
      <div class="row-actions mt12">
        <button type="button" class="btn btn-secondary${U?"":" is-locked"}" data-action="export-all"${U?"":' disabled aria-disabled="true"'}>Export all data (JSON)</button>
        ${j?`<a class="btn btn-secondary" href="#/billing">${K?"Open Billing":t(j.ctaLabel)}</a>`:""}
      </div>
      ${R("export")}
    </section>
    <section class="panel" aria-label="Clear browser data">
      <div class="panel-head"><h2 class="section-title">Clear browser data</h2><span class="pill pill-rejected">Cannot be undone</span></div>
      <p class="hint">Removes saved results, keys, plan, receipts, Inbox items and settings. Opens in a clean Free state.</p>
      ${G&&i.confirmClear?`<div class="confirm-row mt12"><p class="hint grow">Clear everything stored by Kleen in this browser?</p>${U?'<button type="button" class="btn btn-secondary" data-action="export-all">Export all data first (JSON)</button>':""}<button type="button" class="btn btn-danger" data-action="clear-confirm">Clear everything</button><button type="button" class="btn btn-secondary" data-action="clear-cancel">Cancel</button></div>`:`<p class="mt12"><button type="button" class="btn btn-danger" data-action="clear-ask"${G?"":' disabled aria-disabled="true"'}>Clear browser data</button></p>`}
      ${B?`<p class="hint mt8">${t(B)}</p>`:""}
    </section>
    <section class="panel" aria-label="Delete account">
      <div class="panel-head"><h2 class="section-title">Delete account</h2>${A?'<span class="pill pill-rejected">Cannot be undone</span>':'<span class="pill pill-optional">None</span>'}</div>
      ${A?`<p class="hint">Deletes ${t(n.email||"this account")} and all Kleen data in this browser. Theme choice stays.</p>
          ${V?i.confirmDelete?'<div class="confirm-row mt12"><p class="hint grow">Delete this account and all Kleen account data in this browser? This cannot be undone.</p><button type="button" class="btn btn-danger" data-action="delete-account-confirm">Delete account and data</button><button type="button" class="btn btn-secondary" data-action="delete-account-cancel">Cancel</button></div>':'<p class="mt12"><button type="button" class="btn btn-danger" data-action="delete-account-ask">Delete account</button></p>':'<p class="hint mt8">Only an owner can delete the account.</p>'}`:'<p class="hint">No account is stored in this browser.</p>'}
    </section>
  </div>`}function Ka(i){return String(i??"").replace(/\s*·\s*/g," · ").replace(/^[ \t]+/,"").replace(/·\u00a0+$/,"")}function qa(i){let n=ka(),d=n.items,$=wa(n),m=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Inbox</h1>
    <p class="lead">App notifications, newest first.</p>
  </div>`;if(!d.length)return`<div class="stack">
      ${m}
      <section class="panel empty-state walk-host" aria-label="No notifications">
        ${Ea({titleId:"inbox-empty-title",title:"No notifications yet.",lede:"Inbox shows saved results, plan notes and trial reminders. Start with one request.",steps:[["Enter use","Type input and output tokens, or add a provider key."],["Choose region","Keep default routing, or pick a country."],["Compare","Read the range, then save the result for Inbox."]],ctaHtml:'<a class="btn btn-primary" href="#/">Run your first calculation</a>'})}
      </section>
    </div>`;let v=st(),b=d.map(o=>{let g=!o.read,h=o.text;if(o.kind==="saved"&&/Saved one result|Region:|Model routing:|No region selected/.test(o.text)){let r=/^Result saved for (\d{4}-\d{2}-\d{2}) to (\d{4}-\d{2}-\d{2})$/.exec(o.title),x=r?v.find(w=>w.range&&w.range.from===r[1]&&w.range.to===r[2]&&w.result&&w.result.totals):null,S=x?fa(x.result):"";S&&(h=S)}let k="";o.action&&o.action.href?k=`<a class="linkbtn" href="${t(o.action.href)}" data-action="inbox-open-link" data-id="${t(o.id)}">${t(o.action.label)}</a>`:o.action&&o.action.action&&(k=`<button type="button" class="linkbtn" data-action="${t(o.action.action)}" data-id="${t(o.id)}">${t(o.action.label)}</button>`);let D=g?`<button type="button" class="linkbtn" data-action="inbox-read" data-id="${t(o.id)}">Mark read</button>`:'<span class="inbox-read-state">Read</span>';return`<li class="inbox-item${g?" is-unread":""}">
      <span class="inbox-ico" aria-hidden="true">${xa(o.kind)}</span>
      <div class="inbox-main">
        <div class="inbox-top">
          <h3 class="inbox-title">${t(o.title)}</h3>
          ${g?'<span class="inbox-unread"><span class="inbox-dot" aria-hidden="true"></span>Unread</span>':""}
        </div>
        <p class="inbox-text">${t(Ka(h))}</p>
        <div class="inbox-meta">
          <time datetime="${t(o.at)}">${t(Sa(o.at))}</time>
          <span class="inbox-actions">${k}${D}</span>
        </div>
      </div>
    </li>`}).join("");return`<div class="stack">
    ${m}
    <section class="panel" aria-label="Notifications">
      <div class="panel-head">
        <h2 class="section-title">Notifications</h2>
        <div class="inbox-tools">
          <span class="pill ${$?"pill-measured":"pill-optional"}">${$?`${$} unread`:"All read"}</span>
          <button type="button" class="btn btn-secondary btn-sm" data-action="inbox-read-all"${$?"":' disabled aria-disabled="true"'}>Mark all read</button>
        </div>
      </div>
      ${i&&i.inboxNote?`<p class="hint inbox-note" role="status">${t(i.inboxNote)}</p>`:""}
      <ul class="inbox-list" role="list">${b}</ul>
    </section>
  </div>`}export{Lt as CARBON_PORTFOLIOS,Wa as viewBilling,Ua as viewCarbon,Fa as viewCheckout,Aa as viewDashboard,qa as viewInbox,Pa as viewIntegrations,Ha as viewSettings,Ba as viewTeam};
