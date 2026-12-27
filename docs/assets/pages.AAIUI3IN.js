import{a as F,b as yt,d as oe,e as at,f as gt}from"./chunk.WODD53F7.js";import{a as ie}from"./chunk.FLQ2JNXD.js";import{b as ee,h as se,i as ae,j as ne,k as re}from"./chunk.HYPPWANK.js";import"./chunk.3BHV7IKO.js";import{A as Z,B as zt,D as et,E as Qt,G as ht,H as st,J as $t,M as Xt,N as vt,O as te,a as Wt,b as Q,c as L,d as Kt,l as Vt,m as V,n as qt,o as Yt,p as Gt,q as At,r as mt,s as ut,t as rt,u as bt,v as _t,w as Jt,x as Zt,y as Pt,z as q}from"./chunk.H3WZRWCF.js";import"./chunk.4Q5HE5QJ.js";import{d as le,f as Mt}from"./chunk.4C2DYMQE.js";import{a as t,b as J,d as R,g as tt,h as Ft,i as It,j as z,k as Ht,l as it,p as Et}from"./chunk.7UU5SSWB.js";import{a as _,b as Bt}from"./chunk.RRHUPC23.js";var ce=864e5;function X(s){if(!s)return"";let e=new Date(s);return Number.isNaN(e.getTime())?"":e.toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric"})}function de(s){let e=String(s||"");if(!e)return"";let n=new Date(e.length===10?e+"T00:00:00Z":e);return Number.isNaN(n.getTime())?e.slice(0,10):n.toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"})}function ct(s,e="Not published"){let n=String(s??"").trim();return!n||/^Missing:/i.test(n)?e:n}function U(s,e){return`<div class="kv"><span class="k">${t(s)}</span><span class="v">${e}</span></div>`}function ye(s,e,n,d=""){let r=Z(s,e);return r?`<section class="panel lock-box" aria-label="${t(n)} locked">
    <div class="lock-head"><h2 class="section-title">${t(n)}</h2><span class="pill pill-optional">Locked</span></div>
    ${d?`<p class="hint mt8">${t(d)}</p>`:""}
    <p class="lock-line mt8">${t(r.text)}</p>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${t(r.ctaLabel||"See plans")}</a></p>
  </section>`:""}function ft(s){let e=q(s);return e?`<section class="panel role-banner" aria-label="Role limits"><p class="hint">${t(e)}</p></section>`:""}function wt(s,e,n,d){let r=R(n,e);return`<div class="stat">
    <div class="stat-head"><span class="stat-name">${t(s)}</span><span class="pill pill-estimated">Estimated</span></div>
    <div class="stat-big">${r.mid}</div>
    <div class="stat-range">Range ${r.range}</div>
    ${d?`<div class="stat-src">${d}</div>`:""}
  </div>`}async function ge(s,e,n){let d=V(e),r=Ht(),b=st(),c=et(e,b),i=s.dash||{preset:"30d",trend:"day"},m=it(r,-29),u=r;if(i.preset==="7d")m=it(r,-6);else if(i.preset==="all")m="0000-01-01";else if(i.preset==="custom"){if(m=Et(i.from)?i.from:it(r,-29),u=Et(i.to)?i.to:r,m>u){let a=m;m=u,u=a}u>r&&(u=r)}let g=!1;if(d.historyDays){let a=zt(e);m<a&&(m=a,g=!0)}let S=Xt(c,m,u),p=$t(S),C=S.length-p.length,f=vt(p),N=i.trend==="week"?"week":"day",y=te(p,N),T=b.length-c.length,I=g||T>0,A=`<div class="period-row">
    <div class="seg" role="group" aria-label="Dashboard period">
      <button type="button" data-action="dash-period" data-value="7d" aria-pressed="${i.preset==="7d"}">7 days</button>
      <button type="button" data-action="dash-period" data-value="30d" aria-pressed="${i.preset==="30d"}">30 days</button>
      <button type="button" data-action="dash-period" data-value="all" aria-pressed="${i.preset==="all"}">All</button>
      <button type="button" data-action="dash-period" data-value="custom" aria-pressed="${i.preset==="custom"}">Custom</button>
    </div>
    <div class="seg" role="group" aria-label="Trend by">
      <button type="button" data-action="dash-trend" data-value="day" aria-pressed="${N==="day"}">By day</button>
      <button type="button" data-action="dash-trend" data-value="week" aria-pressed="${N==="week"}">By week</button>
    </div>
    ${i.preset==="custom"?`<div class="custom-dates">
      <label><span class="field-label">From</span><input class="input" type="date" id="dash-from" data-dash-date="from" value="${t(i.from||it(r,-29))}" max="${r}"></label>
      <label><span class="field-label">To</span><input class="input" type="date" id="dash-to" data-dash-date="to" value="${t(i.to||r)}" max="${r}"></label>
    </div>`:""}
  </div>`,j=S.length===0?"":` Showing ${S.length} of ${b.length} saved ${b.length===1?"result":"results"}${d.historyDays?` from ${t(m)} to ${t(u)}`:""}.`,E=I?`<section class="panel lock-box" aria-label="Plan history limits">
        <p class="hint">${d.historyDays?`Free keeps ${d.historyDays} days of history and ${d.maxSavedResults} saved results.`:""}${j} <a href="#/billing">See plans</a></p>
      </section>`:"",P=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Dashboard</h1>
    <p class="lead">Usage from saved results${S.length?` (${t(m)} to ${t(u)})`:""}.</p>
  </div>`,M=new Date().getMonth()===11?`<section class="panel wrapped-card" aria-label="Wrapped">
        <div class="panel-head"><h2 class="section-title">Your ${new Date().getFullYear()} wrapped</h2><span class="pill pill-optional">December</span></div>
        <p class="hint">Your year in saved results.</p>
        <p class="mt12"><a class="btn btn-primary" href="#/wrapped/${new Date().getFullYear()}" data-focus="open-wrapped">Open Wrapped ${new Date().getFullYear()}</a></p>
      </section>`:"";if(c.length===0){let a=b.length>0,k=a?`${b.length} saved ${b.length===1?"result":"results"} outside your plan limits.${d.historyDays?` Free keeps the newest ${d.maxSavedResults} from the last ${d.historyDays} days.`:""}`:"",x=a?`${k}${s.savedNote?` ${s.savedNote}`:""}`:s.savedNote||"",w=a?`<section class="panel empty-state" aria-label="Saved results outside plan limits">
          <h2 class="panel-title">No saved results to show.</h2>
          <p class="hint mt8">${t(x)}</p>
          <p class="mt16"><a class="btn btn-primary" href="#/billing">See plans</a></p>
        </section>`:`<section class="panel empty-state" aria-label="No saved results">
          <h2 class="panel-title">No saved results yet.</h2>
          ${x?`<p class="hint mt8" role="status">${t(x)}</p>`:""}
          <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
        </section>`,B=(await ie(n,{title:"Example estimate"})).replace(/<div class="stat-big">([^<]+)<\/div>/g,(G,H)=>{let W=H.lastIndexOf(" ");return W<0?G:`<div class="stat-big"><span class="example-num">${H.slice(0,W)}</span> <span class="stat-unit">${H.slice(W+1)}</span></div>`});return`<div class="stack">
      ${P}
      ${w}
      ${B}
      ${M}
    </div>`}if(S.length===0)return`<div class="stack">
      ${P}
      <section aria-label="Dashboard period">${A}</section>
      ${E}
      <section class="panel empty-state" aria-label="No saved results in period">
        <h2 class="panel-title">No saved results in this period.</h2>
        <p class="hint mt8">${c.length} saved ${c.length===1?"result":"results"} in total.</p>
        <p class="mt16"><button type="button" class="btn btn-primary" data-action="dash-period" data-value="all">Show all saved results</button></p>
      </section>
      ${M}
    </div>`;let l=f.totals,h=`<section class="panel" aria-label="Totals for the chosen period">
    <div class="panel-head"><h2 class="section-title">Totals</h2><span class="pill pill-measured">${l.count} counted</span></div>
    <div class="stats">
      ${wt("Energy","energy",l.energy,"")}
      ${wt("Water","water",l.water,"")}
      ${wt("CO2","co2",l.co2,"")}
    </div>
    <p class="hint mt12">Counted: ${tt(l.tokens.total)} tokens (in ${tt(l.tokens.in)}, out ${tt(l.tokens.out)})${l.requests!=null?`, ${Ft(l.requests)} measured requests`:""}.${C>0?` ${C} overlapping ${C===1?"result counts":"results count"} once.`:""} <a class="inline-link" href="${_("/kleen/mockup/method/")}">Method</a></p>
  </section>`,D=Math.max(...y.map(a=>a.energy.mid),0),xt=y.map(a=>{let k=R(a.energy,"energy"),x=D>0?Math.max(3,Math.round(a.energy.mid/D*100)):3,w=N==="week"?`Week of ${a.key}`:a.key;return`<span class="bar" style="height:${x}%" title="${t(`${w}: ${k.mid}, range ${k.range}, ${a.count} saved`)}"></span>`}).join(""),St=y.map(a=>{let k=R(a.energy,"energy"),x=R(a.water,"water"),w=R(a.co2,"co2"),Y=N==="week"?`Week of ${a.key}`:a.key;return`<tr>
      <td class="num">${t(Y)}</td>
      <td class="r num">${a.count}</td>
      <td class="r num">${k.mid}<span class="range">${k.rangeNum} ${k.unit}</span></td>
      <td class="r num">${x.mid}<span class="range">${x.rangeNum} ${x.unit}</span></td>
      <td class="r num">${w.mid}<span class="range">${w.rangeNum} ${w.unit}</span></td>
    </tr>`}).join(""),Nt=`<section class="panel" aria-label="Trend">
    <div class="panel-head"><h2 class="section-title">Trend by ${N}</h2><span class="pill pill-estimated">Estimated</span></div>
    <div class="bar-scroll" aria-hidden="true"><div class="bars">${xt}</div></div>
    <div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Trend by ${N} table, scroll sideways if needed">
      <table class="table">
        <caption class="sr-only">Saved results trend by ${N}</caption>
        <thead><tr><th scope="col">${N==="week"?"Week starting":"Day"}</th><th scope="col" class="r">Saved</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${St}</tbody>
      </table>
    </div>
  </section>`,dt=f.models.slice(0,5).map(a=>{let k=R(a.energy,"energy"),x=R(a.water,"water"),w=R(a.co2,"co2");return`<tr>
      <td><span class="model-name">${t(Mt(a.model))}</span><span class="sub">${t(le(a.provider))}</span></td>
      <td class="r num">${tt(a.tokens)}<span class="range">${It(a.share)} of tokens</span></td>
      <td class="r num">${k.mid}<span class="range">${k.rangeNum} ${k.unit}</span></td>
      <td class="r num">${x.mid}<span class="range">${x.rangeNum} ${x.unit}</span></td>
      <td class="r num">${w.mid}<span class="range">${w.rangeNum} ${w.unit}</span></td>
    </tr>`}).join(""),Ct=`<section class="panel" aria-label="Top models">
    <div class="panel-head"><h2 class="section-title">Top models</h2><span class="pill pill-estimated">Estimated</span></div>
    ${f.models.length===0?'<p class="hint">No model rows in these saved results.</p>':`<div class="table-wrap scroll" tabindex="0" role="region" aria-label="Top models table, scroll sideways if needed">
      <table class="table">
        <caption class="sr-only">Top models by energy use</caption>
        <thead><tr><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${dt}</tbody>
      </table>
    </div>`}
  </section>`,Dt=f.regions.slice(0,5).map(a=>{let k=R(a.energy,"energy"),x=R(a.water,"water"),w=R(a.co2,"co2");return`<tr>
      <td><span class="model-name">${t(a.name)}</span><span class="sub">${t(a.operator)} · ${t(a.region||a.country)}</span></td>
      <td class="r num">${It(a.share)}<span class="range">of tokens</span></td>
      <td class="r num">${k.mid}<span class="range">${k.rangeNum} ${k.unit}</span></td>
      <td class="r num">${x.mid}<span class="range">${x.rangeNum} ${x.unit}</span></td>
      <td class="r num">${w.mid}<span class="range">${w.rangeNum} ${w.unit}</span></td>
    </tr>`}).join(""),Rt=`<section class="panel" aria-label="Top regions">
    <div class="panel-head"><h2 class="section-title">Top regions</h2><span class="pill pill-estimated">Likely</span></div>
    ${f.regions.length===0?'<p class="hint">No region rows in these saved results.</p>':`<div class="table-wrap scroll" tabindex="0" role="region" aria-label="Top regions table, scroll sideways if needed">
      <table class="table">
        <caption class="sr-only">Top data centers by energy use</caption>
        <thead><tr><th scope="col">Data center</th><th scope="col" class="r">Token share</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${Dt}</tbody>
      </table>
    </div>`}
  </section>`,pt=S.map(a=>{let k=a.result&&a.result.region,x=k&&k.mode==="selected"?` · Region ${t(k.name||k.code)}`:"",w=a.result&&a.result.routing||a.routing||null,Y=w&&w.pair?w.pair:"",B=w&&w.line?w.line:"",G=Y?`Period ${t(a.range.from)} to ${t(a.range.to)} · ${t(Y)}`:`Period ${t(a.range.from)} to ${t(a.range.to)}${x}`,H=R(a.energy,"energy"),W=R(a.water,"water"),lt=R(a.co2,"co2"),Ut=(a.models||[]).map(Tt=>Mt(Tt)).join(", ")||"Unknown model",ot=s.confirmDeleteId===a.id?`<tr class="confirm-row">
      <td colspan="7">
        <div class="confirm-row-in">
          <p class="hint grow">Delete this saved result (${t(a.range.from)} to ${t(a.range.to)})? This cannot be undone.</p>
          <div class="row-actions">
            ${mt(e,"exports")?`<button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="json" data-id="${t(a.id)}">Export first (JSON)</button><button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="csv" data-id="${t(a.id)}">Export first (CSV)</button>`:""}
            <button type="button" class="btn btn-danger btn-sm" data-action="delete-saved-confirm" data-id="${t(a.id)}">Delete</button>
            <button type="button" class="btn btn-secondary btn-sm" data-action="delete-saved-cancel">Cancel</button>
          </div>
        </div>
      </td>
    </tr>`:"";return`<tr>
      <td class="num">${t(a.day||String(a.savedAt).slice(0,10))}</td>
      <td><span class="model-name">${t(Ut)}</span><span class="sub" data-saved-pair="${t(Y)}">${G}</span>${B?`<span class="sub" data-saved-routing="${t(B)}">${t(B)}</span>`:""}</td>
      <td class="r num">${tt(a.tokens&&a.tokens.total||0)}</td>
      <td class="r num">${H.mid}<span class="range">${H.rangeNum} ${H.unit}</span></td>
      <td class="r num">${W.mid}<span class="range">${W.rangeNum} ${W.unit}</span></td>
      <td class="r num">${lt.mid}<span class="range">${lt.rangeNum} ${lt.unit}</span></td>
      <td class="r"><div class="row-actions"><button type="button" class="btn btn-secondary btn-sm" data-action="open-saved" data-id="${t(a.id)}">Open</button><button type="button" class="btn btn-quiet btn-sm" data-action="delete-saved-ask" data-id="${t(a.id)}">Delete</button></div></td>
    </tr>${ot}`}).join(""),nt=`<section class="panel" aria-label="Saved results">
    <div class="panel-head"><h2 class="section-title">Saved results</h2><span class="pill pill-measured">${S.length}</span></div>
    ${s.savedNote?`<p class="hint mt8" role="status">${t(s.savedNote)}</p>`:""}
    <div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Saved results table, scroll sideways if needed">
      <table class="table saved-table">
        <caption class="sr-only">Saved results</caption>
        <thead><tr><th scope="col">Saved</th><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
        <tbody>${pt}</tbody>
      </table>
    </div>
  </section>`;return`<div class="stack">
    ${P}
    <section aria-label="Dashboard period">${A}</section>
    ${E}
    ${h}
    ${Nt}
    <div class="dash-cols">
      ${Ct}
      ${Rt}
    </div>
    ${nt}
    ${M}
  </div>`}async function fe(s,e){let n=s.integrations&&s.integrations.apps||{},d=s.fields||{},r=[{id:"slack",name:"Slack",label:"Channel",def:"#ai-footprint",opts:[["daily","Daily summary"],["weekly","Weekly summary"]]},{id:"sheets",name:"Google Sheets",label:"Spreadsheet",def:"AI footprint",opts:[["save","On save"],["daily","Daily"]]},{id:"webhook",name:"Webhook",label:"Endpoint URL",def:"https://hooks.myteam.dev/kleen",opts:[["save","On save"],["daily","Daily"]]}],b=s.intTestSaved||{};return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
      <h1>Integrations</h1>
      <p class="lead">Slack, Google Sheets and webhook settings.</p>
    </div>
    <div class="int-list">${r.map(i=>{let m=n[i.id],u=!!(m&&m.connected),g=d[`int-${i.id}-target`],S=u?m.target:g!==void 0?g:i.def,p=u?m.when||i.opts[0][0]:d[`int-${i.id}-when`]||i.opts[0][0],C=s.integrationSaved&&s.integrationSaved.app===i.id?s.integrationsNote:"";return`<section class="int-row" aria-label="${t(i.name)}" data-status="${u?"saved":"not saved"}">
        <div class="int-id">
          <h2 class="int-name">${t(i.name)}</h2><span class="int-state">${u?"Saved":"Not saved"}</span>
        </div>
        <div class="int-form">
          <label><span class="field-label">${t(i.label)}</span><input class="input" id="int-${i.id}-target" type="${i.id==="webhook"?"url":"text"}" inputmode="${i.id==="webhook"?"url":"text"}" enterkeyhint="done" value="${t(S)}" autocomplete="off"${u?" disabled":""}></label>
          <label><span class="field-label">When</span><select class="input" id="int-${i.id}-when"${u?" disabled":""}>${i.opts.map(([f,N])=>`<option value="${f}"${p===f?" selected":""}>${N}</option>`).join("")}</select></label>
        </div>
        <div class="int-act">
          <p class="row-actions">${u?`<button type="button" class="btn btn-secondary btn-sm${b[i.id]?" btn-wrap":""}" data-action="int-test" data-id="${i.id}">${b[i.id]?"Saved to Inbox":"Save test to Inbox"}</button><button type="button" class="btn btn-quiet btn-sm" data-action="int-disconnect" data-id="${i.id}">Remove</button>`:`<button type="button" class="btn btn-primary btn-sm" data-action="int-connect" data-id="${i.id}">Save in browser</button>`}</p>
          ${C?`<p class="hint mt8" data-int-result role="status">${t(C)}</p>`:""}
        </div>
      </section>`}).join("")}</div>
  </div>`}var kt=[["value","Value",12],["impactLite","Impact Lite",16],["impact","Impact",20]];async function we(s,e){let{default:n}=await import("./ledger-payments.YKKQE7UK.js"),d=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Carbon</p>
    <h1>Carbon</h1>
    <p class="lead">Estimate credits from saved results.</p>
  </div>`,r=et(e,st()),b=$t(r),i=vt(b).totals,m=R(i.co2,"co2"),u=i.co2.mid/1e6,g=i.co2.low/1e6,S=i.co2.high/1e6,p=l=>J(l,3),C=i.count===0?`<section class="panel empty-state" aria-label="No saved usage">
        <h2 class="panel-title">No saved results yet.</h2>
        <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
      </section>`:`<section class="panel" aria-label="Saved usage">
        <div class="panel-head"><h2 class="section-title">CO2 from saved results</h2><span class="pill pill-estimated">Estimated</span></div>
        <div class="stats stats-2">
          <div class="stat">
            <div class="stat-head"><span class="stat-name">CO2 from saved results</span></div>
            <div class="stat-big">${m.mid}</div>
            <div class="stat-range">Range ${m.range}</div>
          </div>
          <div class="stat">
            <div class="stat-head"><span class="stat-name">Credits to pay it off</span><span class="pill pill-optional">1 credit = 1,000 kg CO2</span></div>
            <div class="stat-big">${p(u)} ${Math.abs(u-1)<5e-4?"credit":"credits"}</div>
            <div class="stat-range">Range ${p(g)} – ${p(S)} credits</div>
          </div>
        </div>
      </section>`,f=yt().filter(l=>l.kind==="credit"),N=f.reduce((l,h)=>l+(Number(h.tonnes)||0),0),y=f.reduce((l,h)=>l+(Number(h.amountUsd)||0),0),T=s.fields||{},I=T["cr-portfolio"]||"value",A=T["cr-tonnes"]!==void 0?T["cr-tonnes"]:"1",j=kt.find(l=>l[0]===I)||kt[0],E=Number(A)>0?Number(A)*j[2]:0,P=f.map(l=>`<tr>
      <td class="num">${t(at(l))}</td>
      <td><span class="model-name">${t(l.id)}</span><span class="sub">${t(l.portfolioName||l.portfolio)}</span></td>
      <td class="r num">${t(J(Number(l.tonnes)||0,3))} t</td>
      <td class="r num">${t(z(Number(l.amountUsd)||0))}</td>
      <td>${t(l.referenceId||F)}</td>
      <td>${t(l.projectName||F)}</td>
      <td>${t(l.registryName||F)}</td>
      <td>${t(l.retirementDate||F)}</td>
      <td class="r"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${t(l.id)}">Download receipt</button></td>
    </tr>`).join(""),M=n.filter(l=>l.status==="paid").map(l=>`<tr>
      <td class="num">${t(de(l.ts))}</td>
      <td><span class="model-name">${t(l.id)}</span><span class="sub">${t(l.portfolioName||l.portfolio)}</span></td>
      <td class="r num">${t(Number(l.paidOffKg||l.kg||0).toLocaleString("en-US",{maximumFractionDigits:4}))} kg</td>
      <td>${t(ct(l.referenceId))}</td>
      <td>${t(ct(l.projectName))}</td>
      <td>${t(ct(l.registryName))}</td>
      <td>${t(ct(l.retirementDate,"Not published"))}</td>
    </tr>`).join("");return`<div class="stack">
    ${d}
    ${C}
    <div class="dash-cols">
      <section class="panel" aria-label="Test order">
        <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-optional">1 credit = 1 tonne CO2</span></div>
        <div class="int-form">
          <label><span class="field-label">Portfolio</span><select class="input" id="cr-portfolio" data-field="cr-portfolio">${kt.map(([l,h,D])=>`<option value="${l}"${I===l?" selected":""}>${h} · $${D} per tonne</option>`).join("")}</select></label>
          <label><span class="field-label">Tonnes of CO2</span><input class="input mono" id="cr-tonnes" data-field="cr-tonnes" type="number" inputmode="decimal" enterkeyhint="done" autocomplete="off" min="0.01" step="0.01" value="${t(A)}"></label>
        </div>
        <p class="hint mt8">Test total: <strong class="mono" id="cr-total">${t(z(E))}</strong></p>
        <p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="credits-buy">Start test order</button></p>
        ${s.creditsNote?`<p class="hint mt8" role="status">${t(s.creditsNote)}</p>`:""}
      </section>
      <section class="panel" aria-label="Test receipts">
        <div class="panel-head"><h2 class="section-title">Test receipts</h2><span class="pill pill-measured">${f.length}</span></div>
        ${f.length===0?'<p class="hint">No test orders yet.</p>':`<p class="hint">Test tonnes: <strong class="mono">${t(J(N,3))} t</strong> · ${t(z(y))}.</p><div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Receipts table, scroll sideways if needed"><table class="table"><caption class="sr-only">Carbon credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">CO2</th><th scope="col" class="r">Amount</th><th scope="col">Reference</th><th scope="col">Project</th><th scope="col">Registry</th><th scope="col">Retirement date</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${P}</tbody></table></div>`}
      </section>
    </div>
    <section class="panel" aria-label="Carbon ledger">
      <div class="panel-head"><h2 class="section-title">Public ledger retired batches</h2><span class="pill pill-measured">${n.filter(l=>l.status==="paid").length} paid</span></div>
      ${M?`<div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Public ledger retired batches, scroll sideways if needed"><table class="table"><caption class="sr-only">Public ledger retired batches</caption><thead><tr><th scope="col">Date</th><th scope="col">Batch</th><th scope="col" class="r">CO2</th><th scope="col">Reference</th><th scope="col">Project</th><th scope="col">Registry</th><th scope="col">Retirement date</th></tr></thead><tbody>${M}</tbody></table></div>`:""}
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="${_("/kleen/ledger/")}">View the public ledger</a></p>
    </section>
  </div>`}function ke(s,e){let n=e&&Array.isArray(e.members)?e.members:[];return[{id:"self",email:s.email||"Account",role:s.role,status:"active",self:!0},...n]}function xe(s,e){let n=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Team</h1>
    <p class="lead">Members, roles and seats in this workspace.</p>
  </div>`;if(!mt(e,"teamDashboard"))return`<div class="stack">${n}
      <section class="panel lock-box" aria-label="Team is on Business">
        <div class="lock-head"><h2 class="section-title">Team is on Business</h2><span class="pill pill-optional">Locked</span></div>
        <p class="lock-line mt8">Team list, roles and ${L.business.seats} seats.</p>
        <p class="hint mt8">You are on ${t(V(e).name)}.</p>
        <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">See Business plans</a></p>
      </section>
    </div>`;let d=V(e),r=ke(e,s.team),b=ht(e,s.team),c=d.seats,i=typeof c=="number"&&b>=c,m=r[0],u=Jt(e),g=Zt(e)&&rt(e),S=r.map(y=>{let T=!!y.self,I;return T||!u?I=`<span class="role-tag">${t(Pt(y.role))}</span>`:I=`<select class="input input-sm" data-role-for="${t(y.id)}" aria-label="Role for ${t(y.email)}">
        <option value="owner" ${y.role==="owner"?"selected":""}>Owner</option>
        <option value="member" ${y.role==="member"?"selected":""}>Member</option>
        <option value="viewer" ${y.role==="viewer"?"selected":""}>Viewer</option>
      </select>`,`<tr>
      <td><span class="model-name">${t(y.email)}</span>${T?'<span class="sub">You</span>':""}</td>
      <td>${I}</td>
      <td><span class="pill ${y.status==="active"?"pill-connected":"pill-off"}">${y.status==="active"?"Active":"In team list"}</span></td>
      <td class="r">${!T&&u?`<button type="button" class="btn btn-quiet btn-sm" data-action="team-remove" data-id="${t(y.id)}" aria-label="Remove ${t(y.email)}">Remove</button>`:""}</td>
    </tr>`}).join(""),p=typeof c=="number"?`${b} of ${c} included ${c===1?"seat":"seats"} used.`:`${b} ${b===1?"seat":"seats"} used. Seats for ${t(d.name)} are set by custom terms.`,C=s.fields||{},f=C["team-role-select"]==="viewer"?"viewer":"member",N=rt(e)?g?`<div class="invite-grid">
          <label><span class="field-label">Email</span><input class="input" id="team-email" data-field="team-email" type="email" inputmode="email" enterkeyhint="send" autocomplete="off" placeholder="name@company.com" value="${t(C["team-email"]||"")}"></label>
          <label><span class="field-label">Role</span><select class="input" id="team-role-select" data-field="team-role-select">
            <option value="member" ${f==="member"?"selected":""}>Member</option>
            <option value="viewer" ${f==="viewer"?"selected":""}>Viewer</option>
          </select></label>
          <div class="invite-act"><button type="button" class="btn btn-primary" data-action="team-invite"${i?' disabled aria-disabled="true"':""}>Add to team list</button></div>
        </div>
        ${i?`<p class="hint mt8">All included seats are in use.${typeof d.seats=="number"?" More seats are available on Enterprise.":""}</p>`:""}`:`<p class="hint">${t(q(e)||"Only owners and members can invite.")}</p>`:`<p class="hint">${t(q(e))}</p>`;return`<div class="stack">
    ${n}
    ${ft(e)}
    <section class="panel" aria-label="Seats">
      <div class="panel-head"><h2 class="section-title">Seats</h2><span class="pill pill-measured">${t(d.name)}</span></div>
      <p class="hint">${p}</p>
      <div class="meter mt12" role="img" aria-label="${b} of ${typeof c=="number"?c:"custom"} seats used">
        <div class="meter-track"><span class="meter-fill" style="width:${typeof c=="number"?Math.min(100,Math.round(b/c*100)):b>0?100:0}%"></span></div>
        <div class="meter-meta"><span>${b} used</span><span>${typeof c=="number"?`${c} included`:"Custom terms"}</span></div>
      </div>
    </section>
    <section class="panel" aria-label="View as role">
      <div class="panel-head"><h2 class="section-title">Your role</h2></div>
      <div class="period-row mt12">
        <div class="seg" role="group" aria-label="View as role">
          ${["owner","member","viewer"].map(y=>`<button type="button" data-action="set-role" data-role="${y}" aria-pressed="${e.role===y}">${Pt(y)}</button>`).join("")}
        </div>
      </div>
      ${q(e)?`<p class="hint mt8">${t(q(e))}</p>`:""}
    </section>
    <section class="panel" aria-label="Members">
      <div class="panel-head"><h2 class="section-title">Members</h2><span class="pill pill-measured">${r.length}</span></div>
      <div class="table-wrap scroll" tabindex="0" role="region" aria-label="Team members table, scroll sideways if needed">
        <table class="table">
          <caption class="sr-only">Team members</caption>
          <thead><tr><th scope="col">Email</th><th scope="col">Role</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
          <tbody>${S}</tbody>
        </table>
      </div>
      ${s.teamMemberNote?`<p class="hint mt8" role="status">${t(s.teamMemberNote)}</p>`:""}
    </section>
    <section class="panel" aria-label="Invite">
      <div class="panel-head"><h2 class="section-title">Add to team list</h2><span class="pill pill-optional">Team list</span></div>
      <div class="mt12">${N}</div>
      ${s.teamInviteNote?`<p class="hint mt8" role="status">${t(s.teamInviteNote)}</p>`:""}
    </section>
  </div>`}function Se(s,e){let n=V(e),d=qt(e),r=Vt(e),b=st(),c=et(e,b).length,i=Object.keys(s.keys||{}).filter(o=>s.keys[o]).length,m=ht(e,s.team),u=_t(e),g=Yt(e),S=Gt(e),p=e.plan==="trial"?g?`<section class="panel lock-box" aria-label="Trial ended"><p class="hint">Trial ended ${t(At(e))}. You are on Free.</p></section>`:`<section class="panel trial-panel" aria-label="Trial countdown"><p class="hint"><strong class="k-inline">Trial:</strong> ${S} ${S===1?"day":"days"} left, ends ${t(At(e))}.</p></section>`:"",C=o=>Bt(o,"/kleen/#/billing"),f=r==="personal"||r==="business",N=!!e.canceled,y=e.renewalAt||(e.purchasedAt?e.purchasedAt+30*ce:null),T=e.accessEnds||y,I=X(T),A=X(y),j=Q.indexOf(r),E=r==="business"?"personal":r==="personal"||r==="trial"?"free":"",P=Q.map(o=>{let v=L[o],$=r===o,O="";return $?O="":o==="trial"?O=r==="free"?e.signedIn?'<button type="button" class="btn btn-secondary btn-sm" data-action="start-trial">Start 14 day trial</button>':`<a class="btn btn-secondary btn-sm" href="${C("Trial")}">Start 14 day trial</a>`:'<button type="button" class="btn btn-secondary btn-sm" disabled aria-disabled="true" title="Trial is available on Free">Start 14 day trial</button>':o==="personal"?O=r==="business"?'<button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="personal">Downgrade to Personal</button>':'<button type="button" class="btn btn-secondary btn-sm" data-action="checkout-plan" data-plan="personal">Choose Personal</button>':o==="business"?O='<button type="button" class="btn btn-secondary btn-sm" data-action="checkout-plan" data-plan="business">Choose Business</button>':o==="free"?O=e.signedIn&&j>Q.indexOf("free")?'<button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="free">Switch to Free</button>':"":O=`<a class="btn btn-secondary btn-sm" href="${_("/kleen/contact/")}">Contact Kleen</a>`,`<div class="plan-card${$?" is-current":""}" role="group" aria-label="${t(v.name)} plan${$?", current plan":""}">
      <span class="plan-top"><span class="plan-name">${t(v.name)}</span></span>
      <span class="plan-who">${t(v.who)}</span>
      <span class="plan-price">${t(v.price)}</span>
      <div class="plan-act">${$?'<span class="plan-current">Current</span>':O}</div>
    </div>`}).join(""),M=e.signedIn&&e.role!=="owner"?q(e)||"Only an owner can change the plan.":"";function l(o,v,$=null){let O=typeof $=="number";return`<div class="usage-row${O?" has-meter":""}">
      <div class="usage-top">
        <span class="usage-name">${t(o)}</span>
        ${O?`<span class="usage-meter" aria-hidden="true"><span style="width:${$}%"></span></span>`:""}
        <span class="usage-val num">${t(v)}</span>
      </div>
    </div>`}let h=n.maxSavedResults,D=typeof h=="number",xt=D&&h>0?Math.min(100,Math.round(c/h*100)):null,St=D?`${c} / ${h}`:`${c} / Unlimited`,Nt=n.historyDays?`${n.historyDays} days`:"Full history",dt=typeof n.seats=="number",Ct=n.teamDashboard&&dt&&n.seats>0?Math.min(100,Math.round(m/n.seats*100)):null,Dt=n.teamDashboard?dt?`${m} / ${n.seats}`:`${m} / Custom seats`:"Locked",Rt=n.apiKeys?`${i} connected`:"Locked",pt=n.apiKeys?"":t(Z(e,"apiKeys").text),nt=ut(e),a=n.exports?"":nt?`Last export available until ${t(X(e.exportGraceUntil))}.`:t(Z(e,"exports").text),k=n.exports?"On":nt?"Last export only":"Locked",x=[pt?`<p class="hint"><strong class="k-inline">Provider keys:</strong> ${pt}</p>`:"",a?`<p class="hint"><strong class="k-inline">Exports:</strong> ${a}</p>`:""].join(""),w=`<section class="panel" aria-label="Usage against plan limits">
    <div class="panel-head"><h2 class="section-title">Usage against plan limits</h2></div>
    <div class="usage-list">
      ${l("Saved results",St,xt)}
      ${l("History kept",Nt)}
      ${l("Seats in team list",Dt,Ct)}
      ${l("Provider keys",Rt)}
      ${l("Exports",k)}
    </div>
    ${x?`<div class="usage-notes">${x}</div>`:""}
  </section>`,Y='<svg class="cmp-mark" role="img" aria-label="Yes" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',B='<svg class="cmp-mark is-no" role="img" aria-label="No" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 6l12 12M18 6l-12 12"/></svg>',G=o=>o?Y:B,H=[["Who it is for",o=>t(o.who)],["Price",o=>t(o.price)],["Account",o=>t(o.account)],["Enter tokens by hand",()=>G(!0)],["Provider keys",o=>G(o.apiKeys)],["History kept",o=>t(o.historyDays?`${o.historyDays} days`:"Full")],["Saved results",o=>t(o.maxSavedResults?String(o.maxSavedResults):"Unlimited")],["Exports (JSON and CSV)",o=>G(o.exports)],["API and SDK",()=>B],["Integrations",()=>B],["Carbon credit purchase",()=>B],["Seats in team list",o=>t(o.teamDashboard?typeof o.seats=="number"?o.id==="business"?`${o.seats} seats included`:String(o.seats):"Custom seats":"No team list")],["Team workspace and dashboard",o=>G(o.teamDashboard)]],W=`<section class="panel" aria-label="Plan matrix">
    <div class="panel-head"><h2 class="section-title">Compare plans</h2><span class="pill pill-optional">Prices</span></div>
    <div class="table-wrap matrix-wrap">
      <table class="table matrix-table">
        <caption class="sr-only">Compare plans</caption>
        <thead><tr><th scope="col">Feature</th>${Q.map(o=>`<th scope="col" class="${o===r?"is-current":""}">${t(L[o].name)}${o===r?'<span class="sub">Current</span>':""}</th>`).join("")}</tr></thead>
        <tbody>
          ${H.map(([o,v])=>`<tr><th scope="row">${t(o)}</th>${Q.map($=>`<td class="${$===r?"is-current":""}" data-plan="${t(L[$].name)}">${v(L[$])}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
    </div>
  </section>`,lt=o=>{let v=n,$=L[o];if(!$)return"";let O=Lt=>Lt?"On":"Locked",K=[];return v.price!==$.price&&K.push(["Price",`${v.price} -> ${$.price}`]),v.historyDays!==$.historyDays&&K.push(["History kept",`${v.historyDays?`${v.historyDays} days`:"Full"} -> ${$.historyDays?`${$.historyDays} days`:"Full"}`]),K.push(["Saved results",`${typeof v.maxSavedResults=="number"?v.maxSavedResults:"Unlimited"} -> ${typeof $.maxSavedResults=="number"?$.maxSavedResults:"Unlimited"}`]),v.exports!==$.exports&&K.push(["Exports (JSON and CSV)",`${O(v.exports)} -> ${O($.exports)}`]),v.apiKeys!==$.apiKeys&&K.push(["Provider keys",`${O(v.apiKeys)} -> ${O($.apiKeys)}`]),v.teamDashboard!==$.teamDashboard&&K.push(["Team workspace and dashboard",`${O(v.teamDashboard)} -> ${O($.teamDashboard)}`]),v.seats!==$.seats&&K.push(["Seats",`${typeof v.seats=="number"?v.seats:"Custom"} -> ${typeof $.seats=="number"?$.seats:"Custom"}`]),v.support!==$.support&&K.push(["Support",`${v.support} -> ${$.support}`]),K.map(([Lt,ve])=>`<tr><th scope="row">${t(Lt)}</th><td>${t(ve)}</td></tr>`).join("")},jt=s.downgrade&&L[s.downgrade]&&s.downgrade!==r&&Q.indexOf(s.downgrade)<j?(()=>{let o=L[s.downgrade],v=!o.exports&&n.exports?"Last export stays available for 30 days.":"";return`<section class="panel lock-box" aria-label="Downgrade preview">
      <div class="lock-head"><h2 class="section-title">Downgrade to ${t(o.name)}?</h2><span class="pill pill-optional">Before you confirm</span></div>
      <p class="hint mt8">What changes:</p>
      <div class="table-wrap mt12" tabindex="0" role="region" aria-label="Downgrade changes">
        <table class="table"><caption class="sr-only">Plan changes after downgrade</caption><thead><tr><th scope="col">Feature</th><th scope="col">Now -> After</th></tr></thead><tbody>${lt(s.downgrade)}</tbody></table>
      </div>
      <p class="hint mt8">${v}${v?" Older or over-limit data stays hidden.":""}</p>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="downgrade-confirm" data-plan="${t(s.downgrade)}">Confirm downgrade to ${t(o.name)}</button>
        <button type="button" class="btn btn-secondary" data-action="downgrade-cancel">Keep ${t(n.name)}</button>
      </div>
    </section>`})():"",ot=yt(),Tt=ot.map(o=>`<tr>
      <td class="num">${t(at(o))}</td>
      <td><span class="model-name">${t(o.id)}</span><span class="sub">${t(o.title)}</span></td>
      <td class="r num">${t(gt(o.amountUsd))}</td>
      <td class="r"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${t(o.id)}">Download receipt</button></td>
    </tr>`).join(""),pe=`<section class="panel" aria-label="Receipts">
    <div class="panel-head"><h2 class="section-title">Receipts</h2><span class="pill pill-measured">${ot.length}</span></div>
    ${ot.length===0?'<p class="hint mt8">No receipts yet.</p>':`<div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Receipts table, scroll sideways if needed"><table class="table"><caption class="sr-only">Plan and credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">Amount</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${Tt}</tbody></table></div>`}
  </section>`,Ot=re(),me=nt?`<section class="panel" aria-label="Last export">
    <div class="panel-head"><h2 class="section-title">Last export</h2><span class="pill pill-optional">30 day access</span></div>
    <p class="hint">Available until ${t(X(e.exportGraceUntil))}.</p>
    ${Ot?`<p class="hint mt8">${t(Ot.name)} · saved ${t(String(Ot.at||"").slice(0,10))}</p><p class="mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="export-last">Download last export</button></p>`:'<p class="hint mt8">No export file saved before the downgrade.</p>'}
  </section>`:"",ue=e.signedIn?`<p class="hint mt8">Signed in as ${t(e.email||"Account")}.</p>`:e.email?`<p class="hint mt8">Signed out. ${t(e.email)}. <a href="${Kt}">Sign in</a></p>`:'<p class="hint mt8">Browser only. No account yet.</p>',be=f?`<div class="mt12">
    ${N?`<p class="hint"><strong class="k-inline">Renewal canceled.</strong> ${t(n.name)} stays active until ${t(I)}.</p>
         <p class="mt8"><button type="button" class="btn btn-secondary btn-sm" data-action="resume-renewal">Resume renewal</button></p>`:`<p class="hint"><strong class="k-inline">Renewal:</strong> ${A?t(A):"not set"}.</p>`}
    <div class="row-actions mt12">
      ${N?"":'<button type="button" class="btn btn-secondary btn-sm" data-action="cancel-renewal">Cancel renewal</button>'}
      ${E?`<button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="${t(E)}">Downgrade to ${t(L[E].name)}</button>`:""}
    </div>
  </div>`:r==="trial"&&E?'<div class="row-actions mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="free">Downgrade to Free</button></div>':"",he=`<section class="panel" aria-label="Kleen Chat preview">
    <div class="panel-head"><h2 class="section-title">Kleen Chat</h2><span class="pill pill-optional">Preview</span></div>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="${(o=>_(`/signin?plan=${encodeURIComponent(o)}&return=${encodeURIComponent(_("/kleen/mockup/chat/"))}`))("Chat Plus")}">Open Kleen Chat</a></p>
  </section>`,$e=`${n.price}.`;return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Billing</h1>
      <p class="lead">Current plan, usage and limits.</p>
    </div>
    ${p}
    <section class="panel" aria-label="Current plan">
      <div class="panel-head"><h2 class="section-title">Current plan</h2><span class="pill pill-measured">${t(n.name)}</span></div>
      <p class="hint"><strong class="k-inline">${t(n.name)}</strong> · ${t($e)}</p>
      ${ue}
      ${be}
      ${jt}
    </section>
    ${me}
    ${pe}
    <section class="panel" aria-label="Change plan">
      <div class="panel-head"><h2 class="section-title">Change plan</h2></div>
      ${M?`<p class="hint">${t(M)}</p>`:""}
      <div class="plan-grid mt12">${P}</div>
    </section>
    ${w}
    ${he}
    ${W}
  </div>`}function Ne(s,e){let n=s.checkout;if(!n)return'<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Checkout</h1></div><section class="panel"><p class="hint">No checkout is open.</p><p class="mt12"><a class="btn btn-primary" href="#/billing">Go to Billing</a></p></section></div>';if(n.receiptId){let p=oe(n.receiptId);if(p){let C=Number(p.tonnes)||0,f=p.kind==="credit"?`${J(C,3)} ${Math.abs(C-1)<5e-4?"tonne":"tonnes"} of CO2 test order (not retired)`:`${L[p.plan||"personal"]?L[p.plan||"personal"].name:"Kleen"} plan test order`;return`<div class="stack">
        <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Test receipt</h1><p class="lead">${t(p.id)}</p></div>
        <section class="panel" aria-label="Test receipt" data-receipt="${t(p.id)}">
          <div class="panel-head"><h2 class="section-title">${t(p.title)}</h2><span class="pill pill-measured">${t(p.id)}</span></div>
          <div class="mt12">
            ${U("Order number",t(p.id))}
            ${U("Test amount",t(gt(p.amountUsd)))}
            ${U("Date",t(at(p)))}
            ${U("Item",t(f))}
            ${U("Status","Test order")}
            ${p.kind==="credit"?`${U("Reference",t(p.referenceId||F))}${U("Project",t(p.projectName||F))}${U("Registry",t(p.registryName||F))}${U("Retirement date",t(p.retirementDate||F))}`:""}
            ${p.cardLast4?U("Card",`test card ending ${t(p.cardLast4)}`):""}
          </div>
          <div class="row-actions mt12">
            <button type="button" class="btn btn-primary" data-action="download-receipt" data-id="${t(p.id)}">Download receipt</button>
            <a class="btn btn-secondary" href="#/billing">Go to Billing</a>
            ${p.kind==="credit"?'<a class="btn btn-secondary" href="#/carbon">Go to Carbon</a>':""}
          </div>
        </section>
      </div>`}}let d=n.kind==="credit",r=d?null:L[n.plan]||L.personal,b=d?Number(n.amountUsd)||0:Wt[n.plan]||0,c=d?`${J(Number(n.tonnes)||0,3)} t CO2 test order`:`${r.name} test order`,i=Number(n.tonnes)||0,m=d?`${n.portfolioName||"Carbon"} portfolio · ${J(i,3)} ${Math.abs(i-1)<5e-4?"tonne":"tonnes"} of CO2 at $${n.pricePerTonne} per tonne.`:`$${b} per month for the ${r.name} plan.`,u=s.fields||{},g=s.checkoutError?`<p class="key-status error mt8" role="alert">${t(s.checkoutError)}${s.checkoutOffline?' <button type="button" class="btn btn-secondary btn-sm" data-action="checkout-confirm">Retry</button>':""}</p>`:"",S=d?"#/carbon":"#/billing";return`<div class="stack checkout">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Checkout</p>
      <h1>Test checkout</h1>
      <p class="lead">${t(m)}</p>
    </div>
    <section class="panel" aria-label="Test order summary">
      <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-measured">${t(c)}</span></div>
      <p class="hint mt8">Test total <strong class="mono">${t(z(b))}</strong></p>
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
        <button type="button" class="btn btn-primary" data-action="checkout-confirm">Confirm test order · ${t(z(b))}</button>
        <button type="button" class="btn btn-secondary" data-action="checkout-cancel">Cancel</button>
      </div>
      ${s.checkoutError?g:""}
    </section>
  </div>`}function Ce(s,e){let n=V(e),d=bt(e),r=rt(e),b=n.workspace&&d&&r,c=n.workspace?d?"":"Only an owner can rename the workspace.":`${t(Z(e,"workspace").text)} <a href="#/billing">See plans</a>`,i=Qt(e),m=s.fields||{},u=m["ws-name"]!==void 0?m["ws-name"]:i,g=s.location||{},S=new Map;for(let h of s.areas||[])h.kind!=="anchor"&&h.countryCode&&h.country&&S.set(h.countryCode,h.country);let p=[...S.entries()].sort((h,D)=>h[1].localeCompare(D[1])),C='<option value="">No country selected</option>'+p.map(([h,D])=>`<option value="${t(h)}" ${g.country===h?"selected":""}>${t(D)}</option>`).join(""),f="";if(g.country){let h=(s.areas||[]).filter(D=>D.countryCode===g.country&&D.kind!=="anchor");h.length&&(f=`<label><span class="field-label">Area</span><select class="input" id="set-area" data-setting="region-area">
        <option value="">Default area for this country</option>
        ${h.map(D=>`<option value="${t(D.id)}" ${g.area===D.id?"selected":""}>${t(D.site)}</option>`).join("")}
      </select></label>`)}let N=g.country?p.find(([h])=>h===g.country)?.[1]||g.country:"",y=g.place||g.area&&(s.areas||[]).find(h=>h.id===g.area)?.site||N||"Not set",T=n.exports,I=ut(e),A=T?"JSON. Saved keys are left out.":`${t(Z(e,"exports").text)}${I?` Last export available until ${t(X(e.exportGraceUntil))}.`:""} <a href="#/billing">${I?"Open Billing":"See plans"}</a>`,j=bt(e)&&r,E=j?"":"Only an owner can clear browser data.",P=!!(e.email||e.name||e.plan!=="free"||e.chatPlan),M=P&&bt(e)&&r,l=h=>s.settingsNote&&s.noteAt===h?`<p class="hint mt8" role="status">${t(s.settingsNote)}</p>`:"";return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Settings</h1>
      <p class="lead">Workspace, region, units and stored data.</p>
    </div>
    ${ft(e)}
    <section class="panel" aria-label="Tour">
      <div class="panel-head"><h2 class="section-title">Tour</h2><span class="pill pill-optional">4 steps</span></div>
      <p class="hint">Name, region, first estimate and connections.</p>
      <p class="mt12"><button type="button" class="btn btn-secondary" id="show-tour-btn" data-action="show-tour">Show the tour</button></p>
    </section>
    <section class="panel" aria-label="Workspace">
      <div class="panel-head"><h2 class="section-title">Workspace</h2><span class="pill pill-optional">${t(n.name)}</span></div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Workspace name</span><input class="input" id="ws-input" data-field="ws-name" type="text" maxlength="60" autocomplete="off" enterkeyhint="done" value="${t(u)}"${b?"":" disabled"}></label>
        <button type="button" class="btn btn-primary" data-action="save-workspace"${b?"":' disabled aria-disabled="true"'}>Save name</button>
      </div>
      ${c?`<p class="hint mt8">${c}</p>`:'<p class="hint mt8">Shown in the top bar.</p>'}
      ${l("workspace")}
    </section>
    <section class="panel" aria-label="Default region">
      <div class="panel-head"><h2 class="section-title">Default region</h2><span class="pill ${y==="Not set"?"pill-optional":"pill-measured"}">${t(y)}</span></div>
      <p class="hint">Sets the region for Results and Regions.</p>
      <div class="location-grid mt12">
        <label><span class="field-label">Country</span><select class="input" id="set-country" data-setting="region-country"${r?"":" disabled"}>${C}</select></label>
        ${f}
      </div>
      ${l("region")}
    </section>
    <section class="panel" aria-label="Units">
      <div class="panel-head"><h2 class="section-title">Display units</h2><span class="pill pill-optional">Metric</span></div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Units</span><select class="input" id="set-units" disabled aria-disabled="true"><option value="metric">Metric: kWh, L, kg CO2</option></select></label>
      </div>
      <p class="hint mt8">Wh or kWh, mL or L, g or kg.</p>
    </section>
    <section class="panel" aria-label="Export all data">
      <div class="panel-head"><h2 class="section-title">Export all data</h2><span class="pill ${T?"pill-measured":"pill-optional"}">${T?"Included":"Locked"}</span></div>
      <p class="hint">${A}</p>
      <p class="mt12"><button type="button" class="btn btn-secondary" data-action="export-all"${T?"":' disabled aria-disabled="true"'}>Export all data (JSON)</button></p>
      ${l("export")}
    </section>
    <section class="panel" aria-label="Clear browser data">
      <div class="panel-head"><h2 class="section-title">Clear browser data</h2><span class="pill pill-rejected">Cannot be undone</span></div>
      <p class="hint">Removes saved results, keys, plan, receipts, Inbox items and settings. Opens in a clean Free state.</p>
      ${j&&s.confirmClear?`<div class="confirm-row mt12"><p class="hint grow">Clear everything stored by Kleen in this browser?</p>${T?'<button type="button" class="btn btn-secondary" data-action="export-all">Export all data first (JSON)</button>':""}<button type="button" class="btn btn-danger" data-action="clear-confirm">Clear everything</button><button type="button" class="btn btn-secondary" data-action="clear-cancel">Cancel</button></div>`:`<p class="mt12"><button type="button" class="btn btn-danger" data-action="clear-ask"${j?"":' disabled aria-disabled="true"'}>Clear browser data</button></p>`}
      ${E?`<p class="hint mt8">${t(E)}</p>`:""}
    </section>
    <section class="panel" aria-label="Delete account">
      <div class="panel-head"><h2 class="section-title">Delete account</h2>${P?'<span class="pill pill-rejected">Cannot be undone</span>':'<span class="pill pill-optional">None</span>'}</div>
      ${P?`<p class="hint">Deletes ${t(e.email||"this account")} and all Kleen data in this browser. Theme choice stays.</p>
          ${M?s.confirmDelete?'<div class="confirm-row mt12"><p class="hint grow">Delete this account and all Kleen account data in this browser? This cannot be undone.</p><button type="button" class="btn btn-danger" data-action="delete-account-confirm">Delete account and data</button><button type="button" class="btn btn-secondary" data-action="delete-account-cancel">Cancel</button></div>':'<p class="mt12"><button type="button" class="btn btn-danger" data-action="delete-account-ask">Delete account</button></p>':'<p class="hint mt8">Only an owner can delete the account.</p>'}`:'<p class="hint">No account is stored in this browser.</p>'}
    </section>
  </div>`}function De(s){let e=ee(),n=e.items,d=se(e),r=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Inbox</h1>
    <p class="lead">App notifications, newest first.</p>
  </div>`;if(!n.length)return`<div class="stack">
      ${r}
      <section class="panel empty-state" aria-label="No notifications">
        <h2 class="panel-title">No notifications yet.</h2>
        <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
      </section>
    </div>`;let b=n.map(c=>{let i=!c.read,m="";c.action&&c.action.href?m=`<a class="linkbtn" href="${t(c.action.href)}" data-action="inbox-open-link" data-id="${t(c.id)}">${t(c.action.label)}</a>`:c.action&&c.action.action&&(m=`<button type="button" class="linkbtn" data-action="${t(c.action.action)}" data-id="${t(c.id)}">${t(c.action.label)}</button>`);let u=i?`<button type="button" class="linkbtn" data-action="inbox-read" data-id="${t(c.id)}">Mark read</button>`:'<span class="inbox-read-state">Read</span>';return`<li class="inbox-item${i?" is-unread":""}">
      <span class="inbox-ico" aria-hidden="true">${ae(c.kind)}</span>
      <div class="inbox-main">
        <div class="inbox-top">
          <h3 class="inbox-title">${t(c.title)}</h3>
          ${i?'<span class="inbox-unread"><span class="inbox-dot" aria-hidden="true"></span>Unread</span>':""}
        </div>
        <p class="inbox-text">${t(c.text)}</p>
        <div class="inbox-meta">
          <time datetime="${t(c.at)}">${t(ne(c.at))}</time>
          <span class="inbox-actions">${m}${u}</span>
        </div>
      </div>
    </li>`}).join("");return`<div class="stack">
    ${r}
    <section class="panel" aria-label="Notifications">
      <div class="panel-head">
        <h2 class="section-title">Notifications</h2>
        <div class="inbox-tools">
          <span class="pill ${d?"pill-measured":"pill-optional"}">${d?`${d} unread`:"All read"}</span>
          <button type="button" class="btn btn-secondary btn-sm" data-action="inbox-read-all"${d?"":' disabled aria-disabled="true"'}>Mark all read</button>
        </div>
      </div>
      ${s&&s.inboxNote?`<p class="hint inbox-note" role="status">${t(s.inboxNote)}</p>`:""}
      <ul class="inbox-list" role="list">${b}</ul>
    </section>
  </div>`}export{kt as CARBON_PORTFOLIOS,ye as lockPanel,Se as viewBilling,we as viewCarbon,Ne as viewCheckout,ge as viewDashboard,De as viewInbox,fe as viewIntegrations,Ce as viewSettings,xe as viewTeam};
