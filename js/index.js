const contenedor = document.getElementById("personajes");

const urlBase = "https://dragonball-api.com/api/characters";

fetch(urlBase)
  .then(res => res.json())
  .then(data => mostrarPersonajes(data.items || data))
  .catch(err => console.error("Error cargando personajes:", err));

function mostrarPersonajes(personajes) {
  contenedor.innerHTML = "";

  personajes.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p><strong>Raza:</strong> ${p.race}</p>
      <button class="ver-btn" data-id="${p.id}">Ver Detalle</button>
    `;
    contenedor.appendChild(card);
  });

  // Evento click a cada botón
  document.querySelectorAll(".ver-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      const id = e.target.dataset.id;
      window.location.href = `./html/personaje.html?id=${id}`;
    });
  });
}
