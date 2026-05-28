
// =========================
// 🎬 PRENOTA
// =========================

async function prenota() {

    const nome = document.getElementById("nome").value;
    const posti = document.getElementById("posti").value;

    if (!nome || !posti) {
        alert("Inserisci dati");
        return;
    }

    // POST (salva UNA volta)
    const resPost = await fetch("/prenota", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: `nome=${nome}&posti=${posti}`
    });

    const dataPost = await resPost.json();

    // GET (solo conferma)
    const resGet = await fetch(`/prenota?nome=${nome}&posti=${posti}`);
    const dataGet = await resGet.json();

    document.getElementById("out").innerText =
        dataPost.messaggio + " ✔ " + dataGet.messaggio;
}


// =========================
// 🎬 LISTA
// =========================

async function lista() {

    await fetch("/lista", { method: "POST" });

    const res = await fetch("/lista");
    const data = await res.json();

    let text = "";

    data.forEach(p => {
        text += p.nome + " - " + p.posti + " posti\n";
    });

    document.getElementById("out").innerText = text;
}


// =========================
// 🎬 TOTALE POSTI
// =========================

async function totale() {

    await fetch("/totale", { method: "POST" });

    const res = await fetch("/totale");
    const data = await res.json();

    document.getElementById("out").innerText =
        "Totale posti prenotati: " + data.totale;
}


// =========================
// 🎬 PRENOTAZIONI GRANDI
// =========================

async function grandi() {

    await fetch("/grandi", { method: "POST" });

    const res = await fetch("/grandi");
    const data = await res.json();

    let text = "";

    data.forEach(p => {
        text += p.nome + " - " + p.posti + " posti\n";
    });

    document.getElementById("out").innerText = text;
}