import type { Lang } from "@/i18n/config";

/** The ten interactive tools from "ARLY Construct Proje Sunumu" (kaynak/…pdf), in the order of the presentation. */
export type ToolSlug =
  | "ontwerpstudio"
  | "kostencalculator"
  | "voor-na"
  | "renovatiecheck"
  | "keuken-badkamer-studio"
  | "kleur-materiaal"
  | "energie-premies"
  | "woningwaarde-planning"
  | "mijn-project"
  | "renovatiecoach";

export interface ToolMeta {
  slug: ToolSlug;
  number: number;
  icon: string; // lucide icon name, rendered by components/Icon.astro
  featured?: boolean;
  title: Record<Lang, string>;
  short: Record<Lang, string>;
  intro: Record<Lang, string>;
  /** Three short selling points, shown on the showcase cards. */
  points?: Record<Lang, string[]>;
}

export const tools: ToolMeta[] = [
  {
    slug: "ontwerpstudio",
    number: 1,
    icon: "pen-tool",
    featured: true,
    points: {
      nl: ["Uw eigen foto als vertrekpunt", "Stijlen en materialen van ons team", "Muren, ramen en deuren blijven op hun plaats"],
      fr: ["Votre propre photo comme point de départ", "Styles et matériaux de notre équipe", "Murs, fenêtres et portes restent en place"],
      en: ["Your own photo as the starting point", "Styles and materials by our team", "Walls, windows and doors stay in place"],
    },
    title: { nl: "ARLY Ontwerpstudio", fr: "Studio de design ARLY", en: "ARLY Design Studio" },
    short: {
      nl: "Upload een foto van uw ruimte en zie een fotorealistisch ontwerpconcept in onze stijlen en materialen.",
      fr: "Téléchargez une photo de votre pièce et découvrez un concept photoréaliste dans nos styles et matériaux.",
      en: "Upload a photo of your room and see a photorealistic design concept in our styles and materials.",
    },
    intro: {
      nl: "Upload een foto van uw woonkamer, keuken, badkamer of een andere ruimte, kies een van de stijlen die ons team uitwerkte en ontdek hoe die ruimte er gerenoveerd kan uitzien. Muren, ramen en deuren blijven waar ze zijn — enkel afwerking, kleur, verlichting en meubilair veranderen.",
      fr: "Téléchargez une photo de votre séjour, cuisine, salle de bain ou autre pièce, choisissez l'un des styles élaborés par notre équipe et découvrez à quoi elle pourrait ressembler une fois rénovée. Murs, fenêtres et portes restent en place — seuls les finitions, couleurs, éclairage et mobilier changent.",
      en: "Upload a photo of your living room, kitchen, bathroom or another room, pick one of the styles our team developed and discover how it could look after renovation. Walls, windows and doors stay where they are — only finishes, colours, lighting and furniture change.",
    },
  },
  {
    slug: "kostencalculator",
    number: 2,
    icon: "calculator",
    featured: true,
    points: {
      nl: ["Kies werken, oppervlakte en afwerkingsniveau", "Meteen een indicatieve budgetvork", "Stuur het resultaat door voor een offerte"],
      fr: ["Choisissez travaux, surface et niveau de finition", "Une fourchette de budget immédiate", "Envoyez le résultat pour un devis"],
      en: ["Choose works, floor area and finish level", "An instant indicative budget range", "Send the result for a quote"],
    },
    title: { nl: "Renovatiecalculator", fr: "Calculateur de rénovation", en: "Renovation cost calculator" },
    short: {
      nl: "Kies uw werken en afwerkingsniveau en krijg meteen een indicatieve budgetvork.",
      fr: "Choisissez vos travaux et le niveau de finition et obtenez une fourchette de budget indicative.",
      en: "Choose your works and finish level and instantly get an indicative budget range.",
    },
    intro: {
      nl: "Kies het type renovatie, de oppervlakte en het afwerkingsniveau. De calculator toont een indicatieve budgetvork op basis van onze richtprijzen. Werkposten worden nooit dubbel geteld.",
      fr: "Choisissez le type de rénovation, la surface et le niveau de finition. Le calculateur affiche une fourchette indicative basée sur nos prix de référence. Les postes ne sont jamais comptés deux fois.",
      en: "Choose the type of renovation, the floor area and the finish level. The calculator shows an indicative budget range based on our reference prices. Items are never counted twice.",
    },
  },
  {
    slug: "voor-na",
    number: 3,
    icon: "columns-2",
    title: { nl: "Voor & na vergelijken", fr: "Comparer avant & après", en: "Before & after" },
    short: {
      nl: "Vergelijk met een schuifregelaar echte projecten en uw eigen ontwerpconcepten.",
      fr: "Comparez avec un curseur nos vrais projets et vos propres concepts de design.",
      en: "Use a slider to compare real projects and your own design concepts.",
    },
    intro: {
      nl: "Sleep de schuifregelaar om de situatie voor en na te vergelijken. Bekijk onze echte realisaties, of uw eigen foto naast de ontwerpconcepten die u in de Ontwerpstudio maakte.",
      fr: "Faites glisser le curseur pour comparer l'avant et l'après. Découvrez nos vraies réalisations ou votre propre photo à côté des concepts créés dans le Studio de design.",
      en: "Drag the slider to compare before and after. View our real projects, or your own photo next to the concepts you created in the Design Studio.",
    },
  },
  {
    slug: "renovatiecheck",
    number: 4,
    icon: "clipboard-check",
    featured: true,
    title: { nl: "Renovatiecheck", fr: "Check-up rénovation", en: "Renovation check" },
    short: {
      nl: "Zes korte vragen: ontdek wat uw woning het meest nodig heeft.",
      fr: "Six questions courtes : découvrez ce dont votre maison a le plus besoin.",
      en: "Six quick questions: find out what your home needs most.",
    },
    intro: {
      nl: "Heeft uw woning renovatie nodig, en waar begint u best? Beantwoord zes korte vragen en krijg uw persoonlijke prioriteiten.",
      fr: "Votre maison a-t-elle besoin d'une rénovation, et par où commencer ? Répondez à six questions et obtenez vos priorités personnelles.",
      en: "Does your home need renovating, and where should you start? Answer six quick questions and get your personal priorities.",
    },
  },
  {
    slug: "keuken-badkamer-studio",
    number: 5,
    icon: "chef-hat",
    title: { nl: "Keuken- & badkamerstudio", fr: "Studio cuisine & salle de bain", en: "Kitchen & bathroom studio" },
    short: {
      nl: "Combineer kasten, werkbladen, vloeren en accessoires tot uw eigen stijl.",
      fr: "Combinez armoires, plans de travail, sols et accessoires selon votre style.",
      en: "Combine cabinets, worktops, floors and fittings into your own style.",
    },
    intro: {
      nl: "Stel uw keuken of badkamer samen: kies kasten, werkblad, vloer en accessoires en zie meteen het materialenbord van uw combinatie.",
      fr: "Composez votre cuisine ou salle de bain : choisissez armoires, plan de travail, sol et accessoires et voyez aussitôt la planche de matériaux.",
      en: "Put together your kitchen or bathroom: choose cabinets, worktop, floor and fittings and instantly see the material board for your combination.",
    },
  },
  {
    slug: "kleur-materiaal",
    number: 6,
    icon: "palette",
    title: { nl: "Kleur- & materiaalsimulator", fr: "Simulateur couleurs & matériaux", en: "Colour & material simulator" },
    short: {
      nl: "Vergelijk wandkleuren, vloeren en oppervlakken naast elkaar.",
      fr: "Comparez couleurs murales, sols et surfaces côte à côte.",
      en: "Compare wall colours, floors and surfaces side by side.",
    },
    intro: {
      nl: "Kies een wandkleur, vloer en oppervlakteafwerking en vergelijk twee sferen naast elkaar voor u beslist.",
      fr: "Choisissez une couleur murale, un sol et une finition et comparez deux ambiances côte à côte avant de décider.",
      en: "Choose a wall colour, floor and surface finish and compare two atmospheres side by side before you decide.",
    },
  },
  {
    slug: "energie-premies",
    number: 7,
    icon: "leaf",
    title: { nl: "Energie & renovatiepremies", fr: "Énergie & primes à la rénovation", en: "Energy & renovation grants" },
    short: {
      nl: "Schat de mogelijke energiebesparing en ontdek welke premies kunnen gelden.",
      fr: "Estimez l'économie d'énergie possible et découvrez les primes envisageables.",
      en: "Estimate possible energy savings and see which grants may apply.",
    },
    intro: {
      nl: "Ontdek de mogelijke impact van energiebesparende renovaties op uw verbruik en budget, en welke officiële premies of leningen u best eens nakijkt.",
      fr: "Découvrez l'impact possible des rénovations énergétiques sur votre consommation et votre budget, et quelles primes ou prêts officiels vérifier.",
      en: "Discover the possible impact of energy-saving renovations on your consumption and budget, and which official grants or loans are worth checking.",
    },
  },
  {
    slug: "woningwaarde-planning",
    number: 8,
    icon: "trending-up",
    title: { nl: "Woningwaarde & planning", fr: "Valeur & planning", en: "Home value & schedule" },
    short: {
      nl: "Bekijk een waardescenario en de indicatieve fasering van uw renovatie.",
      fr: "Voyez un scénario de valeur et le phasage indicatif de votre rénovation.",
      en: "See a value scenario and the indicative phasing of your renovation.",
    },
    intro: {
      nl: "Verken een investeringsscenario voor uw woning en bekijk een indicatieve tijdlijn van uw renovatie, van voorbereiding tot oplevering.",
      fr: "Explorez un scénario d'investissement pour votre habitation et consultez un calendrier indicatif de votre rénovation, de la préparation à la réception.",
      en: "Explore an investment scenario for your home and view an indicative timeline for your renovation, from preparation to handover.",
    },
  },
  {
    slug: "mijn-project",
    number: 9,
    icon: "folder-kanban",
    featured: true,
    title: { nl: "Mijn renovatieproject", fr: "Mon projet de rénovation", en: "My renovation project" },
    short: {
      nl: "Bundel al uw keuzes, berekeningen en ontwerpen in één projectdossier.",
      fr: "Regroupez vos choix, calculs et designs dans un seul dossier projet.",
      en: "Bring all your choices, calculations and designs together in one project file.",
    },
    intro: {
      nl: "Alles wat u in de tools bewaart, komt hier samen: per ruimte, met budget, ontwerpen en notities. Druk het af als PDF of stuur het met één klik naar ARLY Construct.",
      fr: "Tout ce que vous enregistrez dans les outils se retrouve ici : par pièce, avec budget, designs et notes. Imprimez-le en PDF ou envoyez-le en un clic à ARLY Construct.",
      en: "Everything you save in the tools comes together here: by room, with budget, designs and notes. Print it as a PDF or send it to ARLY Construct in one click.",
    },
  },
  {
    slug: "renovatiecoach",
    number: 10,
    icon: "message-circle",
    title: { nl: "ARLY Renovatiecoach", fr: "Coach rénovation ARLY", en: "ARLY Renovation Coach" },
    short: {
      nl: "Stel uw vragen over renovatie, onze diensten en de volgende stap.",
      fr: "Posez vos questions sur la rénovation, nos services et la prochaine étape.",
      en: "Ask about renovation, our services and your next step.",
    },
    intro: {
      nl: "Stel uw vragen over renovatie, de volgorde van werken of onze diensten. Onze digitale coach is opgebouwd uit de kennis en werkwijze van ARLY Construct en verwijst voor prijzen en technische beslissingen naar een vakman.",
      fr: "Posez vos questions sur la rénovation, l'ordre des travaux ou nos services. Notre coach numérique est construit à partir du savoir-faire et de la méthode d'ARLY Construct et renvoie vers un professionnel pour les prix et décisions techniques.",
      en: "Ask about renovation, the order of works or our services. Our digital coach is built on ARLY Construct's knowledge and way of working and refers you to a tradesperson for prices and technical decisions.",
    },
  },
];

export const toolBySlug = (slug: string) => tools.find((t) => t.slug === slug);

/** Tools that are live in this version. The others are finished in a later release: their pages are not built and they are not linked anywhere. */
export const LIVE_TOOL_SLUGS: ToolSlug[] = ["ontwerpstudio", "kostencalculator"];
export const liveTools = tools.filter((t) => LIVE_TOOL_SLUGS.includes(t.slug));
export const isToolLive = (slug: ToolSlug) => LIVE_TOOL_SLUGS.includes(slug);
