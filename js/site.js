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
        )}">${escapeHtml(data.meta.brand)}</a>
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
      </div>
    `;
  }

  let carouselTimer = null;

  function renderCarousel(slides) {
    if (!slides || !slides.length) return "";
    const items = slides
      .map((s, i) => {
        const caption =
          currentLang === "zh" && zh.meta.slideCaptions && zh.meta.slideCaptions[s.caption]
            ? zh.meta.slideCaptions[s.caption]
            : s.caption;
        return `
        <div class="carousel-slide${i === 0 ? " active" : ""}" data-slide="${i}">
          <div class="carousel-stage${s.lineart ? " is-lineart" : ""}">
            <img src="${escapeHtml(resolvePath(s.src))}" alt="${escapeHtml(s.alt || "")}" />
          </div>
          ${
            caption || slides.length > 1
              ? `<div class="carousel-bar">
                  <span class="carousel-caption">${caption ? escapeHtml(caption) : ""}</span>
                  ${
                    slides.length > 1
                      ? `<span class="carousel-dots">${slides
                          .map(
                            (_, d) =>
                              `<button type="button" class="carousel-dot${
                                d === i ? " active" : ""
                              }" data-dot="${d}" aria-label="Slide ${d + 1}"></button>`
                          )
                          .join("")}</span>`
                      : ""
                  }
                </div>`
              : ""
          }
        </div>`;
      })
      .join("");
    const arrows =
      slides.length > 1
        ? `
        <button type="button" class="carousel-btn carousel-prev" aria-label="Previous">&lsaquo;</button>
        <button type="button" class="carousel-btn carousel-next" aria-label="Next">&rsaquo;</button>`
        : "";
    return `<div class="carousel-wrap" id="home-carousel">${items}${arrows}</div>`;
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
    let idx = 0;

    function go(next) {
      idx = (next + slides.length) % slides.length;
      slides.forEach((el, i) => {
        el.classList.toggle("active", i === idx);
        el.querySelectorAll(".carousel-dot").forEach((dot) => {
          dot.classList.toggle("active", Number(dot.dataset.dot) === idx);
        });
      });
    }

    function startAuto() {
      if (
        window.matchMedia &&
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

    const prev = wrap.querySelector(".carousel-prev");
    const next = wrap.querySelector(".carousel-next");
    if (prev)
      prev.addEventListener("click", () => {
        go(idx - 1);
        startAuto();
      });
    if (next)
      next.addEventListener("click", () => {
        go(idx + 1);
        startAuto();
      });
    wrap.querySelectorAll(".carousel-dot").forEach((d) =>
      d.addEventListener("click", () => {
        go(Number(d.dataset.dot));
        startAuto();
      })
    );
    wrap.addEventListener("mouseenter", stopAuto);
    wrap.addEventListener("mouseleave", startAuto);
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
    const intros = introList.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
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

    const directionsHtml = (data.meta.homeDirections || [])
      .map(
        (d) => `
        <a class="home-dir-card" href="${escapeHtml(d.href)}">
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
          ${renderCarousel(data.meta.slides)}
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
    const r = data.research;
    const figHtml =
      r.figure && r.figure.src
        ? `<figure class="tool-arch-fig${r.figure.lineart ? " is-lineart" : ""}">
            <img src="${escapeHtml(resolvePath(r.figure.src))}" alt="${escapeHtml(
            r.figure.alt || "Research stack"
          )}" />
            ${
              r.figure.caption
                ? `<figcaption>${escapeHtml(tr(r.figure.caption))}</figcaption>`
                : ""
            }
          </figure>`
        : "";

    const tiersHtml = (r.tiers || [])
      .slice()
      .reverse()
      .map((tier) => {
        const itemsHtml = (tier.items || [])
          .map(
            (it) => `
            <div class="tier-chip">
              <strong>${escapeHtml(tr(it.name))}</strong>
              <span>${escapeHtml(tr(it.note))}</span>
            </div>`
          )
          .join("");

        return `
          <div class="research-tier tier-${escapeHtml(tier.num)}">
            <div class="tier-rail">
              <span class="tier-num">${escapeHtml(tier.num)}</span>
              <span class="tier-label">${escapeHtml(tr(tier.label))}</span>
            </div>
            <div class="tier-body">
              <div class="tier-head">
                <h3>${escapeHtml(tr(tier.title))}</h3>
                ${
                  tier.links && tier.links.length
                    ? `<div class="inline-links">${renderInlineLinks(tier.links)}</div>`
                    : ""
                }
              </div>
              <p class="tier-summary">${escapeHtml(tr(tier.summary))}</p>
              <div class="tier-chips">${itemsHtml}</div>
            </div>
          </div>`;
      })
      .join("");

    main.innerHTML = `
      <h1>${escapeHtml(tr("Research"))}</h1>
      <p class="research-lead">${escapeHtml(tr(r.intro))}</p>
      ${figHtml}
      <div class="research-stack">${tiersHtml}</div>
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
        if (m.email) {
          links.push({ label: "Email", url: `mailto:${m.email}` });
        }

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
                links.length
                  ? `<div class="inline-links">${renderInlineLinks(links)}</div>`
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
    const links = [...(person.links || [])];
    if (person.email) {
      links.push({ label: "Email", url: `mailto:${person.email}` });
    }

    overlay.innerHTML = `
      <div class="modal-dialog">
        <button type="button" class="modal-close" id="modal-close-btn" aria-label="${escapeHtml(
          tr("Close")
        )}">&times;</button>
        <div class="modal-top">
          ${
            person.photo
              ? `<img class="${photoClass}" src="${escapeHtml(
                  resolvePath(person.photo)
                )}" alt="${escapeHtml(person.name)}"${photoStyle} />`
              : ""
          }
          <div class="modal-meta">
            <h3>${escapeHtml(tr(person.name))}</h3>
            <p class="member-role">${escapeHtml(tr(person.role))}</p>
            ${
              person.email
                ? `<p class="modal-email"><a href="mailto:${escapeHtml(
                    person.email
                  )}">${escapeHtml(person.email)}</a></p>`
                : ""
            }
          </div>
        </div>
        ${
          person.bio
            ? `<p class="modal-bio">${escapeHtml(tr(person.bio))}</p>`
            : ""
        }
        ${
          links.length
            ? `<div class="inline-links modal-links">${renderInlineLinks(links)}</div>`
            : ""
        }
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
              }${a.note ? ` &mdash; ${escapeHtml(a.note)}` : ""}${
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
      <p>${escapeHtml(tr("Artifacts intro"))}</p>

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

    const overviewFig =
      tool.overviewFigure && tool.overviewFigure.src
        ? `<figure class="tool-arch-fig${
            tool.overviewFigure.lineart ? " is-lineart" : ""
          }">
            <img src="${escapeHtml(
              resolvePath(tool.overviewFigure.src)
            )}" alt="${escapeHtml(tool.overviewFigure.alt || tool.name)}" />
            ${
              tool.overviewFigure.caption
                ? `<figcaption>${escapeHtml(
                    tr(tool.overviewFigure.caption)
                  )}</figcaption>`
                : ""
            }
          </figure>`
        : "";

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

      <section class="highlights-well">
        <h2>${escapeHtml(tr("Highlights & Awards"))}</h2>
        <ul class="plain-list">${awardsHtml}</ul>
      </section>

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

      ${resultsTableHtml}

      <section>
        <h2>${escapeHtml(tr("Updates & Results"))}</h2>
        <ul class="updates-list">${updatesHtml}</ul>
      </section>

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
                  <div class="pub-authors">${highlightFaculty(p.authors)}</div>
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
