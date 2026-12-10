// PELIPROJEKTIN JAVASCRIPT TIEDOSTO

// ITEMS
const items = [
    {nimi: "Banaani",       tyyppi: "Bio",      kuva: "banaani.png"},
    {nimi: "Kalanruoto",    tyyppi: "Bio",      kuva: "kalanruoto.png"},
    {nimi: "Omena",         tyyppi: "Bio",      kuva: "omenankota.png"},
    {nimi: "Vesimeloni",    tyyppi: "Bio",      kuva: "vesimeloni.png"},
    {nimi: "Syotyomena",    tyyppi: "Bio",      kuva: "syotyomena.png"},
    {nimi: "Pizza",         tyyppi: "Bio",      kuva: "pizza.png"},
    {nimi: "Tolkki",        tyyppi: "Metalli",  kuva: "tolkki.png"},
    {nimi: "Korkki",        tyyppi: "Metalli",  kuva: "pullonkorkki.png"},
    {nimi: "Metallipurkki", tyyppi: "Metalli",  kuva: "metallipurkki.png"},
    {nimi: "Ruuvi",         tyyppi: "Metalli",  kuva: "ruuvi.png"},
    {nimi: "Klemmari",      tyyppi: "Metalli",  kuva: "klemmari.png"},
    {nimi: "Lappari",       tyyppi: "Metalli",  kuva: "lappari.png"},
    {nimi: "Pahvilaatikko", tyyppi: "Kartonki", kuva: "pahvilaatikko.png"},
    {nimi: "Kananmunakenno",tyyppi: "Kartonki", kuva: "kananmunakenno.png"},
    {nimi: "Paperipussi",   tyyppi: "Kartonki", kuva: "paperipussi.png"},
    {nimi: "Muropaketti",   tyyppi: "Kartonki", kuva: "muropaketti.png"},
    {nimi: "Appelsiinimehu",tyyppi: "Kartonki", kuva: "appelsiinimehu.png"},
    {nimi: "Pizzalaatikko", tyyppi: "Kartonki", kuva: "pizzalaatikko.png"},
    {nimi: "Lasipullo",     tyyppi: "Lasi",     kuva: "lasipullo.png"},
    {nimi: "Lasipullo2",    tyyppi: "Lasi",     kuva: "lasipullo2.png"},
    {nimi: "Lasipullo3",    tyyppi: "Lasi",     kuva: "lasipullo3.png"},
    {nimi: "Lasikulho",     tyyppi: "Lasi",     kuva: "lasikulho.png"},
    {nimi: "Rikkinainen",   tyyppi: "Lasi",     kuva: "rikkinainenlasi.png"},
    {nimi: "Mittalasi",     tyyppi: "Lasi",     kuva: "mittalasi.png"},
    {nimi: "Muovipussi",    tyyppi: "Muovi",    kuva: "muovipussi.png"},
    {nimi: "Muovipullo",    tyyppi: "Muovi",    kuva: "muovipullo.png"},
    {nimi: "Jugurttipurkki",tyyppi: "Muovi",    kuva: "jugurttipurkki.png"},
    {nimi: "Sipsipussi",    tyyppi: "Muovi",    kuva: "sipsipussi.png"},
    {nimi: "Shampoopullo",  tyyppi: "Muovi",    kuva: "shampoopullo.png"},
    {nimi: "Pilli",         tyyppi: "Muovi",    kuva: "pilli.png"}
];

// PELI YLEISII JUTTUTUI..
let tila = "menu";          // MIKÄ TILANNE PELISSÄ ON MENOSSA
let currentItem = null;     // "objekti" MITÄ LIIKUTELLAAN PELISSÄ
let lastTime = 0;           // AIKA PÄIVITETTY VIIMEKS
let score = 0;              // PISTEET
let lives = 3;             // ElÄMÄT
const keys = { left: false, right: false, down: false }; // NÄPPÄIMET VASEN JA OIKEE

// SANKARI LIIKKUMIS JUTTUI
let sankariPaalla = false; // JOS TÄÄ TRUE NIIN SANKARI MODE PÄÄLLÄ
const sankari = { el: null, x: 0, y: 0, w: 64, h: 80, vx: 0, vy: 0, onGround: false };
const keysMove = { left: false, right: false, jump: false };

function StartGame()
{
    if (currentItem !== null) currentItem.objekti.remove(); // POSIT VANHA ESINE JOS SE ON OLEMASSA 

    document.getElementById("sankariMenuBtn").hidden = true; // JÄTEJAHTI BUTTONI PÄÄLLE KUN MENEE MENUU
    document.getElementById("christmasBtn").hidden = true;
    document.getElementById("tekstilogo").hidden = true; // LOGO PIILOO
    document.getElementById("restartBtn").hidden = true; // RESTART PIILOO
    document.getElementById("resumeBtn").hidden = true; // RESUME PIILOO
    document.getElementById("startBtn").hidden = true; // ALOTUSNAPPI PIILOO
    document.getElementById("pauseBtn").hidden = false; // PAUSE PÄÄLLE
    document.getElementById("menuBtn").hidden = true; // MENU PIILOO
    document.getElementById("quitBtn").hidden = true; // QUIT PIILOO
    document.getElementById("score").hidden = false // LOGO PIILOO
    document.getElementById("bins").hidden = false; // RODET NÄKYVII
    document.getElementById("logo").hidden = true; // LOGO PIILOO
    

    document.getElementById("hud").hidden = false; // HUD PÄÄLLE
    document.getElementById("gameOver").hidden = true;  // GAME OVER PIILOO
    document.getElementById("pauseMenu").hidden = true; // LOGO PIILOO
    
    tila = "playing"; // PISTETÄÄ PELI TILA PÄÄLLE
    score = 0; // PISTEET NOLLAAN
    lives = 3;
    NollaaPutki(); // NOLLATAA STREAKKI
    UpdateHud(); // UPDATEE HUDII
    if (!sankariPaalla) SpawnItem(); // JOS NORMI MODI NII SPAWNAA ROSKA
    if (sankariPaalla) AlustaSankari(); // JOS EI NORMI MODI NII ALUSTA CHARACTERI
    PlayMusic();
    UpdateHealth();

    lastTime = performance.now();
    requestAnimationFrame(GameLoop);

    PlaySound(aaniClick); // CLICK ÄÄNI
}

// ========== PILVET ============
function SpawnPilvi()
{
    const field = document.getElementById("playfield");
    const taivas = document.getElementById("taivas"); 

    const pilvi = document.createElement("img");
    pilvi.src = "assets/images/pilvi.png";
    pilvi.className = "pilvi";

    const koko = 0.8 + Math.random() * 0.7; // LAITETAA RANDOM KOKO PILVELLE
    pilvi.style.width = (120 * koko) + "px";
    pilvi.style.top = Math.random() * (field.clientHeight * 0.4) + "px"; // LAITETAN RANDOMILLA Y ARVO
    pilvi.style.animationDuration = (15 + Math.random() * 15) + "s"; // LAITETAAN RANDOMI ANIMAATIO KESTO
    taivas.appendChild(pilvi); 

    pilvi.addEventListener("animationend", () => pilvi.remove());
}

setInterval(SpawnPilvi, 4000);   // UUSI PILVI 4 SEKUNNIN VÄLEIN

// ========== POPUPIT ============
function NaytaPopup(kuva, kesto = 1.5)
{
    document.querySelectorAll(".popup").forEach(p => p.remove());

    const popup = document.createElement("img");
    popup.src = "assets/images/" + kuva;
    popup.className = "popup";
    popup.style.animationDuration = kesto + "s";
    document.body.appendChild(popup);

    popup.addEventListener("animationend", () => popup.remove());
}

// ========== PUTKI ============
let oikeinPutki = 0;
let ensimmainenOikein = true;
const PUTKI_RAJAT = [5, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

function OikeaVastaus()
{
    oikeinPutki++;
    //if (!sankariPaalla) PlaySound(aaniScore); // SCORE ÄÄNI

    if (ensimmainenOikein) 
    {
        ensimmainenOikein = false;
        NaytaPopup("ensimmainen_oikein.png"); // NÄYTÄ POP UP
    } 
    else if (PUTKI_RAJAT.includes(oikeinPutki)) {
        NaytaPopup("putki_" + oikeinPutki + ".png", oikeinPutki >= 50 ? 2.5 : 1.5);
    }
}

function VaaraVastaus()
{
    oikeinPutki = 0;   // VÄÄRÄ VASTAUS NOLLAAN PUTKEN
}

// NOLLAA STRRIIKKI
function NollaaPutki()
{
    oikeinPutki = 0;
    ensimmainenOikein = true;
}

// TÄÄ SPAWNAA ROSKII
function SpawnItem()
{
    const index = Math.floor(Math.random() * items.length);
    const item = items[index];

    const objekti = document.createElement("img"); // TEHDÄÄN UUS KUVA
    objekti.className = "item";
    objekti.src = "assets/images/" + item.kuva;
    objekti.textContent = item.nimi;

    const field = document.getElementById("playfield");
    field.appendChild(objekti); // LISÄTTÄN UUS OBJEKTI PELIKENTÄLLE

    currentItem = { objekti: objekti, x: Math.random() * (field.clientWidth - objekti.offsetWidth), y: 0, tyyppi: item.tyyppi};

    PiirräItem();
}

// PIIRRÄ ROSKA ITEM
function PiirräItem()
{
    currentItem.objekti.style.left = currentItem.x + "px";
    currentItem.objekti.style.top = currentItem.y + "px";
}

// LISÄTÄÄ SCOREE
function AddScore()
{
    score++;
    document.getElementById("score").textContent = score;
    if (!sankariPaalla) PlaySound(aaniScore);
    OikeaVastaus(); 
}

 // VÄHENNETÄÄ HELTTEI
function ReduceLives()
{
    lives--;
    UpdateHealth();
    //document.getElementById("score").textContent = score;
    PlaySound(aaniWrong);
    VaaraVastaus(); 
}

// UPDATETAA HELTTI UI
function UpdateHealth()
{
    document.getElementById("health1").hidden = lives < 1;
    document.getElementById("health2").hidden = lives < 2;
    document.getElementById("health3").hidden = lives < 3;
}

function GameLoop(aika) // PELI LOOPPI
{
    if (tila !== "playing") return; // JOS EI PELAA NII PALAA

    const time = (aika - lastTime) / 1000;
    lastTime = aika;

    const field = document.getElementById("playfield");

    if (sankariPaalla) // JOS JÄTEJAHTI MODE NIIN PÄIVITETÄÄ SITÄ !!!
    {
        PaivitaSankari(Math.min(time, 0.033));
        PaivitaSankariItemit(Math.min(time, 0.033));
        requestAnimationFrame(GameLoop);
        return; // EI TÄSTÄ PIDEMMÄLLE LOOPPI PÄIVTTÄMISTÄ
    }

    const nopeus = 150 + score * 5;          // LASKEE PUTOAMISNOPEUDEN
    const sivuNopeus = nopeus * 3;           // LASKEE SIVUTTAISNOPEUDEN

    if (keys.left) currentItem.x -= sivuNopeus * time;    // LIIKUTTAA VASEMALLE
    if (keys.right) currentItem.x += sivuNopeus * time;   // LIIKUTTAA OIKEALLE
    if (keys.down) currentItem.y += sivuNopeus * time;   // LIIKUTTAA OIKEALLE
    
    currentItem.y += nopeus * time;          // LIIKUTTAA ALASPÄIN
    currentItem.x = Math.max(0, Math.min(field.clientWidth - currentItem.objekti.clientWidth, currentItem.x));

    PiirräItem();

    const lattia = document.getElementById("bins").getBoundingClientRect().top - field.getBoundingClientRect().top;

    if (currentItem.y + currentItem.objekti.offsetHeight >= lattia)
    {
        TarkistaLajittelu(); // KATOTAAN OSUUKO
    }

    requestAnimationFrame(GameLoop); // ALOITTAA FUNKTION UUDELLEEN
}

function TarkistaLajittelu()
{
    const itemRect = currentItem.objekti.getBoundingClientRect();
    const keski = itemRect.left + itemRect.width / 2;
    let oikein = false;
    let osumaBin = null;                      // MIHIN ROSKIKSEEN ESINE OSUI

    for (const bin of document.querySelectorAll(".bin"))
    {
        const roskis = bin.getBoundingClientRect();
        const osuuAstiaan = keski >= roskis.left && keski <= roskis.right;

        if (osuuAstiaan)
        {
            osumaBin = bin;
            if (bin.dataset.tyyppi === currentItem.tyyppi) oikein = true;
        }
    }

    if (osumaBin) NaytaPalaute(osumaBin, oikein);   // POMPPU TAI TÄRINÄ

    if (oikein) AddScore(); // LISÄTÄÄ SCOREE JOS OIKEIN
    else ReduceLives(); // JOS EI OIKEIN NIIN

    currentItem.objekti.remove(); // POISTETA VANHA ITEM
    currentItem = null;

    if (lives <= 0)
    {
        EndGame(); // LOPETETAAN PELI JOS EI OO ELÄMII JÄLEL
        return;
    }

    SpawnItem(); // SPAWNATAA UUS ITEM
}

function NaytaPalaute(bin, oikein) // KATSOTAAN MENEEKÖ OIKEIN VAI VÄÄRI
{
    const luokka = oikein ? "oikein" : "vaarin";
    bin.classList.remove("oikein", "vaarin");
    void bin.offsetWidth;
    bin.classList.add(luokka);
    bin.addEventListener("animationend", () => bin.classList.remove(luokka), { once: true });
}

// ========== NÄPPÄIN TOIMINNOT ============
document.addEventListener("keydown", (e) => {
    const key = e.key.toLowerCase();
    if (key === "arrowleft" || key === "a") keys.left = true;
    if (key === "arrowright" || key === "d") keys.right = true;
    if (key === "arrowdown" || key === "s") keys.down = true;
    if (key === "arrowdown") e.preventDefault(); // ETTEI SIVU SCROLLAA
});
document.addEventListener("keyup", (e) => {
    const key = e.key.toLowerCase();
    if (key === "arrowleft" ||  key === "a") keys.left = false;
    if (key === "arrowright" || key === "d") keys.right = false;
    if (key === "arrowdown" || key === "s") keys.down = false;
});

// ==================== ÄÄNI JUTTUJA =====================
const aaniClick = new Audio("assets/sounds/clickSound.wav");
const aaniScore = new Audio("assets/sounds/pointSound.wav");
const aaniEnd  = new Audio("assets/sounds/loppu.wav");
const aaniWrong = new Audio("assets/sounds/osuma.wav");
// MUSA
const musiikki = new Audio("assets/sounds/peli_musa.wav");

function PlaySound(aani) // SOITA ÄÄNI
{
  aani.currentTime = 0;
  aani.play();
}
function PlayMusic() // MUSA PÄÄLLE 
{
    musiikki.loop = true;
    musiikki.volume = 0.3;
    musiikki.play();
}
function StopMusic() // MUSA POPIS
{
    musiikki.loop = false;
    musiikki.volume = 0.3;
    musiikki.pause();
}

// ==================== BUTTONS =====================
document.getElementById("startBtn").addEventListener("click", StartGame);
document.getElementById("pauseBtn").addEventListener("click", PauseGame);
document.getElementById("resumeBtn").addEventListener("click", ResumeGame);
document.getElementById("quitBtn").addEventListener("click", QuitGame);
document.getElementById("restartBtn").addEventListener("click", StartGame);
document.getElementById("menuBtn").addEventListener("click", ToMenu);
document.getElementById("christmasBtn").addEventListener("click", Joulu);

document.getElementById("pauseRestartBtn").addEventListener("click", StartGame); // UUS
document.getElementById("pauseMenuBtn").addEventListener("click", ToMenu); // UUS
document.getElementById("sankariMenuBtn").addEventListener("click", SankriPaalle); // UUS

// ========== MOBIILI NAPIT ============
function KytkeNappi(id, suunta)
{
    const nappi = document.getElementById(id);

    const paina = (e) => {
        e.preventDefault();
        if (sankariPaalla) keysMove[suunta] = true;
        else keys[suunta] = true;
    };
    const vapauta = () => {
        // NOLLATAAN MOLEMMAT ETTEI MIKÄÄN JÄÄ JUMIIN JOS MODE VAIHTUU KESKEN PAINALLUKSEN
        if (suunta in keys) keys[suunta] = false;
        keysMove[suunta] = false;
    };

    nappi.addEventListener("pointerdown", paina);
    nappi.addEventListener("pointerup", vapauta);
    nappi.addEventListener("pointercancel", vapauta);
    nappi.addEventListener("pointerleave", vapauta);
    nappi.addEventListener("contextmenu", (e) => e.preventDefault());
}

KytkeNappi("vasenBtn", "left");
KytkeNappi("oikeaBtn", "right");
KytkeNappi("hyppyBtn", "jump");   // VAIN JÄTEJAHTI MODES !!!

function UpdateHud() // UPDATETAA SCOREE
{
    document.getElementById("score").textContent = score;
    //document.getElementById("lives").textContent = lives; // EI OO VIEL ELÄMII 
}

function PauseGame() // PELI PAUSELLE
{
    if (tila !== "playing") return; // JOS TILA EI OO "PLAYING" NIIN RETURN

    tila = "paused";
    //musiikki.pause();
    //document.getElementById("pauseScore").textContent = score;
    document.getElementById("pauseMenu").hidden = false; // LOGO PIILOO
    if (!sankariPaalla) document.getElementById("pauseRestartBtn").hidden = false; // RESTART PÄÄLLE
    if (sankariPaalla) document.getElementById("pauseRestartBtn").hidden = true; // RESTART PÄÄLLE
    document.getElementById("resumeBtn").hidden = false; // RESUME PÄÄLLE
    document.getElementById("pauseBtn").hidden = true; // PAUSE PIILOO
    document.getElementById("pauseMenuBtn").hidden = false; // MENU PÄÄLLE

    PlaySound(aaniClick); // CLICK ÄÄNI
}

function ResumeGame() // PELI JATKUU
{
    tila = "playing";
    lastTime = performance.now();
    requestAnimationFrame(GameLoop);
    //musiikki.play();
    document.getElementById("restartBtn").hidden = true; // RESTART PIILOO
    document.getElementById("resumeBtn").hidden = true; // RESUME PIILOO
    document.getElementById("pauseBtn").hidden = false; // PAUSE PÄÄLLE
    document.getElementById("menuBtn").hidden = true; // MENU PIILOO
    document.getElementById("pauseMenu").hidden = true;
    document.getElementById("gameOver").hidden = true;

    PlaySound(aaniClick); // CLICK ÄÄNI
}

function QuitGame() // LOPETA PELI
{
    tila = "over";
    EndGame();
}

function EndGame() // LOPETA PELI OIKEASTI
{
    tila = "over";
    StopMusic();
    PlaySound(aaniEnd);

    //if (currentItem !== null) currentItem.objekti.remove(); // POSIT VANHA ESINE JOSE SE ON OLEMAASSA
   // document.getElementById("finalScore").textContent = score;

    document.getElementById("bins").hidden = true; // RODET NÄKYVII
    document.getElementById("pauseBtn").hidden = true;
    document.getElementById("menuBtn").hidden = false;
    document.getElementById("pauseMenu").hidden = true;
    document.getElementById("gameOver").hidden = false;
    document.getElementById("restartBtn").hidden = false;
    document.getElementById("pauseMenuBtn").hidden = true; // MENU PÄÄLLE
    document.getElementById("pauseRestartBtn").hidden = true; // RESTART PÄÄLLE

    if (sankariPaalla)
    {
        document.getElementById("restartBtn").hidden = true;
        if (sankari !== null) sankari.el.hidden = true; // POISTETAAN CHARACTERI NÄKYVISTÄ
        if (sankari !== null) TyhjennaSankariItemit(); // POISTETAAN ESINEET
        sankariPaalla = false; // TÄÄ LAITTAA NORMAALIKS PELIN
    }
}

function ToMenu()
{
    tila = "menu";

    if (sankariPaalla)
    {
        if (sankari !== null) sankari.el.hidden = true;
        if (sankari !== null) TyhjennaSankariItemit(); // POISTETAAN CHARACTERI NÄKYVISTÄ
        sankariPaalla = false; // TÄÄ LAITTAA NORMAALIKS PELIN
    }

    document.getElementById("hud").hidden = true; // HUD PÄÄLLE
    document.getElementById("logo").hidden = false; // LOGO PÄÄLL
    document.getElementById("bins").hidden = true; // RODET PIILOO
    document.getElementById("menuBtn").hidden = true; // MENU PIILOO
    document.getElementById("resumeBtn").hidden = true; // RESUME PIILOO
    document.getElementById("startBtn").hidden = false; // STARTTI PÄÄLLE
    document.getElementById("gameOver").hidden = true;
    document.getElementById("pauseMenu").hidden = true;
    document.getElementById("restartBtn").hidden = true; // RESTART PIILOO
    document.getElementById("tekstilogo").hidden = false; // LOGO PÄÄLLE
    document.getElementById("christmasBtn").hidden = false;
    document.getElementById("sankariMenuBtn").hidden = false; // JÄTEJAHTI BUTTONI PÄÄLLE KUN MENEE MENUU

    if (currentItem !== null) currentItem.objekti.remove(); // POSIT VANHA ESINE JOSE SE ON OLEMAASSA

    PlaySound(aaniClick); // CLICK ÄÄNI
}

const ROSKIS_KUVAT = {
    Bio:      "bio_bin",
    Metalli:  "metal_bin",
    Muovi:    "plastic_bin",
    Kartonki: "paper_bin",
    Lasi:     "glass_bin"
};

function Joulu()
{   
    document.body.classList.remove("avaruus"); // AVARUUS POIS
    document.body.classList.toggle("joulu"); // JOULU PÄÄLLE
    const joulu = document.body.classList.contains("joulu");

    document.getElementById("logo").src =
        joulu ? "assets/images/roskasankari_joululogo.png" // JOULUMODE PÄÄLLÄ
              : "assets/images/roskasankari_logo.png";    // JOULUMODE EI PÄÄLLÄ

    document.getElementById("tekstilogo").src =
        joulu ? "assets/images/roskasankari_teksti_logo_joulu.png" // JOULUMODE PÄÄLLÄ
              : "assets/images/roskasankari_teksti_logo.png"; // JOULUMODE EI PÄÄLLÄ

    PlaySound(aaniClick); // CLICK ÄÄNI
}


// ========== LUMISADE ============
const LUMIHIUTALEET = [
    "lumihiutale.png",
    "lumihiutale2.png",
    "lumihiutale3.png",
    "lumihiutale4.png",
];

const KOOT = [16, 24, 32];   // LUMIHIUTALEEN KOKO PIXELEINÄ

function LuoLumisade(maara = 60)
{
    const container = document.getElementById("lumisade");

    for (let i = 0; i < maara; i++)
    {
        const f = document.createElement("div");
        f.className = "lumihiutale";

        // RANDOM LUMIHIUTALE KUVA LISTASTA
        const kuva = LUMIHIUTALEET[Math.floor(Math.random() * LUMIHIUTALEET.length)];
        f.style.backgroundImage = "url('assets/images/" + kuva + "')";

        // RANDOM KOKO LUMIHIUTALEELLE KOOT LISTASTA
        const koko = KOOT[Math.floor(Math.random() * KOOT.length)];
        f.style.width = koko + "px";
        f.style.height = koko + "px";

        f.style.left = Math.random() * 100 + "%";
        f.style.animationDuration = (5 + Math.random() * 8) + "s";
        f.style.animationDelay = (-Math.random() * 13) + "s";
        f.style.setProperty("--drift", (Math.random() * 80 - 40) + "px");

        container.appendChild(f);
    }
}

LuoLumisade(); // LAITETAAN LUMISADE

// ========== AVARUUSMODE ===========
const ufo = document.getElementById("avaruusalus");
if (ufo) {
    ufo.addEventListener("click", () => {
        document.body.classList.remove("joulu");
        document.body.classList.add("avaruus");
    });
}

// ========== TULOKSET ============
async function TallennaTulos()
{
    const nimi = document.getElementById("nimiInput").value || "Nimetön";

    try
    {
        // ----LÄHETETÄÄN NIMI JA PISTEET FLASKILLE-----    
        const vastaus = await fetch("/api/tallenna", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            
            //----MUUTETAAN NIMI JA PISTEET JSON MUOTOON-----
            body: JSON.stringify({
                nimi: nimi,
                pisteet: score
            })
        });

        //----TARKISTETAAN ONNISTUIKO-------
        if (!vastaus.ok)
            throw new Error("Tuloksen tallennus epäonnistui");

        await NaytaTulokset();
    }
    catch (virhe)
    {
        console.error(virhe);
        alert("Tuloksen tallennus epäonnistui.");
    }
}

// TULOSTEN NÄYTTÄMINEN
async function NaytaTulokset()
{
    
    // HAETAAN LISTAA HTML SIUVLTA JA TYHJENNETÄÄN VANHA LISTA ENNEN UUSIEN TULOSTEN LISÄÄMISTÄ
    const lista = document.getElementById("tulosLista");
    lista.innerHTML = "";

    try
    {
        // HAETAAN TALLENNETUT TULOKSET FLASKISTA
        const vastaus = await fetch("/api/tulokset");

       // TARKISTETAAN ONNISTUIKO
        if (!vastaus.ok)
            throw new Error("Tulosten haku epäonnistui");

    
        const tulokset = await vastaus.json(); // MUUTETAAN JSON JAVASCRIPTIKSI

        for (const t of tulokset)   //KÄYDÄÄN TULOKSET LÄPI YKSITELLEN
        {
            const rivi = document.createElement("li");  // LUODAAN LISTAELEMENTTI YKSITTÄISTÄ TULOSTA VARTEN
        
            rivi.textContent = t.nimi + " - " + t.pisteet; // LISÄTÄÄN LISTAAN NIMI JA PISTEET

            lista.appendChild(rivi); // LISÄTÄÄN LISTA HTML SIVUN TULOSLISTAAN
        }
    }
    catch (virhe)
    {
        console.error(virhe);
        lista.textContent = "Tuloksia ei voitu ladata.";
    }
}

// -----TALLENNA BUTTON--------
document.getElementById("tallennaBtn")
    .addEventListener("click", TallennaTulos);

NaytaTulokset();

// ========== PUTOAVAT ITEMIT ==========
let sankariItems = [];
let spawnAjastin = 0;
const ITEM_KOKO = 64;

// ========== ALUSTA JÄTEJAHTI CHARACTERI ===========
function AlustaSankari()
{
    const field = document.getElementById("playfield");
    document.getElementById("bins").hidden = false; // RODET PIILOO
    //const sankariPaalla = true;

    // VARMISTA ETTÄ KENTTÄ TOIMII
    if (getComputedStyle(field).position === "static") field.style.position = "relative";

    if (!sankari.el)
    {
        sankari.el = document.createElement("img"); // LUODAAN SANKARI HAHMO
        sankari.el.src = "assets/images/roskasankari_logo.png";
        sankari.el.style.cssText = "position:absolute;z-index:50;pointer-events:none;";
        sankari.el.style.width = sankari.w + "px";
        sankari.el.style.height = sankari.h + "px";
    }
    if (!sankari.el.isConnected) field.appendChild(sankari.el);   // LISÄÄ UUDELLEEN
    sankari.el.hidden = false;

    // SPAWN ILMAAN NIIN PUTOO MAAHA
    sankari.x = field.clientWidth / 2 - sankari.w / 2;
    sankari.y = 0;
    sankari.vx = 0;
    sankari.vy = 0;
    sankari.onGround = false;

    // PIIRETTÄÄ HETI
    sankari.el.style.left = sankari.x + "px";
    sankari.el.style.top = sankari.y + "px";
}

function PaivitaSankari(time)
{
    if (!sankariPaalla) return;

    const field = document.getElementById("playfield");
    const lattia = field.clientHeight - 20;   // 20 = maan paksuus px, säädä taustakuvan mukaan

    const dir = (keysMove.right ? 1 : 0) - (keysMove.left ? 1 : 0);
    sankari.vx = dir * 380;

    if (keysMove.jump && sankari.onGround) sankari.vy = -900;

    sankari.vy += 2200 * time; // PAINOVOIMA
    sankari.x += sankari.vx * time; // SIVULLE
    sankari.y += sankari.vy * time; // SIVULLE

    if (sankari.y + sankari.h >= lattia) // MAAN OÄÄLLÄ
    {
        sankari.y = lattia - sankari.h;
        sankari.vy = 0;
        sankari.onGround = true;
    }
    else sankari.onGround = false;

    sankari.x = Math.max(0, Math.min(field.clientWidth - sankari.w, sankari.x));

    sankari.el.style.left = sankari.x + "px";
    sankari.el.style.top = sankari.y + "px";
    if (dir !== 0) sankari.el.style.transform = "scaleX(" + dir + ")";
}

function SpawnSankariItem()
{
    if (!sankariPaalla) return; // JOS EI MODE BOOL PÄÄLLÄ NIIN RETURN

    const field = document.getElementById("playfield");
    const item = items[Math.floor(Math.random() * items.length)]; // RANDOM ITEMI

    const el = document.createElement("img");
    el.className = "item";
    el.src = "assets/images/" + item.kuva;
    el.style.position = "absolute";
    el.style.width = ITEM_KOKO + "px";
    el.style.height = ITEM_KOKO + "px";
    el.style.pointerEvents = "none";
    field.appendChild(el);

    const x = Math.random() * (field.clientWidth - ITEM_KOKO); // RANDOM X SIJAINTI
    sankariItems.push({ el: el, x: x, y: -ITEM_KOKO });
}

function TyhjennaSankariItemit() // POISTETAAN ITEMS
{
    for (const it of sankariItems) it.el.remove();
    sankariItems = [];
    spawnAjastin = 0;
}

function SankriPaalle() // JÄTEJAHTI MODE PÄÄLLE
{
    sankariPaalla = true;
    document.body.classList.add("sankari");   // MOBIILINAPIT JÄTEJAHTI
    StartGame();
    document.getElementById("bins").hidden = true; // RODET NÄKYVII
    document.getElementById("sankariMenuBtn").hidden = true; // RODET NÄKYVII
}

function PaivitaSankariItemit(time)
{
    if (!sankariPaalla) return; // JOS EI MODE BOOL PÄÄLLÄ NIIN RETURN

    const field = document.getElementById("playfield");
    const lattia = field.clientHeight - 20;

    // UUS ITEM TASASIN VÄLIAJOIN
    spawnAjastin -= time;
    if (spawnAjastin <= 0) // AJASTIN 0 NIIN SPAWN
    {
        SpawnSankariItem();
        spawnAjastin = Math.max(0.6, 1.5 - score * 0.02); // SPAWN VÄLIAIKA LYHENEE PISTEIDEN MUKAA
    }

    const nopeus = 130 + score * 5; // NOPEUS SCOREN MUKAAN

    for (let i = sankariItems.length - 1; i >= 0; i--)
    {
        const it = sankariItems[i];
        it.y += nopeus * time;

        // OSUUKO CHARACTERIIN
        const osuu = it.x < sankari.x + sankari.w && it.x + ITEM_KOKO > sankari.x && it.y < sankari.y + sankari.h && it.y + ITEM_KOKO > sankari.y;

        if (osuu) // LISÄTÄÄN SCORE JA POISTETAAN ITEMI
        {
            AddScore();
            it.el.remove();
            sankariItems.splice(i, 1);
            continue;
        }

        if (it.y + ITEM_KOKO >= lattia) // EHTI MAAHAN NII VÄHENNETÄÄN ELÄMII JA POISTETA ITEM
        {
            ReduceLives();
            it.el.remove();
            sankariItems.splice(i, 1);

            if (lives <= 0) { EndGame(); return; } // JOS HELTTI 0 NII LOPETETAA PELI
            continue;
        }

        it.el.style.left = it.x + "px";
        it.el.style.top = it.y + "px";
    }
}

// NÄPPÄIMET JÄTEJAHTI MODEEN
function SankariNappain(e, arvo)
{
    if (!sankariPaalla) return; // JOS EI MODE BOOL PÄÄLLÄ NIIN RETURN

    switch (e.code)
    {
        case "ArrowLeft":
        case "KeyA":
            keysMove.left = arvo; break;
        case "ArrowRight":
        case "KeyD":
            keysMove.right = arvo; break;
        case "ArrowUp":
        case "KeyW":
        case "Space":
            keysMove.jump = arvo;
            e.preventDefault();   // ETTEI VÄLILYÖNTI SCORLLAA NETTISUVUU
            break;
    }
}
document.addEventListener("keydown", (e) => SankariNappain(e, true));
document.addEventListener("keyup", (e) => SankariNappain(e, false));