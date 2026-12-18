import type { HomeContent } from "../types";

const home: HomeContent = {
  hero: {
    title: "Your trusted partner for quality home improvement",
    description:
      "We bring together aesthetics and sustainability, attention to detail and technical expertise, creating constructions that retain their value today and in the future.",
    cta: "Request a quote",
    floatingQuote:
      "Team Arly has brought real added value to my home. Their ability to combine functionality with refined design is unmatched.",
    floatingAuthor: "Client in Belgium",
  },
  about: {
    badge: "Project",
    title: "home improvement specialists",
    paragraph:
      "Welcome to ARLY Construct, where your vision is central to every project we undertake. We deliver high-quality construction and renovation solutions by combining refined design with structural expertise and lasting quality. With an eye for detail and clear communication throughout the process, we translate ideas into carefully finished spaces you can rely on and enjoy for years to come.",
    ctaQuestionLabel: "Question about your project?",
    ctaWhatsapp: "Send us a photo",
    ctaGeneralLabel: "General question",
    ctaContact: "Contact us",
  },
  stats: [
    {
      value: "10+",
      title: "10+ years experience",
      description: "For years, we have been improving homes with craftsmanship and expertise",
    },
    {
      value: "50+",
      title: "50+ completed projects",
      description: "More than 50 successful projects delivered with quality and care",
    },
    {
      value: "7",
      title: "7 skilled employees",
      description: "Our team of 7 experts guarantees top quality",
    },
    {
      value: "100%",
      title: "100% customer satisfaction",
      description: "All our clients are satisfied with our work and service",
    },
  ],
  services: {
    badge: "Diensten",
    title: "Our Services",
    description: "Discover which of our services best suits the needs of your project",
    viewAll: "View all services →",
    requestQuote: "Request a quote",
    categories: [
      {
        number: 1,
        title: "General construction and full renovation",
        description:
          "From a complete home renovation to a targeted intervention: we guide your project from the first conversation to completion.",
        items: [
          "Full home renovation",
          "Partial renovations",
          "Renovation of apartments and buildings",
          "Renovations and reorganising the layout",
          "Preparation and planning of renovation work",
        ],
      },
      {
        number: 2,
        title: "Shell construction and structural work",
        description:
          "The technical foundation of every construction or renovation project, from demolition to structural adjustments.",
        items: [
          "Demolition and preparatory work",
          "Masonry work",
          "Interior walls and openings",
          "Floor and concrete work",
          "Structural adjustments",
          "Support and reinforcement work",
        ],
      },
      {
        number: 3,
        title: "Roofing, façade and insulation",
        description: "Protect and insulate your home with roofing, façade and waterproofing work that is fully coordinated.",
        items: [
          "Roof renovation",
          "Roof insulation",
          "Façade renovation",
          "Façade insulation",
          "Waterproofing and roof details",
          "Roof windows and connections",
        ],
      },
      {
        number: 4,
        title: "Interior finishing",
        description: "The finishing touches that give your interior its final shape, colour and character.",
        items: [
          "Interior walls and drywall",
          "Ceilings and suspended ceilings",
          "Plastering work",
          "Painting work",
          "Flooring and tiling",
          "Doors and interior joinery",
        ],
      },
      {
        number: 5,
        title: "Electricity, lighting and solar energy",
        description: "Electrical installations, lighting and solar panels, tailored to your home and your energy use.",
        items: [
          "Electrical installations during renovation",
          "Sockets, switches and connection points",
          "Indoor and outdoor lighting",
          "Solar panels and inverters",
          "Electrical connection of solar panels",
          "Combining solar panels with a heat pump",
        ],
      },
      {
        number: 6,
        title: "Sanitary, heating, heat pumps and ventilation",
        description: "Water, heat and air: the technologies that determine your home's comfort.",
        items: [
          "Water pipes and sanitary installations",
          "Drainage pipes and sewerage",
          "Heating installations",
          "Heat pumps",
          "Underfloor heating and radiators",
          "Ventilation and HVAC",
          "Combining a heat pump with solar panels",
        ],
      },
      {
        number: 7,
        title: "Bathroom and kitchen renovation",
        description: "The two most intensive rooms in your home, from layout to the final finishing detail.",
        items: [
          "Fully renovating a bathroom",
          "Sanitary ware and bathroom installations",
          "Walk-in showers and baths",
          "Tiling in bathroom and kitchen",
          "Kitchen renovation and new layout",
          "Electrical and plumbing connections",
        ],
      },
      {
        number: 8,
        title: "Outdoor work and drainage",
        description: "Terraces, driveways and well-thought-out drainage that protect your outdoor space and your home.",
        items: [
          "Terraces and paving",
          "Driveways and garden paths",
          "Rainwater drainage",
          "Drainage around the home",
          "Exterior walls and façade finishing",
          "Renovation of outdoor spaces",
        ],
      },
      {
        number: 9,
        title: "Project coordination",
        description: "The planning, follow-up and communication that keep your renovation clear and predictable.",
        items: [
          "Planning of renovation work",
          "Coordination of tradespeople",
          "Coordination of different construction phases",
          "Follow-up of the works",
          "Communication during the project",
          "Completion and project handover",
        ],
      },
    ],
  },
  ourWork: {
    badge: "Our work",
    title: "Get inspired by our work",
    description: "Discover how we have transformed homes with our craftsmanship and our eye for detail.",
    projects: [
      {
        title: "Modern living room",
        description:
          "This living room renovation brought a refined, modern atmosphere and improved comfort in our client's home in Belgium. We redesigned the layout, upgraded the finishes and delivered high-quality craftsmanship to create a bright, inviting space ideal for both everyday use and entertaining. With care for every detail, we created a living space that perfectly balances style, functionality and durability.",
        category: "Living Room",
        duration: "4 weeks",
        testimonial:
          "ARLY Construct completely transformed our living room into a space we truly love spending time in. The quality of the work was excellent and the team was professional, reliable and clear in communication from start to finish. We are extremely satisfied with the result!",
        author: "Sophie Van den Broeck",
        image: "/images/work/moderne-woonkamer.webp",
      },
      {
        title: "Outdoor garden path installation",
        description:
          "Our team designed and installed a sustainable and visually appealing garden path to improve the outdoor space. Using high-quality materials, we created a seamless path that blends naturally into the landscape, offering both functionality and aesthetic charm. The result is a stylish, expertly crafted path that elevates the entire garden design.",
        category: "External Works",
        duration: "1 month",
        testimonial:
          "ARLY Construct completely transformed our garden into a beautiful and practical outdoor space. The team was professional, well organised and attentive throughout the project, and the quality of the work exceeded our expectations. We are very satisfied with the final result!",
        author: "Thomas Peeters",
        image: "/images/work/tuinpad.webp",
      },
      {
        title: "Bathroom renovation",
        description:
          "We gave this bathroom a fresh, modern new life with high-quality tiling, sleek fixtures and efficient lighting. The layout was optimised to make the most of the space, creating a luxurious and relaxing atmosphere. The final result is a beautifully finished bathroom that enhances both comfort and functionality.",
        category: "Bathroom",
        duration: "6 weeks",
        testimonial:
          "ARLY Construct did a fantastic job renovating our bathroom, turning it into a stylish and comfortable space. The quality of the work was excellent and the team was professional, responsive and clear in communication throughout the project. We are extremely satisfied with the result!",
        author: "Laura De Smet",
        image: "/images/work/badkamerrenovatie.webp",
      },
    ],
  },
  testimonials: {
    badge: "Testimonials",
    title: "Hear from our clients",
    description: "Read about the experiences of our satisfied clients with Arly Construct and the quality of our craftsmanship.",
    items: [
      {
        quote:
          "From the first quote to the last tile, everything went smoothly. Fast, tidy, and exactly what we'd agreed on. Our new bathroom is a real eye-catcher now!",
        author: "Julien Dubois",
      },
      {
        quote:
          "Genuinely impressed by the final result in our living room. Details we hadn't even thought of were taken care of, and the finish is superb. Recommended to anyone looking for quality.",
        author: "Laura De Smet",
      },
      {
        quote:
          "We'd already gotten quotes from a few other contractors, but the clarity and friendliness here gave us confidence right away. Our living room looks completely different now, in the best way!",
        author: "Sophie Van den Broeck",
      },
      {
        quote:
          "My garden had been neglected for years. Now I have an outdoor space I actually want to sit in every evening. Everything ran on schedule with no surprises.",
        author: "Thomas Peeters",
      },
      {
        quote:
          "Our kitchen used to be outdated and cramped, now it's the nicest room in the house. The timeline was kept and our ideas about the layout were genuinely considered.",
        author: "Emma Van Damme",
      },
      {
        quote:
          "A leak in our roof finally sorted out, and the attic insulated and finished right after. Clear pricing agreed upfront, no surprises on the invoice.",
        author: "Lukas Willems",
      },
      {
        quote:
          "A full renovation is usually stressful, but we barely felt it with this team. Everything was well planned and carried out neatly. Our house feels brand new.",
        author: "Nathalie Claes",
      },
      {
        quote:
          "For our extension we wanted a contractor who actually keeps their word. That's exactly what we got: clear communication and the budget kept tight.",
        author: "Bram De Clercq",
      },
    ],
  },
  faq: {
    badge: "FAQ",
    title: "We answer your questions",
    description: "Still have questions? Send us your request below.",
    cta: "Get in touch",
    items: [
      {
        q: "In which areas does Arlyconstruct carry out work?",
        a: "We work across Belgium: in Flanders, Brussels and Wallonia. Send us your municipality and a short description of your project, and we'll discuss the planning and a site visit.",
      },
      {
        q: "How do I get a building or renovation project started?",
        a: "We start by discussing your plans, the current condition of the building and what you expect from the project. Photos, drawings or available technical information help us understand the request. We then consider whether a site visit or further assessment is needed, which tasks depend on one another, and what decisions or documents should be prepared. This gives us a clear basis for discussing the next step and a possible approach with you.",
      },
      {
        q: "What should a renovation quotation include?",
        a: "A clear quotation describes the agreed work, the main materials or finish choices, the price and the practical terms for the job. Where relevant, it also sets out assumptions, exclusions, timing and dependencies between tasks. This gives you a basis for reviewing the proposed approach and asking questions before accepting it. The exact contents depend on the size and technical complexity of the project.",
      },
      {
        q: "Can delays occur during a project?",
        a: "Yes. Weather, hidden defects, delivery times, additional decisions or required approvals can affect the schedule. In renovation work, some conditions are not visible until existing finishes or structures are opened up. If a new issue may affect the work or timing, we discuss it with you as soon as possible, explain the available options and agree on any necessary changes to the schedule.",
      },
      {
        q: "Do I need a permit or an architect for my renovation?",
        a: "This depends on the nature and extent of the work, the building's location, and the rules that apply in the relevant Region and municipality. Some interventions may require a permit, notification or an architect; others may be exempt. We discuss this during preparation, but the formal requirements for your specific project should be confirmed with the competent municipality or the architect involved.",
      },
      {
        q: "How are materials and finishes selected?",
        a: "Material choices are matched to the purpose of the space, the substrate, the desired appearance, maintenance needs and the project's technical requirements. We discuss the available options and how materials will meet existing elements. Where relevant, the tradespeople involved take account of manufacturers' instructions and applicable technical requirements. The selected materials and finishes are recorded as clearly as possible in the quotation or project arrangements.",
      },
      {
        q: "Can I stay in my home during the renovation?",
        a: "That depends on which rooms are being worked on, access to the bathroom and kitchen, dust or noise, and site safety. During a larger renovation, some areas may need to remain temporarily unavailable. We discuss in advance which parts of the home need to stay accessible, how the work area will be separated and what practical limitations you can expect during each stage.",
      },
      {
        q: "Does the electrical installation need to be inspected?",
        a: "This depends on the type of electrical work and the applicable requirements. In some cases, a new or modified installation must be checked by an approved inspection body before it is put into service. During preparation, we clarify which electrical tasks are part of the project and who will follow up on the required diagrams, certificates or inspection. The exact requirement is assessed for the specific installation under the rules in force.",
      },
      {
        q: "Are the works insured?",
        a: "The insurance required and the exact cover depend on the type of project, the contractual role of each party and the applicable legal conditions. Liability and decennial liability insurance do not apply in the same way to every job. Before work starts, it is important to establish who is carrying out each part and which insurance documents apply to that project. Please raise this during the project discussion if you would like it clarified.",
      },
      {
        q: "How are payments and additional work handled?",
        a: "Payment terms are set out in writing in the quotation or agreement before work starts. If additional work becomes necessary or you want to change the scope, we first discuss what is involved and any possible effect on the price and schedule. You can then decide before the extra work is carried out. Clear arrangements help avoid misunderstandings and give both parties a shared record of what has been agreed.",
      },
      {
        q: "What types of building and renovation work can I enquire about?",
        a: "You can contact us about general construction and renovation, from a complete renovation to a defined part of the project, such as interior finishing, roofing and façade work, plumbing, electrical work or outdoor areas. The exact scope depends on the building's condition, technical requirements and size of the project. During the first discussion, we review which tasks fit your project and whether specialist tradespeople may also be needed.",
      },
      {
        q: "Are quotations free of charge?",
        a: "That depends on what is needed to assess your request properly. For some jobs, your description and the information available are enough; other projects may require a site visit, measurements or further technical assessment. We will explain in advance whether any of these steps involve a charge, so you know what to expect before deciding how to proceed.",
      },
      {
        q: "How long does a typical renovation project take?",
        a: "There is no single duration that applies to every project. Timing depends on the amount of work, the condition of the building, material and trade availability, drying or curing times, and any permit or inspection steps. Once the scope is clearer, we discuss a realistic sequence and schedule. If circumstances affect the timetable, we review the impact with you.",
      },
      {
        q: "Who follows the work, and how will I receive updates?",
        a: "For the work included in the agreed scope, we clarify in advance who your contact person is and how practical questions or decisions will be handled. Progress and matters requiring your choice or approval are discussed at appropriate points. Where several trades are involved, the sequence of work also matters; the schedule is coordinated with the relevant parties and the arrangements agreed for the project.",
      },
      {
        q: "How are structural changes prepared?",
        a: "Work on load-bearing walls, floors or other structural elements requires careful assessment. The first step is to clarify the change you want and understand the existing structure. If an architect, engineer or structural study is required, the work is coordinated with their plans and advice. This establishes the technical basis and responsibilities before the relevant work begins.",
      },
      {
        q: "Can I buy or supply the materials myself?",
        a: "In some cases, yes, but this should be agreed in advance. Materials you select or supply can affect compatibility, delivery, scheduling, installation and responsibility for defects. We therefore review the product specifications, quantities and delivery date together before work begins. The quotation or project arrangements can clarify who orders, checks and transports the materials and follows up on any missing or damaged items.",
      },
      {
        q: "How are demolition, construction waste or suspected asbestos handled?",
        a: "We agree in advance which elements are to be removed and how resulting materials will be managed within the project scope. Waste is handled in line with applicable rules and the project arrangements. If you suspect asbestos, tell us before any material is disturbed. Asbestos-containing materials require assessment and an appropriate approach; they are not treated as ordinary demolition waste where specialist or legally authorised intervention is required.",
      },
      {
        q: "Can a heat pump, solar panels and ventilation be included in one renovation?",
        a: "They can be considered as part of one project. Suitability and coordination depend on factors such as insulation, heat distribution, the roof, the existing electrical installation and ventilation needs. We map out the planned work together and coordinate its sequence. Technical sizing, connections and any required inspection must be assessed by the relevant qualified professionals for the building and the solution selected.",
      },
      {
        q: "Which VAT rate applies to renovation work?",
        a: "The VAT rate depends on the property, the type of work, the materials and the conditions in force when the invoice is issued. Certain renovation work on private homes may qualify for the reduced rate, but it does not automatically apply to every building or supply. We discuss the information needed for invoicing; the applicable tax treatment is determined by the current rules and the specific circumstances.",
      },
      {
        q: "What happens at handover, and what if I notice a defect?",
        a: "At completion, we review the work carried out within the agreed scope and discuss any visible points that need attention. Findings and any remaining actions can be recorded in writing, together with arrangements for follow-up. Statutory rights and any applicable warranty depend on the agreement, the nature of the issue and the law that applies. Report a problem as soon as possible with a clear description and, if available, photographs.",
      },
    ],
  },
  contact: {
    badge: "Contact",
    title: "Get in touch",
    description:
      "For questions or to further discuss your ideas, we invite you to get in touch with our professional team via the contact details below.",
    emailLabel: "Email",
    phoneLabel: "Phone",
    followUsLabel: "Follow us",
    form: {
      name: "Name*",
      namePlaceholder: "John Smith",
      email: "Email*",
      emailPlaceholder: "john.smith@example.com",
      phone: "Phone Number",
      phonePlaceholder: "+32 470 12 34 56",
      message: "Message*",
      messagePlaceholder: "Hello, I'd like to enquire about...",
      submit: "Send message",
      successMessage: "Thank you! We received your message.",
      errorMessage: "Something went wrong. Please try again.",
      networkError: "Network error. Please check your connection and try again.",
      fileLabel: "Attach files (optional)",
      fileHint: "Click or drag photos, documents or short videos here (max. 10 files, 20 MB in total)",
      fileRemove: "Remove",
      fileTooLarge: "The files are too large together. The maximum is 20 MB in total.",
      fileTypeError: "This file type isn't supported. Please use a photo, a document (PDF, Word, Excel…) or a video (MP4, MOV…).",
      fileTooMany: "You can attach up to 10 files.",
    },
  },
};

export default home;
