//игра борьба
const Game = (() => {
  const ov = $("gmov"),
    gA = $("gmA"),
    gB = $("gmB"),
    cnt = $("gmCount"),
    btn = $("gmPush"),
    fill = $("gmFill"),
    sayT = $("gmSayT"),
    end = $("gmEnd"),
    endT = $("gmEndT");
  const NSV = "http://www.w3.org/2000/svg",
    cols = ["#c0392b", "#5aa9d6", "#2c7db5", "#2f8f5b", "#8e44ad"];
  const fl = $("gmFlags");
  for (let i = 0; i < 11; i++) {
    const x = 30 + i * 54,
      t = x / 600,
      y = 22 + 80 * t * (1 - t),
      p = document.createElementNS(NSV, "polygon");
    p.setAttribute(
      "points",
      x - 13 + "," + y + " " + (x + 13) + "," + y + " " + x + "," + (y + 28),
    );
    p.setAttribute("fill", cols[i % cols.length]);
    fl.appendChild(p);
  }
  $("gmElik").src = A.talk;
  let pos = 50,
    state = "idle",
    timers = [],
    botT = 0,
    tired = 0,
    mood = "",
    prev = null;
  const PUSH = 3.6;
  function setSay(t) {
    sayT.textContent = t;
  }
  function render() {
    const s = (pos - 50) * 3.4,
      lA = Math.max(0, Math.min(24, 10 + (pos - 50) * 0.14)),
      lB = Math.max(0, Math.min(24, 10 - (pos - 50) * 0.14));
    gA.style.transform =
      "translate(" + (300 + s - 50) + "px,240px) rotate(" + lA + "deg) scale(.9)";
    gB.style.transform =
      "translate(" + (300 + s + 50) + "px,240px) rotate(" + -lB + "deg) scale(.9)";
    fill.style.width = pos + "%";
    if (state === "play") {
      const m = pos > 68 ? "up" : pos < 32 ? "down" : "mid";
      if (m !== mood) {
        mood = m;
        setSay(
          m === "up"
            ? "Ты побеждаешь! Давай, батыр!"
            : m === "down"
              ? "Соперник давит! Жми быстрее!"
              : "Держись! Жми на кнопку как можно чаще!",
        );
      }
    }
  }
  function clearAll() {
    timers.forEach(clearTimeout);
    timers = [];
    clearTimeout(botT);
  }
  function check() {
    if (pos >= 100) {
      finish(true);
      return true;
    }
    if (pos <= 0) {
      finish(false);
      return true;
    }
    return false;
  }
  function botTick() {
    if (state !== "play") return;
    if (tired > 0) tired--;
    else {
      pos -= 2 + Math.random() * 0.8;
      if (Math.random() < 0.14) tired = 2 + Math.floor(Math.random() * 2);
    }
    if (!check()) render();
    botT = setTimeout(botTick, 380 + Math.random() * 180);
  }
  function push() {
    if (state !== "play") return;
    pos = Math.min(100, pos + PUSH);
    if (!check()) render();
  }
  function confetti() {
    for (let k = 0; k < 30; k++) {
      const e = document.createElement("span");
      e.className = "cf";
      e.textContent = "★";
      e.style.left = Math.random() * 100 + "vw";
      e.style.color = cols[k % cols.length];
      e.style.fontSize = 16 + Math.random() * 18 + "px";
      e.style.animationDelay = Math.random() * 1.6 + "s";
      e.style.animationDuration = 4.5 + Math.random() * 2.5 + "s";
      document.body.appendChild(e);
      setTimeout(() => e.remove(), 9000);
    }
  }
  function finish(win) {
    state = "end";
    clearAll();
    btn.disabled = true;
    btn.hidden = true;
    const loser = win ? gB : gA,
      winner = win ? gA : gB;
    loser.style.transitionDuration = ".8s";
    const s = 170,
      x = win ? 300 + s + 50 + 10 : 300 - s - 50 - 10,
      r = win ? 15 : -15;
    loser.style.transform = "translate(" + x + "px,248px) rotate(" + r + "deg) scale(.9)";
    fill.style.width = (win ? 100 : 0) + "%";
    cnt.className = "gmcount sm";
    cnt.replaceChildren();
    const b = document.createElement("b");
    b.textContent = win ? "Ты - батыр! 🏆" : "Ничего, попробуй ещё!";
    cnt.appendChild(b);
    setSay(
      win
        ? "Ура! Ты вытолкнул соперника из круга!"
        : "Соперник оказался сильнее. Давай ещё раз - у тебя получится!",
    );
    endT.textContent = win
      ? "На Сабантуе победителя называют батыром и дарят ему вышитое полотенце."
      : "Борцы на Сабантуе тоже проигрывают и пробуют снова.";
    end.hidden = false;
    if (win) {
      confetti();
      PROG.izh = true;
    }
    $("gmClose").dataset.m = win ? "1" : "";
    $("gmClose").textContent = win ? "К карте →" : "Вернуться в Ижевск";
    timers.push(setTimeout(() => $("gmAgain").focus({ preventScroll: true }), 400));
  }
  function start() {
    clearAll();
    pos = 50;
    tired = 0;
    mood = "";
    state = "count";
    gA.style.transitionDuration = "";
    gB.style.transitionDuration = "";
    end.hidden = true;
    btn.hidden = false;
    btn.disabled = true;
    cnt.className = "gmcount";
    render();
    setSay("Борцы вышли в круг. Приготовься - сейчас начнём!");
    const seq = ["3", "2", "1", "Начали!"];
    seq.forEach((t, i) =>
      timers.push(
        setTimeout(() => {
          cnt.replaceChildren();
          const b = document.createElement("b");
          b.textContent = t;
          cnt.appendChild(b);
          if (i === seq.length - 1) {
            state = "play";
            btn.disabled = false;
            btn.focus({ preventScroll: true });
            setSay("Жми на кнопку как можно чаще - вытолкни соперника из круга!");
            timers.push(setTimeout(() => cnt.replaceChildren(), 700));
            botT = setTimeout(botTick, 900);
          }
        }, i * 800),
      ),
    );
  }
  function open() {
    prev = document.activeElement;
    ov.classList.add("on");
    ov.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    start();
  }
  function close() {
    if (!ov.classList.contains("on")) return;
    clearAll();
    state = "idle";
    ov.classList.remove("on");
    ov.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (prev && prev.focus) prev.focus({ preventScroll: true });
  }
  btn.addEventListener("click", push);
  $("gmAgain").addEventListener("click", start);
  $("gmClose").addEventListener("click", () => {
    const m = $("gmClose").dataset.m;
    close();
    if (m) location.hash = "map";
  });
  $("gmX").addEventListener("click", close);
  ov.addEventListener("click", (e) => {
    if (e.target === ov) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
  $("izhGame").addEventListener("click", open);
  return { open, close };
})();
