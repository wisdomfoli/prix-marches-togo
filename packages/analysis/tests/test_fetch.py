import pytest

from prix_marches import fetch


def fake_api(monkeypatch, rows, found=None):
    """Remplace l'API par une liste de lignes, servie deux par deux."""

    def call(action, offset=0, **params):
        return {"found": found or len(rows), "data": rows[offset : offset + 2]}

    monkeypatch.setattr(fetch, "call", call)


def row(market, date="2026-10-01"):
    return {"mkt_name": market, "price_date": date, "maize": "", "c_maize": "105.44"}


def test_download_reads_every_page(monkeypatch):
    fake_api(monkeypatch, [row("A"), row("B"), row("C")])
    assert fetch.download()["mkt_name"].tolist() == ["A", "B", "C"]


def test_download_refuses_missing_or_repeated_rows(monkeypatch):
    fake_api(monkeypatch, [row("A")], found=5)
    with pytest.raises(ValueError, match="1 lignes sur 5"):
        fetch.download()
    fake_api(monkeypatch, [row("A"), row("A")])
    with pytest.raises(ValueError, match="deux fois"):
        fetch.download()


def test_latest_version(monkeypatch):
    info = {"result": {"metadata": {"description": "Prices (data file version date: 2026-12-14)"}}}
    monkeypatch.setattr(fetch, "call", lambda action: info)
    assert fetch.latest_version() == "2026-12-14"
