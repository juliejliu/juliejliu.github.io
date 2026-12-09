/* site.js — 把 content.js 里的文字渲染到页面上。
   你不需要修改这个文件。改文字请改 content.js。 */

(function () {
  "use strict";

  var C = window.CONTENT || CONTENT;

  /* ---------- 小工具 ---------- */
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

  /* 把 **这样** 的文字变成 <strong>，其余内容按纯文本处理（防止注入） */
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

  /* 把 [文字](网址) 变成真正的链接，其余原样保留。
     content.js 里这样写就行：[Email](mailto:someone@example.com) */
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

  /* ---------- 导航 ---------- */
  var navList = $("nav-list");
  C.nav.forEach(function (item) {
    var li = el("li");
    var a = el("a", "nav__link", item.label);
    a.href = "#" + item.target;
    li.appendChild(a);
    navList.appendChild(li);
  });

  /* ---------- 开场屏 ---------- */
  var introSec = $("intro");
  if (introSec && C.intro && C.intro.show) {
    var iName = $("intro-name");
    C.intro.name.split("\n").forEach(function (line, i) {
      if (i) iName.appendChild(el("br"));
      /* 括号里的部分单独包一层，样式见 styles.css 的 .intro__paren */
      line.split(/(\([^)]*\))/g).forEach(function (part) {
        if (!part) return;
        if (part.charAt(0) === "(") iName.appendChild(el("em", "intro__paren", part));
        else iName.appendChild(document.createTextNode(part));
      });
    });

    var iMeta = $("intro-meta");
    (C.intro.meta || "").split("\n").forEach(function (line, i) {
      if (i) iMeta.appendChild(el("br"));
      iMeta.appendChild(document.createTextNode(line));
    });

    setText("intro-cue", C.intro.cue || "");

    /* 滚动时开场屏的名字就地淡出上移，下面的首屏浮上来；
       底图是固定的一整层，两屏之间不会出现背景接缝。
       万一这段没跑起来，就只是一次普通的滚动，不会有任何东西挡住内容。 */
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

        /* 开场屏：滚过它高度的 68% 就完全淡掉，比它滚出视野早一点 */
        var t = clamp01(y / ((introSec.offsetHeight || 1) * 0.68));
        if (reduceMotion) {
          inner.style.opacity = t >= 1 ? "0" : "1";
        } else {
          inner.style.opacity = String(1 - t);
          inner.style.transform = "translateY(" + (-t * 56).toFixed(1) + "px)";
        }

        /* 底图：从正文第一节刚露头开始淡出，到它占住大半屏时淡完。
           边缘的柔和过渡交给 .section--first::before 那段渐变，两者配合才没有接缝。 */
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
    /* 导航栏左边那个名字改成跳回最顶上 */
    document.querySelector(".nav__mark").setAttribute("href", "#intro");
  } else if (introSec) {
    introSec.parentNode.removeChild(introSec);
    introSec = null;
  }

  /* ---------- 首屏 ---------- */
  setText("hero-name", C.hero.name);

  /* tagline 里的 \n = 换行。每段包一个 inline-block，
     这样宽屏在指定位置断行，窄屏放不下时还能正常回流 */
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

  /* 头像：小尺寸圆形，紧挨着名字那一行。
     content.js 里 hero.photo 为空就不显示。 */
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

  /* ---------- About ---------- */
  setText("about-heading", C.about.heading);
  var aboutBody = $("about-body");
  C.about.paragraphs.forEach(function (p) {
    aboutBody.appendChild(el("p", null, p));
  });

  var eduList = $("education-list");
  C.about.education.forEach(function (e) {
    var li = el("li", "edu__item");

    /* 校徽放在左边一栏；content.js 里 logo 留空就不显示，文字自动占满 */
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

  /* ---------- The question + 三个角度 ---------- */
  setText("interests-heading", C.interests.heading);
  setText("interests-question", C.interests.question);
  setText("interests-intro", C.interests.intro);
  var cards = $("interest-cards");
  C.interests.cards.forEach(function (c, i) {
    var li = el("li", "card");
    li.appendChild(el("span", "card__num", String(i + 1).padStart(2, "0")));
    li.appendChild(el("h2", "card__title", c.title));
    li.appendChild(el("p", "card__detail", c.detail));
    cards.appendChild(li);
  });

  /* ---------- Research：每个项目一张可展开的卡片 ---------- */
  setText("research-heading", C.research.heading);

  /* 引言留空就把那一段整个去掉 */
  var rIntro = $("research-intro");
  if (C.research.intro) { rIntro.textContent = C.research.intro; }
  else if (rIntro) { rIntro.parentNode.removeChild(rIntro); }

  var plist = $("chapter-list");
  plist.className = "projects";

  /* 把标题里出现的名词包成可悬浮的 <span class="gloss">，解释藏在里面 */
  function glossedTitle(title, terms) {
    var frag = document.createDocumentFragment();
    var marks = [];

    (terms || []).forEach(function (t) {
      var i = title.indexOf(t.term);
      if (i < 0) return;           // 标题里找不到这个词，就安静地跳过
      marks.push({ start: i, end: i + t.term.length, def: t.def });
    });
    marks.sort(function (a, b) { return a.start - b.start; });

    var pos = 0;
    marks.forEach(function (m) {
      if (m.start < pos) return;   // 和前一个词重叠，跳过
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

  /* 解释框挂在整张卡片上，位置按名词的位置算出来，并夹在卡片左右边距之内，
     这样无论名词在标题的哪个位置，框都不会跑到卡片外面 */
  function placePop(g) {
    var pop = g.querySelector(".gloss__pop");
    var card = g.closest ? g.closest(".project") : null;
    if (!pop || !card) return;

    var gr = g.getBoundingClientRect(), cr = card.getBoundingClientRect();
    var pad = 14;
    var popW = pop.offsetWidth;

    var gLeft = gr.left - cr.left;          // 名词相对卡片的位置
    var want  = gLeft;                      // 默认和名词左对齐
    var max   = cr.width - popW - pad;
    var left  = Math.max(pad, Math.min(want, max));

    pop.style.left = left + "px";
    pop.style.top  = (gr.bottom - cr.top + 10) + "px";
    /* 小三角对准名词 */
    pop.style.setProperty("--arrow",
      Math.max(10, Math.min(gLeft - left + 10, popW - 22)) + "px");
  }

  C.research.projects.forEach(function (p) {
    var card = el("details", "project");

    /* 卡片正面：年份 + 标题（标题里的名词可悬浮） */
    var face = el("summary", "project__face");
    face.appendChild(el("span", "project__year", p.year));
    var h = el("h3", "project__title");
    h.appendChild(glossedTitle(p.title, p.terms));
    face.appendChild(h);
    face.appendChild(el("span", "project__more", "Details"));
    card.appendChild(face);

    /* 展开后的内容 */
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

  /* 鼠标移上去 / 键盘聚焦时先算一下位置 */
  plist.addEventListener("mouseover", function (e) {
    var g = e.target.closest && e.target.closest(".gloss");
    if (g) placePop(g);
  });
  plist.addEventListener("focusin", function (e) {
    var g = e.target.closest && e.target.closest(".gloss");
    if (g) placePop(g);
  });

  /* 手机上没有悬浮：点一下名词就展开解释，并且不要把卡片也一起折叠了 */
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

  /* ---------- Publications ---------- */
  setText("publications-heading", C.publications.heading);
  var pubs = $("pub-list");
  C.publications.items.forEach(function (p) {
    var li = el("li", "pub");

    var authors = el("p", "pub__authors");
    bold(authors, p.authors);
    li.appendChild(authors);

    var titleP = el("p", "pub__title");
    if (p.link) {
      var a = el("a", "pub__link", p.title);
      a.href = p.link;
      a.rel = "noopener";
      a.target = "_blank";
      titleP.appendChild(a);
    } else {
      titleP.textContent = p.title;
    }
    li.appendChild(titleP);

    var meta = el("p", "pub__meta");
    /* 期刊名单独一个 class，样式见 styles.css 的 .pub__venue */
    meta.appendChild(el("em", "pub__venue", p.venue));
    meta.appendChild(document.createTextNode(". "));
    meta.appendChild(el("strong", null, p.year));
    if (p.note) meta.appendChild(document.createTextNode(". " + p.note));
    li.appendChild(meta);

    pubs.appendChild(li);
  });

  /* ---------- Skills ---------- */
  setText("skills-heading", C.skills.heading);
  var skills = $("skill-list");
  C.skills.groups.forEach(function (g) {
    var row = el("div", "skill");
    row.appendChild(el("dt", "skill__name", g.name));
    row.appendChild(el("dd", "skill__detail", g.detail));
    skills.appendChild(row);
  });

  /* ---------- Honors ---------- */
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

  /* ---------- Contact ---------- */
  setText("contact-heading", C.contact.heading);
  var blurb = $("contact-blurb");
  blurb.textContent = "";
  linkify(blurb, C.contact.blurb);
  /* 邮箱：content.js 里 contact.email 为空就整行不显示 */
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

  /* ---------- Footer ---------- */
  $("footer-text").textContent =
    "© " + new Date().getFullYear() + " " + C.hero.name +
    (C.footer.updated ? " · Last updated " + C.footer.updated : "");

  /* ---------- 导航高亮 + 滚动后加阴影 ---------- */
  var nav = $("nav");
  var links_ = Array.prototype.slice.call(document.querySelectorAll(".nav__link"));
  var sections = links_.map(function (a) {
    return document.getElementById(a.getAttribute("href").slice(1));
  });

  /* 开场屏被移除时这里就是 null，下面的判断会自动跳过 */
  var introForNav = document.getElementById("intro");

  /* 把导航栏的实际高度告诉 CSS，开场屏据此刚好占满一屏 */
  function measureNav() {
    document.documentElement.style.setProperty("--nav-h", nav.offsetHeight + "px");
  }
  measureNav();
  window.addEventListener("resize", measureNav, { passive: true });

  function onScroll() {
    nav.classList.toggle("is-stuck", window.scrollY > 24);
    /* 还停在开场屏上时，把导航栏淡出 */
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

  /* ---------- 进场淡入（尊重“减少动态效果”系统设置） ---------- */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "IntersectionObserver" in window) {
    var targets = document.querySelectorAll(
      ".hero__name, .hero__tagline, .hero__affil, .hero__status, .hero__cta, " +
      ".section .eyebrow, .question, .lede, .about__grid, .card, .edu__item, " +
      ".project, .pub, .skill, .honor, .contact__blurb, .contact__email, .contact__links"
    );
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });

    /* 同一个父元素里的同类元素依次延迟一点出现，最多错开到第 6 个，
       再多就一起出来，免得列表长了下面的元素等太久 */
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

    /* 保险：绝不让文字永远隐形。
       4 秒后检查一次——如果有元素已经在视野里却还没被标记，说明观察器没在工作，
       这时改用滚动兜底，边滚边显示。观察器正常时什么都不做，
       后面章节的进场动画照常保留。 */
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
      if (!stuckNow().length) return;        // 观察器正常，只是还没滚到那儿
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
