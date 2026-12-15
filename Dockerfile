FROM node:26.15.0-bookworm-slim AS frontend
WORKDIR /work
COPY frontend/package*.json ./
RUN npm ci
COPY frontend/ .
RUN npm run build

FROM python:3.14.10-slim-bookworm
COPY --from=ghcr.io/astral-sh/uv:0.13.15 /uv /usr/local/bin/uv
WORKDIR /app
COPY pyproject.toml uv.lock settings.yaml ./
RUN uv sync --locked --no-dev --no-python-downloads
COPY src ./src
COPY --from=frontend /work/dist ./frontend/dist
USER 10001
CMD ["/app/.venv/bin/uvicorn", "penguin_calculator.app:main", "--factory", "--app-dir", "src", "--host", "0.0.0.0"]
