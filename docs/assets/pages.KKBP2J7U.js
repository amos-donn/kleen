import{a as V,b as Ca,d as gt,e as pa,f as Ra}from"./chunk.WODD53F7.js";import{a as ft}from"./chunk.FLQ2JNXD.js";import{b as bt,c as ht,i as $t,j as vt,k as yt,l as kt}from"./chunk.56GSLXAC.js";import"./chunk.3BHV7IKO.js";import{A as Va,B as rt,D as da,E as dt,G as Sa,H as ea,J as Na,M as pt,N as Ya,O as Da,P as mt,a as at,b as sa,c as E,d as tt,l as st,m as J,n as et,o as nt,p as lt,q as Ka,r as ka,s as wa,t as va,u as xa,v as ot,w as it,x as ct,y as qa,z}from"./chunk.TG2QBFRB.js";import"./chunk.4Q5HE5QJ.js";import{d as ut,f as _a}from"./chunk.4C2DYMQE.js";import{a,b as ta,d as T,g as ra,h as Qa,i as Ha,j as oa,k as Xa,l as ia,p as fa}from"./chunk.7UU5SSWB.js";import{a as aa,b as za}from"./chunk.RRHUPC23.js";var wt=864e5;function ma(n){if(!n)return"";let e=new Date(n);return Number.isNaN(e.getTime())?"":e.toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric"})}function xt(n){let e=String(n||"");if(!e)return"";let c=new Date(e.length===10?e+"T00:00:00Z":e);return Number.isNaN(c.getTime())?e.slice(0,10):c.toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"})}function Ga(n,e="Not published"){let c=String(n??"").trim();return!c||/^Missing:/i.test(c)?e:c}function H(n,e){return`<div class="kv"><span class="k">${a(n)}</span><span class="v">${e}</span></div>`}function Ta(n){let e=z(n);return e?`<section class="panel role-banner" aria-label="Role limits"><p class="hint">${a(e)}</p></section>`:""}function Oa(n,e,c,b){let d=T(c,e);return`<div class="stat">
    <div class="stat-head"><span class="stat-name">${a(n)}</span><span class="pill pill-estimated">Estimated</span></div>
    <div class="stat-big"><span class="stat-num">${d.midNum}</span> <span class="stat-unit">${a(d.unit)}</span></div>
    <div class="stat-range">Range ${d.range}</div>
    ${b?`<div class="stat-src">${b}</div>`:""}
  </div>`}async function Ct(n,e,c){let b=J(e),d=Xa(),v=ea(),$=da(e,v),l=n.dash||{preset:"30d",trend:"day"},h=ia(d,-29),u=d;if(l.preset==="7d")h=ia(d,-6);else if(l.preset==="all")h="0000-01-01";else if(l.preset==="custom"){if(h=fa(l.from)?l.from:ia(d,-29),u=fa(l.to)?l.to:d,h>u){let t=h;h=u,u=t}u>d&&(u=d)}let S=!1;if(b.historyDays){let t=rt(e);h<t&&(h=t,S=!0)}let x=pt($,h,u),m=Na(x),N=x.length-m.length,k=Da(m),f=l.trend==="week"?"week":"day",y=mt(m,f),O=m.map(t=>t.day||String(t.savedAt||"").slice(0,10)).filter(fa).sort(),B=l.preset==="all"&&!S&&O.length?O[0]:h,A=v.length-$.length,Y=S||A>0,U=`<div class="period-row">
    <div class="seg" role="group" aria-label="Dashboard period">
      <button type="button" data-action="dash-period" data-value="7d" aria-pressed="${l.preset==="7d"}">7 days</button>
      <button type="button" data-action="dash-period" data-value="30d" aria-pressed="${l.preset==="30d"}">30 days</button>
      <button type="button" data-action="dash-period" data-value="all" aria-pressed="${l.preset==="all"}">All</button>
      <button type="button" data-action="dash-period" data-value="custom" aria-pressed="${l.preset==="custom"}">Custom</button>
    </div>
    <div class="seg" role="group" aria-label="Trend by">
      <button type="button" data-action="dash-trend" data-value="day" aria-pressed="${f==="day"}">By day</button>
      <button type="button" data-action="dash-trend" data-value="week" aria-pressed="${f==="week"}">By week</button>
    </div>
    ${l.preset==="custom"?`<div class="custom-dates">
      <label><span class="field-label">From</span><input class="input" type="date" id="dash-from" data-dash-date="from" value="${a(l.from||ia(d,-29))}" max="${d}"></label>
      <label><span class="field-label">To</span><input class="input" type="date" id="dash-to" data-dash-date="to" value="${a(l.to||d)}" max="${d}"></label>
    </div>`:""}
  </div>`,Q=x.length===0?"":` Showing ${x.length} of ${v.length} saved ${v.length===1?"result":"results"}${b.historyDays?` from ${a(h)} to ${a(u)}`:""}.`,j=Y?`<section class="panel lock-box" aria-label="Plan history limits">
        <p class="hint">${b.historyDays?`Free keeps ${b.historyDays} days of history and ${b.maxSavedResults} saved results.`:""}${Q} <a href="#/billing">See plans</a></p>
      </section>`:"",M=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Dashboard</h1>
    <p class="lead">Usage from saved results${x.length?` (${a(B)} to ${a(u)})`:""}.</p>
  </div>`,I=new Date().getMonth()===11?`<section class="panel wrapped-card" aria-label="Wrapped">
        <div class="panel-head"><h2 class="section-title">Wrapped ${new Date().getFullYear()}</h2><span class="pill pill-optional">December</span></div>
        <p class="hint">Your year in saved results.</p>
        <p class="mt12"><a class="btn btn-primary" href="#/wrapped/${new Date().getFullYear()}" data-focus="open-wrapped">Open Wrapped ${new Date().getFullYear()}</a></p>
      </section>`:"";if($.length===0){let t=v.length>0,o=t?`${v.length} saved ${v.length===1?"result":"results"} outside your plan limits.${b.historyDays?` Free keeps the newest ${b.maxSavedResults} from the last ${b.historyDays} days.`:""}`:"",s=t?`${o}${n.savedNote?` ${n.savedNote}`:""}`:n.savedNote||"",i=t?`<section class="panel empty-state" aria-label="Saved results outside plan limits">
          <h2 class="panel-title">No saved results to show.</h2>
          <p class="hint mt8">${a(s)}</p>
          <p class="mt16"><a class="btn btn-primary" href="#/billing">See plans</a></p>
        </section>`:`<section class="panel empty-state" aria-label="No saved results">
          <h2 class="panel-title">No saved results yet.</h2>
          ${s?`<p class="hint mt8" role="status">${a(s)}</p>`:""}
          <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
        </section>`,g=(await ft(c,{title:"Example estimate"})).replace(/<div class="stat-big">([^<]+)<\/div>/g,(C,G)=>{let Z=G.lastIndexOf(" ");return Z<0?C:`<div class="stat-big"><span class="example-num">${G.slice(0,Z)}</span> <span class="stat-unit">${G.slice(Z+1)}</span></div>`});return`<div class="stack">
      ${M}
      ${i}
      ${g}
      ${I}
    </div>`}if(x.length===0)return`<div class="stack">
      ${M}
      <section aria-label="Dashboard period">${U}</section>
      ${j}
      <section class="panel empty-state" aria-label="No saved results in period">
        <h2 class="panel-title">No saved results in this period.</h2>
        <p class="hint mt8">${$.length} saved ${$.length===1?"result":"results"} in total.</p>
        <p class="mt16"><button type="button" class="btn btn-primary" data-action="dash-period" data-value="all">Show all saved results</button></p>
      </section>
      ${I}
    </div>`;let L=k.totals,K=`<section class="panel" aria-label="Totals for the chosen period">
    <div class="panel-head"><h2 class="section-title">Totals</h2><span class="pill pill-measured">${L.count} counted</span></div>
    <div class="stats">
      ${Oa("Energy","energy",L.energy,"")}
      ${Oa("Water","water",L.water,"")}
      ${Oa("CO2","co2",L.co2,"")}
    </div>
    <p class="hint mt12">Counted: ${ra(L.tokens.total)} tokens (in ${ra(L.tokens.in)}, out ${ra(L.tokens.out)})${L.requests!=null?`, ${Qa(L.requests)} measured requests`:""}.${N>0?` ${N} overlapping ${N===1?"result counts":"results count"} once.`:""} <a class="inline-link" href="${aa("/kleen/mockup/method/")}">Method</a></p>
  </section>`,w=Math.max(...y.map(t=>t.energy.mid),0),r=new Map(y.map(t=>[t.key,t])),R=h,q=u;l.preset==="all"&&!S&&(R=O[0]||d,q=d);let _=[];if(f==="week"){let t=Ya(R),o=Ya(q),s=0;for(;t<=o&&s<3e3;)_.push(t),t=ia(t,7),s++}else{let t=R,o=0;for(;t<=q&&o<4e3;)_.push(t),t=ia(t,1),o++}let D=_.map(t=>({key:t,bucket:r.get(t)||{key:t,count:0,energy:{low:0,mid:0,high:0}}})),ca=t=>new Date(t+"T00:00:00Z"),Ea=t=>{let o=ca(t);return Number.isNaN(o.getTime())?t:o.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric",timeZone:"UTC"})},ya=t=>{let o=ca(t);return Number.isNaN(o.getTime())?t:`Week of ${o.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric",timeZone:"UTC"})}`},X=t=>{let o=ca(t);return Number.isNaN(o.getTime())?t:o.toLocaleDateString("en-US",{month:"short",day:"numeric",timeZone:"UTC"})},Ma=t=>{let o=ca(t);return Number.isNaN(o.getTime())?t:o.toLocaleDateString("en-US",{month:"short",timeZone:"UTC"})},W=D.length,ua=[];D.forEach((t,o)=>{t.bucket.count>0&&ua.push(o)});let na=ua.length===1,P=new Set,F=new Map,la=new Map,ba=new Set,ga=new Set(D.map(t=>t.key.slice(0,4))).size>1;if(f==="day"&&l.preset==="all"&&W>1){let t=[],o="";D.forEach((s,i)=>{let p=s.key.slice(0,7);p!==o&&(t.push(i),o=p)}),t.forEach((s,i)=>{P.add(s),F.set(s,Ma(D[s].key)),ga&&(i===0||D[s].key.slice(5,7)==="01")&&la.set(s,D[s].key.slice(0,4)),t.length>12&&i%2===1&&ba.add(s)})}else if(W<=8)D.forEach((t,o)=>{P.add(o),F.set(o,X(t.key))});else{let t=Math.min(6,W);for(let o=0;o<t;o++){let s=t>1?Math.round(o*(W-1)/(t-1)):0;P.add(s),F.set(s,X(D[s].key))}}if(W===1&&(P.add(0),F.set(0,X(D[0].key))),na){let t=ua[0];if(W===1)P.add(0),F.set(0,X(D[0].key));else if(P.has(t))F.set(t,X(D[t].key));else{let o=-1,s=1/0;P.forEach(i=>{let p=Math.abs(i-t);p<s&&(s=p,o=i)}),o>=0&&s<=Math.max(2,Math.round(W/12))&&(P.delete(o),F.delete(o),la.delete(o),ba.delete(o)),P.add(t),F.set(t,X(D[t].key))}ga&&la.set(t,D[t].key.slice(0,4))}let Za=D.map(t=>{let o=t.bucket;if(!o||!o.count)return'<div class="trend-slot" aria-hidden="true"></div>';let s=T(o.energy,"energy"),i=w>0?Math.max(2,Math.round(o.energy.mid/w*100)):2,p=f==="week"?ya(t.key):Ea(t.key),g=`${p}: ${s.mid} energy, range ${s.range}${o.count>1?`, ${o.count} saved results`:""}`;return`<div class="trend-slot"><button type="button" class="trend-bar" aria-label="${a(g)}"><span class="trend-tip"><span class="trend-tip-date">${a(p)}</span><span class="trend-tip-value">${a(s.mid)}</span></span><span class="trend-stack" style="height:${i}%">${na?`<span class="trend-single-val">${a(s.mid)}</span>`:""}<span class="trend-fill"></span></span></button></div>`}).join(""),Ia=D.map((t,o)=>{let s=["trend-tick",o===0?"is-first":"",o===W-1?"is-last":"",ba.has(o)?"is-thin":""].filter(Boolean).join(" "),i=P.has(o),p=i?`<span class="trend-tick-main">${a(F.get(o)||"")}</span>`:"",g=i&&la.has(o)?`<span class="trend-tick-yr">${a(la.get(o))}</span>`:"";return`<span class="${s}">${p}${g}</span>`}).join(""),ha=y.map(t=>{let o=T(t.energy,"energy"),s=T(t.water,"water"),i=T(t.co2,"co2"),p=f==="week"?`Week of ${t.key}`:t.key;return`<tr>
      <td class="num stack-lead-a" data-label="${f==="week"?"Week starting":"Day"}">${a(p)}</td>
      <td class="r num stack-pair" data-label="Saved"><span class="stack-val">${t.count}</span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${o.mid}<span class="range">${o.rangeNum} ${o.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${s.mid}<span class="range">${s.rangeNum} ${s.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${i.mid}<span class="range">${i.rangeNum} ${i.unit}</span></span></td>
    </tr>`}).join(""),Aa=`<section class="panel trend-panel" aria-label="Trend">
    <div class="panel-head"><h2 class="section-title">Trend by ${f}</h2><span class="pill pill-estimated">Estimated</span></div>
    <div class="trend-chart" role="group" aria-label="Energy by ${f} chart">
      <span class="trend-hint" aria-hidden="true">Hover or focus a bar for the date and value.</span>
      <div class="trend-plot">
        <div class="trend-grid" style="--trend-cols:${W}">${Za}</div>
      </div>
      <div class="trend-axis" style="--trend-cols:${W}" aria-hidden="true">${Ia}</div>
    </div>
    <div class="table-wrap stack-wrap mt12">
      <table class="table stack-table">
        <caption class="sr-only">Energy trend by ${f}</caption>
        <thead><tr><th scope="col">${f==="week"?"Week starting":"Day"}</th><th scope="col" class="r">Saved</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${ha}</tbody>
      </table>
    </div>
  </section>`,Pa=k.models.slice(0,5).map(t=>{let o=T(t.energy,"energy"),s=T(t.water,"water"),i=T(t.co2,"co2");return`<tr>
      <td class="stack-lead-a" data-label="Model"><span class="model-name">${a(_a(t.model))}</span><span class="sub">${a(ut(t.provider))}</span></td>
      <td class="r num stack-pair" data-label="Tokens"><span class="stack-val">${ra(t.tokens)}<span class="range">${Ha(t.share)} of tokens</span></span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${o.mid}<span class="range">${o.rangeNum} ${o.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${s.mid}<span class="range">${s.rangeNum} ${s.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${i.mid}<span class="range">${i.rangeNum} ${i.unit}</span></span></td>
    </tr>`}).join(""),$a=`<section class="panel" aria-label="Top models">
    <div class="panel-head"><h2 class="section-title">Top models</h2><span class="pill pill-estimated">Estimated</span></div>
    ${k.models.length===0?'<p class="hint">No model rows in these saved results.</p>':`<div class="table-wrap stack-wrap">
      <table class="table stack-table">
        <caption class="sr-only">Top models by energy use</caption>
        <thead><tr><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${Pa}</tbody>
      </table>
    </div>`}
  </section>`,Ua=k.regions.slice(0,5).map(t=>{let o=T(t.energy,"energy"),s=T(t.water,"water"),i=T(t.co2,"co2");return`<tr>
      <td class="stack-lead-a" data-label="Data center"><span class="model-name">${a(t.name)}</span><span class="sub">${a(t.operator)} · ${a(t.region||t.country)}</span></td>
      <td class="r num stack-pair" data-label="Token share"><span class="stack-val">${Ha(t.share)}<span class="range">of tokens</span></span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${o.mid}<span class="range">${o.rangeNum} ${o.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${s.mid}<span class="range">${s.rangeNum} ${s.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${i.mid}<span class="range">${i.rangeNum} ${i.unit}</span></span></td>
    </tr>`}).join(""),ja=`<section class="panel" aria-label="Top regions">
    <div class="panel-head"><h2 class="section-title">Top regions</h2><span class="pill pill-estimated">Likely</span></div>
    ${k.regions.length===0?'<p class="hint">No region rows in these saved results.</p>':`<div class="table-wrap stack-wrap">
      <table class="table stack-table">
        <caption class="sr-only">Top data centers by energy use</caption>
        <thead><tr><th scope="col">Data center</th><th scope="col" class="r">Token share</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${Ua}</tbody>
      </table>
    </div>`}
  </section>`,Ba=x.map(t=>{let o=t.result&&t.result.region,s=o&&o.mode==="selected"?` · Region ${a(o.name||o.code)}`:"",i=t.result&&t.result.routing||t.routing||null,p=i&&i.pair?i.pair:"",g=i&&i.line?String(i.line).replace(/(using your region):\s*[^·]+/g,"$1"):"",C=p?`Period ${a(t.range.from)} to ${a(t.range.to)} · ${a(p)}`:`Period ${a(t.range.from)} to ${a(t.range.to)}${s}`,G=g?`${C} · ${a(g)}`:C,Z=T(t.energy,"energy"),Wa=T(t.water,"water"),Fa=T(t.co2,"co2"),St=(t.models||[]).map(Dt=>_a(Dt)).join(", ")||"Unknown model",Nt=n.confirmDeleteId===t.id?`<tr class="confirm-row stack-confirm">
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
      <td class="stack-pair" data-label="Model"><span class="stack-val"><span class="model-name">${a(St)}</span><span class="sub" data-saved-pair="${a(p)}"${g?` data-saved-routing="${a(g)}"`:""}>${G}</span></span></td>
      <td class="r num stack-pair" data-label="Tokens"><span class="stack-val">${ra(t.tokens&&t.tokens.total||0)}</span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${Z.mid}<span class="range">${Z.rangeNum} ${Z.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${Wa.mid}<span class="range">${Wa.rangeNum} ${Wa.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${Fa.mid}<span class="range">${Fa.rangeNum} ${Fa.unit}</span></span></td>
      <td class="r stack-action"><div class="row-actions"><button type="button" class="btn btn-secondary btn-sm" data-action="open-saved" data-id="${a(t.id)}">Open</button><button type="button" class="btn btn-quiet btn-sm" data-action="delete-saved-ask" data-id="${a(t.id)}">Delete</button></div></td>
    </tr>${Nt}`}).join(""),Ja=`<section class="panel" aria-label="Saved results list">
    <div class="panel-head"><h2 class="section-title">Saved results</h2><span class="pill pill-measured">${x.length}</span></div>
    ${n.savedNote?`<p class="hint mt8" role="status">${a(n.savedNote)}</p>`:""}
    <div class="table-wrap stack-wrap mt12">
      <table class="table stack-table saved-table">
        <caption class="sr-only">Saved result rows</caption>
        <thead><tr><th scope="col">Saved</th><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
        <tbody>${Ba}</tbody>
      </table>
    </div>
  </section>`;return`<div class="stack">
    ${M}
    <section aria-label="Dashboard period">${U}</section>
    ${j}
    ${K}
    ${Aa}
    <div class="dash-cols">
      ${$a}
      ${ja}
    </div>
    ${Ja}
    ${I}
  </div>`}async function Rt(n,e){let c=n.integrations&&n.integrations.apps||{},b=n.fields||{},d=[{id:"slack",name:"Slack",label:"Channel",def:"#ai-footprint",opts:[["daily","Daily summary"],["weekly","Weekly summary"]]},{id:"sheets",name:"Google Sheets",label:"Spreadsheet",def:"AI footprint",opts:[["save","On save"],["daily","Daily"]]},{id:"webhook",name:"Webhook",label:"Endpoint URL",def:"https://hooks.myteam.dev/kleen",opts:[["save","On save"],["daily","Daily"]]}],v=n.intTestSaved||{};return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
      <h1>Integrations</h1>
      <p class="lead">Slack, Google Sheets and webhook settings.</p>
    </div>
    <div class="int-list">${d.map(l=>{let h=c[l.id],u=!!(h&&h.connected),S=u?"":String(b[`int-${l.id}-target`]||""),x=!u&&S.trim()!=="",m=u?h.target:S,N=u?h.when||l.opts[0][0]:b[`int-${l.id}-when`]||l.opts[0][0],k=n.integrationSaved&&n.integrationSaved.app===l.id?n.integrationsNote:"",f=u?"saved":x?"dirty":"not saved";return`<section class="int-row" aria-label="${a(l.name)}" data-status="${f}">
        <div class="int-id">
          <h2 class="int-name">${a(l.name)}</h2><span class="int-state">${u?"Saved":x?"Unsaved changes":"Not saved"}</span>
        </div>
        <div class="int-form">
          <label><span class="field-label">${a(l.label)}</span><input class="input" id="int-${l.id}-target" data-field="int-${l.id}-target" type="${l.id==="webhook"?"url":"text"}" inputmode="${l.id==="webhook"?"url":"text"}" enterkeyhint="done" value="${a(m)}" placeholder="Example: ${a(l.def)}" autocomplete="off"${u?" disabled":""}></label>
          <label><span class="field-label">When</span><select class="input" id="int-${l.id}-when" data-field="int-${l.id}-when"${u?" disabled":""}>${l.opts.map(([y,O])=>`<option value="${y}"${N===y?" selected":""}>${O}</option>`).join("")}</select></label>
        </div>
        <div class="int-act">
          <p class="row-actions">${u?`<button type="button" class="btn btn-secondary btn-sm${v[l.id]?" btn-wrap":""}" data-action="int-test" data-id="${l.id}">${v[l.id]?"Saved to Inbox":"Save test to Inbox"}</button><button type="button" class="btn btn-quiet btn-sm" data-action="int-disconnect" data-id="${l.id}">Remove</button>`:x?`<button type="button" class="btn btn-primary btn-sm" data-action="int-connect" data-id="${l.id}">Save in browser</button>`:`<button type="button" class="btn btn-secondary btn-sm" data-action="int-connect" data-id="${l.id}" disabled aria-disabled="true">Save in browser</button>`}</p>
          ${k?`<p class="hint mt8" data-int-result role="status">${a(k)}</p>`:""}
        </div>
      </section>`}).join("")}</div>
  </div>`}var La=[["value","Value",12],["impactLite","Impact Lite",16],["impact","Impact",20]];async function Tt(n,e){let{default:c}=await import("./ledger-payments.YKKQE7UK.js"),b=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Carbon</p>
    <h1>Carbon</h1>
    <p class="lead">Estimate credits from saved results.</p>
  </div>`,d=da(e,ea()),v=Na(d),l=Da(v).totals,h=T(l.co2,"co2"),u=l.co2.mid/1e6,S=l.co2.low/1e6,x=l.co2.high/1e6,m=r=>ta(r,3),N=l.count===0?`<section class="panel empty-state" aria-label="No saved usage">
        <h2 class="panel-title">No saved results yet.</h2>
        <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
      </section>`:`<section class="panel carbon-saved-panel" aria-label="Saved usage">
        <div class="panel-head"><h2 class="section-title">CO2 from saved results</h2><span class="pill pill-estimated">Estimated</span></div>
        <div class="stats stats-2 carbon-stats">
          <div class="stat">
            <div class="stat-head"><span class="stat-name">Total CO2</span></div>
            <div class="stat-big">${h.mid}</div>
            <div class="stat-range">Range ${h.range}</div>
          </div>
          <div class="stat">
            <div class="stat-head"><span class="stat-name">Credits to pay it off</span><span class="pill pill-optional">1 credit = 1,000 kg CO2</span></div>
            <div class="stat-big">${m(u)} ${Math.abs(u-1)<5e-4?"credit":"credits"}</div>
            <div class="stat-range">Range ${m(S)} – ${m(x)} credits</div>
          </div>
        </div>
      </section>`,k=Ca().filter(r=>r.kind==="credit"),f=k.reduce((r,R)=>r+(Number(R.tonnes)||0),0),y=k.reduce((r,R)=>r+(Number(R.amountUsd)||0),0),O=n.fields||{},B=O["cr-portfolio"]||"value",A=O["cr-tonnes"]!==void 0?O["cr-tonnes"]:"1",Y=La.find(r=>r[0]===B)||La[0],U=Number(A)>0?Number(A)*Y[2]:0,Q=k.map(r=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${a(pa(r))}</td>
      <td class="stack-pair" data-label="Order"><span class="stack-val"><span class="model-name">${a(r.id)}</span><span class="sub">${a(r.portfolioName||r.portfolio)}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${a(ta(Number(r.tonnes)||0,3))} t</span></td>
      <td class="r num stack-pair" data-label="Amount"><span class="stack-val">${a(oa(Number(r.amountUsd)||0))}</span></td>
      <td class="stack-pair" data-label="Reference"><span class="stack-val">${a(r.referenceId||V)}</span></td>
      <td class="stack-pair" data-label="Project"><span class="stack-val">${a(r.projectName||V)}</span></td>
      <td class="stack-pair" data-label="Registry"><span class="stack-val">${a(r.registryName||V)}</span></td>
      <td class="stack-pair" data-label="Retirement date"><span class="stack-val">${a(r.retirementDate||V)}</span></td>
      <td class="r stack-action"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${a(r.id)}">Download receipt</button></td>
    </tr>`).join(""),j=c.filter(r=>r.status==="paid"),M=r=>Ga(r,""),I="Registry details not published",L=r=>{let R=[],q=M(r.projectName),_=M(r.registryName),D=M(r.retirementDate);return q&&R.push(`Project ${q}`),_&&R.push(`Registry ${_}`),D&&R.push(`Retired ${D}`),R.length?R.join(" · "):I},K=j.length>0&&j.every(r=>L(r)===I),w=j.map(r=>`<tr>
      <td class="num stack-lead-a" data-label="Date">${a(xt(r.ts))}</td>
      <td class="stack-pair" data-label="Batch"><span class="stack-val"><span class="model-name">${a(r.id)}</span><span class="sub">${a(r.portfolioName||r.portfolio)}</span>${K?"":`<span class="batch-registry-note">${a(L(r))}</span>`}</span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${a(Number(r.paidOffKg||r.kg||0).toLocaleString("en-US",{maximumFractionDigits:4}))} kg</span></td>
      <td class="stack-pair" data-label="Reference"><span class="stack-val">${a(Ga(r.referenceId))}</span></td>
    </tr>`).join("");return`<div class="stack">
    ${b}
    ${N}
    <div class="dash-cols">
      <section class="panel" aria-label="Test order">
        <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-optional">1 credit = 1 tonne CO2</span></div>
        <div class="int-form">
          <label><span class="field-label">Portfolio</span><select class="input" id="cr-portfolio" data-field="cr-portfolio">${La.map(([r,R,q])=>`<option value="${r}"${B===r?" selected":""}>${R} · $${q} per tonne</option>`).join("")}</select></label>
          <label><span class="field-label">Tonnes of CO2</span><input class="input mono" id="cr-tonnes" data-field="cr-tonnes" type="number" inputmode="decimal" enterkeyhint="done" autocomplete="off" min="0.01" step="0.01" value="${a(A)}"></label>
        </div>
        <p class="hint mt8">Test total: <strong class="mono" id="cr-total">${a(oa(U))}</strong></p>
        <p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="credits-buy">Start test order</button></p>
        ${n.creditsNote?`<p class="hint mt8" role="status">${a(n.creditsNote)}</p>`:""}
      </section>
      <section class="panel" aria-label="Test receipts">
        <div class="panel-head"><h2 class="section-title">Test receipts</h2><span class="pill pill-measured">${k.length}</span></div>
        ${k.length===0?'<p class="hint">No test orders yet.</p>':`<p class="hint">Test tonnes: <strong class="mono">${a(ta(f,3))} t</strong> · ${a(oa(y))}.</p><div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Carbon credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">CO2</th><th scope="col" class="r">Amount</th><th scope="col">Reference</th><th scope="col">Project</th><th scope="col">Registry</th><th scope="col">Retirement date</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${Q}</tbody></table></div>`}
      </section>
    </div>
    <section class="panel" aria-label="Carbon ledger">
      <div class="panel-head"><h2 class="section-title">Public ledger retired batches</h2><span class="pill pill-measured">${j.length} paid</span></div>
      ${K?`<p class="hint mt8 batch-registry-section-note">${a(I)}</p>`:""}
      ${w?`<div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Public ledger retired batches</caption><thead><tr><th scope="col">Date</th><th scope="col">Batch</th><th scope="col" class="r">CO2</th><th scope="col">Reference</th></tr></thead><tbody>${w}</tbody></table></div>`:""}
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="${aa("/kleen/ledger/")}">View the public ledger</a></p>
    </section>
  </div>`}function Ot(n,e){let c=e&&Array.isArray(e.members)?e.members:[];return[{id:"self",email:n.email||"Account",role:n.role,status:"active",self:!0},...c]}function Lt(n,e){let c=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Team</h1>
    <p class="lead">Members, roles and seats in this workspace.</p>
  </div>`;if(!ka(e,"teamDashboard"))return`<div class="stack">${c}
      <section class="panel lock-box" aria-label="Team is on Business">
        <div class="lock-head"><h2 class="section-title">Team is on Business</h2><span class="pill pill-optional">Locked</span></div>
        <p class="lock-line mt8">Team list, roles and ${E.business.seats} seats.</p>
        <p class="hint mt8">You are on ${a(J(e).name)}.</p>
        <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">See Business plans</a></p>
      </section>
    </div>`;let b=J(e),d=Ot(e,n.team),v=Sa(e,n.team),$=b.seats,l=typeof $=="number"&&v>=$,h=d[0],u=it(e),S=ct(e)&&va(e),x=d.map(y=>{let O=!!y.self,B;return O||!u?B=`<span class="role-tag">${a(qa(y.role))}</span>`:B=`<select class="input input-sm" data-role-for="${a(y.id)}" aria-label="Role for ${a(y.email)}">
        <option value="owner" ${y.role==="owner"?"selected":""}>Owner</option>
        <option value="member" ${y.role==="member"?"selected":""}>Member</option>
        <option value="viewer" ${y.role==="viewer"?"selected":""}>Viewer</option>
      </select>`,`<tr>
      <td class="stack-lead-a" data-label="Person"><span class="model-name">${a(y.email)}</span>${O?'<span class="sub">You</span>':""}</td>
      <td class="stack-pair" data-label="Role"><span class="stack-val">${B}</span></td>
      <td class="stack-pair" data-label="Status"><span class="stack-val"><span class="pill ${y.status==="active"?"pill-connected":"pill-off"}">${y.status==="active"?"Active":"In team list"}</span></span></td>
      <td class="r stack-action">${!O&&u?`<button type="button" class="btn btn-quiet btn-sm" data-action="team-remove" data-id="${a(y.id)}" aria-label="Remove ${a(y.email)}">Remove</button>`:""}</td>
    </tr>`}).join(""),m=typeof $=="number"?`${v} of ${$} included ${$===1?"seat":"seats"} used.`:`${v} ${v===1?"seat":"seats"} used. Seats for ${a(b.name)} are set by custom terms.`,N=n.fields||{},k=N["team-role-select"]==="viewer"?"viewer":"member",f=va(e)?S?`<div class="invite-grid">
          <label><span class="field-label">Email</span><input class="input" id="team-email" data-field="team-email" type="email" inputmode="email" enterkeyhint="send" autocomplete="off" placeholder="name@company.com" value="${a(N["team-email"]||"")}"></label>
          <label><span class="field-label">Role</span><select class="input" id="team-role-select" data-field="team-role-select">
            <option value="member" ${k==="member"?"selected":""}>Member</option>
            <option value="viewer" ${k==="viewer"?"selected":""}>Viewer</option>
          </select></label>
          <div class="invite-act"><button type="button" class="btn btn-primary" data-action="team-invite"${l?' disabled aria-disabled="true"':""}>Add to team list</button></div>
        </div>
        ${l?`<p class="hint mt8">All included seats are in use.${typeof b.seats=="number"?" More seats are available on Enterprise.":""}</p>`:""}`:`<p class="hint">${a(z(e)||"Only owners and members can invite.")}</p>`:`<p class="hint">${a(z(e))}</p>`;return`<div class="stack">
    ${c}
    ${Ta(e)}
    <section class="panel" aria-label="Seats">
      <div class="panel-head"><h2 class="section-title">Seats</h2><span class="pill pill-measured">${a(b.name)}</span></div>
      <p class="hint">${m}</p>
      <div class="meter mt12" role="img" aria-label="${v} of ${typeof $=="number"?$:"custom"} seats used">
        <div class="meter-track"><span class="meter-fill" style="width:${typeof $=="number"?Math.min(100,Math.round(v/$*100)):v>0?100:0}%"></span></div>
        <div class="meter-meta"><span>${v} used</span><span>${typeof $=="number"?`${$} included`:"Custom terms"}</span></div>
      </div>
    </section>
    <section class="panel" aria-label="View as role">
      <div class="panel-head"><h2 class="section-title">Your role</h2></div>
      <div class="period-row mt12">
        <div class="seg" role="group" aria-label="View as role">
          ${["owner","member","viewer"].map(y=>`<button type="button" data-action="set-role" data-role="${y}" aria-pressed="${e.role===y}">${qa(y)}</button>`).join("")}
        </div>
      </div>
      ${z(e)?`<p class="hint mt8">${a(z(e))}</p>`:""}
    </section>
    <section class="panel" aria-label="Members">
      <div class="panel-head"><h2 class="section-title">Members</h2><span class="pill pill-measured">${d.length}</span></div>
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
      <div class="mt12">${f}</div>
      ${n.teamInviteNote?`<p class="hint mt8" role="status">${a(n.teamInviteNote)}</p>`:""}
    </section>
  </div>`}function Et(n,e){let c=J(e),b=et(e),d=st(e),v=ea(),$=da(e,v).length,l=Object.keys(n.keys||{}).filter(s=>n.keys[s]).length,h=Sa(e,n.team),u=ot(e),S=nt(e),x=lt(e),m=e.plan==="trial"?S?`<section class="panel lock-box" aria-label="Trial ended"><p class="hint">Trial ended ${a(Ka(e))}. You are on Free.</p></section>`:`<section class="panel trial-panel" aria-label="Trial countdown"><p class="hint"><strong class="k-inline">Trial:</strong> ${x} ${x===1?"day":"days"} left, ends ${a(Ka(e))}.</p></section>`:"",N=s=>za(s,"/kleen/#/billing"),k=d==="personal"||d==="business",f=!!e.canceled,y=e.renewalAt||(e.purchasedAt?e.purchasedAt+30*wt:null),O=e.accessEnds||y,B=ma(O),A=ma(y),Y=sa.indexOf(d),U=d==="business"?"personal":d==="personal"||d==="trial"?"free":"",Q=sa.map(s=>{let i=E[s],p=d===s,g="";return p?g="":s==="trial"?g=d==="free"?e.signedIn?'<button type="button" class="btn btn-primary btn-sm" data-action="start-trial">Start 14 day trial</button>':`<a class="btn btn-primary btn-sm" href="${N("Trial")}">Start 14 day trial</a>`:'<button type="button" class="btn btn-quiet btn-sm" disabled aria-disabled="true" title="Trial is available on Free">Start 14 day trial</button>':s==="personal"?g=d==="business"?'<button type="button" class="btn btn-quiet btn-sm" data-action="downgrade-ask" data-plan="personal">Downgrade to Personal</button>':'<button type="button" class="btn btn-primary btn-sm" data-action="checkout-plan" data-plan="personal">Choose Personal</button>':s==="business"?g='<button type="button" class="btn btn-primary btn-sm" data-action="checkout-plan" data-plan="business">Choose Business</button>':s==="free"?g=e.signedIn&&Y>sa.indexOf("free")?'<button type="button" class="btn btn-quiet btn-sm" data-action="downgrade-ask" data-plan="free">Switch to Free</button>':"":g=`<a class="btn btn-secondary btn-sm" href="${aa("/kleen/contact/")}">Contact Kleen</a>`,`<div class="plan-card${p?" is-current":""}" role="group" aria-label="${a(i.name)} plan${p?", current plan":""}">
      <span class="plan-top"><span class="plan-name">${a(i.name)}</span></span>
      <span class="plan-who">${a(i.who)}</span>
      <span class="plan-price">${a(i.price)}</span>
      <div class="plan-act">${p?'<span class="plan-current">Current</span>':g}</div>
    </div>`}).join(""),j=e.signedIn&&e.role!=="owner"?z(e)||"Only an owner can change the plan.":"";function M(s,i,p=null,g=!1){let C=typeof p=="number";return`<div class="usage-row${C?" has-meter":""}">
      <div class="usage-top">
        <span class="usage-name">${a(s)}</span>
        ${g?'<span class="pill pill-optional">Locked</span>':""}
        ${C?`<span class="usage-meter" aria-hidden="true"><span style="width:${p}%"></span></span>`:""}
        <span class="usage-val num">${a(i)}</span>
      </div>
    </div>`}let I=c.maxSavedResults,L=typeof I=="number",K=L&&I>0?Math.min(100,Math.round($/I*100)):null,w=L?`${$} / ${I}`:`${$} / Unlimited`,r=c.historyDays?`${c.historyDays} days`:"Full history",R=typeof c.seats=="number",q=c.teamDashboard&&R&&c.seats>0?Math.min(100,Math.round(h/c.seats*100)):null,_=!c.teamDashboard,D=!c.apiKeys,ca=_?"Business and above":R?`${h} / ${c.seats}`:`${h} / Custom seats`,Ea=c.apiKeys?`${l} connected`:"Trial and above",ya=wa(e),X=!c.exports,Ma=c.exports?"On":ya?"Last export only":"Trial and above",W=`<section class="panel" aria-label="Usage against plan limits">
    <div class="panel-head"><h2 class="section-title">Usage against plan limits</h2></div>
    <div class="usage-list">
      ${M("Saved results",w,K)}
      ${M("History kept",r)}
      ${M("Seats in team list",ca,q,_)}
      ${M("Provider keys",Ea,null,D)}
      ${M("Exports",Ma,null,X)}
    </div>
  </section>`,ua='<svg class="cmp-mark" role="img" aria-label="Yes" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',na='<svg class="cmp-mark is-no" role="img" aria-label="No" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 6l12 12M18 6l-12 12"/></svg>',P=s=>s?ua:na,F=[["Who it is for",s=>a(s.who)],["Price",s=>a(s.price)],["Account",s=>a(s.account)],["Enter tokens by hand",()=>P(!0)],["Provider keys",s=>P(s.apiKeys)],["History kept",s=>a(s.historyDays?`${s.historyDays} days`:"Full")],["Saved results",s=>a(s.maxSavedResults?String(s.maxSavedResults):"Unlimited")],["Exports (JSON and CSV)",s=>P(s.exports)],["API and SDK",()=>na],["Integrations",()=>na],["Carbon credit purchase",()=>na],["Seats in team list",s=>a(s.teamDashboard?typeof s.seats=="number"?s.id==="business"?`${s.seats} seats included`:String(s.seats):"Custom seats":"No team list")],["Team workspace and dashboard",s=>P(s.teamDashboard)]],la=sa.map(s=>{let i=E[s],p=s===d;return`<div class="mp-row${p?" is-current":""}">
      <div class="mp-head"><span class="mp-name">${a(i.name)}${p?'<span class="mp-cur">Current</span>':""}</span><span class="mp-price">${a(i.price)}</span></div>
      ${F.filter(([g])=>g!=="Price").map(([g,C])=>`<div class="mp-field"><span class="mp-label">${a(g)}</span><span class="mp-val">${C(i)}</span></div>`).join("")}
    </div>`}).join(""),ba=`<section class="panel" aria-label="Plan matrix">
    <div class="panel-head"><h2 class="section-title">Compare plans</h2><span class="pill pill-optional">Prices</span></div>
    <div class="table-wrap matrix-wrap">
      <table class="table matrix-table">
        <caption class="sr-only">Compare plans</caption>
        <thead><tr><th scope="col">Feature</th>${sa.map(s=>`<th scope="col" class="${s===d?"is-current":""}">${a(E[s].name)}${s===d?'<span class="sub">Current</span>':""}</th>`).join("")}</tr></thead>
        <tbody>
          ${F.map(([s,i])=>`<tr><th scope="row">${a(s)}</th>${sa.map(p=>`<td class="${p===d?"is-current":""}" data-plan="${a(E[p].name)}">${i(E[p])}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
      <div class="matrix-phones" aria-hidden="true">${la}</div>
    </div>
  </section>`,ga=s=>{let i=c,p=E[s];if(!p)return"";let g=G=>G?"On":"Locked",C=[];return i.price!==p.price&&C.push(["Price",`${i.price} -> ${p.price}`]),i.historyDays!==p.historyDays&&C.push(["History kept",`${i.historyDays?`${i.historyDays} days`:"Full"} -> ${p.historyDays?`${p.historyDays} days`:"Full"}`]),C.push(["Saved results",`${typeof i.maxSavedResults=="number"?i.maxSavedResults:"Unlimited"} -> ${typeof p.maxSavedResults=="number"?p.maxSavedResults:"Unlimited"}`]),i.exports!==p.exports&&C.push(["Exports (JSON and CSV)",`${g(i.exports)} -> ${g(p.exports)}`]),i.apiKeys!==p.apiKeys&&C.push(["Provider keys",`${g(i.apiKeys)} -> ${g(p.apiKeys)}`]),i.teamDashboard!==p.teamDashboard&&C.push(["Team workspace and dashboard",`${g(i.teamDashboard)} -> ${g(p.teamDashboard)}`]),i.seats!==p.seats&&C.push(["Seats",`${typeof i.seats=="number"?i.seats:"Custom"} -> ${typeof p.seats=="number"?p.seats:"Custom"}`]),i.support!==p.support&&C.push(["Support",`${i.support} -> ${p.support}`]),C.map(([G,Z])=>`<tr><th scope="row">${a(G)}</th><td>${a(Z)}</td></tr>`).join("")},Ia=n.downgrade&&E[n.downgrade]&&n.downgrade!==d&&sa.indexOf(n.downgrade)<Y?(()=>{let s=E[n.downgrade],i=!s.exports&&c.exports?"Last export stays available for 30 days.":"";return`<section class="panel lock-box" aria-label="Downgrade preview">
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
      <td class="num stack-lead-a" data-label="Date">${a(pa(s))}</td>
      <td class="stack-pair" data-label="Order"><span class="stack-val"><span class="model-name">${a(s.id)}</span><span class="sub">${a(s.title)}</span></span></td>
      <td class="r num stack-pair" data-label="Amount"><span class="stack-val">${a(Ra(s.amountUsd))}</span></td>
      <td class="r stack-action"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${a(s.id)}">Download receipt</button></td>
    </tr>`).join(""),Pa=`<section class="panel" aria-label="Receipts">
    <div class="panel-head"><h2 class="section-title">Receipts</h2><span class="pill pill-measured">${ha.length}</span></div>
    ${ha.length===0?'<p class="hint mt8">No receipts yet.</p>':`<div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Plan and credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">Amount</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${Aa}</tbody></table></div>`}
  </section>`,$a=kt(),Ua=ya?`<section class="panel" aria-label="Last export">
    <div class="panel-head"><h2 class="section-title">Last export</h2><span class="pill pill-optional">30 day access</span></div>
    <p class="hint">Available until ${a(ma(e.exportGraceUntil))}.</p>
    ${$a?`<p class="hint mt8">${a($a.name)} · saved ${a(String($a.at||"").slice(0,10))}</p><p class="mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="export-last">Download last export</button></p>`:'<p class="hint mt8">No export file saved before the downgrade.</p>'}
  </section>`:"",ja=e.signedIn?`<p class="hint mt8">Signed in as ${a(e.email||"Account")}.</p>`:e.email?`<p class="hint mt8">Signed out. ${a(e.email)}. <a href="${tt}">Sign in</a></p>`:'<p class="hint mt8">Browser only. No account yet.</p>',Ba=k?`<div class="mt12">
    ${f?`<p class="hint"><strong class="k-inline">Renewal canceled.</strong> ${a(c.name)} stays active until ${a(B)}.</p>
         <p class="mt8"><button type="button" class="btn btn-secondary btn-sm" data-action="resume-renewal">Resume renewal</button></p>`:`<p class="hint"><strong class="k-inline">Renewal:</strong> ${A?a(A):"not set"}.</p>`}
    <div class="row-actions mt12">
      ${f?"":'<button type="button" class="btn btn-secondary btn-sm" data-action="cancel-renewal">Cancel renewal</button>'}
      ${U?`<button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="${a(U)}">Downgrade to ${a(E[U].name)}</button>`:""}
    </div>
  </div>`:d==="trial"&&U?'<div class="row-actions mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="free">Downgrade to Free</button></div>':"",t=`<section class="panel" aria-label="Kleen Chat preview">
    <div class="panel-head"><h2 class="section-title">Kleen Chat</h2><span class="pill pill-optional">Preview</span></div>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="${(s=>aa(`/signin?plan=${encodeURIComponent(s)}&return=${encodeURIComponent(aa("/kleen/mockup/chat/"))}`))("Chat Plus")}">Open Kleen Chat</a></p>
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
      ${ja}
      ${Ba}
      ${Ia}
    </section>
    ${Ua}
    ${Pa}
    <section class="panel" aria-label="Change plan">
      <div class="panel-head"><h2 class="section-title">Change plan</h2></div>
      ${j?`<p class="hint">${a(j)}</p>`:""}
      <div class="plan-grid mt12">${Q}</div>
    </section>
    ${W}
    ${t}
    ${ba}
  </div>`}function Mt(n,e){let c=n.checkout;if(!c)return'<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Checkout</h1></div><section class="panel"><p class="hint">No checkout is open.</p><p class="mt12"><a class="btn btn-primary" href="#/billing">Go to Billing</a></p></section></div>';if(c.receiptId){let m=gt(c.receiptId);if(m){let N=Number(m.tonnes)||0,k=m.kind==="credit"?`${ta(N,3)} ${Math.abs(N-1)<5e-4?"tonne":"tonnes"} of CO2 test order (not retired)`:`${E[m.plan||"personal"]?E[m.plan||"personal"].name:"Kleen"} plan test order`;return`<div class="stack">
        <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Test receipt</h1><p class="lead">${a(m.id)}</p></div>
        <section class="panel" aria-label="Test receipt" data-receipt="${a(m.id)}">
          <div class="panel-head"><h2 class="section-title">${a(m.title)}</h2><span class="pill pill-measured">${a(m.id)}</span></div>
          <div class="mt12">
            ${H("Order number",a(m.id))}
            ${H("Test amount",a(Ra(m.amountUsd)))}
            ${H("Date",a(pa(m)))}
            ${H("Item",a(k))}
            ${H("Status","Test order")}
            ${m.kind==="credit"?`${H("Reference",a(m.referenceId||V))}${H("Project",a(m.projectName||V))}${H("Registry",a(m.registryName||V))}${H("Retirement date",a(m.retirementDate||V))}`:""}
            ${m.cardLast4?H("Card",`test card ending ${a(m.cardLast4)}`):""}
          </div>
          <div class="row-actions mt12">
            <button type="button" class="btn btn-primary" data-action="download-receipt" data-id="${a(m.id)}">Download receipt</button>
            <a class="btn btn-secondary" href="#/billing">Go to Billing</a>
            ${m.kind==="credit"?'<a class="btn btn-secondary" href="#/carbon">Go to Carbon</a>':""}
          </div>
        </section>
      </div>`}}let b=c.kind==="credit",d=b?null:E[c.plan]||E.personal,v=b?Number(c.amountUsd)||0:at[c.plan]||0,$=b?`${ta(Number(c.tonnes)||0,3)} t CO2 test order`:`${d.name} test order`,l=Number(c.tonnes)||0,h=b?`${c.portfolioName||"Carbon"} portfolio · ${ta(l,3)} ${Math.abs(l-1)<5e-4?"tonne":"tonnes"} of CO2 at $${c.pricePerTonne} per tonne.`:`$${v} per month for the ${d.name} plan.`,u=n.fields||{},S=n.checkoutError?`<p class="key-status error mt8" role="alert">${a(n.checkoutError)}${n.checkoutOffline?' <button type="button" class="btn btn-secondary btn-sm" data-action="checkout-confirm">Retry</button>':""}</p>`:"",x=b?"#/carbon":"#/billing";return`<div class="stack checkout">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Checkout</p>
      <h1>Test checkout</h1>
      <p class="lead">${a(h)}</p>
    </div>
    <section class="panel" aria-label="Test order summary">
      <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-measured">${a($)}</span></div>
      <p class="hint mt8">Test total <strong class="mono">${a(oa(v))}</strong></p>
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
        <button type="button" class="btn btn-primary" data-action="checkout-confirm">Confirm test order · ${a(oa(v))}</button>
        <button type="button" class="btn btn-secondary" data-action="checkout-cancel">Cancel</button>
      </div>
      ${n.checkoutError?S:""}
    </section>
  </div>`}function It(n,e){let c=J(e),b=xa(e),d=va(e),v=c.workspace&&b&&d,$=c.workspace?null:Va(e,"workspace"),l=c.workspace?b?"":"Only an owner can rename the workspace.":"",h=dt(e),u=n.fields||{},S=u["ws-name"]!==void 0?u["ws-name"]:h,x=v&&S.trim()!==h.trim(),m=n.location||{},N=new Map;for(let w of n.areas||[])w.kind!=="anchor"&&w.countryCode&&w.country&&N.set(w.countryCode,w.country);let k=[...N.entries()].sort((w,r)=>w[1].localeCompare(r[1])),f='<option value="">No country selected</option>'+k.map(([w,r])=>`<option value="${a(w)}" ${m.country===w?"selected":""}>${a(r)}</option>`).join(""),y="";if(m.country){let w=(n.areas||[]).filter(r=>r.countryCode===m.country&&r.kind!=="anchor");w.length&&(y=`<label><span class="field-label">Area</span><select class="input" id="set-area" data-setting="region-area">
        <option value="">Default area for this country</option>
        ${w.map(r=>`<option value="${a(r.id)}" ${m.area===r.id?"selected":""}>${a(r.site)}</option>`).join("")}
      </select></label>`)}let O=m.country?k.find(([w])=>w===m.country)?.[1]||m.country:"",B=m.place||m.area&&(n.areas||[]).find(w=>w.id===m.area)?.site||O||"Not set",A=c.exports,Y=wa(e),U=A?null:Va(e,"exports"),Q=A?"JSON. Saved keys are left out.":Y?`Last export available until ${ma(e.exportGraceUntil)}.`:"",j=xa(e)&&d,M=j?"":"Only an owner can clear browser data.",I=!!(e.email||e.name||e.plan!=="free"||e.chatPlan),L=I&&xa(e)&&d,K=w=>n.settingsNote&&n.noteAt===w?`<p class="hint mt8" role="status">${a(n.settingsNote)}</p>`:"";return`<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Settings</h1>
      <p class="lead">Workspace, region, units and stored data.</p>
    </div>
    ${Ta(e)}
    <section class="panel" aria-label="Tour">
      <div class="panel-head"><h2 class="section-title">Tour</h2><span class="pill pill-optional">4 steps</span></div>
      <p class="hint">Name, region, first estimate and connections.</p>
      <p class="mt12"><button type="button" class="btn btn-secondary" id="show-tour-btn" data-action="show-tour">Show the tour</button></p>
    </section>
    <section class="panel" aria-label="Workspace">
      <div class="panel-head"><h2 class="section-title">Workspace</h2>${$?`<span class="pill pill-optional">Locked</span><span class="lock-short">${a($.short)}</span>`:`<span class="pill pill-optional">${a(c.name)}</span>`}</div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Workspace name</span><input class="input" id="ws-input" data-field="ws-name" data-ws-value="${a(h)}" type="text" maxlength="60" autocomplete="off" enterkeyhint="done" value="${a(S)}"${v?"":" disabled"}></label>
        <button type="button" class="btn btn-primary" data-action="save-workspace"${x?"":' hidden disabled aria-disabled="true"'}>Save name</button>
      </div>
      ${$?`<div class="row-actions mt8"><a class="btn btn-secondary btn-sm" href="#/billing">${a($.ctaLabel)}</a></div>`:""}
      ${l?`<p class="hint mt8">${l}</p>`:$?"":'<p class="hint mt8">Shown in the top bar.</p>'}
      ${K("workspace")}
    </section>
    <section class="panel" aria-label="Default region">
      <div class="panel-head"><h2 class="section-title">Default region</h2><span class="pill ${B==="Not set"?"pill-optional":"pill-measured"}">${a(B)}</span></div>
      <p class="hint">Sets the region for Results and Regions.</p>
      <div class="location-grid mt12">
        <label><span class="field-label">Country</span><select class="input" id="set-country" data-setting="region-country"${d?"":" disabled"}>${f}</select></label>
        ${y}
      </div>
      ${K("region")}
    </section>
    <section class="panel" aria-label="Units">
      <div class="panel-head"><h2 class="section-title">Display units</h2><span class="pill pill-optional">Metric</span></div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Units</span><select class="input" id="set-units" disabled aria-disabled="true"><option value="metric">Metric: kWh, L, kg CO2</option></select></label>
      </div>
      <p class="hint mt8">Wh or kWh, mL or L, g or kg.</p>
    </section>
    <section class="panel" aria-label="Export all data">
      <div class="panel-head"><h2 class="section-title">Export all data</h2><span class="pill ${A?"pill-measured":"pill-optional"}">${A?"Included":"Locked"}</span>${U?`<span class="lock-short">${a(U.short)}</span>`:""}</div>
      ${Q?`<p class="hint">${a(Q)}</p>`:""}
      <div class="row-actions mt12">
        <button type="button" class="btn btn-secondary" data-action="export-all"${A?"":' disabled aria-disabled="true"'}>Export all data (JSON)</button>
        ${U?`<a class="btn btn-secondary" href="#/billing">${Y?"Open Billing":a(U.ctaLabel)}</a>`:""}
      </div>
      ${K("export")}
    </section>
    <section class="panel" aria-label="Clear browser data">
      <div class="panel-head"><h2 class="section-title">Clear browser data</h2><span class="pill pill-rejected">Cannot be undone</span></div>
      <p class="hint">Removes saved results, keys, plan, receipts, Inbox items and settings. Opens in a clean Free state.</p>
      ${j&&n.confirmClear?`<div class="confirm-row mt12"><p class="hint grow">Clear everything stored by Kleen in this browser?</p>${A?'<button type="button" class="btn btn-secondary" data-action="export-all">Export all data first (JSON)</button>':""}<button type="button" class="btn btn-danger" data-action="clear-confirm">Clear everything</button><button type="button" class="btn btn-secondary" data-action="clear-cancel">Cancel</button></div>`:`<p class="mt12"><button type="button" class="btn btn-danger" data-action="clear-ask"${j?"":' disabled aria-disabled="true"'}>Clear browser data</button></p>`}
      ${M?`<p class="hint mt8">${a(M)}</p>`:""}
    </section>
    <section class="panel" aria-label="Delete account">
      <div class="panel-head"><h2 class="section-title">Delete account</h2>${I?'<span class="pill pill-rejected">Cannot be undone</span>':'<span class="pill pill-optional">None</span>'}</div>
      ${I?`<p class="hint">Deletes ${a(e.email||"this account")} and all Kleen data in this browser. Theme choice stays.</p>
          ${L?n.confirmDelete?'<div class="confirm-row mt12"><p class="hint grow">Delete this account and all Kleen account data in this browser? This cannot be undone.</p><button type="button" class="btn btn-danger" data-action="delete-account-confirm">Delete account and data</button><button type="button" class="btn btn-secondary" data-action="delete-account-cancel">Cancel</button></div>':'<p class="mt12"><button type="button" class="btn btn-danger" data-action="delete-account-ask">Delete account</button></p>':'<p class="hint mt8">Only an owner can delete the account.</p>'}`:'<p class="hint">No account is stored in this browser.</p>'}
    </section>
  </div>`}function At(n){return String(n??"").replace(/\s*·\s*/g," · ").replace(/^[ \t]+/,"").replace(/·\u00a0+$/,"")}function Pt(n){let e=ht(),c=e.items,b=$t(e),d=`<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Inbox</h1>
    <p class="lead">App notifications, newest first.</p>
  </div>`;if(!c.length)return`<div class="stack">
      ${d}
      <section class="panel empty-state" aria-label="No notifications">
        <h2 class="panel-title">No notifications yet.</h2>
        <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
      </section>
    </div>`;let v=ea(),$=c.map(l=>{let h=!l.read,u=l.text;if(l.kind==="saved"&&/Saved one result|Region:|Model routing:|No region selected/.test(l.text)){let m=/^Result saved for (\d{4}-\d{2}-\d{2}) to (\d{4}-\d{2}-\d{2})$/.exec(l.title),N=m?v.find(f=>f.range&&f.range.from===m[1]&&f.range.to===m[2]&&f.result&&f.result.totals):null,k=N?bt(N.result):"";k&&(u=k)}let S="";l.action&&l.action.href?S=`<a class="linkbtn" href="${a(l.action.href)}" data-action="inbox-open-link" data-id="${a(l.id)}">${a(l.action.label)}</a>`:l.action&&l.action.action&&(S=`<button type="button" class="linkbtn" data-action="${a(l.action.action)}" data-id="${a(l.id)}">${a(l.action.label)}</button>`);let x=h?`<button type="button" class="linkbtn" data-action="inbox-read" data-id="${a(l.id)}">Mark read</button>`:'<span class="inbox-read-state">Read</span>';return`<li class="inbox-item${h?" is-unread":""}">
      <span class="inbox-ico" aria-hidden="true">${vt(l.kind)}</span>
      <div class="inbox-main">
        <div class="inbox-top">
          <h3 class="inbox-title">${a(l.title)}</h3>
          ${h?'<span class="inbox-unread"><span class="inbox-dot" aria-hidden="true"></span>Unread</span>':""}
        </div>
        <p class="inbox-text">${a(At(u))}</p>
        <div class="inbox-meta">
          <time datetime="${a(l.at)}">${a(yt(l.at))}</time>
          <span class="inbox-actions">${S}${x}</span>
        </div>
      </div>
    </li>`}).join("");return`<div class="stack">
    ${d}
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
  </div>`}export{La as CARBON_PORTFOLIOS,Et as viewBilling,Tt as viewCarbon,Mt as viewCheckout,Ct as viewDashboard,Pt as viewInbox,Rt as viewIntegrations,It as viewSettings,Lt as viewTeam};
