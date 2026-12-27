import{a as V,b as Ra,d as wt,e as pa,f as Ta}from"./chunk.UTOJKZMU.js";import{a as Ct}from"./chunk.FLQ2JNXD.js";import{b as vt,c as yt,i as gt,j as ft,k as kt,l as xt,m as St,n as Ja,o as Za,p as ma,q as Nt,r as za,s as F,t as Oa,u as La,v as Dt}from"./chunk.JP6RBZCF.js";import"./chunk.3BHV7IKO.js";import{a as sa,c as Ca,f as bt,g as Ga,h as Da,i as ht}from"./chunk.32ILYB4T.js";import{A as va,B as Sa,C as rt,D as dt,E as pt,F as Va,G as ia,H as Ya,I as mt,K as da,L as ut,N as Na,g as et,h as ta,i as L,j as ka,k as nt,s as lt,t as Z,u as ot,v as it,w as ct,x as qa,y as wa,z as xa}from"./chunk.RJUVREWP.js";import{d as $t,f as _a}from"./chunk.4C2DYMQE.js";import{a,b as aa,d as M,g as ra,h as tt,i as Ka,j as la,k as st,l as oa,p as fa}from"./chunk.7UU5SSWB.js";import{a as X,b as at}from"./chunk.RRHUPC23.js";async function Lt(i,n,r){let h=Z(n),m=st(),v=sa(),$=da(n,v),e=i.dash||{preset:"30d",trend:"day"},b=oa(m,-29),u=m;if(e.preset==="7d")b=oa(m,-6);else if(e.preset==="all")b="0000-01-01";else if(e.preset==="custom"){if(b=fa(e.from)?e.from:oa(m,-29),u=fa(e.to)?e.to:m,b>u){let t=b;b=u,u=t}u>m&&(u=m)}let S=!1;if(h.historyDays){let t=mt(n);b<t&&(b=t,S=!0)}let x=bt($,b,u),p=Ca(x),N=x.length-p.length,k=Da(p),f=e.trend==="week"?"week":"day",y=ht(p,f),T=p.map(t=>t.day||String(t.savedAt||"").slice(0,10)).filter(fa).sort(),j=e.preset==="all"&&!S&&T.length?T[0]:b,P=v.length-$.length,Y=S||P>0,B=`<div class="period-row">
    <div class="seg" role="group" aria-label="Dashboard period">
      <button type="button" data-action="dash-period" data-value="7d" aria-pressed="${e.preset==="7d"}">7 days</button>
      <button type="button" data-action="dash-period" data-value="30d" aria-pressed="${e.preset==="30d"}">30 days</button>
      <button type="button" data-action="dash-period" data-value="all" aria-pressed="${e.preset==="all"}">All</button>
      <button type="button" data-action="dash-period" data-value="custom" aria-pressed="${e.preset==="custom"}">Custom</button>
    </div>
    <div class="seg" role="group" aria-label="Trend by">
      <button type="button" data-action="dash-trend" data-value="day" aria-pressed="${f==="day"}">By day</button>
      <button type="button" data-action="dash-trend" data-value="week" aria-pressed="${f==="week"}">By week</button>
    </div>
    ${e.preset==="custom"?`<div class="custom-dates">
      <label><span class="field-label">From</span>${Za({id:"dash-from",attrs:'data-dash-date="from"',value:e.from||oa(m,-29),enter:"next"})}</label>
      <label><span class="field-label">To</span>${Za({id:"dash-to",attrs:'data-dash-date="to"',value:e.to||m,enter:"done"})}</label>
    </div>`:""}
  </div>`,z=x.length===0?"":` Showing ${x.length} of ${v.length} saved ${v.length===1?"result":"results"}${h.historyDays?` from ${a(b)} to ${a(u)}`:""}.`,U=Y?`<section class="panel lock-box" aria-label="Plan history limits">
        <p class="hint">${h.historyDays?`Free keeps ${h.historyDays} days of history and ${h.maxSavedResults} saved results.`:""}${z} <a href="#/billing">See plans</a></p>
      </section>`:"",E=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Dashboard</h1>
    <p class="lead">Usage from saved results${x.length?` (${a(j)} to ${a(u)})`:""}.</p>
  </div>`,I=new Date().getMonth()===11?`<section class="panel wrapped-card" aria-label="Wrapped">
        <div class="panel-head"><h2 class="section-title">Wrapped ${new Date().getFullYear()}</h2><span class="pill pill-optional">December</span></div>
        <p class="hint">Your year in saved results.</p>
        <p class="mt12"><a class="btn btn-primary" href="#/wrapped/${new Date().getFullYear()}" data-focus="open-wrapped">Open Wrapped ${new Date().getFullYear()}</a></p>
      </section>`:"";if($.length===0){let t=v.length>0,l=t?`${v.length} saved ${v.length===1?"result":"results"} outside your plan limits.${h.historyDays?` Free keeps the newest ${h.maxSavedResults} from the last ${h.historyDays} days.`:""}`:"",s=t?`${l}${i.savedNote?` ${i.savedNote}`:""}`:i.savedNote||"",o=t?`<section class="panel empty-state" aria-label="Saved results outside plan limits">
          <h2 class="panel-title">No saved results to show.</h2>
          <p class="hint mt8">${a(s)}</p>
          <p class="mt16"><a class="btn btn-primary" href="#/billing">See plans</a></p>
        </section>`:`<section class="panel empty-state" aria-label="No saved results">
          <h2 class="panel-title">No saved results yet.</h2>
          ${s?`<p class="hint mt8" role="status">${a(s)}</p>`:""}
          <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
        </section>`,g=(await Ct(r,{title:"Example estimate"})).replace(/<div class="stat-big">([^<]+)<\/div>/g,(D,_)=>{let J=_.lastIndexOf(" ");return J<0?D:`<div class="stat-big"><span class="example-num">${_.slice(0,J)}</span> <span class="stat-unit">${_.slice(J+1)}</span></div>`});return`<div class="stack">
      ${E}
      ${o}
      ${g}
      ${I}
    </div>`}if(x.length===0)return`<div class="stack">
      ${E}
      <section aria-label="Dashboard period">${B}</section>
      ${U}
      <section class="panel empty-state" aria-label="No saved results in period">
        <h2 class="panel-title">No saved results in this period.</h2>
        <p class="hint mt8">${$.length} saved ${$.length===1?"result":"results"} in total.</p>
        <p class="mt16"><button type="button" class="btn btn-primary" data-action="dash-period" data-value="all">Show all saved results</button></p>
      </section>
      ${I}
    </div>`;let O=k.totals,K=`<section class="panel" aria-label="Totals for the chosen period">
    <div class="panel-head"><h2 class="section-title">Totals</h2><span class="pill pill-measured">${O.count} counted</span></div>
    <div class="stats">
      ${La("Energy","energy",O.energy,"")}
      ${La("Water","water",O.water,"")}
      ${La("CO2","co2",O.co2,"")}
    </div>
    <p class="hint mt12">Counted: ${ra(O.tokens.total)} tokens (in ${ra(O.tokens.in)}, out ${ra(O.tokens.out)})${O.requests!=null?`, ${tt(O.requests)} measured requests`:""}.${N>0?` ${N} overlapping ${N===1?"result counts":"results count"} once.`:""} <a class="inline-link" href="${X("/kleen/mockup/method/")}">Method</a></p>
  </section>`,w=Math.max(...y.map(t=>t.energy.mid),0),c=new Map(y.map(t=>[t.key,t])),R=b,q=u;e.preset==="all"&&!S&&(R=T[0]||m,q=m);let G=[];if(f==="week"){let t=Ga(R),l=Ga(q),s=0;for(;t<=l&&s<3e3;)G.push(t),t=oa(t,7),s++}else{let t=R,l=0;for(;t<=q&&l<4e3;)G.push(t),t=oa(t,1),l++}let C=G.map(t=>({key:t,bucket:c.get(t)||{key:t,count:0,energy:{low:0,mid:0,high:0}}})),ca=t=>new Date(t+"T00:00:00Z"),Ia=t=>{let l=ca(t);return Number.isNaN(l.getTime())?t:l.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric",timeZone:"UTC"})},ya=t=>{let l=ca(t);return Number.isNaN(l.getTime())?t:`Week of ${l.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric",timeZone:"UTC"})}`},Q=t=>{let l=ca(t);return Number.isNaN(l.getTime())?t:l.toLocaleDateString("en-US",{month:"short",day:"numeric",timeZone:"UTC"})},Ma=t=>{let l=ca(t);return Number.isNaN(l.getTime())?t:l.toLocaleDateString("en-US",{month:"short",timeZone:"UTC"})},W=C.length,ua=[];C.forEach((t,l)=>{t.bucket.count>0&&ua.push(l)});let ea=ua.length===1,A=new Set,H=new Map,na=new Map,ba=new Set,ga=new Set(C.map(t=>t.key.slice(0,4))).size>1;if(f==="day"&&e.preset==="all"&&W>1){let t=[],l="";C.forEach((s,o)=>{let d=s.key.slice(0,7);d!==l&&(t.push(o),l=d)}),t.forEach((s,o)=>{A.add(s),H.set(s,Ma(C[s].key)),ga&&(o===0||C[s].key.slice(5,7)==="01")&&na.set(s,C[s].key.slice(0,4)),t.length>12&&o%2===1&&ba.add(s)})}else if(W<=8)C.forEach((t,l)=>{A.add(l),H.set(l,Q(t.key))});else{let t=Math.min(6,W);for(let l=0;l<t;l++){let s=t>1?Math.round(l*(W-1)/(t-1)):0;A.add(s),H.set(s,Q(C[s].key))}}if(W===1&&(A.add(0),H.set(0,Q(C[0].key))),ea){let t=ua[0];if(W===1)A.add(0),H.set(0,Q(C[0].key));else if(A.has(t))H.set(t,Q(C[t].key));else{let l=-1,s=1/0;A.forEach(o=>{let d=Math.abs(o-t);d<s&&(s=d,l=o)}),l>=0&&s<=Math.max(2,Math.round(W/12))&&(A.delete(l),H.delete(l),na.delete(l),ba.delete(l)),A.add(t),H.set(t,Q(C[t].key))}ga&&na.set(t,C[t].key.slice(0,4))}let Qa=C.map(t=>{let l=t.bucket;if(!l||!l.count)return'<div class="trend-slot" aria-hidden="true"></div>';let s=M(l.energy,"energy"),o=w>0?Math.max(2,Math.round(l.energy.mid/w*100)):2,d=f==="week"?ya(t.key):Ia(t.key),g=`${d}: ${s.mid} energy, range ${s.range}${l.count>1?`, ${l.count} saved results`:""}`;return`<div class="trend-slot"><button type="button" class="trend-bar" aria-label="${a(g)}"><span class="trend-tip"><span class="trend-tip-date">${a(d)}</span><span class="trend-tip-value">${a(s.mid)}</span></span><span class="trend-stack" style="height:${o}%">${ea?`<span class="trend-single-val">${a(s.mid)}</span>`:""}<span class="trend-fill"></span></span></button></div>`}).join(""),Aa=C.map((t,l)=>{let s=["trend-tick",l===0?"is-first":"",l===W-1?"is-last":"",ba.has(l)?"is-thin":""].filter(Boolean).join(" "),o=A.has(l),d=o?`<span class="trend-tick-main">${a(H.get(l)||"")}</span>`:"",g=o&&na.has(l)?`<span class="trend-tick-yr">${a(na.get(l))}</span>`:"";return`<span class="${s}">${d}${g}</span>`}).join(""),ha=y.map(t=>{let l=M(t.energy,"energy"),s=M(t.water,"water"),o=M(t.co2,"co2"),d=f==="week"?`Week of ${t.key}`:t.key;return`<tr>
      <td class="num stack-lead-a" data-label="${f==="week"?"Week starting":"Day"}">${a(d)}</td>
      <td class="r num stack-pair" data-label="Saved"><span class="stack-val">${t.count}</span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${l.mid}<span class="range">${l.rangeNum} ${l.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${s.mid}<span class="range">${s.rangeNum} ${s.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${o.mid}<span class="range">${o.rangeNum} ${o.unit}</span></span></td>
    </tr>`}).join(""),Pa=`<section class="panel trend-panel" aria-label="Trend">
    <div class="panel-head"><h2 class="section-title">Trend by ${f}</h2><span class="pill pill-estimated">Estimated</span></div>
    <div class="trend-chart" role="group" aria-label="Energy by ${f} chart">
      <span class="trend-hint" aria-hidden="true">Hover or focus a bar for the date and value.</span>
      <div class="trend-plot">
        <div class="trend-grid" style="--trend-cols:${W}">${Qa}</div>
      </div>
      <div class="trend-axis" style="--trend-cols:${W}" aria-hidden="true">${Aa}</div>
    </div>
    <div class="table-wrap stack-wrap mt12">
      <table class="table stack-table">
        <caption class="sr-only">Energy trend by ${f}</caption>
        <thead><tr><th scope="col">${f==="week"?"Week starting":"Day"}</th><th scope="col" class="r">Saved</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${ha}</tbody>
      </table>
    </div>
  </section>`,Ua=k.models.slice(0,5).map(t=>{let l=M(t.energy,"energy"),s=M(t.water,"water"),o=M(t.co2,"co2");return`<tr>
      <td class="stack-lead-a" data-label="Model"><span class="model-name">${a(_a(t.model))}</span><span class="sub">${a($t(t.provider))}</span></td>
      <td class="r num stack-pair" data-label="Tokens"><span class="stack-val">${ra(t.tokens)}<span class="range">${Ka(t.share)} of tokens</span></span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${l.mid}<span class="range">${l.rangeNum} ${l.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${s.mid}<span class="range">${s.rangeNum} ${s.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${o.mid}<span class="range">${o.rangeNum} ${o.unit}</span></span></td>
    </tr>`}).join(""),$a=`<section class="panel" aria-label="Top models">
    <div class="panel-head"><h2 class="section-title">Top models</h2><span class="pill pill-estimated">Estimated</span></div>
    ${k.models.length===0?'<p class="hint">No model rows in these saved results.</p>':`<div class="table-wrap stack-wrap">
      <table class="table stack-table">
        <caption class="sr-only">Top models by energy use</caption>
        <thead><tr><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${Ua}</tbody>
      </table>
    </div>`}
  </section>`,ja=k.regions.slice(0,5).map(t=>{let l=M(t.energy,"energy"),s=M(t.water,"water"),o=M(t.co2,"co2");return`<tr>
      <td class="stack-lead-a" data-label="Data center"><span class="model-name">${a(t.name)}</span><span class="sub">${a(t.operator)} · ${a(t.region||t.country)}</span></td>
      <td class="r num stack-pair" data-label="Token share"><span class="stack-val">${Ka(t.share)}<span class="range">of tokens</span></span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${l.mid}<span class="range">${l.rangeNum} ${l.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${s.mid}<span class="range">${s.rangeNum} ${s.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${o.mid}<span class="range">${o.rangeNum} ${o.unit}</span></span></td>
    </tr>`}).join(""),Ba=`<section class="panel" aria-label="Top regions">
    <div class="panel-head"><h2 class="section-title">Top regions</h2><span class="pill pill-estimated">Likely</span></div>
    ${k.regions.length===0?'<p class="hint">No region rows in these saved results.</p>':`<div class="table-wrap stack-wrap">
      <table class="table stack-table">
        <caption class="sr-only">Top data centers by energy use</caption>
        <thead><tr><th scope="col">Data center</th><th scope="col" class="r">Token share</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${ja}</tbody>
      </table>
    </div>`}
  </section>`,Wa=x.map(t=>{let l=t.result&&t.result.region,s=l&&l.mode==="selected"?` · Region ${a(l.name||l.code)}`:"",o=t.result&&t.result.routing||t.routing||null,d=o&&o.pair?o.pair:"",g=o&&o.line&&St(o).line||"",D=d?`Period ${a(t.range.from)} to ${a(t.range.to)} · ${a(d)}`:`Period ${a(t.range.from)} to ${a(t.range.to)}${s}`,_=g?`${D} · ${a(g)}`:D,J=M(t.energy,"energy"),Ha=M(t.water,"water"),Fa=M(t.co2,"co2"),Rt=(t.models||[]).map(Ot=>_a(Ot)).join(", ")||"Unknown model",Tt=i.confirmDeleteId===t.id?`<tr class="confirm-row stack-confirm">
      <td colspan="7" class="stack-span">
        <div class="confirm-row-in">
          <p class="hint grow">Delete this saved result (${a(t.range.from)} to ${a(t.range.to)})? This cannot be undone.</p>
          <div class="row-actions">
            ${wa(n,"exports")?`<button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="json" data-id="${a(t.id)}">Export first (JSON)</button><button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="csv" data-id="${a(t.id)}">Export first (CSV)</button>`:""}
            <button type="button" class="btn btn-danger btn-sm" data-action="delete-saved-confirm" data-id="${a(t.id)}">Delete</button>
            <button type="button" class="btn btn-secondary btn-sm" data-action="delete-saved-cancel">Cancel</button>
          </div>
        </div>
      </td>
    </tr>`:"";return`<tr>
      <td class="num stack-lead-a" data-label="Saved">${a(t.day||String(t.savedAt).slice(0,10))}</td>
      <td class="stack-pair" data-label="Model"><span class="stack-val"><span class="model-name">${a(Rt)}</span><span class="sub" data-saved-pair="${a(d)}"${g?` data-saved-routing="${a(g)}"`:""}>${_}</span></span></td>
      <td class="r num stack-pair" data-label="Tokens"><span class="stack-val">${ra(t.tokens&&t.tokens.total||0)}</span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${J.mid}<span class="range">${J.rangeNum} ${J.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${Ha.mid}<span class="range">${Ha.rangeNum} ${Ha.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${Fa.mid}<span class="range">${Fa.rangeNum} ${Fa.unit}</span></span></td>
      <td class="r stack-action"><div class="row-actions"><button type="button" class="btn btn-secondary btn-sm" data-action="open-saved" data-id="${a(t.id)}">Open</button><button type="button" class="btn btn-quiet btn-sm" data-action="delete-saved-ask" data-id="${a(t.id)}">Delete</button></div></td>
    </tr>${Tt}`}).join(""),Xa=`<section class="panel" aria-label="Saved results list">
    <div class="panel-head"><h2 class="section-title">Saved results</h2><span class="pill pill-measured">${x.length}</span></div>
    ${i.savedNote?`<p class="hint mt8" role="status">${a(i.savedNote)}</p>`:""}
    <div class="table-wrap stack-wrap mt12">
      <table class="table stack-table saved-table">
        <caption class="sr-only">Saved result rows</caption>
        <thead><tr><th scope="col">Saved</th><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
        <tbody>${Wa}</tbody>
      </table>
    </div>
  </section>`;return`<div class="stack">
    ${E}
    <section aria-label="Dashboard period">${B}</section>
    ${U}
    ${K}
    ${Pa}
    <div class="dash-cols">
      ${$a}
      ${Ba}
    </div>
    ${Xa}
    ${I}
  </div>`}async function Et(i,n){let r=i.integrations&&i.integrations.apps||{},h=i.fields||{},m=[{id:"slack",name:"Slack",label:"Channel",def:"#ai-footprint",opts:[["daily","Daily summary"],["weekly","Weekly summary"]]},{id:"sheets",name:"Google Sheets",label:"Spreadsheet",def:"AI footprint",opts:[["save","On save"],["daily","Daily"]]},{id:"webhook",name:"Webhook",label:"Endpoint URL",def:"https://hooks.myteam.dev/kleen",opts:[["save","On save"],["daily","Daily"]]}],v=i.intTestSaved||{};return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
      <h1>Integrations</h1>
      <p class="lead">Slack, Google Sheets and webhook settings.</p>
    </div>
    <div class="int-list">${m.map(e=>{let b=r[e.id],u=!!(b&&b.connected),S=u?"":String(h[`int-${e.id}-target`]||""),x=!u&&S.trim()!=="",p=u?b.target:S,N=u?b.when||e.opts[0][0]:h[`int-${e.id}-when`]||e.opts[0][0],k=i.integrationSaved&&i.integrationSaved.app===e.id?i.integrationsNote:"",f=u?"saved":x?"dirty":"not saved";return`<section class="int-row" aria-label="${a(e.name)}" data-status="${f}">
        <div class="int-id">
          <h2 class="int-name">${a(e.name)}</h2><span class="int-state">${u?"Saved":x?"Unsaved changes":"Not saved"}</span>
        </div>
        <div class="int-form">
          <label><span class="field-label">${a(e.label)}</span><input class="input" id="int-${e.id}-target" data-field="int-${e.id}-target" type="${e.id==="webhook"?"url":"text"}" inputmode="${e.id==="webhook"?"url":"text"}" enterkeyhint="done" value="${a(p)}" placeholder="Example: ${a(e.def)}" autocomplete="off"${u?" disabled":""}></label>
          <label><span class="field-label">When</span><select class="input" id="int-${e.id}-when" data-field="int-${e.id}-when"${u?" disabled":""}>${e.opts.map(([y,T])=>`<option value="${y}"${N===y?" selected":""}>${T}</option>`).join("")}</select></label>
        </div>
        <div class="int-act">
          <p class="row-actions">${u?`<button type="button" class="btn btn-secondary btn-sm${v[e.id]?" btn-wrap":""}" data-action="int-test" data-id="${e.id}">${v[e.id]?"Saved to Inbox":"Save test to Inbox"}</button><button type="button" class="btn btn-quiet btn-sm" data-action="int-disconnect" data-id="${e.id}">Remove</button>`:x?`<button type="button" class="btn btn-primary btn-sm" data-action="int-connect" data-id="${e.id}">Save in browser</button>`:`<button type="button" class="btn btn-secondary btn-sm" data-action="int-connect" data-id="${e.id}" disabled aria-disabled="true">Save in browser</button>`}</p>
          ${k?`<p class="hint mt8" data-int-result role="status">${a(k)}</p>`:""}
        </div>
      </section>`}).join("")}</div>
  </div>`}var Ea=[["value","Value",12],["impactLite","Impact Lite",16],["impact","Impact",20]];async function It(i,n){let{default:r}=await import("./ledger-payments.YKKQE7UK.js"),h=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Carbon</p>
    <h1>Carbon</h1>
    <p class="lead">Estimate credits from saved results.</p>
  </div>`,m=da(n,sa()),v=Ca(m),e=Da(v).totals,b=M(e.co2,"co2"),u=e.co2.mid/1e6,S=e.co2.low/1e6,x=e.co2.high/1e6,p=c=>aa(c,3),N=e.count===0?`<section class="panel empty-state" aria-label="No saved usage">
        <h2 class="panel-title">No saved results yet.</h2>
        <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
      </section>`:`<section class="panel carbon-saved-panel" aria-label="Saved usage">
        <div class="panel-head"><h2 class="section-title">CO2 from saved results</h2><span class="pill pill-estimated">Estimated</span></div>
        <div class="stats stats-2 carbon-stats">
          <div class="stat">
            <div class="stat-head"><span class="stat-name">Total CO2</span></div>
            <div class="stat-big">${b.mid}</div>
            <div class="stat-range">Range ${b.range}</div>
          </div>
          <div class="stat">
            <div class="stat-head"><span class="stat-name">Credits to pay it off</span><span class="pill pill-optional">1 credit = 1,000 kg CO2</span></div>
            <div class="stat-big">${p(u)} ${Math.abs(u-1)<5e-4?"credit":"credits"}</div>
            <div class="stat-range">Range ${p(S)} – ${p(x)} credits</div>
          </div>
        </div>
      </section>`,k=Ra().filter(c=>c.kind==="credit"),f=k.reduce((c,R)=>c+(Number(R.tonnes)||0),0),y=k.reduce((c,R)=>c+(Number(R.amountUsd)||0),0),T=i.fields||{},j=T["cr-portfolio"]||"value",P=T["cr-tonnes"]!==void 0?T["cr-tonnes"]:"1",Y=Ea.find(c=>c[0]===j)||Ea[0],B=Number(P)>0?Number(P)*Y[2]:0,z=k.map(c=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${a(pa(c))}</td>
      <td class="stack-pair" data-label="Order"><span class="stack-val"><span class="model-name">${a(c.id)}</span><span class="sub">${a(c.portfolioName||c.portfolio)}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${a(aa(Number(c.tonnes)||0,3))} t</span></td>
      <td class="r num stack-pair" data-label="Amount"><span class="stack-val">${a(la(Number(c.amountUsd)||0))}</span></td>
      <td class="stack-pair" data-label="Reference"><span class="stack-val">${a(c.referenceId||V)}</span></td>
      <td class="stack-pair" data-label="Project"><span class="stack-val">${a(c.projectName||V)}</span></td>
      <td class="stack-pair" data-label="Registry"><span class="stack-val">${a(c.registryName||V)}</span></td>
      <td class="stack-pair" data-label="Retirement date"><span class="stack-val">${a(c.retirementDate||V)}</span></td>
      <td class="r stack-action"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${a(c.id)}">Download receipt</button></td>
    </tr>`).join(""),U=r.filter(c=>c.status==="paid"),E=c=>za(c,""),I="Registry details not published",O=c=>{let R=[],q=E(c.projectName),G=E(c.registryName),C=E(c.retirementDate);return q&&R.push(`Project ${q}`),G&&R.push(`Registry ${G}`),C&&R.push(`Retired ${C}`),R.length?R.join(" · "):I},K=U.length>0&&U.every(c=>O(c)===I),w=U.map(c=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${a(Nt(c.ts))}</td>
      <td class="stack-pair" data-label="Batch"><span class="stack-val"><span class="model-name">${a(c.id)}</span><span class="sub">${a(c.portfolioName||c.portfolio)}</span>${K?"":`<span class="batch-registry-note">${a(O(c))}</span>`}</span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${a(Number(c.paidOffKg||c.kg||0).toLocaleString("en-US",{maximumFractionDigits:4}))} kg</span></td>
      <td class="stack-pair" data-label="Reference"><span class="stack-val">${a(za(c.referenceId))}</span></td>
    </tr>`).join("");return`<div class="stack">
    ${h}
    ${N}
    <div class="dash-cols">
      <section class="panel" aria-label="Test order">
        <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-optional">1 credit = 1 tonne CO2</span></div>
        <div class="int-form">
          <label><span class="field-label">Portfolio</span><select class="input" id="cr-portfolio" data-field="cr-portfolio">${Ea.map(([c,R,q])=>`<option value="${c}"${j===c?" selected":""}>${R} · $${q} per tonne</option>`).join("")}</select></label>
          <label><span class="field-label">Tonnes of CO2</span><input class="input mono" id="cr-tonnes" data-field="cr-tonnes" type="number" inputmode="decimal" enterkeyhint="done" autocomplete="off" min="0.01" step="0.01" value="${a(P)}"></label>
        </div>
        <p class="hint mt8">Test total: <strong class="mono" id="cr-total">${a(la(B))}</strong></p>
        <p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="credits-buy">Start test order</button></p>
        ${i.creditsNote?`<p class="hint mt8" role="status">${a(i.creditsNote)}</p>`:""}
      </section>
      <section class="panel" aria-label="Test receipts">
        <div class="panel-head"><h2 class="section-title">Test receipts</h2><span class="pill pill-measured">${k.length}</span></div>
        ${k.length===0?'<p class="hint">No test orders yet.</p>':`<p class="hint">Test tonnes: <strong class="mono">${a(aa(f,3))} t</strong> · ${a(la(y))}.</p><div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Carbon credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">CO2</th><th scope="col" class="r">Amount</th><th scope="col">Reference</th><th scope="col">Project</th><th scope="col">Registry</th><th scope="col">Retirement date</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${z}</tbody></table></div>`}
      </section>
    </div>
    <section class="panel" aria-label="Carbon ledger">
      <div class="panel-head"><h2 class="section-title">Public ledger retired batches</h2><span class="pill pill-measured">${U.length} paid</span></div>
      ${K?`<p class="hint mt8 batch-registry-section-note">${a(I)}</p>`:""}
      ${w?`<div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Public ledger retired batches</caption><thead><tr><th scope="col">Date</th><th scope="col">Batch</th><th scope="col" class="r">CO2</th><th scope="col">Reference</th></tr></thead><tbody>${w}</tbody></table></div>`:""}
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="${X("/kleen/ledger/")}">View the public ledger</a></p>
    </section>
  </div>`}function Mt(i,n){let r=n&&Array.isArray(n.members)?n.members:[];return[{id:"self",email:i.email||"Account",role:i.role,status:"active",self:!0},...r]}function At(i,n){let r=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Team</h1>
    <p class="lead">Members, roles and seats in this workspace.</p>
  </div>`;if(!wa(n,"teamDashboard"))return`<div class="stack">${r}
      <section class="panel lock-box" aria-label="Team is on Business">
        <div class="lock-head"><h2 class="section-title">Team is on Business</h2><span class="pill pill-optional">Locked</span></div>
        <p class="lock-line mt8">Team list, roles and ${L.business.seats} seats.</p>
        <p class="hint mt8">You are on ${a(Z(n).name)}.</p>
        <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">See Business plans</a></p>
      </section>
    </div>`;let h=Z(n),m=Mt(n,i.team),v=Na(n,i.team),$=h.seats,e=typeof $=="number"&&v>=$,b=m[0],u=dt(n),S=pt(n)&&va(n),x=m.map(y=>{let T=!!y.self,j;return T||!u?j=`<span class="role-tag">${a(Va(y.role))}</span>`:j=`<select class="input input-sm" data-role-for="${a(y.id)}" aria-label="Role for ${a(y.email)}">
        <option value="owner" ${y.role==="owner"?"selected":""}>Owner</option>
        <option value="member" ${y.role==="member"?"selected":""}>Member</option>
        <option value="viewer" ${y.role==="viewer"?"selected":""}>Viewer</option>
      </select>`,`<tr>
      <td class="stack-lead-a" data-label="Person"><span class="model-name">${a(y.email)}</span>${T?'<span class="sub">You</span>':""}</td>
      <td class="stack-pair" data-label="Role"><span class="stack-val">${j}</span></td>
      <td class="stack-pair" data-label="Status"><span class="stack-val"><span class="pill ${y.status==="active"?"pill-connected":"pill-off"}">${y.status==="active"?"Active":"In team list"}</span></span></td>
      <td class="r stack-action">${!T&&u?`<button type="button" class="btn btn-quiet btn-sm" data-action="team-remove" data-id="${a(y.id)}" aria-label="Remove ${a(y.email)}">Remove</button>`:""}</td>
    </tr>`}).join(""),p=typeof $=="number"?`${v} of ${$} included ${$===1?"seat":"seats"} used.`:`${v} ${v===1?"seat":"seats"} used. Seats for ${a(h.name)} are set by custom terms.`,N=i.fields||{},k=N["team-role-select"]==="viewer"?"viewer":"member",f=va(n)?S?`<div class="invite-grid">
          <label><span class="field-label">Email</span><input class="input" id="team-email" data-field="team-email" type="email" inputmode="email" enterkeyhint="send" autocomplete="off" placeholder="name@company.com" value="${a(N["team-email"]||"")}"></label>
          <label><span class="field-label">Role</span><select class="input" id="team-role-select" data-field="team-role-select">
            <option value="member" ${k==="member"?"selected":""}>Member</option>
            <option value="viewer" ${k==="viewer"?"selected":""}>Viewer</option>
          </select></label>
          <div class="invite-act"><button type="button" class="btn btn-primary" data-action="team-invite"${e?' disabled aria-disabled="true"':""}>Add to team list</button></div>
        </div>
        ${e?`<p class="hint mt8">All included seats are in use.${typeof h.seats=="number"?" More seats are available on Enterprise.":""}</p>`:""}`:`<p class="hint">${a(ia(n)||"Only owners and members can invite.")}</p>`:`<p class="hint">${a(ia(n))}</p>`;return`<div class="stack">
    ${r}
    ${Oa(n)}
    <section class="panel" aria-label="Seats">
      <div class="panel-head"><h2 class="section-title">Seats</h2><span class="pill pill-measured">${a(h.name)}</span></div>
      <p class="hint">${p}</p>
      <div class="meter mt12" role="img" aria-label="${v} of ${typeof $=="number"?$:"custom"} seats used">
        <div class="meter-track"><span class="meter-fill" style="width:${typeof $=="number"?Math.min(100,Math.round(v/$*100)):v>0?100:0}%"></span></div>
        <div class="meter-meta"><span>${v} used</span><span>${typeof $=="number"?`${$} included`:"Custom terms"}</span></div>
      </div>
    </section>
    <section class="panel" aria-label="View as role">
      <div class="panel-head"><h2 class="section-title">Your role</h2></div>
      <div class="period-row mt12">
        <div class="seg" role="group" aria-label="View as role">
          ${["owner","member","viewer"].map(y=>`<button type="button" data-action="set-role" data-role="${y}" aria-pressed="${n.role===y}">${Va(y)}</button>`).join("")}
        </div>
      </div>
      ${ia(n)?`<p class="hint mt8">${a(ia(n))}</p>`:""}
    </section>
    <section class="panel" aria-label="Members">
      <div class="panel-head"><h2 class="section-title">Members</h2><span class="pill pill-measured">${m.length}</span></div>
      <div class="table-wrap stack-wrap">
        <table class="table stack-table team-table">
          <caption class="sr-only">Team members</caption>
          <thead><tr><th scope="col">Email</th><th scope="col">Role</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
          <tbody>${x}</tbody>
        </table>
      </div>
      ${i.teamMemberNote?`<p class="hint mt8" role="status">${a(i.teamMemberNote)}</p>`:""}
    </section>
    <section class="panel" aria-label="Invite">
      <div class="panel-head"><h2 class="section-title">Add to team list</h2><span class="pill pill-optional">Team list</span></div>
      <div class="mt12">${f}</div>
      ${i.teamInviteNote?`<p class="hint mt8" role="status">${a(i.teamInviteNote)}</p>`:""}
    </section>
  </div>`}function Pt(i,n){let r=Z(n),h=ot(n),m=lt(n),v=sa(),$=da(n,v).length,e=Object.keys(i.keys||{}).filter(s=>i.keys[s]).length,b=Na(n,i.team),u=rt(n),S=it(n),x=ct(n),p=n.plan==="trial"?S?`<section class="panel lock-box" aria-label="Trial ended"><p class="hint">Trial ended ${a(qa(n))}. You are on Free.</p></section>`:`<section class="panel trial-panel" aria-label="Trial countdown"><p class="hint"><strong class="k-inline">Trial:</strong> ${x} ${x===1?"day":"days"} left, ends ${a(qa(n))}.</p></section>`:"",N=s=>at(s,"/kleen/#/billing"),k=m==="personal"||m==="business",f=!!n.canceled,y=n.renewalAt||(n.purchasedAt?n.purchasedAt+30*xt:null),T=n.accessEnds||y,j=ma(T),P=ma(y),Y=ta.indexOf(m),B=m==="business"?"personal":m==="personal"||m==="trial"?"free":"",z=ta.map(s=>{let o=L[s],d=m===s,g="";return d?g="":s==="trial"?g=m==="free"?n.signedIn?'<button type="button" class="btn btn-primary btn-sm" data-action="start-trial">Start 14 day trial</button>':`<a class="btn btn-primary btn-sm" href="${N("Trial")}">Start 14 day trial</a>`:'<button type="button" class="btn btn-quiet btn-sm" disabled aria-disabled="true" title="Trial is available on Free">Start 14 day trial</button>':s==="personal"?g=m==="business"?'<button type="button" class="btn btn-quiet btn-sm" data-action="downgrade-ask" data-plan="personal">Downgrade to Personal</button>':'<button type="button" class="btn btn-primary btn-sm" data-action="checkout-plan" data-plan="personal">Choose Personal</button>':s==="business"?g='<button type="button" class="btn btn-primary btn-sm" data-action="checkout-plan" data-plan="business">Choose Business</button>':s==="free"?g=n.signedIn&&Y>ta.indexOf("free")?'<button type="button" class="btn btn-quiet btn-sm" data-action="downgrade-ask" data-plan="free">Switch to Free</button>':"":g=`<a class="btn btn-secondary btn-sm" href="${X("/kleen/contact/")}">Contact Kleen</a>`,`<div class="plan-card${d?" is-current":""}" role="group" aria-label="${a(o.name)} plan${d?", current plan":""}">
      <span class="plan-top"><span class="plan-name">${a(o.name)}</span></span>
      <span class="plan-who">${a(o.who)}</span>
      <span class="plan-price">${a(o.price)}</span>
      <div class="plan-act">${d?'<span class="plan-current">Current</span>':g}</div>
    </div>`}).join(""),U=n.signedIn&&n.role!=="owner"?ia(n)||"Only an owner can change the plan.":"";function E(s,o,d=null,g=!1){let D=typeof d=="number";return`<div class="usage-row${D?" has-meter":""}">
      <div class="usage-top">
        <span class="usage-name">${a(s)}</span>
        ${g?'<span class="pill pill-optional">Locked</span>':""}
        ${D?`<span class="usage-meter" aria-hidden="true"><span style="width:${d}%"></span></span>`:""}
        <span class="usage-val num">${a(o)}</span>
      </div>
    </div>`}let I=r.maxSavedResults,O=typeof I=="number",K=O&&I>0?Math.min(100,Math.round($/I*100)):null,w=O?`${$} / ${I}`:`${$} / Unlimited`,c=r.historyDays?`${r.historyDays} days`:"Full history",R=typeof r.seats=="number",q=r.teamDashboard&&R&&r.seats>0?Math.min(100,Math.round(b/r.seats*100)):null,G=!r.teamDashboard,C=!r.apiKeys,ca=G?ka("teamDashboard"):R?`${b} / ${r.seats}`:`${b} / Custom seats`,Ia=r.apiKeys?`${e} connected`:ka("apiKeys"),ya=xa(n),Q=!r.exports,Ma=r.exports?"On":ya?"Last export only":ka("exports"),W=`<section class="panel" aria-label="Usage against plan limits">
    <div class="panel-head"><h2 class="section-title">Usage against plan limits</h2></div>
    <div class="usage-list">
      ${E("Saved results",w,K)}
      ${E("History kept",c)}
      ${E("Seats in team list",ca,q,G)}
      ${E("Provider keys",Ia,null,C)}
      ${E("Exports",Ma,null,Q)}
    </div>
  </section>`,ua='<svg class="cmp-mark" role="img" aria-label="Yes" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',ea='<svg class="cmp-mark is-no" role="img" aria-label="No" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 6l12 12M18 6l-12 12"/></svg>',A=s=>s?ua:ea,H=[["Who it is for",s=>a(s.who)],["Price",s=>a(s.price)],["Account",s=>a(s.account)],["Enter tokens by hand",()=>A(!0)],["Provider keys",s=>A(s.apiKeys)],["History kept",s=>a(s.historyDays?`${s.historyDays} days`:"Full")],["Saved results",s=>a(s.maxSavedResults?String(s.maxSavedResults):"Unlimited")],["Exports (JSON and CSV)",s=>A(s.exports)],["API and SDK",()=>ea],["Integrations",()=>ea],["Carbon credit purchase",()=>ea],["Seats in team list",s=>a(s.teamDashboard?typeof s.seats=="number"?s.id==="business"?`${s.seats} seats included`:String(s.seats):"Custom seats":"No team list")],["Team workspace and dashboard",s=>A(s.teamDashboard)]],na=ta.map(s=>{let o=L[s],d=s===m;return`<div class="mp-row${d?" is-current":""}">
      <div class="mp-head"><span class="mp-name">${a(o.name)}${d?'<span class="mp-cur">Current</span>':""}</span><span class="mp-price">${a(o.price)}</span></div>
      ${H.filter(([g])=>g!=="Price").map(([g,D])=>`<div class="mp-field"><span class="mp-label">${a(g)}</span><span class="mp-val">${D(o)}</span></div>`).join("")}
    </div>`}).join(""),ba=`<section class="panel" aria-label="Plan matrix">
    <div class="panel-head"><h2 class="section-title">Compare plans</h2><span class="pill pill-optional">Prices</span></div>
    <div class="table-wrap matrix-wrap">
      <table class="table matrix-table">
        <caption class="sr-only">Compare plans</caption>
        <thead><tr><th scope="col">Feature</th>${ta.map(s=>`<th scope="col" class="${s===m?"is-current":""}">${a(L[s].name)}${s===m?'<span class="sub">Current</span>':""}</th>`).join("")}</tr></thead>
        <tbody>
          ${H.map(([s,o])=>`<tr><th scope="row">${a(s)}</th>${ta.map(d=>`<td class="${d===m?"is-current":""}" data-plan="${a(L[d].name)}">${o(L[d])}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
      <div class="matrix-phones" aria-hidden="true">${na}</div>
    </div>
  </section>`,ga=s=>{let o=r,d=L[s];if(!d)return"";let g=_=>_?"On":"Locked",D=[];return o.price!==d.price&&D.push(["Price",`${o.price} -> ${d.price}`]),o.historyDays!==d.historyDays&&D.push(["History kept",`${o.historyDays?`${o.historyDays} days`:"Full"} -> ${d.historyDays?`${d.historyDays} days`:"Full"}`]),D.push(["Saved results",`${typeof o.maxSavedResults=="number"?o.maxSavedResults:"Unlimited"} -> ${typeof d.maxSavedResults=="number"?d.maxSavedResults:"Unlimited"}`]),o.exports!==d.exports&&D.push(["Exports (JSON and CSV)",`${g(o.exports)} -> ${g(d.exports)}`]),o.apiKeys!==d.apiKeys&&D.push(["Provider keys",`${g(o.apiKeys)} -> ${g(d.apiKeys)}`]),o.teamDashboard!==d.teamDashboard&&D.push(["Team workspace and dashboard",`${g(o.teamDashboard)} -> ${g(d.teamDashboard)}`]),o.seats!==d.seats&&D.push(["Seats",`${typeof o.seats=="number"?o.seats:"Custom"} -> ${typeof d.seats=="number"?d.seats:"Custom"}`]),o.support!==d.support&&D.push(["Support",`${o.support} -> ${d.support}`]),D.map(([_,J])=>`<tr><th scope="row">${a(_)}</th><td>${a(J)}</td></tr>`).join("")},Aa=i.downgrade&&L[i.downgrade]&&i.downgrade!==m&&ta.indexOf(i.downgrade)<Y?(()=>{let s=L[i.downgrade],o=!s.exports&&r.exports?"Last export stays available for 30 days.":"";return`<section class="panel lock-box" aria-label="Downgrade preview">
      <div class="lock-head"><h2 class="section-title">Downgrade to ${a(s.name)}?</h2><span class="pill pill-optional">Before you confirm</span></div>
      <p class="hint mt8">What changes:</p>
      <div class="table-wrap mt12" tabindex="0" role="region" aria-label="Downgrade changes">
        <table class="table"><caption class="sr-only">Plan changes after downgrade</caption><thead><tr><th scope="col">Feature</th><th scope="col">Now -> After</th></tr></thead><tbody>${ga(i.downgrade)}</tbody></table>
      </div>
      <p class="hint mt8">${o}${o?" Older or over-limit data stays hidden.":""}</p>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="downgrade-confirm" data-plan="${a(i.downgrade)}">Confirm downgrade to ${a(s.name)}</button>
        <button type="button" class="btn btn-secondary" data-action="downgrade-cancel">Keep ${a(r.name)}</button>
      </div>
    </section>`})():"",ha=Ra(),Pa=ha.map(s=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${a(pa(s))}</td>
      <td class="stack-pair" data-label="Order"><span class="stack-val"><span class="model-name">${a(s.id)}</span><span class="sub">${a(s.title)}</span></span></td>
      <td class="r num stack-pair" data-label="Amount"><span class="stack-val">${a(Ta(s.amountUsd))}</span></td>
      <td class="r stack-action"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${a(s.id)}">Download receipt</button></td>
    </tr>`).join(""),Ua=`<section class="panel" aria-label="Receipts">
    <div class="panel-head"><h2 class="section-title">Receipts</h2><span class="pill pill-measured">${ha.length}</span></div>
    ${ha.length===0?'<p class="hint mt8">No receipts yet.</p>':`<div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Plan and credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">Amount</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${Pa}</tbody></table></div>`}
  </section>`,$a=Dt(),ja=ya?`<section class="panel" aria-label="Last export">
    <div class="panel-head"><h2 class="section-title">Last export</h2><span class="pill pill-optional">30 day access</span></div>
    <p class="hint">Available until ${a(ma(n.exportGraceUntil))}.</p>
    ${$a?`<p class="hint mt8">${a($a.name)} · saved ${a(String($a.at||"").slice(0,10))}</p><p class="mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="export-last">Download last export</button></p>`:'<p class="hint mt8">No export file saved before the downgrade.</p>'}
  </section>`:"",Ba=n.signedIn?`<p class="hint mt8">Signed in as ${a(n.email||"Account")}.</p>`:n.email?`<p class="hint mt8">Signed out. ${a(n.email)}. <a href="${nt}">Sign in</a></p>`:'<p class="hint mt8">Browser only. No account yet.</p>',Wa=k?`<div class="mt12">
    ${f?`<p class="hint"><strong class="k-inline">Renewal canceled.</strong> ${a(r.name)} stays active until ${a(j)}.</p>
         <p class="mt8"><button type="button" class="btn btn-secondary btn-sm" data-action="resume-renewal">Resume renewal</button></p>`:`<p class="hint"><strong class="k-inline">Renewal:</strong> ${P?a(P):"not set"}.</p>`}
    <div class="row-actions mt12">
      ${f?"":'<button type="button" class="btn btn-secondary btn-sm" data-action="cancel-renewal">Cancel renewal</button>'}
      ${B?`<button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="${a(B)}">Downgrade to ${a(L[B].name)}</button>`:""}
    </div>
  </div>`:m==="trial"&&B?'<div class="row-actions mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="free">Downgrade to Free</button></div>':"",t=`<section class="panel" aria-label="Kleen Chat preview">
    <div class="panel-head"><h2 class="section-title">Kleen Chat</h2><span class="pill pill-optional">Preview</span></div>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="${(s=>X(`/signin?plan=${encodeURIComponent(s)}&return=${encodeURIComponent(X("/kleen/mockup/chat/"))}`))("Chat Plus")}">Open Kleen Chat</a></p>
  </section>`,l=`${r.price}.`;return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Billing</h1>
      <p class="lead">Current plan, usage and limits.</p>
    </div>
    ${p}
    <section class="panel" aria-label="Current plan">
      <div class="panel-head"><h2 class="section-title">Current plan</h2><span class="pill pill-measured">${a(r.name)}</span></div>
      <p class="hint"><strong class="k-inline">${a(r.name)}</strong> · ${a(l)}</p>
      ${Ba}
      ${Wa}
      ${Aa}
    </section>
    ${ja}
    ${Ua}
    <section class="panel" aria-label="Change plan">
      <div class="panel-head"><h2 class="section-title">Change plan</h2></div>
      ${U?`<p class="hint">${a(U)}</p>`:""}
      <div class="plan-grid mt12">${z}</div>
    </section>
    ${W}
    ${t}
    ${ba}
  </div>`}function Ut(i,n){let r=i.checkout;if(!r)return'<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Checkout</h1></div><section class="panel"><p class="hint">No checkout is open.</p><p class="mt12"><a class="btn btn-primary" href="#/billing">Go to Billing</a></p></section></div>';if(r.receiptId){let p=wt(r.receiptId);if(p){let N=Number(p.tonnes)||0,k=p.kind==="credit"?`${aa(N,3)} ${Math.abs(N-1)<5e-4?"tonne":"tonnes"} of CO2 test order (not retired)`:`${L[p.plan||"personal"]?L[p.plan||"personal"].name:"Kleen"} plan test order`;return`<div class="stack">
        <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Test receipt</h1><p class="lead">${a(p.id)}</p></div>
        <section class="panel" aria-label="Test receipt" data-receipt="${a(p.id)}">
          <div class="panel-head"><h2 class="section-title">${a(p.title)}</h2><span class="pill pill-measured">${a(p.id)}</span></div>
          <div class="mt12">
            ${F("Order number",a(p.id))}
            ${F("Test amount",a(Ta(p.amountUsd)))}
            ${F("Date",a(pa(p)))}
            ${F("Item",a(k))}
            ${F("Status","Test order")}
            ${p.kind==="credit"?`${F("Reference",a(p.referenceId||V))}${F("Project",a(p.projectName||V))}${F("Registry",a(p.registryName||V))}${F("Retirement date",a(p.retirementDate||V))}`:""}
            ${p.cardLast4?F("Card",`test card ending ${a(p.cardLast4)}`):""}
          </div>
          <div class="row-actions mt12">
            <button type="button" class="btn btn-primary" data-action="download-receipt" data-id="${a(p.id)}">Download receipt</button>
            <a class="btn btn-secondary" href="#/billing">Go to Billing</a>
            ${p.kind==="credit"?'<a class="btn btn-secondary" href="#/carbon">Go to Carbon</a>':""}
          </div>
        </section>
      </div>`}}let h=r.kind==="credit",m=h?null:L[r.plan]||L.personal,v=h?Number(r.amountUsd)||0:et[r.plan]||0,$=h?`${aa(Number(r.tonnes)||0,3)} t CO2 test order`:`${m.name} test order`,e=Number(r.tonnes)||0,b=h?`${r.portfolioName||"Carbon"} portfolio · ${aa(e,3)} ${Math.abs(e-1)<5e-4?"tonne":"tonnes"} of CO2 at $${r.pricePerTonne} per tonne.`:`$${v} per month for the ${m.name} plan.`,u=i.fields||{},S=i.checkoutError?`<p class="key-status error mt8" role="alert">${a(i.checkoutError)}${i.checkoutOffline?' <button type="button" class="btn btn-secondary btn-sm" data-action="checkout-confirm">Retry</button>':""}</p>`:"",x=h?"#/carbon":"#/billing";return`<div class="stack checkout">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Checkout</p>
      <h1>Test checkout</h1>
      <p class="lead">${a(b)}</p>
    </div>
    <section class="panel" aria-label="Test order summary">
      <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-measured">${a($)}</span></div>
      <p class="hint mt8">Test total <strong class="mono">${a(la(v))}</strong></p>
    </section>
    <section class="panel" aria-label="Card details">
      <div class="panel-head"><h2 class="section-title">Card</h2></div>
      <p class="hint">Test card: 4242 4242 4242 4242, any future date, any 3 digits.</p>
      <div class="int-form mt12">
        <label><span class="field-label">Name on card</span><input class="input" id="co-name" data-field="co-name" type="text" autocomplete="off" value="${a(u["co-name"]||"")}"></label>
        <label><span class="field-label">Card number</span><input class="input mono" id="co-card" data-field="co-card" type="text" inputmode="numeric" autocomplete="off" placeholder="4242 4242 4242 4242" value="${a(u["co-card"]||"")}"></label>
        <label><span class="field-label">Expiry</span><input class="input mono" id="co-exp" data-field="co-exp" type="text" inputmode="numeric" autocomplete="off" placeholder="MM/YY" maxlength="5" value="${a(u["co-exp"]||"")}"></label>
        <label><span class="field-label">CVC</span><input class="input mono" id="co-cvc" data-field="co-cvc" type="text" inputmode="numeric" autocomplete="off" placeholder="123" maxlength="4" value="${a(u["co-cvc"]||"")}"></label>
      </div>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="checkout-confirm">Confirm test order · ${a(la(v))}</button>
        <button type="button" class="btn btn-secondary" data-action="checkout-cancel">Cancel</button>
      </div>
      ${i.checkoutError?S:""}
    </section>
  </div>`}function jt(i,n){let r=Z(n),h=Sa(n),m=va(n),v=r.workspace&&h&&m,$=r.workspace?null:Ya(n,"workspace"),e=r.workspace?h?"":"Only an owner can rename the workspace.":"",b=ut(n),u=i.fields||{},S=u["ws-name"]!==void 0?u["ws-name"]:b,x=v&&S.trim()!==b.trim(),p=i.location||{},N=new Map;for(let w of i.areas||[])w.kind!=="anchor"&&w.countryCode&&w.country&&N.set(w.countryCode,w.country);let k=[...N.entries()].sort((w,c)=>w[1].localeCompare(c[1])),f='<option value="">No country selected</option>'+k.map(([w,c])=>`<option value="${a(w)}" ${p.country===w?"selected":""}>${a(c)}</option>`).join(""),y="";if(p.country){let w=(i.areas||[]).filter(c=>c.countryCode===p.country&&c.kind!=="anchor");w.length&&(y=`<label><span class="field-label">Area</span><select class="input" id="set-area" data-setting="region-area">
        <option value="">Default area for this country</option>
        ${w.map(c=>`<option value="${a(c.id)}" ${p.area===c.id?"selected":""}>${a(c.site)}</option>`).join("")}
      </select></label>`)}let T=p.country?k.find(([w])=>w===p.country)?.[1]||p.country:"",j=p.place||p.area&&(i.areas||[]).find(w=>w.id===p.area)?.site||T||"Not set",P=r.exports,Y=xa(n),B=P?null:Ya(n,"exports"),z=P?"JSON. Saved keys are left out.":Y?`Last export available until ${ma(n.exportGraceUntil)}.`:"",U=Sa(n)&&m,E=U?"":"Only an owner can clear browser data.",I=!!(n.email||n.name||n.plan!=="free"||n.chatPlan),O=I&&Sa(n)&&m,K=w=>i.settingsNote&&i.noteAt===w?`<p class="hint mt8" role="status">${a(i.settingsNote)}</p>`:"";return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Settings</h1>
      <p class="lead">Workspace, region, units and stored data.</p>
    </div>
    ${Oa(n)}
    <section class="panel" aria-label="Tour">
      <div class="panel-head"><h2 class="section-title">Tour</h2><span class="pill pill-optional">4 steps</span></div>
      <p class="hint">Name, region, first estimate and connections.</p>
      <p class="mt12"><button type="button" class="btn btn-secondary" id="show-tour-btn" data-action="show-tour">Show the tour</button></p>
    </section>
    <section class="panel" aria-label="Workspace">
      <div class="panel-head"><h2 class="section-title">Workspace</h2>${$?Ja($):`<span class="pill pill-optional">${a(r.name)}</span>`}</div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Workspace name</span><input class="input" id="ws-input" data-field="ws-name" data-ws-value="${a(b)}" type="text" maxlength="60" autocomplete="off" enterkeyhint="done" value="${a(S)}"${v?"":" disabled"}></label>
        <button type="button" class="btn btn-primary" data-action="save-workspace"${x?"":' hidden disabled aria-disabled="true"'}>Save name</button>
      </div>
      ${$?`<div class="row-actions mt8"><a class="btn btn-secondary btn-sm" href="#/billing">${a($.ctaLabel)}</a></div>`:""}
      ${e?`<p class="hint mt8">${e}</p>`:$?"":'<p class="hint mt8">Shown in the top bar.</p>'}
      ${K("workspace")}
    </section>
    <section class="panel" aria-label="Default region">
      <div class="panel-head"><h2 class="section-title">Default region</h2><span class="pill ${j==="Not set"?"pill-optional":"pill-measured"}">${a(j)}</span></div>
      <p class="hint">Sets the region for Results and Regions.</p>
      <div class="location-grid mt12">
        <label><span class="field-label">Country</span><select class="input" id="set-country" data-setting="region-country"${m?"":" disabled"}>${f}</select></label>
        ${y}
      </div>
      ${K("region")}
    </section>
    <section class="panel" aria-label="Units">
      <div class="panel-head"><h2 class="section-title">Display units</h2><span class="pill pill-optional">Metric</span></div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Units</span><select class="input" id="set-units" disabled aria-disabled="true"><option value="metric">Metric: kWh, L, kg CO2</option></select></label>
      </div>
      <p class="hint mt8">Wh or kWh, mL or L, g or kg.</p>
    </section>
    <section class="panel" aria-label="Export all data">
      <div class="panel-head"><h2 class="section-title">Export all data</h2>${P?'<span class="pill pill-measured">Included</span>':Ja(B)}</div>
      ${z?`<p class="hint">${a(z)}</p>`:""}
      <div class="row-actions mt12">
        <button type="button" class="btn btn-secondary" data-action="export-all"${P?"":' disabled aria-disabled="true"'}>Export all data (JSON)</button>
        ${B?`<a class="btn btn-secondary" href="#/billing">${Y?"Open Billing":a(B.ctaLabel)}</a>`:""}
      </div>
      ${K("export")}
    </section>
    <section class="panel" aria-label="Clear browser data">
      <div class="panel-head"><h2 class="section-title">Clear browser data</h2><span class="pill pill-rejected">Cannot be undone</span></div>
      <p class="hint">Removes saved results, keys, plan, receipts, Inbox items and settings. Opens in a clean Free state.</p>
      ${U&&i.confirmClear?`<div class="confirm-row mt12"><p class="hint grow">Clear everything stored by Kleen in this browser?</p>${P?'<button type="button" class="btn btn-secondary" data-action="export-all">Export all data first (JSON)</button>':""}<button type="button" class="btn btn-danger" data-action="clear-confirm">Clear everything</button><button type="button" class="btn btn-secondary" data-action="clear-cancel">Cancel</button></div>`:`<p class="mt12"><button type="button" class="btn btn-danger" data-action="clear-ask"${U?"":' disabled aria-disabled="true"'}>Clear browser data</button></p>`}
      ${E?`<p class="hint mt8">${a(E)}</p>`:""}
    </section>
    <section class="panel" aria-label="Delete account">
      <div class="panel-head"><h2 class="section-title">Delete account</h2>${I?'<span class="pill pill-rejected">Cannot be undone</span>':'<span class="pill pill-optional">None</span>'}</div>
      ${I?`<p class="hint">Deletes ${a(n.email||"this account")} and all Kleen data in this browser. Theme choice stays.</p>
          ${O?i.confirmDelete?'<div class="confirm-row mt12"><p class="hint grow">Delete this account and all Kleen account data in this browser? This cannot be undone.</p><button type="button" class="btn btn-danger" data-action="delete-account-confirm">Delete account and data</button><button type="button" class="btn btn-secondary" data-action="delete-account-cancel">Cancel</button></div>':'<p class="mt12"><button type="button" class="btn btn-danger" data-action="delete-account-ask">Delete account</button></p>':'<p class="hint mt8">Only an owner can delete the account.</p>'}`:'<p class="hint">No account is stored in this browser.</p>'}
    </section>
  </div>`}function Bt(i){return String(i??"").replace(/\s*·\s*/g," · ").replace(/^[ \t]+/,"").replace(/·\u00a0+$/,"")}function Wt(i){let n=yt(),r=n.items,h=gt(n),m=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Inbox</h1>
    <p class="lead">App notifications, newest first.</p>
  </div>`;if(!r.length)return`<div class="stack">
      ${m}
      <section class="panel empty-state" aria-label="No notifications">
        <h2 class="panel-title">No notifications yet.</h2>
        <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
      </section>
    </div>`;let v=sa(),$=r.map(e=>{let b=!e.read,u=e.text;if(e.kind==="saved"&&/Saved one result|Region:|Model routing:|No region selected/.test(e.text)){let p=/^Result saved for (\d{4}-\d{2}-\d{2}) to (\d{4}-\d{2}-\d{2})$/.exec(e.title),N=p?v.find(f=>f.range&&f.range.from===p[1]&&f.range.to===p[2]&&f.result&&f.result.totals):null,k=N?vt(N.result):"";k&&(u=k)}let S="";e.action&&e.action.href?S=`<a class="linkbtn" href="${a(e.action.href)}" data-action="inbox-open-link" data-id="${a(e.id)}">${a(e.action.label)}</a>`:e.action&&e.action.action&&(S=`<button type="button" class="linkbtn" data-action="${a(e.action.action)}" data-id="${a(e.id)}">${a(e.action.label)}</button>`);let x=b?`<button type="button" class="linkbtn" data-action="inbox-read" data-id="${a(e.id)}">Mark read</button>`:'<span class="inbox-read-state">Read</span>';return`<li class="inbox-item${b?" is-unread":""}">
      <span class="inbox-ico" aria-hidden="true">${ft(e.kind)}</span>
      <div class="inbox-main">
        <div class="inbox-top">
          <h3 class="inbox-title">${a(e.title)}</h3>
          ${b?'<span class="inbox-unread"><span class="inbox-dot" aria-hidden="true"></span>Unread</span>':""}
        </div>
        <p class="inbox-text">${a(Bt(u))}</p>
        <div class="inbox-meta">
          <time datetime="${a(e.at)}">${a(kt(e.at))}</time>
          <span class="inbox-actions">${S}${x}</span>
        </div>
      </div>
    </li>`}).join("");return`<div class="stack">
    ${m}
    <section class="panel" aria-label="Notifications">
      <div class="panel-head">
        <h2 class="section-title">Notifications</h2>
        <div class="inbox-tools">
          <span class="pill ${h?"pill-measured":"pill-optional"}">${h?`${h} unread`:"All read"}</span>
          <button type="button" class="btn btn-secondary btn-sm" data-action="inbox-read-all"${h?"":' disabled aria-disabled="true"'}>Mark all read</button>
        </div>
      </div>
      ${i&&i.inboxNote?`<p class="hint inbox-note" role="status">${a(i.inboxNote)}</p>`:""}
      <ul class="inbox-list" role="list">${$}</ul>
    </section>
  </div>`}export{Ea as CARBON_PORTFOLIOS,Pt as viewBilling,It as viewCarbon,Ut as viewCheckout,Lt as viewDashboard,Wt as viewInbox,Et as viewIntegrations,jt as viewSettings,At as viewTeam};
