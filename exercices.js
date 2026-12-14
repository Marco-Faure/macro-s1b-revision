/* Réviser la comptabilité nationale, Macroéconomie S1B — © 2026 Marc-Antoine Faure Colonna d'Istria
   Générateurs d'exercices à valeurs aléatoires, partagés par les pages des séances et par le générateur.
   Chaque générateur renvoie { enonce, q: [{ label, ans, tol?, diag? }], sol }.
   Les cas et les chiffres sont fictifs. */

const GEN = {};
const um = v => `${fr(v)} um`;
const pct = (a, b) => 100 * a / b;
const P1 = 0.06; // tolérance pour un pourcentage donné à une décimale
const sgn = v => v < 0 ? `− ${fr(-v)}` : `+ ${fr(v)}`;
const tab = (head, rows, o = {}) => `<div class="tw"><table class="cpt"><thead><tr>${head.map((h, i) => `<th${o.sep && o.sep.includes(i) ? ' class="sep"' : ''}>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr${r.tot ? ' class="tot"' : ''}>${r.map((c, i) => `<td${o.sep && o.sep.includes(i) ? ' class="sep"' : ''}>${c === '' || c == null || (o.blank0 && c === 0) ? '' : typeof c === 'number' ? fr(c) : c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

/* ---------- Séance 1 · Valeur et volume ---------- */
GEN.volume = { s: 1, titre: 'Valeur, volume et prix', gen: () => {
  let V0, V1, gp, gv;
  for (;;) {
    V0 = rnd(18, 32) * 100; gv = rnd(-25, 45) / 10; gp = rnd(5, 70) / 10;
    V1 = Math.round(V0 * (1 + gv / 100) * (1 + gp / 100));
    if (Math.abs(gv) >= 0.5) break;
  }
  const gval = pct(V1 - V0, V0), vol = V1 / (1 + gp / 100), gvol = pct(vol - V0, V0);
  return {
    enonce: `<p>Le PIB d'un pays passe de ${fr(V0)} milliards d'euros en N−1 à ${fr(V1)} milliards en N, en valeur. Entre les deux années, le prix du PIB augmente de ${fr(gp, 1)} %.</p>`,
    q: [
      { label: 'Taux de croissance du PIB en valeur (en %)', ans: gval, tol: P1 },
      { label: 'PIB de N aux prix de N−1, en milliards', ans: vol, tol: 0.6, diag: [[V1 * (1 - gp / 100), 'Il faut diviser par (1 + taux de hausse des prix), pas retirer le taux de hausse.']] },
      { label: 'Taux de croissance en volume, calcul exact (en %)', ans: gvol, tol: P1, diag: [[gval - gp, 'C\'est l\'approximation. Le calcul exact divise : (1 + g<sub>valeur</sub>) / (1 + g<sub>prix</sub>) − 1.']] },
      { label: 'Taux de croissance en volume, approximation (en %)', ans: gval - gp, tol: P1 }],
    sol: `<ol>
      <li>${m(`g<sub>valeur</sub> = (${fr(V1)} − ${fr(V0)}) / ${fr(V0)} = ${fr(gval, 2)} %`)}.</li>
      <li>Pour retirer l'effet des prix, on divise le PIB de N par l'indice de prix : ${m(`${fr(V1)} / ${fr(1 + gp / 100, 3)} = ${fr(vol, 1)}`)} milliards.</li>
      <li>${m(`1 + g<sub>volume</sub> = (1 + g<sub>valeur</sub>) / (1 + g<sub>prix</sub>)`)}, d'où ${m(`g<sub>volume</sub> = ${fr(gvol, 2)} %`)}.</li>
      <li>Approximation : ${m(`g<sub>volume</sub> ≈ ${fr(gval, 2)} − ${fr(gp, 1)} = ${fr(gval - gp, 2)} %`)}. L'écart avec le calcul exact grandit avec les taux.</li></ol>`
  };
} };

/* ---------- Séance 2 · Mesurer la production ---------- */
GEN.production = { s: 2, titre: 'Mesurer la production', gen: () => {
  const Ir = rnd(30, 60), Iv = rnd(8, Ir - 15), Cm = rnd(2, 9);
  const Pr = rnd(25, 50), In = rnd(10, Pr - 8);
  const Ac = rnd(40, 90), Vt = Ac + rnd(12, 35);
  const ciH = rnd(10, 25), rsH = rnd(30, 60), ccfH = rnd(4, 12);
  const Pind = rnd(18, 32) * 10, L = rnd(15, 35), TD = rnd(40, 90);
  const banq = Ir - Iv + Cm, ass = Pr - In, com = Vt - Ac, nm = ciH + rsH + ccfH;
  const tot = Pind + banq + ass + com + nm + L, march = Pind + banq + ass + com;
  return {
    enonce: `<p>Une petite économie compte les unités suivantes (montants en um) :</p><ul>
      <li>une industrie qui produit pour ${Pind} au prix de base ;</li>
      <li>une banque qui reçoit ${Ir} d'intérêts sur ses prêts, verse ${Iv} d'intérêts sur les dépôts et facture ${Cm} de commissions ;</li>
      <li>un assureur qui encaisse ${Pr} de primes et verse ${In} d'indemnités ;</li>
      <li>un commerce qui vend pour ${Vt} des marchandises achetées ${Ac} ;</li>
      <li>un hôpital public, gratuit, dont les consommations intermédiaires sont de ${ciH}, les rémunérations de ${rsH} et la consommation de capital fixe de ${ccfH} ;</li>
      <li>des ménages propriétaires de leur logement, dont les loyers imputés sont estimés à ${L}, et qui consacrent l'équivalent de ${TD} au travail domestique non rémunéré.</li></ul>`,
    q: [
      { label: 'Production de la banque', ans: banq, diag: [[Ir, 'Les intérêts reçus ne mesurent pas la production bancaire : on retire les intérêts versés (SIFIM).'], [Ir - Iv, 'Il manque les commissions facturées.']] },
      { label: "Production de l'assureur", ans: ass, diag: [[Pr, 'Les primes ne mesurent pas la production d\'assurance : on retire les indemnités.']] },
      { label: 'Production du commerce', ans: com, diag: [[Vt, 'La production du commerce est la marge : ventes moins coût d\'achat des marchandises revendues.']] },
      { label: "Production de l'hôpital", ans: nm, diag: [[ciH + rsH, 'Il manque la consommation de capital fixe : la production non marchande est la somme des coûts.']] },
      { label: "Production de l'économie", ans: tot, diag: [[tot + TD, 'Le travail domestique non rémunéré n\'est pas une production.'], [tot - L, 'Les loyers imputés sont une production pour emploi final propre : ils comptent.']] },
      { label: 'Part de la production marchande (en %)', ans: pct(march, tot), tol: P1 }],
    sol: `<ol>
      <li>SIFIM et commissions : ${m(`${Ir} − ${Iv} + ${Cm} = ${banq}`)}.</li>
      <li>Primes moins indemnités : ${m(`${Pr} − ${In} = ${ass}`)}.</li>
      <li>Marge commerciale : ${m(`${Vt} − ${Ac} = ${com}`)}.</li>
      <li>Production non marchande évaluée au coût : ${m(`${ciH} + ${rsH} + ${ccfH} = ${nm}`)}.</li>
      <li>${m(`${Pind} + ${banq} + ${ass} + ${com} + ${nm} + ${L} = ${tot}`)}. Le travail domestique non rémunéré est exclu ; les loyers imputés sont une production pour emploi final propre.</li>
      <li>Production marchande : ${m(`${march} / ${tot} = ${fr(pct(march, tot), 1)} %`)}. Le reste se partage entre production non marchande (${nm}) et pour emploi final propre (${L}).</li></ol>`
  };
} };

GEN.ere = { s: 2, titre: 'Équilibre emplois-ressources', gen: () => {
  let P, M, IP, SP, CI, DC, FBCF, X, VS;
  for (;;) {
    P = rnd(40, 80) * 10; M = rnd(10, 30) * 10; IP = rnd(5, 12) * 10; SP = rnd(1, 4) * 5;
    CI = rnd(25, 45) * 10; DC = rnd(15, 30) * 10; FBCF = rnd(5, 15) * 10; X = rnd(8, 25) * 10;
    VS = P + M + IP - SP - CI - DC - FBCF - X;
    if (Math.abs(VS) <= 40 && VS !== 0) break;
  }
  const R = P + M + IP - SP, prod = pick(['produits manufacturés', 'produits agroalimentaires', 'produits chimiques', 'matériels de transport']);
  return {
    enonce: `<p>Pour les ${prod}, on connaît les opérations suivantes de l'année (en um) : production au prix de base ${P}, importations ${M}, impôts sur les produits ${IP}, subventions sur les produits ${SP}, consommations intermédiaires ${CI}, dépense de consommation finale ${DC}, FBCF ${FBCF}, exportations ${X}. La variation de stocks est inconnue.</p>`,
    q: [
      { label: 'Total des ressources', ans: R, diag: [[P + M + IP + SP, 'Les subventions sur les produits se retranchent des ressources.'], [P + M, 'Il manque les impôts nets de subventions sur les produits : les emplois sont au prix d\'acquisition.']] },
      { label: 'Variation de stocks', ans: VS, tol: 0.01, diag: [[-VS, 'Attention au signe : VS = ressources − autres emplois.']] },
      { label: "Taux d'utilisation intermédiaire (en %)", ans: pct(CI, R), tol: P1 },
      { label: 'Taux de couverture (en %)', ans: pct(X, M), tol: P1, diag: [[pct(M, X), 'C\'est l\'inverse : exportations sur importations.']] }],
    sol: `<ol>
      <li>${m(`P + M + IP − SP = ${P} + ${M} + ${IP} − ${SP} = ${R}`)}.</li>
      <li>${m(`VS = ${R} − ${CI} − ${DC} − ${FBCF} − ${X} = ${fr(VS)}`)}. ${VS < 0 ? 'Elle est négative : on a puisé dans les stocks.' : 'Elle est positive : les stocks ont augmenté.'}</li>
      <li>${m(`CI / ressources = ${CI} / ${R} = ${fr(pct(CI, R), 1)} %`)} : part du produit qui sert à produire.</li>
      <li>${m(`X / M = ${X} / ${M} = ${fr(pct(X, M), 1)} %`)} : ${X > M ? 'excédent' : 'déficit'} des échanges de ce produit.</li></ol>`
  };
} };

GEN.prixbase = { s: 2, titre: "Du prix d'acquisition au prix de base", gen: () => {
  let B, MC, MT, SP, HT;
  for (;;) { B = rnd(30, 120) * 5; MC = rnd(10, 60) * 5; MT = rnd(2, 12) * 5; SP = pick([0, 0, rnd(1, 6) * 5]); HT = B + MC + MT - SP; if (HT % 5 === 0) break; }
  const TVA = HT / 5, A = HT + TVA, bien = pick(['un vélo', 'un lave-linge', 'un canapé', 'un ordinateur']);
  return {
    enonce: `<p>Un ménage achète ${bien} ${fr(A)} euros, TVA de 20 % comprise. Le prix comprend une marge commerciale de ${MC} euros et des frais de transport facturés de ${MT} euros${SP ? `. Le producteur reçoit en outre une subvention de ${SP} euros par unité vendue` : ''}.</p>`,
    q: [
      { label: 'Montant de la TVA', ans: TVA, diag: [[A * 0.2, 'La TVA est de 20 % du prix hors taxe, pas du prix TTC : TVA = TTC / 6.']] },
      { label: 'Prix de base', ans: B, diag: [[HT, 'Il reste à retirer les marges commerciales et de transport' + (SP ? ', puis à ajouter la subvention.' : '.')], [HT - MC - MT - SP, 'La subvention s\'ajoute au prix de base : le producteur la touche en plus du prix payé.']] }],
    sol: `<ol>
      <li>Prix hors taxe : ${m(`${fr(A)} / 1,2 = ${fr(HT)}`)}, donc TVA ${m(`= ${fr(A)} − ${fr(HT)} = ${fr(TVA)}`)}.</li>
      <li>${m(`Prix de base = prix d'acquisition − IP + SP − MC − MT = ${fr(A)} − ${fr(TVA)} ${SP ? '+ ' + SP + ' ' : ''}− ${MC} − ${MT} = ${fr(B)}`)}.</li></ol>`
  };
} };

/* ---------- Séance 3 · TES ---------- */
const FILIERES = [
  { a: 'agriculture', pa: 'produits agricoles', i: 'industrie', pi: 'produits industriels', vend: 'des céréales', trans: 'les transforme en pâtes et en biscuits', fb: 'tracteurs' },
  { a: 'pêche', pa: 'produits de la pêche', i: 'industrie', pi: 'produits industriels', vend: 'du poisson', trans: 'le transforme en conserves', fb: 'bateaux de pêche' },
  { a: 'sylviculture', pa: 'produits sylvicoles', i: 'industrie', pi: 'produits industriels', vend: 'du bois', trans: 'le transforme en meubles', fb: 'engins forestiers' },
  { a: 'viticulture', pa: 'produits viticoles', i: 'industrie', pi: 'produits industriels', vend: 'du raisin', trans: 'le transforme en vin et en jus', fb: 'pressoirs' }];
GEN.filiere = { s: 3, titre: 'Une filière en trois branches', gen: () => {
  const F = pick(FILIERES), A = F.a.charAt(0).toUpperCase() + F.a.slice(1);
  let d, c, k, v, s, f, x;
  for (;;) {
    d = rnd(2, 8) * 5; c = rnd(4, 12) * 5; k = rnd(4, 12) * 5; v = k + rnd(2, 6) * 5;
    s = rnd(10, 24) * 5; f = rnd(6, 20) * 5; x = pick([0, rnd(2, 8) * 5]);
    if (s > c) break;
  }
  const Pa = d + c + k, Pi = s + f + x, Pc = v - k, tA = d / 5, tC = v / 5, tI = s / 5, IP = tA + tC + tI;
  const VA = Pa, VI = Pi - c, VC = Pc, VAB = VA + VI + VC, PIB = VAB + IP;
  const DC = 1.2 * (d + v + s), a = c / Pi;
  const tes = tab(['Produits', 'Production', 'Marges', 'Impôts', 'Ressources', `CI ${F.a}`, 'CI industrie', 'CI commerce', 'Conso. finale', 'FBCF', 'Export.', 'Emplois'], [
    [F.pa, Pa, Pc, tA + tC, Pa + Pc + tA + tC, 0, c, 0, 1.2 * (d + v), 0, 0, Pa + Pc + tA + tC],
    [F.pi, Pi, 0, tI, Pi + tI, 0, 0, 0, 1.2 * s, f, x, Pi + tI],
    ['Commerce', Pc, -Pc, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    Object.assign(['Total', Pa + Pi + Pc, 0, IP, Pa + Pi + Pc + IP, 0, c, 0, DC, f, x, Pa + Pi + Pc + IP], { tot: 1 })], { sep: [5, 8, 11], blank0: true })
    + tab(['Compte de production', A, 'Industrie', 'Commerce', 'Total'], [['Production', Pa, Pi, Pc, Pa + Pi + Pc], ['Consommations intermédiaires', 0, c, 0, c], Object.assign(['Valeur ajoutée brute', VA, VI, VC, VAB], { tot: 1 })], { blank0: true });
  return {
    enonce: `<p>La branche ${F.a} produit ${Pa} um au prix de base. Elle vend ${F.vend} directement aux ménages pour ${d} um (qui paient en plus ${tA} um de TVA), pour ${c} um à la branche industrie et pour ${k} um à la branche commerce. La branche commerce revend ces marchandises ${v} um aux ménages (qui paient en plus ${tC} um de TVA). La branche industrie ${F.trans} et vend pour ${s} um de sa production aux ménages (qui paient en plus ${tI} um de TVA). Elle vend aussi des ${F.fb} à la branche ${F.a} pour ${f} um${x ? `, et exporte pour ${x} um` : ''}.</p>`,
    q: [
      { label: 'Production de la branche industrie', ans: Pi, diag: [[s, 'Il manque les ' + F.fb + ' vendus à la branche ' + F.a + (x ? ' et les exportations.' : '.')]] },
      { label: 'Production de la branche commerce', ans: Pc, diag: [[v, 'La production du commerce est sa marge : ventes moins achats de marchandises revendues.']] },
      { label: "Consommations intermédiaires de l'économie", ans: c, diag: [[c + k, 'Les marchandises achetées pour être revendues ne sont pas une consommation intermédiaire du commerce.'], [c + f, 'Les ' + F.fb + ' servent plusieurs années : c\'est de la FBCF.']] },
      { label: 'Valeur ajoutée brute totale', ans: VAB, diag: [[Pa + Pi + Pc, 'C\'est la production : retire les consommations intermédiaires.']] },
      { label: 'PIB', ans: PIB, diag: [[VAB, 'Il manque les impôts sur les produits : PIB = somme des VAB + IP − SP.']] },
      { label: "Dépense de consommation finale des ménages, au prix d'acquisition", ans: DC, diag: [[d + v + s, 'Les emplois sont au prix d\'acquisition : ajoute la TVA.']] },
      { label: `Coefficient technique de la branche industrie en ${F.pa} (en %)`, ans: 100 * a, tol: P1, diag: [[pct(c, Pa), 'On divise par la production de la branche qui achète (la colonne), pas par celle du produit.']] }],
    sol: `<ol>
      <li>${m(`P<sub>industrie</sub> = ${s} + ${f}${x ? ' + ' + x : ''} = ${Pi}`)}. ${A} : ${m(`${d} + ${c} + ${k} = ${Pa}`)}.</li>
      <li>Marge commerciale : ${m(`${v} − ${k} = ${Pc}`)}. Elle s'ajoute aux ressources des ${F.pa} et se retranche sur la ligne du commerce.</li>
      <li>Seuls les ${F.pa} transformés par l'industrie sont consommés au cours de la production : ${m(`CI = ${c}`)}. Les ${F.fb} sont une FBCF.</li>
      <li>${m(`VAB = ${Pa} + (${Pi} − ${c}) + ${Pc} = ${VAB}`)}.</li>
      <li>Production : ${m(`PIB = ${VAB} + ${IP} = ${PIB}`)}. Emplois finals : ${m(`PIB = ${fr(DC)} + ${f}${x ? ' + ' + x : ''} = ${fr(DC + f + x)}`)}. Les deux approches coïncident.</li>
      <li>${m(`DC = ${d + v} + ${tA + tC} + ${s} + ${tI} = ${fr(DC)}`)}.</li>
      <li>${m(`a = ${c} / ${Pi} = ${fr(a, 3)}`)} : il faut ${fr(a, 3)} um de ${F.pa} pour produire 1 um de produits industriels.</li></ol>
      <p style="margin:10px 0 4px">Équilibres emplois-ressources :</p><ul>
      <li>${F.pa} : ${m(`${Pa} + ${Pc} + ${tA + tC} = ${c} + ${fr(1.2 * (d + v))}`)} ;</li>
      <li>${F.pi} : ${m(`${Pi} + ${tI} = ${fr(1.2 * s)} + ${f}${x ? ' + ' + x : ''}`)} ;</li>
      <li>commerce : ${m(`${Pc} − ${Pc} = 0`)}.</li></ul>${tes}`
  };
} };

GEN.coef = { s: 3, titre: 'Coefficients techniques et effet de choc', gen: () => {
  const B = ['Agriculture', 'Industrie', 'Services'];
  const P = [rnd(4, 9) * 100, rnd(10, 20) * 100, rnd(10, 20) * 100];
  const A = [[rnd(1, 3), rnd(1, 4), rnd(0, 1)], [rnd(2, 5), rnd(3, 7), rnd(1, 3)], [rnd(1, 3), rnd(2, 4), rnd(2, 5)]].map(r => r.map(v => v * 0.05));
  const CI = A.map(r => r.map((a, j) => Math.round(a * P[j])));
  const j = rnd(0, 2), dP = rnd(1, 5) * 100, ciJ = CI.reduce((s, r) => s + r[j], 0), VJ = P[j] - ciJ;
  const i1 = (j + 1) % 3, i2 = (j + 2) % 3;
  return {
    enonce: `<p>Le tableau des entrées intermédiaires d'une économie est le suivant (en um). En ligne, les produits ; en colonne, les branches qui les consomment. La dernière ligne donne la production de chaque branche.</p>`
      + tab(['', ...B], [...CI.map((r, k) => ['Produits ' + ['agricoles', 'industriels', 'de services'][k], ...r]), Object.assign(['Production', ...P], { tot: 1 })])
      + `<p>La demande adressée à la branche ${B[j].toLowerCase()} augmente et sa production croît de ${dP} um.</p>`,
    q: [
      { label: `Coefficient technique ${m(`a<sub>${i1 + 1}${j + 1}</sub>`)} (en %)`, ans: 100 * A[i1][j], tol: P1, diag: [[pct(CI[i1][j], P[i1]), 'On divise par la production de la branche en colonne.']] },
      { label: `Valeur ajoutée de la branche ${B[j].toLowerCase()}`, ans: VJ },
      { label: `Taux de valeur ajoutée de la branche ${B[j].toLowerCase()} (en %)`, ans: pct(VJ, P[j]), tol: P1 },
      { label: `Première vague : hausse de la production de la branche ${B[i1].toLowerCase()}`, ans: A[i1][j] * dP },
      { label: `Première vague : hausse de la production de la branche ${B[i2].toLowerCase()}`, ans: A[i2][j] * dP },
      { label: `Première vague : hausse de la production de la branche ${B[j].toLowerCase()} elle-même`, ans: A[j][j] * dP }],
    sol: `<ol>
      <li>${m(`a<sub>${i1 + 1}${j + 1}</sub> = ${CI[i1][j]} / ${P[j]} = ${fr(A[i1][j], 2)}`)} : la branche ${B[j].toLowerCase()} consomme ${fr(A[i1][j], 2)} um de ${['produits agricoles', 'produits industriels', 'services'][i1]} par um produite.</li>
      <li>${m(`VAB = ${P[j]} − (${CI.map(r => r[j]).join(' + ')}) = ${VJ}`)}.</li>
      <li>${m(`${VJ} / ${P[j]} = ${fr(pct(VJ, P[j]), 1)} %`)}.</li>
      <li>Pour produire ${dP} de plus, la branche achète ${m(`a<sub>i${j + 1}</sub> × ${dP}`)} à chaque branche ${m('i')} : ${m(`${fr(A[i1][j], 2)} × ${dP} = ${fr(A[i1][j] * dP)}`)}.</li>
      <li>${m(`${fr(A[i2][j], 2)} × ${dP} = ${fr(A[i2][j] * dP)}`)}.</li>
      <li>Intraconsommation : ${m(`${fr(A[j][j], 2)} × ${dP} = ${fr(A[j][j] * dP)}`)}. Les vagues suivantes appliquent les coefficients à ces hausses et sont de plus en plus faibles.</li></ol>`
  };
} };

/* ---------- Séance 4 · Séquence des comptes ---------- */
GEN.menages = { s: 4, titre: 'Séquence des comptes des ménages', gen: () => {
  const P = rnd(30, 60) * 10, CI = rnd(8, 20) * 10, w = rnd(3, 8) * 10, t = rnd(1, 4) * 5;
  const RS = rnd(80, 140) * 10, ir = rnd(2, 8) * 5, dv = rnd(2, 8) * 5, iv = rnd(2, 8) * 5;
  const IR = rnd(10, 22) * 10, CS = rnd(25, 45) * 10, PS = rnd(30, 55) * 10;
  const VAB = P - CI, RMB = VAB - w - t, SBRP = RMB + RS + ir + dv - iv, RDB = SBRP - IR - CS + PS;
  const DC = Math.round(RDB * rnd(82, 92) / 100 / 5) * 5, EB = RDB - DC, FBCF = rnd(10, 25) * 10, CF = EB - FBCF;
  return {
    enonce: `<p>Les ménages d'une économie (entrepreneurs individuels compris) réalisent les opérations suivantes (en um) : production ${P}, consommations intermédiaires ${CI}, salaires et cotisations versés par les entrepreneurs individuels à leurs salariés ${w}, autres impôts sur la production ${t}, rémunération des salariés reçue ${RS}, intérêts reçus ${ir}, intérêts versés ${iv}, dividendes reçus ${dv}, impôts sur le revenu et le patrimoine ${IR}, cotisations sociales ${CS}, prestations sociales reçues ${PS}, dépense de consommation finale ${DC}, FBCF (logements) ${FBCF}.</p>`,
    q: [
      { label: 'Valeur ajoutée brute', ans: VAB },
      { label: 'Revenu mixte et EBE', ans: RMB, diag: [[VAB - w, 'Il manque les autres impôts sur la production, emploi du compte d\'exploitation.']] },
      { label: 'Solde des revenus primaires (SBRP)', ans: SBRP, diag: [[SBRP + 2 * iv, 'Les intérêts versés sont un emploi : ils se retranchent.'], [SBRP - IR - CS, 'Les impôts sur le revenu et les cotisations appartiennent au compte de répartition secondaire.']] },
      { label: 'Revenu disponible brut (RDB)', ans: RDB, diag: [[RDB + CS, 'Les cotisations sociales sont un emploi des ménages dans le compte de répartition secondaire.']] },
      { label: 'Épargne brute', ans: EB },
      { label: 'Capacité (+) ou besoin (−) de financement', ans: CF, tol: 0.01, diag: [[-CF, 'Attention au signe : CF/BF = EB − FBCF.']] },
      { label: "Taux d'épargne des ménages (en %)", ans: pct(EB, RDB), tol: P1, diag: [[pct(EB, VAB), 'Le taux d\'épargne des ménages se calcule sur le RDB.']] }],
    sol: tab(['Emplois', '', 'Ressources', '', 'Solde'], [
      ['Consommations intermédiaires', CI, 'Production', P, 'VAB ' + fr(VAB)],
      ['Rémunération versée ; autres impôts sur la production', `${w} ; ${t}`, 'VAB', VAB, 'RMB ' + fr(RMB)],
      ['Intérêts versés', iv, 'RMB ; rémunération reçue ; intérêts ; dividendes', `${fr(RMB)} ; ${RS} ; ${ir} ; ${dv}`, 'SBRP ' + fr(SBRP)],
      ['Impôts sur le revenu ; cotisations', `${IR} ; ${CS}`, 'SBRP ; prestations', `${fr(SBRP)} ; ${PS}`, 'RDB ' + fr(RDB)],
      ['Consommation finale', DC, 'RDB', RDB, 'EB ' + fr(EB)],
      ['FBCF', FBCF, 'EB', EB, (CF >= 0 ? 'CF ' : 'BF ') + fr(CF)]]) +
      `<ol><li>Production : ${m(`${P} − ${CI} = ${VAB}`)}.</li><li>Exploitation : ${m(`${VAB} − ${w} − ${t} = ${RMB}`)}.</li>
      <li>Répartition primaire : ${m(`${RMB} + ${RS} + ${ir} + ${dv} − ${iv} = ${SBRP}`)}.</li>
      <li>Répartition secondaire : ${m(`${SBRP} − ${IR} − ${CS} + ${PS} = ${RDB}`)}.</li>
      <li>Utilisation du revenu : ${m(`${RDB} − ${DC} = ${EB}`)}.</li>
      <li>Capital : ${m(`${EB} − ${FBCF} = ${fr(CF)}`)}, ${CF >= 0 ? 'une capacité de financement.' : 'un besoin de financement.'}</li>
      <li>${m(`${EB} / ${RDB} = ${fr(pct(EB, RDB), 1)} %`)}.</li></ol>`
  };
} };

GEN.snf = { s: 4, titre: 'Séquence des comptes des SNF', gen: () => {
  let P, CI, VAB, RS, T, Sb, TVA, EBE, iv, ir, dvv, dvr, SBRP, IS, EB, FBCF, VS, CF;
  for (;;) {
    P = rnd(150, 260) * 10; CI = Math.round(P * rnd(45, 58) / 1000) * 10; VAB = P - CI;
    RS = Math.round(VAB * rnd(55, 64) / 1000) * 10; T = rnd(4, 10) * 10; Sb = rnd(1, 5) * 5; TVA = rnd(15, 30) * 10;
    EBE = VAB - RS - T + Sb; iv = rnd(4, 10) * 10; ir = rnd(1, 4) * 10; dvv = rnd(6, 14) * 10; dvr = rnd(1, 5) * 10;
    SBRP = EBE - iv + ir - dvv + dvr; IS = rnd(4, 9) * 10; EB = SBRP - IS;
    if (EB < 80) continue;
    FBCF = Math.round(EB * rnd(80, 130) / 1000) * 10; VS = rnd(-3, 4) * 5; CF = EB - FBCF - VS;
    if (FBCF > 0 && CF !== 0) break;
  }
  return {
    enonce: `<p>Les sociétés non financières d'une économie réalisent les opérations suivantes (en um) : production ${P}, consommations intermédiaires ${CI}, rémunération des salariés ${RS}, autres impôts sur la production ${T}, subventions d'exploitation ${Sb}, TVA collectée ${TVA}, intérêts versés ${iv}, intérêts reçus ${ir}, dividendes versés ${dvv}, dividendes reçus ${dvr}, impôt sur les sociétés ${IS}, FBCF ${FBCF}, variation de stocks ${fr(VS)}.</p>`,
    q: [
      { label: 'Valeur ajoutée brute', ans: VAB, diag: [[VAB - TVA, 'La TVA n\'apparaît dans aucun compte des producteurs : leur production est au prix de base.']] },
      { label: "Excédent brut d'exploitation", ans: EBE, diag: [[EBE - TVA, 'La TVA n\'apparaît dans aucun compte des producteurs.'], [EBE - IS, 'L\'impôt sur les sociétés est un emploi du compte de répartition secondaire.'], [EBE - 2 * Sb, 'Les subventions d\'exploitation s\'ajoutent : on retire les impôts nets des subventions.']] },
      { label: 'Solde des revenus primaires', ans: SBRP },
      { label: 'Épargne brute (égale au RDB)', ans: EB },
      { label: 'Capacité (+) ou besoin (−) de financement', ans: CF, tol: 0.01, diag: [[-CF, 'Attention au signe : CF/BF = EB − FBCF − VS.']] },
      { label: 'Taux de marge (en %)', ans: pct(EBE, VAB), tol: P1, diag: [[pct(EBE, P), 'Le taux de marge rapporte l\'EBE à la valeur ajoutée, pas à la production.']] },
      { label: "Taux d'autofinancement (en %)", ans: pct(EB, FBCF), tol: P1 }],
    sol: `<ol>
      <li>${m(`VAB = ${P} − ${CI} = ${VAB}`)}. La TVA collectée est reversée à l'État : elle n'entre dans aucun compte des SNF.</li>
      <li>${m(`EBE = ${VAB} − ${RS} − (${T} − ${Sb}) = ${EBE}`)}.</li>
      <li>${m(`SBRP = ${EBE} − ${iv} + ${ir} − ${dvv} + ${dvr} = ${SBRP}`)}.</li>
      <li>${m(`RDB = ${SBRP} − ${IS} = ${EB}`)}. Les SNF n'ont pas de consommation finale : RDB et épargne brute sont égaux.</li>
      <li>${m(`${EB} − ${FBCF} − (${fr(VS)}) = ${fr(CF)}`)} : ${CF >= 0 ? 'capacité' : 'besoin'} de financement.</li>
      <li>${m(`${EBE} / ${VAB} = ${fr(pct(EBE, VAB), 1)} %`)}.</li>
      <li>${m(`${EB} / ${FBCF} = ${fr(pct(EB, FBCF), 1)} %`)} : ${EB >= FBCF ? 'l\'épargne couvre l\'investissement' : 'l\'épargne ne couvre pas tout l\'investissement'}.</li></ol>`
  };
} };

/* ---------- Séance 5 · Agrégats et ratios ---------- */
GEN.contrib = { s: 5, titre: 'Contributions à la croissance (parts)', gen: () => {
  let sC, sI, sX, sM;
  for (;;) { sC = rnd(68, 82); sI = rnd(18, 26); sX = rnd(25, 38); sM = sC + sI + sX - 100; if (sM >= 22 && sM <= 42) break; }
  const gC = rnd(-20, 40) / 10, gI = rnd(-50, 60) / 10, gX = rnd(-40, 70) / 10, gM = rnd(-30, 70) / 10;
  const cC = sC * gC / 100, cI = sI * gI / 100, cX = sX * gX / 100, cM = -sM * gM / 100, g = cC + cI + cX + cM;
  return {
    enonce: `<p>Dans une économie, ${m('PIB = DC + FBCF + X − M')}. En N−1, la consommation représente ${sC} % du PIB, l'investissement ${sI} %, les exportations ${sX} % et les importations ${sM} %. En N, ces grandeurs évoluent en volume de ${fr(gC, 1)} %, ${fr(gI, 1)} %, ${fr(gX, 1)} % et ${fr(gM, 1)} %.</p><p>Réponds en points de pourcentage, à deux décimales.</p>`,
    q: [
      { label: 'Contribution de la consommation', ans: cC },
      { label: "Contribution de l'investissement", ans: cI },
      { label: 'Contribution des exportations', ans: cX },
      { label: 'Contribution des importations', ans: cM, diag: [[-cM, 'Les importations se retranchent : leur contribution a le signe opposé à leur évolution.']] },
      { label: 'Taux de croissance du PIB', ans: g, diag: [[g - 2 * cM, 'La contribution des importations est négative quand elles augmentent.']] }],
    sol: `<ol>
      <li>Contribution = taux de croissance × part dans le PIB de N−1 : ${m(`${fr(gC, 1)} × ${fr(sC / 100, 2)} = ${fr(cC)}`)} point.</li>
      <li>${m(`${fr(gI, 1)} × ${fr(sI / 100, 2)} = ${fr(cI)}`)}.</li>
      <li>${m(`${fr(gX, 1)} × ${fr(sX / 100, 2)} = ${fr(cX)}`)}.</li>
      <li>${m(`− ${fr(gM, 1)} × ${fr(sM / 100, 2)} = ${fr(cM)}`)}.</li>
      <li>${m(`g = ${fr(cC)} ${sgn(+cI.toFixed(2))} ${sgn(+cX.toFixed(2))} ${sgn(+cM.toFixed(2))} = ${fr(g)} %`)}. ${Math.abs(cC) >= Math.max(Math.abs(cI), Math.abs(cX + cM)) ? 'La consommation est la composante qui pèse le plus.' : 'Ce n\'est pas la consommation qui pèse le plus cette année.'}</li></ol>
      <p class="small" style="margin:8px 0 0">Démonstration : ${m('g = ΔPIB / PIB<sub>N−1</sub> = Σ (ΔZ / Z<sub>N−1</sub>) × (Z<sub>N−1</sub> / PIB<sub>N−1</sub>)')}.</p>`
  };
} };

GEN.croissance = { s: 5, titre: 'Contributions à la croissance (niveaux)', gen: () => {
  let C0, I0, X0, M0, C1, I1, X1, M1, Y0, Y1;
  for (;;) {
    C0 = rnd(120, 160) * 10; I0 = rnd(40, 60) * 10; X0 = rnd(50, 75) * 10; M0 = rnd(55, 80) * 10;
    C1 = C0 + rnd(-2, 8) * 10; I1 = I0 + rnd(-6, 6) * 10; X1 = X0 + rnd(-5, 8) * 10; M1 = M0 + rnd(-4, 9) * 10;
    Y0 = C0 + I0 + X0 - M0; Y1 = C1 + I1 + X1 - M1; if (Y1 !== Y0) break;
  }
  const c = (a, b) => 100 * (b - a) / Y0, g = 100 * (Y1 - Y0) / Y0;
  return {
    enonce: `<p>Emplois finals d'une économie, en milliards d'euros aux prix de N−1 :</p>` + tab(['', 'N−1', 'N'], [['Dépense de consommation finale', C0, C1], ['FBCF et variation de stocks', I0, I1], ['Exportations', X0, X1], ['Importations', M0, M1]]) + '<p>Réponds en %, ou en points, à deux décimales.</p>',
    q: [
      { label: 'Taux de croissance du PIB (en %)', ans: g },
      { label: 'Contribution de la consommation', ans: c(C0, C1), diag: [[pct(C1 - C0, C0), 'C\'est le taux de croissance de la consommation. Divise la variation par le PIB de N−1.']] },
      { label: "Contribution de l'investissement", ans: c(I0, I1) },
      { label: 'Contribution du commerce extérieur (X − M)', ans: c(X0, X1) - c(M0, M1), diag: [[c(X0, X1) + c(M0, M1), 'Les importations se retranchent.']] }],
    sol: `<ol>
      <li>${m(`PIB<sub>N−1</sub> = ${C0} + ${I0} + ${X0} − ${M0} = ${Y0}`)} et ${m(`PIB<sub>N</sub> = ${Y1}`)}, d'où ${m(`g = ${fr(g)} %`)}.</li>
      <li>${m(`(${C1} − ${C0}) / ${Y0} = ${fr(c(C0, C1))}`)} point.</li>
      <li>${m(`(${I1} − ${I0}) / ${Y0} = ${fr(c(I0, I1))}`)} point.</li>
      <li>${m(`[(${X1} − ${X0}) − (${M1} − ${M0})] / ${Y0} = ${fr(c(X0, X1) - c(M0, M1))}`)} point. La somme des trois contributions redonne ${fr(g)} %.</li></ol>`
  };
} };

GEN.pibrnb = { s: 5, titre: 'PIB et RNB', gen: () => {
  const V = [rnd(90, 130) * 10, rnd(8, 14) * 10, rnd(20, 35) * 10, rnd(25, 40) * 10], IP = rnd(18, 28) * 10, SP = rnd(1, 4) * 10;
  const PIB = V.reduce((a, b) => a + b) + IP - SP;
  const DC = Math.round(PIB * 0.78 / 10) * 10, FBCF = Math.round(PIB * 0.23 / 10) * 10, VS = rnd(-2, 3) * 10, X = Math.round(PIB * rnd(25, 35) / 1000) * 10, M = DC + FBCF + VS + X - PIB;
  const rr = rnd(6, 14) * 10, rv = rnd(6, 14) * 10, pop = rnd(40, 70) * 1000000;
  const RNB = PIB + rr - rv;
  return {
    enonce: `<p>Comptes d'une économie, en milliards d'euros. Valeurs ajoutées brutes : SNF ${V[0]}, SF ${V[1]}, ménages ${V[2]}, APU ${V[3]}. Impôts sur les produits ${IP}, subventions sur les produits ${SP}. Dépense de consommation finale ${DC}, FBCF ${FBCF}, variation de stocks ${fr(VS)}, exportations ${X}. Revenus primaires reçus du reste du monde ${rr}, versés au reste du monde ${rv}. Population : ${fr(pop / 1e6)} millions d'habitants.</p>`,
    q: [
      { label: 'PIB (approche par la production)', ans: PIB, diag: [[PIB - IP + SP, 'Ajoute les impôts nets de subventions sur les produits.']] },
      { label: 'Importations (déduites des emplois finals)', ans: M },
      { label: 'Revenu national brut', ans: RNB, diag: [[PIB - rr + rv, 'Les revenus reçus du reste du monde s\'ajoutent, ceux versés se retranchent.']] },
      { label: 'RNB par habitant, en euros arrondis', ans: RNB * 1e9 / pop, tol: 1 }],
    sol: `<ol>
      <li>${m(`PIB = ${V.join(' + ')} + ${IP} − ${SP} = ${PIB}`)}.</li>
      <li>${m(`M = DC + FBCF + VS + X − PIB = ${DC} + ${FBCF} ${sgn(VS)} + ${X} − ${PIB} = ${M}`)}.</li>
      <li>${m(`RNB = ${PIB} + ${rr} − ${rv} = ${RNB}`)}. ${RNB < PIB ? 'Le RNB est inférieur au PIB : les résidents versent plus de revenus primaires au reste du monde qu\'ils n\'en reçoivent.' : RNB > PIB ? 'Le RNB dépasse le PIB : les résidents reçoivent plus de revenus primaires du reste du monde qu\'ils ne lui en versent.' : 'RNB et PIB sont égaux.'}</li>
      <li>${m(`${fr(RNB)} × 10<sup>9</sup> / ${fr(pop)} = ${fr(RNB * 1e9 / pop, 0)}`)} euros par habitant.</li></ol>`
  };
} };

GEN.ratios = { s: 5, titre: 'Ratios du TEE', gen: () => {
  const VAB = rnd(80, 120) * 10, EBE = Math.round(VAB * rnd(28, 36) / 1000) * 10, EBs = Math.round(EBE * rnd(50, 70) / 1000) * 10, FBs = Math.round(EBs * rnd(90, 135) / 1000) * 10;
  const RDB = rnd(110, 150) * 10, DCm = Math.round(RDB * rnd(82, 90) / 1000) * 10, EBm = RDB - DCm;
  const DC = rnd(160, 200) * 10, FB = rnd(45, 60) * 10, VS = rnd(-2, 3) * 10, X = rnd(55, 80) * 10, M = rnd(55, 85) * 10, PIB = DC + FB + VS + X - M, DI = DC + FB + VS;
  return {
    enonce: `<p>Extrait du TEE d'une économie (en milliards d'euros). Sociétés non financières : valeur ajoutée ${VAB}, EBE ${EBE}, épargne brute ${EBs}, FBCF ${FBs}. Ménages : RDB ${RDB}, dépense de consommation finale ${DCm}. Économie nationale : dépense de consommation finale ${DC}, FBC ${FB + VS} (dont variation de stocks ${fr(VS)}), exportations ${X}, importations ${M}.</p>`,
    q: [
      { label: 'Taux de marge des SNF (en %)', ans: pct(EBE, VAB), tol: P1 },
      { label: "Taux d'autofinancement des SNF (en %)", ans: pct(EBs, FBs), tol: P1, diag: [[pct(FBs, EBs), 'C\'est l\'inverse : épargne brute sur FBCF.']] },
      { label: "Taux d'épargne des ménages (en %)", ans: pct(EBm, RDB), tol: P1, diag: [[pct(DCm, RDB), 'C\'est la propension moyenne à consommer. Taux d\'épargne = 1 − PMC.']] },
      { label: 'PIB', ans: PIB, diag: [[DC + FB + VS + X + M, 'Les importations se retranchent.']] },
      { label: 'Taux de couverture (en %)', ans: pct(X, M), tol: P1 },
      { label: 'Taux de pénétration (en %)', ans: pct(M, DI), tol: P1, diag: [[pct(M, PIB), 'Le taux de pénétration rapporte les importations à la demande intérieure, pas au PIB.']] }],
    sol: `<ol>
      <li>${m(`EBE / VAB = ${EBE} / ${VAB} = ${fr(pct(EBE, VAB), 1)} %`)}.</li>
      <li>${m(`EB / FBCF = ${EBs} / ${FBs} = ${fr(pct(EBs, FBs), 1)} %`)}.</li>
      <li>${m(`(${RDB} − ${DCm}) / ${RDB} = ${fr(pct(EBm, RDB), 1)} %`)}.</li>
      <li>${m(`PIB = ${DC} + ${FB + VS} + ${X} − ${M} = ${PIB}`)}.</li>
      <li>${m(`X / M = ${fr(pct(X, M), 1)} %`)}.</li>
      <li>Demande intérieure ${m(`= DC + FBC = ${DI}`)}, donc ${m(`M / DI = ${fr(pct(M, DI), 1)} %`)}.</li></ol>`
  };
} };

/* Ordre d'affichage dans le générateur */
const GEN_ORDRE = ['volume', 'production', 'ere', 'prixbase', 'filiere', 'coef', 'menages', 'snf', 'contrib', 'croissance', 'pibrnb', 'ratios'];
