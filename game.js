// ================== USTAWIENIA GRY ==================
const KASA_START = 1500;      // tyle pieniędzy ma każdy gracz na początku
const PREMIA_START = 200;     // nagroda za przejście przez pole Start (lub stanięcie na nim)
const TURY_W_ARESZCIE = 3;    // po tylu turach spędzonych w areszcie gracz wychodzi za darmo
const POLE_ARESZTU = 10;      // numer pola "Zamek Lubelski"
const ODKUP_BANKU = 0.5;      // bank odkupuje pole lub atrakcję (gdy gracz ma dług) za tę część ceny zakupu

// Czynsze (czynsz miast jest w data.js, w polu "czynsz")
const CZYNSZ_DWORZEC = [25, 50, 100, 200];   // za 1, 2, 3 i 4 dworce jednego właściciela
const MNOZNIK_ZAKLADU = { 1: 4, 2: 10 };     // czynsz zakładu = suma oczek z rzutu × (4 przy jednym, 10 przy dwóch)
const TYPY_DO_KUPIENIA = ['miasto', 'dworzec', 'zaklad'];

// Rozbudowa pól: atrakcje zamiast domków. Atrakcje można budować tylko w miastach i tylko na pełnej grupie kolorów,
// po jednej na pole (równomiernie). Poziom 1-4 = atrakcje, poziom 5 = wielka atrakcja (jak hotel).
const MAX_POZIOM = 5;
// koszt jednej atrakcji zależy od grupy kolorów (grupy z data.js)
const KOSZT_ATRAKCJI = {
    brazowa: 50, jasnoniebieska: 50,
    rozowa: 100, pomaranczowa: 100,
    czerwona: 150, zolta: 150,
    zielona: 200, granatowa: 200
};
// Czynsz pola z 1, 2, 3 i 4 atrakcjami oraz z wielką atrakcją (poziom 5). Klucz = numer pola z data.js.
// Wartości z klasycznego Monopoly; możesz je zmieniać, żeby gra była łatwiejsza albo trudniejsza.
const CZYNSZE_ATRAKCJE = {
    1:  [10, 30, 90, 160, 250],          // Lubartów
    3:  [20, 60, 180, 320, 450],         // Parczew
    6:  [30, 90, 270, 400, 550],         // Biłgoraj
    8:  [30, 90, 270, 400, 550],         // Krasnystaw
    9:  [40, 100, 300, 450, 600],        // Radzyń Podlaski
    11: [50, 150, 450, 625, 750],        // Łuków
    13: [50, 150, 450, 625, 750],        // Włodawa
    14: [60, 180, 500, 700, 900],        // Hrubieszów
    16: [70, 200, 550, 750, 950],        // Biała Podlaska
    18: [70, 200, 550, 750, 950],        // Świdnik
    19: [80, 220, 600, 800, 1000],       // Łęczna
    21: [90, 250, 700, 875, 1050],       // Chełm
    23: [90, 250, 700, 875, 1050],       // Puławy
    24: [100, 300, 750, 925, 1100],      // Nałęczów
    26: [110, 330, 800, 975, 1150],      // Szczebrzeszyn
    27: [110, 330, 800, 975, 1150],      // Kozłówka
    29: [120, 360, 850, 1025, 1200],     // Janowiec
    31: [130, 390, 900, 1100, 1275],     // Zwierzyniec
    32: [130, 390, 900, 1100, 1275],     // Lublin – Zamek
    34: [150, 450, 1000, 1200, 1400],    // Lublin – Stare Miasto
    37: [175, 500, 1100, 1300, 1500],    // Kazimierz Dolny
    39: [200, 600, 1400, 1700, 2000]     // Zamość
};

// Stosy kart: klucz = typ pola (szansa = "Ciekawostka"), x/y = środek stosu w % środka planszy.
const TALIE = {
    wydarzenie: { nazwa: 'Wydarzenie',  ikona: '🎪', kolor: '#fb923c', x: '18%', y: '21%' },
    szansa:     { nazwa: 'Ciekawostka', ikona: '❓', kolor: '#7dd3fc', x: '82%', y: '79%' }
};
const OBROT_TALII = 42;       // przechylenie stosów w stopniach
const KOLOR_DOBRZE = '#22c55e';   // karta po dobrej odpowiedzi
const KOLOR_ZLE = '#ef4444';      // karta po złej odpowiedzi

// Ilustracje pól na planszy: przyciemnienie obrazu pod napisami (0 = brak, 1 = całkiem czarne).
// Pierwsza liczba to góra pola, druga dół. Zwiększ, jeśli napisy źle widać na jasnych obrazach.
const PRZYCIEMNIENIE_OBRAZU = [0.35, 0.6];

// Wspólne ilustracje dla pól danego typu. Używane, gdy pole nie ma własnego pliku img/pole-<numer>.jpg,
// dzięki czemu np. trzy pola "Ciekawostka" mogą mieć jeden wspólny obraz.
// Klucz = typ pola z data.js. Pola, których typu tu nie ma (miasta, dworce, zakłady, Jarmark), mają tylko własne obrazy.
const OBRAZ_TYPU = {
    start: 'img/start.jpg',
    szansa: 'img/ciekawostka.jpg',
    wydarzenie: 'img/wydarzenie.jpg',
    podatek: 'img/podatek.jpg',
    areszt: 'img/areszt.jpg',
    idz: 'img/idz.jpg'
};

// Duży obraz za napisem na środku planszy: kwadrat 1:1 w pliku img/srodek.jpg.
// Gdy pliku nie ma, środek planszy wygląda jak dotąd.
const OBRAZ_SRODKA = 'img/srodek.jpg';
// Przyciemnienie obrazu środka: [pod napisem na samym środku, na brzegach]. Środek jest ciemniejszy,
// żeby napis i portfele były czytelne, a brzegi jaśniejsze, żeby obraz było widać. 0 = brak, 1 = całkiem czarne.
const PRZYCIEMNIENIE_SRODKA = [0.6, 0.15];
// true: obraz środka jest zawsze ustawiony prosto do ekranu (jak napis), mimo obrotu planszy;
// false: obraz obraca się razem z planszą (dobre dla widoku z lotu ptaka, np. mapy)
const SRODEK_STOI_PROSTO = false;

// ================== STAN GRY ==================
const KOLORY_GRACZY = ['#2dd4bf', '#a78bfa', '#fbbf24', '#fb7185'];

// Miejsca przy planszy: gracz 1 siedzi "na dole" (ustawienie domyślne), kolejni co tyle stopni,
// ile jest w tej tabeli (obrót planszy zgodny z zegarem).
// Suma każdej listy = 360°, więc po pełnej rundzie plansza wraca do punktu wyjścia.
const OBROTY = {
    2: [180, 180],
    3: [90, 90, 180],
    4: [90, 90, 90, 90]
};

// Z której strony planszy (w ustawieniu domyślnym) siedzi gracz o danym kącie miejsca
const PORTFEL_BOK = { 0: 'dol', 90: 'prawa', 180: 'gora', 270: 'lewa' };

// Które pola (0-8 w siatce 3x3) mają oczko na ścianie z daną liczbą
const OCZKA = {
    1: [4],
    2: [0, 8],
    3: [0, 4, 8],
    4: [0, 2, 6, 8],
    5: [0, 2, 4, 6, 8],
    6: [0, 2, 3, 5, 6, 8]
};

// Jak obrócić sześcian [rotateX, rotateY], żeby ściana z daną liczbą była zwrócona do gracza
const KAT_KOSTKI = {
    1: [0, 0],
    2: [90, 0],
    3: [0, -90],
    4: [0, 90],
    5: [-90, 0],
    6: [0, 180]
};

// Podpisy typów pól w oknie pola
const TYPY_POL = {
    start: 'Pole startowe',
    miasto: 'Miasto',
    dworzec: 'Dworzec',
    zaklad: 'Zakład',
    podatek: 'Podatek',
    szansa: 'Karta „Ciekawostka”',
    wydarzenie: 'Karta „Wydarzenie”',
    areszt: 'Areszt (odwiedziny)',
    parking: 'Wolny parking',
    idz: 'Idź do aresztu'
};

// gracze[i] = { nazwa, kolor, pozycja, kasa, wAreszcie, probyAresztu, ochrona, bankrut, odpowiedzi, trafione }
// indeks = miejsce przy planszy (0 = gracz 1)
// probyAresztu = ile tur gracz już przesiedział w areszcie
// ochrona = ile kart wyjścia z aresztu ma gracz (zużywa się, gdy miałby trafić do aresztu)
// odpowiedzi / trafione = ile pytań quizowych gracz usłyszał i ile razy odpowiedział dobrze (do ekranu końca)
let gracze = [];
let wlasciciele = POLA.map(() => null);   // wlasciciele[i] = indeks gracza, który ma pole i (null = wolne)
let poziomy = POLA.map(() => 0);          // poziomy[i] = ile atrakcji jest na polu i (0-5)
let aktualny = 0;         // indeks gracza (miejsca), który ma turę
let kolejnosc = [];       // kolejność tur: indeksy graczy od najwyższego wyniku w losowaniu
let nrTury = 0;           // który element tablicy "kolejnosc" ma teraz turę
let miejsceNaDole = 0;    // czyje miejsce jest teraz na dole ekranu (0 = ustawienie domyślne)
let kat = 0;              // kąt planszy – tylko rośnie, więc obrót jest zawsze zgodny z zegarem
let liczbaGraczy = 2;
let dublety = 0;          // ile dubletów z rzędu wyrzucił gracz w tej turze
let ostatniRzut = 0;      // suma oczek z ostatniego rzutu (potrzebna m.in. do czynszu za zakłady po ruchu z karty)
let koniecGry = false;
// 'start' | 'losowanie' | 'rzut' | 'ruch' | 'okno' | 'dlug' | 'karta' | 'koniec' | 'obrot' | 'koniecgry'
let stan = 'start';
// losowanie: kolejka = kto jeszcze rzuca w tej rundzie, wyniki = rzuty tej rundy,
// grupy = grupy graczy (od najwyższej sumy) czekające na rozstrzygnięcie,
// ranking = gotowa kolejność graczy (indeksy)
let losowanie = null;
let decyzjaDlug = null;   // funkcja wywoływana przez przyciski sprzedaży pól / atrakcji / bankructwa (patrz zbierzSrodki)
let taliaOczekuje = null; // typ stosu, który gracz ma teraz kliknąć (null = żaden)
let koniecKarty = null;   // kończy obietnicę z pokazKarte, gdy gracz zamknie kartę
// potasowane talie kart: osobno pozytywne ("dobre") i negatywne ("zle") dla każdego stosu
let kupkiKart = { szansa: { dobre: [], zle: [] }, wydarzenie: { dobre: [], zle: [] } };
let kupkiPytan = { szansa: [], wydarzenie: [] };   // potasowane pytania przed kartami
let kupkaAreszt = [];     // potasowane pytania do aresztu
let kupkiPol = {};        // kupkiPol[i] = potasowane pytania do kupna pola i (jeszcze nieużyte)
let ostatnioPol = {};     // ostatnioPol[i] = ostatnie pytanie zadane przy kupnie pola i
const obrazyPol = {};     // obrazyPol[i] = obietnica ze ścieżką ilustracji pola i (albo null, gdy pole nie ma obrazu)
const KOSTKI_3D = [];     // { rzut, szescian } dla obu kostek

// ================== ELEMENTY STRONY ==================
const planszaEl  = document.getElementById('plansza');
const turaEl     = document.getElementById('tura');
const kostka1El  = document.getElementById('kostka1');
const kostka2El  = document.getElementById('kostka2');
const btnRzut    = document.getElementById('btn-rzut');
const btnKarta   = document.getElementById('btn-karta');
const btnAreszt  = document.getElementById('btn-areszt');
const btnCzekaj  = document.getElementById('btn-czekaj');
const btnBuduj   = document.getElementById('btn-buduj');
const btnKoniec  = document.getElementById('btn-koniec');
const btnZakoncz = document.getElementById('btn-zakoncz');
const btnNowa    = document.getElementById('btn-nowa');
const dlugEl     = document.getElementById('dlug');
const dlugOpisEl = document.getElementById('dlug-opis');
const dlugPolaEl = document.getElementById('dlug-pola');
const btnBankructwo = document.getElementById('btn-bankructwo');
const graczeEl   = document.getElementById('gracze');
const logEl      = document.getElementById('log');
const ekranStart = document.getElementById('ekran-start');
const ekranKoniec = document.getElementById('ekran-koniec');
const opisKoniecEl = document.getElementById('koniec-opis');
const rankingEl  = document.getElementById('ranking');
const nickiEl    = document.getElementById('nicki');
const kostkiScenaEl = document.getElementById('kostki-scena');
const poleNakladkaEl = document.getElementById('pole-nakladka');
const poleOknoEl = document.getElementById('okno-pola');
const poleNazwaEl = document.getElementById('pole-nazwa');
const poleInfoEl = document.getElementById('pole-info');
const poleObrazEl = document.getElementById('pole-obraz');
const poleTrescEl = document.getElementById('pole-tresc');
const polePrzyciskiEl = document.getElementById('pole-przyciski');
const kartaNakladkaEl = document.getElementById('karta-nakladka');
const kartaEl    = document.getElementById('karta');
const kartaTylEl = document.getElementById('karta-tyl');
const kartaPrzodEl = document.getElementById('karta-przod');
const kartaTypEl = document.getElementById('karta-typ');
const kartaTekstEl = document.getElementById('karta-tekst');
const kartaEfektEl = document.getElementById('karta-efekt');
const btnKartaOk = document.getElementById('btn-karta-ok');

// Podpis pod ilustracją w oknie pola. Tworzymy go tutaj (a nie w index.html) i wstawiamy zaraz pod obrazem.
const poleObrazPodpisEl = document.createElement('p');
poleObrazPodpisEl.className = 'pole-czynsz';
poleObrazPodpisEl.style.padding = '6px 20px 0';
poleObrazPodpisEl.textContent = 'Ilustracja wygenerowana przez AI';
poleObrazPodpisEl.hidden = true;
poleObrazEl.after(poleObrazPodpisEl);

// ================== NARZĘDZIA ==================
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const los = () => Math.floor(Math.random() * 6) + 1;
const losInt = (od, doo) => Math.floor(Math.random() * (doo - od + 1)) + od;
const numer = (g) => gracze.indexOf(g);   // indeks gracza w tablicy "gracze"
const wielkaLitera = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// Treści pola (opis, ciekawostka, pytania) z data.js; null, gdy pole nie ma treści
const tresc = (i) => (typeof TRESCI !== 'undefined' && TRESCI[i]) || null;

// Zabezpieczenie: nick wpisany przez gracza nie może wstawić kodu HTML na stronę.
function esc(tekst) {
    return tekst
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

// Numer pola (0–39) -> [wiersz, kolumna] w siatce 11x11.
// 0 = prawy dolny róg, potem w lewo, w górę, w prawo i w dół.
function miejsce(i) {
    if (i <= 10) return [11, 11 - i];
    if (i <= 20) return [11 - (i - 10), 1];
    if (i <= 30) return [1, 1 + (i - 20)];
    return [1 + (i - 30), 11];
}

// Z której strony planszy jest pole (od tego zależy ułożenie tekstu).
function strona(i) {
    if (i % 10 === 0) return 'naroznik';
    if (i < 10) return 'dol';
    if (i < 20) return 'lewa';
    if (i < 30) return 'gora';
    return 'prawa';
}

function dodajLog(tekst) {
    const d = document.createElement('div');
    d.textContent = tekst;
    logEl.prepend(d);
    while (logEl.children.length > 6) logEl.lastChild.remove();
}

function formatKasy(kwota) {
    return kwota.toLocaleString('pl-PL') + ' zł';
}

// ================== ILUSTRACJE PÓL ==================
// Sprawdza, czy plik obrazu istnieje i da się go wczytać (true / false)
function sprawdzObraz(sciezka) {
    return new Promise((resolve) => {
        const probka = new Image();
        probka.onload = () => resolve(true);
        probka.onerror = () => resolve(false);
        probka.src = sciezka;
    });
}

// Szuka ilustracji pola "i" w tej kolejności i bierze pierwszą, która istnieje:
// 1. pole "obraz" w data.js, 2. img/pole-<numer>.jpg, 3. wspólny obraz typu pola (OBRAZ_TYPU).
// Wynik (ścieżka albo null) jest zapamiętany, więc każde pole sprawdzamy tylko raz.
function znajdzObraz(i) {
    if (!obrazyPol[i]) {
        obrazyPol[i] = (async () => {
            const t = tresc(i);
            const kandydaci = [t && t.obraz, `img/pole-${i}.jpg`, OBRAZ_TYPU[POLA[i].typ]].filter(Boolean);
            for (const sciezka of kandydaci) {
                if (await sprawdzObraz(sciezka)) return sciezka;
            }
            return null;
        })();
    }
    return obrazyPol[i];
}

// ================== OKNO POLA ==================
// Jedno okno służy do wszystkiego: podglądu pola po kliknięciu, informacji o miejscu po stanięciu,
// decyzji o kupnie, czynszu, pytań quizowych (kupno pola, karty, areszt) i rozbudowy pól.
// Leży poza planszą, więc nie obraca się razem z nią.
function opisCzynszu(i) {
    const p = POLA[i];
    if (p.typ === 'miasto') {
        let tekst = `Czynsz: ${p.czynsz} zł (×2, gdy właściciel ma całą grupę kolorów).`;
        if (CZYNSZE_ATRAKCJE[i]) {
            tekst += ` Z atrakcjami (1–${MAX_POZIOM}): ${CZYNSZE_ATRAKCJE[i].join(' / ')} zł.` +
                ` Koszt jednej atrakcji: ${KOSZT_ATRAKCJI[p.grupa]} zł.`;
        }
        return tekst;
    }
    if (p.typ === 'dworzec') return `Czynsz: ${CZYNSZ_DWORZEC.join(' / ')} zł (zależnie od liczby dworców)`;
    if (p.typ === 'zaklad') return `Czynsz: ${MNOZNIK_ZAKLADU[1]}× lub ${MNOZNIK_ZAKLADU[2]}× suma oczek (przy jednym lub dwóch zakładach)`;
    return '';
}

// Krótki opis pól bez treści w data.js (Start, podatek, karty, areszt)
function opisDomyslny(p) {
    switch (p.typ) {
        case 'start': return `Za przejście przez Start dostajesz ${PREMIA_START} zł.`;
        case 'podatek': return `Stanięcie na tym polu oznacza podatek: ${p.cena} zł.`;
        case 'szansa': return 'Stanięcie na tym polu oznacza pytanie. Dobra odpowiedź daje pozytywną kartę „Ciekawostka”, zła – negatywną.';
        case 'wydarzenie': return 'Stanięcie na tym polu oznacza pytanie. Dobra odpowiedź daje pozytywną kartę „Wydarzenie”, zła – negatywną.';
        case 'idz': return 'Stanięcie na tym polu oznacza areszt w Zamku Lubelskim.';
        case 'areszt': return 'Na tym polu odwiedzasz więzienie albo siedzisz w areszcie. Z aresztu można wyjść wcześniej, odpowiadając poprawnie na pytanie.';
        default: return '';
    }
}

// Pokazuje albo chowa ilustrację razem z jej podpisem
function pokazObraz(czyPokazac) {
    poleObrazEl.hidden = !czyPokazac;
    poleObrazPodpisEl.hidden = !czyPokazac;
}

// Chowa ilustrację i "odznacza" pole, żeby spóźnione wczytywanie obrazu nie pokazało go w oknie pytania ani rozbudowy
function ukryjObraz() {
    poleObrazEl.dataset.pole = '';
    pokazObraz(false);
}

// Ilustracja pola "i" w oknie pola. Szukamy jej (znajdzObraz) i pokazujemy dopiero po wczytaniu.
// Gdy pole nie ma żadnego obrazu, okno wygląda tak jak bez ilustracji.
function ustawObraz(i, nazwa) {
    poleObrazEl.dataset.pole = String(i);
    poleObrazEl.alt = `Ilustracja: ${nazwa} (wygenerowana przez AI)`;
    pokazObraz(false);

    znajdzObraz(i).then((sciezka) => {
        // brak obrazu albo okno pokazuje już coś innego (inne pole, pytanie)
        if (!sciezka || poleObrazEl.dataset.pole !== String(i)) return;

        if (poleObrazEl.getAttribute('src') === sciezka) {
            // ten sam obraz co przed chwilą: przeglądarka nie wczyta go drugi raz, więc sprawdzamy, czy już jest
            pokazObraz(poleObrazEl.complete && poleObrazEl.naturalWidth > 0);
        } else {
            poleObrazEl.onload = () => {
                if (poleObrazEl.dataset.pole === String(i)) pokazObraz(true);
            };
            poleObrazEl.src = sciezka;
        }
    });
}

// Wypełnia okno treścią pola "i" (nagłówek, obraz, opis, ciekawostka, czynsz, właściciel, atrakcje)
function wypelnijOkno(i) {
    const p = POLA[i];
    const t = tresc(i) || {};
    const wlasc = wlasciciele[i];

    poleOknoEl.style.setProperty('--kolor-pola', p.grupa ? GRUPY[p.grupa] : 'var(--linia)');
    poleNazwaEl.textContent = (p.ikona ? p.ikona + ' ' : '') + p.nazwa;
    poleInfoEl.textContent = [TYPY_POL[p.typ] || '', p.podpis || '', p.cena ? p.cena + ' zł' : '']
        .filter(Boolean)
        .join(' · ');

    ustawObraz(i, p.nazwa);

    const czesci = [];
    const opis = t.opis || opisDomyslny(p);
    if (opis) czesci.push(`<p class="pole-opis">${esc(opis)}</p>`);
    if (t.ciekawostka) czesci.push(`<p class="pole-ciekawostka"><b>Ciekawostka:</b> ${esc(t.ciekawostka)}</p>`);
    const czynszOpis = opisCzynszu(i);
    if (czynszOpis) czesci.push(`<p class="pole-czynsz">${esc(czynszOpis)}</p>`);
    if (wlasc !== null && gracze[wlasc]) {
        czesci.push(`<p class="pole-czynsz">Właściciel: ${esc(gracze[wlasc].nazwa)}</p>`);
        if (p.typ === 'miasto') czesci.push(`<p class="pole-czynsz">Atrakcje na polu: ${poziomy[i]}/${MAX_POZIOM}</p>`);
    }
    poleTrescEl.innerHTML = czesci.join('');
}

// Pokazuje okno pola z przyciskami i zwraca obietnicę z wartością klikniętego przycisku.
// przyciski = [{ tekst, wartosc, glowny, zamyka }] – "zamyka: true" zamyka okno od razu po kliknięciu,
// pozostałe przyciski zostawiają okno otwarte (np. przed quizem) i okno zamyka wywołujący (zamknijOkno).
function pokazOknoPola(i, przyciski, nota) {
    wypelnijOkno(i);
    if (nota) poleTrescEl.insertAdjacentHTML('beforeend', `<p class="pole-nota">${esc(nota)}</p>`);

    return new Promise((resolve) => {
        polePrzyciskiEl.innerHTML = '';
        przyciski.forEach((b) => {
            const el = document.createElement('button');
            el.className = 'btn' + (b.glowny ? ' glowny' : '');
            el.textContent = b.tekst;
            el.addEventListener('click', () => {
                if (b.zamyka) zamknijOkno();
                resolve(b.wartosc);
            });
            polePrzyciskiEl.appendChild(el);
        });
        poleNakladkaEl.classList.remove('ukryty');
    });
}

function zamknijOkno() {
    poleNakladkaEl.classList.add('ukryty');
}

// Kliknięcie w pole na planszy: samo informacyjne okno z przyciskiem "Zamknij"
function pokazPodglad(i) {
    pokazOknoPola(i, [{ tekst: 'Zamknij', wartosc: true, glowny: true, zamyka: true }]);
}

// Quiz w otwartym oknie. Zwraca obietnicę z wartością true (dobra odpowiedź) lub false.
// q = { pytanie, odpowiedzi, dobra, wyjasnienie }
function uruchomQuiz(q) {
    const kolejnoscOdp = tasuj(q.odpowiedzi.map((_, k) => k));

    return new Promise((resolve) => {
        poleTrescEl.innerHTML = `<p class="quiz-pytanie">${esc(q.pytanie)}</p>`;
        polePrzyciskiEl.innerHTML = '';

        kolejnoscOdp.forEach((k) => {
            const el = document.createElement('button');
            el.className = 'btn odpowiedz';
            el.dataset.k = k;
            el.textContent = q.odpowiedzi[k];
            el.addEventListener('click', () => {
                const dobrze = k === q.dobra;

                // statystyka do ekranu końca: odpowiada gracz, który ma teraz turę (kupno pola, karta, areszt)
                const kto = gracze[aktualny];
                if (kto) {
                    kto.odpowiedzi++;
                    if (dobrze) kto.trafione++;
                }

                // zablokuj odpowiedzi i pokaż, która była dobra
                polePrzyciskiEl.querySelectorAll('button').forEach((b) => {
                    b.disabled = true;
                    if (Number(b.dataset.k) === q.dobra) b.classList.add('dobrze');
                });
                if (!dobrze) el.classList.add('zle');

                poleTrescEl.insertAdjacentHTML(
                    'beforeend',
                    `<p class="quiz-wynik">${dobrze ? 'Dobrze! ' : 'Niestety, to nie ta odpowiedź. '}${esc(q.wyjasnienie || '')}</p>`
                );

                const dalej = document.createElement('button');
                dalej.className = 'btn glowny';
                dalej.textContent = 'Dalej';
                dalej.addEventListener('click', () => resolve(dobrze));
                polePrzyciskiEl.appendChild(dalej);
            });
            polePrzyciskiEl.appendChild(el);
        });
    });
}

// Okno z pytaniem niezwiązanym z polem (karty, areszt) – bez ilustracji, żeby nie zasłaniała pytania.
// naglowek = { tytul, podtytul, kolor }. Okno zostaje otwarte – zamyka je wywołujący (zamknijOkno).
function pokazQuiz(naglowek, q) {
    poleOknoEl.style.setProperty('--kolor-pola', naglowek.kolor || 'var(--linia)');
    poleNazwaEl.textContent = naglowek.tytul || '';
    poleInfoEl.textContent = naglowek.podtytul || '';
    ukryjObraz();
    poleNakladkaEl.classList.remove('ukryty');
    return uruchomQuiz(q);
}

// ================== PULE PYTAŃ ==================
// Pytania jednego pola (TRESCI[i].quizy; stare pole "quiz" z jednym pytaniem też działa)
function pytaniaPola(i) {
    const t = tresc(i);
    if (!t) return [];
    if (Array.isArray(t.quizy)) return t.quizy;
    return t.quiz ? [t.quiz] : [];
}

// Wszystkie pytania ze wszystkich pól (pula dla kart i aresztu)
function pytaniaPol() {
    if (typeof TRESCI === 'undefined') return [];
    return Object.keys(TRESCI).flatMap((i) => pytaniaPola(Number(i)));
}

// Pytania przypisane do stosu kart ("szansa" albo "wydarzenie")
function pytaniaTalii(typ) {
    return (typeof PYTANIA !== 'undefined' && PYTANIA[typ]) || [];
}

// Losuje pytanie bez powtórzeń: "kupka" to potasowana lista, którą uzupełniamy z "puli", gdy się skończy
function losujPytanie(kupka, pula) {
    if (kupka.length === 0) kupka.push(...tasuj([...pula]));
    return kupka.pop() || null;
}

// Losuje pytanie do kupna pola "i". Pytania jednego pola nie powtarzają się, dopóki wszystkie nie zostaną użyte,
// więc jeśli ktoś odpowie źle i nie kupi pola, następny gracz dostanie inne pytanie.
// Po wyczerpaniu puli talia tasuje się od nowa, ale jej pierwsze pytanie nie jest takie samo jak ostatnie z poprzedniej.
function losujPytaniePola(i) {
    const pula = pytaniaPola(i);
    if (pula.length === 0) return null;

    if (!kupkiPol[i] || kupkiPol[i].length === 0) {
        const nowa = tasuj([...pula]);
        // pytania bierzemy z końca listy (pop), więc ostatnio zadane pytanie nie może być tam na końcu
        if (nowa.length > 1 && nowa[nowa.length - 1] === ostatnioPol[i]) {
            [nowa[0], nowa[nowa.length - 1]] = [nowa[nowa.length - 1], nowa[0]];
        }
        kupkiPol[i] = nowa;
    }

    const q = kupkiPol[i].pop();
    ostatnioPol[i] = q;
    return q;
}

// ================== KOSTKI 3D ==================
// Budujemy dwa sześciany; każdy ma 6 ścian z oczkami (siatka 3x3).
function zbudujKostki3D() {
    for (let n = 0; n < 2; n++) {
        const rzut = document.createElement('div');      // opakowanie: lot i odbicia
        rzut.className = 'k3d-rzut';

        const cien = document.createElement('div');
        cien.className = 'k3d-cien';

        const szescian = document.createElement('div');  // sam sześcian: obrót w 3D
        szescian.className = 'k3d';

        for (let w = 1; w <= 6; w++) {
            const sciana = document.createElement('div');
            sciana.className = 'k3d-sciana f' + w;
            for (let c = 0; c < 9; c++) {
                const pole = document.createElement('span');
                if (OCZKA[w].includes(c)) pole.className = 'oczko';
                sciana.appendChild(pole);
            }
            szescian.appendChild(sciana);
        }

        rzut.append(cien, szescian);
        kostkiScenaEl.appendChild(rzut);
        KOSTKI_3D.push({ rzut, szescian });
    }
}

// Rzut jedną kostką: obrót w 3D (transition) + lot z boku z odbiciami (animacja CSS).
// wartosc = co wypadło (1-6), kierunek = -1 (z lewej) lub 1 (z prawej), czas w sekundach.
function rzucKostke3D(k, wartosc, kierunek, czas) {
    const { rzut, szescian } = k;
    // pełne obroty (wielokrotność 360°) nie zmieniają ściany, na której kostka stanie
    const obroty = () => 360 * losInt(2, 4) * (Math.random() < 0.5 ? -1 : 1);

    // 1. losowe ustawienie startowe, bez animacji
    szescian.style.transition = 'none';
    szescian.style.transform =
        `rotateX(${losInt(0, 359)}deg) rotateY(${losInt(0, 359)}deg) rotateZ(${losInt(0, 359)}deg)`;
    void szescian.offsetWidth; // wymusza przeliczenie – bez tego przeglądarka pominęłaby animację

    // 2. obrót końcowy: kilka pełnych obrotów + ustawienie ściany z wylosowaną liczbą do gracza
    const [rx, ry] = KAT_KOSTKI[wartosc];
    szescian.style.transition = `transform ${czas}s cubic-bezier(.15, .7, .25, 1)`;
    szescian.style.transform =
        `rotateX(${rx + obroty()}deg) rotateY(${ry + obroty()}deg) rotateZ(${obroty()}deg)`;

    // 3. lot: skąd kostka wlatuje (w bokach kostki) i jak długo
    rzut.style.setProperty('--sx', kierunek * losInt(3, 5));
    rzut.style.setProperty('--sy', -losInt(2, 4));
    rzut.style.setProperty('--czas-lotu', czas + 's');
    rzut.classList.remove('leci');
    void rzut.offsetWidth;
    rzut.classList.add('leci');
}

function ukryjKostki() {
    kostkiScenaEl.classList.remove('widoczne');
}

// Rzut obiema kostkami: animacja 3D + zwrócenie wyniku [a, b]
async function animujKostki() {
    const a = los();
    const b = los();

    kostka1El.textContent = '–';
    kostka2El.textContent = '–';
    kostkiScenaEl.classList.add('widoczne');

    rzucKostke3D(KOSTKI_3D[0], a, -1, 1.2);
    rzucKostke3D(KOSTKI_3D[1], b, 1, 1.4);

    await sleep(1400 + 400); // czas lotu + chwila, żeby zobaczyć wynik

    kostka1El.textContent = a;
    kostka2El.textContent = b;
    return [a, b];
}

// ================== OBRÓT PLANSZY ==================
// Plansza w połowie obrotu chwilowo się zmniejsza (klasa "obraca"), żeby rogi nie wychodziły poza ekran.
async function obrocPlansze(krok) {
    if (krok <= 0) return;
    kat += krok; // zawsze dodajemy, nigdy nie wracamy do 0
    planszaEl.classList.add('obraca');
    planszaEl.style.setProperty('--kat', kat + 'deg');
    await sleep(500);
    planszaEl.classList.remove('obraca');
    await sleep(500); // razem 1000 ms = --czas w CSS
}

// Kąt miejsca danego gracza względem gracza 1 (zgodnie z zegarem).
// Np. dla 4 graczy: 0°, 90°, 180°, 270°.
function katMiejsca(idx) {
    return OBROTY[gracze.length].slice(0, idx).reduce((s, x) => s + x, 0);
}

// Obraca planszę tak, żeby miejsce gracza "idx" było na dole ekranu.
// Obrót zawsze idzie zgodnie z zegarem (o 0°, jeśli gracz już siedzi na dole).
async function obrocDoGracza(idx) {
    const krok = (katMiejsca(idx) - katMiejsca(miejsceNaDole) + 360) % 360;
    miejsceNaDole = idx;
    await obrocPlansze(krok);
}

// ================== EKRAN STARTOWY ==================
// Pola na nicki – tyle, ilu graczy wybrano. Już wpisane nicki zostają przy zmianie liczby graczy.
function zbudujPolaNickow() {
    const stare = [...nickiEl.querySelectorAll('input')].map((inp) => inp.value);
    nickiEl.innerHTML = '';

    for (let i = 0; i < liczbaGraczy; i++) {
        const wiersz = document.createElement('label');
        wiersz.className = 'nick';
        wiersz.innerHTML =
            `<i style="background:${KOLORY_GRACZY[i]}"></i>` +
            `<input type="text" maxlength="14" placeholder="Gracz ${i + 1}">`;
        wiersz.querySelector('input').value = stare[i] || '';
        nickiEl.appendChild(wiersz);
    }
}

// ================== BUDOWA PLANSZY ==================
// Ilustracja pola jako tło kafelka. Plik ładujemy "po cichu": dopiero gdy istnieje, dodajemy do pola warstwę z obrazem
// (styl w style.css: .tlo-ramka i .tlo) i klasę "z-obrazem", która poprawia czytelność napisów.
// Każde z 40 pól może mieć ilustrację (kolejność szukania: patrz znajdzObraz).
async function dodajObrazDoPola(el, i) {
    const sciezka = await znajdzObraz(i);
    if (!sciezka) return;

    const ramka = document.createElement('div');
    ramka.className = 'tlo-ramka';
    const tlo = document.createElement('div');
    tlo.className = 'tlo';
    const [gora, dol] = PRZYCIEMNIENIE_OBRAZU;
    tlo.style.backgroundImage =
        `linear-gradient(rgba(10, 10, 11, ${gora}), rgba(10, 10, 11, ${dol})), url("${sciezka}")`;
    ramka.appendChild(tlo);
    el.prepend(ramka);                                // pierwsza w polu, więc leży pod paskiem i tekstem
    el.classList.add('z-obrazem');
}

// Duży obraz za napisem na środku planszy (plik OBRAZ_SRODKA). Plik sprawdzamy po cichu: gdy go nie ma, nic się nie zmienia.
// Obraz leży w ramce przycinającej (żeby przy obrocie jego rogi nie wychodziły na sąsiednie pola)
// i jest wstawiony jako pierwszy element środka, więc napis, portfele i stosy kart leżą nad nim.
async function dodajObrazSrodka(srodek) {
    if (!(await sprawdzObraz(OBRAZ_SRODKA))) return;

    const ramka = document.createElement('div');
    Object.assign(ramka.style, {
        position: 'absolute',
        inset: '0',
        overflow: 'hidden',
        pointerEvents: 'none'
    });

    const warstwa = document.createElement('div');
    const [wSrodku, naBrzegu] = PRZYCIEMNIENIE_SRODKA;
    Object.assign(warstwa.style, {
        position: 'absolute',
        inset: '0',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        // ciemniejszy środek (pod napisem) i jaśniejsze brzegi, a pod spodem sam obraz
        backgroundImage:
            `radial-gradient(circle closest-side at center, rgba(10, 10, 11, ${wSrodku}), rgba(10, 10, 11, ${naBrzegu})), ` +
            `url("${OBRAZ_SRODKA}")`
    });
    if (SRODEK_STOI_PROSTO) {
        // ten sam kontr-obrót co napis na środku (zmienna --kat jest ustawiana na planszy)
        warstwa.style.transform = 'rotate(calc(var(--kat) * -1))';
        warstwa.style.transition = 'transform var(--czas) var(--ease)';
    }

    ramka.appendChild(warstwa);
    srodek.prepend(ramka);

    // napis na środku dostaje cień, żeby był czytelny na obrazie
    const napis = srodek.querySelector('.srodek-napis');
    if (napis) napis.style.textShadow = '0 1px .4em #000, 0 0 .2em #000';
}

function zbudujPlansze() {
    POLA.forEach((pole, i) => {
        const [wiersz, kolumna] = miejsce(i);
        const el = document.createElement('div');
        el.className = 'pole ' + strona(i);
        el.id = 'pole-' + i;
        el.title = pole.nazwa; // podpowiedź po najechaniu myszką (komputer)
        el.style.gridRow = wiersz;
        el.style.gridColumn = kolumna;

        const pasek = pole.grupa
            ? `<div class="pasek" style="background:${GRUPY[pole.grupa]}"></div>`
            : '';
        const ikona  = pole.ikona  ? `<div class="ikona">${pole.ikona}</div>` : '';
        const podpis = pole.podpis ? `<div class="cena">${pole.podpis}</div>` : '';
        const cena   = pole.cena   ? `<div class="cena">${pole.cena} zł</div>` : '';

        el.innerHTML =
            pasek +
            `<div class="tekst">${ikona}<div class="nazwa">${pole.nazwa}</div>${podpis}${cena}</div>` +
            `<div class="pionki"></div>`;

        el.addEventListener('click', () => pokazPodglad(i));
        planszaEl.appendChild(el);

        dodajObrazDoPola(el, i);
    });

    // środek planszy
    const srodek = document.createElement('div');
    srodek.className = 'srodek';
    srodek.innerHTML =
        '<div class="srodek-napis"><small>MONOPOLY</small><strong>LUBELSZCZYZNA</strong><em>okiem AI</em></div>';

    // stosy kart (Wydarzenie i Ciekawostka)
    Object.entries(TALIE).forEach(([typ, t]) => {
        const el = document.createElement('div');
        el.className = 'talia';
        el.id = 'talia-' + typ;
        el.style.setProperty('--tc', t.kolor);
        el.style.setProperty('--x', t.x);
        el.style.setProperty('--y', t.y);
        el.style.setProperty('--obrot', OBROT_TALII + 'deg');
        el.innerHTML =
            `<div class="talia-napis"><span class="talia-ikona">${t.ikona}</span><b>${t.nazwa}</b><small>kliknij</small></div>`;
        el.addEventListener('click', () => odkryjKarte(typ));
        srodek.appendChild(el);
    });

    planszaEl.appendChild(srodek);

    dodajObrazSrodka(srodek);
}

// Obramowanie kupionych pól w kolorze właściciela (klasa "kupione" + zmienna --wlasciciel).
function rysujWlascicieli() {
    POLA.forEach((_, i) => {
        const el = document.getElementById('pole-' + i);
        const w = wlasciciele[i];
        el.classList.toggle('kupione', w !== null);
        if (w !== null) el.style.setProperty('--wlasciciel', gracze[w].kolor);
        else el.style.removeProperty('--wlasciciel');
    });
}

// Atrakcje na planszy: białe kwadraciki w kolorowym pasku pola, a wielka atrakcja (poziom 5) to jeden duży złoty.
function rysujAtrakcje() {
    POLA.forEach((p, i) => {
        if (p.typ !== 'miasto') return;
        const pasek = document.querySelector('#pole-' + i + ' .pasek');
        if (!pasek) return;
        const poz = poziomy[i];
        if (poz === 0) pasek.innerHTML = '';
        else if (poz >= MAX_POZIOM) pasek.innerHTML = '<span class="atr wielka"></span>';
        else pasek.innerHTML = '<span class="atr"></span>'.repeat(poz);
    });
}

// ================== PORTFELE ==================
// Każdy gracz ma portfel przy swojej stronie planszy. Portfele leżą na planszy,
// więc obracają się razem z nią (tekst jest zwrócony do gracza przy danym boku).
function zbudujPortfele() {
    const srodek = planszaEl.querySelector('.srodek');
    srodek.querySelectorAll('.portfel').forEach((p) => p.remove());

    gracze.forEach((g, i) => {
        const el = document.createElement('div');
        el.className = 'portfel p-' + PORTFEL_BOK[katMiejsca(i)];
        el.dataset.i = i;
        el.style.setProperty('--kolor', g.kolor);
        el.innerHTML =
            `<div class="portfel-nazwa"><i></i><b>${esc(g.nazwa)}</b><em class="portfel-areszt">🔒</em></div>` +
            `<div class="portfel-kwota"></div>`;
        srodek.appendChild(el);
    });

    odswiezPortfele();
}

// Aktualizuje kwoty, kłódkę (areszt), stan "bankrut" i podświetla portfel gracza, który ma teraz turę.
function odswiezPortfele() {
    document.querySelectorAll('.portfel').forEach((el) => {
        const i = Number(el.dataset.i);
        const g = gracze[i];
        el.classList.toggle('biezacy', i === aktualny && !g.bankrut);
        el.classList.toggle('areszt', g.wAreszcie);
        el.classList.toggle('bankrut', g.bankrut);
        el.querySelector('.portfel-kwota').textContent = g.bankrut ? 'BANKRUT' : formatKasy(g.kasa);
    });
}

// ================== PIONKI 3D ==================
// Pionek jest ułożony z cienkich poziomych plasterków (kółek) jeden nad drugim.
// Promień każdego plasterka bierzemy z funkcji profilPionka(), więc razem tworzą bryłę
// jak z tokarki: podstawa, zwężony tułów, kołnierz, szyjka i kulista głowa.
// Wszystkie wymiary są w "szerokościach pionka" (pw = 1, podstawa ma więc promień 0,5).
const WYSOKOSC_PIONKA = 1.44;
const PLASTERKI = 34; // im więcej, tym gładsza bryła (i więcej elementów na stronie)

// Promień pionka na wysokości z (0 = podstawa, WYSOKOSC_PIONKA = czubek głowy)
function profilPionka(z) {
    let r = 0;
    // podstawa: szeroki walec ze ściętą dolną krawędzią
    if (z <= 0.14) r = Math.max(r, 0.5 - 0.05 * Math.max(0, 1 - z / 0.04));
    // tułów: stożek wklęsły (szeroki na dole, wąski u góry)
    if (z >= 0.1 && z <= 0.9) {
        const u = (z - 0.1) / 0.8;
        r = Math.max(r, 0.13 + 0.23 * (1 - u) * (1 - u));
    }
    // kołnierz pod głową
    if (z >= 0.88 && z <= 0.96) r = Math.max(r, 0.26);
    // szyjka łącząca kołnierz z głową
    if (z >= 0.9 && z <= 1.2) r = Math.max(r, 0.13);
    // głowa: kula o promieniu 0,24 ze środkiem na wysokości 1,2
    const dz = z - 1.2;
    if (Math.abs(dz) <= 0.24) r = Math.max(r, Math.sqrt(0.24 * 0.24 - dz * dz));
    return r;
}

// Plasterki budujemy raz i wstawiamy do każdego pionka (wszystkie pionki mają ten sam kształt).
// --ao = zaciemnienie: dolne plasterki są ciemniejsze, co daje wrażenie głębi.
const PLASTERKI_HTML = Array.from({ length: PLASTERKI }, (_, k) => {
    const z = (WYSOKOSC_PIONKA * (k + 0.5)) / PLASTERKI;
    const r = profilPionka(z);
    const ao = (0.4 * (1 - z / WYSOKOSC_PIONKA)).toFixed(2);
    return `<span class="pl" style="--z:${z.toFixed(3)};--r:${r.toFixed(3)};--ao:${ao}"></span>`;
}).join('');

// Rysujemy od nowa tylko podczas ruchu (gdy plansza stoi w miejscu). Gracze, którzy zbankrutowali, nie mają pionka.
function rysujPionki() {
    document.querySelectorAll('.pionki').forEach((p) => (p.innerHTML = ''));
    gracze.forEach((g, i) => {
        if (g.bankrut) return;
        const p = document.createElement('div');
        p.className = 'pionek' + (i === aktualny ? ' aktywny' : '');
        p.dataset.i = i;
        p.style.setProperty('--kolor', g.kolor);
        p.innerHTML =
            '<div class="pionek-pierscien"></div>' +
            '<div class="pionek-cien"></div>' +
            '<div class="pionek-bryla">' + PLASTERKI_HTML + '</div>';
        document.querySelector('#pole-' + g.pozycja + ' .pionki').appendChild(p);
    });
}

// Zmiana podświetlenia bez tworzenia pionków od nowa (żeby nie zepsuć animacji obrotu).
function podswietlAktywnego() {
    document.querySelectorAll('.pionek').forEach((p) => {
        p.classList.toggle('aktywny', Number(p.dataset.i) === aktualny);
    });
}

// ================== PANEL ==================
function odswiezPrzyciski() {
    const g = gracze[aktualny];
    // gracz w areszcie ma swoją turę (stan "rzut"): zamiast rzutu odpowiada na pytanie albo czeka
    const wAreszcie = !!g && g.wAreszcie && stan === 'rzut';

    btnRzut.disabled = stan !== 'rzut' && stan !== 'losowanie';
    btnRzut.hidden = wAreszcie;
    btnKoniec.disabled = stan !== 'koniec';

    // "Odkryj kartę": alternatywa dla klikania w stos (na telefonie stos jest mały)
    btnKarta.hidden = !(stan === 'karta' && taliaOczekuje !== null);

    // Areszt: odpowiedź na pytanie albo czekanie
    btnAreszt.hidden = !wAreszcie;
    btnCzekaj.hidden = !wAreszcie;
    if (wAreszcie) btnCzekaj.textContent = `Czekaj w areszcie (tura ${g.probyAresztu + 1}/${TURY_W_ARESZCIE})`;

    // Rozbudowa pól: przed rzutem i po nim (także w areszcie), gdy gracz ma pełną grupę kolorów
    btnBuduj.hidden = !(!!g && !g.bankrut && (stan === 'rzut' || stan === 'koniec') && maPelnaGrupe(aktualny));

    // Podpis przycisku rzutu (w losowaniu ustawia go odswiezLosowanie)
    if (stan === 'rzut' && !wAreszcie) {
        btnRzut.textContent = dublety > 0 ? 'Rzuć ponownie (dublet)' : 'Rzuć kostkami';
    }
}

function odswiezPanel() {
    const g = gracze[aktualny];
    turaEl.innerHTML = `<i style="background:${g.kolor}"></i> Tura: ${esc(g.nazwa)}`;
    graczeEl.innerHTML = gracze
        .map((gr, i) => {
            const opis = gr.bankrut
                ? 'bankrut'
                : `${POLA[gr.pozycja].nazwa}${gr.wAreszcie ? ' 🔒' : ''} · pola: ${polaGracza(i).length}` +
                (gr.ochrona > 0 ? ' · karta wyjścia z aresztu' : '');
            return `<li class="${i === aktualny ? 'biezacy' : ''}${gr.bankrut ? ' bankrut' : ''}">
           <i style="background:${gr.kolor}"></i><b>${esc(gr.nazwa)}</b>
           <span>${opis}</span>
         </li>`;
        })
        .join('');
    odswiezPortfele();
}

// Panel podczas losowania kolejności: pokazuje, kto teraz rzuca.
function odswiezLosowanie() {
    aktualny = losowanie.kolejka[0];
    const g = gracze[aktualny];
    podswietlAktywnego();
    odswiezPanel();
    turaEl.innerHTML = `<i style="background:${g.kolor}"></i> Losowanie: ${esc(g.nazwa)}`;
    btnRzut.textContent = 'Rzuć o kolejność: ' + g.nazwa;
    odswiezPrzyciski();
}

// ================== PRZEBIEG GRY ==================
function startGry() {
    const wpisane = [...nickiEl.querySelectorAll('input')].map((inp) => inp.value.trim());

    // Dwa takie same nicki → dopisujemy numer, żeby dało się je rozróżnić
    const uzyte = new Set();
    gracze = Array.from({ length: liczbaGraczy }, (_, i) => {
        let nazwa = wpisane[i] || 'Gracz ' + (i + 1);
        while (uzyte.has(nazwa.toLowerCase())) nazwa += ' ' + (i + 1);
        uzyte.add(nazwa.toLowerCase());
        return {
            nazwa,
            kolor: KOLORY_GRACZY[i],
            pozycja: 0,
            kasa: KASA_START,
            wAreszcie: false,
            probyAresztu: 0,      // ile tur gracz już przesiedział w areszcie
            ochrona: 0,           // ile kart wyjścia z aresztu ma gracz
            bankrut: false,
            odpowiedzi: 0,        // ile pytań quizowych gracz usłyszał (do ekranu końca)
            trafione: 0           // ile razy odpowiedział dobrze
        };
    });
    wlasciciele = POLA.map(() => null);
    poziomy = POLA.map(() => 0);
    koniecGry = false;
    kupkiKart = { szansa: { dobre: [], zle: [] }, wydarzenie: { dobre: [], zle: [] } };
    kupkiPytan = { szansa: [], wydarzenie: [] };
    kupkaAreszt = [];
    kupkiPol = {};
    ostatnioPol = {};
    decyzjaDlug = null;
    aktualny = 0;
    miejsceNaDole = 0; // na początku plansza stoi w ustawieniu domyślnym (gracz 1 na dole)
    dublety = 0;

    ekranStart.classList.add('ukryty');
    rysujPionki();
    rysujWlascicieli();
    rysujAtrakcje();
    zbudujPortfele();

    // Najpierw każdy rzuca kostkami – kolejność tur = od najwyższej sumy do najniższej.
    losowanie = {
        kolejka: gracze.map((_, i) => i),
        wyniki: [],
        grupy: [],
        ranking: []
    };
    stan = 'losowanie';
    dodajLog('Losowanie kolejności: każdy rzuca kostkami.');
    odswiezLosowanie();
}

// Grupuje wyniki rundy według sumy oczek, od najwyższej do najniższej.
// Przykład: [{i:0,suma:9},{i:1,suma:7},{i:2,suma:9}] → [[0,2],[1]]
function grupujWyniki(wyniki) {
    const mapa = new Map();
    wyniki.forEach((w) => {
        if (!mapa.has(w.suma)) mapa.set(w.suma, []);
        mapa.get(w.suma).push(w.i);
    });
    return [...mapa.keys()].sort((x, y) => y - x).map((suma) => mapa.get(suma));
}

async function rzutStartowy() {
    const idx = losowanie.kolejka[0];
    const g = gracze[idx];

    stan = 'ruch'; // blokuje przyciski na czas animacji
    odswiezPrzyciski();

    const [a, b] = await animujKostki();
    if (koniecGry) return;
    const suma = a + b;
    dodajLog(`${g.nazwa} wyrzucił ${a} + ${b} = ${suma}`);

    losowanie.wyniki.push({ i: idx, suma });
    losowanie.kolejka.shift();

    // Jeszcze ktoś nie rzucał w tej rundzie – kolejny gracz
    if (losowanie.kolejka.length > 0) {
        stan = 'losowanie';
        odswiezLosowanie();
        return;
    }

    // Runda skończona: grupy z tej rundy wchodzą na początek listy oczekujących
    // (przed grupami z wcześniejszych rund, bo to one rozstrzygają remis na swoim miejscu).
    losowanie.grupy.unshift(...grupujWyniki(losowanie.wyniki));
    losowanie.wyniki = [];

    // Przechodzimy po grupach od najwyższej: pojedynczy gracz dostaje miejsce w kolejności,
    // a remis wymaga dogrywki tylko między remisującymi.
    while (losowanie.grupy.length > 0) {
        const grupa = losowanie.grupy.shift();

        if (grupa.length === 1) {
            losowanie.ranking.push(grupa[0]);
            continue;
        }

        dodajLog('Remis między: ' + grupa.map((i) => gracze[i].nazwa).join(', ') + '. Dogrywka!');
        losowanie.kolejka = [...grupa];
        stan = 'losowanie';
        odswiezLosowanie();
        return;
    }

    await rozpocznijTury();
}

async function rozpocznijTury() {
    // Gracze zostają na swoich miejscach (indeks = miejsce przy planszy).
    // Zmienia się tylko kolejność tur: od najwyższego wyniku do najniższego.
    kolejnosc = [...losowanie.ranking];
    losowanie = null;
    nrTury = 0;
    aktualny = kolejnosc[0];
    dublety = 0;

    stan = 'obrot';
    odswiezPrzyciski();
    ukryjKostki();

    odswiezPanel();
    podswietlAktywnego();
    btnRzut.textContent = 'Rzuć kostkami';

    dodajLog('Kolejność: ' + kolejnosc.map((i) => gracze[i].nazwa).join(' → '));
    dodajLog(`Zaczyna ${gracze[aktualny].nazwa}!`);

    // Plansza obraca się tak, żeby zaczynający siedział na dole
    // (gracz 1 → bez obrotu, gracz 3 przy 4 osobach → 180°).
    await obrocDoGracza(aktualny);
    if (koniecGry) return;

    stan = 'rzut';
    odswiezPrzyciski();
}

// Pionek idzie pole po polu. Za przejście przez Start (lub stanięcie na nim) gracz dostaje premię.
// Długie przejścia (np. z karty) pionek robi szybciej, żeby nie trwały kilku sekund.
async function przesunGracza(g, oIle) {
    const opoznienie = oIle > 12 ? 90 : 220;
    for (let i = 0; i < oIle; i++) {
        if (koniecGry) return; // gra zakończona ręcznie w trakcie ruchu
        g.pozycja = (g.pozycja + 1) % 40;
        if (g.pozycja === 0) {
            g.kasa += PREMIA_START;
            dodajLog(`${g.nazwa} przechodzi przez Start: +${PREMIA_START} zł`);
            odswiezPortfele();
        }
        rysujPionki();
        await sleep(opoznienie);
    }
}

// Cofnięcie pionka o kilka pól (karta "Cofnij się o 3 pola"). Cofanie nie daje premii za Start.
async function cofnijGracza(g, oIle) {
    for (let i = 0; i < oIle; i++) {
        if (koniecGry) return;
        g.pozycja = (g.pozycja + 40 - 1) % 40;
        rysujPionki();
        await sleep(220);
    }
}

// Ruch o podaną liczbę pól + skutki pola, na którym gracz stanął.
// (oIle to suma oczek z rzutu – potrzebna do czynszu za zakłady)
async function ruchOIle(g, oIle) {
    await przesunGracza(g, oIle);
    await obsluzPole(g, oIle);
}

// ================== EKONOMIA ==================
// Indeksy pól, które ma gracz o numerze "idx"
function polaGracza(idx) {
    return POLA.map((_, i) => i).filter((i) => wlasciciele[i] === idx);
}

// Ile pól danego typu (np. 'dworzec') ma gracz o numerze "idx"
function ilePol(idx, typ) {
    return POLA.filter((p, i) => p.typ === typ && wlasciciele[i] === idx).length;
}

// Majątek = gotówka + cena zakupu wszystkich pól gracza + koszt zbudowanych atrakcji (do rankingu na koniec gry)
function majatek(idx) {
    const wartoscPol = polaGracza(idx).reduce(
        (suma, i) => suma + POLA[i].cena + (POLA[i].typ === 'miasto' ? poziomy[i] * kosztAtrakcji(i) : 0),
        0
    );
    return gracze[idx].kasa + wartoscPol;
}

// Czynsz za stanięcie na polu "i" (suma = suma oczek z rzutu gracza, który stanął)
function czynsz(i, suma) {
    const pole = POLA[i];
    const wlasc = wlasciciele[i];

    if (pole.typ === 'miasto') {
        // pole z atrakcjami: czynsz z tabeli CZYNSZE_ATRAKCJE
        if (poziomy[i] > 0) return CZYNSZE_ATRAKCJE[i][poziomy[i] - 1];
        // podwójny czynsz, gdy właściciel ma wszystkie pola z tej grupy kolorów
        const komplet = POLA.every((p, j) => p.grupa !== pole.grupa || wlasciciele[j] === wlasc);
        return komplet ? pole.czynsz * 2 : pole.czynsz;
    }
    if (pole.typ === 'dworzec') {
        return CZYNSZ_DWORZEC[ilePol(wlasc, 'dworzec') - 1];
    }
    if (pole.typ === 'zaklad') {
        return suma * MNOZNIK_ZAKLADU[ilePol(wlasc, 'zaklad')];
    }
    return 0;
}

// Co się dzieje, gdy gracz stanie na polu
async function obsluzPole(g, suma) {
    if (koniecGry) return;

    const i = g.pozycja;
    const pole = POLA[i];
    dodajLog(`${g.nazwa} stanął na: ${pole.nazwa}`);

    if (pole.typ === 'idz') {
        wyslijDoAresztu(g);
        return;
    }

    if (pole.typ === 'podatek') {
        dodajLog(`${g.nazwa} płaci podatek: ${pole.cena} zł`);
        await zaplac(g, pole.cena, null);
        return;
    }

    // Ciekawostka / Wydarzenie: najpierw pytanie, potem karta pozytywna albo negatywna
    if (pole.typ === 'szansa' || pole.typ === 'wydarzenie') {
        await pokazKarte(g, pole.typ);
        return;
    }

    // Pola, których nie można kupić (np. Jarmark): jeśli mają opis, pokazujemy krótką informację o miejscu
    if (!TYPY_DO_KUPIENIA.includes(pole.typ)) {
        const t = tresc(i);
        if (t && t.opis) {
            stan = 'okno';
            odswiezPrzyciski();
            await pokazOknoPola(i, [{ tekst: 'Dalej', wartosc: true, glowny: true }]);
            zamknijOkno();
        }
        return;
    }

    const wlasc = wlasciciele[i];
    if (wlasc === null) {
        await zaproponujKupno(g, i);
    } else if (wlasc !== numer(g)) {
        // cudze pole: okno z informacją o miejscu i kwotą czynszu
        const kwota = czynsz(i, suma);
        stan = 'okno';
        odswiezPrzyciski();
        await pokazOknoPola(
            i,
            [{ tekst: `Zapłać czynsz: ${kwota} zł`, wartosc: true, glowny: true }],
            `Pole należy do gracza ${gracze[wlasc].nazwa}. Czynsz: ${kwota} zł.`
        );
        zamknijOkno();
        if (koniecGry) return;

        dodajLog(`${g.nazwa} płaci czynsz ${kwota} zł graczowi ${gracze[wlasc].nazwa}`);
        await zaplac(g, kwota, wlasc);
    }
    // własne pole: nic się nie dzieje
}

// Gracz stanął na wolnym polu: okno z opisem i ciekawostką, a potem decyzja o kupnie.
// Jeśli pole ma pytania, kupno jest możliwe tylko po poprawnej odpowiedzi na jedno z nich.
// Pytanie losujemy dopiero wtedy, gdy gracz zdecyduje się kupować – po "Nie kupuj" żadne pytanie się nie zużywa.
async function zaproponujKupno(g, i) {
    const pole = POLA[i];
    const maQuiz = pytaniaPola(i).length > 0;

    stan = 'okno';
    odswiezPrzyciski();

    if (g.kasa < pole.cena) {
        dodajLog(`${g.nazwa} nie ma dość pieniędzy na zakup (${pole.cena} zł)`);
        await pokazOknoPola(
            i,
            [{ tekst: 'OK', wartosc: true, glowny: true }],
            `Nie stać Cię na zakup tego pola (cena: ${pole.cena} zł).`
        );
        zamknijOkno();
        return;
    }

    dodajLog(`${pole.nazwa} jest wolne: ${pole.cena} zł`);
    const chce = await pokazOknoPola(
        i,
        [
            { tekst: maQuiz ? `Kup za ${pole.cena} zł (quiz)` : `Kup za ${pole.cena} zł`, wartosc: true, glowny: true },
            { tekst: 'Nie kupuj', wartosc: false }
        ],
        maQuiz ? 'Aby kupić to pole, odpowiedz poprawnie na pytanie o to miejsce.' : ''
    );
    if (koniecGry) return;

    if (!chce) {
        zamknijOkno();
        dodajLog(`${g.nazwa} nie kupuje pola ${pole.nazwa}`);
        return;
    }

    if (maQuiz) {
        const q = losujPytaniePola(i);
        const dobrze = await uruchomQuiz(q);
        zamknijOkno();
        if (koniecGry) return;

        if (!dobrze) {
            dodajLog(`${g.nazwa} odpowiada błędnie – nie kupuje pola ${pole.nazwa}`);
            return;
        }
        dodajLog(`${g.nazwa} odpowiada poprawnie na pytanie`);
    } else {
        zamknijOkno();
    }

    kup(g, i);
}

function kup(g, i) {
    const pole = POLA[i];
    g.kasa -= pole.cena;
    wlasciciele[i] = numer(g);
    dodajLog(`${g.nazwa} kupuje ${pole.nazwa} za ${pole.cena} zł`);
    rysujWlascicieli();
    odswiezPortfele();
}

// ================== ROZBUDOWA (ATRAKCJE) ==================
// Pola jednej grupy kolorów (numery pól)
function polaGrupy(grupa) {
    return POLA.map((_, i) => i).filter((i) => POLA[i].grupa === grupa);
}

// Czy gracz "idx" ma wszystkie pola danej grupy kolorów
function maCalaGrupe(idx, grupa) {
    return polaGrupy(grupa).every((i) => wlasciciele[i] === idx);
}

// Czy gracz ma przynajmniej jedną pełną grupę miast (wtedy pokazujemy przycisk rozbudowy)
function maPelnaGrupe(idx) {
    return POLA.some((p) => p.typ === 'miasto' && maCalaGrupe(idx, p.grupa));
}

// Koszt jednej atrakcji na polu "i" (zależy od grupy kolorów)
function kosztAtrakcji(i) {
    return KOSZT_ATRAKCJI[POLA[i].grupa];
}

// Ile atrakcji jest razem na wszystkich polach danej grupy
function ileAtrakcjiWGrupie(grupa) {
    return polaGrupy(grupa).reduce((suma, i) => suma + poziomy[i], 0);
}

// Można budować na polu "i", jeśli: to miasto gracza, ma on całą grupę, nie jest to jeszcze maksymalny poziom
// i pole ma najmniej atrakcji w grupie (budujemy równomiernie).
function czyMoznaBudowac(idx, i) {
    const p = POLA[i];
    if (p.typ !== 'miasto' || wlasciciele[i] !== idx) return false;
    if (!maCalaGrupe(idx, p.grupa)) return false;
    if (poziomy[i] >= MAX_POZIOM) return false;
    const najmniej = Math.min(...polaGrupy(p.grupa).map((j) => poziomy[j]));
    return poziomy[i] === najmniej;
}

function zbudujAtrakcje(g, i) {
    const koszt = kosztAtrakcji(i);
    g.kasa -= koszt;
    poziomy[i]++;
    dodajLog(
        `${g.nazwa} buduje ${poziomy[i] >= MAX_POZIOM ? 'wielką atrakcję' : 'atrakcję'} w: ${POLA[i].nazwa} (−${koszt} zł)`
    );
    rysujAtrakcje();
    odswiezPortfele();
}

// Okno rozbudowy: lista pól z pełnych grup gracza. Zwraca obietnicę z numerem pola do rozbudowy albo null ("Gotowe").
function pokazRozbudowe(g) {
    const idx = numer(g);
    const grupy = [...new Set(POLA.filter((p) => p.typ === 'miasto').map((p) => p.grupa))]
        .filter((gr) => maCalaGrupe(idx, gr));

    poleOknoEl.style.setProperty('--kolor-pola', 'var(--akcent)');
    poleNazwaEl.textContent = '🏗️ Rozbudowa pól';
    poleInfoEl.textContent = `${g.nazwa} · masz ${formatKasy(g.kasa)}`;
    ukryjObraz();
    poleTrescEl.innerHTML =
        '<p class="pole-opis">Atrakcje podnoszą czynsz. Budować można tylko na pełnej grupie kolorów, ' +
        'po jednej na pole (równomiernie). Piąta atrakcja to wielka atrakcja.</p>';

    return new Promise((resolve) => {
        polePrzyciskiEl.innerHTML = '';

        grupy.forEach((gr) => {
            polaGrupy(gr).forEach((i) => {
                const poz = poziomy[i];
                const koszt = kosztAtrakcji(i);
                const dozwolone = czyMoznaBudowac(idx, i);
                const stac = g.kasa >= koszt;

                let opis;
                if (poz >= MAX_POZIOM) {
                    opis = 'maksymalny poziom';
                } else if (!dozwolone) {
                    opis = 'najpierw rozbuduj pozostałe pola grupy';
                } else {
                    const rodzaj = poz === MAX_POZIOM - 1 ? 'wielka atrakcja' : 'atrakcja';
                    opis = `${rodzaj} za ${koszt} zł → czynsz ${CZYNSZE_ATRAKCJE[i][poz]} zł` + (stac ? '' : ' (brak pieniędzy)');
                }

                const el = document.createElement('button');
                el.className = 'btn rozbudowa';
                el.disabled = !dozwolone || !stac;
                el.innerHTML =
                    `<span class="rozbudowa-pasek" style="background:${GRUPY[gr]}"></span>` +
                    `<b>${esc(POLA[i].nazwa)}</b>` +
                    `<small>poziom ${poz}/${MAX_POZIOM} · ${esc(opis)}</small>`;
                el.addEventListener('click', () => resolve(i));
                polePrzyciskiEl.appendChild(el);
            });
        });

        const gotowe = document.createElement('button');
        gotowe.className = 'btn glowny';
        gotowe.textContent = 'Gotowe';
        gotowe.addEventListener('click', () => resolve(null));
        polePrzyciskiEl.appendChild(gotowe);

        poleNakladkaEl.classList.remove('ukryty');
    });
}

// Przycisk "Rozbuduj pola": okno otwiera się ponownie po każdej budowie, aż gracz kliknie "Gotowe"
async function otworzRozbudowe() {
    if (stan !== 'rzut' && stan !== 'koniec') return;
    const g = gracze[aktualny];
    if (g.bankrut || !maPelnaGrupe(aktualny)) return;

    const poprzedniStan = stan;
    stan = 'okno';
    odswiezPrzyciski();

    while (true) {
        const wybor = await pokazRozbudowe(g);
        if (koniecGry) return;
        if (wybor === null) break;
        zbudujAtrakcje(g, wybor);
    }

    zamknijOkno();
    stan = poprzedniStan;
    odswiezPanel();
    odswiezPrzyciski();
}

// ================== PŁATNOŚCI I DŁUG ==================
// Płatność: wierzyciel = numer gracza, który dostaje pieniądze (null = bank).
// Jeśli gracz nie ma dość gotówki, a ma pola, może je (albo atrakcje) sprzedać bankowi (zbierzSrodki).
// Jeśli mimo to nie wystarcza (albo sam ogłosi bankructwo) – bankrutuje.
async function zaplac(g, kwota, wierzyciel) {
    if (g.kasa < kwota && polaGracza(numer(g)).length > 0) {
        dodajLog(`${g.nazwa} ma za mało gotówki na ${kwota} zł`);
        await zbierzSrodki(g, kwota);
        if (koniecGry) return;
    }

    if (g.kasa >= kwota) {
        g.kasa -= kwota;
        if (wierzyciel !== null) gracze[wierzyciel].kasa += kwota;
        odswiezPortfele();
    } else {
        bankructwo(g, wierzyciel);
    }
}

// Za ile bank odkupuje pole "i" od gracza w długu
function cenaSprzedazy(i) {
    return Math.floor(POLA[i].cena * ODKUP_BANKU);
}

// Co gracz "idx" może sprzedać bankowi w długu:
// - atrakcję (po jednej, z pola, które ma w grupie najwięcej atrakcji – też równomiernie),
// - pole, ale tylko takie, w którego grupie nie ma żadnych atrakcji.
function opcjeSprzedazy(idx) {
    const lista = [];
    polaGracza(idx).forEach((i) => {
        const grupa = POLA[i].grupa;
        if (poziomy[i] > 0) {
            const najwiecej = Math.max(...polaGrupy(grupa).map((j) => poziomy[j]));
            if (poziomy[i] === najwiecej) {
                lista.push({ typ: 'atrakcja', i, cena: Math.floor(kosztAtrakcji(i) * ODKUP_BANKU) });
            }
        } else if (!grupa || ileAtrakcjiWGrupie(grupa) === 0) {
            lista.push({ typ: 'pole', i, cena: cenaSprzedazy(i) });
        }
    });
    return lista;
}

// Gracz ma dług ("kwota"), a za mało gotówki: w panelu pojawiają się przyciski sprzedaży jego atrakcji i pól.
// Obietnica kończy się, gdy gracza stać na zapłatę, nie ma już czego sprzedać albo ogłosił bankructwo.
function zbierzSrodki(g, kwota) {
    const idx = numer(g);

    return new Promise((resolve) => {
        stan = 'dlug';
        odswiezPrzyciski();

        const zakoncz = () => {
            decyzjaDlug = null;
            dlugEl.hidden = true;
            resolve();
        };

        // Odświeża ramkę z długiem po każdej sprzedaży
        const pokaz = () => {
            const brakuje = kwota - g.kasa;
            const opcje = opcjeSprzedazy(idx);

            if (brakuje <= 0 || opcje.length === 0) {
                zakoncz();
                return;
            }

            dlugOpisEl.textContent =
                `${g.nazwa}: brakuje ${brakuje} zł. Sprzedaj atrakcję lub pole bankowi (za ${Math.round(ODKUP_BANKU * 100)}% ceny) albo ogłoś bankructwo.`;
            dlugPolaEl.innerHTML = opcje
                .map(
                    (o) =>
                        `<button class="btn" data-typ="${o.typ}" data-i="${o.i}">` +
                        `${o.typ === 'atrakcja' ? 'Sprzedaj atrakcję' : 'Sprzedaj pole'}: ${esc(POLA[o.i].nazwa)} (+${o.cena} zł)</button>`
                )
                .join('');
            dlugEl.hidden = false;
        };

        // o = { typ: 'atrakcja' | 'pole', i: numer pola }, null = gracz ogłasza bankructwo
        decyzjaDlug = (o) => {
            if (o === null) {
                zakoncz();
                return;
            }
            if (wlasciciele[o.i] !== idx) return; // pole już sprzedane

            if (o.typ === 'atrakcja') {
                if (poziomy[o.i] <= 0) return;
                const cena = Math.floor(kosztAtrakcji(o.i) * ODKUP_BANKU);
                poziomy[o.i]--;
                g.kasa += cena;
                dodajLog(`${g.nazwa} sprzedaje atrakcję w ${POLA[o.i].nazwa} bankowi za ${cena} zł`);
                rysujAtrakcje();
            } else {
                if (poziomy[o.i] > 0) return; // pole z atrakcjami najpierw trzeba z nich "opróżnić"
                const cena = cenaSprzedazy(o.i);
                g.kasa += cena;
                wlasciciele[o.i] = null;
                dodajLog(`${g.nazwa} sprzedaje ${POLA[o.i].nazwa} bankowi za ${cena} zł`);
                rysujWlascicieli();
            }
            odswiezPanel();
            pokaz();
        };

        pokaz();
    });
}

// Bankrut odpada z gry. Reszta jego gotówki i wszystkie pola przechodzą na wierzyciela (bez atrakcji)
// (jeśli długiem był podatek – pola wracają do banku i można je znów kupić).
function bankructwo(g, wierzyciel) {
    const idx = numer(g);
    dodajLog(`${g.nazwa} bankrutuje!`);

    // atrakcje bankruta znikają
    POLA.forEach((_, i) => {
        if (wlasciciele[i] === idx) poziomy[i] = 0;
    });

    if (wierzyciel !== null) gracze[wierzyciel].kasa += g.kasa;
    wlasciciele = wlasciciele.map((w) => (w === idx ? wierzyciel : w));
    g.kasa = 0;
    g.bankrut = true;
    g.wAreszcie = false;
    g.ochrona = 0;

    rysujWlascicieli();
    rysujAtrakcje();
    rysujPionki();
    odswiezPortfele();
    sprawdzKoniecGry();
}

// Gra kończy się, gdy zostaje jeden gracz, który nie zbankrutował.
function sprawdzKoniecGry() {
    const aktywni = gracze.filter((g) => !g.bankrut);
    if (aktywni.length <= 1) {
        zakonczGre(`${aktywni[0].nazwa} wygrywa: pozostali gracze zbankrutowali.`);
    }
}

// Koniec gry: zbieramy statystyki graczy (od najlepszego; bankruci na końcu) i pokazujemy ekran końca z pliku koniec.js.
// Majątek = gotówka + cena kupionych pól + koszt atrakcji.
function zakonczGre(powod) {
    if (koniecGry) return;
    koniecGry = true;
    stan = 'koniecgry';
    decyzjaDlug = null;
    taliaOczekuje = null;
    koniecKarty = null;
    zamknijOkno();
    kartaNakladkaEl.classList.add('ukryty');
    document.querySelectorAll('.talia').forEach((t) => t.classList.remove('aktywna'));
    dlugEl.hidden = true;
    odswiezPrzyciski();

    // po zakończeniu gry przycisk w panelu otwiera wyniki jeszcze raz
    btnZakoncz.textContent = 'Wyniki';

    const wyniki = gracze
        .map((g, i) => {
            const pola = polaGracza(i);
            return {
                nazwa: g.nazwa,
                kolor: g.kolor,
                bankrut: g.bankrut,
                majatek: g.bankrut ? 0 : majatek(i),
                pola: pola.length,
                atrakcje: pola.reduce((suma, p) => suma + poziomy[p], 0),
                odpowiedzi: g.odpowiedzi,
                trafione: g.trafione
            };
        })
        .sort((x, y) => Number(x.bankrut) - Number(y.bankrut) || y.majatek - x.majatek);

    if (typeof pokazEkranKonca === 'function') {
        pokazEkranKonca({ powod, gracze: wyniki });
    } else {
        // wersja awaryjna (gdy nie wczytał się koniec.js): sam ranking
        opisKoniecEl.textContent = powod;
        rankingEl.innerHTML = wyniki
            .map(
                (w, k) =>
                    `<li>
               <i style="background:${w.kolor}"></i>
               <b>${k === 0 ? '🏆 ' : ''}${esc(w.nazwa)}</b>
               <span>${w.bankrut ? 'bankrut' : formatKasy(w.majatek)}</span>
             </li>`
            )
            .join('');
    }
    ekranKoniec.classList.remove('ukryty');
}

// ================== KARTY (Ciekawostka / Wydarzenie) ==================
// Karty działają jak w klasycznym Monopoly, ale poprzedza je pytanie. Treść kart jest w data.js (KARTY). Przebieg:
// 1. stos świeci, gracz go klika (albo używa przycisku w panelu),
// 2. NAJPIERW gracz dostaje pytanie (okno),
// 3. dobra odpowiedź = jedna karta z talii pozytywnej (zielona), zła = jedna karta z talii negatywnej (czerwona),
// 4. po kliknięciu OK efekt karty zaczyna działać.
function tasuj(tablica) {
    for (let i = tablica.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [tablica[i], tablica[j]] = [tablica[j], tablica[i]];
    }
    return tablica;
}

// Losuje kartę z talii pozytywnej ("dobre") albo negatywnej ("zle") danego stosu.
// Karty nie powtarzają się, dopóki talia się nie skończy; wtedy tasujemy ją od nowa.
function dobierzKarte(typ, dobrze) {
    const klucz = dobrze ? 'dobre' : 'zle';
    const lista = (typeof KARTY !== 'undefined' && KARTY[typ] && KARTY[typ][klucz]) || [];
    if (lista.length === 0) {
        return { tekst: dobrze ? 'Dobra odpowiedź!' : 'Zła odpowiedź.', pusta: true };
    }
    if (kupkiKart[typ][klucz].length === 0) kupkiKart[typ][klucz] = tasuj([...lista]);
    return kupkiKart[typ][klucz].pop();
}

// Krótki opis efektu karty, pokazywany pod jej tekstem
function opisEfektu(e) {
    const czesci = [];
    if (e.kasa > 0) czesci.push(`+${e.kasa} zł`);
    if (e.kasa < 0) czesci.push(`−${-e.kasa} zł`);
    if (e.zaPole > 0) czesci.push(`+${e.zaPole} zł za każde Twoje pole`);
    if (e.zaPole < 0) czesci.push(`−${-e.zaPole} zł za każde Twoje pole`);
    if (e.odKazdego) czesci.push(`+${e.odKazdego} zł od każdego gracza`);
    if (e.doKazdego) czesci.push(`−${e.doKazdego} zł dla każdego gracza`);
    if (e.ochrona) czesci.push('zachowaj kartę: unikniesz jednego aresztu');
    if (e.areszt) czesci.push('idziesz do aresztu');
    if (e.cofnij) czesci.push(`cofasz się o ${e.cofnij} pola`);
    if (typeof e.idzNa === 'number' && POLA[e.idzNa]) czesci.push(`idziesz na pole: ${POLA[e.idzNa].nazwa}`);
    return czesci.join(' · ');
}

// Stos zaczyna świecić i czekamy, aż gracz go kliknie (odkryjKarte). Obietnica kończy się po zamknięciu karty.
function pokazKarte(g, typ) {
    return new Promise((resolve) => {
        stan = 'karta';
        taliaOczekuje = typ;
        koniecKarty = resolve;
        document.getElementById('talia-' + typ).classList.add('aktywna');
        btnKarta.textContent = 'Odkryj kartę: ' + TALIE[typ].nazwa;
        dodajLog(`${g.nazwa}: kliknij stos „${TALIE[typ].nazwa}”, żeby odkryć kartę`);
        odswiezPrzyciski();
    });
}

async function odkryjKarte(typ) {
    if (stan !== 'karta' || taliaOczekuje !== typ) return;
    taliaOczekuje = null;
    odswiezPrzyciski();

    const g = gracze[aktualny];
    const t = TALIE[typ];
    const taliaEl = document.getElementById('talia-' + typ);
    taliaEl.classList.remove('aktywna');

    // 1. NAJPIERW pytanie. Pula = pytania tego stosu + pytania z pól.
    const q = losujPytanie(kupkiPytan[typ], [...pytaniaTalii(typ), ...pytaniaPol()]);
    let dobrze;
    if (q) {
        stan = 'okno';
        odswiezPrzyciski();
        dodajLog(`${g.nazwa} odkrywa kartę „${t.nazwa}”: najpierw pytanie`);

        dobrze = await pokazQuiz(
            {
                tytul: `${t.ikona} ${t.nazwa}`,
                podtytul: 'Odpowiedz na pytanie. Dobra odpowiedź daje pozytywną kartę, zła – negatywną.',
                kolor: t.kolor
            },
            q
        );
        zamknijOkno();
        if (koniecGry) return;
        stan = 'karta';
    } else {
        // awaryjnie, gdy w data.js nie ma żadnych pytań: wynik jest losowy
        dobrze = Math.random() < 0.5;
        dodajLog('Brak pytań – wynik został wylosowany.');
    }

    // 2. Jedna karta z talii zależnej od odpowiedzi (pozytywna albo negatywna)
    const karta = dobierzKarte(typ, dobrze);

    // wypełnienie karty: rewers w kolorze stosu, awers w kolorze wyniku (zielony / czerwony)
    kartaEl.style.setProperty('--tc', t.kolor);
    kartaPrzodEl.style.setProperty('--tc', dobrze ? KOLOR_DOBRZE : KOLOR_ZLE);
    kartaTylEl.textContent = t.ikona;
    kartaTypEl.textContent = `${t.nazwa} · ${dobrze ? 'dobra odpowiedź' : 'zła odpowiedź'}`;
    kartaTekstEl.textContent = karta.tekst;
    kartaEfektEl.textContent = wielkaLitera(opisEfektu(karta));
    btnKartaOk.disabled = true;
    kartaNakladkaEl.classList.remove('ukryty');

    // animacja: karta leci spod stosu na środek ekranu, obracając się i odwracając licem
    const r = taliaEl.getBoundingClientRect();
    const k = kartaEl.getBoundingClientRect();
    const dx = (r.left + r.width / 2) - (k.left + k.width / 2);
    const dy = (r.top + r.height / 2) - (k.top + k.height / 2);
    const skala = taliaEl.offsetWidth / kartaEl.offsetWidth;
    // pozycja stosu na ekranie = jego przechylenie + obrót planszy (sprowadzone do -180..180°)
    const rot = (((OBROT_TALII + kat + 180) % 360) + 360) % 360 - 180;

    const anim = kartaEl.animate(
        [
            { transform: `translate(${dx}px, ${dy}px) rotate(${rot}deg) scale(${skala}) rotateY(180deg)` },
            { transform: 'translate(0px, 0px) rotate(0deg) scale(1) rotateY(0deg)' }
        ],
        { duration: 900, easing: 'cubic-bezier(.2, .7, .2, 1)', fill: 'forwards' }
    );
    await anim.finished;
    if (koniecGry) return;

    // czekamy, aż gracz przeczyta kartę i kliknie OK
    btnKartaOk.disabled = false;
    await new Promise((res) => (btnKartaOk.onclick = res));
    btnKartaOk.onclick = null;
    if (koniecGry) return;

    anim.cancel();
    kartaNakladkaEl.classList.add('ukryty');
    stan = 'ruch';

    // "koniec" pobieramy PRZED efektem karty: efekt może poprowadzić gracza na kolejne pole z kartą,
    // a wtedy nowa karta ustawi własne koniecKarty i nie może nadpisać tego, na które czeka ta tura.
    const koniec = koniecKarty;
    koniecKarty = null;

    // 3. Efekt karty
    if (!karta.pusta) {
        dodajLog(`${g.nazwa} odpowiada ${dobrze ? 'poprawnie' : 'błędnie'} – karta: ${karta.tekst}`);
        await zastosujEfekt(g, karta);
    }

    if (koniec) koniec();
}

// Skutki karty (patrz opis w data.js, nad KARTY). Efekty można łączyć w jednej karcie.
async function zastosujEfekt(g, e) {
    const idx = numer(g);

    // pieniądze od banku albo dla banku
    if (e.kasa > 0) {
        g.kasa += e.kasa;
        odswiezPortfele();
    } else if (e.kasa < 0) {
        await zaplac(g, -e.kasa, null);
        if (koniecGry || g.bankrut) return;
    }

    // kwota za każde pole gracza (premia albo remonty)
    if (e.zaPole) {
        const ile = polaGracza(idx).length;
        const kwota = e.zaPole * ile;
        if (kwota > 0) {
            g.kasa += kwota;
            dodajLog(`${g.nazwa} dostaje ${kwota} zł (pola: ${ile})`);
            odswiezPortfele();
        } else if (kwota < 0) {
            dodajLog(`${g.nazwa} płaci ${-kwota} zł (pola: ${ile})`);
            await zaplac(g, -kwota, null);
            if (koniecGry || g.bankrut) return;
        } else {
            dodajLog(`${g.nazwa} nie ma jeszcze żadnych pól – kwota 0 zł`);
        }
    }

    // każdy inny gracz płaci temu graczowi
    if (e.odKazdego) {
        for (let j = 0; j < gracze.length; j++) {
            const inny = gracze[j];
            if (j === idx || inny.bankrut) continue;
            dodajLog(`${inny.nazwa} płaci graczowi ${g.nazwa} ${e.odKazdego} zł`);
            await zaplac(inny, e.odKazdego, idx);
            if (koniecGry) return;
        }
    }

    // ten gracz płaci każdemu innemu
    if (e.doKazdego) {
        for (let j = 0; j < gracze.length; j++) {
            const inny = gracze[j];
            if (j === idx || inny.bankrut) continue;
            dodajLog(`${g.nazwa} płaci graczowi ${inny.nazwa} ${e.doKazdego} zł`);
            await zaplac(g, e.doKazdego, j);
            if (koniecGry || g.bankrut) return;
        }
    }

    // karta wyjścia z aresztu: gracz ją zachowuje
    if (e.ochrona) {
        g.ochrona++;
        dodajLog(`${g.nazwa} zachowuje kartę wyjścia z aresztu`);
        odswiezPanel();
    }

    if (e.areszt) {
        wyslijDoAresztu(g);
        return;
    }

    // cofnięcie o kilka pól, a potem działa pole, na którym gracz stanął
    if (e.cofnij) {
        await cofnijGracza(g, e.cofnij);
        if (koniecGry) return;
        await obsluzPole(g, ostatniRzut);
        return;
    }

    if (typeof e.idzNa === 'number') {
        // gracz idzie do przodu pole po polu (mijając Start dostaje premię), a potem działa pole docelowe
        const kroki = (e.idzNa - g.pozycja + 40) % 40;
        if (kroki > 0) {
            await przesunGracza(g, kroki);
            if (!koniecGry) await obsluzPole(g, ostatniRzut);
        }
        if (koniecGry) return;
    }

    if (e.akcja) await e.akcja(g);
}

// ================== ARESZT ==================
// Pionek trafia na pole Zamku Lubelskiego. Gracz w areszcie nie rzuca kostkami. W swojej turze:
// - odpowiada na pytanie: dobra odpowiedź wypuszcza go od razu (i rzuca kostkami normalnie),
//   zła odpowiedź kończy turę, a ta tura liczy się jako przesiedziana,
// - albo czeka (tura liczy się jako przesiedziana).
// Po przesiedzeniu TURY_W_ARESZCIE tur gracz wychodzi za darmo.
// Gracz z kartą wyjścia z aresztu (g.ochrona) w ogóle nie trafia do aresztu – karta się zużywa.
function wyslijDoAresztu(g) {
    if (g.ochrona > 0) {
        g.ochrona--;
        dodajLog(`${g.nazwa} używa karty wyjścia z aresztu i unika aresztu`);
        odswiezPanel();
        return false;
    }
    g.pozycja = POLE_ARESZTU;
    g.wAreszcie = true;
    g.probyAresztu = 0;
    rysujPionki();
    dodajLog(`${g.nazwa} trafia do Zamku Lubelskiego (areszt)`);
    return true;
}

function wyjdzZAresztu(g, powod) {
    g.wAreszcie = false;
    g.probyAresztu = 0;
    dodajLog(`${g.nazwa} wychodzi z aresztu (${powod})`);
}

// Zalicza przesiedzianą turę; po ostatniej gracz wychodzi
function odsiedzTure(g) {
    g.probyAresztu++;
    if (g.probyAresztu >= TURY_W_ARESZCIE) {
        wyjdzZAresztu(g, 'odsiedział karę');
    } else {
        dodajLog(`${g.nazwa} zostaje w areszcie (tura ${g.probyAresztu}/${TURY_W_ARESZCIE})`);
    }
}

// Pula pytań do aresztu: pytania z pól, pytania do kart i dodatkowe pytania z PYTANIA_ARESZT
function pytaniaAresztu() {
    const dodatkowe = (typeof PYTANIA_ARESZT !== 'undefined' && PYTANIA_ARESZT) || [];
    return [...pytaniaPol(), ...pytaniaTalii('szansa'), ...pytaniaTalii('wydarzenie'), ...dodatkowe];
}

// Przycisk "Odpowiedz na pytanie i wyjdź z aresztu"
async function probaWyjsciaZAresztu() {
    if (stan !== 'rzut') return;
    const g = gracze[aktualny];
    if (!g.wAreszcie) return;

    const q = losujPytanie(kupkaAreszt, pytaniaAresztu());
    if (!q) {
        dodajLog('Brak pytań do aresztu – musisz poczekać.');
        return;
    }

    stan = 'okno';
    odswiezPrzyciski();
    dodajLog(`${g.nazwa} próbuje wyjść z aresztu: odpowiada na pytanie`);

    const dobrze = await pokazQuiz(
        { tytul: '🏰 Zamek Lubelski', podtytul: 'Odpowiedz poprawnie, żeby wyjść z aresztu od razu.', kolor: '#fbbf24' },
        q
    );
    zamknijOkno();
    if (koniecGry) return;

    if (dobrze) {
        wyjdzZAresztu(g, 'poprawna odpowiedź');
        stan = 'rzut';            // gracz rzuca kostkami normalnie
        odswiezPanel();
        odswiezPrzyciski();
        return;
    }

    dodajLog(`${g.nazwa} odpowiada błędnie`);
    odsiedzTure(g);
    stan = 'koniec';
    odswiezPanel();
    await koniecTury();           // błędna odpowiedź kończy turę
}

// Przycisk "Czekaj w areszcie": tura mija bez próby
async function czekajWAreszcie() {
    if (stan !== 'rzut') return;
    const g = gracze[aktualny];
    if (!g.wAreszcie) return;

    odsiedzTure(g);
    stan = 'koniec';
    odswiezPanel();
    await koniecTury();
}

// ================== TURA ==================
async function rzucKostkami() {
    // W fazie losowania ten sam przycisk służy do rzutu o kolejność
    if (stan === 'losowanie') return rzutStartowy();
    if (stan !== 'rzut') return;
    // gracz w areszcie nie rzuca: wychodzi pytaniem albo czeka
    if (gracze[aktualny].wAreszcie) return;

    stan = 'ruch';
    odswiezPrzyciski();

    const g = gracze[aktualny];

    const [a, b] = await animujKostki();
    if (koniecGry) return;
    const dublet = a === b;
    ostatniRzut = a + b;
    dodajLog(`${g.nazwa} wyrzucił ${a} + ${b} = ${a + b}` + (dublet ? ' (dublet)' : ''));

    let dodatkowyRzut = false; // czy gracz rzuca jeszcze raz

    if (dublet) dublety++;

    if (dublet && dublety >= 3) {
        dodajLog(`${g.nazwa}: trzeci dublet z rzędu!`);
        wyslijDoAresztu(g);
    } else {
        await ruchOIle(g, a + b);
        // dublet daje kolejny rzut, chyba że gracz trafił do aresztu albo zbankrutował
        dodatkowyRzut = dublet && !g.wAreszcie && !g.bankrut;
    }

    // gra mogła się skończyć w trakcie ruchu (np. ostatni przeciwnik zbankrutował)
    if (koniecGry) return;

    if (dodatkowyRzut) {
        dodajLog(`${g.nazwa} rzuca jeszcze raz`);
        stan = 'rzut';
    } else {
        stan = 'koniec';
    }
    odswiezPanel();
    odswiezPrzyciski();
}

async function koniecTury() {
    if (stan !== 'koniec') return;
    stan = 'obrot';
    dublety = 0;
    odswiezPrzyciski();
    ukryjKostki();

    // Następny gracz w kolejności tur, który nie zbankrutował
    do {
        nrTury = (nrTury + 1) % kolejnosc.length;
    } while (gracze[kolejnosc[nrTury]].bankrut);
    aktualny = kolejnosc[nrTury];
    podswietlAktywnego();
    odswiezPanel();
    odswiezPrzyciski();

    // Plansza obraca się tak, żeby miejsce następnego gracza było na dole
    await obrocDoGracza(aktualny);
    if (koniecGry) return;

    stan = 'rzut';
    odswiezPrzyciski();
}

// ================== ZDARZENIA ==================
document.querySelectorAll('#wybor-graczy button').forEach((btn) => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('#wybor-graczy button').forEach((b) => b.classList.remove('aktywny'));
        btn.classList.add('aktywny');
        liczbaGraczy = Number(btn.dataset.n);
        zbudujPolaNickow();
    });
});

document.getElementById('btn-start').addEventListener('click', startGry);
btnRzut.addEventListener('click', rzucKostkami);
btnKarta.addEventListener('click', () => {
    if (taliaOczekuje) odkryjKarte(taliaOczekuje);
});
btnAreszt.addEventListener('click', probaWyjsciaZAresztu);
btnCzekaj.addEventListener('click', czekajWAreszcie);
btnBuduj.addEventListener('click', otworzRozbudowe);
btnKoniec.addEventListener('click', koniecTury);

// Dług: sprzedaż wybranej atrakcji lub pola bankowi (przyciski są tworzone w zbierzSrodki) albo ogłoszenie bankructwa
dlugPolaEl.addEventListener('click', (e) => {
    const przycisk = e.target.closest('button');
    if (przycisk && decyzjaDlug) decyzjaDlug({ typ: przycisk.dataset.typ, i: Number(przycisk.dataset.i) });
});
btnBankructwo.addEventListener('click', () => {
    if (decyzjaDlug && confirm('Na pewno ogłosić bankructwo? Odpadasz z gry.')) decyzjaDlug(null);
});

// "Zakończ grę": ranking według majątku. Gdy gra już się skończyła, przycisk ("Wyniki") otwiera ekran końca ponownie.
btnZakoncz.addEventListener('click', () => {
    if (koniecGry) {
        ekranKoniec.classList.remove('ukryty');
        return;
    }
    if (stan === 'start') return;
    if (confirm('Zakończyć grę i podliczyć majątek?')) {
        zakonczGre('Gra zakończona. Wygrywa gracz z największym majątkiem (gotówka + wartość kupionych pól i atrakcji).');
    }
});

// Nowa gra = przeładowanie strony (wraca ekran startowy, nicki trzeba wpisać od nowa)
btnNowa.addEventListener('click', () => {
    if (confirm('Zacząć nową grę? Obecna gra zostanie utracona.')) location.reload();
});
document.getElementById('btn-od-nowa').addEventListener('click', () => location.reload());

// ================== START ==================
zbudujPlansze();
zbudujPolaNickow();
zbudujKostki3D();