(function () {
  "use strict";

  var CLAUDE_NEW = "https://claude.ai/new?q=";
  var skills = [];
  var cache = {};

  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var fileUrl = function (slug) { return "skills/" + slug + "/SKILL.md"; };
  var absolute = function (path) { return new URL(path, location.href).href; };


  var P = '#702963', T = '#f1e7ef';
  function svg(inner) { return '<svg viewBox="0 0 48 48" fill="none" stroke="' + P + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + inner + '</svg>'; }
  var ICONS = {
    "positioning-map": svg('<rect x="4" y="4" width="40" height="40" rx="5" fill="' + T + '" stroke="none"/><path d="M24 9v30M9 24h30"/><circle cx="16" cy="31" r="2.2" fill="#a39aa0" stroke="none"/><circle cx="31" cy="30" r="2.2" fill="#a39aa0" stroke="none"/><circle cx="15" cy="17" r="2.2" fill="#a39aa0" stroke="none"/><circle cx="33" cy="15" r="4" fill="' + P + '" stroke="none"/>'),
    "messaging-architecture": svg('<path d="M6 19 24 7l18 12" fill="' + T + '"/><path d="M6 19h36"/><path d="M13 23v14M24 23v14M35 23v14"/><path d="M7 41h34"/>'),
    "icp-buyer-personas": svg('<rect x="4" y="4" width="40" height="40" rx="5" fill="' + T + '" stroke="none"/><circle cx="13" cy="19" r="4"/><path d="M6 33c1-5 4-7 7-7s6 2 7 7"/><circle cx="35" cy="19" r="4"/><path d="M28 33c1-5 4-7 7-7s6 2 7 7"/><circle cx="24" cy="15" r="5" fill="' + P + '" stroke="none"/><path d="M15 37c1.5-7 5-10 9-10s7.5 3 9 10" fill="#fff"/>'),
    "sales-battlecards": svg('<rect x="6" y="9" width="22" height="30" rx="3" fill="' + T + '" stroke="none"/><rect x="6" y="9" width="22" height="30" rx="3"/><rect x="20" y="9" width="22" height="30" rx="3" fill="#fff"/><path d="M25 17h12M25 23h12M25 29h8"/><circle cx="13" cy="17" r="3" fill="' + P + '" stroke="none"/>'),
    "objection-handling": svg('<path d="M6 10h28a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H18l-8 6v-6H6a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4z" fill="' + T + '"/><path d="M14 21l4 4 8-8"/><circle cx="40" cy="34" r="5" fill="' + P + '" stroke="none"/>'),
    "sales-one-pager": svg('<rect x="10" y="4" width="28" height="40" rx="2" fill="' + T + '"/><path d="M16 12h16M16 17h10"/><rect x="16" y="22" width="5" height="5" fill="none"/><rect x="23.5" y="22" width="5" height="5" fill="none"/><path d="M16 33h10"/><rect x="28" y="33" width="5" height="5" fill="' + P + '" stroke="none"/>'),
    "content-templates": svg('<rect x="6" y="6" width="16" height="16" rx="2" fill="' + T + '"/><rect x="26" y="6" width="16" height="16" rx="2"/><rect x="6" y="26" width="16" height="16" rx="2"/><rect x="26" y="26" width="16" height="16" rx="2" fill="' + T + '"/><path d="M10 12h8M30 12h8M10 32h8M30 32h4"/><circle cx="38" cy="38" r="3" fill="' + P + '" stroke="none"/>'),
    "market-intelligence-newsletter": svg('<rect x="9" y="5" width="30" height="38" rx="3" fill="' + T + '" stroke="none"/><path d="M15 12h12"/><path d="M15 19h18M15 23h18M15 27h12"/><path d="M15 33h18M15 37h10"/><circle cx="34" cy="12" r="2.2" fill="' + P + '" stroke="none"/>'),
    "social-media-content": svg('<rect x="4" y="12" width="20" height="20" rx="2" fill="' + T + '"/><rect x="27" y="6" width="17" height="21" rx="2"/><rect x="31" y="29" width="10" height="16" rx="2"/><path d="M8 27l5-6 4 4 3-3 4 5"/>'),
    "brochure-maker": svg('<path d="M5 10l12-3v31L5 41z" fill="' + T + '"/><path d="M17 7l14 3v31l-14-3z"/><path d="M31 10l12-3v31l-12 3z" fill="' + T + '"/><path d="M21 17h6M21 22h6M21 27h4"/>'),
    "logo-maker": svg('<rect x="6" y="6" width="36" height="36" rx="6" fill="' + T + '" stroke="none"/><circle cx="24" cy="24" r="10"/><circle cx="24" cy="24" r="3.5" fill="' + P + '" stroke="none"/><path d="M24 6v6M24 36v6M6 24h6M36 24h6" stroke-dasharray="2 3"/>'),
    "business-card-maker": svg('<rect x="3" y="11" width="42" height="26" rx="3" fill="' + T + '"/><path d="M9 19h14M9 24h10M9 30h8"/><rect x="30" y="18" width="10" height="10" fill="' + P + '" stroke="none"/><rect x="32.5" y="20.5" width="2" height="2" fill="#fff" stroke="none"/><rect x="35.5" y="23.5" width="2" height="2" fill="#fff" stroke="none"/>')
  };
  ICONS["positioning"] = svg('<circle cx="24" cy="24" r="16"/><circle cx="24" cy="24" r="8"/><circle cx="24" cy="24" r="2.5" fill="#702963"/>');
  ICONS["value-proposition"] = svg('<rect x="6" y="14" width="18" height="20" rx="2"/><circle cx="34" cy="24" r="10"/>');
  ICONS["linkedin-templates"] = svg('<rect x="8" y="8" width="32" height="32" rx="4"/><path d="M15 21v12M15 15v.5M22 33v-8a4 4 0 0 1 8 0v8M22 21v12"/>');
  ICONS["email-templates"] = svg('<rect x="6" y="12" width="36" height="24" rx="3"/><path d="M7 14l17 12 17-12"/>');
  ICONS["long-form-templates"] = svg('<path d="M12 6h18l8 8v28H12z"/><path d="M30 6v8h8M17 20h14M17 26h14M17 32h9"/>');
  ICONS["print-templates"] = svg('<path d="M14 18V6h20v12"/><rect x="6" y="18" width="36" height="14" rx="2"/><path d="M14 28h20v14H14z"/>');
  ICONS["competitor-teardown"] = svg('<circle cx="20" cy="20" r="11"/><path d="M28 28l12 12M15 20h10"/>');
  ICONS["market-sizing"] = svg('<circle cx="24" cy="26" r="16"/><circle cx="24" cy="30" r="10"/><circle cx="24" cy="34" r="4" fill="#702963"/>');
  ICONS["customer-interview-guide"] = svg('<path d="M8 10h22v16H18l-6 5v-5H8z"/><path d="M34 18h6v14h-3v4l-5-4h-8v-4"/>');
  ICONS["survey-builder"] = svg('<rect x="10" y="6" width="28" height="36" rx="3"/><path d="M16 16l2 2 4-4M26 16h6M16 26l2 2 4-4M26 26h6M16 36h16"/>');
  ICONS["pricing-packaging"] = svg('<path d="M24 6H40v16L22 40 8 26z"/><circle cx="33" cy="13" r="2.5"/>');
  ICONS["go-to-market-plan"] = svg('<path d="M8 40V8M8 10h26l-5 7 5 7H8"/>');
  ICONS["brand-guidelines"] = svg('<rect x="8" y="6" width="28" height="36" rx="3"/><circle cx="18" cy="18" r="4" fill="#702963"/><path d="M14 30h16M14 35h10M40 10v32"/>');
  ICONS["discovery-call-guide"] = svg('<path d="M14 6h8l3 9-5 3a20 20 0 0 0 10 10l3-5 9 3v8a3 3 0 0 1-3 3C21 37 11 27 11 9a3 3 0 0 1 3-3z"/>');
  ICONS["business-case-roi"] = svg('<path d="M8 40h32M12 34V26M20 34V20M28 34V14M36 34V8"/>');
  ICONS["sales-deck"] = svg('<rect x="6" y="8" width="36" height="24" rx="2"/><path d="M24 32v8M16 42h16M14 26l7-7 5 4 8-8"/>');
  ICONS["win-loss-analysis"] = svg('<path d="M10 24l6 6 12-12"/><path d="M30 30l10 10M40 30L30 40"/>');
  ICONS["mutual-action-plan"] = svg('<circle cx="10" cy="24" r="4"/><circle cx="24" cy="24" r="4"/><circle cx="38" cy="24" r="4" fill="#702963"/><path d="M14 24h6M28 24h6"/>');
  ICONS["outreach-sequences"] = svg('<path d="M6 22l34-14-10 34-8-14z"/><path d="M22 28l18-20"/>');
  ICONS["proposal-rfp-kit"] = svg('<path d="M12 6h18l8 8v28H12z"/><path d="M30 6v8h8M17 26l4 4 9-9"/>');
  ICONS["trade-show-kit"] = svg('<path d="M6 40V16l18-10 18 10v24"/><path d="M14 40V24h20v16M14 30h20"/>');
  ICONS["content-calendar"] = svg('<rect x="6" y="10" width="36" height="30" rx="3"/><path d="M6 18h36M16 6v8M32 6v8M14 26h4M22 26h4M30 26h4M14 33h4M22 33h4"/>');
  ICONS["website-copy"] = svg('<rect x="6" y="8" width="36" height="32" rx="3"/><path d="M6 16h36M12 24h18M12 30h24M12 35h12"/>');
  ICONS["seo-article-brief"] = svg('<circle cx="21" cy="21" r="11"/><path d="M29 29l11 11M16 18h10M16 23h7"/>');
  ICONS["video-script"] = svg('<rect x="6" y="12" width="26" height="24" rx="3"/><path d="M32 20l10-6v20l-10-6"/>');
  ICONS["packaging-label-copy"] = svg('<path d="M10 14l14-8 14 8v22l-14 8-14-8z"/><path d="M10 14l14 8 14-8M24 22v22"/>');
  ICONS["brand-naming"] = svg('<path d="M10 38V10l12 16V10M28 30h12M28 36h8"/><circle cx="36" cy="14" r="4"/>');
  ICONS["marketing-report"] = svg('<rect x="6" y="6" width="36" height="36" rx="3"/><path d="M12 32l7-8 6 5 10-12"/>');
  ICONS["contact-segmentation"] = svg('<circle cx="14" cy="16" r="5"/><circle cx="34" cy="16" r="5"/><circle cx="24" cy="32" r="5" fill="#702963"/><path d="M6 30c1-5 4-7 8-7M42 30c-1-5-4-7-8-7"/>');
  function icon(slug) { return ICONS[slug] || svg('<rect x="10" y="10" width="28" height="28" rx="5"/><circle cx="24" cy="24" r="4" fill="#702963"/>'); }

  // ---------- Library ----------
  function renderList() {
    var groups = [];
    skills.forEach(function (s) { if (groups.indexOf(s.group) === -1) groups.push(s.group); });
    $("groups").innerHTML = groups.map(function (g) {
      return '<section class="group"><h2>' + esc(g) + '</h2><div class="cards">' +
        skills.filter(function (s) { return s.group === g; }).map(function (s) {
          return '<a class="card" href="#skill/' + esc(s.slug) + '"><span class="icon" aria-hidden="true">' + icon(s.slug) + '</span><strong>' + esc(s.name) + '</strong>' +
            '<p class="flow"><span>' + esc(s.give) + '</span><i aria-hidden="true">→</i><b>' + esc(s.get) + '</b></p></a>';
        }).join("") + '</div></section>';
    }).join("");
  }

  function steps(md) {
    var out = [], re = /^##\s+(?:\d+\.\s*)?(.+)$/gm, m;
    while ((m = re.exec(md))) out.push(m[1].replace(/\s*\(.*\)\s*$/, "").replace(/:.*$/, ""));
    return out;
  }

  // ---------- Minimal Markdown renderer (headings, lists, tables, bold, code, links) ----------
  function inline(t) {
    t = esc(t);
    t = t.replace(/`([^`]+)`/g, "<code>$1</code>");
    t = t.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    t = t.replace(/(^|[^*])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>");
    t = t.replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    t = t.replace(/(^|[\s(])(https?:\/\/[^\s)<]+)/g, '$1<a href="$2" target="_blank" rel="noopener">$2</a>');
    return t;
  }

  function markdown(src) {
    src = src.replace(/^---[\s\S]*?\n---\s*\n/, ""); // strip frontmatter
    var lines = src.split("\n"), out = [], i = 0, list = null, para = [];
    var flushPara = function () { if (para.length) { out.push("<p>" + inline(para.join(" ")) + "</p>"); para = []; } };
    var closeList = function () { if (list) { out.push("</" + list + ">"); list = null; } };

    while (i < lines.length) {
      var line = lines[i], m;
      if (/^```/.test(line)) {
        flushPara(); closeList();
        var code = []; i++;
        while (i < lines.length && !/^```/.test(lines[i])) { code.push(lines[i]); i++; }
        out.push("<pre><code>" + esc(code.join("\n")) + "</code></pre>"); i++; continue;
      }
      if (/^\s*$/.test(line)) { flushPara(); closeList(); i++; continue; }
      if ((m = line.match(/^(#{1,4})\s+(.*)$/))) {
        flushPara(); closeList();
        var n = m[1].length; out.push("<h" + n + ">" + inline(m[2]) + "</h" + n + ">"); i++; continue;
      }
      if (/^\|/.test(line) && lines[i + 1] && /^\|[\s:|-]+\|?\s*$/.test(lines[i + 1])) {
        flushPara(); closeList();
        var cells = function (l) { return l.replace(/^\||\|\s*$/g, "").split("|").map(function (c) { return c.trim(); }); };
        var html = "<table><thead><tr>" + cells(line).map(function (c) { return "<th>" + inline(c) + "</th>"; }).join("") + "</tr></thead><tbody>";
        i += 2;
        while (i < lines.length && /^\|/.test(lines[i])) {
          html += "<tr>" + cells(lines[i]).map(function (c) { return "<td>" + inline(c) + "</td>"; }).join("") + "</tr>"; i++;
        }
        out.push(html + "</tbody></table>"); continue;
      }
      if ((m = line.match(/^\s*([-*]|\d+\.)\s+(.*)$/))) {
        flushPara();
        var type = /\d/.test(m[1]) ? "ol" : "ul";
        if (list !== type) { closeList(); out.push("<" + type + ">"); list = type; }
        var text = m[2], task = text.match(/^\[[ xX]\]\s+(.*)$/);
        out.push(task ? '<li class="task">' + inline(task[1]) + "</li>" : "<li>" + inline(text) + "</li>");
        i++; continue;
      }
      closeList(); para.push(line.trim()); i++;
    }
    flushPara(); closeList();
    return out.join("\n");
  }

  // ---------- Detail view ----------
  function showDetail(slug) {
    var s = skills.filter(function (x) { return x.slug === slug; })[0];
    if (!s) { showHome(); return; }
    $("home").hidden = true; $("detail").hidden = false;
    document.title = s.name + " — Hexis lab";
    $("d-name").textContent = s.name;
    $("d-icon").innerHTML = icon(slug);
    $("d-give").textContent = s.give;
    $("d-get").textContent = s.get;
    $("d-steps").innerHTML = "";
    $("d-zip").setAttribute("href", "downloads/" + slug + ".zip");
    var skillUrl = new URL(fileUrl(slug), location.href).href;
    var prompt = "Use the Hexis skill \"" + s.name + "\". Read the instructions at " + skillUrl +
      " and follow them step by step for my request.\n\nMy input (" + s.give + "): ";
    $("d-claude").setAttribute("href", "https://claude.ai/new?q=" + encodeURIComponent(prompt));
    $("d-md").setAttribute("href", fileUrl(slug));
    $("d-body").innerHTML = "<p>Loading…</p>";
    window.scrollTo(0, 0);
    var done = function (txt) {
      $("d-body").innerHTML = markdown(txt);
      $("d-steps").innerHTML = steps(txt).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");
    };
    if (cache[slug]) return done(cache[slug]);
    fetch(fileUrl(slug), { cache: "no-cache" }).then(function (r) { if (!r.ok) throw 0; return r.text(); })
      .then(function (t) { cache[slug] = t; done(t); })
      .catch(function () { $("d-body").innerHTML = '<p>Could not load this skill. <a href="' + esc(fileUrl(slug)) + '">Open the file directly.</a></p>'; });
  }

  function showHome() {
    $("detail").hidden = true; $("home").hidden = false;
    document.title = "Hexis lab — 40 Claude skills";
  }

  function route() {
    var m = location.hash.match(/^#skill\/([\w-]+)/);
    if (m) showDetail(m[1]);
    else {
      var wasDetail = !$("detail").hidden;
      showHome();
      var target = location.hash && document.querySelector(location.hash);
      if (target) target.scrollIntoView();
      else if (wasDetail) window.scrollTo(0, 0);
    }
  }

  window.addEventListener("hashchange", route);



  // ---------- Boot ----------
  fetch("skills.json", { cache: "no-cache" }).then(function (r) { return r.json(); })
    .then(function (data) { skills = data; renderList(); route(); })
    .catch(function () {
      $("list").innerHTML = '<li class="empty">The library could not load. If you opened this file from your computer, run <code>python3 -m http.server</code> in this folder and open http://localhost:8000.</li>';
    });
})();
