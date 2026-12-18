import type { DienstenCategory, DienstItem } from "../types";

export const dienstenUi = {
  home: "Home",
  servicesCrumb: "Services",
  pageTitle: "Our Services",
  pageIntro: "From shell construction to finishing: discover our nine main categories and the specialised services within them. Click a service for more details, or view a full category.",
  viewCategory: "View category",
  viewDetails: "View details",
  backToServices: "Back to all services",
  backToCategory: "Back to",
  requestQuote: "Request a quote",
  readMore: "Read more →",
  allServices: "All services →",
  relatedServices: "Other services in this category",
};

export const projectsUi = {
  "title": "Our Projects",
  "crumb": "Projects",
  "badge": "BEFORE & AFTER",
  "heading": "The difference renovation makes",
  "intro": "We have completed dozens of renovation projects. Below is a small selection of our recent work, each showing the situation before and after our approach.",
  "before": "BEFORE",
  "after": "AFTER",
  "labels": [
    "Living room",
    "Kitchen",
    "Bathroom",
    "Staircase"
  ]
};

export const categories: DienstenCategory[] = [
  {
    id: "uMEeGf09s",
    number: 1,
    slug: "algemene-bouw-en-totaalrenovatie",
    title: `General construction and full renovation`,
    intro: `From a complete home renovation to a targeted intervention: we guide your project from the first conversation to completion.`,
  },
  {
    id: "hAN_8AHsK",
    number: 2,
    slug: "ruwbouw-en-structurele-werken",
    title: `Shell construction and structural work`,
    intro: `The technical foundation of every construction or renovation project, from demolition to structural adjustments.`,
  },
  {
    id: "IdDKJGNhr",
    number: 3,
    slug: "dak-gevel-en-isolatiewerken",
    title: `Roofing, façade and insulation`,
    intro: `Protect and insulate your home with roofing, façade and waterproofing work that is fully coordinated.`,
  },
  {
    id: "vukFiRLgK",
    number: 4,
    slug: "binnenafwerking",
    title: `Interior finishing`,
    intro: `The finishing touches that give your interior its final shape, colour and character.`,
  },
  {
    id: "J7e39lpVT",
    number: 5,
    slug: "elektriciteit-verlichting-en-zonne-energie",
    title: `Electricity, lighting and solar energy`,
    intro: `Electrical installations, lighting and solar panels, tailored to your home and your energy use.`,
  },
  {
    id: "TZzo8p72k",
    number: 6,
    slug: "sanitair-verwarming-warmtepompen-en-ventilatie",
    title: `Sanitary, heating, heat pumps and ventilation`,
    intro: `Water, heat and air: the technologies that determine your home's comfort.`,
  },
  {
    id: "y8bctIpzh",
    number: 7,
    slug: "badkamer-en-keukenrenovatie",
    title: `Bathroom and kitchen renovation`,
    intro: `The two most intensive rooms in your home, from layout to the final finishing detail.`,
  },
  {
    id: "ihEKnbyjU",
    number: 8,
    slug: "buitenwerken-en-afwatering",
    title: `Outdoor work and drainage`,
    intro: `Terraces, driveways and well-thought-out drainage that protect your outdoor space and your home.`,
  },
  {
    id: "g7wJeNM0e",
    number: 9,
    slug: "projectcoordinatie",
    title: `Project coordination`,
    intro: `The planning, follow-up and communication that keep your renovation clear and predictable.`,
  }
];

export const services: DienstItem[] = [
  {
    id: "vT20ai6aX",
    slug: "totaalrenovatie-van-woningen",
    categorySlug: "algemene-bouw-en-totaalrenovatie",
    title: `Full home renovation`,
    shortDescription: `A full renovation brings together different construction and finishing works in one project. We start with a conversation about your wishes, the current condition of the home and how you want to use the spaces. We then map out the necessary work, from preparatory work and shell construction to technical installations and interior finishing. By discussing the sequence in advance, choices about layout, connections and materials can be factored into the planning in good time.`,
    body: [
      [{ text: `A full renovation brings together different construction and finishing works in one project. We start with a conversation about your wishes, the current condition of the home and how you want to use the spaces. We then map out the necessary work, from preparatory work and shell construction to technical installations and interior finishing. By discussing the sequence in advance, choices about layout, connections and materials can be factored into the planning in good time.` }]
    ],
  },
  {
    id: "i5Iv_6wjb",
    slug: "gedeeltelijke-renovaties",
    categorySlug: "algemene-bouw-en-totaalrenovatie",
    title: `Partial renovations`,
    shortDescription: `Don't want to tackle the whole house, but renovate one room or section? For a targeted renovation too, we look together at what is needed. This could involve, for example, a bathroom, kitchen, attic, façade or part of the interior finishing. We discuss the existing situation, the desired layout and the connection to the surrounding spaces. This gives you a clear picture in advance of the work that fits within your project.`,
    body: [
      [{ text: `Don't want to tackle the whole house, but renovate one room or section? For a targeted renovation too, we look together at what is needed. This could involve, for example, a bathroom, kitchen, attic, façade or part of the interior finishing. We discuss the existing situation, the desired layout and the connection to the surrounding spaces. This gives you a clear picture in advance of the work that fits within your project.` }]
    ],
  },
  {
    id: "ZmeHxd9Vs",
    slug: "renovatie-van-appartementen-en-gebouwen",
    categorySlug: "algemene-bouw-en-totaalrenovatie",
    title: `Renovation of apartments and buildings`,
    shortDescription: `When renovating an apartment or building, both the function of the spaces and the existing structure play a role. We discuss which parts will be renewed and take into account shared or existing building components that may be affected by the work. The approach is tailored to the project plans, site access and the desired finish. This allows the various tasks to be prepared and scheduled clearly.`,
    body: [
      [{ text: `When renovating an apartment or building, both the function of the spaces and the existing structure play a role. We discuss which parts will be renewed and take into account shared or existing building components that may be affected by the work. The approach is tailored to the project plans, site access and the desired finish. This allows the various tasks to be prepared and scheduled clearly.` }]
    ],
  },
  {
    id: "YKnFAq7dw",
    slug: "verbouwingen-en-herindeling",
    categorySlug: "algemene-bouw-en-totaalrenovatie",
    title: `Renovations and reorganising the layout`,
    shortDescription: `A different layout can help a home better suit your daily life. We discuss which spaces you want to enlarge, connect or use differently, and look at the preparatory work involved. We also factor in connections for electricity, plumbing, heating and lighting. For changes to load-bearing elements, execution is aligned with the plans and the advice of the relevant structural experts.`,
    body: [
      [{ text: `A different layout can help a home better suit your daily life. We discuss which spaces you want to enlarge, connect or use differently, and look at the preparatory work involved. We also factor in connections for electricity, plumbing, heating and lighting. For changes to load-bearing elements, execution is aligned with the plans and the advice of the relevant structural experts.` }]
    ],
  },
  {
    id: "T7bOJ8uY3",
    slug: "voorbereiding-en-planning-van-renovatiewerken",
    categorySlug: "algemene-bouw-en-totaalrenovatie",
    title: `Preparation and planning of renovation work`,
    shortDescription: `Good preparation helps you make clear choices during the renovation. We discuss the desired materials and finish, the practical circumstances on site and the sequence of the work. We also look at which tasks depend on previous steps, such as installations before closing walls or finishing after preparatory work. This way you know which decisions are needed and how the project will be built up further.`,
    body: [
      [{ text: `Good preparation helps you make clear choices during the renovation. We discuss the desired materials and finish, the practical circumstances on site and the sequence of the work. We also look at which tasks depend on previous steps, such as installations before closing walls or finishing after preparatory work. This way you know which decisions are needed and how the project will be built up further.` }]
    ],
  },
  {
    id: "uy8oZVebf",
    slug: "afbraak-en-voorbereidende-werken",
    categorySlug: "ruwbouw-en-structurele-werken",
    title: `Demolition and preparatory work`,
    shortDescription: `Existing elements sometimes need to be removed before new construction or renovation work can begin. We discuss in advance what will be demolished, which parts will be retained and how the space will be prepared for the next phase. We take into account existing pipework, passages and surfaces that need protection during the work. Careful preparation makes it easier for the following shell construction, technical installations and finishing to connect smoothly.`,
    body: [
      [{ text: `Existing elements sometimes need to be removed before new construction or renovation work can begin. We discuss in advance what will be demolished, which parts will be retained and how the space will be prepared for the next phase. We take into account existing pipework, passages and surfaces that need protection during the work. Careful preparation makes it easier for the following shell construction, technical installations and finishing to connect smoothly.` }]
    ],
  },
  {
    id: "w8SE9a4DX",
    slug: "metselwerken",
    categorySlug: "ruwbouw-en-structurele-werken",
    title: `Masonry work`,
    shortDescription: `Masonry work may be needed for new interior walls, repairs or layout changes. We review the plans and existing structure and align execution with openings, connections and the finish that follows. This ensures the masonry and the following construction phases connect well. The exact scope and choice of materials are discussed in advance based on the project.`,
    body: [
      [{ text: `Masonry work may be needed for new interior walls, repairs or layout changes. We review the plans and existing structure and align execution with openings, connections and the finish that follows. This ensures the masonry and the following construction phases connect well. The exact scope and choice of materials are discussed in advance based on the project.` }]
    ],
  },
  {
    id: "AnByNh8Xk",
    slug: "binnenmuren-en-openingen",
    categorySlug: "ruwbouw-en-structurele-werken",
    title: `Interior walls and openings`,
    shortDescription: `Moving, renewing or adding a new opening to an interior wall can change a home's layout. We discuss the desired passages and the connection to floors, ceilings and adjoining walls. We also take into account existing pipework and installations. When the intervention may affect a load-bearing element, the approach is aligned with the plans and the necessary assessment by the relevant expert.`,
    body: [
      [{ text: `Moving, renewing or adding a new opening to an interior wall can change a home's layout. We discuss the desired passages and the connection to floors, ceilings and adjoining walls. We also take into account existing pipework and installations. When the intervention may affect a load-bearing element, the approach is aligned with the plans and the necessary assessment by the relevant expert.` }]
    ],
  },
  {
    id: "npO8Hpx4N",
    slug: "vloer-en-betonwerken",
    categorySlug: "ruwbouw-en-structurele-werken",
    title: `Floor and concrete work`,
    shortDescription: `Floor and concrete work often forms the basis for further construction or finishing. We discuss the existing substrate, the desired structure and the connection to adjoining building elements. We also take into account pipework or other provisions that need to be incorporated in or under the floor. Preparation and execution are aligned with the plans so the following work can start on a suitable base.`,
    body: [
      [{ text: `Floor and concrete work often forms the basis for further construction or finishing. We discuss the existing substrate, the desired structure and the connection to adjoining building elements. We also take into account pipework or other provisions that need to be incorporated in or under the floor. Preparation and execution are aligned with the plans so the following work can start on a suitable base.` }]
    ],
  },
  {
    id: "G3BJj7Bip",
    slug: "structurele-aanpassingen",
    categorySlug: "ruwbouw-en-structurele-werken",
    title: `Structural adjustments`,
    shortDescription: `Clear technical preparation is important for structural adjustments. This applies, for example, to changes to load-bearing walls, floor structures or other components that affect the building's stability. We align execution with the plans and, where required for the project, with the advice of an architect or engineering firm. This makes clear in advance what preparation is required and which tasks fall within the assignment.`,
    body: [
      [{ text: `Clear technical preparation is important for structural adjustments. This applies, for example, to changes to load-bearing walls, floor structures or other components that affect the building's stability. We align execution with the plans and, where required for the project, with the advice of an architect or engineering firm. This makes clear in advance what preparation is required and which tasks fall within the assignment.` }]
    ],
  },
  {
    id: "y7wHK6RmD",
    slug: "ondersteunings-en-verstevigingswerken",
    categorySlug: "ruwbouw-en-structurele-werken",
    title: `Support and reinforcement work`,
    shortDescription: `Some renovations require temporary support or local reinforcement of existing structural elements. The right approach depends on the condition of the building and the nature of the planned work. We discuss this based on the project information and align execution with the relevant structural experts. This allows the preparatory and structural steps to be carefully included in the planning.`,
    body: [
      [{ text: `Some renovations require temporary support or local reinforcement of existing structural elements. The right approach depends on the condition of the building and the nature of the planned work. We discuss this based on the project information and align execution with the relevant structural experts. This allows the preparatory and structural steps to be carefully included in the planning.` }]
    ],
  },
  {
    id: "FWDErDkNt",
    slug: "dakrenovatie",
    categorySlug: "dak-gevel-en-isolatiewerken",
    title: `Roof renovation`,
    shortDescription: `A roof renovation starts with understanding the existing roof structure and the desired renewal. We discuss which roofing work is needed and take into account connections around chimneys, roof windows, gutters and façades. When insulation or solar panels are also planned, we align the sequence of work accordingly. This way the roof and connecting parts are considered as one whole and you know in advance which work is included in the project.`,
    body: [
      [{ text: `A roof renovation starts with understanding the existing roof structure and the desired renewal. We discuss which roofing work is needed and take into account connections around chimneys, roof windows, gutters and façades. When insulation or solar panels are also planned, we align the sequence of work accordingly. This way the roof and connecting parts are considered as one whole and you know in advance which work is included in the project.` }]
    ],
  },
  {
    id: "FiE_vhjrf",
    slug: "dakisolatie",
    categorySlug: "dak-gevel-en-isolatiewerken",
    title: `Roof insulation`,
    shortDescription: `Roof insulation can be part of a broader renovation or a targeted improvement to the home. We look at the existing roof structure and discuss which insulation work fits within the assignment. Attention is also needed for connections, finishing and ventilation of the structure. The suitable execution depends on the type of roof and the existing condition, which is why material choice and build-up are discussed in advance.`,
    body: [
      [{ text: `Roof insulation can be part of a broader renovation or a targeted improvement to the home. We look at the existing roof structure and discuss which insulation work fits within the assignment. Attention is also needed for connections, finishing and ventilation of the structure. The suitable execution depends on the type of roof and the existing condition, which is why material choice and build-up are discussed in advance.` }]
    ],
  },
  {
    id: "vbNbzQmNu",
    slug: "gevelrenovatie",
    categorySlug: "dak-gevel-en-isolatiewerken",
    title: `Façade renovation`,
    shortDescription: `A façade renovation can refresh a building's appearance and repair or finish existing façade elements. We look at the current façade and discuss the desired look and the work involved. Windows, doors, sills and other connections are included in the preparation. This way the chosen façade finish fits the home and the surrounding building parts.`,
    body: [
      [{ text: `A façade renovation can refresh a building's appearance and repair or finish existing façade elements. We look at the current façade and discuss the desired look and the work involved. Windows, doors, sills and other connections are included in the preparation. This way the chosen façade finish fits the home and the surrounding building parts.` }]
    ],
  },
  {
    id: "Nqq3v7Wdz",
    slug: "gevelisolatie",
    categorySlug: "dak-gevel-en-isolatiewerken",
    title: `Façade insulation`,
    shortDescription: `For façade insulation we first look at the existing façade, the available structure and the desired finish. We discuss how the insulation connects to windows, doors, roof edge and any plinth. A continuous connection between building elements deserves attention to limit breaks in the insulation layer. The suitable solution depends on the home, the available space and the chosen façade finish.`,
    body: [
      [{ text: `For façade insulation we first look at the existing façade, the available structure and the desired finish. We discuss how the insulation connects to windows, doors, roof edge and any plinth. A continuous connection between building elements deserves attention to limit breaks in the insulation layer. The suitable solution depends on the home, the available space and the chosen façade finish.` }]
    ],
  },
  {
    id: "ubiVXBNq4",
    slug: "waterdichting-en-dakdetails",
    categorySlug: "dak-gevel-en-isolatiewerken",
    title: `Waterproofing and roof details`,
    shortDescription: `Waterproofing requires special attention where different building elements meet. We look at, among other things, roof edges, penetrations, connections and transitions to façades or windows. We then discuss which preparatory and finishing work is needed. By including these details in the project, the chosen materials and execution can be properly aligned.`,
    body: [
      [{ text: `Waterproofing requires special attention where different building elements meet. We look at, among other things, roof edges, penetrations, connections and transitions to façades or windows. We then discuss which preparatory and finishing work is needed. By including these details in the project, the chosen materials and execution can be properly aligned.` }]
    ],
  },
  {
    id: "K3QN7ZYGV",
    slug: "dakramen-en-aansluitingen",
    categorySlug: "dak-gevel-en-isolatiewerken",
    title: `Roof windows and connections`,
    shortDescription: `When installing or renewing roof windows, both the roof opening and the connection to the roof structure matter. We discuss the desired position, the finish on the inside and outside, and the relationship with any insulation work. Execution is aligned with the type of roof and the existing structure. This allows window placement and the surrounding finish to be planned as a coherent part of the renovation.`,
    body: [
      [{ text: `When installing or renewing roof windows, both the roof opening and the connection to the roof structure matter. We discuss the desired position, the finish on the inside and outside, and the relationship with any insulation work. Execution is aligned with the type of roof and the existing structure. This allows window placement and the surrounding finish to be planned as a coherent part of the renovation.` }]
    ],
  },
  {
    id: "mMZTRw1Zc",
    slug: "binnenwanden-en-gyproc",
    categorySlug: "binnenafwerking",
    title: `Interior walls and drywall`,
    shortDescription: `Drywall interior walls can be used to reorganise spaces or neatly finish existing walls. We discuss the desired layout, the passages and the connections with techniques such as electricity and ventilation. The level of finish is also agreed in advance, so the wall is ready for the next step, such as plastering or painting. The build-up is chosen based on the space and the project agreements.`,
    body: [
      [{ text: `Drywall interior walls can be used to reorganise spaces or neatly finish existing walls. We discuss the desired layout, the passages and the connections with techniques such as electricity and ventilation. The level of finish is also agreed in advance, so the wall is ready for the next step, such as plastering or painting. The build-up is chosen based on the space and the project agreements.` }]
    ],
  },
  {
    id: "YebbqoDTE",
    slug: "plafonds-en-verlaagde-plafonds",
    categorySlug: "binnenafwerking",
    title: `Ceilings and suspended ceilings`,
    shortDescription: `A renewed or suspended ceiling can accommodate pipework and technical components while also offering a neat finish. We discuss the desired height, the position of light points and the connection to walls and existing installations. For execution we look at what preparation is needed and how the ceiling connects to the rest of the space. This way technical work and finishing are aligned in good time.`,
    body: [
      [{ text: `A renewed or suspended ceiling can accommodate pipework and technical components while also offering a neat finish. We discuss the desired height, the position of light points and the connection to walls and existing installations. For execution we look at what preparation is needed and how the ceiling connects to the rest of the space. This way technical work and finishing are aligned in good time.` }]
    ],
  },
  {
    id: "e6KKLHOuj",
    slug: "pleisterwerken",
    categorySlug: "binnenafwerking",
    title: `Plastering work`,
    shortDescription: `Plastering provides an even base for further wall and ceiling finishing. We look at the substrate and discuss what preparatory treatment is needed before plastering is applied. Attention is also given to the transition to corners, windows, doors and other materials. Suitable preparation helps the finish connect well to the next phase, such as painting or tiling.`,
    body: [
      [{ text: `Plastering provides an even base for further wall and ceiling finishing. We look at the substrate and discuss what preparatory treatment is needed before plastering is applied. Attention is also given to the transition to corners, windows, doors and other materials. Suitable preparation helps the finish connect well to the next phase, such as painting or tiling.` }]
    ],
  },
  {
    id: "uiqihPp1P",
    slug: "schilderwerken",
    categorySlug: "binnenafwerking",
    title: `Painting work`,
    shortDescription: `Painting gives a space its final colour and look. We discuss the desired colours and finish in advance and look at the condition of the substrate. Where needed, surfaces are prepared so the paint can be applied neatly. Planning is aligned with plastering, flooring and other work so the various tasks don't unnecessarily get in each other's way.`,
    body: [
      [{ text: `Painting gives a space its final colour and look. We discuss the desired colours and finish in advance and look at the condition of the substrate. Where needed, surfaces are prepared so the paint can be applied neatly. Planning is aligned with plastering, flooring and other work so the various tasks don't unnecessarily get in each other's way.` }]
    ],
  },
  {
    id: "Em_eduhVJ",
    slug: "vloerbekleding-en-tegelwerken",
    categorySlug: "binnenafwerking",
    title: `Flooring and tiling`,
    shortDescription: `The choice of flooring depends on the space, its use and the desired look. We discuss the substrate, the transition to adjoining spaces and the connection to doors and skirting. For tiling we also look at the laying pattern and grouting in relation to the space. Good preparation and a clear choice of materials help the floor finish connect beautifully with the interior.`,
    body: [
      [{ text: `The choice of flooring depends on the space, its use and the desired look. We discuss the substrate, the transition to adjoining spaces and the connection to doors and skirting. For tiling we also look at the laying pattern and grouting in relation to the space. Good preparation and a clear choice of materials help the floor finish connect beautifully with the interior.` }]
    ],
  },
  {
    id: "fmRsrtZdW",
    slug: "deuren-en-binnenschrijnwerk",
    categorySlug: "binnenafwerking",
    title: `Doors and interior joinery`,
    shortDescription: `Interior doors and other interior joinery help determine a space's finish and practical use. We discuss the desired door types, opening direction, dimensions and finish, insofar as these fall within the assignment. The connection to floor, wall and frame is also taken into account. By fixing these choices in good time, doors and joinery can be properly scheduled among the other finishing work.`,
    body: [
      [{ text: `Interior doors and other interior joinery help determine a space's finish and practical use. We discuss the desired door types, opening direction, dimensions and finish, insofar as these fall within the assignment. The connection to floor, wall and frame is also taken into account. By fixing these choices in good time, doors and joinery can be properly scheduled among the other finishing work.` }]
    ],
  },
  {
    id: "WITifwtxR",
    slug: "elektrische-installaties-bij-renovatie",
    categorySlug: "elektriciteit-verlichting-en-zonne-energie",
    title: `Electrical installations during renovation`,
    shortDescription: `During a renovation, we first look at the existing electrical installation and the new layout of the spaces. We discuss where connection points, switches and other provisions are wanted. The electrical work is aligned with the planning of walls, ceilings, kitchen, bathroom and other technical installations. For technical choices and execution, coordination takes place where needed with the relevant specialists.`,
    body: [
      [{ text: `During a renovation, we first look at the existing electrical installation and the new layout of the spaces. We discuss where connection points, switches and other provisions are wanted. The electrical work is aligned with the planning of walls, ceilings, kitchen, bathroom and other technical installations. For technical choices and execution, coordination takes place where needed with the relevant specialists.` }]
    ],
  },
  {
    id: "azPHt63XH",
    slug: "stopcontacten-schakelaars-en-aansluitpunten",
    categorySlug: "elektriciteit-verlichting-en-zonne-energie",
    title: `Sockets, switches and connection points`,
    shortDescription: `The placement of sockets and switches helps determine how practical a space is day to day. Together with you, we map out where appliances, work zones and light points will go. We take into account furniture, kitchen layout and how the space is used. By discussing connection points early in the renovation planning, they can be included before walls and finishing are closed up.`,
    body: [
      [{ text: `The placement of sockets and switches helps determine how practical a space is day to day. Together with you, we map out where appliances, work zones and light points will go. We take into account furniture, kitchen layout and how the space is used. By discussing connection points early in the renovation planning, they can be included before walls and finishing are closed up.` }]
    ],
  },
  {
    id: "Fj31XE6np",
    slug: "binnen-en-buitenverlichting",
    categorySlug: "elektriciteit-verlichting-en-zonne-energie",
    title: `Indoor and outdoor lighting`,
    shortDescription: `Lighting can support a space functionally while also creating the desired atmosphere. We discuss the function of each zone, the desired light points and the position of controls. For outdoor lighting we also look at location and the connection to the outdoor space. The concrete choices are aligned with the interior, the electrical installation and the other work within the project.`,
    body: [
      [{ text: `Lighting can support a space functionally while also creating the desired atmosphere. We discuss the function of each zone, the desired light points and the position of controls. For outdoor lighting we also look at location and the connection to the outdoor space. The concrete choices are aligned with the interior, the electrical installation and the other work within the project.` }]
    ],
  },
  {
    id: "yl_zsL001",
    slug: "zonnepanelen-en-omvormers",
    categorySlug: "elektriciteit-verlichting-en-zonne-energie",
    title: `Solar panels and inverters`,
    shortDescription: `A photovoltaic solar panel system must suit the roof and the building's electrical installation. We discuss the available roof space, the existing condition and the location for the inverter. The choice and sizing of the installation are technically assessed based on the project. We then align the agreed placement and connection work with the relevant specialists.`,
    body: [
      [{ text: `A photovoltaic solar panel system must suit the roof and the building's electrical installation. We discuss the available roof space, the existing condition and the location for the inverter. The choice and sizing of the installation are technically assessed based on the project. We then align the agreed placement and connection work with the relevant specialists.` }]
    ],
  },
  {
    id: "Ugu5CV7hi",
    slug: "elektrische-aansluiting-van-zonnepanelen",
    categorySlug: "elektriciteit-verlichting-en-zonne-energie",
    title: `Electrical connection of solar panels`,
    shortDescription: `For connecting solar panels, we look at how the system links to the existing electrical installation. We discuss which preparatory adjustments may be needed and align the work with the relevant specialist. We also look in advance at which inspection or project documentation belongs with the completion. This makes clear how the connection is followed up within the full assignment.`,
    body: [
      [{ text: `For connecting solar panels, we look at how the system links to the existing electrical installation. We discuss which preparatory adjustments may be needed and align the work with the relevant specialist. We also look in advance at which inspection or project documentation belongs with the completion. This makes clear how the connection is followed up within the full assignment.` }]
    ],
  },
  {
    id: "yPsSLrSRR",
    slug: "zonnepanelen-combineren-met-een-warmtepomp",
    categorySlug: "elektriciteit-verlichting-en-zonne-energie",
    title: `Combining solar panels with a heat pump`,
    shortDescription: `Solar panels and a heat pump can together be part of a renovation or energy project. We discuss both installations at the same time, so planning, electrical connections and heating work can be aligned. The technical configuration depends on the building, the chosen appliances and the assessment by the relevant specialists. This way important choices are included in the project in good time.`,
    body: [
      [{ text: `Solar panels and a heat pump can together be part of a renovation or energy project. We discuss both installations at the same time, so planning, electrical connections and heating work can be aligned. The technical configuration depends on the building, the chosen appliances and the assessment by the relevant specialists. This way important choices are included in the project in good time.` }]
    ],
  },
  {
    id: "QiwjjSmTe",
    slug: "waterleidingen-en-sanitaire-installaties",
    categorySlug: "sanitair-verwarming-warmtepompen-en-ventilatie",
    title: `Water pipes and sanitary installations`,
    shortDescription: `Water pipes and sanitary installations are aligned with the layout and use of the space. We discuss the position of appliances, taps and connection points and look at how the pipework connects to the existing installation. For a bathroom or kitchen renovation, we align this work with furniture, tiling and other finishing. This allows the technical preparations to be scheduled at the right moment.`,
    body: [
      [{ text: `Water pipes and sanitary installations are aligned with the layout and use of the space. We discuss the position of appliances, taps and connection points and look at how the pipework connects to the existing installation. For a bathroom or kitchen renovation, we align this work with furniture, tiling and other finishing. This allows the technical preparations to be scheduled at the right moment.` }]
    ],
  },
  {
    id: "XGCDf97Tu",
    slug: "afvoerleidingen-en-riolering",
    categorySlug: "sanitair-verwarming-warmtepompen-en-ventilatie",
    title: `Drainage pipes and sewerage`,
    shortDescription: `Good drainage starts with a clear layout of appliances and pipes. We look at the existing situation and discuss which adjustments are needed for the planned bathroom, kitchen or other space. The connection to the existing drainage is also included in the preparation. The actual execution depends on the on-site condition and project requirements; any inspection or approval is agreed in advance where applicable.`,
    body: [
      [{ text: `Good drainage starts with a clear layout of appliances and pipes. We look at the existing situation and discuss which adjustments are needed for the planned bathroom, kitchen or other space. The connection to the existing drainage is also included in the preparation. The actual execution depends on the on-site condition and project requirements; any inspection or approval is agreed in advance where applicable.` }]
    ],
  },
  {
    id: "TV8Est6FT",
    slug: "verwarmingsinstallaties",
    categorySlug: "sanitair-verwarming-warmtepompen-en-ventilatie",
    title: `Heating installations`,
    shortDescription: `For adjustments to a heating installation, we look at the existing system and how the building is heated. We discuss which parts should be kept, renewed or further investigated. The relationship with radiators, underfloor heating and the electrical installation is also covered. The chosen work is aligned with the relevant specialists and the other renovation work.`,
    body: [
      [{ text: `For adjustments to a heating installation, we look at the existing system and how the building is heated. We discuss which parts should be kept, renewed or further investigated. The relationship with radiators, underfloor heating and the electrical installation is also covered. The chosen work is aligned with the relevant specialists and the other renovation work.` }]
    ],
  },
  {
    id: "AbYN2S5Q9",
    slug: "warmtepompen",
    categorySlug: "sanitair-verwarming-warmtepompen-en-ventilatie",
    title: `Heat pumps`,
    shortDescription: `A heat pump must be matched to the heat demand, the insulation and the building's existing heating system. We discuss the current installation and the planned renovation work and map out the necessary connections. A specialist assesses which solution technically suits the home. The agreed installation and finishing work is then included in the project planning.`,
    body: [
      [{ text: `A heat pump must be matched to the heat demand, the insulation and the building's existing heating system. We discuss the current installation and the planned renovation work and map out the necessary connections. A specialist assesses which solution technically suits the home. The agreed installation and finishing work is then included in the project planning.` }]
    ],
  },
  {
    id: "UjqDYllZi",
    slug: "vloerverwarming-en-radiatoren",
    categorySlug: "sanitair-verwarming-warmtepompen-en-ventilatie",
    title: `Underfloor heating and radiators`,
    shortDescription: `Underfloor heating and radiators form a home's heat emission system and must suit the chosen heating installation. We look at what is already present and discuss whether adjustments are needed within the renovation. For underfloor heating, the floor build-up also matters; for radiators, position and connection play a role. The right choices are aligned with the home and the technical assessment.`,
    body: [
      [{ text: `Underfloor heating and radiators form a home's heat emission system and must suit the chosen heating installation. We look at what is already present and discuss whether adjustments are needed within the renovation. For underfloor heating, the floor build-up also matters; for radiators, position and connection play a role. The right choices are aligned with the home and the technical assessment.` }]
    ],
  },
  {
    id: "Lwscr_2SL",
    slug: "ventilatie-en-hvac",
    categorySlug: "sanitair-verwarming-warmtepompen-en-ventilatie",
    title: `Ventilation and HVAC`,
    shortDescription: `Ventilation helps extract used indoor air and bring in fresh air. During renovations we look at how a ventilation system can connect to the layout, the available space and other technical systems. We discuss the desired work and coordinate the necessary ducting and connections with the relevant specialists. For major renovations, specific ventilation requirements may apply; applicable project requirements are checked in advance.`,
    body: [
      [{ text: `Ventilation helps extract used indoor air and bring in fresh air. During renovations we look at how a ventilation system can connect to the layout, the available space and other technical systems. We discuss the desired work and coordinate the necessary ducting and connections with the relevant specialists. For major renovations, specific ventilation requirements may apply; applicable project requirements are checked in advance.` }]
    ],
  },
  {
    id: "M1qjm8w7Y",
    slug: "warmtepomp-combineren-met-zonnepanelen",
    categorySlug: "sanitair-verwarming-warmtepompen-en-ventilatie",
    title: `Combining a heat pump with solar panels`,
    shortDescription: `If you are considering a heat pump and solar panels together, it is useful to discuss both installations early in the renovation. We align the planning and the related electrical and heating connections. The final configuration is determined based on the building's characteristics and the assessment by the relevant specialists. This way the work can be prepared as one coherent project.`,
    body: [
      [{ text: `If you are considering a heat pump and solar panels together, it is useful to discuss both installations early in the renovation. We align the planning and the related electrical and heating connections. The final configuration is determined based on the building's characteristics and the assessment by the relevant specialists. This way the work can be prepared as one coherent project.` }]
    ],
  },
  {
    id: "iipfsUpmX",
    slug: "badkamer-volledig-renoveren",
    categorySlug: "badkamer-en-keukenrenovatie",
    title: `Fully renovating a bathroom`,
    shortDescription: `A full bathroom renovation brings together demolition, pipework, sanitary ware, electricity and finishing. We first discuss how you want to use the space and what layout suits that. We then look at the existing connections, the desired fixtures and the choice of materials. The various tasks are scheduled in a logical order so technical installations and visible finishing connect smoothly.`,
    body: [
      [{ text: `A full bathroom renovation brings together demolition, pipework, sanitary ware, electricity and finishing. We first discuss how you want to use the space and what layout suits that. We then look at the existing connections, the desired fixtures and the choice of materials. The various tasks are scheduled in a logical order so technical installations and visible finishing connect smoothly.` }]
    ],
  },
  {
    id: "z48h8n2Jb",
    slug: "sanitair-en-badkamerinstallaties",
    categorySlug: "badkamer-en-keukenrenovatie",
    title: `Sanitary ware and bathroom installations`,
    shortDescription: `The choice and placement of sanitary ware helps determine the comfort and usability of the bathroom. We discuss the position of the shower, bath, washbasin and toilet and look at the related water and drainage connections. The space needed for maintenance and the connection to tiling and furniture are also covered. This way the installations are aligned with the layout and the further finishing.`,
    body: [
      [{ text: `The choice and placement of sanitary ware helps determine the comfort and usability of the bathroom. We discuss the position of the shower, bath, washbasin and toilet and look at the related water and drainage connections. The space needed for maintenance and the connection to tiling and furniture are also covered. This way the installations are aligned with the layout and the further finishing.` }]
    ],
  },
  {
    id: "WOu_XWeR3",
    slug: "inloopdouches-en-baden",
    categorySlug: "badkamer-en-keukenrenovatie",
    title: `Walk-in showers and baths`,
    shortDescription: `When choosing a walk-in shower or bath, we look at the available space, the desired layout and the connections. For a shower, the floor build-up, drainage and connection to the wall finish are among the important factors. For a bath, we discuss the position, accessibility of connections and surrounding finish. The technical design is aligned with the existing situation and the chosen materials.`,
    body: [
      [{ text: `When choosing a walk-in shower or bath, we look at the available space, the desired layout and the connections. For a shower, the floor build-up, drainage and connection to the wall finish are among the important factors. For a bath, we discuss the position, accessibility of connections and surrounding finish. The technical design is aligned with the existing situation and the chosen materials.` }]
    ],
  },
  {
    id: "BPyxS5jk7",
    slug: "tegelwerken-in-badkamer-en-keuken",
    categorySlug: "badkamer-en-keukenrenovatie",
    title: `Tiling in bathroom and kitchen`,
    shortDescription: `Tiles protect walls and floors and contribute strongly to the look of a bathroom or kitchen. We discuss size, colour, laying pattern and the connections to appliances, furniture and other materials. Preparation of the substrate and the position of cut edges and grout lines are also included in the execution. This results in a finish that suits the space and the chosen design.`,
    body: [
      [{ text: `Tiles protect walls and floors and contribute strongly to the look of a bathroom or kitchen. We discuss size, colour, laying pattern and the connections to appliances, furniture and other materials. Preparation of the substrate and the position of cut edges and grout lines are also included in the execution. This results in a finish that suits the space and the chosen design.` }]
    ],
  },
  {
    id: "xidK4tUlQ",
    slug: "keukenrenovatie-en-nieuwe-indeling",
    categorySlug: "badkamer-en-keukenrenovatie",
    title: `Kitchen renovation and new layout`,
    shortDescription: `A kitchen renovation starts with how you use the space. We discuss the desired layout and look at how water, drainage, electricity and lighting need to connect to it. The position of appliances, worktop and storage can also affect the preparatory work. By aligning these choices in advance, installations and finishing can be carried out according to a clear plan.`,
    body: [
      [{ text: `A kitchen renovation starts with how you use the space. We discuss the desired layout and look at how water, drainage, electricity and lighting need to connect to it. The position of appliances, worktop and storage can also affect the preparatory work. By aligning these choices in advance, installations and finishing can be carried out according to a clear plan.` }]
    ],
  },
  {
    id: "bZ_11VudR",
    slug: "elektrische-en-sanitaire-aansluitingen",
    categorySlug: "badkamer-en-keukenrenovatie",
    title: `Electrical and plumbing connections`,
    shortDescription: `For a bathroom or kitchen renovation, connections need to be in the right place for the chosen appliances and layout. We map out the existing situation and discuss which connection points need adjusting or renewing. The electrical and plumbing work is aligned with the placement of furniture, appliances and finishing. This allows technical preparations to happen at the right time and unnecessary rework is kept to a minimum.`,
    body: [
      [{ text: `For a bathroom or kitchen renovation, connections need to be in the right place for the chosen appliances and layout. We map out the existing situation and discuss which connection points need adjusting or renewing. The electrical and plumbing work is aligned with the placement of furniture, appliances and finishing. This allows technical preparations to happen at the right time and unnecessary rework is kept to a minimum.` }]
    ],
  },
  {
    id: "G9l52H3VX",
    slug: "terrassen-en-verhardingen",
    categorySlug: "buitenwerken-en-afwatering",
    title: `Terraces and paving`,
    shortDescription: `A terrace or paved area must suit the use of the outdoor space and connect to the home. We discuss the desired dimensions, choice of materials and the transition to doors, paths or garden. The existing substrate and drainage are also included in the preparation. This allows execution to be aligned with the surroundings and the daily use of the outdoor space.`,
    body: [
      [{ text: `A terrace or paved area must suit the use of the outdoor space and connect to the home. We discuss the desired dimensions, choice of materials and the transition to doors, paths or garden. The existing substrate and drainage are also included in the preparation. This allows execution to be aligned with the surroundings and the daily use of the outdoor space.` }]
    ],
  },
  {
    id: "oVLAFtYcI",
    slug: "opritten-en-tuinpaden",
    categorySlug: "buitenwerken-en-afwatering",
    title: `Driveways and garden paths`,
    shortDescription: `For a driveway or garden path, material, load and connection to the home all play a role. We discuss how the space is used and which route or width is desired. Level differences, existing paving and rainwater drainage are also looked at. The work is aligned with the on-site situation and the chosen finish.`,
    body: [
      [{ text: `For a driveway or garden path, material, load and connection to the home all play a role. We discuss how the space is used and which route or width is desired. Level differences, existing paving and rainwater drainage are also looked at. The work is aligned with the on-site situation and the chosen finish.` }]
    ],
  },
  {
    id: "No6zZyxYA",
    slug: "regenwaterafvoer",
    categorySlug: "buitenwerken-en-afwatering",
    title: `Rainwater drainage`,
    shortDescription: `Well-planned rainwater drainage helps manage precipitation around the home appropriately. We look at the existing drainage and discuss where rainwater is collected, drained off or connected. The approach may depend on the sewer system, the plot and local regulations. Relevant project conditions are therefore checked before the work is agreed.`,
    body: [
      [{ text: `Well-planned rainwater drainage helps manage precipitation around the home appropriately. We look at the existing drainage and discuss where rainwater is collected, drained off or connected. The approach may depend on the sewer system, the plot and local regulations. Relevant project conditions are therefore checked before the work is agreed.` }]
    ],
  },
  {
    id: "UkVAkTz2I",
    slug: "afwatering-rond-de-woning",
    categorySlug: "buitenwerken-en-afwatering",
    title: `Drainage around the home`,
    shortDescription: `Water that collects around the home calls for an assessment of the surroundings, the paving and the existing drainage. We look at where water accumulates and discuss which adjustments are possible within the project. We take into account the slope of terraces or paths and the connection to rainwater drainage. The final solution is determined based on the local situation.`,
    body: [
      [{ text: `Water that collects around the home calls for an assessment of the surroundings, the paving and the existing drainage. We look at where water accumulates and discuss which adjustments are possible within the project. We take into account the slope of terraces or paths and the connection to rainwater drainage. The final solution is determined based on the local situation.` }]
    ],
  },
  {
    id: "qS_Rl8_aB",
    slug: "buitenmuren-en-gevelafwerking",
    categorySlug: "buitenwerken-en-afwatering",
    title: `Exterior walls and façade finishing`,
    shortDescription: `Exterior walls and façade finishing are exposed to weather, moisture and temperature fluctuations. We discuss the existing condition and the desired renewal, such as repair or an adapted finish. Connections around windows, doors and sills are also included. This allows the exterior finish to connect well with the building and with any other façade or insulation work.`,
    body: [
      [{ text: `Exterior walls and façade finishing are exposed to weather, moisture and temperature fluctuations. We discuss the existing condition and the desired renewal, such as repair or an adapted finish. Connections around windows, doors and sills are also included. This allows the exterior finish to connect well with the building and with any other façade or insulation work.` }]
    ],
  },
  {
    id: "gqqr1ah6m",
    slug: "renovatie-van-buitenruimtes",
    categorySlug: "buitenwerken-en-afwatering",
    title: `Renovation of outdoor spaces`,
    shortDescription: `An outdoor space can be redesigned to better connect with your home and daily use. We discuss which parts you want to renew, which materials fit and how the terrace, garden path and other zones connect to each other. Drainage and the transition to the home are also included. The work is aligned with the chosen layout and the scope of the project.`,
    body: [
      [{ text: `An outdoor space can be redesigned to better connect with your home and daily use. We discuss which parts you want to renew, which materials fit and how the terrace, garden path and other zones connect to each other. Drainage and the transition to the home are also included. The work is aligned with the chosen layout and the scope of the project.` }]
    ],
  },
  {
    id: "VtMcxzQgK",
    slug: "planning-van-renovatiewerken",
    categorySlug: "projectcoordinatie",
    title: `Planning of renovation work`,
    shortDescription: `A renovation schedule brings together the various tasks and their order. We discuss which construction phases are needed and which work must be finished first before the next can start. Material choices and practical circumstances on site can also affect the planning. By aligning the steps clearly, you know what to expect during the project.`,
    body: [
      [{ text: `A renovation schedule brings together the various tasks and their order. We discuss which construction phases are needed and which work must be finished first before the next can start. Material choices and practical circumstances on site can also affect the planning. By aligning the steps clearly, you know what to expect during the project.` }]
    ],
  },
  {
    id: "V0r_Wmt3_",
    slug: "coordinatie-van-vakmensen",
    categorySlug: "projectcoordinatie",
    title: `Coordination of tradespeople`,
    shortDescription: `When several tradespeople work on one project, good mutual coordination is important. We discuss who is involved in the agreed work and align the order and practical arrangements with each other. This allows dependencies between, for example, shell construction, technical installations and finishing to be factored in on time. You have a clear point of contact for the work within the assignment.`,
    body: [
      [{ text: `When several tradespeople work on one project, good mutual coordination is important. We discuss who is involved in the agreed work and align the order and practical arrangements with each other. This allows dependencies between, for example, shell construction, technical installations and finishing to be factored in on time. You have a clear point of contact for the work within the assignment.` }]
    ],
  },
  {
    id: "P7tFb_2yM",
    slug: "afstemming-van-verschillende-bouwfasen",
    categorySlug: "projectcoordinatie",
    title: `Coordination of different construction phases`,
    shortDescription: `Each construction phase prepares the next. Installations, for example, must be planned before walls are closed, while painting and flooring work usually follow preparatory tasks. We map out this interplay and align the phases with the project planning. This way important connections and choices are discussed well before the last moment.`,
    body: [
      [{ text: `Each construction phase prepares the next. Installations, for example, must be planned before walls are closed, while painting and flooring work usually follow preparatory tasks. We map out this interplay and align the phases with the project planning. This way important connections and choices are discussed well before the last moment.` }]
    ],
  },
  {
    id: "VteeGjLuR",
    slug: "opvolging-van-de-werkzaamheden",
    categorySlug: "projectcoordinatie",
    title: `Follow-up of the works`,
    shortDescription: `During execution we follow up on the agreed work and discuss progress with you. If a practical choice is needed or a point of attention affects the planning, we align this in good time. This keeps it clear which parts have been completed and which steps are still to follow. Follow-up focuses on the work that falls within the project assignment.`,
    body: [
      [{ text: `During execution we follow up on the agreed work and discuss progress with you. If a practical choice is needed or a point of attention affects the planning, we align this in good time. This keeps it clear which parts have been completed and which steps are still to follow. Follow-up focuses on the work that falls within the project assignment.` }]
    ],
  },
  {
    id: "btIP8Xeba",
    slug: "communicatie-tijdens-het-project",
    categorySlug: "projectcoordinatie",
    title: `Communication during the project`,
    shortDescription: `Clear communication makes it easier to follow choices and progress during a renovation. We discuss the planning, the work carried out and any points of attention in an understandable way. We also make sure questions about the assignment are addressed at the right moment. This way you know who to contact and which decisions are needed for the next phase.`,
    body: [
      [{ text: `Clear communication makes it easier to follow choices and progress during a renovation. We discuss the planning, the work carried out and any points of attention in an understandable way. We also make sure questions about the assignment are addressed at the right moment. This way you know who to contact and which decisions are needed for the next phase.` }]
    ],
  },
  {
    id: "zRexMYUee",
    slug: "oplevering-en-projectoverdracht",
    categorySlug: "projectcoordinatie",
    title: `Completion and project handover`,
    shortDescription: `At completion, we review the agreed work together and discuss any remaining points of attention. It is also made clear which project information or documentation is available for handover. This gives you an overview of the parts completed and the information that belongs to the project. The exact completion is aligned with the nature and scope of the assignment.`,
    body: [
      [{ text: `At completion, we review the agreed work together and discuss any remaining points of attention. It is also made clear which project information or documentation is available for handover. This gives you an overview of the parts completed and the information that belongs to the project. The exact completion is aligned with the nature and scope of the assignment.` }]
    ],
  }
];
