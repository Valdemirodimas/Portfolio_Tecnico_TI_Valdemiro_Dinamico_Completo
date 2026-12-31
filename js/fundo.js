const c = document.getElementById("c"),
  x = c.getContext("2d"),
  still = matchMedia("(prefers-reduced-motion: reduce)").matches;
let W,
  H,
  mode = 1,
  w = [0, 1, 0, 0],
  t = 0;
const P = Array.from({ length: 60 }, () => ({
  a: Math.random(),
  b: Math.random(),
  v: 0.2 + Math.random(),
}));
function size() {
  const d = devicePixelRatio || 1;
  W = innerWidth;
  H = innerHeight;
  c.width = W * d;
  c.height = H * d;
  x.setTransform(d, 0, 0, d, 0, 0);
  if (still) draw();
}
const scenes = [
  () => {
    x.font = "14px monospace";
    const g = ["{ }", "</>", "=>", "( )", ";", "01"];
    P.forEach((p, i) =>
      x.fillText(g[i % 6], p.a * W, (p.b * H + t * p.v * 25) % H),
    );
  },
  () => {
    const n = P.map((p) => [
      p.a * W + Math.sin(t * p.v * 0.4 + p.b * 9) * 40,
      p.b * H + Math.cos(t * p.v * 0.4 + p.a * 9) * 40,
    ]);
    n.forEach((a, i) => {
      x.fillRect(a[0] - 2, a[1] - 2, 4, 4);
      for (let j = i + 1; j < n.length; j++) {
        const b = n[j];
        if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 150) {
          x.beginPath();
          x.moveTo(...a);
          x.lineTo(...b);
          x.stroke();
        }
      }
    });
  },
  () => {
    const base = x.globalAlpha;
    for (let i = 0; i < 9; i++) {
      const r = (t * 35 + i * 90) % 810;
      x.globalAlpha = base * (1 - r / 810);
      x.beginPath();
      x.arc(W * 0.78, H * 0.45, r, 0, 7);
      x.stroke();
    }
  },
  () => {
    for (let i = 0; i < 14; i++) {
      const y = (H * i) / 13;
      x.beginPath();
      x.moveTo(0, y);
      x.bezierCurveTo(
        W * 0.3,
        y + Math.sin(t * 0.5 + i * 0.4) * 160,
        W * 0.7,
        y + Math.cos(t * 0.4 + i * 0.5) * 160,
        W,
        y,
      );
      x.stroke();
    }
  },
];
function draw() {
  x.clearRect(0, 0, W, H);
  const col = getComputedStyle(document.documentElement).getPropertyValue(
    "--ac",
  );
  scenes.forEach((s, i) => {
    w[i] = still ? +(i === mode) : w[i] + ((i === mode) - w[i]) * 0.04;
    if (w[i] < 0.01) return;
    x.globalAlpha = w[i] * 0.22;
    x.fillStyle = x.strokeStyle = col;
    s();
  });
}
function set(m) {
  mode = +m;
  document
    .querySelectorAll(".tabs button")
    .forEach((b) => b.setAttribute("aria-pressed", b.dataset.m == mode));
  if (still) draw();
}
document
  .querySelectorAll(".tabs button")
  .forEach((b) => (b.onclick = () => set(b.dataset.m)));
const rows = document.querySelectorAll(".r");
rows.forEach((r) => (r.onpointerenter = () => set(r.dataset.m)));
const reveal = new IntersectionObserver(
  (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("on")),
  { threshold: 0.2 },
);
const focus = new IntersectionObserver(
  (es) => es.forEach((e) => e.isIntersecting && set(e.target.dataset.m)),
  { rootMargin: "-45% 0px -45% 0px" },
);
rows.forEach((r) => {
  reveal.observe(r);
  focus.observe(r);
});
addEventListener("resize", size);
size();
if (!still)
  (function loop() {
    t += 0.016;
    draw();
    requestAnimationFrame(loop);
  })();
