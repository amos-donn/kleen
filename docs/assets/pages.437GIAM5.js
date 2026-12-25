import{a as F,b as Re,d as Xe,e as ie,f as Oe}from"./chunk.J22XSI4T.js";import{a as ze,g as Qe,m as Ze,n as et,o as tt}from"./chunk.XAMKE7ET.js";import"./chunk.XBU2AASJ.js";import{A as J,B as Ge,D as oe,E as _e,G as Ce,H as le,J as Te,M as qe,N as De,O as Je,a as Ue,b as H,c as A,d as je,l as Fe,m as q,n as Be,o as Ke,p as He,q as ke,r as xe,s as Ne,t as ae,u as ne,v as Ye,w as We,x as Ve,y as Se,z as Y}from"./chunk.756GBOQE.js";import"./chunk.SVJIWZUA.js";import{d as Me,f as we}from"./chunk.4C2DYMQE.js";import{a as e,b as K,c as D,e as G,f as Ae,g as ge,h as _,i as Le,j as Z,n as fe}from"./chunk.Q3SV557R.js";import{a as B,b as Ie}from"./chunk.RRHUPC23.js";var ct=864e5;function ee(a){if(!a)return"";let t=new Date(a);return Number.isNaN(t.getTime())?"":t.toLocaleDateString("en-US",{day:"numeric",month:"short",year:"numeric"})}function U(a,t){return`<div class="kv"><span class="k">${e(a)}</span><span class="v">${t}</span></div>`}function St(a,t,s,d=""){let c=J(a,t);return c?`<section class="panel lock-box" aria-label="${e(s)} locked">
    <div class="lock-head"><h2 class="section-title">${e(s)}</h2><span class="pill pill-optional">Locked</span></div>
    ${d?`<p class="hint mt8">${e(d)}</p>`:""}
    <p class="lock-line mt8">${e(c.text)}</p>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${e(c.ctaLabel||"See plans")}</a></p>
  </section>`:""}function st(a){let t=Y(a);return t?`<section class="panel role-banner" aria-label="Role limits"><p class="hint">${e(t)}</p></section>`:""}function re(a){return`<p class="meta-line">${a}</p>`}function Pe(a,t,s,d){let c=D(s,t);return`<div class="stat">
    <div class="stat-head"><span class="stat-name">${e(a)}</span><span class="pill pill-estimated">Estimated</span></div>
    <div class="stat-big">${c.mid}</div>
    <div class="stat-range">Range ${c.range}</div>
    <div class="stat-src">${d}</div>
  </div>`}function Ct(a,t){let s=q(t),d=Le(),c=le(),u=oe(t,c),r=a.dash||{preset:"30d",trend:"day"},i=Z(d,-29),m=d;if(r.preset==="7d")i=Z(d,-6);else if(r.preset==="all")i="0000-01-01";else if(r.preset==="custom"){if(i=fe(r.from)?r.from:Z(d,-29),m=fe(r.to)?r.to:d,i>m){let l=i;i=m,m=l}m>d&&(m=d)}let g=!1;if(s.historyDays){let l=Ge(t);i<l&&(i=l,g=!0)}let y=qe(u,i,m),T=Te(y),p=y.length-T.length,x=De(T),v=r.trend==="week"?"week":"day",R=Je(T,v),$=c.length-u.length,O=g||$>0,E=`<div class="period-row">
    <div class="seg" role="group" aria-label="Dashboard period">
      <button type="button" data-action="dash-period" data-value="7d" aria-pressed="${r.preset==="7d"}">7 days</button>
      <button type="button" data-action="dash-period" data-value="30d" aria-pressed="${r.preset==="30d"}">30 days</button>
      <button type="button" data-action="dash-period" data-value="all" aria-pressed="${r.preset==="all"}">All</button>
      <button type="button" data-action="dash-period" data-value="custom" aria-pressed="${r.preset==="custom"}">Custom</button>
    </div>
    <div class="seg" role="group" aria-label="Trend by">
      <button type="button" data-action="dash-trend" data-value="day" aria-pressed="${v==="day"}">By day</button>
      <button type="button" data-action="dash-trend" data-value="week" aria-pressed="${v==="week"}">By week</button>
    </div>
    ${r.preset==="custom"?`<div class="custom-dates">
      <label><span class="field-label">From</span><input class="input" type="date" id="dash-from" data-dash-date="from" value="${e(r.from||Z(d,-29))}" max="${d}"></label>
      <label><span class="field-label">To</span><input class="input" type="date" id="dash-to" data-dash-date="to" value="${e(r.to||d)}" max="${d}"></label>
    </div>`:""}
  </div>`,L=y.length===0?"":` Showing ${y.length} of ${c.length} saved ${c.length===1?"result":"results"}${s.historyDays?` from ${e(i)} to ${e(m)}`:""}.`,M=O?`<section class="panel lock-box" aria-label="Plan history limits">
        <p class="hint">${s.historyDays?`Free keeps ${s.historyDays} days of history and ${s.maxSavedResults} saved results.`:""}${L} <a href="#/billing">See plans</a></p>
      </section>`:"",P=`<div class="page-head">
    <h1>Dashboard</h1>
    <p class="lead">What you have used and where, from your saved results${y.length?` (${e(i)} to ${e(m)})`:""}.</p>
  </div>`,j=new Date().getMonth()===11?`<section class="panel wrapped-card" aria-label="Wrapped">
        <div class="panel-head"><h2 class="section-title">Your ${new Date().getFullYear()} wrapped</h2><span class="pill pill-optional">December</span></div>
        <p class="hint">A tap-through story from your saved results: totals, tokens, energy, water, CO2, cost, top model, busiest day, streak and top region. Download the share card at the end.</p>
        <p class="mt12"><a class="btn btn-primary" href="#/wrapped/${new Date().getFullYear()}" data-focus="open-wrapped">Open Wrapped ${new Date().getFullYear()}</a></p>
      </section>`:"";if(u.length===0){let l=c.length>0,f=l?`You have ${c.length} saved ${c.length===1?"result":"results"} outside your plan limits. ${s.historyDays?`Free keeps the newest ${s.maxSavedResults} saved results from the last ${s.historyDays} days.`:`Your plan keeps ${s.maxSavedResults} saved results.`}`:"The Dashboard reads the results you save. Run a calculation, then choose Save result on Results.";return`<div class="stack">
      ${P}
      ${l?M:""}
      <section class="panel empty-state" aria-label="${l?"No saved results in plan limits":"No saved results"}">
        <h2 class="panel-title">${l?"No saved results are visible on your plan.":"No saved results yet."}</h2>
        <p class="hint mt8">${e(f)}</p>
        ${a.savedNote?`<p class="hint mt8" role="status">${e(a.savedNote)}</p>`:""}
        <p class="mt16 row-actions"><a class="btn btn-primary" href="#/">${l?"Open the calculator":"Run your first calculation"}</a>${l?'<a class="btn btn-secondary" href="#/billing">See plans</a>':""}</p>
      </section>
      ${j}
    </div>`}if(y.length===0)return`<div class="stack">
      ${P}
      <section aria-label="Dashboard period">${E}</section>
      ${M}
      <section class="panel empty-state" aria-label="No saved results in period">
        <h2 class="panel-title">No saved results in this period.</h2>
        <p class="hint mt8">You have ${u.length} saved ${u.length===1?"result":"results"} in total. Pick a longer period, or run a new calculation.</p>
        <p class="mt16 row-actions"><button type="button" class="btn btn-secondary" data-action="dash-period" data-value="all">Show all saved results</button><a class="btn btn-primary" href="#/">Open the calculator</a></p>
      </section>
      ${j}
    </div>`;let N=x.totals,n=`Source: Kleen engine estimate, summed from ${N.count} non-overlapping saved ${N.count===1?"period":"periods"}.`,w=p>0?` ${p} older saved ${p===1?"result overlaps":"results overlap"} a newer period, so Totals, Trend, Top models and Top regions count each day once.`:"",z=`<section class="panel" aria-label="Totals for the chosen period">
    <div class="panel-head"><h2 class="section-title">Totals</h2><span class="pill pill-measured">${N.count} counted</span></div>
    <div class="stats">
      ${Pe("Energy","energy",N.energy,n)}
      ${Pe("Water","water",N.water,n)}
      ${Pe("CO2","co2",N.co2,n)}
    </div>
    <p class="hint mt12">Counted: ${G(N.tokens.total)} tokens (in ${G(N.tokens.in)}, out ${G(N.tokens.out)})${N.requests!=null?`, ${Ae(N.requests)} measured requests`:""}. Every number is the sum of non-overlapping saved periods, low to high.${w}</p>
  </section>`,W=Math.max(...R.map(l=>l.energy.mid),0),ce=R.map(l=>{let f=D(l.energy,"energy"),k=W>0?Math.max(3,Math.round(l.energy.mid/W*100)):3,S=v==="week"?`Week of ${l.key}`:l.key;return`<span class="bar" style="height:${k}%" title="${e(`${S}: ${f.mid}, range ${f.range}, ${l.count} saved`)}"></span>`}).join(""),de=R.map(l=>{let f=D(l.energy,"energy"),k=D(l.water,"water"),S=D(l.co2,"co2"),X=v==="week"?`Week of ${l.key}`:l.key;return`<tr>
      <td class="num">${e(X)}</td>
      <td class="r num">${l.count}</td>
      <td class="r num">${f.mid}<span class="range">${f.rangeNum} ${f.unit}</span></td>
      <td class="r num">${k.mid}<span class="range">${k.rangeNum} ${k.unit}</span></td>
      <td class="r num">${S.mid}<span class="range">${S.rangeNum} ${S.unit}</span></td>
    </tr>`}).join(""),pe=`<section class="panel" aria-label="Trend">
    <div class="panel-head"><h2 class="section-title">Trend by ${v}</h2><span class="pill pill-estimated">Estimated</span></div>
    <div class="bar-scroll" aria-hidden="true"><div class="bars">${ce}</div></div>
    <div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Trend by ${v} table, scroll sideways if needed">
      <table class="table">
        <caption class="sr-only">Saved results trend by ${v}</caption>
        <thead><tr><th scope="col">${v==="week"?"Week starting":"Day"}</th><th scope="col" class="r">Saved</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${de}</tbody>
      </table>
    </div>
    ${re("Source: Kleen engine estimate grouped by the day each saved result was saved; overlapping snapshots count once.")}
  </section>`,he=x.models.slice(0,5).map(l=>{let f=D(l.energy,"energy"),k=D(l.water,"water"),S=D(l.co2,"co2");return`<tr>
      <td><span class="model-name">${e(we(l.model))}</span><span class="sub">${e(Me(l.provider))}</span></td>
      <td class="r num">${G(l.tokens)}<span class="range">${ge(l.share)} of tokens</span></td>
      <td class="r num">${f.mid}<span class="range">${f.rangeNum} ${f.unit}</span></td>
      <td class="r num">${k.mid}<span class="range">${k.rangeNum} ${k.unit}</span></td>
      <td class="r num">${S.mid}<span class="range">${S.rangeNum} ${S.unit}</span></td>
    </tr>`}).join(""),ue=`<section class="panel" aria-label="Top models">
    <div class="panel-head"><h2 class="section-title">Top models</h2><span class="pill pill-estimated">Estimated</span></div>
    ${x.models.length===0?'<p class="hint">No model rows in these saved results.</p>':`<div class="table-wrap scroll" tabindex="0" role="region" aria-label="Top models table, scroll sideways if needed">
      <table class="table">
        <caption class="sr-only">Top models by energy use</caption>
        <thead><tr><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${he}</tbody>
      </table>
    </div>`}
    ${re("Source: engine model energy table, summed from saved results.")}
  </section>`,V=x.regions.slice(0,5).map(l=>{let f=D(l.energy,"energy"),k=D(l.water,"water"),S=D(l.co2,"co2");return`<tr>
      <td><span class="model-name">${e(l.name)}</span><span class="sub">${e(l.operator)} · ${e(l.region||l.country)}</span></td>
      <td class="r num">${ge(l.share)}<span class="range">of tokens</span></td>
      <td class="r num">${f.mid}<span class="range">${f.rangeNum} ${f.unit}</span></td>
      <td class="r num">${k.mid}<span class="range">${k.rangeNum} ${k.unit}</span></td>
      <td class="r num">${S.mid}<span class="range">${S.rangeNum} ${S.unit}</span></td>
    </tr>`}).join(""),be=`<section class="panel" aria-label="Top regions">
    <div class="panel-head"><h2 class="section-title">Top regions</h2><span class="pill pill-estimated">Likely</span></div>
    ${x.regions.length===0?'<p class="hint">No region rows in these saved results.</p>':`<div class="table-wrap scroll" tabindex="0" role="region" aria-label="Top regions table, scroll sideways if needed">
      <table class="table">
        <caption class="sr-only">Top data centers by energy use</caption>
        <thead><tr><th scope="col">Data center</th><th scope="col" class="r">Token share</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${V}</tbody>
      </table>
    </div>`}
    ${re('Source: engine routing map. Regions are likely, not reported by the provider. <a href="#/results">Open the full map</a>')}
  </section>`,me=y.map(l=>{let f=D(l.energy,"energy"),k=D(l.water,"water"),S=D(l.co2,"co2"),X=(l.models||[]).map(ye=>we(ye)).join(", ")||"Unknown model",$e=a.confirmDeleteId===l.id?`<tr class="confirm-row">
      <td colspan="7">
        <div class="confirm-row-in">
          <p class="hint grow">Delete this saved result (${e(l.range.from)} to ${e(l.range.to)})? This cannot be undone.</p>
          <div class="row-actions">
            ${xe(t,"exports")?`<button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="json" data-id="${e(l.id)}">Export first (JSON)</button><button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="csv" data-id="${e(l.id)}">Export first (CSV)</button>`:""}
            <button type="button" class="btn btn-danger btn-sm" data-action="delete-saved-confirm" data-id="${e(l.id)}">Delete</button>
            <button type="button" class="btn btn-secondary btn-sm" data-action="delete-saved-cancel">Cancel</button>
          </div>
        </div>
      </td>
    </tr>`:"";return`<tr>
      <td class="num">${e(l.day||String(l.savedAt).slice(0,10))}</td>
      <td><span class="model-name">${e(X)}</span><span class="sub">Period ${e(l.range.from)} to ${e(l.range.to)}</span></td>
      <td class="r num">${G(l.tokens&&l.tokens.total||0)}</td>
      <td class="r num">${f.mid}<span class="range">${f.rangeNum} ${f.unit}</span></td>
      <td class="r num">${k.mid}<span class="range">${k.rangeNum} ${k.unit}</span></td>
      <td class="r num">${S.mid}<span class="range">${S.rangeNum} ${S.unit}</span></td>
      <td class="r"><div class="row-actions"><button type="button" class="btn btn-secondary btn-sm" data-action="open-saved" data-id="${e(l.id)}">Open</button><button type="button" class="btn btn-quiet btn-sm" data-action="delete-saved-ask" data-id="${e(l.id)}">Delete</button></div></td>
    </tr>${$e}`}).join(""),ve=`<section class="panel" aria-label="Saved results">
    <div class="panel-head"><h2 class="section-title">Saved results</h2><span class="pill pill-measured">${y.length}</span></div>
    <p class="hint">Each row is one saved calculation. Open loads it in the calculator with its map and breakdown. Delete removes one row after you confirm.</p>
    ${a.savedNote?`<p class="hint mt8" role="status">${e(a.savedNote)}</p>`:""}
    <div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Saved results table, scroll sideways if needed">
      <table class="table saved-table">
        <caption class="sr-only">Saved results</caption>
        <thead><tr><th scope="col">Saved</th><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
        <tbody>${me}</tbody>
      </table>
    </div>
    ${re("Source: saved engine estimates in this browser. Every number keeps its low to high range.")}
  </section>`;return`<div class="stack">
    ${P}
    <section aria-label="Dashboard period">${E}</section>
    ${M}
    ${z}
    ${pe}
    <div class="dash-cols">
      ${ue}
      ${be}
    </div>
    ${ve}
    ${j}
  </div>`}async function Tt(a,t){let s=a.integrations&&a.integrations.apps||{},d=a.fields||{},c=[{id:"slack",name:"Slack",desc:"Stores a channel and a summary setting in this browser. Kleen sends nothing yet.",label:"Channel",def:"#ai-footprint",opts:[["daily","Daily summary"],["weekly","Weekly summary"]]},{id:"sheets",name:"Google Sheets",desc:"Stores a spreadsheet name in this browser. Kleen sends nothing yet.",label:"Spreadsheet",def:"AI footprint",opts:[["save","On save"],["daily","Daily"]]},{id:"webhook",name:"Webhook",desc:"Stores an endpoint URL in this browser. Kleen sends nothing yet.",label:"Endpoint URL",def:"https://hooks.myteam.dev/kleen",opts:[["save","On save"],["daily","Daily"]]}],u=a.intTestSaved||{};return`<div class="stack">
    <div class="page-head">
      <h1>Integrations</h1>
      <p class="lead">Integration settings for Slack, Google Sheets and webhooks. Save a target in this browser and put a test note in your Inbox. Kleen sends nothing yet.</p>
    </div>
    <div class="card-grid">${c.map(i=>{let m=s[i.id],g=!!(m&&m.connected),y=d[`int-${i.id}-target`],T=g?m.target:y!==void 0?y:i.def,p=g?m.when||i.opts[0][0]:d[`int-${i.id}-when`]||i.opts[0][0],x=a.integrationSaved&&a.integrationSaved.app===i.id?a.integrationsNote:"";return`<section class="panel int-card" aria-label="${e(i.name)}">
        <div class="lock-head"><h2 class="panel-title">${e(i.name)}</h2><span class="pill ${g?"pill-connected":"pill-off"}">${g?"Saved in this browser":"Not saved"}</span></div>
        <p class="hint mt8">${e(i.desc)}</p>
        <div class="int-form mt12">
          <label><span class="field-label">${e(i.label)}</span><input class="input" id="int-${i.id}-target" type="${i.id==="webhook"?"url":"text"}" inputmode="${i.id==="webhook"?"url":"text"}" enterkeyhint="done" value="${e(T)}" autocomplete="off"${g?" disabled":""}></label>
          <label><span class="field-label">When</span><select class="input" id="int-${i.id}-when"${g?" disabled":""}>${i.opts.map(([v,R])=>`<option value="${v}"${p===v?" selected":""}>${R}</option>`).join("")}</select></label>
        </div>
        <p class="mt12 row-actions">${g?`<button type="button" class="btn btn-secondary btn-sm${u[i.id]?" btn-wrap":""}" data-action="int-test" data-id="${i.id}">${u[i.id]?"Saved to Inbox (no email)":"Save test to Inbox"}</button><button type="button" class="btn btn-quiet btn-sm" data-action="int-disconnect" data-id="${i.id}">Remove</button>`:`<button type="button" class="btn btn-primary btn-sm" data-action="int-connect" data-id="${i.id}">Save in browser</button>`}</p>
        ${x?`<p class="hint mt8" data-int-result role="status">${e(x)}</p>`:""}
      </section>`}).join("")}</div>
    <section class="panel" aria-label="Integration rules">
      <h2 class="section-title">Rules</h2>
      <p class="hint mt8">Provider keys stay in this browser. Prompt text is never sent. Every total keeps its range and source ids. Kleen has no server or mail server yet, so Save in browser and Save test to Inbox only save settings and Inbox notes here. No app is linked and no message leaves this browser.</p>
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="${B("/kleen/mockup/integrations/")}">Open integration settings</a></p>
    </section>
  </div>`}var Ee=[["value","Value",12],["impactLite","Impact Lite",16],["impact","Impact",20]];async function Dt(a,t){let{default:s}=await import("./ledger-payments.YKKQE7UK.js"),d=`<div class="page-head">
    <h1>Carbon</h1>
    <p class="lead">Estimate credits for the CO2 from your saved results and keep test receipts. Credit test orders stay in this browser. Real credit purchases are not hosted yet.</p>
  </div>`,c=oe(t,le()),u=Te(c),i=De(u).totals,m=D(i.co2,"co2"),g=i.co2.mid/1e6,y=i.co2.low/1e6,T=i.co2.high/1e6,p=n=>K(n,3),x=i.count===0?`<section class="panel empty-state" aria-label="No saved usage">
        <h2 class="panel-title">No saved results yet.</h2>
        <p class="hint mt8">Run a calculation, then choose Save result on Results, and its CO2 shows here.</p>
        <p class="mt16"><a class="btn btn-primary" href="#/">Open the calculator</a></p>
      </section>`:`<section class="panel" aria-label="Saved usage">
        <div class="panel-head"><h2 class="section-title">CO2 from saved results</h2><span class="pill pill-estimated">Estimated</span></div>
        <div class="stats stats-2">
          <div class="stat">
            <div class="stat-head"><span class="stat-name">CO2 from saved results</span></div>
            <div class="stat-big">${m.mid}</div>
            <div class="stat-range">Range ${m.range}</div>
            <div class="stat-src">Source: Kleen engine estimate, summed from ${i.count} non-overlapping saved ${i.count===1?"period":"periods"}.</div>
          </div>
          <div class="stat">
            <div class="stat-head"><span class="stat-name">Credits to pay it off</span><span class="pill pill-optional">1 credit = 1,000 kg CO2</span></div>
            <div class="stat-big">${p(g)} ${Math.abs(g-1)<5e-4?"credit":"credits"}</div>
            <div class="stat-range">Range ${p(y)} – ${p(T)} credits</div>
            <div class="stat-src">One credit stands for one tonne (1,000 kg) of CO2.</div>
          </div>
        </div>
      </section>`,v=Re().filter(n=>n.kind==="credit"),R=v.reduce((n,w)=>n+(Number(w.tonnes)||0),0),$=v.reduce((n,w)=>n+(Number(w.amountUsd)||0),0),O=a.fields||{},E=O["cr-portfolio"]||"value",L=O["cr-tonnes"]!==void 0?O["cr-tonnes"]:"1",M=Ee.find(n=>n[0]===E)||Ee[0],P=Number(L)>0?Number(L)*M[2]:0,j=v.map(n=>`<tr>
      <td class="num">${e(ie(n))}</td>
      <td><span class="model-name">${e(n.id)}</span><span class="sub">${e(n.portfolioName||n.portfolio)}</span></td>
      <td class="r num">${e(K(Number(n.tonnes)||0,3))} t</td>
      <td class="r num">${e(_(Number(n.amountUsd)||0))}</td>
      <td>${e(n.referenceId||F)}</td>
      <td>${e(n.projectName||F)}</td>
      <td>${e(n.registryName||F)}</td>
      <td>${e(n.retirementDate||F)}</td>
      <td class="r"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${e(n.id)}">Download receipt</button></td>
    </tr>`).join(""),N=s.filter(n=>n.status==="paid").map(n=>`<tr>
      <td class="num">${e(String(n.ts||"").slice(0,10))}</td>
      <td><span class="model-name">${e(n.id)}</span><span class="sub">${e(n.portfolioName||n.portfolio)}</span></td>
      <td class="r num">${e(Number(n.paidOffKg||n.kg||0).toLocaleString("en-US",{maximumFractionDigits:4}))} kg</td>
      <td>${e(n.referenceId||"Not published")}</td>
      <td>${e(n.projectName||"Not published")}</td>
      <td>${e(n.registryName||"Not published")}</td>
      <td>${e(n.retirementDate||"Not published")}</td>
    </tr>`).join("");return`<div class="stack">
    ${d}
    ${x}
    <div class="dash-cols">
      <section class="panel" aria-label="Test order">
        <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-optional">1 credit = 1 tonne CO2</span></div>
        <div class="int-form">
          <label><span class="field-label">Portfolio</span><select class="input" id="cr-portfolio" data-field="cr-portfolio">${Ee.map(([n,w,z])=>`<option value="${n}"${E===n?" selected":""}>${w} · $${z} per tonne</option>`).join("")}</select></label>
          <label><span class="field-label">Tonnes of CO2</span><input class="input mono" id="cr-tonnes" data-field="cr-tonnes" type="number" inputmode="decimal" enterkeyhint="done" autocomplete="off" min="0.01" step="0.01" value="${e(L)}"></label>
        </div>
        <p class="hint mt8">Test total: <strong class="mono" id="cr-total">${e(_(P))}</strong></p>
        <p class="hint mt8">Start test order opens a test checkout. No money moves, no credits are retired, and no row is added to the public ledger.</p>
        <p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="credits-buy">Start test order</button></p>
        ${a.creditsNote?`<p class="hint mt8" role="status">${e(a.creditsNote)}</p>`:""}
      </section>
      <section class="panel" aria-label="Test receipts">
        <div class="panel-head"><h2 class="section-title">Test receipts</h2><span class="pill pill-measured">${v.length}</span></div>
        <p class="hint">Test tonnes in this browser: <strong class="mono">${e(K(R,3))} t</strong>${v.length?` · ${e(_($))}`:""}.</p>
        ${v.length===0?'<p class="hint mt8">No test orders yet. Test receipts appear here and on <a href="#/billing">Billing</a> in this browser.</p>':`<p class="hint table-scroll-hint">Scroll sideways to see all columns.</p><div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Receipts table, scroll sideways if needed"><table class="table"><caption class="sr-only">Carbon credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">CO2</th><th scope="col" class="r">Amount</th><th scope="col">Reference</th><th scope="col">Project</th><th scope="col">Registry</th><th scope="col">Retirement date</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${j}</tbody></table></div>`}
      </section>
    </div>
    <section class="panel" aria-label="Carbon ledger">
      <div class="panel-head"><h2 class="section-title">Public ledger retired batches</h2><span class="pill pill-measured">${s.filter(n=>n.status==="paid").length} paid</span></div>
      <p class="hint">Public ledger retired batches are a separate read-only data set. Test orders in this browser do not add rows to the <a href="${B("/kleen/ledger/")}">public ledger</a>.</p>
      ${N?`<p class="hint table-scroll-hint">Scroll sideways to see all columns.</p><div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Public ledger retired batches, scroll sideways if needed"><table class="table"><caption class="sr-only">Public ledger retired batches</caption><thead><tr><th scope="col">Date</th><th scope="col">Batch</th><th scope="col" class="r">CO2</th><th scope="col">Reference</th><th scope="col">Project</th><th scope="col">Registry</th><th scope="col">Retirement date</th></tr></thead><tbody>${N}</tbody></table></div>`:""}
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="${B("/kleen/ledger/")}">Open the public ledger</a></p>
    </section>
  </div>`}function dt(a,t){let s=t&&Array.isArray(t.members)?t.members:[];return[{id:"self",email:a.email||"Account",role:a.role,status:"active",self:!0},...s]}function Rt(a,t){let s=`<div class="page-head">
    <h1>Team</h1>
    <p class="lead">Members, roles and seats in this workspace.</p>
  </div>`;if(!xe(t,"teamDashboard"))return`<div class="stack">${s}
      <section class="panel lock-box" aria-label="Team is on Business">
        <div class="lock-head"><h2 class="section-title">Team is on Business</h2><span class="pill pill-optional">Locked</span></div>
        <p class="lock-line mt8">Business includes a team workspace in this browser: a team list, roles and ${A.business.seats} included seats. No email is sent and no data leaves this browser.</p>
        <p class="hint mt8">You are on ${e(q(t).name)}. Team list, roles and seats unlock on Business in this browser.</p>
        <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">See Business plans</a></p>
      </section>
    </div>`;let d=q(t),c=dt(t,a.team),u=Ce(t,a.team),r=d.seats,i=typeof r=="number"&&u>=r,m=c[0],g=We(t),y=Ve(t)&&ae(t),T=c.map($=>{let O=!!$.self,E;return O||!g?E=`<span class="role-tag">${e(Se($.role))}</span>`:E=`<select class="input input-sm" data-role-for="${e($.id)}" aria-label="Role for ${e($.email)}">
        <option value="owner" ${$.role==="owner"?"selected":""}>Owner</option>
        <option value="member" ${$.role==="member"?"selected":""}>Member</option>
        <option value="viewer" ${$.role==="viewer"?"selected":""}>Viewer</option>
      </select>`,`<tr>
      <td><span class="model-name">${e($.email)}</span>${O?'<span class="sub">You</span>':""}</td>
      <td>${E}</td>
      <td><span class="pill ${$.status==="active"?"pill-connected":"pill-off"}">${$.status==="active"?"Active":"In team list"}</span></td>
      <td class="r">${!O&&g?`<button type="button" class="btn btn-quiet btn-sm" data-action="team-remove" data-id="${e($.id)}" aria-label="Remove ${e($.email)}">Remove</button>`:""}</td>
    </tr>`}).join(""),p=typeof r=="number"?`${u} of ${r} included ${r===1?"seat":"seats"} used.`:`${u} ${u===1?"seat":"seats"} used. Seats for ${e(d.name)} are set by custom terms.`,x=a.fields||{},v=x["team-role-select"]==="viewer"?"viewer":"member",R=ae(t)?y?`<div class="invite-grid">
          <label><span class="field-label">Email</span><input class="input" id="team-email" data-field="team-email" type="email" inputmode="email" enterkeyhint="send" autocomplete="off" placeholder="name@company.com" value="${e(x["team-email"]||"")}"></label>
          <label><span class="field-label">Role</span><select class="input" id="team-role-select" data-field="team-role-select">
            <option value="member" ${v==="member"?"selected":""}>Member</option>
            <option value="viewer" ${v==="viewer"?"selected":""}>Viewer</option>
          </select></label>
          <div class="invite-act"><button type="button" class="btn btn-primary" data-action="team-invite"${i?' disabled aria-disabled="true"':""}>Add to team list</button></div>
        </div>
        ${i?`<p class="hint mt8">All included seats are in use.${typeof d.seats=="number"?" More seats are available on Enterprise.":""}</p>`:""}`:`<p class="hint">Only an owner or member can invite people. ${e(Y(t))}</p>`:`<p class="hint">${e(Y(t))}</p>`;return`<div class="stack">
    ${s}
    ${st(t)}
    <section class="panel" aria-label="Seats">
      <div class="panel-head"><h2 class="section-title">Seats</h2><span class="pill pill-measured">${e(d.name)}</span></div>
      <p class="hint">${p}</p>
      <div class="meter mt12" role="img" aria-label="${u} of ${typeof r=="number"?r:"custom"} seats used">
        <div class="meter-track"><span class="meter-fill" style="width:${typeof r=="number"?Math.min(100,Math.round(u/r*100)):u>0?100:0}%"></span></div>
        <div class="meter-meta"><span>${u} used</span><span>${typeof r=="number"?`${r} included`:"Custom terms"}</span></div>
      </div>
    </section>
    <section class="panel" aria-label="View as role">
      <div class="panel-head"><h2 class="section-title">Your role</h2></div>
      <p class="hint">Switch your role to check what each role can change. Viewer is read only.</p>
      <div class="period-row mt12">
        <div class="seg" role="group" aria-label="View as role">
          ${["owner","member","viewer"].map($=>`<button type="button" data-action="set-role" data-role="${$}" aria-pressed="${t.role===$}">${Se($)}</button>`).join("")}
        </div>
      </div>
      ${Y(t)?`<p class="hint mt8">${e(Y(t))}</p>`:""}
    </section>
    <section class="panel" aria-label="Members">
      <div class="panel-head"><h2 class="section-title">Members</h2><span class="pill pill-measured">${c.length}</span></div>
      <div class="table-wrap scroll" tabindex="0" role="region" aria-label="Team members table, scroll sideways if needed">
        <table class="table">
          <caption class="sr-only">Team members</caption>
          <thead><tr><th scope="col">Email</th><th scope="col">Role</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
          <tbody>${T}</tbody>
        </table>
      </div>
      ${a.teamMemberNote?`<p class="hint mt8" role="status">${e(a.teamMemberNote)}</p>`:""}
    </section>
    <section class="panel" aria-label="Invite">
      <div class="panel-head"><h2 class="section-title">Add to team list</h2><span class="pill pill-optional">Team list</span></div>
      <p class="hint">A person added here joins the team list in this browser and counts toward seats. No email is sent.</p>
      <div class="mt12">${R}</div>
      ${a.teamInviteNote?`<p class="hint mt8" role="status">${e(a.teamInviteNote)}</p>`:""}
    </section>
  </div>`}function Ot(a,t){let s=q(t),d=Be(t),c=Fe(t),u=le(),r=oe(t,u).length,i=Object.keys(a.keys||{}).filter(o=>a.keys[o]).length,m=Ce(t,a.team),g=Ye(t),y=Ke(t),T=He(t),p=t.plan==="trial"?y?`<section class="panel lock-box" aria-label="Trial ended"><p class="hint">Your trial ended on ${e(ke(t))}. You are on Free and your data stays.</p></section>`:`<section class="panel trial-panel" aria-label="Trial countdown"><p class="hint"><strong class="k-inline">Trial:</strong> ${T} ${T===1?"day":"days"} left. Ends ${e(ke(t))}. When it ends you move to Free.</p></section>`:"",x=o=>Ie(o,"/kleen/#/billing"),v=c==="personal"||c==="business",R=!!t.canceled,$=t.renewalAt||(t.purchasedAt?t.purchasedAt+30*ct:null),O=t.accessEnds||$,E=ee(O),L=ee($),M=H.indexOf(c),P=c==="business"?"personal":c==="personal"||c==="trial"?"free":"",j=H.map(o=>{let b=A[o],h=c===o,C="";return h?C="":o==="trial"?C=c!=="free"?"":t.signedIn?'<button type="button" class="btn btn-secondary btn-sm mt8" data-action="start-trial">Start 14 day trial</button>':`<a class="btn btn-secondary btn-sm mt8" href="${x("Trial")}">Start 14 day trial</a>`:o==="personal"?C=c==="business"?'<button type="button" class="btn btn-secondary btn-sm mt8" data-action="downgrade-ask" data-plan="personal">Downgrade to Personal</button>':'<button type="button" class="btn btn-secondary btn-sm mt8" data-action="checkout-plan" data-plan="personal">Choose Personal</button>':o==="business"?C='<button type="button" class="btn btn-secondary btn-sm mt8" data-action="checkout-plan" data-plan="business">Choose Business</button>':o==="free"?C=t.signedIn&&M>H.indexOf("free")?'<button type="button" class="btn btn-secondary btn-sm mt8" data-action="downgrade-ask" data-plan="free">Switch to Free</button>':"":C=`<a class="btn btn-secondary btn-sm mt8" href="${B("/kleen/contact/")}">Open contact form</a>`,`<div class="plan-card" role="group" aria-label="${e(b.name)} plan${h?", current plan":""}">
      <span class="plan-top"><span class="plan-name">${e(b.name)}</span>${h?'<span class="pill pill-measured">Current</span>':""}</span>
      <span class="plan-who">${e(b.who)}</span>
      <span class="plan-price">${e(b.price)}</span>
      ${C}
    </div>`}).join(""),N=t.signedIn&&t.role!=="owner"?Y(t)||"Only an owner can change the plan.":"Choose a plan. A paid plan opens a local test checkout. No money moves and the plan changes only in this browser after you confirm.";function n(o,b,h,C="",I="No limit",Q=""){let se=typeof h=="number",it=se?Math.min(100,Math.round(b/h*100)):h===!1||h===0?0:100,rt=Q||(h===!1?"Locked":`${b} / ${se?h:I}`);return`<div class="usage-row">
      <div class="usage-top"><span class="usage-name">${e(o)}</span><span class="usage-val num">${e(rt)}</span></div>
      <div class="meter-track" aria-hidden="true"><span class="meter-fill" style="width:${it}%"></span></div>
      ${C?`<p class="hint mt8">${C}</p>`:""}
    </div>`}let w=s.maxSavedResults,z=s.apiKeys?"":e(J(t,"apiKeys").text),W=Ne(t),ce=s.exports?"":W?`Your last export stays available until ${e(ee(t.exportGraceUntil))}.`:e(J(t,"exports").text),de=s.exports?"On":W?"Last export only":"Locked",pe=`<section class="panel" aria-label="Usage against plan limits">
    <div class="panel-head"><h2 class="section-title">Usage against plan limits</h2></div>
    ${n("Saved results",r,w,w?`Free keeps ${s.maxSavedResults} saved results.${u.length>r?` You have ${u.length} saved results in this browser.`:""}`:"Your plan keeps unlimited saved results.","Unlimited")}
    ${n("History kept",1,1,s.historyDays?`${s.historyDays} days on Free.`:"Full history on this plan.","Full",s.historyDays?`${s.historyDays} days`:"Full history")}
    ${s.teamDashboard?n("Seats",m,s.seats,typeof s.seats=="number"?`${s.seatsNote?e(s.seatsNote)+". ":""}Seats apply to the team list in this browser.`:"Seats follow your custom terms in the team list in this browser.","Custom terms"):n("Seats in team list",0,!1,`No team list on ${e(s.name)}. Team workspace is on Business and above.`,"","Locked")}
    ${n("Provider keys kept in this browser",i,!!s.apiKeys,z,"Unlimited",s.apiKeys?`${i} connected`:"Locked")}
    ${n("Exports",s.exports?1:0,!!s.exports,ce,"On",de)}
  </section>`,he='<svg class="cmp-mark" role="img" aria-label="Yes" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',ue='<svg class="cmp-mark is-no" role="img" aria-label="No" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 6l12 12M18 6l-12 12"/></svg>',V=o=>o?he:ue,be=[["Who it is for",o=>e(o.who)],["Price",o=>e(o.id==="personal"||o.id==="business"?`${o.price} in local test checkout`:o.price)],["Account",o=>e(o.account)],["Enter tokens by hand",()=>V(!0)],["Provider keys in this browser",o=>V(o.apiKeys)],["History kept",o=>e(o.historyDays?`${o.historyDays} days`:"Full")],["Saved results",o=>e(o.maxSavedResults?String(o.maxSavedResults):"Unlimited")],["Exports (JSON and CSV)",o=>V(o.exports)],["API and SDK",()=>"Not hosted yet"],["Carbon credits",()=>"Not hosted yet"],["Seats in team list (this browser)",o=>e(o.teamDashboard?typeof o.seats=="number"?o.id==="business"?`${o.seats} included`:String(o.seats):"Custom":"No team list")],["Team workspace and dashboard (this browser)",o=>V(o.teamDashboard)],["Integrations",()=>"Not hosted yet"],["Support",o=>e(o.support)]],me=`<section class="panel" aria-label="Plan matrix">
    <div class="panel-head"><h2 class="section-title">Compare plans</h2><span class="pill pill-optional">Prices</span></div>
    <p class="hint scroll-hint">Scroll sideways to compare all plans.</p>
    <div class="table-wrap scroll matrix-wrap" tabindex="0" role="region" aria-label="Compare plans table, scroll sideways on small screens">
      <table class="table matrix-table">
        <caption class="sr-only">Compare plans</caption>
        <thead><tr><th scope="col">Feature</th>${H.map(o=>`<th scope="col" class="${o===c?"is-current":""}">${e(A[o].name)}${o===c?'<span class="sub">Current</span>':""}</th>`).join("")}</tr></thead>
        <tbody>
          ${be.map(([o,b])=>`<tr><th scope="row">${e(o)}</th>${H.map(h=>`<td class="${h===c?"is-current":""}">${b(A[h])}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
    </div>
    <p class="hint mt12">Test prices and limits match the <a href="${B("/kleen/mockup/analyze/")}">Analyze plans</a>. No money moves. Trial is 14 days of Personal.</p>
  </section>`,ve=o=>{let b=s,h=A[o];if(!h)return"";let C=Q=>Q?"On":"Locked",I=[];return b.price!==h.price&&I.push(["Price",`${b.price} -> ${h.price}`]),b.historyDays!==h.historyDays&&I.push(["History kept",`${b.historyDays?`${b.historyDays} days`:"Full"} -> ${h.historyDays?`${h.historyDays} days`:"Full"}`]),I.push(["Saved results",`${typeof b.maxSavedResults=="number"?b.maxSavedResults:"Unlimited"} -> ${typeof h.maxSavedResults=="number"?h.maxSavedResults:"Unlimited"}`]),b.exports!==h.exports&&I.push(["Exports (JSON and CSV)",`${C(b.exports)} -> ${C(h.exports)}`]),b.apiKeys!==h.apiKeys&&I.push(["Provider keys in this browser",`${C(b.apiKeys)} -> ${C(h.apiKeys)}`]),b.teamDashboard!==h.teamDashboard&&I.push(["Team workspace and dashboard (this browser)",`${C(b.teamDashboard)} -> ${C(h.teamDashboard)}`]),b.seats!==h.seats&&I.push(["Seats",`${typeof b.seats=="number"?b.seats:"Custom"} -> ${typeof h.seats=="number"?h.seats:"Custom"}`]),b.support!==h.support&&I.push(["Support",`${b.support} -> ${h.support}`]),I.map(([Q,se])=>`<tr><th scope="row">${e(Q)}</th><td>${e(se)}</td></tr>`).join("")},f=a.downgrade&&A[a.downgrade]&&a.downgrade!==c&&H.indexOf(a.downgrade)<M?(()=>{let o=A[a.downgrade],b=!o.exports&&s.exports?"Exports lock on the new plan. If you exported before, your last export stays available to download here for 30 days.":"";return`<section class="panel lock-box" aria-label="Downgrade preview">
      <div class="lock-head"><h2 class="section-title">Downgrade to ${e(o.name)}?</h2><span class="pill pill-optional">Before you confirm</span></div>
      <p class="hint mt8">Your account, email, saved results, receipts and data stay in this browser. This is what changes:</p>
      <div class="table-wrap mt12" tabindex="0" role="region" aria-label="Downgrade changes">
        <table class="table"><caption class="sr-only">Plan changes after downgrade</caption><thead><tr><th scope="col">Feature</th><th scope="col">Now -> After</th></tr></thead><tbody>${ve(a.downgrade)}</tbody></table>
      </div>
      <p class="hint mt8">${b} Data that is older or over the new limits stays in this browser but is hidden by plan limits.</p>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="downgrade-confirm" data-plan="${e(a.downgrade)}">Confirm downgrade to ${e(o.name)}</button>
        <button type="button" class="btn btn-secondary" data-action="downgrade-cancel">Keep ${e(s.name)}</button>
      </div>
    </section>`})():"",k=Re(),S=k.map(o=>`<tr>
      <td class="num">${e(ie(o))}</td>
      <td><span class="model-name">${e(o.id)}</span><span class="sub">${e(o.title)}</span></td>
      <td class="r num">${e(Oe(o.amountUsd))}</td>
      <td class="r"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${e(o.id)}">Download receipt</button></td>
    </tr>`).join(""),X=`<section class="panel" aria-label="Receipts">
    <div class="panel-head"><h2 class="section-title">Receipts</h2><span class="pill pill-measured">${k.length}</span></div>
    <p class="hint">Test receipts from local checkout. No money moves. Receipts stay in this browser and are not added to the public ledger.</p>
    ${k.length===0?'<p class="hint mt8">No receipts yet.</p>':`<div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Receipts table, scroll sideways if needed"><table class="table"><caption class="sr-only">Plan and credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">Amount</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${S}</tbody></table></div>`}
  </section>`,te=ze(),$e=W?`<section class="panel" aria-label="Last export">
    <div class="panel-head"><h2 class="section-title">Last export</h2><span class="pill pill-optional">30 day access</span></div>
    <p class="hint">Exports are locked on ${e(s.name)}. Your last export from the previous plan stays available until ${e(ee(t.exportGraceUntil))}.</p>
    ${te?`<p class="hint mt8">${e(te.name)} · saved ${e(String(te.at||"").slice(0,10))}</p><p class="mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="export-last">Download last export</button></p>`:'<p class="hint mt8">No export file was saved in this browser before the downgrade.</p>'}
  </section>`:"",ye=t.signedIn?`<p class="hint mt8">Signed in as ${e(t.email||"Account")}.</p>`:t.email?`<p class="hint mt8">Signed out. Account ${e(t.email)} and plan stay in this browser. <a href="${je}">Sign in</a></p>`:'<p class="hint mt8">No account. Data stays in this browser.</p>',at=v?`<div class="mt12">
    ${R?`<p class="hint"><strong class="k-inline">Test renewal canceled.</strong> Your ${e(s.name)} plan stays active in this browser until ${e(E)}. Then it moves to Free and your data stays. No billing runs.</p>
         <p class="mt8"><button type="button" class="btn btn-secondary btn-sm" data-action="resume-renewal">Resume test renewal</button></p>`:`<p class="hint"><strong class="k-inline">Test renewal date:</strong> ${L?`next renewal ${e(L)}.`:"not set for this test plan."} No money moves in this preview. Cancel the test renewal any time; access in this browser ends at the end of the current test month.</p>`}
    <div class="row-actions mt12">
      ${R?"":'<button type="button" class="btn btn-secondary btn-sm" data-action="cancel-renewal">Cancel test renewal</button>'}
      ${P?`<button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="${e(P)}">Downgrade to ${e(A[P].name)}</button>`:""}
    </div>
  </div>`:c==="trial"&&P?'<div class="row-actions mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="free">Downgrade to Free</button></div>':"",nt=o=>B(`/signin?plan=${encodeURIComponent(o)}&return=${encodeURIComponent(B("/kleen/mockup/chat/"))}`),ot=`<section class="panel" aria-label="Kleen Chat preview plans">
    <div class="panel-head"><h2 class="section-title">Kleen Chat preview plans</h2><span class="pill pill-optional">Preview</span></div>
    <p class="hint">Chat plan names are preview labels in this browser. Pick one, sign in and land in the Chat preview. No Chat subscription is charged and no message limits are enforced yet.</p>
    <div class="plan-grid mt12">${[["Chat Plus","Preview label","No billing. Scripted replies with real engine carbon.","Open Chat Plus","btn-primary"],["Chat Pro","Preview label","No billing. Same Chat preview as Chat Plus.","Open Chat Pro","btn-primary"],["Chat Team","Preview label","No billing. Team sharing and admin are not built yet.","Open Chat Team","btn-secondary"]].map(([o,b,h,C,I])=>`<div class="plan-card" role="group" aria-label="${e(o)} plan">
      <span class="plan-top"><span class="plan-name">${e(o)}</span></span>
      <span class="plan-who">${e(h)}</span>
      <span class="plan-price">${e(b)}</span>
      <a class="btn ${I} btn-sm mt8" href="${nt(o)}">${e(C)}</a>
    </div>`).join("")}</div>
  </section>`,lt=c==="personal"||c==="business"?`${s.price} in local test checkout`:s.price;return`<div class="stack">
    <div class="page-head">
      <h1>Billing</h1>
      <p class="lead">Current plan, usage against plan limits, and how the plans differ.</p>
      <p class="hint mt8">Your account and plan stay in this browser. No money moves in this preview build.</p>
    </div>
    ${p}
    <section class="panel" aria-label="Current plan">
      <div class="panel-head"><h2 class="section-title">Current plan</h2><span class="pill pill-measured">${e(s.name)}</span></div>
      <p class="hint"><strong class="k-inline">${e(s.name)}:</strong> ${e(s.who)}. ${e(s.account)}. Price: ${e(lt)}. Support: ${e(s.support)}.</p>
      ${ye}
      ${at}
      ${f}
    </section>
    ${$e}
    ${X}
    <section class="panel" aria-label="Change plan">
      <div class="panel-head"><h2 class="section-title">Change plan</h2><span class="pill pill-optional">Plans</span></div>
      <p class="hint">${e(N)}</p>
      <div class="plan-grid mt12">${j}</div>
    </section>
    ${pe}
    ${ot}
    ${me}
  </div>`}function Pt(a,t){let s=a.checkout;if(!s)return'<div class="stack"><div class="page-head"><h1>Checkout</h1></div><section class="panel"><p class="hint">No checkout is open.</p><p class="mt12"><a class="btn btn-primary" href="#/billing">Go to Billing</a></p></section></div>';if(s.receiptId){let p=Xe(s.receiptId);if(p){let x=Number(p.tonnes)||0,v=p.kind==="credit"?`${K(x,3)} ${Math.abs(x-1)<5e-4?"tonne":"tonnes"} of CO2 test order (not retired)`:`${A[p.plan||"personal"]?A[p.plan||"personal"].name:"Kleen"} plan test order (this browser only)`;return`<div class="stack">
        <div class="page-head"><h1>Test receipt</h1><p class="lead">Test receipt ${e(p.id)} is saved in this browser. No money moved and no credits were retired.</p></div>
        <section class="panel" aria-label="Test receipt" data-receipt="${e(p.id)}">
          <div class="panel-head"><h2 class="section-title">${e(p.title)}</h2><span class="pill pill-measured">${e(p.id)}</span></div>
          <div class="mt12">
            ${U("Order number",e(p.id))}
            ${U("Test amount",e(Oe(p.amountUsd)))}
            ${U("Date",e(ie(p)))}
            ${U("Item",e(v))}
            ${U("Status","Test order. No money moved.")}
            ${p.kind==="credit"?`${U("Reference",e(p.referenceId||F))}${U("Project",e(p.projectName||F))}${U("Registry",e(p.registryName||F))}${U("Retirement date",e(p.retirementDate||F))}`:""}
            ${p.cardLast4?U("Card",`test card ending ${e(p.cardLast4)}`):""}
          </div>
          <div class="row-actions mt12">
            <button type="button" class="btn btn-primary" data-action="download-receipt" data-id="${e(p.id)}">Download receipt</button>
            <a class="btn btn-secondary" href="#/billing">Go to Billing</a>
            ${p.kind==="credit"?'<a class="btn btn-secondary" href="#/carbon">Go to Carbon</a>':""}
          </div>
        </section>
      </div>`}}let d=s.kind==="credit",c=d?null:A[s.plan]||A.personal,u=d?Number(s.amountUsd)||0:Ue[s.plan]||0,r=d?`${K(Number(s.tonnes)||0,3)} t CO2 test order`:`${c.name} test order`,i=Number(s.tonnes)||0,m=d?`Test order · ${s.portfolioName||"Carbon"} portfolio · ${K(i,3)} ${Math.abs(i-1)<5e-4?"tonne":"tonnes"} of CO2 at $${s.pricePerTonne} per tonne. No money moves and no credits are retired.`:`Test checkout · $${u} per month for the ${c.name} plan in this browser only. No money moves and no billing runs.`,g=a.fields||{},y=a.checkoutError?`<p class="key-status error mt8" role="alert">${e(a.checkoutError)}${a.checkoutOffline?' <button type="button" class="btn btn-secondary btn-sm" data-action="checkout-confirm">Retry</button>':""}</p>`:"",T=d?"#/carbon":"#/billing";return`<div class="stack checkout">
    <div class="page-head">
      <h1>Test checkout</h1>
      <p class="lead">${e(m)}</p>
    </div>
    <section class="panel" aria-label="Test order summary">
      <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-measured">${e(r)}</span></div>
      <p class="hint">${e(m)}</p>
      <p class="hint mt8">Test total <strong class="mono">${e(_(u))}</strong></p>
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
        <button type="button" class="btn btn-primary" data-action="checkout-confirm">Confirm test order · ${e(_(u))}</button>
        <button type="button" class="btn btn-secondary" data-action="checkout-cancel">Cancel</button>
      </div>
      ${a.checkoutError?y:'<p class="hint mt8">No card is charged. Nothing changes outside this browser. A test receipt is saved in this browser only.</p>'}
    </section>
  </div>`}function Et(a,t){let s=q(t),d=ne(t),c=ae(t),u=s.workspace&&d&&c,r=s.workspace?d?"":"Only an owner can rename the workspace.":`${e(J(t,"workspace").text)} <a href="#/billing">See plans</a>`,i=_e(t),m=a.fields||{},g=m["ws-name"]!==void 0?m["ws-name"]:i,y=a.location||{},T=new Map;for(let n of a.areas||[])n.kind!=="anchor"&&n.countryCode&&n.country&&T.set(n.countryCode,n.country);let x='<option value="">No country selected</option>'+[...T.entries()].sort((n,w)=>n[1].localeCompare(w[1])).map(([n,w])=>`<option value="${e(n)}" ${y.country===n?"selected":""}>${e(w)}</option>`).join(""),v="";if(y.country){let n=(a.areas||[]).filter(w=>w.countryCode===y.country&&w.kind!=="anchor");n.length&&(v=`<label><span class="field-label">Area</span><select class="input" id="set-area" data-setting="region-area">
        <option value="">Default area for this country</option>
        ${n.map(w=>`<option value="${e(w.id)}" ${y.area===w.id?"selected":""}>${e(w.site)}</option>`).join("")}
      </select></label>`)}let R=y.place||y.area&&(a.areas||[]).find(n=>n.id===y.area)?.site||y.country||"Not set",$=s.exports,O=Ne(t),E=$?"Downloads saved results, manual rows, usage data, plan state, receipts and settings as JSON. Saved keys are left out.":`${e(J(t,"exports").text)}${O?` Your last export stays available on Billing until ${e(ee(t.exportGraceUntil))}.`:""} <a href="#/billing">${O?"Open Billing":"See plans"}</a>`,L=ne(t)&&c,M=L?"":"Only an owner can clear browser data.",P=!!(t.email||t.name||t.plan!=="free"||t.chatPlan),j=P&&ne(t)&&c,N=n=>a.settingsNote&&a.noteAt===n?`<p class="hint mt8" role="status">${e(a.settingsNote)}</p>`:"";return`<div class="stack">
    <div class="page-head">
      <h1>Settings</h1>
      <p class="lead">Workspace, default region, units and the data kept in this browser.</p>
    </div>
    ${st(t)}
    <section class="panel" aria-label="Tour">
      <div class="panel-head"><h2 class="section-title">Tour</h2><span class="pill pill-optional">4 steps</span></div>
      <p class="hint">Walk through your name, region, a first estimate and connections. It takes about a minute.</p>
      <p class="mt12"><button type="button" class="btn btn-secondary" id="show-tour-btn" data-action="show-tour">Show the tour</button></p>
    </section>
    <section class="panel" aria-label="Workspace">
      <div class="panel-head"><h2 class="section-title">Workspace name</h2><span class="pill pill-optional">${e(s.name)}</span></div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Workspace name</span><input class="input" id="ws-input" data-field="ws-name" type="text" maxlength="60" autocomplete="off" enterkeyhint="done" value="${e(g)}"${u?"":" disabled"}></label>
        <button type="button" class="btn btn-primary" data-action="save-workspace"${u?"":' disabled aria-disabled="true"'}>Save name</button>
      </div>
      ${r?`<p class="hint mt8">${r}</p>`:'<p class="hint mt8">Shown in the top bar. Stored in this browser only.</p>'}
      ${N("workspace")}
    </section>
    <section class="panel" aria-label="Default region">
      <div class="panel-head"><h2 class="section-title">Default region</h2><span class="pill pill-measured">${e(R)}</span></div>
      <p class="hint">Used by the calculator to choose the nearest region on the map. You can also change it from the calculator.</p>
      <div class="location-grid mt12">
        <label><span class="field-label">Country</span><select class="input" id="set-country" data-setting="region-country"${c?"":" disabled"}>${x}</select></label>
        ${v}
      </div>
      ${N("region")}
    </section>
    <section class="panel" aria-label="Units">
      <div class="panel-head"><h2 class="section-title">Units</h2><span class="pill pill-optional">Metric</span></div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Units</span><select class="input" id="set-units" disabled aria-disabled="true"><option value="metric">Metric: kWh, L, kg CO2</option></select></label>
      </div>
      <p class="hint mt8">Kleen shows metric units only for now. Energy shows in Wh or kWh, water in mL or L, CO2 in g or kg, picked by size.</p>
    </section>
    <section class="panel" aria-label="Export all data">
      <div class="panel-head"><h2 class="section-title">Export all data</h2><span class="pill ${$?"pill-measured":"pill-optional"}">${$?"Included":"Locked"}</span></div>
      <p class="hint">${E}</p>
      <p class="mt12"><button type="button" class="btn btn-secondary" data-action="export-all"${$?"":' disabled aria-disabled="true"'}>Export all data (JSON)</button></p>
      ${N("export")}
    </section>
    <section class="panel" aria-label="Clear browser data">
      <div class="panel-head"><h2 class="section-title">Clear browser data</h2><span class="pill pill-rejected">Cannot be undone</span></div>
      <p class="hint">Removes saved results, provider keys, manual rows, sign-in and plan, receipts, Inbox items and settings from this browser. The app then opens with a clean Free state. Nothing is sent anywhere. To remove one saved result only, use Delete on the Dashboard.</p>
      ${L&&a.confirmClear?`<div class="confirm-row mt12"><p class="hint grow">Clear everything stored by Kleen in this browser?</p>${$?'<button type="button" class="btn btn-secondary" data-action="export-all">Export all data first (JSON)</button>':""}<button type="button" class="btn btn-danger" data-action="clear-confirm">Clear everything</button><button type="button" class="btn btn-secondary" data-action="clear-cancel">Cancel</button></div>`:`<p class="mt12"><button type="button" class="btn btn-danger" data-action="clear-ask"${L?"":' disabled aria-disabled="true"'}>Clear browser data</button></p>`}
      ${M?`<p class="hint mt8">${e(M)}</p>`:""}
    </section>
    <section class="panel" aria-label="Delete account">
      <div class="panel-head"><h2 class="section-title">Delete account</h2>${P?'<span class="pill pill-rejected">Cannot be undone</span>':'<span class="pill pill-optional">None</span>'}</div>
      ${P?`<p class="hint">Deletes the account for ${e(t.email||"this browser")} and every Kleen account key kept in this browser: plan, saved results, manual rows, provider keys, receipts, Inbox items, team list, onboarding, settings and Kleen Chat preview history. Your light or dark theme choice stays. Nothing is sent anywhere.</p>
          ${j?a.confirmDelete?'<div class="confirm-row mt12"><p class="hint grow">Delete this account and all Kleen account data in this browser? This cannot be undone.</p><button type="button" class="btn btn-danger" data-action="delete-account-confirm">Delete account and data</button><button type="button" class="btn btn-secondary" data-action="delete-account-cancel">Cancel</button></div>':'<p class="mt12"><button type="button" class="btn btn-danger" data-action="delete-account-ask">Delete account</button></p>':'<p class="hint mt8">Only an owner can delete the account.</p>'}`:'<p class="hint">No account is stored in this browser.</p>'}
    </section>
  </div>`}function It(a){let t=Qe(),s=t.items,d=Ze(t),c=`<div class="page-head">
    <h1>Inbox</h1>
    <p class="lead">Notifications from real events in this app, newest first. Stored in this browser only.</p>
  </div>`;if(!s.length)return`<div class="stack">
      ${c}
      <section class="panel empty-state" aria-label="No notifications">
        <h2 class="panel-title">No notifications yet.</h2>
        <p class="hint mt8">Sign in, save a result or change your plan and updates will show here.</p>
        <p class="mt16"><a class="btn btn-primary" href="#/">Open the calculator</a></p>
      </section>
    </div>`;let u=s.map(r=>{let i=!r.read,m="";r.action&&r.action.href?m=`<a class="linkbtn" href="${e(r.action.href)}" data-action="inbox-open-link" data-id="${e(r.id)}">${e(r.action.label)}</a>`:r.action&&r.action.action&&(m=`<button type="button" class="linkbtn" data-action="${e(r.action.action)}" data-id="${e(r.id)}">${e(r.action.label)}</button>`);let g=i?`<button type="button" class="linkbtn" data-action="inbox-read" data-id="${e(r.id)}">Mark read</button>`:'<span class="inbox-read-state">Read</span>';return`<li class="inbox-item${i?" is-unread":""}">
      <span class="inbox-ico" aria-hidden="true">${et(r.kind)}</span>
      <div class="inbox-main">
        <div class="inbox-top">
          <h3 class="inbox-title">${e(r.title)}</h3>
          ${i?'<span class="inbox-unread"><span class="inbox-dot" aria-hidden="true"></span>Unread</span>':""}
        </div>
        <p class="inbox-text">${e(r.text)}</p>
        <div class="inbox-meta">
          <time datetime="${e(r.at)}">${e(tt(r.at))}</time>
          <span class="inbox-actions">${m}${g}</span>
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
      <ul class="inbox-list" role="list">${u}</ul>
    </section>
  </div>`}export{Ee as CARBON_PORTFOLIOS,St as lockPanel,Ot as viewBilling,Dt as viewCarbon,Pt as viewCheckout,Ct as viewDashboard,It as viewInbox,Tt as viewIntegrations,Et as viewSettings,Rt as viewTeam};
