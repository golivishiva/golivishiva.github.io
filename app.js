/* =====================================================================
   G. SHIVAJI — PORTFOLIO INTERACTIVE ENGINE
   60fps Canvas Constellation · Magnetic UI · Project Simulators
   Command Palette (Ctrl/⌘+K) · Grounded "Ask Shivaji AI" · ATS Resume
   ===================================================================== */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isFinePointer = window.matchMedia("(pointer: fine)").matches;

  /* ---------------------------------------------------------------
     1. UTILITIES
  --------------------------------------------------------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escapeHTML(str = "") {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatInlineMarkdown(text) {
    return escapeHTML(text)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/`(.+?)`/g, "<code>$1</code>");
  }

  let toastTimer;
  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    requestAnimationFrame(() => toast.classList.add("show"));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => {
        toast.hidden = true;
      }, 260);
    }, 2400);
  }

  async function copyText(text, label = "Copied to clipboard") {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label}: ${text}`);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast(`${label}: ${text}`);
      } catch {
        showToast("Please copy manually: " + text);
      }
      ta.remove();
    }
  }

  /* ---------------------------------------------------------------
     2. INTRO CURTAIN & HERO ENTRANCE
  --------------------------------------------------------------- */
  function initIntro() {
    const curtain = $("#intro-curtain");
    // Instant crisp hero arrival — no blocking overlay dimming first impression
    if (curtain) curtain.classList.add("done");
    document.body.classList.add("ready");
  }

  /* ---------------------------------------------------------------
     3. THEME SWITCHER (Obsidian -> Emerald -> Paper)
  --------------------------------------------------------------- */
  const THEMES = ["obsidian", "emerald", "paper"];
  const THEME_LABELS = {
    obsidian: "Obsidian Dark",
    emerald: "Emerald Matrix",
    paper: "Executive Light",
  };

  function getStoredTheme() {
    try {
      const saved = localStorage.getItem("gs-portfolio-theme");
      return THEMES.includes(saved) ? saved : "obsidian";
    } catch {
      return "obsidian";
    }
  }

  function applyTheme(theme, notify = false) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("gs-portfolio-theme", theme);
    } catch {}
    const metaTheme = $('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute(
        "content",
        theme === "paper" ? "#f6f6f2" : theme === "emerald" ? "#040907" : "#05070b"
      );
    }
    if (notify) showToast(`Theme switched to ${THEME_LABELS[theme]}`);
  }

  function initTheme() {
    applyTheme(getStoredTheme(), false);
    const btn = $("#theme-toggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") || "obsidian";
        const next = THEMES[(THEMES.indexOf(current) + 1) % THEMES.length];
        applyTheme(next, true);
      });
    }
  }

  /* ---------------------------------------------------------------
     4. WIRE PROFILE LINKS FROM data.js
  --------------------------------------------------------------- */
  function wireLinks() {
    const { linkedin, github, leetcode } = DATA.profile.links;
    const map = [
      ["#link-linkedin-hero", linkedin],
      ["#link-linkedin-footer", linkedin],
      ["#link-github-hero", github],
      ["#link-github-footer", github],
      ["#link-leetcode-hero", leetcode],
      ["#link-leetcode-footer", leetcode],
    ];
    map.forEach(([sel, url]) => {
      const el = $(sel);
      if (el) el.href = url;
    });
  }

  /* ---------------------------------------------------------------
     5. INTERACTIVE EMBEDDING CONSTELLATION CANVAS
  --------------------------------------------------------------- */
  function initNeuralCanvas() {
    const canvas = $("#neural-canvas");
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes = [];
    let pulses = [];
    let mouse = { x: -9999, y: -9999 };
    let rafId = null;

    function getPalette() {
      const cs = getComputedStyle(document.documentElement);
      return {
        node: cs.getPropertyValue("--canvas-node").trim() || "56, 189, 248",
        alt: cs.getPropertyValue("--canvas-alt").trim() || "167, 139, 250",
      };
    }

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(72, Math.max(32, Math.floor((width * height) / 18000)));
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: Math.random() * 1.9 + 1.1,
        alt: i % 3 === 0,
      }));
    }

    function spawnPulse(a, b) {
      if (pulses.length > 10) return;
      pulses.push({ a, b, t: 0, speed: 0.012 + Math.random() * 0.012 });
    }

    function step() {
      ctx.clearRect(0, 0, width, height);
      const pal = getPalette();
      const maxDist = 148;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        const dxm = mouse.x - n.x;
        const dym = mouse.y - n.y;
        const dm = Math.hypot(dxm, dym);
        if (dm < 170 && dm > 1) {
          n.x -= (dxm / dm) * 0.55;
          n.y -= (dym / dm) * 0.55;
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < maxDist) {
            const alpha = (1 - d / maxDist) * 0.32;
            ctx.strokeStyle = `rgba(${a.alt ? pal.alt : pal.node}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.95;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();

            if (Math.random() < 0.0008) spawnPulse(a, b);
          }
        }
      }

      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.t += p.speed;
        if (p.t >= 1) {
          pulses.splice(i, 1);
          continue;
        }
        const px = p.a.x + (p.b.x - p.a.x) * p.t;
        const py = p.a.y + (p.b.y - p.a.y) * p.t;
        ctx.fillStyle = `rgba(${pal.node}, ${(1 - Math.abs(p.t - 0.5) * 2) * 0.85})`;
        ctx.beginPath();
        ctx.arc(px, py, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        ctx.fillStyle = `rgba(${n.alt ? pal.alt : pal.node}, 0.65)`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(step);
    }

    resize();
    step();

    window.addEventListener("resize", resize);
    const hero = canvas.parentElement;
    hero.addEventListener("pointermove", (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    hero.addEventListener("pointerleave", () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        step();
      }
    });
  }

  /* ---------------------------------------------------------------
     6. ROLE TYPEWRITER TICKER
  --------------------------------------------------------------- */
  function initRoleTicker() {
    const el = $("#role-ticker");
    const roles = DATA.profile.roles;
    if (!el || !roles?.length) return;
    if (prefersReducedMotion) {
      el.textContent = roles[0];
      return;
    }

    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    function tick() {
      const word = roles[roleIdx];
      if (!deleting) {
        charIdx++;
        el.textContent = word.slice(0, charIdx);
        if (charIdx === word.length) {
          deleting = true;
          return setTimeout(tick, 1850);
        }
        return setTimeout(tick, 54);
      } else {
        charIdx--;
        el.textContent = word.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          return setTimeout(tick, 280);
        }
        return setTimeout(tick, 28);
      }
    }

    setTimeout(tick, 1600);
  }

  /* ---------------------------------------------------------------
     7. CUSTOM MAGNETIC CURSOR & SPOTLIGHT CARDS
  --------------------------------------------------------------- */
  function initPointerFX() {
    if (!isFinePointer || prefersReducedMotion) return;

    const dot = $("#cursor-dot");
    const ring = $("#cursor-ring");
    let cx = window.innerWidth / 2;
    let cy = window.innerHeight / 2;
    let rx = cx;
    let ry = cy;

    window.addEventListener("pointermove", (e) => {
      document.body.classList.add("cursor-active");
      cx = e.clientX;
      cy = e.clientY;
      if (dot) {
        dot.style.left = `${cx}px`;
        dot.style.top = `${cy}px`;
      }

      const card = e.target.closest(".spotlight-card");
      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      }

      const interactive = e.target.closest("a, button, .project-card, .stage-btn, .skill-chip");
      document.body.classList.toggle("cursor-hover", Boolean(interactive));
    });

    function loopRing() {
      rx += (cx - rx) * 0.16;
      ry += (cy - ry) * 0.16;
      if (ring) {
        ring.style.left = `${rx}px`;
        ring.style.top = `${ry}px`;
      }
      requestAnimationFrame(loopRing);
    }
    loopRing();

    document.addEventListener("pointerover", (e) => {
      const mag = e.target.closest(".magnetic");
      if (!mag) return;
      const move = (ev) => {
        const r = mag.getBoundingClientRect();
        const x = (ev.clientX - r.left - r.width / 2) * 0.16;
        const y = (ev.clientY - r.top - r.height / 2) * 0.16;
        mag.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      };
      const reset = () => {
        mag.style.transform = "";
        mag.removeEventListener("pointermove", move);
        mag.removeEventListener("pointerleave", reset);
      };
      mag.addEventListener("pointermove", move);
      mag.addEventListener("pointerleave", reset);
    });
  }

  /* ---------------------------------------------------------------
     8. SCROLL PROGRESS, REVEALS & ACTIVE NAV
  --------------------------------------------------------------- */
  function initScrollFX() {
    const progress = $("#scroll-progress");
    const navLinks = $$("[data-nav-link]");
    const sections = navLinks
      .map((a) => $(a.getAttribute("href")))
      .filter(Boolean);

    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
      if (progress) progress.style.width = `${pct.toFixed(2)}%`;

      let currentId = "";
      sections.forEach((sec) => {
        if (window.scrollY >= sec.offsetTop - 180) {
          currentId = "#" + sec.id;
        }
      });
      navLinks.forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === currentId);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    $$(".reveal").forEach((el) => observer.observe(el));
  }

  /* ---------------------------------------------------------------
     9. RENDER HERO METRICS WITH COUNT-UP
  --------------------------------------------------------------- */
  function renderHeroMetrics() {
    const host = $("#hero-metrics");
    if (!host) return;
    host.innerHTML = DATA.metrics
      .map(
        (m, i) => `
      <div class="hc-stat">
        <div class="hc-stat-val" data-metric-idx="${i}">
          ${escapeHTML(m.prefix)}${m.decimals ? m.value.toFixed(m.decimals) : m.value}${escapeHTML(m.suffix)}
        </div>
        <div class="hc-stat-label">${escapeHTML(m.label)}</div>
        <div class="hc-stat-sub">${escapeHTML(m.sub)}</div>
      </div>`
      )
      .join("");
  }

  /* ---------------------------------------------------------------
     10. RENDER INTERACTIVE ARCHITECTURE PIPELINE
  --------------------------------------------------------------- */
  function renderPipeline() {
    const stagesHost = $("#pipeline-stages");
    const inspector = $("#pipeline-inspector");
    if (!stagesHost || !inspector) return;

    function selectStage(idx) {
      const s = DATA.architecturePipeline[idx];
      $$(".stage-btn", stagesHost).forEach((b, i) => {
        b.classList.toggle("active", i === idx);
        b.setAttribute("aria-selected", String(i === idx));
      });
      inspector.innerHTML = `
        <div class="pi-head">
          <h4 class="pi-title">${escapeHTML(s.step)} · ${escapeHTML(s.title)}</h4>
          <span class="pi-metric">${escapeHTML(s.metric)}</span>
        </div>
        <p class="pi-desc">${escapeHTML(s.summary)}</p>
        <div class="pi-row">
          ${s.tools.map((t) => `<span class="chip chip-accent">${escapeHTML(t)}</span>`).join("")}
        </div>
        <div class="pi-projects">Applied in: <strong>${escapeHTML(s.projects.join(" · "))}</strong></div>
      `;
    }

    stagesHost.innerHTML = DATA.architecturePipeline
      .map(
        (s, i) => `
      <button type="button" class="stage-btn ${i === 0 ? "active" : ""}" role="tab" aria-selected="${i === 0}" data-stage-idx="${i}">
        <span class="sb-step">${escapeHTML(s.step)}</span>
        <span class="sb-title">${escapeHTML(s.title)}</span>
      </button>`
      )
      .join("");

    stagesHost.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-stage-idx]");
      if (btn) selectStage(Number(btn.dataset.stageIdx));
    });

    selectStage(0);
  }

  /* ---------------------------------------------------------------
     11. RENDER EXPERIENCE
  --------------------------------------------------------------- */
  function renderExperience() {
    const host = $("#experience-container");
    if (!host) return;
    host.innerHTML = DATA.experience
      .map(
        (exp) => `
      <article class="exp-card spotlight-card">
        <div class="exp-top">
          <div>
            <div class="exp-badge-row">
              <span class="ach-badge">${escapeHTML(exp.badge)}</span>
              <span class="chip">${escapeHTML(exp.location)}</span>
            </div>
            <h3 class="exp-role">${escapeHTML(exp.role)}</h3>
            <div class="exp-company"><strong>${escapeHTML(exp.company)}</strong> · AI-Powered Car Lease Contract Analyzer (RAG)</div>
          </div>
          <div class="exp-right">
            <div class="exp-period">${escapeHTML(exp.period)}</div>
            <a href="${escapeHTML(exp.repoUrl)}" target="_blank" rel="noopener noreferrer" class="social-chip">
              View on GitHub ↗
            </a>
          </div>
        </div>
        <div class="exp-body-grid">
          <div>
            <ul class="exp-list">
              ${exp.highlights.map((h) => `<li>${escapeHTML(h)}</li>`).join("")}
            </ul>
            <div class="pi-row">
              ${exp.stack.map((t) => `<span class="chip">${escapeHTML(t)}</span>`).join("")}
            </div>
          </div>
          <div class="exp-stats-panel">
            ${exp.stats
              .map(
                (st) => `
              <div class="exp-stat-box">
                <div class="exp-stat-val">${escapeHTML(st.value)}</div>
                <div class="exp-stat-lbl">${escapeHTML(st.label)}</div>
              </div>`
              )
              .join("")}
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  /* ---------------------------------------------------------------
     12. RENDER PROJECTS LAB + FILTERS + INTERACTIVE MODAL
  --------------------------------------------------------------- */
  function renderProjects() {
    const grid = $("#projects-grid");
    if (!grid) return;

    grid.innerHTML = DATA.projects
      .map(
        (p) => `
      <article class="project-card spotlight-card" tabindex="0" role="button" aria-label="Open case study for ${escapeHTML(p.title)}" data-project-id="${escapeHTML(p.id)}" data-categories="${escapeHTML(p.categories.join(","))}" style="--p-accent:${escapeHTML(p.accent)}">
        <div class="pc-top">
          <span class="pc-index">PROJECT ${escapeHTML(p.index)}</span>
          <span class="pc-status">${escapeHTML(p.status)}</span>
        </div>
        <h3 class="pc-title">${escapeHTML(p.title)}</h3>
        <p class="pc-tagline">${escapeHTML(p.tagline)}</p>
        <div class="pc-metric-strip">
          <span class="pc-metric-main">${escapeHTML(p.keyMetric)}</span>
          <span class="pc-metric-sub">${escapeHTML(p.keyMetricSub)}</span>
        </div>
        <div class="pc-stack">
          ${p.stack.slice(0, 6).map((t) => `<span class="chip">${escapeHTML(t)}</span>`).join("")}
          ${p.stack.length > 6 ? `<span class="chip">+${p.stack.length - 6}</span>` : ""}
        </div>
        <div class="pc-footer">
          <span class="pc-cta">Launch Interactive Demo →</span>
          <a href="${escapeHTML(p.repoUrl)}" target="_blank" rel="noopener noreferrer" class="pc-repo-link" data-stop-card>GitHub ↗</a>
        </div>
      </article>`
      )
      .join("");

    grid.addEventListener("click", (e) => {
      if (e.target.closest("[data-stop-card]")) return;
      const card = e.target.closest("[data-project-id]");
      if (card) openProjectModal(card.dataset.projectId);
    });

    grid.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const card = e.target.closest("[data-project-id]");
      if (card) {
        e.preventDefault();
        openProjectModal(card.dataset.projectId);
      }
    });

    // Category filters
    $$(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter;
        $$(".filter-btn").forEach((b) => {
          b.classList.toggle("active", b === btn);
          b.setAttribute("aria-selected", String(b === btn));
        });
        $$(".project-card", grid).forEach((card) => {
          const cats = card.dataset.categories.split(",");
          const show = filter === "all" || cats.includes(filter);
          card.classList.toggle("hidden-by-filter", !show);
        });
      });
    });
  }

  function buildSimulatorHTML(p) {
    if (p.demoType === "agent-simulator") {
      return `
        <div class="sim-box" data-sim="agent">
          <div class="sim-head">
            <span class="sim-title">Interactive Tool-Calling Simulator</span>
            <span class="ai-tag">3 Tools · SQLite + Pydantic</span>
          </div>
          <p class="sim-note">${escapeHTML(p.demoNote)}</p>
          <div class="sim-tabs">
            ${p.demoScenarios
              .map(
                (s, i) =>
                  `<button type="button" class="sim-tab ${i === 0 ? "active" : ""}" data-agent-tab="${i}">${escapeHTML(s.label)}</button>`
              )
              .join("")}
          </div>
          <div id="agent-sim-view"></div>
        </div>`;
    }
    if (p.demoType === "medilens-simulator") {
      return `
        <div class="sim-box" data-sim="medilens">
          <div class="sim-head">
            <span class="sim-title">Interactive Lab Reference-Range Analyzer</span>
            <span class="ai-tag">OCR → Groq JSON → Flag</span>
          </div>
          <p class="sim-note">${escapeHTML(p.demoNote)}</p>
          <div class="sim-tabs">
            <button type="button" class="sim-tab active" data-med-filter="all">All Markers</button>
            <button type="button" class="sim-tab" data-med-filter="review">Review-Required Only</button>
            <button type="button" class="sim-tab" data-med-filter="json">View Pydantic JSON</button>
          </div>
          <div id="med-sim-view"></div>
        </div>`;
    }
    if (p.demoType === "cv-explorer") {
      return `
        <div class="sim-box" data-sim="cv">
          <div class="sim-head">
            <span class="sim-title">Classifier Pipeline &amp; Feature Explorer</span>
            <span class="ai-tag">RGB/HSV + GLCM + Cross-Val</span>
          </div>
          <p class="sim-note">${escapeHTML(p.demoNote)}</p>
          <div class="sim-tabs">
            ${p.models
              .map(
                (m, i) =>
                  `<button type="button" class="sim-tab ${i === 0 ? "active" : ""}" data-cv-tab="${i}">${escapeHTML(m.id.toUpperCase())}</button>`
              )
              .join("")}
          </div>
          <div id="cv-sim-view"></div>
        </div>`;
    }
    if (p.demoType === "rag-explorer") {
      return `
        <div class="sim-box" data-sim="rag">
          <div class="sim-head">
            <span class="sim-title">Interactive RAG Clause Retrieval Preview</span>
            <span class="ai-tag">ChromaDB · &lt;1.5s</span>
          </div>
          <p class="sim-note">${escapeHTML(p.demoNote)}</p>
          <div class="sim-tabs">
            ${p.queries
              .map(
                (q, i) =>
                  `<button type="button" class="sim-tab ${i === 0 ? "active" : ""}" data-rag-tab="${i}">${escapeHTML(q.prompt)}</button>`
              )
              .join("")}
          </div>
          <div id="rag-sim-view"></div>
        </div>`;
    }
    return "";
  }

  function wireSimulator(p) {
    if (p.demoType === "agent-simulator") {
      const view = $("#agent-sim-view");
      const render = (idx) => {
        const sc = p.demoScenarios[idx];
        view.innerHTML = `
          <div class="sim-input-preview"><strong>Input:</strong> ${escapeHTML(sc.input)}</div>
          ${sc.steps
            .map(
              (st) => `
            <div class="sim-step">
              <div class="sim-step-head">
                <span>${escapeHTML(st.tool)}</span>
                <span class="sim-status ${st.status === "BLOCKED" ? "blocked" : ""}">${escapeHTML(st.status)}</span>
              </div>
              <pre class="sim-pre">${escapeHTML(st.output)}</pre>
            </div>`
            )
            .join("")}
        `;
      };
      $$("[data-agent-tab]").forEach((b) =>
        b.addEventListener("click", () => {
          $$("[data-agent-tab]").forEach((x) => x.classList.toggle("active", x === b));
          render(Number(b.dataset.agentTab));
        })
      );
      render(0);
    }

    if (p.demoType === "medilens-simulator") {
      const view = $("#med-sim-view");
      const render = (mode) => {
        if (mode === "json") {
          const payload = p.sampleTests.map((t) => ({
            test_name: t.name,
            value: t.value,
            unit: t.unit,
            reference_range: `${t.low}–${t.high}`,
            status: t.value < t.low || t.value > t.high ? "REVIEW_REQUIRED" : "NORMAL",
          }));
          view.innerHTML = `<div class="sim-step"><pre class="sim-pre">${escapeHTML(JSON.stringify(payload, null, 2))}</pre></div>`;
          return;
        }
        const rows =
          mode === "review"
            ? p.sampleTests.filter((t) => t.value < t.low || t.value > t.high)
            : p.sampleTests;
        view.innerHTML = `
          <div style="overflow-x:auto">
            <table class="lab-table">
              <thead><tr><th>Test Marker</th><th>Value</th><th>Ref. Range</th><th>Flag</th><th>Note</th></tr></thead>
              <tbody>
                ${rows
                  .map((t) => {
                    const bad = t.value < t.low || t.value > t.high;
                    return `<tr>
                      <td><strong>${escapeHTML(t.name)}</strong></td>
                      <td>${t.value} ${escapeHTML(t.unit)}</td>
                      <td>${t.low}–${t.high} ${escapeHTML(t.unit)}</td>
                      <td><span class="flag-pill ${bad ? "flag-bad" : "flag-ok"}">${bad ? "REVIEW" : "NORMAL"}</span></td>
                      <td>${escapeHTML(t.note)}</td>
                    </tr>`;
                  })
                  .join("")}
              </tbody>
            </table>
          </div>`;
      };
      $$("[data-med-filter]").forEach((b) =>
        b.addEventListener("click", () => {
          $$("[data-med-filter]").forEach((x) => x.classList.toggle("active", x === b));
          render(b.dataset.medFilter);
        })
      );
      render("all");
    }

    if (p.demoType === "cv-explorer") {
      const view = $("#cv-sim-view");
      const render = (idx) => {
        const m = p.models[idx];
        view.innerHTML = `
          <div class="sim-step">
            <div class="sim-step-head">
              <span>${escapeHTML(m.name)}</span>
              <span class="sim-status">CROSS-VALIDATED</span>
            </div>
            <div style="padding:14px">
              <p style="margin:0 0 12px;color:var(--text-muted);font-size:0.88rem">${escapeHTML(m.strength)}</p>
              <div class="pi-row">${m.pipeline.map((s) => `<span class="chip chip-accent">${escapeHTML(s)}</span>`).join("")}</div>
              <div class="pi-row">${m.metrics.map((s) => `<span class="chip">${escapeHTML(s)}</span>`).join("")}</div>
              <p style="margin:6px 0 0;color:var(--text-dim);font-size:0.82rem"><strong>Engineering note:</strong> ${escapeHTML(m.guidance)}</p>
            </div>
          </div>`;
      };
      $$("[data-cv-tab]").forEach((b) =>
        b.addEventListener("click", () => {
          $$("[data-cv-tab]").forEach((x) => x.classList.toggle("active", x === b));
          render(Number(b.dataset.cvTab));
        })
      );
      render(0);
    }

    if (p.demoType === "rag-explorer") {
      const view = $("#rag-sim-view");
      const render = (idx) => {
        const q = p.queries[idx];
        view.innerHTML = `
          <div class="sim-step">
            <div class="sim-step-head">
              <span>${escapeHTML(q.citation)}</span>
              <span class="sim-status">~${escapeHTML(q.latency)}</span>
            </div>
            <div style="padding:14px">
              <p style="margin:0 0 10px;font-size:0.9rem">${escapeHTML(q.answer)}</p>
              <div class="sim-input-preview" style="margin-bottom:0">${escapeHTML(q.snippet)}</div>
            </div>
          </div>`;
      };
      $$("[data-rag-tab]").forEach((b) =>
        b.addEventListener("click", () => {
          $$("[data-rag-tab]").forEach((x) => x.classList.toggle("active", x === b));
          render(Number(b.dataset.ragTab));
        })
      );
      render(0);
    }
  }

  function openProjectModal(projectId) {
    const p = DATA.projects.find((x) => x.id === projectId);
    if (!p) return;
    const body = $("#project-modal-body");
    body.innerHTML = `
      <div class="pm-kicker">PROJECT ${escapeHTML(p.index)} · ${escapeHTML(p.status)}</div>
      <h2 id="pm-title" class="pm-title">${escapeHTML(p.title)}</h2>
      <p class="pm-tagline">${escapeHTML(p.tagline)}</p>
      <div class="pi-row">
        ${p.stack.map((t) => `<span class="chip chip-accent">${escapeHTML(t)}</span>`).join("")}
      </div>
      <div class="pm-section-title">Key Engineering Highlights</div>
      <ul class="pm-bullets">
        ${p.bullets.map((b) => `<li>${escapeHTML(b)}</li>`).join("")}
      </ul>
      ${buildSimulatorHTML(p)}
      <div style="margin-top:22px;display:flex;flex-wrap:wrap;gap:10px;align-items:center">
        <a href="${escapeHTML(p.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Open Repository on GitHub ↗</a>
        <button type="button" class="btn btn-glass btn-sm" id="pm-ask-ai">Ask AI about this project</button>
      </div>
    `;
    wireSimulator(p);
    const askBtn = $("#pm-ask-ai");
    if (askBtn) {
      askBtn.addEventListener("click", () => {
        closeModal("project-modal");
        openAIModal(`Tell me about ${p.shortTitle}`);
      });
    }
    openModal("project-modal");
  }

  /* ---------------------------------------------------------------
     13. RENDER SKILLS MATRIX WITH PROJECT CROSS-HIGHLIGHT
  --------------------------------------------------------------- */
  const SKILL_ICONS = {
    sparkles: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>`,
    brain: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M9 9h.01M15 9h.01M8 15c1.5-1.5 6.5-1.5 8 0"/></svg>`,
    chart: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>`,
    code: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/></svg>`,
    layers: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 2 10 5-10 5L2 7l10-5Z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/></svg>`,
    terminal: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m4 17 6-6-6-6M12 19h8"/></svg>`,
  };

  function skillMatchesProjects(skill) {
    const low = skill.toLowerCase();
    return DATA.projects.filter(
      (p) =>
        p.skillsUsed.some((s) => s.toLowerCase() === low || s.toLowerCase().includes(low) || low.includes(s.toLowerCase())) ||
        p.stack.some((s) => s.toLowerCase() === low || low.includes(s.toLowerCase()))
    );
  }

  function renderSkills() {
    const grid = $("#skills-grid");
    const bannerText = $("#skill-match-text");
    if (!grid) return;

    grid.innerHTML = DATA.skills
      .map(
        (cat) => `
      <div class="skill-card spotlight-card">
        <div class="sc-head">
          <span class="sc-icon">${SKILL_ICONS[cat.icon] || SKILL_ICONS.code}</span>
          <h3 class="sc-title">${escapeHTML(cat.category)}</h3>
        </div>
        <div class="skill-chips">
          ${cat.items
            .map((item) => {
              const matches = skillMatchesProjects(item);
              return `<button type="button" class="skill-chip ${matches.length ? "has-project" : ""}" data-skill="${escapeHTML(item)}">${escapeHTML(item)}</button>`;
            })
            .join("")}
        </div>
      </div>`
      )
      .join("");

    let activeSkill = null;
    grid.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-skill]");
      if (!chip) return;
      const skill = chip.dataset.skill;
      if (activeSkill === skill) {
        activeSkill = null;
        $$(".skill-chip", grid).forEach((c) => c.classList.remove("active"));
        $$(".project-card").forEach((c) => c.classList.remove("skill-highlighted"));
        if (bannerText) bannerText.textContent = "Select a skill chip to highlight matching projects";
        return;
      }
      activeSkill = skill;
      $$(".skill-chip", grid).forEach((c) => c.classList.toggle("active", c === chip));
      const matched = skillMatchesProjects(skill);
      const ids = new Set(matched.map((m) => m.id));
      $$(".project-card").forEach((c) => c.classList.toggle("skill-highlighted", ids.has(c.dataset.projectId)));

      if (bannerText) {
        bannerText.textContent = matched.length
          ? `${skill} used in: ${matched.map((m) => m.shortTitle).join(", ")}`
          : `${skill} — core foundation listed on resume`;
      }
      if (matched.length) showToast(`${skill}: highlighted ${matched.length} matching project${matched.length > 1 ? "s" : ""}`);
    });
  }

  /* ---------------------------------------------------------------
     14. RENDER ACHIEVEMENTS & EDUCATION
  --------------------------------------------------------------- */
  function buildStreakCells() {
    // Stylized visual motif honoring the 100 Days Badge (not a live LeetCode scrape)
    const levels = [2, 1, 3, 4, 2, 1, 0, 2, 3, 4, 3, 2, 3, 4, 1, 2, 3, 2, 4, 3, 2, 3, 4, 4, 3, 2, 3, 4, 3, 4, 2, 3, 4, 3, 2, 4, 4, 3, 2, 4, 3, 4];
    return levels.map((lv) => `<span class="streak-cell ${lv ? "l" + lv : ""}"></span>`).join("");
  }

  function renderAchievements() {
    const grid = $("#achievements-grid");
    if (!grid) return;

    grid.innerHTML = DATA.achievements
      .map((a) => {
        let visual = "";
        if (a.type === "rank") {
          const offset = 150.8 * (1 - a.percent / 100);
          visual = `
            <div class="ach-ring-wrap" style="--ring-offset:${offset.toFixed(1)}" aria-label="Top 0.67 percent">
              <svg viewBox="0 0 56 56">
                <circle class="ach-ring-bg" cx="28" cy="28" r="24"/>
                <circle class="ach-ring-fg" cx="28" cy="28" r="24"/>
              </svg>
              <span class="ach-ring-text">0.7%</span>
            </div>`;
        }
        const extra =
          a.type === "dsa"
            ? `<div class="streak-grid" aria-hidden="true">${buildStreakCells()}</div>`
            : a.domains
            ? `<div class="pi-row">${a.domains.map((d) => `<span class="chip">${escapeHTML(d)}</span>`).join("")}</div>`
            : "";

        return `
          <article class="ach-card spotlight-card">
            <div class="ach-top">
              <span class="ach-badge">${escapeHTML(a.badge)}</span>
              ${visual}
            </div>
            <h3 class="ach-highlight">${escapeHTML(a.highlight)}</h3>
            <div class="ach-title">${escapeHTML(a.title)}</div>
            <p class="ach-desc">${escapeHTML(a.description)}</p>
            ${extra}
            <div class="ach-footer">
              <a href="${escapeHTML(a.repoUrl)}" target="_blank" rel="noopener noreferrer" class="ach-link">${escapeHTML(a.linkLabel)} ↗</a>
            </div>
          </article>`;
      })
      .join("");
  }

  function renderEducation() {
    const host = $("#education-timeline");
    if (!host) return;
    host.innerHTML = DATA.education
      .map(
        (ed) => `
      <article class="edu-card spotlight-card">
        <div class="edu-period">
          <span>${escapeHTML(ed.period)}</span>
          <span class="edu-score">${escapeHTML(ed.score)}</span>
        </div>
        <h3 class="edu-degree">${escapeHTML(ed.degree)}</h3>
        <div class="edu-inst">${escapeHTML(ed.institution)}</div>
        <p class="edu-note">${escapeHTML(ed.note)}</p>
      </article>`
      )
      .join("");
  }

  /* ---------------------------------------------------------------
     15. MODALS INFRASTRUCTURE
  --------------------------------------------------------------- */
  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = false;
    el.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    requestAnimationFrame(() => el.classList.add("open"));
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el || el.hidden) return;
    el.classList.remove("open");
    el.setAttribute("aria-hidden", "true");
    setTimeout(() => {
      el.hidden = true;
      if (!$$(".modal-backdrop.open").length) {
        document.body.classList.remove("modal-open");
      }
    }, 240);
  }

  function initModals() {
    $$(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-close-modal]");
      if (btn) closeModal(btn.dataset.closeModal);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        $$(".modal-backdrop.open").forEach((m) => closeModal(m.id));
      }
    });
  }

  /* ---------------------------------------------------------------
     16. "ASK SHIVAJI AI" GROUNDED RECRUITER ASSISTANT
  --------------------------------------------------------------- */
  function answerQuery(q) {
    const clean = q.toLowerCase();
    let best = null;
    let bestScore = 0;
    for (const intent of DATA.aiAssistant.intents) {
      let score = 0;
      for (const kw of intent.keywords) {
        if (clean.includes(kw)) score += kw.length > 4 ? 2 : 1;
      }
      if (score > bestScore) {
        bestScore = score;
        best = intent;
      }
    }
    if (best && bestScore > 0) return best;
    return {
      source: "Resume Overview",
      targetSection: "#projects",
      answer:
        "I only answer from **G. Shivaji's verified resume**. Try asking about his **Infosys Springboard RAG internship**, **AI Job Tracker Agent**, **MediLens**, **Crop Leaf Disease Classifier**, **LeetCode / Top 50 contest stats**, **tech stack**, or **full-time availability (1 Jan 2027)**.",
    };
  }

  function appendAIMessage(role, text, meta = null) {
    const box = $("#ai-messages");
    if (!box) return;
    const msg = document.createElement("div");
    msg.className = `ai-msg ${role === "user" ? "ai-msg-user" : "ai-msg-bot"}`;
    const body = document.createElement("div");
    msg.appendChild(body);
    box.appendChild(msg);

    if (role === "user") {
      body.textContent = text;
    } else {
      body.innerHTML = formatInlineMarkdown(text);
      if (meta?.source && meta?.targetSection) {
        const cite = document.createElement("button");
        cite.type = "button";
        cite.className = "ai-cite-btn";
        cite.textContent = `Source: ${meta.source} ↗`;
        cite.addEventListener("click", () => {
          closeModal("ai-modal");
          const target = $(meta.targetSection);
          if (target) target.scrollIntoView({ behavior: "smooth" });
        });
        msg.appendChild(cite);
      }
    }
    box.scrollTop = box.scrollHeight;
  }

  let aiBooted = false;
  function openAIModal(prefill = "") {
    if (!aiBooted) {
      aiBooted = true;
      appendAIMessage(
        "bot",
        "Hi! I'm **Shivaji's resume-grounded assistant**. Ask me anything about his RAG pipelines, LLM agents, Infosys Springboard leadership, rankings, or availability.",
        { source: "Resume · Summary", targetSection: "#about" }
      );
      const sugg = $("#ai-suggestions");
      sugg.innerHTML = DATA.aiAssistant.suggestions
        .map((s) => `<button type="button" class="ai-sugg-btn">${escapeHTML(s)}</button>`)
        .join("");
      sugg.addEventListener("click", (e) => {
        const btn = e.target.closest(".ai-sugg-btn");
        if (!btn) return;
        handleAsk(btn.textContent);
      });
    }
    openModal("ai-modal");
    setTimeout(() => $("#ai-input")?.focus(), 120);
    if (prefill) handleAsk(prefill);
  }

  function handleAsk(question) {
    const q = question.trim();
    if (!q) return;
    appendAIMessage("user", q);
    const res = answerQuery(q);
    setTimeout(() => {
      appendAIMessage("bot", res.answer, res);
    }, 180);
  }

  function initAIAssistant() {
    $("#hero-ask-ai")?.addEventListener("click", () => openAIModal());
    $("#dock-ai-btn")?.addEventListener("click", () => openAIModal());
    $("#ai-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = $("#ai-input");
      handleAsk(input.value);
      input.value = "";
    });
  }

  /* ---------------------------------------------------------------
     17. COMMAND PALETTE (Ctrl+K / ⌘K)
  --------------------------------------------------------------- */
  function initCommandPalette() {
    const input = $("#cmd-input");
    const list = $("#cmd-results");

    const commands = [
      { label: "Ask Shivaji AI (Resume Assistant)", meta: "Assistant", action: () => openAIModal() },
      { label: "Open Printable ATS Resume", meta: "Resume", action: () => openResumeModal() },
      { label: "Copy Email (shivas35147@gmail.com)", meta: "Contact", action: () => copyText(DATA.profile.email, "Email copied") },
      { label: "Copy Phone (+91 8885452700)", meta: "Contact", action: () => copyText(DATA.profile.phone, "Phone copied") },
      { label: "Copy Portfolio Link", meta: "Share", action: () => copyText(window.location.href, "Link copied") },
      ...DATA.projects.map((p) => ({
        label: `Project: ${p.title}`,
        meta: p.status,
        action: () => openProjectModal(p.id),
      })),
      { label: "Jump to About & Architecture Pipeline", meta: "Section", action: () => $("#about")?.scrollIntoView({ behavior: "smooth" }) },
      { label: "Jump to Experience (Infosys Springboard)", meta: "Section", action: () => $("#experience")?.scrollIntoView({ behavior: "smooth" }) },
      { label: "Jump to Skills Matrix", meta: "Section", action: () => $("#skills")?.scrollIntoView({ behavior: "smooth" }) },
      { label: "Jump to Achievements & LeetCode", meta: "Section", action: () => $("#achievements")?.scrollIntoView({ behavior: "smooth" }) },
      { label: "Jump to Education", meta: "Section", action: () => $("#education")?.scrollIntoView({ behavior: "smooth" }) },
      { label: "Switch Theme → Obsidian Dark", meta: "Theme", action: () => applyTheme("obsidian", true) },
      { label: "Switch Theme → Emerald Matrix", meta: "Theme", action: () => applyTheme("emerald", true) },
      { label: "Switch Theme → Executive Light", meta: "Theme", action: () => applyTheme("paper", true) },
    ];

    function render(query = "") {
      const q = query.trim().toLowerCase();
      const filtered = q
        ? commands.filter((c) => c.label.toLowerCase().includes(q) || c.meta.toLowerCase().includes(q))
        : commands;
      if (!filtered.length) {
        list.innerHTML = `<div style="padding:16px;color:var(--text-dim);font-size:0.86rem">No commands match "${escapeHTML(query)}"</div>`;
        return;
      }
      list.innerHTML = filtered
        .map(
          (c, i) => `
        <button type="button" class="cmd-item ${i === 0 ? "selected" : ""}" data-cmd-idx="${commands.indexOf(c)}">
          <span>${escapeHTML(c.label)}</span>
          <small>${escapeHTML(c.meta)}</small>
        </button>`
        )
        .join("");
    }

    function openCmd() {
      render("");
      input.value = "";
      openModal("cmd-modal");
      setTimeout(() => input.focus(), 60);
    }

    $("#cmd-trigger")?.addEventListener("click", openCmd);
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openCmd();
      }
    });
    input?.addEventListener("input", () => render(input.value));
    list?.addEventListener("click", (e) => {
      const item = e.target.closest("[data-cmd-idx]");
      if (!item) return;
      const cmd = commands[Number(item.dataset.cmdIdx)];
      closeModal("cmd-modal");
      setTimeout(() => cmd.action(), 100);
    });
  }

  /* ---------------------------------------------------------------
     18. PRINTABLE ATS RESUME MODAL
  --------------------------------------------------------------- */
  function openResumeModal() {
    const sheet = $("#resume-sheet");
    if (sheet && !sheet.innerHTML.trim()) {
      sheet.innerHTML = `
        <div class="rs-header">
          <h1>${escapeHTML(DATA.profile.name)}</h1>
          <p>${escapeHTML(DATA.profile.headline)}</p>
          <p>${escapeHTML(DATA.profile.phone)} | ${escapeHTML(DATA.profile.email)} | ${escapeHTML(DATA.profile.location)}</p>
          <p><a href="${escapeHTML(DATA.profile.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a> | <a href="${escapeHTML(DATA.profile.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a> | <a href="${escapeHTML(DATA.profile.links.leetcode)}" target="_blank" rel="noopener noreferrer">LeetCode</a></p>
          <p><strong>${escapeHTML(DATA.profile.availability)}</strong></p>
        </div>
        <div class="rs-sec">
          <h2>Summary</h2>
          <p>${escapeHTML(DATA.profile.summary)}</p>
        </div>
        <div class="rs-sec">
          <h2>Skills</h2>
          ${DATA.skills
            .map((c) => `<p><strong>${escapeHTML(c.category)}:</strong> ${escapeHTML(c.items.join(", "))}</p>`)
            .join("")}
        </div>
        <div class="rs-sec">
          <h2>Experience</h2>
          ${DATA.experience
            .map(
              (e) => `
            <div class="rs-row"><span>${escapeHTML(e.role)}, ${escapeHTML(e.company)} (${escapeHTML(e.location)})</span><span>${escapeHTML(e.period)}</span></div>
            <ul>${e.highlights.map((h) => `<li>${escapeHTML(h)}</li>`).join("")}</ul>`
            )
            .join("")}
        </div>
        <div class="rs-sec">
          <h2>Projects</h2>
          ${DATA.projects
            .filter((p) => p.id !== "car-lease-rag")
            .map(
              (p) => `
            <div class="rs-row"><span>${escapeHTML(p.title)}</span><span><a href="${escapeHTML(p.repoUrl)}" target="_blank" rel="noopener noreferrer">GitHub</a></span></div>
            <p><em>${escapeHTML(p.stack.join(", "))}</em></p>
            <ul>${p.bullets.map((b) => `<li>${escapeHTML(b)}</li>`).join("")}</ul>`
            )
            .join("")}
        </div>
        <div class="rs-sec">
          <h2>Certifications &amp; Achievements</h2>
          <ul>
            ${DATA.achievements
              .map((a) => `<li><strong>${escapeHTML(a.title)}:</strong> ${escapeHTML(a.description)}</li>`)
              .join("")}
          </ul>
        </div>
        <div class="rs-sec">
          <h2>Education</h2>
          ${DATA.education
            .map(
              (ed) =>
                `<div class="rs-row"><span>${escapeHTML(ed.degree)}, ${escapeHTML(ed.institution)}</span><span>${escapeHTML(ed.period)} | ${escapeHTML(ed.score)}</span></div>`
            )
            .join("")}
        </div>
      `;
    }
    openModal("resume-modal");
  }

  function initResumeAndActions() {
    $("#resume-open-top")?.addEventListener("click", openResumeModal);
    $("#contact-resume-btn")?.addEventListener("click", openResumeModal);
    $("#mobile-resume-btn")?.addEventListener("click", () => {
      $("#mobile-menu").hidden = true;
      openResumeModal();
    });
    $("#print-resume-btn")?.addEventListener("click", () => window.print());

    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-copy]");
      if (btn) copyText(btn.dataset.copy, "Copied");
    });

    $("#share-portfolio-btn")?.addEventListener("click", () => {
      copyText(window.location.href, "Portfolio link copied");
    });

    const mBtn = $("#mobile-menu-btn");
    const mMenu = $("#mobile-menu");
    if (mBtn && mMenu) {
      mBtn.addEventListener("click", () => {
        const isOpen = !mMenu.hidden;
        mMenu.hidden = isOpen;
        mBtn.setAttribute("aria-expanded", String(!isOpen));
      });
      mMenu.addEventListener("click", (e) => {
        if (e.target.tagName === "A") {
          mMenu.hidden = true;
          mBtn.setAttribute("aria-expanded", "false");
        }
      });
    }
  }

  /* ---------------------------------------------------------------
     BOOT
  --------------------------------------------------------------- */
  function boot() {
    initTheme();
    wireLinks();
    renderHeroMetrics();
    renderPipeline();
    renderExperience();
    renderProjects();
    renderSkills();
    renderAchievements();
    renderEducation();
    initModals();
    initAIAssistant();
    initCommandPalette();
    initResumeAndActions();
    initScrollFX();
    initPointerFX();
    initRoleTicker();
    initNeuralCanvas();
    initIntro();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
