import os
from pathlib import Path
from typing import Annotated

from axa_fr_app_settings import ConfigurationBuilder, StrictSettingsModel
from fastapi import Depends, FastAPI
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

from .operations import router


class AppSettings(StrictSettingsModel):
    title: str
    frontend: Path


class Health(BaseModel):
    status: str
    application: str


def load_settings() -> AppSettings:
    profiles = {"local", "test", "production"}
    profile = os.environ.get("CALCULATOR_PROFILE", "local")
    if profile not in profiles:
        raise ValueError(f"Unknown calculator profile {profile!r}")
    root = Path(__file__).resolve().parents[2]
    return (
        ConfigurationBuilder(AppSettings)
        .add_yaml_file(str(root / "settings.yaml"))
        .add_yaml_file(str(root / f"settings.{profile}.yaml"), optional=True)
        .add_environment_variables(prefix="CALCULATOR__", nested_delimiter="__")
        .build()
    )


def create_app(settings: AppSettings) -> FastAPI:
    app = FastAPI(title=settings.title)

    def app_settings() -> AppSettings:
        return settings

    @app.get("/api/health")
    async def health(config: Annotated[AppSettings, Depends(app_settings)]) -> Health:
        return Health(status="ok", application=config.title)

    app.include_router(router)

    if settings.frontend.is_dir():
        app.mount("/", StaticFiles(directory=settings.frontend, html=True), name="frontend")
    return app


def main() -> FastAPI:
    return create_app(load_settings())
