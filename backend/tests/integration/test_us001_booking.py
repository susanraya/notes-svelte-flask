"""Integration tests for US-001: Write a new note."""

from app import create_app

client = create_app().test_client()


def test_tc023_app_shell_and_health_endpoint_are_reachable() -> None:
    """The static app shell and health endpoint respond so a user can load the
    app and create a note, since note saving itself happens on the device with
    no dedicated backend endpoint.
    """
    health_response = client.get("/health")
    assert health_response.status_code == 200

    shell_response = client.get("/")
    assert shell_response.status_code == 200
