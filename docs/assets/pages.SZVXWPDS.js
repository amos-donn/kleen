import{a as W,b as Lt,d as ee,e as bt,f as Et}from"./chunk.DCW3T6D7.js";import{a as te,g as se,m as ae,n as ne,o as le}from"./chunk.VEVQTIVZ.js";import"./chunk.3BHV7IKO.js";import{b as oe}from"./chunk.YMCRH2DZ.js";import{A as X,B as Zt,D as dt,E as Xt,G as Tt,H as pt,J as Rt,M as zt,N as Ot,O as Qt,a as Wt,b as q,c as L,d as Bt,l as Kt,m as Z,n as qt,o as Vt,p as Yt,q as Nt,r as St,s as Ct,t as ct,u as rt,v as Gt,w as _t,x as Jt,y as Dt,z as V}from"./chunk.YGER2IAA.js";import"./chunk.4Q5HE5QJ.js";import{d as jt,f as wt}from"./chunk.4C2DYMQE.js";import{a as t,b as K,c as O,f as _,g as Ht,h as kt,i as J,j as Ft,k as lt,o as xt}from"./chunk.MFQDREUJ.js";import{a as B,b as Ut}from"./chunk.RRHUPC23.js";var de=864e5;function ot(s){if(!s)return"";let e=new Date(s);return Number.isNaN(e.getTime())?"":e.toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric"})}function pe(s){let e=String(s||"");if(!e)return"";let n=new Date(e.length===10?e+"T00:00:00Z":e);return Number.isNaN(n.getTime())?e.slice(0,10):n.toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"})}function ut(s,e="Not published"){let n=String(s??"").trim();return!n||/^Missing:/i.test(n)?e:n}function H(s,e){return`<div class="kv"><span class="k">${t(s)}</span><span class="v">${e}</span></div>`}function De(s,e,n,d=""){let c=X(s,e);return c?`<section class="panel lock-box" aria-label="${t(n)} locked">
    <div class="lock-head"><h2 class="section-title">${t(n)}</h2><span class="pill pill-optional">Locked</span></div>
    ${d?`<p class="hint mt8">${t(d)}</p>`:""}
    <p class="lock-line mt8">${t(c.text)}</p>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${t(c.ctaLabel||"See plans")}</a></p>
  </section>`:""}function ie(s){let e=V(s);return e?`<section class="panel role-banner" aria-label="Role limits"><p class="hint">${t(e)}</p></section>`:""}function It(s,e,n,d){let c=O(n,e);return`<div class="stat">
    <div class="stat-head"><span class="stat-name">${t(s)}</span><span class="pill pill-estimated">Estimated</span></div>
    <div class="stat-big">${c.mid}</div>
    <div class="stat-range">Range ${c.range}</div>
    ${d?`<div class="stat-src">${d}</div>`:""}
  </div>`}async function Te(s,e,n){let d=Z(e),c=Ft(),m=pt(),r=dt(e,m),i=s.dash||{preset:"30d",trend:"day"},h=lt(c,-29),u=c;if(i.preset==="7d")h=lt(c,-6);else if(i.preset==="all")h="0000-01-01";else if(i.preset==="custom"){if(h=xt(i.from)?i.from:lt(c,-29),u=xt(i.to)?i.to:c,h>u){let a=h;h=u,u=a}u>c&&(u=c)}let w=!1;if(d.historyDays){let a=Zt(e);h<a&&(h=a,w=!0)}let x=zt(r,h,u),p=Rt(x),C=x.length-p.length,g=Ot(p),N=i.trend==="week"?"week":"day",y=Qt(p,N),D=m.length-r.length,E=w||D>0,A=`<div class="period-row">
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
      <label><span class="field-label">From</span><input class="input" type="date" id="dash-from" data-dash-date="from" value="${t(i.from||lt(c,-29))}" max="${c}"></label>
      <label><span class="field-label">To</span><input class="input" type="date" id="dash-to" data-dash-date="to" value="${t(i.to||c)}" max="${c}"></label>
    </div>`:""}
  </div>`,U=x.length===0?"":` Showing ${x.length} of ${m.length} saved ${m.length===1?"result":"results"}${d.historyDays?` from ${t(h)} to ${t(u)}`:""}.`,I=E?`<section class="panel lock-box" aria-label="Plan history limits">
        <p class="hint">${d.historyDays?`Free keeps ${d.historyDays} days of history and ${d.maxSavedResults} saved results.`:""}${U} <a href="#/billing">See plans</a></p>
      </section>`:"",P=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Dashboard</h1>
    <p class="lead">Usage from saved results${x.length?` (${t(h)} to ${t(u)})`:""}.</p>
  </div>`,j=new Date().getMonth()===11?`<section class="panel wrapped-card" aria-label="Wrapped">
        <div class="panel-head"><h2 class="section-title">Your ${new Date().getFullYear()} wrapped</h2><span class="pill pill-optional">December</span></div>
        <p class="hint">Your year in saved results.</p>
        <p class="mt12"><a class="btn btn-primary" href="#/wrapped/${new Date().getFullYear()}" data-focus="open-wrapped">Open Wrapped ${new Date().getFullYear()}</a></p>
      </section>`:"";if(r.length===0){let a=m.length>0,k=a?`${m.length} saved ${m.length===1?"result":"results"} outside your plan limits.${d.historyDays?` Free keeps the newest ${d.maxSavedResults} from the last ${d.historyDays} days.`:""}`:"No saved results yet.",S=s.savedNote?`${k} ${s.savedNote}`:k,F=await oe(n,{note:S,actions:`<a class="btn btn-primary" href="#/">${a?"Open the calculator":"Run your first calculation"}</a>${a?'<a class="btn btn-secondary" href="#/billing">See plans</a>':""}`});return`<div class="stack">
      ${P}
      ${a?I:""}
      ${F}
      ${j}
    </div>`}if(x.length===0)return`<div class="stack">
      ${P}
      <section aria-label="Dashboard period">${A}</section>
      ${I}
      <section class="panel empty-state" aria-label="No saved results in period">
        <h2 class="panel-title">No saved results in this period.</h2>
        <p class="hint mt8">${r.length} saved ${r.length===1?"result":"results"} in total.</p>
        <p class="mt16 row-actions"><button type="button" class="btn btn-secondary" data-action="dash-period" data-value="all">Show all saved results</button><a class="btn btn-primary" href="#/">Open the calculator</a></p>
      </section>
      ${j}
    </div>`;let l=g.totals,v=`<section class="panel" aria-label="Totals for the chosen period">
    <div class="panel-head"><h2 class="section-title">Totals</h2><span class="pill pill-measured">${l.count} counted</span></div>
    <div class="stats">
      ${It("Energy","energy",l.energy,"")}
      ${It("Water","water",l.water,"")}
      ${It("CO2","co2",l.co2,"")}
    </div>
    <p class="hint mt12">Counted: ${_(l.tokens.total)} tokens (in ${_(l.tokens.in)}, out ${_(l.tokens.out)})${l.requests!=null?`, ${Ht(l.requests)} measured requests`:""}.${C>0?` ${C} overlapping ${C===1?"result counts":"results count"} once.`:""} <a class="inline-link" href="${B("/kleen/mockup/method/")}">Method</a></p>
  </section>`,T=Math.max(...y.map(a=>a.energy.mid),0),z=y.map(a=>{let k=O(a.energy,"energy"),S=T>0?Math.max(3,Math.round(a.energy.mid/T*100)):3,f=N==="week"?`Week of ${a.key}`:a.key;return`<span class="bar" style="height:${S}%" title="${t(`${f}: ${k.mid}, range ${k.range}, ${a.count} saved`)}"></span>`}).join(""),mt=y.map(a=>{let k=O(a.energy,"energy"),S=O(a.water,"water"),f=O(a.co2,"co2"),F=N==="week"?`Week of ${a.key}`:a.key;return`<tr>
      <td class="num">${t(F)}</td>
      <td class="r num">${a.count}</td>
      <td class="r num">${k.mid}<span class="range">${k.rangeNum} ${k.unit}</span></td>
      <td class="r num">${S.mid}<span class="range">${S.rangeNum} ${S.unit}</span></td>
      <td class="r num">${f.mid}<span class="range">${f.rangeNum} ${f.unit}</span></td>
    </tr>`}).join(""),ht=`<section class="panel" aria-label="Trend">
    <div class="panel-head"><h2 class="section-title">Trend by ${N}</h2><span class="pill pill-estimated">Estimated</span></div>
    <div class="bar-scroll" aria-hidden="true"><div class="bars">${z}</div></div>
    <div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Trend by ${N} table, scroll sideways if needed">
      <table class="table">
        <caption class="sr-only">Saved results trend by ${N}</caption>
        <thead><tr><th scope="col">${N==="week"?"Week starting":"Day"}</th><th scope="col" class="r">Saved</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${mt}</tbody>
      </table>
    </div>
  </section>`,$t=g.models.slice(0,5).map(a=>{let k=O(a.energy,"energy"),S=O(a.water,"water"),f=O(a.co2,"co2");return`<tr>
      <td><span class="model-name">${t(wt(a.model))}</span><span class="sub">${t(jt(a.provider))}</span></td>
      <td class="r num">${_(a.tokens)}<span class="range">${kt(a.share)} of tokens</span></td>
      <td class="r num">${k.mid}<span class="range">${k.rangeNum} ${k.unit}</span></td>
      <td class="r num">${S.mid}<span class="range">${S.rangeNum} ${S.unit}</span></td>
      <td class="r num">${f.mid}<span class="range">${f.rangeNum} ${f.unit}</span></td>
    </tr>`}).join(""),vt=`<section class="panel" aria-label="Top models">
    <div class="panel-head"><h2 class="section-title">Top models</h2><span class="pill pill-estimated">Estimated</span></div>
    ${g.models.length===0?'<p class="hint">No model rows in these saved results.</p>':`<div class="table-wrap scroll" tabindex="0" role="region" aria-label="Top models table, scroll sideways if needed">
      <table class="table">
        <caption class="sr-only">Top models by energy use</caption>
        <thead><tr><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${$t}</tbody>
      </table>
    </div>`}
  </section>`,Y=g.regions.slice(0,5).map(a=>{let k=O(a.energy,"energy"),S=O(a.water,"water"),f=O(a.co2,"co2");return`<tr>
      <td><span class="model-name">${t(a.name)}</span><span class="sub">${t(a.operator)} · ${t(a.region||a.country)}</span></td>
      <td class="r num">${kt(a.share)}<span class="range">of tokens</span></td>
      <td class="r num">${k.mid}<span class="range">${k.rangeNum} ${k.unit}</span></td>
      <td class="r num">${S.mid}<span class="range">${S.rangeNum} ${S.unit}</span></td>
      <td class="r num">${f.mid}<span class="range">${f.rangeNum} ${f.unit}</span></td>
    </tr>`}).join(""),G=`<section class="panel" aria-label="Top regions">
    <div class="panel-head"><h2 class="section-title">Top regions</h2><span class="pill pill-estimated">Likely</span></div>
    ${g.regions.length===0?'<p class="hint">No region rows in these saved results.</p>':`<div class="table-wrap scroll" tabindex="0" role="region" aria-label="Top regions table, scroll sideways if needed">
      <table class="table">
        <caption class="sr-only">Top data centers by energy use</caption>
        <thead><tr><th scope="col">Data center</th><th scope="col" class="r">Token share</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${Y}</tbody>
      </table>
    </div>`}
  </section>`,yt=x.map(a=>{let k=a.result&&a.result.region,S=k&&k.mode==="selected"?` · Region ${t(k.name||k.code)}`:"",f=a.result&&a.result.routing||a.routing||null,F=f&&f.pair?f.pair:"",Q=f&&f.line?f.line:"",tt=F?`Period ${t(a.range.from)} to ${t(a.range.to)} · ${t(F)}`:`Period ${t(a.range.from)} to ${t(a.range.to)}${S}`,et=O(a.energy,"energy"),st=O(a.water,"water"),at=O(a.co2,"co2"),Pt=(a.models||[]).map(o=>wt(o)).join(", ")||"Unknown model",ft=s.confirmDeleteId===a.id?`<tr class="confirm-row">
      <td colspan="7">
        <div class="confirm-row-in">
          <p class="hint grow">Delete this saved result (${t(a.range.from)} to ${t(a.range.to)})? This cannot be undone.</p>
          <div class="row-actions">
            ${St(e,"exports")?`<button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="json" data-id="${t(a.id)}">Export first (JSON)</button><button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="csv" data-id="${t(a.id)}">Export first (CSV)</button>`:""}
            <button type="button" class="btn btn-danger btn-sm" data-action="delete-saved-confirm" data-id="${t(a.id)}">Delete</button>
            <button type="button" class="btn btn-secondary btn-sm" data-action="delete-saved-cancel">Cancel</button>
          </div>
        </div>
      </td>
    </tr>`:"";return`<tr>
      <td class="num">${t(a.day||String(a.savedAt).slice(0,10))}</td>
      <td><span class="model-name">${t(Pt)}</span><span class="sub" data-saved-pair="${t(F)}">${tt}</span>${Q?`<span class="sub" data-saved-routing="${t(Q)}">${t(Q)}</span>`:""}</td>
      <td class="r num">${_(a.tokens&&a.tokens.total||0)}</td>
      <td class="r num">${et.mid}<span class="range">${et.rangeNum} ${et.unit}</span></td>
      <td class="r num">${st.mid}<span class="range">${st.rangeNum} ${st.unit}</span></td>
      <td class="r num">${at.mid}<span class="range">${at.rangeNum} ${at.unit}</span></td>
      <td class="r"><div class="row-actions"><button type="button" class="btn btn-secondary btn-sm" data-action="open-saved" data-id="${t(a.id)}">Open</button><button type="button" class="btn btn-quiet btn-sm" data-action="delete-saved-ask" data-id="${t(a.id)}">Delete</button></div></td>
    </tr>${ft}`}).join(""),gt=`<section class="panel" aria-label="Saved results">
    <div class="panel-head"><h2 class="section-title">Saved results</h2><span class="pill pill-measured">${x.length}</span></div>
    ${s.savedNote?`<p class="hint mt8" role="status">${t(s.savedNote)}</p>`:""}
    <div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Saved results table, scroll sideways if needed">
      <table class="table saved-table">
        <caption class="sr-only">Saved results</caption>
        <thead><tr><th scope="col">Saved</th><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
        <tbody>${yt}</tbody>
      </table>
    </div>
  </section>`;return`<div class="stack">
    ${P}
    <section aria-label="Dashboard period">${A}</section>
    ${I}
    ${v}
    ${ht}
    <div class="dash-cols">
      ${vt}
      ${G}
    </div>
    ${gt}
    ${j}
  </div>`}async function Re(s,e){let n=s.integrations&&s.integrations.apps||{},d=s.fields||{},c=[{id:"slack",name:"Slack",label:"Channel",def:"#ai-footprint",opts:[["daily","Daily summary"],["weekly","Weekly summary"]]},{id:"sheets",name:"Google Sheets",label:"Spreadsheet",def:"AI footprint",opts:[["save","On save"],["daily","Daily"]]},{id:"webhook",name:"Webhook",label:"Endpoint URL",def:"https://hooks.myteam.dev/kleen",opts:[["save","On save"],["daily","Daily"]]}],m=s.intTestSaved||{};return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
      <h1>Integrations</h1>
      <p class="lead">Slack, Google Sheets and webhook settings.</p>
    </div>
    <div class="int-list">${c.map(i=>{let h=n[i.id],u=!!(h&&h.connected),w=d[`int-${i.id}-target`],x=u?h.target:w!==void 0?w:i.def,p=u?h.when||i.opts[0][0]:d[`int-${i.id}-when`]||i.opts[0][0],C=s.integrationSaved&&s.integrationSaved.app===i.id?s.integrationsNote:"";return`<section class="int-row" aria-label="${t(i.name)}" data-status="${u?"saved":"not saved"}">
        <div class="int-id">
          <span class="row-mark" aria-hidden="true"></span>
          <div><h2 class="int-name">${t(i.name)}</h2><span class="int-state">${u?"Saved":"Not saved"}</span></div>
        </div>
        <div class="int-form">
          <label><span class="field-label">${t(i.label)}</span><input class="input" id="int-${i.id}-target" type="${i.id==="webhook"?"url":"text"}" inputmode="${i.id==="webhook"?"url":"text"}" enterkeyhint="done" value="${t(x)}" autocomplete="off"${u?" disabled":""}></label>
          <label><span class="field-label">When</span><select class="input" id="int-${i.id}-when"${u?" disabled":""}>${i.opts.map(([g,N])=>`<option value="${g}"${p===g?" selected":""}>${N}</option>`).join("")}</select></label>
        </div>
        <div class="int-act">
          <p class="row-actions">${u?`<button type="button" class="btn btn-secondary btn-sm${m[i.id]?" btn-wrap":""}" data-action="int-test" data-id="${i.id}">${m[i.id]?"Saved to Inbox":"Save test to Inbox"}</button><button type="button" class="btn btn-quiet btn-sm" data-action="int-disconnect" data-id="${i.id}">Remove</button>`:`<button type="button" class="btn btn-primary btn-sm" data-action="int-connect" data-id="${i.id}">Save in browser</button>`}</p>
          ${C?`<p class="hint mt8" data-int-result role="status">${t(C)}</p>`:""}
        </div>
      </section>`}).join("")}</div>
    <p><a class="btn btn-secondary btn-sm" href="${B("/kleen/mockup/integrations/")}">View integrations</a></p>
  </div>`}var At=[["value","Value",12],["impactLite","Impact Lite",16],["impact","Impact",20]];async function Oe(s,e){let{default:n}=await import("./ledger-payments.YKKQE7UK.js"),d=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Carbon</p>
    <h1>Carbon</h1>
    <p class="lead">Estimate credits from saved results.</p>
  </div>`,c=dt(e,pt()),m=Rt(c),i=Ot(m).totals,h=O(i.co2,"co2"),u=i.co2.mid/1e6,w=i.co2.low/1e6,x=i.co2.high/1e6,p=l=>K(l,3),C=i.count===0?`<section class="panel empty-state" aria-label="No saved usage">
        <h2 class="panel-title">No saved results yet.</h2>
        <p class="mt16"><a class="btn btn-primary" href="#/">Open the calculator</a></p>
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
            <div class="stat-big">${p(u)} ${Math.abs(u-1)<5e-4?"credit":"credits"}</div>
            <div class="stat-range">Range ${p(w)} – ${p(x)} credits</div>
          </div>
        </div>
      </section>`,g=Lt().filter(l=>l.kind==="credit"),N=g.reduce((l,v)=>l+(Number(v.tonnes)||0),0),y=g.reduce((l,v)=>l+(Number(v.amountUsd)||0),0),D=s.fields||{},E=D["cr-portfolio"]||"value",A=D["cr-tonnes"]!==void 0?D["cr-tonnes"]:"1",U=At.find(l=>l[0]===E)||At[0],I=Number(A)>0?Number(A)*U[2]:0,P=g.map(l=>`<tr>
      <td class="num">${t(bt(l))}</td>
      <td><span class="model-name">${t(l.id)}</span><span class="sub">${t(l.portfolioName||l.portfolio)}</span></td>
      <td class="r num">${t(K(Number(l.tonnes)||0,3))} t</td>
      <td class="r num">${t(J(Number(l.amountUsd)||0))}</td>
      <td>${t(l.referenceId||W)}</td>
      <td>${t(l.projectName||W)}</td>
      <td>${t(l.registryName||W)}</td>
      <td>${t(l.retirementDate||W)}</td>
      <td class="r"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${t(l.id)}">Download receipt</button></td>
    </tr>`).join(""),j=n.filter(l=>l.status==="paid").map(l=>`<tr>
      <td class="num">${t(pe(l.ts))}</td>
      <td><span class="model-name">${t(l.id)}</span><span class="sub">${t(l.portfolioName||l.portfolio)}</span></td>
      <td class="r num">${t(Number(l.paidOffKg||l.kg||0).toLocaleString("en-US",{maximumFractionDigits:4}))} kg</td>
      <td>${t(ut(l.referenceId))}</td>
      <td>${t(ut(l.projectName))}</td>
      <td>${t(ut(l.registryName))}</td>
      <td>${t(ut(l.retirementDate,"Not published"))}</td>
    </tr>`).join("");return`<div class="stack">
    ${d}
    ${C}
    <div class="dash-cols">
      <section class="panel" aria-label="Test order">
        <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-optional">1 credit = 1 tonne CO2</span></div>
        <div class="int-form">
          <label><span class="field-label">Portfolio</span><select class="input" id="cr-portfolio" data-field="cr-portfolio">${At.map(([l,v,T])=>`<option value="${l}"${E===l?" selected":""}>${v} · $${T} per tonne</option>`).join("")}</select></label>
          <label><span class="field-label">Tonnes of CO2</span><input class="input mono" id="cr-tonnes" data-field="cr-tonnes" type="number" inputmode="decimal" enterkeyhint="done" autocomplete="off" min="0.01" step="0.01" value="${t(A)}"></label>
        </div>
        <p class="hint mt8">Test total: <strong class="mono" id="cr-total">${t(J(I))}</strong></p>
        <p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="credits-buy">Start test order</button></p>
        ${s.creditsNote?`<p class="hint mt8" role="status">${t(s.creditsNote)}</p>`:""}
      </section>
      <section class="panel" aria-label="Test receipts">
        <div class="panel-head"><h2 class="section-title">Test receipts</h2><span class="pill pill-measured">${g.length}</span></div>
        <p class="hint">Test tonnes: <strong class="mono">${t(K(N,3))} t</strong>${g.length?` · ${t(J(y))}`:""}.</p>
        ${g.length===0?'<p class="hint mt8">No test orders yet.</p>':`<div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Receipts table, scroll sideways if needed"><table class="table"><caption class="sr-only">Carbon credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">CO2</th><th scope="col" class="r">Amount</th><th scope="col">Reference</th><th scope="col">Project</th><th scope="col">Registry</th><th scope="col">Retirement date</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${P}</tbody></table></div>`}
      </section>
    </div>
    <section class="panel" aria-label="Carbon ledger">
      <div class="panel-head"><h2 class="section-title">Public ledger retired batches</h2><span class="pill pill-measured">${n.filter(l=>l.status==="paid").length} paid</span></div>
      ${j?`<div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Public ledger retired batches, scroll sideways if needed"><table class="table"><caption class="sr-only">Public ledger retired batches</caption><thead><tr><th scope="col">Date</th><th scope="col">Batch</th><th scope="col" class="r">CO2</th><th scope="col">Reference</th><th scope="col">Project</th><th scope="col">Registry</th><th scope="col">Retirement date</th></tr></thead><tbody>${j}</tbody></table></div>`:""}
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="${B("/kleen/ledger/")}">View the public ledger</a></p>
    </section>
  </div>`}function be(s,e){let n=e&&Array.isArray(e.members)?e.members:[];return[{id:"self",email:s.email||"Account",role:s.role,status:"active",self:!0},...n]}function Le(s,e){let n=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Team</h1>
    <p class="lead">Members, roles and seats in this workspace.</p>
  </div>`;if(!St(e,"teamDashboard"))return`<div class="stack">${n}
      <section class="panel lock-box" aria-label="Team is on Business">
        <div class="lock-head"><h2 class="section-title">Team is on Business</h2><span class="pill pill-optional">Locked</span></div>
        <p class="lock-line mt8">Team list, roles and ${L.business.seats} seats.</p>
        <p class="hint mt8">You are on ${t(Z(e).name)}.</p>
        <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">See Business plans</a></p>
      </section>
    </div>`;let d=Z(e),c=be(e,s.team),m=Tt(e,s.team),r=d.seats,i=typeof r=="number"&&m>=r,h=c[0],u=_t(e),w=Jt(e)&&ct(e),x=c.map(y=>{let D=!!y.self,E;return D||!u?E=`<span class="role-tag">${t(Dt(y.role))}</span>`:E=`<select class="input input-sm" data-role-for="${t(y.id)}" aria-label="Role for ${t(y.email)}">
        <option value="owner" ${y.role==="owner"?"selected":""}>Owner</option>
        <option value="member" ${y.role==="member"?"selected":""}>Member</option>
        <option value="viewer" ${y.role==="viewer"?"selected":""}>Viewer</option>
      </select>`,`<tr>
      <td><span class="model-name">${t(y.email)}</span>${D?'<span class="sub">You</span>':""}</td>
      <td>${E}</td>
      <td><span class="pill ${y.status==="active"?"pill-connected":"pill-off"}">${y.status==="active"?"Active":"In team list"}</span></td>
      <td class="r">${!D&&u?`<button type="button" class="btn btn-quiet btn-sm" data-action="team-remove" data-id="${t(y.id)}" aria-label="Remove ${t(y.email)}">Remove</button>`:""}</td>
    </tr>`}).join(""),p=typeof r=="number"?`${m} of ${r} included ${r===1?"seat":"seats"} used.`:`${m} ${m===1?"seat":"seats"} used. Seats for ${t(d.name)} are set by custom terms.`,C=s.fields||{},g=C["team-role-select"]==="viewer"?"viewer":"member",N=ct(e)?w?`<div class="invite-grid">
          <label><span class="field-label">Email</span><input class="input" id="team-email" data-field="team-email" type="email" inputmode="email" enterkeyhint="send" autocomplete="off" placeholder="name@company.com" value="${t(C["team-email"]||"")}"></label>
          <label><span class="field-label">Role</span><select class="input" id="team-role-select" data-field="team-role-select">
            <option value="member" ${g==="member"?"selected":""}>Member</option>
            <option value="viewer" ${g==="viewer"?"selected":""}>Viewer</option>
          </select></label>
          <div class="invite-act"><button type="button" class="btn btn-primary" data-action="team-invite"${i?' disabled aria-disabled="true"':""}>Add to team list</button></div>
        </div>
        ${i?`<p class="hint mt8">All included seats are in use.${typeof d.seats=="number"?" More seats are available on Enterprise.":""}</p>`:""}`:`<p class="hint">${t(V(e)||"Only owners and members can invite.")}</p>`:`<p class="hint">${t(V(e))}</p>`;return`<div class="stack">
    ${n}
    ${ie(e)}
    <section class="panel" aria-label="Seats">
      <div class="panel-head"><h2 class="section-title">Seats</h2><span class="pill pill-measured">${t(d.name)}</span></div>
      <p class="hint">${p}</p>
      <div class="meter mt12" role="img" aria-label="${m} of ${typeof r=="number"?r:"custom"} seats used">
        <div class="meter-track"><span class="meter-fill" style="width:${typeof r=="number"?Math.min(100,Math.round(m/r*100)):m>0?100:0}%"></span></div>
        <div class="meter-meta"><span>${m} used</span><span>${typeof r=="number"?`${r} included`:"Custom terms"}</span></div>
      </div>
    </section>
    <section class="panel" aria-label="View as role">
      <div class="panel-head"><h2 class="section-title">Your role</h2></div>
      <div class="period-row mt12">
        <div class="seg" role="group" aria-label="View as role">
          ${["owner","member","viewer"].map(y=>`<button type="button" data-action="set-role" data-role="${y}" aria-pressed="${e.role===y}">${Dt(y)}</button>`).join("")}
        </div>
      </div>
      ${V(e)?`<p class="hint mt8">${t(V(e))}</p>`:""}
    </section>
    <section class="panel" aria-label="Members">
      <div class="panel-head"><h2 class="section-title">Members</h2><span class="pill pill-measured">${c.length}</span></div>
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
  </div>`}function Ee(s,e){let n=Z(e),d=qt(e),c=Kt(e),m=pt(),r=dt(e,m).length,i=Object.keys(s.keys||{}).filter(o=>s.keys[o]).length,h=Tt(e,s.team),u=Gt(e),w=Vt(e),x=Yt(e),p=e.plan==="trial"?w?`<section class="panel lock-box" aria-label="Trial ended"><p class="hint">Trial ended ${t(Nt(e))}. You are on Free.</p></section>`:`<section class="panel trial-panel" aria-label="Trial countdown"><p class="hint"><strong class="k-inline">Trial:</strong> ${x} ${x===1?"day":"days"} left, ends ${t(Nt(e))}.</p></section>`:"",C=o=>Ut(o,"/kleen/#/billing"),g=c==="personal"||c==="business",N=!!e.canceled,y=e.renewalAt||(e.purchasedAt?e.purchasedAt+30*de:null),D=e.accessEnds||y,E=ot(D),A=ot(y),U=q.indexOf(c),I=c==="business"?"personal":c==="personal"||c==="trial"?"free":"",P=q.map(o=>{let $=L[o],b=c===o,R="";return b?R="":o==="trial"?R=c!=="free"?"":e.signedIn?'<button type="button" class="btn btn-secondary btn-sm mt8" data-action="start-trial">Start 14 day trial</button>':`<a class="btn btn-secondary btn-sm mt8" href="${C("Trial")}">Start 14 day trial</a>`:o==="personal"?R=c==="business"?'<button type="button" class="btn btn-secondary btn-sm mt8" data-action="downgrade-ask" data-plan="personal">Downgrade to Personal</button>':'<button type="button" class="btn btn-secondary btn-sm mt8" data-action="checkout-plan" data-plan="personal">Choose Personal</button>':o==="business"?R='<button type="button" class="btn btn-secondary btn-sm mt8" data-action="checkout-plan" data-plan="business">Choose Business</button>':o==="free"?R=e.signedIn&&U>q.indexOf("free")?'<button type="button" class="btn btn-secondary btn-sm mt8" data-action="downgrade-ask" data-plan="free">Switch to Free</button>':"":R=`<a class="btn btn-secondary btn-sm mt8" href="${B("/kleen/contact/")}">Contact Kleen</a>`,`<div class="plan-card" role="group" aria-label="${t($.name)} plan${b?", current plan":""}">
      <span class="plan-top"><span class="plan-name">${t($.name)}</span>${b?'<span class="pill pill-measured">Current</span>':""}</span>
      <span class="plan-who">${t($.who)}</span>
      <span class="plan-price">${t($.price)}</span>
      ${R}
    </div>`}).join(""),j=e.signedIn&&e.role!=="owner"?V(e)||"Only an owner can change the plan.":"Choose a plan.";function l(o,$,b,R="",M="No limit",nt=""){let it=typeof b=="number",ce=it?Math.min(100,Math.round($/b*100)):b===!1||b===0?0:100,re=nt||(b===!1?"Locked":`${$} / ${it?b:M}`);return`<div class="usage-row">
      <div class="usage-top"><span class="usage-name">${t(o)}</span><span class="usage-val num">${t(re)}</span></div>
      <div class="meter-track" aria-hidden="true"><span class="meter-fill" style="width:${ce}%"></span></div>
      ${R?`<p class="hint mt8">${R}</p>`:""}
    </div>`}let v=n.maxSavedResults,T=n.apiKeys?"":t(X(e,"apiKeys").text),z=Ct(e),mt=n.exports?"":z?`Last export available until ${t(ot(e.exportGraceUntil))}.`:t(X(e,"exports").text),ht=n.exports?"On":z?"Last export only":"Locked",$t=`<section class="panel" aria-label="Usage against plan limits">
    <div class="panel-head"><h2 class="section-title">Usage against plan limits</h2></div>
    ${l("Saved results",r,v,"","Unlimited")}
    ${l("History kept",1,1,"","Full",n.historyDays?`${n.historyDays} days`:"Full history")}
    ${n.teamDashboard?l("Seats in team list",h,n.seats,"","Custom seats"):l("Seats in team list",0,!1,"","","Locked")}
    ${l("Provider keys",i,!!n.apiKeys,T,"Unlimited",n.apiKeys?`${i} connected`:"Locked")}
    ${l("Exports",n.exports?1:0,!!n.exports,mt,"On",ht)}
  </section>`,vt='<svg class="cmp-mark" role="img" aria-label="Yes" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',Y='<svg class="cmp-mark is-no" role="img" aria-label="No" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 6l12 12M18 6l-12 12"/></svg>',G=o=>o?vt:Y,yt=[["Who it is for",o=>t(o.who)],["Price",o=>t(o.price)],["Account",o=>t(o.account)],["Enter tokens by hand",()=>G(!0)],["Provider keys",o=>G(o.apiKeys)],["History kept",o=>t(o.historyDays?`${o.historyDays} days`:"Full")],["Saved results",o=>t(o.maxSavedResults?String(o.maxSavedResults):"Unlimited")],["Exports (JSON and CSV)",o=>G(o.exports)],["API and SDK",()=>Y],["Integrations",()=>Y],["Carbon credit purchase",()=>Y],["Seats in team list",o=>t(o.teamDashboard?typeof o.seats=="number"?o.id==="business"?`${o.seats} seats included`:String(o.seats):"Custom seats":"No team list")],["Team workspace and dashboard",o=>G(o.teamDashboard)]],gt=`<section class="panel" aria-label="Plan matrix">
    <div class="panel-head"><h2 class="section-title">Compare plans</h2><span class="pill pill-optional">Prices</span></div>
    <div class="table-wrap matrix-wrap">
      <table class="table matrix-table">
        <caption class="sr-only">Compare plans</caption>
        <thead><tr><th scope="col">Feature</th>${q.map(o=>`<th scope="col" class="${o===c?"is-current":""}">${t(L[o].name)}${o===c?'<span class="sub">Current</span>':""}</th>`).join("")}</tr></thead>
        <tbody>
          ${yt.map(([o,$])=>`<tr><th scope="row">${t(o)}</th>${q.map(b=>`<td class="${b===c?"is-current":""}" data-plan="${t(L[b].name)}">${$(L[b])}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
    </div>
  </section>`,a=o=>{let $=n,b=L[o];if(!b)return"";let R=nt=>nt?"On":"Locked",M=[];return $.price!==b.price&&M.push(["Price",`${$.price} -> ${b.price}`]),$.historyDays!==b.historyDays&&M.push(["History kept",`${$.historyDays?`${$.historyDays} days`:"Full"} -> ${b.historyDays?`${b.historyDays} days`:"Full"}`]),M.push(["Saved results",`${typeof $.maxSavedResults=="number"?$.maxSavedResults:"Unlimited"} -> ${typeof b.maxSavedResults=="number"?b.maxSavedResults:"Unlimited"}`]),$.exports!==b.exports&&M.push(["Exports (JSON and CSV)",`${R($.exports)} -> ${R(b.exports)}`]),$.apiKeys!==b.apiKeys&&M.push(["Provider keys",`${R($.apiKeys)} -> ${R(b.apiKeys)}`]),$.teamDashboard!==b.teamDashboard&&M.push(["Team workspace and dashboard",`${R($.teamDashboard)} -> ${R(b.teamDashboard)}`]),$.seats!==b.seats&&M.push(["Seats",`${typeof $.seats=="number"?$.seats:"Custom"} -> ${typeof b.seats=="number"?b.seats:"Custom"}`]),$.support!==b.support&&M.push(["Support",`${$.support} -> ${b.support}`]),M.map(([nt,it])=>`<tr><th scope="row">${t(nt)}</th><td>${t(it)}</td></tr>`).join("")},S=s.downgrade&&L[s.downgrade]&&s.downgrade!==c&&q.indexOf(s.downgrade)<U?(()=>{let o=L[s.downgrade],$=!o.exports&&n.exports?"Last export stays available for 30 days.":"";return`<section class="panel lock-box" aria-label="Downgrade preview">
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
    </section>`})():"",f=Lt(),F=f.map(o=>`<tr>
      <td class="num">${t(bt(o))}</td>
      <td><span class="model-name">${t(o.id)}</span><span class="sub">${t(o.title)}</span></td>
      <td class="r num">${t(Et(o.amountUsd))}</td>
      <td class="r"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${t(o.id)}">Download receipt</button></td>
    </tr>`).join(""),Q=`<section class="panel" aria-label="Receipts">
    <div class="panel-head"><h2 class="section-title">Receipts</h2><span class="pill pill-measured">${f.length}</span></div>
    ${f.length===0?'<p class="hint mt8">No receipts yet.</p>':`<div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Receipts table, scroll sideways if needed"><table class="table"><caption class="sr-only">Plan and credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">Amount</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${F}</tbody></table></div>`}
  </section>`,tt=te(),et=z?`<section class="panel" aria-label="Last export">
    <div class="panel-head"><h2 class="section-title">Last export</h2><span class="pill pill-optional">30 day access</span></div>
    <p class="hint">Available until ${t(ot(e.exportGraceUntil))}.</p>
    ${tt?`<p class="hint mt8">${t(tt.name)} · saved ${t(String(tt.at||"").slice(0,10))}</p><p class="mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="export-last">Download last export</button></p>`:'<p class="hint mt8">No export file saved before the downgrade.</p>'}
  </section>`:"",st=e.signedIn?`<p class="hint mt8">Signed in as ${t(e.email||"Account")}.</p>`:e.email?`<p class="hint mt8">Signed out. ${t(e.email)}. <a href="${Bt}">Sign in</a></p>`:'<p class="hint mt8">No account.</p>',at=g?`<div class="mt12">
    ${N?`<p class="hint"><strong class="k-inline">Renewal canceled.</strong> ${t(n.name)} stays active until ${t(E)}.</p>
         <p class="mt8"><button type="button" class="btn btn-secondary btn-sm" data-action="resume-renewal">Resume renewal</button></p>`:`<p class="hint"><strong class="k-inline">Renewal:</strong> ${A?t(A):"not set"}.</p>`}
    <div class="row-actions mt12">
      ${N?"":'<button type="button" class="btn btn-secondary btn-sm" data-action="cancel-renewal">Cancel renewal</button>'}
      ${I?`<button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="${t(I)}">Downgrade to ${t(L[I].name)}</button>`:""}
    </div>
  </div>`:c==="trial"&&I?'<div class="row-actions mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="free">Downgrade to Free</button></div>':"",Mt=`<section class="panel" aria-label="Kleen Chat preview">
    <div class="panel-head"><h2 class="section-title">Kleen Chat</h2><span class="pill pill-optional">Preview</span></div>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="${(o=>B(`/signin?plan=${encodeURIComponent(o)}&return=${encodeURIComponent(B("/kleen/mockup/chat/"))}`))("Chat Plus")}">Open Kleen Chat</a></p>
  </section>`,ft=`${n.price}.`;return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Billing</h1>
      <p class="lead">Current plan, usage and limits.</p>
    </div>
    ${p}
    <section class="panel" aria-label="Current plan">
      <div class="panel-head"><h2 class="section-title">Current plan</h2><span class="pill pill-measured">${t(n.name)}</span></div>
      <p class="hint"><strong class="k-inline">${t(n.name)}</strong> · ${t(ft)}</p>
      ${st}
      ${at}
      ${S}
    </section>
    ${et}
    ${Q}
    <section class="panel" aria-label="Change plan">
      <div class="panel-head"><h2 class="section-title">Change plan</h2><span class="pill pill-optional">Plans</span></div>
      <p class="hint">${t(j)}</p>
      <div class="plan-grid mt12">${P}</div>
    </section>
    ${$t}
    ${Mt}
    ${gt}
  </div>`}function Ie(s,e){let n=s.checkout;if(!n)return'<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Checkout</h1></div><section class="panel"><p class="hint">No checkout is open.</p><p class="mt12"><a class="btn btn-primary" href="#/billing">Go to Billing</a></p></section></div>';if(n.receiptId){let p=ee(n.receiptId);if(p){let C=Number(p.tonnes)||0,g=p.kind==="credit"?`${K(C,3)} ${Math.abs(C-1)<5e-4?"tonne":"tonnes"} of CO2 test order (not retired)`:`${L[p.plan||"personal"]?L[p.plan||"personal"].name:"Kleen"} plan test order`;return`<div class="stack">
        <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Test receipt</h1><p class="lead">${t(p.id)}</p></div>
        <section class="panel" aria-label="Test receipt" data-receipt="${t(p.id)}">
          <div class="panel-head"><h2 class="section-title">${t(p.title)}</h2><span class="pill pill-measured">${t(p.id)}</span></div>
          <div class="mt12">
            ${H("Order number",t(p.id))}
            ${H("Test amount",t(Et(p.amountUsd)))}
            ${H("Date",t(bt(p)))}
            ${H("Item",t(g))}
            ${H("Status","Test order")}
            ${p.kind==="credit"?`${H("Reference",t(p.referenceId||W))}${H("Project",t(p.projectName||W))}${H("Registry",t(p.registryName||W))}${H("Retirement date",t(p.retirementDate||W))}`:""}
            ${p.cardLast4?H("Card",`test card ending ${t(p.cardLast4)}`):""}
          </div>
          <div class="row-actions mt12">
            <button type="button" class="btn btn-primary" data-action="download-receipt" data-id="${t(p.id)}">Download receipt</button>
            <a class="btn btn-secondary" href="#/billing">Go to Billing</a>
            ${p.kind==="credit"?'<a class="btn btn-secondary" href="#/carbon">Go to Carbon</a>':""}
          </div>
        </section>
      </div>`}}let d=n.kind==="credit",c=d?null:L[n.plan]||L.personal,m=d?Number(n.amountUsd)||0:Wt[n.plan]||0,r=d?`${K(Number(n.tonnes)||0,3)} t CO2 test order`:`${c.name} test order`,i=Number(n.tonnes)||0,h=d?`${n.portfolioName||"Carbon"} portfolio · ${K(i,3)} ${Math.abs(i-1)<5e-4?"tonne":"tonnes"} of CO2 at $${n.pricePerTonne} per tonne.`:`$${m} per month for the ${c.name} plan.`,u=s.fields||{},w=s.checkoutError?`<p class="key-status error mt8" role="alert">${t(s.checkoutError)}${s.checkoutOffline?' <button type="button" class="btn btn-secondary btn-sm" data-action="checkout-confirm">Retry</button>':""}</p>`:"",x=d?"#/carbon":"#/billing";return`<div class="stack checkout">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Checkout</p>
      <h1>Test checkout</h1>
      <p class="lead">${t(h)}</p>
    </div>
    <section class="panel" aria-label="Test order summary">
      <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-measured">${t(r)}</span></div>
      <p class="hint mt8">Test total <strong class="mono">${t(J(m))}</strong></p>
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
        <button type="button" class="btn btn-primary" data-action="checkout-confirm">Confirm test order · ${t(J(m))}</button>
        <button type="button" class="btn btn-secondary" data-action="checkout-cancel">Cancel</button>
      </div>
      ${s.checkoutError?w:""}
    </section>
  </div>`}function Ae(s,e){let n=Z(e),d=rt(e),c=ct(e),m=n.workspace&&d&&c,r=n.workspace?d?"":"Only an owner can rename the workspace.":`${t(X(e,"workspace").text)} <a href="#/billing">See plans</a>`,i=Xt(e),h=s.fields||{},u=h["ws-name"]!==void 0?h["ws-name"]:i,w=s.location||{},x=new Map;for(let v of s.areas||[])v.kind!=="anchor"&&v.countryCode&&v.country&&x.set(v.countryCode,v.country);let p=[...x.entries()].sort((v,T)=>v[1].localeCompare(T[1])),C='<option value="">No country selected</option>'+p.map(([v,T])=>`<option value="${t(v)}" ${w.country===v?"selected":""}>${t(T)}</option>`).join(""),g="";if(w.country){let v=(s.areas||[]).filter(T=>T.countryCode===w.country&&T.kind!=="anchor");v.length&&(g=`<label><span class="field-label">Area</span><select class="input" id="set-area" data-setting="region-area">
        <option value="">Default area for this country</option>
        ${v.map(T=>`<option value="${t(T.id)}" ${w.area===T.id?"selected":""}>${t(T.site)}</option>`).join("")}
      </select></label>`)}let N=w.country?p.find(([v])=>v===w.country)?.[1]||w.country:"",y=w.place||w.area&&(s.areas||[]).find(v=>v.id===w.area)?.site||N||"Not set",D=n.exports,E=Ct(e),A=D?"JSON. Saved keys are left out.":`${t(X(e,"exports").text)}${E?` Last export available until ${t(ot(e.exportGraceUntil))}.`:""} <a href="#/billing">${E?"Open Billing":"See plans"}</a>`,U=rt(e)&&c,I=U?"":"Only an owner can clear browser data.",P=!!(e.email||e.name||e.plan!=="free"||e.chatPlan),j=P&&rt(e)&&c,l=v=>s.settingsNote&&s.noteAt===v?`<p class="hint mt8" role="status">${t(s.settingsNote)}</p>`:"";return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Settings</h1>
      <p class="lead">Workspace, region, units and stored data.</p>
    </div>
    ${ie(e)}
    <section class="panel" aria-label="Tour">
      <div class="panel-head"><h2 class="section-title">Tour</h2><span class="pill pill-optional">4 steps</span></div>
      <p class="hint">Name, region, first estimate and connections.</p>
      <p class="mt12"><button type="button" class="btn btn-secondary" id="show-tour-btn" data-action="show-tour">Show the tour</button></p>
    </section>
    <section class="panel" aria-label="Workspace">
      <div class="panel-head"><h2 class="section-title">Workspace name</h2><span class="pill pill-optional">${t(n.name)}</span></div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Workspace name</span><input class="input" id="ws-input" data-field="ws-name" type="text" maxlength="60" autocomplete="off" enterkeyhint="done" value="${t(u)}"${m?"":" disabled"}></label>
        <button type="button" class="btn btn-primary" data-action="save-workspace"${m?"":' disabled aria-disabled="true"'}>Save name</button>
      </div>
      ${r?`<p class="hint mt8">${r}</p>`:'<p class="hint mt8">Shown in the top bar.</p>'}
      ${l("workspace")}
    </section>
    <section class="panel" aria-label="Default region">
      <div class="panel-head"><h2 class="section-title">Default region</h2><span class="pill pill-measured">${t(y)}</span></div>
      <p class="hint">Sets the region for Results and Regions.</p>
      <div class="location-grid mt12">
        <label><span class="field-label">Country</span><select class="input" id="set-country" data-setting="region-country"${c?"":" disabled"}>${C}</select></label>
        ${g}
      </div>
      ${l("region")}
    </section>
    <section class="panel" aria-label="Units">
      <div class="panel-head"><h2 class="section-title">Units</h2><span class="pill pill-optional">Metric</span></div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Units</span><select class="input" id="set-units" disabled aria-disabled="true"><option value="metric">Metric: kWh, L, kg CO2</option></select></label>
      </div>
      <p class="hint mt8">Wh or kWh, mL or L, g or kg.</p>
    </section>
    <section class="panel" aria-label="Export all data">
      <div class="panel-head"><h2 class="section-title">Export all data</h2><span class="pill ${D?"pill-measured":"pill-optional"}">${D?"Included":"Locked"}</span></div>
      <p class="hint">${A}</p>
      <p class="mt12"><button type="button" class="btn btn-secondary" data-action="export-all"${D?"":' disabled aria-disabled="true"'}>Export all data (JSON)</button></p>
      ${l("export")}
    </section>
    <section class="panel" aria-label="Clear browser data">
      <div class="panel-head"><h2 class="section-title">Clear browser data</h2><span class="pill pill-rejected">Cannot be undone</span></div>
      <p class="hint">Removes saved results, keys, plan, receipts, Inbox items and settings. Opens in a clean Free state.</p>
      ${U&&s.confirmClear?`<div class="confirm-row mt12"><p class="hint grow">Clear everything stored by Kleen in this browser?</p>${D?'<button type="button" class="btn btn-secondary" data-action="export-all">Export all data first (JSON)</button>':""}<button type="button" class="btn btn-danger" data-action="clear-confirm">Clear everything</button><button type="button" class="btn btn-secondary" data-action="clear-cancel">Cancel</button></div>`:`<p class="mt12"><button type="button" class="btn btn-danger" data-action="clear-ask"${U?"":' disabled aria-disabled="true"'}>Clear browser data</button></p>`}
      ${I?`<p class="hint mt8">${t(I)}</p>`:""}
    </section>
    <section class="panel" aria-label="Delete account">
      <div class="panel-head"><h2 class="section-title">Delete account</h2>${P?'<span class="pill pill-rejected">Cannot be undone</span>':'<span class="pill pill-optional">None</span>'}</div>
      ${P?`<p class="hint">Deletes ${t(e.email||"this account")} and all Kleen data in this browser. Theme choice stays.</p>
          ${j?s.confirmDelete?'<div class="confirm-row mt12"><p class="hint grow">Delete this account and all Kleen account data in this browser? This cannot be undone.</p><button type="button" class="btn btn-danger" data-action="delete-account-confirm">Delete account and data</button><button type="button" class="btn btn-secondary" data-action="delete-account-cancel">Cancel</button></div>':'<p class="mt12"><button type="button" class="btn btn-danger" data-action="delete-account-ask">Delete account</button></p>':'<p class="hint mt8">Only an owner can delete the account.</p>'}`:'<p class="hint">No account is stored in this browser.</p>'}
    </section>
  </div>`}function Pe(s){let e=se(),n=e.items,d=ae(e),c=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Inbox</h1>
    <p class="lead">App notifications, newest first.</p>
  </div>`;if(!n.length)return`<div class="stack">
      ${c}
      <section class="panel empty-state" aria-label="No notifications">
        <h2 class="panel-title">No notifications yet.</h2>
        <p class="mt16"><a class="btn btn-primary" href="#/">Open the calculator</a></p>
      </section>
    </div>`;let m=n.map(r=>{let i=!r.read,h="";r.action&&r.action.href?h=`<a class="linkbtn" href="${t(r.action.href)}" data-action="inbox-open-link" data-id="${t(r.id)}">${t(r.action.label)}</a>`:r.action&&r.action.action&&(h=`<button type="button" class="linkbtn" data-action="${t(r.action.action)}" data-id="${t(r.id)}">${t(r.action.label)}</button>`);let u=i?`<button type="button" class="linkbtn" data-action="inbox-read" data-id="${t(r.id)}">Mark read</button>`:'<span class="inbox-read-state">Read</span>';return`<li class="inbox-item${i?" is-unread":""}">
      <span class="inbox-ico" aria-hidden="true">${ne(r.kind)}</span>
      <div class="inbox-main">
        <div class="inbox-top">
          <h3 class="inbox-title">${t(r.title)}</h3>
          ${i?'<span class="inbox-unread"><span class="inbox-dot" aria-hidden="true"></span>Unread</span>':""}
        </div>
        <p class="inbox-text">${t(r.text)}</p>
        <div class="inbox-meta">
          <time datetime="${t(r.at)}">${t(le(r.at))}</time>
          <span class="inbox-actions">${h}${u}</span>
        </div>
      </div>
    </li>`}).join("");return`<div class="stack">
    ${c}
    <section class="panel" aria-label="Notifications">
      <div class="panel-head">
        <h2 class="section-title">Notifications</h2>
        <div class="inbox-tools">
          <span class="pill ${d?"pill-measured":"pill-optional"}">${d?`${d} unread`:"All read"}</span>
          <button type="button" class="btn btn-secondary btn-sm" data-action="inbox-read-all"${d?"":' disabled aria-disabled="true"'}>Mark all read</button>
        </div>
      </div>
      ${s&&s.inboxNote?`<p class="hint inbox-note" role="status">${t(s.inboxNote)}</p>`:""}
      <ul class="inbox-list" role="list">${m}</ul>
    </section>
  </div>`}export{At as CARBON_PORTFOLIOS,De as lockPanel,Ee as viewBilling,Oe as viewCarbon,Ie as viewCheckout,Te as viewDashboard,Pe as viewInbox,Re as viewIntegrations,Ae as viewSettings,Le as viewTeam};
