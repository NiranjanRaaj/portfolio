/* ============================================================
   medallion.js — Bronze/Silver/Gold lakehouse layers + footer
   ============================================================ */

(function () {
  const root = document.getElementById("medallion-layers");
  const esc = (s) =>
    String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const E = PORTFOLIO.education;

  const bronze = `
    <div class="med-layer bronze reveal">
      <div class="med-layer-head">
        <span class="med-badge">Bronze</span>
        <span class="med-layer-title">bronze.foundation — raw ingested credentials</span>
      </div>
      <div class="med-cards">
        <div class="med-card">
          <div class="med-table-name">bronze.foundation.education</div>
          <div class="med-card-title">${esc(E.degree)}</div>
          <div class="med-card-detail">${esc(E.institution)}</div>
          <div class="edu-meta">${esc(E.period)} · GPA ${esc(E.gpa)}</div>
        </div>
        <div class="med-card">
          <div class="med-table-name">bronze.foundation.career_start</div>
          <div class="med-card-title">Azure Data Engineer @ DXC Technology</div>
          <div class="med-card-detail">First landing zone: 3 years of enterprise-scale Azure pipelines for Nestlé's global ESG platform.</div>
          <div class="edu-meta">Jun 2020 · Chennai, India</div>
        </div>
      </div>
    </div>`;

  const silver = `
    <div class="med-flow reveal"><span class="arrow">▼</span><span>cleanse · conform · enrich</span></div>
    <div class="med-layer silver reveal">
      <div class="med-layer-head">
        <span class="med-badge">Silver</span>
        <span class="med-layer-title">silver.projects — refined, queryable portfolio work</span>
      </div>
      <div class="med-cards">
        ${PORTFOLIO.projects
          .map(
            (p) => `
          <div class="med-card">
            <div class="med-table-name">${esc(p.table)}</div>
            <div class="med-card-title">${esc(p.name)}</div>
            <div class="med-card-detail">${esc(p.detail)}</div>
            <div class="pd-tech">${p.tech.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
          </div>`
          )
          .join("")}
      </div>
    </div>`;

  const gold = `
    <div class="med-flow reveal"><span class="arrow">▼</span><span>aggregate · deliver business value</span></div>
    <div class="med-layer gold reveal">
      <div class="med-layer-head">
        <span class="med-badge">Gold</span>
        <span class="med-layer-title">gold.impact — curated KPIs, ready for the boardroom</span>
      </div>
      <div class="med-cards">
        ${PORTFOLIO.achievements
          .map(
            (a) => `
          <div class="med-card gold-card">
            <div class="gold-metric">${esc(a.metric)}</div>
            <div class="gold-title">${esc(a.title)}</div>
            <div class="gold-detail">${esc(a.detail)}</div>
          </div>`
          )
          .join("")}
      </div>
    </div>`;

  root.innerHTML = bronze + silver + gold;

  /* ---- footer contact links ---- */

  const C = PORTFOLIO.contact;
  document.getElementById("footer-links").innerHTML = `
    <a href="mailto:${C.email}">✉️ ${C.email}</a>
    <a href="tel:${C.phone.replace(/\s/g, "")}">📞 ${esc(C.phone)}</a>
    <a href="${C.linkedin}" target="_blank" rel="noopener">🔗 LinkedIn</a>
    <span style="color: var(--text-dim);">📍 ${esc(C.location)}</span>`;

  /* ---- generic scroll reveal ---- */

  document
    .querySelectorAll(".section-heading, .pipeline-details, .sql-console")
    .forEach((el) => el.classList.add("reveal"));

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("visible");
          io.unobserve(en.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
})();
