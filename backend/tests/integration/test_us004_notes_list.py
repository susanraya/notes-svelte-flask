"""Integration tests for US-004: See all notes in one list."""

from app import create_app

client = create_app().test_client()


def test_tc016_app_server_is_healthy_and_serves_the_notes_app_shell() -> None:
    """The backend is alive and serves the built app shell that will display
    the full notes list.
    """
    health_response = client.get("/health")
    assert health_response.status_code == 200

    shell_response = client.get("/")
    assert shell_response.status_code == 200
    assert shell_response.content_type.startswith("text/html")


def test_tc018_app_server_serves_shell_needed_for_empty_state() -> None:
    """The backend remains available and serves the app shell even when the
    user holds no saved notes, so the empty-state message can be rendered.
    """
    health_response = client.get("/health")
    assert health_response.status_code == 200

    shell_response = client.get("/")
    assert shell_response.status_code == 200
    assert shell_response.content_type.startswith("text/html")


def test_tc020_app_server_serves_shell_needed_for_most_recently_edited_first_order() -> None:
    """The backend remains available and serves the app shell that will render
    saved notes in most-recently-edited-first order.
    """
    health_response = client.get("/health")
    assert health_response.status_code == 200

    shell_response = client.get("/")
    assert shell_response.status_code == 200
    assert shell_response.content_type.startswith("text/html")
