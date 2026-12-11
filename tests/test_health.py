import asyncio

import httpx

from penguin_calculator.app import create_app, load_settings


def test_health_reports_the_configured_application() -> None:
    async def verify() -> None:
        settings = load_settings()
        transport = httpx.ASGITransport(app=create_app(settings))
        async with httpx.AsyncClient(transport=transport, base_url="http://calculator") as client:
            response = await client.get("/api/health")
        assert response.status_code == 200
        assert response.json() == {"status": "ok", "application": settings.title}

    asyncio.run(verify())
