//избы
const izst = $("izst"),
  izimg = $("izimg");
let tips = [];
function buildIzba(kind) {
  izst.querySelectorAll(".hs,.tip").forEach((e) => e.remove());
  tips = [];
  izimg.classList.remove("show");
  izst.classList.remove("live");
  const [src, alt, cx, title, say, back] = {
    tatar: [A.izt, "Татарский дом внутри", "10%", "Татарский дом", "вещь", "dk"],
    russian: [A.izr, "Русская изба внутри", "90%", "Русская изба", "вещь", "dk"],
    sab: [
      A.sab,
      "Татарский праздник Сабантуй",
      "10%",
      "Татарский праздник Сабантуй",
      "забава",
      "izh",
    ],
    mas: [
      A.mas,
      "Русский праздник Масленица",
      "90%",
      "Русский праздник Масленица",
      "забава",
      "izh",
    ],
  }[kind];
  izimg.src = src;
  izimg.alt = alt;
  izimg.style.setProperty("--cx", cx);
  $("izt").textContent = title;
  $("izsay").textContent =
    "Наведи или нажми на светящиеся кружки - расскажу, что это за " + say + ".";
  $("izback").onclick = () => {
    location.hash = back;
  };
  footInit(kind);
  HS[kind].forEach((h, i) => {
    const b = document.createElement("button");
    b.className = "hs";
    b.type = "button";
    b.style.left = h.x + "%";
    b.style.top = h.y + "%";
    b.style.setProperty("--i", i);
    b.setAttribute("aria-label", h.n);
    const t = document.createElement("div");
    t.className = h.y < 45 ? "tip below" : "tip";
    t.style.left = Math.min(Math.max(h.x, 22), 78) + "%";
    t.style.top = h.y + "%";
    const tb = document.createElement("b");
    tb.textContent = h.n;
    const tp = document.createElement("span");
    tp.textContent = h.t;
    t.append(tb, tp);
    const on = () => {
        tips.forEach((x) => {
          x.t.classList.remove("on");
          x.b.classList.remove("on");
        });
        t.classList.add("on");
        b.classList.add("on");
        seen(kind, i);
      },
      off = () => {
        t.classList.remove("on");
        b.classList.remove("on");
      };
    ["mouseenter", "focus"].forEach((e) => b.addEventListener(e, on));
    ["mouseleave", "blur"].forEach((e) => b.addEventListener(e, off));
    b.addEventListener("click", () => (t.classList.contains("on") ? off() : on()));
    izst.append(b, t);
    tips.push({ b, t });
  });
  void izimg.offsetWidth;
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      izimg.classList.add("show");
      izst.classList.add("live");
    }),
  );
}
