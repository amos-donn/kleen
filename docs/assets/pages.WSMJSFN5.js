import{a as H,b as Oa,d as yt,e as ra,f as Ea}from"./chunk.WODD53F7.js";import{a as gt}from"./chunk.FLQ2JNXD.js";import{b as ut,c as bt,i as ht,j as $t,k as vt,l as ft}from"./chunk.3P7EOL4L.js";import"./chunk.3BHV7IKO.js";import{A as Q,B as ct,D as ca,E as rt,G as Ca,H as X,J as Ra,M as dt,N as Ya,O as Ta,P as pt,a as Xa,b as z,c as O,d as at,l as tt,m as K,n as st,o as et,p as nt,q as Ka,r as Sa,s as Na,t as va,u as Da,v as lt,w as ot,x as it,y as Va,z as V}from"./chunk.4Y5HRLVP.js";import"./chunk.4Q5HE5QJ.js";import{d as mt,f as Ga}from"./chunk.4C2DYMQE.js";import{a,b as J,d as T,g as ia,h as za,i as qa,j as ea,k as Qa,l as na,p as xa}from"./chunk.7UU5SSWB.js";import{a as Z,b as Ja}from"./chunk.RRHUPC23.js";var kt=864e5;function la(l){if(!l)return"";let e=new Date(l);return Number.isNaN(e.getTime())?"":e.toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric"})}function wt(l){let e=String(l||"");if(!e)return"";let c=new Date(e.length===10?e+"T00:00:00Z":e);return Number.isNaN(c.getTime())?e.slice(0,10):c.toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"})}function ya(l,e="Not published"){let c=String(l??"").trim();return!c||/^Missing:/i.test(c)?e:c}function F(l,e){return`<div class="kv"><span class="k">${a(l)}</span><span class="v">${e}</span></div>`}function Dt(l,e,c,u=""){let r=Q(l,e);return r?`<section class="panel lock-box" aria-label="${a(c)} locked">
    <div class="lock-head"><h2 class="section-title">${a(c)}</h2><span class="pill pill-optional">Locked</span></div>
    ${u?`<p class="hint mt8">${a(u)}</p>`:""}
    <p class="lock-line mt8">${a(r.text)}</p>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${a(r.ctaLabel||"See plans")}</a></p>
  </section>`:""}function La(l){let e=V(l);return e?`<section class="panel role-banner" aria-label="Role limits"><p class="hint">${a(e)}</p></section>`:""}function Ia(l,e,c,u){let r=T(c,e);return`<div class="stat">
    <div class="stat-head"><span class="stat-name">${a(l)}</span><span class="pill pill-estimated">Estimated</span></div>
    <div class="stat-big"><span class="stat-num">${r.midNum}</span> <span class="stat-unit">${a(r.unit)}</span></div>
    <div class="stat-range">Range ${r.range}</div>
    ${u?`<div class="stat-src">${u}</div>`:""}
  </div>`}async function Ct(l,e,c){let u=K(e),r=Qa(),y=X(),f=ca(e,y),n=l.dash||{preset:"30d",trend:"day"},h=na(r,-29),b=r;if(n.preset==="7d")h=na(r,-6);else if(n.preset==="all")h="0000-01-01";else if(n.preset==="custom"){if(h=xa(n.from)?n.from:na(r,-29),b=xa(n.to)?n.to:r,h>b){let t=h;h=b,b=t}b>r&&(b=r)}let S=!1;if(u.historyDays){let t=ct(e);h<t&&(h=t,S=!0)}let v=dt(f,h,b),m=Ra(v),N=v.length-m.length,x=Ta(m),k=n.trend==="week"?"week":"day",w=pt(m,k),D=m.map(t=>t.day||String(t.savedAt||"").slice(0,10)).filter(xa).sort(),E=n.preset==="all"&&!S&&D.length?D[0]:h,B=y.length-f.length,Y=S||B>0,P=`<div class="period-row">
    <div class="seg" role="group" aria-label="Dashboard period">
      <button type="button" data-action="dash-period" data-value="7d" aria-pressed="${n.preset==="7d"}">7 days</button>
      <button type="button" data-action="dash-period" data-value="30d" aria-pressed="${n.preset==="30d"}">30 days</button>
      <button type="button" data-action="dash-period" data-value="all" aria-pressed="${n.preset==="all"}">All</button>
      <button type="button" data-action="dash-period" data-value="custom" aria-pressed="${n.preset==="custom"}">Custom</button>
    </div>
    <div class="seg" role="group" aria-label="Trend by">
      <button type="button" data-action="dash-trend" data-value="day" aria-pressed="${k==="day"}">By day</button>
      <button type="button" data-action="dash-trend" data-value="week" aria-pressed="${k==="week"}">By week</button>
    </div>
    ${n.preset==="custom"?`<div class="custom-dates">
      <label><span class="field-label">From</span><input class="input" type="date" id="dash-from" data-dash-date="from" value="${a(n.from||na(r,-29))}" max="${r}"></label>
      <label><span class="field-label">To</span><input class="input" type="date" id="dash-to" data-dash-date="to" value="${a(n.to||r)}" max="${r}"></label>
    </div>`:""}
  </div>`,G=v.length===0?"":` Showing ${v.length} of ${y.length} saved ${y.length===1?"result":"results"}${u.historyDays?` from ${a(h)} to ${a(b)}`:""}.`,A=Y?`<section class="panel lock-box" aria-label="Plan history limits">
        <p class="hint">${u.historyDays?`Free keeps ${u.historyDays} days of history and ${u.maxSavedResults} saved results.`:""}${G} <a href="#/billing">See plans</a></p>
      </section>`:"",p=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Dashboard</h1>
    <p class="lead">Usage from saved results${v.length?` (${a(E)} to ${a(b)})`:""}.</p>
  </div>`,C=new Date().getMonth()===11?`<section class="panel wrapped-card" aria-label="Wrapped">
        <div class="panel-head"><h2 class="section-title">Wrapped ${new Date().getFullYear()}</h2><span class="pill pill-optional">December</span></div>
        <p class="hint">Your year in saved results.</p>
        <p class="mt12"><a class="btn btn-primary" href="#/wrapped/${new Date().getFullYear()}" data-focus="open-wrapped">Open Wrapped ${new Date().getFullYear()}</a></p>
      </section>`:"";if(f.length===0){let t=y.length>0,o=t?`${y.length} saved ${y.length===1?"result":"results"} outside your plan limits.${u.historyDays?` Free keeps the newest ${u.maxSavedResults} from the last ${u.historyDays} days.`:""}`:"",s=t?`${o}${l.savedNote?` ${l.savedNote}`:""}`:l.savedNote||"",i=t?`<section class="panel empty-state" aria-label="Saved results outside plan limits">
          <h2 class="panel-title">No saved results to show.</h2>
          <p class="hint mt8">${a(s)}</p>
          <p class="mt16"><a class="btn btn-primary" href="#/billing">See plans</a></p>
        </section>`:`<section class="panel empty-state" aria-label="No saved results">
          <h2 class="panel-title">No saved results yet.</h2>
          ${s?`<p class="hint mt8" role="status">${a(s)}</p>`:""}
          <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
        </section>`,g=(await gt(c,{title:"Example estimate"})).replace(/<div class="stat-big">([^<]+)<\/div>/g,(I,W)=>{let q=W.lastIndexOf(" ");return q<0?I:`<div class="stat-big"><span class="example-num">${W.slice(0,q)}</span> <span class="stat-unit">${W.slice(q+1)}</span></div>`});return`<div class="stack">
      ${p}
      ${i}
      ${g}
      ${C}
    </div>`}if(v.length===0)return`<div class="stack">
      ${p}
      <section aria-label="Dashboard period">${P}</section>
      ${A}
      <section class="panel empty-state" aria-label="No saved results in period">
        <h2 class="panel-title">No saved results in this period.</h2>
        <p class="hint mt8">${f.length} saved ${f.length===1?"result":"results"} in total.</p>
        <p class="mt16"><button type="button" class="btn btn-primary" data-action="dash-period" data-value="all">Show all saved results</button></p>
      </section>
      ${C}
    </div>`;let $=x.totals,M=`<section class="panel" aria-label="Totals for the chosen period">
    <div class="panel-head"><h2 class="section-title">Totals</h2><span class="pill pill-measured">${$.count} counted</span></div>
    <div class="stats">
      ${Ia("Energy","energy",$.energy,"")}
      ${Ia("Water","water",$.water,"")}
      ${Ia("CO2","co2",$.co2,"")}
    </div>
    <p class="hint mt12">Counted: ${ia($.tokens.total)} tokens (in ${ia($.tokens.in)}, out ${ia($.tokens.out)})${$.requests!=null?`, ${za($.requests)} measured requests`:""}.${N>0?` ${N} overlapping ${N===1?"result counts":"results count"} once.`:""} <a class="inline-link" href="${Z("/kleen/mockup/method/")}">Method</a></p>
  </section>`,ga=Math.max(...w.map(t=>t.energy.mid),0),Pa=new Map(w.map(t=>[t.key,t])),oa=h,da=b;n.preset==="all"&&!S&&(oa=D[0]||r,da=r);let pa=[];if(k==="week"){let t=Ya(oa),o=Ya(da),s=0;for(;t<=o&&s<3e3;)pa.push(t),t=na(t,7),s++}else{let t=oa,o=0;for(;t<=da&&o<4e3;)pa.push(t),t=na(t,1),o++}let R=pa.map(t=>({key:t,bucket:Pa.get(t)||{key:t,count:0,energy:{low:0,mid:0,high:0}}})),aa=t=>new Date(t+"T00:00:00Z"),ma=t=>{let o=aa(t);return Number.isNaN(o.getTime())?t:o.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric",timeZone:"UTC"})},fa=t=>{let o=aa(t);return Number.isNaN(o.getTime())?t:`Week of ${o.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric",timeZone:"UTC"})}`},_=t=>{let o=aa(t);return Number.isNaN(o.getTime())?t:o.toLocaleDateString("en-US",{month:"short",day:"numeric",timeZone:"UTC"})},ka=t=>{let o=aa(t);return Number.isNaN(o.getTime())?t:o.toLocaleDateString("en-US",{month:"short",timeZone:"UTC"})},U=R.length,ua=[];R.forEach((t,o)=>{t.bucket.count>0&&ua.push(o)});let ta=ua.length===1,L=new Set,j=new Map,sa=new Map,ba=new Set,wa=new Set(R.map(t=>t.key.slice(0,4))).size>1;if(k==="day"&&n.preset==="all"&&U>1){let t=[],o="";R.forEach((s,i)=>{let d=s.key.slice(0,7);d!==o&&(t.push(i),o=d)}),t.forEach((s,i)=>{L.add(s),j.set(s,ka(R[s].key)),wa&&(i===0||R[s].key.slice(5,7)==="01")&&sa.set(s,R[s].key.slice(0,4)),t.length>12&&i%2===1&&ba.add(s)})}else if(U<=8)R.forEach((t,o)=>{L.add(o),j.set(o,_(t.key))});else{let t=Math.min(6,U);for(let o=0;o<t;o++){let s=t>1?Math.round(o*(U-1)/(t-1)):0;L.add(s),j.set(s,_(R[s].key))}}if(U===1&&(L.add(0),j.set(0,_(R[0].key))),ta){let t=ua[0];if(U===1)L.add(0),j.set(0,_(R[0].key));else if(L.has(t))j.set(t,_(R[t].key));else{let o=-1,s=1/0;L.forEach(i=>{let d=Math.abs(i-t);d<s&&(s=d,o=i)}),o>=0&&s<=Math.max(2,Math.round(U/12))&&(L.delete(o),j.delete(o),sa.delete(o),ba.delete(o)),L.add(t),j.set(t,_(R[t].key))}wa&&sa.set(t,R[t].key.slice(0,4))}let _a=R.map(t=>{let o=t.bucket;if(!o||!o.count)return'<div class="trend-slot" aria-hidden="true"></div>';let s=T(o.energy,"energy"),i=ga>0?Math.max(2,Math.round(o.energy.mid/ga*100)):2,d=k==="week"?fa(t.key):ma(t.key),g=`${d}: ${s.mid} energy, range ${s.range}${o.count>1?`, ${o.count} saved results`:""}`;return`<div class="trend-slot"><button type="button" class="trend-bar" aria-label="${a(g)}"><span class="trend-tip"><span class="trend-tip-date">${a(d)}</span><span class="trend-tip-value">${a(s.mid)}</span></span><span class="trend-stack" style="height:${i}%">${ta?`<span class="trend-single-val">${a(s.mid)}</span>`:""}<span class="trend-fill"></span></span></button></div>`}).join(""),Aa=R.map((t,o)=>{let s=["trend-tick",o===0?"is-first":"",o===U-1?"is-last":"",ba.has(o)?"is-thin":""].filter(Boolean).join(" "),i=L.has(o),d=i?`<span class="trend-tick-main">${a(j.get(o)||"")}</span>`:"",g=i&&sa.has(o)?`<span class="trend-tick-yr">${a(sa.get(o))}</span>`:"";return`<span class="${s}">${d}${g}</span>`}).join(""),ha=w.map(t=>{let o=T(t.energy,"energy"),s=T(t.water,"water"),i=T(t.co2,"co2"),d=k==="week"?`Week of ${t.key}`:t.key;return`<tr>
      <td class="num stack-lead-a" data-label="${k==="week"?"Week starting":"Day"}">${a(d)}</td>
      <td class="r num stack-pair" data-label="Saved"><span class="stack-val">${t.count}</span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${o.mid}<span class="range">${o.rangeNum} ${o.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${s.mid}<span class="range">${s.rangeNum} ${s.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${i.mid}<span class="range">${i.rangeNum} ${i.unit}</span></span></td>
    </tr>`}).join(""),Ua=`<section class="panel trend-panel" aria-label="Trend">
    <div class="panel-head"><h2 class="section-title">Trend by ${k}</h2><span class="pill pill-estimated">Estimated</span></div>
    <div class="trend-chart" role="group" aria-label="Energy by ${k} chart">
      <span class="trend-hint" aria-hidden="true">Hover or focus a bar for the date and value.</span>
      <div class="trend-plot">
        <div class="trend-grid" style="--trend-cols:${U}">${_a}</div>
      </div>
      <div class="trend-axis" style="--trend-cols:${U}" aria-hidden="true">${Aa}</div>
    </div>
    <div class="table-wrap stack-wrap mt12">
      <table class="table stack-table">
        <caption class="sr-only">Saved results trend by ${k}</caption>
        <thead><tr><th scope="col">${k==="week"?"Week starting":"Day"}</th><th scope="col" class="r">Saved</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${ha}</tbody>
      </table>
    </div>
  </section>`,ja=x.models.slice(0,5).map(t=>{let o=T(t.energy,"energy"),s=T(t.water,"water"),i=T(t.co2,"co2");return`<tr>
      <td class="stack-lead-a" data-label="Model"><span class="model-name">${a(Ga(t.model))}</span><span class="sub">${a(mt(t.provider))}</span></td>
      <td class="r num stack-pair" data-label="Tokens"><span class="stack-val">${ia(t.tokens)}<span class="range">${qa(t.share)} of tokens</span></span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${o.mid}<span class="range">${o.rangeNum} ${o.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${s.mid}<span class="range">${s.rangeNum} ${s.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${i.mid}<span class="range">${i.rangeNum} ${i.unit}</span></span></td>
    </tr>`}).join(""),$a=`<section class="panel" aria-label="Top models">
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
      <td class="r num stack-pair" data-label="Token share"><span class="stack-val">${qa(t.share)}<span class="range">of tokens</span></span></td>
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
  </section>`,Fa=v.map(t=>{let o=t.result&&t.result.region,s=o&&o.mode==="selected"?` · Region ${a(o.name||o.code)}`:"",i=t.result&&t.result.routing||t.routing||null,d=i&&i.pair?i.pair:"",g=i&&i.line?i.line:"",I=d?`Period ${a(t.range.from)} to ${a(t.range.to)} · ${a(d)}`:`Period ${a(t.range.from)} to ${a(t.range.to)}${s}`,W=T(t.energy,"energy"),q=T(t.water,"water"),Ha=T(t.co2,"co2"),xt=(t.models||[]).map(Nt=>Ga(Nt)).join(", ")||"Unknown model",St=l.confirmDeleteId===t.id?`<tr class="confirm-row stack-confirm">
      <td colspan="7" class="stack-span">
        <div class="confirm-row-in">
          <p class="hint grow">Delete this saved result (${a(t.range.from)} to ${a(t.range.to)})? This cannot be undone.</p>
          <div class="row-actions">
            ${Sa(e,"exports")?`<button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="json" data-id="${a(t.id)}">Export first (JSON)</button><button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="csv" data-id="${a(t.id)}">Export first (CSV)</button>`:""}
            <button type="button" class="btn btn-danger btn-sm" data-action="delete-saved-confirm" data-id="${a(t.id)}">Delete</button>
            <button type="button" class="btn btn-secondary btn-sm" data-action="delete-saved-cancel">Cancel</button>
          </div>
        </div>
      </td>
    </tr>`:"";return`<tr>
      <td class="num stack-lead-a" data-label="Saved">${a(t.day||String(t.savedAt).slice(0,10))}</td>
      <td class="stack-pair" data-label="Model"><span class="stack-val"><span class="model-name">${a(xt)}</span><span class="sub" data-saved-pair="${a(d)}">${I}</span>${g?`<span class="sub" data-saved-routing="${a(g)}">${a(g)}</span>`:""}</span></td>
      <td class="r num stack-pair" data-label="Tokens"><span class="stack-val">${ia(t.tokens&&t.tokens.total||0)}</span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${W.mid}<span class="range">${W.rangeNum} ${W.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${q.mid}<span class="range">${q.rangeNum} ${q.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${Ha.mid}<span class="range">${Ha.rangeNum} ${Ha.unit}</span></span></td>
      <td class="r stack-action"><div class="row-actions"><button type="button" class="btn btn-secondary btn-sm" data-action="open-saved" data-id="${a(t.id)}">Open</button><button type="button" class="btn btn-quiet btn-sm" data-action="delete-saved-ask" data-id="${a(t.id)}">Delete</button></div></td>
    </tr>${St}`}).join(""),Za=`<section class="panel" aria-label="Saved results">
    <div class="panel-head"><h2 class="section-title">Saved results</h2><span class="pill pill-measured">${v.length}</span></div>
    ${l.savedNote?`<p class="hint mt8" role="status">${a(l.savedNote)}</p>`:""}
    <div class="table-wrap stack-wrap mt12">
      <table class="table stack-table saved-table">
        <caption class="sr-only">Saved results</caption>
        <thead><tr><th scope="col">Saved</th><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
        <tbody>${Fa}</tbody>
      </table>
    </div>
  </section>`;return`<div class="stack">
    ${p}
    <section aria-label="Dashboard period">${P}</section>
    ${A}
    ${M}
    ${Ua}
    <div class="dash-cols">
      ${$a}
      ${Wa}
    </div>
    ${Za}
    ${C}
  </div>`}async function Rt(l,e){let c=l.integrations&&l.integrations.apps||{},u=l.fields||{},r=[{id:"slack",name:"Slack",label:"Channel",def:"#ai-footprint",opts:[["daily","Daily summary"],["weekly","Weekly summary"]]},{id:"sheets",name:"Google Sheets",label:"Spreadsheet",def:"AI footprint",opts:[["save","On save"],["daily","Daily"]]},{id:"webhook",name:"Webhook",label:"Endpoint URL",def:"https://hooks.myteam.dev/kleen",opts:[["save","On save"],["daily","Daily"]]}],y=l.intTestSaved||{};return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
      <h1>Integrations</h1>
      <p class="lead">Slack, Google Sheets and webhook settings.</p>
    </div>
    <div class="int-list">${r.map(n=>{let h=c[n.id],b=!!(h&&h.connected),S=b?"":String(u[`int-${n.id}-target`]||""),v=!b&&S.trim()!=="",m=b?h.target:S,N=b?h.when||n.opts[0][0]:u[`int-${n.id}-when`]||n.opts[0][0],x=l.integrationSaved&&l.integrationSaved.app===n.id?l.integrationsNote:"",k=b?"saved":v?"dirty":"not saved";return`<section class="int-row" aria-label="${a(n.name)}" data-status="${k}">
        <div class="int-id">
          <h2 class="int-name">${a(n.name)}</h2><span class="int-state">${b?"Saved":v?"Unsaved changes":"Not saved"}</span>
        </div>
        <div class="int-form">
          <label><span class="field-label">${a(n.label)}</span><input class="input" id="int-${n.id}-target" data-field="int-${n.id}-target" type="${n.id==="webhook"?"url":"text"}" inputmode="${n.id==="webhook"?"url":"text"}" enterkeyhint="done" value="${a(m)}" placeholder="Example: ${a(n.def)}" autocomplete="off"${b?" disabled":""}></label>
          <label><span class="field-label">When</span><select class="input" id="int-${n.id}-when" data-field="int-${n.id}-when"${b?" disabled":""}>${n.opts.map(([w,D])=>`<option value="${w}"${N===w?" selected":""}>${D}</option>`).join("")}</select></label>
        </div>
        <div class="int-act">
          <p class="row-actions">${b?`<button type="button" class="btn btn-secondary btn-sm${y[n.id]?" btn-wrap":""}" data-action="int-test" data-id="${n.id}">${y[n.id]?"Saved to Inbox":"Save test to Inbox"}</button><button type="button" class="btn btn-quiet btn-sm" data-action="int-disconnect" data-id="${n.id}">Remove</button>`:v?`<button type="button" class="btn btn-primary btn-sm" data-action="int-connect" data-id="${n.id}">Save in browser</button>`:`<button type="button" class="btn btn-quiet btn-sm" data-action="int-connect" data-id="${n.id}" disabled aria-disabled="true">Save in browser</button>`}</p>
          ${x?`<p class="hint mt8" data-int-result role="status">${a(x)}</p>`:""}
        </div>
      </section>`}).join("")}</div>
  </div>`}var Ma=[["value","Value",12],["impactLite","Impact Lite",16],["impact","Impact",20]];async function Tt(l,e){let{default:c}=await import("./ledger-payments.YKKQE7UK.js"),u=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Carbon</p>
    <h1>Carbon</h1>
    <p class="lead">Estimate credits from saved results.</p>
  </div>`,r=ca(e,X()),y=Ra(r),n=Ta(y).totals,h=T(n.co2,"co2"),b=n.co2.mid/1e6,S=n.co2.low/1e6,v=n.co2.high/1e6,m=p=>J(p,3),N=n.count===0?`<section class="panel empty-state" aria-label="No saved usage">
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
            <div class="stat-range">Range ${m(S)} – ${m(v)} credits</div>
          </div>
        </div>
      </section>`,x=Oa().filter(p=>p.kind==="credit"),k=x.reduce((p,C)=>p+(Number(C.tonnes)||0),0),w=x.reduce((p,C)=>p+(Number(C.amountUsd)||0),0),D=l.fields||{},E=D["cr-portfolio"]||"value",B=D["cr-tonnes"]!==void 0?D["cr-tonnes"]:"1",Y=Ma.find(p=>p[0]===E)||Ma[0],P=Number(B)>0?Number(B)*Y[2]:0,G=x.map(p=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${a(ra(p))}</td>
      <td class="stack-pair" data-label="Order"><span class="stack-val"><span class="model-name">${a(p.id)}</span><span class="sub">${a(p.portfolioName||p.portfolio)}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${a(J(Number(p.tonnes)||0,3))} t</span></td>
      <td class="r num stack-pair" data-label="Amount"><span class="stack-val">${a(ea(Number(p.amountUsd)||0))}</span></td>
      <td class="stack-pair" data-label="Reference"><span class="stack-val">${a(p.referenceId||H)}</span></td>
      <td class="stack-pair" data-label="Project"><span class="stack-val">${a(p.projectName||H)}</span></td>
      <td class="stack-pair" data-label="Registry"><span class="stack-val">${a(p.registryName||H)}</span></td>
      <td class="stack-pair" data-label="Retirement date"><span class="stack-val">${a(p.retirementDate||H)}</span></td>
      <td class="r stack-action"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${a(p.id)}">Download receipt</button></td>
    </tr>`).join(""),A=c.filter(p=>p.status==="paid").map(p=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${a(wt(p.ts))}</td>
      <td class="stack-pair" data-label="Batch"><span class="stack-val"><span class="model-name">${a(p.id)}</span><span class="sub">${a(p.portfolioName||p.portfolio)}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${a(Number(p.paidOffKg||p.kg||0).toLocaleString("en-US",{maximumFractionDigits:4}))} kg</span></td>
      <td class="stack-pair" data-label="Reference"><span class="stack-val">${a(ya(p.referenceId))}</span></td>
      <td class="stack-pair" data-label="Project"><span class="stack-val">${a(ya(p.projectName))}</span></td>
      <td class="stack-pair" data-label="Registry"><span class="stack-val">${a(ya(p.registryName))}</span></td>
      <td class="stack-pair" data-label="Retirement date"><span class="stack-val">${a(ya(p.retirementDate,"Not published"))}</span></td>
    </tr>`).join("");return`<div class="stack">
    ${u}
    ${N}
    <div class="dash-cols">
      <section class="panel" aria-label="Test order">
        <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-optional">1 credit = 1 tonne CO2</span></div>
        <div class="int-form">
          <label><span class="field-label">Portfolio</span><select class="input" id="cr-portfolio" data-field="cr-portfolio">${Ma.map(([p,C,$])=>`<option value="${p}"${E===p?" selected":""}>${C} · $${$} per tonne</option>`).join("")}</select></label>
          <label><span class="field-label">Tonnes of CO2</span><input class="input mono" id="cr-tonnes" data-field="cr-tonnes" type="number" inputmode="decimal" enterkeyhint="done" autocomplete="off" min="0.01" step="0.01" value="${a(B)}"></label>
        </div>
        <p class="hint mt8">Test total: <strong class="mono" id="cr-total">${a(ea(P))}</strong></p>
        <p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="credits-buy">Start test order</button></p>
        ${l.creditsNote?`<p class="hint mt8" role="status">${a(l.creditsNote)}</p>`:""}
      </section>
      <section class="panel" aria-label="Test receipts">
        <div class="panel-head"><h2 class="section-title">Test receipts</h2><span class="pill pill-measured">${x.length}</span></div>
        ${x.length===0?'<p class="hint">No test orders yet.</p>':`<p class="hint">Test tonnes: <strong class="mono">${a(J(k,3))} t</strong> · ${a(ea(w))}.</p><div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Carbon credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">CO2</th><th scope="col" class="r">Amount</th><th scope="col">Reference</th><th scope="col">Project</th><th scope="col">Registry</th><th scope="col">Retirement date</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${G}</tbody></table></div>`}
      </section>
    </div>
    <section class="panel" aria-label="Carbon ledger">
      <div class="panel-head"><h2 class="section-title">Public ledger retired batches</h2><span class="pill pill-measured">${c.filter(p=>p.status==="paid").length} paid</span></div>
      ${A?`<div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Public ledger retired batches</caption><thead><tr><th scope="col">Date</th><th scope="col">Batch</th><th scope="col" class="r">CO2</th><th scope="col">Reference</th><th scope="col">Project</th><th scope="col">Registry</th><th scope="col">Retirement date</th></tr></thead><tbody>${A}</tbody></table></div>`:""}
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="${Z("/kleen/ledger/")}">View the public ledger</a></p>
    </section>
  </div>`}function Ot(l,e){let c=e&&Array.isArray(e.members)?e.members:[];return[{id:"self",email:l.email||"Account",role:l.role,status:"active",self:!0},...c]}function Et(l,e){let c=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Team</h1>
    <p class="lead">Members, roles and seats in this workspace.</p>
  </div>`;if(!Sa(e,"teamDashboard"))return`<div class="stack">${c}
      <section class="panel lock-box" aria-label="Team is on Business">
        <div class="lock-head"><h2 class="section-title">Team is on Business</h2><span class="pill pill-optional">Locked</span></div>
        <p class="lock-line mt8">Team list, roles and ${O.business.seats} seats.</p>
        <p class="hint mt8">You are on ${a(K(e).name)}.</p>
        <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">See Business plans</a></p>
      </section>
    </div>`;let u=K(e),r=Ot(e,l.team),y=Ca(e,l.team),f=u.seats,n=typeof f=="number"&&y>=f,h=r[0],b=ot(e),S=it(e)&&va(e),v=r.map(w=>{let D=!!w.self,E;return D||!b?E=`<span class="role-tag">${a(Va(w.role))}</span>`:E=`<select class="input input-sm" data-role-for="${a(w.id)}" aria-label="Role for ${a(w.email)}">
        <option value="owner" ${w.role==="owner"?"selected":""}>Owner</option>
        <option value="member" ${w.role==="member"?"selected":""}>Member</option>
        <option value="viewer" ${w.role==="viewer"?"selected":""}>Viewer</option>
      </select>`,`<tr>
      <td class="stack-lead-a" data-label="Person"><span class="model-name">${a(w.email)}</span>${D?'<span class="sub">You</span>':""}</td>
      <td class="stack-pair" data-label="Role"><span class="stack-val">${E}</span></td>
      <td class="stack-pair" data-label="Status"><span class="stack-val"><span class="pill ${w.status==="active"?"pill-connected":"pill-off"}">${w.status==="active"?"Active":"In team list"}</span></span></td>
      <td class="r stack-action">${!D&&b?`<button type="button" class="btn btn-quiet btn-sm" data-action="team-remove" data-id="${a(w.id)}" aria-label="Remove ${a(w.email)}">Remove</button>`:""}</td>
    </tr>`}).join(""),m=typeof f=="number"?`${y} of ${f} included ${f===1?"seat":"seats"} used.`:`${y} ${y===1?"seat":"seats"} used. Seats for ${a(u.name)} are set by custom terms.`,N=l.fields||{},x=N["team-role-select"]==="viewer"?"viewer":"member",k=va(e)?S?`<div class="invite-grid">
          <label><span class="field-label">Email</span><input class="input" id="team-email" data-field="team-email" type="email" inputmode="email" enterkeyhint="send" autocomplete="off" placeholder="name@company.com" value="${a(N["team-email"]||"")}"></label>
          <label><span class="field-label">Role</span><select class="input" id="team-role-select" data-field="team-role-select">
            <option value="member" ${x==="member"?"selected":""}>Member</option>
            <option value="viewer" ${x==="viewer"?"selected":""}>Viewer</option>
          </select></label>
          <div class="invite-act"><button type="button" class="btn btn-primary" data-action="team-invite"${n?' disabled aria-disabled="true"':""}>Add to team list</button></div>
        </div>
        ${n?`<p class="hint mt8">All included seats are in use.${typeof u.seats=="number"?" More seats are available on Enterprise.":""}</p>`:""}`:`<p class="hint">${a(V(e)||"Only owners and members can invite.")}</p>`:`<p class="hint">${a(V(e))}</p>`;return`<div class="stack">
    ${c}
    ${La(e)}
    <section class="panel" aria-label="Seats">
      <div class="panel-head"><h2 class="section-title">Seats</h2><span class="pill pill-measured">${a(u.name)}</span></div>
      <p class="hint">${m}</p>
      <div class="meter mt12" role="img" aria-label="${y} of ${typeof f=="number"?f:"custom"} seats used">
        <div class="meter-track"><span class="meter-fill" style="width:${typeof f=="number"?Math.min(100,Math.round(y/f*100)):y>0?100:0}%"></span></div>
        <div class="meter-meta"><span>${y} used</span><span>${typeof f=="number"?`${f} included`:"Custom terms"}</span></div>
      </div>
    </section>
    <section class="panel" aria-label="View as role">
      <div class="panel-head"><h2 class="section-title">Your role</h2></div>
      <div class="period-row mt12">
        <div class="seg" role="group" aria-label="View as role">
          ${["owner","member","viewer"].map(w=>`<button type="button" data-action="set-role" data-role="${w}" aria-pressed="${e.role===w}">${Va(w)}</button>`).join("")}
        </div>
      </div>
      ${V(e)?`<p class="hint mt8">${a(V(e))}</p>`:""}
    </section>
    <section class="panel" aria-label="Members">
      <div class="panel-head"><h2 class="section-title">Members</h2><span class="pill pill-measured">${r.length}</span></div>
      <div class="table-wrap stack-wrap">
        <table class="table stack-table team-table">
          <caption class="sr-only">Team members</caption>
          <thead><tr><th scope="col">Email</th><th scope="col">Role</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
          <tbody>${v}</tbody>
        </table>
      </div>
      ${l.teamMemberNote?`<p class="hint mt8" role="status">${a(l.teamMemberNote)}</p>`:""}
    </section>
    <section class="panel" aria-label="Invite">
      <div class="panel-head"><h2 class="section-title">Add to team list</h2><span class="pill pill-optional">Team list</span></div>
      <div class="mt12">${k}</div>
      ${l.teamInviteNote?`<p class="hint mt8" role="status">${a(l.teamInviteNote)}</p>`:""}
    </section>
  </div>`}function Lt(l,e){let c=K(e),u=st(e),r=tt(e),y=X(),f=ca(e,y).length,n=Object.keys(l.keys||{}).filter(s=>l.keys[s]).length,h=Ca(e,l.team),b=lt(e),S=et(e),v=nt(e),m=e.plan==="trial"?S?`<section class="panel lock-box" aria-label="Trial ended"><p class="hint">Trial ended ${a(Ka(e))}. You are on Free.</p></section>`:`<section class="panel trial-panel" aria-label="Trial countdown"><p class="hint"><strong class="k-inline">Trial:</strong> ${v} ${v===1?"day":"days"} left, ends ${a(Ka(e))}.</p></section>`:"",N=s=>Ja(s,"/kleen/#/billing"),x=r==="personal"||r==="business",k=!!e.canceled,w=e.renewalAt||(e.purchasedAt?e.purchasedAt+30*kt:null),D=e.accessEnds||w,E=la(D),B=la(w),Y=z.indexOf(r),P=r==="business"?"personal":r==="personal"||r==="trial"?"free":"",G=z.map(s=>{let i=O[s],d=r===s,g="";return d?g="":s==="trial"?g=r==="free"?e.signedIn?'<button type="button" class="btn btn-primary btn-sm" data-action="start-trial">Start 14 day trial</button>':`<a class="btn btn-primary btn-sm" href="${N("Trial")}">Start 14 day trial</a>`:'<button type="button" class="btn btn-quiet btn-sm" disabled aria-disabled="true" title="Trial is available on Free">Start 14 day trial</button>':s==="personal"?g=r==="business"?'<button type="button" class="btn btn-quiet btn-sm" data-action="downgrade-ask" data-plan="personal">Downgrade to Personal</button>':'<button type="button" class="btn btn-primary btn-sm" data-action="checkout-plan" data-plan="personal">Choose Personal</button>':s==="business"?g='<button type="button" class="btn btn-primary btn-sm" data-action="checkout-plan" data-plan="business">Choose Business</button>':s==="free"?g=e.signedIn&&Y>z.indexOf("free")?'<button type="button" class="btn btn-quiet btn-sm" data-action="downgrade-ask" data-plan="free">Switch to Free</button>':"":g=`<a class="btn btn-quiet btn-sm" href="${Z("/kleen/contact/")}">Contact Kleen</a>`,`<div class="plan-card${d?" is-current":""}" role="group" aria-label="${a(i.name)} plan${d?", current plan":""}">
      <span class="plan-top"><span class="plan-name">${a(i.name)}</span></span>
      <span class="plan-who">${a(i.who)}</span>
      <span class="plan-price">${a(i.price)}</span>
      <div class="plan-act">${d?'<span class="plan-current">Current</span>':g}</div>
    </div>`}).join(""),A=e.signedIn&&e.role!=="owner"?V(e)||"Only an owner can change the plan.":"";function p(s,i,d=null){let g=typeof d=="number";return`<div class="usage-row${g?" has-meter":""}">
      <div class="usage-top">
        <span class="usage-name">${a(s)}</span>
        ${g?`<span class="usage-meter" aria-hidden="true"><span style="width:${d}%"></span></span>`:""}
        <span class="usage-val num">${a(i)}</span>
      </div>
    </div>`}let C=c.maxSavedResults,$=typeof C=="number",M=$&&C>0?Math.min(100,Math.round(f/C*100)):null,ga=$?`${f} / ${C}`:`${f} / Unlimited`,Pa=c.historyDays?`${c.historyDays} days`:"Full history",oa=typeof c.seats=="number",da=c.teamDashboard&&oa&&c.seats>0?Math.min(100,Math.round(h/c.seats*100)):null,pa=c.teamDashboard?oa?`${h} / ${c.seats}`:`${h} / Custom seats`:"Locked",R=c.apiKeys?`${n} connected`:"Locked",aa=c.apiKeys?"":a(Q(e,"apiKeys").text),ma=Na(e),fa=c.exports?"":ma?`Last export available until ${a(la(e.exportGraceUntil))}.`:a(Q(e,"exports").text),_=c.exports?"On":ma?"Last export only":"Locked",ka=[aa?`<p class="hint"><strong class="k-inline">Provider keys:</strong> ${aa}</p>`:"",fa?`<p class="hint"><strong class="k-inline">Exports:</strong> ${fa}</p>`:""].join(""),U=`<section class="panel" aria-label="Usage against plan limits">
    <div class="panel-head"><h2 class="section-title">Usage against plan limits</h2></div>
    <div class="usage-list">
      ${p("Saved results",ga,M)}
      ${p("History kept",Pa)}
      ${p("Seats in team list",pa,da)}
      ${p("Provider keys",R)}
      ${p("Exports",_)}
    </div>
    ${ka?`<div class="usage-notes">${ka}</div>`:""}
  </section>`,ua='<svg class="cmp-mark" role="img" aria-label="Yes" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',ta='<svg class="cmp-mark is-no" role="img" aria-label="No" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 6l12 12M18 6l-12 12"/></svg>',L=s=>s?ua:ta,j=[["Who it is for",s=>a(s.who)],["Price",s=>a(s.price)],["Account",s=>a(s.account)],["Enter tokens by hand",()=>L(!0)],["Provider keys",s=>L(s.apiKeys)],["History kept",s=>a(s.historyDays?`${s.historyDays} days`:"Full")],["Saved results",s=>a(s.maxSavedResults?String(s.maxSavedResults):"Unlimited")],["Exports (JSON and CSV)",s=>L(s.exports)],["API and SDK",()=>ta],["Integrations",()=>ta],["Carbon credit purchase",()=>ta],["Seats in team list",s=>a(s.teamDashboard?typeof s.seats=="number"?s.id==="business"?`${s.seats} seats included`:String(s.seats):"Custom seats":"No team list")],["Team workspace and dashboard",s=>L(s.teamDashboard)]],sa=z.map(s=>{let i=O[s],d=s===r;return`<div class="mp-row${d?" is-current":""}">
      <div class="mp-head"><span class="mp-name">${a(i.name)}${d?'<span class="mp-cur">Current</span>':""}</span><span class="mp-price">${a(i.price)}</span></div>
      ${j.filter(([g])=>g!=="Price").map(([g,I])=>`<div class="mp-field"><span class="mp-label">${a(g)}</span><span class="mp-val">${I(i)}</span></div>`).join("")}
    </div>`}).join(""),ba=`<section class="panel" aria-label="Plan matrix">
    <div class="panel-head"><h2 class="section-title">Compare plans</h2><span class="pill pill-optional">Prices</span></div>
    <div class="table-wrap matrix-wrap">
      <table class="table matrix-table">
        <caption class="sr-only">Compare plans</caption>
        <thead><tr><th scope="col">Feature</th>${z.map(s=>`<th scope="col" class="${s===r?"is-current":""}">${a(O[s].name)}${s===r?'<span class="sub">Current</span>':""}</th>`).join("")}</tr></thead>
        <tbody>
          ${j.map(([s,i])=>`<tr><th scope="row">${a(s)}</th>${z.map(d=>`<td class="${d===r?"is-current":""}" data-plan="${a(O[d].name)}">${i(O[d])}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
      <div class="matrix-phones" aria-hidden="true">${sa}</div>
    </div>
  </section>`,wa=s=>{let i=c,d=O[s];if(!d)return"";let g=W=>W?"On":"Locked",I=[];return i.price!==d.price&&I.push(["Price",`${i.price} -> ${d.price}`]),i.historyDays!==d.historyDays&&I.push(["History kept",`${i.historyDays?`${i.historyDays} days`:"Full"} -> ${d.historyDays?`${d.historyDays} days`:"Full"}`]),I.push(["Saved results",`${typeof i.maxSavedResults=="number"?i.maxSavedResults:"Unlimited"} -> ${typeof d.maxSavedResults=="number"?d.maxSavedResults:"Unlimited"}`]),i.exports!==d.exports&&I.push(["Exports (JSON and CSV)",`${g(i.exports)} -> ${g(d.exports)}`]),i.apiKeys!==d.apiKeys&&I.push(["Provider keys",`${g(i.apiKeys)} -> ${g(d.apiKeys)}`]),i.teamDashboard!==d.teamDashboard&&I.push(["Team workspace and dashboard",`${g(i.teamDashboard)} -> ${g(d.teamDashboard)}`]),i.seats!==d.seats&&I.push(["Seats",`${typeof i.seats=="number"?i.seats:"Custom"} -> ${typeof d.seats=="number"?d.seats:"Custom"}`]),i.support!==d.support&&I.push(["Support",`${i.support} -> ${d.support}`]),I.map(([W,q])=>`<tr><th scope="row">${a(W)}</th><td>${a(q)}</td></tr>`).join("")},Aa=l.downgrade&&O[l.downgrade]&&l.downgrade!==r&&z.indexOf(l.downgrade)<Y?(()=>{let s=O[l.downgrade],i=!s.exports&&c.exports?"Last export stays available for 30 days.":"";return`<section class="panel lock-box" aria-label="Downgrade preview">
      <div class="lock-head"><h2 class="section-title">Downgrade to ${a(s.name)}?</h2><span class="pill pill-optional">Before you confirm</span></div>
      <p class="hint mt8">What changes:</p>
      <div class="table-wrap mt12" tabindex="0" role="region" aria-label="Downgrade changes">
        <table class="table"><caption class="sr-only">Plan changes after downgrade</caption><thead><tr><th scope="col">Feature</th><th scope="col">Now -> After</th></tr></thead><tbody>${wa(l.downgrade)}</tbody></table>
      </div>
      <p class="hint mt8">${i}${i?" Older or over-limit data stays hidden.":""}</p>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="downgrade-confirm" data-plan="${a(l.downgrade)}">Confirm downgrade to ${a(s.name)}</button>
        <button type="button" class="btn btn-secondary" data-action="downgrade-cancel">Keep ${a(c.name)}</button>
      </div>
    </section>`})():"",ha=Oa(),Ua=ha.map(s=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${a(ra(s))}</td>
      <td class="stack-pair" data-label="Order"><span class="stack-val"><span class="model-name">${a(s.id)}</span><span class="sub">${a(s.title)}</span></span></td>
      <td class="r num stack-pair" data-label="Amount"><span class="stack-val">${a(Ea(s.amountUsd))}</span></td>
      <td class="r stack-action"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${a(s.id)}">Download receipt</button></td>
    </tr>`).join(""),ja=`<section class="panel" aria-label="Receipts">
    <div class="panel-head"><h2 class="section-title">Receipts</h2><span class="pill pill-measured">${ha.length}</span></div>
    ${ha.length===0?'<p class="hint mt8">No receipts yet.</p>':`<div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Plan and credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">Amount</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${Ua}</tbody></table></div>`}
  </section>`,$a=ft(),Ba=ma?`<section class="panel" aria-label="Last export">
    <div class="panel-head"><h2 class="section-title">Last export</h2><span class="pill pill-optional">30 day access</span></div>
    <p class="hint">Available until ${a(la(e.exportGraceUntil))}.</p>
    ${$a?`<p class="hint mt8">${a($a.name)} · saved ${a(String($a.at||"").slice(0,10))}</p><p class="mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="export-last">Download last export</button></p>`:'<p class="hint mt8">No export file saved before the downgrade.</p>'}
  </section>`:"",Wa=e.signedIn?`<p class="hint mt8">Signed in as ${a(e.email||"Account")}.</p>`:e.email?`<p class="hint mt8">Signed out. ${a(e.email)}. <a href="${at}">Sign in</a></p>`:'<p class="hint mt8">Browser only. No account yet.</p>',Fa=x?`<div class="mt12">
    ${k?`<p class="hint"><strong class="k-inline">Renewal canceled.</strong> ${a(c.name)} stays active until ${a(E)}.</p>
         <p class="mt8"><button type="button" class="btn btn-secondary btn-sm" data-action="resume-renewal">Resume renewal</button></p>`:`<p class="hint"><strong class="k-inline">Renewal:</strong> ${B?a(B):"not set"}.</p>`}
    <div class="row-actions mt12">
      ${k?"":'<button type="button" class="btn btn-secondary btn-sm" data-action="cancel-renewal">Cancel renewal</button>'}
      ${P?`<button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="${a(P)}">Downgrade to ${a(O[P].name)}</button>`:""}
    </div>
  </div>`:r==="trial"&&P?'<div class="row-actions mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="free">Downgrade to Free</button></div>':"",t=`<section class="panel" aria-label="Kleen Chat preview">
    <div class="panel-head"><h2 class="section-title">Kleen Chat</h2><span class="pill pill-optional">Preview</span></div>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="${(s=>Z(`/signin?plan=${encodeURIComponent(s)}&return=${encodeURIComponent(Z("/kleen/mockup/chat/"))}`))("Chat Plus")}">Open Kleen Chat</a></p>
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
      ${A?`<p class="hint">${a(A)}</p>`:""}
      <div class="plan-grid mt12">${G}</div>
    </section>
    ${U}
    ${t}
    ${ba}
  </div>`}function It(l,e){let c=l.checkout;if(!c)return'<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Checkout</h1></div><section class="panel"><p class="hint">No checkout is open.</p><p class="mt12"><a class="btn btn-primary" href="#/billing">Go to Billing</a></p></section></div>';if(c.receiptId){let m=yt(c.receiptId);if(m){let N=Number(m.tonnes)||0,x=m.kind==="credit"?`${J(N,3)} ${Math.abs(N-1)<5e-4?"tonne":"tonnes"} of CO2 test order (not retired)`:`${O[m.plan||"personal"]?O[m.plan||"personal"].name:"Kleen"} plan test order`;return`<div class="stack">
        <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Test receipt</h1><p class="lead">${a(m.id)}</p></div>
        <section class="panel" aria-label="Test receipt" data-receipt="${a(m.id)}">
          <div class="panel-head"><h2 class="section-title">${a(m.title)}</h2><span class="pill pill-measured">${a(m.id)}</span></div>
          <div class="mt12">
            ${F("Order number",a(m.id))}
            ${F("Test amount",a(Ea(m.amountUsd)))}
            ${F("Date",a(ra(m)))}
            ${F("Item",a(x))}
            ${F("Status","Test order")}
            ${m.kind==="credit"?`${F("Reference",a(m.referenceId||H))}${F("Project",a(m.projectName||H))}${F("Registry",a(m.registryName||H))}${F("Retirement date",a(m.retirementDate||H))}`:""}
            ${m.cardLast4?F("Card",`test card ending ${a(m.cardLast4)}`):""}
          </div>
          <div class="row-actions mt12">
            <button type="button" class="btn btn-primary" data-action="download-receipt" data-id="${a(m.id)}">Download receipt</button>
            <a class="btn btn-secondary" href="#/billing">Go to Billing</a>
            ${m.kind==="credit"?'<a class="btn btn-secondary" href="#/carbon">Go to Carbon</a>':""}
          </div>
        </section>
      </div>`}}let u=c.kind==="credit",r=u?null:O[c.plan]||O.personal,y=u?Number(c.amountUsd)||0:Xa[c.plan]||0,f=u?`${J(Number(c.tonnes)||0,3)} t CO2 test order`:`${r.name} test order`,n=Number(c.tonnes)||0,h=u?`${c.portfolioName||"Carbon"} portfolio · ${J(n,3)} ${Math.abs(n-1)<5e-4?"tonne":"tonnes"} of CO2 at $${c.pricePerTonne} per tonne.`:`$${y} per month for the ${r.name} plan.`,b=l.fields||{},S=l.checkoutError?`<p class="key-status error mt8" role="alert">${a(l.checkoutError)}${l.checkoutOffline?' <button type="button" class="btn btn-secondary btn-sm" data-action="checkout-confirm">Retry</button>':""}</p>`:"",v=u?"#/carbon":"#/billing";return`<div class="stack checkout">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Checkout</p>
      <h1>Test checkout</h1>
      <p class="lead">${a(h)}</p>
    </div>
    <section class="panel" aria-label="Test order summary">
      <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-measured">${a(f)}</span></div>
      <p class="hint mt8">Test total <strong class="mono">${a(ea(y))}</strong></p>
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
        <button type="button" class="btn btn-primary" data-action="checkout-confirm">Confirm test order · ${a(ea(y))}</button>
        <button type="button" class="btn btn-secondary" data-action="checkout-cancel">Cancel</button>
      </div>
      ${l.checkoutError?S:""}
    </section>
  </div>`}function Mt(l,e){let c=K(e),u=Da(e),r=va(e),y=c.workspace&&u&&r,f=c.workspace?u?"":"Only an owner can rename the workspace.":`${a(Q(e,"workspace").text)} <a href="#/billing">See plans</a>`,n=rt(e),h=l.fields||{},b=h["ws-name"]!==void 0?h["ws-name"]:n,S=y&&b.trim()!==n.trim(),v=l.location||{},m=new Map;for(let $ of l.areas||[])$.kind!=="anchor"&&$.countryCode&&$.country&&m.set($.countryCode,$.country);let N=[...m.entries()].sort(($,M)=>$[1].localeCompare(M[1])),x='<option value="">No country selected</option>'+N.map(([$,M])=>`<option value="${a($)}" ${v.country===$?"selected":""}>${a(M)}</option>`).join(""),k="";if(v.country){let $=(l.areas||[]).filter(M=>M.countryCode===v.country&&M.kind!=="anchor");$.length&&(k=`<label><span class="field-label">Area</span><select class="input" id="set-area" data-setting="region-area">
        <option value="">Default area for this country</option>
        ${$.map(M=>`<option value="${a(M.id)}" ${v.area===M.id?"selected":""}>${a(M.site)}</option>`).join("")}
      </select></label>`)}let w=v.country?N.find(([$])=>$===v.country)?.[1]||v.country:"",D=v.place||v.area&&(l.areas||[]).find($=>$.id===v.area)?.site||w||"Not set",E=c.exports,B=Na(e),Y=E?"JSON. Saved keys are left out.":`${a(Q(e,"exports").text)}${B?` Last export available until ${a(la(e.exportGraceUntil))}.`:""} <a href="#/billing">${B?"Open Billing":"See plans"}</a>`,P=Da(e)&&r,G=P?"":"Only an owner can clear browser data.",A=!!(e.email||e.name||e.plan!=="free"||e.chatPlan),p=A&&Da(e)&&r,C=$=>l.settingsNote&&l.noteAt===$?`<p class="hint mt8" role="status">${a(l.settingsNote)}</p>`:"";return`<div class="stack">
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
        <label class="grow"><span class="field-label">Workspace name</span><input class="input" id="ws-input" data-field="ws-name" data-ws-value="${a(n)}" type="text" maxlength="60" autocomplete="off" enterkeyhint="done" value="${a(b)}"${y?"":" disabled"}></label>
        <button type="button" class="btn ${S?"btn-primary":"btn-quiet"}" data-action="save-workspace"${S?"":' disabled aria-disabled="true"'}>Save name</button>
      </div>
      ${f?`<p class="hint mt8">${f}</p>`:'<p class="hint mt8">Shown in the top bar.</p>'}
      ${C("workspace")}
    </section>
    <section class="panel" aria-label="Default region">
      <div class="panel-head"><h2 class="section-title">Default region</h2><span class="pill ${D==="Not set"?"pill-optional":"pill-measured"}">${a(D)}</span></div>
      <p class="hint">Sets the region for Results and Regions.</p>
      <div class="location-grid mt12">
        <label><span class="field-label">Country</span><select class="input" id="set-country" data-setting="region-country"${r?"":" disabled"}>${x}</select></label>
        ${k}
      </div>
      ${C("region")}
    </section>
    <section class="panel" aria-label="Units">
      <div class="panel-head"><h2 class="section-title">Display units</h2><span class="pill pill-optional">Metric</span></div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Units</span><select class="input" id="set-units" disabled aria-disabled="true"><option value="metric">Metric: kWh, L, kg CO2</option></select></label>
      </div>
      <p class="hint mt8">Wh or kWh, mL or L, g or kg.</p>
    </section>
    <section class="panel" aria-label="Export all data">
      <div class="panel-head"><h2 class="section-title">Export all data</h2><span class="pill ${E?"pill-measured":"pill-optional"}">${E?"Included":"Locked"}</span></div>
      <p class="hint">${Y}</p>
      <p class="mt12"><button type="button" class="btn btn-secondary" data-action="export-all"${E?"":' disabled aria-disabled="true"'}>Export all data (JSON)</button></p>
      ${C("export")}
    </section>
    <section class="panel" aria-label="Clear browser data">
      <div class="panel-head"><h2 class="section-title">Clear browser data</h2><span class="pill pill-rejected">Cannot be undone</span></div>
      <p class="hint">Removes saved results, keys, plan, receipts, Inbox items and settings. Opens in a clean Free state.</p>
      ${P&&l.confirmClear?`<div class="confirm-row mt12"><p class="hint grow">Clear everything stored by Kleen in this browser?</p>${E?'<button type="button" class="btn btn-secondary" data-action="export-all">Export all data first (JSON)</button>':""}<button type="button" class="btn btn-danger" data-action="clear-confirm">Clear everything</button><button type="button" class="btn btn-secondary" data-action="clear-cancel">Cancel</button></div>`:`<p class="mt12"><button type="button" class="btn btn-danger" data-action="clear-ask"${P?"":' disabled aria-disabled="true"'}>Clear browser data</button></p>`}
      ${G?`<p class="hint mt8">${a(G)}</p>`:""}
    </section>
    <section class="panel" aria-label="Delete account">
      <div class="panel-head"><h2 class="section-title">Delete account</h2>${A?'<span class="pill pill-rejected">Cannot be undone</span>':'<span class="pill pill-optional">None</span>'}</div>
      ${A?`<p class="hint">Deletes ${a(e.email||"this account")} and all Kleen data in this browser. Theme choice stays.</p>
          ${p?l.confirmDelete?'<div class="confirm-row mt12"><p class="hint grow">Delete this account and all Kleen account data in this browser? This cannot be undone.</p><button type="button" class="btn btn-danger" data-action="delete-account-confirm">Delete account and data</button><button type="button" class="btn btn-secondary" data-action="delete-account-cancel">Cancel</button></div>':'<p class="mt12"><button type="button" class="btn btn-danger" data-action="delete-account-ask">Delete account</button></p>':'<p class="hint mt8">Only an owner can delete the account.</p>'}`:'<p class="hint">No account is stored in this browser.</p>'}
    </section>
  </div>`}function Pt(l){let e=bt(),c=e.items,u=ht(e),r=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Inbox</h1>
    <p class="lead">App notifications, newest first.</p>
  </div>`;if(!c.length)return`<div class="stack">
      ${r}
      <section class="panel empty-state" aria-label="No notifications">
        <h2 class="panel-title">No notifications yet.</h2>
        <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
      </section>
    </div>`;let y=X(),f=c.map(n=>{let h=!n.read,b=n.text;if(n.kind==="saved"&&/Saved one result|Region:|Model routing:|No region selected/.test(n.text)){let m=/^Result saved for (\d{4}-\d{2}-\d{2}) to (\d{4}-\d{2}-\d{2})$/.exec(n.title),N=m?y.find(k=>k.range&&k.range.from===m[1]&&k.range.to===m[2]&&k.result&&k.result.totals):null,x=N?ut(N.result):"";x&&(b=x)}let S="";n.action&&n.action.href?S=`<a class="linkbtn" href="${a(n.action.href)}" data-action="inbox-open-link" data-id="${a(n.id)}">${a(n.action.label)}</a>`:n.action&&n.action.action&&(S=`<button type="button" class="linkbtn" data-action="${a(n.action.action)}" data-id="${a(n.id)}">${a(n.action.label)}</button>`);let v=h?`<button type="button" class="linkbtn" data-action="inbox-read" data-id="${a(n.id)}">Mark read</button>`:'<span class="inbox-read-state">Read</span>';return`<li class="inbox-item${h?" is-unread":""}">
      <span class="inbox-ico" aria-hidden="true">${$t(n.kind)}</span>
      <div class="inbox-main">
        <div class="inbox-top">
          <h3 class="inbox-title">${a(n.title)}</h3>
          ${h?'<span class="inbox-unread"><span class="inbox-dot" aria-hidden="true"></span>Unread</span>':""}
        </div>
        <p class="inbox-text">${a(b)}</p>
        <div class="inbox-meta">
          <time datetime="${a(n.at)}">${a(vt(n.at))}</time>
          <span class="inbox-actions">${S}${v}</span>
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
      ${l&&l.inboxNote?`<p class="hint inbox-note" role="status">${a(l.inboxNote)}</p>`:""}
      <ul class="inbox-list" role="list">${f}</ul>
    </section>
  </div>`}export{Ma as CARBON_PORTFOLIOS,Dt as lockPanel,Lt as viewBilling,Tt as viewCarbon,It as viewCheckout,Ct as viewDashboard,Pt as viewInbox,Rt as viewIntegrations,Mt as viewSettings,Et as viewTeam};
