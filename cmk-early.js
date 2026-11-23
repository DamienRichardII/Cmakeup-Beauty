/* CMAKEUP BEAUTY — anti-clignotement des photos pilotées depuis l'admin.
   Chargé AVANT supabase-js et cmk-backend.js. Les photos modifiables restent invisibles
   le temps que le site récupère la bonne version, puis apparaissent en fondu.
   Sécurité : si le serveur ne répond pas, tout réapparaît au bout de 2,5 s. */
(function(){
  'use strict';
  try{
    var d = document, root = d.documentElement;
    var st = d.createElement('style');
    st.textContent =
      'html.cmk-w img[data-editable],html.cmk-w [data-editable$=".hero_photo"],html.cmk-w [data-editable*=".photo"]{opacity:0!important}' +
      'img[data-editable],[data-editable$=".hero_photo"],[data-editable*=".photo"]{transition:opacity .35s ease}';
    (d.head || root).appendChild(st);
    root.classList.add('cmk-w');
    var done = false;
    window.__cmkRelease = function(){
      if(done) return; done = true;
      root.classList.remove('cmk-w');
    };
    setTimeout(window.__cmkRelease, 2500);
    var l = d.createElement('link');
    l.rel = 'preconnect'; l.href = 'https://ofodyvqxeuxchisriqvu.supabase.co'; l.crossOrigin = '';
    (d.head || root).appendChild(l);
  }catch(e){ try{ document.documentElement.classList.remove('cmk-w'); }catch(_){} }
})();
