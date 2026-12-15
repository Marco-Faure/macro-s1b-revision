/* Réviser la comptabilité nationale, Macroéconomie S1B — © 2026 Marc-Antoine Faure Colonna d'Istria
   Fichier commun à toutes les pages : plan du site, menu, outils partagés.
   Pour ajouter une page, compléter SITE ci-dessous et déposer la page à la racine. */

const SITE = {
  titre: 'Réviser la comptabilité nationale',
  sous: 'Macroéconomie S1B',
  auteur: "© 2026 Marc-Antoine Faure Colonna d'Istria",
  groupes: [
    { titre: 'Fiches', pages: [['fiches.html#s1', 'Séance 1'], ['fiches.html#s2', 'Séance 2'], ['fiches.html#s3', 'Séance 3'], ['fiches.html#s4', 'Séance 4'], ['fiches.html#s5', 'Séance 5']] },
    { titre: "S'entraîner", pages: [['seance1.html', 'Séance 1'], ['seance2.html', 'Séance 2'], ['seance3.html', 'Séance 3'], ['seance4.html', 'Séance 4'], ['seance5.html', 'Séance 5'], ['tableaux.html', 'TES et TEE']] },
    { titre: 'Cas de synthèse', pages: [['cas1.html', 'Valdorne'], ['cas2.html', 'Port-Ambre']] },
    { titre: 'Réviser', pages: [['cartes.html', 'Cartes et QCM'], ['examen.html', 'Sujet type'], ['exercices.html', "Feuilles d'exercices"], ['lexique.html', 'Sigles']] } ],
  seances: [
    // [fichier, numéro, titre]
    ['seance1.html', 1, 'Agents et opérations'],
    ['seance2.html', 2, 'Opérations sur les produits'],
    ['seance3.html', 3, 'Le tableau entrées-sorties'],
    ['seance4.html', 4, 'La séquence des comptes'],
    ['seance5.html', 5, 'TEE, agrégats et ratios'] ]
};

/* ---------- Menu et navigation ---------- */
const PAGE = (location.pathname.split('/').pop() || 'index.html');
function siteNav() {
  const G = SITE.groupes, cur = G.find(g => g.pages.some(p => p[0].split('#')[0] === PAGE));
  let h = `<nav class="site" aria-label="Site"><a class="home" href="index.html">${SITE.titre}</a><div class="chs">`
    + G.map(g => `<a href="${g.pages[0][0]}"${g === cur ? ' aria-current="true"' : ''}>${g.titre}</a>`).join('') + '</div></nav>';
  if (cur && cur.pages.length > 1) h += `<nav class="subnav" aria-label="${cur.titre}">` + cur.pages.map(p => `<a href="${p[0]}"${p[0] === PAGE ? ' aria-current="page"' : ''}>${p[1]}</a>`).join('') + '</nav>';
  return h;
}
function sitePager() {
  const S = SITE.seances, i = S.findIndex(p => p[0] === PAGE); if (i < 0) return '';
  let s = '<nav class="pager" aria-label="Séance précédente ou suivante">';
  if (i > 0) s += `<a class="prev" href="${S[i - 1][0]}"><small>← Séance ${S[i - 1][1]}</small>${S[i - 1][2]}</a>`;
  s += i < S.length - 1 ? `<a class="next" href="${S[i + 1][0]}"><small>Séance ${S[i + 1][1]} →</small>${S[i + 1][2]}</a>` : '<a class="next" href="tableaux.html"><small>Ensuite →</small>Reconstruire le TES et le TEE</a>';
  return s + '</nav>';
}
function siteFill() {
  const n = document.getElementById('site-nav'); if (n) n.outerHTML = siteNav();
  const p = document.getElementById('site-pager'); if (p) p.outerHTML = sitePager();
  const f = document.getElementById('site-foot'); if (f) f.outerHTML = `<footer>${SITE.auteur}. ${SITE.titre}, ${SITE.sous}, Université Paris Dauphine-PSL. Fondé sur le cours dirigé par Céline Lasnier, Fabien Tripier et Romain Galgani. Les économies, les cas et les chiffres des exercices sont fictifs.</footer>`;
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', siteFill); else siteFill();

/* ---------- Outils partagés ---------- */
const C = { navy:'#006EB8', brick:'#B6321C', forest:'#009B55', ink:'#1A2130', muted:'#5B6372', faint:'#A3A9B3', gray:'#8A909B' };
const $ = s => document.querySelector(s);
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const pop = el => { if (!el || reduce) return; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); };
const fr = (n, d = 2) => { const r = Math.round(n * 10 ** d) / 10 ** d, v = Object.is(r, -0) ? 0 : r; let [i, f] = Math.abs(v).toFixed(d).split('.'); f = f ? f.replace(/0+$/, '') : ''; i = i.replace(/\B(?=(\d{3})+(?!\d))/g, ' '); return (v < 0 ? '−' : '') + i + (f ? ',' + f : ''); };
const NS = 'http://www.w3.org/2000/svg';
/* ---------- Exercices tirés au hasard ----------
   gen() renvoie { enonce, q: [{ label, ans, tol? }], sol } */
function lireNombre(s) {
  s = String(s).trim().replace(/[\s  ]/g, '').replace('−', '-').replace(/,/g, '.').replace(/%$/, '');
  if (!s) return NaN;
  const m = s.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
  if (m) return +m[1] / +m[2];
  return /^-?\d*\.?\d+$/.test(s) ? +s : NaN;
}
function Exercice(sel, gen, o = {}) {
  const root = typeof sel === 'string' ? $(sel) : sel; if (!root) return;
  let ex, k = 0, reussis = 0;
  const uid = 'x' + Math.random().toString(36).slice(2, 7);
  root.innerHTML = (o.bare ? '' : `<h2>S'entraîner</h2>
    <p class="intro">${o.intro || 'Un exercice avec de nouvelles valeurs à chaque tirage. Donne tes réponses arrondies à deux décimales ; une fraction comme 10/3 est acceptée.'}</p>`) + `
    <div class="card pad exo">
      <div class="exo-head"><span class="exo-n"></span>${o.fixe ? '' : `<button class="btn ghost" data-a="new">${o.bare ? 'Nouvelles valeurs' : 'Nouvel exercice'}</button>`}</div>
      <div class="exo-enonce"></div><ol class="exo-q"></ol>
      <div class="row"><button class="btn" data-a="check">Vérifier</button><button class="btn ghost" data-a="sol">Voir la correction</button></div>
      <div class="fbk" hidden aria-live="polite"></div>
      <div class="exo-sol" hidden></div>
    </div>`;
  const q = s => root.querySelector(s);
  function draw() {
    ex = gen(); k++;
    q('.exo-n').textContent = o.titre != null ? o.titre : (`Tirage n° ${k}` + (reussis ? ` · ${reussis} réussi${reussis > 1 ? 's' : ''} sans faute` : ''));
    q('.exo-enonce').innerHTML = ex.enonce;
    q('.exo-q').innerHTML = ex.q.map((x, i) => `<li><label for="${uid}${i}">${x.label}</label><input id="${uid}${i}" inputmode="decimal" autocomplete="off"><span class="mk" aria-live="polite"></span><small class="dg" hidden></small></li>`).join('');
    q('.fbk').hidden = true; const so = q('.exo-sol'); so.hidden = true;
    so.innerHTML = `<h4>Correction</h4>${ex.sol}` + (ex.graph ? `<figure class="exo-fig"><svg class="ch" id="${uid}g${k}" aria-label="Graphique de l'exercice"></svg>${ex.legende ? `<figcaption>${ex.legende}</figcaption>` : ''}</figure>` : '');
    if (ex.graph) ex.graph(so.querySelector('svg'));
    ex.done = false;
    q('[data-a="sol"]').textContent = 'Voir la correction';
  }
  function check() {
    let n = 0, vide = 0;
    ex.q.forEach((x, i) => {
      const li = q('.exo-q').children[i], v = lireNombre(li.querySelector('input').value);
      li.classList.remove('ok', 'ko'); const mk = li.querySelector('.mk'), dg = li.querySelector('.dg'); dg.hidden = true;
      if (isNaN(v)) { vide++; mk.textContent = ''; return; }
      const near = (u, w) => Math.abs(u - w) <= (x.tol != null ? x.tol : Math.max(0.011, 0.002 * Math.abs(w)));
      const ok = near(v, x.ans);
      li.classList.add(ok ? 'ok' : 'ko'); mk.textContent = ok ? '✓' : '✗'; if (ok) n++;
      if (!ok && x.diag) { const d = x.diag.find(([w]) => isFinite(w) && !near(w, x.ans) && near(v, w)); if (d) { dg.innerHTML = d[1]; dg.hidden = false; } }
    });
    const f = q('.fbk'); f.hidden = false;
    const tot = ex.q.length;
    if (n === tot) {
      f.className = 'fbk ok'; f.innerHTML = 'Tout est juste. ' + (o.fixe ? '' : 'Tire de nouvelles valeurs pour t\'entraîner encore.');
      if (!ex.done) { ex.done = true; reussis++; if (o.titre == null) q('.exo-n').textContent = `Tirage n° ${k} · ${reussis} réussi${reussis > 1 ? 's' : ''} sans faute`; if (o.onWin) o.onWin(); }
      pop(f);
    } else {
      f.className = 'fbk ko';
      f.innerHTML = `${n} bonne${n > 1 ? 's' : ''} réponse${n > 1 ? 's' : ''} sur ${tot}. ` + (vide ? `${vide} question${vide > 1 ? 's' : ''} sans réponse. ` : '') + 'Corrige les cases en rouge, ou affiche la correction.';
    }
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-a]'); if (!b) return;
    if (b.dataset.a === 'new') draw();
    if (b.dataset.a === 'check') check();
    if (b.dataset.a === 'sol') { const s = q('.exo-sol'); s.hidden = !s.hidden; b.textContent = s.hidden ? 'Voir la correction' : 'Masquer la correction'; }
  });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('.exo-q input')) check(); });
  draw();
  return { get ex() { return ex; }, draw };
}
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const m = s => `<span class="m">${s}</span>`;

/* ---------- Jeu de classement ----------
   items : [texte, index de la bonne catégorie, explication] ; cats : libellés des boutons.
   Une série de n éléments tirés au hasard ; score, série en cours et bilan des erreurs. */
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function Tri(sel, items, cats, o = {}) {
  const root = typeof sel === 'string' ? $(sel) : sel; if (!root) return;
  const n = Math.min(o.n || 10, items.length);
  let serie, i, ok, streak, best = 0, errs;
  root.innerHTML = `<div class="card pad tri">
      <div class="tri-head"><span class="exo-n"></span><span class="prog"></span></div>
      <p class="tri-q"></p>
      <div class="tri-c">${cats.map((c, k) => `<button class="opt" data-k="${k}">${c}</button>`).join('')}</div>
      <div class="fbk" hidden aria-live="polite"></div>
      <div class="row"><button class="btn" data-a="next" hidden>Suivant</button><span class="small tri-s"></span></div>
    </div>`;
  const q = s => root.querySelector(s);
  function start() { serie = shuffle(items).slice(0, n); i = 0; ok = 0; streak = 0; errs = []; show(); }
  function prog(cur) { return serie.map((x, k) => `<i class="${k < i || (k === i && cur != null) ? (x.res ? 'ok' : 'ko') : k === i ? 'cur' : ''}"></i>`).join(''); }
  function show() {
    const x = serie[i];
    q('.exo-n').textContent = `${o.titre || 'Classement'} · ${i + 1} sur ${n}`;
    q('.prog').innerHTML = prog();
    q('.tri-q').innerHTML = x[0];
    root.querySelectorAll('.tri-c .opt').forEach(b => { b.disabled = false; b.className = 'opt'; });
    q('.fbk').hidden = true; q('[data-a="next"]').hidden = true;
    q('.tri-s').textContent = streak > 1 ? `Série en cours : ${streak} bonnes réponses` : '';
  }
  function answer(k) {
    const x = serie[i], good = k === x[1]; x.res = good; x.chosen = k;
    root.querySelectorAll('.tri-c .opt').forEach((b, j) => { b.disabled = true; if (j === x[1]) b.classList.add('right'); else if (j === k) b.classList.add('wrong'); });
    if (good) { ok++; streak++; best = Math.max(best, streak); } else { streak = 0; errs.push(x); }
    const f = q('.fbk'); f.hidden = false; f.className = 'fbk ' + (good ? 'ok' : 'ko');
    f.innerHTML = `${good ? 'Exact.' : 'Non : ' + cats[x[1]] + '.'} ${x[2]}`;
    if (good) pop(f);
    q('.prog').innerHTML = prog(k);
    const nb = q('[data-a="next"]'); nb.hidden = false; nb.textContent = i < n - 1 ? 'Suivant' : 'Voir le bilan'; nb.focus();
    q('.tri-s').textContent = streak > 1 ? `Série en cours : ${streak} bonnes réponses` : '';
  }
  function bilan() {
    const msg = ok === n ? 'Sans faute.' : ok >= n * .8 ? 'Très bien.' : ok >= n / 2 ? 'Relis les explications des erreurs, puis recommence.' : 'Relis la fiche de la séance avant de recommencer.';
    root.querySelector('.tri').innerHTML = `<div class="res"><span class="exo-n">${o.titre || 'Classement'} · bilan</span><div class="big">${ok} / ${n}</div><p>${msg} Meilleure série : ${best}.</p>
      ${errs.length ? `<h4>À revoir</h4><ol>${errs.map(x => `<li>${x[0]}<small>Ta réponse : ${cats[x.chosen]}. Bonne réponse : ${cats[x[1]]}.</small></li>`).join('')}</ol>` : ''}
      <div class="row"><button class="btn" data-a="again">Nouvelle série</button></div></div>`;
    if (ok === n) pop(root.querySelector('.big'));
    if (o.onEnd) o.onEnd(ok, n);
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('.tri-c .opt'); if (b && !b.disabled) return answer(+b.dataset.k);
    const a = e.target.closest('[data-a]'); if (!a) return;
    if (a.dataset.a === 'next') { if (i < n - 1) { i++; show(); } else bilan(); }
    if (a.dataset.a === 'again') { const n = root.cloneNode(false); root.replaceWith(n); Tri(n, items, cats, o); }
  });
  start();
}

/* ---------- Thème de Noël, du 1er décembre au 6 janvier ---------- */
(() => {
  const d = new Date(), mo = d.getMonth(), j = d.getDate();
  if (!(mo === 11 || (mo === 0 && j <= 6))) return;
  document.documentElement.classList.add('noel');
  const neige = () => {
    if (PAGE !== 'index.html' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const n = document.createElement('div'); n.className = 'neige'; n.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 36; i++) {
      const f = document.createElement('i'), s = 3 + Math.random() * 4;
      f.style.cssText = `left:${Math.random() * 100}%;width:${s}px;height:${s}px;animation-duration:${9 + Math.random() * 10}s;animation-delay:${-Math.random() * 18}s;--dx:${(Math.random() - .5) * 80}px`;
      n.appendChild(f);
    }
    document.body.prepend(n);
    const h = document.querySelector('.hero p'); if (h) h.insertAdjacentHTML('afterend', '<p class="fetes">Bonnes fêtes et bonnes révisions.</p>');
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', neige); else neige();
})();
