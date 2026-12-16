/* ==========================================================================
   Site script — renders shared chrome and data-driven pages.
   You shouldn't need to edit this file to add projects or posts:
   edit the files in /content instead.
   ========================================================================== */
(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");

  const SITE = window.SITE || {};
  const PROJECTS = (window.PROJECTS || []).slice().sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
  const POSTS = (window.POSTS || []).slice().sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
  const page = document.body.dataset.page || "";
  let io; // shared IntersectionObserver for reveal animations

  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const ARROW = '<span class="arrow" aria-hidden="true">→</span>';
  const EXT = ' <span class="sr-only">(opens in a new tab)</span>';
  const initials = (name) => (name || "").split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  /* ---------- Header ---------- */
  const home = page === "home" ? "" : "index.html";
  const NAV = [
    { href: home + "#work", label: "Work", key: "work" },
    { href: home + "#path", label: "Path", key: "path" },
    { href: home + "#about", label: "About", key: "about" },
    { href: home + "#writing", label: "Writing", key: "blog" },
    { href: home + "#contact", label: "Contact", key: "contact" },
    { href: "resume.html", label: "CV", key: "resume" }
  ];
  const header = $("#site-header");
  if (header) {
    const active = page === "case-study" ? "work" : page;
    const mark = SITE.photo ? `<img src="${esc(SITE.photo)}" alt="">` : esc(initials(SITE.name));
    header.className = "site-header";
    header.innerHTML = `
      <div class="container nav">
        <a class="brand" href="index.html" aria-label="${esc(SITE.name)}, home">
          <span class="brand-mark" aria-hidden="true">${mark}</span>
          <span class="brand-name">${esc(SITE.name)}<small>${esc(SITE.title)}</small></span>
        </a>
        <nav class="nav-pill" aria-label="Main">
          <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-links">
            <span class="nav-toggle-bars" aria-hidden="true"></span><span>Menu</span>
          </button>
          <ul class="nav-links" id="nav-links">
            ${NAV.map((n) => `<li><a href="${n.href}"${n.key === active && page !== "home" ? ' aria-current="page"' : ""}>${n.label}</a></li>`).join("")}
          </ul>
        </nav>
      </div>`;
    $("#nav-links", header).addEventListener("click", (e) => {
      if (e.target.closest("a")) { document.body.classList.remove("nav-open"); $(".nav-toggle", header).setAttribute("aria-expanded", "false"); }
    });
    const toggle = $(".nav-toggle", header);
    toggle.addEventListener("click", () => {
      const open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && document.body.classList.contains("nav-open")) {
        document.body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Footer ---------- */
  const footer = $("#site-footer");
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="container footer-bottom">
        <span>© ${new Date().getFullYear()} ${esc(SITE.name)} · ${esc(SITE.title)}, ${esc(SITE.location)}. Designed and built by me.</span>
        <span class="footer-links">
          <a href="work.html">All work</a>
          <a href="about.html">About</a>
          <a href="blog.html">Writing</a>
          <a href="mailto:${esc(SITE.email)}">Email</a>
          <a href="${esc(SITE.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>
          ${SITE.medium ? `<a href="${esc(SITE.medium)}" target="_blank" rel="noopener">Medium ↗</a>` : ""}
          <a href="#top">Top ↑</a>
        </span>
      </div>`;
  }

  /* ---------- Shared bits ---------- */
  document.querySelectorAll("[data-email]").forEach((el) => {
    if (el.tagName === "A") el.href = "mailto:" + SITE.email;
    if (el.hasAttribute("data-email-text")) el.textContent = SITE.email;
  });
  document.querySelectorAll("[data-linkedin]").forEach((el) => (el.href = SITE.linkedin));
  document.querySelectorAll("[data-resume]").forEach((el) => (el.href = SITE.resume));
  document.querySelectorAll("[data-medium]").forEach((el) => {
    if (SITE.medium) el.href = SITE.medium;
    else el.closest("[data-medium-wrap]") ? el.closest("[data-medium-wrap]").remove() : el.remove();
  });

  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      e.preventDefault();
      try {
        await navigator.clipboard.writeText(SITE.email);
        const old = btn.textContent;
        btn.textContent = "Copied ✓";
        setTimeout(() => (btn.textContent = old), 1800);
      } catch (err) {
        window.location.href = "mailto:" + SITE.email;
      }
    });
  });

  /* ---------- Cards ---------- */
  function projectCard(p, i) {
    const skills = (p.skills || []).slice(0, 4).map((s) => `<span class="chip">${esc(s)}</span>`).join("");
    const hl = (p.highlights || []).slice(0, 2).map((h) => `<div><strong>${esc(h.value)}</strong><span>${esc(h.label)}</span></div>`).join("");
    const url = "case-study.html?p=" + encodeURIComponent(p.id);
    const st = p.story;
    const story = st ? `
        <button class="story-toggle" type="button" aria-expanded="false" aria-controls="story-${esc(p.id)}"><span class="open">✦ The story</span><span class="close">Close ✕</span></button>
        <div class="story-panel" id="story-${esc(p.id)}">
          <span class="story-kicker">Behind the design · ${esc(p.title)}</span>
          <dl>
            <div><dt>Problem</dt><dd>${esc(st.problem)}</dd></div>
            <div><dt>User</dt><dd>${esc(st.user)}</dd></div>
            <div><dt>${esc(st.solutionLabel || "My solution")}</dt><dd>${esc(st.solution)}</dd></div>
            <div><dt>Outcome</dt><dd>${esc(st.outcome)}</dd></div>
          </dl>
          <a class="story-link" href="${url}">Read the case study <span aria-hidden="true">→</span></a>
        </div>` : "";
    return `
      <div class="project-wrap reveal${st ? " has-story" : ""}">
      <a class="project-card" href="${url}" aria-label="${esc(p.title)} — read the case study">
        <div class="project-media">
          <img src="${esc(p.thumbnail)}" alt="${esc(p.thumbnailAlt || p.title)}" loading="${i < 1 ? "eager" : "lazy"}" decoding="async"${p.thumbnailPosition ? ` style="object-position:${esc(p.thumbnailPosition)}"` : ""}>
          <span class="badge">${esc(p.category)} · ${esc(p.year || "")}</span>
        </div>
        <div class="project-body">
          <span class="project-meta">${esc(p.context || p.category)}</span>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.summary)}</p>
          ${hl ? `<div class="highlights">${hl}</div>` : ""}
          <div class="project-skills" aria-label="Skills">${skills}</div>
          <span class="project-cta">Read the case study <span class="arrow" aria-hidden="true">→</span></span>
        </div>
      </a>${story}
      </div>`;
  }

  const soonCard = () => `
    <div class="soon-card reveal">
      <div>
        <div class="ico" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg></div>
        <h3>Next case study on the desk</h3>
        <p>I publish a new UX/UI case study every week. Follow along to see the next one as it lands.</p>
      </div>
      <a class="text-link" href="${esc(SITE.linkedin)}" target="_blank" rel="noopener">Follow on LinkedIn ↗</a>
    </div>`;

  const fmtDate = (d) => {
    if (!d) return "";
    const dt = new Date(d + (d.length === 7 ? "-01" : "") + "T00:00:00");
    return isNaN(dt) ? d : dt.toLocaleDateString("en-GB", { day: d.length > 7 ? "numeric" : undefined, month: "short", year: "numeric" });
  };

  function postCard(p) {
    const thumb = p.thumbnail
      ? `<div class="post-thumb"><img src="${esc(p.thumbnail)}" alt="" loading="lazy" decoding="async"></div>`
      : `<div class="post-thumb typo" aria-hidden="true">${esc(p.title)}</div>`;
    return `
      <a class="post-card reveal" href="${esc(p.url)}" target="_blank" rel="noopener">
        ${thumb}
        <div class="post-body">
          <span class="post-date">${esc(fmtDate(p.date))}${p.readTime ? " · " + esc(p.readTime) : ""}</span>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.description)}</p>
          <span class="project-cta">Read article on Medium ${ARROW}</span>
        </div>
      </a>`;
  }

  function postsEmpty() {
    const follow = SITE.medium
      ? `<a class="text-link" href="${esc(SITE.medium)}" target="_blank" rel="noopener">Follow me on Medium ↗</a>`
      : `<a class="text-link" href="${esc(SITE.linkedin)}" target="_blank" rel="noopener">Follow along on LinkedIn ↗</a>`;
    return `
      <div class="empty-state reveal">
        <div class="glyph" aria-hidden="true">“</div>
        <div>
          <h3>Articles are on their way</h3>
          <p>I write about what I learn while designing — research, process and the decisions behind my case studies. ${follow}</p>
        </div>
      </div>`;
  }

  /* ---------- Project cards: "The story" panel (Home and Work; works with touch, mouse and keyboard) ---------- */
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".story-toggle");
    if (!btn) return;
    const wrap = btn.closest(".project-wrap");
    const open = !wrap.classList.contains("story-open");
    document.querySelectorAll(".project-wrap.story-open").forEach((w) => {
      w.classList.remove("story-open");
      w.querySelector(".story-toggle").setAttribute("aria-expanded", "false");
    });
    wrap.classList.toggle("story-open", open);
    btn.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const w = document.querySelector(".project-wrap.story-open");
    if (w) { w.classList.remove("story-open"); const b = w.querySelector(".story-toggle"); b.setAttribute("aria-expanded", "false"); b.focus(); }
  });

  /* ---------- Page: home ---------- */
  if (page === "home") {
    const portrait = $("#portrait");
    if (portrait && SITE.photo) portrait.innerHTML = `<img src="${esc(SITE.photo)}" alt="${esc(SITE.photoAlt)}">`;
    const list = $("#featured-projects");
    if (list) {
      let featured = PROJECTS.filter((p) => p.featured);
      if (!featured.length) featured = PROJECTS.slice(0, 3);
      featured = featured.slice(0, 6);
      list.className = "work-grid" + (featured.length === 1 ? " single" : "");
      list.innerHTML = featured.map(projectCard).join("") + (featured.length % 3 !== 0 ? soonCard() : "");
    }
    // Hero phones: a phone whose href is "#work" is pointed at its data-project (or the first project)
    document.querySelectorAll(".board-phone").forEach((ph) => {
      if (ph.getAttribute("href") !== "#work") return;
      const id = ph.dataset.project || (PROJECTS[0] && PROJECTS[0].id);
      if (id && PROJECTS.some((p) => p.id === id)) ph.href = "case-study.html?p=" + encodeURIComponent(id);
    });
    const posts = $("#latest-posts");
    if (posts) posts.innerHTML = POSTS.length ? `<div class="post-grid">${POSTS.slice(0, 3).map(postCard).join("")}</div>` : postsEmpty();

    // "My design thinking": tap a principle to show it in practice (hover/focus also shows it)
    // Personality cards (hero) and principle cards: tap to show the story (hover/focus also shows it)
    ["button.principle", "button.pcard"].forEach((sel) => document.querySelectorAll(sel).forEach((b) => b.addEventListener("click", () => {
      const open = b.getAttribute("aria-expanded") === "true";
      document.querySelectorAll(sel).forEach((x) => x.setAttribute("aria-expanded", "false"));
      b.setAttribute("aria-expanded", String(!open));
    })));

    // Paper plane follows scroll down the "From people to products" timeline
    const pathEl = $("#path-list"), plane = $("#path-plane");
    if (pathEl && plane) {
      const move = () => {
        const r = pathEl.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (innerHeight * 0.5 - r.top) / r.height));
        plane.style.top = (p * (r.height - 34)) + "px";
      };
      window.addEventListener("scroll", move, { passive: true });
      move();
    }

    // "From people to products": tabbed journey timeline (click, or arrow keys)
    const journey = $("[data-journey]");
    if (journey) {
      const tabs = [...journey.querySelectorAll('[role="tab"]')];
      const fill = journey.querySelector(".journey-fill");
      const select = (i, focus) => {
        tabs.forEach((t, j) => {
          const on = j === i;
          t.setAttribute("aria-selected", String(on));
          t.tabIndex = on ? 0 : -1;
          t.classList.toggle("done", j < i);
          document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
        });
        if (fill) fill.style.setProperty("--p", tabs.length > 1 ? i / (tabs.length - 1) : 1);
        if (focus) tabs[i].focus();
      };
      tabs.forEach((t, i) => {
        t.addEventListener("click", () => select(i));
        t.addEventListener("keydown", (e) => {
          const k = e.key;
          if (k === "ArrowRight" || k === "ArrowDown") { e.preventDefault(); select((i + 1) % tabs.length, true); }
          else if (k === "ArrowLeft" || k === "ArrowUp") { e.preventDefault(); select((i - 1 + tabs.length) % tabs.length, true); }
          else if (k === "Home") { e.preventDefault(); select(0, true); }
          else if (k === "End") { e.preventDefault(); select(tabs.length - 1, true); }
        });
      });
      select(Math.max(0, tabs.findIndex((t) => t.getAttribute("aria-selected") === "true")));
    }

    // Recruiter shortcut card
    const hire = $("#hire");
    if (hire && sessionStorage.getItem("hireClosed") !== "1") {
      const contact = $("#contact");
      const show = () => {
        const nearContact = contact && contact.getBoundingClientRect().top < innerHeight;
        hire.classList.toggle("show", window.scrollY > innerHeight * 0.9 && !nearContact && !hire.dataset.closed);
      };
      window.addEventListener("scroll", show, { passive: true });
      $(".hire-close", hire).addEventListener("click", () => { hire.dataset.closed = "1"; hire.classList.remove("show"); sessionStorage.setItem("hireClosed", "1"); });
    }
  }

  /* ---------- Page: work ---------- */
  if (page === "work") {
    const grid = $("#all-projects");
    const filters = $("#filters");
    const cats = {};
    PROJECTS.forEach((p) => (cats[p.category] = (cats[p.category] || 0) + 1));
    const names = Object.keys(cats).sort();
    const render = (cat) => {
      const items = cat === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === cat);
      grid.className = items.length === 1 ? "project-list" : "project-grid"; // one project reads better full-width
      grid.innerHTML = items.map(projectCard).join("");
      observeReveals();
    };
    if (filters && names.length > 1) {
      filters.innerHTML = ["All", ...names]
        .map((c, i) => `<button class="filter-btn" type="button" aria-pressed="${i === 0}" data-cat="${esc(c)}">${esc(c)}<span class="count">${c === "All" ? PROJECTS.length : cats[c]}</span></button>`)
        .join("");
      filters.addEventListener("click", (e) => {
        const b = e.target.closest(".filter-btn");
        if (!b) return;
        filters.querySelectorAll(".filter-btn").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        render(b.dataset.cat);
      });
    } else if (filters) filters.remove();
    render("All");
  }

  /* ---------- Page: blog ---------- */
  if (page === "blog") {
    const el = $("#all-posts");
    el.innerHTML = POSTS.length ? `<div class="post-grid">${POSTS.map(postCard).join("")}</div>` : postsEmpty();
  }

  /* ---------- Page: about & resume (shared data) ---------- */
  const chips = (arr) => (arr || []).map((s) => `<span class="chip">${esc(s)}</span>`).join("");
  const fill = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
  fill("skills-design", chips(SITE.designSkills));
  fill("skills-tools", chips(SITE.tools.concat(SITE.code || [])));
  fill("skills-soft", chips(SITE.softSkills));
  fill("experience-list", (SITE.experience || []).map((x) => `
    <li class="reveal">
      <div class="period">${esc(x.period)}<br><span class="muted">${esc(x.type)}</span></div>
      <div><h3>${esc(x.company)}</h3><p class="role">${esc(x.role)}</p>
      <ul>${x.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul></div>
    </li>`).join(""));
  fill("education-list", (SITE.education || []).map((x) => `
    <li class="reveal">
      <div class="period">${esc(x.period)}<br><span class="muted">${esc(x.place)}</span></div>
      <div><h3>${esc(x.school)}</h3><p class="role" style="margin-bottom:0">${esc(x.course)}</p></div>
    </li>`).join(""));
  fill("cert-list", (SITE.certifications || []).map((c) => `<li>${esc(c)}</li>`).join(""));
  fill("award-list", (SITE.awards || []).map((c) => `<li>${esc(c)}</li>`).join(""));
  fill("resume-summary", esc(SITE.summary));
  fill("project-list-resume", PROJECTS.map((p) => `
    <li class="reveal">
      <div class="period">${esc(fmtDate(p.date))}<br><span class="muted">${esc(p.category)}</span></div>
      <div><h3><a href="case-study.html?p=${encodeURIComponent(p.id)}" class="text-link" style="border:0">${esc(p.title)} →</a></h3>
      <p class="role" style="margin-bottom:0">${esc(p.summary)}</p></div>
    </li>`).join(""));

  /* ---------- Page: case study ---------- */
  if (page === "case-study") renderCaseStudy();

  function renderCaseStudy() {
    const id = new URLSearchParams(location.search).get("p");
    const idx = PROJECTS.findIndex((p) => p.id === id);
    const root = $("#case-study");
    if (idx < 0) {
      root.innerHTML = `<div class="container notfound"><p class="eyebrow">404</p><h1 class="h1" style="margin:16px 0 24px">That case study doesn't exist.</h1><a class="btn btn-primary" href="work.html">See all work ${ARROW}</a></div>`;
      document.title = "Case study not found — " + SITE.name;
      return;
    }
    const p = PROJECTS[idx];
    const next = PROJECTS[(idx + 1) % PROJECTS.length];

    // SEO for this page
    document.title = `${p.title} — UX/UI case study by ${SITE.name}`;
    setMeta("description", `${p.title}: ${p.summary} A ${p.category.toLowerCase()} UX/UI case study by ${SITE.name}, ${SITE.title}.`);
    setMeta("og:title", `${p.title} — UX/UI case study by ${SITE.name}`, true);
    setMeta("og:description", p.summary, true);
    if (/^https?:/.test(p.thumbnail)) setMeta("og:image", p.thumbnail, true);

    const DEFAULT_ORDER = [
      ["overview", "Project overview"], ["problem", "Problem statement"], ["goals", "Project goals"],
      ["role", "My role & responsibilities"], ["process", "Design process"], ["research", "Research & key insights"],
      ["persona", "User persona"], ["journey", "User journey"], ["ia", "Information architecture"],
      ["flows", "User flows"], ["wireframes", "Wireframes"], ["exploration", "UI exploration"],
      ["final", "Final UI designs"], ["prototype", "Prototype"], ["learnings", "Key learnings"]
    ];
    // A project can set its own section order and titles:
    //   sectionOrder: ["problem", "research", ...]   sectionTitles: { problem: "The problem" }
    const defaultTitles = Object.fromEntries(DEFAULT_ORDER);
    const titles = p.sectionTitles || {};
    const ORDER = (p.sectionOrder || DEFAULT_ORDER.map(([k]) => k))
      .map((k) => [k, titles[k] || defaultTitles[k] || k]);
    const S = p.sections || {};
    const present = ORDER.filter(([k]) => Array.isArray(S[k]) && S[k].some(hasContent));

    const m = p.meta || {};
    const metaItems = [["Role", m.role], ["Timeline", m.timeline], ["Platform", m.platform], ["Team", m.team], ["Tools", m.tools]].filter((x) => x[1]);
    const links = (p.links || []).map((l, i) => `<a class="btn ${i === 0 ? "btn-primary" : "btn-ghost"}" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} <span aria-hidden="true">↗</span></a>`).join("");

    root.innerHTML = `
      <header class="cs-head container">
        <a class="back-link" href="work.html">← All work</a>
        <div class="cs-tags"><span class="chip chip-accent">${esc(p.category)}</span>${(p.tags || []).map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
        <h1 class="h1">${esc(p.headline || p.title)}</h1>
        <p class="lead">${esc(p.summary)}</p>
        ${p.note ? `<p class="cs-note">${esc(p.note)}</p>` : ""}
        <dl class="cs-meta">${metaItems.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
        ${links ? `<div class="cs-links">${links}</div>` : ""}
        ${p.cover || p.thumbnail ? `<figure class="cs-cover"><img src="${esc(p.cover || p.thumbnail)}" alt="${esc(p.cover ? p.coverAlt || p.title : p.thumbnailAlt || p.title)}" data-zoom></figure>` : ""}
      </header>
      <div class="container cs-layout">
        <nav class="cs-toc" aria-label="On this page">
          <p>On this page</p>
          <ol>${present.map(([k, t], i) => `<li><a href="#${k}"><span>${String(i + 1).padStart(2, "0")}</span>${t}</a></li>`).join("")}</ol>
        </nav>
        <article class="cs-article">
          ${present.map(([k, t], i) => `
            <section class="cs-section" id="${k}" aria-labelledby="${k}-h">
              <div class="cs-section-head"><span class="num">${String(i + 1).padStart(2, "0")}</span><h2 id="${k}-h">${t}</h2></div>
              <div class="cs-body">${S[k].filter(hasContent).map(block).join("")}</div>
            </section>`).join("")}
          ${next && next.id !== p.id ? `
            <a class="cs-next" href="case-study.html?p=${encodeURIComponent(next.id)}">
              <div><p class="eyebrow">Next case study</p><h2>${esc(next.headline || next.title)} →</h2></div>
              <div class="project-media"><img src="${esc(next.thumbnail)}" alt="${esc(next.thumbnailAlt || next.title)}" loading="lazy"${next.thumbnailPosition ? ` style="object-position:${esc(next.thumbnailPosition)}"` : ""}></div>
            </a>` : ""}
        </article>
      </div>`;

    // TOC highlighting
    const links2 = [...document.querySelectorAll(".cs-toc a")];
    if ("IntersectionObserver" in window && links2.length) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) links2.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
        });
      }, { rootMargin: "-30% 0px -60% 0px" });
      document.querySelectorAll(".cs-section").forEach((s) => io.observe(s));
    }
  }

  function hasContent(b) {
    if (!b) return false;
    if (b.type === "image") return !!b.src;
    if (b.type === "gallery") return (b.items || []).some((x) => x.src);
    return true;
  }

  function block(b) {
    switch (b.type) {
      case "p": return `<p>${b.text}</p>`;
      case "lead": return `<p class="lead">${b.text}</p>`;
      case "h3": return `<h3>${esc(b.text)}</h3>`;
      case "list": return `<ul class="cs-list">${b.items.map((x) => `<li>${x}</li>`).join("")}</ul>`;
      case "stats": return `<div class="cs-stats">${b.items.map((x) => `<div><strong>${esc(x.value)}</strong><span>${esc(x.label)}</span></div>`).join("")}</div>`;
      case "cards": return `<div class="cs-cards" data-n="${b.items.length}">${b.items.map((x) => `<div class="cs-card">${x.kicker ? `<span class="kicker">${esc(x.kicker)}</span>` : ""}${x.title ? `<h4>${esc(x.title)}</h4>` : ""}<p>${x.text}</p></div>`).join("")}</div>`;
      case "quotes": return `<div class="cs-quotes">${b.items.map((x) => `<blockquote class="cs-quote"><p>“${esc(x.text)}”</p>${x.who ? `<cite>— ${esc(x.who)}</cite>` : ""}</blockquote>`).join("")}</div>`;
      case "callout": return `<div class="cs-callout">${b.title ? `<span class="kicker">${esc(b.title)}</span>` : ""}<p>${b.text}</p></div>`;
      case "bars": {
        const max = Math.max(...b.items.map((x) => x.value));
        return `<figure class="cs-bars" style="margin:0"><h4>${esc(b.question)}</h4>
          ${b.items.map((x) => `<div class="bar-row${x.value === max && max > 0 ? " top" : ""}"><span>${esc(x.label)}</span><span class="bar-track" aria-hidden="true"><span class="bar-fill" data-w="${x.value}"></span></span><span class="val">${x.value}%</span></div>`).join("")}
          ${b.note ? `<p class="note">${esc(b.note)}</p>` : ""}</figure>`;
      }
      case "image": return figure(b);
      case "gallery": {
        // data-n / --n let the CSS keep every screen in one row and avoid a lone screen on its own line
        const items = b.items.filter((x) => x.src);
        return `<div class="cs-gallery${b.size === "screens" ? " screens" : ""}" data-n="${items.length}" style="--n:${items.length}">${items.map(figure).join("")}</div>`;
      }
      case "phases": return `<div class="cs-phases">${b.items.map((x) => `<div class="cs-phase"><span class="label">${esc(x.label || "")}</span>${x.when ? `<span class="when">${esc(x.when)}</span>` : ""}<h4>${esc(x.title)}</h4><ul>${(x.items || []).map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div>`).join("")}</div>`;
      case "flows": return `<div class="cs-flows">${b.items.map((f) => `<div class="cs-flow"><h4>${esc(f.name)}</h4><ol>${f.steps.map((s) => `<li><strong>${esc(s.title)}</strong>${esc(s.text || "")}</li>`).join("")}</ol></div>`).join("")}</div>`;
      case "persona": return `
        <div class="cs-persona">
          <div class="persona-top"><div class="persona-avatar" aria-hidden="true">${b.image ? `<img src="${esc(b.image)}" alt="">` : esc(b.name[0])}</div>
            <div><h4>${esc(b.name)}</h4><p>${esc(b.tagline || "")}</p></div></div>
          <dl class="persona-facts">${(b.facts || []).map((f) => `<div><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`).join("")}</dl>
          ${b.bio ? `<div class="persona-bio"><p>${esc(b.bio)}</p></div>` : ""}
          <div class="persona-groups">${(b.groups || []).map((g) => `<div><h5>${esc(g.title)}</h5><ul>${g.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div>`).join("")}</div>
        </div>`;
      case "journey": return `
        <div class="cs-journey" tabindex="0" role="region" aria-label="User journey map (scrolls sideways)"><table>
          <thead><tr><th scope="col"><span class="sr-only">Row</span></th>${b.stages.map((s, i) => `<th scope="col"><span class="n">Stage ${i + 1}</span>${esc(s.stage)}</th>`).join("")}</tr></thead>
          <tbody>
            <tr><th scope="row">Doing</th>${b.stages.map((s) => `<td>${esc(s.doing)}</td>`).join("")}</tr>
            <tr class="pain"><th scope="row">Pain point</th>${b.stages.map((s) => `<td>${esc(s.pain)}</td>`).join("")}</tr>
            <tr class="opp"><th scope="row">Opportunity</th>${b.stages.map((s) => `<td>${esc(s.opportunity)}</td>`).join("")}</tr>
          </tbody></table></div>`;
      case "tree": {
        const sub = (arr) => arr && arr.length ? `<ul>${arr.map((c) => `<li>${c.children ? `<span class="parent">${esc(c.label)}</span>${sub(c.children)}` : esc(c.label)}</li>`).join("")}</ul>` : "";
        return `<div class="cs-tree"><span class="tree-root">${esc(b.root)}</span><div class="tree-cols">${b.children.map((c) => `<div class="tree-col"><strong>${esc(c.label)}</strong>${sub(c.children)}</div>`).join("")}</div></div>`;
      }
      case "swatches": return `<div class="cs-swatches" data-n="${b.items.length}">${b.items.map((s) => `<div class="swatch"><i style="background:${esc(s.hex)}"></i><div>${esc(s.name)}<br><code>${esc(s.hex)}</code></div></div>`).join("")}</div>`;
      case "compare": return `<div class="cs-compare">${b.items.map((c) => `<div class="compare-row"><div class="t">${esc(c.title)}</div><div class="b">${esc(c.before)}</div><div class="a">${esc(c.after)}</div></div>`).join("")}</div>`;
      case "links": return `<div class="btn-row">${b.items.map((l) => `<a class="btn btn-primary" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} <span aria-hidden="true">↗</span></a>`).join("")}</div>`;
      default: return "";
    }
  }

  function figure(x) {
    return `<figure class="cs-figure${x.size === "medium" ? " medium" : ""}"><div class="frame" tabindex="0" role="button" aria-label="Enlarge image: ${esc(x.alt)}"><img src="${esc(x.src)}" alt="${esc(x.alt || "")}" loading="lazy" decoding="async" data-zoom></div>${x.caption ? `<figcaption>${esc(x.caption)}</figcaption>` : ""}</figure>`;
  }

  function setMeta(name, content, prop) {
    const sel = prop ? `meta[property="${name}"]` : `meta[name="${name}"]`;
    let m = document.head.querySelector(sel);
    if (!m) { m = document.createElement("meta"); m.setAttribute(prop ? "property" : "name", name); document.head.appendChild(m); }
    m.setAttribute("content", content);
  }

  /* ---------- Lightbox ---------- */
  const dialog = document.createElement("dialog");
  dialog.className = "lightbox";
  dialog.innerHTML = `<button class="lb-close" type="button">Close ✕</button><div class="lb-inner"><img alt=""></div>`;
  document.body.appendChild(dialog);
  const openZoom = (img) => {
    if (!dialog.showModal) return window.open(img.currentSrc || img.src, "_blank");
    const big = $("img", dialog);
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    dialog.showModal();
  };
  dialog.addEventListener("click", (e) => { if (e.target === dialog || e.target.classList.contains("lb-inner") || e.target.classList.contains("lb-close")) dialog.close(); });
  document.addEventListener("click", (e) => {
    const img = e.target.closest("[data-zoom]") || (e.target.closest(".cs-figure .frame") && e.target.closest(".cs-figure .frame").querySelector("img"));
    if (img) openZoom(img);
  });
  document.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches(".cs-figure .frame")) { e.preventDefault(); openZoom(e.target.querySelector("img")); }
  });

  /* ---------- Reveal on scroll ---------- */
  function observeReveals() {
    const els = document.querySelectorAll(".reveal:not(.in), .bar-fill:not(.done)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => { el.classList.add("in"); if (el.dataset.w) el.style.width = el.dataset.w + "%"; });
      return;
    }
    io = io || new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        el.classList.add("in");
        if (el.dataset.w) { el.style.width = el.dataset.w + "%"; el.classList.add("done"); }
        io.unobserve(el);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    els.forEach((el) => io.observe(el));
  }
  observeReveals();
})();
