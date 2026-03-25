const destacadas = document.getElementById("destacadas");
const contenedor = document.getElementById("contenedor");
const btn = document.getElementById("btnCargar");

let peliculas = [];
let visibles = 6;

fetch("https://ghibliapi.vercel.app/films")
    .then(res => res.json())
    .then(data => {
        peliculas = data;

        mostrarDestacadas();
        mostrarPeliculas();
    })
    .catch(error => console.error("Error:", error));

function mostrarDestacadas() {
    destacadas.innerHTML = "";

    peliculas.slice(0, 3).forEach(p => {
        destacadas.innerHTML += `
            <div class="card destacada">
                <img src="${p.image}" alt="${p.title}">
                <div class="overlay">
                    <h3>${p.title}</h3>
                </div>
            </div>
        `;
    });
}

function mostrarPeliculas() {
    contenedor.innerHTML = "";

    peliculas.slice(3, visibles + 3).forEach(p => {
        contenedor.innerHTML += `
            <div class="card">
                <img src="${p.image}" alt="${p.title}">
                <div class="info">
                    <h4>${p.title}</h4>
                    <p><b>Director:</b> ${p.director}</p>
                    <p><b>Año:</b> ${p.release_date}</p>
                    <p><b>Puntuación:</b> ${p.rt_score}</p>
                </div>
            </div>
        `;
    });
}

btn.addEventListener("click", () => {
    visibles += 6;
    mostrarPeliculas();
});