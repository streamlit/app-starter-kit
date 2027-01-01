// Gita and Bible, Side by Side — rendering logic.
//
// Views:
// - Intro (home route "#/") — redesigned landing page with hero, personal
//   introduction ("A Journey of Understanding"), search suggestions, subject
//   grid, and scripture source cards.
// - Subject ("#/subject/<id>") — one thematic comparison, unchanged.
// - Search overlay — typed queries render ranked results from search.js;
//   clearing the box restores whichever view was active before.
(function () {
  "use strict";

  var DATA = window.APP_DATA;
  var SOURCES = DATA.SOURCES;
  var GITA = DATA.GITA;
  var BIBLE = DATA.BIBLE;
  var THEMES = DATA.THEMES;
  var SEARCH = window.SEARCH_API || null;

  var navEl    = document.getElementById("theme-nav");
  var mainEl   = document.getElementById("main");
  var searchEl = document.getElementById("search");
  var footEl   = document.getElementById("foot");

  var selectedId = THEMES[0].id;
  var view = "intro"; // "intro" | "subject"

  // ---- DOM helpers -------------------------------------------------------

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function link(href, label, primary) {
    var a = document.createElement("a");
    a.className = primary ? "primary" : "";
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = label;
    return a;
  }

  // ---- Scripture cards ---------------------------------------------------

  function gitaCard(key, hit) {
    var v = GITA[key];
    if (!v) return null;
    var card = el("article", "card card-gita" + (hit ? " card-hit" : ""));
    card.appendChild(el("h3", "card-ref", v.ref));
    card.appendChild(el("p", "sanskrit", v.sanskrit));
    var block = el("blockquote");
    block.appendChild(el("div", "quote-label", "Translation (Heritage IITK)"));
    block.appendChild(el("p", "quote-text", v.translation));
    card.appendChild(block);
    var links = el("div", "card-links");
    links.appendChild(link(v.url, "heritage.iitk.ac.in/SBG/" + key, true));
    card.appendChild(links);
    return card;
  }

  function bibleCard(key, hit) {
    var v = BIBLE[key];
    if (!v) return null;
    var card = el("article", "card card-bible" + (hit ? " card-hit" : ""));
    card.appendChild(el("h3", "card-ref", v.ref));
    var block = el("blockquote");
    block.appendChild(el("p", "quote-text", v.text));
    card.appendChild(block);
    var links = el("div", "card-links");
    links.appendChild(link(SOURCES.bible.home, "worldenglish.bible", true));
    links.appendChild(link(SOURCES.bible.read, "Read WEB online"));
    links.appendChild(link(SOURCES.bible.text, "WEB text files"));
    card.appendChild(links);
    return card;
  }

  function column(headClass, headText, stackClass, cards) {
    var wrap = document.createElement("section");
    wrap.appendChild(el("div", "column-head " + headClass, headText));
    var stack = el("div", stackClass);
    cards.forEach(function (c) { if (c) stack.appendChild(c); });
    wrap.appendChild(stack);
    return wrap;
  }

  // ---- Theme rendering ---------------------------------------------------

  function themeSection(theme, index, hits) {
    var hitSet = hits || null;
    function isHit(side, key) {
      return !!hitSet && hitSet[side + ":" + key] === 1;
    }
    var section = document.createElement("section");
    section.className = "theme";
    section.id = "theme-" + theme.id;

    var head = el("header", "theme-head");
    head.appendChild(el("h2", null, (index + 1) + ". " + theme.title));
    head.appendChild(el("p", "theme-question", theme.question));
    var gCount = theme.gita.length;
    var bCount = theme.bible.length;
    head.appendChild(el("p", "theme-count",
      gCount + " Gita verse" + (gCount === 1 ? "" : "s") + " beside " +
      bCount + " Bible passage" + (bCount === 1 ? "" : "s")));
    section.appendChild(head);

    var grid = el("div", "compare-grid");
    var gCards = theme.gita.map(function (k) { return gitaCard(k, isHit("gita", k)); });
    var bCards = theme.bible.map(function (k) { return bibleCard(k, isHit("bible", k)); });
    grid.appendChild(column("col-head-gita", "Bhagavad Gita — Heritage IIT Kanpur",
      "card-stack", gCards));
    grid.appendChild(column("col-head-bible", "Bible — World English Bible",
      "card-stack", bCards));
    section.appendChild(grid);

    var notes = el("div", "notes");
    notes.appendChild(el("p", "notes-label",
      "Editorial notes — interpretation, kept separate from the quotations above"));
    var sharedNote = el("div", "note");
    sharedNote.appendChild(el("h3", null, "Shared ground"));
    sharedNote.appendChild(el("p", null, theme.shared));
    var differNote = el("div", "note");
    differNote.appendChild(el("h3", null, "Where they differ"));
    differNote.appendChild(el("p", null, theme.differ));
    notes.appendChild(sharedNote);
    notes.appendChild(differNote);
    section.appendChild(notes);

    return section;
  }

  function pager(theme) {
    var idx = THEMES.indexOf(theme);
    var bar = el("div", "pager");
    var prev = el("button", null, idx > 0 ? "← Previous subject" : "← Back to first subject");
    prev.addEventListener("click", function () {
      selectTheme(THEMES[idx > 0 ? idx - 1 : 0].id);
    });
    var next = el("button", null,
      idx < THEMES.length - 1 ? "Next subject →" : "Back to first subject →");
    next.addEventListener("click", function () {
      selectTheme(THEMES[idx < THEMES.length - 1 ? idx + 1 : 0].id);
    });
    bar.appendChild(prev);
    bar.appendChild(next);
    return bar;
  }

  function renderSingle(theme) {
    mainEl.textContent = "";
    mainEl.appendChild(themeSection(theme, THEMES.indexOf(theme), null));
    mainEl.appendChild(pager(theme));
  }

  // ---- Intro / home view -------------------------------------------------

  function suggestionChip(query) {
    var chip = el("button", "chip", query);
    chip.type = "button";
    chip.addEventListener("click", function () { runSearchFrom(query); });
    return chip;
  }

  function renderIntro() {
    mainEl.textContent = "";
    var intro = el("section", "intro");
    intro.id = "intro";

    // ── Section 1: Hero ────────────────────────────────────────────────────
    var hero = el("div", "hero");

    hero.appendChild(el("p", "hero-kicker", "An invitation to understanding"));

    var title = el("h2", "hero-title",
      "One God. One Family. Many Sacred Paths.");
    title.id = "intro-title";
    hero.appendChild(title);

    hero.appendChild(el("div", "hero-rule"));

    hero.appendChild(el("p", "hero-lede hero-lede-lead",
      "Sharing wisdom. Inspiring understanding. Connecting humanity."));

    hero.appendChild(el("p", "hero-lede",
      "Explore timeless teachings from the Bhagavad Gita and the Bible, " +
      "and discover wisdom that touches every human life — faith, love, " +
      "forgiveness, duty, purpose and inner peace."));

    hero.appendChild(el("p", "hero-close",
      "Different traditions. Different expressions of faith. " +
      "One human family under God's grace."));

    var attribution = el("p", "hero-attribution");
    attribution.appendChild(document.createTextNode("Gita: "));
    attribution.appendChild(link(SOURCES.gita.home,
      "Heritage IIT Kanpur — Srimad Bhagavad Gita"));
    attribution.appendChild(document.createTextNode(" · Bible: "));
    attribution.appendChild(link(SOURCES.bible.home,
      "World English Bible (public domain)"));
    hero.appendChild(attribution);

    var actions = el("div", "hero-actions");
    var beginBtn = el("button", "hero-cta", "Explore Wisdom");
    beginBtn.type = "button";
    beginBtn.addEventListener("click", function () {
      var grid = document.getElementById("subjects-section");
      if (grid) grid.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    actions.appendChild(beginBtn);
    hero.appendChild(actions);

    var suggestions = el("div", "hero-suggest");
    suggestions.appendChild(el("p", "chips-label",
      "What wisdom are you seeking today? Try one of these:"));
    var chips = el("div", "chips");
    var list = SEARCH ? SEARCH.suggestions : [];
    list.forEach(function (q) { chips.appendChild(suggestionChip(q)); });
    suggestions.appendChild(chips);
    hero.appendChild(suggestions);

    intro.appendChild(hero);

    // ── Section 2: A Journey of Understanding ─────────────────────────────
    var journey = el("section", "journey");

    journey.appendChild(el("p", "journey-label", "A personal reflection"));
    journey.appendChild(el("h2", "journey-title", "A Journey of Understanding"));

    var faithStmt = el("blockquote", "faith-statement",
      "I believe God is One, and we are all His children — " +
      "one human family, connected by His love and grace.");
    journey.appendChild(faithStmt);

    var body = el("div", "journey-body");

    body.appendChild(el("p", null,
      "Just as the sun shines across the Earth, reaching different lands and " +
      "touching lives in countless ways, God's blessings and divine presence " +
      "are experienced and embraced by humanity through different traditions, " +
      "cultures and faiths."));

    body.appendChild(el("p", null,
      "This application is a humble effort to bring together incredibly " +
      "meaningful and impactful teachings from different sacred scriptures, " +
      "exploring some of life's most important questions and challenges."));

    body.appendChild(el("p", null,
      "It is not intended to suggest that one scripture or faith is better " +
      "than another, nor to compare, compete or establish similarities where " +
      "differences exist. Every sacred text has its own wisdom, depth and " +
      "significance, deserving of respect."));

    body.appendChild(el("p", null,
      "The purpose is simply to guide readers through these timeless teachings, " +
      "beginning with the Bhagavad Gita and the Bible, and exploring their " +
      "messages on subjects that touch every human life — faith, love, " +
      "forgiveness, duty, purpose, inner peace and our relationship with God."));

    body.appendChild(el("p", null,
      "As this initiative grows, I hope to welcome teachings from additional " +
      "sacred scriptures and traditions, making this a broader journey of " +
      "learning, reflection and understanding."));

    journey.appendChild(body);

    var journeyClose = el("p", "journey-close",
      "With gratitude and God's blessings.");
    journey.appendChild(journeyClose);

    intro.appendChild(journey);

    // ── Section 3: Subject grid ────────────────────────────────────────────
    var subjectsSection = el("section", "subjects");
    subjectsSection.id = "subjects-section";

    var subjectsHead = el("header", "subjects-head");
    subjectsHead.appendChild(el("h2", null, "Explore Wisdom by Subject"));
    subjectsHead.appendChild(el("p", "subjects-sub",
      "Each subject sets verified Gita verses beside Bible passages, " +
      "with editorial notes on shared themes and honest differences."));
    subjectsSection.appendChild(subjectsHead);

    var grid = el("div", "subject-grid");
    THEMES.forEach(function (theme, i) {
      var card = el("button", "subject-card");
      card.type = "button";
      card.appendChild(el("span", "subject-num", String(i + 1).padStart(2, "0")));
      card.appendChild(el("span", "subject-title", theme.title));
      card.appendChild(el("span", "subject-question", theme.question));
      card.appendChild(el("span", "subject-meta",
        theme.gita.length + " Gita verses · " +
        theme.bible.length + " Bible passages"));
      card.addEventListener("click", function () { selectTheme(theme.id); });
      grid.appendChild(card);
    });
    subjectsSection.appendChild(grid);
    intro.appendChild(subjectsSection);

    // ── Section 4: Scripture sources ──────────────────────────────────────
    var sources = el("section", "scripture-sources");

    sources.appendChild(el("h2", null, "Explore the Scriptures"));
    sources.appendChild(el("p", "scripture-sources-sub",
      "Every verse quoted on this platform comes directly from these " +
      "two trusted sources."));

    var srcGrid = el("div", "scripture-grid");

    var gitaSrc = el("div", "scripture-source-card gita-source");
    gitaSrc.appendChild(el("p", "scripture-source-name", "Bhagavad Gita"));
    gitaSrc.appendChild(el("p", "scripture-source-desc",
      "Verses and translations from Heritage IIT Kanpur — Srimad Bhagavad " +
      "Gita Supersite. Every card links to its exact verse page."));
    srcGrid.appendChild(gitaSrc);

    var bibleSrc = el("div", "scripture-source-card bible-source");
    bibleSrc.appendChild(el("p", "scripture-source-name", "The Bible"));
    bibleSrc.appendChild(el("p", "scripture-source-desc",
      "Passages from the World English Bible — a public-domain modern " +
      "English translation, free to read and copy."));
    srcGrid.appendChild(bibleSrc);

    sources.appendChild(srcGrid);
    intro.appendChild(sources);

    mainEl.appendChild(intro);
  }

  // ---- Search ------------------------------------------------------------

  function legacyThemeText(theme) {
    var parts = [theme.title, theme.question, theme.shared, theme.differ];
    theme.gita.forEach(function (k) {
      var v = GITA[k];
      if (v) parts.push(v.ref, v.translation);
    });
    theme.bible.forEach(function (k) {
      var v = BIBLE[k];
      if (v) parts.push(v.ref, v.text);
    });
    return parts.join(" ").toLowerCase();
  }

  function refsText(theme, match) {
    var out = [];
    theme.gita.forEach(function (k) {
      var v = GITA[k];
      if (v && match.refsSet[v.ref]) out.push(v.ref);
    });
    theme.bible.forEach(function (k) {
      var v = BIBLE[k];
      if (v && match.refsSet[v.ref]) out.push(v.ref);
    });
    return out;
  }

  function renderSearch(query) {
    mainEl.textContent = "";

    var result;
    if (SEARCH) {
      result = SEARCH.search(query);
    } else {
      var q = String(query || "").trim().toLowerCase();
      result = {
        kind: "themes",
        concepts: [],
        matches: THEMES.filter(function (t) {
          return legacyThemeText(t).indexOf(q) !== -1;
        }).map(function (t) {
          return { id: t.id, score: 1, label: "Match", refs: [] };
        })
      };
    }

    if (result.kind === "none") {
      var none = el("div", "no-results");
      none.appendChild(el("h2", null, "No match for that question yet"));
      none.appendChild(el("p", null,
        'Nothing in the current subjects answers "' + query.trim() +
        '". Try one of the questions below or browse all subjects.'));
      var chips = el("div", "chips");
      (SEARCH ? SEARCH.suggestions : []).slice(0, 5)
        .forEach(function (q2) { chips.appendChild(suggestionChip(q2)); });
      none.appendChild(chips);
      var browse = el("button", "hero-cta", "Browse all subjects");
      browse.type = "button";
      browse.addEventListener("click", function () {
        searchEl.value = "";
        restoreView();
      });
      none.appendChild(browse);
      mainEl.appendChild(none);
      return;
    }

    var meta = el("div", "results-meta");
    meta.setAttribute("role", "status");
    meta.setAttribute("aria-live", "polite");

    if (result.kind === "reference") {
      meta.appendChild(el("p", "results-line",
        "Scripture reference found: " + result.reference.label +
        ". Showing the subject that quotes it."));
    } else {
      var line = el("p", "results-line",
        "Showing " + result.matches.length + " subject" +
        (result.matches.length === 1 ? "" : "s") +
        " for your question, ranked by relevance.");
      meta.appendChild(line);
      if (result.concepts && result.concepts.length) {
        var wrap = el("p", "concept-wrap");
        wrap.appendChild(document.createTextNode("Understood as being about "));
        result.concepts.slice(0, 4).forEach(function (c, i) {
          if (i > 0) wrap.appendChild(document.createTextNode(" · "));
          wrap.appendChild(el("span", "concept-chip", c.label));
        });
        meta.appendChild(wrap);
      }
    }
    mainEl.appendChild(meta);

    var themeById = Object.create(null);
    THEMES.forEach(function (t) { themeById[t.id] = t; });

    result.matches.forEach(function (match) {
      var theme = themeById[match.id];
      if (!theme) return;

      var refsSet = Object.create(null);
      (match.refs || []).forEach(function (r) { refsSet[r] = 1; });
      match.refsSet = refsSet;
      var hits = Object.create(null);
      theme.gita.forEach(function (k) {
        var v = GITA[k];
        if (v && refsSet[v.ref]) hits["gita:" + k] = 1;
      });
      theme.bible.forEach(function (k) {
        var v = BIBLE[k];
        if (v && refsSet[v.ref]) hits["bible:" + k] = 1;
      });

      var wrap = el("article", "search-result");
      var metaLine = el("div", "result-meta");
      metaLine.appendChild(el("span", "result-label", match.label));
      var matchedRefs = refsText(theme, match);
      metaLine.appendChild(el("span", "matched-refs",
        matchedRefs.length
          ? "Matched scripture: " + matchedRefs.join(" · ")
          : "Matched on subject title, question or editorial notes."));
      wrap.appendChild(metaLine);
      wrap.appendChild(themeSection(theme, THEMES.indexOf(theme), hits));
      mainEl.appendChild(wrap);
    });
  }

  function runSearchFrom(query) {
    searchEl.value = query;
    renderSearch(query);
    if (mainEl.scrollIntoView) {
      mainEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  // ---- Navigation --------------------------------------------------------

  function renderNav(activeId) {
    navEl.textContent = "";
    navEl.appendChild(el("div", "nav-title",
      THEMES.length + " shared subjects"));

    var home = el("button",
      view === "intro" ? "nav-home active" : "nav-home");
    home.type = "button";
    home.appendChild(el("span", "nav-num", "•"));
    home.appendChild(document.createTextNode("Introduction"));
    home.appendChild(el("span", "nav-question", "One God. One Family."));
    home.addEventListener("click", function () {
      searchEl.value = "";
      showIntro();
    });
    navEl.appendChild(home);

    THEMES.forEach(function (theme, i) {
      var btn = el("button",
        theme.id === activeId && view === "subject" ? "active" : null);
      btn.type = "button";
      btn.appendChild(el("span", "nav-num", String(i + 1).padStart(2, "0")));
      btn.appendChild(document.createTextNode(theme.title));
      btn.appendChild(el("span", "nav-question", theme.question));
      btn.addEventListener("click", function () {
        searchEl.value = "";
        selectTheme(theme.id);
      });
      navEl.appendChild(btn);
    });
  }

  function showIntro(skipScroll) {
    view = "intro";
    renderNav(null);
    renderIntro();
    if (window.location.hash !== "#/" && window.location.hash !== "") {
      window.history.replaceState(null, "", "#/");
    }
    if (!skipScroll) mainEl.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function selectTheme(id, skipScroll) {
    var theme = null;
    for (var i = 0; i < THEMES.length; i += 1) {
      if (THEMES[i].id === id) { theme = THEMES[i]; break; }
    }
    if (!theme) theme = THEMES[0];
    selectedId = theme.id;
    view = "subject";
    renderNav(theme.id);
    renderSingle(theme);
    if (window.location.hash !== "#/subject/" + theme.id) {
      window.history.replaceState(null, "", "#/subject/" + theme.id);
    }
    if (!skipScroll) mainEl.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function restoreView() {
    if (view === "intro") showIntro(true);
    else selectTheme(selectedId, true);
  }

  searchEl.addEventListener("input", function () {
    var q = searchEl.value;
    if (q.trim().length >= 2) {
      renderNav(view === "subject" ? selectedId : null);
      renderSearch(q);
    } else {
      restoreView();
    }
  });

  window.addEventListener("hashchange", function () {
    var m = /^#\/subject\/([a-z0-9-]+)/.exec(window.location.hash);
    if (m && searchEl.value.trim().length < 2) {
      selectTheme(m[1]);
    } else if (
      (window.location.hash === "" ||
       window.location.hash === "#/" ||
       window.location.hash === "#") &&
      searchEl.value.trim().length < 2
    ) {
      showIntro();
    }
  });

  // ---- Footer ------------------------------------------------------------

  footEl.textContent = "";

  var footBrand = el("p");
  footBrand.innerHTML =
    '<strong style="font-family:\'Lora\',Georgia,serif;color:#244B3A">' +
    'Gita and Bible, Side by Side</strong> — ' +
    'One God. One Family. Many Sacred Paths.';
  footEl.appendChild(footBrand);

  var h1f = el("h3", null, "About the sources");
  footEl.appendChild(h1f);

  var p1 = el("p");
  p1.appendChild(document.createTextNode(
    "Gita verses and translations are quoted from the Srimad Bhagavad Gita " +
    "section of "));
  p1.appendChild(link(SOURCES.gita.home, "Heritage IIT Kanpur"));
  p1.appendChild(document.createTextNode(
    ", where every card links to its exact verse page (e.g. "));
  p1.appendChild(link("https://heritage.iitk.ac.in/SBG/2.47", "SBG 2.47"));
  p1.appendChild(document.createTextNode(
    "). Sanskrit wording and translations follow that site, reproduced verbatim."));
  footEl.appendChild(p1);

  var p2 = el("p");
  p2.appendChild(document.createTextNode(
    "Bible quotations are from the "));
  p2.appendChild(link(SOURCES.bible.home, "World English Bible"));
  p2.appendChild(document.createTextNode(
    ", a public-domain modern English translation. Every quotation is free to copy."));
  footEl.appendChild(p2);

  var h2f = el("h3", null, "A note on approach");
  footEl.appendChild(h2f);

  var p3 = el("p");
  p3.textContent =
    "The subject groupings and editorial notes on shared ground and differences " +
    "are written for this comparison; the quotations themselves are the source texts. " +
    "Neither source endorses this application. This is an initiative for exploration, " +
    "reflection and learning — not competition between faiths.";
  footEl.appendChild(p3);

  // ---- Test hooks (harmless in production) -------------------------------

  window.__APP_TEST__ = {
    runSearch:   function (q)  { runSearchFrom(q); },
    clearSearch: function ()   { searchEl.value = ""; restoreView(); },
    goHome:      function ()   { showIntro(true); },
    openSubject: function (id) { selectTheme(id, true); },
    view:        function ()   { return view; }
  };

  // ---- Boot --------------------------------------------------------------

  var m = /^#\/subject\/([a-z0-9-]+)/.exec(window.location.hash);
  if (m) {
    selectTheme(m[1], true);
  } else {
    showIntro(true);
  }
})();
