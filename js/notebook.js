/* ============================================================
   notebook.js — hero notebook with sequential cell execution
   ============================================================ */

(function () {
  const cellsRoot = document.getElementById("notebook-cells");
  const runAllBtn = document.getElementById("run-all-btn");
  const C = PORTFOLIO.contact;

  const esc = (s) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  /* ---- cell definitions ---- */

  const cells = [
    {
      lang: "md",
      code: `<span class="tok-comment">%md</span>\n<span class="tok-kw"># </span>${esc(C.name)} — ${esc(C.title)}`,
      output: () => `
        <div class="nb-hero-name">${esc(C.name)}</div>
        <div class="nb-hero-title">${esc(C.title)} &nbsp;|&nbsp; ${esc(C.tagline)}</div>
        <div class="nb-hero-meta">
          <span>📍 ${esc(C.location)}</span>
          <a href="mailto:${C.email}">✉️ ${C.email}</a>
          <a href="tel:${C.phone.replace(/\s/g, "")}">📞 ${esc(C.phone)}</a>
          <a href="${C.linkedin}" target="_blank" rel="noopener">🔗 LinkedIn</a>
        </div>`,
      time: "0.12s",
    },
    {
      lang: "python",
      code: `<span class="tok-kw">from</span> career <span class="tok-kw">import</span> profile\n\n<span class="tok-fn">print</span>(profile.<span class="tok-fn">summary</span>())`,
      output: () => `<div class="nb-summary" id="nb-summary-target"></div>`,
      typing: { targetId: "nb-summary-target", text: PORTFOLIO.summary },
      time: "1.84s",
    },
    {
      lang: "python",
      code: `<span class="tok-fn">display</span>(profile.key_stats)`,
      output: () => `
        <div class="stat-row">
          ${PORTFOLIO.keyStats
            .map(
              (s) => `
            <div class="stat-card">
              <div class="stat-value">${esc(s.value)}</div>
              <div class="stat-label">${esc(s.label)}</div>
            </div>`
            )
            .join("")}
        </div>`,
      time: "0.42s",
    },
  ];

  /* ---- render skeleton ---- */

  function renderCells() {
    cellsRoot.innerHTML = cells
      .map(
        (c, i) => `
      <div class="nb-cell" id="nb-cell-${i}">
        <div class="nb-gutter" id="nb-gutter-${i}">[ ]</div>
        <div class="nb-body">
          <div class="nb-input"><span class="nb-lang">${c.lang}</span>${c.code}</div>
          <div class="nb-output" id="nb-output-${i}"></div>
          <div class="nb-timing" id="nb-timing-${i}"></div>
        </div>
      </div>`
      )
      .join("");
  }

  /* ---- execution animation ---- */

  let running = false;

  function typeText(el, text, speed, done) {
    el.classList.add("typing-caret");
    let i = 0;
    const step = Math.max(2, Math.round(text.length / 90)); // ~90 ticks total
    const t = setInterval(() => {
      i = Math.min(text.length, i + step);
      el.textContent = text.slice(0, i);
      if (i >= text.length) {
        clearInterval(t);
        el.classList.remove("typing-caret");
        done();
      }
    }, speed);
  }

  function runCell(i, done) {
    const cell = document.getElementById(`nb-cell-${i}`);
    const gutter = document.getElementById(`nb-gutter-${i}`);
    const out = document.getElementById(`nb-output-${i}`);
    const timing = document.getElementById(`nb-timing-${i}`);
    const def = cells[i];

    cell.classList.add("active");
    gutter.innerHTML = `<span class="spin">◌</span>`;

    setTimeout(() => {
      out.innerHTML = def.output();
      if (def.typing) {
        const target = document.getElementById(def.typing.targetId);
        typeText(target, def.typing.text, 18, finish);
      } else {
        finish();
      }

      function finish() {
        gutter.textContent = `[${i + 1}]`;
        timing.textContent = `Command took ${def.time} — cluster senior-data-engineer`;
        cell.classList.remove("active");
        cell.classList.add("done");
        done();
      }
    }, 450 + Math.random() * 350);
  }

  function runAll() {
    if (running) return;
    running = true;
    runAllBtn.disabled = true;
    renderCells();
    let i = 0;
    (function next() {
      if (i >= cells.length) {
        running = false;
        runAllBtn.disabled = false;
        return;
      }
      runCell(i, () => {
        i += 1;
        setTimeout(next, 250);
      });
    })();
  }

  runAllBtn.addEventListener("click", runAll);

  renderCells();
  // auto-run shortly after load
  setTimeout(runAll, 400);
})();
