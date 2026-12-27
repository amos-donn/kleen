import{a as z,b as Ua,d as Et,e as $a,f as ja}from"./chunk.UTOJKZMU.js";import{a as At}from"./chunk.FLQ2JNXD.js";import{b as dt,c as pt,e as Dt,f as Ct,l as Rt,m as Tt,n as Ot,o as Lt,p as It,q as st,r as et,s as va,t as Mt,u as nt,v as G,w as Ba,x as Wa,y as Pt}from"./chunk.CXOK64N3.js";import"./chunk.3BHV7IKO.js";import{a as oa,c as Aa,f as xt,g as at,h as Pa,i as St}from"./chunk.32ILYB4T.js";import{A as wa,B as Ia,C as yt,D as gt,E as ft,F as Qa,G as pa,H as Xa,I as kt,K as ha,L as wt,N as Ma,g as mt,h as la,i as A,j as Oa,k as ut,s as bt,t as ta,u as ht,v as $t,w as vt,x as za,y as Ea,z as La}from"./chunk.RJUVREWP.js";import{d as Nt,f as tt}from"./chunk.4C2DYMQE.js";import{a,b as na,d as B,g as ua,h as it,i as Za,j as da,k as ct,l as ba,p as rt}from"./chunk.7UU5SSWB.js";import{a as ea,b as ot}from"./chunk.RRHUPC23.js";async function Wt(n,e,c){let b=ta(e),p=ct(),y=oa(),h=ha(e,y),s=n.dash||{preset:"30d",trend:"day"},g=ba(p,-29),$=p;if(s.preset==="7d")g=ba(p,-6);else if(s.preset==="all")g="0000-01-01";else if(s.preset==="custom"){let t=pt(s.from,s.to,p);g=t.from,$=t.to}let D=s.from!=null&&String(s.from).trim()!==""?String(s.from).trim():ba(p,-29),E=s.to!=null&&String(s.to).trim()!==""?String(s.to).trim():p,r=n.fields["dash-from"]!==void 0?n.fields["dash-from"]:D,S=n.fields["dash-to"]!==void 0?n.fields["dash-to"]:E,w=dt(r,S,p),R=n.dateErrors["dash-from"]!==void 0?n.dateErrors["dash-from"]:w.fromErr,f=n.dateErrors["dash-to"]!==void 0?n.dateErrors["dash-to"]:w.toErr,T=!1;if(b.historyDays){let t=kt(e);g<t&&(g=t,T=!0)}let N=xt(h,g,$),L=Aa(N),V=N.length-L.length,P=Pa(L),C=s.trend==="week"?"week":"day",W=St(L,C),U=L.map(t=>t.day||String(t.savedAt||"").slice(0,10)).filter(rt).sort(),F=s.preset==="all"&&!T&&U.length?U[0]:g,Q=y.length-h.length,_=T||Q>0,k=`<div class="period-row">
    <div class="seg" role="group" aria-label="Dashboard period">
      <button type="button" data-action="dash-period" data-value="7d" aria-pressed="${s.preset==="7d"}">7 days</button>
      <button type="button" data-action="dash-period" data-value="30d" aria-pressed="${s.preset==="30d"}">30 days</button>
      <button type="button" data-action="dash-period" data-value="all" aria-pressed="${s.preset==="all"}">All</button>
      <button type="button" data-action="dash-period" data-value="custom" aria-pressed="${s.preset==="custom"}">Custom</button>
    </div>
    <div class="seg" role="group" aria-label="Trend by">
      <button type="button" data-action="dash-trend" data-value="day" aria-pressed="${C==="day"}">By day</button>
      <button type="button" data-action="dash-trend" data-value="week" aria-pressed="${C==="week"}">By week</button>
    </div>
    ${s.preset==="custom"?`<div class="custom-dates">
      <label><span class="field-label">From</span>${et({id:"dash-from",label:"From",error:R,attrs:'data-dash-date="from" data-field="dash-from"',value:r,enter:"next"})}</label>
      <label><span class="field-label">To</span>${et({id:"dash-to",label:"To",error:f,attrs:'data-dash-date="to" data-field="dash-to"',value:S,enter:"done"})}</label>
    </div>`:""}
  </div>`,i=N.length===0?"":` Showing ${N.length} of ${y.length} saved ${y.length===1?"result":"results"}${b.historyDays?` from ${a(g)} to ${a($)}`:""}.`,I=_?`<section class="panel lock-box" aria-label="Plan history limits">
        <p class="hint">${b.historyDays?`Free keeps ${b.historyDays} days of history and ${b.maxSavedResults} saved results.`:""}${i} <a href="#/billing">See plans</a></p>
      </section>`:"",J=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Dashboard</h1>
    <p class="lead">Usage from saved results${N.length?` (${a(F)} to ${a($)})`:""}.</p>
  </div>`,X=new Date().getMonth()===11?`<section class="panel wrapped-card" aria-label="Wrapped">
        <div class="panel-head"><h2 class="section-title">Wrapped ${new Date().getFullYear()}</h2><span class="pill pill-optional">December</span></div>
        <p class="hint">Your year in saved results.</p>
        <p class="mt12"><a class="btn btn-primary" href="#/wrapped/${new Date().getFullYear()}" data-focus="open-wrapped">Open Wrapped ${new Date().getFullYear()}</a></p>
      </section>`:"";if(h.length===0){let t=y.length>0,l=t?`${y.length} saved ${y.length===1?"result":"results"} outside your plan limits.${b.historyDays?` Free keeps the newest ${b.maxSavedResults} from the last ${b.historyDays} days.`:""}`:"",d=t?`${l}${n.savedNote?` ${n.savedNote}`:""}`:n.savedNote||"",v=t?`<section class="panel empty-state" aria-label="Saved results outside plan limits">
          <h2 class="panel-title">No saved results to show.</h2>
          <p class="hint mt8">${a(d)}</p>
          <p class="mt16"><a class="btn btn-primary" href="#/billing">See plans</a></p>
        </section>`:`<section class="panel empty-state" aria-label="No saved results">
          <h2 class="panel-title">No saved results yet.</h2>
          ${d?`<p class="hint mt8" role="status">${a(d)}</p>`:""}
          <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
        </section>`,Z=(await At(c,{title:"Example estimate"})).replace(/<div class="stat-big">([^<]+)<\/div>/g,(Ta,ka)=>{let ra=ka.lastIndexOf(" ");return ra<0?Ta:`<div class="stat-big"><span class="example-num">${ka.slice(0,ra)}</span> <span class="stat-unit">${ka.slice(ra+1)}</span></div>`});return`<div class="stack">
      ${J}
      ${v}
      ${Z}
      ${X}
    </div>`}if(N.length===0)return`<div class="stack">
      ${J}
      <section aria-label="Dashboard period">${k}</section>
      ${I}
      <section class="panel empty-state" aria-label="No saved results in period">
        <h2 class="panel-title">No saved results in this period.</h2>
        <p class="hint mt8">${h.length} saved ${h.length===1?"result":"results"} in total.</p>
        <p class="mt16"><button type="button" class="btn btn-primary" data-action="dash-period" data-value="all">Show all saved results</button></p>
      </section>
      ${X}
    </div>`;let H=P.totals,Ha=`<section class="panel" aria-label="Totals for the chosen period">
    <div class="panel-head"><h2 class="section-title">Totals</h2><span class="pill pill-measured">${H.count} counted</span></div>
    <div class="stats">
      ${Wa("Energy","energy",H.energy,"")}
      ${Wa("Water","water",H.water,"")}
      ${Wa("CO2","co2",H.co2,"")}
    </div>
    <p class="hint mt12">Counted: ${ua(H.tokens.total)} tokens (in ${ua(H.tokens.in)}, out ${ua(H.tokens.out)})${H.requests!=null?`, ${it(H.requests)} measured requests`:""}.${V>0?` ${V} overlapping ${V===1?"result counts":"results count"} once.`:""} <a class="inline-link" href="${ea("/kleen/mockup/method/")}">Method</a></p>
  </section>`,xa=Math.max(...W.map(t=>t.energy.mid),0),Sa=new Map(W.map(t=>[t.key,t])),ya=g,ga=$;s.preset==="all"&&!T&&(ya=U[0]||p,ga=p);let fa=[];if(C==="week"){let t=at(ya),l=at(ga),d=0;for(;t<=l&&d<3e3;)fa.push(t),t=ba(t,7),d++}else{let t=ya,l=0;for(;t<=ga&&l<4e3;)fa.push(t),t=ba(t,1),l++}let O=fa.map(t=>({key:t,bucket:Sa.get(t)||{key:t,count:0,energy:{low:0,mid:0,high:0}}})),aa=t=>new Date(t+"T00:00:00Z"),ma=t=>{let l=aa(t);return Number.isNaN(l.getTime())?t:l.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric",timeZone:"UTC"})},Na=t=>{let l=aa(t);return Number.isNaN(l.getTime())?t:`Week of ${l.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric",timeZone:"UTC"})}`},sa=t=>{let l=aa(t);return Number.isNaN(l.getTime())?t:l.toLocaleDateString("en-US",{month:"short",day:"numeric",timeZone:"UTC"})},Ka=t=>{let l=aa(t);return Number.isNaN(l.getTime())?t:l.toLocaleDateString("en-US",{month:"short",timeZone:"UTC"})},q=O.length,Da=[];O.forEach((t,l)=>{t.bucket.count>0&&Da.push(l)});let Ca=Da.length===1,K=new Set,Y=new Map,ia=new Map,ca=new Set,Ra=new Set(O.map(t=>t.key.slice(0,4))).size>1;if(C==="day"&&s.preset==="all"&&q>1){let t=[],l="";O.forEach((d,v)=>{let M=d.key.slice(0,7);M!==l&&(t.push(v),l=M)}),t.forEach((d,v)=>{K.add(d),Y.set(d,Ka(O[d].key)),Ra&&(v===0||O[d].key.slice(5,7)==="01")&&ia.set(d,O[d].key.slice(0,4)),t.length>12&&v%2===1&&ca.add(d)})}else if(q<=8)O.forEach((t,l)=>{K.add(l),Y.set(l,sa(t.key))});else{let t=Math.min(6,q);for(let l=0;l<t;l++){let d=t>1?Math.round(l*(q-1)/(t-1)):0;K.add(d),Y.set(d,sa(O[d].key))}}if(q===1&&(K.add(0),Y.set(0,sa(O[0].key))),Ca){let t=Da[0];if(q===1)K.add(0),Y.set(0,sa(O[0].key));else if(K.has(t))Y.set(t,sa(O[t].key));else{let l=-1,d=1/0;K.forEach(v=>{let M=Math.abs(v-t);M<d&&(d=M,l=v)}),l>=0&&d<=Math.max(2,Math.round(q/12))&&(K.delete(l),Y.delete(l),ia.delete(l),ca.delete(l)),K.add(t),Y.set(t,sa(O[t].key))}Ra&&ia.set(t,O[t].key.slice(0,4))}let qa=O.map(t=>{let l=t.bucket;if(!l||!l.count)return'<div class="trend-slot" aria-hidden="true"></div>';let d=B(l.energy,"energy"),v=xa>0?Math.max(2,Math.round(l.energy.mid/xa*100)):2,M=C==="week"?Na(t.key):ma(t.key),Z=`${M}: ${d.mid} energy, range ${d.range}${l.count>1?`, ${l.count} saved results`:""}`;return`<div class="trend-slot"><button type="button" class="trend-bar" aria-label="${a(Z)}"><span class="trend-tip"><span class="trend-tip-date">${a(M)}</span><span class="trend-tip-value">${a(d.mid)}</span></span><span class="trend-stack" style="height:${v}%">${Ca?`<span class="trend-single-val">${a(d.mid)}</span>`:""}<span class="trend-fill"></span></span></button></div>`}).join(""),Va=O.map((t,l)=>{let d=["trend-tick",l===0?"is-first":"",l===q-1?"is-last":"",ca.has(l)?"is-thin":""].filter(Boolean).join(" "),v=K.has(l),M=v?`<span class="trend-tick-main">${a(Y.get(l)||"")}</span>`:"",Z=v&&ia.has(l)?`<span class="trend-tick-yr">${a(ia.get(l))}</span>`:"";return`<span class="${d}">${M}${Z}</span>`}).join(""),lt=W.map(t=>{let l=B(t.energy,"energy"),d=B(t.water,"water"),v=B(t.co2,"co2"),M=C==="week"?`Week of ${t.key}`:t.key;return`<tr>
      <td class="num stack-lead-a" data-label="${C==="week"?"Week starting":"Day"}">${a(M)}</td>
      <td class="r num stack-pair" data-label="Saved"><span class="stack-val">${t.count}</span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${l.mid}<span class="range">${l.rangeNum} ${l.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${d.mid}<span class="range">${d.rangeNum} ${d.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${v.mid}<span class="range">${v.rangeNum} ${v.unit}</span></span></td>
    </tr>`}).join(""),Ya=`<section class="panel trend-panel" aria-label="Trend">
    <div class="panel-head"><h2 class="section-title">Trend by ${C}</h2><span class="pill pill-estimated">Estimated</span></div>
    <div class="trend-chart" role="group" aria-label="Energy by ${C} chart">
      <span class="trend-hint" aria-hidden="true">Hover or focus a bar for the date and value.</span>
      <div class="trend-plot">
        <div class="trend-grid" style="--trend-cols:${q}">${qa}</div>
      </div>
      <div class="trend-axis" style="--trend-cols:${q}" aria-hidden="true">${Va}</div>
    </div>
    <div class="table-wrap stack-wrap mt12">
      <table class="table stack-table">
        <caption class="sr-only">Energy trend by ${C}</caption>
        <thead><tr><th scope="col">${C==="week"?"Week starting":"Day"}</th><th scope="col" class="r">Saved</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${lt}</tbody>
      </table>
    </div>
  </section>`,Ga=P.models.slice(0,5).map(t=>{let l=B(t.energy,"energy"),d=B(t.water,"water"),v=B(t.co2,"co2");return`<tr>
      <td class="stack-lead-a" data-label="Model"><span class="model-name">${a(tt(t.model))}</span><span class="sub">${a(Nt(t.provider))}</span></td>
      <td class="r num stack-pair" data-label="Tokens"><span class="stack-val">${ua(t.tokens)}<span class="range">${Za(t.share)} of tokens</span></span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${l.mid}<span class="range">${l.rangeNum} ${l.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${d.mid}<span class="range">${d.rangeNum} ${d.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${v.mid}<span class="range">${v.rangeNum} ${v.unit}</span></span></td>
    </tr>`}).join(""),o=`<section class="panel" aria-label="Top models">
    <div class="panel-head"><h2 class="section-title">Top models</h2><span class="pill pill-estimated">Estimated</span></div>
    ${P.models.length===0?'<p class="hint">No model rows in these saved results.</p>':`<div class="table-wrap stack-wrap">
      <table class="table stack-table">
        <caption class="sr-only">Top models by energy use</caption>
        <thead><tr><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${Ga}</tbody>
      </table>
    </div>`}
  </section>`,m=P.regions.slice(0,5).map(t=>{let l=B(t.energy,"energy"),d=B(t.water,"water"),v=B(t.co2,"co2");return`<tr>
      <td class="stack-lead-a" data-label="Data center"><span class="model-name">${a(t.name)}</span><span class="sub">${a(t.operator)} · ${a(t.region||t.country)}</span></td>
      <td class="r num stack-pair" data-label="Token share"><span class="stack-val">${Za(t.share)}<span class="range">of tokens</span></span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${l.mid}<span class="range">${l.rangeNum} ${l.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${d.mid}<span class="range">${d.rangeNum} ${d.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${v.mid}<span class="range">${v.rangeNum} ${v.unit}</span></span></td>
    </tr>`}).join(""),u=`<section class="panel" aria-label="Top regions">
    <div class="panel-head"><h2 class="section-title">Top regions</h2><span class="pill pill-estimated">Likely</span></div>
    ${P.regions.length===0?'<p class="hint">No region rows in these saved results.</p>':`<div class="table-wrap stack-wrap">
      <table class="table stack-table">
        <caption class="sr-only">Top data centers by energy use</caption>
        <thead><tr><th scope="col">Data center</th><th scope="col" class="r">Token share</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${m}</tbody>
      </table>
    </div>`}
  </section>`,x=N.map(t=>{let l=t.result&&t.result.region,d=l&&l.mode==="selected"?` · Region ${a(l.name||l.code)}`:"",v=t.result&&t.result.routing||t.routing||null,M=v&&v.pair?v.pair:"",Z=v&&v.line&&It(v).line||"",Ta=M?`Period ${a(t.range.from)} to ${a(t.range.to)} · ${a(M)}`:`Period ${a(t.range.from)} to ${a(t.range.to)}${d}`,ka=Z?`${Ta} · ${a(Z)}`:Ta,ra=B(t.energy,"energy"),_a=B(t.water,"water"),Ja=B(t.co2,"co2"),Ut=(t.models||[]).map(Bt=>tt(Bt)).join(", ")||"Unknown model",jt=n.confirmDeleteId===t.id?`<tr class="confirm-row stack-confirm">
      <td colspan="7" class="stack-span">
        <div class="confirm-row-in">
          <p class="hint grow">Delete this saved result (${a(t.range.from)} to ${a(t.range.to)})? This cannot be undone.</p>
          <div class="row-actions">
            ${Ea(e,"exports")?`<button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="json" data-id="${a(t.id)}">Export first (JSON)</button><button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="csv" data-id="${a(t.id)}">Export first (CSV)</button>`:""}
            <button type="button" class="btn btn-danger btn-sm" data-action="delete-saved-confirm" data-id="${a(t.id)}">Delete</button>
            <button type="button" class="btn btn-secondary btn-sm" data-action="delete-saved-cancel">Cancel</button>
          </div>
        </div>
      </td>
    </tr>`:"";return`<tr>
      <td class="num stack-lead-a" data-label="Saved">${a(t.day||String(t.savedAt).slice(0,10))}</td>
      <td class="stack-pair" data-label="Model"><span class="stack-val"><span class="model-name">${a(Ut)}</span><span class="sub" data-saved-pair="${a(M)}"${Z?` data-saved-routing="${a(Z)}"`:""}>${ka}</span></span></td>
      <td class="r num stack-pair" data-label="Tokens"><span class="stack-val">${ua(t.tokens&&t.tokens.total||0)}</span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${ra.mid}<span class="range">${ra.rangeNum} ${ra.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${_a.mid}<span class="range">${_a.rangeNum} ${_a.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${Ja.mid}<span class="range">${Ja.rangeNum} ${Ja.unit}</span></span></td>
      <td class="r stack-action"><div class="row-actions"><button type="button" class="btn btn-secondary btn-sm" data-action="open-saved" data-id="${a(t.id)}">Open</button><button type="button" class="btn btn-quiet btn-sm" data-action="delete-saved-ask" data-id="${a(t.id)}">Delete</button></div></td>
    </tr>${jt}`}).join(""),j=`<section class="panel" aria-label="Saved results list">
    <div class="panel-head"><h2 class="section-title">Saved results</h2><span class="pill pill-measured">${N.length}</span></div>
    ${n.savedNote?`<p class="hint mt8" role="status">${a(n.savedNote)}</p>`:""}
    <div class="table-wrap stack-wrap mt12">
      <table class="table stack-table saved-table">
        <caption class="sr-only">Saved result rows</caption>
        <thead><tr><th scope="col">Saved</th><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
        <tbody>${x}</tbody>
      </table>
    </div>
  </section>`;return`<div class="stack">
    ${J}
    <section aria-label="Dashboard period">${k}</section>
    ${I}
    ${Ha}
    ${Ya}
    <div class="dash-cols">
      ${o}
      ${u}
    </div>
    ${j}
    ${X}
  </div>`}async function Ft(n,e){let c=n.integrations&&n.integrations.apps||{},b=n.fields||{},p=[{id:"slack",name:"Slack",label:"Channel",def:"#ai-footprint",opts:[["daily","Daily summary"],["weekly","Weekly summary"]]},{id:"sheets",name:"Google Sheets",label:"Spreadsheet",def:"AI footprint",opts:[["save","On save"],["daily","Daily"]]},{id:"webhook",name:"Webhook",label:"Endpoint URL",def:"https://hooks.myteam.dev/kleen",opts:[["save","On save"],["daily","Daily"]]}],y=n.intTestSaved||{};return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
      <h1>Integrations</h1>
      <p class="lead">Slack, Google Sheets and webhook settings.</p>
    </div>
    <div class="int-list">${p.map(s=>{let g=c[s.id],$=!!(g&&g.connected),D=$?"":String(b[`int-${s.id}-target`]||""),E=!$&&D.trim()!=="",r=$?g.target:D,S=$?g.when||s.opts[0][0]:b[`int-${s.id}-when`]||s.opts[0][0],w=n.integrationSaved&&n.integrationSaved.app===s.id?n.integrationsNote:"",R=$?"saved":E?"dirty":"not saved";return`<section class="int-row" aria-label="${a(s.name)}" data-status="${R}">
        <div class="int-id">
          <h2 class="int-name">${a(s.name)}</h2><span class="int-state">${$?"Saved":E?"Unsaved changes":"Not saved"}</span>
        </div>
        <div class="int-form">
          <label><span class="field-label">${a(s.label)}</span><input class="input" id="int-${s.id}-target" data-field="int-${s.id}-target" type="${s.id==="webhook"?"url":"text"}" inputmode="${s.id==="webhook"?"url":"text"}" enterkeyhint="done" value="${a(r)}" placeholder="Example: ${a(s.def)}" autocomplete="off"${$?" disabled":""}></label>
          <label><span class="field-label">When</span><select class="input" id="int-${s.id}-when" data-field="int-${s.id}-when"${$?" disabled":""}>${s.opts.map(([f,T])=>`<option value="${f}"${S===f?" selected":""}>${T}</option>`).join("")}</select></label>
        </div>
        <div class="int-act">
          <p class="row-actions">${$?`<button type="button" class="btn btn-secondary btn-sm${y[s.id]?" btn-wrap":""}" data-action="int-test" data-id="${s.id}">${y[s.id]?"Saved to Inbox":"Save test to Inbox"}</button><button type="button" class="btn btn-quiet btn-sm" data-action="int-disconnect" data-id="${s.id}">Remove</button>`:E?`<button type="button" class="btn btn-primary btn-sm" data-action="int-connect" data-id="${s.id}">Save in browser</button>`:`<button type="button" class="btn btn-secondary btn-sm" data-action="int-connect" data-id="${s.id}" disabled aria-disabled="true">Save in browser</button>`}</p>
          ${w?`<p class="hint mt8" data-int-result role="status">${a(w)}</p>`:""}
        </div>
      </section>`}).join("")}</div>
  </div>`}var Fa=[["value","Value",12],["impactLite","Impact Lite",16],["impact","Impact",20]];async function Ht(n,e){let{default:c}=await import("./ledger-payments.YKKQE7UK.js"),b=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Carbon</p>
    <h1>Carbon</h1>
    <p class="lead">Estimate credits from saved results.</p>
  </div>`,p=ha(e,oa()),y=Aa(p),s=Pa(y).totals,g=B(s.co2,"co2"),$=s.co2.mid/1e6,D=s.co2.low/1e6,E=s.co2.high/1e6,r=i=>na(i,3),S=s.count===0?`<section class="panel empty-state" aria-label="No saved usage">
        <h2 class="panel-title">No saved results yet.</h2>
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
            <div class="stat-head"><span class="stat-name">Credits to pay it off</span><span class="pill pill-optional">1 credit = 1,000 kg CO2</span></div>
            <div class="stat-big">${r($)} ${Math.abs($-1)<5e-4?"credit":"credits"}</div>
            <div class="stat-range">Range ${r(D)} – ${r(E)} credits</div>
          </div>
        </div>
      </section>`,w=Ua().filter(i=>i.kind==="credit"),R=w.reduce((i,I)=>i+(Number(I.tonnes)||0),0),f=w.reduce((i,I)=>i+(Number(I.amountUsd)||0),0),T=n.fields||{},N=T["cr-portfolio"]||"value",L=T["cr-tonnes"]!==void 0?T["cr-tonnes"]:"1",V=Fa.find(i=>i[0]===N)||Fa[0],P=Number(L)>0?Number(L)*V[2]:0,C=w.map(i=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${a($a(i))}</td>
      <td class="stack-pair" data-label="Order"><span class="stack-val"><span class="model-name">${a(i.id)}</span><span class="sub">${a(i.portfolioName||i.portfolio)}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${a(na(Number(i.tonnes)||0,3))} t</span></td>
      <td class="r num stack-pair" data-label="Amount"><span class="stack-val">${a(da(Number(i.amountUsd)||0))}</span></td>
      <td class="stack-pair" data-label="Reference"><span class="stack-val">${a(i.referenceId||z)}</span></td>
      <td class="stack-pair" data-label="Project"><span class="stack-val">${a(i.projectName||z)}</span></td>
      <td class="stack-pair" data-label="Registry"><span class="stack-val">${a(i.registryName||z)}</span></td>
      <td class="stack-pair" data-label="Retirement date"><span class="stack-val">${a(i.retirementDate||z)}</span></td>
      <td class="r stack-action"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${a(i.id)}">Download receipt</button></td>
    </tr>`).join(""),W=c.filter(i=>i.status==="paid"),U=i=>nt(i,""),F="Registry details not published",Q=i=>{let I=[],J=U(i.projectName),X=U(i.registryName),H=U(i.retirementDate);return J&&I.push(`Project ${J}`),X&&I.push(`Registry ${X}`),H&&I.push(`Retired ${H}`),I.length?I.join(" · "):F},_=W.length>0&&W.every(i=>Q(i)===F),k=W.map(i=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${a(Mt(i.ts))}</td>
      <td class="stack-pair" data-label="Batch"><span class="stack-val"><span class="model-name">${a(i.id)}</span><span class="sub">${a(i.portfolioName||i.portfolio)}</span>${_?"":`<span class="batch-registry-note">${a(Q(i))}</span>`}</span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${a(Number(i.paidOffKg||i.kg||0).toLocaleString("en-US",{maximumFractionDigits:4}))} kg</span></td>
      <td class="stack-pair" data-label="Reference"><span class="stack-val">${a(nt(i.referenceId))}</span></td>
    </tr>`).join("");return`<div class="stack">
    ${b}
    ${S}
    <div class="dash-cols">
      <section class="panel" aria-label="Test order">
        <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-optional">1 credit = 1 tonne CO2</span></div>
        <div class="int-form">
          <label><span class="field-label">Portfolio</span><select class="input" id="cr-portfolio" data-field="cr-portfolio">${Fa.map(([i,I,J])=>`<option value="${i}"${N===i?" selected":""}>${I} · $${J} per tonne</option>`).join("")}</select></label>
          <label><span class="field-label">Tonnes of CO2</span><input class="input mono" id="cr-tonnes" data-field="cr-tonnes" type="number" inputmode="decimal" enterkeyhint="done" autocomplete="off" min="0.01" step="0.01" value="${a(L)}"></label>
        </div>
        <p class="hint mt8">Test total: <strong class="mono" id="cr-total">${a(da(P))}</strong></p>
        <p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="credits-buy">Start test order</button></p>
        ${n.creditsNote?`<p class="hint mt8" role="status">${a(n.creditsNote)}</p>`:""}
      </section>
      <section class="panel" aria-label="Test receipts">
        <div class="panel-head"><h2 class="section-title">Test receipts</h2><span class="pill pill-measured">${w.length}</span></div>
        ${w.length===0?'<p class="hint">No test orders yet.</p>':`<p class="hint">Test tonnes: <strong class="mono">${a(na(R,3))} t</strong> · ${a(da(f))}.</p><div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Carbon credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">CO2</th><th scope="col" class="r">Amount</th><th scope="col">Reference</th><th scope="col">Project</th><th scope="col">Registry</th><th scope="col">Retirement date</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${C}</tbody></table></div>`}
      </section>
    </div>
    <section class="panel" aria-label="Carbon ledger">
      <div class="panel-head"><h2 class="section-title">Public ledger retired batches</h2><span class="pill pill-measured">${W.length} paid</span></div>
      ${_?`<p class="hint mt8 batch-registry-section-note">${a(F)}</p>`:""}
      ${k?`<div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Public ledger retired batches</caption><thead><tr><th scope="col">Date</th><th scope="col">Batch</th><th scope="col" class="r">CO2</th><th scope="col">Reference</th></tr></thead><tbody>${k}</tbody></table></div>`:""}
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="${ea("/kleen/ledger/")}">View the public ledger</a></p>
    </section>
  </div>`}function Kt(n,e){let c=e&&Array.isArray(e.members)?e.members:[];return[{id:"self",email:n.email||"Account",role:n.role,status:"active",self:!0},...c]}function qt(n,e){let c=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Team</h1>
    <p class="lead">Members, roles and seats in this workspace.</p>
  </div>`;if(!Ea(e,"teamDashboard"))return`<div class="stack">${c}
      <section class="panel lock-box" aria-label="Team is on Business">
        <div class="lock-head"><h2 class="section-title">Team is on Business</h2><span class="pill pill-optional">Locked</span></div>
        <p class="lock-line mt8">Team list, roles and ${A.business.seats} seats.</p>
        <p class="hint mt8">You are on ${a(ta(e).name)}.</p>
        <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">See Business plans</a></p>
      </section>
    </div>`;let b=ta(e),p=Kt(e,n.team),y=Ma(e,n.team),h=b.seats,s=typeof h=="number"&&y>=h,g=p[0],$=gt(e),D=ft(e)&&wa(e),E=p.map(f=>{let T=!!f.self,N;return T||!$?N=`<span class="role-tag">${a(Qa(f.role))}</span>`:N=`<select class="input input-sm" data-role-for="${a(f.id)}" aria-label="Role for ${a(f.email)}">
        <option value="owner" ${f.role==="owner"?"selected":""}>Owner</option>
        <option value="member" ${f.role==="member"?"selected":""}>Member</option>
        <option value="viewer" ${f.role==="viewer"?"selected":""}>Viewer</option>
      </select>`,`<tr>
      <td class="stack-lead-a" data-label="Person"><span class="model-name">${a(f.email)}</span>${T?'<span class="sub">You</span>':""}</td>
      <td class="stack-pair" data-label="Role"><span class="stack-val">${N}</span></td>
      <td class="stack-pair" data-label="Status"><span class="stack-val"><span class="pill ${f.status==="active"?"pill-connected":"pill-off"}">${f.status==="active"?"Active":"In team list"}</span></span></td>
      <td class="r stack-action">${!T&&$?`<button type="button" class="btn btn-quiet btn-sm" data-action="team-remove" data-id="${a(f.id)}" aria-label="Remove ${a(f.email)}">Remove</button>`:""}</td>
    </tr>`}).join(""),r=typeof h=="number"?`${y} of ${h} included ${h===1?"seat":"seats"} used.`:`${y} ${y===1?"seat":"seats"} used. Seats for ${a(b.name)} are set by custom terms.`,S=n.fields||{},w=S["team-role-select"]==="viewer"?"viewer":"member",R=wa(e)?D?`<div class="invite-grid">
          <label><span class="field-label">Email</span><input class="input" id="team-email" data-field="team-email" type="email" inputmode="email" enterkeyhint="send" autocomplete="off" placeholder="name@company.com" value="${a(S["team-email"]||"")}"></label>
          <label><span class="field-label">Role</span><select class="input" id="team-role-select" data-field="team-role-select">
            <option value="member" ${w==="member"?"selected":""}>Member</option>
            <option value="viewer" ${w==="viewer"?"selected":""}>Viewer</option>
          </select></label>
          <div class="invite-act"><button type="button" class="btn btn-primary" data-action="team-invite"${s?' disabled aria-disabled="true"':""}>Add to team list</button></div>
        </div>
        ${s?`<p class="hint mt8">All included seats are in use.${typeof b.seats=="number"?" More seats are available on Enterprise.":""}</p>`:""}`:`<p class="hint">${a(pa(e)||"Only owners and members can invite.")}</p>`:`<p class="hint">${a(pa(e))}</p>`;return`<div class="stack">
    ${c}
    ${Ba(e)}
    <section class="panel" aria-label="Seats">
      <div class="panel-head"><h2 class="section-title">Seats</h2><span class="pill pill-measured">${a(b.name)}</span></div>
      <p class="hint">${r}</p>
      <div class="meter mt12" role="img" aria-label="${y} of ${typeof h=="number"?h:"custom"} seats used">
        <div class="meter-track"><span class="meter-fill" style="width:${typeof h=="number"?Math.min(100,Math.round(y/h*100)):y>0?100:0}%"></span></div>
        <div class="meter-meta"><span>${y} used</span><span>${typeof h=="number"?`${h} included`:"Custom terms"}</span></div>
      </div>
    </section>
    <section class="panel" aria-label="View as role">
      <div class="panel-head"><h2 class="section-title">Your role</h2></div>
      <div class="period-row mt12">
        <div class="seg" role="group" aria-label="View as role">
          ${["owner","member","viewer"].map(f=>`<button type="button" data-action="set-role" data-role="${f}" aria-pressed="${e.role===f}">${Qa(f)}</button>`).join("")}
        </div>
      </div>
      ${pa(e)?`<p class="hint mt8">${a(pa(e))}</p>`:""}
    </section>
    <section class="panel" aria-label="Members">
      <div class="panel-head"><h2 class="section-title">Members</h2><span class="pill pill-measured">${p.length}</span></div>
      <div class="table-wrap stack-wrap">
        <table class="table stack-table team-table">
          <caption class="sr-only">Team members</caption>
          <thead><tr><th scope="col">Email</th><th scope="col">Role</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
          <tbody>${E}</tbody>
        </table>
      </div>
      ${n.teamMemberNote?`<p class="hint mt8" role="status">${a(n.teamMemberNote)}</p>`:""}
    </section>
    <section class="panel" aria-label="Invite">
      <div class="panel-head"><h2 class="section-title">Add to team list</h2><span class="pill pill-optional">Team list</span></div>
      <div class="mt12">${R}</div>
      ${n.teamInviteNote?`<p class="hint mt8" role="status">${a(n.teamInviteNote)}</p>`:""}
    </section>
  </div>`}function Vt(n,e){let c=ta(e),b=ht(e),p=bt(e),y=oa(),h=ha(e,y).length,s=Object.keys(n.keys||{}).filter(o=>n.keys[o]).length,g=Ma(e,n.team),$=yt(e),D=$t(e),E=vt(e),r=e.plan==="trial"?D?`<section class="panel lock-box" aria-label="Trial ended"><p class="hint">Trial ended ${a(za(e))}. You are on Free.</p></section>`:`<section class="panel trial-panel" aria-label="Trial countdown"><p class="hint"><strong class="k-inline">Trial:</strong> ${E} ${E===1?"day":"days"} left, ends ${a(za(e))}.</p></section>`:"",S=o=>ot(o,"/kleen/#/billing"),w=p==="personal"||p==="business",R=!!e.canceled,f=e.renewalAt||(e.purchasedAt?e.purchasedAt+30*Lt:null),T=e.accessEnds||f,N=va(T),L=va(f),V=la.indexOf(p),P=p==="business"?"personal":p==="personal"||p==="trial"?"free":"",C=la.map(o=>{let m=A[o],u=p===o,x="";return u?x="":o==="trial"?x=p==="free"?e.signedIn?'<button type="button" class="btn btn-primary btn-sm" data-action="start-trial">Start 14 day trial</button>':`<a class="btn btn-primary btn-sm" href="${S("Trial")}">Start 14 day trial</a>`:'<button type="button" class="btn btn-quiet btn-sm" disabled aria-disabled="true" title="Trial is available on Free">Start 14 day trial</button>':o==="personal"?x=p==="business"?'<button type="button" class="btn btn-quiet btn-sm" data-action="downgrade-ask" data-plan="personal">Downgrade to Personal</button>':'<button type="button" class="btn btn-primary btn-sm" data-action="checkout-plan" data-plan="personal">Choose Personal</button>':o==="business"?x='<button type="button" class="btn btn-primary btn-sm" data-action="checkout-plan" data-plan="business">Choose Business</button>':o==="free"?x=e.signedIn&&V>la.indexOf("free")?'<button type="button" class="btn btn-quiet btn-sm" data-action="downgrade-ask" data-plan="free">Switch to Free</button>':"":x=`<a class="btn btn-secondary btn-sm" href="${ea("/kleen/contact/")}">Contact Kleen</a>`,`<div class="plan-card${u?" is-current":""}" role="group" aria-label="${a(m.name)} plan${u?", current plan":""}">
      <span class="plan-top"><span class="plan-name">${a(m.name)}</span></span>
      <span class="plan-who">${a(m.who)}</span>
      <span class="plan-price">${a(m.price)}</span>
      <div class="plan-act">${u?'<span class="plan-current">Current</span>':x}</div>
    </div>`}).join(""),W=e.signedIn&&e.role!=="owner"?pa(e)||"Only an owner can change the plan.":"";function U(o,m,u=null,x=!1){let j=typeof u=="number";return`<div class="usage-row${j?" has-meter":""}">
      <div class="usage-top">
        <span class="usage-name">${a(o)}</span>
        ${x?'<span class="pill pill-optional">Locked</span>':""}
        ${j?`<span class="usage-meter" aria-hidden="true"><span style="width:${u}%"></span></span>`:""}
        <span class="usage-val num">${a(m)}</span>
      </div>
    </div>`}let F=c.maxSavedResults,Q=typeof F=="number",_=Q&&F>0?Math.min(100,Math.round(h/F*100)):null,k=Q?`${h} / ${F}`:`${h} / Unlimited`,i=c.historyDays?`${c.historyDays} days`:"Full history",I=typeof c.seats=="number",J=c.teamDashboard&&I&&c.seats>0?Math.min(100,Math.round(g/c.seats*100)):null,X=!c.teamDashboard,H=!c.apiKeys,Ha=X?Oa("teamDashboard"):I?`${g} / ${c.seats}`:`${g} / Custom seats`,xa=c.apiKeys?`${s} connected`:Oa("apiKeys"),Sa=La(e),ya=!c.exports,ga=c.exports?"On":Sa?"Last export only":Oa("exports"),fa=`<section class="panel" aria-label="Usage against plan limits">
    <div class="panel-head"><h2 class="section-title">Usage against plan limits</h2></div>
    <div class="usage-list">
      ${U("Saved results",k,_)}
      ${U("History kept",i)}
      ${U("Seats in team list",Ha,J,X)}
      ${U("Provider keys",xa,null,H)}
      ${U("Exports",ga,null,ya)}
    </div>
  </section>`,O='<svg class="cmp-mark" role="img" aria-label="Yes" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',aa='<svg class="cmp-mark is-no" role="img" aria-label="No" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 6l12 12M18 6l-12 12"/></svg>',ma=o=>o?O:aa,Na=[["Who it is for",o=>a(o.who)],["Price",o=>a(o.price)],["Account",o=>a(o.account)],["Enter tokens by hand",()=>ma(!0)],["Provider keys",o=>ma(o.apiKeys)],["History kept",o=>a(o.historyDays?`${o.historyDays} days`:"Full")],["Saved results",o=>a(o.maxSavedResults?String(o.maxSavedResults):"Unlimited")],["Exports (JSON and CSV)",o=>ma(o.exports)],["API and SDK",()=>aa],["Integrations",()=>aa],["Carbon credit purchase",()=>aa],["Seats in team list",o=>a(o.teamDashboard?typeof o.seats=="number"?o.id==="business"?`${o.seats} seats included`:String(o.seats):"Custom seats":"No team list")],["Team workspace and dashboard",o=>ma(o.teamDashboard)]],sa=la.map(o=>{let m=A[o],u=o===p;return`<div class="mp-row${u?" is-current":""}">
      <div class="mp-head"><span class="mp-name">${a(m.name)}${u?'<span class="mp-cur">Current</span>':""}</span><span class="mp-price">${a(m.price)}</span></div>
      ${Na.filter(([x])=>x!=="Price").map(([x,j])=>`<div class="mp-field"><span class="mp-label">${a(x)}</span><span class="mp-val">${j(m)}</span></div>`).join("")}
    </div>`}).join(""),Ka=`<section class="panel" aria-label="Plan matrix">
    <div class="panel-head"><h2 class="section-title">Compare plans</h2><span class="pill pill-optional">Prices</span></div>
    <div class="table-wrap matrix-wrap">
      <table class="table matrix-table">
        <caption class="sr-only">Compare plans</caption>
        <thead><tr><th scope="col">Feature</th>${la.map(o=>`<th scope="col" class="${o===p?"is-current":""}">${a(A[o].name)}${o===p?'<span class="sub">Current</span>':""}</th>`).join("")}</tr></thead>
        <tbody>
          ${Na.map(([o,m])=>`<tr><th scope="row">${a(o)}</th>${la.map(u=>`<td class="${u===p?"is-current":""}" data-plan="${a(A[u].name)}">${m(A[u])}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
      <div class="matrix-phones" aria-hidden="true">${sa}</div>
    </div>
  </section>`,q=o=>{let m=c,u=A[o];if(!u)return"";let x=t=>t?"On":"Locked",j=[];return m.price!==u.price&&j.push(["Price",`${m.price} -> ${u.price}`]),m.historyDays!==u.historyDays&&j.push(["History kept",`${m.historyDays?`${m.historyDays} days`:"Full"} -> ${u.historyDays?`${u.historyDays} days`:"Full"}`]),j.push(["Saved results",`${typeof m.maxSavedResults=="number"?m.maxSavedResults:"Unlimited"} -> ${typeof u.maxSavedResults=="number"?u.maxSavedResults:"Unlimited"}`]),m.exports!==u.exports&&j.push(["Exports (JSON and CSV)",`${x(m.exports)} -> ${x(u.exports)}`]),m.apiKeys!==u.apiKeys&&j.push(["Provider keys",`${x(m.apiKeys)} -> ${x(u.apiKeys)}`]),m.teamDashboard!==u.teamDashboard&&j.push(["Team workspace and dashboard",`${x(m.teamDashboard)} -> ${x(u.teamDashboard)}`]),m.seats!==u.seats&&j.push(["Seats",`${typeof m.seats=="number"?m.seats:"Custom"} -> ${typeof u.seats=="number"?u.seats:"Custom"}`]),m.support!==u.support&&j.push(["Support",`${m.support} -> ${u.support}`]),j.map(([t,l])=>`<tr><th scope="row">${a(t)}</th><td>${a(l)}</td></tr>`).join("")},Ca=n.downgrade&&A[n.downgrade]&&n.downgrade!==p&&la.indexOf(n.downgrade)<V?(()=>{let o=A[n.downgrade],m=!o.exports&&c.exports?"Last export stays available for 30 days.":"";return`<section class="panel lock-box" aria-label="Downgrade preview">
      <div class="lock-head"><h2 class="section-title">Downgrade to ${a(o.name)}?</h2><span class="pill pill-optional">Before you confirm</span></div>
      <p class="hint mt8">What changes:</p>
      <div class="table-wrap mt12" tabindex="0" role="region" aria-label="Downgrade changes">
        <table class="table"><caption class="sr-only">Plan changes after downgrade</caption><thead><tr><th scope="col">Feature</th><th scope="col">Now -> After</th></tr></thead><tbody>${q(n.downgrade)}</tbody></table>
      </div>
      <p class="hint mt8">${m}${m?" Older or over-limit data stays hidden.":""}</p>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="downgrade-confirm" data-plan="${a(n.downgrade)}">Confirm downgrade to ${a(o.name)}</button>
        <button type="button" class="btn btn-secondary" data-action="downgrade-cancel">Keep ${a(c.name)}</button>
      </div>
    </section>`})():"",K=Ua(),Y=K.map(o=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${a($a(o))}</td>
      <td class="stack-pair" data-label="Order"><span class="stack-val"><span class="model-name">${a(o.id)}</span><span class="sub">${a(o.title)}</span></span></td>
      <td class="r num stack-pair" data-label="Amount"><span class="stack-val">${a(ja(o.amountUsd))}</span></td>
      <td class="r stack-action"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${a(o.id)}">Download receipt</button></td>
    </tr>`).join(""),ia=`<section class="panel" aria-label="Receipts">
    <div class="panel-head"><h2 class="section-title">Receipts</h2><span class="pill pill-measured">${K.length}</span></div>
    ${K.length===0?'<p class="hint mt8">No receipts yet.</p>':`<div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Plan and credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">Amount</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${Y}</tbody></table></div>`}
  </section>`,ca=Pt(),Ra=Sa?`<section class="panel" aria-label="Last export">
    <div class="panel-head"><h2 class="section-title">Last export</h2><span class="pill pill-optional">30 day access</span></div>
    <p class="hint">Available until ${a(va(e.exportGraceUntil))}.</p>
    ${ca?`<p class="hint mt8">${a(ca.name)} · saved ${a(String(ca.at||"").slice(0,10))}</p><p class="mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="export-last">Download last export</button></p>`:'<p class="hint mt8">No export file saved before the downgrade.</p>'}
  </section>`:"",qa=e.signedIn?`<p class="hint mt8">Signed in as ${a(e.email||"Account")}.</p>`:e.email?`<p class="hint mt8">Signed out. ${a(e.email)}. <a href="${ut}">Sign in</a></p>`:'<p class="hint mt8">Browser only. No account yet.</p>',Va=w?`<div class="mt12">
    ${R?`<p class="hint"><strong class="k-inline">Renewal canceled.</strong> ${a(c.name)} stays active until ${a(N)}.</p>
         <p class="mt8"><button type="button" class="btn btn-secondary btn-sm" data-action="resume-renewal">Resume renewal</button></p>`:`<p class="hint"><strong class="k-inline">Renewal:</strong> ${L?a(L):"not set"}.</p>`}
    <div class="row-actions mt12">
      ${R?"":'<button type="button" class="btn btn-secondary btn-sm" data-action="cancel-renewal">Cancel renewal</button>'}
      ${P?`<button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="${a(P)}">Downgrade to ${a(A[P].name)}</button>`:""}
    </div>
  </div>`:p==="trial"&&P?'<div class="row-actions mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="free">Downgrade to Free</button></div>':"",Ya=`<section class="panel" aria-label="Kleen Chat preview">
    <div class="panel-head"><h2 class="section-title">Kleen Chat</h2><span class="pill pill-optional">Preview</span></div>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="${(o=>ea(`/signin?plan=${encodeURIComponent(o)}&return=${encodeURIComponent(ea("/kleen/mockup/chat/"))}`))("Chat Plus")}">Open Kleen Chat</a></p>
  </section>`,Ga=`${c.price}.`;return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Billing</h1>
      <p class="lead">Current plan, usage and limits.</p>
    </div>
    ${r}
    <section class="panel" aria-label="Current plan">
      <div class="panel-head"><h2 class="section-title">Current plan</h2><span class="pill pill-measured">${a(c.name)}</span></div>
      <p class="hint"><strong class="k-inline">${a(c.name)}</strong> · ${a(Ga)}</p>
      ${qa}
      ${Va}
      ${Ca}
    </section>
    ${Ra}
    ${ia}
    <section class="panel" aria-label="Change plan">
      <div class="panel-head"><h2 class="section-title">Change plan</h2></div>
      ${W?`<p class="hint">${a(W)}</p>`:""}
      <div class="plan-grid mt12">${C}</div>
    </section>
    ${fa}
    ${Ya}
    ${Ka}
  </div>`}function Yt(n,e){let c=n.checkout;if(!c)return'<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Checkout</h1></div><section class="panel"><p class="hint">No checkout is open.</p><p class="mt12"><a class="btn btn-primary" href="#/billing">Go to Billing</a></p></section></div>';if(c.receiptId){let r=Et(c.receiptId);if(r){let S=Number(r.tonnes)||0,w=r.kind==="credit"?`${na(S,3)} ${Math.abs(S-1)<5e-4?"tonne":"tonnes"} of CO2 test order (not retired)`:`${A[r.plan||"personal"]?A[r.plan||"personal"].name:"Kleen"} plan test order`;return`<div class="stack">
        <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Test receipt</h1><p class="lead">${a(r.id)}</p></div>
        <section class="panel" aria-label="Test receipt" data-receipt="${a(r.id)}">
          <div class="panel-head"><h2 class="section-title">${a(r.title)}</h2><span class="pill pill-measured">${a(r.id)}</span></div>
          <div class="mt12">
            ${G("Order number",a(r.id))}
            ${G("Test amount",a(ja(r.amountUsd)))}
            ${G("Date",a($a(r)))}
            ${G("Item",a(w))}
            ${G("Status","Test order")}
            ${r.kind==="credit"?`${G("Reference",a(r.referenceId||z))}${G("Project",a(r.projectName||z))}${G("Registry",a(r.registryName||z))}${G("Retirement date",a(r.retirementDate||z))}`:""}
            ${r.cardLast4?G("Card",`test card ending ${a(r.cardLast4)}`):""}
          </div>
          <div class="row-actions mt12">
            <button type="button" class="btn btn-primary" data-action="download-receipt" data-id="${a(r.id)}">Download receipt</button>
            <a class="btn btn-secondary" href="#/billing">Go to Billing</a>
            ${r.kind==="credit"?'<a class="btn btn-secondary" href="#/carbon">Go to Carbon</a>':""}
          </div>
        </section>
      </div>`}}let b=c.kind==="credit",p=b?null:A[c.plan]||A.personal,y=b?Number(c.amountUsd)||0:mt[c.plan]||0,h=b?`${na(Number(c.tonnes)||0,3)} t CO2 test order`:`${p.name} test order`,s=Number(c.tonnes)||0,g=b?`${c.portfolioName||"Carbon"} portfolio · ${na(s,3)} ${Math.abs(s-1)<5e-4?"tonne":"tonnes"} of CO2 at $${c.pricePerTonne} per tonne.`:`$${y} per month for the ${p.name} plan.`,$=n.fields||{},D=n.checkoutError?`<p class="key-status error mt8" role="alert">${a(n.checkoutError)}${n.checkoutOffline?' <button type="button" class="btn btn-secondary btn-sm" data-action="checkout-confirm">Retry</button>':""}</p>`:"",E=b?"#/carbon":"#/billing";return`<div class="stack checkout">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Checkout</p>
      <h1>Test checkout</h1>
      <p class="lead">${a(g)}</p>
    </div>
    <section class="panel" aria-label="Test order summary">
      <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-measured">${a(h)}</span></div>
      <p class="hint mt8">Test total <strong class="mono">${a(da(y))}</strong></p>
    </section>
    <section class="panel" aria-label="Card details">
      <div class="panel-head"><h2 class="section-title">Card</h2></div>
      <p class="hint">Test card: 4242 4242 4242 4242, any future date, any 3 digits.</p>
      <div class="int-form mt12">
        <label><span class="field-label">Name on card</span><input class="input" id="co-name" data-field="co-name" type="text" autocomplete="off" value="${a($["co-name"]||"")}"></label>
        <label><span class="field-label">Card number</span><input class="input mono" id="co-card" data-field="co-card" type="text" inputmode="numeric" autocomplete="off" placeholder="4242 4242 4242 4242" value="${a($["co-card"]||"")}"></label>
        <label><span class="field-label">Expiry</span><input class="input mono" id="co-exp" data-field="co-exp" type="text" inputmode="numeric" autocomplete="off" placeholder="MM/YY" maxlength="5" value="${a($["co-exp"]||"")}"></label>
        <label><span class="field-label">CVC</span><input class="input mono" id="co-cvc" data-field="co-cvc" type="text" inputmode="numeric" autocomplete="off" placeholder="123" maxlength="4" value="${a($["co-cvc"]||"")}"></label>
      </div>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="checkout-confirm">Confirm test order · ${a(da(y))}</button>
        <button type="button" class="btn btn-secondary" data-action="checkout-cancel">Cancel</button>
      </div>
      ${n.checkoutError?D:""}
    </section>
  </div>`}function Gt(n,e){let c=ta(e),b=Ia(e),p=wa(e),y=c.workspace&&b&&p,h=c.workspace?null:Xa(e,"workspace"),s=c.workspace?b?"":"Only an owner can rename the workspace.":"",g=wt(e),$=n.fields||{},D=$["ws-name"]!==void 0?$["ws-name"]:g,E=y&&D.trim()!==g.trim(),r=n.location||{},S=new Map;for(let k of n.areas||[])k.kind!=="anchor"&&k.countryCode&&k.country&&S.set(k.countryCode,k.country);let w=[...S.entries()].sort((k,i)=>k[1].localeCompare(i[1])),R='<option value="">No country selected</option>'+w.map(([k,i])=>`<option value="${a(k)}" ${r.country===k?"selected":""}>${a(i)}</option>`).join(""),f="";if(r.country){let k=(n.areas||[]).filter(i=>i.countryCode===r.country&&i.kind!=="anchor");k.length&&(f=`<label><span class="field-label">Area</span><select class="input" id="set-area" data-setting="region-area">
        <option value="">Default area for this country</option>
        ${k.map(i=>`<option value="${a(i.id)}" ${r.area===i.id?"selected":""}>${a(i.site)}</option>`).join("")}
      </select></label>`)}let T=r.country?w.find(([k])=>k===r.country)?.[1]||r.country:"",N=r.place||r.area&&(n.areas||[]).find(k=>k.id===r.area)?.site||T||"Not set",L=c.exports,V=La(e),P=L?null:Xa(e,"exports"),C=L?"JSON. Saved keys are left out.":V?`Last export available until ${va(e.exportGraceUntil)}.`:"",W=Ia(e)&&p,U=W?"":"Only an owner can clear browser data.",F=!!(e.email||e.name||e.plan!=="free"||e.chatPlan),Q=F&&Ia(e)&&p,_=k=>n.settingsNote&&n.noteAt===k?`<p class="hint mt8" role="status">${a(n.settingsNote)}</p>`:"";return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Settings</h1>
      <p class="lead">Workspace, region, units and stored data.</p>
    </div>
    ${Ba(e)}
    <section class="panel" aria-label="Tour">
      <div class="panel-head"><h2 class="section-title">Tour</h2><span class="pill pill-optional">4 steps</span></div>
      <p class="hint">Name, region, first estimate and connections.</p>
      <p class="mt12"><button type="button" class="btn btn-secondary" id="show-tour-btn" data-action="show-tour">Show the tour</button></p>
    </section>
    <section class="panel" aria-label="Workspace">
      <div class="panel-head"><h2 class="section-title">Workspace</h2>${h?st(h):`<span class="pill pill-optional">${a(c.name)}</span>`}</div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Workspace name</span><input class="input" id="ws-input" data-field="ws-name" data-ws-value="${a(g)}" type="text" maxlength="60" autocomplete="off" enterkeyhint="done" value="${a(D)}"${y?"":" disabled"}></label>
        <button type="button" class="btn btn-primary" data-action="save-workspace"${E?"":' hidden disabled aria-disabled="true"'}>Save name</button>
      </div>
      ${h?`<div class="row-actions mt8"><a class="btn btn-secondary btn-sm" href="#/billing">${a(h.ctaLabel)}</a></div>`:""}
      ${s?`<p class="hint mt8">${s}</p>`:h?"":'<p class="hint mt8">Shown in the top bar.</p>'}
      ${_("workspace")}
    </section>
    <section class="panel" aria-label="Default region">
      <div class="panel-head"><h2 class="section-title">Default region</h2><span class="pill ${N==="Not set"?"pill-optional":"pill-measured"}">${a(N)}</span></div>
      <p class="hint">Sets the region for Results and Regions.</p>
      <div class="location-grid mt12">
        <label><span class="field-label">Country</span><select class="input" id="set-country" data-setting="region-country"${p?"":" disabled"}>${R}</select></label>
        ${f}
      </div>
      ${_("region")}
    </section>
    <section class="panel" aria-label="Units">
      <div class="panel-head"><h2 class="section-title">Display units</h2><span class="pill pill-optional">Metric</span></div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Units</span><select class="input" id="set-units" disabled aria-disabled="true"><option value="metric">Metric: kWh, L, kg CO2</option></select></label>
      </div>
      <p class="hint mt8">Wh or kWh, mL or L, g or kg.</p>
    </section>
    <section class="panel" aria-label="Export all data">
      <div class="panel-head"><h2 class="section-title">Export all data</h2>${L?'<span class="pill pill-measured">Included</span>':st(P)}</div>
      ${C?`<p class="hint">${a(C)}</p>`:""}
      <div class="row-actions mt12">
        <button type="button" class="btn btn-secondary" data-action="export-all"${L?"":' disabled aria-disabled="true"'}>Export all data (JSON)</button>
        ${P?`<a class="btn btn-secondary" href="#/billing">${V?"Open Billing":a(P.ctaLabel)}</a>`:""}
      </div>
      ${_("export")}
    </section>
    <section class="panel" aria-label="Clear browser data">
      <div class="panel-head"><h2 class="section-title">Clear browser data</h2><span class="pill pill-rejected">Cannot be undone</span></div>
      <p class="hint">Removes saved results, keys, plan, receipts, Inbox items and settings. Opens in a clean Free state.</p>
      ${W&&n.confirmClear?`<div class="confirm-row mt12"><p class="hint grow">Clear everything stored by Kleen in this browser?</p>${L?'<button type="button" class="btn btn-secondary" data-action="export-all">Export all data first (JSON)</button>':""}<button type="button" class="btn btn-danger" data-action="clear-confirm">Clear everything</button><button type="button" class="btn btn-secondary" data-action="clear-cancel">Cancel</button></div>`:`<p class="mt12"><button type="button" class="btn btn-danger" data-action="clear-ask"${W?"":' disabled aria-disabled="true"'}>Clear browser data</button></p>`}
      ${U?`<p class="hint mt8">${a(U)}</p>`:""}
    </section>
    <section class="panel" aria-label="Delete account">
      <div class="panel-head"><h2 class="section-title">Delete account</h2>${F?'<span class="pill pill-rejected">Cannot be undone</span>':'<span class="pill pill-optional">None</span>'}</div>
      ${F?`<p class="hint">Deletes ${a(e.email||"this account")} and all Kleen data in this browser. Theme choice stays.</p>
          ${Q?n.confirmDelete?'<div class="confirm-row mt12"><p class="hint grow">Delete this account and all Kleen account data in this browser? This cannot be undone.</p><button type="button" class="btn btn-danger" data-action="delete-account-confirm">Delete account and data</button><button type="button" class="btn btn-secondary" data-action="delete-account-cancel">Cancel</button></div>':'<p class="mt12"><button type="button" class="btn btn-danger" data-action="delete-account-ask">Delete account</button></p>':'<p class="hint mt8">Only an owner can delete the account.</p>'}`:'<p class="hint">No account is stored in this browser.</p>'}
    </section>
  </div>`}function _t(n){return String(n??"").replace(/\s*·\s*/g," · ").replace(/^[ \t]+/,"").replace(/·\u00a0+$/,"")}function Jt(n){let e=Ct(),c=e.items,b=Rt(e),p=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Inbox</h1>
    <p class="lead">App notifications, newest first.</p>
  </div>`;if(!c.length)return`<div class="stack">
      ${p}
      <section class="panel empty-state" aria-label="No notifications">
        <h2 class="panel-title">No notifications yet.</h2>
        <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
      </section>
    </div>`;let y=oa(),h=c.map(s=>{let g=!s.read,$=s.text;if(s.kind==="saved"&&/Saved one result|Region:|Model routing:|No region selected/.test(s.text)){let r=/^Result saved for (\d{4}-\d{2}-\d{2}) to (\d{4}-\d{2}-\d{2})$/.exec(s.title),S=r?y.find(R=>R.range&&R.range.from===r[1]&&R.range.to===r[2]&&R.result&&R.result.totals):null,w=S?Dt(S.result):"";w&&($=w)}let D="";s.action&&s.action.href?D=`<a class="linkbtn" href="${a(s.action.href)}" data-action="inbox-open-link" data-id="${a(s.id)}">${a(s.action.label)}</a>`:s.action&&s.action.action&&(D=`<button type="button" class="linkbtn" data-action="${a(s.action.action)}" data-id="${a(s.id)}">${a(s.action.label)}</button>`);let E=g?`<button type="button" class="linkbtn" data-action="inbox-read" data-id="${a(s.id)}">Mark read</button>`:'<span class="inbox-read-state">Read</span>';return`<li class="inbox-item${g?" is-unread":""}">
      <span class="inbox-ico" aria-hidden="true">${Tt(s.kind)}</span>
      <div class="inbox-main">
        <div class="inbox-top">
          <h3 class="inbox-title">${a(s.title)}</h3>
          ${g?'<span class="inbox-unread"><span class="inbox-dot" aria-hidden="true"></span>Unread</span>':""}
        </div>
        <p class="inbox-text">${a(_t($))}</p>
        <div class="inbox-meta">
          <time datetime="${a(s.at)}">${a(Ot(s.at))}</time>
          <span class="inbox-actions">${D}${E}</span>
        </div>
      </div>
    </li>`}).join("");return`<div class="stack">
    ${p}
    <section class="panel" aria-label="Notifications">
      <div class="panel-head">
        <h2 class="section-title">Notifications</h2>
        <div class="inbox-tools">
          <span class="pill ${b?"pill-measured":"pill-optional"}">${b?`${b} unread`:"All read"}</span>
          <button type="button" class="btn btn-secondary btn-sm" data-action="inbox-read-all"${b?"":' disabled aria-disabled="true"'}>Mark all read</button>
        </div>
      </div>
      ${n&&n.inboxNote?`<p class="hint inbox-note" role="status">${a(n.inboxNote)}</p>`:""}
      <ul class="inbox-list" role="list">${h}</ul>
    </section>
  </div>`}export{Fa as CARBON_PORTFOLIOS,Vt as viewBilling,Ht as viewCarbon,Yt as viewCheckout,Wt as viewDashboard,Jt as viewInbox,Ft as viewIntegrations,Gt as viewSettings,qt as viewTeam};
