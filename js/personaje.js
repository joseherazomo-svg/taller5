const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const urlBase = "https://dragonball-api.com/api/characters/";

const divPersonaje = document.getElementById("personaje");
const divTransformaciones = document.getElementById("transformaciones");
const divPlaneta = document.getElementById("planeta");

if (!id) {
  divPersonaje.innerHTML = "<p>ID no especificado.</p>";
} else {
  cargarPersonaje(id);
}

async function cargarPersonaje(id) {
  try {
    divPersonaje.innerHTML = "Cargando personaje...";
    const res = await fetch(`${urlBase}${id}`);
    const data = await res.json();

    mostrarPersonaje(data);
    mostrarPlaneta(data.originPlanet);
    mostrarTransformaciones(data.transformations);
  } catch (error) {
    console.error("Error:", error);
    divPersonaje.innerHTML = "<p>Error al cargar el personaje.</p>";
  }
}

function mostrarPersonaje(p) {
  divPersonaje.innerHTML = `
    <h2>${p.name}</h2>
    <img src="${p.image}" alt="${p.name}">
    <p><strong>Raza:</strong> ${p.race}</p>
    <p><strong>Ki base:</strong> ${p.ki}</p>
    <p><strong>Ki máximo:</strong> ${p.maxKi}</p>
    <p><strong>Descripción:</strong> ${p.description}</p>
  `;
}

function mostrarPlaneta(planeta) {
  if (!planeta) {
    divPlaneta.innerHTML = "<p>Sin planeta de origen.</p>";
    return;
  }

  divPlaneta.innerHTML = `
    <h3>Planeta de Origen</h3>
    <p>${planeta.name}</p>
    <img src="${planeta.image}" alt="${planeta.name}">
  `;
}

function mostrarTransformaciones(lista) {
  divTransformaciones.innerHTML = "";

  if (!lista || lista.length === 0) {
    divTransformaciones.innerHTML = "<p>Este personaje no tiene transformaciones registradas.</p>";
    return;
  }

  lista.forEach(t => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${t.image}" alt="${t.name}">
      <h3>${t.name}</h3>
      <p><strong>Ki:</strong> ${t.ki}</p>
    `;
    divTransformaciones.appendChild(card);
  });
}
