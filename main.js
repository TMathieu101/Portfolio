(function () {
  "use strict";

  const COMPETENCES = [
    { icone: "fa-solid fa-code", titre: "HTML / CSS", niveau: 90 },
    { icone: "fa-brands fa-js", titre: "JavaScript", niveau: 60 },
    { icone: "fa-brands fa-python", titre: "Python", niveau: 10 },
    { icone: "fa-solid fa-database", titre: "SQL / Bases de données", niveau: 60 },
    { icone: "fa-solid fa-microchip", titre: "C / C++", niveau: 50 },
    { icone: "fa-solid fa-robot", titre: "Programmation procédurale / POO avancée", niveau: 60 },
    { icone: "fa-solid fa-palette", titre: "UI / UX Design", niveau: 30 },
    { icone: "fa-solid fa-toolbox", titre: "Git / Outils dev", niveau: 60 }
  ];

  const PROJETS = [
    {
      categorie: "web",
      libelleCategorie: "Web",
      titre: "Plateforme de notes étudiants",
      description: "Application web permettant de saisir, suivre et visualiser ses notes par matière avec graphiques de progression.",
      etiquettes: ["JavaScript", "HTML/CSS", "Chart.js"]
    },
    {
      categorie: "mobile",
      libelleCategorie: "Mobile",
      titre: "Application de gestion de tâches",
      description: "Application mobile pour organiser ses tâches quotidiennes avec rappels, catégories et synchronisation locale.",
      etiquettes: ["React Native", "SQLite", "Notifications"]
    },
    {
      categorie: "data",
      libelleCategorie: "Data / IA",
      titre: "Analyse de sentiments de tweets",
      description: "Mini-projet de NLP classant la polarité de tweets en français à l'aide d'un modèle bayésien.",
      etiquettes: ["Python", "scikit-learn", "NLP"]
    },
    {
      categorie: "web",
      libelleCategorie: "Web",
      titre: "Site e-commerce de démonstration",
      description: "Boutique en ligne fictive avec panier, fiches produits et page de paiement simulée.",
      etiquettes: ["JavaScript", "Bootstrap", "LocalStorage"]
    },
    {
      categorie: "data",
      libelleCategorie: "Data / IA",
      titre: "Visualisation de données COVID",
      description: "Tableau de bord interactif présentant l'évolution des cas avec graphiques et filtres par pays.",
      etiquettes: ["Python", "Pandas", "Plotly"]
    },
    {
      categorie: "web",
      libelleCategorie: "Web",
      titre: "Jeu du morpion en ligne",
      description: "Petit jeu de morpion jouable à deux joueurs avec mode contre ordinateur et niveaux de difficulté.",
      etiquettes: ["JavaScript", "Canvas", "IA minimax"]
    }
  ];

  const FORMATIONS = [
    { date: "2024 — 2027", titre: "Licence Informatique", organisme: "Université Claude Bernard — Lyon 1", description: "Algorithmique, programmation, bases de données, systèmes et réseaux." },
    { date: "2023 — 2024", titre: "Année préparatoire", organisme: "Lycée La Martinière Duchère", description: "Mise à niveau en mathématiques et informatique avant l'entrée en licence." },
    { date: "2021 — 2023", titre: "Baccalauréat Scientifique", organisme: "Lycée Edmond Rostand", description: "Spécialité Mathématiques & NSI (Numérique et Sciences Informatiques), mention Bien." }
  ];

  const EXPERIENCES = [
    { date: "Été 2025", titre: "Stage développeur web", organisme: "LyonTech Studio", description: "Intégration de pages adaptatives et création d'une API REST pour un client local." },
    { date: "2024 — 2025", titre: "Tuteur bénévole", organisme: "Association Code&Co", description: "Aide aux devoirs en programmation pour des lycéens découvrant l'informatique." },
    { date: "Mars 2025", titre: "Hackathon 24h", organisme: "Nuit de l'Info — Lyon", description: "Équipe de 4, réalisation d'une application web de sensibilisation au tri sélectif (3e prix)." }
  ];

  function trouverElement(id) {
    return document.getElementById(id);
  }

  function creerElement(balise, classes) {
    const element = document.createElement(balise);
    if (classes) {
      element.className = classes;
    }
    return element;
  }

  function afficherCompetences() {
    const grille = trouverElement("skillsGrid");
    if (!grille) return;

    COMPETENCES.forEach((competence) => {
      const colonne = creerElement("div", "col-12 col-sm-6 col-lg-3");
      const carte = creerElement("div", "skill-card");

      carte.innerHTML =
        `<span class="skill-icon ${competence.icone}"></span>` +
        `<h4>${competence.titre}</h4>` +
        `<div class="skill-bar"><div class="skill-bar-fill" data-level="${competence.niveau}"></div></div>` +
        `<span class="skill-percent">${competence.niveau}%</span>`;

      colonne.appendChild(carte);
      grille.appendChild(colonne);
    });
  }

  function afficherProjets() {
    const grille = trouverElement("projectsGrid");
    if (!grille) return;

    PROJETS.forEach((projet) => {
      const colonne = creerElement("div", "col-12 col-md-6 col-lg-4 project-item");
      colonne.setAttribute("data-cat", projet.categorie);

      const etiquettes = projet.etiquettes
        .map((etiquette) => `<span class="project-tag">${etiquette}</span>`)
        .join("");

      colonne.innerHTML =
        `<article class="project-card">` +
          `<div class="project-thumb">` +
            `<span class="project-cat">${projet.libelleCategorie}</span>` +
            `<span class="project-placeholder fa-solid fa-code"></span>` +
          `</div>` +
          `<div class="project-body">` +
            `<h4>${projet.titre}</h4>` +
            `<p>${projet.description}</p>` +
            `<div class="project-tags">${etiquettes}</div>` +
            `<div class="project-links">` +
              `<a href="#"><span class="fa-solid fa-eye"></span>Démo</a>` +
              `<a href="#"><span class="fa-solid fa-code"></span>Code</a>` +
            `</div>` +
          `</div>` +
        `</article>`;

      grille.appendChild(colonne);
    });
  }

  function afficherParcours(idConteneur, elements) {
    const conteneur = trouverElement(idConteneur);
    if (!conteneur) return;

    elements.forEach((element) => {
      const ligne = creerElement("div", "timeline-item");
      ligne.innerHTML =
        `<div class="timeline-date">${element.date}</div>` +
        `<h4>${element.titre}</h4>` +
        `<span class="org">${element.organisme}</span>` +
        `<p>${element.description}</p>`;

      conteneur.appendChild(ligne);
    });
  }

  function configurerFiltres() {
    const boutons = document.querySelectorAll(".btn-filter");
    const projets = document.querySelectorAll(".project-item");

    boutons.forEach((bouton) => {
      bouton.addEventListener("click", () => {
        const filtre = bouton.getAttribute("data-filter");

        boutons.forEach((autreBouton) => autreBouton.classList.remove("active"));
        bouton.classList.add("active");

        projets.forEach((projet) => {
          const categorie = projet.getAttribute("data-cat");
          const afficher = filtre === "all" || categorie === filtre;
          projet.classList.toggle("hide", !afficher);
        });
      });
    });
  }

  function configurerBarreNavigation() {
    const navigation = trouverElement("navbar");
    if (!navigation) return;

    const mettreAJourNavigation = () => {
      navigation.classList.toggle("scrolled", window.scrollY > 60);
    };

    mettreAJourNavigation();
    window.addEventListener("scroll", mettreAJourNavigation, { passive: true });
  }

  function remplirBarresDeCompetences() {
    document.querySelectorAll(".skill-bar-fill").forEach((barre) => {
      const niveau = barre.getAttribute("data-level");
      barre.style.width = `${niveau}%`;
    });
  }

  function configurerAnimationsApparition() {
    const elements = document.querySelectorAll("[data-reveal]");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("in"));
      remplirBarresDeCompetences();
      return;
    }

    const observateurApparition = new IntersectionObserver((entrees, observateur) => {
      entrees.forEach((entree) => {
        if (entree.isIntersecting) {
          entree.target.classList.add("in");
          observateur.unobserve(entree.target);
        }
      });
    }, { threshold: 0.12 });

    elements.forEach((element) => observateurApparition.observe(element));

    const sectionCompetences = trouverElement("competences");
    if (!sectionCompetences) return;

    const observateurCompetences = new IntersectionObserver((entrees, observateur) => {
      entrees.forEach((entree) => {
        if (entree.isIntersecting) {
          remplirBarresDeCompetences();
          observateur.disconnect();
        }
      });
    }, { threshold: 0.2 });

    observateurCompetences.observe(sectionCompetences);
  }

  function configurerFormulaire() {
    const formulaire = trouverElement("contactForm");
    if (!formulaire) return;

    const retour = trouverElement("formFeedback");

    function afficherRetour(type, message) {
      retour.textContent = message;
      retour.className = `form-feedback ${type}`;
      retour.hidden = false;
    }

    formulaire.addEventListener("submit", (evenement) => {
      evenement.preventDefault();
      retour.hidden = true;
      retour.className = "form-feedback";

      const nom = trouverElement("name").value.trim();
      const email = trouverElement("email").value.trim();
      const sujet = trouverElement("subject").value.trim();
      const message = trouverElement("message").value.trim();

      if (!nom || !email || !sujet || !message) {
        afficherRetour("error", "Veuillez remplir tous les champs du formulaire.");
        return;
      }

      const adresseValide = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!adresseValide) {
        afficherRetour("error", "L'adresse email saisie ne semble pas valide.");
        return;
      }

      afficherRetour("success", `Merci ${nom} ! Votre message a bien été pris en compte. Je vous répondrai bientôt.`);
      formulaire.reset();
    });
  }

  function configurerBoutonCv() {
    const bouton = trouverElement("cvBtn");
    if (!bouton) return;

    bouton.addEventListener("click", (evenement) => {
      evenement.preventDefault();
      alert("CV fictif — disponible sur demande. (Données de démonstration)");
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    afficherCompetences();
    afficherProjets();
    afficherParcours("timelineEdu", FORMATIONS);
    afficherParcours("timelineExp", EXPERIENCES);
    configurerFiltres();
    configurerBarreNavigation();
    configurerAnimationsApparition();
    configurerFormulaire();
    configurerBoutonCv();

    const annee = trouverElement("year");
    if (annee) {
      annee.textContent = new Date().getFullYear();
    }
  });
})();
