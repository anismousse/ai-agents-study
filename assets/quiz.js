// Quiz player: loads one quiz by ?id=, shuffles options, tracks score, saves best score.
const STORE_KEY = "ai-infra-study:scores";
const stage = document.getElementById("stage");

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") node.className = v;
    else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v);
  }
  for (const c of children) node.append(c instanceof Node ? c : document.createTextNode(c));
  return node;
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function saveScore(id, score, total) {
  let all = {};
  try { all = JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch {}
  const prev = all[id];
  all[id] = {
    best: prev ? Math.max(prev.best, score) : score,
    last: score,
    total,
    attempts: (prev ? prev.attempts : 0) + 1,
    date: new Date().toISOString(),
  };
  try { localStorage.setItem(STORE_KEY, JSON.stringify(all)); } catch {}
  return all[id];
}

let quiz, order, idx, answers;

function start() {
  order = quiz.questions.map((q, i) => ({ ...q, i, options: shuffle(q.options) }));
  idx = 0;
  answers = [];
  render();
}

function updateProgress() {
  const n = order.length;
  document.getElementById("counter").textContent = idx < n ? `Question ${idx + 1} of ${n}` : "Done";
  document.getElementById("bar").style.width = `${(Math.min(idx, n) / n) * 100}%`;
}

function render() {
  updateProgress();
  stage.innerHTML = "";
  if (idx >= order.length) return renderResults();

  const q = order[idx];
  const card = el("div", { class: "qcard" });
  card.append(el("div", { class: "qnum" }, `Question ${idx + 1}`));
  card.append(el("p", { class: "prompt" }, q.prompt));

  const opts = el("div", { class: "options" });
  const keys = "ABCD";
  const buttons = q.options.map((o, k) => {
    const b = el("button", { class: "opt", type: "button" },
      el("span", { class: "key" }, keys[k]), el("span", {}, o.text));
    b.addEventListener("click", () => choose(o.id, buttons, q, card));
    b.dataset.id = o.id;
    opts.append(b);
    return b;
  });
  card.append(opts);

  if (q.hint) {
    const hintBtn = el("button", { class: "btn ghost", type: "button", style: "margin-top:14px" }, "Show hint");
    hintBtn.addEventListener("click", () => hintBtn.replaceWith(el("div", { class: "hint" }, q.hint)));
    card.append(hintBtn);
  }
  stage.append(card);
}

function choose(id, buttons, q, card) {
  const right = id === q.correct;
  answers.push({ q, chosen: id, right });
  buttons.forEach(b => {
    b.disabled = true;
    if (b.dataset.id === q.correct) b.classList.add("correct");
    else if (b.dataset.id === id) b.classList.add("wrong");
  });
  card.append(el("div", { class: "feedback " + (right ? "good" : "bad") },
    el("strong", {}, right ? "Correct. " : "Not quite. "), q.explanation));
  const next = el("button", { class: "btn", type: "button" },
    idx === order.length - 1 ? "See results" : "Next question");
  next.addEventListener("click", () => { idx++; render(); window.scrollTo(0, 0); });
  card.append(el("div", { class: "actions" }, next));
  next.focus();
}

function renderResults() {
  const score = answers.filter(a => a.right).length;
  const total = answers.length;
  const rec = saveScore(quiz.id, score, total);
  const pct = Math.round((score / total) * 100);
  const verdict = pct >= 80 ? "Solid. Move on to the next week."
    : pct >= 60 ? "Close. Re-read the explanations below before moving on."
    : "Worth another pass through this week's readings.";

  const card = el("div", { class: "qcard" });
  card.append(el("div", { class: "result-head" },
    el("div", { class: "big" }, `${score}/${total}`),
    el("div", {}, verdict),
    el("div", { class: "small muted" }, `Best: ${rec.best}/${rec.total} · Attempts: ${rec.attempts}`)));

  const review = el("div", {});
  answers.sort((a, b) => a.q.i - b.q.i).forEach((a, n) => {
    const correctText = a.q.options.find(o => o.id === a.q.correct).text;
    const chosenText = a.q.options.find(o => o.id === a.chosen).text;
    const item = el("div", { class: "review-item" },
      el("div", {}, el("strong", {}, `${n + 1}. `), a.q.prompt));
    if (a.right) {
      item.append(el("div", { class: "ans good" }, `✓ ${correctText}`));
    } else {
      item.append(el("div", { class: "ans bad" }, `✗ You chose: ${chosenText}`));
      item.append(el("div", { class: "ans good" }, `✓ Answer: ${correctText}`));
    }
    item.append(el("div", { class: "small muted", style: "margin-top:4px" }, a.q.explanation));
    review.append(item);
  });
  card.append(review);

  const retake = el("button", { class: "btn", type: "button" }, "Retake quiz");
  retake.addEventListener("click", () => { start(); window.scrollTo(0, 0); });
  card.append(el("div", { class: "actions" }, retake,
    el("a", { class: "btn ghost", href: "index.html", style: "text-decoration:none" }, "Back to all quizzes")));
  stage.append(card);
}

async function main() {
  const id = new URLSearchParams(location.search).get("id");
  const manifest = await (await fetch("data/manifest.json")).json();
  const entry = manifest.quizzes.find(q => q.id === id);
  if (!entry) {
    document.getElementById("title").textContent = "Quiz not found";
    stage.append(el("p", {}, el("a", { href: "index.html" }, "Back to all quizzes")));
    return;
  }
  quiz = await (await fetch(entry.path)).json();
  document.title = `${quiz.title} · AI Infra Study Plan`;
  document.getElementById("title").textContent = quiz.title;
  document.getElementById("desc").textContent =
    `${quiz.description} · ${quiz.category === "final" ? "All readings" : "Readings " + quiz.readings.join(", ")}`;
  start();
}

main().catch(err => {
  document.getElementById("title").textContent = "Could not load quiz";
  stage.append(el("p", { class: "muted" }, "If you opened this file directly, serve it over HTTP (see README)."));
  console.error(err);
});
