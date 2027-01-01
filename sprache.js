(function () {
  "use strict";
  var knoepfe = document.querySelectorAll(".k-sprachen a"), q = new URLSearchParams(location.search), wunsch = q.get("lang");
  q.delete("lang");
  var suche = q.toString() ? "?" + q.toString() : "", ich = document.documentElement.lang;
  var ziel = function (sprache) { for (var i = 0; i < knoepfe.length; i++) if (knoepfe[i].hreflang === sprache) return knoepfe[i].getAttribute("href"); };
  if ((wunsch === "de" || wunsch === "en") && wunsch !== ich) { location.replace(ziel(wunsch) + suche + location.hash); return; }
  var marke = decodeURIComponent(location.hash.slice(1));
  if (marke && !document.getElementById(marke) && document.querySelector("script[data-anker-de]")) { location.replace(ziel("de") + suche + location.hash); return; }
  if (suche) knoepfe.forEach(function (a) { a.href = a.getAttribute("href") + suche; });
})();
