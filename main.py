from fastapi import FastAPI, Form
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

app = FastAPI()

app.mount("/static", StaticFiles(directory="static"), name="static")

# lista prenotazioni
prenotazioni = []


@app.get("/")
def home():
    return FileResponse("static/index.html")


# =========================
# 🎬 PRENOTA BIGLIETTO
# =========================

@app.get("/prenota")
def prenota_get(nome: str, posti: int):
    return {"messaggio": "GET ricevuto"}


@app.post("/prenota")
def prenota_post(nome: str = Form(...), posti: int = Form(...)):

    prenotazioni.append({
        "nome": nome,
        "posti": posti
    })

    return {"messaggio": "prenotazione effettuata"}


# =========================
# 🎬 LISTA PRENOTAZIONI
# =========================

@app.get("/lista")
def lista_get():
    return prenotazioni


@app.post("/lista")
def lista_post():
    return prenotazioni


# =========================
# 🎬 POSTI TOTALI PRENOTATI
# =========================

@app.get("/totale")
def totale_get():

    totale = 0

    for p in prenotazioni:
        totale += p["posti"]

    return {"totale": totale}


@app.post("/totale")
def totale_post():

    totale = 0

    for p in prenotazioni:
        totale += p["posti"]

    return {"totale": totale}


# =========================
# 🎬 PRENOTAZIONI GRANDI (>3 posti)
# =========================

@app.get("/grandi")
def grandi_get():

    return [p for p in prenotazioni if p["posti"] > 3]


@app.post("/grandi")
def grandi_post():

    return [p for p in prenotazioni if p["posti"] > 3]