import{a as ya,b as Da,d as Nt,e as ra,f as Ta}from"./chunk.5EIR4TLD.js";import{a as Rt}from"./chunk.FLQ2JNXD.js";import{B as Ct,C as Dt,D as za,E as Qa,F as da,G as Tt,H as Xa,I as Y,J as Ra,K as Oa,L as Ot,e as nt,j as lt,q as ft,r as kt,x as wt,y as xt,z as St}from"./chunk.DSBNYKA6.js";import"./chunk.3BHV7IKO.js";import{a as Q,c as Na,f as vt,g as Ja,h as Ca,i as yt}from"./chunk.FFNNBF76.js";import{A as va,B as xa,C as mt,D as ut,E as bt,F as Ga,G as na,H as _a,I as ht,K as ca,L as $t,N as Sa,g as ot,h as z,i as O,j as fa,k as it,s as ct,t as _,u as rt,v as dt,w as pt,x as Ya,y as ka,z as wa}from"./chunk.DV4SMNEC.js";import{e as gt,g as Za}from"./chunk.C2MQRZBB.js";import{a as Et}from"./chunk.ETVIZ255.js";import{a as t,b as Z,d as E,g as ia,h as tt,i as Va,j as ea,k as st,l as $a,p as et}from"./chunk.7UU5SSWB.js";import{a as sa,b as at}from"./chunk.RRHUPC23.js";async function At(o,n,r){let b=_(n),p=st(),h=Q(),$=ca(n,h),l=o.dash||{preset:"30d",trend:"day"},y=nt(o,p),u=$a(p,-29),f=p;if(l.preset==="7d")u=$a(p,-6);else if(l.preset==="all")u="0000-01-01";else if(l.preset==="custom"){let a=lt(o,"dash","",p);u=a.from,f=a.to}let N=!1;if(b.historyDays){let a=ht(n);u<a&&(u=a,N=!0)}let i=vt($,u,f),k=Na(i),x=i.length-k.length,w=Ca(k),m=l.trend==="week"?"week":"day",C=yt(k,m),I=k.map(a=>a.day||String(a.savedAt||"").slice(0,10)).filter(et).sort(),P=l.preset==="all"&&!N&&I.length?I[0]:u,F=h.length-$.length,U=N||F>0,K=`<div class="period-row">
    <div class="seg" role="group" aria-label="Dashboard period">
      <button type="button" data-action="dash-period" data-value="7d" aria-pressed="${l.preset==="7d"}">7 days</button>
      <button type="button" data-action="dash-period" data-value="30d" aria-pressed="${l.preset==="30d"}">30 days</button>
      <button type="button" data-action="dash-period" data-value="all" aria-pressed="${l.preset==="all"}">All</button>
      <button type="button" data-action="dash-period" data-value="custom" aria-pressed="${l.preset==="custom"}">Custom</button>
    </div>
    <div class="seg" role="group" aria-label="Trend by">
      <button type="button" data-action="dash-trend" data-value="day" aria-pressed="${m==="day"}">By day</button>
      <button type="button" data-action="dash-trend" data-value="week" aria-pressed="${m==="week"}">By week</button>
    </div>
    ${l.preset==="custom"?`<div class="custom-dates">
      <label><span class="field-label">From</span>${Qa({id:"dash-from",label:"From",error:y.fromErr,attrs:'data-dash-date="from" data-field="dash-from"',value:y.from,enter:"next"})}</label>
      <label><span class="field-label">To</span>${Qa({id:"dash-to",label:"To",error:y.toErr,attrs:'data-dash-date="to" data-field="dash-to"',value:y.to,enter:"done"})}</label>
    </div>`:""}
  </div>`,G=i.length===0?"":` Showing ${i.length} of ${h.length} saved ${h.length===1?"result":"results"}${b.historyDays?` from ${t(u)} to ${t(f)}`:""}.`,j=U?`<section class="panel lock-box" aria-label="Plan history limits">
        <p class="hint">${b.historyDays?`Free keeps ${b.historyDays} days of history and ${b.maxSavedResults} saved results.`:""}${G} <a href="#/billing">See plans</a></p>
      </section>`:"",M=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Dashboard</h1>
    <p class="lead">Usage from saved results${i.length?` (${t(P)} to ${t(f)})`:""}.</p>
  </div>`,q=new Date().getMonth()===11?`<section class="panel wrapped-card" aria-label="Wrapped">
        <div class="panel-head"><h2 class="section-title">Wrapped ${new Date().getFullYear()}</h2><span class="pill pill-optional">December</span></div>
        <p class="hint">Your year in saved results.</p>
        <p class="mt12"><a class="btn btn-primary" href="#/wrapped/${new Date().getFullYear()}" data-focus="open-wrapped">Open Wrapped ${new Date().getFullYear()}</a></p>
      </section>`:"";if($.length===0){let a=h.length>0,s=a?`${h.length} saved ${h.length===1?"result":"results"} outside your plan limits.${b.historyDays?` Free keeps the newest ${b.maxSavedResults} from the last ${b.historyDays} days.`:""}`:"",e=a?`${s}${o.savedNote?` ${o.savedNote}`:""}`:o.savedNote||"",c=a?`<section class="panel empty-state" aria-label="Saved results outside plan limits">
          <h2 class="panel-title">No saved results to show.</h2>
          <p class="hint mt8">${t(e)}</p>
          <p class="mt16"><a class="btn btn-primary" href="#/billing">See plans</a></p>
        </section>`:`<section class="panel empty-state" aria-label="No saved results">
          <h2 class="panel-title">No saved results yet.</h2>
          ${e?`<p class="hint mt8" role="status">${t(e)}</p>`:""}
          <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
        </section>`,A=(await Rt(r,{title:"Example estimate"})).replace(/<div class="stat-big">([^<]+)<\/div>/g,(oa,ha)=>{let ta=ha.lastIndexOf(" ");return ta<0?oa:`<div class="stat-big"><span class="example-num">${ha.slice(0,ta)}</span> <span class="stat-unit">${ha.slice(ta+1)}</span></div>`});return`<div class="stack">
      ${M}
      ${c}
      ${A}
      ${q}
    </div>`}if(i.length===0)return`<div class="stack">
      ${M}
      <section aria-label="Dashboard period">${K}</section>
      ${j}
      <section class="panel empty-state" aria-label="No saved results in period">
        <h2 class="panel-title">No saved results in this period.</h2>
        <p class="hint mt8">${$.length} saved ${$.length===1?"result":"results"} in total.</p>
        <p class="mt16"><button type="button" class="btn btn-primary" data-action="dash-period" data-value="all">Show all saved results</button></p>
      </section>
      ${q}
    </div>`;let D=w.totals,g=`<section class="panel" aria-label="Totals for the chosen period">
    <div class="panel-head"><h2 class="section-title">Totals</h2><span class="pill pill-measured">${D.count} counted</span></div>
    <div class="stats">
      ${Oa("Energy","energy",D.energy,"")}
      ${Oa("Water","water",D.water,"")}
      ${Oa("CO2","co2",D.co2,"")}
    </div>
    <p class="hint mt12">Counted: ${ia(D.tokens.total)} tokens (in ${ia(D.tokens.in)}, out ${ia(D.tokens.out)})${D.requests!=null?`, ${tt(D.requests)} measured requests`:""}.${x>0?` ${x} overlapping ${x===1?"result counts":"results count"} once.`:""} <a class="inline-link" href="${sa("/kleen/mockup/method/")}">Method</a></p>
  </section>`,T=Math.max(...C.map(a=>a.energy.mid),0),d=new Map(C.map(a=>[a.key,a])),R=u,L=f;l.preset==="all"&&!N&&(R=I[0]||p,L=p);let W=[];if(m==="week"){let a=Ja(R),s=Ja(L),e=0;for(;a<=s&&e<3e3;)W.push(a),a=$a(a,7),e++}else{let a=R,s=0;for(;a<=L&&s<4e3;)W.push(a),a=$a(a,1),s++}let S=W.map(a=>({key:a,bucket:d.get(a)||{key:a,count:0,energy:{low:0,mid:0,high:0}}})),la=a=>new Date(a+"T00:00:00Z"),ga=a=>{let s=la(a);return Number.isNaN(s.getTime())?a:s.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric",timeZone:"UTC"})},La=a=>{let s=la(a);return Number.isNaN(s.getTime())?a:`Week of ${s.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric",timeZone:"UTC"})}`},J=a=>{let s=la(a);return Number.isNaN(s.getTime())?a:s.toLocaleDateString("en-US",{month:"short",day:"numeric",timeZone:"UTC"})},Ia=a=>{let s=la(a);return Number.isNaN(s.getTime())?a:s.toLocaleDateString("en-US",{month:"short",timeZone:"UTC"})},H=S.length,pa=[];S.forEach((a,s)=>{a.bucket.count>0&&pa.push(s)});let X=pa.length===1,B=new Set,V=new Map,aa=new Map,ma=new Set,Ma=new Set(S.map(a=>a.key.slice(0,4))).size>1;if(m==="day"&&l.preset==="all"&&H>1){let a=[],s="";S.forEach((e,c)=>{let v=e.key.slice(0,7);v!==s&&(a.push(c),s=v)}),a.forEach((e,c)=>{B.add(e),V.set(e,Ia(S[e].key)),Ma&&(c===0||S[e].key.slice(5,7)==="01")&&aa.set(e,S[e].key.slice(0,4)),a.length>12&&c%2===1&&ma.add(e)})}else if(H<=8)S.forEach((a,s)=>{B.add(s),V.set(s,J(a.key))});else{let a=Math.min(6,H);for(let s=0;s<a;s++){let e=a>1?Math.round(s*(H-1)/(a-1)):0;B.add(e),V.set(e,J(S[e].key))}}if(H===1&&(B.add(0),V.set(0,J(S[0].key))),X){let a=pa[0];if(H===1)B.add(0),V.set(0,J(S[0].key));else if(B.has(a))V.set(a,J(S[a].key));else{let s=-1,e=1/0;B.forEach(c=>{let v=Math.abs(c-a);v<e&&(e=v,s=c)}),s>=0&&e<=Math.max(2,Math.round(H/12))&&(B.delete(s),V.delete(s),aa.delete(s),ma.delete(s)),B.add(a),V.set(a,J(S[a].key))}Ma&&aa.set(a,S[a].key.slice(0,4))}let Aa=S.map(a=>{let s=a.bucket;if(!s||!s.count)return'<div class="trend-slot" aria-hidden="true"></div>';let e=E(s.energy,"energy"),c=T>0?Math.max(2,Math.round(s.energy.mid/T*100)):2,v=m==="week"?La(a.key):ga(a.key),A=`${v}: ${e.mid} energy, range ${e.range}${s.count>1?`, ${s.count} saved results`:""}`;return`<div class="trend-slot"><button type="button" class="trend-bar" aria-label="${t(A)}"><span class="trend-tip"><span class="trend-tip-date">${t(v)}</span><span class="trend-tip-value">${t(e.mid)}</span></span><span class="trend-stack" style="height:${c}%">${X?`<span class="trend-single-val">${t(e.mid)}</span>`:""}<span class="trend-fill"></span></span></button></div>`}).join(""),ua=S.map((a,s)=>{let e=["trend-tick",s===0?"is-first":"",s===H-1?"is-last":"",ma.has(s)?"is-thin":""].filter(Boolean).join(" "),c=B.has(s),v=c?`<span class="trend-tick-main">${t(V.get(s)||"")}</span>`:"",A=c&&aa.has(s)?`<span class="trend-tick-yr">${t(aa.get(s))}</span>`:"";return`<span class="${e}">${v}${A}</span>`}).join(""),Pa=C.map(a=>{let s=E(a.energy,"energy"),e=E(a.water,"water"),c=E(a.co2,"co2"),v=m==="week"?`Week of ${a.key}`:a.key;return`<tr>
      <td class="num stack-lead-a" data-label="${m==="week"?"Week starting":"Day"}">${t(v)}</td>
      <td class="r num stack-pair" data-label="Saved"><span class="stack-val">${a.count}</span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${s.mid}<span class="range">${s.rangeNum} ${s.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${e.mid}<span class="range">${e.rangeNum} ${e.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${c.mid}<span class="range">${c.rangeNum} ${c.unit}</span></span></td>
    </tr>`}).join(""),Ua=`<section class="panel trend-panel" aria-label="Trend">
    <div class="panel-head"><h2 class="section-title">Trend by ${m}</h2><span class="pill pill-estimated">Estimated</span></div>
    <div class="trend-chart" role="group" aria-label="Energy by ${m} chart">
      <span class="trend-hint" aria-hidden="true">Hover or focus a bar for the date and value.</span>
      <div class="trend-plot">
        <div class="trend-grid" style="--trend-cols:${H}">${Aa}</div>
      </div>
      <div class="trend-axis" style="--trend-cols:${H}" aria-hidden="true">${ua}</div>
    </div>
    <div class="table-wrap stack-wrap mt12">
      <table class="table stack-table">
        <caption class="sr-only">Energy trend by ${m}</caption>
        <thead><tr><th scope="col">${m==="week"?"Week starting":"Day"}</th><th scope="col" class="r">Saved</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${Pa}</tbody>
      </table>
    </div>
  </section>`,ba=w.models.slice(0,5).map(a=>{let s=E(a.energy,"energy"),e=E(a.water,"water"),c=E(a.co2,"co2");return`<tr>
      <td class="stack-lead-a" data-label="Model"><span class="model-name">${t(Za(a.model))}</span><span class="sub">${t(gt(a.provider))}</span></td>
      <td class="r num stack-pair" data-label="Tokens"><span class="stack-val">${ia(a.tokens)}<span class="range">${Va(a.share)} of tokens</span></span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${s.mid}<span class="range">${s.rangeNum} ${s.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${e.mid}<span class="range">${e.rangeNum} ${e.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${c.mid}<span class="range">${c.rangeNum} ${c.unit}</span></span></td>
    </tr>`}).join(""),ja=`<section class="panel" aria-label="Top models">
    <div class="panel-head"><h2 class="section-title">Top models</h2><span class="pill pill-estimated">Estimated</span></div>
    ${w.models.length===0?'<p class="hint">No model rows in these saved results.</p>':`<div class="table-wrap stack-wrap">
      <table class="table stack-table">
        <caption class="sr-only">Top models by energy use</caption>
        <thead><tr><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${ba}</tbody>
      </table>
    </div>`}
  </section>`,Ba=w.regions.slice(0,5).map(a=>{let s=E(a.energy,"energy"),e=E(a.water,"water"),c=E(a.co2,"co2");return`<tr>
      <td class="stack-lead-a" data-label="Data center"><span class="model-name">${t(a.name)}</span><span class="sub">${t(a.operator)} · ${t(a.region||a.country)}</span></td>
      <td class="r num stack-pair" data-label="Token share"><span class="stack-val">${Va(a.share)}<span class="range">of tokens</span></span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${s.mid}<span class="range">${s.rangeNum} ${s.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${e.mid}<span class="range">${e.rangeNum} ${e.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${c.mid}<span class="range">${c.rangeNum} ${c.unit}</span></span></td>
    </tr>`}).join(""),Wa=`<section class="panel" aria-label="Top regions">
    <div class="panel-head"><h2 class="section-title">Top regions</h2><span class="pill pill-estimated">Likely</span></div>
    ${w.regions.length===0?'<p class="hint">No region rows in these saved results.</p>':`<div class="table-wrap stack-wrap">
      <table class="table stack-table">
        <caption class="sr-only">Top data centers by energy use</caption>
        <thead><tr><th scope="col">Data center</th><th scope="col" class="r">Token share</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${Ba}</tbody>
      </table>
    </div>`}
  </section>`,Ha=i.map(a=>{let s=a.result&&a.result.region,e=s&&s.mode==="selected"?` · Region ${t(s.name||s.code)}`:"",c=a.result&&a.result.routing||a.routing||null,v=c&&c.pair?c.pair:"",A=c&&c.line&&Dt(c).line||"",oa=v?`Period ${t(a.range.from)} to ${t(a.range.to)} · ${t(v)}`:`Period ${t(a.range.from)} to ${t(a.range.to)}${e}`,ha=A?`${oa} · ${t(A)}`:oa,ta=E(a.energy,"energy"),Ka=E(a.water,"water"),qa=E(a.co2,"co2"),Lt=(a.models||[]).map(Mt=>Za(Mt)).join(", ")||"Unknown model",It=o.confirmDeleteId===a.id?`<tr class="confirm-row stack-confirm">
      <td colspan="7" class="stack-span">
        <div class="confirm-row-in">
          <p class="hint grow">Delete this saved result (${t(a.range.from)} to ${t(a.range.to)})? This cannot be undone.</p>
          <div class="row-actions">
            ${ka(n,"exports")?`<button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="json" data-id="${t(a.id)}">Export first (JSON)</button><button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="csv" data-id="${t(a.id)}">Export first (CSV)</button>`:""}
            <button type="button" class="btn btn-danger btn-sm" data-action="delete-saved-confirm" data-id="${t(a.id)}">Delete</button>
            <button type="button" class="btn btn-secondary btn-sm" data-action="delete-saved-cancel">Cancel</button>
          </div>
        </div>
      </td>
    </tr>`:"";return`<tr>
      <td class="num stack-lead-a" data-label="Saved">${t(a.day||String(a.savedAt).slice(0,10))}</td>
      <td class="stack-pair" data-label="Model"><span class="stack-val"><span class="model-name">${t(Lt)}</span><span class="sub" data-saved-pair="${t(v)}"${A?` data-saved-routing="${t(A)}"`:""}>${ha}</span></span></td>
      <td class="r num stack-pair" data-label="Tokens"><span class="stack-val">${ia(a.tokens&&a.tokens.total||0)}</span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${ta.mid}<span class="range">${ta.rangeNum} ${ta.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${Ka.mid}<span class="range">${Ka.rangeNum} ${Ka.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${qa.mid}<span class="range">${qa.rangeNum} ${qa.unit}</span></span></td>
      <td class="r stack-action"><div class="row-actions"><button type="button" class="btn btn-secondary btn-sm" data-action="open-saved" data-id="${t(a.id)}">Open</button><button type="button" class="btn btn-quiet btn-sm" data-action="delete-saved-ask" data-id="${t(a.id)}">Delete</button></div></td>
    </tr>${It}`}).join(""),Fa=`<section class="panel" aria-label="Saved results list">
    <div class="panel-head"><h2 class="section-title">Saved results</h2><span class="pill pill-measured">${i.length}</span></div>
    ${o.savedNote?`<p class="hint mt8" role="status">${t(o.savedNote)}</p>`:""}
    <div class="table-wrap stack-wrap mt12">
      <table class="table stack-table saved-table">
        <caption class="sr-only">Saved result rows</caption>
        <thead><tr><th scope="col">Saved</th><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
        <tbody>${Ha}</tbody>
      </table>
    </div>
  </section>`;return`<div class="stack">
    ${M}
    <section aria-label="Dashboard period">${K}</section>
    ${j}
    ${g}
    ${Ua}
    <div class="dash-cols">
      ${ja}
      ${Wa}
    </div>
    ${Fa}
    ${q}
  </div>`}async function Pt(o,n){let r=o.integrations&&o.integrations.apps||{},b=o.fields||{},p=[{id:"slack",name:"Slack",label:"Channel",def:"#ai-footprint",opts:[["daily","Daily summary"],["weekly","Weekly summary"]]},{id:"sheets",name:"Google Sheets",label:"Spreadsheet",def:"AI footprint",opts:[["save","On save"],["daily","Daily"]]},{id:"webhook",name:"Webhook",label:"Endpoint URL",def:"https://hooks.myteam.dev/kleen",opts:[["save","On save"],["daily","Daily"]]}],h=o.intTestSaved||{};return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
      <h1>Integrations</h1>
      <p class="lead"><span class="pill pill-optional">Preview</span> Slack, Google Sheets and webhook settings.</p>
    </div>
    <div class="int-list">${p.map(l=>{let y=r[l.id],u=!!(y&&y.connected),f=u?"":String(b[`int-${l.id}-target`]||""),N=!u&&f.trim()!=="",i=u?y.target:f,k=u?y.when||l.opts[0][0]:b[`int-${l.id}-when`]||l.opts[0][0],x=o.integrationSaved&&o.integrationSaved.app===l.id?o.integrationsNote:"",w=u?"saved":N?"dirty":"not saved";return`<section class="int-row" aria-label="${t(l.name)}" data-status="${w}">
        <div class="int-id">
          <h2 class="int-name">${t(l.name)}</h2><span class="int-state">${u?"Saved":N?"Unsaved changes":"Not saved"}</span>
        </div>
        <div class="int-form">
          <label><span class="field-label">${t(l.label)}</span><input class="input" id="int-${l.id}-target" data-field="int-${l.id}-target" type="${l.id==="webhook"?"url":"text"}" inputmode="${l.id==="webhook"?"url":"text"}" enterkeyhint="done" value="${t(i)}" placeholder="Example: ${t(l.def)}" autocomplete="off"${u?" disabled":""}></label>
          <label><span class="field-label">When</span><select class="input" id="int-${l.id}-when" data-field="int-${l.id}-when"${u?" disabled":""}>${l.opts.map(([m,C])=>`<option value="${m}"${k===m?" selected":""}>${C}</option>`).join("")}</select></label>
        </div>
        <div class="int-act">
          <p class="row-actions">${u?`<button type="button" class="btn btn-secondary btn-sm${h[l.id]?" btn-wrap":""}" data-action="int-test" data-id="${l.id}">${h[l.id]?"Saved to Inbox":"Save test to Inbox"}</button><button type="button" class="btn btn-quiet btn-sm" data-action="int-disconnect" data-id="${l.id}">Remove</button>`:N?`<button type="button" class="btn btn-primary btn-sm" data-action="int-connect" data-id="${l.id}">Save in browser</button>`:`<button type="button" class="btn btn-secondary btn-sm" data-action="int-connect" data-id="${l.id}" disabled aria-disabled="true">Save in browser</button>`}</p>
          ${x?`<p class="hint mt8" data-int-result role="status">${t(x)}</p>`:""}
        </div>
      </section>`}).join("")}</div>
  </div>`}var Ea=[["value","Value",12],["impactLite","Impact Lite",16],["impact","Impact",20]];async function Ut(o,n){let{default:r}=await import("./ledger-payments.YKKQE7UK.js"),b=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Carbon</p>
    <h1>Carbon</h1>
    <p class="lead">Test orders from saved results.</p>
  </div>`,p=ca(n,Q()),h=Na(p),l=Ca(h).totals,y=E(l.co2,"co2"),u=l.co2.mid/1e6,f=l.co2.low/1e6,N=l.co2.high/1e6,i=d=>Z(d,3),k=d=>Number(d)>0&&Number(d)<.001?"<0.001":i(d),x=(d,R)=>{let L=Number(d),W=Number(R);return W>0&&W<.001?"<0.001":`${L>0&&L<.001?"<0.001":i(L)} – ${i(W)}`},w=d=>`${Math.round(Number(d)||0).toLocaleString("en-US")} kg`,m=l.count===0?`<section class="panel empty-state" aria-label="No saved usage">
        <h2 class="panel-title">No saved results yet.</h2>
        <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
      </section>`:`<section class="panel carbon-saved-panel" aria-label="Saved usage">
        <div class="panel-head"><h2 class="section-title">CO2 from saved results</h2><span class="pill pill-estimated">Estimated</span></div>
        <div class="stats stats-2 carbon-stats">
          <div class="stat">
            <div class="stat-head"><span class="stat-name">Total CO2</span></div>
            <div class="stat-big">${y.mid}</div>
            <div class="stat-range">Range ${y.range}</div>
          </div>
          <div class="stat">
            <div class="stat-head"><span class="stat-name">Credits to pay it off</span><span class="pill pill-optional">1 credit = 1,000 kg CO2</span></div>
            <div class="stat-big">${k(u)} ${Math.abs(u-1)<5e-4?"credit":"credits"}</div>
            <div class="stat-range">Range ${x(f,N)} credits</div>
          </div>
        </div>
      </section>`,C=Da().filter(d=>d.kind==="credit"),I=C.reduce((d,R)=>d+(Number(R.tonnes)||0),0),P=C.reduce((d,R)=>d+(Number(R.amountUsd)||0),0),F=o.fields||{},U=F["cr-portfolio"]||"value",K=F["cr-tonnes"]!==void 0?F["cr-tonnes"]:"1",G=Ea.find(d=>d[0]===U)||Ea[0],j=Number(K)>0?Number(K)*G[2]:0,M=C.map(d=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${t(ra(d))}</td>
      <td class="stack-pair" data-label="Order"><span class="stack-val"><span class="model-name">${t(d.id)}</span><span class="sub">${t(d.portfolioName||d.portfolio)}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${t(Z(Number(d.tonnes)||0,3))} t</span></td>
      <td class="r num stack-pair" data-label="Amount"><span class="stack-val">${t(ea(Number(d.amountUsd)||0))}</span></td>
      <td class="r stack-action"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${t(d.id)}">Download receipt</button></td>
    </tr>`).join(""),q=r.filter(d=>d.status==="paid"),D=d=>Xa(d,""),g=d=>{let R=[],L=D(d.projectName),W=D(d.registryName),S=D(d.retirementDate);return L&&R.push(`Project ${L}`),W&&R.push(`Registry ${W}`),S&&R.push(`Retired ${S}`),R.join(" · ")},T=q.map(d=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${t(Tt(d.ts))}</td>
      <td class="stack-pair" data-label="Batch"><span class="stack-val"><span class="model-name">${t(d.id)}</span><span class="sub">${t(d.portfolioName||d.portfolio)}</span>${g(d)?`<span class="batch-registry-note">${t(g(d))}</span>`:""}</span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${t(w(d.paidOffKg||d.kg))}</span></td>
      <td class="stack-pair" data-label="Reference"><span class="stack-val">${t(Xa(d.referenceId))}</span></td>
    </tr>`).join("");return`<div class="stack">
    ${b}
    ${m}
    <div class="dash-cols">
      <section class="panel" aria-label="Test order">
        <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-optional">1 credit = 1 tonne CO2</span></div>
        <div class="int-form">
          <label><span class="field-label">Portfolio</span><select class="input" id="cr-portfolio" data-field="cr-portfolio">${Ea.map(([d,R,L])=>`<option value="${d}"${U===d?" selected":""}>${R} · $${L} per tonne</option>`).join("")}</select></label>
          <label><span class="field-label">Tonnes of CO2</span><input class="input mono" id="cr-tonnes" data-field="cr-tonnes" type="number" inputmode="decimal" enterkeyhint="done" autocomplete="off" min="0.01" step="0.01" value="${t(K)}"></label>
        </div>
        <p class="hint mt8">Test total: <strong class="mono" id="cr-total">${t(ea(j))}</strong></p>
        <p class="hint mt8">Batch weights are rounded to the nearest kg; portfolio prices are assumptions.</p>
        <p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="credits-buy">Start test order</button></p>
        ${o.creditsNote?`<p class="hint mt8" role="status">${t(o.creditsNote)}</p>`:""}
      </section>
      <section class="panel" aria-label="Test receipts">
        <div class="panel-head"><h2 class="section-title">Test receipts</h2><span class="pill pill-measured">${C.length}</span></div>
        ${C.length===0?'<p class="hint">No test orders yet.</p>':`<p class="hint">Test tonnes: <strong class="mono">${t(Z(I,3))} t</strong> · ${t(ea(P))}.</p><div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Carbon credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">CO2</th><th scope="col" class="r">Amount</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${M}</tbody></table></div>`}
      </section>
    </div>
    <section class="panel" aria-label="Carbon ledger">
      <div class="panel-head"><h2 class="section-title">Public ledger retired batches</h2><span class="pill pill-measured">${q.length} paid</span></div>
      ${T?`<div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Public ledger retired batches</caption><thead><tr><th scope="col">Date</th><th scope="col">Batch</th><th scope="col" class="r">CO2</th><th scope="col">Reference</th></tr></thead><tbody>${T}</tbody></table></div>`:""}
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="${sa("/kleen/ledger/")}">View the public ledger</a></p>
    </section>
  </div>`}function jt(o,n){let r=n&&Array.isArray(n.members)?n.members:[];return[{id:"self",email:o.email||"Account",role:o.role,status:"active",self:!0},...r]}function Bt(o,n){let r=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Team</h1>
    <p class="lead">Members, roles and seats in this workspace.</p>
  </div>`;if(!ka(n,"teamDashboard"))return`<div class="stack">${r}
      <section class="panel lock-box" aria-label="Team is locked on Business">
        <div class="lock-head"><h2 class="section-title">Team is locked on Business</h2><span class="pill pill-optional">Locked</span></div>
        <p class="lock-line mt8">Team holds a shared member list, roles and ${O.business.seats} seats.</p>
        <p class="hint mt8">Business unlocks the team list, roles and ${O.business.seats} seats. You are on ${t(_(n).name)}.</p>
        <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">See Business plans</a></p>
      </section>
    </div>`;let b=_(n),p=jt(n,o.team),h=Sa(n,o.team),$=b.seats,l=typeof $=="number"&&h>=$,y=p[0],u=ut(n),f=bt(n)&&va(n),N=p.map(m=>{let C=!!m.self,I;return C||!u?I=`<span class="role-tag">${t(Ga(m.role))}</span>`:I=`<select class="input input-sm" data-role-for="${t(m.id)}" aria-label="Role for ${t(m.email)}">
        <option value="owner" ${m.role==="owner"?"selected":""}>Owner</option>
        <option value="member" ${m.role==="member"?"selected":""}>Member</option>
        <option value="viewer" ${m.role==="viewer"?"selected":""}>Viewer</option>
      </select>`,`<tr>
      <td class="stack-lead-a" data-label="Person"><span class="model-name">${t(m.email)}</span>${C?'<span class="sub">You</span>':""}</td>
      <td class="stack-pair" data-label="Role"><span class="stack-val">${I}</span></td>
      <td class="stack-pair" data-label="Status"><span class="stack-val"><span class="pill ${m.status==="active"?"pill-connected":"pill-off"}">${m.status==="active"?"Active":"In team list"}</span></span></td>
      <td class="r stack-action">${!C&&u?`<button type="button" class="btn btn-quiet btn-sm" data-action="team-remove" data-id="${t(m.id)}" aria-label="Remove ${t(m.email)}">Remove</button>`:""}</td>
    </tr>`}).join(""),i=typeof $=="number"?`${h} of ${$} included ${$===1?"seat":"seats"} used.`:`${h} ${h===1?"seat":"seats"} used. Seats for ${t(b.name)} are set by custom terms.`,k=o.fields||{},x=k["team-role-select"]==="viewer"?"viewer":"member",w=va(n)?f?`<div class="invite-grid">
          <label><span class="field-label">Email</span><input class="input" id="team-email" data-field="team-email" type="email" inputmode="email" enterkeyhint="send" autocomplete="off" placeholder="name@company.com" value="${t(k["team-email"]||"")}"></label>
          <label><span class="field-label">Role</span><select class="input" id="team-role-select" data-field="team-role-select">
            <option value="member" ${x==="member"?"selected":""}>Member</option>
            <option value="viewer" ${x==="viewer"?"selected":""}>Viewer</option>
          </select></label>
          <div class="invite-act"><button type="button" class="btn btn-primary" data-action="team-invite"${l?' disabled aria-disabled="true"':""}>Add to team list</button></div>
        </div>
        ${l?`<p class="hint mt8">All included seats are in use.${typeof b.seats=="number"?" More seats are available on Enterprise.":""}</p>`:""}`:`<p class="hint">${t(na(n)||"Only owners and members can invite.")}</p>`:`<p class="hint">${t(na(n))}</p>`;return`<div class="stack">
    ${r}
    ${Ra(n)}
    <section class="panel" aria-label="Seats">
      <div class="panel-head"><h2 class="section-title">Seats</h2><span class="pill pill-measured">${t(b.name)}</span></div>
      <p class="hint">${i}</p>
      <div class="meter mt12" role="img" aria-label="${h} of ${typeof $=="number"?$:"custom"} seats used">
        <div class="meter-track"><span class="meter-fill" style="width:${typeof $=="number"?Math.min(100,Math.round(h/$*100)):h>0?100:0}%"></span></div>
        <div class="meter-meta"><span>${h} used</span><span>${typeof $=="number"?`${$} included`:"Custom terms"}</span></div>
      </div>
    </section>
    <section class="panel" aria-label="View as role">
      <div class="panel-head"><h2 class="section-title">Your role</h2></div>
      <div class="period-row mt12">
        <div class="seg" role="group" aria-label="View as role">
          ${["owner","member","viewer"].map(m=>`<button type="button" data-action="set-role" data-role="${m}" aria-pressed="${n.role===m}">${Ga(m)}</button>`).join("")}
        </div>
      </div>
      ${na(n)?`<p class="hint mt8">${t(na(n))}</p>`:""}
    </section>
    <section class="panel" aria-label="Members">
      <div class="panel-head"><h2 class="section-title">Members</h2><span class="pill pill-measured">${p.length}</span></div>
      <div class="table-wrap stack-wrap">
        <table class="table stack-table team-table">
          <caption class="sr-only">Team members</caption>
          <thead><tr><th scope="col">Email</th><th scope="col">Role</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
          <tbody>${N}</tbody>
        </table>
      </div>
      ${o.teamMemberNote?`<p class="hint mt8" role="status">${t(o.teamMemberNote)}</p>`:""}
    </section>
    <section class="panel" aria-label="Invite">
      <div class="panel-head"><h2 class="section-title">Add to team list</h2><span class="pill pill-optional">Team list</span></div>
      <div class="mt12">${w}</div>
      ${o.teamInviteNote?`<p class="hint mt8" role="status">${t(o.teamInviteNote)}</p>`:""}
    </section>
  </div>`}function Wt(o,n){let r=_(n),b=rt(n),p=ct(n),h=Q(),$=ca(n,h).length,l=Object.keys(o.keys||{}).filter(a=>o.keys[a]).length,y=Sa(n,o.team),u=mt(n),f=dt(n),N=pt(n),i=n.plan==="trial"?f?`<section class="panel lock-box" aria-label="Trial ended"><p class="hint">Trial ended ${t(Ya(n))}. You are on Free.</p></section>`:`<section class="panel trial-panel" aria-label="Trial countdown"><p class="hint"><strong class="k-inline">Trial:</strong> ${N} ${N===1?"day":"days"} left, ends ${t(Ya(n))}.</p></section>`:"",k=a=>at(a,"/kleen/#/billing"),x=p==="personal"||p==="business",w=!!n.canceled,m=n.renewalAt||(n.purchasedAt?n.purchasedAt+30*Ct:null),C=n.accessEnds||m,I=da(C),P=da(m),F=z.indexOf(p),U=p==="business"?"personal":p==="personal"||p==="trial"?"free":"",K=z.map(a=>{let s=O[a],e=p===a,c="";return e?c="":a==="trial"?c=p==="free"?n.signedIn?'<button type="button" class="btn btn-primary btn-sm" data-action="start-trial">Start 14 day trial</button>':`<a class="btn btn-primary btn-sm" href="${k("Trial")}">Start 14 day trial</a>`:'<button type="button" class="btn btn-quiet btn-sm" disabled aria-disabled="true" title="Trial is available on Free">Start 14 day trial</button>':a==="personal"?c=p==="business"?'<button type="button" class="btn btn-quiet btn-sm" data-action="downgrade-ask" data-plan="personal">Downgrade to Personal</button>':'<button type="button" class="btn btn-primary btn-sm" data-action="checkout-plan" data-plan="personal">Choose Personal</button>':a==="business"?c='<button type="button" class="btn btn-primary btn-sm" data-action="checkout-plan" data-plan="business">Choose Business</button>':a==="free"?c=n.signedIn&&F>z.indexOf("free")?'<button type="button" class="btn btn-quiet btn-sm" data-action="downgrade-ask" data-plan="free">Switch to Free</button>':"":c=`<a class="btn btn-secondary btn-sm" href="${sa("/kleen/contact/")}">Contact Kleen</a>`,`<div class="plan-card${e?" is-current":""}" role="group" aria-label="${t(s.name)} plan${e?", current plan":""}">
      <span class="plan-top"><span class="plan-name">${t(s.name)}</span></span>
      <span class="plan-who">${t(s.who)}</span>
      <span class="plan-price">${t(s.price)}</span>
      <div class="plan-act">${e?'<span class="plan-current">Current</span>':c}</div>
    </div>`}).join(""),G=n.signedIn&&n.role!=="owner"?na(n)||"Only an owner can change the plan.":"";function j(a,s,e=null,c=!1){let v=typeof e=="number";return`<div class="usage-row${v?" has-meter":""}">
      <div class="usage-top">
        <span class="usage-name">${t(a)}</span>
        ${c?'<span class="pill pill-optional">Locked</span>':""}
        ${v?`<span class="usage-meter" aria-hidden="true"><span style="width:${e}%"></span></span>`:""}
        <span class="usage-val num">${t(s)}</span>
      </div>
    </div>`}let M=r.maxSavedResults,q=typeof M=="number",D=q&&M>0?Math.min(100,Math.round($/M*100)):null,g=q?`${$} / ${M}`:`${$} / Unlimited`,T=r.historyDays?`${r.historyDays} days`:"Full history",d=typeof r.seats=="number",R=r.teamDashboard&&d&&r.seats>0?Math.min(100,Math.round(y/r.seats*100)):null,L=!r.teamDashboard,W=!r.apiKeys,S=L?fa("teamDashboard"):d?`${y} / ${r.seats}`:`${y} / Custom seats`,la=r.apiKeys?`${l} connected`:fa("apiKeys"),ga=wa(n),La=!r.exports,J=r.exports?"On":ga?"Last export only":fa("exports"),Ia=`<section class="panel" aria-label="Usage against plan limits">
    <div class="panel-head"><h2 class="section-title">Usage against plan limits</h2></div>
    <div class="usage-list">
      ${j("Saved results",g,D)}
      ${j("History kept",T)}
      ${j("Seats in team list",S,R,L)}
      ${j("Provider keys",la,null,W)}
      ${j("Exports",J,null,La)}
    </div>
  </section>`,H=(a,s)=>`<svg class="cmp-mark" role="img" aria-label="${t(a)}: Yes for ${t(s)}" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>`,pa=(a,s)=>`<svg class="cmp-mark is-no" role="img" aria-label="${t(a)}: No for ${t(s)}" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 6l12 12M18 6l-12 12"/></svg>`,X=(a,s,e)=>e?H(a.name,s):pa(a.name,s),B=[["Who it is for",a=>t(a.who)],["Price",a=>t(a.price)],["Account",a=>t(a.account)],["Enter tokens by hand",(a,s)=>X(a,s,!0)],["Provider keys",(a,s)=>X(a,s,a.apiKeys)],["History kept",a=>t(a.historyDays?`${a.historyDays} days`:"Full")],["Saved results",a=>t(a.maxSavedResults?String(a.maxSavedResults):"Unlimited")],["Exports (JSON and CSV)",(a,s)=>X(a,s,a.exports)],["API and SDK",()=>"Preview"],["Integrations",()=>"Preview"],["Carbon credit purchase",()=>"Test"],["Seats in team list",a=>t(a.teamDashboard?typeof a.seats=="number"?a.id==="business"?`${a.seats} seats included`:String(a.seats):"Custom seats":"No team list")],["Team workspace and dashboard",(a,s)=>X(a,s,a.teamDashboard)]],V=z.map(a=>{let s=O[a],e=a===p;return`<div class="mp-row${e?" is-current":""}">
      <div class="mp-head"><span class="mp-name">${t(s.name)}${e?'<span class="mp-cur">Current</span>':""}</span><span class="mp-price">${t(s.price)}</span></div>
      ${B.filter(([c])=>c!=="Price").map(([c,v])=>`<div class="mp-field"><span class="mp-label">${t(c)}</span><span class="mp-val">${v(s,c)}</span></div>`).join("")}
    </div>`}).join(""),aa=`<section class="panel" aria-label="Plan matrix">
    <div class="panel-head"><h2 class="section-title">Compare plans</h2><span class="pill pill-optional">Prices</span></div>
    <div class="table-wrap matrix-wrap">
      <table class="table matrix-table">
        <caption class="sr-only">Compare plans</caption>
        <thead><tr><th scope="col">Feature</th>${z.map(a=>`<th scope="col" class="${a===p?"is-current":""}">${t(O[a].name)}${a===p?'<span class="sub">Current</span>':""}</th>`).join("")}</tr></thead>
        <tbody>
          ${B.map(([a,s])=>`<tr><th scope="row">${t(a)}</th>${z.map(e=>`<td class="${e===p?"is-current":""}" data-plan="${t(O[e].name)}">${s(O[e],a)}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
      <div class="matrix-phones" aria-hidden="true">${V}</div>
    </div>
  </section>`,ma=a=>{let s=r,e=O[a];if(!e)return"";let c=A=>A?"On":"Locked",v=[];return s.price!==e.price&&v.push(["Price",`${s.price} -> ${e.price}`]),s.historyDays!==e.historyDays&&v.push(["History kept",`${s.historyDays?`${s.historyDays} days`:"Full"} -> ${e.historyDays?`${e.historyDays} days`:"Full"}`]),v.push(["Saved results",`${typeof s.maxSavedResults=="number"?s.maxSavedResults:"Unlimited"} -> ${typeof e.maxSavedResults=="number"?e.maxSavedResults:"Unlimited"}`]),s.exports!==e.exports&&v.push(["Exports (JSON and CSV)",`${c(s.exports)} -> ${c(e.exports)}`]),s.apiKeys!==e.apiKeys&&v.push(["Provider keys",`${c(s.apiKeys)} -> ${c(e.apiKeys)}`]),s.teamDashboard!==e.teamDashboard&&v.push(["Team workspace and dashboard",`${c(s.teamDashboard)} -> ${c(e.teamDashboard)}`]),s.seats!==e.seats&&v.push(["Seats",`${typeof s.seats=="number"?s.seats:"Custom"} -> ${typeof e.seats=="number"?e.seats:"Custom"}`]),s.support!==e.support&&v.push(["Support",`${s.support} -> ${e.support}`]),v.map(([A,oa])=>`<tr><th scope="row">${t(A)}</th><td>${t(oa)}</td></tr>`).join("")},Aa=o.downgrade&&O[o.downgrade]&&o.downgrade!==p&&z.indexOf(o.downgrade)<F?(()=>{let a=O[o.downgrade],s=!a.exports&&r.exports?"Last export stays available for 30 days.":"";return`<section class="panel lock-box" aria-label="Downgrade preview">
      <div class="lock-head"><h2 class="section-title">Downgrade to ${t(a.name)}?</h2><span class="pill pill-optional">Before you confirm</span></div>
      <p class="hint mt8">What changes:</p>
      <div class="table-wrap mt12" tabindex="0" role="region" aria-label="Downgrade changes">
        <table class="table"><caption class="sr-only">Plan changes after downgrade</caption><thead><tr><th scope="col">Feature</th><th scope="col">Now -> After</th></tr></thead><tbody>${ma(o.downgrade)}</tbody></table>
      </div>
      <p class="hint mt8">${s}${s?" Older or over-limit data stays hidden.":""}</p>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="downgrade-confirm" data-plan="${t(o.downgrade)}">Confirm downgrade to ${t(a.name)}</button>
        <button type="button" class="btn btn-secondary" data-action="downgrade-cancel">Keep ${t(r.name)}</button>
      </div>
    </section>`})():"",ua=Da(),Pa=ua.map(a=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${t(ra(a))}</td>
      <td class="stack-pair" data-label="Order"><span class="stack-val"><span class="model-name">${t(a.id)}</span><span class="sub">${t(a.title)}</span></span></td>
      <td class="r num stack-pair" data-label="Amount"><span class="stack-val">${t(Ta(a.amountUsd))}</span></td>
      <td class="r stack-action"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${t(a.id)}">Download receipt</button></td>
    </tr>`).join(""),Ua=`<section class="panel" aria-label="Receipts">
    <div class="panel-head"><h2 class="section-title">Receipts</h2><span class="pill pill-measured">${ua.length}</span></div>
    ${ua.length===0?'<p class="hint mt8">No receipts yet.</p>':`<div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Plan and credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">Amount</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${Pa}</tbody></table></div>`}
  </section>`,ba=Ot(),ja=ga?`<section class="panel" aria-label="Last export">
    <div class="panel-head"><h2 class="section-title">Last export</h2><span class="pill pill-optional">30 day access</span></div>
    <p class="hint">Available until ${t(da(n.exportGraceUntil))}.</p>
    ${ba?`<p class="hint mt8">${t(ba.name)} · saved ${t(String(ba.at||"").slice(0,10))}</p><p class="mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="export-last">Download last export</button></p>`:'<p class="hint mt8">No export file saved before the downgrade.</p>'}
  </section>`:"",Ba=n.signedIn?`<p class="hint mt8">Signed in as ${t(n.email||"Account")}.</p>`:n.email?`<p class="hint mt8">Signed out. ${t(n.email)}. <a href="${it}">Sign in</a></p>`:'<p class="hint mt8">Browser only. No account yet.</p>',Wa=x?`<div class="mt12">
    ${w?`<p class="hint"><strong class="k-inline">Renewal canceled.</strong> ${t(r.name)} stays active until ${t(I)}.</p>
         <p class="mt8"><button type="button" class="btn btn-secondary btn-sm" data-action="resume-renewal">Resume renewal</button></p>`:`<p class="hint"><strong class="k-inline">Renewal:</strong> ${P?t(P):"not set"}.</p>`}
    <div class="row-actions mt12">
      ${w?"":'<button type="button" class="btn btn-secondary btn-sm" data-action="cancel-renewal">Cancel renewal</button>'}
      ${U?`<button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="${t(U)}">Downgrade to ${t(O[U].name)}</button>`:""}
    </div>
  </div>`:p==="trial"&&U?'<div class="row-actions mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="free">Downgrade to Free</button></div>':"",Ha=`<section class="panel" aria-label="Kleen Chat preview">
    <div class="panel-head"><h2 class="section-title">Kleen Chat</h2><span class="pill pill-optional">Preview</span></div>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="${sa("/kleen/mockup/chat/")}">Open Kleen Chat preview</a></p>
  </section>`,Fa=`${r.price}.`;return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Billing</h1>
      <p class="lead">Current plan, usage and limits.</p>
    </div>
    ${i}
    <section class="panel" aria-label="Current plan">
      <div class="panel-head"><h2 class="section-title">Current plan</h2><span class="pill pill-measured">${t(r.name)}</span></div>
      <p class="hint"><strong class="k-inline">${t(r.name)}</strong> · ${t(Fa)}</p>
      ${Ba}
      ${Wa}
      ${Aa}
    </section>
    ${ja}
    ${Ua}
    <section class="panel" aria-label="Change plan">
      <div class="panel-head"><h2 class="section-title">Change plan</h2></div>
      ${G?`<p class="hint">${t(G)}</p>`:""}
      <p class="hint plans-demo-line">Demo price · test checkout.</p>
      <div class="plan-grid mt12">${K}</div>
    </section>
    ${Ia}
    ${Ha}
    ${aa}
  </div>`}function Ht(o,n){let r=o.checkout;if(!r)return'<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Checkout</h1></div><section class="panel"><p class="hint">No checkout is open.</p><p class="mt12"><a class="btn btn-primary" href="#/billing">Go to Billing</a></p></section></div>';if(r.receiptId){let i=Nt(r.receiptId);if(i){let k=Number(i.tonnes)||0,x=i.kind==="credit"?`${Z(k,3)} ${Math.abs(k-1)<5e-4?"tonne":"tonnes"} of CO2 test order (not retired)`:`${O[i.plan||"personal"]?O[i.plan||"personal"].name:"Kleen"} plan test order`;return`<div class="stack">
        <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Test receipt</h1><p class="lead">${t(i.id)}</p></div>
        <section class="panel" aria-label="Test receipt" data-receipt="${t(i.id)}">
          <div class="panel-head"><h2 class="section-title">${t(i.title)}</h2><span class="pill pill-measured">${t(i.id)}</span></div>
          <div class="mt12">
            ${Y("Order number",t(i.id))}
            ${Y("Test amount",t(Ta(i.amountUsd)))}
            ${Y("Date",t(ra(i)))}
            ${Y("Item",t(x))}
            ${Y("Status","Test order")}
            ${i.kind==="credit"?`${Y("Reference",t(i.referenceId||ya))}${Y("Project",t(i.projectName||ya))}${Y("Registry",t(i.registryName||ya))}${Y("Retirement date",t(i.retirementDate||ya))}`:""}
            ${i.cardLast4?Y("Card",`test card ending ${t(i.cardLast4)}`):""}
          </div>
          <div class="row-actions mt12">
            <button type="button" class="btn btn-primary" data-action="download-receipt" data-id="${t(i.id)}">Download receipt</button>
            <a class="btn btn-secondary" href="#/billing">Go to Billing</a>
            ${i.kind==="credit"?'<a class="btn btn-secondary" href="#/carbon">Go to Carbon</a>':""}
          </div>
        </section>
      </div>`}}let b=r.kind==="credit",p=b?null:O[r.plan]||O.personal,h=b?Number(r.amountUsd)||0:ot[r.plan]||0,$=b?`${Z(Number(r.tonnes)||0,3)} t CO2 test order`:`${p.name} test order`,l=Number(r.tonnes)||0,y=b?`${r.portfolioName||"Carbon"} portfolio · ${Z(l,3)} ${Math.abs(l-1)<5e-4?"tonne":"tonnes"} of CO2 at $${r.pricePerTonne} per tonne.`:`$${h} per month for the ${p.name} plan.`,u=o.fields||{},f=o.checkoutError?`<p class="key-status error mt8" role="alert">${t(o.checkoutError)}${o.checkoutOffline?' <button type="button" class="btn btn-secondary btn-sm" data-action="checkout-confirm">Retry</button>':""}</p>`:"",N=b?"#/carbon":"#/billing";return`<div class="stack checkout">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Checkout</p>
      <h1>Test checkout</h1>
      <p class="lead">${t(y)}</p>
    </div>
    <section class="panel" aria-label="Test order summary">
      <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-measured">${t($)}</span></div>
      <p class="hint mt8">Test total <strong class="mono">${t(ea(h))}</strong></p>
    </section>
    <section class="panel" aria-label="Card details">
      <div class="panel-head"><h2 class="section-title">Card</h2></div>
      <p class="hint">Test card: 4242 4242 4242 4242, any future date, any 3 digits.</p>
      <div class="int-form mt12">
        <label><span class="field-label">Name on card</span><input class="input" id="co-name" data-field="co-name" type="text" autocomplete="off" value="${t(u["co-name"]||"")}"></label>
        <label><span class="field-label">Card number</span><input class="input mono" id="co-card" data-field="co-card" type="text" inputmode="numeric" autocomplete="off" placeholder="4242 4242 4242 4242" value="${t(u["co-card"]||"")}"></label>
        <label><span class="field-label">Expiry</span><input class="input mono" id="co-exp" data-field="co-exp" type="text" inputmode="numeric" autocomplete="off" placeholder="MM/YY" maxlength="5" value="${t(u["co-exp"]||"")}"></label>
        <label><span class="field-label">CVC</span><input class="input mono" id="co-cvc" data-field="co-cvc" type="text" inputmode="numeric" autocomplete="off" placeholder="123" maxlength="4" value="${t(u["co-cvc"]||"")}"></label>
      </div>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="checkout-confirm">Confirm test order · ${t(ea(h))}</button>
        <button type="button" class="btn btn-secondary" data-action="checkout-cancel">Cancel</button>
      </div>
      ${o.checkoutError?f:""}
    </section>
  </div>`}function Ft(o,n){let r=_(n),b=xa(n),p=va(n),h=r.workspace&&b&&p,$=r.workspace?null:_a(n,"workspace"),l=r.workspace?b?"":"Only an owner can rename the workspace.":"",y=$t(n),u=o.fields||{},f=u["ws-name"]!==void 0?u["ws-name"]:y,N=h&&f.trim()!==y.trim(),i=o.location||{},k=new Map;for(let g of o.areas||[])g.kind!=="anchor"&&g.countryCode&&g.country&&k.set(g.countryCode,g.country);let x=[...k.entries()].sort((g,T)=>g[1].localeCompare(T[1])),w='<option value="">No country selected</option>'+x.map(([g,T])=>`<option value="${t(g)}" ${i.country===g?"selected":""}>${t(T)}</option>`).join(""),m="";if(i.country){let g=(o.areas||[]).filter(T=>T.countryCode===i.country&&T.kind!=="anchor");g.length&&(m=`<label><span class="field-label">Area</span><select class="input" id="set-area" data-setting="region-area">
        <option value="">Default area for this country</option>
        ${g.map(T=>`<option value="${t(T.id)}" ${i.area===T.id?"selected":""}>${t(T.site)}</option>`).join("")}
      </select></label>`)}let C=i.country?x.find(([g])=>g===i.country)?.[1]||i.country:"",I=i.place||i.area&&(o.areas||[]).find(g=>g.id===i.area)?.site||C||"Not set",P=r.exports,F=wa(n),U=P?null:_a(n,"exports"),K=P?"JSON. Saved keys are left out.":F?`Last export available until ${da(n.exportGraceUntil)}.`:"",G=xa(n)&&p,j=G?"":"Only an owner can clear browser data.",M=!!(n.email||n.name||n.plan!=="free"),q=M&&xa(n)&&p,D=g=>o.settingsNote&&o.noteAt===g?`<p class="hint mt8" role="status">${t(o.settingsNote)}</p>`:"";return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Settings</h1>
      <p class="lead">Workspace, region, units and stored data.</p>
    </div>
    ${Ra(n)}
    <section class="panel" aria-label="Tour">
      <div class="panel-head"><h2 class="section-title">Tour</h2><span class="pill pill-optional">4 steps</span></div>
      <p class="hint">Name, region, first estimate and connections.</p>
      <p class="mt12"><button type="button" class="btn btn-secondary" id="show-tour-btn" data-action="show-tour">Show the tour</button></p>
    </section>
    <section class="panel" aria-label="Workspace">
      <div class="panel-head"><h2 class="section-title">Workspace</h2>${$?za($):`<span class="pill pill-optional">${t(r.name)}</span>`}</div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Workspace name</span><input class="input${h?"":" is-locked"}" id="ws-input" data-field="ws-name" data-ws-value="${t(y)}" type="text" maxlength="60" autocomplete="off" enterkeyhint="done" value="${t(f)}"${h?"":" disabled"}></label>
        <button type="button" class="btn btn-primary" data-action="save-workspace"${N?"":' hidden disabled aria-disabled="true"'}>Save name</button>
      </div>
      ${$?`<div class="row-actions mt8"><a class="btn btn-secondary btn-sm" href="#/billing">${t($.ctaLabel)}</a></div>`:""}
      ${l?`<p class="hint mt8">${l}</p>`:$?"":'<p class="hint mt8">Shown in the top bar.</p>'}
      ${D("workspace")}
    </section>
    <section class="panel" aria-label="Default region">
      <div class="panel-head"><h2 class="section-title">Default region</h2><span class="pill ${I==="Not set"?"pill-optional":"pill-measured"}">${t(I)}</span></div>
      <p class="hint">Sets the region for Results and Regions.</p>
      <div class="location-grid mt12">
        <label><span class="field-label">Country</span><select class="input" id="set-country" data-setting="region-country"${p?"":" disabled"}>${w}</select></label>
        ${m}
      </div>
      ${D("region")}
    </section>
    <section class="panel" aria-label="Units">
      <div class="panel-head"><h2 class="section-title">Display units</h2><span class="pill pill-optional">Metric</span></div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Units</span><select class="input" id="set-units" disabled aria-disabled="true"><option value="metric">Metric: kWh, L, kg CO2</option></select></label>
      </div>
      <p class="hint mt8">Wh or kWh, mL or L, g or kg.</p>
    </section>
    <section class="panel" aria-label="Export all data">
      <div class="panel-head"><h2 class="section-title">Export all data</h2>${P?'<span class="pill pill-measured">Included</span>':za(U)}</div>
      ${K?`<p class="hint">${t(K)}</p>`:""}
      <div class="row-actions mt12">
        <button type="button" class="btn btn-secondary${P?"":" is-locked"}" data-action="export-all"${P?"":' disabled aria-disabled="true"'}>Export all data (JSON)</button>
        ${U?`<a class="btn btn-secondary" href="#/billing">${F?"Open Billing":t(U.ctaLabel)}</a>`:""}
      </div>
      ${D("export")}
    </section>
    <section class="panel" aria-label="Clear browser data">
      <div class="panel-head"><h2 class="section-title">Clear browser data</h2><span class="pill pill-rejected">Cannot be undone</span></div>
      <p class="hint">Removes saved results, keys, plan, receipts, Inbox items and settings. Opens in a clean Free state.</p>
      ${G&&o.confirmClear?`<div class="confirm-row mt12"><p class="hint grow">Clear everything stored by Kleen in this browser?</p>${P?'<button type="button" class="btn btn-secondary" data-action="export-all">Export all data first (JSON)</button>':""}<button type="button" class="btn btn-danger" data-action="clear-confirm">Clear everything</button><button type="button" class="btn btn-secondary" data-action="clear-cancel">Cancel</button></div>`:`<p class="mt12"><button type="button" class="btn btn-danger" data-action="clear-ask"${G?"":' disabled aria-disabled="true"'}>Clear browser data</button></p>`}
      ${j?`<p class="hint mt8">${t(j)}</p>`:""}
    </section>
    <section class="panel" aria-label="Delete account">
      <div class="panel-head"><h2 class="section-title">Delete account</h2>${M?'<span class="pill pill-rejected">Cannot be undone</span>':'<span class="pill pill-optional">None</span>'}</div>
      ${M?`<p class="hint">Deletes ${t(n.email||"this account")} and all Kleen data in this browser. Theme choice stays.</p>
          ${q?o.confirmDelete?'<div class="confirm-row mt12"><p class="hint grow">Delete this account and all Kleen account data in this browser? This cannot be undone.</p><button type="button" class="btn btn-danger" data-action="delete-account-confirm">Delete account and data</button><button type="button" class="btn btn-secondary" data-action="delete-account-cancel">Cancel</button></div>':'<p class="mt12"><button type="button" class="btn btn-danger" data-action="delete-account-ask">Delete account</button></p>':'<p class="hint mt8">Only an owner can delete the account.</p>'}`:'<p class="hint">No account is stored in this browser.</p>'}
    </section>
  </div>`}function Kt(o){return String(o??"").replace(/\s*·\s*/g," · ").replace(/^[ \t]+/,"").replace(/·\u00a0+$/,"")}function qt(o){let n=kt(),r=n.items,b=wt(n),p=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Inbox</h1>
    <p class="lead">App notifications, newest first.</p>
  </div>`;if(!r.length)return`<div class="stack">
      ${p}
      <section class="panel empty-state walk-host" aria-label="No notifications">
        ${Et({titleId:"inbox-empty-title",title:"No notifications yet.",lede:"Inbox shows saved results, plan notes and trial reminders. Start with one request.",steps:[["Enter use","Type input and output tokens, or add a provider key."],["Choose region","Keep default routing, or pick a country."],["Compare","Read the range, then save the result for Inbox."]],ctaHtml:'<a class="btn btn-primary" href="#/">Run your first calculation</a>'})}
      </section>
    </div>`;let h=Q(),$=r.map(l=>{let y=!l.read,u=l.text;if(l.kind==="saved"&&/Saved one result|Region:|Model routing:|No region selected/.test(l.text)){let i=/^Result saved for (\d{4}-\d{2}-\d{2}) to (\d{4}-\d{2}-\d{2})$/.exec(l.title),k=i?h.find(w=>w.range&&w.range.from===i[1]&&w.range.to===i[2]&&w.result&&w.result.totals):null,x=k?ft(k.result):"";x&&(u=x)}let f="";l.action&&l.action.href?f=`<a class="linkbtn" href="${t(l.action.href)}" data-action="inbox-open-link" data-id="${t(l.id)}">${t(l.action.label)}</a>`:l.action&&l.action.action&&(f=`<button type="button" class="linkbtn" data-action="${t(l.action.action)}" data-id="${t(l.id)}">${t(l.action.label)}</button>`);let N=y?`<button type="button" class="linkbtn" data-action="inbox-read" data-id="${t(l.id)}">Mark read</button>`:'<span class="inbox-read-state">Read</span>';return`<li class="inbox-item${y?" is-unread":""}">
      <span class="inbox-ico" aria-hidden="true">${xt(l.kind)}</span>
      <div class="inbox-main">
        <div class="inbox-top">
          <h3 class="inbox-title">${t(l.title)}</h3>
          ${y?'<span class="inbox-unread"><span class="inbox-dot" aria-hidden="true"></span>Unread</span>':""}
        </div>
        <p class="inbox-text">${t(Kt(u))}</p>
        <div class="inbox-meta">
          <time datetime="${t(l.at)}">${t(St(l.at))}</time>
          <span class="inbox-actions">${f}${N}</span>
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
      ${o&&o.inboxNote?`<p class="hint inbox-note" role="status">${t(o.inboxNote)}</p>`:""}
      <ul class="inbox-list" role="list">${$}</ul>
    </section>
  </div>`}export{Ea as CARBON_PORTFOLIOS,Wt as viewBilling,Ut as viewCarbon,Ht as viewCheckout,At as viewDashboard,qt as viewInbox,Pt as viewIntegrations,Ft as viewSettings,Bt as viewTeam};
