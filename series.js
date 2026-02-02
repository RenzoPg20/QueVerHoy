
const API_KEY = "b8748579541926e9e1c46c4fc32d6e47"; // Reemplaza con tu propia API KEY
const moodGenres = {
  feliz: 35,
  triste: 18,
  motivado: 28,
  nostalgico: 10749
};

let currentPage = 1;
let currentParams = {};

document.getElementById("quizForm").addEventListener("submit", function (e) {
  e.preventDefault();
  currentPage = 1;

  const mood = document.getElementById("mood").value;
  const tipo = document.getElementById("tipo").value;
  const idioma = document.getElementById("idioma").value;
  const compania = document.getElementById("compania").value;
  const genreId = moodGenres[mood];

  currentParams = { tipo, idioma, genreId, compania };
  cargarPeliculas();
});

document.getElementById("prevPage").addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    cargarPeliculas();
  }
});

document.getElementById("nextPage").addEventListener("click", () => {
  currentPage++;
  cargarPeliculas();
});

function cargarPeliculas() {
  const { tipo, idioma, genreId, compania } = currentParams;
  let certificationFilter = "";

  // Si está con familia, solo se permite clasificación PG-13 o menor
  if (compania === "familia") {
    certificationFilter = "&certification.lte=PG-13&certification_country=US";
  }

  const API_URL = `https://api.themoviedb.org/3/discover/${tipo}?api_key=${API_KEY}&with_genres=${genreId}&language=${idioma}&sort_by=popularity.desc&page=${currentPage}${certificationFilter}`;

  fetch(API_URL)
    .then(res => res.json())
    .then(data => {
      const resultado = document.getElementById("resultado");
      resultado.innerHTML = "";

      if (data.results.length > 0) {
        data.results.forEach(item => {
          const title = tipo === "movie" ? item.title : item.name;
          resultado.innerHTML += `
            <h3>${title}</h3>
            <p>${item.overview || 'Sin descripción disponible.'}</p>
            <a class="a1" style="text-decoration: none;" href="https://www.youtube.com/results?search_query=${encodeURIComponent(title)} tráiler" target="_blank">Ver tráiler </a>
            
            <hr>
          `;
        });
        document.getElementById("paginaActual").textContent = currentPage;
        
      } else {
        resultado.innerHTML = "<p>No se encontraron resultados.</p>";
      }
    })
    .catch(error => {
      console.error("Error al obtener datos:", error);
    });
}

