function creerCarteInstrument(item, mode) {
  let affichagePrix = "";
  if (mode === "vente") {
    affichagePrix = `Achat : ${item.prixVente}`;
  } else if (mode === "location") {
    affichagePrix = `Location : ${item.prixLocation}`;
  } else {
    affichagePrix = item.prixVente ? item.prixVente : item.prixLocation;
  }

  const blocVideo = item.videoYoutubeId
    ? `<div class="video-wrapper">
         <iframe src="https://www.youtube.com/embed/${item.videoYoutubeId}" title="Démonstration ${item.titre}" allowfullscreen loading="lazy"></iframe>
       </div>`
    : "";

  const modeReservation = mode === "location" ? "Location" : item.type;
  const lienReservation = `contact.html?instrument=${encodeURIComponent(item.titre)}&mode=${encodeURIComponent(modeReservation)}`;

  return `
    <article class="card" data-categorie="${item.categorie}">
      <img src="${item.image}" alt="${item.titre} - Emile Sono" class="card-img" onerror="this.src='https://placehold.co/600x400/26221b/b08d57?text=${encodeURIComponent(item.categorie)}'">
      <div class="card-body">
        <span class="badge">${item.categorie} • ${item.etat}</span>
        <h3>${item.titre}</h3>
        <p>${item.description}</p>
        ${blocVideo}
        <div class="price-box">
          <span class="price">${affichagePrix}</span>
          <a href="${lienReservation}" class="btn btn-gold">Réserver</a>
        </div>
      </div>
    </article>
  `;
}

function afficherCatalogue(conteneurId, mode, categorieFiltre = "Tous") {
  const conteneur = document.getElementById(conteneurId);
  if (!conteneur) return;

  let liste = CATALOGUE;

  if (mode === "vedette") {
    liste = liste.filter(i => i.vedette);
  } else if (mode === "vente") {
    liste = liste.filter(i => i.type.includes("Vente"));
  } else if (mode === "location") {
    liste = liste.filter(i => i.type.includes("Location"));
  }

  if (categorieFiltre !== "Tous") {
    liste = liste.filter(i => i.categorie === categorieFiltre);
  }

  conteneur.innerHTML = liste.length
    ? liste.map(item => creerCarteInstrument(item, mode)).join("")
    : "<p>Aucun instrument disponible dans cette catégorie pour le moment.</p>";
}

function initialiserFiltres(conteneurId, mode) {
  const boutons = document.querySelectorAll(".filter-btn");
  boutons.forEach(btn => {
    btn.addEventListener("click", () => {
      boutons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      afficherCatalogue(conteneurId, mode, btn.dataset.cat);
    });
  });
}
