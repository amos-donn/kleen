import{D as Oe,H as Ue,J as _e,O as Ye,Q as Ke,R as Te,S as He,m as Be}from"./chunk.4Y5HRLVP.js";import"./chunk.4Q5HE5QJ.js";import{d as Fe,f as Se}from"./chunk.4C2DYMQE.js";import{a as o,b as ke,d as De,g as ae,h as I,i as oe,j as Re}from"./chunk.7UU5SSWB.js";import{a as Pe}from"./chunk.RRHUPC23.js";var Je=["January","February","March","April","May","June","July","August","September","October","November","December"];function T(l){return Number.isFinite(l)?l>=100?Math.round(l).toLocaleString("en-US"):l>=10?Number(l.toFixed(1)).toLocaleString("en-US"):Number(l.toFixed(2)).toLocaleString("en-US"):"n/a"}function E(l){return ke(l,3)}function Ge(l){let i=l&&(l.day||(l.savedAt?String(l.savedAt).slice(0,10):""));return/^\d{4}-\d{2}-\d{2}$/.test(i)?i:""}function Ne(l){let i=/^(\d{4})-(\d{2})-(\d{2})$/.exec(l||"");return i?`${Number(i[3])} ${Je[Number(i[2])-1]||i[2]}`:"n/a"}function de(l){let i=/^(\d{4})-(\d{2})-(\d{2})$/.exec(l||"");return i?`${Number(i[3])} ${Je[Number(i[2])-1]||i[2]} ${i[1]}`:"n/a"}function Ve(l,i){let[h,w,g]=l.split("-").map(Number),[S,U,H]=i.split("-").map(Number);return Math.round((Date.UTC(S,U-1,H)-Date.UTC(h,w-1,g))/864e5)}function ze(){let l="";for(let i=0;i<3;i++)for(let h=0;h<8;h++){let w=32+h*56,g=26+i*68;l+=`<rect class="wr-dc-rack" x="${w}" y="${g}" width="36" height="48" rx="4"></rect>`,l+=`<rect class="wr-dc-led" x="${w+8}" y="${g+12}" width="20" height="3" rx="1.5"></rect>`,l+=`<rect class="wr-dc-led" x="${w+8}" y="${g+23}" width="20" height="3" rx="1.5"></rect>`}return`<svg class="wr-map-svg" viewBox="0 0 500 250" aria-hidden="true" focusable="false">
    <g>${l}</g>
    <circle class="wr-dc-cut" cx="250" cy="112" r="64"></circle>
    <circle class="wr-dc-ring" cx="250" cy="112" r="62"></circle>
    <circle class="wr-dc-ring wr-dc-ring2" cx="250" cy="112" r="82"></circle>
    <path class="wr-dc-pin" d="M250 68c-17 0-31 13-31 30 0 23 31 50 31 50s31-27 31-50c0-17-14-30-31-30z"></path>
    <circle class="wr-dc-pin-dot" cx="250" cy="98" r="9"></circle>
  </svg>`}function Qe(l){let i=Math.max(0,Math.min(1,l)),h=16-i*12,w=i*12;return`<svg class="wr-bottle" viewBox="0 0 12 34" aria-hidden="true" focusable="false">
    <rect class="wr-bottle-fill" x="3" y="${h.toFixed(2)}" width="6" height="${Math.max(0,w).toFixed(2)}" rx="1.5"></rect>
    <rect class="wr-bottle-outline" x="4.5" y="1.5" width="3" height="3" rx="0.8"></rect>
    <path class="wr-bottle-outline" d="M4.5 4.5h3c.6 0 1 .4 1 1v1.2c1.4.9 2 2.4 2 4.3v17c0 1.5-.8 2.5-2.2 2.5H3.7c-1.4 0-2.2-1-2.2-2.5v-17c0-1.9.6-3.4 2-4.3V5.5c0-.6.4-1 1-1Z"></path>
  </svg>`}function Ze(l=""){return l}function nt(l,i,h){let w=Be(i),g=String(h||new Date().getFullYear()),S=Ue(),U=Oe(i,S),H=Ke(U,g),X=_e(H),_='viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"',ce=`<svg ${_}><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg>`,fe=`<svg ${_}><path d="M8 5v14"/><path d="M16 5v14"/></svg>`,he=`<svg ${_}><path d="M7 5l12 7-12 7V5Z"/></svg>`,ge=`<svg ${_}><path d="m6 15 6-6 6 6"/></svg>`,ue=`<svg ${_}><path d="m6 9 6 6 6-6"/></svg>`,M=`<svg ${_}><path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/></svg>`,C=`<svg ${_}><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>`;if(H.length===0)return`<div class="wr-deck wr-deck-empty" role="dialog" aria-modal="true" aria-label="Kleen Wrapped ${o(g)}" tabindex="-1">
      <header class="wr-top">
        <nav class="wr-back-nav" aria-label="Wrapped">
          <a class="wr-back" href="#/dashboard" aria-label="Back to Dashboard">${ce}<span>Back</span></a>
        </nav>
      </header>
      <div class="wr-slide-inner wr-empty">
        <div class="wr-open-grid">
          <div class="wr-open-lead">
            <p class="wr-kicker">Kleen Wrapped</p>
            <div class="wr-title" aria-hidden="true"><span class="wr-empty-year">${o(g)}</span></div>
          </div>
          <div class="wr-open-aside">
            <p class="wr-lead">No saved results in ${o(g)} yet.</p>
            <div class="wr-hair" aria-hidden="true"></div>
            <a class="wr-btn wr-btn-primary" href="#/">Run your first calculation</a>
          </div>
        </div>
      </div>
    </div>`;let d=Ye(X),p=d.totals,u=He(p),F=p.count===1?"result":"results",v=d.models[0]||null,D=d.regions[0]||null,L=p.tokens.total,N=p.tokens.in,re=p.tokens.out,Y=L>0?N/L:0,pe=L>0?re/L:0,$={low:p.energy.low*1e3,mid:p.energy.mid*1e3,high:p.energy.high*1e3},f=new Map;for(let t of X){let a=Ge(t);if(!a)continue;let r=f.get(a);r||(r={key:a,count:0,energy:0},f.set(a,r)),r.count+=1,r.energy+=t.energy&&typeof t.energy.mid=="number"&&Number.isFinite(t.energy.mid)?t.energy.mid:0}let V=[...f.values()],y=V.map(t=>t.key).sort(),K=y.length,Le=y[0]||"",z=y[y.length-1]||"",R=V.slice().sort((t,a)=>a.energy-t.energy||a.count-t.count||a.key.localeCompare(t.key))[0]||null,W=V.slice().sort((t,a)=>a.energy-t.energy||a.count-t.count||a.key.localeCompare(t.key)).slice(0,5),G=Math.max(...W.map(t=>t.energy),0),k={len:0,start:"",end:""};if(y.length){let t=y[0],a=1,r={len:1,start:y[0],end:y[0]};for(let n=1;n<y.length;n++)Ve(y[n-1],y[n])===1?a+=1:(a>r.len&&(r={len:a,start:t,end:y[n-1]}),t=y[n],a=1);a>r.len&&(r={len:a,start:t,end:y[y.length-1]}),k=r}let Q=0,q=0;for(let t of X){let a=t.result&&t.result.totals&&t.result.totals.spend;a&&typeof a.value=="number"&&Number.isFinite(a.value)&&(Q+=a.value,q+=1)}let ne=q>0,J=[{k:"Saved results",v:I(p.count)},{k:"Tokens",v:ae(L)},{k:"Energy",v:`${E($.mid)} Wh`},{k:"Water",v:`${T(u.bottles.mid)} bottles`},{k:"CO2",v:`${T(u.miles.mid)} miles`}];v?J.push({k:"Top model",v:Se(v.model)}):R&&J.push({k:"Busiest day",v:Ne(R.key)});let ve={year:g,plan:w.name,stats:J},xe=JSON.stringify(ve).replace(/</g,"\\u003c"),j=[],A=(t,a,r,n={})=>{j.push({kind:t,title:a,wait:!!n.wait,extra:Ze(n.extra||""),inner:r})};A("open",`Kleen Wrapped ${g}`,`
    <div class="wr-open-grid">
      <div class="wr-open-lead">
        <p class="wr-kicker wr-anim" style="--d:.05s">Kleen Wrapped</p>
        <h1 class="wr-title wr-anim" style="--d:.12s"><span class="wr-year">${o(g)}</span></h1>
      </div>
      <div class="wr-open-aside">
        <p class="wr-lead wr-anim" style="--d:.2s">Your year in AI use, from ${I(p.count)} saved ${F}.</p>
        <div class="wr-hair" aria-hidden="true" style="--d:.28s"></div>
        <button type="button" class="wr-btn wr-btn-primary wr-start wr-anim" style="--d:.42s" data-wr-next>Start</button>
      </div>
    </div>
  `),A("count","Saved calculations and requests",`
    <div class="wr-head">
      <p class="wr-kicker">Calculations</p>
      <h2 class="wr-h2">The year in saved results.</h2>
    </div>
    <div class="wr-body wr-count-body">
      <div class="wr-anchor">
        <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green" data-count="${p.count}" data-fmt="int">${I(p.count)}</span><span class="wr-unit">${F}</span></div>
        <p class="wr-range">${Le?`Saved between ${o(de(Le))} and ${o(de(z))}`:"No dated results"}</p>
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
  `),A("tokens","Tokens",`
    <div class="wr-head">
      <p class="wr-kicker">Tokens</p>
      <h2 class="wr-h2">Tokens you counted.</h2>
    </div>
    <div class="wr-body wr-tokens-body">
      <div class="wr-anchor">
        <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big" data-count="${L}" data-fmt="tokens">${ae(L)}</span><span class="wr-unit">tokens</span></div>
        <p class="wr-lead wr-anim" style="--d:.12s">Input and output tokens across ${I(p.count)} saved ${F}.</p>
      </div>
      <div class="wr-support wr-split">
        <div class="wr-split-row"><span class="wr-split-label">Input <strong>${ae(N)}</strong></span><span>${oe(Y,0)}</span></div>
        <div class="wr-bar-track"><span class="wr-split-fill" style="--p:${(Y*100).toFixed(2)};--d:.15s"></span></div>
        <div class="wr-split-row"><span class="wr-split-label">Output <strong>${ae(re)}</strong></span><span>${oe(pe,0)}</span></div>
        <div class="wr-bar-track"><span class="wr-split-fill is-out" style="--p:${(pe*100).toFixed(2)};--d:.25s"></span></div>
      </div>
    </div>
  `),A("energy","Energy in Wh and bulb hours",`
    <div class="wr-head">
      <p class="wr-kicker">Energy</p>
      <h2 class="wr-h2">Energy, in watt hours.</h2>
    </div>
    <div class="wr-body wr-energy-grid">
      <div class="wr-anchor wr-energy-main">
        <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green" data-count="${$.mid}" data-fmt="sig">${E($.mid)}</span><span class="wr-unit">Wh</span></div>
        <p class="wr-range">Range ${E($.low)} to ${E($.high)} Wh</p>
        <p class="wr-lead">About <strong>${T(u.bulb.mid)} hours</strong> of an 8 W LED bulb. Bulb range ${T(u.bulb.low)} to ${T(u.bulb.high)} hours.</p>
      </div>
      <div class="wr-ring-wrap wr-anim" style="--d:.16s">
        <svg class="wr-ring" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
          <circle class="wr-ring-track" cx="60" cy="60" r="50"></circle>
          <circle class="wr-ring-fill" cx="60" cy="60" r="50"></circle>
        </svg>
        <div class="wr-ring-center"><span data-count="${u.bulb.mid}" data-fmt="eq">${T(u.bulb.mid)}</span><span>bulb hours</span></div>
      </div>
    </div>
  `);let me=Math.min(14,Math.max(0,Math.ceil(u.bottles.mid))),ye="";for(let t=0;t<me;t++){let a=1;t===me-1&&u.bottles.mid<=14&&(a=Math.max(.08,Math.min(1,u.bottles.mid-t))),ye+=`<span class="wr-bottle-pop" style="--i:${t}">${Qe(a)}</span>`}let Ee=u.bottles.mid<=0?"No water recorded in these results.":u.bottles.mid>14?`Showing 14 of ${T(u.bottles.mid)} bottles.`:"Each icon is one 500 mL bottle.",we="Water card. Showing water use in 500 mL bottles. Flip for range.";A("water","Water in 500 mL bottles",`
    <div class="wr-head">
      <p class="wr-kicker">Water</p>
      <h2 class="wr-h2">Water, in 500 mL bottles.</h2>
    </div>
    <div class="wr-body wr-water-body">
      <div class="wr-flip-wrap">
        <button type="button" class="wr-flip" data-wr-flip aria-pressed="false" aria-label="${o(we)}" data-wr-label-front="${o(we)}" data-wr-label-back="${o("Water card. Showing range. Flip for bottles.")}">
          <span class="wr-flip-inner">
            <span class="wr-flip-face wr-flip-front">
              <span class="wr-flip-kicker">500 mL bottles</span>
              <span class="wr-flip-big" data-count="${u.bottles.mid}" data-fmt="eq">${T(u.bottles.mid)}</span>
              <span class="wr-bottles" aria-hidden="true">${ye}</span>
              <span class="wr-flip-caption">${o(Ee)}</span>
              <span class="wr-flip-cue">Tap to flip</span>
            </span>
            <span class="wr-flip-face wr-flip-back" aria-hidden="true">
              <span class="wr-flip-kicker">Range</span>
              <span class="wr-flip-range">${T(u.bottles.low)} to ${T(u.bottles.high)} bottles</span>
              <span class="wr-flip-detail">Water total: ${ke(p.water.mid,3)} L. Range ${o(De(p.water,"water").range)}.</span>
              <span class="wr-flip-detail">Bottle size: ${Te.bottleMl} mL.</span>
              <span class="wr-flip-cue">Tap to flip back</span>
            </span>
          </span>
        </button>
      </div>
      <div class="wr-water-side">
        <p class="wr-range">Range ${T(u.bottles.low)} to ${T(u.bottles.high)} bottles</p>
        <p class="wr-lead">Water total: ${ke(p.water.mid,3)} L. Range ${o(De(p.water,"water").range)}.</p>
        <p class="wr-sub">Bottle size: ${Te.bottleMl} mL. Tap the card to flip between bottles and range.</p>
      </div>
    </div>
  `,{wait:!0}),A("co2","CO2 in 2026 Honda Pilot miles",`
    <div class="wr-head">
      <p class="wr-kicker">CO2</p>
      <h2 class="wr-h2">The same CO2 as driving miles.</h2>
    </div>
    <div class="wr-body wr-co2-body">
      <div class="wr-anchor">
        <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big" data-count="${u.miles.mid}" data-fmt="eq">${T(u.miles.mid)}</span><span class="wr-unit">miles</span></div>
        <p class="wr-range">Range ${T(u.miles.low)} to ${T(u.miles.high)} miles</p>
        <p class="wr-lead wr-anim" style="--d:.12s">In a 2026 Honda Pilot.</p>
      </div>
      <div class="wr-co2-side wr-anim" style="--d:.18s">
        <span class="wr-mini-label">One car trip</span>
        <div class="wr-road" aria-hidden="true"><span class="wr-road-line"></span><span class="wr-road-dot"></span></div>
      </div>
    </div>
  `),A("cost","Cost",`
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
  `);let ie="",B=[],Z="",ee=!1;if(d.models.length>=2)B=d.models.slice(0,3).map((a,r)=>({id:`m${r}`,label:Se(a.model),sub:Fe(a.provider),correct:r===0})),Z="m0",ie="Which model used the most energy?";else{let t=0,a=0;for(let r of X){let n=Ge(r),c=n?Number(n.slice(5,7)):0,m=r.energy&&typeof r.energy.mid=="number"&&Number.isFinite(r.energy.mid)?r.energy.mid:0;c>=1&&c<=6?t+=m:c>=7&&(a+=m)}ee=t===a,Z=ee?"":t>a?"h1":"h2",B=[{id:"h1",label:`Jan to Jun (${E(t*1e3)} Wh)`,sub:"First half of the year",correct:Z==="h1"},{id:"h2",label:`Jul to Dec (${E(a*1e3)} Wh)`,sub:"Second half of the year",correct:Z==="h2"}],ie=`Which half of ${g} used more energy?`,B._detail=`Jan to Jun: ${E(t*1e3)} Wh. Jul to Dec: ${E(a*1e3)} Wh.`}let te="",se="";if(d.models.length>=2){let t=B[0];te=t.label,se=`${t.sub} · ${ae(v.tokens)} tokens · ${oe(v.share,0)} of tokens · ${E(v.energy.mid*1e3)} Wh estimated`}else ee?(te="Both halves tied",se=B._detail):(te=B.find(a=>a.correct).label.replace(/\s*\([^)]*\)\s*$/,""),se=B._detail);let be=B.map(t=>`<button type="button" class="wr-guess-btn" data-wr-guess data-guess-id="${o(t.id)}"${t.correct?' data-wr-correct="true"':""}><span class="wr-guess-name">${o(t.label)}</span><span class="wr-guess-sub">${o(t.sub)}</span></button>`).join("");if(A("guess","Guess before the reveal",`
    <div class="wr-head">
      <p class="wr-kicker">Guess first</p>
      <h2 class="wr-h2">${o(ie)}</h2>
    </div>
    <div class="wr-body wr-guess-body">
      <div class="wr-guess-options wr-anim" style="--d:.08s" role="group" aria-label="Pick one answer">${be}</div>
      <div class="wr-guess-reveal" data-wr-reveal hidden>
        <p class="wr-guess-result" data-wr-guess-result role="status"></p>
        <p class="wr-guess-detail" data-wr-guess-detail></p>
      </div>
      <p class="wr-guess-hint wr-anim" style="--d:.16s">Pick an answer.</p>
    </div>
  `,{wait:!0,extra:` data-wr-answer-label="${o(te)}" data-wr-answer-detail="${o(se)}"${ee?' data-wr-tie="true"':""}`}),v){let t=Se(v.model),a=v.share||0;A("model","Top model",`
      <div class="wr-head">
        <p class="wr-kicker">Top model</p>
        <h2 class="wr-h2 wr-model-title">${o(t)}</h2>
      </div>
      <div class="wr-body wr-model-body">
        <div class="wr-anchor">
          <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green">${oe(a,0)}</span><span class="wr-unit">of tokens</span></div>
          <p class="wr-range">Energy range ${E(v.energy.low*1e3)} to ${E(v.energy.high*1e3)} Wh.</p>
          <p class="wr-lead">${o(Fe(v.provider))} used the most estimated energy in your year.</p>
        </div>
        <div class="wr-model-side wr-anim" style="--d:.16s">
          <div class="wr-mini-label">Share of tokens</div>
          <div class="wr-bar-track wr-model-bar"><span class="wr-split-fill" style="--p:${(a*100).toFixed(2)};--d:.16s"></span></div>
          <div class="wr-chips">
            <span class="wr-chip"><strong data-count="${v.tokens}" data-fmt="tokens">${ae(v.tokens)}</strong> tokens</span>
            <span class="wr-chip"><strong>${E(v.energy.mid*1e3)} Wh</strong> estimated</span>
          </div>
        </div>
      </div>
    `)}if(R){let t=W.map(r=>`${Ne(r.key)}: ${E(r.energy*1e3)} Wh`).join("; "),a=W.map((r,n)=>{let c=G>0?Math.max(6,Math.round(r.energy/G*100)):6;return`<div class="wr-bar-col" aria-hidden="true">
        <span class="wr-bar-fill${n===0?" is-top":""}" style="--h:${c}%;--d:${(.12+n*.07).toFixed(2)}s"></span>
        <span class="wr-bar-label">${o(Ne(r.key))}</span>
      </div>`}).join("");A("day","Busiest day",`
      <div class="wr-head">
        <p class="wr-kicker">Busiest day</p>
        <h2 class="wr-h2 wr-day-title">${o(de(R.key))}</h2>
      </div>
      <div class="wr-body wr-day-body">
        <span class="wr-mini-label">${W.length===1?"Top day":`Top ${W.length} days`} by estimated energy</span>
        <div class="wr-bars" role="img" aria-label="Top ${W.length} days by estimated energy: ${o(t)}">${a}</div>
        <p class="wr-lead">${E(R.energy*1e3)} Wh across ${I(R.count)} saved ${R.count===1?"result":"results"}.</p>
      </div>
    `)}if(K>0){let t=Math.min(k.len,14),a="";for(let n=0;n<t;n++)a+=`<span class="wr-streak-dot" style="--i:${n}" aria-hidden="true"></span>`;let r=k.len>14?`<span class="wr-streak-more">+${k.len-14} more</span>`:"";A("streak","Streak",`
      <div class="wr-head">
        <p class="wr-kicker">Streak</p>
        <h2 class="wr-h2">Your longest streak.</h2>
      </div>
      <div class="wr-body wr-streak-body">
        <div class="wr-anchor">
          <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green" data-count="${k.len}" data-fmt="int">${I(k.len)}</span><span class="wr-unit">${k.len===1?"day":"days"}</span></div>
          <p class="wr-range">${k.len===1?`One saved result on ${o(de(k.start))}.`:`Saved results on ${I(k.len)} days in a row, ${o(de(k.start))} to ${o(de(k.end))}.`}</p>
          <p class="wr-lead">Saved on ${I(K)} ${K===1?"day":"days"} in ${o(g)}.</p>
        </div>
        <div class="wr-streak-side wr-anim" style="--d:.16s">
          <span class="wr-mini-label">Days in a row</span>
          <div class="wr-streak-dots" aria-hidden="true">${a}${r}</div>
          <span class="wr-mini-note">One green square for each saved day in the run.</span>
        </div>
      </div>
    `)}D?A("region","Top data center or region",`
      <div class="wr-head">
        <p class="wr-kicker">Where it ran</p>
        <h2 class="wr-h2 wr-region-title">${o(D.name)}</h2>
      </div>
      <div class="wr-body wr-region-body">
        <div class="wr-anchor">
          <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green" data-count="${D.energy.mid*1e3}" data-fmt="wh">${E(D.energy.mid*1e3)}</span><span class="wr-unit">Wh</span></div>
          <p class="wr-range">Range ${E(D.energy.low*1e3)} to ${E(D.energy.high*1e3)} Wh</p>
          <p class="wr-lead">${o(D.operator)} · ${o(D.region||D.country)}</p>
          <p class="wr-sub">${oe(D.share,0)} of tokens · confidence ${o(D.confidence)}</p>
        </div>
        <div class="wr-map-bg wr-map-region wr-anim" style="--d:.14s" aria-hidden="true">${ze()}</div>
      </div>
    `):A("region","Top data center or region",`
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
    `);let le=S.length>U.length?`<p class="wr-limit-note">Your plan shows ${I(U.length)} of ${I(S.length)} saved results${w.historyDays?` (newest ${w.maxSavedResults}, last ${w.historyDays} days)`:""}. <a href="#/billing">See plans</a></p>`:"";A("close",`Your ${g} share card`,`
    <div class="wr-head">
      <p class="wr-kicker wr-anim" style="--d:.04s">That's a wrap</p>
      <h2 class="wr-h2 wr-anim" style="--d:.08s">Your ${o(g)} in one card.</h2>
    </div>
    <div class="wr-body wr-close-body">
      <div class="wr-share-card wr-anim" style="--d:.18s" aria-label="Share card">
        <div class="wr-share-top"><span class="wr-share-brand"><span class="wr-share-mark" aria-hidden="true"></span>Kleen</span><span class="wr-share-tag">Wrapped</span></div>
        <div class="wr-share-year" aria-hidden="true">${o(g)}</div>
        <p class="wr-share-title">Your year in AI use.</p>
        <div class="wr-share-stats">
          ${J.map(t=>`<div><span class="k">${o(t.k)}</span><span class="v${t.k==="Top model"?" is-model":""}">${o(t.v)}</span></div>`).join("")}
        </div>
        <p class="wr-share-foot">${o(w.name)} plan</p>
      </div>
      <div class="wr-share-side">
        <p class="wr-lead wr-anim" style="--d:.12s">From saved results.</p>
        <div class="wr-share-actions wr-anim" style="--d:.26s">
          <button type="button" class="wr-btn wr-btn-primary" data-wr-download>${M}Download PNG</button>
          <button type="button" class="wr-btn wr-btn-secondary" data-wr-replay>${C}Replay</button>
        </div>
        <p class="wr-share-status" role="status" data-wr-share-status></p>
        <p class="wr-source"><a class="inline-link" href="${Pe("/kleen/mockup/method/")}">Method</a></p>
        ${le}
      </div>
    </div>
  `);let $e=`Kleen Wrapped ${g}`,e=j.map((t,a)=>`<section class="wr-slide wr-kind-${o(t.kind)}" data-wr-slide data-wr-kind="${o(t.kind)}" data-wr-title="${o(t.title)}"${t.wait?' data-wr-wait="true"':""}${t.extra} aria-label="${a+1} of ${j.length}: ${o(t.title)}">
      <div class="wr-slide-inner">${t.inner}</div>
    </section>`).join(""),s=j.map((t,a)=>`<button type="button" class="wr-seg" data-wr-goto="${a}" aria-label="Go to slide ${a+1} of ${j.length}: ${o(t.title)}"><span class="wr-seg-track"><span class="wr-seg-fill"></span></span></button>`).join("");return`<div class="wr-deck" role="dialog" aria-modal="true" aria-label="${o($e)}" tabindex="-1" data-wr-deck>
    <header class="wr-top">
      <nav class="wr-back-nav" aria-label="Wrapped">
        <a class="wr-back" href="#/dashboard" aria-label="Back to Dashboard">${ce}<span>Back</span></a>
      </nav>
      <nav class="wr-progress" aria-label="Story progress">${s}</nav>
      <button type="button" class="wr-toggle" data-wr-toggle aria-label="Pause autoplay" aria-pressed="false"><span class="wr-toggle-icon" aria-hidden="true">${fe}</span><span class="wr-toggle-label">Pause</span></button>
    </header>
    <div class="wr-stage" data-wr-stage>
      ${e}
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
    <script type="application/json" id="wr-data">${xe}<\/script>
  </div>`}var We={pause:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M8 5v14"/><path d="M16 5v14"/></svg>',play:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7 5l12 7-12 7V5Z"/></svg>'};function it(l){if(!l)return{destroy(){}};let i=[...l.querySelectorAll("[data-wr-slide]")];if(!i.length){let e=s=>{s.key==="Escape"&&(s.preventDefault(),location.hash="#/dashboard")};return document.addEventListener("keydown",e),{destroy(){document.removeEventListener("keydown",e)}}}let h=l,w=l.querySelector("[data-wr-stage]")||l,g=[...l.querySelectorAll(".wr-seg")],S=l.querySelector("[data-wr-toggle]"),U=S?S.querySelector(".wr-toggle-icon"):null,H=S?S.querySelector(".wr-toggle-label"):null,X=l.querySelector("[data-wr-count]"),_=l.querySelector("[data-wr-prev]"),ce=l.querySelector("[data-wr-next]"),fe=l.querySelector("[data-wr-hold]"),he=l.querySelector("[data-wr-status]"),ge=l.querySelector("#wr-data"),ue=null;try{ue=ge?JSON.parse(ge.textContent||"null"):null}catch{ue=null}let M=null,C=!1;try{M=window.matchMedia("(prefers-reduced-motion: reduce)"),C=!!M.matches}catch{M=null,C=!1}let d=-1,p=C,u=!1,F=!1,v=!1,D=typeof document<"u"?!!document.hidden:!1,L=0,N=0,re=0,Y=!1,pe=[],$=0,f=null,V=0,y=i.map(e=>{let s=e.dataset.wrKind;return s==="open"?6e3:s==="guess"?9e3:s==="close"?0:8e3});function K(e,s=3){if(typeof e!="number"||!Number.isFinite(e)||e===0)return"0";let t=Math.abs(e),a=Math.floor(Math.log10(t)),r=Math.max(0,Math.min(12,s-1-a));return Number(e.toFixed(r)).toLocaleString("en-US",{maximumFractionDigits:r,minimumFractionDigits:0})}function Le(e,s){if(!Number.isFinite(e))return String(e);if(s==="tokens"){let t=Math.abs(e);return t>=1e9?`${K(e/1e9,3)}B`:t>=1e6?`${K(e/1e6,3)}M`:t>=1e4?`${K(e/1e3,3)}K`:Math.round(e).toLocaleString("en-US")}if(s==="sig")return K(e,3);if(s==="eq"){let t=Math.abs(e);return t>=100?Math.round(e).toLocaleString("en-US"):t>=10?Number(e.toFixed(1)).toLocaleString("en-US"):Number(e.toFixed(2)).toLocaleString("en-US")}return s==="usd"?e.toLocaleString("en-US",{style:"currency",currency:"USD",maximumFractionDigits:2}):Math.round(e).toLocaleString("en-US")}function z(){pe.forEach(e=>cancelAnimationFrame(e)),pe=[]}function R(e){z();let s=[...e.querySelectorAll("[data-count]")];for(let t of s)t.dataset.wrFinal==null&&(t.dataset.wrFinal=t.textContent),t.textContent=t.dataset.wrFinal}function W(){let e=i.length,s=d>=0&&i[d]?i[d].dataset.wrKind:"",t=d>=0&&y[d]||8e3,a=0;d===e-1?a=1:F?a=0:C?a=1:a=Math.max(0,Math.min(1,L/t)),g.forEach((r,n)=>{let c=r.querySelector(".wr-seg-fill"),m=n<d?1:n===d?a:0;c&&(c.style.transform=`scaleX(${m.toFixed(4)})`),r.classList.toggle("is-current",n===d),n===d?r.setAttribute("aria-current","step"):r.removeAttribute("aria-current")}),X&&(X.textContent=`${d+1} / ${e}`),h.dataset.wrActive=s}function G(){if(h.classList.toggle("is-holding",v),!!S){if(C)S.disabled=!0,S.setAttribute("aria-pressed","true"),S.setAttribute("aria-label","Autoplay off because reduced motion is on"),H&&(H.textContent="Autoplay off"),U&&(U.innerHTML=We.pause);else{S.disabled=!1;let e=!p&&!u;S.setAttribute("aria-pressed",e?"false":"true"),S.setAttribute("aria-label",e?"Pause autoplay":u?"Play again from the start":"Play autoplay"),H&&(H.textContent=e?"Pause":"Play"),U&&(U.innerHTML=e?We.pause:We.play)}_&&(_.disabled=d<=0),ce&&(ce.disabled=d>=i.length-1)}}function k(e){he&&(he.textContent="",setTimeout(()=>{Y||(he.textContent=e)},60))}function Q(e){e&&e.classList.remove("is-active","is-pre","is-leaving-next","is-leaving-prev","is-reset-below")}function q(e,s,t=!1){if(e<0||(e>=i.length&&(e=i.length-1),!t&&e===d))return;let a=d,r=a>=0?i[a]:null,n=i[e];if(!n)return;r&&r!==n&&Q(r),i.forEach(m=>{m!==n&&Q(m)}),Q(n),n.classList.add("is-active"),d=e,L=0;let c=n.dataset.wrDone==="true";F=n.dataset.wrWait==="true"&&!c&&!C,u=d===i.length-1,u&&(L=y[d]||8e3),h.classList.toggle("is-waiting",!!F),z(),R(n),W(),G(),k(`Slide ${d+1} of ${i.length}: ${n.dataset.wrTitle||n.getAttribute("aria-label")||""}`)}function ne(){d>=i.length-1||q(d+1,1)}function J(){d<=0||q(d-1,-1)}function ve(){if(!C){if(u){we();return}p=!p,N=0,G(),k(p?"Autoplay paused.":"Autoplay playing.")}}function xe(e){let s=e.classList.toggle("is-flipped");e.setAttribute("aria-pressed",s?"true":"false");let t=e.querySelector(".wr-flip-front"),a=e.querySelector(".wr-flip-back");t&&t.setAttribute("aria-hidden",s?"true":"false"),a&&a.setAttribute("aria-hidden",s?"false":"true");let r=e.dataset.wrLabelFront||"Water card. Showing bottles. Flip for range and source.",n=e.dataset.wrLabelBack||"Water card. Showing range and source. Flip for bottles.";e.setAttribute("aria-label",s?n:r);let c=e.closest("[data-wr-slide]");c&&(c.dataset.wrDone="true",c===i[d]&&(F=!1,L=0,h.classList.remove("is-waiting"),W(),G(),C||k(s?"Card flipped to range and source.":"Card flipped back to bottles.")))}function j(e){let s=e.closest("[data-wr-slide]");if(!s||s.dataset.wrDone==="true")return;let t=[...s.querySelectorAll("[data-wr-guess]")],a=t.find(P=>P.dataset.wrCorrect==="true"),r=s.dataset.wrTie==="true",n=s.dataset.wrAnswerLabel||"",c=s.dataset.wrAnswerDetail||"";t.forEach(P=>{P.disabled=!0,P.setAttribute("aria-pressed",P===e?"true":"false"),r||P===a?P.classList.add("is-correct"):P===e&&P.classList.add("is-wrong")});let m=!r&&e===a,b=s.querySelector("[data-wr-guess-result]"),O=s.querySelector("[data-wr-guess-detail]");b&&(b.textContent=r?`It was a tie. ${n}.`:m?`You got it. ${n}.`:`Good guess. The answer was ${n}.`),O&&(O.textContent=c);let x=s.querySelector("[data-wr-reveal]");x&&(x.hidden=!1),s.classList.add("is-revealed"),s.dataset.wrDone="true",s===i[d]&&(F=!1,L=0,h.classList.remove("is-waiting"),W(),G())}function A(e,s,t,a,r,n,c,m){let b=n,O=()=>{e.font=`${m} ${b}px Inter, system-ui, -apple-system, "Segoe UI", sans-serif`};for(O();b>c&&e.measureText(s).width>r;)b-=1,O();let x=s;if(e.measureText(x).width>r){for(;x.length>1&&e.measureText(`${x}...`).width>r;)x=x.slice(0,-1);x=`${x.trimEnd()}...`}e.fillText(x,t,a)}function me(e,s,t,a){let r="#3AE374",n="#A6FAC2",c="#E8EAED",m="#9BA1A8",b="#2B3036";e.fillStyle="#08090A",e.fillRect(0,0,t,a),e.textBaseline="alphabetic",e.fillStyle=r,e.fillRect(72,68,26,26),e.fillStyle=c,e.font='600 36px Inter, system-ui, -apple-system, "Segoe UI", sans-serif',e.fillText("Kleen",114,92),e.font='600 22px Inter, system-ui, -apple-system, "Segoe UI", sans-serif',e.fillStyle=m,e.textAlign="right",e.fillText("WRAPPED",1008,90),e.textAlign="left",e.fillStyle=b,e.fillRect(72,140,936,2),e.fillStyle=r,e.font='600 176px Inter, system-ui, -apple-system, "Segoe UI", sans-serif',e.fillText(String(s&&s.year?s.year:""),64,338),e.fillStyle=c,e.font="600 44px Inter, system-ui, sans-serif",e.fillText("Your year in AI use.",72,424),e.fillStyle=m,e.font="400 26px Inter, system-ui, sans-serif",e.fillText("From saved results.",72,470);let O=s&&Array.isArray(s.stats)?s.stats.slice(0,6):[],x=560,P=170;O.forEach((qe,Ie)=>{let je=Ie%2,Xe=Math.floor(Ie/2),Ae=72+je*486,Me=x+Xe*P;e.fillStyle=m,e.font='500 20px Inter, system-ui, -apple-system, "Segoe UI", sans-serif',e.fillText(String(qe.k||"").toUpperCase(),Ae,Me),e.fillStyle=c,A(e,String(qe.v||""),Ae,Me+66,440,46,22,600),e.fillStyle="#1C2024",e.fillRect(Ae,Me+96,440,1)}),e.fillStyle=b,e.fillRect(72,1200,936,2),e.fillStyle=n,e.font="500 26px Inter, system-ui, sans-serif",e.fillText(s&&s.plan?`${s.plan} plan`:"",72,1258),e.fillStyle=r,e.fillRect(72,1300,60,6)}function ye(){let e=l.querySelector("[data-wr-share-status]"),s=ue||{year:"",plan:"",stats:[]},t;try{t=document.createElement("canvas"),t.width=1080,t.height=1350}catch{e&&(e.textContent="Could not make the PNG in this browser.");return}let a=t.getContext("2d");if(!a){e&&(e.textContent="Could not make the PNG in this browser.");return}try{me(a,s,t.width,t.height)}catch{e&&(e.textContent="Could not make the PNG in this browser.");return}let r=`kleen-wrapped-${s.year||"2026"}.png`,n=(c,m)=>{let b=document.createElement("a");b.href=c,b.download=r,b.style.display="none",document.body.appendChild(b),b.click(),b.remove(),m&&setTimeout(()=>{try{URL.revokeObjectURL(c)}catch{}},2e3),e&&(e.textContent=`Saved ${r}.`),k(`Share card saved as ${r}.`)};t.toBlob?t.toBlob(c=>{if(!c){e&&(e.textContent="Could not make the PNG in this browser.");return}n(URL.createObjectURL(c),!0)},"image/png"):n(t.toDataURL("image/png"),!1)}function Ee(){i.forEach(e=>{delete e.dataset.wrDone,e.classList.remove("is-revealed"),e.querySelectorAll("[data-wr-guess]").forEach(n=>{n.disabled=!1,n.classList.remove("is-correct","is-wrong"),n.removeAttribute("aria-pressed")});let s=e.querySelector("[data-wr-reveal]");s&&(s.hidden=!0);let t=e.querySelector("[data-wr-guess-result]");t&&(t.textContent="");let a=e.querySelector("[data-wr-guess-detail]");a&&(a.textContent="");let r=e.querySelector("[data-wr-flip]");if(r){r.classList.remove("is-flipped"),r.setAttribute("aria-pressed","false");let n=r.querySelector(".wr-flip-front"),c=r.querySelector(".wr-flip-back");n&&n.setAttribute("aria-hidden","false"),c&&c.setAttribute("aria-hidden","true"),r.dataset.wrLabelFront&&r.setAttribute("aria-label",r.dataset.wrLabelFront)}})}function we(){Ee();let e=l.querySelector("[data-wr-share-status]");e&&(e.textContent=""),p=C,u=!1,F=!1,L=0,N=0,h.classList.remove("is-waiting"),d===0?(z(),R(i[0]),W(),G(),k(`Slide 1 of ${i.length} again.`)):q(0,1)}function Ce(e){if(Y)return;let s=e.target instanceof Element?e.target:null;if(!s)return;if(s.closest("[data-wr-prev]")){e.preventDefault(),J();return}if(s.closest("[data-wr-next]")){e.preventDefault(),ne();return}if(s.closest("[data-wr-toggle]")){e.preventDefault(),ve();return}if(s.closest("[data-wr-replay]")){e.preventDefault(),we();return}if(s.closest("[data-wr-download]")){e.preventDefault(),ye();return}let m=s.closest("[data-wr-goto]");if(m){e.preventDefault();let x=parseInt(m.dataset.wrGoto,10);Number.isFinite(x)&&q(x,x>=d?1:-1);return}let b=s.closest("[data-wr-flip]");if(b){e.preventDefault(),xe(b);return}let O=s.closest("[data-wr-guess]");if(O){e.preventDefault(),j(O);return}s.closest('a, button, input, select, textarea, [role="button"]')||performance.now()<V||w.contains(s)&&ne()}function ie(e){if(Y||e.altKey||e.ctrlKey||e.metaKey)return;let s=e.target instanceof Element?e.target:null;if(s&&s.closest('input, textarea, select, [contenteditable="true"]'))return;let t=s&&s.closest("button, a");(e.key===" "||e.key==="Enter")&&t||(e.key==="ArrowRight"||e.key==="ArrowDown"||e.key==="PageDown"?(e.preventDefault(),ne()):e.key==="ArrowLeft"||e.key==="ArrowUp"||e.key==="PageUp"?(e.preventDefault(),J()):e.key===" "?(e.preventDefault(),ve()):e.key==="Home"?(e.preventDefault(),q(0,-1)):e.key==="End"?(e.preventDefault(),q(i.length-1,1)):e.key==="Escape"&&(e.preventDefault(),location.hash="#/dashboard"))}function B(e){if(Y||e.pointerType==="mouse"&&e.button!==0)return;let s=e.target instanceof Element?e.target:null;if(s&&!s.closest('button, a, input, select, textarea, [role="button"], [data-wr-flip]')&&!f){f={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now(),moved:!1,held:!1},v=!0,N=0,$=setTimeout(()=>{f&&(f.held=!0,h.classList.add("is-holding"),fe&&(fe.textContent="Paused. Release to continue."))},240);try{w.setPointerCapture&&w.setPointerCapture(e.pointerId)}catch{}}}function Z(e){if(!f)return;let s=f;if(f=null,$&&(clearTimeout($),$=0),v=!1,h.classList.remove("is-holding"),N=0,!e)return;let t=(s._lastX!=null?s._lastX:s.x)-s.x,a=(s._lastY!=null?s._lastY:s.y)-s.y,r=performance.now()-s.t;if(s.moved){V=performance.now()+400,Math.abs(a)>=40&&Math.abs(a)>=Math.abs(t)&&(a<0?ne():J());return}(s.held||r>=380)&&(V=performance.now()+400)}function ee(e){if(!f||e.pointerId!==f.id)return;let s=Math.abs(e.clientY-f.y),t=Math.abs(e.clientX-f.x);f._lastX=e.clientX,f._lastY=e.clientY,(s>10||t>10)&&(f.moved=!0),f.moved&&$&&(clearTimeout($),$=0,h.classList.remove("is-holding"))}function te(e){!f||e.pointerId!==f.id||(f._lastX=e.clientX,f._lastY=e.clientY,Z(!0))}function se(e){!f||e.pointerId!==f.id||Z(!1)}function be(){D=!!document.hidden,D&&(v=!1,$&&(clearTimeout($),$=0),h.classList.remove("is-holding")),N=0}function le(e){if(C=!!e.matches,p=C,F=!1,h.classList.remove("is-waiting"),N=0,i.forEach(s=>{C&&s.querySelectorAll("[data-count]").forEach(t=>{t.dataset.wrFinal!=null&&(t.textContent=t.dataset.wrFinal)})}),i[d]){z(),R(i[d]);let s=i[d].dataset.wrDone==="true";F=i[d].dataset.wrWait==="true"&&!s&&!C,h.classList.toggle("is-waiting",!!F)}W(),G()}function $e(e){if(Y)return;N||(N=e);let s=Math.max(0,Math.min(100,e-N));if(N=e,d>=0){if(!C&&!p&&!v&&!D&&!u&&!F){L+=s;let a=y[d]||8e3;L>=a&&(L=a,q(d+1,1))}W()}re=requestAnimationFrame($e)}if(l.addEventListener("click",Ce),document.addEventListener("keydown",ie),document.addEventListener("visibilitychange",be),w.addEventListener("pointerdown",B),w.addEventListener("pointermove",ee),w.addEventListener("pointerup",te),w.addEventListener("pointercancel",se),M&&(M.addEventListener?M.addEventListener("change",le):M.addListener&&M.addListener(le)),q(0,1,!0),N=0,re=requestAnimationFrame($e),document.activeElement===document.body||document.activeElement===document.getElementById("main"))try{l.focus({preventScroll:!0})}catch{}return{destroy(){Y||(Y=!0,cancelAnimationFrame(re),z(),$&&clearTimeout($),l.removeEventListener("click",Ce),document.removeEventListener("keydown",ie),document.removeEventListener("visibilitychange",be),w.removeEventListener("pointerdown",B),w.removeEventListener("pointermove",ee),w.removeEventListener("pointerup",te),w.removeEventListener("pointercancel",se),M&&(M.removeEventListener?M.removeEventListener("change",le):M.removeListener&&M.removeListener(le)),i.forEach(e=>{e._wrLeaveTimer&&clearTimeout(e._wrLeaveTimer)}),document.body.classList.remove("wr-open"))}}}export{it as initWrapped,nt as viewWrapped};
