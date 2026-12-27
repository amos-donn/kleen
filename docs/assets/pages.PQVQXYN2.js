import{a as H,b as ya,d as lt,e as ea,f as ga}from"./chunk.WODD53F7.js";import{a as ot}from"./chunk.FLQ2JNXD.js";import{b as at,h as tt,i as st,j as et,k as it}from"./chunk.HYPPWANK.js";import"./chunk.3BHV7IKO.js";import{A as z,B as Za,D as ta,E as za,G as ha,H as sa,J as $a,M as Qa,N as va,O as Xa,a as Fa,b as Z,c as L,d as Ha,l as Ka,m as V,n as Va,o as qa,p as Ya,q as Aa,r as ma,s as ba,t as ca,u as ua,v as Ga,w as _a,x as Ja,y as Ma,z as q}from"./chunk.H3WZRWCF.js";import"./chunk.4Q5HE5QJ.js";import{d as nt,f as Ua}from"./chunk.4C2DYMQE.js";import{a,b as J,d as T,g as aa,h as Wa,i as Ia,j as Q,k as Ba,l as ia,p as Pa}from"./chunk.7UU5SSWB.js";import{a as _,b as ja}from"./chunk.RRHUPC23.js";var ct=864e5;function X(s){if(!s)return"";let t=new Date(s);return Number.isNaN(t.getTime())?"":t.toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric"})}function rt(s){let t=String(s||"");if(!t)return"";let n=new Date(t.length===10?t+"T00:00:00Z":t);return Number.isNaN(n.getTime())?t.slice(0,10):n.toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"})}function ra(s,t="Not published"){let n=String(s??"").trim();return!n||/^Missing:/i.test(n)?t:n}function j(s,t){return`<div class="kv"><span class="k">${a(s)}</span><span class="v">${t}</span></div>`}function gt(s,t,n,d=""){let c=z(s,t);return c?`<section class="panel lock-box" aria-label="${a(n)} locked">
    <div class="lock-head"><h2 class="section-title">${a(n)}</h2><span class="pill pill-optional">Locked</span></div>
    ${d?`<p class="hint mt8">${a(d)}</p>`:""}
    <p class="lock-line mt8">${a(c.text)}</p>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${a(c.ctaLabel||"See plans")}</a></p>
  </section>`:""}function fa(s){let t=q(s);return t?`<section class="panel role-banner" aria-label="Role limits"><p class="hint">${a(t)}</p></section>`:""}function ka(s,t,n,d){let c=T(n,t);return`<div class="stat">
    <div class="stat-head"><span class="stat-name">${a(s)}</span><span class="pill pill-estimated">Estimated</span></div>
    <div class="stat-big">${c.mid}</div>
    <div class="stat-range">Range ${c.range}</div>
    ${d?`<div class="stat-src">${d}</div>`:""}
  </div>`}async function ft(s,t,n){let d=V(t),c=Ba(),$=sa(),r=ta(t,$),i=s.dash||{preset:"30d",trend:"day"},u=ia(c,-29),h=c;if(i.preset==="7d")u=ia(c,-6);else if(i.preset==="all")u="0000-01-01";else if(i.preset==="custom"){if(u=Pa(i.from)?i.from:ia(c,-29),h=Pa(i.to)?i.to:c,u>h){let e=u;u=h,h=e}h>c&&(h=c)}let g=!1;if(d.historyDays){let e=Za(t);u<e&&(u=e,g=!0)}let S=Qa(r,u,h),p=$a(S),D=S.length-p.length,f=va(p),C=i.trend==="week"?"week":"day",y=Xa(p,C),O=$.length-r.length,E=g||O>0,P=`<div class="period-row">
    <div class="seg" role="group" aria-label="Dashboard period">
      <button type="button" data-action="dash-period" data-value="7d" aria-pressed="${i.preset==="7d"}">7 days</button>
      <button type="button" data-action="dash-period" data-value="30d" aria-pressed="${i.preset==="30d"}">30 days</button>
      <button type="button" data-action="dash-period" data-value="all" aria-pressed="${i.preset==="all"}">All</button>
      <button type="button" data-action="dash-period" data-value="custom" aria-pressed="${i.preset==="custom"}">Custom</button>
    </div>
    <div class="seg" role="group" aria-label="Trend by">
      <button type="button" data-action="dash-trend" data-value="day" aria-pressed="${C==="day"}">By day</button>
      <button type="button" data-action="dash-trend" data-value="week" aria-pressed="${C==="week"}">By week</button>
    </div>
    ${i.preset==="custom"?`<div class="custom-dates">
      <label><span class="field-label">From</span><input class="input" type="date" id="dash-from" data-dash-date="from" value="${a(i.from||ia(c,-29))}" max="${c}"></label>
      <label><span class="field-label">To</span><input class="input" type="date" id="dash-to" data-dash-date="to" value="${a(i.to||c)}" max="${c}"></label>
    </div>`:""}
  </div>`,W=S.length===0?"":` Showing ${S.length} of ${$.length} saved ${$.length===1?"result":"results"}${d.historyDays?` from ${a(u)} to ${a(h)}`:""}.`,I=E?`<section class="panel lock-box" aria-label="Plan history limits">
        <p class="hint">${d.historyDays?`Free keeps ${d.historyDays} days of history and ${d.maxSavedResults} saved results.`:""}${W} <a href="#/billing">See plans</a></p>
      </section>`:"",A=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Dashboard</h1>
    <p class="lead">Usage from saved results${S.length?` (${a(u)} to ${a(h)})`:""}.</p>
  </div>`,M=new Date().getMonth()===11?`<section class="panel wrapped-card" aria-label="Wrapped">
        <div class="panel-head"><h2 class="section-title">Your ${new Date().getFullYear()} wrapped</h2><span class="pill pill-optional">December</span></div>
        <p class="hint">Your year in saved results.</p>
        <p class="mt12"><a class="btn btn-primary" href="#/wrapped/${new Date().getFullYear()}" data-focus="open-wrapped">Open Wrapped ${new Date().getFullYear()}</a></p>
      </section>`:"";if(r.length===0){let e=$.length>0,w=e?`${$.length} saved ${$.length===1?"result":"results"} outside your plan limits.${d.historyDays?` Free keeps the newest ${d.maxSavedResults} from the last ${d.historyDays} days.`:""}`:"",x=e?`${w}${s.savedNote?` ${s.savedNote}`:""}`:s.savedNote||"",k=e?`<section class="panel empty-state" aria-label="Saved results outside plan limits">
          <h2 class="panel-title">No saved results to show.</h2>
          <p class="hint mt8">${a(x)}</p>
          <p class="mt16"><a class="btn btn-primary" href="#/billing">See plans</a></p>
        </section>`:`<section class="panel empty-state" aria-label="No saved results">
          <h2 class="panel-title">No saved results yet.</h2>
          ${x?`<p class="hint mt8" role="status">${a(x)}</p>`:""}
          <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
        </section>`,B=(await ot(n,{title:"Example estimate"})).replace(/<div class="stat-big">([^<]+)<\/div>/g,(G,F)=>{let K=F.lastIndexOf(" ");return K<0?G:`<div class="stat-big"><span class="example-num">${F.slice(0,K)}</span> <span class="stat-unit">${F.slice(K+1)}</span></div>`});return`<div class="stack">
      ${A}
      ${k}
      ${B}
      ${M}
    </div>`}if(S.length===0)return`<div class="stack">
      ${A}
      <section aria-label="Dashboard period">${P}</section>
      ${I}
      <section class="panel empty-state" aria-label="No saved results in period">
        <h2 class="panel-title">No saved results in this period.</h2>
        <p class="hint mt8">${r.length} saved ${r.length===1?"result":"results"} in total.</p>
        <p class="mt16"><button type="button" class="btn btn-primary" data-action="dash-period" data-value="all">Show all saved results</button></p>
      </section>
      ${M}
    </div>`;let o=f.totals,v=`<section class="panel" aria-label="Totals for the chosen period">
    <div class="panel-head"><h2 class="section-title">Totals</h2><span class="pill pill-measured">${o.count} counted</span></div>
    <div class="stats">
      ${ka("Energy","energy",o.energy,"")}
      ${ka("Water","water",o.water,"")}
      ${ka("CO2","co2",o.co2,"")}
    </div>
    <p class="hint mt12">Counted: ${aa(o.tokens.total)} tokens (in ${aa(o.tokens.in)}, out ${aa(o.tokens.out)})${o.requests!=null?`, ${Wa(o.requests)} measured requests`:""}.${D>0?` ${D} overlapping ${D===1?"result counts":"results count"} once.`:""} <a class="inline-link" href="${_("/kleen/mockup/method/")}">Method</a></p>
  </section>`,R=Math.max(...y.map(e=>e.energy.mid),0),xa=y.map(e=>{let w=T(e.energy,"energy"),x=R>0?Math.max(3,Math.round(e.energy.mid/R*100)):3,k=C==="week"?`Week of ${e.key}`:e.key;return`<span class="bar" style="height:${x}%" title="${a(`${k}: ${w.mid}, range ${w.range}, ${e.count} saved`)}"></span>`}).join(""),Sa=y.map(e=>{let w=T(e.energy,"energy"),x=T(e.water,"water"),k=T(e.co2,"co2"),Y=C==="week"?`Week of ${e.key}`:e.key;return`<tr>
      <td class="num stack-lead-a" data-label="${C==="week"?"Week starting":"Day"}">${a(Y)}</td>
      <td class="r num stack-pair" data-label="Saved"><span class="stack-val">${e.count}</span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${w.mid}<span class="range">${w.rangeNum} ${w.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${x.mid}<span class="range">${x.rangeNum} ${x.unit}</span></span></td>
      <td class="r num stack-lead-b" data-label="CO2">${k.mid}<span class="range">${k.rangeNum} ${k.unit}</span></td>
    </tr>`}).join(""),Na=`<section class="panel" aria-label="Trend">
    <div class="panel-head"><h2 class="section-title">Trend by ${C}</h2><span class="pill pill-estimated">Estimated</span></div>
    <div class="bar-scroll" aria-hidden="true"><div class="bars">${xa}</div></div>
    <div class="table-wrap stack-wrap mt12">
      <table class="table stack-table">
        <caption class="sr-only">Saved results trend by ${C}</caption>
        <thead><tr><th scope="col">${C==="week"?"Week starting":"Day"}</th><th scope="col" class="r">Saved</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${Sa}</tbody>
      </table>
    </div>
  </section>`,da=f.models.slice(0,5).map(e=>{let w=T(e.energy,"energy"),x=T(e.water,"water"),k=T(e.co2,"co2");return`<tr>
      <td class="stack-lead-a" data-label="Model"><span class="model-name">${a(Ua(e.model))}</span><span class="sub">${a(nt(e.provider))}</span></td>
      <td class="r num stack-pair" data-label="Tokens"><span class="stack-val">${aa(e.tokens)}<span class="range">${Ia(e.share)} of tokens</span></span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${w.mid}<span class="range">${w.rangeNum} ${w.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${x.mid}<span class="range">${x.rangeNum} ${x.unit}</span></span></td>
      <td class="r num stack-lead-b" data-label="CO2">${k.mid}<span class="range">${k.rangeNum} ${k.unit}</span></td>
    </tr>`}).join(""),Ca=`<section class="panel" aria-label="Top models">
    <div class="panel-head"><h2 class="section-title">Top models</h2><span class="pill pill-estimated">Estimated</span></div>
    ${f.models.length===0?'<p class="hint">No model rows in these saved results.</p>':`<div class="table-wrap stack-wrap">
      <table class="table stack-table">
        <caption class="sr-only">Top models by energy use</caption>
        <thead><tr><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${da}</tbody>
      </table>
    </div>`}
  </section>`,Da=f.regions.slice(0,5).map(e=>{let w=T(e.energy,"energy"),x=T(e.water,"water"),k=T(e.co2,"co2");return`<tr>
      <td class="stack-lead-a" data-label="Data center"><span class="model-name">${a(e.name)}</span><span class="sub">${a(e.operator)} · ${a(e.region||e.country)}</span></td>
      <td class="r num stack-pair" data-label="Token share"><span class="stack-val">${Ia(e.share)}<span class="range">of tokens</span></span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${w.mid}<span class="range">${w.rangeNum} ${w.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${x.mid}<span class="range">${x.rangeNum} ${x.unit}</span></span></td>
      <td class="r num stack-lead-b" data-label="CO2">${k.mid}<span class="range">${k.rangeNum} ${k.unit}</span></td>
    </tr>`}).join(""),Ra=`<section class="panel" aria-label="Top regions">
    <div class="panel-head"><h2 class="section-title">Top regions</h2><span class="pill pill-estimated">Likely</span></div>
    ${f.regions.length===0?'<p class="hint">No region rows in these saved results.</p>':`<div class="table-wrap stack-wrap">
      <table class="table stack-table">
        <caption class="sr-only">Top data centers by energy use</caption>
        <thead><tr><th scope="col">Data center</th><th scope="col" class="r">Token share</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${Da}</tbody>
      </table>
    </div>`}
  </section>`,pa=S.map(e=>{let w=e.result&&e.result.region,x=w&&w.mode==="selected"?` · Region ${a(w.name||w.code)}`:"",k=e.result&&e.result.routing||e.routing||null,Y=k&&k.pair?k.pair:"",B=k&&k.line?k.line:"",G=Y?`Period ${a(e.range.from)} to ${a(e.range.to)} · ${a(Y)}`:`Period ${a(e.range.from)} to ${a(e.range.to)}${x}`,F=T(e.energy,"energy"),K=T(e.water,"water"),la=T(e.co2,"co2"),Ta=(e.models||[]).map(oa=>Ua(oa)).join(", ")||"Unknown model",Oa=s.confirmDeleteId===e.id?`<tr class="confirm-row stack-confirm">
      <td colspan="7" class="stack-span">
        <div class="confirm-row-in">
          <p class="hint grow">Delete this saved result (${a(e.range.from)} to ${a(e.range.to)})? This cannot be undone.</p>
          <div class="row-actions">
            ${ma(t,"exports")?`<button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="json" data-id="${a(e.id)}">Export first (JSON)</button><button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="csv" data-id="${a(e.id)}">Export first (CSV)</button>`:""}
            <button type="button" class="btn btn-danger btn-sm" data-action="delete-saved-confirm" data-id="${a(e.id)}">Delete</button>
            <button type="button" class="btn btn-secondary btn-sm" data-action="delete-saved-cancel">Cancel</button>
          </div>
        </div>
      </td>
    </tr>`:"";return`<tr>
      <td class="num stack-lead-a" data-label="Saved">${a(e.day||String(e.savedAt).slice(0,10))}</td>
      <td class="stack-pair" data-label="Model"><span class="stack-val"><span class="model-name">${a(Ta)}</span><span class="sub" data-saved-pair="${a(Y)}">${G}</span>${B?`<span class="sub" data-saved-routing="${a(B)}">${a(B)}</span>`:""}</span></td>
      <td class="r num stack-pair" data-label="Tokens"><span class="stack-val">${aa(e.tokens&&e.tokens.total||0)}</span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${F.mid}<span class="range">${F.rangeNum} ${F.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${K.mid}<span class="range">${K.rangeNum} ${K.unit}</span></span></td>
      <td class="r num stack-lead-b" data-label="CO2">${la.mid}<span class="range">${la.rangeNum} ${la.unit}</span></td>
      <td class="r stack-action"><div class="row-actions"><button type="button" class="btn btn-secondary btn-sm" data-action="open-saved" data-id="${a(e.id)}">Open</button><button type="button" class="btn btn-quiet btn-sm" data-action="delete-saved-ask" data-id="${a(e.id)}">Delete</button></div></td>
    </tr>${Oa}`}).join(""),na=`<section class="panel" aria-label="Saved results">
    <div class="panel-head"><h2 class="section-title">Saved results</h2><span class="pill pill-measured">${S.length}</span></div>
    ${s.savedNote?`<p class="hint mt8" role="status">${a(s.savedNote)}</p>`:""}
    <div class="table-wrap stack-wrap mt12">
      <table class="table stack-table saved-table">
        <caption class="sr-only">Saved results</caption>
        <thead><tr><th scope="col">Saved</th><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
        <tbody>${pa}</tbody>
      </table>
    </div>
  </section>`;return`<div class="stack">
    ${A}
    <section aria-label="Dashboard period">${P}</section>
    ${I}
    ${v}
    ${Na}
    <div class="dash-cols">
      ${Ca}
      ${Ra}
    </div>
    ${na}
    ${M}
  </div>`}async function kt(s,t){let n=s.integrations&&s.integrations.apps||{},d=s.fields||{},c=[{id:"slack",name:"Slack",label:"Channel",def:"#ai-footprint",opts:[["daily","Daily summary"],["weekly","Weekly summary"]]},{id:"sheets",name:"Google Sheets",label:"Spreadsheet",def:"AI footprint",opts:[["save","On save"],["daily","Daily"]]},{id:"webhook",name:"Webhook",label:"Endpoint URL",def:"https://hooks.myteam.dev/kleen",opts:[["save","On save"],["daily","Daily"]]}],$=s.intTestSaved||{};return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
      <h1>Integrations</h1>
      <p class="lead">Slack, Google Sheets and webhook settings.</p>
    </div>
    <div class="int-list">${c.map(i=>{let u=n[i.id],h=!!(u&&u.connected),g=d[`int-${i.id}-target`],S=h?u.target:g!==void 0?g:i.def,p=h?u.when||i.opts[0][0]:d[`int-${i.id}-when`]||i.opts[0][0],D=s.integrationSaved&&s.integrationSaved.app===i.id?s.integrationsNote:"";return`<section class="int-row" aria-label="${a(i.name)}" data-status="${h?"saved":"not saved"}">
        <div class="int-id">
          <h2 class="int-name">${a(i.name)}</h2><span class="int-state">${h?"Saved":"Not saved"}</span>
        </div>
        <div class="int-form">
          <label><span class="field-label">${a(i.label)}</span><input class="input" id="int-${i.id}-target" type="${i.id==="webhook"?"url":"text"}" inputmode="${i.id==="webhook"?"url":"text"}" enterkeyhint="done" value="${a(S)}" autocomplete="off"${h?" disabled":""}></label>
          <label><span class="field-label">When</span><select class="input" id="int-${i.id}-when"${h?" disabled":""}>${i.opts.map(([f,C])=>`<option value="${f}"${p===f?" selected":""}>${C}</option>`).join("")}</select></label>
        </div>
        <div class="int-act">
          <p class="row-actions">${h?`<button type="button" class="btn btn-secondary btn-sm${$[i.id]?" btn-wrap":""}" data-action="int-test" data-id="${i.id}">${$[i.id]?"Saved to Inbox":"Save test to Inbox"}</button><button type="button" class="btn btn-quiet btn-sm" data-action="int-disconnect" data-id="${i.id}">Remove</button>`:`<button type="button" class="btn btn-primary btn-sm" data-action="int-connect" data-id="${i.id}">Save in browser</button>`}</p>
          ${D?`<p class="hint mt8" data-int-result role="status">${a(D)}</p>`:""}
        </div>
      </section>`}).join("")}</div>
  </div>`}var wa=[["value","Value",12],["impactLite","Impact Lite",16],["impact","Impact",20]];async function wt(s,t){let{default:n}=await import("./ledger-payments.YKKQE7UK.js"),d=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Carbon</p>
    <h1>Carbon</h1>
    <p class="lead">Estimate credits from saved results.</p>
  </div>`,c=ta(t,sa()),$=$a(c),i=va($).totals,u=T(i.co2,"co2"),h=i.co2.mid/1e6,g=i.co2.low/1e6,S=i.co2.high/1e6,p=o=>J(o,3),D=i.count===0?`<section class="panel empty-state" aria-label="No saved usage">
        <h2 class="panel-title">No saved results yet.</h2>
        <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
      </section>`:`<section class="panel" aria-label="Saved usage">
        <div class="panel-head"><h2 class="section-title">CO2 from saved results</h2><span class="pill pill-estimated">Estimated</span></div>
        <div class="stats stats-2">
          <div class="stat">
            <div class="stat-head"><span class="stat-name">CO2 from saved results</span></div>
            <div class="stat-big">${u.mid}</div>
            <div class="stat-range">Range ${u.range}</div>
          </div>
          <div class="stat">
            <div class="stat-head"><span class="stat-name">Credits to pay it off</span><span class="pill pill-optional">1 credit = 1,000 kg CO2</span></div>
            <div class="stat-big">${p(h)} ${Math.abs(h-1)<5e-4?"credit":"credits"}</div>
            <div class="stat-range">Range ${p(g)} – ${p(S)} credits</div>
          </div>
        </div>
      </section>`,f=ya().filter(o=>o.kind==="credit"),C=f.reduce((o,v)=>o+(Number(v.tonnes)||0),0),y=f.reduce((o,v)=>o+(Number(v.amountUsd)||0),0),O=s.fields||{},E=O["cr-portfolio"]||"value",P=O["cr-tonnes"]!==void 0?O["cr-tonnes"]:"1",W=wa.find(o=>o[0]===E)||wa[0],I=Number(P)>0?Number(P)*W[2]:0,A=f.map(o=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${a(ea(o))}</td>
      <td class="stack-pair" data-label="Order"><span class="stack-val"><span class="model-name">${a(o.id)}</span><span class="sub">${a(o.portfolioName||o.portfolio)}</span></span></td>
      <td class="r num stack-lead-b" data-label="CO2">${a(J(Number(o.tonnes)||0,3))} t</td>
      <td class="r num stack-pair" data-label="Amount"><span class="stack-val">${a(Q(Number(o.amountUsd)||0))}</span></td>
      <td class="stack-pair" data-label="Reference"><span class="stack-val">${a(o.referenceId||H)}</span></td>
      <td class="stack-pair" data-label="Project"><span class="stack-val">${a(o.projectName||H)}</span></td>
      <td class="stack-pair" data-label="Registry"><span class="stack-val">${a(o.registryName||H)}</span></td>
      <td class="stack-pair" data-label="Retirement date"><span class="stack-val">${a(o.retirementDate||H)}</span></td>
      <td class="r stack-action"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${a(o.id)}">Download receipt</button></td>
    </tr>`).join(""),M=n.filter(o=>o.status==="paid").map(o=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${a(rt(o.ts))}</td>
      <td class="stack-pair" data-label="Batch"><span class="stack-val"><span class="model-name">${a(o.id)}</span><span class="sub">${a(o.portfolioName||o.portfolio)}</span></span></td>
      <td class="r num stack-lead-b" data-label="CO2">${a(Number(o.paidOffKg||o.kg||0).toLocaleString("en-US",{maximumFractionDigits:4}))} kg</td>
      <td class="stack-pair" data-label="Reference"><span class="stack-val">${a(ra(o.referenceId))}</span></td>
      <td class="stack-pair" data-label="Project"><span class="stack-val">${a(ra(o.projectName))}</span></td>
      <td class="stack-pair" data-label="Registry"><span class="stack-val">${a(ra(o.registryName))}</span></td>
      <td class="stack-pair" data-label="Retirement date"><span class="stack-val">${a(ra(o.retirementDate,"Not published"))}</span></td>
    </tr>`).join("");return`<div class="stack">
    ${d}
    ${D}
    <div class="dash-cols">
      <section class="panel" aria-label="Test order">
        <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-optional">1 credit = 1 tonne CO2</span></div>
        <div class="int-form">
          <label><span class="field-label">Portfolio</span><select class="input" id="cr-portfolio" data-field="cr-portfolio">${wa.map(([o,v,R])=>`<option value="${o}"${E===o?" selected":""}>${v} · $${R} per tonne</option>`).join("")}</select></label>
          <label><span class="field-label">Tonnes of CO2</span><input class="input mono" id="cr-tonnes" data-field="cr-tonnes" type="number" inputmode="decimal" enterkeyhint="done" autocomplete="off" min="0.01" step="0.01" value="${a(P)}"></label>
        </div>
        <p class="hint mt8">Test total: <strong class="mono" id="cr-total">${a(Q(I))}</strong></p>
        <p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="credits-buy">Start test order</button></p>
        ${s.creditsNote?`<p class="hint mt8" role="status">${a(s.creditsNote)}</p>`:""}
      </section>
      <section class="panel" aria-label="Test receipts">
        <div class="panel-head"><h2 class="section-title">Test receipts</h2><span class="pill pill-measured">${f.length}</span></div>
        ${f.length===0?'<p class="hint">No test orders yet.</p>':`<p class="hint">Test tonnes: <strong class="mono">${a(J(C,3))} t</strong> · ${a(Q(y))}.</p><div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Carbon credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">CO2</th><th scope="col" class="r">Amount</th><th scope="col">Reference</th><th scope="col">Project</th><th scope="col">Registry</th><th scope="col">Retirement date</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${A}</tbody></table></div>`}
      </section>
    </div>
    <section class="panel" aria-label="Carbon ledger">
      <div class="panel-head"><h2 class="section-title">Public ledger retired batches</h2><span class="pill pill-measured">${n.filter(o=>o.status==="paid").length} paid</span></div>
      ${M?`<div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Public ledger retired batches</caption><thead><tr><th scope="col">Date</th><th scope="col">Batch</th><th scope="col" class="r">CO2</th><th scope="col">Reference</th><th scope="col">Project</th><th scope="col">Registry</th><th scope="col">Retirement date</th></tr></thead><tbody>${M}</tbody></table></div>`:""}
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="${_("/kleen/ledger/")}">View the public ledger</a></p>
    </section>
  </div>`}function xt(s,t){let n=t&&Array.isArray(t.members)?t.members:[];return[{id:"self",email:s.email||"Account",role:s.role,status:"active",self:!0},...n]}function St(s,t){let n=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Team</h1>
    <p class="lead">Members, roles and seats in this workspace.</p>
  </div>`;if(!ma(t,"teamDashboard"))return`<div class="stack">${n}
      <section class="panel lock-box" aria-label="Team is on Business">
        <div class="lock-head"><h2 class="section-title">Team is on Business</h2><span class="pill pill-optional">Locked</span></div>
        <p class="lock-line mt8">Team list, roles and ${L.business.seats} seats.</p>
        <p class="hint mt8">You are on ${a(V(t).name)}.</p>
        <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">See Business plans</a></p>
      </section>
    </div>`;let d=V(t),c=xt(t,s.team),$=ha(t,s.team),r=d.seats,i=typeof r=="number"&&$>=r,u=c[0],h=_a(t),g=Ja(t)&&ca(t),S=c.map(y=>{let O=!!y.self,E;return O||!h?E=`<span class="role-tag">${a(Ma(y.role))}</span>`:E=`<select class="input input-sm" data-role-for="${a(y.id)}" aria-label="Role for ${a(y.email)}">
        <option value="owner" ${y.role==="owner"?"selected":""}>Owner</option>
        <option value="member" ${y.role==="member"?"selected":""}>Member</option>
        <option value="viewer" ${y.role==="viewer"?"selected":""}>Viewer</option>
      </select>`,`<tr>
      <td class="stack-lead-a" data-label="Person"><span class="model-name">${a(y.email)}</span>${O?'<span class="sub">You</span>':""}</td>
      <td class="stack-lead-b" data-label="Role">${E}</td>
      <td class="stack-pair" data-label="Status"><span class="stack-val"><span class="pill ${y.status==="active"?"pill-connected":"pill-off"}">${y.status==="active"?"Active":"In team list"}</span></span></td>
      <td class="r stack-action">${!O&&h?`<button type="button" class="btn btn-quiet btn-sm" data-action="team-remove" data-id="${a(y.id)}" aria-label="Remove ${a(y.email)}">Remove</button>`:""}</td>
    </tr>`}).join(""),p=typeof r=="number"?`${$} of ${r} included ${r===1?"seat":"seats"} used.`:`${$} ${$===1?"seat":"seats"} used. Seats for ${a(d.name)} are set by custom terms.`,D=s.fields||{},f=D["team-role-select"]==="viewer"?"viewer":"member",C=ca(t)?g?`<div class="invite-grid">
          <label><span class="field-label">Email</span><input class="input" id="team-email" data-field="team-email" type="email" inputmode="email" enterkeyhint="send" autocomplete="off" placeholder="name@company.com" value="${a(D["team-email"]||"")}"></label>
          <label><span class="field-label">Role</span><select class="input" id="team-role-select" data-field="team-role-select">
            <option value="member" ${f==="member"?"selected":""}>Member</option>
            <option value="viewer" ${f==="viewer"?"selected":""}>Viewer</option>
          </select></label>
          <div class="invite-act"><button type="button" class="btn btn-primary" data-action="team-invite"${i?' disabled aria-disabled="true"':""}>Add to team list</button></div>
        </div>
        ${i?`<p class="hint mt8">All included seats are in use.${typeof d.seats=="number"?" More seats are available on Enterprise.":""}</p>`:""}`:`<p class="hint">${a(q(t)||"Only owners and members can invite.")}</p>`:`<p class="hint">${a(q(t))}</p>`;return`<div class="stack">
    ${n}
    ${fa(t)}
    <section class="panel" aria-label="Seats">
      <div class="panel-head"><h2 class="section-title">Seats</h2><span class="pill pill-measured">${a(d.name)}</span></div>
      <p class="hint">${p}</p>
      <div class="meter mt12" role="img" aria-label="${$} of ${typeof r=="number"?r:"custom"} seats used">
        <div class="meter-track"><span class="meter-fill" style="width:${typeof r=="number"?Math.min(100,Math.round($/r*100)):$>0?100:0}%"></span></div>
        <div class="meter-meta"><span>${$} used</span><span>${typeof r=="number"?`${r} included`:"Custom terms"}</span></div>
      </div>
    </section>
    <section class="panel" aria-label="View as role">
      <div class="panel-head"><h2 class="section-title">Your role</h2></div>
      <div class="period-row mt12">
        <div class="seg" role="group" aria-label="View as role">
          ${["owner","member","viewer"].map(y=>`<button type="button" data-action="set-role" data-role="${y}" aria-pressed="${t.role===y}">${Ma(y)}</button>`).join("")}
        </div>
      </div>
      ${q(t)?`<p class="hint mt8">${a(q(t))}</p>`:""}
    </section>
    <section class="panel" aria-label="Members">
      <div class="panel-head"><h2 class="section-title">Members</h2><span class="pill pill-measured">${c.length}</span></div>
      <div class="table-wrap stack-wrap">
        <table class="table stack-table team-table">
          <caption class="sr-only">Team members</caption>
          <thead><tr><th scope="col">Email</th><th scope="col">Role</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
          <tbody>${S}</tbody>
        </table>
      </div>
      ${s.teamMemberNote?`<p class="hint mt8" role="status">${a(s.teamMemberNote)}</p>`:""}
    </section>
    <section class="panel" aria-label="Invite">
      <div class="panel-head"><h2 class="section-title">Add to team list</h2><span class="pill pill-optional">Team list</span></div>
      <div class="mt12">${C}</div>
      ${s.teamInviteNote?`<p class="hint mt8" role="status">${a(s.teamInviteNote)}</p>`:""}
    </section>
  </div>`}function Nt(s,t){let n=V(t),d=Va(t),c=Ka(t),$=sa(),r=ta(t,$).length,i=Object.keys(s.keys||{}).filter(l=>s.keys[l]).length,u=ha(t,s.team),h=Ga(t),g=qa(t),S=Ya(t),p=t.plan==="trial"?g?`<section class="panel lock-box" aria-label="Trial ended"><p class="hint">Trial ended ${a(Aa(t))}. You are on Free.</p></section>`:`<section class="panel trial-panel" aria-label="Trial countdown"><p class="hint"><strong class="k-inline">Trial:</strong> ${S} ${S===1?"day":"days"} left, ends ${a(Aa(t))}.</p></section>`:"",D=l=>ja(l,"/kleen/#/billing"),f=c==="personal"||c==="business",C=!!t.canceled,y=t.renewalAt||(t.purchasedAt?t.purchasedAt+30*ct:null),O=t.accessEnds||y,E=X(O),P=X(y),W=Z.indexOf(c),I=c==="business"?"personal":c==="personal"||c==="trial"?"free":"",A=Z.map(l=>{let m=L[l],b=c===l,N="";return b?N="":l==="trial"?N=c==="free"?t.signedIn?'<button type="button" class="btn btn-secondary btn-sm" data-action="start-trial">Start 14 day trial</button>':`<a class="btn btn-secondary btn-sm" href="${D("Trial")}">Start 14 day trial</a>`:'<button type="button" class="btn btn-secondary btn-sm" disabled aria-disabled="true" title="Trial is available on Free">Start 14 day trial</button>':l==="personal"?N=c==="business"?'<button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="personal">Downgrade to Personal</button>':'<button type="button" class="btn btn-secondary btn-sm" data-action="checkout-plan" data-plan="personal">Choose Personal</button>':l==="business"?N='<button type="button" class="btn btn-secondary btn-sm" data-action="checkout-plan" data-plan="business">Choose Business</button>':l==="free"?N=t.signedIn&&W>Z.indexOf("free")?'<button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="free">Switch to Free</button>':"":N=`<a class="btn btn-secondary btn-sm" href="${_("/kleen/contact/")}">Contact Kleen</a>`,`<div class="plan-card${b?" is-current":""}" role="group" aria-label="${a(m.name)} plan${b?", current plan":""}">
      <span class="plan-top"><span class="plan-name">${a(m.name)}</span></span>
      <span class="plan-who">${a(m.who)}</span>
      <span class="plan-price">${a(m.price)}</span>
      <div class="plan-act">${b?'<span class="plan-current">Current</span>':N}</div>
    </div>`}).join(""),M=t.signedIn&&t.role!=="owner"?q(t)||"Only an owner can change the plan.":"";function o(l,m,b=null){let N=typeof b=="number";return`<div class="usage-row${N?" has-meter":""}">
      <div class="usage-top">
        <span class="usage-name">${a(l)}</span>
        ${N?`<span class="usage-meter" aria-hidden="true"><span style="width:${b}%"></span></span>`:""}
        <span class="usage-val num">${a(m)}</span>
      </div>
    </div>`}let v=n.maxSavedResults,R=typeof v=="number",xa=R&&v>0?Math.min(100,Math.round(r/v*100)):null,Sa=R?`${r} / ${v}`:`${r} / Unlimited`,Na=n.historyDays?`${n.historyDays} days`:"Full history",da=typeof n.seats=="number",Ca=n.teamDashboard&&da&&n.seats>0?Math.min(100,Math.round(u/n.seats*100)):null,Da=n.teamDashboard?da?`${u} / ${n.seats}`:`${u} / Custom seats`:"Locked",Ra=n.apiKeys?`${i} connected`:"Locked",pa=n.apiKeys?"":a(z(t,"apiKeys").text),na=ba(t),e=n.exports?"":na?`Last export available until ${a(X(t.exportGraceUntil))}.`:a(z(t,"exports").text),w=n.exports?"On":na?"Last export only":"Locked",x=[pa?`<p class="hint"><strong class="k-inline">Provider keys:</strong> ${pa}</p>`:"",e?`<p class="hint"><strong class="k-inline">Exports:</strong> ${e}</p>`:""].join(""),k=`<section class="panel" aria-label="Usage against plan limits">
    <div class="panel-head"><h2 class="section-title">Usage against plan limits</h2></div>
    <div class="usage-list">
      ${o("Saved results",Sa,xa)}
      ${o("History kept",Na)}
      ${o("Seats in team list",Da,Ca)}
      ${o("Provider keys",Ra)}
      ${o("Exports",w)}
    </div>
    ${x?`<div class="usage-notes">${x}</div>`:""}
  </section>`,Y='<svg class="cmp-mark" role="img" aria-label="Yes" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',B='<svg class="cmp-mark is-no" role="img" aria-label="No" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 6l12 12M18 6l-12 12"/></svg>',G=l=>l?Y:B,F=[["Who it is for",l=>a(l.who)],["Price",l=>a(l.price)],["Account",l=>a(l.account)],["Enter tokens by hand",()=>G(!0)],["Provider keys",l=>G(l.apiKeys)],["History kept",l=>a(l.historyDays?`${l.historyDays} days`:"Full")],["Saved results",l=>a(l.maxSavedResults?String(l.maxSavedResults):"Unlimited")],["Exports (JSON and CSV)",l=>G(l.exports)],["API and SDK",()=>B],["Integrations",()=>B],["Carbon credit purchase",()=>B],["Seats in team list",l=>a(l.teamDashboard?typeof l.seats=="number"?l.id==="business"?`${l.seats} seats included`:String(l.seats):"Custom seats":"No team list")],["Team workspace and dashboard",l=>G(l.teamDashboard)]],K=Z.map(l=>{let m=L[l],b=l===c;return`<div class="mp-row${b?" is-current":""}">
      <div class="mp-head"><span class="mp-name">${a(m.name)}${b?'<span class="mp-cur">Current</span>':""}</span><span class="mp-price">${a(m.price)}</span></div>
      ${F.filter(([N])=>N!=="Price").map(([N,U])=>`<div class="mp-field"><span class="mp-label">${a(N)}</span><span class="mp-val">${U(m)}</span></div>`).join("")}
    </div>`}).join(""),la=`<section class="panel" aria-label="Plan matrix">
    <div class="panel-head"><h2 class="section-title">Compare plans</h2><span class="pill pill-optional">Prices</span></div>
    <div class="table-wrap matrix-wrap">
      <table class="table matrix-table">
        <caption class="sr-only">Compare plans</caption>
        <thead><tr><th scope="col">Feature</th>${Z.map(l=>`<th scope="col" class="${l===c?"is-current":""}">${a(L[l].name)}${l===c?'<span class="sub">Current</span>':""}</th>`).join("")}</tr></thead>
        <tbody>
          ${F.map(([l,m])=>`<tr><th scope="row">${a(l)}</th>${Z.map(b=>`<td class="${b===c?"is-current":""}" data-plan="${a(L[b].name)}">${m(L[b])}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
      <div class="matrix-phones" aria-hidden="true">${K}</div>
    </div>
  </section>`,Ta=l=>{let m=n,b=L[l];if(!b)return"";let N=Ea=>Ea?"On":"Locked",U=[];return m.price!==b.price&&U.push(["Price",`${m.price} -> ${b.price}`]),m.historyDays!==b.historyDays&&U.push(["History kept",`${m.historyDays?`${m.historyDays} days`:"Full"} -> ${b.historyDays?`${b.historyDays} days`:"Full"}`]),U.push(["Saved results",`${typeof m.maxSavedResults=="number"?m.maxSavedResults:"Unlimited"} -> ${typeof b.maxSavedResults=="number"?b.maxSavedResults:"Unlimited"}`]),m.exports!==b.exports&&U.push(["Exports (JSON and CSV)",`${N(m.exports)} -> ${N(b.exports)}`]),m.apiKeys!==b.apiKeys&&U.push(["Provider keys",`${N(m.apiKeys)} -> ${N(b.apiKeys)}`]),m.teamDashboard!==b.teamDashboard&&U.push(["Team workspace and dashboard",`${N(m.teamDashboard)} -> ${N(b.teamDashboard)}`]),m.seats!==b.seats&&U.push(["Seats",`${typeof m.seats=="number"?m.seats:"Custom"} -> ${typeof b.seats=="number"?b.seats:"Custom"}`]),m.support!==b.support&&U.push(["Support",`${m.support} -> ${b.support}`]),U.map(([Ea,yt])=>`<tr><th scope="row">${a(Ea)}</th><td>${a(yt)}</td></tr>`).join("")},Oa=s.downgrade&&L[s.downgrade]&&s.downgrade!==c&&Z.indexOf(s.downgrade)<W?(()=>{let l=L[s.downgrade],m=!l.exports&&n.exports?"Last export stays available for 30 days.":"";return`<section class="panel lock-box" aria-label="Downgrade preview">
      <div class="lock-head"><h2 class="section-title">Downgrade to ${a(l.name)}?</h2><span class="pill pill-optional">Before you confirm</span></div>
      <p class="hint mt8">What changes:</p>
      <div class="table-wrap mt12" tabindex="0" role="region" aria-label="Downgrade changes">
        <table class="table"><caption class="sr-only">Plan changes after downgrade</caption><thead><tr><th scope="col">Feature</th><th scope="col">Now -> After</th></tr></thead><tbody>${Ta(s.downgrade)}</tbody></table>
      </div>
      <p class="hint mt8">${m}${m?" Older or over-limit data stays hidden.":""}</p>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="downgrade-confirm" data-plan="${a(s.downgrade)}">Confirm downgrade to ${a(l.name)}</button>
        <button type="button" class="btn btn-secondary" data-action="downgrade-cancel">Keep ${a(n.name)}</button>
      </div>
    </section>`})():"",oa=ya(),pt=oa.map(l=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${a(ea(l))}</td>
      <td class="stack-pair" data-label="Order"><span class="stack-val"><span class="model-name">${a(l.id)}</span><span class="sub">${a(l.title)}</span></span></td>
      <td class="r num stack-lead-b" data-label="Amount">${a(ga(l.amountUsd))}</td>
      <td class="r stack-action"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${a(l.id)}">Download receipt</button></td>
    </tr>`).join(""),mt=`<section class="panel" aria-label="Receipts">
    <div class="panel-head"><h2 class="section-title">Receipts</h2><span class="pill pill-measured">${oa.length}</span></div>
    ${oa.length===0?'<p class="hint mt8">No receipts yet.</p>':`<div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Plan and credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">Amount</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${pt}</tbody></table></div>`}
  </section>`,La=it(),bt=na?`<section class="panel" aria-label="Last export">
    <div class="panel-head"><h2 class="section-title">Last export</h2><span class="pill pill-optional">30 day access</span></div>
    <p class="hint">Available until ${a(X(t.exportGraceUntil))}.</p>
    ${La?`<p class="hint mt8">${a(La.name)} · saved ${a(String(La.at||"").slice(0,10))}</p><p class="mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="export-last">Download last export</button></p>`:'<p class="hint mt8">No export file saved before the downgrade.</p>'}
  </section>`:"",ut=t.signedIn?`<p class="hint mt8">Signed in as ${a(t.email||"Account")}.</p>`:t.email?`<p class="hint mt8">Signed out. ${a(t.email)}. <a href="${Ha}">Sign in</a></p>`:'<p class="hint mt8">Browser only. No account yet.</p>',ht=f?`<div class="mt12">
    ${C?`<p class="hint"><strong class="k-inline">Renewal canceled.</strong> ${a(n.name)} stays active until ${a(E)}.</p>
         <p class="mt8"><button type="button" class="btn btn-secondary btn-sm" data-action="resume-renewal">Resume renewal</button></p>`:`<p class="hint"><strong class="k-inline">Renewal:</strong> ${P?a(P):"not set"}.</p>`}
    <div class="row-actions mt12">
      ${C?"":'<button type="button" class="btn btn-secondary btn-sm" data-action="cancel-renewal">Cancel renewal</button>'}
      ${I?`<button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="${a(I)}">Downgrade to ${a(L[I].name)}</button>`:""}
    </div>
  </div>`:c==="trial"&&I?'<div class="row-actions mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="free">Downgrade to Free</button></div>':"",$t=`<section class="panel" aria-label="Kleen Chat preview">
    <div class="panel-head"><h2 class="section-title">Kleen Chat</h2><span class="pill pill-optional">Preview</span></div>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="${(l=>_(`/signin?plan=${encodeURIComponent(l)}&return=${encodeURIComponent(_("/kleen/mockup/chat/"))}`))("Chat Plus")}">Open Kleen Chat</a></p>
  </section>`,vt=`${n.price}.`;return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Billing</h1>
      <p class="lead">Current plan, usage and limits.</p>
    </div>
    ${p}
    <section class="panel" aria-label="Current plan">
      <div class="panel-head"><h2 class="section-title">Current plan</h2><span class="pill pill-measured">${a(n.name)}</span></div>
      <p class="hint"><strong class="k-inline">${a(n.name)}</strong> · ${a(vt)}</p>
      ${ut}
      ${ht}
      ${Oa}
    </section>
    ${bt}
    ${mt}
    <section class="panel" aria-label="Change plan">
      <div class="panel-head"><h2 class="section-title">Change plan</h2></div>
      ${M?`<p class="hint">${a(M)}</p>`:""}
      <div class="plan-grid mt12">${A}</div>
    </section>
    ${k}
    ${$t}
    ${la}
  </div>`}function Ct(s,t){let n=s.checkout;if(!n)return'<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Checkout</h1></div><section class="panel"><p class="hint">No checkout is open.</p><p class="mt12"><a class="btn btn-primary" href="#/billing">Go to Billing</a></p></section></div>';if(n.receiptId){let p=lt(n.receiptId);if(p){let D=Number(p.tonnes)||0,f=p.kind==="credit"?`${J(D,3)} ${Math.abs(D-1)<5e-4?"tonne":"tonnes"} of CO2 test order (not retired)`:`${L[p.plan||"personal"]?L[p.plan||"personal"].name:"Kleen"} plan test order`;return`<div class="stack">
        <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Test receipt</h1><p class="lead">${a(p.id)}</p></div>
        <section class="panel" aria-label="Test receipt" data-receipt="${a(p.id)}">
          <div class="panel-head"><h2 class="section-title">${a(p.title)}</h2><span class="pill pill-measured">${a(p.id)}</span></div>
          <div class="mt12">
            ${j("Order number",a(p.id))}
            ${j("Test amount",a(ga(p.amountUsd)))}
            ${j("Date",a(ea(p)))}
            ${j("Item",a(f))}
            ${j("Status","Test order")}
            ${p.kind==="credit"?`${j("Reference",a(p.referenceId||H))}${j("Project",a(p.projectName||H))}${j("Registry",a(p.registryName||H))}${j("Retirement date",a(p.retirementDate||H))}`:""}
            ${p.cardLast4?j("Card",`test card ending ${a(p.cardLast4)}`):""}
          </div>
          <div class="row-actions mt12">
            <button type="button" class="btn btn-primary" data-action="download-receipt" data-id="${a(p.id)}">Download receipt</button>
            <a class="btn btn-secondary" href="#/billing">Go to Billing</a>
            ${p.kind==="credit"?'<a class="btn btn-secondary" href="#/carbon">Go to Carbon</a>':""}
          </div>
        </section>
      </div>`}}let d=n.kind==="credit",c=d?null:L[n.plan]||L.personal,$=d?Number(n.amountUsd)||0:Fa[n.plan]||0,r=d?`${J(Number(n.tonnes)||0,3)} t CO2 test order`:`${c.name} test order`,i=Number(n.tonnes)||0,u=d?`${n.portfolioName||"Carbon"} portfolio · ${J(i,3)} ${Math.abs(i-1)<5e-4?"tonne":"tonnes"} of CO2 at $${n.pricePerTonne} per tonne.`:`$${$} per month for the ${c.name} plan.`,h=s.fields||{},g=s.checkoutError?`<p class="key-status error mt8" role="alert">${a(s.checkoutError)}${s.checkoutOffline?' <button type="button" class="btn btn-secondary btn-sm" data-action="checkout-confirm">Retry</button>':""}</p>`:"",S=d?"#/carbon":"#/billing";return`<div class="stack checkout">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Checkout</p>
      <h1>Test checkout</h1>
      <p class="lead">${a(u)}</p>
    </div>
    <section class="panel" aria-label="Test order summary">
      <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-measured">${a(r)}</span></div>
      <p class="hint mt8">Test total <strong class="mono">${a(Q($))}</strong></p>
    </section>
    <section class="panel" aria-label="Card details">
      <div class="panel-head"><h2 class="section-title">Card</h2></div>
      <p class="hint">Test card: 4242 4242 4242 4242, any future date, any 3 digits.</p>
      <div class="int-form mt12">
        <label><span class="field-label">Name on card</span><input class="input" id="co-name" data-field="co-name" type="text" autocomplete="off" value="${a(h["co-name"]||"")}"></label>
        <label><span class="field-label">Card number</span><input class="input mono" id="co-card" data-field="co-card" type="text" inputmode="numeric" autocomplete="off" placeholder="4242 4242 4242 4242" value="${a(h["co-card"]||"")}"></label>
        <label><span class="field-label">Expiry</span><input class="input mono" id="co-exp" data-field="co-exp" type="text" inputmode="numeric" autocomplete="off" placeholder="MM/YY" maxlength="5" value="${a(h["co-exp"]||"")}"></label>
        <label><span class="field-label">CVC</span><input class="input mono" id="co-cvc" data-field="co-cvc" type="text" inputmode="numeric" autocomplete="off" placeholder="123" maxlength="4" value="${a(h["co-cvc"]||"")}"></label>
      </div>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="checkout-confirm">Confirm test order · ${a(Q($))}</button>
        <button type="button" class="btn btn-secondary" data-action="checkout-cancel">Cancel</button>
      </div>
      ${s.checkoutError?g:""}
    </section>
  </div>`}function Dt(s,t){let n=V(t),d=ua(t),c=ca(t),$=n.workspace&&d&&c,r=n.workspace?d?"":"Only an owner can rename the workspace.":`${a(z(t,"workspace").text)} <a href="#/billing">See plans</a>`,i=za(t),u=s.fields||{},h=u["ws-name"]!==void 0?u["ws-name"]:i,g=s.location||{},S=new Map;for(let v of s.areas||[])v.kind!=="anchor"&&v.countryCode&&v.country&&S.set(v.countryCode,v.country);let p=[...S.entries()].sort((v,R)=>v[1].localeCompare(R[1])),D='<option value="">No country selected</option>'+p.map(([v,R])=>`<option value="${a(v)}" ${g.country===v?"selected":""}>${a(R)}</option>`).join(""),f="";if(g.country){let v=(s.areas||[]).filter(R=>R.countryCode===g.country&&R.kind!=="anchor");v.length&&(f=`<label><span class="field-label">Area</span><select class="input" id="set-area" data-setting="region-area">
        <option value="">Default area for this country</option>
        ${v.map(R=>`<option value="${a(R.id)}" ${g.area===R.id?"selected":""}>${a(R.site)}</option>`).join("")}
      </select></label>`)}let C=g.country?p.find(([v])=>v===g.country)?.[1]||g.country:"",y=g.place||g.area&&(s.areas||[]).find(v=>v.id===g.area)?.site||C||"Not set",O=n.exports,E=ba(t),P=O?"JSON. Saved keys are left out.":`${a(z(t,"exports").text)}${E?` Last export available until ${a(X(t.exportGraceUntil))}.`:""} <a href="#/billing">${E?"Open Billing":"See plans"}</a>`,W=ua(t)&&c,I=W?"":"Only an owner can clear browser data.",A=!!(t.email||t.name||t.plan!=="free"||t.chatPlan),M=A&&ua(t)&&c,o=v=>s.settingsNote&&s.noteAt===v?`<p class="hint mt8" role="status">${a(s.settingsNote)}</p>`:"";return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Settings</h1>
      <p class="lead">Workspace, region, units and stored data.</p>
    </div>
    ${fa(t)}
    <section class="panel" aria-label="Tour">
      <div class="panel-head"><h2 class="section-title">Tour</h2><span class="pill pill-optional">4 steps</span></div>
      <p class="hint">Name, region, first estimate and connections.</p>
      <p class="mt12"><button type="button" class="btn btn-secondary" id="show-tour-btn" data-action="show-tour">Show the tour</button></p>
    </section>
    <section class="panel" aria-label="Workspace">
      <div class="panel-head"><h2 class="section-title">Workspace</h2><span class="pill pill-optional">${a(n.name)}</span></div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Workspace name</span><input class="input" id="ws-input" data-field="ws-name" type="text" maxlength="60" autocomplete="off" enterkeyhint="done" value="${a(h)}"${$?"":" disabled"}></label>
        <button type="button" class="btn btn-primary" data-action="save-workspace"${$?"":' disabled aria-disabled="true"'}>Save name</button>
      </div>
      ${r?`<p class="hint mt8">${r}</p>`:'<p class="hint mt8">Shown in the top bar.</p>'}
      ${o("workspace")}
    </section>
    <section class="panel" aria-label="Default region">
      <div class="panel-head"><h2 class="section-title">Default region</h2><span class="pill ${y==="Not set"?"pill-optional":"pill-measured"}">${a(y)}</span></div>
      <p class="hint">Sets the region for Results and Regions.</p>
      <div class="location-grid mt12">
        <label><span class="field-label">Country</span><select class="input" id="set-country" data-setting="region-country"${c?"":" disabled"}>${D}</select></label>
        ${f}
      </div>
      ${o("region")}
    </section>
    <section class="panel" aria-label="Units">
      <div class="panel-head"><h2 class="section-title">Display units</h2><span class="pill pill-optional">Metric</span></div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Units</span><select class="input" id="set-units" disabled aria-disabled="true"><option value="metric">Metric: kWh, L, kg CO2</option></select></label>
      </div>
      <p class="hint mt8">Wh or kWh, mL or L, g or kg.</p>
    </section>
    <section class="panel" aria-label="Export all data">
      <div class="panel-head"><h2 class="section-title">Export all data</h2><span class="pill ${O?"pill-measured":"pill-optional"}">${O?"Included":"Locked"}</span></div>
      <p class="hint">${P}</p>
      <p class="mt12"><button type="button" class="btn btn-secondary" data-action="export-all"${O?"":' disabled aria-disabled="true"'}>Export all data (JSON)</button></p>
      ${o("export")}
    </section>
    <section class="panel" aria-label="Clear browser data">
      <div class="panel-head"><h2 class="section-title">Clear browser data</h2><span class="pill pill-rejected">Cannot be undone</span></div>
      <p class="hint">Removes saved results, keys, plan, receipts, Inbox items and settings. Opens in a clean Free state.</p>
      ${W&&s.confirmClear?`<div class="confirm-row mt12"><p class="hint grow">Clear everything stored by Kleen in this browser?</p>${O?'<button type="button" class="btn btn-secondary" data-action="export-all">Export all data first (JSON)</button>':""}<button type="button" class="btn btn-danger" data-action="clear-confirm">Clear everything</button><button type="button" class="btn btn-secondary" data-action="clear-cancel">Cancel</button></div>`:`<p class="mt12"><button type="button" class="btn btn-danger" data-action="clear-ask"${W?"":' disabled aria-disabled="true"'}>Clear browser data</button></p>`}
      ${I?`<p class="hint mt8">${a(I)}</p>`:""}
    </section>
    <section class="panel" aria-label="Delete account">
      <div class="panel-head"><h2 class="section-title">Delete account</h2>${A?'<span class="pill pill-rejected">Cannot be undone</span>':'<span class="pill pill-optional">None</span>'}</div>
      ${A?`<p class="hint">Deletes ${a(t.email||"this account")} and all Kleen data in this browser. Theme choice stays.</p>
          ${M?s.confirmDelete?'<div class="confirm-row mt12"><p class="hint grow">Delete this account and all Kleen account data in this browser? This cannot be undone.</p><button type="button" class="btn btn-danger" data-action="delete-account-confirm">Delete account and data</button><button type="button" class="btn btn-secondary" data-action="delete-account-cancel">Cancel</button></div>':'<p class="mt12"><button type="button" class="btn btn-danger" data-action="delete-account-ask">Delete account</button></p>':'<p class="hint mt8">Only an owner can delete the account.</p>'}`:'<p class="hint">No account is stored in this browser.</p>'}
    </section>
  </div>`}function Rt(s){let t=at(),n=t.items,d=tt(t),c=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Inbox</h1>
    <p class="lead">App notifications, newest first.</p>
  </div>`;if(!n.length)return`<div class="stack">
      ${c}
      <section class="panel empty-state" aria-label="No notifications">
        <h2 class="panel-title">No notifications yet.</h2>
        <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
      </section>
    </div>`;let $=n.map(r=>{let i=!r.read,u="";r.action&&r.action.href?u=`<a class="linkbtn" href="${a(r.action.href)}" data-action="inbox-open-link" data-id="${a(r.id)}">${a(r.action.label)}</a>`:r.action&&r.action.action&&(u=`<button type="button" class="linkbtn" data-action="${a(r.action.action)}" data-id="${a(r.id)}">${a(r.action.label)}</button>`);let h=i?`<button type="button" class="linkbtn" data-action="inbox-read" data-id="${a(r.id)}">Mark read</button>`:'<span class="inbox-read-state">Read</span>';return`<li class="inbox-item${i?" is-unread":""}">
      <span class="inbox-ico" aria-hidden="true">${st(r.kind)}</span>
      <div class="inbox-main">
        <div class="inbox-top">
          <h3 class="inbox-title">${a(r.title)}</h3>
          ${i?'<span class="inbox-unread"><span class="inbox-dot" aria-hidden="true"></span>Unread</span>':""}
        </div>
        <p class="inbox-text">${a(r.text)}</p>
        <div class="inbox-meta">
          <time datetime="${a(r.at)}">${a(et(r.at))}</time>
          <span class="inbox-actions">${u}${h}</span>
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
      ${s&&s.inboxNote?`<p class="hint inbox-note" role="status">${a(s.inboxNote)}</p>`:""}
      <ul class="inbox-list" role="list">${$}</ul>
    </section>
  </div>`}export{wa as CARBON_PORTFOLIOS,gt as lockPanel,Nt as viewBilling,wt as viewCarbon,Ct as viewCheckout,ft as viewDashboard,Rt as viewInbox,kt as viewIntegrations,Dt as viewSettings,St as viewTeam};
