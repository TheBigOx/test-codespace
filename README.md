# Agent Mantis Playwright Sample for GitHub Codespaces

A small Playwright project that is ready to run in **GitHub Codespaces**.

It includes:
- a `.devcontainer` configuration for Codespaces
- a Playwright test suite targeting `https://agentmantis.com`
- a GitHub Actions workflow for running tests on pushes and pull requests
- Playwright UI Mode support on a forwarded port

## What this project tests

The sample tests check a few stable-looking parts of the Agent Mantis marketing site:
- homepage title and hero content
- key navigation links
- feature section content
- audit form visibility

Because this is an external site, content can change over time. If the marketing copy changes, update the selectors in `tests/home.spec.ts`.

## Use it in GitHub Codespaces

### Option 1: upload this project to a new repo

1. Create a new GitHub repository.
2. Upload the contents of this project.
3. Open the repository in **GitHub Codespaces**.
4. Wait for the post-create setup to finish.
5. Run:

```bash
npm test
```

### Option 2: clone and push

```bash
git init
git add .
git commit -m "Initial Playwright Codespaces sample"
git branch -M main
git remote add origin https://github.com/YOUR-ORG/YOUR-REPO.git
git push -u origin main
```

Then create a Codespace from the repo.

## Commands

Run the suite:

```bash
npm test
```

Run only smoke tests:

```bash
npm run test:smoke
```

Open Playwright UI Mode in the browser:

```bash
npm run test:ui
```

Show the last HTML report:

```bash
npm run report
```

Open Playwright codegen against the site:

```bash
npm run codegen
```

## Base URL override

By default, the suite tests:

```text
https://agentmantis.com
```

To point the same suite at another environment:

```bash
BASE_URL=https://your-preview-url.example.com npm test
```

## Files

```text
.devcontainer/
  devcontainer.json
  post-create.sh
.github/workflows/
  playwright.yml
tests/
  home.spec.ts
playwright.config.ts
package.json
README.md
```

## Notes

- The dev container installs Node.js and then runs `npx playwright install --with-deps chromium`.
- The sample is set up for **Chromium only** to keep Codespaces startup lighter.
- Port `9323` is forwarded for Playwright UI Mode.
# test-codespace
