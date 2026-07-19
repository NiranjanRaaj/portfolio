/* ============================================================
   sqlconsole.js — interactive fake SQL console over profile data
   ============================================================ */

(function () {
  const history = document.getElementById("sql-history");
  const input = document.getElementById("sql-input");
  const chipsRoot = document.getElementById("sql-chips");

  const esc = (s) =>
    String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  /* ---- virtual tables ---- */

  const TABLES = {
    skills: {
      columns: ["category", "skills"],
      rows: () =>
        PORTFOLIO.skills.map((s) => [s.category, s.items.join(", ")]),
      filter: (rows, col, val) =>
        col === "category"
          ? rows.filter((r) => r[0].toLowerCase().includes(val.toLowerCase()))
          : null,
    },
    projects: {
      columns: ["project", "stack", "description"],
      rows: () =>
        PORTFOLIO.projects.map((p) => [p.name, p.tech.join(" · "), p.detail]),
    },
    achievements: {
      columns: ["metric", "achievement", "detail"],
      rows: () =>
        PORTFOLIO.achievements.map((a) => [a.metric, a.title, a.detail]),
    },
    experience: {
      columns: ["company", "role", "period", "projects"],
      rows: () =>
        PORTFOLIO.experience.map((e) => [
          e.company,
          e.role,
          e.period,
          e.projects.map((p) => p.name).join(", "),
        ]),
    },
    education: {
      columns: ["degree", "institution", "period", "gpa"],
      rows: () => [
        [
          PORTFOLIO.education.degree,
          PORTFOLIO.education.institution,
          PORTFOLIO.education.period,
          PORTFOLIO.education.gpa,
        ],
      ],
    },
    contact: {
      columns: ["channel", "value"],
      rows: () => [
        ["email", PORTFOLIO.contact.email],
        ["phone", PORTFOLIO.contact.phone],
        ["location", PORTFOLIO.contact.location],
        ["linkedin", PORTFOLIO.contact.linkedin],
      ],
    },
  };

  const PRESETS = [
    "SHOW TABLES;",
    "SELECT * FROM skills;",
    "SELECT * FROM projects;",
    "SELECT * FROM achievements;",
    "SELECT * FROM experience;",
    "SELECT * FROM education;",
  ];

  /* ---- rendering helpers ---- */

  function highlight(q) {
    return esc(q)
      .replace(
        /\b(SELECT|FROM|WHERE|SHOW|TABLES|DROP|TABLE|DELETE|UPDATE|INSERT|LIKE|AND|OR)\b/gi,
        '<span class="sql-kw">$1</span>'
      )
      .replace(/&#39;/g, "'")
      .replace(/'([^']*)'/g, "<span class=\"sql-str\">'$1'</span>");
  }

  function addEntry(queryHTML, bodyHTML) {
    const div = document.createElement("div");
    div.className = "sql-entry";
    div.innerHTML =
      `<div class="sql-entry-query"><span class="prompt">SQL&gt;</span>${queryHTML}</div>` +
      bodyHTML;
    history.appendChild(div);
    history.scrollTop = history.scrollHeight;
  }

  function tableHTML(columns, rows) {
    const ms = (Math.random() * 0.4 + 0.05).toFixed(2);
    return `
      <div class="sql-result">
        <table>
          <thead><tr>${columns.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
          <tbody>
            ${rows
              .map(
                (r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`
              )
              .join("")}
          </tbody>
        </table>
        <div class="sql-result-footer">${rows.length} row${rows.length === 1 ? "" : "s"} · query executed in ${ms}s</div>
      </div>`;
  }

  function errorHTML(msg) {
    return `<div class="sql-error">${esc(msg)}</div>`;
  }

  /* ---- query engine ---- */

  function execute(raw) {
    const q = raw.trim().replace(/;+$/, "").trim();
    if (!q) return;
    const qh = highlight(raw.trim());

    const lower = q.toLowerCase();

    // easter eggs first
    if (/^drop\s+table/.test(lower) || /^delete\s/.test(lower) || /^truncate/.test(lower)) {
      addEntry(
        qh,
        errorHTML(
          "ERROR 42501: permission denied — nice try 😄 role VISITOR has read-only access to NIRANJAN_DB."
        )
      );
      return;
    }
    if (/from\s+(secrets|salary|passwords?)\b/.test(lower)) {
      addEntry(
        qh,
        errorHTML("ERROR 42501: insufficient privileges to operate on table — classified. Try SELECT * FROM contact; instead.")
      );
      return;
    }

    if (/^show\s+tables$/.test(lower)) {
      addEntry(
        qh,
        tableHTML(
          ["name", "kind", "rows"],
          Object.keys(TABLES).map((t) => [t, "TABLE", TABLES[t].rows().length])
        )
      );
      return;
    }

    // SELECT * FROM <table> [WHERE <col> = '<val>']
    const m = lower.match(
      /^select\s+\*\s+from\s+([a-z_]+)(?:\s+where\s+([a-z_]+)\s*(?:=|like)\s*'([^']*)')?$/
    );
    if (m) {
      const [, tname, col, val] = m;
      const table = TABLES[tname];
      if (!table) {
        addEntry(
          qh,
          errorHTML(
            `ERROR 42P01: table "${tname}" does not exist.\nHint: run SHOW TABLES; to list available tables.`
          )
        );
        return;
      }
      let rows = table.rows();
      if (col) {
        const filtered = table.filter ? table.filter(rows, col, val) : null;
        if (filtered === null) {
          addEntry(
            qh,
            errorHTML(
              `ERROR: WHERE on "${col}" is not supported for this table. Try WHERE category = 'AI' on skills.`
            )
          );
          return;
        }
        rows = filtered;
      }
      if (!rows.length) {
        addEntry(qh, `<div class="sql-info">0 rows returned.</div>`);
        return;
      }
      addEntry(qh, tableHTML(table.columns, rows));
      return;
    }

    if (/^(hi|hello|help)$/.test(lower)) {
      addEntry(
        qh,
        `<div class="sql-ok">Hello! 👋 Supported queries:\n</div><div class="sql-info">SHOW TABLES; · SELECT * FROM &lt;table&gt;; · SELECT * FROM skills WHERE category = 'AI';</div>`
      );
      return;
    }

    addEntry(
      qh,
      errorHTML(
        `ERROR 42601: syntax error at or near "${q.split(/\s+/)[0]}".\nHint: this warehouse only understands SHOW TABLES; and SELECT * FROM <table>; — it was built by a data engineer, not a database vendor.`
      )
    );
  }

  /* ---- wire up ---- */

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      execute(input.value);
      input.value = "";
    }
  });

  chipsRoot.innerHTML = PRESETS.map(
    (p) => `<button class="sql-chip" data-q="${esc(p)}">${esc(p)}</button>`
  ).join("");

  chipsRoot.addEventListener("click", (e) => {
    const chip = e.target.closest(".sql-chip");
    if (!chip) return;
    input.value = chip.dataset.q;
    execute(chip.dataset.q);
    input.value = "";
    input.focus();
  });

  /* ---- welcome banner + first auto query on scroll ---- */

  let welcomed = false;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting && !welcomed) {
          welcomed = true;
          addEntry(
            highlight("-- connected as VISITOR@NIRANJAN_DB"),
            `<div class="sql-ok">Connection established. Warehouse WH_PORTFOLIO_XS resumed in 0.9s.</div>`
          );
          setTimeout(() => execute("SHOW TABLES;"), 700);
          io.disconnect();
        }
      });
    },
    { threshold: 0.3 }
  );
  io.observe(document.querySelector(".sql-console"));
})();
