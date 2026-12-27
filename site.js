(function () {
  "use strict";

  var C = window.CONTENT || CONTENT;

  function $(id) { return document.getElementById(id); }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }

  function setText(id, value) {
    var n = $(id);
    if (!n) return;
    if (!value) { n.remove(); return; }
    n.textContent = value;
  }

  function bold(parent, str) {
    str.split(/(\*\*[^*]+\*\*)/g).forEach(function (part) {
      if (!part) return;
      if (part.slice(0, 2) === "**" && part.slice(-2) === "**") {
        parent.appendChild(el("strong", null, part.slice(2, -2)));
      } else {
        parent.appendChild(document.createTextNode(part));
      }
    });
  }

  function linkify(parent, str) {
    str.split(/(\[[^\]]+\]\([^)\s]+\))/g).forEach(function (part) {
      if (!part) return;
      var m = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
      if (m) {
        var a = el("a", "inlink", m[1]);
        a.href = m[2];
        if (m[2].slice(0, 7) !== "mailto:") {
          a.rel = "noopener";
          a.target = "_blank";
        }
        parent.appendChild(a);
      } else {
        parent.appendChild(document.createTextNode(part));
      }
    });
  }

  var themeRoot = document.documentElement;
  var themeBtn = $("theme-toggle");

  function activeTheme() {
    var set = themeRoot.getAttribute("data-theme");
    if (set === "dark" || set === "light") return set;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark" : "light";
  }

  function labelTheme() {
    var next = activeTheme() === "dark" ? "light" : "dark";
    themeBtn.setAttribute("aria-label", "Switch to " + next + " theme");
    themeBtn.setAttribute("title", "Switch to " + next + " theme");
  }

  if (themeBtn) {
    labelTheme();
    themeBtn.addEventListener("click", function () {
      var next = activeTheme() === "dark" ? "light" : "dark";
      themeRoot.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
      labelTheme();
    });
    if (window.matchMedia) {
      window.matchMedia("(prefers-color-scheme: dark)").addEventListener
        ? window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", labelTheme)
        : null;
    }
  }

  var navList = $("nav-list");
  C.nav.forEach(function (item) {
    var li = el("li");
    var a = el("a", "nav__link", item.label);
    a.href = "#" + item.target;
    li.appendChild(a);
    navList.appendChild(li);
  });

  var introSec = $("intro");
  if (introSec && C.intro && C.intro.show) {
    var iName = $("intro-name");
    C.intro.name.split("\n").forEach(function (line, i) {
      if (i) iName.appendChild(el("br"));

      line.split(/(\([^)]*\))/g).forEach(function (part) {
        if (!part) return;
        if (part.charAt(0) === "(") iName.appendChild(el("span", "intro__paren", part));
        else iName.appendChild(document.createTextNode(part));
      });
    });

    var iMeta = $("intro-meta");
    (C.intro.meta || "").split("\n").forEach(function (line, i) {
      if (i) iMeta.appendChild(el("br"));
      iMeta.appendChild(document.createTextNode(line));
    });

    setText("intro-cue", C.intro.cue || "");

    if (C.intro.portrait) {
      var inner = $("intro-inner");
      var portrait = el("img", "intro__portrait");
      portrait.src = C.intro.portrait;
      portrait.alt = C.intro.portraitAlt || "";
      inner.appendChild(portrait);
      inner.classList.add("intro__inner--portrait");
    }

    (function () {
      var inner = introSec.querySelector(".intro__inner");
      var backdrop = document.getElementById("backdrop");
      var firstSec = document.querySelector(".section--first");
      var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      var queued = false;

      function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }

      function paint() {
        queued = false;
        var y = window.pageYOffset;

        var t = clamp01(y / ((introSec.offsetHeight || 1) * 0.68));
        if (reduceMotion) {
          inner.style.opacity = t >= 1 ? "0" : "1";
        } else {
          inner.style.opacity = String(1 - t);
          inner.style.transform = "translateY(" + (-t * 56).toFixed(1) + "px)";
        }

        if (backdrop && firstSec) {
          var from = firstSec.offsetTop - window.innerHeight;
          var to   = firstSec.offsetTop - window.innerHeight * 0.25;
          var b = 1 - clamp01((y - from) / Math.max(1, to - from));
          backdrop.style.opacity = reduceMotion ? (b > 0 ? "" : "0") : String(b);
        }
      }

      function onIntroScroll() {
        if (queued) return;
        queued = true;
        window.requestAnimationFrame(paint);
      }

      window.addEventListener("scroll", onIntroScroll, { passive: true });
      window.addEventListener("resize", onIntroScroll, { passive: true });
      paint();
    })();

    document.querySelector(".nav__mark").setAttribute("href", "#intro");
  } else if (introSec) {
    introSec.parentNode.removeChild(introSec);
    introSec = null;
  }

  setText("hero-name", C.hero.name);

  var tagEl = $("hero-tagline");
  C.hero.tagline.split("\n").forEach(function (line, i) {
    if (i) tagEl.appendChild(document.createTextNode(" "));
    tagEl.appendChild(el("span", "hero__line", line));
  });
  setText("hero-affiliation", C.hero.affiliation);
  setText("hero-previously", C.hero.previously);
  setText("hero-status", C.hero.status);
  setText("hero-cta", C.hero.ctaLabel);
  document.querySelector(".nav__mark span").textContent = C.hero.name;

  if (C.hero.photo) {
    var nameEl = $("hero-name");
    var img = el("img", "hero__avatar");
    img.id = "hero-photo";
    img.src = C.hero.photo;
    img.alt = C.hero.photoAlt || "";
    img.setAttribute("fetchpriority", "high");
    nameEl.insertBefore(img, nameEl.firstChild);
    nameEl.classList.add("hero__name--withphoto");
  }
  document.querySelector(".hero__inner").classList.add("hero__inner--nophoto");

  var pubCites = {};

  var statsBox = $("stats");
  if (statsBox && C.stats && C.stats.show) {
    var statNodes = {};

    C.stats.items.forEach(function (item) {
      var fig = el("div", "stat");
      var v = el("span", "stat__value", item.value);
      fig.appendChild(v);
      fig.appendChild(el("span", "stat__label", item.label));
      statsBox.appendChild(fig);
      if (item.live) statNodes[item.live] = v;
    });

    if (C.stats.note) {
      var note = el("p", "stats__note");
      linkify(note, C.stats.note);
      statsBox.appendChild(note);
    }

    var live = C.stats.live;
    if (live && live.dois && live.dois.length && window.fetch) {
      var url = "https://api.openalex.org/works?per-page=100&select=doi,cited_by_count&filter=doi:" +
                live.dois.join("|");
      fetch(url)
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (data) {
          if (!data || !data.results || !data.results.length) return;
          data.results.forEach(function (w) {
            var key = (w.doi || "").toLowerCase().replace(/^https?:\/\/(dx\.)?doi\.org\//, "");
            var node = pubCites[key];
            if (!node || !w.cited_by_count) return;
            node.textContent = w.cited_by_count + (w.cited_by_count === 1 ? " citation" : " citations");
            node.classList.add("pub__cites--on");
          });
          var counts = data.results.map(function (w) { return w.cited_by_count || 0; })
                                   .sort(function (a, b) { return b - a; });
          var total = 0, h = 0;
          counts.forEach(function (c, i) { total += c; if (c >= i + 1) h = i + 1; });
          var fresh = { citations: total, hindex: h, papers: counts.length };
          Object.keys(statNodes).forEach(function (k) {
            if (fresh[k] === undefined) return;
            if (String(fresh[k]) === statNodes[k].textContent) return;
            statNodes[k].textContent = String(fresh[k]);
            statNodes[k].classList.add("stat__value--fresh");
          });
        })
        .catch(function () {});
    }
  } else if (statsBox) {
    statsBox.remove();
  }

  setText("about-heading", C.about.heading);
  var aboutBody = $("about-body");
  C.about.paragraphs.forEach(function (p) {
    var para = el("p");
    bold(para, p);
    aboutBody.appendChild(para);
  });

  var eduList = $("education-list");
  C.about.education.forEach(function (e) {
    var li = el("li", "edu__item");

    if (e.logo) {
      var logo = el("img", "edu__logo");
      logo.src = e.logo;
      logo.alt = e.logoAlt || "";
      logo.loading = "lazy";
      li.appendChild(logo);
    } else {
      li.classList.add("edu__item--nologo");
    }

    var txt = el("div", "edu__text");
    txt.appendChild(el("p", "edu__dates", e.dates));
    txt.appendChild(el("p", "edu__school", e.school));
    if (e.detail) txt.appendChild(el("p", "edu__detail", e.detail));
    txt.appendChild(el("p", "edu__degree", e.degree));
    li.appendChild(txt);

    eduList.appendChild(li);
  });

  setText("interests-heading", C.interests.heading);
  setText("interests-question", C.interests.question);
  setText("interests-intro", C.interests.intro);
  var cards = $("interest-cards");
  var ICONS = {
    organoid: '<circle cx="13" cy="15.5" r="8.4"/><circle cx="10.2" cy="13.6" r="2.3"/><circle cx="15.8" cy="17.4" r="2.3"/><circle cx="15.4" cy="11.6" r="1.5"/><circle cx="23.4" cy="5.2" r="2.3"/><path d="M21.8 6.9 17.6 10.6"/>',
    probe: '<circle cx="14" cy="15" r="7.8"/><circle cx="14" cy="15" r="2.4"/><path d="M14 3.4v3.6M14 23v3.6M2.6 15h3.6M21.8 15h3.6"/>',
    network: '<circle cx="5.4" cy="8" r="2.1"/><circle cx="5.4" cy="20.4" r="2.1"/><circle cx="14" cy="14.2" r="2.1"/><circle cx="22.6" cy="8" r="2.1"/><circle cx="22.6" cy="20.4" r="2.1"/><path d="M7.2 9.2 12.2 12.9M7.2 19.2 12.2 15.5M15.8 12.9 20.8 9.2M15.8 15.5 20.8 19.2"/>',
    blocks: '<rect x="3.4" y="15.2" width="9.2" height="9.2" rx="1.4"/><rect x="15.4" y="15.2" width="9.2" height="9.2" rx="1.4"/><rect x="9.4" y="3.6" width="9.2" height="9.2" rx="1.4"/>'
  };

  function iconSvg(name) {
    if (!name || !ICONS[name]) return null;
    var wrap = el("span", "card__icon");
    wrap.innerHTML = '<svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true" ' +
      'fill="none" stroke="currentColor" stroke-width="1.15" ' +
      'stroke-linecap="round" stroke-linejoin="round">' + ICONS[name] + '</svg>';
    return wrap;
  }

  C.interests.cards.forEach(function (c, i) {
    var li = el("li", "card");

    var head = el("div", "card__head");
    var ic = iconSvg(c.icon);
    if (ic) head.appendChild(ic);
    head.appendChild(el("span", "card__num", String(i + 1).padStart(2, "0")));
    li.appendChild(head);

    li.appendChild(el("h2", "card__title", c.title));
    li.appendChild(el("p", "card__detail", c.detail));
    cards.appendChild(li);
  });

  setText("research-heading", C.research.heading);

  var rIntro = $("research-intro");
  if (C.research.intro) { rIntro.textContent = C.research.intro; }
  else if (rIntro) { rIntro.parentNode.removeChild(rIntro); }

  var plist = $("chapter-list");
  plist.className = "projects carousel__track";

  function glossedTitle(title, terms) {
    var frag = document.createDocumentFragment();
    var marks = [];

    (terms || []).forEach(function (t) {
      var i = title.indexOf(t.term);
      if (i < 0) return;
      marks.push({ start: i, end: i + t.term.length, def: t.def });
    });
    marks.sort(function (a, b) { return a.start - b.start; });

    var pos = 0;
    marks.forEach(function (m) {
      if (m.start < pos) return;
      if (m.start > pos) frag.appendChild(document.createTextNode(title.slice(pos, m.start)));
      var g = el("span", "gloss", title.slice(m.start, m.end));
      g.tabIndex = 0;
      g.setAttribute("role", "button");
      g.setAttribute("aria-label", title.slice(m.start, m.end) + " — what this means");
      g.appendChild(el("span", "gloss__pop", m.def));
      frag.appendChild(g);
      pos = m.end;
    });
    if (pos < title.length) frag.appendChild(document.createTextNode(title.slice(pos)));
    return frag;
  }

  function placePop(g) {
    var pop = g.querySelector(".gloss__pop");
    var card = g.closest ? g.closest(".project") : null;
    if (!pop || !card) return;

    var gr = g.getBoundingClientRect(), cr = card.getBoundingClientRect();
    var pad = 14;
    var popW = pop.offsetWidth;

    var gLeft = gr.left - cr.left;
    var want  = gLeft;
    var max   = cr.width - popW - pad;
    var left  = Math.max(pad, Math.min(want, max));

    pop.style.left = left + "px";
    pop.style.top  = (gr.bottom - cr.top + 10) + "px";

    pop.style.setProperty("--arrow",
      Math.max(10, Math.min(gLeft - left + 10, popW - 22)) + "px");
  }

  C.research.projects.forEach(function (p) {
    var card = el("details", "project");

    var face = el("summary", "project__face");
    face.appendChild(el("span", "project__year", p.year));
    var h = el("h3", "project__title");
    h.appendChild(glossedTitle(p.title, p.terms));
    face.appendChild(h);
    face.appendChild(el("span", "project__more", "Details"));
    card.appendChild(face);

    var body = el("div", "project__body");
    var rows = [["Institution", p.institution], ["Advisor", p.advisor],
                ["Dates", p.dates], ["Location", p.location]];
    var dl = el("dl", "project__meta");
    rows.forEach(function (r) {
      if (!r[1]) return;
      dl.appendChild(el("dt", null, r[0]));
      dl.appendChild(el("dd", null, r[1]));
    });
    body.appendChild(dl);

    card.appendChild(body);
    plist.appendChild(card);
  });

  plist.addEventListener("mouseover", function (e) {
    var g = e.target.closest && e.target.closest(".gloss");
    if (g) placePop(g);
  });
  plist.addEventListener("focusin", function (e) {
    var g = e.target.closest && e.target.closest(".gloss");
    if (g) placePop(g);
  });

  (function () {
    var shell = $("projects-carousel");
    var dots = $("carousel-dots");
    var prev = $("carousel-prev");
    var next = $("carousel-next");
    var slides = Array.prototype.slice.call(plist.children);
    var n = slides.length;
    if (!shell || !n) return;

    var calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    var index = 0;
    var timer = null;
    var held = 0;

    function offset(i) {
      var d = i - index;
      if (d > n / 2) d -= n;
      if (d < -n / 2) d += n;
      return d;
    }

    function layout() {
      slides.forEach(function (slide, i) {
        var d = offset(i);
        var far = Math.abs(d);
        slide.style.transform =
          "translateX(-50%) translateX(" + (d * 66) + "%)" +
          " rotateY(" + (-d * 24) + "deg)" +
          " scale(" + (far ? 0.82 : 1) + ")";
        slide.style.zIndex = String(20 - far * 2);
        slide.classList.toggle("is-front", far === 0);
        slide.classList.toggle("is-side", far === 1);
        slide.classList.toggle("is-out", far > 1);
        if (far !== 0 && slide.open) slide.open = false;
      });
      Array.prototype.forEach.call(dots.children, function (d, i) {
        d.classList.toggle("is-on", i === index);
        d.setAttribute("aria-current", i === index ? "true" : "false");
      });
    }

    function measure() {
      var tall = 0;
      slides.forEach(function (slide) {
        var h = slide.offsetHeight;
        if (h > tall) tall = h;
      });
      if (tall) plist.style.height = tall + 12 + "px";
    }

    function goTo(i) {
      index = ((i % n) + n) % n;
      layout();
      measure();
    }

    function stop() { if (timer) { clearInterval(timer); timer = null; } }

    function play() {
      stop();
      if (calm.matches || held || document.hidden) return;
      timer = setInterval(function () { goTo(index + 1); }, 2500);
    }

    function hold(on) {
      held = Math.max(0, held + (on ? 1 : -1));
      if (held) stop(); else play();
    }

    for (var i = 0; i < n; i++) {
      (function (k) {
        var d = el("button", "carousel__dot");
        d.type = "button";
        d.setAttribute("aria-label", "Project " + (k + 1));
        d.addEventListener("click", function () { goTo(k); });
        dots.appendChild(d);
      })(i);
    }

    prev.addEventListener("click", function () { goTo(index - 1); });
    next.addEventListener("click", function () { goTo(index + 1); });

    slides.forEach(function (slide, i) {
      slide.addEventListener("click", function (e) {
        if (offset(i) === 0) return;
        e.preventDefault();
        goTo(i);
      });
    });

    shell.addEventListener("pointerenter", function () { hold(true); });
    shell.addEventListener("pointerleave", function () { hold(false); });
    shell.addEventListener("focusin", function () { hold(true); });
    shell.addEventListener("focusout", function () {
      if (!shell.contains(document.activeElement)) hold(false);
    });

    var dragX = 0, dragging = false;
    plist.addEventListener("pointerdown", function (e) {
      dragging = true;
      dragX = e.clientX;
      plist.classList.add("is-held");
      hold(true);
    });
    window.addEventListener("pointerup", function (e) {
      if (!dragging) return;
      dragging = false;
      plist.classList.remove("is-held");
      var dx = e.clientX - dragX;
      if (dx < -45) goTo(index + 1);
      else if (dx > 45) goTo(index - 1);
      hold(false);
    });

    var opened = false;
    plist.addEventListener("toggle", function () {
      var any = !!plist.querySelector(".project[open]");
      measure();
      if (any === opened) return;
      opened = any;
      hold(any);
    }, true);

    shell.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); goTo(index + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); goTo(index - 1); }
    });

    var resized = null;
    window.addEventListener("resize", function () {
      if (resized) clearTimeout(resized);
      resized = setTimeout(function () { plist.style.height = ""; measure(); }, 150);
    });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop(); else play();
    });

    if (window.IntersectionObserver) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) play(); else stop();
        });
      }, { threshold: 0.15 }).observe(shell);
    }

    goTo(0);
    setTimeout(measure, 400);
    play();
  })();

  document.addEventListener("click", function (e) {
    var g = e.target.closest && e.target.closest(".gloss");
    var open = document.querySelectorAll(".gloss.is-on");
    Array.prototype.forEach.call(open, function (o) {
      if (o !== g) o.classList.remove("is-on");
    });
    if (!g) return;
    e.preventDefault();
    e.stopPropagation();
    g.classList.toggle("is-on");
    if (g.classList.contains("is-on")) placePop(g);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var open = document.querySelectorAll(".gloss.is-on");
    Array.prototype.forEach.call(open, function (o) { o.classList.remove("is-on"); });
  });

  setText("publications-heading", C.publications.heading);
  var pubs = $("pub-list");
  var pubGroups = [];
  C.publications.items.forEach(function (p) {
    var g = pubGroups[pubGroups.length - 1];
    if (!g || g.year !== p.year) {
      g = { year: p.year, items: [] };
      pubGroups.push(g);
    }
    g.items.push(p);
  });

  pubGroups.forEach(function (group) {
    var li = el("li", "pubgroup");
    li.appendChild(el("p", "pubgroup__year", group.year));

    var list = el("div", "pubgroup__items");

    group.items.forEach(function (p) {
      var art = el("article", "pub");

      art.appendChild(el("p", "pub__venue", p.venue));

      var titleP = el("h3", "pub__title");
      if (p.link) {
        var a = el("a", "pub__link", p.title);
        a.href = p.link;
        a.rel = "noopener";
        a.target = "_blank";
        titleP.appendChild(a);
      } else {
        titleP.textContent = p.title;
      }
      art.appendChild(titleP);

      var authors = el("p", "pub__authors");
      bold(authors, p.authors);
      art.appendChild(authors);

      var meta = el("p", "pub__meta");
      if (p.note) meta.appendChild(el("span", "pub__cite", p.note));
      var cites = el("span", "pub__cites");
      meta.appendChild(cites);
      art.appendChild(meta);

      if (p.doi) pubCites[p.doi.toLowerCase()] = cites;

      list.appendChild(art);
    });

    li.appendChild(list);
    pubs.appendChild(li);
  });

  setText("skills-heading", C.skills.heading);
  var skills = $("skill-list");
  C.skills.groups.forEach(function (g) {
    var row = el("div", "skill");
    row.appendChild(el("dt", "skill__name", g.name));
    row.appendChild(el("dd", "skill__detail", g.detail));
    skills.appendChild(row);
  });

  setText("honors-heading", C.honors.heading);
  var honors = $("honor-list");
  C.honors.groups.forEach(function (g) {
    var block = el("div", "honor");
    block.appendChild(el("h2", "honor__name", g.name));
    var ul = el("ul", "honor__items");
    g.items.forEach(function (i) { ul.appendChild(el("li", null, i)); });
    block.appendChild(ul);
    honors.appendChild(block);
  });

  setText("contact-heading", C.contact.heading);
  var blurb = $("contact-blurb");
  blurb.textContent = "";
  linkify(blurb, C.contact.blurb);

  var mailP = document.querySelector(".contact__email");
  if (C.contact.email) {
    var mail = $("contact-email");
    mail.textContent = C.contact.email;
    mail.href = "mailto:" + C.contact.email;
  } else if (mailP) {
    mailP.remove();
  }

  var links = $("contact-links");
  C.contact.links.forEach(function (l) {
    var li = el("li");
    var a = el("a", "contact__linkitem", l.label);
    a.href = l.url;
    a.rel = "noopener";
    a.target = "_blank";
    li.appendChild(a);
    links.appendChild(li);
  });

  $("footer-text").textContent =
    "© " + new Date().getFullYear() + " " + C.hero.name +
    (C.footer.updated ? " · Last updated " + C.footer.updated : "");

  var nav = $("nav");
  var links_ = Array.prototype.slice.call(document.querySelectorAll(".nav__link"));
  var sections = links_.map(function (a) {
    return document.getElementById(a.getAttribute("href").slice(1));
  });

  var introForNav = document.getElementById("intro");

  function measureNav() {
    document.documentElement.style.setProperty("--nav-h", nav.offsetHeight + "px");
  }
  measureNav();
  window.addEventListener("resize", measureNav, { passive: true });

  function onScroll() {
    nav.classList.toggle("is-stuck", window.scrollY > 24);

    if (introForNav) {
      nav.classList.toggle("nav--hidden",
        window.scrollY < introForNav.offsetHeight * 0.5);
    }
    var y = window.scrollY + window.innerHeight * 0.3;
    var active = -1;
    sections.forEach(function (s, i) { if (s && s.offsetTop <= y) active = i; });
    links_.forEach(function (a, i) { a.classList.toggle("is-active", i === active); });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "IntersectionObserver" in window) {
    var targets = document.querySelectorAll(
      ".hero__name, .hero__tagline, .hero__affil, .hero__status, .hero__cta, " +
      ".section .eyebrow, .question, .lede, .stat, .about__grid, .card, .edu__item, " +
      ".carousel, .pubgroup, .skill, .honor, .contact__blurb, .contact__email, .contact__links"
    );
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });

    targets.forEach(function (t) {
      t.classList.add("reveal");
      var sibs = t.parentNode ? t.parentNode.children : [t];
      var i = 0, n = 0;
      for (n = 0; n < sibs.length; n++) {
        if (sibs[n] === t) { i = n; break; }
      }
      var step = Math.min(i, 5) * 70;
      if (step) t.style.transitionDelay = step + "ms";
      io.observe(t);
    });

    function stuckNow() {
      var stuck = [];
      Array.prototype.forEach.call(
        document.querySelectorAll(".reveal:not(.is-in)"), function (t) {
          var r = t.getBoundingClientRect();
          if (r.top < window.innerHeight && r.bottom > 0) stuck.push(t);
        });
      return stuck;
    }

    setTimeout(function () {
      if (!stuckNow().length) return;
      function sweep() {
        Array.prototype.forEach.call(
          document.querySelectorAll(".reveal:not(.is-in)"), function (t) {
            if (t.getBoundingClientRect().top < window.innerHeight) {
              t.style.transitionDelay = "";
              t.classList.add("is-in");
            }
          });
      }
      window.addEventListener("scroll", sweep, { passive: true });
      window.addEventListener("resize", sweep, { passive: true });
      sweep();
    }, 4000);
  }
})();
