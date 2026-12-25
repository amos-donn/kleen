import{a as B,b as Oe,d as et,e as re,f as Ee}from"./chunk.UTSGSHPN.js";import{a as Qe,g as tt,m as st,n as at,o as nt}from"./chunk.63UYN3XJ.js";import"./chunk.XBU2AASJ.js";import{A as Q,B as Je,D as oe,E as ze,G as Te,H as ie,J as De,M as Ze,N as Re,O as Xe,a as Be,b as V,c as P,d as Ke,l as He,m as X,n as Ye,o as We,p as Ve,q as xe,r as Se,s as Ne,t as ne,u as le,v as Ge,w as _e,x as qe,y as Ce,z as G}from"./chunk.HME2GBCC.js";import"./chunk.4Q5HE5QJ.js";import{d as Fe,f as ke}from"./chunk.4C2DYMQE.js";import{a as e,b as W,c as O,e as z,f as Ue,g as fe,h as Z,i as je,j as te,n as we}from"./chunk.Q3SV557R.js";import{a as K,b as Me}from"./chunk.RRHUPC23.js";var dt=864e5;function se(a){if(!a)return"";let t=new Date(a);return Number.isNaN(t.getTime())?"":t.toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric"})}function pt(a){let t=String(a||"");if(!t)return"";let s=new Date(t.length===10?t+"T00:00:00Z":t);return Number.isNaN(s.getTime())?t.slice(0,10):s.toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"})}function ce(a,t="Not published"){let s=String(a??"").trim();return!s||/^Missing:/i.test(s)?t:s}function F(a,t){return`<div class="kv"><span class="k">${e(a)}</span><span class="v">${t}</span></div>`}function Ct(a,t,s,d=""){let c=Q(a,t);return c?`<section class="panel lock-box" aria-label="${e(s)} locked">
    <div class="lock-head"><h2 class="section-title">${e(s)}</h2><span class="pill pill-optional">Locked</span></div>
    ${d?`<p class="hint mt8">${e(d)}</p>`:""}
    <p class="lock-line mt8">${e(c.text)}</p>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${e(c.ctaLabel||"See plans")}</a></p>
  </section>`:""}function lt(a){let t=G(a);return t?`<section class="panel role-banner" aria-label="Role limits"><p class="hint">${e(t)}</p></section>`:""}function de(a){return`<p class="meta-line">${a}</p>`}function Ie(a,t,s,d){let c=O(s,t);return`<div class="stat">
    <div class="stat-head"><span class="stat-name">${e(a)}</span><span class="pill pill-estimated">Estimated</span></div>
    <div class="stat-big">${c.mid}</div>
    <div class="stat-range">Range ${c.range}</div>
    <div class="stat-src">${d}</div>
  </div>`}function Tt(a,t){let s=X(t),d=je(),c=ie(),h=oe(t,c),i=a.dash||{preset:"30d",trend:"day"},o=te(d,-29),y=d;if(i.preset==="7d")o=te(d,-6);else if(i.preset==="all")o="0000-01-01";else if(i.preset==="custom"){if(o=we(i.from)?i.from:te(d,-29),y=we(i.to)?i.to:d,o>y){let n=o;o=y,y=n}y>d&&(y=d)}let g=!1;if(s.historyDays){let n=Je(t);o<n&&(o=n,g=!0)}let b=Ze(h,o,y),D=De(b),p=b.length-D.length,k=Re(D),m=i.trend==="week"?"week":"day",E=Xe(D,m),f=c.length-h.length,C=g||f>0,I=`<div class="period-row">
    <div class="seg" role="group" aria-label="Dashboard period">
      <button type="button" data-action="dash-period" data-value="7d" aria-pressed="${i.preset==="7d"}">7 days</button>
      <button type="button" data-action="dash-period" data-value="30d" aria-pressed="${i.preset==="30d"}">30 days</button>
      <button type="button" data-action="dash-period" data-value="all" aria-pressed="${i.preset==="all"}">All</button>
      <button type="button" data-action="dash-period" data-value="custom" aria-pressed="${i.preset==="custom"}">Custom</button>
    </div>
    <div class="seg" role="group" aria-label="Trend by">
      <button type="button" data-action="dash-trend" data-value="day" aria-pressed="${m==="day"}">By day</button>
      <button type="button" data-action="dash-trend" data-value="week" aria-pressed="${m==="week"}">By week</button>
    </div>
    ${i.preset==="custom"?`<div class="custom-dates">
      <label><span class="field-label">From</span><input class="input" type="date" id="dash-from" data-dash-date="from" value="${e(i.from||te(d,-29))}" max="${d}"></label>
      <label><span class="field-label">To</span><input class="input" type="date" id="dash-to" data-dash-date="to" value="${e(i.to||d)}" max="${d}"></label>
    </div>`:""}
  </div>`,j=b.length===0?"":` Showing ${b.length} of ${c.length} saved ${c.length===1?"result":"results"}${s.historyDays?` from ${e(o)} to ${e(y)}`:""}.`,A=C?`<section class="panel lock-box" aria-label="Plan history limits">
        <p class="hint">${s.historyDays?`Free keeps ${s.historyDays} days of history and ${s.maxSavedResults} saved results.`:""}${j} <a href="#/billing">See plans</a></p>
      </section>`:"",L=`<div class="page-head">
    <h1>Dashboard</h1>
    <p class="lead">What you have used and where, from your saved results${b.length?` (${e(o)} to ${e(y)})`:""}.</p>
  </div>`,M=new Date().getMonth()===11?`<section class="panel wrapped-card" aria-label="Wrapped">
        <div class="panel-head"><h2 class="section-title">Your ${new Date().getFullYear()} wrapped</h2><span class="pill pill-optional">December</span></div>
        <p class="hint">A tap-through story from your saved results: totals, tokens, energy, water, CO2, cost, top model, busiest day, streak and top region. Download the share card at the end.</p>
        <p class="mt12"><a class="btn btn-primary" href="#/wrapped/${new Date().getFullYear()}" data-focus="open-wrapped">Open Wrapped ${new Date().getFullYear()}</a></p>
      </section>`:"";if(h.length===0){let n=c.length>0,w=n?`You have ${c.length} saved ${c.length===1?"result":"results"} outside your plan limits. ${s.historyDays?`Free keeps the newest ${s.maxSavedResults} saved results from the last ${s.historyDays} days.`:`Your plan keeps ${s.maxSavedResults} saved results.`}`:"The Dashboard reads the results you save. Run a calculation, then choose Save result on Results.";return`<div class="stack">
      ${L}
      ${n?A:""}
      <section class="panel empty-state" aria-label="${n?"No saved results in plan limits":"No saved results"}">
        <h2 class="panel-title">${n?"No saved results are visible on your plan.":"No saved results yet."}</h2>
        <p class="hint mt8">${e(w)}</p>
        ${a.savedNote?`<p class="hint mt8" role="status">${e(a.savedNote)}</p>`:""}
        <p class="mt16 row-actions"><a class="btn btn-primary" href="#/">${n?"Open the calculator":"Run your first calculation"}</a>${n?'<a class="btn btn-secondary" href="#/billing">See plans</a>':""}</p>
      </section>
      ${M}
    </div>`}if(b.length===0)return`<div class="stack">
      ${L}
      <section aria-label="Dashboard period">${I}</section>
      ${A}
      <section class="panel empty-state" aria-label="No saved results in period">
        <h2 class="panel-title">No saved results in this period.</h2>
        <p class="hint mt8">You have ${h.length} saved ${h.length===1?"result":"results"} in total. Pick a longer period, or run a new calculation.</p>
        <p class="mt16 row-actions"><button type="button" class="btn btn-secondary" data-action="dash-period" data-value="all">Show all saved results</button><a class="btn btn-primary" href="#/">Open the calculator</a></p>
      </section>
      ${M}
    </div>`;let N=k.totals,r=`Source: Kleen engine estimate, summed from ${N.count} non-overlapping saved ${N.count===1?"period":"periods"}.`,$=p>0?` ${p} older saved ${p===1?"result overlaps":"results overlap"} a newer period, so Totals, Trend, Top models and Top regions count each day once.`:"",R=`<section class="panel" aria-label="Totals for the chosen period">
    <div class="panel-head"><h2 class="section-title">Totals</h2><span class="pill pill-measured">${N.count} counted</span></div>
    <div class="stats">
      ${Ie("Energy","energy",N.energy,r)}
      ${Ie("Water","water",N.water,r)}
      ${Ie("CO2","co2",N.co2,r)}
    </div>
    <p class="hint mt12">Counted: ${z(N.tokens.total)} tokens (in ${z(N.tokens.in)}, out ${z(N.tokens.out)})${N.requests!=null?`, ${Ue(N.requests)} measured requests`:""}. Every number is the sum of non-overlapping saved periods, low to high.${$}</p>
  </section>`,_=Math.max(...E.map(n=>n.energy.mid),0),pe=E.map(n=>{let w=O(n.energy,"energy"),x=_>0?Math.max(3,Math.round(n.energy.mid/_*100)):3,S=m==="week"?`Week of ${n.key}`:n.key;return`<span class="bar" style="height:${x}%" title="${e(`${S}: ${w.mid}, range ${w.range}, ${n.count} saved`)}"></span>`}).join(""),ue=E.map(n=>{let w=O(n.energy,"energy"),x=O(n.water,"water"),S=O(n.co2,"co2"),H=m==="week"?`Week of ${n.key}`:n.key;return`<tr>
      <td class="num">${e(H)}</td>
      <td class="r num">${n.count}</td>
      <td class="r num">${w.mid}<span class="range">${w.rangeNum} ${w.unit}</span></td>
      <td class="r num">${x.mid}<span class="range">${x.rangeNum} ${x.unit}</span></td>
      <td class="r num">${S.mid}<span class="range">${S.rangeNum} ${S.unit}</span></td>
    </tr>`}).join(""),he=`<section class="panel" aria-label="Trend">
    <div class="panel-head"><h2 class="section-title">Trend by ${m}</h2><span class="pill pill-estimated">Estimated</span></div>
    <div class="bar-scroll" aria-hidden="true"><div class="bars">${pe}</div></div>
    <div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Trend by ${m} table, scroll sideways if needed">
      <table class="table">
        <caption class="sr-only">Saved results trend by ${m}</caption>
        <thead><tr><th scope="col">${m==="week"?"Week starting":"Day"}</th><th scope="col" class="r">Saved</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${ue}</tbody>
      </table>
    </div>
    ${de("Source: Kleen engine estimate grouped by the day each saved result was saved; overlapping snapshots count once.")}
  </section>`,be=k.models.slice(0,5).map(n=>{let w=O(n.energy,"energy"),x=O(n.water,"water"),S=O(n.co2,"co2");return`<tr>
      <td><span class="model-name">${e(ke(n.model))}</span><span class="sub">${e(Fe(n.provider))}</span></td>
      <td class="r num">${z(n.tokens)}<span class="range">${fe(n.share)} of tokens</span></td>
      <td class="r num">${w.mid}<span class="range">${w.rangeNum} ${w.unit}</span></td>
      <td class="r num">${x.mid}<span class="range">${x.rangeNum} ${x.unit}</span></td>
      <td class="r num">${S.mid}<span class="range">${S.rangeNum} ${S.unit}</span></td>
    </tr>`}).join(""),q=`<section class="panel" aria-label="Top models">
    <div class="panel-head"><h2 class="section-title">Top models</h2><span class="pill pill-estimated">Estimated</span></div>
    ${k.models.length===0?'<p class="hint">No model rows in these saved results.</p>':`<div class="table-wrap scroll" tabindex="0" role="region" aria-label="Top models table, scroll sideways if needed">
      <table class="table">
        <caption class="sr-only">Top models by energy use</caption>
        <thead><tr><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${be}</tbody>
      </table>
    </div>`}
    ${de("Source: engine model energy table, summed from saved results.")}
  </section>`,J=k.regions.slice(0,5).map(n=>{let w=O(n.energy,"energy"),x=O(n.water,"water"),S=O(n.co2,"co2");return`<tr>
      <td><span class="model-name">${e(n.name)}</span><span class="sub">${e(n.operator)} · ${e(n.region||n.country)}</span></td>
      <td class="r num">${fe(n.share)}<span class="range">of tokens</span></td>
      <td class="r num">${w.mid}<span class="range">${w.rangeNum} ${w.unit}</span></td>
      <td class="r num">${x.mid}<span class="range">${x.rangeNum} ${x.unit}</span></td>
      <td class="r num">${S.mid}<span class="range">${S.rangeNum} ${S.unit}</span></td>
    </tr>`}).join(""),me=`<section class="panel" aria-label="Top regions">
    <div class="panel-head"><h2 class="section-title">Top regions</h2><span class="pill pill-estimated">Likely</span></div>
    ${k.regions.length===0?'<p class="hint">No region rows in these saved results.</p>':`<div class="table-wrap scroll" tabindex="0" role="region" aria-label="Top regions table, scroll sideways if needed">
      <table class="table">
        <caption class="sr-only">Top data centers by energy use</caption>
        <thead><tr><th scope="col">Data center</th><th scope="col" class="r">Token share</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${J}</tbody>
      </table>
    </div>`}
    ${de('Source: engine routing map. Regions are likely, not reported by the provider. <a href="#/results">Open the full map</a>')}
  </section>`,$e=b.map(n=>{let w=n.result&&n.result.region,x=w&&w.mode==="selected"?` · Region ${e(w.name||w.code)}`:"",S=O(n.energy,"energy"),H=O(n.water,"water"),Y=O(n.co2,"co2"),ye=(n.models||[]).map(Ae=>ke(Ae)).join(", ")||"Unknown model",ge=a.confirmDeleteId===n.id?`<tr class="confirm-row">
      <td colspan="7">
        <div class="confirm-row-in">
          <p class="hint grow">Delete this saved result (${e(n.range.from)} to ${e(n.range.to)})? This cannot be undone.</p>
          <div class="row-actions">
            ${Se(t,"exports")?`<button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="json" data-id="${e(n.id)}">Export first (JSON)</button><button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="csv" data-id="${e(n.id)}">Export first (CSV)</button>`:""}
            <button type="button" class="btn btn-danger btn-sm" data-action="delete-saved-confirm" data-id="${e(n.id)}">Delete</button>
            <button type="button" class="btn btn-secondary btn-sm" data-action="delete-saved-cancel">Cancel</button>
          </div>
        </div>
      </td>
    </tr>`:"";return`<tr>
      <td class="num">${e(n.day||String(n.savedAt).slice(0,10))}</td>
      <td><span class="model-name">${e(ye)}</span><span class="sub">Period ${e(n.range.from)} to ${e(n.range.to)}${x}</span></td>
      <td class="r num">${z(n.tokens&&n.tokens.total||0)}</td>
      <td class="r num">${S.mid}<span class="range">${S.rangeNum} ${S.unit}</span></td>
      <td class="r num">${H.mid}<span class="range">${H.rangeNum} ${H.unit}</span></td>
      <td class="r num">${Y.mid}<span class="range">${Y.rangeNum} ${Y.unit}</span></td>
      <td class="r"><div class="row-actions"><button type="button" class="btn btn-secondary btn-sm" data-action="open-saved" data-id="${e(n.id)}">Open</button><button type="button" class="btn btn-quiet btn-sm" data-action="delete-saved-ask" data-id="${e(n.id)}">Delete</button></div></td>
    </tr>${ge}`}).join(""),ve=`<section class="panel" aria-label="Saved results">
    <div class="panel-head"><h2 class="section-title">Saved results</h2><span class="pill pill-measured">${b.length}</span></div>
    <p class="hint">Each row is one saved calculation. Open loads it in the calculator with its map and breakdown. Delete removes one row after you confirm.</p>
    ${a.savedNote?`<p class="hint mt8" role="status">${e(a.savedNote)}</p>`:""}
    <div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Saved results table, scroll sideways if needed">
      <table class="table saved-table">
        <caption class="sr-only">Saved results</caption>
        <thead><tr><th scope="col">Saved</th><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
        <tbody>${$e}</tbody>
      </table>
    </div>
    ${de("Source: saved engine estimates in this browser. Every number keeps its low to high range.")}
  </section>`;return`<div class="stack">
    ${L}
    <section aria-label="Dashboard period">${I}</section>
    ${A}
    ${R}
    ${he}
    <div class="dash-cols">
      ${q}
      ${me}
    </div>
    ${ve}
    ${M}
  </div>`}async function Dt(a,t){let s=a.integrations&&a.integrations.apps||{},d=a.fields||{},c=[{id:"slack",name:"Slack",desc:"Saves a channel and summary setting in this browser.",label:"Channel",def:"#ai-footprint",opts:[["daily","Daily summary"],["weekly","Weekly summary"]]},{id:"sheets",name:"Google Sheets",desc:"Saves a spreadsheet name in this browser.",label:"Spreadsheet",def:"AI footprint",opts:[["save","On save"],["daily","Daily"]]},{id:"webhook",name:"Webhook",desc:"Saves an endpoint URL in this browser.",label:"Endpoint URL",def:"https://hooks.myteam.dev/kleen",opts:[["save","On save"],["daily","Daily"]]}],h=a.intTestSaved||{};return`<div class="stack">
    <div class="page-head">
      <h1>Integrations</h1>
      <p class="lead">Save Slack, Google Sheets and webhook targets in this browser and add a test note to your Inbox. Live delivery is not available in this release.</p>
    </div>
    <div class="card-grid">${c.map(o=>{let y=s[o.id],g=!!(y&&y.connected),b=d[`int-${o.id}-target`],D=g?y.target:b!==void 0?b:o.def,p=g?y.when||o.opts[0][0]:d[`int-${o.id}-when`]||o.opts[0][0],k=a.integrationSaved&&a.integrationSaved.app===o.id?a.integrationsNote:"";return`<section class="panel int-card" aria-label="${e(o.name)}">
        <div class="lock-head"><h2 class="panel-title">${e(o.name)}</h2><span class="pill ${g?"pill-connected":"pill-off"}">${g?"Saved in this browser":"Not saved"}</span></div>
        <p class="hint mt8">${e(o.desc)}</p>
        <div class="int-form mt12">
          <label><span class="field-label">${e(o.label)}</span><input class="input" id="int-${o.id}-target" type="${o.id==="webhook"?"url":"text"}" inputmode="${o.id==="webhook"?"url":"text"}" enterkeyhint="done" value="${e(D)}" autocomplete="off"${g?" disabled":""}></label>
          <label><span class="field-label">When</span><select class="input" id="int-${o.id}-when"${g?" disabled":""}>${o.opts.map(([m,E])=>`<option value="${m}"${p===m?" selected":""}>${E}</option>`).join("")}</select></label>
        </div>
        <p class="mt12 row-actions">${g?`<button type="button" class="btn btn-secondary btn-sm${h[o.id]?" btn-wrap":""}" data-action="int-test" data-id="${o.id}">${h[o.id]?"Saved to Inbox":"Save test to Inbox"}</button><button type="button" class="btn btn-quiet btn-sm" data-action="int-disconnect" data-id="${o.id}">Remove</button>`:`<button type="button" class="btn btn-primary btn-sm" data-action="int-connect" data-id="${o.id}">Save in browser</button>`}</p>
        ${k?`<p class="hint mt8" data-int-result role="status">${e(k)}</p>`:""}
      </section>`}).join("")}</div>
    <section class="panel" aria-label="Integration rules">
      <h2 class="section-title">Rules</h2>
      <p class="hint mt8">Provider keys stay in this browser. Prompt text is never sent. Every total keeps its range and source ids. Save in browser and Save test to Inbox store settings and Inbox notes here; no app is linked and no message leaves this browser.</p>
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="${K("/kleen/mockup/integrations/")}">View integrations</a></p>
    </section>
  </div>`}var Pe=[["value","Value",12],["impactLite","Impact Lite",16],["impact","Impact",20]];async function Rt(a,t){let{default:s}=await import("./ledger-payments.YKKQE7UK.js"),d=`<div class="page-head">
    <h1>Carbon</h1>
    <p class="lead">Estimate credits from your saved results and try a test order in this browser. Kleen does not sell or retire credits in this release.</p>
  </div>`,c=oe(t,ie()),h=De(c),o=Re(h).totals,y=O(o.co2,"co2"),g=o.co2.mid/1e6,b=o.co2.low/1e6,D=o.co2.high/1e6,p=r=>W(r,3),k=o.count===0?`<section class="panel empty-state" aria-label="No saved usage">
        <h2 class="panel-title">No saved results yet.</h2>
        <p class="hint mt8">Run a calculation, then choose Save result on Results, and its CO2 shows here.</p>
        <p class="mt16"><a class="btn btn-primary" href="#/">Open the calculator</a></p>
      </section>`:`<section class="panel" aria-label="Saved usage">
        <div class="panel-head"><h2 class="section-title">CO2 from saved results</h2><span class="pill pill-estimated">Estimated</span></div>
        <div class="stats stats-2">
          <div class="stat">
            <div class="stat-head"><span class="stat-name">CO2 from saved results</span></div>
            <div class="stat-big">${y.mid}</div>
            <div class="stat-range">Range ${y.range}</div>
            <div class="stat-src">Source: Kleen engine estimate, summed from ${o.count} non-overlapping saved ${o.count===1?"period":"periods"}.</div>
          </div>
          <div class="stat">
            <div class="stat-head"><span class="stat-name">Credits to pay it off</span><span class="pill pill-optional">1 credit = 1,000 kg CO2</span></div>
            <div class="stat-big">${p(g)} ${Math.abs(g-1)<5e-4?"credit":"credits"}</div>
            <div class="stat-range">Range ${p(b)} – ${p(D)} credits</div>
            <div class="stat-src">One credit stands for one tonne (1,000 kg) of CO2.</div>
          </div>
        </div>
      </section>`,m=Oe().filter(r=>r.kind==="credit"),E=m.reduce((r,$)=>r+(Number($.tonnes)||0),0),f=m.reduce((r,$)=>r+(Number($.amountUsd)||0),0),C=a.fields||{},I=C["cr-portfolio"]||"value",j=C["cr-tonnes"]!==void 0?C["cr-tonnes"]:"1",A=Pe.find(r=>r[0]===I)||Pe[0],L=Number(j)>0?Number(j)*A[2]:0,M=m.map(r=>`<tr>
      <td class="num">${e(re(r))}</td>
      <td><span class="model-name">${e(r.id)}</span><span class="sub">${e(r.portfolioName||r.portfolio)}</span></td>
      <td class="r num">${e(W(Number(r.tonnes)||0,3))} t</td>
      <td class="r num">${e(Z(Number(r.amountUsd)||0))}</td>
      <td>${e(r.referenceId||B)}</td>
      <td>${e(r.projectName||B)}</td>
      <td>${e(r.registryName||B)}</td>
      <td>${e(r.retirementDate||B)}</td>
      <td class="r"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${e(r.id)}">Download receipt</button></td>
    </tr>`).join(""),N=s.filter(r=>r.status==="paid").map(r=>`<tr>
      <td class="num">${e(pt(r.ts))}</td>
      <td><span class="model-name">${e(r.id)}</span><span class="sub">${e(r.portfolioName||r.portfolio)}</span></td>
      <td class="r num">${e(Number(r.paidOffKg||r.kg||0).toLocaleString("en-US",{maximumFractionDigits:4}))} kg</td>
      <td>${e(ce(r.referenceId))}</td>
      <td>${e(ce(r.projectName))}</td>
      <td>${e(ce(r.registryName))}</td>
      <td>${e(ce(r.retirementDate,"Not published"))}</td>
    </tr>`).join("");return`<div class="stack">
    ${d}
    ${k}
    <div class="dash-cols">
      <section class="panel" aria-label="Test order">
        <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-optional">1 credit = 1 tonne CO2</span></div>
        <div class="int-form">
          <label><span class="field-label">Portfolio</span><select class="input" id="cr-portfolio" data-field="cr-portfolio">${Pe.map(([r,$,R])=>`<option value="${r}"${I===r?" selected":""}>${$} · $${R} per tonne</option>`).join("")}</select></label>
          <label><span class="field-label">Tonnes of CO2</span><input class="input mono" id="cr-tonnes" data-field="cr-tonnes" type="number" inputmode="decimal" enterkeyhint="done" autocomplete="off" min="0.01" step="0.01" value="${e(j)}"></label>
        </div>
        <p class="hint mt8">Test total: <strong class="mono" id="cr-total">${e(Z(L))}</strong></p>
        <p class="hint mt8">Test checkout only. No card is charged, no credits are retired, and no row is added to the public ledger.</p>
        <p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="credits-buy">Start test order</button></p>
        ${a.creditsNote?`<p class="hint mt8" role="status">${e(a.creditsNote)}</p>`:""}
      </section>
      <section class="panel" aria-label="Test receipts">
        <div class="panel-head"><h2 class="section-title">Test receipts</h2><span class="pill pill-measured">${m.length}</span></div>
        <p class="hint">Test tonnes: <strong class="mono">${e(W(E,3))} t</strong>${m.length?` · ${e(Z(f))}`:""}.</p>
        ${m.length===0?'<p class="hint mt8">No test orders yet. Test receipts appear here and under <a href="#/billing">Billing</a> in this browser.</p>':`<p class="hint table-scroll-hint">Scroll sideways to see all columns.</p><div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Receipts table, scroll sideways if needed"><table class="table"><caption class="sr-only">Carbon credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">CO2</th><th scope="col" class="r">Amount</th><th scope="col">Reference</th><th scope="col">Project</th><th scope="col">Registry</th><th scope="col">Retirement date</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${M}</tbody></table></div>`}
      </section>
    </div>
    <section class="panel" aria-label="Carbon ledger">
      <div class="panel-head"><h2 class="section-title">Public ledger retired batches</h2><span class="pill pill-measured">${s.filter(r=>r.status==="paid").length} paid</span></div>
      <p class="hint">Retired batches from the <a href="${K("/kleen/ledger/")}">public ledger</a>, a separate read-only data set. Test orders never add rows to the public ledger.</p>
      ${N?`<p class="hint table-scroll-hint">Scroll sideways to see all columns.</p><div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Public ledger retired batches, scroll sideways if needed"><table class="table"><caption class="sr-only">Public ledger retired batches</caption><thead><tr><th scope="col">Date</th><th scope="col">Batch</th><th scope="col" class="r">CO2</th><th scope="col">Reference</th><th scope="col">Project</th><th scope="col">Registry</th><th scope="col">Retirement date</th></tr></thead><tbody>${N}</tbody></table></div>`:""}
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="${K("/kleen/ledger/")}">View the public ledger</a></p>
    </section>
  </div>`}function ut(a,t){let s=t&&Array.isArray(t.members)?t.members:[];return[{id:"self",email:a.email||"Account",role:a.role,status:"active",self:!0},...s]}function Ot(a,t){let s=`<div class="page-head">
    <h1>Team</h1>
    <p class="lead">Members, roles and seats in this workspace.</p>
  </div>`;if(!Se(t,"teamDashboard"))return`<div class="stack">${s}
      <section class="panel lock-box" aria-label="Team is on Business">
        <div class="lock-head"><h2 class="section-title">Team is on Business</h2><span class="pill pill-optional">Locked</span></div>
        <p class="lock-line mt8">Business includes a team workspace in this browser: team list, roles and ${P.business.seats} seats included. Data stays in this browser.</p>
        <p class="hint mt8">You are on ${e(X(t).name)}. Team list, roles and seats are on Business.</p>
        <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">See Business plans</a></p>
      </section>
    </div>`;let d=X(t),c=ut(t,a.team),h=Te(t,a.team),i=d.seats,o=typeof i=="number"&&h>=i,y=c[0],g=_e(t),b=qe(t)&&ne(t),D=c.map(f=>{let C=!!f.self,I;return C||!g?I=`<span class="role-tag">${e(Ce(f.role))}</span>`:I=`<select class="input input-sm" data-role-for="${e(f.id)}" aria-label="Role for ${e(f.email)}">
        <option value="owner" ${f.role==="owner"?"selected":""}>Owner</option>
        <option value="member" ${f.role==="member"?"selected":""}>Member</option>
        <option value="viewer" ${f.role==="viewer"?"selected":""}>Viewer</option>
      </select>`,`<tr>
      <td><span class="model-name">${e(f.email)}</span>${C?'<span class="sub">You</span>':""}</td>
      <td>${I}</td>
      <td><span class="pill ${f.status==="active"?"pill-connected":"pill-off"}">${f.status==="active"?"Active":"In team list"}</span></td>
      <td class="r">${!C&&g?`<button type="button" class="btn btn-quiet btn-sm" data-action="team-remove" data-id="${e(f.id)}" aria-label="Remove ${e(f.email)}">Remove</button>`:""}</td>
    </tr>`}).join(""),p=typeof i=="number"?`${h} of ${i} included ${i===1?"seat":"seats"} used.`:`${h} ${h===1?"seat":"seats"} used. Seats for ${e(d.name)} are set by custom terms.`,k=a.fields||{},m=k["team-role-select"]==="viewer"?"viewer":"member",E=ne(t)?b?`<div class="invite-grid">
          <label><span class="field-label">Email</span><input class="input" id="team-email" data-field="team-email" type="email" inputmode="email" enterkeyhint="send" autocomplete="off" placeholder="name@company.com" value="${e(k["team-email"]||"")}"></label>
          <label><span class="field-label">Role</span><select class="input" id="team-role-select" data-field="team-role-select">
            <option value="member" ${m==="member"?"selected":""}>Member</option>
            <option value="viewer" ${m==="viewer"?"selected":""}>Viewer</option>
          </select></label>
          <div class="invite-act"><button type="button" class="btn btn-primary" data-action="team-invite"${o?' disabled aria-disabled="true"':""}>Add to team list</button></div>
        </div>
        ${o?`<p class="hint mt8">All included seats are in use.${typeof d.seats=="number"?" More seats are available on Enterprise.":""}</p>`:""}`:`<p class="hint">Only an owner or member can invite people. ${e(G(t))}</p>`:`<p class="hint">${e(G(t))}</p>`;return`<div class="stack">
    ${s}
    ${lt(t)}
    <section class="panel" aria-label="Seats">
      <div class="panel-head"><h2 class="section-title">Seats</h2><span class="pill pill-measured">${e(d.name)}</span></div>
      <p class="hint">${p}</p>
      <div class="meter mt12" role="img" aria-label="${h} of ${typeof i=="number"?i:"custom"} seats used">
        <div class="meter-track"><span class="meter-fill" style="width:${typeof i=="number"?Math.min(100,Math.round(h/i*100)):h>0?100:0}%"></span></div>
        <div class="meter-meta"><span>${h} used</span><span>${typeof i=="number"?`${i} included`:"Custom terms"}</span></div>
      </div>
    </section>
    <section class="panel" aria-label="View as role">
      <div class="panel-head"><h2 class="section-title">Your role</h2></div>
      <p class="hint">Your role sets what you can change. Viewer is read only.</p>
      <div class="period-row mt12">
        <div class="seg" role="group" aria-label="View as role">
          ${["owner","member","viewer"].map(f=>`<button type="button" data-action="set-role" data-role="${f}" aria-pressed="${t.role===f}">${Ce(f)}</button>`).join("")}
        </div>
      </div>
      ${G(t)?`<p class="hint mt8">${e(G(t))}</p>`:""}
    </section>
    <section class="panel" aria-label="Members">
      <div class="panel-head"><h2 class="section-title">Members</h2><span class="pill pill-measured">${c.length}</span></div>
      <div class="table-wrap scroll" tabindex="0" role="region" aria-label="Team members table, scroll sideways if needed">
        <table class="table">
          <caption class="sr-only">Team members</caption>
          <thead><tr><th scope="col">Email</th><th scope="col">Role</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
          <tbody>${D}</tbody>
        </table>
      </div>
      ${a.teamMemberNote?`<p class="hint mt8" role="status">${e(a.teamMemberNote)}</p>`:""}
    </section>
    <section class="panel" aria-label="Invite">
      <div class="panel-head"><h2 class="section-title">Add to team list</h2><span class="pill pill-optional">Team list</span></div>
      <p class="hint">Add a person by email. They join the team list in this browser and count toward seats. Kleen does not send email.</p>
      <div class="mt12">${E}</div>
      ${a.teamInviteNote?`<p class="hint mt8" role="status">${e(a.teamInviteNote)}</p>`:""}
    </section>
  </div>`}function Et(a,t){let s=X(t),d=Ye(t),c=He(t),h=ie(),i=oe(t,h).length,o=Object.keys(a.keys||{}).filter(l=>a.keys[l]).length,y=Te(t,a.team),g=Ge(t),b=We(t),D=Ve(t),p=t.plan==="trial"?b?`<section class="panel lock-box" aria-label="Trial ended"><p class="hint">Your trial ended on ${e(xe(t))}. You are on Free and your data stays.</p></section>`:`<section class="panel trial-panel" aria-label="Trial countdown"><p class="hint"><strong class="k-inline">Trial:</strong> ${D} ${D===1?"day":"days"} left. Ends ${e(xe(t))}. When it ends you move to Free.</p></section>`:"",k=l=>Me(l,"/kleen/#/billing"),m=c==="personal"||c==="business",E=!!t.canceled,f=t.renewalAt||(t.purchasedAt?t.purchasedAt+30*dt:null),C=t.accessEnds||f,I=se(C),j=se(f),A=V.indexOf(c),L=c==="business"?"personal":c==="personal"||c==="trial"?"free":"",M=V.map(l=>{let v=P[l],u=c===l,T="";return u?T="":l==="trial"?T=c!=="free"?"":t.signedIn?'<button type="button" class="btn btn-secondary btn-sm mt8" data-action="start-trial">Start 14 day trial</button>':`<a class="btn btn-secondary btn-sm mt8" href="${k("Trial")}">Start 14 day trial</a>`:l==="personal"?T=c==="business"?'<button type="button" class="btn btn-secondary btn-sm mt8" data-action="downgrade-ask" data-plan="personal">Downgrade to Personal</button>':'<button type="button" class="btn btn-secondary btn-sm mt8" data-action="checkout-plan" data-plan="personal">Choose Personal</button>':l==="business"?T='<button type="button" class="btn btn-secondary btn-sm mt8" data-action="checkout-plan" data-plan="business">Choose Business</button>':l==="free"?T=t.signedIn&&A>V.indexOf("free")?'<button type="button" class="btn btn-secondary btn-sm mt8" data-action="downgrade-ask" data-plan="free">Switch to Free</button>':"":T=`<a class="btn btn-secondary btn-sm mt8" href="${K("/kleen/contact/")}">Contact Kleen</a>`,`<div class="plan-card" role="group" aria-label="${e(v.name)} plan${u?", current plan":""}">
      <span class="plan-top"><span class="plan-name">${e(v.name)}</span>${u?'<span class="pill pill-measured">Current</span>':""}</span>
      <span class="plan-who">${e(v.who)}</span>
      <span class="plan-price">${e(v.price)}</span>
      ${T}
    </div>`}).join(""),N=t.signedIn&&t.role!=="owner"?G(t)||"Only an owner can change the plan.":"Choose a plan. A paid plan opens a test checkout; the plan changes after you confirm and no card is charged.";function r(l,v,u,T="",U="No limit",ee=""){let ae=typeof u=="number",rt=ae?Math.min(100,Math.round(v/u*100)):u===!1||u===0?0:100,ct=ee||(u===!1?"Locked":`${v} / ${ae?u:U}`);return`<div class="usage-row">
      <div class="usage-top"><span class="usage-name">${e(l)}</span><span class="usage-val num">${e(ct)}</span></div>
      <div class="meter-track" aria-hidden="true"><span class="meter-fill" style="width:${rt}%"></span></div>
      ${T?`<p class="hint mt8">${T}</p>`:""}
    </div>`}let $=s.maxSavedResults,R=s.apiKeys?"":e(Q(t,"apiKeys").text),_=Ne(t),pe=s.exports?"":_?`Your last export stays available until ${e(se(t.exportGraceUntil))}.`:e(Q(t,"exports").text),ue=s.exports?"On":_?"Last export only":"Locked",he=`<section class="panel" aria-label="Usage against plan limits">
    <div class="panel-head"><h2 class="section-title">Usage against plan limits</h2></div>
    ${r("Saved results",i,$,$?`Free keeps ${s.maxSavedResults} saved results.${h.length>i?` You have ${h.length} saved results in this browser.`:""}`:"","Unlimited")}
    ${r("History kept",1,1,s.historyDays?`${s.historyDays} days on Free.`:"","Full",s.historyDays?`${s.historyDays} days`:"Full history")}
    ${s.teamDashboard?r("Seats in team list",y,s.seats,typeof s.seats=="number"?`${e(s.seatsNote||`${s.seats} seats included`)} in this browser.`:"Seats follow your custom terms in this browser.","Custom seats"):r("Seats in team list",0,!1,`No team list on ${e(s.name)}. Team workspace is on Business and above.`,"","Locked")}
    ${r("Provider keys kept in this browser",o,!!s.apiKeys,R,"Unlimited",s.apiKeys?`${o} connected`:"Locked")}
    ${r("Exports",s.exports?1:0,!!s.exports,pe,"On",ue)}
  </section>`,be='<svg class="cmp-mark" role="img" aria-label="Yes" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',q='<svg class="cmp-mark is-no" role="img" aria-label="No" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 6l12 12M18 6l-12 12"/></svg>',J=l=>l?be:q,me=[["Who it is for",l=>e(l.who)],["Price",l=>e(l.price)],["Account",l=>e(l.account)],["Enter tokens by hand",()=>J(!0)],["Provider keys in this browser",l=>J(l.apiKeys)],["History kept",l=>e(l.historyDays?`${l.historyDays} days`:"Full")],["Saved results",l=>e(l.maxSavedResults?String(l.maxSavedResults):"Unlimited")],["Exports (JSON and CSV)",l=>J(l.exports)],["API and SDK",()=>q],["Integrations",()=>q],["Carbon credit purchase",()=>q],["Seats in team list (this browser)",l=>e(l.teamDashboard?typeof l.seats=="number"?l.id==="business"?`${l.seats} seats included`:String(l.seats):"Custom seats":"No team list")],["Team workspace and dashboard (this browser)",l=>J(l.teamDashboard)]],$e=`<section class="panel" aria-label="Plan matrix">
    <div class="panel-head"><h2 class="section-title">Compare plans</h2><span class="pill pill-optional">Prices</span></div>
    <div class="table-wrap matrix-wrap">
      <table class="table matrix-table">
        <caption class="sr-only">Compare plans</caption>
        <thead><tr><th scope="col">Feature</th>${V.map(l=>`<th scope="col" class="${l===c?"is-current":""}">${e(P[l].name)}${l===c?'<span class="sub">Current</span>':""}</th>`).join("")}</tr></thead>
        <tbody>
          ${me.map(([l,v])=>`<tr><th scope="row">${e(l)}</th>${V.map(u=>`<td class="${u===c?"is-current":""}" data-plan="${e(P[u].name)}">${v(P[u])}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
    </div>
    <p class="hint mt12">Prices and limits match the <a href="${K("/kleen/mockup/analyze/")}">Analyze plans</a>. Green check: included. Red cross: not in this release. Paid plans use a test checkout; no card is charged. Trial is 14 days of Personal.</p>
  </section>`,ve=l=>{let v=s,u=P[l];if(!u)return"";let T=ee=>ee?"On":"Locked",U=[];return v.price!==u.price&&U.push(["Price",`${v.price} -> ${u.price}`]),v.historyDays!==u.historyDays&&U.push(["History kept",`${v.historyDays?`${v.historyDays} days`:"Full"} -> ${u.historyDays?`${u.historyDays} days`:"Full"}`]),U.push(["Saved results",`${typeof v.maxSavedResults=="number"?v.maxSavedResults:"Unlimited"} -> ${typeof u.maxSavedResults=="number"?u.maxSavedResults:"Unlimited"}`]),v.exports!==u.exports&&U.push(["Exports (JSON and CSV)",`${T(v.exports)} -> ${T(u.exports)}`]),v.apiKeys!==u.apiKeys&&U.push(["Provider keys in this browser",`${T(v.apiKeys)} -> ${T(u.apiKeys)}`]),v.teamDashboard!==u.teamDashboard&&U.push(["Team workspace and dashboard (this browser)",`${T(v.teamDashboard)} -> ${T(u.teamDashboard)}`]),v.seats!==u.seats&&U.push(["Seats",`${typeof v.seats=="number"?v.seats:"Custom"} -> ${typeof u.seats=="number"?u.seats:"Custom"}`]),v.support!==u.support&&U.push(["Support",`${v.support} -> ${u.support}`]),U.map(([ee,ae])=>`<tr><th scope="row">${e(ee)}</th><td>${e(ae)}</td></tr>`).join("")},w=a.downgrade&&P[a.downgrade]&&a.downgrade!==c&&V.indexOf(a.downgrade)<A?(()=>{let l=P[a.downgrade],v=!l.exports&&s.exports?"Exports lock on the new plan. If you exported before, your last export stays available to download here for 30 days.":"";return`<section class="panel lock-box" aria-label="Downgrade preview">
      <div class="lock-head"><h2 class="section-title">Downgrade to ${e(l.name)}?</h2><span class="pill pill-optional">Before you confirm</span></div>
      <p class="hint mt8">Your account, email, saved results, receipts and data stay in this browser. This is what changes:</p>
      <div class="table-wrap mt12" tabindex="0" role="region" aria-label="Downgrade changes">
        <table class="table"><caption class="sr-only">Plan changes after downgrade</caption><thead><tr><th scope="col">Feature</th><th scope="col">Now -> After</th></tr></thead><tbody>${ve(a.downgrade)}</tbody></table>
      </div>
      <p class="hint mt8">${v} Data that is older or over the new limits stays in this browser but is hidden by plan limits.</p>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="downgrade-confirm" data-plan="${e(a.downgrade)}">Confirm downgrade to ${e(l.name)}</button>
        <button type="button" class="btn btn-secondary" data-action="downgrade-cancel">Keep ${e(s.name)}</button>
      </div>
    </section>`})():"",x=Oe(),S=x.map(l=>`<tr>
      <td class="num">${e(re(l))}</td>
      <td><span class="model-name">${e(l.id)}</span><span class="sub">${e(l.title)}</span></td>
      <td class="r num">${e(Ee(l.amountUsd))}</td>
      <td class="r"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${e(l.id)}">Download receipt</button></td>
    </tr>`).join(""),H=`<section class="panel" aria-label="Receipts">
    <div class="panel-head"><h2 class="section-title">Receipts</h2><span class="pill pill-measured">${x.length}</span></div>
    <p class="hint">Test receipts stay in this browser. They are not added to the public ledger.</p>
    ${x.length===0?'<p class="hint mt8">No receipts yet.</p>':`<div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Receipts table, scroll sideways if needed"><table class="table"><caption class="sr-only">Plan and credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">Amount</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${S}</tbody></table></div>`}
  </section>`,Y=Qe(),ye=_?`<section class="panel" aria-label="Last export">
    <div class="panel-head"><h2 class="section-title">Last export</h2><span class="pill pill-optional">30 day access</span></div>
    <p class="hint">Exports are locked on ${e(s.name)}. Your last export from the previous plan stays available until ${e(se(t.exportGraceUntil))}.</p>
    ${Y?`<p class="hint mt8">${e(Y.name)} · saved ${e(String(Y.at||"").slice(0,10))}</p><p class="mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="export-last">Download last export</button></p>`:'<p class="hint mt8">No export file was saved in this browser before the downgrade.</p>'}
  </section>`:"",Le=t.signedIn?`<p class="hint mt8">Signed in as ${e(t.email||"Account")}.</p>`:t.email?`<p class="hint mt8">Signed out. Account ${e(t.email)} and plan stay in this browser. <a href="${Ke}">Sign in</a></p>`:'<p class="hint mt8">No account. Data stays in this browser.</p>',ge=m?`<div class="mt12">
    ${E?`<p class="hint"><strong class="k-inline">Renewal canceled.</strong> Your ${e(s.name)} plan stays active in this browser until ${e(I)}. Then it moves to Free and your data stays. No billing runs.</p>
         <p class="mt8"><button type="button" class="btn btn-secondary btn-sm" data-action="resume-renewal">Resume renewal</button></p>`:`<p class="hint"><strong class="k-inline">Renewal date:</strong> ${j?`next renewal ${e(j)}.`:"not set for this test plan."} Test plan; no card is charged. Cancel any time; access in this browser ends at the end of the current test month.</p>`}
    <div class="row-actions mt12">
      ${E?"":'<button type="button" class="btn btn-secondary btn-sm" data-action="cancel-renewal">Cancel renewal</button>'}
      ${L?`<button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="${e(L)}">Downgrade to ${e(P[L].name)}</button>`:""}
    </div>
  </div>`:c==="trial"&&L?'<div class="row-actions mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="free">Downgrade to Free</button></div>':"",ot=`<section class="panel" aria-label="Kleen Chat preview">
    <div class="panel-head"><h2 class="section-title">Kleen Chat</h2><span class="pill pill-optional">Preview</span></div>
    <p class="hint">Kleen Chat is a preview in this browser. Replies are scripted, connectors and files are simulated, and no Chat subscription is charged.</p>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="${(l=>K(`/signin?plan=${encodeURIComponent(l)}&return=${encodeURIComponent(K("/kleen/mockup/chat/"))}`))("Chat Plus")}">Open Kleen Chat</a></p>
  </section>`,it=m?`${s.price}. Test checkout; no card is charged.`:`${s.price}.`;return`<div class="stack">
    <div class="page-head">
      <h1>Billing</h1>
      <p class="lead">Current plan, usage against plan limits, and how the plans differ.</p>
      <p class="hint mt8">Your account and plan stay in this browser. Test checkout; no card is charged.</p>
    </div>
    ${p}
    <section class="panel" aria-label="Current plan">
      <div class="panel-head"><h2 class="section-title">Current plan</h2><span class="pill pill-measured">${e(s.name)}</span></div>
      <p class="hint"><strong class="k-inline">${e(s.name)}:</strong> ${e(s.who)}. ${e(s.account)}. Price: ${e(it)}</p>
      ${Le}
      ${ge}
      ${w}
    </section>
    ${ye}
    ${H}
    <section class="panel" aria-label="Change plan">
      <div class="panel-head"><h2 class="section-title">Change plan</h2><span class="pill pill-optional">Plans</span></div>
      <p class="hint">${e(N)}</p>
      <div class="plan-grid mt12">${M}</div>
    </section>
    ${he}
    ${ot}
    ${$e}
  </div>`}function It(a,t){let s=a.checkout;if(!s)return'<div class="stack"><div class="page-head"><h1>Checkout</h1></div><section class="panel"><p class="hint">No checkout is open.</p><p class="mt12"><a class="btn btn-primary" href="#/billing">Go to Billing</a></p></section></div>';if(s.receiptId){let p=et(s.receiptId);if(p){let k=Number(p.tonnes)||0,m=p.kind==="credit"?`${W(k,3)} ${Math.abs(k-1)<5e-4?"tonne":"tonnes"} of CO2 test order (not retired)`:`${P[p.plan||"personal"]?P[p.plan||"personal"].name:"Kleen"} plan test order (this browser only)`;return`<div class="stack">
        <div class="page-head"><h1>Test receipt</h1><p class="lead">Test receipt ${e(p.id)} is saved in this browser. No card was charged.</p></div>
        <section class="panel" aria-label="Test receipt" data-receipt="${e(p.id)}">
          <div class="panel-head"><h2 class="section-title">${e(p.title)}</h2><span class="pill pill-measured">${e(p.id)}</span></div>
          <div class="mt12">
            ${F("Order number",e(p.id))}
            ${F("Test amount",e(Ee(p.amountUsd)))}
            ${F("Date",e(re(p)))}
            ${F("Item",e(m))}
            ${F("Status","Test order. No card was charged.")}
            ${p.kind==="credit"?`${F("Reference",e(p.referenceId||B))}${F("Project",e(p.projectName||B))}${F("Registry",e(p.registryName||B))}${F("Retirement date",e(p.retirementDate||B))}`:""}
            ${p.cardLast4?F("Card",`test card ending ${e(p.cardLast4)}`):""}
          </div>
          <div class="row-actions mt12">
            <button type="button" class="btn btn-primary" data-action="download-receipt" data-id="${e(p.id)}">Download receipt</button>
            <a class="btn btn-secondary" href="#/billing">Go to Billing</a>
            ${p.kind==="credit"?'<a class="btn btn-secondary" href="#/carbon">Go to Carbon</a>':""}
          </div>
        </section>
      </div>`}}let d=s.kind==="credit",c=d?null:P[s.plan]||P.personal,h=d?Number(s.amountUsd)||0:Be[s.plan]||0,i=d?`${W(Number(s.tonnes)||0,3)} t CO2 test order`:`${c.name} test order`,o=Number(s.tonnes)||0,y=d?`Test order · ${s.portfolioName||"Carbon"} portfolio · ${W(o,3)} ${Math.abs(o-1)<5e-4?"tonne":"tonnes"} of CO2 at $${s.pricePerTonne} per tonne. Test checkout; no card is charged and no credits are retired.`:`Test checkout · $${h} per month for the ${c.name} plan. No card is charged.`,g=a.fields||{},b=a.checkoutError?`<p class="key-status error mt8" role="alert">${e(a.checkoutError)}${a.checkoutOffline?' <button type="button" class="btn btn-secondary btn-sm" data-action="checkout-confirm">Retry</button>':""}</p>`:"",D=d?"#/carbon":"#/billing";return`<div class="stack checkout">
    <div class="page-head">
      <h1>Test checkout</h1>
      <p class="lead">${e(y)}</p>
    </div>
    <section class="panel" aria-label="Test order summary">
      <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-measured">${e(i)}</span></div>
      <p class="hint mt8">Test total <strong class="mono">${e(Z(h))}</strong></p>
    </section>
    <section class="panel" aria-label="Card details">
      <div class="panel-head"><h2 class="section-title">Card</h2></div>
      <p class="hint">Test cards: 4242 4242 4242 4242 succeeds. 4000 0000 0000 0002 is declined. Any future date and any 3 digits.</p>
      <div class="int-form mt12">
        <label><span class="field-label">Name on card</span><input class="input" id="co-name" data-field="co-name" type="text" autocomplete="off" value="${e(g["co-name"]||"")}"></label>
        <label><span class="field-label">Card number</span><input class="input mono" id="co-card" data-field="co-card" type="text" inputmode="numeric" autocomplete="off" placeholder="4242 4242 4242 4242" value="${e(g["co-card"]||"")}"></label>
        <label><span class="field-label">Expiry</span><input class="input mono" id="co-exp" data-field="co-exp" type="text" inputmode="numeric" autocomplete="off" placeholder="MM/YY" maxlength="5" value="${e(g["co-exp"]||"")}"></label>
        <label><span class="field-label">CVC</span><input class="input mono" id="co-cvc" data-field="co-cvc" type="text" inputmode="numeric" autocomplete="off" placeholder="123" maxlength="4" value="${e(g["co-cvc"]||"")}"></label>
      </div>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="checkout-confirm">Confirm test order · ${e(Z(h))}</button>
        <button type="button" class="btn btn-secondary" data-action="checkout-cancel">Cancel</button>
      </div>
      ${a.checkoutError?b:'<p class="hint mt8">No card is charged. A test receipt is saved in this browser.</p>'}
    </section>
  </div>`}function Pt(a,t){let s=X(t),d=le(t),c=ne(t),h=s.workspace&&d&&c,i=s.workspace?d?"":"Only an owner can rename the workspace.":`${e(Q(t,"workspace").text)} <a href="#/billing">See plans</a>`,o=ze(t),y=a.fields||{},g=y["ws-name"]!==void 0?y["ws-name"]:o,b=a.location||{},D=new Map;for(let $ of a.areas||[])$.kind!=="anchor"&&$.countryCode&&$.country&&D.set($.countryCode,$.country);let p=[...D.entries()].sort(($,R)=>$[1].localeCompare(R[1])),k='<option value="">No country selected</option>'+p.map(([$,R])=>`<option value="${e($)}" ${b.country===$?"selected":""}>${e(R)}</option>`).join(""),m="";if(b.country){let $=(a.areas||[]).filter(R=>R.countryCode===b.country&&R.kind!=="anchor");$.length&&(m=`<label><span class="field-label">Area</span><select class="input" id="set-area" data-setting="region-area">
        <option value="">Default area for this country</option>
        ${$.map(R=>`<option value="${e(R.id)}" ${b.area===R.id?"selected":""}>${e(R.site)}</option>`).join("")}
      </select></label>`)}let E=b.country?p.find(([$])=>$===b.country)?.[1]||b.country:"",f=b.place||b.area&&(a.areas||[]).find($=>$.id===b.area)?.site||E||"Not set",C=s.exports,I=Ne(t),j=C?"Downloads saved results, manual rows, usage data, plan state, receipts and settings as JSON. Saved keys are left out.":`${e(Q(t,"exports").text)}${I?` Your last export stays available on Billing until ${e(se(t.exportGraceUntil))}.`:""} <a href="#/billing">${I?"Open Billing":"See plans"}</a>`,A=le(t)&&c,L=A?"":"Only an owner can clear browser data.",M=!!(t.email||t.name||t.plan!=="free"||t.chatPlan),N=M&&le(t)&&c,r=$=>a.settingsNote&&a.noteAt===$?`<p class="hint mt8" role="status">${e(a.settingsNote)}</p>`:"";return`<div class="stack">
    <div class="page-head">
      <h1>Settings</h1>
      <p class="lead">Workspace, default region, units and the data kept in this browser.</p>
    </div>
    ${lt(t)}
    <section class="panel" aria-label="Tour">
      <div class="panel-head"><h2 class="section-title">Tour</h2><span class="pill pill-optional">4 steps</span></div>
      <p class="hint">Walk through your name, region, a first estimate and connections. It takes about a minute.</p>
      <p class="mt12"><button type="button" class="btn btn-secondary" id="show-tour-btn" data-action="show-tour">Show the tour</button></p>
    </section>
    <section class="panel" aria-label="Workspace">
      <div class="panel-head"><h2 class="section-title">Workspace name</h2><span class="pill pill-optional">${e(s.name)}</span></div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Workspace name</span><input class="input" id="ws-input" data-field="ws-name" type="text" maxlength="60" autocomplete="off" enterkeyhint="done" value="${e(g)}"${h?"":" disabled"}></label>
        <button type="button" class="btn btn-primary" data-action="save-workspace"${h?"":' disabled aria-disabled="true"'}>Save name</button>
      </div>
      ${i?`<p class="hint mt8">${i}</p>`:'<p class="hint mt8">Shown in the top bar. Stored in this browser only.</p>'}
      ${r("workspace")}
    </section>
    <section class="panel" aria-label="Default region">
      <div class="panel-head"><h2 class="section-title">Default region</h2><span class="pill pill-measured">${e(f)}</span></div>
      <p class="hint">Sets the estimate region for Results and the Regions explorer. Clear the country to use the default provider routing split. You can also pick a region on the Regions map.</p>
      <div class="location-grid mt12">
        <label><span class="field-label">Country</span><select class="input" id="set-country" data-setting="region-country"${c?"":" disabled"}>${k}</select></label>
        ${m}
      </div>
      ${r("region")}
    </section>
    <section class="panel" aria-label="Units">
      <div class="panel-head"><h2 class="section-title">Units</h2><span class="pill pill-optional">Metric</span></div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Units</span><select class="input" id="set-units" disabled aria-disabled="true"><option value="metric">Metric: kWh, L, kg CO2</option></select></label>
      </div>
      <p class="hint mt8">Kleen uses metric units: energy in Wh or kWh, water in mL or L, CO2 in g or kg, picked by size.</p>
    </section>
    <section class="panel" aria-label="Export all data">
      <div class="panel-head"><h2 class="section-title">Export all data</h2><span class="pill ${C?"pill-measured":"pill-optional"}">${C?"Included":"Locked"}</span></div>
      <p class="hint">${j}</p>
      <p class="mt12"><button type="button" class="btn btn-secondary" data-action="export-all"${C?"":' disabled aria-disabled="true"'}>Export all data (JSON)</button></p>
      ${r("export")}
    </section>
    <section class="panel" aria-label="Clear browser data">
      <div class="panel-head"><h2 class="section-title">Clear browser data</h2><span class="pill pill-rejected">Cannot be undone</span></div>
      <p class="hint">Removes saved results, provider keys, manual rows, sign-in, plan, receipts, Inbox items and settings from this browser. The app then opens in a clean Free state. To remove one saved result, use Delete on the Dashboard.</p>
      ${A&&a.confirmClear?`<div class="confirm-row mt12"><p class="hint grow">Clear everything stored by Kleen in this browser?</p>${C?'<button type="button" class="btn btn-secondary" data-action="export-all">Export all data first (JSON)</button>':""}<button type="button" class="btn btn-danger" data-action="clear-confirm">Clear everything</button><button type="button" class="btn btn-secondary" data-action="clear-cancel">Cancel</button></div>`:`<p class="mt12"><button type="button" class="btn btn-danger" data-action="clear-ask"${A?"":' disabled aria-disabled="true"'}>Clear browser data</button></p>`}
      ${L?`<p class="hint mt8">${e(L)}</p>`:""}
    </section>
    <section class="panel" aria-label="Delete account">
      <div class="panel-head"><h2 class="section-title">Delete account</h2>${M?'<span class="pill pill-rejected">Cannot be undone</span>':'<span class="pill pill-optional">None</span>'}</div>
      ${M?`<p class="hint">Deletes the account for ${e(t.email||"this browser")} and every Kleen account key in this browser: plan, saved results, manual rows, provider keys, receipts, Inbox items, team list, onboarding, settings and Kleen Chat preview history. Your light or dark theme choice stays.</p>
          ${N?a.confirmDelete?'<div class="confirm-row mt12"><p class="hint grow">Delete this account and all Kleen account data in this browser? This cannot be undone.</p><button type="button" class="btn btn-danger" data-action="delete-account-confirm">Delete account and data</button><button type="button" class="btn btn-secondary" data-action="delete-account-cancel">Cancel</button></div>':'<p class="mt12"><button type="button" class="btn btn-danger" data-action="delete-account-ask">Delete account</button></p>':'<p class="hint mt8">Only an owner can delete the account.</p>'}`:'<p class="hint">No account is stored in this browser.</p>'}
    </section>
  </div>`}function Lt(a){let t=tt(),s=t.items,d=st(t),c=`<div class="page-head">
    <h1>Inbox</h1>
    <p class="lead">Notifications from real events in this app, newest first. Stored in this browser.</p>
  </div>`;if(!s.length)return`<div class="stack">
      ${c}
      <section class="panel empty-state" aria-label="No notifications">
        <h2 class="panel-title">No notifications yet.</h2>
        <p class="hint mt8">Sign in, save a result or change your plan and updates will show here.</p>
        <p class="mt16"><a class="btn btn-primary" href="#/">Open the calculator</a></p>
      </section>
    </div>`;let h=s.map(i=>{let o=!i.read,y="";i.action&&i.action.href?y=`<a class="linkbtn" href="${e(i.action.href)}" data-action="inbox-open-link" data-id="${e(i.id)}">${e(i.action.label)}</a>`:i.action&&i.action.action&&(y=`<button type="button" class="linkbtn" data-action="${e(i.action.action)}" data-id="${e(i.id)}">${e(i.action.label)}</button>`);let g=o?`<button type="button" class="linkbtn" data-action="inbox-read" data-id="${e(i.id)}">Mark read</button>`:'<span class="inbox-read-state">Read</span>';return`<li class="inbox-item${o?" is-unread":""}">
      <span class="inbox-ico" aria-hidden="true">${at(i.kind)}</span>
      <div class="inbox-main">
        <div class="inbox-top">
          <h3 class="inbox-title">${e(i.title)}</h3>
          ${o?'<span class="inbox-unread"><span class="inbox-dot" aria-hidden="true"></span>Unread</span>':""}
        </div>
        <p class="inbox-text">${e(i.text)}</p>
        <div class="inbox-meta">
          <time datetime="${e(i.at)}">${e(nt(i.at))}</time>
          <span class="inbox-actions">${y}${g}</span>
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
      ${a&&a.inboxNote?`<p class="hint inbox-note" role="status">${e(a.inboxNote)}</p>`:""}
      <ul class="inbox-list" role="list">${h}</ul>
    </section>
  </div>`}export{Pe as CARBON_PORTFOLIOS,Ct as lockPanel,Et as viewBilling,Rt as viewCarbon,It as viewCheckout,Tt as viewDashboard,Lt as viewInbox,Dt as viewIntegrations,Pt as viewSettings,Ot as viewTeam};
