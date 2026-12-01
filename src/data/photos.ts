export interface Photo { src: string; alt: string; w: number; h: number }
const p = (src: string, alt: string, w: number, h: number): Photo => ({ src, alt, w, h });
export const photo = {
  office: p("insulated-garden-office-sliding-doors", "Insulated garden office with anthracite sliding doors and cedar cladding", 1275, 1080),
  glazing: p("garden-room-full-height-glazing", "Garden room with a full-height glazed front and cedar side panels", 1360, 900),
  deck: p("garden-room-with-deck", "Cedar garden room with French doors and a timber deck on a lawn", 1229, 806),
  steps: p("garden-room-french-doors-steps", "Garden room with French doors above a deck and wide timber steps", 1400, 1173),
  studio: p("composite-clad-garden-studio", "Grey composite-clad garden studio with corner windows", 1400, 1090),
  gym: p("home-gym-garden-building", "Garden gym with bifold doors folded open onto decking", 1360, 960),
  inside: p("garden-room-interior-heater", "Finished garden room interior with wood-effect flooring, downlights and an electric panel heater", 1400, 1050),
  twin: p("cedar-garden-building-two-doors", "Long cedar garden building with two pairs of French doors", 864, 672),
};
export type PhotoName = keyof typeof photo;
