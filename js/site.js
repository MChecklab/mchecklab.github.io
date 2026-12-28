(function () {
  const data = window.SITE_DATA;
  if (!data) return;

  const zh = window.ZH_I18N || { nav: {}, meta: {}, ui: {}, strings: {} };
  const STORAGE_THEME = "lab_theme";
  const STORAGE_LANG = "lab_lang";
  const pageId = document.body.dataset.page || "home";
  const rootPrefix = document.body.dataset.root || "";
  const activeNavId = pageId === "tool" ? "artifacts" : pageId;

  // English is the default; Chinese is opt-in via the top-right toggle button.
  let currentLang = localStorage.getItem(STORAGE_LANG) === "zh" ? "zh" : "en";

  function tr(text) {
    if (text == null || currentLang !== "zh") return text || "";
    return (zh.ui && zh.ui[text]) || (zh.strings && zh.strings[text]) || text;
  }

  function resolvePath(path) {
    if (!path) return "";
    if (/^(https?:|mailto:|#)/.test(path)) return path;
    return rootPrefix + path;
  }

  function getTheme() {
    const saved = localStorage.getItem(STORAGE_THEME);
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function formatEmail(email) {
    return String(email || "").replace(/@/g, "##");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function highlightFaculty(authors) {
    return escapeHtml(authors).replace(
      /\b(Geguang Pu|Jianwen Li)\b/g,
      "<strong>$1</strong>"
    );
  }

  function renderInlineLinks(links) {
    if (!links || !links.length) return "";
    return links
      .filter((l) => l && l.url)
      .map((l) => {
        const href = resolvePath(l.url);
        const external = !l.internal && /^https?:/.test(l.url);
        const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : "";
        const label =
          currentLang === "zh" && l.label === "Results"
            ? (zh.ui && zh.ui.ResultsLink) || l.label
            : tr(l.label);
        return `<a href="${escapeHtml(href)}"${attrs}>${escapeHtml(label)}</a>`;
      })
      .join(" ");
  }

  function sunIcon() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  }

  function moonIcon() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }

  function menuIcon() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.innerHTML = theme === "dark" ? sunIcon() : moonIcon();
      btn.setAttribute("aria-label", tr("Toggle color theme"));
      btn.setAttribute("title", tr("Toggle color theme"));
    }
  }

  function renderHeader() {
    const header = document.getElementById("site-header");
    if (!header) return;

    const navLinks = data.nav
      .map((item) => {
        const label = currentLang === "zh" ? (zh.nav[item.id] || item.label) : item.label;
        return `<a href="${escapeHtml(resolvePath(item.href))}" class="${
          item.id === activeNavId ? "active" : ""
        }">${escapeHtml(label)}</a>`;
      })
      .join("");

    const uniAlt =
      currentLang === "zh"
        ? zh.meta.universityAlt || data.meta.universityLogo.alt
        : data.meta.universityLogo.alt;

    const uniLogo =
      data.meta.universityLogo && data.meta.universityLogo.src
        ? `<a class="uni-logo-link" href="${escapeHtml(
            data.meta.universityLogo.url || "https://www.ecnu.edu.cn/"
          )}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(
            uniAlt
          )}"><img class="uni-logo" src="${escapeHtml(
            resolvePath(data.meta.universityLogo.src)
          )}" alt="${escapeHtml(uniAlt)}" /></a>`
        : "";

    const labName =
      currentLang === "zh" ? zh.meta.labName || data.meta.labName : data.meta.labName;

    header.innerHTML = `
      <div class="container header-inner">
        <a class="brand" href="${escapeHtml(resolvePath("index.html"))}" title="${escapeHtml(
          labName
        )}"><img src="${escapeHtml(resolvePath(data.meta.wordmark))}"
          alt="${escapeHtml(data.meta.brand)}" width="634" height="108" /></a>
        <div class="header-right">
          <nav class="site-nav" id="site-nav" aria-label="Primary">${navLinks}</nav>
          <div class="controls">
            <button type="button" class="icon-btn" id="lang-toggle">${
              currentLang === "zh" ? "EN" : "中文"
            }</button>
            <button type="button" class="icon-btn" id="theme-toggle" aria-label="${escapeHtml(
              tr("Toggle color theme")
            )}"></button>
            ${uniLogo}
            <button type="button" class="icon-btn menu-btn" id="menu-toggle" aria-label="${escapeHtml(
              tr("Toggle menu")
            )}" aria-expanded="false">${menuIcon()}</button>
          </div>
        </div>
      </div>
    `;

    applyTheme(getTheme());

    document.getElementById("lang-toggle").addEventListener("click", () => {
      currentLang = currentLang === "zh" ? "en" : "zh";
      localStorage.setItem(STORAGE_LANG, currentLang);
      renderAll();
    });

    document.getElementById("theme-toggle").addEventListener("click", () => {
      const next =
        document.documentElement.getAttribute("data-theme") === "dark"
          ? "light"
          : "dark";
      localStorage.setItem(STORAGE_THEME, next);
      applyTheme(next);
    });

    const menuBtn = document.getElementById("menu-toggle");
    const siteNav = document.getElementById("site-nav");
    menuBtn.addEventListener("click", () => {
      const open = siteNav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  function renderFooter() {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    const affiliation =
      currentLang === "zh"
        ? zh.meta.affiliation || data.meta.affiliation
        : data.meta.affiliation;
    const labName =
      currentLang === "zh" ? zh.meta.labName || data.meta.labName : data.meta.labName;
    const sep = currentLang === "zh" ? "。" : ". ";

    footer.innerHTML = `
      <div class="container footer-simple">
        <p>${escapeHtml(affiliation)}</p>
        <p>${escapeHtml(labName)} &copy; ${escapeHtml(
      data.meta.copyrightYear
    )} ${escapeHtml(data.meta.brand)}${sep}${escapeHtml(
      tr("Static template inspired by")
    )} <a href="https://www.allanlab.org/" target="_blank" rel="noopener noreferrer">Allan Lab</a>.</p>
        <p><a href="https://github.com/MChecklab" target="_blank" rel="noopener noreferrer">GitHub Organization (MChecklab)</a> &middot; <a href="https://github.com/MChecklab/mchecklab.github.io" target="_blank" rel="noopener noreferrer">Site Repository</a></p>
      </div>
    `;
  }

  let carouselTimer = null;

  function directionNumber(i) {
    return String(i + 1).padStart(2, "0");
  }

  function researchImage(direction) {
    return `<img class="research-art" src="${escapeHtml(resolvePath(direction.image))}"
      width="1536" height="1024" alt="${escapeHtml(tr(direction.alt))}" />`;
  }

  function renderCarousel(directions) {
    if (!directions.length) return "";
    const items = directions.map((d, i) => `
        <div class="carousel-slide${i === 0 ? " active" : ""}">
          <div class="carousel-stage">${researchImage(d)}</div>
          <a class="carousel-caption" href="research.html#${escapeHtml(d.id)}">
            <span class="figure-number">${tr("Fig.")} ${directionNumber(i)}</span>
            <span>${escapeHtml(tr(d.caption || d.title))}</span>
          </a>
        </div>`).join("");
    const dots = directions.map((d, i) => `
      <button type="button" class="carousel-dot" aria-current="${i === 0}"
        aria-label="${escapeHtml(tr(d.title))}"></button>`).join("");
    return `
      <div class="carousel-wrap" id="home-carousel">
        ${items}
        ${directions.length > 1 ? `
          <div class="carousel-controls">
            <button type="button" class="carousel-btn carousel-prev" aria-label="${tr("Previous illustration")}">←</button>
            ${dots}
            <button type="button" class="carousel-btn carousel-next" aria-label="${tr("Next illustration")}">→</button>
          </div>
        ` : ""}
      </div>`;
  }

  function bindCarousel(root) {
    if (carouselTimer) {
      clearInterval(carouselTimer);
      carouselTimer = null;
    }
    const wrap = root.querySelector("#home-carousel");
    if (!wrap) return;
    const slides = wrap.querySelectorAll(".carousel-slide");
    if (slides.length <= 1) return;
    const dots = wrap.querySelectorAll(".carousel-dot");
    let idx = 0;

    function go(next) {
      idx = (next + slides.length) % slides.length;
      slides.forEach((el, i) => {
        el.classList.toggle("active", i === idx);
        dots[i].setAttribute("aria-current", String(i === idx));
      });
    }

    function startAuto() {
      if (
        wrap.matches(":hover, :focus-within") ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }
      stopAuto();
      carouselTimer = setInterval(() => go(idx + 1), 5500);
    }

    function stopAuto() {
      if (carouselTimer) {
        clearInterval(carouselTimer);
        carouselTimer = null;
      }
    }

    wrap.querySelector(".carousel-prev").addEventListener("click", () => go(idx - 1));
    wrap.querySelector(".carousel-next").addEventListener("click", () => go(idx + 1));
    dots.forEach((dot, i) => dot.addEventListener("click", () => go(i)));
    wrap.addEventListener("mouseenter", stopAuto);
    wrap.addEventListener("mouseleave", startAuto);
    wrap.addEventListener("focusin", stopAuto);
    wrap.addEventListener("focusout", startAuto);
    startAuto();
  }

  function renderHome(main) {
    const welcome =
      currentLang === "zh"
        ? zh.meta.welcomeTitle || data.meta.welcomeTitle
        : data.meta.welcomeTitle;
    const introList =
      currentLang === "zh" && zh.meta.introParagraphs
        ? zh.meta.introParagraphs
        : data.meta.introParagraphs;
    const university = data.meta.universityLogo;
    const name = currentLang === "zh" ? zh.meta.universityAlt || university.alt : university.alt;
    const universityLink = `<a href="${escapeHtml(university.url)}">${escapeHtml(name)}</a>`;
    const intros = introList.map((p) => {
      const text = escapeHtml(p)
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
        .replace("{university}", universityLink);
      return `<p>${text}</p>`;
    }).join("");
    const recruit =
      currentLang === "zh"
        ? zh.meta.recruitmentCallout || data.meta.recruitmentCallout
        : data.meta.recruitmentCallout;
    const recruitLink =
      currentLang === "zh"
        ? zh.meta.recruitmentLinkText || data.meta.recruitmentLinkText
        : data.meta.recruitmentLinkText;

    const logosHtml =
      data.meta.logos && data.meta.logos.length
        ? `<div class="logo-row">${data.meta.logos
            .map((l) => {
              const img = `<img src="${escapeHtml(resolvePath(l.src))}" alt="${escapeHtml(
                l.alt || ""
              )}" />`;
              return l.url
                ? `<a href="${escapeHtml(
                    l.url
                  )}" target="_blank" rel="noopener noreferrer">${img}</a>`
                : img;
            })
            .join("")}</div>`
        : "";

    const newsItems = data.news
      .slice(0, 4)
      .map((n) => {
        const tagClass = n.tag ? `news-tag tag-${n.tag.toLowerCase()}` : "";
        const tagHtml = n.tag
          ? `<span class="${tagClass}">${escapeHtml(tr(n.tag))}</span>`
          : "";
        return `
        <div class="news-entry${n.highlight === "award" ? " news-award" : ""}">
          <div class="news-meta">
            ${tagHtml}
            <span class="news-date">${escapeHtml(n.date)}</span>
          </div>
          <div class="news-text">${escapeHtml(tr(n.text))}</div>
          ${
            n.links && n.links.length
              ? `<div class="news-links inline-links">${renderInlineLinks(n.links)}</div>`
              : ""
          }
        </div>`;
      })
      .join("");

    const directionsHtml = data.research
      .map(
        (d, i) => `
        <a class="home-dir-card" href="research.html#${escapeHtml(d.id)}">
          <span class="direction-number">${directionNumber(i)}</span>
          <div class="home-dir-title">${escapeHtml(tr(d.title))}</div>
          <div class="home-dir-desc">${escapeHtml(tr(d.summary))}</div>
        </a>`
      )
      .join("");

    const highlightsHtml = (data.meta.homeHighlights || [])
      .map(
        (h) => `
        <a class="home-hl-card${h.isAward ? " is-award" : ""}" href="${escapeHtml(h.href)}">
          <div class="home-hl-label">${escapeHtml(h.icon)} ${escapeHtml(tr(h.label))}</div>
          <div class="home-hl-text">${escapeHtml(tr(h.text))}</div>
        </a>`
      )
      .join("");

    const previewPeople = [
      ...(data.people.faculty || []).map((m) => ({ ...m, tag: currentLang === "zh" ? "教授" : "Faculty" })),
      ...(data.people.postdocs || []).map((m) => ({ ...m, tag: currentLang === "zh" ? "博士后" : "Postdoc" })),
      ...(data.people.phdStudents || []).map((m) => ({ ...m, tag: currentLang === "zh" ? "博士生" : "Ph.D." }))
    ];
    const peopleRowHtml = previewPeople
      .map((m) => {
        const imgClass = m.isAvatarPlaceholder ? "home-person-img is-avatar" : "home-person-img";
        return `
        <a class="home-person" href="people.html" title="${escapeHtml(tr(m.name))}">
          <img class="${imgClass}" src="${escapeHtml(resolvePath(m.photo))}" alt="${escapeHtml(
          m.name
        )}" />
          <span class="home-person-name">${escapeHtml(
            currentLang === "zh" && tr(m.name).includes("（")
              ? tr(m.name).split("（")[0]
              : m.name
          )}</span>
          <span class="home-person-tag">${escapeHtml(m.tag)}</span>
        </a>`;
      })
      .join("");

    main.innerHTML = `
      <div class="home-grid">
        <div class="home-main">
          <h1>${escapeHtml(welcome)}</h1>
          ${intros}
          ${renderCarousel(data.research)}
          ${logosHtml}
        </div>
        <aside class="news-well" aria-label="${escapeHtml(tr("News"))}">
          <h4>${escapeHtml(tr("News"))}</h4>
          ${newsItems}
          <p class="news-more"><a href="others.html#news">${escapeHtml(
            tr("... see all News")
          )}</a></p>
        </aside>
      </div>

      <section class="home-section">
        <div class="home-section-head">
          <h2>${escapeHtml(tr("Research Directions"))}</h2>
          <a href="research.html">${escapeHtml(
            currentLang === "zh" ? "查看全部 →" : "View all →"
          )}</a>
        </div>
        <div class="home-dir-grid">${directionsHtml}</div>
      </section>

      <section class="home-section">
        <div class="home-section-head">
          <h2>${escapeHtml(currentLang === "zh" ? "核心成果" : "Highlights")}</h2>
          <a href="artifacts.html">${escapeHtml(
            currentLang === "zh" ? "查看全部 →" : "View all →"
          )}</a>
        </div>
        <div class="home-hl-grid">${highlightsHtml}</div>
      </section>

      <section class="home-section">
        <div class="home-section-head">
          <h2>${escapeHtml(tr("People"))}</h2>
          <a href="people.html">${escapeHtml(
            currentLang === "zh" ? "查看全部 →" : "View all →"
          )}</a>
        </div>
        <div class="home-people-row">${peopleRowHtml}</div>
      </section>

      <p class="home-callout">
        ${escapeHtml(recruit)}
        <a href="others.html#collaboration">${escapeHtml(recruitLink)}</a>${
          currentLang === "zh" ? "。" : "."
        }
      </p>
    `;

    bindCarousel(main);
  }

  function renderResearch(main) {
    const sections = data.research.map((d, i) => {
      const items = d.items.map((item) => `
        <div>
          <dt>${escapeHtml(tr(item.name))}</dt>
          <dd>${escapeHtml(tr(item.note))}</dd>
        </div>`).join("");

      return `
        <section id="${escapeHtml(d.id)}" class="research-direction">
          <div class="research-overview">
            <h2><span class="direction-number">${directionNumber(i)}</span>${escapeHtml(tr(d.title))}</h2>
            <p>${escapeHtml(tr(d.summary))}</p>
          </div>
          ${researchImage(d)}
          <dl class="research-topics">${items}</dl>
          <div class="inline-links">${renderInlineLinks(d.links)}</div>
        </section>`;
    }).join("");

    main.innerHTML = `
      <h1>${escapeHtml(tr("Research Directions"))}</h1>
      ${sections}
    `;
  }

  function renderMemberCards(list, isSmall, singleCol, groupKey) {
    if (!list || !list.length) return `<p class="placeholder-text">—</p>`;
    const cards = list
      .map((m, idx) => {
        const initials = m.name
          .split(" ")
          .map((w) => w[0])
          .join("")
          .slice(0, 2);

        const photoClass = [
          "member-photo",
          isSmall ? "sm" : "lg",
          m.isAvatarPlaceholder ? "is-avatar" : ""
        ]
          .filter(Boolean)
          .join(" ");
        const photoStyle = m.photoPos
          ? ` style="object-position:${escapeHtml(m.photoPos)}"`
          : "";
        const photoInner = m.photo
          ? `<img class="${photoClass}" src="${escapeHtml(
              resolvePath(m.photo)
            )}" alt="${escapeHtml(m.name)}"${photoStyle} />`
          : `<div class="${photoClass}" aria-hidden="true">${escapeHtml(initials)}</div>`;

        const links = [...(m.links || [])];
        const linksHtml = renderInlineLinks(links);
        const emailBtn = m.email
          ? `<button type="button" class="inline-link-btn" data-group="${groupKey}" data-idx="${idx}">${escapeHtml(
              tr("E-mail")
            )}</button>`
          : "";
        const actionsHtml = [linksHtml, emailBtn].filter(Boolean).join(" ");

        const roleLabel = tr(m.shortRole || m.role);

        return `
          <div class="member-card${isSmall ? "" : " is-faculty"}">
            <button type="button" class="member-trigger" data-group="${groupKey}" data-idx="${idx}" aria-label="${escapeHtml(
          tr(m.name)
        )}">${photoInner}</button>
            <div class="member-body">
              <h4 class="${m.isPlaceholder ? "placeholder-text" : ""}">
                <button type="button" class="member-name-btn" data-group="${groupKey}" data-idx="${idx}">${escapeHtml(
          tr(m.name)
        )}</button>
              </h4>
              <p class="member-role">${escapeHtml(roleLabel)}</p>
              ${
                actionsHtml
                  ? `<div class="inline-links">${actionsHtml}</div>`
                  : ""
              }
            </div>
          </div>`;
      })
      .join("");

    return `<div class="team-grid${singleCol ? " single-col" : ""}">${cards}</div>`;
  }

  function openMemberModal(person) {
    let overlay = document.getElementById("member-modal-overlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "member-modal-overlay";
      overlay.className = "modal-overlay";
      overlay.setAttribute("role", "dialog");
      overlay.setAttribute("aria-modal", "true");
      document.body.appendChild(overlay);
    }

    const photoClass = [
      "modal-photo",
      person.isAvatarPlaceholder ? "is-avatar" : ""
    ]
      .filter(Boolean)
      .join(" ");
    const photoStyle = person.photoPos
      ? ` style="object-position:${escapeHtml(person.photoPos)}"`
      : "";

    const rows = [
      {
        label: tr("Name"),
        value: `<strong>${escapeHtml(tr(person.name))}</strong>`
      },
      {
        label: tr("Role"),
        value: escapeHtml(tr(person.role))
      }
    ];

    if (person.email) {
      rows.push({
        label: tr("E-mail"),
        value: escapeHtml(formatEmail(person.email))
      });
    }

    if (person.researchArea) {
      rows.push({
        label: tr("Research Area"),
        value: escapeHtml(tr(person.researchArea))
      });
    }

    if (person.bio) {
      rows.push({
        label: tr("Bio"),
        value: escapeHtml(tr(person.bio))
      });
    }

    if (person.links && person.links.length) {
      rows.push({
        label: tr("Links"),
        value: `<div class="inline-links">${renderInlineLinks(person.links)}</div>`
      });
    }

    const kvHtml = rows
      .map(
        (r) => `
        <div class="modal-kv-row">
          <span class="modal-kv-label">${escapeHtml(r.label)}:</span>
          <span class="modal-kv-value">${r.value}</span>
        </div>`
      )
      .join("");

    overlay.innerHTML = `
      <div class="modal-dialog">
        <button type="button" class="modal-close" id="modal-close-btn" aria-label="${escapeHtml(
          tr("Close")
        )}">&times;</button>
        <div class="modal-layout">
          ${
            person.photo
              ? `<img class="${photoClass}" src="${escapeHtml(
                  resolvePath(person.photo)
                )}" alt="${escapeHtml(person.name)}"${photoStyle} />`
              : ""
          }
          <div class="modal-kv">${kvHtml}</div>
        </div>
      </div>
    `;

    overlay.classList.add("open");
    document.body.style.overflow = "hidden";

    function close() {
      overlay.classList.remove("open");
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    }

    function onKey(e) {
      if (e.key === "Escape") close();
    }

    overlay.onclick = (e) => {
      if (e.target === overlay) close();
    };
    const closeBtn = document.getElementById("modal-close-btn");
    if (closeBtn) closeBtn.onclick = close;
    document.addEventListener("keydown", onKey);
  }

  function renderAlumniGroup(title, list) {
    const content =
      list && list.length
        ? `<ul class="alumni-list">${list
            .map(
              (a) => `
              <li>
                <strong>${escapeHtml(a.name)}</strong>${
                a.year ? ` (${escapeHtml(a.year)})` : ""
              }${
                a.links && a.links.length
                  ? ` <span class="news-links">${renderInlineLinks(a.links)}</span>`
                  : ""
              }
              </li>`
            )
            .join("")}</ul>`
        : `<p class="placeholder-text">—</p>`;

    return `
      <div class="alumni-group">
        <h3>${escapeHtml(tr(title))}</h3>
        ${content}
      </div>`;
  }

  function renderPeople(main) {
    const alumni = data.people.alumni || { phd: [], master: [], undergrad: [] };

    main.innerHTML = `
      <h1>${escapeHtml(tr("People"))}</h1>

      <h2>${escapeHtml(tr("Faculty"))}</h2>
      ${renderMemberCards(data.people.faculty, false, true, "faculty")}

      <h2>${escapeHtml(tr("Postdocs"))}</h2>
      ${renderMemberCards(data.people.postdocs, true, false, "postdocs")}

      <h2>${escapeHtml(tr("Ph.D. Students"))}</h2>
      ${renderMemberCards(data.people.phdStudents, true, false, "phdStudents")}

      <h2>${escapeHtml(tr("Master Students"))}</h2>
      ${renderMemberCards(data.people.masterStudents, true, false, "masterStudents")}

      <h2>${escapeHtml(tr("Alumni"))}</h2>
      <div class="alumni-grid">
        ${renderAlumniGroup("Ph.D. Graduates", alumni.phd)}
        ${renderAlumniGroup("Master Graduates", alumni.master)}
        ${renderAlumniGroup("Undergraduates", alumni.undergrad)}
      </div>
    `;

    main.querySelectorAll("[data-group][data-idx]").forEach((el) => {
      el.addEventListener("click", () => {
        const list = data.people[el.dataset.group];
        const person = list && list[Number(el.dataset.idx)];
        if (person) openMemberModal(person);
      });
    });
  }

  function renderArtifacts(main) {
    const flagshipHtml = data.flagshipTools
      .map((tool) => {
        const iconHtml = tool.icon
          ? `<a class="tool-icon-link" href="${escapeHtml(tool.page)}" aria-label="${escapeHtml(
              tr(tool.name)
            )}"><img class="tool-icon" src="${escapeHtml(
              resolvePath(tool.icon)
            )}" alt="${escapeHtml(tr(tool.name))}" /></a>`
          : "";

        const awardsLine =
          tool.shortAwards && tool.shortAwards.length
            ? `<div class="flagship-awards">${tool.shortAwards
                .map((a) => `<span>${escapeHtml(tr(a))}</span>`)
                .join("")}</div>`
            : "";

        const papersLine =
          tool.paperLinks && tool.paperLinks.length
            ? `<div class="flagship-papers">
                <span class="flagship-papers-label">${escapeHtml(
                  currentLang === "zh" ? "论文：" : "Papers:"
                )}</span>
                <span class="inline-links">${renderInlineLinks(tool.paperLinks)}</span>
              </div>`
            : "";

        const links = [
          { label: "Details →", url: tool.page, internal: true },
          ...(tool.links || []).slice(0, 1)
        ];

        return `
          <article class="flagship-item">
            <div class="flagship-top">
              ${iconHtml}
              <div class="flagship-title-wrap">
                <h3 class="flagship-name"><a href="${escapeHtml(tool.page)}">${escapeHtml(
          tr(tool.name)
        )}</a></h3>
                <span class="flagship-category">${escapeHtml(tr(tool.category))}</span>
              </div>
            </div>
            <p class="flagship-summary">${escapeHtml(tr(tool.summary))}</p>
            ${awardsLine}
            ${papersLine}
            <div class="flagship-foot inline-links">${renderInlineLinks(links)}</div>
          </article>`;
      })
      .join("");

    const otherHtml = data.otherTools
      .map(
        (tool) => `
        <li class="other-tool-item">
          ${
            tool.url
              ? `<a href="${escapeHtml(
                  tool.url
                )}" target="_blank" rel="noopener noreferrer"><strong>${escapeHtml(
                  tool.name
                )}</strong></a>`
              : `<strong>${escapeHtml(tool.name)}</strong>`
          }
          &mdash; ${escapeHtml(tr(tool.desc))}
        </li>`
      )
      .join("");

    main.innerHTML = `
      <h1>${escapeHtml(tr("Artifacts"))}</h1>
      <p>${escapeHtml(tr("Explore the verification tools and model checkers developed at MChecklab."))}</p>

      <h2>${escapeHtml(tr("Flagship Tools"))}</h2>
      <div class="flagship-list">${flagshipHtml}</div>

      <h2>${escapeHtml(tr("Other Tools"))}</h2>
      <ul class="plain-list other-tools-list">${otherHtml}</ul>
    `;
  }

  function renderToolPage(main) {
    const toolId = document.body.dataset.tool || "";
    const tool = (data.flagshipTools || []).find((x) => x.id === toolId);
    if (!tool) {
      main.innerHTML = `
        <p><a href="${escapeHtml(resolvePath("artifacts.html"))}">${escapeHtml(
        tr("← Artifacts")
      )}</a></p>
        <h1>Tool not found</h1>
      `;
      return;
    }

    document.title = `${tr(tool.name)} · ${data.meta.brand}`;

    const awardsHtml = (tool.awards || [])
      .map(
        (a) =>
          `<li class="${a.isPlaceholder ? "placeholder-text" : ""}">${escapeHtml(
            tr(a.text)
          )}</li>`
      )
      .join("");

    const diagram = tool.overviewFigure;
    let overviewFig = "";
    if (diagram && diagram.src) {
      const src = escapeHtml(resolvePath(diagram.src));
      const img = `<img src="${src}" alt="${escapeHtml(tr(diagram.alt || tool.name))}" />`;
      const fullSize = `href="${src}" target="_blank" rel="noopener"`;
      const caption = escapeHtml(tr(diagram.caption));
      const zoom = diagram.fullSize
        ? `<a ${fullSize}>${escapeHtml(tr("View full-size diagram"))}</a>`
        : "";
      overviewFig = `<figure class="tool-arch-fig${diagram.lineart ? " is-lineart" : ""}">
        ${diagram.fullSize ? `<a ${fullSize} tabindex="-1">${img}</a>` : img}
        ${caption || zoom ? `<figcaption>${[caption, zoom].filter(Boolean).join(" ")}</figcaption>` : ""}
      </figure>`;
    }

    const archFig =
      tool.architecture && tool.architecture.figure && tool.architecture.figure.src
        ? `<figure class="tool-arch-fig${
            tool.architecture.figure.lineart ? " is-lineart" : ""
          }">
            <img src="${escapeHtml(
              resolvePath(tool.architecture.figure.src)
            )}" alt="${escapeHtml(tool.architecture.figure.alt || tool.name)}" />
            ${
              tool.architecture.figure.caption
                ? `<figcaption>${escapeHtml(
                    tr(tool.architecture.figure.caption)
                  )}</figcaption>`
                : ""
            }
          </figure>`
        : !overviewFig
        ? `<div class="figure-placeholder">${escapeHtml(
            tr(
              "Architecture diagram placeholder — add an image to assets/ and set flagshipTools[].architecture.figure in js/data/tools.js."
            )
          )}</div>`
        : "";

    const resultsTableHtml = tool.resultsTable
      ? `<section>
          <h2>${escapeHtml(tr("Results"))}</h2>
          <p class="table-caption">${escapeHtml(tr(tool.resultsTable.caption))}</p>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>${tool.resultsTable.headers
                  .map((h) => `<th>${escapeHtml(h)}</th>`)
                  .join("")}</tr>
              </thead>
              <tbody>
                ${tool.resultsTable.rows
                  .map(
                    (row, rIdx) =>
                      `<tr class="${
                        rIdx === tool.resultsTable.rows.length - 1 ? "total-row" : ""
                      }">${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
          ${
            tool.resultsTable.note
              ? `<p class="table-note">${escapeHtml(tr(tool.resultsTable.note))}</p>`
              : ""
          }
        </section>`
      : "";

    const archComponents =
      tool.architecture && tool.architecture.components
        ? `<ul class="plain-list">${tool.architecture.components
            .map((c) => `<li>${escapeHtml(tr(c))}</li>`)
            .join("")}</ul>`
        : "";

    const verdictsHtml = (tool.verdicts || [])
      .map(
        (v) => `<li><strong>${escapeHtml(v.label)}</strong> — ${escapeHtml(tr(v.text))}</li>`
      )
      .join("");

    const updatesHtml = (tool.updates || [])
      .map(
        (u) => `
        <li class="update-item${u.isPlaceholder ? " placeholder-text" : ""}">
          <span class="update-date">${escapeHtml(u.date)}</span>
          <span>${escapeHtml(tr(u.text))}${
            u.links && u.links.length
              ? ` <span class="news-links">${renderInlineLinks(u.links)}</span>`
              : ""
          }</span>
        </li>`
      )
      .join("");

    const papersHtml =
      tool.relatedPapers && tool.relatedPapers.length
        ? `<section>
            <h2>${escapeHtml(tr("Related Publications"))}</h2>
            <ul class="related-paper-list">${tool.relatedPapers
              .map((p) => {
                if (typeof p === "string") {
                  return `<li class="related-paper-item">${escapeHtml(p)}</li>`;
                }
                return `<li class="related-paper-item">
                  <div class="pub-title">${escapeHtml(p.title)}</div>
                  ${p.meta ? `<div class="pub-authors">${escapeHtml(p.meta)}</div>` : ""}
                  ${
                    p.links && p.links.length
                      ? `<div class="inline-links pub-actions">${renderInlineLinks(
                          p.links
                        )}</div>`
                      : ""
                  }
                </li>`;
              })
              .join("")}</ul>
          </section>`
        : "";

    main.innerHTML = `
      <p class="breadcrumb"><a href="${escapeHtml(
        resolvePath("artifacts.html")
      )}">${escapeHtml(tr("← Artifacts"))}</a></p>

      <div class="tool-header">
        <div class="tool-title-row">
          ${
            tool.icon
              ? `<img class="tool-icon-lg" src="${escapeHtml(
                  resolvePath(tool.icon)
                )}" alt="${escapeHtml(tr(tool.name))}" />`
              : ""
          }
          <div>
            <h1>${escapeHtml(tr(tool.name))}</h1>
            <p class="tool-tagline">${escapeHtml(tr(tool.category))} &middot; ${escapeHtml(
      tr(tool.tagline)
    )}</p>
          </div>
        </div>
        ${
          tool.links && tool.links.length
            ? `<div class="inline-links tool-links">${renderInlineLinks(tool.links)}</div>`
            : ""
        }
      </div>

      ${awardsHtml ? `<section class="highlights-well">
        <h2>${escapeHtml(tr("Highlights & Awards"))}</h2>
        <ul class="plain-list">${awardsHtml}</ul>
      </section>` : ""}

      <section>
        <h2>${escapeHtml(tr("Overview"))}</h2>
        <p>${escapeHtml(tr(tool.overview))}</p>
        ${overviewFig}
      </section>

      <section>
        <h2>${escapeHtml(tr(overviewFig ? "Capabilities" : "Architecture"))}</h2>
        <p>${escapeHtml(
          tool.architecture ? tr(tool.architecture.description) : ""
        )}</p>
        ${archFig}
        ${archComponents}
      </section>

      ${verdictsHtml ? `<section class="highlights-well">
        <h2>${escapeHtml(tr("How to read the results"))}</h2>
        <ul class="plain-list">${verdictsHtml}</ul>
      </section>` : ""}

      ${resultsTableHtml}

      ${updatesHtml ? `<section>
        <h2>${escapeHtml(tr("Updates & Results"))}</h2>
        <ul class="updates-list">${updatesHtml}</ul>
      </section>` : ""}

      ${papersHtml}
    `;
  }

  let currentPubCategory = "all";

  function renderPublications(main) {
    const filterHtml = data.publicationCategories
      .map(
        (c) => `
        <button type="button" class="filter-btn${
          currentPubCategory === c.id ? " active" : ""
        }" data-cat="${escapeHtml(c.id)}">${escapeHtml(tr(c.label))}</button>`
      )
      .join("");

    const filtered = data.publications.filter(
      (p) => currentPubCategory === "all" || p.category === currentPubCategory
    );

    const byYear = {};
    filtered.forEach((p) => {
      if (!byYear[p.year]) byYear[p.year] = [];
      byYear[p.year].push(p);
    });
    const years = Object.keys(byYear)
      .map(Number)
      .sort((a, b) => b - a);

    let listHtml = "";
    if (!years.length) {
      listHtml = `<p class="placeholder-text">${escapeHtml(
        tr("No entries in this category yet.")
      )}</p>`;
    } else {
      listHtml = years
        .map((yr) => {
          const items = byYear[yr]
            .map((p, idx) => {
              const bibId = `bib-${yr}-${idx}`;
              const actionLinks = renderInlineLinks(p.links);
              const bibBtn = p.bibtex
                ? `<button type="button" class="bib-toggle" data-target="${bibId}">BibTeX</button>`
                : "";
              const bibBox = p.bibtex
                ? `<div class="bib-box" id="${bibId}" hidden>
                    <button type="button" class="bib-copy" data-copy="${bibId}">${escapeHtml(
                    tr("Copy")
                  )}</button>
                    <pre>${escapeHtml(p.bibtex)}</pre>
                  </div>`
                : "";

              return `
                <li class="pub-item">
                  <div class="pub-title">${escapeHtml(p.title)}</div>
                  <div class="pub-authors">${escapeHtml(p.authors)}</div>
                  <div class="pub-venue">${escapeHtml(p.venue)}</div>
                  ${
                    actionLinks || bibBtn
                      ? `<div class="pub-actions">${actionLinks}${bibBtn}</div>`
                      : ""
                  }
                  ${bibBox}
                </li>`;
            })
            .join("");

          return `
            <div class="pub-year-group">
              <div class="pub-year">${yr}</div>
              <ul class="pub-list">${items}</ul>
            </div>`;
        })
        .join("");
    }

    main.innerHTML = `
      <h1>${escapeHtml(tr("Publications"))}</h1>
      <p>${
        currentLang === "zh"
          ? `${escapeHtml(tr("Publications intro"))}`
          : `Selected publications. For complete lists, see the faculty homepages on the <a href="people.html">People</a> page.`
      }</p>
      <div class="filter-bar">${filterHtml}</div>
      ${listHtml}
    `;

    main.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentPubCategory = btn.dataset.cat;
        renderPublications(main);
      });
    });

    main.querySelectorAll(".bib-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const box = document.getElementById(btn.dataset.target);
        if (box) box.hidden = !box.hidden;
      });
    });

    main.querySelectorAll(".bib-copy").forEach((btn) => {
      btn.addEventListener("click", () => {
        const box = document.getElementById(btn.dataset.copy);
        const pre = box && box.querySelector("pre");
        if (!pre) return;
        const markCopied = () => {
          btn.textContent = tr("Copied");
          setTimeout(() => {
            btn.textContent = tr("Copy");
          }, 1400);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(pre.textContent).then(markCopied).catch(() => {});
        }
      });
    });
  }

  function renderOthers(main) {
    const o = data.others;
    const teachingItems = o.teaching.items
      .map((item) => `<li>${escapeHtml(tr(item))}</li>`)
      .join("");
    const allNews = data.news
      .map((n) => {
        const tagClass = n.tag ? `news-tag tag-${n.tag.toLowerCase()}` : "";
        const tagHtml = n.tag
          ? `<span class="${tagClass}">${escapeHtml(tr(n.tag))}</span> `
          : "";
        return `<li class="news-archive-item${
          n.highlight === "award" ? " news-award" : ""
        }">${tagHtml}<strong>${escapeHtml(n.date)}</strong> &mdash; ${escapeHtml(
          tr(n.text)
        )}${
          n.links && n.links.length
            ? ` <span class="news-links">${renderInlineLinks(n.links)}</span>`
            : ""
        }</li>`;
      })
      .join("");

    main.innerHTML = `
      <h1>${escapeHtml(tr("Others"))}</h1>

      <section id="collaboration">
        <h2>${escapeHtml(tr(o.collaboration.title))}</h2>
        <p>${escapeHtml(
          currentLang === "zh" ? tr("Collab text") : o.collaboration.text
        )}</p>
      </section>

      <section id="teaching">
        <h2>${escapeHtml(tr(o.teaching.title))}</h2>
        <ul class="plain-list">${teachingItems}</ul>
      </section>

      <section id="news">
        <h2>${escapeHtml(tr("News"))}</h2>
        <ul class="plain-list">${allNews}</ul>
      </section>
    `;
  }

  function updateDocumentMeta() {
    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
    const labName =
      currentLang === "zh" ? zh.meta.labName || data.meta.labName : data.meta.labName;
    const titles = {
      home: `${data.meta.brand} — ${labName}`,
      people: `${tr("People")} · ${data.meta.brand}`,
      research: `${tr("Research")} · ${data.meta.brand}`,
      artifacts: `${tr("Artifacts")} · ${data.meta.brand}`,
      publications: `${tr("Publications")} · ${data.meta.brand}`,
      others: `${tr("Others")} · ${data.meta.brand}`
    };
    if (titles[pageId]) document.title = titles[pageId];
  }

  function renderAll() {
    updateDocumentMeta();
    renderHeader();
    const main = document.getElementById("main-content");
    if (main) {
      if (pageId === "home") renderHome(main);
      else if (pageId === "people") renderPeople(main);
      else if (pageId === "research") renderResearch(main);
      else if (pageId === "artifacts") renderArtifacts(main);
      else if (pageId === "tool") renderToolPage(main);
      else if (pageId === "publications") renderPublications(main);
      else if (pageId === "others") renderOthers(main);
    }
    renderFooter();
  }

  renderAll();
})();
