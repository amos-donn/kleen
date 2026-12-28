import{b as Ge}from"./chunk.A4JP2QCI.js";import{a as Ue,c as _e,h as Ye,j as Ke,k as Te,l as He}from"./chunk.FFNNBF76.js";import{K as Be,t as Oe}from"./chunk.DV4SMNEC.js";import{e as We,g as he}from"./chunk.C2MQRZBB.js";import{a as o,b as Se,d as De,g as ee,h as _,i as de,j as Re}from"./chunk.7UU5SSWB.js";import{a as Pe}from"./chunk.RRHUPC23.js";var je=["January","February","March","April","May","June","July","August","September","October","November","December"];function y(i){return Number.isFinite(i)?i>=100?Math.round(i).toLocaleString("en-US"):i>=10?Number(i.toFixed(1)).toLocaleString("en-US"):Number(i.toFixed(2)).toLocaleString("en-US"):"n/a"}function L(i){return Se(i,3)}function Je(i){let n=i&&(i.day||(i.savedAt?String(i.savedAt).slice(0,10):""));return/^\d{4}-\d{2}-\d{2}$/.test(n)?n:""}function Fe(i){let n=/^(\d{4})-(\d{2})-(\d{2})$/.exec(i||"");return n?`${Number(n[3])} ${je[Number(n[2])-1]||n[2]}`:"n/a"}function ne(i){let n=/^(\d{4})-(\d{2})-(\d{2})$/.exec(i||"");return n?`${Number(n[3])} ${je[Number(n[2])-1]||n[2]} ${n[1]}`:"n/a"}function ze(i,n){let[$,v,b]=i.split("-").map(Number),[M,H,X]=n.split("-").map(Number);return Math.round((Date.UTC(M,H-1,X)-Date.UTC($,v-1,b))/864e5)}function Qe(){let i="";for(let n=0;n<3;n++)for(let $=0;$<8;$++){let v=32+$*56,b=26+n*68;i+=`<rect class="wr-dc-rack" x="${v}" y="${b}" width="36" height="48" rx="4"></rect>`,i+=`<rect class="wr-dc-led" x="${v+8}" y="${b+12}" width="20" height="3" rx="1.5"></rect>`,i+=`<rect class="wr-dc-led" x="${v+8}" y="${b+23}" width="20" height="3" rx="1.5"></rect>`}return`<svg class="wr-map-svg" viewBox="0 0 500 250" aria-hidden="true" focusable="false">
    <g>${i}</g>
    <circle class="wr-dc-cut" cx="250" cy="112" r="64"></circle>
    <circle class="wr-dc-ring" cx="250" cy="112" r="62"></circle>
    <circle class="wr-dc-ring wr-dc-ring2" cx="250" cy="112" r="82"></circle>
    <path class="wr-dc-pin" d="M250 68c-17 0-31 13-31 30 0 23 31 50 31 50s31-27 31-50c0-17-14-30-31-30z"></path>
    <circle class="wr-dc-pin-dot" cx="250" cy="98" r="9"></circle>
  </svg>`}function Ze(i){let n=Math.max(0,Math.min(1,i)),$=16-n*12,v=n*12;return`<svg class="wr-bottle" viewBox="0 0 12 34" aria-hidden="true" focusable="false">
    <rect class="wr-bottle-fill" x="3" y="${$.toFixed(2)}" width="6" height="${Math.max(0,v).toFixed(2)}" rx="1.5"></rect>
    <rect class="wr-bottle-outline" x="4.5" y="1.5" width="3" height="3" rx="0.8"></rect>
    <path class="wr-bottle-outline" d="M4.5 4.5h3c.6 0 1 .4 1 1v1.2c1.4.9 2 2.4 2 4.3v17c0 1.5-.8 2.5-2.2 2.5H3.7c-1.4 0-2.2-1-2.2-2.5v-17c0-1.9.6-3.4 2-4.3V5.5c0-.6.4-1 1-1Z"></path>
  </svg>`}function et(i=""){return i}function lt(i,n,$){let v=Oe(n),b=String($||new Date().getFullYear()),M=Ue(),H=Be(n,M),X=Ke(H,b),z=_e(X),G='viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"',ce=`<svg ${G}><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg>`,me=`<svg ${G}><path d="M8 5v14"/><path d="M16 5v14"/></svg>`,ve=`<svg ${G}><path d="M7 5l12 7-12 7V5Z"/></svg>`,ge=`<svg ${G}><path d="m6 15 6-6 6 6"/></svg>`,ue=`<svg ${G}><path d="m6 9 6 6 6-6"/></svg>`,N=`<svg ${G}><path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/></svg>`,F=`<svg ${G}><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>`;if(X.length===0)return`<div class="wr-deck wr-deck-empty" role="dialog" aria-modal="true" aria-label="Kleen Wrapped ${o(b)}" tabindex="-1">
      <header class="wr-top">
        <nav class="wr-back-nav" aria-label="Wrapped">
          <a class="wr-back" href="#/dashboard" aria-label="Back to Dashboard">${ce}<span>Back</span></a>
        </nav>
      </header>
      <div class="wr-slide-inner wr-empty">
        <div class="wr-open-grid">
          <div class="wr-open-lead">
            <p class="wr-kicker">Kleen Wrapped</p>
            <h1 class="wr-title"><span class="wr-empty-year">${o(b)}</span></h1>
          </div>
          <div class="wr-open-aside">
            <p class="wr-lead">No saved results in ${o(b)} yet.</p>
            <div class="wr-hair" aria-hidden="true"></div>
            <a class="wr-btn wr-btn-primary" href="#/">Run your first calculation</a>
          </div>
        </div>
      </div>
    </div>`;let u=Ye(z),h=u.totals,d=He(h),q=h.count===1?"result":"results",k=u.models[0]||null,D=u.regions[0]||null,C=h.tokens.total,I=h.tokens.in,ie=h.tokens.out,J=C>0?I/C:0,pe=C>0?ie/C:0,S={low:h.energy.low*1e3,mid:h.energy.mid*1e3,high:h.energy.high*1e3},g=new Map;for(let l of z){let p=Je(l);if(!p)continue;let E=g.get(p);E||(E={key:p,count:0,energy:0},g.set(p,E)),E.count+=1,E.energy+=l.energy&&typeof l.energy.mid=="number"&&Number.isFinite(l.energy.mid)?l.energy.mid:0}let te=[...g.values()],x=te.map(l=>l.key).sort(),j=x.length,we=x[0]||"",se=x[x.length-1]||"",K=te.slice().sort((l,p)=>p.energy-l.energy||p.count-l.count||p.key.localeCompare(l.key))[0]||null,O=te.slice().sort((l,p)=>p.energy-l.energy||p.count-l.count||p.key.localeCompare(l.key)).slice(0,5),V=Math.max(...O.map(l=>l.energy),0),A={len:0,start:"",end:""};if(x.length){let l=x[0],p=1,E={len:1,start:x[0],end:x[0]};for(let P=1;P<x.length;P++)ze(x[P-1],x[P])===1?p+=1:(p>E.len&&(E={len:p,start:l,end:x[P-1]}),l=x[P],p=1);p>E.len&&(E={len:p,start:l,end:x[x.length-1]}),A=E}let ae=0,B=0;for(let l of z){let p=l.result&&l.result.totals&&l.result.totals.spend;p&&typeof p.value=="number"&&Number.isFinite(p.value)&&(ae+=p.value,B+=1)}let le=B>0,Q=[{k:"Saved results",v:_(h.count)},{k:"Tokens",v:ee(C)},{k:"Energy",v:`${L(S.mid)} Wh`},{k:"Water",v:`${y(d.bottles.mid)} bottles`},{k:"CO2",v:`${y(d.miles.mid)} miles`}];k?Q.push({k:"Top model",v:he(k.model)}):K&&Q.push({k:"Busiest day",v:Fe(K.key)});let ye={year:b,plan:v.name,stats:Q},Le=JSON.stringify(ye).replace(/</g,"\\u003c"),be=z.length===1,Z=[],T=(l,p,E,P={})=>{Z.push({kind:l,title:p,wait:!!P.wait,extra:et(P.extra||""),inner:E})};if(T("open",`Kleen Wrapped ${b}`,`
    <div class="wr-open-grid">
      <div class="wr-open-lead">
        <p class="wr-kicker wr-anim" style="--d:.05s">Kleen Wrapped</p>
        <h1 class="wr-title wr-anim" style="--d:.12s"><span class="wr-year">${o(b)}</span></h1>
      </div>
      <div class="wr-open-aside">
        <p class="wr-lead wr-anim" style="--d:.2s">${be?`One saved result in ${o(b)}.`:`Your year in AI use, from ${_(h.count)} saved ${q}.`}</p>
        <div class="wr-hair" aria-hidden="true" style="--d:.28s"></div>
        <button type="button" class="wr-btn wr-btn-primary wr-start wr-anim" style="--d:.42s" data-wr-next>Start</button>
      </div>
    </div>
  `),be)T("summary","One saved result",`
      <div class="wr-head">
        <p class="wr-kicker">Saved result</p>
        <h2 class="wr-h2">One saved result.</h2>
      </div>
      <div class="wr-body wr-model-body">
        <div class="wr-anchor">
          <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green">${ee(C)}</span><span class="wr-unit">tokens</span></div>
          <p class="wr-range">${we?`Saved ${o(ne(we))}`:"Saved in "+o(b)}${k?` · ${o(he(k.model))}`:""}${D?` · ${o(D.name)}`:""}</p>
          <p class="wr-lead">${L(S.mid)} Wh · ${y(d.bottles.mid)} bottles · ${y(d.miles.mid)} miles.</p>
        </div>
        <div class="wr-model-side wr-anim" style="--d:.16s">
          <div class="wr-mini"><span class="wr-mini-label">Energy</span><span class="wr-mini-val">${L(S.mid)} Wh</span><span class="wr-mini-note">Range ${L(S.low)} to ${L(S.high)} Wh</span></div>
          <div class="wr-hair" aria-hidden="true"></div>
          <div class="wr-mini"><span class="wr-mini-label">Water</span><span class="wr-mini-val">${y(d.bottles.mid)} bottles</span></div>
          <div class="wr-hair" aria-hidden="true"></div>
          <div class="wr-mini"><span class="wr-mini-label">CO2</span><span class="wr-mini-val">${y(d.miles.mid)} miles</span></div>
        </div>
      </div>
    `);else{let l=function(s,a){return!(a>0)||!Number.isFinite(s)?0:Math.max(0,Math.min(100,s/a*100)).toFixed(2)*1};T("count","Saved calculations and requests",`
    <div class="wr-head">
      <p class="wr-kicker">Calculations</p>
      <h2 class="wr-h2">The year in saved results.</h2>
    </div>
    <div class="wr-body wr-count-body">
      <div class="wr-anchor">
        <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green" data-count="${h.count}" data-fmt="int">${_(h.count)}</span><span class="wr-unit">${q}</span></div>
        <p class="wr-range">${we?`Saved between ${o(ne(we))} and ${o(ne(se))}`:"No dated results"}</p>
        <p class="wr-lead wr-anim" style="--d:.12s">Each saved period counts once.</p>
      </div>
      <div class="wr-count-side wr-anim" style="--d:.18s">
        <div class="wr-mini">
          <span class="wr-mini-label">Measured requests</span>
          ${h.requests!=null?`<span class="wr-mini-val" data-count="${h.requests}" data-fmt="int">${_(h.requests)}</span>`:'<span class="wr-mini-val wr-muted">Not recorded</span>'}
        </div>
        <div class="wr-hair" aria-hidden="true"></div>
        <div class="wr-mini">
          <span class="wr-mini-label">Active days</span>
          <span class="wr-mini-val">${j}</span>
          <span class="wr-mini-note">${j===1?"One day with a saved result.":"Days with at least one saved result."}</span>
        </div>
      </div>
    </div>
  `),T("tokens","Tokens",`
    <div class="wr-head">
      <p class="wr-kicker">Tokens</p>
      <h2 class="wr-h2">Tokens you counted.</h2>
    </div>
    <div class="wr-body wr-tokens-body">
      <div class="wr-anchor">
        <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big" data-count="${C}" data-fmt="tokens">${ee(C)}</span><span class="wr-unit">tokens</span></div>
        <p class="wr-lead wr-anim" style="--d:.12s">Input and output tokens across ${_(h.count)} saved ${q}.</p>
      </div>
      <div class="wr-support wr-split">
        <div class="wr-split-row"><span class="wr-split-label">Input <strong>${ee(I)}</strong></span><span>${de(J,0)}</span></div>
        <div class="wr-bar-track"><span class="wr-split-fill" style="--p:${(J*100).toFixed(2)};--d:.15s"></span></div>
        <div class="wr-split-row"><span class="wr-split-label">Output <strong>${ee(ie)}</strong></span><span>${de(pe,0)}</span></div>
        <div class="wr-bar-track"><span class="wr-split-fill is-out" style="--p:${(pe*100).toFixed(2)};--d:.25s"></span></div>
      </div>
    </div>
  `),T("energy","Energy in Wh and bulb hours",`
    <div class="wr-head">
      <p class="wr-kicker">Energy</p>
      <h2 class="wr-h2">Energy, in watt hours.</h2>
    </div>
    <div class="wr-body wr-energy-grid">
      <div class="wr-anchor wr-energy-main">
        <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green" data-count="${S.mid}" data-fmt="sig">${L(S.mid)}</span><span class="wr-unit">Wh</span></div>
        <p class="wr-range">Range ${L(S.low)} to ${L(S.high)} Wh</p>
        <p class="wr-lead">About <strong>${y(d.bulb.mid)} hours</strong> of an 8 W LED bulb. Bulb range ${y(d.bulb.low)} to ${y(d.bulb.high)} hours.</p>
      </div>
      <div class="wr-ring-wrap wr-anim" style="--d:.16s">
        <svg class="wr-ring" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
          <circle class="wr-ring-track" cx="60" cy="60" r="50"></circle>
          <circle class="wr-ring-fill" cx="60" cy="60" r="50"></circle>
        </svg>
        <div class="wr-ring-center"><span data-count="${d.bulb.mid}" data-fmt="eq">${y(d.bulb.mid)}</span><span>bulb hours</span></div>
      </div>
    </div>
  `);let p=Math.min(14,Math.max(0,Math.ceil(d.bottles.mid))),E="";for(let s=0;s<p;s++){let a=1;s===p-1&&d.bottles.mid<=14&&(a=Math.max(.08,Math.min(1,d.bottles.mid-s))),E+=`<span class="wr-bottle-pop" style="--i:${s}">${Ze(a)}</span>`}let P=d.bottles.mid<=0?"No water recorded in these results.":d.bottles.mid>14?`Showing 14 of ${y(d.bottles.mid)} bottles.`:"Each icon is one 500 mL bottle.",fe="Water use in 500 mL bottles. Flip for range.";T("water","Water in 500 mL bottles",`
    <div class="wr-head">
      <p class="wr-kicker">Water</p>
      <h2 class="wr-h2">Water, in 500 mL bottles.</h2>
    </div>
    <div class="wr-body wr-water-body">
      <div class="wr-flip-wrap">
        <button type="button" class="wr-flip" data-wr-flip aria-pressed="false" aria-label="${o(fe)}" data-wr-label-front="${o(fe)}" data-wr-label-back="${o("Water range. Flip for bottles.")}">
          <span class="wr-flip-inner">
            <span class="wr-flip-face wr-flip-front">
              <span class="wr-flip-kicker">500 mL bottles</span>
              <span class="wr-flip-big" data-count="${d.bottles.mid}" data-fmt="eq">${y(d.bottles.mid)}</span>
              <span class="wr-bottles" aria-hidden="true">${E}</span>
              <span class="wr-flip-caption">${o(P)}</span>
              <span class="wr-flip-cue">Tap to flip</span>
            </span>
            <span class="wr-flip-face wr-flip-back" aria-hidden="true">
              <span class="wr-flip-kicker">Range</span>
              <span class="wr-flip-range">${y(d.bottles.low)} to ${y(d.bottles.high)} bottles</span>
              <span class="wr-flip-detail">Water total: ${Se(h.water.mid,3)} L. Range ${o(De(h.water,"water").range)}.</span>
              <span class="wr-flip-detail">Bottle size: ${Te.bottleMl} mL.</span>
              <span class="wr-flip-cue">Tap to flip back</span>
            </span>
          </span>
        </button>
      </div>
      <div class="wr-water-side">
        <p class="wr-range">Range ${y(d.bottles.low)} to ${y(d.bottles.high)} bottles</p>
        <p class="wr-lead">Water total: ${Se(h.water.mid,3)} L. Range ${o(De(h.water,"water").range)}.</p>
        <p class="wr-sub">Bottle size: ${Te.bottleMl} mL. Flip between bottles and range.</p>
      </div>
    </div>
  `,{wait:!0}),T("co2","CO2 in 2026 Honda Pilot miles",`
    <div class="wr-head">
      <p class="wr-kicker">CO2</p>
      <h2 class="wr-h2">The same CO2 as driving miles.</h2>
    </div>
    <div class="wr-body wr-co2-body">
      <div class="wr-anchor">
        <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big" data-count="${d.miles.mid}" data-fmt="eq">${y(d.miles.mid)}</span><span class="wr-unit">miles</span></div>
        <p class="wr-range">Range ${y(d.miles.low)} to ${y(d.miles.high)} miles</p>
        <p class="wr-lead wr-anim" style="--d:.12s">In a 2026 Honda Pilot.</p>
      </div>
      <div class="wr-co2-side wr-anim" style="--d:.18s">
        <div class="wr-trip-head">
          <span class="wr-mini-label">One car trip</span>
          <span class="wr-trip-car">2026 Honda Pilot</span>
        </div>
        <div class="wr-trip-read" aria-hidden="true"><span class="wr-trip-num">${y(d.miles.mid)}</span><span class="wr-trip-unit">miles</span></div>
        <div class="wr-trip-road" role="img" aria-label="Road distance scale from 0 to ${y(d.miles.high)} miles. ${y(d.miles.mid)} miles marked, range ${y(d.miles.low)} to ${y(d.miles.high)} miles.">
          <span class="wr-trip-lane is-top" aria-hidden="true"></span>
          <span class="wr-trip-lane is-mid" aria-hidden="true"></span>
          <span class="wr-trip-lane is-bot" aria-hidden="true"></span>
          <span class="wr-trip-run" style="--p:${l(d.miles.mid,d.miles.high)}%" aria-hidden="true"></span>
          <span class="wr-trip-tick is-low" style="--p:${l(d.miles.low,d.miles.high)}%" aria-hidden="true"></span>
          <span class="wr-trip-tick is-high" style="--p:100%" aria-hidden="true"></span>
          <span class="wr-trip-pin" style="--p:${l(d.miles.mid,d.miles.high)}%" aria-hidden="true"><span class="wr-trip-pin-head"></span><span class="wr-trip-pin-stem"></span></span>
        </div>
        <div class="wr-trip-foot">
          <span>0</span>
          <span>${y(d.miles.high)} mi</span>
        </div>
      </div>
    </div>
  `),T("cost","Cost",`
    <div class="wr-head">
      <p class="wr-kicker">Spend</p>
      <h2 class="wr-h2">What it cost.</h2>
    </div>
    ${le?`<div class="wr-body wr-cost-body">
           <div class="wr-anchor">
             <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green" data-count="${ae}" data-fmt="usd">${Re(ae)}</span></div>
             <p class="wr-lead wr-anim" style="--d:.12s">Measured spend across ${_(B)} saved ${B===1?"result":"results"}.</p>
           </div>
         </div>`:`<div class="wr-body wr-cost-body">
           <div class="wr-anchor wr-cost-empty wr-anim" style="--d:.06s">
             <p class="wr-empty-big">No spend recorded in these saved results.</p>
             <div class="wr-hair" aria-hidden="true"></div>
             <p class="wr-lead">Spend appears here when a saved result includes measured spend.</p>
             <a class="wr-btn wr-btn-secondary" href="#/">Run a calculation</a>
           </div>
         </div>`}
  `);let oe="",U=[],re="",e=!1;if(u.models.length>=2)U=u.models.slice(0,3).map((a,c)=>({id:`m${c}`,label:he(a.model),sub:We(a.provider),correct:c===0})),re="m0",oe="Which model used the most energy?";else{let s=0,a=0;for(let c of z){let f=Je(c),m=f?Number(f.slice(5,7)):0,R=c.energy&&typeof c.energy.mid=="number"&&Number.isFinite(c.energy.mid)?c.energy.mid:0;m>=1&&m<=6?s+=R:m>=7&&(a+=R)}e=s===a,re=e?"":s>a?"h1":"h2",U=[{id:"h1",label:`Jan to Jun (${L(s*1e3)} Wh)`,sub:"First half of the year",correct:re==="h1"},{id:"h2",label:`Jul to Dec (${L(a*1e3)} Wh)`,sub:"Second half of the year",correct:re==="h2"}],oe=`Which half of ${b} used more energy?`,U._detail=`Jan to Jun: ${L(s*1e3)} Wh. Jul to Dec: ${L(a*1e3)} Wh.`}let t="",r="";if(u.models.length>=2){let s=U[0];t=s.label,r=`${s.sub} · ${ee(k.tokens)} tokens · ${de(k.share,0)} of tokens · ${L(k.energy.mid*1e3)} Wh estimated`}else e?(t="Both halves tied",r=U._detail):(t=U.find(a=>a.correct).label.replace(/\s*\([^)]*\)\s*$/,""),r=U._detail);let w=U.map(s=>`<button type="button" class="wr-guess-btn" data-wr-guess data-guess-id="${o(s.id)}"${s.correct?' data-wr-correct="true"':""}><span class="wr-guess-name">${o(s.label)}</span><span class="wr-guess-sub">${o(s.sub)}</span></button>`).join("");if(T("guess","Guess before the reveal",`
    <div class="wr-head">
      <p class="wr-kicker">Guess first</p>
      <h2 class="wr-h2">${o(oe)}</h2>
    </div>
    <div class="wr-body wr-guess-body">
      <div class="wr-guess-options wr-anim" style="--d:.08s" role="group" aria-label="Pick one answer">${w}</div>
      <div class="wr-guess-reveal" data-wr-reveal hidden>
        <p class="wr-guess-result" data-wr-guess-result role="status"></p>
        <p class="wr-guess-detail" data-wr-guess-detail></p>
      </div>
      <p class="wr-guess-hint wr-anim" style="--d:.16s">Pick an answer.</p>
    </div>
  `,{wait:!0,extra:` data-wr-answer-label="${o(t)}" data-wr-answer-detail="${o(r)}"${e?' data-wr-tie="true"':""}`}),k){let s=he(k.model),a=k.share||0;T("model","Top model",`
      <div class="wr-head">
        <p class="wr-kicker">Top model</p>
        <h2 class="wr-h2 wr-model-title">${o(s)}</h2>
      </div>
      <div class="wr-body wr-model-body">
        <div class="wr-anchor">
          <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green">${de(a,0)}</span><span class="wr-unit">of tokens</span></div>
          <p class="wr-range">Energy range ${L(k.energy.low*1e3)} to ${L(k.energy.high*1e3)} Wh.</p>
          <p class="wr-lead">${o(We(k.provider))} used the most estimated energy in your year.</p>
        </div>
        <div class="wr-model-side wr-anim" style="--d:.16s">
          <div class="wr-mini-label">Share of tokens</div>
          <div class="wr-bar-track wr-model-bar"><span class="wr-split-fill" style="--p:${(a*100).toFixed(2)};--d:.16s"></span></div>
          <div class="wr-chips">
            <span class="wr-chip"><strong data-count="${k.tokens}" data-fmt="tokens">${ee(k.tokens)}</strong> tokens</span>
            <span class="wr-chip"><strong>${L(k.energy.mid*1e3)} Wh</strong> estimated</span>
          </div>
        </div>
      </div>
    `)}if(K){let s=O.map(c=>`${Fe(c.key)}: ${L(c.energy*1e3)} Wh`).join("; "),a=O.map((c,f)=>{let m=V>0?Math.max(6,Math.round(c.energy/V*100)):6;return`<div class="wr-bar-col" aria-hidden="true">
        <span class="wr-bar-val">${L(c.energy*1e3)} Wh</span>
        <span class="wr-bar-fill${f===0?" is-top":""}" style="--h:${m}%;--d:${(.12+f*.07).toFixed(2)}s"></span>
        <span class="wr-bar-label">${o(Fe(c.key))}</span>
      </div>`}).join("");T("day","Busiest day",`
      <div class="wr-head">
        <p class="wr-kicker">Busiest day</p>
        <h2 class="wr-h2 wr-day-title">${o(ne(K.key))}</h2>
      </div>
      <div class="wr-body wr-day-body">
        <span class="wr-mini-label">${O.length===1?"Top day":`Top ${O.length} days`} by estimated energy</span>
        <div class="wr-bars" role="img" aria-label="Top ${O.length} days by estimated energy: ${o(s)}">${a}</div>
        <p class="wr-lead">${L(K.energy*1e3)} Wh across ${_(K.count)} saved ${K.count===1?"result":"results"}.</p>
      </div>
    `)}if(j>0){let s=Math.min(A.len,14),a="";for(let f=0;f<s;f++)a+=`<span class="wr-streak-dot" style="--i:${f}" aria-hidden="true"></span>`;let c=A.len>14?`<span class="wr-streak-more">+${A.len-14} more</span>`:"";T("streak","Streak",`
      <div class="wr-head">
        <p class="wr-kicker">Streak</p>
        <h2 class="wr-h2">Your longest streak.</h2>
      </div>
      <div class="wr-body wr-streak-body">
        <div class="wr-anchor">
          <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green" data-count="${A.len}" data-fmt="int">${_(A.len)}</span><span class="wr-unit">${A.len===1?"day":"days"}</span></div>
          <p class="wr-range">${A.len===1?`One saved result on ${o(ne(A.start))}.`:`Saved results on ${_(A.len)} days in a row, ${o(ne(A.start))} to ${o(ne(A.end))}.`}</p>
          <p class="wr-lead">Saved on ${_(j)} ${j===1?"day":"days"} in ${o(b)}.</p>
        </div>
        <div class="wr-streak-side wr-anim" style="--d:.16s">
          <span class="wr-mini-label">Days in a row</span>
          <div class="wr-streak-dots" aria-hidden="true">${a}${c}</div>
          <span class="wr-mini-note">One green square for each saved day in the run.</span>
        </div>
      </div>
    `)}D?T("region","Top data center or region",`
      <div class="wr-head">
        <p class="wr-kicker">Where it ran</p>
        <h2 class="wr-h2 wr-region-title">${o(D.name)}</h2>
      </div>
      <div class="wr-body wr-region-body">
        <div class="wr-anchor">
          <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green" data-count="${D.energy.mid*1e3}" data-fmt="wh">${L(D.energy.mid*1e3)}</span><span class="wr-unit">Wh</span></div>
          <p class="wr-range">Range ${L(D.energy.low*1e3)} to ${L(D.energy.high*1e3)} Wh</p>
          <p class="wr-lead">${o(D.operator)} · ${o(D.region||D.country)}</p>
          <p class="wr-sub">${de(D.share,0)} of tokens · confidence ${o(D.confidence)}</p>
        </div>
        <div class="wr-map-bg wr-map-region wr-anim" style="--d:.14s" aria-hidden="true">${Qe()}</div>
      </div>
    `):T("region","Top data center or region",`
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
    `)}let xe=M.length>H.length?`<p class="wr-limit-note">Your plan shows ${_(H.length)} of ${_(M.length)} saved results${v.historyDays?` (newest ${v.maxSavedResults}, last ${v.historyDays} days)`:""}. <a href="#/billing">See plans</a></p>`:"";T("close",`Your ${b} share card`,`
    <div class="wr-head">
      <p class="wr-kicker wr-anim" style="--d:.04s">That's a wrap</p>
      <h2 class="wr-h2 wr-anim" style="--d:.08s">Your ${o(b)} in one card.</h2>
    </div>
    <div class="wr-body wr-close-body">
      <div class="wr-share-card wr-anim" style="--d:.18s" aria-label="Share card">
        <div class="wr-share-top"><span class="wr-share-brand"><span class="wr-share-mark" aria-hidden="true"></span>Kleen</span><span class="wr-share-tag">Wrapped</span></div>
        <div class="wr-share-year" aria-hidden="true">${o(b)}</div>
        <p class="wr-share-title">Your year in AI use.</p>
        <div class="wr-share-stats">
          ${Q.map(l=>`<div><span class="k">${o(l.k)}</span><span class="v${l.k==="Top model"?" is-model":""}">${o(l.v)}</span></div>`).join("")}
        </div>
        <p class="wr-share-foot">${o(v.name)} plan</p>
      </div>
      <div class="wr-share-side">
        <p class="wr-lead wr-anim" style="--d:.12s">From saved results.</p>
        <div class="wr-share-actions wr-anim" style="--d:.26s">
          <button type="button" class="wr-btn wr-btn-primary" data-wr-download>${N}Download PNG</button>
          <button type="button" class="wr-btn wr-btn-secondary" data-wr-replay>${F}Replay</button>
        </div>
        <p class="wr-share-status" role="status" data-wr-share-status></p>
        <p class="wr-source"><a class="inline-link" href="${Pe("/kleen/mockup/method/")}">Method</a></p>
        ${xe}
      </div>
    </div>
  `);let Ee=`Kleen Wrapped ${b}`,$e=Z.map((l,p)=>`<section class="wr-slide wr-kind-${o(l.kind)}" data-wr-slide data-wr-kind="${o(l.kind)}" data-wr-title="${o(l.title)}"${l.wait?' data-wr-wait="true"':""}${l.extra} aria-label="${p+1} of ${Z.length}: ${o(l.title)}">
      <div class="wr-slide-inner">${l.inner}</div>
    </section>`).join(""),ke=Z.map((l,p)=>`<button type="button" class="wr-seg" data-wr-goto="${p}" aria-label="Go to slide ${p+1} of ${Z.length}: ${o(l.title)}"><span class="wr-seg-track"><span class="wr-seg-fill"></span></span></button>`).join("");return`<div class="wr-deck" role="dialog" aria-modal="true" aria-label="${o(Ee)}" tabindex="-1" data-wr-deck>
    <header class="wr-top">
      <nav class="wr-back-nav" aria-label="Wrapped">
        <a class="wr-back" href="#/dashboard" aria-label="Back to Dashboard">${ce}<span>Back</span></a>
      </nav>
      <nav class="wr-progress" aria-label="Story progress">${ke}</nav>
      <button type="button" class="wr-toggle" data-wr-toggle aria-label="Pause autoplay" aria-pressed="false"><span class="wr-toggle-icon" aria-hidden="true">${me}</span><span class="wr-toggle-label">Pause</span></button>
    </header>
    <div class="wr-stage" data-wr-stage>
      ${$e}
    </div>
    <footer class="wr-footer">
      <span class="wr-count" data-wr-count>1 / ${Z.length}</span>
      <nav class="wr-nav" aria-label="Slide navigation">
        <button type="button" class="wr-icon-btn" data-wr-prev aria-label="Previous slide">${ge}</button>
        <button type="button" class="wr-icon-btn" data-wr-next aria-label="Next slide">${ue}</button>
      </nav>
    </footer>
    <div class="wr-hold" data-wr-hold aria-hidden="true">Paused. Release to continue.</div>
    <p class="sr-only" role="status" aria-live="polite" data-wr-status></p>
    <script type="application/json" id="wr-data">${Le}<\/script>
  </div>`}var Ne={pause:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M8 5v14"/><path d="M16 5v14"/></svg>',play:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7 5l12 7-12 7V5Z"/></svg>'};function ot(i){if(!i)return{destroy(){}};let n=[...i.querySelectorAll("[data-wr-slide]")];if(!n.length){let e=t=>{t.key==="Escape"&&(t.preventDefault(),location.hash="#/dashboard")};return document.addEventListener("keydown",e),{destroy(){document.removeEventListener("keydown",e)}}}let $=i,v=i.querySelector("[data-wr-stage]")||i,b=[...i.querySelectorAll(".wr-seg")],M=i.querySelector("[data-wr-toggle]"),H=M?M.querySelector(".wr-toggle-icon"):null,X=M?M.querySelector(".wr-toggle-label"):null,z=i.querySelector("[data-wr-count]"),G=i.querySelector("[data-wr-prev]"),ce=i.querySelector("[data-wr-next]"),me=i.querySelector("[data-wr-hold]"),ve=i.querySelector("[data-wr-status]"),ge=i.querySelector("#wr-data"),ue=null;try{ue=ge?JSON.parse(ge.textContent||"null"):null}catch{ue=null}let N=null,F=!1;try{N=window.matchMedia("(prefers-reduced-motion: reduce)"),F=!!N.matches}catch{N=null,F=!1}let u=-1,h=F,d=!1,q=!1,k=!1,D=typeof document<"u"?!!document.hidden:!1,C=0,I=0,ie=0,J=!1,pe=[],S=0,g=null,te=0,x=n.map(e=>{let t=e.dataset.wrKind;return t==="open"?6e3:t==="guess"?9e3:t==="close"?0:8e3});function j(e,t=3){if(typeof e!="number"||!Number.isFinite(e)||e===0)return"0";let r=Math.abs(e),w=Math.floor(Math.log10(r)),s=Math.max(0,Math.min(12,t-1-w));return Number(e.toFixed(s)).toLocaleString("en-US",{maximumFractionDigits:s,minimumFractionDigits:0})}function we(e,t){if(!Number.isFinite(e))return String(e);if(t==="tokens"){let r=Math.abs(e);return r>=1e9?`${j(e/1e9,3)}B`:r>=1e6?`${j(e/1e6,3)}M`:r>=1e4?`${j(e/1e3,3)}K`:Math.round(e).toLocaleString("en-US")}if(t==="sig")return j(e,3);if(t==="eq"){let r=Math.abs(e);return r>=100?Math.round(e).toLocaleString("en-US"):r>=10?Number(e.toFixed(1)).toLocaleString("en-US"):Number(e.toFixed(2)).toLocaleString("en-US")}return t==="usd"?e.toLocaleString("en-US",{style:"currency",currency:"USD",maximumFractionDigits:2}):Math.round(e).toLocaleString("en-US")}function se(){pe.forEach(e=>cancelAnimationFrame(e)),pe=[]}function K(e){se();let t=[...e.querySelectorAll("[data-count]")];for(let r of t)r.dataset.wrFinal==null&&(r.dataset.wrFinal=r.textContent),r.textContent=r.dataset.wrFinal}function O(){let e=n.length,t=u>=0&&n[u]?n[u].dataset.wrKind:"",r=u>=0&&x[u]||8e3,w=0;u===e-1?w=1:q?w=0:F?w=1:w=Math.max(0,Math.min(1,C/r)),b.forEach((s,a)=>{let c=s.querySelector(".wr-seg-fill"),f=a<u?1:a===u?w:0;c&&(c.style.transform=`scaleX(${f.toFixed(4)})`),s.classList.toggle("is-current",a===u),a===u?s.setAttribute("aria-current","step"):s.removeAttribute("aria-current")}),z&&(z.textContent=`${u+1} / ${e}`),$.dataset.wrActive=t}function V(){if($.classList.toggle("is-holding",k),!!M){if(F)M.disabled=!0,M.setAttribute("aria-pressed","true"),M.setAttribute("aria-label","Autoplay off because reduced motion is on"),X&&(X.textContent="Autoplay off"),H&&(H.innerHTML=Ne.pause);else{M.disabled=!1;let e=!h&&!d;M.setAttribute("aria-pressed",e?"false":"true"),M.setAttribute("aria-label",e?"Pause autoplay":d?"Play again from the start":"Play autoplay"),X&&(X.textContent=e?"Pause":"Play"),H&&(H.innerHTML=e?Ne.pause:Ne.play)}G&&(G.disabled=u<=0),ce&&(ce.disabled=u>=n.length-1)}}function A(e){ve&&(ve.textContent="",setTimeout(()=>{J||(ve.textContent=e)},60))}function ae(e){e&&e.classList.remove("is-active","is-pre","is-leaving-next","is-leaving-prev","is-reset-below")}function B(e,t,r=!1){if(e<0||(e>=n.length&&(e=n.length-1),!r&&e===u))return;let w=u,s=w>=0?n[w]:null,a=n[e];if(!a)return;s&&s!==a&&ae(s),n.forEach(f=>{f!==a&&ae(f),f===a?(f.removeAttribute("aria-hidden"),f.inert=!1):(f.setAttribute("aria-hidden","true"),f.inert=!0)}),ae(a),a.classList.add("is-active"),u=e,C=0;let c=a.dataset.wrDone==="true";q=a.dataset.wrWait==="true"&&!c&&!F,d=u===n.length-1,d&&(C=x[u]||8e3),$.classList.toggle("is-waiting",!!q),se(),K(a),O(),V(),A(`Slide ${u+1} of ${n.length}: ${a.dataset.wrTitle||a.getAttribute("aria-label")||""}`)}function le(){u>=n.length-1||B(u+1,1)}function Q(){u<=0||B(u-1,-1)}function ye(){if(!F){if(d){$e();return}h=!h,I=0,V(),A(h?"Autoplay paused.":"Autoplay playing.")}}function Le(e){let t=e.classList.toggle("is-flipped");e.setAttribute("aria-pressed",t?"true":"false");let r=e.querySelector(".wr-flip-front"),w=e.querySelector(".wr-flip-back");r&&r.setAttribute("aria-hidden",t?"true":"false"),w&&w.setAttribute("aria-hidden",t?"false":"true");let s=e.dataset.wrLabelFront||"Water card. Showing bottles. Flip for range and source.",a=e.dataset.wrLabelBack||"Water card. Showing range and source. Flip for bottles.";e.setAttribute("aria-label",t?a:s);let c=e.closest("[data-wr-slide]");c&&(c.dataset.wrDone="true",c===n[u]&&(q=!1,C=0,$.classList.remove("is-waiting"),O(),V(),F||A(t?"Card flipped to range and source.":"Card flipped back to bottles.")))}function be(e){let t=e.closest("[data-wr-slide]");if(!t||t.dataset.wrDone==="true")return;let r=[...t.querySelectorAll("[data-wr-guess]")],w=r.find(Y=>Y.dataset.wrCorrect==="true"),s=t.dataset.wrTie==="true",a=t.dataset.wrAnswerLabel||"",c=t.dataset.wrAnswerDetail||"";r.forEach(Y=>{Y.disabled=!0,Y.setAttribute("aria-pressed",Y===e?"true":"false"),s||Y===w?Y.classList.add("is-correct"):Y===e&&Y.classList.add("is-wrong")});let f=!s&&e===w,m=t.querySelector("[data-wr-guess-result]"),R=t.querySelector("[data-wr-guess-detail]");m&&(m.textContent=s?`It was a tie. ${a}.`:f?`You got it. ${a}.`:`Good guess. The answer was ${a}.`),R&&(R.textContent=c);let W=t.querySelector("[data-wr-reveal]");W&&(W.hidden=!1),t.classList.add("is-revealed"),t.dataset.wrDone="true",t===n[u]&&(q=!1,C=0,$.classList.remove("is-waiting"),O(),V())}function Z(e,t,r,w,s,a,c,f){let m=a,R=()=>{e.font=`${f} ${m}px Inter, system-ui, -apple-system, "Segoe UI", sans-serif`};for(R();m>c&&e.measureText(t).width>s;)m-=1,R();let W=t;if(e.measureText(W).width>s){for(;W.length>1&&e.measureText(`${W}...`).width>s;)W=W.slice(0,-1);W=`${W.trimEnd()}...`}e.fillText(W,r,w)}function T(e,t,r,w){let s="#3AE374",a="#A6FAC2",c="#E8EAED",f="#9BA1A8",m="#2B3036";e.fillStyle="#08090A",e.fillRect(0,0,r,w),e.textBaseline="alphabetic",e.fillStyle=s,e.fillRect(72,68,26,26),e.fillStyle=c,e.font='600 36px Inter, system-ui, -apple-system, "Segoe UI", sans-serif',e.fillText("Kleen",114,92),e.font='600 22px Inter, system-ui, -apple-system, "Segoe UI", sans-serif',e.fillStyle=f,e.textAlign="right",e.fillText("WRAPPED",1008,90),e.textAlign="left",e.fillStyle=m,e.fillRect(72,140,936,2),e.fillStyle=s,e.font='600 176px Inter, system-ui, -apple-system, "Segoe UI", sans-serif',e.fillText(String(t&&t.year?t.year:""),64,338),e.fillStyle=c,e.font="600 44px Inter, system-ui, sans-serif",e.fillText("Your year in AI use.",72,424),e.fillStyle=f,e.font="400 26px Inter, system-ui, sans-serif",e.fillText("From saved results.",72,470);let R=t&&Array.isArray(t.stats)?t.stats.slice(0,6):[],W=560,Y=170;R.forEach((qe,Ie)=>{let Xe=Ie%2,Ve=Math.floor(Ie/2),Ae=72+Xe*486,Me=W+Ve*Y;e.fillStyle=f,e.font='500 20px Inter, system-ui, -apple-system, "Segoe UI", sans-serif',e.fillText(String(qe.k||"").toUpperCase(),Ae,Me),e.fillStyle=c,Z(e,String(qe.v||""),Ae,Me+66,440,46,22,600),e.fillStyle="#1C2024",e.fillRect(Ae,Me+96,440,1)}),e.fillStyle=m,e.fillRect(72,1200,936,2),e.fillStyle=a,e.font="500 26px Inter, system-ui, sans-serif",e.fillText(t&&t.plan?`${t.plan} plan`:"",72,1258),e.fillStyle=s,e.fillRect(72,1300,60,6)}function xe(){let e=i.querySelector("[data-wr-share-status]"),t=ue||{year:"",plan:"",stats:[]},r;try{r=document.createElement("canvas"),r.width=1080,r.height=1350}catch{e&&(e.textContent="Could not make the PNG in this browser.");return}let w=r.getContext("2d");if(!w){e&&(e.textContent="Could not make the PNG in this browser.");return}try{T(w,t,r.width,r.height)}catch{e&&(e.textContent="Could not make the PNG in this browser.");return}let s=`kleen-wrapped-${t.year||"2026"}.png`,a=(c,f)=>{let m=document.createElement("a");m.href=c,m.download=s,m.style.display="none",document.body.appendChild(m),m.click(),m.remove(),f&&setTimeout(()=>{try{URL.revokeObjectURL(c)}catch{}},2e3),e&&(e.textContent=`Saved ${s}.`),A(`Share card saved as ${s}.`)};r.toBlob?r.toBlob(c=>{if(!c){e&&(e.textContent="Could not make the PNG in this browser.");return}a(URL.createObjectURL(c),!0)},"image/png"):a(r.toDataURL("image/png"),!1)}function Ee(){n.forEach(e=>{delete e.dataset.wrDone,e.classList.remove("is-revealed"),e.querySelectorAll("[data-wr-guess]").forEach(a=>{a.disabled=!1,a.classList.remove("is-correct","is-wrong"),a.removeAttribute("aria-pressed")});let t=e.querySelector("[data-wr-reveal]");t&&(t.hidden=!0);let r=e.querySelector("[data-wr-guess-result]");r&&(r.textContent="");let w=e.querySelector("[data-wr-guess-detail]");w&&(w.textContent="");let s=e.querySelector("[data-wr-flip]");if(s){s.classList.remove("is-flipped"),s.setAttribute("aria-pressed","false");let a=s.querySelector(".wr-flip-front"),c=s.querySelector(".wr-flip-back");a&&a.setAttribute("aria-hidden","false"),c&&c.setAttribute("aria-hidden","true"),s.dataset.wrLabelFront&&s.setAttribute("aria-label",s.dataset.wrLabelFront)}})}function $e(){Ee();let e=i.querySelector("[data-wr-share-status]");e&&(e.textContent=""),h=F,d=!1,q=!1,C=0,I=0,$.classList.remove("is-waiting"),u===0?(se(),K(n[0]),O(),V(),A(`Slide 1 of ${n.length} again.`)):B(0,1)}function ke(e){if(J)return;let t=e.target instanceof Element?e.target:null;if(!t)return;if(t.closest("[data-wr-prev]")){e.preventDefault(),Q();return}if(t.closest("[data-wr-next]")){e.preventDefault(),le();return}if(t.closest("[data-wr-toggle]")){e.preventDefault(),ye();return}if(t.closest("[data-wr-replay]")){e.preventDefault(),$e();return}if(t.closest("[data-wr-download]")){e.preventDefault(),xe();return}let f=t.closest("[data-wr-goto]");if(f){e.preventDefault();let W=parseInt(f.dataset.wrGoto,10);Number.isFinite(W)&&B(W,W>=u?1:-1);return}let m=t.closest("[data-wr-flip]");if(m){e.preventDefault(),Le(m);return}let R=t.closest("[data-wr-guess]");if(R){e.preventDefault(),be(R);return}t.closest('a, button, input, select, textarea, [role="button"]')||performance.now()<te||v.contains(t)&&le()}function l(e){if(J||e.altKey||e.ctrlKey||e.metaKey)return;let t=e.target instanceof Element?e.target:null;if(t&&t.closest('input, textarea, select, [contenteditable="true"]'))return;let r=t&&t.closest("button, a");(e.key===" "||e.key==="Enter")&&r||(e.key==="ArrowRight"||e.key==="ArrowDown"||e.key==="PageDown"?(e.preventDefault(),le()):e.key==="ArrowLeft"||e.key==="ArrowUp"||e.key==="PageUp"?(e.preventDefault(),Q()):e.key===" "?(e.preventDefault(),ye()):e.key==="Home"?(e.preventDefault(),B(0,-1)):e.key==="End"?(e.preventDefault(),B(n.length-1,1)):e.key==="Escape"&&(e.preventDefault(),location.hash="#/dashboard"))}function p(e){if(J||e.pointerType==="mouse"&&e.button!==0)return;let t=e.target instanceof Element?e.target:null;if(t&&!t.closest('button, a, input, select, textarea, [role="button"], [data-wr-flip]')&&!g){g={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now(),moved:!1,held:!1},k=!0,I=0,S=setTimeout(()=>{g&&(g.held=!0,$.classList.add("is-holding"),me&&(me.textContent="Paused. Release to continue."))},240);try{v.setPointerCapture&&v.setPointerCapture(e.pointerId)}catch{}}}function E(e){if(!g)return;let t=g;if(g=null,S&&(clearTimeout(S),S=0),k=!1,$.classList.remove("is-holding"),I=0,!e)return;let r=(t._lastX!=null?t._lastX:t.x)-t.x,w=(t._lastY!=null?t._lastY:t.y)-t.y,s=performance.now()-t.t;if(t.moved){te=performance.now()+400,Math.abs(w)>=40&&Math.abs(w)>=Math.abs(r)&&(w<0?le():Q());return}(t.held||s>=380)&&(te=performance.now()+400)}function P(e){if(!g||e.pointerId!==g.id)return;let t=Math.abs(e.clientY-g.y),r=Math.abs(e.clientX-g.x);g._lastX=e.clientX,g._lastY=e.clientY,(t>10||r>10)&&(g.moved=!0),g.moved&&S&&(clearTimeout(S),S=0,$.classList.remove("is-holding"))}function fe(e){!g||e.pointerId!==g.id||(g._lastX=e.clientX,g._lastY=e.clientY,E(!0))}function Ce(e){!g||e.pointerId!==g.id||E(!1)}function oe(){D=!!document.hidden,D&&(k=!1,S&&(clearTimeout(S),S=0),$.classList.remove("is-holding")),I=0}function U(e){if(F=!!e.matches,h=F,q=!1,$.classList.remove("is-waiting"),I=0,n.forEach(t=>{F&&t.querySelectorAll("[data-count]").forEach(r=>{r.dataset.wrFinal!=null&&(r.textContent=r.dataset.wrFinal)})}),n[u]){se(),K(n[u]);let t=n[u].dataset.wrDone==="true";q=n[u].dataset.wrWait==="true"&&!t&&!F,$.classList.toggle("is-waiting",!!q)}O(),V()}function re(e){if(J)return;I||(I=e);let t=Math.max(0,Math.min(100,e-I));if(I=e,u>=0){if(!F&&!h&&!k&&!D&&!d&&!q){C+=t;let w=x[u]||8e3;C>=w&&(C=w,B(u+1,1))}O()}ie=requestAnimationFrame(re)}if(i.addEventListener("click",ke),document.addEventListener("keydown",l),document.addEventListener("visibilitychange",oe),v.addEventListener("pointerdown",p),v.addEventListener("pointermove",P),v.addEventListener("pointerup",fe),v.addEventListener("pointercancel",Ce),N&&(N.addEventListener?N.addEventListener("change",U):N.addListener&&N.addListener(U)),B(0,1,!0),I=0,ie=requestAnimationFrame(re),document.activeElement===document.body||document.activeElement===document.getElementById("main"))try{i.focus({preventScroll:!0})}catch{}return{destroy(){J||(J=!0,cancelAnimationFrame(ie),se(),S&&clearTimeout(S),i.removeEventListener("click",ke),document.removeEventListener("keydown",l),document.removeEventListener("visibilitychange",oe),v.removeEventListener("pointerdown",p),v.removeEventListener("pointermove",P),v.removeEventListener("pointerup",fe),v.removeEventListener("pointercancel",Ce),N&&(N.removeEventListener?N.removeEventListener("change",U):N.removeListener&&N.removeListener(U)),n.forEach(e=>{e._wrLeaveTimer&&clearTimeout(e._wrLeaveTimer)}),Ge("wrapped"),document.body.classList.remove("wr-open"))}}}export{ot as initWrapped,lt as viewWrapped};
