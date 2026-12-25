function dashboard() {
  show(`<section><h1>Zona da professora</h1><p>Página pública. As soluções estão no código. Os ficheiros são tratados apenas neste dispositivo.</p>
 ${catalog.map((a, i) => `<button aria-pressed="${a === activity}" onclick="activity=catalog[${i}];dashboard()">${a.disciplina}</button>`).join(" ")}
 <h2>${activity.titulo} · ${activity.data}</h2><p>${activity.objetivos}</p>
 <form><label>Modo <select name="modo"><option>prova</option><option>treino</option></select></label>
 <label>Duração (min) <input name="minutos" type="number" min="1" required value="${activity.minutos}"></label>
 <label>Tempo extra (min) <input name="extra" type="number" min="0" value="0"></label>
 <label><input name="grande" type="checkbox" value="1"> Letra maior</label>
 <button>Gerar ligação</button> <a id="link"></a></form>
 <p><button class="primary" onclick="board(0)">Correção no painel</button></p>
 <details><summary>Soluções</summary>${activity.itens.map((q, i) => `<h3>${i + 1}. ${q.enunciado}</h3>${prompts(q)}${solution(q)}`).join("")}</details></section>
 <section><h2>Dificuldades por item</h2><label>Resultados de ${activity.disciplina} <input type="file" multiple accept=".json"></label><div id="report"></div></section>`);
  const f = app.querySelector("form");
  f.elements.modo.value = activity.modo;
  f.onsubmit = (e) => {
    e.preventDefault();
    const url = new URL("../index.html", location.href);
    url.search = new URLSearchParams(new FormData(f));
    url.searchParams.set("atividade", activity.id);
    const link = document.querySelector("#link");
    link.href = url;
    link.textContent = url;
  };
  app.querySelector("[type=file]").onchange = importResults;
}
function board(i) {
  const q = activity.itens[i];
  show(`<div class="board"><div class="row"><button onclick="dashboard()">Voltar</button> ${i + 1} / ${activity.itens.length}<button ${i ? "" : "disabled"} onclick="board(${i - 1})">Anterior</button><button ${i + 1 === activity.itens.length ? "disabled" : ""} onclick="board(${i + 1})">Próximo</button></div>
 <div class="split"><aside>${support(q)}</aside><section><h2>${q.enunciado}</h2>${prompts(q)}<button onclick="this.nextElementSibling.hidden=false;this.hidden=true">Mostrar resposta</button><div hidden>${solution(q)}</div></section></div></div>`);
}
async function importResults(e) {
  const files = [...e.target.files],
    records = [],
    report = document.querySelector("#report"),
    a = activity;
  for (const file of files) {
    try {
      const x = JSON.parse(await file.text());
      if (
        x.atividade === a.id &&
        x.data &&
        Array.isArray(x.alunos) &&
        x.respostas &&
        a.itens.every((q) => {
          const r = x.respostas[q.id] ?? [];
          return (
            Array.isArray(r) &&
            r.every((v) => v === null || typeof v === "string")
          );
        })
      )
        records.push(x.respostas);
    } catch {}
  }
  const rows = a.itens
    .map((q, i) => {
      const counts = [0, 0, 0, 0, 0];
      for (const record of records) {
        const r = record[q.id] || [],
          s = score(q, r);
        counts[
          !r.some((x) => x?.trim())
            ? 3
            : written(q)
              ? 4
              : s === 1
                ? 0
                : s
                  ? 1
                  : 2
        ]++;
      }
      return [i + 1, ...counts];
    })
    .sort((a, b) => b[2] + b[3] + b[4] - a[2] - a[3] - a[4]);
  rows.unshift([
    "Item",
    "Certas",
    "Parciais",
    "Erradas",
    "Em branco",
    "Revisão manual",
  ]);
  report.innerHTML = `<p>${records.length} resultados · ${files.length - records.length} ignorados. Primeiro aparecem os itens com mais respostas parciais, erradas ou em branco.</p><table>${rows.map((row) => "<tr>" + row.map((x) => "<td>" + x + "</td>").join("") + "</tr>").join("")}</table><button>Exportar CSV</button>`;
  report.querySelector("button").onclick = () =>
    download(
      a.id + ".csv",
      "\uFEFF" + rows.map((row) => row.join(";")).join("\r\n"),
      "text/csv;charset=utf-8",
    );
}
dashboard();
