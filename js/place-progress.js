//рассказа и пазл
const READ = { "moz-tatar": false, "moz-russian": false, "gl-tatar": false, "gl-russian": false };
let puzPopped = false;
const grp = (k) => k.split("-")[0],
  OTH = {
    "moz-tatar": ["moz-russian", "православный храм"],
    "moz-russian": ["moz-tatar", "мечеть"],
    "gl-tatar": ["gl-russian", "собор"],
    "gl-russian": ["gl-tatar", "краеведческий музей"],
  };
function plFoot(kind) {
  const f = $("plfoot");
  if (!(kind in READ)) {
    f.hidden = true;
    return;
  }
  const g = grp(kind),
    m = g === "moz",
    o = OTH[kind];
  f.hidden = false;
  const n = (READ[g + "-tatar"] ? 1 : 0) + (READ[g + "-russian"] ? 1 : 0),
    c = $("plchip"),
    b = $("plnext");
  c.replaceChildren();
  c.append("Рассказов прочитано: " + n + " из 2");
  if (n === 2) {
    const i = document.createElement("i");
    i.textContent = " ✓";
    c.appendChild(i);
  }
  b.hidden = true;
  if (n === 2) {
    b.hidden = false;
    if (m) {
      b.textContent = Puzzle.done ? "Пазл собран ✓ - к карте →" : "Собрать пазл 🧩";
      b.onclick = () => (Puzzle.done ? (location.hash = "map") : Puzzle.open());
    } else {
      b.textContent = "Завершить экскурсию 🎉";
      b.onclick = () => Finale.open();
    }
  } else if (READ[kind]) {
    b.hidden = false;
    b.textContent = "Теперь " + o[1] + " →";
    b.onclick = () => {
      location.hash = o[0];
    };
  }
}
function markRead(kind) {
  if (!(kind in READ) || READ[kind]) return;
  READ[kind] = true;
  plFoot(kind);
  const g = grp(kind);
  if (!(READ[g + "-tatar"] && READ[g + "-russian"])) return;
  if (g === "moz" && !puzPopped && !Puzzle.done) {
    puzPopped = true;
    setTimeout(() => {
      if (location.hash.slice(1) === kind) Puzzle.open();
    }, 1400);
  }
  if (g === "gl" && !PROG.gl) {
    PROG.gl = true;
    setTimeout(() => {
      if (location.hash.slice(1) === kind) Finale.open();
    }, 1400);
  }
}
