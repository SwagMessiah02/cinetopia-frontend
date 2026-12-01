const emCartaz = [
  {
    titulo: "Duna: Parte Três",
    capa: "images/Duna_Capa.jpg",
    categoria: "Ação",
  },
  {
    titulo: "Batman: O Cavaleiro das Trevas",
    capa: "images/The_Dark_Knight.jpg",
    categoria: "Ação",
  },
  {
    titulo: "Django Livre",
    capa: "images/Capa_Django_.jpg",
    categoria: "Ação",
  },
];

const emBreve = [
  {
    titulo: "Duna: Parte Três",
    capa: "images/Duna_Capa.jpg",
    categoria: "Ação",
  },
  {
    titulo: "Django Livre",
    capa: "images/Capa_Django_.jpg",
    categoria: "Ação",
  },
];

function criarCard(filme) {
  return `
    <div class="card">
      <img class="capafilm" src="${filme.capa}" alt="Capa do filme ${filme.titulo}" />
      <h4 class="filmtitle">${filme.titulo}</h4>
    </div>
  `;
}

function mostrarFilmes(lista, idDaDiv) {
  const div = document.getElementById(idDaDiv);
  div.innerHTML = "";

  for (const filme of lista) {
    div.innerHTML += criarCard(filme);
  }
}

mostrarFilmes(emCartaz, "cards-em-cartaz");
mostrarFilmes(emBreve, "cards-em-breve");
