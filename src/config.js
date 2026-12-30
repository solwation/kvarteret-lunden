// Reviewed architectural subset of solwation/lunden-3d-apartment src/config.js.
// Source: c079371f6782225e29e9dac51518c509ed8c37e6.
// Measurements marked guess/assumption are visualization estimates, not verified standard fittings.

export const VERTICAL = {
  // y 0 = the finished floor of L1007's Entréplan (våning 1), which is also the street / courtyard level here
  // (SITE.terrain); everything is relative to it. No absolute height (RH2000) is known.
  datum: { y: 0, what: 'FFL L1007 Entréplan (våning 1)', source: 'assumption' },
  levels: [
    // Entréplan = våning 1. bofakta: "Takhöjd ca 3,0 m. Lokalt lägre över tvätt." `slab` = the zone from its finished
    // ceiling to Övre plan's finished floor (assumption)
    { name: 'Entréplan', storey: 1, rh: 3.0, rhSource: 'drawing', slab: 0.25, slabSource: 'assumption' },
    // Övre plan = våning 2. bofakta: "Takhöjd ca 2,8 m. Lokalt ca 2,4 m vid sovrummens fönster." `slab` = our roof
    // zone up to våning 3's finished floor = the upper unit's floor and the loftgång deck (assumption)
    { name: 'Övre plan', storey: 2, rh: 2.8, rhSource: 'drawing', slab: 0.35, slabSource: 'assumption' },
  ],
  // Hus L våning 3–4 (L1201–L1209): floor-to-floor per storey; no RH or section for them here (assumption)
  upper: { storeys: 2, floorToFloor: 3.0, source: 'assumption' },
  // the flat roof over våning 4: its build-up over våning 4's structure top + the sheet-metal capping (assumption)
  // Original #2093 (9da798a): the capping is the light sheet-metal edge round the roof (#110: "takkant i ljus plåt"), not a
  // cover over it: `cappingWidth` = its top flange inwards from the outer edge, `cappingDrop` = how far it folds down over
  // the build-up's face (both *guess*: no section or detail drawing in docs/peab/). Inside the band the felt shows.
  roof: { buildUp: 0.3, capping: 0.05, cappingWidth: 0.3, cappingDrop: 0.1, source: 'assumption' },
};

export const LEVELS = [];

for (let i = 0, y = VERTICAL.datum.y; i < VERTICAL.levels.length; i++) {
  const v = VERTICAL.levels[i];
  LEVELS.push({ name: v.name, storey: v.storey, floor: y, ceiling: v.rh, top: y + v.rh + v.slab });
  y += v.rh + v.slab;
}

export const UNIT_TOP = LEVELS[LEVELS.length - 1].top;

export const storeyFloor = (n) => (n <= LEVELS.length ? LEVELS[n - 1].floor
  : UNIT_TOP + (n - LEVELS.length - 1) * VERTICAL.upper.floorToFloor);

export const SOFFITS = [
  // bofakta: "RH: 2,5m" over Tvätt + Badrum
  { level: 0, x0: 0.2, x1: 2.06, z0: 3.05, z1: 7.6, height: 2.5, extent: 'rooms' },
  // bofakta: "RH: 2,4m" in Sovrum 3 + Sovrum 1, boxed-in ceiling (inklädnad) ~1.5 m deep
  // from the north façade — the access balcony (loftgång) for the units above runs here. The RH 2.4 is local, at
  // the windows ("Lokalt ca 2,4 m vid sovrummens fönster"), not the room height of the whole bedroom; the 1.5 m
  // depth is a guess.
  { level: 1, x0: 0.2, x1: 5.55, z0: 0.46, z1: 0.46 + 1.5, height: 2.4, extent: 'guess' },
  // bofakta: "RH: 2,5m" in WC/dusch
  { level: 1, x0: 0.2, x1: 1.42, z0: 5.05, z1: 7.6, height: 2.5, extent: 'rooms' },
];

export const OPTIONS = { allrumDoor: true };

export const EXTRA_WALLS = [
  { level: 1, option: 'allrumDoor', x0: 1.54, x1: 1.77, z0: 7.6, z1: 7.8 },
];

export const SLIDE_FLIP = [];

export const ROOM_RENAMES = [{ level: 1, from: 'Allrum', to: 'Sovrum 4', option: 'allrumDoor' }];

export const EXTRA_ROOMS = [
  { level: 1, name: 'WC/dusch', x: 0.8, z: 6.4 },
  { level: 0, name: 'Hall', x: 2.75, z: 6.2 }, // the passage by the stair (no label in the plan)
];

export const ROOM_DIVIDERS = [
  { level: 0, x0: 2.06, x1: 2.15, z0: 1.76, z1: 3.05 },
  { level: 0, x0: 2.15, x1: 3.45, z0: 4.86, z1: 4.9 },
  { level: 0, x0: 2.15, x1: 3.25, z0: 7.6, z1: 7.8 },
];

export const ENTRY_DOOR = { color: 0x314d3c, roughness: .58, thickness: .04,
  glass: { width: .36, height: .12, top: .12, frame: .015, thickness: .008,
    frameColor: 0x566b5c, frameRoughness: .4, frameMetalness: .25, color: 0xb5cbd0, opacity: .48, roughness: .22 } };

export const DOOR_HEIGHT = 2.1;

export const DOOR_TRIM = { gap: 0.003, width: 0.07, thickness: 0.012, slideThickness: 0.008 };

export const DOOR_FITTINGS = { height: 1, backset: .065, roseRadius: .026, roseDepth: .008,
  neck: .038, lever: .115, radius: .009, bend: .018, segments: 12,
  lockDrop: .075, lockRadius: .021, lockDepth: .014, turnHeight: .012, turnWidth: .031,
  turnDepth: .008, slotHeight: .026, slotWidth: .003, cylinderHeight: .052, cylinderWidth: .034,
  strikeHeight: .24, strikeWidth: .038, strikeDepth: .003 };

export const EXT_DOOR_HEAD = 2.6;

export const WINDOW_TOP_HUNG_MAX = 40;

export const WINDOWS = [
  { level: 0, facade: 'north', x: 3.85, sill: 0.8, head: 2.6, transom: 0.45, blind: 'light' }, // Kök/matplats
  // #429 (the user's choice): the Verona sofa's westernmost back stands 6 cm out from the façade under the sash, so the
  // sash opens only `max`° (its bottom then ~1 cm short of the back's top rail at z 12.76, patiotest checks it)
  { level: 0, facade: 'south', x: 3.85, sill: 0.6, head: 2.6, transom: 0.45, split: 0.35, opens: 'a', max: 4, blind: 'light' }, // Vardagsrum
  { level: 1, facade: 'north', x: 1.80, sill: 0.9, head: 2.25, transom: 0, blind: 'dark' },   // Sovrum 3
  { level: 1, facade: 'north', x: 3.85, sill: 0.7, head: 2.25, transom: 0, blind: 'dark' },   // Sovrum 1
  { level: 1, facade: 'south', x: 1.45, sill: 0.7, head: 2.4, transom: 0.4, blind: 'dark' },  // Allrum = Sovrum 4 (Sovrum 4)
  // Sovrum 2 (#353, architecture review Issue 10): the user's word (#107) is that it is SMALLER than Sovrum 4's; the
  // original L1007 sheet already draws it so — its opening ~1.41 m (x 3.142…4.552, data/plan.json) against Sovrum 4's
  // ~1.61 m — so the drawing governs (the user, #353): the PDF opening and the sheet's BH 0.7. The width is read off the
  // drawing, not a verified product size; head 2.25 and no transom stay *guesses* (no source gives the head).
  { level: 1, facade: 'south', x: 3.85, sill: 0.7, head: 2.25, transom: 0, blind: 'dark' }, // Sovrum 2
];

// Radiators under the windows (original #1071). SOURCED: Peab heats with water-borne radiators on district heating (info brochure
// 2024-09-11, informationsbroschyr text line 697; fragor-och-svar.txt:150–153), and the floor plans' legend says
// "R RADIATOR PLACERAS UNDER FÖNSTER OM INTE ANNAT ANGES"; Peab's L1004 render (docs/peab/l1004-vardagsrum-render.jpg)
// shows a white panel radiator. Every size below is a *guess* (no radiator schedule in Peab's material): a white compact
// single-panel radiator with convector (type 11-ish), centred under the window board. `bottom` = its underside over the
// floor (cleaning gap), `under` = the clearance from the window board's underside to its top grille, `step` = product
// heights/widths come in 0.1 m steps (the height is rounded down and kept within `min`…`max`), `width` = its share of the
// window opening (rounded to `step`), `gap` = wall to back panel (the brackets), `depth` = back panel to front face,
// `panel` = a panel's thickness. `valve`: a thermostat valve on the east end near the top (a body `len` out of the end,
// radius `r`, `drop` under the top; a head of radius `head` × `headLen`); `pipe` = two white pipes (radius `r`, centre
// `spacing` along x, the first `inset` in from the end) from its underside down into the floor, each with a `rosette`.
// Skipped where the window board is too low for `min` (glass to the floor / a door), over a cabinet or over a floor
// opening. It sticks out under 9 cm from the wall: inside the player's own wall clearance (PLAYER.radius), so no collision.
export const RADIATOR = {
  bottom: 0.15, under: 0.12, step: 0.1, min: 0.3, max: 0.9, width: 0.8,
  gap: 0.015, depth: 0.05, panel: 0.014,
  valve: { len: 0.045, r: 0.011, drop: 0.045, head: 0.024, headLen: 0.075 },
  pipe: { r: 0.0075, spacing: 0.05, inset: 0.035, rosette: 0.022 },
};

// #182 (upstream #1677): OSM ids of the houses by Sävsländegatan, Nattsländegatan and Hattsnäckegränden (shared by the window rows and `south.villas`).
const SOUTH_VILLAS = [
  '333642383', '333642385', '333642389', '333642392', '333642396', '403628166', '403628168', '403628172', '403628174', '403628178', // Sävsländegatan
  '333642384', '333642387', '333642391', '333642393', '333642395', '367079610', '367079611', '367079612', '367079613', '367079616', // Nattsländegatan
  '333642386', '333642390', '333642397', '403628164', '403628170', '403628176', // Hattsnäckegränden
];
// #183 (upstream #1678): OSM ids of the houses along Sankt Lars väg south of the hospital (nr 56-66; shared by the window rows and `south.whiteHouses`).
const SOUTH_LARS_VAG = ['88457551', '88457559', '88457560', '88457562', '88457571', '88457572', '88457578', '88457584', '88457587', '88457589', '88457593', '88457596', '88457604'];
// #1807 (Google 3D 05_norra_skolor_*, 06_kunskapsskolan_*): colours of the school yards' optional `detail` (play corners, see src/schoolyard.js): `fence` a mid green mesh fence, `pad` the teal
// play surface that shows in the oblique views at the long pavilion; hex values, like every position and size in a `detail`, are a *guess*.
const YARD_COLORS_1807 = {"lawn":0x5d8a3a,"sand":0xd6c39a,"hedge":0x3b5828,"wood":0x8a6a48,"seat":0x2f2f2f,"roof":0xa8483a,"slide":0xc9a227,"fence":0x3f8a52,"pad":0x2a9d8f};
export const SITE = {
  // Terrain (#79). Kv. Lunden stands on a garage box: the courtyard ("den upphöjda gården", info brochure
  // p. 16) lies on the garage deck at our Entréplan / patio level (y 0; the lower row houses have their
  // patios "mot den gemensamma gården", and their entrances "direkt från gatan", so Sankt Lars väg north
  // of Hus L is at y 0 too; #256: its east leg and Karpvägen slope down southwards, `east` / `west`). Around the box the ground lies one storey lower: Å-husen A and B have a
  // "Våning -1 (sutteräng)" (overview plans p. 24) and the green between A and B lies "utanför den
  // upphöjda gården och ner mot å-rummet". `park` = that level. `box` = the garage box (plan rects);
  // its edges (#254) are measured on the suterräng plan (våning −1) and the level lines on våning 1
  // (docs/peab/kalibrerad/). South of Hus L the roads outside the box go down to the park level over `slope` m
  // (guess). The garage entrance ("INFART GARAGE", våning −1; "NEDFART TILL GARAGE UNDER KVARTERET", situation
  // plan) is in the box's west wall south of Hus C, reached from Karpvägen over a short asphalt drive.
  terrain: {
    // #346 (docs/peab/arkitekturgranskning-2026-10-04.md, issue 03): every terrain height here is RELATIVE, in metres to
    // `ref`: the courtyard on the garage box = our Entréplan's finished floor = model y 0 (LEVELS[0].floor). Peab's material
    // gives no plushöjd (RH 2000) for it, so `ref.plus` stays null — no height in the model is a surveyed level.
    // `documented` = the plans' only level differences (overview plans S2 / våning 1), each a LOCAL condition at its own
    // place, never summed into one site-wide fall: the courtyard ~3 m above the park / å-rum (`park`, taken by the box's
    // retaining walls), the east ramp ~0.9 m (`ramp.drop`), the east stair ~1.4 m (`stairs[0].drop`), the NW stair by
    // Hus C ~1 m (`west.profile` at the stair). Everything between (slopes, break points, wall heights) is a guess until
    // a grading plan or section turns up (tools/terraintest.html checks the joins, not the terrain's truth).
    ref: { y: 0, plus: null }, documented: { park: 3, ramp: 0.9, eastStair: 1.4, nwStair: 1.0 },
    // `slope` (guess): only east of Sankt Lars väg, outside the plot, does the ground ease down to the park level over
    // that many metres south of Hus L's back; round the courtyard the 3 m is a vertical retaining wall (no slope crosses it)
    park: -3, north: 12.7, slope: 8,
    // the box (#254): the west part from Hus C's west façade (the garage's outer wall towards Karpvägen) to Hus B's
    // west façade and south to the level line at z 52.5 (the yard south of Hus C: second pergola, sandbox,
    // odlingslådor); the middle part up to the level line "NIVÅSKILLNAD CA 3M" from Hus B's NE corner to Hus A's
    // west façade (z 33.3); the east part up to Hus A's north face. The green between A and B is outside it.
    // #255: the east part ends at x 11.6; beyond it a strip x 11.6…13.5 inside a wall along Sankt Lars väg holds the
    // ramp ("RAMP NIVÅSKILLNAD CA 0,9M", våning 1: from Hus L's east gable at z 11.5 to a landing at z 24.5…27.25 that
    // opens onto the walk along Hus A). #256: the landing is the box's last part; the `ramp` falls `drop` m from it (z1)
    // northwards to the street level by the gable (z0), where the east leg lies 0.9 m below the courtyard.
    box: [{ x0: -70.5, x1: -41.7, z0: 12.1, z1: 52.5 }, { x0: -41.7, x1: -9.76, z0: 12.1, z1: 33.3 }, { x0: -9.76, x1: 11.6, z0: 12.1, z1: 28.8 },
      { x0: 11.6, x1: 13.5, z0: 24.5, z1: 27.25 }],
    // #1151: windows in the box's park-facing retaining walls, where våning −1 (upstream docs/peab/kalibrerad/vaning-m1-300dpi.png,
    // p46) draws window symbols in the garage's outer wall: `edges` = [box edge z (south faces, looking +z), [[x0, x1] …]],
    // read at 23.61 px/m with the entrance hall's inner faces (x −69.95 / −41.61, z 51.8) as anchors (±0.1 m). The south
    // wall of INFART GARAGE between Hus C and the C/B stair has four 1.82 m windows plus a 0.97 m one between the stair and
    // Hus B; the big hall's wall between Hus B and Hus A (the level line z 33.3) three. Only the horizontal placement and
    // count are sourced: `sill` / `head` (metres over the park level outside) are *guess* (the plans give no heights,
    // under the garage's ceiling −0.35); frames / panes reuse the Å-husen's listed windows (NEIGHBOR_OPENINGS.site).
    boxWindows: { sill: 1.1, head: 2.2, edges: [
      [52.5, [[-66.35, -64.53], [-61.35, -59.53], [-56.31, -54.49], [-52.84, -50.97], [-43.05, -42.08]]],
      [33.3, [[-20.61, -18.79], [-17.39, -15.57], [-14.17, -12.35]]]] },
    ramp: { x0: 11.6, x1: 13.5, z0: 11.5, z1: 24.5, drop: 0.9 },
    garageDoor: { x: -70.5, z0: 41, z1: 47, h: 2.6, drive: -77.22 }, // `drive`: the asphalt reaches west to Karpvägen
    // East of the courtyard (#255) Sankt Lars väg lies only ~1 m below it, not a storey: from x0 (Hus A's east façade) to
    // x1 (the road's far edge) the ground follows `profile` ([z, y] pairs, linear); east of the road it blends into the
    // park level over `blend` m (north of Hus L's back: back to the street level).
    // (#261: x1 = the far pavement's edge, the long brick building's west face)
    // #256 (the user: the street towards HepCat Store slopes): the east leg is level with the entrances up to z −10 (HepCat's
    // north end, guess), 0.9 m down by Hus L's east gable (the ramp's foot, våning 1), 1.4 m at the foot of the stair, park
    // level further south (guess). The strip along the gable (x `gable`…) falls from the entrance path (z 0) to the ramp's
    // foot; from `level` (the front yard's east edge) to `walk` (our pavement's inner edge) a grass bank meets the road.
    east: { x0: 9.42, x1: 31.3, blend: 2.5, gable: 11.6, level: 13.5, walk: 18.4, profile: [[-10, 0], [11.6, -0.9], [30.0, -1.4], [44, -3]] },
    // #256: Karpvägen also slopes south (våning 1: "NIVÅSKILLNAD CA 1M" at a "TRAPPA" by Hus C's NW corner). West of `x`
    // (Hus C's west façade line) the ground follows `profile` (fitted to where the stair's risers end on the plan, then
    // down to the park level where the garage drive starts, z 40.5 = garageDoor.z0 − 0.5, so the drive in front of the
    // door is level with the garage floor (#346; the slope in between: guess). The `stair`: `risers` lines from x0 (its foot) to x1 (the top),
    // running from where the sloping verge meets each step south to z1; from z1 to Hus C a retaining wall.
    west: { x: -70.5, profile: [[-2.8, 0], [11.25, -1.0], [40.5, -3]], stair: { x0: -70.5, x1: -68.69, z1: 10.6, risers: 7 } },
    // stairs from the courtyard (y 0) going south, `z` = the box edge they leave; `drop` m in `steps` (default: down to
    // the park level, ~0.17 m each, a `landing` halfway); `walk` = paving from the foot. #255: "TRAPPA NIVÅSKILLNAD CA
    // 1,4M" (våning 1: 9 risers x 11.6…13.5, z 27.25…30) from the landing at the walk along Hus A down to the walk east
    // to Sankt Lars väg (z 30…31.8). #254: "TRAPPA" between Hus C and Hus B (from the level line at z 52.5 down to
    // z ≈ 59). #1204 (downstream #46): x −47.4…−44.4, the full flight width drawn on våning −1 and våning 1 (both ≈ 3.0 m,
    // ±0.15 m graphical reading; was 1.5 m); risers, landing and handrail height stay as before (not dimensioned, *guess*).
    stairs: [{ x0: 11.6, x1: 13.5, z: 27.25, step: 0.3, drop: 1.4, steps: 9, walk: { x0: 11.6, x1: 19.7, z0: 29.95, z1: 31.8 } }, // the walk meets the pavement along Sankt Lars väg (SITE.roads)
      { x0: -47.4, x1: -44.4, z: 52.5, step: 0.3, landing: 1.0 }],
  },
  // façade texture of the other blocks: one window per 3 × 3 m. `storey` = one generic floor-to-floor height for Hus A, B
  // and C (assumption, #344): plan brochure S2 gives only their storey counts (A suterräng + 1–4, B suterräng + 1–3,
  // C 1–5 = `storeys` from `base` in `blocks`), not equal or known heights; it sets their eaves, window rows and loggias
  bay: 3.0, storey: 3.0,
  // the Å-husen's shape (#145, #258), measured on the calibrated overview plans (upstream architectural reference):
  // each corner is a loggia over the full height, `corners` per block = [length along x, depth along z] in m (A and B: the
  // north ones 3.4 × 2.0, the south ones 5.9 × 2.05 with the middle 7.5 m standing out; Hus C is turned: its NE one opens
  // east, 2.0 × 4.15). White slabs and rendered inner walls ("håligheter … vitputsade", info brochure), a brick pier at
  // the outer corner and one `midAt` m along a front longer than `mid` (the plans draw it), a slatted railing in the façade
  // line. `recesses` per block: { face n|e|s|w, a0, a1 (plan coordinate along the face), depth, from/to (storeys, counted
  // from `base`; none = all), door (the storey with the entrance door) } — white-rendered entrance recesses (A/B north,
  // A west / B east at the park level, Hus C east with loggias above). `plants` = share of the loggias with a plant.
  // #266 (upstream architectural reference, upstream architectural reference): on every storey the longer
  // inner wall has a glazed `door` from the flat in the inner corner (`gap` from the other inner wall) and a `window`
  // `from` m from the façade line, up to `max` wide and `gap` short of the door (NW 1.0 m, SW 2.2 m on the plans); the
  // other inner wall is solid. A loggia whose floor is at the ground (the flats' uteplatser, våning 1 on the courtyard)
  // has a brick `parapet` (h, t: guess) with a light coping instead of the railing, with an `open`ing next to the
  // flat's wall on the longer front (våning 1: the band stops ~0.85 m short, x −7.2…−6.4 for Hus A NW). The upper
  // storeys keep the light slatted metal railing (thin lines on våning 2–4, Peab's aerial render). `entrance`: the
  // recess's glazed door (w) with a sidelight (side), a canopy over the mouth (out, at, t), a house letter beside it.
  loggia: { pier: 0.5, rail: 1.05, plants: 0.35, mid: 4.5, midAt: 3.5,
    door: { w: 0.9, h: 2.3, gap: 0.08 }, window: { from: 0.9, max: 2.2, gap: 0.5, sill: 0.8, head: 2.3 },
    parapet: { h: 1.05, t: 0.2, open: 0.85, coping: 0.04 },
    entrance: { w: 1.1, side: 0.55, h: 2.35, canopy: { out: 0.7, at: 2.85, t: 0.14 }, sign: 0.42 } },
  // their roof: a low hip roof with the ridge along the long side (N–S), roofing felt ("papp", Peab's Q&A). #348: each
  // house's own shape = these defaults with the block's `hip` over them (`roofSpec` in surroundings.js), its eaves at its
  // own wall top (base + storeys × storey: A over våning 4, B over våning 3, C over våning 5). Roof plans: Hus B's on the
  // våning 4 sheet, Hus A's on våning 5 (page 26 of the plan brochure, same calibration as docs/peab/kalibrerad/): both draw
  // the eave line 0.13–0.21 m outside the façade (`overhang` 0.18) and the hips at 45° in plan meeting a N–S ridge
  // (= the same pitch on all four sides, as modelled), with a roof box near the north end of the ridge (`box`: plan
  // rectangle, read off; its height `h` over the roof is a guess — Peab's aerial render shows a light box there). There is
  // no roof plan for Hus C (våning 5 is its top storey and no sheet shows its roof): it keeps the defaults and no box,
  // though the render shows one. `rise` (ridge over the eave line) and `edge` (the metal edge's top over the wall top) are
  // guesses from the aerial render: no section or elevation gives the pitch or heights. The vent hoods are illustrative.
  hipRoof: { rise: 1.5, overhang: 0.18, edge: 0.32 },
  // #345: the Å-husen's façade openings per house and face (n|e|s|w = the outer façade line between the corner
  // loggias), read off the calibrated overview plans (upstream architectural reference; våning 5 for Hus C
  // from page 26 of the plan brochure, same calibration) where the plans draw a window or door in the outer wall:
  // [a0, a1 (plan x on n/s, z on e/w), from, to (storeys counted from the block's `base`), kind ('door'; else a window)].
  // The loggias' and entrance recesses' own openings are not here (#258, #266); the park-level doors under the
  // courtyard deck are not inferred as outdoor doors; #729 verifies the A/B park entries separately. Only the horizontal placement and the count are sourced: the plans give
  // no heights or frame division, so `openingSize` (sill / head over the storey floor) and the window's mullion and
  // transom are the old grid tile's guess. A face missing here falls back to the old 3 × 3 m window grid
  // (`bay`, `storey`); fallback faces of Hus A/B/C now: none.
  openingSize: { sill: 0.8, head: 2.3, door: 2.3 },
  facades: {
    'Hus A': {
      n: [[-5.04, -3.2, 1, 4], [-2.02, -0.62, 1, 4], [2.94, 4.76, 1, 4], [0.3, 1.74, 2, 4]], // våning 1: the entrance recess
      e: [[31.84, 33.5, 1, 4], [35.82, 37.44, 1, 4], [39.08, 40.74, 1, 4], [42.38, 43.78, 1, 4], [44.98, 46.36, 1, 4], [48.02, 49.84, 1, 4]],
      s: [[-2.62, -0.8, 0, 4], [0.52, 2.34, 0, 4]],
      w: [[33.96, 34.76, 0, 0, 'door'], [35.82, 37.44, 0, 4], [39.08, 40.74, 0, 4], [44.98, 46.36, 0, 4], [48.02, 49.84, 0, 4],
        [31.84, 33.5, 1, 4], [42.38, 43.78, 1, 4]],
    },
    'Hus B': {
      n: [[-37.22, -35.4, 1, 3], [-31.72, -30.28, 1, 3], [-28.96, -27.14, 1, 3], [-34.0, -32.6, 2, 3]],
      e: [[36.24, 36.76, 0, 0], [37.06, 37.86, 0, 0, 'door'], [40.32, 41.96, 0, 3], [43.62, 45.22, 0, 3], [49.46, 50.9, 0, 3],
        [52.64, 54.46, 0, 3], [36.38, 37.98, 1, 3], [46.88, 48.28, 1, 3]],
      s: [[-34.6, -32.78, 0, 3], [-31.46, -29.64, 0, 3]],
      w: [[36.38, 37.98, 1, 3], [40.32, 41.96, 1, 3], [43.62, 45.22, 1, 3], [46.88, 48.28, 1, 3], [49.46, 50.9, 1, 3], [52.64, 54.46, 1, 3]], // våning −1: against the garage
    },
    'Hus C': {
      n: [[-63.82, -62.22, 0, 4], [-60.72, -58.94, 0, 4], [-57.34, -55.52, 0, 4]],
      e: [[18.11, 20.31, 0, 4], [25.53, 26.97, 0, 4], [28.97, 30.79, 0, 4]],
      s: [[-63.02, -61.4, 0, 4], [-59.76, -58.14, 0, 4]],
      w: [[18.58, 20.4, 0, 4], [21.98, 23.58, 0, 4], [25.4, 27.06, 0, 4], [28.88, 30.32, 0, 4]],
    },
  },
  old: { bay: 2.6, storey: 3.6, roofPitch: 0.6 }, // the old S:t Lars buildings (style: 'old'): rise = pitch × half depth
  // the school straight across Sankt Lars väg (#126, upstream architectural reference): two high
  // storeys of brick with white quoins, trim and plinth, arched windows below, square ones above, a dark metal
  // roof with chimneys. One façade texture tile = a bay × the whole height (`storey`); `rows` = window-light
  // centres and sizes. A greenhouse in its yard and a brick wall with a black coping along the pavement (2.0 m since #1534).
  school: { bay: 3.0, storey: 8.6, roofPitch: 0.32, rows: [{ y: 2.05, s: [0.95, 1.6, 1] }, { y: 5.95, s: [0.95, 1.35, 1] }],
    // #564 photo interpretation, not measured: see docs/validation/issue-564/README.md.
    mapped: { roofRise: 1.05, roofSlope: .24, roofGrid: 1.2, seam: .6,
      white: 0xeeeae1, joint: 0xc3bbb0, glass: 0x405660,
      // Edge indices of unchanged OSM 88457612. Two windows on visible outer fronts;
      // centre/rear/connecting-wing counts obscured by trees are guesses.
      bays: [4,0,2,5,2,0,4,0,4,0,4,0,2,5,2,0,4,0,4,0],
      fronts: [4,8,12], width: 1.5, sill: [1.05,5.25], head: [3.45,7.5],
      archRise: .20, frame: .12, mullion: .045, quoin: .65, jointStep: .43,
      plinth: .72, belt: [4.3,.22], cornice: [[-.45,.32,.12],[-.23,.14,.23],[-.08,.16,.34]],
      dentil: { step: .48, width: .16, height: .22, depth: .20 },
      chimneys: [[-34,-62],[-12,-62],[11,-62]], chimney: [.65,1.45,.65], cap: [.82,.12,.82],
      brick: { mortar: '#96877b', base: [125,64,46], variation: 26 },
      metal: ['#53585b','#333a3e','#697074'] },
    // #1534 (the user's photo reviewed upstream architectural reference, taken from Lunden's verge west of the
    // crossing looking NNE): the wall is ~2 m high and ends at the campus road into Realgymnasiet's yard (the photo's right,
    // with the barrier, the long building and Klockhuset beyond: the EAST end) in a bus shelter. The wall turns back in a
    // short angle (the shelter's west gable) to a recessed brick back wall; a flat dark roof juts out over the pavement on a
    // single post at the open east corner; a long bench against the back wall, a bin on it. Every number is a *guess*
    // read off the photo (heights from the bench seat), positioned so that the crossing (#128) lands just west of it.
    // #1702 (the user's close-up of the shelter) corrected the details: the roof is dark weathered timber with a thick
    // fascia and reaches ~2.8 m out from the back wall, a grey timber post ~0.15 m stands under its front edge east of
    // the middle, a black downpipe runs down the wall at the roof's east end, the bench is light grey weathered timber,
    // and the back wall *continues* east in the same line (`wallEast` m) with a street-name plate and ends at a grey
    // sheet-metal cabinet and a big boulder. Every number is a *guess* (heights from the bench seat ~0.45 m).
    wall: { x0: -26, x1: 13.6, z: -32.15, h: 2.0, t: 0.3,
      shelter: { len: 6.0, depth: 1.3, // along the street from the wall's end (x1); the back wall's line `depth` m behind the wall's
        wallEast: 5.5,                 // #1702: the back wall goes on this far east of the open end, in its line (*guess*)
        roof: { y: 2.5, t: 0.22, out: 2.8, east: 0.6, west: 0.9, beam: 0.25 }, // underside y, slab thickness; out = m past the back wall's front face; the open end / the gable overhang; the carrying beam's depth below the slab
        post: { s: 0.15, east: 0.6, inset: 0.4 },                        // grey timber post: `east` m east of the shelter's middle, `inset` m behind the roof's front edge
        bench: { len: 4.4, depth: 0.42, h: 0.45, t: 0.06, gap: 0.05 }, // light grey timber bench along the back wall (gap = off the bricks)
        bin: { w: 0.38, h: 0.8, d: 0.28, y: 0.5, from: 2.0 },          // a tall black bin hung on the back wall `from` m inside the open end
        pipe: { r: 0.045, off: 0.1 },                                  // black downpipe `off` m east of the open end, from the roof down the wall
        sign: { w: 0.6, h: 0.1, y: 1.45, from: 2.6 },                  // street-name plate on the continuing wall, `from` m east of the open end
        cabinet: { w: 0.35, d: 0.9, h: 1.5, gap: 0.5 },                // grey sheet-metal cabinet `gap` m past the wall's east end (d along the street)
        boulder: { r: 0.65, gap: 1.6, back: 0.2 } } },                 // the big stone: `gap` m past the wall's end, `back` m off the back wall's line
    // #1534: the greenhouse stands west of the shelter and the big maple (x 9) in the photo; it was x 13…21 (*guess*, #126)
    greenhouse: { x0: 0, x1: 8, z0: -36.8, z1: -33.6, h: 2.2, ridge: 1.0 },
    chimneys: [-14, -3, 8, 17] },
  // HepCat Store and the long brick building behind it, east of our row across Sankt Lars väg (#127, the user's photos
  // upstream architectural reference, upstream architectural reference): a storey and a
  // half of brick with white pilasters and a white rendered middle part with its own gable, a dark standing-seam
  // metal roof; behind it a long low brick building with dormers and yellow-framed windows. `rows` = window lights.
  // #155 (upstream #1533): every model dimension is a visual *guess*; north hip, south gable and higher white cross gable.
  hepcat: { bay: 4.1, storey: 4.2, model: {
    pitch: 0.75, overhang: 0.6, verge: 0.45,   // wing roof rise per m (~37°), eave overhang, verge at the nr 21 gable (*guess*)
    whitePitch: 1.0, whiteOverhang: 0.5,       // the middle's cross gable, ~45° (*guess*)
    pilaster: 0.45, plinth: 0.45,              // white pilasters / quoins, stone plinth height (*guess*)
    pair: { w: 0.6, gap: 0.2, sill: 0.95, h: 1.5 }, // the paired windows with eared surrounds (*guess*)
    door: { w: 2.2, h: 2.4 },                  // nr 21's dark double door (*guess*)
    chimney: [32.6, 4.5, 0.55, 0.9],           // x, z, side, height over the ridge: one black chimney on the south wing (*guess*)
    pxPerM: 40 } },                            // the façade atlas' resolution (one 512² canvas for the whole house)
  hepcatWhite: { bay: 4.4, storey: 6.0 },
  longhouse: { bay: 2.6, storey: 3.8, rows: [{ y: 1.6, s: [0.9, 1.2, 1] }], dormers: 5 },
  blocks: [
    // Kv. Lunden, Å-husen (overview plans): storeys counted from `base`; red brick, low hip roof
    { name: 'Hus A', x0: -9.76, x1: 9.42, z0: 28.8, z1: 52.86, base: -3, storeys: 5, roof: 'hip', // våning -1…4; north face on the box edge (#246)
      hip: { box: { x0: -1.64, x1: 1.28, z0: 33.49, z1: 37.39, h: 1.0 } }, // roof plan on the våning 5 sheet (#348)
      corners: { nw: [3.4, 2.0], ne: [3.4, 2.0], se: [5.9, 2.05], sw: [5.9, 2.05] },
      recesses: [{ face: 'n', a0: 0.23, a1: 2.22, depth: 2.1, from: 1, to: 1, door: 1, walkIn: true }, // the main entrance from the courtyard (våning 1); a real door into the stair core (#637, CORE_A)
        { face: 'w', a0: 41.4, a1: 43.4, depth: 0.75, from: 0, to: 0, door: 0, walkIn: true, basement: { door: [42.25, 43.30], side: [41.46, 42.25], height: 2.1, floorEdge: -9.05 } }] },    // #729, upstream #1258: p46 exterior leaf range + sidelight; setback 0.75 and finish/height remain *guess* (formerly decorative, #647)
    { name: 'Hus B', x0: -41.74, x1: -22.6, z0: 33.3, z1: 57.35, base: -3, storeys: 4, roof: 'hip', // våning -1…3
      hip: { box: { x0: -33.59, x1: -30.67, z0: 38.01, z1: 41.91, h: 1.0 } }, // roof plan on the våning 4 sheet (#348)
      corners: { nw: [3.4, 2.0], ne: [3.4, 2.0], se: [5.9, 2.05], sw: [5.9, 2.05] },
      recesses: [{ face: 'n', a0: -34.58, a1: -32.5, depth: 2.1, from: 1, to: 1, door: 1, walkIn: true }, // mirrored: west of the middle; a real door into the stair core (#638, CORE_B)
        { face: 'e', a0: 46.1, a1: 48.1, depth: 1.0, from: 0, to: 0, door: 0, walkIn: true, basement: { door: [46.8, 47.85], side: [46.10, 46.80], height: 2.1, floorEdge: -23.6 } }] },
    { name: 'Hus C', x0: -70.6, x1: -51.4, z0: 12.6, z1: 36.68, base: 0, storeys: 5, roof: 'hip', hip: {}, // våning 1…5; no roof plan: the defaults (#348)
      corners: { nw: [5.5, 2.1], ne: [2.0, 4.15], se: [5.4, 2.0], sw: [6.1, 2.0] },
      recesses: [{ face: 'e', a0: 21.5, a1: 24.8, depth: 2.0, door: 0, walkIn: true }] },  // the entrance, loggias above it; a real door into the stair core (#639, CORE_C)
    // outside the plot (#47): the old S:t Lars hospital buildings, as on Peab's drone photo and aerial
    // render (docs/peab/): red brick with white trim, steep dark hip roofs, high storeys and tall
    // white windows. Storey counts and heights are read off those pictures — guesses, not surveyed.
    // #261: outlines from the situation plan (the user's photos agree: HepCat right by the road, the long building
    // further south behind an open gap); the long building's east side and the annex's depth are off the sheet (guess)
    { name: 'HepCat Store', x0: 28.2, x1: 36.4, z0: -10.8, z1: 10.0, base: 0, storeys: 1, roof: 'gable', style: 'hepcat' }, // #127
    { name: 'HepCat Store, the white middle', x0: 27.9, x1: 36.4, z0: -2.6, z1: 1.8, base: 0, storeys: 1, roof: 'gable', style: 'hepcatWhite' },
    // #535: school/longhouse placeholders moved to source-based SITE.east; the photo-based wall remains.
    { name: 'Villa', x0: -63, x1: -47.3, z0: 67.7, z1: 84.1, base: -3, storeys: 3, roof: 'hip', style: 'old' }, // brick house, hip roof
  ],
  // The street details (#128, src/street.js; the user's photos in docs/foton/): granite curbs along Sankt Lars väg,
  // patched asphalt, slender street lamps with a curved arm (lit at night: emissive heads + ground pools, #434), a zebra crossing,
  // a temporary yellow traffic light and warning signs for the building site, a cobbled corner and fallen leaves
  // in the autumn months. Positions are our picks.
  street: {
    // curbs run along both edges of every road with a `path` and round the fillets, except across another road (#257)
    patches: [[-31, -27.6, 4.5, 1.6], [-6, -25.4, 2.2, 1.0], [4.5, -28.3, 7, 1.2], [15, -26, 1.2, 1.2], [26, -12, 1.4, 3.5], [-55, -28.5, 3, 1.4]],
    // street lamps in rows along a road (`road` = its name): from / to = the plan points nearest the first and last,
    // `off` m from the road's edge on `side` (1 = right of the path's direction, −1 = left), the arm over the road
    lamps: { h: 6.2, arm: 1.3, rows: [
      { road: 'Sankt Lars väg', from: [-66, -27], to: [24.1, 8], step: 24, side: 1, off: 2.0 }, // our pavement, round the corner
      { road: 'Karpvägen', from: [-75.8, -12], to: [-78.5, 44], step: 26, side: -1, off: 0.8 },  // along Hus C (#257)
    ],
    // #434: the pool of light on the ground under each head (an additive decal, street.js): `along` / `across` the road
    // m (radii, guess), warm `color` at `peak` opacity; lit above `on` night (1 − daylight), out below `off`, `fade` s
    pool: { along: 8, across: 6.5, color: 0xffc887, peak: 0.55, on: 0.35, off: 0.3, fade: 1.5 } },
    crossing: { x0: 9.5, x1: 12.5, z0: -30, z1: -24 }, // #1534: checked against the photo: it lands on the far pavement just west of the shelter
    // #1534: grey concrete slabs in front of the shelter, from the wall / the shelter's back wall to the road's curb, x0…x1
    // (on to the campus road's mouth); a grey timetable pillar at its edge, two big stones by the campus road (all *guess*)
    shelterPaving: { x0: 8.5, x1: 22.5, lift: 0.02, step: 0.5, curb: 0.1, behind: 2.5 }, // `behind`: m further north past the shelter's open end
    timetable: { at: [21.3, -31.5], w: 0.38, d: 0.24, h: 1.85 },
    stones: [], // [x, z, radius]; #1702: the big boulder at the continuing wall's end is `wall.shelter.boulder`
    // Assumed from upstream reference imagery; all positions and dimensions are guess.
    bridgehead: {
      crossings: [{ x0: 21.4, x1: 28.4, z0: 79.5, z1: 82.5, axis: 'x' }],
      island: { x0: 24.1, x1: 25.7, z0: 78.3, z1: 83.7, h: 0.12, lift: 0.025, bollards: [[24.9, 78.9], [24.9, 83.1]], bollardH: 0.8, bollardR: 0.05 },
      signs: [[29.4, 78.4, 0], [20.4, 83.6, 0]], signY: 2.3, // [x, z, yaw°], on the pavements either side of the road, sign face centre height
      flag: { at: [76.5, 62], pole: 6.4, w: 0.9, h: 2.8, yaw: 0 }, // a banner hanging from the top of the pole
    },
    trafficLight: null, warnings: [], // #247: local work complete; bridgehead bollards/other signs remain.
    // #299, original #2077: a short inset in the existing inner pavement, following its bend rather than crossing into the grass.
    // Anchors select existing road samples near the old corner; extent and 0.8 m texture tile are photo-read guesses (#128).
    // `lift` is 4 mm over the existing 8 mm pavement surface, shading separation only; no walking-support change.
    cobbles: { road: 'Sankt Lars väg', side: 1, from: [17.2, -17.5], to: [19.5, -12.5], lift: 0.012, tile: 0.8 },
    leaves: { n: 1400, months: [9, 10, 11], areas: [[-60, 12, -24, -18], [-30, 10, -32.1, -30.05], [19, 21, -12, 12]] },
    // signs (#129, the user's photos): the bus stop on the far pavement (#1534: by the shelter's open end, 1.7 m off the curb), the restored ordinary board on our existing pole,
    // a no-parking sign at the car park, HepCat's A-board on its pavement. [x, z, facing yaw°]
    busStop: [20.6, -28.7, 0], restoredBusStop: [6.5, -23.75, 0], busStopName: 'Lund S:t Lars Karpvägen', busStopFaceOffset: .04, // guess: clear the existing 3 cm-radius pole
    noParking: [-13.6, -16.9, 0], aBoard: [28.4, -12.2, -60], // by HepCat's north corner (#261, photo)
  },
  // Street name signs (#583, src/streetsigns.js; sources and selection: docs/validation/issue-583/README.md). One post at every
  // junction of two differently named streets in the model plus the two clear bends by the block (Sankt Lars väg round the
  // NE corner, Karpvägen into the park); campus service roads and our drive get none. Each `blades` entry lies along a leg
  // of the junction: `dir` = that leg's unit direction [dx, dz] from the junction (roads.js / SITE.*.paths), `nums` = the
  // house numbers that lie that way, drawn with an arrow. Names: OSM 2026-10-08 (docs/references/surrounding-views/).
  // Numbers, never invented: Karpvägen 2–10 = Brf S:t Lars Park's Hus 1–3 (#575); Sankt Lars väg 41–70 = every
  // addr:housenumber the OSM snapshot has on Sankt Lars väg, all south of Höje å (none is mapped by the block, so the near
  // stretch shows the name only; which fork south of the river carries which number is not clear from OSM → names only
  // there); Sävsländegatan 2–20, Nattsländegatan 2–20, Hattsnäckegränden 2–12 = their complete OSM address sets.
  // Källby ängaväg / Alvägen have no mapped numbers. Post positions: at the corner nearest the walkable area (near) or
  // between two legs ~4 m off the junction (far), clear of the asphalt. Look and sizes are visual *guesses* after the
  // usual Swedish blue gatunamnsskylt (white text, white border); no collision (like street.js's signs).
  streetSigns: {
    post: { h: 3.0, r: 0.035, sink: 0.3, color: 0x8e9296 },  // galvanised pole, its foot sunk into the ground (*guess*)
    blade: { w: 1.4, h: 0.28, d: 0.025, gap: 0.05, top: 2.95 }, // blades stacked down from `top` (m over the ground, *guess*)
    colors: { bg: '#1d4f9c', fg: '#ffffff' },                   // blue sign, white text and border (*guess*)
    font: 'bold %px "Arial Narrow", "Helvetica Neue", Arial, sans-serif', // stands in for Tratex; long names are squeezed (*guess*)
    atlas: { w: 1024, h: 1024, cols: 2 },                     // one shared canvas for every blade face (≤ LOW_MEMORY's 1024)
    signs: [
      // near the block
      { at: [-71.2, -21.2], blades: [{ name: 'Karpvägen', nums: '2–10', dir: [0, 1] }, { name: 'Sankt Lars väg', dir: [1, 0] }] }, // Sankt Lars väg × Karpvägen, off the old walker's turn (#114)
      { at: [17.9, -18.6], blades: [{ name: 'Sankt Lars väg', dir: [-1, 0] }, { name: 'Sankt Lars väg', nums: '41–70', dir: [0, 1] }] }, // the bend at the NE corner, on the inner pavement clear of the campus road's mouth
      { at: [-82.2, 68.6], blades: [{ name: 'Karpvägen', nums: '2–10', dir: [-0.976, 0.217] }, { name: 'Karpvägen', dir: [0.293, -0.956] }] }, // Karpvägen's bend into the park
      // the backdrop (OSM junction nodes)
      { at: [-122.19, -35.02], blades: [{ name: 'Källby ängaväg', dir: [-0.82, 0.58] }, { name: 'Sankt Lars väg', dir: [0.83, 0.56] }] },
      { at: [-137.55, -35.2], blades: [{ name: 'Alvägen', dir: [-0.56, -0.83] }, { name: 'Källby ängaväg', dir: [0.85, -0.52] }] },
      { at: [-202.13, 28.2], blades: [{ name: 'Karpvägen', nums: '2–10', dir: [0.36, 0.93] }, { name: 'Källby ängaväg', dir: [0.9, -0.44] }] },
      { at: [23.36, 212.12], blades: [{ name: 'Sankt Lars väg', dir: [-0.51, 0.86] }, { name: 'Sankt Lars väg', dir: [0.13, -0.99] }] }, // the fork south of the river
      { at: [51.14, 218.42], blades: [{ name: 'Sankt Lars väg', dir: [0.25, 0.97] }, { name: 'Sankt Lars väg', dir: [0.9, -0.43] }] },
      { at: [132.92, 219.85], blades: [{ name: 'Sävsländegatan', nums: '2–20', dir: [0.6, 0.8] }, { name: 'Hattsnäckegränden', nums: '2–12', dir: [0.81, -0.58] },
        { name: 'Nattsländegatan', nums: '2–20', dir: [-0.4, -0.92] }] },
      { at: [223.57, 211.17], blades: [{ name: 'Hattsnäckegränden', nums: '2–12', dir: [-0.28, -0.96] }, { name: 'Sävsländegatan', dir: [0.97, -0.25] }] },
      { at: [247.98, 204.21], blades: [{ name: 'Sävsländegatan', nums: '2–20', dir: [0.16, 0.99] }, { name: 'Nattsländegatan', nums: '2–20', dir: [-0.61, -0.79] }] },
    ],
  },
  // Life on the street (#113, src/streetlife.js). #260, the situation plan (upstream architectural reference):
  // "P-platser för S:t Lars området" between the hedge (z −16.3) and a low green strip along Hus L (z −3.5…−2.9, open at
  // the portik); one row of stalls nose to the hedge (the plan's ticks, z −16.3…−11.3), none from the drive (in front of
  // the portik — the plan's photo covers that stretch: guess) to the east end; the aisle in front of the entrances. Parked
  // car colours are ours. #529: no bicycles along Hus L's entrances. NW of Hus L, north of Hus C, the plan's
  // "Cykelvänligt kvarter" yard: a lawn with a tree and two smaller ones, a paved bike place with two rows of racks, a
  // narrow lawn east of it; light paving round it (west of x −66 is left for the stair down to Karpvägen, #256).
  life: {
    lot: { x0: -70.5, x1: -13, z0: -16.3, depth: 5, stall: 2.5 }, fill: 0.65,
    carColors: [0xf0f0ec, 0x23272c, 0x8d9399, 0x1f6f78, 0x7b1e22, 0x2d4e7a, 0xc9c3b8, 0x0f1012],
    // the low green strip along the entrances: a concrete edge, grass and clipped entrance hedge (clear passages by every front doorway)
    strip: { z0: -3.5, z1: -2.9, h: 0.1, parts: [[-46, -10.6], [-8.5, 5.8]],
      // #496 correction: clipped entrance hedge IN this existing bed; parking shrubs stay original.
      // Assumed 58 cm total height above ground, 44 cm depth and 35 cm clear margin either side of each doorway.
      hedge: { height: .5, depth: .44, rounding: .045, color: 0x48733c, roughness: .92, bump: .009,
        texturePeriod: .32, textureLeaves: 1700, snowDepth: .035, entranceMargin: .35,
        cell: .11, dent: .03, footScale: .9 } },
    yard: { x0: -66, x1: -46.33, z0: -3.5, z1: 9.6 },                              // the bike yard's paving
    lawns: [[-65, -59.1, 1.2, 8.5], [-53, -50.1, 1.2, 8.5]],                         // x0, x1, z0, z1
    bikePlace: { x0: -59.1, x1: -53, z0: 1.2, z1: 8.5 },                              // lighter paving
    // racks along z at x, the bikes along x pointing `dir` (front wheel in the rack), `n` from z0 at `gap` m
    racks: [{ x: -58.7, z0: 1.6, n: 9, gap: 0.75, dir: -1 }, { x: -53.4, z0: 1.6, n: 9, gap: 0.75, dir: 1 }],
    // #436: low concrete edges where the car park's asphalt (`road`) meets grass (not along the paving, the drive's or the
    // street's granite curbs, the stair), and round the bike yard's lawns: `w` wide, `h` over the ground (≤ 5 cm: no step),
    // light grey concrete — sizes are guesses; visual only (no collision, the ground's height is unchanged)
    edges: { road: 'Gården framför Hus L', w: 0.1, h: 0.05, step: 1.0, color: 0xc9c5bc },
    trees: [[-62.5, 3.4, 0.75], [-63.3, 6.0, 0.4], [-61.4, 7.6, 0.45], [15.2, -19.6, 0.45]], // [x, z, size]; the last in the planting strip
    // by the road past the hedge's east end (#435: it stood on the car park's asphalt in front of Hus L's east end)
  },
  // asphalt (y follows the ground: the street level north of Hus L and on the garage box, park level around it).
  // src/roads.js: a rectangle, a centre line (`path`: [x, z, r] — the corner at that point rounded to radius r; `w` = the
  // width at each point; `walks` = pavements along it, `w` m wide on `side` 1 = right of the direction, −1 = left) or
  // `fillets` (asphalt in a square corner between two road edges, a quarter circle of radius r; sx, sz point away from
  // the asphalt). #257, the situation plan: Sankt Lars väg runs along Hus L (z −30…−24, right already) and turns south
  // in a wide curve round the plot's NE corner (the plan's curve is wider still, but it would run over our car park);
  // Karpvägen comes up along Hus C (x −79…−73.5 at z 25–30, −81.6…−75.7 at z 45), bends west into the park south of
  // the sheet, and meets Sankt Lars väg in a sweeping curve on its west side (the plan's NW corner is under a photo:
  // guess) and a small rounding on the east.
  roads: [
    // (#261: the east leg as on the plan: x ≈ 20.9…27.3 by HepCat, 22…29 by the long building)
    // Upstream #1351: omit the redundant 1.58 m right-angle map-to-local-street jog; 8 m easing radius is a visual guess.
    { name: 'Sankt Lars väg', path: [[-256.22, -291.48], [-243.52, -289.9], [-237.28, -289.55], [-225.08, -288.32], [-208.34, -287.08], [-195.0, -284.95], [-177.57, -282.79], [-154.54, -277.33], [-151.97, -274.75], [-149.99, -272.15], [-148.38, -269.65], [-147.13, -266.84], [-145.1, -260.27], [-140.56, -241.82], [-135.7, -219.86], [-129.65, -185.87], [-128.8, -178.12], [-127.48, -165.95], [-127.2, -161.66], [-126.9, -141.65], [-127.42, -108.38], [-127.67, -69.23], [-127.53, -61.63], [-126.67, -51.73], [-125.36, -46.47], [-124.14, -42.86], [-122.25, -40.5], [-119.72, -38.26], [-116.31, -36.46], [-110.65, -33.5], [-105.83, -31.41], [-98.07, -29.8], [-82.28, -27, 8], [24.3, -27, 13], [24.1, 0, 30], [25.5, 26, 30], [25.5, 70], [23.9, 100], [23.3, 145.8], [26.53, 188.72]], w: [6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6.4, 7, 7, 7, 7, 7],
      walks: [{ side: 1, w: 2.5 }, { side: -1, w: 2 }] }, // our pavement; the far one along the school's wall (#126)
    { name: 'Karpvägen', path: [[-75.8, -27], [-75.8, 22, 30], [-79.9, 51, 20], [-84.5, 66, 8], [-105.74,70.72], [-125.37,63.39], [-191.7,40.27], [-196.1,38.73], [-200.83,37.12], [-202.86,35.86], [-204.59,33.56], [-206.22,30.1], [-207.84,25.96]], w: 5.8 },
    { name: 'Karpvägen, hörnen', fillets: [{ x: -78.7, z: -24, sx: -1, sz: 1, r: 9 }, { x: -72.9, z: -24, sx: 1, sz: 1, r: 3 }] },
    { name: 'Gården framför Hus L', x0: -70.5, x1: 13.5, z0: -16.3, z1: -3.5 }, // the car park up to the green strip (#260)
    // the car park's drive (#356): asphalt from Sankt Lars väg over our pavement and the planting strip through the gap in
    // the hedge (SITE.shrubs gaps, x −13…−7.5) into the car park, with rounded mouth corners (the situation plan's photo
    // covers it: guess, like the gap itself, #260)
    { name: 'Infarten', path: [[-10.25, -24.5], [-10.25, -16.1]], w: 5.5 },
    { name: 'Infarten, hörnen', fillets: [{ x: -13, z: -24, sx: -1, sz: 1, r: 2 }, { x: -7.5, z: -24, sx: 1, sz: 1, r: 2 }] },
  ],
  // Public #300, original #2078: narrow pavement along Realgymnasiet 20's unchanged west source edge.
  // Width, visual lift and gable returns are guesses, not surveyed dimensions.
  facadeWalks: [{ source: '130681301', face: [3, 4], w: 1.1, lift: 0.028, return: 3 }],
  // #729: simple connected park paving, traced approximately from the light strips in the situation plan.
  // Straight strips typically 1.5 m wide; terminal rectangles/route/widths are *guess*, all on existing park ground (-3); no surveyed levels.
  basementPaving: [
    { x0: -47.4, x1: -44.4, z0: 58.6, z1: 59.0 }, // the existing C/B stair's foot (#1204: its full width)
    { x0: -47.4, x1: -16.7, z0: 59.0, z1: 60.5 }, // around B south, clear of its façade/patios
    { x0: -16.7, x1: -15.2, z0: 42.0, z1: 60.5 }, // the green between A/B
    { x0: -22.6, x1: -16.7, z0: 46.45, z1: 47.95 }, // branch to B east
    { x0: -15.2, x1: -11.4, z0: 43.3, z1: 44.8 }, // A dogleg south of the sourced tree at (-14.8,42.2)
    { x0: -11.4, x1: -9.76, z0: 42.0, z1: 44.8 }, // short final approach to A west
    { x0: -27.4, x1: -25.9, z0: 60.5, z1: 66.0 }, // #1341: joins the gravel path from the river park (OSM 123898762, which the park's clip cuts off at z 64) to the walk round B south: it began in the open grass 3.5 m short of it (*guess* position, the path's own end)
  ],
  paving: [
    { x0: -46.33, x1: 13.5, z0: -3.5, z1: 0 },  // path along Hus L's entrances (under the green strip too, #260)
  ],                                         // the pavements: roads' `walks`; the courtyard's own walks: COURTYARD
  // #535: visible terrain extent covers the sourced campus; independent of OUTDOOR walking bounds.
  backgroundGround: {x0:-350,x1:340,z0:-340,z1:460},
  // #532: geographic registration uses FOJAB/DAY.planNorth (58°) and the HepCat OSM footprint centre
  // (way 130578353) matched to the existing Peab-based model centre. Horizontal accuracy ~3–5 m, not surveying.
  geo: {anchor:{lon:13.181015825,lat:55.684965075,x:32.3,z:-.4},source:'OSM 2026-10-08, way 130578353'},
  // Bridge ways 23873379 / 44447984 (same-date OSM snapshot); deck GC length 40 m from Hjalmarssons.
  // All heights, widths, pier dimensions, rail/truss section sizes and colours below are visual ASSUMPTIONS.
  bridges: {road:{ends:[[23.9,100],[23.3,145.8]],width:7.2,slab:.45,pier:.75,foot:1.8},
    gc:{ends:[[18.1,101],[17.8,146.5]],length:40,width:3,slab:.18,truss:1.45,panels:10,steel:.10},
    deckY:-3,waterY:-7,bedY:-7.6,shoreY:-5.5,shoreSpan:7.5,valleySpan:8.5,pierMargin:.2,rail:1.1,post:.07,railStep:1.9,approach:8,
    // #177 (upstream #1684): waterY/bedY were -6.2/-6.8 (water only 0.7 m under the 15 m shore flat, so the river looked like it floated); both 0.8 m lower (*guess*), shoreY unchanged.
    // #153 (upstream #1530): photo-interpreted cross-section; ALL dimensions and colours are visual *guesses*.
    // West (GC side): guard rail, granite kerb, raised footway and green parapet with X braces/vertical bars.
    // East: granite kerb, guard rail, raised G/C path (#194) and green parapet (the black plate edge is gone). Existing 7.2 m deck/underside retained.
    // #194 (upstream #1704): the east side has a gång- och cykelbana too, built as part of the road bridge's own cross-section
    // (`eastWalk`, *guess* 3 m wide like the GC bridge, same raised height and green parapet as the west footway), not as a separate bridge.
    // The slab, abutments and edge beams widen to the east only; the underside height stays (#1285).
    // West (#194): the raised footway and the GC bridge (0.4-0.7 m apart) read as ONE wide path, so the road's west parapet and the GC truss's
    // east side are dropped, `westFill` (*guess*) closes the gap on the road slab and the GC bridge's own outer truss is the path's outer rail.
    // #1730 inner: x offsets (*guess*, from docs/foton/vagbron-gc-bana-bada-sidor.jpg) of the tall green slatted rail between the guard rail and the G/C path;
    // west = metres beyond the footway's kerb, east = metres from the east slab edge (w, +x). Same profile as `parapet`.
    roadDeck:{inner:{west:.09,east:-.12},eastWalk:{w:3,h:.12},westFill:{w:.75},edge:{w:.3,up:.25,out:.05},walk:{w:1.4,h:.12},kerb:{w:.15,h:.13},verge:.4,
      parapet:{h:1.15,inset:.08,top:[.15,.04],mid:.12,low:.33,post:.1,bay:2.6,brace:[.06,.02],slat:[.02,.012],slatStep:.11},
      plate:{h:.9,t:.03,rail:1.1,post:.08,bay:2.6},
      guard:{h:.6,beam:.3,t:.05,post:.1,step:3.2,gap:.15},
      colors:{green:0x3d5a4e,black:0x1f2423,galv:0x9ea5a3,granite:0x8f8e8a,gcSteel:0x3d5a4e}}},
  // #532 foundation: sourced horizontal river centreline near the two bridges; #533 owns detailed banks/paths/vegetation.
  // Width and uniform depth remain assumptions; do not describe these as measured water levels or surveyed banks.
  // `bankScale` (guess, from original #1233) shortens every bank span below so the slope to the water is steeper; not surveyed.
  river: {width:8,bank:10,bankScale:.55,
    // #90, original #1350: relative grade from19 ground-reference points (#85), median of171 pairwise slopes.
    // About0.482m over525.646m; visual interpretation, NOT measured water/bathymetry. Existing vertical datum at road-bridge centre.
    // Lantmäteriet via kart-api, CC BY4.0; reproduced by tools/riverfall.mjs.
    // #218 (original #1790): the 19 sampled stations are path[upstream.count …] (the #532 section); the trend is extrapolated over the upstream
    // stretch (no elevation samples there, *guess*). It stays anchored at the road bridge, so every existing level is unchanged.
    fall: { perM: 0.0009170995546035121 },
    // #533 widths/bank spans are visual estimates from the aerial/2016 photos, not surveyed dimensions.
    // #1531: the original's reviewed bridge reference (public #154) shows a narrow, overgrown
    // channel (~4–6 m of open water): #532-section vertices 6–10 (x 75 … −67, the stretch through the bridges; path index + upstream.count)
    // narrowed from 9,8,8,8,7 (*guess*).
    // `valleyWidths` keeps the #533 widths for the shore flat/valley footprint (riverGround), so the walking shore, under-bridge paths
    // and piers stay put: the bank from bed to shore keeps its slope and the wider shore flat carries the reeds and understory.
    // #218 (original #1790): the six upstream vertices take the neighbouring #533 vertex's 6 m channel, 6 m valley and 13 m bank (*guess*: no photo or survey there).
    widths:[6,6,6,6,6,6, 6,6,7,8,8,9,7,4,3.5,4,5.5,7,6,6,6,7,7,6,6],
    valleyWidths:[6,6,6,6,6,6, 6,6,7,8,8,9,9,8,8,8,7,7,6,6,6,7,7,6,6],
    banks:[13,13,13,13,13,13, 13,14,15,12,11,12,13,11,10,10,12,14,13,7,3,3,13,12,10],
    // #218 (original #1790: Höje å all the way to Malmövägen, which crosses it on a short bridge, OSM 57357001, ~(456, -24), east of the terrain):
    // `upstream.count` OSM nodes of way 137217705 (same 2026-10-08 snapshot and registration, sitegeo.js) prepended up to the terrain's east
    // edge (x 340); EDGE_BACKDROP's 'Höje å uppströms' strip carries the river on from the edge to Malmövägen. The old section starts at index `count`.
    // North of z 60 the terrain only took the river's profile west of x 195 (the home block's guard); the valley opens over `open` x (m)
    // east of it. Outside the channel, `edgeFade` still joins the flat backdrop; #231 keeps the channel open to the carved far banks.
    // Widths, fall extrapolation and bank transitions remain visual assumptions.
    upstream: { count: 6, open: [195, 210], edgeFade: 8, boundary: [340, 25.38] },
    // #1814: further OSM way 137217705 nodes through the west terrain edge; existing path/station indices stay intact.
    // Width, bank and relative fall beyond the sampled section remain the neighbouring visual assumptions.
    downstream: { path: [[-256.19,263.74],[-268.91,283.27],[-292.46,311.54],[-308.44,332.5],[-322.75,343.94],[-338.5,351.1],[-350,355.5]] },
    // #218 (original #1800): the terrain took the river's profile only south of z 60 (the home block's guard), a step of up to ~2.2 m at z 60 for x ~140-195;
    // north of z 60 the profile now eases out over `northFade` m (*guess*: the widest bank is 15 m). South of z 60 nothing changes.
    northFade: 16,
    terrainSubdivisions:3, terrainRefineRadius:28, path:[[333.48,25.71],[300.14,33.37],[280.48,38.61],[259.89,49.27],[228.37,59.59],[216.35,64.62],
    [204.64,74.37],[190.76,79.13],[131.38,74.61],[127.15,83.64],[124.35,101.96],
    [116.11,114.02],[105.35,119.29],[74.99,119.53],[44.31,119.8],[1.16,125.14],[-15.1,129.89],[-67.45,166.11],
    [-89.43,183.37],[-101.32,198.71],[-110.41,205.34],[-181.7,207.36],[-220.92,225.61],[-235.63,235.51],[-248.18,251.46]],
    source:'OSM river way 137217705, local section registered to the existing model; 2026-10-08 (upstream nodes to x 340: #218, original #1790)'},
  // #533: main park paths are OSM 2026-10-08; canopy patches/glade traced approximately on the registered aerial.
  // Counts, species mix, widths, heights, branch detail and the small western timber bridge are visual ASSUMPTIONS.
  // Nearby Peab trees and OUTDOOR remain unchanged. No claim of an individual-tree survey.
  // #1235: every path carries `surface` (asphalt|gravel) from its OSM `surface` tag (asphalt/paved -> asphalt; unpaved/ground/dirt/untagged -> gravel).
  // OSM has no highway=cycleway along the river in the modelled area (the mapped cycleways lie north of Lunden and far south), so the asphalt
  // paths (path + surface=asphalt, shared foot/cycle use) are the cycle route. Surface colours and the widths of the added ways are *guess*.
  // #1301: the bus stop "Lund Sankt Lars" (A) at the fork south of the river, where the asphalt cycle route to Circle K (OSM 61112061,
  // SITE.riverPark.paths) meets Sankt Lars väg. Source OSM 2026-10-18 (api.openstreetmap.org, docs/references/surrounding-views/bus-stop-sankt-lars-2026-10-18.json):
  // platform way 189432570 (bench, bin, shelter, lit, tactile_paving; Skånetrafiken), shelter node 2000527685, stop_position 2000527662, the bus bay
  // roads 189432572 / 95035967. The platform way is its road-side kerb line; the platform lies on the far side (width, heights, colours: *guess*).
  // Generic Swedish-style bus shelter and green/yellow stop sign without any operator logo; every dimension is a visual *guess*. Plan coordinates via SITE.geo.
  busStop: {
    source: 'OSM way 189432570 + node 2000527685 (2026-10-18)',
    kerb: [[33.39, 190.95], [35.59, 192.31], [51.45, 202.12]], // the platform way: the road-side edge, platform to its left (−normal)
    width: 3.6, lift: 0.04, kerbH: 0.1, kerbW: 0.18, // platform width (m), surface lift over the ground, kerb stone height / width (*guess*)
    tactile: { w: 0.6, color: 0xd8c25a, from: 0.25, len: 6 }, // tactile paving strip along the kerb (OSM tactile_paving=yes), pale yellow, 6 m centred on the node 2000527695 (*guess*)
    colors: { paving: 0x8d8b86, kerb: 0xbdb9b0, steel: 0x3b4046, wood: 0x9a6b3f, glass: 0xaecbd0, bin: 0x2f5d3a },
    shelter: { at: [36.89, 189.99], len: 3.4, depth: 1.5, h: 2.5, roof: 0.1, glassY: [0.15, 2.3], post: 0.08, bench: { len: 2.0, depth: 0.42, h: 0.46 } }, // node 2000527685 = the shelter's centre; sizes *guess*
    sign: { s: 11, t: 0.55, h: 2.6, panel: [0.5, 0.7], colors: { bg: '#0b5d3b', fg: '#ffffff', accent: '#f2c400' }, name: 'Sankt Lars' }, // stop sign s m along the kerb from its first point, t m in from it (the bus's stopping point, *guess*)
    bin: { s: 5.2, t: 2.8, r: 0.17, h: 0.8 }, // OSM bin=yes (position *guess*)
    cycleSign: { at: [60.5, 199.9], yaw: -90, h: 2.4, panel: [0.6, 0.21], color: '#1d5fb4', text: 'Circle K' }, // direction sign beside the cycle route (OSM 61112061, 2.4 m asphalt) 9 m east of the platform end; faces west (yaw: normal = (sin, cos)); *guess*
  },
  riverPark: {
    surfaces: {asphalt:{color:0x5f6164},gravel:{color:0xb5ac90}},
    paths: [
      {"source":"27185148","surface":"asphalt","path":[[-200.07,180.53],[-200.37,184.39],[-201.95,187.43],[-208.76,194.32],[-215.41,200.85],[-227.39,211.23],[-237.82,219.32],[-248.16,229.58],[-255.99,242.35],[-265.44,257.65],[-270.74,265.48],[-272.82,267.58]],"w":2.4},
      {"source":"44447962","surface":"asphalt","path":[[44.88,203.85],[37.91,203.57],[28.48,203.89],[21.24,203.65]],"w":2.4},
      {"source":"44447963","surface":"gravel","path":[[103.93,63.38],[101.0,69.87],[95.97,75.69],[89.35,79.83],[59.89,90.49],[51.41,95.47],[36.22,106.44],[29.23,110.87],[6.57,111.81],[-3.04,112.12],[-19.69,116.64],[-41.72,125.32],[-58.01,134.01],[-76.42,143.99],[-87.02,150.59],[-100.48,158.69],[-112.31,163.72],[-143.19,174.31]],"w":1.8},
      {"source":"44447964","surface":"asphalt","path":[[21.24,203.65],[19.97,211.53],[16.84,219.12],[13.53,223.29],[10.63,226.42],[2.42,232.88]],"w":2.4},
      {"source":"44447973","surface":"gravel","path":[[-143.19,174.31],[-164.82,132.16],[-179.29,118.02],[-197.07,110.89],[-210.7,111.1],[-222.98,112.95],[-235.57,116.6],[-244.18,117.27]],"w":1.8},
      {"source":"51890086","surface":"asphalt","path":[[-131.05,199.16],[-143.19,174.31]],"w":2.4},
      {"source":"123898761","surface":"gravel","path":[[-38.41,84.43],[-43.7,86.47],[-60.68,87.01],[-70.18,84.72]],"w":1.8},
      {"source":"123898762","surface":"gravel","path":[[-41.72,125.32],[-40.18,109.62],[-39.76,91.6],[-38.41,84.43],[-34.53,80.61],[-31.15,75.44],[-28.7,67.46],[-26.65,63.98]],"w":1.8},
      {"source":"123898768","surface":"asphalt","path":[[-200.07,180.53],[-191.63,180.56],[-165.47,178.9],[-143.19,174.31]],"w":2.4},
      {"source":"130537426","surface":"gravel","path":[[-70.18,84.72],[-69.95,91.15],[-72.1,126.02],[-76.42,143.99]],"w":1.8},
      {"source":"185706718","surface":"gravel","path":[[2.42,232.88],[-19.44,235.65],[-37.76,238.95],[-52.03,241.04],[-64.21,239.79],[-81.58,235.31],[-95.84,232.68],[-106.42,229.2],[-111.74,227.09]],"w":1.8},
      {"source":"1228396153","surface":"asphalt","path":[[92.56,207.89],[83.04,205.95],[76.03,204.19],[58.01,201.56],[51.45,202.12],[44.88,203.85]],"w":2.4},
      {"source":"1432565773","surface":"asphalt","path":[[-111.74,227.09],[-116.2,219.98],[-121.76,214.85],[-124.08,212.06]],"w":2.4},
      {"source":"1432565775","surface":"asphalt","path":[[21.24,203.65],[19.52,177.95],[17.8,146.49]],"w":2.4},
      {"source":"44447981","surface":"asphalt","path":[[18.22,80.29],[18.05,100.96]],"w":3},
      // #1235: remaining mapped asphalt/paved (shared walking+cycling) and unpaved paths of the river park, OSM way coordinates; widths are guesses.
      {"source":"61112061","surface":"asphalt","path":[[540.61,192.9],[530.74,191.76],[526.36,191.07],[524.71,190.8],[521.43,189.0],[519.92,188.06],[518.66,184.69],[520.02,165.18],[517.0,125.47],[513.53,111.39],[505.05,82.87],[492.31,51.73],[489.97,47.96],[486.88,43.91],[483.28,41.81],[479.89,40.96],[475.36,40.79],[465.24,44.85],[456.09,48.6],[440.8,55.23],[417.75,66.1],[375.54,84.82],[345.04,98.55],[303.67,116.66],[279.76,127.45],[264.15,132.96],[247.57,138.78],[234.38,141.11],[214.89,146.1],[197.53,150.66],[183.63,155.17],[162.53,160.06],[143.76,166.49],[129.95,170.84],[119.47,173.94],[112.87,177.46],[107.67,182.72],[97.39,197.8],[93.47,205.4],[92.56,207.89]],"w":2.4},
      {"source":"95035891","surface":"asphalt","path":[[-180.81,367.04],[-185.31,356.11],[-187.52,349.84],[-187.8,344.03],[-186.99,336.47],[-185.6,330.73],[-182.84,325.12],[-176.85,319.08],[-137.33,290.79],[-135.2,289.34],[-131.87,286.33],[-125.24,279.92],[-121.48,274.69],[-117.58,268.07],[-114.01,258.81],[-111.83,248.67],[-110.01,236.37],[-111.74,227.09]],"w":2.4},
      {"source":"148276374","surface":"asphalt","path":[[92.56,207.89],[103.53,210.79],[109.35,212.09],[114.28,217.79],[118.7,223.57],[156.3,277.38],[164.46,289.13],[170.93,298.19],[170.45,303.9]],"w":2.4},
      {"source":"237019752","surface":"asphalt","path":[[-6.65,240.02],[-19.42,248.89],[-44.62,267.09],[-55.63,275.27],[-67.28,285.78],[-72.05,291.41]],"w":2.4},
      {"source":"1432565774","surface":"asphalt","path":[[2.42,232.88],[-6.65,240.02]],"w":2.4},
      {"source":"130448444","surface":"asphalt","path":[[-227.39,211.23],[-239.49,198.6],[-247.13,192.86],[-254.92,189.89],[-258.99,189.43]],"w":2.4},
      {"source":"159284497","surface":"asphalt","path":[[-292.69,45.08],[-293.03,50.25],[-292.31,55.08],[-288.79,58.92],[-285.33,60.75],[-279.68,63.3],[-273.38,68.22],[-269.62,73.71],[-264.15,83.08],[-252.89,102.35],[-244.18,117.27],[-237.8,128.53],[-223.45,149.8],[-200.07,180.53]],"w":2.4},
      {"source":"44447975","surface":"gravel","path":[[-67.28,285.78],[-74.14,288.35],[-77.74,286.17],[-82.45,282.01],[-87.81,273.05],[-99.24,249.59],[-111.74,227.09]],"w":1.8},
      {"source":"1320452139","surface":"gravel","path":[[109.35,212.09],[114.79,213.27],[117.37,212.86],[121.04,211.21],[122.86,208.89]],"w":1.8},
      {"source":"909507376","surface":"gravel","path":[[-273.09,97.16],[-264.15,83.08]],"w":1.8},
      {"source":"909507377","surface":"gravel","path":[[-320.93,123.26],[-313.22,116.44],[-301.24,108.32],[-283.51,101.35],[-273.09,97.16],[-257.74,100.06],[-252.89,102.35]],"w":1.8},
      {"source":"185706716","surface":"gravel","path":[[-59.87,262.16],[-57.18,263.63],[-55.03,265.37]],"w":1.8},
      {"source":"185706717","surface":"gravel","path":[[-44.62,267.09],[-48.82,267.2],[-50.64,267.34],[-53.0,267.91],[-53.64,268.53],[-54.19,269.83],[-54.6,271.62],[-55.63,275.27]],"w":1.8},
    ],
    patches: [
      {"name":"western-bank","polygon":[[-250,238],[-232,216],[-180,194],[-140,196],[-139,214],[-190,222],[-232,248]],"n":18},
      {"name":"north-bank","polygon":[[-125,185],[-104,164],[-78,143],[-52,127],[-15,121],[-1,130],[-26,149],[-69,170],[-107,199]],"n":20},
      {"name":"south-bank","polygon":[[-106,221],[-101,191],[-69,180],[-27,155],[5,138],[4,165],[-52,196],[-85,230]],"n":17},
      {"name":"bridge-east-bank","polygon":[[35,106],[74,105],[112,107],[120,121],[83,140],[39,144]],"n":14},
      {"name":"eastern-bend","polygon":[[121,61],[166,58],[202,61],[211,83],[183,95],[139,96],[139,114],[126,116],[115,93]],"n":15},
      {"name":"park-edge","polygon":[[-129,80],[-110,82],[-83,106],[-92,135],[-106,137],[-130,112]],"n":6},
      {"name":"bridge-west","polygon":[[-64,112],[-8,106],[13,108],[13,140],[-8,144],[-64,146]],"n":18,"scale":[0.85,1.35],"kinds":{"tree":0.6,"birch":0.4}}, // #1531 (guess): the leafy wall west of the bridges, ordinary trees and birches with low crowns
      // #1674: the valley's two OSM landuse=forest areas that lie inside the river park (way 165719099: the wooded south slope towards the bus stop; way 333646812: the north bank under Karpvägen),
      // filled with big, broad crowns spaced `spacing` m apart (fewer, larger crowns than the older patches; the same shared instanced batches, so no extra draw calls). Polygons are the OSM nodes
      // (docs/references/surrounding-views/osm-south-2026-10-08.json) projected by sitegeo.js; `n` (exact, not multiplied by treeDensity) and `scale` are *guess* values for the dense canopy of the Google 3D view.
      {"name":"forest-165719099","source":"165719099","polygon":[[-48.6,180.3],[-31,171.5],[-11.9,165.3],[7.6,166.3],[14.2,171.7],[14.2,184.9],[10.9,213.3],[2.1,223.5],[-25.6,230.1],[-37.7,231.7],[-52.6,219.1],[-57.1,205.9]],"n":34,"exact":true,"spacing":8.5,"scale":[1.7,2.5]},
      {"name":"forest-333646812","source":"333646812","polygon":[[-129.1,196],[-119.7,176],[-120.2,169.1],[-110.1,164.7],[-98.8,159.9],[-87.5,153.1],[-70.7,143.9],[-61.4,139],[-56,140.4],[-48.9,145],[-46.2,147.4],[-59.3,155.1],[-75.5,166.3],[-90.1,177.7],[-101.7,189.8],[-112.9,198.5],[-121.8,201.5],[-127.3,201]],"n":16,"exact":true,"spacing":8.5,"scale":[1.7,2.5]},
      // #1685: the rest of the valley's wooded slopes, which Google 3D shows as continuous canopy (OSM has no more landuse=forest ways inside the park). *guess* polygons that follow the corridor beyond the older
      // patches (north of the western reach and its far tip; the pony paddock along the south bank is left alone; both sides of the eastern reach and the south side of its bend); same big crowns and spacing as #1674, placed after every older patch so they only fill the gaps between earlier trees.
      {"name":"forest-west-north","polygon":[[-262,218],[-238,196],[-205,186],[-160,185],[-142,193],[-146,200],[-190,197],[-232,222]],"n":14,"exact":true,"spacing":8.5,"scale":[1.7,2.5]},
      {"name":"forest-west-south","polygon":[[-300,262],[-282,252],[-262,262],[-266,276],[-290,276]],"n":4,"exact":true,"spacing":8.5,"scale":[1.7,2.5]},
      {"name":"forest-east-north","polygon":[[36,98],[70,92],[100,96],[112,104],[84,108],[40,106]],"n":6,"exact":true,"spacing":8.5,"scale":[1.7,2.5]},
      {"name":"forest-east-south","polygon":[[38,146],[84,142],[116,126],[124,134],[96,156],[60,168],[40,168]],"n":7,"exact":true,"spacing":8.5,"scale":[1.7,2.5]},
      {"name":"forest-bend-south","polygon":[[139,98],[183,97],[211,85],[218,94],[186,112],[140,116]],"n":6,"exact":true,"spacing":8.5,"scale":[1.7,2.5]},
      // #218, original #1790 (*guess*): a loose belt of bank trees along the upstream stretch to the terrain's east edge (SITE.river.upstream); last, so every older patch keeps its trees
      {"name":"upstream-banks","polygon":[[214,50],[240,40],[272,23],[300,15],[326,9],[328,42],[302,53],[280,59],[250,70],[226,80]],"n":10},
    ],
    glades: [
      {"name":"central-lawn","polygon":[[-93,89],[-76,83],[-46,86],[-46,111],[-65,121],[-86,124]]},
    ],
    treeScale: [1.2,2.6], // #224, original #1804 (*guess*): wider size spread for the valley canopy (was 1.35–2.35); positions unchanged
    treeSpacing: 6,
    treeDensity: 1.45, // guess (original #1233): multiplies each patch's `n`
    // #224, original #1804 (*guess*): smaller ordinary trees (kind 'tree', one lobe each) filling the gaps between the patch trees, `n` per named patch, at least `spacing` m
    // from every park tree; their own `seed`, built after every other site tree. Desktop only: phones (lowMemory) keep exactly the older trees.
    infill: { seed: 1804, spacing: 4.5, scale: [1.0, 1.6], patches: { 'western-bank': 6, 'north-bank': 8, 'south-bank': 8, 'bridge-east-bank': 5, 'eastern-bend': 5, 'forest-west-north': 4 } },
    shrubScale: [0.8,1.9],
    shrubCount: 190,
    shoreCount: 380,
    // #218, original #1790 (*guess*): shore tufts and shrubs sampled along the six upstream segments (SITE.river.upstream) in their own seeded loops, about the
    // older segments' density per segment, so the #533 stretch keeps its exact layout
    upstream: { shore: 120, shrubs: 50, seed: 1790 },
    shoreHeight: [0.25,0.7],
    shoreOffset: [0.5,2.2],
    pathClearance: 0.6,
    bridgeClearance: 1.5,
    branchCount: 3,
    woodBridge: {"source":"51890085","ends":[[-131.05,199.16],[-124.08,212.06]],"width":2.2,"deckY":-3,"slab":0.22,"rail":1.1,"postStep":2,"railSize":0.08,"postSize":0.1,
      // #1337/#1338: the deck ends on earth ramps, no vertical abutment boxes. Along the bridge axis the fill falls from deckY by `slope` per metre over `length` m (it then lies under the valley terrain, which rises to meet it);
      // `flank`: the fill's sides fall this much per metre sideways (under WALK.maxSlope, so they are walkable); `front`: the steep fill face towards the river under the deck end; `reach`: half-width of the fill (m, from its axis; 2.5 here, not the original's 3.6: this repo's paddock fence runs ~2.8 m beside the SE ramp); `dirs`: each ramp's heading away from the deck end - towards the next points of the mapped park paths 51890086 (NW) and 1432565773 (SE; it also keeps the fill off the paddock fence beside that path). All *guess* values: the heights are the DSM estimate.
      "ramp":{"slope":0.125,"length":14,"flank":0.6,"front":1,"reach":2.5,"dirs":[[-0.439,-0.898],[0.704,0.71]]}},
    // #1531: the view west from the bridges after the original's reviewed reference (true NNW = model west; public #154):
    // a weeping birch on the south (left) bank and a weeping willow on the north (right) bank closest to the bridges, maples under the
    // willow, reeds standing in the water margins and a dense leafy wall beyond. Positions, sizes and species are *guess* from the photo.
    // `x`: the stretch [west, east] (plan x) the reeds/extra understory fill (east end just short of the GC deck); `specimens`: [x, z, scale,
    // kind] (`weep`: the hanging birch/willow crowns in surroundings.js); `reeds`: tall shore-growth tufts from `edge` m inside the water edge
    // (`edge[0]` by the bridge, `edge[1]` at the far end, so the reed narrows the channel further away) to `edge[2]` m up the bank;
    // `shrubs`: extra understory on both banks of the stretch, `offset` [min, max] m from the water edge.
    bridgeView: {x: [-60, 14],
      specimens: [[7.5, 131.5, 1.25, 'weepingBirch'], [1.5, 134, 1.05, 'weepingBirch'], [9, 116.6, 1.3, 'willow'], [3.5, 118.6, 0.95, 'tree'], [-3, 117.6, 1.05, 'tree']],
      reeds: {count: 240, height: [0.9, 1.9], radius: [0.12, 0.34], leaves: 8, edge: [0.6, 1.5, 0.8]},
      shrubs: {count: 80, offset: [0.6, 5]},
    },
    shoreRadius: [0.16,0.46],
    shoreLeaves: 5,
    shrubAspect: [1,0.65,0.8],
    twigWidth: 0.2,
    branchReach: 2,
    branchRise: 1,
    branchWidth: 0.55,
  },
  // #534 west: exact OSM footprint points registered by SITE.geo; levelsSource distinguishes tagged floors.
  // Heights, colours, windows and roof details are visual assumptions. Access paving/tree locations are approximate aerial traces.
  west: {
    buildings: [
      {"source":"88457595","polygon":[[-158.68,-1.64],[-133.86,21.34],[-132.7,20.1],[-125.0,27.23],[-126.15,28.48],[-101.59,51.23],[-93.17,42.14],[-114.82,22.09],[-112.14,19.2],[-125.86,6.5],[-128.67,9.53],[-150.39,-10.6],[-158.68,-1.64]],"name":"\u00d6stra l\u00e4ngan vid Karpv\u00e4gen","levels":4,"levelsSource":"visual assumption"}, // #1680: four storeys (*guess*, read from the Google 3D view of 2026-10-29)
      {"source":"342815181","polygon":[[-130.47,90.14],[-121.66,80.77],[-113.22,88.71],[-102.44,98.85],[-111.26,108.21],[-130.47,90.14]],"name":"Karpv\u00e4gen 10","levels":4,"levelsSource":"OSM","karp":{"hus":1,"stairs":[0.5]}},
      {"source":"342815182","polygon":[[-153.7,124.37],[-192.7,87.66],[-183.95,78.35],[-173.43,88.24],[-155.62,105.01],[-144.94,115.06],[-153.7,124.37]],"name":"Karpv\u00e4gen 6\u20138","levels":4,"levelsSource":"OSM","karp":{"hus":2,"stairs":[0.3,0.7]}},
      {"source":"342815183","polygon":[[-231.56,32.51],[-224.31,39.32],[-222.72,40.83],[-207.76,54.91],[-197.32,64.74],[-206.06,74.02],[-231.46,50.11],[-236.1,55.04],[-244.93,46.73],[-231.56,32.51]],"name":"Karpv\u00e4gen 2\u20134","levels":4,"levelsSource":"Brf facts","karp":{"hus":3,"stairs":[0.3,0.7]}},
      {"source":"476125237","polygon":[[-149.41,68.89],[-152.38,66.19],[-147.9,61.25],[-144.93,63.95],[-149.41,68.89]],"name":"Komplementbyggnad 476125237","levels":1,"levelsSource":"visual assumption"},
      {"source":"476125238","polygon":[[-133.68,88.04],[-138.18,83.93],[-128.48,73.32],[-123.98,77.43],[-133.68,88.04]],"name":"Komplementbyggnad 476125238","levels":1,"levelsSource":"visual assumption"},
      {"source":"476125239","polygon":[[-143.85,79.7],[-148.03,75.77],[-136.81,63.83],[-132.62,67.77],[-143.85,79.7]],"name":"Komplementbyggnad 476125239","levels":1,"levelsSource":"visual assumption"},
    ],
    paths: [
      {"source":"44447979","path":[[-106.67,73.46],[-105.74,70.72],[-114.61,59.62],[-123.24,44.7],[-126.11,38.14],[-129.39,33.03],[-136.69,26.15],[-169.74,-4.22]],"w":1.8},
      {"source":"342815184","path":[[-157.59,80.9],[-161.1,77.79]],"w":1.8},
      {"source":"342815185","path":[[-155.54,96.56],[-147.16,87.38]],"w":1.8},
      {"source":"342815186","path":[[-151.23,100.52],[-155.62,105.01]],"w":1.8},
      {"source":"342815187","path":[[-169.24,83.98],[-173.43,88.24]],"w":1.8},
      {"source":"342815188","path":[[-109.52,80.55],[-123.94,75.7],[-131.02,69.62]],"w":1.8},
      {"source":"342815190","path":[[-164.4,88.42],[-157.59,80.9],[-140.42,61.94]],"w":1.8},
      {"source":"342815193","path":[[-204.7,51.42],[-169.24,83.98],[-164.4,88.42],[-155.54,96.56],[-151.23,100.52],[-139.68,111.12],[-144.4,114.7]],"w":1.8}, // #1346: the last point is a *guess*: the walk along the façade ended in open grass at the gable, so it now turns in to the SE gable corner of Karpvägen 6–8
      {"source":"342815195","path":[[-196.65,42.17],[-192.69,43.58],[-140.42,61.94],[-127.94,66.21],[-106.67,73.46],[-109.52,80.55],[-113.22,88.71]],"w":1.8},
    ],
    access: [
      {"source":"333642399","path":[[-105.74,70.72],[-94.36,79.13],[-87.63,84.85],[-82.37,86.66],[-77.43,86.81],[-70.18,84.72],[-67.08,80.8],[-64.88,72.28],[-64.54,67.71],[-65.92,63.05],[-79.26,48.81]],"w":3.5},
      {"source":"342815192","path":[[-147.16,87.38],[-131.02,69.62],[-127.94,66.21],[-125.37,63.39]],"w":3.5},
      {"source":"342815194","path":[[-191.7,40.27],[-192.69,43.58],[-193.8,47.27],[-193.23,49.03],[-191.44,50.93],[-161.1,77.79]],"w":3.5},
      {"source":"aerial approximate parking trace 1","pixels":[[539,226],[554,228],[555,272],[536,274]],"polygon":[[-218.85,44.5],[-212.51,36.83],[-187.61,51.61],[-193.12,62.9]]},
      {"source":"aerial approximate parking trace 2","pixels":[[532,294],[552,291],[541,350],[520,356]],"polygon":[[-183.36,72.11],[-178.06,59.9],[-148.98,86.61],[-152.96,100.41]]},
      {"source":"aerial approximate parking trace 3","pixels":[[566,388],[583,386],[596,440],[579,443]],"polygon":[[-119.07,85.9],[-114.26,75.72],[-79.61,87.3],[-83.86,97.82]]},
    ],
    trees: [[-100,13,1.5],[-101,27,1.6],[-91,40,1.4],[-107,57,1.65],[-143,43,1.8],[-162,25,1.8],[-157,56,1.6],[-191,67,1.7],[-202,94,1.9],[-221,95,1.8],[-219,123,1.9],[-193,140,1.6]],
    storey: 3,
    roofRise: 1.5,
    annexRise: 0.5,
    window: [1.25,1.55],
    sill: 0.85,
    bay: 3.5,
    frame: 0.08,
    facade: 0xe3e1dc, // #1680: pale grey-white (was beige 0xd1c6b2), colour read from the Google 3D view of 2026-10-29 (*guess*)
    roof: 0x4a5664,   // #1680: dark blue-grey (was green-grey 0x56605d), as the roofs in that view (*guess*)
    plinth: 9999754,
    glass: 3230037,
    pathLift: 0.025,
    // #575 Karpvägen 2–10 (Brf S:t Lars Park; docs/validation/issue-575/README.md). Sourced: four storeys, red brick, flat felt roofs
    // (Brf "Mäklarinfo": tre fyravåningshus, tegel/puts, papptak); the Brf colour photo (date unknown): three brick storeys with a dark
    // metal coping, a recessed light-rendered fourth storey with dark sheet-metal end volumes, white-framed windows, vertical strips of
    // windows with pale infill panels; the planned project render (not the as-built) and the situationsplan: all balconies stacked on the
    // park (south-west) side, Hus 1 = Karpvägen 10, Hus 2 = 6–8, Hus 3 = 2–4, parking/entrances on the Karpvägen (north-east) side.
    // `stairs` = stair-strip positions along the entrance side (fraction of that façade's length). EVERY dimension and count below is a
    // visual *guess* read from those images, not a measurement.
    karp: {
      park: [-0.69, 0.72],      // unit direction of the park side (SW, situationsplan); façades facing it within ~45° get the balconies
      brickLevels: 3,           // brick storeys under the recessed top storey (photo)
      plinth: 0.35,             // light concrete plinth above the highest ground (*guess*)
      parapet: 0.45,            // brick parapet above the top-storey floor, capped with dark metal (*guess*)
      coping: 0.22,             // dark coping band height (*guess*)
      setback: 1.6,             // recess of the light top storey behind the brick face (*guess*)
      topHeight: 2.9,           // top storey from the parapet to the roof edge (*guess*)
      fascia: 0.32,             // dark roof-edge band of the top storey (*guess*)
      endBox: { length: 4.6, width: 6, rise: 0.25, window: [2.4, 1.7] }, // dark metal end volumes at both ends of the long axis, flush with
                                // the gable at its park-side corner (photo/render; size *guess*, corner read from both images)
      bay: 3.6,                 // window rhythm on the brick façades (*guess*)
      gableStrip: 15,           // gables shorter than this get one central strip of windows and pale panels (photo; *guess*)
      topBay: 4.4,              // window rhythm in the top storey (*guess*)
      window: [1.1, 1.5], sill: 0.85, frame: 0.07, mullion: 0.06, // white-framed windows (*guess*)
      strip: { width: 1.35, window: 1.45, door: [1.5, 2.3] }, // stair / gable strips: glazing per storey, pale panels between (*guess*)
      balcony: { spacing: 10.5, width: 4.4, depth: 1.6, slab: 0.2, rail: 1.05, glass: [2.6, 2.2], groundLift: 0.45 }, // stacked park-side
                                // balconies (render; count per façade = length / spacing, all sizes *guess*)
      roofBox: [2.4, 1.3, 1.2], // white roof housings (render; size *guess*)
      brick: { mortar: '#c4beb5', base: [172, 96, 82], variation: 24 }, // the photo's salmon-red brick, light mortar (colours read from the photo)
      colors: { render: 0xeeeeea, metal: 0x3b3f43, coping: 0x2f3236, frame: 0xf2f1ec, panel: 0xdfe9e3, plinth: 0xb4b1aa,
        slab: 0xf3f2ee, rail: 0xd9e4e5, roofBox: 0xe6e6e2, roof: 0x465263, canopy: 0x3b3f43 }, // #1680: roof 0x465263 dark blue-grey instead of 0x34373a (*guess*)
    },
  },
  // #535: east-campus source polygons replace old illustrative school/longhouse blocks; HepCat is preserved.
  // Named campus polygons identify buildings; names are orientation only. All floor counts/heights/roof details remain assumptions.
  // #536 existing south-bank OSM footprints/landuse. All untagged heights, colors and roof details are visual assumptions.
  south: {
    // #1418: OSM 2026-10-08 addressed main bodies; building=yes does not verify use or window positions.
    // Seven unaddressed/uncertain bodies stay blank. Longitudinal-only rows, face cutoff and spacing are visual guesses.
    lowRiseWindows: { parallelCos: .98, minFaceShare: .45, sources: [
      ...SOUTH_LARS_VAG,
      ...SOUTH_VILLAS,
    ] },
    // #182 (upstream #1677): the terraced houses and villas by Nattsländegatan, Sävsländegatan and Hattsnäckegränden (the `lowRiseWindows` rows
    // after Sankt Lars väg) are red-brown with dark grey, low-pitched roofs, some with solar panels, in the Google 3D view of
    // 2026-10-29. Every colour, pitch and panel placement is a *guess* read from that image. `rise` replaces the 1.6 m gable;
    // `solar`: dark quad on the south slope, `along`/`across` fractions of the ridge length / half the span, `lift` over the roof (m).
    // #219 (upstream #1795): the terraces are not one colour: salmon/pink-orange to beige render and grey to blue-grey roofs, a little
    // different in pitch. `facades`/`roofs`/`rises` are small palettes; each house takes one entry from a hash of its OSM id (stable, not
    // random; the first entries are the old single values). All *guess*, read by eye from the original's Google 3D review.
    villas: { facade: 0x9a4f3f, roof: 0x4b4e53, rise: 0.95,
      facades: [0x9a4f3f, 0xb8664d, 0xc4806a, 0xa95c47, 0xc99a7c, 0xb2705a],
      roofs: [0x4b4e53, 0x5d636b, 0x3f4349, 0x6b727c, 0x555d6b],
      rises: [0.95, 0.8, 1.1],
      solar: { color: 0x1f2735, lift: 0.04, along: [0.12, 0.88], across: [0.1, 0.85], sources: [
        '367079611', '367079612', '333642395', '333642390', '403628164', '403628176', '333642385', '403628172',
      ] },
      sources: SOUTH_VILLAS },
    // #183 (upstream #1678): the white rendered two-storey houses with red tile roofs along Sankt Lars väg furthest south in the Google 3D view
    // of 2026-10-29: the `lowRiseWindows` Sankt Lars väg rows plus the unnumbered small bodies 88457554, 88457611, 145221620, 145221625,
    // 145221627. Which OSM body is which house is read from the overview and is a *guess*, like every colour. `barn`: the tall narrow
    // barn-like body (OSM 88457556, 45 m long) has a dark, steeper and higher gable roof (`rise` replaces the 1.6 m gable).
    // Same vertex-colour batches as `villas`: no new draw call.
    // #219 (upstream #1795): white, cream, pale yellow and pale pink render with orange-red tile roofs (one blue-grey metal roof) and
    // pitches from low to steep. Same hash palettes as `villas`; the barn keeps its own dark roof. *guess*
    whiteHouses: { facade: 0xf0ebe0, roof: 0x9c3b27, rise: 1.6,
      facades: [0xf0ebe0, 0xf5f2ec, 0xe9dcc0, 0xe6cdbd, 0xdcd8cc],
      roofs: [0x9c3b27, 0xb54a2e, 0x8a3324, 0xc65b33, 0x9c3b27, 0x6e7b8b],
      rises: [1.6, 1.3, 2.0, 2.4],
      barn: { roof: 0x3a3d43, rise: 4.6, sources: ['88457556'] },
      sources: [...SOUTH_LARS_VAG, '88457554', '88457611', '145221620', '145221625', '145221627', '88457556'] },
    // Public #226, upstream #1806 (Google 3D review 2026-11-02): the villas and white houses stand in hedged gardens. One low clipped hedge
    // per plot side, as thin vertex-coloured tents in the south backdrop's facade batch (4 triangles per `piece`; no draw call, none on phones).
    // The plot is the house's footprint box grown by `side` / `back` / `front` m; the front (the side nearer a road or path) stays open, the
    // back and both sides get hedge. Pieces on a road/path (`roadClear` m beyond its half width), on a parking lot, inside any building or inside
    // an earlier house's plot (shared boundary) are left out. Every size, colour and margin is a *guess* read by eye from the Google views.
    gardens: { color: 0x3d5a2c, width: 1.1, height: 1.5, sink: 0.05, piece: 14, side: 3.6, back: 5, front: 6, roadClear: 0.8,
      sources: [...SOUTH_VILLAS, ...SOUTH_LARS_VAG, '88457554', '88457611', '145221620', '145221625', '145221627'] },
    // Public #164, upstream #1556: nr 41's brick vocabulary on seven existing four-storey pavilions.
    // Facades are not surveyed: all dimensions below (metres), belt placement and colours are visual assumptions.
    // Plinth above base, frieze projection, belt floor lines/top lift, window-head rise and frame width.
    // #1722: the pavilions' street entrances (src/brickstyle.js planEntrances). No OSM entrance nodes are in the repo, so the places
    // are *guess*: the faces of at least `minEdge` m looking at the nearest street (Sankt Lars väg, service ways, paths) within `reach` m
    // get a door where the street's nearest point meets them (`margin` m from the ends at least); a second face too when it is within
    // `second` x the first's distance and `apart` m from its door, `max` per building. Door `w` x `h`, white `frame` width, canopy
    // (`out` projection, `side` extra width each way, `t` thickness, `lift` over the door head), `clear` m kept free of windows beside
    // the door; steps: a `landing` m deep, then `tread` m deeper per step of about `rise` m (at most `maxSteps`, down to the ground). All m.
    brickEntrance: { minEdge: 12, reach: 45, margin: 3.5, second: 1.6, apart: 12, max: 2, w: 1.5, h: 2.3, frame: 0.1, canopy: { out: 0.8, side: 0.3, t: 0.12, lift: 0.3 },
      clear: 0.4, landing: 1.0, tread: 0.32, rise: 0.17, maxSteps: 8, side: 0.25 },
    brickStyle: { plinth: 0.7, frieze: 0.15, belts: [1], beltLift: 0.1, rise: 0.2, frame: 0.07, sources: [
      '88457576', '88457590', 'relation/1309428', '88457592', '88457598', '88457594', '88457599', // Sankt Lars väg 42, 43, 44, 45, 46, 47, 54
    ] },
    // public #180 (original #1676): the old hospital pavilions' roofs (src/pavilionroof.js), read roughly from the Google 3D views of 2026-10-29
    // (original references, not copied): dark blue-grey slate/sheet hips, rows of gabled dormers, a wider gable in the middle
    // of each long eave and brick chimneys. All *guess*. `roof` the hip colour; `dormer` dormer cheeks, `roof` dormer roofs share it;
    // dormers every `spacing` m along an eave (`endMargin` from the corners, edges under `minEdge` m left out), `inset` m inward of
    // the eave line, `dormerWidth/Height/Gable/Depth` m; the risalit gable on edges of at least `risalitEdge` m (and 60 % of the
    // longest) is `risalitWidth` wide. Chimneys: `chimneys` at most, `chimneySpacing` m apart, within `chimneyBand` m of the highest
    // roof point and `chimneyEdge` m from every wall, `chimneySize` m square rising `chimneyRise` above the roof. On phones
    // (`?lowmem`) panes are dropped and `liteSkip` leaves out every other dormer; `liteChimneys` keeps the chimneys.
    pavilionRoof: { roof: 0x4a5663, dormer: 0x8a8c8c, chimney: 0x7a3a28, spacing: 7.5, endMargin: 4, minEdge: 14, inset: 1.6,
      dormerWidth: 1.5, dormerHeight: 1.2, dormerGable: 0.7, dormerDepth: 1.8,
      risalitEdge: 24, risalitWidth: 4.5, risalitHeight: 2.0, risalitGable: 1.4, risalitDepth: 2.2, risalitInset: 0.6,
      chimneys: 4, chimneySpacing: 18, chimneyBand: 1.0, chimneyEdge: 3, chimneySize: 0.9, chimneyRise: 1.6,
      liteSkip: true, liteChimneys: true },
    // #1793: Google 3D review 2026-11-02 (docs/references/google-3d-2026-11-02, 01_huvudbyggnad). Everything below is read by eye from
    // those oblique views (+-10-20 m, no measurements) and is *guess*. `brickHouses`: nr 48 and 49 are red-brick pavilions with
    // dark mauve roofs, not white farm houses (`facade`; `roofs` per OSM id). `annexes`: low volumes OSM does not map next to the old
    // pavilions, as plain boxes in the existing south facade/roof batches (no new draw call): `c` centre [x, z], `size` [along, across]
    // m, `yaw` degrees turning the along axis from +x towards +z, `h` eave height over the lowest ground corner, `roof`
    // 'flat' | 'gable' (ridge along `size[0]`) with `rise` m, `hoods` rooftop boxes [along, across, w, d, h] from the centre (pipes/vents).
    brickHouses: { facade: 0x9b4a38, roofs: { '88457584': 0x7b4d4a, '88457589': 0x4e4a55 } },
    annexes: { facade: 0xe6e4dc, roof: 0x9aa1a8, hipRoof: 0x9fb4a8, hood: 0xc9ccce, brick: 0x9b4a38, gableRoof: 0x6e4a48, items: [
      // the low white service building on the south-east side of nr 47 (flat grey roof with ventilation hoods) and its lower wing
      { name: 'Service building nr 47', c: [93, 368], size: [30, 15], yaw: -35, h: 5.5, roof: 'flat', hoods: [[-8, 0, 3, 2.5, 1.4], [0, 2, 4, 3, 1.8], [8, -1, 2.5, 2.5, 1.2]] },
      { name: 'Service wing nr 47', c: [108, 381], size: [14, 9], yaw: -35, h: 3.6, roof: 'flat', hoods: [[0, 0, 2.5, 2, 1]] },
      // small red-brick 1.5-storey pavilions with gable roofs (one south-east of nr 46, one west of nr 42)
      { name: 'Pavilion by nr 46', c: [127, 332], size: [11, 7], yaw: -35, h: 4.2, roof: 'gable', rise: 2.4, brick: true },
      { name: 'Pavilion by nr 42', c: [-125, 372], size: [12, 7.5], yaw: -35, h: 4.2, roof: 'gable', rise: 2.4, brick: true },
      // public #220 (original #1794): the western quarter's Thermo Fisher hall (pale green-grey hipped roof, dark flat wing on its south-west
      // side) and two small neighbours. OSM has none of them; positions were read by projecting Google 3D views through the game camera
      // anchored on the modelled nr 44 (+-20-30 m), sizes and colours by eye (*guess*). `wall` / `roofColor` override the shared colours, `roof: 'hip'` is a hipped roof.
      { name: 'Thermo Fisher hall', c: [-9, 495], size: [34, 22], yaw: -30, h: 8, roof: 'hip', rise: 3.2, wall: 0x7d8588, roofColor: 0xb3cbbb },
      { name: 'Thermo Fisher low wing', c: [-12, 517], size: [26, 12], yaw: -30, h: 5.5, roof: 'flat', wall: 0x565b60, roofColor: 0x30343a },
      { name: 'Barn west of the hall', c: [-56, 524], size: [24, 11], yaw: -30, h: 4.2, roof: 'gable', rise: 3, wall: 0xcdbfae, roofColor: 0xa77f7b },
      { name: 'House in the western woods', c: [-117, 493], size: [12, 8], yaw: -30, h: 4.2, roof: 'gable', rise: 2.6, wall: 0xd8d0c0, roofColor: 0x4e5662 },
    ] },
    buildings: [
      {"source":"88457551","polygon":[[246.3,350.37],[250.7,348.97],[251.42,351.23],[255.49,349.95],[258.92,360.68],[244.6,365.21],[241.15,354.37],[246.99,352.53],[246.3,350.37]],"levels":2,"levelsSource":"visual assumption","name":"Sankt Lars väg 64","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"88457554","polygon":[[42.86,466.69],[57.77,455.6],[62.18,461.53],[47.28,472.62],[42.86,466.69]],"levels":2,"levelsSource":"visual assumption","name":"Sankt Lars 88457554","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"88457556","polygon":[[58.51,430.48],[70.09,422.28],[96.08,459.0],[84.5,467.19],[58.51,430.48]],"levels":2,"levelsSource":"visual assumption","name":"Sankt Lars 88457556","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"88457559","polygon":[[234.92,258.9],[245.88,255.63],[251.7,275.09],[240.73,278.36],[234.92,258.9]],"levels":2,"levelsSource":"visual assumption","name":"Sankt Lars väg 57","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"88457560","polygon":[[118.04,465.66],[137.2,452.9],[142.35,460.63],[123.18,473.4],[118.04,465.66]],"levels":2,"levelsSource":"visual assumption","name":"Sankt Lars väg 70","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"88457562","polygon":[[185.44,274.55],[195.36,271.59],[197.94,280.25],[200.81,289.86],[190.89,292.82],[185.44,274.55]],"levels":2,"levelsSource":"visual assumption","name":"Sankt Lars väg 56","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"88457566","polygon":[[111.46,406.49],[117.55,402.01],[133.74,424.05],[127.64,428.53],[111.46,406.49]],"levels":2,"levelsSource":"visual assumption","name":"Sankt Lars 88457566","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"88457571","polygon":[[262.53,288.02],[272.98,285.76],[276.81,303.31],[266.36,305.56],[262.53,288.02]],"levels":2,"levelsSource":"visual assumption","name":"Sankt Lars väg 61","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"88457572","polygon":[[226.18,298.1],[236.68,295.43],[241.32,313.64],[230.81,316.31],[226.18,298.1]],"levels":2,"levelsSource":"visual assumption","name":"Sankt Lars väg 59","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"88457576","polygon":[[-98.02,346.44],[-97.38,345.85],[-96.37,345.29],[-94.69,345.44],[-93.82,345.69],[-93.23,346.06],[-92.74,346.62],[-92.59,347.58],[-92.6,348.32],[-93.07,349.11],[-93.83,349.73],[-95.01,350.59],[-91.28,355.72],[-67.29,338.35],[-71.71,332.25],[-64.03,326.7],[-58.6,334.18],[-56.78,332.86],[-52.39,338.9],[-54.13,340.17],[-50.55,345.11],[-58.22,350.66],[-60.62,347.34],[-84.81,364.84],[-83.13,367.16],[-90.81,372.72],[-109.63,346.8],[-101.84,341.17],[-98.02,346.44]],"levels":4,"levelsSource":"OSM","name":"Sankt Lars väg 42","roof":"hipped","roofSource":"OSM","rise":3.5,"facade":11831152},
      {"source":"88457578","polygon":[[278.2,343.1],[292.41,339.37],[295.54,351.2],[281.33,354.94],[278.2,343.1]],"levels":2,"levelsSource":"visual assumption","name":"Sankt Lars väg 63","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"88457584","polygon":[[12.07,369.86],[21.23,362.94],[32.84,378.31],[23.68,385.23],[12.07,369.86]],"levels":2,"levelsSource":"visual assumption","name":"Sankt Lars väg 48","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"88457587","polygon":[[205.63,337.29],[222.82,333.55],[225.52,345.96],[208.34,349.7],[205.63,337.29]],"levels":2,"levelsSource":"visual assumption","name":"Sankt Lars väg 60","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"88457589","polygon":[[28.79,402.26],[46.42,389.56],[54.38,400.62],[36.76,413.32],[28.79,402.26]],"levels":2,"levelsSource":"visual assumption","name":"Sankt Lars väg 49","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"88457590","polygon":[[-87.34,419.56],[-84.2,417.35],[-69.96,437.49],[-92.37,453.28],[-106.59,433.16],[-103.71,431.13],[-114.73,415.54],[-117.2,417.27],[-132.8,395.19],[-111.3,380.05],[-95.69,402.14],[-98.33,404.01],[-87.34,419.56]],"levels":4,"levelsSource":"visual assumption","name":"Sankt Lars väg 43","roof":"hipped","roofSource":"visual assumption","rise":3.5,"facade":11831152},
      {"source":"88457592","polygon":[[35.41,256.31],[31.65,251.19],[39.08,245.74],[51.17,262.19],[53.52,260.47],[57.38,265.72],[55.01,267.45],[58.06,271.58],[50.63,277.03],[48.09,273.57],[23.78,291.39],[25.51,293.74],[17.69,299.47],[14.2,294.72],[11.95,296.37],[9.08,292.46],[11.35,290.79],[5.23,282.47],[13.06,276.73],[17.96,283.4],[42.25,265.61],[38.54,260.56],[37.29,261.17],[36.39,261.61],[35.22,261.82],[34.05,261.54],[33.32,260.84],[32.96,259.95],[33.07,258.99],[33.68,257.9],[34.57,257.02],[35.41,256.31]],"levels":4,"levelsSource":"OSM","name":"Sankt Lars väg 45","roof":"hipped","roofSource":"OSM","rise":3.5,"facade":11831152},
      {"source":"88457593","polygon":[[208.53,360.78],[212.96,359.49],[213.59,361.67],[217.96,360.4],[221.12,371.21],[206.18,375.54],[203.07,364.86],[209.21,363.08],[208.53,360.78]],"levels":2,"levelsSource":"visual assumption","name":"Sankt Lars väg 66","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"88457594","polygon":[[87.21,358.27],[75.96,366.38],[76.77,367.5],[68.67,373.33],[64.89,368.09],[60.12,371.52],[56.13,366.01],[61.16,362.39],[48.07,344.29],[56.29,338.36],[59.57,342.88],[83.23,325.83],[80.71,322.34],[89.4,316.09],[101.55,332.9],[100.27,333.82],[107.98,344.48],[99.0,350.95],[98.54,350.32],[96.0,352.16],[99.32,356.76],[90.64,363.01],[87.21,358.27]],"levels":4,"levelsSource":"visual assumption","name":"Sankt Lars väg 47","roof":"hipped","roofSource":"visual assumption","rise":3.5,"facade":11831152},
      {"source":"88457596","polygon":[[187.66,310.34],[197.42,307.41],[199.86,315.52],[202.82,325.36],[193.06,328.29],[187.66,310.34]],"levels":2,"levelsSource":"visual assumption","name":"Sankt Lars väg 58","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"88457598","polygon":[[76.91,253.56],[86.43,247.22],[87.29,248.5],[96.55,262.35],[105.03,256.69],[120.21,279.38],[111.81,284.99],[119.48,296.44],[109.8,302.89],[99.81,287.95],[103.0,285.82],[90.76,267.53],[87.64,269.6],[76.91,253.56]],"levels":4,"levelsSource":"visual assumption","name":"Sankt Lars väg 46","roof":"hipped","roofSource":"visual assumption","rise":3.5,"facade":11831152},
      {"source":"88457599","polygon":[[-227.64,427.37],[-198.18,406.55],[-190.36,417.62],[-195.13,420.99],[-173.39,451.74],[-193.91,466.24],[-215.65,435.48],[-219.81,438.44],[-227.64,427.37]],"levels":4,"levelsSource":"visual assumption","name":"Sankt Lars väg 54","roof":"hipped","roofSource":"visual assumption","rise":3.5,"facade":11831152},
      {"source":"88457604","polygon":[[247.54,325.75],[263.03,322.38],[265.6,334.15],[250.11,337.53],[247.54,325.75]],"levels":2,"levelsSource":"visual assumption","name":"Sankt Lars väg 62","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"88457611","polygon":[[228.64,333.03],[240.93,329.75],[241.96,333.6],[229.67,336.88],[228.64,333.03]],"levels":2,"levelsSource":"visual assumption","name":"Sankt Lars 88457611","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"145221569","polygon":[[-58.26,284.51],[-35.42,267.93],[-21.1,287.58],[-27.44,292.18],[-23.83,297.14],[-34.34,304.75],[-37.93,299.81],[-43.95,304.18],[-58.26,284.51]],"levels":3,"levelsSource":"original #1529 reviewed reference photos: 3 storeys over a white plinth, the SE wing 2 (model approximation)","name":"Sankt Lars väg 41","roof":"hipped","roofSource":"original #1529 reviewed reference photos: low hipped dark-grey metal roofs (guess)","rise":2.2,"facade":11831152,"template":"stlars41","model":{"plinth":1.0,"storey":3.4,"frieze":0.5,"wingLevels":2,"wingEaveLift":-0.1,"wingRise":0.5,"overhang":0.45,"tower":{"w":3.8,"proj":0.3,"depth":3.6,"extra":1.6,"rise":0.6},"towerSW":12.16,"towerSE":5.4,"chimneys":[[11,19],[16,19],[6,6],[22,6]],"modelSource":"#151 from original #1529: storey count, wing, two stair towers (41A on the SE face beside the wing, 41B centred on the SW face), hipped roofs and window rhythm interpreted from reference photos; every metre value here is guess"}},
      {"source":"145221620","polygon":[[100.85,468.36],[108.9,463.0],[115.05,472.23],[107.01,477.6],[100.85,468.36]],"levels":2,"levelsSource":"visual assumption","name":"Sankt Lars 145221620","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"145221625","polygon":[[256.34,373.65],[262.74,371.95],[265.88,383.8],[259.48,385.5],[256.34,373.65]],"levels":2,"levelsSource":"visual assumption","name":"Sankt Lars 145221625","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"145221627","polygon":[[275.98,319.81],[281.59,318.31],[284.75,330.23],[279.13,331.71],[275.98,319.81]],"levels":2,"levelsSource":"visual assumption","name":"Sankt Lars 145221627","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"333642383","polygon":[[212.15,225.99],[219.7,223.98],[222.56,234.74],[215.0,236.75],[212.15,225.99]],"levels":2,"levelsSource":"visual assumption","name":"Sävsländegatan 14","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"333642384","polygon":[[217.02,182.16],[211.7,175.63],[220.03,168.83],[225.36,175.36],[217.02,182.16]],"levels":2,"levelsSource":"visual assumption","name":"Nattsländegatan 16","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"333642385","polygon":[[149.37,243.37],[156.92,241.36],[159.78,252.12],[152.22,254.14],[149.37,243.37]],"levels":2,"levelsSource":"visual assumption","name":"Sävsländegatan 2","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"333642386","polygon":[[180.53,213.2],[172.7,215.46],[169.88,205.73],[177.71,203.46],[180.53,213.2]],"levels":2,"levelsSource":"visual assumption","name":"Hattsnäckegränden 8","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"333642387","polygon":[[125.03,194.33],[130.86,189.95],[137.1,198.3],[131.28,202.66],[125.03,194.33]],"levels":2,"levelsSource":"visual assumption","name":"Nattsländegatan 2","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"333642389","polygon":[[169.12,238.41],[176.68,236.4],[179.55,247.17],[171.99,249.18],[169.12,238.41]],"levels":2,"levelsSource":"visual assumption","name":"Sävsländegatan 6","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"333642390","polygon":[[202.73,207.42],[194.68,209.86],[191.75,200.24],[199.81,197.8],[202.73,207.42]],"levels":2,"levelsSource":"visual assumption","name":"Hattsnäckegränden 12","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"333642391","polygon":[[148.61,182.57],[155.82,180.45],[158.97,191.19],[151.78,193.32],[148.61,182.57]],"levels":2,"levelsSource":"visual assumption","name":"Nattsländegatan 6","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"333642392","polygon":[[235.4,218.83],[242.96,216.82],[245.81,227.59],[238.26,229.6],[235.4,218.83]],"levels":2,"levelsSource":"visual assumption","name":"Sävsländegatan 18","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"333642393","polygon":[[189.49,179.7],[182.97,181.6],[180.33,172.58],[186.86,170.68],[189.49,179.7]],"levels":2,"levelsSource":"visual assumption","name":"Nattsländegatan 12","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"333642395","polygon":[[233.93,202.98],[229.02,197.14],[237.09,190.37],[241.99,196.2],[233.93,202.98]],"levels":2,"levelsSource":"visual assumption","name":"Nattsländegatan 20","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"333642396","polygon":[[190.06,232.27],[197.62,230.26],[200.48,241.02],[192.92,243.03],[190.06,232.27]],"levels":2,"levelsSource":"visual assumption","name":"Sävsländegatan 10","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"333642397","polygon":[[157.39,217.75],[151.0,222.51],[144.53,213.84],[150.93,209.08],[157.39,217.75]],"levels":2,"levelsSource":"visual assumption","name":"Hattsnäckegränden 4","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"367079610","polygon":[[182.97,181.6],[176.43,183.51],[173.8,174.48],[180.33,172.58],[182.97,181.6]],"levels":2,"levelsSource":"visual assumption","name":"Nattsländegatan 10","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"367079611","polygon":[[211.7,175.63],[206.38,169.1],[214.71,162.3],[220.03,168.83],[211.7,175.63]],"levels":2,"levelsSource":"visual assumption","name":"Nattsländegatan 14","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"367079612","polygon":[[229.02,197.14],[224.12,191.3],[232.2,184.53],[237.09,190.37],[229.02,197.14]],"levels":2,"levelsSource":"visual assumption","name":"Nattsländegatan 18","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"367079613","polygon":[[130.86,189.95],[136.68,185.59],[142.93,193.93],[137.1,198.3],[130.86,189.95]],"levels":2,"levelsSource":"visual assumption","name":"Nattsländegatan 4","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"367079616","polygon":[[155.82,180.45],[163.01,178.32],[166.18,189.07],[158.97,191.19],[155.82,180.45]],"levels":2,"levelsSource":"visual assumption","name":"Nattsländegatan 8","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"403628164","polygon":[[194.68,209.86],[186.64,212.31],[183.71,202.7],[191.75,200.24],[194.68,209.86]],"levels":2,"levelsSource":"visual assumption","name":"Hattsnäckegränden 10","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"403628166","polygon":[[197.62,230.26],[205.18,228.25],[208.03,239.02],[200.48,241.02],[197.62,230.26]],"levels":2,"levelsSource":"visual assumption","name":"Sävsländegatan 12","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"403628168","polygon":[[219.7,223.98],[227.26,221.97],[230.13,232.74],[222.56,234.74],[219.7,223.98]],"levels":2,"levelsSource":"visual assumption","name":"Sävsländegatan 16","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"403628170","polygon":[[151.0,222.51],[144.6,227.28],[138.14,218.61],[144.53,213.84],[151.0,222.51]],"levels":2,"levelsSource":"visual assumption","name":"Hattsnäckegränden 2","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"403628172","polygon":[[242.96,216.82],[250.52,214.82],[253.38,225.59],[245.81,227.59],[242.96,216.82]],"levels":2,"levelsSource":"visual assumption","name":"Sävsländegatan 20","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"403628174","polygon":[[156.92,241.36],[164.48,239.36],[167.34,250.12],[159.78,252.12],[156.92,241.36]],"levels":2,"levelsSource":"visual assumption","name":"Sävsländegatan 4","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"403628176","polygon":[[172.7,215.46],[164.88,217.73],[162.06,208.0],[169.88,205.73],[172.7,215.46]],"levels":2,"levelsSource":"visual assumption","name":"Hattsnäckegränden 6","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"403628178","polygon":[[176.68,236.4],[184.25,234.4],[187.1,245.16],[179.55,247.17],[176.68,236.4]],"levels":2,"levelsSource":"visual assumption","name":"Sävsländegatan 8","roof":"gable","roofSource":"visual assumption","rise":1.6,"facade":13024420},
      {"source":"relation/1309428","polygon":[[-6.89,413.53],[-4.15,417.38],[-2.9,416.49],[3.63,425.64],[-30.89,450.23],[-37.82,440.5],[-36.41,439.49],[-38.52,436.52],[-44.47,440.77],[-53.21,428.5],[-55.18,429.91],[-59.0,424.56],[-57.17,423.24],[-60.14,419.09],[-51.86,413.17],[-49.79,416.07],[-25.18,398.49],[-27.01,395.92],[-19.01,390.19],[-16.08,394.29],[-14.04,392.83],[-10.38,397.96],[-12.51,399.48],[-3.96,411.45],[-6.89,413.53]],"holes":[[[-19.36,406.49],[-43.73,423.89],[-33.66,437.99],[-6.7,418.74],[-9.05,415.45],[-11.65,417.29],[-19.36,406.49]]],"levels":4,"levelsSource":"visual assumption","name":"Sankt Lars 44","roof":"hipped","roofSource":"visual assumption","rise":3.5,"facade":11831152},
    ],
    forests: [
      {"source":"165719103","polygon":[[-24.51,244.86],[-26.44,242.01],[-47.35,240.49],[-67.09,249.61],[-82.67,251.43],[-89.86,244.46],[-119.94,238.45],[-138.37,248.8],[-144.05,273.73],[-139.86,297.39],[-126.95,303.81],[-117.3,308.18],[-138.6,320.46],[-146.24,328.06],[-169.07,323.69],[-180.14,327.51],[-186.33,341.38],[-201.83,358.93],[-205.24,368.35],[-197.26,372.1],[-24.51,244.86]],"n":40},
      {"source":"165719106","polygon":[[-132.43,494.36],[-137.45,503.77],[-162.94,519.35],[-182.77,522.14],[-205.84,524.05],[-215.26,527.49],[-141.35,635.99],[39.0,511.3],[29.79,507.91],[-11.26,533.9],[-31.53,547.2],[-126.76,605.27],[-140.21,605.33],[-156.32,594.68],[-169.83,576.61],[-173.9,557.44],[-165.9,544.64],[-157.8,537.74],[-125.78,520.12],[-105.66,503.8],[-85.28,489.4],[-61.28,481.35],[-47.56,490.21],[-45.0,486.92],[-38.7,478.83],[-39.44,465.53],[-51.21,454.96],[-66.01,449.21],[-96.95,468.4],[-111.85,475.42],[-132.43,494.36]],"n":30},
    ],
    fields: [
      {"source":"91913055","polygon":[[280.76,518.29],[295.47,522.72],[403.87,429.29],[493.05,344.52],[498.52,336.7],[505.43,325.23],[508.3,314.41],[509.24,301.09],[508.12,271.34],[517.04,199.9],[512.82,145.66],[506.63,108.61],[491.9,69.86],[484.62,47.98],[475.48,45.31],[446.45,57.01],[322.89,110.33],[261.11,136.12],[240.16,141.69],[217.63,149.14],[254.5,200.75],[268.88,234.4],[327.54,372.46],[209.73,404.43],[280.76,518.29]],"color":9016921},
      {"source":"165719101","polygon":[[-157.8,537.74],[-125.78,520.12],[-105.66,503.8],[-85.28,489.4],[-61.28,481.35],[-47.56,490.21],[-24.69,520.84],[-19.4,532.9],[-31.53,547.2],[-126.76,605.27],[-140.21,605.33],[-156.32,594.68],[-169.83,576.61],[-173.9,557.44],[-165.9,544.64],[-157.8,537.74]],"color":9083762},
      {"source":"237019759","polygon":[[-125.6,213.43],[-121.69,216.75],[-116.22,223.52],[-112.59,229.85],[-111.67,235.71],[-112.42,241.42],[-113.94,248.93],[-115.77,258.36],[-119.21,266.97],[-123.51,274.69],[-132.67,284.83],[-137.41,288.75],[-145.78,283.52],[-156.55,275.38],[-165.13,271.61],[-170.08,272.74],[-174.73,275.66],[-182.39,281.45],[-197.97,293.4],[-207.88,302.2],[-212.67,308.73],[-219.42,313.33],[-226.19,315.97],[-238.71,320.5],[-247.63,323.2],[-265.62,330.83],[-274.25,316.98],[-275.61,310.13],[-258.76,282.05],[-230.7,250.38],[-189.9,219.8],[-173.79,213.37],[-158.58,211.16],[-140.66,212.13],[-125.6,213.43]],"color":8362575},
    ],
    paths: [
      {"source":"30633546","surface":"asphalt","path":[[27.71,213.61],[24.37,219.25],[16.9,227.36],[8.31,233.97],[3.68,236.83],[-2.35,240.57],[-21.89,254.04],[-39.24,267.33],[-72.05,291.41],[-134.7,334.97],[-180.81,367.04],[-190.9,374.57],[-194.2,377.03]],"w":6},
      {"source":"36918924","surface":"asphalt","path":[[45.85,215.95],[48.33,225.53],[61.04,242.66],[76.61,264.96],[84.9,276.19],[100.69,298.56],[105.48,305.28],[109.17,309.03],[113.03,312.18],[118.18,314.55],[128.99,318.64],[147.12,323.27],[157.53,327.25],[162.42,329.97],[167.1,334.61]],"w":6},
      {"source":"45211117","surface":"asphalt","path":[[205.42,403.66],[237.21,454.42],[242.66,463.23],[255.26,485.83],[270.83,513.68],[289.03,545.56]],"w":6},
      {"source":"189432530","surface":"asphalt","path":[[26.53,188.72],[27.8,193.47],[28.48,203.89],[28.32,208.78],[27.71,213.61],[36.38,215.15],[45.85,215.95]],"w":6},
      {"source":"189432586","surface":"asphalt","path":[[45.85,215.95],[51.03,213.49],[56.01,210.85],[60.06,208.7],[62.73,207.66],[66.07,207.19],[69.35,207.41],[72.56,208.06],[79.44,209.89],[114.28,217.79]],"w":4.5},
      {"source":"333642408","surface":"asphalt","path":[[251.76,202.57],[252.43,206.62],[247.63,209.18],[220.8,216.0],[145.9,237.02],[138.98,234.6],[127.27,218.98],[120.07,218.27]],"w":4.5},
      {"source":"333642411","surface":"asphalt","path":[[220.8,216.0],[218.37,207.59],[203.54,189.33],[146.58,205.15],[127.27,218.98]],"w":4.5},
      {"source":"333642412","surface":"asphalt","path":[[114.28,217.79],[120.07,218.27]],"w":4.5},
      {"source":"343241050","surface":"asphalt","path":[[127.27,218.98],[122.86,208.89],[116.87,201.25],[115.61,198.43],[115.49,196.53],[116.15,194.81],[117.61,192.83],[137.0,179.36],[192.34,162.88],[212.71,157.02],[218.25,158.77],[251.76,202.57]],"w":4.5},
      {"source":"1147690112","surface":"asphalt","path":[[167.1,334.61],[173.12,342.21],[184.14,363.66],[194.62,384.62],[205.42,403.66]],"w":6},
    ],
    access: [
      // #71 (original #1301): the bus bay at Sankt Lars väg; the long ways below are split differently in this dataset, so the bay's short pieces are added
      {"source":"36918923","surface":"asphalt","path":[[45.85,215.95],[46.16,211.77],[46.1,209.57],[45.43,205.77],[44.88,203.85]],"w":4.5},
      {"source":"95035967","surface":"asphalt","path":[[44.88,203.85],[34.91,195.45]],"w":4.5}, // the bus bay's approach (psv-only one-way)
      {"source":"189432572","surface":"asphalt","path":[[34.91,195.45],[30.49,192.5],[26.53,188.72]],"w":4.5},
      {"source":"145221607","surface":"asphalt","surfaceSource":"guess","terrain":"triangles","w":4.5,"widthSource":"guess","path":[[109.17,309.03],[126.02,297.58],[135.28,302.04],[151.35,289.61]]},
      {"source":"145221604","surface":"asphalt","surfaceSource":"guess","terrain":"triangles","w":4.5,"widthSource":"guess","path":[[73.84,384.24],[88.15,373.42],[105.27,360.47]]},
      {"source":"145221581","surface":"asphalt","surfaceSource":"guess","terrain":"triangles","w":4.5,"widthSource":"guess","path":[[97.32,385.52],[88.15,373.42]]},
      {"source":"95036048","surface":"asphalt","surfaceSource":"guess","terrain":"triangles","w":4.5,"widthSource":"guess","provenance":"Whole frozen OSM service way; preserves the delivered v6 first four prefix nodes (#130/#138/#152)","highway":"service","path":[[167.1,334.61],[159.81,341.58],[97.32,385.52],[68.88,405.62],[38.47,427.1],[-12.64,463.26],[-18.96,467.75],[-23.66,470.88],[-25.66,471.59],[-27.58,471.64],[-30.0,471.18],[-32.38,469.61],[-68.6,417.65],[-10.57,376.93],[36.11,343.59],[39.28,341.23],[100.69,298.56]]},
      {"source":"199056947","highway":"footway","surface":"asphalt","surfaceSource":"guess","widthSource":"guess","path":[[16.04,308.22],[39.28,341.23]],"w":2,"terrain":"triangles"},
      {"source":"850235114","surface":"asphalt","terrain":"triangles","w":4.5,"widthSource":"guess","path":[[61.04,242.66],[73.13,233.86]]},
      {"source":"850235115","surface":"asphalt","terrain":"triangles","w":4.5,"widthSource":"guess","path":[[60.53,217.65],[73.13,233.86],[82.72,246.3]]},
      {"source":"public-legacy-distant-parking-loop","provenance":"Existing local loop, not OSM850235114","surface":"asphalt","path":[[-18.84,390.31],[-14.53,391.82],[-8.69,392.21],[-3.21,391.03],[2.69,388.29],[6.38,385.0],[9.37,380.08],[10.22,374.87],[9.14,370.07],[7.4,367.6],[3.61,366.19],[-3.7,367.24],[-8.72,370.38],[-14.56,377.29],[-17.67,383.67],[-18.84,390.31]],"w":4.5},
      {"source":"public-legacy-west-parking-crossing","provenance":"Existing local crossing, not OSM850235115","surface":"asphalt","path":[[-2.35,240.57],[-2.95,249.25],[-7.8,261.27],[-18.29,275.92],[-24.96,285.91],[-27.76,290.76],[-30.34,300.93],[-31.42,316.03],[-30.64,328.67],[-29.07,337.59],[-24.97,351.97],[-18.84,390.31],[-18.57,396.48],[-18.06,400.17]],"w":4.5},
      {"source":"36918923","surface":"asphalt","path":[[147.12,323.27],[142.34,342.28],[139.11,353.48],[134.42,367.87],[127.35,389.58],[121.23,407.9],[117.81,417.86],[114.73,426.31],[111.45,434.62],[108.6,441.51],[103.54,451.94],[98.05,463.31],[93.73,472.06],[90.0,479.25],[84.7,489.17],[79.52,498.44],[72.58,510.14]],"w":5.0},
      {"source":"189432572","surface":"asphalt","path":[[84.9,276.19],[75.95,279.79],[67.12,284.14],[58.11,288.75],[50.29,292.83],[40.93,298.06],[34.25,302.26],[26.96,307.72],[22.02,312.39],[15.35,319.46],[10.74,324.91],[5.74,332.19],[2.66,337.28],[0.37,342.06],[-2.95,350.56],[-5.67,361.35],[-8.72,370.38]],"w":4.5},
      {"source":"public-legacy-parking-crossing","provenance":"Existing local crossing, not OSM30633544","surface":"asphalt","path":[[8.31,233.97],[11.66,236.42],[14.9,240.59],[16.89,245.24],[18.3,251.27],[18.35,257.65],[16.81,265.41],[13.88,272.76],[9.98,279.91],[5.23,286.99],[-0.99,294.01],[-5.06,298.71],[-9.66,303.4],[-15.39,308.77],[-21.84,313.79],[-28.32,317.91]],"w":4.0},
      {"source":"335403605","highway":"service","surface":"asphalt","surfaceSource":"guess","path":[[170.45,303.9],[203.24,294.12],[206.07,293.22],[224.41,287.47]],"w":4.5,"widthSource":"guess","terrain":"triangles"},
      {"source":"335403606","highway":"service","surface":"asphalt","surfaceSource":"osm:paved","path":[[170.45,303.9],[169.79,315.1],[168.79,322.27],[168.17,327.49],[167.1,334.61]],"w":4.5,"widthSource":"guess","terrain":"triangles"},
      {"source":"30633545","surface":"asphalt","surfaceSource":"guess","path":[[194.62,384.62],[205.62,380.22],[279.48,359.11],[273.25,340.22],[265.3,314.56],[213.05,330.44],[173.12,342.21]],"w":4.5,"widthSource":"guess","terrain":"triangles"},
      {"source":"public-legacy-service-curve","provenance":"Legacy local model, not mapped OSM 30633545","surface":"asphalt","path":[[3.68,236.83],[5.43,243.68],[6.01,249.77],[5.56,256.03],[3.91,262.59],[1.0,269.21],[-2.99,275.69],[-8.04,281.82],[-14.07,287.41],[-21.05,292.65],[-28.84,297.23]],"w":4.0},
      {"source":"public-local-gc-connection-east","provenance":"Existing public model GC connection, not OSM145221590","terrain":"triangles","surface":"asphalt","path":[[62.73,207.66],[64.08,203.4],[65.17,199.14],[65.71,194.88],[65.65,190.62],[64.83,186.37],[63.47,182.16],[61.4,178.01],[58.74,173.95],[55.38,170.02],[51.52,166.25],[47.05,162.66],[42.17,159.29],[36.78,156.16],[31.06,153.31],[25.04,150.77],[18.91,148.55]],"w":3.5},
      {"source":"public-local-gc-connection-west","provenance":"Existing public model GC connection, not OSM145221588","terrain":"triangles","surface":"asphalt","path":[[72.56,208.06],[74.77,204.09],[76.43,200.03],[77.51,195.9],[77.96,191.73],[77.78,187.53],[76.99,183.33],[75.58,179.16],[73.57,175.05],[70.98,171.02],[67.84,167.1],[64.19,163.32],[60.05,159.7],[55.44,156.27],[50.41,153.05],[45.0,150.06],[39.26,147.33],[33.22,144.89],[26.92,142.75],[20.4,140.94],[13.7,139.47],[6.86,138.38],[-0.07,137.69],[-7.04,137.4],[-14.01,137.54]],"w":3.5},
      {"source":"145221590","highway":"service","surface":"asphalt","surfaceSource":"guess","terrain":"triangles","w":4.5,"widthSource":"guess","path":[[-85.75,315.14],[-76.77,327.58]]},
      {"source":"145221588","highway":"service","surface":"asphalt","surfaceSource":"guess","terrain":"triangles","w":4.5,"widthSource":"guess","path":[[27.71,396.53],[9.95,373.66]]},
      {"source":"145221573","highway":"service","surface":"asphalt","surfaceSource":"guess","widthSource":"guess","path":[[-127.61,345.26],[-99.51,325.04],[-85.75,315.14],[-72.11,305.33],[-58.09,295.24],[-43.79,315.05],[-10.07,291.54],[-24.28,273.42],[11.51,247.67],[3.68,236.83]],"w":4.5,"terrain":"triangles"},
      {"source":"145221582","highway":"service","surface":"asphalt","surfaceSource":"guess","widthSource":"guess","path":[[11.51,247.67],[31.81,234.04]],"w":4.4,"widthReason":"public guess: preserve existing whole parking bay; 4.5m overlaps its corner","terrain":"triangles"},
      {"source":"145221583","highway":"service","surface":"asphalt","surfaceSource":"guess","widthSource":"guess","path":[[-99.51,325.04],[-90.69,337.26]],"w":4.5,"terrain":"triangles"},
      {"source":"145221596","highway":"service","surface":"asphalt","surfaceSource":"guess","widthSource":"guess","path":[[-72.11,305.33],[-63.07,317.85]],"w":4.5,"terrain":"triangles"},
      {"source":"145221576","highway":"service","surface":"asphalt","surfaceSource":"guess","widthSource":"guess","path":[[-97.6,388.93],[16.04,308.22],[17.82,306.95],[76.61,264.96]],"w":4.5,"terrain":"triangles"},
      {"source":"199056948","highway":"service","surface":"asphalt","surfaceSource":"guess","widthSource":"guess","path":[[-10.07,291.54],[0.8,285.1],[17.82,306.95]],"w":3,"terrain":"triangles"},
      {"source":"145221614","highway":"service","surface":"asphalt","surfaceSource":"guess","widthSource":"guess","path":[[-10.57,376.93],[12.47,408.16],[19.61,402.79],[27.71,396.53],[43.5,384.31],[49.03,380.04],[68.88,405.62]],"w":4.5,"terrain":"triangles"},
      {"source":"145221585","highway":"service","surface":"asphalt","surfaceSource":"guess","widthSource":"guess","path":[[43.5,384.31],[26.85,362.85]],"w":4.5,"terrain":"triangles"},
      {"source":"145221592","highway":"service","surface":"asphalt","surfaceSource":"guess","widthSource":"guess","path":[[19.61,402.79],[38.47,427.1]],"w":4.5,"terrain":"triangles"},
      {"source":"145221599","highway":"service","surface":"asphalt","surfaceSource":"guess","widthSource":"guess","path":[[36.11,343.59],[58.24,372.91],[49.03,380.04]],"w":4.5,"terrain":"triangles"},
      // #148: complete mapped service way; asphalt/4.5 m are guesses. The mapped outer end now joins the completed 95036048 ring (#152).
      {"source":"145221612","highway":"service","surface":"asphalt","surfaceSource":"guess","widthSource":"guess","path":[[-68.60,417.65],[-74.73,422.08],[-97.60,388.93],[-108.93,372.45],[-127.61,345.26],[-134.70,334.97]],"w":4.5,"terrain":"triangles"},
    ],
    // Public #225 (original #1805): clipped hedges along one long edge of four hospital car parks. Reuses the #1737 `yard` mechanism (hedge boxes only,
    // src/schoolyard.js) in the south `land` batch: no draw call. Each path runs 1 m outside the NW edge of the OSM car park named in the comment (the
    // polygons are identical to the original's). Lengths, height and colour are a *guess*; phones (`lowMemory`) skip them. Visual only, no collision.
    yard: { lawns: [], sand: [], play: [], lift: { sand: 0.05, lawn: 0.08 }, colors: { hedge: 0x3b5828 },
      hedge: { h: 1.0, w: 0.8, piece: 8, sink: 0.3, paths: [
        [[-19.9, 258], [26.7, 225.1]],     // 145221619, NW edge
        [[67.5, 381], [106, 353.6]],       // 145221626, NW edge
        [[-125.4, 332.8], [-61.8, 287.2]], // 145221628, NW edge
        [[-14.4, 383.2], [39.3, 345.1]],   // 145221629, NW edge
      ] } },
    parking: [
      {"source":"145221619","surface":"asphalt","surfaceSource":"guess","capacitySource":"absent in official OSM; geometry-based layout guess","layout":"double-row","layoutEdge":[0,1],"aisleW":6,"reservedRoad":"public-legacy-parking-crossing","otherReservedRoads":["public-legacy-west-parking-crossing","public-legacy-service-curve"],"civilRoad":"30633546","civilStage":3,"protectBuildings":true,"protectBank":true,"protectApron":"88457592","otherAprons":["145221569"],"civilAnchors":{"reference":[10,248,1.26],"baselineEntry":true,"apronVertex":2},"polygon":[[-19.37,258.81],[27.25,225.93],[37.02,239.75],[-9.59,272.63]]},
      {"source":"850235113","surface":"asphalt","surfaceSource":"guess","capacity":3,"capacitySource":"guess","civilRoad":"850235115","civilStage":4,"layout":"concave-row","layoutEdge":[0,1],"bayCount":3,"layoutInset":0.1,"gradeRow":true,"transition":4,"protectBuildings":true,"provenance":"OSM v2 exact concave contour; three whole bays, inset/outer civil transition and asphalt are guesses; unmarked court retains boundary and house levels","polygon":[[63.78,234.37],[53.36,220.22],[64.7,211.13],[77.05,225.2],[73.03,228.14],[74.46,230.92],[79.33,227.41],[92.14,245.05],[87.29,248.5],[86.43,247.22],[76.91,253.56],[68.67,242.1],[72.64,239.41],[69,230.78]]},
      // public #220 (original #1794): the two large car parks of the western quarter, OSM footprints (OSM API pull 2026-11-02); plain asphalt without bays, which would hover over the slope between their ends
      {"source":"145221622","surface":"asphalt","surfaceSource":"guess","provenance":"OSM v1 contour; plain asphalt, no bays","polygon":[[-33.48,489.92],[-1.56,468.12],[26.42,508.95],[-5.5,530.75],[-33.48,489.92]]},
      {"source":"145221630","surface":"asphalt","surfaceSource":"guess","provenance":"OSM v1 contour; plain asphalt, no bays","polygon":[[-191.17,385.03],[-153.04,356.85],[-129.02,389.26],[-142.99,399.58],[-96.62,462.12],[-109.87,471.93],[-156.21,409.42],[-167.12,417.48],[-191.17,385.03]]},
      {"source":"145221624","surface":"asphalt","surfaceSource":"guess","capacity":6,"capacitySource":"guess","civilRoad":"145221607","civilStage":5,"layout":"double-row","layoutEdge":[0,1],"bayCount":3,"aisleW":6,"protectBuildings":true,"provenance":"OSM v1 contour; six whole bays, 6m clear aisle and civil plane are guesses","polygon":[[129.03,295.85],[147.96,281.76],[157.54,294.58],[138.61,308.68]]},
      {"source":"145221626","surface":"asphalt","surfaceSource":"guess","capacity":3,"capacitySource":"guess","civilRoad":"145221604","civilStage":5,"layout":"concave-row","layoutEdge":[3,2],"rowAlong":39,"bayCount":3,"protectBuildings":true,"provenance":"OSM v1 contour; three whole bays at the wider-clearance end, civil plane and clear lane are guesses","polygon":[[68.12,381.83],[106.57,354.46],[113.4,364.03],[74.96,391.4]]},
      {"source":"145221628","surface":"asphalt","surfaceSource":"guess","capacity":3,"capacitySource":"guess","civilRoad":"145221573","civilStage":6,"layout":"concave-row","layoutEdge":[0,1],"rowAlong":66,"bayCount":3,"layoutInset":0.1,"gradeRow":true,"transition":4,"protectBuildings":true,"protectApron":"145221569","provenance":"OSM v1 six-corner contour; three whole bays and a bounded row plane are guesses; all actual service corridors remain unmarked","polygon":[[-124.86,333.62],[-61.23,288.04],[-46.07,309.14],[-93.04,342.78],[-98.19,335.6],[-114.87,347.54]]},
      {"source":"145221629","surface":"asphalt","surfaceSource":"guess","capacity":3,"capacitySource":"guess","civilRoad":"145221614","civilStage":7,"layout":"concave-row","layoutEdge":[0,1],"rowAlong":14,"bayCount":3,"layoutInset":0.1,"gradeRow":true,"transition":4,"protectBuildings":true,"provenance":"OSM v1 exact eight-corner contour; three whole bays and a bounded row plane are guesses; all service and legacy crossing corridors remain unmarked","polygon":[[-13.78,384],[39.85,345.93],[61.52,376.34],[54.83,381.08],[68.7,400.55],[30.48,427.69],[19.81,412.72],[11.1,418.91]]},
      {"source":"1379042014","surface":"asphalt","surfaceSource":"guess","capacity":6,"capacitySource":"OSM","orientation":"perpendicular","parking":"street_side","civilRoad":"30633545","polygon":[[223.09,383.62],[237.66,379.24],[236.23,374.21],[221.72,378.62]]},
      {"source":"1379042106","surface":"asphalt","surfaceSource":"guess","capacity":8,"orientation":"perpendicular","parking":"street_side","civilRoad":"30633545","bayDepth":5,"bayDepthSource":"guess: car-sized rectangle within actual mapped depth","protectBuildings":true,"polygon":[[242.06,313.41],[261.49,307.78],[262.95,312.82],[243.52,318.44]]},
      {"source":"1379042188","surface":"asphalt","surfaceSource":"guess","capacitySource":"absent in official OSM; layout geometry guess","civilRoad":"335403605","civilStage":2,"protectBuildings":true,"layout":"concave-row","layoutEdge":[5,4],"polygon":[[211.61,300.5],[221.15,297.59],[219.46,292.05],[227.62,289.56],[223.97,277.62],[206.27,283.03]]},
      {"source":"1379042235","surface":"asphalt","surfaceSource":"guess","capacitySource":"absent in official OSM; layout geometry guess","civilRoad":"335403605","civilStage":2,"protectBuildings":true,"orientation":"perpendicular","parking":"street_side","polygon":[[194.92,304.69],[203.26,302.25],[201.82,297.37],[193.49,299.82]]},
      {"source":"1379043164","rearSupport":"145221625","surface":"asphalt","surfaceSource":"guess","capacity":3,"orientation":"perpendicular","parking":"street_side","civilRoad":"30633545","bayDepth":4.7,"bayDepthSource":"guess: car-sized rectangle within actual mapped depth","protectBuildings":true,"polygon":[[254.09,369.16],[262.83,366.87],[264.05,371.54],[255.32,373.83]]},
      {"source":"1379043165","surface":"asphalt","surfaceSource":"guess","capacity":6,"capacitySource":"OSM","orientation":"perpendicular","parking":"street_side","civilRoad":"30633545","polygon":[[268.36,365.42],[283,360.95],[284.54,365.98],[269.9,370.46]]},
    ],
    legacyClearings: [{source:"public-legacy-clearing",polygon:[[-24.87,256.3],[-19.89,256.3],[-34.83,266.3],[-39.81,266.3]]}], // #125: keep existing tree placement; not an OSM parking claim
    storey: 3,
    window: [
      1.1,
      1.7,
    ],
    bay: 3.5,
    sill: 1,
    // #224, original #1804 (*guess*): wider spread of woodland crown sizes (was height 8–14, radius 3–5); same instances, same triangles. Radius stays below bigTrees.radius.
    treeHeight: [
      7,
      16,
    ],
    treeRadius: [
      2.8,
      6.4,
    ],
    // public #179, upstream #1675: old, broad-crowned broadleaf trees on the lawns between the hospital pavilions (nr 41–47, Asylen, Lime, Repligen) as in Google 3D / the aerial photo:
    // `height` / `radius` m of the crown ellipsoid (clearly bigger than the sparse woodland's treeHeight/treeRadius), `spacing` m between big trees, `clearance` m kept from
    // pavilion footprints / roads (beyond half their width) / car parks / the sparse woodland's trees. Groups are open lawn polygons (OSM has no tree rows here → positions
    // and counts are *guess*, kept few: they share the two instanced woodland batches).
    bigTrees: {
      height: [15, 21],
      radius: [7.5, 10.5],
      spacing: 15,
      clearance: { building: 5, road: 3.5, parking: 3, forest: 8 },
      groups: [
        {"name":"lawn-south-of-41","polygon":[[-52,306],[-8,306],[-8,352],[-52,352]],"n":9},
        {"name":"lawn-between-45-and-47","polygon":[[2,306],[46,306],[46,372],[2,372]],"n":10},
        {"name":"lawn-east-of-45","polygon":[[56,276],[90,276],[90,334],[56,334]],"n":5},
        {"name":"lawn-south-of-44","polygon":[[6,418],[46,418],[46,460],[6,460]],"n":6},
        {"name":"allee-along-road","polygon":[[-30,300],[-22,300],[24,372],[16,376]],"n":6,"spacing":14},
      ],
    },
    ground: {"x0":-1000,"x1":1000,"z1":1000},
    view: {"fogNear":45,"fogFar":650,"cameraFar":1000},
    roofColor: 5396570,
  },

  // #530 actual northern footprints; untagged height/roof/window/parking/tree details are visual assumptions.
  north: {
    buildings: [
      {"source":"88457603","polygon":[[-219.17,-78.69],[-229.29,-71.35],[-231.82,-74.79],[-218.49,-84.33],[-217.03,-82.97],[-211.54,-86.95],[-194.95,-71.63],[-192.19,-74.62],[-175.03,-58.77],[-177.92,-55.65],[-156.76,-36.1],[-164.31,-27.92],[-188.84,-50.58],[-188.06,-51.43],[-198.07,-60.68],[-198.8,-59.88],[-219.17,-78.69]],"name":"Hunnerupshemmet / 85","levels":3,"levelsSource":"visual assumption","storey":3.3,"roofRise":1.5,"modern":true,"facade":13158845},
      {"source":"130578354","polygon":[[-216.76,-111.89],[-190.19,-148.42],[-142.0,-144.04],[-142.48,-138.37],[-145.27,-137.73],[-145.25,-133.12],[-147.54,-133.02],[-147.92,-128.31],[-178.44,-130.69],[-177.54,-135.41],[-180.42,-135.17],[-182.79,-132.73],[-180.82,-130.74],[-199.49,-104.67],[-202.27,-106.75],[-204.21,-104.73],[-207.36,-107.04],[-208.88,-105.43],[-216.76,-111.89]],"name":"Norra vinklade byggnaden","levels":3,"levelsSource":"visual assumption","storey":3.3,"roofRise":0,"modern":true,"roof":"flat","facade":13158845},
      {"source":"88457569","polygon":[[-79.24,-183.84],[-79.24,-187.9],[-67.04,-187.91],[-67.04,-187.51],[-44.11,-187.53],[-44.12,-187.48],[-32.59,-187.49],[-32.54,-170.24],[-47.62,-170.22],[-47.62,-173.03],[-66.27,-173.02],[-66.26,-171.06],[-79.44,-171.05],[-79.46,-178.99],[-82.01,-178.98],[-82.02,-183.83],[-79.24,-183.84]],"name":"Norra tegelpaviljongen","levels":2,"levelsSource":"visual assumption","storey":3.3,"roofRise":3.5,"modern":false},
    ],
    paths: [
      {"source":"145221574","path":[[-218.5,-275.76],[-209.58,-274.06],[-199.71,-272.82],[-196.73,-272.57],[-183.32,-271.16],[-181.36,-270.83],[-169.51,-269.43],[-163.37,-268.78],[-158.97,-266.88],[-155.86,-264.28],[-154.06,-262.32],[-152.5,-260.3],[-151.59,-258.32],[-150.78,-256.54],[-149.7,-249.52],[-147.49,-239.4],[-144.04,-218.39],[-141.07,-202.84],[-138.03,-186.26],[-136.06,-177.03],[-134.64,-167.06],[-134.42,-161.84],[-134.19,-156.36],[-134.94,-142.23]],"w":2},
      {"source":"145221606","path":[[-232.79,-296.36],[-226.39,-297.2],[-211.43,-295.2],[-206.47,-295.52],[-194.34,-294.19],[-189.77,-293.9],[-170.21,-289.86],[-163.93,-289.71],[-160.78,-291.35],[-157.49,-292.88],[-153.82,-292.63],[-146.12,-291.56],[-143.07,-290.91],[-140.51,-288.4],[-139.43,-285.67],[-137.6,-279.17],[-135.12,-266.13],[-134.36,-263.1],[-132.81,-256.2],[-130.42,-243.44],[-123.11,-211.56],[-118.45,-185.03],[-117.56,-178.82]],"w":2},
      {"source":"159287727","path":[[-117.56,-178.82],[-117.46,-161.61],[-116.25,-142.47],[-116.26,-141.56],[-116.41,-134.1],[-114.37,-97.63],[-113.97,-85.75],[-109.6,-74.81],[-103.88,-65.7],[-94.85,-57.64],[-84.21,-49.06],[-71.1,-38.72],[-63.88,-36.37],[-47.2,-33.16],[-40.63,-32.74],[-28.31,-32.92],[-18.17,-32.82],[9.1,-32.56],[8.07,-29.4],[7.34,-26.01],[5.73,-16.66]],"w":2},
      {"source":"159287752","path":[[-117.56,-178.82],[-112.54,-178.68],[-106.78,-177.47],[-102.02,-175.07],[-96.33,-173.27],[-89.56,-171.62],[-83.62,-170.1],[-78.85,-167.43],[-74.67,-161.09]],"w":2},
      {"source":"850235116","path":[[-142.2,-142.95],[-138.79,-142.8],[-134.94,-142.23],[-126.9,-141.65],[-116.26,-141.56]],"w":2}, // #1348: the first point is a *guess*: OSM starts this stub 3.6 m short of Hus 130578354's east face (x ≈ -142.2), so it now reaches the wall
      {"source":"850235118","path":[[-136.06,-177.03],[-128.8,-178.12],[-117.56,-178.82]],"w":2},
      {"source":"1228396154","path":[[-134.94,-142.23],[-136.7,-112.47],[-135.91,-93.07],[-136.34,-82.39],[-135.95,-55.32],[-136.18,-42.22],[-135.59,-39.25],[-135.03,-36.44],[-133.25,-32.55],[-127.52,-25.21],[-124.78,-23.59],[-118.18,-21.03],[-109.65,-19.77],[-98.61,-19.27],[-88.35,-19.7],[-82.44,-19.74],[-71.38,-19.76],[-74.4,-19.77]],"w":2},
    ],
    access: [
      {"source":"130442838","path":[[-328.08,-124.07],[-323.0,-120.18],[-308.47,-106.87],[-294.15,-95.19],[-287.95,-90.27],[-281.28,-87.3],[-268.18,-86.87],[-252.75,-90.02],[-246.43,-91.23],[-220.28,-96.79],[-217.74,-97.13],[-208.55,-96.74],[-202.11,-94.5],[-196.04,-90.41],[-191.55,-86.32],[-162.88,-57.88],[-149.43,-44.61],[-143.88,-36.74],[-142.39,-34.33],[-138.88,-29.12]],"w":5.5},
      {"source":"1228396156","path":[[-122.25,-40.5],[-126.71,-37.33],[-133.25,-32.55],[-138.88,-29.12],[-141.83,-27.33],[-142.59,-26.76],[-153.52,-18.64],[-161.23,-12.33],[-169.74,-4.22],[-178.3,3.76],[-191.96,15.4],[-201.0,22.65],[-207.84,25.96],[-212.87,26.79],[-218.82,26.96],[-225.59,26.18],[-239.76,22.92],[-245.38,23.13],[-249.76,24.21],[-254.67,25.98],[-260.95,29.66],[-277.71,41.57],[-284.23,43.98],[-292.69,45.08]],"w":5.5},
      {"source":"44447972","path":[[-245.38,23.13],[-247.4,16.96],[-248.84,15.17],[-256.9,9.48],[-272.91,-2.94],[-280.02,-7.87],[-283.25,-11.44],[-285.64,-16.72],[-285.35,-23.11],[-280.55,-32.49],[-269.86,-41.43],[-261.11,-49.49],[-257.73,-55.57],[-255.56,-66.31],[-254.74,-79.37],[-252.75,-90.02]],"w":4},
      {"source":"44447980","path":[[-142.59,-26.76],[-133.02,-11.63],[-124.68,-0.37],[-117.93,4.55],[-111.92,6.21],[-105.69,11.63],[-107.8,15.8],[-111.3,18.6]],"w":4}, // #1347: the last two points are a *guess*: OSM ends the way in open grass 10 m short of Östra långan (88457595), so it now curves in to that building's east corner (-112.14,19.2); w 4 matches the other service ways of `north.access` (60420594 …), only the footpaths in `paths` are 2
      {"source":"60420594","path":[[-127.2,-161.66],[-117.46,-161.61],[-74.67,-161.09]],"w":4},
      {"source":"159287720","path":[[-74.67,-161.09],[-43.26,-160.79],[16.87,-158.49]],"w":4},
      {"source":"850235117","path":[[-127.2,-161.66],[-134.42,-161.84],[-145.2,-161.29],[-149.02,-161.36],[-165.15,-161.75]],"w":4},
      {"source":"aerial interpretation","pixels":[[768,60],[802,64],[748,282],[716,281]],"polygon":[[-197.95,-91.21],[-192.05,-98.57],[-148.98,-54.11],[-153.89,-46.77]]},
      {"source":"aerial interpretation","pixels":[[1026,18],[1051,8],[1110,103],[1085,121]],"polygon":[[-170.08,-157.66],[-168.77,-164.96],[-137.94,-164.88],[-137.39,-156.4]]},
    ],
    trees: [
    ],
    treeScale: [
      1.2,
      1.7,
    ],
    treeRows: [
      {"name":"Kallby-avenue","from":[-234,12],"to":[-145,-44],"step":13},
      {"name":"Alvagen-avenue","from":[-276,-97],"to":[-215,-106],"step":12},
      {"name":"north-street","from":[-118,-54],"to":[-115,-163],"step":14},
    ],
    treePatches: [
      {"name":"Hunnerup-park","polygon":[[-265,-55],[-245,-83],[-219,-38],[-238,-13]],"n":14},
      {"name":"north-campus","polygon":[[-135,-182],[-105,-199],[-93,-180],[-102,-172]],"n":8},
    ],
    storey: 3.3,
    roofRise: 1.5,
    annexRise: 0.5,
    window: [
      1.1,
      1.8,
    ],
    sill: 0.9,
    bay: 3,
    frame: 0.07,
    facade: 16777215,
    plinth: 8750455,
    glass: 3490893,
    roof: 5593950,
    pathLift: 0.025,
  },

  east: {
    lod: { start: 30, end: 42 }, // public #285 (original #1969): m from a detailed campus batch's bounding box at which it fades (src/lod.js BatchLod) into its light level (CAMPUS_LOD), only that beyond `end` (*guess*)
    buildings: [
      {"source":"88457546","polygon":[[39.82,-133.52],[50.71,-133.78],[50.79,-130.68],[64.45,-131.0],[64.9,-113.43],[50.44,-113.08],[50.33,-117.48],[45.1,-117.36],[45.18,-114.52],[26.82,-114.08],[26.39,-131.02],[39.88,-131.33],[39.82,-133.52]],"name":"Sankt Thomas skola / byggnad 1 (Klockhuset)","levels":1,"levelsSource":"Commons 2014 photo and Hemsö: two tall storeys; upstream Google 3D reading (#1734): a one-storey front wing towards the courtyard","storey":4.6,"frameColor":15657439,
        // #1733 (port av original 5d3437ed): the centre (risalit, pediment, great arched window, entrance, clock tower) stands on the park side
        // (model −z, true NE) over the OSM outline's 11 m projection (x 39.8–50.8, z −131.3 → −133.8), not on the courtyard side. x / face are
        // the projection's edges 0.1–0.2 m proud (*guess*); the tower keeps its 4 m offset behind the face. (The original's letterbox
        // `mailbox` flag is not part of this public app.)
        // #209 (port av original 8f41bd54, #1743): the tower stands on the main roof's park-side slope (eave +0 at z -131, ridge +4.4 at
        // z -125.3), so its south dial sank into the slope behind the ridge; `tower.base` 1.4 → 3.0 lifts the white plinth block and the dials
        // clear of the roof (*guess*).
        // #1734 (port av original fcfc0646, read there off a Google 3D oblique view): towards the courtyard two two-storey pavilions
        // with their own taller hips, a recessed two-storey centre (court wall z -120) with three tall round-arched upper windows
        // and a canted bay next to the east pavilion, and a one-storey wing with a low lean-to hip in front of it (the base
        // outline, `levels` 1). Every boundary, the pavilions' 0.6 m raise, the wing's slope and the arch/bay sizes are *guess*es.
        // `roofs`: the wing's hip parts (split where its court front steps by 1.4 m); a section's own box is its hip part.
        "campus":{"style":"klockhuset","chimneys":[[32,-122.5],[60.5,-124],[53,-125.6]],
          "sections":[{"name":"west pavilion","box":[26,-132,38.2,-113.5],"levels":2,"raise":.6},{"name":"centre","box":[38.2,-134.5,56.5,-120],"levels":2,"roofs":[[38.2,-131.1,56.5,-120]]},{"name":"east pavilion","box":[56.5,-132,65.5,-117],"levels":2,"raise":.6}],
          "roofs":[{"box":[38.2,-120,45.15,-112],"slope":.12},{"box":[45.15,-120,65.5,-112],"slope":.12}],
          "court":{"face":-120,"normal":1,"arches":[44.2,47.4,50.6],"sill":5.6,"height":3.0,"width":1.5,"bay":{"x":[53,55.8],"depth":1.1,"from":5.5}},
          "centre":{"x":[39.6,51.0],"face":-133.9,"normal":-1,"depth":5,"render":4.75,"pilasters":true,"pediment":2.1,"roofBack":2.2,
            "window":{"sill":4.9,"height":3.9,"width":2.6},
            "tower":{"z":-129.9,"base":3.0,"width":3.6,"stage":4.0,"clock":.8,"clockFace":15328456,"clockRim":2829099,"lantern":2.3,"lanternHeight":2.7,"opening":2829099,"dome":1.7,"spire":2.4,"gilt":13280832}}}},
      {"source":"88457547","polygon":[[138.12,-129.52],[138.19,-137.81],[133.49,-137.87],[133.57,-147.48],[137.9,-147.43],[137.94,-151.12],[149.85,-150.99],[149.82,-147.73],[154.48,-147.67],[154.39,-138.06],[150.15,-138.11],[150.07,-129.28],[166.05,-129.1],[165.94,-116.99],[149.39,-117.17],[148.9,-63.59],[161.35,-63.45],[161.24,-52.48],[136.64,-52.75],[136.71,-59.94],[136.28,-59.94],[136.91,-129.54],[138.12,-129.52]],"name":"H\u00f6jebroskolan / byggnad 9","levels":1,"levelsSource":"Commons 2014 photo of the south block and long wing: one storey","storey":4.7,"frameColor":15657439,
        "campus":{"style":"ward","chimneys":[[143,-75],[143,-95],[143,-115],[149,-57.5],[144,-142]]}},
      {"source":"88457552","polygon":[[105.08,-126.68],[116.15,-126.46],[116.21,-129.88],[126.08,-129.69],[126.0,-126.27],[127.31,-126.24],[127.14,-117.41],[125.83,-117.44],[125.71,-111.53],[115.85,-111.72],[115.97,-117.63],[104.89,-117.86],[104.79,-112.25],[91.54,-112.51],[91.65,-118.12],[80.5,-118.34],[80.35,-111.1],[70.85,-111.29],[71.23,-130.27],[80.74,-130.08],[80.68,-127.17],[91.83,-126.95],[91.87,-129.08],[105.11,-128.82],[105.08,-126.68]],"name":"F\u00f6rskolan Freinet / byggnad 7","levels":2,"levelsSource":"Commons 2014 photo (Freinetskolan sign) and Hemsö By7: two storeys","storey":4.3,"frameColor":15657439,
        "campus":{"style":"stenhammar","sections":[{"name":"west pavilion","box":[70.5,-130.6,80.6,-110.8],"raise":1.2},{"name":"centre","box":[91.7,-129.4,104.95,-112],"raise":1.2},{"name":"east pavilion","box":[115.95,-130.2,127.6,-111.2],"raise":1.2,"roofs":[[115.95,-130.2,126.05,-111.2],[126.05,-126.5,127.6,-117.2]]}],
          "roofs":[{"box":[80.8,-128,91.5,-117],"dormers":3},{"box":[105.1,-128,115.9,-116.5],"dormers":3}],
          "chimneys":[[75.8,-120.7],[98.3,-120.6],[121.5,-120.6],[86,-122.6],[110.5,-122.2]]}},
      {"source":"88457558","polygon":[[273.63,-69.61],[292.05,-79.29],[296.27,-71.27],[277.85,-61.58],[273.63,-69.61]],"name":"Komplementbyggnad 88457558","levels":1,"levelsSource":"visual assumption","storey":3.6,"roofRise":2,"frameColor":15657439},
      {"source":"88457565","polygon":[[228.12,-65.56],[261.7,-65.44],[261.68,-53.62],[260.67,-53.63],[260.66,-49.35],[252.87,-49.38],[252.88,-54.29],[228.1,-54.38],[228.12,-65.56]],"name":"F\u00f6rskolan Kastanjen","levels":1,"levelsSource":"visual assumption","storey":3.6,"roofRise":2,"frameColor":15657439},
      {"source":"88457581","polygon":[[89.73,17.57],[89.78,-8.74],[115.39,-8.64],[115.38,-1.76],[115.37,4.0],[115.34,19.86],[107.99,19.84],[107.98,25.63],[94.57,25.58],[94.58,17.58],[89.73,17.57]],"name":"Kunskapsskolan / byggnad 19","levels":1,"levelsSource":"Commons 2014 photo: three-storey block behind a two-storey front, one-storey annex","storey":3.9,"frameColor":15657439,
        "campus":{"style":"laundry","sections":[{"name":"two-storey front","box":[89.5,-9,96.5,17.7],"levels":2,"roof":{"rise":.8,"slope":.25}},{"name":"three-storey block","box":[96.5,-9,115.6,19.9],"levels":3}],"chimneys":[[108.5,4.5]]}},
      // #1732: the low building behind Realgymnasiet's hall (OSM 88457600, x 79.5...90.6, z 39.4...63.9) and the small annex against the hall's SE gable, read from the user's
      // Google Maps top view (docs/foton/satellit-sankt-lars-bro-skala-20m.png, 0.196 m/px, #1715's transform; the roofs lie ~3 m west of the OSM outline, which the hall's
      // own outline does not) and oblique view (docs/foton/snedbild-realgymnasiet-lagt-hus-bakbyggnad.png): a higher NE wing, a lower strip recessed along its NW side,
      // a lower, wider SW part, all flat and dark-roofed on brick walls; the annex has a flat roof with a light ventilation unit (`units`: [x, z, width, depth, height]
      // on the flat roof). The SW part stops at z 64.4, short of the roof's ~66 in the image, so service way 44447967 (OSM, 4.5 m) stays mostly clear. Every number is a *guess*.
      {"source":"guess-1732-ne","osm":"88457600","polygon":[[81.6,40.8],[87.3,40.8],[87.3,57],[81.6,57],[81.6,40.8]],"name":"Låg byggnad bakom Realgymnasiet, högre NÖ-del (guess)","levels":1,"levelsSource":"guess from the top and oblique views (#1732)","storey":4.0,"roof":"flat","windows":false,"facade":14513752},
      {"source":"guess-1732-recess","osm":"88457600","polygon":[[79.8,40.8],[81.6,40.8],[81.6,55],[79.8,55],[79.8,40.8]],"name":"Låg byggnad bakom Realgymnasiet, indragen låg del (guess)","levels":1,"levelsSource":"guess from the top and oblique views (#1732)","storey":2.8,"roof":"flat","windows":false,"facade":14513752},
      {"source":"guess-1732-sw","osm":"88457600","polygon":[[77,57],[87.3,57],[87.3,64.4],[77,64.4],[77,57]],"name":"Låg byggnad bakom Realgymnasiet, lägre SV-del (guess)","levels":1,"levelsSource":"guess from the top and oblique views (#1732)","storey":3.2,"roof":"flat","windows":false,"facade":14513752},
      {"source":"guess-1732-annex","polygon":[[73,40.6],[79.2,40.6],[79.2,47.2],[73,47.2],[73,40.6]],"name":"Tillbyggnad vid Realgymnasiets sal (guess)","levels":1,"levelsSource":"guess from the top and oblique views (#1732)","storey":3.8,"roof":"flat","windows":false,"facade":14513752,"units":[[77.4,43.5,3.4,2.2,1.0]]},
      {"source":"88457601","polygon":[[147.34,-3.67],[125.29,-3.73],[124.91,-1.56],[115.38,-1.76],[115.37,4.0],[125.33,4.25],[126.01,24.18],[148.79,24.33],[147.34,-3.67]],"name":"\u00d6stra paviljongen vid Kunskapsskolan / byggnad 19","levels":2,"levelsSource":"guess: lower eastern part of byggnad 19 (Hemsö map), not photographed","storey":3.9,"frameColor":15657439,
        "campus":{"style":"laundry","chimneys":[[137,10]]}},
      {"source":"88457606","polygon":[[105.93,-66.55],[116.99,-66.33],[117.06,-69.76],[126.92,-69.55],[126.86,-66.13],[128.15,-66.1],[127.98,-57.28],[126.68,-57.3],[126.56,-51.39],[116.7,-51.6],[116.82,-57.49],[105.74,-57.72],[105.64,-52.11],[92.39,-52.39],[92.49,-57.98],[81.35,-58.21],[81.21,-50.96],[71.71,-51.16],[72.07,-70.14],[81.58,-69.94],[81.53,-67.04],[92.67,-66.81],[92.72,-68.95],[105.96,-68.68],[105.93,-66.55]],"name":"F\u00f6rskolan Framtiden / byggnad 8","levels":2,"levelsSource":"Commons 2014 photo and Hemsö By8: two storeys","storey":4.3,"frameColor":15657439,
        "campus":{"style":"stenhammar","sections":[{"name":"west pavilion","box":[71,-70.6,81.4,-50.5],"raise":1.2},{"name":"centre","box":[92.55,-69.4,105.85,-51.7],"raise":1.2},{"name":"east pavilion","box":[116.9,-70.2,128.6,-50.9],"raise":1.2,"roofs":[[116.9,-70.2,126.9,-50.9],[126.9,-66.5,128.6,-56.9]]}],
          "roofs":[[81.5,-68,92.5,-57],[106,-67.5,116.8,-56.5]],
          "centre":{"x":[92.72,105.96],"face":-68.82,"normal":-1,"depth":0,"pedDepth":1.6,"pediment":1.9,"roofBack":2.5},
          "chimneys":[[76.6,-61.2],[122.6,-61],[99.3,-61.5],[87,-62.6],[111.5,-62.2]]}},
      {"source":"88457612","polygon":[[-5.23,-65.15],[6.26,-65.2],[6.22,-71.29],[15.76,-71.33],[15.89,-52.58],[6.38,-52.54],[6.35,-56.62],[-5.13,-56.57],[-5.11,-53.63],[-18.01,-53.57],[-18.04,-56.52],[-29.02,-56.47],[-29.0,-53.72],[-38.79,-53.67],[-38.89,-70.68],[-29.02,-70.73],[-28.98,-65.05],[-18.13,-65.1],[-18.17,-70.15],[-5.26,-70.22],[-5.23,-65.15]],"name":"NTI / skolan \u00f6ver gatan","levels":2,"levelsSource":"visual assumption","storey":4.3,"roofRise":3,"frameColor":15657439,"classic":true},
      // #1762 (corrects #1756 on the user's report): Nordic Wellness S:t Lars Sportcenter stands EAST of Sankt Lars väg, in the angle
      // between Sankt Lars väg and Skånevägen, as in both Google 3D views (the original project's Google 3D views). #1756 had put it on
      // the 1177 geocode of Sankt Lars väg 90 (model -203.8, -237.0), which is OSM 88457557 "Grenhuset" (Sankt Lars väg 90, west of the road,
      // not modelled). The outline is the fitted rectangle (68.8 x 36.7 m, turned 8.7 deg, within ~1 m of every OSM corner) of OSM way
      // 1136415461 (building=yes, no name; Overpass 2026-11-01, docs/references/surrounding-views/nordic-wellness-osm-check-2026-10-31.json):
      // the short WSW face towards Sankt Lars väg (12 m from its centreline, 3 m from footway 145221606), the long NNW face towards Skånevägen (20 m, not modelled).
      // That this way is the gym, the three storeys and the whole `model` are *guess-1762*. p[0] -> p[1] is the NNW face from the road end
      // Public #240: reviewed short brick front/glass corner at local x0,z1 and full-height green hall; dimensions are photo-read guesses.
      // Outside WALK (z >= -200); the far end reaches past SITE.backgroundGround.z0 (-340) onto EDGE_BACKDROP's flat north ground.
      {"source":"guess-1762","osm":"1136415461","polygon":[[-206.67,-299.53],[-196.29,-367.49],[-160.04,-361.95],[-170.42,-293.99],[-206.67,-299.53]],"name":"Nordic Wellness S:t Lars Sportcenter (guess)","levels":3,"levelsSource":"guess from the Google 3D views (#1745): two to three storeys; footprint OSM 1136415461 (#1762)","template":"nordicgym","model":{"storey":3.6,"lowHeight":4.6,"low":{"w":14,"d":9},"brick":14457474,"brickLow":13931644,"roof":6316128,"roofThick":0.3,"panel":1846346,"panelHeight":0.14,"panelRow":2.1,"panelGap":0.45,"panelMargin":1.6,"panelEastInset":6.5,"unit":{"w":4,"h":1.6,"d":3,"x":-178.71,"z":-361.16},"unitColor":13487565,"glassColor":6982806,"mullion":14474460,"window":{"w":2,"h":1.6,"sill":1,"bay":4.2},"windowColor":2240570,"hall":{"parkingLift":0.045,"lineLift":0.06,"lineW":0.1,"planterH":0.18,"plantScale":[2,0.7,1],"stairXOffset":0.7,"treadThick":0.06,"landingD":0.8,"landingThick":0.08,"railSize":0.045,"railH":0.9,"loadingSill":0.08,"loadingFaceOffset":0.025,"windowFaceGap":0.015,"frontDepth":12,"plinthH":1.4,"baseColor":4349254,"panelColors":[7705447,8165743,7179361],"bands":3,"bay":3,"seam":0.045,"bandOffset":0.065,"bandShift":0.3,"concrete":9606541,"windowCount":5,"windowW":2.75,"windowH":1.25,"windowBay":2.9,"windowStart":2.7,"windowBand":1,"windowSill":0.55,"windowColor":2634543,"loadingW":3.2,"loadingH":1.2,"loadingOffset":6,"parkingDepth":13,"parkingInset":2.4,"asphalt":6317417,"line":14934226,"stallW":2.8,"stallD":5,"stalls":6,"stairH":3.2,"stairRun":4.2,"stairW":0.85,"stairSteps":10,"steel":9214878,"plantR":0.65,"plantColor":5402179},"front":{"sign":{"width":6.8,"height":0.52,"top":0.1,"right":0.7,"offset":0.08,"far":180,"canvas":[1024,128],"marginPx":6,"titlePx":84,"titleY":86,"subtitlePx":28,"color":"#8cddc8","anisotropy":4,"alphaTest":0.06},"treeFractions":[0.22,0.8],"treeOffset":2.4,"treeH":3.6,"treeR":0.8,"treeLeaf":4945222,"treeBark":6770237,"brick":10902352,"roofTrimH":0.12,"count":7,"margin":2.6,"upperW":2.05,"upperH":2.05,"upperSill":0.85,"groundW":2.1,"groundH":3.15,"groundSill":0.2,"frame":0.13,"frameColor":2434341,"paneColor":7969195,"litColor":16772525,"lightColor":16768901,"washW":1.5,"washH":1.15,"lampW":0.22},"glass":{"east":6,"south":12,"bay":2,"sill":0.05,"head":0.25,"frame":0.12,"offset":0.035,"recess":2.4,"frameColor":10274702,"backColor":6987442,"skyColor":8304826,"reflectionColor":11129039,"openColor":3886937,"openH":0.65,"stairColor":6842470,"doorColor":5211518,"globeColor":16775116,"globeR":0.22,"cord":0.025,"globes":[[1.6,4.8],[4.1,6.6]],"stair":{"margin":0.65,"inset":0.85,"steps":16,"width":0.85,"stringer":0.12,"railH":1,"rail":0.045},"door":{"along":1.5,"w":1.5,"h":2.6,"railY":1.05,"handleOut":0.08,"handleH":0.45,"handleW":0.035,"handleY":0.9,"canopy":0.45},"pavingColor":11973555,"pad":{"depth":2.1,"thick":0.08,"extra":0.5},"rackColor":5396570,"rack":{"count":2,"spacing":1.4,"offset":1.5,"w":0.7,"h":0.8,"bar":0.045}}}},
      {"source":"130578352","polygon":[[125.46,40.62],[119.55,40.67],[119.67,53.05],[125.59,53.0],[125.46,40.62]],"name":"Komplementbyggnad 130578352","levels":1,"levelsSource":"visual assumption","storey":3.6,"roofRise":2,"frameColor":15657439},
      {"source":"130678797","polygon":[[-41.57,-134.49],[-31.06,-134.87],[-30.95,-131.92],[-21.25,-132.27],[-21.36,-135.15],[-5.68,-135.72],[-5.58,-133.09],[4.47,-133.45],[4.35,-136.54],[15.03,-136.93],[15.85,-115.25],[4.21,-114.83],[3.94,-121.73],[-3.76,-121.45],[-3.63,-117.88],[-19.49,-117.3],[-19.68,-122.28],[-31.94,-121.83],[-31.75,-116.71],[-40.87,-116.38],[-41.57,-134.49]],"name":"\u00d6stra borgg\u00e5rden, byggnad 2","levels":2,"levelsSource":"Commons 2014 photo: two storeys","storey":4.3,"frameColor":15657439,
        "campus":{"style":"stenhammar","sections":[{"name":"west pavilion","box":[-42,-135.2,-31.3,-115.9],"raise":1.2},{"name":"centre","box":[-21.3,-136,-5.62,-117],"raise":1.2},{"name":"east pavilion","box":[4.2,-137.3,16.3,-114.6],"raise":1.2}],
          "roofs":[{"box":[-30.9,-133.5,-21.4,-120],"dormers":3},{"box":[-5.5,-134.5,4.1,-121.4],"dormers":3},[-5.62,-121.4,-3.5,-117.5]],
          "chimneys":[[-36.3,-125.3],[-13.5,-126.5],[10,-125.9],[-26.4,-127],[-0.6,-127.5]]}},
      {"source":"130681301","polygon":[[72.93,40.79],[46.47,40.46],[46.68,19.41],[28.4,19.19],[28.0,58.28],[72.74,58.83],[72.93,40.79]],"name":"Realgymnasiet, Sankt Lars v\u00e4g 20 (l\u00e5nga tegelbyggnaden)","levels":1,"levelsSource":"original #1532 reviewed reference: a one-storey range and gable house, a two-storey hall","storey":3.8,"roofRise":2,"frameColor":13675862,"template":"realgym20",
        // #1532 (src/realgym20.js): three volumes on the kept OSM outline, interpreted from the original's reference photos (public #156); every metre here is *guess*.
        // gable: the SW gable house (`length` m along the road from the south front, windows at local metres from its SW corner);
        // range: the long one-storey part north of it (same eave, lower roof); hall: the taller part east of the gable house.
        "model":{"plinth":0.45,"minSill":0.5,"overhang":0.35,"frame":0.07,"chimneyHeight":1.2,
          "gable":{"eave":5.6,"rise":5.0,"length":11,"window":{"sill":1.0,"head":3.6,"width":1.7,"cover":0.5},"southWindows":[3.0,7.0,11.0,15.0],"westWindows":[2.6,5.8],"peak":{"sill":6.7,"head":8.0,"width":1.2}},
          "range":{"rise":2.6,"bay":2.2,"window":{"sill":0.9,"head":3.4,"width":0.9,"cover":0.6}},
          "hall":{"eave":9.0,"rise":4.6,"bay":3.4,"margin":2.0,"window":{"sill":1.2,"head":7.6,"width":1.1,"transom":4.4},"round":0.8,"roundAt":0.45,"chimney":[34.5,9.0],"vent":[24.0,9.0]},
          "tower":{"b":9.6,"width":2.6,"proj":0.5,"extra":2.0,"rise":1.0,"window":{"sill":0.5,"head":1.6,"width":0.8}},
          "gableDormer":{"a":1.0,"b":[3.5,8.0],"top":7.5},
          "dormers":[{"a":0.8,"b":[16.0,20.0],"top":7.0},{"a":0.8,"b":[24.5,26.0],"top":6.6},{"a":0.8,"b":[29.5,31.0],"top":6.6}],
          "downpipes":[0.5,11.2,38.6],"vents":[[13.5,16.5,3.0,8.0,1.2]]}},
      // #1703: the low brick house behind the car row, one storey with a flat dark roof about 1-1.5 m over the cars; wall box + flat roof in the shared batches, no windows (`windows: false`). Every number is a *guess*.
      // #1731: position and size read from Google Maps top and oblique views: the roof is ~9 x 9 m, x ~34...43.5, z 58.5 (against the gable house's south front, under its south windows) ... ~67.5;
      // not in a notch of the OSM outline. #1735: the west edge now stands at x 34.5 (*guess*, +-1 m), just behind the stalls (`guess-1554`, x 29.4...34.4: the top view puts the row at the kerb; a narrow hedge x ~31...33.5 is not modelled). The house is sunken towards the river, which the flat model terrain
      // here does not show: one 2.6 m storey with its floor `sunk` 1.15 m, so the roof stands 1.45 m over the ground, about the cars' roof height. The OSM service way 44447967 (x 52.9) is now clear of it.
      {"source":"guess-1703","polygon":[[34.5,58.55],[43.5,58.55],[43.5,67.5],[34.5,67.5],[34.5,58.55]],"name":"Lågt tegelhus bakom parkeringen (guess)","levels":1,"levelsSource":"guess from the top view (#1731)","storey":2.6,"sunk":1.15,"roof":"flat","windows":false,"facade":14513752},
      {"source":"145221568","polygon":[[43.51,2.27],[43.59,-7.33],[50.43,-7.26],[50.34,2.34],[43.51,2.27]],"name":"Komplementbyggnad 145221568","levels":1,"levelsSource":"visual assumption","storey":3.6,"roofRise":2,"frameColor":15657439},
      {"source":"88457613","polygon":[[-64.12,-68.25],[-63.81,-121.44],[-67.62,-121.47],[-67.63,-120.2],[-77.62,-120.28],[-77.54,-133.09],[-67.3,-133.01],[-67.32,-130.44],[-64.01,-130.41],[-64.01,-132.44],[-63.91,-149.78],[-59.73,-149.75],[-59.7,-153.85],[-51.38,-153.78],[-51.4,-150.45],[-46.25,-150.41],[-46.3,-141.13],[-50.67,-141.15],[-50.68,-139.83],[-57.96,-139.88],[-58.01,-132.56],[-50.03,-132.49],[-50.46,-56.41],[-74.94,-56.6],[-74.87,-68.33],[-64.12,-68.25]],"name":"Montessorigrundskolan / byggnad 4","levels":1,"levelsSource":"Commons 2014 photo: one-storey wards; two-storey block from Hemsö By4 photo (position guess)","storey":4.7,"frameColor":15657439,
        "campus":{"style":"ward","sections":[{"name":"two-storey block","box":[-64.3,-133.2,-49.8,-120.1],"levels":2}],"chimneys":[[-57.2,-72],[-57.2,-92],[-57.2,-112],[-57,-126.6],[-55.5,-146]]}},
      {"source":"relation/1309427","polygon":[[24.22,-78.12],[61.31,-77.75],[61.01,-40.76],[23.92,-41.13],[24.22,-78.12]],"holes":[[[36.21,-66.93],[51.38,-66.63],[51.09,-49.91],[35.92,-50.2],[36.21,-66.93]]],"name":"Realgymnasiet / byggnad 88","levels":2,"levelsSource":"current photo (ednia.se) and Hemsö By88: two storeys","storey":3.5,"frameColor":15657439,
        "campus":{"style":"anshelm"}},
    ],
    paths: [
      {"source":"61112064","surface":"gravel","path":[[248.57,20.99],[262.52,11.51],[269.96,5.6],[274.94,1.24],[280.52,-4.93],[285.42,-10.66],[290.56,-17.79],[296.05,-26.85],[306.75,-46.47],[314.76,-59.29],[322.42,-72.87],[325.33,-81.47],[325.52,-89.03],[322.12,-100.48],[319.97,-106.14],[318.65,-110.25],[317.22,-116.09],[315.66,-121.19],[315.06,-124.8],[313.34,-131.43]],"w":2},
      {"source":"61112065","surface":"gravel","path":[[248.57,20.99],[239.56,21.12],[235.14,22.82],[228.02,25.33],[202.15,34.86],[193.02,34.82]],"w":2},
    ],
    access: [
      {"source":"30633554","surface":"asphalt","path":[[64.6,-23.58],[66.93,-86.35],[66.75,-136.67],[66.68,-157.77]],"w":4.5},
      {"source":"33646346","surface":"asphalt","path":[[17.4,-21.81],[25.5,-22.71],[42.02,-22.6],[64.6,-23.58]],"w":4.5},
      {"source":"44447961","surface":"asphalt","path":[[130.35,-23.46],[130.2,-33.79],[130.09,-49.96],[129.42,-89.2],[128.56,-151.91],[128.42,-159.55]],"w":4.5},
      {"source":"44447965","surface":"asphalt","path":[[197.71,-58.66],[222.18,-60.24],[228.75,-69.41],[266.49,-70.78],[266.5,-36.36],[278.76,-31.43],[286.82,-29.24],[296.05,-26.85],[314.79,-29.99],[328.24,-32.14]],"w":4.5},
      {"source":"44447967","surface":"asphalt","path":[[52.88,64.43],[73.18,67.8],[103.93,63.38]],"w":4.5},
      {"source":"60420592","surface":"asphalt","path":[[16.87,-158.49],[44.01,-157.94]],"w":4.5},
      {"source":"60420593","surface":"asphalt","path":[[64.6,-23.58],[104.66,-22.41],[120.84,-23.07],[130.35,-23.46],[143.67,-21.3],[165.49,-25.18],[181.13,-33.32],[188.29,-38.62],[191.25,-43.72],[197.71,-58.66],[197.28,-137.02],[197.48,-146.01],[195.99,-159.04]],"w":4.5},
      {"source":"60420597","surface":"asphalt","path":[[44.01,-157.94],[66.68,-157.77],[128.42,-159.55],[195.99,-159.04]],"w":4.5},
      {"source":"130731429","surface":"asphalt","path":[[197.71,-58.66],[210.05,-70.57],[217.75,-84.81],[222.28,-99.05],[225.38,-109.87],[225.64,-121.57],[224.99,-130.7],[229.24,-135.59],[236.26,-136.82],[244.55,-135.95],[250.31,-132.0],[251.65,-126.35],[251.25,-119.51],[246.62,-113.21],[235.66,-110.93],[229.21,-111.4],[225.38,-109.87]],"w":4.5},
      {"source":"145221600","surface":"asphalt","path":[[62.44,9.9],[77.08,10.13],[77.56,-14.55]],"w":4.5},
      {"source":"145221608","surface":"asphalt","path":[[42.02,-22.6],[41.59,9.63],[62.44,9.9],[62.84,-12.92],[64.6,-23.58]],"w":4.5},
      {"source":"159284495","surface":"asphalt","path":[[103.93,63.38],[111.66,62.1],[124.13,56.78],[132.13,55.42],[151.46,51.2],[175.16,45.0],[190.09,38.61],[193.02,34.82]],"w":4.5},
      {"source":"159284525","surface":"asphalt","path":[[193.02,34.82],[195.65,30.96],[197.66,13.19],[197.5,-9.96],[194.66,-29.07],[188.29,-38.62]],"w":4.5},
      {"source":"145221623","name":"Parkering vid Sankt Thomas/Klockhuset","surface":"asphalt","capacity":35,"capacitySource":"guess","polygon":[[38.68,15.41],[40.14,-19.07],[85.54,-17.08],[84.09,17.41]],
       // #1797 (Google 3D review 2026-11-02, 06_kunskapsskolan_h000/h180): a clipped hedge lines the car park's north edge, which the game left bare; reuses the #1737 yard
       // mechanism with hedges only (no sand, lawns or play frames). Two runs with a gap for the footpath into the yard (x ~56-62); path and height are a *guess* read by eye from the oblique views; drawn in the same `access` batch.
       "yard":{"lawns":[],"sand":[],"play":[],"lift":{"sand":0.05,"lawn":0.08},
        "hedge":{"paths":[[[46,-19.9],[55,-19.7]],[[63,-19.4],[71,-18.6]]],"h":0.7,"w":0.7,"piece":4,"sink":0.3},
        "colors":{"lawn":0x5d8a3a,"sand":0xd6c39a,"hedge":0x3b5828,"wood":0x8a6a48,"seat":0x2f2f2f,"roof":0xa8483a,"slide":0xc9a227}}},
      {"source":"44447969","name":"Östra campusparkeringen","surface":"asphalt","capacity":20,"capacitySource":"guess","polygon":[[196.06,-37.72],[189.82,-21.9],[192.2,7.75],[206.2,7.66],[204.71,-19.6]]},
      // #1796 (*guess*, Google 3D): the yards are greyer than the old beige, and Freinet's and Montessori's get one lawn oval each (`yard` with only `lawns`, merged into the access batch: no draw call)
      {"source":"145221566","name":"Förskolan Framtiden gård","surface":"paved","color":0x9a9a90,"polygon":[[129.42,-89.2],[66.93,-86.35],[64.6,-23.58],[104.66,-22.41],[120.84,-23.07],[130.35,-23.46],[130.2,-33.79],[130.09,-49.96]],
       // #1807: a lawn and a fenced play corner south of building 8 (all *guess*; phone mode keeps the plain yard)
       "yard":{"lawns":[],"sand":[],"play":[],"hedge":{"paths":[],"h":1.0,"w":0.8,"piece":4,"sink":0.3},"lift":{"sand":0.05,"lawn":0.08},
        "detail":{"lawns":[{"centre":[104,-35],"radii":[22,9],"angle":0,"n":24}],"sand":[[[74,-47],[88,-47],[88,-38],[74,-38]]],
         "play":[{"kind":"swing","at":[81,-42.5],"yaw":0,"size":[3,2.2]},{"kind":"climb","at":[77,-42],"yaw":0,"size":[2,2,1.8]},{"kind":"bench","at":[92,-44],"yaw":0,"size":[1.6]}],
         "hedge":{"paths":[[[70,-49],[91,-49],[91,-30]]],"h":1.2,"w":0.12,"piece":4,"sink":0.3,"color":"fence"}},
        "colors":YARD_COLORS_1807}},
      {"source":"145221567","name":"Förskolan Freinet gård","surface":"paved","color":0x9a9a90,"polygon":[[129.42,-89.2],[66.93,-86.35],[66.75,-136.67],[66.68,-157.77],[128.42,-159.55],[128.56,-151.91]],"yard":{"sand":[],"hedge":{"paths":[],"h":1.0,"w":0.8,"piece":4,"sink":0.3},"play":[],"lawns":[{"centre":[97,-92],"radii":[27,16],"angle":0,"n":24}],"lift":{"sand":0.05,"lawn":0.08},"detail":{"sand":[[[131,-133],[138.5,-133],[138.5,-121],[131,-121]]],"pads":[[[131,-116],[138.5,-116],[138.5,-107],[131,-107]]],
        "play":[{"kind":"climb","at":[133.2,-128],"yaw":0,"size":[2,2,1.8]},{"kind":"house","at":[136.6,-125],"yaw":0,"size":[1.6,1.6,1.4]},{"kind":"swing","at":[134.8,-111.5],"yaw":0,"size":[3,2.2]},{"kind":"bench","at":[135,-100],"yaw":90,"size":[1.6]}],
        "hedge":{"paths":[[[130.5,-105],[139,-105]]],"h":1.2,"w":0.12,"piece":4,"sink":0.3,"color":"fence"}},
        "colors":YARD_COLORS_1807}},
      {"source":"145221572","name":"Sankt Thomas skolgård","surface":"gravel","polygon":[[18.5,-86.12],[66.93,-86.35],[66.75,-136.67],[17.39,-134.96]],
       // #1737 (docs/foton/snedbild-klockhuset-sankt-thomas.png, Google 3D heading 99°): the playground in front of Klockhuset's yard face: an oval lawn,
       // play-sand patches round the wooden play frames, a sandbox, and clipped hedges along the yard's edges towards Realgymnasiet (z ≈ -87) and Förskolan Freinet
       // (x ≈ 66); the hedge stops at z -104 so the walk past the face to the east (z ≈ -108) stays open. Every size and position is *guess* (pixels mapped
       // through the yard's four corners); drawn in the east `access` batch by src/schoolyard.js, visual only (no collision).
       "yard":{"lawns":[{"centre":[47,-101.5],"radii":[9.5,5.5],"angle":15,"n":28}],
        "sand":[[[27,-88],[39,-88],[41,-93],[38,-99],[31,-104],[26,-101],[25,-93]],[[44,-87.9],[56,-87.9],[57,-91.5],[50,-93.5],[44,-92]],[[59.5,-97],[65.4,-97],[65.4,-104],[59.5,-104]]],
        "hedge":{"paths":[[[29,-86.9],[66.2,-87.1],[66.1,-104]]],"h":1.0,"w":0.8,"piece":4,"sink":0.3},
        "play":[{"kind":"swing","at":[50,-90],"yaw":0,"size":[3,2.2]},{"kind":"house","at":[33,-91],"yaw":15,"size":[1.6,1.6,1.4]},{"kind":"climb","at":[32.5,-99.5],"yaw":15,"size":[2,2,1.8]}],
        "lift":{"sand":0.05,"lawn":0.08},
        "colors":{"lawn":0x5d8a3a,"sand":0xd6c39a,"hedge":0x3b5828,"wood":0x8a6a48,"seat":0x2f2f2f,"roof":0xa8483a,"slide":0xc9a227}}},
      {"source":"145221740","name":"Realgymnasiet gård","surface":"paved","polygon":[[22.16,-40.01],[21.34,-85.05],[62.29,-83.09],[60.36,-26.09],[37.75,-26.74],[27.84,-26.65],[23.63,-26.86],[21.37,-33.48]]},
      // #1703: the bridgehead car park is ONE row of about 7 stalls square to Sankt Lars väg (no aisle of its own), at the kerb (#1735: x 29.4, just past the road's east edge x ~29; *guess*, +-1 m) from the south corner of Realgymnasiet's gable house to the crossing.
      // Outline, row (`row.path` = the kerb line, `side` -1 = stalls on its +x side) and capacity are all *guess*; replaces #161's 15 m deep two-sided lot and its aisle `guess-1554-aisle`. Whole bays only, no cars.
      {"source":"guess-1554","name":"Parkeringsrad vid bron (guess)","surface":"asphalt","surfaceSource":"guess","capacity":7,"capacitySource":"guess","row":{"path":[[29.4,59.6],[29.4,77.1]],"side":-1},"polygon":[[29.05,59.2],[34.8,59.2],[34.8,77.5],[29.05,77.5]]},
      {"source":"94054863","name":"Höjebroskolan skolgård","surface":"paved","color":0x9a9a90,"polygon":[[130.09,-49.96],[129.42,-89.2],[128.56,-151.91],[167.4,-153.51],[171.8,-51.62]],
       // #1807: a play corner and lawn in the open court of the long pavilion (all *guess*, read off a top view; phone mode keeps the plain yard)
       "yard":{"lawns":[],"sand":[],"play":[],"hedge":{"paths":[],"h":1.0,"w":0.8,"piece":4,"sink":0.3},"lift":{"sand":0.05,"lawn":0.08},
        "detail":{"lawns":[{"centre":[160,-78],"radii":[5,14],"angle":0,"n":20}],"sand":[[[154.5,-112],[165.5,-112],[165.5,-102],[154.5,-102]]],
         "play":[{"kind":"climb","at":[158,-107],"yaw":0,"size":[2,2,1.8]},{"kind":"house","at":[163,-107],"yaw":0,"size":[1.6,1.6,1.4]},{"kind":"bench","at":[160,-93],"yaw":0,"size":[1.6]}],
         "hedge":{"paths":[[[154,-100],[166,-100]]],"h":1.2,"w":0.12,"piece":4,"sink":0.3,"color":"fence"}},
        "colors":YARD_COLORS_1807}},
      {"source":"145221570","name":"Lunds Montessorigrundskola gård","surface":"gravel","color":0xa89f86,"polygon":[[-105.75,-85.22],[-106.28,-142.26],[-76.54,-155.82],[-44.43,-155.28],[-47.41,-52.64],[-84.23,-55.41],[-103.88,-73.75]],"yard":{"sand":[],"hedge":{"paths":[],"h":1.0,"w":0.8,"piece":4,"sink":0.3},"play":[],"lawns":[{"centre":[-78,-102],"radii":[24,42],"angle":0,"n":24}],"lift":{"sand":0.05,"lawn":0.08},"detail":{"sand":[[[-72,-153],[-56,-153],[-56,-144.5],[-72,-145]]],"play":[{"kind":"climb","at":[-65,-149],"yaw":0,"size":[2,2,1.8]},{"kind":"swing","at":[-58,-150.5],"yaw":0,"size":[3,2.2]},{"kind":"bench","at":[-64,-143],"yaw":0,"size":[1.6]}],
        "hedge":{"paths":[[[-74,-143],[-54,-143]]],"h":1.2,"w":0.12,"piece":4,"sink":0.3,"color":"fence"}},
        "colors":YARD_COLORS_1807}},
    ],
    trees: [
      [56.94,-193.99,"564870146"],
      [33.45,-178.24,"564870159"],
      [33.48,-190.92,"564870160"],
      [33.52,-204.74,"564870163"],
      [57.09,-179.06,"564870229"],
    ],
    treeScale: [1.45,2.4], // #1738 (upstream 0f3679db): larger crowns (guess; was 1.2-1.8)
    // Approximate aerial-interpreted avenue strips and park clusters; not individually mapped trees.
    treeRows: [{"name":"west-campus-avenue","from":[58,-151],"to":[60,-30],"step":13},{"name":"central-crossing","from":[74,-19],"to":[181,-19],"step":14},{"name":"eastern-park-avenue","from":[207,-151],"to":[209,-57],"step":14},{"name":"northern-courtyard","from":[73,-166],"to":[182,-166],"step":15}],
    treePatches: [{"name":"east-park","polygon":[[177,-148],[192,-144],[190,-75],[174,-69]],"n":10},{"name":"east-meadow-edge","polygon":[[206,-22],[219,-60],[242,-46],[227,-5]],"n":12},{"name":"far-park","polygon":[[269,-153],[302,-147],[299,-96],[274,-100]],"n":8},
    // #1738 (upstream 0f3679db): denser groves north and east of the Klockhuset and between the buildings; positions and counts are a *guess*. Appended last so the earlier patches keep their random positions; spots on buildings/paths are filtered out.
    {"name":"klockhuset-north","polygon":[[18,-195],[112,-195],[112,-152],[18,-152]],"n":26},{"name":"klockhuset-northwest","polygon":[[-8,-170],[22,-170],[22,-120],[-8,-120]],"n":12},{"name":"klockhuset-east-between","polygon":[[66,-150],[126,-150],[126,-135],[66,-135]],"n":10},{"name":"east-park-dense","polygon":[[177,-160],[195,-160],[195,-70],[177,-70]],"n":14}],
    // Mapped tree positions; dimensions/age/species are assumptions. Slight size variation, no random relocation.
    // #576–#581 (src/campusfacades.js): photo-based facades of the old hospital buildings, from the Commons photos
    // (Peter Sondhauss, March 2014) and Hemsö's historical photos in docs/references/east-campus/. Proportions are read
    // from the photos against storey and window heights; every metre here is a *guess*, not a measurement.
    // `storeys` = floor heights from the plinth, `windows` per floor (sill/head from the floor, `arch` = rise of a
    // segmental head, `crown` key/cornice), `bay` = window spacing, `margin` = clear wall at each end of a stretch.
    facadeStyles: {
      // Byggnad 4 and 9 (#576): one-storey wards of the 1870s, today white render over the plinth (apron), white piers
      // between the brick window bays and a white frieze under the eaves; dark metal hip roofs with brick chimneys.
      ward: { storeys: [4.7, 4.0], bay: 2.9, margin: 1.7, wall: 0xffffff, trim: 0xeeeae1, joint: 0xc3bbb0, glass: 0x405660,
        windows: [{ sill: 1.25, head: 3.55, width: 1.25, arch: .22, crown: 'key' }, { sill: .95, head: 3.0, width: 1.15, crown: 'cornice' }],
        plinth: .85, plinthColor: 0xd9d4ca, apron: 1.2, piers: { width: .72, depth: .06, edge: .4 }, frieze: .85,
        cornice: [[-.28, .26, .12], [-.12, .14, .26], [.0, .12, .36]], frame: .12, mullion: .045,
        roof: { rise: 2.6, slope: .55, grid: 2 }, chimney: [.62, 1.5, .62] },
      // Byggnad 2, 7 and 8 (#577, #578): Stenhammar's two-storey wards like the school (#564, byggnad 3): red brick, white
      // rusticated quoins, plinth and floor band, a white cornice with dentils, segmental ground-floor windows with keystones
      // and straight upper ones under cornice crowns. End pavilions and centre stand taller than the linking wings
      // (`sections` with `raise`); dark metal hips with brick chimneys. #1733 (port av original fcfc0646): upstream's Google 3D
      // reading shows steep hips (~40-45°) with a ridge over every pavilion, centre and wing, and rows of gabled dormers on the
      // wings of byggnad 2 and 7: `hip` roofs with `slope` (rise per metre, *guess*), parts from the sections and the
      // building's `roofs` boxes (src/campusfacades.js), eaves `overhang` m; `dormer` sizes and spacing in m, *guess*.
      stenhammar: { storeys: [4.3, 4.3], bay: 2.75, margin: 2.45, wall: 0xffffff, trim: 0xeeeae1, joint: 0xc3bbb0, glass: 0x405660,
        windows: [{ sill: 1.05, head: 3.45, width: 1.35, arch: .2, crown: 'key' }, { sill: .95, head: 3.2, width: 1.35, crown: 'cornice' }],
        plinth: .8, bands: [{ h: .22 }], cornice: [[-.45, .32, .12], [-.23, .14, .23], [-.08, .16, .34]],
        dentil: { step: .55, width: .16, height: .22, depth: .09 }, quoin: .65, jointStep: .43, frame: .12, mullion: .045,
        roof: { hip: true, slope: .95, overhang: .15, rise: 1.1, grid: 2 }, chimney: [.65, 1.45, .65],
        dormer: { width: 1.3, height: 1.15, gable: .6, inset: 1.3, spacing: 3.0, margin: 1.6 } },
      // Byggnad 88 (#580, Klas Anshelm 1959-60): two storeys of red brick with projecting brick piers between broad
      // white-framed windows (centre post, low transom), a deep white eave soffit, and four sawtooth roofs that rise from
      // the outer eaves; #209 (port av original 95e5b176, #1744): the ridge ring now falls back to the eave at the open court (as the
      // Google 3D view shows, no glazed wall round the court), so the court's inner brick walls end under a closed roof edge.
      // `inward` (glazed faces) is no longer used.
      anshelm: { storeys: [3.5, 3.4], bay: 3.15, margin: 1.0, wall: 0xffffff, trim: 0xf1efe9, glass: 0x405660,
        windows: [{ sill: .8, head: 2.6, width: 2.1, bars: false, rails: [.22] }, { sill: .75, head: 2.55, width: 2.1, bars: false, rails: [.22] }],
        plinth: .4, plinthColor: 0xa9a59d, cornice: [], soffit: { depth: .6, color: 0xf1efe9 }, frame: .08, mullion: .05,
        piers: { width: .5, depth: .16, edge: .25, brick: true, color: 0xffffff },
        roof: { rise: 4.5, slope: .9, grid: 2 } }, // #1733 (original d736d4f1): steep outer slopes up to the eave ring (rise/slope *guess*)
      // Byggnad 19 (#581, Axel Kumlien 1910-11, the laundry): plain red brick without the white render of the older
      // wards: segmental windows under brick arches with white frames, a centre post and transom, a dark string course
      // at each floor, a corbelled brick eave and dark standing-seam hips; the top floor has paired windows.
      laundry: { storeys: [3.9, 3.7, 3.4], bay: 3.3, margin: 1.5, wall: 0xffffff, trim: 0x93503a, glass: 0x405660,
        frameColor: 0xf1efe9, sillColor: 0xe6e2da,
        windows: [{ sill: .9, head: 3.0, width: 1.3, arch: .24, header: .2, headerColor: 0x7e3c2b, bars: false, rails: [.7] },
          { sill: .9, head: 2.8, width: 1.2, arch: .24, header: .2, headerColor: 0x7e3c2b, bars: false, rails: [.7] },
          { sill: .75, head: 2.35, width: 1.0, arch: .22, header: .18, headerColor: 0x7e3c2b, bars: false, rails: [.68], pair: 1.45 }],
        plinth: .55, plinthColor: 0x6f4537, bands: [{ dy: -.05, h: .1, depth: .1, color: 0x2e2a28 }],
        cornice: [[-.3, .22, .1], [-.12, .16, .2]], frame: .07, mullion: .05,
        roof: { rise: 3.2, slope: .55, grid: 2 }, chimney: [.9, 2.2, .9] },
      // Byggnad 1 / Klockhuset (#579, Stenhammar 1877-79): a white-rendered ground floor, brick upper floor between white
      // pilasters, dentil cornice and steep hips per part (#1733, as `stenhammar`); on the park-side axis (#1733) a projecting centre with pediment, a great round-arched
      // window and a clock tower (four dials, open arched lantern, dark bell roof, gilded spire), after the 2014 photo.
      klockhuset: { storeys: [4.6, 4.5], bay: 3.0, margin: 1.6, wall: 0xffffff, trim: 0xf0ede6, joint: 0xd2ccc2, glass: 0x405660,
        windows: [{ sill: 1.2, head: 3.5, width: 1.25, arch: .18 }, { sill: 1.0, head: 3.3, width: 1.25, crown: 'cornice' }],
        plinth: .7, apron: 4.75, piers: { width: .7, depth: .06, edge: .35 }, bands: [{ h: .26 }],
        cornice: [[-.4, .3, .12], [-.2, .14, .24], [-.06, .16, .36]], dentil: { step: .5, width: .16, height: .22, depth: .09 },
        quoin: .7, frame: .12, mullion: .045, roof: { hip: true, slope: .95, overhang: .15, rise: 2.2, grid: 2 }, chimney: [.65, 1.4, .65] },
    },
    // Upstream #1679 (docs/references/google-3d-2026-10-29/ there): roof colours read off Google's 3D views, where the campus
    // roofs are blue-grey slate rather than near-black metal. All values are *guess*es, not measurements; they tint the one
    // shared roof batch through vertex colours (no extra draw call). `styles` by `campus.style`, `classic` for the
    // school-style NTI building, `sources` = an OSM id's own colour (wins over its style; a building's `campus.roofColor` too).
    roofColors: {
      // #1796: the pavilions' roofs are dark slate grey in Google's views, so the pale blues are lowered to the same dark family as the laundry's; *guess*, read by eye from oblique images.
      styles: { ward: 0x4f5b72, stenhammar: 0x4c586f, anshelm: 0x464f60, laundry: 0x3c4864, klockhuset: 0x4f5b72 },
      classic: 0x56627a,
      sources: {},
    },

    storey: 3.6,
    roofRise: 3,
    annexRise: 1,
    window: [1,1.9],
    sill: 0.95,
    bay: 2.8,
    frame: 0.07,
    facade: 16777215,
    roof: 4541521,
    plinth: 7758680,
    glass: 3230037,
    pathLift: 0.025,
  },
  // big old limes / chestnuts along the far pavement and in the school yard (#130, the user's photos): [x, z, size]
  bigTrees: [[-36, -34.5, 1.4], [-17, -35.2, 1.6], [-4, -34.8, 1.75], [9, -35.4, 1.45], [27.5, -34.2, 1.6], [33.5, -16, 1.35], [-58, -33.5, 1.5]],
  // a row of ornamental shrubs along our pavement (#130): the situation plan's hedge between the planting strip and the car
  // park (#260), with the drive into it in front of the portik (guess: the plan's photo covers it)
  shrubs: { x0: -70.5, x1: 11, z: -16.3, step: 0.85, gaps: [[-13, -7.5]] },
  // the narrow planting between Karpvägen and the plot line / Hus C's garage wall (#257, the situation plan: two trees)
  vergeTrees: [[-73.4, 37.5], [-74.4, 50]],
  birchShare: 0.3, // of the trees in the areas (not the young street maples): birches (#115)
  treeAreas: [
    // the courtyard's and the green's trees stand where the situation plan draws them: COURTYARD.trees
    { x0: -88.8, x1: 17.37, z0: -20, z1: -19, n: 11, young: true, skip: [[-14, -6.5]] }, // street trees along Sankt Lars väg: young maples by the site (#130); none in the drive (#260)
    { x0: 16.9, x1: 18.4, z0: -12, z1: 54.05, n: 7 },          // … and along its east leg (west of the cycle path, #255)
  ],
};

export const GRASS = {
  textureSize: 256, tile: 1.6, seed: 688, blades: 2300, bladeLength: [2, 7],
  // #176 (original #1681): the ground read olive/khaki from the air: the old summer 0x718b50 was dull, and the autumn khaki
  // 0x94845b was mixed in at 55 % for ALL of September. Greener summer base; `autumnMix` by month (0 = none): September barely
  // turns, the browning arrives in October/November (*guess* by eye, no botanical survey).
  summer: 0x609548, autumn: 0x94845b, autumnMix: { 9: 0.12, 10: 0.5, 11: 0.6 },
  detailRange: [190, 244], detailNoise: 24, strawTint: 0.94, bladeTint: 0.91, strokeWidth: 0.7,
  patchScale: 0.45, patchStrength: 0.10, patchWarmth: 0.035, patchFrequencies: [0.73, 0.87, 0.31],
  // #306 (original #2086, 3ad5cc7): inside the detail map (one 1.6 m tile), soft drier / lusher patches and small tussocks so a
  // lawn in walk view is not an even carpet. `detailPatches`: linear-light multipliers per channel (r, g, b) at a patch core; dry =
  // lighter, warmer straw, lush = darker, greener; `octaves`: seeded value noise lattices that wrap at the tile edge
  // (src/grassdetail.js). The map's linear mean is restored afterwards, so grassMeanColor() / the far ground keep their colour.
  // `tufts`: own seed (the blade sequence is untouched), radius in px (160 px/m), `shade` = alpha of the darker base,
  // `dark`/`light` blade grey levels. All *guess*, by eye in walk view.
  detailPatches: { contrast: 1.5, dry: [0.26, 0.17, 0.02], lush: [0.19, 0.09, 0.22], seed: 2086, octaves: [{ cells: 8, amp: 0.5 }, { cells: 17, amp: 0.5 }] },
  tufts: { seed: 2086, count: 22, radius: [7, 14], blades: [10, 16], dark: [178, 208], light: [228, 252], shade: 0.14, width: 1 },
  // #306 (original #2091, 1c3c899): the shader samples the same map a second time, rotated (`angle`, rad) and scaled (`scale` x
  // tile) with a UV `offset`, and switches between both lookups in soft world-space blobs (`noiseScale` rad/m; `warp`/`freq` shape
  // them; `edge` = soft band of the switch), so the 1.6 m lattice does not run on unbroken at 10–20 m. Same mean colour; all *guess*.
  detailBlend: { angle: 0.61, scale: 1.37, offset: [0.37, 0.71], noiseScale: 0.85, warp: [0.83, 1.3], freq: [1.11, 0.47], edge: 0.35 },
};

export const COURTYARD = {
  // #287 (original #1968): the pergolas' string-light bulbs (spheres of r 0.03, 80 triangles) fade, a pergola at a time, into
  // octahedra (`r`: about the same mean silhouette area, 8 triangles) between `start` and `end` m from the pergola's box, where a
  // bulb is about two pixels (src/lod.js BatchLod; `margin` m of overlap; all *guess*, by eye at 1280 x 800). Desktop only.
  bulbLod: { start: 18, end: 24, margin: 1, r: 0.04 },
  // #259: re-measured on the calibrated situation plan (upstream architectural reference; x = (px − 1805) ×
  // 0.06489 + 11.58, z = (py − 1117) × 0.06489, from Hus L's outline) — walks by their light paving, lawns vs gravel by colour
  // stone-paved walks
  paths: [
    { x0: -44.6, x1: 11.6, z0: 17.8, z1: 19.2 },     // along the row-house patios
    { x0: -44.6, x1: -9.76, z0: 29.7, z1: 31.3 },    // the south walk along Hus B's north side to Hus A's west façade
    { x0: -19.4, x1: -12.8, z0: 31.3, z1: 33.3 },    // … widening into a little square at the edge between Hus B and A
    { x0: -13.2, x1: 11.6, z0: 25.4, z1: 26.8 },     // along Hus A's north side to the stair on the east edge
    { x0: 0.2, x1: 2.2, z0: 26.8, z1: 28.8 },        // to Hus A's entrance
    { x0: 11.6, x1: 13.4, z0: 11.5, z1: 27.25 },     // the ramp along Sankt Lars väg and its landing at the stair (#255; sloped, #256)
    { x0: -15.8, x1: -14.1, z0: 12.7, z1: 19.0 },    // from the portik to the pergola
    { x0: -47.2, x1: -44.6, z0: 7.72, z1: 52.5 },    // between Hus C and the Borggården, to the stair south (#254)
    { x0: -51.4, x1: -47.2, z0: 21.7, z1: 24.6 },    // across to Hus C's entrance (its east façade)
    { x0: -66.2, x1: -47.2, z0: 40.8, z1: 41.8 }, { x0: -66.2, x1: -47.2, z0: 48.7, z1: 49.8 }, { x0: -66.2, x1: -64.6, z0: 40.8, z1: 49.8 }, // round the yard south of Hus C
  ],
  // gravel (stenmjöl): the playground west of the pergola and the strip with the boule court; between them a lawn strip
  // with three trees. Everything else on the box is lawn (the terrain's grass): round the tree squares, east of the pergola,
  // in front of Hus A and Hus B
  gravel: [{ x0: -30.4, x1: -19.9, z0: 19.2, z1: 29.7 }, { x0: -38.0, x1: -32.6, z0: 19.2, z1: 29.7 }],
  // the Borggården's pergola with a dining table (red-brown on the plan) and a second one south of Hus C
  pergolas: [{ x0: -19.3, x1: -13.2, z0: 19.6, z1: 29.4 }, { x0: -63.2, x1: -57.7, z0: 42.1, z1: 48.5 }],
  grill: { x: -20.85, z: 20.27 },               // grillplats beside the pergola (spot: guess); it can be lit (GRILL)
  sandboxes: [{ x0: -25.6, x1: -22.2, z0: 23.9, z1: 27.4 }, { x0: -53.9, x1: -49.6, z0: 44.1, z1: 48.5 }], // lekplats
  boule: { x0: -36.4, x1: -33.2, z0: 20.0, z1: 28.8 }, // boulebana: not marked on the plan; the gravel strip with benches facing it (guess)
  // `rot` = the way the seat faces (0 north, −90 east, 90 west). Where the plan draws them: two by the boule court facing
  // east, one by the sandbox facing it, two on the square by the south walk and two in front of Hus A with their backs to
  // the house (#207), one by the second sandbox. #453: the two in front of Hus A moved along the façade off its north loggias'
  // parapet openings (the plan's places stood right in front of them), between each loggia and the entrance (guess)
  benches: [{ x: -37.3, z: 22.2, rot: -90 }, { x: -37.3, z: 25.4, rot: -90 }, { x: -21.4, z: 26.4, rot: 90 }, { x: -18.0, z: 32.4, rot: 0 },
    { x: -14.4, z: 32.4, rot: 0 }, { x: -3.4, z: 28.1, rot: 0 }, { x: 4.1, z: 28.1, rot: 0 }, { x: -55.5, z: 46.2, rot: -90 }],
  // #438: sitting on every bench and putting things on every table. `bench`: the spots along a free bench (m from its
  // middle; it is 1.6 long); `pitch`: m between the spots along a pergola bench (the table is 0.7 of the pergola long);
  // `grillTable`: the grill's side table west of the kettle (dx from its middle, size, top height: guess)
  sit: { bench: [-0.5, 0, 0.5], pitch: 0.7 },
  // #682: a park bench after the common wooden-slat / black steel kind (every size *guess*, from product photos): `slats`
  // seat slats `slatW` × `slatT` m with `gap` between them, `back` back slats `backW` wide leaning `tilt`° back from
  // upright; the two steel end frames (`frame` m from the middle, a `bar` × `barT` m profile) carry armrests `arm` m up
  bench: { slats: 5, slatW: 0.07, slatT: 0.035, gap: 0.01, back: 3, backW: 0.085, tilt: 15, frame: 0.72, bar: 0.05, barT: 0.014, arm: 0.65 },
  grillTable: { dx: -0.62, w: 0.5, d: 0.45, h: 0.8 },
  beds: [{ x0: -68.9, x1: -67.1, z0: 41.4, z1: 42.6 }, { x0: -68.9, x1: -67.1, z0: 43.5, z1: 44.8 }, { x0: -68.9, x1: -67.1, z0: 45.7, z1: 46.9 },
    { x0: -68.9, x1: -67.1, z0: 47.9, z1: 49.1 }], // odlingslådor
  // shrubs and perennials on the green between Hus A and B (park level; the plan shows lawn on the box)
  plantings: [{ x0: -22.2, x1: -10.2, z0: 34, z1: 56, n: 16 }],
  // #112 (after Peab's courtyard renders; places are guesses): low path bollards that light up at dusk along the
  // patio walk, the south walk and the walk along Hus A, a red wooden playhouse by the sandbox, a bike rack with bikes
  // by the portik walk
  bollards: { h: 0.8, r: 0.07, rows: [{ x0: -42.47, x1: 9.65, z: 17.85, step: 6 }, { x0: -43.5, x1: -21.5, z: 29.75, step: 7 },
    { x0: -12, x1: 10, z: 26.85, step: 6 }] },
  playhouse: { x0: -29.9, x1: -27.8, z0: 23.8, z1: 25.7, h: 1.3, ridge: 1.9, color: 0x9c2f24, trim: 0xf2efe7 },
  // #681 (Peab's brochure p. 16 only promises "en lekplats för barnen"; the situation plan shows the gravel playground, so
  // the equipment, places and sizes are all *guess*): a wooden A-frame swing (beam `len` m along x at height `h`, legs
  // splayed `spread` m to either side, two rubber seats) in the playground's free north-west corner and a little slide
  // (platform `h` m up, a `len` m chute in `color` running east) along its south edge
  swing: { x: -27.9, z: 21.0, len: 2.4, h: 2.1, spread: 0.7 },
  slide: { x: -27.3, z: 28.6, h: 1.0, len: 2.0, color: 0xd9452b },
  bikeRack: { x: -12.16, z0: 13.4, n: 5, gap: 0.7, colors: [0x2f5d8c, 0xc23b32, 0x2e2e30, 0x5e8f4a, 0xe8e4da] },
  trees: [ // tree squares and single trees as drawn (#259)
    [-43.2, 20.5], [-39.6, 20.5], [-43.2, 24.1], [-39.6, 24.1], [-42.4, 27.9], [-39.7, 28.1], // the west lawn
    [-31.4, 21.0], [-31.4, 22.9], [-31.4, 27.8], [-11.4, 21.2], [-11.4, 23.9],                 // lawn strips by the playground / pergola
    [-7.1, 20.3], [-4.0, 20.3], [-7.1, 23.5], [-4.0, 23.5], [4.5, 20.3], [7.8, 20.3], [4.5, 23.5], [7.8, 23.5], // the east squares
    [-18.5, 35.5], [-14.8, 35.5], [-18.5, 38.9], [-14.8, 38.9], [-18.5, 42.2], [-14.8, 42.2], [-18.5, 45.6], [-14.8, 45.6], // the green
    [-18.5, 50.3], [-14.8, 50.3], [-18.5, 53.4], [-14.8, 53.4], [-21.0, 44.4], [-12.0, 45.8],                                // between A and B
    [-49.3, 13.1], [-48.6, 18.2], [-49.2, 27.9], [-49.3, 33.4], [-43.3, 37.6], [-43.3, 44.4],  // by the walk along Hus C
    [-67.9, 38.5], [-63.9, 38.4], [-58.4, 39.2], [-50.3, 39.4], [-48.9, 38.1],                 // south of Hus C
  ],
};

export const HUS_L = {
  before: 2, after: 1, west: 4,     // units east of the core: 2 west of us, 1 east; 4 west of the core
  // #252 (våningsöversikterna, 1:500 with the scale bar): the units share their party walls, `pitch` m between the
  // wall centres (`wall` = half a party wall: ours are 0.2 m in plan.json); the end units are `gableExtra` wider
  // (thicker gables); the core is `w` between the wall centres either side, the portik x from its west wall centre.
  // Hus L 53.3 m gable to gable (exterior.js husLLayout).
  pitch: 5.55, wall: 0.1, gableExtra: 0.38,
  core: {
    w: 8.175, portik: [3.4, 5.1], portikHeight: 3.0,
    // L1101 street openings on våning 2 (#457, DRAWING overview plan p. 48; sill/head ASSUMPTION)
    l1101: [{ x0: 3.67, x1: 4.98, sill: 0.8, head: 2.4 }, { x0: 6.51, x1: 7.31, sill: 0.8, head: 2.4 }],
  }, // stair core
  upperStoreys: VERTICAL.upper.storeys,        // våning 3–4 (plan brochure S2: Hus L = våning 1–4)
  storeyHeight: VERTICAL.upper.floorToFloor,   // våning 3–4 floor-to-floor (assumption, #344), not våning 1–2's
  // walkway over our north bedrooms: z 0 → the upper flats' north outer face (#354). READ on Peab's drawings, not
  // measured on site: the upper flats' entrance floor is 11.13 m deep on bofakta (L1201–L1209, L1205; 1:100, 600 dpi) vs
  // L1007's 12.70 with the courtyard faces flush (#337) → 1.57; the overview plans (docs/peab/kalibrerad/, 1:500, the
  // 0–25 m bar, 0.042356 m/px) agree: våning 3's / 4's north face 1.59 / 1.57 m south of våning 1–2's (1.96 before)
  loftgangDepth: 1.57,
  railHeight: 1.1,
  render: 0xf2efe7,       // white render, våning 3–4
  // the loftgång's details (#111, after Peab's renders; sizes are guesses): a light sheet-metal fascia on the deck edge,
  // a round handrail on the balusters, the upper units' white front doors set back in a recess, a wall lantern
  // beside each door that lights up at dusk (no lights: colour only, like the pergola's bulbs)
  loft: { fascia: 0xd5d8d4, handrailR: 0.022, door: 0xf4f4f1, recess: 0.14, lamp: { dx: 0.25, y: 2.1, w: 0.12, h: 0.22 } },
  pilaster: 0.4,          // brick pilaster width at each unit boundary (render, street side)
  // #433: an outdoor wall light by every street-side front door of våning 1 (L1001–L1008, ours too; the units are not
  // mirrored, so the latch is on each door's east side — plan.json's front-door hinge is at its west jamb): a dark box
  // with a frosted glass front, `dx` m east of the door opening to its centre, centre `y` m up, `w` × `h` × `d` (all
  // guesses). Lit after dusk like the street lamps (`on` / `off` night, `fade` s): the glass glows, an additive `wash`
  // (an upright ellipse w × h, centre `y`) on the brick round it and a `pool` (radii rx along the façade, rz out, its
  // centre `z` in front of the façade, kept short of it) on the ground; no lights (src/groundglow.js)
  doorLamp: { dx: 0.28, y: 1.9, w: 0.12, h: 0.22, d: 0.1, color: 0xffd29a, on: 0.35, off: 0.3, fade: 1.5,
    wash: { w: 2.4, h: 2.6, y: 1.75, peak: 0.26 }, pool: { rx: 2.6, rz: 1.25, z: -1.3, peak: 0.45 } },
  // #1078: Peab's "utvändig belysningsarmatur med integrerat eluttag vid uteplats, balkong eller terrass" (information
  // brochure:698–700) by every courtyard-side patio door (L1001–L1008, ours too) and roof-terrace door (L1201–L1209).
  // Model, side, height and sizes are all *guesses* (no drawing or product named): doorLamp's dark box with a frosted
  // front, centre `y` m over the door's floor, `dx` m east of the door opening (into the gap before the next window; the
  // west side if that would leave the unit's strip), `w` × `h` × `d`; under it a `socket` housing (w × h × d, its top
  // `gap` m under the lamp) with a light hinged cover. Lit with doorLamp (its on / off / fade, colour and peaks): the
  // glass joins the lanterns' glow, its `wash` and `pool` (radii rx along the façade, rz out, centre `z` out from the
  // wall; both halved to fit a terrace's depth) join the door lights' two additive meshes (src/exterior.js patioLamps).
  patioLamp: { dx: 0.28, y: 1.95, w: 0.12, h: 0.2, d: 0.1, socket: { w: 0.09, h: 0.1, d: 0.06, gap: 0.03 },
    wash: { w: 2.0, h: 2.3, y: 1.8 }, pool: { rx: 2.2, rz: 1.4, z: 1.45 } },
  // #451: the portik's floor is paved like the courtyard walks (patio.js pavingTexture, no snow under the roof) and it
  // has round, flat opal ceiling lamps (guess: `r` m, at `z` along the passage, clear of the stairwell door's z 8.5…9.4),
  // lit with the front-door lights (doorLamp's on / off / fade): the discs glow, a pool on the paving and a wash on both
  // brick walls (and the ceiling) per lamp join doorLamp's two additive meshes (no lights)
  portikLamp: { z: [2.0, 6.35, 10.7], r: 0.17, lit: 0xfff1dc, off: 0xd9d8d3,
    wash: { w: 2.0, h: 2.2, y: 1.9 }, pool: { ra: 1.7, rb: 0.95 } },
  // #337, the courtyard side of våning 3–4 (bofakta L1202–L1208 / L1205, 1:100 with the 0–5 m bar; x = metres from the
  // unit's west outer face, sill/head over that storey's floor): våning 3 is brick, flush with ours; våning 4 stands
  // `setback` behind it (its courtyard wall 9.21 m from the north wall vs våning 3's 11.11 m) with a roof terrace in
  // front (10–12 m² = ~2.0 m deep to the railing), skärmväggar h 1.8 between the units (bofakta). Heads 2.3 m,
  // `parapet`, `rail` (over the deck), `deck` and the core's `rise` are assumptions; the set-back wall is white render
  // (the illustration upstream architectural reference, not measured)
  // #350, the terraces per flat (exterior.js `husLTerraces`: a polygon + its flat id each; tools/terracetest.html checks
  // the areas). Heights over våning 4's structural floor y3: the deck's finished top `deck`, the parapet `parapet`; the
  // railing's top is `rail` over the FINISHED DECK (not parapet + rail). parapet, deck and rail are assumptions; the
  // terrace door's threshold sits on the deck. `screen` 1.8 = "Skärmvägg h= 1,8 m" drawn on each terrace's bofakta sheet
  // (L1201–L1209, L1205), on the boundaries between two terraces only (not at the gables, not at L1205's loft).
  // `areas` (m², the plan brochure pp. 34–37 / 44 and bofakta; S2): the std group 11, L1201 and L1209 12 (wider: the
  // gable), L1204 10 (its east end is the loft's wall, `core.loft.west`), L1205 10. On the sheets each terrace reaches
  // 1.99 m from the set-back wall to its drawn outer line (here: `setback` 1.9 to the parapet's outer face, the walls'
  // measured faces 11.13 − 9.25 m) and runs between the screens' centre lines / the gable / the loft's wall — so the
  // model's areas come out 0–6 % under the brochure's rounded figures; the outlines' exact edges are not dimensioned
  court: {
    setback: 1.9, parapet: 0.3, rail: 1.1, deck: 0.06, screen: 1.8,
    areas: { std: 11, L1201: 12, L1204: 10, L1205: 10, L1209: 12 },
    lower: [{ x0: 0.86, x1: 2.04, sill: 0.8, head: 2.3 }, { x0: 3.05, x1: 4.63, sill: 0.6, head: 2.3 }], // våning 3 (BH 0.8 / 0.6)
    upper: [{ x0: 0.66, x1: 1.64, sill: 1.2, head: 2.3 }, { x0: 3.05, x1: 4.03, sill: 0, head: 2.3 }],  // våning 4: window BH 1.2, terrace door
    // L1205 over the core (x from the core's west outer face): its west part, "Loft ovan hisstopp", is the brick section
    // breaking the terrace row (info brochure p. 16, upstream architectural reference: the principle only, no measures); the
    // terrace east of it. Våning 3 there: L1205's 6.55 m wide lower floor at the core's east end (BH 0.8 / 0.6, x from its
    // west face). #349: the loft's five measures, each on its own (bofakta-l1205.pdf 1:100, read at 600 dpi):
    core: {
      loft: {
        w: 3.0,      // SOURCED: the loft's east wall's outer face 3.00 m from the upper floor's west outer face
        west: 0.26,  // SOURCED (#350, bofakta-l1204.pdf): the loft's west wall bounds L1204's terrace 0.44 m thick, its
                     // face 0.26 m west of the core's west outer face (L1205's own sheet only draws the 0.2 m party wall)
        face: 0,     // SOURCED: m behind våning 3's courtyard face — 0 = flush (its wall's face 11.12 m from the north
                     // face, våning 3's 11.13 m)
        back: 1.5,   // GUESS: m of the raised part north of the set-back line. Not drawn: the plan only shows the loft
                     // room's north wall 1.18 m north of it (RH 1.56 m there), which says nothing of the roof above
        rise: 0.9,   // GUESS: its roof over the main roof. No section or façade; not derived from the loft's RH or BH
        win: { x0: 0.62, x1: 2.0, sill: 0.15, head: 2.3 }, // x0/x1 and BH 0.15 SOURCED; the head is a GUESS
      },
      upper: [{ x0: 3.29, x1: 4.26, sill: 1.2, head: 2.3 }, { x0: 5.67, x1: 6.65, sill: 0, head: 2.3 }],
      lowerW: 6.55, lower: [{ x0: 1.68, x1: 2.85, sill: 0.8, head: 2.3 }, { x0: 3.86, x1: 5.44, sill: 0.6, head: 2.3 }] },
    lit: 0.45, // share of the upper units' courtyard windows lit at night (window light, not measured)
  },
  // #347, the street (loftgång) side of the upper units L1201–L1209: their own openings, not L1007's. Measured on the
  // bofakta sheets (docs/peab/bostader/, 1:100, "1 cm = 1 meter (A4)"; 600 dpi, 236.2 px/m): x = metres from the flat's
  // west outer face as drawn (L1201: from its east outer face − 5.75, its gable is thicker; the same as `std` then),
  // `floor` = the FLAT's own floor (0 = its entrance floor on building storey `storey`, 1 = its upper floor on the
  // next storey) — not the building's storey number. `sill` = the sheet's BH. Heads are not on the sheets: `head` and
  // `doorHead` are guesses (as `court`'s 2.3). Types per flat: `types` (default `std`).
  street: {
    storey: 3, head: 2.3, doorHead: 2.3,
    std: [ // L1202/03/06/07/08 (bofakta-l1202-…-l1208.pdf), also L1201 (bofakta-l1201.pdf, same from its east face) and L1204
      { floor: 0, door: true, x0: 0.87, x1: 1.74 }, { floor: 0, x0: 3.07, x1: 4.64, sill: 0.7 },  // entrance, kitchen
      { floor: 1, x0: 0.81, x1: 2.38, sill: 0.7 }, { floor: 1, x0: 3.35, x1: 4.53, sill: 0.7 }], // Sovrum 1, Sovrum 2
    L1209: [ // bofakta-l1209.pdf: the entrance floor's door and window sit 0.23 m further east than std's
      { floor: 0, door: true, x0: 1.10, x1: 1.98 }, { floor: 0, x0: 3.30, x1: 4.87, sill: 0.7 },
      { floor: 1, x0: 0.81, x1: 2.38, sill: 0.7 }, { floor: 1, x0: 3.35, x1: 4.53, sill: 0.7 }], // the second one a "ljudruta"
    // L1205 over the core (bofakta-l1205.pdf): its entrance floor is a 5.75 m wide north part at the core's east end
    // (x from the core's EAST outer face − 5.75, as drawn), entered from the stair core through its west wall (not seen
    // from the street); the rest of våning 3 there is the stair core (render, no openings: no drawing). Its upper floor
    // spans the core (x from the core's west outer face, like `court.core.upper`)
    L1205: [{ floor: 0, x0: 1.03, x1: 2.20, sill: 0.8, east: true }, { floor: 0, x0: 2.96, x1: 4.54, sill: 0.7, east: true },
      { floor: 1, x0: 1.02, x1: 2.20, sill: 0.7 }, { floor: 1, x0: 3.44, x1: 5.01, sill: 0.7 }, { floor: 1, x0: 5.98, x1: 7.15, sill: 0.7 }],
  },
  // spiral stairs in brick drums at both ends (våning 1/3 plans): centre, radius
  // (#42: the east one, L1008's escape stair, stands right against the house, per the user; #172: so does
  // the west one, against the west gable — `gable: 'west'` = its x is worked out in exterior.js, gable − r)
  // `door` / `gap`: the plan angle (deg from +x towards +z) and width (deg) of the drum's open doorway above the
  // loftgång / the east landing (#444; as the drum walls' opening in roofs.js' walk data, exterior.js)
  towers: [{ gable: 'west', z: 1.5, r: 1.6, door: -25, gap: 55 }, { x: 10.0, z: -2.0, r: 1.6, door: 90, gap: 96 }], // centres per våning 1 (#252)
  // the spiral stair inside each drum (#444, visual only, not walkable): *guess* — there is no stair drawing. A steel
  // column, wedge treads `turn`° each (~`rise` m, evened out to the loftgång's floor) round it up to a top landing
  // (`landing`° of the circle round `door`, a `slab` thick) with a guard on its open edge, a handrail `wall` m in
  // from the drum along its wall, a floor at the bottom. Painted like the loftgång railing. `overlap` < 0: open gaps
  // between the treads, so the turn below shows through and it reads as a stair from above.
  spiral: { column: 0.075, rise: 0.185, turn: 30, tread: 0.05, overlap: -6, wall: 0.04, landing: 110, slab: 0.2,
    handrail: { h: 0.9, r: 0.022 } },
  // L1008 (the east end unit, our neighbour on the left seen from the street) is not a copy of ours
  // (#42, plan p. 43): no window beside the front door (its kitchen window is on the gable), and
  // upstairs no window where the escape stair stands. Façade openings whose centre x (unit
  // coordinates) lies in these ranges are left out on its north façade.
  endUnitNorthHidden: [[3.0, 4.7]],
  // #351, every gable opening tagged with its gable, the BUILDING storey (1–4) and the flat (its type): z = plan z (m from
  // the north face of våning 1–2), sill = the sheet's BH over that storey's floor. Read on the bofakta sheets (1:100,
  // 600 dpi, docs/peab/bostader/): L1008 bofakta-l1008.pdf, L1001 bofakta-l1001.pdf, L1209 bofakta-l1209.pdf (its z from
  // its courtyard face, flush with våning 1–3's at D: the sheet's 11.12 m deep entrance floor — it lands right over
  // L1008's). L1201 (bofakta-l1201.pdf) and L1008 / L1001 / L1201 / L1209's upper floors have NO gable openings. Heads
  // are not on the sheets: guesses. No flat in Hus L is mirrored (all four end sheets: the entrance at the west end of
  // the street side, the stair at the east, like L1007), so `gable` is simply the side the flat ends on.
  gableWindows: [
    { gable: 'east', storey: 1, flat: 'L1008', z0: 2.71, z1: 4.47, sill: 0.7, head: 2.6 },  // Kök/matplats
    { gable: 'east', storey: 1, flat: 'L1008', z0: 8.27, z1: 10.03, sill: 0.7, head: 2.6 }, // Vardagsrum
    { gable: 'east', storey: 2, flat: 'L1008', z0: 2.71, z1: 4.47, sill: 0.6, head: 2.25 }, // Sovrum 1 ("Ljudruta")
    { gable: 'west', storey: 1, flat: 'L1001', z0: 8.03, z1: 9.79, sill: 0.8, head: 2.6 },  // Vardagsrum
    { gable: 'east', storey: 3, flat: 'L1209', z0: 2.69, z1: 4.45, sill: 0.7, head: 2.3 },  // Kök/matplats
    { gable: 'east', storey: 3, flat: 'L1209', z0: 8.24, z1: 10.0, sill: 0.7, head: 2.3 },  // Vardagsrum
  ],
  // solar panel fields on the roof (situation plan): x ranges × rows of z ranges
  solar: { x: [[-39.96, -25.77], [-24.13, -6.37], [-4.83, 9.56]], z: [[3.5, 4.5], [5.4, 6.4], [7.4, 8.4], [9.4, 10.4]],
    // Peab's renders show the panels tilted slightly up towards the sun. Tilt about the panel's long (x) axis,
    // the north (-z) edge raised so the face looks south; all three values are assumptions (*guess*): no source measures them.
    tilt: 10,          // degrees above horizontal (*guess*)
    thickness: 0.05,   // panel slab thickness, m (*guess*; was a 0.07 flat box)
    lift: 0.04,        // lowest edge (south) above the roof capping, m (*guess*: mounting rail)
  },
};

export const SEASON = {
  snowMonths: [12, 1, 2],
  // month → [hue, sat, light, leaves]   (spring light yellow-green, summer deep green, autumn mixed)
  // #224, original #1804 (*guess*, by eye against the Google 3D set): May–September darker and bluer (summer hue 0.27–0.29 → 0.33–0.34, light 0.27–0.30 → 0.16–0.18;
  // September 0.2 / 0.32 read as autumn yellow-green). Spring, autumn and winter months are unchanged.
  trees: {
    1: [0.08, 0.2, 0.22, 0], 2: [0.08, 0.2, 0.22, 0], 3: [0.22, 0.45, 0.42, 0.45], 4: [0.24, 0.55, 0.45, 0.85],
    5: [0.28, 0.45, 0.22, 1], 6: [0.33, 0.36, 0.12, 1], 7: [0.34, 0.34, 0.1, 1], 8: [0.33, 0.33, 0.11, 1],
    9: [0.3, 0.35, 0.12, 1], 10: [0.09, 0.65, 0.38, 0.95], 11: [0.06, 0.45, 0.3, 0.45], 12: [0.08, 0.2, 0.22, 0],
  },
  blossomMonths: [4, 5], // some trees flower white/pink
  snow: { ground: 0xeef3f7, roof: 0xf4f7fa, hedge: 0xdfe8ec, paving: 0xe6ebee },
};

export const FOLIAGE = {
  atlas: 512, atlasPhone: 256,
  cards: { tree: [20, 18], shrub: [14, 10], far: [8, 5] }, coreDetail: { tree: 0, shrub: 0, far: 0 }, coreHoles: 220,
  // #193 (upstream #1723, 212dd610): a far lobe has only 8 (phone 5) cards, so its opaque 20-triangle core read as a solid faceted block
  // in the crown from the south street; the far core is smaller and its few cards larger (same triangles per lobe; *guess*, by eye)
  coreScale: { tree: 1, shrub: 1, far: 0.62 }, cardScale: { tree: 1, shrub: 1, far: 1.4 },
  core: 0.42, lump: 0.18, coreJitter: 0.45, coreShade: 0.95, shell: [0.45, 0.85], size: 0.72, tilt: 0.6, jitter: 0.35,
  ao: 0.45, bright: 1.22, leafLight: [0.62, 1.0], coreGround: 0.45, alphaTest: 0.4,
  // trunk: `sides` / `farSides` of the near / far stem; since #327 (original #2131) its radii and branch orders live in TREE_FORM.branch
  trunk: { sides: 5, farSides: 4, color: 0x8a735f, birchColor: 0xf2efe8 },
  bark: 64,
  // upstream #1083: a crown standing near an Å-hus (SITE.blocks) is narrowed so its leaf cards stay `wallClearance` m outside
  // the façade instead of poking through the brick and windows (a pruned crown; *guess*, by eye — no measurement)
  wallClearance: 0.2,
  // #56 (upstream #1246): the site's tree batches (trunks, birches, crowns) are split into square cells of this side (m, *guess*: ~5 cells
  // across the site, so a view drops the cells behind it while a cell stays big enough to keep draw calls modest), each its
  // own InstancedMesh with its own bounding sphere, so frustum culling skips whole groups of trees instead of drawing all ~1500
  // crowns and ~1200 trunks from every spot.
  cell: 130,
  // Public #284 (original #1958): distance LOD of the site's trees with a dithered crossfade (src/lod.js). Between `start` and
  // `end` m (to the instance centre) a tree is drawn at both levels, a Bayer-dither pattern fading the full one out and the far
  // one in; before `start` only the full tree, after `end` only the far one (the 36-triangle 'far' lobe, a 14-triangle trunk).
  // Narrow on purpose (both levels are drawn inside it). *guess*, by eye: 50 m is about where a lobe's cards stop reading as
  // single cards; phones switch earlier. `margin`/`step`: instances join a level's buffer `margin` m before the shader needs
  // them and the packing is redone when the camera moved `step` m (margin > step).
  lod: { start: 46, end: 54, startPhone: 30, endPhone: 38, margin: 2, step: 1, trunkTint: 0.72 },
  // #331 (original #2133): a leaf card seen almost edge-on squeezes its leaves into long streaks (texture filtering does not
  // cause it: the streaks stay with anisotropy 16 and without mipmaps). The leaf shader fades a card out by |cos| of the angle
  // between the view ray and the card's own plane normal: gone below `cos[0]`, whole above `cos[1]` (the leaves erode from
  // their edges in between, as alphaTest cuts the faded alpha). Only up close: full effect within `near[0]` m, none beyond
  // `near[1]` (at most the phone LOD start), so far crowns keep their density. The opaque core is never faded. *guess*, by eye.
  graze: { cos: [0.1, 0.34], near: [18, 30] },
};

// #327 (original #2131): TREE_FORM — species-specific crowns, branch orders and per-tree variation of the site's trees (src/treeform.js,
// surroundings.js trees()). Everything is a visual *guess* by eye from ordinary Skåne park/street trees (Norway maple broad
// and round, small-leaved lime domed, pedunculate oak irregular and open, silver birch narrow and drooping), not a survey:
// the species of a mapped tree is a deterministic draw from its position (`mix` per site kind), not a known fact.
// `kinds`: each site kind's crown envelope in units of the tree's scale s (the pre-#2131 single crown): `h` stem height,
// `yc` crown centre above the stem top, `R` / `V` the crown's lobe-scale half width / half height, `w` the trunk instance width,
// `lobe` a lobe size factor (the river park's big trees keep their closed canopy, #1804).
// Species lobes are in units of that envelope ([dx, dy, dz, sx, sy, sz]: x/z by R, y by V): `centre`, an optional `top`,
// a `ring` of side lobes (`n`; `dist`, `y`, `size` ranges; `flat` sy/sx; `spread` 0 = even angles … 1 = irregular), and
// `droop` lobes hanging low round a birch; `phone` = [small kinds, big kind] lobe cap on phones (lowMemory).
// `width` / `height` scale the envelope per species; `lean` the trunk's maximum lean (rad), the crown following it and
// pushed `skew` x R further that way (light-seeking, asymmetric); `tilt` the lobes' random tilt (rad).
// `jitter`: per-tree spreads (± fractions) of height, width, lobe size and lobe offset. `branch`: the shared trunk geometry
// per bark kind (foliage.js trunkGeometry: one geometry per batch, so no new draws): main limbs (`main`, starting from
// `from` up the stem, `reach` radial in trunk-width units, `rise` in stem heights), `second` limbs per main (one on phones),
// `third` twigs per second limb (desktop only), `droop` (birch) how far the finer orders hang down; `leader` its top (stem heights);
// `aspect` the kind's usual stem height : trunk width, so a sideways limb's cross-section is round in the world, not a tall slab.
export const TREE_FORM = {
  seed: 2131,
  mix: { tree: { maple: 0.45, lime: 0.3, oak: 0.25 }, big: { oak: 0.4, lime: 0.3, maple: 0.3 }, young: { youngMaple: 1 }, birch: { birch: 1 } },
  kinds: {
    tree: { h: 3.2, yc: 1.6, R: 2.4, V: 2.6, w: 1 },
    young: { h: 2.6, yc: 1.7, R: 1.3, V: 2.1, w: 0.6 },
    birch: { h: 4.4, yc: 1.2, R: 1.4, V: 2.6, w: 0.55 },
    big: { h: 4.6, yc: 2.5, R: 4.6, V: 2.9, w: 2.0, lobe: 1.15 },
  },
  jitter: { height: 0.12, width: 0.1, lobe: 0.14, offset: 0.12 },
  species: {
    maple: { width: 1.06, height: 0.97, lean: 0.035, skew: 0.05, tilt: 0.14, phone: [2, 3],
      centre: [0, 0.06, 0, 0.62, 0.66, 0.62], ring: { n: 4, dist: [0.36, 0.46], y: [-0.24, -0.02], size: [0.42, 0.52], flat: 0.9, spread: 0.35 } },
    lime: { width: 0.9, height: 1.08, lean: 0.025, skew: 0.03, tilt: 0.1, phone: [2, 3],
      centre: [0, -0.08, 0, 0.6, 0.62, 0.6], top: [0, 0.5, 0, 0.4, 0.46, 0.4], ring: { n: 3, dist: [0.3, 0.4], y: [-0.42, -0.26], size: [0.4, 0.48], flat: 1, spread: 0.3 } },
    oak: { width: 1.04, height: 0.9, lean: 0.09, skew: 0.1, tilt: 0.3, phone: [2, 4],
      centre: [0, 0, 0, 0.46, 0.48, 0.46], ring: { n: 5, dist: [0.3, 0.54], y: [-0.4, 0.3], size: [0.32, 0.46], flat: 0.78, spread: 0.95 } },
    birch: { width: 0.9, height: 1.04, lean: 0.07, skew: 0.06, tilt: 0.12, phone: [2, 3],
      centre: [0, 0.12, 0, 0.6, 0.72, 0.6], top: [0, 0.64, 0, 0.3, 0.38, 0.3], droop: { n: 3, dist: [0.5, 0.62], y: [-0.64, -0.5], size: [0.3, 0.5] } },
    youngMaple: { width: 1, height: 1, lean: 0.03, skew: 0.04, tilt: 0.1, phone: [1, 1],
      centre: [0, 0, 0, 0.82, 0.92, 0.82], ring: { n: 1, dist: [0.25, 0.35], y: [0.08, 0.24], size: [0.5, 0.6], flat: 1, spread: 1 } },
  },
  branch: {
    bark: { base: 0.16, top: 0.085, aspect: 2.6, leader: 1.4, main: 5, from: 0.5, reach: [0.8, 1.25], rise: [0.32, 0.6], second: 2, third: 1, droop: 0 },
    birch: { base: 0.16, top: 0.085, aspect: 7, leader: 1.8, main: 5, from: 0.45, reach: [0.8, 1.1], rise: [0.35, 0.55], second: 2, third: 1, droop: 0.32 },
  },
  // triangle budgets the helper test holds the shared trunk geometries to (desktop, phone) and the far trunk (#1958: 14)
  budget: { trunk: [190, 70], farTrunk: [32, 14], lobes: 6 },
};

// #302: BARK_SURFACE — shallow near-trunk shading only; all values visual guesses.
// Same64×128 UV/repeat as the untouched colour texture. Height spans remain sub-mm to ~1mm;
// birch lenticels affect roughness only. Far LOD deliberately keeps no maps.
export const BARK_SURFACE = {
  bark: { bump: .004, groove: .28, grain: .02, bend: .30, roughness: [.90, .99], tone: .006 },
  birch: { bump: .0015, wave: .035, fine: .014, roughness: [.84, .93], tone: .018, mark: .055 },
};

export const FENCE_HEIGHT = 1.8;
// #214 (original #1786): how the patio / roof-terrace screen walls (skärmväggar) look: greige-olive vertical boards in a light cream frame
// instead of a flat plane; boards, colours and post width are read by eye from Peab's courtyard render (*guess*). The thickness stays the drawn
// 5 cm (patio, plan.json site.fences) / 6 cm (terraces), so collision, furniture clearances and occluders are unchanged; posts are as thick as the wall.
// One shared canvas texture, UVs u in metres along the wall, v over the wall's height (src/screenwall.js): no extra material or draw call.
export const SCREEN_WALL = {
  board: 0.09, boards: 8, // m per board, boards per texture repeat
  color: [158, 151, 118], vary: 0.06, groove: [98, 92, 72], // boards (sRGB), ±vary brightness per board, the gaps between them
  frame: [214, 207, 182], rail: 0.06, post: 0.07, // the cream top rail (m from the top) and the end posts (m along the wall)
};

// #297 (original #2075): painted-wood visual assumptions; shallow normal relief, never vertex displacement.
export const SCREEN_WALL_SURFACE = {
  depth: .0007, jointHeight: .15, edgePixels: 1.25,
  faceRoughness: .85, grooveRoughness: .96, frameRoughness: .85, grainRoughness: .006,
  grainBend: .8, grainAlpha: .032, grainWidth: .65,
};

export const CABINET_FIXES = [
  { level: 0, label: 'EL', z1: 0.465 + 0.4 },
];

export const CABINET_HEIGHT = {
  EL: 2.1, G: 2.1, L: 2.1, 'U/M': 2.1, K: 2.1, F: 2.1,
  TT: 0.85, TM: 0.85, DM: 0.9,
  A: 2.1, LH: 1.9, // L1201 (#573): the ventilation unit's cupboard, linen shelving (heights *guess*)
};

export const WARDROBE = {
  carcass: 0.02, plinth: 0.08, panel: 0.02, firstTrack: 0.015, trackSpacing: 0.025,
  overlap: 0.04, edgeGap: 0.002, sealWidth: 0.008, sealGap: 0.001, railLip: 0.012,
};

export const BASE_CABINET = 0.9;

export const TOILET = {
width: 0.355,
depth: 0.65,
seatHeight: 0.42,
tankHeight: 0.84,
tankDepth: 0.17,
bowl: {
    profile: [[0.015, 1.03, 0], [-0.012, 0.99, 0], [-0.04, 0.93, -0.005], [-0.08, 0.8, -0.015], [-0.12, 0.62, -0.03],
      [-0.15, 0.49, -0.045], [-0.19, 0.35, -0.06], [-0.23, 0.23, -0.07], [-0.26, 0.12, -0.075], [-0.275, 0, -0.075]],
    waterDy: -0.115, water: 0x3fa7d6,
  }
};

export const SHELF_HEIGHT = 2.0;

export const KLK = {
level: 1,
x0: 3.90,
x1: 5.55,
z0: 4.28,
z1: 5.48,
side: 1,
shelf: { y: 1.95, d: 0.30, t: 0.022 },
rail: { y: 1.78, out: 0.28, z0: 4.32, z1: 5.22, r: 0.0125 },
standards: { side: [4.45, 5.10], back: [4.02, 4.98], y0: 0.95, y1: 2.25, w: 0.026, d: 0.014 }
};

export const CLEANING = {
shelf: { x0: 3.87, x1: 4.63, z: 5.704, d: 0.30, t: 0.02, ys: [0.72, 1.12, 1.52, 1.92], standards: [3.95, 4.50], solid: [4.10, 0.2] },
rail: { x: 5.551, z0: 5.80, z1: 6.32, y: 1.30 }
};

export const OUTDOOR = { x0: -78.5, x1: 27.5, z0: -14, z1: 64 };

// Upstream #1236, downstream #60: the visitor may walk well beyond the block, down to Höje å (over the two bridges), among the
// school buildings to the clock tower and out to the mapped edge of the surroundings. `WALK` is the outer edge of that area
// (world.js: the perimeter wall, also at every height for the roofs); OUTDOOR stays the home block. Bounds are a choice (*guess*).
// `cell` m: bucket edge for the far collision (src/farwalk.js). `wade` m: how far from the water's edge the shallow bank already
// stops the visitor (the bed is at SITE.bridges.bedY). `rescue` m: where a visitor who still ends up in the river is put back,
// from the water's edge (*guess*). `maxSlope` rise/run: steeper ground holds the visitor back (the banks stay under it).
// `trunk`: half-width of a tree trunk's collision diamond by kind (*guess*, the drawn trunks are thinner than a body).
// #125: render separation above the civil terrain, visual guesses; no fabricated surveyed height.
export const ROADSIDE_PARKING = { asphaltLift: .025, paintAbove: .003 };
// #1278 (original; #67 here): the east campus' OSM parking polygons (SITE.east.access entries with a `capacity`) get marked stalls and an edge strip,
// laid out by src/parkinglayout.js along the OSM service ways that run inside a polygon, on both sides, square to the aisle. Every number is a *guess*
// (a typical Swedish car park: stalls 2.5 x 5.0 m); the stall count is whatever fits, not the polygon's guessed `capacity`. No parked cars downstream.
export const PARKING_LOT = {
  bayW: 2.5, bayD: 5.0,    // m: a stall along the aisle x across it (*guess*)
  edgeClear: 0.3,          // m: stalls keep this far inside the polygon's edge and out of any other road (*guess*)
  lineW: 0.1, lineColor: 0xeeeeea,  // marked stall lines (*guess*)
  kerbW: 0.3, kerbColor: 0xb0aba2,  // flat concrete edge strip along the polygon, left out across road mouths and at buildings (*guess*)
  mesh: 100,               // m: longest triangle edge of the asphalt before it is cut along the terrain mesh's own grid lines and diagonals (#1309, sitebackdrop.js cutAtTerrain), which is what makes it follow the sloping ground behind HepCat (z -19 to 17 falls 1.7 m) without gaps; the cuts keep the triangle count low (was 3.0 m sampled only at corners)
  lift: { asphalt: 0.02, kerb: 0.035, line: 0.045 }, // m over the terrain: under the roads' own 0.025 so the aisles stay on top, lines/edge over both
};
// #68 (original #1294): every mapped building inside WALK has a walkable roof (src/buildingroofs.js), made from the backdrop's own records: the drawn roof's
// height where the builder gives it (`roofY`), else flat at the eave + `flatLift` (*guess*). `wallStep` m: spacing of the samples that set a wall's
// height along a gable end (*guess*); `wallLift` m: the wall's top over the roof line; `depth` m: the walls reach this far under y 0.
export const BUILDING_ROOFS = { flatLift: 0.05, wallStep: 4, wallLift: 0.05, depth: 10 };
// #1305: the terrain outside the built block follows data/elevation.json's bare-earth grid (src/elevation.js). The weight is 0 inside
// `protect` (a rectangle round Hus A/B/C/L, the courtyard, the garage box and Karpvägen / Sankt Lars väg's designed profiles: today's
// levels, y 0 = courtyard), rises smoothly to 1 over `ramp` m, drops to 0 again within `river` [clear, ramp] m of Höje å (#1285's
// valley depth is kept: the DSM mixes water and bank in a 30 m cell) and over `edge` m towards the mesh's x edges and its south edge
// (the flat -3.01 planes beyond). All *guess* tunables; roads, paths, tree feet and the backdrop buildings sample the terrain themselves.
/** #1311: where the terrain mesh gets coarser (triangle budget, perfcount big hall): columns outside x colWest..colEast are 12 m instead of 4 m (the river
 * corridor reaches x ~204 + its refine radius 28, so the east stays fine to colEast), rows further than rowNear north of `terrainNorth` are 10 m instead of 5 m. *guess* */
// Public #105: preserve old rows; added8m southern rows sample the10m GLO grid (display guess).
// #1382: LM ground controls from the same77-point export, relative to14.36RH2000.
// These do NOT measure a bridge deck. Preserve deckY=-3 as an explicit guess;147..152 is the historical bank blend (approach corrected in #301).
// Flat half-width4m, outer feather15m and the extension to the plateau are interpolation guesses.
export const SOUTH_BANK = { start:147, full:152, flat:4, feather:15, extensionWidth:6, extensionFeather:6, extensionEnd:248, plateauControl:[-20,262], fade:[262,286],
 road:[[23.3,145.8,-1.02],[23.6,152,-0.34],[23.8,160,-0.3],[24.3,168,-0.18],[24.9,176,-0.06],[25.6,184,0.02],[26.5,188.7,0.15],[27.8,193.5,0.29],[28.4,203.9,0.54],[28.3,208.8,0.6],[27.7,213.6,0.66]],
 cross:[[150,23.6,[[-30.0,-4.3],[-20.0,-4.33],[-12.0,-2.27],[-8.0,-0.55],[-5.0,-0.17],[5.0,-0.29],[8.0,-1.03],[12.0,-3.4],[20.0,-3.7],[30.0,-3.7]]],[165,24,[[-30,-4.18],[-20,-4.11],[-12,-2.26],[-8,-0.41],[-5,-0.2],[5,-0.24],[8,-0.24],[12,-2.24],[20,-3.17],[30,-3.23]]],[180,25.4,[[-30.0,-4.3],[-20.0,-3.97],[-12.0,-1.74],[-8.0,0.07],[-5.0,-0.02],[5.0,0.09],[8.0,0.01],[12.0,0.03],[20.0,-2.47],[30.0,-2.39]]],[195,27.8,[[-30.0,-3.39],[-20.0,-2.88],[-12.0,-0.2],[-8.0,0.47],[-5.0,0.42],[5.0,0.27],[8.0,0.22],[12.0,0.38],[20.0,0.41],[30.0,-0.44]]],[210,28.4,[[-30.0,-2.34],[-20.0,-1.23],[-12.0,0.68],[-8.0,0.72],[-5.0,0.57],[5.0,0.58],[8.0,0.61],[12.0,0.64],[20.0,0.62],[30.0,0.83]]]] };

// #301: local southern bridge approach. All grading dimensions are guesses, not surveyed road levels.
// Keep the raw LM ground controls above: they do not measure the deck or the road's approach surface.
export const SOUTH_BRIDGE_APPROACH = { start:147, end:203.9, flat:8, reach:18 };

export const TERRAIN_FAR = {
  colWest: -150, colEast: 235, rowNear: 60, southRow: 8,
  renderSplit: { x: 0, z: 60 } // #121: complete-cell desktop submission only; unchanged heights/grid (upstream #1462).
};
// Public #105: blend only beyond225..240; freeze the original46-row sampler/pads north of the fade.
// Public #106: LM ground points via kart-api (CC BY 4.0), archived77-point export.
// RH2000 minus14.36m is a model reference, never a surveyed apartment floor or river depth.
// Radius35m, north fade225..240m and apron/anchor distances are interpolation guesses.
export const SOUTH_PLATEAU = { radius: 35, fade: [225, 240], points: [[-150,255,-3.52],[-130,240,-3.51],[-170,272,-3.57],[-125,275,-2.54],[-40,286,1.83],[30,272,1.94],[10,248,1.26],[-20,262,1.58],[-90,265,-1.0],[-70,275,1.15]] };
export const ELEVATION = { protect: { x0: -86, x1: 46, z0: -36, z1: 72 }, ramp: 30, river: [32, 30], edge: 30,
  pad: 10, padRamp: 8, padMin: 0.4, southFade: SOUTH_PLATEAU.fade, legacyGridRows: 46, southAnchor: 3, southApron: 4 }; // #1306: far buildings stand on a level pad (the ground's mean under them) that grades back over `pad` m, unless the ground under the footprint varies by less than `padMin` m (*guess*)
// #191 (upstream #1714): z1 452 (was 250) takes in Sankt Lars väg 42-47 with 44's courtyard and 54; the terrain ends at SITE.backgroundGround.z1 460, so the edge stays 8 m away (*guess*)
// #232: 25 m more neutral walking space in the west, still 65 m inside the drawn terrain (guess).
export const WALK = { x0: -285, x1: 320, z0: -200, z1: 452, cell: 40, wade: 2, rescue: 3, maxSlope: 1.2,
  trunk: { big: 0.45, tree: 0.3, birch: 0.2, young: 0.15 } };

export const GARAGE = {
  floor: -3,          // = SITE.terrain.park: the drive is level with the door (#346)
  parkDoorMaterial: { color: 0x7d858b, roughness: .7 }, // *guess*: existing steel colour, daylight-lit park leaves (#729)
  // A/B exterior glazing requested; rail/pane sizes and tint are visual guesses (#43).
  parkDoorGlass: { stile: .12, rail: .08, bottom: .16, thickness: .012, color: 0x9fb4bf, opacity: .35, roughness: .05, metalness: .3 },
  floorLift: .003, // existing visible floor offset, *guess*: shared by the park thresholds (#729)
  doorClearance: .25, // #523: assumed extra side clearance at actual basement doorways
  doorHead: 2.1, // ASSUMPTION: existing basement lintel height; shared with the A/B brick openings.
  // #977: Basement & garage door details and hardware (steel doors and storage cages).
  // Dimensions and offsets are visual assumptions (*guess*) based on Swedish standard commercial/basement
  // steel doors (Daloc / Robust) and wire mesh storage partitions (Troax).
  doorDetails: {
    frameWidth: 0.045,       // *guess*: steel frame casing width lining doorway opening
    frameCasingProud: 0.012, // *guess*: frame architrave casing proud of wall face
    thresholdHeight: 0.018,  // *guess*: low steel threshold height at floor
    leafThickness: 0.05,     // steel door leaf thickness (Daloc S30/S33)
    handleHeight: 1.05,      // standard Swedish door handle height
    handleBackset: 0.08,     // distance from strike edge to handle center
    escutcheon: [0.055, 0.22, 0.006], // [width, height, projection] satin steel backplate
    cylinder: [0.03, 0.012],         // [diameter, projection] lock cylinder / thumb turn housing
    lever: [0.125, 0.018, 0.018],    // [length, height, depth] L-shaped lever handle
    leverNeck: 0.035,                 // projection of handle neck from plate
    hinges: { count: 3, height: 0.09, positions: [0.25, 1.05, 1.85] },
    colors: {
      leaf: 0x7d858b,
      frame: 0x54585c,
      plate: 0xc8ccd0,
      lever: 0xdde0e4,
      cylinder: 0x36393c,
      hinge: 0x5a5f64,
    },
    cage: {
      haspPlate: [0.05, 0.14, 0.008],
      haspLoop: [0.02, 0.035, 0.035],
      pullHandle: [0.016, 0.13, 0.045],
      hinges: { count: 2, height: 0.08, positions: [0.35, 1.75] },
    },
  },
  ceiling: -0.35,     // ASSUMPTION: the deck + the courtyard's soil over it; 2.65 m clear (the door is 2.6)
  // DRAWING: each walkable rectangle → [room name, sensor area]. The entrance hall south of Hus C's rooms (INFART GARAGE),
  // open north-east into the big hall (BILPARKERING / CYKELPARKERING) under the courtyard, which runs east between Hus
  // L's basement and Hus B / Hus A to x 8.9 (past L1007); Hus L's basement: its north rooms (CYKEL, EL, the stair + lift
  // core, CYKEL, LGHFÖRRÅD) and its south band (CYKEL, the two corridors with bike racks); the MILJÖRUM under Hus C.
  rects: [
    { id: 'doorway', x0: -70.5, x1: -69.95, z0: 41, z1: 47, room: 'Garage', area: 'entrance' }, // terrain.garageDoor's opening through the 0.55 m wall
    // (the east wall: the plan's inner face is x −41.61, the model's Hus B west façade −41.7 (SITE.blocks): kept just inside it)
    { id: 'entrance', x0: -69.95, x1: -41.8, z0: 34.52, z1: 51.8, room: 'Garage', area: 'entrance' },
    { id: 'hallW', x0: -51.4, x1: -9.38, z0: 12.62, z1: 33.16, room: 'Garage', area: 'hallW' },
    { id: 'link', x0: -51.4, x1: -41.8, z0: 33.16, z1: 34.52, room: 'Garage', area: 'hallW' }, // the turn: the entrance hall opens into the big hall
    { id: 'hallE', x0: -9.38, x1: 8.92, z0: 12.62, z1: 28.76, room: 'Garage', area: 'hallE' },
    { id: 'miljo', x0: -69.95, x1: -62.75, z0: 28.55, z1: 34.01, room: 'Miljörum', area: 'entrance' },
    { id: 'miljoDoor', x0: -64.95, x1: -64.05, z0: 34.01, z1: 34.52, room: 'Miljörum', area: 'entrance', door: { kind: 'steel', hinge: 'x0', open: -1, name: 'dörren till miljörummet' } },
    { id: 'bandW', x0: -35.6, x1: -19.25, z0: 7.79, z1: 12.11, room: 'Cykelförråd', area: 'basementW' },
    { id: 'bikeN', x0: -35.6, x1: -19.25, z0: 2.67, z1: 7.5, room: 'Cykelförråd', area: 'basementW' },
    { id: 'bikeNW', x0: -35.6, x1: -24.8, z0: 0.47, z1: 2.67, room: 'Cykelförråd', area: 'basementW' },
    { id: 'bikeGap', x0: -33.6, x1: -32.4, z0: 7.5, z1: 7.79, room: 'Cykelförråd', area: 'basementW' },
    { id: 'el', x0: -24.46, x1: -19.25, z0: 0.47, z1: 2.33, room: 'Elrum', area: 'basementW' },
    { id: 'elDoor', x0: -24.0, x1: -23.1, z0: 2.33, z1: 2.67, room: 'Elrum', area: 'basementW', door: { kind: 'steel', hinge: 'x0', open: 1, name: 'dörren till elrummet' } },
    { id: 'core', x0: -18.95, x1: -16.62, z0: 4.42, z1: 9.58, room: 'Hisshall', area: 'basementW' }, // the stair + lift core (#456: its cross wall north, the lift wall south): its walls, stair and lift are core.js's (#415, CORE)
    { id: 'coreW', x0: -19.25, x1: -18.95, z0: 7.95, z1: 8.85, room: 'Hisshall', area: 'basementW' },
    { id: 'coreE', x0: -16.62, x1: -16.33, z0: 7.95, z1: 8.85, room: 'Hisshall', area: 'basementW' },
    { id: 'bandE', x0: -16.33, x1: 11.12, z0: 7.79, z1: 12.11, room: 'Cykelförråd', area: 'basementE' },
    { id: 'bikeNE', x0: -16.33, x1: -11.08, z0: 0.47, z1: 7.5, room: 'Cykelförråd', area: 'basementE' },
    { id: 'bikeNEDoor', x0: -15.45, x1: -14.55, z0: 7.5, z1: 7.79, room: 'Cykelförråd', area: 'basementE', door: {kind:'steel',hinge:'x0',open:-1,name:'dörren till östra cykelrummet'} },
    { id: 'forrad', x0: -10.78, x1: 11.12, z0: 0.47, z1: 7.5, room: 'Hyrförråd', area: 'basementE' }, // LGHFÖRRÅD: "15 extra lägenhetsförråd"
    { id: 'forradDoor', x0: -0.98, x1: -0.08, z0: 7.5, z1: 7.79, room: 'Hyrförråd', area: 'basementE', door: {kind:'steel',hinge:'x0',open:1,name:'dörren till hyrförråden'} },
    { id: 'garageDoorL', x0: -15.45, x1: -14.55, z0: 12.11, z1: 12.62, room: 'Garage', area: 'hallW', door: { kind: 'steel', hinge: 'x0', open: 1, name: 'dörren till källaren' } }, // from the basement out into the garage
    // Unlabelled utility cells have no inferred function; the drawing shows no UC access.
    {id:'roomCN',x0:-62.3,x1:-60.55,z0:13.05,z1:15.1,room:'Källarrum C',area:'entrance'},
    {id:'roomCNDoor',x0:-62.1,x1:-61.1,z0:15.1,z1:15.5,room:'Källarrum C',area:'entrance',door:{kind:'steel',hinge:'x0',open:-1,name:'dörren till nordligaste källarrummet C'}},
    {id:'roomCAnnexS',x0:-64.5,x1:-62.8,z0:17.25,z1:18.75,room:'Källarrum C',area:'entrance'},
    {id:'roomCAnnexSDoor',x0:-62.8,x1:-62.3,z0:17.5,z1:18.5,room:'Källarrum C',area:'entrance',door:{kind:'steel',hinge:'x0',open:-1,name:'dörren till källarrummets sidocell C'}},
    // #638: Hus B's stair core (CORE_B, src/corehouse.js) is the `core` rect: its band (hall + stair + lift) is drawn / walled there; the
    // thin rects are the openings in the hall's west wall (x −33.38 … −33.08) towards the passages (as Hus A's coreA*; re-read on vaning-m1)
    // #729 DRAWING: B's east corridor on p46, towards its exterior park door (±0.15 m).
    // The core-wall bridge is restricted to the flat landing north of stair.top; its 0.9 m clear width is *guess*.
    {id:'coreBPark',x0:-31.16,x1:-30.86,z0:46.1,z1:47.0,room:'Trapphus B',area:'hallW'},
    {id:'passageBEast',x0:-30.86,x1:-23.6,z0:46.1,z1:47.9,room:'Trapphus B',area:'hallW'},
    {id:'parkBRecess',x0:-23.52,x1:-22.6,z0:46.1,z1:48.1,room:'Trapphus B',area:'hallW',outside:'e'},
    {id:'parkBSide',x0:-23.6,x1:-23.52,z0:46.10,z1:46.80,room:'Trapphus B',area:'hallW'},
    {id:'parkBDoor',x0:-23.6,x1:-23.52,z0:46.8,z1:47.85,room:'Trapphus B',area:'hallW',door:{kind:'steel',hinge:'x0',open:1,line:-23.6,park:true,name:'källardörren till hus B'}},
    {id:'coreB',x0:-33.08,x1:-31.16,z0:41.74,z1:50,room:'Trapphus B',area:'hallW',core:true},
    {id:'coreBWest',x0:-33.6,x1:-33.08,z0:41.8,z1:43.4,room:'Trapphus B',area:'hallW'},
    {id:'coreBSouth',x0:-33.6,x1:-33.08,z0:44.9,z1:45.9,room:'Trapphus B',area:'hallW'},
    // #729 DRAWING: west corridor's wider end around the actual p46 leaf z42.25..43.30.
    // Existing recess setback, finish/head and outward swing are *guess*, not construction details.
    {id:'passageAWestEnd',x0:-9.05,x1:-6.8,z0:42.75,z1:44.1,room:'Trapphus A',area:'hallE'},
    {id:'passageAWestWing',x0:-6.8,x1:-1.37,z0:42.75,z1:43.4,room:'Trapphus A',area:'hallE'},
    {id:'parkARecess',x0:-9.76,x1:-9.12,z0:41.4,z1:43.4,room:'Trapphus A',area:'hallE',outside:'w'},
    {id:'parkASide',x0:-9.12,x1:-9.05,z0:41.46,z1:42.25,room:'Trapphus A',area:'hallE'},
    {id:'parkADoor',x0:-9.12,x1:-9.05,z0:42.25,z1:43.30,room:'Trapphus A',area:'hallE',door:{kind:'steel',hinge:'x0',open:-1,line:-9.01,park:true,name:'källardörren till hus A'}},
    {id:'passageAWest',x0:-9.05,x1:-1.37,z0:41.4,z1:42.75,room:'Trapphus A',area:'hallE'},
    // #637: Hus A's stair core (CORE_A, src/corehouse.js) is the `core` rect: its band (hall + stair) is drawn / walled there; the
    // thin rects are its openings on this storey (west towards the passage, east onto the lobby), as Hus L's coreW / coreE
    {id:'coreA',x0:-1.05,x1:.8,z0:37.3,z1:45.5,room:'Trapphus A',area:'hallE',core:true},
    {id:'coreAWest',x0:-1.37,x1:-1.05,z0:41.4,z1:42.75,room:'Trapphus A',area:'hallE'},
    {id:'coreAEast',x0:.8,x1:1.13,z0:37.3,z1:40.1,room:'Trapphus A',area:'hallE'},
    // #523: room interior faces and openings read from p46 (graphic accuracy about 0.15 m); see validation.
    {id: 'bikeFarNW',x0: -41.45,x1: -35.9,z0: 0.47,z1: 7.5,room: 'Cykelförråd',area: 'basementW'},
    {id: 'bikeFarNWDoor',x0: -40.72,x1: -39.65,z0: 7.5,z1: 7.79,room: 'Cykelförråd',area: 'basementW',door: {kind: 'steel',hinge: 'x0',open: 1,name: 'dörren till västra cykelrummet'}},
    {id: 'bandFarW',x0: -41.45,x1: -35.6,z0: 7.79,z1: 12.11,room: 'Källarpassage',area: 'basementW'},
    {id: 'bikeStorageGap',x0: -11.08,x1: -10.78,z0: 3.2,z1: 4.8,room: 'Hyrförråd',area: 'basementE'},
    {id: 'hallCNiche',x0: -53.4,x1: -51.4,z0: 21.3,z1: 25,room: 'Garage',area: 'hallW'},
    // #639: Hus C's stair core (CORE_C, src/corehouse.js): the corridor (m1: inner faces x −62.32 … −60.42) is split into the part north of
    // the hall, the `core` rect (the hall + stair + lift lobby, z 20.12 … 30.54) and the dead end south of the stair's wall
    {id: 'passageCN',x0: -62.34,x1: -60.44,z0: 15.5,z1: 20.12,room: 'Trapphus C',area: 'entrance'},
    {id: 'coreC',x0: -62.34,x1: -60.44,z0: 20.12,z1: 30.54,room: 'Trapphus C',area: 'entrance',core: true},
    {id: 'coreCSouth',x0: -62.34,x1: -60.44,z0: 30.54,z1: 30.88,room: 'Trapphus C',area: 'entrance'}, // #654: the opening in the stair's south wall on −1 (CORE_C.lane)
    {id: 'passageCS',x0: -62.34,x1: -60.44,z0: 30.88,z1: 34.01,room: 'Trapphus C',area: 'entrance'},
    {id: 'entryC',x0: -62.1,x1: -61.1,z0: 34.01,z1: 34.52,room: 'Trapphus C',area: 'entrance',door: {kind: 'steel',hinge: 'x0',open: 1,name: 'dörren till trapphus C'}},
    {id: 'passageCE',x0: -60.44,x1: -53.9,z0: 23.44,z1: 24.6,room: 'Trapphus C',area: 'entrance'},
    {id: 'entryCE',x0: -53.9,x1: -53.4,z0: 23.4,z1: 24.4,room: 'Trapphus C',area: 'entrance',door: {kind: 'steel',hinge: 'x0',open: -1,name: 'dörren till hisshallen C'}},
    {id: 'storeCNW',x0: -69.9,x1: -64.8,z0: 17.25,z1: 24.3,room: 'Förråd C',area: 'entrance'},
    {id: 'storeCNWWing',x0: -64.8,x1: -62.8,z0: 19.05,z1: 22.95,room: 'Förråd C',area: 'entrance'},
    {id: 'storeCNWDoor',x0: -62.8,x1: -62.3,z0: 20.05,z1: 21.05,room: 'Förråd C',area: 'entrance',door: {kind: 'steel',hinge: 'x0',open: -1,name: 'dörren till förråd C väst'}},
    {id: 'roomCW',x0: -69.9,x1: -62.8,z0: 24.65,z1: 28.25,room: 'Källarrum C',area: 'entrance'},
    {id: 'roomCWDoor',x0: -62.8,x1: -62.3,z0: 24.9,z1: 25.9,room: 'Källarrum C',area: 'entrance',door: {kind: 'steel',hinge: 'x0',open: -1,name: 'dörren till källarrummet C'}},
    {id: 'roomCWJoin',x0: -67.85,x1: -66.85,z0: 24.3,z1: 24.65,room: 'Källarrum C',area: 'entrance',door: {kind: 'steel',hinge: 'x0',open: 1,name: 'dörren mellan källarrummen C'}},
    {id: 'storeCNETop',x0: -60.2,x1: -51.95,z0: 13.05,z1: 16.95,room: 'Förråd C',area: 'entrance'},
    {id: 'storeCNEAlcove',x0: -60.2,x1: -58.55,z0: 16.95,z1: 19,room: 'Förråd C',area: 'entrance'},
    {id: 'storeCNE',x0: -58.55,x1: -51.95,z0: 17.25,z1: 21.1,room: 'Förråd C',area: 'entrance'},
    {id: 'storeCNEWing',x0: -60.2,x1: -57.65,z0: 19.35,z1: 23,room: 'Förråd C',area: 'entrance'},
    {id: 'storeCNEJoin',x0: -56.6,x1: -55.15,z0: 16.95,z1: 17.25,room: 'Förråd C',area: 'entrance'},
    {id: 'storeCNETopDoor',x0: -60.55,x1: -60.2,z0: 15.6,z1: 16.6,room: 'Förråd C',area: 'entrance',door: {kind: 'steel',hinge: 'x0',open: 1,name: 'dörren till förråd C norr'}},
    {id: 'storeCNEDoor',x0: -60.55,x1: -60.2,z0: 20.05,z1: 21.05,room: 'Förråd C',area: 'entrance',door: {kind: 'steel',hinge: 'x0',open: 1,name: 'dörren till förråd C öst'}},
    {id: 'elC',x0: -57.35,x1: -53.55,z0: 21.4,z1: 23,room: 'Elrum C',area: 'entrance'},
    {id: 'elCDoor',x0: -56.1,x1: -55.1,z0: 23,z1: 23.3,room: 'Elrum C',area: 'entrance',door: {kind: 'steel',hinge: 'x0',open: -1,name: 'dörren till elrum C'}},
    {id: 'storeCSE',x0: -60.2,x1: -51.95,z0: 25,z1: 34.01,room: 'Förråd C',area: 'entrance'},
    {id: 'storeCSEDoor',x0: -54.7,x1: -53.7,z0: 24.6,z1: 25,room: 'Förråd C',area: 'entrance',door: {kind: 'steel',hinge: 'x0',open: 1,name: 'dörren till förråd C söder'}},
    {id: 'storeCSEOutsideDoor',x0: -56.7,x1: -55.7,z0: 34.01,z1: 34.52,room: 'Förråd C',area: 'entrance',door: {kind: 'steel',hinge: 'x0',open: 1,name: 'dörren från garaget till förråd C'}},
    {id: 'utilityC',x0: -69.9,x1: -64.8,z0: 13.05,z1: 16.95,room: 'Undercentral C',area: 'entrance'},
    {id: 'utilityCAnnex',x0: -64.5,x1: -62.8,z0: 13.05,z1: 16.95,room: 'Källarrum C',area: 'entrance'},
    {id: 'utilityCDoor',x0: -62.8,x1: -62.3,z0: 15.6,z1: 16.6,room: 'Källarrum C',area: 'entrance',door: {kind: 'steel',hinge: 'x0',open: -1,name: 'dörren till norra källarrummet C'}},
    {id: 'entryB',x0: -34.5,x1: -33.45,z0: 33.16,z1: 33.7,room: 'Trapphus B',area: 'hallW',door: {kind: 'steel',hinge: 'x0',open: 1,name: 'dörren till trapphus B'}},
    {id: 'passageBN',x0: -34.8,x1: -32.4,z0: 33.7,z1: 38.45,room: 'Trapphus B',area: 'hallW'},
    {id: 'passageBMid',x0: -34.8,x1: -33.6,z0: 38.45,z1: 43.45,room: 'Trapphus B',area: 'hallW'},
    {id: 'passageBS',x0: -35.35,x1: -33.6,z0: 43.8,z1: 45.8,room: 'Trapphus B',area: 'hallW'},
    {id: 'passageBJoin',x0: -34.6,x1: -33.6,z0: 43.45,z1: 43.8,room: 'Trapphus B',area: 'hallW',door: {kind: 'steel',hinge: 'x0',open: 1,name: 'dörren till södra hisshallen B'}},
    {id: 'passageBEnd',x0: -35,x1: -33.6,z0: 45.8,z1: 47.55,room: 'Trapphus B',area: 'hallW'},
    {id: 'storeBNW',x0: -41.08,x1: -35.1,z0: 33.7,z1: 40.5,room: 'Förråd B',area: 'hallW'},
    {id: 'storeBNWWing',x0: -37.6,x1: -35.1,z0: 40.5,z1: 43.45,room: 'Förråd B',area: 'hallW'},
    {id: 'storeBNWDoor',x0: -35.1,x1: -34.8,z0: 37.05,z1: 38.05,room: 'Förråd B',area: 'hallW',door: {kind: 'steel',hinge: 'x0',open: -1,name: 'dörren till förråd B väst'}},
    {id: 'storeBNE',x0: -31.9,x1: -26.3,z0: 33.7,z1: 36.05,room: 'Förråd B',area: 'hallW'},
    {id: 'storeBNEWing',x0: -31.9,x1: -28.35,z0: 36.05,z1: 38.45,room: 'Förråd B',area: 'hallW'},
    {id: 'storeBNEDoor',x0: -32.4,x1: -31.9,z0: 35.35,z1: 36.35,room: 'Förråd B',area: 'hallW',door: {kind: 'steel',hinge: 'x0',open: 1,name: 'dörren till förråd B öst'}},
    {id: 'elB',x0: -41.08,x1: -37.9,z0: 40.8,z1: 42.6,room: 'Elrum B',area: 'hallW'},
    {id: 'elBDoor',x0: -37.9,x1: -37.6,z0: 41.25,z1: 42.25,room: 'Elrum B',area: 'hallW',door: {kind: 'steel',hinge: 'x0',open: -1,name: 'dörren till elrum B'}},
    {id: 'storeBSW',x0: -41.08,x1: -35.75,z0: 43.8,z1: 47.55,room: 'Förråd B',area: 'hallW'},
    {id: 'storeBSWWing',x0: -41.08,x1: -37.85,z0: 47.55,z1: 50.3,room: 'Förråd B',area: 'hallW'},
    {id: 'storeBSWDoor',x0: -35.75,x1: -35.35,z0: 44.55,z1: 45.55,room: 'Förråd B',area: 'hallW',door: {kind: 'steel',hinge: 'x0',open: -1,name: 'dörren till förråd B söder'}},
    {id: 'entryA',x0: 1.3,x1: 2.35,z0: 28.76,z1: 29.3,room: 'Trapphus A',area: 'hallE',door: {kind: 'steel',hinge: 'x0',open: 1,name: 'dörren till trapphus A'}},
    {id: 'passageAN',x0: 0.02,x1: 2.5,z0: 29.3,z1: 34,room: 'Trapphus A',area: 'hallE'}, // #637: re-read on vaning-m1 — the corridor ends at the lift shaft's north wall (z 34)
    {id: 'passageAMid',x0: 1.13,x1: 2.5,z0: 34,z1: 37.3,room: 'Trapphus A',area: 'hallE'}, // … beside the shaft (its east wall x 0.8 … 1.13)
    {id: 'passageAS',x0: 1.13,x1: 2.5,z0: 37.3,z1: 41,room: 'Trapphus A',area: 'hallE'}, // … and in front of the lift's lobby / the förråd's door; the band's opening east is coreAEast
    {id: 'storeANW',x0: -9.05,x1: -0.25,z0: 29.3,z1: 33.15,room: 'Förråd A',area: 'hallE'},
    {id: 'storeANWWing',x0: -3.55,x1: -1.4,z0: 33.15,z1: 35.35,room: 'Förråd A',area: 'hallE'},
    {id: 'storeANWInner',x0: -1.4,x1: -0.25,z0: 33.15,z1: 34.2,room: 'Förråd A',area: 'hallE'},
    {id: 'storeANWDoor',x0: -0.25,x1: 0.05,z0: 31.95,z1: 32.95,room: 'Förråd A',area: 'hallE',door: {kind: 'steel',hinge: 'x0',open: -1,name: 'dörren till förråd A väst'}},
    {id: 'storeANE',x0: 2.85,x1: 8.9,z0: 29.3,z1: 35.65,room: 'Förråd A',area: 'hallE'},
    {id: 'storeANEWing',x0: 2.85,x1: 5.35,z0: 35.65,z1: 38.4,room: 'Förråd A',area: 'hallE'},
    {id: 'storeANEDoor',x0: 2.5,x1: 2.85,z0: 32.9,z1: 33.9,room: 'Förråd A',area: 'hallE',door: {kind: 'steel',hinge: 'x0',open: 1,name: 'dörren till förråd A öst'}},
    {id: 'elA',x0: 5.7,x1: 8.9,z0: 35.95,z1: 37.8,room: 'Elrum A',area: 'hallE'},
    {id: 'elADoor',x0: 5.35,x1: 5.7,z0: 36.3,z1: 37.3,room: 'Elrum A',area: 'hallE',door: {kind: 'steel',hinge: 'x0',open: 1,name: 'dörren till elrum A'}},
    {id: 'storeASE',x0: 2.9,x1: 8.9,z0: 38.8,z1: 43.2,room: 'Förråd A',area: 'hallE'},
    {id: 'storeASEWing',x0: 5.15,x1: 8.9,z0: 43.2,z1: 45.65,room: 'Förråd A',area: 'hallE'},
    {id: 'storeASEDoor',x0: 2.5,x1: 2.9,z0: 39.6,z1: 40.6,room: 'Förråd A',area: 'hallE',door: {kind: 'steel',hinge: 'x0',open: 1,name: 'dörren till förråd A söder'}},
  ],
  // DRAWING: free-standing / partial walls inside the rectangles [x0, x1, z0, z1]: the förråd room's partitions and the
  // bike rooms' half walls (z 3.2 … 4.8 open between them); the core's lift shaft south of the lobby
  partials: [[-30.35, -30.05, 0.47, 3.2], [-30.35, -30.05, 4.8, 7.5], [-24.8, -24.46, 2.67, 3.2], [-24.8, -24.46, 4.8, 7.5],
    [-5.53, -5.23, 0.47, 3.2], [-5.53, -5.23, 4.8, 7.5], [0.02, 0.32, 0.47, 3.2], [0.02, 0.32, 4.8, 7.5], [5.57, 5.87, 0.47, 3.2], [5.57, 5.87, 4.8, 7.5],
    [-38.45,-38.15,8.9,12.11],[-35.9,-35.6,8.9,12.11],[-30.35,-30.05,9.4,12.11],[-24.8,-24.46,9.4,12.11],
    [-11.08, -10.78, 9.4, 12.11], [-5.53, -5.23, 9.4, 12.11], [0.02, 0.32, 9.4, 12.11], [5.57, 5.87, 9.4, 12.11]],
  // DRAWING: the columns (0.42 m squares, centres) — the big hall's grid (7.9 m) and the entrance hall's; the entrance
  // hall's line at x −58.2 is a row of short walls on the plan, drawn as columns here
  columns: { size: 0.42, grid: { xs: [-41.55, -33.67, -25.75, -17.85, -9.95, -2.05, 5.85], zs: [16.94, 24.44] },
    south: { xs: [-41.55, -33.67, -25.75, -17.85], z: 30.44 }, entrance: { xs: [-64.15, -58.22, -51.7], zs: [36.2, 40.26, 47.56] } },
  // ASSUMPTION (the plan draws no stalls): rows nose to a wall, `w` wide (the big hall: 3 per 7.9 m bay), `d` deep;
  // [x0, x1, z0, z1, nose 'n' | 's'] per row, cut into stalls of ~w; `skip` = stalls left free (the basement door);
  // numbered 1… in this order. `ours` (L1007): straight under our patio (x 0 … 5.75), the user's wish — a charging post
  // and "L1007" on the wall. `pool`: the car pool's two stalls ("bilpool med 2 bilar och laddplatser", plan p. 46),
  // `cars`: the share of the other stalls taken.
  stalls: {
    rows: [[-49.44, 8.92, 12.62, 17.62, 'n', 2.63], [-41.55, -9.95, 28.16, 33.16, 's', 2.63],
      [-69.95, -51.9, 34.52, 39.9, 'n', 2.9], [-69.95, -42.6, 47.8, 51.8, 's', 2.9]],
    skip: [[-17.85, -12.59]], ours: [0.58, 3.21], pool: [[-49.44, -44.18]], cars: 0.55, seed: 23,
  },
  // #523: racks only in the dedicated CYKEL rooms shown on p46; no inferred racks in car-parking areas.
  // Rack depth/spacing/bike occupancy are visual assumptions; the existing room-side rows follow the drawing
  // along their walls (the plan draws racks there): [x0, x1, z, facing ±1 (towards +z / −z)]
  // #704: a rack's bikes and stalls are drawn in full (bikeGeometry(1), ~1 400 triangles a bike) within `bikeLodNear` m of the camera,
  // beyond it as the coarse set (bikeGeometry(0), ~480): the racks' ~110 k triangles in the big hall's view were over budget. *guess*
  bikeLodNear: 10,
  rideableBikeRows: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  bikes: [[-41.15,-36.2,.95,1], [-29.75,-25.1,11.6,-1], [-10.6, -5.8, 11.6, -1],
    [-5.0, -0.2, 11.6, -1], [0.55, 5.3, 11.6, -1], [6.1, 10.8, 11.6, -1],  [-29.8, -25.1, 0.95, 1],[-29.8,-27.9,7,-1],[-26.6,-25.1,7,-1], [-24.2, -19.6, 7.0, -1],
    [-16.0, -11.4, 0.95, 1]],
  // DRAWING: the 15 extra rental förråd (LGHFÖRRÅD) in Hus L's north-east room, four bays between its partitions with a passage
  // through them (z 3.2 … 4.8); ASSUMPTION: two wire-mesh cages per bay each side of it, but one where the room's door
  // comes in, a door `door` m wide in each cage's front, opening into the passage up to `max` rad. `ours` (L1007).
  storage: { bays: [[-10.78, -5.53], [-5.23, 0.02], [0.32, 5.57], [5.87, 11.12]], north: [0.47, 3.2], south: [4.8, 7.5], skipSouth: 1,
    door: 0.9, max: 1.5, speed: 3, ours: 7, seed: 41,
    // #523: illustrative cage subdivisions in ordinary storage rooms, NOT a surveyed count or allocation.
    // x0,x1,z0,z1,front,count,room id,building; room boundaries above follow p46. Legacy L rental cages stay first.
    ordinary: [
      [-69.6,-65.1,17.6,19.5,'s',2,'storeCNW','C'],[-59.9,-52.3,13.4,15.2,'s',3,'storeCNETop','C'],
      [-58.2,-52.3,19.1,20.7,'n',2,'storeCNE','C'],[-59.9,-55.4,25.3,27.4,'s',2,'storeCSE','C'],
      [-40.8,-36,34,36.1,'s',2,'storeBNW','B'],[-31.6,-26.6,34,35.7,'s',2,'storeBNE','B'],
      [-40.8,-37.4,44.1,45.7,'s',2,'storeBSW','B'],[-8.8,-.55,29.6,31.4,'s',3,'storeANW','A'],
      [3.2,8.6,29.6,31.4,'s',2,'storeANE','A'],[5.45,8.6,43.7,45.35,'n',2,'storeASEWing','A'],
    ] },
    // #523: C/B/A storage and lobby doors above replace the old unsupported wall-mounted dummy doors.
  fakeDoors: [],
  // #358: a sectional (overhead) door in `sections` panels rising on tracks and running in under the ceiling in `seconds`
  // s; it shuts by itself `auto` s after it opened unless someone / our car is in the opening (it opens again if one
  // comes in while it shuts). A button on a post outside south of the drive (`post`) and on the wall inside (`inside`);
  // an amber warning light blinks while it moves. All ours (ASSUMPTION).
  door: { sections: 5, seconds: 9, auto: 25, passable: 0.8, post: [-71.4, 47.9], inside: [-69.92, 48.4] },
  // fluorescent tubes (ASSUMPTION): a grid over every room (`spacing` m); a motion sensor per area (`area` above) puts
  // them on while the visitor is in it or within `sensor` m of it and `hold` s after; `flicker` s of starting up.
  // `dim`: the daylight left down here (DayCycle.under); each area lends one spot a pool light (lights.extra).
  // `carLight`: the ambient light added while the visitor is down here with the tubes on (#440: the cars and our Renault
  // are lit materials; the baked shell is not), × how far in (DayCycle.lit)
  lights: { hold: 90, flicker: 0.7, amb: 0.22, r: 2.6, dim: 0.92, intensity: 2.2, range: 10, sensor: 8, spacing: 5.2, carLight: 4 },
  // #452 (src/escape.js), all ASSUMPTION (placement, sizes; our own drawings, no real company's): the ways out are the garage
  // door (rect 'doorway') and the stairwell (rect 'core', up to the portik). A distance field over the rectangles (minus
  // partials, columns, förråd cages) gives each spot its way to the nearest. `hang`: green "Nödutgång" signs `w` × w/2
  // m under the ceiling (centre `y` over the floor), double-sided, square across the way (its first `look` m): per face
  // an arrow ahead / left / right or a U-turn, as the way goes for that face's reader — [x, z], or [x, z, face] = one face
  // only; `wall`: flat over a doorway [x, z, face, y] ('ahead'); always lit. `plans`: framed A3 utrymningsplaner (`size` m) on a wall [x, z, face, y over the floor],
  // drawn from the rectangles and turned the way the reader faces, "Du är här" at the plan; an extinguisher beside each.
  escape: {
    w: 0.44, y: 2.25, look: 5,
    hang: [[-64.3, 44], [-53.1, 44], [-47.4, 42], [-68.6, 44, 'e'], [-46.2, 20.8], [-35.7, 20.8], [-25.1, 20.8], [-41, 27], [-30.4, 27], [-20, 27],
      [-15, 18.6], [-4.8, 20.8], [4.35, 20.8], [-30.1, 9.95], [-24.7, 9.95], [-13, 8.6], [-8, 8.6], [-2.6, 8.6], [2.9, 8.6], [-28.7, 4.0], [-22, 4.0],
      [-15, 6.9, 'n'], [-5.4, 4.0], [5.7, 4.0],[-39,5],[-61.45,23.8],[-61.45,30],[-34,37],[-33.8,44.5],[1.3,33],[1.8,39.5]],
    wall: [[-19.25, 8.4, 'w', 2.35], [-16.33, 8.4, 'e', 2.35], [-16.1, 12.62, 's', 2.35], [-0.53, 7.5, 'n', 2.35]],
    plans: [[-16.98, 9.95, 'n', 1.45], [-13.4, 12.62, 's', 1.5]], size: [0.42, 0.297],
  },
};

export const PORTIK = {
  west: -16.12, east: -11.37, north: .55, south: 11.77,
  room: { west: -13.3, east: -11.37, north: 7.85, south: 11.6, wallWest: -13.8, wallNorth: 7.35 },
  door: { x: -13.55, z0: 9.5, z1: 10.55, height: DOOR_HEIGHT, color: 0x6d5a45 },
};

export const CORE = {
  x0: -18.95, x1: -16.62, split: -17.95,         // the band's inner faces; the flights' open (east) side
  foot: 7.61, tread: 0.25, treads: [16, 17, 16], // every flight's bottom step (its south end); per flight −1→1, 1→2, 2→3
  north: [4.42, 0.51, 0.51, 2.02],               // the stairwell's street-end inner face on våning −1, 1, 2, 3
  loftFace: 1.59,                                // våning 3's street face (HUS_L.loftgangDepth ≈): the loftgång wall 1.59 … 2.02
  south: [7.61, 9.58],                           // the landing: the flights' foot … the lift wall's north face
  shaft: { x0: -16.92, z1: [3.36, 3.36, 3.62] }, // the street-end east corner's shaft on våning 1, 2, 3
  // the ways in: the portik's screen (the door's z, its fixed sidelight `side`, the wall's `opening`), the loftgång door
  // (x; its sidelight `side`); the flats' doors in the east wall [storey, z0, z1] (we cannot open them)
  portikDoor: { z: [8.45, 9.48], side: [7.66, 8.4], opening: [7.61, 9.53] },
  loftDoor: { x: [-18.11, -17.07], side: [-18.58, -18.16] },
  flatDoors: [[2, 6.73, 7.74, 'L1101'], [3, 6.29, 7.3, 'L1205']],
  // the flats' door parts (#626, core.js buildFlatDoors; metres, depth `proud` = from the wall face, all *guess*: no
  // door drawing from Peab): leaf 2.1 m, a 7 cm wide architrave 2.2 cm proud, a name plate as ours (NAME_PLATE size, 0.95 m up)
  // and a 15 cm number sign beside the door; the plate and the sign carry the flat's number only
  flatDoorParts: { height: 2.1, leaf: 0.012, proud: 0.022, frame: 0.07, plate: [0.14, 0.035, 0.95], sign: 0.15,
    leafColor: 0x7a6248, panelColor: 0x8d7456, frameColor: 0xf0eee8, steel: 0xb8bcbf, brass: 0xc9a650, dark: 0x1b1c1d },
  // street-façade window on våning 1 and 2 (#457, DRAWING overview plans pp. 47–48): x ≈ −18.55 … −17.15;
  // sill and head heights are an ASSUMPTION
  window: { x: [-18.55, -17.15], sill: 0.8, head: 2.4 },
  // rescue: m/s the car creeps down to the stop below in a power cut (#612, battery rescue drive; *guess*)
  lift: { x0: -18.95, x1: -17.44, z0: 9.78, z1: 12.28, door: [-18.84, -17.94], speed: 1.0, accel: 0.6, doorTime: 1.4, wait: 6, rescue: 0.25,
    floors: ['−1', '1', '2', '3'] }, // the stops' names, bottom first (våning −1 = the garage's basement, 1–3 the storeys; #640)
  light: { hold: 60 },
};

const HOUSE_FLAT_DOORS = { cell: { depth: 1.3, height: 2.5 }, scale: 0.5 };

const A_BLOCK = SITE.blocks.find((b) => b.name === 'Hus A'), A_Z = A_BLOCK.z0 + A_BLOCK.recesses.find((r) => r.face === 'n' && r.door != null).depth;

export const CORE_A = {
  house: 'Hus A',
  stops: [-3, 0, 3, 6, 9],                 // våning −1, 1, 2, 3, 4 = SITE.blocks 'Hus A' base + n × SITE.storey (*guess*: equal storeys)
  labels: ['−1', '1', '2', '3', '4'],
  slab: 0.25, ceilingTop: 2.7,             // *guess*: the slab thickness; the top storey's clear height
  band: { x0: -1.05, x1: 0.80, z0: 37.3, z1: 45.5 },
  // #644: winders. `top` = the hall's edge, `run` = z of the stringer's south end (the winders' pivot), `risers` per storey in one run
  // (16 of 0.1875 m: the plans show the straight treads ≈ 0.25 m deep, `straight` of them in each flight, the rest winders round the
  // pivot: 7 = a rectangle each beside the stringer + 5 fan-shaped over the south end, the plan draws ~8 rays: the counts are a *guess*)
  stair: { top: 42.84, run: 44.6, well: [-0.19, -0.09], risers: 16, straight: 4, tread: 0.25, guard: 1.1 },
  car: { x0: -0.40, x1: 0.80, z0: 34.5, z1: 37.0 },   // the shaft north of the hall: the car; a counterweight strip west of it is walled off. `front` = the car's door face (the wall is 0.3 thick south of it)
  lift: { side: 's', front: 37.0, wall: 37.3, door: [-0.25, 0.65], speed: 1.0, accel: 0.6, doorTime: 1.4, wait: 6, rescue: 0.25 },
  flatDoors: HOUSE_FLAT_DOORS,
  hallLights: 1,                            // one lamp per storey over the hall (B / C: one every ~3.4 m)
  walls: [
    // the hall's west wall: on −1 the opening towards the west passage (garage rect 'coreAWest', 2.1 m high *guess*), the flats' doors on 1–4
    { ax: 'x', t: [-1.05, -1.05], a: [37.3, 45.5], s: [0, 4], thin: true, holes: [
      { a: [41.4, 42.75], h: 2.1, s: [0, 0] },
      { a: [37.35, 38.2], h: 2.1, s: [1, 4], leaf: true, hinge: 'n', flats: [null, 'A1004', 'A1102', 'A1202', 'A1302'] },
      { a: [40.28, 41.1], h: 2.1, s: [1, 4], leaf: true, hinge: 's', flats: [null, 'A1003', 'A1101', 'A1201', 'A1301'] }] },
    // … the east wall: on −1 the opening onto the lobby / the förråd corridor (garage rect 'coreAEast'), on 1 into the lobby in front of the lift (2.3 m), the flats' doors
    { ax: 'x', t: [0.80, 0.80], a: [37.3, 45.5], s: [0, 4], thin: true, holes: [
      { a: [37.3, 40.1], h: 2.1, s: [0, 0] }, { a: [37.3, 38.9], h: 2.3, s: [1, 1] },
      { a: [37.35, 38.2], h: 2.1, s: [2, 4], leaf: true, hinge: 's', flats: [null, null, 'A1103', 'A1203', 'A1303'] },
      { a: [40.28, 41.1], h: 2.1, s: [1, 4], leaf: true, hinge: 's', flats: [null, 'A1002', 'A1104', 'A1204', 'A1304'] }] },
    { ax: 'z', t: [45.5, 45.5], a: [-1.05, 0.80], s: [0, 4], thin: true },                                              // the stair's south wall
    { ax: 'z', t: [37.0, 37.3], a: [-1.05, 0.80], s: [0, 4], holes: [{ a: [-0.25, 0.65], h: 2.1 }] },                   // the lift's front wall (0.3 thick): a doorway at every stop
    { ax: 'x', t: [-0.40, -0.40], a: [34.5, 37.0], s: [0, 4], thin: true }, { ax: 'x', t: [0.80, 0.80], a: [34.5, 37.0], s: [0, 4], thin: true },   // the shaft's walls
    { ax: 'z', t: [34.5, 34.5], a: [-0.40, 0.80], s: [0, 4], thin: true },
    { ax: 'z', t: [41.45, 41.45], a: [-1.05, 0.80], s: [1, 4], thin: true, holes: [{ a: [-0.90, -0.05], h: 2.1, leaf: true, plain: true, hinge: 'w', into: true }] }, // the cross wall
    // våning 1's lobby (the basement's is the garage's rects): the west wall, the shaft's north and east faces, the east wall, the lift lobby's south wall and the shaft's corner
    { ax: 'x', t: [0.22, 0.22], a: [A_Z, 34.0], s: [1, 1], thin: true }, { ax: 'z', t: [34.0, 34.0], a: [0.22, 1.13], s: [1, 1], thin: true },
    { ax: 'x', t: [1.13, 1.13], a: [34.0, 37.3], s: [1, 1], thin: true }, { ax: 'x', t: [2.50, 2.50], a: [A_Z, 38.9], s: [1, 1], thin: true },
    { ax: 'z', t: [38.9, 38.9], a: [0.80, 2.50], s: [1, 1], thin: true }, { ax: 'z', t: [37.3, 37.3], a: [0.80, 1.13], s: [1, 1], thin: true },
    // the entrance wall: the door's opening (x 1.37 … 2.22) and the fixed sidelight west of it (x 0.28 … 1.32, its frame's post up to the door: 1.37), the solid rest
    { ax: 'z', t: [A_Z - 0.06, A_Z + 0.06], a: [0.22, 2.50], s: [1, 1], holes: [{ a: [1.37, 2.22], h: 2.2 }, { a: [0.28, 1.37], h: 2.2, glass: true }] },
  ],
  // the lobby (våning 1): north part, the strip beside the shaft, the lift lobby
  floors: [{ r: [0.22, 2.50, A_Z - 0.06, 34.0], s: 1 }, { r: [1.13, 2.50, 34.0, 37.3], s: 1 }, { r: [0.80, 2.50, 37.3, 38.9], s: 1 }],
  cap: [-0.40, 0.80, 34.2, 37.3],           // the shaft's top
  // the entrance door in the recess's back wall (the door's size: the plan's swing is 0.7 m; 0.85 m used: hinged east, opening out into the recess)
  entrance: { face: 'n', line: A_Z, door: [1.37, 2.22], side: [0.28, 1.32], height: 2.2, hinge: 'hi', name: 'porten till trapphus A' },
  numbers: { x: -1.05, z: 39.2, dir: 1 },   // the floor number plates on the hall's west wall by the lift (facing east)
  lights: [[1.35, 32.4], [1.8, 35.6], [1.6, 38.2]], // the lobby's lamps [x, z]
};

export const CORE_B = {
  house: 'Hus B',
  stops: [-3, 0, 3, 6],                 // våning −1, 1, 2, 3 = SITE.blocks 'Hus B' base + n × SITE.storey (*guess*: equal storeys)
  labels: ['−1', '1', '2', '3'],
  slab: 0.25, ceilingTop: 2.7,          // *guess*: the slab thickness; the top storey's clear height
  band: { x0: -33.08, x1: -31.16, z0: 41.74, z1: 50.0 },
  stair: { top: 47.0, run: 49.05, well: [-32.17, -32.07], risers: 16, straight: 4, tread: 0.28, guard: 1.1 }, // as CORE_A's (#644): `run` = the stringer's south end, the winders' pivot
  car: { x0: -33.0, x1: -31.24, z0: 39.02, z1: 41.44 },                              // the car (*guess*: the plan draws the shaft 1.9 × 2.4)
  lift: { side: 's', front: 41.44, wall: 41.74, door: [-32.35, -31.3], speed: 1.0, accel: 0.6, doorTime: 1.4, wait: 6, rescue: 0.25 },
  flatDoors: HOUSE_FLAT_DOORS,
  walls: [
    // the west wall of the hall and the shaft (x −33.38 … −33.08), with the flats' doors, the openings on −1 and into the lobby on 1
    { ax: 'x', t: [-33.38, -33.08], a: [38.34, 50.4], s: [0, 3], holes: [
      { a: [41.8, 43.4], h: 2.1, s: [0, 0] }, { a: [44.9, 45.9], h: 2.1, s: [0, 0] },   // −1: to the passages
      { a: [41.74, 42.62], h: 2.1, s: [1, 1] },                                         // 1: into the lobby
      { a: [42.15, 43.05], h: 2.1, s: [2, 3], leaf: true, hinge: 'n', flats: [null, null, 'B1102', 'B1202'] },
      { a: [44.75, 45.65], h: 2.1, s: [1, 3], leaf: true, hinge: 's', flats: [null, 'B1003', 'B1101', 'B1201'] }] },
    { ax: 'x', t: [-31.16, -30.86], a: [38.34, 50.4], s: [0, 3], holes: [
      { a: [46.1, 47.0], h: 2.1, s: [0, 0] }, // #729: park corridor, flat basement landing; width *guess* within p46 hall
      { a: [42.15, 43.05], h: 2.1, s: [1, 3], leaf: true, hinge: 'n', flats: [null, 'B1001', 'B1103', 'B1203'] },
      { a: [44.75, 45.65], h: 2.1, s: [1, 3], leaf: true, hinge: 's', flats: [null, 'B1002', 'B1104', 'B1204'] }] },
    { ax: 'z', t: [38.34, 39.02], a: [-33.08, -31.16], s: [0, 3] },                       // the shaft's north wall
    { ax: 'z', t: [41.44, 41.74], a: [-33.08, -31.16], s: [0, 3], holes: [{ a: [-32.35, -31.3], h: 2.1 }] }, // its front wall: a doorway at every stop
    { ax: 'z', t: [50.0, 50.4], a: [-33.38, -30.86], s: [0, 3] },                         // the stair's south wall
    // våning 1's lobby: west wall (a flat's door), the entrance wall (the door's opening), east wall north of the shaft, south wall
    { ax: 'x', t: [-35.08, -34.78], a: [35.4, 43.9], s: [1, 1], holes: [{ a: [42.45, 43.35], h: 2.1, leaf: true, hinge: 's', flats: [null, 'B1004'] }] },
    // #727: like Hus A's (mirrored): the door (x −34.50 … −33.60, hinged at its west end) + the fixed sidelight east of it (−33.60 … −32.56), solid piers each side
    { ax: 'z', t: [35.34, 35.46], a: [-34.78, -32.50], s: [1, 1], holes: [{ a: [-34.50, -33.60], h: 2.2 }, { a: [-33.60, -32.56], h: 2.2, glass: true }] },
    { ax: 'x', t: [-32.50, -32.50], a: [35.4, 38.34], s: [1, 1], thin: true },     // #727: the lobby's east wall north of the shaft (A's x 2.50, mirrored)
    { ax: 'z', t: [43.56, 43.9], a: [-35.08, -33.38], s: [1, 1] },
  ],
  floors: [{ r: [-34.78, -33.08, 35.4, 43.56], s: 1 }, { r: [-33.08, -32.50, 35.4, 38.34], s: 1 }],
  cap: [-33.38, -30.86, 38.34, 41.74],          // the shaft's top (over the walls round the car)
  entrance: { face: 'n', line: 35.4, door: [-34.50, -33.60], side: [-33.60, -32.56], height: 2.2, hinge: 'lo', name: 'porten till trapphus B' }, // #727: the plan: ONE door (swing 0.93 m, hinged west) + a fixed glazed sidelight, as Hus A's mirrored (x' = −32.28 − x); `cut` = the whole recess
  numbers: { x: -31.16, z: 44.0, dir: -1 },     // the floor number plates on the east wall (facing west)
  lights: [[-33.6, 36.9], [-34.1, 40.3], [-34.0, 42.8]], // the lobby's lamps [x, z] (the first over the wider part, #727)
};

export const CORE_C = {
  house: 'Hus C',
  stops: [-3, 0, 3, 6, 9, 12],            // våning −1, 1 … 5 = SITE.blocks 'Hus C' base 0 + n × SITE.storey; −1 = GARAGE.floor (*guess*: equal storeys)
  labels: ['−1', '1', '2', '3', '4', '5'],
  slab: 0.25, ceilingTop: 2.7,
  band: { x0: -62.34, x1: -60.44, z0: 20.12, z1: 30.54 },
  stair: { top: 27.75, run: 29.7, well: [-61.44, -61.34], risers: 16, straight: 4, tread: 0.28, guard: 1.1 },
  car: { x0: -64.98, x1: -62.90, z0: 23.45, z1: 24.8 },
  lift: { side: 'e', front: -62.9, wall: -62.34, door: [23.7, 24.75], speed: 1.0, accel: 0.6, doorTime: 1.4, wait: 6, rescue: 0.25 },
  flatDoors: HOUSE_FLAT_DOORS,
  walls: [
    { ax: 'x', t: [-62.64, -62.34], a: [19.82, 22.9], s: [0, 5], holes: [{ a: [20.2, 21.0], h: 2.1, s: [1, 5], leaf: true, hinge: 'n', flats: [null, 'C1003', 'C1102', 'C1202', 'C1302', 'C1402'] }] },  // the hall's west wall north of the lift
    { ax: 'x', t: [-62.9, -62.34], a: [22.9, 25.3], s: [0, 5], holes: [{ a: [23.7, 24.75], h: 2.1 }] },                            // the lift's front wall: a doorway at every stop
    { ax: 'z', t: [22.9, 23.45], a: [-65.32, -62.9], s: [0, 5] }, { ax: 'z', t: [24.8, 25.3], a: [-65.32, -62.9], s: [0, 5] },   // the shaft's north and south walls
    { ax: 'x', t: [-65.32, -64.98], a: [22.9, 25.3], s: [0, 5] },                                                                    // … and west wall
    { ax: 'x', t: [-62.64, -62.34], a: [25.3, 30.88], s: [0, 5], holes: [{ a: [25.5, 26.4], h: 2.1, s: [1, 5], leaf: true, hinge: 's', flats: [null, 'C1002', 'C1101', 'C1201', 'C1301', 'C1401'] }] },  // west wall south of the lift
    { ax: 'x', t: [-60.44, -60.14], a: [19.82, 30.88], s: [0, 5], holes: [
      { a: [23.44, 24.6], h: 2.1, s: [0, 0] }, { a: [23.44, 24.92], h: 2.1, s: [1, 1] },                                     // −1: to the steel door, 1: into the lobby
      { a: [20.2, 21.0], h: 2.1, s: [1, 1], leaf: true, hinge: 'n', flats: [null, 'C1004'] },
      // #656: on våning 2–5 the north-east flat's door is at z 22.05 … 22.9 (vaning-2 … upstream architectural reference; våning 5: no calibrated sheet, the same as 4, *guess*), hinged at its south end
      { a: [22.05, 22.9], h: 2.1, s: [2, 5], leaf: true, hinge: 's', flats: [null, null, 'C1103', 'C1203', 'C1303', 'C1403'] },
      { a: [25.5, 26.4], h: 2.1, s: [1, 5], leaf: true, hinge: 's', flats: [null, 'C1001', 'C1105', 'C1205', 'C1305', 'C1405'] }] },
    { ax: 'z', t: [19.82, 20.12], a: [-62.64, -60.14], s: [0, 5], holes: [{ a: [-62.34, -60.44], h: 2.1, s: [0, 0] },       // north wall (−1: the corridor goes on)
      // #656: the fifth flat's door (C1005 / C1104 …) in the hall's north end, x −61.62 … −60.77 on våning 1–4 (the plans: hinged at its west end, swinging north into the flat); våning 5 *guess*
      { a: [-61.62, -60.77], h: 2.1, s: [1, 5], leaf: true, hinge: 'w', into: true, flats: [null, 'C1005', 'C1104', 'C1204', 'C1304', 'C1404'] }] },
    { ax: 'z', t: [30.54, 30.88], a: [-62.64, -60.14], s: [0, 5], holes: [{ a: [-62.34, -60.44], h: 2.4, s: [0, 0] }] },       // the stair's south wall (−1: the way through to the steel door, #654)
    // våning 1's lobby
    { ax: 'z', t: [23.0, 23.44], a: [-60.14, -57.54], s: [1, 1] },
    { ax: 'x', t: [-57.84, -57.54], a: [21.2, 23.44], s: [1, 1] },
    { ax: 'z', t: [21.2, 21.5], a: [-57.84, -53.34], s: [1, 1] },
    { ax: 'z', t: [24.92, 25.26], a: [-60.14, -53.34], s: [1, 1] },
    { ax: 'x', t: [-53.46, -53.34], a: [21.5, 24.92], s: [1, 1], holes: [{ a: [23.15, 24.05], h: 2.2 }, { a: [22.3, 23.15], h: 2.2, glass: true }] },
  ],
  floors: [{ r: [-60.44, -57.54, 23.44, 24.92], s: 1 }, { r: [-57.54, -53.34, 21.5, 24.92], s: 1 }],
  cap: [-65.32, -62.34, 22.9, 25.3],
  // #654: on −1 the stair is ONE straight flight in the east half (x −61.34 … −60.44) from the hall's south end (`foot`, the south wall's inner face) north to
  // the hole it climbs through in våning 1's floor (its north edge z = foot − (risers − 1) × tread = 26.79), so the west half stays a free lane
  // from the steel door `entryC` through the south wall's opening up to the hall and the corridor north. *guess*: the plan (vaning-m1) draws a lower flight
  // z 26.6 … 28 + a cupboard z 28.4 … 29.6 and a dashed gate at z ≈ 30.5, not enough to read a flight from; every number here is ours (a 0.25 m tread: steeper than the upper winders').
  lane: { foot: 30.54, tread: 0.25 },
  pit: [-62.34, -60.44, 26.79, 30.54],        // the stair well's footprint (+ the −1 flight's hole in våning 1's floor): a hole in the terrain mesh (the courtyard-level grass inside Hus C's footprint, y 0, would cover the flights below våning 1)
  entrance: { face: 'e', line: -53.4, door: [23.15, 24.05], side: [22.3, 23.1], height: 2.2, hinge: 'hi', cut: [22.3, 24.05], name: 'porten till trapphus C' },
  numbers: { x: -60.44, z: 21.52, dir: -1 },     // #656: clear of the north-east door (z 22.05 … 22.9 on våning 2–5) and its sign (north of it)
  lights: [[-59.0, 24.2], [-55.5, 23.2]],
};

export const INTERACTION_OUTLINE = { brightness: 1.12 };

export const LAUNDRY = {
drum: { radius: .16, depth: .30, shell: .012, centerY: .42, slots: 3 },
panel: { w: .26, h: .065, lift: .36, offset: .008, pickDepth: .02 }
};

// Full east-backdrop asset regression guard, including access/lawn, sign and clock instances (#136/#242).
// Not a measured physical-phone frame-time budget; future growth requires a new audit.
// #203's last reviewed checkpoint: 41,363 triangles / cap41,700, preserving337 headroom.
// #242 traces accepted subsequent geometry (+4,522) to45,885; cap46,222 retains that same337.
// One reviewed revision, not an automatic cap increase: docs/references/campus-budget/2026-11-03.json.
export const CAMPUS_LOD = { curve: 3, roofGrid: 2, maxTris: 46222 };

// Touch stick feel (upstream 211e0e9, original #1088; *guess* values tuned by eye): deflection r = distance / knob travel.
// Below `deadZone` nothing moves (a resting thumb never drifts); up to `full` the output rises along t^`curve`
// (fine walking near the centre), beyond it is 1 (full walking speed at the rim).
// Floating stick (#32, upstream touch.js at 1af9b39/211e0e9): a touch on the stick side (`zone` × the view width from
// the left edge, or from the right when the own layout is mirrored; the original's 0.45) places the base under the thumb;
// `follow`: a thumb dragged past the rim pulls the base along behind it (original #1088).
// Drag-to-look (upstream 211e0e9, original #1088): `sens` look units per CSS px (the previous fixed 1.3 in main.js, with
// look() turning .0026 rad per unit); `smooth` s is the time constant over which each finger movement is eased into the
// view per frame, evening out uneven touch-event timing (0 = raw, original 30 ms, *guess*). The total turn is unchanged.
export const TOUCH = { stick: { deadZone: 0.1, full: 0.9, curve: 1.5, follow: true, zone: 0.45 }, look: { sens: 1.3, smooth: 0.03 } };

export const PLAYER = {
eye: 1.62,
radius: 0.22,
walk: 1.6,
run: 3.2,
runOutdoor: 4.8, // public #241: +50% outdoors, explicit navigation guess
sprintStick: 0.95,
turnSpeed: 1.9,
crouchEye: 0.95,
crouchSpeed: 0.5,
mouseSens: 0.0013,
stepUp: 0.45,
headroom: 1.85,
hurdle: 0.22
};

export const ROOFS = { aloft: 2.0 };

export const STAIR = {
  aX0: 3.50,                 // bottom step (Entréplan plan)
  aZ: [6.72, 7.54],
  center: [4.645, 6.654],    // winder pivot (Övre plan plan)
  winderX1: 5.49,
  winderZ: [5.77, 7.54],
  bX1: 3.86,                 // top step (Övre plan stair outline) = hole.x0: the last riser is the slab edge
  bZ: [5.77, 6.60],
  treads: { a: 4, w: 8, b: 3 }, // guess (no stair drawing)
  treadSlab: 0.25,           // thickness of each tread under flight B and the winders (guess; flight A is solid)
  // Upstairs slab opening = stair outline on Övre plan.
  hole: { x0: 3.86, x1: 5.49, z0: 5.77, z1: 7.54 },
  // Entréplan's north wall steps back 12 cm here (plan.json; Övre plan draws the same spot as a closed shaft inside the
  // wall). The recess stays in the cupboard under flight B (cleaning.js); above the treads world.js closes it (#145).
  niche: { x0: 3.9814, x1: 4.5313, z0: 5.5844, z1: 5.7044 },
  railHeight: 1.1, // bofakta: H 1,1 m
  newel: 0.08,     // newel post at the railing's corner and ends, square (guess, Peab 3D plan shows heavier posts)
  // Handrails along the flights (#419, stairs.js `handrailRuns` / `buildHandrails`; no handrail detail for L1007 exists,
  // so every number is a *guess*; Peab's render of L1209's stair, upstream architectural reference, shows a
  // slim plain rail following the pitch). White like the railing (COLORS.rail, the light render), one merged mesh with
  // the railing's material. `outer` = one continuous rail on the wall side: the living-room wall along flight A, the
  // east party wall round the winders, the north wall along flight B (the wall faces from plan.json; `from` / `to` =
  // where the bottom / top wall ends: the living-room doorway, the upstairs hall's corner — the 0.3 m extensions are
  // cut short there). The railing's top round the opening is 1.3 m+ over flight B's nosings and none stands by flight A,
  // so the inner side gets one per flight too (the issue's rule): `innerA` on the Klk wall, `innerB` on the balusters
  // between the newels. In a dwelling one side would do (BBR 8:232); the second side is our choice.
  handrail: {
    h: 0.9,      // over the nosings, vertically (usual Swedish practice, guess)
    r: 0.02,     // Ø 4 cm round rail (guess)
    gap: 0.05,   // clear gap rail → wall (guess)
    ext: 0.3,    // horizontal extension past the bottom / top nosing (guess), less where the wall ends
    smooth: 0.15, // ± m the pitch line is eased over (the winders' outer goings differ from the flights')
    bend: 0.06,  // ± m the plan corners and the returns to the wall are rounded over
    bracket: { every: 1.0, drop: 0.06, r: 0.006, rose: 0.028, roseT: 0.008 }, // brackets ~1 m apart (guess)
    outer: { south: 7.604, east: 5.551, north: 5.704, from: 3.252, to: 3.802 },
    innerA: { face: 6.704, from: 3.352, to: 4.671 },
  },
};

// #293 (original #2071): visual assumptions for Hus L's existing 4 × 8 half-bond brick tile; no displacement.
// One packed linear texture: red = height, green = roughness; the original colour canvas is retained.
export const BRICK_SURFACE = {
  size: 512, columns: 4, rows: 8, jointPixels: 8, edgePixels: 2,
  mortarHeight: 0.22, faceHeight: 0.78, grainHeight: 0.025, bump: 0.0045,
  mortarRoughness: 0.97, faceRoughness: 0.90, grainRoughness: 0.025,
};

// #303 (original #2082): stationary wind ripples in world metres; artistic guesses, not measured flow or waves.
// Stationary lighting only: no displacement, texture or frame-time update.
export const RIVER_SURFACE = {
  waves: [[8.8, 3.1, 0.65, -0.37, 0.55, 0.035], [-4.6, 13.4, 0.4, 0.7, 0.45, 0.02]],
  distance: [12, 45], footprint: [0.035, 0.12], levelTolerance: 0.002,
  // #342 (original #2186): the sky in the water and ripples that drift with the current, all artistic *guesses* (no measured flow speed or reflectance).
  // `sky`: Fresnel-weighted reflection added to the indirect specular (no env map, no reflection pass, off when seen from below):
  // weight = f0 + (1 - f0) x (1 - cos)^power, times `gain`. This site has fixed daylight, so the reflected sky is its own: `horizon` = the scene's
  // background/fog colour (src/main.js), `zenith` = LIGHTING.sky.hemi.sky. `bank`: the mirror turns darker and green-tinted towards the shore
  // (|across| / half width from `from` to 1, up to `mix`), where the trees stand.
  // `flow`: the near-water ripples live in the river's own frame (chainage u, across v) and travel downstream (towards increasing path index, the
  // way SITE.river.fall drops) at 2 pi x `cycles` / `wrap` m/s (~0.4 m/s); the module's ripple clock wraps every `wrap` s, which is exactly
  // `cycles` whole wave-lengths for every wave, so the wrap is invisible: keep each wave's ku and c INTEGERS.
  // waves: [ku, kv, c, d, bend, gain] (rad/m along / across the flow, bend wobble). Slope bound = sum of gains.
  sky: { f0: 0.05, power: 4, gain: 2.6, horizon: 0xcbd9dd, zenith: 0xf1f7ff },
  bank: { from: 0.55, mix: 0.7, tint: [0.03, 0.05, 0.035] },
  flow: { cycles: 38, wrap: 600, waves: [[2, 9, 1, 3, 0.5, 0.04], [5, -3.4, 3, 0.7, 0.4, 0.025]] },
};

// #294 (upstream #2072): aggregate visual guesses, not surveyed wear or repairs.
export const ASPHALT_SURFACE = {
  size: 512, tile: 1.6, cells: 224, seed: 2072, colourVariation: 0.17,
  depth: 0.00045, roughness: [0.69, 0.88], snowRoughness: 0.7,
  broadStrength: 0.035, broadScale: [0.27, 0.19, 0.11, -0.31],
};

// #316 (original #2103, d9be131c): street wear on the local roads (src/streetwear.js), all *guess* (no survey of the real cracks, tracks or markings).
// `tracks`: two slightly darker, a touch smoother wheel tracks per lane (`gauge` m either side of the lane centre, Gaussian
// `sigma` m wide, `dark` share, `polish` roughness share); two lanes from `twoLanes` m road width, lane centres at a quarter
// width; `oil` = a faint darker strip on the lane centre; `vary` = slow tone change along the road (world noise `scale` m).
// `cracks`: per `cell` m world square a crack with probability `share` (length `length` m, `width` m, `dark`), wavy;
// `sealed` share of them filled with a wider glossy black bitumen band (`sealWidth`, `sealDark`, `sealRough`); `edge`:
// an intermittent wavy longitudinal crack `inset` m inside the road edge on `share` of its length. `paint`: zebra bars flake
// to the asphalt colour, the most where a wheel track runs (`base` + `track` share of the flake noise, `edge` softness).
// `patches`: extra repair rectangles [x, z, w, d] on the street-level asphalt (y 0, like SITE.street.patches) and their
// look (the asphalt aggregate, `tone` × colour, `roughness`). No new draws, textures, lights or passes; GPU-only cost.
export const STREET_WEAR = {
  tracks: { gauge: 0.78, sigma: 0.26, dark: 0.2, polish: 0.12, twoLanes: 5.6, oil: 0.06, oilSigma: 0.28, vary: 0.45, scale: 7 },
  cracks: { cell: 8, share: 0.42, length: [1.4, 3.6], width: 0.009, dark: 0.55, sealed: 0.4, sealWidth: 0.035, sealDark: 0.42, sealRough: 0.55, seed: 2103 },
  edge: { inset: 0.32, share: 0.38, width: 0.008, dark: 0.5, wave: 0.12 },
  paint: { base: 0.07, track: 0.55, sigma: 0.32, edge: 0.05, rough: 0.92 },
  patches: [[-44, -26.2, 1.0, 3.2], [24.6, -4, 2.6, 1.3], [-20.5, -28.6, 3.2, 1.0]],
  patch: { tone: 0.62, roughness: 0.75 }, // tone (linear) ≈ the old flat patch grey 0x45484b over the asphalt's 0x5d5f61
};

// #319 (original #2121, 36005ad1): cast-iron covers in the local streets and the courtyard (src/drains.js), flat geometry lying on the
// existing surfaces in one merged vertex-coloured mesh (one draw, no texture, no collision). Every size, colour, spacing and place is a
// *guess* (no drainage drawing): round manhole covers (`manhole`: cover radius `r`, a dark frame `rim` m wide round a `gap`, raised
// studs on a `cell` m grid) down the middle of the carriageway every `manholeStep` m; gully grates in the gutter (`gully`: `along` ×
// `across` m, a `frame`, `bars` slots across the gutter) against the kerb every `gullyStep` m on both sides (the far side `gullyPhase`
// of a step later); small square grates on three courtyard walks (`yard`: [x, z, yaw°]). A cover whose spot would touch a repair
// patch, a crossing or the island (`clear` m apart) or leaves its road moves along by the first free `shifts` m, else is
// dropped. `lift`: m over the road's ground (the asphalt lies 0.012 up, patches 0.016, zebra 0.018); `step`: the raised layer.
export const STREET_DRAINS = {
  rows: [
    { road: 'Sankt Lars väg', from: [-74, -27], to: [25.5, 92], manholeStep: 34, gullyStep: 22, gullyPhase: 0.5, across: 0 },
    { road: 'Karpvägen', from: [-75.8, -20], to: [-79.5, 48], manholeStep: 34, gullyStep: 22, gullyPhase: 0.5, across: 0 },
  ],
  manhole: { r: 0.31, gap: 0.01, rim: 0.07, cell: 0.06, stud: 0.55, edge: 0.03, segs: 24 },
  gully: { along: 0.56, across: 0.36, frame: 0.04, bars: 7, bar: 0.032, kerbGap: 0.02 },
  yard: { size: 0.32, frame: 0.03, bars: 5, bar: 0.026, at: [[-27.5, 18.5, 0], [-34.5, 30.5, 0], [-45.9, 36, 90]] },
  clear: 0.4, shifts: [1.5, -1.5, 3, -3, 4.5, -4.5],
  lift: 0.019, yardLift: 0.009, step: 0.003,
  // sRGB: frame / cover / raised studs and bars (worn bright) / the dark slots
  colors: { rim: 0x26272a, cover: 0x3b3c3e, raised: 0x5a5b5e, bars: 0x4b4c4f, hole: 0x0c0c0d },
  roughness: 0.5, metalness: 0.45,
};

// #317 (original #2105, 9113aa3 + #2118 dd9088d0): fallen autumn leaves on the outdoor ground (src/leaflitter.js): a fragment
// patch chained onto the lit ground materials (the lawns via grass.js; asphalt #294/#316, gravel #312, paving #296, kerbs,
// cobbles, the zebra's paint, the courtyard's paving/brick, the park's paths and the backdrops' access paths) draws small
// procedural leaves in two jittered world-space grids, `cells` m apart, each leaf `len` (half-length, share of a cell) × `wide`
// (of its length). Where they get smaller than a pixel (`aa` m per pixel: full detail below aa[0], only their mean tint from
// aa[1]) they fade to the same mean colour, so the far ground keeps the litter as a tint without shimmering. How much lies where
// comes from one small R8 density map over WALK (`cell` m texels, baked once on the first autumn month): a sparse patchy `base`
// everywhere, up to `tree` under each site crown (crown radius × `spread`, densest at the trunk) and a `kerb` band `width` m
// either side of the local roads' edges. `months`: the share of that full litter by month (none in summer, the snow months and
// spring; growing through the autumn), `colors` the month's [fresh, old] leaf tones (sRGB). `kinds`: how much of it each surface
// keeps (cars and brooms clear the asphalt; blades hide some on the lawn). `mulch`: past mulch[0] density the gaps fill with a
// broken brown layer up to mulch[1]. `rough`: the leaves' roughness. Phones (lowMemory) compile only the mean tint (`-lite`
// keys, no leaf shapes); the public has no quality levels, so desktop always draws the shapes. The street's own instanced
// pavement leaves (street.js, SITE.street.leaves) follow `months` too. The month comes from the public's seasons (?month=).
// All *guess*.
export const LEAF_LITTER = {
  months: { 9: 0.2, 10: 0.6, 11: 1 },
  colors: { 9: [0xc4b04c, 0x8c8a3e], 10: [0xdb9a2c, 0xa5462b], 11: [0xa86a31, 0x5e4229] },
  cells: [0.13, 0.17], len: [0.24, 0.34], wide: 0.5, aa: [0.012, 0.04],
  cell: 1, base: 0.14, tree: 1, spread: 1.25, kerb: 0.8, width: 1.1,
  kinds: { grass: 0.85, gravel: 0.8, paving: 0.9, asphalt: 0.55, paint: 0.45 },
  mulch: [0.45, 0.4], rough: 0.85, seed: 2105,
};

// #312 (original #2096, b0581f3): shared gravel surface (src/gravelsurface.js) for the courtyard gravel and the park's gravel
// paths (the original's boule-court move is not ported; the public court keeps its sand batch). One deterministic seamless
// `size` px map per `tile` m (world-metre UVs): `cells` stones across the tile (~12 mm pea gravel grains, *guess*), each its own
// brightness (± `stoneContrast`) and slight warm/cool tint (`stoneTint`), with darker fines (`fines`) between them, soft tone
// patches (`patch`, value noise over the tile) and a broad shader tone across tiles (`broadStrength` / `broadScale`). The map's
// linear mean is normalised to `mean` and materials divide their colour by it, so each surface's average colour is unchanged.
// `depth`: bump relief; `roughness`: stone top … fines; `snowRoughness`: winter. All values are visual *guess* values.
export const GRAVEL_SURFACE = {
  size: 512, tile: 0.9, cells: 72, seed: 2096, mean: 0.6, anisotropy: 4,
  stoneContrast: 0.45, stoneTint: 0.08, fines: 0.78, grit: 0.05,
  patch: { seed: 20961, contrast: 1.4, strength: 0.07, octaves: [{ cells: 3, amp: 1 }, { cells: 7, amp: 0.5 }] },
  depth: 0.0006, roughness: [0.78, 0.97], snowRoughness: 1,
  broadStrength: 0.05, broadScale: [0.43, 0.29, 0.17, -0.51],
};

// #296 (original #2074): artistic surface assumptions for the existing 40 cm patio slabs, not surveyed concrete profiles.
export const PAVING_SURFACE = {
  ppm: 160, slabs: 6, depth: 0.0015, bevel: 0.002, minBevelPixels: 1.25,
  faceRoughness: 0.93, groutRoughness: 0.99, snowRoughness: 0.95,
};

// #304: visual solar-cell/glass assumptions only; no verified manufacturer/module specification.
export const SOLAR_SURFACE = {
  colourSize:256, roughnessSize:128, seed:2083, moduleWidth:1.68, columns:10, rows:6,
  gap:.006, busbar:.003, busbars:3, frame:.015,
  topV:[.1875,.9375], flatV:.0625, baseRoughness:.375, sideRoughness:.3,
};

export const COLORS = {
  sky: 0xcfe0ec,   // horizon (fog); the sky above is a gradient, see surroundings.js
  wall: 0xf1f1ee,   // Väggfärg NCS S 0500-N (material choice)
  ceiling: 0xfbfbf9,
  floor: 0xc9a77c,
  tile: 0xd6d9da,
  cabinet: 0xe8ebec,
  counter: 0x5b5f62,
  appliance: 0xf7f7f7,
  porcelain: 0xffffff,
  frame: 0xf5f5f5,
  glass: 0xa9cce3,
  door: 0xf1f1ee,   // Innerdörr Stable GW / skjutdörrar NCS S 0500-N
  rail: 0xf4f4f1,   // stair railing: white balusters + handrail (Peab 3D plan of L1002–L1007)
  riser: 0xf4f4f1,  // stair risers and stringers, white (the treads use the floor's Ek Chalk parquet, #54)
  grass: 0x7fa65c,
  patio: 0xbdb7ab,
  hedge: 0x46703a,
  fence: 0xa7b6aa, // grey-green screen wall (skärmvägg) until #214; the walls now use SCREEN_WALL's board texture
  brick: 0x8a3b2a,
  mortar: 0xcfc6b8,
  balcony: 0x8fa396, // pinnaräcke grågrön (brochure)
  asphalt: 0x5d5f61,
  paving: 0xb9b4aa,
  water: 0x47657a,
  solar: 0x1d2735,
};

// #292 (upstream #2070): shallow ceramic relief; visual guesses in metres.
export const TILE_SURFACE = { depth: 0.0008, bevel: 0.0012, minBevelPixels: 0.75, groutRoughness: 0.96 };

// #291 (original #2069): visual timber/varnish assumptions, not measured oak finish data. Existing plank metres stay in FINISH/STANDARD.
export const PARQUET_SURFACE = {
  ppm: 300, boards: 6, lengths: 2, seed: 7, stagger: { one: .37, three: .53 }, anisotropy: 8,
  fibresPerMetre: 220, wave: [7, .0038, 19, 1.7, .0009], pathStep: 12, lineWidth: .65,
  dark: [120, 95, 70], light: [245, 229, 204], alpha: .14,
  forkEvery: 7, forkLength: .26, forkWidth: .075, forkSteps: 12,
  roughScale: .5, roughBase: 255, roughGrain: .012, roughWidth: 3.5,
};

export const FINISH = {
  // Parkettgolv Ek Chalk: white-stained oak. Colour from the swatch (avg 177/159/145, lifted
  // a little for the indoor lighting); 1-stav planks 18 × 200 cm (typical size — guess).
  parquet: { base: [204, 186, 170], width: 0.18, length: 2.0 },
  hallTile: { w: 0.6, h: 0.3, color: 0x7a7c7d },  // Granitkeramik City Amsterdam 30×60, rak
  wetTile: { w: 0.15, h: 0.15, color: 0x737577 }, // Granitkeramik City Amsterdam 15×15
  wallTile: { w: 0.4, h: 0.2, color: 0xf4f4f2 },  // Kakel vit matt 20×40, rak liggande
  splash: { w: 0.2, h: 0.1, color: 0xf6f6f4, grout: 0xc9cdcc, roughness: 0.82 }, // Stänkskydd vit matt 10×20,
  // halvt förband liggande, Kakelfog Sopro ljusgrå 16; roughness: a matt glaze (0.6 gave glare spots, #271)
  grout: 0xb9bbbb,
  kitchenFront: 0x8d9886, // Kökslucka Form Tall (grey-green shaker)
  counter: 0xc2c1bb,      // Laminatbänkskiva Delaware stone (kitchen + Tvätt)
  handle: 0x1a1b1c,       // Handtag Solo svart cc 128 / Köksblandare ARM184 mattsvart
  steel: 0xc3c7ca,        // Kyl & frys rostfri, ventilationsgaller, diskho Intra
  black: 0x141516,        // Ugn EOK8P2B0 Pure Black, mikro KMFE264TEX, häll EH60KB6BF
  laundryFront: 0xf2f3f1, // Lucka Arkitekt plus Frost (Tvätt)
  vanity: 0x4d4f51,       // Kommod Core Grip 60 / Core XS Grip 50, Carbon Grey
  chrome: 0xd7dadc,       // Rt2 blandare, takdusch Tvm 7200, duschset Rt 105, Alnön beslag
};

export const SKIRTING = { h: 0.07, t: 0.012 };

export const TILED_ROOMS = [
  { level: 0, name: 'Hall', x0: 0.2, x1: 2.1, z0: 0.3, z1: 3.1, floor: 'hallTile' },
  { level: 0, name: 'Tvätt', x0: 0.2, x1: 2.06, z0: 3.1, z1: 4.88, floor: 'wetTile' },
  { level: 0, name: 'Badrum', x0: 0.2, x1: 2.06, z0: 4.88, z1: 7.6, floor: 'wetTile', wallTile: 2.5 },
  { level: 1, name: 'WC/dusch', x0: 0.2, x1: 1.48, z0: 5.13, z1: 7.6, floor: 'wetTile', wallTile: 2.5 },
];

export const KITCHEN = {
  level: 0,
  room: 'Kök / matplats', // room name (room detection) for its light switch
  area: { x0: 3.4, x1: 5.6, z0: 0.4, z1: 5.5 },
  plinth: 0.1,
  baseTop: 0.9,          // top of base carcass; worktop 30 mm on top (bänkhöjd 0,93)
  worktop: 0.03,
  top: 2.25,             // top line of tall units and wall cabinets (guess)
  wallBottom: 1.45,      // underside of wall cabinets (guess, ~52 cm above the worktop)
  wallDepth: 0.35,
  // #319: the east run's corner wall cabinet door hinges at the corner (handle on its north edge, opens to the right);
  // the stop in degrees, before its face meets the return row's corner handle (~3 cm from the corner, 2.4 cm proud)
  cornerDoorMax: 42,
  hoodBottom: 1.6,       // underside of the hood (Spiskåpa Tango) under the hob cabinet
  hoodHeight: 0.08,
  // #1043 cosmetic dimensions (m, visual guesses, not manufacturer measurements).
  hoodDetail: { rim: 0.014, filterGap: 0.008, spotRadius: 0.014, spotInset: 0.065 },
  // the under-cabinet LED ("bänkbelysningen") and the hood's light (#221, #271): `pool` = the pool point light each
  // borrows, `out` m out from the wall (still under the wall cabinets / hood, so their fronts are not lit) and `y` m over
  // the worktop; weak, as it is close to the tiles (inverse square: 0.3 m away a strong one made blown-out spots); `wash` = the additive washes' opacity, `soft` = the metres at each end of a wash over which it fades out
  // (no hard edges where a run stops at the hood or a cabinet). Tuned on screenshots at 19:00 (the user's, #271)
  underLights: {
    // #285: one continuous strip `strip` m behind the cabinets' front edge; a weak pool light over the middle of each run
    // (two anchors: one light could not reach the sink), the even look from the washes; `spill` = how far the wash
    // reaches under the hood from a cabinet end, `endSoft` = the fade at the tall unit / freezer (tuned on screenshots, 20:00)
    bench: { pool: { intensity: 0.16, range: 2.5 }, out: 0.33, y: 0.45, wash: 0.45, strip: 0.05, spill: 0.12, endSoft: 0.06 },
    hood: { pool: { intensity: 0.25, range: 2.5 }, out: 0.3, y: 0.4, wash: 0.32 },
    soft: 0.18,
  },
  fridgeHeight: 1.86,    // Electrolux LRT7ME39X / LUS7ME28X: 186 cm
  grille: 0.06,          // ventilationsgaller rostfri (over fridge/freezer and microwave)
  sink: { w: 0.5, d: 0.4, depth: 0.19 }, // Diskho Intra Linea 5040, underlimmad; depth *guess* (typ. 18–20 cm, #122)
  hob: { w: 0.58, d: 0.52, t: 0.006, bevel: 0.0012, // Induktionshäll EH60KB6BF; bevel is a visual guess (#1043)
    // its four zones (#158) as [a, b, r] on the glass (a 0 = front edge … 1 = back, b 0 = north … 1 = south, r in
    // fractions of the width); the first is the big front one that glows. A typical 4-zone layout (guess).
    zones: [[0.33, 0.3, 0.2], [0.33, 0.75, 0.15], [0.74, 0.3, 0.15], [0.74, 0.74, 0.17]] },
};

export const KITCHEN_SOCKETS = { wall: 5.545, below: 0.08, plate: { w: 0.15, h: 0.08, t: 0.007 }, r: 0.02, pitch: 0.074,
  color: 0x1f2022, cupColor: 0x27282b, at: [{ id: 'coffee', z: 1.4 }, { id: 'hob', z: 2.86 }, { id: 'corner', z: 5.478 - 0.13 }],
  taken: { 'coffee-s': 'kaffebryggaren', 'corner-s': 'airfryern' } };

export const LAUNDRY_SINK = { w: 0.22, d: 0.36, depth: 0.15 };

export const LAUNDRY_CABINET = { depth: 0.35, y0: 1.49, y1: 2.2, units: 2, share: 2 / 3 };

export const VANITY_BASIN = { depth: 0.1 };

export const VISIT_UNITS = [
  { id: 'L1004', slot: 'L1004', plan: 'shared' }, // bofakta: 126 m², 5 rok, våning 1–2, uteplats 22 m²
  // #573: L1201, the west end flat of våning 3–4 (bofakta 2024-11-08: 99 m², 4 rok, 54 + 45 m², takterrass 12 m²), entered
  // from the loftgång. Its own sheet (src/l1201plan.js, the base plan with Allrum), placed at its slot's `ox` and the
  // upper flats' street face (`oz` = HUS_L.loftgangDepth).
  { id: 'L1201', slot: 'L1201', plan: 'L1201' },
];

export const L1201 = {
  levels: [{ name: 'Entréplan', rh: 2.5 }, { name: 'Övre plan', rh: 2.5 }],
  hole: { x0: 0.206, x1: 1.75, z0: 6.205, z1: 8.835 },
  stair: { x1: 1.75, x0: 0.266, z0: 6.205, z1: 8.091 },
  railing: { x: 1.75, z0: 7.15, z1: 8.835, h: 1.1 },
  // its handrails (#619): ours (STAIR.handrail, every size a *guess*) mapped onto its stair, at its own wall faces read off
  // l1201plan.js — `outer`: the wall between flight A and the void (south), the west gable round the winders (its upper
  // face, 6 mm in from the lower one), the wall north of flight B; `from` / `to` where the bottom / top wall ends (the
  // void wall's east end, the upper wall's east end); `innerA` on the Klk's south wall (its east / west end)
  handrail: { outer: { south: 8.091, east: 0.206, north: 6.205, from: 2.28, to: 2.095 }, innerA: { face: 7.21, from: 2.28, to: 1.107 } },
  // the sloping half wall along flight A and the winders (#624; plan wall `half: true` at z 8.091–8.195, x 0.2–2.28): Peab's
  // brochure (upstream architectural reference) shows it white, its top parallel to the stair and ending in a
  // vertical edge by the living room. `top` = its top over the treads' nosings (a railing height, *guess*: no section of it
  // in Peab's material); the wall stays solid for collision
  halfWall: { z0: 8.091, z1: 8.195, x0: 0.2, x1: 2.28, top: 1.0 },
  extDoorHead: 2.3,
  windows: [
    { level: 0, facade: 'north', x: 3.85, sill: 0.7, head: 2.3, transom: 0 },   // kitchen (HUS_L.street std: BH 0.7)
    { level: 0, facade: 'south', x: 1.455, sill: 0.8, head: 2.3, transom: 0 },  // living room (HUS_L.court.lower)
    { level: 0, facade: 'south', x: 3.845, sill: 0.6, head: 2.3, transom: 0 },
    { level: 1, facade: 'north', x: 1.61, sill: 0.7, head: 2.3, transom: 0 },   // Sovrum 1
    { level: 1, facade: 'north', x: 3.95, sill: 0.7, head: 2.3, transom: 0 },   // Sovrum 2
    { level: 1, facade: 'south', x: 1.16, sill: 1.2, head: 2.3, transom: 0 },   // over the void (HUS_L.court.upper)
  ],
  soffits: [{ level: 1, x0: 0.206, x1: 1.851, z0: 3.76, z1: 6.005, height: 2.2, extent: 'rooms' }], // the Klk "RH: 2,2m"
  kitchen: { level: 0, area: { x0: 2.8, x1: 5.4, z0: 2.9, z1: 6.15 }, layout: 'galley', tallDir: 'e', baseDir: 'w',
    tiled: [{ level: 0, name: 'Badrum', x0: 0.2, x1: 2.675, z0: 3.41, z1: 6.005, wallTile: 2.5 },
      { level: 1, name: 'WC/dusch', x0: 4.335, x1: 5.555, z0: 3.84, z1: 6.11, wallTile: 2.5 }] },
  dividers: [{ level: 0, x0: 1.108, x1: 2.36, z0: 1.575, z1: 1.695 }, { level: 0, x0: 3.445, x1: 4.766, z0: 6.11, z1: 6.205 }],
};

export const STANDARD = {
  parquet: { base: [204, 180, 146], width: 0.2, length: 2.2, staves: 3 }, // matt-lacquered oak, 3-stav (colour, board *guess*)
  sill: 0x9d968a,       // window boards: grey/brown limestone (colour *guess*)
  front: 0xf3f3f0,      // smooth white Marbodal fronts (white *guess*)
  appliance: 0xf6f6f4,  // white Electrolux appliances
  counter: 0xd9d8d3,    // worktop: light grey laminate (generic, *guess*)
  handle: 0xb9bcbf,     // brushed steel bar handles (generic, *guess*)
  splash: 0xf4f4f2,     // white splashback tiles 10 × 20 (generic, *guess*)
  wetFloor: { w: 0.1, h: 0.1, color: 0x9c9fa1 }, // grey floor tiles in the wet rooms (generic, *guess*)
  wetWall: { w: 0.2, h: 0.2, color: 0xf5f5f3 },  // white wall tiles (generic, *guess*)
  vanity: 0xf2f2ef,     // white vanity (generic, *guess*)
  // the shared plan's wet rooms (L1007's TILED_ROOMS rectangles, no hall klinker): floor tiles + wall tiles up to `wallTile`
  tiled: [
    { level: 0, name: 'Tvätt', x0: 0.2, x1: 2.06, z0: 3.1, z1: 4.88 },
    { level: 0, name: 'Badrum', x0: 0.2, x1: 2.06, z0: 4.88, z1: 7.6, wallTile: 2.5 },
    { level: 1, name: 'WC/dusch', x0: 0.2, x1: 1.48, z0: 5.13, z1: 7.6, wallTile: 2.5 },
  ],
  // kitchen: the plan's cabinet rectangles inside `area` (KITCHEN.area: the same sheet); wall cabinets over the long run
  // and a hood over the hob (not drawn on bofakta, a usual Peab kitchen: *guess*), bottom/top as L1007's KITCHEN
  wallCabinets: { depth: 0.35, bottom: 1.45, top: 2.25, hood: 1.6 },
  // shadows follow the visitor into a visited flat (main.js): the sun's shadow box is centred on it within `near` m
  near: 9,
  // draw calls (#574, visitunit.js `cull`): farther than `detail` m from its footprint only its walls, floors, ceilings and
  // window frames are drawn (no doors, fittings, glass); from inside our flat or under the ground none of it (our pick)
  detail: 12,
  // Public #288, original #1965: full parts near; merged inside until its dither fade ends. Visual distance guesses.
  lod: { near: 5, hysteresis: 0.5, start: 24, end: 28, startPhone: 9, endPhone: 12 },
};

export const AO = {
  floor: { strength: 0.4, radius: 0.2 },
  ceiling: { strength: 0.3, radius: 0.3 },
  // #1074: on the walls themselves — a band above the floor, one below the ceiling and a column down
  // each inner corner (multiplied together). Visual values, tuned by eye; `cutoff` = how many radii
  // out the overlay geometry reaches (past it the darkening is under 1 %).
  wall: {
    floor: { strength: 0.3, radius: 0.12 },
    ceiling: { strength: 0.25, radius: 0.2 },
    corner: { strength: 0.3, radius: 0.16 },
    cutoff: 5,
  },
};

export const TAP_LEVER = { seconds: 0.24, angle: 38, pickRadius: 0.075, pickHeight: 0.6,
  side: { height: 0.07, offset: 0.037, length: 0.085, radius: 0.0042 },
  top: { length: 0.075, width: 0.016, thickness: 0.005, height: 0.014 },
  joint: { radius: 0.0135, length: 0.02, segments: 18 } };

export const LIGHTING = {
// Static daylight (#16, from original e77fe5e2 LIGHTING.sky, src/main.js). This view has no day cycle and no shadow map,
// so the sun lights every surface facing it, indoors too. Balanced instead of copied: less flat ambient/fill and a
// stronger sun, scaled so rooms keep about the same mean brightness. Sunlit vs shaded brick 1.07 -> 1.29 in the
// street/courtyard views; L1007 rooms within ~2 % and sun-facing inner walls +1 %. Was hemi 2.6, ambient 1.3, sun 2.6,
// fill 0.8. Tuned by mean luminance in Chrome; *guess*.
sky: {
    hemi: { sky: 0xf1f7ff, ground: 0xabb69a, intensity: 3.0 },
    ambient: { color: 0xfff5e7, intensity: 0.75 },
    sun: { color: 0xffefd8, intensity: 5.25, pos: [-20, 50, 25] },
    fill: { color: 0xe2edff, intensity: 0.5, pos: [10, 15, -20] },
},
pool: 4,
switchHeight: 1.05,
ceiling: { intensity: 2.4, range: 6, color: 0xffe2b8 },
spots: { intensity: 2.0, range: 4, color: 0xfff0dc },
pendant: { intensity: 2.2, range: 5, color: 0xffd9a8 },
floorLamp: { intensity: 1.6, range: 5, color: 0xffd59a },
mirror: { shade: 0.3, reflect: 0.85, glass: { emissive: 0x262626, roughness: 0.3 }, light: { intensity: 0.9, range: 3, color: 0xfff1de } },
auto: { on: 0.3, off: 0.4, fade: 1 },
poolFade: 0.4,
poolPick: { otherRoom: 3, hidden: 6, stick: 1.5, behind: 1.6, near: 1.5 },
wash: { rays: 192, facade: [0.465, 12.234] },
wetRooms: ['Badrum', 'WC/dusch'],
manual: [
    { level: 0, room: 'Hall', x: 1.95, z: 0.465, normal: [0, 1] },          // by the front door
    { level: 0, room: 'Kök / matplats', x: 2.15, z: 1.65, normal: [1, 0] },  // under the wall shelves
    { level: 0, room: 'Vardagsrum', x: 3.4, z: 7.8, normal: [0, 1] },
    { level: 1, room: 'Hall', x: 2.65, z: 5.13, normal: [0, 1] },           // between the bedroom doors
    { level: 1, room: 'Klk', x: 4.85, z: 4.28, normal: [0, 1] },
    { level: 0, room: 'Klk', x: 3.35, z: 5.55, normal: [-1, 0] },        // outside, by the door (it spans the whole Klk)
  ]
};

// Aerial perspective (public #314, from original #2100 c54c3b6, src/aerialhaze.js): the distance fog's colour and curve. Same
// artistic *guesses* as the original (not measured). `blue` multiplies the (linear) fog/background colour for the mid-distance
// haze (peak at half fog; full fog stays the flat background colour so far silhouettes melt into it); the fog curve between near
// and far blends three's smoothstep towards a normalised exponential of steepness `k` with weight `w` (this static view is always
// a clear day: `clear.w`). Not applicable here: `scatter` (the original's sky-shader halo round a low sun; amount 0, as this
// view's background is a flat colour and its fixed sun is high, so a warm term would only part the haze from the sky) and the
// weather (`overcast`, `overcastBlue` kept only because the shared module reads them).
export const HAZE = { blue: [0.6, 0.76, 1.08], overcastBlue: 0.8, scatter: { color: [1, 0.86, 0.66], amount: 0 }, k: 2.2,
  clear: { w: 0.35 }, overcast: { w: 0.85 } };

// Shared clipped hedge relief and colours; all visual assumptions, reviewed from upstream #1143.
export const HEDGE = {
  bumpScale: .32, fineScale: .11,   // dent noise wavelengths (broad lumps, small tufts)
  outward: .72,                     // noise level at the clipped face: dents go mostly inward (the outline stays in the footprint)
  footRise: .14, footPinch: .14,    // the bottom 14 % of the height pulls in by up to 14 % (bare stems under the foliage)
  footShade: .45, footDark: .5,     // the lower 45 % darkens towards half brightness at the ground
  dentShade: .8, topLight: 1.08, topWarm: 1.04, // dents darker, the sunny top a little fresher and warmer
  tone: .22, toneScale: 5, patch: .14, // slow per-hedge tone (≈ 5 m), smaller patches (0.5 m)
  stemRise: .4, stemDensity: 9, stemColor: 0x6b5236, // brown stems in leaf gaps in the lower 40 %, ~9 per m
  topRise: [.3, .85],               // upstream #2094: the top's fresher tone fades in with the normal's y over this range (was a hard step at .5)
};
// Upstream #2094 (#310): leaf clumps on the clipped hedges (src/hedgeclump.js, fragment only, all *guess* from photos of clipped box/privet):
// rounded clumps in the leaf UV (m), darker crevices between them, darker still near the ground, lighter clump crowns on top.
export const HEDGE_CLUMP = {
  size: { boxwood: .13, patio: .21 }, // clump diameter (m): small-leaved box vs broader privet/hornbeam
  jitter: .85,                        // cell-point jitter (1 = fully random Worley points)
  edge: .5,                           // soft crevice width as a share of the clump size (F2 − F1): wide, so clumps read rounded, not cracked
  creviceDark: .6, lowDark: .72,       // crevice brightness; near the ground (hedgeLow) multiplied again by lowDark
  dome: .25, top: .1,                 // clump-centre lift; extra lift on upward faces
  bump: .022,                         // relief for the normal (m-ish, like bumpScale)
  fade: [16, 34], aa: [.25, .6],      // fade to the mean tone with distance (m) and once a clump spans only ~2 px
};
export const PATIO = {
hedge: { height: 1.1, rounding: .065, footScale: .86, topNoise: .03, waveLength: .8,
    color: 0x78a64b, texturePeriod: .48, bump: .012, roughness: .95, segments: 2, cell: .14, dent: .07 },
paving: { slab: 0.4, joint: 0.008, color: [184, 181, 175], jointColor: '#6f6b65' }
};

export const NEIGHBOR_OPENINGS = {frame: .06, depth: .1, sash: .045, sashDepth: .04, sashOut: .03,
  // #569: ABC trim divisions follow the existing facade atlas; depths are illustrative.
  site: { frame: .05, sash: .025, gasket: .008, paneOut: .032, sashOut: .04,
    frameOut: .025, frameDepth: .045, division: .62, transom: .78, frameColor: 0xf0efeb },
  gasket: .006, gasketColor: 0x202626, gasketRoughness: .85, patioRail: .07, patioBottom: .1, floorTolerance: .12,
  reflectionSize: 128, glassColor: 0x65818b, roughness: .07, metalness: .45, clearcoatRoughness: .04,
  sky:'#87b5d3',horizon:'#e1e8e5',ground:'#657567',groundDark:'#303e37',silhouette:'#637e83',
  reflectionDay: 1.4, reflectionNight: .12, hinge: .012, hingeHeight: .085, hingeYs: [.25,1.05], hingeTop: .2, hingeZ: [-.04,-.025],
};

// Original #2087 (47d8827): calm per-pane variation of opaque façade glass (src/glasspanes.js), baked once into vertex
// colours at build: `lightness` ± share of brightness and `tone` ± blue/warm shift picked per pane from a hash of its
// position, `gradient` the vertical brightness spread inside a pane (top lighter, as the sky reflects in the upper part),
// `sky` the share mixed towards `skyColor` at a pane's top. `paneMax` (m): a larger geometry is a merged batch and is
// varied per triangle. `near`: neighborGlass() (exterior.js Hus L, surroundings ABC, school/Karpvägen), whose envMap
// already gives the sky; `far`: the plain backdrop glass (sitebackdrop/southbackdrop). All *guess* values.
export const GLASS_PANES = { paneMax: 4,
  near: { lightness: .14, tone: .06, gradient: .3, sky: .1, skyColor: 0xc4d8e4 },
  far: { lightness: .14, tone: .06, gradient: .3, sky: .22, skyColor: 0x9fb8c6 },
};

// Original #2180 (dd7e6697): a fake room behind the neighbours' near window glass (src/interiormap.js, one fragment patch of the existing
// neighborGlass material + a few per-vertex numbers baked at build; no texture, draw, light or per-frame work). All *guess*
// values (nothing measured; the rooms are invented): `depth` room depth behind the pane (m), `sill` pane bottom above the floor
// (full-height glass doors: `doorSill`, panes taller than `doorMin`), `height` floor to ceiling, `margin` extra room width
// beyond each pane edge, `kinds` the window dressing with its `share` and `cover` range (curtains: the width share drawn in from
// EACH side; blind / roller: the height share drawn from the top; sheer: the whole pane, semi-transparent). `palette*` linear
// colours picked per room. `day` interior brightness at noon, `night` the faint level in the dark (lit windows come from
// the additive window quads in surroundings.js buildWindowLights, `glow*` shapes those so a lit window shows lamp light and drawn curtains instead of a flat square),
// `strength` the share of the glass showing the room at normal incidence (less at grazing angles, where the sky reflects).
export const ROOM_MAP = {
  depth: [2.8, 5.2], sill: [0.8, 1.0], doorSill: 0.05, doorMin: 1.7, height: [2.45, 2.6], margin: [0.1, 1.5], minPane: 0.25, maxThickness: 0.3,
  kinds: [
    { name: 'open', share: 0.2, cover: [0, 0] },
    { name: 'curtain', share: 0.3, cover: [0.12, 0.42] },
    { name: 'blind', share: 0.25, cover: [0.2, 0.95] },
    { name: 'sheer', share: 0.15, cover: [1, 1] },
    { name: 'roller', share: 0.1, cover: [0.45, 1] },
  ],
  paletteWall: [[0.55, 0.5, 0.42], [0.5, 0.52, 0.5], [0.58, 0.52, 0.45], [0.45, 0.5, 0.55], [0.6, 0.58, 0.55], [0.5, 0.42, 0.38]],
  paletteFloor: [[0.28, 0.18, 0.1], [0.38, 0.28, 0.17], [0.18, 0.13, 0.1]],
  paletteFabric: [[0.75, 0.72, 0.65], [0.55, 0.6, 0.6], [0.62, 0.45, 0.4], [0.45, 0.5, 0.62], [0.8, 0.8, 0.78], [0.35, 0.4, 0.33], [0.7, 0.62, 0.4]],
  day: 0.5, night: 0.035, strength: 0.88, glow: { base: 0.5, lamp: 0.55, floor: 0.45, curtain: 0.4 },
};

// Original #2088 (0c5f4a5): roof surface realism. One small shared neutral-grey map (`size` px square, `panels` roof strips
// across it) multiplies every roof colour: a raised seam per strip (dark shadow line, light lip), slightly different strips,
// low-frequency weathering mottle and faint rain streaks along the fall line. The materials' colour is scaled by 1 / the
// map's linear mean, so a roof's average colour (and every far, mip-mapped view) stays what it was. `kinds`: m between seams
// across the fall line and m of map along it. metal = standing-seam sheet (falsad plåt, the common 600 mm c/c; *guess*),
// felt = roofing-felt strips (takpapp, 1 m rolls; the Å-husen and Hus L, Peab's Q&A: papp). Seams follow each face's fall
// line (from its own normal); a face flatter than `flat` (horizontal normal share) has no known fall and lays its strips
// along world x (*guess*). `anisotropy`: sampling of the grazing walk-view angle. Visual *guess* values (src/roofsurface.js).
export const ROOF_SURFACE = { size: 128, panels: 8, seed: 2088, anisotropy: 4, flat: 0.01,
  base: 206, strip: 10, seamShadow: 56, seamLip: 32, seamBack: 14, mottle: 20, mottleCells: 4, streak: 10, streakCells: 32,
  kinds: { metal: { seam: 0.6, length: 6 }, felt: { seam: 1.0, length: 9 } } };
// Public #309 (original #2089): matt, lightly brushed / powder-coated metal on outdoor railings (src/railmetal.js, a
// fragment-only patch of the existing materials; no texture, draw, uniform or per-frame work). All *guess* values from the
// look of painted steel railings, nothing measured. `roughness` the new base of the railing materials (was 0.45–0.6),
// `streak` ± roughness of fine brush lines `streakFreq` per metre across a rail, `mottle` ± roughness and `tint` ±
// brightness of a soft powder-coat cloudiness `mottleFreq` per metre; both fade to their mean once a line/cloud gets
// smaller than ~a pixel (screen derivatives), so nothing sparkles at distance. `far`: roughness rises towards this from
// `near` to `farAt` m (thin rails then keep a broad, calm highlight). `rim` the share of the ambient/sky light added as a
// discreet edge light at grazing angles (power `rimPower`); it follows the ambient light, so it fades at dusk and night.
// `saturation` [from, to]: the patch acts only on low-saturation colours (steel/grey/white), so a vertex-coloured batch
// that also holds wood or a green bin (the bus stop) keeps those as before.
export const RAIL_METAL = { roughness: .58, streak: .07, streakFreq: 240, mottle: .06, tint: .035, mottleFreq: 2.2,
  near: 6, farAt: 40, far: .78, rim: .16, rimPower: 3, saturation: [.35, .55] };

// #313 (original #2098): weathered outdoor bench slats (src/benchwood.js; the courtyard's park and pergola benches, the bus stop's bench).
// Every value is a *guess*, tuned by eye against ordinary weathered park benches, nothing measured. Grain: dark lines
// `grainFreq` per metre across a slat (across its width and thickness), wobbling `wobble` periods over `wobbleFreq` per
// metre along it, darkening by up to `grain`; a slow lighter/darker streak `streak` along the slat; all fade to their mean
// once a line is smaller than ~a pixel. `weather` the share pulled towards a cool grey of the same brightness (`grey`
// = the grey's RGB tint), varying ± `weatherVary` along a slat. `wear`: up to this much lighter (`wearLift` × the
// colour + `wearAdd`) within `edge` m of a slat's long edges, broken up `wearFreq` per metre along it. `roughness`: the
// bench wood's minimum roughness (dry, matt timber), its metalness 0 (the bus stop's mixed batch has 0.2). `seedSpan` m
// between two slats' along-coordinate offsets (8 offsets in turn; > the longest slat, the pergola benches' ~6.9 m planks).
export const BENCH_WOOD = { grainFreq: 120, wobble: 1.6, wobbleFreq: 1.3, grain: .22, streak: .06, weather: .28,
  weatherVary: .08, grey: [1, 1.01, 1.04], wear: .55, wearLift: 1.12, wearAdd: .05, edge: .006, wearFreq: 3.1,
  roughness: .86, seedSpan: 8 };
// Public #311 (original #2095): rendered (putsade) façade realism: Hus L's white render (exterior.js `renders`) and the Å-husen A/B/C's white
// loggia / recess walls (surroundings.js loggias). One small shared linear map (`size` px square over `tile` m of wall,
// world-projected per face) packs a fine render grain as bump height (R) and a slight roughness variation (G), and a second
// small sRGB grey map gives the same grain a faint albedo (`albedo`: base grey, ± `grain` from the height, ± `mottle`; the
// sun-less north façades show only this). Colour is divided by the albedo map's linear mean and roughness by the mean G, so
// the façades' average colour and roughness stay. `height`: fine sand grain (3 × 3 smoothed white noise), sparse small pits
// (`pits` = share of texels, `pit` deep) and a faint mottle (`mottleCells` periodic cells). `bump`: three's bumpScale (a
// per-pixel height gradient, so it fades with distance as the mipmaps flatten the grain). Dirt (`sill`, `plinth`):
// faint streaks under window sills (from the flashing's / frame's underside `length` m down, darker under the sill ends,
// `step` m between streak columns) and a soft splash band `height` m over the floor at the foot of a render wall; both are
// extra vertex-coloured strips `off` m in front of the wall in the same mesh (no new draw), `dark` = the strongest darkening,
// tinted slightly brown (`tint`: per-channel weights). All values are visual *guess* values; no source gives the render.
export const RENDER_SURFACE = { size: 128, tile: 0.5, seed: 2095, anisotropy: 4, bump: 0.1,
  height: { grain: 0.5, pit: 0.35, pits: 0.03, mottle: 0.06, mottleCells: 4 }, albedo: { base: 232, grain: 9, mottle: 2 },
  roughness: { mean: 0.86, spread: 0.05 },
  sill: { length: 0.55, step: 0.11, dark: 0.16, ends: 1.5, mid: 0.45, off: 0.004 },
  plinth: { height: 0.3, step: 0.16, dark: 0.11, mid: 0.4, off: 0.002 },
  tint: [1, 1.06, 1.18] };

// original #2122: moss / algae low on shaded, north-facing walls (src/shademoss.js): a fragment-only colour detail chained onto the
// existing wall materials (Hus L brick, the Å-husen A/B/C brick façades, plinths and white render, the brick retaining walls
// and the park stairs). Faces count by their world normal: `north` = smoothstep of −normal.z (north is −z), so east/west/south
// faces get none; `vertical` fades it out on tops and soffits (|normal.y|). `band`: the patchy band's mean top in m above the
// ground in front of the face (baked per vertex at build, `reach` m out along the normal, ground looked up on a `grid` m
// lattice); its top is ragged by the noise (`scale`: patch / fine cells in m, `cover`: the noise's smoothstep, so it is
// patches, not a strip). `joints`: mortar joints (low bump height, or a light map texel = mortar) carry a thinner green up to
// `height` m, darker (`joints.dark`: light mortar must not turn lime). `strength`: the strongest mix towards the moss tone;
// the tone is `hue` (linear, normalised to unit luminance; a muted olive/grey-green) × the surface's own luminance × `dark`,
// so a façade's mean tone moves by well under 2 % (shademosstest). `rough`: how far the moss pushes roughness towards 1.
// Phones (lowMemory) get none (no shader variant, no attribute). All values are visual *guess* values; no source describes
// moss on Kv. Lunden.
export const SHADE_MOSS = { north: [0.25, 0.75], vertical: [0.5, 0.8], band: 0.6, scale: [0.85, 0.21], cover: [0.4, 0.68],
  joints: { height: 1.3, amount: 0.4, dark: 0.6, bump: [0.3, 0.45], map: [0.25, 0.42] }, strength: 0.65, dark: 0.78,
  hue: [0.82, 1.09, 0.67], rough: 0.5, reach: 0.3, grid: 0.25, offset: 100 };

// #321 (original #2123): a thin snow cap on narrow upward-facing outdoor surfaces in the snow months (src/snowcap.js): window
// sill flashings, roof cappings and copings, railing top rails, benches, loggia slabs and parapets. A fragment step in the
// existing materials gated by one shared uniform (0 outside SEASON.snowMonths). `up`: smoothstep of the world normal's y
// (1 = facing straight up), so walls get none and a slope steeper than about 50° fades out. `scale`/`patch`: a world-xz noise
// (m) that thins the cap in places (a patch share of up to `patch`). `strength`: the strongest mix towards `color` (sRGB hex,
// a cold white); `rough`: the snow's roughness, metalness goes to 0 under it. Phones (lowMemory) only get it in materials that
// already carry their own compile step (rails, benches): no new program for a plain material. All values are *guess*.
export const SNOW_CAP = { up: [0.55, 0.85], scale: 0.45, patch: 0.35, strength: 0.92, color: 0xf4f7fa, rough: 0.9 };

// #1076: Hus L's façade windows sit in brick (or render) reveals with a sheet-metal sill flashing, as on Peab's
// courtyard illustration (docs/peab/hus-l-gardsfasad-illustration.png, not dimensioned). `frame` = the window frame's
// centre behind the façade face: L1007's own frame position (world.js), kept so the blinds and window boards inside stay
// where they are; the neighbours' windows are set back to the same plane. `frameHalf` = half the frame's depth (world.js
// addWindowFrame, NEIGHBOR_OPENINGS.depth): the visible reveal is frame − frameHalf deep. `pocket` = how far the
// neighbours' simplified masses leave the reveal open (to the frame's back face), `margin` its clearance round the hole.
// `sill`: the flashing (plåt; the illustration shows light sills, not a rollskift) `out` beyond the façade, `drop` below and
// `rise` above the opening's bottom, `ear` past each jamb. `inset`: L1007's own reveals sit this far inside its wall faces
// (no coplanar flicker); `visitGap`: a visited upper flat's own sheet stops short of the courtyard façades (L1201: 11.099
// vs 11.129 m deep, src/l1201plan.js), its reveals reach that much further. Every size is a *guess*: Peab's material
// gives no reveal or flashing details.
export const HUS_L_REVEAL = { frame: 0.1, frameHalf: 0.05, pocket: 0.15, margin: 0.01, inset: 0.002, visitGap: 0.03,
  sill: { out: 0.045, drop: 0.035, rise: 0.012, ear: 0.02 } };

export const SHOWER_FITTINGS = {
  hoseSegments: 48, hoseRadius: 0.007, safetyColor: 0xbf2d24,
};

// Floor drains in the wet rooms (original #1072): a square stainless grate in a frame, flush-looking on the tiles. Peab's material
// gives no drain model or position, so every value is a *guess* (a usual Swedish 200 mm drain frame with a ~150 mm grate).
// `size` = frame outer edge, `grate` = grate/recess edge, `bars` = slots' bars across the grate, `h` = how far the frame
// stands above the floor tiles (visual only: the collision floor stays flat). Showers get theirs at `shower` (fractions of
// the plan's shower rectangle, 0.5 = centre); rooms with machines but no shower get one `laundryGap` m in front of the
// washer/dryer run, centred along it.
export const FLOOR_DRAIN = { size: 0.2, grate: 0.15, bars: 8, h: 0.005, shower: { u: 0.5, v: 0.5 }, laundryGap: 0.35 };

// Bounded startup data recovery, adapted from original issue #1065; safeguards, not device measurements.
// stepYield (#39, from the original's d9d9abb, *guess*): longest wait for a frame after a loading step, so a throttled tab
// is not held up. stallSeconds (#39, from 397d1cd, *guess*): one step lasting this long shows "Det här tar ovanligt lång
// tid" with Försök igen (literal stallMs in index.html); well above a normal phone "Bygger huset".
export const STARTUP = { pointCacheEntries: 32768, // #246: bounded transient build table; no coordinate rounding or persistent data
  dataTimeout: 5000, planTimeout: 15000, dataAttempts: 2, retryDelay: 250, stepYield: 50, stallSeconds: 40,
  // #170 (from lunden-3d-apartment e649a763/#1627 and d46872fc/#1630, *guess*; literals in index.html's guard): a failed main module
  // import is retried importRetries times (new URL) after importRetryDelay ms, then the page reloads once per importReloadWindow ms
  // before the error view. A hung import fails when no request finishes for importStallTimeout ms (slow 3G still finishes files).
  importRetries: 1, importRetryDelay: 3000, importReloadWindow: 300000, importStallTimeout: 30000 };

// Clock readability proportions are visual assumptions; original tower dimensions remain unchanged.
export const TOWER_CLOCK = {
  textureSize: 256, segments: 32, dialOffset: .06, handOffset: .11, handSeparation: .005,
  hourLength: .56, minuteLength: .84, hourWidth: .18, minuteWidth: .12,
  tickRadius: .91, tickLength: .17, tickWidth: .045, numeralRadius: .54, numeralSize: .36,
};

// Distant ground shadows (#1079, src/groundao.js): the sun's shadow box only covers ±14 m round its target, so trees and
// façades further away get a baked soft darkening on the ground instead — a disc under each tree and a thin band along
// each wall foot, one multiply-blended mesh. All values are visual choices (*guess*, tuned by eye on screenshots).
// `tree`: darkening at a crown's centre (0 = none, 1 = black), `bare` its share left in winter (bare branches: × leaves),
// `spread` × the crown's radius for the disc's radius, `rings` / `segs` its polar grid; `wall`: darkening at the wall foot,
// `width` m of the band, `step` m between its vertices along a wall; `lift` m over the ground; `maxStep` m: triangles that
// would bridge a height jump (a retaining wall, the box edge) are dropped; `fade`: the shadow map's texture-space edge
// distance (0 = its centre, 1 = its rim) over which the baked shadows fade in, so nothing is darkened twice.
export const GROUND_AO = {
  tree: 0.65, bare: 0.3, spread: 1.15, rings: 3, segs: 12,
  wall: 0.5, width: 1.0, step: 3,
  lift: 0.03, maxStep: 0.45, fade: [0.72, 0.95],
};

// #1077: Hus L's downpipes (exterior.js downpipes). Peab's courtyard illustration (docs/peab/hus-l-gardsfasad-illustration.png,
// not dimensioned) shows dark pipes in the seams between the brick volumes and beside the core's raised part; nothing on the
// street side is drawn. Every number here is a *guess*: pipe radius `r`, axis `standoff` m out from the brick, `sides`;
// each pipe stands `offset` m from its seam (the strip boundary between two flats: `between`, 'core' for the stair core)
// on `side` (−1 west, +1 east; clear of the patio screen walls on the party lines); `loft`: `loftOffset` m beside the east
// wall of L1205's loft over the lift (#349), from its roof down. Street pipes drain the loftgång deck (from under its fascia), the
// courtyard ones the roof terraces (a rainwater head `head` under the parapet's coping); clips every `clip` m; at the
// ground a `shoe` (utkastare) bends `out` m away from the wall over its last `h` m. A pipe closer than `clear` m to a
// window, door, portik or wall light is left out (a console warning). They join the wall lights' dark housing mesh
// (no extra draw call); collision: a thin box round the foot only.
export const HUS_L_DOWNPIPES = {
  r: 0.05, standoff: 0.1, sides: 8, offset: 0.3, loftOffset: 0.12, clear: 0.12, clip: 1.8,
  head: { w: 0.24, h: 0.22, d: 0.2 }, shoe: { h: 0.3, out: 0.22 },
  street: [{ between: ['L1002', 'L1003'], side: -1 }, { between: ['L1004', 'core'], side: -1 }, { between: ['core', 'L1005'], side: -1 },
    { between: ['L1006', 'L1007'], side: -1 }],
  court: [{ between: ['L1002', 'L1003'], side: -1 }, { loft: true, side: 1 }, { between: ['L1006', 'L1007'], side: -1 }],
};

// FTX ceiling valves (#1080, src/world.js `ceilingVents`): Peab names a "lägenhetsaggregat typ FTX" with mechanical supply
// and extract air (the information brochure and the Q&A, see #1080) but no sheet shows the valves, so every value here is
// a *guess*: a white round disc valve (a usual Ø125 duct: a ~Ø160 collar on the ceiling, a disc hanging below it on a
// neck), supply air in the bedrooms and living rooms (`supply`, room-name prefixes), extract air in the wet rooms, laundry
// and kitchen (`exhaust`). One per room, placed automatically from the room's centre (where a ceiling lamp would hang):
// `offsets` m away, first towards the flat's middle (away from the façade), then along it, then diagonally, then towards the façade —
// the first spot that keeps `wall` m from every wall (clear of the ceiling's contact shadow, AO.ceiling), `cabinet` m from
// fitted cabinets (the kitchen hood, wall cabinets, wardrobes), `lamp[0]` m from the room centres and the wet rooms' spots / the laundry's globe (`lamp[1]` where no spot keeps that),
// `hole` m from the stair opening and does not straddle a soffit's edge (`soffit`). Sizes in metres.
export const VENTS = {
  supply: ['Sovrum', 'Vardagsrum', 'Allrum'],
  exhaust: ['Badrum', 'WC/dusch', 'Tvätt', 'Kök / matplats'],
  collar: { r: 0.08, h: 0.01 },                            // the ring against the ceiling (its top 2 mm under the ceiling plate)
  neck: 0.045,                                             // the neck's radius between the collar and the disc
  disc: { supply: { r: 0.068, h: 0.008, gap: 0.012 }, exhaust: { r: 0.055, h: 0.01, gap: 0.02 } }, // the disc: radius, thickness, gap under the collar
  cap: { r: 0.55, h: 0.004 },                              // the raised centre of the disc (fraction of its radius, thickness)
  color: 0xf8f8f6, roughness: 0.45,                       // white plastic, a touch whiter and glossier than the painted ceiling
  slot: 0x8d908f,                                          // the shadowed slot round the neck (vertex colour, no extra material)
  segments: 24,
  offsets: [0.8, 0.6, 1.0, 0.45, 1.2, 0.35],
  wall: 0.25, cabinet: 0.12, lamp: [0.4, 0.25], hole: 0.3, soffit: 0.05,
};

// Own touch layout (#30, from upstream 1af9b39 / original #1090; src/touchlayout.js; *guess* ranges chosen by eye):
// size factors for the buttons (0.8 keeps the 56 px action row at about 45 px) and the walking stick, opacity so a
// control never vanishes, the largest offset from its slot (× the screen's short side), and px kept clear of the
// safe edges and the top controls.
export const TOUCH_LAYOUT = { buttonScale: [0.8, 1.6], stickScale: [0.7, 1.5], opacity: [0.3, 1], maxOffset: 3, margin: 4 };

// #35 (from the original's PATIO_DECOR at 2190e17, original #888/#1120): generic furniture on the neighbours'
// ground-floor patios on Hus L's back (src/patiodecor.js, models in src/outdoordecor.js; decoration only). EVERY style,
// colour and position is a *guess* — no neighbour's patio is documented. The `styles` are dealt out over the patios in a
// seeded shuffle (`seed`; all different while there are enough); each layout picks its colours from `palette`, may be
// mirrored across the free zone and shifts up to `jitter` m. L1007 is skipped: the shown flat stays unfurnished.
// Local frame: u m east of the unit origin ox, v m south of the south façade D. The patio door (u 0.95–1.87, `door.depth`
// out) and the passage to the hedge opening (`passage` u 0–1.9) keep clear: furniture stands in `zone` (in front of the
// patio hedge at v ≈ 4.05). Chairs face their table, sofas have their backs to the façade. `hue`: the pot plants' leaf
// colour varies ± this much (the original's TERRACE_DECOR.hue). `far`: hidden beyond this many metres.
export const PATIO_DECOR = {
  skip: ['L1007'], far: 140, seed: 1120, jitter: 0.15, hue: 0.025,
  door: { x0: 0.95, x1: 1.87, depth: 1.1 },
  passage: { x0: 0.0, x1: 1.9 },
  zone: { u0: 2.1, u1: 5.55, v0: 0.2, v1: 3.75 },
  fence: { u0: 0.08, u1: 5.67 }, // the screen walls either side (plan.json site.fences) — plant crowns stay inside
  styles: ['bistro', 'matgrupp', 'lounge', 'solstolar', 'grill', 'odling', 'grönska'],
  palette: {
    frame: [0x2a2c2e, 0xf1efe9, 0x3c5a45, 0x2f5d9e, 0x9a9da0, 0xb04a32],
    wood: [0xa77b4f, 0x8a6a48, 0xc19a6b, 0x6e5440],
    cushion: [0xe2b33c, 0xc9472f, 0x5d7f4f, 0xe9e4d8, 0x2f5d9e, 0x9a9da0, 0xd98aa0],
    pot: [0xb5643c, 0x2e3133, 0x6b6f6a, 0xf3f0e8, 0x7a5a44],
    parasol: [[0xf6f4ee, 0x2f5d9e], [0xe9e4d8], [0xc9472f, 0xf6f4ee], [0x5d7f4f, 0xe9e4d8], [0xe2b33c, 0xf6f4ee], [0x2a2c2e]],
    rug: [[0xf2efe6, 0x2f5d9e], [0x4f6b43], [0x9a9da0, 0xe9e4d8], [0xc9472f, 0xf2efe6], [0xd8cdb5]],
    flowers: [[0xd8262f, 0xe8484f], [0xf5f2ee, 0xf2c522], [0xd98aa0, 0xf5f2ee], [0x8a5fb8, 0xb59ad8], [0xe08a2c, 0xf2c522]],
  },
};

// Conservative Float32 transform guard, upstream43f6701c/original#1453; no distance/quality cutoff (#123).
// #315 (original #2101, 314c2d93): outdoor vegetation sway (src/sitewind.js): tree crowns / shrubs (leaf-card lobes), courtyard
// perennials, river reeds and bank tussocks. No measured wind exists: every number is a visual *guess* by eye. The public scene has
// no weather, so SiteWind runs with no weather and keeps the clear-weather breeze `calm` (the overcast/rain/storm terms are the
// original's and stay unused here). `dir`: downwind in x/z (a prevailing south-westerly blows towards the north-east, +x / −z).
// `crown`: m of sway per m of lobe height (`amp`, the lobe's height capped at `maxSize`), `base` share at the lobe's foot (1 at its
// top), `freq` rad/s, `flutter` m of extra card flutter from radius `cardFrom` out at `flutterFreq`. `bend`: m per m² of stalk
// height. `lean` steady downwind lean, `side` crosswind share, `harmonic` second sine, `gust` slow downwind gust fronts (rad/s,
// rad/m, depth), `phase` rad/m across the site. `maxDisplacement` m clamps every offset (and widens the culling boxes by as much).
export const SITE_WIND = {
  dir: [0.71, -0.71], calm: 0.12, overcast: 0.18, rain: 0.3, storm: 0.6, easeSeconds: 4,
  crown: { amp: 0.06, maxSize: 4, base: 0.35, freq: 0.9, flutter: 0.03, flutterFreq: 5.3, cardFrom: 0.5 },
  bend: { amp: 0.16, freq: 1.5 },
  lean: 0.35, side: 0.3, harmonic: 0.35, gust: { freq: 0.31, wave: 0.06, depth: 0.45 }, phase: [0.23, 0.31],
  maxDisplacement: 0.35,
};

// Public #336, original #2177 26fa2762: neutral procedural wind. Levels/filter settings are artistic
// guesses from the reviewed source, not recordings or measured weather. Gusts use SITE_WIND's existing phase.
// Public-only graph values: master level, shared noise seconds and positional window falloff are explicit guesses.
export const WIND_SOUND = {
  every: 0.25, ease: 0.6, near: 14,
  body: { gain: [0.02, 0.22], gamma: 1.3, hz: [180, 1100], q: [0.7, 7], howl: [0.45, 0.8] },
  band: { rustle: { hz: [3200, 4000], q: 0.8, gain: 0.05 }, whistle: { hz: [1000, 2400], q: [2, 8], gain: 0.06 }, from: [0.2, 0.7] },
  indoor: { gain: 0.18, hz: 420, band: 0.1 },
  window: { gain: [0.08, 0.3], hz: [300, 930], level: 0.6, ref: 1.2, rolloff: 1.2 },
  master: 0.8, noiseSeconds: 2,
};

// Public #352, original #2190 f58e50a0: the outdoor ambient bed (src/ambientbed.js, createWindGraph's two extra loops): Höje å babbling
// (`river`: band-pass Hz near [0] -> far [1], Q, peak gain; full within `full` m of the river centreline, nothing at `range` m) and a faint
// far city hum (`city`: low-pass Hz by traffic level, peak gain; the public scene has no traffic or time-of-day system, so the level
// follows the visitor's local clock: `night` / `day` = level 0...1, `dayFrom` / `dayTo` = hour ramps, `rush` = [hour, width h] swells adding `rushBoost`).
// `indoor` = the share heard through walls (gain x, low-pass ceiling Hz), the bed's own indoor model. All *guesses* by ear (no recordings).
export const AMBIENT_BED = {
  ease: 0.8,
  river: { full: 6, range: 70, hz: [500, 1500], q: 0.6, gain: 0.1 },
  city: { night: 0.1, day: 0.5, dayFrom: [5, 7.5], dayTo: [20.5, 23], rush: [[8, 1.4], [16.8, 1.6]], rushBoost: 0.5, hz: [140, 320], gain: 0.07 },
  indoor: { river: 0.12, hz: 380, city: 0.3, hzCity: 150 },
};

// Public #346, original #2205 2e3e2ec5: artistic roller/spray guesses, not surveyed standard finishes.
// Metres; one shared 128² packed map. Existing public colours and geometry are retained.
export const PAINT_SURFACE = { size: 128, seed: 2205, roughGrain: 0.7, roughness: 0.14, fade: [1.5, 4.5],
  wall: { tile: 0.08, depth: 0.00024 }, ceiling: { tile: 0.15, depth: 0.00045 } };

export const PHONE_FRUSTUM = { pad: 0.01 };

// Camera near plane (src/main.js `updateCameraNear`, from the original's #1276, dd9927ef): the 24-bit depth buffer resolves about
// d²/(near·2²⁴) m at distance d, so with near 0.06 m coplanar layers (window panes 1–7 cm in front of a façade, roofs, ground
// overlays) shimmer at 300 m. Indoors (flat, stairwell, garage, roofs and aloft) the near plane stays `min` (the camera's
// construction value); on the open ground it is `outdoor` m, capped so the near plane's far corner stays inside the body radius
// (`BODY.radius` 0.22 m in src/navigation.js: the player stops that far from a wall, so no wall is ever cut). No flying here.
export const VIEW_NEAR = { min: 0.06, outdoor: 0.12, bodyRadius: 0.22 };

// #385: estimated idle times. Allow a short look away without re-uploading a room's resources.
export const IDLE_GPU = { bufferMs: 12000, textureMs: 20000, sweepMs: 1000, minBytes: 2048 };

// Depth bias for window glass drawn a few cm in front of a façade (#1276, src/neighborglass.js, sitebackdrop.js, southbackdrop.js):
// polygonOffset counts depth-buffer steps, so unlike the 1–7 cm geometry inset it keeps winning at 300 m (one step ~10 cm). *guess*:
// 2 steps pull a pane ~20 cm at 400 m, less than any reveal or neighbour wall.
export const DECAL_OFFSET = { factor: -1, units: -2 };

// The pony paddock (original #1280/#1295, src/paddock.js, src/paddockgeo.js): the kidney-shaped meadow south of the timber footbridge (OSM landuse
// way `field` below, SITE.south.fields) is fenced in and holds two C ponies. Everything here is a *guess* (no survey): `inset` m from the mapped outline to the fence line; post-and-rail fence `post`/`rails`/`rail` sizes (m, rail
// heights above the ground), `postStep` m between posts; the closed `gate` (m wide, never walkable, collision like the rest of the
// fence) sits at the span nearest `gateNear` (the footpath along the north-east edge). C pony withers 1.27-1.37 m: `pony.withers`
// 1.32; `speed` walk m/s, `turn` rad/s, `graze`/`idle` [min, max] s per pose; ponies come to the fence when the eye is within
// `curious` m (never nearer than `keep` m to the fence line); `viewDist` m from the paddock centre beyond which the ponies are
// neither simulated nor drawn; `waypoint` m grid of places they walk between (flat, clear of trees, the river and the fence).
// `track` m wide worn ribbon inside the fence. Two anonymous ponies: one light grey, one bay with a star.
// #269: neutral surface estimates adapted from original #1919; retained 1.32 m rig/rug frame.
export const PONY_SURFACE = {
  radialSegments: 12, longitudinalSteps: 2, legSteps: 1, splineTension: .5,
  // t along the retained neck/head axes, crest offset, half-width, half-depth.
  neck: [[-.14,.01,.15,.20],[.08,-.015,.18,.27],[.26,-.005,.145,.21],[.46,.02,.115,.16],[.62,.02,.1,.13],[.74,0,.09,.115]],
  head: [[-.04,0,.082,.10],[.08,-.008,.097,.118],[.18,-.02,.087,.105],[.34,-.012,.061,.074],[.46,-.006,.066,.070],[.54,0,.072,.064],[.58,0,.045,.035]],
  star: [[.20,.082,.012,.006],[.245,.075,.024,.007],[.285,.067,.010,.006]],
  eyes: { at: [.14,.035,.092], scale: [.006,.020,.029] },
  nostrils: { at: [.505,.005,.067], scale: [.005,.017,.023] },
  faceSegments: [6,4],
  hair: { radial: 6, steps: 1, offsets: [-.024,0,.024], width: .012, depth: .04,
    mane: [[0,.22],[.25,.22],[.5,.21],[.78,.16]],
    forelock: [[-.025,.125],[.05,.145],[.17,.11]],
    tail: [[1.2,-.72,.025,.035],[1.1,-.85,.028,.035],[.75,-.92,.025,.025],[.2,-.9,.006,.006]] },
  ears: [[0,.024,.015],[.055,.035,.018],[.115,.020,.009],[.155,.002,.002]],
};

// #324 (port of original #2127 09d773af; all *guess*, by eye; no measured horse data): the ponies' secondary motion in
// src/ponymotion.js. `shift`: weight moves between the legs every `period` s (min, max) — the body rolls `roll` rad about its
// ground line (the winter rug shares that matrix); `rest`/`toe`/`hip` belong to the original's rigged legs (unused by the public's
// instanced pony). `chew` Hz and nod rad with the head down. `ears`: each ear turns up to `turn` rad on its own every `period` s,
// `back` rad flattened by a fly. `tail`: a damped spring chain (`stiff`/`damp`, `lag` per joint) driven by the site wind (`wind` rad at
// full power, `lift` for a tail wind) and the idle sway; `max` bounds every joint. `mane` m of hair displacement at full wind
// (`ripple` m), at most `max` m. `flies`: in `months` (and dry weather) a fly lands every `interval` s: the skin twitches (`twitch`
// m, `radius` m, `secs` s) and the tail swats that side (`swat` rad). `drift`: while grazing, once the bite under its muzzle is
// short (PADDOCK.grass.hungry), the pony steps on `dist` m at `speed` m/s every `every` s, turning up to `turn` rad, head down.
export const PONY_MOTION = {
  shift: { roll: 0.024, period: [8, 22], ease: 0.5, rest: 0.22, toe: 0.3, hip: 0.05 },
  chew: { hz: 1.5, nod: 0.05, grind: 0.025 },
  ears: { turn: 0.55, back: 0.3, period: [1.5, 6], ease: 3 },
  tail: { wind: 0.45, lift: 0.35, sway: 0.05, stiff: 26, damp: 7, lag: 0.55, max: 0.85, walk: 0.1 },
  mane: { wind: 0.035, ripple: 0.012, max: 0.05 },
  flies: { months: [6, 7, 8], interval: [3, 11], twitch: 0.012, radius: 0.16, secs: 0.45, swat: 0.7, swatSecs: 0.9 },
  drift: { every: [5, 12], dist: [0.4, 0.9], speed: 0.28, turn: 0.35 },
};

// #340: breath-only values reviewed from original #2188 b0fb6260 (PONY_VOICE/AVATAR_BREATH).
// Public has no temperature engine: snow months use snowMin, summer stays off. Wind drift is a visual guess.
export const PONY_BREATH = { warm:9, cold:-1, snowMin:.7, range:45, max:24, maxDt:.1,
  period:{idle:3.2,graze:3.8,watch:2.8,walk:2.2}, plume:[.8,1.1,1.5], gap:.09, alpha:.95, scale:2,
  speed:.6, rise:.03, drag:2.2, buoyancy:.06, life:1.1, size:.11, grow:[.7,2.7], fadeIn:.1,
  color:[.92,.95,1], wind:.12 };

export const PADDOCK = {
  field: '237019759', inset: 1.2, postStep: 3, post: { w: 0.13, h: 1.3 }, rails: [0.55, 0.95, 1.25], rail: { w: 0.06, h: 0.12 },
  gate: { w: 3.2, near: [-116.2, 219.98] }, visit: { out: 5, aim: 14, near: [7, 14, 9], cone: 0.3 }, // the 'Hästhagen' menu destination (#83, *guess*): `out` m outside the gate along its normal, looking at the point `aim` m inside it; #88: the ponies are placed
  // (Paddock.greet) on waypoints `near` [min, max, preferred] m from the visitor within `cone` rad of the view axis so that they are in view and large on arrival
  track: { w: 0.9, inset: 3.2, color: 0x80724c }, color: 0x7f9a4f,
  wood: [0x8a6a45, 0x7d5f3d, 0x94754d], waypoint: 5, treeClear: 2.6, riverClear: 7, maxSlope: 0.3, viewDist: 280, curious: 40, keep: 2.5,
  pony: { withers: 1.32, neck: [0, 1.12, 0.55], speed: 0.85, turn: 1.4, graze: [6, 16], idle: [3, 8], gap: 2.2,
    animals: [{ coat: 0xdddbd5, accent: 0x93918c, seed: 7 }, { coat: 0x7a4426, accent: 0x1b1410, seed: 19, star: true }], // grey/white with a lighter-grey mane, tail and legs; bay with black points and a white star
  },
  // Grazing (#1315, all *guess*): the paddock's long grass is ONE instanced mesh of crossed-blade tufts (a jittered grid every `spacing` m, `w` m wide,
  // `colors` base -> tip) whose height the vertex shader takes from a coarse `cell` m grass-length mask (0 grazed .. 1 long): `long` / `short` m tall. A grazing
  // pony's muzzle (`reach` m ahead of its body, only with the head down) eats a `bite` m radius at `rate` mask units/s; the grass regrows `regrow` units/s
  // (slow, so the pattern lasts for a session); the mask starts per session with `patches` grazed patches of radius `radius` m (min, max) at level `level`,
  // plus `around` m round the trough and the shelter (the ponies stand there most). Ponies prefer a long-grass place to graze (`tries` random places, best
  // mask) and walk on when the grass under them is shorter than `hungry`. `period` s between mask uploads.
  // #1342: the tuft is two crossed quads (4 triangles) whose alpha is a procedural row of `blades` fine blades per row, three rows (fragment shader), `w` m wide and `long` m tall at most: a low shaggy
  // carpet instead of few big tufts; `regrow` mask units per REAL second: a fully grazed meadow is long again after 72 h, also while the visitor is away: the mask is kept in this project's own
  // browser-storage key (at most every `save` s) with its time stamp and caught up on the next visit. (all *guess*)
  grass: { cell: 1.5, spacing: 1.0, w: 1.2, long: 0.28, short: 0.02, blades: 11, colors: [0x4a7a2a, 0x93b457], reach: 1.15, bite: 1.3, rate: 0.6, regrow: 1 / (72 * 3600), save: 20,
    patches: 10, radius: [4, 9], level: 0.05, around: 4, tries: 4, hungry: 0.35, period: 0.15, margin: 1.6 },
  // #103 (original #1397): assumed winter rugs in the pony's existing 1.32 m local frame; open neck/underside, no cloth simulation.
  blanket: { colors: [0x315b75, 0x843e50], clearance: 0.025, hem: 0.70, trim: 0.035, trimTone: 0.42,
    sections: [[-0.72, 0.73, 1.26, 0.18], [-0.64, 0.68, 1.30, 0.22], [-0.3, 0.62, 1.27, 0.26],
      [0.05, 0.6, 1.29, 0.26], [0.35, 0.66, 1.34, 0.24], [0.50, 0.72, 1.29, 0.21]] },
  trough: { w: 1.7, d: 0.5, h: 0.42 }, shelter: { w: 4.2, d: 2.6, h: 2.3,
    // Original #1335/#1336 (all *guess*): the shelter stands where the ground under its footprint (+ `pad` m round it) varies by at most `maxRelief` m (the old spot dropped 0.7 m, so one side hung in the air
    // over the slope), at least `edge` m inside the fence; the posts/sill reach down to the lowest ground there (`sink` m below it), the floor level is the highest ground.
    maxRelief: 0.2, pad: 0.8, edge: 8, cornerClear: 2.5, sink: 0.15,
    // Public #102 (original #1395): assumed rigid move towards the gate-side fence; no terrain alteration.
    // Retain the flat-site fallback if either footprint fails. Existing trough relief tolerance is unchanged.
    move: { delta: [11.5, -1], yaw: -Math.PI / 6, passage: 1.5, troughRelief: 0.3 },
    // Original #1345 (public #92): winter bedding/greenery/bulbs are visual guesses, two merged batches and no extra lights.
    winter: { straw: { inset: 0.2, offset: 0.075, thickness: 0.025, grid: 10, blades: 140, bladeLength: 0.16, bladeWidth: 0.008, colors: [0xa77b36, 0xc99c4f, 0xd6af68] },
      garland: { drop: 0.03, sag: 0.1, step: 0.1, radius: 0.075, leafLength: 0.2, colors: [0x274d28, 0x38613a, 0x486e3a] },
      lights: { count: 16, radius: 0.036, drop: 0.075, colors: [0xffd48b, 0xffe3aa, 0xffc46b] } } },
  // Shade trees (original #1316, all *guess*): big trees in the meadow, [x, z, scale] like `SITE.bigTrees` (surroundings.js builds them as kind 'big': the shared crown/trunk batches,
  // so no extra draw calls; their trunks block through `treeFeet` like every other tree); at least 10 m inside the fence and 25 m from the gate (paddockgeotest checks).
  trees: [[-170, 247, 1.2], [-215, 270, 1.3], [-235, 293, 1.15]],
  // Weather (original #1316, src/paddockshelter.js; all *guess*): rain (0..1, fed to `Paddock.update`; this project has no weather of its own, so only `?paddockrain=` and tests drive it) of at least `on`
  // sends ponies to a sheltered spot, until it has been under `off` for `dry` s; each rain a pony goes with probability `chance` (at least one does, the others may stand out in it). A sheltered spot
  // is under the shelter's roof (two, at +-`shedX` m across it) or on a ring of `ring` x tree scale m round a tree (under the crown, clear of the trunk; `treeSpots` of them each). In the snow months
  // (SEASON.snowMonths: the ground is white) the ponies stand visibly in their two places under the shelter roof (public #87), and walk out again when the snow is gone.
  rain: { on: 0.12, off: 0.03, dry: 20, chance: 0.8, ring: 2.3, treeSpots: 4, shedX: 0.9 },
  // the stile beside the gate (#1295, *guess*): `w` m wide, `minSpan` m the fence span it needs, three risers of `rise` m (under PLAYER.stepUp 0.45, so the ordinary
  // stepping walks it) over two treads of `tread` m either side of a platform that is 2 × `platform` m long; `reach` m from the fence line to the walls' ends
  stile: { w: 1.0, minSpan: 1.9, rise: 0.38, tread: 0.3, platform: 0.25, reach: 0.95, post: 0.95 },
};

// #1363: walking-route lamp placements and dimensions are visual guesses, not surveyed fittings.
// Paths themselves retain their sourced OSM coordinates. Existing street head/glow/material batches are reused.
export const PATH_LIGHTS = { height: 4.6, step: 18, edge: 0.65, pathClear: 0.25, treeClear: 1.2, fenceClear: 0.8,
  waterClear: 4, duplicateClear: 10, pool: { along: 7, across: 3.5, rings: 5, segs: 20 },
  sources: ['44447963', '123898762', '123898761', '130537426', '44447981', '1432565775', '44447962', '1228396153', '185706718', '51890086', '1432565773'] };

// #1371: supplementary road fittings follow mapped road centre lines, not surveyed lamp locations.
// Spacing, verge setbacks and low-poly glow footprint are visual guesses; reuse the existing 6.2 m street fitting.
export const ROAD_LIGHTS = { step: 32, edge: 0.65, minRoadWidth: 3.5, clear: 0.3, buildingClear: 1,
  treeClear: 1.2, waterClear: 4, duplicateClear: 14, pool: { along: 8, across: 6.5, rings: 3, segs: 12 } };

// #140: opt-in diagnostic ring (~60 s at 60 Hz), 50 ms trace threshold; budget guesses.
export const PERF = { intervals: { keep: 3600, markMs: 50 } };

// #230: reviewed neutral continuations from original #1812; all extra geography is a guess.
export const ROAD_ENDS = {
  fogClearance: 700, nearStep: 3, farStep: 24, overlap: .25,
  parkOverlap: 2, // m + half path width: covers the original 1.5 m whole-quad sampling and oblique edge clipping (*guess*)
  parkClip: { x0: -270, x1: 330, z1: 260 }, // existing riverpark.js drawing limits; restore its sourced outer pieces
  items: [
    { group: 'roads', source: 'Sankt Lars väg', end: 0, lift: .012, color: 0x5d5f61 },
    { group: 'north', source: '130442838', end: 0, lift: .025, color: 0x5f6164 },
    { group: 'east', source: '44447965', end: -1, lift: .025, color: 0x5f6164 },
    { group: 'south', source: '45211117', end: -1, lift: .025, color: 0x5f6164 },
    { group: 'east', source: '61112064', end: -1, lift: .025, color: 0xb5ac90 },
    { group: 'park', source: '27185148', end: -1 },
    { group: 'park', source: '61112061', end: 0 },
  ],
};

/**
 * #1682: the world's edge. Far scenery outside SITE.backgroundGround (the modelled terrain rectangle): a feathered band round the
 * terrain, a ground slab north of it, fields, a cycle path, Malmövägen, low box silhouettes and tree rows. All plan coordinates
 * (x east, z south) and every number are *guess*: positions were read off the Google 3D views of 2026-10-29
 * (the original project's Google 3D views; not imported here) to roughly ±50 m, sizes are typical for the building type.
 * Nothing is collidable and `WALK` / `OUTDOOR` are untouched. Two merged draw calls (land, boxes); the trees are more instances
 * of the south backdrop's two tree batches.
 */
export const EDGE_BACKDROP = {
  level: -3.01,                    // m: the flat far ground the south backdrop already draws (SITE.south.ground)
  lift: { skirt: 0.08, field: 0.18, path: 0.28, road: 0.38 }, // m above it, one step per layer: from the ground at 600 m the depth buffer resolves ~0.2 m (VIEW_NEAR)
  north: { x0: -1000, x1: 1000, z0: -1000 }, // m: ground north of SITE.backgroundGround.z0 (nothing was drawn there), same tone as the far ground
  // the feathered band round the terrain rectangle: terrain tone at the edge (the far ground's colour × `innerTone`, read off the lit terrain edge vs plane in a render: 113/100, 162/161, 62/55) → far-ground tone `width` m out. Only where no mapped
  // field/forest crosses the edge (east z > 30 and the field south of it, the pony fields and the woodland at the south edge).
  skirt: { width: 70, innerTone: [1.13, 1, 1.13], step: 8, sides: [
    { side: 'west', from: -340, to: 460 }, { side: 'north', from: -350, to: 340 }, { side: 'east', from: -340, to: 30 },
    { side: 'south', from: -350, to: -180 }, { side: 'south', from: 30, to: 205 }, // public #220 (original #1803): from x 30, not -12: the band (+0.08 m) hid the western car park 145221622 (x -33...26, z 468...531)
  ] },
  fields: [
    { name: 'Åker sydväst', color: 0xa9ad62, polygon: [[-700, 430], [-380, 400], [-350, 640], [-640, 660]] },
    { name: 'Åker väst om skogen', color: 0x8aa14e, polygon: [[-340, 490], [-218, 480], [-218, 650], [-340, 670]] },
    { name: 'Åker syd 1', color: 0xb9a35c, polygon: [[-400, 690], [-120, 670], [-60, 900], [-380, 930]] },
    { name: 'Åker syd 2', color: 0x7f9a4f, polygon: [[-110, 670], [180, 640], [260, 880], [-50, 900]] },
    { name: 'Åker syd 3', color: 0x9c8f5a, polygon: [[190, 640], [470, 600], [560, 860], [270, 890]] },
    { name: 'Åker öster om fältet', color: 0xa9ad62, polygon: [[560, 140], [900, 60], [960, 400], [900, 560], [680, 520]] },
    { name: 'Åker öster 2', color: 0x6f8f46, polygon: [[700, 580], [940, 580], [990, 860], [740, 880]] },
  ],
  // cycle path along the field edge in the south (asphalt, guess 3 m) and Malmövägen / väg 108 (guess 9 m); drawn only outside the terrain
  // Public #231 (original #1814): Höje å follows OSM way 137217705 beyond both terrain edges.
  // The approximate Malmövägen strip crosses near (440.8,-12), ~17 m from sourced bridge 57357001 (within the old ±50 m estimate).
  paths: [{ name: 'Gång- och cykelväg', width: 3, color: 0x8b8a84, path: [[-640, 560], [-470, 600], [-330, 650], [-200, 660], [-30, 650], [110, 600], [250, 570], [330, 560]] }],
  // #1814: the same archived 2026-10-08 OSM way continues beyond both terrain edges. Plan positions are sourced up to
  // the west snapshot's (-537.66,407.78); only the last west point (-1400,352) is a tangent continuation (*guess*) hidden in fog.
  // Far water holds the local edge's relative level (no elevation samples); channel/bank sizes, join distance and mesh step are *guess*.
  riverContinuation: { step: 8, bank: 24, slope: 2.2, shore: 7.5, valley: 8.5, join: 30, seamStep: 1, overlap: 0.15, waterDepth: 0.6, shoreHeight: 1.5 },
  rivers: [
    { name: 'Höje å uppströms', width: 6, color: 0x47657a, path: [[340,25.38],[375.1,23.63],[402.15,12.75],[416.34,4.83],[427.46,-1.37],[470.23,-35.22],[496.28,-46.7],[538.14,-51.02],[558.33,-61.33],[577.1,-76],[627.22,-108.17],[668.21,-140.1],[690.24,-147.28],[716.88,-149.4],[741.42,-151.38],[767.35,-164.95],[793.62,-184.22],[809.24,-202.08],[820.45,-220.81],[832.75,-233.83],[845.15,-246.68],[863,-256.77],[890.7,-263.27],[956.2,-265.93],[995.35,-271.91],[1018.8,-282.51],[1028.82,-291.33],[1041.34,-302.36],[1063.96,-317.6],[1086.45,-334.46],[1128.69,-356.13],[1157.51,-378.51],[1178.44,-385.18],[1193.94,-396.46],[1203.78,-409.27],[1218.09,-422.35]] },
    { name: 'Höje å nedströms', width: 6, color: 0x47657a, path: [[-350,355.5],[-354.14,357.09],[-364.33,362.66],[-369.34,368.25],[-371.81,376.88],[-365.17,396.99],[-362.95,409.39],[-364.15,420.41],[-367.53,426.76],[-374.21,430.64],[-392.74,431.19],[-427.34,428.75],[-450.23,431.15],[-465.9,436.15],[-479.62,433.36],[-490.17,425.67],[-512.31,413.71],[-533.33,408.06],[-537.66,407.78],[-1400,352]] },
  ],
  roads: [{ name: 'Malmövägen / väg 108', width: 9, color: 0x5f6164, path: [[-440, -860], [-260, -660], [170, -313], [357, -100], [476, 25], [560, 130], [620, 250], [650, 380], [640, 500], [600, 600], [540, 680], [470, 760], [380, 880], [300, 1000]] }],
  // house groups: `rows` × `cols` boxes w × d × h (m) from `at`, turned `angle`° about y, `colGap`/`rowGap` m apart; walls / roofs cycle through the palettes
  houses: [
    { name: 'Radhus Kallby ängaväg', at: [-480, 210], angle: -35, rows: 6, cols: 4, w: 38, d: 10.5, h: 7.5, colGap: 6, rowGap: 16, walls: [0xd8cdb8, 0xc9bda6], roofs: [0x4a4f58, 0x55484a] },
    { name: 'Radhus Höjeådalen', at: [-660, 330], angle: -20, rows: 4, cols: 3, w: 34, d: 10.5, h: 7.5, colGap: 6, rowGap: 16, walls: [0xd8cdb8, 0xc9bda6], roofs: [0x4a4f58, 0x55484a] },
    { name: 'Villor Tors väg öst', at: [-100, -610], angle: 20, rows: 3, cols: 6, w: 11, d: 9, h: 6.2, colGap: 10, rowGap: 12, walls: [0xe0d8c8, 0xd9c9a8, 0xc9b8a0], roofs: [0x8b4a3c, 0x4d5058, 0x7a3f36] },
    { name: 'Villor Tors väg väst', at: [-270, -560], angle: 20, rows: 2, cols: 4, w: 11, d: 9, h: 6.2, colGap: 10, rowGap: 12, walls: [0xe0d8c8, 0xd9c9a8, 0xc9b8a0], roofs: [0x8b4a3c, 0x4d5058, 0x7a3f36] },
    { name: 'Villor Tors väg nord', at: [60, -540], angle: 20, rows: 2, cols: 4, w: 11, d: 9, h: 6.2, colGap: 10, rowGap: 12, walls: [0xe0d8c8, 0xd9c9a8, 0xc9b8a0], roofs: [0x8b4a3c, 0x4d5058, 0x7a3f36] },
  ],
  halls: [ // industrial halls (Scania, Bepps): at, w, d, h, angle
    { at: [-80, -830], w: 120, d: 46, h: 12, angle: 20, wall: 0xb4bcc6, roof: 0x6f7d92 }, { at: [60, -770], w: 70, d: 40, h: 10, angle: 20, wall: 0xaab2bd, roof: 0x7b8798 },
    { at: [-200, -880], w: 90, d: 50, h: 13, angle: 20, wall: 0xb4bcc6, roof: 0x5f6d82 }, { at: [-10, -700], w: 50, d: 28, h: 9, angle: 20, wall: 0xc2c4c4, roof: 0x7b8798 },
    { at: [170, -860], w: 80, d: 36, h: 11, angle: 20, wall: 0xaab2bd, roof: 0x6f7d92 }, { at: [-390, -640], w: 60, d: 30, h: 9, angle: 20, wall: 0xc2c4c4, roof: 0x6f7d92 },
  ],
  // #223 (original #1798): OSM building footprints round the north-west of the terrain (Kallby ängar, Klostergården, Nordanväg; OSM API pull 2026-11-02, docs/references/surrounding-views/osm-north-2026-11-02.json:
  // every mapped building >= 60 m² outside the terrain rectangle within 650 m of (-200, -100)) extruded into the same merged `edge-houses` mesh (no extra draw call, none on phones).
  // `levels` is OSM's `building:levels` where mapped; elsewhere the count comes from the footprint area (`levelsByArea`, *guess*). Storey height, roof forms (a gable on small
  // rectangles, a flat roof with a set-back top storey on rectangular blocks of `setback.minLevels`+ storeys, as in the Google 3D views 07_bostader_norr), the palettes and the
  // set-back inset are *guess*, read by eye from those views. Walls and roofs cycle through the palettes by the OSM id.
  footprints: {
    storey: 3.0,                   // m per storey (the project's usual guess)
    levelsByArea: [[150, 1], [500, 2], [Infinity, 4]], // [footprint area m² up to, storeys] when OSM has no building:levels
    garageHeight: 2.8,             // m, `garage` kind (flat roof)
    parkingHeight: 8.5,            // m, multi-storey car parks (3 levels of 2.8 m)
    gable: { maxArea: 400, rise: 0.3, maxRise: 4.5 }, // small rectangles get a gable: ridge along the long side, rise = this fraction of the span (≤ maxRise)
    setback: { minLevels: 4, inset: 2.4, height: 3, wall: 0x5f6672, roof: 0x4a4f58 }, // dark top storey drawn inside a rectangular block's roof edge
    base: 0.3,                     // m the walls sink below the lowest ground corner
    palettes: {
      block: { walls: [0xa4574a, 0xb0644f, 0x9b5a4a, 0xd9d3c6], roofs: [0x545a68, 0x4a4f58] },
      house: { walls: [0xb06a58, 0xa4574a, 0xd9cdb8], roofs: [0x4a4f58, 0x55484a, 0x5f6672] },
      garage: { walls: [0xcfc9bc, 0xbab5a8], roofs: [0x777b80] },
      parking: { walls: [0xb9b6ae], roofs: [0x8c9096] },
    },
    items: [
      {"source":"33140908","kind":"parking","levels":3,"polygon":[[-461.7,-417.5],[-456.3,-416.4],[-457.5,-411.2],[-431.1,-405.4],[-421.4,-403.3],[-412,-446.4],[-453.5,-455.4]]},
      {"source":"33140923","kind":"parking","levels":3,"polygon":[[-584.4,-85.1],[-558.6,-119.9],[-590.6,-143.6],[-592.7,-145.1],[-615.3,-114.7],[-609.7,-110.5],[-612.9,-106.2],[-592,-90.7]]},
      {"source":"33140945","kind":"parking","levels":3,"polygon":[[-736.2,6.5],[-731.8,11.5],[-735.6,14.8],[-717.1,36.3],[-712,41.4],[-679.4,12.5],[-705.6,-17],[-707.4,-19]]},
      {"source":"39199457","kind":"block","levels":8,"polygon":[[-872.6,-4.6],[-864.8,6.4],[-818.4,-26.6],[-823.7,-34],[-826.2,-32.2],[-828.8,-35.8]]},
      {"source":"39199458","kind":"block","levels":2,"polygon":[[-764.5,37.4],[-759.1,45.8],[-762.7,48.1],[-760.9,51],[-806.9,80.3],[-809.2,76.7],[-818.2,82.4],[-863.5,11.5],[-852.3,4.3],[-811.9,67.6]]},
      {"source":"39199459","kind":"block","levels":8,"polygon":[[-807.2,-44.6],[-816.6,-37.3],[-754,43.2],[-749.3,39.6],[-751.1,37.3],[-746.4,33.6]]},
      {"source":"39502999","kind":"block","levels":2,"polygon":[[-637.6,-78.2],[-631.6,-72.2],[-633.9,-69.8],[-630.9,-66.8],[-669,-28.2],[-671.3,-30.4],[-678.4,-23.2],[-739,-82.9],[-730.3,-91.7],[-676.6,-38.7]]},
      {"source":"39503001","kind":"block","levels":8,"polygon":[[-751.8,-97.6],[-741.1,-87.3],[-703.7,-126],[-706.3,-128.5],[-703.6,-131.2],[-708.9,-136.3],[-710.9,-134.2],[-713.8,-137]]},
      {"source":"44480768","kind":"block","levels":8,"polygon":[[-824.4,-187.8],[-766.1,-128],[-771.5,-122.7],[-770.3,-121.5],[-775.1,-116.8],[-835.5,-178.6],[-829.5,-184.4],[-828.7,-183.6]]},
      {"source":"44700919","kind":"block","levels":8,"polygon":[[-656.9,-442.7],[-643,-496.4],[-656.2,-499.8],[-670.1,-446.1]]},
      {"source":"44700920","kind":"block","levels":8,"polygon":[[-649.9,-510.7],[-566.3,-496.2],[-564,-509.3],[-647.6,-523.8]]},
      {"source":"44700921","kind":"block","levels":2,"polygon":[[-701.2,-320.3],[-643.3,-289.9],[-638.5,-298.9],[-637.6,-298.5],[-612.8,-345.7],[-622.9,-351],[-647,-305],[-695.8,-330.6]]},
      {"source":"44700922","kind":"block","levels":8,"polygon":[[-707.5,-323.5],[-682.9,-372.3],[-695.4,-378.6],[-720,-329.8]]},
      {"source":"44700923","kind":"block","levels":8,"polygon":[[-687.2,-387.6],[-607.6,-355.9],[-602.6,-368.7],[-682.1,-400.3]]},
      {"source":"44700924","kind":"block","levels":8,"polygon":[[-566.5,-342.4],[-547.4,-394.1],[-561.1,-399.1],[-580.1,-347.5]]},
      {"source":"44700925","kind":"block","levels":2,"polygon":[[-517.1,-489.7],[-432.7,-475.9],[-431,-486.6],[-428.8,-486.3],[-420.3,-538.7],[-432.7,-540.7],[-441,-489.6],[-515.2,-501.7]]},
      {"source":"44700926","kind":"block","levels":8,"polygon":[[-521.7,-491.6],[-516.2,-545.9],[-531.4,-547.5],[-537,-493.1]]},
      {"source":"44700928","kind":"block","levels":2,"polygon":[[-650,-441.7],[-587.2,-424.6],[-584.5,-434.8],[-582.8,-434.4],[-568.9,-485.4],[-580.1,-488.4],[-593.7,-438.3],[-647,-452.9]]},
      {"source":"44700940","kind":"block","levels":8,"polygon":[[-612,-263.9],[-521.6,-216.4],[-519.5,-220.4],[-519,-220.2],[-516.5,-225],[-518.6,-226.2],[-517.2,-229],[-604.3,-274.7],[-605.8,-271.9],[-608.3,-273.2],[-611,-267.9],[-610.1,-267.4]]},
      {"source":"44700941","kind":"block","levels":8,"polygon":[[-784.3,-217.2],[-795.5,-226.1],[-761.1,-269.2],[-758.2,-266.9],[-756.2,-269.4],[-750,-264.4],[-752.5,-261.2],[-750.6,-259.6],[-776.9,-226.5]]},
      {"source":"44700942","kind":"block","levels":8,"polygon":[[-750.4,-274.8],[-685.2,-231.4],[-677.3,-243.2],[-742.5,-286.7]]},
      {"source":"44700943","kind":"block","levels":2,"polygon":[[-561.7,-340.5],[-481.5,-308.5],[-477.5,-318.4],[-475.6,-317.7],[-456,-367],[-468.5,-372],[-487.7,-323.8],[-509.6,-332.6],[-528.7,-340.1],[-548.2,-347.9],[-557.3,-351.6]]},
      {"source":"44700944","kind":"block","levels":8,"polygon":[[-452.5,-379],[-548.8,-405.2],[-545.6,-418.8],[-449.1,-392]]},
      {"source":"44700948","kind":"block","levels":2,"polygon":[[-635.6,-201.8],[-566.5,-156.8],[-564.5,-155.6],[-562.1,-159.4],[-559.9,-158],[-557.5,-161.6],[-563.7,-165.6],[-562.4,-167.6],[-629.4,-211.2]]},
      {"source":"44700949","kind":"block","levels":8,"polygon":[[-641.6,-204.8],[-610.8,-255.3],[-622.1,-262.1],[-652.8,-211.6]]},
      {"source":"44700950","kind":"block","levels":2,"polygon":[[-563.9,-175.3],[-537.2,-217.6],[-527.4,-211.4],[-554.1,-169.1]]},
      {"source":"88430195","kind":"house","levels":1,"polygon":[[-660.5,-351.7],[-656.4,-362.7],[-645.1,-358.5],[-649.3,-347.4]]},
      {"source":"88430338","kind":"house","polygon":[[-540.1,-149.9],[-535.2,-146.6],[-543.2,-134.7],[-548.1,-138]]},
      {"source":"88430358","kind":"parking","levels":3,"polygon":[[-519.8,-250.9],[-500.5,-290.7],[-466.5,-274.2],[-485.8,-234.4]]},
      {"source":"88430478","kind":"block","levels":8,"polygon":[[-704.4,-140.1],[-695.1,-151.3],[-618.5,-87],[-623.3,-81.3],[-622.2,-80.3],[-626.7,-74.9]]},
      {"source":"88430638","kind":"block","levels":4,"polygon":[[-642,-592],[-625.4,-590],[-626.7,-578.9],[-631.5,-579.5],[-631.8,-576.8],[-632.1,-574.2],[-633.3,-574.3],[-635.3,-558],[-633.6,-557.8],[-634.1,-553.5],[-634.3,-552.3],[-630.8,-551.9],[-632.1,-540.9],[-648,-542.8]]},
      {"source":"88456531","kind":"house","polygon":[[-704.4,300.6],[-680.1,289.9],[-673.5,304.8],[-697.8,315.5]]},
      {"source":"88456532","kind":"house","polygon":[[-665.5,307.7],[-659.4,307],[-658.1,317.1],[-664.2,317.9]]},
      {"source":"88456533","kind":"house","polygon":[[-636.9,267.2],[-627.5,263],[-623.2,272.6],[-632.6,276.9]]},
      {"source":"88456539","kind":"house","polygon":[[-716.2,219.2],[-719.1,211.6],[-744.8,222.3],[-749.3,211.4],[-721.7,199.8],[-719.7,204.4],[-711.9,201.4],[-706.4,215.4]]},
      {"source":"88456540","kind":"house","polygon":[[-634.6,329.8],[-624.8,328.3],[-623.4,337.8],[-633.2,339.3]]},
      {"source":"88456549","kind":"house","polygon":[[-636.4,287.5],[-619.2,284.9],[-617.6,295.6],[-615.9,306.8],[-624.3,308],[-626,296.7],[-634.8,298]]},
      {"source":"88456551","kind":"block","polygon":[[-709.9,227],[-702.1,223.5],[-688.7,253.8],[-696.5,257.2],[-700.4,259],[-701,257.6],[-722.8,267],[-726.6,258.1],[-705,248.9],[-705.7,247.4],[-701.6,245.6]]},
      {"source":"88456558","kind":"house","polygon":[[-623,324.8],[-615.4,323.2],[-613,334.7],[-620.6,336.3]]},
      {"source":"88456560","kind":"house","polygon":[[-713.2,220.3],[-703.5,215.8],[-701,221.2],[-710.6,225.8]]},
      {"source":"88774715","kind":"garage","polygon":[[-673.3,37],[-652,19.8],[-647.6,25.3],[-668.9,42.5]]},
      {"source":"88774720","kind":"block","polygon":[[-382.8,-248.1],[-371.9,-262.3],[-363.6,-255.9],[-381.1,-233.1],[-410.3,-255.5],[-403.7,-264.1]]},
      {"source":"88774721","kind":"block","polygon":[[-481,-52.7],[-492.5,-47.7],[-483.7,-27.2],[-475.1,-31.1],[-469.5,-19],[-486.4,-11.2],[-504.8,-53.3],[-498.2,-56.1],[-498.9,-57.8],[-488.1,-62.5]]},
      {"source":"88774727","kind":"garage","polygon":[[-459.7,-214],[-450.6,-231.6],[-445.1,-228.8],[-454.1,-211.1]]},
      {"source":"88774733","kind":"block","polygon":[[-437.8,-129.8],[-427.7,-143.1],[-426.6,-142.3],[-414.2,-158.7],[-405.3,-152.1],[-418,-135.3],[-421.1,-131.3],[-423.4,-128.6],[-400.2,-111.5],[-406.8,-102.8],[-437.5,-125.9]]},
      {"source":"88774735","kind":"garage","polygon":[[-554.6,-68],[-541.1,-85.8],[-531,-78.1],[-544.5,-60.3]]},
      {"source":"88774742","kind":"garage","polygon":[[-429.8,-189.1],[-418.7,-211.2],[-412.9,-208.3],[-423.9,-186.2]]},
      {"source":"88774743","kind":"block","polygon":[[-509.6,-128.6],[-500.8,-122.7],[-506.8,-113.6],[-525,-125.7],[-502,-160.5],[-483.5,-148.3],[-489.3,-139.6],[-498.4,-145.6]]},
      {"source":"88774746","kind":"garage","polygon":[[-449.7,-233.7],[-442.3,-248.4],[-436.5,-245.5],[-443.9,-230.8]]},
      {"source":"88774747","kind":"block","polygon":[[-355.9,-169.6],[-349.3,-178.1],[-371.9,-195.9],[-353.8,-219],[-361.9,-225.4],[-375.1,-208.6],[-376.7,-209.8],[-386.8,-196.9],[-385.7,-192.8],[-387.5,-190.5],[-384.8,-188.3],[-383,-190.5],[-375.8,-184.9],[-377.6,-182.7],[-375.1,-180.8],[-373.3,-183.1],[-369.3,-180],[-371.1,-177.7],[-368.2,-175.4],[-366.4,-177.6],[-361.3,-173.6],[-363.2,-171.1],[-360.8,-169.3],[-358.8,-171.8]]},
      {"source":"88774751","kind":"block","polygon":[[-558.4,12],[-556.5,10.2],[-554.5,12.3],[-556.7,14.4],[-554.3,16.9],[-561.5,23.8],[-569.5,15.4],[-589.4,34.4],[-596.6,27],[-571.1,2.6],[-566.7,3.3],[-564.9,1.7],[-563,3.6],[-564.8,5.3],[-562,8.2]]},
      {"source":"88774752","kind":"garage","polygon":[[-539.2,-97.7],[-564.2,-64.6],[-570,-69],[-544.9,-102.1]]},
      {"source":"88774753","kind":"block","polygon":[[-367.3,-274.4],[-398.5,-285.2],[-395,-295.3],[-353.7,-281],[-360.5,-261.5],[-370.6,-264.9]]},
      {"source":"88774759","kind":"house","polygon":[[-537.1,24.8],[-530.8,33.3],[-527.1,30.5],[-525.5,32.8],[-522.9,30.8],[-524.2,28.4],[-519.6,25],[-517.8,27.3],[-514.7,24.9],[-516.5,22.7],[-513.4,20.5],[-520.1,11.8]]},
      {"source":"88774762","kind":"block","polygon":[[-589.1,76],[-614.9,49.7],[-615.5,45],[-603.7,33.6],[-601,36.2],[-599.1,34.2],[-596.7,36.5],[-598.5,38.4],[-595.6,41.2],[-597.8,43.5],[-602.2,48.1],[-581.6,68.7],[-584.2,71.3],[-582.2,73.1],[-584.2,75.2],[-586.5,73.1]]},
      {"source":"88774763","kind":"garage","polygon":[[-470.8,-221.6],[-461.7,-239.2],[-456.1,-236.3],[-465.2,-218.7]]},
      {"source":"88774771","kind":"garage","polygon":[[-650.8,35.8],[-646.9,40.7],[-650.3,43.4],[-646.2,48.5],[-654.1,54.7],[-662,44.7]]},
      {"source":"88774774","kind":"garage","polygon":[[-417.5,-213.6],[-407.5,-233.6],[-401.7,-230.7],[-411.7,-210.7]]},
      {"source":"88774776","kind":"block","polygon":[[-481,-173.8],[-472.4,-168.6],[-478.4,-158.6],[-496.6,-169.5],[-476.3,-203.5],[-457.5,-192.2],[-462.8,-183.2],[-472.1,-188.8]]},
      {"source":"88774781","kind":"house","polygon":[[-609.8,-14.8],[-606.3,-11.4],[-604.2,-13.5],[-601.7,-11.1],[-603.8,-8.9],[-596.6,-1.8],[-599.2,0.8],[-597.5,2.4],[-600,5],[-601.7,3.4],[-604.1,5.9],[-611.2,-1.1],[-615.4,3.2],[-614,4.5],[-616.2,6.8],[-625.6,-2.3],[-613.5,-14.8]]},
      {"source":"88774792","kind":"house","polygon":[[-588.1,-42.3],[-576.5,-55.3],[-572.2,-56.2],[-557,-42.9],[-564,-34.8],[-573.5,-43.1],[-577.3,-38.7],[-575.5,-37.1],[-578.4,-33.7]]},
      {"source":"88774795","kind":"garage","polygon":[[-691.6,51.8],[-681.3,42.6],[-676.7,47.7],[-687.1,56.9]]},
      {"source":"88774804","kind":"block","polygon":[[-385.2,-131.8],[-383.1,-130.4],[-380.8,-133.6],[-382.7,-135],[-377.4,-141.9],[-375,-140.2],[-372.7,-143.5],[-374.9,-145.1],[-366,-156.6],[-382.1,-169.2],[-380.7,-171.3],[-384.1,-173.7],[-385.5,-171.8],[-391.5,-176.5],[-389.9,-178.6],[-393.4,-181.1],[-394.9,-179.2],[-398.7,-178.4],[-408.7,-165],[-405.9,-163.1],[-407.6,-160.6],[-404.9,-158.8],[-403.2,-161.3],[-399.7,-158.9],[-394.8,-165.5],[-380.8,-155.2],[-380.6,-155],[-381.3,-154],[-403.4,-125.4],[-395.1,-119],[-392.8,-122],[-390.6,-120.4],[-388.3,-123.7],[-390.3,-125.1]]},
      {"source":"88774806","kind":"garage","polygon":[[-688.8,65.8],[-671.8,52.6],[-663.8,62.8],[-680.8,76.1]]},
      {"source":"88774813","kind":"block","polygon":[[-428.8,-276.5],[-419.7,-272.2],[-424.6,-261.9],[-443.9,-271],[-426.9,-307.1],[-406.9,-297.7],[-411.3,-288.2],[-421.1,-292.8]]},
      {"source":"88774814","kind":"block","polygon":[[-538.2,41.8],[-537.6,38],[-538.6,36.3],[-536.5,34.7],[-538.2,32.5],[-539.9,33.7],[-547.4,23.7],[-549.3,21.3],[-557.8,27.7],[-556.1,30],[-558,31.4],[-555.9,34.3],[-553.9,32.8],[-550.6,37.2],[-573.9,54.8],[-580.4,59.7],[-574.4,67.6],[-567.8,62.7]]},
      {"source":"88774817","kind":"garage","polygon":[[-531.3,-89.5],[-528.9,-92.6],[-533.4,-96.1],[-527.4,-103.8],[-516.9,-95.7],[-525.2,-84.9]]},
      {"source":"88774823","kind":"garage","polygon":[[-460.8,-241.5],[-452.2,-258.7],[-446.6,-255.9],[-455.1,-238.6]]},
      {"source":"88775064","kind":"block","polygon":[[-445.4,-152],[-463.5,-127.2],[-464.7,-128.1],[-479.6,-107.6],[-490.2,-115.3],[-483.4,-124.8],[-481.5,-123.5],[-472.8,-135.5],[-471.4,-134.4],[-453.3,-159.2],[-452.5,-158.6],[-443.9,-170.4],[-452,-176.3],[-445.8,-184.7],[-428.7,-172.3],[-444.1,-151.1]]},
      {"source":"94254746","kind":"house","polygon":[[-543.9,-17.7],[-549.1,-12.8],[-541.6,-4.9],[-536.3,-9.8]]},
      {"source":"94254747","kind":"house","polygon":[[-616.2,6.8],[-618.6,9.2],[-619.9,7.9],[-624.1,12.2],[-616.5,19.4],[-623.9,27.1],[-626.3,24.7],[-628.3,26.8],[-630.9,24.2],[-628.9,22.2],[-632.3,19],[-633.9,20.7],[-636.4,18.3],[-634.8,16.6],[-637.7,13.9],[-637.8,10.2],[-625.6,-2.3]]},
      {"source":"94254748","kind":"house","polygon":[[-527.1,-39.9],[-522.2,-40.3],[-521.3,-39.3],[-520,-40.5],[-517.2,-37.5],[-518.6,-36.2],[-511.2,-28.1],[-513.9,-25.6],[-512.2,-23.9],[-514.7,-21.6],[-516.4,-23.4],[-519.2,-20.8],[-524.8,-27.4],[-533.4,-19.6],[-535.6,-22],[-537.9,-19.9],[-540.3,-22.6],[-538.2,-24.5],[-540.5,-27.1]]},
      {"source":"94254749","kind":"house","polygon":[[-554.3,-7.9],[-559.4,-3],[-552.3,4.8],[-547,0]]},
      {"source":"94254750","kind":"house","polygon":[[-494.2,-4],[-495.8,-2.8],[-494.5,-1],[-493.7,0.1],[-491.3,-1.7],[-489.6,0.4],[-492.1,2.3],[-491,4],[-491.3,7.2],[-492.3,8],[-491.8,8.8],[-494.7,11],[-495.3,10.3],[-502.5,15.6],[-501.7,16.7],[-505.1,19.3],[-505.9,18.2],[-507,19],[-508.7,16.6],[-513.2,10.5],[-505.4,4.7],[-504.8,2],[-512.2,-7.8],[-514.2,-6.4],[-516.3,-9.2],[-514.3,-10.6],[-516.4,-13.4],[-508.3,-19.5],[-497.9,-5.7],[-496.4,-6.9]]},
      {"source":"94254751","kind":"house","polygon":[[-587.8,-15.3],[-589.6,-13.2],[-592.4,-15.6],[-590.5,-17.7],[-593.9,-20.8],[-595.5,-19],[-598.2,-21.3],[-596.6,-23],[-599.4,-25.5],[-599.8,-29.3],[-588.1,-42.3],[-578.4,-33.7],[-580.7,-31.2],[-582,-32.4],[-586,-27.9],[-578.2,-20.9],[-585.3,-13]]},
      {"source":"94254752","kind":"house","polygon":[[-549.1,-12.8],[-554.3,-7.9],[-547,0],[-541.6,-4.9]]},
      {"source":"94254753","kind":"block","polygon":[[-481,-52.7],[-488.1,-62.5],[-481.7,-71.1],[-479.9,-69.8],[-475.7,-75.1],[-468.2,-69.2],[-441.3,-49.2],[-452.2,-34.7],[-461.4,-41.6],[-455.9,-49],[-473.1,-61.8]]},
      {"source":"94818331","kind":"house","polygon":[[-293.1,-347.8],[-288,-363.7],[-282.9,-362],[-274.8,-359.4],[-276.6,-353.9],[-284.8,-356.5],[-286.8,-350.1],[-283.2,-348.9],[-284.5,-344.9]]},
      {"source":"209819203","kind":"house","polygon":[[-360.7,54],[-364.5,48.7],[-355.4,42.1],[-351.5,47.3]]},
      {"source":"209819205","kind":"house","polygon":[[-356.8,59.2],[-360.7,54],[-351.5,47.3],[-347.7,52.6]]},
      {"source":"209819206","kind":"house","polygon":[[-376.1,68.9],[-380.1,63.5],[-370.8,56.7],[-366.9,62.1]]},
      {"source":"209819208","kind":"house","polygon":[[-380.1,63.5],[-384.1,58.1],[-374.8,51.3],[-370.8,56.7]]},
      {"source":"209819211","kind":"house","polygon":[[-364.2,85],[-368.2,79.6],[-358.9,72.8],[-355,78.2]]},
      {"source":"209819213","kind":"house","polygon":[[-360.2,90.4],[-364.2,85],[-355,78.2],[-351,83.6]]},
      {"source":"209819218","kind":"house","polygon":[[-368.2,79.6],[-372.1,74.3],[-362.9,67.4],[-358.9,72.8]]},
      {"source":"209819221","kind":"house","polygon":[[-353,64.5],[-356.8,59.2],[-347.7,52.6],[-343.9,57.8]]},
      {"source":"209819223","kind":"house","polygon":[[-372.1,74.3],[-376.1,68.9],[-366.9,62.1],[-362.9,67.4]]},
      {"source":"231510230","kind":"house","polygon":[[-380.4,115],[-385.1,109.1],[-388.3,111.6],[-391.9,107.1],[-383,100],[-379.3,104.7],[-381,106],[-376.4,111.9]]},
      {"source":"231510231","kind":"house","polygon":[[-370.7,128.6],[-375.4,122.7],[-378.6,125.2],[-382.2,120.6],[-373.2,113.6],[-369.6,118.2],[-371.3,119.5],[-366.7,125.4]]},
      {"source":"231510232","kind":"house","polygon":[[-389.7,101.3],[-394.3,95.4],[-397.6,98],[-401.2,93.4],[-392.2,86.3],[-388.6,91],[-390.3,92.3],[-385.6,98.2]]},
      {"source":"231510233","kind":"house","polygon":[[-400.3,88.2],[-404.9,82.3],[-408.2,84.8],[-411.8,80.2],[-402.8,73.2],[-399.2,77.8],[-400.9,79.1],[-396.3,85]]},
      {"source":"231510234","kind":"house","polygon":[[-360.7,141.9],[-365.4,136],[-368.6,138.5],[-372.2,134],[-363.2,126.9],[-359.6,131.6],[-361.3,132.9],[-356.7,138.8]]},
      {"source":"248225167","kind":"block","levels":2,"polygon":[[-879.9,-128.7],[-832,-70.6],[-824.4,-76.8],[-821.5,-73.3],[-779.9,-107.6],[-782.5,-110.7],[-779.4,-113.3],[-785.4,-120.6],[-827.9,-85.6],[-870,-136.8]]},
      {"source":"248225168","kind":"block","levels":2,"polygon":[[-776.9,-226.5],[-724.8,-185],[-690.1,-228.7],[-683.1,-223.1],[-685.6,-220],[-682.7,-217.7],[-716.3,-175.5],[-718.5,-177.3],[-724.6,-169.7],[-784.3,-217.2]]},
      {"source":"333642333","kind":"house","polygon":[[-460.7,128.9],[-464.5,122.4],[-468.1,124.5],[-471.1,119.4],[-461.2,113.6],[-458.2,118.7],[-460.1,119.8],[-456.3,126.2]]},
      {"source":"333642337","kind":"house","polygon":[[-378.1,151.9],[-382.4,145.7],[-379,143.4],[-382.3,138.6],[-391.7,145.1],[-388.3,149.9],[-386.6,148.7],[-382.3,154.8]]},
      {"source":"333642340","kind":"house","polygon":[[-445.4,193.9],[-449.4,187.6],[-445.9,185.4],[-449,180.4],[-458.7,186.5],[-455.5,191.5],[-453.7,190.4],[-449.7,196.7]]},
      {"source":"333642344","kind":"house","polygon":[[-416.4,98.5],[-420.7,92.3],[-417.3,89.9],[-420.6,85.1],[-430,91.6],[-426.7,96.5],[-424.9,95.2],[-420.7,101.4]]},
      {"source":"333642345","kind":"house","polygon":[[-477.8,136.8],[-481.8,130.4],[-478.4,128.2],[-481.5,123.3],[-491.1,129.4],[-488,134.3],[-486.2,133.2],[-482.2,139.5]]},
      {"source":"333642347","kind":"house","polygon":[[-452.9,143.3],[-456.7,136.8],[-460.2,138.9],[-463.2,133.8],[-453.4,128.1],[-450.4,133.1],[-452.2,134.2],[-448.5,140.7]]},
      {"source":"333642349","kind":"house","polygon":[[-407.4,111.5],[-411.7,105.3],[-408.3,103],[-411.6,98.2],[-421,104.7],[-417.6,109.5],[-415.9,108.3],[-411.6,114.4]]},
      {"source":"333642352","kind":"house","polygon":[[-469.7,150.8],[-473.7,144.4],[-470.2,142.2],[-473.3,137.3],[-482.9,143.4],[-479.8,148.4],[-478,147.2],[-474,153.5]]},
      {"source":"333642364","kind":"house","polygon":[[-444.3,156.7],[-448.1,150.2],[-451.6,152.3],[-454.6,147.3],[-444.8,141.5],[-441.8,146.5],[-443.6,147.6],[-439.9,154.1]]},
      {"source":"333642371","kind":"house","polygon":[[-397.8,124.8],[-402,118.6],[-398.7,116.2],[-402,111.4],[-411.4,117.9],[-408,122.8],[-406.2,121.5],[-402,127.7]]},
      {"source":"333642372","kind":"house","polygon":[[-461.4,164.8],[-465.4,158.4],[-461.9,156.2],[-465,151.3],[-474.7,157.4],[-471.5,162.4],[-469.7,161.2],[-465.8,167.5]]},
      {"source":"333642379","kind":"house","polygon":[[-436,170],[-439.8,163.5],[-443.4,165.6],[-446.3,160.6],[-436.5,154.8],[-433.5,159.9],[-435.4,160.9],[-431.6,167.4]]},
      {"source":"333642380","kind":"house","polygon":[[-387.2,138],[-391.4,131.8],[-388,129.4],[-391.3,124.6],[-400.7,131.1],[-397.4,136],[-395.6,134.7],[-391.4,140.9]]},
      {"source":"333642381","kind":"house","polygon":[[-453.5,179.7],[-457.5,173.3],[-454,171.1],[-457.1,166.2],[-466.7,172.2],[-463.6,177.2],[-461.8,176.1],[-457.8,182.4]]},
      {"source":"333642382","kind":"house","polygon":[[-427.3,184.4],[-431.2,177.9],[-434.7,180],[-437.7,175],[-427.8,169.2],[-424.9,174.3],[-426.7,175.4],[-422.9,181.8]]},
      {"source":"476125241","kind":"house","polygon":[[-381.2,218.3],[-394.3,200.2],[-376.6,187.4],[-363.5,205.5]]},
      {"source":"476125242","kind":"block","polygon":[[-435.9,247.7],[-445.6,228.5],[-423.7,217.5],[-414,236.6]]},
      {"source":"476125243","kind":"house","polygon":[[-489,269.9],[-497.2,247.3],[-478.7,240.6],[-470.5,263.2]]},
      {"source":"476125244","kind":"block","polygon":[[-550,141.9],[-576.3,95.1],[-563.3,87.7],[-537,134.6]]},
      {"source":"476125245","kind":"block","polygon":[[-501.4,111.5],[-532.8,68.3],[-521.3,60],[-490,103.2]]},
      {"source":"476125246","kind":"block","polygon":[[-445.6,75.9],[-473.8,27.3],[-459.6,19],[-431.4,67.6]]},
      {"source":"476125247","kind":"block","polygon":[[-395.8,45.4],[-430.4,-0.3],[-414,-11.8],[-382,35]]}
    ],
  },
  // #223 (original #1808): the open ground between those buildings (Kallby ängar, Klostergården, Nordanväg), flat coloured polygons and ribbons in the same `edge-land` mesh (no extra draw call, none on phones).
  // OSM API pull 2026-11-02, docs/references/surrounding-views/osm-north-ground-2026-11-02.json: surface car parks (amenity=parking without a building tag), landuse=grass / leisure=park + pitch (playgrounds >= 250 m²),
  // natural=scrub, the one natural=water pond, the one waterway=ditch, service / residential / tertiary roads >= 30 m and footway / cycleway / pedestrian ways >= 50 m, every one with its centroid outside the
  // terrain rectangle within 650 m of (-200, -100). Nothing within `clear` m of the terrain rectangle is drawn (the feathered band slopes over that ground). Colours, widths and lifts are *guess*, read by eye from Google 3D
  // `07_bostader_norr` (grass is lighter than the far ground, car parks and roads are asphalt grey, scrub is olive); the trees that hide most of it from above belong to #1804.
  ground: {
    clear: 90,                     // m from the terrain rectangle: skip every feature with a corner nearer (band width 70 + 20)
    lift: { yard: 0.2, scrub: 0.22, pitch: 0.22, water: 0.24, parking: 0.3 }, // m above the far ground: above the fields (0.18), parking over the paths (0.28), below the roads (0.38); roads and paths use `lift.road` / `lift.path`
    colors: { green: 0x76a24a, pitch: 0x5f9a58, scrub: 0x55703a, parking: 0x686a6e, road: 0x5f6164, path: 0xa09d94, water: 0x47657a, ditch: 0x47657a },
    items: [
      {"source":"130448445","kind":"water","polygon":[[-490.8,347.9],[-495.4,354.5],[-496.2,359.5],[-494.9,366.1],[-496,376.6],[-496.9,380.5],[-495.3,386.3],[-491.8,390.3],[-486.1,392.3],[-478.1,389.6],[-475.2,385.4],[-472.3,378.7],[-472.6,372.3],[-475.2,366.2],[-475.7,361.4],[-474.3,356.3],[-475,351.8],[-477.8,347.6],[-484.8,344.4]]},
      {"source":"145221610","kind":"road","width":4,"path":[[-12.6,463.3],[-2.2,479.2],[8.4,495.4],[18.7,511.1],[-4.9,526.5]]},
      {"source":"145221622","kind":"parking","polygon":[[-33.5,489.9],[-1.6,468.1],[26.4,508.9],[-5.5,530.7]]},
      {"source":"165719101","kind":"green","polygon":[[-157.8,537.7],[-125.8,520.1],[-105.7,503.8],[-85.3,489.4],[-61.3,481.3],[-47.6,490.2],[-24.7,520.8],[-19.4,532.9],[-31.5,547.2],[-126.8,605.3],[-140.2,605.3],[-156.3,594.7],[-169.8,576.6],[-173.9,557.4],[-165.9,544.6]]},
      {"source":"179854133","kind":"path","width":2.5,"path":[[-272.8,267.6],[-276,272.8],[-294.9,297.9],[-307.9,313.9],[-318.9,324.9],[-332.3,334.9],[-344.8,341.7],[-360.5,348.1],[-367.4,351.7],[-371.9,355.6],[-375.6,361],[-378.1,366.2],[-379.3,371.1],[-381.7,385.8],[-383.4,396.4],[-385.1,403.1],[-387.6,408.2],[-392.2,412.1],[-399.4,415.6],[-456.6,422.4],[-464.2,422.3],[-473.9,420.7],[-480.2,418.8],[-486.6,415.6],[-493.5,411.8],[-501.7,408.2],[-516.6,402.2],[-538.6,395.3],[-580.9,384.6],[-591.4,380.5],[-605.2,375.4],[-613.8,373.8],[-620.4,374.1],[-634.9,375.7],[-692.9,387.7],[-704.3,391.9],[-716.7,399.6]]},
      {"source":"333642322","kind":"parking","polygon":[[-361.8,196.5],[-371.8,183],[-356.4,171.6],[-346.4,185.1]]},
      {"source":"333646824","kind":"green","polygon":[[-569.2,304.7],[-612.6,207.6],[-580.4,183.6],[-551.8,164.2],[-491.8,278.7],[-407.9,236.7],[-401.7,237.9],[-381.2,239.1],[-289.7,229.4],[-260,208.2],[-253.8,193.4],[-273.3,201.9],[-282.2,181.4],[-262.6,172.9],[-246.5,189.2],[-234.7,174.6],[-236.5,159.8],[-219.1,152.3],[-203.1,172.9],[-190.7,177.8],[-204.7,188.3],[-237.3,215.2],[-252.9,232.7],[-267.3,255.2],[-274.4,264.4],[-276,272.8],[-303.7,253.2],[-454.2,283.1],[-454.9,284.8],[-454.1,287.2],[-455.1,287.6],[-456.2,288.2],[-457.4,285.7],[-460.2,284.5]]},
      {"source":"4454222","kind":"road","width":7,"path":[[-367.3,-323.6],[-365.3,-333.2],[-361.4,-353.4],[-355.3,-407],[-355.2,-426.1],[-355.7,-432.8],[-356.6,-445.8],[-357.3,-458.3],[-358,-469.1],[-360.1,-490.3],[-360.6,-496.4],[-364.2,-533.1],[-366.4,-557.6],[-366.2,-579.2]]},
      {"source":"23268904","kind":"road","width":4,"path":[[-603.5,279.1],[-601.1,298.8],[-602,310.2],[-603.4,313.9],[-604.9,316.4],[-607.1,317.6],[-613.2,319.1],[-627.3,322.1],[-631.6,324.2],[-636.1,328.8],[-640.7,331.9],[-645.2,332.5],[-649.7,329.7],[-651.6,326.7],[-652.5,322.2],[-653.5,290.7],[-653.7,288.2],[-653.1,286.1],[-650.8,285],[-647.8,284.5],[-603.5,279.1],[-601.6,272.3],[-600.4,264.7],[-602.3,252.6],[-603.8,247.6],[-605.9,240]]},
      {"source":"23268905","kind":"road","width":6,"path":[[-711.8,54.5],[-723,40.3],[-784.2,-37.5],[-795.7,-51.7],[-802.1,-59.4],[-805.2,-63.3],[-806.4,-65.8],[-806.3,-67.7],[-805.1,-70],[-802.7,-72],[-780,-92.2],[-777.1,-93.8],[-775.1,-94.1],[-772.6,-92.6],[-769.2,-88.9],[-768,-87.7],[-761.7,-81],[-748.5,-68],[-701.6,-20.4],[-680.1,2.3],[-671.5,12.1],[-667.5,16.7]]},
      {"source":"23268906","kind":"road","width":6,"path":[[-583,-72.5],[-586.5,-75.5],[-596.8,-84.7],[-671.6,-146.4],[-685.6,-157.9],[-696.2,-166.7],[-698.3,-168.9],[-698.8,-171.3],[-698.8,-173.4],[-697.8,-176.2],[-697.1,-177.4],[-695.2,-180.2],[-678,-202],[-676,-203.9],[-673.4,-204.8],[-670.8,-204.3],[-668.3,-202.8],[-656.7,-194.9],[-642,-185.2],[-587.3,-148.5],[-566.8,-134.8],[-545.4,-120.3]]},
      {"source":"23268907","kind":"road","width":6,"path":[[-480.4,-224.1],[-485.9,-226.9],[-495.7,-232],[-502.2,-235.4],[-541,-253.9],[-561.7,-264.9],[-583.5,-276.5],[-605,-288],[-611.2,-291.3],[-612.6,-292],[-615.5,-294.1],[-617.2,-296.9],[-616.8,-300.7],[-615,-305.5],[-606.2,-323.3],[-603.1,-329.7],[-601.8,-331.6],[-600.7,-332.4],[-599.2,-332.9]]},
      {"source":"23268908","kind":"road","width":6,"path":[[-412.5,-393.2],[-432.6,-398.4],[-442.2,-401],[-554.5,-433.2],[-557.4,-433.9],[-559.4,-435],[-561.4,-438],[-562.2,-441.5],[-561.6,-447],[-557.9,-465.1],[-555.2,-470.3],[-553.8,-471.9],[-552.5,-473.3],[-549.7,-475.1],[-546.7,-475],[-543,-475],[-429.8,-456.9],[-405.5,-453],[-400,-452.1]]},
      {"source":"23268909","kind":"road","width":6,"path":[[-408.1,-574.9],[-410.6,-577.3],[-414,-578.7],[-421.2,-581.2],[-429.7,-582.6],[-448.6,-583.5],[-456.8,-583.9],[-511.9,-586.6],[-546.9,-590.3],[-580.9,-594.6],[-636.5,-606.5],[-649.4,-609.1],[-658.5,-611.3],[-665,-612.7],[-683.2,-616.6],[-696.6,-620],[-715.2,-624.9],[-775.1,-639.2],[-782.5,-640.9]]},
      {"source":"23268911","kind":"road","width":7,"path":[[-431.6,-334.8],[-420.2,-331],[-385.8,-319.5],[-369.8,-314.3]]},
      {"source":"26125090","kind":"path","width":2.5,"path":[[-744.6,-114.3],[-755.6,-124.5],[-756.8,-126.3],[-762.9,-132.9],[-787.1,-159.1],[-829,-203.1],[-832.9,-206.6],[-836.6,-209.8],[-842.1,-224.9],[-842.9,-234.4],[-842.1,-241.4]]},
      {"source":"29985994","kind":"road","width":5,"path":[[-428.4,-344],[-425.2,-353],[-419.6,-368.9],[-412.5,-393.2],[-400,-452.1]]},
      {"source":"33140907","kind":"parking","polygon":[[-536.8,-435.7],[-477.5,-419.3],[-478.2,-416.6],[-465.6,-413.6],[-456.6,-453.3],[-490.7,-459.9],[-524.4,-464.4],[-530.5,-465.6]]},
      {"source":"33140909","kind":"parking","polygon":[[-595.1,-325.9],[-607.7,-299.6],[-602.8,-297.2],[-603.5,-295.6],[-530,-257.2],[-511.7,-294.2],[-517,-296.4],[-522.3,-297.9],[-539.7,-304.9],[-544.8,-306.2],[-561.8,-313.8],[-567.3,-315],[-579.7,-319.9]]},
      {"source":"33140918","kind":"parking","polygon":[[-692.1,-176.9],[-686.3,-172.2],[-688.1,-169.9],[-660.3,-146.5],[-638.5,-174.2],[-648.1,-181.5],[-648.7,-180.9],[-657.9,-187.8],[-663.5,-191],[-668.4,-194.6],[-670.6,-192],[-676.8,-197.1]]},
      {"source":"33140933","kind":"parking","polygon":[[-600.4,-75.8],[-614.1,-61.4],[-669.9,-3.1],[-665.8,0.8],[-596.3,-71.9]]},
      {"source":"33140943","kind":"parking","polygon":[[-796.3,-64.3],[-773.6,-33.6],[-746.9,-58],[-772.4,-84.6],[-774.9,-82.6],[-778.9,-87.2],[-797.8,-71.2],[-794.3,-66.3]]},
      {"source":"33646352","kind":"road","width":6,"path":[[-163.1,-526.6],[-174.6,-493.2],[-196.1,-429.5],[-226.4,-341.9],[-240.9,-298.1],[-243.5,-289.9]]},
      {"source":"34891470","kind":"road","width":7,"path":[[-667.5,16.7],[-657,6.7],[-613.6,-37.8],[-583,-72.5],[-545.4,-120.3],[-543.7,-122.6],[-535.2,-134.4],[-511.2,-171.1],[-481.6,-222],[-480.4,-224.1],[-466.5,-252.7],[-462.2,-261.5],[-454.6,-276.9],[-449,-289.9],[-434.8,-325.8],[-431.6,-334.8]]},
      {"source":"35022546","kind":"road","width":7,"path":[[-866.8,152.3],[-811.5,122.3],[-777.5,101.2],[-763.4,91.6],[-722.1,62.6],[-714,56.3],[-711.8,54.5],[-688.8,35.3],[-679.1,27.2],[-676.3,24.9]]},
      {"source":"36876450","kind":"road","width":4,"path":[[-587.3,-148.5],[-590.1,-144.4],[-590.6,-143.6],[-611.1,-114.6],[-602.3,-107.7],[-597,-102.7],[-592.3,-100.3],[-585.8,-100.6],[-579,-106],[-575.3,-112.3],[-574.3,-118.4],[-577.4,-123.3],[-582.1,-126.1],[-588.5,-125.6],[-594.9,-119.4],[-602.3,-107.7]]},
      {"source":"36876452","kind":"road","width":4,"path":[[-701.6,-20.4],[-705,-17.6],[-705.6,-17],[-731.2,6.6],[-723.1,15.7],[-711.8,29.9],[-691.7,12.9],[-703.6,-1.2],[-723.1,15.7]]},
      {"source":"36876453","kind":"road","width":4,"path":[[-701.8,72],[-657.2,34.5],[-650.6,31.5],[-644.9,34.1],[-640.4,40.9],[-640.3,44.1],[-642.5,48.2],[-649.3,54.2],[-672.7,73.2],[-690.1,87.8]]},
      {"source":"36876454","kind":"road","width":4,"path":[[-723,40.3],[-727.7,43.8],[-746.6,57.7],[-818,104.7],[-821.7,107.1]]},
      {"source":"36876458","kind":"road","width":4,"path":[[-481.6,-222],[-476.2,-219.2],[-463.6,-212],[-449.1,-203.5],[-445.4,-201.2],[-434.6,-196.1],[-431,-195.6],[-428.8,-197.4],[-411.5,-233.2],[-411.6,-240.7],[-416.3,-245.6],[-421.1,-247.8],[-427.3,-247.4],[-429.6,-243.9],[-449.1,-203.5]]},
      {"source":"36876459","kind":"road","width":4,"path":[[-431.1,-405.4],[-431.6,-402.9],[-432.6,-398.4],[-433.9,-393.1],[-434.9,-389.3],[-442,-371.8],[-467.1,-302.4]]},
      {"source":"39501713","kind":"path","width":2.5,"path":[[-479,-102.9],[-481.3,-105.8],[-482.3,-105],[-494.7,-95.5],[-496.3,-94.2],[-492.6,-89.3],[-497.1,-85.9],[-511,-75.1],[-517.2,-70.3],[-509.2,-59.9],[-498.4,-68.2],[-487.7,-76.5],[-490,-79.5],[-477.4,-89.2],[-471.8,-93.6],[-479,-102.9]]},
      {"source":"39501715","kind":"path","width":2.5,"path":[[-481.3,-105.8],[-489.9,-91.6],[-494.4,-84.3],[-502.4,-71.1],[-509.2,-59.9],[-526.5,-47.9],[-536.6,-38.9],[-548.6,-29.4],[-549.3,-28.8],[-576.2,-5.4]]},
      {"source":"39502412","kind":"path","width":2.5,"path":[[-577,40.8],[-580.7,38.3],[-587.5,38.8],[-589.7,40.3],[-592.1,44.6],[-592.3,46.4],[-591.5,50.4],[-588.9,53.6],[-585.7,55.2],[-580.9,55.1],[-576.4,51.9],[-574.8,48],[-577,40.8]]},
      {"source":"39502998","kind":"path","width":2.5,"path":[[-746.6,57.7],[-770.7,26],[-791,0],[-824.5,-43.9],[-821.2,-46],[-831.4,-57.9]]},
      {"source":"45211106","kind":"road","width":6,"path":[[-599.2,-332.9],[-598.3,-333],[-596.5,-332.6],[-591.5,-330.9],[-586,-328.7],[-563.2,-319.6],[-540.3,-310.6],[-518.5,-301.9],[-480.8,-287],[-474,-284.3],[-460.1,-279],[-454.6,-276.9]]},
      {"source":"87658436","kind":"green","polygon":[[-816.1,25.9],[-814,29.8],[-810.4,36.1],[-808.4,38.6],[-806,40],[-803.4,40.8],[-801.1,40.9],[-798.8,40],[-796.9,38.3],[-795.6,35.3],[-795.5,32.7],[-796.5,29],[-799.5,25.3],[-803.7,23],[-808.3,21.2],[-813,19.9],[-815.5,22.7]]},
      {"source":"88430160","kind":"parking","polygon":[[-556.4,-143.6],[-507.5,-222.8],[-503.2,-220.2],[-506,-215.7],[-496.9,-210.1],[-530.9,-155],[-539.7,-160.5],[-551.9,-140.8]]},
      {"source":"88430169","kind":"road","width":4,"path":[[-763.4,91.6],[-759.3,97.6],[-752.5,107.4],[-735.3,95.2]]},
      {"source":"88430171","kind":"pitch","polygon":[[-649.6,-148.6],[-637.6,-163.4],[-609.1,-140.3],[-621,-125.5]]},
      {"source":"88430177","kind":"green","polygon":[[-620.9,-468.4],[-614.4,-496.8],[-584.8,-491.1],[-591.6,-459.9]]},
      {"source":"88430209","kind":"path","width":2.5,"path":[[-697.7,-89],[-698.6,-87.4],[-696.3,-85.7],[-695.4,-85],[-694.9,-83.7],[-693.7,-82.8],[-690.7,-83.5],[-688.7,-82.1],[-688.1,-79.6],[-686.5,-77.2],[-682.8,-75],[-679.4,-71.5],[-678.4,-72.6],[-676.9,-73.5],[-676.4,-75],[-679.1,-76.6],[-680.9,-77.9],[-681.3,-79.7],[-680.6,-81.6],[-678.1,-82.9],[-675.9,-84.4],[-675.7,-86],[-675.8,-88.5],[-676.9,-89.1],[-680.5,-91.1],[-684.6,-86.4],[-686.1,-86.7],[-688.1,-88.8],[-688.8,-94],[-689.2,-96.2],[-690.3,-95.9],[-691.4,-95.6],[-692,-94],[-693.2,-92.4],[-694.3,-91.4],[-695,-91],[-695.8,-91],[-697.7,-89]]},
      {"source":"88430264","kind":"green","polygon":[[-815.3,-199.3],[-801.5,-213.2],[-740.3,-158.7],[-756.8,-141.2],[-780.5,-164.8]]},
      {"source":"88430268","kind":"green","polygon":[[-624.9,-450.8],[-596.9,-443.3],[-592.8,-457.4],[-621.9,-465.5]]},
      {"source":"88430273","kind":"path","width":2.5,"path":[[-559,-353.6],[-549.7,-350],[-547.8,-349.3],[-528.1,-341.7],[-518.6,-338],[-509,-334.3],[-488.9,-326.5],[-468.4,-378.7],[-485.7,-383.4],[-505.5,-388.8],[-522.6,-393.5],[-539.6,-398.1],[-543.6,-399.2],[-559,-353.6]]},
      {"source":"88430282","kind":"path","width":2.5,"path":[[-613.1,-228.4],[-604.9,-241.2],[-603.1,-244],[-574.8,-230.3],[-571.4,-228.7],[-573.9,-225.1],[-567.7,-221.2],[-568.4,-220.1],[-577.8,-205.6],[-578.9,-206.3],[-605.8,-223.7],[-613.1,-228.4]]},
      {"source":"88430311","kind":"road","width":4,"path":[[-541,-253.9],[-538.2,-259.9],[-519.8,-299.2],[-518.5,-301.9]]},
      {"source":"88430404","kind":"road","width":4,"path":[[-671.6,-146.4],[-668,-151.1],[-645.2,-181.1],[-642,-185.2]]},
      {"source":"88430424","kind":"road","width":4,"path":[[-543.7,-122.6],[-537.8,-118.5],[-527.2,-110.4],[-511,-98.3],[-512.1,-96.8],[-523.1,-82.1],[-544.5,-53.5],[-547,-55.4],[-561,-66.1],[-527.2,-110.4]]},
      {"source":"88430436","kind":"road","width":4,"path":[[-795.7,-51.7],[-791.5,-55.3],[-764.6,-78.5],[-761.7,-81]]},
      {"source":"88430504","kind":"path","width":2.5,"path":[[-519.4,-356.4],[-535,-361],[-543.5,-363.7],[-538.6,-375.9],[-535.9,-381.2],[-534.4,-384],[-531.5,-385.4],[-526.5,-386.3],[-517.4,-384.3],[-496.7,-379.8],[-485.6,-376.9],[-488.9,-368.8],[-498.1,-367.7],[-503.6,-367.4],[-507.5,-365],[-510.5,-361.8],[-512.8,-357],[-514.1,-355.1],[-519.4,-356.4]]},
      {"source":"88430532","kind":"road","width":4,"path":[[-592,-90.7],[-593.3,-89.1],[-596.8,-84.7],[-599.6,-81.4],[-616.1,-63.3],[-624.9,-54],[-647.2,-30.9],[-667.6,-10.1],[-676.3,-1.3],[-680.1,2.3]]},
      {"source":"88430553","kind":"road","width":4,"path":[[-561.7,-264.9],[-558.9,-270.8],[-541.6,-307.8],[-540.3,-310.6]]},
      {"source":"88430560","kind":"parking","polygon":[[-817.7,97.2],[-808.9,110.3],[-725.1,53.8],[-733.7,41],[-774.9,70.3]]},
      {"source":"88430564","kind":"green","polygon":[[-773.2,-33],[-739.5,8.9],[-708.4,-19.5],[-745,-57.7]]},
      {"source":"88430584","kind":"parking","polygon":[[-473.3,-299.8],[-447.3,-372.6],[-440.6,-391.3],[-438.5,-390.5],[-434.9,-389.3],[-432.7,-388.5],[-434.3,-384.2],[-429.4,-382.4],[-433.1,-372],[-434,-369.7],[-432.2,-369],[-458.8,-294.6],[-468.7,-298.2]]},
      {"source":"88430592","kind":"road","width":4,"path":[[-583.5,-276.5],[-580.8,-282.2],[-564.6,-316.6],[-563.2,-319.6]]},
      {"source":"88430598","kind":"green","polygon":[[-641.4,-457.8],[-636.9,-475],[-631.7,-494.4],[-621.5,-491.7],[-631.3,-455.1]]},
      {"source":"88430649","kind":"green","polygon":[[-594,-234.2],[-575,-221.1],[-574.7,-220.9],[-573.5,-220.1],[-573.3,-218.8],[-573.6,-217.4],[-574.3,-215.6],[-576.2,-212.3],[-578.1,-210.7],[-580.5,-209.9],[-582.6,-210.1],[-601.6,-223.2],[-602.4,-225.1],[-602.1,-227.1],[-600.7,-229.8],[-598.7,-233],[-596.6,-234]]},
      {"source":"88430670","kind":"road","width":4,"path":[[-784.2,-37.5],[-780.3,-40.7],[-751.6,-65.4],[-748.5,-68]]},
      {"source":"88430684","kind":"path","width":2.5,"path":[[-839.8,-135],[-830.6,-121.9],[-827.7,-118.7],[-825.8,-118],[-823.8,-117.6],[-821.9,-117.2],[-818.1,-117.8],[-813.1,-120.8],[-811.6,-123.4],[-811.5,-124.1],[-810.8,-128.1],[-811.2,-129.7],[-811.6,-131.1],[-812.2,-132.4],[-813.5,-135.1],[-823.7,-144.9],[-824.3,-145.5],[-826.2,-147.5],[-829.2,-149.2],[-830.9,-149.6],[-834.1,-149],[-836.9,-147.9],[-839.7,-145],[-840.4,-143.1],[-841.4,-140.2],[-840.7,-137.3],[-839.8,-135]]},
      {"source":"88430732","kind":"road","width":4,"path":[[-685.6,-157.9],[-681.9,-162.6],[-659.9,-190.7],[-656.7,-194.9]]},
      {"source":"88430748","kind":"road","width":4,"path":[[-605,-288],[-602.5,-293.5],[-587.4,-325.5],[-586,-328.7]]},
      {"source":"88453779","kind":"green","polygon":[[-665.6,-243.5],[-752.3,-301.1],[-808.9,-226.8],[-728.3,-158.5],[-757.1,-128.9],[-830.8,-203.1],[-900,-142.4],[-837.4,-62.1],[-871,-39.2],[-924.8,-126.5],[-1012.1,-79.6],[-1038.6,-231.4],[-978.7,-201],[-930.8,-260],[-907.3,-255.7],[-850.1,-359.2],[-805.3,-334.4],[-741.3,-449.2],[-769.5,-465.9],[-762.9,-480.7],[-722.7,-555.6],[-726.8,-573.4],[-716.6,-616.5],[-652.2,-597.1],[-660.6,-528.3],[-683.6,-439.8],[-581.8,-409.5],[-596.2,-373.2],[-693.6,-412.9],[-736.3,-323.9],[-644.8,-276.9]]},
      {"source":"88456528","kind":"green","polygon":[[-642.1,172.5],[-644.1,168.4],[-645.2,167.1],[-647.3,167.6],[-667.5,181.1],[-672.9,184.6],[-674.2,186.1],[-674,187.9],[-672.5,188.7],[-668.6,187.7],[-643.2,176.5],[-641.7,175.3],[-641.6,173.6]]},
      {"source":"88456529","kind":"road","width":4,"path":[[-640,159.7],[-688.1,190.4],[-682.9,201.9],[-630.5,180.1]]},
      {"source":"88456530","kind":"road","width":6,"path":[[-605.9,240],[-608.7,234.6],[-614.9,216],[-620.7,203.6],[-630.5,180.1],[-640,159.7],[-658.9,129.4],[-690.1,87.8],[-701.8,72],[-710.6,60.6],[-714,56.3]]},
      {"source":"88456554","kind":"road","width":4,"path":[[-608.7,234.6],[-613.8,236.6],[-670.3,258.8]]},
      {"source":"88456559","kind":"road","width":4,"path":[[-620.7,203.6],[-684,229.2]]},
      {"source":"88774714","kind":"parking","polygon":[[-475.1,-213.2],[-463.9,-207.5],[-422.3,-184.5],[-398.1,-233.5],[-406.5,-242.1],[-419.4,-249.7],[-434.3,-257.7],[-449.7,-264.8]]},
      {"source":"88774716","kind":"path","width":2.5,"path":[[-577,40.8],[-579.6,35.1],[-578,29.2],[-573.5,25.7],[-570.6,25.2],[-564.1,27.7],[-563.4,28.5],[-561.3,33.2],[-561.3,35.5],[-561.8,37.7],[-565.7,42.2],[-569.7,43.6],[-577,40.8]]},
      {"source":"88774745","kind":"path","width":2.5,"path":[[-468.2,-36.1],[-470.7,-34.7],[-473.7,-34.2],[-476.5,-34.5],[-480.5,-37.1],[-482.7,-41.2],[-482.5,-46.5],[-481.5,-48.3],[-479.7,-50.2],[-476.4,-52],[-475.2,-52.1],[-472.1,-52.2],[-468.8,-50.8],[-465.6,-47.1],[-464.8,-42.7],[-465.9,-38.8],[-468.2,-36.1]]},
      {"source":"88774758","kind":"green","polygon":[[-449.4,-98.4],[-454.9,-96.4],[-456.9,-91.2],[-455,-86],[-447.4,-79.3],[-443.7,-77.2],[-435.8,-87.6],[-432.4,-91.3],[-430.9,-93.5],[-430.3,-95.9],[-430,-96.5],[-429,-97.2],[-427.2,-96],[-422.3,-104.4],[-432.6,-111.3],[-435.6,-109.4],[-437.4,-107.9],[-440.2,-105.4],[-440.6,-101.4],[-441.4,-100],[-445,-101.7]]},
      {"source":"88774760","kind":"parking","polygon":[[-702.7,60.1],[-651.1,19],[-627.5,48.7],[-679,89.8]]},
      {"source":"88774775","kind":"path","width":2.5,"path":[[-574.4,-4.4],[-574.4,-1.7],[-576,-0.3],[-577.4,0.4],[-587.3,10.4],[-590.7,9.7],[-592.5,11.5],[-602.4,22.2],[-601.7,25.6],[-602.4,26.4],[-603.9,28.1],[-608.1,28.5],[-609.4,27.2],[-610.9,25.8],[-611.3,19],[-610,17.7],[-601.6,9.1],[-594.2,9.7],[-592.4,7.9],[-591.7,0.7],[-583.4,-7],[-578.6,-7.3],[-576.7,-7],[-574.7,-9],[-573.9,-11.5],[-568.4,-17.4],[-559.7,-27.6],[-557.4,-30.3],[-550.4,-30.6],[-549.3,-28.8],[-547.7,-26.1],[-550.8,-24.7],[-553.1,-21.5],[-558.6,-15.5],[-563,-10.8],[-567.8,-5.6],[-572.6,-6.3],[-574.4,-4.4]]},
      {"source":"88774802","kind":"path","width":2.5,"path":[[-402.7,-284.9],[-386.6,-279.5],[-374.7,-275],[-371.7,-273.2],[-371.7,-270.8],[-374.6,-264.4],[-379.5,-256.9],[-382.7,-253.2],[-384.4,-252.8],[-387,-254],[-407.9,-269.9]]},
      {"source":"88774805","kind":"parking","polygon":[[-570.9,-68.7],[-539.9,-45.4],[-502.5,-95.4],[-533.5,-118.6]]},
      {"source":"88774816","kind":"pitch","polygon":[[-441,-71.3],[-430.9,-85],[-419.6,-100.5],[-404.7,-89.6],[-426.2,-60.4]]},
      {"source":"88774822","kind":"path","width":2.5,"path":[[-464.6,-166.7],[-472.2,-171.2],[-474.3,-173.8],[-474,-175.9],[-471.1,-180.8],[-467.8,-182.7],[-464.1,-181.1],[-456.7,-176.9],[-450.6,-172.4],[-448,-170.3],[-448,-168.8],[-459.3,-155.5],[-480.3,-129.7],[-483.6,-125.8],[-485.5,-125.6],[-487.2,-126.7]]},
      {"source":"88775063","kind":"green","polygon":[[-424.3,-185.2],[-413.9,-181.7],[-411.9,-181.5],[-409.8,-182.6],[-383.8,-216.7],[-381.2,-219.9],[-380.9,-221.4],[-386.3,-226],[-399.2,-235.9]]},
      {"source":"88775772","kind":"path","width":2.5,"path":[[-737.7,-228.9],[-735.1,-233.1],[-733,-235.9],[-729.9,-237.9],[-727.5,-237.9],[-723.2,-235.1],[-721.2,-233.4],[-720,-232.2],[-723,-228.4],[-723,-226],[-724.2,-223.1],[-722.9,-218.3],[-723.7,-216.4],[-725.4,-214.9],[-728.7,-213.9],[-731.5,-213.8],[-733.7,-214.9],[-735.3,-216],[-733.9,-219],[-736.1,-220.8],[-736.8,-223.8],[-737.8,-227],[-737.7,-228.9]]},
      {"source":"94818335","kind":"path","width":2.5,"path":[[-286,-383.1],[-305.9,-329.1],[-310.9,-313.2]]},
      {"source":"99668471","kind":"road","width":4,"path":[[-495.7,-232],[-498.1,-227.4],[-509.1,-206.4],[-539.5,-156],[-541.7,-152.3]]},
      {"source":"99983106","kind":"scrub","polygon":[[-703.9,-462.1],[-701.1,-450],[-696.3,-447.2],[-684.7,-447.5],[-678.1,-461.2],[-668.1,-502],[-667.4,-514.7],[-670.1,-523.8],[-679.1,-529.3],[-687.3,-528.7],[-692.2,-515.8],[-690.2,-501.1],[-685.2,-492.6],[-687.2,-484.4],[-692.6,-477.4],[-697.6,-471.9],[-702.7,-465.2]]},
      {"source":"99983107","kind":"scrub","polygon":[[-829,-248.9],[-826.7,-242.3],[-818.6,-237.2],[-809.1,-232.2],[-805.1,-232.4],[-775.4,-270],[-776.1,-279.9],[-781.9,-283.9],[-798.9,-276.5],[-814.9,-262.4]]},
      {"source":"99983109","kind":"scrub","polygon":[[-753.8,-415.3],[-740.7,-411.7],[-734.4,-417.7],[-733.4,-422.5],[-727.5,-424.4],[-719.9,-429.2],[-718.5,-436],[-722.7,-441.4],[-728.6,-443.4],[-735.4,-440.1],[-747.7,-424.4]]},
      {"source":"99983117","kind":"scrub","polygon":[[-739.7,-347.2],[-735.3,-340],[-730.5,-341.9],[-724.2,-349.4],[-702,-399.2],[-698.5,-408.7],[-702.1,-415],[-706,-417.2],[-712.1,-407.5],[-737.9,-351.5]]},
      {"source":"99983121","kind":"scrub","polygon":[[-777.1,-300.7],[-776.2,-287.6],[-771.3,-283.1],[-763.9,-287],[-758.9,-294.8],[-760.5,-302.5],[-767.5,-312.7],[-775,-313.3],[-779.1,-309.3]]},
      {"source":"99983543","kind":"green","polygon":[[-266.5,-306.6],[-308.7,-327.6],[-279.4,-395.5],[-266.1,-391.1],[-244.9,-435.7],[-253.8,-428.6],[-267.5,-426.2],[-290.1,-380.6],[-334.5,-378.2],[-343.4,-324.7]]},
      {"source":"125664182","kind":"path","width":2.5,"path":[[-692,353],[-688,354],[-685,357.2],[-681.9,358.7],[-676.5,357.3],[-652.8,353.4],[-562,339.9],[-560,339.4],[-559.2,337.7],[-560.1,334.7],[-561,328],[-564.4,319.9],[-565.2,318],[-572.5,300.7],[-550.3,296.7],[-496.4,286.9]]},
      {"source":"147088964","kind":"green","polygon":[[-737.1,249.2],[-745.8,229.1],[-735.5,224.6],[-726.8,244.8]]},
      {"source":"147917868","kind":"road","width":4,"path":[[-688.1,190.4],[-704.8,190.7],[-707.5,191.1],[-749.6,208.3]]},
      {"source":"147917895","kind":"parking","polygon":[[-692.3,216.4],[-637.4,192.4],[-634.5,199],[-630.9,197.4],[-617,229],[-646.6,241.9],[-653.5,226],[-680.8,238],[-687.9,222],[-689.5,222.7]]},
      {"source":"159284502","kind":"path","width":2.5,"path":[[-842.1,-241.4],[-840.5,-251.1],[-837.3,-261],[-832.5,-269],[-828.7,-273.4],[-823.3,-279.1],[-815.9,-289.1],[-814.4,-291.4],[-813,-294.1],[-810.2,-299.9],[-808.3,-306.8],[-806.9,-315.3],[-805.7,-324.7],[-803.1,-334.9],[-803,-335.3],[-800,-342.5],[-794.4,-352.2],[-791.7,-356.7]]},
      {"source":"159284521","kind":"path","width":2.5,"path":[[-791.7,-356.7],[-779.1,-349.2],[-748.3,-332.8],[-733.6,-324.9]]},
      {"source":"159284523","kind":"path","width":2.5,"path":[[-791.7,-356.7],[-783.4,-369.8],[-777.1,-379.8],[-776.2,-381.3],[-763.2,-403.7],[-750.8,-424.5],[-735.2,-444.9]]},
      {"source":"166204715","kind":"ditch","width":2,"path":[[-593.1,353.1],[-598.3,367.4]]},
      {"source":"179854130","kind":"road","width":6,"path":[[-424.1,73.8],[-419.8,79.6],[-360.9,160.2]]},
      {"source":"179854131","kind":"road","width":6,"path":[[-483,112.9],[-479.7,118.3],[-429,204.8]]},
      {"source":"179854134","kind":"road","width":6,"path":[[-529.3,142.6],[-526.3,148.2],[-507.5,179.8],[-501.3,190.1],[-481.5,223.3],[-476.4,225],[-468.9,223.6],[-466.4,222.4],[-451.4,215.3],[-429,204.8],[-416.9,197.4],[-393.5,183],[-381.7,175.9],[-370.6,168],[-360.9,160.2],[-328.5,132.7],[-323.7,128.6],[-320.9,123.3],[-322.2,118.3],[-343.5,88.5],[-349.4,80.3],[-372,48.6],[-375.9,43.2]]},
      {"source":"209819198","kind":"road","width":6,"path":[[-440.4,84.8],[-447.4,87.2],[-454.1,90.9],[-456.1,92.1],[-461.4,97.2],[-464.9,101.5]]},
      {"source":"209819201","kind":"road","width":6,"path":[[-464.9,101.5],[-458.2,100.6],[-454,99.3],[-450.4,97],[-446.8,94.7],[-443.3,90.4],[-440.4,84.8]]},
      {"source":"209819202","kind":"road","width":6,"path":[[-464.9,101.5],[-483,112.9],[-529.3,142.6],[-560,162.7],[-591,185.2],[-605.3,195.1],[-609.6,198.1],[-616.7,201.6],[-620.7,203.6]]},
      {"source":"209819225","kind":"path","width":2.5,"path":[[-655.4,126.5],[-647.9,136.4],[-641.9,143.4],[-635.4,157],[-625.5,180.9],[-616.7,201.6]]},
      {"source":"237016909","kind":"parking","polygon":[[-360.7,109.1],[-368.6,98.1],[-350.2,84.8],[-342.3,95.7]]},
      {"source":"245484590","kind":"road","width":4,"path":[[-463.6,-212],[-441.4,-255.4]]},
      {"source":"248225182","kind":"path","width":2.5,"path":[[-625.7,-525.1],[-626.1,-543.8],[-626.6,-551.4],[-626.6,-551.7],[-625.7,-559.1],[-624.3,-570.2],[-620.3,-595]]},
      {"source":"333642407","kind":"path","width":2.5,"path":[[-322.2,118.3],[-342.7,136.9],[-396.4,63.4],[-419.8,79.6],[-449.2,98.6],[-479.7,118.3],[-502.3,132.9],[-526.3,148.2],[-549.8,162.7],[-557.4,167.2]]},
      {"source":"335403591","kind":"parking","polygon":[[-528.5,200],[-535.4,188.4],[-515.8,176.8],[-509,188.4]]},
      {"source":"335403592","kind":"parking","polygon":[[-493.5,192],[-499.9,181.5],[-481.4,170.2],[-475,180.8]]},
      {"source":"335403595","kind":"path","width":2.5,"path":[[-393.5,183],[-401.8,171.6],[-406,166.4],[-410.8,160.7],[-414.8,155.1],[-419.8,146.3],[-422.5,140.1],[-425.1,134.2],[-427.8,128.6],[-431.5,122.6],[-436.1,116.5],[-439.7,111.1],[-443,107],[-446.5,102.3],[-449.2,98.6],[-450.4,97],[-454.1,90.9],[-456.3,87.5],[-465,81.3],[-474.4,63.8],[-478.8,52.2],[-487.1,35.8],[-504.7,24.4]]},
      {"source":"335403597","kind":"path","width":2.5,"path":[[-451.4,215.3],[-502.3,132.9]]},
      {"source":"476125240","kind":"path","width":2.5,"path":[[-562.7,159],[-555.8,153],[-543.5,145.2],[-532.4,137.4],[-486.2,108.1],[-478.8,103.4],[-463.5,93.1],[-456.3,87.5],[-449.6,83.6],[-443.6,80.4],[-435.9,75.7],[-427.2,69.3],[-413.8,61],[-375.9,43.2],[-369.8,32.5],[-359.9,27],[-353.1,24.9],[-344.1,24.5],[-335.8,25.4],[-327.1,28.1],[-316.8,32.1],[-306,37.3],[-299,40.1],[-293.4,41.6]]},
      {"source":"802296865","kind":"path","width":2.5,"path":[[-815.9,-69.9],[-805.8,-56.9],[-734.2,34.1],[-733.5,36.2],[-727.7,43.8],[-722.2,50.6],[-721.7,52.7],[-721.9,54],[-722.4,55.6],[-723.4,57.2],[-725.1,59],[-766.8,88.8],[-805.8,113.4],[-808.1,113.5],[-810.5,113],[-812.3,111.8],[-814.3,110],[-818,104.7]]},
      {"source":"802296867","kind":"path","width":2.5,"path":[[-747,1.5],[-737.2,-50.8]]},
      {"source":"802296868","kind":"path","width":2.5,"path":[[-680.5,22.5],[-678.3,20.7],[-677.6,19.6],[-676.7,16.7],[-677.3,10.9],[-678.9,9],[-705,-17.6],[-737.2,-50.8],[-751.6,-65.4],[-764.6,-78.5],[-770.9,-84.9],[-768,-87.7]]},
      {"source":"802296870","kind":"path","width":2.5,"path":[[-693.2,33.6],[-704.3,42.8],[-706.2,43.8],[-710.5,43.7],[-712.8,43.1],[-714.1,42.3],[-715.8,40.9],[-718.9,37.3],[-742.6,7.1],[-747,1.5],[-780.3,-40.7],[-791.5,-55.3],[-798.3,-63.6],[-805.2,-63.3]]},
      {"source":"802296872","kind":"path","width":2.5,"path":[[-659.6,4.2],[-615.5,-40.4],[-595.2,-62.9],[-593.3,-65.1],[-592.4,-67],[-591.9,-69.2],[-591.6,-72],[-592,-73.7],[-592.8,-75.3],[-599.6,-81.4],[-699,-163.3],[-708.9,-171.1]]},
      {"source":"802296874","kind":"path","width":2.5,"path":[[-697.1,-177.4],[-692.6,-171.9],[-691.7,-170.7],[-681.9,-162.6],[-668,-151.1],[-593.3,-89.1],[-588,-85],[-586.9,-84.1],[-585.2,-83.5],[-583.3,-83.4],[-580,-83.8],[-577.8,-84.6],[-576.6,-85.5],[-555.5,-112.6],[-554.6,-114.3],[-554.5,-115.4],[-554.8,-118.1],[-555.8,-120.5],[-557.1,-122.1],[-559,-123.7],[-590.1,-144.4],[-645.2,-181.1],[-659.9,-190.7],[-670.5,-197.8],[-678,-202]]},
      {"source":"802296877","kind":"road","width":7,"path":[[-367.3,-323.6],[-382.8,-329],[-417.4,-340.3],[-428.4,-344]]},
      {"source":"802296880","kind":"road","width":5,"path":[[-369.8,-314.3],[-353.3,-309.6],[-328.4,-308.3]]},
      {"source":"802296881","kind":"path","width":2.5,"path":[[-613.4,-287.7],[-498.1,-227.4],[-491.5,-223.5],[-490.7,-222.6],[-490.2,-221.1],[-489.9,-219],[-489.9,-217.8],[-490.1,-216.7],[-490.8,-214.5],[-498.2,-200.9],[-514.4,-173.3],[-529.7,-149.5],[-538.4,-136.1]]},
      {"source":"802296884","kind":"path","width":2.5,"path":[[-427.9,-391.8],[-425.5,-390.9],[-424.3,-389.9],[-423.2,-388.6],[-422.6,-387.2],[-422.4,-385.3],[-422.8,-383.4],[-427.5,-370.8],[-454.2,-292.4]]},
      {"source":"802296885","kind":"path","width":2.5,"path":[[-571.2,-431.9],[-534.1,-421.3],[-517,-416.4],[-498.4,-411.2],[-478.3,-405.5],[-461.5,-400.8],[-441,-394.9],[-439.8,-394.4],[-438.7,-393.5],[-438.3,-392],[-438.5,-390.5]]},
      {"source":"802296886","kind":"path","width":2.5,"path":[[-562.2,-441.5],[-555.3,-437.5],[-552,-436.4],[-431.6,-402.9],[-425.5,-401.2],[-423.2,-401.2],[-419.7,-401.5],[-417.7,-402.7],[-416,-404.2],[-414.9,-406],[-406.9,-440.8],[-407.7,-442.9],[-409.7,-445.7],[-411.7,-447.6],[-414.3,-448.7],[-544.5,-471],[-547.5,-471.3],[-553.8,-471.9]]},
      {"source":"802296897","kind":"path","width":2.5,"path":[[-406,-559.9],[-405.5,-553.2],[-403.9,-547.5],[-403,-542.3],[-402.4,-534.3],[-402,-512],[-402.2,-490.8],[-403.9,-464.3],[-404.6,-462.3],[-406.6,-460.7],[-409.7,-459.7],[-422.9,-460.6],[-429.4,-461.4],[-497,-472.8],[-505.1,-474.4],[-507.5,-475.5],[-510.4,-477.8],[-514.7,-481.8],[-517.2,-483.3],[-522.4,-483.9],[-531,-485.5],[-543.7,-487.3]]},
      {"source":"802296899","kind":"path","width":2.5,"path":[[-466.1,-263.8],[-464.1,-268.4],[-463.8,-269.4],[-463.7,-271],[-464.1,-272.8],[-464.9,-274.1],[-466.1,-275.5],[-467.5,-276.6],[-469.4,-277.8],[-519.8,-299.2],[-541.6,-307.8],[-564.6,-316.6],[-587.4,-325.5],[-592.8,-327.6],[-594.2,-327.8],[-595.6,-327.6],[-596.7,-327.2],[-598,-326.3],[-599.2,-325.3],[-600.2,-323.7],[-610.3,-302.6],[-610.4,-301.6],[-610.4,-300.2],[-609.9,-299],[-609.3,-298],[-608.5,-297.2],[-607.1,-296.2],[-602.5,-293.5],[-580.8,-282.2],[-558.9,-270.8],[-538.2,-259.9],[-487.9,-233.9],[-486.5,-233.4],[-485,-233.6],[-482.1,-234.6],[-480.4,-235.8],[-478.5,-237.7],[-477.4,-239.8],[-471,-253.6]]},
      {"source":"945245666","kind":"road","width":4,"path":[[-466.4,222.4],[-454.1,252.6]]},
      {"source":"945245667","kind":"road","width":4,"path":[[-416.9,197.4],[-400.6,225.8]]},
      {"source":"945245668","kind":"parking","polygon":[[-391.6,223.4],[-406.9,196.5],[-423,205.7],[-407.7,232.5]]},
      {"source":"945245669","kind":"parking","polygon":[[-473.8,229.7],[-456.8,222.5],[-445,250.2],[-461.9,257.5]]},
      {"source":"1059549617","kind":"road","width":6,"path":[[-560.2,88.7],[-532.4,137.4],[-529.3,142.6]]},
      {"source":"1059549618","kind":"road","width":6,"path":[[-518.4,59.2],[-486.2,108.1],[-483,112.9]]},
      {"source":"1059549619","kind":"road","width":6,"path":[[-424.1,73.8],[-427.2,69.3],[-458.8,15.9]]},
      {"source":"1059549620","kind":"road","width":6,"path":[[-375.9,43.2],[-414,-11.8]]},
      {"source":"1533568487","kind":"path","width":2.5,"path":[[-776.2,-381.3],[-770.3,-381.6],[-760.9,-387.7],[-739.6,-402.3],[-724.7,-413.7],[-709.7,-426.3]]}
    ],
  },
  // trees: rows (spacing m, jitter m) along the field edges, woods as random fills; sizes follow SITE.south.treeHeight / treeRadius
  treeRows: [
    { path: [[-700, 425], [-380, 395]], spacing: 14 }, { path: [[-120, 672], [-60, 900]], spacing: 13 }, { path: [[190, 640], [270, 890]], spacing: 13 },
    { path: [[470, 600], [560, 860]], spacing: 14 }, { path: [[560, 140], [680, 520]], spacing: 13 }, { path: [[-640, 572], [-330, 662], [-30, 662], [110, 612], [330, 572]], spacing: 24 },
  ],
  woods: [
    { name: 'Höjeådalen', n: 90, polygon: [[-900, -80], [-560, -40], [-520, 60], [-760, 140], [-900, 120]] },
    { name: 'Dalgången väster om radhusen', n: 40, polygon: [[-760, 160], [-620, 130], [-560, 250], [-700, 300]] },
    { name: 'Trädgårdar Tors väg', n: 50, polygon: [[-330, -660], [120, -620], [140, -520], [-300, -500]] },
  ],
  lowMemory: { houses: false, trees: false, ground: false }, // phones: the land mesh only, without the OSM ground polygons (viewlod.js's idea: far detail is the first to go)
};

// Public #243: passive fittings; dimensions, colours and placement are visual assumptions.
// Original e21ca752 + static press height from 35738970. No exercise or personal data.
export const OUTDOOR_GYM = {
  "at": [
    -143,
    33
  ],
  "yaw": -45,
  "pad": [
    18,
    12
  ],
  "padStep": 1,
  "padLift": 0.035,
  "wood": 13075526,
  "steel": 10001817,
  "chips": 8548956,
  "post": 0.085,
  "bar": 0.03,
  "board": 0.045,
  "bench": 0.52,
  "logRadius": 0.16,
  "pullHeight": 2.35,
  "stepHeight": 0.42,
  "geometry": {
    "postSides": 8,
    "logSides": 10,
    "slatGap": 0.012,
    "footPlate": [
      0.23,
      0.12,
      0.035
    ],
    "plateOffset": 0.02,
    "pull": {
      "postX": 0.85,
      "topExtra": 0.12,
      "braceDrop": 0.2,
      "braceBack": 0.55
    },
    "press": {
      "postX": 0.65,
      "logY": 0.95,
      "logZ": 0.4,
      "logLength": 1.75,
      "benchW": 0.7,
      "benchD": 1.85,
      "footZ": 0.7,
      "footX": 0.24,
      "slatX": 0.22,
      "slatW": 0.2,
      "crossD": 0.18,
      "halfW": 0.38,
      "halfD": 0.95
    },
    "step": {
      "footX": 0.85,
      "footZ": 0.65,
      "boardW": 2.2,
      "boardD": 0.25,
      "depth": 1.8,
      "slats": 6,
      "halfW": 1.15,
      "halfD": 0.95
    }
  },
  "landscape": {
    "gravel": 11116686,
    "corten": 8276015,
    "black": 2434853,
    "padded": 6834226,
    "rope": 7830386,
    "edgeHeight": 0.1,
    "edgeWidth": 0.025,
    "grainSize": 64,
    "grainRepeat": 1.6,
    "approach": {
      "from": [
        -9,
        0
      ],
      "to": [
        -15,
        0
      ],
      "width": 2
    },
    "frame": 0.14,
    "boltR": 0.025,
    "bracket": [
      0.2,
      0.22,
      0.035
    ],
    "inclines": [
      [
        -5,
        2.4
      ],
      [
        5,
        2.7
      ]
    ],
    "incline": {
      "width": 0.75,
      "run": 2.6,
      "low": 0.3,
      "high": 1.15,
      "rails": 0.55,
      "slats": 4
    },
    "parallel": {
      "at": [
        0,
        -2.5
      ],
      "halfW": 0.9,
      "halfD": 1.1,
      "height": 1.05,
      "padR": 0.16
    },
    "benches": [
      [
        -5,
        -5
      ],
      [
        4.5,
        -5
      ]
    ],
    "bench": {
      "width": 3.2,
      "rows": 2,
      "rowDepth": 0.45,
      "height": 0.38,
      "rise": 0.22,
      "slatW": 0.24,
      "slatOffset": 0.13,
      "legInset": 0.4
    },
    "bin": {
      "at": [
        -8,
        3.8
      ],
      "width": 0.5,
      "depth": 0.5,
      "height": 0.95,
      "overhang": 0.04,
      "lid": 0.05
    },
    "lamps": {
      "at": [
        [
          -8.7,
          -5.5
        ],
        [
          8.7,
          5.5
        ]
      ],
      "height": 3.2,
      "radius": 0.045,
      "arm": 0.55,
      "head": [
        0.25,
        0.1,
        0.14
      ]
    },
    "course": {
      "postR": 0.11,
      "beamW": 0.16,
      "patch": [
        -3,
        9.5,
        6,
        2.4
      ],
      "stumps": [
        [
          -5,
          8.8,
          0.28
        ],
        [
          -4.2,
          9.6,
          0.45
        ],
        [
          -3.2,
          9.8,
          0.65
        ],
        [
          -2.2,
          9.6,
          0.4
        ],
        [
          -1,
          9.9,
          0.55
        ],
        [
          0.2,
          10.2,
          0.32
        ]
      ],
      "portal": [
        -2.5,
        14,
        2.2,
        2.5
      ],
      "net": [
        -4.5,
        12,
        2.1,
        1.5
      ],
      "netRows": 4,
      "netCols": 6,
      "ropeR": 0.012,
      "netBottom": 0.25,
      "netInset": 0.15,
      "netSag": 0.08,
      "collisionStep": 0.4,
      "balance": [
        [
          1,
          9.6,
          1,
          13,
          0.35
        ],
        [
          1,
          13,
          4,
          15,
          0.45
        ],
        [
          4,
          15,
          5.8,
          12.2,
          0.28
        ]
      ]
    }
  },
  "stations": [
    {
      "id": "pullup",
      "x": -5.2,
      "z": -2.1
    },
    {
      "id": "press",
      "x": 0,
      "z": 1.5
    },
    {
      "id": "step",
      "x": 5.1,
      "z": -2.1
    }
  ]
};

// Public #244: neutral model/pair/habitat assumptions from original 131b5d9d.
export const DUCKS = Object.freeze({
  "count": 4,
  "near": 65,
  "draw": 100,
  "speed": 0.65,
  "swimSpeed": 0.85,
  "goalReach": 0.25,
  "stopReach": 0.2,
  "maxStep": 0.1,
  "phaseSwim": 5,
  "phaseWalk": 15,
  "bob": 0.015,
  "waddle": 0.13,
  "social": {
    "seed": 1839,
    "femaleFraction": 0.5,
    "follow": 1.05,
    "pairWait": 2.7,
    "catchup": 1.35,
    "groupPeriod": 320,
    "groupSeconds": 95,
    "groupReach": 6,
    "groupSide": 1.6
  },
  "kiss": {
    "first": 20,
    "scan": 10,
    "chance": 0.12,
    "cooldown": 180,
    "near": 12,
    "reach": 2.3,
    "minDistance": 0.75,
    "aligned": 0.8,
    "speed": 0.28,
    "turn": 1.6,
    "turnGap": 0.22,
    "face": 0.04,
    "arrive": 0.002,
    "settle": 0.4,
    "duration": 2.2,
    "timeout": 15,
    "sample": 0.2,
    "rise": 0.01,
    "maxStep": 0.1,
    "phaseSwim": 5,
    "phaseWalk": 15,
    "hearts": 5,
    "heartScale": 2.5,
    "heartLift": 0.12
  },
  // Guess: try short diagonal and sideways steps to find gentler ground around a sharp bank edge.
  "bankTurns": [Math.PI / 6, -Math.PI / 6, Math.PI / 3, -Math.PI / 3, Math.PI / 2, -Math.PI / 2],
  "habitat": {
    "at": [
      -160,
      207
    ],
    "restOffsets": [
      0,
      24,
      48,
      72
    ],
    "territories": [
      [
        0,
        1
      ],
      [
        1,
        2,
        3
      ]
    ],
    "range": [
      -8,
      80
    ],
    "extraBank": 4,
    "maxShoreHeight": 1.65,
    "routeStep": 2,
    "shoreStep": 0.25,
    "sink": 0.12,
    "waterMargin": 0.08
  },
  "model": {
    "segments": [
      8,
      5
    ],
    "female": [
      8548434,
      6903870,
      9205589,
      9402710,
      11895093,
      5851702
    ],
    "speckle": [
      0.64,
      1.18
    ],
    "eyeStripe": 3747105,
    "wingBlue": 3560824,
    "blobs": [
      [
        [
          0,
          0.29,
          0
        ],
        [
          0.22,
          0.21,
          0.38
        ],
        9205601
      ],
      [
        [
          0,
          0.37,
          -0.12
        ],
        [
          0.19,
          0.1,
          0.25
        ],
        6181187
      ],
      [
        [
          0,
          0.47,
          0.23
        ],
        [
          0.115,
          0.18,
          0.12
        ],
        3493172
      ],
      [
        [
          0,
          0.61,
          0.28
        ],
        [
          0.135,
          0.13,
          0.14
        ],
        2451270
      ],
      [
        [
          0,
          0.58,
          0.44
        ],
        [
          0.1,
          0.035,
          0.12
        ],
        14855481
      ],
      [
        [
          0,
          0.33,
          -0.36
        ],
        [
          0.1,
          0.07,
          0.17
        ],
        4143410
      ]
    ],
    "paired": [
      [
        [
          0.12,
          0.65,
          0.35
        ],
        [
          0.023,
          0.025,
          0.025
        ],
        1446670
      ],
      [
        [
          0.12,
          0.035,
          0.04
        ],
        [
          0.075,
          0.03,
          0.13
        ],
        14191652
      ]
    ]
  }
});

// Public #344 (original #2202, a5983bfa; sound, calls and feeding excluded): neutral mallard dusk/night shore rest. All values *guess*.
// Hour ramps: settle from 18-20, wake from 05-07 (local clock; `settle` = night weight at which pairs head for the shore);
// `arrive` m from the rest point counts as arrived; `mateOffset` m along the river between a pair's two rest points;
// `poseEase` per s for the body weight; `crouch` m the body sinks and `tuck` rad it pitches while resting; `breath` m breathing amplitude.
export const DUCK_LIFE = Object.freeze({
  dusk: [18, 20], dawn: [5, 7], settle: .2, arrive: .28, mateOffset: .9, poseEase: 1.8, crouch: .025, tuck: .1, breath: .003,
});

// Public #323 (original #2126, 1f71fe84): mallard swim strokes, dabbling, preening, shaking, short take-off and a faint V wake. All *guess* (look, not measured).
// `every` s between idle-behaviour rolls per duck; `weights` relative odds (dabble only on water); `dur` [min, extra] s.
// Pose angles in rad; pivot/lift in m in the model frame (origin at the feet, waterline about DUCKS.habitat.sink above it).
// Take-off: player within `disturb` m and `height` m vertically, moving faster than `disturbSpeed` m/s toward the duck (above `maxSpeed` it is a teleport); `cooldown` s.
// Wake: Kelvin half-angle `angle`, `length` m behind the breast, ribbon `width` [apex, end] m, peak `alpha`, `segments` per arm,
// `lift` m over the water, `ease` per s, bank mask refreshed every `maskEvery` s; strength follows the duck's real swim speed and is zero ashore/airborne/still.
export const DUCK_MOTION = Object.freeze({
  every: [7, 14], weights: { dabble: .45, preen: .35, shake: .2 },
  dur: { dabble: [2.6, 2.4], preen: [3, 3], shake: [.85, .2], takeoff: [2.1, .5] },
  stroke: { surge: .018, neck: .07, head: -.05, roll: .025 },
  dabble: { pitch: 1.35, pivot: [.2, .02], ease: .35, dips: 2, wag: .22, neck: .35 },
  preen: { neckYaw: 1.75, neckPitch: -.35, headPitch: .85, nibble: .12, nibbleRate: 7, ease: .45 },
  shake: { roll: .35, rate: 9, wings: .6, lift: .05, head: .5 },
  takeoff: { lift: .75, rise: .55, pitch: -.35, wings: .45, disturb: 2.6, disturbSpeed: 2.2, maxSpeed: 15, cooldown: 25, height: 3 },
  wake: { angle: .34, length: 2.4, apex: .28, width: [.03, .2], alpha: .42, segments: 6, lift: .012, ease: 2.5, ripple: 9, maskEvery: .2, color: 0xe4ece9 },
});

// Public #245: anonymous id-seeded exploration/animation guesses; no real-animal survey or personal profiles.
export const OUTDOOR_CATS = {
 epoch:1793491200,drawDist:32,drawDistPhone:18,near:7,speed:.42,returnSpeed:.55,
 variation:{social:[.35,.55],play:[.3,.6],lazy:[.1,.6],shy:[.1,.6],curious:[.4,.5]},
 exploration:{daySeconds:86400,maxGoals:56,minGoals:8,speed:.55,initialRadius:100,growth:70,distanceCost:600,minRest:90,rest:1200,
 lazyGoalReduction:.6,curiosityBase:.4,repeatNovelty:.08,noise:.9,specialWeight:.25,homeLazyWeight:.25,seatReserve:2,cachePlans:12,footRadius:.12,roadMargin:.2,sampleStep:.25,maxDrop:.22,waterClear:.3,barrierCell:10,climbPitch:1.15,climbContactBlend:.3,climbMaxOffset:.5,climbPawInset:.005},
 nuzzle:{scan:3,chance:.65,cooldown:150,reach:5,minDistance:.7,speed:.32,turn:2.5,face:.12,arrive:.008,settle:.8,duration:3,timeout:25,maxHeadShift:.14,maxStep:.1,rub:.06,rubHz:[3,2],heartLift:.08,hearts:5,heartScale:2.5},
 cats:[{color:0x7b8188,zone:0,phase:0},{color:0x7b8188,zone:0,phase:140},{color:0x7b8188,zone:1,phase:60},{color:0x7b8188,zone:1,phase:300}],
 // Public #260: eight more anonymous loop cats from original f4038daae71cb0ac1c9ca1faeabc6d657f3ac223 (#1882). Routes, rests and phases
 // are the original's *guess* loops (each lap clockwise or anticlockwise by a clock hash, `vary`); names, breeds and personalities are
 // dropped and each body is one generic solid colour (*guess*). The loops are rechecked on the public scene by tools/outdoorcats260-check.mjs.
 loops:[
  // Lawn between Hus A/B: three bends (zero rest) keep the original loop clear of the public courtyard trunks at (-18.5,35.5), (-14.8,38.9), (-21,44.4).
  {color:0x7f8b97,phase:420,rest:[0,0,40,90,35,70,0,60,0,80],route:[[-20,34],[-17.6,34.4],[-13.6,38.6],[-14,40],[-14,57],[-6,61],[-25,61],[-22,57],[-21,48],[-20.1,44.5]]},
  {color:0xe6d9c2,phase:90,rest:[0,60,0,30,70,45,55,40],route:[[15,-170],[56,-170],[60,-168],[106,-168],[110,-170],[112,-193],[60,-196],[15,-193]]},
  {color:0x7b8188,phase:510,rest:[30,70,40,60,35,45,50],route:[[-100,-60],[-76,-66],[-70,-100],[-85,-115],[-95,-145],[-105,-140],[-105,-90]]},
  {color:0x6e5640,phase:200,rest:[60,30,75,40,0,50,35],route:[[-104,216],[-70,212],[-62,240],[-80,262],[-104,256],[-106,248],[-108,235]]},
  {color:0xf2f0ea,phase:330,rest:[0,45,80,35,70,50,40,60],route:[[-166,194],[-196,198],[-200,200],[-235,215],[-250,200],[-230,170],[-190,165],[-160,180]]},
  {color:0x17181a,phase:30,rest:[0,45,25,60,35,50,40,30],route:[[45,100],[79,105],[80,106],[108,104],[118,78],[100,74],[70,76],[48,80]]},
  // South of the river: the original loop crosses the public south carriageways (way 189432572 and the legacy parking crossings), so it is
  // replaced by a smaller loop on the grass between them (*guess*, checked on the public scene).
  {color:0xe8d8b8,phase:600,rest:[90,150,80,110,100,120],route:[[-20,346],[-9,345],[-8,354],[-12,361],[-18,360],[-21,352]]},
  {color:0x2a2b2e,phase:250,rest:[70,35,60,50,40,45],route:[[-35,170],[0,175],[5,215],[-20,235],[-55,225],[-60,190]]},
 ].map(c=>({...c,vary:true})),
};

// Public #322: reviewed neutral import of original #2125 (6bbfb282), values unchanged; the public uses fur, tail, ears, sit and stretch
// (no crouch/stalk consumer: the public cats have no prey).
// #2125: living cats (src/catlife.js pure helpers, src/catfur.js shader). All numbers *guess*, tuned by eye on the component views.
// fur: strand clumps per metre across/along the lie of the coat (`freq`, `along`), their ±`streak` brightness, faded out once a clump is
// smaller than `fade` px-ish (fwidth), the lie of the fur in each part's local frame (`dir`: back and down), a strand highlight
// (Kajiya-Kay, exponent `shine`, strength `sheen`, `white` of it untinted so dark coats still shine); `naked` scales both for a sphynx.
// tail: a spring (`stiff`, `damp`) trails the body's turn rate (`follow` rad per rad/s), mood flicks (per mood: flicks per second `rate`,
// size `amp` rad, length `len` s, a constant `sway` rad at `hz`), `lift` rad up for an alert tail; every output bounded by `max`/`maxLift`.
// ears: turned towards a sound or movement (up to `max` rad, at `speed` rad/s), a stimulus heard is followed `hold` s, the visitor
// moving faster than `moving` m/s counts within `reach` m; a twitch now and then (`twitch` per s, `twitchAmp` rad); flattened `flat` rad
// when cross. sit: blocks of `block` s (a multiple of the 6 s washing cycle) while it sits idle, the first always grooming (as before), then grooming / tail round the paws /
// looking about with `weights`; `flank` of grooming cycles lick the flank. stretch: after `after` s at rest it stretches for `secs` s
// as it gets up (front legs out, chest down, `bow` rad, `chest` m). crouch: a stalking cat's legs fold to (1 − `legs`), head `head` m low.
export const CAT_LIFE = {
  fur: { freq: 330, along: 0.16, streak: 0.11, fade: [0.35, 1], dir: [0, -0.55, -1], shine: 36, sheen: 0.3, white: 0.35, naked: 0.25 },
  tail: { stiff: 26, damp: 7, follow: 0.22, max: 0.75, maxLift: 0.35, lift: 0.18,
    moods: { calm: { rate: 0.07, amp: 0.22, len: 0.9, sway: 0.05, hz: 0.35 }, sleep: { rate: 0.02, amp: 0.1, len: 1.2, sway: 0, hz: 0 },
      alert: { rate: 0.35, amp: 0.3, len: 0.45, sway: 0.04, hz: 1.4 }, stalk: { rate: 0.9, amp: 0.22, len: 0.3, sway: 0.03, hz: 2.6 },
      play: { rate: 0.6, amp: 0.4, len: 0.4, sway: 0.12, hz: 1.8 }, cross: { rate: 1.3, amp: 0.6, len: 0.35, sway: 0.1, hz: 2.2 },
      happy: { rate: 0.12, amp: 0.15, len: 1.1, sway: 0.08, hz: 0.6 } } },
  ears: { max: 0.6, speed: 5, hold: 3, moving: 0.35, reach: 6, twitch: 0.12, twitchAmp: 0.22, flat: 0.55 },
  sit: { block: 18, weights: { groom: 0.35, wrap: 0.4, look: 0.25 }, flank: 0.4, wrap: 0.8 },
  stretch: { after: 20, secs: 2.4, bow: 0.32, chest: 0.055, reach: 0.95 },
  crouch: { legs: 0.38, head: 0.03, speed: 3 },
};

// Public #280 (reviewed import of original #1952, 661ba70f): pale flecks and an occasional leaf drifting downstream on Höje å, so the
// water is seen to flow (src/riverdrift.js the pure rules, src/riverdriftview.js the mesh). Passive scenery; every value is a visual *guess*.
// #282 (original #1956): water lilies on Höje å (src/riverflora.js places them, src/riverfloraview.js draws them). Everything is
// *guess*: no survey of the river's plants. `ends`: m kept clear at both ends of the line; `range`: m up / downstream of the eye that is
// filled in; `drawDist`: m from the centre line within which anything is drawn. A cluster every `every` m with chance `chance`, `pads`
// leaves within `spread` m, radius `r`, between `bank` (shares of the half width) from the centre line; a `flower` share of the leaves
// carries one. Leaves in the months `months`, flowers in `bloom`.
// #295, original #2073: artistic shape assumptions, not a species survey.
// Public leaves scale uniformly by radius: .025 raises their rim by only 2.75–5 mm.
// Public #298, reviewed original #2076: artistic assumptions, not surveyed concrete properties.
export const BRIDGE_CONCRETE = {
  size: 128, tile: 0.32, seed: 2076, pores: 0.018, flat: 8,
  bump: 0.0008, roughness: [0.94, 1], baseRoughness: 0.95,
};

export const LILY_SURFACE = {
  padSegments: 24, padRings: 2, notch: 0.22, cup: 0.025,
  veins: 7, veinWidth: 0.014, veinHeight: 0.0025, veinShade: 0.09,
  petalRows: 4, petalAcross: 2, petalCup: 0.06,
  rings: [[8, 1, 0.35, 0, 0.32], [6, 0.7, 0.75, 0.4, 0.25]],
};

export const RIVER_FLORA = {
  seed: 1956, ends: 12, range: 55, drawDist: 80,
  lilies: { every: 24, chance: 0.65, pads: [4, 9], spread: 2.2, r: [0.11, 0.2], bank: [0.45, 0.85], flower: 0.3, lift: 0.012, months: [5, 9], bloom: [6, 8],
    pad: 0x3d7a35, petal: 0xf6f3ea, heart: 0xe8c23a },
};
export const RIVER_DRIFT = {
  speed: 0.35, // m/s downstream (*guess*: the original's assumed current; no measured flow)
  path: { step: 1, smooth: 5 }, // the centre line resampled every `step` m with its corners rounded over +-`smooth` m (*guess*: a 90° bend is cut by ~1.7 m)
  pier: { clear: 0.3, bend: 3 }, // lanes pass a bridge pier `clear` m off its (askew) box, steering out over `bend` m up / downstream (*guess*)
  // On the surface (one mesh of flat quads, one draw call): `count` things within `range` m up / downstream of the camera's station, drawn
  // only while the camera is within `drawDist` m of the centre line. Lanes use `laneMax` of the channel's half width less `margin` m; things
  // fade over `fade` m at the window's ends and `endFade` m at the river's ends. Flecks: half-width `size` m (min, max), `stretch` x as long
  // along the flow, opacity `alpha` (min, max), lying `lift` m over the water. One in `leaf.share` is a leaf.
  surface: { count: 300, range: 48, drawDist: 75, laneMax: 0.82, margin: 0.4, fade: 8, endFade: 10, lift: 0.015,
    size: [0.035, 0.1], stretch: 1.7, alpha: [0.3, 0.8], color: 0xeef3ee,
    leaf: { share: 0.05, size: [0.06, 0.09], stretch: 1.6, alpha: 0.95, colors: [0x9a7a2e, 0x7d5a27, 0x6f7f35] } },
};

// Public #238: passive visual assumptions, fixed local seed; no population/catch service.
export const RIVER_FISH = {
  count: 18, seed: 1754, epoch: 1793491200, // (seed 1754: the first lives of the 18 include pike, trout, bream, perch and roach; 1752 had no pike)
  species: [
    { name: 'mört', len: 0.2, w: 0.035, h: 0.06, color: 0xa3aca8, weight: 5 },
    { name: 'abborre', len: 0.25, w: 0.045, h: 0.075, color: 0x7a8a40, weight: 4 },
    { name: 'braxen', len: 0.42, w: 0.05, h: 0.15, color: 0x9a8858, weight: 2.5 },
    { name: 'gädda', len: 0.75, w: 0.08, h: 0.1, color: 0x5f7040, weight: 1.2 },
    { name: 'öring', len: 0.45, w: 0.06, h: 0.1, color: 0x8c846c, weight: 1.2 },
    { name: 'ål', len: 0.65, w: 0.035, h: 0.035, color: 0x403e2e, weight: 0.4 },
  ],
  ends: 15, range: [8, 22], periods: [90, 200], side: 0.85, edge: 0.35, depth: [0.12, 0.1], pierClear: 0.6,
  rise: { every: [16, 36], chance: 0.6, up: 1.1, down: 0.9, show: 0.35 },
  ring: { life: 3.2, r: [0.1, 1.5], second: 0.5, glow: 0.5, night: 0.15 },
  // clearDepth, deepTint and deepOpacity are visual guesses for the fade between surface and bed.
  drawDist: 45, wag: [0.14, 7.5], murk: 0.5, opacity: 0.85, look: { flat: 0.45, wide: 1.9, shade: 0.55, deepTone: 0.6, clearDepth: 0.18, deepTint: 0.85, deepOpacity: 0.07 },
};

// Public #326 (original #2130, ef43316d): loose schools, still moments in cover and quick surface takes (src/riverfishschool.js), a local
// drawing layer over the passive fish; values unchanged from the original. Every number is a *guess* by eye (roach and bream shoal loosely
// in slow lowland streams, perch in small groups; pike, trout and eel keep to themselves), nothing measured in Höje å.
//  kinds: species that school, by group name (roach and bream mix); homeGap: m between two fish's home stretches (same swim stretch) for one
//    school; maxSize: fish per school. join / tight: m between a member's own seeded place and its leader's at which it starts to / fully keeps
//    its slot. lag: s per rank a member follows its leader's path later (a turn runs through the school). spread: m beside the leader per pair of
//    ranks (alternating sides); behind: m per rank downstream of the leader while it holds; wobble [m, rad/s]: slow drift in the slot.
//  hold: per fish alone / school, one chance per `every` [min, max] s slot (`chance`) to stand still `dur` [min, max] s in the lee of the nearest
//    cover within `reach` m (`clear` m behind it; in open water where none is), head against the current; it eases there and back at `back` m/s
//    on average (never quicker than `ease` s); it ends early once its own seeded place is `far` m off. depth: share of the way from the bed to
//    the surface it holds at behind a stone / a lily / in open water. (The public river has lily pads as cover, no stones.)
//  take: per fish alone / school, one chance per `every` [min, max] s slot (`chance`): one fish darts up (`up` s) to the surface and goes down
//    (`down` s); rings at `rings` s after the take, each living `life` s, radius `r` [start, end] m, strength `glow` (cf. RIVER_FISH.ring.glow).
//  settle: m/s at most that a drawn offset follows a sudden change; minStone: m, the smallest stone that gives cover (unused without stones).
export const RIVER_FISH_SCHOOL = {
  kinds: { mört: 'vitfisk', braxen: 'vitfisk', abborre: 'abborre' }, homeGap: 30, maxSize: 6,
  join: 14, tight: 6, lag: 0.45, spread: 0.45, behind: 0.5, wobble: [0.22, 0.11],
  hold: { every: [35, 75], chance: 0.55, dur: [6, 11], reach: 5, far: 7, clear: 0.35, back: 1.2, ease: 2, depth: { stone: 0.25, lily: 0.75, open: 0.4 } },
  take: { every: [60, 140], chance: 0.3, up: 0.35, down: 0.7, rings: [0, 0.3, 0.75], life: 2.8, r: [0.08, 1.9], glow: 0.85 },
  settle: 5, minStone: 0.2,
};

// Public #237: selected original 578ecc09 motion/appearance; four anonymous local animals (visual guesses).
// Public #271: neutral surface estimates from original #1920; existing movement settings follow.
export const SQUIRREL_SURFACE = {
  bellyBlend: [-.45,.25],
  radial: { near: 16, far: 12 },
  // z, centre y, half-width, half-height; continuous trunk and tapered face.
  body: [[-.12,.07,.015,.028],[-.085,.075,.044,.049],[-.04,.085,.043,.048],[.025,.094,.036,.043],[.065,.105,.028,.035],[.085,.12,.019,.023]],
  head: [[.058,.122,.012,.020],[.082,.128,.032,.031],[.105,.125,.032,.029],[.126,.12,.021,.017],[.142,.118,.011,.009],[.148,.12,.006,.005]],
  eyes: { scale: [.0045,.005,.0035], at: [.024,.134,.116], glint: [.001,.001,.0008], glintAt: [.0265,.1365,.118] },
  // Public #325 (original #2128 e5784ceb): a bushier plume (wider profile) with a fluffy outline: hair locks up to `fringe` x the radius
  // out of its edge, `locks` waves along it (same vertices). All *guess*, as in the original.
  tail: { rows: { near: 38, far: 18 }, radial: { near: 24, far: 12 }, profile: [[0,.013,.012],[.15,.027,.024],[.35,.048,.038],[.58,.058,.041],[.78,.056,.039],[.94,.03,.026],[1,.002,.002]],
    flow: [[9,4,.65],[5,62,.35]], ridge: .065, frost: .06, tipStart: .72, tipEnd: .90,
    fringe: .4, locks: 41 },
};

// Public #325: squirrel life details (src/squirrellife.js), original #2128 e5784ceb values. All *guess*, after field-guide descriptions of
// the red squirrel: it caches nuts mostly in autumn and digs caches up through winter into early spring (the snow months keep the
// squirrels hidden, so March is the visible winter month). `life[season]`: `bury` = the share of ground finds it buries rather than eats,
// `dig` = per s foraging, the chance it stops to dig, `scan` = per s foraging, the chance it stops, sits right up and scans for
// `scan.time` s (holds of `scan.hold` s, each snapping within `scan.snap` s to a look up to `scan.yaw` / `scan.pitch` rad); `back` is
// the original's cache-return chance (no caches here: unused). `eat`: forearm fold / wrist / head nod (rad) and nibbles per s.
// `tail` (rad per joint): S wave `amp` at `wave` Hz with `lag` rad of phase per joint, hop counter-swing, leap opening, sitting curl,
// sideways sway and wind flutter, each joint within ± `max`.
// Public-only: `ground` = the chance an arrival at a forage spot is a find (then bury or eat), and the `eat` / `bury` / `dig` pause
// lengths (s, the original's SQUIRRELS.eat and cache.bury / cache.dig); `morph` = the reference angle (rad) of the tail/head morph
// targets, the forearm swing (rad) of the paws-to-mouth morph (`tuck`: its share sitting up without food), the morsel's radius (m) and colour. Passive scenery: nothing is
// dropped, stored or found.
export const SQUIRREL_LIFE = {
  seasons: { autumn: [9, 10, 11], winter: [12, 1, 2, 3], spring: [4, 5], summer: [6, 7, 8] },
  life: {
    autumn: { bury: 0.8, dig: 0, scan: 0.05, back: 0.25 },
    winter: { bury: 0.05, dig: 0.05, scan: 0.07, back: 0.95 },
    spring: { bury: 0.2, dig: 0.02, scan: 0.06, back: 0.8 },
    summer: { bury: 0.4, dig: 0, scan: 0.05, back: 0.7 },
  },
  scan: { time: [1.6, 3.6], hold: [0.22, 0.6], snap: 0.06, yaw: 0.9, pitch: 0.22 },
  eat: { fore: -1.6, paw: -0.6, head: 0.18, nibble: 6, turn: 0.4 },
  tail: { wave: 0.55, lag: 0.9, amp: 0.09, yawAmp: 0.06, hopAmp: 0.2, leapOpen: 0.32, sitCurl: 0.1, wind: 0.08, max: 0.5 },
  ground: { find: 0.5, eat: 2.2, bury: 2.4, dig: 2.2 },
  morph: { ref: 0.25, swing: 1.5, tuck: 0.6, morsel: 0.009, morselColor: 0x7a5434 },
};

// Public #328 (original #2132, 8a89f610): the squirrels climbing the trees' real skeletons (src/squirrelclimb.js; treeform.js treeSkeleton).
// The original's values, all *guess* (red squirrels: ~0.2-0.3 kg, ~20 cm body; jumps of ~1.5-2.5 m between branches, longer only
// downwards). `cling` m from the bark's surface to the body's centre (pressed to it); `turns` turns round the trunk per m climbed (a loose
// spiral); `hop` m: the longest jump between two branch points (of one crown or two neighbouring crowns), `hopArc` [base, per m] m of the
// jump's rise; `perch` [from, to] how far out along a main limb (0 trunk, 1 tip) it sits; `outer` the part of a limb it uses for a jump
// (its reach); `limb` x climb speed along limbs; `stay` the chance a perch that ends without a leap becomes a short run or hop in the same
// crown instead of the climb down; `sway` m of the crown's wind sway (sitewind.js siteWindOffset weight) at a limb's tip, from `swayFrom` out.
export const SQUIRREL_CLIMB = {
  cling: 0.06, turns: 0.22, hop: 2.6, hopArc: [0.12, 0.1], perch: [0.45, 0.92], outer: [0.55, 1], limb: 0.8, stay: 0.6,
  sway: 0.1, swayFrom: 0.45,
};

export const SQUIRRELS = {
 simDist:70, drawDist:100, leapRange:11, groundHop:22,
 run:3.4, flee:6.5, climb:2.6, leap:5.5, perch:[3.5,8], forage:[16,36], search:[1.2,3.5],
 maxStep:.1, forageRadius:4, leapChance:.5, look:{near:15}, roam:{valley:45,spiral:1.25},
 starts:[[-150,215],[-30,128],[-170,247],[-28,328]],
 south:[-55,-5,302,352],
 animals:[
  {scale:1.25, width:1, color:0x8a5632, belly:0xd9c3a0, tail:0x9a6338, tip:null, ground:0.88, shy:4, speed:1.0, perch:1},
  {scale:1.0, width:1, color:0xa4673a, belly:0xe6d4b4, tail:0xb3733f, tip:0xf4f1e8, ground:0.55, shy:6.5, speed:1.15, perch:0.7},
  {scale:0.92, width:0.78, color:0x4f3626, belly:0xb9a88c, tail:0x5c4130, tip:null, ground:0.35, shy:9, speed:1.3, perch:1.4},
  {scale:1.25, width:1, color:0x8a5632, belly:0xd9c3a0, tail:0x9a6338, tip:null, ground:0.88, shy:4, speed:1.0, perch:1},
 ],
};

// Public #239: visual guesses; no cloud deck. floor90 keeps it well above roofs but readable;
// far400 + two100m radii puts the furthest visible position inside the existing 650m fog end.
export const BALLOON={center:{x:-30,z:30},radius:100,speed:3.5,floor:90,period:2400,window:2160,fadeIn:25,
  basketR:1.15,rim:.6,envR:8.5,envLow:5,stripes:14,far:400,
  rainbow:[0xe0302a,0xf2851c,0xf6d02a,0x3fa83c,0x2f6fd2,0x4a3aa0,0x8c3fb4]};

// Public #250, original c10d16ad: passive fixed field/fittings only.
// Placement, dimensions, heights and colours are visual guesses, not surveyed facts.
export const FOOTBALL_SITE = {
  at: [-262, -21], yaw: 0, width: 16, length: 24, runoff: 2, apron: 5, apronSpan: [-8, 12],
  goalWidth: 3, goalHeight: 1.8, goalDepth: 1.3, postR: .035, netStep: .32,
  lineWidth: .07, lineLift: .025, centerRadius: 2.5, circleSteps: 32, boxWidth: 7, boxDepth: 4,
  bench: { side: 12, offsets: [-5, 5], length: 2.1, depth: .48, seat: .48, slat: .05, back: .4, leg: .065 },
  fountain: { at: [12, 9], height: .9, base: .44, bowlR: .18 },
  colors: { line: 0xf0efe6, frame: 0xe3e5e4, net: 0xc6ccc8, wood: 0x986b45, metal: 0x686e72 },
};

// Public #268: neutral surface guesses selectively adapted from original #1918, 8e226fa183ade3ccc1bfb638427bc75e2120d7b6.
// No individual profile or colour pattern. Existing public pose pivots and palette remain authoritative; nose contact follows its surface.
export const CAT_SURFACE = {
 segments:{small:[8,6],main:[12,8],muzzle:[12,8],eye:[8,6],limb:8,ear:[4,3]},
 bodyWidth:.9,bodyTaper:.12,bodyDepth:.94,neckForward:.5,
 headWidth:[.9,.12,.28,.5],headFrontDepth:.91,
 eye:[.0105,.0072,.003],pupil:[.0026,.0062,.0012],eyePosition:[.031,.012,.054],pupilDepth:.0025,eyeYaw:.3,eyeProfile:[.22,.8],
 shut:{scale:[.0105,.0014,.0015],y:.01,z:.056},muzzleHeight:[.63,.16],muzzleDepth:[.76,.24],
 nose:{scale:[.0075,.005,.006],y:-.012,muzzleDepth:.67,offset:.004},ear:{width:.029,taper:.75,base:-.012,height:.052,back:-.012,rim:.005,recess:.008,position:[.045,.056,-.005],rotation:[-.12,0,-.18]},limbBulge:[1.04,1.08]
};

// Public #270: neutral visual assumptions selected from original a963287f; no rig/gameplay config.
export const DUCK_SURFACE = {
  radial: 16, smallRadial: 8, eyeSegments: [6,4],
  body: [[-.39,.30,.025,.035],[-.345,.295,.073,.08],[-.30,.29,.12,.12],[-.23,.29,.17,.16],[-.16,.29,.195,.18],[-.07,.29,.21,.195],[.02,.29,.215,.20],[.10,.30,.20,.195],[.18,.31,.18,.18],[.235,.335,.15,.155],[.29,.36,.11,.12],[.32,.40,.055,.065]],
  neck: [[.27,.18,.10,.09],[.40,.22,.098,.10],[.465,.25,.081,.086],[.48,.255,.08,.087],[.495,.26,.079,.088],[.55,.27,.081,.093],[.615,.275,.065,.065]],
  head: [[.17,.625,.03,.035],[.20,.64,.064,.075],[.24,.646,.084,.087],[.29,.635,.095,.088],[.35,.607,.08,.065],[.405,.585,.055,.035]],
  bill: [[.355,.582,.05,.023],[.42,.58,.087,.026],[.51,.58,.077,.018],[.5541267991,.5800000131,.05,.0108155906]],
  tail: [[-.52,.35,.045,.007],[-.45,.35,.095,.02],[-.32,.34,.105,.04]],
  wing: [[-.37,.34,.125,.008,.012],[-.25,.35,.17,.038,.045],[-.18,.355,.185,.037,.065],[-.08,.36,.19,.035,.085],[.08,.37,.17,.025,.078],[.16,.36,.145,.006,.025]],
  eye: { at: [.095,.65,.33], scale: [.005,.009,.009] },
  leg: { x: .12, at: [.085,.025], scale: [.014,.07,.015] },
  foot: { x: .12, y: .018, thickness: .012, outline: [[-.025,-.04],[-.065,.07],[-.07,.14],[-.025,.125],[0,.16],[.025,.125],[.07,.14],[.065,.07],[.025,-.04]] },
  colors: { breast: 0x684337, flank: 0xa39b89, back: 0x665b48, female: 0x8b7655, dark: 0x493d2d, green: 0x245b3a, black: 0x1b1b13, collar: 0xe7dfcc, bill: 0xd5a33b, foot: 0xc98b35 },
  plumage: { rows: 24, columns: 36, contrast: .4, rowOffset: .5, maleContrast: .35, breastZ: .17, backY: .4, stripeZ: .22, stripeY: [.625,.657], collar: [.465,.48], speculumZ: [-.25,-.10], speculumY: [.34,.40] },
};

// Public #274: neutral anatomical/appearance assumptions selected from original 8743e7d07e6a2e6b743710f27bd06d6027bd287d.
// No held, collection, export, service or interaction configuration.
export const FISH_ANATOMY = {
  pupil: 0x0c0c0c, gill: 0.62, mouth: 0x2a2018, // the pupil; the gill line darkens the side by this factor; the mouth (nose tip)
  species: {
    mört: { depth: 0.27, width: 0.12, peak: 0.6, ped: 0.3, top: 0.55, head: 0.23, nose: [2, 2], tail: 0.17, fork: 0.55, spread: 0.11,
      dorsal: [0.5, 0.64, 0.13, 0.04], anal: [0.22, 0.34, 0.08, 0.03], pec: [0.74, 0.08], pelvic: [0.5, 0.07], eye: [0.9, 0.032],
      back: 0x34463f, side: 0xc4c9c3, belly: 0xf0efe8, fins: { dorsal: 0x7a5a4c, tail: 0x8c5a48, paired: 0xc8462a, lower: 0xc8462a }, iris: 0xd0261a },
    abborre: { depth: 0.28, width: 0.13, peak: 0.6, ped: 0.28, top: 0.6, head: 0.27, nose: [1.6, 2], tail: 0.16, fork: 0.3, spread: 0.1,
      dorsal: [0.6, 0.86, 0.12, 0.05], spiny: 6, dorsal2: [0.3, 0.52, 0.09, 0.04], anal: [0.22, 0.34, 0.08, 0.03], pec: [0.7, 0.08], pelvic: [0.68, 0.08], eye: [0.88, 0.036],
      back: 0x2e3a18, side: 0x98a03c, belly: 0xe6dfbc, fins: { dorsal: 0x4c4c34, tail: 0xb4602c, paired: 0xdc4c1c, lower: 0xdc4c1c }, iris: 0xd8a01c,
      bars: [6, 0.14, 0.78, 0x1c220e] },
    braxen: { depth: 0.36, width: 0.09, peak: 0.6, ped: 0.22, top: 0.6, head: 0.2, nose: [1.6, 1.6], tail: 0.17, fork: 0.65, spread: 0.13,
      dorsal: [0.56, 0.66, 0.15, 0.03], anal: [0.08, 0.46, 0.09, 0.04], pec: [0.76, 0.08], pelvic: [0.56, 0.07], eye: [0.9, 0.03],
      back: 0x3a3524, side: 0xa48646, belly: 0xd8c69c, fins: { dorsal: 0x3e3a30, tail: 0x3e3a30, paired: 0x5a4c3a, lower: 0x4a4436 }, iris: 0xc8b88c },
    gädda: { depth: 0.14, width: 0.11, peak: 0.45, ped: 0.45, top: 0.5, head: 0.3, nose: [1.1, 3.5], tail: 0.14, fork: 0.35, spread: 0.08,
      dorsal: [0.06, 0.22, 0.08, 0.05], anal: [0.05, 0.2, 0.07, 0.04], pec: [0.68, 0.06], pelvic: [0.44, 0.05], eye: [0.84, 0.024],
      back: 0x27321a, side: 0x667438, belly: 0xe2dbbf, fins: { dorsal: 0x7c6236, tail: 0x7c6236, paired: 0x9a7038, lower: 0x8a6634 }, iris: 0xd8b02c },
    öring: { depth: 0.22, width: 0.12, peak: 0.55, ped: 0.34, top: 0.52, head: 0.24, nose: [1.7, 2], tail: 0.15, fork: 0.15, spread: 0.1,
      dorsal: [0.46, 0.62, 0.11, 0.04], adipose: [0.12, 0.18, 0.035, 0.01], anal: [0.18, 0.3, 0.07, 0.03], pec: [0.72, 0.07], pelvic: [0.46, 0.06], eye: [0.88, 0.03],
      back: 0x44463a, side: 0xb4a98a, belly: 0xefe9da, fins: { dorsal: 0x6c6250, tail: 0x6c6250, paired: 0x9a8a6a, lower: 0x9a8a6a }, iris: 0xccbc80 },
    ål: { depth: 0.065, width: 0.06, peak: 0.62, ped: 0.3, top: 0.5, head: 0.13, nose: [1.8, 2.2], tail: 0.04, fork: -0.6, spread: 0.035,
      long: [0.62, 0.42, 0.035], pec: [0.85, 0.03], eye: [0.955, 0.012],
      back: 0x2b2d1e, side: 0x5a5634, belly: 0xd6c682, fins: { dorsal: 0x5c5836, tail: 0x5c5836, paired: 0x6c6640, lower: 0x6a6440 }, iris: 0xd0c49a },
  },
};

export const RIVER_FISH_SURFACE = {
  density: { rings: 14, around: 10, finSegments: 3, eyeSegments: 6 },
  fin: { rows: 3, camber: .0025, root: .9, sweep: .32, shade: .82, ray: .12, spineNotch: .72, colorRoot: .55 },
  tailSegments: 6,
  paired: { spread: .3, drop: .45, backStart: .2, backRange: .8, segments: 4 },
  pattern: { bars: .65, spotOffset: .35, spotPhase: 17.3 },
  eel: { peduncle: .1, tailSpread: .25 },
  eye: { lift: .0018, pupil: .52, angle: .4, scale: .72 },
  gill: { width: .035, shade: .78 },
  mouth: { from: .94, band: .15, shade: .48 },
  flex: { amplitude: .14, eel: .75, waves: 7, frequency: 5.5 },
  // Retained #1765 pigment/attachment values, now shared by both densities.
  skin: { backStart: .2, backEnd: .85, bellyStart: .2, bellyEnd: .75 },
  peduncleWidth: .75, pairedAngles: [-.4,-1.35], spotLift: .0015, longFinRoot: .004,
  normalStep: [.005,.02], // numerical surface-frame differences, not anatomy dimensions
  // u, relative half-width / height, centre-y as a share of body depth.
  // The small closed mouth cap keeps the +.5 nose plane; pike has a broad flat beak.
  heads: {
    mört: [[.76,.9165,.9165,0],[.9,.62,.58,0],[.97,.3,.26,0],[1,.12,.1,0]],
    abborre: [[.76,.9165,.8487,0],[.9,.59,.51,0],[.97,.26,.22,0],[1,.1,.08,0]],
    braxen: [[.76,.8487,.8487,0],[.9,.48,.44,-.015],[.97,.23,.19,-.02],[1,.09,.08,-.02]],
    gädda: [[.72,.9756,.5738,0],[.86,.82,.3,-.01],[.96,.6,.17,-.015],[1,.45,.12,-.015]],
    öring: [[.76,.8844,.8285,0],[.9,.6,.53,0],[.97,.3,.25,0],[1,.14,.11,0]],
    ål: [[.87,.794,.7023,0],[.94,.75,.65,0],[.98,.55,.46,0],[1,.38,.3,0]],
  },
};

// Public #283 (original #1957, source 27c217ba): the look of the architectural edge lines (src/architectureedges.js,
// src/architectural-edges.js). They multiply what is drawn, reading as shadow joints instead of drawn lines: close up a joint
// darkens its surface towards `shade` × its hue by `strength` (white: 1 − 0.2 × 0.45 ≈ 9 % darker, never lighter); one-pixel
// lines do not thin with distance, so beyond `fadeNear` m from the eye the darkening fades smoothly to `fadeMin` of that at
// `fadeFar` m, where dense joints otherwise merge into ink. All *guesses* by eye (the original's before/after shots).
export const EDGE_LOOK = { strength: 0.2, shade: 0.55, fadeNear: 2.5, fadeFar: 10, fadeMin: 0.45 };

// Public #348: selected neutral original #2181 (11995f35) estimates, artistic assumptions.
export const OCCLUSION = {
  wall:{db:9,hz:1500}, door:{db:6,hz:2200}, openDoor:{db:1.2,hz:9000}, floor:{db:11,hz:1000},
  maxDb:18, minHz:700, doorClosedT:.2, ramp:.12,
  // Own public portal lookup: existing RoomMap uses 5 cm cells, at most one metre inward.
  portalStep:.05, portalReach:1,
};

/**
 * Public #347 (original #2183, source 1da6a3c94adf3115a0b5845bd87c9106f73db987): the stairwells' (Hus A / B / C / L) second baked
 * light and their surface detail. `src/stairdaylight.js`: each pane of glass in a stair core (street windows, sidelights, entrance
 * glass) is a daylight source; each vertex bakes how much of it reaches it (ONE extra float attribute `dayK`, not on phones), blended
 * in the shader by `uDay`. This public scene has no day cycle or weather (fixed clear daylight, LIGHTING.sky), so main.js sets `uDay`
 * once from `fixed` (= the original's clear noon). Everything here is a look *guess* (no photos of the stairwells' paint or treads;
 * Peab's geometry is untouched).
 */
export const STAIR_DAYLIGHT = {
  fixed: { daylight: 1, overcast: 0 }, // the public scene's fixed light: full day, clear sky (matches LIGHTING.sky and the windows' update(12, 0))
  gain: 0.8,           // how much the daylight lifts the baked colour right at a pane on a clear noon (× tint); a shoulder keeps it under white
  ambient: 0.68,       // × the baked lamp light where no daylight reaches, in full daylight (deep in the core: the lamps' share of a bright day)
  knee: 0.7,           // linear brightness above which the lifted colour is compressed smoothly towards `cap` (keeps pale paint from clipping)
  cap: 0.92,           // linear: the brightest the daylight lifts any colour (sRGB ≈ 0.96; the baked lamp light alone may stay brighter, as before)
  sharp: 2.5,          // dayK^sharp: gathers the light round the panes (a small core sums many panes, so the raw share is high almost everywhere)
  reach: 2.5,          // m: the distance at which a pane's light has fallen to half (1 / (1 + d² / reach²))
  facing: 0.45,        // share of a pane's light that reaches a surface turned away from it (the rest needs a facing surface)
  overcast: 0.55,      // how much of the light an overcast sky would remove (dayBlend; the public sky is always clear, fixed.overcast 0)
  tint: [1.0, 1.0, 1.02], // daylight, per colour channel (× gain): barely cool, so the beige floors and ceilings keep their colour
  wearHeight: 1.05,    // m above each floor: the band of hand / shoulder wear on the painted walls
  wearHalf: 0.38,      // m: half the band's height (smooth edges)
  wearAmount: 0.10,    // how much darker / dirtier the wear band is at its strongest
  detailAmount: 0.04,  // ± brightness of the world-space detail texture (paint, concrete grain)
  polish: 0.06,        // extra brightness of the polished patches on stair treads and floors (worn smooth)
  texSize: 64,         // the one shared detail texture (RGBA, seeded value noise): 16 KB
  scale: [1.7, 0.31],  // texture repeats per metre: fine grain, broad patches
};

// #345 (original #2204): illustrative condensation above the existing chimney caps and roof vent hoods, not a measured exhaust
// simulation (all values *guess*). The public scene has no weather: `monthTemp` is a neutral mean outdoor temperature per month
// (°C, Swedish climate by eye; `?month=` picks the month, the default scene month is July) and `?temp=` pins one; the wind is
// SITE_WIND's direction and power (`windAtFull` m/s at power 1). Budget: at most `maxSources`×`points` points on desktop and
// `phoneSources`×`phonePoints` on phones (20×24 / 6×12), one Points draw, no light, shadow or pass. `?steam=0..3` is the quality
// level (0 off, 1 half the sources, ≥2 full); `minLevel` 1 is the lowest drawn level. `color`/`edge` are linear RGB (the shader output is
// sRGB-encoded, so 0.9 reads as ~0.95): a whitish soft core, lighter than the pale sky, with a subtle grey rim so a puff keeps some
// contrast against snow (*guess*, by eye).
export const ROOF_STEAM = {
  cold: -8, warm: 8, windThin: 0.06, maxWind: 16, windAtFull: 12,
  monthTemp: [-4, -4, 0, 5, 11, 15, 18, 17, 12, 7, 2, -2], // Jan…Dec (*guess*)
  life: 7, rise: 0.75, windShare: 0.34, bend: 0.7, swirl: 0.18,
  size: [0.55, 2.1], alpha: 0.4, fadeIn: 0.08,
  far: 125, fadeFrom: 95, every: 0.4, maxSources: 20, phoneSources: 6,
  points: 24, phonePoints: 12, minLevel: 1, lowLevelShare: 0.5,
  outletLift: 0.04, color: [0.9, 0.92, 0.94], edge: [0.55, 0.6, 0.66],
};

// Public #369: mirror images (reflections.js, the original's QUALITY.mirrorEvery idea without its quality levels): a mirror
// in view redraws its image every `every` frames (`phone`: the lowMemory profile, *guess*: halves the extra pass there);
// `?nomirror` or `?quality=0` leave every mirror without an image, as before.
export const MIRROR_IMAGE = { every: 1, phone: 2 };

// Public #334: fixed-fitting room reflections; original #2151 (7adb45fd), neutral public loop.
// Upstream #3138 (solwation/lunden-3d-apartment 8d9fd6da7): the one live mirror image (reflections.js) is the nearest
// mirror whose glass is on screen within `maxDist` m (was 4; 6 reaches the living room's round mirror from across the
// room). *guess*; the pass's cost scales with the mirror's size on screen, so a far mirror is cheap.
export const MIRROR_VIEW = { maxDist: 6 };
export const ROOM_PROBE = {
  size: 64, far: 18, near: .05, height: 1.3, facesPerFrame: 1, keep: 6, settle: .6, check: .25,
  bands: [.06, .3, .7], margin: .03, minLevel: 1, paintedNight: .3,
  k: { chrome: 1, steel: .8, steelDark: .6, handle: .6, glass: .6, black: .5,
    porcelain: .25, appliance: .2, tile: .12, floorTile: .06 },
};
