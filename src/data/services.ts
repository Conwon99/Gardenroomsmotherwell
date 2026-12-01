import type { PhotoName } from "./photos";

export interface Block { title: string; text: string[]; list?: string[] }
export interface Service {
  path: string;
  short: string;
  metaTitle: string;
  metaDesc: string;
  h1: string;
  intro: string;
  photo: PhotoName;
  chips: string[];
  blocks: Block[];
  includes: string[];
  faqs: { q: string; a: string }[];
}

export const services: Service[] = [
  {
    path: "/garden-offices/",
    short: "Garden offices",
    metaTitle: "Garden Offices Motherwell | Insulated Home Offices | North Lanarkshire",
    metaDesc:
      "Insulated garden offices built in Motherwell, Wishaw, Bellshill and across North Lanarkshire. Wired for power and internet, warm all winter. Free survey and fixed quote.",
    h1: "A garden office you'll actually want to work in",
    intro:
      "Two minutes' walk from the back door, with a door that shuts. We design and build insulated garden offices for people across North Lanarkshire who are done with working at the kitchen table.",
    photo: "office",
    chips: ["Fully insulated", "Data cable to the house", "Desk-height sockets", "No building warrant under 30m²*"],
    blocks: [
      {
        title: "Designed around the way you work",
        text: [
          "We start with the job, not a catalogue. One person on video calls all day needs good acoustics and somewhere to put a camera with a plain wall behind it. Two people sharing a room need two desks and space to pass each other. If you're seeing clients, you'll want a separate entrance path and somewhere to sit them down.",
          "We'll ask how many hours you'll spend in there, which way the garden faces and where your router lives. Then we draw a layout that works, before anyone talks about cladding colours.",
        ],
      },
      {
        title: "Warm in February, comfortable in July",
        text: [
          "Lanarkshire winters are long and damp, so the insulation is what decides whether the office gets used. Floor, walls and roof are all insulated, with a vapour barrier on the warm side so moisture can't get into the frame. Double-glazed doors and windows finish the envelope.",
          "For heat, most people choose an electric panel heater on a timer or an air-to-air heat pump that also cools the room on the few properly hot days we get.",
        ],
        list: ["Insulated floor, walls and roof", "Vapour control layer and breathable membrane", "Double-glazed aluminium or uPVC glazing", "Panel heater or air-to-air heat pump"],
      },
      {
        title: "Internet that doesn't drop out on calls",
        text: [
          "Wi-Fi from the house rarely reaches the bottom of the garden reliably. While the trench for the power cable is open, we lay a data cable alongside it. That gives you a wired connection at the desk for very little extra cost.",
        ],
      },
      {
        title: "Planning and building warrants for garden offices",
        text: [
          "In Scotland, most garden offices are covered by permitted development for outbuildings, as long as they meet the height, position and coverage limits. A home office used by the people who live in the house is normally fine. Regular visitors or staff can change that.",
          "Under Scottish building standards, a detached single-storey room up to 30m² beside a house usually doesn't need a building warrant, provided it has no toilet or shower and keeps the required distances from the house and boundary. It still has to be built to the standards.",
        ],
      },
    ],
    includes: ["Site survey and layout drawing", "Base matched to your ground", "Insulated structure and roof", "Choice of cladding and glazing", "Armoured power supply and consumer unit", "Sockets, lighting and heater", "Data cable from the house", "Internal finish and flooring"],
    faqs: [
      { q: "What size garden office do I need?", a: "One person at a desk fits comfortably in about 2.5m × 2.5m. Two desks, or a desk and a sofa, need more like 4m × 3m. We'll help you work it out on the survey." },
      { q: "Can I use it in winter?", a: "Yes. That's what the full insulation and double glazing are for. With a small heater on a timer it'll be warm by the time you sit down." },
      { q: "Will it need planning permission?", a: "Usually not, if it's for your household's use and meets the permitted development limits. Our planning guide explains them, and we check your plot on the survey." },
    ],
  },
  {
    path: "/garden-gyms/",
    short: "Garden gyms",
    metaTitle: "Garden Gyms Motherwell | Home Gym Buildings | North Lanarkshire",
    metaDesc:
      "Garden gyms in Motherwell and North Lanarkshire with reinforced floors, ventilation and headroom for racks. Train at home all year. Free survey.",
    h1: "A home gym at the end of the garden",
    intro:
      "No commute to the gym, no waiting for the rack. We build garden gyms with floors that take dropped weights, enough height to press overhead and enough air to train hard in.",
    photo: "gym",
    chips: ["Reinforced floor", "Rubber gym flooring", "Cross-ventilation", "Headroom for racks"],
    blocks: [
      {
        title: "The floor is the important bit",
        text: [
          "A standard garden room floor is built for desks and sofas. A gym floor has to cope with a loaded bar being put down hard. We space the joists closer, use a thicker deck and finish it with rubber matting, or a platform where you lift.",
          "If you already own a rack, send us the make and model. Height matters as much as floor area, and plenty of racks are over 2.2m tall.",
        ],
      },
      {
        title: "Keeping it fresh",
        text: [
          "A well-insulated room holds heat, and training adds a lot of it. We put opening windows or vents on opposite walls so air moves through. Bifold doors let you open one whole side on a dry day, and an air-to-air heat pump keeps the room cool in summer and warm in winter.",
        ],
        list: ["Thicker deck on closer joists", "Rubber flooring or a lifting platform", "Vents or windows on opposite sides", "Sockets for treadmill, bike and speakers", "Wall reinforcement for racks and rigs"],
      },
      {
        title: "Sizes that work",
        text: [
          "A bike or rower plus floor space for mat work fits in around 3m × 2.5m. A rack, bench and Olympic bar need about 4m × 3m, because the bar alone is 2.2m long. Cardio and a rack together means 5m × 3m or bigger.",
        ],
      },
      {
        title: "Neighbours",
        text: [
          "Insulated walls and rubber floors take a lot of the noise out, but music and dropped plates still travel. If the gym sits close to a fence, we can add acoustic insulation and face the doors towards your house rather than next door.",
        ],
      },
    ],
    includes: ["Survey and layout around your kit", "Reinforced floor", "Rubber flooring", "Insulated walls and roof", "Bifold or sliding doors", "Ventilation", "Power for cardio machines", "Lighting and heating"],
    faqs: [
      { q: "Will the floor take a squat rack and dropped weights?", a: "Yes. We build gym floors stronger than standard and finish them with rubber. For heavy Olympic lifting we'd add a dedicated platform." },
      { q: "Can I run classes or PT sessions from it?", a: "That's a business use with visitors, which can need planning permission. Check with North Lanarkshire Council before you plan for it." },
      { q: "Does it need a building warrant?", a: "Not usually, if it's under 30m², has no toilet or shower and keeps the required distances. Adding a shower changes that, as our building warrants guide explains." },
    ],
  },
  {
    path: "/garden-studios/",
    short: "Garden studios",
    metaTitle: "Garden Studios Motherwell | Art, Music & Craft Rooms",
    metaDesc:
      "Garden studios for painting, music, crafts and treatment rooms in Motherwell and North Lanarkshire. The right light, power and finishes for the job.",
    h1: "Studios for making, playing and creating",
    intro:
      "A room built for one thing does that thing better. Painting, sewing, recording, woodwork, beauty treatments: we plan the light, power and surfaces around what you'll be doing in there.",
    photo: "studio",
    chips: ["Light planned for the work", "Extra circuits", "Easy-clean floors", "Acoustic upgrades"],
    blocks: [
      {
        title: "Light for artists",
        text: [
          "Steady, even daylight is easier to paint by than sunlight moving across the easel. Where the garden allows, we put the larger windows on the north side and keep south-facing glass modest. Inside, daylight-balanced lighting means colours look right on dark winter afternoons too.",
        ],
      },
      {
        title: "Sound for musicians",
        text: [
          "Standard insulation already cuts a fair bit of noise. For drums or amplifiers, we add denser acoustic insulation, double-boarded walls and well-sealed doors. A timber building won't match a professional studio, but it can be quiet enough to play in the evening without complaints.",
        ],
      },
      {
        title: "Power and finishes for makers",
        text: [
          "Kilns, compressors and sewing machines want their own circuits, and paint, clay and glue want a floor you can scrub. We'll fit what the work needs and add a sink if the drainage can reach.",
        ],
        list: ["Glazing positioned for the light you need", "Dedicated circuits for heavy kit", "Vinyl or sealed floors", "Optional sink", "Acoustic insulation for music rooms"],
      },
      {
        title: "Seeing clients at home",
        text: [
          "A treatment room for massage, nails or therapy means customers coming to your house, which can count as a business use. Talk to North Lanarkshire Council's planning team early, before you commit to a design.",
        ],
      },
    ],
    includes: ["Survey and layout", "Insulated structure", "Glazing planned for light", "Extra circuits as needed", "Hard-wearing floor", "Lighting and heating", "Optional sink", "Optional acoustic upgrade"],
    faqs: [
      { q: "Can I put a kiln in a garden studio?", a: "Many small electric kilns can go in, with their own circuit and the manufacturer's clearances and ventilation. Tell us the model and we'll plan around it." },
      { q: "How soundproof can a garden music room be?", a: "Quiet enough for evening practice with acoustic upgrades, but not as isolated as a purpose-built studio. We'll be straight with you about what to expect." },
    ],
  },
  {
    path: "/garden-rooms-with-toilet/",
    short: "With toilet or shower",
    metaTitle: "Garden Rooms With Toilet or Shower | Motherwell | Building Warrants Explained",
    metaDesc:
      "Garden rooms with a WC or shower room in Motherwell and North Lanarkshire. Drainage, hot water and the building warrant that sanitary facilities bring.",
    h1: "Garden rooms with a toilet or shower room",
    intro:
      "A WC turns a garden office into somewhere you can spend the whole day. A shower makes a garden gym complete. In Scotland it also means a building warrant, so we plan these builds with that in mind from day one.",
    photo: "twin",
    chips: ["WC or shower room", "Gravity or pumped drainage", "Building warrant handled", "Frost-protected pipes"],
    blocks: [
      {
        title: "Why a toilet changes the paperwork",
        text: [
          "Under Scottish building standards, a small detached room in your garden usually doesn't need a building warrant. That exemption doesn't apply once the room contains a sanitary facility such as a toilet, basin or shower. So a garden room with a WC needs a building warrant from North Lanarkshire Council before work starts.",
          "It's not a reason to avoid one. It means drawings, an application and inspections, and it adds time to the programme. We build that into the plan and the price, so it isn't sprung on you halfway through.",
        ],
      },
      {
        title: "Where the waste goes",
        text: [
          "The first question on the survey is drainage. If a soil pipe or inspection chamber is close by and the room sits level with it or above it, gravity does the work. If the room is further away or lower down, a macerator or small pump lifts the waste back to the drain.",
        ],
        list: ["WC and basin, or a full shower room", "Electric water heater or instant shower", "Insulated supply pipe buried below frost depth", "Extractor fan and moisture-resistant boards", "Drain-down points for winter"],
      },
      {
        title: "Hot water and frost",
        text: [
          "Cold water comes from the house in insulated pipe, buried deep enough to stay clear of frost. Hot water usually comes from a compact electric heater in the room, so it's hot straight away. If the room won't be heated through winter, we fit drain-down points so the pipes can be emptied before a cold snap.",
        ],
      },
      {
        title: "Not a separate house",
        text: [
          "A garden office or gym with a WC is still an outbuilding used alongside your home. Add a bedroom and kitchen and it becomes living accommodation, which needs full planning permission as well as a warrant. If that's the goal, say so at the start and we'll plan it properly.",
        ],
      },
    ],
    includes: ["Drainage survey", "Building warrant drawings and application support", "WC, basin and/or shower", "Water heater", "Insulated water supply", "Extraction", "Wet-area finishes", "All standard garden room items"],
    faqs: [
      { q: "Does a garden room with a toilet need a building warrant in Scotland?", a: "Yes. Small garden rooms are normally exempt, but the exemption doesn't cover a building containing a sanitary facility. Expect to apply to North Lanarkshire Council's building standards team." },
      { q: "Do I need a pump for the toilet?", a: "Only if the room is lower than the drain it connects to, or too far away for a gravity fall. We check levels on the survey." },
    ],
  },
  {
    path: "/insulated-garden-rooms/",
    short: "Insulated garden rooms",
    metaTitle: "Insulated Garden Rooms Motherwell | Year-Round Garden Buildings",
    metaDesc:
      "What makes a garden room usable all year in Scotland: insulation, vapour control, glazing, roofing and heating. Built in Motherwell and North Lanarkshire.",
    h1: "Insulated garden rooms for Scottish winters",
    intro:
      "A summerhouse is for summer. A garden room should be usable on a wet Tuesday in January. Here's what goes into making one that is, and the questions to ask any builder you're comparing.",
    photo: "inside",
    chips: ["Floor, walls & roof insulated", "Vapour control layer", "Double glazing", "Sized heating"],
    blocks: [
      {
        title: "Insulation on all six sides",
        text: [
          "Heat escapes through the floor and roof as well as the walls. A room insulated only in the walls will feel cold underfoot and lose heat through the ceiling. Every room we build is insulated in the floor, the walls and the roof.",
        ],
      },
      {
        title: "Stopping condensation where you can't see it",
        text: [
          "Warm, damp air inside the room wants to escape outwards. If it reaches cold timber inside the wall, it condenses there and rots the frame from the inside. A vapour control layer on the warm side stops that. A breathable membrane and a ventilated gap behind the cladding let any moisture out. It's the most important part of the build that you never see.",
        ],
      },
      {
        title: "Glazing and roofing",
        text: [
          "Doors and windows are double-glazed in aluminium or uPVC. The roof is insulated, with a single-piece rubber membrane laid to a fall so rain runs off into the gutter rather than sitting on top.",
        ],
        list: ["Insulated floor, walls and roof", "Vapour control layer on the warm side", "Breathable membrane and ventilated cladding", "Double-glazed doors and windows", "Rubber membrane roof with gutters"],
      },
      {
        title: "Heating it",
        text: [
          "A well-insulated room needs surprisingly little heat. Most people use an electric panel heater on a thermostat and timer. If you'll be in there every day, or want cooling too, an air-to-air heat pump is cheaper to run.",
        ],
      },
    ],
    includes: ["Insulated floor, walls and roof", "Vapour control layer", "Breathable membrane", "Ventilated cladding", "Double glazing", "Rubber membrane roof", "Gutters and downpipe", "Heating sized to the room"],
    faqs: [
      { q: "Is an insulated garden room warm enough to use all winter?", a: "Yes, with a small heater. The insulation does most of the work, so running costs stay modest." },
      { q: "What's the difference from a log cabin?", a: "A log cabin's walls are usually single-skin timber with no insulation or vapour control. A garden room is built as an insulated, layered wall like a house, which is why it stays warm and dry." },
    ],
  },
  {
    path: "/family-garden-rooms/",
    short: "Family & hobby rooms",
    metaTitle: "Family Garden Rooms Motherwell | Playrooms, Dens & Entertaining Space",
    metaDesc:
      "Garden playrooms, teenage dens, games rooms and entertaining spaces in Motherwell and North Lanarkshire. Larger and split-layout garden rooms.",
    h1: "More room for the whole household",
    intro:
      "A playroom now and a teenage den later. A games room with a bar. Somewhere for the grandparents to sit in the sun. A bigger garden room gives the house a room it didn't have.",
    photo: "glazing",
    chips: ["Split layouts", "Kitchenette options", "Bifold doors to the deck", "Up to 30m² without a warrant*"],
    blocks: [
      {
        title: "One building, two rooms",
        text: [
          "A partition wall with its own door turns one building into two spaces, each with its own heating and lights. An office and a playroom, or a gym and a store. It's usually cheaper than two separate buildings and takes less of the garden.",
        ],
      },
      {
        title: "Made for having people round",
        text: [
          "Open the bifolds and the room and the deck become one space. Add a kitchenette with a sink, a fridge and worktop sockets and you won't be running back to the house all evening.",
        ],
        list: ["Bifold or wide sliding doors", "Kitchenette with sink and fridge", "Partitioned rooms", "Outside lights and sockets", "Deck built with the room"],
      },
      {
        title: "Size and the rules",
        text: [
          "Most families keep bigger rooms under 30m² so no building warrant is needed, as long as there's no toilet and the distances are met. Planning-wise, the room and your other outbuildings must leave at least half the garden undeveloped, and the height limits still apply. Over 30m² is possible. It just needs a warrant, and we'll plan for it.",
        ],
      },
      {
        title: "Where it becomes an annexe",
        text: [
          "If someone will live or sleep in it regularly, it's no longer a garden room in planning terms. Treat it as an annexe from the start, with planning permission and a building warrant.",
        ],
      },
    ],
    includes: ["Layout for how you'll use it", "Optional partition", "Bifold or sliding doors", "Optional kitchenette", "Lighting inside and out", "Heating", "Decking", "Internal finish"],
    faqs: [
      { q: "How big can a garden room be without permission?", a: "There's no set floor area under permitted development. The limits are height, position and keeping at least half the garden undeveloped. For building warrants, 30m² is the usual threshold." },
      { q: "Can a teenager sleep out there?", a: "Occasional sleepovers are one thing. Regular sleeping accommodation brings in building standards and usually planning permission, so plan for it properly if that's the idea." },
    ],
  },
];

export const byPath = (p: string) => services.find((s) => s.path === p);
