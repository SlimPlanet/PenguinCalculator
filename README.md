# Penguin Calculator

The starting repository for the [Penguin Factory workshop](https://github.com/SlimPlanet/PenguinFactory). The starter provides a health endpoint, a React shell, architecture contracts, and test entry points. Workshop branches implement the calculator from approved cards.

Install Python 3.14 through uv and use Node 22.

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
