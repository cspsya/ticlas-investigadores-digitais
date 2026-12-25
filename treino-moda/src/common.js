const app = document.querySelector("#app"),
  params = new URLSearchParams(location.search);
let activity =
  catalog.find((a) => a.id === params.get("atividade")) || catalog[0];
function toggle(id, cls, on = false) {
  const b = document.getElementById(id);
  function set(v) {
    document.body.classList.toggle(cls, v);
    b.setAttribute("aria-pressed", v);
  }
  set(on);
  b.onclick = () => set(!document.body.classList.contains(cls));
}
toggle("size", "big", params.get("grande") === "1");
toggle("contrast", "dark");
function show(html) {
  app.innerHTML = html;
  app.focus();
  window.scrollTo(0, 0);
}
function escapeText(v) {
  return String(v)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
function download(name, data, type) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([data], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
const multi = (q) => ["varias", "assinalar"].includes(q.tipo);
const written = (q) => ["longa", "justificar"].includes(q.tipo);
function normalize(s, q) {
  let v = String(s ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
  if (q.numero) {
    if (q.unidade && v.endsWith(q.unidade))
      v = v.slice(0, -q.unidade.length).trim();
    v = v.replace(",", ".");
    if (/^\d+(?: \d{3})*(?:\.\d+)?$/.test(v))
      return String(Number(v.replaceAll(" ", "")));
  }
  return q.semAcentos ? v.normalize("NFD").replace(/\p{M}/gu, "") : v;
}
function parts(q) {
  return q.tipo === "curta" ? 1 : q.resposta.length;
}
function filled(q, r = []) {
  return r.filter((s) => s?.trim()).length >= parts(q);
}
function score(q, r = []) {
  if (written(q)) return null;
  const same = (x, y) => normalize(x, q) === normalize(y, q);
  if (q.tipo === "curta") return +q.resposta.some((x) => same(x, r[0]));
  return (
    q.resposta.filter((x, i) => (multi(q) ? r.includes(x) : same(x, r[i])))
      .length / parts(q)
  );
}
function prompts(q) {
  return (
    (q.campos || [])
      .map((x, i) => "<p>" + (i + 1) + ". " + x + "</p>")
      .join("") +
    (multi(q) ? "<p>Escolhe " + parts(q) + ".</p>" : "") +
    (q.opcoes ? "<p>" + q.opcoes.join(" · ") + "</p>" : "")
  );
}
function solution(q) {
  return (
    "<p><b>" +
    (written(q) ? "Exemplo" : "Solução") +
    "</b> · " +
    q.resposta.join(q.tipo === "curta" ? " ou " : " · ") +
    "</p><p>" +
    q.explicacao +
    "</p>" +
    (written(q)
      ? "<p>Revê o que escreveste</p><ul>" +
        q.lista.map((x) => "<li>" + x + "</li>").join("") +
        "</ul><b>Critérios para a professora</b> " +
        q.criterios
      : "")
  );
}
function support(q) {
  return activity.suportes[q.suporte];
}
