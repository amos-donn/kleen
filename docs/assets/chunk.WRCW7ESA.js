import{a}from"./chunk.XZXMBXBS.js";function n({titleId:s,eyebrow:p="First run",title:e,lede:l="",steps:c=[],ctaHtml:i=""}){let d=c.map(([t,r],$)=>`<li class="walk-step">
        <span class="walk-num" aria-hidden="true">${$+1}</span>
        <div class="walk-step-body"><h3>${a(t)}</h3><p>${a(r)}</p></div>
      </li>`).join(`
`);return`<div class="walk" aria-labelledby="${a(s)}">
      <div class="walk-head">
        <p class="walk-eyebrow">${a(p)}</p>
        <h2 class="walk-title" id="${a(s)}">${a(e)}</h2>
        ${l?`<p class="walk-lede">${a(l)}</p>`:""}
      </div>
      <ol class="walk-steps">
${d}
      </ol>
      ${i?`<div class="walk-cta">${i}</div>`:""}
    </div>`}export{n as a};
