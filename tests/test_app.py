from app import app

def test_homepage():
    response = app.test_client().get("/")

    assert response.status_code == 200

def test_page_not_found():
     response = app.test_client().get("/does-not-exist")

     assert response.status_code == 404