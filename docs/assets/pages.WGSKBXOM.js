import{a as ya,b as Da,d as Nt,e as da,f as Ta}from"./chunk.G6WGUFVF.js";import{a as Rt}from"./chunk.FLQ2JNXD.js";import{B as Ct,C as Dt,D as Za,E as za,F as pa,G as Tt,H as Qa,I as Y,J as Ra,K as Oa,L as Ot,e as nt,j as lt,q as ft,r as kt,x as wt,y as xt,z as St}from"./chunk.MTY4ZHVJ.js";import"./chunk.3BHV7IKO.js";import{a as aa,c as Na,f as vt,g as _a,h as Ca,i as yt}from"./chunk.CJ6KKH6R.js";import{A as va,B as xa,C as mt,D as ut,E as bt,F as Ya,G as oa,H as Ga,I as ht,K as ra,L as $t,N as Sa,g as ot,h as X,i as L,j as fa,k as it,s as ct,t as _,u as rt,v as dt,w as pt,x as Va,y as ka,z as wa}from"./chunk.P2GXSIC2.js";import{d as gt,f as Ja}from"./chunk.4C2DYMQE.js";import{a,b as Q,d as E,g as ca,h as tt,i as qa,j as la,k as st,l as $a,p as et}from"./chunk.7UU5SSWB.js";import{a as z,b as at}from"./chunk.RRHUPC23.js";async function It(i,n,r){let h=_(n),p=st(),v=aa(),$=ra(n,v),l=i.dash||{preset:"30d",trend:"day"},y=nt(i,p),b=$a(p,-29),k=p;if(l.preset==="7d")b=$a(p,-6);else if(l.preset==="all")b="0000-01-01";else if(l.preset==="custom"){let s=lt(i,"dash","",p);b=s.from,k=s.to}let C=!1;if(h.historyDays){let s=ht(n);b<s&&(b=s,C=!0)}let c=vt($,b,k),w=Na(c),S=c.length-w.length,x=Ca(w),m=l.trend==="week"?"week":"day",D=yt(w,m),I=w.map(s=>s.day||String(s.savedAt||"").slice(0,10)).filter(et).sort(),B=l.preset==="all"&&!C&&I.length?I[0]:b,H=v.length-$.length,P=C||H>0,K=`<div class="period-row">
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
      <label><span class="field-label">From</span>${za({id:"dash-from",label:"From",error:y.fromErr,attrs:'data-dash-date="from" data-field="dash-from"',value:y.from,enter:"next"})}</label>
      <label><span class="field-label">To</span>${za({id:"dash-to",label:"To",error:y.toErr,attrs:'data-dash-date="to" data-field="dash-to"',value:y.to,enter:"done"})}</label>
    </div>`:""}
  </div>`,G=c.length===0?"":` Showing ${c.length} of ${v.length} saved ${v.length===1?"result":"results"}${h.historyDays?` from ${a(b)} to ${a(k)}`:""}.`,U=P?`<section class="panel lock-box" aria-label="Plan history limits">
        <p class="hint">${h.historyDays?`Free keeps ${h.historyDays} days of history and ${h.maxSavedResults} saved results.`:""}${G} <a href="#/billing">See plans</a></p>
      </section>`:"",A=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Dashboard</h1>
    <p class="lead">Usage from saved results${c.length?` (${a(B)} to ${a(k)})`:""}.</p>
  </div>`,q=new Date().getMonth()===11?`<section class="panel wrapped-card" aria-label="Wrapped">
        <div class="panel-head"><h2 class="section-title">Wrapped ${new Date().getFullYear()}</h2><span class="pill pill-optional">December</span></div>
        <p class="hint">Your year in saved results.</p>
        <p class="mt12"><a class="btn btn-primary" href="#/wrapped/${new Date().getFullYear()}" data-focus="open-wrapped">Open Wrapped ${new Date().getFullYear()}</a></p>
      </section>`:"";if($.length===0){let s=v.length>0,t=s?`${v.length} saved ${v.length===1?"result":"results"} outside your plan limits.${h.historyDays?` Free keeps the newest ${h.maxSavedResults} from the last ${h.historyDays} days.`:""}`:"",e=s?`${t}${i.savedNote?` ${i.savedNote}`:""}`:i.savedNote||"",o=s?`<section class="panel empty-state" aria-label="Saved results outside plan limits">
          <h2 class="panel-title">No saved results to show.</h2>
          <p class="hint mt8">${a(e)}</p>
          <p class="mt16"><a class="btn btn-primary" href="#/billing">See plans</a></p>
        </section>`:`<section class="panel empty-state" aria-label="No saved results">
          <h2 class="panel-title">No saved results yet.</h2>
          ${e?`<p class="hint mt8" role="status">${a(e)}</p>`:""}
          <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
        </section>`,f=(await Rt(r,{title:"Example estimate"})).replace(/<div class="stat-big">([^<]+)<\/div>/g,(Z,ea)=>{let na=ea.lastIndexOf(" ");return na<0?Z:`<div class="stat-big"><span class="example-num">${ea.slice(0,na)}</span> <span class="stat-unit">${ea.slice(na+1)}</span></div>`});return`<div class="stack">
      ${A}
      ${o}
      ${f}
      ${q}
    </div>`}if(c.length===0)return`<div class="stack">
      ${A}
      <section aria-label="Dashboard period">${K}</section>
      ${U}
      <section class="panel empty-state" aria-label="No saved results in period">
        <h2 class="panel-title">No saved results in this period.</h2>
        <p class="hint mt8">${$.length} saved ${$.length===1?"result":"results"} in total.</p>
        <p class="mt16"><button type="button" class="btn btn-primary" data-action="dash-period" data-value="all">Show all saved results</button></p>
      </section>
      ${q}
    </div>`;let T=x.totals,g=`<section class="panel" aria-label="Totals for the chosen period">
    <div class="panel-head"><h2 class="section-title">Totals</h2><span class="pill pill-measured">${T.count} counted</span></div>
    <div class="stats">
      ${Oa("Energy","energy",T.energy,"")}
      ${Oa("Water","water",T.water,"")}
      ${Oa("CO2","co2",T.co2,"")}
    </div>
    <p class="hint mt12">Counted: ${ca(T.tokens.total)} tokens (in ${ca(T.tokens.in)}, out ${ca(T.tokens.out)})${T.requests!=null?`, ${tt(T.requests)} measured requests`:""}.${S>0?` ${S} overlapping ${S===1?"result counts":"results count"} once.`:""} <a class="inline-link" href="${z("/kleen/mockup/method/")}">Method</a></p>
  </section>`,R=Math.max(...D.map(s=>s.energy.mid),0),d=new Map(D.map(s=>[s.key,s])),O=b,M=k;l.preset==="all"&&!C&&(O=I[0]||p,M=p);let W=[];if(m==="week"){let s=_a(O),t=_a(M),e=0;for(;s<=t&&e<3e3;)W.push(s),s=$a(s,7),e++}else{let s=O,t=0;for(;s<=M&&t<4e3;)W.push(s),s=$a(s,1),t++}let N=W.map(s=>({key:s,bucket:d.get(s)||{key:s,count:0,energy:{low:0,mid:0,high:0}}})),ia=s=>new Date(s+"T00:00:00Z"),ga=s=>{let t=ia(s);return Number.isNaN(t.getTime())?s:t.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric",timeZone:"UTC"})},Ea=s=>{let t=ia(s);return Number.isNaN(t.getTime())?s:`Week of ${t.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric",timeZone:"UTC"})}`},J=s=>{let t=ia(s);return Number.isNaN(t.getTime())?s:t.toLocaleDateString("en-US",{month:"short",day:"numeric",timeZone:"UTC"})},Ma=s=>{let t=ia(s);return Number.isNaN(t.getTime())?s:t.toLocaleDateString("en-US",{month:"short",timeZone:"UTC"})},F=N.length,ma=[];N.forEach((s,t)=>{s.bucket.count>0&&ma.push(t)});let ta=ma.length===1,j=new Set,V=new Map,sa=new Map,ua=new Set,Ia=new Set(N.map(s=>s.key.slice(0,4))).size>1;if(m==="day"&&l.preset==="all"&&F>1){let s=[],t="";N.forEach((e,o)=>{let u=e.key.slice(0,7);u!==t&&(s.push(o),t=u)}),s.forEach((e,o)=>{j.add(e),V.set(e,Ma(N[e].key)),Ia&&(o===0||N[e].key.slice(5,7)==="01")&&sa.set(e,N[e].key.slice(0,4)),s.length>12&&o%2===1&&ua.add(e)})}else if(F<=8)N.forEach((s,t)=>{j.add(t),V.set(t,J(s.key))});else{let s=Math.min(6,F);for(let t=0;t<s;t++){let e=s>1?Math.round(t*(F-1)/(s-1)):0;j.add(e),V.set(e,J(N[e].key))}}if(F===1&&(j.add(0),V.set(0,J(N[0].key))),ta){let s=ma[0];if(F===1)j.add(0),V.set(0,J(N[0].key));else if(j.has(s))V.set(s,J(N[s].key));else{let t=-1,e=1/0;j.forEach(o=>{let u=Math.abs(o-s);u<e&&(e=u,t=o)}),t>=0&&e<=Math.max(2,Math.round(F/12))&&(j.delete(t),V.delete(t),sa.delete(t),ua.delete(t)),j.add(s),V.set(s,J(N[s].key))}Ia&&sa.set(s,N[s].key.slice(0,4))}let Aa=N.map(s=>{let t=s.bucket;if(!t||!t.count)return'<div class="trend-slot" aria-hidden="true"></div>';let e=E(t.energy,"energy"),o=R>0?Math.max(2,Math.round(t.energy.mid/R*100)):2,u=m==="week"?Ea(s.key):ga(s.key),f=`${u}: ${e.mid} energy, range ${e.range}${t.count>1?`, ${t.count} saved results`:""}`;return`<div class="trend-slot"><button type="button" class="trend-bar" aria-label="${a(f)}"><span class="trend-tip"><span class="trend-tip-date">${a(u)}</span><span class="trend-tip-value">${a(e.mid)}</span></span><span class="trend-stack" style="height:${o}%">${ta?`<span class="trend-single-val">${a(e.mid)}</span>`:""}<span class="trend-fill"></span></span></button></div>`}).join(""),ba=N.map((s,t)=>{let e=["trend-tick",t===0?"is-first":"",t===F-1?"is-last":"",ua.has(t)?"is-thin":""].filter(Boolean).join(" "),o=j.has(t),u=o?`<span class="trend-tick-main">${a(V.get(t)||"")}</span>`:"",f=o&&sa.has(t)?`<span class="trend-tick-yr">${a(sa.get(t))}</span>`:"";return`<span class="${e}">${u}${f}</span>`}).join(""),Pa=D.map(s=>{let t=E(s.energy,"energy"),e=E(s.water,"water"),o=E(s.co2,"co2"),u=m==="week"?`Week of ${s.key}`:s.key;return`<tr>
      <td class="num stack-lead-a" data-label="${m==="week"?"Week starting":"Day"}">${a(u)}</td>
      <td class="r num stack-pair" data-label="Saved"><span class="stack-val">${s.count}</span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${t.mid}<span class="range">${t.rangeNum} ${t.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${e.mid}<span class="range">${e.rangeNum} ${e.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${o.mid}<span class="range">${o.rangeNum} ${o.unit}</span></span></td>
    </tr>`}).join(""),Ua=`<section class="panel trend-panel" aria-label="Trend">
    <div class="panel-head"><h2 class="section-title">Trend by ${m}</h2><span class="pill pill-estimated">Estimated</span></div>
    <div class="trend-chart" role="group" aria-label="Energy by ${m} chart">
      <span class="trend-hint" aria-hidden="true">Hover or focus a bar for the date and value.</span>
      <div class="trend-plot">
        <div class="trend-grid" style="--trend-cols:${F}">${Aa}</div>
      </div>
      <div class="trend-axis" style="--trend-cols:${F}" aria-hidden="true">${ba}</div>
    </div>
    <div class="table-wrap stack-wrap mt12">
      <table class="table stack-table">
        <caption class="sr-only">Energy trend by ${m}</caption>
        <thead><tr><th scope="col">${m==="week"?"Week starting":"Day"}</th><th scope="col" class="r">Saved</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${Pa}</tbody>
      </table>
    </div>
  </section>`,ha=x.models.slice(0,5).map(s=>{let t=E(s.energy,"energy"),e=E(s.water,"water"),o=E(s.co2,"co2");return`<tr>
      <td class="stack-lead-a" data-label="Model"><span class="model-name">${a(Ja(s.model))}</span><span class="sub">${a(gt(s.provider))}</span></td>
      <td class="r num stack-pair" data-label="Tokens"><span class="stack-val">${ca(s.tokens)}<span class="range">${qa(s.share)} of tokens</span></span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${t.mid}<span class="range">${t.rangeNum} ${t.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${e.mid}<span class="range">${e.rangeNum} ${e.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${o.mid}<span class="range">${o.rangeNum} ${o.unit}</span></span></td>
    </tr>`}).join(""),ja=`<section class="panel" aria-label="Top models">
    <div class="panel-head"><h2 class="section-title">Top models</h2><span class="pill pill-estimated">Estimated</span></div>
    ${x.models.length===0?'<p class="hint">No model rows in these saved results.</p>':`<div class="table-wrap stack-wrap">
      <table class="table stack-table">
        <caption class="sr-only">Top models by energy use</caption>
        <thead><tr><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${ha}</tbody>
      </table>
    </div>`}
  </section>`,Ba=x.regions.slice(0,5).map(s=>{let t=E(s.energy,"energy"),e=E(s.water,"water"),o=E(s.co2,"co2");return`<tr>
      <td class="stack-lead-a" data-label="Data center"><span class="model-name">${a(s.name)}</span><span class="sub">${a(s.operator)} · ${a(s.region||s.country)}</span></td>
      <td class="r num stack-pair" data-label="Token share"><span class="stack-val">${qa(s.share)}<span class="range">of tokens</span></span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${t.mid}<span class="range">${t.rangeNum} ${t.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${e.mid}<span class="range">${e.rangeNum} ${e.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${o.mid}<span class="range">${o.rangeNum} ${o.unit}</span></span></td>
    </tr>`}).join(""),Wa=`<section class="panel" aria-label="Top regions">
    <div class="panel-head"><h2 class="section-title">Top regions</h2><span class="pill pill-estimated">Likely</span></div>
    ${x.regions.length===0?'<p class="hint">No region rows in these saved results.</p>':`<div class="table-wrap stack-wrap">
      <table class="table stack-table">
        <caption class="sr-only">Top data centers by energy use</caption>
        <thead><tr><th scope="col">Data center</th><th scope="col" class="r">Token share</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${Ba}</tbody>
      </table>
    </div>`}
  </section>`,Xa=c.map(s=>{let t=s.result&&s.result.region,e=t&&t.mode==="selected"?` · Region ${a(t.name||t.code)}`:"",o=s.result&&s.result.routing||s.routing||null,u=o&&o.pair?o.pair:"",f=o&&o.line&&Dt(o).line||"",Z=u?`Period ${a(s.range.from)} to ${a(s.range.to)} · ${a(u)}`:`Period ${a(s.range.from)} to ${a(s.range.to)}${e}`,ea=f?`${Z} · ${a(f)}`:Z,na=E(s.energy,"energy"),Ha=E(s.water,"water"),Ka=E(s.co2,"co2"),Lt=(s.models||[]).map(Mt=>Ja(Mt)).join(", ")||"Unknown model",Et=i.confirmDeleteId===s.id?`<tr class="confirm-row stack-confirm">
      <td colspan="7" class="stack-span">
        <div class="confirm-row-in">
          <p class="hint grow">Delete this saved result (${a(s.range.from)} to ${a(s.range.to)})? This cannot be undone.</p>
          <div class="row-actions">
            ${ka(n,"exports")?`<button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="json" data-id="${a(s.id)}">Export first (JSON)</button><button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="csv" data-id="${a(s.id)}">Export first (CSV)</button>`:""}
            <button type="button" class="btn btn-danger btn-sm" data-action="delete-saved-confirm" data-id="${a(s.id)}">Delete</button>
            <button type="button" class="btn btn-secondary btn-sm" data-action="delete-saved-cancel">Cancel</button>
          </div>
        </div>
      </td>
    </tr>`:"";return`<tr>
      <td class="num stack-lead-a" data-label="Saved">${a(s.day||String(s.savedAt).slice(0,10))}</td>
      <td class="stack-pair" data-label="Model"><span class="stack-val"><span class="model-name">${a(Lt)}</span><span class="sub" data-saved-pair="${a(u)}"${f?` data-saved-routing="${a(f)}"`:""}>${ea}</span></span></td>
      <td class="r num stack-pair" data-label="Tokens"><span class="stack-val">${ca(s.tokens&&s.tokens.total||0)}</span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${na.mid}<span class="range">${na.rangeNum} ${na.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${Ha.mid}<span class="range">${Ha.rangeNum} ${Ha.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${Ka.mid}<span class="range">${Ka.rangeNum} ${Ka.unit}</span></span></td>
      <td class="r stack-action"><div class="row-actions"><button type="button" class="btn btn-secondary btn-sm" data-action="open-saved" data-id="${a(s.id)}">Open</button><button type="button" class="btn btn-quiet btn-sm" data-action="delete-saved-ask" data-id="${a(s.id)}">Delete</button></div></td>
    </tr>${Et}`}).join(""),Fa=`<section class="panel" aria-label="Saved results list">
    <div class="panel-head"><h2 class="section-title">Saved results</h2><span class="pill pill-measured">${c.length}</span></div>
    ${i.savedNote?`<p class="hint mt8" role="status">${a(i.savedNote)}</p>`:""}
    <div class="table-wrap stack-wrap mt12">
      <table class="table stack-table saved-table">
        <caption class="sr-only">Saved result rows</caption>
        <thead><tr><th scope="col">Saved</th><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
        <tbody>${Xa}</tbody>
      </table>
    </div>
  </section>`;return`<div class="stack">
    ${A}
    <section aria-label="Dashboard period">${K}</section>
    ${U}
    ${g}
    ${Ua}
    <div class="dash-cols">
      ${ja}
      ${Wa}
    </div>
    ${Fa}
    ${q}
  </div>`}async function At(i,n){let r=i.integrations&&i.integrations.apps||{},h=i.fields||{},p=[{id:"slack",name:"Slack",label:"Channel",def:"#ai-footprint",opts:[["daily","Daily summary"],["weekly","Weekly summary"]]},{id:"sheets",name:"Google Sheets",label:"Spreadsheet",def:"AI footprint",opts:[["save","On save"],["daily","Daily"]]},{id:"webhook",name:"Webhook",label:"Endpoint URL",def:"https://hooks.myteam.dev/kleen",opts:[["save","On save"],["daily","Daily"]]}],v=i.intTestSaved||{};return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
      <h1>Integrations</h1>
      <p class="lead"><span class="pill pill-optional">Preview</span> Slack, Google Sheets and webhook settings.</p>
    </div>
    <div class="int-list">${p.map(l=>{let y=r[l.id],b=!!(y&&y.connected),k=b?"":String(h[`int-${l.id}-target`]||""),C=!b&&k.trim()!=="",c=b?y.target:k,w=b?y.when||l.opts[0][0]:h[`int-${l.id}-when`]||l.opts[0][0],S=i.integrationSaved&&i.integrationSaved.app===l.id?i.integrationsNote:"",x=b?"saved":C?"dirty":"not saved";return`<section class="int-row" aria-label="${a(l.name)}" data-status="${x}">
        <div class="int-id">
          <h2 class="int-name">${a(l.name)}</h2><span class="int-state">${b?"Saved":C?"Unsaved changes":"Not saved"}</span>
        </div>
        <div class="int-form">
          <label><span class="field-label">${a(l.label)}</span><input class="input" id="int-${l.id}-target" data-field="int-${l.id}-target" type="${l.id==="webhook"?"url":"text"}" inputmode="${l.id==="webhook"?"url":"text"}" enterkeyhint="done" value="${a(c)}" placeholder="Example: ${a(l.def)}" autocomplete="off"${b?" disabled":""}></label>
          <label><span class="field-label">When</span><select class="input" id="int-${l.id}-when" data-field="int-${l.id}-when"${b?" disabled":""}>${l.opts.map(([m,D])=>`<option value="${m}"${w===m?" selected":""}>${D}</option>`).join("")}</select></label>
        </div>
        <div class="int-act">
          <p class="row-actions">${b?`<button type="button" class="btn btn-secondary btn-sm${v[l.id]?" btn-wrap":""}" data-action="int-test" data-id="${l.id}">${v[l.id]?"Saved to Inbox":"Save test to Inbox"}</button><button type="button" class="btn btn-quiet btn-sm" data-action="int-disconnect" data-id="${l.id}">Remove</button>`:C?`<button type="button" class="btn btn-primary btn-sm" data-action="int-connect" data-id="${l.id}">Save in browser</button>`:`<button type="button" class="btn btn-secondary btn-sm" data-action="int-connect" data-id="${l.id}" disabled aria-disabled="true">Save in browser</button>`}</p>
          ${S?`<p class="hint mt8" data-int-result role="status">${a(S)}</p>`:""}
        </div>
      </section>`}).join("")}</div>
  </div>`}var La=[["value","Value",12],["impactLite","Impact Lite",16],["impact","Impact",20]];async function Pt(i,n){let{default:r}=await import("./ledger-payments.YKKQE7UK.js"),h=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Carbon</p>
    <h1>Carbon</h1>
    <p class="lead">Test orders from saved results.</p>
  </div>`,p=ra(n,aa()),v=Na(p),l=Ca(v).totals,y=E(l.co2,"co2"),b=l.co2.mid/1e6,k=l.co2.low/1e6,C=l.co2.high/1e6,c=d=>Q(d,3),w=d=>Number(d)>0&&Number(d)<.001?"<0.001":c(d),S=(d,O)=>{let M=Number(d),W=Number(O);return W>0&&W<.001?"<0.001":`${M>0&&M<.001?"<0.001":c(M)} – ${c(W)}`},x=d=>`${Math.round(Number(d)||0).toLocaleString("en-US")} kg`,m=l.count===0?`<section class="panel empty-state" aria-label="No saved usage">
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
            <div class="stat-big">${w(b)} ${Math.abs(b-1)<5e-4?"credit":"credits"}</div>
            <div class="stat-range">Range ${S(k,C)} credits</div>
          </div>
        </div>
      </section>`,D=Da().filter(d=>d.kind==="credit"),I=D.reduce((d,O)=>d+(Number(O.tonnes)||0),0),B=D.reduce((d,O)=>d+(Number(O.amountUsd)||0),0),H=i.fields||{},P=H["cr-portfolio"]||"value",K=H["cr-tonnes"]!==void 0?H["cr-tonnes"]:"1",G=La.find(d=>d[0]===P)||La[0],U=Number(K)>0?Number(K)*G[2]:0,A=D.map(d=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${a(da(d))}</td>
      <td class="stack-pair" data-label="Order"><span class="stack-val"><span class="model-name">${a(d.id)}</span><span class="sub">${a(d.portfolioName||d.portfolio)}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${a(Q(Number(d.tonnes)||0,3))} t</span></td>
      <td class="r num stack-pair" data-label="Amount"><span class="stack-val">${a(la(Number(d.amountUsd)||0))}</span></td>
      <td class="r stack-action"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${a(d.id)}">Download receipt</button></td>
    </tr>`).join(""),q=r.filter(d=>d.status==="paid"),T=d=>Qa(d,""),g=d=>{let O=[],M=T(d.projectName),W=T(d.registryName),N=T(d.retirementDate);return M&&O.push(`Project ${M}`),W&&O.push(`Registry ${W}`),N&&O.push(`Retired ${N}`),O.join(" · ")},R=q.map(d=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${a(Tt(d.ts))}</td>
      <td class="stack-pair" data-label="Batch"><span class="stack-val"><span class="model-name">${a(d.id)}</span><span class="sub">${a(d.portfolioName||d.portfolio)}</span>${g(d)?`<span class="batch-registry-note">${a(g(d))}</span>`:""}</span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${a(x(d.paidOffKg||d.kg))}</span></td>
      <td class="stack-pair" data-label="Reference"><span class="stack-val">${a(Qa(d.referenceId))}</span></td>
    </tr>`).join("");return`<div class="stack">
    ${h}
    ${m}
    <div class="dash-cols">
      <section class="panel" aria-label="Test order">
        <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-optional">1 credit = 1 tonne CO2</span></div>
        <div class="int-form">
          <label><span class="field-label">Portfolio</span><select class="input" id="cr-portfolio" data-field="cr-portfolio">${La.map(([d,O,M])=>`<option value="${d}"${P===d?" selected":""}>${O} · $${M} per tonne</option>`).join("")}</select></label>
          <label><span class="field-label">Tonnes of CO2</span><input class="input mono" id="cr-tonnes" data-field="cr-tonnes" type="number" inputmode="decimal" enterkeyhint="done" autocomplete="off" min="0.01" step="0.01" value="${a(K)}"></label>
        </div>
        <p class="hint mt8">Test total: <strong class="mono" id="cr-total">${a(la(U))}</strong></p>
        <p class="hint mt8">Batch weights are rounded to the nearest kg; portfolio prices are assumptions.</p>
        <p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="credits-buy">Start test order</button></p>
        ${i.creditsNote?`<p class="hint mt8" role="status">${a(i.creditsNote)}</p>`:""}
      </section>
      <section class="panel" aria-label="Test receipts">
        <div class="panel-head"><h2 class="section-title">Test receipts</h2><span class="pill pill-measured">${D.length}</span></div>
        ${D.length===0?'<p class="hint">No test orders yet.</p>':`<p class="hint">Test tonnes: <strong class="mono">${a(Q(I,3))} t</strong> · ${a(la(B))}.</p><div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Carbon credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">CO2</th><th scope="col" class="r">Amount</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${A}</tbody></table></div>`}
      </section>
    </div>
    <section class="panel" aria-label="Carbon ledger">
      <div class="panel-head"><h2 class="section-title">Public ledger retired batches</h2><span class="pill pill-measured">${q.length} paid</span></div>
      ${R?`<div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Public ledger retired batches</caption><thead><tr><th scope="col">Date</th><th scope="col">Batch</th><th scope="col" class="r">CO2</th><th scope="col">Reference</th></tr></thead><tbody>${R}</tbody></table></div>`:""}
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="${z("/kleen/ledger/")}">View the public ledger</a></p>
    </section>
  </div>`}function Ut(i,n){let r=n&&Array.isArray(n.members)?n.members:[];return[{id:"self",email:i.email||"Account",role:i.role,status:"active",self:!0},...r]}function jt(i,n){let r=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Team</h1>
    <p class="lead">Members, roles and seats in this workspace.</p>
  </div>`;if(!ka(n,"teamDashboard"))return`<div class="stack">${r}
      <section class="panel lock-box" aria-label="Team is locked on Business">
        <div class="lock-head"><h2 class="section-title">Team is locked on Business</h2><span class="pill pill-optional">Locked</span></div>
        <p class="lock-line mt8">Team holds a shared member list, roles and ${L.business.seats} seats.</p>
        <p class="hint mt8">Business unlocks the team list, roles and ${L.business.seats} seats. You are on ${a(_(n).name)}.</p>
        <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">See Business plans</a></p>
      </section>
    </div>`;let h=_(n),p=Ut(n,i.team),v=Sa(n,i.team),$=h.seats,l=typeof $=="number"&&v>=$,y=p[0],b=ut(n),k=bt(n)&&va(n),C=p.map(m=>{let D=!!m.self,I;return D||!b?I=`<span class="role-tag">${a(Ya(m.role))}</span>`:I=`<select class="input input-sm" data-role-for="${a(m.id)}" aria-label="Role for ${a(m.email)}">
        <option value="owner" ${m.role==="owner"?"selected":""}>Owner</option>
        <option value="member" ${m.role==="member"?"selected":""}>Member</option>
        <option value="viewer" ${m.role==="viewer"?"selected":""}>Viewer</option>
      </select>`,`<tr>
      <td class="stack-lead-a" data-label="Person"><span class="model-name">${a(m.email)}</span>${D?'<span class="sub">You</span>':""}</td>
      <td class="stack-pair" data-label="Role"><span class="stack-val">${I}</span></td>
      <td class="stack-pair" data-label="Status"><span class="stack-val"><span class="pill ${m.status==="active"?"pill-connected":"pill-off"}">${m.status==="active"?"Active":"In team list"}</span></span></td>
      <td class="r stack-action">${!D&&b?`<button type="button" class="btn btn-quiet btn-sm" data-action="team-remove" data-id="${a(m.id)}" aria-label="Remove ${a(m.email)}">Remove</button>`:""}</td>
    </tr>`}).join(""),c=typeof $=="number"?`${v} of ${$} included ${$===1?"seat":"seats"} used.`:`${v} ${v===1?"seat":"seats"} used. Seats for ${a(h.name)} are set by custom terms.`,w=i.fields||{},S=w["team-role-select"]==="viewer"?"viewer":"member",x=va(n)?k?`<div class="invite-grid">
          <label><span class="field-label">Email</span><input class="input" id="team-email" data-field="team-email" type="email" inputmode="email" enterkeyhint="send" autocomplete="off" placeholder="name@company.com" value="${a(w["team-email"]||"")}"></label>
          <label><span class="field-label">Role</span><select class="input" id="team-role-select" data-field="team-role-select">
            <option value="member" ${S==="member"?"selected":""}>Member</option>
            <option value="viewer" ${S==="viewer"?"selected":""}>Viewer</option>
          </select></label>
          <div class="invite-act"><button type="button" class="btn btn-primary" data-action="team-invite"${l?' disabled aria-disabled="true"':""}>Add to team list</button></div>
        </div>
        ${l?`<p class="hint mt8">All included seats are in use.${typeof h.seats=="number"?" More seats are available on Enterprise.":""}</p>`:""}`:`<p class="hint">${a(oa(n)||"Only owners and members can invite.")}</p>`:`<p class="hint">${a(oa(n))}</p>`;return`<div class="stack">
    ${r}
    ${Ra(n)}
    <section class="panel" aria-label="Seats">
      <div class="panel-head"><h2 class="section-title">Seats</h2><span class="pill pill-measured">${a(h.name)}</span></div>
      <p class="hint">${c}</p>
      <div class="meter mt12" role="img" aria-label="${v} of ${typeof $=="number"?$:"custom"} seats used">
        <div class="meter-track"><span class="meter-fill" style="width:${typeof $=="number"?Math.min(100,Math.round(v/$*100)):v>0?100:0}%"></span></div>
        <div class="meter-meta"><span>${v} used</span><span>${typeof $=="number"?`${$} included`:"Custom terms"}</span></div>
      </div>
    </section>
    <section class="panel" aria-label="View as role">
      <div class="panel-head"><h2 class="section-title">Your role</h2></div>
      <div class="period-row mt12">
        <div class="seg" role="group" aria-label="View as role">
          ${["owner","member","viewer"].map(m=>`<button type="button" data-action="set-role" data-role="${m}" aria-pressed="${n.role===m}">${Ya(m)}</button>`).join("")}
        </div>
      </div>
      ${oa(n)?`<p class="hint mt8">${a(oa(n))}</p>`:""}
    </section>
    <section class="panel" aria-label="Members">
      <div class="panel-head"><h2 class="section-title">Members</h2><span class="pill pill-measured">${p.length}</span></div>
      <div class="table-wrap stack-wrap">
        <table class="table stack-table team-table">
          <caption class="sr-only">Team members</caption>
          <thead><tr><th scope="col">Email</th><th scope="col">Role</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
          <tbody>${C}</tbody>
        </table>
      </div>
      ${i.teamMemberNote?`<p class="hint mt8" role="status">${a(i.teamMemberNote)}</p>`:""}
    </section>
    <section class="panel" aria-label="Invite">
      <div class="panel-head"><h2 class="section-title">Add to team list</h2><span class="pill pill-optional">Team list</span></div>
      <div class="mt12">${x}</div>
      ${i.teamInviteNote?`<p class="hint mt8" role="status">${a(i.teamInviteNote)}</p>`:""}
    </section>
  </div>`}function Bt(i,n){let r=_(n),h=rt(n),p=ct(n),v=aa(),$=ra(n,v).length,l=Object.keys(i.keys||{}).filter(t=>i.keys[t]).length,y=Sa(n,i.team),b=mt(n),k=dt(n),C=pt(n),c=n.plan==="trial"?k?`<section class="panel lock-box" aria-label="Trial ended"><p class="hint">Trial ended ${a(Va(n))}. You are on Free.</p></section>`:`<section class="panel trial-panel" aria-label="Trial countdown"><p class="hint"><strong class="k-inline">Trial:</strong> ${C} ${C===1?"day":"days"} left, ends ${a(Va(n))}.</p></section>`:"",w=t=>at(t,"/kleen/#/billing"),S=p==="personal"||p==="business",x=!!n.canceled,m=n.renewalAt||(n.purchasedAt?n.purchasedAt+30*Ct:null),D=n.accessEnds||m,I=pa(D),B=pa(m),H=X.indexOf(p),P=p==="business"?"personal":p==="personal"||p==="trial"?"free":"",K=X.map(t=>{let e=L[t],o=p===t,u="";return o?u="":t==="trial"?u=p==="free"?n.signedIn?'<button type="button" class="btn btn-primary btn-sm" data-action="start-trial">Start 14 day trial</button>':`<a class="btn btn-primary btn-sm" href="${w("Trial")}">Start 14 day trial</a>`:'<button type="button" class="btn btn-quiet btn-sm" disabled aria-disabled="true" title="Trial is available on Free">Start 14 day trial</button>':t==="personal"?u=p==="business"?'<button type="button" class="btn btn-quiet btn-sm" data-action="downgrade-ask" data-plan="personal">Downgrade to Personal</button>':'<button type="button" class="btn btn-primary btn-sm" data-action="checkout-plan" data-plan="personal">Choose Personal</button>':t==="business"?u='<button type="button" class="btn btn-primary btn-sm" data-action="checkout-plan" data-plan="business">Choose Business</button>':t==="free"?u=n.signedIn&&H>X.indexOf("free")?'<button type="button" class="btn btn-quiet btn-sm" data-action="downgrade-ask" data-plan="free">Switch to Free</button>':"":u=`<a class="btn btn-secondary btn-sm" href="${z("/kleen/contact/")}">Contact Kleen</a>`,`<div class="plan-card${o?" is-current":""}" role="group" aria-label="${a(e.name)} plan${o?", current plan":""}">
      <span class="plan-top"><span class="plan-name">${a(e.name)}</span></span>
      <span class="plan-who">${a(e.who)}</span>
      <span class="plan-price">${a(e.price)}</span>
      <div class="plan-act">${o?'<span class="plan-current">Current</span>':u}</div>
    </div>`}).join(""),G=n.signedIn&&n.role!=="owner"?oa(n)||"Only an owner can change the plan.":"";function U(t,e,o=null,u=!1){let f=typeof o=="number";return`<div class="usage-row${f?" has-meter":""}">
      <div class="usage-top">
        <span class="usage-name">${a(t)}</span>
        ${u?'<span class="pill pill-optional">Locked</span>':""}
        ${f?`<span class="usage-meter" aria-hidden="true"><span style="width:${o}%"></span></span>`:""}
        <span class="usage-val num">${a(e)}</span>
      </div>
    </div>`}let A=r.maxSavedResults,q=typeof A=="number",T=q&&A>0?Math.min(100,Math.round($/A*100)):null,g=q?`${$} / ${A}`:`${$} / Unlimited`,R=r.historyDays?`${r.historyDays} days`:"Full history",d=typeof r.seats=="number",O=r.teamDashboard&&d&&r.seats>0?Math.min(100,Math.round(y/r.seats*100)):null,M=!r.teamDashboard,W=!r.apiKeys,N=M?fa("teamDashboard"):d?`${y} / ${r.seats}`:`${y} / Custom seats`,ia=r.apiKeys?`${l} connected`:fa("apiKeys"),ga=wa(n),Ea=!r.exports,J=r.exports?"On":ga?"Last export only":fa("exports"),Ma=`<section class="panel" aria-label="Usage against plan limits">
    <div class="panel-head"><h2 class="section-title">Usage against plan limits</h2></div>
    <div class="usage-list">
      ${U("Saved results",g,T)}
      ${U("History kept",R)}
      ${U("Seats in team list",N,O,M)}
      ${U("Provider keys",ia,null,W)}
      ${U("Exports",J,null,Ea)}
    </div>
  </section>`,F=(t,e)=>`<svg class="cmp-mark" role="img" aria-label="${a(t)}: Yes for ${a(e)}" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>`,ma=(t,e)=>`<svg class="cmp-mark is-no" role="img" aria-label="${a(t)}: No for ${a(e)}" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 6l12 12M18 6l-12 12"/></svg>`,ta=(t,e,o)=>o?F(t.name,e):ma(t.name,e),j=[["Who it is for",t=>a(t.who)],["Price",t=>a(t.price)],["Account",t=>a(t.account)],["Enter tokens by hand",(t,e)=>ta(t,e,!0)],["Provider keys",(t,e)=>ta(t,e,t.apiKeys)],["History kept",t=>a(t.historyDays?`${t.historyDays} days`:"Full")],["Saved results",t=>a(t.maxSavedResults?String(t.maxSavedResults):"Unlimited")],["Exports (JSON and CSV)",(t,e)=>ta(t,e,t.exports)],["API and SDK",()=>"Preview"],["Integrations",()=>"Preview"],["Carbon credit purchase",()=>"Test"],["Seats in team list",t=>a(t.teamDashboard?typeof t.seats=="number"?t.id==="business"?`${t.seats} seats included`:String(t.seats):"Custom seats":"No team list")],["Team workspace and dashboard",(t,e)=>ta(t,e,t.teamDashboard)]],V=X.map(t=>{let e=L[t],o=t===p;return`<div class="mp-row${o?" is-current":""}">
      <div class="mp-head"><span class="mp-name">${a(e.name)}${o?'<span class="mp-cur">Current</span>':""}</span><span class="mp-price">${a(e.price)}</span></div>
      ${j.filter(([u])=>u!=="Price").map(([u,f])=>`<div class="mp-field"><span class="mp-label">${a(u)}</span><span class="mp-val">${f(e,u)}</span></div>`).join("")}
    </div>`}).join(""),sa=`<section class="panel" aria-label="Plan matrix">
    <div class="panel-head"><h2 class="section-title">Compare plans</h2><span class="pill pill-optional">Prices</span></div>
    <div class="table-wrap matrix-wrap">
      <table class="table matrix-table">
        <caption class="sr-only">Compare plans</caption>
        <thead><tr><th scope="col">Feature</th>${X.map(t=>`<th scope="col" class="${t===p?"is-current":""}">${a(L[t].name)}${t===p?'<span class="sub">Current</span>':""}</th>`).join("")}</tr></thead>
        <tbody>
          ${j.map(([t,e])=>`<tr><th scope="row">${a(t)}</th>${X.map(o=>`<td class="${o===p?"is-current":""}" data-plan="${a(L[o].name)}">${e(L[o],t)}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
      <div class="matrix-phones" aria-hidden="true">${V}</div>
    </div>
  </section>`,ua=t=>{let e=r,o=L[t];if(!o)return"";let u=Z=>Z?"On":"Locked",f=[];return e.price!==o.price&&f.push(["Price",`${e.price} -> ${o.price}`]),e.historyDays!==o.historyDays&&f.push(["History kept",`${e.historyDays?`${e.historyDays} days`:"Full"} -> ${o.historyDays?`${o.historyDays} days`:"Full"}`]),f.push(["Saved results",`${typeof e.maxSavedResults=="number"?e.maxSavedResults:"Unlimited"} -> ${typeof o.maxSavedResults=="number"?o.maxSavedResults:"Unlimited"}`]),e.exports!==o.exports&&f.push(["Exports (JSON and CSV)",`${u(e.exports)} -> ${u(o.exports)}`]),e.apiKeys!==o.apiKeys&&f.push(["Provider keys",`${u(e.apiKeys)} -> ${u(o.apiKeys)}`]),e.teamDashboard!==o.teamDashboard&&f.push(["Team workspace and dashboard",`${u(e.teamDashboard)} -> ${u(o.teamDashboard)}`]),e.seats!==o.seats&&f.push(["Seats",`${typeof e.seats=="number"?e.seats:"Custom"} -> ${typeof o.seats=="number"?o.seats:"Custom"}`]),e.support!==o.support&&f.push(["Support",`${e.support} -> ${o.support}`]),f.map(([Z,ea])=>`<tr><th scope="row">${a(Z)}</th><td>${a(ea)}</td></tr>`).join("")},Aa=i.downgrade&&L[i.downgrade]&&i.downgrade!==p&&X.indexOf(i.downgrade)<H?(()=>{let t=L[i.downgrade],e=!t.exports&&r.exports?"Last export stays available for 30 days.":"";return`<section class="panel lock-box" aria-label="Downgrade preview">
      <div class="lock-head"><h2 class="section-title">Downgrade to ${a(t.name)}?</h2><span class="pill pill-optional">Before you confirm</span></div>
      <p class="hint mt8">What changes:</p>
      <div class="table-wrap mt12" tabindex="0" role="region" aria-label="Downgrade changes">
        <table class="table"><caption class="sr-only">Plan changes after downgrade</caption><thead><tr><th scope="col">Feature</th><th scope="col">Now -> After</th></tr></thead><tbody>${ua(i.downgrade)}</tbody></table>
      </div>
      <p class="hint mt8">${e}${e?" Older or over-limit data stays hidden.":""}</p>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="downgrade-confirm" data-plan="${a(i.downgrade)}">Confirm downgrade to ${a(t.name)}</button>
        <button type="button" class="btn btn-secondary" data-action="downgrade-cancel">Keep ${a(r.name)}</button>
      </div>
    </section>`})():"",ba=Da(),Pa=ba.map(t=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${a(da(t))}</td>
      <td class="stack-pair" data-label="Order"><span class="stack-val"><span class="model-name">${a(t.id)}</span><span class="sub">${a(t.title)}</span></span></td>
      <td class="r num stack-pair" data-label="Amount"><span class="stack-val">${a(Ta(t.amountUsd))}</span></td>
      <td class="r stack-action"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${a(t.id)}">Download receipt</button></td>
    </tr>`).join(""),Ua=`<section class="panel" aria-label="Receipts">
    <div class="panel-head"><h2 class="section-title">Receipts</h2><span class="pill pill-measured">${ba.length}</span></div>
    ${ba.length===0?'<p class="hint mt8">No receipts yet.</p>':`<div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Plan and credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">Amount</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${Pa}</tbody></table></div>`}
  </section>`,ha=Ot(),ja=ga?`<section class="panel" aria-label="Last export">
    <div class="panel-head"><h2 class="section-title">Last export</h2><span class="pill pill-optional">30 day access</span></div>
    <p class="hint">Available until ${a(pa(n.exportGraceUntil))}.</p>
    ${ha?`<p class="hint mt8">${a(ha.name)} · saved ${a(String(ha.at||"").slice(0,10))}</p><p class="mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="export-last">Download last export</button></p>`:'<p class="hint mt8">No export file saved before the downgrade.</p>'}
  </section>`:"",Ba=n.signedIn?`<p class="hint mt8">Signed in as ${a(n.email||"Account")}.</p>`:n.email?`<p class="hint mt8">Signed out. ${a(n.email)}. <a href="${it}">Sign in</a></p>`:'<p class="hint mt8">Browser only. No account yet.</p>',Wa=S?`<div class="mt12">
    ${x?`<p class="hint"><strong class="k-inline">Renewal canceled.</strong> ${a(r.name)} stays active until ${a(I)}.</p>
         <p class="mt8"><button type="button" class="btn btn-secondary btn-sm" data-action="resume-renewal">Resume renewal</button></p>`:`<p class="hint"><strong class="k-inline">Renewal:</strong> ${B?a(B):"not set"}.</p>`}
    <div class="row-actions mt12">
      ${x?"":'<button type="button" class="btn btn-secondary btn-sm" data-action="cancel-renewal">Cancel renewal</button>'}
      ${P?`<button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="${a(P)}">Downgrade to ${a(L[P].name)}</button>`:""}
    </div>
  </div>`:p==="trial"&&P?'<div class="row-actions mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="free">Downgrade to Free</button></div>':"",Fa=`<section class="panel" aria-label="Kleen Chat preview">
    <div class="panel-head"><h2 class="section-title">Kleen Chat</h2><span class="pill pill-optional">Preview</span></div>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="${(t=>z(`/signin?plan=${encodeURIComponent(t)}&return=${encodeURIComponent(z("/kleen/mockup/chat/"))}`))("Chat Plus")}">Open Kleen Chat</a></p>
  </section>`,s=`${r.price}.`;return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Billing</h1>
      <p class="lead">Current plan, usage and limits.</p>
    </div>
    ${c}
    <section class="panel" aria-label="Current plan">
      <div class="panel-head"><h2 class="section-title">Current plan</h2><span class="pill pill-measured">${a(r.name)}</span></div>
      <p class="hint"><strong class="k-inline">${a(r.name)}</strong> · ${a(s)}</p>
      ${Ba}
      ${Wa}
      ${Aa}
    </section>
    ${ja}
    ${Ua}
    <section class="panel" aria-label="Change plan">
      <div class="panel-head"><h2 class="section-title">Change plan</h2></div>
      ${G?`<p class="hint">${a(G)}</p>`:""}
      <div class="plan-grid mt12">${K}</div>
    </section>
    ${Ma}
    ${Fa}
    ${sa}
  </div>`}function Wt(i,n){let r=i.checkout;if(!r)return'<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Checkout</h1></div><section class="panel"><p class="hint">No checkout is open.</p><p class="mt12"><a class="btn btn-primary" href="#/billing">Go to Billing</a></p></section></div>';if(r.receiptId){let c=Nt(r.receiptId);if(c){let w=Number(c.tonnes)||0,S=c.kind==="credit"?`${Q(w,3)} ${Math.abs(w-1)<5e-4?"tonne":"tonnes"} of CO2 test order (not retired)`:`${L[c.plan||"personal"]?L[c.plan||"personal"].name:"Kleen"} plan test order`;return`<div class="stack">
        <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Test receipt</h1><p class="lead">${a(c.id)}</p></div>
        <section class="panel" aria-label="Test receipt" data-receipt="${a(c.id)}">
          <div class="panel-head"><h2 class="section-title">${a(c.title)}</h2><span class="pill pill-measured">${a(c.id)}</span></div>
          <div class="mt12">
            ${Y("Order number",a(c.id))}
            ${Y("Test amount",a(Ta(c.amountUsd)))}
            ${Y("Date",a(da(c)))}
            ${Y("Item",a(S))}
            ${Y("Status","Test order")}
            ${c.kind==="credit"?`${Y("Reference",a(c.referenceId||ya))}${Y("Project",a(c.projectName||ya))}${Y("Registry",a(c.registryName||ya))}${Y("Retirement date",a(c.retirementDate||ya))}`:""}
            ${c.cardLast4?Y("Card",`test card ending ${a(c.cardLast4)}`):""}
          </div>
          <div class="row-actions mt12">
            <button type="button" class="btn btn-primary" data-action="download-receipt" data-id="${a(c.id)}">Download receipt</button>
            <a class="btn btn-secondary" href="#/billing">Go to Billing</a>
            ${c.kind==="credit"?'<a class="btn btn-secondary" href="#/carbon">Go to Carbon</a>':""}
          </div>
        </section>
      </div>`}}let h=r.kind==="credit",p=h?null:L[r.plan]||L.personal,v=h?Number(r.amountUsd)||0:ot[r.plan]||0,$=h?`${Q(Number(r.tonnes)||0,3)} t CO2 test order`:`${p.name} test order`,l=Number(r.tonnes)||0,y=h?`${r.portfolioName||"Carbon"} portfolio · ${Q(l,3)} ${Math.abs(l-1)<5e-4?"tonne":"tonnes"} of CO2 at $${r.pricePerTonne} per tonne.`:`$${v} per month for the ${p.name} plan.`,b=i.fields||{},k=i.checkoutError?`<p class="key-status error mt8" role="alert">${a(i.checkoutError)}${i.checkoutOffline?' <button type="button" class="btn btn-secondary btn-sm" data-action="checkout-confirm">Retry</button>':""}</p>`:"",C=h?"#/carbon":"#/billing";return`<div class="stack checkout">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Checkout</p>
      <h1>Test checkout</h1>
      <p class="lead">${a(y)}</p>
    </div>
    <section class="panel" aria-label="Test order summary">
      <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-measured">${a($)}</span></div>
      <p class="hint mt8">Test total <strong class="mono">${a(la(v))}</strong></p>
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
        <button type="button" class="btn btn-primary" data-action="checkout-confirm">Confirm test order · ${a(la(v))}</button>
        <button type="button" class="btn btn-secondary" data-action="checkout-cancel">Cancel</button>
      </div>
      ${i.checkoutError?k:""}
    </section>
  </div>`}function Ft(i,n){let r=_(n),h=xa(n),p=va(n),v=r.workspace&&h&&p,$=r.workspace?null:Ga(n,"workspace"),l=r.workspace?h?"":"Only an owner can rename the workspace.":"",y=$t(n),b=i.fields||{},k=b["ws-name"]!==void 0?b["ws-name"]:y,C=v&&k.trim()!==y.trim(),c=i.location||{},w=new Map;for(let g of i.areas||[])g.kind!=="anchor"&&g.countryCode&&g.country&&w.set(g.countryCode,g.country);let S=[...w.entries()].sort((g,R)=>g[1].localeCompare(R[1])),x='<option value="">No country selected</option>'+S.map(([g,R])=>`<option value="${a(g)}" ${c.country===g?"selected":""}>${a(R)}</option>`).join(""),m="";if(c.country){let g=(i.areas||[]).filter(R=>R.countryCode===c.country&&R.kind!=="anchor");g.length&&(m=`<label><span class="field-label">Area</span><select class="input" id="set-area" data-setting="region-area">
        <option value="">Default area for this country</option>
        ${g.map(R=>`<option value="${a(R.id)}" ${c.area===R.id?"selected":""}>${a(R.site)}</option>`).join("")}
      </select></label>`)}let D=c.country?S.find(([g])=>g===c.country)?.[1]||c.country:"",I=c.place||c.area&&(i.areas||[]).find(g=>g.id===c.area)?.site||D||"Not set",B=r.exports,H=wa(n),P=B?null:Ga(n,"exports"),K=B?"JSON. Saved keys are left out.":H?`Last export available until ${pa(n.exportGraceUntil)}.`:"",G=xa(n)&&p,U=G?"":"Only an owner can clear browser data.",A=!!(n.email||n.name||n.plan!=="free"||n.chatPlan),q=A&&xa(n)&&p,T=g=>i.settingsNote&&i.noteAt===g?`<p class="hint mt8" role="status">${a(i.settingsNote)}</p>`:"";return`<div class="stack">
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
      <div class="panel-head"><h2 class="section-title">Workspace</h2>${$?Za($):`<span class="pill pill-optional">${a(r.name)}</span>`}</div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Workspace name</span><input class="input" id="ws-input" data-field="ws-name" data-ws-value="${a(y)}" type="text" maxlength="60" autocomplete="off" enterkeyhint="done" value="${a(k)}"${v?"":" disabled"}></label>
        <button type="button" class="btn btn-primary" data-action="save-workspace"${C?"":' hidden disabled aria-disabled="true"'}>Save name</button>
      </div>
      ${$?`<div class="row-actions mt8"><a class="btn btn-secondary btn-sm" href="#/billing">${a($.ctaLabel)}</a></div>`:""}
      ${l?`<p class="hint mt8">${l}</p>`:$?"":'<p class="hint mt8">Shown in the top bar.</p>'}
      ${T("workspace")}
    </section>
    <section class="panel" aria-label="Default region">
      <div class="panel-head"><h2 class="section-title">Default region</h2><span class="pill ${I==="Not set"?"pill-optional":"pill-measured"}">${a(I)}</span></div>
      <p class="hint">Sets the region for Results and Regions.</p>
      <div class="location-grid mt12">
        <label><span class="field-label">Country</span><select class="input" id="set-country" data-setting="region-country"${p?"":" disabled"}>${x}</select></label>
        ${m}
      </div>
      ${T("region")}
    </section>
    <section class="panel" aria-label="Units">
      <div class="panel-head"><h2 class="section-title">Display units</h2><span class="pill pill-optional">Metric</span></div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Units</span><select class="input" id="set-units" disabled aria-disabled="true"><option value="metric">Metric: kWh, L, kg CO2</option></select></label>
      </div>
      <p class="hint mt8">Wh or kWh, mL or L, g or kg.</p>
    </section>
    <section class="panel" aria-label="Export all data">
      <div class="panel-head"><h2 class="section-title">Export all data</h2>${B?'<span class="pill pill-measured">Included</span>':Za(P)}</div>
      ${K?`<p class="hint">${a(K)}</p>`:""}
      <div class="row-actions mt12">
        <button type="button" class="btn btn-secondary" data-action="export-all"${B?"":' disabled aria-disabled="true"'}>Export all data (JSON)</button>
        ${P?`<a class="btn btn-secondary" href="#/billing">${H?"Open Billing":a(P.ctaLabel)}</a>`:""}
      </div>
      ${T("export")}
    </section>
    <section class="panel" aria-label="Clear browser data">
      <div class="panel-head"><h2 class="section-title">Clear browser data</h2><span class="pill pill-rejected">Cannot be undone</span></div>
      <p class="hint">Removes saved results, keys, plan, receipts, Inbox items and settings. Opens in a clean Free state.</p>
      ${G&&i.confirmClear?`<div class="confirm-row mt12"><p class="hint grow">Clear everything stored by Kleen in this browser?</p>${B?'<button type="button" class="btn btn-secondary" data-action="export-all">Export all data first (JSON)</button>':""}<button type="button" class="btn btn-danger" data-action="clear-confirm">Clear everything</button><button type="button" class="btn btn-secondary" data-action="clear-cancel">Cancel</button></div>`:`<p class="mt12"><button type="button" class="btn btn-danger" data-action="clear-ask"${G?"":' disabled aria-disabled="true"'}>Clear browser data</button></p>`}
      ${U?`<p class="hint mt8">${a(U)}</p>`:""}
    </section>
    <section class="panel" aria-label="Delete account">
      <div class="panel-head"><h2 class="section-title">Delete account</h2>${A?'<span class="pill pill-rejected">Cannot be undone</span>':'<span class="pill pill-optional">None</span>'}</div>
      ${A?`<p class="hint">Deletes ${a(n.email||"this account")} and all Kleen data in this browser. Theme choice stays.</p>
          ${q?i.confirmDelete?'<div class="confirm-row mt12"><p class="hint grow">Delete this account and all Kleen account data in this browser? This cannot be undone.</p><button type="button" class="btn btn-danger" data-action="delete-account-confirm">Delete account and data</button><button type="button" class="btn btn-secondary" data-action="delete-account-cancel">Cancel</button></div>':'<p class="mt12"><button type="button" class="btn btn-danger" data-action="delete-account-ask">Delete account</button></p>':'<p class="hint mt8">Only an owner can delete the account.</p>'}`:'<p class="hint">No account is stored in this browser.</p>'}
    </section>
  </div>`}function Ht(i){return String(i??"").replace(/\s*·\s*/g," · ").replace(/^[ \t]+/,"").replace(/·\u00a0+$/,"")}function Kt(i){let n=kt(),r=n.items,h=wt(n),p=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Inbox</h1>
    <p class="lead">App notifications, newest first.</p>
  </div>`;if(!r.length)return`<div class="stack">
      ${p}
      <section class="panel empty-state" aria-label="No notifications">
        <h2 class="panel-title">No notifications yet.</h2>
        <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
      </section>
    </div>`;let v=aa(),$=r.map(l=>{let y=!l.read,b=l.text;if(l.kind==="saved"&&/Saved one result|Region:|Model routing:|No region selected/.test(l.text)){let c=/^Result saved for (\d{4}-\d{2}-\d{2}) to (\d{4}-\d{2}-\d{2})$/.exec(l.title),w=c?v.find(x=>x.range&&x.range.from===c[1]&&x.range.to===c[2]&&x.result&&x.result.totals):null,S=w?ft(w.result):"";S&&(b=S)}let k="";l.action&&l.action.href?k=`<a class="linkbtn" href="${a(l.action.href)}" data-action="inbox-open-link" data-id="${a(l.id)}">${a(l.action.label)}</a>`:l.action&&l.action.action&&(k=`<button type="button" class="linkbtn" data-action="${a(l.action.action)}" data-id="${a(l.id)}">${a(l.action.label)}</button>`);let C=y?`<button type="button" class="linkbtn" data-action="inbox-read" data-id="${a(l.id)}">Mark read</button>`:'<span class="inbox-read-state">Read</span>';return`<li class="inbox-item${y?" is-unread":""}">
      <span class="inbox-ico" aria-hidden="true">${xt(l.kind)}</span>
      <div class="inbox-main">
        <div class="inbox-top">
          <h3 class="inbox-title">${a(l.title)}</h3>
          ${y?'<span class="inbox-unread"><span class="inbox-dot" aria-hidden="true"></span>Unread</span>':""}
        </div>
        <p class="inbox-text">${a(Ht(b))}</p>
        <div class="inbox-meta">
          <time datetime="${a(l.at)}">${a(St(l.at))}</time>
          <span class="inbox-actions">${k}${C}</span>
        </div>
      </div>
    </li>`}).join("");return`<div class="stack">
    ${p}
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
  </div>`}export{La as CARBON_PORTFOLIOS,Bt as viewBilling,Pt as viewCarbon,Wt as viewCheckout,It as viewDashboard,Kt as viewInbox,At as viewIntegrations,Ft as viewSettings,jt as viewTeam};
