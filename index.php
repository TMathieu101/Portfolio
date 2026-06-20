<!DOCTYPE html>
<html lang="fr">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Portfolio - Développeur Data Analyst</title>
  <link rel="stylesheet" href="bootstrap/css/bootstrap.min.css">
  <link rel="stylesheet" href="fontawesome/css/all.min.css">
  <link rel="stylesheet" href="inc/style.css">
</head>

<body>
  <header class="navbar navbar-expand-lg navbar-dark navbar-custom fixed-top">
    <div class="container-fluid justify-content-center">
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse justify-content-center" id="navbarNav">
        <ul class="navbar-nav gap-2">
          <li class="nav-item"><a class="nav-link active" href="#home">Accueil</a></li>
          <li class="nav-item"><a class="nav-link" href="#about">À propos</a></li>
          <li class="nav-item"><a class="nav-link" href="#skills">Compétences</a></li>
          <li class="nav-item"><a class="nav-link" href="#projects">Projets</a></li>
          <li class="nav-item"><a class="nav-link" href="#contact">Contact</a></li>
        </ul>
      </div>
    </div>
  </header>

  <main class="container py-5" style="padding-top: 6rem;">
    <section id="home" class="hero">
      <div class="hero-card text-white">
        <span class="badge badge-soft mb-3">Étudiant & Data Analyst</span>
        <h1 class="hero-title">Développeur full-stack avec une approche analytique.</h1>
        <p class="hero-subtitle">Je conçois des expériences web modernes et des pipelines de données robustes pour transformer les idées en décisions actionnables.</p>
        <div class="d-flex flex-wrap align-items-center gap-3">
          <a class="btn btn-outline-light btn-lg" href="#projects">Voir mes projets</a>
          <a class="btn btn-outline-secondary btn-lg" href="#contact">Me contacter</a>
        </div>
      </div>
    </section>

    <section id="about" class="mt-5 section-card p-4">
      <div class="row align-items-center gy-4">
        <div class="col-lg-7">
          <h2 class="section-title">À propos de moi</h2>
          <p class="section-text">Je suis étudiant en informatique passionné par le développement web, l'analyse de données et la visualisation. J'aime créer des interfaces claires et des solutions de données qui parlent aux équipes produit et aux décideurs.</p>
          <p class="section-text">Mes projets allient code propre, pipelines automatisés et tableaux de bord puissants. Je travaille avec Python, JavaScript, SQL et des frameworks modernes pour faire vivre les données et rendre les interfaces intuitives.</p>
        </div>
        <div class="col-lg-5">
          <div class="contact-card">
            <h3 class="h5 text-white mb-3">Profil rapide</h3>
            <ul class="list-unstyled mb-0">
              <li class="mb-2"><i class="fa-solid fa-graduation-cap me-2 text-warning"></i>Étudiant en Data & Développement</li>
              <li class="mb-2"><i class="fa-solid fa-code me-2 text-warning"></i>Développement web, API, automatisation</li>
              <li class="mb-2"><i class="fa-solid fa-chart-line me-2 text-warning"></i>Analyse de données et visualisation</li>
              <li class="mb-2"><i class="fa-solid fa-lightbulb me-2 text-warning"></i>Approche pratique orientée produit</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section id="skills" class="mt-5">
      <div class="section-title mb-4">
        <h2>Compétences</h2>
      </div>
      <div class="row gy-3 text-center">
        <div class="col-md-4">
          <div class="skill-badge">Python / Pandas / NumPy</div>
        </div>
        <div class="col-md-4">
          <div class="skill-badge">SQL / PostgreSQL / ETL</div>
        </div>
        <div class="col-md-4">
          <div class="skill-badge">JavaScript / React / HTML & CSS</div>
        </div>
        <div class="col-md-4">
          <div class="skill-badge">Bootstrap / Responsive design</div>
        </div>
        <div class="col-md-4">
          <div class="skill-badge">Data Viz / Power BI / Tableau</div>
        </div>
        <div class="col-md-4">
          <div class="skill-badge">Git / CI-CD / collaboration</div>
        </div>
      </div>
    </section>

    <section id="projects" class="mt-5">
      <div class="section-title mb-4">
        <h2>Projets récents</h2>
      </div>
      <div class="row g-4">
        <div class="col-md-4">
          <article class="project-card h-100">
            <span class="badge badge-soft mb-3">Web App</span>
            <h3>Dashboard analytique</h3>
            <p class="section-text">Tableau de bord interactif pour visualiser les indicateurs de performance et explorer les tendances business en temps réel.</p>
            <p class="mb-0"><strong>Technologies :</strong> React, D3.js, API REST</p>
          </article>
        </div>
        <div class="col-md-4">
          <article class="project-card h-100">
            <span class="badge badge-soft mb-3">Pipeline de données</span>
            <h3>Automatisation ETL</h3>
            <p class="section-text">Pipeline de collecte, transformation et chargement de données, avec validation des résultats et reporting automatique.</p>
            <p class="mb-0"><strong>Technologies :</strong> Python, SQL, Airflow</p>
          </article>
        </div>
        <div class="col-md-4">
          <article class="project-card h-100">
            <span class="badge badge-soft mb-3">Portfolio</span>
            <h3>Site portfolio sombre</h3>
            <p class="section-text">Interface sobre et moderne pour présenter un profil de développeur et analyste, pensée pour une lecture agréable sur fond sombre.</p>
            <p class="mb-0"><strong>Technologies :</strong> Bootstrap, FontAwesome, CSS personnalisé</p>
          </article>
        </div>
      </div>
    </section>

    <section id="contact" class="mt-5 section-card p-4">
      <div class="row gy-4 align-items-center">
        <div class="col-lg-7">
          <h2 class="section-title">Contact</h2>
          <p class="section-text">Je suis disponible pour des projets en développement web, des missions de data analyse ou des collaborations académiques. Envoyez-moi un message pour échanger sur vos besoins.</p>
          <div class="mt-4">
            <p class="mb-2"><i class="fa-solid fa-envelope me-2 text-warning"></i><a href="mailto:contact@monsite.com">contact@monsite.com</a></p>
            <p class="mb-2"><i class="fa-solid fa-phone me-2 text-warning"></i>+33 6 12 34 56 78</p>
          </div>
        </div>
        <div class="col-lg-5">
          <div class="contact-card text-center">
            <h3 class="h5 text-white mb-3">Réseaux</h3>
            <div class="social-links d-flex justify-content-center">
              <a href="#" aria-label="GitHub"><i class="fab fa-github"></i></a>
              <a href="#" aria-label="LinkedIn"><i class="fab fa-linkedin"></i></a>
              <a href="#" aria-label="Twitter"><i class="fab fa-twitter"></i></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer>
    <div class="container">
      <p class="mb-0">© 2026 Portfolio développeur / étudiant / data analyst</p>
    </div>
  </footer>

  <script src="bootstrap/js/bootstrap.bundle.min.js"></script>
</body>

</html>