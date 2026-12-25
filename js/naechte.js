/* The seven days, the endless mode and the day of the day: which events, how dense, what climax.
   A day is planned completely at its start from the seed: the same seed gives the same events at the same times. */
import { SPALTE } from './haus.js';

export function wuerfel(seed) {                              // mulberry32, own stream
    let s = seed | 0;
    return function () { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
export function saat(text) { let h = 2166136261; for (let i = 0; i < text.length; i++) { h = Math.imul(h ^ text.charCodeAt(i), 16777619); } return h | 0; }

/* wellen: [from, to, number of events] as share of the day; typen: weights; skript: fixed moments [share, type, choice 0..1, device] */
export const NAECHTE = [
    {
        tag: 'Montag', titel: 'Neue Kollegen', dauer: 330, wetter: 'klar', gaeste: ['knut', 'rosalie', 'theo', 'mia'],
        typen: { steckerP: 4, steckerN: 3, haenger: 5, telefon: 3, headset: 3, notebook: 3, schluessel: 4, uplink: 1, monitor: 3, tasten: 2, rechner: 2, batterie: 2, handy: 2 },
        wellen: [[0.135, 0.4, 12], [0.48, 0.7, 12], [0.8, 0.93, 6]],
        skript: [[0.007, 'steckerP', 0.2, 'pcB'], [0.027, 'haenger', 0.9, 'pcA'], [0.045, 'telefon', 0.1, 'telI'], [0.062, 'schluessel', 0.3], [0.085, 'headset', 0.7], [0.105, 'uplink', 0], [0.14, 'monitor', 0.3], [0.3, 'handy', 0.6], [0.75, 'montag', 0]]
    }, {
        tag: 'Dienstag', titel: 'Drucktag', dauer: 360, wetter: 'klar', gaeste: ['knut', 'rosalie', 'theo', 'mia', 'kater'],
        typen: { stau: 6, antwort: 6, spaghetti: 5, haenger: 4, steckerP: 3, kaffee: 3, telefon: 2, schluessel: 1, leck: 1, toner: 6, bohnen: 3, tasten: 2 },
        wellen: [[0.1, 0.34, 12], [0.42, 0.62, 12], [0.8, 0.92, 6]],
        skript: [[0.007, 'stau', 0], [0.03, 'antwort', 0], [0.055, 'spaghetti', 0], [0.075, 'kaffee', 0.3], [0.09, 'toner', 0], [0.2, 'bohnen', 0], [0.72, 'wild', 0]]
    }, {
        tag: 'Mittwoch', titel: 'Maschinentag', dauer: 380, wetter: 'nebel', gaeste: ['knut', 'rosalie', 'theo', 'mia', 'kater', 'robo'],
        typen: { dongle: 5, haenger: 5, steckerP: 4, aufzug: 3, hitze: 4, klima: 2, stau: 2, uplink: 2, spaghetti: 2, heizer: 3, platte: 2, rechner: 2, monitor: 2, batterie: 3 },
        wellen: [[0.095, 0.34, 11], [0.42, 0.64, 13], [0.8, 0.92, 6]],
        skript: [[0.007, 'dongle', 0], [0.035, 'haenger', 0.1, 'cnc'], [0.055, 'hitze', 0.3], [0.08, 'aufzug', 0], [0.72, 'maschinenstopp', 0]]
    }, {
        tag: 'Donnerstag', titel: 'Der Prüfer kommt', dauer: 390, wetter: 'nebel', gaeste: ['knut', 'rosalie', 'theo', 'mia', 'kater', 'robo', 'wackel'],
        typen: { telefon: 5, namen: 4, siegel: 5, geister: 3, still: 2, haenger: 3, steckerN: 3, schluessel: 3, marder: 3, platte: 2, antwort: 1, handy: 4, signal: 4 },
        wellen: [[0.1, 0.32, 11], [0.42, 0.63, 13], [0.8, 0.92, 7]],
        skript: [[0.006, 'siegel', 0.1], [0.03, 'telefon', 0.9], [0.055, 'namen', 0.3], [0.075, 'geister', 0.2], [0.095, 'signal', 0], [0.36, 'still', 0], [0.72, 'klingelsturm', 0.4]]
    }, {
        tag: 'Freitag', titel: 'Nur ein kleines Update', dauer: 410, wetter: 'klar', gaeste: ['knut', 'rosalie', 'theo', 'mia', 'kater', 'robo'],
        typen: { haenger: 4, telefon: 3, marder: 5, siegel: 3, namen: 3, stau: 2, antwort: 2, hitze: 2, uplink: 2, schluessel: 2, kaffee: 1, spaghetti: 1, bohnen: 2, signal: 2, handy: 2, monitor: 2 },
        wellen: [[0.095, 0.34, 11], [0.42, 0.64, 14], [0.78, 0.93, 8]],
        skript: [[0.008, 'paket', 0], [0.03, 'marder', 0.2], [0.055, 'siegel', 0.4], [0.075, 'haenger', 0.1], [0.5, 'still', 0], [0.7, 'hotfix', 0]]
    }, {
        tag: 'Samstag', titel: 'Wartungsfenster', dauer: 420, wetter: 'sturm', gaeste: ['mia', 'theo', 'kater', 'robo', 'wackel'],
        typen: { hitze: 4, klima: 2, platte: 4, leck: 5, sicherung: 4, steckerP: 3, uplink: 3, antwort: 2, siegel: 2, aufzug: 2, feuer: 1, blitz: 2, rechner: 3, monitor: 2, toner: 1 },
        wellen: [[0.09, 0.32, 11], [0.44, 0.64, 13], [0.8, 0.93, 7]],
        skript: [[0.006, 'platte', 0], [0.03, 'klima', 0], [0.05, 'leck', 0.8], [0.38, 'umzug', 0], [0.7, 'stromausfall', 0]]
    }, {
        tag: 'Sonntag', titel: 'Inventur', dauer: 450, wetter: 'nebel', gaeste: ['knut', 'rosalie', 'theo', 'mia', 'kater', 'robo', 'wackel'],
        typen: { steckerP: 2, steckerN: 2, haenger: 3, telefon: 2, headset: 1, schluessel: 2, stau: 2, antwort: 2, spaghetti: 2, dongle: 2, hitze: 3, klima: 1, platte: 2, siegel: 2, namen: 2, geister: 2, marder: 3, uplink: 2, heizer: 1, monitor: 2, tasten: 1, rechner: 1, toner: 1, batterie: 1, handy: 2, signal: 1, bohnen: 1 },
        wellen: [[0.11, 0.33, 12], [0.42, 0.62, 13], [0.74, 0.92, 12]],
        skript: [[0.008, 'haenger', 0.4], [0.025, 'antwort', 0], [0.05, 'berater', 0.3], [0.08, 'marder', 0.6], [0.4, 'still', 0], [0.7, 'wild', 0], [0.76, 'uplink', 0]]
    }
];
export const ALLE = { steckerP: 3, steckerN: 3, haenger: 4, telefon: 3, headset: 1, notebook: 1, schluessel: 2, kaffee: 1, stau: 2, antwort: 2, spaghetti: 2, dongle: 2, hitze: 3, klima: 1, platte: 2, siegel: 2, namen: 2, geister: 2, still: 1, marder: 3, uplink: 2, heizer: 2, leck: 1, aufzug: 1, sicherung: 1, monitor: 2, tasten: 2, rechner: 2, toner: 2, batterie: 1, handy: 2, signal: 2, bohnen: 2 };
const HOEHEPUNKTE = ['wild', 'montag', 'maschinenstopp', 'klingelsturm', 'stromausfall', 'paket', 'berater'];
const FUELLE = [1.05, 1.15, 1.08, 0.95, 1.05, 1.05, 1.1];          // events per wave, set with the playing machine

export function waehle(typen, z) { let s = 0; for (const k in typen) { s += typen[k]; } z *= s; for (const k in typen) { z -= typen[k]; if (z <= 0) { return k; } } return Object.keys(typen)[0]; }

const ALLE_GAESTE = ['knut', 'rosalie', 'theo', 'mia', 'kater', 'robo', 'wackel'];
export function plane(opt, dichte) {
    const w = wuerfel(opt.seed), plan = [], N = opt.modus === 'kampagne' ? NAECHTE[opt.nacht] : null;
    if (N) {
        N.skript.forEach(s => plan.push({ t: s[0] * N.dauer, typ: s[1], w: s[2], ziel: s[3] || null }));
        N.wellen.forEach(([a, b, n]) => {
            n = Math.round(n * dichte * FUELLE[opt.nacht]);
            for (let i = 0; i < n; i++) { plan.push({ t: (a + (b - a) * (i + 0.15 + 0.7 * w()) / n) * N.dauer, typ: waehle(N.typen, w()), w: w(), ziel: null }); }
        });
        plan.sort((a, b) => a.t - b.t);
        return { plan, dauer: N.dauer, wetter: N.wetter, gaeste: N.gaeste.slice(), wellen: N.wellen.map(q => [q[0] * N.dauer, q[1] * N.dauer]), typen: N.typen };
    }
    if (opt.modus === 'tag') {
        const dauer = 400, wetter = ['klar', 'nebel', 'sturm'][Math.floor(w() * 3)], n = Math.round(50 * dichte), h = HOEHEPUNKTE[Math.floor(w() * HOEHEPUNKTE.length)];
        let h2 = HOEHEPUNKTE[Math.floor(w() * HOEHEPUNKTE.length)]; if (h2 === h) { h2 = 'hotfix'; }
        [[0.02, 0.32, 0.32], [0.4, 0.62, 0.38], [0.72, 0.93, 0.3]].forEach(([a, b, teil]) => { const m = Math.round(n * teil); for (let i = 0; i < m; i++) { plan.push({ t: (a + (b - a) * (i + 0.15 + 0.7 * w()) / m) * dauer, typ: waehle(ALLE, w()), w: w(), ziel: null }); } });
        plan.push({ t: 0.37 * dauer, typ: h2, w: w(), ziel: null }, { t: 0.7 * dauer, typ: h, w: w(), ziel: null });
        plan.sort((a, b) => a.t - b.t);
        return { plan, dauer, wetter, gaeste: ALLE_GAESTE, wellen: [[0.02 * dauer, 0.32 * dauer], [0.4 * dauer, 0.62 * dauer], [0.72 * dauer, 0.93 * dauer]], typen: ALLE };
    }
    // endless: waves get denser for ever, a breather after each; planned for 40 minutes, nobody gets there
    let t = 5, k = 0; const wellen = [];
    while (t < 2400) {
        const m = Math.round((8 + k * 2.6) * dichte), lang = 48; wellen.push([t, t + lang]);
        for (let i = 0; i < m; i++) { plan.push({ t: t + lang * (i + 0.15 + 0.7 * w()) / m, typ: waehle(ALLE, w()), w: w(), ziel: null }); }
        t += lang; if (k % 2 === 1) { plan.push({ t: t, typ: HOEHEPUNKTE[Math.floor(w() * HOEHEPUNKTE.length)], w: w(), ziel: null }); t += 14; }
        t += 11; k++;
    }
    plan.sort((a, b) => a.t - b.t);
    return { plan, dauer: 1e9, wetter: ['klar', 'nebel', 'sturm'][Math.floor(w() * 3)], gaeste: ALLE_GAESTE, wellen, typen: ALLE };
}
export const TAKT_ENDLOS = 420;           // seconds until the clock of the endless mode shows the next evening
export { SPALTE };
