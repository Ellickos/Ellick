//прогресс осмотра изб
const SEEN = { tatar: new Set(), russian: new Set(), sab: new Set(), mas: new Set() },
  DONE = { tatar: false, russian: false, sab: false, mas: false };
function footInit(kind) {
  const f = $("izfoot");
  if (!SEEN[kind]) {
    f.hidden = true;
    return;
  }
  f.hidden = false;
  $("iznext").hidden = !DONE[kind];
  footUpdate(kind);
  if (DONE[kind]) footNext(kind);
}
function footUpdate(kind) {
  const n = HS[kind].length,
    s = SEEN[kind].size,
    c = $("izchip");
  c.replaceChildren();
  c.append("Осмотрено: " + s + " из " + n);
  if (s >= n) {
    const i = document.createElement("i");
    i.textContent = " ✓";
    c.appendChild(i);
  }
}
function footNext(kind) {
  const b = $("iznext"),
    f = kind === "sab" || kind === "mas",
    both = f ? DONE.sab && DONE.mas : DONE.tatar && DONE.russian;
  b.hidden = false;
  if (both) {
    if (f) {
      b.textContent = "Сыграть в игру";
      b.onclick = () => Game.open();
    } else {
      b.textContent = "Всё осмотрел - к викторине →";
      b.onclick = () => {
        location.hash = "quiz";
      };
    }
  } else if (f) {
    b.textContent = "Теперь " + (kind === "sab" ? "Масленица" : "Сабантуй") + " →";
    b.onclick = () => {
      location.hash = "izh";
    };
  } else {
    b.textContent = "Теперь " + (kind === "tatar" ? "русская изба" : "татарский дом") + " →";
    b.onclick = () => {
      location.hash = "dk";
    };
  }
}
function izDone(kind) {
  if (kind === "sab" || kind === "mas")
    return DONE.sab && DONE.mas
      ? "Ты осмотрел оба праздника! Сыграем в борьбу, как на Сабантуе? Жми «Сыграть в игру» внизу."
      : "Всё осмотрели! Загляни и на другой праздник.";
  return DONE.tatar && DONE.russian
    ? "Ты осмотрел оба дома! Теперь проверим, что запомнил."
    : "Всё осмотрели! Загляни и в другой дом.";
}
function seen(kind, i) {
  if (!SEEN[kind] || SEEN[kind].has(i)) return;
  SEEN[kind].add(i);
  footUpdate(kind);
  if (SEEN[kind].size >= HS[kind].length && !DONE[kind]) {
    DONE[kind] = true;
    footNext(kind);
    $("izsay").textContent = izDone(kind);
  }
}
