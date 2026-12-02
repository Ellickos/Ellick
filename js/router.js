//маршруты (#map, #dk, #dk-tatar, #dk-russian)
function route() {
  Game.close();
  Puzzle.close();
  Finale.close();
  const h = location.hash.slice(1) || "start";
  if (GATE[h] && lockedBy(STEPS.find((x) => x[0] === GATE[h])[2])) {
    location.hash = "map";
    return;
  }
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("on"));
  if (h === "map") {
    refreshMap();
    $("world").classList.add("on");
    cur = -2;
    set(-1);
    map.classList.remove("revealed");
    $("side").classList.remove("show");
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        map.classList.add("revealed");
        $("side").classList.add("show");
      }),
    );
  } else if (h === "dk" || h === "izh" || h === "moz" || h === "gl") {
    $(h).classList.add("on");
    if (h === "izh") $("izhfoot").hidden = !(DONE.sab && DONE.mas);
    if (h === "dk") {
      document.querySelector("#dk .fig.t").classList.toggle("done", DONE.tatar);
      document.querySelector("#dk .fig.r").classList.toggle("done", DONE.russian);
    }
  } else if (h === "quiz") {
    $("quiz").classList.add("on");
    Quiz.start();
  } else if (h === "moz-tatar" || h === "moz-russian" || h === "gl-tatar" || h === "gl-russian") {
    $("place").classList.add("on");
    buildPlace(h);
  } else if (["dk-tatar", "dk-russian", "sab", "mas"].includes(h)) {
    $("izba").classList.add("on");
    buildIzba(h.replace("dk-", ""));
  } else {
    $("intro").classList.remove("out");
    $("intro").classList.add("on");
  }
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);
document.querySelectorAll("[data-go]").forEach((b) =>
  b.addEventListener("click", () => {
    location.hash = b.dataset.go;
  }),
);
