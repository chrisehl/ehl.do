/* Renders the lists in content.js into the page. Plain JS, no build step. */
(function () {
  var C = window.STW || {}, M = window.STW_MAPS || {};
  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fill(id, items, tpl) {
    var el = document.getElementById(id);
    if (el && items) el.innerHTML = items.map(tpl).join("");
  }
  function star(cx, cy, r) {
    var pts = [];
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.42 : r;
      pts.push((cx + rr * Math.cos(a)).toFixed(1) + " " + (cy + rr * Math.sin(a)).toFixed(1));
    }
    return "M" + pts.join(" ") + "Z";
  }
  function mapSvg(e) {
    var m = M[e.map] || M.world, p = m.p, stars = e.stars || [], r = stars.length > 1 ? 7.5 : 9;
    var s = stars.map(function (ll) { return star(ll[1] * p[0] + p[1], -ll[0] * p[2] + p[3], r); }).join("");
    return '<svg viewBox="0 0 100 100" role="img" aria-label="' + esc("Map: " + e.where) + '">' +
      '<path d="' + m.d + '" fill="#4A1E48" stroke="#8E6A8B" stroke-width="0.8" fill-rule="evenodd"/>' +
      (s ? '<path d="' + s + '" fill="#FF0096" stroke="#120012" stroke-width="1"/>' : "") + "</svg>";
  }
  function mapCard(e) {
    return '<div class="mapcard">' + mapSvg(e) + '<div><div class="when">' + esc(e.when) + '</div><div class="title">' +
      esc(e.title) + '</div><div class="where">' + esc(e.where) + "</div></div></div>";
  }
  function link(url, cls, inner) {
    return url ? '<a class="' + cls + '" href="' + esc(url) + '">' + inner + "</a>" : '<div class="' + cls + '">' + inner + "</div>";
  }

  var up = document.getElementById("updated"); if (up) up.textContent = C.updated || "";
  fill("planning", C.planning, mapCard);
  fill("doing-list", C.doing, mapCard);
  fill("rides-list", C.rides, function (r) {
    return '<figure class="ride"><img src="' + esc(r.img) + '" alt="' + esc(r.title) + '" loading="lazy" style="object-position:' +
      esc(r.pos || "center") + '"><figcaption><div class="t">' + esc(r.title) + '</div><div class="l">' + esc(r.line) + "</div></figcaption></figure>";
  });
  fill("ventures-list", C.ventures, function (v) {
    return link(v.url, "venture", '<div class="top"><div class="n">' + esc(v.name) + '</div><div class="r">' + esc(v.role) +
      "</div></div><p>" + esc(v.text) + "</p>");
  });
  fill("supported", C.supported, function (v) { return link(v.url, "chip", esc(v.name)); });
  fill("gc-list", (C.grandChallenges || []).concat([null]), function (g) {
    if (!g) return '<div><div class="dot more"></div><a class="n" href="https://www.hypersprint.app/grand-challenge">More to come · All Grand Challenges →</a></div>';
    return '<div><div class="dot' + (g.done ? "" : " open") + '"></div><div class="n">' + esc(g.name) + " <span>· " + esc(g.when) +
      '</span></div><div class="t">' + esc(g.topic) + "</div></div>";
  });
  fill("leadbooks", C.leadBooks, function (b) {
    var cover = b.img ? '<img class="cover" src="' + esc(b.img) + '" alt="' + esc(b.title) + ' cover" loading="lazy">'
      : '<div class="cover typo" role="img" aria-label="' + esc(b.title) + ' cover"><span>SPIN<br>THE<br>WHEEL</span><i></i></div>';
    return '<div class="lb">' + cover + '<div><div class="meta">' + esc(b.meta) + '</div><div class="bt">' + esc(b.title) +
      "</div><p>" + esc(b.text) + '</p><a class="cta-link" href="' + esc(b.url) + '">' + esc(b.cta) + " →</a></div></div>";
  });
  fill("shelf", C.books, function (b) {
    return '<a href="' + esc(b.url) + '"><img src="' + esc(b.img) + '" alt="' + esc(b.title) + ' cover" loading="lazy"><div class="meta">' +
      esc(b.meta) + '</div><div class="st">' + esc(b.title) + '</div><div class="sx">' + esc(b.text) + "</div></a>";
  });
  fill("lanes", C.lanes, function (l) {
    return '<a class="lane" href="' + esc(l.url) + '"><div><div class="h">' + esc(l.head) + '</div><div class="l">' + esc(l.line) +
      '</div></div><div class="w">' + esc(l.where) + " →</div></a>";
  });
  // Keep brand words in their own spelling (hyperSPRINT etc.), even inside uppercase headings.
  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), nodes = [], n;
  while ((n = walker.nextNode())) if (/hyper(SPRINT|MEET|TRANSFORMATION)/.test(n.nodeValue)) nodes.push(n);
  nodes.forEach(function (node) {
    var frag = document.createDocumentFragment();
    node.nodeValue.split(/(hyper(?:SPRINT|MEET|TRANSFORMATION)s?)/).forEach(function (part, i) {
      if (i % 2) { var s = document.createElement("span"); s.className = "brand"; s.textContent = part; frag.appendChild(s); }
      else if (part) frag.appendChild(document.createTextNode(part));
    });
    node.parentNode.replaceChild(frag, node);
  });
})();
