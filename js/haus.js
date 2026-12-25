/* The company as data: rooms, devices, sockets, slots, the way of the doors. No three.js in here, the rules and the picture both read it.
   Units: metres of a doll's house. x to the right, y up (0 = ground floor), z to the viewer. */
export const RW = 6.2, RH = 3.7, SW = 2.4, ZH = -2.6, ZV = 1.0;
export const MEER = -0.55, GRUND = -7.2, LINKS = -13.6, RECHTS = 13.6, DACH = 11.1;
export const SPALTE = [-10.5, -4.3, 4.3, 10.5];
export const KY = -4.85;                          // floor of the two capsules under water

// e = floor (-1 capsule), s = column; symbol = sign on the wall and on the patch panel
export const RAEUME = [
    { id: 0, e: 0, s: 0, name: 'CNC', symbol: 'saege' },
    { id: 1, e: 0, s: 1, name: 'Pulverbeschichtung', symbol: 'tropfen' },
    { id: 2, e: 0, s: 2, name: 'Endmontage', symbol: 'tuer' },
    { id: 3, e: 0, s: 3, name: 'Versand', symbol: 'kiste' },
    { id: 4, e: 1, s: 0, name: 'IT-Büro', symbol: 'blitz' },
    { id: 5, e: 1, s: 1, name: 'Technik', symbol: 'wuerfel' },
    { id: 6, e: 1, s: 2, name: 'Buchhaltung', symbol: 'muenze' },
    { id: 7, e: 1, s: 3, name: 'Empfang', symbol: 'blase' },
    { id: 8, e: 2, s: 0, name: 'Auftragszentrum', symbol: 'ordner' },
    { id: 9, e: 2, s: 1, name: 'Arbeitsvorbereitung', symbol: 'blatt' },
    { id: 10, e: 2, s: 2, name: 'Besprechung', symbol: 'welle' },
    { id: 11, e: 2, s: 3, name: 'Kaffeeküche', symbol: 'tasse' },
    { id: 12, e: -1, s: 0, name: 'Serverraum', symbol: 'mutter' },
    { id: 13, e: -1, s: 3, name: 'Netzwerkraum', symbol: 'anker' }
];
export const SCHACHT = 99;
export function rx(r) { return SPALTE[RAEUME[r].s]; }
export function ry(r) { const e = RAEUME[r].e; return e < 0 ? KY : e * RH; }
export function raumBei(x, y) {
    if (x < LINKS || x > RECHTS) { return -1; }
    const s = x < -7.4 ? 0 : x < -1.2 ? 1 : x <= 1.2 ? -1 : x < 7.4 ? 2 : 3;
    if (y >= -0.12 && y < DACH) { const e = Math.min(2, Math.floor((y + 0.12) / RH)); return s < 0 ? SCHACHT : e * 4 + s; }
    if (y > KY - 0.2 && y < KY + RH) { if (s === 0) { return 12; } if (s === 3) { return 13; } }
    return -1;
}

/* Devices. dx from the middle of the room, dy from its floor (point where the hand grips the switch).
   last = load on the fuse, p / n = position of the socket for power / network (from the middle of the room) */
export const GERAETE = [
    { id: 'telI', typ: 'telefon', r: 4, dx: 0.25, dy: 1.32, last: 0 },
    { id: 'telE', typ: 'telefon', r: 7, dx: -1.3, dy: 1.35, last: 0 },
    { id: 'telS', typ: 'telefon', r: 7, dx: 1.35, dy: 1.35, last: 0 },
    { id: 'pcC', typ: 'pc', r: 0, dx: -1.35, dy: 1.75, last: 1, p: [-2.25, 0.62], n: [-0.45, 0.62], schalter: 1 },
    { id: 'cnc', typ: 'cnc', r: 0, dx: 0.5, dy: 1.55, last: 2, p: [2.6, 0.62], schalter: 1 },
    { id: 'pulver', typ: 'pulver', r: 1, dx: 1.95, dy: 1.6, last: 2, p: [2.7, 0.62], schalter: 1 },
    { id: 'pcM', typ: 'pc', r: 2, dx: 1.15, dy: 1.75, last: 1, p: [2.0, 0.62], n: [2.6, 0.62], schalter: 1 },
    { id: 'etikett', typ: 'etikett', r: 3, dx: -1.35, dy: 1.45, last: 1, p: [-0.45, 0.62], schalter: 1 },
    { id: 'd3', typ: 'drei', r: 5, dx: 1.35, dy: 1.75, last: 2, p: [2.55, 0.62], schalter: 1 },
    { id: 'pcT', typ: 'pc', r: 5, dx: -0.6, dy: 1.75, last: 1, p: [0.3, 0.62], n: [-2.4, 0.62], schalter: 1 },
    { id: 'pcB', typ: 'pc', r: 6, dx: 0.35, dy: 1.75, last: 1, p: [1.15, 0.62], n: [1.95, 0.62], schalter: 1 },
    { id: 'pcA', typ: 'pc', r: 8, dx: -0.45, dy: 1.75, last: 1, p: [-0.95, 0.62], n: [-1.75, 0.62], schalter: 1 },
    { id: 'post', typ: 'post', r: 8, dx: 2.15, dy: 1.45, last: 0, still: 1 },
    { id: 'drucker', typ: 'drucker', r: 9, dx: 0.35, dy: 1.45, last: 2, p: [1.75, 0.62], schalter: 1 },
    { id: 'beamer', typ: 'beamer', r: 10, dx: 0.0, dy: 2.72, last: 1, p: [2.45, 0.62], schalter: 1 },
    { id: 'kaffee', typ: 'kaffee', r: 11, dx: -1.35, dy: 1.9, last: 2, p: [-2.45, 1.5], schalter: 1 },
    { id: 'klima', typ: 'klima', r: 12, dx: -0.75, dy: 3.12, last: 0, schalter: 1 },
    { id: 'alt', typ: 'alt', r: 12, dx: 2.25, dy: 1.75, last: 0 },
    { id: 'funk', typ: 'funk', r: 13, dx: -0.4, dy: 2.62, last: 0, p: [-0.4, 0.55], schalter: 1 }
];
export const GI = {}; GERAETE.forEach((g, i) => { GI[g.id] = i; });

// Who works where: seat, computer, direction
export const ARBEIT = { knut: { r: 6, dx: -0.55, g: 'pcB', b: 1 }, rosalie: { r: 8, dx: 0.45, g: 'pcA', b: -1 }, theo: { r: 5, dx: -1.5, g: 'pcT', b: 1 }, mia: { r: 2, dx: 0.25, g: 'pcM', b: 1 } };

// Slots for server modules: three cabinets with three drawers each
export const PLAETZE = [];
[[12, -2.2], [12, -0.72], [12, 0.76]].forEach(([r, dx], k) => { for (let j = 0; j < 3; j++) { PLAETZE.push({ r, dx, dy: 0.62 + j * 0.78, schrank: k }); } });

// Fuses: one lever per floor, in the network room
export const SICHERUNGEN = [{ e: 0, dx: -2.45 }, { e: 1, dx: -1.85 }, { e: 2, dx: -1.25 }];
export const SICHERUNG_Y = 1.75;
export const KURBEL = { r: 13, dx: -0.4, dy: 1.15 };
export const SCHALTER = { r: 13, dx: 2.62, dy: 0.75 };          // DO NOT SWITCH OFF
export const UPLINK = { r: 13, dx: 1.35, dy: 2.98 };            // the one cable everything hangs on
export const DONGLE = { r: 1, dx: 1.95, dy: 0.95 };
// Shelf of the IT office: endless supplies
export const SPENDER = [{ typ: 'klebeband', r: 4, dx: -2.45, dy: 1.42 }, { typ: 'headset', r: 4, dx: -1.55, dy: 1.42 }, { typ: 'notebook', r: 4, dx: -0.65, dy: 1.42 }, { typ: 'schluessel', r: 4, dx: -1.85, dy: 2.45 },
    // the five coloured boxes under the bench: spare parts; the sign of a problem shows the colour of its box
    { typ: 'monitor', r: 4, dx: -2.45, dy: 0.6, kiste: '#e84a5a' }, { typ: 'tasten', r: 4, dx: -1.87, dy: 0.6, kiste: '#3f9ad0' }, { typ: 'batterie', r: 4, dx: -1.29, dy: 0.6, kiste: '#ffd23f' }, { typ: 'rechner', r: 4, dx: -0.71, dy: 0.6, kiste: '#4fae5a' }, { typ: 'toner', r: 4, dx: -0.13, dy: 0.6, kiste: '#8a5ac0' },
    { typ: 'bohnen', r: 11, dx: 2.55, dy: 2.12 }];
export const VORRAT = { r: 12, dx: 1.6, dy: 0.45 };             // spare modules arrive here
export const HAKEN = [{ r: 1, dx: -2.7, dy: 1.2 }, { r: 9, dx: -2.65, dy: 1.2 }, { r: 12, dx: 2.8, dy: 0.62 }, { r: 7, dx: 2.75, dy: 1.2 }]; // extinguishers
export const SIEGEL = [{ r: 12, dx: 2.25, dy: 2.95 }, { r: 13, dx: -1.85, dy: 2.98 }, { r: 8, dx: 0.35, dy: 2.6 }];   // certificates
// Pipes: places where they can leak (dx, dy in the room)
export const ROHRE = [
    { r: 2, dx: 0.95, dy: 3.05 }, { r: 3, dx: -0.4, dy: 3.05 }, { r: 1, dx: 1.6, dy: 3.05 }, { r: 0, dx: 0.4, dy: 3.05 }, { r: 5, dx: -1.2, dy: 3.05 },
    { r: 7, dx: 0.9, dy: 3.05 }, { r: 6, dx: -0.6, dy: 3.05 }, { r: 4, dx: 1.7, dy: 3.05 }, { r: 9, dx: -0.8, dy: 3.05 }, { r: 10, dx: -1.6, dy: 3.05 }, { r: 11, dx: -0.3, dy: 3.05 }
];
// Patch panel ("name service"): four jacks and the rooms they belong to
export const PULT = { r: 13, dx: [0.45, 1.05, 1.65, 2.25], oben: 1.95, unten: 1.2, raum: [6, 8, 5, 7] };
export const ANTENNE = { x: 4.3, y: DACH + 3.0 };
export const STELZEN = [{ x: -6.2, y: -3.2 }, { x: -2.6, y: -4.9 }, { x: 2.6, y: -4.9 }, { x: 6.2, y: -3.2 }];
export const SCHLANGE = { r: 4, dx: 1.75, dy: 0 };              // the queue in front of our desk
export const DOCK = { r: 3, dx: -2.5 };
export const KAFFEE_AUSGABE = { r: 11, dx: -1.35, dy: 1.32 };
export const ARM_X = [-5.0, -3.6, -2.2, -0.8, 0.8, 2.2, 3.6, 5.0];

// The way of a door: order, papers, then along the ground floor from left to right
export const STATION = [
    { name: 'Auftrag', r: 8, g: ['pcA'] }, { name: 'Papiere', r: 9, g: ['drucker'] }, { name: 'CNC', r: 0, g: ['pcC', 'cnc'], x: [-12.6, -7.7] },
    { name: 'Pulver', r: 1, g: ['pulver'], x: [-7.2, -1.6] }, { name: 'Montage', r: 2, g: ['pcM'], x: [1.7, 7.0] }, { name: 'Versand', r: 3, g: ['etikett'], x: [7.8, 12.0] }
];
export const TAKT_TUER = 7;                                     // seconds a door needs at one station

// Hidden objects (40): every one can be gripped once; fest = stays where it is
export const FUNDE = [
    { id: 'ente', r: 5, dx: 0.35, dy: 1.27 }, { id: 'zettel', r: 6, dx: -1.6, dy: 2.35, fest: 1 }, { id: 'matte', r: 7, dx: 0.05, dy: 0.06, fest: 1 },
    { id: 'pferd', r: 7, dx: -2.6, dy: 0.45 }, { id: 'teekanne', r: 11, dx: 0.35, dy: 1.33 }, { id: 'wolke', r: 12, dx: 1.62, dy: 2.45, fest: 1 },
    { id: 'diskette', r: 0, dx: -0.62, dy: 1.32 }, { id: 'taste', r: 9, dx: 2.55, dy: 1.75, fest: 1 }, { id: 'motte', r: 5, dx: -2.3, dy: 2.55, fest: 1 },
    { id: 'honig', r: 11, dx: 2.55, dy: 2.48 }, { id: 'mauer', r: 13, dx: -2.75, dy: 0.45, fest: 1 }, { id: 'kabelsalat', r: 11, dx: 1.2, dy: 1.3 },
    { id: 'eimer', r: 13, dx: 1.35, dy: 0.3 }, { id: 'keks', r: 11, dx: 1.95, dy: 1.4 }, { id: 'angel', r: 3, dx: 0.35, dy: 1.0 },
    { id: 'kugel8', r: 10, dx: -0.75, dy: 1.24 }, { id: 'kalender', r: 8, dx: -2.45, dy: 2.35, fest: 1 }, { id: 'tuer404', r: 10, dx: 2.3, dy: 2.75, fest: 1 },
    { id: 'pokal', r: 4, dx: -0.55, dy: 2.55 }, { id: 'usb', r: 6, dx: 0.98, dy: 1.14 }, { id: 'hamster', r: 5, dx: 2.55, dy: 1.45 },
    { id: 'ring', r: 13, dx: 0.35, dy: 2.72 }, { id: 'sicherung', r: 12, dx: -2.2, dy: 2.98 }, { id: 'pingpong', r: 2, dx: -2.45, dy: 1.28 },
    { id: 'klappe', r: 13, dx: 2.6, dy: 2.6, fest: 1 }, { id: 'handbuch', r: 4, dx: -2.5, dy: 2.55 }, { id: 'schein', r: 4, dx: 0.45, dy: 2.5, fest: 1 },
    { id: 'schaf', r: 10, dx: -2.5, dy: 0.34 }, { id: 'lochkarte', r: 9, dx: -1.92, dy: 1.32 }, { id: 'kaktus', r: 8, dx: 0.55, dy: 1.45 },
    { id: 'rakete', r: 10, dx: 0.75, dy: 1.33 }, { id: 'schloss', r: 13, dx: 0.4, dy: 0.26 }, { id: 'flasche', x: -9.2, y: GRUND + 0.35 },
    { id: 'anker', x: 8.8, y: GRUND + 0.55, fest: 1 }, { id: 'toast', r: 6, dx: -2.6, dy: 1.2 }, { id: 'zauber', r: 2, dx: -1.75, dy: 1.38 },
    { id: 'brille', r: 5, dx: 1.95, dy: 0.12 }, { id: 'loch', r: 7, dx: 2.3, dy: 2.45, fest: 1 }, { id: 'boje', x: 14.45, y: -0.1, fest: 1 }, { id: 'mond', x: 11.4, y: 12.55, fest: 1 }
];
export function fundOrt(f) { return f.r === undefined ? { x: f.x, y: f.y } : { x: rx(f.r) + f.dx, y: ry(f.r) + f.dy }; }
