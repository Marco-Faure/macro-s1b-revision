/* Réviser la comptabilité nationale, Macroéconomie S1B — © 2026 Marc-Antoine Faure Colonna d'Istria
   Fichier commun à toutes les pages : plan du site, menu, outils partagés.
   Pour ajouter une page, compléter SITE ci-dessous et déposer la page à la racine. */

const SITE = {
  titre: 'Réviser la comptabilité nationale',
  sous: 'Macroéconomie S1B',
  auteur: "© 2026 Marc-Antoine Faure Colonna d'Istria",
  seances: [
    // [fichier, numéro, titre, durée en minutes]
    ['seance1.html', 1, 'Agents et opérations', 20],
    ['seance2.html', 2, 'Opérations sur les produits', 25],
    ['seance3.html', 3, 'Le tableau entrées-sorties', 30],
    ['seance4.html', 4, 'La séquence des comptes', 30],
    ['seance5.html', 5, 'TEE, agrégats et ratios', 30] ],
  reviser: [
    ['cartes.html', 'Cartes et QCM'],
    ['exercices.html', "Générateur d'exercices"],
    ['examen.html', 'Sujet type'],
    ['lexique.html', 'Sigles'] ]
};

/* ---------- Menu et navigation ---------- */
const PAGE = (location.pathname.split('/').pop() || 'index.html');
function siteNav() {
  const S = SITE.seances, R = SITE.reviser;
  const inS = S.some(p => p[0] === PAGE), inR = R.some(p => p[0] === PAGE);
  const chs = `<a href="seance1.html"${inS ? ' aria-current="true"' : ''}>Séances</a><a href="cartes.html"${inR ? ' aria-current="true"' : ''}>Réviser</a>`;
  let h = `<nav class="site" aria-label="Site"><a class="home" href="index.html"><b>${SITE.titre}</b><span>${SITE.sous}</span></a><div class="chs">${chs}</div></nav>`;
  if (inS) h += '<nav class="subnav" aria-label="Séances"><span class="chl">Séances</span>' + S.map(p => `<a href="${p[0]}"${p[0] === PAGE ? ' aria-current="page"' : ''}>${p[1]}. ${p[2]}</a>`).join('') + '</nav>';
  else if (inR) h += '<nav class="subnav" aria-label="Réviser"><span class="chl">Réviser</span>' + R.map(p => `<a href="${p[0]}"${p[0] === PAGE ? ' aria-current="page"' : ''}>${p[1]}</a>`).join('') + '</nav>';
  else h += '<div style="height:20px"></div>';
  return h;
}
function sitePager() {
  const S = SITE.seances, i = S.findIndex(p => p[0] === PAGE); if (i < 0) return '';
  let s = '<nav class="pager" aria-label="Séance précédente ou suivante">';
  if (i > 0) s += `<a class="prev" href="${S[i - 1][0]}"><small>← Séance ${S[i - 1][1]}</small><b>${S[i - 1][2]}</b></a>`;
  if (i < S.length - 1) s += `<a class="next" href="${S[i + 1][0]}"><small>Séance ${S[i + 1][1]} →</small><b>${S[i + 1][2]}</b></a>`;
  else s += '<a class="next" href="cartes.html"><small>Réviser →</small><b>Cartes et QCM</b></a>';
  return s + '</nav>';
}
function siteFill() {
  const n = document.getElementById('site-nav'); if (n) n.outerHTML = siteNav();
  const p = document.getElementById('site-pager'); if (p) p.outerHTML = sitePager();
  const f = document.getElementById('site-foot'); if (f) f.outerHTML = `<footer>${SITE.auteur}. ${SITE.titre}, ${SITE.sous}, Université Paris Dauphine-PSL. Les cas et les chiffres des exercices sont fictifs.</footer>`;
  const me = SITE.seances.find(x => x[0] === PAGE), h = document.querySelector('header.top > div');
  if (me && h && !h.querySelector('.kicker')) h.insertAdjacentHTML('afterbegin', `<p class="kicker"><span>Séance ${me[1]}</span><span>Environ ${me[3]} min</span></p>`);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', siteFill); else siteFill();

/* ---------- Outils partagés ---------- */
const C = { navy:'#006EB8', brick:'#B6321C', forest:'#009B55', ink:'#1A2130', muted:'#5B6372', faint:'#A3A9B3', gray:'#8A909B' };
const $ = s => document.querySelector(s);
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const pop = el => { if (!el || reduce) return; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); };
const fr = (n, d = 2) => { const r = Math.round(n * 10 ** d) / 10 ** d, v = Object.is(r, -0) ? 0 : r; let [i, f] = Math.abs(v).toFixed(d).split('.'); f = f ? f.replace(/0+$/, '') : ''; i = i.replace(/\B(?=(\d{3})+(?!\d))/g, ' '); return (v < 0 ? '−' : '') + i + (f ? ',' + f : ''); };
const NS = 'http://www.w3.org/2000/svg';
function Defis(n) {
  const done = Array(n).fill(false);
  const sync = () => {
    done.forEach((v, i) => { const d = $('#d' + i); if (d) d.classList.toggle('ok', v); });
    const k = done.filter(Boolean).length, dots = $('#dots');
    if (dots) dots.innerHTML = done.map((_, i) => `<i class="${i < k ? 'on' : ''}"></i>`).join('');
    const t = $('#scoreTxt'); if (t) t.textContent = k === n ? `Les ${n} défis sont réussis` : `${k} défi${k > 1 ? 's' : ''} réussi${k > 1 ? 's' : ''} sur ${n}`;
  };
  sync();
  return { done, sync, win(i, html) { if (done[i]) return false; done[i] = true; if (html != null) { const f = $('#f' + i); if (f) f.innerHTML = html; } sync(); pop($('#d' + i)); return true; } };
}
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
      <div class="exo-head"><span class="exo-n"></span><button class="btn ghost" data-a="new">${o.bare ? 'Nouvelles valeurs' : 'Nouvel exercice'}</button></div>
      <div class="exo-enonce"></div><ol class="exo-q"></ol>
      <div class="row"><button class="btn" data-a="check">Vérifier</button><button class="btn ghost" data-a="sol">Voir la correction</button></div>
      <div class="fbk" hidden aria-live="polite"></div>
      <div class="exo-sol" hidden></div>
    </div>`;
  const q = s => root.querySelector(s);
  function draw() {
    ex = gen(); k++;
    q('.exo-n').textContent = o.titre || (`Exercice n° ${k}` + (reussis ? ` · ${reussis} réussi${reussis > 1 ? 's' : ''} sans faute` : ''));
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
      f.className = 'fbk ok'; f.innerHTML = '<b>Tout est juste.</b> ' + (ex.graph ? 'Affiche la correction pour voir le graphique de l\'exercice, ou tire-en un nouveau.' : 'Tire un nouvel exercice pour t\'entraîner encore.');
      if (!ex.done) { ex.done = true; reussis++; if (!o.titre) q('.exo-n').textContent = `Exercice n° ${k} · ${reussis} réussi${reussis > 1 ? 's' : ''} sans faute`; if (o.onWin) o.onWin(); }
      pop(f);
    } else {
      f.className = 'fbk ko';
      f.innerHTML = `<b>${n} bonne${n > 1 ? 's' : ''} réponse${n > 1 ? 's' : ''} sur ${tot}.</b> ` + (vide ? `${vide} question${vide > 1 ? 's' : ''} sans réponse. ` : '') + 'Corrige les cases en rouge, ou affiche la correction.';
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
    f.innerHTML = `<b>${good ? 'Exact.' : 'Non : ' + cats[x[1]] + '.'}</b> ${x[2]}`;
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
