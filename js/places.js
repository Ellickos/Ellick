let plTimers = [];
function buildPlace(kind) {
  plTimers.forEach(clearTimeout);
  plTimers = [];
  const P = PLACES[kind],
    plst = $("plst"),
    plimg = $("plimg"),
    body = $("plbody");
  $("plback").dataset.go = kind.startsWith("gl") ? "gl" : "moz";
  plimg.classList.remove("show");
  plimg.src = A[P.img];
  plimg.alt = P.title;
  plimg.style.setProperty("--cx", P.cx);
  $("plt").textContent = P.title;
  $("plsrc").textContent = P.src;
  $("plskip").style.display = "";
  body.replaceChildren();
  const ws = [];
  P.paras.forEach((t) => {
    const p = document.createElement("p");
    t.split(" ").forEach((w) => {
      const s = document.createElement("span");
      s.className = "w";
      s.textContent = w;
      ws.push(s);
      p.append(s, " ");
    });
    body.appendChild(p);
  });
  const all = () => {
    plTimers.forEach(clearTimeout);
    plTimers = [];
    ws.forEach((x) => x.classList.add("v"));
    $("plskip").style.display = "none";
    markRead(kind);
  };
  $("story").onclick = all;
  ws.forEach((x, i) =>
    plTimers.push(
      setTimeout(
        () => {
          x.classList.add("v");
          if (i === ws.length - 1) {
            $("plskip").style.display = "none";
            markRead(kind);
          }
        },
        1600 + i * 130,
      ),
    ),
  );
  void plimg.offsetWidth;
  requestAnimationFrame(() => requestAnimationFrame(() => plimg.classList.add("show")));
  plFoot(kind);
}
