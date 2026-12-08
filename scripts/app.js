(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const PAGE_SIZE_ALL = 18;
  let activeCategory = "all";
  let visibleLimit = PAGE_SIZE_ALL;
  let currentFilteredItems = [];
  let lightboxIndex = -1;
  let toastTimer = null;

  // Helpers
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (str = "") =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  function getCategoryCount(catId) {
    if (catId === "all") return DATA.items.length;
    return DATA.items.filter((item) => item.category === catId).length;
  }

  function getFilteredItems(catId) {
    if (catId === "all") {
      // Put featured items first so recruiters see the strongest cross-discipline works immediately
      const featured = DATA.items.filter((i) => i.featured);
      const rest = DATA.items.filter((i) => !i.featured);
      return [...featured, ...rest];
    }
    return DATA.items.filter((item) => item.category === catId);
  }

  // 1. Render Hero & Profile
  function renderHero() {
    $("#hero-location").textContent = DATA.profile.location;
    $("#hero-role").textContent = DATA.profile.role;
    $("#hero-tagline").textContent = DATA.profile.tagline;

    $("#hero-stats").innerHTML = DATA.stats
      .map(
        (s) => `
        <div class="stat-item">
          <strong>${esc(s.value)}</strong>
          <span>${esc(s.label)}</span>
        </div>`
      )
      .join("");

    document.querySelectorAll("[data-open-item]").forEach((el) => {
      el.addEventListener("click", () => {
        openItemById(el.getAttribute("data-open-item"));
      });
    });
  }

  // 2. Render Featured Works
  function renderFeatured() {
    const grid = $("#featured-grid");
    grid.innerHTML = DATA.featured
      .map((f) => {
        const mediaHtml = f.loop
          ? `<div class="featured-media is-dark">
               <video src="${esc(f.loop)}" autoplay loop muted playsinline preload="metadata"></video>
               <span class="featured-badge ${f.tone === "warm" ? "tag-warm" : "tag-cool"}">${esc(f.categoryLabel)}</span>
             </div>`
          : `<div class="featured-media">
               <img src="${esc(f.image)}" alt="${esc(f.title)}" loading="lazy">
               <span class="featured-badge ${f.tone === "warm" ? "tag-warm" : "tag-cool"}">${esc(f.categoryLabel)}</span>
             </div>`;

        const chips = f.tools.map((t) => `<span class="tool-chip">${esc(t)}</span>`).join("");

        return `
          <article class="featured-card" tabindex="0" role="button" data-featured-target="${esc(f.targetItemId)}">
            ${mediaHtml}
            <div class="featured-body">
              <h3>${esc(f.title)}</h3>
              <p class="featured-role">${esc(f.role)}</p>
              <p class="featured-summary">${esc(f.summary)}</p>
              <div class="tool-chips">${chips}</div>
            </div>
          </article>`;
      })
      .join("");

    grid.querySelectorAll(".featured-card").forEach((card) => {
      const open = () => openItemById(card.getAttribute("data-featured-target"));
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  // 3. Filter Bar & Portfolio Gallery
  function renderFilterBar() {
    const bar = $("#filter-bar");
    bar.innerHTML = DATA.categories
      .map((cat) => {
        const active = cat.id === activeCategory ? "is-active" : "";
        const count = getCategoryCount(cat.id);
        return `
          <button
            type="button"
            role="tab"
            aria-selected="${cat.id === activeCategory ? "true" : "false"}"
            class="filter-pill ${active}"
            data-category="${esc(cat.id)}"
          >
            <span>${esc(cat.label)}</span>
            <span class="filter-count">${count}</span>
          </button>`;
      })
      .join("");

    bar.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextCat = btn.getAttribute("data-category");
        setCategory(nextCat);
      });
    });
  }

  function setCategory(catId, updateHash = true) {
    const exists = DATA.categories.some((c) => c.id === catId);
    activeCategory = exists ? catId : "all";
    visibleLimit = activeCategory === "all" ? PAGE_SIZE_ALL : 999;

    if (updateHash && history.replaceState) {
      const url = activeCategory === "all" ? "#portfolio" : `#cat=${activeCategory}`;
      history.replaceState(null, "", url);
    }

    renderFilterBar();
    renderGallery();
  }

  function renderGalleryCard(item, idx) {
    let thumbHtml = "";
    let badgeHtml = "";
    let overlayHtml = "";

    if (item.type === "image") {
      thumbHtml = `<img src="${esc(item.src)}" alt="${esc(item.title)}" loading="lazy">`;
    } else if (item.type === "loop") {
      thumbHtml = `<video src="${esc(item.src)}" autoplay loop muted playsinline preload="metadata"></video>`;
      badgeHtml = `<span class="media-type-badge is-loop">動態循環</span>`;
    } else if (item.type === "youtube") {
      const thumbSrc = item.poster || `https://i.ytimg.com/vi/${esc(item.youtubeId)}/hqdefault.jpg`;
      thumbHtml = `<img src="${thumbSrc}" alt="${esc(item.title)}" loading="lazy">`;
      badgeHtml = `<span class="media-type-badge is-yt">YouTube 影片</span>`;
      overlayHtml = `<div class="play-overlay"><span class="play-circle" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span></div>`;
    } else if (item.type === "sketchfab") {
      thumbHtml = `<img src="${esc(item.poster)}" alt="${esc(item.title)}" loading="lazy">`;
      badgeHtml = `<span class="media-type-badge is-3d">3D 互動檢視</span>`;
      overlayHtml = `<div class="play-overlay"><span class="play-circle" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2 3 7v10l9 5 9-5V7l-9-5zm0 2.3L18.7 8 12 11.7 5.3 8 12 4.3z"/></svg></span></div>`;
    } else if (item.type === "link") {
      thumbHtml = `<img src="${esc(item.poster)}" alt="${esc(item.title)}" loading="lazy">`;
      badgeHtml = `<span class="media-type-badge is-link">線上試玩 ↗</span>`;
    }

    const toolsHtml = (item.tools || [])
      .slice(0, 3)
      .map((t) => `<span class="tool-chip">${esc(t)}</span>`)
      .join("");

    return `
      <article class="gallery-card" tabindex="0" role="button" data-gallery-index="${idx}">
        <div class="gallery-thumb ${item.type === "loop" ? "is-loop" : ""}">
          ${thumbHtml}
          ${badgeHtml}
          ${overlayHtml}
        </div>
        <div class="gallery-info">
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.subtitle || "")}</p>
          <div class="tool-chips">${toolsHtml}</div>
        </div>
      </article>`;
  }

  function renderGallery() {
    currentFilteredItems = getFilteredItems(activeCategory);
    const catMeta = DATA.categories.find((c) => c.id === activeCategory);
    if (catMeta) {
      $("#category-desc").textContent = catMeta.desc;
    }

    const shown = currentFilteredItems.slice(0, visibleLimit);
    $("#gallery-summary").textContent = `顯示 ${shown.length} / ${currentFilteredItems.length} 件作品`;

    const grid = $("#gallery-grid");
    grid.innerHTML = shown.map((item, idx) => renderGalleryCard(item, idx)).join("");

    grid.querySelectorAll(".gallery-card").forEach((card) => {
      const idx = Number(card.getAttribute("data-gallery-index"));
      const trigger = () => handleItemOpen(idx);
      card.addEventListener("click", trigger);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          trigger();
        }
      });
    });

    const moreWrap = $("#gallery-more-wrap");
    if (shown.length < currentFilteredItems.length) {
      moreWrap.hidden = false;
      $("#gallery-more-btn").textContent = `載入更多作品（還有 ${currentFilteredItems.length - shown.length} 件）`;
    } else {
      moreWrap.hidden = true;
    }
  }

  // 4. Skills, About, Experience & Milestones
  function renderSkillsAndAbout() {
    $("#skills-grid").innerHTML = DATA.skills
      .map(
        (s) => `
        <div class="skill-card">
          <div class="skill-card-head">
            <span class="skill-dot ${esc(s.tone)}"></span>
            <h3>${esc(s.group)}</h3>
          </div>
          <div class="skill-tags">
            ${s.items.map((it) => `<span class="skill-tag">${esc(it)}</span>`).join("")}
          </div>
        </div>`
      )
      .join("");

    $("#about-bio").innerHTML = DATA.profile.bio.map((p) => `<p>${esc(p)}</p>`).join("");

    $("#collab-tags").innerHTML = DATA.collaborations
      .map((c) => `<span class="collab-tag">${esc(c)}</span>`)
      .join("");

    $("#experience-list").innerHTML = DATA.experience
      .map(
        (ex) => `
        <div class="timeline-item">
          <span class="timeline-period">${esc(ex.period)}</span>
          <h4>${esc(ex.role)}</h4>
          <div class="timeline-org">${esc(ex.org)}</div>
          <p>${esc(ex.desc)}</p>
        </div>`
      )
      .join("");

    const edu = DATA.education;
    $("#education-card").innerHTML = `
      <span class="timeline-period">${esc(edu.period)} · 學歷</span>
      <h4>${esc(edu.school)}</h4>
      <p>${esc(edu.department)}（${esc(edu.degree)}）</p>`;

    $("#milestones-list").innerHTML = DATA.milestones
      .map(
        (m) => `
        <li>
          <span class="milestone-year">${esc(m.year)}</span>
          <span>${esc(m.title)}</span>
        </li>`
      )
      .join("");
  }

  // 5. Lightbox Controller
  const lightbox = $("#lightbox");
  const lbStage = $("#lightbox-stage");
  const lbTitle = $("#lightbox-title");
  const lbSubtitle = $("#lightbox-subtitle");
  const lbTools = $("#lightbox-tools");
  const lbExt = $("#lightbox-ext");

  function openItemById(itemId) {
    let idx = currentFilteredItems.findIndex((i) => i.id === itemId);
    if (idx === -1) {
      setCategory("all", false);
      idx = currentFilteredItems.findIndex((i) => i.id === itemId);
    }
    if (idx !== -1) {
      handleItemOpen(idx);
    }
  }

  function handleItemOpen(idx) {
    const item = currentFilteredItems[idx];
    if (!item) return;
    if (item.type === "link" && item.externalUrl) {
      window.open(item.externalUrl, "_blank", "noopener,noreferrer");
      return;
    }
    lightboxIndex = idx;
    renderLightboxItem(item);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    $("#lightbox-close").focus();
  }

  function renderLightboxItem(item) {
    lbStage.innerHTML = "";
    lbTitle.textContent = item.title;
    lbSubtitle.textContent = item.subtitle || "";
    lbTools.innerHTML = (item.tools || [])
      .map((t) => `<span class="tool-chip">${esc(t)}</span>`)
      .join("");

    if (item.type === "image") {
      lbStage.innerHTML = `<img src="${esc(item.src)}" alt="${esc(item.title)}">`;
      lbExt.hidden = true;
    } else if (item.type === "loop") {
      lbStage.innerHTML = `<video src="${esc(item.src)}" autoplay loop muted playsinline controls></video>`;
      lbExt.hidden = true;
    } else if (item.type === "youtube") {
      const embed = `https://www.youtube-nocookie.com/embed/${esc(item.youtubeId)}?autoplay=1&rel=0`;
      lbStage.innerHTML = `
        <div class="lightbox-embed-wrap">
          <iframe src="${embed}" title="${esc(item.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
        </div>`;
      lbExt.href = `https://www.youtube.com/watch?v=${esc(item.youtubeId)}`;
      lbExt.textContent = "在 YouTube 開啟 ↗";
      lbExt.hidden = false;
    } else if (item.type === "sketchfab") {
      lbStage.innerHTML = `
        <div class="lightbox-embed-wrap">
          <iframe src="${esc(item.embedUrl)}" title="${esc(item.title)}" allow="autoplay; fullscreen; xr-spatial-tracking" allowfullscreen></iframe>
        </div>`;
      lbExt.href = item.externalUrl;
      lbExt.textContent = "在 Sketchfab 檢視 ↗";
      lbExt.hidden = false;
    }
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lbStage.innerHTML = ""; // Immediately stop YouTube / Sketchfab / video playback
    document.body.style.overflow = "";
    lightboxIndex = -1;
  }

  function stepLightbox(delta) {
    if (lightboxIndex === -1 || currentFilteredItems.length === 0) return;
    let next = (lightboxIndex + delta + currentFilteredItems.length) % currentFilteredItems.length;
    // Skip pure external links when stepping with arrows
    let guard = 0;
    while (currentFilteredItems[next].type === "link" && guard < currentFilteredItems.length) {
      next = (next + delta + currentFilteredItems.length) % currentFilteredItems.length;
      guard++;
    }
    lightboxIndex = next;
    renderLightboxItem(currentFilteredItems[lightboxIndex]);
  }

  // 6. Toast & Copy Actions
  function showToast(msg) {
    const toast = $("#toast");
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  function initInteractions() {
    $("#gallery-more-btn").addEventListener("click", () => {
      visibleLimit += 24;
      renderGallery();
    });

    $("#lightbox-close").addEventListener("click", closeLightbox);
    $("#lightbox-prev").addEventListener("click", () => stepLightbox(-1));
    $("#lightbox-next").addEventListener("click", () => stepLightbox(1));
    document.querySelectorAll("[data-close-lightbox]").forEach((el) => {
      el.addEventListener("click", closeLightbox);
    });

    document.addEventListener("keydown", (e) => {
      if (lightbox.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    });

    // Copy buttons
    document.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const val = btn.getAttribute("data-copy");
        try {
          await navigator.clipboard.writeText(val);
          showToast(`已複製：${val}`);
        } catch {
          showToast(`請手動複製：${val}`);
        }
      });
    });

    // Mobile drawer menu
    const menuBtn = $("#mobile-menu-btn");
    const mobileNav = $("#mobile-nav");
    menuBtn.addEventListener("click", () => {
      const open = mobileNav.hidden;
      mobileNav.hidden = !open;
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    mobileNav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        mobileNav.hidden = true;
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });

    // Footer year
    const yearEl = $("#footer-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  // Initial Boot
  function init() {
    renderHero();
    renderFeatured();
    renderSkillsAndAbout();
    initInteractions();

    // Respect URL hash category if provided (e.g. #cat=vfx-shader)
    const match = window.location.hash.match(/^#cat=([a-z0-9-]+)$/);
    setCategory(match ? match[1] : "all", false);
  }

  init();
})();
