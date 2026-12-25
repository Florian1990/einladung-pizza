const $ = id => document.getElementById(id);

// Angaben eintragen
for (const feld of ["datum", "uhrzeit", "ort", "mitbringen", "anmeldung", "gastgeber"]) {
  if (!ANGABEN[feld]) continue;
  $(feld).textContent = ANGABEN[feld];
  $(feld).hidden = false;
  if ($(feld).tagName === "DD") $(feld).parentElement.hidden = false;
}
if (/^https?:\/\//.test(ANGABEN.terminumfrage)) {
  $("umfrage").firstElementChild.href = ANGABEN.terminumfrage;
  $("umfrage").hidden = false;
  $("datum").hidden = !ANGABEN.datum;
}
const nummer = ANGABEN.whatsapp.replace(/\D/g, "");
if (nummer) {
  $("whatsapp").href = `https://wa.me/${nummer}?text=${encodeURIComponent("Wir kommen gern zum Pizzabacken!")}`;
  $("whatsapp").hidden = false;
}
if (ANGABEN.medium) {
  const istVideo = /\.(mp4|webm|mov|m4v)$/i.test(ANGABEN.medium);
  const el = document.createElement(istVideo ? "video" : "img");
  if (istVideo) { el.controls = true; el.playsInline = true; el.preload = "metadata"; el.setAttribute("aria-label", ANGABEN.mediumBeschreibung); }
  else el.alt = ANGABEN.mediumBeschreibung;
  el.src = ANGABEN.medium;
  $("medium").append(el);
  $("medium").hidden = false;
}

// Baum schmücken: antippen oder Knopf
const svg = $("baum"), NS = "http://www.w3.org/2000/svg";
const sorten = ["salami", "olive", "basilikum", "pilz", "tomate"];
const stuecke = [...svg.querySelectorAll(".stueck")], raender = [...svg.querySelectorAll(".rand")];
let naechste = 0;
const punkt = (x, y) => Object.assign(svg.createSVGPoint(), { x, y });
const aufKaese = p => stuecke.some(s => s.isPointInFill(p)) && !raender.some(r => r.isPointInStroke(p));

function belegen(p) {
  const g = document.createElementNS(NS, "g"), u = document.createElementNS(NS, "use");
  g.setAttribute("transform", `translate(${p.x} ${p.y}) rotate(${Math.random() * 360})`);
  g.setAttribute("class", "neu");
  u.setAttribute("href", "#" + sorten[naechste++ % sorten.length]);
  u.setAttribute("class", "belag");
  g.append(u);
  $("extra").append(g);
  if ($("extra").childElementCount > 80) $("extra").firstElementChild.remove();
}
svg.addEventListener("click", e => {
  const p = punkt(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
  if (aufKaese(p)) belegen(p);
});
$("schmuecken").addEventListener("click", () => {
  for (let i = 0; i < 500; i++) {
    const p = punkt(40 + Math.random() * 320, 70 + Math.random() * 380);
    if (aufKaese(p)) return belegen(p);
  }
});

// Mehl rieselt wie Schnee
for (let i = 0; i < 32; i++) {
  const f = document.createElement("span"), d = 3 + Math.random() * 6, dauer = 11 + Math.random() * 12;
  f.className = "mehl";
  f.style.cssText = `left:${Math.random() * 100}%;width:${d}px;height:${d}px;opacity:${.35 + Math.random() * .5};animation-duration:${dauer}s;animation-delay:-${Math.random() * dauer}s`;
  $("titel").prepend(f);
}
