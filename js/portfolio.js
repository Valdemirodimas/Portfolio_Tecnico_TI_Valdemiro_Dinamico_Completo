const MODO = {
  Desenvolvimento: 0,
  Redes: 1,
  Suporte: 2,
  Design: 3,
  Multimédia: 3,
};
const esc = (v) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const acao = (t, u) =>
  u
    ? `<a href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`
    : `<span>${t} (em breve)</span>`;
const cartao = (w) =>
  `<article class="card r" data-c="${w.cat}" data-m="${MODO[w.cat]}"><div class="shot"><span>Adicionar imagem</span><img src="${esc(w.img)}" alt="${esc(w.titulo)}" onerror="this.remove()"></div><small>${w.cat}</small><h3>${w.titulo}</h3><p>${w.desc}</p>${w.trecho ? `<pre><code>${esc(w.trecho)}</code></pre>` : ""}<div class="acts">${acao(w.botao, w.link)}${w.codigo !== undefined ? acao("Código", w.codigo) : ""}</div></article>`;
document.getElementById("destaques").innerHTML = DESTAQUES.map(cartao).join("");
document.getElementById("todos").innerHTML = TRABALHOS.map(cartao).join("");
const filtros = document.querySelector(".filters");
filtros.innerHTML = [
  "Todos",
  "Design",
  "Desenvolvimento",
  "Redes",
  "Suporte",
  "Multimédia",
]
  .map((n, i) => `<button aria-pressed="${!i}">${n}</button>`)
  .join("");
filtros.onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  filtros
    .querySelectorAll("button")
    .forEach((o) => o.setAttribute("aria-pressed", o === b));
  document.querySelectorAll("#todos .card").forEach((k) => {
    k.hidden = b.textContent !== "Todos" && k.dataset.c !== b.textContent;
    k.classList.add("on");
  });
};
