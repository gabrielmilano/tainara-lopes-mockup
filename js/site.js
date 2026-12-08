(() => {
  const raiz = document.documentElement;
  const WA = "https://wa.me/5548999122507?text=";

  // único movimento automático: a entrada do herói
  requestAnimationFrame(() => requestAnimationFrame(() => raiz.classList.add("pronto")));

  // barra do celular aparece depois do herói
  const barra = document.querySelector(".barra-cel");
  const heroi = document.querySelector(".heroi");
  const confere = () => barra.classList.toggle("mostra", window.scrollY > heroi.offsetTop + heroi.offsetHeight * 0.7);
  confere();
  window.addEventListener("scroll", confere, { passive: true });

  // o que você quer mudar → mensagem pronta
  const form = document.getElementById("form-obj");
  const saida = document.getElementById("msg-obj");
  const bt = document.getElementById("bt-obj");
  const junta = (l) => (l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " e " + l[l.length - 1]);
  form.addEventListener("change", () => {
    const sel = [...form.querySelectorAll("input:checked")].map((i) => i.value);
    const txt = sel.length
      ? `Olá, Tainara! Vi seu site e quero agendar uma consulta. Quero ${junta(sel)}.`
      : "Olá, Tainara! Vi seu site e quero agendar uma consulta.";
    saida.textContent = txt;
    saida.classList.remove("mudou"); void saida.offsetWidth; saida.classList.add("mudou");
    bt.href = WA + encodeURIComponent(txt);
  });
  form.addEventListener("submit", (e) => e.preventDefault());
})();
