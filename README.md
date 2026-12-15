# Penguin Calculator

The starting repository for the [Penguin Factory workshop](https://github.com/SlimPlanet/PenguinFactory). The starter provides a health endpoint, a React shell, architecture contracts, and test entry points. Workshop branches implement the calculator from approved cards.

Install Python 3.14 through uv and use Node 26 LTS.

```sh
uv sync --locked
uv run --locked ruff check .
uv run --locked pyright
uv run --locked pytest
npm --prefix frontend ci
npm --prefix frontend run build
cd frontend
npx playwright install chromium
npm run e2e
```

See [architecture](docs/architecture.md), [contributing](CONTRIBUTING.md), and the [MIT license](LICENSE).

## Try the calculator

After building the frontend, run this from the repository root.

```sh
uv run --locked uvicorn penguin_calculator.app:main --factory --app-dir src --host 127.0.0.1 --port 8410
```

Open [the calculator](http://127.0.0.1:8410/). The form sends decimal strings to
`POST /api/calculate`. On the starter, the form explains how to add the missing
operation. Follow the [English tutorial](https://slimplanet.github.io/PenguinFactory/guided-tour/?lang=en)
or [guide français](https://slimplanet.github.io/PenguinFactory/guided-tour/?lang=fr).
After merging your addition PR, pull the changes, restart the server and verify
that adding `1.20` and `2.3` gives `3.50`.
