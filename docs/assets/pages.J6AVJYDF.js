import{a as wt,b as It,d as Ra,e as ht,f as Mt}from"./chunk.TE6K25NQ.js";import{a as Ia}from"./chunk.LQJCB62B.js";import{B as Oa,C as Ea,D as aa,E as ea,F as $t,G as La,H as sa,I as J,J as At,K as Pt,L as Ma,e as ca,j as ra,q as Sa,r as Ca,x as Na,y as Da,z as Ta}from"./chunk.CRY72PZQ.js";import"./chunk.3BHV7IKO.js";import{a as at,c as Et,f as ka,g as Xt,h as Lt,i as wa}from"./chunk.B2ADBY7Q.js";import{A as kt,B as Rt,C as $a,D as va,E as ya,F as zt,G as it,H as Qt,I as ga,K as bt,L as fa,N as Ot,g as da,h as tt,i as D,j as Nt,k as pa,s as ma,t as Q,u as ua,v as ba,w as ha,x as Zt,y as Dt,z as Tt}from"./chunk.3Q3XIXZC.js";import{e as xa,g as ta}from"./chunk.C2MQRZBB.js";import{a as Aa}from"./chunk.WRCW7ESA.js";import{a as t,b as X,d as A,g as ut,h as la,i as Jt,j as ot,k as oa,l as ft,p as ia}from"./chunk.XZXMBXBS.js";import{a as lt,b as na}from"./chunk.RRHUPC23.js";async function Ba(i,n,d){let v=Q(n),u=oa(),y=at(),b=bt(n,y),l=i.dash||{preset:"30d",trend:"day"},g=ca(i,u),$=ft(u,-29),w=u;if(l.preset==="7d")$=ft(u,-6);else if(l.preset==="all")$="0000-01-01";else if(l.preset==="custom"){let a=ra(i,"dash","",u);$=a.from,w=a.to}let T=!1;if(v.historyDays){let a=ga(n);$<a&&($=a,T=!0)}let c=ka(b,$,w),S=Et(c),C=c.length-S.length,x=Lt(S),h=l.trend==="week"?"week":"day",R=wa(S,h),U=S.map(a=>a.day||String(a.savedAt||"").slice(0,10)).filter(ia).sort(),B=l.preset==="all"&&!T&&U.length?U[0]:$,V=y.length-b.length,W=T||V>0,Y=`<div class="period-row">
    <div class="seg" role="group" aria-label="Dashboard period">
      <button type="button" data-action="dash-period" data-value="7d" aria-pressed="${l.preset==="7d"}">7 days</button>
      <button type="button" data-action="dash-period" data-value="30d" aria-pressed="${l.preset==="30d"}">30 days</button>
      <button type="button" data-action="dash-period" data-value="all" aria-pressed="${l.preset==="all"}">All</button>
      <button type="button" data-action="dash-period" data-value="custom" aria-pressed="${l.preset==="custom"}">Custom</button>
    </div>
    <div class="seg" role="group" aria-label="Trend by">
      <button type="button" data-action="dash-trend" data-value="day" aria-pressed="${h==="day"}">By day</button>
      <button type="button" data-action="dash-trend" data-value="week" aria-pressed="${h==="week"}">By week</button>
    </div>
    ${l.preset==="custom"?`<div class="custom-dates">
      <label><span class="field-label">From</span>${ea({id:"dash-from",label:"From",error:g.fromErr,attrs:'data-dash-date="from" data-field="dash-from"',value:g.from,enter:"next"})}</label>
      <label><span class="field-label">To</span>${ea({id:"dash-to",label:"To",error:g.toErr,attrs:'data-dash-date="to" data-field="dash-to"',value:g.to,enter:"done"})}</label>
    </div>`:""}
  </div>`,Z=c.length===0?"":` Showing ${c.length} of ${y.length} saved ${y.length===1?"result":"results"}${v.historyDays?` from ${t($)} to ${t(w)}`:""}.`,F=W?`<section class="panel lock-box" aria-label="Plan history limits">
        <p class="hint">${v.historyDays?`Free keeps ${v.historyDays} days of history and ${v.maxSavedResults} saved results.`:""}${Z} <a href="#/billing">See plans</a></p>
      </section>`:"",j=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Dashboard</h1>
    <p class="lead">Usage from saved results${c.length?` (${t(B)} to ${t(w)})`:""}.</p>
  </div>`,G=new Date().getMonth()===11?`<section class="panel wrapped-card" aria-label="Wrapped">
        <div class="panel-head"><h2 class="section-title">Wrapped ${new Date().getFullYear()}</h2><span class="pill pill-optional">December</span></div>
        <p class="hint">Your year in saved results.</p>
        <p class="mt12"><a class="btn btn-primary" href="#/wrapped/${new Date().getFullYear()}" data-focus="open-wrapped">Open Wrapped ${new Date().getFullYear()}</a></p>
      </section>`:"";if(b.length===0){let a=y.length>0,e=a?`${y.length} saved ${y.length===1?"result":"results"} outside your plan limits.${v.historyDays?` Free keeps the newest ${v.maxSavedResults} from the last ${v.historyDays} days.`:""}`:"",o=a?`${e}${i.savedNote?` ${i.savedNote}`:""}`:i.savedNote||"",m=a?`<section class="panel empty-state" aria-label="Saved results outside plan limits">
          <h2 class="panel-title">No saved results to show.</h2>
          <p class="hint mt8">${t(o)}</p>
          <p class="mt16"><a class="btn btn-primary" href="#/billing">See plans</a></p>
        </section>`:`<section class="panel empty-state" aria-label="No saved results">
          <h2 class="panel-title">No saved results yet.</h2>
          ${o?`<p class="hint mt8" role="status">${t(o)}</p>`:""}
          <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
        </section>`,N=(await Ia(d,{title:"Example estimate"})).replace(/<div class="stat-big">([^<]+)<\/div>/g,(q,st)=>{let nt=st.lastIndexOf(" ");return nt<0?q:`<div class="stat-big"><span class="example-num">${st.slice(0,nt)}</span> <span class="stat-unit">${st.slice(nt+1)}</span></div>`});return`<div class="stack">
      ${j}
      ${m}
      ${N}
      ${G}
    </div>`}if(c.length===0)return`<div class="stack">
      ${j}
      <section aria-label="Dashboard period">${Y}</section>
      ${F}
      <section class="panel empty-state" aria-label="No saved results in period">
        <h2 class="panel-title">No saved results in this period.</h2>
        <p class="hint mt8">${b.length} saved ${b.length===1?"result":"results"} in total.</p>
        <p class="mt16"><button type="button" class="btn btn-primary" data-action="dash-period" data-value="all">Show all saved results</button></p>
      </section>
      ${G}
    </div>`;let O=x.totals,f=`<section class="panel" aria-label="Totals for the chosen period">
    <div class="panel-head"><h2 class="section-title">Totals</h2><span class="pill pill-measured">${O.count} counted</span></div>
    <div class="stats">
      ${Pt("Energy","energy",O.energy,"")}
      ${Pt("Water","water",O.water,"")}
      ${Pt("CO2","co2",O.co2,"")}
    </div>
    <p class="hint mt12">Counted: ${ut(O.tokens.total)} tokens (in ${ut(O.tokens.in)}, out ${ut(O.tokens.out)})${O.requests!=null?`, ${la(O.requests)} measured requests`:""}.${C>0?` ${C} overlapping ${C===1?"result counts":"results count"} once.`:""} <a class="inline-link" href="${lt("/kleen/mockup/method/")}">Method</a></p>
  </section>`,E=Math.max(...R.map(a=>a.energy.mid),0),p=new Map(R.map(a=>[a.key,a])),L=$,H=w;l.preset==="all"&&!T&&(L=U[0]||u,H=u);let z=[];if(h==="week"){let a=Xt(L),e=Xt(H),o=0;for(;a<=e&&o<3e3;)z.push(a),a=ft(a,7),o++}else{let a=L,e=0;for(;a<=H&&e<4e3;)z.push(a),a=ft(a,1),e++}let et=z.map(a=>({key:a,bucket:p.get(a)||{key:a,count:0,energy:{low:0,mid:0,high:0}}})),xt=typeof window<"u"?window.innerWidth:1440,ct=xt<=700?Math.max(4,Math.floor((xt-100)/44)):et.length,vt=et;if(et.length>ct){let a=et.length/ct;vt=[];let e=(o,m)=>o.reduce((k,N)=>{let q=N.bucket[m]||{};return{low:k.low+(q.low||0),mid:k.mid+(q.mid||0),high:k.high+(q.high||0)}},{low:0,mid:0,high:0});for(let o=0;o<ct;o++){let m=Math.floor(o*a),k=Math.max(m+1,Math.floor((o+1)*a)),N=et.slice(m,k);vt.push({key:N[0].key,endKey:N[N.length-1].key,grouped:N.length>1,bucket:{key:N[0].key,count:N.reduce((q,st)=>q+(st.bucket.count||0),0),energy:e(N,"energy"),water:e(N,"water"),co2:e(N,"co2")}})}}let I=vt,rt=a=>new Date(a+"T00:00:00Z"),jt=a=>{let e=rt(a);return Number.isNaN(e.getTime())?a:e.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric",timeZone:"UTC"})},Bt=a=>{let e=rt(a);return Number.isNaN(e.getTime())?a:`Week of ${e.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric",timeZone:"UTC"})}`},P=a=>{let e=rt(a);return Number.isNaN(e.getTime())?a:e.toLocaleDateString("en-US",{month:"short",day:"numeric",timeZone:"UTC"})},St=a=>{let e=rt(a);return Number.isNaN(e.getTime())?a:e.toLocaleDateString("en-US",{month:"short",timeZone:"UTC"})},M=I.length,dt=[];I.forEach((a,e)=>{a.bucket.count>0&&dt.push(e)});let Ct=dt.length===1,K=new Set,_=new Map,pt=new Map,yt=new Set,mt=new Set(I.map(a=>a.key.slice(0,4))).size>1;if(h==="day"&&l.preset==="all"&&M>1){let a=[],e="";I.forEach((o,m)=>{let k=o.key.slice(0,7);k!==e&&(a.push(m),e=k)}),a.forEach((o,m)=>{K.add(o),_.set(o,St(I[o].key)),mt&&(m===0||I[o].key.slice(5,7)==="01")&&pt.set(o,I[o].key.slice(0,4)),a.length>12&&m%2===1&&yt.add(o)})}else if(M<=8)I.forEach((a,e)=>{K.add(e),_.set(e,P(a.key))});else{let a=Math.min(6,M);for(let e=0;e<a;e++){let o=a>1?Math.round(e*(M-1)/(a-1)):0;K.add(o),_.set(o,P(I[o].key))}}if(M===1&&(K.add(0),_.set(0,P(I[0].key))),Ct){let a=dt[0];if(M===1)K.add(0),_.set(0,P(I[0].key));else if(K.has(a))_.set(a,P(I[a].key));else{let e=-1,o=1/0;K.forEach(m=>{let k=Math.abs(m-a);k<o&&(o=k,e=m)}),e>=0&&o<=Math.max(2,Math.round(M/12))&&(K.delete(e),_.delete(e),pt.delete(e),yt.delete(e)),K.add(a),_.set(a,P(I[a].key))}mt&&pt.set(a,I[a].key.slice(0,4))}let Wt=I.map(a=>{let e=a.bucket;if(!e||!e.count)return'<div class="trend-slot" aria-hidden="true"></div>';let o=A(e.energy,"energy"),m=E>0?Math.max(2,Math.round(e.energy.mid/E*100)):2,k=a.grouped?`${P(a.key)} to ${P(a.endKey)}`:h==="week"?Bt(a.key):jt(a.key),q=`${a.grouped?`${P(a.key)} to ${P(a.endKey)}`:k}: ${o.mid} energy, range ${o.range}${e.count>1?`, ${e.count} saved results`:""}`;return`<div class="trend-slot"><button type="button" class="trend-bar" aria-label="${t(q)}"><span class="trend-tip"><span class="trend-tip-date">${t(k)}</span><span class="trend-tip-value">${t(o.mid)}</span></span><span class="trend-stack" style="height:${m}%">${Ct?`<span class="trend-single-val">${t(o.mid)}</span>`:""}<span class="trend-fill"></span></span></button></div>`}).join(""),Ft=I.map((a,e)=>{let o=["trend-tick",e===0?"is-first":"",e===M-1?"is-last":"",yt.has(e)?"is-thin":""].filter(Boolean).join(" "),m=K.has(e),k=m?`<span class="trend-tick-main">${t(_.get(e)||"")}</span>`:"",N=m&&pt.has(e)?`<span class="trend-tick-yr">${t(pt.get(e))}</span>`:"";return`<span class="${o}">${k}${N}</span>`}).join(""),gt=R.map(a=>{let e=A(a.energy,"energy"),o=A(a.water,"water"),m=A(a.co2,"co2"),k=h==="week"?`Week of ${a.key}`:a.key;return`<tr>
      <td class="num stack-lead-a" data-label="${h==="week"?"Week starting":"Day"}">${t(k)}</td>
      <td class="r num stack-pair" data-label="Saved"><span class="stack-val">${a.count}</span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${e.mid}<span class="range">${e.rangeNum} ${e.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${o.mid}<span class="range">${o.rangeNum} ${o.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${m.mid}<span class="range">${m.rangeNum} ${m.unit}</span></span></td>
    </tr>`}).join(""),Ht=`<section class="panel trend-panel" aria-label="Trend">
    <div class="panel-head"><h2 class="section-title">Trend by ${h}</h2><span class="pill pill-estimated">Estimated</span></div>
    <div class="trend-chart" role="group" aria-label="Energy by ${h} chart">
      <span class="trend-hint" aria-hidden="true">Hover or focus a bar for the date and value.</span>
      <div class="trend-scroll" data-trend-scroll>
        <div class="trend-inner" style="--trend-cols:${M}">
          <div class="trend-plot">
            <div class="trend-grid" style="--trend-cols:${M}">${Wt}</div>
          </div>
          <div class="trend-axis" style="--trend-cols:${M}" aria-hidden="true">${Ft}</div>
        </div>
      </div>
    </div>
    <div class="table-wrap stack-wrap mt12">
      <table class="table stack-table">
        <caption class="sr-only">Energy trend by ${h}</caption>
        <thead><tr><th scope="col">${h==="week"?"Week starting":"Day"}</th><th scope="col" class="r">Saved</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${gt}</tbody>
      </table>
    </div>
  </section>`,Kt=x.models.slice(0,5).map(a=>{let e=A(a.energy,"energy"),o=A(a.water,"water"),m=A(a.co2,"co2");return`<tr>
      <td class="stack-lead-a" data-label="Model"><span class="model-name">${t(ta(a.model))}</span><span class="sub">${t(xa(a.provider))}</span></td>
      <td class="r num stack-pair" data-label="Tokens"><span class="stack-val">${ut(a.tokens)}<span class="range">${Jt(a.share)} of tokens</span></span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${e.mid}<span class="range">${e.rangeNum} ${e.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${o.mid}<span class="range">${o.rangeNum} ${o.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${m.mid}<span class="range">${m.rangeNum} ${m.unit}</span></span></td>
    </tr>`}).join(""),qt=`<section class="panel" aria-label="Top models">
    <div class="panel-head"><h2 class="section-title">Top models</h2><span class="pill pill-estimated">Estimated</span></div>
    ${x.models.length===0?'<p class="hint">No model rows in these saved results.</p>':`<div class="table-wrap stack-wrap">
      <table class="table stack-table">
        <caption class="sr-only">Top models by energy use</caption>
        <thead><tr><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${Kt}</tbody>
      </table>
    </div>`}
  </section>`,Vt=x.regions.slice(0,5).map(a=>{let e=A(a.energy,"energy"),o=A(a.water,"water"),m=A(a.co2,"co2");return`<tr>
      <td class="stack-lead-a" data-label="Data center"><span class="model-name">${t(a.name)}</span><span class="sub">${t(a.operator)} · ${t(a.region||a.country)}</span></td>
      <td class="r num stack-pair" data-label="Token share"><span class="stack-val">${Jt(a.share)}<span class="range">of tokens</span></span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${e.mid}<span class="range">${e.rangeNum} ${e.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${o.mid}<span class="range">${o.rangeNum} ${o.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${m.mid}<span class="range">${m.rangeNum} ${m.unit}</span></span></td>
    </tr>`}).join(""),Yt=`<section class="panel" aria-label="Top regions">
    <div class="panel-head"><h2 class="section-title">Top regions</h2><span class="pill pill-estimated">Likely</span></div>
    ${x.regions.length===0?'<p class="hint">No region rows in these saved results.</p>':`<div class="table-wrap stack-wrap">
      <table class="table stack-table">
        <caption class="sr-only">Top data centers by energy use</caption>
        <thead><tr><th scope="col">Data center</th><th scope="col" class="r">Token share</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${Vt}</tbody>
      </table>
    </div>`}
  </section>`,s=c.map(a=>{let e=a.result&&a.result.region,o=e&&e.mode==="selected"?` · Region ${t(e.name||e.code)}`:"",m=a.result&&a.result.routing||a.routing||null,k=m&&m.pair?m.pair:"",N=m&&m.line&&Ea(m).line||"",q=k?`Period ${t(a.range.from)} to ${t(a.range.to)} · ${t(k)}`:`Period ${t(a.range.from)} to ${t(a.range.to)}${o}`,st=N?`${q} · ${t(N)}`:q,nt=A(a.energy,"energy"),Gt=A(a.water,"water"),_t=A(a.co2,"co2"),Pa=(a.models||[]).map(ja=>ta(ja)).join(", ")||"Unknown model",Ua=i.confirmDeleteId===a.id?`<tr class="confirm-row stack-confirm">
      <td colspan="7" class="stack-span">
        <div class="confirm-row-in">
          <p class="hint grow">Delete this saved result (${t(a.range.from)} to ${t(a.range.to)})? This cannot be undone.</p>
          <div class="row-actions">
            ${Dt(n,"exports")?`<button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="json" data-id="${t(a.id)}">Export first (JSON)</button><button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="csv" data-id="${t(a.id)}">Export first (CSV)</button>`:""}
            <button type="button" class="btn btn-danger btn-sm" data-action="delete-saved-confirm" data-id="${t(a.id)}">Delete</button>
            <button type="button" class="btn btn-secondary btn-sm" data-action="delete-saved-cancel">Cancel</button>
          </div>
        </div>
      </td>
    </tr>`:"";return`<tr>
      <td class="num stack-lead-a" data-label="Saved">${t(a.day||String(a.savedAt).slice(0,10))}</td>
      <td class="stack-pair" data-label="Model"><span class="stack-val"><span class="model-name">${t(Pa)}</span><span class="sub" data-saved-pair="${t(k)}"${N?` data-saved-routing="${t(N)}"`:""}>${st}</span></span></td>
      <td class="r num stack-pair" data-label="Tokens"><span class="stack-val">${ut(a.tokens&&a.tokens.total||0)}</span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${nt.mid}<span class="range">${nt.rangeNum} ${nt.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${Gt.mid}<span class="range">${Gt.rangeNum} ${Gt.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${_t.mid}<span class="range">${_t.rangeNum} ${_t.unit}</span></span></td>
      <td class="r stack-action"><div class="row-actions"><button type="button" class="btn btn-secondary btn-sm" data-action="open-saved" data-id="${t(a.id)}">Open</button><button type="button" class="btn btn-quiet btn-sm" data-action="delete-saved-ask" data-id="${t(a.id)}">Delete</button></div></td>
    </tr>${Ua}`}).join(""),r=`<section class="panel" aria-label="Saved results list">
    <div class="panel-head"><h2 class="section-title">Saved results</h2><span class="pill pill-measured">${c.length}</span></div>
    ${i.savedNote?`<p class="hint mt8" role="status">${t(i.savedNote)}</p>`:""}
    <div class="table-wrap stack-wrap mt12">
      <table class="table stack-table saved-table">
        <caption class="sr-only">Saved result rows</caption>
        <thead><tr><th scope="col">Saved</th><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
        <tbody>${s}</tbody>
      </table>
    </div>
  </section>`;return`<div class="stack">
    ${j}
    <section aria-label="Dashboard period">${Y}</section>
    ${F}
    ${f}
    ${Ht}
    <div class="dash-cols">
      ${qt}
      ${Yt}
    </div>
    ${r}
    ${G}
  </div>`}async function Wa(i,n){let d=i.integrations&&i.integrations.apps||{},v=i.fields||{},u=[{id:"slack",name:"Slack",label:"Channel",def:"#ai-footprint",opts:[["daily","Daily summary"],["weekly","Weekly summary"]]},{id:"sheets",name:"Google Sheets",label:"Spreadsheet",def:"AI footprint",opts:[["save","On save"],["daily","Daily"]]},{id:"webhook",name:"Webhook",label:"Endpoint URL",def:"https://hooks.myteam.dev/kleen",opts:[["save","On save"],["daily","Daily"]]}],y=i.intTestSaved||{};return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
      <h1>Integrations</h1>
      <p class="lead"><span class="pill pill-optional">Preview</span> Slack, Google Sheets and webhook settings.</p>
    </div>
    <div class="int-list">${u.map(l=>{let g=d[l.id],$=!!(g&&g.connected),w=$?"":String(v[`int-${l.id}-target`]||""),T=!$&&w.trim()!=="",c=$?g.target:w,S=$?g.when||l.opts[0][0]:v[`int-${l.id}-when`]||l.opts[0][0],C=i.integrationSaved&&i.integrationSaved.app===l.id?i.integrationsNote:"",x=$?"saved":T?"dirty":"not saved";return`<section class="int-row" aria-label="${t(l.name)}" data-status="${x}">
        <div class="int-id">
          <h2 class="int-name">${t(l.name)}</h2><span class="int-state">${$?"Saved":T?"Unsaved changes":"Not saved"}</span>
        </div>
        <div class="int-form">
          <label><span class="field-label">${t(l.label)}</span><input class="input" id="int-${l.id}-target" data-field="int-${l.id}-target" type="${l.id==="webhook"?"url":"text"}" inputmode="${l.id==="webhook"?"url":"text"}" enterkeyhint="done" value="${t(c)}" placeholder="Example: ${t(l.def)}" autocomplete="off"${$?" disabled":""}></label>
          <label><span class="field-label">When</span><select class="input" id="int-${l.id}-when" data-field="int-${l.id}-when"${$?" disabled":""}>${l.opts.map(([h,R])=>`<option value="${h}"${S===h?" selected":""}>${R}</option>`).join("")}</select></label>
        </div>
        <div class="int-act">
          <p class="row-actions">${$?`<button type="button" class="btn btn-secondary btn-sm${y[l.id]?" btn-wrap":""}" data-action="int-test" data-id="${l.id}">${y[l.id]?"Saved to Inbox":"Save test to Inbox"}</button><button type="button" class="btn btn-quiet btn-sm" data-action="int-disconnect" data-id="${l.id}">Remove</button>`:T?`<button type="button" class="btn btn-primary btn-sm" data-action="int-connect" data-id="${l.id}">Save in browser</button>`:`<button type="button" class="btn btn-secondary btn-sm" data-action="int-connect" data-id="${l.id}" disabled aria-disabled="true">Save in browser</button>`}</p>
          ${C?`<p class="hint mt8" data-int-result role="status">${t(C)}</p>`:""}
        </div>
      </section>`}).join("")}</div>
  </div>`}var Ut=[["value","Value",12],["impactLite","Impact Lite",16],["impact","Impact",20]];async function Fa(i,n){let{default:d}=await import("./ledger-payments.YKKQE7UK.js"),v=bt(n,at()),u=Et(v),b=Lt(u).totals,l=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Carbon</p>
    <h1>Carbon test batches</h1>
    <p class="lead">${b.count>0?"Saved results estimate CO2. Test orders are whole-tonne test batches, separate from saved results.":"No saved result linked - test order only."} Public ledger batches are demo test batches with no registry record.</p>
  </div>`,g=A(b.co2,"co2"),$=b.co2.mid/1e6,w=b.co2.low/1e6,T=b.co2.high/1e6,c=p=>X(p,3),S=p=>Number(p)>0&&Number(p)<.001?"<0.001":c(p),C=(p,L)=>{let H=Number(p),z=Number(L);return z>0&&z<.001?"<0.001":`${H>0&&H<.001?"<0.001":c(H)} – ${c(z)}`},x=p=>`${(Number(p)||0).toLocaleString("en-US",{minimumFractionDigits:1,maximumFractionDigits:1})} kg`,h=b.count===0?`<section class="panel empty-state" aria-label="No saved usage">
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
            <div class="stat-head"><span class="stat-name">Saved CO2 in tonnes (tCO2e)</span><span class="pill pill-optional">1 tCO2e test batch = 1,000 kg CO2</span></div>
            <div class="stat-big">${S($)} tCO2e</div>
            <div class="stat-range">Range ${C(w,T)} tCO2e</div>
          </div>
        </div>
        <p class="hint mt8">These are tCO2e test batch estimates, not registry credits; public ledger batches are demo test batches with no registry record.</p>
      </section>`,R=It().filter(p=>p.kind==="credit"),U=R.reduce((p,L)=>p+(Number(L.tonnes)||0),0),B=R.reduce((p,L)=>p+(Number(L.amountUsd)||0),0),V=i.fields||{},W=V["cr-portfolio"]||"value",Y=V["cr-tonnes"]!==void 0?V["cr-tonnes"]:"1",Z=Ut.find(p=>p[0]===W)||Ut[0],F=Number(Y)>0?Number(Y)*Z[2]:0,j=R.map(p=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${t(ht(p))}</td>
      <td class="stack-pair" data-label="Order"><span class="stack-val"><span class="model-name">${t(p.id)}</span><span class="sub">${t(p.portfolioName||p.portfolio)}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${t(X(Number(p.tonnes)||0,3))} t</span></td>
      <td class="r num stack-pair" data-label="Amount"><span class="stack-val">${t(ot(Number(p.amountUsd)||0))}</span></td>
      <td class="r stack-action"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${t(p.id)}">Download receipt</button></td>
    </tr>`).join(""),G=d.filter(p=>p.status==="paid"),O=p=>sa(p,"Not issued (test ledger)"),f=p=>{let L=[];return L.push(`Project ${O(p.projectName)}`),L.push(`Registry ${O(p.registryName)}`),L.push(`Retirement date ${O(p.retirementDate)}`),L.join(" · ")},E=G.map(p=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${t(La(p.ts))}</td>
      <td class="stack-pair" data-label="Batch"><span class="stack-val"><span class="model-name">${t(p.id)}</span><span class="sub">${t(p.portfolioName||p.portfolio)}</span>${f(p)?`<span class="batch-registry-note">${t(f(p))}</span>`:""}</span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${t(x(p.paidOffKg||p.kg))}</span></td>
      <td class="stack-pair" data-label="Reference"><span class="stack-val">${t(sa(p.referenceId))}</span></td>
    </tr>`).join("");return`<div class="stack">
    ${l}
    ${h}
    <div class="dash-cols">
      <section class="panel" aria-label="Test order">
        <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-optional">1 tCO2e test batch = 1,000 kg CO2</span></div>
        <p class="hint mt8" data-test-batch-note><strong>Whole-tonne test batch.</strong> This test order buys a separate test batch (default 1 tCO2e = 1,000 kg CO2)${b.count>0?`; it is not the saved result amount (${t(g.mid)})`:""}. Change the tonnes below to order a different test batch size.</p>
        <div class="int-form">
          <label><span class="field-label">Portfolio</span><select class="input" id="cr-portfolio" data-field="cr-portfolio">${Ut.map(([p,L,H])=>`<option value="${p}"${W===p?" selected":""}>${L} · $${H} per tonne</option>`).join("")}</select></label>
          <label><span class="field-label">Test batch size (tonnes)</span><input class="input mono" id="cr-tonnes" data-field="cr-tonnes" type="number" inputmode="decimal" enterkeyhint="done" autocomplete="off" min="0.01" step="0.01" value="${t(Y)}"></label>
        </div>
        <p class="hint mt8">Test order total: <strong class="mono" id="cr-total">${t(ot(F))}</strong></p>
        <p class="hint mt8">Batch weights are rounded to the nearest kg; portfolio prices are assumptions.</p>
        <p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="credits-buy">Start test order</button></p>
        ${i.creditsNote?`<p class="hint mt8" role="status">${t(i.creditsNote)}</p>`:""}
      </section>
      <section class="panel" aria-label="Test receipts">
        <div class="panel-head"><h2 class="section-title">Test receipts</h2><span class="pill pill-measured">${R.length}</span></div>
        ${R.length===0?'<p class="hint">No test orders yet.</p>':`<p class="hint">Test tonnes: <strong class="mono">${t(X(U,3))} tCO2e</strong> · ${t(ot(B))}.</p><div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Carbon test batch receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">CO2</th><th scope="col" class="r">Amount</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${j}</tbody></table></div>`}
      </section>
    </div>
    <section class="panel" aria-label="Carbon ledger">
      <div class="panel-head"><h2 class="section-title">Public ledger test batches</h2><span class="pill pill-measured">${G.length} demo test</span></div>
      <p class="hint mt8">Demo test batches with no registry record.</p>
      ${E?`<div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Public ledger test batches</caption><thead><tr><th scope="col">Date</th><th scope="col">Batch</th><th scope="col" class="r">CO2</th><th scope="col">Reference</th></tr></thead><tbody>${E}</tbody></table></div>`:""}
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="${lt("/kleen/ledger/")}">View the public ledger</a></p>
    </section>
  </div>`}function Ha(i,n){let d=n&&Array.isArray(n.members)?n.members:[];return[{id:"self",email:i.email||"Account",role:i.role,status:"active",self:!0},...d]}function Ka(i,n){let d=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Team</h1>
    <p class="lead">Members, roles and seats in this workspace.</p>
  </div>`;if(!Dt(n,"teamDashboard"))return`<div class="stack">${d}
      <section class="panel lock-box" aria-label="Team is locked on Business">
        <div class="lock-head"><h2 class="section-title">Team is locked on Business</h2><span class="pill pill-optional">Locked</span></div>
        <p class="lock-line mt8">Team holds a shared member list, roles and ${D.business.seats} seats.</p>
        <p class="hint mt8">Business unlocks the team list, roles and ${D.business.seats} seats. You are on ${t(Q(n).name)}.</p>
        <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">See Business plans</a></p>
      </section>
    </div>`;let v=Q(n),u=Ha(n,i.team),y=Ot(n,i.team),b=v.seats,l=typeof b=="number"&&y>=b,g=u[0],$=va(n),w=ya(n)&&kt(n),T=u.map(h=>{let R=!!h.self,U;return R||!$?U=`<span class="role-tag">${t(zt(h.role))}</span>`:U=`<select class="input input-sm" data-role-for="${t(h.id)}" aria-label="Role for ${t(h.email)}">
        <option value="owner" ${h.role==="owner"?"selected":""}>Owner</option>
        <option value="member" ${h.role==="member"?"selected":""}>Member</option>
        <option value="viewer" ${h.role==="viewer"?"selected":""}>Viewer</option>
      </select>`,`<tr>
      <td class="stack-lead-a" data-label="Person"><span class="model-name">${t(h.email)}</span>${R?'<span class="sub">You</span>':""}</td>
      <td class="stack-pair" data-label="Role"><span class="stack-val">${U}</span></td>
      <td class="stack-pair" data-label="Status"><span class="stack-val"><span class="pill ${h.status==="active"?"pill-connected":"pill-off"}">${h.status==="active"?"Active":"In team list"}</span></span></td>
      <td class="r stack-action">${!R&&$?`<button type="button" class="btn btn-quiet btn-sm" data-action="team-remove" data-id="${t(h.id)}" aria-label="Remove ${t(h.email)}">Remove</button>`:""}</td>
    </tr>`}).join(""),c=typeof b=="number"?`${y} of ${b} included ${b===1?"seat":"seats"} used.`:`${y} ${y===1?"seat":"seats"} used. Seats for ${t(v.name)} are set by custom terms.`,S=i.fields||{},C=S["team-role-select"]==="viewer"?"viewer":"member",x=kt(n)?w?`<div class="invite-grid">
          <label><span class="field-label">Email</span><input class="input" id="team-email" data-field="team-email" type="email" inputmode="email" enterkeyhint="send" autocomplete="off" placeholder="name@company.com" value="${t(S["team-email"]||"")}"></label>
          <label><span class="field-label">Role</span><select class="input" id="team-role-select" data-field="team-role-select">
            <option value="member" ${C==="member"?"selected":""}>Member</option>
            <option value="viewer" ${C==="viewer"?"selected":""}>Viewer</option>
          </select></label>
          <div class="invite-act"><button type="button" class="btn btn-primary" data-action="team-invite"${l?' disabled aria-disabled="true"':""}>Add to team list</button></div>
        </div>
        ${l?`<p class="hint mt8">All included seats are in use.${typeof v.seats=="number"?" More seats are available on Enterprise.":""}</p>`:""}`:`<p class="hint">${t(it(n)||"Only owners and members can invite.")}</p>`:`<p class="hint">${t(it(n))}</p>`;return`<div class="stack">
    ${d}
    ${At(n)}
    <section class="panel" aria-label="Seats">
      <div class="panel-head"><h2 class="section-title">Seats</h2><span class="pill pill-measured">${t(v.name)}</span></div>
      <p class="hint">${c}</p>
      <div class="meter mt12" role="img" aria-label="${y} of ${typeof b=="number"?b:"custom"} seats used">
        <div class="meter-track"><span class="meter-fill" style="width:${typeof b=="number"?Math.min(100,Math.round(y/b*100)):y>0?100:0}%"></span></div>
        <div class="meter-meta"><span>${y} used</span><span>${typeof b=="number"?`${b} included`:"Custom terms"}</span></div>
      </div>
    </section>
    <section class="panel" aria-label="View as role">
      <div class="panel-head"><h2 class="section-title">Your role</h2></div>
      <div class="period-row mt12">
        <div class="seg" role="group" aria-label="View as role">
          ${["owner","member","viewer"].map(h=>`<button type="button" data-action="set-role" data-role="${h}" aria-pressed="${n.role===h}">${zt(h)}</button>`).join("")}
        </div>
      </div>
      ${it(n)?`<p class="hint mt8">${t(it(n))}</p>`:""}
    </section>
    <section class="panel" aria-label="Members">
      <div class="panel-head"><h2 class="section-title">Members</h2><span class="pill pill-measured">${u.length}</span></div>
      <div class="table-wrap stack-wrap">
        <table class="table stack-table team-table">
          <caption class="sr-only">Team members</caption>
          <thead><tr><th scope="col">Email</th><th scope="col">Role</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
          <tbody>${T}</tbody>
        </table>
      </div>
      ${i.teamMemberNote?`<p class="hint mt8" role="status">${t(i.teamMemberNote)}</p>`:""}
    </section>
    <section class="panel" aria-label="Invite">
      <div class="panel-head"><h2 class="section-title">Add to team list</h2><span class="pill pill-optional">Team list</span></div>
      <div class="mt12">${x}</div>
      ${i.teamInviteNote?`<p class="hint mt8" role="status">${t(i.teamInviteNote)}</p>`:""}
    </section>
  </div>`}function qa(i,n){let d=Q(n),v=ua(n),u=ma(n),y=at(),b=bt(n,y).length,l=Object.keys(i.keys||{}).filter(s=>i.keys[s]).length,g=Ot(n,i.team),$=$a(n),w=ba(n),T=ha(n),c=n.plan==="trial"?w?`<section class="panel lock-box" aria-label="Trial ended"><p class="hint">Trial ended ${t(Zt(n))}. You are on Free.</p></section>`:`<section class="panel trial-panel" aria-label="Trial countdown"><p class="hint"><strong class="k-inline">Trial:</strong> ${T} ${T===1?"day":"days"} left, ends ${t(Zt(n))}.</p></section>`:"",S=s=>na(s,"/kleen/#/billing"),C=u==="personal"||u==="business",x=!!n.canceled,h=n.renewalAt||(n.purchasedAt?n.purchasedAt+30*Oa:null),R=n.accessEnds||h,U=$t(R),B=$t(h),V=tt.indexOf(u),W=u==="business"?"personal":u==="personal"||u==="trial"?"free":"",Y=tt.map(s=>{let r=D[s],a=u===s,e="";return a?e="":s==="trial"?e=u==="free"?n.signedIn?'<button type="button" class="btn btn-primary btn-sm" data-action="start-trial">Start 14 day trial</button>':`<a class="btn btn-primary btn-sm" href="${S("Trial")}">Start 14 day trial</a>`:'<button type="button" class="btn btn-quiet btn-sm" disabled aria-disabled="true" title="Trial is available on Free">Start 14 day trial</button>':s==="personal"?e=u==="business"?'<button type="button" class="btn btn-quiet btn-sm" data-action="downgrade-ask" data-plan="personal">Downgrade to Personal</button>':'<button type="button" class="btn btn-primary btn-sm" data-action="checkout-plan" data-plan="personal">Choose Personal</button>':s==="business"?e='<button type="button" class="btn btn-primary btn-sm" data-action="checkout-plan" data-plan="business">Choose Business</button>':s==="free"?e=n.signedIn&&V>tt.indexOf("free")?'<button type="button" class="btn btn-quiet btn-sm" data-action="downgrade-ask" data-plan="free">Switch to Free</button>':"":e=`<a class="btn btn-secondary btn-sm" href="${lt("/kleen/contact/")}">Contact Kleen</a>`,`<div class="plan-card${a?" is-current":""}" role="group" aria-label="${t(r.name)} plan${a?", current plan":""}">
      <span class="plan-top"><span class="plan-name">${t(r.name)}</span></span>
      <span class="plan-who">${t(r.who)}</span>
      <span class="plan-price">${t(r.price)}</span>
      <div class="plan-act">${a?'<span class="plan-current">Current</span>':e}</div>
    </div>`}).join(""),Z=n.signedIn&&n.role!=="owner"?it(n)||"Only an owner can change the plan.":"";function F(s,r,a=null,e=!1){let o=typeof a=="number";return`<div class="usage-row${o?" has-meter":""}">
      <div class="usage-top">
        <span class="usage-name">${t(s)}</span>
        ${e?'<span class="pill pill-optional">Locked</span>':""}
        ${o?`<span class="usage-meter" aria-hidden="true"><span style="width:${a}%"></span></span>`:""}
        <span class="usage-val num">${t(r)}</span>
      </div>
    </div>`}let j=d.maxSavedResults,G=typeof j=="number",O=G&&j>0?Math.min(100,Math.round(b/j*100)):null,f=G?`${b} / ${j}`:`${b} / Unlimited`,E=d.historyDays?`${d.historyDays} days`:"Full history",p=typeof d.seats=="number",L=d.teamDashboard&&p&&d.seats>0?Math.min(100,Math.round(g/d.seats*100)):null,H=!d.teamDashboard,z=!d.apiKeys,et=H?Nt("teamDashboard"):p?`${g} / ${d.seats}`:`${g} / Custom seats`,xt=d.apiKeys?`${l} connected`:Nt("apiKeys"),ct=Tt(n),vt=!d.exports,I=d.exports?"On":ct?"Last export only":Nt("exports"),rt=`<section class="panel" aria-label="Usage against plan limits">
    <div class="panel-head"><h2 class="section-title">Usage against plan limits</h2></div>
    <div class="usage-list">
      ${F("Saved results",f,O)}
      ${F("History kept",E)}
      ${F("Seats in team list",et,L,H)}
      ${F("Provider keys",xt,null,z)}
      ${F("Exports",I,null,vt)}
    </div>
  </section>`,jt=(s,r)=>`<svg class="cmp-mark" role="img" aria-label="${t(s)}: Yes for ${t(r)}" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>`,Bt=(s,r)=>`<svg class="cmp-mark is-no" role="img" aria-label="${t(s)}: No for ${t(r)}" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 6l12 12M18 6l-12 12"/></svg>`,P=(s,r,a)=>a?jt(s.name,r):Bt(s.name,r),St=[["Who it is for",s=>t(s.who)],["Price",s=>t(s.price)],["Account",s=>t(s.account)],["Enter tokens by hand",(s,r)=>P(s,r,!0)],["Provider keys",(s,r)=>P(s,r,s.apiKeys)],["History kept",s=>t(s.historyDays?`${s.historyDays} days`:"Full")],["Saved results",s=>t(s.maxSavedResults?String(s.maxSavedResults):"Unlimited")],["Exports (JSON and CSV)",(s,r)=>P(s,r,s.exports)],["API and SDK",()=>"Preview"],["Integrations",()=>"Preview"],["Carbon credit purchase",()=>"Test"],["Seats in team list",s=>t(s.teamDashboard?typeof s.seats=="number"?s.id==="business"?`${s.seats} seats included`:String(s.seats):"Custom seats":"No team list")],["Team workspace and dashboard",(s,r)=>P(s,r,s.teamDashboard)]],M=["free","personal"],dt=(s,r)=>`<label class="compare-m-pick"><span class="compare-m-label">Plan ${s.toUpperCase()}</span><select class="input compare-m-select" data-compare-select="${s}" aria-label="Plan ${s.toUpperCase()}">${tt.map(a=>`<option value="${t(D[a].name)}"${a===r?" selected":""}>${t(D[a].name)}</option>`).join("")}</select></label>`,Ct=`<div class="matrix-compact" data-compare-m>
      <div class="compare-m-picks">${dt("a",M[0])}${dt("b",M[1])}</div>
      <table class="compare-m-table">
        <caption class="sr-only">Compare two Kleen plans</caption>
        <thead><tr><th scope="col">Feature</th>${M.map((s,r)=>`<th scope="col" data-compare-head="${r===0?"a":"b"}">${t(D[s].name)}</th>`).join("")}</tr></thead>
        <tbody>
          ${St.map(([s,r])=>`<tr><th scope="row">${t(s)}</th>${M.map((a,e)=>{let o=r(D[a],s);return`<td${/class="cmp-mark is-no"/.test(o)?' class="no"':/class="cmp-mark"/.test(o)?' class="yes"':""} data-compare-cell="${e===0?"a":"b"}">${o}</td>`}).join("")}</tr>`).join("")}
        </tbody>
      </table>
    </div>`,K=`<section class="panel" aria-label="Plan matrix">
    <div class="panel-head"><h2 class="section-title">Compare plans</h2><span class="pill pill-optional">Prices</span></div>
    <p class="hint mt8 matrix-note">Carbon test batch orders are demo test orders with no registry record.</p>
    <div class="table-wrap matrix-wrap">
      <table class="table matrix-table">
        <caption class="sr-only">Compare plans</caption>
        <thead><tr><th scope="col">Feature</th>${tt.map(s=>`<th scope="col" class="${s===u?"is-current":""}">${t(D[s].name)}${s===u?'<span class="sub">Current</span>':""}</th>`).join("")}</tr></thead>
        <tbody>
          ${St.map(([s,r])=>`<tr><th scope="row">${t(s)}</th>${tt.map(a=>`<td class="${a===u?"is-current":""}" data-plan="${t(D[a].name)}">${r(D[a],s)}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
      ${Ct}
    </div>
  </section>`,_=s=>{let r=d,a=D[s];if(!a)return"";let e=m=>m?"On":"Locked",o=[];return r.price!==a.price&&o.push(["Price",`${r.price} -> ${a.price}`]),r.historyDays!==a.historyDays&&o.push(["History kept",`${r.historyDays?`${r.historyDays} days`:"Full"} -> ${a.historyDays?`${a.historyDays} days`:"Full"}`]),o.push(["Saved results",`${typeof r.maxSavedResults=="number"?r.maxSavedResults:"Unlimited"} -> ${typeof a.maxSavedResults=="number"?a.maxSavedResults:"Unlimited"}`]),r.exports!==a.exports&&o.push(["Exports (JSON and CSV)",`${e(r.exports)} -> ${e(a.exports)}`]),r.apiKeys!==a.apiKeys&&o.push(["Provider keys",`${e(r.apiKeys)} -> ${e(a.apiKeys)}`]),r.teamDashboard!==a.teamDashboard&&o.push(["Team workspace and dashboard",`${e(r.teamDashboard)} -> ${e(a.teamDashboard)}`]),r.seats!==a.seats&&o.push(["Seats",`${typeof r.seats=="number"?r.seats:"Custom"} -> ${typeof a.seats=="number"?a.seats:"Custom"}`]),r.support!==a.support&&o.push(["Support",`${r.support} -> ${a.support}`]),o.map(([m,k])=>`<tr><th scope="row">${t(m)}</th><td>${t(k)}</td></tr>`).join("")},yt=i.downgrade&&D[i.downgrade]&&i.downgrade!==u&&tt.indexOf(i.downgrade)<V?(()=>{let s=D[i.downgrade],r=!s.exports&&d.exports?"Last export stays available for 30 days.":"";return`<section class="panel lock-box" aria-label="Downgrade preview">
      <div class="lock-head"><h2 class="section-title">Downgrade to ${t(s.name)}?</h2><span class="pill pill-optional">Before you confirm</span></div>
      <p class="hint mt8">What changes:</p>
      <div class="table-wrap mt12" tabindex="0" role="region" aria-label="Downgrade changes">
        <table class="table"><caption class="sr-only">Plan changes after downgrade</caption><thead><tr><th scope="col">Feature</th><th scope="col">Now -> After</th></tr></thead><tbody>${_(i.downgrade)}</tbody></table>
      </div>
      <p class="hint mt8">${r}${r?" Older or over-limit data stays hidden.":""}</p>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="downgrade-confirm" data-plan="${t(i.downgrade)}">Confirm downgrade to ${t(s.name)}</button>
        <button type="button" class="btn btn-secondary" data-action="downgrade-cancel">Keep ${t(d.name)}</button>
      </div>
    </section>`})():"",mt=It(),Wt=mt.map(s=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${t(ht(s))}</td>
      <td class="stack-pair" data-label="Order"><span class="stack-val"><span class="model-name">${t(s.id)}</span><span class="sub">${t(s.title)}</span></span></td>
      <td class="r num stack-pair" data-label="Amount"><span class="stack-val">${t(Mt(s.amountUsd))}</span></td>
      <td class="r stack-action"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${t(s.id)}">Download receipt</button></td>
    </tr>`).join(""),Ft=`<section class="panel" aria-label="Receipts">
    <div class="panel-head"><h2 class="section-title">Receipts</h2><span class="pill pill-measured">${mt.length}</span></div>
    ${mt.length===0?'<p class="hint mt8">No receipts yet.</p>':`<div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Plan and credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">Amount</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${Wt}</tbody></table></div>`}
  </section>`,gt=Ma(),Ht=ct?`<section class="panel" aria-label="Last export">
    <div class="panel-head"><h2 class="section-title">Last export</h2><span class="pill pill-optional">30 day access</span></div>
    <p class="hint">Available until ${t($t(n.exportGraceUntil))}.</p>
    ${gt?`<p class="hint mt8">${t(gt.name)} · saved ${t(String(gt.at||"").slice(0,10))}</p><p class="mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="export-last">Download last export</button></p>`:'<p class="hint mt8">No export file saved before the downgrade.</p>'}
  </section>`:"",Kt=n.signedIn?`<p class="hint mt8">Signed in as ${t(n.email||"Account")}.</p>`:n.email?`<p class="hint mt8">Signed out. ${t(n.email)}. <a href="${pa}">Sign in</a></p>`:'<p class="hint mt8">Browser only. No account yet.</p>',qt=C?`<div class="mt12">
    ${x?`<p class="hint"><strong class="k-inline">Renewal canceled.</strong> ${t(d.name)} stays active until ${t(U)}.</p>
         <p class="mt8"><button type="button" class="btn btn-secondary btn-sm" data-action="resume-renewal">Resume renewal</button></p>`:`<p class="hint"><strong class="k-inline">Renewal:</strong> ${B?t(B):"not set"}.</p>`}
    <div class="row-actions mt12">
      ${x?"":'<button type="button" class="btn btn-secondary btn-sm" data-action="cancel-renewal">Cancel renewal</button>'}
      ${W?`<button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="${t(W)}">Downgrade to ${t(D[W].name)}</button>`:""}
    </div>
  </div>`:u==="trial"&&W?'<div class="row-actions mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="free">Downgrade to Free</button></div>':"",Vt=`<section class="panel" aria-label="Kleen Chat preview">
    <div class="panel-head"><h2 class="section-title">Kleen Chat</h2><span class="pill pill-optional">Preview</span></div>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="${lt("/kleen/mockup/chat/")}">Open Kleen Chat preview</a></p>
  </section>`,Yt=`${d.price}.`;return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Billing</h1>
      <p class="lead">Current plan, usage and limits. Carbon test batches are demo test orders with no registry record.</p>
    </div>
    ${c}
    <section class="panel" aria-label="Current plan">
      <div class="panel-head"><h2 class="section-title">Current plan</h2><span class="pill pill-measured">${t(d.name)}</span></div>
      <p class="hint"><strong class="k-inline">${t(d.name)}</strong> · ${t(Yt)}</p>
      ${Kt}
      ${qt}
      ${yt}
    </section>
    ${Ht}
    ${Ft}
    <section class="panel" aria-label="Change plan">
      <div class="panel-head"><h2 class="section-title">Change plan</h2></div>
      ${Z?`<p class="hint">${t(Z)}</p>`:""}
      <p class="hint plans-demo-line">Demo price · test checkout.</p>
      <div class="plan-grid mt12">${Y}</div>
    </section>
    ${rt}
    ${Vt}
    ${K}
  </div>`}function Va(i,n){let d=i.checkout;if(!d)return'<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Checkout</h1></div><section class="panel"><p class="hint">No checkout is open.</p><p class="mt12"><a class="btn btn-primary" href="#/billing">Go to Billing</a></p></section></div>';if(d.receiptId){let c=Ra(d.receiptId);if(c){let S=Number(c.tonnes)||0,C=c.kind==="credit"?`${X(S,3)} tCO2e test batch (not retired)`:`${D[c.plan||"personal"]?D[c.plan||"personal"].name:"Kleen"} plan test order`;return`<div class="stack">
        <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Test receipt</h1><p class="lead">${t(c.id)}</p></div>
        <section class="panel" aria-label="Test receipt" data-receipt="${t(c.id)}">
          <div class="panel-head"><h2 class="section-title">${t(c.title)}</h2><span class="pill pill-measured">${t(c.id)}</span></div>
          <div class="mt12">
            ${J("Order number",t(c.id))}
            ${J("Test amount",t(Mt(c.amountUsd)))}
            ${J("Date",t(ht(c)))}
            ${J("Item",t(C))}
            ${J("Status","Test order")}
            ${c.kind==="credit"?`${J("Reference",t(c.referenceId||wt))}${J("Project",t(c.projectName||wt))}${J("Registry",t(c.registryName||wt))}${J("Retirement date",t(c.retirementDate||wt))}`:""}
            ${c.cardLast4?J("Card",`test card ending ${t(c.cardLast4)}`):""}
          </div>
          <div class="row-actions mt12">
            <button type="button" class="btn btn-primary" data-action="download-receipt" data-id="${t(c.id)}">Download receipt</button>
            <a class="btn btn-secondary" href="#/billing">Go to Billing</a>
            ${c.kind==="credit"?'<a class="btn btn-secondary" href="#/carbon">Go to Carbon</a>':""}
          </div>
        </section>
      </div>`}}let v=d.kind==="credit",u=v?null:D[d.plan]||D.personal,y=v?Number(d.amountUsd)||0:da[d.plan]||0,b=v?`${X(Number(d.tonnes)||0,3)} tCO2e test batch`:`${u.name} test order`,l=Number(d.tonnes)||0,g=v?`${d.portfolioName||"Carbon"} portfolio · ${X(l,3)} tCO2e test batch at $${d.pricePerTonne} per tonne. Not a registry credit.`:`$${y} per month for the ${u.name} plan.`,$=i.fields||{},w=i.checkoutError?`<p class="key-status error mt8" role="alert">${t(i.checkoutError)}${i.checkoutOffline?' <button type="button" class="btn btn-secondary btn-sm" data-action="checkout-confirm">Retry</button>':""}</p>`:"",T=v?"#/carbon":"#/billing";return`<div class="stack checkout">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Checkout</p>
      <h1>Test checkout</h1>
      <p class="lead">${t(g)}</p>
    </div>
    <section class="panel" aria-label="Test order summary">
      <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-measured">${t(b)}</span></div>
      <p class="hint mt8">Test total <strong class="mono">${t(ot(y))}</strong></p>
    </section>
    <section class="panel" aria-label="Card details">
      <div class="panel-head"><h2 class="section-title">Card</h2></div>
      <p class="hint">Test card: 4242 4242 4242 4242, any future date, any 3 digits.</p>
      <div class="int-form mt12">
        <label><span class="field-label">Name on card</span><input class="input" id="co-name" data-field="co-name" type="text" autocomplete="off" value="${t($["co-name"]||"")}"></label>
        <label><span class="field-label">Card number</span><input class="input mono" id="co-card" data-field="co-card" type="text" inputmode="numeric" autocomplete="off" placeholder="4242 4242 4242 4242" value="${t($["co-card"]||"")}"></label>
        <label><span class="field-label">Expiry</span><input class="input mono" id="co-exp" data-field="co-exp" type="text" inputmode="numeric" autocomplete="off" placeholder="MM/YY" maxlength="5" value="${t($["co-exp"]||"")}"></label>
        <label><span class="field-label">CVC</span><input class="input mono" id="co-cvc" data-field="co-cvc" type="text" inputmode="numeric" autocomplete="off" placeholder="123" maxlength="4" value="${t($["co-cvc"]||"")}"></label>
      </div>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="checkout-confirm">Confirm test order · ${t(ot(y))}</button>
        <button type="button" class="btn btn-secondary" data-action="checkout-cancel">Cancel</button>
      </div>
      ${i.checkoutError?w:""}
    </section>
  </div>`}function Ya(i,n){let d=Q(n),v=Rt(n),u=kt(n),y=d.workspace&&v&&u,b=d.workspace?null:Qt(n,"workspace"),l=d.workspace?v?"":"Only an owner can rename the workspace.":"",g=fa(n),$=i.fields||{},w=$["ws-name"]!==void 0?$["ws-name"]:g,T=y&&w.trim()!==g.trim(),c=i.location||{},S=new Map;for(let f of i.areas||[])f.kind!=="anchor"&&f.countryCode&&f.country&&S.set(f.countryCode,f.country);let C=[...S.entries()].sort((f,E)=>f[1].localeCompare(E[1])),x='<option value="">No country selected</option>'+C.map(([f,E])=>`<option value="${t(f)}" ${c.country===f?"selected":""}>${t(E)}</option>`).join(""),h="";if(c.country){let f=(i.areas||[]).filter(E=>E.countryCode===c.country&&E.kind!=="anchor");f.length&&(h=`<label><span class="field-label">Area</span><select class="input" id="set-area" data-setting="region-area">
        <option value="">Default area for this country</option>
        ${f.map(E=>`<option value="${t(E.id)}" ${c.area===E.id?"selected":""}>${t(E.site)}</option>`).join("")}
      </select></label>`)}let R=c.country?C.find(([f])=>f===c.country)?.[1]||c.country:"",U=c.place||c.area&&(i.areas||[]).find(f=>f.id===c.area)?.site||R||"Not set",B=d.exports,V=Tt(n),W=B?null:Qt(n,"exports"),Y=B?"JSON. Saved keys are left out.":V?`Last export available until ${$t(n.exportGraceUntil)}.`:"",Z=Rt(n)&&u,F=Z?"":"Only an owner can clear browser data.",j=!!(n.email||n.name||n.plan!=="free"),G=j&&Rt(n)&&u,O=f=>i.settingsNote&&i.noteAt===f?`<p class="hint mt8" role="status">${t(i.settingsNote)}</p>`:"";return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Settings</h1>
      <p class="lead">Workspace, region, units and stored data.</p>
    </div>
    ${At(n)}
    <section class="panel" aria-label="Tour">
      <div class="panel-head"><h2 class="section-title">Tour</h2><span class="pill pill-optional">4 steps</span></div>
      <p class="hint">Name, region, first estimate and connections.</p>
      <p class="mt12"><button type="button" class="btn btn-secondary" id="show-tour-btn" data-action="show-tour">Show the tour</button></p>
    </section>
    <section class="panel" aria-label="Workspace">
      <div class="panel-head"><h2 class="section-title">Workspace</h2>${b?aa(b):`<span class="pill pill-optional">${t(d.name)}</span>`}</div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Workspace name</span><input class="input${y?"":" is-locked"}" id="ws-input" data-field="ws-name" data-ws-value="${t(g)}" type="text" maxlength="60" autocomplete="off" enterkeyhint="done" value="${t(w)}"${y?"":" disabled"}></label>
        <button type="button" class="btn btn-primary" data-action="save-workspace"${T?"":' hidden disabled aria-disabled="true"'}>Save name</button>
      </div>
      ${b?`<div class="row-actions mt8"><a class="btn btn-secondary btn-sm" href="#/billing">${t(b.ctaLabel)}</a></div>`:""}
      ${l?`<p class="hint mt8">${l}</p>`:b?"":'<p class="hint mt8">Shown in the top bar.</p>'}
      ${O("workspace")}
    </section>
    <section class="panel" aria-label="Default region">
      <div class="panel-head"><h2 class="section-title">Default region</h2><span class="pill ${U==="Not set"?"pill-optional":"pill-measured"}">${t(U)}</span></div>
      <p class="hint">Sets the region for Results and Regions.</p>
      <div class="location-grid mt12">
        <label><span class="field-label">Country</span><select class="input" id="set-country" data-setting="region-country"${u?"":" disabled"}>${x}</select></label>
        ${h}
      </div>
      ${O("region")}
    </section>
    <section class="panel" aria-label="Units">
      <div class="panel-head"><h2 class="section-title">Display units</h2><span class="pill pill-optional">Metric</span></div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Units</span><select class="input" id="set-units" disabled aria-disabled="true"><option value="metric">Metric: kWh, L, kg CO2</option></select></label>
      </div>
      <p class="hint mt8">Wh or kWh, L, g or kg.</p>
    </section>
    <section class="panel" aria-label="Export all data">
      <div class="panel-head"><h2 class="section-title">Export all data</h2>${B?'<span class="pill pill-measured">Included</span>':aa(W)}</div>
      ${Y?`<p class="hint">${t(Y)}</p>`:""}
      <div class="row-actions mt12">
        <button type="button" class="btn btn-secondary${B?"":" is-locked"}" data-action="export-all"${B?"":' disabled aria-disabled="true"'}>Export all data (JSON)</button>
        ${W?`<a class="btn btn-secondary" href="#/billing">${V?"Open Billing":t(W.ctaLabel)}</a>`:""}
      </div>
      ${O("export")}
    </section>
    <section class="panel" aria-label="Clear browser data">
      <div class="panel-head"><h2 class="section-title">Clear browser data</h2><span class="pill pill-rejected">Cannot be undone</span></div>
      <p class="hint">Removes saved results, keys, plan, receipts, Inbox items and settings. Opens in a clean Free state.</p>
      ${Z&&i.confirmClear?`<div class="confirm-row mt12"><p class="hint grow">Clear everything stored by Kleen in this browser?</p>${B?'<button type="button" class="btn btn-secondary" data-action="export-all">Export all data first (JSON)</button>':""}<button type="button" class="btn btn-danger" data-action="clear-confirm">Clear everything</button><button type="button" class="btn btn-secondary" data-action="clear-cancel">Cancel</button></div>`:`<p class="mt12"><button type="button" class="btn btn-danger" data-action="clear-ask"${Z?"":' disabled aria-disabled="true"'}>Clear browser data</button></p>`}
      ${F?`<p class="hint mt8">${t(F)}</p>`:""}
    </section>
    <section class="panel" aria-label="Delete account">
      <div class="panel-head"><h2 class="section-title">Delete account</h2>${j?'<span class="pill pill-rejected">Cannot be undone</span>':'<span class="pill pill-optional">None</span>'}</div>
      ${j?`<p class="hint">Deletes ${t(n.email||"this account")} and all Kleen data in this browser. Theme choice stays.</p>
          ${G?i.confirmDelete?'<div class="confirm-row mt12"><p class="hint grow">Delete this account and all Kleen account data in this browser? This cannot be undone.</p><button type="button" class="btn btn-danger" data-action="delete-account-confirm">Delete account and data</button><button type="button" class="btn btn-secondary" data-action="delete-account-cancel">Cancel</button></div>':'<p class="mt12"><button type="button" class="btn btn-danger" data-action="delete-account-ask">Delete account</button></p>':'<p class="hint mt8">Only an owner can delete the account.</p>'}`:'<p class="hint">No account is stored in this browser.</p>'}
    </section>
  </div>`}function Ga(i){return String(i??"").replace(/\s*·\s*/g," · ").replace(/^[ \t]+/,"").replace(/·\u00a0+$/,"")}function _a(i){let n=Ca(),d=n.items,v=Na(n),u=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Inbox</h1>
    <p class="lead">App notifications, newest first.</p>
  </div>`;if(!d.length)return`<div class="stack">
      ${u}
      <section class="panel empty-state walk-host" aria-label="No notifications">
        ${Aa({titleId:"inbox-empty-title",title:"No notifications yet.",lede:"Inbox shows saved results, plan notes and trial reminders. Start with one request.",steps:[["Enter use","Type input and output tokens, or add a provider key."],["Choose region","Keep default routing, or pick a country."],["Compare","Read the range, then save the result for Inbox."]],ctaHtml:'<a class="btn btn-primary" href="#/">Run your first calculation</a>'})}
      </section>
    </div>`;let y=at(),b=d.map(l=>{let g=!l.read,$=l.text;if(l.kind==="saved"&&/Saved one result|Region:|Model routing:|No region selected/.test(l.text)){let c=/^Result saved for (\d{4}-\d{2}-\d{2}) to (\d{4}-\d{2}-\d{2})$/.exec(l.title),S=c?y.find(x=>x.range&&x.range.from===c[1]&&x.range.to===c[2]&&x.result&&x.result.totals):null,C=S?Sa(S.result):"";C&&($=C)}let w="";l.action&&l.action.href?w=`<a class="linkbtn" href="${t(l.action.href)}" data-action="inbox-open-link" data-id="${t(l.id)}">${t(l.action.label)}</a>`:l.action&&l.action.action&&(w=`<button type="button" class="linkbtn" data-action="${t(l.action.action)}" data-id="${t(l.id)}">${t(l.action.label)}</button>`);let T=g?`<button type="button" class="linkbtn" data-action="inbox-read" data-id="${t(l.id)}">Mark read</button>`:'<span class="inbox-read-state">Read</span>';return`<li class="inbox-item${g?" is-unread":""}">
      <span class="inbox-ico" aria-hidden="true">${Da(l.kind)}</span>
      <div class="inbox-main">
        <div class="inbox-top">
          <h3 class="inbox-title">${t(l.title)}</h3>
          ${g?'<span class="inbox-unread"><span class="inbox-dot" aria-hidden="true"></span>Unread</span>':""}
        </div>
        <p class="inbox-text">${t(Ga($))}</p>
        <div class="inbox-meta">
          <time datetime="${t(l.at)}">${t(Ta(l.at))}</time>
          <span class="inbox-actions">${w}${T}</span>
        </div>
      </div>
    </li>`}).join("");return`<div class="stack">
    ${u}
    <section class="panel" aria-label="Notifications">
      <div class="panel-head">
        <h2 class="section-title">Notifications</h2>
        <div class="inbox-tools">
          <span class="pill ${v?"pill-measured":"pill-optional"}">${v?`${v} unread`:"All read"}</span>
          <button type="button" class="btn btn-secondary btn-sm" data-action="inbox-read-all"${v?"":' disabled aria-disabled="true"'}>Mark all read</button>
        </div>
      </div>
      ${i&&i.inboxNote?`<p class="hint inbox-note" role="status">${t(i.inboxNote)}</p>`:""}
      <ul class="inbox-list" role="list">${b}</ul>
    </section>
  </div>`}export{Ut as CARBON_PORTFOLIOS,qa as viewBilling,Fa as viewCarbon,Va as viewCheckout,Ba as viewDashboard,_a as viewInbox,Wa as viewIntegrations,Ya as viewSettings,Ka as viewTeam};
