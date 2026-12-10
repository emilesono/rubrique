// =========================================================================
// CATALOGUE EMILE SONO — MODIFIEZ UNIQUEMENT CE FICHIER POUR GÉRER VOS PRODUITS
// =========================================================================

const INFOS_SITE = {
  adresse: "14 Rue de la Musique, Paris",
  telephone: "+33 1 23 45 67 89",
  email: "contact@emilesono.fr",
  horaires: "Mardi au Samedi, 10h00 - 19h00"
};

const CATALOGUE = [
  {
    id: 1,
    titre: "Guitare Électrique Fender Stratocaster Player",
    categorie: "Guitares", // "Guitares", "Saxophones" ou "Amplificateurs"
    type: "Vente",          // "Vente", "Location" ou "Vente & Location"
    prixVente: "790 €",
    prixLocation: "",
    etat: "Neuf",
    vedette: true,          // true = affiché sur l'accueil
    image: "images/guitare-strat.jpg",
    videoYoutubeId: "",     // Collez ici le code YouTube (ex: "dQw4w9WgXcQ") ou laissez ""
    description: "Corps en aulne, manche érable profil Modern C, trois micros simple bobinage Alnico 5."
  },
  {
    id: 2,
    titre: "Guitare Acoustique Taylor 214ce",
    categorie: "Guitares",
    type: "Vente & Location",
    prixVente: "1 090 €",
    prixLocation: "55 € / mois",
    etat: "Neuf",
    vedette: true,
    image: "images/guitare-taylor.jpg",
    videoYoutubeId: "",
    description: "Table en épicéa de Sitka massif, pan coupé vénitien et préampli ES2 fidèle."
  },
  {
    id: 3,
    titre: "Saxophone Alto Yamaha YAS-280",
    categorie: "Saxophones",
    type: "Vente & Location",
    prixVente: "1 150 €",
    prixLocation: "49 € / mois",
    etat: "Neuf",
    vedette: true,
    image: "images/sax-yamaha.jpg",
    videoYoutubeId: "",
    description: "Justesse remarquable, ergonomie pensée pour le confort de jeu et finition vernie dorée."
  },
  {
    id: 4,
    titre: "Saxophone Ténor Selmer Axos",
    categorie: "Saxophones",
    type: "Vente",
    prixVente: "3 450 €",
    prixLocation: "",
    etat: "Neuf",
    vedette: false,
    image: "images/sax-selmer.jpg",
    videoYoutubeId: "",
    description: "Fabrication française, timbre chaleureux et grande souplesse d'émission."
  },
  {
    id: 5,
    titre: "Amplificateur Marshall DSL40CR (40W Tout Lampes)",
    categorie: "Amplificateurs",
    type: "Vente & Location",
    prixVente: "749 €",
    prixLocation: "39 € / mois",
    etat: "Neuf",
    vedette: true,
    image: "images/ampli-marshall.jpg",
    videoYoutubeId: "",
    description: "Combo 40 watts tout lampes, haut-parleur Celestion V-Type 12 pouces, 2 canaux."
  },
  {
    id: 6,
    titre: "Amplificateur Fender Blues Junior IV",
    categorie: "Amplificateurs",
    type: "Location",
    prixVente: "",
    prixLocation: "35 € / mois",
    etat: "Excellent état",
    vedette: false,
    image: "images/ampli-fender.jpg",
    videoYoutubeId: "",
    description: "Combo 15W à lampes compact, idéal pour répétitions, studio et petites scènes."
  }
];
