// PELIPROJEKTIN JAVASCRIPT TIEDOSTO

// ITEMS
const items = [
    {nimi: "Banaani",       tyyppi: "Bio",      kuva: "banaani.png"},
    {nimi: "Omena",         tyyppi: "Bio",      kuva: "omenankota.png"},
    {nimi: "Tolkki",        tyyppi: "Metalli",  kuva: "tolkki.png"},
    {nimi: "Metallipurkki", tyyppi: "Metalli",  kuva: "metallipurkki.png"},
    {nimi: "Pahvilaatikko", tyyppi: "Kartonki", kuva: "pahvilaatikko.png"},
    {nimi: "Lasipullo",     tyyppi: "Lasi",     kuva: "lasipullo.png"},
    {nimi: "Muovipussi",    tyyppi: "Muovi",    kuva: "muovipussi.png"},
    {nimi: "Muovipullo",    tyyppi: "Muovi",    kuva: "muovipullo.png"}
];

// omenankota.png TÄÄ ON BIO --
// metallipurkki.png TÄÄ ON METALLI --
// muovipullo.png TÄÄ ON MUOVI --

// PELI YLEISII JUTTUTUI..
let tila = "menu";          // MIKÄ TILANNE PELISSÄ ON MENOSSA
let currentItem = null;     // "objekti" MITÄ LIIKUTELLAAN PELISSÄ
let lastTime = 0;           // AIKA PÄIVITETTY VIIMEKS
let score = 0;              // PISTEET
const keys = { left: false, right: false }; // NÄPPÄIMET VASEN JA OIKEE

function StartGame()
{
    document.getElementById("logo").hidden = true; // PISTETÄÄ LOGO PIILOO
    document.getElementById("startBtn").hidden = true; // PISTETÄÄ ALOTUSNAPPI PIILOO
    document.getElementById("resumeBtn").hidden = true; // PISTETÄÄ RESUME PIILOO
    document.getElementById("quitBtn").hidden = true; // PISTETÄÄ QUIT PIILOO
    document.getElementById("restartBtn").hidden = true; // PISTETÄÄ RESTART PIILOO
    document.getElementById("menuBtn").hidden = true; // PISTETÄÄ MENU PIILOO
    document.getElementById("bins").hidden = false; // ROSKIKSET NÄKYVII
    document.getElementById("score").hidden = false // PISTETÄÄ LOGO PIILOO
    document.getElementById("pauseBtn").hidden = false; // PISTETÄÄ PAUSE PÄÄLLE
    tila = "playing"; // PISTETÄÄ PELI TILA PÄÄLLE

    SpawnItem();
    PlayMusic();

    lastTime = performance.now();
    requestAnimationFrame(GameLoop);
}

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

function PiirräItem()
{
    currentItem.objekti.style.left = currentItem.x + "px";
    currentItem.objekti.style.top = currentItem.y + "px";
}

function AddScore()
{
    score++;
    document.getElementById("score").textContent = score;
    PlaySound(aaniScore);
}

function GameLoop(aika) // PELI LOOPPI
{
    if (tila !== "playing") return; // JOS EI PELAA NII PALAA

    const time = (aika - lastTime) / 1000;
    lastTime = aika;

    const field = document.getElementById("playfield");

    const nopeus = 150 + score * 5;          // LASKEE PUTOAMISNOPEUDEN
    const sivuNopeus = nopeus * 3;           // LASKEE SIVUTTAISNOPEUDEN

    if (keys.left) currentItem.x -= sivuNopeus * time;    // LIIKUTTAA VASEMALLE
    if (keys.right) currentItem.x += sivuNopeus * time;   // LIIKUTTAA OIKEALLE
    currentItem.x = Math.max(0, Math.min(field.clientWidth - currentItem.objekti.clientWidth, currentItem.x));

    currentItem.y += nopeus * time;          // LIIKUTTAA ALASPÄIN

    PiirräItem();

    const lattia = document.getElementById("bins").getBoundingClientRect().top - field.getBoundingClientRect().top;

    if (currentItem.y + currentItem.objekti.offsetHeight >= lattia)
    {
        TarkistaLajittelu();
    }

    requestAnimationFrame(GameLoop); // ALOITTAA FUNKTION UUDELLEEN
}

function TarkistaLajittelu()
{
    // ESINEEN SIJAINTI
    const itemRect = currentItem.objekti.getBoundingClientRect();
    // LASKETAAN KESKIKOHT
    const keski = itemRect.left + itemRect.width / 2;
    // KÄYDÄÄN LÄPI ROSKIKSET
    for (const bin of document.querySelectorAll(".bin"))
    {
        // ROSKIKSEN SIJAINTI
        const roskis = bin.getBoundingClientRect();
        const osuuAstiaan = keski >= roskis.left && keski <= roskis.right;
        // LISÄÄ SCORE JOS OSUU
        if (osuuAstiaan && bin.dataset.tyyppi === currentItem.tyyppi)
        {
            AddScore();
        }
    }
    currentItem.objekti.remove(); // POSIT VANHA ESINE
    SpawnItem(); // LUODAAN UUS
}

// ========== NÄPPÄIN TOIMINNOT ============
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft")  keys.left = true;
    if (e.key === "ArrowRight") keys.right = true;
});
document.addEventListener("keyup", (e) => {
    if (e.key === "ArrowLeft")  keys.left = false;
    if (e.key === "ArrowRight") keys.right = false;
});

// ==================== ÄÄNI JUTTUJA =====================
const aaniClick = new Audio("assets/sounds/click.mp3");
const aaniScore = new Audio("assets/sounds/score.mp3");
const aaniEnd  = new Audio("assets/sounds/loppu.mp3");
// MUSA
const musiikki = new Audio("assets/sounds/musiikki.mp3");
function PlaySound(aani) 
{
  aani.currentTime = 0;
  aani.play();
}

function PlayMusic()
{
    musiikki.loop = true;
    musiikki.volume = 0.3;
    musiikki.play();
}

function StopMusic()
{
    //musiikki.loop = false;
    //musiikki.volume = 0.3;
    musiikki.stop();
}

// ==================== BUTTONS =====================
document.getElementById("startBtn").addEventListener("click", StartGame);
document.getElementById("pauseBtn").addEventListener("click", PauseGame);
document.getElementById("resumeBtn").addEventListener("click", ResumeGame);
document.getElementById("quitBtn").addEventListener("click", QuitGame);
document.getElementById("restartBtn").addEventListener("click", StartGame);
document.getElementById("menuBtn").addEventListener("click", ToMenu);

// TÄÄAVAA SCRRENIN JA SULKEE MUUT
function ShowScreen(nimi)
{
    for (const s of document.querySelectorAll(".screen")) {
        s.hidden = true;
    }
    document.getElementById(nimi).hidden = false;
}
//ShowScreen("menu");   // päävalikko
//ShowScreen("game");   // peli
//ShowScreen("pause");  // tauko
//ShowScreen("over");   // loppu

function UpdateHud()
{
    document.getElementById("score").textContent = score;
    document.getElementById("lives").textContent = lives;
}

function PauseGame()
{
    if (tila !== "playing") return;
    tila = "paused";
    //musiikki.pause();
    //document.getElementById("pauseScore").textContent = score;
    document.getElementById("resumeBtn").hidden = false; // PISTETÄÄ RESUME PÄÄLLE
    document.getElementById("pauseBtn").hidden = true; // PISTETÄÄ PAUSE PIILOO
    document.getElementById("menuBtn").hidden = false; // PISTETÄÄ MENU PÄÄLLE
    ShowScreen("pause");
}

function ResumeGame()
{
    //ShowScreen("game");
    tila = "playing";
    lastTime = performance.now();
    requestAnimationFrame(GameLoop);
    musiikki.play();
    document.getElementById("resumeBtn").hidden = true; // PISTETÄÄ RESUME PIILOO
    document.getElementById("pauseBtn").hidden = false; // PISTETÄÄ PAUSE PÄÄLLE
    document.getElementById("menuBtn").hidden = true; // PISTETÄÄ MENU PIILOO
}

function QuitGame()
{
    EndGame();
    tila = "over";
}

function EndGame()
{
    tila = "over";
    StopMusic();
    PlaySound(aaniEnd);
    if (currentItem) { currentItem.objekti.remove(); currentItem = null; }
    document.getElementById("finalScore").textContent = score;
    //ShowScreen("over");
}

function ToMenu()
{
    document.getElementById("logo").hidden = false; // PISTETÄÄ LOGO PIILOO
    document.getElementById("startBtn").hidden = false; // PISTETÄÄ ALOTUSNAPPI PIILOO
    document.getElementById("bins").hidden = false;
    document.getElementById("resumeBtn").hidden = true; // PISTETÄÄ RESUME PIILOO
    document.getElementById("menuBtn").hidden = true; // PISTETÄÄ MENU PIILOO
    currentItem.objekti.remove(); // POSIT VANHA ESINE
    //ShowScreen("menu");
    tila = "menu";
}