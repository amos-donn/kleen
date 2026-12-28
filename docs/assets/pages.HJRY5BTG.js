import{a as ya,b as Ta,d as Nt,e as da,f as Ra}from"./chunk.5EIR4TLD.js";import{a as Rt}from"./chunk.FLQ2JNXD.js";import{B as Ct,C as Dt,D as Za,E as za,F as pa,G as Tt,H as Qa,I as G,J as Oa,K as Ea,L as Ot,e as nt,j as lt,q as ft,r as kt,x as wt,y as xt,z as St}from"./chunk.DSBNYKA6.js";import"./chunk.3BHV7IKO.js";import{a as sa,c as Ca,f as vt,g as _a,h as Da,i as yt}from"./chunk.FFNNBF76.js";import{A as va,B as Sa,C as mt,D as ut,E as bt,F as Ya,G as oa,H as Ga,I as ht,K as ra,L as $t,N as Na,g as ot,h as ta,i as D,j as ka,k as it,s as ct,t as z,u as rt,v as dt,w as pt,x as Va,y as wa,z as xa}from"./chunk.DV4SMNEC.js";import{e as gt,g as Ja}from"./chunk.C2MQRZBB.js";import{a as Et}from"./chunk.ETVIZ255.js";import{a,b as aa,d as I,g as ca,h as tt,i as qa,j as la,k as st,l as $a,p as et}from"./chunk.7UU5SSWB.js";import{a as na,b as at}from"./chunk.RRHUPC23.js";async function At(i,n,d){let h=z(n),m=st(),$=sa(),v=ra(n,$),l=i.dash||{preset:"30d",trend:"day"},g=nt(i,m),b=$a(m,-29),k=m;if(l.preset==="7d")b=$a(m,-6);else if(l.preset==="all")b="0000-01-01";else if(l.preset==="custom"){let t=lt(i,"dash","",m);b=t.from,k=t.to}let T=!1;if(h.historyDays){let t=ht(n);b<t&&(b=t,T=!0)}let r=vt(v,b,k),w=Ca(r),S=r.length-w.length,x=Da(w),u=l.trend==="week"?"week":"day",R=yt(w,u),A=w.map(t=>t.day||String(t.savedAt||"").slice(0,10)).filter(et).sort(),j=l.preset==="all"&&!T&&A.length?A[0]:b,q=$.length-v.length,B=T||q>0,V=`<div class="period-row">
    <div class="seg" role="group" aria-label="Dashboard period">
      <button type="button" data-action="dash-period" data-value="7d" aria-pressed="${l.preset==="7d"}">7 days</button>
      <button type="button" data-action="dash-period" data-value="30d" aria-pressed="${l.preset==="30d"}">30 days</button>
      <button type="button" data-action="dash-period" data-value="all" aria-pressed="${l.preset==="all"}">All</button>
      <button type="button" data-action="dash-period" data-value="custom" aria-pressed="${l.preset==="custom"}">Custom</button>
    </div>
    <div class="seg" role="group" aria-label="Trend by">
      <button type="button" data-action="dash-trend" data-value="day" aria-pressed="${u==="day"}">By day</button>
      <button type="button" data-action="dash-trend" data-value="week" aria-pressed="${u==="week"}">By week</button>
    </div>
    ${l.preset==="custom"?`<div class="custom-dates">
      <label><span class="field-label">From</span>${za({id:"dash-from",label:"From",error:g.fromErr,attrs:'data-dash-date="from" data-field="dash-from"',value:g.from,enter:"next"})}</label>
      <label><span class="field-label">To</span>${za({id:"dash-to",label:"To",error:g.toErr,attrs:'data-dash-date="to" data-field="dash-to"',value:g.to,enter:"done"})}</label>
    </div>`:""}
  </div>`,_=r.length===0?"":` Showing ${r.length} of ${$.length} saved ${$.length===1?"result":"results"}${h.historyDays?` from ${a(b)} to ${a(k)}`:""}.`,W=B?`<section class="panel lock-box" aria-label="Plan history limits">
        <p class="hint">${h.historyDays?`Free keeps ${h.historyDays} days of history and ${h.maxSavedResults} saved results.`:""}${_} <a href="#/billing">See plans</a></p>
      </section>`:"",P=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Dashboard</h1>
    <p class="lead">Usage from saved results${r.length?` (${a(j)} to ${a(k)})`:""}.</p>
  </div>`,Y=new Date().getMonth()===11?`<section class="panel wrapped-card" aria-label="Wrapped">
        <div class="panel-head"><h2 class="section-title">Wrapped ${new Date().getFullYear()}</h2><span class="pill pill-optional">December</span></div>
        <p class="hint">Your year in saved results.</p>
        <p class="mt12"><a class="btn btn-primary" href="#/wrapped/${new Date().getFullYear()}" data-focus="open-wrapped">Open Wrapped ${new Date().getFullYear()}</a></p>
      </section>`:"";if(v.length===0){let t=$.length>0,o=t?`${$.length} saved ${$.length===1?"result":"results"} outside your plan limits.${h.historyDays?` Free keeps the newest ${h.maxSavedResults} from the last ${h.historyDays} days.`:""}`:"",s=t?`${o}${i.savedNote?` ${i.savedNote}`:""}`:i.savedNote||"",e=t?`<section class="panel empty-state" aria-label="Saved results outside plan limits">
          <h2 class="panel-title">No saved results to show.</h2>
          <p class="hint mt8">${a(s)}</p>
          <p class="mt16"><a class="btn btn-primary" href="#/billing">See plans</a></p>
        </section>`:`<section class="panel empty-state" aria-label="No saved results">
          <h2 class="panel-title">No saved results yet.</h2>
          ${s?`<p class="hint mt8" role="status">${a(s)}</p>`:""}
          <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
        </section>`,y=(await Rt(d,{title:"Example estimate"})).replace(/<div class="stat-big">([^<]+)<\/div>/g,(C,J)=>{let Z=J.lastIndexOf(" ");return Z<0?C:`<div class="stat-big"><span class="example-num">${J.slice(0,Z)}</span> <span class="stat-unit">${J.slice(Z+1)}</span></div>`});return`<div class="stack">
      ${P}
      ${e}
      ${y}
      ${Y}
    </div>`}if(r.length===0)return`<div class="stack">
      ${P}
      <section aria-label="Dashboard period">${V}</section>
      ${W}
      <section class="panel empty-state" aria-label="No saved results in period">
        <h2 class="panel-title">No saved results in this period.</h2>
        <p class="hint mt8">${v.length} saved ${v.length===1?"result":"results"} in total.</p>
        <p class="mt16"><button type="button" class="btn btn-primary" data-action="dash-period" data-value="all">Show all saved results</button></p>
      </section>
      ${Y}
    </div>`;let O=x.totals,f=`<section class="panel" aria-label="Totals for the chosen period">
    <div class="panel-head"><h2 class="section-title">Totals</h2><span class="pill pill-measured">${O.count} counted</span></div>
    <div class="stats">
      ${Ea("Energy","energy",O.energy,"")}
      ${Ea("Water","water",O.water,"")}
      ${Ea("CO2","co2",O.co2,"")}
    </div>
    <p class="hint mt12">Counted: ${ca(O.tokens.total)} tokens (in ${ca(O.tokens.in)}, out ${ca(O.tokens.out)})${O.requests!=null?`, ${tt(O.requests)} measured requests`:""}.${S>0?` ${S} overlapping ${S===1?"result counts":"results count"} once.`:""} <a class="inline-link" href="${na("/kleen/mockup/method/")}">Method</a></p>
  </section>`,E=Math.max(...R.map(t=>t.energy.mid),0),p=new Map(R.map(t=>[t.key,t])),L=b,M=k;l.preset==="all"&&!T&&(L=A[0]||m,M=m);let K=[];if(u==="week"){let t=_a(L),o=_a(M),s=0;for(;t<=o&&s<3e3;)K.push(t),t=$a(t,7),s++}else{let t=L,o=0;for(;t<=M&&o<4e3;)K.push(t),t=$a(t,1),o++}let N=K.map(t=>({key:t,bucket:p.get(t)||{key:t,count:0,energy:{low:0,mid:0,high:0}}})),ia=t=>new Date(t+"T00:00:00Z"),ga=t=>{let o=ia(t);return Number.isNaN(o.getTime())?t:o.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric",timeZone:"UTC"})},Ia=t=>{let o=ia(t);return Number.isNaN(o.getTime())?t:`Week of ${o.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric",timeZone:"UTC"})}`},Q=t=>{let o=ia(t);return Number.isNaN(o.getTime())?t:o.toLocaleDateString("en-US",{month:"short",day:"numeric",timeZone:"UTC"})},Ma=t=>{let o=ia(t);return Number.isNaN(o.getTime())?t:o.toLocaleDateString("en-US",{month:"short",timeZone:"UTC"})},H=N.length,ma=[];N.forEach((t,o)=>{t.bucket.count>0&&ma.push(o)});let ea=ma.length===1,F=new Set,U=new Map,X=new Map,ua=new Set,fa=new Set(N.map(t=>t.key.slice(0,4))).size>1;if(u==="day"&&l.preset==="all"&&H>1){let t=[],o="";N.forEach((s,e)=>{let c=s.key.slice(0,7);c!==o&&(t.push(e),o=c)}),t.forEach((s,e)=>{F.add(s),U.set(s,Ma(N[s].key)),fa&&(e===0||N[s].key.slice(5,7)==="01")&&X.set(s,N[s].key.slice(0,4)),t.length>12&&e%2===1&&ua.add(s)})}else if(H<=8)N.forEach((t,o)=>{F.add(o),U.set(o,Q(t.key))});else{let t=Math.min(6,H);for(let o=0;o<t;o++){let s=t>1?Math.round(o*(H-1)/(t-1)):0;F.add(s),U.set(s,Q(N[s].key))}}if(H===1&&(F.add(0),U.set(0,Q(N[0].key))),ea){let t=ma[0];if(H===1)F.add(0),U.set(0,Q(N[0].key));else if(F.has(t))U.set(t,Q(N[t].key));else{let o=-1,s=1/0;F.forEach(e=>{let c=Math.abs(e-t);c<s&&(s=c,o=e)}),o>=0&&s<=Math.max(2,Math.round(H/12))&&(F.delete(o),U.delete(o),X.delete(o),ua.delete(o)),F.add(t),U.set(t,Q(N[t].key))}fa&&X.set(t,N[t].key.slice(0,4))}let Aa=N.map(t=>{let o=t.bucket;if(!o||!o.count)return'<div class="trend-slot" aria-hidden="true"></div>';let s=I(o.energy,"energy"),e=E>0?Math.max(2,Math.round(o.energy.mid/E*100)):2,c=u==="week"?Ia(t.key):ga(t.key),y=`${c}: ${s.mid} energy, range ${s.range}${o.count>1?`, ${o.count} saved results`:""}`;return`<div class="trend-slot"><button type="button" class="trend-bar" aria-label="${a(y)}"><span class="trend-tip"><span class="trend-tip-date">${a(c)}</span><span class="trend-tip-value">${a(s.mid)}</span></span><span class="trend-stack" style="height:${e}%">${ea?`<span class="trend-single-val">${a(s.mid)}</span>`:""}<span class="trend-fill"></span></span></button></div>`}).join(""),Xa=N.map((t,o)=>{let s=["trend-tick",o===0?"is-first":"",o===H-1?"is-last":"",ua.has(o)?"is-thin":""].filter(Boolean).join(" "),e=F.has(o),c=e?`<span class="trend-tick-main">${a(U.get(o)||"")}</span>`:"",y=e&&X.has(o)?`<span class="trend-tick-yr">${a(X.get(o))}</span>`:"";return`<span class="${s}">${c}${y}</span>`}).join(""),Pa=R.map(t=>{let o=I(t.energy,"energy"),s=I(t.water,"water"),e=I(t.co2,"co2"),c=u==="week"?`Week of ${t.key}`:t.key;return`<tr>
      <td class="num stack-lead-a" data-label="${u==="week"?"Week starting":"Day"}">${a(c)}</td>
      <td class="r num stack-pair" data-label="Saved"><span class="stack-val">${t.count}</span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${o.mid}<span class="range">${o.rangeNum} ${o.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${s.mid}<span class="range">${s.rangeNum} ${s.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${e.mid}<span class="range">${e.rangeNum} ${e.unit}</span></span></td>
    </tr>`}).join(""),ba=`<section class="panel trend-panel" aria-label="Trend">
    <div class="panel-head"><h2 class="section-title">Trend by ${u}</h2><span class="pill pill-estimated">Estimated</span></div>
    <div class="trend-chart" role="group" aria-label="Energy by ${u} chart">
      <span class="trend-hint" aria-hidden="true">Hover or focus a bar for the date and value.</span>
      <div class="trend-scroll" data-trend-scroll>
        <div class="trend-inner" style="--trend-cols:${H}">
          <div class="trend-plot">
            <div class="trend-grid" style="--trend-cols:${H}">${Aa}</div>
          </div>
          <div class="trend-axis" style="--trend-cols:${H}" aria-hidden="true">${Xa}</div>
        </div>
      </div>
    </div>
    <div class="table-wrap stack-wrap mt12">
      <table class="table stack-table">
        <caption class="sr-only">Energy trend by ${u}</caption>
        <thead><tr><th scope="col">${u==="week"?"Week starting":"Day"}</th><th scope="col" class="r">Saved</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${Pa}</tbody>
      </table>
    </div>
  </section>`,Ua=x.models.slice(0,5).map(t=>{let o=I(t.energy,"energy"),s=I(t.water,"water"),e=I(t.co2,"co2");return`<tr>
      <td class="stack-lead-a" data-label="Model"><span class="model-name">${a(Ja(t.model))}</span><span class="sub">${a(gt(t.provider))}</span></td>
      <td class="r num stack-pair" data-label="Tokens"><span class="stack-val">${ca(t.tokens)}<span class="range">${qa(t.share)} of tokens</span></span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${o.mid}<span class="range">${o.rangeNum} ${o.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${s.mid}<span class="range">${s.rangeNum} ${s.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${e.mid}<span class="range">${e.rangeNum} ${e.unit}</span></span></td>
    </tr>`}).join(""),ja=`<section class="panel" aria-label="Top models">
    <div class="panel-head"><h2 class="section-title">Top models</h2><span class="pill pill-estimated">Estimated</span></div>
    ${x.models.length===0?'<p class="hint">No model rows in these saved results.</p>':`<div class="table-wrap stack-wrap">
      <table class="table stack-table">
        <caption class="sr-only">Top models by energy use</caption>
        <thead><tr><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${Ua}</tbody>
      </table>
    </div>`}
  </section>`,ha=x.regions.slice(0,5).map(t=>{let o=I(t.energy,"energy"),s=I(t.water,"water"),e=I(t.co2,"co2");return`<tr>
      <td class="stack-lead-a" data-label="Data center"><span class="model-name">${a(t.name)}</span><span class="sub">${a(t.operator)} · ${a(t.region||t.country)}</span></td>
      <td class="r num stack-pair" data-label="Token share"><span class="stack-val">${qa(t.share)}<span class="range">of tokens</span></span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${o.mid}<span class="range">${o.rangeNum} ${o.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${s.mid}<span class="range">${s.rangeNum} ${s.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${e.mid}<span class="range">${e.rangeNum} ${e.unit}</span></span></td>
    </tr>`}).join(""),Ba=`<section class="panel" aria-label="Top regions">
    <div class="panel-head"><h2 class="section-title">Top regions</h2><span class="pill pill-estimated">Likely</span></div>
    ${x.regions.length===0?'<p class="hint">No region rows in these saved results.</p>':`<div class="table-wrap stack-wrap">
      <table class="table stack-table">
        <caption class="sr-only">Top data centers by energy use</caption>
        <thead><tr><th scope="col">Data center</th><th scope="col" class="r">Token share</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${ha}</tbody>
      </table>
    </div>`}
  </section>`,Wa=r.map(t=>{let o=t.result&&t.result.region,s=o&&o.mode==="selected"?` · Region ${a(o.name||o.code)}`:"",e=t.result&&t.result.routing||t.routing||null,c=e&&e.pair?e.pair:"",y=e&&e.line&&Dt(e).line||"",C=c?`Period ${a(t.range.from)} to ${a(t.range.to)} · ${a(c)}`:`Period ${a(t.range.from)} to ${a(t.range.to)}${s}`,J=y?`${C} · ${a(y)}`:C,Z=I(t.energy,"energy"),Fa=I(t.water,"water"),Ka=I(t.co2,"co2"),Lt=(t.models||[]).map(Mt=>Ja(Mt)).join(", ")||"Unknown model",It=i.confirmDeleteId===t.id?`<tr class="confirm-row stack-confirm">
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
      <td class="stack-pair" data-label="Model"><span class="stack-val"><span class="model-name">${a(Lt)}</span><span class="sub" data-saved-pair="${a(c)}"${y?` data-saved-routing="${a(y)}"`:""}>${J}</span></span></td>
      <td class="r num stack-pair" data-label="Tokens"><span class="stack-val">${ca(t.tokens&&t.tokens.total||0)}</span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${Z.mid}<span class="range">${Z.rangeNum} ${Z.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${Fa.mid}<span class="range">${Fa.rangeNum} ${Fa.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${Ka.mid}<span class="range">${Ka.rangeNum} ${Ka.unit}</span></span></td>
      <td class="r stack-action"><div class="row-actions"><button type="button" class="btn btn-secondary btn-sm" data-action="open-saved" data-id="${a(t.id)}">Open</button><button type="button" class="btn btn-quiet btn-sm" data-action="delete-saved-ask" data-id="${a(t.id)}">Delete</button></div></td>
    </tr>${It}`}).join(""),Ha=`<section class="panel" aria-label="Saved results list">
    <div class="panel-head"><h2 class="section-title">Saved results</h2><span class="pill pill-measured">${r.length}</span></div>
    ${i.savedNote?`<p class="hint mt8" role="status">${a(i.savedNote)}</p>`:""}
    <div class="table-wrap stack-wrap mt12">
      <table class="table stack-table saved-table">
        <caption class="sr-only">Saved result rows</caption>
        <thead><tr><th scope="col">Saved</th><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
        <tbody>${Wa}</tbody>
      </table>
    </div>
  </section>`;return`<div class="stack">
    ${P}
    <section aria-label="Dashboard period">${V}</section>
    ${W}
    ${f}
    ${ba}
    <div class="dash-cols">
      ${ja}
      ${Ba}
    </div>
    ${Ha}
    ${Y}
  </div>`}async function Pt(i,n){let d=i.integrations&&i.integrations.apps||{},h=i.fields||{},m=[{id:"slack",name:"Slack",label:"Channel",def:"#ai-footprint",opts:[["daily","Daily summary"],["weekly","Weekly summary"]]},{id:"sheets",name:"Google Sheets",label:"Spreadsheet",def:"AI footprint",opts:[["save","On save"],["daily","Daily"]]},{id:"webhook",name:"Webhook",label:"Endpoint URL",def:"https://hooks.myteam.dev/kleen",opts:[["save","On save"],["daily","Daily"]]}],$=i.intTestSaved||{};return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
      <h1>Integrations</h1>
      <p class="lead"><span class="pill pill-optional">Preview</span> Slack, Google Sheets and webhook settings.</p>
    </div>
    <div class="int-list">${m.map(l=>{let g=d[l.id],b=!!(g&&g.connected),k=b?"":String(h[`int-${l.id}-target`]||""),T=!b&&k.trim()!=="",r=b?g.target:k,w=b?g.when||l.opts[0][0]:h[`int-${l.id}-when`]||l.opts[0][0],S=i.integrationSaved&&i.integrationSaved.app===l.id?i.integrationsNote:"",x=b?"saved":T?"dirty":"not saved";return`<section class="int-row" aria-label="${a(l.name)}" data-status="${x}">
        <div class="int-id">
          <h2 class="int-name">${a(l.name)}</h2><span class="int-state">${b?"Saved":T?"Unsaved changes":"Not saved"}</span>
        </div>
        <div class="int-form">
          <label><span class="field-label">${a(l.label)}</span><input class="input" id="int-${l.id}-target" data-field="int-${l.id}-target" type="${l.id==="webhook"?"url":"text"}" inputmode="${l.id==="webhook"?"url":"text"}" enterkeyhint="done" value="${a(r)}" placeholder="Example: ${a(l.def)}" autocomplete="off"${b?" disabled":""}></label>
          <label><span class="field-label">When</span><select class="input" id="int-${l.id}-when" data-field="int-${l.id}-when"${b?" disabled":""}>${l.opts.map(([u,R])=>`<option value="${u}"${w===u?" selected":""}>${R}</option>`).join("")}</select></label>
        </div>
        <div class="int-act">
          <p class="row-actions">${b?`<button type="button" class="btn btn-secondary btn-sm${$[l.id]?" btn-wrap":""}" data-action="int-test" data-id="${l.id}">${$[l.id]?"Saved to Inbox":"Save test to Inbox"}</button><button type="button" class="btn btn-quiet btn-sm" data-action="int-disconnect" data-id="${l.id}">Remove</button>`:T?`<button type="button" class="btn btn-primary btn-sm" data-action="int-connect" data-id="${l.id}">Save in browser</button>`:`<button type="button" class="btn btn-secondary btn-sm" data-action="int-connect" data-id="${l.id}" disabled aria-disabled="true">Save in browser</button>`}</p>
          ${S?`<p class="hint mt8" data-int-result role="status">${a(S)}</p>`:""}
        </div>
      </section>`}).join("")}</div>
  </div>`}var La=[["value","Value",12],["impactLite","Impact Lite",16],["impact","Impact",20]];async function Ut(i,n){let{default:d}=await import("./ledger-payments.YKKQE7UK.js"),h=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Carbon</p>
    <h1>Carbon</h1>
    <p class="lead">Test orders from saved results. Public ledger batches are demo test credits with no registry record yet.</p>
  </div>`,m=ra(n,sa()),$=Ca(m),l=Da($).totals,g=I(l.co2,"co2"),b=l.co2.mid/1e6,k=l.co2.low/1e6,T=l.co2.high/1e6,r=p=>aa(p,3),w=p=>Number(p)>0&&Number(p)<.001?"<0.001":r(p),S=(p,L)=>{let M=Number(p),K=Number(L);return K>0&&K<.001?"<0.001":`${M>0&&M<.001?"<0.001":r(M)} – ${r(K)}`},x=p=>`${Math.round(Number(p)||0).toLocaleString("en-US")} kg`,u=l.count===0?`<section class="panel empty-state" aria-label="No saved usage">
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
            <div class="stat-big">${w(b)} ${Math.abs(b-1)<5e-4?"credit":"credits"}</div>
            <div class="stat-range">Range ${S(k,T)} credits</div>
          </div>
        </div>
        <p class="hint mt8">These credits are a demo estimate; public ledger batches are demo test credits with no registry record yet.</p>
      </section>`,R=Ta().filter(p=>p.kind==="credit"),A=R.reduce((p,L)=>p+(Number(L.tonnes)||0),0),j=R.reduce((p,L)=>p+(Number(L.amountUsd)||0),0),q=i.fields||{},B=q["cr-portfolio"]||"value",V=q["cr-tonnes"]!==void 0?q["cr-tonnes"]:"1",_=La.find(p=>p[0]===B)||La[0],W=Number(V)>0?Number(V)*_[2]:0,P=R.map(p=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${a(da(p))}</td>
      <td class="stack-pair" data-label="Order"><span class="stack-val"><span class="model-name">${a(p.id)}</span><span class="sub">${a(p.portfolioName||p.portfolio)}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${a(aa(Number(p.tonnes)||0,3))} t</span></td>
      <td class="r num stack-pair" data-label="Amount"><span class="stack-val">${a(la(Number(p.amountUsd)||0))}</span></td>
      <td class="r stack-action"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${a(p.id)}">Download receipt</button></td>
    </tr>`).join(""),Y=d.filter(p=>p.status==="paid"),O=p=>Qa(p,""),f=p=>{let L=[],M=O(p.projectName),K=O(p.registryName),N=O(p.retirementDate);return M&&L.push(`Project ${M}`),K&&L.push(`Registry ${K}`),N&&L.push(`Retired ${N}`),L.join(" · ")},E=Y.map(p=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${a(Tt(p.ts))}</td>
      <td class="stack-pair" data-label="Batch"><span class="stack-val"><span class="model-name">${a(p.id)}</span><span class="sub">${a(p.portfolioName||p.portfolio)}</span>${f(p)?`<span class="batch-registry-note">${a(f(p))}</span>`:""}</span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${a(x(p.paidOffKg||p.kg))}</span></td>
      <td class="stack-pair" data-label="Reference"><span class="stack-val">${a(Qa(p.referenceId))}</span></td>
    </tr>`).join("");return`<div class="stack">
    ${h}
    ${u}
    <div class="dash-cols">
      <section class="panel" aria-label="Test order">
        <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-optional">1 credit = 1 tonne CO2</span></div>
        <div class="int-form">
          <label><span class="field-label">Portfolio</span><select class="input" id="cr-portfolio" data-field="cr-portfolio">${La.map(([p,L,M])=>`<option value="${p}"${B===p?" selected":""}>${L} · $${M} per tonne</option>`).join("")}</select></label>
          <label><span class="field-label">Tonnes of CO2</span><input class="input mono" id="cr-tonnes" data-field="cr-tonnes" type="number" inputmode="decimal" enterkeyhint="done" autocomplete="off" min="0.01" step="0.01" value="${a(V)}"></label>
        </div>
        <p class="hint mt8">Test total: <strong class="mono" id="cr-total">${a(la(W))}</strong></p>
        <p class="hint mt8">Batch weights are rounded to the nearest kg; portfolio prices are assumptions.</p>
        <p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="credits-buy">Start test order</button></p>
        ${i.creditsNote?`<p class="hint mt8" role="status">${a(i.creditsNote)}</p>`:""}
      </section>
      <section class="panel" aria-label="Test receipts">
        <div class="panel-head"><h2 class="section-title">Test receipts</h2><span class="pill pill-measured">${R.length}</span></div>
        ${R.length===0?'<p class="hint">No test orders yet.</p>':`<p class="hint">Test tonnes: <strong class="mono">${a(aa(A,3))} t</strong> · ${a(la(j))}.</p><div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Carbon credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">CO2</th><th scope="col" class="r">Amount</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${P}</tbody></table></div>`}
      </section>
    </div>
    <section class="panel" aria-label="Carbon ledger">
      <div class="panel-head"><h2 class="section-title">Public ledger retired batches</h2><span class="pill pill-measured">${Y.length} demo paid</span></div>
      <p class="hint mt8">Demo test credits with no registry record yet.</p>
      ${E?`<div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Public ledger retired batches</caption><thead><tr><th scope="col">Date</th><th scope="col">Batch</th><th scope="col" class="r">CO2</th><th scope="col">Reference</th></tr></thead><tbody>${E}</tbody></table></div>`:""}
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="${na("/kleen/ledger/")}">View the public ledger</a></p>
    </section>
  </div>`}function jt(i,n){let d=n&&Array.isArray(n.members)?n.members:[];return[{id:"self",email:i.email||"Account",role:i.role,status:"active",self:!0},...d]}function Bt(i,n){let d=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Team</h1>
    <p class="lead">Members, roles and seats in this workspace.</p>
  </div>`;if(!wa(n,"teamDashboard"))return`<div class="stack">${d}
      <section class="panel lock-box" aria-label="Team is locked on Business">
        <div class="lock-head"><h2 class="section-title">Team is locked on Business</h2><span class="pill pill-optional">Locked</span></div>
        <p class="lock-line mt8">Team holds a shared member list, roles and ${D.business.seats} seats.</p>
        <p class="hint mt8">Business unlocks the team list, roles and ${D.business.seats} seats. You are on ${a(z(n).name)}.</p>
        <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">See Business plans</a></p>
      </section>
    </div>`;let h=z(n),m=jt(n,i.team),$=Na(n,i.team),v=h.seats,l=typeof v=="number"&&$>=v,g=m[0],b=ut(n),k=bt(n)&&va(n),T=m.map(u=>{let R=!!u.self,A;return R||!b?A=`<span class="role-tag">${a(Ya(u.role))}</span>`:A=`<select class="input input-sm" data-role-for="${a(u.id)}" aria-label="Role for ${a(u.email)}">
        <option value="owner" ${u.role==="owner"?"selected":""}>Owner</option>
        <option value="member" ${u.role==="member"?"selected":""}>Member</option>
        <option value="viewer" ${u.role==="viewer"?"selected":""}>Viewer</option>
      </select>`,`<tr>
      <td class="stack-lead-a" data-label="Person"><span class="model-name">${a(u.email)}</span>${R?'<span class="sub">You</span>':""}</td>
      <td class="stack-pair" data-label="Role"><span class="stack-val">${A}</span></td>
      <td class="stack-pair" data-label="Status"><span class="stack-val"><span class="pill ${u.status==="active"?"pill-connected":"pill-off"}">${u.status==="active"?"Active":"In team list"}</span></span></td>
      <td class="r stack-action">${!R&&b?`<button type="button" class="btn btn-quiet btn-sm" data-action="team-remove" data-id="${a(u.id)}" aria-label="Remove ${a(u.email)}">Remove</button>`:""}</td>
    </tr>`}).join(""),r=typeof v=="number"?`${$} of ${v} included ${v===1?"seat":"seats"} used.`:`${$} ${$===1?"seat":"seats"} used. Seats for ${a(h.name)} are set by custom terms.`,w=i.fields||{},S=w["team-role-select"]==="viewer"?"viewer":"member",x=va(n)?k?`<div class="invite-grid">
          <label><span class="field-label">Email</span><input class="input" id="team-email" data-field="team-email" type="email" inputmode="email" enterkeyhint="send" autocomplete="off" placeholder="name@company.com" value="${a(w["team-email"]||"")}"></label>
          <label><span class="field-label">Role</span><select class="input" id="team-role-select" data-field="team-role-select">
            <option value="member" ${S==="member"?"selected":""}>Member</option>
            <option value="viewer" ${S==="viewer"?"selected":""}>Viewer</option>
          </select></label>
          <div class="invite-act"><button type="button" class="btn btn-primary" data-action="team-invite"${l?' disabled aria-disabled="true"':""}>Add to team list</button></div>
        </div>
        ${l?`<p class="hint mt8">All included seats are in use.${typeof h.seats=="number"?" More seats are available on Enterprise.":""}</p>`:""}`:`<p class="hint">${a(oa(n)||"Only owners and members can invite.")}</p>`:`<p class="hint">${a(oa(n))}</p>`;return`<div class="stack">
    ${d}
    ${Oa(n)}
    <section class="panel" aria-label="Seats">
      <div class="panel-head"><h2 class="section-title">Seats</h2><span class="pill pill-measured">${a(h.name)}</span></div>
      <p class="hint">${r}</p>
      <div class="meter mt12" role="img" aria-label="${$} of ${typeof v=="number"?v:"custom"} seats used">
        <div class="meter-track"><span class="meter-fill" style="width:${typeof v=="number"?Math.min(100,Math.round($/v*100)):$>0?100:0}%"></span></div>
        <div class="meter-meta"><span>${$} used</span><span>${typeof v=="number"?`${v} included`:"Custom terms"}</span></div>
      </div>
    </section>
    <section class="panel" aria-label="View as role">
      <div class="panel-head"><h2 class="section-title">Your role</h2></div>
      <div class="period-row mt12">
        <div class="seg" role="group" aria-label="View as role">
          ${["owner","member","viewer"].map(u=>`<button type="button" data-action="set-role" data-role="${u}" aria-pressed="${n.role===u}">${Ya(u)}</button>`).join("")}
        </div>
      </div>
      ${oa(n)?`<p class="hint mt8">${a(oa(n))}</p>`:""}
    </section>
    <section class="panel" aria-label="Members">
      <div class="panel-head"><h2 class="section-title">Members</h2><span class="pill pill-measured">${m.length}</span></div>
      <div class="table-wrap stack-wrap">
        <table class="table stack-table team-table">
          <caption class="sr-only">Team members</caption>
          <thead><tr><th scope="col">Email</th><th scope="col">Role</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
          <tbody>${T}</tbody>
        </table>
      </div>
      ${i.teamMemberNote?`<p class="hint mt8" role="status">${a(i.teamMemberNote)}</p>`:""}
    </section>
    <section class="panel" aria-label="Invite">
      <div class="panel-head"><h2 class="section-title">Add to team list</h2><span class="pill pill-optional">Team list</span></div>
      <div class="mt12">${x}</div>
      ${i.teamInviteNote?`<p class="hint mt8" role="status">${a(i.teamInviteNote)}</p>`:""}
    </section>
  </div>`}function Wt(i,n){let d=z(n),h=rt(n),m=ct(n),$=sa(),v=ra(n,$).length,l=Object.keys(i.keys||{}).filter(s=>i.keys[s]).length,g=Na(n,i.team),b=mt(n),k=dt(n),T=pt(n),r=n.plan==="trial"?k?`<section class="panel lock-box" aria-label="Trial ended"><p class="hint">Trial ended ${a(Va(n))}. You are on Free.</p></section>`:`<section class="panel trial-panel" aria-label="Trial countdown"><p class="hint"><strong class="k-inline">Trial:</strong> ${T} ${T===1?"day":"days"} left, ends ${a(Va(n))}.</p></section>`:"",w=s=>at(s,"/kleen/#/billing"),S=m==="personal"||m==="business",x=!!n.canceled,u=n.renewalAt||(n.purchasedAt?n.purchasedAt+30*Ct:null),R=n.accessEnds||u,A=pa(R),j=pa(u),q=ta.indexOf(m),B=m==="business"?"personal":m==="personal"||m==="trial"?"free":"",V=ta.map(s=>{let e=D[s],c=m===s,y="";return c?y="":s==="trial"?y=m==="free"?n.signedIn?'<button type="button" class="btn btn-primary btn-sm" data-action="start-trial">Start 14 day trial</button>':`<a class="btn btn-primary btn-sm" href="${w("Trial")}">Start 14 day trial</a>`:'<button type="button" class="btn btn-quiet btn-sm" disabled aria-disabled="true" title="Trial is available on Free">Start 14 day trial</button>':s==="personal"?y=m==="business"?'<button type="button" class="btn btn-quiet btn-sm" data-action="downgrade-ask" data-plan="personal">Downgrade to Personal</button>':'<button type="button" class="btn btn-primary btn-sm" data-action="checkout-plan" data-plan="personal">Choose Personal</button>':s==="business"?y='<button type="button" class="btn btn-primary btn-sm" data-action="checkout-plan" data-plan="business">Choose Business</button>':s==="free"?y=n.signedIn&&q>ta.indexOf("free")?'<button type="button" class="btn btn-quiet btn-sm" data-action="downgrade-ask" data-plan="free">Switch to Free</button>':"":y=`<a class="btn btn-secondary btn-sm" href="${na("/kleen/contact/")}">Contact Kleen</a>`,`<div class="plan-card${c?" is-current":""}" role="group" aria-label="${a(e.name)} plan${c?", current plan":""}">
      <span class="plan-top"><span class="plan-name">${a(e.name)}</span></span>
      <span class="plan-who">${a(e.who)}</span>
      <span class="plan-price">${a(e.price)}</span>
      <div class="plan-act">${c?'<span class="plan-current">Current</span>':y}</div>
    </div>`}).join(""),_=n.signedIn&&n.role!=="owner"?oa(n)||"Only an owner can change the plan.":"";function W(s,e,c=null,y=!1){let C=typeof c=="number";return`<div class="usage-row${C?" has-meter":""}">
      <div class="usage-top">
        <span class="usage-name">${a(s)}</span>
        ${y?'<span class="pill pill-optional">Locked</span>':""}
        ${C?`<span class="usage-meter" aria-hidden="true"><span style="width:${c}%"></span></span>`:""}
        <span class="usage-val num">${a(e)}</span>
      </div>
    </div>`}let P=d.maxSavedResults,Y=typeof P=="number",O=Y&&P>0?Math.min(100,Math.round(v/P*100)):null,f=Y?`${v} / ${P}`:`${v} / Unlimited`,E=d.historyDays?`${d.historyDays} days`:"Full history",p=typeof d.seats=="number",L=d.teamDashboard&&p&&d.seats>0?Math.min(100,Math.round(g/d.seats*100)):null,M=!d.teamDashboard,K=!d.apiKeys,N=M?ka("teamDashboard"):p?`${g} / ${d.seats}`:`${g} / Custom seats`,ia=d.apiKeys?`${l} connected`:ka("apiKeys"),ga=xa(n),Ia=!d.exports,Q=d.exports?"On":ga?"Last export only":ka("exports"),Ma=`<section class="panel" aria-label="Usage against plan limits">
    <div class="panel-head"><h2 class="section-title">Usage against plan limits</h2></div>
    <div class="usage-list">
      ${W("Saved results",f,O)}
      ${W("History kept",E)}
      ${W("Seats in team list",N,L,M)}
      ${W("Provider keys",ia,null,K)}
      ${W("Exports",Q,null,Ia)}
    </div>
  </section>`,H=(s,e)=>`<svg class="cmp-mark" role="img" aria-label="${a(s)}: Yes for ${a(e)}" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>`,ma=(s,e)=>`<svg class="cmp-mark is-no" role="img" aria-label="${a(s)}: No for ${a(e)}" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 6l12 12M18 6l-12 12"/></svg>`,ea=(s,e,c)=>c?H(s.name,e):ma(s.name,e),F=[["Who it is for",s=>a(s.who)],["Price",s=>a(s.price)],["Account",s=>a(s.account)],["Enter tokens by hand",(s,e)=>ea(s,e,!0)],["Provider keys",(s,e)=>ea(s,e,s.apiKeys)],["History kept",s=>a(s.historyDays?`${s.historyDays} days`:"Full")],["Saved results",s=>a(s.maxSavedResults?String(s.maxSavedResults):"Unlimited")],["Exports (JSON and CSV)",(s,e)=>ea(s,e,s.exports)],["API and SDK",()=>"Preview"],["Integrations",()=>"Preview"],["Carbon credit purchase",()=>"Test"],["Seats in team list",s=>a(s.teamDashboard?typeof s.seats=="number"?s.id==="business"?`${s.seats} seats included`:String(s.seats):"Custom seats":"No team list")],["Team workspace and dashboard",(s,e)=>ea(s,e,s.teamDashboard)]],U=["free","personal"],X=(s,e)=>`<label class="compare-m-pick"><span class="compare-m-label">Plan ${s.toUpperCase()}</span><select class="input compare-m-select" data-compare-select="${s}" aria-label="Plan ${s.toUpperCase()}">${ta.map(c=>`<option value="${a(D[c].name)}"${c===e?" selected":""}>${a(D[c].name)}</option>`).join("")}</select></label>`,ua=`<div class="matrix-compact" data-compare-m>
      <div class="compare-m-picks">${X("a",U[0])}${X("b",U[1])}</div>
      <table class="compare-m-table">
        <caption class="sr-only">Compare two Kleen plans</caption>
        <thead><tr><th scope="col">Feature</th>${U.map((s,e)=>`<th scope="col" data-compare-head="${e===0?"a":"b"}">${a(D[s].name)}</th>`).join("")}</tr></thead>
        <tbody>
          ${F.map(([s,e])=>`<tr><th scope="row">${a(s)}</th>${U.map((c,y)=>{let C=e(D[c],s);return`<td${/class="cmp-mark is-no"/.test(C)?' class="no"':/class="cmp-mark"/.test(C)?' class="yes"':""} data-compare-cell="${y===0?"a":"b"}">${C}</td>`}).join("")}</tr>`).join("")}
        </tbody>
      </table>
    </div>`,fa=`<section class="panel" aria-label="Plan matrix">
    <div class="panel-head"><h2 class="section-title">Compare plans</h2><span class="pill pill-optional">Prices</span></div>
    <p class="hint mt8 matrix-note">Carbon credit purchases are demo test credits with no registry record yet.</p>
    <div class="table-wrap matrix-wrap">
      <table class="table matrix-table">
        <caption class="sr-only">Compare plans</caption>
        <thead><tr><th scope="col">Feature</th>${ta.map(s=>`<th scope="col" class="${s===m?"is-current":""}">${a(D[s].name)}${s===m?'<span class="sub">Current</span>':""}</th>`).join("")}</tr></thead>
        <tbody>
          ${F.map(([s,e])=>`<tr><th scope="row">${a(s)}</th>${ta.map(c=>`<td class="${c===m?"is-current":""}" data-plan="${a(D[c].name)}">${e(D[c],s)}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
      ${ua}
    </div>
  </section>`,Aa=s=>{let e=d,c=D[s];if(!c)return"";let y=J=>J?"On":"Locked",C=[];return e.price!==c.price&&C.push(["Price",`${e.price} -> ${c.price}`]),e.historyDays!==c.historyDays&&C.push(["History kept",`${e.historyDays?`${e.historyDays} days`:"Full"} -> ${c.historyDays?`${c.historyDays} days`:"Full"}`]),C.push(["Saved results",`${typeof e.maxSavedResults=="number"?e.maxSavedResults:"Unlimited"} -> ${typeof c.maxSavedResults=="number"?c.maxSavedResults:"Unlimited"}`]),e.exports!==c.exports&&C.push(["Exports (JSON and CSV)",`${y(e.exports)} -> ${y(c.exports)}`]),e.apiKeys!==c.apiKeys&&C.push(["Provider keys",`${y(e.apiKeys)} -> ${y(c.apiKeys)}`]),e.teamDashboard!==c.teamDashboard&&C.push(["Team workspace and dashboard",`${y(e.teamDashboard)} -> ${y(c.teamDashboard)}`]),e.seats!==c.seats&&C.push(["Seats",`${typeof e.seats=="number"?e.seats:"Custom"} -> ${typeof c.seats=="number"?c.seats:"Custom"}`]),e.support!==c.support&&C.push(["Support",`${e.support} -> ${c.support}`]),C.map(([J,Z])=>`<tr><th scope="row">${a(J)}</th><td>${a(Z)}</td></tr>`).join("")},Pa=i.downgrade&&D[i.downgrade]&&i.downgrade!==m&&ta.indexOf(i.downgrade)<q?(()=>{let s=D[i.downgrade],e=!s.exports&&d.exports?"Last export stays available for 30 days.":"";return`<section class="panel lock-box" aria-label="Downgrade preview">
      <div class="lock-head"><h2 class="section-title">Downgrade to ${a(s.name)}?</h2><span class="pill pill-optional">Before you confirm</span></div>
      <p class="hint mt8">What changes:</p>
      <div class="table-wrap mt12" tabindex="0" role="region" aria-label="Downgrade changes">
        <table class="table"><caption class="sr-only">Plan changes after downgrade</caption><thead><tr><th scope="col">Feature</th><th scope="col">Now -> After</th></tr></thead><tbody>${Aa(i.downgrade)}</tbody></table>
      </div>
      <p class="hint mt8">${e}${e?" Older or over-limit data stays hidden.":""}</p>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="downgrade-confirm" data-plan="${a(i.downgrade)}">Confirm downgrade to ${a(s.name)}</button>
        <button type="button" class="btn btn-secondary" data-action="downgrade-cancel">Keep ${a(d.name)}</button>
      </div>
    </section>`})():"",ba=Ta(),Ua=ba.map(s=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${a(da(s))}</td>
      <td class="stack-pair" data-label="Order"><span class="stack-val"><span class="model-name">${a(s.id)}</span><span class="sub">${a(s.title)}</span></span></td>
      <td class="r num stack-pair" data-label="Amount"><span class="stack-val">${a(Ra(s.amountUsd))}</span></td>
      <td class="r stack-action"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${a(s.id)}">Download receipt</button></td>
    </tr>`).join(""),ja=`<section class="panel" aria-label="Receipts">
    <div class="panel-head"><h2 class="section-title">Receipts</h2><span class="pill pill-measured">${ba.length}</span></div>
    ${ba.length===0?'<p class="hint mt8">No receipts yet.</p>':`<div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Plan and credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">Amount</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${Ua}</tbody></table></div>`}
  </section>`,ha=Ot(),Ba=ga?`<section class="panel" aria-label="Last export">
    <div class="panel-head"><h2 class="section-title">Last export</h2><span class="pill pill-optional">30 day access</span></div>
    <p class="hint">Available until ${a(pa(n.exportGraceUntil))}.</p>
    ${ha?`<p class="hint mt8">${a(ha.name)} · saved ${a(String(ha.at||"").slice(0,10))}</p><p class="mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="export-last">Download last export</button></p>`:'<p class="hint mt8">No export file saved before the downgrade.</p>'}
  </section>`:"",Wa=n.signedIn?`<p class="hint mt8">Signed in as ${a(n.email||"Account")}.</p>`:n.email?`<p class="hint mt8">Signed out. ${a(n.email)}. <a href="${it}">Sign in</a></p>`:'<p class="hint mt8">Browser only. No account yet.</p>',Ha=S?`<div class="mt12">
    ${x?`<p class="hint"><strong class="k-inline">Renewal canceled.</strong> ${a(d.name)} stays active until ${a(A)}.</p>
         <p class="mt8"><button type="button" class="btn btn-secondary btn-sm" data-action="resume-renewal">Resume renewal</button></p>`:`<p class="hint"><strong class="k-inline">Renewal:</strong> ${j?a(j):"not set"}.</p>`}
    <div class="row-actions mt12">
      ${x?"":'<button type="button" class="btn btn-secondary btn-sm" data-action="cancel-renewal">Cancel renewal</button>'}
      ${B?`<button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="${a(B)}">Downgrade to ${a(D[B].name)}</button>`:""}
    </div>
  </div>`:m==="trial"&&B?'<div class="row-actions mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="free">Downgrade to Free</button></div>':"",t=`<section class="panel" aria-label="Kleen Chat preview">
    <div class="panel-head"><h2 class="section-title">Kleen Chat</h2><span class="pill pill-optional">Preview</span></div>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="${na("/kleen/mockup/chat/")}">Open Kleen Chat preview</a></p>
  </section>`,o=`${d.price}.`;return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Billing</h1>
      <p class="lead">Current plan, usage and limits. Carbon credits are demo test credits with no registry record yet.</p>
    </div>
    ${r}
    <section class="panel" aria-label="Current plan">
      <div class="panel-head"><h2 class="section-title">Current plan</h2><span class="pill pill-measured">${a(d.name)}</span></div>
      <p class="hint"><strong class="k-inline">${a(d.name)}</strong> · ${a(o)}</p>
      ${Wa}
      ${Ha}
      ${Pa}
    </section>
    ${Ba}
    ${ja}
    <section class="panel" aria-label="Change plan">
      <div class="panel-head"><h2 class="section-title">Change plan</h2></div>
      ${_?`<p class="hint">${a(_)}</p>`:""}
      <p class="hint plans-demo-line">Demo price · test checkout.</p>
      <div class="plan-grid mt12">${V}</div>
    </section>
    ${Ma}
    ${t}
    ${fa}
  </div>`}function Ht(i,n){let d=i.checkout;if(!d)return'<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Checkout</h1></div><section class="panel"><p class="hint">No checkout is open.</p><p class="mt12"><a class="btn btn-primary" href="#/billing">Go to Billing</a></p></section></div>';if(d.receiptId){let r=Nt(d.receiptId);if(r){let w=Number(r.tonnes)||0,S=r.kind==="credit"?`${aa(w,3)} ${Math.abs(w-1)<5e-4?"tonne":"tonnes"} of CO2 test order (not retired)`:`${D[r.plan||"personal"]?D[r.plan||"personal"].name:"Kleen"} plan test order`;return`<div class="stack">
        <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Test receipt</h1><p class="lead">${a(r.id)}</p></div>
        <section class="panel" aria-label="Test receipt" data-receipt="${a(r.id)}">
          <div class="panel-head"><h2 class="section-title">${a(r.title)}</h2><span class="pill pill-measured">${a(r.id)}</span></div>
          <div class="mt12">
            ${G("Order number",a(r.id))}
            ${G("Test amount",a(Ra(r.amountUsd)))}
            ${G("Date",a(da(r)))}
            ${G("Item",a(S))}
            ${G("Status","Test order")}
            ${r.kind==="credit"?`${G("Reference",a(r.referenceId||ya))}${G("Project",a(r.projectName||ya))}${G("Registry",a(r.registryName||ya))}${G("Retirement date",a(r.retirementDate||ya))}`:""}
            ${r.cardLast4?G("Card",`test card ending ${a(r.cardLast4)}`):""}
          </div>
          <div class="row-actions mt12">
            <button type="button" class="btn btn-primary" data-action="download-receipt" data-id="${a(r.id)}">Download receipt</button>
            <a class="btn btn-secondary" href="#/billing">Go to Billing</a>
            ${r.kind==="credit"?'<a class="btn btn-secondary" href="#/carbon">Go to Carbon</a>':""}
          </div>
        </section>
      </div>`}}let h=d.kind==="credit",m=h?null:D[d.plan]||D.personal,$=h?Number(d.amountUsd)||0:ot[d.plan]||0,v=h?`${aa(Number(d.tonnes)||0,3)} t CO2 test order`:`${m.name} test order`,l=Number(d.tonnes)||0,g=h?`${d.portfolioName||"Carbon"} portfolio · ${aa(l,3)} ${Math.abs(l-1)<5e-4?"tonne":"tonnes"} of CO2 at $${d.pricePerTonne} per tonne.`:`$${$} per month for the ${m.name} plan.`,b=i.fields||{},k=i.checkoutError?`<p class="key-status error mt8" role="alert">${a(i.checkoutError)}${i.checkoutOffline?' <button type="button" class="btn btn-secondary btn-sm" data-action="checkout-confirm">Retry</button>':""}</p>`:"",T=h?"#/carbon":"#/billing";return`<div class="stack checkout">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Checkout</p>
      <h1>Test checkout</h1>
      <p class="lead">${a(g)}</p>
    </div>
    <section class="panel" aria-label="Test order summary">
      <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-measured">${a(v)}</span></div>
      <p class="hint mt8">Test total <strong class="mono">${a(la($))}</strong></p>
    </section>
    <section class="panel" aria-label="Card details">
      <div class="panel-head"><h2 class="section-title">Card</h2></div>
      <p class="hint">Test card: 4242 4242 4242 4242, any future date, any 3 digits.</p>
      <div class="int-form mt12">
        <label><span class="field-label">Name on card</span><input class="input" id="co-name" data-field="co-name" type="text" autocomplete="off" value="${a(b["co-name"]||"")}"></label>
        <label><span class="field-label">Card number</span><input class="input mono" id="co-card" data-field="co-card" type="text" inputmode="numeric" autocomplete="off" placeholder="4242 4242 4242 4242" value="${a(b["co-card"]||"")}"></label>
        <label><span class="field-label">Expiry</span><input class="input mono" id="co-exp" data-field="co-exp" type="text" inputmode="numeric" autocomplete="off" placeholder="MM/YY" maxlength="5" value="${a(b["co-exp"]||"")}"></label>
        <label><span class="field-label">CVC</span><input class="input mono" id="co-cvc" data-field="co-cvc" type="text" inputmode="numeric" autocomplete="off" placeholder="123" maxlength="4" value="${a(b["co-cvc"]||"")}"></label>
      </div>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="checkout-confirm">Confirm test order · ${a(la($))}</button>
        <button type="button" class="btn btn-secondary" data-action="checkout-cancel">Cancel</button>
      </div>
      ${i.checkoutError?k:""}
    </section>
  </div>`}function Ft(i,n){let d=z(n),h=Sa(n),m=va(n),$=d.workspace&&h&&m,v=d.workspace?null:Ga(n,"workspace"),l=d.workspace?h?"":"Only an owner can rename the workspace.":"",g=$t(n),b=i.fields||{},k=b["ws-name"]!==void 0?b["ws-name"]:g,T=$&&k.trim()!==g.trim(),r=i.location||{},w=new Map;for(let f of i.areas||[])f.kind!=="anchor"&&f.countryCode&&f.country&&w.set(f.countryCode,f.country);let S=[...w.entries()].sort((f,E)=>f[1].localeCompare(E[1])),x='<option value="">No country selected</option>'+S.map(([f,E])=>`<option value="${a(f)}" ${r.country===f?"selected":""}>${a(E)}</option>`).join(""),u="";if(r.country){let f=(i.areas||[]).filter(E=>E.countryCode===r.country&&E.kind!=="anchor");f.length&&(u=`<label><span class="field-label">Area</span><select class="input" id="set-area" data-setting="region-area">
        <option value="">Default area for this country</option>
        ${f.map(E=>`<option value="${a(E.id)}" ${r.area===E.id?"selected":""}>${a(E.site)}</option>`).join("")}
      </select></label>`)}let R=r.country?S.find(([f])=>f===r.country)?.[1]||r.country:"",A=r.place||r.area&&(i.areas||[]).find(f=>f.id===r.area)?.site||R||"Not set",j=d.exports,q=xa(n),B=j?null:Ga(n,"exports"),V=j?"JSON. Saved keys are left out.":q?`Last export available until ${pa(n.exportGraceUntil)}.`:"",_=Sa(n)&&m,W=_?"":"Only an owner can clear browser data.",P=!!(n.email||n.name||n.plan!=="free"),Y=P&&Sa(n)&&m,O=f=>i.settingsNote&&i.noteAt===f?`<p class="hint mt8" role="status">${a(i.settingsNote)}</p>`:"";return`<div class="stack">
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
      <div class="panel-head"><h2 class="section-title">Workspace</h2>${v?Za(v):`<span class="pill pill-optional">${a(d.name)}</span>`}</div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Workspace name</span><input class="input${$?"":" is-locked"}" id="ws-input" data-field="ws-name" data-ws-value="${a(g)}" type="text" maxlength="60" autocomplete="off" enterkeyhint="done" value="${a(k)}"${$?"":" disabled"}></label>
        <button type="button" class="btn btn-primary" data-action="save-workspace"${T?"":' hidden disabled aria-disabled="true"'}>Save name</button>
      </div>
      ${v?`<div class="row-actions mt8"><a class="btn btn-secondary btn-sm" href="#/billing">${a(v.ctaLabel)}</a></div>`:""}
      ${l?`<p class="hint mt8">${l}</p>`:v?"":'<p class="hint mt8">Shown in the top bar.</p>'}
      ${O("workspace")}
    </section>
    <section class="panel" aria-label="Default region">
      <div class="panel-head"><h2 class="section-title">Default region</h2><span class="pill ${A==="Not set"?"pill-optional":"pill-measured"}">${a(A)}</span></div>
      <p class="hint">Sets the region for Results and Regions.</p>
      <div class="location-grid mt12">
        <label><span class="field-label">Country</span><select class="input" id="set-country" data-setting="region-country"${m?"":" disabled"}>${x}</select></label>
        ${u}
      </div>
      ${O("region")}
    </section>
    <section class="panel" aria-label="Units">
      <div class="panel-head"><h2 class="section-title">Display units</h2><span class="pill pill-optional">Metric</span></div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Units</span><select class="input" id="set-units" disabled aria-disabled="true"><option value="metric">Metric: kWh, L, kg CO2</option></select></label>
      </div>
      <p class="hint mt8">Wh or kWh, mL or L, g or kg.</p>
    </section>
    <section class="panel" aria-label="Export all data">
      <div class="panel-head"><h2 class="section-title">Export all data</h2>${j?'<span class="pill pill-measured">Included</span>':Za(B)}</div>
      ${V?`<p class="hint">${a(V)}</p>`:""}
      <div class="row-actions mt12">
        <button type="button" class="btn btn-secondary${j?"":" is-locked"}" data-action="export-all"${j?"":' disabled aria-disabled="true"'}>Export all data (JSON)</button>
        ${B?`<a class="btn btn-secondary" href="#/billing">${q?"Open Billing":a(B.ctaLabel)}</a>`:""}
      </div>
      ${O("export")}
    </section>
    <section class="panel" aria-label="Clear browser data">
      <div class="panel-head"><h2 class="section-title">Clear browser data</h2><span class="pill pill-rejected">Cannot be undone</span></div>
      <p class="hint">Removes saved results, keys, plan, receipts, Inbox items and settings. Opens in a clean Free state.</p>
      ${_&&i.confirmClear?`<div class="confirm-row mt12"><p class="hint grow">Clear everything stored by Kleen in this browser?</p>${j?'<button type="button" class="btn btn-secondary" data-action="export-all">Export all data first (JSON)</button>':""}<button type="button" class="btn btn-danger" data-action="clear-confirm">Clear everything</button><button type="button" class="btn btn-secondary" data-action="clear-cancel">Cancel</button></div>`:`<p class="mt12"><button type="button" class="btn btn-danger" data-action="clear-ask"${_?"":' disabled aria-disabled="true"'}>Clear browser data</button></p>`}
      ${W?`<p class="hint mt8">${a(W)}</p>`:""}
    </section>
    <section class="panel" aria-label="Delete account">
      <div class="panel-head"><h2 class="section-title">Delete account</h2>${P?'<span class="pill pill-rejected">Cannot be undone</span>':'<span class="pill pill-optional">None</span>'}</div>
      ${P?`<p class="hint">Deletes ${a(n.email||"this account")} and all Kleen data in this browser. Theme choice stays.</p>
          ${Y?i.confirmDelete?'<div class="confirm-row mt12"><p class="hint grow">Delete this account and all Kleen account data in this browser? This cannot be undone.</p><button type="button" class="btn btn-danger" data-action="delete-account-confirm">Delete account and data</button><button type="button" class="btn btn-secondary" data-action="delete-account-cancel">Cancel</button></div>':'<p class="mt12"><button type="button" class="btn btn-danger" data-action="delete-account-ask">Delete account</button></p>':'<p class="hint mt8">Only an owner can delete the account.</p>'}`:'<p class="hint">No account is stored in this browser.</p>'}
    </section>
  </div>`}function Kt(i){return String(i??"").replace(/\s*·\s*/g," · ").replace(/^[ \t]+/,"").replace(/·\u00a0+$/,"")}function qt(i){let n=kt(),d=n.items,h=wt(n),m=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Inbox</h1>
    <p class="lead">App notifications, newest first.</p>
  </div>`;if(!d.length)return`<div class="stack">
      ${m}
      <section class="panel empty-state walk-host" aria-label="No notifications">
        ${Et({titleId:"inbox-empty-title",title:"No notifications yet.",lede:"Inbox shows saved results, plan notes and trial reminders. Start with one request.",steps:[["Enter use","Type input and output tokens, or add a provider key."],["Choose region","Keep default routing, or pick a country."],["Compare","Read the range, then save the result for Inbox."]],ctaHtml:'<a class="btn btn-primary" href="#/">Run your first calculation</a>'})}
      </section>
    </div>`;let $=sa(),v=d.map(l=>{let g=!l.read,b=l.text;if(l.kind==="saved"&&/Saved one result|Region:|Model routing:|No region selected/.test(l.text)){let r=/^Result saved for (\d{4}-\d{2}-\d{2}) to (\d{4}-\d{2}-\d{2})$/.exec(l.title),w=r?$.find(x=>x.range&&x.range.from===r[1]&&x.range.to===r[2]&&x.result&&x.result.totals):null,S=w?ft(w.result):"";S&&(b=S)}let k="";l.action&&l.action.href?k=`<a class="linkbtn" href="${a(l.action.href)}" data-action="inbox-open-link" data-id="${a(l.id)}">${a(l.action.label)}</a>`:l.action&&l.action.action&&(k=`<button type="button" class="linkbtn" data-action="${a(l.action.action)}" data-id="${a(l.id)}">${a(l.action.label)}</button>`);let T=g?`<button type="button" class="linkbtn" data-action="inbox-read" data-id="${a(l.id)}">Mark read</button>`:'<span class="inbox-read-state">Read</span>';return`<li class="inbox-item${g?" is-unread":""}">
      <span class="inbox-ico" aria-hidden="true">${xt(l.kind)}</span>
      <div class="inbox-main">
        <div class="inbox-top">
          <h3 class="inbox-title">${a(l.title)}</h3>
          ${g?'<span class="inbox-unread"><span class="inbox-dot" aria-hidden="true"></span>Unread</span>':""}
        </div>
        <p class="inbox-text">${a(Kt(b))}</p>
        <div class="inbox-meta">
          <time datetime="${a(l.at)}">${a(St(l.at))}</time>
          <span class="inbox-actions">${k}${T}</span>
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
      <ul class="inbox-list" role="list">${v}</ul>
    </section>
  </div>`}export{La as CARBON_PORTFOLIOS,Wt as viewBilling,Ut as viewCarbon,Ht as viewCheckout,At as viewDashboard,qt as viewInbox,Pt as viewIntegrations,Ft as viewSettings,Bt as viewTeam};
