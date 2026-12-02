// превью сайта
const wave = $("wave"),
  talk = $("talk"),
  stage = $("stage");
talk.src = A.talk;
wave.src = A.wave;
const text =
  "Привет, друг! Я твой проводник - Элик. Сегодня мы отправимся по Удмуртии и познакомимся с двумя народами, которые здесь живут: татарами и русскими.";
const tx = $("txt"),
  spans = [];
text.split(" ").forEach((w) => {
  const s = document.createElement("span");
  s.className = "w";
  s.textContent = w;
  spans.push(s);
  tx.append(s, " ");
});
let started = false;
const itm = [],
  later = (f, t) => itm.push(setTimeout(f, t));
function showAll() {
  itm.forEach(clearTimeout);
  itm.length = 0;
  $("title").classList.add("gone");
  stage.classList.add("talking");
  $("bub").classList.add("show");
  spans.forEach((s) => s.classList.add("v"));
  $("go").classList.add("show");
}
function afterWave() {
  if (started) return;
  started = true;
  $("title").classList.add("gone");
  stage.classList.add("talking");
  later(() => {
    $("bub").classList.add("show");
    spans.forEach((s, i) => later(() => s.classList.add("v"), 400 + i * 260));
    later(() => $("go").classList.add("show"), 400 + spans.length * 260 + 800);
  }, 900);
}
if (location.hash.slice(1) && location.hash !== "" + "#start") route();
else {
  setTimeout(() => $("title").classList.add("in"), 900);
  (wave.decode ? wave.decode() : Promise.resolve())
    .catch(() => {})
    .then(() => setTimeout(afterWave, 300 + 3000 + 1200));
}
document.addEventListener("click", (e) => {
  const it = $("intro");
  if (!it.classList.contains("on") || it.classList.contains("out") || e.target.closest("#go"))
    return;
  started = true;
  showAll();
});
let leaving = false;
$("go").addEventListener("click", () => {
  if (leaving) return;
  leaving = true;
  $("intro").classList.add("out");
  setTimeout(() => {
    location.hash = "map";
    leaving = false;
  }, 1200);
});
