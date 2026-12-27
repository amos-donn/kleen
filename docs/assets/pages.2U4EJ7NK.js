import{a as H,b as ft,d as le,e as et,f as gt}from"./chunk.WODD53F7.js";import{a as oe}from"./chunk.FLQ2JNXD.js";import{b as te,h as ee,i as se,j as ae,k as ie}from"./chunk.HYPPWANK.js";import"./chunk.3BHV7IKO.js";import{A as Y,B as Zt,D as X,E as zt,G as $t,H as tt,J as vt,M as Qt,N as yt,O as Xt,a as Ht,b as _,c as L,d as Wt,l as Kt,m as K,n as qt,o as Vt,p as Yt,q as Et,r as bt,s as ut,t as dt,u as ht,v as Gt,w as _t,x as Jt,y as At,z as q}from"./chunk.H3WZRWCF.js";import"./chunk.4Q5HE5QJ.js";import{d as ne,f as Pt}from"./chunk.4C2DYMQE.js";import{a as t,b as V,d as D,g as Q,h as Bt,i as Lt,j as G,k as Ft,l as ct,p as It}from"./chunk.7UU5SSWB.js";import{a as F,b as jt}from"./chunk.RRHUPC23.js";var re=864e5;function J(s){if(!s)return"";let e=new Date(s);return Number.isNaN(e.getTime())?"":e.toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric"})}function ce(s){let e=String(s||"");if(!e)return"";let n=new Date(e.length===10?e+"T00:00:00Z":e);return Number.isNaN(n.getTime())?e.slice(0,10):n.toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"})}function pt(s,e="Not published"){let n=String(s??"").trim();return!n||/^Missing:/i.test(n)?e:n}function U(s,e){return`<div class="kv"><span class="k">${t(s)}</span><span class="v">${e}</span></div>`}function me(s,e,n,d=""){let r=Y(s,e);return r?`<section class="panel lock-box" aria-label="${t(n)} locked">
    <div class="lock-head"><h2 class="section-title">${t(n)}</h2><span class="pill pill-optional">Locked</span></div>
    ${d?`<p class="hint mt8">${t(d)}</p>`:""}
    <p class="lock-line mt8">${t(r.text)}</p>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${t(r.ctaLabel||"See plans")}</a></p>
  </section>`:""}function wt(s){let e=q(s);return e?`<section class="panel role-banner" aria-label="Role limits"><p class="hint">${t(e)}</p></section>`:""}function kt(s,e,n,d){let r=D(n,e);return`<div class="stat">
    <div class="stat-head"><span class="stat-name">${t(s)}</span><span class="pill pill-estimated">Estimated</span></div>
    <div class="stat-big">${r.mid}</div>
    <div class="stat-range">Range ${r.range}</div>
    ${d?`<div class="stat-src">${d}</div>`:""}
  </div>`}async function be(s,e,n){let d=K(e),r=Ft(),u=tt(),c=X(e,u),i=s.dash||{preset:"30d",trend:"day"},h=ct(r,-29),b=r;if(i.preset==="7d")h=ct(r,-6);else if(i.preset==="all")h="0000-01-01";else if(i.preset==="custom"){if(h=It(i.from)?i.from:ct(r,-29),b=It(i.to)?i.to:r,h>b){let a=h;h=b,b=a}b>r&&(b=r)}let g=!1;if(d.historyDays){let a=Zt(e);h<a&&(h=a,g=!0)}let x=Qt(c,h,b),p=vt(x),C=x.length-p.length,w=yt(p),N=i.trend==="week"?"week":"day",y=Xt(p,N),R=u.length-c.length,I=g||R>0,A=`<div class="period-row">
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
      <label><span class="field-label">From</span><input class="input" type="date" id="dash-from" data-dash-date="from" value="${t(i.from||ct(r,-29))}" max="${r}"></label>
      <label><span class="field-label">To</span><input class="input" type="date" id="dash-to" data-dash-date="to" value="${t(i.to||r)}" max="${r}"></label>
    </div>`:""}
  </div>`,j=x.length===0?"":` Showing ${x.length} of ${u.length} saved ${u.length===1?"result":"results"}${d.historyDays?` from ${t(h)} to ${t(b)}`:""}.`,E=I?`<section class="panel lock-box" aria-label="Plan history limits">
        <p class="hint">${d.historyDays?`Free keeps ${d.historyDays} days of history and ${d.maxSavedResults} saved results.`:""}${j} <a href="#/billing">See plans</a></p>
      </section>`:"",P=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Dashboard</h1>
    <p class="lead">Usage from saved results${x.length?` (${t(h)} to ${t(b)})`:""}.</p>
  </div>`,B=new Date().getMonth()===11?`<section class="panel wrapped-card" aria-label="Wrapped">
        <div class="panel-head"><h2 class="section-title">Your ${new Date().getFullYear()} wrapped</h2><span class="pill pill-optional">December</span></div>
        <p class="hint">Your year in saved results.</p>
        <p class="mt12"><a class="btn btn-primary" href="#/wrapped/${new Date().getFullYear()}" data-focus="open-wrapped">Open Wrapped ${new Date().getFullYear()}</a></p>
      </section>`:"";if(c.length===0){let a=u.length>0,k=a?`${u.length} saved ${u.length===1?"result":"results"} outside your plan limits.${d.historyDays?` Free keeps the newest ${d.maxSavedResults} from the last ${d.historyDays} days.`:""}`:"",S=a?`${k}${s.savedNote?` ${s.savedNote}`:""}`:s.savedNote||"",f=a?`<section class="panel empty-state" aria-label="Saved results outside plan limits">
          <h2 class="panel-title">No saved results to show.</h2>
          <p class="hint mt8">${t(S)}</p>
          <p class="mt16"><a class="btn btn-primary" href="#/billing">See plans</a></p>
        </section>`:`<section class="panel empty-state" aria-label="No saved results">
          <h2 class="panel-title">No saved results yet.</h2>
          ${S?`<p class="hint mt8" role="status">${t(S)}</p>`:""}
          <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
        </section>`,W=await oe(n,{title:"Example estimate"});return`<div class="stack">
      ${P}
      ${f}
      ${W}
      ${B}
    </div>`}if(x.length===0)return`<div class="stack">
      ${P}
      <section aria-label="Dashboard period">${A}</section>
      ${E}
      <section class="panel empty-state" aria-label="No saved results in period">
        <h2 class="panel-title">No saved results in this period.</h2>
        <p class="hint mt8">${c.length} saved ${c.length===1?"result":"results"} in total.</p>
        <p class="mt16"><button type="button" class="btn btn-primary" data-action="dash-period" data-value="all">Show all saved results</button></p>
      </section>
      ${B}
    </div>`;let l=w.totals,v=`<section class="panel" aria-label="Totals for the chosen period">
    <div class="panel-head"><h2 class="section-title">Totals</h2><span class="pill pill-measured">${l.count} counted</span></div>
    <div class="stats">
      ${kt("Energy","energy",l.energy,"")}
      ${kt("Water","water",l.water,"")}
      ${kt("CO2","co2",l.co2,"")}
    </div>
    <p class="hint mt12">Counted: ${Q(l.tokens.total)} tokens (in ${Q(l.tokens.in)}, out ${Q(l.tokens.out)})${l.requests!=null?`, ${Bt(l.requests)} measured requests`:""}.${C>0?` ${C} overlapping ${C===1?"result counts":"results count"} once.`:""} <a class="inline-link" href="${F("/kleen/mockup/method/")}">Method</a></p>
  </section>`,T=Math.max(...y.map(a=>a.energy.mid),0),st=y.map(a=>{let k=D(a.energy,"energy"),S=T>0?Math.max(3,Math.round(a.energy.mid/T*100)):3,f=N==="week"?`Week of ${a.key}`:a.key;return`<span class="bar" style="height:${S}%" title="${t(`${f}: ${k.mid}, range ${k.range}, ${a.count} saved`)}"></span>`}).join(""),St=y.map(a=>{let k=D(a.energy,"energy"),S=D(a.water,"water"),f=D(a.co2,"co2"),W=N==="week"?`Week of ${a.key}`:a.key;return`<tr>
      <td class="num">${t(W)}</td>
      <td class="r num">${a.count}</td>
      <td class="r num">${k.mid}<span class="range">${k.rangeNum} ${k.unit}</span></td>
      <td class="r num">${S.mid}<span class="range">${S.rangeNum} ${S.unit}</span></td>
      <td class="r num">${f.mid}<span class="range">${f.rangeNum} ${f.unit}</span></td>
    </tr>`}).join(""),Nt=`<section class="panel" aria-label="Trend">
    <div class="panel-head"><h2 class="section-title">Trend by ${N}</h2><span class="pill pill-estimated">Estimated</span></div>
    <div class="bar-scroll" aria-hidden="true"><div class="bars">${st}</div></div>
    <div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Trend by ${N} table, scroll sideways if needed">
      <table class="table">
        <caption class="sr-only">Saved results trend by ${N}</caption>
        <thead><tr><th scope="col">${N==="week"?"Week starting":"Day"}</th><th scope="col" class="r">Saved</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${St}</tbody>
      </table>
    </div>
  </section>`,Ct=w.models.slice(0,5).map(a=>{let k=D(a.energy,"energy"),S=D(a.water,"water"),f=D(a.co2,"co2");return`<tr>
      <td><span class="model-name">${t(Pt(a.model))}</span><span class="sub">${t(ne(a.provider))}</span></td>
      <td class="r num">${Q(a.tokens)}<span class="range">${Lt(a.share)} of tokens</span></td>
      <td class="r num">${k.mid}<span class="range">${k.rangeNum} ${k.unit}</span></td>
      <td class="r num">${S.mid}<span class="range">${S.rangeNum} ${S.unit}</span></td>
      <td class="r num">${f.mid}<span class="range">${f.rangeNum} ${f.unit}</span></td>
    </tr>`}).join(""),Dt=`<section class="panel" aria-label="Top models">
    <div class="panel-head"><h2 class="section-title">Top models</h2><span class="pill pill-estimated">Estimated</span></div>
    ${w.models.length===0?'<p class="hint">No model rows in these saved results.</p>':`<div class="table-wrap scroll" tabindex="0" role="region" aria-label="Top models table, scroll sideways if needed">
      <table class="table">
        <caption class="sr-only">Top models by energy use</caption>
        <thead><tr><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${Ct}</tbody>
      </table>
    </div>`}
  </section>`,Z=w.regions.slice(0,5).map(a=>{let k=D(a.energy,"energy"),S=D(a.water,"water"),f=D(a.co2,"co2");return`<tr>
      <td><span class="model-name">${t(a.name)}</span><span class="sub">${t(a.operator)} · ${t(a.region||a.country)}</span></td>
      <td class="r num">${Lt(a.share)}<span class="range">of tokens</span></td>
      <td class="r num">${k.mid}<span class="range">${k.rangeNum} ${k.unit}</span></td>
      <td class="r num">${S.mid}<span class="range">${S.rangeNum} ${S.unit}</span></td>
      <td class="r num">${f.mid}<span class="range">${f.rangeNum} ${f.unit}</span></td>
    </tr>`}).join(""),z=`<section class="panel" aria-label="Top regions">
    <div class="panel-head"><h2 class="section-title">Top regions</h2><span class="pill pill-estimated">Likely</span></div>
    ${w.regions.length===0?'<p class="hint">No region rows in these saved results.</p>':`<div class="table-wrap scroll" tabindex="0" role="region" aria-label="Top regions table, scroll sideways if needed">
      <table class="table">
        <caption class="sr-only">Top data centers by energy use</caption>
        <thead><tr><th scope="col">Data center</th><th scope="col" class="r">Token share</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${Z}</tbody>
      </table>
    </div>`}
  </section>`,Rt=x.map(a=>{let k=a.result&&a.result.region,S=k&&k.mode==="selected"?` · Region ${t(k.name||k.code)}`:"",f=a.result&&a.result.routing||a.routing||null,W=f&&f.pair?f.pair:"",at=f&&f.line?f.line:"",nt=W?`Period ${t(a.range.from)} to ${t(a.range.to)} · ${t(W)}`:`Period ${t(a.range.from)} to ${t(a.range.to)}${S}`,lt=D(a.energy,"energy"),ot=D(a.water,"water"),it=D(a.co2,"co2"),Mt=(a.models||[]).map(o=>Pt(o)).join(", ")||"Unknown model",Ot=s.confirmDeleteId===a.id?`<tr class="confirm-row">
      <td colspan="7">
        <div class="confirm-row-in">
          <p class="hint grow">Delete this saved result (${t(a.range.from)} to ${t(a.range.to)})? This cannot be undone.</p>
          <div class="row-actions">
            ${bt(e,"exports")?`<button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="json" data-id="${t(a.id)}">Export first (JSON)</button><button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="csv" data-id="${t(a.id)}">Export first (CSV)</button>`:""}
            <button type="button" class="btn btn-danger btn-sm" data-action="delete-saved-confirm" data-id="${t(a.id)}">Delete</button>
            <button type="button" class="btn btn-secondary btn-sm" data-action="delete-saved-cancel">Cancel</button>
          </div>
        </div>
      </td>
    </tr>`:"";return`<tr>
      <td class="num">${t(a.day||String(a.savedAt).slice(0,10))}</td>
      <td><span class="model-name">${t(Mt)}</span><span class="sub" data-saved-pair="${t(W)}">${nt}</span>${at?`<span class="sub" data-saved-routing="${t(at)}">${t(at)}</span>`:""}</td>
      <td class="r num">${Q(a.tokens&&a.tokens.total||0)}</td>
      <td class="r num">${lt.mid}<span class="range">${lt.rangeNum} ${lt.unit}</span></td>
      <td class="r num">${ot.mid}<span class="range">${ot.rangeNum} ${ot.unit}</span></td>
      <td class="r num">${it.mid}<span class="range">${it.rangeNum} ${it.unit}</span></td>
      <td class="r"><div class="row-actions"><button type="button" class="btn btn-secondary btn-sm" data-action="open-saved" data-id="${t(a.id)}">Open</button><button type="button" class="btn btn-quiet btn-sm" data-action="delete-saved-ask" data-id="${t(a.id)}">Delete</button></div></td>
    </tr>${Ot}`}).join(""),Tt=`<section class="panel" aria-label="Saved results">
    <div class="panel-head"><h2 class="section-title">Saved results</h2><span class="pill pill-measured">${x.length}</span></div>
    ${s.savedNote?`<p class="hint mt8" role="status">${t(s.savedNote)}</p>`:""}
    <div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Saved results table, scroll sideways if needed">
      <table class="table saved-table">
        <caption class="sr-only">Saved results</caption>
        <thead><tr><th scope="col">Saved</th><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
        <tbody>${Rt}</tbody>
      </table>
    </div>
  </section>`;return`<div class="stack">
    ${P}
    <section aria-label="Dashboard period">${A}</section>
    ${E}
    ${v}
    ${Nt}
    <div class="dash-cols">
      ${Dt}
      ${z}
    </div>
    ${Tt}
    ${B}
  </div>`}async function ue(s,e){let n=s.integrations&&s.integrations.apps||{},d=s.fields||{},r=[{id:"slack",name:"Slack",label:"Channel",def:"#ai-footprint",opts:[["daily","Daily summary"],["weekly","Weekly summary"]]},{id:"sheets",name:"Google Sheets",label:"Spreadsheet",def:"AI footprint",opts:[["save","On save"],["daily","Daily"]]},{id:"webhook",name:"Webhook",label:"Endpoint URL",def:"https://hooks.myteam.dev/kleen",opts:[["save","On save"],["daily","Daily"]]}],u=s.intTestSaved||{};return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
      <h1>Integrations</h1>
      <p class="lead">Slack, Google Sheets and webhook settings.</p>
    </div>
    <div class="int-list">${r.map(i=>{let h=n[i.id],b=!!(h&&h.connected),g=d[`int-${i.id}-target`],x=b?h.target:g!==void 0?g:i.def,p=b?h.when||i.opts[0][0]:d[`int-${i.id}-when`]||i.opts[0][0],C=s.integrationSaved&&s.integrationSaved.app===i.id?s.integrationsNote:"";return`<section class="int-row" aria-label="${t(i.name)}" data-status="${b?"saved":"not saved"}">
        <div class="int-id">
          <h2 class="int-name">${t(i.name)}</h2><span class="int-state">${b?"Saved":"Not saved"}</span>
        </div>
        <div class="int-form">
          <label><span class="field-label">${t(i.label)}</span><input class="input" id="int-${i.id}-target" type="${i.id==="webhook"?"url":"text"}" inputmode="${i.id==="webhook"?"url":"text"}" enterkeyhint="done" value="${t(x)}" autocomplete="off"${b?" disabled":""}></label>
          <label><span class="field-label">When</span><select class="input" id="int-${i.id}-when"${b?" disabled":""}>${i.opts.map(([w,N])=>`<option value="${w}"${p===w?" selected":""}>${N}</option>`).join("")}</select></label>
        </div>
        <div class="int-act">
          <p class="row-actions">${b?`<button type="button" class="btn btn-secondary btn-sm${u[i.id]?" btn-wrap":""}" data-action="int-test" data-id="${i.id}">${u[i.id]?"Saved to Inbox":"Save test to Inbox"}</button><button type="button" class="btn btn-quiet btn-sm" data-action="int-disconnect" data-id="${i.id}">Remove</button>`:`<button type="button" class="btn btn-primary btn-sm" data-action="int-connect" data-id="${i.id}">Save in browser</button>`}</p>
          ${C?`<p class="hint mt8" data-int-result role="status">${t(C)}</p>`:""}
        </div>
      </section>`}).join("")}</div>
    <p><a class="btn btn-secondary btn-sm" href="${F("/kleen/mockup/integrations/")}">View integrations</a></p>
  </div>`}var xt=[["value","Value",12],["impactLite","Impact Lite",16],["impact","Impact",20]];async function he(s,e){let{default:n}=await import("./ledger-payments.YKKQE7UK.js"),d=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Carbon</p>
    <h1>Carbon</h1>
    <p class="lead">Estimate credits from saved results.</p>
  </div>`,r=X(e,tt()),u=vt(r),i=yt(u).totals,h=D(i.co2,"co2"),b=i.co2.mid/1e6,g=i.co2.low/1e6,x=i.co2.high/1e6,p=l=>V(l,3),C=i.count===0?`<section class="panel empty-state" aria-label="No saved usage">
        <h2 class="panel-title">No saved results yet.</h2>
        <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
      </section>`:`<section class="panel" aria-label="Saved usage">
        <div class="panel-head"><h2 class="section-title">CO2 from saved results</h2><span class="pill pill-estimated">Estimated</span></div>
        <div class="stats stats-2">
          <div class="stat">
            <div class="stat-head"><span class="stat-name">CO2 from saved results</span></div>
            <div class="stat-big">${h.mid}</div>
            <div class="stat-range">Range ${h.range}</div>
          </div>
          <div class="stat">
            <div class="stat-head"><span class="stat-name">Credits to pay it off</span><span class="pill pill-optional">1 credit = 1,000 kg CO2</span></div>
            <div class="stat-big">${p(b)} ${Math.abs(b-1)<5e-4?"credit":"credits"}</div>
            <div class="stat-range">Range ${p(g)} – ${p(x)} credits</div>
          </div>
        </div>
      </section>`,w=ft().filter(l=>l.kind==="credit"),N=w.reduce((l,v)=>l+(Number(v.tonnes)||0),0),y=w.reduce((l,v)=>l+(Number(v.amountUsd)||0),0),R=s.fields||{},I=R["cr-portfolio"]||"value",A=R["cr-tonnes"]!==void 0?R["cr-tonnes"]:"1",j=xt.find(l=>l[0]===I)||xt[0],E=Number(A)>0?Number(A)*j[2]:0,P=w.map(l=>`<tr>
      <td class="num">${t(et(l))}</td>
      <td><span class="model-name">${t(l.id)}</span><span class="sub">${t(l.portfolioName||l.portfolio)}</span></td>
      <td class="r num">${t(V(Number(l.tonnes)||0,3))} t</td>
      <td class="r num">${t(G(Number(l.amountUsd)||0))}</td>
      <td>${t(l.referenceId||H)}</td>
      <td>${t(l.projectName||H)}</td>
      <td>${t(l.registryName||H)}</td>
      <td>${t(l.retirementDate||H)}</td>
      <td class="r"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${t(l.id)}">Download receipt</button></td>
    </tr>`).join(""),B=n.filter(l=>l.status==="paid").map(l=>`<tr>
      <td class="num">${t(ce(l.ts))}</td>
      <td><span class="model-name">${t(l.id)}</span><span class="sub">${t(l.portfolioName||l.portfolio)}</span></td>
      <td class="r num">${t(Number(l.paidOffKg||l.kg||0).toLocaleString("en-US",{maximumFractionDigits:4}))} kg</td>
      <td>${t(pt(l.referenceId))}</td>
      <td>${t(pt(l.projectName))}</td>
      <td>${t(pt(l.registryName))}</td>
      <td>${t(pt(l.retirementDate,"Not published"))}</td>
    </tr>`).join("");return`<div class="stack">
    ${d}
    ${C}
    <div class="dash-cols">
      <section class="panel" aria-label="Test order">
        <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-optional">1 credit = 1 tonne CO2</span></div>
        <div class="int-form">
          <label><span class="field-label">Portfolio</span><select class="input" id="cr-portfolio" data-field="cr-portfolio">${xt.map(([l,v,T])=>`<option value="${l}"${I===l?" selected":""}>${v} · $${T} per tonne</option>`).join("")}</select></label>
          <label><span class="field-label">Tonnes of CO2</span><input class="input mono" id="cr-tonnes" data-field="cr-tonnes" type="number" inputmode="decimal" enterkeyhint="done" autocomplete="off" min="0.01" step="0.01" value="${t(A)}"></label>
        </div>
        <p class="hint mt8">Test total: <strong class="mono" id="cr-total">${t(G(E))}</strong></p>
        <p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="credits-buy">Start test order</button></p>
        ${s.creditsNote?`<p class="hint mt8" role="status">${t(s.creditsNote)}</p>`:""}
      </section>
      <section class="panel" aria-label="Test receipts">
        <div class="panel-head"><h2 class="section-title">Test receipts</h2><span class="pill pill-measured">${w.length}</span></div>
        ${w.length===0?'<p class="hint">No test orders yet.</p>':`<p class="hint">Test tonnes: <strong class="mono">${t(V(N,3))} t</strong> · ${t(G(y))}.</p><div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Receipts table, scroll sideways if needed"><table class="table"><caption class="sr-only">Carbon credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">CO2</th><th scope="col" class="r">Amount</th><th scope="col">Reference</th><th scope="col">Project</th><th scope="col">Registry</th><th scope="col">Retirement date</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${P}</tbody></table></div>`}
      </section>
    </div>
    <section class="panel" aria-label="Carbon ledger">
      <div class="panel-head"><h2 class="section-title">Public ledger retired batches</h2><span class="pill pill-measured">${n.filter(l=>l.status==="paid").length} paid</span></div>
      ${B?`<div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Public ledger retired batches, scroll sideways if needed"><table class="table"><caption class="sr-only">Public ledger retired batches</caption><thead><tr><th scope="col">Date</th><th scope="col">Batch</th><th scope="col" class="r">CO2</th><th scope="col">Reference</th><th scope="col">Project</th><th scope="col">Registry</th><th scope="col">Retirement date</th></tr></thead><tbody>${B}</tbody></table></div>`:""}
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="${F("/kleen/ledger/")}">View the public ledger</a></p>
    </section>
  </div>`}function $e(s,e){let n=e&&Array.isArray(e.members)?e.members:[];return[{id:"self",email:s.email||"Account",role:s.role,status:"active",self:!0},...n]}function ve(s,e){let n=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Team</h1>
    <p class="lead">Members, roles and seats in this workspace.</p>
  </div>`;if(!bt(e,"teamDashboard"))return`<div class="stack">${n}
      <section class="panel lock-box" aria-label="Team is on Business">
        <div class="lock-head"><h2 class="section-title">Team is on Business</h2><span class="pill pill-optional">Locked</span></div>
        <p class="lock-line mt8">Team list, roles and ${L.business.seats} seats.</p>
        <p class="hint mt8">You are on ${t(K(e).name)}.</p>
        <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">See Business plans</a></p>
      </section>
    </div>`;let d=K(e),r=$e(e,s.team),u=$t(e,s.team),c=d.seats,i=typeof c=="number"&&u>=c,h=r[0],b=_t(e),g=Jt(e)&&dt(e),x=r.map(y=>{let R=!!y.self,I;return R||!b?I=`<span class="role-tag">${t(At(y.role))}</span>`:I=`<select class="input input-sm" data-role-for="${t(y.id)}" aria-label="Role for ${t(y.email)}">
        <option value="owner" ${y.role==="owner"?"selected":""}>Owner</option>
        <option value="member" ${y.role==="member"?"selected":""}>Member</option>
        <option value="viewer" ${y.role==="viewer"?"selected":""}>Viewer</option>
      </select>`,`<tr>
      <td><span class="model-name">${t(y.email)}</span>${R?'<span class="sub">You</span>':""}</td>
      <td>${I}</td>
      <td><span class="pill ${y.status==="active"?"pill-connected":"pill-off"}">${y.status==="active"?"Active":"In team list"}</span></td>
      <td class="r">${!R&&b?`<button type="button" class="btn btn-quiet btn-sm" data-action="team-remove" data-id="${t(y.id)}" aria-label="Remove ${t(y.email)}">Remove</button>`:""}</td>
    </tr>`}).join(""),p=typeof c=="number"?`${u} of ${c} included ${c===1?"seat":"seats"} used.`:`${u} ${u===1?"seat":"seats"} used. Seats for ${t(d.name)} are set by custom terms.`,C=s.fields||{},w=C["team-role-select"]==="viewer"?"viewer":"member",N=dt(e)?g?`<div class="invite-grid">
          <label><span class="field-label">Email</span><input class="input" id="team-email" data-field="team-email" type="email" inputmode="email" enterkeyhint="send" autocomplete="off" placeholder="name@company.com" value="${t(C["team-email"]||"")}"></label>
          <label><span class="field-label">Role</span><select class="input" id="team-role-select" data-field="team-role-select">
            <option value="member" ${w==="member"?"selected":""}>Member</option>
            <option value="viewer" ${w==="viewer"?"selected":""}>Viewer</option>
          </select></label>
          <div class="invite-act"><button type="button" class="btn btn-primary" data-action="team-invite"${i?' disabled aria-disabled="true"':""}>Add to team list</button></div>
        </div>
        ${i?`<p class="hint mt8">All included seats are in use.${typeof d.seats=="number"?" More seats are available on Enterprise.":""}</p>`:""}`:`<p class="hint">${t(q(e)||"Only owners and members can invite.")}</p>`:`<p class="hint">${t(q(e))}</p>`;return`<div class="stack">
    ${n}
    ${wt(e)}
    <section class="panel" aria-label="Seats">
      <div class="panel-head"><h2 class="section-title">Seats</h2><span class="pill pill-measured">${t(d.name)}</span></div>
      <p class="hint">${p}</p>
      <div class="meter mt12" role="img" aria-label="${u} of ${typeof c=="number"?c:"custom"} seats used">
        <div class="meter-track"><span class="meter-fill" style="width:${typeof c=="number"?Math.min(100,Math.round(u/c*100)):u>0?100:0}%"></span></div>
        <div class="meter-meta"><span>${u} used</span><span>${typeof c=="number"?`${c} included`:"Custom terms"}</span></div>
      </div>
    </section>
    <section class="panel" aria-label="View as role">
      <div class="panel-head"><h2 class="section-title">Your role</h2></div>
      <div class="period-row mt12">
        <div class="seg" role="group" aria-label="View as role">
          ${["owner","member","viewer"].map(y=>`<button type="button" data-action="set-role" data-role="${y}" aria-pressed="${e.role===y}">${At(y)}</button>`).join("")}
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
          <tbody>${x}</tbody>
        </table>
      </div>
      ${s.teamMemberNote?`<p class="hint mt8" role="status">${t(s.teamMemberNote)}</p>`:""}
    </section>
    <section class="panel" aria-label="Invite">
      <div class="panel-head"><h2 class="section-title">Add to team list</h2><span class="pill pill-optional">Team list</span></div>
      <div class="mt12">${N}</div>
      ${s.teamInviteNote?`<p class="hint mt8" role="status">${t(s.teamInviteNote)}</p>`:""}
    </section>
  </div>`}function ye(s,e){let n=K(e),d=qt(e),r=Kt(e),u=tt(),c=X(e,u).length,i=Object.keys(s.keys||{}).filter(o=>s.keys[o]).length,h=$t(e,s.team),b=Gt(e),g=Vt(e),x=Yt(e),p=e.plan==="trial"?g?`<section class="panel lock-box" aria-label="Trial ended"><p class="hint">Trial ended ${t(Et(e))}. You are on Free.</p></section>`:`<section class="panel trial-panel" aria-label="Trial countdown"><p class="hint"><strong class="k-inline">Trial:</strong> ${x} ${x===1?"day":"days"} left, ends ${t(Et(e))}.</p></section>`:"",C=o=>jt(o,"/kleen/#/billing"),w=r==="personal"||r==="business",N=!!e.canceled,y=e.renewalAt||(e.purchasedAt?e.purchasedAt+30*re:null),R=e.accessEnds||y,I=J(R),A=J(y),j=_.indexOf(r),E=r==="business"?"personal":r==="personal"||r==="trial"?"free":"",P=_.map(o=>{let $=L[o],m=r===o,O="";return m?O="":o==="trial"?O=r==="free"?e.signedIn?'<button type="button" class="btn btn-secondary btn-sm" data-action="start-trial">Start 14 day trial</button>':`<a class="btn btn-secondary btn-sm" href="${C("Trial")}">Start 14 day trial</a>`:'<button type="button" class="btn btn-secondary btn-sm" disabled aria-disabled="true" title="Trial is available on Free">Start 14 day trial</button>':o==="personal"?O=r==="business"?'<button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="personal">Downgrade to Personal</button>':'<button type="button" class="btn btn-secondary btn-sm" data-action="checkout-plan" data-plan="personal">Choose Personal</button>':o==="business"?O='<button type="button" class="btn btn-secondary btn-sm" data-action="checkout-plan" data-plan="business">Choose Business</button>':o==="free"?O=e.signedIn&&j>_.indexOf("free")?'<button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="free">Switch to Free</button>':"":O=`<a class="btn btn-secondary btn-sm" href="${F("/kleen/contact/")}">Contact Kleen</a>`,`<div class="plan-card${m?" is-current":""}" role="group" aria-label="${t($.name)} plan${m?", current plan":""}">
      <span class="plan-top"><span class="plan-name">${t($.name)}</span></span>
      <span class="plan-who">${t($.who)}</span>
      <span class="plan-price">${t($.price)}</span>
      <div class="plan-act">${m?'<span class="plan-current">Current</span>':O}</div>
    </div>`}).join(""),B=e.signedIn&&e.role!=="owner"?q(e)||"Only an owner can change the plan.":"Change your plan.";function l(o,$,m,O="",M="No limit",rt=""){let mt=typeof m=="number",de=mt?Math.min(100,Math.round($/m*100)):m===!1||m===0?0:100,pe=rt||(m===!1?"Locked":`${$} / ${mt?m:M}`);return`<div class="usage-row">
      <div class="usage-top"><span class="usage-name">${t(o)}</span><span class="usage-val num">${t(pe)}</span></div>
      <div class="meter-track" aria-hidden="true"><span class="meter-fill" style="width:${de}%"></span></div>
      ${O?`<p class="hint mt8">${O}</p>`:""}
    </div>`}let v=n.maxSavedResults,T=n.apiKeys?"":t(Y(e,"apiKeys").text),st=ut(e),St=n.exports?"":st?`Last export available until ${t(J(e.exportGraceUntil))}.`:t(Y(e,"exports").text),Nt=n.exports?"On":st?"Last export only":"Locked",Ct=`<section class="panel" aria-label="Usage against plan limits">
    <div class="panel-head"><h2 class="section-title">Usage against plan limits</h2></div>
    ${l("Saved results",c,v,"","Unlimited")}
    ${l("History kept",1,1,"","Full",n.historyDays?`${n.historyDays} days`:"Full history")}
    ${n.teamDashboard?l("Seats in team list",h,n.seats,"","Custom seats"):l("Seats in team list",0,!1,"","","Locked")}
    ${l("Provider keys",i,!!n.apiKeys,T,"Unlimited",n.apiKeys?`${i} connected`:"Locked")}
    ${l("Exports",n.exports?1:0,!!n.exports,St,"On",Nt)}
  </section>`,Dt='<svg class="cmp-mark" role="img" aria-label="Yes" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',Z='<svg class="cmp-mark is-no" role="img" aria-label="No" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 6l12 12M18 6l-12 12"/></svg>',z=o=>o?Dt:Z,Rt=[["Who it is for",o=>t(o.who)],["Price",o=>t(o.price)],["Account",o=>t(o.account)],["Enter tokens by hand",()=>z(!0)],["Provider keys",o=>z(o.apiKeys)],["History kept",o=>t(o.historyDays?`${o.historyDays} days`:"Full")],["Saved results",o=>t(o.maxSavedResults?String(o.maxSavedResults):"Unlimited")],["Exports (JSON and CSV)",o=>z(o.exports)],["API and SDK",()=>Z],["Integrations",()=>Z],["Carbon credit purchase",()=>Z],["Seats in team list",o=>t(o.teamDashboard?typeof o.seats=="number"?o.id==="business"?`${o.seats} seats included`:String(o.seats):"Custom seats":"No team list")],["Team workspace and dashboard",o=>z(o.teamDashboard)]],Tt=`<section class="panel" aria-label="Plan matrix">
    <div class="panel-head"><h2 class="section-title">Compare plans</h2><span class="pill pill-optional">Prices</span></div>
    <div class="table-wrap matrix-wrap">
      <table class="table matrix-table">
        <caption class="sr-only">Compare plans</caption>
        <thead><tr><th scope="col">Feature</th>${_.map(o=>`<th scope="col" class="${o===r?"is-current":""}">${t(L[o].name)}${o===r?'<span class="sub">Current</span>':""}</th>`).join("")}</tr></thead>
        <tbody>
          ${Rt.map(([o,$])=>`<tr><th scope="row">${t(o)}</th>${_.map(m=>`<td class="${m===r?"is-current":""}" data-plan="${t(L[m].name)}">${$(L[m])}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
    </div>
  </section>`,a=o=>{let $=n,m=L[o];if(!m)return"";let O=rt=>rt?"On":"Locked",M=[];return $.price!==m.price&&M.push(["Price",`${$.price} -> ${m.price}`]),$.historyDays!==m.historyDays&&M.push(["History kept",`${$.historyDays?`${$.historyDays} days`:"Full"} -> ${m.historyDays?`${m.historyDays} days`:"Full"}`]),M.push(["Saved results",`${typeof $.maxSavedResults=="number"?$.maxSavedResults:"Unlimited"} -> ${typeof m.maxSavedResults=="number"?m.maxSavedResults:"Unlimited"}`]),$.exports!==m.exports&&M.push(["Exports (JSON and CSV)",`${O($.exports)} -> ${O(m.exports)}`]),$.apiKeys!==m.apiKeys&&M.push(["Provider keys",`${O($.apiKeys)} -> ${O(m.apiKeys)}`]),$.teamDashboard!==m.teamDashboard&&M.push(["Team workspace and dashboard",`${O($.teamDashboard)} -> ${O(m.teamDashboard)}`]),$.seats!==m.seats&&M.push(["Seats",`${typeof $.seats=="number"?$.seats:"Custom"} -> ${typeof m.seats=="number"?m.seats:"Custom"}`]),$.support!==m.support&&M.push(["Support",`${$.support} -> ${m.support}`]),M.map(([rt,mt])=>`<tr><th scope="row">${t(rt)}</th><td>${t(mt)}</td></tr>`).join("")},S=s.downgrade&&L[s.downgrade]&&s.downgrade!==r&&_.indexOf(s.downgrade)<j?(()=>{let o=L[s.downgrade],$=!o.exports&&n.exports?"Last export stays available for 30 days.":"";return`<section class="panel lock-box" aria-label="Downgrade preview">
      <div class="lock-head"><h2 class="section-title">Downgrade to ${t(o.name)}?</h2><span class="pill pill-optional">Before you confirm</span></div>
      <p class="hint mt8">What changes:</p>
      <div class="table-wrap mt12" tabindex="0" role="region" aria-label="Downgrade changes">
        <table class="table"><caption class="sr-only">Plan changes after downgrade</caption><thead><tr><th scope="col">Feature</th><th scope="col">Now -> After</th></tr></thead><tbody>${a(s.downgrade)}</tbody></table>
      </div>
      <p class="hint mt8">${$}${$?" Older or over-limit data stays hidden.":""}</p>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="downgrade-confirm" data-plan="${t(s.downgrade)}">Confirm downgrade to ${t(o.name)}</button>
        <button type="button" class="btn btn-secondary" data-action="downgrade-cancel">Keep ${t(n.name)}</button>
      </div>
    </section>`})():"",f=ft(),W=f.map(o=>`<tr>
      <td class="num">${t(et(o))}</td>
      <td><span class="model-name">${t(o.id)}</span><span class="sub">${t(o.title)}</span></td>
      <td class="r num">${t(gt(o.amountUsd))}</td>
      <td class="r"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${t(o.id)}">Download receipt</button></td>
    </tr>`).join(""),at=`<section class="panel" aria-label="Receipts">
    <div class="panel-head"><h2 class="section-title">Receipts</h2><span class="pill pill-measured">${f.length}</span></div>
    ${f.length===0?'<p class="hint mt8">No receipts yet.</p>':`<div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Receipts table, scroll sideways if needed"><table class="table"><caption class="sr-only">Plan and credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">Amount</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${W}</tbody></table></div>`}
  </section>`,nt=ie(),lt=st?`<section class="panel" aria-label="Last export">
    <div class="panel-head"><h2 class="section-title">Last export</h2><span class="pill pill-optional">30 day access</span></div>
    <p class="hint">Available until ${t(J(e.exportGraceUntil))}.</p>
    ${nt?`<p class="hint mt8">${t(nt.name)} · saved ${t(String(nt.at||"").slice(0,10))}</p><p class="mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="export-last">Download last export</button></p>`:'<p class="hint mt8">No export file saved before the downgrade.</p>'}
  </section>`:"",ot=e.signedIn?`<p class="hint mt8">Signed in as ${t(e.email||"Account")}.</p>`:e.email?`<p class="hint mt8">Signed out. ${t(e.email)}. <a href="${Wt}">Sign in</a></p>`:'<p class="hint mt8">No account.</p>',it=w?`<div class="mt12">
    ${N?`<p class="hint"><strong class="k-inline">Renewal canceled.</strong> ${t(n.name)} stays active until ${t(I)}.</p>
         <p class="mt8"><button type="button" class="btn btn-secondary btn-sm" data-action="resume-renewal">Resume renewal</button></p>`:`<p class="hint"><strong class="k-inline">Renewal:</strong> ${A?t(A):"not set"}.</p>`}
    <div class="row-actions mt12">
      ${N?"":'<button type="button" class="btn btn-secondary btn-sm" data-action="cancel-renewal">Cancel renewal</button>'}
      ${E?`<button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="${t(E)}">Downgrade to ${t(L[E].name)}</button>`:""}
    </div>
  </div>`:r==="trial"&&E?'<div class="row-actions mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="free">Downgrade to Free</button></div>':"",Ut=`<section class="panel" aria-label="Kleen Chat preview">
    <div class="panel-head"><h2 class="section-title">Kleen Chat</h2><span class="pill pill-optional">Preview</span></div>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="${(o=>F(`/signin?plan=${encodeURIComponent(o)}&return=${encodeURIComponent(F("/kleen/mockup/chat/"))}`))("Chat Plus")}">Open Kleen Chat</a></p>
  </section>`,Ot=`${n.price}.`;return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Billing</h1>
      <p class="lead">Current plan, usage and limits.</p>
    </div>
    ${p}
    <section class="panel" aria-label="Current plan">
      <div class="panel-head"><h2 class="section-title">Current plan</h2><span class="pill pill-measured">${t(n.name)}</span></div>
      <p class="hint"><strong class="k-inline">${t(n.name)}</strong> · ${t(Ot)}</p>
      ${ot}
      ${it}
      ${S}
    </section>
    ${lt}
    ${at}
    <section class="panel" aria-label="Change plan">
      <div class="panel-head"><h2 class="section-title">Change plan</h2><span class="pill pill-optional">Plans</span></div>
      <p class="hint">${t(B)}</p>
      <div class="plan-grid mt12">${P}</div>
    </section>
    ${Ct}
    ${Ut}
    ${Tt}
  </div>`}function fe(s,e){let n=s.checkout;if(!n)return'<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Checkout</h1></div><section class="panel"><p class="hint">No checkout is open.</p><p class="mt12"><a class="btn btn-primary" href="#/billing">Go to Billing</a></p></section></div>';if(n.receiptId){let p=le(n.receiptId);if(p){let C=Number(p.tonnes)||0,w=p.kind==="credit"?`${V(C,3)} ${Math.abs(C-1)<5e-4?"tonne":"tonnes"} of CO2 test order (not retired)`:`${L[p.plan||"personal"]?L[p.plan||"personal"].name:"Kleen"} plan test order`;return`<div class="stack">
        <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Test receipt</h1><p class="lead">${t(p.id)}</p></div>
        <section class="panel" aria-label="Test receipt" data-receipt="${t(p.id)}">
          <div class="panel-head"><h2 class="section-title">${t(p.title)}</h2><span class="pill pill-measured">${t(p.id)}</span></div>
          <div class="mt12">
            ${U("Order number",t(p.id))}
            ${U("Test amount",t(gt(p.amountUsd)))}
            ${U("Date",t(et(p)))}
            ${U("Item",t(w))}
            ${U("Status","Test order")}
            ${p.kind==="credit"?`${U("Reference",t(p.referenceId||H))}${U("Project",t(p.projectName||H))}${U("Registry",t(p.registryName||H))}${U("Retirement date",t(p.retirementDate||H))}`:""}
            ${p.cardLast4?U("Card",`test card ending ${t(p.cardLast4)}`):""}
          </div>
          <div class="row-actions mt12">
            <button type="button" class="btn btn-primary" data-action="download-receipt" data-id="${t(p.id)}">Download receipt</button>
            <a class="btn btn-secondary" href="#/billing">Go to Billing</a>
            ${p.kind==="credit"?'<a class="btn btn-secondary" href="#/carbon">Go to Carbon</a>':""}
          </div>
        </section>
      </div>`}}let d=n.kind==="credit",r=d?null:L[n.plan]||L.personal,u=d?Number(n.amountUsd)||0:Ht[n.plan]||0,c=d?`${V(Number(n.tonnes)||0,3)} t CO2 test order`:`${r.name} test order`,i=Number(n.tonnes)||0,h=d?`${n.portfolioName||"Carbon"} portfolio · ${V(i,3)} ${Math.abs(i-1)<5e-4?"tonne":"tonnes"} of CO2 at $${n.pricePerTonne} per tonne.`:`$${u} per month for the ${r.name} plan.`,b=s.fields||{},g=s.checkoutError?`<p class="key-status error mt8" role="alert">${t(s.checkoutError)}${s.checkoutOffline?' <button type="button" class="btn btn-secondary btn-sm" data-action="checkout-confirm">Retry</button>':""}</p>`:"",x=d?"#/carbon":"#/billing";return`<div class="stack checkout">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Checkout</p>
      <h1>Test checkout</h1>
      <p class="lead">${t(h)}</p>
    </div>
    <section class="panel" aria-label="Test order summary">
      <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-measured">${t(c)}</span></div>
      <p class="hint mt8">Test total <strong class="mono">${t(G(u))}</strong></p>
    </section>
    <section class="panel" aria-label="Card details">
      <div class="panel-head"><h2 class="section-title">Card</h2></div>
      <p class="hint">Test card: 4242 4242 4242 4242, any future date, any 3 digits.</p>
      <div class="int-form mt12">
        <label><span class="field-label">Name on card</span><input class="input" id="co-name" data-field="co-name" type="text" autocomplete="off" value="${t(b["co-name"]||"")}"></label>
        <label><span class="field-label">Card number</span><input class="input mono" id="co-card" data-field="co-card" type="text" inputmode="numeric" autocomplete="off" placeholder="4242 4242 4242 4242" value="${t(b["co-card"]||"")}"></label>
        <label><span class="field-label">Expiry</span><input class="input mono" id="co-exp" data-field="co-exp" type="text" inputmode="numeric" autocomplete="off" placeholder="MM/YY" maxlength="5" value="${t(b["co-exp"]||"")}"></label>
        <label><span class="field-label">CVC</span><input class="input mono" id="co-cvc" data-field="co-cvc" type="text" inputmode="numeric" autocomplete="off" placeholder="123" maxlength="4" value="${t(b["co-cvc"]||"")}"></label>
      </div>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="checkout-confirm">Confirm test order · ${t(G(u))}</button>
        <button type="button" class="btn btn-secondary" data-action="checkout-cancel">Cancel</button>
      </div>
      ${s.checkoutError?g:""}
    </section>
  </div>`}function ge(s,e){let n=K(e),d=ht(e),r=dt(e),u=n.workspace&&d&&r,c=n.workspace?d?"":"Only an owner can rename the workspace.":`${t(Y(e,"workspace").text)} <a href="#/billing">See plans</a>`,i=zt(e),h=s.fields||{},b=h["ws-name"]!==void 0?h["ws-name"]:i,g=s.location||{},x=new Map;for(let v of s.areas||[])v.kind!=="anchor"&&v.countryCode&&v.country&&x.set(v.countryCode,v.country);let p=[...x.entries()].sort((v,T)=>v[1].localeCompare(T[1])),C='<option value="">No country selected</option>'+p.map(([v,T])=>`<option value="${t(v)}" ${g.country===v?"selected":""}>${t(T)}</option>`).join(""),w="";if(g.country){let v=(s.areas||[]).filter(T=>T.countryCode===g.country&&T.kind!=="anchor");v.length&&(w=`<label><span class="field-label">Area</span><select class="input" id="set-area" data-setting="region-area">
        <option value="">Default area for this country</option>
        ${v.map(T=>`<option value="${t(T.id)}" ${g.area===T.id?"selected":""}>${t(T.site)}</option>`).join("")}
      </select></label>`)}let N=g.country?p.find(([v])=>v===g.country)?.[1]||g.country:"",y=g.place||g.area&&(s.areas||[]).find(v=>v.id===g.area)?.site||N||"Not set",R=n.exports,I=ut(e),A=R?"JSON. Saved keys are left out.":`${t(Y(e,"exports").text)}${I?` Last export available until ${t(J(e.exportGraceUntil))}.`:""} <a href="#/billing">${I?"Open Billing":"See plans"}</a>`,j=ht(e)&&r,E=j?"":"Only an owner can clear browser data.",P=!!(e.email||e.name||e.plan!=="free"||e.chatPlan),B=P&&ht(e)&&r,l=v=>s.settingsNote&&s.noteAt===v?`<p class="hint mt8" role="status">${t(s.settingsNote)}</p>`:"";return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Settings</h1>
      <p class="lead">Workspace, region, units and stored data.</p>
    </div>
    ${wt(e)}
    <section class="panel" aria-label="Tour">
      <div class="panel-head"><h2 class="section-title">Tour</h2><span class="pill pill-optional">4 steps</span></div>
      <p class="hint">Name, region, first estimate and connections.</p>
      <p class="mt12"><button type="button" class="btn btn-secondary" id="show-tour-btn" data-action="show-tour">Show the tour</button></p>
    </section>
    <section class="panel" aria-label="Workspace">
      <div class="panel-head"><h2 class="section-title">Workspace</h2><span class="pill pill-optional">${t(n.name)}</span></div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Workspace name</span><input class="input" id="ws-input" data-field="ws-name" type="text" maxlength="60" autocomplete="off" enterkeyhint="done" value="${t(b)}"${u?"":" disabled"}></label>
        <button type="button" class="btn btn-primary" data-action="save-workspace"${u?"":' disabled aria-disabled="true"'}>Save name</button>
      </div>
      ${c?`<p class="hint mt8">${c}</p>`:'<p class="hint mt8">Shown in the top bar.</p>'}
      ${l("workspace")}
    </section>
    <section class="panel" aria-label="Default region">
      <div class="panel-head"><h2 class="section-title">Default region</h2><span class="pill pill-measured">${t(y)}</span></div>
      <p class="hint">Sets the region for Results and Regions.</p>
      <div class="location-grid mt12">
        <label><span class="field-label">Country</span><select class="input" id="set-country" data-setting="region-country"${r?"":" disabled"}>${C}</select></label>
        ${w}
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
      <div class="panel-head"><h2 class="section-title">Export all data</h2><span class="pill ${R?"pill-measured":"pill-optional"}">${R?"Included":"Locked"}</span></div>
      <p class="hint">${A}</p>
      <p class="mt12"><button type="button" class="btn btn-secondary" data-action="export-all"${R?"":' disabled aria-disabled="true"'}>Export all data (JSON)</button></p>
      ${l("export")}
    </section>
    <section class="panel" aria-label="Clear browser data">
      <div class="panel-head"><h2 class="section-title">Clear browser data</h2><span class="pill pill-rejected">Cannot be undone</span></div>
      <p class="hint">Removes saved results, keys, plan, receipts, Inbox items and settings. Opens in a clean Free state.</p>
      ${j&&s.confirmClear?`<div class="confirm-row mt12"><p class="hint grow">Clear everything stored by Kleen in this browser?</p>${R?'<button type="button" class="btn btn-secondary" data-action="export-all">Export all data first (JSON)</button>':""}<button type="button" class="btn btn-danger" data-action="clear-confirm">Clear everything</button><button type="button" class="btn btn-secondary" data-action="clear-cancel">Cancel</button></div>`:`<p class="mt12"><button type="button" class="btn btn-danger" data-action="clear-ask"${j?"":' disabled aria-disabled="true"'}>Clear browser data</button></p>`}
      ${E?`<p class="hint mt8">${t(E)}</p>`:""}
    </section>
    <section class="panel" aria-label="Delete account">
      <div class="panel-head"><h2 class="section-title">Delete account</h2>${P?'<span class="pill pill-rejected">Cannot be undone</span>':'<span class="pill pill-optional">None</span>'}</div>
      ${P?`<p class="hint">Deletes ${t(e.email||"this account")} and all Kleen data in this browser. Theme choice stays.</p>
          ${B?s.confirmDelete?'<div class="confirm-row mt12"><p class="hint grow">Delete this account and all Kleen account data in this browser? This cannot be undone.</p><button type="button" class="btn btn-danger" data-action="delete-account-confirm">Delete account and data</button><button type="button" class="btn btn-secondary" data-action="delete-account-cancel">Cancel</button></div>':'<p class="mt12"><button type="button" class="btn btn-danger" data-action="delete-account-ask">Delete account</button></p>':'<p class="hint mt8">Only an owner can delete the account.</p>'}`:'<p class="hint">No account is stored in this browser.</p>'}
    </section>
  </div>`}function we(s){let e=te(),n=e.items,d=ee(e),r=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Inbox</h1>
    <p class="lead">App notifications, newest first.</p>
  </div>`;if(!n.length)return`<div class="stack">
      ${r}
      <section class="panel empty-state" aria-label="No notifications">
        <h2 class="panel-title">No notifications yet.</h2>
        <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
      </section>
    </div>`;let u=n.map(c=>{let i=!c.read,h="";c.action&&c.action.href?h=`<a class="linkbtn" href="${t(c.action.href)}" data-action="inbox-open-link" data-id="${t(c.id)}">${t(c.action.label)}</a>`:c.action&&c.action.action&&(h=`<button type="button" class="linkbtn" data-action="${t(c.action.action)}" data-id="${t(c.id)}">${t(c.action.label)}</button>`);let b=i?`<button type="button" class="linkbtn" data-action="inbox-read" data-id="${t(c.id)}">Mark read</button>`:'<span class="inbox-read-state">Read</span>';return`<li class="inbox-item${i?" is-unread":""}">
      <span class="inbox-ico" aria-hidden="true">${se(c.kind)}</span>
      <div class="inbox-main">
        <div class="inbox-top">
          <h3 class="inbox-title">${t(c.title)}</h3>
          ${i?'<span class="inbox-unread"><span class="inbox-dot" aria-hidden="true"></span>Unread</span>':""}
        </div>
        <p class="inbox-text">${t(c.text)}</p>
        <div class="inbox-meta">
          <time datetime="${t(c.at)}">${t(ae(c.at))}</time>
          <span class="inbox-actions">${h}${b}</span>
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
      <ul class="inbox-list" role="list">${u}</ul>
    </section>
  </div>`}export{xt as CARBON_PORTFOLIOS,me as lockPanel,ye as viewBilling,he as viewCarbon,fe as viewCheckout,be as viewDashboard,we as viewInbox,ue as viewIntegrations,ge as viewSettings,ve as viewTeam};
