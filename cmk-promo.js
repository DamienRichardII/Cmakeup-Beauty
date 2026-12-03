/* CMAKEUP BEAUTY — SIMULATION de promotion sur les formations, version « premium rouge » (aperçu uniquement).
   Prix actuel avec rature rouge + prix promo en rouge + pourcentage de remise calculé automatiquement.
   Le prix « barré » est toujours le prix réellement affiché sur le site (admin respecté).
   Pour changer un prix promo : modifier PROMO. Pour changer le libellé : LABEL. Pour retirer la promo : enlever ce script des pages. */
(function(){
  'use strict';
  var LABEL = 'Offre spéciale';
  var PROMO = {
    'formation-collective.prix_classique': '590€',
    'formation-intensive-collective-3-jours.prix_classique': '420€',
    'formation-debutante-privee.prix_classique': '790€',
    'formation-perfectionnement-1-jour.prix_module1': '250€',
    'formation-perfectionnement-1-jour.prix_module2': '340€',
    'formation-perfectionnement-2-jours.prix_total': '470€'
  };
  var RED = '#c0262d';
  var PRICE_RE = /\d[\d   ]*\s?€/;
  var here = (location.pathname.split('/').pop() || 'index').replace(/\.html$/, '') || 'index';
  var st = document.createElement('style');
  st.textContent =
    '.cmk-pr{display:block}' +
    '.cmk-eb{display:flex;align-items:center;justify-content:inherit;gap:10px;margin:0 0 12px;font:500 9.5px/1 Poppins,sans-serif;letter-spacing:.34em;text-transform:uppercase;color:#c0262d;font-style:normal}' +
    '.cmk-eb::before{content:"";display:block;width:22px;height:1px;background:#c0262d}' +
    '.cmk-c .cmk-eb{justify-content:center}.cmk-c .cmk-eb::after{content:"";display:block;width:22px;height:1px;background:#c0262d}' +
    '.cmk-old{font-size:.52em;font-weight:400;color:#7a7266;margin-right:.55em;text-decoration:line-through;text-decoration-color:#c0262d;text-decoration-thickness:2px;letter-spacing:.02em}' +
    '.cmk-new{display:inline-block;color:#c0262d}' +
    '.cmk-off{display:inline-block;vertical-align:middle;margin-left:.9em;padding:6px 11px 5px;border:1px solid #c0262d;border-radius:22px;font:500 10.5px/1 Poppins,sans-serif;letter-spacing:.16em;color:#c0262d;font-style:normal}' +
    '.cmk-corner{position:absolute;top:0;right:0;z-index:3;padding:12px 15px 11px;background:#111;color:#fff;font:500 11px/1 Poppins,sans-serif;letter-spacing:.2em;font-style:normal;box-shadow:0 6px 18px rgba(0,0,0,.18)}' +
    '.cmk-corner::after{content:"";position:absolute;left:0;right:0;bottom:0;height:2px;background:#c0262d}';
  document.head.appendChild(st);

  function ref(k){ return k.indexOf('.') > 0 ? k : here + '.' + k; }
  function num(s){ return parseFloat(String(s).replace(/[^\d.,]/g, '').replace(',', '.')); }

  Array.prototype.forEach.call(document.querySelectorAll('[data-price],[data-price-replace]'), function(n){
    var k = n.getAttribute('data-price') || n.getAttribute('data-price-replace') || '';
    var promo = PROMO[ref(k)];
    if(!promo) return;
    var big = n.hasAttribute('data-price');
    var box = big ? n.closest('.box') : null;
    var obs = window.MutationObserver ? new MutationObserver(run) : null;
    function run(){
      if(n.querySelector('.cmk-old')) return;                  // déjà appliqué
      var t = n.textContent, m = t.match(PRICE_RE);
      if(!m) return;
      if(obs) obs.disconnect();
      var i = t.indexOf(m[0]);
      var o = num(m[0]), p = num(promo);
      var pct = (o > 0 && p > 0 && p < o) ? Math.round((1 - p / o) * 100) : 0;
      var old = document.createElement('s'); old.className = 'cmk-old'; old.textContent = m[0].trim();
      var neu = document.createElement('span'); neu.className = 'cmk-new'; neu.textContent = promo;
      n.textContent = '';
      if(big){
        var wrap = document.createElement('span'); wrap.className = 'cmk-pr';
        var eb = document.createElement('em'); eb.className = 'cmk-eb'; eb.textContent = LABEL; wrap.appendChild(eb);
        wrap.appendChild(old); wrap.appendChild(neu);
        if(pct && !box){ var off = document.createElement('i'); off.className = 'cmk-off'; off.textContent = '−' + pct + '%'; wrap.appendChild(off); }
        n.appendChild(wrap);
        if(getComputedStyle(n).textAlign === 'center') wrap.className += ' cmk-c';
        if(box && pct){
          var c = box.querySelector('.cmk-corner');
          if(!c){
            if(getComputedStyle(box).position === 'static') box.style.position = 'relative';
            c = document.createElement('em'); c.className = 'cmk-corner'; box.appendChild(c);
          }
          c.textContent = '−' + pct + '%';     // recalculé si un autre script change le prix affiché
        }
      } else {
        if(i > 0) n.appendChild(document.createTextNode(t.slice(0, i)));
        n.appendChild(old); n.appendChild(neu);
        var rest = t.slice(i + m[0].length);
        if(rest.indexOf(promo) === 0) rest = rest.slice(promo.length);   // évite un doublon si un autre script a réécrit le texte
        if(rest) n.appendChild(document.createTextNode(rest));
      }
      if(obs) obs.observe(n, { childList: true, characterData: true, subtree: true });
    }
    run();
    if(obs) obs.observe(n, { childList: true, characterData: true, subtree: true });
  });
})();
