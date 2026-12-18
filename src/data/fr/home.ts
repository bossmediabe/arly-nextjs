import type { HomeContent } from "../types";

const home: HomeContent = {
  hero: {
    title: "Votre partenaire de confiance pour une rénovation de qualité",
    description:
      "Nous allions esthétique et durabilité, souci du détail et expertise technique, pour réaliser des constructions qui conservent leur valeur aujourd'hui et dans le futur.",
    cta: "Demander un devis",
    floatingQuote:
      "L'équipe Arly a apporté une réelle valeur ajoutée à mon logement. Leur capacité à allier fonctionnalité et design raffiné est inégalée.",
    floatingAuthor: "Client en Belgique",
  },
  about: {
    badge: "Project",
    title: "spécialistes en rénovation de maison",
    paragraph:
      "Bienvenue chez ARLY Construct, où votre vision est au cœur de chaque projet que nous réalisons. Nous proposons des solutions de construction et de rénovation haut de gamme en combinant un design raffiné avec une expertise structurelle et une qualité durable. Avec un souci du détail et une communication claire tout au long du processus, nous traduisons vos idées en espaces soigneusement finis sur lesquels vous pourrez compter et profiter pendant de nombreuses années.",
    ctaQuestionLabel: "Une question sur votre projet ?",
    ctaWhatsapp: "Envoyez-nous une photo",
    ctaGeneralLabel: "Question générale",
    ctaContact: "Contactez-nous",
  },
  stats: [
    {
      value: "10+",
      title: "10+ ans d'expérience",
      description: "Depuis des années, nous améliorons les habitations grâce à notre savoir-faire et notre expertise",
    },
    {
      value: "50+",
      title: "50+ projets réalisés",
      description: "Plus de 50 projets réussis réalisés avec qualité et soin",
    },
    {
      value: "7",
      title: "7 collaborateurs qualifiés",
      description: "Notre équipe de 7 experts garantit une qualité optimale",
    },
    {
      value: "100%",
      title: "100% de clients satisfaits",
      description: "Tous nos clients sont satisfaits de nos travaux et de notre service",
    },
  ],
  services: {
    badge: "Diensten",
    title: "Nos Services",
    description: "Découvrez lequel de nos services correspond le mieux aux besoins de votre projet",
    viewAll: "Voir tous les services →",
    requestQuote: "Demander un devis",
    categories: [
      {
        number: 1,
        title: "Construction générale et rénovation totale",
        description:
          "D'une rénovation complète de la maison à une intervention ciblée : nous accompagnons votre projet du premier entretien à la réception des travaux.",
        items: [
          "Rénovation totale de logements",
          "Rénovations partielles",
          "Rénovation d'appartements et de bâtiments",
          "Transformations et réagencement",
          "Préparation et planification des travaux de rénovation",
        ],
      },
      {
        number: 2,
        title: "Gros œuvre et travaux structurels",
        description:
          "La base technique de tout projet de construction ou de rénovation, de la démolition aux adaptations structurelles.",
        items: [
          "Démolition et travaux préparatoires",
          "Travaux de maçonnerie",
          "Murs intérieurs et ouvertures",
          "Travaux de sol et de béton",
          "Adaptations structurelles",
          "Travaux d'étaiement et de renforcement",
        ],
      },
      {
        number: 3,
        title: "Toiture, façade et isolation",
        description:
          "Protégez et isolez votre maison grâce à des travaux de toiture, de façade et d'étanchéité parfaitement coordonnés.",
        items: [
          "Rénovation de toiture",
          "Isolation de toiture",
          "Rénovation de façade",
          "Isolation de façade",
          "Étanchéité et détails de toiture",
          "Fenêtres de toit et raccordements",
        ],
      },
      {
        number: 4,
        title: "Finitions intérieures",
        description: "La finition qui donne à votre intérieur sa forme, sa couleur et son caractère définitifs.",
        items: [
          "Cloisons intérieures et plaques de plâtre",
          "Plafonds et faux plafonds",
          "Travaux de plâtrage",
          "Travaux de peinture",
          "Revêtements de sol et carrelage",
          "Portes et menuiseries intérieures",
        ],
      },
      {
        number: 5,
        title: "Électricité, éclairage et énergie solaire",
        description: "Installations électriques, éclairage et panneaux solaires, adaptés à votre maison et à votre consommation.",
        items: [
          "Installations électriques lors d'une rénovation",
          "Prises, interrupteurs et points de raccordement",
          "Éclairage intérieur et extérieur",
          "Panneaux solaires et onduleurs",
          "Raccordement électrique des panneaux solaires",
          "Combiner panneaux solaires et pompe à chaleur",
        ],
      },
      {
        number: 6,
        title: "Sanitaire, chauffage, pompes à chaleur et ventilation",
        description: "Eau, chaleur et air : les techniques qui déterminent le confort de votre maison.",
        items: [
          "Canalisations d'eau et installations sanitaires",
          "Conduites d'évacuation et égouttage",
          "Installations de chauffage",
          "Pompes à chaleur",
          "Chauffage par le sol et radiateurs",
          "Ventilation et HVAC",
          "Combiner pompe à chaleur et panneaux solaires",
        ],
      },
      {
        number: 7,
        title: "Rénovation de salle de bains et de cuisine",
        description: "Les deux pièces les plus sollicitées de votre maison, de l'agencement aux moindres détails de finition.",
        items: [
          "Rénovation complète de la salle de bains",
          "Sanitaires et installations de salle de bains",
          "Douches à l'italienne et baignoires",
          "Carrelage en salle de bains et cuisine",
          "Rénovation de cuisine et nouvel agencement",
          "Raccordements électriques et sanitaires",
        ],
      },
      {
        number: 8,
        title: "Aménagements extérieurs et évacuation des eaux",
        description:
          "Terrasses, allées et une évacuation des eaux bien pensée qui protègent votre extérieur et votre maison.",
        items: [
          "Terrasses et revêtements extérieurs",
          "Allées et chemins de jardin",
          "Évacuation des eaux pluviales",
          "Évacuation autour du logement",
          "Murs extérieurs et finition de façade",
          "Rénovation des espaces extérieurs",
        ],
      },
      {
        number: 9,
        title: "Coordination de projet",
        description: "La planification, le suivi et la communication qui rendent votre rénovation claire et prévisible.",
        items: [
          "Planification des travaux de rénovation",
          "Coordination des corps de métier",
          "Coordination des différentes phases de construction",
          "Suivi des travaux",
          "Communication pendant le projet",
          "Réception et transfert de projet",
        ],
      },
    ],
  },
  ourWork: {
    badge: "Notre travail",
    title: "Laissez-vous inspirer par notre travail",
    description: "Découvrez comment nous avons transformé des habitations grâce à notre savoir-faire et notre souci du détail.",
    projects: [
      {
        title: "Salon moderne",
        description:
          "Cette rénovation du salon a apporté une ambiance raffinée et moderne, améliorant le confort dans la maison de notre client en Belgique. Nous avons repensé l'agencement, amélioré les finitions et livré un travail artisanal de haute qualité pour créer un espace lumineux et accueillant, idéal pour un usage quotidien comme pour recevoir. En veillant à chaque détail, nous avons réalisé un espace de vie qui équilibre parfaitement style, fonctionnalité et durabilité.",
        category: "Salon",
        duration: "4 semaines",
        testimonial:
          "ARLY Construct a magnifiquement transformé notre salon en un espace où nous aimons vraiment passer du temps. La qualité du travail était excellente et l'équipe était professionnelle, fiable et claire dans la communication du début à la fin. Nous sommes extrêmement satisfaits du résultat !",
        author: "Sophie Van den Broeck",
        image: "/images/work/moderne-woonkamer.webp",
      },
      {
        title: "Aménagement d'une allée de jardin extérieure",
        description:
          "Notre équipe a conçu et réalisé une allée de jardin durable et visuellement attrayante afin d'améliorer l'espace extérieur. En utilisant des matériaux de haute qualité, nous avons créé un chemin harmonieux qui s'intègre naturellement dans le paysage, alliant fonctionnalité et charme esthétique. Le résultat est une allée élégante et soignée qui rehausse l'ensemble de l'aménagement du jardin.",
        category: "Travaux extérieurs",
        duration: "1 mois",
        testimonial:
          "ARLY Construct a transformé notre jardin en un magnifique espace extérieur fonctionnel. L'équipe était professionnelle, bien organisée et attentive tout au long du projet, et la qualité du travail a dépassé nos attentes. Nous sommes très satisfaits du résultat final !",
        author: "Thomas Peeters",
        image: "/images/work/tuinpad.webp",
      },
      {
        title: "Rénovation de salle de bain",
        description:
          "Nous avons redonné vie à cette salle de bain avec une allure fraîche et moderne, avec du carrelage haut de gamme, des équipements épurés et un éclairage efficace. L'agencement a été optimisé pour exploiter au maximum l'espace, créant une ambiance luxueuse et relaxante. Le résultat final est une salle de bain magnifiquement finie qui améliore à la fois le confort et la fonctionnalité.",
        category: "Salle de bain",
        duration: "6 semaines",
        testimonial:
          "ARLY Construct a fait un travail fantastique lors de la rénovation de notre salle de bain, qui est devenue un espace élégant et confortable. La qualité du travail était excellente et l'équipe était professionnelle, réactive et claire dans la communication tout au long du projet. Nous sommes extrêmement satisfaits du résultat !",
        author: "Laura De Smet",
        image: "/images/work/badkamerrenovatie.webp",
      },
    ],
  },
  testimonials: {
    badge: "Témoignages",
    title: "Écoutez nos clients",
    description: "Découvrez les expériences de nos clients satisfaits avec Arly Construct et la qualité de notre savoir-faire.",
    items: [
      {
        quote:
          "Du premier devis jusqu'au dernier carreau, tout s'est déroulé sans accroc. Rapide, soigné et exactement ce qui avait été convenu. Notre nouvelle salle de bain attire tous les regards !",
        author: "Julien Dubois",
      },
      {
        quote:
          "Vraiment impressionnés par le résultat final dans notre salon. Des détails auxquels nous n'avions même pas pensé ont été soignés, et la finition est superbe. À recommander à quiconque recherche la qualité.",
        author: "Laura De Smet",
      },
      {
        quote:
          "Nous avions déjà demandé plusieurs devis ailleurs, mais la clarté et la gentillesse ici nous ont immédiatement mis en confiance. Notre salon a maintenant une toute autre allure, dans le bon sens !",
        author: "Sophie Van den Broeck",
      },
      {
        quote:
          "Mon jardin était à l'abandon depuis des années. Aujourd'hui j'ai un espace extérieur où j'aime m'installer chaque soir. Tout s'est déroulé comme prévu, sans mauvaise surprise.",
        author: "Thomas Peeters",
      },
      {
        quote:
          "Notre cuisine était vieillotte et trop petite, c'est maintenant la plus belle pièce de la maison. Le planning a été respecté et nos idées d'aménagement ont bien été prises en compte.",
        author: "Emma Van Damme",
      },
      {
        quote:
          "Problème d'infiltration au toit enfin résolu, et les combles isolés et finis dans la foulée. Prix clairs annoncés dès le départ, aucune surprise sur la facture.",
        author: "Lukas Willems",
      },
      {
        quote:
          "Une rénovation complète, c'est plutôt stressant en général, mais on ne l'a quasiment pas senti ici. Tout a été bien planifié et exécuté avec soin. Notre maison semble neuve.",
        author: "Nathalie Claes",
      },
      {
        quote:
          "Pour notre extension, nous voulions un entrepreneur qui respecte réellement ses engagements. C'est exactement ce que nous avons eu : une communication claire et un budget respecté.",
        author: "Bram De Clercq",
      },
    ],
  },
  faq: {
    badge: "FAQ",
    title: "Nous répondons à vos questions",
    description: "Vous avez encore des questions ? Envoyez votre demande ci-dessous.",
    cta: "Contactez-nous",
    items: [
      {
        q: "Dans quelle région Arlyconstruct réalise-t-elle des travaux ?",
        a: "Nous sommes actifs dans toute la Belgique : en Flandre, à Bruxelles et en Wallonie. Indiquez-nous votre commune et une courte description de votre projet ; nous discuterons ensuite du planning et d'une visite sur place.",
      },
      {
        q: "Comment démarre un projet de construction ou de rénovation ?",
        a: "Nous commençons par discuter de votre projet, de l'état actuel du bâtiment et de vos attentes. Des photos, des plans ou les informations techniques disponibles nous aident à comprendre votre demande. Nous déterminons ensuite si une visite ou une évaluation complémentaire est nécessaire, quels travaux sont liés entre eux et quels choix ou documents doivent être préparés. Nous pouvons alors vous expliquer clairement la prochaine étape et l'approche envisageable.",
      },
      {
        q: "Que contient un devis pour des travaux de rénovation ?",
        a: "Un devis clair décrit les travaux convenus, les principaux matériaux ou choix de finition, le prix et les modalités pratiques applicables à la mission. Si nécessaire, il précise également les hypothèses, les exclusions, le calendrier et les dépendances entre les travaux. Vous pouvez ainsi examiner l'approche proposée et poser vos questions avant de donner votre accord. Le contenu exact dépend de l'ampleur et de la complexité technique du projet.",
      },
      {
        q: "Des retards peuvent-ils survenir pendant les travaux ?",
        a: "Oui. Les conditions météorologiques, des défauts cachés, les délais de livraison, de nouveaux choix ou des validations nécessaires peuvent influencer le calendrier. En rénovation, certains éléments ne sont pas visibles avant l'ouverture des parois ou le retrait des finitions existantes. Si un nouveau point risque d'affecter l'exécution ou les délais, nous en discutons dès que possible, expliquons les options et convenons avec vous des éventuels ajustements du planning.",
      },
      {
        q: "Faut-il un permis ou un architecte pour ma rénovation ?",
        a: "Cela dépend de la nature et de l'ampleur des travaux, de la situation du bâtiment et des règles applicables dans la Région et la commune concernées. Certaines interventions peuvent nécessiter un permis, une déclaration ou l'intervention d'un architecte ; d'autres peuvent en être dispensées. Nous abordons ce point lors de la préparation, mais les obligations applicables à votre projet doivent être confirmées auprès de la commune compétente ou avec l'architecte concerné.",
      },
      {
        q: "Comment les matériaux et les finitions sont-ils choisis ?",
        a: "Le choix des matériaux tient compte de la fonction de la pièce, du support, de l'aspect souhaité, de l'entretien et des exigences techniques du projet. Nous discutons des options disponibles et de la manière dont les matériaux s'accordent avec les éléments existants. Le cas échéant, les professionnels concernés tiennent compte des prescriptions des fabricants et des exigences techniques applicables. Les matériaux et finitions retenus sont décrits aussi précisément que possible dans le devis ou les accords du projet.",
      },
      {
        q: "Puis-je rester dans mon logement pendant les travaux ?",
        a: "Cela dépend des pièces concernées, de l'accès à la salle de bains et à la cuisine, des nuisances liées à la poussière ou au bruit et de la sécurité du chantier. Pour une rénovation importante, certaines zones peuvent devoir rester temporairement inutilisées. Nous discutons à l'avance des parties du logement qui doivent rester accessibles, de la délimitation du chantier et des contraintes pratiques auxquelles vous pouvez vous attendre pendant les différentes phases.",
      },
      {
        q: "Une inspection de l'installation électrique est-elle nécessaire ?",
        a: "Cela dépend du type de travaux électriques et des prescriptions applicables. Dans certains cas, une installation nouvelle ou modifiée doit être contrôlée par un organisme agréé avant sa mise en service. Lors de la préparation, nous précisons quels travaux électriques font partie de la mission et qui se charge des schémas, attestations ou contrôles nécessaires. L'obligation exacte est évaluée en fonction de l'installation concernée et des règles en vigueur.",
      },
      {
        q: "Les travaux sont-ils assurés ?",
        a: "Les assurances nécessaires et l'étendue exacte de la couverture dépendent du type de projet, du rôle contractuel des intervenants et des conditions légales. Les assurances de responsabilité ou de responsabilité décennale ne s'appliquent pas automatiquement de la même manière à chaque mission. Avant le début des travaux, il est important de préciser qui réalise quels postes et quels documents d'assurance s'appliquent au projet. N'hésitez pas à demander des précisions à ce sujet lors de la discussion du projet.",
      },
      {
        q: "Comment se déroulent les paiements et les travaux supplémentaires ?",
        a: "Les modalités de paiement sont fixées par écrit dans le devis ou le contrat avant le début des travaux. Si des travaux supplémentaires s'avèrent nécessaires ou si vous souhaitez modifier le périmètre, nous en discutons d'abord : contenu, conséquences possibles sur le prix et calendrier. Vous pouvez ainsi décider avant l'exécution de la mission complémentaire. Des accords clairs réduisent les malentendus et permettent aux deux parties de savoir précisément ce qui a été convenu.",
      },
      {
        q: "Quels types de travaux de construction et de rénovation proposez-vous ?",
        a: "Vous pouvez nous contacter pour des travaux généraux de construction et de rénovation, qu'il s'agisse d'une rénovation complète ou d'un poste précis, comme les finitions intérieures, la toiture et la façade, le sanitaire, l'électricité ou les aménagements extérieurs. Les travaux réalisables dépendent de l'état du bâtiment, des exigences techniques et de l'étendue de la mission. Lors du premier échange, nous examinons les postes qui correspondent à votre projet et les professionnels spécialisés qui pourraient être nécessaires.",
      },
      {
        q: "Les devis sont-ils gratuits ?",
        a: "Cela dépend des informations nécessaires pour évaluer correctement votre demande. Pour certains travaux, votre description et les éléments disponibles suffisent ; d'autres projets peuvent nécessiter une visite, des mesures ou une étude technique complémentaire. Nous vous indiquons à l'avance si ces démarches entraînent des frais, afin que vous sachiez à quoi vous attendre avant de décider de poursuivre.",
      },
      {
        q: "Combien de temps dure généralement un projet de rénovation ?",
        a: "Il n'existe pas de durée fixe valable pour tous les projets. Le calendrier dépend de l'ampleur des travaux, de l'état du bâtiment, de la disponibilité des matériaux et des professionnels, des temps de séchage ou de durcissement ainsi que des éventuelles démarches d'autorisation ou de contrôle. Une fois le périmètre mieux défini, nous discutons d'un ordre des travaux et d'un calendrier réalistes. Si les circonstances changent, nous en examinons les conséquences avec vous.",
      },
      {
        q: "Qui suit les travaux et comment êtes-vous informé ?",
        a: "Pour les travaux compris dans la mission convenue, nous précisons à l'avance qui sera votre interlocuteur et comment les questions pratiques ou les décisions seront suivies. L'avancement et les points nécessitant votre choix ou votre validation sont abordés aux moments appropriés. Dans un projet faisant intervenir plusieurs corps de métier, l'ordre des travaux compte également ; le planning est coordonné avec les intervenants concernés et les accords conclus.",
      },
      {
        q: "Comment les modifications structurelles sont-elles préparées ?",
        a: "Les interventions sur des murs porteurs, des planchers ou d'autres éléments structurels nécessitent une évaluation attentive. Il faut d'abord préciser la modification souhaitée et comprendre la composition de la structure existante. Si l'intervention d'un architecte, d'un ingénieur ou une étude de stabilité est nécessaire, l'exécution est coordonnée avec leurs plans et avis. Les bases techniques et les responsabilités sont ainsi établies avant le début des travaux concernés.",
      },
      {
        q: "Puis-je acheter ou fournir moi-même les matériaux ?",
        a: "C'est parfois possible, mais il faut en convenir à l'avance. Les matériaux que vous choisissez ou fournissez peuvent avoir une incidence sur leur compatibilité, la livraison, le planning, la mise en œuvre et la responsabilité en cas de défaut. Nous examinons donc ensemble les caractéristiques des produits, les quantités et la date de livraison avant le début des travaux. Le devis ou les accords du projet peuvent préciser qui commande, contrôle et transporte les matériaux et suit les pièces manquantes ou endommagées.",
      },
      {
        q: "Comment sont gérés la démolition, les déchets de chantier ou la présence éventuelle d'amiante ?",
        a: "Nous convenons à l'avance des éléments à enlever et de la manière dont les matériaux issus des travaux seront évacués dans le cadre de la mission. Les déchets sont traités conformément aux règles applicables et aux accords du projet. Si vous pensez que de l'amiante est présent, signalez-le avant toute intervention sur les matériaux. Les matériaux contenant de l'amiante nécessitent une évaluation et une méthode adaptée ; ils ne sont pas traités comme de simples déchets de démolition lorsque l'intervention d'un spécialiste ou d'un opérateur agréé est requise.",
      },
      {
        q: "Peut-on intégrer une pompe à chaleur, des panneaux solaires et la ventilation dans une même rénovation ?",
        a: "Cela peut être étudié dans le cadre d'un même projet. La faisabilité et la coordination dépendent notamment de l'isolation, des émetteurs de chaleur, de la toiture, de l'installation électrique existante et des besoins en ventilation. Nous dressons ensemble la liste des travaux envisagés et coordonnons leur ordre d'exécution. Le dimensionnement technique, le raccordement et les éventuels contrôles doivent être évalués par les professionnels compétents en fonction du bâtiment et de la solution choisie.",
      },
      {
        q: "Quel taux de TVA s'applique aux travaux de rénovation ?",
        a: "Le taux de TVA dépend du logement, de la nature des travaux, des matériaux et des conditions en vigueur au moment de la facturation. Certains travaux de rénovation réalisés dans des logements privés peuvent bénéficier du taux réduit, mais celui-ci ne s'applique pas automatiquement à chaque bâtiment ou fourniture. Nous vérifions les informations nécessaires à la facture ; le traitement fiscal applicable dépend des règles en vigueur et de la situation concrète.",
      },
      {
        q: "Que se passe-t-il lors de la réception et si vous constatez un défaut ?",
        a: "À la fin des travaux, nous examinons ensemble les postes réalisés dans le cadre de la mission et discutons des éventuels points visibles à traiter. Les constatations et les actions restantes peuvent être consignées par écrit, avec les modalités de suivi. Les droits légaux et les éventuelles garanties dépendent du contrat, de la nature du défaut et de la législation applicable. Signalez tout problème dès que possible, en le décrivant clairement et en joignant des photos si possible.",
      },
    ],
  },
  contact: {
    badge: "Contact",
    title: "Contactez-nous",
    description:
      "Pour toute question ou pour discuter de vos idées, nous vous invitons à contacter notre équipe professionnelle via les coordonnées ci-dessous.",
    serviceDescription:
      "Pour toute question ou pour discuter davantage de vos idées, nous vous invitons à contacter notre équipe professionnelle via les coordonnées ci-dessous.",
    emailLabel: "E-mail",
    phoneLabel: "Téléphone",
    followUsLabel: "Suivez-nous",
    form: {
      name: "Nom*",
      namePlaceholder: "Jean Dupont",
      email: "E-mail*",
      emailPlaceholder: "jean.dupont@exemple.be",
      phone: "Numéro de téléphone",
      phonePlaceholder: "0470 12 34 56",
      message: "Message*",
      messagePlaceholder: "Bonjour, je souhaiterais me renseigner sur...",
      submit: "Envoyer le message",
      successMessage: "Merci ! Nous avons bien reçu votre message.",
      errorMessage: "Une erreur s'est produite. Veuillez réessayer.",
      networkError: "Erreur de réseau. Vérifiez votre connexion et réessayez.",
      fileLabel: "Ajouter des fichiers (optionnel)",
      fileHint: "Cliquez ou glissez ici des photos, documents ou courtes vidéos (max. 10 fichiers, 20 Mo au total)",
      fileRemove: "Supprimer",
      fileTooLarge: "Les fichiers sont trop volumineux. Le maximum est de 20 Mo au total.",
      fileTypeError: "Ce type de fichier n'est pas pris en charge. Utilisez une photo, un document (PDF, Word, Excel…) ou une vidéo (MP4, MOV…).",
      fileTooMany: "Vous pouvez ajouter 10 fichiers au maximum.",
    },
  },
};

export default home;
