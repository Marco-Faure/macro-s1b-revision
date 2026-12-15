/* Réviser la comptabilité nationale, Macroéconomie S1B — © 2026 Marc-Antoine Faure Colonna d'Istria
   Cas de synthèse : une économie inventée, reconstruite étape par étape (agents, productions, TES,
   séquences, TEE, agrégats). Les chiffres viennent du moteur eco.js, à partir des opérations de l'énoncé. */

function Cas(c) {
  const e = economie(c.p); e.t = c.t; const q = e.p, u = c.t.u;
  if (!e.ok) console.error('Cas incohérent');
  const fixe = gen => ({ bare: true, fixe: true, titre: '' });
  // Étape 1 : agents et opérations
  Tri('#tri-agents', c.agents, ['Ménages', 'SNF', 'SF', 'APU', 'ISBLSM', 'Reste du monde'], { titre: 'Agents', n: c.agents.length });
  Tri('#tri-ops', c.operations, ['Sur les produits', 'Répartition primaire', 'Répartition secondaire', 'Financière'], { titre: 'Opérations', n: c.operations.length });
  // Étape 2 : productions et équilibres
  Exercice('#prod', () => ({
    enonce: '',
    q: [
      { label: `Production de la branche ${c.t.A}`, ans: e.PA },
      { label: 'Production de la branche industrie', ans: e.PI, diag: [[e.PI - q.iS, 'La variation de stocks fait partie de la production de l\'année.']] },
      { label: 'Production des administrations', ans: e.PG, diag: [[q.wG, 'La production non marchande est évaluée au coût : rémunérations et consommations intermédiaires.']] },
      { label: 'Importations', ans: e.M },
      { label: 'Impôts sur les produits (TVA)', ans: e.IP },
      { label: `Total des ressources en ${c.t.pi}`, ans: e.PI + e.M + e.IPI, diag: [[e.PI + e.M, 'Les ressources sont au prix d\'acquisition : ajoute la TVA.']] }],
    sol: `<ol>
      <li>${m(`${q.aM} + ${q.aI}${q.aX ? ' + ' + q.aX : ''} = ${e.PA}`)} : ventes aux ménages${q.aX ? ', à l\'industrie et à l\'étranger' : ' et à l\'industrie'}, au prix de base.</li>
      <li>${m([q.iA, q.iG, q.iM, q.iH, q.iF, q.iX].filter(Boolean).join(' + ') + (q.iS ? ` ${q.iS > 0 ? '+' : '−'} ${Math.abs(q.iS)}` : '') + ` = ${e.PI}`)}. ${q.iS < 0 ? 'Le déstockage se retranche : il vend une production des années passées.' : 'Ce qui est mis en stock a été produit dans l\'année.'}</li>
      <li>${m(`${q.iG} + ${q.wG} = ${e.PG}`)}, somme des coûts.</li>
      <li>${m([q.mI, q.mM, q.mF, q.mH].filter(Boolean).join(' + ') + ` = ${e.M}`)}.</li>
      <li>${m(`20 % × (${[q.aM, q.iM, q.mM].filter(Boolean).join(' + ')}) = ${fr(e.IP)}`)} : seule la consommation des ménages supporte la TVA.</li>
      <li>${m(`${e.PI} + ${e.M} + ${fr(e.IPI)} = ${fr(e.PI + e.M + e.IPI)}`)}.</li></ol>`
  }), fixe());
  // Étapes 3 à 5 : tableaux
  Grille('#tes', tesTables(e));
  Grille('#soldes', [soldesTable(e)]);
  const tee = () => { const z = $('#tee'), n = z.cloneNode(false); z.replaceWith(n); Grille(n, [teeTable(e)], { donne: c.teeNiv === 'guide' ? (ti, ri, j, r) => r.t === 'op' && j !== 5 && j !== 12 : null }); };
  c.teeNiv = 'guide'; tee();
  $('#teeniv').addEventListener('click', ev => { const b = ev.target.closest('button'); if (!b) return; $('#teeniv').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); c.teeNiv = b.dataset.v; tee(); });
  // Étape 6 : agrégats et ratios
  const DI = e.DCm + e.DCg + e.FBCF + q.iS;
  Exercice('#agr', () => ({
    enonce: '<p>Pourcentages à une décimale.</p>',
    q: [
      { label: 'PIB', ans: e.PIB, diag: [[e.VAB, 'Il manque les impôts sur les produits.']] },
      { label: 'Revenu national brut', ans: e.RNB },
      { label: 'Taux de marge des SNF (en %)', ans: pct(e.s.EBE, e.s.VAB), tol: P1 },
      { label: "Taux d'autofinancement des SNF (en %)", ans: pct(e.s.EB, e.FBCFs), tol: P1 },
      { label: "Taux d'épargne des ménages (en %)", ans: pct(e.m.EB, e.m.RDB), tol: P1 },
      { label: 'Taux de couverture (en %)', ans: pct(e.X, e.M), tol: P1 },
      { label: 'Taux de pénétration (en %)', ans: pct(e.M, DI), tol: P1, diag: [[pct(e.M, e.PIB), 'On rapporte les importations à la demande intérieure, pas au PIB.']] }],
    sol: `<ol>
      <li>Production : ${m(`${e.VA} + ${e.VI} + ${e.VG} + ${fr(e.IP)} = ${fr(e.PIB)}`)}. Emplois finals : ${m(`${fr(e.DCm)} + ${e.DCg} + ${e.FBCF} ${q.iS < 0 ? '−' : '+'} ${Math.abs(q.iS)} + ${e.X} − ${e.M} = ${fr(e.PIBd)}`)}. Revenus : ${m(`${q.wS + q.wG} + ${e.s.EBE + e.m.EBE} + ${q.tS + q.tA} + ${fr(e.IP)} = ${fr(e.PIBr)}`)}.</li>
      <li>${m(`RNB = ${fr(e.PIB)}${q.rsX ? ' + ' + q.rsX : ''}${q.dX ? ' − ' + q.dX : ''} = ${fr(e.RNB)}`)}, ou somme des soldes des revenus primaires : ${m(`${e.m.SBRP} + ${e.s.SBRP} + ${e.g.SBRP}`)}.</li>
      <li>${m(`${e.s.EBE} / ${e.s.VAB} = ${fr(pct(e.s.EBE, e.s.VAB), 1)} %`)}.</li>
      <li>${m(`${e.s.EB} / ${e.FBCFs} = ${fr(pct(e.s.EB, e.FBCFs), 1)} %`)}.</li>
      <li>${m(`${fr(e.m.EB)} / ${fr(e.m.RDB)} = ${fr(pct(e.m.EB, e.m.RDB), 1)} %`)}.</li>
      <li>${m(`${e.X} / ${e.M} = ${fr(pct(e.X, e.M), 1)} %`)}.</li>
      <li>Demande intérieure ${m(`= ${fr(e.DCm)} + ${e.DCg} + ${e.FBCF} ${q.iS < 0 ? '−' : '+'} ${Math.abs(q.iS)} = ${fr(DI)}`)}, d'où ${m(`${e.M} / ${fr(DI)} = ${fr(pct(e.M, DI), 1)} %`)}.</li></ol>`
  }), fixe());
  // Étape 7 : commentaire
  $('#com').innerHTML = c.commentaires.map((x, i) => `<div class="qc"><p>${i + 1}. ${x[0]}</p><textarea aria-label="Ta réponse"></textarea><div class="row"><button class="btn ghost" data-r>Voir des éléments de corrigé</button></div><div class="rep" hidden>${x[1](e)}</div></div>`).join('');
  $('#com').addEventListener('click', ev => { const b = ev.target.closest('[data-r]'); if (!b) return; const r = b.closest('.qc').querySelector('.rep'); r.hidden = !r.hidden; b.textContent = r.hidden ? 'Voir des éléments de corrigé' : 'Masquer'; });
  return e;
}
