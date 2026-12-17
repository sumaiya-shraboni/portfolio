"use strict";
{
  const $ = (i) => document.getElementById(i),
    TAU = Math.PI * 2;
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const ring = (k, g, cx, cy) => {
    const r = g * (k + 0.55),
      w = Math.min(1, k / 9),
      p = [],
      n = 60 + k * 4;
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * TAU - TAU / 4,
        q =
          r *
          (1 +
            w *
              (0.045 * Math.sin(2 * a + k * 0.11) +
                0.03 * Math.sin(3 * a - k * 0.17) +
                0.012 * Math.sin(7 * a + k * 0.5)));
      p.push([cx + Math.cos(a) * q * 0.82, cy + Math.sin(a) * q * (Math.sin(a) > 0 ? 1.12 : 1)]);
    }
    return p;
  };
  const dash = (k) => {
    const d = [];
    for (let j = 0; j < 6; j++) d.push(50 + rnd() * (70 + k * 9), 13 + rnd() * 5);
    return d;
  };
  const path = (p) => "M" + p.map((q) => q[0].toFixed(1) + " " + q[1].toFixed(1)).join("L");

  /* hero: a dim print, and a bright copy that shows only under the light */
  const top = $("top"),
    dim = $("dim"),
    lit = $("lit"),
    me = top.querySelector(".me"),
    hint = $("hint"),
    still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const skills = [
    "Digital forensics",
    "Network security",
    "Python",
    "Kali Linux",
    "Incident response",
    "React",
  ];
  const spots = [
    [0.1, -0.09],
    [0.9, -0.05],
    [-0.02, 0.2],
    [1.02, 0.1],
    [0.04, 0.05],
    [1.05, 0.27],
  ];
  const bright = document.createElement("canvas"),
    found = new Set();
  let W = 0,
    H = 0,
    D = 1,
    words = [],
    L = [0, 0],
    user = false,
    seen = true,
    t0 = 0;
  const build = () => {
    W = top.clientWidth;
    H = top.clientHeight;
    D = Math.min(devicePixelRatio || 1, 1.5);
    const T = top.getBoundingClientRect(),
      m = me.getBoundingClientRect(),
      cx = m.left - T.left + m.width * 0.5,
      cy = m.top - T.top + m.height * 0.3,
      wide = W > 640;
    for (const c of [dim, lit, bright]) {
      c.width = W * D;
      c.height = H * D;
    }
    const far = Math.hypot(Math.max(cx, W - cx) / 0.75, Math.max(cy, H - cy)),
      g = wide ? 15 : 12,
      draw = (c, col) => {
        const x = c.getContext("2d");
        seed = 11;
        x.setTransform(D, 0, 0, D, 0, 0);
        x.strokeStyle = col;
        x.lineWidth = g * 0.46;
        x.lineCap = "round";
        for (let k = 0; k * g < far; k++) {
          x.setLineDash(dash(k));
          x.lineDashOffset = rnd() * 300;
          x.beginPath();
          ring(k, g, cx, cy).forEach((q, i) => (i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])));
          x.stroke();
        }
        x.setLineDash([]);
        x.globalCompositeOperation = "destination-out";
        const f = wide
          ? x.createLinearGradient(m.left - T.left - 150, 0, m.left - T.left + 30, 0)
          : x.createLinearGradient(0, m.top - T.top - 110, 0, m.top - T.top - 50);
        f.addColorStop(0, "rgba(0,0,0,.8)");
        f.addColorStop(1, "rgba(0,0,0,0)");
        x.fillStyle = f;
        x.fillRect(0, 0, W, H);
        const u = x.createLinearGradient(0, H - 230, 0, H);
        u.addColorStop(0, "rgba(0,0,0,0)");
        u.addColorStop(1, "#000");
        x.fillStyle = u;
        x.fillRect(0, H - 230, W, 230);
        x.globalCompositeOperation = "source-over";
        return x;
      };
    draw(dim, "#12296b");
    const x = draw(bright, "#5f9dff");
    const fs = m.width > 380 ? 21 : 15,
      lo = wide ? m.left - T.left - 24 : 8;
    x.font = "600 " + fs + 'px "Familjen Grotesk","Hanken Grotesk",sans-serif';
    x.textAlign = "center";
    x.textBaseline = "middle";
    words = skills.map((s, i) => {
      const w = x.measureText(s).width / 2 + 11,
        px = Math.max(w + lo, Math.min(W - w - 8, m.left - T.left + spots[i][0] * m.width)),
        py = m.top - T.top + spots[i][1] * m.height;
      x.fillStyle = "#fff";
      x.fillRect(px - w, py - fs * 0.85, w * 2, fs * 1.7);
      x.fillStyle = "#061233";
      x.fillText(s, px, py + 1);
      return [px, py, s];
    });
    if (!user) L = [cx + m.width * 0.3, m.top - T.top + m.height * 0.05];
    paint();
  };
  const paint = () => {
    const x = lit.getContext("2d"),
      R = W > 640 ? 190 : 130;
    x.setTransform(D, 0, 0, D, 0, 0);
    x.globalCompositeOperation = "source-over";
    x.clearRect(0, 0, W, H);
    const g = x.createRadialGradient(L[0], L[1], 0, L[0], L[1], R);
    g.addColorStop(0, "#000");
    g.addColorStop(0.55, "rgba(0,0,0,.9)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = g;
    x.fillRect(L[0] - R, L[1] - R, R * 2, R * 2);
    x.globalCompositeOperation = "source-in";
    x.drawImage(bright, 0, 0, W, H);
  };
  const drift = (t) => {
    if (user || still) return;
    if (seen && t - t0 > 30) {
      t0 = t;
      const m = me,
        ox = m.offsetLeft + m.offsetParent.offsetLeft,
        oy = m.offsetTop + m.offsetParent.offsetTop;
      L = [
        ox + m.offsetWidth * (0.5 + 0.52 * Math.sin(t / 2300)),
        oy + m.offsetHeight * (0.12 + 0.16 * Math.cos(t / 1500)),
      ];
      paint();
    }
    requestAnimationFrame(drift);
  };
  const move = (e) => {
    const T = top.getBoundingClientRect();
    user = true;
    L = [e.clientX - T.left, e.clientY - T.top];
    requestAnimationFrame(paint);
    for (const [a, b, s] of words)
      if (!found.has(s) && Math.hypot(a - L[0], b - L[1]) < 75) {
        found.add(s);
        hint.textContent =
          found.size < 6
            ? "Found " + found.size + " of 6: " + [...found].join(", ")
            : "All six found. You would make a good investigator.";
      }
  };
  top.addEventListener("pointermove", move);
  top.addEventListener("pointerdown", move);
  const io = new IntersectionObserver((e) => (seen = e[0].isIntersecting));
  io.observe(top);
  const ro = new ResizeObserver(build);
  ro.observe(top);
  document.fonts?.ready.then(build);
  requestAnimationFrame(drift);

  /* the small print that fills in as you read */
  const up = $("up"),
    us = up.firstElementChild;
  let o = "";
  for (const c of ["#1c3a86", "#a9d0ff"])
    for (let k = 0; k < 5; k++)
      o +=
        '<path pathLength="100" stroke="' +
        c +
        '" stroke-dasharray="100" d="' +
        path(ring(k, 9.4, 50, 48)) +
        '"/>';
  us.innerHTML = o;
  const bars = [...us.children].slice(5),
    read = () => {
      const d = document.documentElement,
        f = Math.min(1, scrollY / Math.max(1, d.scrollHeight - innerHeight)) * 5;
      bars.forEach((b, i) => {
        const v = Math.max(0, Math.min(1, f - i));
        b.style.strokeDashoffset = 100 - v * 100;
        b.style.visibility = v ? "visible" : "hidden";
      });
    };
  addEventListener("scroll", read, { passive: true });
  read();
  up.addEventListener("click", () => scrollTo(0, 0));

  /* build the growing sections from content.js */
  const S = window.SITE,
    esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";"),
    url = (u) => (/^https?:/.test(u || "") ? esc(u) : "");
  const sheet = (p, c) =>
    '<article class="sheet ' +
    c +
    '">' +
    (c === "one" ? "<hr>" : "") +
    '<span class="state">' +
    esc(p.status) +
    "</span><h3>" +
    esc(p.title) +
    "</h3><p>" +
    esc(p.note) +
    "</p>" +
    (url(p.link) ? '<a href="' + url(p.link) + '">' + url(p.link).replace("https://", "") + "</a>" : "") +
    "</article>";
  $("papers").innerHTML = S.research
    .slice(0, 2)
    .map((p, i) => sheet(p, i ? "two" : "one"))
    .join("");
  $("papers2").innerHTML = S.research
    .slice(2)
    .map((p) => sheet(p, ""))
    .join("");
  const ART = {
    report: `<rect x="62" y="66" width="300" height="270" rx="8" fill="#061233"/><rect x="62" y="66" width="300" height="32" rx="8" fill="#3f8cff"/><g fill="#a9d0ff"><rect x="86" y="124" width="104" height="11"/><rect x="108" y="152" width="170" height="11"/><rect x="108" y="180" width="126" height="11" fill="#5f9dff"/><rect x="130" y="208" width="150" height="11"/><rect x="108" y="236" width="90" height="11" fill="#5f9dff"/><rect x="86" y="264" width="64" height="11"/></g><path fill="#030a20" opacity=".5" d="M314 120H560V372H314Z"/><path fill="#fff" d="M300 104H496L546 154V360H300Z"/><path fill="#a9d0ff" d="M496 104V154H546Z"/><rect x="328" y="138" width="120" height="14" fill="#061233"/><rect x="328" y="164" width="164" height="9" fill="#a9d0ff"/><g fill="#1746d1"><rect x="328" y="270" width="32" height="62"/><rect x="372" y="236" width="32" height="96"/><rect x="416" y="254" width="32" height="78"/><rect x="460" y="202" width="32" height="130" fill="#3f8cff"/></g>`,
    calendar: `<rect x="70" y="56" width="500" height="300" rx="10" fill="#fff"/><path fill="#061233" d="M80 56H560Q570 56 570 66V104H70V66Q70 56 80 56Z"/><g fill="#a9d0ff"><circle cx="100" cy="80" r="7"/><circle cx="124" cy="80" r="7"/></g><rect x="96" y="124" width="54" height="42" rx="4" fill="#5f9dff"/><rect x="162" y="124" width="54" height="42" rx="4" fill="#dce9ff"/><rect x="228" y="124" width="54" height="42" rx="4" fill="#dce9ff"/><rect x="294" y="124" width="54" height="42" rx="4" fill="#1746d1"/><rect x="360" y="124" width="54" height="42" rx="4" fill="#5f9dff"/><rect x="426" y="124" width="54" height="42" rx="4" fill="#dce9ff"/><rect x="492" y="124" width="54" height="42" rx="4" fill="#dce9ff"/><rect x="96" y="178" width="54" height="42" rx="4" fill="#dce9ff"/><rect x="162" y="178" width="54" height="42" rx="4" fill="#1746d1"/><rect x="228" y="178" width="54" height="42" rx="4" fill="#dce9ff"/><rect x="294" y="178" width="54" height="42" rx="4" fill="#5f9dff"/><rect x="360" y="178" width="54" height="42" rx="4" fill="#dce9ff"/><rect x="426" y="178" width="54" height="42" rx="4" fill="#dce9ff"/><rect x="492" y="178" width="54" height="42" rx="4" fill="#dce9ff"/><rect x="96" y="232" width="54" height="42" rx="4" fill="#dce9ff"/><rect x="162" y="232" width="54" height="42" rx="4" fill="#dce9ff"/><rect x="228" y="232" width="54" height="42" rx="4" fill="#5f9dff"/><rect x="294" y="232" width="54" height="42" rx="4" fill="#dce9ff"/><rect x="360" y="232" width="54" height="42" rx="4" fill="#1746d1"/><rect x="426" y="232" width="54" height="42" rx="4" fill="#dce9ff"/><rect x="492" y="232" width="54" height="42" rx="4" fill="#5f9dff"/><rect x="96" y="286" width="54" height="42" rx="4" fill="#dce9ff"/><rect x="162" y="286" width="54" height="42" rx="4" fill="#5f9dff"/><rect x="228" y="286" width="54" height="42" rx="4" fill="#1746d1"/><rect x="294" y="286" width="54" height="42" rx="4" fill="#dce9ff"/><rect x="360" y="286" width="54" height="42" rx="4" fill="#dce9ff"/><rect x="426" y="286" width="54" height="42" rx="4" fill="#5f9dff"/><rect x="492" y="286" width="54" height="42" rx="4" fill="#dce9ff"/>`,
    pulse: `<circle cx="320" cy="205" r="132" fill="#061233"/><circle cx="320" cy="205" r="158" fill="none" stroke="#3f8cff" stroke-width="3"/><path fill="none" stroke="#fff" stroke-width="10" stroke-linejoin="round" stroke-linecap="round" d="M22 210H196L226 168 268 282 320 102 362 246 388 210H618"/>`,
    books: `<path fill="#061233" d="M0 344H640V400H0Z"/><rect x="50" y="124" width="52" height="220" fill="#3f8cff"/><rect x="50" y="152" width="52" height="12" fill="#ffffff88"/><rect x="106" y="160" width="40" height="184" fill="#a9d0ff"/><rect x="106" y="188" width="40" height="12" fill="#ffffff88"/><rect x="150" y="92" width="62" height="252" fill="#061233"/><rect x="150" y="120" width="62" height="12" fill="#ffffff88"/><rect x="216" y="138" width="44" height="206" fill="#5f9dff"/><rect x="216" y="166" width="44" height="12" fill="#ffffff88"/><rect x="264" y="106" width="56" height="238" fill="#fff"/><rect x="264" y="134" width="56" height="12" fill="#ffffff88"/><rect x="324" y="168" width="38" height="176" fill="#3f8cff"/><rect x="324" y="196" width="38" height="12" fill="#ffffff88"/><rect x="366" y="118" width="60" height="226" fill="#061233"/><rect x="366" y="146" width="60" height="12" fill="#ffffff88"/><rect x="430" y="98" width="48" height="246" fill="#a9d0ff"/><rect x="430" y="126" width="48" height="12" fill="#ffffff88"/><rect x="482" y="154" width="40" height="190" fill="#3f8cff"/><rect x="482" y="182" width="40" height="12" fill="#ffffff88"/><rect x="526" y="112" width="62" height="232" fill="#061233"/><rect x="526" y="140" width="62" height="12" fill="#ffffff88"/>`,
    code: `<rect x="90" y="62" width="460" height="288" rx="10" fill="#061233"/><path fill="#3f8cff" d="M100 62H540Q550 62 550 72V100H90V72Q90 62 100 62Z"/><g fill="#a9d0ff"><rect x="120" y="132" width="140" height="13"/><rect x="150" y="164" width="250" height="13"/><rect x="150" y="196" width="180" height="13" fill="#5f9dff"/><rect x="180" y="228" width="270" height="13"/><rect x="150" y="260" width="120" height="13" fill="#5f9dff"/><rect x="120" y="292" width="80" height="13"/></g>`,
  };
  $("scr").innerHTML = S.projects
    .map(
      (p, i) =>
        '<g class="s' +
        (i ? "" : " on") +
        '">' +
        (p.image
          ? '<image href="' +
            esc(p.image) +
            '" x="22" y="22" width="596" height="366" preserveAspectRatio="xMidYMin slice"/>'
          : ART[p.picture] || ART.code) +
        "</g>",
    )
    .join("");
  $("pick").innerHTML = S.projects
    .map(
      (p, i) =>
        '<button type="button" aria-pressed="' +
        !i +
        '"><b>' +
        esc(p.name) +
        "</b><span>" +
        esc(p.text) +
        "</span>" +
        (p.tech ? '<span class="tech">' + esc(p.tech) + "</span>" : "") +
        "</button>",
    )
    .join("");
  $("pick").parentNode.classList.toggle("many", S.projects.length > 4);
  $("wall").innerHTML = S.certificates
    .map(
      (c) =>
        '<li style="--r:' +
        (+c.size[0] / +c.size[1]).toFixed(3) +
        '"><button type="button" aria-label="Enlarge certificate: ' +
        esc(c.title) +
        '"><img src="' +
        esc(c.image) +
        '" alt="Certificate for ' +
        esc(c.title) +
        '"></button><h3>' +
        esc(c.title) +
        "</h3><p>" +
        esc(c.note) +
        "</p></li>",
    )
    .join("");
  $("courses").innerHTML = S.courses
    .map((c) => "<li><h3>" + esc(c.title) + "</h3><p>" + esc(c.note) + "</p></li>")
    .join("");
  $("passes").innerHTML = S.volunteering
    .map(
      (v) =>
        '<article class="pass"><div class="slot"></div><div class="body"><h3>' +
        esc(v.event) +
        "</h3>" +
        (v.text ? "<p>" + esc(v.text) + "</p>" : "") +
        (v.image
          ? '<button type="button" data-img="' +
            esc(v.image) +
            '" data-alt="Volunteer certificate for ' +
            esc(v.event) +
            '">See certificate</button>'
          : "") +
        '<p class="by">' +
        esc(v.by) +
        "</p></div></article>",
    )
    .join("");

  /* ridges behind sections */
  document.querySelectorAll(".pr").forEach((s) => {
    let h = "";
    for (let k = 0; k < +s.dataset.n; k++)
      h +=
        '<path d="' + path(ring(k, 14, 250, 280)) + '" stroke-dasharray="' + dash(k).map(Math.round) + '"/>';
    s.innerHTML = h;
  });
  /* one pressed button in a group, and what it lights */
  const group = (sel, on) => {
    const l = [...document.querySelectorAll(sel)],
      go = (i) => {
        l.forEach((x, j) => x.setAttribute("aria-pressed", i === j));
        on(i);
      };
    l.forEach((x, i) => {
      x.addEventListener("click", () => go(i));
      x.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && go(i));
      x.addEventListener("focus", () => go(i));
    });
  };
  const scr = [...document.querySelectorAll(".mon g.s")];
  group(".pick button", (i) => scr.forEach((s, j) => s.classList.toggle("on", i === j)));
  if (innerWidth <= 640)
    $("pick").addEventListener("click", () =>
      document.querySelector(".mon").scrollIntoView({ block: "start", behavior: still ? "auto" : "smooth" }),
    );
  /* a fingerprint written out of skills, with a lens at its core that shows where each one was used */
  const wp = $("wp"),
    lens = $("lens"),
    box = $("sets"),
    sb = [...box.querySelectorAll("button")],
    heads = [...box.querySelectorAll("h3")].map((h) => h.textContent);
  sb.forEach((x) => (x.textContent = x.textContent.replace(/\s+/g, " ").trim()));
  const sets = heads.map((h, i) => sb.filter((x) => +x.dataset.g === i).map((x) => x.textContent));
  let cur = sb.find((x) => x.textContent === "React"),
    touched = still,
    skSeen = false;
  const show = (x) => {
    cur = x;
    const n = x.textContent,
      g = x.dataset.g,
      e = x.dataset.e || "";
    sb.forEach((y) => y.setAttribute("aria-pressed", y === x));
    lens.innerHTML = "<i></i><b></b><span></span>";
    const [a, b, c] = lens.children;
    a.textContent = heads[g];
    b.textContent = n;
    b.className = n.length > 10 ? "l" : "";
    c.textContent = e;
    box
      .querySelectorAll(".why")
      .forEach(
        (p, i) =>
          (p.textContent = touched && i === +g && e ? n + ": " + e[0].toLowerCase() + e.slice(1) : ""),
      );
    wp.querySelectorAll("tspan[data-s]").forEach((t) =>
      t.setAttribute("class", t.dataset.s === n ? "w" : t.parentNode.parentNode.dataset.g === g ? "g" : ""),
    );
  };
  const weave = () => {
    const c = document.createElement("canvas").getContext("2d");
    c.font = '600 17.5px "Familjen Grotesk","Hanken Grotesk",sans-serif';
    let defs = "",
      txt = "";
    for (let k = 6; k < 13; k++) {
      const i = [4, 1, 3, 0, 2, 4, 3][k - 6],
        t = sets[i],
        q0 = ring(k, 23.5, 300, 300).slice(1),
        cut = Math.round(q0.length * ((k * 0.382) % 1)),
        p = [...q0.slice(cut), ...q0.slice(0, cut + 1)];
      let len = 0;
      for (let j = 1; j < p.length; j++) len += Math.hypot(p[j][0] - p[j - 1][0], p[j][1] - p[j - 1][1]);
      let w = 0,
        h = "",
        n = 0;
      for (;;) {
        const a = t[n % t.length],
          q = c.measureText(a).width + 17;
        if (n && w + q * 0.6 > len) break;
        w += q;
        h += '<tspan data-s="' + a + '">' + a + "</tspan><tspan>\u2002\u2002</tspan>";
        n++;
      }
      defs += '<path id="w' + k + '" d="' + path(p) + '"/>';
      txt +=
        '<text data-g="' +
        i +
        '"><textPath href="#w' +
        k +
        '" textLength="' +
        (len - 3).toFixed(0) +
        '">' +
        h +
        "</textPath></text>";
    }
    wp.innerHTML = "<defs>" + defs + "</defs>" + txt;
    show(cur);
  };
  weave();
  document.fonts?.ready.then(weave);
  const pick = (x) => {
    touched = true;
    show(x);
  };
  sb.forEach((x) => {
    x.addEventListener("click", () => pick(x));
    x.addEventListener("focus", () => x.matches(":focus-visible") && pick(x));
    x.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && pick(x));
  });
  for (const ev of ["pointerover", "click"])
    wp.addEventListener(ev, (e) => {
      const n = e.target.dataset?.s;
      if (n) pick(sb.find((x) => x.textContent === n));
    });
  const so = new IntersectionObserver((e) => (skSeen = e[0].isIntersecting));
  so.observe(wp);
  const tour = sb.filter((x) => x.dataset.e);
  setInterval(() => {
    if (!touched && skSeen) show(tour[(tour.indexOf(cur) + 1) % tour.length]);
  }, 2600);
  /* grade dials */
  document.querySelectorAll(".dial").forEach((d) => {
    const v = +d.dataset.v;
    let h = "";
    [
      [118, "#5f9dff", 9],
      [104, "#2f62dd", 5],
      [93, "#23489f", 4],
    ].forEach(([r, c, w], i) => {
      const C = TAU * r;
      h +=
        '<circle cx="130" cy="130" r="' +
        r +
        '" stroke="#16357f" stroke-width="' +
        w +
        '"/><circle cx="130" cy="130" r="' +
        r +
        '" stroke="' +
        c +
        '" stroke-width="' +
        w +
        '" transform="rotate(-90 130 130)" stroke-dasharray="' +
        (v === 1 ? C : C * v) +
        " " +
        C +
        '"/>';
    });
    d.insertAdjacentHTML("afterbegin", '<svg viewBox="0 0 260 260" aria-hidden="true">' + h + "</svg>");
  });
  /* certificate scroller */
  const wl = $("wall"),
    step = (n) =>
      wl.scrollBy({ left: n * (wl.firstElementChild.offsetWidth + 28), behavior: still ? "auto" : "smooth" });
  $("pv").addEventListener("click", () => step(-1));
  $("nx").addEventListener("click", () => step(1));
  wl.addEventListener("keydown", (e) => {
    const n = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (n) {
      e.preventDefault();
      step(n);
    }
  });

  /* contact: the same light, and a scanner that floods the whole print when held */
  {
    const ft = $("contact"),
      pad = $("pad"),
      arc = $("arc"),
      say = $("say"),
      A = $("dim2"),
      B = $("lit2"),
      Br = document.createElement("canvas"),
      first = say.textContent.replace(/\s+/g, " ").trim();
    let w = 0,
      h = 0,
      d = 1,
      c = [0, 0],
      far = 0,
      P = [0, 0],
      v = 0,
      held = false,
      last = 0,
      done = false,
      keyed = false,
      back = 0,
      moved = false,
      on = false,
      run = false;
    let z = "";
    for (let k = 0; k < 8; k++)
      z +=
        '<path d="' +
        path(ring(k, 7.2, 100, 82)) +
        '" stroke-dasharray="' +
        dash(k).map((q) => (q * 0.42).toFixed(0)) +
        '"/>';
    $("padp").innerHTML = z;
    const notes = [
      ["Let's work together", -1.15, 0.62],
      ["Say hello", 0.6, 0.95],
      ["Open to internships", -0.1, -0.86],
    ];
    const lay = () => {
      w = ft.clientWidth;
      h = ft.clientHeight;
      d = Math.min(devicePixelRatio || 1, 1.5);
      const T = ft.getBoundingClientRect(),
        q = pad.getBoundingClientRect(),
        tk = $("talk").getBoundingClientRect(),
        wide = w > 640;
      c = [q.left - T.left + q.width / 2, q.top - T.top + q.height / 2];
      for (const x of [A, B, Br]) {
        x.width = w * d;
        x.height = h * d;
      }
      far = Math.hypot(Math.max(c[0], w - c[0]) / 0.75, Math.max(c[1], h - c[1]));
      const draw = (cv, col) => {
        const x = cv.getContext("2d"),
          g = wide ? 15 : 12;
        seed = 23;
        x.setTransform(d, 0, 0, d, 0, 0);
        x.strokeStyle = col;
        x.lineWidth = g * 0.46;
        x.lineCap = "round";
        for (let k = 0; k * g < far; k++) {
          x.setLineDash(dash(k));
          x.beginPath();
          ring(k, g, c[0], c[1]).forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])));
          x.stroke();
        }
        x.setLineDash([]);
        x.globalCompositeOperation = "destination-out";
        const e = tk.right - T.left,
          b = tk.bottom - T.top,
          f = wide
            ? x.createLinearGradient(e - 60, 0, e + 60, 0)
            : x.createLinearGradient(0, b - 10, 0, b + 50);
        f.addColorStop(0, "rgba(0,0,0,.82)");
        f.addColorStop(1, "rgba(0,0,0,0)");
        x.fillStyle = f;
        x.fillRect(0, 0, w, h);
        const u = x.createLinearGradient(0, 0, 0, 260);
        u.addColorStop(0, "#000");
        u.addColorStop(1, "rgba(0,0,0,0)");
        x.fillStyle = u;
        x.fillRect(0, 0, w, 260);
        x.globalCompositeOperation = "source-over";
        return x;
      };
      draw(A, "#12296b");
      const x = draw(Br, "#5f9dff"),
        fs = wide ? 20 : 15;
      x.font = "600 " + fs + 'px "Familjen Grotesk","Hanken Grotesk",sans-serif';
      x.textAlign = "center";
      x.textBaseline = "middle";
      for (const [t, a, b] of notes) {
        const m = x.measureText(t).width / 2 + 11,
          X = Math.max((wide ? tk.right - T.left + 4 : 8) + m, Math.min(w - m - 8, c[0] + a * q.width * 0.8)),
          Y = c[1] + b * q.height * (wide ? 0.98 : 0.76);
        x.fillStyle = "#fff";
        x.fillRect(X - m, Y - fs * 0.85, m * 2, fs * 1.7);
        x.fillStyle = "#061233";
        x.fillText(t, X, Y + 1);
      }
      if (!moved) P = [c[0] + q.width * 0.5, c[1] - q.height * 0.55];
      light();
    };
    const light = () => {
      const x = B.getContext("2d");
      x.setTransform(d, 0, 0, d, 0, 0);
      x.globalCompositeOperation = "source-over";
      x.clearRect(0, 0, w, h);
      const spot = (X, Y, R, a) => {
        const g = x.createRadialGradient(X, Y, 0, X, Y, R);
        g.addColorStop(0, "rgba(0,0,0," + a + ")");
        g.addColorStop(0.7, "rgba(0,0,0," + a * 0.9 + ")");
        g.addColorStop(1, "rgba(0,0,0,0)");
        x.fillStyle = g;
        x.fillRect(X - R, Y - R, R * 2, R * 2);
      };
      spot(P[0], P[1], w > 640 ? 180 : 120, 1);
      if (v > 0) spot(c[0], c[1], 130 + v * far * 1.35, 1);
      x.globalCompositeOperation = "source-in";
      x.drawImage(Br, 0, 0, w, h);
      arc.setAttribute("stroke-dasharray", (v * 100).toFixed(1) + " 100");
      arc.style.opacity = v ? 1 : 0;
    };
    const reset = () => {
      if (!done) return;
      done = false;
      back = 0;
      held = false;
      v = 0.999;
      $("padt").textContent = "Hold for my CV";
      say.textContent = first;
      go();
    };
    const tick = (t) => {
      const dt = Math.min(50, t - last);
      last = t;
      if (!done) v = Math.max(0, Math.min(1, v + (held ? dt / 1300 : -dt / 500)));
      if (held && v === 1 && !done) {
        done = true;
        held = false;
        $("padt").textContent = "It is a match";
        say.textContent = "Print matched. Here is my CV.";
        if (keyed) back = setTimeout(reset, 1500);
        getCV();
      }
      if (!moved && !still && !v)
        P = [
          c[0] + pad.offsetWidth * 0.95 * Math.sin(t / 1900),
          c[1] + pad.offsetHeight * 0.75 * Math.cos(t / 1500),
        ];
      light();
      if (on && (held || (v > 0 && !done) || (!moved && !still))) requestAnimationFrame(tick);
      else run = false;
    };
    const go = () => {
      if (!run) {
        run = true;
        last = performance.now();
        requestAnimationFrame(tick);
      }
    };
    pad.addEventListener("pointerdown", (e) => {
      if (e.button || done || held) return;
      held = true;
      keyed = false;
      try {
        pad.setPointerCapture(e.pointerId);
      } catch {}
      say.textContent = "Scanning. Keep holding.";
      go();
    });
    const letGo = () => {
      if (keyed) return;
      if (done) reset();
      else if (held) {
        held = false;
        say.textContent = "Almost. Hold a little longer.";
      }
    };
    for (const n of ["pointerup", "pointercancel", "blur"]) addEventListener(n, letGo);
    pad.addEventListener("lostpointercapture", letGo);
    pad.addEventListener("contextmenu", (e) => e.preventDefault());
    pad.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && !e.repeat && !done && !held) {
        e.preventDefault();
        held = true;
        keyed = true;
        say.textContent = "Scanning.";
        go();
      }
    });
    ft.addEventListener("pointermove", (e) => {
      const T = ft.getBoundingClientRect();
      moved = true;
      P = [e.clientX - T.left, e.clientY - T.top];
      go();
    });
    const fo = new IntersectionObserver((e) => {
      on = e[0].isIntersecting;
      if (on) go();
    });
    fo.observe(ft);
    const fr = new ResizeObserver(lay);
    fr.observe(ft);
    document.fonts?.ready.then(lay);
    /* the CV: download the file once, or read it on the page */
    const CV_FILE = "cv/Sumaiya_Akter_Shraboni_CV.pdf";
    let busy = false;
    const cv = $("cv"),
      read = () => {
        if (!cv.open) cv.showModal();
      };
    const getCV = () => {
      if (busy) return;
      busy = true;
      const a = document.createElement("a");
      a.href = CV_FILE;
      a.download = "Sumaiya_Akter_Shraboni_CV.pdf";
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => (busy = false), 1000);
    };
    $("cvget").addEventListener("click", getCV);
    $("cvread").addEventListener("click", read);
    cv.addEventListener("click", (e) => {
      if (e.target === cv) cv.close();
    });
  }

  /* the print's own lines run on down the page, side to side between sections, and end in the scanner */
  {
    const th = $("thread"),
      body = document.body,
      ids = ["research", "projects", "skills", "education", "certificates", "leadership", "contact"];
    let lit = [],
      len = [],
      at = 0,
      raf = 0;
    const Y = (e) => e.getBoundingClientRect().top + scrollY;
    const lay = () => {
      const W = body.clientWidth,
        hT = Y($("contact")) + $("contact").offsetHeight,
        small = W <= 640,
        n = small ? 2 : 3,
        g = small ? 5 : 10,
        gut = Math.max(16, W * 0.05, (W - 1200) / 2),
        m = small ? 4 : Math.min(gut / 2 - g, 90),
        q0 = 0;
      const mb = me.getBoundingClientRect(),
        pb = $("pad").getBoundingClientRect(),
        x0 = mb.left + mb.width / 2,
        x1 = pb.left + pb.width / 2,
        y1 = pb.top + scrollY + pb.height / 2;
      th.setAttribute("height", hT);
      th.setAttribute("viewBox", "0 0 " + W + " " + hT);
      const y0 = Y(top) + top.offsetHeight * (small ? 0.93 : 0.5);
      const hh = small ? 24 : W <= 900 ? 58 : 84;
      let a = "",
        b = "";
      for (let i = 0; i < n; i++) {
        let right = false,
          x = W - m - i * g,
          q = "M" + x + " " + y0;
        ids.forEach((id, k) => {
          if (!k) return;
          const end = k === ids.length - 1,
            nx = end ? x1 - (i - (n - 1) / 2) * g : right ? W - m - i * g : m + (n - 1 - i) * g,
            up = end && small ? pb.top + scrollY - 30 : Y($(id)) + (k ? 0 : 30),
            yb = up + ((right ? i : n - 1 - i) - (n - 1) / 2) * g * 0.8,
            h = hh;
          q +=
            "V" +
            (yb - h) +
            "C" +
            x +
            " " +
            (yb + h * 0.12) +
            " " +
            nx +
            " " +
            (yb - h * 0.12) +
            " " +
            nx +
            " " +
            (yb + h);
          x = nx;
          right = !right;
        });
        q += "V" + Math.max(y1, 0);
        const w = small ? 2 : 3.6;
        a +=
          '<path d="' +
          q +
          '" stroke="url(#tg)" stroke-width="' +
          w +
          '" stroke-dasharray="' +
          dash(8)
            .map((v) => Math.round(v))
            .join(" ") +
          '"/>';
        b += '<path class="lt" d="' + q + '" stroke="url(#tl)" stroke-width="' + w + '"/>';
      }
      th.innerHTML =
        '<defs><linearGradient id="tg" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="' +
        y0 +
        '" y2="' +
        (y0 + 260) +
        '"><stop stop-color="#1b3d9c" stop-opacity="0"/><stop offset="1" stop-color="#1d42a8"/></linearGradient><linearGradient id="tl" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="' +
        y0 +
        '" y2="' +
        (y0 + 260) +
        '"><stop stop-color="#4a86f0" stop-opacity="0"/><stop offset="1" stop-color="#4a86f0"/></linearGradient></defs>' +
        a +
        b;
      lit = [...th.querySelectorAll(".lt")];
      len = lit.map((p) => p.getTotalLength());
      paintT();
    };
    const goal = () => {
      const end = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
      if (still || end) return 1;
      const y = scrollY + innerHeight * 0.72,
        p = lit[0],
        L = len[0];
      if (!p || p.getPointAtLength(0).y > y) return 0;
      let a = 0,
        b = L;
      for (let i = 0; i < 16; i++) {
        const c = (a + b) / 2;
        p.getPointAtLength(c).y < y ? (a = c) : (b = c);
      }
      return a / L;
    };
    const paintT = () =>
      lit.forEach((p, i) => {
        const L = len[i];
        p.style.strokeDasharray = L;
        p.style.strokeDashoffset = L * (1 - at);
        p.style.visibility = at > 0.0005 ? "visible" : "hidden";
      });
    const step = () => {
      const g = goal(),
        d = g - at;
      at += Math.abs(d) < 0.0006 ? d : d * 0.09;
      paintT();
      raf = at === g ? 0 : requestAnimationFrame(step);
    };
    const kick = () => {
      raf = raf || requestAnimationFrame(step);
    };
    addEventListener("scroll", kick, { passive: true });
    const to = new ResizeObserver(() => {
      lay();
      kick();
    });
    to.observe(body);
  }

  const big = $("big"),
    bi = $("bigimg");
  document.querySelectorAll(".wall button").forEach((x) =>
    x.addEventListener("click", () => {
      const i = x.firstElementChild;
      bi.src = i.src;
      bi.alt = i.alt;
      big.showModal();
    }),
  );
  document.querySelectorAll("[data-img]").forEach((x) =>
    x.addEventListener("click", () => {
      bi.src = x.dataset.img;
      bi.alt = x.dataset.alt;
      big.showModal();
    }),
  );
  big.addEventListener("click", (e) => {
    if (e.target === big) big.close();
  });
  const b = $("copy");
  b.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("shraboni241-35-514@diu.edu.bd");
      b.textContent = "Email address copied";
    } catch {
      b.textContent = "Select the address above to copy it";
    }
    setTimeout(() => (b.textContent = "Copy email address"), 2500);
  });
}
