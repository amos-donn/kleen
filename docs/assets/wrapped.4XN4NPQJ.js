import{D as Ue,H as _e,J as Ye,N as Ke,P as Ge,Q as He,R as Je,m as Oe}from"./chunk.F4BWLOXT.js";import"./chunk.4Q5HE5QJ.js";import{d as Fe,f as xe}from"./chunk.4C2DYMQE.js";import{a as o,b as Ne,c as Re,e as re,f as I,g as ce,h as Be}from"./chunk.Q3SV557R.js";import{a as Pe}from"./chunk.RRHUPC23.js";var Ve=["January","February","March","April","May","June","July","August","September","October","November","December"],We=["..##...####...###...",".####.######.#####..","..################..","...##############...","....############....",".....##########.....","......########......",".......######.......","........####........",".........##........."];function P(l){return Number.isFinite(l)?l>=100?Math.round(l).toLocaleString("en-US"):l>=10?Number(l.toFixed(1)).toLocaleString("en-US"):Number(l.toFixed(2)).toLocaleString("en-US"):"n/a"}function C(l){return Ne(l,3)}function je(l){let i=l&&(l.day||(l.savedAt?String(l.savedAt).slice(0,10):""));return/^\d{4}-\d{2}-\d{2}$/.test(i)?i:""}function qe(l){let i=/^(\d{4})-(\d{2})-(\d{2})$/.exec(l||"");return i?`${Number(i[3])} ${Ve[Number(i[2])-1]||i[2]}`:"n/a"}function de(l){let i=/^(\d{4})-(\d{2})-(\d{2})$/.exec(l||"");return i?`${Number(i[3])} ${Ve[Number(i[2])-1]||i[2]} ${i[1]}`:"n/a"}function Ze(l,i){let[b,f,m]=l.split("-").map(Number),[$,_,G]=i.split("-").map(Number);return Math.round((Date.UTC($,_-1,G)-Date.UTC(b,f-1,m))/864e5)}function Xe(){let l="";for(let f=0;f<We.length;f++)for(let m=0;m<We[f].length;m++){if(We[f][m]!=="#")continue;let $=Math.hypot(m-10,(f-5)*1.35);l+=`<rect class="wr-pixel" x="${m*24+5}" y="${f*22+10}" width="14" height="14" rx="2" style="--d:${($*.05).toFixed(2)}s"></rect>`}return`<svg class="wr-map-svg" viewBox="0 0 500 250" aria-hidden="true" focusable="false">
    <g>${l}</g>
    <circle class="wr-ripple r1" cx="250" cy="122" r="18"></circle>
    <circle class="wr-ripple r2" cx="250" cy="122" r="18"></circle>
    <circle class="wr-ripple-dot" cx="250" cy="122" r="4"></circle>
  </svg>`}function ze(l){let i=Math.max(0,Math.min(1,l)),b=16-i*12,f=i*12;return`<svg class="wr-bottle" viewBox="0 0 12 34" aria-hidden="true" focusable="false">
    <rect class="wr-bottle-fill" x="3" y="${b.toFixed(2)}" width="6" height="${Math.max(0,f).toFixed(2)}" rx="1.5"></rect>
    <rect class="wr-bottle-outline" x="4.5" y="1.5" width="3" height="3" rx="0.8"></rect>
    <path class="wr-bottle-outline" d="M4.5 4.5h3c.6 0 1 .4 1 1v1.2c1.4.9 2 2.4 2 4.3v17c0 1.5-.8 2.5-2.2 2.5H3.7c-1.4 0-2.2-1-2.2-2.5v-17c0-1.9.6-3.4 2-4.3V5.5c0-.6.4-1 1-1Z"></path>
  </svg>`}function et(l=""){return l}function it(l,i,b){let f=Oe(i),m=String(b||new Date().getFullYear()),$=_e(),_=Ue(i,$),G=Ge(_,m),V=Ye(G),Y='viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"',ue=`<svg ${Y}><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg>`,me=`<svg ${Y}><path d="M8 5v14"/><path d="M16 5v14"/></svg>`,ge=`<svg ${Y}><path d="M7 5l12 7-12 7V5Z"/></svg>`,ve=`<svg ${Y}><path d="m6 15 6-6 6 6"/></svg>`,pe=`<svg ${Y}><path d="m6 9 6 6 6-6"/></svg>`,M=`<svg ${Y}><path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/></svg>`,S=`<svg ${Y}><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>`;if(G.length===0)return`<div class="wr-deck wr-deck-empty" role="dialog" aria-modal="true" aria-label="Kleen Wrapped ${o(m)}" tabindex="-1">
      <header class="wr-top">
        <nav class="wr-back-nav" aria-label="Wrapped">
          <a class="wr-back" href="#/dashboard" aria-label="Back to Dashboard">${ue}<span>Back</span></a>
        </nav>
      </header>
      <div class="wr-empty">
        <p class="wr-kicker">Kleen Wrapped</p>
        <div class="wr-empty-year" aria-hidden="true">${o(m)}</div>
        <h1 class="wr-h2">No saved results in ${o(m)} yet.</h1>
        <p class="wr-lead">Your numbers appear here after you save a result.</p>
        <a class="wr-btn wr-btn-primary" href="#/">Run your first calculation</a>
      </div>
    </div>`;let c=Ke(V),w=c.totals,p=Je(w),T=w.count===1?"result":"results",v=c.models[0]||null,F=c.regions[0]||null,E=w.tokens.total,N=w.tokens.in,ne=w.tokens.out,R=E>0?N/E:0,Q=E>0?ne/E:0,L={low:w.energy.low*1e3,mid:w.energy.mid*1e3,high:w.energy.high*1e3},h=new Map;for(let t of V){let a=je(t);if(!a)continue;let r=h.get(a);r||(r={key:a,count:0,energy:0},h.set(a,r)),r.count+=1,r.energy+=t.energy&&typeof t.energy.mid=="number"&&Number.isFinite(t.energy.mid)?t.energy.mid:0}let Z=[...h.values()],k=Z.map(t=>t.key).sort(),K=k.length,fe=k[0]||"",z=k[k.length-1]||"",B=Z.slice().sort((t,a)=>a.energy-t.energy||a.count-t.count||a.key.localeCompare(t.key))[0]||null,O=Z.slice().sort((t,a)=>a.energy-t.energy||a.count-t.count||a.key.localeCompare(t.key)).slice(0,5),H=Math.max(...O.map(t=>t.energy),0),x={len:0,start:"",end:""};if(k.length){let t=k[0],a=1,r={len:1,start:k[0],end:k[0]};for(let n=1;n<k.length;n++)Ze(k[n-1],k[n])===1?a+=1:(a>r.len&&(r={len:a,start:t,end:k[n-1]}),t=k[n],a=1);a>r.len&&(r={len:a,start:t,end:k[k.length-1]}),x=r}let J=0,q=0;for(let t of V){let a=t.result&&t.result.totals&&t.result.totals.spend;a&&typeof a.value=="number"&&Number.isFinite(a.value)&&(J+=a.value,q+=1)}let ie=q>0,j=[{k:"Saved results",v:I(w.count)},{k:"Tokens",v:re(E)},{k:"Energy",v:`${C(L.mid)} Wh`},{k:"Water",v:`${P(p.bottles.mid)} bottles`},{k:"CO2",v:`${P(p.miles.mid)} miles`}];v?j.push({k:"Top model",v:xe(v.model)}):B&&j.push({k:"Busiest day",v:qe(B.key)});let ye={year:m,plan:f.name,stats:j},Ee=JSON.stringify(ye).replace(/</g,"\\u003c"),X=[],A=(t,a,r,n={})=>{X.push({kind:t,title:a,wait:!!n.wait,extra:et(n.extra||""),inner:r})};A("open",`Kleen Wrapped ${m}`,`
    <div class="wr-map-bg" aria-hidden="true">${Xe()}</div>
    <p class="wr-kicker wr-anim" style="--d:.05s">Kleen Wrapped</p>
    <h1 class="wr-title wr-anim" style="--d:.12s"><span class="wr-year">${o(m)}</span></h1>
    <p class="wr-lead wr-anim" style="--d:.2s">Your year in AI use, from ${I(w.count)} saved ${T}.</p>
    <div class="wr-hair" aria-hidden="true" style="--d:.28s"></div>
    <button type="button" class="wr-btn wr-btn-primary wr-start wr-anim" style="--d:.42s" data-wr-next>Start</button>
  `),A("count","Saved calculations and requests",`
    <p class="wr-kicker">Calculations</p>
    <h2 class="wr-h2">The year in saved results.</h2>
    <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green" data-count="${w.count}" data-fmt="int">${I(w.count)}</span><span class="wr-unit">${T}</span></div>
    <div class="wr-hair" aria-hidden="true"></div>
    <div class="wr-two">
      <div class="wr-mini wr-anim" style="--d:.1s">
        <span class="wr-mini-label">Measured requests</span>
        ${w.requests!=null?`<span class="wr-mini-val" data-count="${w.requests}" data-fmt="int">${I(w.requests)}</span>`:'<span class="wr-mini-val wr-muted">Not recorded</span>'}
      </div>
      <div class="wr-mini wr-anim" style="--d:.18s">
        <span class="wr-mini-label">Saved between</span>
        <span class="wr-mini-val wr-mini-val-sm">${fe?`${o(de(fe))} and ${o(de(z))}`:"No dated results"}</span>
        <span class="wr-mini-note">${K} active ${K===1?"day":"days"} in ${o(m)}.</span>
      </div>
    </div>
  `),A("tokens","Tokens",`
    <p class="wr-kicker">Tokens</p>
    <h2 class="wr-h2">Tokens you counted.</h2>
    <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big" data-count="${E}" data-fmt="tokens">${re(E)}</span><span class="wr-unit">tokens</span></div>
    <p class="wr-lead wr-anim" style="--d:.12s">Input and output tokens across ${I(w.count)} saved ${T}.</p>
    <div class="wr-split">
      <div class="wr-split-row"><span class="wr-split-label">Input <strong>${re(N)}</strong></span><span>${ce(R,0)}</span></div>
      <div class="wr-bar-track"><span class="wr-split-fill" style="--p:${(R*100).toFixed(2)};--d:.15s"></span></div>
      <div class="wr-split-row"><span class="wr-split-label">Output <strong>${re(ne)}</strong></span><span>${ce(Q,0)}</span></div>
      <div class="wr-bar-track"><span class="wr-split-fill is-out" style="--p:${(Q*100).toFixed(2)};--d:.25s"></span></div>
    </div>
  `),A("energy","Energy in Wh and bulb hours",`
    <p class="wr-kicker">Energy</p>
    <h2 class="wr-h2">Energy, in watt hours.</h2>
    <div class="wr-energy-grid">
      <div class="wr-energy-main">
        <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green" data-count="${L.mid}" data-fmt="sig">${C(L.mid)}</span><span class="wr-unit">Wh</span></div>
        <p class="wr-range">Range ${C(L.low)} to ${C(L.high)} Wh</p>
      </div>
      <div class="wr-ring-wrap wr-anim" style="--d:.16s">
        <svg class="wr-ring" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
          <circle class="wr-ring-track" cx="60" cy="60" r="50"></circle>
          <circle class="wr-ring-fill" cx="60" cy="60" r="50"></circle>
        </svg>
        <div class="wr-ring-center"><span data-count="${p.bulb.mid}" data-fmt="eq">${P(p.bulb.mid)}</span><span>bulb hours</span></div>
      </div>
    </div>
    <div class="wr-hair" aria-hidden="true"></div>
    <p class="wr-lead">About <strong>${P(p.bulb.mid)} hours</strong> of an 8 W LED bulb. Range ${P(p.bulb.low)} to ${P(p.bulb.high)} hours.</p>
  `);let be=Math.min(14,Math.max(0,Math.ceil(p.bottles.mid))),$e="";for(let t=0;t<be;t++){let a=1;t===be-1&&p.bottles.mid<=14&&(a=Math.max(.08,Math.min(1,p.bottles.mid-t))),$e+=`<span class="wr-bottle-pop" style="--i:${t}">${ze(a)}</span>`}let Ce=p.bottles.mid<=0?"No water recorded in these results.":p.bottles.mid>14?`Showing 14 of ${P(p.bottles.mid)} bottles.`:"Each icon is one 500 mL bottle.",we="Water card. Showing water use in 500 mL bottles. Flip for range.";A("water","Water in 500 mL bottles",`
    <p class="wr-kicker">Water</p>
    <h2 class="wr-h2">Water, in 500 mL bottles.</h2>
    <div class="wr-flip-wrap">
      <button type="button" class="wr-flip" data-wr-flip aria-pressed="false" aria-label="${o(we)}" data-wr-label-front="${o(we)}" data-wr-label-back="${o("Water card. Showing range. Flip for bottles.")}">
        <span class="wr-flip-inner">
          <span class="wr-flip-face wr-flip-front">
            <span class="wr-flip-kicker">500 mL bottles</span>
            <span class="wr-flip-big" data-count="${p.bottles.mid}" data-fmt="eq">${P(p.bottles.mid)}</span>
            <span class="wr-bottles" aria-hidden="true">${$e}</span>
            <span class="wr-flip-caption">${o(Ce)}</span>
            <span class="wr-flip-cue">Tap to flip</span>
          </span>
          <span class="wr-flip-face wr-flip-back" aria-hidden="true">
            <span class="wr-flip-kicker">Range</span>
            <span class="wr-flip-range">${P(p.bottles.low)} to ${P(p.bottles.high)} bottles</span>
            <span class="wr-flip-detail">Water total: ${Ne(w.water.mid,3)} L. Range ${o(Re(w.water,"water").range)}.</span>
            <span class="wr-flip-detail">Bottle size: ${He.bottleMl} mL.</span>
            <span class="wr-flip-cue">Tap to flip back</span>
          </span>
        </span>
      </button>
    </div>
  `,{wait:!0}),A("co2","CO2 in 2026 Honda Pilot miles",`
    <p class="wr-kicker">CO2</p>
    <h2 class="wr-h2">The same CO2 as driving miles.</h2>
    <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big" data-count="${p.miles.mid}" data-fmt="eq">${P(p.miles.mid)}</span><span class="wr-unit">miles</span></div>
    <p class="wr-lead wr-anim" style="--d:.12s">In a 2026 Honda Pilot. Range ${P(p.miles.low)} to ${P(p.miles.high)} miles.</p>
    <div class="wr-road" aria-hidden="true"><span class="wr-road-line"></span><span class="wr-road-dot"></span></div>
  `),A("cost","Cost",`
    <p class="wr-kicker">Spend</p>
    <h2 class="wr-h2">What it cost.</h2>
    ${ie?`    <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green" data-count="${J}" data-fmt="usd">${Be(J)}</span></div>
         <p class="wr-lead wr-anim" style="--d:.12s">Measured spend across ${I(q)} saved ${q===1?"result":"results"}.</p>`:`<div class="wr-empty-inline wr-anim" style="--d:.06s">
           <p class="wr-lead">No spend recorded in these saved results.</p>
           <a class="wr-btn wr-btn-secondary" href="#/">Run a calculation</a>
         </div>`}
  `);let le="",U=[],ee="",te=!1;if(c.models.length>=2)U=c.models.slice(0,3).map((a,r)=>({id:`m${r}`,label:xe(a.model),sub:Fe(a.provider),correct:r===0})),ee="m0",le="Which model used the most energy?";else{let t=0,a=0;for(let r of V){let n=je(r),d=n?Number(n.slice(5,7)):0,g=r.energy&&typeof r.energy.mid=="number"&&Number.isFinite(r.energy.mid)?r.energy.mid:0;d>=1&&d<=6?t+=g:d>=7&&(a+=g)}te=t===a,ee=te?"":t>a?"h1":"h2",U=[{id:"h1",label:`Jan to Jun (${C(t*1e3)} Wh)`,sub:"First half of the year",correct:ee==="h1"},{id:"h2",label:`Jul to Dec (${C(a*1e3)} Wh)`,sub:"Second half of the year",correct:ee==="h2"}],le=`Which half of ${m} used more energy?`,U._detail=`Jan to Jun: ${C(t*1e3)} Wh. Jul to Dec: ${C(a*1e3)} Wh.`}let se="",ae="";if(c.models.length>=2){let t=U[0];se=t.label,ae=`${t.sub} · ${re(v.tokens)} tokens · ${ce(v.share,0)} of tokens · ${C(v.energy.mid*1e3)} Wh estimated`}else te?(se="Both halves tied",ae=U._detail):(se=U.find(a=>a.correct).label.replace(/\s*\([^)]*\)\s*$/,""),ae=U._detail);let ke=U.map(t=>`<button type="button" class="wr-guess-btn" data-wr-guess data-guess-id="${o(t.id)}"${t.correct?' data-wr-correct="true"':""}><span class="wr-guess-name">${o(t.label)}</span><span class="wr-guess-sub">${o(t.sub)}</span></button>`).join("");if(A("guess","Guess before the reveal",`
    <p class="wr-kicker">Guess first</p>
    <h2 class="wr-h2">${o(le)}</h2>
    <div class="wr-guess-options wr-anim" style="--d:.08s" role="group" aria-label="Pick one answer">${ke}</div>
    <div class="wr-guess-reveal" data-wr-reveal hidden>
      <p class="wr-guess-result" data-wr-guess-result role="status"></p>
      <p class="wr-guess-detail" data-wr-guess-detail></p>
    </div>
    <p class="wr-guess-hint wr-anim" style="--d:.16s">Pick an answer.</p>
  `,{wait:!0,extra:` data-wr-answer-label="${o(se)}" data-wr-answer-detail="${o(ae)}"${te?' data-wr-tie="true"':""}`}),v){let t=xe(v.model),a=v.share||0;A("model","Top model",`
      <p class="wr-kicker">Top model</p>
      <h2 class="wr-h2 wr-model-title">${o(t)}</h2>
      <p class="wr-lead">${o(Fe(v.provider))} used the most estimated energy in your year.</p>
      <div class="wr-hair" aria-hidden="true"></div>
      <div class="wr-mini-label">Share of tokens</div>
      <div class="wr-bar-track wr-model-bar"><span class="wr-split-fill" style="--p:${(a*100).toFixed(2)};--d:.16s"></span></div>
      <div class="wr-chips">
        <span class="wr-chip"><strong data-count="${v.tokens}" data-fmt="tokens">${re(v.tokens)}</strong> tokens</span>
        <span class="wr-chip"><strong>${ce(a,0)}</strong> of tokens</span>
        <span class="wr-chip"><strong>${C(v.energy.mid*1e3)} Wh</strong> estimated</span>
      </div>
      <p class="wr-range">Energy range ${C(v.energy.low*1e3)} to ${C(v.energy.high*1e3)} Wh.</p>
    `)}if(B){let t=O.map(r=>`${qe(r.key)}: ${C(r.energy*1e3)} Wh`).join("; "),a=O.map((r,n)=>{let d=H>0?Math.max(6,Math.round(r.energy/H*100)):6;return`<div class="wr-bar-col" aria-hidden="true">
        <span class="wr-bar-fill${n===0?" is-top":""}" style="--h:${d}%;--d:${(.12+n*.07).toFixed(2)}s"></span>
        <span class="wr-bar-label">${o(qe(r.key))}</span>
      </div>`}).join("");A("day","Busiest day",`
      <p class="wr-kicker">Busiest day</p>
      <h2 class="wr-h2 wr-day-title">${o(de(B.key))}</h2>
      <p class="wr-lead">${C(B.energy*1e3)} Wh across ${I(B.count)} saved ${B.count===1?"result":"results"}.</p>
      <div class="wr-bars" role="img" aria-label="Top ${O.length} days by estimated energy: ${o(t)}">${a}</div>
    `)}if(K>0){let t=Math.min(x.len,14),a="";for(let n=0;n<t;n++)a+=`<span class="wr-streak-dot" style="--i:${n}" aria-hidden="true"></span>`;let r=x.len>14?`<span class="wr-streak-more">+${x.len-14} more</span>`:"";A("streak","Streak",`
      <p class="wr-kicker">Streak</p>
      <h2 class="wr-h2">Your longest streak was <span data-count="${x.len}" data-fmt="int">${I(x.len)}</span> ${x.len===1?"day":"days"}.</h2>
      <div class="wr-streak-dots" aria-hidden="true">${a}${r}</div>
      <p class="wr-lead">${x.len===1?`One saved result on ${o(de(x.start))}.`:`Saved results on ${I(x.len)} days in a row, ${o(de(x.start))} to ${o(de(x.end))}.`}</p>
      <p class="wr-sub">Saved on ${I(K)} ${K===1?"day":"days"} in ${o(m)}.</p>
    `)}F?A("region","Top data center or region",`
      <div class="wr-map-bg wr-map-region" aria-hidden="true">${Xe()}</div>
      <p class="wr-kicker">Where it ran</p>
      <h2 class="wr-h2 wr-region-title">${o(F.name)}</h2>
      <p class="wr-lead">${o(F.operator)} · ${o(F.region||F.country)}</p>
      <p class="wr-sub">${ce(F.share,0)} of tokens · confidence ${o(F.confidence)}</p>
      <div class="wr-hair" aria-hidden="true"></div>
      <p class="wr-range">${C(F.energy.mid*1e3)} Wh estimated. Range ${C(F.energy.low*1e3)} to ${C(F.energy.high*1e3)} Wh.</p>
    `):A("region","Top data center or region",`
      <p class="wr-kicker">Where it ran</p>
      <h2 class="wr-h2">No data center matched these results.</h2>
      <div class="wr-hair" aria-hidden="true"></div>
      <a class="wr-btn wr-btn-secondary" href="#/">Run a calculation</a>
    `);let oe=$.length>_.length?`<p class="wr-limit-note">Your plan shows ${I(_.length)} of ${I($.length)} saved results${f.historyDays?` (newest ${f.maxSavedResults}, last ${f.historyDays} days)`:""}. <a href="#/billing">See plans</a></p>`:"";A("close",`Your ${m} share card`,`
    <p class="wr-kicker wr-anim" style="--d:.04s">That's a wrap</p>
    <h2 class="wr-h2 wr-anim" style="--d:.08s">Your ${o(m)} in one card.</h2>
    <p class="wr-lead wr-anim" style="--d:.12s">From saved results.</p>
    <div class="wr-share-card wr-anim" style="--d:.18s" aria-label="Share card">
      <div class="wr-share-top"><span class="wr-share-brand"><span class="wr-share-mark" aria-hidden="true"></span>Kleen</span><span class="wr-share-tag">Wrapped</span></div>
      <div class="wr-share-year" aria-hidden="true">${o(m)}</div>
      <p class="wr-share-title">Your year in AI use.</p>
      <div class="wr-share-stats">
        ${j.map(t=>`<div><span class="k">${o(t.k)}</span><span class="v${t.k==="Top model"?" is-model":""}">${o(t.v)}</span></div>`).join("")}
      </div>
      <p class="wr-share-foot">${o(f.name)} plan</p>
    </div>
    <div class="wr-share-actions wr-anim" style="--d:.26s">
      <button type="button" class="wr-btn wr-btn-primary" data-wr-download>${M}Download PNG</button>
      <button type="button" class="wr-btn wr-btn-secondary" data-wr-replay>${S}Replay</button>
    </div>
    <p class="wr-share-status" role="status" data-wr-share-status></p>
    <p class="wr-source"><a class="inline-link" href="${Pe("/kleen/mockup/method/")}">Method</a></p>
    ${oe}
  `);let Se=`Kleen Wrapped ${m}`,e=X.map((t,a)=>`<section class="wr-slide wr-kind-${o(t.kind)}" data-wr-slide data-wr-kind="${o(t.kind)}" data-wr-title="${o(t.title)}"${t.wait?' data-wr-wait="true"':""}${t.extra} aria-label="${a+1} of ${X.length}: ${o(t.title)}">
      <div class="wr-slide-inner">${t.inner}</div>
    </section>`).join(""),s=X.map((t,a)=>`<button type="button" class="wr-seg" data-wr-goto="${a}" aria-label="Go to slide ${a+1} of ${X.length}: ${o(t.title)}"><span class="wr-seg-track"><span class="wr-seg-fill"></span></span></button>`).join("");return`<div class="wr-deck" role="dialog" aria-modal="true" aria-label="${o(Se)}" tabindex="-1" data-wr-deck>
    <header class="wr-top">
      <nav class="wr-back-nav" aria-label="Wrapped">
        <a class="wr-back" href="#/dashboard" aria-label="Back to Dashboard">${ue}<span>Back</span></a>
      </nav>
      <nav class="wr-progress" aria-label="Story progress">${s}</nav>
      <button type="button" class="wr-toggle" data-wr-toggle aria-label="Pause autoplay" aria-pressed="false"><span class="wr-toggle-icon" aria-hidden="true">${me}</span><span class="wr-toggle-label">Pause</span></button>
    </header>
    <div class="wr-stage" data-wr-stage>
      ${e}
    </div>
    <footer class="wr-footer">
      <span class="wr-count" data-wr-count>1 / ${X.length}</span>
      <nav class="wr-nav" aria-label="Slide navigation">
        <button type="button" class="wr-icon-btn" data-wr-prev aria-label="Previous slide">${ve}</button>
        <button type="button" class="wr-icon-btn" data-wr-next aria-label="Next slide">${pe}</button>
      </nav>
    </footer>
    <div class="wr-hold" data-wr-hold aria-hidden="true">Paused. Release to continue.</div>
    <p class="sr-only" role="status" aria-live="polite" data-wr-status></p>
    <script type="application/json" id="wr-data">${Ee}<\/script>
  </div>`}var Ie={pause:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M8 5v14"/><path d="M16 5v14"/></svg>',play:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7 5l12 7-12 7V5Z"/></svg>'};function lt(l){if(!l)return{destroy(){}};let i=[...l.querySelectorAll("[data-wr-slide]")];if(!i.length){let e=s=>{s.key==="Escape"&&(s.preventDefault(),location.hash="#/dashboard")};return document.addEventListener("keydown",e),{destroy(){document.removeEventListener("keydown",e)}}}let b=l,f=l.querySelector("[data-wr-stage]")||l,m=[...l.querySelectorAll(".wr-seg")],$=l.querySelector("[data-wr-toggle]"),_=$?$.querySelector(".wr-toggle-icon"):null,G=$?$.querySelector(".wr-toggle-label"):null,V=l.querySelector("[data-wr-count]"),Y=l.querySelector("[data-wr-prev]"),ue=l.querySelector("[data-wr-next]"),me=l.querySelector("[data-wr-hold]"),ge=l.querySelector("[data-wr-status]"),ve=l.querySelector("#wr-data"),pe=null;try{pe=ve?JSON.parse(ve.textContent||"null"):null}catch{pe=null}let M=null,S=!1;try{M=window.matchMedia("(prefers-reduced-motion: reduce)"),S=!!M.matches}catch{M=null,S=!1}let c=-1,w=S,p=!1,T=!1,v=!1,F=typeof document<"u"?!!document.hidden:!1,E=0,N=0,ne=0,R=!1,Q=[],L=0,h=null,Z=0,k=i.map(e=>{let s=e.dataset.wrKind;return s==="open"?6e3:s==="guess"?9e3:s==="close"?0:8e3});function K(e,s=3){if(typeof e!="number"||!Number.isFinite(e)||e===0)return"0";let t=Math.abs(e),a=Math.floor(Math.log10(t)),r=Math.max(0,Math.min(12,s-1-a));return Number(e.toFixed(r)).toLocaleString("en-US",{maximumFractionDigits:r,minimumFractionDigits:0})}function fe(e,s){if(!Number.isFinite(e))return String(e);if(s==="tokens"){let t=Math.abs(e);return t>=1e9?`${K(e/1e9,3)}B`:t>=1e6?`${K(e/1e6,3)}M`:t>=1e4?`${K(e/1e3,3)}K`:Math.round(e).toLocaleString("en-US")}if(s==="sig")return K(e,3);if(s==="eq"){let t=Math.abs(e);return t>=100?Math.round(e).toLocaleString("en-US"):t>=10?Number(e.toFixed(1)).toLocaleString("en-US"):Number(e.toFixed(2)).toLocaleString("en-US")}return s==="usd"?e.toLocaleString("en-US",{style:"currency",currency:"USD",maximumFractionDigits:2}):Math.round(e).toLocaleString("en-US")}function z(){Q.forEach(e=>cancelAnimationFrame(e)),Q=[]}function B(e){z();let s=[...e.querySelectorAll("[data-count]")];for(let t of s){t.dataset.wrFinal==null&&(t.dataset.wrFinal=t.textContent);let a=t.dataset.wrFinal;if(S){t.textContent=a;continue}let r=parseFloat(t.dataset.count);if(!Number.isFinite(r)){t.textContent=a;continue}let n=t.dataset.fmt||"int";t.textContent=fe(0,n);let d=1100,g=0,u=0,D=y=>{if(R)return;u||(u=y);let W=Math.min(80,y-u);u=y,!v&&!document.hidden&&(g+=W);let he=Math.min(1,g/d),Le=1-Math.pow(1-he,3);if(he<1){t.textContent=fe(r*Le,n);let Me=requestAnimationFrame(D);Q.push(Me)}else t.textContent=a};Q.push(requestAnimationFrame(D))}}function O(){let e=i.length,s=c>=0&&i[c]?i[c].dataset.wrKind:"",t=c>=0&&k[c]||8e3,a=0;c===e-1?a=1:T?a=0:S?a=1:a=Math.max(0,Math.min(1,E/t)),m.forEach((r,n)=>{let d=r.querySelector(".wr-seg-fill"),g=n<c?1:n===c?a:0;d&&(d.style.transform=`scaleX(${g.toFixed(4)})`),r.classList.toggle("is-current",n===c),n===c?r.setAttribute("aria-current","step"):r.removeAttribute("aria-current")}),V&&(V.textContent=`${c+1} / ${e}`),b.dataset.wrActive=s}function H(){if(b.classList.toggle("is-holding",v),!!$){if(S)$.disabled=!0,$.setAttribute("aria-pressed","true"),$.setAttribute("aria-label","Autoplay off because reduced motion is on"),G&&(G.textContent="Autoplay off"),_&&(_.innerHTML=Ie.pause);else{$.disabled=!1;let e=!w&&!p;$.setAttribute("aria-pressed",e?"false":"true"),$.setAttribute("aria-label",e?"Pause autoplay":p?"Play again from the start":"Play autoplay"),G&&(G.textContent=e?"Pause":"Play"),_&&(_.innerHTML=e?Ie.pause:Ie.play)}Y&&(Y.disabled=c<=0),ue&&(ue.disabled=c>=i.length-1)}}function x(e){ge&&(ge.textContent="",setTimeout(()=>{R||(ge.textContent=e)},60))}function J(e){e&&e.classList.remove("is-active","is-pre","is-leaving-next","is-leaving-prev","is-reset-below")}function q(e,s,t=!1){if(e<0||(e>=i.length&&(e=i.length-1),!t&&e===c))return;let a=c,r=a>=0?i[a]:null,n=i[e];if(!n)return;let d=s??(e>a?1:-1);if(r&&r!==n){r.classList.remove("is-active","is-pre","is-reset-below"),r.classList.add(d>=0?"is-leaving-next":"is-leaving-prev");let u=r._wrLeaveTimer;u&&clearTimeout(u),r._wrLeaveTimer=setTimeout(()=>{r.classList.contains("is-active")||r.classList.remove("is-leaving-next","is-leaving-prev")},S?260:760)}i.forEach((u,D)=>{u===r||u===n||J(u)}),t?(J(n),n.classList.add("is-active")):d>=0?(J(n),n.classList.add("is-reset-below"),n.offsetWidth,n.classList.remove("is-reset-below"),n.classList.add("is-active")):(J(n),n.classList.add("is-pre"),n.offsetWidth,n.classList.remove("is-pre"),n.classList.add("is-active")),c=e,E=0;let g=n.dataset.wrDone==="true";T=n.dataset.wrWait==="true"&&!g&&!S,p=c===i.length-1,p&&(E=k[c]||8e3),b.classList.toggle("is-waiting",!!T),z(),B(n),O(),H(),x(`Slide ${c+1} of ${i.length}: ${n.dataset.wrTitle||n.getAttribute("aria-label")||""}`)}function ie(){c>=i.length-1||q(c+1,1)}function j(){c<=0||q(c-1,-1)}function ye(){if(!S){if(p){we();return}w=!w,N=0,H(),x(w?"Autoplay paused.":"Autoplay playing.")}}function Ee(e){let s=e.classList.toggle("is-flipped");e.setAttribute("aria-pressed",s?"true":"false");let t=e.querySelector(".wr-flip-front"),a=e.querySelector(".wr-flip-back");t&&t.setAttribute("aria-hidden",s?"true":"false"),a&&a.setAttribute("aria-hidden",s?"false":"true");let r=e.dataset.wrLabelFront||"Water card. Showing bottles. Flip for range and source.",n=e.dataset.wrLabelBack||"Water card. Showing range and source. Flip for bottles.";e.setAttribute("aria-label",s?n:r);let d=e.closest("[data-wr-slide]");d&&(d.dataset.wrDone="true",d===i[c]&&(T=!1,E=0,b.classList.remove("is-waiting"),O(),H(),S||x(s?"Card flipped to range and source.":"Card flipped back to bottles.")))}function X(e){let s=e.closest("[data-wr-slide]");if(!s||s.dataset.wrDone==="true")return;let t=[...s.querySelectorAll("[data-wr-guess]")],a=t.find(W=>W.dataset.wrCorrect==="true"),r=s.dataset.wrTie==="true",n=s.dataset.wrAnswerLabel||"",d=s.dataset.wrAnswerDetail||"";t.forEach(W=>{W.disabled=!0,W.setAttribute("aria-pressed",W===e?"true":"false"),r||W===a?W.classList.add("is-correct"):W===e&&W.classList.add("is-wrong")});let g=!r&&e===a,u=s.querySelector("[data-wr-guess-result]"),D=s.querySelector("[data-wr-guess-detail]");u&&(u.textContent=r?`It was a tie. ${n}.`:g?`You got it. ${n}.`:`Good guess. The answer was ${n}.`),D&&(D.textContent=d);let y=s.querySelector("[data-wr-reveal]");y&&(y.hidden=!1),s.classList.add("is-revealed"),s.dataset.wrDone="true",s===i[c]&&(T=!1,E=0,b.classList.remove("is-waiting"),O(),H())}function A(e,s,t,a,r,n,d,g){let u=n,D=()=>{e.font=`${g} ${u}px Inter, system-ui, -apple-system, "Segoe UI", sans-serif`};for(D();u>d&&e.measureText(s).width>r;)u-=1,D();let y=s;if(e.measureText(y).width>r){for(;y.length>1&&e.measureText(`${y}...`).width>r;)y=y.slice(0,-1);y=`${y.trimEnd()}...`}e.fillText(y,t,a)}function be(e,s,t,a){let r="#3AE374",n="#A6FAC2",d="#E8EAED",g="#9BA1A8",u="#2B3036";e.fillStyle="#08090A",e.fillRect(0,0,t,a),e.textBaseline="alphabetic",e.fillStyle=r,e.fillRect(72,68,26,26),e.fillStyle=d,e.font='600 36px Inter, system-ui, -apple-system, "Segoe UI", sans-serif',e.fillText("Kleen",114,92),e.font='400 24px "Instrument Serif", Georgia, "Times New Roman", serif',e.fillStyle=g,e.textAlign="right",e.fillText("WRAPPED",1008,90),e.textAlign="left",e.fillStyle=u,e.fillRect(72,140,936,2),e.fillStyle=r,e.font='400 188px "Instrument Serif", Georgia, "Times New Roman", serif',e.fillText(String(s&&s.year?s.year:""),64,338),e.fillStyle=d,e.font="600 44px Inter, system-ui, sans-serif",e.fillText("Your year in AI use.",72,424),e.fillStyle=g,e.font="400 26px Inter, system-ui, sans-serif",e.fillText("From saved results.",72,470);let D=s&&Array.isArray(s.stats)?s.stats.slice(0,6):[],y=560,W=170;D.forEach((he,Le)=>{let Me=Le%2,Qe=Math.floor(Le/2),De=72+Me*486,Te=y+Qe*W;e.fillStyle=g,e.font='400 20px "Instrument Serif", Georgia, "Times New Roman", serif',e.fillText(String(he.k||"").toUpperCase(),De,Te),e.fillStyle=d,A(e,String(he.v||""),De,Te+66,440,46,22,600),e.fillStyle="#1C2024",e.fillRect(De,Te+96,440,1)}),e.fillStyle=u,e.fillRect(72,1200,936,2),e.fillStyle=n,e.font="500 26px Inter, system-ui, sans-serif",e.fillText(s&&s.plan?`${s.plan} plan`:"",72,1258),e.fillStyle=r,e.fillRect(72,1300,60,6)}function $e(){let e=l.querySelector("[data-wr-share-status]"),s=pe||{year:"",plan:"",stats:[]},t;try{t=document.createElement("canvas"),t.width=1080,t.height=1350}catch{e&&(e.textContent="Could not make the PNG in this browser.");return}let a=t.getContext("2d");if(!a){e&&(e.textContent="Could not make the PNG in this browser.");return}try{be(a,s,t.width,t.height)}catch{e&&(e.textContent="Could not make the PNG in this browser.");return}let r=`kleen-wrapped-${s.year||"2026"}.png`,n=(d,g)=>{let u=document.createElement("a");u.href=d,u.download=r,u.style.display="none",document.body.appendChild(u),u.click(),u.remove(),g&&setTimeout(()=>{try{URL.revokeObjectURL(d)}catch{}},2e3),e&&(e.textContent=`Saved ${r}.`),x(`Share card saved as ${r}.`)};t.toBlob?t.toBlob(d=>{if(!d){e&&(e.textContent="Could not make the PNG in this browser.");return}n(URL.createObjectURL(d),!0)},"image/png"):n(t.toDataURL("image/png"),!1)}function Ce(){i.forEach(e=>{delete e.dataset.wrDone,e.classList.remove("is-revealed"),e.querySelectorAll("[data-wr-guess]").forEach(n=>{n.disabled=!1,n.classList.remove("is-correct","is-wrong"),n.removeAttribute("aria-pressed")});let s=e.querySelector("[data-wr-reveal]");s&&(s.hidden=!0);let t=e.querySelector("[data-wr-guess-result]");t&&(t.textContent="");let a=e.querySelector("[data-wr-guess-detail]");a&&(a.textContent="");let r=e.querySelector("[data-wr-flip]");if(r){r.classList.remove("is-flipped"),r.setAttribute("aria-pressed","false");let n=r.querySelector(".wr-flip-front"),d=r.querySelector(".wr-flip-back");n&&n.setAttribute("aria-hidden","false"),d&&d.setAttribute("aria-hidden","true"),r.dataset.wrLabelFront&&r.setAttribute("aria-label",r.dataset.wrLabelFront)}})}function we(){Ce();let e=l.querySelector("[data-wr-share-status]");e&&(e.textContent=""),w=S,p=!1,T=!1,E=0,N=0,b.classList.remove("is-waiting"),c===0?(z(),B(i[0]),O(),H(),x(`Slide 1 of ${i.length} again.`)):q(0,1)}function Ae(e){if(R)return;let s=e.target instanceof Element?e.target:null;if(!s)return;if(s.closest("[data-wr-prev]")){e.preventDefault(),j();return}if(s.closest("[data-wr-next]")){e.preventDefault(),ie();return}if(s.closest("[data-wr-toggle]")){e.preventDefault(),ye();return}if(s.closest("[data-wr-replay]")){e.preventDefault(),we();return}if(s.closest("[data-wr-download]")){e.preventDefault(),$e();return}let g=s.closest("[data-wr-goto]");if(g){e.preventDefault();let y=parseInt(g.dataset.wrGoto,10);Number.isFinite(y)&&q(y,y>=c?1:-1);return}let u=s.closest("[data-wr-flip]");if(u){e.preventDefault(),Ee(u);return}let D=s.closest("[data-wr-guess]");if(D){e.preventDefault(),X(D);return}s.closest('a, button, input, select, textarea, [role="button"]')||performance.now()<Z||f.contains(s)&&ie()}function le(e){if(R||e.altKey||e.ctrlKey||e.metaKey)return;let s=e.target instanceof Element?e.target:null;if(s&&s.closest('input, textarea, select, [contenteditable="true"]'))return;let t=s&&s.closest("button, a");(e.key===" "||e.key==="Enter")&&t||(e.key==="ArrowRight"||e.key==="ArrowDown"||e.key==="PageDown"?(e.preventDefault(),ie()):e.key==="ArrowLeft"||e.key==="ArrowUp"||e.key==="PageUp"?(e.preventDefault(),j()):e.key===" "?(e.preventDefault(),ye()):e.key==="Home"?(e.preventDefault(),q(0,-1)):e.key==="End"?(e.preventDefault(),q(i.length-1,1)):e.key==="Escape"&&(e.preventDefault(),location.hash="#/dashboard"))}function U(e){if(R||e.pointerType==="mouse"&&e.button!==0)return;let s=e.target instanceof Element?e.target:null;if(s&&!s.closest('button, a, input, select, textarea, [role="button"], [data-wr-flip]')&&!h){h={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now(),moved:!1,held:!1},v=!0,N=0,L=setTimeout(()=>{h&&(h.held=!0,b.classList.add("is-holding"),me&&(me.textContent="Paused. Release to continue."))},240);try{f.setPointerCapture&&f.setPointerCapture(e.pointerId)}catch{}}}function ee(e){if(!h)return;let s=h;if(h=null,L&&(clearTimeout(L),L=0),v=!1,b.classList.remove("is-holding"),N=0,!e)return;let t=(s._lastX!=null?s._lastX:s.x)-s.x,a=(s._lastY!=null?s._lastY:s.y)-s.y,r=performance.now()-s.t;if(s.moved){Z=performance.now()+400,Math.abs(a)>=40&&Math.abs(a)>=Math.abs(t)&&(a<0?ie():j());return}(s.held||r>=380)&&(Z=performance.now()+400)}function te(e){if(!h||e.pointerId!==h.id)return;let s=Math.abs(e.clientY-h.y),t=Math.abs(e.clientX-h.x);h._lastX=e.clientX,h._lastY=e.clientY,(s>10||t>10)&&(h.moved=!0),h.moved&&L&&(clearTimeout(L),L=0,b.classList.remove("is-holding"))}function se(e){!h||e.pointerId!==h.id||(h._lastX=e.clientX,h._lastY=e.clientY,ee(!0))}function ae(e){!h||e.pointerId!==h.id||ee(!1)}function ke(){F=!!document.hidden,F&&(v=!1,L&&(clearTimeout(L),L=0),b.classList.remove("is-holding")),N=0}function oe(e){if(S=!!e.matches,w=S,T=!1,b.classList.remove("is-waiting"),N=0,i.forEach(s=>{S&&s.querySelectorAll("[data-count]").forEach(t=>{t.dataset.wrFinal!=null&&(t.textContent=t.dataset.wrFinal)})}),i[c]){z(),B(i[c]);let s=i[c].dataset.wrDone==="true";T=i[c].dataset.wrWait==="true"&&!s&&!S,b.classList.toggle("is-waiting",!!T)}O(),H()}function Se(e){if(R)return;N||(N=e);let s=Math.max(0,Math.min(100,e-N));if(N=e,c>=0){if(!S&&!w&&!v&&!F&&!p&&!T){E+=s;let a=k[c]||8e3;E>=a&&(E=a,q(c+1,1))}O()}ne=requestAnimationFrame(Se)}if(l.addEventListener("click",Ae),document.addEventListener("keydown",le),document.addEventListener("visibilitychange",ke),f.addEventListener("pointerdown",U),f.addEventListener("pointermove",te),f.addEventListener("pointerup",se),f.addEventListener("pointercancel",ae),M&&(M.addEventListener?M.addEventListener("change",oe):M.addListener&&M.addListener(oe)),q(0,1,!0),N=0,ne=requestAnimationFrame(Se),document.activeElement===document.body||document.activeElement===document.getElementById("main"))try{l.focus({preventScroll:!0})}catch{}return{destroy(){R||(R=!0,cancelAnimationFrame(ne),z(),L&&clearTimeout(L),l.removeEventListener("click",Ae),document.removeEventListener("keydown",le),document.removeEventListener("visibilitychange",ke),f.removeEventListener("pointerdown",U),f.removeEventListener("pointermove",te),f.removeEventListener("pointerup",se),f.removeEventListener("pointercancel",ae),M&&(M.removeEventListener?M.removeEventListener("change",oe):M.removeListener&&M.removeListener(oe)),i.forEach(e=>{e._wrLeaveTimer&&clearTimeout(e._wrLeaveTimer)}),document.body.classList.remove("wr-open"))}}}export{lt as initWrapped,it as viewWrapped};
