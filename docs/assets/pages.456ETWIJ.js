import{a as H,b as Ae,d as ts,e as ue,f as Pe}from"./chunk.UTSGSHPN.js";import{a as ss,g as as,m as ns,n as os,o as ls}from"./chunk.P6J4FPSP.js";import"./chunk.XBU2AASJ.js";import{b as is}from"./chunk.7HY6SMMF.js";import{A as Z,B as Ze,D as de,E as Xe,G as Oe,H as pe,J as Ee,M as Qe,N as Ie,O as es,a as Ke,b as Y,c as E,d as We,l as Ye,m as z,n as Ve,o as qe,p as Ge,q as Ce,r as Te,s as De,t as re,u as ce,v as _e,w as Je,x as ze,y as Re,z as V}from"./chunk.ZCRFMKR3.js";import"./chunk.4Q5HE5QJ.js";import{d as Fe,f as xe}from"./chunk.4C2DYMQE.js";import{a as K,b as je}from"./chunk.RRHUPC23.js";import{a as e,b as W,c as O,e as _,f as Be,g as Se,h as J,i as He,j as ae,n as Ne}from"./chunk.Q3SV557R.js";var ps=864e5;function ne(t){if(!t)return"";let s=new Date(t);return Number.isNaN(s.getTime())?"":s.toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric"})}function us(t){let s=String(t||"");if(!s)return"";let a=new Date(s.length===10?s+"T00:00:00Z":s);return Number.isNaN(a.getTime())?s.slice(0,10):a.toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"})}function he(t,s="Not published"){let a=String(t??"").trim();return!a||/^Missing:/i.test(a)?s:a}function B(t,s){return`<div class="kv"><span class="k">${e(t)}</span><span class="v">${s}</span></div>`}function Ds(t,s,a,d=""){let r=Z(t,s);return r?`<section class="panel lock-box" aria-label="${e(a)} locked">
    <div class="lock-head"><h2 class="section-title">${e(a)}</h2><span class="pill pill-optional">Locked</span></div>
    ${d?`<p class="hint mt8">${e(d)}</p>`:""}
    <p class="lock-line mt8">${e(r.text)}</p>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${e(r.ctaLabel||"See plans")}</a></p>
  </section>`:""}function rs(t){let s=V(t);return s?`<section class="panel role-banner" aria-label="Role limits"><p class="hint">${e(s)}</p></section>`:""}function be(t){return`<p class="meta-line">${t}</p>`}function Le(t,s,a,d){let r=O(a,s);return`<div class="stat">
    <div class="stat-head"><span class="stat-name">${e(t)}</span><span class="pill pill-estimated">Estimated</span></div>
    <div class="stat-big">${r.mid}</div>
    <div class="stat-range">Range ${r.range}</div>
    <div class="stat-src">${d}</div>
  </div>`}async function Rs(t,s,a){let d=z(s),r=He(),h=pe(),c=de(s,h),l=t.dash||{preset:"30d",trend:"day"},v=ae(r,-29),b=r;if(l.preset==="7d")v=ae(r,-6);else if(l.preset==="all")v="0000-01-01";else if(l.preset==="custom"){if(v=Ne(l.from)?l.from:ae(r,-29),b=Ne(l.to)?l.to:r,v>b){let n=v;v=b,b=n}b>r&&(b=r)}let w=!1;if(d.historyDays){let n=Ze(s);v<n&&(v=n,w=!0)}let x=Qe(c,v,b),p=Ee(x),C=x.length-p.length,g=Ie(p),S=l.trend==="week"?"week":"day",y=es(p,S),T=h.length-c.length,I=w||T>0,P=`<div class="period-row">
    <div class="seg" role="group" aria-label="Dashboard period">
      <button type="button" data-action="dash-period" data-value="7d" aria-pressed="${l.preset==="7d"}">7 days</button>
      <button type="button" data-action="dash-period" data-value="30d" aria-pressed="${l.preset==="30d"}">30 days</button>
      <button type="button" data-action="dash-period" data-value="all" aria-pressed="${l.preset==="all"}">All</button>
      <button type="button" data-action="dash-period" data-value="custom" aria-pressed="${l.preset==="custom"}">Custom</button>
    </div>
    <div class="seg" role="group" aria-label="Trend by">
      <button type="button" data-action="dash-trend" data-value="day" aria-pressed="${S==="day"}">By day</button>
      <button type="button" data-action="dash-trend" data-value="week" aria-pressed="${S==="week"}">By week</button>
    </div>
    ${l.preset==="custom"?`<div class="custom-dates">
      <label><span class="field-label">From</span><input class="input" type="date" id="dash-from" data-dash-date="from" value="${e(l.from||ae(r,-29))}" max="${r}"></label>
      <label><span class="field-label">To</span><input class="input" type="date" id="dash-to" data-dash-date="to" value="${e(l.to||r)}" max="${r}"></label>
    </div>`:""}
  </div>`,j=x.length===0?"":` Showing ${x.length} of ${h.length} saved ${h.length===1?"result":"results"}${d.historyDays?` from ${e(v)} to ${e(b)}`:""}.`,A=I?`<section class="panel lock-box" aria-label="Plan history limits">
        <p class="hint">${d.historyDays?`Free keeps ${d.historyDays} days of history and ${d.maxSavedResults} saved results.`:""}${j} <a href="#/billing">See plans</a></p>
      </section>`:"",L=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Dashboard</h1>
    <p class="lead">What you have used and where, from your saved results${x.length?` (${e(v)} to ${e(b)})`:""}.</p>
  </div>`,F=new Date().getMonth()===11?`<section class="panel wrapped-card" aria-label="Wrapped">
        <div class="panel-head"><h2 class="section-title">Your ${new Date().getFullYear()} wrapped</h2><span class="pill pill-optional">December</span></div>
        <p class="hint">A tap-through story from your saved results: totals, tokens, energy, water, CO2, cost, top model, busiest day, streak and top region. Download the share card at the end.</p>
        <p class="mt12"><a class="btn btn-primary" href="#/wrapped/${new Date().getFullYear()}" data-focus="open-wrapped">Open Wrapped ${new Date().getFullYear()}</a></p>
      </section>`:"";if(c.length===0){let n=h.length>0,f=n?`No saved results are visible on your plan. You have ${h.length} saved ${h.length===1?"result":"results"} outside your plan limits. ${d.historyDays?`Free keeps the newest ${d.maxSavedResults} saved results from the last ${d.historyDays} days.`:`Your plan keeps ${d.maxSavedResults} saved results.`}`:"No saved results yet. The Dashboard reads the results you save. Run a calculation, then choose Save result on Results.",N=t.savedNote?`${f} ${t.savedNote}`:f,M=await is(a,{note:N,actions:`<a class="btn btn-primary" href="#/">${n?"Open the calculator":"Run your first calculation"}</a>${n?'<a class="btn btn-secondary" href="#/billing">See plans</a>':""}`});return`<div class="stack">
      ${L}
      ${n?A:""}
      ${M}
      ${F}
    </div>`}if(x.length===0)return`<div class="stack">
      ${L}
      <section aria-label="Dashboard period">${P}</section>
      ${A}
      <section class="panel empty-state" aria-label="No saved results in period">
        <h2 class="panel-title">No saved results in this period.</h2>
        <p class="hint mt8">You have ${c.length} saved ${c.length===1?"result":"results"} in total. Pick a longer period, or run a new calculation.</p>
        <p class="mt16 row-actions"><button type="button" class="btn btn-secondary" data-action="dash-period" data-value="all">Show all saved results</button><a class="btn btn-primary" href="#/">Open the calculator</a></p>
      </section>
      ${F}
    </div>`;let o=g.totals,m=`Source: Kleen engine estimate, summed from ${o.count} non-overlapping saved ${o.count===1?"period":"periods"}.`,R=C>0?` ${C} older saved ${C===1?"result overlaps":"results overlap"} a newer period, so Totals, Trend, Top models and Top regions count each day once.`:"",X=`<section class="panel" aria-label="Totals for the chosen period">
    <div class="panel-head"><h2 class="section-title">Totals</h2><span class="pill pill-measured">${o.count} counted</span></div>
    <div class="stats">
      ${Le("Energy","energy",o.energy,m)}
      ${Le("Water","water",o.water,m)}
      ${Le("CO2","co2",o.co2,m)}
    </div>
    <p class="hint mt12">Counted: ${_(o.tokens.total)} tokens (in ${_(o.tokens.in)}, out ${_(o.tokens.out)})${o.requests!=null?`, ${Be(o.requests)} measured requests`:""}. Every number is the sum of non-overlapping saved periods, low to high.${R}</p>
  </section>`,oe=Math.max(...y.map(n=>n.energy.mid),0),me=y.map(n=>{let f=O(n.energy,"energy"),N=oe>0?Math.max(3,Math.round(n.energy.mid/oe*100)):3,k=S==="week"?`Week of ${n.key}`:n.key;return`<span class="bar" style="height:${N}%" title="${e(`${k}: ${f.mid}, range ${f.range}, ${n.count} saved`)}"></span>`}).join(""),$e=y.map(n=>{let f=O(n.energy,"energy"),N=O(n.water,"water"),k=O(n.co2,"co2"),M=S==="week"?`Week of ${n.key}`:n.key;return`<tr>
      <td class="num">${e(M)}</td>
      <td class="r num">${n.count}</td>
      <td class="r num">${f.mid}<span class="range">${f.rangeNum} ${f.unit}</span></td>
      <td class="r num">${N.mid}<span class="range">${N.rangeNum} ${N.unit}</span></td>
      <td class="r num">${k.mid}<span class="range">${k.rangeNum} ${k.unit}</span></td>
    </tr>`}).join(""),ve=`<section class="panel" aria-label="Trend">
    <div class="panel-head"><h2 class="section-title">Trend by ${S}</h2><span class="pill pill-estimated">Estimated</span></div>
    <div class="bar-scroll" aria-hidden="true"><div class="bars">${me}</div></div>
    <div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Trend by ${S} table, scroll sideways if needed">
      <table class="table">
        <caption class="sr-only">Saved results trend by ${S}</caption>
        <thead><tr><th scope="col">${S==="week"?"Week starting":"Day"}</th><th scope="col" class="r">Saved</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${$e}</tbody>
      </table>
    </div>
    ${be("Source: Kleen engine estimate grouped by the day each saved result was saved; overlapping snapshots count once.")}
  </section>`,q=g.models.slice(0,5).map(n=>{let f=O(n.energy,"energy"),N=O(n.water,"water"),k=O(n.co2,"co2");return`<tr>
      <td><span class="model-name">${e(xe(n.model))}</span><span class="sub">${e(Fe(n.provider))}</span></td>
      <td class="r num">${_(n.tokens)}<span class="range">${Se(n.share)} of tokens</span></td>
      <td class="r num">${f.mid}<span class="range">${f.rangeNum} ${f.unit}</span></td>
      <td class="r num">${N.mid}<span class="range">${N.rangeNum} ${N.unit}</span></td>
      <td class="r num">${k.mid}<span class="range">${k.rangeNum} ${k.unit}</span></td>
    </tr>`}).join(""),G=`<section class="panel" aria-label="Top models">
    <div class="panel-head"><h2 class="section-title">Top models</h2><span class="pill pill-estimated">Estimated</span></div>
    ${g.models.length===0?'<p class="hint">No model rows in these saved results.</p>':`<div class="table-wrap scroll" tabindex="0" role="region" aria-label="Top models table, scroll sideways if needed">
      <table class="table">
        <caption class="sr-only">Top models by energy use</caption>
        <thead><tr><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${q}</tbody>
      </table>
    </div>`}
    ${be("Source: engine model energy table, summed from saved results.")}
  </section>`,ye=g.regions.slice(0,5).map(n=>{let f=O(n.energy,"energy"),N=O(n.water,"water"),k=O(n.co2,"co2");return`<tr>
      <td><span class="model-name">${e(n.name)}</span><span class="sub">${e(n.operator)} · ${e(n.region||n.country)}</span></td>
      <td class="r num">${Se(n.share)}<span class="range">of tokens</span></td>
      <td class="r num">${f.mid}<span class="range">${f.rangeNum} ${f.unit}</span></td>
      <td class="r num">${N.mid}<span class="range">${N.rangeNum} ${N.unit}</span></td>
      <td class="r num">${k.mid}<span class="range">${k.rangeNum} ${k.unit}</span></td>
    </tr>`}).join(""),ge=`<section class="panel" aria-label="Top regions">
    <div class="panel-head"><h2 class="section-title">Top regions</h2><span class="pill pill-estimated">Likely</span></div>
    ${g.regions.length===0?'<p class="hint">No region rows in these saved results.</p>':`<div class="table-wrap scroll" tabindex="0" role="region" aria-label="Top regions table, scroll sideways if needed">
      <table class="table">
        <caption class="sr-only">Top data centers by energy use</caption>
        <thead><tr><th scope="col">Data center</th><th scope="col" class="r">Token share</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${ye}</tbody>
      </table>
    </div>`}
    ${be('Source: engine routing map. Regions are likely, not reported by the provider. <a href="#/results">Open the full map</a>')}
  </section>`,fe=x.map(n=>{let f=n.result&&n.result.region,N=f&&f.mode==="selected"?` · Region ${e(f.name||f.code)}`:"",k=n.result&&n.result.routing||n.routing||null,M=k&&k.pair?k.pair:"",Q=k&&k.line?k.line:"",we=M?`Period ${e(n.range.from)} to ${e(n.range.to)} · ${e(M)}`:`Period ${e(n.range.from)} to ${e(n.range.to)}${N}`,ee=O(n.energy,"energy"),le=O(n.water,"water"),se=O(n.co2,"co2"),ke=(n.models||[]).map(u=>xe(u)).join(", ")||"Unknown model",$=t.confirmDeleteId===n.id?`<tr class="confirm-row">
      <td colspan="7">
        <div class="confirm-row-in">
          <p class="hint grow">Delete this saved result (${e(n.range.from)} to ${e(n.range.to)})? This cannot be undone.</p>
          <div class="row-actions">
            ${Te(s,"exports")?`<button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="json" data-id="${e(n.id)}">Export first (JSON)</button><button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="csv" data-id="${e(n.id)}">Export first (CSV)</button>`:""}
            <button type="button" class="btn btn-danger btn-sm" data-action="delete-saved-confirm" data-id="${e(n.id)}">Delete</button>
            <button type="button" class="btn btn-secondary btn-sm" data-action="delete-saved-cancel">Cancel</button>
          </div>
        </div>
      </td>
    </tr>`:"";return`<tr>
      <td class="num">${e(n.day||String(n.savedAt).slice(0,10))}</td>
      <td><span class="model-name">${e(ke)}</span><span class="sub" data-saved-pair="${e(M)}">${we}</span>${Q?`<span class="sub" data-saved-routing="${e(Q)}">${e(Q)}</span>`:""}</td>
      <td class="r num">${_(n.tokens&&n.tokens.total||0)}</td>
      <td class="r num">${ee.mid}<span class="range">${ee.rangeNum} ${ee.unit}</span></td>
      <td class="r num">${le.mid}<span class="range">${le.rangeNum} ${le.unit}</span></td>
      <td class="r num">${se.mid}<span class="range">${se.rangeNum} ${se.unit}</span></td>
      <td class="r"><div class="row-actions"><button type="button" class="btn btn-secondary btn-sm" data-action="open-saved" data-id="${e(n.id)}">Open</button><button type="button" class="btn btn-quiet btn-sm" data-action="delete-saved-ask" data-id="${e(n.id)}">Delete</button></div></td>
    </tr>${$}`}).join(""),Ue=`<section class="panel" aria-label="Saved results">
    <div class="panel-head"><h2 class="section-title">Saved results</h2><span class="pill pill-measured">${x.length}</span></div>
    <p class="hint">Each row is one saved calculation. Open loads it in the calculator with its map and breakdown. Delete removes one row after you confirm.</p>
    ${t.savedNote?`<p class="hint mt8" role="status">${e(t.savedNote)}</p>`:""}
    <div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Saved results table, scroll sideways if needed">
      <table class="table saved-table">
        <caption class="sr-only">Saved results</caption>
        <thead><tr><th scope="col">Saved</th><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
        <tbody>${fe}</tbody>
      </table>
    </div>
    ${be("Source: saved engine estimates in this browser. Every number keeps its low to high range.")}
  </section>`;return`<div class="stack">
    ${L}
    <section aria-label="Dashboard period">${P}</section>
    ${A}
    ${X}
    ${ve}
    <div class="dash-cols">
      ${G}
      ${ge}
    </div>
    ${Ue}
    ${F}
  </div>`}async function Os(t,s){let a=t.integrations&&t.integrations.apps||{},d=t.fields||{},r=[{id:"slack",name:"Slack",desc:"Saves a channel and summary setting in this browser.",label:"Channel",def:"#ai-footprint",opts:[["daily","Daily summary"],["weekly","Weekly summary"]]},{id:"sheets",name:"Google Sheets",desc:"Saves a spreadsheet name in this browser.",label:"Spreadsheet",def:"AI footprint",opts:[["save","On save"],["daily","Daily"]]},{id:"webhook",name:"Webhook",desc:"Saves an endpoint URL in this browser.",label:"Endpoint URL",def:"https://hooks.myteam.dev/kleen",opts:[["save","On save"],["daily","Daily"]]}],h=t.intTestSaved||{};return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
      <h1>Integrations</h1>
      <p class="lead">Save Slack, Google Sheets and webhook targets in this browser and add a test note to your Inbox. Live delivery is not available in this release.</p>
    </div>
    <div class="card-grid">${r.map(l=>{let v=a[l.id],b=!!(v&&v.connected),w=d[`int-${l.id}-target`],x=b?v.target:w!==void 0?w:l.def,p=b?v.when||l.opts[0][0]:d[`int-${l.id}-when`]||l.opts[0][0],C=t.integrationSaved&&t.integrationSaved.app===l.id?t.integrationsNote:"";return`<section class="panel int-card" aria-label="${e(l.name)}">
        <div class="lock-head"><h2 class="panel-title">${e(l.name)}</h2><span class="pill ${b?"pill-connected":"pill-off"}">${b?"Saved in this browser":"Not saved"}</span></div>
        <p class="hint mt8">${e(l.desc)}</p>
        <div class="int-form mt12">
          <label><span class="field-label">${e(l.label)}</span><input class="input" id="int-${l.id}-target" type="${l.id==="webhook"?"url":"text"}" inputmode="${l.id==="webhook"?"url":"text"}" enterkeyhint="done" value="${e(x)}" autocomplete="off"${b?" disabled":""}></label>
          <label><span class="field-label">When</span><select class="input" id="int-${l.id}-when"${b?" disabled":""}>${l.opts.map(([g,S])=>`<option value="${g}"${p===g?" selected":""}>${S}</option>`).join("")}</select></label>
        </div>
        <p class="mt12 row-actions">${b?`<button type="button" class="btn btn-secondary btn-sm${h[l.id]?" btn-wrap":""}" data-action="int-test" data-id="${l.id}">${h[l.id]?"Saved to Inbox":"Save test to Inbox"}</button><button type="button" class="btn btn-quiet btn-sm" data-action="int-disconnect" data-id="${l.id}">Remove</button>`:`<button type="button" class="btn btn-primary btn-sm" data-action="int-connect" data-id="${l.id}">Save in browser</button>`}</p>
        ${C?`<p class="hint mt8" data-int-result role="status">${e(C)}</p>`:""}
      </section>`}).join("")}</div>
    <section class="panel" aria-label="Integration rules">
      <h2 class="section-title">Rules</h2>
      <p class="hint mt8">Provider keys stay in this browser. Prompt text is never sent. Every total keeps its range and source ids. Save in browser and Save test to Inbox store settings and Inbox notes here; no app is linked and no message leaves this browser.</p>
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="${K("/kleen/mockup/integrations/")}">View integrations</a></p>
    </section>
  </div>`}var Me=[["value","Value",12],["impactLite","Impact Lite",16],["impact","Impact",20]];async function Es(t,s){let{default:a}=await import("./ledger-payments.YKKQE7UK.js"),d=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Carbon</p>
    <h1>Carbon</h1>
    <p class="lead">Estimate credits from your saved results and try a test order in this browser. Kleen does not sell or retire credits in this release.</p>
  </div>`,r=de(s,pe()),h=Ee(r),l=Ie(h).totals,v=O(l.co2,"co2"),b=l.co2.mid/1e6,w=l.co2.low/1e6,x=l.co2.high/1e6,p=o=>W(o,3),C=l.count===0?`<section class="panel empty-state" aria-label="No saved usage">
        <h2 class="panel-title">No saved results yet.</h2>
        <p class="hint mt8">Run a calculation, then choose Save result on Results, and its CO2 shows here.</p>
        <p class="mt16"><a class="btn btn-primary" href="#/">Open the calculator</a></p>
      </section>`:`<section class="panel" aria-label="Saved usage">
        <div class="panel-head"><h2 class="section-title">CO2 from saved results</h2><span class="pill pill-estimated">Estimated</span></div>
        <div class="stats stats-2">
          <div class="stat">
            <div class="stat-head"><span class="stat-name">CO2 from saved results</span></div>
            <div class="stat-big">${v.mid}</div>
            <div class="stat-range">Range ${v.range}</div>
            <div class="stat-src">Source: Kleen engine estimate, summed from ${l.count} non-overlapping saved ${l.count===1?"period":"periods"}.</div>
          </div>
          <div class="stat">
            <div class="stat-head"><span class="stat-name">Credits to pay it off</span><span class="pill pill-optional">1 credit = 1,000 kg CO2</span></div>
            <div class="stat-big">${p(b)} ${Math.abs(b-1)<5e-4?"credit":"credits"}</div>
            <div class="stat-range">Range ${p(w)} – ${p(x)} credits</div>
            <div class="stat-src">One credit stands for one tonne (1,000 kg) of CO2.</div>
          </div>
        </div>
      </section>`,g=Ae().filter(o=>o.kind==="credit"),S=g.reduce((o,m)=>o+(Number(m.tonnes)||0),0),y=g.reduce((o,m)=>o+(Number(m.amountUsd)||0),0),T=t.fields||{},I=T["cr-portfolio"]||"value",P=T["cr-tonnes"]!==void 0?T["cr-tonnes"]:"1",j=Me.find(o=>o[0]===I)||Me[0],A=Number(P)>0?Number(P)*j[2]:0,L=g.map(o=>`<tr>
      <td class="num">${e(ue(o))}</td>
      <td><span class="model-name">${e(o.id)}</span><span class="sub">${e(o.portfolioName||o.portfolio)}</span></td>
      <td class="r num">${e(W(Number(o.tonnes)||0,3))} t</td>
      <td class="r num">${e(J(Number(o.amountUsd)||0))}</td>
      <td>${e(o.referenceId||H)}</td>
      <td>${e(o.projectName||H)}</td>
      <td>${e(o.registryName||H)}</td>
      <td>${e(o.retirementDate||H)}</td>
      <td class="r"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${e(o.id)}">Download receipt</button></td>
    </tr>`).join(""),F=a.filter(o=>o.status==="paid").map(o=>`<tr>
      <td class="num">${e(us(o.ts))}</td>
      <td><span class="model-name">${e(o.id)}</span><span class="sub">${e(o.portfolioName||o.portfolio)}</span></td>
      <td class="r num">${e(Number(o.paidOffKg||o.kg||0).toLocaleString("en-US",{maximumFractionDigits:4}))} kg</td>
      <td>${e(he(o.referenceId))}</td>
      <td>${e(he(o.projectName))}</td>
      <td>${e(he(o.registryName))}</td>
      <td>${e(he(o.retirementDate,"Not published"))}</td>
    </tr>`).join("");return`<div class="stack">
    ${d}
    ${C}
    <div class="dash-cols">
      <section class="panel" aria-label="Test order">
        <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-optional">1 credit = 1 tonne CO2</span></div>
        <div class="int-form">
          <label><span class="field-label">Portfolio</span><select class="input" id="cr-portfolio" data-field="cr-portfolio">${Me.map(([o,m,R])=>`<option value="${o}"${I===o?" selected":""}>${m} · $${R} per tonne</option>`).join("")}</select></label>
          <label><span class="field-label">Tonnes of CO2</span><input class="input mono" id="cr-tonnes" data-field="cr-tonnes" type="number" inputmode="decimal" enterkeyhint="done" autocomplete="off" min="0.01" step="0.01" value="${e(P)}"></label>
        </div>
        <p class="hint mt8">Test total: <strong class="mono" id="cr-total">${e(J(A))}</strong></p>
        <p class="hint mt8">Test checkout only. No card is charged, no credits are retired, and no row is added to the public ledger.</p>
        <p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="credits-buy">Start test order</button></p>
        ${t.creditsNote?`<p class="hint mt8" role="status">${e(t.creditsNote)}</p>`:""}
      </section>
      <section class="panel" aria-label="Test receipts">
        <div class="panel-head"><h2 class="section-title">Test receipts</h2><span class="pill pill-measured">${g.length}</span></div>
        <p class="hint">Test tonnes: <strong class="mono">${e(W(S,3))} t</strong>${g.length?` · ${e(J(y))}`:""}.</p>
        ${g.length===0?'<p class="hint mt8">No test orders yet. Test receipts appear here and under <a href="#/billing">Billing</a> in this browser.</p>':`<p class="hint table-scroll-hint">Scroll sideways to see all columns.</p><div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Receipts table, scroll sideways if needed"><table class="table"><caption class="sr-only">Carbon credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">CO2</th><th scope="col" class="r">Amount</th><th scope="col">Reference</th><th scope="col">Project</th><th scope="col">Registry</th><th scope="col">Retirement date</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${L}</tbody></table></div>`}
      </section>
    </div>
    <section class="panel" aria-label="Carbon ledger">
      <div class="panel-head"><h2 class="section-title">Public ledger retired batches</h2><span class="pill pill-measured">${a.filter(o=>o.status==="paid").length} paid</span></div>
      <p class="hint">Retired batches from the <a href="${K("/kleen/ledger/")}">public ledger</a>, a separate read-only data set. Test orders never add rows to the public ledger.</p>
      ${F?`<p class="hint table-scroll-hint">Scroll sideways to see all columns.</p><div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Public ledger retired batches, scroll sideways if needed"><table class="table"><caption class="sr-only">Public ledger retired batches</caption><thead><tr><th scope="col">Date</th><th scope="col">Batch</th><th scope="col" class="r">CO2</th><th scope="col">Reference</th><th scope="col">Project</th><th scope="col">Registry</th><th scope="col">Retirement date</th></tr></thead><tbody>${F}</tbody></table></div>`:""}
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="${K("/kleen/ledger/")}">View the public ledger</a></p>
    </section>
  </div>`}function hs(t,s){let a=s&&Array.isArray(s.members)?s.members:[];return[{id:"self",email:t.email||"Account",role:t.role,status:"active",self:!0},...a]}function Is(t,s){let a=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Team</h1>
    <p class="lead">Members, roles and seats in this workspace.</p>
  </div>`;if(!Te(s,"teamDashboard"))return`<div class="stack">${a}
      <section class="panel lock-box" aria-label="Team is on Business">
        <div class="lock-head"><h2 class="section-title">Team is on Business</h2><span class="pill pill-optional">Locked</span></div>
        <p class="lock-line mt8">Business includes a team workspace in this browser: team list, roles and ${E.business.seats} seats included. Data stays in this browser.</p>
        <p class="hint mt8">You are on ${e(z(s).name)}. Team list, roles and seats are on Business.</p>
        <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">See Business plans</a></p>
      </section>
    </div>`;let d=z(s),r=hs(s,t.team),h=Oe(s,t.team),c=d.seats,l=typeof c=="number"&&h>=c,v=r[0],b=Je(s),w=ze(s)&&re(s),x=r.map(y=>{let T=!!y.self,I;return T||!b?I=`<span class="role-tag">${e(Re(y.role))}</span>`:I=`<select class="input input-sm" data-role-for="${e(y.id)}" aria-label="Role for ${e(y.email)}">
        <option value="owner" ${y.role==="owner"?"selected":""}>Owner</option>
        <option value="member" ${y.role==="member"?"selected":""}>Member</option>
        <option value="viewer" ${y.role==="viewer"?"selected":""}>Viewer</option>
      </select>`,`<tr>
      <td><span class="model-name">${e(y.email)}</span>${T?'<span class="sub">You</span>':""}</td>
      <td>${I}</td>
      <td><span class="pill ${y.status==="active"?"pill-connected":"pill-off"}">${y.status==="active"?"Active":"In team list"}</span></td>
      <td class="r">${!T&&b?`<button type="button" class="btn btn-quiet btn-sm" data-action="team-remove" data-id="${e(y.id)}" aria-label="Remove ${e(y.email)}">Remove</button>`:""}</td>
    </tr>`}).join(""),p=typeof c=="number"?`${h} of ${c} included ${c===1?"seat":"seats"} used.`:`${h} ${h===1?"seat":"seats"} used. Seats for ${e(d.name)} are set by custom terms.`,C=t.fields||{},g=C["team-role-select"]==="viewer"?"viewer":"member",S=re(s)?w?`<div class="invite-grid">
          <label><span class="field-label">Email</span><input class="input" id="team-email" data-field="team-email" type="email" inputmode="email" enterkeyhint="send" autocomplete="off" placeholder="name@company.com" value="${e(C["team-email"]||"")}"></label>
          <label><span class="field-label">Role</span><select class="input" id="team-role-select" data-field="team-role-select">
            <option value="member" ${g==="member"?"selected":""}>Member</option>
            <option value="viewer" ${g==="viewer"?"selected":""}>Viewer</option>
          </select></label>
          <div class="invite-act"><button type="button" class="btn btn-primary" data-action="team-invite"${l?' disabled aria-disabled="true"':""}>Add to team list</button></div>
        </div>
        ${l?`<p class="hint mt8">All included seats are in use.${typeof d.seats=="number"?" More seats are available on Enterprise.":""}</p>`:""}`:`<p class="hint">Only an owner or member can invite people. ${e(V(s))}</p>`:`<p class="hint">${e(V(s))}</p>`;return`<div class="stack">
    ${a}
    ${rs(s)}
    <section class="panel" aria-label="Seats">
      <div class="panel-head"><h2 class="section-title">Seats</h2><span class="pill pill-measured">${e(d.name)}</span></div>
      <p class="hint">${p}</p>
      <div class="meter mt12" role="img" aria-label="${h} of ${typeof c=="number"?c:"custom"} seats used">
        <div class="meter-track"><span class="meter-fill" style="width:${typeof c=="number"?Math.min(100,Math.round(h/c*100)):h>0?100:0}%"></span></div>
        <div class="meter-meta"><span>${h} used</span><span>${typeof c=="number"?`${c} included`:"Custom terms"}</span></div>
      </div>
    </section>
    <section class="panel" aria-label="View as role">
      <div class="panel-head"><h2 class="section-title">Your role</h2></div>
      <p class="hint">Your role sets what you can change. Viewer is read only.</p>
      <div class="period-row mt12">
        <div class="seg" role="group" aria-label="View as role">
          ${["owner","member","viewer"].map(y=>`<button type="button" data-action="set-role" data-role="${y}" aria-pressed="${s.role===y}">${Re(y)}</button>`).join("")}
        </div>
      </div>
      ${V(s)?`<p class="hint mt8">${e(V(s))}</p>`:""}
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
      ${t.teamMemberNote?`<p class="hint mt8" role="status">${e(t.teamMemberNote)}</p>`:""}
    </section>
    <section class="panel" aria-label="Invite">
      <div class="panel-head"><h2 class="section-title">Add to team list</h2><span class="pill pill-optional">Team list</span></div>
      <p class="hint">Add a person by email. They join the team list in this browser and count toward seats. Kleen does not send email.</p>
      <div class="mt12">${S}</div>
      ${t.teamInviteNote?`<p class="hint mt8" role="status">${e(t.teamInviteNote)}</p>`:""}
    </section>
  </div>`}function As(t,s){let a=z(s),d=Ve(s),r=Ye(s),h=pe(),c=de(s,h).length,l=Object.keys(t.keys||{}).filter(i=>t.keys[i]).length,v=Oe(s,t.team),b=_e(s),w=qe(s),x=Ge(s),p=s.plan==="trial"?w?`<section class="panel lock-box" aria-label="Trial ended"><p class="hint">Your trial ended on ${e(Ce(s))}. You are on Free and your data stays.</p></section>`:`<section class="panel trial-panel" aria-label="Trial countdown"><p class="hint"><strong class="k-inline">Trial:</strong> ${x} ${x===1?"day":"days"} left. Ends ${e(Ce(s))}. When it ends you move to Free.</p></section>`:"",C=i=>je(i,"/kleen/#/billing"),g=r==="personal"||r==="business",S=!!s.canceled,y=s.renewalAt||(s.purchasedAt?s.purchasedAt+30*ps:null),T=s.accessEnds||y,I=ne(T),P=ne(y),j=Y.indexOf(r),A=r==="business"?"personal":r==="personal"||r==="trial"?"free":"",L=Y.map(i=>{let $=E[i],u=r===i,D="";return u?D="":i==="trial"?D=r!=="free"?"":s.signedIn?'<button type="button" class="btn btn-secondary btn-sm mt8" data-action="start-trial">Start 14 day trial</button>':`<a class="btn btn-secondary btn-sm mt8" href="${C("Trial")}">Start 14 day trial</a>`:i==="personal"?D=r==="business"?'<button type="button" class="btn btn-secondary btn-sm mt8" data-action="downgrade-ask" data-plan="personal">Downgrade to Personal</button>':'<button type="button" class="btn btn-secondary btn-sm mt8" data-action="checkout-plan" data-plan="personal">Choose Personal</button>':i==="business"?D='<button type="button" class="btn btn-secondary btn-sm mt8" data-action="checkout-plan" data-plan="business">Choose Business</button>':i==="free"?D=s.signedIn&&j>Y.indexOf("free")?'<button type="button" class="btn btn-secondary btn-sm mt8" data-action="downgrade-ask" data-plan="free">Switch to Free</button>':"":D=`<a class="btn btn-secondary btn-sm mt8" href="${K("/kleen/contact/")}">Contact Kleen</a>`,`<div class="plan-card" role="group" aria-label="${e($.name)} plan${u?", current plan":""}">
      <span class="plan-top"><span class="plan-name">${e($.name)}</span>${u?'<span class="pill pill-measured">Current</span>':""}</span>
      <span class="plan-who">${e($.who)}</span>
      <span class="plan-price">${e($.price)}</span>
      ${D}
    </div>`}).join(""),F=s.signedIn&&s.role!=="owner"?V(s)||"Only an owner can change the plan.":"Choose a plan. A paid plan opens a test checkout; the plan changes after you confirm and no card is charged.";function o(i,$,u,D="",U="No limit",te=""){let ie=typeof u=="number",cs=ie?Math.min(100,Math.round($/u*100)):u===!1||u===0?0:100,ds=te||(u===!1?"Locked":`${$} / ${ie?u:U}`);return`<div class="usage-row">
      <div class="usage-top"><span class="usage-name">${e(i)}</span><span class="usage-val num">${e(ds)}</span></div>
      <div class="meter-track" aria-hidden="true"><span class="meter-fill" style="width:${cs}%"></span></div>
      ${D?`<p class="hint mt8">${D}</p>`:""}
    </div>`}let m=a.maxSavedResults,R=a.apiKeys?"":e(Z(s,"apiKeys").text),X=De(s),oe=a.exports?"":X?`Your last export stays available until ${e(ne(s.exportGraceUntil))}.`:e(Z(s,"exports").text),me=a.exports?"On":X?"Last export only":"Locked",$e=`<section class="panel" aria-label="Usage against plan limits">
    <div class="panel-head"><h2 class="section-title">Usage against plan limits</h2></div>
    ${o("Saved results",c,m,m?`Free keeps ${a.maxSavedResults} saved results.${h.length>c?` You have ${h.length} saved results in this browser.`:""}`:"","Unlimited")}
    ${o("History kept",1,1,a.historyDays?`${a.historyDays} days on Free.`:"","Full",a.historyDays?`${a.historyDays} days`:"Full history")}
    ${a.teamDashboard?o("Seats in team list",v,a.seats,typeof a.seats=="number"?`${e(a.seatsNote||`${a.seats} seats included`)} in this browser.`:"Seats follow your custom terms in this browser.","Custom seats"):o("Seats in team list",0,!1,`No team list on ${e(a.name)}. Team workspace is on Business and above.`,"","Locked")}
    ${o("Provider keys kept in this browser",l,!!a.apiKeys,R,"Unlimited",a.apiKeys?`${l} connected`:"Locked")}
    ${o("Exports",a.exports?1:0,!!a.exports,oe,"On",me)}
  </section>`,ve='<svg class="cmp-mark" role="img" aria-label="Yes" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',q='<svg class="cmp-mark is-no" role="img" aria-label="No" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 6l12 12M18 6l-12 12"/></svg>',G=i=>i?ve:q,ye=[["Who it is for",i=>e(i.who)],["Price",i=>e(i.price)],["Account",i=>e(i.account)],["Enter tokens by hand",()=>G(!0)],["Provider keys in this browser",i=>G(i.apiKeys)],["History kept",i=>e(i.historyDays?`${i.historyDays} days`:"Full")],["Saved results",i=>e(i.maxSavedResults?String(i.maxSavedResults):"Unlimited")],["Exports (JSON and CSV)",i=>G(i.exports)],["API and SDK",()=>q],["Integrations",()=>q],["Carbon credit purchase",()=>q],["Seats in team list (this browser)",i=>e(i.teamDashboard?typeof i.seats=="number"?i.id==="business"?`${i.seats} seats included`:String(i.seats):"Custom seats":"No team list")],["Team workspace and dashboard (this browser)",i=>G(i.teamDashboard)]],ge=`<section class="panel" aria-label="Plan matrix">
    <div class="panel-head"><h2 class="section-title">Compare plans</h2><span class="pill pill-optional">Prices</span></div>
    <div class="table-wrap matrix-wrap">
      <table class="table matrix-table">
        <caption class="sr-only">Compare plans</caption>
        <thead><tr><th scope="col">Feature</th>${Y.map(i=>`<th scope="col" class="${i===r?"is-current":""}">${e(E[i].name)}${i===r?'<span class="sub">Current</span>':""}</th>`).join("")}</tr></thead>
        <tbody>
          ${ye.map(([i,$])=>`<tr><th scope="row">${e(i)}</th>${Y.map(u=>`<td class="${u===r?"is-current":""}" data-plan="${e(E[u].name)}">${$(E[u])}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
    </div>
    <p class="hint mt12">Prices and limits match the <a href="${K("/kleen/mockup/analyze/")}">Analyze plans</a>. Green check: included. Red cross: not in this release. Paid plans use a test checkout; no card is charged. Trial is 14 days of Personal.</p>
  </section>`,fe=i=>{let $=a,u=E[i];if(!u)return"";let D=te=>te?"On":"Locked",U=[];return $.price!==u.price&&U.push(["Price",`${$.price} -> ${u.price}`]),$.historyDays!==u.historyDays&&U.push(["History kept",`${$.historyDays?`${$.historyDays} days`:"Full"} -> ${u.historyDays?`${u.historyDays} days`:"Full"}`]),U.push(["Saved results",`${typeof $.maxSavedResults=="number"?$.maxSavedResults:"Unlimited"} -> ${typeof u.maxSavedResults=="number"?u.maxSavedResults:"Unlimited"}`]),$.exports!==u.exports&&U.push(["Exports (JSON and CSV)",`${D($.exports)} -> ${D(u.exports)}`]),$.apiKeys!==u.apiKeys&&U.push(["Provider keys in this browser",`${D($.apiKeys)} -> ${D(u.apiKeys)}`]),$.teamDashboard!==u.teamDashboard&&U.push(["Team workspace and dashboard (this browser)",`${D($.teamDashboard)} -> ${D(u.teamDashboard)}`]),$.seats!==u.seats&&U.push(["Seats",`${typeof $.seats=="number"?$.seats:"Custom"} -> ${typeof u.seats=="number"?u.seats:"Custom"}`]),$.support!==u.support&&U.push(["Support",`${$.support} -> ${u.support}`]),U.map(([te,ie])=>`<tr><th scope="row">${e(te)}</th><td>${e(ie)}</td></tr>`).join("")},n=t.downgrade&&E[t.downgrade]&&t.downgrade!==r&&Y.indexOf(t.downgrade)<j?(()=>{let i=E[t.downgrade],$=!i.exports&&a.exports?"Exports lock on the new plan. If you exported before, your last export stays available to download here for 30 days.":"";return`<section class="panel lock-box" aria-label="Downgrade preview">
      <div class="lock-head"><h2 class="section-title">Downgrade to ${e(i.name)}?</h2><span class="pill pill-optional">Before you confirm</span></div>
      <p class="hint mt8">Your account, email, saved results, receipts and data stay in this browser. This is what changes:</p>
      <div class="table-wrap mt12" tabindex="0" role="region" aria-label="Downgrade changes">
        <table class="table"><caption class="sr-only">Plan changes after downgrade</caption><thead><tr><th scope="col">Feature</th><th scope="col">Now -> After</th></tr></thead><tbody>${fe(t.downgrade)}</tbody></table>
      </div>
      <p class="hint mt8">${$} Data that is older or over the new limits stays in this browser but is hidden by plan limits.</p>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="downgrade-confirm" data-plan="${e(t.downgrade)}">Confirm downgrade to ${e(i.name)}</button>
        <button type="button" class="btn btn-secondary" data-action="downgrade-cancel">Keep ${e(a.name)}</button>
      </div>
    </section>`})():"",f=Ae(),N=f.map(i=>`<tr>
      <td class="num">${e(ue(i))}</td>
      <td><span class="model-name">${e(i.id)}</span><span class="sub">${e(i.title)}</span></td>
      <td class="r num">${e(Pe(i.amountUsd))}</td>
      <td class="r"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${e(i.id)}">Download receipt</button></td>
    </tr>`).join(""),k=`<section class="panel" aria-label="Receipts">
    <div class="panel-head"><h2 class="section-title">Receipts</h2><span class="pill pill-measured">${f.length}</span></div>
    <p class="hint">Test receipts stay in this browser. They are not added to the public ledger.</p>
    ${f.length===0?'<p class="hint mt8">No receipts yet.</p>':`<div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Receipts table, scroll sideways if needed"><table class="table"><caption class="sr-only">Plan and credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">Amount</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${N}</tbody></table></div>`}
  </section>`,M=ss(),Q=X?`<section class="panel" aria-label="Last export">
    <div class="panel-head"><h2 class="section-title">Last export</h2><span class="pill pill-optional">30 day access</span></div>
    <p class="hint">Exports are locked on ${e(a.name)}. Your last export from the previous plan stays available until ${e(ne(s.exportGraceUntil))}.</p>
    ${M?`<p class="hint mt8">${e(M.name)} · saved ${e(String(M.at||"").slice(0,10))}</p><p class="mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="export-last">Download last export</button></p>`:'<p class="hint mt8">No export file was saved in this browser before the downgrade.</p>'}
  </section>`:"",we=s.signedIn?`<p class="hint mt8">Signed in as ${e(s.email||"Account")}.</p>`:s.email?`<p class="hint mt8">Signed out. Account ${e(s.email)} and plan stay in this browser. <a href="${We}">Sign in</a></p>`:'<p class="hint mt8">No account. Data stays in this browser.</p>',ee=g?`<div class="mt12">
    ${S?`<p class="hint"><strong class="k-inline">Renewal canceled.</strong> Your ${e(a.name)} plan stays active in this browser until ${e(I)}. Then it moves to Free and your data stays. No billing runs.</p>
         <p class="mt8"><button type="button" class="btn btn-secondary btn-sm" data-action="resume-renewal">Resume renewal</button></p>`:`<p class="hint"><strong class="k-inline">Renewal date:</strong> ${P?`next renewal ${e(P)}.`:"not set for this test plan."} Test plan; no card is charged. Cancel any time; access in this browser ends at the end of the current test month.</p>`}
    <div class="row-actions mt12">
      ${S?"":'<button type="button" class="btn btn-secondary btn-sm" data-action="cancel-renewal">Cancel renewal</button>'}
      ${A?`<button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="${e(A)}">Downgrade to ${e(E[A].name)}</button>`:""}
    </div>
  </div>`:r==="trial"&&A?'<div class="row-actions mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="free">Downgrade to Free</button></div>':"",se=`<section class="panel" aria-label="Kleen Chat preview">
    <div class="panel-head"><h2 class="section-title">Kleen Chat</h2><span class="pill pill-optional">Preview</span></div>
    <p class="hint">Kleen Chat is a preview in this browser. Replies are scripted, connectors and files are simulated, and no Chat subscription is charged.</p>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="${(i=>K(`/signin?plan=${encodeURIComponent(i)}&return=${encodeURIComponent(K("/kleen/mockup/chat/"))}`))("Chat Plus")}">Open Kleen Chat</a></p>
  </section>`,ke=g?`${a.price}. Test checkout; no card is charged.`:`${a.price}.`;return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Billing</h1>
      <p class="lead">Current plan, usage against plan limits, and how the plans differ.</p>
      <p class="hint mt8">Your account and plan stay in this browser. Test checkout; no card is charged.</p>
    </div>
    ${p}
    <section class="panel" aria-label="Current plan">
      <div class="panel-head"><h2 class="section-title">Current plan</h2><span class="pill pill-measured">${e(a.name)}</span></div>
      <p class="hint"><strong class="k-inline">${e(a.name)}:</strong> ${e(a.who)}. ${e(a.account)}. Price: ${e(ke)}</p>
      ${we}
      ${ee}
      ${n}
    </section>
    ${Q}
    ${k}
    <section class="panel" aria-label="Change plan">
      <div class="panel-head"><h2 class="section-title">Change plan</h2><span class="pill pill-optional">Plans</span></div>
      <p class="hint">${e(F)}</p>
      <div class="plan-grid mt12">${L}</div>
    </section>
    ${$e}
    ${se}
    ${ge}
  </div>`}function Ps(t,s){let a=t.checkout;if(!a)return'<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Checkout</h1></div><section class="panel"><p class="hint">No checkout is open.</p><p class="mt12"><a class="btn btn-primary" href="#/billing">Go to Billing</a></p></section></div>';if(a.receiptId){let p=ts(a.receiptId);if(p){let C=Number(p.tonnes)||0,g=p.kind==="credit"?`${W(C,3)} ${Math.abs(C-1)<5e-4?"tonne":"tonnes"} of CO2 test order (not retired)`:`${E[p.plan||"personal"]?E[p.plan||"personal"].name:"Kleen"} plan test order (this browser only)`;return`<div class="stack">
        <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Test receipt</h1><p class="lead">Test receipt ${e(p.id)} is saved in this browser. No card was charged.</p></div>
        <section class="panel" aria-label="Test receipt" data-receipt="${e(p.id)}">
          <div class="panel-head"><h2 class="section-title">${e(p.title)}</h2><span class="pill pill-measured">${e(p.id)}</span></div>
          <div class="mt12">
            ${B("Order number",e(p.id))}
            ${B("Test amount",e(Pe(p.amountUsd)))}
            ${B("Date",e(ue(p)))}
            ${B("Item",e(g))}
            ${B("Status","Test order. No card was charged.")}
            ${p.kind==="credit"?`${B("Reference",e(p.referenceId||H))}${B("Project",e(p.projectName||H))}${B("Registry",e(p.registryName||H))}${B("Retirement date",e(p.retirementDate||H))}`:""}
            ${p.cardLast4?B("Card",`test card ending ${e(p.cardLast4)}`):""}
          </div>
          <div class="row-actions mt12">
            <button type="button" class="btn btn-primary" data-action="download-receipt" data-id="${e(p.id)}">Download receipt</button>
            <a class="btn btn-secondary" href="#/billing">Go to Billing</a>
            ${p.kind==="credit"?'<a class="btn btn-secondary" href="#/carbon">Go to Carbon</a>':""}
          </div>
        </section>
      </div>`}}let d=a.kind==="credit",r=d?null:E[a.plan]||E.personal,h=d?Number(a.amountUsd)||0:Ke[a.plan]||0,c=d?`${W(Number(a.tonnes)||0,3)} t CO2 test order`:`${r.name} test order`,l=Number(a.tonnes)||0,v=d?`Test order · ${a.portfolioName||"Carbon"} portfolio · ${W(l,3)} ${Math.abs(l-1)<5e-4?"tonne":"tonnes"} of CO2 at $${a.pricePerTonne} per tonne. Test checkout; no card is charged and no credits are retired.`:`Test checkout · $${h} per month for the ${r.name} plan. No card is charged.`,b=t.fields||{},w=t.checkoutError?`<p class="key-status error mt8" role="alert">${e(t.checkoutError)}${t.checkoutOffline?' <button type="button" class="btn btn-secondary btn-sm" data-action="checkout-confirm">Retry</button>':""}</p>`:"",x=d?"#/carbon":"#/billing";return`<div class="stack checkout">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Checkout</p>
      <h1>Test checkout</h1>
      <p class="lead">${e(v)}</p>
    </div>
    <section class="panel" aria-label="Test order summary">
      <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-measured">${e(c)}</span></div>
      <p class="hint mt8">Test total <strong class="mono">${e(J(h))}</strong></p>
    </section>
    <section class="panel" aria-label="Card details">
      <div class="panel-head"><h2 class="section-title">Card</h2></div>
      <p class="hint">Test cards: 4242 4242 4242 4242 succeeds. 4000 0000 0000 0002 is declined. Any future date and any 3 digits.</p>
      <div class="int-form mt12">
        <label><span class="field-label">Name on card</span><input class="input" id="co-name" data-field="co-name" type="text" autocomplete="off" value="${e(b["co-name"]||"")}"></label>
        <label><span class="field-label">Card number</span><input class="input mono" id="co-card" data-field="co-card" type="text" inputmode="numeric" autocomplete="off" placeholder="4242 4242 4242 4242" value="${e(b["co-card"]||"")}"></label>
        <label><span class="field-label">Expiry</span><input class="input mono" id="co-exp" data-field="co-exp" type="text" inputmode="numeric" autocomplete="off" placeholder="MM/YY" maxlength="5" value="${e(b["co-exp"]||"")}"></label>
        <label><span class="field-label">CVC</span><input class="input mono" id="co-cvc" data-field="co-cvc" type="text" inputmode="numeric" autocomplete="off" placeholder="123" maxlength="4" value="${e(b["co-cvc"]||"")}"></label>
      </div>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="checkout-confirm">Confirm test order · ${e(J(h))}</button>
        <button type="button" class="btn btn-secondary" data-action="checkout-cancel">Cancel</button>
      </div>
      ${t.checkoutError?w:'<p class="hint mt8">No card is charged. A test receipt is saved in this browser.</p>'}
    </section>
  </div>`}function Ls(t,s){let a=z(s),d=ce(s),r=re(s),h=a.workspace&&d&&r,c=a.workspace?d?"":"Only an owner can rename the workspace.":`${e(Z(s,"workspace").text)} <a href="#/billing">See plans</a>`,l=Xe(s),v=t.fields||{},b=v["ws-name"]!==void 0?v["ws-name"]:l,w=t.location||{},x=new Map;for(let m of t.areas||[])m.kind!=="anchor"&&m.countryCode&&m.country&&x.set(m.countryCode,m.country);let p=[...x.entries()].sort((m,R)=>m[1].localeCompare(R[1])),C='<option value="">No country selected</option>'+p.map(([m,R])=>`<option value="${e(m)}" ${w.country===m?"selected":""}>${e(R)}</option>`).join(""),g="";if(w.country){let m=(t.areas||[]).filter(R=>R.countryCode===w.country&&R.kind!=="anchor");m.length&&(g=`<label><span class="field-label">Area</span><select class="input" id="set-area" data-setting="region-area">
        <option value="">Default area for this country</option>
        ${m.map(R=>`<option value="${e(R.id)}" ${w.area===R.id?"selected":""}>${e(R.site)}</option>`).join("")}
      </select></label>`)}let S=w.country?p.find(([m])=>m===w.country)?.[1]||w.country:"",y=w.place||w.area&&(t.areas||[]).find(m=>m.id===w.area)?.site||S||"Not set",T=a.exports,I=De(s),P=T?"Downloads saved results, manual rows, usage data, plan state, receipts and settings as JSON. Saved keys are left out.":`${e(Z(s,"exports").text)}${I?` Your last export stays available on Billing until ${e(ne(s.exportGraceUntil))}.`:""} <a href="#/billing">${I?"Open Billing":"See plans"}</a>`,j=ce(s)&&r,A=j?"":"Only an owner can clear browser data.",L=!!(s.email||s.name||s.plan!=="free"||s.chatPlan),F=L&&ce(s)&&r,o=m=>t.settingsNote&&t.noteAt===m?`<p class="hint mt8" role="status">${e(t.settingsNote)}</p>`:"";return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Settings</h1>
      <p class="lead">Workspace, default region, units and the data kept in this browser.</p>
    </div>
    ${rs(s)}
    <section class="panel" aria-label="Tour">
      <div class="panel-head"><h2 class="section-title">Tour</h2><span class="pill pill-optional">4 steps</span></div>
      <p class="hint">Walk through your name, region, a first estimate and connections. It takes about a minute.</p>
      <p class="mt12"><button type="button" class="btn btn-secondary" id="show-tour-btn" data-action="show-tour">Show the tour</button></p>
    </section>
    <section class="panel" aria-label="Workspace">
      <div class="panel-head"><h2 class="section-title">Workspace name</h2><span class="pill pill-optional">${e(a.name)}</span></div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Workspace name</span><input class="input" id="ws-input" data-field="ws-name" type="text" maxlength="60" autocomplete="off" enterkeyhint="done" value="${e(b)}"${h?"":" disabled"}></label>
        <button type="button" class="btn btn-primary" data-action="save-workspace"${h?"":' disabled aria-disabled="true"'}>Save name</button>
      </div>
      ${c?`<p class="hint mt8">${c}</p>`:'<p class="hint mt8">Shown in the top bar. Stored in this browser only.</p>'}
      ${o("workspace")}
    </section>
    <section class="panel" aria-label="Default region">
      <div class="panel-head"><h2 class="section-title">Default region</h2><span class="pill pill-measured">${e(y)}</span></div>
      <p class="hint">Sets the estimate region for Results and the Regions explorer. Clear the country to use the default provider routing split. You can also pick a region on the Regions map.</p>
      <div class="location-grid mt12">
        <label><span class="field-label">Country</span><select class="input" id="set-country" data-setting="region-country"${r?"":" disabled"}>${C}</select></label>
        ${g}
      </div>
      ${o("region")}
    </section>
    <section class="panel" aria-label="Units">
      <div class="panel-head"><h2 class="section-title">Units</h2><span class="pill pill-optional">Metric</span></div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Units</span><select class="input" id="set-units" disabled aria-disabled="true"><option value="metric">Metric: kWh, L, kg CO2</option></select></label>
      </div>
      <p class="hint mt8">Kleen uses metric units: energy in Wh or kWh, water in mL or L, CO2 in g or kg, picked by size.</p>
    </section>
    <section class="panel" aria-label="Export all data">
      <div class="panel-head"><h2 class="section-title">Export all data</h2><span class="pill ${T?"pill-measured":"pill-optional"}">${T?"Included":"Locked"}</span></div>
      <p class="hint">${P}</p>
      <p class="mt12"><button type="button" class="btn btn-secondary" data-action="export-all"${T?"":' disabled aria-disabled="true"'}>Export all data (JSON)</button></p>
      ${o("export")}
    </section>
    <section class="panel" aria-label="Clear browser data">
      <div class="panel-head"><h2 class="section-title">Clear browser data</h2><span class="pill pill-rejected">Cannot be undone</span></div>
      <p class="hint">Removes saved results, provider keys, manual rows, sign-in, plan, receipts, Inbox items and settings from this browser. The app then opens in a clean Free state. To remove one saved result, use Delete on the Dashboard.</p>
      ${j&&t.confirmClear?`<div class="confirm-row mt12"><p class="hint grow">Clear everything stored by Kleen in this browser?</p>${T?'<button type="button" class="btn btn-secondary" data-action="export-all">Export all data first (JSON)</button>':""}<button type="button" class="btn btn-danger" data-action="clear-confirm">Clear everything</button><button type="button" class="btn btn-secondary" data-action="clear-cancel">Cancel</button></div>`:`<p class="mt12"><button type="button" class="btn btn-danger" data-action="clear-ask"${j?"":' disabled aria-disabled="true"'}>Clear browser data</button></p>`}
      ${A?`<p class="hint mt8">${e(A)}</p>`:""}
    </section>
    <section class="panel" aria-label="Delete account">
      <div class="panel-head"><h2 class="section-title">Delete account</h2>${L?'<span class="pill pill-rejected">Cannot be undone</span>':'<span class="pill pill-optional">None</span>'}</div>
      ${L?`<p class="hint">Deletes the account for ${e(s.email||"this browser")} and every Kleen account key in this browser: plan, saved results, manual rows, provider keys, receipts, Inbox items, team list, onboarding, settings and Kleen Chat preview history. Your light or dark theme choice stays.</p>
          ${F?t.confirmDelete?'<div class="confirm-row mt12"><p class="hint grow">Delete this account and all Kleen account data in this browser? This cannot be undone.</p><button type="button" class="btn btn-danger" data-action="delete-account-confirm">Delete account and data</button><button type="button" class="btn btn-secondary" data-action="delete-account-cancel">Cancel</button></div>':'<p class="mt12"><button type="button" class="btn btn-danger" data-action="delete-account-ask">Delete account</button></p>':'<p class="hint mt8">Only an owner can delete the account.</p>'}`:'<p class="hint">No account is stored in this browser.</p>'}
    </section>
  </div>`}function Ms(t){let s=as(),a=s.items,d=ns(s),r=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Inbox</h1>
    <p class="lead">Notifications from real events in this app, newest first. Stored in this browser.</p>
  </div>`;if(!a.length)return`<div class="stack">
      ${r}
      <section class="panel empty-state" aria-label="No notifications">
        <h2 class="panel-title">No notifications yet.</h2>
        <p class="hint mt8">Sign in, save a result or change your plan and updates will show here.</p>
        <p class="mt16"><a class="btn btn-primary" href="#/">Open the calculator</a></p>
      </section>
    </div>`;let h=a.map(c=>{let l=!c.read,v="";c.action&&c.action.href?v=`<a class="linkbtn" href="${e(c.action.href)}" data-action="inbox-open-link" data-id="${e(c.id)}">${e(c.action.label)}</a>`:c.action&&c.action.action&&(v=`<button type="button" class="linkbtn" data-action="${e(c.action.action)}" data-id="${e(c.id)}">${e(c.action.label)}</button>`);let b=l?`<button type="button" class="linkbtn" data-action="inbox-read" data-id="${e(c.id)}">Mark read</button>`:'<span class="inbox-read-state">Read</span>';return`<li class="inbox-item${l?" is-unread":""}">
      <span class="inbox-ico" aria-hidden="true">${os(c.kind)}</span>
      <div class="inbox-main">
        <div class="inbox-top">
          <h3 class="inbox-title">${e(c.title)}</h3>
          ${l?'<span class="inbox-unread"><span class="inbox-dot" aria-hidden="true"></span>Unread</span>':""}
        </div>
        <p class="inbox-text">${e(c.text)}</p>
        <div class="inbox-meta">
          <time datetime="${e(c.at)}">${e(ls(c.at))}</time>
          <span class="inbox-actions">${v}${b}</span>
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
      ${t&&t.inboxNote?`<p class="hint inbox-note" role="status">${e(t.inboxNote)}</p>`:""}
      <ul class="inbox-list" role="list">${h}</ul>
    </section>
  </div>`}export{Me as CARBON_PORTFOLIOS,Ds as lockPanel,As as viewBilling,Es as viewCarbon,Ps as viewCheckout,Rs as viewDashboard,Ms as viewInbox,Os as viewIntegrations,Ls as viewSettings,Is as viewTeam};
