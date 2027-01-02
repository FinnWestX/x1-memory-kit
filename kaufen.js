(function () {
  "use strict";
  var API = "https://fwx-kauf.fwx-aviation.workers.dev";
  var DE = (document.documentElement.lang || "en").slice(0, 2) === "de";
  var T = DE ? {
    titel: "Deine Bestellung", produkt: "Produkt", inhalt: "Enthält", braucht: "Voraussetzungen", brauchtText: "Windows-PC mit Microsoft Flight Simulator 2024. Nicht für Xbox.", zusatz: [["Rotor Haptic", "Rotor Haptic braucht einen Körperschallwandler."], ["EC135 Turbine Sound", "EC135 Turbine Sound wirkt nur auf die kostenlose EC135 des Simulators (Local Legend 21)."], ["Rotor Shadow", "Rotor Shadow wirkt auf sieben Hubschraubertypen."]], preis: "Endpreis", steuer: "Für Käufer in der EU inkl. MwSt.; außerhalb der EU fällt keine deutsche Umsatzsteuer an, der Preis bleibt gleich. Keine Versandkosten.", verkaeufer: "Verkäufer",
    land: "Land deiner Rechnungsadresse", us: "Bundesstaat", ca: "Provinz oder Territorium", waehle: "Bitte wählen", recht: ["Es gelten unsere ", "AGB", " und die ", "Widerrufsbelehrung", "."], neuerTab: " (neuer Tab)",
    weiter: "Zahlungspflichtig bestellen", zu: "Abbrechen", warte: "Einen Moment bitte ...", ja: "Ja, das Land stimmt", nein: "Land ändern", fehltLand: "Bitte wähle dein Land.", fehltRegion: "Bitte wähle auch den Bundesstaat oder die Provinz.",
    frage: function (a, b) { return "Deine Internetverbindung zeigt ein anderes Land: " + b + ". Ist " + a + " das Land deiner Rechnungsadresse?"; },
    smTitel: "In deinem Land kaufst du bei SimMarket", smDirekt: "In dein Land verkaufen wir nicht selbst. Das Paket bekommst du bei unserem Partner SimMarket:", smWahl: "In dein Land verkaufen wir nicht selbst. Dieses Paket gibt es bei unserem Partner SimMarket nicht einzeln. Am besten passt das oberste:", smKnopf: "Bei SimMarket ansehen: ",
    oft: "Zu viele Versuche. Bitte warte eine Minute und versuche es erneut.", aus: "Der Kauf ist gerade nicht möglich, es wurde nichts abgebucht. Bitte versuche es in ein paar Minuten erneut oder schreib an support@fwx-simaviation.com."
  } : {
    titel: "Your order", produkt: "Product", inhalt: "Includes", braucht: "Requirements", brauchtText: "Windows PC with Microsoft Flight Simulator 2024. Not for Xbox.", zusatz: [["Rotor Haptic", "Rotor Haptic needs a tactile transducer."], ["EC135 Turbine Sound", "EC135 Turbine Sound works only on the simulator's free EC135 (Local Legend 21)."], ["Rotor Shadow", "Rotor Shadow works on seven helicopter types."]], preis: "Final price", steuer: "Includes VAT for customers in the EU; no German VAT applies outside the EU, the price stays the same. No shipping costs.", verkaeufer: "Seller",
    land: "Country of your billing address", us: "State", ca: "Province or territory", waehle: "Please select", recht: ["Our ", "Terms", " and the ", "Cancellation Policy", " apply."], neuerTab: " (new tab)",
    weiter: "Order with obligation to pay", zu: "Cancel", warte: "One moment please ...", ja: "Yes, the country is correct", nein: "Change country", fehltLand: "Please select your country.", fehltRegion: "Please also select the state or province.",
    frage: function (a, b) { return "Your internet connection points to a different country: " + b + ". Is " + a + " the country of your billing address?"; },
    smTitel: "In your country you buy at SimMarket", smDirekt: "We do not sell to your country ourselves. You can get this package from our partner SimMarket:", smWahl: "We do not sell to your country ourselves. Our partner SimMarket does not offer this package separately. The first one fits best:", smKnopf: "View at SimMarket: ",
    oft: "Too many attempts. Please wait a minute and try again.", aus: "Buying is not possible right now, nothing has been charged. Please try again in a few minutes or write to support@fwx-simaviation.com."
  };
  var CODES = ("AD AE AF AG AI AL AM AO AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GT GU GW GY HK HN HR HT HU ID IE IL IM IN IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW").split(" ");
  var REGION = {
    US: "AL Alabama|AK Alaska|AZ Arizona|AR Arkansas|CA California|CO Colorado|CT Connecticut|DE Delaware|DC District of Columbia|FL Florida|GA Georgia|HI Hawaii|ID Idaho|IL Illinois|IN Indiana|IA Iowa|KS Kansas|KY Kentucky|LA Louisiana|ME Maine|MD Maryland|MA Massachusetts|MI Michigan|MN Minnesota|MS Mississippi|MO Missouri|MT Montana|NE Nebraska|NV Nevada|NH New Hampshire|NJ New Jersey|NM New Mexico|NY New York|NC North Carolina|ND North Dakota|OH Ohio|OK Oklahoma|OR Oregon|PA Pennsylvania|PR Puerto Rico|RI Rhode Island|SC South Carolina|SD South Dakota|TN Tennessee|TX Texas|UT Utah|VT Vermont|VA Virginia|WA Washington|WV West Virginia|WI Wisconsin|WY Wyoming",
    CA: "AB Alberta|BC British Columbia|MB Manitoba|NB New Brunswick|NL Newfoundland and Labrador|NT Northwest Territories|NS Nova Scotia|NU Nunavut|ON Ontario|PE Prince Edward Island|QC Québec|SK Saskatchewan|YT Yukon"
  };
  var namen; try { namen = new Intl.DisplayNames([DE ? "de" : "en"], { type: "region" }); } catch (e) { namen = null; }
  var GEBIET = {}, FEST = DE ? { HK: "Hongkong", MO: "Macau", US: "USA (Vereinigte Staaten)", GB: "Großbritannien (Vereinigtes Königreich)" } : { HK: "Hong Kong", MO: "Macao", US: "USA (United States)", GB: "United Kingdom (Great Britain)" };
  function name(c) { if (GEBIET[c] || FEST[c]) return GEBIET[c] || FEST[c]; try { return (namen && namen.of(c)) || c; } catch (e) { return c; } }
  function el(tag, attr, text) { var n = document.createElement(tag); for (var k in attr || {}) n.setAttribute(k, attr[k]); if (text) n.textContent = text; return n; }
  function hole(pfad, daten) {
    var ab = window.AbortController ? new AbortController() : null, uhr = setTimeout(function () { if (ab) ab.abort(); }, 20000);
    return fetch(API + pfad, { method: daten ? "POST" : "GET", headers: daten ? { "Content-Type": "application/json" } : {}, body: daten ? JSON.stringify(daten) : undefined, signal: ab ? ab.signal : undefined, cache: "no-store" })
      .then(function (r) { return r.json().then(function (j) { j._code = r.status; return j; }); }).finally(function () { clearTimeout(uhr); });
  }
  var CSS = ".kauf-d{position:fixed;inset:0;margin:auto;height:fit-content;width:min(460px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto;box-sizing:border-box;padding:22px;border:1px solid #334155;border-radius:14px;background:#0f172a;color:#f1f5f9;font:16px/1.5 system-ui,sans-serif}.kauf-d::backdrop{background:rgba(0,0,0,.7)}.kauf-d h2{font-size:21px;line-height:1.3;margin:0 0 8px;color:#fff}.kauf-d p{margin:0 0 14px;color:#cbd5e1}.kauf-d label{display:block;margin:0 0 4px;font-weight:600}.kauf-d select{width:100%;box-sizing:border-box;min-height:46px;margin:0 0 14px;padding:8px 10px;font-size:16px;color:#f1f5f9;background:#1e293b;border:1px solid #64748b;border-radius:8px}.kauf-d button,.kauf-d a.kauf-sm{display:block;width:100%;box-sizing:border-box;min-height:46px;margin:0 0 10px;padding:11px 14px;border:0;border-radius:8px;font:600 16px/1.35 system-ui,sans-serif;text-align:center;text-decoration:none;cursor:pointer;background:#0369a1;color:#fff}.kauf-d button.kauf-zu,.kauf-d a.kauf-sm.kauf-neben{background:transparent;border:1px solid #64748b;color:#e2e8f0}.kauf-d :focus-visible{outline:3px solid #7dd3fc;outline-offset:2px}.kauf-d button[disabled]{opacity:.6;cursor:wait}.kauf-d .kauf-fehler{color:#fecaca}.kauf-d dl{margin:0 0 14px}.kauf-d dt{font-size:13px;color:#94a3b8}.kauf-d dd{margin:0 0 9px;color:#f1f5f9;overflow-wrap:anywhere}.kauf-d .kauf-preis{font-size:21px;font-weight:700}.kauf-d small{display:block;font-size:14px;line-height:1.45;font-weight:400;color:#cbd5e1}.kauf-d .kauf-recht a{color:#7dd3fc;text-decoration:underline}.kauf-d .kauf-sm-titel{font-weight:700;color:#fff}.kauf-d [hidden]{display:none!important}";
  var d, f, landS, regS, regL, meldung, recht, weiter, zu, frage, smBox, nurShop, inhalt, paket, angaben, vorher, bestaetigt = false, lauf = 0, landGeladen = null, gezeigt = {};
  function bauen() {
    document.head.appendChild(el("style", {}, CSS));
    d = el("dialog", { "class": "kauf-d", "aria-labelledby": "kauf-titel" }); inhalt = el("div"); d.appendChild(inhalt); document.body.appendChild(d);
    d.addEventListener("close", function () { if (vorher) vorher.focus(); });
    d.addEventListener("click", function (e) { if (e.target === d) d.close(); });
  }
  function zeile(dl, was, text, klein) {
    var z = el("div"), dd = el("dd", klein ? { "class": "kauf-preis" } : {}, text); z.appendChild(el("dt", {}, was)); if (klein) dd.appendChild(el("small", {}, klein)); z.appendChild(dd); dl.appendChild(z); return z;
  }
  function formular() {
    inhalt.textContent = ""; bestaetigt = false; lauf++;
    inhalt.appendChild(el("h2", { id: "kauf-titel" }, T.titel));
    var dl = el("dl"); zeile(dl, T.produkt, angaben.name); zeile(dl, T.inhalt, angaben.inhalt); zeile(dl, T.braucht, [T.brauchtText].concat(T.zusatz.filter(function (x) { return angaben.inhalt.indexOf(x[0]) >= 0; }).map(function (x) { return x[1]; })).join(" "));
    nurShop = [zeile(dl, T.preis, angaben.preis, T.steuer), zeile(dl, T.verkaeufer, "Elmar Lahnstein, FWX SimAviation")]; inhalt.appendChild(dl);
    f = el("form", { novalidate: "" }); f.appendChild(el("label", { "for": "kauf-land" }, T.land)); landS = el("select", { id: "kauf-land", autocomplete: "country" }); f.appendChild(landS);
    regL = el("label", { "for": "kauf-region", hidden: "" }, ""); regS = el("select", { id: "kauf-region", hidden: "" }); f.appendChild(regL); f.appendChild(regS);
    meldung = el("p", { role: "alert", "class": "kauf-fehler", hidden: "" }); f.appendChild(meldung);
    frage = el("div", { hidden: "" }); var ja = el("button", { type: "button", "class": "kauf-ja" }, T.ja), nein = el("button", { type: "button", "class": "kauf-zu kauf-nein" }, T.nein); frage.appendChild(ja); frage.appendChild(nein); f.appendChild(frage);
    smBox = el("div", { role: "status", "class": "kauf-sm-box" }); f.appendChild(smBox);
    recht = el("p", { "class": "kauf-recht" }); ["", "/agb.html", "", "/widerruf.html", ""].forEach(function (ziel, i) { recht.appendChild(ziel ? el("a", { href: (DE ? "/de" : "") + ziel, target: "_blank", rel: "noopener", "aria-label": T.recht[i] + T.neuerTab }, T.recht[i]) : document.createTextNode(T.recht[i])); }); f.appendChild(recht);
    weiter = el("button", { type: "submit" }, T.weiter); zu = el("button", { type: "button", "class": "kauf-zu" }, T.zu); f.appendChild(weiter); f.appendChild(zu); inhalt.appendChild(f);
    landS.addEventListener("change", function () { regionen(""); geaendert(); }); regS.addEventListener("change", geaendert);
    ja.addEventListener("click", function () { bestaetigt = true; zeige("bestellen"); landS.focus(); });
    nein.addEventListener("click", function () { landS.value = ""; regionen(""); geaendert(); landS.focus(); });
    zu.addEventListener("click", function () { d.close(); });
    f.addEventListener("submit", function (e) { e.preventDefault(); bestellen(); });
    laender("", "");
  }
  function laender(land, region) {
    var alle = CODES.concat(Object.keys(GEBIET)).map(function (c) { return [c, name(c)]; }).sort(function (a, b) { return a[1].localeCompare(b[1], DE ? "de" : "en"); });
    landS.textContent = ""; landS.appendChild(el("option", { value: "" }, T.waehle));
    alle.forEach(function (x) { landS.appendChild(el("option", { value: x[0] }, x[1])); });
    landS.value = land; if (landS.value !== land) landS.value = ""; regionen(region);
  }
  function regionen(vor) {
    var l = REGION[landS.value]; regS.hidden = regL.hidden = !l; regS.textContent = ""; if (!l) return;
    regL.textContent = landS.value === "US" ? T.us : T.ca; regS.appendChild(el("option", { value: "" }, T.waehle));
    l.split("|").forEach(function (x) { regS.appendChild(el("option", { value: x.slice(0, 2) }, x.slice(3))); }); regS.value = vor || ""; if (regS.selectedIndex < 0) regS.value = "";
  }
  function sag(t, ruhig) { meldung.textContent = t; meldung.hidden = !t; meldung.className = ruhig ? "" : "kauf-fehler"; if (t && !ruhig && meldung.scrollIntoView) meldung.scrollIntoView({ block: "center" }); }

  function zeige(art) {
    sag(""); frage.hidden = art !== "frage"; recht.hidden = weiter.hidden = art !== "bestellen"; if (art !== "simmarket") smBox.textContent = "";
    nurShop.forEach(function (z) { z.hidden = art === "simmarket"; });
  }
  function geaendert() { bestaetigt = false; zeige("bestellen"); pruefen(); }
  function daten(nurPruefen) { var x = { paket: paket, land: landS.value, region: regS.hidden ? "" : regS.value, sprache: DE ? "de" : "en", bestaetigt: bestaetigt }; if (nurPruefen) x.pruefen = true; if (gezeigt[auswahl()]) x.gezeigt = true; return x; }
  function auswahl() { return [paket, landS.value, regS.hidden ? "" : regS.value].join("|"); }
  function melden(ziel) {
    try {
      var t = JSON.stringify({ ziel: ziel, paket: paket, land: landS.value, region: regS.hidden ? "" : regS.value, sprache: DE ? "de" : "en" }), u = API + "/weiterleitung";
      if (!(navigator.sendBeacon && navigator.sendBeacon(u, t))) fetch(u, { method: "POST", body: t, keepalive: true, mode: "no-cors" }).catch(function () {});
    } catch (e) {}
  }
  function antwort(j) {
    if (j.ziel === "simmarket") { gezeigt[auswahl()] = true; zeige("simmarket"); simmarket(j); return true; }
    if (j.frage === "abweichung") { bestaetigt = false; zeige("frage"); sag(T.frage(name(landS.value), name(j.ip)), true); frage.scrollIntoView({ block: "nearest" }); return true; }
    return false;
  }
  function pruefen() {
    var ich = ++lauf; weiter.disabled = false; if (!landS.value || (REGION[landS.value] && !regS.value)) return;
    weiter.disabled = true;
    hole("/kauf", daten(true)).then(function (j) { if (ich !== lauf) return; weiter.disabled = false; antwort(j); }).catch(function () { if (ich === lauf) weiter.disabled = false; });
  }
  function sperren(an) { weiter.disabled = landS.disabled = regS.disabled = an; weiter.textContent = an ? T.warte : T.weiter; }
  function bestellen() {
    if (weiter.hidden || weiter.disabled) return;
    if (!landS.value) { sag(T.fehltLand); landS.focus(); return; }
    if (REGION[landS.value] && !regS.value) { sag(T.fehltRegion); regS.focus(); return; }
    lauf++; sag(""); sperren(true);
    hole("/kauf", daten(false)).then(function (j) {
      if (j.url && /^https:\/\/checkout\.stripe\.com\//.test(j.url)) { window.location.assign(j.url); return; }
      sperren(false); if (!antwort(j)) sag(j.frage === "region" ? T.fehltRegion : j._code === 429 ? T.oft : T.aus);
    }).catch(function () { sperren(false); sag(T.aus); });
  }
  function simmarket(j) {
    smBox.textContent = ""; smBox.appendChild(el("p", { "class": "kauf-sm-titel" }, T.smTitel)); smBox.appendChild(el("p", {}, j.direkt ? T.smDirekt : T.smWahl));
    (j.angebote || []).forEach(function (a, i) { if (!/^https:\/\/secure\.simmarket\.com\//.test(a.url)) return;
      var n = el("a", { href: a.url, "class": "kauf-sm" + (i ? " kauf-neben" : ""), rel: "noopener" }, T.smKnopf + a.name), war = false, einmal = function (e) { if (war || e.type === "auxclick" && e.button !== 1) return; war = true; melden(a.url); };
      n.addEventListener("click", einmal); n.addEventListener("auxclick", einmal); smBox.appendChild(n); });
  }
  function vorwahl() {
    landGeladen = landGeladen || hole("/land").catch(function () { landGeladen = null; return {}; });
    return landGeladen.then(function (j) {
      (j.gebiete || []).forEach(function (g) { GEBIET[g.id] = DE ? g.de : g.en; });
      if (f && f.isConnected && !landS.disabled) { var l = landS.value, r = regS.value; if (l) laender(l, r); else { laender(j.land || "", j.region || ""); geaendert(); } }
    });
  }
  function oeffnen(knopf) {
    if (!d) bauen(); if (typeof d.showModal !== "function") { window.location.href = "mailto:support@fwx-simaviation.com"; return; }
    vorher = knopf; paket = knopf.getAttribute("data-kauf"); var s = knopf.closest("section"), text = function (x) { return s.querySelector(x).textContent.trim(); };
    angaben = { name: text("h2"), inhalt: text(".prod-contains").replace(/^[^:]+:\s*/, ""), preis: text(".prod-price") }; formular(); d.showModal(); landS.focus({ preventScroll: true }); d.scrollTop = 0; vorwahl();
  }
  document.addEventListener("click", function (e) {
    var k = e.target.closest && e.target.closest("[data-kauf]"); if (!k) return; e.preventDefault(); oeffnen(k);
  });
  document.addEventListener("keydown", function (e) { if (e.key === " " && e.target.matches && e.target.matches("[data-kauf]")) { e.preventDefault(); oeffnen(e.target); } });
  window.addEventListener("pageshow", function (e) { if (e.persisted && d && d.open) d.close(); });
})();
