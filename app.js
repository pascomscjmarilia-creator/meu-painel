// Monta a tela a partir do que está em dados.js.

let categoriaEscolhida = "Todos";
const pesosPrioridade = { alta: 0, normal: 1, baixa: 2 };

function hoje() {
  const d = new Date();
  const mes = String(d.getMonth() + 1).padStart(2, "0");
  const dia = String(d.getDate()).padStart(2, "0");
  return d.getFullYear() + "-" + mes + "-" + dia;
}

function dataBR(texto) {
  return texto ? texto.split("-").reverse().join("/") : "";
}

function criar(tag, texto) {
  const elemento = document.createElement(tag);
  elemento.textContent = texto;
  return elemento;
}

// Aviso com data vencida não aparece.
function avisosValidos() {
  return PAINEL.avisos.filter(a => !a.validoAte || a.validoAte >= hoje());
}

function prioridadeDo(aviso) {
  return pesosPrioridade[aviso.prioridade] === undefined
    ? "normal"
    : aviso.prioridade;
}

function ordenarAvisos(avisos) {
  return [...avisos].sort((a, b) => {
    const diferencaPrioridade =
      pesosPrioridade[prioridadeDo(a)] - pesosPrioridade[prioridadeDo(b)];

    if (diferencaPrioridade) return diferencaPrioridade;

    return (a.data || "9999-12-31")
      .localeCompare(b.data || "9999-12-31");
  });
}

function textoPesquisavel(aviso) {
  return [
    aviso.titulo,
    aviso.texto,
    aviso.categoria,
    aviso.local,
    aviso.responsavel
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function mostrarResumo() {
  const avisos = avisosValidos();
  const urgentes = avisos.filter(a => prioridadeDo(a) === "alta").length;
  const proximos = avisos.filter(a => a.data && a.data >= hoje()).length;

  const resumo = document.getElementById("resumo");
  resumo.textContent = "";

  [
    ["Avisos ativos", avisos.length],
    ["Prioridade alta", urgentes],
    ["Próximos compromissos", proximos]
  ].forEach(([rotulo, valor]) => {
    const item = document.createElement("div");
    item.appendChild(criar("strong", valor));
    item.appendChild(criar("span", rotulo));
    resumo.appendChild(item);
  });
}

function mostrarFiltros() {
  const filtros = document.getElementById("filtros");
  filtros.textContent = "";

  const categorias = [
    "Todos",
    ...new Set(avisosValidos().map(a => a.categoria))
  ];

  categorias.forEach(nome => {
    const botao = criar("button", nome);

    if (nome === categoriaEscolhida) {
      botao.className = "ativo";
    }

    botao.onclick = () => {
      categoriaEscolhida = nome;
      mostrarFiltros();
      mostrarAvisos();
    };

    filtros.appendChild(botao);
  });
}

function mostrarAvisos() {
  const procurado = document.getElementById("busca").value.toLowerCase();
  const lista = document.getElementById("lista");

  lista.textContent = "";

  const encontrados = ordenarAvisos(
    avisosValidos().filter(a =>
      (categoriaEscolhida === "Todos" || a.categoria === categoriaEscolhida) &&
      textoPesquisavel(a).includes(procurado)
    )
  );

  encontrados.forEach(a => {
    const cartao = document.createElement("article");
    const prioridade = prioridadeDo(a);

    cartao.className = "prioridade-" + prioridade;

    const etiqueta = criar(
      "span",
      prioridade === "alta"
        ? "Prioridade alta"
        : prioridade === "baixa"
          ? "Informativo"
          : "Aviso"
    );

    etiqueta.className = "etiqueta etiqueta-" + prioridade;

    cartao.appendChild(etiqueta);
    cartao.appendChild(criar("h2", a.titulo));
    cartao.appendChild(criar("p", a.texto));

    const detalhes = [];

    if (a.data) {
      detalhes.push(
        "Data: " + dataBR(a.data) + (a.hora ? " às " + a.hora : "")
      );
    }

    if (a.local) detalhes.push("Local: " + a.local);
    if (a.responsavel) detalhes.push("Responsável: " + a.responsavel);
    if (a.validoAte) detalhes.push("Válido até " + dataBR(a.validoAte));

    cartao.appendChild(
      criar("small", [a.categoria, ...detalhes].join(" · "))
    );

    if (a.link) {
      const acao = document.createElement("a");

      acao.href = a.link;
      acao.target = "_blank";
      acao.rel = "noopener noreferrer";
      acao.className = "acao";
      acao.textContent = a.textoLink || "Ver mais";

      cartao.appendChild(acao);
    }

    lista.appendChild(cartao);
  });

  document.getElementById("contagem").textContent =
    encontrados.length === 1
      ? "1 aviso"
      : encontrados.length + " avisos";
}

document.title = PAINEL.titulo;
document.getElementById("titulo").textContent = PAINEL.titulo;
document.getElementById("subtitulo").textContent = PAINEL.subtitulo;
document.getElementById("busca").oninput = mostrarAvisos;

mostrarFiltros();
mostrarAvisos();
mostrarResumo();

// Busca os avisos na planilha (pelo Apps Script).
async function carregarDaPlanilha() {
  const contagem = document.getElementById("contagem");

  document.getElementById("lista").textContent = "";
  contagem.textContent = "Carregando a planilha...";

  try {
    const resposta = await fetch(PAINEL.enderecoPlanilha);
    const dados = await resposta.json();

    if (!Array.isArray(dados.avisos)) {
      throw new Error("A planilha não retornou uma lista de avisos.");
    }

    PAINEL.avisos = dados.avisos;

    mostrarFiltros();
    mostrarAvisos();
    mostrarResumo();
  } catch (erro) {
    mostrarAvisos();
    mostrarResumo();

    contagem.textContent +=
      " · sem acesso à planilha (mostrando os exemplos)";
  }
}

// Sem endereço em dados.js, o painel funciona como antes.
if (PAINEL.enderecoPlanilha) {
  carregarDaPlanilha();
}
