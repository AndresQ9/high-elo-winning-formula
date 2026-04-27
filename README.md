# High-Elo Winning Formula

A static React + Vite web app for Masters+ League of Legends players who want a practical solo queue study, checklist, and post-game review dashboard.

The app has no backend, no database, and no API keys. User progress, notes, role preference, checklist state, and post-game reviews are saved in `localStorage`.

## Features

- Role dashboard for Top, Jungle, Mid, ADC, and Support
- Role-specific win conditions, game plans, habits, metrics, mistakes, decision rules, and checklists
- Main role preference saved locally
- Per-role notes saved locally
- Post-game review form
- Improvement dashboard with recent reviews, win/loss count, win rate, common improvement focus, and average grades
- Before Queue Checklist
- Between Games Review
- Weekly Improvement Plan
- Responsive dark esports dashboard UI

## Local Setup

```bash
npm install
npm run dev
```

Vite will print a local URL, usually:

```bash
http://localhost:5173
```

## Build

```bash
npm run build
```

The production files will be generated in:

```bash
dist/
```

Preview the production build locally:

```bash
npm run preview
```

## Deploy to GitHub Pages

### Option 1: GitHub Actions

1. Push this project to a GitHub repository.
2. In GitHub, open the repository settings.
3. Go to **Pages**.
4. Under **Build and deployment**, choose **GitHub Actions**.
5. Add this workflow file at `.github/workflows/deploy.yml`:

```yaml
name: Deploy static site to GitHub Pages

on:
  push:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - name: Install dependencies
        run: npm ci
      - name: Build
        run: npm run build
      - name: Setup Pages
        uses: actions/configure-pages@v5
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

6. Commit and push the workflow.
7. GitHub Pages will publish the built `dist` output.

### Option 2: Manual `dist` Deployment

1. Run `npm install`.
2. Run `npm run build`.
3. Push the `dist` contents to a GitHub Pages branch such as `gh-pages`, or configure your repo to serve that folder through your preferred static hosting workflow.

## Customizing Strategy Content

Edit:

```bash
src/data.js
```

That file contains all role-specific strategy content, checklists, decision rules, and learning-plan items.

## Data Storage

The app stores user data in the browser under:

```bash
highEloWinningFormula.v1
```

Use the **Clear Data** button in the Improvement Dashboard to reset local progress.
