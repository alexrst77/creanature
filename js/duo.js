// iPhone Duo : si l'ecran a une colonne systeme a droite (safe-area >= 70px),
// on y place la barre de menu verticale.
function detecterColonneDroite() {
  var p = document.createElement("div");
  p.style.cssText = "position:fixed;top:0;left:0;width:0;height:0;visibility:hidden;padding-right:env(safe-area-inset-right,0px)";
  document.body.appendChild(p);
  var sar = parseFloat(getComputedStyle(p).paddingRight) || 0;
  p.remove();
  // Mode deux ecrans a la verticale (pas de colonne systeme) : on reserve une colonne a droite
  var w = window.innerWidth, h = window.innerHeight;
  if (sar < 70 && w >= 460 && w <= 900 && h > w) sar = 130;
  document.documentElement.style.setProperty("--sar", sar + "px");
  document.body.classList.toggle("duo-droite", sar >= 70);
}
window.addEventListener("load", detecterColonneDroite);
window.addEventListener("resize", detecterColonneDroite);
window.addEventListener("orientationchange", function(){ setTimeout(detecterColonneDroite, 300); });
