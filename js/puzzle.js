const Puzzle = (() => {
  const N = 4,
    ov = $("pzov"),
    bd = $("pzBoard"),
    sayE = $("pzSay"),
    cnt = $("pzCnt"),
    end = $("pzEnd"),
    peek = document.createElement("div");
  let slots = [],
    els = [],
    sel = -1,
    prev = null,
    built = false,
    peekT,
    done = false;
  const P = (s) => [(s % N) * 25, Math.floor(s / N) * 25],
    say = (t) => {
      sayE.textContent = t;
    };
  const place = (id) => {
    const e = els[id],
      [x, y] = P(slots.indexOf(id));
    e.style.left = x + "%";
    e.style.top = y + "%";
  };
  function okCount() {
    let k = 0;
    els.forEach((e, id) => {
      const g = slots[id] === id;
      e.classList.toggle("ok", g);
      e.tabIndex = g ? -1 : 0;
      if (g) k++;
    });
    cnt.textContent = "Собрано: " + k + " из 16";
    return k;
  }
  function clearSel() {
    if (sel >= 0) els[slots[sel]].classList.remove("sel");
    sel = -1;
  }
  function swap(a, b) {
    const before = okCount();
    [slots[a], slots[b]] = [slots[b], slots[a]];
    place(slots[a]);
    place(slots[b]);
    const k = okCount();
    if (k === 16) return win();
    say(
      k > before
        ? "Отлично! Ещё один кусочек встал на место!"
        : k < before
          ? "Ой, этот кусочек был на месте! Попробуй ещё."
          : "Пока не тот. Подумай, где у храма купол, окна, крыльцо.",
    );
  }
  function tap(s) {
    if (done || slots[s] === s) return;
    if (sel < 0) {
      sel = s;
      els[slots[s]].classList.add("sel");
      say("Теперь нажми на кусочек, с которым поменять.");
      return;
    }
    if (sel === s) {
      clearSel();
      return;
    }
    const a = sel;
    clearSel();
    swap(a, s);
  }
  function slotAt(x, y, r) {
    const c = Math.max(0, Math.min(N - 1, Math.floor(((x - r.left) / r.width) * N))),
      w = Math.max(0, Math.min(N - 1, Math.floor(((y - r.top) / r.height) * N)));
    return w * N + c;
  }
  function build() {
    bd.replaceChildren();
    bd.style.setProperty("--pz", "url(" + new URL(A.puz, document.baseURI).href + ")");
    els = [];
    do {
      slots = [...Array(16).keys()];
      for (let i = 15; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [slots[i], slots[j]] = [slots[j], slots[i]];
      }
    } while (slots.filter((v, i) => v === i).length > 2);
    for (let id = 0; id < 16; id++) {
      const e = document.createElement("div");
      e.className = "pz";
      e.setAttribute("role", "button");
      e.setAttribute("aria-label", "Кусочек " + (id + 1));
      e.style.backgroundPosition =
        ((id % N) / (N - 1)) * 100 + "% " + (Math.floor(id / N) / (N - 1)) * 100 + "%";
      e.addEventListener("pointerdown", (ev) => {
        const from = slots.indexOf(id);
        if (done || from === id) return;
        ev.preventDefault();
        try {
          e.setPointerCapture(ev.pointerId);
        } catch (_) {}
        const r = bd.getBoundingClientRect(),
          sx = ev.clientX,
          sy = ev.clientY,
          [ox, oy] = P(from);
        let drag = false;
        const mv = (m) => {
          const dx = m.clientX - sx,
            dy = m.clientY - sy;
          if (!drag && Math.hypot(dx, dy) < 8) return;
          if (!drag) {
            drag = true;
            clearSel();
            e.classList.add("drag");
          }
          e.style.left = ox + (dx / r.width) * 100 + "%";
          e.style.top = oy + (dy / r.height) * 100 + "%";
        };
        const up = (m) => {
          e.removeEventListener("pointermove", mv);
          e.removeEventListener("pointerup", up);
          e.removeEventListener("pointercancel", up);
          e.classList.remove("drag");
          if (drag) {
            const to = m.type === "pointerup" ? slotAt(m.clientX, m.clientY, r) : from;
            if (to !== from && slots[to] !== to) swap(from, to);
            else place(id);
          } else tap(from);
        };
        e.addEventListener("pointermove", mv);
        e.addEventListener("pointerup", up);
        e.addEventListener("pointercancel", up);
      });
      e.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          tap(slots.indexOf(id));
        }
      });
      els.push(e);
      bd.appendChild(e);
    }
    els.forEach((e, id) => place(id));
    peek.className = "pzpeek";
    bd.appendChild(peek);
    okCount();
    built = true;
  }
  function confetti() {
    const cols = ["#5aa9d6", "#c0392b", "#2c7db5", "#1f7a46", "#8e44ad"];
    for (let k = 0; k < 34; k++) {
      const e = document.createElement("span");
      e.className = "cf";
      e.textContent = "★";
      e.style.left = Math.random() * 100 + "vw";
      e.style.color = cols[k % 5];
      e.style.fontSize = 16 + Math.random() * 18 + "px";
      e.style.animationDelay = Math.random() * 1.6 + "s";
      e.style.animationDuration = 4.5 + Math.random() * 2.5 + "s";
      document.body.appendChild(e);
      setTimeout(() => e.remove(), 9000);
    }
  }
  function win() {
    done = true;
    PROG.moz = true;
    clearSel();
    bd.classList.add("win");
    cnt.textContent = "Собрано: 16 из 16 ✓";
    $("pzPeek").hidden = true;
    say("Ура! Храм собран!");
    $("pzEndT").textContent =
      "Поздравляю! Ты прочитал рассказы о мечети и храме Можги и собрал пазл - Соборный храм Архангела Михаила снова целый. Можга пройдена! Отправляемся дальше: на карте открылся Глазов!";
    end.hidden = false;
    confetti();
    const i = ZONES.findIndex((z) => z.go === "moz");
    if (i >= 0) list.children[i].textContent = "Можга ✓";
    if (!$("plfoot").hidden)
      plFoot(location.hash.slice(1) === "moz-tatar" ? "moz-tatar" : "moz-russian");
    setTimeout(() => $("pzMap").focus({ preventScroll: true }), 400);
  }
  function open() {
    if (!built) build();
    prev = document.activeElement;
    ov.classList.add("on");
    ov.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $("pzElik").src = A.talk;
    end.hidden = !done;
    say(
      done
        ? "Храм уже собран! Можно идти дальше."
        : "Собери храм Архангела Михаила! Перетащи кусочек на другое место или нажми на два кусочка подряд - они поменяются. Правильные кусочки остаются на месте.",
    );
  }
  function close() {
    if (!ov.classList.contains("on")) return;
    clearSel();
    ov.classList.remove("on");
    ov.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (prev && prev.focus) prev.focus({ preventScroll: true });
  }
  $("pzPeek").addEventListener("click", () => {
    clearTimeout(peekT);
    peek.classList.add("on");
    peekT = setTimeout(() => peek.classList.remove("on"), 2200);
  });
  $("pzX").addEventListener("click", close);
  $("pzMap").addEventListener("click", () => {
    close();
    location.hash = "map";
  });
  ov.addEventListener("click", (e) => {
    if (e.target === ov) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
  return {
    open,
    close,
    get done() {
      return done;
    },
  };
})();
