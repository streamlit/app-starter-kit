// Gita and Bible, Side by Side — rendering logic.
(function () {
  "use strict";

  var DATA = window.APP_DATA;
  var SOURCES = DATA.SOURCES;
  var GITA = DATA.GITA;
  var BIBLE = DATA.BIBLE;
  var THEMES = DATA.THEMES;

  var navEl = document.getElementById("theme-nav");
  var mainEl = document.getElementById("main");
  var searchEl = document.getElementById("search");
  var footEl = document.getElementById("foot");

  var selectedId = THEMES[0].id;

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

  // ---- cards -------------------------------------------------------------

  function gitaCard(key) {
    var v = GITA[key];
    if (!v) return null;
    var card = el("article", "card card-gita");
    card.appendChild(el("h3", "card-ref", v.ref));
    card.appendChild(el("p", "sanskrit", v.sanskrit));
    var block = el("blockquote");
    var label = el("div", "quote-label", "Translation (Heritage IITK)");
    block.appendChild(label);
    block.appendChild(el("p", "quote-text", v.translation));
    card.appendChild(block);
    var links = el("div", "card-links");
    links.appendChild(link(v.url, "heritage.iitk.ac.in/SBG/" + key, true));
    card.appendChild(links);
    return card;
  }

  function bibleCard(key) {
    var v = BIBLE[key];
    if (!v) return null;
    var card = el("article", "card card-bible");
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

  // ---- theme rendering ---------------------------------------------------

  function themeSection(theme, index) {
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
    var gCards = theme.gita.map(gitaCard);
    var bCards = theme.bible.map(bibleCard);
    grid.appendChild(column("col-head-gita", "Bhagavad Gita - Heritage IIT Kanpur",
      "card-stack", gCards));
    grid.appendChild(column("col-head-bible", "Bible - World English Bible",
      "card-stack", bCards));
    section.appendChild(grid);

    var notes = el("div", "notes");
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
    var prev = el("button", null, idx > 0 ? "Previous subject" : "Back to first subject");
    prev.addEventListener("click", function () {
      var target = idx > 0 ? idx - 1 : 0;
      selectTheme(THEMES[target].id);
    });
    var next = el("button", null,
      idx < THEMES.length - 1 ? "Next subject" : "Back to first subject");
    next.addEventListener("click", function () {
      var target = idx < THEMES.length - 1 ? idx + 1 : 0;
      selectTheme(THEMES[target].id);
    });
    bar.appendChild(prev);
    bar.appendChild(next);
    return bar;
  }

  function renderSingle(theme) {
    mainEl.textContent = "";
    mainEl.appendChild(themeSection(theme, THEMES.indexOf(theme)));
    mainEl.appendChild(pager(theme));
  }

  // ---- search ------------------------------------------------------------

  function themeText(theme) {
    var parts = [theme.title, theme.question, theme.shared, theme.differ];
    theme.gita.forEach(function (k) {
      var v = GITA[k];
      if (v) parts.push(v.ref, v.sanskrit, v.translation);
    });
    theme.bible.forEach(function (k) {
      var v = BIBLE[k];
      if (v) parts.push(v.ref, v.text);
    });
    return parts.join(" ").toLowerCase();
  }

  function renderSearch(query) {
    mainEl.textContent = "";
    var q = query.trim().toLowerCase();
    var note = el("div", "results-note",
      'Showing subjects matching "' + query.trim() + '". Clear the search box to return to single-subject browsing.');
    mainEl.appendChild(note);
    var shown = 0;
    THEMES.forEach(function (theme) {
      if (themeText(theme).indexOf(q) !== -1) {
        mainEl.appendChild(themeSection(theme, THEMES.indexOf(theme)));
        shown += 1;
      }
    });
    if (shown === 0) {
      mainEl.appendChild(el("div", "results-note", "No subject or verse matches that search."));
    }
  }

  // ---- navigation --------------------------------------------------------

  function renderNav(activeId) {
    navEl.textContent = "";
    navEl.appendChild(el("div", "nav-title",
      THEMES.length + " shared subjects"));
    THEMES.forEach(function (theme, i) {
      var btn = el("button", theme.id === activeId ? "active" : null);
      var num = el("span", "nav-num", String(i + 1).padStart(2, "0"));
      btn.appendChild(num);
      btn.appendChild(document.createTextNode(theme.title));
      btn.appendChild(el("span", "nav-question", theme.question));
      btn.addEventListener("click", function () {
        searchEl.value = "";
        selectTheme(theme.id);
      });
      navEl.appendChild(btn);
    });
  }

  function selectTheme(id, skipScroll) {
    var theme = null;
    for (var i = 0; i < THEMES.length; i += 1) {
      if (THEMES[i].id === id) { theme = THEMES[i]; break; }
    }
    if (!theme) theme = THEMES[0];
    selectedId = theme.id;
    renderNav(theme.id);
    renderSingle(theme);
    if (window.location.hash !== "#/subject/" + theme.id) {
      window.history.replaceState(null, "", "#/subject/" + theme.id);
    }
    if (!skipScroll) mainEl.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  searchEl.addEventListener("input", function () {
    var q = searchEl.value;
    if (q.trim().length >= 2) {
      renderNav(selectedId);
      renderSearch(q);
    } else {
      selectTheme(selectedId, true);
    }
  });

  window.addEventListener("hashchange", function () {
    var m = /^#\/subject\/([a-z0-9-]+)/.exec(window.location.hash);
    if (m && searchEl.value.trim().length < 2) selectTheme(m[1]);
  });

  // ---- footer ------------------------------------------------------------

  footEl.textContent = "";
  var h = el("h3", null, "About the sources");
  footEl.appendChild(h);
  var p1 = el("p");
  p1.appendChild(document.createTextNode(
    "Gita verses and translations are quoted from the Srimad Bhagavad Gita section of "));
  p1.appendChild(link(SOURCES.gita.home, "Heritage IIT Kanpur"));
  p1.appendChild(document.createTextNode(
    ", where every card above links to its exact verse page (for example "));
  p1.appendChild(link("https://heritage.iitk.ac.in/SBG/2.47", "SBG 2.47"));
  p1.appendChild(document.createTextNode(
    "). Sanskrit wording and translation follow that site, reproduced verbatim."));
  footEl.appendChild(p1);
  var p2 = el("p");
  p2.appendChild(document.createTextNode(
    "Bible quotations are from the "));
  p2.appendChild(link(SOURCES.bible.home, "World English Bible"));
  p2.appendChild(document.createTextNode(
    ", a public-domain modern English translation; every quotation is free to copy. The .bible domain hosts the project's official site, and its reading and text-download pages are served by the WEB project's eBible.org host, which that site links to directly. Because the domain publishes no per-verse pages, each Bible card links to the official site plus its read-online and text-file locations."));
  footEl.appendChild(p2);
  var p3 = el("p");
  p3.textContent =
    "The subject groupings and the shared-ground and difference notes are editorial summaries written for this comparison; the quotations themselves are the source texts. Neither source endorses this app.";
  footEl.appendChild(p3);

  // ---- boot --------------------------------------------------------------

  var m = /^#\/subject\/([a-z0-9-]+)/.exec(window.location.hash);
  selectTheme(m ? m[1] : THEMES[0].id, true);
})();
