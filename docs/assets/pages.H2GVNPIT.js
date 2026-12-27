import{a as q,b as Ca,d as yt,e as da,f as Ta}from"./chunk.WODD53F7.js";import{a as gt}from"./chunk.FLQ2JNXD.js";import{b as ut,c as bt,i as ht,j as $t,k as vt,l as ft}from"./chunk.56GSLXAC.js";import"./chunk.3BHV7IKO.js";import{A as qa,B as ct,D as ra,E as rt,G as Sa,H as aa,J as Na,M as dt,N as Va,O as Da,P as pt,a as Xa,b as X,c as L,d as at,l as tt,m as _,n as st,o as et,p as nt,q as Ha,r as ka,s as wa,t as va,u as xa,v as lt,w as ot,x as it,y as Ka,z as G}from"./chunk.TG2QBFRB.js";import"./chunk.4Q5HE5QJ.js";import{d as mt,f as Ya}from"./chunk.4C2DYMQE.js";import{a,b as Q,d as T,g as ca,h as za,i as Fa,j as ea,k as Qa,l as na,p as fa}from"./chunk.7UU5SSWB.js";import{a as z,b as Ja}from"./chunk.RRHUPC23.js";var kt=864e5;function pa(n){if(!n)return"";let e=new Date(n);return Number.isNaN(e.getTime())?"":e.toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric"})}function wt(n){let e=String(n||"");if(!e)return"";let c=new Date(e.length===10?e+"T00:00:00Z":e);return Number.isNaN(c.getTime())?e.slice(0,10):c.toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"})}function _a(n,e="Not published"){let c=String(n??"").trim();return!c||/^Missing:/i.test(c)?e:c}function K(n,e){return`<div class="kv"><span class="k">${a(n)}</span><span class="v">${e}</span></div>`}function Ra(n){let e=G(n);return e?`<section class="panel role-banner" aria-label="Role limits"><p class="hint">${a(e)}</p></section>`:""}function Oa(n,e,c,b){let r=T(c,e);return`<div class="stat">
    <div class="stat-head"><span class="stat-name">${a(n)}</span><span class="pill pill-estimated">Estimated</span></div>
    <div class="stat-big"><span class="stat-num">${r.midNum}</span> <span class="stat-unit">${a(r.unit)}</span></div>
    <div class="stat-range">Range ${r.range}</div>
    ${b?`<div class="stat-src">${b}</div>`:""}
  </div>`}async function Dt(n,e,c){let b=_(e),r=Qa(),y=aa(),$=ra(e,y),l=n.dash||{preset:"30d",trend:"day"},h=na(r,-29),u=r;if(l.preset==="7d")h=na(r,-6);else if(l.preset==="all")h="0000-01-01";else if(l.preset==="custom"){if(h=fa(l.from)?l.from:na(r,-29),u=fa(l.to)?l.to:r,h>u){let t=h;h=u,u=t}u>r&&(u=r)}let S=!1;if(b.historyDays){let t=ct(e);h<t&&(h=t,S=!0)}let x=dt($,h,u),p=Na(x),N=x.length-p.length,w=Da(p),k=l.trend==="week"?"week":"day",g=pt(p,k),R=p.map(t=>t.day||String(t.savedAt||"").slice(0,10)).filter(fa).sort(),j=l.preset==="all"&&!S&&R.length?R[0]:h,M=y.length-$.length,V=S||M>0,U=`<div class="period-row">
    <div class="seg" role="group" aria-label="Dashboard period">
      <button type="button" data-action="dash-period" data-value="7d" aria-pressed="${l.preset==="7d"}">7 days</button>
      <button type="button" data-action="dash-period" data-value="30d" aria-pressed="${l.preset==="30d"}">30 days</button>
      <button type="button" data-action="dash-period" data-value="all" aria-pressed="${l.preset==="all"}">All</button>
      <button type="button" data-action="dash-period" data-value="custom" aria-pressed="${l.preset==="custom"}">Custom</button>
    </div>
    <div class="seg" role="group" aria-label="Trend by">
      <button type="button" data-action="dash-trend" data-value="day" aria-pressed="${k==="day"}">By day</button>
      <button type="button" data-action="dash-trend" data-value="week" aria-pressed="${k==="week"}">By week</button>
    </div>
    ${l.preset==="custom"?`<div class="custom-dates">
      <label><span class="field-label">From</span><input class="input" type="date" id="dash-from" data-dash-date="from" value="${a(l.from||na(r,-29))}" max="${r}"></label>
      <label><span class="field-label">To</span><input class="input" type="date" id="dash-to" data-dash-date="to" value="${a(l.to||r)}" max="${r}"></label>
    </div>`:""}
  </div>`,Z=x.length===0?"":` Showing ${x.length} of ${y.length} saved ${y.length===1?"result":"results"}${b.historyDays?` from ${a(h)} to ${a(u)}`:""}.`,B=V?`<section class="panel lock-box" aria-label="Plan history limits">
        <p class="hint">${b.historyDays?`Free keeps ${b.historyDays} days of history and ${b.maxSavedResults} saved results.`:""}${Z} <a href="#/billing">See plans</a></p>
      </section>`:"",E=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Dashboard</h1>
    <p class="lead">Usage from saved results${x.length?` (${a(j)} to ${a(u)})`:""}.</p>
  </div>`,P=new Date().getMonth()===11?`<section class="panel wrapped-card" aria-label="Wrapped">
        <div class="panel-head"><h2 class="section-title">Wrapped ${new Date().getFullYear()}</h2><span class="pill pill-optional">December</span></div>
        <p class="hint">Your year in saved results.</p>
        <p class="mt12"><a class="btn btn-primary" href="#/wrapped/${new Date().getFullYear()}" data-focus="open-wrapped">Open Wrapped ${new Date().getFullYear()}</a></p>
      </section>`:"";if($.length===0){let t=y.length>0,o=t?`${y.length} saved ${y.length===1?"result":"results"} outside your plan limits.${b.historyDays?` Free keeps the newest ${b.maxSavedResults} from the last ${b.historyDays} days.`:""}`:"",s=t?`${o}${n.savedNote?` ${n.savedNote}`:""}`:n.savedNote||"",i=t?`<section class="panel empty-state" aria-label="Saved results outside plan limits">
          <h2 class="panel-title">No saved results to show.</h2>
          <p class="hint mt8">${a(s)}</p>
          <p class="mt16"><a class="btn btn-primary" href="#/billing">See plans</a></p>
        </section>`:`<section class="panel empty-state" aria-label="No saved results">
          <h2 class="panel-title">No saved results yet.</h2>
          ${s?`<p class="hint mt8" role="status">${a(s)}</p>`:""}
          <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
        </section>`,f=(await gt(c,{title:"Example estimate"})).replace(/<div class="stat-big">([^<]+)<\/div>/g,(C,H)=>{let Y=H.lastIndexOf(" ");return Y<0?C:`<div class="stat-big"><span class="example-num">${H.slice(0,Y)}</span> <span class="stat-unit">${H.slice(Y+1)}</span></div>`});return`<div class="stack">
      ${E}
      ${i}
      ${f}
      ${P}
    </div>`}if(x.length===0)return`<div class="stack">
      ${E}
      <section aria-label="Dashboard period">${U}</section>
      ${B}
      <section class="panel empty-state" aria-label="No saved results in period">
        <h2 class="panel-title">No saved results in this period.</h2>
        <p class="hint mt8">${$.length} saved ${$.length===1?"result":"results"} in total.</p>
        <p class="mt16"><button type="button" class="btn btn-primary" data-action="dash-period" data-value="all">Show all saved results</button></p>
      </section>
      ${P}
    </div>`;let O=w.totals,m=`<section class="panel" aria-label="Totals for the chosen period">
    <div class="panel-head"><h2 class="section-title">Totals</h2><span class="pill pill-measured">${O.count} counted</span></div>
    <div class="stats">
      ${Oa("Energy","energy",O.energy,"")}
      ${Oa("Water","water",O.water,"")}
      ${Oa("CO2","co2",O.co2,"")}
    </div>
    <p class="hint mt12">Counted: ${ca(O.tokens.total)} tokens (in ${ca(O.tokens.in)}, out ${ca(O.tokens.out)})${O.requests!=null?`, ${za(O.requests)} measured requests`:""}.${N>0?` ${N} overlapping ${N===1?"result counts":"results count"} once.`:""} <a class="inline-link" href="${z("/kleen/mockup/method/")}">Method</a></p>
  </section>`,v=Math.max(...g.map(t=>t.energy.mid),0),I=new Map(g.map(t=>[t.key,t])),la=h,ma=u;l.preset==="all"&&!S&&(la=R[0]||r,ma=r);let oa=[];if(k==="week"){let t=Va(la),o=Va(ma),s=0;for(;t<=o&&s<3e3;)oa.push(t),t=na(t,7),s++}else{let t=la,o=0;for(;t<=ma&&o<4e3;)oa.push(t),t=na(t,1),o++}let D=oa.map(t=>({key:t,bucket:I.get(t)||{key:t,count:0,energy:{low:0,mid:0,high:0}}})),ia=t=>new Date(t+"T00:00:00Z"),Ea=t=>{let o=ia(t);return Number.isNaN(o.getTime())?t:o.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric",timeZone:"UTC"})},ya=t=>{let o=ia(t);return Number.isNaN(o.getTime())?t:`Week of ${o.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric",timeZone:"UTC"})}`},J=t=>{let o=ia(t);return Number.isNaN(o.getTime())?t:o.toLocaleDateString("en-US",{month:"short",day:"numeric",timeZone:"UTC"})},Ia=t=>{let o=ia(t);return Number.isNaN(o.getTime())?t:o.toLocaleDateString("en-US",{month:"short",timeZone:"UTC"})},W=D.length,ua=[];D.forEach((t,o)=>{t.bucket.count>0&&ua.push(o)});let ta=ua.length===1,A=new Set,F=new Map,sa=new Map,ba=new Set,ga=new Set(D.map(t=>t.key.slice(0,4))).size>1;if(k==="day"&&l.preset==="all"&&W>1){let t=[],o="";D.forEach((s,i)=>{let d=s.key.slice(0,7);d!==o&&(t.push(i),o=d)}),t.forEach((s,i)=>{A.add(s),F.set(s,Ia(D[s].key)),ga&&(i===0||D[s].key.slice(5,7)==="01")&&sa.set(s,D[s].key.slice(0,4)),t.length>12&&i%2===1&&ba.add(s)})}else if(W<=8)D.forEach((t,o)=>{A.add(o),F.set(o,J(t.key))});else{let t=Math.min(6,W);for(let o=0;o<t;o++){let s=t>1?Math.round(o*(W-1)/(t-1)):0;A.add(s),F.set(s,J(D[s].key))}}if(W===1&&(A.add(0),F.set(0,J(D[0].key))),ta){let t=ua[0];if(W===1)A.add(0),F.set(0,J(D[0].key));else if(A.has(t))F.set(t,J(D[t].key));else{let o=-1,s=1/0;A.forEach(i=>{let d=Math.abs(i-t);d<s&&(s=d,o=i)}),o>=0&&s<=Math.max(2,Math.round(W/12))&&(A.delete(o),F.delete(o),sa.delete(o),ba.delete(o)),A.add(t),F.set(t,J(D[t].key))}ga&&sa.set(t,D[t].key.slice(0,4))}let Ga=D.map(t=>{let o=t.bucket;if(!o||!o.count)return'<div class="trend-slot" aria-hidden="true"></div>';let s=T(o.energy,"energy"),i=v>0?Math.max(2,Math.round(o.energy.mid/v*100)):2,d=k==="week"?ya(t.key):Ea(t.key),f=`${d}: ${s.mid} energy, range ${s.range}${o.count>1?`, ${o.count} saved results`:""}`;return`<div class="trend-slot"><button type="button" class="trend-bar" aria-label="${a(f)}"><span class="trend-tip"><span class="trend-tip-date">${a(d)}</span><span class="trend-tip-value">${a(s.mid)}</span></span><span class="trend-stack" style="height:${i}%">${ta?`<span class="trend-single-val">${a(s.mid)}</span>`:""}<span class="trend-fill"></span></span></button></div>`}).join(""),Ma=D.map((t,o)=>{let s=["trend-tick",o===0?"is-first":"",o===W-1?"is-last":"",ba.has(o)?"is-thin":""].filter(Boolean).join(" "),i=A.has(o),d=i?`<span class="trend-tick-main">${a(F.get(o)||"")}</span>`:"",f=i&&sa.has(o)?`<span class="trend-tick-yr">${a(sa.get(o))}</span>`:"";return`<span class="${s}">${d}${f}</span>`}).join(""),ha=g.map(t=>{let o=T(t.energy,"energy"),s=T(t.water,"water"),i=T(t.co2,"co2"),d=k==="week"?`Week of ${t.key}`:t.key;return`<tr>
      <td class="num stack-lead-a" data-label="${k==="week"?"Week starting":"Day"}">${a(d)}</td>
      <td class="r num stack-pair" data-label="Saved"><span class="stack-val">${t.count}</span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${o.mid}<span class="range">${o.rangeNum} ${o.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${s.mid}<span class="range">${s.rangeNum} ${s.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${i.mid}<span class="range">${i.rangeNum} ${i.unit}</span></span></td>
    </tr>`}).join(""),Aa=`<section class="panel trend-panel" aria-label="Trend">
    <div class="panel-head"><h2 class="section-title">Trend by ${k}</h2><span class="pill pill-estimated">Estimated</span></div>
    <div class="trend-chart" role="group" aria-label="Energy by ${k} chart">
      <span class="trend-hint" aria-hidden="true">Hover or focus a bar for the date and value.</span>
      <div class="trend-plot">
        <div class="trend-grid" style="--trend-cols:${W}">${Ga}</div>
      </div>
      <div class="trend-axis" style="--trend-cols:${W}" aria-hidden="true">${Ma}</div>
    </div>
    <div class="table-wrap stack-wrap mt12">
      <table class="table stack-table">
        <caption class="sr-only">Saved results trend by ${k}</caption>
        <thead><tr><th scope="col">${k==="week"?"Week starting":"Day"}</th><th scope="col" class="r">Saved</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${ha}</tbody>
      </table>
    </div>
  </section>`,Ua=w.models.slice(0,5).map(t=>{let o=T(t.energy,"energy"),s=T(t.water,"water"),i=T(t.co2,"co2");return`<tr>
      <td class="stack-lead-a" data-label="Model"><span class="model-name">${a(Ya(t.model))}</span><span class="sub">${a(mt(t.provider))}</span></td>
      <td class="r num stack-pair" data-label="Tokens"><span class="stack-val">${ca(t.tokens)}<span class="range">${Fa(t.share)} of tokens</span></span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${o.mid}<span class="range">${o.rangeNum} ${o.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${s.mid}<span class="range">${s.rangeNum} ${s.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${i.mid}<span class="range">${i.rangeNum} ${i.unit}</span></span></td>
    </tr>`}).join(""),$a=`<section class="panel" aria-label="Top models">
    <div class="panel-head"><h2 class="section-title">Top models</h2><span class="pill pill-estimated">Estimated</span></div>
    ${w.models.length===0?'<p class="hint">No model rows in these saved results.</p>':`<div class="table-wrap stack-wrap">
      <table class="table stack-table">
        <caption class="sr-only">Top models by energy use</caption>
        <thead><tr><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${Ua}</tbody>
      </table>
    </div>`}
  </section>`,Pa=w.regions.slice(0,5).map(t=>{let o=T(t.energy,"energy"),s=T(t.water,"water"),i=T(t.co2,"co2");return`<tr>
      <td class="stack-lead-a" data-label="Data center"><span class="model-name">${a(t.name)}</span><span class="sub">${a(t.operator)} · ${a(t.region||t.country)}</span></td>
      <td class="r num stack-pair" data-label="Token share"><span class="stack-val">${Fa(t.share)}<span class="range">of tokens</span></span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${o.mid}<span class="range">${o.rangeNum} ${o.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${s.mid}<span class="range">${s.rangeNum} ${s.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${i.mid}<span class="range">${i.rangeNum} ${i.unit}</span></span></td>
    </tr>`}).join(""),ja=`<section class="panel" aria-label="Top regions">
    <div class="panel-head"><h2 class="section-title">Top regions</h2><span class="pill pill-estimated">Likely</span></div>
    ${w.regions.length===0?'<p class="hint">No region rows in these saved results.</p>':`<div class="table-wrap stack-wrap">
      <table class="table stack-table">
        <caption class="sr-only">Top data centers by energy use</caption>
        <thead><tr><th scope="col">Data center</th><th scope="col" class="r">Token share</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${Pa}</tbody>
      </table>
    </div>`}
  </section>`,Ba=x.map(t=>{let o=t.result&&t.result.region,s=o&&o.mode==="selected"?` · Region ${a(o.name||o.code)}`:"",i=t.result&&t.result.routing||t.routing||null,d=i&&i.pair?i.pair:"",f=i&&i.line?String(i.line).replace(/(using your region):\s*[^·]+/g,"$1"):"",C=d?`Period ${a(t.range.from)} to ${a(t.range.to)} · ${a(d)}`:`Period ${a(t.range.from)} to ${a(t.range.to)}${s}`,H=T(t.energy,"energy"),Y=T(t.water,"water"),Wa=T(t.co2,"co2"),xt=(t.models||[]).map(Nt=>Ya(Nt)).join(", ")||"Unknown model",St=n.confirmDeleteId===t.id?`<tr class="confirm-row stack-confirm">
      <td colspan="7" class="stack-span">
        <div class="confirm-row-in">
          <p class="hint grow">Delete this saved result (${a(t.range.from)} to ${a(t.range.to)})? This cannot be undone.</p>
          <div class="row-actions">
            ${ka(e,"exports")?`<button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="json" data-id="${a(t.id)}">Export first (JSON)</button><button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="csv" data-id="${a(t.id)}">Export first (CSV)</button>`:""}
            <button type="button" class="btn btn-danger btn-sm" data-action="delete-saved-confirm" data-id="${a(t.id)}">Delete</button>
            <button type="button" class="btn btn-secondary btn-sm" data-action="delete-saved-cancel">Cancel</button>
          </div>
        </div>
      </td>
    </tr>`:"";return`<tr>
      <td class="num stack-lead-a" data-label="Saved">${a(t.day||String(t.savedAt).slice(0,10))}</td>
      <td class="stack-pair" data-label="Model"><span class="stack-val"><span class="model-name">${a(xt)}</span><span class="sub" data-saved-pair="${a(d)}">${C}</span>${f?`<span class="sub" data-saved-routing="${a(f)}">${a(f)}</span>`:""}</span></td>
      <td class="r num stack-pair" data-label="Tokens"><span class="stack-val">${ca(t.tokens&&t.tokens.total||0)}</span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${H.mid}<span class="range">${H.rangeNum} ${H.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${Y.mid}<span class="range">${Y.rangeNum} ${Y.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${Wa.mid}<span class="range">${Wa.rangeNum} ${Wa.unit}</span></span></td>
      <td class="r stack-action"><div class="row-actions"><button type="button" class="btn btn-secondary btn-sm" data-action="open-saved" data-id="${a(t.id)}">Open</button><button type="button" class="btn btn-quiet btn-sm" data-action="delete-saved-ask" data-id="${a(t.id)}">Delete</button></div></td>
    </tr>${St}`}).join(""),Za=`<section class="panel" aria-label="Saved results">
    <div class="panel-head"><h2 class="section-title">Saved results</h2><span class="pill pill-measured">${x.length}</span></div>
    ${n.savedNote?`<p class="hint mt8" role="status">${a(n.savedNote)}</p>`:""}
    <div class="table-wrap stack-wrap mt12">
      <table class="table stack-table saved-table">
        <caption class="sr-only">Saved results</caption>
        <thead><tr><th scope="col">Saved</th><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
        <tbody>${Ba}</tbody>
      </table>
    </div>
  </section>`;return`<div class="stack">
    ${E}
    <section aria-label="Dashboard period">${U}</section>
    ${B}
    ${m}
    ${Aa}
    <div class="dash-cols">
      ${$a}
      ${ja}
    </div>
    ${Za}
    ${P}
  </div>`}async function Ct(n,e){let c=n.integrations&&n.integrations.apps||{},b=n.fields||{},r=[{id:"slack",name:"Slack",label:"Channel",def:"#ai-footprint",opts:[["daily","Daily summary"],["weekly","Weekly summary"]]},{id:"sheets",name:"Google Sheets",label:"Spreadsheet",def:"AI footprint",opts:[["save","On save"],["daily","Daily"]]},{id:"webhook",name:"Webhook",label:"Endpoint URL",def:"https://hooks.myteam.dev/kleen",opts:[["save","On save"],["daily","Daily"]]}],y=n.intTestSaved||{};return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
      <h1>Integrations</h1>
      <p class="lead">Slack, Google Sheets and webhook settings.</p>
    </div>
    <div class="int-list">${r.map(l=>{let h=c[l.id],u=!!(h&&h.connected),S=u?"":String(b[`int-${l.id}-target`]||""),x=!u&&S.trim()!=="",p=u?h.target:S,N=u?h.when||l.opts[0][0]:b[`int-${l.id}-when`]||l.opts[0][0],w=n.integrationSaved&&n.integrationSaved.app===l.id?n.integrationsNote:"",k=u?"saved":x?"dirty":"not saved";return`<section class="int-row" aria-label="${a(l.name)}" data-status="${k}">
        <div class="int-id">
          <h2 class="int-name">${a(l.name)}</h2><span class="int-state">${u?"Saved":x?"Unsaved changes":"Not saved"}</span>
        </div>
        <div class="int-form">
          <label><span class="field-label">${a(l.label)}</span><input class="input" id="int-${l.id}-target" data-field="int-${l.id}-target" type="${l.id==="webhook"?"url":"text"}" inputmode="${l.id==="webhook"?"url":"text"}" enterkeyhint="done" value="${a(p)}" placeholder="Example: ${a(l.def)}" autocomplete="off"${u?" disabled":""}></label>
          <label><span class="field-label">When</span><select class="input" id="int-${l.id}-when" data-field="int-${l.id}-when"${u?" disabled":""}>${l.opts.map(([g,R])=>`<option value="${g}"${N===g?" selected":""}>${R}</option>`).join("")}</select></label>
        </div>
        <div class="int-act">
          <p class="row-actions">${u?`<button type="button" class="btn btn-secondary btn-sm${y[l.id]?" btn-wrap":""}" data-action="int-test" data-id="${l.id}">${y[l.id]?"Saved to Inbox":"Save test to Inbox"}</button><button type="button" class="btn btn-quiet btn-sm" data-action="int-disconnect" data-id="${l.id}">Remove</button>`:x?`<button type="button" class="btn btn-primary btn-sm" data-action="int-connect" data-id="${l.id}">Save in browser</button>`:`<button type="button" class="btn btn-secondary btn-sm" data-action="int-connect" data-id="${l.id}" disabled aria-disabled="true">Save in browser</button>`}</p>
          ${w?`<p class="hint mt8" data-int-result role="status">${a(w)}</p>`:""}
        </div>
      </section>`}).join("")}</div>
  </div>`}var La=[["value","Value",12],["impactLite","Impact Lite",16],["impact","Impact",20]];async function Tt(n,e){let{default:c}=await import("./ledger-payments.YKKQE7UK.js"),b=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Carbon</p>
    <h1>Carbon</h1>
    <p class="lead">Estimate credits from saved results.</p>
  </div>`,r=ra(e,aa()),y=Na(r),l=Da(y).totals,h=T(l.co2,"co2"),u=l.co2.mid/1e6,S=l.co2.low/1e6,x=l.co2.high/1e6,p=m=>Q(m,3),N=l.count===0?`<section class="panel empty-state" aria-label="No saved usage">
        <h2 class="panel-title">No saved results yet.</h2>
        <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
      </section>`:`<section class="panel carbon-saved-panel" aria-label="Saved usage">
        <div class="panel-head"><h2 class="section-title">CO2 from saved results</h2><span class="pill pill-estimated">Estimated</span></div>
        <div class="stats stats-2 carbon-stats">
          <div class="stat">
            <div class="stat-head"><span class="stat-name">CO2 from saved results</span></div>
            <div class="stat-big">${h.mid}</div>
            <div class="stat-range">Range ${h.range}</div>
          </div>
          <div class="stat">
            <div class="stat-head"><span class="stat-name">Credits to pay it off</span><span class="pill pill-optional">1 credit = 1,000 kg CO2</span></div>
            <div class="stat-big">${p(u)} ${Math.abs(u-1)<5e-4?"credit":"credits"}</div>
            <div class="stat-range">Range ${p(S)} – ${p(x)} credits</div>
          </div>
        </div>
      </section>`,w=Ca().filter(m=>m.kind==="credit"),k=w.reduce((m,v)=>m+(Number(v.tonnes)||0),0),g=w.reduce((m,v)=>m+(Number(v.amountUsd)||0),0),R=n.fields||{},j=R["cr-portfolio"]||"value",M=R["cr-tonnes"]!==void 0?R["cr-tonnes"]:"1",V=La.find(m=>m[0]===j)||La[0],U=Number(M)>0?Number(M)*V[2]:0,Z=w.map(m=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${a(da(m))}</td>
      <td class="stack-pair" data-label="Order"><span class="stack-val"><span class="model-name">${a(m.id)}</span><span class="sub">${a(m.portfolioName||m.portfolio)}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${a(Q(Number(m.tonnes)||0,3))} t</span></td>
      <td class="r num stack-pair" data-label="Amount"><span class="stack-val">${a(ea(Number(m.amountUsd)||0))}</span></td>
      <td class="stack-pair" data-label="Reference"><span class="stack-val">${a(m.referenceId||q)}</span></td>
      <td class="stack-pair" data-label="Project"><span class="stack-val">${a(m.projectName||q)}</span></td>
      <td class="stack-pair" data-label="Registry"><span class="stack-val">${a(m.registryName||q)}</span></td>
      <td class="stack-pair" data-label="Retirement date"><span class="stack-val">${a(m.retirementDate||q)}</span></td>
      <td class="r stack-action"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${a(m.id)}">Download receipt</button></td>
    </tr>`).join(""),B=c.filter(m=>m.status==="paid"),E=m=>_a(m,""),P=m=>{let v=[E(m.projectName),E(m.registryName),E(m.retirementDate)].filter(Boolean);return v.length?v.join(" · "):"Registry details not published"},O=B.map(m=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${a(wt(m.ts))}</td>
      <td class="stack-pair" data-label="Batch"><span class="stack-val"><span class="model-name">${a(m.id)}</span><span class="sub">${a(m.portfolioName||m.portfolio)}</span><span class="batch-registry-note">${a(P(m))}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${a(Number(m.paidOffKg||m.kg||0).toLocaleString("en-US",{maximumFractionDigits:4}))} kg</span></td>
      <td class="stack-pair" data-label="Reference"><span class="stack-val">${a(_a(m.referenceId))}</span></td>
    </tr>`).join("");return`<div class="stack">
    ${b}
    ${N}
    <div class="dash-cols">
      <section class="panel" aria-label="Test order">
        <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-optional">1 credit = 1 tonne CO2</span></div>
        <div class="int-form">
          <label><span class="field-label">Portfolio</span><select class="input" id="cr-portfolio" data-field="cr-portfolio">${La.map(([m,v,I])=>`<option value="${m}"${j===m?" selected":""}>${v} · $${I} per tonne</option>`).join("")}</select></label>
          <label><span class="field-label">Tonnes of CO2</span><input class="input mono" id="cr-tonnes" data-field="cr-tonnes" type="number" inputmode="decimal" enterkeyhint="done" autocomplete="off" min="0.01" step="0.01" value="${a(M)}"></label>
        </div>
        <p class="hint mt8">Test total: <strong class="mono" id="cr-total">${a(ea(U))}</strong></p>
        <p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="credits-buy">Start test order</button></p>
        ${n.creditsNote?`<p class="hint mt8" role="status">${a(n.creditsNote)}</p>`:""}
      </section>
      <section class="panel" aria-label="Test receipts">
        <div class="panel-head"><h2 class="section-title">Test receipts</h2><span class="pill pill-measured">${w.length}</span></div>
        ${w.length===0?'<p class="hint">No test orders yet.</p>':`<p class="hint">Test tonnes: <strong class="mono">${a(Q(k,3))} t</strong> · ${a(ea(g))}.</p><div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Carbon credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">CO2</th><th scope="col" class="r">Amount</th><th scope="col">Reference</th><th scope="col">Project</th><th scope="col">Registry</th><th scope="col">Retirement date</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${Z}</tbody></table></div>`}
      </section>
    </div>
    <section class="panel" aria-label="Carbon ledger">
      <div class="panel-head"><h2 class="section-title">Public ledger retired batches</h2><span class="pill pill-measured">${B.length} paid</span></div>
      ${O?`<div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Public ledger retired batches</caption><thead><tr><th scope="col">Date</th><th scope="col">Batch</th><th scope="col" class="r">CO2</th><th scope="col">Reference</th></tr></thead><tbody>${O}</tbody></table></div>`:""}
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="${z("/kleen/ledger/")}">View the public ledger</a></p>
    </section>
  </div>`}function Rt(n,e){let c=e&&Array.isArray(e.members)?e.members:[];return[{id:"self",email:n.email||"Account",role:n.role,status:"active",self:!0},...c]}function Ot(n,e){let c=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Team</h1>
    <p class="lead">Members, roles and seats in this workspace.</p>
  </div>`;if(!ka(e,"teamDashboard"))return`<div class="stack">${c}
      <section class="panel lock-box" aria-label="Team is on Business">
        <div class="lock-head"><h2 class="section-title">Team is on Business</h2><span class="pill pill-optional">Locked</span></div>
        <p class="lock-line mt8">Team list, roles and ${L.business.seats} seats.</p>
        <p class="hint mt8">You are on ${a(_(e).name)}.</p>
        <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">See Business plans</a></p>
      </section>
    </div>`;let b=_(e),r=Rt(e,n.team),y=Sa(e,n.team),$=b.seats,l=typeof $=="number"&&y>=$,h=r[0],u=ot(e),S=it(e)&&va(e),x=r.map(g=>{let R=!!g.self,j;return R||!u?j=`<span class="role-tag">${a(Ka(g.role))}</span>`:j=`<select class="input input-sm" data-role-for="${a(g.id)}" aria-label="Role for ${a(g.email)}">
        <option value="owner" ${g.role==="owner"?"selected":""}>Owner</option>
        <option value="member" ${g.role==="member"?"selected":""}>Member</option>
        <option value="viewer" ${g.role==="viewer"?"selected":""}>Viewer</option>
      </select>`,`<tr>
      <td class="stack-lead-a" data-label="Person"><span class="model-name">${a(g.email)}</span>${R?'<span class="sub">You</span>':""}</td>
      <td class="stack-pair" data-label="Role"><span class="stack-val">${j}</span></td>
      <td class="stack-pair" data-label="Status"><span class="stack-val"><span class="pill ${g.status==="active"?"pill-connected":"pill-off"}">${g.status==="active"?"Active":"In team list"}</span></span></td>
      <td class="r stack-action">${!R&&u?`<button type="button" class="btn btn-quiet btn-sm" data-action="team-remove" data-id="${a(g.id)}" aria-label="Remove ${a(g.email)}">Remove</button>`:""}</td>
    </tr>`}).join(""),p=typeof $=="number"?`${y} of ${$} included ${$===1?"seat":"seats"} used.`:`${y} ${y===1?"seat":"seats"} used. Seats for ${a(b.name)} are set by custom terms.`,N=n.fields||{},w=N["team-role-select"]==="viewer"?"viewer":"member",k=va(e)?S?`<div class="invite-grid">
          <label><span class="field-label">Email</span><input class="input" id="team-email" data-field="team-email" type="email" inputmode="email" enterkeyhint="send" autocomplete="off" placeholder="name@company.com" value="${a(N["team-email"]||"")}"></label>
          <label><span class="field-label">Role</span><select class="input" id="team-role-select" data-field="team-role-select">
            <option value="member" ${w==="member"?"selected":""}>Member</option>
            <option value="viewer" ${w==="viewer"?"selected":""}>Viewer</option>
          </select></label>
          <div class="invite-act"><button type="button" class="btn btn-primary" data-action="team-invite"${l?' disabled aria-disabled="true"':""}>Add to team list</button></div>
        </div>
        ${l?`<p class="hint mt8">All included seats are in use.${typeof b.seats=="number"?" More seats are available on Enterprise.":""}</p>`:""}`:`<p class="hint">${a(G(e)||"Only owners and members can invite.")}</p>`:`<p class="hint">${a(G(e))}</p>`;return`<div class="stack">
    ${c}
    ${Ra(e)}
    <section class="panel" aria-label="Seats">
      <div class="panel-head"><h2 class="section-title">Seats</h2><span class="pill pill-measured">${a(b.name)}</span></div>
      <p class="hint">${p}</p>
      <div class="meter mt12" role="img" aria-label="${y} of ${typeof $=="number"?$:"custom"} seats used">
        <div class="meter-track"><span class="meter-fill" style="width:${typeof $=="number"?Math.min(100,Math.round(y/$*100)):y>0?100:0}%"></span></div>
        <div class="meter-meta"><span>${y} used</span><span>${typeof $=="number"?`${$} included`:"Custom terms"}</span></div>
      </div>
    </section>
    <section class="panel" aria-label="View as role">
      <div class="panel-head"><h2 class="section-title">Your role</h2></div>
      <div class="period-row mt12">
        <div class="seg" role="group" aria-label="View as role">
          ${["owner","member","viewer"].map(g=>`<button type="button" data-action="set-role" data-role="${g}" aria-pressed="${e.role===g}">${Ka(g)}</button>`).join("")}
        </div>
      </div>
      ${G(e)?`<p class="hint mt8">${a(G(e))}</p>`:""}
    </section>
    <section class="panel" aria-label="Members">
      <div class="panel-head"><h2 class="section-title">Members</h2><span class="pill pill-measured">${r.length}</span></div>
      <div class="table-wrap stack-wrap">
        <table class="table stack-table team-table">
          <caption class="sr-only">Team members</caption>
          <thead><tr><th scope="col">Email</th><th scope="col">Role</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
          <tbody>${x}</tbody>
        </table>
      </div>
      ${n.teamMemberNote?`<p class="hint mt8" role="status">${a(n.teamMemberNote)}</p>`:""}
    </section>
    <section class="panel" aria-label="Invite">
      <div class="panel-head"><h2 class="section-title">Add to team list</h2><span class="pill pill-optional">Team list</span></div>
      <div class="mt12">${k}</div>
      ${n.teamInviteNote?`<p class="hint mt8" role="status">${a(n.teamInviteNote)}</p>`:""}
    </section>
  </div>`}function Lt(n,e){let c=_(e),b=st(e),r=tt(e),y=aa(),$=ra(e,y).length,l=Object.keys(n.keys||{}).filter(s=>n.keys[s]).length,h=Sa(e,n.team),u=lt(e),S=et(e),x=nt(e),p=e.plan==="trial"?S?`<section class="panel lock-box" aria-label="Trial ended"><p class="hint">Trial ended ${a(Ha(e))}. You are on Free.</p></section>`:`<section class="panel trial-panel" aria-label="Trial countdown"><p class="hint"><strong class="k-inline">Trial:</strong> ${x} ${x===1?"day":"days"} left, ends ${a(Ha(e))}.</p></section>`:"",N=s=>Ja(s,"/kleen/#/billing"),w=r==="personal"||r==="business",k=!!e.canceled,g=e.renewalAt||(e.purchasedAt?e.purchasedAt+30*kt:null),R=e.accessEnds||g,j=pa(R),M=pa(g),V=X.indexOf(r),U=r==="business"?"personal":r==="personal"||r==="trial"?"free":"",Z=X.map(s=>{let i=L[s],d=r===s,f="";return d?f="":s==="trial"?f=r==="free"?e.signedIn?'<button type="button" class="btn btn-primary btn-sm" data-action="start-trial">Start 14 day trial</button>':`<a class="btn btn-primary btn-sm" href="${N("Trial")}">Start 14 day trial</a>`:'<button type="button" class="btn btn-quiet btn-sm" disabled aria-disabled="true" title="Trial is available on Free">Start 14 day trial</button>':s==="personal"?f=r==="business"?'<button type="button" class="btn btn-quiet btn-sm" data-action="downgrade-ask" data-plan="personal">Downgrade to Personal</button>':'<button type="button" class="btn btn-primary btn-sm" data-action="checkout-plan" data-plan="personal">Choose Personal</button>':s==="business"?f='<button type="button" class="btn btn-primary btn-sm" data-action="checkout-plan" data-plan="business">Choose Business</button>':s==="free"?f=e.signedIn&&V>X.indexOf("free")?'<button type="button" class="btn btn-quiet btn-sm" data-action="downgrade-ask" data-plan="free">Switch to Free</button>':"":f=`<a class="btn btn-secondary btn-sm" href="${z("/kleen/contact/")}">Contact Kleen</a>`,`<div class="plan-card${d?" is-current":""}" role="group" aria-label="${a(i.name)} plan${d?", current plan":""}">
      <span class="plan-top"><span class="plan-name">${a(i.name)}</span></span>
      <span class="plan-who">${a(i.who)}</span>
      <span class="plan-price">${a(i.price)}</span>
      <div class="plan-act">${d?'<span class="plan-current">Current</span>':f}</div>
    </div>`}).join(""),B=e.signedIn&&e.role!=="owner"?G(e)||"Only an owner can change the plan.":"";function E(s,i,d=null,f=!1){let C=typeof d=="number";return`<div class="usage-row${C?" has-meter":""}">
      <div class="usage-top">
        <span class="usage-name">${a(s)}</span>
        ${f?'<span class="pill pill-optional">Locked</span>':""}
        ${C?`<span class="usage-meter" aria-hidden="true"><span style="width:${d}%"></span></span>`:""}
        <span class="usage-val num">${a(i)}</span>
      </div>
    </div>`}let P=c.maxSavedResults,O=typeof P=="number",m=O&&P>0?Math.min(100,Math.round($/P*100)):null,v=O?`${$} / ${P}`:`${$} / Unlimited`,I=c.historyDays?`${c.historyDays} days`:"Full history",la=typeof c.seats=="number",ma=c.teamDashboard&&la&&c.seats>0?Math.min(100,Math.round(h/c.seats*100)):null,oa=!c.teamDashboard,D=!c.apiKeys,ia=oa?"Business and above":la?`${h} / ${c.seats}`:`${h} / Custom seats`,Ea=c.apiKeys?`${l} connected`:"Trial and above",ya=wa(e),J=!c.exports,Ia=c.exports?"On":ya?"Last export only":"Trial and above",W=`<section class="panel" aria-label="Usage against plan limits">
    <div class="panel-head"><h2 class="section-title">Usage against plan limits</h2></div>
    <div class="usage-list">
      ${E("Saved results",v,m)}
      ${E("History kept",I)}
      ${E("Seats in team list",ia,ma,oa)}
      ${E("Provider keys",Ea,null,D)}
      ${E("Exports",Ia,null,J)}
    </div>
  </section>`,ua='<svg class="cmp-mark" role="img" aria-label="Yes" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',ta='<svg class="cmp-mark is-no" role="img" aria-label="No" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 6l12 12M18 6l-12 12"/></svg>',A=s=>s?ua:ta,F=[["Who it is for",s=>a(s.who)],["Price",s=>a(s.price)],["Account",s=>a(s.account)],["Enter tokens by hand",()=>A(!0)],["Provider keys",s=>A(s.apiKeys)],["History kept",s=>a(s.historyDays?`${s.historyDays} days`:"Full")],["Saved results",s=>a(s.maxSavedResults?String(s.maxSavedResults):"Unlimited")],["Exports (JSON and CSV)",s=>A(s.exports)],["API and SDK",()=>ta],["Integrations",()=>ta],["Carbon credit purchase",()=>ta],["Seats in team list",s=>a(s.teamDashboard?typeof s.seats=="number"?s.id==="business"?`${s.seats} seats included`:String(s.seats):"Custom seats":"No team list")],["Team workspace and dashboard",s=>A(s.teamDashboard)]],sa=X.map(s=>{let i=L[s],d=s===r;return`<div class="mp-row${d?" is-current":""}">
      <div class="mp-head"><span class="mp-name">${a(i.name)}${d?'<span class="mp-cur">Current</span>':""}</span><span class="mp-price">${a(i.price)}</span></div>
      ${F.filter(([f])=>f!=="Price").map(([f,C])=>`<div class="mp-field"><span class="mp-label">${a(f)}</span><span class="mp-val">${C(i)}</span></div>`).join("")}
    </div>`}).join(""),ba=`<section class="panel" aria-label="Plan matrix">
    <div class="panel-head"><h2 class="section-title">Compare plans</h2><span class="pill pill-optional">Prices</span></div>
    <div class="table-wrap matrix-wrap">
      <table class="table matrix-table">
        <caption class="sr-only">Compare plans</caption>
        <thead><tr><th scope="col">Feature</th>${X.map(s=>`<th scope="col" class="${s===r?"is-current":""}">${a(L[s].name)}${s===r?'<span class="sub">Current</span>':""}</th>`).join("")}</tr></thead>
        <tbody>
          ${F.map(([s,i])=>`<tr><th scope="row">${a(s)}</th>${X.map(d=>`<td class="${d===r?"is-current":""}" data-plan="${a(L[d].name)}">${i(L[d])}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
      <div class="matrix-phones" aria-hidden="true">${sa}</div>
    </div>
  </section>`,ga=s=>{let i=c,d=L[s];if(!d)return"";let f=H=>H?"On":"Locked",C=[];return i.price!==d.price&&C.push(["Price",`${i.price} -> ${d.price}`]),i.historyDays!==d.historyDays&&C.push(["History kept",`${i.historyDays?`${i.historyDays} days`:"Full"} -> ${d.historyDays?`${d.historyDays} days`:"Full"}`]),C.push(["Saved results",`${typeof i.maxSavedResults=="number"?i.maxSavedResults:"Unlimited"} -> ${typeof d.maxSavedResults=="number"?d.maxSavedResults:"Unlimited"}`]),i.exports!==d.exports&&C.push(["Exports (JSON and CSV)",`${f(i.exports)} -> ${f(d.exports)}`]),i.apiKeys!==d.apiKeys&&C.push(["Provider keys",`${f(i.apiKeys)} -> ${f(d.apiKeys)}`]),i.teamDashboard!==d.teamDashboard&&C.push(["Team workspace and dashboard",`${f(i.teamDashboard)} -> ${f(d.teamDashboard)}`]),i.seats!==d.seats&&C.push(["Seats",`${typeof i.seats=="number"?i.seats:"Custom"} -> ${typeof d.seats=="number"?d.seats:"Custom"}`]),i.support!==d.support&&C.push(["Support",`${i.support} -> ${d.support}`]),C.map(([H,Y])=>`<tr><th scope="row">${a(H)}</th><td>${a(Y)}</td></tr>`).join("")},Ma=n.downgrade&&L[n.downgrade]&&n.downgrade!==r&&X.indexOf(n.downgrade)<V?(()=>{let s=L[n.downgrade],i=!s.exports&&c.exports?"Last export stays available for 30 days.":"";return`<section class="panel lock-box" aria-label="Downgrade preview">
      <div class="lock-head"><h2 class="section-title">Downgrade to ${a(s.name)}?</h2><span class="pill pill-optional">Before you confirm</span></div>
      <p class="hint mt8">What changes:</p>
      <div class="table-wrap mt12" tabindex="0" role="region" aria-label="Downgrade changes">
        <table class="table"><caption class="sr-only">Plan changes after downgrade</caption><thead><tr><th scope="col">Feature</th><th scope="col">Now -> After</th></tr></thead><tbody>${ga(n.downgrade)}</tbody></table>
      </div>
      <p class="hint mt8">${i}${i?" Older or over-limit data stays hidden.":""}</p>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="downgrade-confirm" data-plan="${a(n.downgrade)}">Confirm downgrade to ${a(s.name)}</button>
        <button type="button" class="btn btn-secondary" data-action="downgrade-cancel">Keep ${a(c.name)}</button>
      </div>
    </section>`})():"",ha=Ca(),Aa=ha.map(s=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${a(da(s))}</td>
      <td class="stack-pair" data-label="Order"><span class="stack-val"><span class="model-name">${a(s.id)}</span><span class="sub">${a(s.title)}</span></span></td>
      <td class="r num stack-pair" data-label="Amount"><span class="stack-val">${a(Ta(s.amountUsd))}</span></td>
      <td class="r stack-action"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${a(s.id)}">Download receipt</button></td>
    </tr>`).join(""),Ua=`<section class="panel" aria-label="Receipts">
    <div class="panel-head"><h2 class="section-title">Receipts</h2><span class="pill pill-measured">${ha.length}</span></div>
    ${ha.length===0?'<p class="hint mt8">No receipts yet.</p>':`<div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Plan and credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">Amount</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${Aa}</tbody></table></div>`}
  </section>`,$a=ft(),Pa=ya?`<section class="panel" aria-label="Last export">
    <div class="panel-head"><h2 class="section-title">Last export</h2><span class="pill pill-optional">30 day access</span></div>
    <p class="hint">Available until ${a(pa(e.exportGraceUntil))}.</p>
    ${$a?`<p class="hint mt8">${a($a.name)} · saved ${a(String($a.at||"").slice(0,10))}</p><p class="mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="export-last">Download last export</button></p>`:'<p class="hint mt8">No export file saved before the downgrade.</p>'}
  </section>`:"",ja=e.signedIn?`<p class="hint mt8">Signed in as ${a(e.email||"Account")}.</p>`:e.email?`<p class="hint mt8">Signed out. ${a(e.email)}. <a href="${at}">Sign in</a></p>`:'<p class="hint mt8">Browser only. No account yet.</p>',Ba=w?`<div class="mt12">
    ${k?`<p class="hint"><strong class="k-inline">Renewal canceled.</strong> ${a(c.name)} stays active until ${a(j)}.</p>
         <p class="mt8"><button type="button" class="btn btn-secondary btn-sm" data-action="resume-renewal">Resume renewal</button></p>`:`<p class="hint"><strong class="k-inline">Renewal:</strong> ${M?a(M):"not set"}.</p>`}
    <div class="row-actions mt12">
      ${k?"":'<button type="button" class="btn btn-secondary btn-sm" data-action="cancel-renewal">Cancel renewal</button>'}
      ${U?`<button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="${a(U)}">Downgrade to ${a(L[U].name)}</button>`:""}
    </div>
  </div>`:r==="trial"&&U?'<div class="row-actions mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="free">Downgrade to Free</button></div>':"",t=`<section class="panel" aria-label="Kleen Chat preview">
    <div class="panel-head"><h2 class="section-title">Kleen Chat</h2><span class="pill pill-optional">Preview</span></div>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="${(s=>z(`/signin?plan=${encodeURIComponent(s)}&return=${encodeURIComponent(z("/kleen/mockup/chat/"))}`))("Chat Plus")}">Open Kleen Chat</a></p>
  </section>`,o=`${c.price}.`;return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Billing</h1>
      <p class="lead">Current plan, usage and limits.</p>
    </div>
    ${p}
    <section class="panel" aria-label="Current plan">
      <div class="panel-head"><h2 class="section-title">Current plan</h2><span class="pill pill-measured">${a(c.name)}</span></div>
      <p class="hint"><strong class="k-inline">${a(c.name)}</strong> · ${a(o)}</p>
      ${ja}
      ${Ba}
      ${Ma}
    </section>
    ${Pa}
    ${Ua}
    <section class="panel" aria-label="Change plan">
      <div class="panel-head"><h2 class="section-title">Change plan</h2></div>
      ${B?`<p class="hint">${a(B)}</p>`:""}
      <div class="plan-grid mt12">${Z}</div>
    </section>
    ${W}
    ${t}
    ${ba}
  </div>`}function Et(n,e){let c=n.checkout;if(!c)return'<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Checkout</h1></div><section class="panel"><p class="hint">No checkout is open.</p><p class="mt12"><a class="btn btn-primary" href="#/billing">Go to Billing</a></p></section></div>';if(c.receiptId){let p=yt(c.receiptId);if(p){let N=Number(p.tonnes)||0,w=p.kind==="credit"?`${Q(N,3)} ${Math.abs(N-1)<5e-4?"tonne":"tonnes"} of CO2 test order (not retired)`:`${L[p.plan||"personal"]?L[p.plan||"personal"].name:"Kleen"} plan test order`;return`<div class="stack">
        <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Test receipt</h1><p class="lead">${a(p.id)}</p></div>
        <section class="panel" aria-label="Test receipt" data-receipt="${a(p.id)}">
          <div class="panel-head"><h2 class="section-title">${a(p.title)}</h2><span class="pill pill-measured">${a(p.id)}</span></div>
          <div class="mt12">
            ${K("Order number",a(p.id))}
            ${K("Test amount",a(Ta(p.amountUsd)))}
            ${K("Date",a(da(p)))}
            ${K("Item",a(w))}
            ${K("Status","Test order")}
            ${p.kind==="credit"?`${K("Reference",a(p.referenceId||q))}${K("Project",a(p.projectName||q))}${K("Registry",a(p.registryName||q))}${K("Retirement date",a(p.retirementDate||q))}`:""}
            ${p.cardLast4?K("Card",`test card ending ${a(p.cardLast4)}`):""}
          </div>
          <div class="row-actions mt12">
            <button type="button" class="btn btn-primary" data-action="download-receipt" data-id="${a(p.id)}">Download receipt</button>
            <a class="btn btn-secondary" href="#/billing">Go to Billing</a>
            ${p.kind==="credit"?'<a class="btn btn-secondary" href="#/carbon">Go to Carbon</a>':""}
          </div>
        </section>
      </div>`}}let b=c.kind==="credit",r=b?null:L[c.plan]||L.personal,y=b?Number(c.amountUsd)||0:Xa[c.plan]||0,$=b?`${Q(Number(c.tonnes)||0,3)} t CO2 test order`:`${r.name} test order`,l=Number(c.tonnes)||0,h=b?`${c.portfolioName||"Carbon"} portfolio · ${Q(l,3)} ${Math.abs(l-1)<5e-4?"tonne":"tonnes"} of CO2 at $${c.pricePerTonne} per tonne.`:`$${y} per month for the ${r.name} plan.`,u=n.fields||{},S=n.checkoutError?`<p class="key-status error mt8" role="alert">${a(n.checkoutError)}${n.checkoutOffline?' <button type="button" class="btn btn-secondary btn-sm" data-action="checkout-confirm">Retry</button>':""}</p>`:"",x=b?"#/carbon":"#/billing";return`<div class="stack checkout">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Checkout</p>
      <h1>Test checkout</h1>
      <p class="lead">${a(h)}</p>
    </div>
    <section class="panel" aria-label="Test order summary">
      <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-measured">${a($)}</span></div>
      <p class="hint mt8">Test total <strong class="mono">${a(ea(y))}</strong></p>
    </section>
    <section class="panel" aria-label="Card details">
      <div class="panel-head"><h2 class="section-title">Card</h2></div>
      <p class="hint">Test card: 4242 4242 4242 4242, any future date, any 3 digits.</p>
      <div class="int-form mt12">
        <label><span class="field-label">Name on card</span><input class="input" id="co-name" data-field="co-name" type="text" autocomplete="off" value="${a(u["co-name"]||"")}"></label>
        <label><span class="field-label">Card number</span><input class="input mono" id="co-card" data-field="co-card" type="text" inputmode="numeric" autocomplete="off" placeholder="4242 4242 4242 4242" value="${a(u["co-card"]||"")}"></label>
        <label><span class="field-label">Expiry</span><input class="input mono" id="co-exp" data-field="co-exp" type="text" inputmode="numeric" autocomplete="off" placeholder="MM/YY" maxlength="5" value="${a(u["co-exp"]||"")}"></label>
        <label><span class="field-label">CVC</span><input class="input mono" id="co-cvc" data-field="co-cvc" type="text" inputmode="numeric" autocomplete="off" placeholder="123" maxlength="4" value="${a(u["co-cvc"]||"")}"></label>
      </div>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="checkout-confirm">Confirm test order · ${a(ea(y))}</button>
        <button type="button" class="btn btn-secondary" data-action="checkout-cancel">Cancel</button>
      </div>
      ${n.checkoutError?S:""}
    </section>
  </div>`}function It(n,e){let c=_(e),b=xa(e),r=va(e),y=c.workspace&&b&&r,$=c.workspace?null:qa(e,"workspace"),l=c.workspace?b?"":"Only an owner can rename the workspace.":"",h=rt(e),u=n.fields||{},S=u["ws-name"]!==void 0?u["ws-name"]:h,x=y&&S.trim()!==h.trim(),p=n.location||{},N=new Map;for(let v of n.areas||[])v.kind!=="anchor"&&v.countryCode&&v.country&&N.set(v.countryCode,v.country);let w=[...N.entries()].sort((v,I)=>v[1].localeCompare(I[1])),k='<option value="">No country selected</option>'+w.map(([v,I])=>`<option value="${a(v)}" ${p.country===v?"selected":""}>${a(I)}</option>`).join(""),g="";if(p.country){let v=(n.areas||[]).filter(I=>I.countryCode===p.country&&I.kind!=="anchor");v.length&&(g=`<label><span class="field-label">Area</span><select class="input" id="set-area" data-setting="region-area">
        <option value="">Default area for this country</option>
        ${v.map(I=>`<option value="${a(I.id)}" ${p.area===I.id?"selected":""}>${a(I.site)}</option>`).join("")}
      </select></label>`)}let R=p.country?w.find(([v])=>v===p.country)?.[1]||p.country:"",j=p.place||p.area&&(n.areas||[]).find(v=>v.id===p.area)?.site||R||"Not set",M=c.exports,V=wa(e),U=M?null:qa(e,"exports"),Z=M?"JSON. Saved keys are left out.":V?`Last export available until ${pa(e.exportGraceUntil)}.`:"",B=xa(e)&&r,E=B?"":"Only an owner can clear browser data.",P=!!(e.email||e.name||e.plan!=="free"||e.chatPlan),O=P&&xa(e)&&r,m=v=>n.settingsNote&&n.noteAt===v?`<p class="hint mt8" role="status">${a(n.settingsNote)}</p>`:"";return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Settings</h1>
      <p class="lead">Workspace, region, units and stored data.</p>
    </div>
    ${Ra(e)}
    <section class="panel" aria-label="Tour">
      <div class="panel-head"><h2 class="section-title">Tour</h2><span class="pill pill-optional">4 steps</span></div>
      <p class="hint">Name, region, first estimate and connections.</p>
      <p class="mt12"><button type="button" class="btn btn-secondary" id="show-tour-btn" data-action="show-tour">Show the tour</button></p>
    </section>
    <section class="panel" aria-label="Workspace">
      <div class="panel-head"><h2 class="section-title">Workspace</h2>${$?`<span class="pill pill-optional">Locked</span><span class="lock-short">${a($.short)}</span>`:`<span class="pill pill-optional">${a(c.name)}</span>`}</div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Workspace name</span><input class="input" id="ws-input" data-field="ws-name" data-ws-value="${a(h)}" type="text" maxlength="60" autocomplete="off" enterkeyhint="done" value="${a(S)}"${y?"":" disabled"}></label>
        <button type="button" class="btn btn-primary" data-action="save-workspace"${x?"":' hidden disabled aria-disabled="true"'}>Save name</button>
      </div>
      ${$?`<div class="row-actions mt8"><a class="btn btn-secondary btn-sm" href="#/billing">${a($.ctaLabel)}</a></div>`:""}
      ${l?`<p class="hint mt8">${l}</p>`:$?"":'<p class="hint mt8">Shown in the top bar.</p>'}
      ${m("workspace")}
    </section>
    <section class="panel" aria-label="Default region">
      <div class="panel-head"><h2 class="section-title">Default region</h2><span class="pill ${j==="Not set"?"pill-optional":"pill-measured"}">${a(j)}</span></div>
      <p class="hint">Sets the region for Results and Regions.</p>
      <div class="location-grid mt12">
        <label><span class="field-label">Country</span><select class="input" id="set-country" data-setting="region-country"${r?"":" disabled"}>${k}</select></label>
        ${g}
      </div>
      ${m("region")}
    </section>
    <section class="panel" aria-label="Units">
      <div class="panel-head"><h2 class="section-title">Display units</h2><span class="pill pill-optional">Metric</span></div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Units</span><select class="input" id="set-units" disabled aria-disabled="true"><option value="metric">Metric: kWh, L, kg CO2</option></select></label>
      </div>
      <p class="hint mt8">Wh or kWh, mL or L, g or kg.</p>
    </section>
    <section class="panel" aria-label="Export all data">
      <div class="panel-head"><h2 class="section-title">Export all data</h2><span class="pill ${M?"pill-measured":"pill-optional"}">${M?"Included":"Locked"}</span>${U?`<span class="lock-short">${a(U.short)}</span>`:""}</div>
      ${Z?`<p class="hint">${a(Z)}</p>`:""}
      <div class="row-actions mt12">
        <button type="button" class="btn btn-secondary" data-action="export-all"${M?"":' disabled aria-disabled="true"'}>Export all data (JSON)</button>
        ${U?`<a class="btn btn-secondary" href="#/billing">${V?"Open Billing":a(U.ctaLabel)}</a>`:""}
      </div>
      ${m("export")}
    </section>
    <section class="panel" aria-label="Clear browser data">
      <div class="panel-head"><h2 class="section-title">Clear browser data</h2><span class="pill pill-rejected">Cannot be undone</span></div>
      <p class="hint">Removes saved results, keys, plan, receipts, Inbox items and settings. Opens in a clean Free state.</p>
      ${B&&n.confirmClear?`<div class="confirm-row mt12"><p class="hint grow">Clear everything stored by Kleen in this browser?</p>${M?'<button type="button" class="btn btn-secondary" data-action="export-all">Export all data first (JSON)</button>':""}<button type="button" class="btn btn-danger" data-action="clear-confirm">Clear everything</button><button type="button" class="btn btn-secondary" data-action="clear-cancel">Cancel</button></div>`:`<p class="mt12"><button type="button" class="btn btn-danger" data-action="clear-ask"${B?"":' disabled aria-disabled="true"'}>Clear browser data</button></p>`}
      ${E?`<p class="hint mt8">${a(E)}</p>`:""}
    </section>
    <section class="panel" aria-label="Delete account">
      <div class="panel-head"><h2 class="section-title">Delete account</h2>${P?'<span class="pill pill-rejected">Cannot be undone</span>':'<span class="pill pill-optional">None</span>'}</div>
      ${P?`<p class="hint">Deletes ${a(e.email||"this account")} and all Kleen data in this browser. Theme choice stays.</p>
          ${O?n.confirmDelete?'<div class="confirm-row mt12"><p class="hint grow">Delete this account and all Kleen account data in this browser? This cannot be undone.</p><button type="button" class="btn btn-danger" data-action="delete-account-confirm">Delete account and data</button><button type="button" class="btn btn-secondary" data-action="delete-account-cancel">Cancel</button></div>':'<p class="mt12"><button type="button" class="btn btn-danger" data-action="delete-account-ask">Delete account</button></p>':'<p class="hint mt8">Only an owner can delete the account.</p>'}`:'<p class="hint">No account is stored in this browser.</p>'}
    </section>
  </div>`}function Mt(n){return String(n??"").replace(/\s*·\s*/g," · ").replace(/^[ \t]+/,"").replace(/·\u00a0+$/,"")}function At(n){let e=bt(),c=e.items,b=ht(e),r=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Inbox</h1>
    <p class="lead">App notifications, newest first.</p>
  </div>`;if(!c.length)return`<div class="stack">
      ${r}
      <section class="panel empty-state" aria-label="No notifications">
        <h2 class="panel-title">No notifications yet.</h2>
        <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
      </section>
    </div>`;let y=aa(),$=c.map(l=>{let h=!l.read,u=l.text;if(l.kind==="saved"&&/Saved one result|Region:|Model routing:|No region selected/.test(l.text)){let p=/^Result saved for (\d{4}-\d{2}-\d{2}) to (\d{4}-\d{2}-\d{2})$/.exec(l.title),N=p?y.find(k=>k.range&&k.range.from===p[1]&&k.range.to===p[2]&&k.result&&k.result.totals):null,w=N?ut(N.result):"";w&&(u=w)}let S="";l.action&&l.action.href?S=`<a class="linkbtn" href="${a(l.action.href)}" data-action="inbox-open-link" data-id="${a(l.id)}">${a(l.action.label)}</a>`:l.action&&l.action.action&&(S=`<button type="button" class="linkbtn" data-action="${a(l.action.action)}" data-id="${a(l.id)}">${a(l.action.label)}</button>`);let x=h?`<button type="button" class="linkbtn" data-action="inbox-read" data-id="${a(l.id)}">Mark read</button>`:'<span class="inbox-read-state">Read</span>';return`<li class="inbox-item${h?" is-unread":""}">
      <span class="inbox-ico" aria-hidden="true">${$t(l.kind)}</span>
      <div class="inbox-main">
        <div class="inbox-top">
          <h3 class="inbox-title">${a(l.title)}</h3>
          ${h?'<span class="inbox-unread"><span class="inbox-dot" aria-hidden="true"></span>Unread</span>':""}
        </div>
        <p class="inbox-text">${a(Mt(u))}</p>
        <div class="inbox-meta">
          <time datetime="${a(l.at)}">${a(vt(l.at))}</time>
          <span class="inbox-actions">${S}${x}</span>
        </div>
      </div>
    </li>`}).join("");return`<div class="stack">
    ${r}
    <section class="panel" aria-label="Notifications">
      <div class="panel-head">
        <h2 class="section-title">Notifications</h2>
        <div class="inbox-tools">
          <span class="pill ${b?"pill-measured":"pill-optional"}">${b?`${b} unread`:"All read"}</span>
          <button type="button" class="btn btn-secondary btn-sm" data-action="inbox-read-all"${b?"":' disabled aria-disabled="true"'}>Mark all read</button>
        </div>
      </div>
      ${n&&n.inboxNote?`<p class="hint inbox-note" role="status">${a(n.inboxNote)}</p>`:""}
      <ul class="inbox-list" role="list">${$}</ul>
    </section>
  </div>`}export{La as CARBON_PORTFOLIOS,Lt as viewBilling,Tt as viewCarbon,Et as viewCheckout,Dt as viewDashboard,At as viewInbox,Ct as viewIntegrations,It as viewSettings,Ot as viewTeam};
