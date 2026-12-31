(() => {
  /* AS SUAS REDES: cole cada endereço completo entre as aspas.
     WhatsApp: "https://wa.me/258XXXXXXXXX" (número com 258, sem + nem espaços) */
  const EMAIL = "dima.valdemiro@gmail.com";
  const REDES = {
    linkedin: "",
    github: "",
    gmail: "https://mail.google.com/mail/?view=cm&to=" + EMAIL,
    whatsapp: "",
  };

  document.querySelectorAll("[data-rede]").forEach((a) => {
    const url = REDES[a.dataset.rede];
    if (url) a.href = url;
    else a.title += " (em breve)";
  });

  const form = document.getElementById("mensagem");
  const estado = document.getElementById("estado");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const botao = form.querySelector("button");
    botao.disabled = true;
    estado.textContent = "A enviar…";
    try {
      const resposta = await fetch("https://formsubmit.co/ajax/" + EMAIL, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      const dados = await resposta.json();
      if (!resposta.ok || String(dados.success) !== "true") throw new Error();
      form.reset();
      estado.textContent = "Mensagem enviada. Obrigado pelo contacto.";
    } catch {
      estado.textContent = "Não foi possível enviar. Escreva para " + EMAIL;
    }
    botao.disabled = false;
  });
})();
