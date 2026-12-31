const h = document.getElementById("h"),
  g = h.getContext("2d"),
  N = innerWidth < 700 ? 900 : 1800;
const Q = Array.from({ length: N }, () => ({
  x: Math.random() * innerWidth,
  y: Math.random() * innerHeight,
  tx: 0,
  ty: 0,
  k: 0.025 + Math.random() * 0.05,
  o: Math.random() * 7,
}));
let hw,
  hh,
  mx = -999,
  my = -999,
  cur = 0,
  auto = true;
function shape(m) {
  const o = document.createElement("canvas");
  o.width = o.height = 400;
  const q = o.getContext("2d");
  q.fillStyle = q.strokeStyle = "#fff";
  q.lineWidth = 14;
  const L = (a, b, c, d) => {
      q.beginPath();
      q.moveTo(a, b);
      q.lineTo(c, d);
      q.stroke();
    },
    D = (a, b, r) => {
      q.beginPath();
      q.arc(a, b, r, 0, 7);
      q.fill();
    };
  if (m == 0) {
    q.lineWidth = 30;
    L(120, 110, 30, 200);
    L(30, 200, 120, 290);
    L(280, 110, 370, 200);
    L(370, 200, 280, 290);
    L(235, 80, 165, 320);
  }
  if (m == 1) {
    q.lineWidth = 11;
    [75, 150, 225].forEach((y) => {
      q.strokeRect(30, y, 130, 60);
      D(58, y + 30, 9);
      L(88, y + 30, 138, y + 30);
    });
    q.strokeRect(232, 120, 148, 112);
    L(306, 232, 306, 272);
    L(268, 276, 344, 276);
    q.beginPath();
    q.moveTo(95, 285);
    q.lineTo(95, 345);
    q.lineTo(306, 345);
    q.lineTo(306, 276);
    q.stroke();
    D(95, 345, 14);
    D(306, 345, 14);
  }
  if (m == 2) {
    q.lineWidth = 46;
    q.beginPath();
    q.arc(200, 200, 105, 0, 7);
    q.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      L(
        200 + Math.cos(a) * 115,
        200 + Math.sin(a) * 115,
        200 + Math.cos(a) * 170,
        200 + Math.sin(a) * 170,
      );
    }
    D(200, 200, 35);
  }
  if (m == 3) {
    q.lineWidth = 13;
    q.beginPath();
    q.moveTo(175, 70);
    q.bezierCurveTo(70, 70, 20, 150, 30, 225);
    q.bezierCurveTo(42, 320, 130, 360, 200, 345);
    q.bezierCurveTo(250, 332, 190, 275, 235, 255);
    q.bezierCurveTo(280, 238, 335, 285, 335, 210);
    q.bezierCurveTo(335, 125, 260, 70, 175, 70);
    q.stroke();
    [
      [95, 170],
      [160, 122],
      [235, 135],
      [92, 245],
      [148, 300],
    ].forEach((a) => D(...a, 20));
    q.lineWidth = 18;
    L(375, 45, 268, 195);
    q.beginPath();
    q.moveTo(268, 180);
    q.quadraticCurveTo(225, 200, 215, 250);
    q.quadraticCurveTo(275, 245, 285, 198);
    q.fill();
  }
  const d = q.getImageData(0, 0, 400, 400).data,
    pts = [];
  for (let y = 0; y < 400; y += 4)
    for (let x = 0; x < 400; x += 4)
      if (d[(y * 400 + x) * 4 + 3] > 128) pts.push([x, y]);
  return pts;
}
function morph(m) {
  cur = +m;
  const pts = shape(cur),
    wide = hw > 800,
    S = wide ? Math.min(hw * 0.42, hh * 0.62) : Math.min(hw * 0.7, hh * 0.34),
    cx = wide ? hw * 0.73 : hw / 2,
    cy = wide ? hh * 0.4 : hh * 0.28;
  Q.forEach((p, i) => {
    const a = pts[Math.floor((i * pts.length) / N)];
    p.tx = cx + (a[0] / 400 - 0.5) * S + Math.random() * 3;
    p.ty = cy + (a[1] / 400 - 0.5) * S + Math.random() * 3;
  });
  if (still) paint(0);
}
let C = [];
function build() {
  C = Array.from({ length: hw > 800 ? 22 : 12 }, (_, i) => {
    let x = i % 2 ? hw : 0,
      y = Math.round((Math.random() * hh) / 56) * 56;
    const d = i % 2 ? -1 : 1,
      a = 56 * (1 + Math.floor(Math.random() * 4)),
      b = (Math.random() < 0.5 ? -1 : 1) * 56,
      e = 56 * (1 + Math.floor(Math.random() * 3));
    const p = [
      [x, y],
      [(x += d * a), y],
      [(x += d * 56), (y += b)],
      [(x += d * e), y],
    ];
    const l = p
      .slice(1)
      .reduce((s, q, j) => s + Math.hypot(q[0] - p[j][0], q[1] - p[j][1]), 0);
    return { p, l, o: Math.random() * 900, v: 50 + Math.random() * 60 };
  });
}
function circuit(t) {
  g.lineWidth = 1;
  C.forEach((c) => {
    g.beginPath();
    c.p.forEach((q, j) => (j ? g.lineTo(...q) : g.moveTo(...q)));
    g.strokeStyle = "#7ea2ff";
    g.globalAlpha = 0.16;
    g.setLineDash([]);
    g.stroke();
    const e = c.p[c.p.length - 1];
    g.beginPath();
    g.arc(e[0], e[1], 3, 0, 7);
    g.globalAlpha = 0.4;
    g.stroke();
    if (still) return;
    g.beginPath();
    c.p.forEach((q, j) => (j ? g.lineTo(...q) : g.moveTo(...q)));
    g.setLineDash([36, c.l + 240]);
    g.lineDashOffset = -((t * c.v + c.o) % (c.l + 276)) + 36;
    g.strokeStyle = "#5fe0ff";
    g.globalAlpha = 0.8;
    g.stroke();
  });
  g.setLineDash([]);
}
function paint(t) {
  g.clearRect(0, 0, hw, hh);
  circuit(t);
  g.fillStyle = "#8fb0ff";
  Q.forEach((p) => {
    if (still) {
      p.x = p.tx;
      p.y = p.ty;
    } else {
      const dx = p.x - mx,
        dy = p.y - my,
        r = Math.hypot(dx, dy);
      if (r < 110 && r > 0) {
        p.x += (dx / r) * (110 - r) * 0.12;
        p.y += (dy / r) * (110 - r) * 0.12;
      }
      p.x += (p.tx + Math.sin(t + p.o) * 3 - p.x) * p.k;
      p.y += (p.ty + Math.cos(t + p.o) * 3 - p.y) * p.k;
    }
    g.globalAlpha = 0.45 + p.k * 7;
    g.fillRect(p.x, p.y, 2, 2);
  });
}
function fit() {
  const d = devicePixelRatio || 1;
  hw = h.parentNode.clientWidth;
  hh = h.parentNode.clientHeight;
  h.width = hw * d;
  h.height = hh * d;
  h.style.width = hw + "px";
  h.style.height = hh + "px";
  g.setTransform(d, 0, 0, d, 0, 0);
  build();
  morph(cur);
}
const base = set;
set = (m) => {
  base(m);
  morph(m);
};
document.querySelectorAll(".tabs button").forEach(
  (b) =>
    (b.onclick = () => {
      auto = false;
      set(b.dataset.m);
    }),
);
h.parentNode.onpointermove = (e) => {
  const r = h.getBoundingClientRect();
  mx = e.clientX - r.left;
  my = e.clientY - r.top;
};
h.parentNode.onpointerleave = () => (mx = my = -999);
addEventListener("resize", fit);
fit();
set(0);
if (!still) {
  setInterval(() => {
    if (auto && scrollY < hh * 0.5) set((cur + 1) % 4);
  }, 4500);
  (function go(n) {
    if (scrollY < hh) paint(n / 900);
    requestAnimationFrame(go);
  })(0);
}
