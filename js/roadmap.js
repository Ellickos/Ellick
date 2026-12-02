//роадмап
const STEPS = [
  ["sar", "Сарапул", "dk"],
  ["izh", "Ижевск", "izh"],
  ["moz", "Можга", "moz"],
  ["gl", "Глазов", "gl"],
];
const GATE = {
  dk: "sar",
  "dk-tatar": "sar",
  "dk-russian": "sar",
  quiz: "sar",
  izh: "izh",
  sab: "izh",
  mas: "izh",
  moz: "moz",
  "moz-tatar": "moz",
  "moz-russian": "moz",
  gl: "gl",
  "gl-tatar": "gl",
  "gl-russian": "gl",
};
function lockedBy(go) {
  const i = STEPS.findIndex((x) => x[2] === go);
  return i > 0 && !PROG[STEPS[i - 1][0]] ? STEPS[i - 1][1] : null;
}
function refreshMap() {
  const nx = STEPS.findIndex((x) => !PROG[x[0]]),
    road = $("road");
  road.replaceChildren();
  STEPS.forEach((x, i) => {
    const st = PROG[x[0]] ? "done" : i === nx ? "now" : "lock",
      e = document.createElement("span");
    e.className = "rd " + st;
    e.textContent = (st === "done" ? "✓ " : st === "lock" ? "🔒 " : i + 1 + ". ") + x[1];
    road.appendChild(e);
    if (i < 3) {
      const a = document.createElement("i");
      a.textContent = "→";
      road.appendChild(a);
    }
    const k = ZONES.findIndex((z) => z.go === x[2]),
      el = els[k];
    el.g.classList.toggle("next", i === nx);
    el.btn.classList.toggle("lock", st === "lock");
    el.btn.textContent = (st === "lock" ? "🔒 " : "") + ZONES[k].n + (st === "done" ? " ✓" : "");
  });
}
