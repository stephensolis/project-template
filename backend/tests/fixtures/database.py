from collections.abc import Iterator

import alembic.config
import psycopg
import pytest
from psycopg import sql
from pytest_docker.plugin import Services

from app.db import get_engine, get_sessionmaker
from app.settings import get_settings


def _is_postgres_ready(dsn: str) -> bool:
    try:
        with psycopg.connect(dsn, connect_timeout=1):
            return True
    except psycopg.OperationalError:
        return False


@pytest.fixture(scope="session")
def database_dsn(docker_ip: str, docker_services: Services) -> str:
    port = docker_services.port_for("db", 5432)
    dsn = f"postgresql://postgres:postgres@{docker_ip}:{port}"
    docker_services.wait_until_responsive(check=lambda: _is_postgres_ready(dsn), timeout=60.0, pause=0.5)

    return dsn


@pytest.fixture(scope="session")
def migrated_database(database_dsn: str) -> Iterator[None]:
    with pytest.MonkeyPatch.context() as mp:
        mp.setenv("DATABASE_URL", database_dsn.replace("postgresql://", "postgresql+psycopg://", 1))
        get_settings.cache_clear()
        get_engine.cache_clear()
        get_sessionmaker.cache_clear()

        alembic.config.main(argv=["upgrade", "head"])

        yield


@pytest.fixture
def database(migrated_database: None, database_dsn: str) -> None:
    with psycopg.connect(database_dsn, autocommit=True) as connection:
        tables = connection.execute(
            "SELECT tablename FROM pg_tables WHERE schemaname = 'public' AND tablename <> 'alembic_version'"
        ).fetchall()

        if tables:
            connection.execute(
                sql.SQL("TRUNCATE {} RESTART IDENTITY CASCADE").format(
                    sql.SQL(", ").join(sql.Identifier(table) for (table,) in tables)
                )
            )
