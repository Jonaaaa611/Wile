from fastapi import FastAPI

app = FastAPI(title="Wile API")


@app.get("/salud")
def salud():
    return {"estado": "ok"}