// Este é o arquivo que você muda no dia a dia.
// Use somente informações que podem ficar públicas.

const PAINEL = {
  titulo: "Mural do Grupo",
  subtitulo: "Avisos e compromissos",
  enderecoPlanilha: "https://script.google.com/macros/s/AKfycbyssk6b0W95I5rYTLkeRGwoFK-6KawvnJ4XjIPnTZ6W90fz8VirKdpSbTfVGqwbPU94/exec",

  avisos: [
    {
      titulo: "Reunião de planejamento",
      texto: "Preparação das ações do mês.",
      categoria: "Reunião",
      prioridade: "alta",
      data: "2026-12-12",
      hora: "15:00",
      local: "Sala 5",
      responsavel: "Coordenação",
      link: "",
      textoLink: "",
      validoAte: "2026-12-31"
    },
    {
      titulo: "Ensaio",
      texto: "Preparação para a celebração de domingo.",
      categoria: "Ensaio",
      prioridade: "normal",
      data: "2026-12-09",
      hora: "19:30",
      local: "Igreja Matriz",
      responsavel: "Ministério de Música",
      link: "",
      textoLink: "",
      validoAte: "2026-12-31"
    },
    {
      titulo: "Aviso sem prazo",
      texto: "Este aviso aparece sempre, porque está sem data.",
      categoria: "Geral",
      prioridade: "baixa",
      data: "",
      hora: "",
      local: "",
      responsavel: "",
      link: "",
      textoLink: "",
      validoAte: ""
    }
  ]
};
