// Tout le contenu du portfolio est ici : modifie-le librement.
export const DATA = {
  nom: "LANJANALAHATSE Aggio Kevin",
  nomComplet: "Lanjanalahatse Aggio Kevin",
  ville: "Toliara, Madagascar",
  email: "aggiokevin66@gmail.com",
  whatsapp: "261341616507",                 // format international, sans + ni espaces
  whatsappAffiche: "+261 34 16 165 07",     // texte affiché sur le site
  github: "https://github.com/aggiokevin",
  roles: ["Développeur Backend", "Développeur Full Stack", "Créateur d’API REST", "Passionné de cloud"],
  bio: "Développeur web polyvalent, à l’aise en full stack. Je conçois des API REST et des applications web adaptatives avec JavaScript, je les déploie dans le cloud et j’optimise leurs performances et leur référencement (SEO).",
  stats: [[100, "endpoints REST"], [50, "tables SQL"], [3, "plateformes cloud"], [700, "produits suivis"]],
  projets: [
    {
      titre: "Application web d’e-learning",
      periode: "Août 2025 – Mai 2026",
      type: "Full Stack",
      desc: "Stage en ligne avec IREX (Canada). Plateforme d’apprentissage complète, en ligne et accessible publiquement.",
      points: [
        "API REST backend d’environ 20 endpoints (Node.js / Express)",
        "Interface React.js et base SQL d’environ 12 tables sur Cloud SQL",
        "Déploiement sur 3 plateformes : Google Cloud, Vercel et Cloud SQL, avec Docker"
      ],
      stack: ["Node.js", "Express.js", "React.js", "MySQL", "Cloud SQL", "Docker", "Vercel"],
      liens: [
        ["Voir l’application", "https://e-learning-self-ten.vercel.app"],
        ["Code front-end", "https://github.com/aggiokevin/e_learning_front"],
        ["Code back-end", "https://github.com/aggiokevin/e_learning"]
      ]
    },
    {
      titre: "Gestion de stock pour une boutique",
      periode: "Janvier 2025 – Mai 2025",
      type: "Backend",
      desc: "Conception, développement, administration et maintenance d’une application de suivi du stock d’une boutique de Toliara.",
      points: ["Suivi d’environ 100 produits", "Gestion de la base de données en environnement local", "Tests unitaires avec PHPUnit"],
      stack: ["PHP", "Laravel", "MySQL", "Nginx / Apache", "Git", "PHPUnit"],
      liens: []
    },
    {
      titre: "Messagerie en réseau local",
      periode: "Septembre 2023 – Novembre 2024",
      type: "Réseaux",
      desc: "Stage à la DREN Atsimo Andrefana : application d’envoi de mails sur le réseau interne de la direction régionale.",
      points: ["Configuration d’un serveur DNS", "Mise à disposition de l’application pour 30 à 50 utilisateurs"],
      stack: ["Réseau local", "DNS", "Développement applicatif"],
      liens: []
    }
  ],
  competences: [
    ["Langages", ["JavaScript", "TypeScript", "PHP", "Python", "C# (.NET)", "Java"]],
    ["Frameworks et frontend", ["Node.js", "Express.js", "Laravel", "Next.js", "React.js", "Angular", "Flutter", "HTML", "CSS"]],
    ["API et données", ["API REST", "SQL", "MySQL", "PostgreSQL", "Cloud SQL", "MongoDB"]],
    ["Outils et qualité", ["Git", "GitHub", "Docker", "PHPUnit", "Google Cloud", "Vercel", "SEO"]],
    ["Systèmes et réseaux", ["TCP/IP", "DNS", "Apache", "Nginx", "OpenSSH", "SSL/TLS"]],
    ["Méthodes", ["Agile", "Scrum", "Programmation orientée objet", "Structures de données", "Responsive design"]]
  ],
  parcours: [
    ["Commercial VAD – YAS Madagascar", "Mars 2026 – présent", "Prospection door to door et souscription des clients, avec suivi des tickets dans un outil de type CRM."],
    ["Master 1 en Informatique Générale – ENI", "2026 – 2027", "École Nationale d’Informatique."],
    ["Licence en Informatique Générale – ENI", "2025 – 2026", "École Nationale d’Informatique."],
    ["DELF niveau B2", "Mai 2023", "Diplôme de langue française."]
  ],
  langues: [["Français", "B2"], ["Malagasy", "Langue maternelle"], ["Anglais", "B1"]],
  interets: ["Programmation", "Jeu vidéo", "Basketball"]
};
