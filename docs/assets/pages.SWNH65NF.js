import{a as wt,b as It,d as Ra,e as ht,f as Mt}from"./chunk.JVPMIZEV.js";import{a as Ia}from"./chunk.MBYO5EA5.js";import{B as Oa,C as Ea,D as aa,E as ea,F as $t,G as La,H as sa,I as J,J as At,K as Pt,L as Ma,e as ca,j as ra,q as Sa,r as Ca,x as Na,y as Da,z as Ta}from"./chunk.WQ65DX6T.js";import"./chunk.3BHV7IKO.js";import{a as et,c as Et,f as ka,g as Xt,h as Lt,i as wa}from"./chunk.QPLX2ECX.js";import{A as kt,B as Rt,C as $a,D as va,E as ya,F as zt,G as it,H as Qt,I as ga,K as bt,L as fa,N as Ot,g as da,h as at,i as T,j as Nt,k as pa,s as ma,t as X,u as ua,v as ba,w as ha,x as Zt,y as Dt,z as Tt}from"./chunk.YGJKTW3F.js";import{e as xa,g as ta}from"./chunk.C2MQRZBB.js";import{a as Aa}from"./chunk.WRCW7ESA.js";import{a as t,b as tt,d as P,g as ut,h as la,i as Jt,j as ot,k as oa,l as ft,p as ia}from"./chunk.XZXMBXBS.js";import{a as lt,b as na}from"./chunk.RRHUPC23.js";async function Ba(i,n,c){let v=X(n),u=oa(),y=et(),b=bt(n,y),o=i.dash||{preset:"30d",trend:"day"},g=ca(i,u),$=ft(u,-29),x=u;if(o.preset==="7d")$=ft(u,-6);else if(o.preset==="all")$="0000-01-01";else if(o.preset==="custom"){let a=ra(i,"dash","",u);$=a.from,x=a.to}let D=!1;if(v.historyDays){let a=ga(n);$<a&&($=a,D=!0)}let r=ka(b,$,x),C=Et(r),N=r.length-C.length,S=Lt(C),h=o.trend==="week"?"week":"day",R=wa(C,h),j=C.map(a=>a.day||String(a.savedAt||"").slice(0,10)).filter(ia).sort(),B=o.preset==="all"&&!D&&j.length?j[0]:$,Y=y.length-b.length,W=D||Y>0,G=`<div class="period-row">
    <div class="seg" role="group" aria-label="Dashboard period">
      <button type="button" data-action="dash-period" data-value="7d" aria-pressed="${o.preset==="7d"}">7 days</button>
      <button type="button" data-action="dash-period" data-value="30d" aria-pressed="${o.preset==="30d"}">30 days</button>
      <button type="button" data-action="dash-period" data-value="all" aria-pressed="${o.preset==="all"}">All</button>
      <button type="button" data-action="dash-period" data-value="custom" aria-pressed="${o.preset==="custom"}">Custom</button>
    </div>
    <div class="seg" role="group" aria-label="Trend by">
      <button type="button" data-action="dash-trend" data-value="day" aria-pressed="${h==="day"}">By day</button>
      <button type="button" data-action="dash-trend" data-value="week" aria-pressed="${h==="week"}">By week</button>
    </div>
    ${o.preset==="custom"?`<div class="custom-dates">
      <label><span class="field-label">From</span>${ea({id:"dash-from",label:"From",error:g.fromErr,attrs:'data-dash-date="from" data-field="dash-from"',value:g.from,enter:"next"})}</label>
      <label><span class="field-label">To</span>${ea({id:"dash-to",label:"To",error:g.toErr,attrs:'data-dash-date="to" data-field="dash-to"',value:g.to,enter:"done"})}</label>
    </div>`:""}
  </div>`,Z=r.length===0?"":` Showing ${r.length} of ${y.length} saved ${y.length===1?"result":"results"}${v.historyDays?` from ${t($)} to ${t(x)}`:""}.`,F=W?`<section class="panel lock-box" aria-label="Plan history limits">
        <p class="hint">${v.historyDays?`Free keeps ${v.historyDays} days of history and ${v.maxSavedResults} saved results.`:""}${Z} <a href="#/billing">See plans</a></p>
      </section>`:"",M=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Dashboard</h1>
    <p class="lead">Usage from saved results${r.length?` (${t(B)} to ${t(x)})`:""}.</p>
  </div>`,K=new Date().getMonth()===11?`<section class="panel wrapped-card" aria-label="Wrapped">
        <div class="panel-head"><h2 class="section-title">Wrapped ${new Date().getFullYear()}</h2><span class="pill pill-optional">December</span></div>
        <p class="hint">Your year in saved results.</p>
        <p class="mt12"><a class="btn btn-primary" href="#/wrapped/${new Date().getFullYear()}" data-focus="open-wrapped">Open Wrapped ${new Date().getFullYear()}</a></p>
      </section>`:"";if(b.length===0){let a=y.length>0,e=a?`${y.length} saved ${y.length===1?"result":"results"} outside your plan limits.${v.historyDays?` Free keeps the newest ${v.maxSavedResults} from the last ${v.historyDays} days.`:""}`:"",l=a?`${e}${i.savedNote?` ${i.savedNote}`:""}`:i.savedNote||"",m=a?`<section class="panel empty-state" aria-label="Saved results outside plan limits">
          <h2 class="panel-title">No saved results to show.</h2>
          <p class="hint mt8">${t(l)}</p>
          <p class="mt16"><a class="btn btn-primary" href="#/billing">See plans</a></p>
        </section>`:`<section class="panel empty-state" aria-label="No saved results">
          <h2 class="panel-title">No saved results yet.</h2>
          ${l?`<p class="hint mt8" role="status">${t(l)}</p>`:""}
          <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
        </section>`,w=(await Ia(c,{title:"Example estimate"})).replace(/<div class="stat-big">([^<]+)<\/div>/g,(H,Q)=>{let nt=Q.lastIndexOf(" ");return nt<0?H:`<div class="stat-big"><span class="example-num">${Q.slice(0,nt)}</span> <span class="stat-unit">${Q.slice(nt+1)}</span></div>`});return`<div class="stack">
      ${M}
      ${m}
      ${w}
      ${K}
    </div>`}if(r.length===0)return`<div class="stack">
      ${M}
      <section aria-label="Dashboard period">${G}</section>
      ${F}
      <section class="panel empty-state" aria-label="No saved results in period">
        <h2 class="panel-title">No saved results in this period.</h2>
        <p class="hint mt8">${b.length} saved ${b.length===1?"result":"results"} in total.</p>
        <p class="mt16"><button type="button" class="btn btn-primary" data-action="dash-period" data-value="all">Show all saved results</button></p>
      </section>
      ${K}
    </div>`;let O=S.totals,k=`<section class="panel" aria-label="Totals for the chosen period">
    <div class="panel-head"><h2 class="section-title">Totals</h2><span class="pill pill-measured">${O.count} counted</span></div>
    <div class="stats">
      ${Pt("Energy","energy",O.energy,"")}
      ${Pt("Water","water",O.water,"")}
      ${Pt("CO2","co2",O.co2,"")}
    </div>
    <p class="hint mt12">Counted: ${ut(O.tokens.total)} tokens (in ${ut(O.tokens.in)}, out ${ut(O.tokens.out)})${O.requests!=null?`, ${la(O.requests)} measured requests`:""}.${N>0?` ${N} overlapping ${N===1?"result counts":"results count"} once.`:""} <a class="inline-link" href="${lt("/kleen/mockup/method/")}">Method</a></p>
  </section>`,E=Math.max(...R.map(a=>a.energy.mid),0),p=new Map(R.map(a=>[a.key,a])),L=$,q=x;o.preset==="all"&&!D&&(L=j[0]||u,q=u);let z=[];if(h==="week"){let a=Xt(L),e=Xt(q),l=0;for(;a<=e&&l<3e3;)z.push(a),a=ft(a,7),l++}else{let a=L,e=0;for(;a<=q&&e<4e3;)z.push(a),a=ft(a,1),e++}let st=z.map(a=>({key:a,bucket:p.get(a)||{key:a,count:0,energy:{low:0,mid:0,high:0}}})),xt=typeof window<"u"?window.innerWidth:1440,ct=xt<=700?Math.max(4,Math.floor((xt-100)/44)):st.length,vt=st;if(st.length>ct){let a=st.length/ct;vt=[];let e=(l,m)=>l.reduce((f,w)=>{let H=w.bucket[m]||{};return{low:f.low+(H.low||0),mid:f.mid+(H.mid||0),high:f.high+(H.high||0)}},{low:0,mid:0,high:0});for(let l=0;l<ct;l++){let m=Math.floor(l*a),f=Math.max(m+1,Math.floor((l+1)*a)),w=st.slice(m,f);vt.push({key:w[0].key,endKey:w[w.length-1].key,grouped:w.length>1,bucket:{key:w[0].key,count:w.reduce((H,Q)=>H+(Q.bucket.count||0),0),energy:e(w,"energy"),water:e(w,"water"),co2:e(w,"co2")}})}}let I=vt,rt=a=>new Date(a+"T00:00:00Z"),jt=a=>{let e=rt(a);return Number.isNaN(e.getTime())?a:e.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric",timeZone:"UTC"})},Bt=a=>{let e=rt(a);return Number.isNaN(e.getTime())?a:`Week of ${e.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric",timeZone:"UTC"})}`},U=a=>{let e=rt(a);return Number.isNaN(e.getTime())?a:e.toLocaleDateString("en-US",{month:"short",day:"numeric",timeZone:"UTC"})},St=a=>{let e=rt(a);return Number.isNaN(e.getTime())?a:e.toLocaleDateString("en-US",{month:"short",timeZone:"UTC"})},A=I.length,dt=[];I.forEach((a,e)=>{a.bucket.count>0&&dt.push(e)});let Ct=dt.length===1,V=new Set,_=new Map,pt=new Map,yt=new Set,mt=new Set(I.map(a=>a.key.slice(0,4))).size>1;if(h==="day"&&o.preset==="all"&&A>1){let a=[],e="";I.forEach((l,m)=>{let f=l.key.slice(0,7);f!==e&&(a.push(m),e=f)}),a.forEach((l,m)=>{V.add(l),_.set(l,St(I[l].key)),mt&&(m===0||I[l].key.slice(5,7)==="01")&&pt.set(l,I[l].key.slice(0,4)),a.length>12&&m%2===1&&yt.add(l)})}else if(A<=8)I.forEach((a,e)=>{V.add(e),_.set(e,U(a.key))});else{let a=Math.min(6,A);for(let e=0;e<a;e++){let l=a>1?Math.round(e*(A-1)/(a-1)):0;V.add(l),_.set(l,U(I[l].key))}}if(A===1&&(V.add(0),_.set(0,U(I[0].key))),Ct){let a=dt[0];if(A===1)V.add(0),_.set(0,U(I[0].key));else if(V.has(a))_.set(a,U(I[a].key));else{let e=-1,l=1/0;V.forEach(m=>{let f=Math.abs(m-a);f<l&&(l=f,e=m)}),e>=0&&l<=Math.max(2,Math.round(A/12))&&(V.delete(e),_.delete(e),pt.delete(e),yt.delete(e)),V.add(a),_.set(a,U(I[a].key))}mt&&pt.set(a,I[a].key.slice(0,4))}let Wt=I.map(a=>{let e=a.bucket;if(!e||!e.count)return'<div class="trend-slot" aria-hidden="true"></div>';let l=P(e.energy,"energy"),m=E>0?Math.max(2,Math.round(e.energy.mid/E*100)):2,f=a.grouped?`${U(a.key)} to ${U(a.endKey)}`:h==="week"?Bt(a.key):jt(a.key),H=`${a.grouped?`${U(a.key)} to ${U(a.endKey)}`:f}: ${l.mid} energy, range ${l.range}${e.count>1?`, ${e.count} saved results`:""}`;return`<div class="trend-slot"><button type="button" class="trend-bar" aria-label="${t(H)}"><span class="trend-tip"><span class="trend-tip-date">${t(f)}</span><span class="trend-tip-value">${t(l.mid)}</span></span><span class="trend-stack" style="height:${m}%">${Ct?`<span class="trend-single-val">${t(l.mid)}</span>`:""}<span class="trend-fill"></span></span></button></div>`}).join(""),Ft=I.map((a,e)=>{let l=["trend-tick",e===0?"is-first":"",e===A-1?"is-last":"",yt.has(e)?"is-thin":""].filter(Boolean).join(" "),m=V.has(e),f=m?`<span class="trend-tick-main">${t(_.get(e)||"")}</span>`:"",w=m&&pt.has(e)?`<span class="trend-tick-yr">${t(pt.get(e))}</span>`:"";return`<span class="${l}">${f}${w}</span>`}).join(""),gt=R.map(a=>{let e=P(a.energy,"energy"),l=P(a.water,"water"),m=P(a.co2,"co2"),f=h==="week"?`Week of ${a.key}`:a.key;return`<tr>
      <td class="num stack-lead-a" data-label="${h==="week"?"Week starting":"Day"}">${t(f)}</td>
      <td class="r num stack-pair" data-label="Saved"><span class="stack-val">${a.count}</span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${e.mid}<span class="range">${e.rangeNum} ${e.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${l.mid}<span class="range">${l.rangeNum} ${l.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${m.mid}<span class="range">${m.rangeNum} ${m.unit}</span></span></td>
    </tr>`}).join(""),Ht=`<section class="panel trend-panel" aria-label="Trend">
    <div class="panel-head"><h2 class="section-title">Trend by ${h}</h2><span class="pill pill-estimated">Estimated</span></div>
    <div class="trend-chart" role="group" aria-label="Energy by ${h} chart">
      <span class="trend-hint" aria-hidden="true">Hover or focus a bar for the date and value.</span>
      <div class="trend-scroll" data-trend-scroll>
        <div class="trend-inner" style="--trend-cols:${A}">
          <div class="trend-plot">
            <div class="trend-grid" style="--trend-cols:${A}">${Wt}</div>
          </div>
          <div class="trend-axis" style="--trend-cols:${A}" aria-hidden="true">${Ft}</div>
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
  </section>`,Kt=S.models.slice(0,5).map(a=>{let e=P(a.energy,"energy"),l=P(a.water,"water"),m=P(a.co2,"co2");return`<tr>
      <td class="stack-lead-a" data-label="Model"><span class="model-name">${t(ta(a.model))}</span><span class="sub">${t(xa(a.provider))}</span></td>
      <td class="r num stack-pair" data-label="Tokens"><span class="stack-val">${ut(a.tokens)}<span class="range">${Jt(a.share)} of tokens</span></span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${e.mid}<span class="range">${e.rangeNum} ${e.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${l.mid}<span class="range">${l.rangeNum} ${l.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${m.mid}<span class="range">${m.rangeNum} ${m.unit}</span></span></td>
    </tr>`}).join(""),qt=`<section class="panel" aria-label="Top models">
    <div class="panel-head"><h2 class="section-title">Top models</h2><span class="pill pill-estimated">Estimated</span></div>
    ${S.models.length===0?'<p class="hint">No model rows in these saved results.</p>':`<div class="table-wrap stack-wrap">
      <table class="table stack-table">
        <caption class="sr-only">Top models by energy use</caption>
        <thead><tr><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${Kt}</tbody>
      </table>
    </div>`}
  </section>`,Vt=S.regions.slice(0,5).map(a=>{let e=P(a.energy,"energy"),l=P(a.water,"water"),m=P(a.co2,"co2");return`<tr>
      <td class="stack-lead-a" data-label="Data center"><span class="model-name">${t(a.name)}</span><span class="sub">${t(a.operator)} · ${t(a.region||a.country)}</span></td>
      <td class="r num stack-pair" data-label="Token share"><span class="stack-val">${Jt(a.share)}<span class="range">of tokens</span></span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${e.mid}<span class="range">${e.rangeNum} ${e.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${l.mid}<span class="range">${l.rangeNum} ${l.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${m.mid}<span class="range">${m.rangeNum} ${m.unit}</span></span></td>
    </tr>`}).join(""),Yt=`<section class="panel" aria-label="Top regions">
    <div class="panel-head"><h2 class="section-title">Top regions</h2><span class="pill pill-estimated">Likely</span></div>
    ${S.regions.length===0?'<p class="hint">No region rows in these saved results.</p>':`<div class="table-wrap stack-wrap">
      <table class="table stack-table">
        <caption class="sr-only">Top data centers by energy use</caption>
        <thead><tr><th scope="col">Data center</th><th scope="col" class="r">Token share</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${Vt}</tbody>
      </table>
    </div>`}
  </section>`,s=r.map(a=>{let e=a.result&&a.result.region,l=e&&e.mode==="selected"?` · Region ${t(e.name||e.code)}`:"",m=a.result&&a.result.routing||a.routing||null,f=m&&m.pair?m.pair:"",w=m&&m.line&&Ea(m).line||"",H=f?`Period ${t(a.range.from)} to ${t(a.range.to)} · ${t(f)}`:`Period ${t(a.range.from)} to ${t(a.range.to)}${l}`,Q=w?`${H} · ${t(w)}`:H,nt=P(a.energy,"energy"),Gt=P(a.water,"water"),_t=P(a.co2,"co2"),Pa=(a.models||[]).map(ja=>ta(ja)).join(", ")||"Unknown model",Ua=i.confirmDeleteId===a.id?`<tr class="confirm-row stack-confirm">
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
      <td class="stack-pair" data-label="Model"><span class="stack-val"><span class="model-name">${t(Pa)}</span><span class="sub" data-saved-pair="${t(f)}"${w?` data-saved-routing="${t(w)}"`:""}>${Q}</span></span></td>
      <td class="r num stack-pair" data-label="Tokens"><span class="stack-val">${ut(a.tokens&&a.tokens.total||0)}</span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${nt.mid}<span class="range">${nt.rangeNum} ${nt.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${Gt.mid}<span class="range">${Gt.rangeNum} ${Gt.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${_t.mid}<span class="range">${_t.rangeNum} ${_t.unit}</span></span></td>
      <td class="r stack-action"><div class="row-actions"><button type="button" class="btn btn-secondary btn-sm" data-action="open-saved" data-id="${t(a.id)}">Open</button><button type="button" class="btn btn-quiet btn-sm" data-action="delete-saved-ask" data-id="${t(a.id)}">Delete</button></div></td>
    </tr>${Ua}`}).join(""),d=`<section class="panel" aria-label="Saved results list">
    <div class="panel-head"><h2 class="section-title">Saved results</h2><span class="pill pill-measured">${r.length}</span></div>
    ${i.savedNote?`<p class="hint mt8" role="status">${t(i.savedNote)}</p>`:""}
    <div class="table-wrap stack-wrap mt12">
      <table class="table stack-table saved-table">
        <caption class="sr-only">Saved result rows</caption>
        <thead><tr><th scope="col">Saved</th><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
        <tbody>${s}</tbody>
      </table>
    </div>
  </section>`;return`<div class="stack">
    ${M}
    <section aria-label="Dashboard period">${G}</section>
    ${F}
    ${k}
    ${Ht}
    <div class="dash-cols">
      ${qt}
      ${Yt}
    </div>
    ${d}
    ${K}
  </div>`}async function Wa(i,n){let c=i.integrations&&i.integrations.apps||{},v=i.fields||{},u=[{id:"slack",name:"Slack",label:"Channel",def:"#ai-footprint",opts:[["daily","Daily summary"],["weekly","Weekly summary"]]},{id:"sheets",name:"Google Sheets",label:"Spreadsheet",def:"AI footprint",opts:[["save","On save"],["daily","Daily"]]},{id:"webhook",name:"Webhook",label:"Endpoint URL",def:"https://hooks.myteam.dev/kleen",opts:[["save","On save"],["daily","Daily"]]}],y=i.intTestSaved||{};return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
      <h1>Integrations</h1>
      <p class="lead"><span class="pill pill-optional">Preview</span> Slack, Google Sheets and webhook settings.</p>
    </div>
    <div class="int-list">${u.map(o=>{let g=c[o.id],$=!!(g&&g.connected),x=$?"":String(v[`int-${o.id}-target`]||""),D=!$&&x.trim()!=="",r=$?g.target:x,C=$?g.when||o.opts[0][0]:v[`int-${o.id}-when`]||o.opts[0][0],N=i.integrationSaved&&i.integrationSaved.app===o.id?i.integrationsNote:"",S=$?"saved":D?"dirty":"not saved";return`<section class="int-row" aria-label="${t(o.name)}" data-status="${S}">
        <div class="int-id">
          <h2 class="int-name">${t(o.name)}</h2><span class="int-state">${$?"Saved":D?"Unsaved changes":"Not saved"}</span>
        </div>
        <div class="int-form">
          <label><span class="field-label">${t(o.label)}</span><input class="input" id="int-${o.id}-target" data-field="int-${o.id}-target" type="${o.id==="webhook"?"url":"text"}" inputmode="${o.id==="webhook"?"url":"text"}" enterkeyhint="done" value="${t(r)}" placeholder="Example: ${t(o.def)}" autocomplete="off"${$?" disabled":""}></label>
          <label><span class="field-label">When</span><select class="input" id="int-${o.id}-when" data-field="int-${o.id}-when"${$?" disabled":""}>${o.opts.map(([h,R])=>`<option value="${h}"${C===h?" selected":""}>${R}</option>`).join("")}</select></label>
        </div>
        <div class="int-act">
          <p class="row-actions">${$?`<button type="button" class="btn btn-secondary btn-sm${y[o.id]?" btn-wrap":""}" data-action="int-test" data-id="${o.id}">${y[o.id]?"Saved to Inbox":"Save test to Inbox"}</button><button type="button" class="btn btn-quiet btn-sm" data-action="int-disconnect" data-id="${o.id}">Remove</button>`:D?`<button type="button" class="btn btn-primary btn-sm" data-action="int-connect" data-id="${o.id}">Save in browser</button>`:`<button type="button" class="btn btn-secondary btn-sm" data-action="int-connect" data-id="${o.id}" disabled aria-disabled="true">Save in browser</button>`}</p>
          ${N?`<p class="hint mt8" data-int-result role="status">${t(N)}</p>`:""}
        </div>
      </section>`}).join("")}</div>
  </div>`}var Ut=[["value","Value",12],["impactLite","Impact Lite",16],["impact","Impact",20]];async function Fa(i,n){let{default:c}=await import("./ledger-payments.YKKQE7UK.js"),v=bt(n,et()),u=Et(v),b=Lt(u).totals,o=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Carbon</p>
    <h1>Carbon test batches</h1>
    <p class="lead">${b.count>0?"Saved results estimate CO2. Test orders are whole-tonne test batches, separate from saved results.":"No saved result linked - test order only."} Public ledger batches are demo test batches with no registry record.</p>
  </div>`,g=P(b.co2,"co2"),$=b.co2.mid/1e6,x=b.co2.low/1e6,D=b.co2.high/1e6,r=p=>tt(p,3),C=p=>Number(p)>0&&Number(p)<.001?"<0.001":r(p),N=(p,L)=>{let q=Number(p),z=Number(L);return z>0&&z<.001?"<0.001":`${q>0&&q<.001?"<0.001":r(q)} – ${r(z)}`},S=p=>`${(Number(p)||0).toLocaleString("en-US",{minimumFractionDigits:1,maximumFractionDigits:1})} kg`,h=b.count===0?`<section class="panel empty-state" aria-label="No saved usage">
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
            <div class="stat-big">${C($)} tCO2e</div>
            <div class="stat-range">Range ${N(x,D)} tCO2e</div>
          </div>
        </div>
        <p class="hint mt8">These are tCO2e test batch estimates, not registry credits; public ledger batches are demo test batches with no registry record.</p>
      </section>`,R=It().filter(p=>p.kind==="credit"),j=R.reduce((p,L)=>p+(Number(L.tonnes)||0),0),B=R.reduce((p,L)=>p+(Number(L.amountUsd)||0),0),Y=i.fields||{},W=Y["cr-portfolio"]||"value",G=Y["cr-tonnes"]!==void 0?Y["cr-tonnes"]:"1",Z=Ut.find(p=>p[0]===W)||Ut[0],F=Number(G)>0?Number(G)*Z[2]:0,M=R.map(p=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${t(ht(p))}</td>
      <td class="stack-pair" data-label="Order"><span class="stack-val"><span class="model-name">${t(p.id)}</span><span class="sub">${t(p.portfolioName||p.portfolio)}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${t(tt(Number(p.tonnes)||0,3))} t</span></td>
      <td class="r num stack-pair" data-label="Amount"><span class="stack-val">${t(ot(Number(p.amountUsd)||0))}</span></td>
      <td class="r stack-action"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${t(p.id)}">Download receipt</button></td>
    </tr>`).join(""),K=c.filter(p=>p.status==="paid"),O=p=>sa(p,"Not issued (test ledger)"),k=p=>{let L=[];return L.push(`Project ${O(p.projectName)}`),L.push(`Registry ${O(p.registryName)}`),L.push(`Retirement date ${O(p.retirementDate)}`),L.join(" · ")},E=K.map(p=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${t(La(p.ts))}</td>
      <td class="stack-pair" data-label="Batch"><span class="stack-val"><span class="model-name">${t(p.id)}</span><span class="sub">${t(p.portfolioName||p.portfolio)}</span>${k(p)?`<span class="batch-registry-note">${t(k(p))}</span>`:""}</span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${t(S(p.paidOffKg||p.kg))}</span></td>
      <td class="stack-pair" data-label="Reference"><span class="stack-val">${t(sa(p.referenceId))}</span></td>
    </tr>`).join("");return`<div class="stack">
    ${o}
    ${h}
    <div class="dash-cols">
      <section class="panel" aria-label="Test order">
        <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-optional">1 tCO2e test batch = 1,000 kg CO2</span></div>
        <p class="hint mt8" data-test-batch-note><strong>Whole-tonne test batch.</strong> This test order buys a separate test batch (default 1 tCO2e = 1,000 kg CO2)${b.count>0?`; it is not the saved result amount (${t(g.mid)})`:""}. Change the tonnes below to order a different test batch size.</p>
        <div class="int-form">
          <label><span class="field-label">Portfolio</span><select class="input" id="cr-portfolio" data-field="cr-portfolio">${Ut.map(([p,L,q])=>`<option value="${p}"${W===p?" selected":""}>${L} · $${q} per tonne</option>`).join("")}</select></label>
          <label><span class="field-label">Test batch size (tonnes)</span><input class="input mono" id="cr-tonnes" data-field="cr-tonnes" type="number" inputmode="decimal" enterkeyhint="done" autocomplete="off" min="0.01" step="0.01" value="${t(G)}"></label>
        </div>
        <p class="hint mt8">Test order total: <strong class="mono" id="cr-total">${t(ot(F))}</strong></p>
        <p class="hint mt8">Batch weights are rounded to the nearest kg; portfolio prices are assumptions.</p>
        <p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="credits-buy">Start test order</button></p>
        ${i.creditsNote?`<p class="hint mt8" role="status">${t(i.creditsNote)}</p>`:""}
      </section>
      <section class="panel" aria-label="Test receipts">
        <div class="panel-head"><h2 class="section-title">Test receipts</h2><span class="pill pill-measured">${R.length}</span></div>
        ${R.length===0?'<p class="hint">No test orders yet.</p>':`<p class="hint">Test tonnes: <strong class="mono">${t(tt(j,3))} tCO2e</strong> · ${t(ot(B))}.</p><div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Carbon test batch receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">CO2</th><th scope="col" class="r">Amount</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${M}</tbody></table></div>`}
      </section>
    </div>
    <section class="panel" aria-label="Carbon ledger">
      <div class="panel-head"><h2 class="section-title">Public ledger test batches</h2><span class="pill pill-measured">${K.length} demo test</span></div>
      <p class="hint mt8">Demo test batches with no registry record.</p>
      ${E?`<div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Public ledger test batches</caption><thead><tr><th scope="col">Date</th><th scope="col">Batch</th><th scope="col" class="r">CO2</th><th scope="col">Reference</th></tr></thead><tbody>${E}</tbody></table></div>`:""}
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="${lt("/kleen/ledger/")}">View the public ledger</a></p>
    </section>
  </div>`}function Ha(i,n){let c=n&&Array.isArray(n.members)?n.members:[];return[{id:"self",email:i.email||"Account",role:i.role,status:"active",self:!0},...c]}function Ka(i,n){let c=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Team</h1>
    <p class="lead">Members, roles and seats in this workspace.</p>
  </div>`;if(!Dt(n,"teamDashboard"))return`<div class="stack">${c}
      <section class="panel lock-box" aria-label="Team opens on Business">
        <div class="lock-head"><h2 class="section-title">Team opens on Business</h2><span class="pill pill-optional">Locked</span></div>
        <p class="lock-line mt8">Team list, roles and ${T.business.seats} seats open on Business. You are on ${t(X(n).name)}.</p>
        <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">See Business plans</a></p>
      </section>
    </div>`;let v=X(n),u=Ha(n,i.team),y=Ot(n,i.team),b=v.seats,o=typeof b=="number"&&y>=b,g=u[0],$=va(n),x=ya(n)&&kt(n),D=u.map(h=>{let R=!!h.self,j;return R||!$?j=`<span class="role-tag">${t(zt(h.role))}</span>`:j=`<select class="input input-sm" data-role-for="${t(h.id)}" aria-label="Role for ${t(h.email)}">
        <option value="owner" ${h.role==="owner"?"selected":""}>Owner</option>
        <option value="member" ${h.role==="member"?"selected":""}>Member</option>
        <option value="viewer" ${h.role==="viewer"?"selected":""}>Viewer</option>
      </select>`,`<tr>
      <td class="stack-lead-a" data-label="Person"><span class="model-name">${t(h.email)}</span>${R?'<span class="sub">You</span>':""}</td>
      <td class="stack-pair" data-label="Role"><span class="stack-val">${j}</span></td>
      <td class="stack-pair" data-label="Status"><span class="stack-val"><span class="pill ${h.status==="active"?"pill-connected":"pill-off"}">${h.status==="active"?"Active":"In team list"}</span></span></td>
      <td class="r stack-action">${!R&&$?`<button type="button" class="btn btn-quiet btn-sm" data-action="team-remove" data-id="${t(h.id)}" aria-label="Remove ${t(h.email)}">Remove</button>`:""}</td>
    </tr>`}).join(""),r=typeof b=="number"?`${y} of ${b} included ${b===1?"seat":"seats"} used.`:`${y} ${y===1?"seat":"seats"} used. Seats for ${t(v.name)} are set by custom terms.`,C=i.fields||{},N=C["team-role-select"]==="viewer"?"viewer":"member",S=kt(n)?x?`<div class="invite-grid">
          <label><span class="field-label">Email</span><input class="input" id="team-email" data-field="team-email" type="email" inputmode="email" enterkeyhint="send" autocomplete="off" placeholder="name@company.com" value="${t(C["team-email"]||"")}"></label>
          <label><span class="field-label">Role</span><select class="input" id="team-role-select" data-field="team-role-select">
            <option value="member" ${N==="member"?"selected":""}>Member</option>
            <option value="viewer" ${N==="viewer"?"selected":""}>Viewer</option>
          </select></label>
          <div class="invite-act"><button type="button" class="btn btn-primary" data-action="team-invite"${o?' disabled aria-disabled="true"':""}>Add to team list</button></div>
        </div>
        ${o?`<p class="hint mt8">All included seats are in use.${typeof v.seats=="number"?" More seats are available on Enterprise.":""}</p>`:""}`:`<p class="hint">${t(it(n)||"Only owners and members can invite.")}</p>`:`<p class="hint">${t(it(n))}</p>`;return`<div class="stack">
    ${c}
    ${At(n)}
    <section class="panel" aria-label="Seats">
      <div class="panel-head"><h2 class="section-title">Seats</h2><span class="pill pill-measured">${t(v.name)}</span></div>
      <p class="hint">${r}</p>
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
          <tbody>${D}</tbody>
        </table>
      </div>
      ${i.teamMemberNote?`<p class="hint mt8" role="status">${t(i.teamMemberNote)}</p>`:""}
    </section>
    <section class="panel" aria-label="Invite">
      <div class="panel-head"><h2 class="section-title">Add to team list</h2><span class="pill pill-optional">Team list</span></div>
      <div class="mt12">${S}</div>
      ${i.teamInviteNote?`<p class="hint mt8" role="status">${t(i.teamInviteNote)}</p>`:""}
    </section>
  </div>`}function qa(i,n){let c=X(n),v=ua(n),u=ma(n),y=et(),b=bt(n,y).length,o=Object.keys(i.keys||{}).filter(s=>i.keys[s]).length,g=Ot(n,i.team),$=$a(n),x=ba(n),D=ha(n),r=n.plan==="trial"?x?`<section class="panel lock-box" aria-label="Trial ended"><p class="hint">Trial ended ${t(Zt(n))}. You are on Free.</p></section>`:`<section class="panel trial-panel" aria-label="Trial countdown"><p class="hint"><strong class="k-inline">Trial:</strong> ${D} ${D===1?"day":"days"} left, ends ${t(Zt(n))}.</p></section>`:"",C=s=>na(s,"/kleen/#/billing"),N=u==="personal"||u==="business",S=!!n.canceled,h=n.renewalAt||(n.purchasedAt?n.purchasedAt+30*Oa:null),R=n.accessEnds||h,j=$t(R),B=$t(h),Y=at.indexOf(u),W=u==="business"?"personal":u==="personal"||u==="trial"?"free":"",G=at.map(s=>{let d=T[s],a=u===s,e="";return a?e="":s==="trial"?e=u==="free"?n.signedIn?'<button type="button" class="btn btn-primary btn-sm" data-action="start-trial">Start 14 day trial</button>':`<a class="btn btn-primary btn-sm" href="${C("Trial")}">Start 14 day trial</a>`:'<button type="button" class="btn btn-quiet btn-sm" disabled aria-disabled="true" title="Trial is available on Free">Start 14 day trial</button>':s==="personal"?e=u==="business"?'<button type="button" class="btn btn-quiet btn-sm" data-action="downgrade-ask" data-plan="personal">Downgrade to Personal</button>':'<button type="button" class="btn btn-primary btn-sm" data-action="checkout-plan" data-plan="personal">Choose Personal</button>':s==="business"?e='<button type="button" class="btn btn-primary btn-sm" data-action="checkout-plan" data-plan="business">Choose Business</button>':s==="free"?e=n.signedIn&&Y>at.indexOf("free")?'<button type="button" class="btn btn-quiet btn-sm" data-action="downgrade-ask" data-plan="free">Switch to Free</button>':"":e=`<a class="btn btn-secondary btn-sm" href="${lt("/kleen/contact/")}">Contact Kleen</a>`,`<div class="plan-card${a?" is-current":""}" role="group" aria-label="${t(d.name)} plan${a?", current plan":""}">
      <span class="plan-top"><span class="plan-name">${t(d.name)}</span></span>
      <span class="plan-who">${t(d.who)}</span>
      <span class="plan-price">${t(d.price)}</span>
      <div class="plan-act">${a?'<span class="plan-current">Current</span>':e}</div>
    </div>`}).join(""),Z=n.signedIn&&n.role!=="owner"?it(n)||"Only an owner can change the plan.":"";function F(s,d,a=null,e=!1,l=0,m=0){let f=typeof a=="number",w="";return l>1?w=`<span class="usage-meter is-seg" role="img" aria-label="${m} of ${l} used">${Array.from({length:l},(H,Q)=>`<i${Q<m?' class="is-on"':""}></i>`).join("")}</span>`:f&&(w=`<span class="usage-meter" aria-hidden="true"><span style="width:${a}%"></span></span>`),`<div class="usage-row${f?" has-meter":""}">
      <div class="usage-top">
        <span class="usage-name">${t(s)}</span>
        ${e?'<span class="pill pill-optional">Locked</span>':""}
        ${w}
        <span class="usage-val num">${t(d)}</span>
      </div>
    </div>`}let M=c.maxSavedResults,K=typeof M=="number",O=K&&M>0?Math.min(100,Math.round(b/M*100)):null,k=K?`${b} / ${M}`:`${b} / Unlimited`,E=c.historyDays?`${c.historyDays} days`:"Full history",p=typeof c.seats=="number",L=c.teamDashboard&&p&&c.seats>0?Math.min(100,Math.round(g/c.seats*100)):null,q=!c.teamDashboard,z=!c.apiKeys,st=q?Nt("teamDashboard"):p?`${g} / ${c.seats}`:`${g} / Custom seats`,xt=c.apiKeys?`${o} connected`:Nt("apiKeys"),ct=Tt(n),vt=!c.exports,I=c.exports?"On":ct?"Last export only":Nt("exports"),rt=`<section class="panel" aria-label="Usage against plan limits">
    <div class="panel-head"><h2 class="section-title">Usage against plan limits</h2></div>
    <div class="usage-list">
      ${F("Saved results",k,O,!1,K&&M>0?M:0,b)}
      ${F("History kept",E)}
      ${F("Seats in team list",st,L,q,c.teamDashboard&&p&&c.seats>1?c.seats:0,g)}
      ${F("Provider keys",xt,null,z)}
      ${F("Exports",I,null,vt)}
    </div>
  </section>`,jt=(s,d)=>`<svg class="cmp-mark" role="img" aria-label="${t(s)}: Yes for ${t(d)}" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>`,Bt=(s,d)=>`<svg class="cmp-mark is-no" role="img" aria-label="${t(s)}: No for ${t(d)}" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 6l12 12M18 6l-12 12"/></svg>`,U=(s,d,a)=>a?jt(s.name,d):Bt(s.name,d),St=[["Who it is for",s=>t(s.who)],["Price",s=>t(s.price)],["Account",s=>t(s.account)],["Enter tokens by hand",(s,d)=>U(s,d,!0)],["Provider keys",(s,d)=>U(s,d,s.apiKeys)],["History kept",s=>t(s.historyDays?`${s.historyDays} days`:"Full")],["Saved results",s=>t(s.maxSavedResults?String(s.maxSavedResults):"Unlimited")],["Exports (JSON and CSV)",(s,d)=>U(s,d,s.exports)],["API and SDK",()=>"Preview"],["Integrations",()=>"Preview"],["Carbon test batch",()=>"Test"],["Seats in team list",s=>t(s.teamDashboard?typeof s.seats=="number"?s.id==="business"?`${s.seats} seats included`:String(s.seats):"Custom seats":"No team list")],["Team workspace and dashboard",(s,d)=>U(s,d,s.teamDashboard)]],A=["free","personal"],dt=(s,d)=>`<label class="compare-m-pick"><span class="compare-m-label">Plan ${s.toUpperCase()}</span><select class="input compare-m-select" data-compare-select="${s}" aria-label="Plan ${s.toUpperCase()}">${at.map(a=>`<option value="${t(T[a].name)}"${a===d?" selected":""}>${t(T[a].name)}</option>`).join("")}</select></label>`,Ct=`<div class="matrix-compact" data-compare-m>
      <div class="compare-m-picks">${dt("a",A[0])}${dt("b",A[1])}</div>
      <table class="compare-m-table">
        <caption class="sr-only">Compare two Kleen plans</caption>
        <thead><tr><th scope="col">Feature</th>${A.map((s,d)=>`<th scope="col" data-compare-head="${d===0?"a":"b"}">${t(T[s].name)}</th>`).join("")}</tr></thead>
        <tbody>
          ${St.map(([s,d])=>`<tr><th scope="row">${t(s)}</th>${A.map((a,e)=>{let l=d(T[a],s);return`<td${/class="cmp-mark is-no"/.test(l)?' class="no"':/class="cmp-mark"/.test(l)?' class="yes"':""} data-compare-cell="${e===0?"a":"b"}">${l}</td>`}).join("")}</tr>`).join("")}
        </tbody>
      </table>
    </div>`,V=`<section class="panel" aria-label="Plan matrix">
    <div class="panel-head"><h2 class="section-title">Compare plans</h2><span class="pill pill-optional">Prices</span></div>
    <p class="hint mt8 matrix-note">Carbon test batch orders are demo test orders with no registry record.</p>
    <div class="table-wrap matrix-wrap">
      <table class="table matrix-table">
        <caption class="sr-only">Compare plans</caption>
        <thead><tr><th scope="col">Feature</th>${at.map(s=>`<th scope="col" class="${s===u?"is-current":""}">${t(T[s].name)}${s===u?'<span class="sub">Current</span>':""}</th>`).join("")}</tr></thead>
        <tbody>
          ${St.map(([s,d])=>`<tr><th scope="row">${t(s)}</th>${at.map(a=>`<td class="${a===u?"is-current":""}" data-plan="${t(T[a].name)}">${d(T[a],s)}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
      ${Ct}
    </div>
  </section>`,_=s=>{let d=c,a=T[s];if(!a)return"";let e=m=>m?"On":"Locked",l=[];return d.price!==a.price&&l.push(["Price",`${d.price} -> ${a.price}`]),d.historyDays!==a.historyDays&&l.push(["History kept",`${d.historyDays?`${d.historyDays} days`:"Full"} -> ${a.historyDays?`${a.historyDays} days`:"Full"}`]),l.push(["Saved results",`${typeof d.maxSavedResults=="number"?d.maxSavedResults:"Unlimited"} -> ${typeof a.maxSavedResults=="number"?a.maxSavedResults:"Unlimited"}`]),d.exports!==a.exports&&l.push(["Exports (JSON and CSV)",`${e(d.exports)} -> ${e(a.exports)}`]),d.apiKeys!==a.apiKeys&&l.push(["Provider keys",`${e(d.apiKeys)} -> ${e(a.apiKeys)}`]),d.teamDashboard!==a.teamDashboard&&l.push(["Team workspace and dashboard",`${e(d.teamDashboard)} -> ${e(a.teamDashboard)}`]),d.seats!==a.seats&&l.push(["Seats",`${typeof d.seats=="number"?d.seats:"Custom"} -> ${typeof a.seats=="number"?a.seats:"Custom"}`]),d.support!==a.support&&l.push(["Support",`${d.support} -> ${a.support}`]),l.map(([m,f])=>`<tr><th scope="row">${t(m)}</th><td>${t(f)}</td></tr>`).join("")},yt=i.downgrade&&T[i.downgrade]&&i.downgrade!==u&&at.indexOf(i.downgrade)<Y?(()=>{let s=T[i.downgrade],d=!s.exports&&c.exports?"Last export stays available for 30 days.":"";return`<section class="panel lock-box" aria-label="Downgrade preview">
      <div class="lock-head"><h2 class="section-title">Downgrade to ${t(s.name)}?</h2><span class="pill pill-optional">Before you confirm</span></div>
      <p class="hint mt8">What changes:</p>
      <div class="table-wrap mt12" tabindex="0" role="region" aria-label="Downgrade changes">
        <table class="table"><caption class="sr-only">Plan changes after downgrade</caption><thead><tr><th scope="col">Feature</th><th scope="col">Now -> After</th></tr></thead><tbody>${_(i.downgrade)}</tbody></table>
      </div>
      <p class="hint mt8">${d}${d?" Older or over-limit data stays hidden.":""}</p>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="downgrade-confirm" data-plan="${t(i.downgrade)}">Confirm downgrade to ${t(s.name)}</button>
        <button type="button" class="btn btn-secondary" data-action="downgrade-cancel">Keep ${t(c.name)}</button>
      </div>
    </section>`})():"",mt=It(),Wt=mt.map(s=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${t(ht(s))}</td>
      <td class="stack-pair" data-label="Order"><span class="stack-val"><span class="model-name">${t(s.id)}</span><span class="sub">${t(s.title)}</span></span></td>
      <td class="r num stack-pair" data-label="Amount"><span class="stack-val">${t(Mt(s.amountUsd))}</span></td>
      <td class="r stack-action"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${t(s.id)}">Download receipt</button></td>
    </tr>`).join(""),Ft=`<section class="panel" aria-label="Receipts">
    <div class="panel-head"><h2 class="section-title">Receipts</h2><span class="pill pill-measured">${mt.length}</span></div>
    ${mt.length===0?'<p class="hint mt8">No receipts yet.</p>':`<div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Plan and carbon test batch receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">Amount</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${Wt}</tbody></table></div>`}
  </section>`,gt=Ma(),Ht=ct?`<section class="panel" aria-label="Last export">
    <div class="panel-head"><h2 class="section-title">Last export</h2><span class="pill pill-optional">30 day access</span></div>
    <p class="hint">Available until ${t($t(n.exportGraceUntil))}.</p>
    ${gt?`<p class="hint mt8">${t(gt.name)} · saved ${t(String(gt.at||"").slice(0,10))}</p><p class="mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="export-last">Download last export</button></p>`:'<p class="hint mt8">No export file saved before the downgrade.</p>'}
  </section>`:"",Kt=n.signedIn?`<p class="hint mt8">Signed in as ${t(n.email||"Account")}.</p>`:n.email?`<p class="hint mt8">Signed out. ${t(n.email)}. <a href="${pa}">Sign in</a></p>`:'<p class="hint mt8">Browser only. No account yet.</p>',qt=N?`<div class="mt12">
    ${S?`<p class="hint"><strong class="k-inline">Renewal canceled.</strong> ${t(c.name)} stays active until ${t(j)}.</p>
         <p class="mt8"><button type="button" class="btn btn-secondary btn-sm" data-action="resume-renewal">Resume renewal</button></p>`:`<p class="hint"><strong class="k-inline">Renewal:</strong> ${B?t(B):"not set"}.</p>`}
    <div class="row-actions mt12">
      ${S?"":'<button type="button" class="btn btn-secondary btn-sm" data-action="cancel-renewal">Cancel renewal</button>'}
      ${W?`<button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="${t(W)}">Downgrade to ${t(T[W].name)}</button>`:""}
    </div>
  </div>`:u==="trial"&&W?'<div class="row-actions mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="free">Downgrade to Free</button></div>':"",Vt=`<section class="panel" aria-label="Kleen Chat preview">
    <div class="panel-head"><h2 class="section-title">Kleen Chat</h2><span class="pill pill-optional">Preview</span></div>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="${lt("/kleen/mockup/chat/")}">Open Kleen Chat preview</a></p>
  </section>`,Yt=`${c.price}.`;return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Billing</h1>
      <p class="lead">Current plan, usage and limits. Carbon test batches are demo test orders with no registry record.</p>
    </div>
    ${r}
    <section class="panel" aria-label="Current plan">
      <div class="panel-head"><h2 class="section-title">Current plan</h2><span class="pill pill-measured">${t(c.name)}</span></div>
      <p class="hint"><strong class="k-inline">${t(c.name)}</strong> · ${t(Yt)}</p>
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
      <div class="plan-grid mt12">${G}</div>
    </section>
    ${rt}
    ${Vt}
    ${V}
  </div>`}function Va(i,n){let c=i.checkout;if(!c)return'<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Checkout</h1></div><section class="panel"><p class="hint">No checkout is open.</p><p class="mt12"><a class="btn btn-primary" href="#/billing">Go to Billing</a></p></section></div>';if(c.receiptId){let r=Ra(c.receiptId);if(r){let C=Number(r.tonnes)||0,N=r.kind==="credit"?`${tt(C,3)} tCO2e test batch (not retired)`:`${T[r.plan||"personal"]?T[r.plan||"personal"].name:"Kleen"} plan test order`;return`<div class="stack">
        <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Test receipt</h1><p class="lead">${t(r.id)}</p></div>
        <section class="panel" aria-label="Test receipt" data-receipt="${t(r.id)}">
          <div class="panel-head"><h2 class="section-title">${t(r.title)}</h2><span class="pill pill-measured">${t(r.id)}</span></div>
          <div class="mt12">
            ${J("Order number",t(r.id))}
            ${J("Test amount",t(Mt(r.amountUsd)))}
            ${J("Date",t(ht(r)))}
            ${J("Item",t(N))}
            ${J("Status","Test order")}
            ${r.kind==="credit"?`${J("Reference",t(r.referenceId||wt))}${J("Project",t(r.projectName||wt))}${J("Registry",t(r.registryName||wt))}${J("Retirement date",t(r.retirementDate||wt))}`:""}
            ${r.cardLast4?J("Card",`test card ending ${t(r.cardLast4)}`):""}
          </div>
          <div class="row-actions mt12">
            <button type="button" class="btn btn-primary" data-action="download-receipt" data-id="${t(r.id)}">Download receipt</button>
            <a class="btn btn-secondary" href="#/billing">Go to Billing</a>
            ${r.kind==="credit"?'<a class="btn btn-secondary" href="#/carbon">Go to Carbon</a>':""}
          </div>
        </section>
      </div>`}}let v=c.kind==="credit",u=v?null:T[c.plan]||T.personal,y=v?Number(c.amountUsd)||0:da[c.plan]||0,b=v?`${tt(Number(c.tonnes)||0,3)} tCO2e test batch`:`${u.name} test order`,o=Number(c.tonnes)||0,g=v?`${c.portfolioName||"Carbon"} portfolio · ${tt(o,3)} tCO2e test batch at $${c.pricePerTonne} per tonne. Not a registry credit.`:`$${y} per month for the ${u.name} plan.`,$=i.fields||{},x=i.checkoutError?`<p class="key-status error mt8" role="alert">${t(i.checkoutError)}${i.checkoutOffline?' <button type="button" class="btn btn-secondary btn-sm" data-action="checkout-confirm">Retry</button>':""}</p>`:"",D=v?"#/carbon":"#/billing";return`<div class="stack checkout">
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
      ${i.checkoutError?x:""}
    </section>
  </div>`}function Ya(i,n){let c=X(n),v=Rt(n),u=kt(n),y=c.workspace&&v&&u,b=c.workspace?null:Qt(n,"workspace"),o=c.workspace?v?"":"Only an owner can rename the workspace.":"",g=fa(n),$=i.fields||{},x=$["ws-name"]!==void 0?$["ws-name"]:g,D=y&&x.trim()!==g.trim(),r=i.location||{},C=new Map;for(let k of i.areas||[])k.kind!=="anchor"&&k.countryCode&&k.country&&C.set(k.countryCode,k.country);let N=[...C.entries()].sort((k,E)=>k[1].localeCompare(E[1])),S='<option value="">No country selected</option>'+N.map(([k,E])=>`<option value="${t(k)}" ${r.country===k?"selected":""}>${t(E)}</option>`).join(""),h="";if(r.country){let k=(i.areas||[]).filter(E=>E.countryCode===r.country&&E.kind!=="anchor");k.length&&(h=`<label><span class="field-label">Area</span><select class="input" id="set-area" data-setting="region-area">
        <option value="">Default area for this country</option>
        ${k.map(E=>`<option value="${t(E.id)}" ${r.area===E.id?"selected":""}>${t(E.site)}</option>`).join("")}
      </select></label>`)}let R=r.country?N.find(([k])=>k===r.country)?.[1]||r.country:"",j=r.place||r.area&&(i.areas||[]).find(k=>k.id===r.area)?.site||R||"Not set",B=c.exports,Y=Tt(n),W=B?null:Qt(n,"exports"),G=B?"JSON. Saved keys are left out.":Y?`Last export available until ${$t(n.exportGraceUntil)}.`:"",Z=Rt(n)&&u,F=Z?"":"Only an owner can clear browser data.",M=!!(n.email||n.name||n.plan!=="free"),K=M&&Rt(n)&&u,O=k=>i.settingsNote&&i.noteAt===k?`<p class="hint mt8" role="status">${t(i.settingsNote)}</p>`:"";return`<div class="stack">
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
      <div class="panel-head"><h2 class="section-title">Workspace</h2>${b?aa(b):`<span class="pill pill-optional">${t(c.name)}</span>`}</div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Workspace name</span><input class="input${y?"":" is-locked"}" id="ws-input" data-field="ws-name" data-ws-value="${t(g)}" type="text" maxlength="60" autocomplete="off" enterkeyhint="done" value="${t(x)}"${y?"":" disabled"}></label>
        <button type="button" class="btn btn-primary" data-action="save-workspace"${D?"":' hidden disabled aria-disabled="true"'}>Save name</button>
      </div>
      ${b?`<div class="row-actions mt8"><a class="btn btn-secondary btn-sm" href="#/billing">${t(b.ctaLabel)}</a></div>`:""}
      ${o?`<p class="hint mt8">${o}</p>`:b?"":'<p class="hint mt8">Shown in the top bar.</p>'}
      ${O("workspace")}
    </section>
    <section class="panel" aria-label="Default region">
      <div class="panel-head"><h2 class="section-title">Default region</h2><span class="pill ${j==="Not set"?"pill-optional":"pill-measured"}">${t(j)}</span></div>
      <p class="hint">Sets the region for Results and Regions.</p>
      <div class="location-grid mt12">
        <label><span class="field-label">Country</span><select class="input" id="set-country" data-setting="region-country"${u?"":" disabled"}>${S}</select></label>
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
      ${G?`<p class="hint">${t(G)}</p>`:""}
      <div class="row-actions mt12">
        <button type="button" class="btn btn-secondary${B?"":" is-locked"}" data-action="export-all"${B?"":' disabled aria-disabled="true"'}>Export all data (JSON)</button>
        ${W?`<a class="btn btn-secondary" href="#/billing">${Y?"Open Billing":t(W.ctaLabel)}</a>`:""}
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
      <div class="panel-head"><h2 class="section-title">Delete account</h2>${M?'<span class="pill pill-rejected">Cannot be undone</span>':'<span class="pill pill-optional">None</span>'}</div>
      ${M?`<p class="hint">Deletes ${t(n.email||"this account")} and all Kleen data in this browser. Theme choice stays.</p>
          ${K?i.confirmDelete?'<div class="confirm-row mt12"><p class="hint grow">Delete this account and all Kleen account data in this browser? This cannot be undone.</p><button type="button" class="btn btn-danger" data-action="delete-account-confirm">Delete account and data</button><button type="button" class="btn btn-secondary" data-action="delete-account-cancel">Cancel</button></div>':'<p class="mt12"><button type="button" class="btn btn-danger" data-action="delete-account-ask">Delete account</button></p>':'<p class="hint mt8">Only an owner can delete the account.</p>'}`:'<p class="hint">No account is stored in this browser.</p>'}
    </section>
  </div>`}function Ga(i){return String(i??"").replace(/\s*·\s*/g," · ").replace(/^[ \t]+/,"").replace(/·\u00a0+$/,"")}function _a(i){let n=Ca(),c=n.items,v=Na(n),u=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Inbox</h1>
    <p class="lead">App notifications, newest first.</p>
  </div>`;if(!c.length)return`<div class="stack">
      ${u}
      <section class="panel empty-state walk-host" aria-label="No notifications">
        ${Aa({titleId:"inbox-empty-title",title:"No notifications yet.",lede:"Inbox shows saved results, plan notes and trial reminders. Start with one request.",steps:[["Enter use","Enter tokens by hand. Provider keys open on Trial and Personal."],["Choose region","Keep default routing, or pick a country."],["Compare","Read the range, then save the result for Inbox."]],ctaHtml:'<a class="btn btn-primary" href="#/">Run your first calculation</a>'})}
      </section>
    </div>`;let y=et(),b=c.map(o=>{let g=!o.read,$=o.text;if(o.kind==="saved"&&/Saved one result|Region:|Model routing:|No region selected/.test(o.text)){let r=/^Result saved for (\d{4}-\d{2}-\d{2}) to (\d{4}-\d{2}-\d{2})$/.exec(o.title),C=r?y.find(S=>S.range&&S.range.from===r[1]&&S.range.to===r[2]&&S.result&&S.result.totals):null,N=C?Sa(C.result):"";N&&($=N)}let x="";o.action&&o.action.href?x=`<a class="linkbtn" href="${t(o.action.href)}" data-action="inbox-open-link" data-id="${t(o.id)}">${t(o.action.label)}</a>`:o.action&&o.action.action&&(x=`<button type="button" class="linkbtn" data-action="${t(o.action.action)}" data-id="${t(o.id)}">${t(o.action.label)}</button>`);let D=g?`<button type="button" class="linkbtn" data-action="inbox-read" data-id="${t(o.id)}">Mark read</button>`:'<span class="inbox-read-state">Read</span>';return`<li class="inbox-item${g?" is-unread":""}">
      <span class="inbox-ico" aria-hidden="true">${Da(o.kind)}</span>
      <div class="inbox-main">
        <div class="inbox-top">
          <h3 class="inbox-title">${t(o.title)}</h3>
          ${g?'<span class="inbox-unread"><span class="inbox-dot" aria-hidden="true"></span>Unread</span>':""}
        </div>
        <p class="inbox-text">${t(Ga($))}</p>
        <div class="inbox-meta">
          <time datetime="${t(o.at)}">${t(Ta(o.at))}</time>
          <span class="inbox-actions">${x}${D}</span>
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
