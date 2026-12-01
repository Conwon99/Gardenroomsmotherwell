// Business details. Blank values are genuine gaps — fill them in, don't invent them.
export const SITE = {
  name: "Motherwell Garden Rooms",
  url: "https://gardenroomsmotherwell.co.uk",
  phone: "", // TODO: tracking number, e.g. "01698 000000"
  phoneIntl: "", // TODO: e.g. "+441698000000"
  email: "", // TODO
  formAction: "https://formspree.io/f/xrppjavg", // shared Garden Rooms form; leads carry their page URL
  ga4: "", // TODO
  lat: 55.7892,
  lng: -3.9915,
};
export const tel = SITE.phoneIntl ? `tel:${SITE.phoneIntl}` : "";

// North Lanarkshire only. One list, no per-town pages.
export const towns = {
  core: ["Motherwell", "Wishaw", "Bellshill", "Carfin", "New Stevenston", "Holytown", "Newarthill", "Cleland", "Newmains", "Overtown"],
  monklands: ["Airdrie", "Coatbridge", "Chapelhall", "Calderbank", "Viewpark", "Plains", "Caldercruix"],
  east: ["Shotts", "Harthill", "Allanton", "Salsburgh"],
};
export const allTowns = [...towns.core, ...towns.monklands, ...towns.east];
