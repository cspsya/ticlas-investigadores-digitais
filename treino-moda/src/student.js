const mode =
  params.get("modo") === "treino"
    ? "treino"
    : params.get("modo") === "prova"
      ? "prova"
      : activity.modo;
const minutes =
  (+params.get("minutos") || activity.minutos) +
  Math.max(0, +params.get("extra") || 0);
const key = "moda:" + activity.id + mode + minutes,
  items = activity.itens;
let state,
  practice = false,
  index = 0,
  selected = null,
  timer;
const mascotHTML = `<img alt="Ticl@s" src="${mascot}">`;
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
    document.querySelector("footer").textContent =
      "Atividade de treino. Não é uma prova oficial. Guarda o resultado antes de saíres. Não é possível guardar o progresso.";
  }
}
function start(pair = false) {
  show(`<section class="home">${mascotHTML}<strong>${activity.disciplina} · ${activity.data}</strong><h1>${activity.titulo}</h1>
 <p>${mode === "prova" ? "Prova" : "Treino"} · ${minutes} minutos · ${items.length} perguntas</p>
 ${activity.aviso || ""}
 <h2>Como vais trabalhar?</h2>
 <button aria-pressed="${!pair}" onclick="start()">Sozinho</button> <button aria-pressed="${pair}" onclick="start(true)">A dois</button>
 <form autocomplete="off">${Array.from({ length: pair ? 2 : 1 }, (_, i) => `<label>Número do aluno${i ? " 2" : pair ? " 1" : ""} <input required type="number" min="1" max="999"></label>`).join("")}
 <button class="primary">Começar →</button></form></section>`);
  app.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    const alunos = Array.from(
      app.querySelectorAll("input"),
      (x) => x.valueAsNumber,
    );
    if (alunos[0] === alunos[1])
      return alert("Indica dois números diferentes.");
    state = { alunos, atividade: activity.id, respostas: {}, marks: [], i: 0 };
    save();
    intro();
  };
}
const demos = [
  ["vf", "O céu pode ser azul.", ["Verdadeiro"]],
  ["espacos", "Escolhe uma fruta.", ["Pera"], ["Pão", "Pera"]],
  ["ordenar", "Começa pelo menor.", ["1", "2"], ["2", "1"]],
  [
    "pares",
    "Liga cada animal ao som.",
    ["Mia", "Ladra"],
    ["Ladra", "Mia"],
    ["Gato", "Cão"],
  ],
  [
    "legenda",
    '<svg viewBox="0 0 300 65"><circle cx="60" cy="30" r="29" fill="none" stroke="currentColor"/><rect x="200" y="2" width="57" height="57" fill="none" stroke="currentColor"/><text x="54" y="36">A</text><text x="222" y="36">B</text></svg>Identifica as figuras.',
    ["Círculo", "Quadrado"],
    ["Quadrado", "Círculo"],
    ["A", "B"],
  ],
  ["tabela", "Escreve o dobro.", ["4"], null, ["2"]],
  ["assinalar", "Assinala a cor.", ["azul"], ["O", "mar", "azul"]],
  ["curta", "Escreve sol.", ["sol"]],
  ["longa", "Escreve uma frase sobre o dia.", ["Hoje está sol."]],
].map(([tipo, enunciado, resposta, opcoes, campos]) => ({
  tipo,
  enunciado,
  resposta,
  opcoes,
  campos: campos || [tipo === "vf" ? enunciado : "Resposta"],
  explicacao: "Exemplo — " + resposta.join(", "),
  cabecalho: ["Número", "Dobro"],
}));
function intro() {
  show(
    `<section class="home"><h1>Treino dos comandos</h1><p>Experimenta os botões. Este treino é opcional e não conta para o resultado.</p><button onclick="practice=true;go(0)">Experimentar</button> <button class="primary" onclick="begin()">Ir para a atividade →</button></section>`,
  );
}
function begin() {
  practice = false;
  state.end = Date.now() + minutes * 60000;
  go(0);
}
function clock() {
  const left = Math.max(0, Math.ceil((state.end - Date.now()) / 1000));
  document.getElementById("clock").textContent = left
    ? state.hide
      ? ""
      : Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0")
    : "O tempo acabou. Podes continuar.";
}
function go(i) {
  clearInterval(timer);
  const list = practice ? demos : items;
  if (i === list.length) return practice ? begin() : review();
  index = i;
  selected = null;
  const q = list[i],
    pair = state.alunos.length === 2;
  if (!practice) {
    state.i = i;
    save();
  }
  const r = practice ? [] : (state.respostas[q.id] ??= []);
  show(`<div class="row"><strong>${practice ? "Comandos" : activity.disciplina}　${i + 1} de ${list.length}</strong>
 ${practice ? '<button onclick="begin()">Saltar treino</button>' : `<div><span id="clock" role="timer"></span> <button onclick="state.hide=!state.hide;clock();save()">Mostrar / ocultar tempo</button> <button onclick="review()">Revisão</button></div>`}</div>
 ${practice ? "" : `<nav>${items.map((x, j) => `<button class="${i === j ? "current" : ""}" onclick="go(${j})"></button>`).join("")} ✓ Respondido　○ Em falta　⚑ Rever</nav>`}
 <div class="split"><aside><details open><summary>${practice ? "Como fazer" : "Consulta o suporte"}</summary>${practice ? "Podes experimentar e mudar a resposta. Usa Tab para avançar e Enter para escolher." : support(q)}</details></aside>
 <section>${pair ? `<b>Responde o aluno ${state.alunos[i % 2]}</b><p>${q.tipo === "longa" ? `O aluno ${state.alunos[0]} começa. O aluno ${state.alunos[1]} continua. Revejam juntos.` : "Lê a pergunta em voz baixa e diz se concordas."}</p>` : ""}
 <h2>${q.enunciado}</h2><div id="fields"></div>
 ${practice || mode === "treino" ? '<p><button id="check">Verificar</button></p><div role="status" id="feedback"></div>' : ""}</section></div>
 <div class="row"><button ${i ? "" : "disabled"} onclick="go(index-1)">← Anterior</button>
 ${practice ? "" : '<button id="mark">Marcar para rever</button>'}
 <button class="primary" onclick="go(index+1)">${i === list.length - 1 ? (practice ? "Começar atividade" : "Revisão") : "Próximo"} →</button></div>`);
  function update() {
    const feedback = document.querySelector("#feedback");
    if (feedback) feedback.textContent = "";
    if (practice) return;
    save();
    app.querySelectorAll("nav button").forEach((b, j) => {
      b.textContent =
        j +
        1 +
        (filled(items[j], state.respostas[items[j].id]) ? " ✓" : " ○") +
        (state.marks.includes(j) ? " ⚑" : "");
    });
    document
      .querySelector("#mark")
      .setAttribute("aria-pressed", state.marks.includes(i));
  }
  if (!practice) {
    clock();
    timer = setInterval(clock, 500);
    document.querySelector("#mark").onclick = () => {
      state.marks = state.marks.includes(i)
        ? state.marks.filter((j) => j !== i)
        : [...state.marks, i];
      update();
    };
  }
  const check = document.querySelector("#check");
  if (check)
    check.onclick = () => {
      document.querySelector("#feedback").textContent =
        (written(q)
          ? "Revê o texto. "
          : score(q, r) === 1
            ? "Certo! "
            : "Tenta de novo. ") + q.explicacao;
    };
  renderFields(q, r, update);
  update();
}
function renderFields(q, r, update) {
  const box = document.querySelector("#fields"),
    t = q.tipo;
  function buttons(options, i, inline = false) {
    return options
      .map(
        (x, j) =>
          `<button class="${inline ? "" : "option"}" data-i="${i}" data-j="${j}" aria-pressed="${multi(q) ? r.includes(x) : r[i] === x}">${x}</button>`,
      )
      .join(" ");
  }
  const opts = t === "vf" ? ["Verdadeiro", "Falso"] : q.opcoes;
  const input = (i) =>
    `<input data-field="${i}" value="${escapeText(r[i] || "")}">`;
  if (multi(q) || t === "unica")
    box.innerHTML =
      (multi(q)
        ? `<p>Escolhe ${parts(q)}. Para retirar uma escolha, toca nela outra vez.</p>`
        : "") + buttons(opts, 0, t === "assinalar");
  else if (t === "vf")
    box.innerHTML = q.campos
      .map((x, i) => `<p>${x}</p>${buttons(opts, i, true)}`)
      .join("");
  else if (["ordenar", "pares", "legenda"].includes(t)) {
    box.innerHTML = `<p>Arrasta ou escolhe uma peça e depois o destino. Para limpar, toca no destino sem peça.</p>${opts.map((x, j) => `<button class="piece" aria-pressed="false" data-piece="${j}">${x}</button>`).join("")}${q.resposta.map((_, i) => `<button class="option" data-slot="${i}"></button>`).join("")}`;
    const pieces = box.querySelectorAll(".piece"),
      slots = box.querySelectorAll("[data-slot]");
    function refresh() {
      pieces.forEach((b, j) => b.setAttribute("aria-pressed", selected === j));
      slots.forEach(
        (b, i) =>
          (b.textContent = (q.campos?.[i] || i + 1) + " → " + (r[i] || "…")),
      );
    }
    function put(i) {
      const value = opts[selected],
        old = r.indexOf(value);
      if (old >= 0) r[old] = r[i] || "";
      r[i] = value || "";
      selected = null;
      refresh();
      update();
    }
    pieces.forEach((b, j) => {
      let dropped = false;
      b.onclick = (event) => {
        if (event.detail && dropped) return;
        selected = selected === j ? null : j;
        refresh();
      };
      b.onpointerdown = (e) => {
        dropped = false;
        b.setPointerCapture(e.pointerId);
      };
      b.onpointerup = (e) => {
        const dest = document
          .elementFromPoint(e.clientX, e.clientY)
          ?.closest("[data-slot]");
        if (dest) {
          selected = j;
          put(+dest.dataset.slot);
          dropped = true;
        }
      };
    });
    slots.forEach((b, i) => (b.onclick = () => put(i)));
    refresh();
  } else if (t === "tabela")
    box.innerHTML = `<table><tr>${q.cabecalho.map((x) => `<th>${x}</th>`).join("")}</tr>${q.campos.map((x, i) => `<tr><th>${x}</th><td>${input(i)}</td></tr>`).join("")}</table>`;
  else if (written(q))
    box.innerHTML = `<textarea data-field="0">${escapeText(r[0] || "")}</textarea><output></output>`;
  else
    box.innerHTML = (q.campos || ["Resposta"])
      .map(
        (x, i) =>
          `<label>${x} ${opts ? `<select data-field="${i}"><option value="">Escolhe</option>${opts.map((o) => `<option ${o === r[i] ? "selected" : ""}>${o}</option>`).join("")}</select>` : input(i)}</label>`,
      )
      .join("");
  box.querySelectorAll("[data-j]").forEach(
    (b) =>
      (b.onclick = () => {
        const x = opts[b.dataset.j],
          i = +b.dataset.i;
        if (multi(q)) {
          if (r.includes(x)) r.splice(r.indexOf(x), 1);
          else if (r.length < parts(q)) r.push(x);
        } else r[i] = r[i] === x ? "" : x;
        box
          .querySelectorAll("[data-j]")
          .forEach((k) =>
            k.setAttribute(
              "aria-pressed",
              multi(q)
                ? r.includes(opts[k.dataset.j])
                : r[k.dataset.i] === opts[k.dataset.j],
            ),
          );
        update();
      }),
  );
  box.querySelectorAll("[data-field]").forEach((b) => {
    const i = +b.dataset.field;
    b.spellcheck = false;
    b.autocomplete = "off";
    b.setAttribute("aria-label", q.campos?.[i] || "Resposta");
    function count() {
      if (written(q))
        box.querySelector("output").textContent =
          (b.value.match(/\S+/g) || []).length + " palavras";
    }
    b.oninput = () => {
      r[i] = b.value;
      count();
      update();
    };
    count();
  });
}
function review(confirming = false) {
  clearInterval(timer);
  save();
  const links = (test) =>
    items
      .map((q, i) =>
        test(q, i) ? `<button onclick="go(${i})">${i + 1}</button>` : "",
      )
      .join(" ")
      .trim() || "Nenhum";
  show(`<section class="home"><h1>Revisão</h1><h2>Por responder ou incompletos</h2>${links((q) => !filled(q, state.respostas[q.id]))}<h2>Marcados para rever</h2>${links((q, i) => state.marks.includes(i))}
 <p id="clock"></p>${confirming ? '<h2>Queres mesmo terminar?</h2><button class="primary" onclick="finish()">Ok</button>' : '<button class="primary" onclick="review(true)">Terminar</button>'} <button onclick="go(state.i)">Voltar à prova</button></section>`);
  clock();
  timer = setInterval(clock, 500);
}
function finish() {
  clearInterval(timer);
  state.data ??= new Date().toISOString();
  save();
  const summary = [...new Set(items.map((q) => q.dimensao))]
    .map((d) => {
      const group = items.filter((q) => q.dimensao === d && !written(q));
      const ratio =
        group.reduce(
          (n, q) => n + score(q, state.respostas[q.id]) * q.pontos,
          0,
        ) / group.reduce((n, q) => n + q.pontos, 0);
      return `<h2>${d}</h2>${group.length ? (ratio >= 0.8 ? "Já consigo" : ratio >= 0.5 ? "Estou quase" : "Preciso de treinar") : "Para rever com a professora"}<p>${activity.sugestoes[d]}</p>`;
    })
    .join("");
  show(
    `<section>${mascotHTML}<h1>Correção${state.alunos.length === 2 ? " do par" : ""} · ${activity.disciplina}</h1>${summary}<button onclick="print()">Imprimir</button> <button id="export">Guardar resultado</button></section>` +
      items
        .map((q, i) => {
          const r = state.respostas[q.id] || [];
          return `<article><h2>${i + 1}. ${q.enunciado}</h2><details><summary>Consultar pergunta e suporte</summary>${prompts(q)}${support(q)}</details><p><b>${written(q) ? "Revisão manual" : score(q, r) === 1 ? "Certo" : score(q, r) > 0 ? "Em parte" : "A rever"}</b> · Resposta dada</p><p>${Array.from({ length: parts(q) }, (_, j) => escapeText(r[j] || "—")).join(" · ")}</p>${solution(q)}</article>`;
        })
        .join(""),
  );
  document.querySelector("#export").onclick = () =>
    download(
      activity.id + "-" + state.alunos.join("-") + ".json",
      JSON.stringify(state),
      "application/json",
    );
}
try {
  state = JSON.parse(localStorage.getItem(key));
} catch {}
if (
  state &&
  Array.isArray(state.alunos) &&
  state.alunos.every(Number.isInteger)
)
  show(
    '<section class="home"><h1>Queres continuar?</h1><button onclick="state.data?finish():state.end?go(state.i):intro()">Continuar</button> <button onclick="start()">Começar de novo</button></section>',
  );
else if (params.has("atividade")) start();
else
  show(
    '<section class="home">' +
      mascotHTML +
      "<h1>Escolhe a atividade</h1>" +
      catalog
        .map(
          (a) =>
            `<p><a href="?atividade=${a.id}">${a.disciplina} · ${a.titulo}</a></p>`,
        )
        .join("") +
      "</section>",
  );
