import type { DienstenCategory, DienstItem } from "../types";

export const dienstenUi = {
  home: "Home",
  servicesCrumb: "Diensten",
  pageTitle: "Onze Diensten",
  pageIntro: "Van ruwbouw tot afwerking: ontdek onze negen hoofdcategorieën en de gespecialiseerde diensten die daaronder vallen. Klik op een dienst voor meer uitleg, of bekijk een volledige categorie.",
  viewCategory: "Bekijk categorie",
  viewDetails: "Bekijk details",
  backToServices: "Terug naar alle diensten",
  backToCategory: "Terug naar",
  requestQuote: "Offerte aanvragen",
  readMore: "Lees meer →",
  allServices: "Alle diensten →",
  relatedServices: "Andere diensten in deze categorie",
};

export const projectsUi = {
  "title": "Onze Projecten",
  "crumb": "Projecten",
  "badge": "VOOR & NA",
  "heading": "Het verschil dat renovatie maakt",
  "intro": "We realiseerden al tientallen renovatieprojecten. Hieronder vindt u een kleine greep uit ons recente werk, telkens met de situatie voor en na onze aanpak.",
  "before": "VOOR",
  "after": "NA",
  "labels": [
    "Woonkamer",
    "Keuken",
    "Badkamer",
    "Trap"
  ]
};

export const categories: DienstenCategory[] = [
  {
    id: "uMEeGf09s",
    number: 1,
    slug: "algemene-bouw-en-totaalrenovatie",
    title: `Algemene bouw en totaalrenovatie`,
    intro: `Van een volledige woningrenovatie tot een gerichte ingreep: wij begeleiden uw project van eerste gesprek tot oplevering.`,
  },
  {
    id: "hAN_8AHsK",
    number: 2,
    slug: "ruwbouw-en-structurele-werken",
    title: `Ruwbouw en structurele werken`,
    intro: `De technische basis van elk bouw- of renovatieproject, van afbraak tot structurele aanpassingen.`,
  },
  {
    id: "IdDKJGNhr",
    number: 3,
    slug: "dak-gevel-en-isolatiewerken",
    title: `Dak-, gevel- en isolatiewerken`,
    intro: `Bescherm en isoleer uw woning met dak-, gevel- en waterdichtingswerken die op elkaar zijn afgestemd.`,
  },
  {
    id: "vukFiRLgK",
    number: 4,
    slug: "binnenafwerking",
    title: `Binnenafwerking`,
    intro: `De afwerking die uw interieur zijn definitieve vorm, kleur en karakter geeft.`,
  },
  {
    id: "J7e39lpVT",
    number: 5,
    slug: "elektriciteit-verlichting-en-zonne-energie",
    title: `Elektriciteit, verlichting en zonne-energie`,
    intro: `Elektrische installaties, verlichting en zonnepanelen, afgestemd op uw woning en uw verbruik.`,
  },
  {
    id: "TZzo8p72k",
    number: 6,
    slug: "sanitair-verwarming-warmtepompen-en-ventilatie",
    title: `Sanitair, verwarming, warmtepompen en ventilatie`,
    intro: `Water, warmte en lucht: de technieken die het comfort van uw woning bepalen.`,
  },
  {
    id: "y8bctIpzh",
    number: 7,
    slug: "badkamer-en-keukenrenovatie",
    title: `Badkamer- en keukenrenovatie`,
    intro: `De twee meest intensieve ruimtes van uw woning, van indeling tot laatste afwerkingsdetail.`,
  },
  {
    id: "ihEKnbyjU",
    number: 8,
    slug: "buitenwerken-en-afwatering",
    title: `Buitenwerken en afwatering`,
    intro: `Terrassen, opritten en een doordachte afwatering die uw buitenruimte en woning beschermen.`,
  },
  {
    id: "g7wJeNM0e",
    number: 9,
    slug: "projectcoordinatie",
    title: `Projectcoördinatie`,
    intro: `De planning, opvolging en communicatie die uw renovatie overzichtelijk en voorspelbaar houden.`,
  }
];

export const services: DienstItem[] = [
  {
    id: "vT20ai6aX",
    slug: "totaalrenovatie-van-woningen",
    categorySlug: "algemene-bouw-en-totaalrenovatie",
    title: `Totaalrenovatie van woningen`,
    shortDescription: `Een totaalrenovatie brengt verschillende bouw- en afwerkingswerken samen in één project. We starten met een gesprek over uw wensen, de huidige toestand van de woning en de manier waarop u de ruimtes wilt gebruiken. Daarna brengen we de nodige werkzaamheden in kaart, van voorbereidende werken en ruwbouw tot technieken en binnenafwerking. Door de volgorde vooraf te bespreken, kunnen keuzes over indeling, aansluitingen en materialen tijdig worden meegenomen in de planning.`,
    body: [
      [{ text: `Een ` }, { text: `totaalrenovatie`, bold: true }, { text: ` brengt verschillende bouw- en afwerkingswerken samen in één overkoepelend project. In plaats van losse werven apart te laten verlopen, wordt de volledige woning in kaart gebracht: van ruwbouw en technieken tot de laatste afwerkingslaag.` }],
      [{ text: `We starten altijd met een gesprek over uw wensen, de huidige toestand van de woning en de manier waarop u de ruimtes wilt gebruiken. Op basis daarvan brengen we de nodige werkzaamheden in kaart, van voorbereidende werken en ruwbouw tot technieken en binnenafwerking.` }],
      [{ text: `Door de volgorde vooraf te bespreken, kunnen keuzes over indeling, aansluitingen en materialen tijdig worden meegenomen in de planning. ` }, { text: `De exacte fasering hangt af van de omvang van uw project en wordt per woning afzonderlijk bekeken.`, italic: true }]
    ],
  },
  {
    id: "i5Iv_6wjb",
    slug: "gedeeltelijke-renovaties",
    categorySlug: "algemene-bouw-en-totaalrenovatie",
    title: `Gedeeltelijke renovaties`,
    shortDescription: `Wilt u niet de volledige woning aanpakken, maar één ruimte of bouwdeel vernieuwen? Ook voor een gerichte renovatie bekijken we samen wat nodig is. Dat kan gaan om bijvoorbeeld een badkamer, keuken, zolder, gevel of een deel van de binnenafwerking. We bespreken de bestaande situatie, de gewenste indeling en de aansluiting op de omliggende ruimtes. Zo krijgt u vooraf een duidelijk beeld van de werkzaamheden die binnen uw project passen.`,
    body: [
      [{ text: `Niet elk project vraagt om een totaalrenovatie. Wilt u niet de volledige woning aanpakken, maar één ruimte of bouwdeel vernieuwen? Ook voor een ` }, { text: `gerichte renovatie`, bold: true }, { text: ` bekijken we samen wat nodig is.` }],
      [{ text: `Dat kan gaan om bijvoorbeeld een badkamer, keuken, zolder, gevel of een deel van de binnenafwerking. We bespreken de bestaande situatie, de gewenste indeling en de aansluiting op de omliggende ruimtes die niet worden aangepakt.` }],
      [{ text: `Zo krijgt u vooraf een duidelijk beeld van de werkzaamheden die binnen uw project passen, ` }, { text: `zonder dat de rest van de woning onnodig wordt verstoord.`, italic: true }]
    ],
  },
  {
    id: "ZmeHxd9Vs",
    slug: "renovatie-van-appartementen-en-gebouwen",
    categorySlug: "algemene-bouw-en-totaalrenovatie",
    title: `Renovatie van appartementen en gebouwen`,
    shortDescription: `Bij de renovatie van een appartement of gebouw spelen zowel de functie van de ruimtes als de bestaande constructie een rol. We bespreken welke delen vernieuwd worden en houden rekening met gemeenschappelijke of bestaande bouwdelen die door de werken beïnvloed kunnen worden. De aanpak wordt afgestemd op de projectplannen, de toegang tot de werf en de gewenste afwerking. Zo kunnen de verschillende werkzaamheden overzichtelijk worden voorbereid en ingepland.`,
    body: [
      [{ text: `Bij de renovatie van een ` }, { text: `appartement of gebouw`, bold: true }, { text: ` spelen zowel de functie van de ruimtes als de bestaande constructie een rol. De context van een gedeeld gebouw vraagt vaak om een net iets andere aanpak dan bij een vrijstaande woning.` }],
      [{ text: `We bespreken welke delen vernieuwd worden en houden rekening met gemeenschappelijke of bestaande bouwdelen die door de werken beïnvloed kunnen worden, zoals leidingen, dragende muren of gedeelde technische ruimtes.` }],
      [{ text: `De aanpak wordt afgestemd op de projectplannen, de toegang tot de werf en de gewenste afwerking. Zo kunnen de werkzaamheden overzichtelijk worden voorbereid, ` }, { text: `ook wanneer er met een syndicus of mede-eigenaars moet worden afgestemd.`, italic: true }]
    ],
  },
  {
    id: "YKnFAq7dw",
    slug: "verbouwingen-en-herindeling",
    categorySlug: "algemene-bouw-en-totaalrenovatie",
    title: `Verbouwingen en herindeling`,
    shortDescription: `Een andere indeling kan een woning beter laten aansluiten op uw dagelijkse leven. We bespreken welke ruimtes u wilt vergroten, verbinden of anders gebruiken en bekijken welke voorbereidende werken daarbij horen. Ook aansluitingen voor elektriciteit, sanitair, verwarming en verlichting nemen we mee in de bespreking. Bij aanpassingen aan dragende onderdelen wordt de uitvoering afgestemd op de plannen en het advies van de betrokken bouwkundige deskundigen.`,
    body: [
      [{ text: `Een andere ` }, { text: `indeling`, bold: true }, { text: ` kan een woning beter laten aansluiten op uw dagelijkse leven. Een verbouwing gaat vaak verder dan louter afwerking: ruimtes worden samengevoegd, vergroot of krijgen een nieuwe functie.` }],
      [{ text: `We bespreken welke ruimtes u wilt vergroten, verbinden of anders gebruiken en bekijken welke voorbereidende werken daarbij horen. Ook aansluitingen voor elektriciteit, sanitair, verwarming en verlichting nemen we mee in de bespreking.` }],
      [{ text: `Bij aanpassingen aan dragende onderdelen wordt de uitvoering afgestemd op de plannen en het advies van de betrokken bouwkundige deskundigen. ` }, { text: `Structurele ingrepen vragen altijd een voorafgaande technische beoordeling.`, italic: true }]
    ],
  },
  {
    id: "T7bOJ8uY3",
    slug: "voorbereiding-en-planning-van-renovatiewerken",
    categorySlug: "algemene-bouw-en-totaalrenovatie",
    title: `Voorbereiding en planning van renovatiewerken`,
    shortDescription: `Een goede voorbereiding helpt om tijdens de renovatie duidelijke keuzes te maken. We bespreken de gewenste materialen en afwerking, de praktische omstandigheden op de werf en de volgorde van de werkzaamheden. Ook bekijken we welke werken afhankelijk zijn van eerdere stappen, zoals installaties vóór het sluiten van wanden of afwerking na voorbereidende werken. Zo weet u welke beslissingen nodig zijn en hoe het project verder wordt opgebouwd.`,
    body: [
      [{ text: `Een goede ` }, { text: `voorbereiding`, bold: true }, { text: ` helpt om tijdens de renovatie duidelijke keuzes te maken, in plaats van beslissingen onder tijdsdruk te moeten nemen.` }],
      [{ text: `We bespreken de gewenste materialen en afwerking, de praktische omstandigheden op de werf en de volgorde van de werkzaamheden. Ook bekijken we welke werken afhankelijk zijn van eerdere stappen, zoals installaties vóór het sluiten van wanden of afwerking na voorbereidende werken.` }],
      [{ text: `Zo weet u welke beslissingen nodig zijn en hoe het project verder wordt opgebouwd. ` }, { text: `Een heldere planning vooraf voorkomt vertragingen en onverwachte meerkosten tijdens de uitvoering.`, italic: true }]
    ],
  },
  {
    id: "uy8oZVebf",
    slug: "afbraak-en-voorbereidende-werken",
    categorySlug: "ruwbouw-en-structurele-werken",
    title: `Afbraak- en voorbereidende werken`,
    shortDescription: `Voor nieuwe bouw- of renovatiewerken moeten soms bestaande onderdelen worden verwijderd. We bespreken vooraf wat wordt afgebroken, welke delen behouden blijven en hoe de ruimte wordt voorbereid op de volgende fase. Daarbij houden we rekening met bestaande leidingen, doorgangen en oppervlakken die tijdens de werken bescherming vragen. Een zorgvuldige voorbereiding maakt het makkelijker om de daaropvolgende ruwbouw, technieken en afwerking op elkaar te laten aansluiten.`,
    body: [
      [{ text: `Voor nieuwe bouw- of renovatiewerken moeten soms bestaande onderdelen worden verwijderd. ` }, { text: `Afbraakwerken`, bold: true }, { text: ` vormen vaak de eerste zichtbare stap van een renovatie.` }],
      [{ text: `We bespreken vooraf wat wordt afgebroken, welke delen behouden blijven en hoe de ruimte wordt voorbereid op de volgende fase. Daarbij houden we rekening met bestaande leidingen, doorgangen en oppervlakken die tijdens de werken bescherming vragen.` }],
      [{ text: `Een zorgvuldige voorbereiding maakt het makkelijker om de daaropvolgende ruwbouw, technieken en afwerking op elkaar te laten aansluiten. ` }, { text: `Een goede afbraakfase legt de basis voor een vlot verloop van de rest van het project.`, italic: true }]
    ],
  },
  {
    id: "w8SE9a4DX",
    slug: "metselwerken",
    categorySlug: "ruwbouw-en-structurele-werken",
    title: `Metselwerken`,
    shortDescription: `Metselwerken kunnen nodig zijn voor nieuwe binnenmuren, herstellingen of aanpassingen aan de indeling. We bekijken de plannen en de bestaande constructie en stemmen de uitvoering af op openingen, aansluitingen en de afwerking die later volgt. Zo sluiten het metselwerk en de volgende bouwfasen goed op elkaar aan. De precieze omvang en materiaalkeuze worden vooraf besproken in functie van het project.`,
    body: [
      [{ text: `Metselwerken`, bold: true }, { text: ` kunnen nodig zijn voor nieuwe binnenmuren, herstellingen of aanpassingen aan de indeling van uw woning.` }],
      [{ text: `We bekijken de plannen en de bestaande constructie en stemmen de uitvoering af op openingen, aansluitingen en de afwerking die later volgt. Zo sluiten het metselwerk en de volgende bouwfasen goed op elkaar aan.` }],
      [{ text: `De precieze omvang en materiaalkeuze worden vooraf besproken in functie van het project. ` }, { text: `De keuze van bakstenen of blokken hangt af van de functie van de muur en de gewenste afwerking.`, italic: true }]
    ],
  },
  {
    id: "AnByNh8Xk",
    slug: "binnenmuren-en-openingen",
    categorySlug: "ruwbouw-en-structurele-werken",
    title: `Binnenmuren en openingen`,
    shortDescription: `Een binnenmuur verplaatsen, vernieuwen of voorzien van een nieuwe opening kan de indeling van een woning veranderen. We bespreken de gewenste doorgangen en de aansluiting op vloeren, plafonds en aangrenzende muren. Ook houden we rekening met aanwezige leidingen en installaties. Wanneer de ingreep mogelijk een dragend onderdeel raakt, wordt de aanpak afgestemd op de plannen en de nodige beoordeling door de betrokken deskundige.`,
    body: [
      [{ text: `Een binnenmuur verplaatsen, vernieuwen of voorzien van een nieuwe ` }, { text: `opening`, bold: true }, { text: ` kan de indeling van een woning ingrijpend veranderen.` }],
      [{ text: `We bespreken de gewenste doorgangen en de aansluiting op vloeren, plafonds en aangrenzende muren. Ook houden we rekening met aanwezige leidingen en installaties die door de muur lopen.` }],
      [{ text: `Wanneer de ingreep mogelijk een dragend onderdeel raakt, wordt de aanpak afgestemd op de plannen en de nodige beoordeling door de betrokken deskundige. ` }, { text: `Bij twijfel over de dragende functie van een muur wordt altijd eerst een technische beoordeling gevraagd.`, italic: true }]
    ],
  },
  {
    id: "npO8Hpx4N",
    slug: "vloer-en-betonwerken",
    categorySlug: "ruwbouw-en-structurele-werken",
    title: `Vloer- en betonwerken`,
    shortDescription: `Vloer- en betonwerken vormen vaak de basis voor verdere opbouw of afwerking. We bespreken de bestaande ondergrond, de gewenste opbouw en de aansluiting op aangrenzende bouwdelen. Ook houden we rekening met leidingen of andere voorzieningen die in of onder de vloer moeten worden opgenomen. De voorbereiding en uitvoering worden afgestemd op de plannen, zodat de volgende werkzaamheden op een geschikte basis kunnen starten.`,
    body: [
      [{ text: `Vloer- en betonwerken`, bold: true }, { text: ` vormen vaak de basis voor verdere opbouw of afwerking binnen een renovatie- of bouwproject.` }],
      [{ text: `We bespreken de bestaande ondergrond, de gewenste opbouw en de aansluiting op aangrenzende bouwdelen. Ook houden we rekening met leidingen of andere voorzieningen die in of onder de vloer moeten worden opgenomen.` }],
      [{ text: `De voorbereiding en uitvoering worden afgestemd op de plannen, zodat de volgende werkzaamheden op een geschikte basis kunnen starten. ` }, { text: `Een vlakke, stabiele ondergrond is essentieel voor een duurzame vloerafwerking.`, italic: true }]
    ],
  },
  {
    id: "G3BJj7Bip",
    slug: "structurele-aanpassingen",
    categorySlug: "ruwbouw-en-structurele-werken",
    title: `Structurele aanpassingen`,
    shortDescription: `Bij structurele aanpassingen is een duidelijke technische voorbereiding belangrijk. Dat geldt bijvoorbeeld voor wijzigingen aan dragende muren, vloerconstructies of andere onderdelen die de stabiliteit van het gebouw beïnvloeden. We stemmen de uitvoering af op de plannen en, wanneer dat voor het project nodig is, op het advies van een architect of studiebureau. Zo is vooraf duidelijk welke voorbereiding vereist is en welke werkzaamheden binnen de opdracht vallen.`,
    body: [
      [{ text: `Bij ` }, { text: `structurele aanpassingen`, bold: true }, { text: ` is een duidelijke technische voorbereiding belangrijk, zeker wanneer de stabiliteit van het gebouw in het spel is.` }],
      [{ text: `Dat geldt bijvoorbeeld voor wijzigingen aan dragende muren, vloerconstructies of andere onderdelen die de stabiliteit van het gebouw beïnvloeden. We stemmen de uitvoering af op de plannen en, wanneer dat voor het project nodig is, op het advies van een architect of studiebureau.` }],
      [{ text: `Zo is vooraf duidelijk welke voorbereiding vereist is en welke werkzaamheden binnen de opdracht vallen. ` }, { text: `Structurele ingrepen worden nooit zonder voorafgaande technische beoordeling uitgevoerd.`, italic: true }]
    ],
  },
  {
    id: "y7wHK6RmD",
    slug: "ondersteunings-en-verstevigingswerken",
    categorySlug: "ruwbouw-en-structurele-werken",
    title: `Ondersteunings- en verstevigingswerken`,
    shortDescription: `Sommige renovaties vragen om tijdelijke ondersteuning of een plaatselijke versteviging van bestaande constructiedelen. De juiste aanpak hangt af van de toestand van het gebouw en de aard van de geplande werken. We bespreken dit op basis van de projectinformatie en stemmen de uitvoering af met de betrokken bouwkundige deskundigen. Zo kunnen de voorbereidende en structurele stappen zorgvuldig worden opgenomen in de planning.`,
    body: [
      [{ text: `Sommige renovaties vragen om tijdelijke ` }, { text: `ondersteuning`, bold: true }, { text: ` of een plaatselijke versteviging van bestaande constructiedelen.` }],
      [{ text: `De juiste aanpak hangt af van de toestand van het gebouw en de aard van de geplande werken. We bespreken dit op basis van de projectinformatie en stemmen de uitvoering af met de betrokken bouwkundige deskundigen.` }],
      [{ text: `Zo kunnen de voorbereidende en structurele stappen zorgvuldig worden opgenomen in de planning. ` }, { text: `Veiligheid tijdens de uitvoering staat bij ondersteuningswerken steeds voorop.`, italic: true }]
    ],
  },
  {
    id: "FWDErDkNt",
    slug: "dakrenovatie",
    categorySlug: "dak-gevel-en-isolatiewerken",
    title: `Dakrenovatie`,
    shortDescription: `Een dakrenovatie begint met inzicht in de bestaande dakopbouw en de gewenste vernieuwing. We bespreken welke dakwerken nodig zijn en houden rekening met aansluitingen rond schoorstenen, dakramen, goten en gevels. Wanneer ook isolatie of zonnepanelen gepland zijn, stemmen we de volgorde van de werkzaamheden daarop af. Zo worden dak en aansluitende onderdelen als één geheel bekeken en weet u vooraf welke werken in het project zijn opgenomen.`,
    body: [
      [{ text: `Een ` }, { text: `dakrenovatie`, bold: true }, { text: ` begint met inzicht in de bestaande dakopbouw en de gewenste vernieuwing.` }],
      [{ text: `We bespreken welke dakwerken nodig zijn en houden rekening met aansluitingen rond schoorstenen, dakramen, goten en gevels. Wanneer ook isolatie of zonnepanelen gepland zijn, stemmen we de volgorde van de werkzaamheden daarop af.` }],
      [{ text: `Zo worden dak en aansluitende onderdelen als één geheel bekeken en weet u vooraf welke werken in het project zijn opgenomen. ` }, { text: `Een geïntegreerde aanpak voorkomt dat latere werken elkaar tegenwerken.`, italic: true }]
    ],
  },
  {
    id: "FiE_vhjrf",
    slug: "dakisolatie",
    categorySlug: "dak-gevel-en-isolatiewerken",
    title: `Dakisolatie`,
    shortDescription: `Dakisolatie kan deel uitmaken van een bredere renovatie of van een gerichte verbetering van de woning. We bekijken de bestaande dakopbouw en bespreken welke isolatiewerken binnen de opdracht passen. Daarbij is ook aandacht nodig voor aansluitingen, afwerking en ventilatie van de constructie. De geschikte uitvoering hangt af van het type dak en de bestaande toestand; daarom worden materiaalkeuze en opbouw vooraf besproken.`,
    body: [
      [{ text: `Dakisolatie`, bold: true }, { text: ` kan deel uitmaken van een bredere renovatie of van een gerichte verbetering van de energieprestatie van uw woning.` }],
      [{ text: `We bekijken de bestaande dakopbouw en bespreken welke isolatiewerken binnen de opdracht passen. Daarbij is ook aandacht nodig voor aansluitingen, afwerking en ventilatie van de constructie.` }],
      [{ text: `De geschikte uitvoering hangt af van het type dak en de bestaande toestand; daarom worden materiaalkeuze en opbouw vooraf besproken. ` }, { text: `Een goed geïsoleerd dak draagt sterk bij aan het wooncomfort doorheen het jaar.`, italic: true }]
    ],
  },
  {
    id: "vbNbzQmNu",
    slug: "gevelrenovatie",
    categorySlug: "dak-gevel-en-isolatiewerken",
    title: `Gevelrenovatie`,
    shortDescription: `Een gevelrenovatie kan het uitzicht van een gebouw vernieuwen en bestaande gevelonderdelen herstellen of afwerken. We bekijken de huidige gevel en bespreken de gewenste uitstraling en de werkzaamheden die daarbij horen. Ramen, deuren, dorpels en andere aansluitingen worden meegenomen in de voorbereiding. Zo sluit de gekozen gevelafwerking aan op de woning en op de bouwdelen eromheen.`,
    body: [
      [{ text: `Een ` }, { text: `gevelrenovatie`, bold: true }, { text: ` kan het uitzicht van een gebouw vernieuwen en bestaande gevelonderdelen herstellen of afwerken.` }],
      [{ text: `We bekijken de huidige gevel en bespreken de gewenste uitstraling en de werkzaamheden die daarbij horen. Ramen, deuren, dorpels en andere aansluitingen worden meegenomen in de voorbereiding.` }],
      [{ text: `Zo sluit de gekozen gevelafwerking aan op de woning en op de bouwdelen eromheen. ` }, { text: `De keuze van het gevelmateriaal bepaalt mee het onderhoud op lange termijn.`, italic: true }]
    ],
  },
  {
    id: "Nqq3v7Wdz",
    slug: "gevelisolatie",
    categorySlug: "dak-gevel-en-isolatiewerken",
    title: `Gevelisolatie`,
    shortDescription: `Bij gevelisolatie bekijken we eerst de bestaande gevel, de beschikbare opbouw en de gewenste afwerking. We bespreken hoe de isolatie aansluit op ramen, deuren, dakrand en eventuele plint. Een doorlopende aansluiting tussen bouwdelen verdient aandacht om onderbrekingen in de isolatieschil te beperken. De geschikte oplossing hangt af van de woning, de beschikbare ruimte en de gekozen gevelafwerking.`,
    body: [
      [{ text: `Bij ` }, { text: `gevelisolatie`, bold: true }, { text: ` bekijken we eerst de bestaande gevel, de beschikbare opbouw en de gewenste afwerking.` }],
      [{ text: `We bespreken hoe de isolatie aansluit op ramen, deuren, dakrand en eventuele plint. Een doorlopende aansluiting tussen bouwdelen verdient aandacht om onderbrekingen in de isolatieschil te beperken.` }],
      [{ text: `De geschikte oplossing hangt af van de woning, de beschikbare ruimte en de gekozen gevelafwerking. ` }, { text: `Koudebruggen worden zoveel mogelijk vermeden door aansluitingen zorgvuldig uit te werken.`, italic: true }]
    ],
  },
  {
    id: "ubiVXBNq4",
    slug: "waterdichting-en-dakdetails",
    categorySlug: "dak-gevel-en-isolatiewerken",
    title: `Waterdichting en dakdetails`,
    shortDescription: `Waterdichting vraagt bijzondere aandacht op plaatsen waar verschillende bouwdelen samenkomen. We bekijken onder meer dakranden, doorvoeren, aansluitingen en overgangen naar gevels of ramen. Daarna bespreken we welke voorbereidende en afwerkingswerken nodig zijn. Door deze details mee te nemen in het project, kunnen de gekozen materialen en de uitvoering op elkaar worden afgestemd.`,
    body: [
      [{ text: `Waterdichting`, bold: true }, { text: ` vraagt bijzondere aandacht op plaatsen waar verschillende bouwdelen samenkomen.` }],
      [{ text: `We bekijken onder meer dakranden, doorvoeren, aansluitingen en overgangen naar gevels of ramen. Daarna bespreken we welke voorbereidende en afwerkingswerken nodig zijn.` }],
      [{ text: `Door deze details mee te nemen in het project, kunnen de gekozen materialen en de uitvoering op elkaar worden afgestemd. ` }, { text: `Net deze kleine details bepalen vaak of een dak op lange termijn waterdicht blijft.`, italic: true }]
    ],
  },
  {
    id: "K3QN7ZYGV",
    slug: "dakramen-en-aansluitingen",
    categorySlug: "dak-gevel-en-isolatiewerken",
    title: `Dakramen en aansluitingen`,
    shortDescription: `Bij het plaatsen of vernieuwen van dakramen zijn zowel de dakopening als de aansluiting met de dakopbouw van belang. We bespreken de gewenste positie, de afwerking aan binnen- en buitenzijde en de relatie met eventuele isolatiewerken. De uitvoering wordt afgestemd op het type dak en de bestaande constructie. Zo kunnen de raamplaatsing en de omliggende afwerking als samenhangend onderdeel van de renovatie worden gepland.`,
    body: [
      [{ text: `Bij het plaatsen of vernieuwen van ` }, { text: `dakramen`, bold: true }, { text: ` zijn zowel de dakopening als de aansluiting met de dakopbouw van belang.` }],
      [{ text: `We bespreken de gewenste positie, de afwerking aan binnen- en buitenzijde en de relatie met eventuele isolatiewerken. De uitvoering wordt afgestemd op het type dak en de bestaande constructie.` }],
      [{ text: `Zo kunnen de raamplaatsing en de omliggende afwerking als samenhangend onderdeel van de renovatie worden gepland. ` }, { text: `Een correcte aansluiting rond het dakraam is bepalend voor de waterdichtheid.`, italic: true }]
    ],
  },
  {
    id: "mMZTRw1Zc",
    slug: "binnenwanden-en-gyproc",
    categorySlug: "binnenafwerking",
    title: `Binnenwanden en Gyproc`,
    shortDescription: `Met binnenwanden in gipskarton kunnen ruimtes opnieuw worden ingedeeld of bestaande wanden netjes worden afgewerkt. We bespreken de gewenste indeling, de doorgangen en de aansluitingen met technieken zoals elektriciteit en ventilatie. Ook de afwerkingsgraad wordt vooraf afgestemd, zodat de wand klaar is voor de volgende stap, zoals pleister- of schilderwerk. De opbouw wordt gekozen in functie van de ruimte en de projectafspraken.`,
    body: [
      [{ text: `Met ` }, { text: `binnenwanden in gipskarton`, bold: true }, { text: ` kunnen ruimtes opnieuw worden ingedeeld of bestaande wanden netjes worden afgewerkt.` }],
      [{ text: `We bespreken de gewenste indeling, de doorgangen en de aansluitingen met technieken zoals elektriciteit en ventilatie. Ook de afwerkingsgraad wordt vooraf afgestemd, zodat de wand klaar is voor de volgende stap, zoals pleister- of schilderwerk.` }],
      [{ text: `De opbouw wordt gekozen in functie van de ruimte en de projectafspraken. ` }, { text: `Voor vochtige ruimtes zoals badkamers wordt een aangepaste plaatopbouw gebruikt.`, italic: true }]
    ],
  },
  {
    id: "YebbqoDTE",
    slug: "plafonds-en-verlaagde-plafonds",
    categorySlug: "binnenafwerking",
    title: `Plafonds en verlaagde plafonds`,
    shortDescription: `Een vernieuwd of verlaagd plafond kan leidingen en technische onderdelen opnemen en tegelijk een verzorgde afwerking bieden. We bespreken de gewenste hoogte, de plaats van lichtpunten en de aansluiting op muren en bestaande installaties. Voor de uitvoering bekijken we welke voorbereiding nodig is en hoe het plafond aansluit op de rest van de ruimte. Zo worden techniek en afwerking tijdig op elkaar afgestemd.`,
    body: [
      [{ text: `Een vernieuwd of ` }, { text: `verlaagd plafond`, bold: true }, { text: ` kan leidingen en technische onderdelen opnemen en tegelijk een verzorgde afwerking bieden.` }],
      [{ text: `We bespreken de gewenste hoogte, de plaats van lichtpunten en de aansluiting op muren en bestaande installaties. Voor de uitvoering bekijken we welke voorbereiding nodig is en hoe het plafond aansluit op de rest van de ruimte.` }],
      [{ text: `Zo worden techniek en afwerking tijdig op elkaar afgestemd. ` }, { text: `De beschikbare plafondhoogte bepaalt mee welke oplossing haalbaar is.`, italic: true }]
    ],
  },
  {
    id: "e6KKLHOuj",
    slug: "pleisterwerken",
    categorySlug: "binnenafwerking",
    title: `Pleisterwerken`,
    shortDescription: `Pleisterwerk zorgt voor een egale basis voor verdere wand- en plafondafwerking. We bekijken de ondergrond en bespreken welke voorbereidende behandeling nodig is voordat het pleisterwerk wordt aangebracht. Ook de overgang naar hoeken, ramen, deuren en andere materialen krijgt aandacht. Een geschikte voorbereiding helpt om de afwerking goed te laten aansluiten op de volgende fase, zoals schilderwerk of tegelwerk.`,
    body: [
      [{ text: `Pleisterwerk`, bold: true }, { text: ` zorgt voor een egale basis voor verdere wand- en plafondafwerking.` }],
      [{ text: `We bekijken de ondergrond en bespreken welke voorbereidende behandeling nodig is voordat het pleisterwerk wordt aangebracht. Ook de overgang naar hoeken, ramen, deuren en andere materialen krijgt aandacht.` }],
      [{ text: `Een geschikte voorbereiding helpt om de afwerking goed te laten aansluiten op de volgende fase, zoals schilderwerk of tegelwerk. ` }, { text: `Een egale pleisterlaag is de basis voor een strak eindresultaat.`, italic: true }]
    ],
  },
  {
    id: "uiqihPp1P",
    slug: "schilderwerken",
    categorySlug: "binnenafwerking",
    title: `Schilderwerken`,
    shortDescription: `Schilderwerken geven een ruimte haar uiteindelijke kleur en uitstraling. Vooraf bespreken we de gewenste kleuren en afwerking en bekijken we de toestand van de ondergrond. Waar nodig worden oppervlakken voorbereid zodat de verf netjes kan worden aangebracht. De planning wordt afgestemd op pleisterwerken, vloerafwerking en andere werkzaamheden, zodat de verschillende onderdelen elkaar niet onnodig hinderen.`,
    body: [
      [{ text: `Schilderwerken`, bold: true }, { text: ` geven een ruimte haar uiteindelijke kleur en uitstraling.` }],
      [{ text: `Vooraf bespreken we de gewenste kleuren en afwerking en bekijken we de toestand van de ondergrond. Waar nodig worden oppervlakken voorbereid zodat de verf netjes kan worden aangebracht.` }],
      [{ text: `De planning wordt afgestemd op pleisterwerken, vloerafwerking en andere werkzaamheden, zodat de verschillende onderdelen elkaar niet onnodig hinderen. ` }, { text: `Schilderwerk vormt doorgaans een van de laatste stappen in de afwerking.`, italic: true }]
    ],
  },
  {
    id: "Em_eduhVJ",
    slug: "vloerbekleding-en-tegelwerken",
    categorySlug: "binnenafwerking",
    title: `Vloerbekleding en tegelwerken`,
    shortDescription: `De keuze van vloerbekleding hangt af van de ruimte, het gebruik en de gewenste uitstraling. We bespreken de ondergrond, de overgang naar aangrenzende ruimtes en de aansluiting op deuren en plinten. Voor tegelwerken bekijken we ook het legpatroon en de voegen in relatie tot de ruimte. Een goede voorbereiding en een duidelijke materiaalkeuze helpen om de vloerafwerking mooi te laten aansluiten op het interieur.`,
    body: [
      [{ text: `De keuze van ` }, { text: `vloerbekleding`, bold: true }, { text: ` hangt af van de ruimte, het gebruik en de gewenste uitstraling.` }],
      [{ text: `We bespreken de ondergrond, de overgang naar aangrenzende ruimtes en de aansluiting op deuren en plinten. Voor tegelwerken bekijken we ook het legpatroon en de voegen in relatie tot de ruimte.` }],
      [{ text: `Een goede voorbereiding en een duidelijke materiaalkeuze helpen om de vloerafwerking mooi te laten aansluiten op het interieur. ` }, { text: `De ondergrond moet voldoende vlak en stabiel zijn voor een duurzaam resultaat.`, italic: true }]
    ],
  },
  {
    id: "fmRsrtZdW",
    slug: "deuren-en-binnenschrijnwerk",
    categorySlug: "binnenafwerking",
    title: `Deuren en binnenschrijnwerk`,
    shortDescription: `Binnendeuren en ander binnenschrijnwerk bepalen mee de afwerking en het praktische gebruik van een ruimte. We bespreken de gewenste deurtypes, draairichting, afmetingen en afwerking, voor zover die binnen de opdracht vallen. Ook de aansluiting op vloer, wand en omlijsting wordt meegenomen. Door deze keuzes tijdig vast te leggen, kunnen deuren en schrijnwerk goed worden ingepland tussen de andere afwerkingswerken.`,
    body: [
      [{ text: `Binnendeuren`, bold: true }, { text: ` en ander binnenschrijnwerk bepalen mee de afwerking en het praktische gebruik van een ruimte.` }],
      [{ text: `We bespreken de gewenste deurtypes, draairichting, afmetingen en afwerking, voor zover die binnen de opdracht vallen. Ook de aansluiting op vloer, wand en omlijsting wordt meegenomen.` }],
      [{ text: `Door deze keuzes tijdig vast te leggen, kunnen deuren en schrijnwerk goed worden ingepland tussen de andere afwerkingswerken. ` }, { text: `De juiste maatvoering voorkomt problemen bij de plaatsing achteraf.`, italic: true }]
    ],
  },
  {
    id: "WITifwtxR",
    slug: "elektrische-installaties-bij-renovatie",
    categorySlug: "elektriciteit-verlichting-en-zonne-energie",
    title: `Elektrische installaties bij renovatie`,
    shortDescription: `Bij een renovatie bekijken we eerst de bestaande elektrische installatie en de nieuwe indeling van de ruimtes. We bespreken waar aansluitpunten, schakelaars en andere voorzieningen gewenst zijn. De elektrische werkzaamheden worden afgestemd op de planning van wanden, plafonds, keuken, badkamer en andere technieken. Voor technische keuzes en de uitvoering wordt waar nodig afgestemd met de betrokken gespecialiseerde vakmensen.`,
    body: [
      [{ text: `Bij een renovatie bekijken we eerst de bestaande ` }, { text: `elektrische installatie`, bold: true }, { text: ` en de nieuwe indeling van de ruimtes.` }],
      [{ text: `We bespreken waar aansluitpunten, schakelaars en andere voorzieningen gewenst zijn. De elektrische werkzaamheden worden afgestemd op de planning van wanden, plafonds, keuken, badkamer en andere technieken.` }],
      [{ text: `Voor technische keuzes en de uitvoering wordt waar nodig afgestemd met de betrokken gespecialiseerde vakmensen. ` }, { text: `Een doordachte elektrische planning voorkomt dat later nog sleuven of doorbraken nodig zijn.`, italic: true }]
    ],
  },
  {
    id: "azPHt63XH",
    slug: "stopcontacten-schakelaars-en-aansluitpunten",
    categorySlug: "elektriciteit-verlichting-en-zonne-energie",
    title: `Stopcontacten, schakelaars en aansluitpunten`,
    shortDescription: `De plaats van stopcontacten en schakelaars bepaalt mee hoe praktisch een ruimte dagelijks werkt. We brengen samen met u in kaart waar toestellen, werkzones en lichtpunten komen. Daarbij houden we rekening met meubels, keukenopstelling en het gebruik van de ruimte. Door de aansluitpunten vroeg in de renovatieplanning te bespreken, kunnen ze worden meegenomen voordat wanden en afwerkingen worden gesloten.`,
    body: [
      [{ text: `De plaats van ` }, { text: `stopcontacten en schakelaars`, bold: true }, { text: ` bepaalt mee hoe praktisch een ruimte dagelijks werkt.` }],
      [{ text: `We brengen samen met u in kaart waar toestellen, werkzones en lichtpunten komen. Daarbij houden we rekening met meubels, keukenopstelling en het gebruik van de ruimte.` }],
      [{ text: `Door de aansluitpunten vroeg in de renovatieplanning te bespreken, kunnen ze worden meegenomen voordat wanden en afwerkingen worden gesloten. ` }, { text: `Achteraf aanpassingen doen is altijd ingrijpender dan vooraf goed plannen.`, italic: true }]
    ],
  },
  {
    id: "Fj31XE6np",
    slug: "binnen-en-buitenverlichting",
    categorySlug: "elektriciteit-verlichting-en-zonne-energie",
    title: `Binnen- en buitenverlichting`,
    shortDescription: `Verlichting kan een ruimte functioneel ondersteunen en tegelijk de gewenste sfeer creëren. We bespreken de functie van elke zone, de gewenste lichtpunten en de plaats van bediening. Voor buitenverlichting bekijken we ook de ligging en de aansluiting op de buitenruimte. De concrete keuzes worden afgestemd op het interieur, de elektrische installatie en de andere werkzaamheden binnen het project.`,
    body: [
      [{ text: `Verlichting`, bold: true }, { text: ` kan een ruimte functioneel ondersteunen en tegelijk de gewenste sfeer creëren.` }],
      [{ text: `We bespreken de functie van elke zone, de gewenste lichtpunten en de plaats van bediening. Voor buitenverlichting bekijken we ook de ligging en de aansluiting op de buitenruimte.` }],
      [{ text: `De concrete keuzes worden afgestemd op het interieur, de elektrische installatie en de andere werkzaamheden binnen het project. ` }, { text: `Goede verlichting combineert functionaliteit met sfeer.`, italic: true }]
    ],
  },
  {
    id: "yl_zsL001",
    slug: "zonnepanelen-en-omvormers",
    categorySlug: "elektriciteit-verlichting-en-zonne-energie",
    title: `Zonnepanelen en omvormers`,
    shortDescription: `Een fotovoltaïsch zonnepanelensysteem moet passen bij het dak en de elektrische installatie van het gebouw. We bespreken de beschikbare dakruimte, de bestaande toestand en de plaats voor de omvormer. De keuze en dimensionering van de installatie worden technisch beoordeeld op basis van het project. Daarna stemmen we de overeengekomen plaatsings- en aansluitingswerken af met de betrokken vakmensen.`,
    body: [
      [{ text: `Een fotovoltaïsch ` }, { text: `zonnepanelensysteem`, bold: true }, { text: ` moet passen bij het dak en de elektrische installatie van het gebouw.` }],
      [{ text: `We bespreken de beschikbare dakruimte, de bestaande toestand en de plaats voor de omvormer. De keuze en dimensionering van de installatie worden technisch beoordeeld op basis van het project.` }],
      [{ text: `Daarna stemmen we de overeengekomen plaatsings- en aansluitingswerken af met de betrokken vakmensen. ` }, { text: `De oriëntatie en helling van het dak hebben een grote invloed op het uiteindelijke rendement.`, italic: true }]
    ],
  },
  {
    id: "Ugu5CV7hi",
    slug: "elektrische-aansluiting-van-zonnepanelen",
    categorySlug: "elektriciteit-verlichting-en-zonne-energie",
    title: `Elektrische aansluiting van zonnepanelen`,
    shortDescription: `Voor de aansluiting van zonnepanelen bekijken we hoe het systeem aansluit op de bestaande elektrische installatie. We bespreken welke voorbereidende aanpassingen mogelijk nodig zijn en stemmen de werkzaamheden af met de betrokken specialist. Ook wordt vooraf bekeken welke controle of projectdocumentatie bij de oplevering hoort. Zo is duidelijk hoe de aansluiting binnen de volledige opdracht wordt opgevolgd.`,
    body: [
      [{ text: `Voor de ` }, { text: `aansluiting van zonnepanelen`, bold: true }, { text: ` bekijken we hoe het systeem aansluit op de bestaande elektrische installatie.` }],
      [{ text: `We bespreken welke voorbereidende aanpassingen mogelijk nodig zijn en stemmen de werkzaamheden af met de betrokken specialist. Ook wordt vooraf bekeken welke controle of projectdocumentatie bij de oplevering hoort.` }],
      [{ text: `Zo is duidelijk hoe de aansluiting binnen de volledige opdracht wordt opgevolgd. ` }, { text: `Een correcte keuring hoort bij elke nieuwe zonnepaneleninstallatie.`, italic: true }]
    ],
  },
  {
    id: "yPsSLrSRR",
    slug: "zonnepanelen-combineren-met-een-warmtepomp",
    categorySlug: "elektriciteit-verlichting-en-zonne-energie",
    title: `Zonnepanelen combineren met een warmtepomp`,
    shortDescription: `Zonnepanelen en een warmtepomp kunnen samen deel uitmaken van een renovatie- of energieproject. We bespreken beide installaties op hetzelfde moment, zodat planning, elektrische aansluitingen en verwarmingswerken op elkaar kunnen worden afgestemd. De technische configuratie hangt af van het gebouw, de gekozen toestellen en de beoordeling door de betrokken specialisten. Zo worden belangrijke keuzes tijdig in het project meegenomen.`,
    body: [
      [{ text: `Zonnepanelen en een ` }, { text: `warmtepomp`, bold: true }, { text: ` kunnen samen deel uitmaken van een renovatie- of energieproject.` }],
      [{ text: `We bespreken beide installaties op hetzelfde moment, zodat planning, elektrische aansluitingen en verwarmingswerken op elkaar kunnen worden afgestemd.` }],
      [{ text: `De technische configuratie hangt af van het gebouw, de gekozen toestellen en de beoordeling door de betrokken specialisten. ` }, { text: `Door beide systemen samen te bekijken, kan het elektrisch vermogen optimaal worden benut.`, italic: true }]
    ],
  },
  {
    id: "QiwjjSmTe",
    slug: "waterleidingen-en-sanitaire-installaties",
    categorySlug: "sanitair-verwarming-warmtepompen-en-ventilatie",
    title: `Waterleidingen en sanitaire installaties`,
    shortDescription: `Waterleidingen en sanitaire installaties worden afgestemd op de indeling en het gebruik van de ruimte. We bespreken de plaats van toestellen, kranen en aansluitpunten en bekijken hoe de leidingen aansluiten op de bestaande installatie. Bij een badkamer- of keukenrenovatie stemmen we deze werken af op meubels, tegelwerk en andere afwerkingen. Zo kunnen de technische voorbereidingen op het juiste moment worden ingepland.`,
    body: [
      [{ text: `Waterleidingen en sanitaire installaties`, bold: true }, { text: ` worden afgestemd op de indeling en het gebruik van de ruimte.` }],
      [{ text: `We bespreken de plaats van toestellen, kranen en aansluitpunten en bekijken hoe de leidingen aansluiten op de bestaande installatie. Bij een badkamer- of keukenrenovatie stemmen we deze werken af op meubels, tegelwerk en andere afwerkingen.` }],
      [{ text: `Zo kunnen de technische voorbereidingen op het juiste moment worden ingepland. ` }, { text: `Leidingwerk wordt steeds vóór de afwerking afgerond en getest.`, italic: true }]
    ],
  },
  {
    id: "XGCDf97Tu",
    slug: "afvoerleidingen-en-riolering",
    categorySlug: "sanitair-verwarming-warmtepompen-en-ventilatie",
    title: `Afvoerleidingen en riolering`,
    shortDescription: `Een goede afvoer begint bij een duidelijke indeling van toestellen en leidingen. We bekijken de bestaande situatie en bespreken welke aanpassingen nodig zijn voor de geplande badkamer, keuken of andere ruimte. Ook de aansluiting op de bestaande afvoer wordt meegenomen in de voorbereiding. De concrete uitvoering hangt af van de toestand ter plaatse en de projectvereisten; eventuele controle of keuring wordt vooraf afgestemd wanneer die van toepassing is.`,
    body: [
      [{ text: `Een goede ` }, { text: `afvoer`, bold: true }, { text: ` begint bij een duidelijke indeling van toestellen en leidingen.` }],
      [{ text: `We bekijken de bestaande situatie en bespreken welke aanpassingen nodig zijn voor de geplande badkamer, keuken of andere ruimte. Ook de aansluiting op de bestaande afvoer wordt meegenomen in de voorbereiding.` }],
      [{ text: `De concrete uitvoering hangt af van de toestand ter plaatse en de projectvereisten; eventuele controle of keuring wordt vooraf afgestemd wanneer die van toepassing is. ` }, { text: `Een correct afschot is essentieel voor een goed werkende afvoer.`, italic: true }]
    ],
  },
  {
    id: "TV8Est6FT",
    slug: "verwarmingsinstallaties",
    categorySlug: "sanitair-verwarming-warmtepompen-en-ventilatie",
    title: `Verwarmingsinstallaties`,
    shortDescription: `Bij aanpassingen aan een verwarmingsinstallatie bekijken we het bestaande systeem en de manier waarop het gebouw wordt verwarmd. We bespreken welke onderdelen behouden, vernieuwd of verder onderzocht moeten worden. Ook de relatie met radiatoren, vloerverwarming en de elektrische installatie komt aan bod. De gekozen werkzaamheden worden afgestemd met de betrokken vakmensen en met de andere renovatiewerken.`,
    body: [
      [{ text: `Bij aanpassingen aan een ` }, { text: `verwarmingsinstallatie`, bold: true }, { text: ` bekijken we het bestaande systeem en de manier waarop het gebouw wordt verwarmd.` }],
      [{ text: `We bespreken welke onderdelen behouden, vernieuwd of verder onderzocht moeten worden. Ook de relatie met radiatoren, vloerverwarming en de elektrische installatie komt aan bod.` }],
      [{ text: `De gekozen werkzaamheden worden afgestemd met de betrokken vakmensen en met de andere renovatiewerken. ` }, { text: `Een goed afgestemd systeem draagt bij aan comfort en energiezuinigheid.`, italic: true }]
    ],
  },
  {
    id: "AbYN2S5Q9",
    slug: "warmtepompen",
    categorySlug: "sanitair-verwarming-warmtepompen-en-ventilatie",
    title: `Warmtepompen`,
    shortDescription: `Een warmtepomp moet afgestemd zijn op de warmtebehoefte, de isolatie en het bestaande verwarmingssysteem van het gebouw. We bespreken de huidige installatie en de geplande renovatiewerken en brengen de nodige aansluitingen in kaart. Een gespecialiseerde vakman beoordeelt welke oplossing technisch past bij de woning. Daarna worden de overeengekomen installatie- en afwerkingswerken in de projectplanning opgenomen.`,
    body: [
      [{ text: `Een ` }, { text: `warmtepomp`, bold: true }, { text: ` moet afgestemd zijn op de warmtebehoefte, de isolatie en het bestaande verwarmingssysteem van het gebouw.` }],
      [{ text: `We bespreken de huidige installatie en de geplande renovatiewerken en brengen de nodige aansluitingen in kaart. Een gespecialiseerde vakman beoordeelt welke oplossing technisch past bij de woning.` }],
      [{ text: `Daarna worden de overeengekomen installatie- en afwerkingswerken in de projectplanning opgenomen. ` }, { text: `De isolatiegraad van de woning bepaalt mee welk type warmtepomp geschikt is.`, italic: true }]
    ],
  },
  {
    id: "UjqDYllZi",
    slug: "vloerverwarming-en-radiatoren",
    categorySlug: "sanitair-verwarming-warmtepompen-en-ventilatie",
    title: `Vloerverwarming en radiatoren`,
    shortDescription: `Vloerverwarming en radiatoren vormen het warmteafgiftesysteem van een woning en moeten passen bij de gekozen verwarmingsinstallatie. We bekijken welke onderdelen aanwezig zijn en bespreken of aanpassingen nodig zijn binnen de renovatie. Bij vloerverwarming is ook de opbouw van de vloer van belang; bij radiatoren spelen plaats en aansluiting een rol. De passende keuzes worden afgestemd op de woning en de technische beoordeling.`,
    body: [
      [{ text: `Vloerverwarming en radiatoren`, bold: true }, { text: ` vormen het warmteafgiftesysteem van een woning en moeten passen bij de gekozen verwarmingsinstallatie.` }],
      [{ text: `We bekijken welke onderdelen aanwezig zijn en bespreken of aanpassingen nodig zijn binnen de renovatie. Bij vloerverwarming is ook de opbouw van de vloer van belang; bij radiatoren spelen plaats en aansluiting een rol.` }],
      [{ text: `De passende keuzes worden afgestemd op de woning en de technische beoordeling. ` }, { text: `Vloerverwarming vraagt doorgaans meer voorbereidingstijd dan radiatoren.`, italic: true }]
    ],
  },
  {
    id: "Lwscr_2SL",
    slug: "ventilatie-en-hvac",
    categorySlug: "sanitair-verwarming-warmtepompen-en-ventilatie",
    title: `Ventilatie en HVAC`,
    shortDescription: `Ventilatie helpt om gebruikte binnenlucht af te voeren en verse lucht toe te voeren. Bij renovaties bekijken we hoe een ventilatiesysteem kan aansluiten op de indeling, de beschikbare ruimte en andere technieken. We bespreken de gewenste werkzaamheden en coördineren de nodige doorvoeren en aansluitingen met de betrokken vakmensen. Bij ingrijpende renovaties kunnen specifieke ventilatie-eisen gelden; de toepasselijke projectvereisten worden vooraf nagegaan.`,
    body: [
      [{ text: `Ventilatie`, bold: true }, { text: ` helpt om gebruikte binnenlucht af te voeren en verse lucht toe te voeren.` }],
      [{ text: `Bij renovaties bekijken we hoe een ventilatiesysteem kan aansluiten op de indeling, de beschikbare ruimte en andere technieken. We bespreken de gewenste werkzaamheden en coördineren de nodige doorvoeren en aansluitingen met de betrokken vakmensen.` }],
      [{ text: `Bij ingrijpende renovaties kunnen specifieke ventilatie-eisen gelden; de toepasselijke projectvereisten worden vooraf nagegaan. ` }, { text: `Goede ventilatie is net zo belangrijk als isolatie voor een gezond binnenklimaat.`, italic: true }]
    ],
  },
  {
    id: "M1qjm8w7Y",
    slug: "warmtepomp-combineren-met-zonnepanelen",
    categorySlug: "sanitair-verwarming-warmtepompen-en-ventilatie",
    title: `Warmtepomp combineren met zonnepanelen`,
    shortDescription: `Wanneer u een warmtepomp en zonnepanelen samen overweegt, is het nuttig om beide installaties vroeg in de renovatie te bespreken. We stemmen de planning en de betrokken elektrische en verwarmingsaansluitingen op elkaar af. De uiteindelijke configuratie wordt bepaald op basis van de kenmerken van het gebouw en de beoordeling door de betrokken specialisten. Zo kunnen de werken als één samenhangend project worden voorbereid.`,
    body: [
      [{ text: `Wanneer u een ` }, { text: `warmtepomp en zonnepanelen`, bold: true }, { text: ` samen overweegt, is het nuttig om beide installaties vroeg in de renovatie te bespreken.` }],
      [{ text: `We stemmen de planning en de betrokken elektrische en verwarmingsaansluitingen op elkaar af.` }],
      [{ text: `De uiteindelijke configuratie wordt bepaald op basis van de kenmerken van het gebouw en de beoordeling door de betrokken specialisten. ` }, { text: `Zo kunnen de werken als één samenhangend project worden voorbereid.`, italic: true }]
    ],
  },
  {
    id: "iipfsUpmX",
    slug: "badkamer-volledig-renoveren",
    categorySlug: "badkamer-en-keukenrenovatie",
    title: `Badkamer volledig renoveren`,
    shortDescription: `Een volledige badkamerrenovatie brengt afbraak, leidingen, sanitair, elektriciteit en afwerking samen. We bespreken eerst hoe u de ruimte wilt gebruiken en welke indeling daarbij past. Daarna bekijken we de bestaande aansluitingen, de gewenste toestellen en de materiaalkeuzes. De verschillende werkzaamheden worden in een logische volgorde gepland, zodat technische installaties en zichtbare afwerkingen goed op elkaar aansluiten.`,
    body: [
      [{ text: `Een ` }, { text: `volledige badkamerrenovatie`, bold: true }, { text: ` brengt afbraak, leidingen, sanitair, elektriciteit en afwerking samen.` }],
      [{ text: `We bespreken eerst hoe u de ruimte wilt gebruiken en welke indeling daarbij past. Daarna bekijken we de bestaande aansluitingen, de gewenste toestellen en de materiaalkeuzes.` }],
      [{ text: `De verschillende werkzaamheden worden in een logische volgorde gepland, zodat technische installaties en zichtbare afwerkingen goed op elkaar aansluiten. ` }, { text: `Een doordachte volgorde voorkomt dat afgewerkte onderdelen later weer opengebroken moeten worden.`, italic: true }]
    ],
  },
  {
    id: "z48h8n2Jb",
    slug: "sanitair-en-badkamerinstallaties",
    categorySlug: "badkamer-en-keukenrenovatie",
    title: `Sanitair en badkamerinstallaties`,
    shortDescription: `De keuze en plaatsing van sanitair bepalen mee het comfort en de bruikbaarheid van de badkamer. We bespreken de positie van douche, bad, wastafel en toilet en bekijken de bijbehorende water- en afvoeraansluitingen. Ook de ruimte voor onderhoud en de aansluiting op tegelwerk en meubels komen aan bod. Zo worden de installaties afgestemd op de indeling en de verdere afwerking.`,
    body: [
      [{ text: `De keuze en plaatsing van ` }, { text: `sanitair`, bold: true }, { text: ` bepalen mee het comfort en de bruikbaarheid van de badkamer.` }],
      [{ text: `We bespreken de positie van douche, bad, wastafel en toilet en bekijken de bijbehorende water- en afvoeraansluitingen. Ook de ruimte voor onderhoud en de aansluiting op tegelwerk en meubels komen aan bod.` }],
      [{ text: `Zo worden de installaties afgestemd op de indeling en de verdere afwerking. ` }, { text: `De plaatsing van sanitair bepaalt mee hoe ruim een badkamer aanvoelt.`, italic: true }]
    ],
  },
  {
    id: "WOu_XWeR3",
    slug: "inloopdouches-en-baden",
    categorySlug: "badkamer-en-keukenrenovatie",
    title: `Inloopdouches en baden`,
    shortDescription: `Bij de keuze voor een inloopdouche of bad bekijken we de beschikbare ruimte, de gewenste indeling en de aansluitingen. Voor een douche zijn onder meer de vloeropbouw, afwatering en aansluiting op de wandafwerking belangrijk. Bij een bad bespreken we de positie, de bereikbaarheid van aansluitingen en de omliggende afwerking. De technische uitwerking wordt afgestemd op de bestaande situatie en de gekozen materialen.`,
    body: [
      [{ text: `Bij de keuze voor een ` }, { text: `inloopdouche of bad`, bold: true }, { text: ` bekijken we de beschikbare ruimte, de gewenste indeling en de aansluitingen.` }],
      [{ text: `Voor een douche zijn onder meer de vloeropbouw, afwatering en aansluiting op de wandafwerking belangrijk. Bij een bad bespreken we de positie, de bereikbaarheid van aansluitingen en de omliggende afwerking.` }],
      [{ text: `De technische uitwerking wordt afgestemd op de bestaande situatie en de gekozen materialen. ` }, { text: `Een inloopdouche vraagt een nauwkeurig afschot richting de afvoer.`, italic: true }]
    ],
  },
  {
    id: "BPyxS5jk7",
    slug: "tegelwerken-in-badkamer-en-keuken",
    categorySlug: "badkamer-en-keukenrenovatie",
    title: `Tegelwerken in badkamer en keuken`,
    shortDescription: `Tegels beschermen wanden en vloeren en dragen sterk bij aan de uitstraling van badkamer of keuken. We bespreken formaat, kleur, legverband en de aansluitingen op toestellen, meubels en andere materialen. Ook de voorbereiding van de ondergrond en de plaats van snijranden en voegen worden meegenomen in de uitvoering. Zo ontstaat een afwerking die past bij de ruimte en het gekozen ontwerp.`,
    body: [
      [{ text: `Tegels`, bold: true }, { text: ` beschermen wanden en vloeren en dragen sterk bij aan de uitstraling van badkamer of keuken.` }],
      [{ text: `We bespreken formaat, kleur, legverband en de aansluitingen op toestellen, meubels en andere materialen. Ook de voorbereiding van de ondergrond en de plaats van snijranden en voegen worden meegenomen in de uitvoering.` }],
      [{ text: `Zo ontstaat een afwerking die past bij de ruimte en het gekozen ontwerp. ` }, { text: `Het legpatroon heeft een grote invloed op hoe groot een ruimte oogt.`, italic: true }]
    ],
  },
  {
    id: "xidK4tUlQ",
    slug: "keukenrenovatie-en-nieuwe-indeling",
    categorySlug: "badkamer-en-keukenrenovatie",
    title: `Keukenrenovatie en nieuwe indeling`,
    shortDescription: `Een keukenrenovatie begint met de manier waarop u de ruimte gebruikt. We bespreken de gewenste opstelling en bekijken hoe water, afvoer, elektriciteit en verlichting daarop moeten aansluiten. Ook de positie van toestellen, werkblad en opbergruimte kan invloed hebben op de voorbereidende werken. Door deze keuzes vooraf af te stemmen, kunnen installaties en afwerking volgens een duidelijke planning worden uitgevoerd.`,
    body: [
      [{ text: `Een ` }, { text: `keukenrenovatie`, bold: true }, { text: ` begint met de manier waarop u de ruimte gebruikt.` }],
      [{ text: `We bespreken de gewenste opstelling en bekijken hoe water, afvoer, elektriciteit en verlichting daarop moeten aansluiten. Ook de positie van toestellen, werkblad en opbergruimte kan invloed hebben op de voorbereidende werken.` }],
      [{ text: `Door deze keuzes vooraf af te stemmen, kunnen installaties en afwerking volgens een duidelijke planning worden uitgevoerd. ` }, { text: `De keukenopstelling bepaalt rechtstreeks waar leidingen en aansluitpunten moeten komen.`, italic: true }]
    ],
  },
  {
    id: "bZ_11VudR",
    slug: "elektrische-en-sanitaire-aansluitingen",
    categorySlug: "badkamer-en-keukenrenovatie",
    title: `Elektrische en sanitaire aansluitingen`,
    shortDescription: `Bij een badkamer- of keukenrenovatie moeten aansluitingen op de juiste plaats komen voor de gekozen toestellen en indeling. We brengen de bestaande situatie in kaart en bespreken welke aansluitpunten aangepast of vernieuwd moeten worden. De elektrische en sanitaire werkzaamheden worden afgestemd op de plaatsing van meubels, toestellen en afwerkingen. Zo kunnen technische voorbereidingen tijdig gebeuren en wordt onnodig herwerk beperkt.`,
    body: [
      [{ text: `Bij een badkamer- of keukenrenovatie moeten ` }, { text: `aansluitingen`, bold: true }, { text: ` op de juiste plaats komen voor de gekozen toestellen en indeling.` }],
      [{ text: `We brengen de bestaande situatie in kaart en bespreken welke aansluitpunten aangepast of vernieuwd moeten worden. De elektrische en sanitaire werkzaamheden worden afgestemd op de plaatsing van meubels, toestellen en afwerkingen.` }],
      [{ text: `Zo kunnen technische voorbereidingen tijdig gebeuren en wordt onnodig herwerk beperkt. ` }, { text: `Vroegtijdig afstemmen bespaart tijd en kosten tijdens de uitvoering.`, italic: true }]
    ],
  },
  {
    id: "G9l52H3VX",
    slug: "terrassen-en-verhardingen",
    categorySlug: "buitenwerken-en-afwatering",
    title: `Terrassen en verhardingen`,
    shortDescription: `Een terras of verharding moet passen bij het gebruik van de buitenruimte en aansluiten op de woning. We bespreken de gewenste afmetingen, materiaalkeuze en overgang naar deuren, paden of tuin. Ook de bestaande ondergrond en de afwatering worden in de voorbereiding meegenomen. Zo kan de uitvoering worden afgestemd op de omgeving en op het dagelijkse gebruik van de buitenruimte.`,
    body: [
      [{ text: `Een ` }, { text: `terras of verharding`, bold: true }, { text: ` moet passen bij het gebruik van de buitenruimte en aansluiten op de woning.` }],
      [{ text: `We bespreken de gewenste afmetingen, materiaalkeuze en overgang naar deuren, paden of tuin. Ook de bestaande ondergrond en de afwatering worden in de voorbereiding meegenomen.` }],
      [{ text: `Zo kan de uitvoering worden afgestemd op de omgeving en op het dagelijkse gebruik van de buitenruimte. ` }, { text: `Een correcte helling zorgt ervoor dat regenwater niet blijft staan.`, italic: true }]
    ],
  },
  {
    id: "oVLAFtYcI",
    slug: "opritten-en-tuinpaden",
    categorySlug: "buitenwerken-en-afwatering",
    title: `Opritten en tuinpaden`,
    shortDescription: `Bij een oprit of tuinpad spelen materiaal, belasting en aansluiting op de woning een rol. We bespreken hoe de ruimte wordt gebruikt en welke route of breedte gewenst is. Ook niveauverschillen, bestaande verhardingen en de afvoer van regenwater worden bekeken. De werkzaamheden worden afgestemd op de situatie ter plaatse en de gekozen afwerking.`,
    body: [
      [{ text: `Bij een ` }, { text: `oprit of tuinpad`, bold: true }, { text: ` spelen materiaal, belasting en aansluiting op de woning een rol.` }],
      [{ text: `We bespreken hoe de ruimte wordt gebruikt en welke route of breedte gewenst is. Ook niveauverschillen, bestaande verhardingen en de afvoer van regenwater worden bekeken.` }],
      [{ text: `De werkzaamheden worden afgestemd op de situatie ter plaatse en de gekozen afwerking. ` }, { text: `Een oprit voor voertuigen vraagt een andere opbouw dan een voetgangerspad.`, italic: true }]
    ],
  },
  {
    id: "No6zZyxYA",
    slug: "regenwaterafvoer",
    categorySlug: "buitenwerken-en-afwatering",
    title: `Regenwaterafvoer`,
    shortDescription: `Een goed geplande regenwaterafvoer helpt om neerslag op een passende manier rond de woning te beheren. We bekijken de bestaande afvoer en bespreken waar regenwater wordt opgevangen, afgevoerd of aangesloten. De aanpak kan afhangen van het rioleringsstelsel, het perceel en de plaatselijke voorschriften. Daarom worden de relevante projectvoorwaarden nagegaan voordat de werkzaamheden worden vastgelegd.`,
    body: [
      [{ text: `Een goed geplande ` }, { text: `regenwaterafvoer`, bold: true }, { text: ` helpt om neerslag op een passende manier rond de woning te beheren.` }],
      [{ text: `We bekijken de bestaande afvoer en bespreken waar regenwater wordt opgevangen, afgevoerd of aangesloten. De aanpak kan afhangen van het rioleringsstelsel, het perceel en de plaatselijke voorschriften.` }],
      [{ text: `Daarom worden de relevante projectvoorwaarden nagegaan voordat de werkzaamheden worden vastgelegd. ` }, { text: `Een hergebruik van regenwater kan in sommige gevallen ook interessant zijn.`, italic: true }]
    ],
  },
  {
    id: "UkVAkTz2I",
    slug: "afwatering-rond-de-woning",
    categorySlug: "buitenwerken-en-afwatering",
    title: `Afwatering rond de woning`,
    shortDescription: `Water dat rond de woning blijft staan, vraagt om een beoordeling van de omgeving, de verhardingen en de bestaande afvoer. We bekijken waar water zich verzamelt en bespreken welke aanpassingen binnen het project mogelijk zijn. Daarbij houden we rekening met de helling van terrassen of paden en met de aansluiting op regenwaterafvoer. De uiteindelijke oplossing wordt bepaald op basis van de plaatselijke situatie.`,
    body: [
      [{ text: `Water dat rond de woning blijft staan, vraagt om een beoordeling van de ` }, { text: `omgeving`, bold: true }, { text: `, de verhardingen en de bestaande afvoer.` }],
      [{ text: `We bekijken waar water zich verzamelt en bespreken welke aanpassingen binnen het project mogelijk zijn. Daarbij houden we rekening met de helling van terrassen of paden en met de aansluiting op regenwaterafvoer.` }],
      [{ text: `De uiteindelijke oplossing wordt bepaald op basis van de plaatselijke situatie. ` }, { text: `Blijvend vocht rond de funderingen kan op termijn schade veroorzaken.`, italic: true }]
    ],
  },
  {
    id: "qS_Rl8_aB",
    slug: "buitenmuren-en-gevelafwerking",
    categorySlug: "buitenwerken-en-afwatering",
    title: `Buitenmuren en gevelafwerking`,
    shortDescription: `Buitenmuren en gevelafwerking krijgen te maken met weer, vocht en temperatuurschommelingen. We bespreken de bestaande toestand en de gewenste vernieuwing, zoals herstel of een aangepaste afwerking. Ook aansluitingen rond ramen, deuren en dorpels worden meegenomen. Zo kan de buitenafwerking aansluiten bij het gebouw en bij eventuele andere gevel- of isolatiewerken.`,
    body: [
      [{ text: `Buitenmuren en gevelafwerking`, bold: true }, { text: ` krijgen te maken met weer, vocht en temperatuurschommelingen.` }],
      [{ text: `We bespreken de bestaande toestand en de gewenste vernieuwing, zoals herstel of een aangepaste afwerking. Ook aansluitingen rond ramen, deuren en dorpels worden meegenomen.` }],
      [{ text: `Zo kan de buitenafwerking aansluiten bij het gebouw en bij eventuele andere gevel- of isolatiewerken. ` }, { text: `Regelmatig onderhoud van de buitengevel verlengt de levensduur ervan.`, italic: true }]
    ],
  },
  {
    id: "gqqr1ah6m",
    slug: "renovatie-van-buitenruimtes",
    categorySlug: "buitenwerken-en-afwatering",
    title: `Renovatie van buitenruimtes`,
    shortDescription: `Een buitenruimte kan opnieuw worden ingericht om beter aan te sluiten op uw woning en dagelijkse gebruik. We bespreken welke delen u wilt vernieuwen, welke materialen passen en hoe terras, tuinpad en andere zones met elkaar verbonden worden. Ook de afwatering en overgang naar de woning worden meegenomen. De werkzaamheden worden afgestemd op de gekozen indeling en de omvang van het project.`,
    body: [
      [{ text: `Een ` }, { text: `buitenruimte`, bold: true }, { text: ` kan opnieuw worden ingericht om beter aan te sluiten op uw woning en dagelijkse gebruik.` }],
      [{ text: `We bespreken welke delen u wilt vernieuwen, welke materialen passen en hoe terras, tuinpad en andere zones met elkaar verbonden worden. Ook de afwatering en overgang naar de woning worden meegenomen.` }],
      [{ text: `De werkzaamheden worden afgestemd op de gekozen indeling en de omvang van het project. ` }, { text: `Een samenhangend ontwerp laat binnen en buiten vloeiend in elkaar overlopen.`, italic: true }]
    ],
  },
  {
    id: "VtMcxzQgK",
    slug: "planning-van-renovatiewerken",
    categorySlug: "projectcoordinatie",
    title: `Planning van renovatiewerken`,
    shortDescription: `Een renovatieplanning brengt de verschillende werkzaamheden en hun volgorde samen. We bespreken welke bouwfasen nodig zijn en welke werken eerst afgerond moeten worden voordat de volgende kunnen starten. Ook materiaalkeuzes en praktische omstandigheden op de werf kunnen invloed hebben op de planning. Door de stappen overzichtelijk af te stemmen, weet u wat u tijdens het project kunt verwachten.`,
    body: [
      [{ text: `Een ` }, { text: `renovatieplanning`, bold: true }, { text: ` brengt de verschillende werkzaamheden en hun volgorde samen.` }],
      [{ text: `We bespreken welke bouwfasen nodig zijn en welke werken eerst afgerond moeten worden voordat de volgende kunnen starten. Ook materiaalkeuzes en praktische omstandigheden op de werf kunnen invloed hebben op de planning.` }],
      [{ text: `Door de stappen overzichtelijk af te stemmen, weet u wat u tijdens het project kunt verwachten. ` }, { text: `Een realistische planning houdt rekening met levertermijnen en droogtijden.`, italic: true }]
    ],
  },
  {
    id: "V0r_Wmt3_",
    slug: "coordinatie-van-vakmensen",
    categorySlug: "projectcoordinatie",
    title: `Coördinatie van vakmensen`,
    shortDescription: `Wanneer verschillende vakmensen aan één project werken, is een goede onderlinge afstemming belangrijk. We bespreken wie bij de overeengekomen werkzaamheden betrokken is en stemmen de volgorde en praktische afspraken op elkaar af. Zo kunnen afhankelijkheden tussen bijvoorbeeld ruwbouw, technieken en afwerking tijdig worden meegenomen. Voor de werken binnen de opdracht heeft u een duidelijk aanspreekpunt.`,
    body: [
      [{ text: `Wanneer verschillende ` }, { text: `vakmensen`, bold: true }, { text: ` aan één project werken, is een goede onderlinge afstemming belangrijk.` }],
      [{ text: `We bespreken wie bij de overeengekomen werkzaamheden betrokken is en stemmen de volgorde en praktische afspraken op elkaar af. Zo kunnen afhankelijkheden tussen bijvoorbeeld ruwbouw, technieken en afwerking tijdig worden meegenomen.` }],
      [{ text: `Voor de werken binnen de opdracht heeft u een duidelijk aanspreekpunt. ` }, { text: `Eén aanspreekpunt maakt de opvolging van het project eenvoudiger.`, italic: true }]
    ],
  },
  {
    id: "P7tFb_2yM",
    slug: "afstemming-van-verschillende-bouwfasen",
    categorySlug: "projectcoordinatie",
    title: `Afstemming van verschillende bouwfasen`,
    shortDescription: `Elke bouwfase bereidt de volgende voor. Installaties moeten bijvoorbeeld ingepland zijn voordat wanden worden gesloten, terwijl schilder- en vloerwerken doorgaans volgen op de voorbereidende werkzaamheden. We brengen deze samenhang in kaart en stemmen de fasen af op de projectplanning. Zo worden belangrijke aansluitingen en keuzes niet pas op het laatste moment besproken.`,
    body: [
      [{ text: `Elke ` }, { text: `bouwfase`, bold: true }, { text: ` bereidt de volgende voor.` }],
      [{ text: `Installaties moeten bijvoorbeeld ingepland zijn voordat wanden worden gesloten, terwijl schilder- en vloerwerken doorgaans volgen op de voorbereidende werkzaamheden. We brengen deze samenhang in kaart en stemmen de fasen af op de projectplanning.` }],
      [{ text: `Zo worden belangrijke aansluitingen en keuzes niet pas op het laatste moment besproken. ` }, { text: `De juiste volgorde van werken voorkomt kostbaar herwerk.`, italic: true }]
    ],
  },
  {
    id: "VteeGjLuR",
    slug: "opvolging-van-de-werkzaamheden",
    categorySlug: "projectcoordinatie",
    title: `Opvolging van de werkzaamheden`,
    shortDescription: `Tijdens de uitvoering volgen we de overeengekomen werkzaamheden op en bespreken we de voortgang met u. Als er een praktische keuze nodig is of een aandachtspunt invloed heeft op de planning, stemmen we dit tijdig af. Zo blijft duidelijk welke onderdelen zijn uitgevoerd en welke stappen nog volgen. De opvolging richt zich op de werkzaamheden die binnen de projectopdracht vallen.`,
    body: [
      [{ text: `Tijdens de uitvoering volgen we de overeengekomen werkzaamheden op en bespreken we de ` }, { text: `voortgang`, bold: true }, { text: ` met u.` }],
      [{ text: `Als er een praktische keuze nodig is of een aandachtspunt invloed heeft op de planning, stemmen we dit tijdig af. Zo blijft duidelijk welke onderdelen zijn uitgevoerd en welke stappen nog volgen.` }],
      [{ text: `De opvolging richt zich op de werkzaamheden die binnen de projectopdracht vallen. ` }, { text: `Regelmatige opvolging houdt het project overzichtelijk voor beide partijen.`, italic: true }]
    ],
  },
  {
    id: "btIP8Xeba",
    slug: "communicatie-tijdens-het-project",
    categorySlug: "projectcoordinatie",
    title: `Communicatie tijdens het project`,
    shortDescription: `Heldere communicatie maakt het makkelijker om keuzes en voortgang tijdens een renovatie te volgen. We bespreken de planning, de uitgevoerde werkzaamheden en eventuele aandachtspunten op een begrijpelijke manier. Ook zorgen we ervoor dat vragen over de opdracht op het juiste moment aan bod komen. Zo weet u bij wie u terechtkunt en welke beslissingen nodig zijn voor de volgende fase.`,
    body: [
      [{ text: `Heldere ` }, { text: `communicatie`, bold: true }, { text: ` maakt het makkelijker om keuzes en voortgang tijdens een renovatie te volgen.` }],
      [{ text: `We bespreken de planning, de uitgevoerde werkzaamheden en eventuele aandachtspunten op een begrijpelijke manier. Ook zorgen we ervoor dat vragen over de opdracht op het juiste moment aan bod komen.` }],
      [{ text: `Zo weet u bij wie u terechtkunt en welke beslissingen nodig zijn voor de volgende fase. ` }, { text: `Goede communicatie voorkomt misverstanden tijdens de uitvoering.`, italic: true }]
    ],
  },
  {
    id: "zRexMYUee",
    slug: "oplevering-en-projectoverdracht",
    categorySlug: "projectcoordinatie",
    title: `Oplevering en projectoverdracht`,
    shortDescription: `Bij de afronding bekijken we samen de overeengekomen werkzaamheden en bespreken we eventuele resterende aandachtspunten. Ook wordt duidelijk welke projectinformatie of documentatie beschikbaar is voor overdracht. Zo krijgt u een overzicht van de uitgevoerde onderdelen en de informatie die bij het project hoort. De precieze oplevering wordt afgestemd op de aard en omvang van de opdracht.`,
    body: [
      [{ text: `Bij de afronding bekijken we samen de overeengekomen werkzaamheden en bespreken we eventuele resterende ` }, { text: `aandachtspunten`, bold: true }, { text: `.` }],
      [{ text: `Ook wordt duidelijk welke projectinformatie of documentatie beschikbaar is voor overdracht.` }],
      [{ text: `Zo krijgt u een overzicht van de uitgevoerde onderdelen en de informatie die bij het project hoort. ` }, { text: `De precieze oplevering wordt afgestemd op de aard en omvang van de opdracht.`, italic: true }]
    ],
  }
];
