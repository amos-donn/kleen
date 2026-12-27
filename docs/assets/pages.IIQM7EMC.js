import{a as H,b as Ta,d as yt,e as ca,f as Oa}from"./chunk.WODD53F7.js";import{a as gt}from"./chunk.FLQ2JNXD.js";import{b as ut,c as bt,i as ht,j as $t,k as vt,l as ft}from"./chunk.AMSKKDDD.js";import"./chunk.3BHV7IKO.js";import{A as z,B as ct,D as ia,E as rt,G as Da,H as Q,J as Ca,M as dt,N as Ya,O as Ra,P as pt,a as Xa,b as J,c as O,d as at,l as tt,m as q,n as st,o as et,p as nt,q as Va,r as xa,s as Sa,t as $a,u as Na,v as lt,w as ot,x as it,y as qa,z as Y}from"./chunk.4Y5HRLVP.js";import"./chunk.4Q5HE5QJ.js";import{d as mt,f as Ga}from"./chunk.4C2DYMQE.js";import{a,b as Z,d as T,g as oa,h as za,i as Ka,j as sa,k as Qa,l as ea,p as wa}from"./chunk.7UU5SSWB.js";import{a as _,b as Ja}from"./chunk.RRHUPC23.js";var kt=864e5;function na(n){if(!n)return"";let e=new Date(n);return Number.isNaN(e.getTime())?"":e.toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric"})}function wt(n){let e=String(n||"");if(!e)return"";let c=new Date(e.length===10?e+"T00:00:00Z":e);return Number.isNaN(c.getTime())?e.slice(0,10):c.toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"})}function va(n,e="Not published"){let c=String(n??"").trim();return!c||/^Missing:/i.test(c)?e:c}function j(n,e){return`<div class="kv"><span class="k">${a(n)}</span><span class="v">${e}</span></div>`}function Dt(n,e,c,u=""){let r=z(n,e);return r?`<section class="panel lock-box" aria-label="${a(c)} locked">
    <div class="lock-head"><h2 class="section-title">${a(c)}</h2><span class="pill pill-optional">Locked</span></div>
    ${u?`<p class="hint mt8">${a(u)}</p>`:""}
    <p class="lock-line mt8">${a(r.text)}</p>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${a(r.ctaLabel||"See plans")}</a></p>
  </section>`:""}function La(n){let e=Y(n);return e?`<section class="panel role-banner" aria-label="Role limits"><p class="hint">${a(e)}</p></section>`:""}function Ea(n,e,c,u){let r=T(c,e);return`<div class="stat">
    <div class="stat-head"><span class="stat-name">${a(n)}</span><span class="pill pill-estimated">Estimated</span></div>
    <div class="stat-big"><span class="stat-num">${r.midNum}</span> <span class="stat-unit">${a(r.unit)}</span></div>
    <div class="stat-range">Range ${r.range}</div>
    ${u?`<div class="stat-src">${u}</div>`:""}
  </div>`}async function Ct(n,e,c){let u=q(e),r=Qa(),v=Q(),f=ia(e,v),l=n.dash||{preset:"30d",trend:"day"},h=ea(r,-29),b=r;if(l.preset==="7d")h=ea(r,-6);else if(l.preset==="all")h="0000-01-01";else if(l.preset==="custom"){if(h=wa(l.from)?l.from:ea(r,-29),b=wa(l.to)?l.to:r,h>b){let t=h;h=b,b=t}b>r&&(b=r)}let k=!1;if(u.historyDays){let t=ct(e);h<t&&(h=t,k=!0)}let S=dt(f,h,b),m=Ca(S),C=S.length-m.length,x=Ra(m),w=l.trend==="week"?"week":"day",y=pt(m,w),D=m.map(t=>t.day||String(t.savedAt||"").slice(0,10)).filter(wa).sort(),I=l.preset==="all"&&!k&&D.length?D[0]:h,B=v.length-f.length,W=k||B>0,M=`<div class="period-row">
    <div class="seg" role="group" aria-label="Dashboard period">
      <button type="button" data-action="dash-period" data-value="7d" aria-pressed="${l.preset==="7d"}">7 days</button>
      <button type="button" data-action="dash-period" data-value="30d" aria-pressed="${l.preset==="30d"}">30 days</button>
      <button type="button" data-action="dash-period" data-value="all" aria-pressed="${l.preset==="all"}">All</button>
      <button type="button" data-action="dash-period" data-value="custom" aria-pressed="${l.preset==="custom"}">Custom</button>
    </div>
    <div class="seg" role="group" aria-label="Trend by">
      <button type="button" data-action="dash-trend" data-value="day" aria-pressed="${w==="day"}">By day</button>
      <button type="button" data-action="dash-trend" data-value="week" aria-pressed="${w==="week"}">By week</button>
    </div>
    ${l.preset==="custom"?`<div class="custom-dates">
      <label><span class="field-label">From</span><input class="input" type="date" id="dash-from" data-dash-date="from" value="${a(l.from||ea(r,-29))}" max="${r}"></label>
      <label><span class="field-label">To</span><input class="input" type="date" id="dash-to" data-dash-date="to" value="${a(l.to||r)}" max="${r}"></label>
    </div>`:""}
  </div>`,K=S.length===0?"":` Showing ${S.length} of ${v.length} saved ${v.length===1?"result":"results"}${u.historyDays?` from ${a(h)} to ${a(b)}`:""}.`,F=W?`<section class="panel lock-box" aria-label="Plan history limits">
        <p class="hint">${u.historyDays?`Free keeps ${u.historyDays} days of history and ${u.maxSavedResults} saved results.`:""}${K} <a href="#/billing">See plans</a></p>
      </section>`:"",d=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Dashboard</h1>
    <p class="lead">Usage from saved results${S.length?` (${a(I)} to ${a(b)})`:""}.</p>
  </div>`,$=new Date().getMonth()===11?`<section class="panel wrapped-card" aria-label="Wrapped">
        <div class="panel-head"><h2 class="section-title">Wrapped ${new Date().getFullYear()}</h2><span class="pill pill-optional">December</span></div>
        <p class="hint">Your year in saved results.</p>
        <p class="mt12"><a class="btn btn-primary" href="#/wrapped/${new Date().getFullYear()}" data-focus="open-wrapped">Open Wrapped ${new Date().getFullYear()}</a></p>
      </section>`:"";if(f.length===0){let t=v.length>0,o=t?`${v.length} saved ${v.length===1?"result":"results"} outside your plan limits.${u.historyDays?` Free keeps the newest ${u.maxSavedResults} from the last ${u.historyDays} days.`:""}`:"",s=t?`${o}${n.savedNote?` ${n.savedNote}`:""}`:n.savedNote||"",i=t?`<section class="panel empty-state" aria-label="Saved results outside plan limits">
          <h2 class="panel-title">No saved results to show.</h2>
          <p class="hint mt8">${a(s)}</p>
          <p class="mt16"><a class="btn btn-primary" href="#/billing">See plans</a></p>
        </section>`:`<section class="panel empty-state" aria-label="No saved results">
          <h2 class="panel-title">No saved results yet.</h2>
          ${s?`<p class="hint mt8" role="status">${a(s)}</p>`:""}
          <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
        </section>`,g=(await gt(c,{title:"Example estimate"})).replace(/<div class="stat-big">([^<]+)<\/div>/g,(E,U)=>{let V=U.lastIndexOf(" ");return V<0?E:`<div class="stat-big"><span class="example-num">${U.slice(0,V)}</span> <span class="stat-unit">${U.slice(V+1)}</span></div>`});return`<div class="stack">
      ${d}
      ${i}
      ${g}
      ${$}
    </div>`}if(S.length===0)return`<div class="stack">
      ${d}
      <section aria-label="Dashboard period">${M}</section>
      ${F}
      <section class="panel empty-state" aria-label="No saved results in period">
        <h2 class="panel-title">No saved results in this period.</h2>
        <p class="hint mt8">${f.length} saved ${f.length===1?"result":"results"} in total.</p>
        <p class="mt16"><button type="button" class="btn btn-primary" data-action="dash-period" data-value="all">Show all saved results</button></p>
      </section>
      ${$}
    </div>`;let N=x.totals,Ma=`<section class="panel" aria-label="Totals for the chosen period">
    <div class="panel-head"><h2 class="section-title">Totals</h2><span class="pill pill-measured">${N.count} counted</span></div>
    <div class="stats">
      ${Ea("Energy","energy",N.energy,"")}
      ${Ea("Water","water",N.water,"")}
      ${Ea("CO2","co2",N.co2,"")}
    </div>
    <p class="hint mt12">Counted: ${oa(N.tokens.total)} tokens (in ${oa(N.tokens.in)}, out ${oa(N.tokens.out)})${N.requests!=null?`, ${za(N.requests)} measured requests`:""}.${C>0?` ${C} overlapping ${C===1?"result counts":"results count"} once.`:""} <a class="inline-link" href="${_("/kleen/mockup/method/")}">Method</a></p>
  </section>`,ya=Math.max(...y.map(t=>t.energy.mid),0),Pa=new Map(y.map(t=>[t.key,t])),la=h,ra=b;l.preset==="all"&&!k&&(la=D[0]||r,ra=r);let da=[];if(w==="week"){let t=Ya(la),o=Ya(ra),s=0;for(;t<=o&&s<3e3;)da.push(t),t=ea(t,7),s++}else{let t=la,o=0;for(;t<=ra&&o<4e3;)da.push(t),t=ea(t,1),o++}let R=da.map(t=>({key:t,bucket:Pa.get(t)||{key:t,count:0,energy:{low:0,mid:0,high:0}}})),X=t=>new Date(t+"T00:00:00Z"),pa=t=>{let o=X(t);return Number.isNaN(o.getTime())?t:o.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric",timeZone:"UTC"})},ga=t=>{let o=X(t);return Number.isNaN(o.getTime())?t:`Week of ${o.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric",timeZone:"UTC"})}`},G=t=>{let o=X(t);return Number.isNaN(o.getTime())?t:o.toLocaleDateString("en-US",{month:"short",day:"numeric",timeZone:"UTC"})},fa=t=>{let o=X(t);return Number.isNaN(o.getTime())?t:o.toLocaleDateString("en-US",{month:"short",timeZone:"UTC"})},P=R.length,ma=[];R.forEach((t,o)=>{t.bucket.count>0&&ma.push(o)});let aa=ma.length===1,L=new Set,A=new Map,ta=new Map,ua=new Set,ka=new Set(R.map(t=>t.key.slice(0,4))).size>1;if(w==="day"&&l.preset==="all"&&P>1){let t=[],o="";R.forEach((s,i)=>{let p=s.key.slice(0,7);p!==o&&(t.push(i),o=p)}),t.forEach((s,i)=>{L.add(s),A.set(s,fa(R[s].key)),ka&&(i===0||R[s].key.slice(5,7)==="01")&&ta.set(s,R[s].key.slice(0,4)),t.length>12&&i%2===1&&ua.add(s)})}else if(P<=8)R.forEach((t,o)=>{L.add(o),A.set(o,G(t.key))});else{let t=Math.min(6,P);for(let o=0;o<t;o++){let s=t>1?Math.round(o*(P-1)/(t-1)):0;L.add(s),A.set(s,G(R[s].key))}}if(P===1&&(L.add(0),A.set(0,G(R[0].key))),aa){let t=ma[0];if(P===1)L.add(0),A.set(0,G(R[0].key));else if(L.has(t))A.set(t,G(R[t].key));else{let o=-1,s=1/0;L.forEach(i=>{let p=Math.abs(i-t);p<s&&(s=p,o=i)}),o>=0&&s<=Math.max(2,Math.round(P/12))&&(L.delete(o),A.delete(o),ta.delete(o),ua.delete(o)),L.add(t),A.set(t,G(R[t].key))}ka&&ta.set(t,R[t].key.slice(0,4))}let _a=R.map(t=>{let o=t.bucket;if(!o||!o.count)return'<div class="trend-slot" aria-hidden="true"></div>';let s=T(o.energy,"energy"),i=ya>0?Math.max(2,Math.round(o.energy.mid/ya*100)):2,p=w==="week"?ga(t.key):pa(t.key),g=`${p}: ${s.mid} energy, range ${s.range}${o.count>1?`, ${o.count} saved results`:""}`;return`<div class="trend-slot"><button type="button" class="trend-bar" aria-label="${a(g)}"><span class="trend-tip"><span class="trend-tip-date">${a(p)}</span><span class="trend-tip-value">${a(s.mid)}</span></span><span class="trend-stack" style="height:${i}%">${aa?`<span class="trend-single-val">${a(s.mid)}</span>`:""}<span class="trend-fill"></span></span></button></div>`}).join(""),Aa=R.map((t,o)=>{let s=["trend-tick",o===0?"is-first":"",o===P-1?"is-last":"",ua.has(o)?"is-thin":""].filter(Boolean).join(" "),i=L.has(o),p=i?`<span class="trend-tick-main">${a(A.get(o)||"")}</span>`:"",g=i&&ta.has(o)?`<span class="trend-tick-yr">${a(ta.get(o))}</span>`:"";return`<span class="${s}">${p}${g}</span>`}).join(""),ba=y.map(t=>{let o=T(t.energy,"energy"),s=T(t.water,"water"),i=T(t.co2,"co2"),p=w==="week"?`Week of ${t.key}`:t.key;return`<tr>
      <td class="num stack-lead-a" data-label="${w==="week"?"Week starting":"Day"}">${a(p)}</td>
      <td class="r num stack-pair" data-label="Saved"><span class="stack-val">${t.count}</span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${o.mid}<span class="range">${o.rangeNum} ${o.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${s.mid}<span class="range">${s.rangeNum} ${s.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${i.mid}<span class="range">${i.rangeNum} ${i.unit}</span></span></td>
    </tr>`}).join(""),Ua=`<section class="panel trend-panel" aria-label="Trend">
    <div class="panel-head"><h2 class="section-title">Trend by ${w}</h2><span class="pill pill-estimated">Estimated</span></div>
    <div class="trend-chart" role="group" aria-label="Energy by ${w} chart">
      <span class="trend-hint" aria-hidden="true">Hover or focus a bar for the date and value.</span>
      <div class="trend-plot">
        <div class="trend-grid" style="--trend-cols:${P}">${_a}</div>
      </div>
      <div class="trend-axis" style="--trend-cols:${P}" aria-hidden="true">${Aa}</div>
    </div>
    <div class="table-wrap stack-wrap mt12">
      <table class="table stack-table">
        <caption class="sr-only">Saved results trend by ${w}</caption>
        <thead><tr><th scope="col">${w==="week"?"Week starting":"Day"}</th><th scope="col" class="r">Saved</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${ba}</tbody>
      </table>
    </div>
  </section>`,ja=x.models.slice(0,5).map(t=>{let o=T(t.energy,"energy"),s=T(t.water,"water"),i=T(t.co2,"co2");return`<tr>
      <td class="stack-lead-a" data-label="Model"><span class="model-name">${a(Ga(t.model))}</span><span class="sub">${a(mt(t.provider))}</span></td>
      <td class="r num stack-pair" data-label="Tokens"><span class="stack-val">${oa(t.tokens)}<span class="range">${Ka(t.share)} of tokens</span></span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${o.mid}<span class="range">${o.rangeNum} ${o.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${s.mid}<span class="range">${s.rangeNum} ${s.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${i.mid}<span class="range">${i.rangeNum} ${i.unit}</span></span></td>
    </tr>`}).join(""),ha=`<section class="panel" aria-label="Top models">
    <div class="panel-head"><h2 class="section-title">Top models</h2><span class="pill pill-estimated">Estimated</span></div>
    ${x.models.length===0?'<p class="hint">No model rows in these saved results.</p>':`<div class="table-wrap stack-wrap">
      <table class="table stack-table">
        <caption class="sr-only">Top models by energy use</caption>
        <thead><tr><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${ja}</tbody>
      </table>
    </div>`}
  </section>`,Ba=x.regions.slice(0,5).map(t=>{let o=T(t.energy,"energy"),s=T(t.water,"water"),i=T(t.co2,"co2");return`<tr>
      <td class="stack-lead-a" data-label="Data center"><span class="model-name">${a(t.name)}</span><span class="sub">${a(t.operator)} · ${a(t.region||t.country)}</span></td>
      <td class="r num stack-pair" data-label="Token share"><span class="stack-val">${Ka(t.share)}<span class="range">of tokens</span></span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${o.mid}<span class="range">${o.rangeNum} ${o.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${s.mid}<span class="range">${s.rangeNum} ${s.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${i.mid}<span class="range">${i.rangeNum} ${i.unit}</span></span></td>
    </tr>`}).join(""),Wa=`<section class="panel" aria-label="Top regions">
    <div class="panel-head"><h2 class="section-title">Top regions</h2><span class="pill pill-estimated">Likely</span></div>
    ${x.regions.length===0?'<p class="hint">No region rows in these saved results.</p>':`<div class="table-wrap stack-wrap">
      <table class="table stack-table">
        <caption class="sr-only">Top data centers by energy use</caption>
        <thead><tr><th scope="col">Data center</th><th scope="col" class="r">Token share</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${Ba}</tbody>
      </table>
    </div>`}
  </section>`,Fa=S.map(t=>{let o=t.result&&t.result.region,s=o&&o.mode==="selected"?` · Region ${a(o.name||o.code)}`:"",i=t.result&&t.result.routing||t.routing||null,p=i&&i.pair?i.pair:"",g=i&&i.line?i.line:"",E=p?`Period ${a(t.range.from)} to ${a(t.range.to)} · ${a(p)}`:`Period ${a(t.range.from)} to ${a(t.range.to)}${s}`,U=T(t.energy,"energy"),V=T(t.water,"water"),Ha=T(t.co2,"co2"),xt=(t.models||[]).map(Nt=>Ga(Nt)).join(", ")||"Unknown model",St=n.confirmDeleteId===t.id?`<tr class="confirm-row stack-confirm">
      <td colspan="7" class="stack-span">
        <div class="confirm-row-in">
          <p class="hint grow">Delete this saved result (${a(t.range.from)} to ${a(t.range.to)})? This cannot be undone.</p>
          <div class="row-actions">
            ${xa(e,"exports")?`<button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="json" data-id="${a(t.id)}">Export first (JSON)</button><button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="csv" data-id="${a(t.id)}">Export first (CSV)</button>`:""}
            <button type="button" class="btn btn-danger btn-sm" data-action="delete-saved-confirm" data-id="${a(t.id)}">Delete</button>
            <button type="button" class="btn btn-secondary btn-sm" data-action="delete-saved-cancel">Cancel</button>
          </div>
        </div>
      </td>
    </tr>`:"";return`<tr>
      <td class="num stack-lead-a" data-label="Saved">${a(t.day||String(t.savedAt).slice(0,10))}</td>
      <td class="stack-pair" data-label="Model"><span class="stack-val"><span class="model-name">${a(xt)}</span><span class="sub" data-saved-pair="${a(p)}">${E}</span>${g?`<span class="sub" data-saved-routing="${a(g)}">${a(g)}</span>`:""}</span></td>
      <td class="r num stack-pair" data-label="Tokens"><span class="stack-val">${oa(t.tokens&&t.tokens.total||0)}</span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${U.mid}<span class="range">${U.rangeNum} ${U.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${V.mid}<span class="range">${V.rangeNum} ${V.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${Ha.mid}<span class="range">${Ha.rangeNum} ${Ha.unit}</span></span></td>
      <td class="r stack-action"><div class="row-actions"><button type="button" class="btn btn-secondary btn-sm" data-action="open-saved" data-id="${a(t.id)}">Open</button><button type="button" class="btn btn-quiet btn-sm" data-action="delete-saved-ask" data-id="${a(t.id)}">Delete</button></div></td>
    </tr>${St}`}).join(""),Za=`<section class="panel" aria-label="Saved results">
    <div class="panel-head"><h2 class="section-title">Saved results</h2><span class="pill pill-measured">${S.length}</span></div>
    ${n.savedNote?`<p class="hint mt8" role="status">${a(n.savedNote)}</p>`:""}
    <div class="table-wrap stack-wrap mt12">
      <table class="table stack-table saved-table">
        <caption class="sr-only">Saved results</caption>
        <thead><tr><th scope="col">Saved</th><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
        <tbody>${Fa}</tbody>
      </table>
    </div>
  </section>`;return`<div class="stack">
    ${d}
    <section aria-label="Dashboard period">${M}</section>
    ${F}
    ${Ma}
    ${Ua}
    <div class="dash-cols">
      ${ha}
      ${Wa}
    </div>
    ${Za}
    ${$}
  </div>`}async function Rt(n,e){let c=n.integrations&&n.integrations.apps||{},u=n.fields||{},r=[{id:"slack",name:"Slack",label:"Channel",def:"#ai-footprint",opts:[["daily","Daily summary"],["weekly","Weekly summary"]]},{id:"sheets",name:"Google Sheets",label:"Spreadsheet",def:"AI footprint",opts:[["save","On save"],["daily","Daily"]]},{id:"webhook",name:"Webhook",label:"Endpoint URL",def:"https://hooks.myteam.dev/kleen",opts:[["save","On save"],["daily","Daily"]]}],v=n.intTestSaved||{};return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
      <h1>Integrations</h1>
      <p class="lead">Slack, Google Sheets and webhook settings.</p>
    </div>
    <div class="int-list">${r.map(l=>{let h=c[l.id],b=!!(h&&h.connected),k=b?"":String(u[`int-${l.id}-target`]||""),S=!b&&k.trim()!=="",m=b?h.target:k,C=b?h.when||l.opts[0][0]:u[`int-${l.id}-when`]||l.opts[0][0],x=n.integrationSaved&&n.integrationSaved.app===l.id?n.integrationsNote:"",w=b?"saved":S?"dirty":"not saved";return`<section class="int-row" aria-label="${a(l.name)}" data-status="${w}">
        <div class="int-id">
          <h2 class="int-name">${a(l.name)}</h2><span class="int-state">${b?"Saved":S?"Unsaved changes":"Not saved"}</span>
        </div>
        <div class="int-form">
          <label><span class="field-label">${a(l.label)}</span><input class="input" id="int-${l.id}-target" data-field="int-${l.id}-target" type="${l.id==="webhook"?"url":"text"}" inputmode="${l.id==="webhook"?"url":"text"}" enterkeyhint="done" value="${a(m)}" placeholder="${a(l.def)}" autocomplete="off"${b?" disabled":""}></label>
          <label><span class="field-label">When</span><select class="input" id="int-${l.id}-when" data-field="int-${l.id}-when"${b?" disabled":""}>${l.opts.map(([y,D])=>`<option value="${y}"${C===y?" selected":""}>${D}</option>`).join("")}</select></label>
        </div>
        <div class="int-act">
          <p class="row-actions">${b?`<button type="button" class="btn btn-secondary btn-sm${v[l.id]?" btn-wrap":""}" data-action="int-test" data-id="${l.id}">${v[l.id]?"Saved to Inbox":"Save test to Inbox"}</button><button type="button" class="btn btn-quiet btn-sm" data-action="int-disconnect" data-id="${l.id}">Remove</button>`:S?`<button type="button" class="btn btn-primary btn-sm" data-action="int-connect" data-id="${l.id}">Save in browser</button>`:`<button type="button" class="btn btn-quiet btn-sm" data-action="int-connect" data-id="${l.id}" disabled aria-disabled="true">Save in browser</button>`}</p>
          ${x?`<p class="hint mt8" data-int-result role="status">${a(x)}</p>`:""}
        </div>
      </section>`}).join("")}</div>
  </div>`}var Ia=[["value","Value",12],["impactLite","Impact Lite",16],["impact","Impact",20]];async function Tt(n,e){let{default:c}=await import("./ledger-payments.YKKQE7UK.js"),u=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Carbon</p>
    <h1>Carbon</h1>
    <p class="lead">Estimate credits from saved results.</p>
  </div>`,r=ia(e,Q()),v=Ca(r),l=Ra(v).totals,h=T(l.co2,"co2"),b=l.co2.mid/1e6,k=l.co2.low/1e6,S=l.co2.high/1e6,m=d=>Z(d,3),C=l.count===0?`<section class="panel empty-state" aria-label="No saved usage">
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
            <div class="stat-big">${m(b)} ${Math.abs(b-1)<5e-4?"credit":"credits"}</div>
            <div class="stat-range">Range ${m(k)} – ${m(S)} credits</div>
          </div>
        </div>
      </section>`,x=Ta().filter(d=>d.kind==="credit"),w=x.reduce((d,$)=>d+(Number($.tonnes)||0),0),y=x.reduce((d,$)=>d+(Number($.amountUsd)||0),0),D=n.fields||{},I=D["cr-portfolio"]||"value",B=D["cr-tonnes"]!==void 0?D["cr-tonnes"]:"1",W=Ia.find(d=>d[0]===I)||Ia[0],M=Number(B)>0?Number(B)*W[2]:0,K=x.map(d=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${a(ca(d))}</td>
      <td class="stack-pair" data-label="Order"><span class="stack-val"><span class="model-name">${a(d.id)}</span><span class="sub">${a(d.portfolioName||d.portfolio)}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${a(Z(Number(d.tonnes)||0,3))} t</span></td>
      <td class="r num stack-pair" data-label="Amount"><span class="stack-val">${a(sa(Number(d.amountUsd)||0))}</span></td>
      <td class="stack-pair" data-label="Reference"><span class="stack-val">${a(d.referenceId||H)}</span></td>
      <td class="stack-pair" data-label="Project"><span class="stack-val">${a(d.projectName||H)}</span></td>
      <td class="stack-pair" data-label="Registry"><span class="stack-val">${a(d.registryName||H)}</span></td>
      <td class="stack-pair" data-label="Retirement date"><span class="stack-val">${a(d.retirementDate||H)}</span></td>
      <td class="r stack-action"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${a(d.id)}">Download receipt</button></td>
    </tr>`).join(""),F=c.filter(d=>d.status==="paid").map(d=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${a(wt(d.ts))}</td>
      <td class="stack-pair" data-label="Batch"><span class="stack-val"><span class="model-name">${a(d.id)}</span><span class="sub">${a(d.portfolioName||d.portfolio)}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${a(Number(d.paidOffKg||d.kg||0).toLocaleString("en-US",{maximumFractionDigits:4}))} kg</span></td>
      <td class="stack-pair" data-label="Reference"><span class="stack-val">${a(va(d.referenceId))}</span></td>
      <td class="stack-pair" data-label="Project"><span class="stack-val">${a(va(d.projectName))}</span></td>
      <td class="stack-pair" data-label="Registry"><span class="stack-val">${a(va(d.registryName))}</span></td>
      <td class="stack-pair" data-label="Retirement date"><span class="stack-val">${a(va(d.retirementDate,"Not published"))}</span></td>
    </tr>`).join("");return`<div class="stack">
    ${u}
    ${C}
    <div class="dash-cols">
      <section class="panel" aria-label="Test order">
        <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-optional">1 credit = 1 tonne CO2</span></div>
        <div class="int-form">
          <label><span class="field-label">Portfolio</span><select class="input" id="cr-portfolio" data-field="cr-portfolio">${Ia.map(([d,$,N])=>`<option value="${d}"${I===d?" selected":""}>${$} · $${N} per tonne</option>`).join("")}</select></label>
          <label><span class="field-label">Tonnes of CO2</span><input class="input mono" id="cr-tonnes" data-field="cr-tonnes" type="number" inputmode="decimal" enterkeyhint="done" autocomplete="off" min="0.01" step="0.01" value="${a(B)}"></label>
        </div>
        <p class="hint mt8">Test total: <strong class="mono" id="cr-total">${a(sa(M))}</strong></p>
        <p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="credits-buy">Start test order</button></p>
        ${n.creditsNote?`<p class="hint mt8" role="status">${a(n.creditsNote)}</p>`:""}
      </section>
      <section class="panel" aria-label="Test receipts">
        <div class="panel-head"><h2 class="section-title">Test receipts</h2><span class="pill pill-measured">${x.length}</span></div>
        ${x.length===0?'<p class="hint">No test orders yet.</p>':`<p class="hint">Test tonnes: <strong class="mono">${a(Z(w,3))} t</strong> · ${a(sa(y))}.</p><div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Carbon credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">CO2</th><th scope="col" class="r">Amount</th><th scope="col">Reference</th><th scope="col">Project</th><th scope="col">Registry</th><th scope="col">Retirement date</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${K}</tbody></table></div>`}
      </section>
    </div>
    <section class="panel" aria-label="Carbon ledger">
      <div class="panel-head"><h2 class="section-title">Public ledger retired batches</h2><span class="pill pill-measured">${c.filter(d=>d.status==="paid").length} paid</span></div>
      ${F?`<div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Public ledger retired batches</caption><thead><tr><th scope="col">Date</th><th scope="col">Batch</th><th scope="col" class="r">CO2</th><th scope="col">Reference</th><th scope="col">Project</th><th scope="col">Registry</th><th scope="col">Retirement date</th></tr></thead><tbody>${F}</tbody></table></div>`:""}
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="${_("/kleen/ledger/")}">View the public ledger</a></p>
    </section>
  </div>`}function Ot(n,e){let c=e&&Array.isArray(e.members)?e.members:[];return[{id:"self",email:n.email||"Account",role:n.role,status:"active",self:!0},...c]}function Lt(n,e){let c=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Team</h1>
    <p class="lead">Members, roles and seats in this workspace.</p>
  </div>`;if(!xa(e,"teamDashboard"))return`<div class="stack">${c}
      <section class="panel lock-box" aria-label="Team is on Business">
        <div class="lock-head"><h2 class="section-title">Team is on Business</h2><span class="pill pill-optional">Locked</span></div>
        <p class="lock-line mt8">Team list, roles and ${O.business.seats} seats.</p>
        <p class="hint mt8">You are on ${a(q(e).name)}.</p>
        <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">See Business plans</a></p>
      </section>
    </div>`;let u=q(e),r=Ot(e,n.team),v=Da(e,n.team),f=u.seats,l=typeof f=="number"&&v>=f,h=r[0],b=ot(e),k=it(e)&&$a(e),S=r.map(y=>{let D=!!y.self,I;return D||!b?I=`<span class="role-tag">${a(qa(y.role))}</span>`:I=`<select class="input input-sm" data-role-for="${a(y.id)}" aria-label="Role for ${a(y.email)}">
        <option value="owner" ${y.role==="owner"?"selected":""}>Owner</option>
        <option value="member" ${y.role==="member"?"selected":""}>Member</option>
        <option value="viewer" ${y.role==="viewer"?"selected":""}>Viewer</option>
      </select>`,`<tr>
      <td class="stack-lead-a" data-label="Person"><span class="model-name">${a(y.email)}</span>${D?'<span class="sub">You</span>':""}</td>
      <td class="stack-pair" data-label="Role"><span class="stack-val">${I}</span></td>
      <td class="stack-pair" data-label="Status"><span class="stack-val"><span class="pill ${y.status==="active"?"pill-connected":"pill-off"}">${y.status==="active"?"Active":"In team list"}</span></span></td>
      <td class="r stack-action">${!D&&b?`<button type="button" class="btn btn-quiet btn-sm" data-action="team-remove" data-id="${a(y.id)}" aria-label="Remove ${a(y.email)}">Remove</button>`:""}</td>
    </tr>`}).join(""),m=typeof f=="number"?`${v} of ${f} included ${f===1?"seat":"seats"} used.`:`${v} ${v===1?"seat":"seats"} used. Seats for ${a(u.name)} are set by custom terms.`,C=n.fields||{},x=C["team-role-select"]==="viewer"?"viewer":"member",w=$a(e)?k?`<div class="invite-grid">
          <label><span class="field-label">Email</span><input class="input" id="team-email" data-field="team-email" type="email" inputmode="email" enterkeyhint="send" autocomplete="off" placeholder="name@company.com" value="${a(C["team-email"]||"")}"></label>
          <label><span class="field-label">Role</span><select class="input" id="team-role-select" data-field="team-role-select">
            <option value="member" ${x==="member"?"selected":""}>Member</option>
            <option value="viewer" ${x==="viewer"?"selected":""}>Viewer</option>
          </select></label>
          <div class="invite-act"><button type="button" class="btn btn-primary" data-action="team-invite"${l?' disabled aria-disabled="true"':""}>Add to team list</button></div>
        </div>
        ${l?`<p class="hint mt8">All included seats are in use.${typeof u.seats=="number"?" More seats are available on Enterprise.":""}</p>`:""}`:`<p class="hint">${a(Y(e)||"Only owners and members can invite.")}</p>`:`<p class="hint">${a(Y(e))}</p>`;return`<div class="stack">
    ${c}
    ${La(e)}
    <section class="panel" aria-label="Seats">
      <div class="panel-head"><h2 class="section-title">Seats</h2><span class="pill pill-measured">${a(u.name)}</span></div>
      <p class="hint">${m}</p>
      <div class="meter mt12" role="img" aria-label="${v} of ${typeof f=="number"?f:"custom"} seats used">
        <div class="meter-track"><span class="meter-fill" style="width:${typeof f=="number"?Math.min(100,Math.round(v/f*100)):v>0?100:0}%"></span></div>
        <div class="meter-meta"><span>${v} used</span><span>${typeof f=="number"?`${f} included`:"Custom terms"}</span></div>
      </div>
    </section>
    <section class="panel" aria-label="View as role">
      <div class="panel-head"><h2 class="section-title">Your role</h2></div>
      <div class="period-row mt12">
        <div class="seg" role="group" aria-label="View as role">
          ${["owner","member","viewer"].map(y=>`<button type="button" data-action="set-role" data-role="${y}" aria-pressed="${e.role===y}">${qa(y)}</button>`).join("")}
        </div>
      </div>
      ${Y(e)?`<p class="hint mt8">${a(Y(e))}</p>`:""}
    </section>
    <section class="panel" aria-label="Members">
      <div class="panel-head"><h2 class="section-title">Members</h2><span class="pill pill-measured">${r.length}</span></div>
      <div class="table-wrap stack-wrap">
        <table class="table stack-table team-table">
          <caption class="sr-only">Team members</caption>
          <thead><tr><th scope="col">Email</th><th scope="col">Role</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
          <tbody>${S}</tbody>
        </table>
      </div>
      ${n.teamMemberNote?`<p class="hint mt8" role="status">${a(n.teamMemberNote)}</p>`:""}
    </section>
    <section class="panel" aria-label="Invite">
      <div class="panel-head"><h2 class="section-title">Add to team list</h2><span class="pill pill-optional">Team list</span></div>
      <div class="mt12">${w}</div>
      ${n.teamInviteNote?`<p class="hint mt8" role="status">${a(n.teamInviteNote)}</p>`:""}
    </section>
  </div>`}function Et(n,e){let c=q(e),u=st(e),r=tt(e),v=Q(),f=ia(e,v).length,l=Object.keys(n.keys||{}).filter(s=>n.keys[s]).length,h=Da(e,n.team),b=lt(e),k=et(e),S=nt(e),m=e.plan==="trial"?k?`<section class="panel lock-box" aria-label="Trial ended"><p class="hint">Trial ended ${a(Va(e))}. You are on Free.</p></section>`:`<section class="panel trial-panel" aria-label="Trial countdown"><p class="hint"><strong class="k-inline">Trial:</strong> ${S} ${S===1?"day":"days"} left, ends ${a(Va(e))}.</p></section>`:"",C=s=>Ja(s,"/kleen/#/billing"),x=r==="personal"||r==="business",w=!!e.canceled,y=e.renewalAt||(e.purchasedAt?e.purchasedAt+30*kt:null),D=e.accessEnds||y,I=na(D),B=na(y),W=J.indexOf(r),M=r==="business"?"personal":r==="personal"||r==="trial"?"free":"",K=J.map(s=>{let i=O[s],p=r===s,g="";return p?g="":s==="trial"?g=r==="free"?e.signedIn?'<button type="button" class="btn btn-secondary btn-sm" data-action="start-trial">Start 14 day trial</button>':`<a class="btn btn-secondary btn-sm" href="${C("Trial")}">Start 14 day trial</a>`:'<button type="button" class="btn btn-secondary btn-sm" disabled aria-disabled="true" title="Trial is available on Free">Start 14 day trial</button>':s==="personal"?g=r==="business"?'<button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="personal">Downgrade to Personal</button>':'<button type="button" class="btn btn-secondary btn-sm" data-action="checkout-plan" data-plan="personal">Choose Personal</button>':s==="business"?g='<button type="button" class="btn btn-secondary btn-sm" data-action="checkout-plan" data-plan="business">Choose Business</button>':s==="free"?g=e.signedIn&&W>J.indexOf("free")?'<button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="free">Switch to Free</button>':"":g=`<a class="btn btn-secondary btn-sm" href="${_("/kleen/contact/")}">Contact Kleen</a>`,`<div class="plan-card${p?" is-current":""}" role="group" aria-label="${a(i.name)} plan${p?", current plan":""}">
      <span class="plan-top"><span class="plan-name">${a(i.name)}</span></span>
      <span class="plan-who">${a(i.who)}</span>
      <span class="plan-price">${a(i.price)}</span>
      <div class="plan-act">${p?'<span class="plan-current">Current</span>':g}</div>
    </div>`}).join(""),F=e.signedIn&&e.role!=="owner"?Y(e)||"Only an owner can change the plan.":"";function d(s,i,p=null){let g=typeof p=="number";return`<div class="usage-row${g?" has-meter":""}">
      <div class="usage-top">
        <span class="usage-name">${a(s)}</span>
        ${g?`<span class="usage-meter" aria-hidden="true"><span style="width:${p}%"></span></span>`:""}
        <span class="usage-val num">${a(i)}</span>
      </div>
    </div>`}let $=c.maxSavedResults,N=typeof $=="number",Ma=N&&$>0?Math.min(100,Math.round(f/$*100)):null,ya=N?`${f} / ${$}`:`${f} / Unlimited`,Pa=c.historyDays?`${c.historyDays} days`:"Full history",la=typeof c.seats=="number",ra=c.teamDashboard&&la&&c.seats>0?Math.min(100,Math.round(h/c.seats*100)):null,da=c.teamDashboard?la?`${h} / ${c.seats}`:`${h} / Custom seats`:"Locked",R=c.apiKeys?`${l} connected`:"Locked",X=c.apiKeys?"":a(z(e,"apiKeys").text),pa=Sa(e),ga=c.exports?"":pa?`Last export available until ${a(na(e.exportGraceUntil))}.`:a(z(e,"exports").text),G=c.exports?"On":pa?"Last export only":"Locked",fa=[X?`<p class="hint"><strong class="k-inline">Provider keys:</strong> ${X}</p>`:"",ga?`<p class="hint"><strong class="k-inline">Exports:</strong> ${ga}</p>`:""].join(""),P=`<section class="panel" aria-label="Usage against plan limits">
    <div class="panel-head"><h2 class="section-title">Usage against plan limits</h2></div>
    <div class="usage-list">
      ${d("Saved results",ya,Ma)}
      ${d("History kept",Pa)}
      ${d("Seats in team list",da,ra)}
      ${d("Provider keys",R)}
      ${d("Exports",G)}
    </div>
    ${fa?`<div class="usage-notes">${fa}</div>`:""}
  </section>`,ma='<svg class="cmp-mark" role="img" aria-label="Yes" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',aa='<svg class="cmp-mark is-no" role="img" aria-label="No" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 6l12 12M18 6l-12 12"/></svg>',L=s=>s?ma:aa,A=[["Who it is for",s=>a(s.who)],["Price",s=>a(s.price)],["Account",s=>a(s.account)],["Enter tokens by hand",()=>L(!0)],["Provider keys",s=>L(s.apiKeys)],["History kept",s=>a(s.historyDays?`${s.historyDays} days`:"Full")],["Saved results",s=>a(s.maxSavedResults?String(s.maxSavedResults):"Unlimited")],["Exports (JSON and CSV)",s=>L(s.exports)],["API and SDK",()=>aa],["Integrations",()=>aa],["Carbon credit purchase",()=>aa],["Seats in team list",s=>a(s.teamDashboard?typeof s.seats=="number"?s.id==="business"?`${s.seats} seats included`:String(s.seats):"Custom seats":"No team list")],["Team workspace and dashboard",s=>L(s.teamDashboard)]],ta=J.map(s=>{let i=O[s],p=s===r;return`<div class="mp-row${p?" is-current":""}">
      <div class="mp-head"><span class="mp-name">${a(i.name)}${p?'<span class="mp-cur">Current</span>':""}</span><span class="mp-price">${a(i.price)}</span></div>
      ${A.filter(([g])=>g!=="Price").map(([g,E])=>`<div class="mp-field"><span class="mp-label">${a(g)}</span><span class="mp-val">${E(i)}</span></div>`).join("")}
    </div>`}).join(""),ua=`<section class="panel" aria-label="Plan matrix">
    <div class="panel-head"><h2 class="section-title">Compare plans</h2><span class="pill pill-optional">Prices</span></div>
    <div class="table-wrap matrix-wrap">
      <table class="table matrix-table">
        <caption class="sr-only">Compare plans</caption>
        <thead><tr><th scope="col">Feature</th>${J.map(s=>`<th scope="col" class="${s===r?"is-current":""}">${a(O[s].name)}${s===r?'<span class="sub">Current</span>':""}</th>`).join("")}</tr></thead>
        <tbody>
          ${A.map(([s,i])=>`<tr><th scope="row">${a(s)}</th>${J.map(p=>`<td class="${p===r?"is-current":""}" data-plan="${a(O[p].name)}">${i(O[p])}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
      <div class="matrix-phones" aria-hidden="true">${ta}</div>
    </div>
  </section>`,ka=s=>{let i=c,p=O[s];if(!p)return"";let g=U=>U?"On":"Locked",E=[];return i.price!==p.price&&E.push(["Price",`${i.price} -> ${p.price}`]),i.historyDays!==p.historyDays&&E.push(["History kept",`${i.historyDays?`${i.historyDays} days`:"Full"} -> ${p.historyDays?`${p.historyDays} days`:"Full"}`]),E.push(["Saved results",`${typeof i.maxSavedResults=="number"?i.maxSavedResults:"Unlimited"} -> ${typeof p.maxSavedResults=="number"?p.maxSavedResults:"Unlimited"}`]),i.exports!==p.exports&&E.push(["Exports (JSON and CSV)",`${g(i.exports)} -> ${g(p.exports)}`]),i.apiKeys!==p.apiKeys&&E.push(["Provider keys",`${g(i.apiKeys)} -> ${g(p.apiKeys)}`]),i.teamDashboard!==p.teamDashboard&&E.push(["Team workspace and dashboard",`${g(i.teamDashboard)} -> ${g(p.teamDashboard)}`]),i.seats!==p.seats&&E.push(["Seats",`${typeof i.seats=="number"?i.seats:"Custom"} -> ${typeof p.seats=="number"?p.seats:"Custom"}`]),i.support!==p.support&&E.push(["Support",`${i.support} -> ${p.support}`]),E.map(([U,V])=>`<tr><th scope="row">${a(U)}</th><td>${a(V)}</td></tr>`).join("")},Aa=n.downgrade&&O[n.downgrade]&&n.downgrade!==r&&J.indexOf(n.downgrade)<W?(()=>{let s=O[n.downgrade],i=!s.exports&&c.exports?"Last export stays available for 30 days.":"";return`<section class="panel lock-box" aria-label="Downgrade preview">
      <div class="lock-head"><h2 class="section-title">Downgrade to ${a(s.name)}?</h2><span class="pill pill-optional">Before you confirm</span></div>
      <p class="hint mt8">What changes:</p>
      <div class="table-wrap mt12" tabindex="0" role="region" aria-label="Downgrade changes">
        <table class="table"><caption class="sr-only">Plan changes after downgrade</caption><thead><tr><th scope="col">Feature</th><th scope="col">Now -> After</th></tr></thead><tbody>${ka(n.downgrade)}</tbody></table>
      </div>
      <p class="hint mt8">${i}${i?" Older or over-limit data stays hidden.":""}</p>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="downgrade-confirm" data-plan="${a(n.downgrade)}">Confirm downgrade to ${a(s.name)}</button>
        <button type="button" class="btn btn-secondary" data-action="downgrade-cancel">Keep ${a(c.name)}</button>
      </div>
    </section>`})():"",ba=Ta(),Ua=ba.map(s=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${a(ca(s))}</td>
      <td class="stack-pair" data-label="Order"><span class="stack-val"><span class="model-name">${a(s.id)}</span><span class="sub">${a(s.title)}</span></span></td>
      <td class="r num stack-pair" data-label="Amount"><span class="stack-val">${a(Oa(s.amountUsd))}</span></td>
      <td class="r stack-action"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${a(s.id)}">Download receipt</button></td>
    </tr>`).join(""),ja=`<section class="panel" aria-label="Receipts">
    <div class="panel-head"><h2 class="section-title">Receipts</h2><span class="pill pill-measured">${ba.length}</span></div>
    ${ba.length===0?'<p class="hint mt8">No receipts yet.</p>':`<div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Plan and credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">Amount</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${Ua}</tbody></table></div>`}
  </section>`,ha=ft(),Ba=pa?`<section class="panel" aria-label="Last export">
    <div class="panel-head"><h2 class="section-title">Last export</h2><span class="pill pill-optional">30 day access</span></div>
    <p class="hint">Available until ${a(na(e.exportGraceUntil))}.</p>
    ${ha?`<p class="hint mt8">${a(ha.name)} · saved ${a(String(ha.at||"").slice(0,10))}</p><p class="mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="export-last">Download last export</button></p>`:'<p class="hint mt8">No export file saved before the downgrade.</p>'}
  </section>`:"",Wa=e.signedIn?`<p class="hint mt8">Signed in as ${a(e.email||"Account")}.</p>`:e.email?`<p class="hint mt8">Signed out. ${a(e.email)}. <a href="${at}">Sign in</a></p>`:'<p class="hint mt8">Browser only. No account yet.</p>',Fa=x?`<div class="mt12">
    ${w?`<p class="hint"><strong class="k-inline">Renewal canceled.</strong> ${a(c.name)} stays active until ${a(I)}.</p>
         <p class="mt8"><button type="button" class="btn btn-secondary btn-sm" data-action="resume-renewal">Resume renewal</button></p>`:`<p class="hint"><strong class="k-inline">Renewal:</strong> ${B?a(B):"not set"}.</p>`}
    <div class="row-actions mt12">
      ${w?"":'<button type="button" class="btn btn-secondary btn-sm" data-action="cancel-renewal">Cancel renewal</button>'}
      ${M?`<button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="${a(M)}">Downgrade to ${a(O[M].name)}</button>`:""}
    </div>
  </div>`:r==="trial"&&M?'<div class="row-actions mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="free">Downgrade to Free</button></div>':"",t=`<section class="panel" aria-label="Kleen Chat preview">
    <div class="panel-head"><h2 class="section-title">Kleen Chat</h2><span class="pill pill-optional">Preview</span></div>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="${(s=>_(`/signin?plan=${encodeURIComponent(s)}&return=${encodeURIComponent(_("/kleen/mockup/chat/"))}`))("Chat Plus")}">Open Kleen Chat</a></p>
  </section>`,o=`${c.price}.`;return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Billing</h1>
      <p class="lead">Current plan, usage and limits.</p>
    </div>
    ${m}
    <section class="panel" aria-label="Current plan">
      <div class="panel-head"><h2 class="section-title">Current plan</h2><span class="pill pill-measured">${a(c.name)}</span></div>
      <p class="hint"><strong class="k-inline">${a(c.name)}</strong> · ${a(o)}</p>
      ${Wa}
      ${Fa}
      ${Aa}
    </section>
    ${Ba}
    ${ja}
    <section class="panel" aria-label="Change plan">
      <div class="panel-head"><h2 class="section-title">Change plan</h2></div>
      ${F?`<p class="hint">${a(F)}</p>`:""}
      <div class="plan-grid mt12">${K}</div>
    </section>
    ${P}
    ${t}
    ${ua}
  </div>`}function It(n,e){let c=n.checkout;if(!c)return'<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Checkout</h1></div><section class="panel"><p class="hint">No checkout is open.</p><p class="mt12"><a class="btn btn-primary" href="#/billing">Go to Billing</a></p></section></div>';if(c.receiptId){let m=yt(c.receiptId);if(m){let C=Number(m.tonnes)||0,x=m.kind==="credit"?`${Z(C,3)} ${Math.abs(C-1)<5e-4?"tonne":"tonnes"} of CO2 test order (not retired)`:`${O[m.plan||"personal"]?O[m.plan||"personal"].name:"Kleen"} plan test order`;return`<div class="stack">
        <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Test receipt</h1><p class="lead">${a(m.id)}</p></div>
        <section class="panel" aria-label="Test receipt" data-receipt="${a(m.id)}">
          <div class="panel-head"><h2 class="section-title">${a(m.title)}</h2><span class="pill pill-measured">${a(m.id)}</span></div>
          <div class="mt12">
            ${j("Order number",a(m.id))}
            ${j("Test amount",a(Oa(m.amountUsd)))}
            ${j("Date",a(ca(m)))}
            ${j("Item",a(x))}
            ${j("Status","Test order")}
            ${m.kind==="credit"?`${j("Reference",a(m.referenceId||H))}${j("Project",a(m.projectName||H))}${j("Registry",a(m.registryName||H))}${j("Retirement date",a(m.retirementDate||H))}`:""}
            ${m.cardLast4?j("Card",`test card ending ${a(m.cardLast4)}`):""}
          </div>
          <div class="row-actions mt12">
            <button type="button" class="btn btn-primary" data-action="download-receipt" data-id="${a(m.id)}">Download receipt</button>
            <a class="btn btn-secondary" href="#/billing">Go to Billing</a>
            ${m.kind==="credit"?'<a class="btn btn-secondary" href="#/carbon">Go to Carbon</a>':""}
          </div>
        </section>
      </div>`}}let u=c.kind==="credit",r=u?null:O[c.plan]||O.personal,v=u?Number(c.amountUsd)||0:Xa[c.plan]||0,f=u?`${Z(Number(c.tonnes)||0,3)} t CO2 test order`:`${r.name} test order`,l=Number(c.tonnes)||0,h=u?`${c.portfolioName||"Carbon"} portfolio · ${Z(l,3)} ${Math.abs(l-1)<5e-4?"tonne":"tonnes"} of CO2 at $${c.pricePerTonne} per tonne.`:`$${v} per month for the ${r.name} plan.`,b=n.fields||{},k=n.checkoutError?`<p class="key-status error mt8" role="alert">${a(n.checkoutError)}${n.checkoutOffline?' <button type="button" class="btn btn-secondary btn-sm" data-action="checkout-confirm">Retry</button>':""}</p>`:"",S=u?"#/carbon":"#/billing";return`<div class="stack checkout">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Checkout</p>
      <h1>Test checkout</h1>
      <p class="lead">${a(h)}</p>
    </div>
    <section class="panel" aria-label="Test order summary">
      <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-measured">${a(f)}</span></div>
      <p class="hint mt8">Test total <strong class="mono">${a(sa(v))}</strong></p>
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
        <button type="button" class="btn btn-primary" data-action="checkout-confirm">Confirm test order · ${a(sa(v))}</button>
        <button type="button" class="btn btn-secondary" data-action="checkout-cancel">Cancel</button>
      </div>
      ${n.checkoutError?k:""}
    </section>
  </div>`}function Mt(n,e){let c=q(e),u=Na(e),r=$a(e),v=c.workspace&&u&&r,f=c.workspace?u?"":"Only an owner can rename the workspace.":`${a(z(e,"workspace").text)} <a href="#/billing">See plans</a>`,l=rt(e),h=n.fields||{},b=h["ws-name"]!==void 0?h["ws-name"]:l,k=n.location||{},S=new Map;for(let $ of n.areas||[])$.kind!=="anchor"&&$.countryCode&&$.country&&S.set($.countryCode,$.country);let m=[...S.entries()].sort(($,N)=>$[1].localeCompare(N[1])),C='<option value="">No country selected</option>'+m.map(([$,N])=>`<option value="${a($)}" ${k.country===$?"selected":""}>${a(N)}</option>`).join(""),x="";if(k.country){let $=(n.areas||[]).filter(N=>N.countryCode===k.country&&N.kind!=="anchor");$.length&&(x=`<label><span class="field-label">Area</span><select class="input" id="set-area" data-setting="region-area">
        <option value="">Default area for this country</option>
        ${$.map(N=>`<option value="${a(N.id)}" ${k.area===N.id?"selected":""}>${a(N.site)}</option>`).join("")}
      </select></label>`)}let w=k.country?m.find(([$])=>$===k.country)?.[1]||k.country:"",y=k.place||k.area&&(n.areas||[]).find($=>$.id===k.area)?.site||w||"Not set",D=c.exports,I=Sa(e),B=D?"JSON. Saved keys are left out.":`${a(z(e,"exports").text)}${I?` Last export available until ${a(na(e.exportGraceUntil))}.`:""} <a href="#/billing">${I?"Open Billing":"See plans"}</a>`,W=Na(e)&&r,M=W?"":"Only an owner can clear browser data.",K=!!(e.email||e.name||e.plan!=="free"||e.chatPlan),F=K&&Na(e)&&r,d=$=>n.settingsNote&&n.noteAt===$?`<p class="hint mt8" role="status">${a(n.settingsNote)}</p>`:"";return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Settings</h1>
      <p class="lead">Workspace, region, units and stored data.</p>
    </div>
    ${La(e)}
    <section class="panel" aria-label="Tour">
      <div class="panel-head"><h2 class="section-title">Tour</h2><span class="pill pill-optional">4 steps</span></div>
      <p class="hint">Name, region, first estimate and connections.</p>
      <p class="mt12"><button type="button" class="btn btn-secondary" id="show-tour-btn" data-action="show-tour">Show the tour</button></p>
    </section>
    <section class="panel" aria-label="Workspace">
      <div class="panel-head"><h2 class="section-title">Workspace</h2><span class="pill pill-optional">${a(c.name)}</span></div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Workspace name</span><input class="input" id="ws-input" data-field="ws-name" type="text" maxlength="60" autocomplete="off" enterkeyhint="done" value="${a(b)}"${v?"":" disabled"}></label>
        <button type="button" class="btn btn-primary" data-action="save-workspace"${v?"":' disabled aria-disabled="true"'}>Save name</button>
      </div>
      ${f?`<p class="hint mt8">${f}</p>`:'<p class="hint mt8">Shown in the top bar.</p>'}
      ${d("workspace")}
    </section>
    <section class="panel" aria-label="Default region">
      <div class="panel-head"><h2 class="section-title">Default region</h2><span class="pill ${y==="Not set"?"pill-optional":"pill-measured"}">${a(y)}</span></div>
      <p class="hint">Sets the region for Results and Regions.</p>
      <div class="location-grid mt12">
        <label><span class="field-label">Country</span><select class="input" id="set-country" data-setting="region-country"${r?"":" disabled"}>${C}</select></label>
        ${x}
      </div>
      ${d("region")}
    </section>
    <section class="panel" aria-label="Units">
      <div class="panel-head"><h2 class="section-title">Display units</h2><span class="pill pill-optional">Metric</span></div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Units</span><select class="input" id="set-units" disabled aria-disabled="true"><option value="metric">Metric: kWh, L, kg CO2</option></select></label>
      </div>
      <p class="hint mt8">Wh or kWh, mL or L, g or kg.</p>
    </section>
    <section class="panel" aria-label="Export all data">
      <div class="panel-head"><h2 class="section-title">Export all data</h2><span class="pill ${D?"pill-measured":"pill-optional"}">${D?"Included":"Locked"}</span></div>
      <p class="hint">${B}</p>
      <p class="mt12"><button type="button" class="btn btn-secondary" data-action="export-all"${D?"":' disabled aria-disabled="true"'}>Export all data (JSON)</button></p>
      ${d("export")}
    </section>
    <section class="panel" aria-label="Clear browser data">
      <div class="panel-head"><h2 class="section-title">Clear browser data</h2><span class="pill pill-rejected">Cannot be undone</span></div>
      <p class="hint">Removes saved results, keys, plan, receipts, Inbox items and settings. Opens in a clean Free state.</p>
      ${W&&n.confirmClear?`<div class="confirm-row mt12"><p class="hint grow">Clear everything stored by Kleen in this browser?</p>${D?'<button type="button" class="btn btn-secondary" data-action="export-all">Export all data first (JSON)</button>':""}<button type="button" class="btn btn-danger" data-action="clear-confirm">Clear everything</button><button type="button" class="btn btn-secondary" data-action="clear-cancel">Cancel</button></div>`:`<p class="mt12"><button type="button" class="btn btn-danger" data-action="clear-ask"${W?"":' disabled aria-disabled="true"'}>Clear browser data</button></p>`}
      ${M?`<p class="hint mt8">${a(M)}</p>`:""}
    </section>
    <section class="panel" aria-label="Delete account">
      <div class="panel-head"><h2 class="section-title">Delete account</h2>${K?'<span class="pill pill-rejected">Cannot be undone</span>':'<span class="pill pill-optional">None</span>'}</div>
      ${K?`<p class="hint">Deletes ${a(e.email||"this account")} and all Kleen data in this browser. Theme choice stays.</p>
          ${F?n.confirmDelete?'<div class="confirm-row mt12"><p class="hint grow">Delete this account and all Kleen account data in this browser? This cannot be undone.</p><button type="button" class="btn btn-danger" data-action="delete-account-confirm">Delete account and data</button><button type="button" class="btn btn-secondary" data-action="delete-account-cancel">Cancel</button></div>':'<p class="mt12"><button type="button" class="btn btn-danger" data-action="delete-account-ask">Delete account</button></p>':'<p class="hint mt8">Only an owner can delete the account.</p>'}`:'<p class="hint">No account is stored in this browser.</p>'}
    </section>
  </div>`}function Pt(n){let e=bt(),c=e.items,u=ht(e),r=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Inbox</h1>
    <p class="lead">App notifications, newest first.</p>
  </div>`;if(!c.length)return`<div class="stack">
      ${r}
      <section class="panel empty-state" aria-label="No notifications">
        <h2 class="panel-title">No notifications yet.</h2>
        <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
      </section>
    </div>`;let v=Q(),f=c.map(l=>{let h=!l.read,b=l.text;if(l.kind==="saved"&&/Saved one result|Region:|Model routing:|No region selected/.test(l.text)){let m=/^Result saved for (\d{4}-\d{2}-\d{2}) to (\d{4}-\d{2}-\d{2})$/.exec(l.title),C=m?v.find(w=>w.range&&w.range.from===m[1]&&w.range.to===m[2]&&w.result&&w.result.totals):null,x=C?ut(C.result):"";x&&(b=x)}let k="";l.action&&l.action.href?k=`<a class="linkbtn" href="${a(l.action.href)}" data-action="inbox-open-link" data-id="${a(l.id)}">${a(l.action.label)}</a>`:l.action&&l.action.action&&(k=`<button type="button" class="linkbtn" data-action="${a(l.action.action)}" data-id="${a(l.id)}">${a(l.action.label)}</button>`);let S=h?`<button type="button" class="linkbtn" data-action="inbox-read" data-id="${a(l.id)}">Mark read</button>`:'<span class="inbox-read-state">Read</span>';return`<li class="inbox-item${h?" is-unread":""}">
      <span class="inbox-ico" aria-hidden="true">${$t(l.kind)}</span>
      <div class="inbox-main">
        <div class="inbox-top">
          <h3 class="inbox-title">${a(l.title)}</h3>
          ${h?'<span class="inbox-unread"><span class="inbox-dot" aria-hidden="true"></span>Unread</span>':""}
        </div>
        <p class="inbox-text">${a(b)}</p>
        <div class="inbox-meta">
          <time datetime="${a(l.at)}">${a(vt(l.at))}</time>
          <span class="inbox-actions">${k}${S}</span>
        </div>
      </div>
    </li>`}).join("");return`<div class="stack">
    ${r}
    <section class="panel" aria-label="Notifications">
      <div class="panel-head">
        <h2 class="section-title">Notifications</h2>
        <div class="inbox-tools">
          <span class="pill ${u?"pill-measured":"pill-optional"}">${u?`${u} unread`:"All read"}</span>
          <button type="button" class="btn btn-secondary btn-sm" data-action="inbox-read-all"${u?"":' disabled aria-disabled="true"'}>Mark all read</button>
        </div>
      </div>
      ${n&&n.inboxNote?`<p class="hint inbox-note" role="status">${a(n.inboxNote)}</p>`:""}
      <ul class="inbox-list" role="list">${f}</ul>
    </section>
  </div>`}export{Ia as CARBON_PORTFOLIOS,Dt as lockPanel,Et as viewBilling,Tt as viewCarbon,It as viewCheckout,Ct as viewDashboard,Pt as viewInbox,Rt as viewIntegrations,Mt as viewSettings,Lt as viewTeam};
