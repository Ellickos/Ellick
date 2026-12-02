//финал
function stars() {
  const cols = ["#5aa9d6", "#c0392b", "#2c7db5", "#1f7a46", "#8e44ad"];
  for (let k = 0; k < 40; k++) {
    const e = document.createElement("span");
    e.className = "cf";
    e.textContent = "★";
    e.style.zIndex = 70;
    e.style.left = Math.random() * 100 + "vw";
    e.style.color = cols[k % 5];
    e.style.fontSize = 16 + Math.random() * 20 + "px";
    e.style.animationDelay = Math.random() * 2 + "s";
    e.style.animationDuration = 4.5 + Math.random() * 2.5 + "s";
    document.body.appendChild(e);
    setTimeout(() => e.remove(), 9500);
  }
}
const Finale = (() => {
  const ov = $("fin"),
    st = $("finStage"),
    ti = $("finTitle"),
    bu = $("finBub"),
    tx = $("finTxt"),
    row = $("finRow");
  const text =
    "Ура! Ты прошёл всю экскурсию по Удмуртии! Ты побывал в Сарапуле, Ижевске, Можге и Глазове и узнал, как живут татары и русские. Ты настоящий молодец! Спасибо, что был со мной. До новых встреч!";
  let tm = [];
  function open() {
    tm.forEach(clearTimeout);
    tm = [];
    PROG.fin = true;
    PROG.gl = true;
    ov.classList.add("on");
    document.body.style.overflow = "hidden";
    st.classList.remove("talking");
    ti.className = "title";
    bu.classList.remove("show");
    row.classList.remove("show");
    $("finWave").src = A.wave;
    $("finTalk").src = A.talk;
    tx.replaceChildren();
    const sp = [];
    text.split(" ").forEach((w) => {
      const e = document.createElement("span");
      e.className = "w";
      e.textContent = w;
      sp.push(e);
      tx.append(e, " ");
    });
    tm.push(setTimeout(() => ti.classList.add("in"), 700));
    tm.push(
      setTimeout(() => {
        ti.classList.add("gone");
        st.classList.add("talking");
        stars();
      }, 3200),
    );
    tm.push(
      setTimeout(() => {
        bu.classList.add("show");
        sp.forEach((e, i) => tm.push(setTimeout(() => e.classList.add("v"), 300 + i * 200)));
        tm.push(setTimeout(() => row.classList.add("show"), 300 + sp.length * 200 + 600));
      }, 4200),
    );
  }
  function close() {
    tm.forEach(clearTimeout);
    tm = [];
    ov.classList.remove("on");
    document.body.style.overflow = "";
  }
  $("finMap").addEventListener("click", () => {
    close();
    location.hash = "map";
  });
  $("finAgain").addEventListener("click", () => {
    location.hash = "start";
    location.reload();
  });
  return { open, close };
})();
