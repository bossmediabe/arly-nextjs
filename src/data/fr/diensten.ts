import type { DienstenCategory, DienstItem } from "../types";

export const dienstenUi = {
  home: "Accueil",
  servicesCrumb: "Services",
  pageTitle: "Nos Services",
  pageIntro: "Du gros œuvre à la finition : découvrez nos neuf catégories principales et les services spécialisés qui s’y rattachent. Cliquez sur un service pour en savoir plus, ou consultez une catégorie complète.",
  viewCategory: "Voir la catégorie",
  viewDetails: "Voir les détails",
  backToServices: "Retour à tous les services",
  backToCategory: "Retour à",
  requestQuote: "Demander un devis",
  readMore: "Lire la suite →",
  allServices: "Tous les services →",
  relatedServices: "Autres services de cette catégorie",
};

export const projectsUi = {
  "title": "Nos Projets",
  "crumb": "Projets",
  "badge": "AVANT & APRÈS",
  "heading": "La différence que fait une rénovation",
  "intro": "Nous avons réalisé des dizaines de projets de rénovation. Vous trouverez ci-dessous un aperçu de nos travaux récents, avec à chaque fois la situation avant et après notre intervention.",
  "before": "AVANT",
  "after": "APRÈS",
  "labels": [
    "Salon",
    "Cuisine",
    "Salle de bain",
    "Escalier"
  ]
};

export const categories: DienstenCategory[] = [
  {
    id: "uMEeGf09s",
    number: 1,
    slug: "algemene-bouw-en-totaalrenovatie",
    title: `Construction générale et rénovation totale`,
    intro: `D'une rénovation complète de la maison à une intervention ciblée : nous accompagnons votre projet du premier entretien à la réception des travaux.`,
  },
  {
    id: "hAN_8AHsK",
    number: 2,
    slug: "ruwbouw-en-structurele-werken",
    title: `Gros œuvre et travaux structurels`,
    intro: `La base technique de tout projet de construction ou de rénovation, de la démolition aux adaptations structurelles.`,
  },
  {
    id: "IdDKJGNhr",
    number: 3,
    slug: "dak-gevel-en-isolatiewerken",
    title: `Toiture, façade et isolation`,
    intro: `Protégez et isolez votre maison grâce à des travaux de toiture, de façade et d'étanchéité parfaitement coordonnés.`,
  },
  {
    id: "vukFiRLgK",
    number: 4,
    slug: "binnenafwerking",
    title: `Finitions intérieures`,
    intro: `La finition qui donne à votre intérieur sa forme, sa couleur et son caractère définitifs.`,
  },
  {
    id: "J7e39lpVT",
    number: 5,
    slug: "elektriciteit-verlichting-en-zonne-energie",
    title: `Électricité, éclairage et énergie solaire`,
    intro: `Installations électriques, éclairage et panneaux solaires, adaptés à votre maison et à votre consommation.`,
  },
  {
    id: "TZzo8p72k",
    number: 6,
    slug: "sanitair-verwarming-warmtepompen-en-ventilatie",
    title: `Sanitaire, chauffage, pompes à chaleur et ventilation`,
    intro: `Eau, chaleur et air : les techniques qui déterminent le confort de votre maison.`,
  },
  {
    id: "y8bctIpzh",
    number: 7,
    slug: "badkamer-en-keukenrenovatie",
    title: `Rénovation de salle de bains et de cuisine`,
    intro: `Les deux pièces les plus sollicitées de votre maison, de l'agencement aux moindres détails de finition.`,
  },
  {
    id: "ihEKnbyjU",
    number: 8,
    slug: "buitenwerken-en-afwatering",
    title: `Aménagements extérieurs et évacuation des eaux`,
    intro: `Terrasses, allées et une évacuation des eaux bien pensée qui protègent votre extérieur et votre maison.`,
  },
  {
    id: "g7wJeNM0e",
    number: 9,
    slug: "projectcoordinatie",
    title: `Coordination de projet`,
    intro: `La planification, le suivi et la communication qui rendent votre rénovation claire et prévisible.`,
  }
];

export const services: DienstItem[] = [
  {
    id: "vT20ai6aX",
    slug: "totaalrenovatie-van-woningen",
    categorySlug: "algemene-bouw-en-totaalrenovatie",
    title: `Rénovation totale de logements`,
    shortDescription: `Une rénovation totale regroupe différents travaux de construction et de finition en un seul projet. Nous commençons par un entretien sur vos souhaits, l'état actuel du logement et la manière dont vous souhaitez utiliser les espaces. Nous identifions ensuite les travaux nécessaires, des travaux préparatoires et du gros œuvre aux techniques et aux finitions intérieures. En discutant de l'ordre des travaux à l'avance, les choix relatifs à l'agencement, aux raccordements et aux matériaux peuvent être intégrés à temps dans la planification.`,
    body: [
      [{ text: `Une rénovation totale regroupe différents travaux de construction et de finition en un seul projet. Nous commençons par un entretien sur vos souhaits, l'état actuel du logement et la manière dont vous souhaitez utiliser les espaces. Nous identifions ensuite les travaux nécessaires, des travaux préparatoires et du gros œuvre aux techniques et aux finitions intérieures. En discutant de l'ordre des travaux à l'avance, les choix relatifs à l'agencement, aux raccordements et aux matériaux peuvent être intégrés à temps dans la planification.` }]
    ],
  },
  {
    id: "i5Iv_6wjb",
    slug: "gedeeltelijke-renovaties",
    categorySlug: "algemene-bouw-en-totaalrenovatie",
    title: `Rénovations partielles`,
    shortDescription: `Vous ne souhaitez pas rénover toute la maison, mais seulement une pièce ou une partie du bâtiment ? Pour une rénovation ciblée aussi, nous examinons ensemble ce qui est nécessaire. Il peut s'agir par exemple d'une salle de bains, d'une cuisine, d'un grenier, d'une façade ou d'une partie des finitions intérieures. Nous discutons de la situation existante, de l'agencement souhaité et du raccordement aux espaces environnants. Vous avez ainsi une idée claire, à l'avance, des travaux qui s'inscrivent dans votre projet.`,
    body: [
      [{ text: `Vous ne souhaitez pas rénover toute la maison, mais seulement une pièce ou une partie du bâtiment ? Pour une rénovation ciblée aussi, nous examinons ensemble ce qui est nécessaire. Il peut s'agir par exemple d'une salle de bains, d'une cuisine, d'un grenier, d'une façade ou d'une partie des finitions intérieures. Nous discutons de la situation existante, de l'agencement souhaité et du raccordement aux espaces environnants. Vous avez ainsi une idée claire, à l'avance, des travaux qui s'inscrivent dans votre projet.` }]
    ],
  },
  {
    id: "ZmeHxd9Vs",
    slug: "renovatie-van-appartementen-en-gebouwen",
    categorySlug: "algemene-bouw-en-totaalrenovatie",
    title: `Rénovation d'appartements et de bâtiments`,
    shortDescription: `Lors de la rénovation d'un appartement ou d'un bâtiment, la fonction des espaces et la construction existante jouent toutes deux un rôle. Nous examinons les parties à rénover et tenons compte des éléments communs ou existants susceptibles d'être affectés par les travaux. L'approche est adaptée aux plans du projet, à l'accès au chantier et à la finition souhaitée. Les différents travaux peuvent ainsi être préparés et planifiés de manière claire.`,
    body: [
      [{ text: `Lors de la rénovation d'un appartement ou d'un bâtiment, la fonction des espaces et la construction existante jouent toutes deux un rôle. Nous examinons les parties à rénover et tenons compte des éléments communs ou existants susceptibles d'être affectés par les travaux. L'approche est adaptée aux plans du projet, à l'accès au chantier et à la finition souhaitée. Les différents travaux peuvent ainsi être préparés et planifiés de manière claire.` }]
    ],
  },
  {
    id: "YKnFAq7dw",
    slug: "verbouwingen-en-herindeling",
    categorySlug: "algemene-bouw-en-totaalrenovatie",
    title: `Transformations et réagencement`,
    shortDescription: `Un agencement différent peut permettre à un logement de mieux correspondre à votre quotidien. Nous discutons des espaces que vous souhaitez agrandir, relier ou utiliser différemment, et examinons les travaux préparatoires associés. Nous tenons également compte des raccordements pour l'électricité, le sanitaire, le chauffage et l'éclairage. Pour les modifications touchant des éléments porteurs, l'exécution est alignée sur les plans et l'avis des experts en stabilité concernés.`,
    body: [
      [{ text: `Un agencement différent peut permettre à un logement de mieux correspondre à votre quotidien. Nous discutons des espaces que vous souhaitez agrandir, relier ou utiliser différemment, et examinons les travaux préparatoires associés. Nous tenons également compte des raccordements pour l'électricité, le sanitaire, le chauffage et l'éclairage. Pour les modifications touchant des éléments porteurs, l'exécution est alignée sur les plans et l'avis des experts en stabilité concernés.` }]
    ],
  },
  {
    id: "T7bOJ8uY3",
    slug: "voorbereiding-en-planning-van-renovatiewerken",
    categorySlug: "algemene-bouw-en-totaalrenovatie",
    title: `Préparation et planification des travaux de rénovation`,
    shortDescription: `Une bonne préparation aide à faire des choix clairs pendant la rénovation. Nous discutons des matériaux et de la finition souhaités, des conditions pratiques sur le chantier et de l'ordre des travaux. Nous examinons également quels travaux dépendent d'étapes précédentes, comme les installations avant la fermeture des murs ou les finitions après les travaux préparatoires. Vous savez ainsi quelles décisions sont nécessaires et comment le projet se poursuivra.`,
    body: [
      [{ text: `Une bonne préparation aide à faire des choix clairs pendant la rénovation. Nous discutons des matériaux et de la finition souhaités, des conditions pratiques sur le chantier et de l'ordre des travaux. Nous examinons également quels travaux dépendent d'étapes précédentes, comme les installations avant la fermeture des murs ou les finitions après les travaux préparatoires. Vous savez ainsi quelles décisions sont nécessaires et comment le projet se poursuivra.` }]
    ],
  },
  {
    id: "uy8oZVebf",
    slug: "afbraak-en-voorbereidende-werken",
    categorySlug: "ruwbouw-en-structurele-werken",
    title: `Démolition et travaux préparatoires`,
    shortDescription: `Avant d'entamer de nouveaux travaux de construction ou de rénovation, certains éléments existants doivent parfois être retirés. Nous discutons à l'avance de ce qui sera démoli, des parties conservées et de la manière dont l'espace sera préparé pour la phase suivante. Nous tenons compte des conduites existantes, des passages et des surfaces nécessitant une protection pendant les travaux. Une préparation soignée facilite l'enchaînement avec le gros œuvre, les techniques et les finitions qui suivent.`,
    body: [
      [{ text: `Avant d'entamer de nouveaux travaux de construction ou de rénovation, certains éléments existants doivent parfois être retirés. Nous discutons à l'avance de ce qui sera démoli, des parties conservées et de la manière dont l'espace sera préparé pour la phase suivante. Nous tenons compte des conduites existantes, des passages et des surfaces nécessitant une protection pendant les travaux. Une préparation soignée facilite l'enchaînement avec le gros œuvre, les techniques et les finitions qui suivent.` }]
    ],
  },
  {
    id: "w8SE9a4DX",
    slug: "metselwerken",
    categorySlug: "ruwbouw-en-structurele-werken",
    title: `Travaux de maçonnerie`,
    shortDescription: `Des travaux de maçonnerie peuvent être nécessaires pour de nouveaux murs intérieurs, des réparations ou des modifications d'agencement. Nous examinons les plans et la structure existante et alignons l'exécution sur les ouvertures, les raccordements et la finition qui suivra. La maçonnerie s'articule ainsi correctement avec les phases de construction suivantes. L'ampleur exacte et le choix des matériaux sont discutés au préalable en fonction du projet.`,
    body: [
      [{ text: `Des travaux de maçonnerie peuvent être nécessaires pour de nouveaux murs intérieurs, des réparations ou des modifications d'agencement. Nous examinons les plans et la structure existante et alignons l'exécution sur les ouvertures, les raccordements et la finition qui suivra. La maçonnerie s'articule ainsi correctement avec les phases de construction suivantes. L'ampleur exacte et le choix des matériaux sont discutés au préalable en fonction du projet.` }]
    ],
  },
  {
    id: "AnByNh8Xk",
    slug: "binnenmuren-en-openingen",
    categorySlug: "ruwbouw-en-structurele-werken",
    title: `Murs intérieurs et ouvertures`,
    shortDescription: `Déplacer, rénover ou créer une nouvelle ouverture dans un mur intérieur peut modifier l'agencement d'un logement. Nous discutons des passages souhaités et du raccordement aux sols, plafonds et murs adjacents. Nous tenons également compte des conduites et installations présentes. Lorsque l'intervention peut toucher un élément porteur, l'approche est alignée sur les plans et l'évaluation nécessaire par l'expert concerné.`,
    body: [
      [{ text: `Déplacer, rénover ou créer une nouvelle ouverture dans un mur intérieur peut modifier l'agencement d'un logement. Nous discutons des passages souhaités et du raccordement aux sols, plafonds et murs adjacents. Nous tenons également compte des conduites et installations présentes. Lorsque l'intervention peut toucher un élément porteur, l'approche est alignée sur les plans et l'évaluation nécessaire par l'expert concerné.` }]
    ],
  },
  {
    id: "npO8Hpx4N",
    slug: "vloer-en-betonwerken",
    categorySlug: "ruwbouw-en-structurele-werken",
    title: `Travaux de sol et de béton`,
    shortDescription: `Les travaux de sol et de béton constituent souvent la base de la construction ou de la finition ultérieure. Nous discutons du support existant, de la structure souhaitée et du raccordement aux éléments de construction adjacents. Nous tenons également compte des conduites ou autres équipements à intégrer dans ou sous le sol. La préparation et l'exécution sont alignées sur les plans afin que les travaux suivants puissent démarrer sur une base adaptée.`,
    body: [
      [{ text: `Les travaux de sol et de béton constituent souvent la base de la construction ou de la finition ultérieure. Nous discutons du support existant, de la structure souhaitée et du raccordement aux éléments de construction adjacents. Nous tenons également compte des conduites ou autres équipements à intégrer dans ou sous le sol. La préparation et l'exécution sont alignées sur les plans afin que les travaux suivants puissent démarrer sur une base adaptée.` }]
    ],
  },
  {
    id: "G3BJj7Bip",
    slug: "structurele-aanpassingen",
    categorySlug: "ruwbouw-en-structurele-werken",
    title: `Adaptations structurelles`,
    shortDescription: `Une préparation technique claire est importante pour les adaptations structurelles. C'est le cas, par exemple, des modifications apportées aux murs porteurs, aux structures de plancher ou à d'autres éléments qui influencent la stabilité du bâtiment. Nous alignons l'exécution sur les plans et, lorsque le projet l'exige, sur l'avis d'un architecte ou d'un bureau d'études. Cela permet de savoir à l'avance quelle préparation est requise et quels travaux relèvent de la mission.`,
    body: [
      [{ text: `Une préparation technique claire est importante pour les adaptations structurelles. C'est le cas, par exemple, des modifications apportées aux murs porteurs, aux structures de plancher ou à d'autres éléments qui influencent la stabilité du bâtiment. Nous alignons l'exécution sur les plans et, lorsque le projet l'exige, sur l'avis d'un architecte ou d'un bureau d'études. Cela permet de savoir à l'avance quelle préparation est requise et quels travaux relèvent de la mission.` }]
    ],
  },
  {
    id: "y7wHK6RmD",
    slug: "ondersteunings-en-verstevigingswerken",
    categorySlug: "ruwbouw-en-structurele-werken",
    title: `Travaux d'étaiement et de renforcement`,
    shortDescription: `Certaines rénovations nécessitent un étaiement temporaire ou un renforcement local d'éléments structurels existants. L'approche appropriée dépend de l'état du bâtiment et de la nature des travaux prévus. Nous en discutons sur la base des informations du projet et alignons l'exécution avec les experts en stabilité concernés. Les étapes préparatoires et structurelles peuvent ainsi être soigneusement intégrées à la planification.`,
    body: [
      [{ text: `Certaines rénovations nécessitent un étaiement temporaire ou un renforcement local d'éléments structurels existants. L'approche appropriée dépend de l'état du bâtiment et de la nature des travaux prévus. Nous en discutons sur la base des informations du projet et alignons l'exécution avec les experts en stabilité concernés. Les étapes préparatoires et structurelles peuvent ainsi être soigneusement intégrées à la planification.` }]
    ],
  },
  {
    id: "FWDErDkNt",
    slug: "dakrenovatie",
    categorySlug: "dak-gevel-en-isolatiewerken",
    title: `Rénovation de toiture`,
    shortDescription: `Une rénovation de toiture commence par une bonne compréhension de la structure existante et du renouvellement souhaité. Nous discutons des travaux de toiture nécessaires et tenons compte des raccordements autour des cheminées, fenêtres de toit, gouttières et façades. Lorsque l'isolation ou des panneaux solaires sont également prévus, nous alignons l'ordre des travaux en conséquence. La toiture et les éléments raccordés sont ainsi considérés comme un ensemble, et vous savez à l'avance quels travaux sont inclus dans le projet.`,
    body: [
      [{ text: `Une rénovation de toiture commence par une bonne compréhension de la structure existante et du renouvellement souhaité. Nous discutons des travaux de toiture nécessaires et tenons compte des raccordements autour des cheminées, fenêtres de toit, gouttières et façades. Lorsque l'isolation ou des panneaux solaires sont également prévus, nous alignons l'ordre des travaux en conséquence. La toiture et les éléments raccordés sont ainsi considérés comme un ensemble, et vous savez à l'avance quels travaux sont inclus dans le projet.` }]
    ],
  },
  {
    id: "FiE_vhjrf",
    slug: "dakisolatie",
    categorySlug: "dak-gevel-en-isolatiewerken",
    title: `Isolation de toiture`,
    shortDescription: `L'isolation de toiture peut s'inscrire dans une rénovation plus large ou dans une amélioration ciblée du logement. Nous examinons la structure existante de la toiture et discutons des travaux d'isolation qui s'inscrivent dans la mission. Une attention particulière est également nécessaire pour les raccordements, la finition et la ventilation de la structure. L'exécution adaptée dépend du type de toiture et de l'état existant ; c'est pourquoi le choix des matériaux et la composition sont discutés au préalable.`,
    body: [
      [{ text: `L'isolation de toiture peut s'inscrire dans une rénovation plus large ou dans une amélioration ciblée du logement. Nous examinons la structure existante de la toiture et discutons des travaux d'isolation qui s'inscrivent dans la mission. Une attention particulière est également nécessaire pour les raccordements, la finition et la ventilation de la structure. L'exécution adaptée dépend du type de toiture et de l'état existant ; c'est pourquoi le choix des matériaux et la composition sont discutés au préalable.` }]
    ],
  },
  {
    id: "vbNbzQmNu",
    slug: "gevelrenovatie",
    categorySlug: "dak-gevel-en-isolatiewerken",
    title: `Rénovation de façade`,
    shortDescription: `Une rénovation de façade peut renouveler l'apparence d'un bâtiment et réparer ou finir les éléments de façade existants. Nous examinons la façade actuelle et discutons de l'aspect souhaité et des travaux correspondants. Les fenêtres, portes, seuils et autres raccordements sont intégrés à la préparation. La finition de façade choisie s'accorde ainsi avec le logement et les éléments de construction environnants.`,
    body: [
      [{ text: `Une rénovation de façade peut renouveler l'apparence d'un bâtiment et réparer ou finir les éléments de façade existants. Nous examinons la façade actuelle et discutons de l'aspect souhaité et des travaux correspondants. Les fenêtres, portes, seuils et autres raccordements sont intégrés à la préparation. La finition de façade choisie s'accorde ainsi avec le logement et les éléments de construction environnants.` }]
    ],
  },
  {
    id: "Nqq3v7Wdz",
    slug: "gevelisolatie",
    categorySlug: "dak-gevel-en-isolatiewerken",
    title: `Isolation de façade`,
    shortDescription: `Pour l'isolation de façade, nous examinons d'abord la façade existante, la structure disponible et la finition souhaitée. Nous discutons de la manière dont l'isolation se raccorde aux fenêtres, portes, rive de toit et éventuel soubassement. Un raccordement continu entre les éléments de construction mérite une attention particulière afin de limiter les ruptures dans la couche isolante. La solution adaptée dépend du logement, de l'espace disponible et de la finition de façade choisie.`,
    body: [
      [{ text: `Pour l'isolation de façade, nous examinons d'abord la façade existante, la structure disponible et la finition souhaitée. Nous discutons de la manière dont l'isolation se raccorde aux fenêtres, portes, rive de toit et éventuel soubassement. Un raccordement continu entre les éléments de construction mérite une attention particulière afin de limiter les ruptures dans la couche isolante. La solution adaptée dépend du logement, de l'espace disponible et de la finition de façade choisie.` }]
    ],
  },
  {
    id: "ubiVXBNq4",
    slug: "waterdichting-en-dakdetails",
    categorySlug: "dak-gevel-en-isolatiewerken",
    title: `Étanchéité et détails de toiture`,
    shortDescription: `L'étanchéité exige une attention particulière aux endroits où différents éléments de construction se rejoignent. Nous examinons notamment les rives de toit, les traversées, les raccordements et les transitions vers les façades ou les fenêtres. Nous discutons ensuite des travaux préparatoires et de finition nécessaires. En intégrant ces détails au projet, les matériaux choisis et l'exécution peuvent être parfaitement alignés.`,
    body: [
      [{ text: `L'étanchéité exige une attention particulière aux endroits où différents éléments de construction se rejoignent. Nous examinons notamment les rives de toit, les traversées, les raccordements et les transitions vers les façades ou les fenêtres. Nous discutons ensuite des travaux préparatoires et de finition nécessaires. En intégrant ces détails au projet, les matériaux choisis et l'exécution peuvent être parfaitement alignés.` }]
    ],
  },
  {
    id: "K3QN7ZYGV",
    slug: "dakramen-en-aansluitingen",
    categorySlug: "dak-gevel-en-isolatiewerken",
    title: `Fenêtres de toit et raccordements`,
    shortDescription: `Lors de la pose ou du remplacement de fenêtres de toit, l'ouverture dans la toiture et le raccordement à la structure comptent tout autant. Nous discutons de la position souhaitée, de la finition intérieure et extérieure, et du lien avec d'éventuels travaux d'isolation. L'exécution est alignée sur le type de toiture et la structure existante. La pose des fenêtres et la finition environnante peuvent ainsi être planifiées comme un élément cohérent de la rénovation.`,
    body: [
      [{ text: `Lors de la pose ou du remplacement de fenêtres de toit, l'ouverture dans la toiture et le raccordement à la structure comptent tout autant. Nous discutons de la position souhaitée, de la finition intérieure et extérieure, et du lien avec d'éventuels travaux d'isolation. L'exécution est alignée sur le type de toiture et la structure existante. La pose des fenêtres et la finition environnante peuvent ainsi être planifiées comme un élément cohérent de la rénovation.` }]
    ],
  },
  {
    id: "mMZTRw1Zc",
    slug: "binnenwanden-en-gyproc",
    categorySlug: "binnenafwerking",
    title: `Cloisons intérieures et plaques de plâtre`,
    shortDescription: `Les cloisons intérieures en plaques de plâtre permettent de réagencer des espaces ou de finir proprement des murs existants. Nous discutons de l'agencement souhaité, des passages et des raccordements avec des techniques telles que l'électricité et la ventilation. Le degré de finition est également convenu à l'avance, afin que la cloison soit prête pour l'étape suivante, comme le plâtrage ou la peinture. La composition est choisie en fonction de l'espace et des accords du projet.`,
    body: [
      [{ text: `Les cloisons intérieures en plaques de plâtre permettent de réagencer des espaces ou de finir proprement des murs existants. Nous discutons de l'agencement souhaité, des passages et des raccordements avec des techniques telles que l'électricité et la ventilation. Le degré de finition est également convenu à l'avance, afin que la cloison soit prête pour l'étape suivante, comme le plâtrage ou la peinture. La composition est choisie en fonction de l'espace et des accords du projet.` }]
    ],
  },
  {
    id: "YebbqoDTE",
    slug: "plafonds-en-verlaagde-plafonds",
    categorySlug: "binnenafwerking",
    title: `Plafonds et faux plafonds`,
    shortDescription: `Un plafond rénové ou abaissé peut intégrer des conduites et des éléments techniques tout en offrant une finition soignée. Nous discutons de la hauteur souhaitée, de l'emplacement des points lumineux et du raccordement aux murs et aux installations existantes. Pour l'exécution, nous examinons la préparation nécessaire et la façon dont le plafond se raccorde au reste de l'espace. Technique et finition sont ainsi alignées en temps utile.`,
    body: [
      [{ text: `Un plafond rénové ou abaissé peut intégrer des conduites et des éléments techniques tout en offrant une finition soignée. Nous discutons de la hauteur souhaitée, de l'emplacement des points lumineux et du raccordement aux murs et aux installations existantes. Pour l'exécution, nous examinons la préparation nécessaire et la façon dont le plafond se raccorde au reste de l'espace. Technique et finition sont ainsi alignées en temps utile.` }]
    ],
  },
  {
    id: "e6KKLHOuj",
    slug: "pleisterwerken",
    categorySlug: "binnenafwerking",
    title: `Travaux de plâtrage`,
    shortDescription: `Le plâtrage offre une base régulière pour la finition ultérieure des murs et plafonds. Nous examinons le support et discutons du traitement préparatoire nécessaire avant l'application du plâtre. Une attention est également portée à la transition vers les angles, fenêtres, portes et autres matériaux. Une préparation adaptée permet à la finition de bien s'articuler avec la phase suivante, comme la peinture ou le carrelage.`,
    body: [
      [{ text: `Le plâtrage offre une base régulière pour la finition ultérieure des murs et plafonds. Nous examinons le support et discutons du traitement préparatoire nécessaire avant l'application du plâtre. Une attention est également portée à la transition vers les angles, fenêtres, portes et autres matériaux. Une préparation adaptée permet à la finition de bien s'articuler avec la phase suivante, comme la peinture ou le carrelage.` }]
    ],
  },
  {
    id: "uiqihPp1P",
    slug: "schilderwerken",
    categorySlug: "binnenafwerking",
    title: `Travaux de peinture`,
    shortDescription: `La peinture donne à un espace sa couleur et son aspect définitifs. Nous discutons au préalable des couleurs et de la finition souhaitées et examinons l'état du support. Si nécessaire, les surfaces sont préparées afin que la peinture puisse être appliquée proprement. La planification est alignée sur les travaux de plâtrage, de revêtement de sol et autres, afin que les différentes tâches ne se gênent pas inutilement.`,
    body: [
      [{ text: `La peinture donne à un espace sa couleur et son aspect définitifs. Nous discutons au préalable des couleurs et de la finition souhaitées et examinons l'état du support. Si nécessaire, les surfaces sont préparées afin que la peinture puisse être appliquée proprement. La planification est alignée sur les travaux de plâtrage, de revêtement de sol et autres, afin que les différentes tâches ne se gênent pas inutilement.` }]
    ],
  },
  {
    id: "Em_eduhVJ",
    slug: "vloerbekleding-en-tegelwerken",
    categorySlug: "binnenafwerking",
    title: `Revêtements de sol et carrelage`,
    shortDescription: `Le choix du revêtement de sol dépend de l'espace, de son usage et de l'aspect souhaité. Nous discutons du support, de la transition vers les espaces adjacents et du raccordement aux portes et plinthes. Pour le carrelage, nous examinons également le calepinage et les joints en fonction de l'espace. Une bonne préparation et un choix clair des matériaux aident la finition du sol à s'harmoniser avec l'intérieur.`,
    body: [
      [{ text: `Le choix du revêtement de sol dépend de l'espace, de son usage et de l'aspect souhaité. Nous discutons du support, de la transition vers les espaces adjacents et du raccordement aux portes et plinthes. Pour le carrelage, nous examinons également le calepinage et les joints en fonction de l'espace. Une bonne préparation et un choix clair des matériaux aident la finition du sol à s'harmoniser avec l'intérieur.` }]
    ],
  },
  {
    id: "fmRsrtZdW",
    slug: "deuren-en-binnenschrijnwerk",
    categorySlug: "binnenafwerking",
    title: `Portes et menuiseries intérieures`,
    shortDescription: `Les portes intérieures et autres menuiseries intérieures contribuent à la finition et à l'usage pratique d'un espace. Nous discutons des types de portes souhaités, du sens d'ouverture, des dimensions et de la finition, dans la mesure où ceux-ci relèvent de la mission. Le raccordement au sol, au mur et à l'encadrement est également pris en compte. En fixant ces choix à temps, les portes et menuiseries peuvent être correctement planifiées parmi les autres travaux de finition.`,
    body: [
      [{ text: `Les portes intérieures et autres menuiseries intérieures contribuent à la finition et à l'usage pratique d'un espace. Nous discutons des types de portes souhaités, du sens d'ouverture, des dimensions et de la finition, dans la mesure où ceux-ci relèvent de la mission. Le raccordement au sol, au mur et à l'encadrement est également pris en compte. En fixant ces choix à temps, les portes et menuiseries peuvent être correctement planifiées parmi les autres travaux de finition.` }]
    ],
  },
  {
    id: "WITifwtxR",
    slug: "elektrische-installaties-bij-renovatie",
    categorySlug: "elektriciteit-verlichting-en-zonne-energie",
    title: `Installations électriques lors d'une rénovation`,
    shortDescription: `Lors d'une rénovation, nous examinons d'abord l'installation électrique existante et le nouvel agencement des espaces. Nous discutons de l'emplacement souhaité des points de raccordement, interrupteurs et autres équipements. Les travaux électriques sont alignés sur la planification des murs, plafonds, cuisine, salle de bains et autres installations techniques. Pour les choix techniques et l'exécution, une coordination a lieu si nécessaire avec les spécialistes concernés.`,
    body: [
      [{ text: `Lors d'une rénovation, nous examinons d'abord l'installation électrique existante et le nouvel agencement des espaces. Nous discutons de l'emplacement souhaité des points de raccordement, interrupteurs et autres équipements. Les travaux électriques sont alignés sur la planification des murs, plafonds, cuisine, salle de bains et autres installations techniques. Pour les choix techniques et l'exécution, une coordination a lieu si nécessaire avec les spécialistes concernés.` }]
    ],
  },
  {
    id: "azPHt63XH",
    slug: "stopcontacten-schakelaars-en-aansluitpunten",
    categorySlug: "elektriciteit-verlichting-en-zonne-energie",
    title: `Prises, interrupteurs et points de raccordement`,
    shortDescription: `L'emplacement des prises et interrupteurs contribue au caractère pratique d'un espace au quotidien. Avec vous, nous déterminons l'emplacement des appareils, zones de travail et points lumineux. Nous tenons compte du mobilier, de l'agencement de la cuisine et de l'usage de l'espace. En discutant des points de raccordement tôt dans la planification de la rénovation, ils peuvent être intégrés avant la fermeture des murs et des finitions.`,
    body: [
      [{ text: `L'emplacement des prises et interrupteurs contribue au caractère pratique d'un espace au quotidien. Avec vous, nous déterminons l'emplacement des appareils, zones de travail et points lumineux. Nous tenons compte du mobilier, de l'agencement de la cuisine et de l'usage de l'espace. En discutant des points de raccordement tôt dans la planification de la rénovation, ils peuvent être intégrés avant la fermeture des murs et des finitions.` }]
    ],
  },
  {
    id: "Fj31XE6np",
    slug: "binnen-en-buitenverlichting",
    categorySlug: "elektriciteit-verlichting-en-zonne-energie",
    title: `Éclairage intérieur et extérieur`,
    shortDescription: `L'éclairage peut soutenir un espace sur le plan fonctionnel tout en créant l'ambiance souhaitée. Nous discutons de la fonction de chaque zone, des points lumineux souhaités et de l'emplacement des commandes. Pour l'éclairage extérieur, nous examinons également l'emplacement et le raccordement à l'espace extérieur. Les choix concrets sont alignés sur l'intérieur, l'installation électrique et les autres travaux du projet.`,
    body: [
      [{ text: `L'éclairage peut soutenir un espace sur le plan fonctionnel tout en créant l'ambiance souhaitée. Nous discutons de la fonction de chaque zone, des points lumineux souhaités et de l'emplacement des commandes. Pour l'éclairage extérieur, nous examinons également l'emplacement et le raccordement à l'espace extérieur. Les choix concrets sont alignés sur l'intérieur, l'installation électrique et les autres travaux du projet.` }]
    ],
  },
  {
    id: "yl_zsL001",
    slug: "zonnepanelen-en-omvormers",
    categorySlug: "elektriciteit-verlichting-en-zonne-energie",
    title: `Panneaux solaires et onduleurs`,
    shortDescription: `Un système photovoltaïque doit être adapté à la toiture et à l'installation électrique du bâtiment. Nous discutons de l'espace de toiture disponible, de l'état existant et de l'emplacement de l'onduleur. Le choix et le dimensionnement de l'installation sont évalués techniquement sur la base du projet. Nous alignons ensuite les travaux de pose et de raccordement convenus avec les spécialistes concernés.`,
    body: [
      [{ text: `Un système photovoltaïque doit être adapté à la toiture et à l'installation électrique du bâtiment. Nous discutons de l'espace de toiture disponible, de l'état existant et de l'emplacement de l'onduleur. Le choix et le dimensionnement de l'installation sont évalués techniquement sur la base du projet. Nous alignons ensuite les travaux de pose et de raccordement convenus avec les spécialistes concernés.` }]
    ],
  },
  {
    id: "Ugu5CV7hi",
    slug: "elektrische-aansluiting-van-zonnepanelen",
    categorySlug: "elektriciteit-verlichting-en-zonne-energie",
    title: `Raccordement électrique des panneaux solaires`,
    shortDescription: `Pour le raccordement des panneaux solaires, nous examinons comment le système se relie à l'installation électrique existante. Nous discutons des adaptations préparatoires éventuellement nécessaires et alignons les travaux avec le spécialiste concerné. Nous examinons également à l'avance quel contrôle ou quelle documentation de projet accompagne la réception. Cela permet de savoir clairement comment le raccordement est suivi dans le cadre de la mission complète.`,
    body: [
      [{ text: `Pour le raccordement des panneaux solaires, nous examinons comment le système se relie à l'installation électrique existante. Nous discutons des adaptations préparatoires éventuellement nécessaires et alignons les travaux avec le spécialiste concerné. Nous examinons également à l'avance quel contrôle ou quelle documentation de projet accompagne la réception. Cela permet de savoir clairement comment le raccordement est suivi dans le cadre de la mission complète.` }]
    ],
  },
  {
    id: "yPsSLrSRR",
    slug: "zonnepanelen-combineren-met-een-warmtepomp",
    categorySlug: "elektriciteit-verlichting-en-zonne-energie",
    title: `Combiner panneaux solaires et pompe à chaleur`,
    shortDescription: `Panneaux solaires et pompe à chaleur peuvent faire partie ensemble d'un projet de rénovation ou énergétique. Nous discutons des deux installations en même temps, afin que la planification, les raccordements électriques et les travaux de chauffage puissent être alignés. La configuration technique dépend du bâtiment, des appareils choisis et de l'évaluation des spécialistes concernés. Les choix importants sont ainsi intégrés au projet en temps utile.`,
    body: [
      [{ text: `Panneaux solaires et pompe à chaleur peuvent faire partie ensemble d'un projet de rénovation ou énergétique. Nous discutons des deux installations en même temps, afin que la planification, les raccordements électriques et les travaux de chauffage puissent être alignés. La configuration technique dépend du bâtiment, des appareils choisis et de l'évaluation des spécialistes concernés. Les choix importants sont ainsi intégrés au projet en temps utile.` }]
    ],
  },
  {
    id: "QiwjjSmTe",
    slug: "waterleidingen-en-sanitaire-installaties",
    categorySlug: "sanitair-verwarming-warmtepompen-en-ventilatie",
    title: `Canalisations d'eau et installations sanitaires`,
    shortDescription: `Les canalisations d'eau et installations sanitaires sont alignées sur l'agencement et l'usage de l'espace. Nous discutons de l'emplacement des appareils, robinets et points de raccordement et examinons comment les canalisations se raccordent à l'installation existante. Pour une rénovation de salle de bains ou de cuisine, nous alignons ces travaux sur le mobilier, le carrelage et les autres finitions. Les préparatifs techniques peuvent ainsi être planifiés au bon moment.`,
    body: [
      [{ text: `Les canalisations d'eau et installations sanitaires sont alignées sur l'agencement et l'usage de l'espace. Nous discutons de l'emplacement des appareils, robinets et points de raccordement et examinons comment les canalisations se raccordent à l'installation existante. Pour une rénovation de salle de bains ou de cuisine, nous alignons ces travaux sur le mobilier, le carrelage et les autres finitions. Les préparatifs techniques peuvent ainsi être planifiés au bon moment.` }]
    ],
  },
  {
    id: "XGCDf97Tu",
    slug: "afvoerleidingen-en-riolering",
    categorySlug: "sanitair-verwarming-warmtepompen-en-ventilatie",
    title: `Conduites d'évacuation et égouttage`,
    shortDescription: `Une bonne évacuation commence par un agencement clair des appareils et des conduites. Nous examinons la situation existante et discutons des adaptations nécessaires pour la salle de bains, la cuisine ou l'autre espace prévu. Le raccordement à l'évacuation existante est également intégré à la préparation. L'exécution concrète dépend de l'état sur place et des exigences du projet ; un contrôle ou une réception éventuels sont convenus au préalable, le cas échéant.`,
    body: [
      [{ text: `Une bonne évacuation commence par un agencement clair des appareils et des conduites. Nous examinons la situation existante et discutons des adaptations nécessaires pour la salle de bains, la cuisine ou l'autre espace prévu. Le raccordement à l'évacuation existante est également intégré à la préparation. L'exécution concrète dépend de l'état sur place et des exigences du projet ; un contrôle ou une réception éventuels sont convenus au préalable, le cas échéant.` }]
    ],
  },
  {
    id: "TV8Est6FT",
    slug: "verwarmingsinstallaties",
    categorySlug: "sanitair-verwarming-warmtepompen-en-ventilatie",
    title: `Installations de chauffage`,
    shortDescription: `Pour les adaptations à une installation de chauffage, nous examinons le système existant et la manière dont le bâtiment est chauffé. Nous discutons des éléments à conserver, à renouveler ou à examiner davantage. Le lien avec les radiateurs, le chauffage par le sol et l'installation électrique est également abordé. Les travaux retenus sont alignés avec les spécialistes concernés et les autres travaux de rénovation.`,
    body: [
      [{ text: `Pour les adaptations à une installation de chauffage, nous examinons le système existant et la manière dont le bâtiment est chauffé. Nous discutons des éléments à conserver, à renouveler ou à examiner davantage. Le lien avec les radiateurs, le chauffage par le sol et l'installation électrique est également abordé. Les travaux retenus sont alignés avec les spécialistes concernés et les autres travaux de rénovation.` }]
    ],
  },
  {
    id: "AbYN2S5Q9",
    slug: "warmtepompen",
    categorySlug: "sanitair-verwarming-warmtepompen-en-ventilatie",
    title: `Pompes à chaleur`,
    shortDescription: `Une pompe à chaleur doit être adaptée aux besoins en chaleur, à l'isolation et au système de chauffage existant du bâtiment. Nous discutons de l'installation actuelle et des travaux de rénovation prévus, et identifions les raccordements nécessaires. Un spécialiste évalue quelle solution convient techniquement au logement. Les travaux d'installation et de finition convenus sont ensuite intégrés à la planification du projet.`,
    body: [
      [{ text: `Une pompe à chaleur doit être adaptée aux besoins en chaleur, à l'isolation et au système de chauffage existant du bâtiment. Nous discutons de l'installation actuelle et des travaux de rénovation prévus, et identifions les raccordements nécessaires. Un spécialiste évalue quelle solution convient techniquement au logement. Les travaux d'installation et de finition convenus sont ensuite intégrés à la planification du projet.` }]
    ],
  },
  {
    id: "UjqDYllZi",
    slug: "vloerverwarming-en-radiatoren",
    categorySlug: "sanitair-verwarming-warmtepompen-en-ventilatie",
    title: `Chauffage par le sol et radiateurs`,
    shortDescription: `Le chauffage par le sol et les radiateurs constituent le système d'émission de chaleur d'un logement et doivent correspondre à l'installation de chauffage choisie. Nous examinons ce qui existe déjà et discutons des adaptations nécessaires dans le cadre de la rénovation. Pour le chauffage par le sol, la composition du sol compte également ; pour les radiateurs, l'emplacement et le raccordement jouent un rôle. Les choix appropriés sont alignés sur le logement et l'évaluation technique.`,
    body: [
      [{ text: `Le chauffage par le sol et les radiateurs constituent le système d'émission de chaleur d'un logement et doivent correspondre à l'installation de chauffage choisie. Nous examinons ce qui existe déjà et discutons des adaptations nécessaires dans le cadre de la rénovation. Pour le chauffage par le sol, la composition du sol compte également ; pour les radiateurs, l'emplacement et le raccordement jouent un rôle. Les choix appropriés sont alignés sur le logement et l'évaluation technique.` }]
    ],
  },
  {
    id: "Lwscr_2SL",
    slug: "ventilatie-en-hvac",
    categorySlug: "sanitair-verwarming-warmtepompen-en-ventilatie",
    title: `Ventilation et HVAC`,
    shortDescription: `La ventilation permet d'évacuer l'air intérieur vicié et d'introduire de l'air frais. Lors des rénovations, nous examinons comment un système de ventilation peut s'intégrer à l'agencement, à l'espace disponible et aux autres techniques. Nous discutons des travaux souhaités et coordonnons les traversées et raccordements nécessaires avec les spécialistes concernés. Pour les rénovations importantes, des exigences spécifiques en matière de ventilation peuvent s'appliquer ; les exigences applicables au projet sont vérifiées au préalable.`,
    body: [
      [{ text: `La ventilation permet d'évacuer l'air intérieur vicié et d'introduire de l'air frais. Lors des rénovations, nous examinons comment un système de ventilation peut s'intégrer à l'agencement, à l'espace disponible et aux autres techniques. Nous discutons des travaux souhaités et coordonnons les traversées et raccordements nécessaires avec les spécialistes concernés. Pour les rénovations importantes, des exigences spécifiques en matière de ventilation peuvent s'appliquer ; les exigences applicables au projet sont vérifiées au préalable.` }]
    ],
  },
  {
    id: "M1qjm8w7Y",
    slug: "warmtepomp-combineren-met-zonnepanelen",
    categorySlug: "sanitair-verwarming-warmtepompen-en-ventilatie",
    title: `Combiner pompe à chaleur et panneaux solaires`,
    shortDescription: `Si vous envisagez une pompe à chaleur et des panneaux solaires ensemble, il est utile de discuter des deux installations tôt dans la rénovation. Nous alignons la planification ainsi que les raccordements électriques et de chauffage associés. La configuration finale est déterminée en fonction des caractéristiques du bâtiment et de l'évaluation des spécialistes concernés. Les travaux peuvent ainsi être préparés comme un projet cohérent.`,
    body: [
      [{ text: `Si vous envisagez une pompe à chaleur et des panneaux solaires ensemble, il est utile de discuter des deux installations tôt dans la rénovation. Nous alignons la planification ainsi que les raccordements électriques et de chauffage associés. La configuration finale est déterminée en fonction des caractéristiques du bâtiment et de l'évaluation des spécialistes concernés. Les travaux peuvent ainsi être préparés comme un projet cohérent.` }]
    ],
  },
  {
    id: "iipfsUpmX",
    slug: "badkamer-volledig-renoveren",
    categorySlug: "badkamer-en-keukenrenovatie",
    title: `Rénovation complète de la salle de bains`,
    shortDescription: `Une rénovation complète de salle de bains réunit démolition, canalisations, sanitaires, électricité et finitions. Nous discutons d'abord de la manière dont vous souhaitez utiliser l'espace et de l'agencement qui convient. Nous examinons ensuite les raccordements existants, les équipements souhaités et le choix des matériaux. Les différents travaux sont planifiés dans un ordre logique afin que les installations techniques et les finitions visibles s'articulent correctement.`,
    body: [
      [{ text: `Une rénovation complète de salle de bains réunit démolition, canalisations, sanitaires, électricité et finitions. Nous discutons d'abord de la manière dont vous souhaitez utiliser l'espace et de l'agencement qui convient. Nous examinons ensuite les raccordements existants, les équipements souhaités et le choix des matériaux. Les différents travaux sont planifiés dans un ordre logique afin que les installations techniques et les finitions visibles s'articulent correctement.` }]
    ],
  },
  {
    id: "z48h8n2Jb",
    slug: "sanitair-en-badkamerinstallaties",
    categorySlug: "badkamer-en-keukenrenovatie",
    title: `Sanitaires et installations de salle de bains`,
    shortDescription: `Le choix et l'emplacement des sanitaires contribuent au confort et à la praticité de la salle de bains. Nous discutons de la position de la douche, de la baignoire, du lavabo et des toilettes, et examinons les raccordements d'eau et d'évacuation correspondants. L'espace nécessaire pour l'entretien et le raccordement au carrelage et au mobilier sont également abordés. Les installations sont ainsi alignées sur l'agencement et la finition ultérieure.`,
    body: [
      [{ text: `Le choix et l'emplacement des sanitaires contribuent au confort et à la praticité de la salle de bains. Nous discutons de la position de la douche, de la baignoire, du lavabo et des toilettes, et examinons les raccordements d'eau et d'évacuation correspondants. L'espace nécessaire pour l'entretien et le raccordement au carrelage et au mobilier sont également abordés. Les installations sont ainsi alignées sur l'agencement et la finition ultérieure.` }]
    ],
  },
  {
    id: "WOu_XWeR3",
    slug: "inloopdouches-en-baden",
    categorySlug: "badkamer-en-keukenrenovatie",
    title: `Douches à l'italienne et baignoires`,
    shortDescription: `Pour le choix d'une douche à l'italienne ou d'une baignoire, nous examinons l'espace disponible, l'agencement souhaité et les raccordements. Pour une douche, la composition du sol, l'évacuation et le raccordement à la finition murale comptent parmi les facteurs importants. Pour une baignoire, nous discutons de la position, de l'accessibilité des raccordements et de la finition environnante. La conception technique est alignée sur la situation existante et les matériaux choisis.`,
    body: [
      [{ text: `Pour le choix d'une douche à l'italienne ou d'une baignoire, nous examinons l'espace disponible, l'agencement souhaité et les raccordements. Pour une douche, la composition du sol, l'évacuation et le raccordement à la finition murale comptent parmi les facteurs importants. Pour une baignoire, nous discutons de la position, de l'accessibilité des raccordements et de la finition environnante. La conception technique est alignée sur la situation existante et les matériaux choisis.` }]
    ],
  },
  {
    id: "BPyxS5jk7",
    slug: "tegelwerken-in-badkamer-en-keuken",
    categorySlug: "badkamer-en-keukenrenovatie",
    title: `Carrelage en salle de bains et cuisine`,
    shortDescription: `Le carrelage protège les murs et les sols et contribue fortement à l'apparence d'une salle de bains ou d'une cuisine. Nous discutons du format, de la couleur, du calepinage et des raccordements aux appareils, au mobilier et aux autres matériaux. La préparation du support ainsi que l'emplacement des découpes et des joints sont également intégrés à l'exécution. Il en résulte une finition adaptée à l'espace et au design choisi.`,
    body: [
      [{ text: `Le carrelage protège les murs et les sols et contribue fortement à l'apparence d'une salle de bains ou d'une cuisine. Nous discutons du format, de la couleur, du calepinage et des raccordements aux appareils, au mobilier et aux autres matériaux. La préparation du support ainsi que l'emplacement des découpes et des joints sont également intégrés à l'exécution. Il en résulte une finition adaptée à l'espace et au design choisi.` }]
    ],
  },
  {
    id: "xidK4tUlQ",
    slug: "keukenrenovatie-en-nieuwe-indeling",
    categorySlug: "badkamer-en-keukenrenovatie",
    title: `Rénovation de cuisine et nouvel agencement`,
    shortDescription: `Une rénovation de cuisine commence par la manière dont vous utilisez l'espace. Nous discutons de l'agencement souhaité et examinons comment l'eau, l'évacuation, l'électricité et l'éclairage doivent s'y raccorder. L'emplacement des appareils, du plan de travail et du rangement peut également influencer les travaux préparatoires. En alignant ces choix à l'avance, les installations et les finitions peuvent être réalisées selon un planning clair.`,
    body: [
      [{ text: `Une rénovation de cuisine commence par la manière dont vous utilisez l'espace. Nous discutons de l'agencement souhaité et examinons comment l'eau, l'évacuation, l'électricité et l'éclairage doivent s'y raccorder. L'emplacement des appareils, du plan de travail et du rangement peut également influencer les travaux préparatoires. En alignant ces choix à l'avance, les installations et les finitions peuvent être réalisées selon un planning clair.` }]
    ],
  },
  {
    id: "bZ_11VudR",
    slug: "elektrische-en-sanitaire-aansluitingen",
    categorySlug: "badkamer-en-keukenrenovatie",
    title: `Raccordements électriques et sanitaires`,
    shortDescription: `Pour une rénovation de salle de bains ou de cuisine, les raccordements doivent se trouver au bon endroit pour les appareils et l'agencement choisis. Nous dressons un état des lieux de la situation existante et discutons des points de raccordement à adapter ou à renouveler. Les travaux électriques et sanitaires sont alignés sur l'emplacement du mobilier, des appareils et des finitions. Les préparatifs techniques peuvent ainsi se faire au bon moment, limitant les reprises inutiles.`,
    body: [
      [{ text: `Pour une rénovation de salle de bains ou de cuisine, les raccordements doivent se trouver au bon endroit pour les appareils et l'agencement choisis. Nous dressons un état des lieux de la situation existante et discutons des points de raccordement à adapter ou à renouveler. Les travaux électriques et sanitaires sont alignés sur l'emplacement du mobilier, des appareils et des finitions. Les préparatifs techniques peuvent ainsi se faire au bon moment, limitant les reprises inutiles.` }]
    ],
  },
  {
    id: "G9l52H3VX",
    slug: "terrassen-en-verhardingen",
    categorySlug: "buitenwerken-en-afwatering",
    title: `Terrasses et revêtements extérieurs`,
    shortDescription: `Une terrasse ou un revêtement extérieur doit correspondre à l'usage de l'espace extérieur et se raccorder au logement. Nous discutons des dimensions souhaitées, du choix des matériaux et de la transition vers les portes, allées ou le jardin. Le support existant et l'évacuation des eaux sont également intégrés à la préparation. L'exécution peut ainsi être alignée sur l'environnement et l'usage quotidien de l'espace extérieur.`,
    body: [
      [{ text: `Une terrasse ou un revêtement extérieur doit correspondre à l'usage de l'espace extérieur et se raccorder au logement. Nous discutons des dimensions souhaitées, du choix des matériaux et de la transition vers les portes, allées ou le jardin. Le support existant et l'évacuation des eaux sont également intégrés à la préparation. L'exécution peut ainsi être alignée sur l'environnement et l'usage quotidien de l'espace extérieur.` }]
    ],
  },
  {
    id: "oVLAFtYcI",
    slug: "opritten-en-tuinpaden",
    categorySlug: "buitenwerken-en-afwatering",
    title: `Allées et chemins de jardin`,
    shortDescription: `Pour une allée ou un chemin de jardin, le matériau, la charge et le raccordement au logement jouent tous un rôle. Nous discutons de l'usage de l'espace et du tracé ou de la largeur souhaités. Les différences de niveau, les revêtements existants et l'évacuation des eaux de pluie sont également examinés. Les travaux sont alignés sur la situation sur place et la finition choisie.`,
    body: [
      [{ text: `Pour une allée ou un chemin de jardin, le matériau, la charge et le raccordement au logement jouent tous un rôle. Nous discutons de l'usage de l'espace et du tracé ou de la largeur souhaités. Les différences de niveau, les revêtements existants et l'évacuation des eaux de pluie sont également examinés. Les travaux sont alignés sur la situation sur place et la finition choisie.` }]
    ],
  },
  {
    id: "No6zZyxYA",
    slug: "regenwaterafvoer",
    categorySlug: "buitenwerken-en-afwatering",
    title: `Évacuation des eaux pluviales`,
    shortDescription: `Une évacuation des eaux pluviales bien planifiée permet de gérer correctement les précipitations autour du logement. Nous examinons l'évacuation existante et discutons de l'endroit où l'eau de pluie est collectée, évacuée ou raccordée. L'approche peut dépendre du système d'égouttage, de la parcelle et de la réglementation locale. Les conditions pertinentes du projet sont donc vérifiées avant que les travaux ne soient convenus.`,
    body: [
      [{ text: `Une évacuation des eaux pluviales bien planifiée permet de gérer correctement les précipitations autour du logement. Nous examinons l'évacuation existante et discutons de l'endroit où l'eau de pluie est collectée, évacuée ou raccordée. L'approche peut dépendre du système d'égouttage, de la parcelle et de la réglementation locale. Les conditions pertinentes du projet sont donc vérifiées avant que les travaux ne soient convenus.` }]
    ],
  },
  {
    id: "UkVAkTz2I",
    slug: "afwatering-rond-de-woning",
    categorySlug: "buitenwerken-en-afwatering",
    title: `Évacuation autour du logement`,
    shortDescription: `L'eau qui stagne autour du logement nécessite une évaluation des alentours, des revêtements et de l'évacuation existante. Nous examinons où l'eau s'accumule et discutons des adaptations possibles dans le cadre du projet. Nous tenons compte de la pente des terrasses ou allées et du raccordement à l'évacuation des eaux pluviales. La solution définitive est déterminée en fonction de la situation locale.`,
    body: [
      [{ text: `L'eau qui stagne autour du logement nécessite une évaluation des alentours, des revêtements et de l'évacuation existante. Nous examinons où l'eau s'accumule et discutons des adaptations possibles dans le cadre du projet. Nous tenons compte de la pente des terrasses ou allées et du raccordement à l'évacuation des eaux pluviales. La solution définitive est déterminée en fonction de la situation locale.` }]
    ],
  },
  {
    id: "qS_Rl8_aB",
    slug: "buitenmuren-en-gevelafwerking",
    categorySlug: "buitenwerken-en-afwatering",
    title: `Murs extérieurs et finition de façade`,
    shortDescription: `Les murs extérieurs et la finition de façade sont exposés aux intempéries, à l'humidité et aux variations de température. Nous discutons de l'état existant et du renouvellement souhaité, comme une réparation ou une finition adaptée. Les raccordements autour des fenêtres, portes et seuils sont également intégrés. La finition extérieure peut ainsi s'accorder avec le bâtiment et avec d'éventuels autres travaux de façade ou d'isolation.`,
    body: [
      [{ text: `Les murs extérieurs et la finition de façade sont exposés aux intempéries, à l'humidité et aux variations de température. Nous discutons de l'état existant et du renouvellement souhaité, comme une réparation ou une finition adaptée. Les raccordements autour des fenêtres, portes et seuils sont également intégrés. La finition extérieure peut ainsi s'accorder avec le bâtiment et avec d'éventuels autres travaux de façade ou d'isolation.` }]
    ],
  },
  {
    id: "gqqr1ah6m",
    slug: "renovatie-van-buitenruimtes",
    categorySlug: "buitenwerken-en-afwatering",
    title: `Rénovation des espaces extérieurs`,
    shortDescription: `Un espace extérieur peut être réaménagé pour mieux s'accorder avec votre logement et votre usage quotidien. Nous discutons des parties que vous souhaitez rénover, des matériaux adaptés et de la manière dont la terrasse, l'allée de jardin et d'autres zones se relient entre elles. L'évacuation des eaux et la transition vers le logement sont également prises en compte. Les travaux sont alignés sur l'agencement choisi et l'ampleur du projet.`,
    body: [
      [{ text: `Un espace extérieur peut être réaménagé pour mieux s'accorder avec votre logement et votre usage quotidien. Nous discutons des parties que vous souhaitez rénover, des matériaux adaptés et de la manière dont la terrasse, l'allée de jardin et d'autres zones se relient entre elles. L'évacuation des eaux et la transition vers le logement sont également prises en compte. Les travaux sont alignés sur l'agencement choisi et l'ampleur du projet.` }]
    ],
  },
  {
    id: "VtMcxzQgK",
    slug: "planning-van-renovatiewerken",
    categorySlug: "projectcoordinatie",
    title: `Planification des travaux de rénovation`,
    shortDescription: `Un planning de rénovation réunit les différents travaux et leur ordre. Nous discutons des phases de construction nécessaires et des travaux devant être terminés avant que les suivants puissent commencer. Les choix de matériaux et les conditions pratiques sur le chantier peuvent également influencer la planification. En alignant clairement les étapes, vous savez à quoi vous attendre pendant le projet.`,
    body: [
      [{ text: `Un planning de rénovation réunit les différents travaux et leur ordre. Nous discutons des phases de construction nécessaires et des travaux devant être terminés avant que les suivants puissent commencer. Les choix de matériaux et les conditions pratiques sur le chantier peuvent également influencer la planification. En alignant clairement les étapes, vous savez à quoi vous attendre pendant le projet.` }]
    ],
  },
  {
    id: "V0r_Wmt3_",
    slug: "coordinatie-van-vakmensen",
    categorySlug: "projectcoordinatie",
    title: `Coordination des corps de métier`,
    shortDescription: `Lorsque plusieurs corps de métier travaillent sur un même projet, une bonne coordination mutuelle est essentielle. Nous discutons des intervenants concernés par les travaux convenus et alignons l'ordre et les dispositions pratiques entre eux. Les dépendances entre, par exemple, le gros œuvre, les techniques et les finitions peuvent ainsi être prises en compte à temps. Vous disposez d'un interlocuteur clair pour les travaux relevant de la mission.`,
    body: [
      [{ text: `Lorsque plusieurs corps de métier travaillent sur un même projet, une bonne coordination mutuelle est essentielle. Nous discutons des intervenants concernés par les travaux convenus et alignons l'ordre et les dispositions pratiques entre eux. Les dépendances entre, par exemple, le gros œuvre, les techniques et les finitions peuvent ainsi être prises en compte à temps. Vous disposez d'un interlocuteur clair pour les travaux relevant de la mission.` }]
    ],
  },
  {
    id: "P7tFb_2yM",
    slug: "afstemming-van-verschillende-bouwfasen",
    categorySlug: "projectcoordinatie",
    title: `Coordination des différentes phases de construction`,
    shortDescription: `Chaque phase de construction prépare la suivante. Les installations, par exemple, doivent être planifiées avant la fermeture des murs, tandis que les travaux de peinture et de revêtement de sol suivent généralement les tâches préparatoires. Nous identifions cette interdépendance et alignons les phases sur la planification du projet. Les raccordements et choix importants sont ainsi discutés bien avant le dernier moment.`,
    body: [
      [{ text: `Chaque phase de construction prépare la suivante. Les installations, par exemple, doivent être planifiées avant la fermeture des murs, tandis que les travaux de peinture et de revêtement de sol suivent généralement les tâches préparatoires. Nous identifions cette interdépendance et alignons les phases sur la planification du projet. Les raccordements et choix importants sont ainsi discutés bien avant le dernier moment.` }]
    ],
  },
  {
    id: "VteeGjLuR",
    slug: "opvolging-van-de-werkzaamheden",
    categorySlug: "projectcoordinatie",
    title: `Suivi des travaux`,
    shortDescription: `Pendant l'exécution, nous assurons le suivi des travaux convenus et discutons de l'avancement avec vous. Si un choix pratique est nécessaire ou qu'un point d'attention influence la planification, nous l'alignons en temps utile. Vous savez ainsi clairement quelles parties sont terminées et quelles étapes restent à venir. Le suivi se concentre sur les travaux relevant de la mission du projet.`,
    body: [
      [{ text: `Pendant l'exécution, nous assurons le suivi des travaux convenus et discutons de l'avancement avec vous. Si un choix pratique est nécessaire ou qu'un point d'attention influence la planification, nous l'alignons en temps utile. Vous savez ainsi clairement quelles parties sont terminées et quelles étapes restent à venir. Le suivi se concentre sur les travaux relevant de la mission du projet.` }]
    ],
  },
  {
    id: "btIP8Xeba",
    slug: "communicatie-tijdens-het-project",
    categorySlug: "projectcoordinatie",
    title: `Communication pendant le projet`,
    shortDescription: `Une communication claire facilite le suivi des choix et de l'avancement pendant une rénovation. Nous expliquons la planification, les travaux réalisés et les éventuels points d'attention de manière compréhensible. Nous veillons également à ce que les questions relatives à la mission soient traitées au bon moment. Vous savez ainsi à qui vous adresser et quelles décisions sont nécessaires pour la phase suivante.`,
    body: [
      [{ text: `Une communication claire facilite le suivi des choix et de l'avancement pendant une rénovation. Nous expliquons la planification, les travaux réalisés et les éventuels points d'attention de manière compréhensible. Nous veillons également à ce que les questions relatives à la mission soient traitées au bon moment. Vous savez ainsi à qui vous adresser et quelles décisions sont nécessaires pour la phase suivante.` }]
    ],
  },
  {
    id: "zRexMYUee",
    slug: "oplevering-en-projectoverdracht",
    categorySlug: "projectcoordinatie",
    title: `Réception et transfert de projet`,
    shortDescription: `Lors de la finalisation, nous examinons ensemble les travaux convenus et discutons des éventuels points d'attention restants. Nous précisons également quelles informations ou documentation du projet sont disponibles pour le transfert. Vous obtenez ainsi un aperçu des éléments réalisés et des informations relatives au projet. La réception exacte est alignée sur la nature et l'ampleur de la mission.`,
    body: [
      [{ text: `Lors de la finalisation, nous examinons ensemble les travaux convenus et discutons des éventuels points d'attention restants. Nous précisons également quelles informations ou documentation du projet sont disponibles pour le transfert. Vous obtenez ainsi un aperçu des éléments réalisés et des informations relatives au projet. La réception exacte est alignée sur la nature et l'ampleur de la mission.` }]
    ],
  }
];
