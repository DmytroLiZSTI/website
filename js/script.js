const przycisk = document.getElementById("przycisk");
const menu = document.getElementById("menu");
const paleta = document.getElementById("paleta");
const zdj = document.getElementById("zdj");
const nazwaPalety = document.getElementById("nazwaPalety");
const kolory = document.querySelectorAll(".kolor");
const formularz = document.getElementById("formularz");
const imie = document.getElementById("imie");
const wiadomosc = document.getElementById("wiadomosc");
const komunikat = document.getElementById("komunikat");

przycisk.addEventListener("click", () => {
    const menuOtwarte = menu.classList.toggle("otwarte");
    przycisk.textContent = menuOtwarte ? "zamknij" : "menu";
});

const menuLinks = menu.querySelectorAll("a");

menuLinks.forEach((link) => {
    link.addEventListener("click", () => {
        menu.classList.remove("otwarte");
        przycisk.textContent = "menu";
    });
});

function zmienKolor(event) {
    const przyciskKoloru = event.currentTarget;
    const { nazwa, kolor, zdj: noweZdjecie } = przyciskKoloru.dataset;

    paleta.style.backgroundColor = kolor;
    zdj.src = noweZdjecie;
    zdj.alt = `Bukiet w palecie: ${nazwa}`;
    nazwaPalety.textContent = nazwa;

    kolory.forEach((element) => {
        element.classList.remove("wybrany");
    });
    przyciskKoloru.classList.add("wybrany");
}

kolory.forEach((kolor) => {
    kolor.addEventListener("click", zmienKolor);
});

formularz.addEventListener("submit", (event) => {
    event.preventDefault();

    const imieWartosc = imie.value.trim();
    const wiadomoscWartosc = wiadomosc.value.trim();

    if (!imieWartosc) {
        komunikat.textContent = "Podaj swoje imię.";
        return;
    }

    if (wiadomoscWartosc.length < 5) {
        komunikat.textContent = "Napisz kilka słów o bukiecie.";
        return;
    }

    komunikat.textContent = `Dziękujemy, ${imieWartosc}! Odpiszemy najszybciej jak się da.`;
    formularz.reset();
});