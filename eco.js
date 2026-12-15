/* Réviser la comptabilité nationale, Macroéconomie S1B — © 2026 Marc-Antoine Faure Colonna d'Istria
   Moteur d'économie fictive : à partir d'une liste d'opérations, calcule le TES, les séquences de comptes,
   le TEE et les agrégats. Sert au générateur de tableaux et aux cas de synthèse.
   Trois branches et trois secteurs résidents : agriculture (entrepreneurs individuels, ménages),
   industrie (SNF), services non marchands (APU) ; plus le reste du monde. TVA de 20 % sur la consommation des ménages. */

const TVA = 0.2;
function economie(p) {
  const q = Object.assign({ aM: 0, aI: 0, aX: 0, iA: 0, iM: 0, iG: 0, iH: 0, iF: 0, iX: 0, iS: 0, mI: 0, mM: 0, mF: 0, mH: 0,
    wS: 0, wG: 0, cs: 0, tS: 0, tA: 0, int: 0, dM: 0, dX: 0, IS: 0, IR: 0, ps: 0, rsX: 0 }, p);
  const e = { p: q };
  // Productions et consommations intermédiaires par branche
  e.PA = q.aM + q.aI + q.aX; e.CIA = q.iA;
  e.PI = q.iA + q.iG + q.iM + q.iH + q.iF + q.iX + q.iS; e.CII = q.aI + q.mI;
  e.PG = q.iG + q.wG; e.CIG = q.iG;
  e.VA = e.PA - e.CIA; e.VI = e.PI - e.CII; e.VG = e.PG - e.CIG; e.VAB = e.VA + e.VI + e.VG;
  e.M = q.mI + q.mM + q.mF + q.mH; e.X = q.aX + q.iX;
  e.IPA = TVA * q.aM; e.IPI = TVA * (q.iM + q.mM); e.IP = e.IPA + e.IPI;
  e.DCm = (1 + TVA) * (q.aM + q.iM + q.mM); e.DCg = e.PG;
  e.FBCFs = q.iF + q.mF; e.FBCFm = q.iH + q.mH; e.FBCF = e.FBCFs + e.FBCFm;
  e.PIB = e.VAB + e.IP;
  // Séquences
  const RS = q.wS + q.wG + q.rsX;
  e.m = { P: e.PA, CI: e.CIA, VAB: e.VA }; e.m.EBE = e.VA - q.tA;
  e.m.SBRP = e.m.EBE + RS + q.int + q.dM; e.m.RDB = e.m.SBRP - q.IR - q.cs + q.ps; e.m.DC = e.DCm; e.m.EB = e.m.RDB - e.DCm; e.m.CF = e.m.EB - e.FBCFm;
  e.s = { P: e.PI, CI: e.CII, VAB: e.VI }; e.s.EBE = e.VI - q.wS - q.tS;
  e.s.SBRP = e.s.EBE - q.int - q.dM - q.dX; e.s.RDB = e.s.SBRP - q.IS; e.s.DC = 0; e.s.EB = e.s.RDB; e.s.CF = e.s.EB - e.FBCFs - q.iS;
  e.g = { P: e.PG, CI: e.CIG, VAB: e.VG }; e.g.EBE = e.VG - q.wG;
  e.g.SBRP = e.g.EBE + q.tS + q.tA + e.IP; e.g.RDB = e.g.SBRP + q.IR + q.IS + q.cs - q.ps; e.g.DC = e.DCg; e.g.EB = e.g.RDB - e.DCg; e.g.CF = e.g.EB;
  e.r = { BS: e.M - e.X }; e.r.CF = e.M - e.X - q.rsX + q.dX;
  e.RNB = e.m.SBRP + e.s.SBRP + e.g.SBRP;
  e.PIBd = e.DCm + e.DCg + e.FBCF + q.iS + e.X - e.M;
  e.PIBr = q.wS + q.wG + e.s.EBE + e.m.EBE + e.g.EBE + q.tS + q.tA + e.IP;
  e.ok = Math.abs(e.PIBd - e.PIB) < 1e-9 && Math.abs(e.PIBr - e.PIB) < 1e-9 && Math.abs(e.m.CF + e.s.CF + e.g.CF + e.r.CF) < 1e-9 && Math.abs(e.RNB - (e.PIB + q.rsX - q.dX)) < 1e-9;
  return e;
}

/* ---------- Tirage d'une économie au hasard ---------- */
const THEMES = [
  { pays: 'Arvanie', A: 'agriculture', pa: 'produits agricoles', agri: 'Les agriculteurs', venteA: 'des céréales', I: 'industrie', pi: 'produits industriels', usine: "Une société industrielle fabrique des pâtes et des biscuits ; elle produit aussi de l'outillage", outil: 'outils agricoles', intrant: 'des engrais' },
  { pays: 'Calvène', A: 'pêche', pa: 'produits de la pêche', agri: 'Les pêcheurs', venteA: 'du poisson', I: 'industrie', pi: 'produits industriels', usine: 'Une société industrielle fabrique des conserves et entretient des bateaux', outil: 'bateaux', intrant: 'du carburant' },
  { pays: 'Sylvanie', A: 'sylviculture', pa: 'produits sylvicoles', agri: 'Les exploitants forestiers', venteA: 'du bois', I: 'industrie', pi: 'produits industriels', usine: 'Une société industrielle fabrique des meubles et des engins forestiers', outil: 'engins forestiers', intrant: 'des pièces mécaniques' },
  { pays: 'Ortanie', A: 'viticulture', pa: 'produits viticoles', agri: 'Les vignerons', venteA: 'du raisin', I: 'industrie', pi: 'produits industriels', usine: 'Une société industrielle fabrique du vin, du jus et des pressoirs', outil: 'pressoirs', intrant: 'des bouteilles' }];
const r5 = x => Math.round(x / 5) * 5;
function tirerEconomie() {
  for (;;) {
    const p = { aI: rnd(8, 20) * 5, aM: rnd(4, 12) * 5, aX: pick([0, rnd(2, 8) * 5]), iA: rnd(2, 6) * 5, mI: rnd(2, 8) * 5,
      iM: rnd(12, 28) * 5, iG: rnd(2, 6) * 5, iH: rnd(1, 5) * 5, iX: pick([0, rnd(2, 10) * 5]), iS: rnd(-2, 4) * 5, iF: pick([0, rnd(1, 4) * 5]),
      mF: rnd(2, 8) * 5, mM: pick([0, rnd(2, 8) * 5]), tA: rnd(1, 2) * 5, tS: rnd(1, 4) * 5, wG: rnd(6, 16) * 5, IR: rnd(2, 6) * 5,
      int: rnd(1, 3) * 5, dM: rnd(0, 3) * 5, dX: pick([0, rnd(1, 3) * 5]), rsX: pick([0, 0, rnd(1, 4) * 5]) };
    const VI = p.iA + p.iG + p.iM + p.iH + p.iF + p.iX + p.iS - p.aI - p.mI; if (VI < 60) continue;
    p.wS = r5(VI * (0.5 + Math.random() * 0.12)); const EBE = VI - p.wS - p.tS; if (EBE < 15) continue;
    const SB = EBE - p.int - p.dM - p.dX; if (SB < 10) continue;
    p.IS = r5(SB * 0.25); if (!p.IS) p.IS = 5; if (SB - p.IS <= 0) continue;
    p.cs = r5((p.wS + p.wG) * 0.25);
    let e = economie(p); const s = 0.08 + Math.random() * 0.1;
    p.ps = r5(e.DCm / (1 - s) - e.m.RDB); if (p.ps < 5) continue;
    e = economie(p);
    if (!e.ok || e.m.EB <= 0 || Math.abs(e.g.CF) > 0.35 * e.PG || [e.m.CF, e.s.CF, e.g.CF, e.r.CF].some(v => v === 0)) continue;
    e.t = pick(THEMES); return e;
  }
}

/* ---------- Énoncé : la liste des opérations ---------- */
function enonceEco(e, t) {
  const q = e.p; t = t || e.t; const u = t.u || 'um';
  const li = [];
  li.push(`${t.agri}, entrepreneurs individuels, vendent ${t.venteA} pour ${q.aM} ${u} aux ménages (TVA de 20 % en plus), pour ${q.aI} à la branche industrie${q.aX ? ` et pour ${q.aX} au reste du monde` : ''}. Ils achètent ${t.intrant} à l'industrie pour ${q.iA}${q.iH ? `, et des ${t.outil} pour ${q.iH}` : ''}${q.mH ? ` ; ils importent du matériel pour ${q.mH}` : ''}. Ils paient ${q.tA} d'impôts sur la production.`);
  li.push(`${t.usine}. Elle importe ${q.mI} d'énergie, consommée dans l'année. Elle vend ${q.iM} aux ménages (TVA de 20 % en plus), ${q.iG} de fournitures aux administrations${q.iX ? `, ${q.iX} au reste du monde` : ''}${q.iF ? ` ; elle produit pour ${q.iF} de machines qu'elle garde pour elle-même` : ''}. ${q.iS > 0 ? `Elle stocke ${q.iS} d'invendus.` : q.iS < 0 ? `Elle puise ${-q.iS} dans ses stocks.` : ''} Elle importe ${q.mF} de machines.`);
  li.push(`La société verse ${q.wS} de rémunérations à ses salariés, cotisations sociales comprises, et ${q.tS} d'impôts sur la production. Elle verse ${q.int} d'intérêts aux ménages${q.dM ? `, ${q.dM} de dividendes à des actionnaires résidents` : ''}${q.dX ? `, ${q.dX} de dividendes à des actionnaires étrangers` : ''}, et ${q.IS} d'impôt sur les sociétés.`);
  li.push(`Les administrations rémunèrent leurs fonctionnaires ${q.wG}, cotisations comprises, et achètent ${q.iG} de fournitures. Leurs services sont gratuits. Elles versent ${q.ps} de prestations sociales aux ménages.`);
  li.push(`Les ménages ${q.mM ? `importent pour ${q.mM} de biens de consommation (TVA en plus), ` : ''}paient ${q.IR} d'impôt sur le revenu et ${q.cs} de cotisations sociales${q.rsX ? `, et reçoivent ${q.rsX} de salaires de travailleurs frontaliers employés à l'étranger` : ''}.`);
  return `<ul class="ops">${li.map(x => `<li>${x}</li>`).join('')}</ul>`;
}

/* ---------- Tableaux attendus ---------- */
// Une cellule : nombre attendu, null pour une case vide. Les lignes ont un type : 'op', 'solde', 'sec' (titre de bloc), 'tot'.
function tesTables(e) {
  const q = e.p, tot = a => a.reduce((s, v) => s + (v || 0), 0);
  const L = (nom, P, M, IP, ci, ef) => { const R = P + M + IP, CI = tot(ci), EF = tot(ef); return [nom, P, M, IP, R, ...ci, CI, ...ef, EF, CI + EF]; };
  const cap = x => x.charAt(0).toUpperCase() + x.slice(1);
  const rA = L(cap(e.t.pa), e.PA, 0, e.IPA, [0, q.aI, 0], [e.DCm - (1 + TVA) * (q.iM + q.mM), 0, 0, 0, q.aX]);
  const rI = L(cap(e.t.pi), e.PI, e.M, e.IPI, [q.iA, q.mI, q.iG], [(1 + TVA) * (q.iM + q.mM), 0, e.FBCF, q.iS, q.iX]);
  const rG = L('Services non marchands', e.PG, 0, 0, [0, 0, 0], [0, e.DCg, 0, 0, 0]);
  const rT = ['Total', ...rA.slice(1).map((_, i) => rA[i + 1] + rI[i + 1] + rG[i + 1])];
  const A = e.t.A.charAt(0).toUpperCase() + e.t.A.slice(1);
  const z = r => Object.assign(r.map(v => (v === 0 ? null : v)), { t: r.t });
  return [
    { titre: 'Équilibre des produits', groups: [['', 1], ['Ressources', 4], ['Consommations intermédiaires des branches', 4], ['Emplois finals', 6], ['', 1]],
      head: ['Produits', 'P', 'M', 'IP', 'Total', A, 'Industrie', 'APU', 'Total', 'DC mén.', 'DC APU', 'FBCF', 'VS', 'X', 'Total', 'Emplois'],
      sep: [1, 5, 9, 15], rows: [rA, rI, rG, Object.assign(rT, { t: 'tot' })].map(z) },
    { titre: 'Comptes de production des branches', head: ['', A, 'Industrie', 'APU', 'Total'],
      rows: [['Production', e.PA, e.PI, e.PG, e.PA + e.PI + e.PG], ['Consommations intermédiaires', e.CIA, e.CII, e.CIG, e.CIA + e.CII + e.CIG], Object.assign(['Valeur ajoutée brute', e.VA, e.VI, e.VG, e.VAB], { t: 'tot' })].map(z) }];
}
// TEE : colonnes SNF, APU, Mén., RdM, B&S, Total de chaque côté (présentation du cours)
function teeTable(e) {
  const q = e.p, n = v => (v === 0 ? null : v);
  const R = (nom, E, Rr, t = 'op') => {
    const sE = E.some(v => v != null) ? E.reduce((s, v) => s + (v || 0), 0) : null, sR = Rr.some(v => v != null) ? Rr.reduce((s, v) => s + (v || 0), 0) : null;
    return Object.assign([...E, sE, nom, ...Rr, sR], { t });
  };
  const S = nom => Object.assign([nom], { t: 'sec' });
  const _ = null;
  return { titre: 'Tableau économique d\'ensemble', groups: [['Emplois', 6], ['', 1], ['Ressources', 6]], head: ['SNF', 'APU', 'Mén.', 'RdM', 'B&S', 'Total', 'Opérations', 'SNF', 'APU', 'Mén.', 'RdM', 'B&S', 'Total'], sep: [6, 7], op: 6,
    rows: [
      S('Compte de production'),
      R('Exportations', [_, _, _, n(e.X), _], [_, _, _, _, n(e.X)]),
      R('Importations', [_, _, _, _, n(e.M)], [_, _, _, n(e.M), _]),
      R('Production', [_, _, _, _, e.PA + e.PI + e.PG], [e.PI, e.PG, e.PA, _, _]),
      R('Consommation intermédiaire', [e.CII, e.CIG, e.CIA, _, _], [_, _, _, _, e.CIA + e.CII + e.CIG]),
      R('Solde des échanges extérieurs de biens et services', [_, _, _, e.r.BS, _], [_, _, _, _, _], 'solde'),
      R('Valeur ajoutée brute', [e.VI, e.VG, e.VA, _, _], [e.VI, e.VG, e.VA, _, _], 'solde'),
      S("Compte d'exploitation et compte de répartition primaire"),
      R('Rémunération des salariés', [q.wS, q.wG, _, n(q.rsX), _], [_, _, q.wS + q.wG + q.rsX, _, _]),
      R('Autres impôts sur la production', [q.tS, _, q.tA, _, _], [_, q.tS + q.tA, _, _, _]),
      R('Impôts sur les produits (TVA)', [_, _, _, _, e.IP], [_, e.IP, _, _, _]),
      R("EBE et revenu mixte", [e.s.EBE, e.g.EBE, e.m.EBE, _, _], [e.s.EBE, e.g.EBE, e.m.EBE, _, _], 'solde'),
      R('Intérêts', [q.int, _, _, _, _], [_, _, q.int, _, _]),
      R('Dividendes', [n(q.dM + q.dX), _, _, _, _], [_, _, n(q.dM), n(q.dX), _]),
      R('Solde des revenus primaires', [e.s.SBRP, e.g.SBRP, e.m.SBRP, _, _], [_, _, _, _, _], 'solde'),
      S('Compte de répartition secondaire'),
      R('Solde des revenus primaires', [_, _, _, _, _], [e.s.SBRP, e.g.SBRP, e.m.SBRP, _, _], 'solde'),
      R('Impôt sur les sociétés', [q.IS, _, _, _, _], [_, q.IS, _, _, _]),
      R('Impôt sur le revenu', [_, _, q.IR, _, _], [_, q.IR, _, _, _]),
      R('Cotisations sociales', [_, _, q.cs, _, _], [_, q.cs, _, _, _]),
      R('Prestations sociales', [_, q.ps, _, _, _], [_, _, q.ps, _, _]),
      R('Revenu disponible brut', [e.s.RDB, e.g.RDB, e.m.RDB, _, _], [e.s.RDB, e.g.RDB, e.m.RDB, _, _], 'solde'),
      S('Compte d\'utilisation du revenu'),
      R('Consommation finale', [_, e.DCg, e.DCm, _, _], [_, _, _, _, e.DCg + e.DCm]),
      R('Épargne brute', [e.s.EB, e.g.EB, e.m.EB, _, _], [e.s.EB, e.g.EB, e.m.EB, _, _], 'solde'),
      R('Solde des opérations courantes avec l\'extérieur', [_, _, _, e.r.CF, _], [_, _, _, _, _], 'solde'),
      S('Compte de capital'),
      R('FBCF', [n(e.FBCFs), _, n(e.FBCFm), _, _], [_, _, _, _, e.FBCF]),
      R('Variation de stocks', [n(q.iS), _, _, _, _], [_, _, _, _, n(q.iS)]),
      R('Capacité (+) ou besoin (−) de financement', [e.s.CF, e.g.CF, e.m.CF, e.r.CF, _], [_, _, _, _, _], 'solde')] };
}
function soldesTable(e) {
  const K = [['Valeur ajoutée brute', 'VAB'], ['EBE ou revenu mixte', 'EBE'], ['Solde des revenus primaires', 'SBRP'], ['Revenu disponible brut', 'RDB'], ['Épargne brute', 'EB'], ['Capacité (+) ou besoin (−) de financement', 'CF']];
  return { titre: 'Soldes des séquences de comptes', head: ['Solde', 'Ménages', 'SNF', 'APU'], rows: K.map(([l, k]) => [l, e.m[k], e.s[k], e.g[k]]) };
}

/* ---------- Grille à remplir ----------
   tables : [{ titre, groups?, head, sep?, rows }] ; une cellule nombre = case à remplir (ou donnée), null = vide.
   o.donne(table, ligne, colonne) -> true si la case est affichée ; o.toutes : toutes les cases numériques sont à remplir (vide = 0). */
function Grille(root, tables, o = {}) {
  if (typeof root === 'string') root = $(root);
  const cells = [];
  const html = tables.map((tb, ti) => {
    const sep = tb.sep || [];
    let h = `<figure class="grille"><figcaption>${tb.titre}</figcaption><div class="tw"><table class="cpt grid">`;
    if (tb.groups) h += '<thead><tr>' + tb.groups.map(([g, s]) => `<th colspan="${s}" class="grp">${g}</th>`).join('') + '</tr>';
    else h += '<thead>';
    h += '<tr>' + tb.head.map((x, j) => `<th${sep.includes(j) ? ' class="sep"' : ''}${j === tb.op ? ' class="opc"' : ''}>${x}</th>`).join('') + '</tr></thead><tbody>';
    tb.rows.forEach((r, ri) => {
      if (r.t === 'sec') { h += `<tr class="sec"><th colspan="${tb.head.length}">${r[0]}</th></tr>`; return; }
      h += `<tr class="${r.t || ''}">` + r.map((v, j) => {
        const cl = (sep.includes(j) ? 'sep ' : '') + (j === (tb.op ?? 0) ? 'lab' : '');
        if (j === (tb.op ?? 0)) return `<td class="${cl}">${v}</td>`;
        const blank = v == null && !(o.toutes && r.t !== 'sec');
        if (blank) return `<td class="${cl}"></td>`;
        if (o.donne && o.donne(ti, ri, j, r)) return `<td class="${cl} given">${fr(v)}</td>`;
        const id = cells.length; cells.push({ v: v || 0, ti, ri, j });
        return `<td class="${cl}"><input data-c="${id}" inputmode="decimal" autocomplete="off" aria-label="${r[tb.op ?? 0]}, ${tb.head[j]}"></td>`;
      }).join('') + '</tr>';
    });
    return h + '</tbody></table></div></figure>';
  }).join('');
  root.innerHTML = html + `<div class="row"><button class="btn" data-g="check">Vérifier</button><button class="btn ghost" data-g="sol">Afficher la solution</button><span class="small gscore" aria-live="polite">${cells.length} cases à remplir</span></div>`;
  const inputs = () => root.querySelectorAll('input[data-c]');
  function check() {
    let ok = 0, vide = 0;
    inputs().forEach(inp => {
      const c = cells[+inp.dataset.c], td = inp.parentElement; td.classList.remove('ok', 'ko');
      let v = lireNombre(inp.value);
      if (isNaN(v)) { if (o.toutes && inp.value.trim() === '') v = 0; else { vide++; return; } }
      const good = Math.abs(v - c.v) < 0.011; td.classList.add(good ? 'ok' : 'ko'); if (good) ok++;
    });
    const s = root.querySelector('.gscore');
    s.textContent = ok === cells.length ? `Les ${cells.length} cases sont justes.` : `${ok} cases justes sur ${cells.length}${vide ? `, ${vide} vides` : ''}.`;
    if (ok === cells.length) { pop(s); if (o.onWin) o.onWin(); }
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-g]'); if (!b) return;
    if (b.dataset.g === 'check') check();
    if (b.dataset.g === 'sol') { inputs().forEach(inp => { inp.value = fr(cells[+inp.dataset.c].v); inp.parentElement.classList.remove('ok', 'ko'); inp.parentElement.classList.add('shown'); }); root.querySelector('.gscore').textContent = 'Solution affichée.'; }
  });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input[data-c]')) check(); });
  return { cells };
}

const deP = p => (/^[AEIOUÉÈÊ]/i.test(p) ? "d'" : 'de ') + p;
