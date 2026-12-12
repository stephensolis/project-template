from fastapi import APIRouter
from sqlmodel import select

from app.db import DependsSession
from app.settings import DependsSettings

from .schemas import StatusResponse

router = APIRouter()


@router.get("/status")
async def status_check(session: DependsSession, settings: DependsSettings) -> StatusResponse:
    await session.exec(select(True))

    return StatusResponse(status="ok", version=settings.version)
