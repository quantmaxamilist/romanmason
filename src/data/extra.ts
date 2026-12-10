// Derived lists (not copy): the client's own photographs, with their real pixel sizes.
// Sources, so the next person knows what can be replaced with a better copy:
//   p-*    sent by Ian on 10 Dec 2026 (WhatsApp, 1600px), or taken from the public photos on his
//          Facebook page, RomanMason Construction (1024–1600px).
//   s-*    cut out of phone screenshots he sent; the full-size originals are still on his phone.
//   feat-*, work-*  from the old website (2024–2025).
// `alt` is a plain description of what the photo shows. No places or project names are claimed,
// except "Stables", which is on the sign in the photo.

export type Cat = 'extensions' | 'new-build' | 'interiors' | 'outside' | 'on-site';
export type Photo = { id: string; w: number; h: number; alt: string; cat?: Cat };

export const cats: { slug: Cat; label: string }[] = [
  { slug: 'extensions', label: 'Extensions' },
  { slug: 'new-build', label: 'New build' },
  { slug: 'interiors', label: 'Interiors' },
  { slug: 'outside', label: 'Outside' },
  { slug: 'on-site', label: 'On site' },
];

const P = (id: string, w: number, h: number, cat: Cat, alt: string): Photo => ({ id, w, h, cat, alt });

export const ph = {
  orangeryWisteria: P('p-orangery-wisteria', 1600, 1200, 'extensions', 'Glazed garden room across the back of a period terrace, with wisteria over the roof'),
  stables: P('p-stables', 1600, 1200, 'new-build', 'Garages with dormer rooms above, around a block-paved courtyard, with a Stables sign'),
  oakStair: P('p-oak-stair', 1600, 1200, 'interiors', 'Oak staircase beside a slatted timber wall'),
  barnGlazing: P('p-barn-glazing', 1600, 1200, 'extensions', 'Brick house with a glazed roof section over the garden doors and a new porcelain patio'),
  pergola: P('p-pergola', 1290, 996, 'outside', 'Covered seating area and porcelain patio beside a brick building'),
  balconyExtension: P('p-balcony-extension', 1600, 1200, 'extensions', 'Two-storey rear extension with a roof balcony and cream render'),
  vaultedKitchen: P('p-vaulted-kitchen', 1600, 1200, 'on-site', 'Vaulted kitchen extension with rooflights, close to finished'),
  oakTable: P('p-oak-table', 1600, 1200, 'interiors', 'Oak dining table in a sunlit room with a herringbone floor and rooflight'),
  stablesCar: P('p-stables-car', 1600, 1200, 'new-build', 'Roman Mason Construction car in front of a new brick building with an external stair'),
  blackCladding: P('p-black-cladding', 1600, 1200, 'extensions', 'Extension clad in black timber against red brick'),
  orangeryHouse: P('p-orangery-house', 1290, 991, 'extensions', 'Back of a large rendered house with an orangery and a new sandstone patio'),
  booth: P('p-booth', 1200, 1600, 'interiors', 'Button-back booth seating under a cage pendant light'),
  ianOnSite: P('p-ian-on-site', 1242, 914, 'on-site', 'Digging out for a new driveway, with a Roman Mason Construction jacket in the foreground'),
  stablesStair: P('p-stables-stair', 1600, 1200, 'new-build', 'Steel staircase up the gable of a new brick building'),
  balconyDeck: P('p-balcony-deck', 1600, 1200, 'extensions', 'Balcony deck with a glass balustrade outside a rendered extension'),
  barnPatio: P('p-barn-patio', 1600, 1200, 'outside', 'Porcelain patio along a brick wall with sliding doors'),
  venetianCeiling: P('p-venetian-ceiling', 1030, 718, 'interiors', 'Lounge with a polished Venetian plaster ceiling and feature wall'),
  sprayMachine: P('p-spray-machine', 1242, 1552, 'on-site', 'Spray render machine'),
  rearLawn: P('p-rear-lawn', 1600, 1200, 'extensions', 'Back of an extended house with a balcony, above a newly laid lawn'),
  stablesDormers: P('p-stables-dormers', 1600, 1200, 'new-build', 'Dormer windows above roller garage doors'),
  kitchenTall: P('p-kitchen-tall', 1600, 1200, 'interiors', 'Tall kitchen units with built-in ovens and a marble splashback'),
  gardenRoom: P('p-garden-room', 1290, 902, 'outside', 'Brick garden room with full-height sliding doors'),
  glazedGableInside: P('s-glazed-gable-inside', 939, 1254, 'extensions', 'Inside a glazed gable extension, looking out to the garden through bi-fold doors'),
  vaultedKitchen2: P('p-vaulted-kitchen-2', 1600, 1200, 'on-site', 'Vaulted kitchen extension with an island and sliding doors, during finishing'),
  orangeryHouse2: P('p-orangery-house-2', 1290, 1016, 'extensions', 'Rendered house with an orangery, seen across the garden'),
  venetianStair: P('s-venetian-stair', 800, 1600, 'interiors', 'Polished plaster wall beside a staircase with step lights'),
  garageBuild: P('p-garage-build', 1242, 954, 'on-site', 'Double garage going up in brick'),
  glazedGable: P('p-glazed-gable', 1200, 1600, 'extensions', 'Glazed gable extension with sliding doors, in the snow'),
  oakPorch: P('s-oak-porch', 734, 981, 'extensions', 'Oak-framed porch with sandstone steps on a rendered house'),
  singleStorey: P('p-single-storey', 1024, 768, 'extensions', 'Single-storey rendered extension with bi-fold doors'),
  timberFrame: P('p-timber-frame', 1600, 1200, 'on-site', 'Timber stud walls and ceiling joists in a building under construction'),
  darkKitchen: P('s-dark-kitchen', 734, 551, 'interiors', 'Dark kitchen units with an oak worktop'),
  garageDoors: P('p-garage-doors', 1600, 1200, 'new-build', 'Grey roller garage doors set in red brick'),
  showerRoom: P('s-shower-room', 939, 704, 'interiors', 'Walk-in shower room with large-format tiles'),
  gazebo: P('s-gazebo', 734, 551, 'outside', 'Oak gazebo over a paved base'),
  dining: P('p-dining', 1024, 768, 'interiors', 'Dining room with a wide garden window and rooflights'),
  roofTrusses: P('s-roof-trusses', 735, 983, 'on-site', 'Vaulted roof trusses and scaffolding inside a new extension'),
  driveway: P('s-driveway', 734, 551, 'outside', 'Block-paved driveway in front of a rendered house'),
  render: P('feat-render', 1302, 1922, 'extensions', 'Rendered extension with tall arched windows'),
  vaultedRoom: P('s-vaulted-room', 939, 704, 'interiors', 'Vaulted room with a wide picture window'),
  salon: P('p-salon', 1242, 883, 'interiors', 'Salon interior with marble-effect walls'),
  openPlan: P('s-open-plan', 939, 704, 'interiors', 'Open-plan room with a herringbone floor and rooflights'),
  kitchen: P('feat-kitchen', 1920, 1300, 'interiors', 'Finished kitchen with exposed beams and a window seat'),
  fencing: P('s-fencing', 735, 983, 'outside', 'New timber fence going in along a lane'),
  timberFrame2: P('p-timber-frame-2', 1200, 1600, 'on-site', 'Timber stud framing around a window'),
  featureCeiling: P('s-feature-ceiling', 735, 551, 'interiors', 'Stepped feature ceiling with downlights in a newly plastered room'),
  loft: P('p-loft', 768, 1024, 'on-site', 'Plastered loft room with a dormer window'),
  blockwork: P('s-blockwork', 735, 551, 'on-site', 'Blockwork extension shell open to the garden'),
  archedDoors: P('work-13', 801, 602, 'extensions', 'Rendered house with arched glazed doors opening onto a stone patio'),
  bathroom: P('work-20', 602, 802, 'interiors', 'Bathroom with a freestanding bath and brass-framed shower'),
  roofTimbers: P('s-roof-timbers', 734, 1287, 'on-site', 'Roof timbers over a blockwork extension'),
  brickSteps: P('work-14', 801, 602, 'outside', 'Curved brick steps and retaining wall'),
  kitchenDetail: P('feat-kitchen-detail', 1920, 1300, 'interiors', 'Fitted kitchen cabinets with plinth lighting'),
  scaffold: P('s-scaffold', 735, 533, 'on-site', 'Brick house wrapped in scaffolding'),
  whiteExtension: P('work-08', 801, 602, 'extensions', 'White rendered extension with sliding doors and new brick steps'),
  darkIsland: P('work-22', 640, 480, 'interiors', 'Kitchen with a dark island, marble worktop and pendant lights'),
  frenchDoors: P('s-french-doors', 734, 550, 'interiors', 'French doors and a rooflight in a new room'),
  joists: P('feat-joists', 1920, 1300, 'on-site', 'New floor joists and roof timbers over red steel beams'),
  logBurner: P('work-19', 602, 802, 'interiors', 'Living room with a log burner and parquet floor'),
  scaffoldRear: P('s-scaffold-rear', 734, 551, 'on-site', 'Rear extension in scaffolding under a blue sky'),
  darkRoof: P('work-21', 801, 602, 'extensions', 'White rendered single-storey extension with a dark roof and patio doors'),
  slattedLounge: P('work-23', 640, 480, 'interiors', 'Lounge with a slatted feature wall and corner sofa'),
  vaultedShell: P('s-vaulted-shell', 734, 981, 'on-site', 'Vaulted extension shell with rooflights and sliding doors'),
  roof: P('feat-roof', 1920, 1300, 'on-site', 'New slate roof with a rooflight'),
  beamDiner: P('work-18', 602, 802, 'interiors', 'Kitchen diner with exposed beams and an oak table'),
  // Shown as a pair on the gallery page (the Facebook post: "Before and after of a beautiful wrap around extension").
  wrapBefore: P('p-wrap-before', 1195, 951, 'on-site', 'Semi-detached house in scaffolding before a wrap-around extension'),
  wrapAfter: P('p-wrap-after', 1242, 963, 'extensions', 'The same house after its wrap-around extension'),
  companyCar: P('p-company-car', 1600, 900, 'new-build', 'Roman Mason Construction car'),
} satisfies Record<string, Photo>;

// Gallery order: strongest first, categories interleaved. The before/after pair is shown separately.
const notInGrid = new Set(['wrapBefore', 'wrapAfter', 'companyCar']);
export const gallery: Photo[] = Object.entries(ph).filter(([k]) => !notInGrid.has(k)).map(([, p]) => p);

// The homepage colonnade: five bays, one per category, each cycling through its best photos.
// The middle bay (III) is the widest, as in a temple front.
export const bays: { cat: Cat; photos: Photo[] }[] = [
  { cat: 'new-build', photos: [ph.stables, ph.stablesStair, ph.stablesDormers] },
  { cat: 'interiors', photos: [ph.oakStair, ph.booth, ph.oakTable] },
  { cat: 'extensions', photos: [ph.orangeryWisteria, ph.orangeryHouse, ph.blackCladding, ph.balconyExtension] },
  { cat: 'outside', photos: [ph.pergola, ph.barnPatio, ph.gardenRoom] },
  { cat: 'on-site', photos: [ph.vaultedKitchen, ph.ianOnSite, ph.timberFrame] },
];

// A header photo for each blog post, matched to its subject.
export const postPhoto: Record<string, Photo> = {
  'house-extension-cost': ph.orangeryWisteria,
  'construction-companies-in-cheshire': ph.stables,
  'construction-company-cheshire': ph.stablesCar,
  'masonry-construction': ph.stablesDormers,
  'do-you-need-a-project-manager-for-your-build': ph.ianOnSite,
  'planning-a-construction-project': ph.timberFrame,
  'professional-construction-company': ph.vaultedKitchen,
  'right-builder-for-your-project': ph.oakStair,
  'commercial-builders-cheshire': ph.stablesStair,
  'project-management-cheshire': ph.garageBuild,
  'spray-rendering-cheshire': ph.sprayMachine,
  'extensions-in-cheshire': ph.balconyExtension,
  'multi-floor-construction-cheshire': ph.rearLawn,
  'building-contractors-cheshire': ph.barnGlazing,
  'building-firm-in-cheshire': ph.orangeryHouse,
  'builders-cheshire': ph.blackCladding,
};

// Responsive sources. Old-site `work-*` photos have a 480px copy; everything else has a 640px copy
// when it is wider than 700px and an 1100px copy when it is wider than 1160px.
export const srcsetOf = (p: Photo) => {
  const b = `/media/photos/${p.id}`;
  if (p.id.startsWith('work-')) return `${b}-s.webp 480w, ${b}.webp ${p.w}w`;
  const out: string[] = [];
  if (p.w > 700) out.push(`${b}-s.webp 640w`);
  if (p.w > 1160) out.push(`${b}-m.webp 1100w`);
  out.push(`${b}.webp ${p.w}w`);
  return out.join(', ');
};
export const smallOf = (p: Photo) => `/media/photos/${p.id}${p.w > 700 || p.id.startsWith('work-') ? '-s' : ''}.webp`;

export const roman = (n: number) => ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX'][n] || String(n);
