import type { HomeContent } from "../types";

const home: HomeContent = {
  hero: {
    title: "Uw vertrouwde partner voor kwalitatieve renovatie van uw woning",
    description:
      "Wij brengen esthetiek en duurzaamheid samen, detail en technische expertise, en realiseren constructies die vandaag én in de toekomst hun waarde behouden.",
    cta: "Offerte aanvragen",
    floatingQuote:
      "Team Arly heeft een echte meerwaarde betekend voor mijn woning. Hun vermogen om functionaliteit te combineren met een verfijnd design is ongeëvenaard.",
    floatingAuthor: "Klant in België",
  },
  about: {
    badge: "Project",
    title: "woningrenovatie specialisten",
    paragraph:
      "Welkom bij ARLY Construct, waar uw visie centraal staat in elk project dat wij realiseren. Wij leveren hoogwaardige bouw- en renovatieoplossingen door verfijnd design te combineren met structurele expertise en duurzame kwaliteit. Met oog voor detail en heldere communicatie gedurende het hele proces vertalen wij ideeën naar zorgvuldig afgewerkte ruimtes waar u jarenlang op kunt vertrouwen en van kunt genieten.",
    ctaQuestionLabel: "Vraag over uw project?",
    ctaWhatsapp: "Stuur ons een foto",
    ctaGeneralLabel: "Algemene vraag",
    ctaContact: "Contacteer ons",
  },
  stats: [
    {
      value: "10+",
      title: "10+ jaar ervaring",
      description: "Al jaren verbeteren wij woningen met vakmanschap en expertise",
    },
    {
      value: "50+",
      title: "50+ afgeronde projecten",
      description: "Meer dan 50 succesvolle projecten gerealiseerd met kwaliteit en zorg",
    },
    {
      value: "7",
      title: "7 vakbekwame medewerkers",
      description: "Ons team van 7 experts staat garant voor topkwaliteit",
    },
    {
      value: "100%",
      title: "100% klanttevredenheid",
      description: "Al onze klanten zijn tevreden over onze werkzaamheden en service",
    },
  ],
  services: {
    badge: "Diensten",
    title: "Onze Diensten",
    description: "Ontdek welke van onze diensten het beste aansluit bij de behoeften van uw project",
    viewAll: "Bekijk alle diensten →",
    requestQuote: "Offerte aanvragen",
    categories: [
      {
        number: 1,
        title: "Algemene bouw en totaalrenovatie",
        description:
          "Van een volledige woningrenovatie tot een gerichte ingreep: wij begeleiden uw project van eerste gesprek tot oplevering.",
        items: [
          "Totaalrenovatie van woningen",
          "Gedeeltelijke renovaties",
          "Renovatie van appartementen en gebouwen",
          "Verbouwingen en herindeling",
          "Voorbereiding en planning van renovatiewerken",
        ],
      },
      {
        number: 2,
        title: "Ruwbouw en structurele werken",
        description:
          "De technische basis van elk bouw- of renovatieproject, van afbraak tot structurele aanpassingen.",
        items: [
          "Afbraak- en voorbereidende werken",
          "Metselwerken",
          "Binnenmuren en openingen",
          "Vloer- en betonwerken",
          "Structurele aanpassingen",
          "Ondersteunings- en verstevigingswerken",
        ],
      },
      {
        number: 3,
        title: "Dak-, gevel- en isolatiewerken",
        description:
          "Bescherm en isoleer uw woning met dak-, gevel- en waterdichtingswerken die op elkaar zijn afgestemd.",
        items: [
          "Dakrenovatie",
          "Dakisolatie",
          "Gevelrenovatie",
          "Gevelisolatie",
          "Waterdichting en dakdetails",
          "Dakramen en aansluitingen",
        ],
      },
      {
        number: 4,
        title: "Binnenafwerking",
        description: "De afwerking die uw interieur zijn definitieve vorm, kleur en karakter geeft.",
        items: [
          "Binnenwanden en Gyproc",
          "Plafonds en verlaagde plafonds",
          "Pleisterwerken",
          "Schilderwerken",
          "Vloerbekleding en tegelwerken",
          "Deuren en binnenschrijnwerk",
        ],
      },
      {
        number: 5,
        title: "Elektriciteit, verlichting en zonne-energie",
        description: "Elektrische installaties, verlichting en zonnepanelen, afgestemd op uw woning en uw verbruik.",
        items: [
          "Elektrische installaties bij renovatie",
          "Stopcontacten, schakelaars en aansluitpunten",
          "Binnen- en buitenverlichting",
          "Zonnepanelen en omvormers",
          "Elektrische aansluiting van zonnepanelen",
          "Zonnepanelen combineren met een warmtepomp",
        ],
      },
      {
        number: 6,
        title: "Sanitair, verwarming, warmtepompen en ventilatie",
        description: "Water, warmte en lucht: de technieken die het comfort van uw woning bepalen.",
        items: [
          "Waterleidingen en sanitaire installaties",
          "Afvoerleidingen en riolering",
          "Verwarmingsinstallaties",
          "Warmtepompen",
          "Vloerverwarming en radiatoren",
          "Ventilatie en HVAC",
          "Warmtepomp combineren met zonnepanelen",
        ],
      },
      {
        number: 7,
        title: "Badkamer- en keukenrenovatie",
        description: "De twee meest intensieve ruimtes van uw woning, van indeling tot laatste afwerkingsdetail.",
        items: [
          "Badkamer volledig renoveren",
          "Sanitair en badkamerinstallaties",
          "Inloopdouches en baden",
          "Tegelwerken in badkamer en keuken",
          "Keukenrenovatie en nieuwe indeling",
          "Elektrische en sanitaire aansluitingen",
        ],
      },
      {
        number: 8,
        title: "Buitenwerken en afwatering",
        description:
          "Terrassen, opritten en een doordachte afwatering die uw buitenruimte en woning beschermen.",
        items: [
          "Terrassen en verhardingen",
          "Opritten en tuinpaden",
          "Regenwaterafvoer",
          "Afwatering rond de woning",
          "Buitenmuren en gevelafwerking",
          "Renovatie van buitenruimtes",
        ],
      },
      {
        number: 9,
        title: "Projectcoördinatie",
        description: "De planning, opvolging en communicatie die uw renovatie overzichtelijk en voorspelbaar houden.",
        items: [
          "Planning van renovatiewerken",
          "Coördinatie van vakmensen",
          "Afstemming van verschillende bouwfasen",
          "Opvolging van de werkzaamheden",
          "Communicatie tijdens het project",
          "Oplevering en projectoverdracht",
        ],
      },
    ],
  },
  ourWork: {
    badge: "Ons werk",
    title: "Laat je inspireren door ons werk",
    description: "Ontdek hoe wij woningen hebben getransformeerd met ons vakmanschap en onze oog voor detail.",
    projects: [
      {
        title: "Moderne woonkamer",
        description:
          "Deze renovatie van de woonkamer bracht een verfijnde, moderne sfeer en verbeterde het comfort in het huis van onze klant in België. We hebben de indeling herontworpen, de afwerkingen geüpgraded en vakwerk van hoge kwaliteit geleverd om een lichte, uitnodigende ruimte te creëren die ideaal is voor zowel dagelijks gebruik als entertainment. Met zorg voor elk detail hebben we een woonruimte gerealiseerd die stijl, functionaliteit en duurzaamheid perfect in balans brengt.",
        category: "Woonkamer",
        duration: "4 weken",
        testimonial:
          "ARLY Construct heeft onze woonkamer volledig getransformeerd tot een ruimte waar we echt graag tijd doorbrengen. De kwaliteit van het werk was uitstekend en het team was professioneel, betrouwbaar en duidelijk in de communicatie van begin tot eind. We zijn ontzettend tevreden met het resultaat!",
        author: "Sophie Van den Broeck",
        image: "/images/work/moderne-woonkamer.webp",
      },
      {
        title: "Aanleg van een extern tuinpad",
        description:
          "Ons team heeft een duurzaam en visueel aantrekkelijk tuinpad ontworpen en aangelegd om de buitenruimte te verbeteren. Met gebruik van hoogwaardige materialen hebben we een naadloos pad gecreëerd dat natuurlijk opgaat in het landschap en zowel functionaliteit als esthetische charme biedt. Het resultaat is een stijlvol, vakkundig pad dat het totale tuinontwerp naar een hoger niveau tilt.",
        category: "Buitenwerken",
        duration: "1 maand",
        testimonial:
          "ARLY Construct heeft onze tuin volledig getransformeerd tot een prachtige en praktische buitenruimte. Het team was professioneel, goed georganiseerd en attent gedurende het hele project, en de kwaliteit van het werk overtrof onze verwachtingen. We zijn zeer tevreden met het eindresultaat!",
        author: "Thomas Peeters",
        image: "/images/work/tuinpad.webp",
      },
      {
        title: "Badkamerrenovatie",
        description:
          "We hebben deze badkamer nieuw leven ingeblazen met een frisse, moderne uitstraling, met hoogwaardige tegels, strakke armaturen en efficiënte verlichting. De indeling werd geoptimaliseerd om de ruimte maximaal te benutten, waardoor een luxueuze en ontspannende sfeer ontstaat. Het eindresultaat is een prachtig afgewerkte badkamer die zowel comfort als functionaliteit verhoogt.",
        category: "Badkamer",
        duration: "6 weken",
        testimonial:
          "ARLY Construct heeft fantastisch werk geleverd bij de renovatie van onze badkamer, waardoor het een stijlvolle en comfortabele ruimte is geworden. De kwaliteit van het werk was uitstekend en het team was professioneel, responsief en duidelijk in de communicatie gedurende het hele project. We zijn ontzettend tevreden met het resultaat!",
        author: "Laura De Smet",
        image: "/images/work/badkamerrenovatie.webp",
      },
    ],
  },
  testimonials: {
    badge: "Getuigenissen",
    title: "Luister naar onze klanten",
    description:
      "Lees over de ervaringen van onze tevreden klanten met ARLY Construct en de kwaliteit van ons vakmanschap.",
    items: [
      {
        quote:
          "Van de eerste offerte tot de laatste tegel liep alles vlekkeloos. Snel, netjes en precies wat we hadden besproken. Onze nieuwe badkamer is een echte eyecatcher geworden!",
        author: "Julien Dubois",
      },
      {
        quote:
          "Echt onder de indruk van het eindresultaat in onze woonkamer. Er werd meegedacht over details waar we zelf niet aan hadden gedacht, en de afwerking is subliem. Een aanrader voor iedereen die kwaliteit zoekt.",
        author: "Laura De Smet",
      },
      {
        quote:
          "We hadden al bij meerdere aannemers offertes opgevraagd, maar de duidelijkheid en vriendelijkheid hier gaven direct een goed gevoel. Onze woonkamer ziet er nu compleet anders uit, in positieve zin!",
        author: "Sophie Van den Broeck",
      },
      {
        quote:
          "Mijn tuin lag er jarenlang verwaarloosd bij. Nu heb ik een buitenruimte waar ik elke avond graag in zit. Alles verliep op afspraak en zonder verrassingen achteraf.",
        author: "Thomas Peeters",
      },
      {
        quote:
          "Onze keuken was verouderd en te klein, nu is het de mooiste ruimte van het huis. De planning werd netjes gevolgd en er is goed met ons meegedacht over de indeling.",
        author: "Emma Van Damme",
      },
      {
        quote:
          "Lekkageprobleem aan ons dak eindelijk opgelost, en de zolder erbovenop meteen geïsoleerd en afgewerkt. Duidelijke prijsafspraken vooraf, geen verrassingen op de factuur.",
        author: "Lukas Willems",
      },
      {
        quote:
          "Een volledige renovatie is best stresserend, maar dat hebben we hier nauwelijks gemerkt. Alles werd goed gepland en netjes uitgevoerd. Ons huis voelt nu als nieuw.",
        author: "Nathalie Claes",
      },
      {
        quote:
          "Voor onze uitbreiding wilden we een aannemer die afspraken ook echt nakomt. Dat is precies wat we hier kregen: duidelijke communicatie en strak binnen budget gebleven.",
        author: "Bram De Clercq",
      },
    ],
  },
  faq: {
    badge: "FAQ",
    title: "Beantwoord uw vragen",
    description: "Heeft u nog vragen? Stuur hieronder uw aanvraag naar ons op.",
    cta: "Neem contact op",
    items: [
      {
        q: "In welke regio voert Arlyconstruct werken uit?",
        a: "We zijn actief in heel België: in Vlaanderen, Brussel en Wallonië. Bezorg ons uw gemeente en een korte beschrijving van uw project; dan bespreken we de planning en een plaatsbezoek.",
      },
      {
        q: "Hoe start een bouw- of renovatieproject?",
        a: "We beginnen met uw plannen, de huidige toestand van het gebouw en uw verwachtingen te bespreken. Foto's, plannen of beschikbare technische informatie helpen om de aanvraag goed te begrijpen. Daarna bekijken we of een plaatsbezoek of bijkomende beoordeling nodig is, welke werkzaamheden samenhangen en welke keuzes of documenten vooraf moeten worden vastgelegd. Op basis daarvan kunnen we de volgende stap en de mogelijke aanpak duidelijk met u bespreken.",
      },
      {
        q: "Wat staat er in een offerte voor renovatiewerken?",
        a: "Een duidelijke offerte beschrijft de overeengekomen werkzaamheden, de belangrijkste materialen of afwerkingskeuzes, de prijs en de praktische afspraken die voor de opdracht gelden. Waar nodig worden ook uitgangspunten, uitsluitingen, timing en afhankelijkheden vermeld. Zo kunt u de voorgestelde aanpak beoordelen en vragen stellen voordat u akkoord gaat. De precieze inhoud hangt af van de omvang en technische complexiteit van het project.",
      },
      {
        q: "Kunnen er vertragingen optreden tijdens de werken?",
        a: "Ja. Weersomstandigheden, verborgen gebreken, levertermijnen, bijkomende keuzes of noodzakelijke goedkeuringen kunnen invloed hebben op de planning. Bij renovaties is niet elke toestand vooraf zichtbaar, zeker niet achter bestaande afwerkingen. Wanneer een nieuw aandachtspunt de uitvoering of timing kan beïnvloeden, bespreken we dit zo snel mogelijk, leggen we de opties uit en stemmen we eventuele aanpassingen aan de planning met u af.",
      },
      {
        q: "Heb ik een vergunning of architect nodig voor mijn renovatie?",
        a: "Dat hangt af van de aard en omvang van de werken, de ligging van het gebouw en de toepasselijke regels in het gewest en de gemeente. Voor bepaalde ingrepen kunnen een vergunning, melding of medewerking van een architect vereist zijn; andere werken kunnen daarvan vrijgesteld zijn. We bespreken dit aandachtspunt tijdens de voorbereiding, maar de formele verplichtingen moeten voor uw specifieke project bij de bevoegde gemeente of met de betrokken architect worden bevestigd.",
      },
      {
        q: "Hoe kiest u materialen en afwerkingen?",
        a: "De materiaalkeuze wordt afgestemd op de functie van de ruimte, de ondergrond, de gewenste uitstraling, het onderhoud en de technische eisen van het project. We bespreken beschikbare opties en hoe materialen op bestaande onderdelen aansluiten. Waar van toepassing houden de betrokken vakmensen rekening met de productvoorschriften en relevante technische vereisten. De gekozen materialen en afwerkingen worden zo concreet mogelijk vastgelegd in de offerte of de projectafspraken.",
      },
      {
        q: "Kan ik tijdens de renovatie in mijn woning blijven?",
        a: "Dat is afhankelijk van de ruimtes waarin wordt gewerkt, de toegankelijkheid van sanitair en keuken, stof- of lawaaihinder en de veiligheid op de werf. Bij grotere renovaties kan het nodig zijn om bepaalde zones tijdelijk niet te gebruiken. We bespreken vooraf welke delen van de woning beschikbaar moeten blijven, hoe de werfzone wordt afgebakend en welke praktische beperkingen u tijdens de verschillende fases kunt verwachten.",
      },
      {
        q: "Is een keuring van de elektrische installatie nodig?",
        a: "Dat hangt af van het type elektrische werken en de toepasselijke voorschriften. Een nieuwe of gewijzigde installatie kan in bepaalde gevallen een controle door een erkend organisme vereisen voordat ze in gebruik wordt genomen. Tijdens de voorbereiding bespreken we welke elektrische werkzaamheden deel uitmaken van de opdracht en wie de nodige schema's, attesten of keuring opvolgt. De exacte verplichting wordt beoordeeld voor de concrete installatie en de geldende regels.",
      },
      {
        q: "Zijn de werken verzekerd?",
        a: "De vereiste verzekeringen en de precieze dekking hangen af van het soort project, de contractuele rol van de betrokken partijen en de wettelijke voorwaarden. Verzekeringen voor aansprakelijkheid of tienjarige aansprakelijkheid gelden niet automatisch op dezelfde manier voor elke opdracht. Voor de start is het belangrijk duidelijk vast te leggen wie welke werkzaamheden uitvoert en welke verzekeringsdocumenten op die opdracht van toepassing zijn. Vraag gerust om dit tijdens de projectbespreking te verduidelijken.",
      },
      {
        q: "Hoe verlopen betalingen en bijkomende werken?",
        a: "De betalingsafspraken worden vóór de start schriftelijk vastgelegd in de offerte of overeenkomst. Als tijdens de werken extra werkzaamheden nodig blijken of u de scope wilt wijzigen, bespreken we eerst de inhoud, mogelijke gevolgen voor de prijs en de planning. Zo kunt u beslissen voordat de bijkomende opdracht wordt uitgevoerd. Duidelijke afspraken helpen om misverstanden te voorkomen en geven beide partijen een overzicht van wat precies is overeengekomen.",
      },
      {
        q: "Welke bouw- en renovatiewerken kunt u aanvragen?",
        a: "U kunt ons contacteren voor algemene bouw- en renovatiewerken, zowel voor een volledige renovatie als voor een afgebakend onderdeel, zoals binnenafwerking, dak- en gevelwerken, sanitair, elektriciteit of buitenaanleg. De precieze uitvoering hangt af van de bestaande toestand, de technische vereisten en de omvang van de opdracht. Tijdens het eerste gesprek bekijken we welke werkzaamheden binnen uw project passen en welke gespecialiseerde vakmensen eventueel nodig zijn.",
      },
      {
        q: "Zijn offertes gratis?",
        a: "Dat hangt af van de informatie die nodig is om uw aanvraag zorgvuldig te beoordelen. Voor sommige opdrachten volstaan uw beschrijving en beschikbare gegevens; bij andere projecten kan een plaatsbezoek, opmeting of bijkomende technische studie nodig zijn. We bespreken vooraf of daar kosten aan verbonden zijn, zodat u weet wat u kunt verwachten voordat u beslist om verder te gaan.",
      },
      {
        q: "Hoe lang duurt een typisch renovatieproject?",
        a: "Er is geen vaste duur die voor elk project geldt. De planning wordt beïnvloed door de omvang van de werken, de toestand van het gebouw, de beschikbaarheid van materialen en vakmensen, droog- of uithardingstijden en eventuele vergunnings- of keuringsstappen. Nadat de scope duidelijker is, bespreken we een realistische volgorde en timing. Als omstandigheden de planning wijzigen, brengen we de gevolgen met u in kaart.",
      },
      {
        q: "Wie volgt de werken op en hoe blijft u op de hoogte?",
        a: "Voor de werkzaamheden binnen de overeengekomen opdracht bespreken we vooraf wie uw contactpersoon is en hoe praktische vragen of beslissingen worden opgevolgd. De voortgang en punten die uw keuze of goedkeuring vragen, worden op passende momenten met u afgestemd. Bij projecten met meerdere vakgebieden is ook de volgorde van de werken belangrijk; die planning wordt afgestemd op de betrokken partijen en de gemaakte afspraken.",
      },
      {
        q: "Hoe worden structurele aanpassingen voorbereid?",
        a: "Werken aan dragende muren, vloeren of andere constructieve delen vragen een zorgvuldige beoordeling. Eerst wordt duidelijk gemaakt welke wijziging u wenst en hoe de bestaande constructie is opgebouwd. Wanneer een architect, ingenieur of stabiliteitsstudie nodig is, wordt de uitvoering afgestemd op hun plannen en advies. Zo worden de technische uitgangspunten en verantwoordelijkheden vastgelegd voordat de betrokken werken starten.",
      },
      {
        q: "Kan ik zelf materialen aankopen of aanleveren?",
        a: "Dat kan in sommige gevallen, maar spreek dit vooraf af. Materialen die u zelf kiest of levert, kunnen invloed hebben op de compatibiliteit, levering, planning, verwerking en verantwoordelijkheid bij gebreken. We bekijken daarom samen de productspecificaties, hoeveelheden en leverdatum voordat de werken starten. In de offerte of projectafspraken kan worden verduidelijkt wie de materialen bestelt, controleert, vervoert en eventuele ontbrekende of beschadigde onderdelen opvolgt.",
      },
      {
        q: "Hoe wordt omgegaan met afbraak, bouwafval of mogelijk asbest?",
        a: "Vooraf bespreken we welke onderdelen moeten worden verwijderd en hoe het vrijkomende materiaal binnen de opdracht wordt afgevoerd. Afval wordt behandeld volgens de toepasselijke regels en de afspraken voor het project. Vermoedt u dat er asbest aanwezig is, meld dat dan voordat materialen worden verstoord. Asbesthoudende materialen vragen een beoordeling en een aangepaste aanpak; de werken worden niet als gewone afbraak behandeld wanneer daarvoor gespecialiseerde of wettelijk bevoegde tussenkomst nodig is.",
      },
      {
        q: "Kunt u een warmtepomp, zonnepanelen en ventilatie in één renovatie opnemen?",
        a: "Dat kan als onderdeel van een project worden onderzocht. De geschiktheid en onderlinge afstemming hangen onder meer af van de isolatie, de warmteafgifte, het dak, de bestaande elektrische installatie en de ventilatiebehoefte. We brengen de geplande werkzaamheden samen in kaart en stemmen de uitvoeringsvolgorde af. De technische dimensionering, aansluiting en eventuele keuring moeten door de betrokken bevoegde vakmensen worden beoordeeld voor het gebouw en de gekozen oplossing.",
      },
      {
        q: "Welk btw-tarief geldt voor renovatiewerken?",
        a: "Het btw-tarief hangt af van de woning, de aard van de werken, de materialen en de voorwaarden die op het moment van facturatie gelden. Voor bepaalde renovatiewerken aan privéwoningen kan het verlaagde tarief van toepassing zijn, maar dat is niet voor elk gebouw of elke levering automatisch zo. We bespreken de gegevens die nodig zijn voor de factuur; de toepasselijke fiscale behandeling wordt bepaald volgens de actuele regels en de concrete situatie.",
      },
      {
        q: "Wat gebeurt er bij de oplevering en als u een gebrek vaststelt?",
        a: "Bij de afronding bekijken we samen de werkzaamheden die binnen de opdracht zijn uitgevoerd en bespreken we eventuele zichtbare aandachtspunten. De vaststellingen en eventuele resterende acties kunnen schriftelijk worden genoteerd, met afspraken over de opvolging. De wettelijke rechten en eventuele waarborg hangen af van de overeenkomst, de aard van het gebrek en de toepasselijke wetgeving. Meld een probleem zo snel mogelijk met een duidelijke beschrijving en, indien mogelijk, foto's.",
      },
    ],
  },
  contact: {
    badge: "Contact",
    title: "Neem contact op",
    description:
      "Voor vragen of om uw ideeën verder te bespreken, nodigen wij u uit om contact op te nemen met ons professionele team via de onderstaande contactgegevens.",
    emailLabel: "E-mail",
    phoneLabel: "Telefoon",
    followUsLabel: "Volg ons",
    form: {
      name: "Naam*",
      namePlaceholder: "Jan Peeters",
      email: "E-mail*",
      emailPlaceholder: "jan.peeters@voorbeeld.be",
      phone: "Telefoonnummer",
      phonePlaceholder: "0470 12 34 56",
      message: "Bericht*",
      messagePlaceholder: "Hallo, ik heb een vraag over...",
      submit: "Bericht versturen",
      successMessage: "Bedankt! We hebben uw bericht goed ontvangen.",
      errorMessage: "Er is iets misgegaan. Probeer het opnieuw.",
      networkError: "Netwerkfout. Controleer uw verbinding en probeer het opnieuw.",
      fileLabel: "Bestanden toevoegen (optioneel)",
      fileHint: "Klik of sleep foto's, documenten of korte video's hierheen (max. 10 bestanden, 20 MB in totaal)",
      fileRemove: "Verwijderen",
      fileTooLarge: "De bestanden zijn samen te groot. Het maximum is 20 MB in totaal.",
      fileTypeError: "Dit bestandstype wordt niet ondersteund. Gebruik een foto, een document (PDF, Word, Excel…) of een video (MP4, MOV…).",
      fileTooMany: "U kunt maximaal 10 bestanden toevoegen.",
    },
  },
};

export default home;
