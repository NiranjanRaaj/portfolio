/* ============================================================
   pipeline.js — ADF-style pipeline canvas for work experience
   ============================================================ */

(function () {
  const canvas = document.getElementById("pipeline-canvas");
  const details = document.getElementById("pipeline-details");
  const runStatus = document.getElementById("adf-run-status");
  const debugBtn = document.getElementById("adf-debug");

  const esc = (s) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  // flat lookup of project id -> {project, company}
  const projectIndex = {};
  PORTFOLIO.experience.forEach((exp) =>
    exp.projects.forEach((p) => (projectIndex[p.id] = { project: p, exp }))
  );

  const ACTIVITY_ICONS = {
    "Copy Data + Databricks": "⧉",
    "Databricks Notebook": "📓",
    "Stored Procedure": "𝑓",
    "Streaming": "≋",
    "AI Agent Pipeline": "🤖",
  };

  /* ---- render canvas ---- */

  function nodeHTML(p) {
    return `
      <div class="pl-node" data-id="${p.id}" tabindex="0" role="button"
           aria-label="View details of ${esc(p.name)}">
        <div class="pl-node-status queued" id="pl-status-${p.id}"></div>
        <div class="pl-node-type">${ACTIVITY_ICONS[p.activityType] || "▣"} ${esc(p.activityType)}</div>
        <div class="pl-node-name">${esc(p.name)}</div>
      </div>`;
  }

  function connectorHTML(label) {
    return `
      <div class="pl-connector" aria-hidden="true">
        <div class="pl-line"></div>
        <span class="pl-connector-label">${label}</span>
        <div class="pl-line"></div>
        <span class="pl-arrow">▶</span>
      </div>`;
  }

  function render() {
    canvas.innerHTML = PORTFOLIO.experience
      .map((exp, gi) => {
        const nodes = exp.projects
          .map((p, i) => (i ? connectorHTML("on success") : "") + nodeHTML(p))
          .join("");
        const group = `
          <div class="pl-group">
            <span class="pl-group-label">${esc(exp.company)} · ${esc(exp.period)}</span>
            <div class="pl-group-role">${esc(exp.role)} — ${esc(exp.location)}</div>
            <div class="pl-nodes">${nodes}</div>
          </div>`;
        return (gi ? connectorHTML("career upgrade") : "") + group;
      })
      .join("");
  }

  /* ---- details pane ---- */

  function select(id) {
    const entry = projectIndex[id];
    if (!entry) return;
    canvas.querySelectorAll(".pl-node").forEach((n) =>
      n.classList.toggle("selected", n.dataset.id === id)
    );
    const { project: p, exp } = entry;
    details.innerHTML = `
      <div class="pd-header">
        <span class="pd-name">${esc(p.name)}</span>
        <span class="pd-meta">${esc(exp.company)} · ${esc(exp.role)} · ${esc(exp.period)}</span>
      </div>
      <div class="pd-tech">${p.tech.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
      <ul class="pd-bullets">${p.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`;
  }

  canvas.addEventListener("click", (e) => {
    const node = e.target.closest(".pl-node");
    if (node) select(node.dataset.id);
  });
  canvas.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const node = e.target.closest(".pl-node");
      if (node) {
        e.preventDefault();
        select(node.dataset.id);
      }
    }
  });

  /* ---- debug-run animation ---- */

  let ran = false;

  function debugRun() {
    const ids = Object.keys(projectIndex);
    runStatus.textContent = "Debug run in progress…";
    ids.forEach((id) => {
      const s = document.getElementById(`pl-status-${id}`);
      s.className = "pl-node-status queued";
    });
    let i = 0;
    (function next() {
      if (i >= ids.length) {
        runStatus.textContent = "✓ Pipeline run succeeded — duration 00:06:12";
        return;
      }
      const s = document.getElementById(`pl-status-${ids[i]}`);
      s.className = "pl-node-status running";
      setTimeout(() => {
        s.className = "pl-node-status success";
        i += 1;
        next();
      }, 550);
    })();
  }

  debugBtn.addEventListener("click", debugRun);

  /* ---- run once on first scroll into view ---- */

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting && !ran) {
          ran = true;
          debugRun();
          io.disconnect();
        }
      });
    },
    { threshold: 0.25 }
  );

  render();
  select("competitive-intel"); // flagship project selected by default
  io.observe(canvas);
})();
