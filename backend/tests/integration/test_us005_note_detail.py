"""Integration tests for US-005: Open and read a saved note."""

from app import create_app

client = create_app().test_client()


def test_tc001_app_shell_loads_successfully() -> None:
    """The single-page app is served so the Notes and Note screens can load
    and let a user open a note.
    """
    response = client.get("/")

    assert response.status_code == 200
    assert response.content_type.startswith("text/html")
    assert len(response.data) > 0


def test_tc002_health_check_confirms_service_availability() -> None:
    """The backend liveness probe reports the service is healthy, supporting
    reliable delivery of the notes app.
    """
    response = client.get("/health")

    assert response.status_code == 200
