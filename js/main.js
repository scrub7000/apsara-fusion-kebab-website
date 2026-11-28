/* =====================================================================
   Apsara Fusion Kebab House: interactions (vanilla JS, no dependencies)
   - Fills business details from js/site-data.js
   - Header state, mobile nav dialog, language note
   - Scroll spy (desktop nav + menu category tabs)
   - Scroll reveal (only when motion is allowed)
   - Gallery lightbox (native <dialog>)
   ===================================================================== */
(function () {
  "use strict";

  var DATA = window.SITE_DATA || {};
  var doc = document;
  var root = doc.documentElement;
  var motionOK = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: no-preference)").matches
    : true;

  function $(sel, ctx) { return (ctx || doc).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }
  function el(tag, cls, text) {
    var n = doc.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function tbc(label) { return el("span", "tbc-inline", label); }
  function setContent(node, child) {
    node.textContent = "";
    if (typeof child === "string") node.textContent = child;
    else if (child) node.appendChild(child);
  }

  /* ---------- 1. Business data ---------- */
  function applyData() {
    var phone = DATA.phone || {};
    var addr = DATA.address || {};
    var social = DATA.social || {};
    var ordering = DATA.ordering || {};

    var hrefs = {
      tel: phone.intl ? "tel:" + phone.intl : null,
      email: DATA.email ? "mailto:" + DATA.email : null,
      order: ordering.foodpanda || null,
      map: addr.mapUrl || null,
      facebook: social.facebook || null,
      instagram: social.instagram || null,
      tiktok: social.tiktok || null
    };
    $all("[data-href]").forEach(function (a) {
      var v = hrefs[a.getAttribute("data-href")];
      if (v) a.setAttribute("href", v);
    });

    $all('[data-bind="phone"]').forEach(function (n) { if (phone.display) n.textContent = phone.display; });
    $all('[data-bind="email"]').forEach(function (n) { if (DATA.email) n.textContent = DATA.email; });
    $all('[data-bind="nameKm"]').forEach(function (n) { if (DATA.nameKm) n.textContent = DATA.nameKm; });
    $all('[data-bind="street"]').forEach(function (n) { if (addr.street) n.textContent = addr.street; });
    $all('[data-bind="area"]').forEach(function (n) { if (addr.area) n.textContent = addr.area; });
    $all('[data-bind="houseNumber"]').forEach(function (n) {
      setContent(n, addr.houseNumber ? addr.houseNumber + "," : tbc("House no. to confirm"));
    });

    // Notice (e.g. after the announced upgrade)
    $all('[data-bind="notice"]').forEach(function (n) {
      if (DATA.notice) { n.textContent = DATA.notice; n.hidden = false; }
      else { n.hidden = true; }
    });

    // Hours
    var hours = Array.isArray(DATA.hours) && DATA.hours.length ? DATA.hours : null;
    $all('[data-bind="hours"]').forEach(function (n) {
      if (!hours) { setContent(n, tbc("Awaiting owner confirmation")); return; }
      var table = el("table", "hours-table");
      var cap = el("caption", "visually-hidden", "Opening hours");
      table.appendChild(cap);
      var body = el("tbody");
      hours.forEach(function (h) {
        var tr = el("tr");
        var th = el("th", null, h.days);
        th.setAttribute("scope", "row");
        var td = el("td", null, h.closed ? "Closed" : h.open + " – " + h.close);
        tr.appendChild(th); tr.appendChild(td);
        body.appendChild(tr);
      });
      table.appendChild(body);
      setContent(n, table);
    });
    $all('[data-bind="hoursShort"]').forEach(function (n) {
      if (!hours) { setContent(n, tbc("Hours to confirm")); return; }
      var h = hours[0];
      n.textContent = hours.length === 1
        ? h.days + " · " + h.open + " – " + h.close
        : "See opening hours below";
    });

    // Ratings (cards + hero facts)
    var ratings = Array.isArray(DATA.ratings) ? DATA.ratings : [];
    var list = $("[data-ratings]");
    if (list && ratings.length) {
      list.textContent = "";
      ratings.forEach(function (r) {
        var li = el("li", "rating-card");
        li.setAttribute("data-reveal", "");
        li.appendChild(el("p", "rating-card__source", r.source));
        var score = el("p", "rating-card__score");
        score.appendChild(el("span", "rating-card__num", r.score));
        score.appendChild(el("span", "rating-card__of", "/ " + r.outOf));
        li.appendChild(score);
        li.appendChild(el("p", "rating-card__count", r.count + " · as of " + r.asOf));
        if (r.url) {
          var a = el("a", "text-link", r.linkLabel || "Read reviews");
          a.href = r.url; a.target = "_blank"; a.rel = "noopener";
          a.insertAdjacentHTML("beforeend",
            '<svg class="icon" width="16" height="16" aria-hidden="true"><use href="#i-arrow"/></svg>' +
            '<span class="visually-hidden"> (opens in a new tab)</span>');
          li.appendChild(a);
        }
        list.appendChild(li);
      });
    }
    $all("[data-hero-rating]").forEach(function (n) {
      var r = ratings[Number(n.getAttribute("data-hero-rating"))];
      if (!r) return;
      n.textContent = "";
      n.appendChild(el("strong", null, r.score));
      n.appendChild(doc.createTextNode(" " + r.source + " · " + r.count));
    });

    // Prices
    var prices = DATA.prices || {};
    $all("[data-price-id]").forEach(function (n) {
      var v = prices[n.getAttribute("data-price-id")];
      if (v) {
        n.textContent = (n.getAttribute("data-price-prefix") || "") + v;
        n.classList.remove("is-tbc");
      } else {
        n.textContent = "Price TBC";
        n.classList.add("is-tbc");
      }
    });

    // Optional map embed
    var mapBox = $('[data-bind="map"]');
    if (mapBox && addr.mapEmbedUrl) {
      var iframe = el("iframe");
      iframe.src = addr.mapEmbedUrl;
      iframe.title = "Map showing " + (DATA.name || "the restaurant");
      iframe.loading = "lazy";
      iframe.referrerPolicy = "no-referrer-when-downgrade";
      setContent(mapBox, iframe);
    }
  }

  /* ---------- 2. Header state ---------- */
  function initHeader() {
    var header = $("[data-header]");
    if (!header) return;
    var ticking = false;
    function update() {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { window.requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    update();
  }

  /* ---------- 3. Smooth, focus-safe in-page navigation ---------- */
  function goTo(hash) {
    var target = hash && hash.length > 1 ? doc.getElementById(hash.slice(1)) : null;
    if (!target) return;
    target.scrollIntoView({ behavior: motionOK ? "smooth" : "auto", block: "start" });
    // Move focus for keyboard and screen-reader users without a second jump
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
    if (history.pushState) history.pushState(null, "", hash);
  }

  /* ---------- 4. Mobile navigation ---------- */
  function initMobileNav() {
    var dialog = $("[data-mobile-nav]");
    var openBtn = $("[data-menu-open]");
    var closeBtn = $("[data-menu-close]");
    if (!dialog || !openBtn || typeof dialog.showModal !== "function") {
      // Fallback: menu button jumps to the menu section
      if (openBtn) openBtn.addEventListener("click", function () { goTo("#menu"); });
      return;
    }
    openBtn.addEventListener("click", function () {
      dialog.showModal();
      openBtn.setAttribute("aria-expanded", "true");
    });
    closeBtn && closeBtn.addEventListener("click", function () { dialog.close(); });
    dialog.addEventListener("close", function () { openBtn.setAttribute("aria-expanded", "false"); });
    $all("[data-menu-link]", dialog).forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        var hash = a.getAttribute("href");
        dialog.close();
        window.requestAnimationFrame(function () { goTo(hash); });
      });
    });
    // Close if the viewport grows to desktop while open
    var mq = window.matchMedia("(min-width: 1024px)");
    var onChange = function (ev) { if (ev.matches && dialog.open) dialog.close(); };
    mq.addEventListener ? mq.addEventListener("change", onChange) : mq.addListener(onChange);
  }

  /* ---------- 5. Khmer version note ---------- */
  function initLang() {
    var btn = $("[data-lang-btn]");
    var note = $("[data-lang-note]");
    if (!btn || !note) return;
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", "lang-note");
    btn.addEventListener("click", function () {
      var show = note.hidden;
      note.hidden = !show;
      btn.setAttribute("aria-expanded", String(show));
    });
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !note.hidden) {
        note.hidden = true;
        btn.setAttribute("aria-expanded", "false");
        btn.focus();
      }
    });
  }

  /* ---------- 6. Scroll spy ---------- */
  function spy(links, sections, rootMargin) {
    if (!("IntersectionObserver" in window) || !sections.length) return;
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var visible = {};
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { visible[en.target.id] = en.isIntersecting; });
      var current = null;
      sections.forEach(function (s) { if (!current && visible[s.id]) current = s.id; });
      links.forEach(function (a) { a.removeAttribute("aria-current"); });
      if (current && byId[current]) {
        byId[current].setAttribute("aria-current", "true");
        // Keep the active category tab visible on narrow screens
        var bar = byId[current].closest("[data-menu-tabs] ul");
        if (bar && bar.scrollWidth > bar.clientWidth) {
          var a = byId[current];
          bar.scrollTo({ left: a.offsetLeft - 16, behavior: motionOK ? "smooth" : "auto" });
        }
      }
    }, { rootMargin: rootMargin, threshold: 0 });
    sections.forEach(function (s) { io.observe(s); });
  }

  function initSpy() {
    var navLinks = $all(".nav-desktop a");
    var navSections = navLinks
      .map(function (a) { return doc.getElementById(a.getAttribute("href").slice(1)); })
      .filter(Boolean);
    spy(navLinks, navSections, "-45% 0px -50% 0px");

    var tabLinks = $all("[data-menu-tabs] a");
    var groups = $all("[data-menu-group]");
    spy(tabLinks, groups, "-30% 0px -60% 0px");
  }

  /* ---------- 7. Scroll reveal ---------- */
  function initReveal() {
    var items = $all("[data-reveal]");
    if (!motionOK || !("IntersectionObserver" in window)) {
      items.forEach(function (n) { n.classList.add("is-visible"); });
      return;
    }
    // Stagger siblings that share a parent
    items.forEach(function (n) {
      var sibs = $all(":scope > [data-reveal]", n.parentElement);
      n.style.setProperty("--i", String(Math.max(0, sibs.indexOf(n))));
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.1 });
    items.forEach(function (n) { io.observe(n); });
  }

  /* ---------- 8. Gallery lightbox ---------- */
  function initLightbox() {
    var box = $("[data-lightbox]");
    var triggers = $all("[data-gal-index]");
    if (!box || !triggers.length || typeof box.showModal !== "function") return;

    var caption = $("[data-lightbox-caption]", box);
    var count = $("[data-lightbox-count]", box);
    var items = triggers.map(function (b) {
      var brief = b.querySelector(".ph__brief");
      return { brief: brief ? brief.textContent : "" };
    });
    var index = 0;
    var opener = null;

    function render() {
      caption.textContent = items[index].brief;
      count.textContent = "Photo " + (index + 1) + " of " + items.length;
    }
    function open(i, btn) {
      index = i; opener = btn; render();
      box.showModal();
    }
    function step(d) { index = (index + d + items.length) % items.length; render(); }

    triggers.forEach(function (b) {
      b.addEventListener("click", function () { open(Number(b.getAttribute("data-gal-index")), b); });
    });
    $("[data-lightbox-close]", box).addEventListener("click", function () { box.close(); });
    $("[data-lightbox-prev]", box).addEventListener("click", function () { step(-1); });
    $("[data-lightbox-next]", box).addEventListener("click", function () { step(1); });
    box.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
      if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    });
    // Click on the dim area (not the frame or buttons) closes
    box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
    box.addEventListener("close", function () { if (opener) opener.focus(); });
  }

  /* ---------- Boot ---------- */
  function boot() {
    applyData();
    initHeader();
    initMobileNav();
    initLang();
    initSpy();
    initReveal();
    initLightbox();
  }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
