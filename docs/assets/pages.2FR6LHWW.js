import{a as q,b as Da,d as Nt,e as pa,f as Ra}from"./chunk.G6WGUFVF.js";import{a as Tt}from"./chunk.FLQ2JNXD.js";import{B as Ct,C as Dt,D as Za,E as za,F as ma,G as Rt,H as Qa,I as H,J as Ta,K as Oa,L as Ot,e as nt,j as lt,q as ft,r as kt,x as wt,y as xt,z as St}from"./chunk.5C5BGH2J.js";import"./chunk.3BHV7IKO.js";import{a as ta,c as Na,f as vt,g as _a,h as Ca,i as yt}from"./chunk.CJ6KKH6R.js";import{A as ya,B as xa,C as mt,D as ut,E as bt,F as Ya,G as ia,H as Ga,I as ht,K as da,L as $t,N as Sa,g as ot,h as aa,i as T,j as fa,k as it,s as ct,t as _,u as rt,v as dt,w as pt,x as Va,y as ka,z as wa}from"./chunk.P2GXSIC2.js";import{d as gt,f as Ja}from"./chunk.4C2DYMQE.js";import{a,b as X,d as L,g as ra,h as tt,i as qa,j as oa,k as st,l as va,p as et}from"./chunk.7UU5SSWB.js";import{a as Q,b as at}from"./chunk.RRHUPC23.js";async function Mt(o,n,d){let h=_(n),p=st(),v=ta(),$=da(n,v),l=o.dash||{preset:"30d",trend:"day"},y=nt(o,p),b=va(p,-29),w=p;if(l.preset==="7d")b=va(p,-6);else if(l.preset==="all")b="0000-01-01";else if(l.preset==="custom"){let s=lt(o,"dash","",p);b=s.from,w=s.to}let N=!1;if(h.historyDays){let s=ht(n);b<s&&(b=s,N=!0)}let r=vt($,b,w),x=Na(r),f=r.length-x.length,S=Ca(x),m=l.trend==="week"?"week":"day",R=yt(x,m),I=x.map(s=>s.day||String(s.savedAt||"").slice(0,10)).filter(et).sort(),P=l.preset==="all"&&!N&&I.length?I[0]:b,V=v.length-$.length,j=N||V>0,Y=`<div class="period-row">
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
  </div>`,A=r.length===0?"":` Showing ${r.length} of ${v.length} saved ${v.length===1?"result":"results"}${h.historyDays?` from ${a(b)} to ${a(w)}`:""}.`,M=j?`<section class="panel lock-box" aria-label="Plan history limits">
        <p class="hint">${h.historyDays?`Free keeps ${h.historyDays} days of history and ${h.maxSavedResults} saved results.`:""}${A} <a href="#/billing">See plans</a></p>
      </section>`:"",O=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Dashboard</h1>
    <p class="lead">Usage from saved results${r.length?` (${a(P)} to ${a(w)})`:""}.</p>
  </div>`,W=new Date().getMonth()===11?`<section class="panel wrapped-card" aria-label="Wrapped">
        <div class="panel-head"><h2 class="section-title">Wrapped ${new Date().getFullYear()}</h2><span class="pill pill-optional">December</span></div>
        <p class="hint">Your year in saved results.</p>
        <p class="mt12"><a class="btn btn-primary" href="#/wrapped/${new Date().getFullYear()}" data-focus="open-wrapped">Open Wrapped ${new Date().getFullYear()}</a></p>
      </section>`:"";if($.length===0){let s=v.length>0,t=s?`${v.length} saved ${v.length===1?"result":"results"} outside your plan limits.${h.historyDays?` Free keeps the newest ${h.maxSavedResults} from the last ${h.historyDays} days.`:""}`:"",e=s?`${t}${o.savedNote?` ${o.savedNote}`:""}`:o.savedNote||"",i=s?`<section class="panel empty-state" aria-label="Saved results outside plan limits">
          <h2 class="panel-title">No saved results to show.</h2>
          <p class="hint mt8">${a(e)}</p>
          <p class="mt16"><a class="btn btn-primary" href="#/billing">See plans</a></p>
        </section>`:`<section class="panel empty-state" aria-label="No saved results">
          <h2 class="panel-title">No saved results yet.</h2>
          ${e?`<p class="hint mt8" role="status">${a(e)}</p>`:""}
          <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
        </section>`,k=(await Tt(d,{title:"Example estimate"})).replace(/<div class="stat-big">([^<]+)<\/div>/g,(z,na)=>{let la=na.lastIndexOf(" ");return la<0?z:`<div class="stat-big"><span class="example-num">${na.slice(0,la)}</span> <span class="stat-unit">${na.slice(la+1)}</span></div>`});return`<div class="stack">
      ${O}
      ${i}
      ${k}
      ${W}
    </div>`}if(r.length===0)return`<div class="stack">
      ${O}
      <section aria-label="Dashboard period">${Y}</section>
      ${M}
      <section class="panel empty-state" aria-label="No saved results in period">
        <h2 class="panel-title">No saved results in this period.</h2>
        <p class="hint mt8">${$.length} saved ${$.length===1?"result":"results"} in total.</p>
        <p class="mt16"><button type="button" class="btn btn-primary" data-action="dash-period" data-value="all">Show all saved results</button></p>
      </section>
      ${W}
    </div>`;let C=S.totals,g=`<section class="panel" aria-label="Totals for the chosen period">
    <div class="panel-head"><h2 class="section-title">Totals</h2><span class="pill pill-measured">${C.count} counted</span></div>
    <div class="stats">
      ${Oa("Energy","energy",C.energy,"")}
      ${Oa("Water","water",C.water,"")}
      ${Oa("CO2","co2",C.co2,"")}
    </div>
    <p class="hint mt12">Counted: ${ra(C.tokens.total)} tokens (in ${ra(C.tokens.in)}, out ${ra(C.tokens.out)})${C.requests!=null?`, ${tt(C.requests)} measured requests`:""}.${f>0?` ${f} overlapping ${f===1?"result counts":"results count"} once.`:""} <a class="inline-link" href="${Q("/kleen/mockup/method/")}">Method</a></p>
  </section>`,c=Math.max(...R.map(s=>s.energy.mid),0),E=new Map(R.map(s=>[s.key,s])),K=b,G=w;l.preset==="all"&&!N&&(K=I[0]||p,G=p);let J=[];if(m==="week"){let s=_a(K),t=_a(G),e=0;for(;s<=t&&e<3e3;)J.push(s),s=va(s,7),e++}else{let s=K,t=0;for(;s<=G&&t<4e3;)J.push(s),s=va(s,1),t++}let D=J.map(s=>({key:s,bucket:E.get(s)||{key:s,count:0,energy:{low:0,mid:0,high:0}}})),ca=s=>new Date(s+"T00:00:00Z"),ga=s=>{let t=ca(s);return Number.isNaN(t.getTime())?s:t.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric",timeZone:"UTC"})},La=s=>{let t=ca(s);return Number.isNaN(t.getTime())?s:`Week of ${t.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric",timeZone:"UTC"})}`},Z=s=>{let t=ca(s);return Number.isNaN(t.getTime())?s:t.toLocaleDateString("en-US",{month:"short",day:"numeric",timeZone:"UTC"})},Ia=s=>{let t=ca(s);return Number.isNaN(t.getTime())?s:t.toLocaleDateString("en-US",{month:"short",timeZone:"UTC"})},B=D.length,ua=[];D.forEach((s,t)=>{s.bucket.count>0&&ua.push(t)});let sa=ua.length===1,U=new Set,F=new Map,ea=new Map,ba=new Set,Ma=new Set(D.map(s=>s.key.slice(0,4))).size>1;if(m==="day"&&l.preset==="all"&&B>1){let s=[],t="";D.forEach((e,i)=>{let u=e.key.slice(0,7);u!==t&&(s.push(i),t=u)}),s.forEach((e,i)=>{U.add(e),F.set(e,Ia(D[e].key)),Ma&&(i===0||D[e].key.slice(5,7)==="01")&&ea.set(e,D[e].key.slice(0,4)),s.length>12&&i%2===1&&ba.add(e)})}else if(B<=8)D.forEach((s,t)=>{U.add(t),F.set(t,Z(s.key))});else{let s=Math.min(6,B);for(let t=0;t<s;t++){let e=s>1?Math.round(t*(B-1)/(s-1)):0;U.add(e),F.set(e,Z(D[e].key))}}if(B===1&&(U.add(0),F.set(0,Z(D[0].key))),sa){let s=ua[0];if(B===1)U.add(0),F.set(0,Z(D[0].key));else if(U.has(s))F.set(s,Z(D[s].key));else{let t=-1,e=1/0;U.forEach(i=>{let u=Math.abs(i-s);u<e&&(e=u,t=i)}),t>=0&&e<=Math.max(2,Math.round(B/12))&&(U.delete(t),F.delete(t),ea.delete(t),ba.delete(t)),U.add(s),F.set(s,Z(D[s].key))}Ma&&ea.set(s,D[s].key.slice(0,4))}let Pa=D.map(s=>{let t=s.bucket;if(!t||!t.count)return'<div class="trend-slot" aria-hidden="true"></div>';let e=L(t.energy,"energy"),i=c>0?Math.max(2,Math.round(t.energy.mid/c*100)):2,u=m==="week"?La(s.key):ga(s.key),k=`${u}: ${e.mid} energy, range ${e.range}${t.count>1?`, ${t.count} saved results`:""}`;return`<div class="trend-slot"><button type="button" class="trend-bar" aria-label="${a(k)}"><span class="trend-tip"><span class="trend-tip-date">${a(u)}</span><span class="trend-tip-value">${a(e.mid)}</span></span><span class="trend-stack" style="height:${i}%">${sa?`<span class="trend-single-val">${a(e.mid)}</span>`:""}<span class="trend-fill"></span></span></button></div>`}).join(""),ha=D.map((s,t)=>{let e=["trend-tick",t===0?"is-first":"",t===B-1?"is-last":"",ba.has(t)?"is-thin":""].filter(Boolean).join(" "),i=U.has(t),u=i?`<span class="trend-tick-main">${a(F.get(t)||"")}</span>`:"",k=i&&ea.has(t)?`<span class="trend-tick-yr">${a(ea.get(t))}</span>`:"";return`<span class="${e}">${u}${k}</span>`}).join(""),Aa=R.map(s=>{let t=L(s.energy,"energy"),e=L(s.water,"water"),i=L(s.co2,"co2"),u=m==="week"?`Week of ${s.key}`:s.key;return`<tr>
      <td class="num stack-lead-a" data-label="${m==="week"?"Week starting":"Day"}">${a(u)}</td>
      <td class="r num stack-pair" data-label="Saved"><span class="stack-val">${s.count}</span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${t.mid}<span class="range">${t.rangeNum} ${t.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${e.mid}<span class="range">${e.rangeNum} ${e.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${i.mid}<span class="range">${i.rangeNum} ${i.unit}</span></span></td>
    </tr>`}).join(""),Ua=`<section class="panel trend-panel" aria-label="Trend">
    <div class="panel-head"><h2 class="section-title">Trend by ${m}</h2><span class="pill pill-estimated">Estimated</span></div>
    <div class="trend-chart" role="group" aria-label="Energy by ${m} chart">
      <span class="trend-hint" aria-hidden="true">Hover or focus a bar for the date and value.</span>
      <div class="trend-plot">
        <div class="trend-grid" style="--trend-cols:${B}">${Pa}</div>
      </div>
      <div class="trend-axis" style="--trend-cols:${B}" aria-hidden="true">${ha}</div>
    </div>
    <div class="table-wrap stack-wrap mt12">
      <table class="table stack-table">
        <caption class="sr-only">Energy trend by ${m}</caption>
        <thead><tr><th scope="col">${m==="week"?"Week starting":"Day"}</th><th scope="col" class="r">Saved</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${Aa}</tbody>
      </table>
    </div>
  </section>`,$a=S.models.slice(0,5).map(s=>{let t=L(s.energy,"energy"),e=L(s.water,"water"),i=L(s.co2,"co2");return`<tr>
      <td class="stack-lead-a" data-label="Model"><span class="model-name">${a(Ja(s.model))}</span><span class="sub">${a(gt(s.provider))}</span></td>
      <td class="r num stack-pair" data-label="Tokens"><span class="stack-val">${ra(s.tokens)}<span class="range">${qa(s.share)} of tokens</span></span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${t.mid}<span class="range">${t.rangeNum} ${t.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${e.mid}<span class="range">${e.rangeNum} ${e.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${i.mid}<span class="range">${i.rangeNum} ${i.unit}</span></span></td>
    </tr>`}).join(""),ja=`<section class="panel" aria-label="Top models">
    <div class="panel-head"><h2 class="section-title">Top models</h2><span class="pill pill-estimated">Estimated</span></div>
    ${S.models.length===0?'<p class="hint">No model rows in these saved results.</p>':`<div class="table-wrap stack-wrap">
      <table class="table stack-table">
        <caption class="sr-only">Top models by energy use</caption>
        <thead><tr><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${$a}</tbody>
      </table>
    </div>`}
  </section>`,Ba=S.regions.slice(0,5).map(s=>{let t=L(s.energy,"energy"),e=L(s.water,"water"),i=L(s.co2,"co2");return`<tr>
      <td class="stack-lead-a" data-label="Data center"><span class="model-name">${a(s.name)}</span><span class="sub">${a(s.operator)} · ${a(s.region||s.country)}</span></td>
      <td class="r num stack-pair" data-label="Token share"><span class="stack-val">${qa(s.share)}<span class="range">of tokens</span></span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${t.mid}<span class="range">${t.rangeNum} ${t.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${e.mid}<span class="range">${e.rangeNum} ${e.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${i.mid}<span class="range">${i.rangeNum} ${i.unit}</span></span></td>
    </tr>`}).join(""),Wa=`<section class="panel" aria-label="Top regions">
    <div class="panel-head"><h2 class="section-title">Top regions</h2><span class="pill pill-estimated">Likely</span></div>
    ${S.regions.length===0?'<p class="hint">No region rows in these saved results.</p>':`<div class="table-wrap stack-wrap">
      <table class="table stack-table">
        <caption class="sr-only">Top data centers by energy use</caption>
        <thead><tr><th scope="col">Data center</th><th scope="col" class="r">Token share</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${Ba}</tbody>
      </table>
    </div>`}
  </section>`,Xa=r.map(s=>{let t=s.result&&s.result.region,e=t&&t.mode==="selected"?` · Region ${a(t.name||t.code)}`:"",i=s.result&&s.result.routing||s.routing||null,u=i&&i.pair?i.pair:"",k=i&&i.line&&Dt(i).line||"",z=u?`Period ${a(s.range.from)} to ${a(s.range.to)} · ${a(u)}`:`Period ${a(s.range.from)} to ${a(s.range.to)}${e}`,na=k?`${z} · ${a(k)}`:z,la=L(s.energy,"energy"),Ha=L(s.water,"water"),Ka=L(s.co2,"co2"),Et=(s.models||[]).map(It=>Ja(It)).join(", ")||"Unknown model",Lt=o.confirmDeleteId===s.id?`<tr class="confirm-row stack-confirm">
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
      <td class="stack-pair" data-label="Model"><span class="stack-val"><span class="model-name">${a(Et)}</span><span class="sub" data-saved-pair="${a(u)}"${k?` data-saved-routing="${a(k)}"`:""}>${na}</span></span></td>
      <td class="r num stack-pair" data-label="Tokens"><span class="stack-val">${ra(s.tokens&&s.tokens.total||0)}</span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${la.mid}<span class="range">${la.rangeNum} ${la.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${Ha.mid}<span class="range">${Ha.rangeNum} ${Ha.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${Ka.mid}<span class="range">${Ka.rangeNum} ${Ka.unit}</span></span></td>
      <td class="r stack-action"><div class="row-actions"><button type="button" class="btn btn-secondary btn-sm" data-action="open-saved" data-id="${a(s.id)}">Open</button><button type="button" class="btn btn-quiet btn-sm" data-action="delete-saved-ask" data-id="${a(s.id)}">Delete</button></div></td>
    </tr>${Lt}`}).join(""),Fa=`<section class="panel" aria-label="Saved results list">
    <div class="panel-head"><h2 class="section-title">Saved results</h2><span class="pill pill-measured">${r.length}</span></div>
    ${o.savedNote?`<p class="hint mt8" role="status">${a(o.savedNote)}</p>`:""}
    <div class="table-wrap stack-wrap mt12">
      <table class="table stack-table saved-table">
        <caption class="sr-only">Saved result rows</caption>
        <thead><tr><th scope="col">Saved</th><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
        <tbody>${Xa}</tbody>
      </table>
    </div>
  </section>`;return`<div class="stack">
    ${O}
    <section aria-label="Dashboard period">${Y}</section>
    ${M}
    ${g}
    ${Ua}
    <div class="dash-cols">
      ${ja}
      ${Wa}
    </div>
    ${Fa}
    ${W}
  </div>`}async function Pt(o,n){let d=o.integrations&&o.integrations.apps||{},h=o.fields||{},p=[{id:"slack",name:"Slack",label:"Channel",def:"#ai-footprint",opts:[["daily","Daily summary"],["weekly","Weekly summary"]]},{id:"sheets",name:"Google Sheets",label:"Spreadsheet",def:"AI footprint",opts:[["save","On save"],["daily","Daily"]]},{id:"webhook",name:"Webhook",label:"Endpoint URL",def:"https://hooks.myteam.dev/kleen",opts:[["save","On save"],["daily","Daily"]]}],v=o.intTestSaved||{};return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
      <h1>Integrations</h1>
      <p class="lead"><span class="pill pill-optional">Preview</span> Slack, Google Sheets and webhook settings.</p>
    </div>
    <div class="int-list">${p.map(l=>{let y=d[l.id],b=!!(y&&y.connected),w=b?"":String(h[`int-${l.id}-target`]||""),N=!b&&w.trim()!=="",r=b?y.target:w,x=b?y.when||l.opts[0][0]:h[`int-${l.id}-when`]||l.opts[0][0],f=o.integrationSaved&&o.integrationSaved.app===l.id?o.integrationsNote:"",S=b?"saved":N?"dirty":"not saved";return`<section class="int-row" aria-label="${a(l.name)}" data-status="${S}">
        <div class="int-id">
          <h2 class="int-name">${a(l.name)}</h2><span class="int-state">${b?"Saved":N?"Unsaved changes":"Not saved"}</span>
        </div>
        <div class="int-form">
          <label><span class="field-label">${a(l.label)}</span><input class="input" id="int-${l.id}-target" data-field="int-${l.id}-target" type="${l.id==="webhook"?"url":"text"}" inputmode="${l.id==="webhook"?"url":"text"}" enterkeyhint="done" value="${a(r)}" placeholder="Example: ${a(l.def)}" autocomplete="off"${b?" disabled":""}></label>
          <label><span class="field-label">When</span><select class="input" id="int-${l.id}-when" data-field="int-${l.id}-when"${b?" disabled":""}>${l.opts.map(([m,R])=>`<option value="${m}"${x===m?" selected":""}>${R}</option>`).join("")}</select></label>
        </div>
        <div class="int-act">
          <p class="row-actions">${b?`<button type="button" class="btn btn-secondary btn-sm${v[l.id]?" btn-wrap":""}" data-action="int-test" data-id="${l.id}">${v[l.id]?"Saved to Inbox":"Save test to Inbox"}</button><button type="button" class="btn btn-quiet btn-sm" data-action="int-disconnect" data-id="${l.id}">Remove</button>`:N?`<button type="button" class="btn btn-primary btn-sm" data-action="int-connect" data-id="${l.id}">Save in browser</button>`:`<button type="button" class="btn btn-secondary btn-sm" data-action="int-connect" data-id="${l.id}" disabled aria-disabled="true">Save in browser</button>`}</p>
          ${f?`<p class="hint mt8" data-int-result role="status">${a(f)}</p>`:""}
        </div>
      </section>`}).join("")}</div>
  </div>`}var Ea=[["value","Value",12],["impactLite","Impact Lite",16],["impact","Impact",20]];async function At(o,n){let{default:d}=await import("./ledger-payments.YKKQE7UK.js"),h=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Carbon</p>
    <h1>Carbon</h1>
    <p class="lead"><span class="pill pill-optional">Test</span> Test orders from saved results.</p>
  </div>`,p=da(n,ta()),v=Na(p),l=Ca(v).totals,y=L(l.co2,"co2"),b=l.co2.mid/1e6,w=l.co2.low/1e6,N=l.co2.high/1e6,r=c=>X(c,3),x=l.count===0?`<section class="panel empty-state" aria-label="No saved usage">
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
            <div class="stat-big">${r(b)} ${Math.abs(b-1)<5e-4?"credit":"credits"}</div>
            <div class="stat-range">Range ${r(w)} – ${r(N)} credits</div>
          </div>
        </div>
      </section>`,f=Da().filter(c=>c.kind==="credit"),S=f.reduce((c,E)=>c+(Number(E.tonnes)||0),0),m=f.reduce((c,E)=>c+(Number(E.amountUsd)||0),0),R=o.fields||{},I=R["cr-portfolio"]||"value",P=R["cr-tonnes"]!==void 0?R["cr-tonnes"]:"1",V=Ea.find(c=>c[0]===I)||Ea[0],j=Number(P)>0?Number(P)*V[2]:0,Y=f.map(c=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${a(pa(c))}</td>
      <td class="stack-pair" data-label="Order"><span class="stack-val"><span class="model-name">${a(c.id)}</span><span class="sub">${a(c.portfolioName||c.portfolio)}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${a(X(Number(c.tonnes)||0,3))} t</span></td>
      <td class="r num stack-pair" data-label="Amount"><span class="stack-val">${a(oa(Number(c.amountUsd)||0))}</span></td>
      <td class="stack-pair" data-label="Reference"><span class="stack-val">${a(c.referenceId||q)}</span></td>
      <td class="stack-pair" data-label="Project"><span class="stack-val">${a(c.projectName||q)}</span></td>
      <td class="stack-pair" data-label="Registry"><span class="stack-val">${a(c.registryName||q)}</span></td>
      <td class="stack-pair" data-label="Retirement date"><span class="stack-val">${a(c.retirementDate||q)}</span></td>
      <td class="r stack-action"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${a(c.id)}">Download receipt</button></td>
    </tr>`).join(""),A=d.filter(c=>c.status==="paid"),M=c=>Qa(c,""),O="Registry details not published",W=c=>{let E=[],K=M(c.projectName),G=M(c.registryName),J=M(c.retirementDate);return K&&E.push(`Project ${K}`),G&&E.push(`Registry ${G}`),J&&E.push(`Retired ${J}`),E.length?E.join(" · "):O},C=A.length>0&&A.every(c=>W(c)===O),g=A.map(c=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${a(Rt(c.ts))}</td>
      <td class="stack-pair" data-label="Batch"><span class="stack-val"><span class="model-name">${a(c.id)}</span><span class="sub">${a(c.portfolioName||c.portfolio)}</span>${C?"":`<span class="batch-registry-note">${a(W(c))}</span>`}</span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${a(Number(c.paidOffKg||c.kg||0).toLocaleString("en-US",{maximumFractionDigits:4}))} kg</span></td>
      <td class="stack-pair" data-label="Reference"><span class="stack-val">${a(Qa(c.referenceId))}</span></td>
    </tr>`).join("");return`<div class="stack">
    ${h}
    ${x}
    <div class="dash-cols">
      <section class="panel" aria-label="Test order">
        <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-optional">1 credit = 1 tonne CO2</span></div>
        <div class="int-form">
          <label><span class="field-label">Portfolio</span><select class="input" id="cr-portfolio" data-field="cr-portfolio">${Ea.map(([c,E,K])=>`<option value="${c}"${I===c?" selected":""}>${E} · $${K} per tonne</option>`).join("")}</select></label>
          <label><span class="field-label">Tonnes of CO2</span><input class="input mono" id="cr-tonnes" data-field="cr-tonnes" type="number" inputmode="decimal" enterkeyhint="done" autocomplete="off" min="0.01" step="0.01" value="${a(P)}"></label>
        </div>
        <p class="hint mt8">Test total: <strong class="mono" id="cr-total">${a(oa(j))}</strong></p>
        <p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="credits-buy">Start test order</button></p>
        ${o.creditsNote?`<p class="hint mt8" role="status">${a(o.creditsNote)}</p>`:""}
      </section>
      <section class="panel" aria-label="Test receipts">
        <div class="panel-head"><h2 class="section-title">Test receipts</h2><span class="pill pill-measured">${f.length}</span></div>
        ${f.length===0?'<p class="hint">No test orders yet.</p>':`<p class="hint">Test tonnes: <strong class="mono">${a(X(S,3))} t</strong> · ${a(oa(m))}.</p><div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Carbon credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">CO2</th><th scope="col" class="r">Amount</th><th scope="col">Reference</th><th scope="col">Project</th><th scope="col">Registry</th><th scope="col">Retirement date</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${Y}</tbody></table></div>`}
      </section>
    </div>
    <section class="panel" aria-label="Carbon ledger">
      <div class="panel-head"><h2 class="section-title">Public ledger retired batches</h2><span class="pill pill-measured">${A.length} paid</span></div>
      ${C?`<p class="hint mt8 batch-registry-section-note">${a(O)}</p>`:""}
      ${g?`<div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Public ledger retired batches</caption><thead><tr><th scope="col">Date</th><th scope="col">Batch</th><th scope="col" class="r">CO2</th><th scope="col">Reference</th></tr></thead><tbody>${g}</tbody></table></div>`:""}
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="${Q("/kleen/ledger/")}">View the public ledger</a></p>
    </section>
  </div>`}function Ut(o,n){let d=n&&Array.isArray(n.members)?n.members:[];return[{id:"self",email:o.email||"Account",role:o.role,status:"active",self:!0},...d]}function jt(o,n){let d=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Team</h1>
    <p class="lead">Members, roles and seats in this workspace.</p>
  </div>`;if(!ka(n,"teamDashboard"))return`<div class="stack">${d}
      <section class="panel lock-box" aria-label="Team is on Business">
        <div class="lock-head"><h2 class="section-title">Team is on Business</h2><span class="pill pill-optional">Locked</span></div>
        <p class="lock-line mt8">Team list, roles and ${T.business.seats} seats.</p>
        <p class="hint mt8">You are on ${a(_(n).name)}.</p>
        <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">See Business plans</a></p>
      </section>
    </div>`;let h=_(n),p=Ut(n,o.team),v=Sa(n,o.team),$=h.seats,l=typeof $=="number"&&v>=$,y=p[0],b=ut(n),w=bt(n)&&ya(n),N=p.map(m=>{let R=!!m.self,I;return R||!b?I=`<span class="role-tag">${a(Ya(m.role))}</span>`:I=`<select class="input input-sm" data-role-for="${a(m.id)}" aria-label="Role for ${a(m.email)}">
        <option value="owner" ${m.role==="owner"?"selected":""}>Owner</option>
        <option value="member" ${m.role==="member"?"selected":""}>Member</option>
        <option value="viewer" ${m.role==="viewer"?"selected":""}>Viewer</option>
      </select>`,`<tr>
      <td class="stack-lead-a" data-label="Person"><span class="model-name">${a(m.email)}</span>${R?'<span class="sub">You</span>':""}</td>
      <td class="stack-pair" data-label="Role"><span class="stack-val">${I}</span></td>
      <td class="stack-pair" data-label="Status"><span class="stack-val"><span class="pill ${m.status==="active"?"pill-connected":"pill-off"}">${m.status==="active"?"Active":"In team list"}</span></span></td>
      <td class="r stack-action">${!R&&b?`<button type="button" class="btn btn-quiet btn-sm" data-action="team-remove" data-id="${a(m.id)}" aria-label="Remove ${a(m.email)}">Remove</button>`:""}</td>
    </tr>`}).join(""),r=typeof $=="number"?`${v} of ${$} included ${$===1?"seat":"seats"} used.`:`${v} ${v===1?"seat":"seats"} used. Seats for ${a(h.name)} are set by custom terms.`,x=o.fields||{},f=x["team-role-select"]==="viewer"?"viewer":"member",S=ya(n)?w?`<div class="invite-grid">
          <label><span class="field-label">Email</span><input class="input" id="team-email" data-field="team-email" type="email" inputmode="email" enterkeyhint="send" autocomplete="off" placeholder="name@company.com" value="${a(x["team-email"]||"")}"></label>
          <label><span class="field-label">Role</span><select class="input" id="team-role-select" data-field="team-role-select">
            <option value="member" ${f==="member"?"selected":""}>Member</option>
            <option value="viewer" ${f==="viewer"?"selected":""}>Viewer</option>
          </select></label>
          <div class="invite-act"><button type="button" class="btn btn-primary" data-action="team-invite"${l?' disabled aria-disabled="true"':""}>Add to team list</button></div>
        </div>
        ${l?`<p class="hint mt8">All included seats are in use.${typeof h.seats=="number"?" More seats are available on Enterprise.":""}</p>`:""}`:`<p class="hint">${a(ia(n)||"Only owners and members can invite.")}</p>`:`<p class="hint">${a(ia(n))}</p>`;return`<div class="stack">
    ${d}
    ${Ta(n)}
    <section class="panel" aria-label="Seats">
      <div class="panel-head"><h2 class="section-title">Seats</h2><span class="pill pill-measured">${a(h.name)}</span></div>
      <p class="hint">${r}</p>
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
      ${ia(n)?`<p class="hint mt8">${a(ia(n))}</p>`:""}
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
      ${o.teamMemberNote?`<p class="hint mt8" role="status">${a(o.teamMemberNote)}</p>`:""}
    </section>
    <section class="panel" aria-label="Invite">
      <div class="panel-head"><h2 class="section-title">Add to team list</h2><span class="pill pill-optional">Team list</span></div>
      <div class="mt12">${S}</div>
      ${o.teamInviteNote?`<p class="hint mt8" role="status">${a(o.teamInviteNote)}</p>`:""}
    </section>
  </div>`}function Bt(o,n){let d=_(n),h=rt(n),p=ct(n),v=ta(),$=da(n,v).length,l=Object.keys(o.keys||{}).filter(t=>o.keys[t]).length,y=Sa(n,o.team),b=mt(n),w=dt(n),N=pt(n),r=n.plan==="trial"?w?`<section class="panel lock-box" aria-label="Trial ended"><p class="hint">Trial ended ${a(Va(n))}. You are on Free.</p></section>`:`<section class="panel trial-panel" aria-label="Trial countdown"><p class="hint"><strong class="k-inline">Trial:</strong> ${N} ${N===1?"day":"days"} left, ends ${a(Va(n))}.</p></section>`:"",x=t=>at(t,"/kleen/#/billing"),f=p==="personal"||p==="business",S=!!n.canceled,m=n.renewalAt||(n.purchasedAt?n.purchasedAt+30*Ct:null),R=n.accessEnds||m,I=ma(R),P=ma(m),V=aa.indexOf(p),j=p==="business"?"personal":p==="personal"||p==="trial"?"free":"",Y=aa.map(t=>{let e=T[t],i=p===t,u="";return i?u="":t==="trial"?u=p==="free"?n.signedIn?'<button type="button" class="btn btn-primary btn-sm" data-action="start-trial">Start 14 day trial</button>':`<a class="btn btn-primary btn-sm" href="${x("Trial")}">Start 14 day trial</a>`:'<button type="button" class="btn btn-quiet btn-sm" disabled aria-disabled="true" title="Trial is available on Free">Start 14 day trial</button>':t==="personal"?u=p==="business"?'<button type="button" class="btn btn-quiet btn-sm" data-action="downgrade-ask" data-plan="personal">Downgrade to Personal</button>':'<button type="button" class="btn btn-primary btn-sm" data-action="checkout-plan" data-plan="personal">Choose Personal</button>':t==="business"?u='<button type="button" class="btn btn-primary btn-sm" data-action="checkout-plan" data-plan="business">Choose Business</button>':t==="free"?u=n.signedIn&&V>aa.indexOf("free")?'<button type="button" class="btn btn-quiet btn-sm" data-action="downgrade-ask" data-plan="free">Switch to Free</button>':"":u=`<a class="btn btn-secondary btn-sm" href="${Q("/kleen/contact/")}">Contact Kleen</a>`,`<div class="plan-card${i?" is-current":""}" role="group" aria-label="${a(e.name)} plan${i?", current plan":""}">
      <span class="plan-top"><span class="plan-name">${a(e.name)}</span></span>
      <span class="plan-who">${a(e.who)}</span>
      <span class="plan-price">${a(e.price)}</span>
      <div class="plan-act">${i?'<span class="plan-current">Current</span>':u}</div>
    </div>`}).join(""),A=n.signedIn&&n.role!=="owner"?ia(n)||"Only an owner can change the plan.":"";function M(t,e,i=null,u=!1){let k=typeof i=="number";return`<div class="usage-row${k?" has-meter":""}">
      <div class="usage-top">
        <span class="usage-name">${a(t)}</span>
        ${u?'<span class="pill pill-optional">Locked</span>':""}
        ${k?`<span class="usage-meter" aria-hidden="true"><span style="width:${i}%"></span></span>`:""}
        <span class="usage-val num">${a(e)}</span>
      </div>
    </div>`}let O=d.maxSavedResults,W=typeof O=="number",C=W&&O>0?Math.min(100,Math.round($/O*100)):null,g=W?`${$} / ${O}`:`${$} / Unlimited`,c=d.historyDays?`${d.historyDays} days`:"Full history",E=typeof d.seats=="number",K=d.teamDashboard&&E&&d.seats>0?Math.min(100,Math.round(y/d.seats*100)):null,G=!d.teamDashboard,J=!d.apiKeys,D=G?fa("teamDashboard"):E?`${y} / ${d.seats}`:`${y} / Custom seats`,ca=d.apiKeys?`${l} connected`:fa("apiKeys"),ga=wa(n),La=!d.exports,Z=d.exports?"On":ga?"Last export only":fa("exports"),Ia=`<section class="panel" aria-label="Usage against plan limits">
    <div class="panel-head"><h2 class="section-title">Usage against plan limits</h2></div>
    <div class="usage-list">
      ${M("Saved results",g,C)}
      ${M("History kept",c)}
      ${M("Seats in team list",D,K,G)}
      ${M("Provider keys",ca,null,J)}
      ${M("Exports",Z,null,La)}
    </div>
  </section>`,B='<svg class="cmp-mark" role="img" aria-label="Yes" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',ua='<svg class="cmp-mark is-no" role="img" aria-label="No" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 6l12 12M18 6l-12 12"/></svg>',sa=t=>t?B:ua,U=[["Who it is for",t=>a(t.who)],["Price",t=>a(t.price)],["Account",t=>a(t.account)],["Enter tokens by hand",()=>sa(!0)],["Provider keys",t=>sa(t.apiKeys)],["History kept",t=>a(t.historyDays?`${t.historyDays} days`:"Full")],["Saved results",t=>a(t.maxSavedResults?String(t.maxSavedResults):"Unlimited")],["Exports (JSON and CSV)",t=>sa(t.exports)],["API and SDK",()=>"Preview"],["Integrations",()=>"Preview"],["Carbon credit purchase",()=>"Test"],["Seats in team list",t=>a(t.teamDashboard?typeof t.seats=="number"?t.id==="business"?`${t.seats} seats included`:String(t.seats):"Custom seats":"No team list")],["Team workspace and dashboard",t=>sa(t.teamDashboard)]],F=aa.map(t=>{let e=T[t],i=t===p;return`<div class="mp-row${i?" is-current":""}">
      <div class="mp-head"><span class="mp-name">${a(e.name)}${i?'<span class="mp-cur">Current</span>':""}</span><span class="mp-price">${a(e.price)}</span></div>
      ${U.filter(([u])=>u!=="Price").map(([u,k])=>`<div class="mp-field"><span class="mp-label">${a(u)}</span><span class="mp-val">${k(e)}</span></div>`).join("")}
    </div>`}).join(""),ea=`<section class="panel" aria-label="Plan matrix">
    <div class="panel-head"><h2 class="section-title">Compare plans</h2><span class="pill pill-optional">Prices</span></div>
    <div class="table-wrap matrix-wrap">
      <table class="table matrix-table">
        <caption class="sr-only">Compare plans</caption>
        <thead><tr><th scope="col">Feature</th>${aa.map(t=>`<th scope="col" class="${t===p?"is-current":""}">${a(T[t].name)}${t===p?'<span class="sub">Current</span>':""}</th>`).join("")}</tr></thead>
        <tbody>
          ${U.map(([t,e])=>`<tr><th scope="row">${a(t)}</th>${aa.map(i=>`<td class="${i===p?"is-current":""}" data-plan="${a(T[i].name)}">${e(T[i])}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
      <div class="matrix-phones" aria-hidden="true">${F}</div>
    </div>
  </section>`,ba=t=>{let e=d,i=T[t];if(!i)return"";let u=z=>z?"On":"Locked",k=[];return e.price!==i.price&&k.push(["Price",`${e.price} -> ${i.price}`]),e.historyDays!==i.historyDays&&k.push(["History kept",`${e.historyDays?`${e.historyDays} days`:"Full"} -> ${i.historyDays?`${i.historyDays} days`:"Full"}`]),k.push(["Saved results",`${typeof e.maxSavedResults=="number"?e.maxSavedResults:"Unlimited"} -> ${typeof i.maxSavedResults=="number"?i.maxSavedResults:"Unlimited"}`]),e.exports!==i.exports&&k.push(["Exports (JSON and CSV)",`${u(e.exports)} -> ${u(i.exports)}`]),e.apiKeys!==i.apiKeys&&k.push(["Provider keys",`${u(e.apiKeys)} -> ${u(i.apiKeys)}`]),e.teamDashboard!==i.teamDashboard&&k.push(["Team workspace and dashboard",`${u(e.teamDashboard)} -> ${u(i.teamDashboard)}`]),e.seats!==i.seats&&k.push(["Seats",`${typeof e.seats=="number"?e.seats:"Custom"} -> ${typeof i.seats=="number"?i.seats:"Custom"}`]),e.support!==i.support&&k.push(["Support",`${e.support} -> ${i.support}`]),k.map(([z,na])=>`<tr><th scope="row">${a(z)}</th><td>${a(na)}</td></tr>`).join("")},Pa=o.downgrade&&T[o.downgrade]&&o.downgrade!==p&&aa.indexOf(o.downgrade)<V?(()=>{let t=T[o.downgrade],e=!t.exports&&d.exports?"Last export stays available for 30 days.":"";return`<section class="panel lock-box" aria-label="Downgrade preview">
      <div class="lock-head"><h2 class="section-title">Downgrade to ${a(t.name)}?</h2><span class="pill pill-optional">Before you confirm</span></div>
      <p class="hint mt8">What changes:</p>
      <div class="table-wrap mt12" tabindex="0" role="region" aria-label="Downgrade changes">
        <table class="table"><caption class="sr-only">Plan changes after downgrade</caption><thead><tr><th scope="col">Feature</th><th scope="col">Now -> After</th></tr></thead><tbody>${ba(o.downgrade)}</tbody></table>
      </div>
      <p class="hint mt8">${e}${e?" Older or over-limit data stays hidden.":""}</p>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="downgrade-confirm" data-plan="${a(o.downgrade)}">Confirm downgrade to ${a(t.name)}</button>
        <button type="button" class="btn btn-secondary" data-action="downgrade-cancel">Keep ${a(d.name)}</button>
      </div>
    </section>`})():"",ha=Da(),Aa=ha.map(t=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${a(pa(t))}</td>
      <td class="stack-pair" data-label="Order"><span class="stack-val"><span class="model-name">${a(t.id)}</span><span class="sub">${a(t.title)}</span></span></td>
      <td class="r num stack-pair" data-label="Amount"><span class="stack-val">${a(Ra(t.amountUsd))}</span></td>
      <td class="r stack-action"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${a(t.id)}">Download receipt</button></td>
    </tr>`).join(""),Ua=`<section class="panel" aria-label="Receipts">
    <div class="panel-head"><h2 class="section-title">Receipts</h2><span class="pill pill-measured">${ha.length}</span></div>
    ${ha.length===0?'<p class="hint mt8">No receipts yet.</p>':`<div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Plan and credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">Amount</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${Aa}</tbody></table></div>`}
  </section>`,$a=Ot(),ja=ga?`<section class="panel" aria-label="Last export">
    <div class="panel-head"><h2 class="section-title">Last export</h2><span class="pill pill-optional">30 day access</span></div>
    <p class="hint">Available until ${a(ma(n.exportGraceUntil))}.</p>
    ${$a?`<p class="hint mt8">${a($a.name)} · saved ${a(String($a.at||"").slice(0,10))}</p><p class="mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="export-last">Download last export</button></p>`:'<p class="hint mt8">No export file saved before the downgrade.</p>'}
  </section>`:"",Ba=n.signedIn?`<p class="hint mt8">Signed in as ${a(n.email||"Account")}.</p>`:n.email?`<p class="hint mt8">Signed out. ${a(n.email)}. <a href="${it}">Sign in</a></p>`:'<p class="hint mt8">Browser only. No account yet.</p>',Wa=f?`<div class="mt12">
    ${S?`<p class="hint"><strong class="k-inline">Renewal canceled.</strong> ${a(d.name)} stays active until ${a(I)}.</p>
         <p class="mt8"><button type="button" class="btn btn-secondary btn-sm" data-action="resume-renewal">Resume renewal</button></p>`:`<p class="hint"><strong class="k-inline">Renewal:</strong> ${P?a(P):"not set"}.</p>`}
    <div class="row-actions mt12">
      ${S?"":'<button type="button" class="btn btn-secondary btn-sm" data-action="cancel-renewal">Cancel renewal</button>'}
      ${j?`<button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="${a(j)}">Downgrade to ${a(T[j].name)}</button>`:""}
    </div>
  </div>`:p==="trial"&&j?'<div class="row-actions mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="free">Downgrade to Free</button></div>':"",Fa=`<section class="panel" aria-label="Kleen Chat preview">
    <div class="panel-head"><h2 class="section-title">Kleen Chat</h2><span class="pill pill-optional">Preview</span></div>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="${(t=>Q(`/signin?plan=${encodeURIComponent(t)}&return=${encodeURIComponent(Q("/kleen/mockup/chat/"))}`))("Chat Plus")}">Open Kleen Chat</a></p>
  </section>`,s=`${d.price}.`;return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Billing</h1>
      <p class="lead">Current plan, usage and limits.</p>
    </div>
    ${r}
    <section class="panel" aria-label="Current plan">
      <div class="panel-head"><h2 class="section-title">Current plan</h2><span class="pill pill-measured">${a(d.name)}</span></div>
      <p class="hint"><strong class="k-inline">${a(d.name)}</strong> · ${a(s)}</p>
      ${Ba}
      ${Wa}
      ${Pa}
    </section>
    ${ja}
    ${Ua}
    <section class="panel" aria-label="Change plan">
      <div class="panel-head"><h2 class="section-title">Change plan</h2></div>
      ${A?`<p class="hint">${a(A)}</p>`:""}
      <div class="plan-grid mt12">${Y}</div>
    </section>
    ${Ia}
    ${Fa}
    ${ea}
  </div>`}function Wt(o,n){let d=o.checkout;if(!d)return'<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Checkout</h1></div><section class="panel"><p class="hint">No checkout is open.</p><p class="mt12"><a class="btn btn-primary" href="#/billing">Go to Billing</a></p></section></div>';if(d.receiptId){let r=Nt(d.receiptId);if(r){let x=Number(r.tonnes)||0,f=r.kind==="credit"?`${X(x,3)} ${Math.abs(x-1)<5e-4?"tonne":"tonnes"} of CO2 test order (not retired)`:`${T[r.plan||"personal"]?T[r.plan||"personal"].name:"Kleen"} plan test order`;return`<div class="stack">
        <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Test receipt</h1><p class="lead">${a(r.id)}</p></div>
        <section class="panel" aria-label="Test receipt" data-receipt="${a(r.id)}">
          <div class="panel-head"><h2 class="section-title">${a(r.title)}</h2><span class="pill pill-measured">${a(r.id)}</span></div>
          <div class="mt12">
            ${H("Order number",a(r.id))}
            ${H("Test amount",a(Ra(r.amountUsd)))}
            ${H("Date",a(pa(r)))}
            ${H("Item",a(f))}
            ${H("Status","Test order")}
            ${r.kind==="credit"?`${H("Reference",a(r.referenceId||q))}${H("Project",a(r.projectName||q))}${H("Registry",a(r.registryName||q))}${H("Retirement date",a(r.retirementDate||q))}`:""}
            ${r.cardLast4?H("Card",`test card ending ${a(r.cardLast4)}`):""}
          </div>
          <div class="row-actions mt12">
            <button type="button" class="btn btn-primary" data-action="download-receipt" data-id="${a(r.id)}">Download receipt</button>
            <a class="btn btn-secondary" href="#/billing">Go to Billing</a>
            ${r.kind==="credit"?'<a class="btn btn-secondary" href="#/carbon">Go to Carbon</a>':""}
          </div>
        </section>
      </div>`}}let h=d.kind==="credit",p=h?null:T[d.plan]||T.personal,v=h?Number(d.amountUsd)||0:ot[d.plan]||0,$=h?`${X(Number(d.tonnes)||0,3)} t CO2 test order`:`${p.name} test order`,l=Number(d.tonnes)||0,y=h?`${d.portfolioName||"Carbon"} portfolio · ${X(l,3)} ${Math.abs(l-1)<5e-4?"tonne":"tonnes"} of CO2 at $${d.pricePerTonne} per tonne.`:`$${v} per month for the ${p.name} plan.`,b=o.fields||{},w=o.checkoutError?`<p class="key-status error mt8" role="alert">${a(o.checkoutError)}${o.checkoutOffline?' <button type="button" class="btn btn-secondary btn-sm" data-action="checkout-confirm">Retry</button>':""}</p>`:"",N=h?"#/carbon":"#/billing";return`<div class="stack checkout">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Checkout</p>
      <h1>Test checkout</h1>
      <p class="lead">${a(y)}</p>
    </div>
    <section class="panel" aria-label="Test order summary">
      <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-measured">${a($)}</span></div>
      <p class="hint mt8">Test total <strong class="mono">${a(oa(v))}</strong></p>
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
        <button type="button" class="btn btn-primary" data-action="checkout-confirm">Confirm test order · ${a(oa(v))}</button>
        <button type="button" class="btn btn-secondary" data-action="checkout-cancel">Cancel</button>
      </div>
      ${o.checkoutError?w:""}
    </section>
  </div>`}function Ft(o,n){let d=_(n),h=xa(n),p=ya(n),v=d.workspace&&h&&p,$=d.workspace?null:Ga(n,"workspace"),l=d.workspace?h?"":"Only an owner can rename the workspace.":"",y=$t(n),b=o.fields||{},w=b["ws-name"]!==void 0?b["ws-name"]:y,N=v&&w.trim()!==y.trim(),r=o.location||{},x=new Map;for(let g of o.areas||[])g.kind!=="anchor"&&g.countryCode&&g.country&&x.set(g.countryCode,g.country);let f=[...x.entries()].sort((g,c)=>g[1].localeCompare(c[1])),S='<option value="">No country selected</option>'+f.map(([g,c])=>`<option value="${a(g)}" ${r.country===g?"selected":""}>${a(c)}</option>`).join(""),m="";if(r.country){let g=(o.areas||[]).filter(c=>c.countryCode===r.country&&c.kind!=="anchor");g.length&&(m=`<label><span class="field-label">Area</span><select class="input" id="set-area" data-setting="region-area">
        <option value="">Default area for this country</option>
        ${g.map(c=>`<option value="${a(c.id)}" ${r.area===c.id?"selected":""}>${a(c.site)}</option>`).join("")}
      </select></label>`)}let R=r.country?f.find(([g])=>g===r.country)?.[1]||r.country:"",I=r.place||r.area&&(o.areas||[]).find(g=>g.id===r.area)?.site||R||"Not set",P=d.exports,V=wa(n),j=P?null:Ga(n,"exports"),Y=P?"JSON. Saved keys are left out.":V?`Last export available until ${ma(n.exportGraceUntil)}.`:"",A=xa(n)&&p,M=A?"":"Only an owner can clear browser data.",O=!!(n.email||n.name||n.plan!=="free"||n.chatPlan),W=O&&xa(n)&&p,C=g=>o.settingsNote&&o.noteAt===g?`<p class="hint mt8" role="status">${a(o.settingsNote)}</p>`:"";return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Settings</h1>
      <p class="lead">Workspace, region, units and stored data.</p>
    </div>
    ${Ta(n)}
    <section class="panel" aria-label="Tour">
      <div class="panel-head"><h2 class="section-title">Tour</h2><span class="pill pill-optional">4 steps</span></div>
      <p class="hint">Name, region, first estimate and connections.</p>
      <p class="mt12"><button type="button" class="btn btn-secondary" id="show-tour-btn" data-action="show-tour">Show the tour</button></p>
    </section>
    <section class="panel" aria-label="Workspace">
      <div class="panel-head"><h2 class="section-title">Workspace</h2>${$?Za($):`<span class="pill pill-optional">${a(d.name)}</span>`}</div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Workspace name</span><input class="input" id="ws-input" data-field="ws-name" data-ws-value="${a(y)}" type="text" maxlength="60" autocomplete="off" enterkeyhint="done" value="${a(w)}"${v?"":" disabled"}></label>
        <button type="button" class="btn btn-primary" data-action="save-workspace"${N?"":' hidden disabled aria-disabled="true"'}>Save name</button>
      </div>
      ${$?`<div class="row-actions mt8"><a class="btn btn-secondary btn-sm" href="#/billing">${a($.ctaLabel)}</a></div>`:""}
      ${l?`<p class="hint mt8">${l}</p>`:$?"":'<p class="hint mt8">Shown in the top bar.</p>'}
      ${C("workspace")}
    </section>
    <section class="panel" aria-label="Default region">
      <div class="panel-head"><h2 class="section-title">Default region</h2><span class="pill ${I==="Not set"?"pill-optional":"pill-measured"}">${a(I)}</span></div>
      <p class="hint">Sets the region for Results and Regions.</p>
      <div class="location-grid mt12">
        <label><span class="field-label">Country</span><select class="input" id="set-country" data-setting="region-country"${p?"":" disabled"}>${S}</select></label>
        ${m}
      </div>
      ${C("region")}
    </section>
    <section class="panel" aria-label="Units">
      <div class="panel-head"><h2 class="section-title">Display units</h2><span class="pill pill-optional">Metric</span></div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Units</span><select class="input" id="set-units" disabled aria-disabled="true"><option value="metric">Metric: kWh, L, kg CO2</option></select></label>
      </div>
      <p class="hint mt8">Wh or kWh, mL or L, g or kg.</p>
    </section>
    <section class="panel" aria-label="Export all data">
      <div class="panel-head"><h2 class="section-title">Export all data</h2>${P?'<span class="pill pill-measured">Included</span>':Za(j)}</div>
      ${Y?`<p class="hint">${a(Y)}</p>`:""}
      <div class="row-actions mt12">
        <button type="button" class="btn btn-secondary" data-action="export-all"${P?"":' disabled aria-disabled="true"'}>Export all data (JSON)</button>
        ${j?`<a class="btn btn-secondary" href="#/billing">${V?"Open Billing":a(j.ctaLabel)}</a>`:""}
      </div>
      ${C("export")}
    </section>
    <section class="panel" aria-label="Clear browser data">
      <div class="panel-head"><h2 class="section-title">Clear browser data</h2><span class="pill pill-rejected">Cannot be undone</span></div>
      <p class="hint">Removes saved results, keys, plan, receipts, Inbox items and settings. Opens in a clean Free state.</p>
      ${A&&o.confirmClear?`<div class="confirm-row mt12"><p class="hint grow">Clear everything stored by Kleen in this browser?</p>${P?'<button type="button" class="btn btn-secondary" data-action="export-all">Export all data first (JSON)</button>':""}<button type="button" class="btn btn-danger" data-action="clear-confirm">Clear everything</button><button type="button" class="btn btn-secondary" data-action="clear-cancel">Cancel</button></div>`:`<p class="mt12"><button type="button" class="btn btn-danger" data-action="clear-ask"${A?"":' disabled aria-disabled="true"'}>Clear browser data</button></p>`}
      ${M?`<p class="hint mt8">${a(M)}</p>`:""}
    </section>
    <section class="panel" aria-label="Delete account">
      <div class="panel-head"><h2 class="section-title">Delete account</h2>${O?'<span class="pill pill-rejected">Cannot be undone</span>':'<span class="pill pill-optional">None</span>'}</div>
      ${O?`<p class="hint">Deletes ${a(n.email||"this account")} and all Kleen data in this browser. Theme choice stays.</p>
          ${W?o.confirmDelete?'<div class="confirm-row mt12"><p class="hint grow">Delete this account and all Kleen account data in this browser? This cannot be undone.</p><button type="button" class="btn btn-danger" data-action="delete-account-confirm">Delete account and data</button><button type="button" class="btn btn-secondary" data-action="delete-account-cancel">Cancel</button></div>':'<p class="mt12"><button type="button" class="btn btn-danger" data-action="delete-account-ask">Delete account</button></p>':'<p class="hint mt8">Only an owner can delete the account.</p>'}`:'<p class="hint">No account is stored in this browser.</p>'}
    </section>
  </div>`}function Ht(o){return String(o??"").replace(/\s*·\s*/g," · ").replace(/^[ \t]+/,"").replace(/·\u00a0+$/,"")}function Kt(o){let n=kt(),d=n.items,h=wt(n),p=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Inbox</h1>
    <p class="lead">App notifications, newest first.</p>
  </div>`;if(!d.length)return`<div class="stack">
      ${p}
      <section class="panel empty-state" aria-label="No notifications">
        <h2 class="panel-title">No notifications yet.</h2>
        <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
      </section>
    </div>`;let v=ta(),$=d.map(l=>{let y=!l.read,b=l.text;if(l.kind==="saved"&&/Saved one result|Region:|Model routing:|No region selected/.test(l.text)){let r=/^Result saved for (\d{4}-\d{2}-\d{2}) to (\d{4}-\d{2}-\d{2})$/.exec(l.title),x=r?v.find(S=>S.range&&S.range.from===r[1]&&S.range.to===r[2]&&S.result&&S.result.totals):null,f=x?ft(x.result):"";f&&(b=f)}let w="";l.action&&l.action.href?w=`<a class="linkbtn" href="${a(l.action.href)}" data-action="inbox-open-link" data-id="${a(l.id)}">${a(l.action.label)}</a>`:l.action&&l.action.action&&(w=`<button type="button" class="linkbtn" data-action="${a(l.action.action)}" data-id="${a(l.id)}">${a(l.action.label)}</button>`);let N=y?`<button type="button" class="linkbtn" data-action="inbox-read" data-id="${a(l.id)}">Mark read</button>`:'<span class="inbox-read-state">Read</span>';return`<li class="inbox-item${y?" is-unread":""}">
      <span class="inbox-ico" aria-hidden="true">${xt(l.kind)}</span>
      <div class="inbox-main">
        <div class="inbox-top">
          <h3 class="inbox-title">${a(l.title)}</h3>
          ${y?'<span class="inbox-unread"><span class="inbox-dot" aria-hidden="true"></span>Unread</span>':""}
        </div>
        <p class="inbox-text">${a(Ht(b))}</p>
        <div class="inbox-meta">
          <time datetime="${a(l.at)}">${a(St(l.at))}</time>
          <span class="inbox-actions">${w}${N}</span>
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
      ${o&&o.inboxNote?`<p class="hint inbox-note" role="status">${a(o.inboxNote)}</p>`:""}
      <ul class="inbox-list" role="list">${$}</ul>
    </section>
  </div>`}export{Ea as CARBON_PORTFOLIOS,Bt as viewBilling,At as viewCarbon,Wt as viewCheckout,Mt as viewDashboard,Kt as viewInbox,Pt as viewIntegrations,Ft as viewSettings,jt as viewTeam};
