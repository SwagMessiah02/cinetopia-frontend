const emCartaz = [
  {
    titulo: "Duna: Parte Três",
    capa: "images/Duna_Capa.jpg",
    banner: "images/banners/Duna_Banner.jpg",
    categoria: "Ação",
  },
  {
    titulo: "Batman: O Cavaleiro das Trevas",
    capa: "images/The_Dark_Knight.jpg",
    banner: "images/banners/Batman_Banner.jpg",
    categoria: "Ação",
  },
  {
    titulo: "Django Livre",
    capa: "images/Capa_Django_.jpg",
    banner: "images/banners/Django_Banner.jpg",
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

// Cada card vira uma coluna do grid do Bootstrap (o tamanho vem do row-cols-* no HTML)
function criarCard(filme) {
  return `
    <div class="col-auto">
      <div class="card-filme">
        <img class="capafilm" src="${filme.capa}" alt="Capa do filme ${filme.titulo}" />
        <h3 class="filmtitle">${filme.titulo}</h3>
      </div>
    </div>
  `;
}

function mostrarFilmes(lista, idDaDiv) {
  document.getElementById(idDaDiv).innerHTML = lista.map(criarCard).join("");
}

mostrarFilmes(emCartaz, "cards-em-cartaz");
mostrarFilmes(emBreve, "cards-em-breve");
