//викторина
const Quiz = (() => {
  const Q = QUIZ_QUESTIONS;
  const L = ["А", "Б", "В", "Г"],
    PRAISE = [
      "Верно! Молодец!",
      "Отлично, так и есть!",
      "Точно! Ты внимательный исследователь!",
      "Правильно! Идём дальше!",
      "Блестяще! Последний вопрос позади!",
    ];
  let i = 0,
    wrong = 0,
    mist = 0,
    locked = false;
  function say(text, mood) {
    const s = $("qzSay"),
      p = $("qzSayText");
    s.classList.add("fade");
    setTimeout(() => {
      p.textContent = text;
      s.classList.remove("fade", "good", "hint");
      if (mood) s.classList.add(mood);
    }, 300);
  }
  function dots() {
    const d = $("qzDots");
    d.replaceChildren();
    Q.forEach((_, k) => {
      const e = document.createElement("i");
      e.className = k < i ? "done" : k === i ? "now" : "";
      d.appendChild(e);
    });
    const t = document.createElement("span");
    t.textContent = "Вопрос " + Math.min(i + 1, Q.length) + " из " + Q.length;
    d.appendChild(t);
  }
  function show() {
    const q = Q[i];
    locked = false;
    wrong = 0;
    dots();
    $("qzQ").textContent = q.q;
    $("qzExpl").hidden = true;
    $("qzNext").hidden = true;
    const box = $("qzOpts");
    box.replaceChildren();
    q.o.forEach((txt, k) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "qz-opt";
      const l = document.createElement("b");
      l.textContent = L[k] + ")";
      b.append(l, document.createTextNode(txt));
      b.addEventListener("click", () => answer(k, b));
      box.appendChild(b);
    });
    const c = $("qzCard");
    c.classList.remove("enter");
    void c.offsetWidth;
    c.classList.add("enter");
    say(
      i === 0
        ? "Привет! Проверим, как ты запомнил дома. Если ошибёшься, я помогу подсказкой."
        : "Следующий вопрос. Ты справишься!",
    );
  }
  function confetti() {
    const cols = ["#5aa9d6", "#c0392b", "#2c7db5", "#1f7a46", "#8e44ad"];
    for (let k = 0; k < 26; k++) {
      const s = document.createElement("span");
      s.className = "cf";
      s.textContent = "★";
      s.style.left = Math.random() * 100 + "vw";
      s.style.color = cols[k % cols.length];
      s.style.fontSize = 16 + Math.random() * 18 + "px";
      s.style.animationDelay = Math.random() * 1.6 + "s";
      s.style.animationDuration = 4.5 + Math.random() * 2.5 + "s";
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 9000);
    }
  }
  function answer(k, btn) {
    if (locked) return;
    const q = Q[i];
    if (k === q.a) {
      locked = true;
      btn.classList.add("ok");
      document.querySelectorAll(".qz-opt").forEach((b) => {
        b.disabled = true;
        if (b !== btn) b.classList.add("off");
      });
      const ex = $("qzExpl");
      ex.textContent = q.ex;
      ex.hidden = false;
      say(PRAISE[i % PRAISE.length], "good");
      const n = $("qzNext");
      n.textContent = i === Q.length - 1 ? "Завершить" : "Дальше";
      n.hidden = false;
      n.focus({ preventScroll: true });
    } else {
      wrong++;
      mist++;
      btn.classList.add("bad");
      btn.disabled = true;
      if (wrong >= 2) btn.classList.add("off");
      say("Почти! Подсказка: " + q.hint, "hint");
    }
  }
  function finish() {
    PROG.sar = true;
    i++;
    dots();
    $("qzCard").hidden = true;
    $("qzEnd").hidden = false;
    const st = mist === 0 ? 3 : mist <= 3 ? 2 : 1,
      box = $("qzStars");
    box.replaceChildren();
    for (let k = 0; k < 3; k++) {
      const e = document.createElement(k < st ? "span" : "s");
      e.textContent = "★";
      box.appendChild(e);
    }
    $("qzRes").textContent =
      (mist === 0 ? "Ни одной ошибки! " : "Ошибок: " + mist + ". ") +
      "Теперь ты знаешь, чем похожи и чем отличаются татарский дом и русская изба. Идём дальше по Удмуртии!";
    say("Ура! Все задания решены. Отправляемся на карту Удмуртии!", "good");
    confetti();
  }
  function next() {
    if (i < Q.length - 1) {
      i++;
      show();
    } else finish();
  }
  function start() {
    i = 0;
    wrong = 0;
    mist = 0;
    if (typeof A !== "undefined" && A.talk) $("qzElik").src = A.talk;
    $("qzCard").hidden = false;
    $("qzEnd").hidden = true;
    show();
  }
  $("qzNext").addEventListener("click", next);
  $("qzMap").addEventListener("click", () => {
    location.hash = "map";
  });
  $("qzAgain").addEventListener("click", start);
  return { start };
})();
