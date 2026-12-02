//карта
const base = $("base"),
  map = $("map"),
  list = $("list"),
  facts = $("facts"),
  els = [];
let cur = -2,
  tok = 0,
  tm;
const ZONES = CITIES,
  hint =
    "Идём по маршруту: Сарапул → Ижевск → Можга → Глазов. Нажми на город с мигающей подсветкой, чтобы войти!";
$("mini").src = A.talk;
document.querySelectorAll(".eh").forEach((i) => (i.src = A.talk));
$("dkbg").src = A.dk;
$("mozbg").src = A.moz;
$("glbg").src = A.gl;
$("izhbg").src = A.izh;
document.querySelectorAll(".ct").forEach((i) => (i.src = A.ct));
document.querySelectorAll(".cr").forEach((i) => (i.src = A.cr));
$("ct").src = A.ct;
$("cr").src = A.cr;
const NS = "http://www.w3.org/2000/svg",
  svg = document.createElementNS(NS, "svg");
svg.setAttribute("class", "ov");
svg.setAttribute("viewBox", "0 0 100 100");
svg.setAttribute("preserveAspectRatio", "none");
map.appendChild(svg);
function showFacts(k) {
  const my = ++tok;
  facts.classList.add("fade");
  setTimeout(() => {
    if (my !== tok) return;
    facts.replaceChildren();
    if (k < 0) {
      const p = document.createElement("p");
      p.textContent = hint;
      facts.append(p);
    } else {
      const b = document.createElement("b");
      b.textContent = ZONES[k].n;
      const u = document.createElement("ul");
      (ZONES[k].soon
        ? ["Сюда пока нельзя 🔒", "Этот город ещё не готов - скоро откроем!"]
        : ZONES[k].go && lockedBy(ZONES[k].go)
          ? ["Сюда пока нельзя 🔒", "Сначала пройди город: " + lockedBy(ZONES[k].go) + "."]
          : ZONES[k].f
      ).forEach((s) => {
        const li = document.createElement("li");
        li.textContent = s;
        u.appendChild(li);
      });
      facts.append(b, u);
    }
    facts.classList.remove("fade");
  }, 420);
}
function set(k) {
  if (k === cur) return;
  cur = k;
  els.forEach((e, i) => [e.g, e.t, e.btn].forEach((x) => x.classList.toggle("on", i === k)));
  showFacts(k);
}
const hover = (k) => {
    clearTimeout(tm);
    set(k);
  },
  leave = () => {
    clearTimeout(tm);
    tm = setTimeout(() => set(-1), 180);
  };
function pick(i) {
  hover(i);
  if (ZONES[i].go && !lockedBy(ZONES[i].go))
    setTimeout(() => {
      location.hash = ZONES[i].go;
    }, 500);
}
function build() {
  ZONES.forEach((z, i) => {
    const g = document.createElementNS(NS, "g");
    [
      [16, 0.12],
      [9, 0.22],
      [4, 0.5],
      [1.8, 1],
    ].forEach(([w, o]) => {
      const p = document.createElementNS(NS, "polygon");
      p.setAttribute("points", z.p);
      p.setAttribute("fill", "none");
      p.setAttribute("stroke", "#fff");
      p.setAttribute("stroke-width", w);
      p.setAttribute("stroke-opacity", o);
      g.appendChild(p);
    });
    const f = document.createElementNS(NS, "polygon");
    f.setAttribute("points", z.p);
    f.setAttribute("fill", "rgba(255,255,255,.22)");
    g.appendChild(f);
    svg.appendChild(g);
    const h = document.createElementNS(NS, "polygon");
    h.setAttribute("points", z.p);
    h.setAttribute("class", "hit");
    svg.appendChild(h);
    const t = document.createElement("div");
    t.className = "lbl";
    if (z.l) {
      t.style.left = z.l[0] + "%";
      t.style.top = z.l[1] + "%";
      t.textContent = z.n;
      map.appendChild(t);
    }
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = (z.soon ? "🔒 " : "") + z.n;
    if (z.main) btn.classList.add("main");
    if (z.soon) btn.classList.add("lock", "soon");
    list.appendChild(btn);
    els.push({ g, t, btn });
    h.addEventListener("mouseenter", () => hover(i));
    h.addEventListener("mouseleave", leave);
    h.addEventListener("click", () => pick(i));
    btn.addEventListener("mouseenter", () => hover(i));
    btn.addEventListener("mouseleave", leave);
    btn.addEventListener("focus", () => hover(i));
    btn.addEventListener("click", () => pick(i));
  });
}
base.src = A.map;
base.alt = "Карта Удмуртии с городами Глазов, Воткинск, Ижевск, Можга, Камбарка и Сарапул";
build();
