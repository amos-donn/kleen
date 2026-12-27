import{D as Oe,H as Ue,J as _e,O as Ye,Q as Ke,R as Te,S as He,m as Be}from"./chunk.4Y5HRLVP.js";import"./chunk.4Q5HE5QJ.js";import{d as Fe,f as Le}from"./chunk.4C2DYMQE.js";import{a as c,b as Se,d as De,g as ae,h as I,i as oe,j as Re}from"./chunk.7UU5SSWB.js";import{a as Pe}from"./chunk.RRHUPC23.js";var Je=["January","February","March","April","May","June","July","August","September","October","November","December"];function m(l){return Number.isFinite(l)?l>=100?Math.round(l).toLocaleString("en-US"):l>=10?Number(l.toFixed(1)).toLocaleString("en-US"):Number(l.toFixed(2)).toLocaleString("en-US"):"n/a"}function L(l){return Se(l,3)}function Ge(l){let i=l&&(l.day||(l.savedAt?String(l.savedAt).slice(0,10):""));return/^\d{4}-\d{2}-\d{2}$/.test(i)?i:""}function Ne(l){let i=/^(\d{4})-(\d{2})-(\d{2})$/.exec(l||"");return i?`${Number(i[3])} ${Je[Number(i[2])-1]||i[2]}`:"n/a"}function de(l){let i=/^(\d{4})-(\d{2})-(\d{2})$/.exec(l||"");return i?`${Number(i[3])} ${Je[Number(i[2])-1]||i[2]} ${i[1]}`:"n/a"}function Ve(l,i){let[g,w,y]=l.split("-").map(Number),[x,U,H]=i.split("-").map(Number);return Math.round((Date.UTC(x,U-1,H)-Date.UTC(g,w-1,y))/864e5)}function ze(){let l="";for(let i=0;i<3;i++)for(let g=0;g<8;g++){let w=32+g*56,y=26+i*68;l+=`<rect class="wr-dc-rack" x="${w}" y="${y}" width="36" height="48" rx="4"></rect>`,l+=`<rect class="wr-dc-led" x="${w+8}" y="${y+12}" width="20" height="3" rx="1.5"></rect>`,l+=`<rect class="wr-dc-led" x="${w+8}" y="${y+23}" width="20" height="3" rx="1.5"></rect>`}return`<svg class="wr-map-svg" viewBox="0 0 500 250" aria-hidden="true" focusable="false">
    <g>${l}</g>
    <circle class="wr-dc-cut" cx="250" cy="112" r="64"></circle>
    <circle class="wr-dc-ring" cx="250" cy="112" r="62"></circle>
    <circle class="wr-dc-ring wr-dc-ring2" cx="250" cy="112" r="82"></circle>
    <path class="wr-dc-pin" d="M250 68c-17 0-31 13-31 30 0 23 31 50 31 50s31-27 31-50c0-17-14-30-31-30z"></path>
    <circle class="wr-dc-pin-dot" cx="250" cy="98" r="9"></circle>
  </svg>`}function Qe(l){let i=Math.max(0,Math.min(1,l)),g=16-i*12,w=i*12;return`<svg class="wr-bottle" viewBox="0 0 12 34" aria-hidden="true" focusable="false">
    <rect class="wr-bottle-fill" x="3" y="${g.toFixed(2)}" width="6" height="${Math.max(0,w).toFixed(2)}" rx="1.5"></rect>
    <rect class="wr-bottle-outline" x="4.5" y="1.5" width="3" height="3" rx="0.8"></rect>
    <path class="wr-bottle-outline" d="M4.5 4.5h3c.6 0 1 .4 1 1v1.2c1.4.9 2 2.4 2 4.3v17c0 1.5-.8 2.5-2.2 2.5H3.7c-1.4 0-2.2-1-2.2-2.5v-17c0-1.9.6-3.4 2-4.3V5.5c0-.6.4-1 1-1Z"></path>
  </svg>`}function Ze(l=""){return l}function nt(l,i,g){let w=Be(i),y=String(g||new Date().getFullYear()),x=Ue(),U=Oe(i,x),H=Ke(U,y),X=_e(H),_='viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"',ce=`<svg ${_}><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg>`,he=`<svg ${_}><path d="M8 5v14"/><path d="M16 5v14"/></svg>`,me=`<svg ${_}><path d="M7 5l12 7-12 7V5Z"/></svg>`,ge=`<svg ${_}><path d="m6 15 6-6 6 6"/></svg>`,ue=`<svg ${_}><path d="m6 9 6 6 6-6"/></svg>`,D=`<svg ${_}><path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/></svg>`,A=`<svg ${_}><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>`;if(H.length===0)return`<div class="wr-deck wr-deck-empty" role="dialog" aria-modal="true" aria-label="Kleen Wrapped ${c(y)}" tabindex="-1">
      <header class="wr-top">
        <nav class="wr-back-nav" aria-label="Wrapped">
          <a class="wr-back" href="#/dashboard" aria-label="Back to Dashboard">${ce}<span>Back</span></a>
        </nav>
      </header>
      <div class="wr-slide-inner wr-empty">
        <div class="wr-open-grid">
          <div class="wr-open-lead">
            <p class="wr-kicker">Kleen Wrapped</p>
            <div class="wr-title" aria-hidden="true"><span class="wr-empty-year">${c(y)}</span></div>
          </div>
          <div class="wr-open-aside">
            <p class="wr-lead">No saved results in ${c(y)} yet.</p>
            <div class="wr-hair" aria-hidden="true"></div>
            <a class="wr-btn wr-btn-primary" href="#/">Run your first calculation</a>
          </div>
        </div>
      </div>
    </div>`;let u=Ye(X),p=u.totals,d=He(p),F=p.count===1?"result":"results",b=u.models[0]||null,T=u.regions[0]||null,E=p.tokens.total,N=p.tokens.in,re=p.tokens.out,Y=E>0?N/E:0,pe=E>0?re/E:0,k={low:p.energy.low*1e3,mid:p.energy.mid*1e3,high:p.energy.high*1e3},f=new Map;for(let t of X){let a=Ge(t);if(!a)continue;let r=f.get(a);r||(r={key:a,count:0,energy:0},f.set(a,r)),r.count+=1,r.energy+=t.energy&&typeof t.energy.mid=="number"&&Number.isFinite(t.energy.mid)?t.energy.mid:0}let V=[...f.values()],$=V.map(t=>t.key).sort(),K=$.length,xe=$[0]||"",z=$[$.length-1]||"",R=V.slice().sort((t,a)=>a.energy-t.energy||a.count-t.count||a.key.localeCompare(t.key))[0]||null,W=V.slice().sort((t,a)=>a.energy-t.energy||a.count-t.count||a.key.localeCompare(t.key)).slice(0,5),G=Math.max(...W.map(t=>t.energy),0),S={len:0,start:"",end:""};if($.length){let t=$[0],a=1,r={len:1,start:$[0],end:$[0]};for(let o=1;o<$.length;o++)Ve($[o-1],$[o])===1?a+=1:(a>r.len&&(r={len:a,start:t,end:$[o-1]}),t=$[o],a=1);a>r.len&&(r={len:a,start:t,end:$[$.length-1]}),S=r}let Q=0,q=0;for(let t of X){let a=t.result&&t.result.totals&&t.result.totals.spend;a&&typeof a.value=="number"&&Number.isFinite(a.value)&&(Q+=a.value,q+=1)}let ne=q>0,J=[{k:"Saved results",v:I(p.count)},{k:"Tokens",v:ae(E)},{k:"Energy",v:`${L(k.mid)} Wh`},{k:"Water",v:`${m(d.bottles.mid)} bottles`},{k:"CO2",v:`${m(d.miles.mid)} miles`}];b?J.push({k:"Top model",v:Le(b.model)}):R&&J.push({k:"Busiest day",v:Ne(R.key)});let ve={year:y,plan:w.name,stats:J},Ee=JSON.stringify(ve).replace(/</g,"\\u003c"),j=[],M=(t,a,r,o={})=>{j.push({kind:t,title:a,wait:!!o.wait,extra:Ze(o.extra||""),inner:r})};M("open",`Kleen Wrapped ${y}`,`
    <div class="wr-open-grid">
      <div class="wr-open-lead">
        <p class="wr-kicker wr-anim" style="--d:.05s">Kleen Wrapped</p>
        <h1 class="wr-title wr-anim" style="--d:.12s"><span class="wr-year">${c(y)}</span></h1>
      </div>
      <div class="wr-open-aside">
        <p class="wr-lead wr-anim" style="--d:.2s">Your year in AI use, from ${I(p.count)} saved ${F}.</p>
        <div class="wr-hair" aria-hidden="true" style="--d:.28s"></div>
        <button type="button" class="wr-btn wr-btn-primary wr-start wr-anim" style="--d:.42s" data-wr-next>Start</button>
      </div>
    </div>
  `),M("count","Saved calculations and requests",`
    <div class="wr-head">
      <p class="wr-kicker">Calculations</p>
      <h2 class="wr-h2">The year in saved results.</h2>
    </div>
    <div class="wr-body wr-count-body">
      <div class="wr-anchor">
        <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green" data-count="${p.count}" data-fmt="int">${I(p.count)}</span><span class="wr-unit">${F}</span></div>
        <p class="wr-range">${xe?`Saved between ${c(de(xe))} and ${c(de(z))}`:"No dated results"}</p>
        <p class="wr-lead wr-anim" style="--d:.12s">Each saved period counts once.</p>
      </div>
      <div class="wr-count-side wr-anim" style="--d:.18s">
        <div class="wr-mini">
          <span class="wr-mini-label">Measured requests</span>
          ${p.requests!=null?`<span class="wr-mini-val" data-count="${p.requests}" data-fmt="int">${I(p.requests)}</span>`:'<span class="wr-mini-val wr-muted">Not recorded</span>'}
        </div>
        <div class="wr-hair" aria-hidden="true"></div>
        <div class="wr-mini">
          <span class="wr-mini-label">Active days</span>
          <span class="wr-mini-val">${K}</span>
          <span class="wr-mini-note">${K===1?"One day with a saved result.":"Days with at least one saved result."}</span>
        </div>
      </div>
    </div>
  `),M("tokens","Tokens",`
    <div class="wr-head">
      <p class="wr-kicker">Tokens</p>
      <h2 class="wr-h2">Tokens you counted.</h2>
    </div>
    <div class="wr-body wr-tokens-body">
      <div class="wr-anchor">
        <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big" data-count="${E}" data-fmt="tokens">${ae(E)}</span><span class="wr-unit">tokens</span></div>
        <p class="wr-lead wr-anim" style="--d:.12s">Input and output tokens across ${I(p.count)} saved ${F}.</p>
      </div>
      <div class="wr-support wr-split">
        <div class="wr-split-row"><span class="wr-split-label">Input <strong>${ae(N)}</strong></span><span>${oe(Y,0)}</span></div>
        <div class="wr-bar-track"><span class="wr-split-fill" style="--p:${(Y*100).toFixed(2)};--d:.15s"></span></div>
        <div class="wr-split-row"><span class="wr-split-label">Output <strong>${ae(re)}</strong></span><span>${oe(pe,0)}</span></div>
        <div class="wr-bar-track"><span class="wr-split-fill is-out" style="--p:${(pe*100).toFixed(2)};--d:.25s"></span></div>
      </div>
    </div>
  `),M("energy","Energy in Wh and bulb hours",`
    <div class="wr-head">
      <p class="wr-kicker">Energy</p>
      <h2 class="wr-h2">Energy, in watt hours.</h2>
    </div>
    <div class="wr-body wr-energy-grid">
      <div class="wr-anchor wr-energy-main">
        <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green" data-count="${k.mid}" data-fmt="sig">${L(k.mid)}</span><span class="wr-unit">Wh</span></div>
        <p class="wr-range">Range ${L(k.low)} to ${L(k.high)} Wh</p>
        <p class="wr-lead">About <strong>${m(d.bulb.mid)} hours</strong> of an 8 W LED bulb. Bulb range ${m(d.bulb.low)} to ${m(d.bulb.high)} hours.</p>
      </div>
      <div class="wr-ring-wrap wr-anim" style="--d:.16s">
        <svg class="wr-ring" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
          <circle class="wr-ring-track" cx="60" cy="60" r="50"></circle>
          <circle class="wr-ring-fill" cx="60" cy="60" r="50"></circle>
        </svg>
        <div class="wr-ring-center"><span data-count="${d.bulb.mid}" data-fmt="eq">${m(d.bulb.mid)}</span><span>bulb hours</span></div>
      </div>
    </div>
  `);function we(t,a){return!(a>0)||!Number.isFinite(t)?0:Math.max(0,Math.min(100,t/a*100)).toFixed(2)*1}let ye=Math.min(14,Math.max(0,Math.ceil(d.bottles.mid))),be="";for(let t=0;t<ye;t++){let a=1;t===ye-1&&d.bottles.mid<=14&&(a=Math.max(.08,Math.min(1,d.bottles.mid-t))),be+=`<span class="wr-bottle-pop" style="--i:${t}">${Qe(a)}</span>`}let $e=d.bottles.mid<=0?"No water recorded in these results.":d.bottles.mid>14?`Showing 14 of ${m(d.bottles.mid)} bottles.`:"Each icon is one 500 mL bottle.",fe="Water use in 500 mL bottles. Flip for range.";M("water","Water in 500 mL bottles",`
    <div class="wr-head">
      <p class="wr-kicker">Water</p>
      <h2 class="wr-h2">Water, in 500 mL bottles.</h2>
    </div>
    <div class="wr-body wr-water-body">
      <div class="wr-flip-wrap">
        <button type="button" class="wr-flip" data-wr-flip aria-pressed="false" aria-label="${c(fe)}" data-wr-label-front="${c(fe)}" data-wr-label-back="${c("Water range. Flip for bottles.")}">
          <span class="wr-flip-inner">
            <span class="wr-flip-face wr-flip-front">
              <span class="wr-flip-kicker">500 mL bottles</span>
              <span class="wr-flip-big" data-count="${d.bottles.mid}" data-fmt="eq">${m(d.bottles.mid)}</span>
              <span class="wr-bottles" aria-hidden="true">${be}</span>
              <span class="wr-flip-caption">${c($e)}</span>
              <span class="wr-flip-cue">Tap to flip</span>
            </span>
            <span class="wr-flip-face wr-flip-back" aria-hidden="true">
              <span class="wr-flip-kicker">Range</span>
              <span class="wr-flip-range">${m(d.bottles.low)} to ${m(d.bottles.high)} bottles</span>
              <span class="wr-flip-detail">Water total: ${Se(p.water.mid,3)} L. Range ${c(De(p.water,"water").range)}.</span>
              <span class="wr-flip-detail">Bottle size: ${Te.bottleMl} mL.</span>
              <span class="wr-flip-cue">Tap to flip back</span>
            </span>
          </span>
        </button>
      </div>
      <div class="wr-water-side">
        <p class="wr-range">Range ${m(d.bottles.low)} to ${m(d.bottles.high)} bottles</p>
        <p class="wr-lead">Water total: ${Se(p.water.mid,3)} L. Range ${c(De(p.water,"water").range)}.</p>
        <p class="wr-sub">Bottle size: ${Te.bottleMl} mL. Flip between bottles and range.</p>
      </div>
    </div>
  `,{wait:!0}),M("co2","CO2 in 2026 Honda Pilot miles",`
    <div class="wr-head">
      <p class="wr-kicker">CO2</p>
      <h2 class="wr-h2">The same CO2 as driving miles.</h2>
    </div>
    <div class="wr-body wr-co2-body">
      <div class="wr-anchor">
        <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big" data-count="${d.miles.mid}" data-fmt="eq">${m(d.miles.mid)}</span><span class="wr-unit">miles</span></div>
        <p class="wr-range">Range ${m(d.miles.low)} to ${m(d.miles.high)} miles</p>
        <p class="wr-lead wr-anim" style="--d:.12s">In a 2026 Honda Pilot.</p>
      </div>
      <div class="wr-co2-side wr-anim" style="--d:.18s">
        <div class="wr-trip-head">
          <span class="wr-mini-label">One car trip</span>
          <span class="wr-trip-car">2026 Honda Pilot</span>
        </div>
        <div class="wr-trip-read" aria-hidden="true"><span class="wr-trip-num">${m(d.miles.mid)}</span><span class="wr-trip-unit">miles</span></div>
        <div class="wr-trip-road" role="img" aria-label="Road distance scale from 0 to ${m(d.miles.high)} miles. ${m(d.miles.mid)} miles marked, range ${m(d.miles.low)} to ${m(d.miles.high)} miles.">
          <span class="wr-trip-lane is-top" aria-hidden="true"></span>
          <span class="wr-trip-lane is-mid" aria-hidden="true"></span>
          <span class="wr-trip-lane is-bot" aria-hidden="true"></span>
          <span class="wr-trip-run" style="--p:${we(d.miles.mid,d.miles.high)}%" aria-hidden="true"></span>
          <span class="wr-trip-tick is-low" style="--p:${we(d.miles.low,d.miles.high)}%" aria-hidden="true"></span>
          <span class="wr-trip-tick is-high" style="--p:100%" aria-hidden="true"></span>
          <span class="wr-trip-pin" style="--p:${we(d.miles.mid,d.miles.high)}%" aria-hidden="true"><span class="wr-trip-pin-head"></span><span class="wr-trip-pin-stem"></span></span>
        </div>
        <div class="wr-trip-foot">
          <span>0</span>
          <span class="wr-trip-range">Range ${m(d.miles.low)} to ${m(d.miles.high)} miles</span>
          <span>${m(d.miles.high)} mi</span>
        </div>
      </div>
    </div>
  `),M("cost","Cost",`
    <div class="wr-head">
      <p class="wr-kicker">Spend</p>
      <h2 class="wr-h2">What it cost.</h2>
    </div>
    ${ne?`<div class="wr-body wr-cost-body">
           <div class="wr-anchor">
             <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green" data-count="${Q}" data-fmt="usd">${Re(Q)}</span></div>
             <p class="wr-lead wr-anim" style="--d:.12s">Measured spend across ${I(q)} saved ${q===1?"result":"results"}.</p>
           </div>
         </div>`:`<div class="wr-body wr-cost-body">
           <div class="wr-anchor wr-cost-empty wr-anim" style="--d:.06s">
             <p class="wr-empty-big">No spend recorded in these saved results.</p>
             <div class="wr-hair" aria-hidden="true"></div>
             <p class="wr-lead">Spend appears here when a saved result includes measured spend.</p>
             <a class="wr-btn wr-btn-secondary" href="#/">Run a calculation</a>
           </div>
         </div>`}
  `);let ie="",B=[],Z="",ee=!1;if(u.models.length>=2)B=u.models.slice(0,3).map((a,r)=>({id:`m${r}`,label:Le(a.model),sub:Fe(a.provider),correct:r===0})),Z="m0",ie="Which model used the most energy?";else{let t=0,a=0;for(let r of X){let o=Ge(r),h=o?Number(o.slice(5,7)):0,v=r.energy&&typeof r.energy.mid=="number"&&Number.isFinite(r.energy.mid)?r.energy.mid:0;h>=1&&h<=6?t+=v:h>=7&&(a+=v)}ee=t===a,Z=ee?"":t>a?"h1":"h2",B=[{id:"h1",label:`Jan to Jun (${L(t*1e3)} Wh)`,sub:"First half of the year",correct:Z==="h1"},{id:"h2",label:`Jul to Dec (${L(a*1e3)} Wh)`,sub:"Second half of the year",correct:Z==="h2"}],ie=`Which half of ${y} used more energy?`,B._detail=`Jan to Jun: ${L(t*1e3)} Wh. Jul to Dec: ${L(a*1e3)} Wh.`}let te="",se="";if(u.models.length>=2){let t=B[0];te=t.label,se=`${t.sub} · ${ae(b.tokens)} tokens · ${oe(b.share,0)} of tokens · ${L(b.energy.mid*1e3)} Wh estimated`}else ee?(te="Both halves tied",se=B._detail):(te=B.find(a=>a.correct).label.replace(/\s*\([^)]*\)\s*$/,""),se=B._detail);let le=B.map(t=>`<button type="button" class="wr-guess-btn" data-wr-guess data-guess-id="${c(t.id)}"${t.correct?' data-wr-correct="true"':""}><span class="wr-guess-name">${c(t.label)}</span><span class="wr-guess-sub">${c(t.sub)}</span></button>`).join("");if(M("guess","Guess before the reveal",`
    <div class="wr-head">
      <p class="wr-kicker">Guess first</p>
      <h2 class="wr-h2">${c(ie)}</h2>
    </div>
    <div class="wr-body wr-guess-body">
      <div class="wr-guess-options wr-anim" style="--d:.08s" role="group" aria-label="Pick one answer">${le}</div>
      <div class="wr-guess-reveal" data-wr-reveal hidden>
        <p class="wr-guess-result" data-wr-guess-result role="status"></p>
        <p class="wr-guess-detail" data-wr-guess-detail></p>
      </div>
      <p class="wr-guess-hint wr-anim" style="--d:.16s">Pick an answer.</p>
    </div>
  `,{wait:!0,extra:` data-wr-answer-label="${c(te)}" data-wr-answer-detail="${c(se)}"${ee?' data-wr-tie="true"':""}`}),b){let t=Le(b.model),a=b.share||0;M("model","Top model",`
      <div class="wr-head">
        <p class="wr-kicker">Top model</p>
        <h2 class="wr-h2 wr-model-title">${c(t)}</h2>
      </div>
      <div class="wr-body wr-model-body">
        <div class="wr-anchor">
          <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green">${oe(a,0)}</span><span class="wr-unit">of tokens</span></div>
          <p class="wr-range">Energy range ${L(b.energy.low*1e3)} to ${L(b.energy.high*1e3)} Wh.</p>
          <p class="wr-lead">${c(Fe(b.provider))} used the most estimated energy in your year.</p>
        </div>
        <div class="wr-model-side wr-anim" style="--d:.16s">
          <div class="wr-mini-label">Share of tokens</div>
          <div class="wr-bar-track wr-model-bar"><span class="wr-split-fill" style="--p:${(a*100).toFixed(2)};--d:.16s"></span></div>
          <div class="wr-chips">
            <span class="wr-chip"><strong data-count="${b.tokens}" data-fmt="tokens">${ae(b.tokens)}</strong> tokens</span>
            <span class="wr-chip"><strong>${L(b.energy.mid*1e3)} Wh</strong> estimated</span>
          </div>
        </div>
      </div>
    `)}if(R){let t=W.map(r=>`${Ne(r.key)}: ${L(r.energy*1e3)} Wh`).join("; "),a=W.map((r,o)=>{let h=G>0?Math.max(6,Math.round(r.energy/G*100)):6;return`<div class="wr-bar-col" aria-hidden="true">
        <span class="wr-bar-val">${L(r.energy*1e3)} Wh</span>
        <span class="wr-bar-fill${o===0?" is-top":""}" style="--h:${h}%;--d:${(.12+o*.07).toFixed(2)}s"></span>
        <span class="wr-bar-label">${c(Ne(r.key))}</span>
      </div>`}).join("");M("day","Busiest day",`
      <div class="wr-head">
        <p class="wr-kicker">Busiest day</p>
        <h2 class="wr-h2 wr-day-title">${c(de(R.key))}</h2>
      </div>
      <div class="wr-body wr-day-body">
        <span class="wr-mini-label">${W.length===1?"Top day":`Top ${W.length} days`} by estimated energy</span>
        <div class="wr-bars" role="img" aria-label="Top ${W.length} days by estimated energy: ${c(t)}">${a}</div>
        <p class="wr-lead">${L(R.energy*1e3)} Wh across ${I(R.count)} saved ${R.count===1?"result":"results"}.</p>
      </div>
    `)}if(K>0){let t=Math.min(S.len,14),a="";for(let o=0;o<t;o++)a+=`<span class="wr-streak-dot" style="--i:${o}" aria-hidden="true"></span>`;let r=S.len>14?`<span class="wr-streak-more">+${S.len-14} more</span>`:"";M("streak","Streak",`
      <div class="wr-head">
        <p class="wr-kicker">Streak</p>
        <h2 class="wr-h2">Your longest streak.</h2>
      </div>
      <div class="wr-body wr-streak-body">
        <div class="wr-anchor">
          <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green" data-count="${S.len}" data-fmt="int">${I(S.len)}</span><span class="wr-unit">${S.len===1?"day":"days"}</span></div>
          <p class="wr-range">${S.len===1?`One saved result on ${c(de(S.start))}.`:`Saved results on ${I(S.len)} days in a row, ${c(de(S.start))} to ${c(de(S.end))}.`}</p>
          <p class="wr-lead">Saved on ${I(K)} ${K===1?"day":"days"} in ${c(y)}.</p>
        </div>
        <div class="wr-streak-side wr-anim" style="--d:.16s">
          <span class="wr-mini-label">Days in a row</span>
          <div class="wr-streak-dots" aria-hidden="true">${a}${r}</div>
          <span class="wr-mini-note">One green square for each saved day in the run.</span>
        </div>
      </div>
    `)}T?M("region","Top data center or region",`
      <div class="wr-head">
        <p class="wr-kicker">Where it ran</p>
        <h2 class="wr-h2 wr-region-title">${c(T.name)}</h2>
      </div>
      <div class="wr-body wr-region-body">
        <div class="wr-anchor">
          <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green" data-count="${T.energy.mid*1e3}" data-fmt="wh">${L(T.energy.mid*1e3)}</span><span class="wr-unit">Wh</span></div>
          <p class="wr-range">Range ${L(T.energy.low*1e3)} to ${L(T.energy.high*1e3)} Wh</p>
          <p class="wr-lead">${c(T.operator)} · ${c(T.region||T.country)}</p>
          <p class="wr-sub">${oe(T.share,0)} of tokens · confidence ${c(T.confidence)}</p>
        </div>
        <div class="wr-map-bg wr-map-region wr-anim" style="--d:.14s" aria-hidden="true">${ze()}</div>
      </div>
    `):M("region","Top data center or region",`
      <div class="wr-head">
        <p class="wr-kicker">Where it ran</p>
        <h2 class="wr-h2">No data center matched these results.</h2>
      </div>
      <div class="wr-body wr-region-body">
        <div class="wr-anchor">
          <p class="wr-lead">These saved results did not match a known data center.</p>
          <div class="wr-hair" aria-hidden="true"></div>
          <a class="wr-btn wr-btn-secondary" href="#/">Run a calculation</a>
        </div>
      </div>
    `);let ke=x.length>U.length?`<p class="wr-limit-note">Your plan shows ${I(U.length)} of ${I(x.length)} saved results${w.historyDays?` (newest ${w.maxSavedResults}, last ${w.historyDays} days)`:""}. <a href="#/billing">See plans</a></p>`:"";M("close",`Your ${y} share card`,`
    <div class="wr-head">
      <p class="wr-kicker wr-anim" style="--d:.04s">That's a wrap</p>
      <h2 class="wr-h2 wr-anim" style="--d:.08s">Your ${c(y)} in one card.</h2>
    </div>
    <div class="wr-body wr-close-body">
      <div class="wr-share-card wr-anim" style="--d:.18s" aria-label="Share card">
        <div class="wr-share-top"><span class="wr-share-brand"><span class="wr-share-mark" aria-hidden="true"></span>Kleen</span><span class="wr-share-tag">Wrapped</span></div>
        <div class="wr-share-year" aria-hidden="true">${c(y)}</div>
        <p class="wr-share-title">Your year in AI use.</p>
        <div class="wr-share-stats">
          ${J.map(t=>`<div><span class="k">${c(t.k)}</span><span class="v${t.k==="Top model"?" is-model":""}">${c(t.v)}</span></div>`).join("")}
        </div>
        <p class="wr-share-foot">${c(w.name)} plan</p>
      </div>
      <div class="wr-share-side">
        <p class="wr-lead wr-anim" style="--d:.12s">From saved results.</p>
        <div class="wr-share-actions wr-anim" style="--d:.26s">
          <button type="button" class="wr-btn wr-btn-primary" data-wr-download>${D}Download PNG</button>
          <button type="button" class="wr-btn wr-btn-secondary" data-wr-replay>${A}Replay</button>
        </div>
        <p class="wr-share-status" role="status" data-wr-share-status></p>
        <p class="wr-source"><a class="inline-link" href="${Pe("/kleen/mockup/method/")}">Method</a></p>
        ${ke}
      </div>
    </div>
  `);let e=`Kleen Wrapped ${y}`,s=j.map((t,a)=>`<section class="wr-slide wr-kind-${c(t.kind)}" data-wr-slide data-wr-kind="${c(t.kind)}" data-wr-title="${c(t.title)}"${t.wait?' data-wr-wait="true"':""}${t.extra} aria-label="${a+1} of ${j.length}: ${c(t.title)}">
      <div class="wr-slide-inner">${t.inner}</div>
    </section>`).join(""),n=j.map((t,a)=>`<button type="button" class="wr-seg" data-wr-goto="${a}" aria-label="Go to slide ${a+1} of ${j.length}: ${c(t.title)}"><span class="wr-seg-track"><span class="wr-seg-fill"></span></span></button>`).join("");return`<div class="wr-deck" role="dialog" aria-modal="true" aria-label="${c(e)}" tabindex="-1" data-wr-deck>
    <header class="wr-top">
      <nav class="wr-back-nav" aria-label="Wrapped">
        <a class="wr-back" href="#/dashboard" aria-label="Back to Dashboard">${ce}<span>Back</span></a>
      </nav>
      <nav class="wr-progress" aria-label="Story progress">${n}</nav>
      <button type="button" class="wr-toggle" data-wr-toggle aria-label="Pause autoplay" aria-pressed="false"><span class="wr-toggle-icon" aria-hidden="true">${he}</span><span class="wr-toggle-label">Pause</span></button>
    </header>
    <div class="wr-stage" data-wr-stage>
      ${s}
    </div>
    <footer class="wr-footer">
      <span class="wr-count" data-wr-count>1 / ${j.length}</span>
      <nav class="wr-nav" aria-label="Slide navigation">
        <button type="button" class="wr-icon-btn" data-wr-prev aria-label="Previous slide">${ge}</button>
        <button type="button" class="wr-icon-btn" data-wr-next aria-label="Next slide">${ue}</button>
      </nav>
    </footer>
    <div class="wr-hold" data-wr-hold aria-hidden="true">Paused. Release to continue.</div>
    <p class="sr-only" role="status" aria-live="polite" data-wr-status></p>
    <script type="application/json" id="wr-data">${Ee}<\/script>
  </div>`}var We={pause:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M8 5v14"/><path d="M16 5v14"/></svg>',play:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7 5l12 7-12 7V5Z"/></svg>'};function it(l){if(!l)return{destroy(){}};let i=[...l.querySelectorAll("[data-wr-slide]")];if(!i.length){let e=s=>{s.key==="Escape"&&(s.preventDefault(),location.hash="#/dashboard")};return document.addEventListener("keydown",e),{destroy(){document.removeEventListener("keydown",e)}}}let g=l,w=l.querySelector("[data-wr-stage]")||l,y=[...l.querySelectorAll(".wr-seg")],x=l.querySelector("[data-wr-toggle]"),U=x?x.querySelector(".wr-toggle-icon"):null,H=x?x.querySelector(".wr-toggle-label"):null,X=l.querySelector("[data-wr-count]"),_=l.querySelector("[data-wr-prev]"),ce=l.querySelector("[data-wr-next]"),he=l.querySelector("[data-wr-hold]"),me=l.querySelector("[data-wr-status]"),ge=l.querySelector("#wr-data"),ue=null;try{ue=ge?JSON.parse(ge.textContent||"null"):null}catch{ue=null}let D=null,A=!1;try{D=window.matchMedia("(prefers-reduced-motion: reduce)"),A=!!D.matches}catch{D=null,A=!1}let u=-1,p=A,d=!1,F=!1,b=!1,T=typeof document<"u"?!!document.hidden:!1,E=0,N=0,re=0,Y=!1,pe=[],k=0,f=null,V=0,$=i.map(e=>{let s=e.dataset.wrKind;return s==="open"?6e3:s==="guess"?9e3:s==="close"?0:8e3});function K(e,s=3){if(typeof e!="number"||!Number.isFinite(e)||e===0)return"0";let n=Math.abs(e),t=Math.floor(Math.log10(n)),a=Math.max(0,Math.min(12,s-1-t));return Number(e.toFixed(a)).toLocaleString("en-US",{maximumFractionDigits:a,minimumFractionDigits:0})}function xe(e,s){if(!Number.isFinite(e))return String(e);if(s==="tokens"){let n=Math.abs(e);return n>=1e9?`${K(e/1e9,3)}B`:n>=1e6?`${K(e/1e6,3)}M`:n>=1e4?`${K(e/1e3,3)}K`:Math.round(e).toLocaleString("en-US")}if(s==="sig")return K(e,3);if(s==="eq"){let n=Math.abs(e);return n>=100?Math.round(e).toLocaleString("en-US"):n>=10?Number(e.toFixed(1)).toLocaleString("en-US"):Number(e.toFixed(2)).toLocaleString("en-US")}return s==="usd"?e.toLocaleString("en-US",{style:"currency",currency:"USD",maximumFractionDigits:2}):Math.round(e).toLocaleString("en-US")}function z(){pe.forEach(e=>cancelAnimationFrame(e)),pe=[]}function R(e){z();let s=[...e.querySelectorAll("[data-count]")];for(let n of s)n.dataset.wrFinal==null&&(n.dataset.wrFinal=n.textContent),n.textContent=n.dataset.wrFinal}function W(){let e=i.length,s=u>=0&&i[u]?i[u].dataset.wrKind:"",n=u>=0&&$[u]||8e3,t=0;u===e-1?t=1:F?t=0:A?t=1:t=Math.max(0,Math.min(1,E/n)),y.forEach((a,r)=>{let o=a.querySelector(".wr-seg-fill"),h=r<u?1:r===u?t:0;o&&(o.style.transform=`scaleX(${h.toFixed(4)})`),a.classList.toggle("is-current",r===u),r===u?a.setAttribute("aria-current","step"):a.removeAttribute("aria-current")}),X&&(X.textContent=`${u+1} / ${e}`),g.dataset.wrActive=s}function G(){if(g.classList.toggle("is-holding",b),!!x){if(A)x.disabled=!0,x.setAttribute("aria-pressed","true"),x.setAttribute("aria-label","Autoplay off because reduced motion is on"),H&&(H.textContent="Autoplay off"),U&&(U.innerHTML=We.pause);else{x.disabled=!1;let e=!p&&!d;x.setAttribute("aria-pressed",e?"false":"true"),x.setAttribute("aria-label",e?"Pause autoplay":d?"Play again from the start":"Play autoplay"),H&&(H.textContent=e?"Pause":"Play"),U&&(U.innerHTML=e?We.pause:We.play)}_&&(_.disabled=u<=0),ce&&(ce.disabled=u>=i.length-1)}}function S(e){me&&(me.textContent="",setTimeout(()=>{Y||(me.textContent=e)},60))}function Q(e){e&&e.classList.remove("is-active","is-pre","is-leaving-next","is-leaving-prev","is-reset-below")}function q(e,s,n=!1){if(e<0||(e>=i.length&&(e=i.length-1),!n&&e===u))return;let t=u,a=t>=0?i[t]:null,r=i[e];if(!r)return;a&&a!==r&&Q(a),i.forEach(h=>{h!==r&&Q(h)}),Q(r),r.classList.add("is-active"),u=e,E=0;let o=r.dataset.wrDone==="true";F=r.dataset.wrWait==="true"&&!o&&!A,d=u===i.length-1,d&&(E=$[u]||8e3),g.classList.toggle("is-waiting",!!F),z(),R(r),W(),G(),S(`Slide ${u+1} of ${i.length}: ${r.dataset.wrTitle||r.getAttribute("aria-label")||""}`)}function ne(){u>=i.length-1||q(u+1,1)}function J(){u<=0||q(u-1,-1)}function ve(){if(!A){if(d){$e();return}p=!p,N=0,G(),S(p?"Autoplay paused.":"Autoplay playing.")}}function Ee(e){let s=e.classList.toggle("is-flipped");e.setAttribute("aria-pressed",s?"true":"false");let n=e.querySelector(".wr-flip-front"),t=e.querySelector(".wr-flip-back");n&&n.setAttribute("aria-hidden",s?"true":"false"),t&&t.setAttribute("aria-hidden",s?"false":"true");let a=e.dataset.wrLabelFront||"Water card. Showing bottles. Flip for range and source.",r=e.dataset.wrLabelBack||"Water card. Showing range and source. Flip for bottles.";e.setAttribute("aria-label",s?r:a);let o=e.closest("[data-wr-slide]");o&&(o.dataset.wrDone="true",o===i[u]&&(F=!1,E=0,g.classList.remove("is-waiting"),W(),G(),A||S(s?"Card flipped to range and source.":"Card flipped back to bottles.")))}function j(e){let s=e.closest("[data-wr-slide]");if(!s||s.dataset.wrDone==="true")return;let n=[...s.querySelectorAll("[data-wr-guess]")],t=n.find(P=>P.dataset.wrCorrect==="true"),a=s.dataset.wrTie==="true",r=s.dataset.wrAnswerLabel||"",o=s.dataset.wrAnswerDetail||"";n.forEach(P=>{P.disabled=!0,P.setAttribute("aria-pressed",P===e?"true":"false"),a||P===t?P.classList.add("is-correct"):P===e&&P.classList.add("is-wrong")});let h=!a&&e===t,v=s.querySelector("[data-wr-guess-result]"),O=s.querySelector("[data-wr-guess-detail]");v&&(v.textContent=a?`It was a tie. ${r}.`:h?`You got it. ${r}.`:`Good guess. The answer was ${r}.`),O&&(O.textContent=o);let C=s.querySelector("[data-wr-reveal]");C&&(C.hidden=!1),s.classList.add("is-revealed"),s.dataset.wrDone="true",s===i[u]&&(F=!1,E=0,g.classList.remove("is-waiting"),W(),G())}function M(e,s,n,t,a,r,o,h){let v=r,O=()=>{e.font=`${h} ${v}px Inter, system-ui, -apple-system, "Segoe UI", sans-serif`};for(O();v>o&&e.measureText(s).width>a;)v-=1,O();let C=s;if(e.measureText(C).width>a){for(;C.length>1&&e.measureText(`${C}...`).width>a;)C=C.slice(0,-1);C=`${C.trimEnd()}...`}e.fillText(C,n,t)}function we(e,s,n,t){let a="#3AE374",r="#A6FAC2",o="#E8EAED",h="#9BA1A8",v="#2B3036";e.fillStyle="#08090A",e.fillRect(0,0,n,t),e.textBaseline="alphabetic",e.fillStyle=a,e.fillRect(72,68,26,26),e.fillStyle=o,e.font='600 36px Inter, system-ui, -apple-system, "Segoe UI", sans-serif',e.fillText("Kleen",114,92),e.font='600 22px Inter, system-ui, -apple-system, "Segoe UI", sans-serif',e.fillStyle=h,e.textAlign="right",e.fillText("WRAPPED",1008,90),e.textAlign="left",e.fillStyle=v,e.fillRect(72,140,936,2),e.fillStyle=a,e.font='600 176px Inter, system-ui, -apple-system, "Segoe UI", sans-serif',e.fillText(String(s&&s.year?s.year:""),64,338),e.fillStyle=o,e.font="600 44px Inter, system-ui, sans-serif",e.fillText("Your year in AI use.",72,424),e.fillStyle=h,e.font="400 26px Inter, system-ui, sans-serif",e.fillText("From saved results.",72,470);let O=s&&Array.isArray(s.stats)?s.stats.slice(0,6):[],C=560,P=170;O.forEach((qe,Ie)=>{let je=Ie%2,Xe=Math.floor(Ie/2),Ae=72+je*486,Me=C+Xe*P;e.fillStyle=h,e.font='500 20px Inter, system-ui, -apple-system, "Segoe UI", sans-serif',e.fillText(String(qe.k||"").toUpperCase(),Ae,Me),e.fillStyle=o,M(e,String(qe.v||""),Ae,Me+66,440,46,22,600),e.fillStyle="#1C2024",e.fillRect(Ae,Me+96,440,1)}),e.fillStyle=v,e.fillRect(72,1200,936,2),e.fillStyle=r,e.font="500 26px Inter, system-ui, sans-serif",e.fillText(s&&s.plan?`${s.plan} plan`:"",72,1258),e.fillStyle=a,e.fillRect(72,1300,60,6)}function ye(){let e=l.querySelector("[data-wr-share-status]"),s=ue||{year:"",plan:"",stats:[]},n;try{n=document.createElement("canvas"),n.width=1080,n.height=1350}catch{e&&(e.textContent="Could not make the PNG in this browser.");return}let t=n.getContext("2d");if(!t){e&&(e.textContent="Could not make the PNG in this browser.");return}try{we(t,s,n.width,n.height)}catch{e&&(e.textContent="Could not make the PNG in this browser.");return}let a=`kleen-wrapped-${s.year||"2026"}.png`,r=(o,h)=>{let v=document.createElement("a");v.href=o,v.download=a,v.style.display="none",document.body.appendChild(v),v.click(),v.remove(),h&&setTimeout(()=>{try{URL.revokeObjectURL(o)}catch{}},2e3),e&&(e.textContent=`Saved ${a}.`),S(`Share card saved as ${a}.`)};n.toBlob?n.toBlob(o=>{if(!o){e&&(e.textContent="Could not make the PNG in this browser.");return}r(URL.createObjectURL(o),!0)},"image/png"):r(n.toDataURL("image/png"),!1)}function be(){i.forEach(e=>{delete e.dataset.wrDone,e.classList.remove("is-revealed"),e.querySelectorAll("[data-wr-guess]").forEach(r=>{r.disabled=!1,r.classList.remove("is-correct","is-wrong"),r.removeAttribute("aria-pressed")});let s=e.querySelector("[data-wr-reveal]");s&&(s.hidden=!0);let n=e.querySelector("[data-wr-guess-result]");n&&(n.textContent="");let t=e.querySelector("[data-wr-guess-detail]");t&&(t.textContent="");let a=e.querySelector("[data-wr-flip]");if(a){a.classList.remove("is-flipped"),a.setAttribute("aria-pressed","false");let r=a.querySelector(".wr-flip-front"),o=a.querySelector(".wr-flip-back");r&&r.setAttribute("aria-hidden","false"),o&&o.setAttribute("aria-hidden","true"),a.dataset.wrLabelFront&&a.setAttribute("aria-label",a.dataset.wrLabelFront)}})}function $e(){be();let e=l.querySelector("[data-wr-share-status]");e&&(e.textContent=""),p=A,d=!1,F=!1,E=0,N=0,g.classList.remove("is-waiting"),u===0?(z(),R(i[0]),W(),G(),S(`Slide 1 of ${i.length} again.`)):q(0,1)}function fe(e){if(Y)return;let s=e.target instanceof Element?e.target:null;if(!s)return;if(s.closest("[data-wr-prev]")){e.preventDefault(),J();return}if(s.closest("[data-wr-next]")){e.preventDefault(),ne();return}if(s.closest("[data-wr-toggle]")){e.preventDefault(),ve();return}if(s.closest("[data-wr-replay]")){e.preventDefault(),$e();return}if(s.closest("[data-wr-download]")){e.preventDefault(),ye();return}let h=s.closest("[data-wr-goto]");if(h){e.preventDefault();let C=parseInt(h.dataset.wrGoto,10);Number.isFinite(C)&&q(C,C>=u?1:-1);return}let v=s.closest("[data-wr-flip]");if(v){e.preventDefault(),Ee(v);return}let O=s.closest("[data-wr-guess]");if(O){e.preventDefault(),j(O);return}s.closest('a, button, input, select, textarea, [role="button"]')||performance.now()<V||w.contains(s)&&ne()}function Ce(e){if(Y||e.altKey||e.ctrlKey||e.metaKey)return;let s=e.target instanceof Element?e.target:null;if(s&&s.closest('input, textarea, select, [contenteditable="true"]'))return;let n=s&&s.closest("button, a");(e.key===" "||e.key==="Enter")&&n||(e.key==="ArrowRight"||e.key==="ArrowDown"||e.key==="PageDown"?(e.preventDefault(),ne()):e.key==="ArrowLeft"||e.key==="ArrowUp"||e.key==="PageUp"?(e.preventDefault(),J()):e.key===" "?(e.preventDefault(),ve()):e.key==="Home"?(e.preventDefault(),q(0,-1)):e.key==="End"?(e.preventDefault(),q(i.length-1,1)):e.key==="Escape"&&(e.preventDefault(),location.hash="#/dashboard"))}function ie(e){if(Y||e.pointerType==="mouse"&&e.button!==0)return;let s=e.target instanceof Element?e.target:null;if(s&&!s.closest('button, a, input, select, textarea, [role="button"], [data-wr-flip]')&&!f){f={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now(),moved:!1,held:!1},b=!0,N=0,k=setTimeout(()=>{f&&(f.held=!0,g.classList.add("is-holding"),he&&(he.textContent="Paused. Release to continue."))},240);try{w.setPointerCapture&&w.setPointerCapture(e.pointerId)}catch{}}}function B(e){if(!f)return;let s=f;if(f=null,k&&(clearTimeout(k),k=0),b=!1,g.classList.remove("is-holding"),N=0,!e)return;let n=(s._lastX!=null?s._lastX:s.x)-s.x,t=(s._lastY!=null?s._lastY:s.y)-s.y,a=performance.now()-s.t;if(s.moved){V=performance.now()+400,Math.abs(t)>=40&&Math.abs(t)>=Math.abs(n)&&(t<0?ne():J());return}(s.held||a>=380)&&(V=performance.now()+400)}function Z(e){if(!f||e.pointerId!==f.id)return;let s=Math.abs(e.clientY-f.y),n=Math.abs(e.clientX-f.x);f._lastX=e.clientX,f._lastY=e.clientY,(s>10||n>10)&&(f.moved=!0),f.moved&&k&&(clearTimeout(k),k=0,g.classList.remove("is-holding"))}function ee(e){!f||e.pointerId!==f.id||(f._lastX=e.clientX,f._lastY=e.clientY,B(!0))}function te(e){!f||e.pointerId!==f.id||B(!1)}function se(){T=!!document.hidden,T&&(b=!1,k&&(clearTimeout(k),k=0),g.classList.remove("is-holding")),N=0}function le(e){if(A=!!e.matches,p=A,F=!1,g.classList.remove("is-waiting"),N=0,i.forEach(s=>{A&&s.querySelectorAll("[data-count]").forEach(n=>{n.dataset.wrFinal!=null&&(n.textContent=n.dataset.wrFinal)})}),i[u]){z(),R(i[u]);let s=i[u].dataset.wrDone==="true";F=i[u].dataset.wrWait==="true"&&!s&&!A,g.classList.toggle("is-waiting",!!F)}W(),G()}function ke(e){if(Y)return;N||(N=e);let s=Math.max(0,Math.min(100,e-N));if(N=e,u>=0){if(!A&&!p&&!b&&!T&&!d&&!F){E+=s;let t=$[u]||8e3;E>=t&&(E=t,q(u+1,1))}W()}re=requestAnimationFrame(ke)}if(l.addEventListener("click",fe),document.addEventListener("keydown",Ce),document.addEventListener("visibilitychange",se),w.addEventListener("pointerdown",ie),w.addEventListener("pointermove",Z),w.addEventListener("pointerup",ee),w.addEventListener("pointercancel",te),D&&(D.addEventListener?D.addEventListener("change",le):D.addListener&&D.addListener(le)),q(0,1,!0),N=0,re=requestAnimationFrame(ke),document.activeElement===document.body||document.activeElement===document.getElementById("main"))try{l.focus({preventScroll:!0})}catch{}return{destroy(){Y||(Y=!0,cancelAnimationFrame(re),z(),k&&clearTimeout(k),l.removeEventListener("click",fe),document.removeEventListener("keydown",Ce),document.removeEventListener("visibilitychange",se),w.removeEventListener("pointerdown",ie),w.removeEventListener("pointermove",Z),w.removeEventListener("pointerup",ee),w.removeEventListener("pointercancel",te),D&&(D.removeEventListener?D.removeEventListener("change",le):D.removeListener&&D.removeListener(le)),i.forEach(e=>{e._wrLeaveTimer&&clearTimeout(e._wrLeaveTimer)}),document.body.classList.remove("wr-open"))}}}export{it as initWrapped,nt as viewWrapped};
