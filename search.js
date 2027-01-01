// Gita and Bible, Side by Side — natural-language search engine.
//
// Pure, dependency-free, DOM-free module. It reads window.APP_DATA (loaded from
// data.js) and exposes window.SEARCH_API. app.js consumes it for rendering.
//
// Design notes:
// - It never generates or alters scripture text; it only ranks and points at
//   the verified verse cards already present in data.js.
// - Query pipeline: normalize -> tokenize -> stop-word strip -> light stemming
//   -> synonym/concept hints -> weighted field scoring -> ranking.
// - Exact scripture references (Gita "2.47", Bible "John 3:16") are detected
//   before thematic scoring and resolve only to keys that exist in the data.

(function () {
  "use strict";

  var DATA = window.APP_DATA;
  var GITA = DATA.GITA;
  var BIBLE = DATA.BIBLE;
  var THEMES = DATA.THEMES;

  // ---- normalization -------------------------------------------------------

  var STOP = Object.create(null);
  [
    "how", "do", "does", "did", "i", "my", "me", "mine", "a", "an", "the",
    "to", "of", "in", "on", "at", "is", "are", "am", "was", "were", "be",
    "been", "being", "can", "could", "should", "would", "will", "shall",
    "may", "might", "why", "what", "when", "where", "who", "whom", "which",
    "and", "or", "but", "not", "no", "nor", "so", "if", "then", "that",
    "this", "these", "those", "there", "their", "them", "they", "it", "its",
    "for", "with", "from", "about", "into", "up", "out", "over", "you",
    "your", "yours", "we", "our", "ours", "us", "he", "she", "his", "her",
    "him", "someone", "somebody", "anyone", "anything", "something", "stop",
    "start", "begin", "find", "get", "getting", "make", "made", "let", "like",
    "want", "need", "tell", "show", "many", "much", "very", "really", "just",
    "also", "some", "any", "all", "lot", "please", "help"
  ].forEach(function (w) { STOP[w] = 1; });

  function stem(t) {
    if (!t) return t;
    var w = t;
    if (w.length > 4) {
      if (/ies$/.test(w)) w = w.slice(0, -3) + "y";
      else if (/ing$/.test(w) && w.length > 5) w = w.slice(0, -3);
      else if (/ed$/.test(w)) w = w.slice(0, -2);
      else if (/es$/.test(w)) w = w.slice(0, -2);
      else if (/s$/.test(w) && !/ss$/.test(w)) w = w.slice(0, -1);
    }
    return w;
  }

  function tokenize(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/[\u2019\u2018]/g, "'")
      .replace(/[^a-z0-9\s'-]/g, " ")
      .split(/[\s-]+/)
      .filter(Boolean);
  }

  function stemSet(text) {
    var set = Object.create(null);
    tokenize(text).forEach(function (t) {
      set[stem(t)] = 1;
    });
    return set;
  }

  function queryTokens(q) {
    var out = [];
    var seen = Object.create(null);
    tokenize(q).forEach(function (t) {
      if (t.length < 3) return;
      if (STOP[t]) return;
      if (/^\d+$/.test(t)) return;
      var s = stem(t);
      if (!s || seen[s]) return;
      seen[s] = 1;
      out.push({ raw: t, stem: s });
    });
    return out;
  }

  // ---- synonym / concept mapping -------------------------------------------
  // Token stem -> ordered [themeId, bonus] pairs. The first pair is the
  // strongest intent; later pairs are "also relevant" results.

  var HINTS_RAW = {
    // worry / anxiety / future
    worry: [["peace", 7], ["mind", 2]],
    worrying: [["peace", 7], ["mind", 2]],
    anxious: [["peace", 7], ["mind", 2]],
    anxiety: [["peace", 7], ["mind", 2]],
    afraid: [["peace", 7], ["soul", 2]],
    fear: [["peace", 6], ["death", 3]],
    future: [["peace", 5], ["death", 2]],
    tomorrow: [["peace", 5]],
    overthinking: [["mind", 6], ["peace", 4]],
    troubled: [["peace", 6]],
    stress: [["peace", 7]],
    stressed: [["peace", 7]],
    calm: [["peace", 7]],
    stillness: [["peace", 7]],
    serenity: [["peace", 7]],
    tranquility: [["peace", 7]],
    // forgiveness
    forgive: [["humility", 7], ["surrender", 4], ["passion", 2]],
    forgiveness: [["humility", 7], ["surrender", 4], ["passion", 2]],
    pardon: [["humility", 6], ["surrender", 3]],
    mercy: [["humility", 6], ["giving", 3], ["surrender", 2]],
    grudge: [["humility", 6], ["passion", 3]],
    resentment: [["humility", 5], ["passion", 4]],
    compassion: [["surrender", 5], ["giving", 4]],
    // mind / self-control
    mind: [["mind", 7]],
    brain: [["mind", 7]],
    thought: [["mind", 7]],
    thinking: [["mind", 7]],
    meditate: [["mind", 6]],
    meditation: [["mind", 6]],
    concentrate: [["mind", 6]],
    focus: [["mind", 6]],
    attention: [["mind", 5]],
    control: [["mind", 6], ["passion", 3]],
    discipline: [["mind", 5], ["duty", 3]],
    restless: [["mind", 6]],
    heart: [["mind", 4], ["peace", 3]],
    // work / rewardless action
    work: [["duty", 7]],
    working: [["duty", 7]],
    labor: [["duty", 6]],
    labour: [["duty", 6]],
    job: [["duty", 6]],
    duty: [["duty", 7]],
    action: [["duty", 6]],
    effort: [["duty", 5]],
    reward: [["duty", 7]],
    fruit: [["duty", 6], ["giving", 2]],
    result: [["duty", 6]],
    outcome: [["duty", 6]],
    expect: [["duty", 5]],
    expectation: [["duty", 5]],
    attachment: [["duty", 5], ["passion", 4]],
    // peace
    peace: [["peace", 7]],
    peaceful: [["peace", 7]],
    quiet: [["peace", 6]],
    rest: [["peace", 5], ["soul", 2]],
    // death / afterlife
    death: [["death", 7], ["soul", 4]],
    die: [["death", 7], ["soul", 3]],
    dying: [["death", 7]],
    grief: [["death", 6], ["peace", 2]],
    grieve: [["death", 6]],
    mourn: [["death", 6]],
    loss: [["death", 5]],
    afterlife: [["death", 6], ["soul", 5]],
    rebirth: [["death", 6], ["soul", 5]],
    reincarnation: [["death", 6], ["soul", 5]],
    funeral: [["death", 6]],
    // soul / spirit
    soul: [["soul", 7], ["death", 3]],
    spirit: [["soul", 7], ["death", 3]],
    atman: [["soul", 7]],
    eternal: [["soul", 6], ["death", 3]],
    eternity: [["soul", 6]],
    immortal: [["soul", 6]],
    immortality: [["soul", 6]],
    survive: [["soul", 6], ["death", 3]],
    body: [["soul", 5], ["death", 3]],
    // giving
    give: [["giving", 7]],
    giving: [["giving", 7]],
    gift: [["giving", 7]],
    charity: [["giving", 7]],
    charitable: [["giving", 7]],
    donate: [["giving", 6]],
    donation: [["giving", 6]],
    donor: [["giving", 6]],
    generosity: [["giving", 7]],
    generous: [["giving", 7]],
    alms: [["giving", 6]],
    tithe: [["giving", 6]],
    // pride / humility
    pride: [["humility", 7]],
    proud: [["humility", 7]],
    arrogance: [["humility", 7]],
    arrogant: [["humility", 7]],
    humble: [["humility", 7]],
    humility: [["humility", 7]],
    ego: [["humility", 6]],
    conceit: [["humility", 6]],
    vanity: [["humility", 6]],
    boast: [["humility", 6]],
    // desire / anger
    desire: [["passion", 7]],
    lust: [["passion", 7]],
    craving: [["passion", 7]],
    anger: [["passion", 7]],
    angry: [["passion", 7]],
    wrath: [["passion", 7]],
    temptation: [["passion", 7]],
    tempted: [["passion", 7]],
    passion: [["passion", 7]],
    addiction: [["passion", 6]],
    // equality
    equal: [["equality", 7]],
    equality: [["equality", 7]],
    impartial: [["equality", 7]],
    favoritism: [["equality", 7]],
    favorite: [["equality", 7]],
    partiality: [["equality", 7]],
    prejudice: [["equality", 7]],
    caste: [["equality", 6]],
    racism: [["equality", 6]],
    fairness: [["equality", 6]],
    bias: [["equality", 6]],
    // presence
    presence: [["presence", 7]],
    present: [["presence", 7]],
    omnipresent: [["presence", 7]],
    everywhere: [["presence", 7]],
    escape: [["presence", 6]],
    nearness: [["presence", 5]],
    // incarnation
    incarnation: [["incarnation", 7]],
    incarnate: [["incarnation", 7]],
    avatar: [["incarnation", 7]],
    descend: [["incarnation", 7]],
    descent: [["incarnation", 7]],
    flesh: [["incarnation", 6]],
    jesus: [["incarnation", 6], ["surrender", 3]],
    christ: [["incarnation", 5], ["surrender", 3]],
    krishna: [["incarnation", 5], ["surrender", 3]],
    // surrender / love / faith
    surrender: [["surrender", 7]],
    devotion: [["surrender", 7]],
    devoted: [["surrender", 7]],
    worship: [["surrender", 7]],
    refuge: [["surrender", 7], ["peace", 3]],
    faith: [["surrender", 7]],
    believe: [["surrender", 6]],
    belief: [["surrender", 6]],
    trust: [["surrender", 6]],
    love: [["surrender", 7]],
    loving: [["surrender", 7]],
    neighbor: [["surrender", 6]],
    salvation: [["surrender", 6]],
    pray: [["surrender", 5], ["peace", 3]],
    prayer: [["surrender", 5], ["peace", 3]],
    // divine spark / image
    image: [["spark", 7]],
    likeness: [["spark", 7]],
    divine: [["spark", 6], ["presence", 3]],
    divinity: [["spark", 6]],
    spark: [["spark", 7]],
    godhood: [["spark", 6]],
    within: [["spark", 5], ["mind", 2]]
  };

  var HINTS = Object.create(null);
  Object.keys(HINTS_RAW).forEach(function (k) {
    HINTS[stem(k)] = HINTS_RAW[k];
  });

  // Curated per-theme keyword stems reinforce intent matching.
  var KEYWORDS = {
    soul: "soul spirit eternal unborn deathless body garment rebirth reincarnation survive afterlife atman dust tent heavens",
    duty: "work fruit reward action duty detachment labour labor outcome expectation motive heartily supreme",
    mind: "mind heart friend enemy guard renew steady yoga concentration focus thought control restless discipline battlefield",
    equality: "equal impartial favoritism favorite partiality vision sage caste prejudice fairness unity slave jew greek male female",
    presence: "presence everywhere pervade escape heaven sheol sea dawn accompany lead hold near omnipresent unmanifest",
    incarnation: "incarnate flesh word descend born son love world age dharma decline avatar unique repeated",
    surrender: "surrender refuge devotion love neighbor worship abide sin release faith believe trust commandment",
    death: "death die grief resurrection judgment reborn inevitable appointed once sorrow mourn loss composure",
    giving: "gift charity cheerful secret generosity duty give return deserve guna sattvika alms reward openly compulsion",
    humility: "pride arrogant humble grace destruction demoniac wrath rudeness ignorance conceit vanity boast forgive forgiveness mercy resist lifts",
    passion: "desire anger lust temptation attachment wrath sin conceived enticed drawn dwells chain quieted nightfall",
    peace: "peace anxious anxiety worry future trouble troubled guarding hearts thoughts calm understanding guard christ jesus refuge grace integrated happiness",
    spark: "image likeness divine part portion bound prakrti senses everlasting created restored communion"
  };
  var KEYWORD_SETS = Object.create(null);
  Object.keys(KEYWORDS).forEach(function (id) {
    var set = Object.create(null);
    tokenize(KEYWORDS[id]).forEach(function (t) { set[stem(t)] = 1; });
    KEYWORD_SETS[id] = set;
  });

  var THEME_LABELS = {
    soul: "the eternal self",
    duty: "duty without reward",
    mind: "mastering the mind",
    equality: "equal before God",
    presence: "God present everywhere",
    incarnation: "when the divine descends",
    surrender: "love and surrender",
    death: "facing death",
    giving: "true giving",
    humility: "pride and humility",
    passion: "desire and anger",
    peace: "the gift of peace",
    spark: "the divine within"
  };

  // ---- theme field index ---------------------------------------------------

  function buildIndex() {
    return THEMES.map(function (t) {
      var fields = [];
      function add(text, weight, refLabel) {
        fields.push({
          w: weight,
          set: stemSet(text),
          raw: String(text || "").toLowerCase(),
          ref: refLabel || null
        });
      }
      add(t.title, 8);
      add(t.question, 5);
      add(t.shared, 2);
      add(t.differ, 2);
      t.gita.forEach(function (k) {
        var v = GITA[k];
        if (!v) return;
        add(v.ref + " " + v.translation, 3, v.ref);
      });
      t.bible.forEach(function (k) {
        var v = BIBLE[k];
        if (!v) return;
        add(v.ref + " " + v.text, 3, v.ref);
      });
      var rawParts = [t.title, t.question, t.shared, t.differ];
      t.gita.forEach(function (k) { if (GITA[k]) rawParts.push(GITA[k].ref, GITA[k].translation); });
      t.bible.forEach(function (k) { if (BIBLE[k]) rawParts.push(BIBLE[k].ref, BIBLE[k].text); });
      return {
        theme: t,
        id: t.id,
        fields: fields,
        raw: rawParts.join(" ").toLowerCase()
      };
    });
  }

  var INDEX = buildIndex();

  // ---- reference parsing ---------------------------------------------------

  var BOOK_ALIASES = {
    psalms: "psalm", ps: "psalm", psalm: "psalm",
    prov: "proverbs", proverb: "proverbs", proverbs: "proverbs",
    gen: "genesis", genesis: "genesis",
    ecc: "ecclesiastes", eccl: "ecclesiastes", ecclesiastes: "ecclesiastes",
    rom: "romans", romans: "romans",
    cor: "corinthians", corinthians: "corinthians",
    gal: "galatians", galatians: "galatians",
    eph: "ephesians", ephesians: "ephesians",
    phil: "philippians", philip: "philippians", philippians: "philippians",
    col: "colossians", colossians: "colossians",
    heb: "hebrews", hebrews: "hebrews",
    jas: "james", james: "james",
    matt: "matthew", matthew: "matthew",
    jn: "john", john: "john",
    acts: "acts",
    "1 john": "1 john", "2 john": "2 john", "3 john": "3 john",
    "1 corinthians": "1 corinthians", "2 corinthians": "2 corinthians",
    "1 peter": "1 peter"
  };

  function normalizeBook(name) {
    var s = String(name || "").toLowerCase().replace(/\s+/g, " ").trim();
    s = s.replace(/^(the|book of|book)\s+/, "");
    if (BOOK_ALIASES[s]) return BOOK_ALIASES[s];
    var parts = s.split(" ");
    if (parts.length === 2 && /^[1-3]$/.test(parts[0])) {
      var tail = BOOK_ALIASES[parts[1]] || parts[1];
      return parts[0] + " " + tail;
    }
    if (parts.length === 1) return BOOK_ALIASES[parts[0]] || s;
    return s;
  }

  function parseReference(query) {
    var s = String(query || "").toLowerCase();
    if (!s) return null;

    // Gita reference: "2.47", "2:47", "gita 2.47", "bg 18.66", "chapter 2 verse 47".
    var cv = /chapter\s+(\d{1,2})\s*(?:verse\s+|,\s*)?(\d{1,3})/.exec(s);
    var g = cv || /\b(\d{1,2})\s*[.:]\s*(\d{1,3})\b/.exec(s);
    if (g) {
      var key = g[1] + "." + g[2];
      if (GITA[key]) {
        return { type: "gita", key: key, label: GITA[key].ref };
      }
    }

    // Bible reference: "John 3:16", "philippians 4:6", "1 john 4:19".
    var cleaned = s.replace(/\b(bible|web|verse|gita|chapter|in|from)\b/g, " ");
    var b = /((?:[1-3]\s+)?[a-z][a-z ]{0,24}?)\s*(\d{1,3})\s*:\s*(\d{1,3})/.exec(cleaned);
    if (b) {
      var book = normalizeBook(b[1]);
      var prefix = book + " " + b[2] + ":" + b[3];
      var fallback = null;
      for (var k in BIBLE) {
        var kl = k.toLowerCase();
        if (kl.indexOf(prefix) === 0) {
          return { type: "bible", key: k, label: BIBLE[k].ref };
        }
        if (!fallback && kl.split(":")[0] === book + " " + b[2]) fallback = null;
      }
      // Retry with the raw captured book in case aliasing lost a word.
      var prefix2 = b[1].trim() + " " + b[2] + ":" + b[3];
      for (var k2 in BIBLE) {
        if (BIBLE[k2] && k2.toLowerCase().indexOf(prefix2) === 0) {
          return { type: "bible", key: k2, label: BIBLE[k2].ref };
        }
      }
    }
    return null;
  }

  // ---- scoring -------------------------------------------------------------

  function search(query) {
    var nq = String(query || "").trim().toLowerCase();
    if (!nq) {
      return { kind: "none", concepts: [], matches: [], tokens: [] };
    }

    var ref = parseReference(query);
    if (ref) {
      var refMatches = [];
      THEMES.forEach(function (t) {
        var keys = ref.type === "gita" ? t.gita : t.bible;
        if (keys.indexOf(ref.key) !== -1) {
          refMatches.push({
            id: t.id,
            score: 100,
            label: "Scripture reference",
            refs: [ref.label]
          });
        }
      });
      return {
        kind: refMatches.length ? "reference" : "none",
        reference: ref,
        concepts: [],
        matches: refMatches,
        tokens: []
      };
    }

    var toks = queryTokens(query);
    if (!toks.length) {
      return { kind: "none", concepts: [], matches: [], tokens: [] };
    }

    var conceptHits = Object.create(null);

    var results = INDEX.map(function (entry) {
      var t = entry.theme;
      var score = 0;
      var refsSeen = Object.create(null);
      var refs = [];

      if (entry.raw.indexOf(nq) !== -1) score += 10;

      toks.forEach(function (tok) {
        // Weighted field matching (title, question, notes, verse text, refs).
        entry.fields.forEach(function (f) {
          var hitSet = f.set[tok.stem] === 1;
          var hitRaw = tok.raw.length >= 4 && f.raw.indexOf(tok.raw) !== -1;
          if (hitSet || hitRaw) {
            score += f.w;
            if (f.ref && !refsSeen[f.ref]) {
              refsSeen[f.ref] = 1;
              refs.push(f.ref);
            }
          }
        });
        // Curated keyword stems for this theme.
        if (KEYWORD_SETS[t.id] && KEYWORD_SETS[t.id][tok.stem]) score += 6;
        // Intent hints from the synonym/concept map.
        var hint = HINTS[tok.stem];
        if (hint) {
          for (var i = 0; i < hint.length; i += 1) {
            if (hint[i][0] === t.id) {
              score += hint[i][1];
              if (!conceptHits[t.id]) conceptHits[t.id] = 1;
            }
          }
        }
      });

      // A ranked theme always carries its verified verse references, even when
      // ranking came from intent hints rather than literal verse-text matches.
      if (score > 0 && refs.length === 0) {
        t.gita.forEach(function (k) {
          var v = GITA[k];
          if (v && !refsSeen[v.ref]) { refsSeen[v.ref] = 1; refs.push(v.ref); }
        });
        t.bible.forEach(function (k) {
          var v = BIBLE[k];
          if (v && !refsSeen[v.ref]) { refsSeen[v.ref] = 1; refs.push(v.ref); }
        });
      }

      return {
        id: t.id,
        score: score,
        label: "",
        refs: refs,
        order: THEMES.indexOf(t)
      };
    }).filter(function (r) { return r.score > 0; });

    results.sort(function (a, b) {
      return b.score - a.score || a.order - b.order;
    });
    results = results.slice(0, 5);
    results.forEach(function (r, i) {
      r.label = i === 0 ? "Best match" : "Also relevant";
    });

    var concepts = Object.keys(conceptHits).map(function (id) {
      return { id: id, label: THEME_LABELS[id] || id };
    });
    if (!concepts.length && results.length) {
      concepts = results.slice(0, 3).map(function (r) {
        return { id: r.id, label: THEME_LABELS[r.id] || r.id };
      });
    }

    return {
      kind: results.length ? "themes" : "none",
      concepts: concepts,
      matches: results,
      tokens: toks.map(function (t) { return t.raw; })
    };
  }

  var SUGGESTIONS = [
    "How do I stop worrying about the future?",
    "How can I forgive someone?",
    "How do I control my mind?",
    "Why should I work without expecting rewards?",
    "How do I find inner peace?",
    "What happens after death?",
    "Where can I go from God's presence?",
    "What makes a gift acceptable?"
  ];

  window.SEARCH_API = {
    version: "1.0",
    search: search,
    parseReference: parseReference,
    suggestions: SUGGESTIONS,
    themeLabels: THEME_LABELS
  };
})();
