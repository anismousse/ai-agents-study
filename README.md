# AI Agents Study Plan

A seven-week study plan on agents, tools, skills, MCP and gateways, with a self-check quiz after each week and a final test.

Plain HTML, CSS and JavaScript. No build step, no dependencies.

## Structure

```
.
├── index.html                  Home: quizzes, plan, readings
├── quiz.html                   Quiz player (quiz.html?id=<quiz-id>)
├── assets/
│   ├── style.css
│   ├── app.js                  Home page logic
│   └── quiz.js                 Quiz player logic
├── data/
│   └── manifest.json           Quizzes, reading list, study plan
├── quizzes/
│   ├── weekly/                 One quiz per week (5 questions; Week 7 has 6)
│   │   ├── week-1-agent-loop-basics.json
│   │   ├── week-2-tool-design.json
│   │   ├── week-3-context-engineering.json
│   │   ├── week-4-skills.json
│   │   ├── week-5-mcp-and-code-execution.json
│   │   ├── week-6-architecture-and-safety.json
│   │   └── week-7-gateways-auth-registries.json
│   └── final/
│       └── final-test.json     16 questions across all weeks
└── docs/
    ├── study-plan.md
    └── reading-list.md
```

## Publish on GitHub Pages

1. Create a new repository and push the contents of this folder to the `main` branch.
2. In the repository, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to *Deploy from a branch*, choose `main` and `/ (root)`, then save.
4. After a minute the site is live at `https://<your-username>.github.io/<repo-name>/`.

```bash
git init
git add .
git commit -m "AI infra study plan and quizzes"
git branch -M main
git remote add origin git@github.com:<your-username>/<repo-name>.git
git push -u origin main
```

## Run locally

Browsers block loading JSON from `file://` pages, so serve the folder over HTTP:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## How it works

- Options are shuffled on every attempt.
- Each answer shows the explanation right away; the results page reviews every question.
- Best score, last score and attempt count are saved in your browser's localStorage. Nothing is sent anywhere. Use "Reset scores" at the bottom of the home page to clear them.

## Adding or editing a quiz

1. Add a JSON file under `quizzes/weekly/` or `quizzes/final/` using the same shape as the existing files. `correct` is the `id` of the right option.
2. Add an entry for it in `data/manifest.json` under `quizzes`, with `category` set to `weekly` or `final` and `path` pointing to the file.
