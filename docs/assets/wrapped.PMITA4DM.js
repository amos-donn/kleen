import{D as Ue,H as Oe,J as Ye,O as _e,Q as Ke,R as He,S as Ge,m as Be}from"./chunk.4Y5HRLVP.js";import"./chunk.4Q5HE5QJ.js";import{d as De,f as ke}from"./chunk.4C2DYMQE.js";import{a as o,b as Me,d as Pe,g as ae,h as W,i as oe,j as Re}from"./chunk.7UU5SSWB.js";import{a as Ie}from"./chunk.RRHUPC23.js";var Xe=["January","February","March","April","May","June","July","August","September","October","November","December"],Te=["..##...####...###...",".####.######.#####..","..################..","...##############...","....############....",".....##########.....","......########......",".......######.......","........####........",".........##........."];function q(l){return Number.isFinite(l)?l>=100?Math.round(l).toLocaleString("en-US"):l>=10?Number(l.toFixed(1)).toLocaleString("en-US"):Number(l.toFixed(2)).toLocaleString("en-US"):"n/a"}function E(l){return Me(l,3)}function Je(l){let i=l&&(l.day||(l.savedAt?String(l.savedAt).slice(0,10):""));return/^\d{4}-\d{2}-\d{2}$/.test(i)?i:""}function Fe(l){let i=/^(\d{4})-(\d{2})-(\d{2})$/.exec(l||"");return i?`${Number(i[3])} ${Xe[Number(i[2])-1]||i[2]}`:"n/a"}function ce(l){let i=/^(\d{4})-(\d{2})-(\d{2})$/.exec(l||"");return i?`${Number(i[3])} ${Xe[Number(i[2])-1]||i[2]} ${i[1]}`:"n/a"}function Ze(l,i){let[y,p,h]=l.split("-").map(Number),[v,O,H]=i.split("-").map(Number);return Math.round((Date.UTC(v,O-1,H)-Date.UTC(y,p-1,h))/864e5)}function je(){let l="";for(let p=0;p<Te.length;p++)for(let h=0;h<Te[p].length;h++){if(Te[p][h]!=="#")continue;let v=Math.hypot(h-10,(p-5)*1.35);l+=`<rect class="wr-pixel" x="${h*24+5}" y="${p*22+10}" width="14" height="14" rx="2" style="--d:${(v*.05).toFixed(2)}s"></rect>`}return`<svg class="wr-map-svg" viewBox="0 0 500 250" aria-hidden="true" focusable="false">
    <g>${l}</g>
    <circle class="wr-ripple r1" cx="250" cy="122" r="18"></circle>
    <circle class="wr-ripple r2" cx="250" cy="122" r="18"></circle>
    <circle class="wr-ripple-dot" cx="250" cy="122" r="4"></circle>
  </svg>`}function ze(l){let i=Math.max(0,Math.min(1,l)),y=16-i*12,p=i*12;return`<svg class="wr-bottle" viewBox="0 0 12 34" aria-hidden="true" focusable="false">
    <rect class="wr-bottle-fill" x="3" y="${y.toFixed(2)}" width="6" height="${Math.max(0,p).toFixed(2)}" rx="1.5"></rect>
    <rect class="wr-bottle-outline" x="4.5" y="1.5" width="3" height="3" rx="0.8"></rect>
    <path class="wr-bottle-outline" d="M4.5 4.5h3c.6 0 1 .4 1 1v1.2c1.4.9 2 2.4 2 4.3v17c0 1.5-.8 2.5-2.2 2.5H3.7c-1.4 0-2.2-1-2.2-2.5v-17c0-1.9.6-3.4 2-4.3V5.5c0-.6.4-1 1-1Z"></path>
  </svg>`}function et(l=""){return l}function it(l,i,y){let p=Be(i),h=String(y||new Date().getFullYear()),v=Oe(),O=Ue(i,v),H=Ke(O,h),X=Ye(H),Y='viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"',de=`<svg ${Y}><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg>`,we=`<svg ${Y}><path d="M8 5v14"/><path d="M16 5v14"/></svg>`,he=`<svg ${Y}><path d="M7 5l12 7-12 7V5Z"/></svg>`,me=`<svg ${Y}><path d="m6 15 6-6 6 6"/></svg>`,ue=`<svg ${Y}><path d="m6 9 6 6 6-6"/></svg>`,M=`<svg ${Y}><path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/></svg>`,C=`<svg ${Y}><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>`;if(H.length===0)return`<div class="wr-deck wr-deck-empty" role="dialog" aria-modal="true" aria-label="Kleen Wrapped ${o(h)}" tabindex="-1">
      <header class="wr-top">
        <nav class="wr-back-nav" aria-label="Wrapped">
          <a class="wr-back" href="#/dashboard" aria-label="Back to Dashboard">${de}<span>Back</span></a>
        </nav>
      </header>
      <div class="wr-empty">
        <p class="wr-kicker">Kleen Wrapped</p>
        <div class="wr-empty-year" aria-hidden="true">${o(h)}</div>
        <h1 class="wr-h2">No saved results in ${o(h)} yet.</h1>
        <p class="wr-lead">Your numbers appear here after you save a result.</p>
        <a class="wr-btn wr-btn-primary" href="#/">Run your first calculation</a>
      </div>
    </div>`;let c=_e(X),f=c.totals,u=Ge(f),D=f.count===1?"result":"results",m=c.models[0]||null,T=c.regions[0]||null,L=f.tokens.total,F=f.tokens.in,re=f.tokens.out,_=L>0?F/L:0,pe=L>0?re/L:0,k={low:f.energy.low*1e3,mid:f.energy.mid*1e3,high:f.energy.high*1e3},w=new Map;for(let t of X){let a=Je(t);if(!a)continue;let r=w.get(a);r||(r={key:a,count:0,energy:0},w.set(a,r)),r.count+=1,r.energy+=t.energy&&typeof t.energy.mid=="number"&&Number.isFinite(t.energy.mid)?t.energy.mid:0}let V=[...w.values()],b=V.map(t=>t.key).sort(),K=b.length,Se=b[0]||"",Q=b[b.length-1]||"",P=V.slice().sort((t,a)=>a.energy-t.energy||a.count-t.count||a.key.localeCompare(t.key))[0]||null,R=V.slice().sort((t,a)=>a.energy-t.energy||a.count-t.count||a.key.localeCompare(t.key)).slice(0,5),G=Math.max(...R.map(t=>t.energy),0),S={len:0,start:"",end:""};if(b.length){let t=b[0],a=1,r={len:1,start:b[0],end:b[0]};for(let n=1;n<b.length;n++)Ze(b[n-1],b[n])===1?a+=1:(a>r.len&&(r={len:a,start:t,end:b[n-1]}),t=b[n],a=1);a>r.len&&(r={len:a,start:t,end:b[b.length-1]}),S=r}let Z=0,N=0;for(let t of X){let a=t.result&&t.result.totals&&t.result.totals.spend;a&&typeof a.value=="number"&&Number.isFinite(a.value)&&(Z+=a.value,N+=1)}let ne=N>0,J=[{k:"Saved results",v:W(f.count)},{k:"Tokens",v:ae(L)},{k:"Energy",v:`${E(k.mid)} Wh`},{k:"Water",v:`${q(u.bottles.mid)} bottles`},{k:"CO2",v:`${q(u.miles.mid)} miles`}];m?J.push({k:"Top model",v:ke(m.model)}):P&&J.push({k:"Busiest day",v:Fe(P.key)});let ge={year:h,plan:p.name,stats:J},Le=JSON.stringify(ge).replace(/</g,"\\u003c"),j=[],A=(t,a,r,n={})=>{j.push({kind:t,title:a,wait:!!n.wait,extra:et(n.extra||""),inner:r})};A("open",`Kleen Wrapped ${h}`,`
    <div class="wr-map-bg" aria-hidden="true">${je()}</div>
    <p class="wr-kicker wr-anim" style="--d:.05s">Kleen Wrapped</p>
    <h1 class="wr-title wr-anim" style="--d:.12s"><span class="wr-year">${o(h)}</span></h1>
    <p class="wr-lead wr-anim" style="--d:.2s">Your year in AI use, from ${W(f.count)} saved ${D}.</p>
    <div class="wr-hair" aria-hidden="true" style="--d:.28s"></div>
    <button type="button" class="wr-btn wr-btn-primary wr-start wr-anim" style="--d:.42s" data-wr-next>Start</button>
  `),A("count","Saved calculations and requests",`
    <p class="wr-kicker">Calculations</p>
    <h2 class="wr-h2">The year in saved results.</h2>
    <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green" data-count="${f.count}" data-fmt="int">${W(f.count)}</span><span class="wr-unit">${D}</span></div>
    <div class="wr-hair" aria-hidden="true"></div>
    <div class="wr-two">
      <div class="wr-mini wr-anim" style="--d:.1s">
        <span class="wr-mini-label">Measured requests</span>
        ${f.requests!=null?`<span class="wr-mini-val" data-count="${f.requests}" data-fmt="int">${W(f.requests)}</span>`:'<span class="wr-mini-val wr-muted">Not recorded</span>'}
      </div>
      <div class="wr-mini wr-anim" style="--d:.18s">
        <span class="wr-mini-label">Saved between</span>
        <span class="wr-mini-val wr-mini-val-sm">${Se?`${o(ce(Se))} and ${o(ce(Q))}`:"No dated results"}</span>
        <span class="wr-mini-note">${K} active ${K===1?"day":"days"} in ${o(h)}.</span>
      </div>
    </div>
  `),A("tokens","Tokens",`
    <p class="wr-kicker">Tokens</p>
    <h2 class="wr-h2">Tokens you counted.</h2>
    <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big" data-count="${L}" data-fmt="tokens">${ae(L)}</span><span class="wr-unit">tokens</span></div>
    <p class="wr-lead wr-anim" style="--d:.12s">Input and output tokens across ${W(f.count)} saved ${D}.</p>
    <div class="wr-split">
      <div class="wr-split-row"><span class="wr-split-label">Input <strong>${ae(F)}</strong></span><span>${oe(_,0)}</span></div>
      <div class="wr-bar-track"><span class="wr-split-fill" style="--p:${(_*100).toFixed(2)};--d:.15s"></span></div>
      <div class="wr-split-row"><span class="wr-split-label">Output <strong>${ae(re)}</strong></span><span>${oe(pe,0)}</span></div>
      <div class="wr-bar-track"><span class="wr-split-fill is-out" style="--p:${(pe*100).toFixed(2)};--d:.25s"></span></div>
    </div>
  `),A("energy","Energy in Wh and bulb hours",`
    <p class="wr-kicker">Energy</p>
    <h2 class="wr-h2">Energy, in watt hours.</h2>
    <div class="wr-energy-grid">
      <div class="wr-energy-main">
        <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green" data-count="${k.mid}" data-fmt="sig">${E(k.mid)}</span><span class="wr-unit">Wh</span></div>
        <p class="wr-range">Range ${E(k.low)} to ${E(k.high)} Wh</p>
      </div>
      <div class="wr-ring-wrap wr-anim" style="--d:.16s">
        <svg class="wr-ring" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
          <circle class="wr-ring-track" cx="60" cy="60" r="50"></circle>
          <circle class="wr-ring-fill" cx="60" cy="60" r="50"></circle>
        </svg>
        <div class="wr-ring-center"><span data-count="${u.bulb.mid}" data-fmt="eq">${q(u.bulb.mid)}</span><span>bulb hours</span></div>
      </div>
    </div>
    <div class="wr-hair" aria-hidden="true"></div>
    <p class="wr-lead">About <strong>${q(u.bulb.mid)} hours</strong> of an 8 W LED bulb. Range ${q(u.bulb.low)} to ${q(u.bulb.high)} hours.</p>
  `);let ye=Math.min(14,Math.max(0,Math.ceil(u.bottles.mid))),ve="";for(let t=0;t<ye;t++){let a=1;t===ye-1&&u.bottles.mid<=14&&(a=Math.max(.08,Math.min(1,u.bottles.mid-t))),ve+=`<span class="wr-bottle-pop" style="--i:${t}">${ze(a)}</span>`}let xe=u.bottles.mid<=0?"No water recorded in these results.":u.bottles.mid>14?`Showing 14 of ${q(u.bottles.mid)} bottles.`:"Each icon is one 500 mL bottle.",fe="Water card. Showing water use in 500 mL bottles. Flip for range.";A("water","Water in 500 mL bottles",`
    <p class="wr-kicker">Water</p>
    <h2 class="wr-h2">Water, in 500 mL bottles.</h2>
    <div class="wr-flip-wrap">
      <button type="button" class="wr-flip" data-wr-flip aria-pressed="false" aria-label="${o(fe)}" data-wr-label-front="${o(fe)}" data-wr-label-back="${o("Water card. Showing range. Flip for bottles.")}">
        <span class="wr-flip-inner">
          <span class="wr-flip-face wr-flip-front">
            <span class="wr-flip-kicker">500 mL bottles</span>
            <span class="wr-flip-big" data-count="${u.bottles.mid}" data-fmt="eq">${q(u.bottles.mid)}</span>
            <span class="wr-bottles" aria-hidden="true">${ve}</span>
            <span class="wr-flip-caption">${o(xe)}</span>
            <span class="wr-flip-cue">Tap to flip</span>
          </span>
          <span class="wr-flip-face wr-flip-back" aria-hidden="true">
            <span class="wr-flip-kicker">Range</span>
            <span class="wr-flip-range">${q(u.bottles.low)} to ${q(u.bottles.high)} bottles</span>
            <span class="wr-flip-detail">Water total: ${Me(f.water.mid,3)} L. Range ${o(Pe(f.water,"water").range)}.</span>
            <span class="wr-flip-detail">Bottle size: ${He.bottleMl} mL.</span>
            <span class="wr-flip-cue">Tap to flip back</span>
          </span>
        </span>
      </button>
    </div>
  `,{wait:!0}),A("co2","CO2 in 2026 Honda Pilot miles",`
    <p class="wr-kicker">CO2</p>
    <h2 class="wr-h2">The same CO2 as driving miles.</h2>
    <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big" data-count="${u.miles.mid}" data-fmt="eq">${q(u.miles.mid)}</span><span class="wr-unit">miles</span></div>
    <p class="wr-lead wr-anim" style="--d:.12s">In a 2026 Honda Pilot. Range ${q(u.miles.low)} to ${q(u.miles.high)} miles.</p>
    <div class="wr-road" aria-hidden="true"><span class="wr-road-line"></span><span class="wr-road-dot"></span></div>
  `),A("cost","Cost",`
    <p class="wr-kicker">Spend</p>
    <h2 class="wr-h2">What it cost.</h2>
    ${ne?`    <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green" data-count="${Z}" data-fmt="usd">${Re(Z)}</span></div>
         <p class="wr-lead wr-anim" style="--d:.12s">Measured spend across ${W(N)} saved ${N===1?"result":"results"}.</p>`:`<div class="wr-empty-inline wr-anim" style="--d:.06s">
           <p class="wr-lead">No spend recorded in these saved results.</p>
           <a class="wr-btn wr-btn-secondary" href="#/">Run a calculation</a>
         </div>`}
  `);let ie="",B=[],z="",ee=!1;if(c.models.length>=2)B=c.models.slice(0,3).map((a,r)=>({id:`m${r}`,label:ke(a.model),sub:De(a.provider),correct:r===0})),z="m0",ie="Which model used the most energy?";else{let t=0,a=0;for(let r of X){let n=Je(r),d=n?Number(n.slice(5,7)):0,g=r.energy&&typeof r.energy.mid=="number"&&Number.isFinite(r.energy.mid)?r.energy.mid:0;d>=1&&d<=6?t+=g:d>=7&&(a+=g)}ee=t===a,z=ee?"":t>a?"h1":"h2",B=[{id:"h1",label:`Jan to Jun (${E(t*1e3)} Wh)`,sub:"First half of the year",correct:z==="h1"},{id:"h2",label:`Jul to Dec (${E(a*1e3)} Wh)`,sub:"Second half of the year",correct:z==="h2"}],ie=`Which half of ${h} used more energy?`,B._detail=`Jan to Jun: ${E(t*1e3)} Wh. Jul to Dec: ${E(a*1e3)} Wh.`}let te="",se="";if(c.models.length>=2){let t=B[0];te=t.label,se=`${t.sub} · ${ae(m.tokens)} tokens · ${oe(m.share,0)} of tokens · ${E(m.energy.mid*1e3)} Wh estimated`}else ee?(te="Both halves tied",se=B._detail):(te=B.find(a=>a.correct).label.replace(/\s*\([^)]*\)\s*$/,""),se=B._detail);let be=B.map(t=>`<button type="button" class="wr-guess-btn" data-wr-guess data-guess-id="${o(t.id)}"${t.correct?' data-wr-correct="true"':""}><span class="wr-guess-name">${o(t.label)}</span><span class="wr-guess-sub">${o(t.sub)}</span></button>`).join("");if(A("guess","Guess before the reveal",`
    <p class="wr-kicker">Guess first</p>
    <h2 class="wr-h2">${o(ie)}</h2>
    <div class="wr-guess-options wr-anim" style="--d:.08s" role="group" aria-label="Pick one answer">${be}</div>
    <div class="wr-guess-reveal" data-wr-reveal hidden>
      <p class="wr-guess-result" data-wr-guess-result role="status"></p>
      <p class="wr-guess-detail" data-wr-guess-detail></p>
    </div>
    <p class="wr-guess-hint wr-anim" style="--d:.16s">Pick an answer.</p>
  `,{wait:!0,extra:` data-wr-answer-label="${o(te)}" data-wr-answer-detail="${o(se)}"${ee?' data-wr-tie="true"':""}`}),m){let t=ke(m.model),a=m.share||0;A("model","Top model",`
      <p class="wr-kicker">Top model</p>
      <h2 class="wr-h2 wr-model-title">${o(t)}</h2>
      <p class="wr-lead">${o(De(m.provider))} used the most estimated energy in your year.</p>
      <div class="wr-hair" aria-hidden="true"></div>
      <div class="wr-mini-label">Share of tokens</div>
      <div class="wr-bar-track wr-model-bar"><span class="wr-split-fill" style="--p:${(a*100).toFixed(2)};--d:.16s"></span></div>
      <div class="wr-chips">
        <span class="wr-chip"><strong data-count="${m.tokens}" data-fmt="tokens">${ae(m.tokens)}</strong> tokens</span>
        <span class="wr-chip"><strong>${oe(a,0)}</strong> of tokens</span>
        <span class="wr-chip"><strong>${E(m.energy.mid*1e3)} Wh</strong> estimated</span>
      </div>
      <p class="wr-range">Energy range ${E(m.energy.low*1e3)} to ${E(m.energy.high*1e3)} Wh.</p>
    `)}if(P){let t=R.map(r=>`${Fe(r.key)}: ${E(r.energy*1e3)} Wh`).join("; "),a=R.map((r,n)=>{let d=G>0?Math.max(6,Math.round(r.energy/G*100)):6;return`<div class="wr-bar-col" aria-hidden="true">
        <span class="wr-bar-fill${n===0?" is-top":""}" style="--h:${d}%;--d:${(.12+n*.07).toFixed(2)}s"></span>
        <span class="wr-bar-label">${o(Fe(r.key))}</span>
      </div>`}).join("");A("day","Busiest day",`
      <p class="wr-kicker">Busiest day</p>
      <h2 class="wr-h2 wr-day-title">${o(ce(P.key))}</h2>
      <p class="wr-lead">${E(P.energy*1e3)} Wh across ${W(P.count)} saved ${P.count===1?"result":"results"}.</p>
      <div class="wr-bars" role="img" aria-label="Top ${R.length} days by estimated energy: ${o(t)}">${a}</div>
    `)}if(K>0){let t=Math.min(S.len,14),a="";for(let n=0;n<t;n++)a+=`<span class="wr-streak-dot" style="--i:${n}" aria-hidden="true"></span>`;let r=S.len>14?`<span class="wr-streak-more">+${S.len-14} more</span>`:"";A("streak","Streak",`
      <p class="wr-kicker">Streak</p>
      <h2 class="wr-h2">Your longest streak was <span data-count="${S.len}" data-fmt="int">${W(S.len)}</span> ${S.len===1?"day":"days"}.</h2>
      <div class="wr-streak-dots" aria-hidden="true">${a}${r}</div>
      <p class="wr-lead">${S.len===1?`One saved result on ${o(ce(S.start))}.`:`Saved results on ${W(S.len)} days in a row, ${o(ce(S.start))} to ${o(ce(S.end))}.`}</p>
      <p class="wr-sub">Saved on ${W(K)} ${K===1?"day":"days"} in ${o(h)}.</p>
    `)}T?A("region","Top data center or region",`
      <div class="wr-map-bg wr-map-region" aria-hidden="true">${je()}</div>
      <p class="wr-kicker">Where it ran</p>
      <h2 class="wr-h2 wr-region-title">${o(T.name)}</h2>
      <p class="wr-lead">${o(T.operator)} · ${o(T.region||T.country)}</p>
      <p class="wr-sub">${oe(T.share,0)} of tokens · confidence ${o(T.confidence)}</p>
      <div class="wr-hair" aria-hidden="true"></div>
      <p class="wr-range">${E(T.energy.mid*1e3)} Wh estimated. Range ${E(T.energy.low*1e3)} to ${E(T.energy.high*1e3)} Wh.</p>
    `):A("region","Top data center or region",`
      <p class="wr-kicker">Where it ran</p>
      <h2 class="wr-h2">No data center matched these results.</h2>
      <div class="wr-hair" aria-hidden="true"></div>
      <a class="wr-btn wr-btn-secondary" href="#/">Run a calculation</a>
    `);let le=v.length>O.length?`<p class="wr-limit-note">Your plan shows ${W(O.length)} of ${W(v.length)} saved results${p.historyDays?` (newest ${p.maxSavedResults}, last ${p.historyDays} days)`:""}. <a href="#/billing">See plans</a></p>`:"";A("close",`Your ${h} share card`,`
    <p class="wr-kicker wr-anim" style="--d:.04s">That's a wrap</p>
    <h2 class="wr-h2 wr-anim" style="--d:.08s">Your ${o(h)} in one card.</h2>
    <p class="wr-lead wr-anim" style="--d:.12s">From saved results.</p>
    <div class="wr-share-card wr-anim" style="--d:.18s" aria-label="Share card">
      <div class="wr-share-top"><span class="wr-share-brand"><span class="wr-share-mark" aria-hidden="true"></span>Kleen</span><span class="wr-share-tag">Wrapped</span></div>
      <div class="wr-share-year" aria-hidden="true">${o(h)}</div>
      <p class="wr-share-title">Your year in AI use.</p>
      <div class="wr-share-stats">
        ${J.map(t=>`<div><span class="k">${o(t.k)}</span><span class="v${t.k==="Top model"?" is-model":""}">${o(t.v)}</span></div>`).join("")}
      </div>
      <p class="wr-share-foot">${o(p.name)} plan</p>
    </div>
    <div class="wr-share-actions wr-anim" style="--d:.26s">
      <button type="button" class="wr-btn wr-btn-primary" data-wr-download>${M}Download PNG</button>
      <button type="button" class="wr-btn wr-btn-secondary" data-wr-replay>${C}Replay</button>
    </div>
    <p class="wr-share-status" role="status" data-wr-share-status></p>
    <p class="wr-source"><a class="inline-link" href="${Ie("/kleen/mockup/method/")}">Method</a></p>
    ${le}
  `);let $e=`Kleen Wrapped ${h}`,e=j.map((t,a)=>`<section class="wr-slide wr-kind-${o(t.kind)}" data-wr-slide data-wr-kind="${o(t.kind)}" data-wr-title="${o(t.title)}"${t.wait?' data-wr-wait="true"':""}${t.extra} aria-label="${a+1} of ${j.length}: ${o(t.title)}">
      <div class="wr-slide-inner">${t.inner}</div>
    </section>`).join(""),s=j.map((t,a)=>`<button type="button" class="wr-seg" data-wr-goto="${a}" aria-label="Go to slide ${a+1} of ${j.length}: ${o(t.title)}"><span class="wr-seg-track"><span class="wr-seg-fill"></span></span></button>`).join("");return`<div class="wr-deck" role="dialog" aria-modal="true" aria-label="${o($e)}" tabindex="-1" data-wr-deck>
    <header class="wr-top">
      <nav class="wr-back-nav" aria-label="Wrapped">
        <a class="wr-back" href="#/dashboard" aria-label="Back to Dashboard">${de}<span>Back</span></a>
      </nav>
      <nav class="wr-progress" aria-label="Story progress">${s}</nav>
      <button type="button" class="wr-toggle" data-wr-toggle aria-label="Pause autoplay" aria-pressed="false"><span class="wr-toggle-icon" aria-hidden="true">${we}</span><span class="wr-toggle-label">Pause</span></button>
    </header>
    <div class="wr-stage" data-wr-stage>
      ${e}
    </div>
    <footer class="wr-footer">
      <span class="wr-count" data-wr-count>1 / ${j.length}</span>
      <nav class="wr-nav" aria-label="Slide navigation">
        <button type="button" class="wr-icon-btn" data-wr-prev aria-label="Previous slide">${me}</button>
        <button type="button" class="wr-icon-btn" data-wr-next aria-label="Next slide">${ue}</button>
      </nav>
    </footer>
    <div class="wr-hold" data-wr-hold aria-hidden="true">Paused. Release to continue.</div>
    <p class="sr-only" role="status" aria-live="polite" data-wr-status></p>
    <script type="application/json" id="wr-data">${Le}<\/script>
  </div>`}var Ne={pause:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M8 5v14"/><path d="M16 5v14"/></svg>',play:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7 5l12 7-12 7V5Z"/></svg>'};function lt(l){if(!l)return{destroy(){}};let i=[...l.querySelectorAll("[data-wr-slide]")];if(!i.length){let e=s=>{s.key==="Escape"&&(s.preventDefault(),location.hash="#/dashboard")};return document.addEventListener("keydown",e),{destroy(){document.removeEventListener("keydown",e)}}}let y=l,p=l.querySelector("[data-wr-stage]")||l,h=[...l.querySelectorAll(".wr-seg")],v=l.querySelector("[data-wr-toggle]"),O=v?v.querySelector(".wr-toggle-icon"):null,H=v?v.querySelector(".wr-toggle-label"):null,X=l.querySelector("[data-wr-count]"),Y=l.querySelector("[data-wr-prev]"),de=l.querySelector("[data-wr-next]"),we=l.querySelector("[data-wr-hold]"),he=l.querySelector("[data-wr-status]"),me=l.querySelector("#wr-data"),ue=null;try{ue=me?JSON.parse(me.textContent||"null"):null}catch{ue=null}let M=null,C=!1;try{M=window.matchMedia("(prefers-reduced-motion: reduce)"),C=!!M.matches}catch{M=null,C=!1}let c=-1,f=C,u=!1,D=!1,m=!1,T=typeof document<"u"?!!document.hidden:!1,L=0,F=0,re=0,_=!1,pe=[],k=0,w=null,V=0,b=i.map(e=>{let s=e.dataset.wrKind;return s==="open"?6e3:s==="guess"?9e3:s==="close"?0:8e3});function K(e,s=3){if(typeof e!="number"||!Number.isFinite(e)||e===0)return"0";let t=Math.abs(e),a=Math.floor(Math.log10(t)),r=Math.max(0,Math.min(12,s-1-a));return Number(e.toFixed(r)).toLocaleString("en-US",{maximumFractionDigits:r,minimumFractionDigits:0})}function Se(e,s){if(!Number.isFinite(e))return String(e);if(s==="tokens"){let t=Math.abs(e);return t>=1e9?`${K(e/1e9,3)}B`:t>=1e6?`${K(e/1e6,3)}M`:t>=1e4?`${K(e/1e3,3)}K`:Math.round(e).toLocaleString("en-US")}if(s==="sig")return K(e,3);if(s==="eq"){let t=Math.abs(e);return t>=100?Math.round(e).toLocaleString("en-US"):t>=10?Number(e.toFixed(1)).toLocaleString("en-US"):Number(e.toFixed(2)).toLocaleString("en-US")}return s==="usd"?e.toLocaleString("en-US",{style:"currency",currency:"USD",maximumFractionDigits:2}):Math.round(e).toLocaleString("en-US")}function Q(){pe.forEach(e=>cancelAnimationFrame(e)),pe=[]}function P(e){Q();let s=[...e.querySelectorAll("[data-count]")];for(let t of s)t.dataset.wrFinal==null&&(t.dataset.wrFinal=t.textContent),t.textContent=t.dataset.wrFinal}function R(){let e=i.length,s=c>=0&&i[c]?i[c].dataset.wrKind:"",t=c>=0&&b[c]||8e3,a=0;c===e-1?a=1:D?a=0:C?a=1:a=Math.max(0,Math.min(1,L/t)),h.forEach((r,n)=>{let d=r.querySelector(".wr-seg-fill"),g=n<c?1:n===c?a:0;d&&(d.style.transform=`scaleX(${g.toFixed(4)})`),r.classList.toggle("is-current",n===c),n===c?r.setAttribute("aria-current","step"):r.removeAttribute("aria-current")}),X&&(X.textContent=`${c+1} / ${e}`),y.dataset.wrActive=s}function G(){if(y.classList.toggle("is-holding",m),!!v){if(C)v.disabled=!0,v.setAttribute("aria-pressed","true"),v.setAttribute("aria-label","Autoplay off because reduced motion is on"),H&&(H.textContent="Autoplay off"),O&&(O.innerHTML=Ne.pause);else{v.disabled=!1;let e=!f&&!u;v.setAttribute("aria-pressed",e?"false":"true"),v.setAttribute("aria-label",e?"Pause autoplay":u?"Play again from the start":"Play autoplay"),H&&(H.textContent=e?"Pause":"Play"),O&&(O.innerHTML=e?Ne.pause:Ne.play)}Y&&(Y.disabled=c<=0),de&&(de.disabled=c>=i.length-1)}}function S(e){he&&(he.textContent="",setTimeout(()=>{_||(he.textContent=e)},60))}function Z(e){e&&e.classList.remove("is-active","is-pre","is-leaving-next","is-leaving-prev","is-reset-below")}function N(e,s,t=!1){if(e<0||(e>=i.length&&(e=i.length-1),!t&&e===c))return;let a=c,r=a>=0?i[a]:null,n=i[e];if(!n)return;r&&r!==n&&Z(r),i.forEach(g=>{g!==n&&Z(g)}),Z(n),n.classList.add("is-active"),c=e,L=0;let d=n.dataset.wrDone==="true";D=n.dataset.wrWait==="true"&&!d&&!C,u=c===i.length-1,u&&(L=b[c]||8e3),y.classList.toggle("is-waiting",!!D),Q(),P(n),R(),G(),S(`Slide ${c+1} of ${i.length}: ${n.dataset.wrTitle||n.getAttribute("aria-label")||""}`)}function ne(){c>=i.length-1||N(c+1,1)}function J(){c<=0||N(c-1,-1)}function ge(){if(!C){if(u){fe();return}f=!f,F=0,G(),S(f?"Autoplay paused.":"Autoplay playing.")}}function Le(e){let s=e.classList.toggle("is-flipped");e.setAttribute("aria-pressed",s?"true":"false");let t=e.querySelector(".wr-flip-front"),a=e.querySelector(".wr-flip-back");t&&t.setAttribute("aria-hidden",s?"true":"false"),a&&a.setAttribute("aria-hidden",s?"false":"true");let r=e.dataset.wrLabelFront||"Water card. Showing bottles. Flip for range and source.",n=e.dataset.wrLabelBack||"Water card. Showing range and source. Flip for bottles.";e.setAttribute("aria-label",s?n:r);let d=e.closest("[data-wr-slide]");d&&(d.dataset.wrDone="true",d===i[c]&&(D=!1,L=0,y.classList.remove("is-waiting"),R(),G(),C||S(s?"Card flipped to range and source.":"Card flipped back to bottles.")))}function j(e){let s=e.closest("[data-wr-slide]");if(!s||s.dataset.wrDone==="true")return;let t=[...s.querySelectorAll("[data-wr-guess]")],a=t.find(I=>I.dataset.wrCorrect==="true"),r=s.dataset.wrTie==="true",n=s.dataset.wrAnswerLabel||"",d=s.dataset.wrAnswerDetail||"";t.forEach(I=>{I.disabled=!0,I.setAttribute("aria-pressed",I===e?"true":"false"),r||I===a?I.classList.add("is-correct"):I===e&&I.classList.add("is-wrong")});let g=!r&&e===a,$=s.querySelector("[data-wr-guess-result]"),U=s.querySelector("[data-wr-guess-detail]");$&&($.textContent=r?`It was a tie. ${n}.`:g?`You got it. ${n}.`:`Good guess. The answer was ${n}.`),U&&(U.textContent=d);let x=s.querySelector("[data-wr-reveal]");x&&(x.hidden=!1),s.classList.add("is-revealed"),s.dataset.wrDone="true",s===i[c]&&(D=!1,L=0,y.classList.remove("is-waiting"),R(),G())}function A(e,s,t,a,r,n,d,g){let $=n,U=()=>{e.font=`${g} ${$}px Inter, system-ui, -apple-system, "Segoe UI", sans-serif`};for(U();$>d&&e.measureText(s).width>r;)$-=1,U();let x=s;if(e.measureText(x).width>r){for(;x.length>1&&e.measureText(`${x}...`).width>r;)x=x.slice(0,-1);x=`${x.trimEnd()}...`}e.fillText(x,t,a)}function ye(e,s,t,a){let r="#3AE374",n="#A6FAC2",d="#E8EAED",g="#9BA1A8",$="#2B3036";e.fillStyle="#08090A",e.fillRect(0,0,t,a),e.textBaseline="alphabetic",e.fillStyle=r,e.fillRect(72,68,26,26),e.fillStyle=d,e.font='600 36px Inter, system-ui, -apple-system, "Segoe UI", sans-serif',e.fillText("Kleen",114,92),e.font='600 22px Inter, system-ui, -apple-system, "Segoe UI", sans-serif',e.fillStyle=g,e.textAlign="right",e.fillText("WRAPPED",1008,90),e.textAlign="left",e.fillStyle=$,e.fillRect(72,140,936,2),e.fillStyle=r,e.font='600 176px Inter, system-ui, -apple-system, "Segoe UI", sans-serif',e.fillText(String(s&&s.year?s.year:""),64,338),e.fillStyle=d,e.font="600 44px Inter, system-ui, sans-serif",e.fillText("Your year in AI use.",72,424),e.fillStyle=g,e.font="400 26px Inter, system-ui, sans-serif",e.fillText("From saved results.",72,470);let U=s&&Array.isArray(s.stats)?s.stats.slice(0,6):[],x=560,I=170;U.forEach((We,qe)=>{let Ve=qe%2,Qe=Math.floor(qe/2),Ce=72+Ve*486,Ae=x+Qe*I;e.fillStyle=g,e.font='500 20px Inter, system-ui, -apple-system, "Segoe UI", sans-serif',e.fillText(String(We.k||"").toUpperCase(),Ce,Ae),e.fillStyle=d,A(e,String(We.v||""),Ce,Ae+66,440,46,22,600),e.fillStyle="#1C2024",e.fillRect(Ce,Ae+96,440,1)}),e.fillStyle=$,e.fillRect(72,1200,936,2),e.fillStyle=n,e.font="500 26px Inter, system-ui, sans-serif",e.fillText(s&&s.plan?`${s.plan} plan`:"",72,1258),e.fillStyle=r,e.fillRect(72,1300,60,6)}function ve(){let e=l.querySelector("[data-wr-share-status]"),s=ue||{year:"",plan:"",stats:[]},t;try{t=document.createElement("canvas"),t.width=1080,t.height=1350}catch{e&&(e.textContent="Could not make the PNG in this browser.");return}let a=t.getContext("2d");if(!a){e&&(e.textContent="Could not make the PNG in this browser.");return}try{ye(a,s,t.width,t.height)}catch{e&&(e.textContent="Could not make the PNG in this browser.");return}let r=`kleen-wrapped-${s.year||"2026"}.png`,n=(d,g)=>{let $=document.createElement("a");$.href=d,$.download=r,$.style.display="none",document.body.appendChild($),$.click(),$.remove(),g&&setTimeout(()=>{try{URL.revokeObjectURL(d)}catch{}},2e3),e&&(e.textContent=`Saved ${r}.`),S(`Share card saved as ${r}.`)};t.toBlob?t.toBlob(d=>{if(!d){e&&(e.textContent="Could not make the PNG in this browser.");return}n(URL.createObjectURL(d),!0)},"image/png"):n(t.toDataURL("image/png"),!1)}function xe(){i.forEach(e=>{delete e.dataset.wrDone,e.classList.remove("is-revealed"),e.querySelectorAll("[data-wr-guess]").forEach(n=>{n.disabled=!1,n.classList.remove("is-correct","is-wrong"),n.removeAttribute("aria-pressed")});let s=e.querySelector("[data-wr-reveal]");s&&(s.hidden=!0);let t=e.querySelector("[data-wr-guess-result]");t&&(t.textContent="");let a=e.querySelector("[data-wr-guess-detail]");a&&(a.textContent="");let r=e.querySelector("[data-wr-flip]");if(r){r.classList.remove("is-flipped"),r.setAttribute("aria-pressed","false");let n=r.querySelector(".wr-flip-front"),d=r.querySelector(".wr-flip-back");n&&n.setAttribute("aria-hidden","false"),d&&d.setAttribute("aria-hidden","true"),r.dataset.wrLabelFront&&r.setAttribute("aria-label",r.dataset.wrLabelFront)}})}function fe(){xe();let e=l.querySelector("[data-wr-share-status]");e&&(e.textContent=""),f=C,u=!1,D=!1,L=0,F=0,y.classList.remove("is-waiting"),c===0?(Q(),P(i[0]),R(),G(),S(`Slide 1 of ${i.length} again.`)):N(0,1)}function Ee(e){if(_)return;let s=e.target instanceof Element?e.target:null;if(!s)return;if(s.closest("[data-wr-prev]")){e.preventDefault(),J();return}if(s.closest("[data-wr-next]")){e.preventDefault(),ne();return}if(s.closest("[data-wr-toggle]")){e.preventDefault(),ge();return}if(s.closest("[data-wr-replay]")){e.preventDefault(),fe();return}if(s.closest("[data-wr-download]")){e.preventDefault(),ve();return}let g=s.closest("[data-wr-goto]");if(g){e.preventDefault();let x=parseInt(g.dataset.wrGoto,10);Number.isFinite(x)&&N(x,x>=c?1:-1);return}let $=s.closest("[data-wr-flip]");if($){e.preventDefault(),Le($);return}let U=s.closest("[data-wr-guess]");if(U){e.preventDefault(),j(U);return}s.closest('a, button, input, select, textarea, [role="button"]')||performance.now()<V||p.contains(s)&&ne()}function ie(e){if(_||e.altKey||e.ctrlKey||e.metaKey)return;let s=e.target instanceof Element?e.target:null;if(s&&s.closest('input, textarea, select, [contenteditable="true"]'))return;let t=s&&s.closest("button, a");(e.key===" "||e.key==="Enter")&&t||(e.key==="ArrowRight"||e.key==="ArrowDown"||e.key==="PageDown"?(e.preventDefault(),ne()):e.key==="ArrowLeft"||e.key==="ArrowUp"||e.key==="PageUp"?(e.preventDefault(),J()):e.key===" "?(e.preventDefault(),ge()):e.key==="Home"?(e.preventDefault(),N(0,-1)):e.key==="End"?(e.preventDefault(),N(i.length-1,1)):e.key==="Escape"&&(e.preventDefault(),location.hash="#/dashboard"))}function B(e){if(_||e.pointerType==="mouse"&&e.button!==0)return;let s=e.target instanceof Element?e.target:null;if(s&&!s.closest('button, a, input, select, textarea, [role="button"], [data-wr-flip]')&&!w){w={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now(),moved:!1,held:!1},m=!0,F=0,k=setTimeout(()=>{w&&(w.held=!0,y.classList.add("is-holding"),we&&(we.textContent="Paused. Release to continue."))},240);try{p.setPointerCapture&&p.setPointerCapture(e.pointerId)}catch{}}}function z(e){if(!w)return;let s=w;if(w=null,k&&(clearTimeout(k),k=0),m=!1,y.classList.remove("is-holding"),F=0,!e)return;let t=(s._lastX!=null?s._lastX:s.x)-s.x,a=(s._lastY!=null?s._lastY:s.y)-s.y,r=performance.now()-s.t;if(s.moved){V=performance.now()+400,Math.abs(a)>=40&&Math.abs(a)>=Math.abs(t)&&(a<0?ne():J());return}(s.held||r>=380)&&(V=performance.now()+400)}function ee(e){if(!w||e.pointerId!==w.id)return;let s=Math.abs(e.clientY-w.y),t=Math.abs(e.clientX-w.x);w._lastX=e.clientX,w._lastY=e.clientY,(s>10||t>10)&&(w.moved=!0),w.moved&&k&&(clearTimeout(k),k=0,y.classList.remove("is-holding"))}function te(e){!w||e.pointerId!==w.id||(w._lastX=e.clientX,w._lastY=e.clientY,z(!0))}function se(e){!w||e.pointerId!==w.id||z(!1)}function be(){T=!!document.hidden,T&&(m=!1,k&&(clearTimeout(k),k=0),y.classList.remove("is-holding")),F=0}function le(e){if(C=!!e.matches,f=C,D=!1,y.classList.remove("is-waiting"),F=0,i.forEach(s=>{C&&s.querySelectorAll("[data-count]").forEach(t=>{t.dataset.wrFinal!=null&&(t.textContent=t.dataset.wrFinal)})}),i[c]){Q(),P(i[c]);let s=i[c].dataset.wrDone==="true";D=i[c].dataset.wrWait==="true"&&!s&&!C,y.classList.toggle("is-waiting",!!D)}R(),G()}function $e(e){if(_)return;F||(F=e);let s=Math.max(0,Math.min(100,e-F));if(F=e,c>=0){if(!C&&!f&&!m&&!T&&!u&&!D){L+=s;let a=b[c]||8e3;L>=a&&(L=a,N(c+1,1))}R()}re=requestAnimationFrame($e)}if(l.addEventListener("click",Ee),document.addEventListener("keydown",ie),document.addEventListener("visibilitychange",be),p.addEventListener("pointerdown",B),p.addEventListener("pointermove",ee),p.addEventListener("pointerup",te),p.addEventListener("pointercancel",se),M&&(M.addEventListener?M.addEventListener("change",le):M.addListener&&M.addListener(le)),N(0,1,!0),F=0,re=requestAnimationFrame($e),document.activeElement===document.body||document.activeElement===document.getElementById("main"))try{l.focus({preventScroll:!0})}catch{}return{destroy(){_||(_=!0,cancelAnimationFrame(re),Q(),k&&clearTimeout(k),l.removeEventListener("click",Ee),document.removeEventListener("keydown",ie),document.removeEventListener("visibilitychange",be),p.removeEventListener("pointerdown",B),p.removeEventListener("pointermove",ee),p.removeEventListener("pointerup",te),p.removeEventListener("pointercancel",se),M&&(M.removeEventListener?M.removeEventListener("change",le):M.removeListener&&M.removeListener(le)),i.forEach(e=>{e._wrLeaveTimer&&clearTimeout(e._wrLeaveTimer)}),document.body.classList.remove("wr-open"))}}}export{lt as initWrapped,it as viewWrapped};
