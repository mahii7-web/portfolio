(function () {
  var D = window.SITE, root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  function el(tag, props, kids) {
    var e = document.createElement(tag);
    Object.keys(props || {}).forEach(function (k) {
      if (k === "text") e.textContent = props[k]; else e.setAttribute(k, props[k]);
    });
    (kids || []).forEach(function (c) { e.appendChild(c); });
    return e;
  }

  /* ---------- content from data.js ---------- */
  document.title = D.name + " – Full Stack Developer";
  $("#name").textContent = D.name;
  $("#role").textContent = D.role;
  $("#intro").textContent = D.intro;
  $("#about-text").textContent = D.about;
  D.facts.forEach(function (f) { $("#facts").appendChild(el("li", {}, [el("b", { text: f[0] }), document.createTextNode(f[1])])); });
  D.skills.forEach(function (g) {
    var ul = el("ul", { "class": "tags" }, g[1].map(function (t) { return el("li", { text: t }); }));
    $("#skill-list").appendChild(el("div", {}, [el("h3", { text: g[0] }), ul]));
  });
  var mail = $("#mail"); mail.href = "mailto:" + D.email; mail.textContent = D.email;
  [["GitHub", D.github], ["LinkedIn", D.linkedin], [D.phoneLabel, "tel:" + D.phone]].forEach(function (l) {
    $("#links").appendChild(el("a", { href: l[1], rel: "noopener", text: l[0] }));
  });

  /* ---------- projects + filter ---------- */
  var grid = $("#grid"), cards = [];
  D.projects.forEach(function (p) {
    var more = el("button", { "class": "more", type: "button", "aria-expanded": "false", text: "Show details" });
    var list = el("ul", { "class": "d", hidden: "" }, p.details.map(function (d) { return el("li", { text: d }); }));
    more.addEventListener("click", function () {
      var open = list.hidden; list.hidden = !open;
      more.setAttribute("aria-expanded", String(open)); more.textContent = open ? "Hide details" : "Show details";
    });
    var acts = el("div", { "class": "acts" });
    if (p.live) acts.appendChild(el("a", { href: p.live, rel: "noopener", text: "Live demo" }));
    if (p.repo) acts.appendChild(el("a", { href: p.repo, rel: "noopener", text: "View code" }));
    var tags = el("ul", { "class": "tags" }, p.tags.map(function (t) { return el("li", { "data-t": t, text: t }); }));
    var card = el("article", { "class": "card" }, [
      el("h3", { text: p.name }), el("p", { "class": "r", text: p.role }),
      el("p", { "class": "s", text: p.summary }), more, list, tags, acts
    ]);
    card._tags = p.tags; cards.push(card); grid.appendChild(card);
  });
  var freq = {};
  D.projects.forEach(function (p) { p.tags.forEach(function (t) { freq[t] = (freq[t] || 0) + 1; }); });
  var names = ["All"].concat(Object.keys(freq).sort(function (a, b) { return freq[b] - freq[a] || a.localeCompare(b); }));
  var filters = $("#filters");
  names.forEach(function (n) {
    filters.appendChild(el("button", { "class": "chip", type: "button", "data-f": n, "aria-pressed": n === "All" ? "true" : "false", text: n }));
  });
  function filter(f) {
    var shown = 0;
    cards.forEach(function (c) {
      var ok = f === "All" || c._tags.indexOf(f) > -1; c.hidden = !ok; if (ok) shown++;
      $$(".tags li", c).forEach(function (li) { li.classList.toggle("hit", f !== "All" && li.getAttribute("data-t") === f); });
    });
    $$(".chip").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-f") === f)); });
    $("#count").textContent = "Showing " + shown + " of " + cards.length + " projects";
  }
  $$(".chip").forEach(function (b) { b.addEventListener("click", function () { filter(b.getAttribute("data-f")); }); });
  filter("All");

  /* ---------- theme ---------- */
  var tbtn = $("#theme");
  function isDark() { var t = root.getAttribute("data-theme"); return t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches; }
  function paint() { tbtn.textContent = isDark() ? "Light mode" : "Dark mode"; netColor(); }
  try { var s = localStorage.getItem("theme"); if (s) root.setAttribute("data-theme", s); } catch (e) {}
  tbtn.addEventListener("click", function () {
    var n = isDark() ? "light" : "dark"; root.setAttribute("data-theme", n);
    try { localStorage.setItem("theme", n); } catch (e) {} paint();
  });

  /* ---------- clock, scroll-spy ---------- */
  function tick() { try { $("#clock").textContent = new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: true }); } catch (e) {} }
  tick(); setInterval(tick, 30000);
  var links = $$("nav a");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { links.forEach(function (a) { a.removeAttribute("aria-current"); }); $("nav a[href='#" + e.target.id + "']").setAttribute("aria-current", "true"); } });
    }, { rootMargin: "-30% 0px -60% 0px" });
    links.forEach(function (a) { io.observe($(a.getAttribute("href"))); });
  }

  /* ---------- contact ---------- */
  $("#msg").addEventListener("submit", function (e) {
    e.preventDefault();
    var n = $("#n").value.trim(), m = $("#m").value.trim();
    location.href = "mailto:" + D.email + "?subject=" + encodeURIComponent("Hello from " + n + " (portfolio)") + "&body=" + encodeURIComponent(m + "\n\nFrom, " + n);
  });
  $("#copy").addEventListener("click", function () {
    var out = $("#copied");
    function done(t) { out.textContent = t; setTimeout(function () { out.textContent = ""; }, 2500); }
    try { navigator.clipboard.writeText(D.email).then(function () { done("Copied to clipboard."); }, function () { done("Copy blocked. Select the address and copy it."); }); }
    catch (e) { done("Copy blocked. Select the address and copy it."); }
  });

  /* ---------- hero: network that follows the pointer ---------- */
  var cv = $("#net"), cx = cv.getContext("2d"), pts = [], W, H, mouse = { x: -999, y: -999 }, rgb = "47,75,255";
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches, running = true;
  function netColor() { rgb = getComputedStyle(root).getPropertyValue("--node").trim() || rgb; if (still) draw(); }
  function size() {
    var r = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0);
    var n = Math.min(90, Math.round(W * H / 14000)); pts = [];
    for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 });
    if (still) draw();
  }
  function draw() {
    cx.clearRect(0, 0, W, H);
    for (var i = 0; i < pts.length; i++) {
      var a = pts[i];
      for (var j = i + 1; j < pts.length; j++) {
        var b = pts[j], dx = a.x - b.x, dy = a.y - b.y, d = Math.sqrt(dx * dx + dy * dy);
        if (d < 120) { cx.strokeStyle = "rgba(" + rgb + "," + (0.35 * (1 - d / 120)) + ")"; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke(); }
      }
      var mx = a.x - mouse.x, my = a.y - mouse.y, md = Math.sqrt(mx * mx + my * my);
      if (md < 160) { cx.strokeStyle = "rgba(" + rgb + "," + (0.6 * (1 - md / 160)) + ")"; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(mouse.x, mouse.y); cx.stroke(); }
      cx.fillStyle = "rgba(" + rgb + ",.7)"; cx.beginPath(); cx.arc(a.x, a.y, 2, 0, 6.283); cx.fill();
    }
  }
  function step() {
    if (running) {
      pts.forEach(function (p) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
      });
      draw();
    }
    requestAnimationFrame(step);
  }
  var hero = $(".hero");
  hero.addEventListener("pointermove", function (e) { var r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  hero.addEventListener("pointerleave", function () { mouse.x = mouse.y = -999; });
  if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { running = es[0].isIntersecting; }).observe(hero);
  window.addEventListener("resize", size);
  paint(); size(); if (!still) step();
})();
