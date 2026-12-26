import{D as Ue,H as _e,J as Ke,N as Ye,P as Ge,Q as de,R as He,m as Oe}from"./chunk.ZCRFMKR3.js";import"./chunk.4Q5HE5QJ.js";import{d as We,f as Ee}from"./chunk.4C2DYMQE.js";import"./chunk.RRHUPC23.js";import{a as l,b as Fe,c as Pe,e as re,f as N,g as ce,h as Be}from"./chunk.Q3SV557R.js";var Xe=["January","February","March","April","May","June","July","August","September","October","November","December"],qe=["..##...####...###...",".####.######.#####..","..################..","...##############...","....############....",".....##########.....","......########......",".......######.......","........####........",".........##........."];function I(o){return Number.isFinite(o)?o>=100?Math.round(o).toLocaleString("en-US"):o>=10?Number(o.toFixed(1)).toLocaleString("en-US"):Number(o.toFixed(2)).toLocaleString("en-US"):"n/a"}function A(o){return Fe(o,3)}function Je(o){let i=o&&(o.day||(o.savedAt?String(o.savedAt).slice(0,10):""));return/^\d{4}-\d{2}-\d{2}$/.test(i)?i:""}function Re(o){let i=/^(\d{4})-(\d{2})-(\d{2})$/.exec(o||"");return i?`${Number(i[3])} ${Xe[Number(i[2])-1]||i[2]}`:"n/a"}function ue(o){let i=/^(\d{4})-(\d{2})-(\d{2})$/.exec(o||"");return i?`${Number(i[3])} ${Xe[Number(i[2])-1]||i[2]} ${i[1]}`:"n/a"}function Ze(o,i){let[b,p,h]=o.split("-").map(Number),[$,_,G]=i.split("-").map(Number);return Math.round((Date.UTC($,_-1,G)-Date.UTC(b,p-1,h))/864e5)}function je(){let o="";for(let p=0;p<qe.length;p++)for(let h=0;h<qe[p].length;h++){if(qe[p][h]!=="#")continue;let $=Math.hypot(h-10,(p-5)*1.35);o+=`<rect class="wr-pixel" x="${h*24+5}" y="${p*22+10}" width="14" height="14" rx="2" style="--d:${($*.05).toFixed(2)}s"></rect>`}return`<svg class="wr-map-svg" viewBox="0 0 500 250" aria-hidden="true" focusable="false">
    <g>${o}</g>
    <circle class="wr-ripple r1" cx="250" cy="122" r="18"></circle>
    <circle class="wr-ripple r2" cx="250" cy="122" r="18"></circle>
    <circle class="wr-ripple-dot" cx="250" cy="122" r="4"></circle>
  </svg>`}function Qe(o){let i=Math.max(0,Math.min(1,o)),b=16-i*12,p=i*12;return`<svg class="wr-bottle" viewBox="0 0 12 34" aria-hidden="true" focusable="false">
    <rect class="wr-bottle-fill" x="3" y="${b.toFixed(2)}" width="6" height="${Math.max(0,p).toFixed(2)}" rx="1.5"></rect>
    <rect class="wr-bottle-outline" x="4.5" y="1.5" width="3" height="3" rx="0.8"></rect>
    <path class="wr-bottle-outline" d="M4.5 4.5h3c.6 0 1 .4 1 1v1.2c1.4.9 2 2.4 2 4.3v17c0 1.5-.8 2.5-2.2 2.5H3.7c-1.4 0-2.2-1-2.2-2.5v-17c0-1.9.6-3.4 2-4.3V5.5c0-.6.4-1 1-1Z"></path>
  </svg>`}function ze(o=""){return o}function rt(o,i,b){let p=Oe(i),h=String(b||new Date().getFullYear()),$=_e(),_=Ue(i,$),G=Ge(_,h),V=Ke(G),K='viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"',pe=`<svg ${K}><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg>`,ge=`<svg ${K}><path d="M8 5v14"/><path d="M16 5v14"/></svg>`,ye=`<svg ${K}><path d="M7 5l12 7-12 7V5Z"/></svg>`,ve=`<svg ${K}><path d="m6 15 6-6 6 6"/></svg>`,fe=`<svg ${K}><path d="m6 9 6 6 6-6"/></svg>`,M=`<svg ${K}><path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/></svg>`,S=`<svg ${K}><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>`;if(G.length===0)return`<div class="wr-deck wr-deck-empty" role="dialog" aria-modal="true" aria-label="Kleen Wrapped ${l(h)}" tabindex="-1">
      <header class="wr-top">
        <nav class="wr-back-nav" aria-label="Wrapped">
          <a class="wr-back" href="#/dashboard" aria-label="Back to Dashboard">${pe}<span>Back</span></a>
        </nav>
      </header>
      <div class="wr-empty">
        <p class="wr-kicker">Kleen Wrapped</p>
        <div class="wr-empty-year" aria-hidden="true">${l(h)}</div>
        <h1 class="wr-h2">No saved results in ${l(h)} yet.</h1>
        <p class="wr-lead">Wrapped is a story built from the results you save. Run a calculation and your numbers will appear here.</p>
        <p class="wr-source">${l(p.name)} plan. Saved results stay in this browser.</p>
        <a class="wr-btn wr-btn-primary" href="#/">Run your first calculation</a>
      </div>
    </div>`;let c=Ye(V),w=c.totals,f=He(w),C=w.count===1?"result":"results",y=c.models[0]||null,W=c.regions[0]||null,E=w.tokens.total,F=w.tokens.in,ne=w.tokens.out,P=E>0?F/E:0,Z=E>0?ne/E:0,L={low:w.energy.low*1e3,mid:w.energy.mid*1e3,high:w.energy.high*1e3},m=new Map;for(let t of V){let a=Je(t);if(!a)continue;let r=m.get(a);r||(r={key:a,count:0,energy:0},m.set(a,r)),r.count+=1,r.energy+=t.energy&&typeof t.energy.mid=="number"&&Number.isFinite(t.energy.mid)?t.energy.mid:0}let Q=[...m.values()],k=Q.map(t=>t.key).sort(),Y=k.length,we=k[0]||"",z=k[k.length-1]||"",B=Q.slice().sort((t,a)=>a.energy-t.energy||a.count-t.count||a.key.localeCompare(t.key))[0]||null,O=Q.slice().sort((t,a)=>a.energy-t.energy||a.count-t.count||a.key.localeCompare(t.key)).slice(0,5),H=Math.max(...O.map(t=>t.energy),0),x={len:0,start:"",end:""};if(k.length){let t=k[0],a=1,r={len:1,start:k[0],end:k[0]};for(let n=1;n<k.length;n++)Ze(k[n-1],k[n])===1?a+=1:(a>r.len&&(r={len:a,start:t,end:k[n-1]}),t=k[n],a=1);a>r.len&&(r={len:a,start:t,end:k[k.length-1]}),x=r}let J=0,R=0;for(let t of V){let a=t.result&&t.result.totals&&t.result.totals.spend;a&&typeof a.value=="number"&&Number.isFinite(a.value)&&(J+=a.value,R+=1)}let ie=R>0,j=[{k:"Saved results",v:N(w.count)},{k:"Tokens",v:re(E)},{k:"Energy",v:`${A(L.mid)} Wh`},{k:"Water",v:`${I(f.bottles.mid)} bottles`},{k:"CO2",v:`${I(f.miles.mid)} miles`}];y?j.push({k:"Top model",v:Ee(y.model)}):B&&j.push({k:"Busiest day",v:Re(B.key)});let be={year:h,plan:p.name,stats:j},Ae=JSON.stringify(be).replace(/</g,"\\u003c"),X=[],T=(t,a,r,n={})=>{X.push({kind:t,title:a,wait:!!n.wait,extra:ze(n.extra||""),inner:r})};T("open",`Kleen Wrapped ${h}`,`
    <div class="wr-map-bg" aria-hidden="true">${je()}</div>
    <p class="wr-kicker wr-anim" style="--d:.05s">Kleen Wrapped</p>
    <h1 class="wr-title wr-anim" style="--d:.12s"><span class="wr-year">${l(h)}</span></h1>
    <p class="wr-lead wr-anim" style="--d:.2s">Your year in AI use, from ${N(w.count)} saved ${C}.</p>
    <div class="wr-hair" aria-hidden="true" style="--d:.28s"></div>
    <p class="wr-sub wr-anim" style="--d:.34s">A short story from the numbers in this browser. Every figure comes from a saved result.</p>
    <button type="button" class="wr-btn wr-btn-primary wr-start wr-anim" style="--d:.42s" data-wr-next>Start</button>
  `),T("count","Saved calculations and requests",`
    <p class="wr-kicker">Calculations</p>
    <h2 class="wr-h2">The year in saved results.</h2>
    <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green" data-count="${w.count}" data-fmt="int">${N(w.count)}</span><span class="wr-unit">${C}</span></div>
    <p class="wr-lead wr-anim" style="--d:.12s">Each saved calculation adds to your year. That is ${N(w.count)} ${C} in ${l(h)}.</p>
    <div class="wr-hair" aria-hidden="true"></div>
    <div class="wr-two">
      <div class="wr-mini wr-anim" style="--d:.1s">
        <span class="wr-mini-label">Measured requests</span>
        ${w.requests!=null?`<span class="wr-mini-val" data-count="${w.requests}" data-fmt="int">${N(w.requests)}</span>`:'<span class="wr-mini-val wr-muted">Not recorded</span><span class="wr-mini-note">Requests are counted only when a provider returns them.</span>'}
      </div>
      <div class="wr-mini wr-anim" style="--d:.18s">
        <span class="wr-mini-label">Saved between</span>
        <span class="wr-mini-val wr-mini-val-sm">${we?`${l(ue(we))} and ${l(ue(z))}`:"No dated results"}</span>
        <span class="wr-mini-note">${Y} active ${Y===1?"day":"days"} in ${l(h)}.</span>
      </div>
    </div>
    <p class="wr-source">Source: saved calculator results in this browser. The count and period are not estimated.</p>
  `),T("tokens","Tokens",`
    <p class="wr-kicker">Tokens</p>
    <h2 class="wr-h2">Tokens you counted.</h2>
    <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big" data-count="${E}" data-fmt="tokens">${re(E)}</span><span class="wr-unit">tokens</span></div>
    <p class="wr-lead wr-anim" style="--d:.12s">Input and output tokens across ${N(w.count)} saved ${C}.</p>
    <div class="wr-split">
      <div class="wr-split-row"><span class="wr-split-label">Input <strong>${re(F)}</strong></span><span>${ce(P,0)}</span></div>
      <div class="wr-bar-track"><span class="wr-split-fill" style="--p:${(P*100).toFixed(2)};--d:.15s"></span></div>
      <div class="wr-split-row"><span class="wr-split-label">Output <strong>${re(ne)}</strong></span><span>${ce(Z,0)}</span></div>
      <div class="wr-bar-track"><span class="wr-split-fill is-out" style="--p:${(Z*100).toFixed(2)};--d:.25s"></span></div>
    </div>
    <p class="wr-source">Source: token counts stored in your saved results. Input and output are shown as a share of the total.</p>
  `),T("energy","Energy in Wh and bulb hours",`
    <p class="wr-kicker">Energy</p>
    <h2 class="wr-h2">Energy, in watt hours.</h2>
    <div class="wr-energy-grid">
      <div class="wr-energy-main">
        <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green" data-count="${L.mid}" data-fmt="sig">${A(L.mid)}</span><span class="wr-unit">Wh</span></div>
        <p class="wr-range">Range ${A(L.low)} to ${A(L.high)} Wh</p>
      </div>
      <div class="wr-ring-wrap wr-anim" style="--d:.16s">
        <svg class="wr-ring" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
          <circle class="wr-ring-track" cx="60" cy="60" r="50"></circle>
          <circle class="wr-ring-fill" cx="60" cy="60" r="50"></circle>
        </svg>
        <div class="wr-ring-center"><span data-count="${f.bulb.mid}" data-fmt="eq">${I(f.bulb.mid)}</span><span>bulb hours</span></div>
      </div>
    </div>
    <div class="wr-hair" aria-hidden="true"></div>
    <p class="wr-lead">About <strong>${I(f.bulb.mid)} hours</strong> of an 8 W LED bulb. Range ${I(f.bulb.low)} to ${I(f.bulb.high)} hours.</p>
    <p class="wr-source">Source: Kleen engine estimate summed from ${N(w.count)} saved ${C}. Bulb comparison: ${l(de.bulbName)}, 8 W.</p>
  `);let $e=Math.min(14,Math.max(0,Math.ceil(f.bottles.mid))),ke="";for(let t=0;t<$e;t++){let a=1;t===$e-1&&f.bottles.mid<=14&&(a=Math.max(.08,Math.min(1,f.bottles.mid-t))),ke+=`<span class="wr-bottle-pop" style="--i:${t}">${Qe(a)}</span>`}let Ce=f.bottles.mid<=0?"No water recorded in these results.":f.bottles.mid>14?`Showing 14 of ${I(f.bottles.mid)} bottles.`:"Each icon is one 500 mL bottle.",he="Water card. Showing water use in 500 mL bottles. Flip for range and source.";T("water","Water in 500 mL bottles",`
    <p class="wr-kicker">Water</p>
    <h2 class="wr-h2">Water, in 500 mL bottles.</h2>
    <div class="wr-flip-wrap">
      <button type="button" class="wr-flip" data-wr-flip aria-pressed="false" aria-label="${l(he)}" data-wr-label-front="${l(he)}" data-wr-label-back="${l("Water card. Showing range and source. Flip for bottles.")}">
        <span class="wr-flip-inner">
          <span class="wr-flip-face wr-flip-front">
            <span class="wr-flip-kicker">500 mL bottles</span>
            <span class="wr-flip-big" data-count="${f.bottles.mid}" data-fmt="eq">${I(f.bottles.mid)}</span>
            <span class="wr-bottles" aria-hidden="true">${ke}</span>
            <span class="wr-flip-caption">${l(Ce)}</span>
            <span class="wr-flip-cue">Tap to flip</span>
          </span>
          <span class="wr-flip-face wr-flip-back" aria-hidden="true">
            <span class="wr-flip-kicker">Range and source</span>
            <span class="wr-flip-range">${I(f.bottles.low)} to ${I(f.bottles.high)} bottles</span>
            <span class="wr-flip-detail">Water total: ${Fe(w.water.mid,3)} L. Range ${l(Pe(w.water,"water").range)}.</span>
            <span class="wr-flip-detail">Bottle size: ${de.bottleMl} mL.</span>
            <span class="wr-flip-source">Source: Kleen engine estimate summed from saved results. Bottle comparison: Zephyrhills 500 mL bottled water.</span>
            <span class="wr-flip-cue">Tap to flip back</span>
          </span>
        </span>
      </button>
    </div>
  `,{wait:!0}),T("co2","CO2 in 2026 Honda Pilot miles",`
    <p class="wr-kicker">CO2</p>
    <h2 class="wr-h2">The same CO2 as driving miles.</h2>
    <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big" data-count="${f.miles.mid}" data-fmt="eq">${I(f.miles.mid)}</span><span class="wr-unit">miles</span></div>
    <p class="wr-lead wr-anim" style="--d:.12s">In a 2026 Honda Pilot. Range ${I(f.miles.low)} to ${I(f.miles.high)} miles.</p>
    <div class="wr-road" aria-hidden="true"><span class="wr-road-line"></span><span class="wr-road-dot"></span></div>
    <p class="wr-source">Source: Kleen engine estimate summed from saved results. EPA combined ${de.carMpg} mpg and ${de.co2PerGal.toLocaleString("en-US")} g CO2 per gallon. Source: fueleconomy.gov, ${l(de.carName)}.</p>
  `),T("cost","Cost",`
    <p class="wr-kicker">Spend</p>
    <h2 class="wr-h2">What it cost.</h2>
    ${ie?`    <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green" data-count="${J}" data-fmt="usd">${Be(J)}</span></div>
         <p class="wr-lead wr-anim" style="--d:.12s">Measured spend across ${N(R)} saved ${R===1?"result":"results"}.</p>
         <p class="wr-source">Only dollar amounts returned by a provider are counted. No estimate is added when spend is missing.</p>`:`<div class="wr-empty-inline wr-anim" style="--d:.06s">
           <p class="wr-lead">No spend recorded in these saved results.</p>
           <p class="wr-sub">Kleen shows cost only when a provider returns a dollar amount with your usage. These results have none, so no cost is shown.</p>
           <a class="wr-btn wr-btn-secondary" href="#/">Run a calculation</a>
         </div>`}
  `);let le="",U=[],ee="",te=!1;if(c.models.length>=2)U=c.models.slice(0,3).map((a,r)=>({id:`m${r}`,label:Ee(a.model),sub:We(a.provider),correct:r===0})),ee="m0",le="Which model used the most energy?";else{let t=0,a=0;for(let r of V){let n=Je(r),d=n?Number(n.slice(5,7)):0,g=r.energy&&typeof r.energy.mid=="number"&&Number.isFinite(r.energy.mid)?r.energy.mid:0;d>=1&&d<=6?t+=g:d>=7&&(a+=g)}te=t===a,ee=te?"":t>a?"h1":"h2",U=[{id:"h1",label:`Jan to Jun (${A(t*1e3)} Wh)`,sub:"First half of the year",correct:ee==="h1"},{id:"h2",label:`Jul to Dec (${A(a*1e3)} Wh)`,sub:"Second half of the year",correct:ee==="h2"}],le=`Which half of ${h} used more energy?`,U._detail=`Jan to Jun: ${A(t*1e3)} Wh. Jul to Dec: ${A(a*1e3)} Wh.`}let se="",ae="";if(c.models.length>=2){let t=U[0];se=t.label,ae=`${t.sub} · ${re(y.tokens)} tokens · ${ce(y.share,0)} of tokens · ${A(y.energy.mid*1e3)} Wh estimated`}else te?(se="Both halves tied",ae=U._detail):(se=U.find(a=>a.correct).label.replace(/\s*\([^)]*\)\s*$/,""),ae=U._detail);let Se=U.map(t=>`<button type="button" class="wr-guess-btn" data-wr-guess data-guess-id="${l(t.id)}"${t.correct?' data-wr-correct="true"':""}><span class="wr-guess-name">${l(t.label)}</span><span class="wr-guess-sub">${l(t.sub)}</span></button>`).join("");if(T("guess","Guess before the reveal",`
    <p class="wr-kicker">Guess first</p>
    <h2 class="wr-h2">${l(le)}</h2>
    <div class="wr-guess-options wr-anim" style="--d:.08s" role="group" aria-label="Pick one answer">${Se}</div>
    <div class="wr-guess-reveal" data-wr-reveal hidden>
      <p class="wr-guess-result" data-wr-guess-result role="status"></p>
      <p class="wr-guess-detail" data-wr-guess-detail></p>
    </div>
    <p class="wr-guess-hint wr-anim" style="--d:.16s">Pick an answer to reveal the real number. Autoplay waits for you.</p>
  `,{wait:!0,extra:` data-wr-answer-label="${l(se)}" data-wr-answer-detail="${l(ae)}"${te?' data-wr-tie="true"':""}`}),y){let t=Ee(y.model),a=y.share||0;T("model","Top model",`
      <p class="wr-kicker">Top model</p>
      <h2 class="wr-h2 wr-model-title">${l(t)}</h2>
      <p class="wr-lead">${l(We(y.provider))} used the most estimated energy in your year.</p>
      <div class="wr-hair" aria-hidden="true"></div>
      <div class="wr-mini-label">Share of tokens</div>
      <div class="wr-bar-track wr-model-bar"><span class="wr-split-fill" style="--p:${(a*100).toFixed(2)};--d:.16s"></span></div>
      <div class="wr-chips">
        <span class="wr-chip"><strong data-count="${y.tokens}" data-fmt="tokens">${re(y.tokens)}</strong> tokens</span>
        <span class="wr-chip"><strong>${ce(a,0)}</strong> of tokens</span>
        <span class="wr-chip"><strong>${A(y.energy.mid*1e3)} Wh</strong> estimated</span>
      </div>
      <p class="wr-range">Energy range ${A(y.energy.low*1e3)} to ${A(y.energy.high*1e3)} Wh.</p>
      <p class="wr-source">Source: Kleen engine model energy table, summed from saved results. Top means highest estimated energy.</p>
    `)}if(B){let t=O.map(r=>`${Re(r.key)}: ${A(r.energy*1e3)} Wh`).join("; "),a=O.map((r,n)=>{let d=H>0?Math.max(6,Math.round(r.energy/H*100)):6;return`<div class="wr-bar-col" aria-hidden="true">
        <span class="wr-bar-fill${n===0?" is-top":""}" style="--h:${d}%;--d:${(.12+n*.07).toFixed(2)}s"></span>
        <span class="wr-bar-label">${l(Re(r.key))}</span>
      </div>`}).join("");T("day","Busiest day",`
      <p class="wr-kicker">Busiest day</p>
      <h2 class="wr-h2 wr-day-title">${l(ue(B.key))}</h2>
      <p class="wr-lead">The day with the most estimated energy: ${A(B.energy*1e3)} Wh across ${N(B.count)} saved ${B.count===1?"result":"results"}.</p>
      <div class="wr-bars" role="img" aria-label="Top ${O.length} days by estimated energy: ${l(t)}">${a}</div>
      <p class="wr-source">Source: saved results grouped by the day each result was saved. Busiest means highest estimated energy that day, shown in Wh.</p>
    `)}if(Y>0){let t=Math.min(x.len,14),a="";for(let n=0;n<t;n++)a+=`<span class="wr-streak-dot" style="--i:${n}" aria-hidden="true"></span>`;let r=x.len>14?`<span class="wr-streak-more">+${x.len-14} more</span>`:"";T("streak","Streak",`
      <p class="wr-kicker">Streak</p>
      <h2 class="wr-h2">Your longest streak was <span data-count="${x.len}" data-fmt="int">${N(x.len)}</span> ${x.len===1?"day":"days"}.</h2>
      <div class="wr-streak-dots" aria-hidden="true">${a}${r}</div>
      <p class="wr-lead">${x.len===1?`One saved result on ${l(ue(x.start))}.`:`Saved results on ${N(x.len)} days in a row, ${l(ue(x.start))} to ${l(ue(x.end))}.`}</p>
      <p class="wr-sub">You saved a result on ${N(Y)} different ${Y===1?"day":"days"} in ${l(h)}.</p>
      <p class="wr-source">A day counts when at least one result was saved with that date.</p>
    `)}W?T("region","Top data center or region",`
      <div class="wr-map-bg wr-map-region" aria-hidden="true">${je()}</div>
      <p class="wr-kicker">Where it ran</p>
      <h2 class="wr-h2 wr-region-title">${l(W.name)}</h2>
      <p class="wr-lead">${l(W.operator)} · ${l(W.region||W.country)}</p>
      <p class="wr-sub">${ce(W.share,0)} of tokens · confidence ${l(W.confidence)}</p>
      <div class="wr-hair" aria-hidden="true"></div>
      <p class="wr-range">${A(W.energy.mid*1e3)} Wh estimated. Range ${A(W.energy.low*1e3)} to ${A(W.energy.high*1e3)} Wh.</p>
      <p class="wr-source">Regions are likely, not reported by the provider. Source: Kleen engine routing map. Top means highest estimated energy.</p>
    `):T("region","Top data center or region",`
      <p class="wr-kicker">Where it ran</p>
      <h2 class="wr-h2">No region rows in these saved results.</h2>
      <p class="wr-lead">Kleen could not place these saved results at a data center, so no region is shown.</p>
      <div class="wr-hair" aria-hidden="true"></div>
      <a class="wr-btn wr-btn-secondary" href="#/">Run a calculation</a>
      <p class="wr-source">Regions are likely, not reported by the provider.</p>
    `);let oe=$.length>_.length?`<p class="wr-limit-note">Your plan shows ${N(_.length)} of ${N($.length)} saved results${p.historyDays?` (newest ${p.maxSavedResults}, last ${p.historyDays} days)`:""}. <a href="#/billing">See plans</a></p>`:"";T("close",`Your ${h} share card`,`
    <p class="wr-kicker wr-anim" style="--d:.04s">That's a wrap</p>
    <h2 class="wr-h2 wr-anim" style="--d:.08s">Your ${l(h)} in one card.</h2>
    <p class="wr-lead wr-anim" style="--d:.12s">Real numbers from saved results in this browser.</p>
    <div class="wr-share-card wr-anim" style="--d:.18s" aria-label="Share card">
      <div class="wr-share-top"><span class="wr-share-brand"><span class="wr-share-mark" aria-hidden="true"></span>Kleen</span><span class="wr-share-tag">Wrapped</span></div>
      <div class="wr-share-year" aria-hidden="true">${l(h)}</div>
      <p class="wr-share-title">Your year in AI use.</p>
      <div class="wr-share-stats">
        ${j.map(t=>`<div><span class="k">${l(t.k)}</span><span class="v${t.k==="Top model"?" is-model":""}">${l(t.v)}</span></div>`).join("")}
      </div>
      <p class="wr-share-foot">${l(p.name)} plan · Saved results in this browser</p>
    </div>
    <div class="wr-share-actions wr-anim" style="--d:.26s">
      <button type="button" class="wr-btn wr-btn-primary" data-wr-download>${M}Download PNG</button>
      <button type="button" class="wr-btn wr-btn-secondary" data-wr-replay>${S}Replay</button>
    </div>
    <p class="wr-share-status" role="status" data-wr-share-status></p>
    ${oe}
  `);let Le=`Kleen Wrapped ${h}`,e=X.map((t,a)=>`<section class="wr-slide wr-kind-${l(t.kind)}" data-wr-slide data-wr-kind="${l(t.kind)}" data-wr-title="${l(t.title)}"${t.wait?' data-wr-wait="true"':""}${t.extra} aria-label="${a+1} of ${X.length}: ${l(t.title)}">
      <div class="wr-slide-inner">${t.inner}</div>
    </section>`).join(""),s=X.map((t,a)=>`<button type="button" class="wr-seg" data-wr-goto="${a}" aria-label="Go to slide ${a+1} of ${X.length}: ${l(t.title)}"><span class="wr-seg-track"><span class="wr-seg-fill"></span></span></button>`).join("");return`<div class="wr-deck" role="dialog" aria-modal="true" aria-label="${l(Le)}" tabindex="-1" data-wr-deck>
    <header class="wr-top">
      <nav class="wr-back-nav" aria-label="Wrapped">
        <a class="wr-back" href="#/dashboard" aria-label="Back to Dashboard">${pe}<span>Back</span></a>
      </nav>
      <nav class="wr-progress" aria-label="Story progress">${s}</nav>
      <button type="button" class="wr-toggle" data-wr-toggle aria-label="Pause autoplay" aria-pressed="false"><span class="wr-toggle-icon" aria-hidden="true">${ge}</span><span class="wr-toggle-label">Pause</span></button>
    </header>
    <div class="wr-stage" data-wr-stage>
      ${e}
    </div>
    <footer class="wr-footer">
      <span class="wr-count" data-wr-count>1 / ${X.length}</span>
      <span class="wr-nav-hint">Tap or press arrow keys. Hold to pause.</span>
      <nav class="wr-nav" aria-label="Slide navigation">
        <button type="button" class="wr-icon-btn" data-wr-prev aria-label="Previous slide">${ve}</button>
        <button type="button" class="wr-icon-btn" data-wr-next aria-label="Next slide">${fe}</button>
      </nav>
    </footer>
    <div class="wr-hold" data-wr-hold aria-hidden="true">Paused. Release to continue.</div>
    <p class="sr-only" role="status" aria-live="polite" data-wr-status></p>
    <script type="application/json" id="wr-data">${Ae}<\/script>
  </div>`}var Ie={pause:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M8 5v14"/><path d="M16 5v14"/></svg>',play:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7 5l12 7-12 7V5Z"/></svg>'};function nt(o){if(!o)return{destroy(){}};let i=[...o.querySelectorAll("[data-wr-slide]")];if(!i.length){let e=s=>{s.key==="Escape"&&(s.preventDefault(),location.hash="#/dashboard")};return document.addEventListener("keydown",e),{destroy(){document.removeEventListener("keydown",e)}}}let b=o,p=o.querySelector("[data-wr-stage]")||o,h=[...o.querySelectorAll(".wr-seg")],$=o.querySelector("[data-wr-toggle]"),_=$?$.querySelector(".wr-toggle-icon"):null,G=$?$.querySelector(".wr-toggle-label"):null,V=o.querySelector("[data-wr-count]"),K=o.querySelector("[data-wr-prev]"),pe=o.querySelector("[data-wr-next]"),ge=o.querySelector("[data-wr-hold]"),ye=o.querySelector("[data-wr-status]"),ve=o.querySelector("#wr-data"),fe=null;try{fe=ve?JSON.parse(ve.textContent||"null"):null}catch{fe=null}let M=null,S=!1;try{M=window.matchMedia("(prefers-reduced-motion: reduce)"),S=!!M.matches}catch{M=null,S=!1}let c=-1,w=S,f=!1,C=!1,y=!1,W=typeof document<"u"?!!document.hidden:!1,E=0,F=0,ne=0,P=!1,Z=[],L=0,m=null,Q=0,k=i.map(e=>{let s=e.dataset.wrKind;return s==="open"?6e3:s==="guess"?9e3:s==="close"?0:8e3});function Y(e,s=3){if(typeof e!="number"||!Number.isFinite(e)||e===0)return"0";let t=Math.abs(e),a=Math.floor(Math.log10(t)),r=Math.max(0,Math.min(12,s-1-a));return Number(e.toFixed(r)).toLocaleString("en-US",{maximumFractionDigits:r,minimumFractionDigits:0})}function we(e,s){if(!Number.isFinite(e))return String(e);if(s==="tokens"){let t=Math.abs(e);return t>=1e9?`${Y(e/1e9,3)}B`:t>=1e6?`${Y(e/1e6,3)}M`:t>=1e4?`${Y(e/1e3,3)}K`:Math.round(e).toLocaleString("en-US")}if(s==="sig")return Y(e,3);if(s==="eq"){let t=Math.abs(e);return t>=100?Math.round(e).toLocaleString("en-US"):t>=10?Number(e.toFixed(1)).toLocaleString("en-US"):Number(e.toFixed(2)).toLocaleString("en-US")}return s==="usd"?e.toLocaleString("en-US",{style:"currency",currency:"USD",maximumFractionDigits:2}):Math.round(e).toLocaleString("en-US")}function z(){Z.forEach(e=>cancelAnimationFrame(e)),Z=[]}function B(e){z();let s=[...e.querySelectorAll("[data-count]")];for(let t of s){t.dataset.wrFinal==null&&(t.dataset.wrFinal=t.textContent);let a=t.dataset.wrFinal;if(S){t.textContent=a;continue}let r=parseFloat(t.dataset.count);if(!Number.isFinite(r)){t.textContent=a;continue}let n=t.dataset.fmt||"int";t.textContent=we(0,n);let d=1100,g=0,u=0,D=v=>{if(P)return;u||(u=v);let q=Math.min(80,v-u);u=v,!y&&!document.hidden&&(g+=q);let me=Math.min(1,g/d),xe=1-Math.pow(1-me,3);if(me<1){t.textContent=we(r*xe,n);let Me=requestAnimationFrame(D);Z.push(Me)}else t.textContent=a};Z.push(requestAnimationFrame(D))}}function O(){let e=i.length,s=c>=0&&i[c]?i[c].dataset.wrKind:"",t=c>=0&&k[c]||8e3,a=0;c===e-1?a=1:C?a=0:S?a=1:a=Math.max(0,Math.min(1,E/t)),h.forEach((r,n)=>{let d=r.querySelector(".wr-seg-fill"),g=n<c?1:n===c?a:0;d&&(d.style.transform=`scaleX(${g.toFixed(4)})`),r.classList.toggle("is-current",n===c),n===c?r.setAttribute("aria-current","step"):r.removeAttribute("aria-current")}),V&&(V.textContent=`${c+1} / ${e}`),b.dataset.wrActive=s}function H(){if(b.classList.toggle("is-holding",y),!!$){if(S)$.disabled=!0,$.setAttribute("aria-pressed","true"),$.setAttribute("aria-label","Autoplay off because reduced motion is on"),G&&(G.textContent="Autoplay off"),_&&(_.innerHTML=Ie.pause);else{$.disabled=!1;let e=!w&&!f;$.setAttribute("aria-pressed",e?"false":"true"),$.setAttribute("aria-label",e?"Pause autoplay":f?"Play again from the start":"Play autoplay"),G&&(G.textContent=e?"Pause":"Play"),_&&(_.innerHTML=e?Ie.pause:Ie.play)}K&&(K.disabled=c<=0),pe&&(pe.disabled=c>=i.length-1)}}function x(e){ye&&(ye.textContent="",setTimeout(()=>{P||(ye.textContent=e)},60))}function J(e){e&&e.classList.remove("is-active","is-pre","is-leaving-next","is-leaving-prev","is-reset-below")}function R(e,s,t=!1){if(e<0||(e>=i.length&&(e=i.length-1),!t&&e===c))return;let a=c,r=a>=0?i[a]:null,n=i[e];if(!n)return;let d=s??(e>a?1:-1);if(r&&r!==n){r.classList.remove("is-active","is-pre","is-reset-below"),r.classList.add(d>=0?"is-leaving-next":"is-leaving-prev");let u=r._wrLeaveTimer;u&&clearTimeout(u),r._wrLeaveTimer=setTimeout(()=>{r.classList.contains("is-active")||r.classList.remove("is-leaving-next","is-leaving-prev")},S?260:760)}i.forEach((u,D)=>{u===r||u===n||J(u)}),t?(J(n),n.classList.add("is-active")):d>=0?(J(n),n.classList.add("is-reset-below"),n.offsetWidth,n.classList.remove("is-reset-below"),n.classList.add("is-active")):(J(n),n.classList.add("is-pre"),n.offsetWidth,n.classList.remove("is-pre"),n.classList.add("is-active")),c=e,E=0;let g=n.dataset.wrDone==="true";C=n.dataset.wrWait==="true"&&!g&&!S,f=c===i.length-1,f&&(E=k[c]||8e3),b.classList.toggle("is-waiting",!!C),z(),B(n),O(),H(),x(`Slide ${c+1} of ${i.length}: ${n.dataset.wrTitle||n.getAttribute("aria-label")||""}`)}function ie(){c>=i.length-1||R(c+1,1)}function j(){c<=0||R(c-1,-1)}function be(){if(!S){if(f){he();return}w=!w,F=0,H(),x(w?"Autoplay paused.":"Autoplay playing.")}}function Ae(e){let s=e.classList.toggle("is-flipped");e.setAttribute("aria-pressed",s?"true":"false");let t=e.querySelector(".wr-flip-front"),a=e.querySelector(".wr-flip-back");t&&t.setAttribute("aria-hidden",s?"true":"false"),a&&a.setAttribute("aria-hidden",s?"false":"true");let r=e.dataset.wrLabelFront||"Water card. Showing bottles. Flip for range and source.",n=e.dataset.wrLabelBack||"Water card. Showing range and source. Flip for bottles.";e.setAttribute("aria-label",s?n:r);let d=e.closest("[data-wr-slide]");d&&(d.dataset.wrDone="true",d===i[c]&&(C=!1,E=0,b.classList.remove("is-waiting"),O(),H(),S||x(s?"Card flipped to range and source.":"Card flipped back to bottles.")))}function X(e){let s=e.closest("[data-wr-slide]");if(!s||s.dataset.wrDone==="true")return;let t=[...s.querySelectorAll("[data-wr-guess]")],a=t.find(q=>q.dataset.wrCorrect==="true"),r=s.dataset.wrTie==="true",n=s.dataset.wrAnswerLabel||"",d=s.dataset.wrAnswerDetail||"";t.forEach(q=>{q.disabled=!0,q.setAttribute("aria-pressed",q===e?"true":"false"),r||q===a?q.classList.add("is-correct"):q===e&&q.classList.add("is-wrong")});let g=!r&&e===a,u=s.querySelector("[data-wr-guess-result]"),D=s.querySelector("[data-wr-guess-detail]");u&&(u.textContent=r?`It was a tie. ${n}.`:g?`You got it. ${n}.`:`Good guess. The answer was ${n}.`),D&&(D.textContent=d);let v=s.querySelector("[data-wr-reveal]");v&&(v.hidden=!1),s.classList.add("is-revealed"),s.dataset.wrDone="true",s===i[c]&&(C=!1,E=0,b.classList.remove("is-waiting"),O(),H())}function T(e,s,t,a,r,n,d,g){let u=n,D=()=>{e.font=`${g} ${u}px Inter, system-ui, -apple-system, "Segoe UI", sans-serif`};for(D();u>d&&e.measureText(s).width>r;)u-=1,D();let v=s;if(e.measureText(v).width>r){for(;v.length>1&&e.measureText(`${v}...`).width>r;)v=v.slice(0,-1);v=`${v.trimEnd()}...`}e.fillText(v,t,a)}function $e(e,s,t,a){let r="#3AE374",n="#A6FAC2",d="#E8EAED",g="#9BA1A8",u="#2B3036";e.fillStyle="#08090A",e.fillRect(0,0,t,a),e.textBaseline="alphabetic",e.fillStyle=r,e.fillRect(72,68,26,26),e.fillStyle=d,e.font='600 36px Inter, system-ui, -apple-system, "Segoe UI", sans-serif',e.fillText("Kleen",114,92),e.font='400 24px "Instrument Serif", Georgia, "Times New Roman", serif',e.fillStyle=g,e.textAlign="right",e.fillText("WRAPPED",1008,90),e.textAlign="left",e.fillStyle=u,e.fillRect(72,140,936,2),e.fillStyle=r,e.font='400 188px "Instrument Serif", Georgia, "Times New Roman", serif',e.fillText(String(s&&s.year?s.year:""),64,338),e.fillStyle=d,e.font="600 44px Inter, system-ui, sans-serif",e.fillText("Your year in AI use.",72,424),e.fillStyle=g,e.font="400 26px Inter, system-ui, sans-serif",e.fillText("Real numbers from saved results in this browser.",72,470);let D=s&&Array.isArray(s.stats)?s.stats.slice(0,6):[],v=560,q=170;D.forEach((me,xe)=>{let Me=xe%2,Ve=Math.floor(xe/2),De=72+Me*486,Ne=v+Ve*q;e.fillStyle=g,e.font='400 20px "Instrument Serif", Georgia, "Times New Roman", serif',e.fillText(String(me.k||"").toUpperCase(),De,Ne),e.fillStyle=d,T(e,String(me.v||""),De,Ne+66,440,46,22,600),e.fillStyle="#1C2024",e.fillRect(De,Ne+96,440,1)}),e.fillStyle=u,e.fillRect(72,1200,936,2),e.fillStyle=n,e.font="500 26px Inter, system-ui, sans-serif",e.fillText(s&&s.plan?`${s.plan} plan`:"",72,1258),e.fillStyle=g,e.font="400 22px Inter, system-ui, sans-serif",e.textAlign="right",e.fillText("Saved in this browser",1008,1258),e.textAlign="left",e.fillStyle=r,e.fillRect(72,1300,60,6)}function ke(){let e=o.querySelector("[data-wr-share-status]"),s=fe||{year:"",plan:"",stats:[]},t;try{t=document.createElement("canvas"),t.width=1080,t.height=1350}catch{e&&(e.textContent="Could not make the PNG in this browser.");return}let a=t.getContext("2d");if(!a){e&&(e.textContent="Could not make the PNG in this browser.");return}try{$e(a,s,t.width,t.height)}catch{e&&(e.textContent="Could not make the PNG in this browser.");return}let r=`kleen-wrapped-${s.year||"2026"}.png`,n=(d,g)=>{let u=document.createElement("a");u.href=d,u.download=r,u.style.display="none",document.body.appendChild(u),u.click(),u.remove(),g&&setTimeout(()=>{try{URL.revokeObjectURL(d)}catch{}},2e3),e&&(e.textContent=`Saved ${r}.`),x(`Share card saved as ${r}.`)};t.toBlob?t.toBlob(d=>{if(!d){e&&(e.textContent="Could not make the PNG in this browser.");return}n(URL.createObjectURL(d),!0)},"image/png"):n(t.toDataURL("image/png"),!1)}function Ce(){i.forEach(e=>{delete e.dataset.wrDone,e.classList.remove("is-revealed"),e.querySelectorAll("[data-wr-guess]").forEach(n=>{n.disabled=!1,n.classList.remove("is-correct","is-wrong"),n.removeAttribute("aria-pressed")});let s=e.querySelector("[data-wr-reveal]");s&&(s.hidden=!0);let t=e.querySelector("[data-wr-guess-result]");t&&(t.textContent="");let a=e.querySelector("[data-wr-guess-detail]");a&&(a.textContent="");let r=e.querySelector("[data-wr-flip]");if(r){r.classList.remove("is-flipped"),r.setAttribute("aria-pressed","false");let n=r.querySelector(".wr-flip-front"),d=r.querySelector(".wr-flip-back");n&&n.setAttribute("aria-hidden","false"),d&&d.setAttribute("aria-hidden","true"),r.dataset.wrLabelFront&&r.setAttribute("aria-label",r.dataset.wrLabelFront)}})}function he(){Ce();let e=o.querySelector("[data-wr-share-status]");e&&(e.textContent=""),w=S,f=!1,C=!1,E=0,F=0,b.classList.remove("is-waiting"),c===0?(z(),B(i[0]),O(),H(),x(`Slide 1 of ${i.length} again.`)):R(0,1)}function Te(e){if(P)return;let s=e.target instanceof Element?e.target:null;if(!s)return;if(s.closest("[data-wr-prev]")){e.preventDefault(),j();return}if(s.closest("[data-wr-next]")){e.preventDefault(),ie();return}if(s.closest("[data-wr-toggle]")){e.preventDefault(),be();return}if(s.closest("[data-wr-replay]")){e.preventDefault(),he();return}if(s.closest("[data-wr-download]")){e.preventDefault(),ke();return}let g=s.closest("[data-wr-goto]");if(g){e.preventDefault();let v=parseInt(g.dataset.wrGoto,10);Number.isFinite(v)&&R(v,v>=c?1:-1);return}let u=s.closest("[data-wr-flip]");if(u){e.preventDefault(),Ae(u);return}let D=s.closest("[data-wr-guess]");if(D){e.preventDefault(),X(D);return}s.closest('a, button, input, select, textarea, [role="button"]')||performance.now()<Q||p.contains(s)&&ie()}function le(e){if(P||e.altKey||e.ctrlKey||e.metaKey)return;let s=e.target instanceof Element?e.target:null;if(s&&s.closest('input, textarea, select, [contenteditable="true"]'))return;let t=s&&s.closest("button, a");(e.key===" "||e.key==="Enter")&&t||(e.key==="ArrowRight"||e.key==="ArrowDown"||e.key==="PageDown"?(e.preventDefault(),ie()):e.key==="ArrowLeft"||e.key==="ArrowUp"||e.key==="PageUp"?(e.preventDefault(),j()):e.key===" "?(e.preventDefault(),be()):e.key==="Home"?(e.preventDefault(),R(0,-1)):e.key==="End"?(e.preventDefault(),R(i.length-1,1)):e.key==="Escape"&&(e.preventDefault(),location.hash="#/dashboard"))}function U(e){if(P||e.pointerType==="mouse"&&e.button!==0)return;let s=e.target instanceof Element?e.target:null;if(s&&!s.closest('button, a, input, select, textarea, [role="button"], [data-wr-flip]')&&!m){m={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now(),moved:!1,held:!1},y=!0,F=0,L=setTimeout(()=>{m&&(m.held=!0,b.classList.add("is-holding"),ge&&(ge.textContent="Paused. Release to continue."))},240);try{p.setPointerCapture&&p.setPointerCapture(e.pointerId)}catch{}}}function ee(e){if(!m)return;let s=m;if(m=null,L&&(clearTimeout(L),L=0),y=!1,b.classList.remove("is-holding"),F=0,!e)return;let t=(s._lastX!=null?s._lastX:s.x)-s.x,a=(s._lastY!=null?s._lastY:s.y)-s.y,r=performance.now()-s.t;if(s.moved){Q=performance.now()+400,Math.abs(a)>=40&&Math.abs(a)>=Math.abs(t)&&(a<0?ie():j());return}(s.held||r>=380)&&(Q=performance.now()+400)}function te(e){if(!m||e.pointerId!==m.id)return;let s=Math.abs(e.clientY-m.y),t=Math.abs(e.clientX-m.x);m._lastX=e.clientX,m._lastY=e.clientY,(s>10||t>10)&&(m.moved=!0),m.moved&&L&&(clearTimeout(L),L=0,b.classList.remove("is-holding"))}function se(e){!m||e.pointerId!==m.id||(m._lastX=e.clientX,m._lastY=e.clientY,ee(!0))}function ae(e){!m||e.pointerId!==m.id||ee(!1)}function Se(){W=!!document.hidden,W&&(y=!1,L&&(clearTimeout(L),L=0),b.classList.remove("is-holding")),F=0}function oe(e){if(S=!!e.matches,w=S,C=!1,b.classList.remove("is-waiting"),F=0,i.forEach(s=>{S&&s.querySelectorAll("[data-count]").forEach(t=>{t.dataset.wrFinal!=null&&(t.textContent=t.dataset.wrFinal)})}),i[c]){z(),B(i[c]);let s=i[c].dataset.wrDone==="true";C=i[c].dataset.wrWait==="true"&&!s&&!S,b.classList.toggle("is-waiting",!!C)}O(),H()}function Le(e){if(P)return;F||(F=e);let s=Math.max(0,Math.min(100,e-F));if(F=e,c>=0){if(!S&&!w&&!y&&!W&&!f&&!C){E+=s;let a=k[c]||8e3;E>=a&&(E=a,R(c+1,1))}O()}ne=requestAnimationFrame(Le)}if(o.addEventListener("click",Te),document.addEventListener("keydown",le),document.addEventListener("visibilitychange",Se),p.addEventListener("pointerdown",U),p.addEventListener("pointermove",te),p.addEventListener("pointerup",se),p.addEventListener("pointercancel",ae),M&&(M.addEventListener?M.addEventListener("change",oe):M.addListener&&M.addListener(oe)),R(0,1,!0),F=0,ne=requestAnimationFrame(Le),document.activeElement===document.body||document.activeElement===document.getElementById("main"))try{o.focus({preventScroll:!0})}catch{}return{destroy(){P||(P=!0,cancelAnimationFrame(ne),z(),L&&clearTimeout(L),o.removeEventListener("click",Te),document.removeEventListener("keydown",le),document.removeEventListener("visibilitychange",Se),p.removeEventListener("pointerdown",U),p.removeEventListener("pointermove",te),p.removeEventListener("pointerup",se),p.removeEventListener("pointercancel",ae),M&&(M.removeEventListener?M.removeEventListener("change",oe):M.removeListener&&M.removeListener(oe)),i.forEach(e=>{e._wrLeaveTimer&&clearTimeout(e._wrLeaveTimer)}),document.body.classList.remove("wr-open"))}}}export{nt as initWrapped,rt as viewWrapped};
