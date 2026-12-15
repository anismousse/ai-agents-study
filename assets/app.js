// Home page: quizzes by category, study plan, reading list.
const STORE_KEY = "ai-infra-study:scores";

function loadScores() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { return {}; }
}

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") node.className = v;
    else node.setAttribute(k, v);
  }
  for (const c of children) node.append(c instanceof Node ? c : document.createTextNode(c));
  return node;
}


function readingsLabel(q) {
  return q.category === "final" ? "all readings" : `readings ${q.readings.join(", ")}`;
}

function quizCard(q, scores) {
  const best = scores[q.id];
  const tag = q.category === "final" ? "Final test" : `Week ${q.week}`;
  const scoreText = best ? `Best: ${best.best}/${best.total}` : "Not taken";
  return el("a", { class: "card" + (q.category === "final" ? " final" : ""), href: `quiz.html?id=${q.id}` },
    el("div", { class: "card-top" }, el("span", { class: "tag" }, tag), ""),
    el("h3", {}, q.title.replace(/^Week \d+: |^Final Test: /, "")),
    el("span", { class: "small muted" }, q.description),
    el("div", { class: "meta" },
      el("span", {}, `${q.count} questions · ${readingsLabel(q)}`),
      el("span", { class: best ? "score-pill" : "" }, scoreText)));
}


async function main() {
  const data = await fetch("data/manifest.json").then(r => r.json());
  const scores = loadScores();

  const weekly = data.quizzes.filter(q => q.category === "weekly").sort((a, b) => a.week - b.week);
  const finals = data.quizzes.filter(q => q.category === "final");
  weekly.forEach(q => document.getElementById("weekly").append(quizCard(q, scores)));
  finals.forEach(q => document.getElementById("final").append(quizCard(q, scores)));

  const done = data.quizzes.filter(q => scores[q.id]).length;
  document.getElementById("progress-text").textContent = `${done} of ${data.quizzes.length} quizzes completed`;
  document.getElementById("progress-bar").style.width = `${(done / data.quizzes.length) * 100}%`;

  const plan = document.getElementById("plan-rows");
  data.plan.forEach(p => {
    const quiz = weekly.find(q => q.week === p.week);
    plan.append(el("tr", {},
      el("td", {}, String(p.week)),
      el("td", {}, p.focus),
      el("td", {}, quiz ? quiz.readings.join(", ") : ""),
      el("td", { class: "small" }, p.task)));
  });

  const readings = document.getElementById("reading-list");
  const groups = [...new Set(data.readings.map(r => r.group))];
  groups.forEach(g => {
    readings.append(el("div", { class: "group-label" }, g));
    const tbody = el("tbody", {});
    data.readings.filter(r => r.group === g).forEach(r => {
      tbody.append(el("tr", {},
        el("td", { style: "width:2.5em" }, String(r.n)),
        el("td", {}, el("a", { href: r.url, target: "_blank", rel: "noopener" }, r.title),
          el("div", { class: "small muted" }, r.author)),
        el("td", { class: "small" }, r.why)));
    });
    readings.append(el("div", { class: "table-scroll" }, el("table", {}, tbody)));
  });

  document.getElementById("reset").addEventListener("click", e => {
    e.preventDefault();
    if (confirm("Clear all saved quiz scores?")) {
      try { localStorage.removeItem(STORE_KEY); } catch {}
      location.reload();
    }
  });
}

main().catch(err => {
  document.getElementById("progress-text").textContent =
    "Could not load data. If you opened this file directly, serve it over HTTP (see README).";
  console.error(err);
});
