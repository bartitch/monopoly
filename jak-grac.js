// Ekran "Jak grać": przyciski na ekranie startowym i w panelu oraz okno z zasadami.
// Plik ładujemy PO game.js, bo korzysta z jego ustawień (KASA_START, KOSZT_ATRAKCJI itd.),
// dzięki czemu zasady zawsze zgadzają się z grą. Całość jest w funkcji, żeby nie kolidować z nazwami z game.js.
(function () {
    // nazwy grup kolorów po polsku (klucze jak w GRUPY w data.js)
    const NAZWY_GRUP = {
        brazowa: 'brązowe',
        jasnoniebieska: 'jasnoniebieskie',
        rozowa: 'różowe',
        pomaranczowa: 'pomarańczowe',
        czerwona: 'czerwone',
        zolta: 'żółte',
        zielona: 'zielone',
        granatowa: 'granatowe'
    };

    const zl = (n) => n.toLocaleString('pl-PL') + ' zł';

    // Lista grup kolorów: kropka w kolorze grupy, jej pola i koszt jednej atrakcji
    function listaGrup() {
        return Object.keys(GRUPY)
            .map((g) => {
                const pola = POLA.filter((p) => p.grupa === g).map((p) => p.nazwa);
                const ile = pola.length + (pola.length < 5 ? ' pola' : ' pól');
                return (
                    `<li><span class="kropka" style="background:${GRUPY[g]}"></span>` +
                    `<b>${NAZWY_GRUP[g] || g}</b> (${ile}): ${pola.join(', ')}. ` +
                    `Atrakcja kosztuje ${zl(KOSZT_ATRAKCJI[g])}.</li>`
                );
            })
            .join('');
    }

    const zaklady = POLA.filter((p) => p.typ === 'zaklad').map((p) => p.nazwa).join(', ');

    const TRESC = `
        <h2>Jak grać</h2>
        <p>Monopoly po lubelsku: kupujesz miasta Lubelszczyzny i rozbudowujesz je o atrakcje, a żeby coś kupić,
           trzeba znać region. Gracie na jednym ekranie, po kolei.</p>

        <h3>Cel gry</h3>
        <p>Zostań ostatnim graczem, który nie zbankrutował. Gdy ktoś kliknie „Zakończ grę”, wygrywa gracz
           z największym majątkiem (gotówka + cena kupionych pól + koszt zbudowanych atrakcji).</p>

        <h3>Start i kolejność</h3>
        <ul>
            <li>Każdy zaczyna z ${zl(KASA_START)}.</li>
            <li>Na początku każdy rzuca kostkami o kolejność: najwyższa suma zaczyna (przy remisie jest dogrywka).</li>
            <li>Za każde przejście przez pole Start dostajesz ${zl(PREMIA_START)}.</li>
            <li>Plansza obraca się tak, żeby gracz z turą siedział na dole.</li>
        </ul>

        <h3>Twoja tura</h3>
        <ul>
            <li>Rzuć kostkami: pionek idzie o sumę oczek.</li>
            <li>Dublet daje dodatkowy rzut, ale trzeci dublet z rzędu oznacza areszt.</li>
            <li>Na koniec kliknij „Zakończ turę”.</li>
            <li>Dotknij dowolnego pola na planszy, żeby zobaczyć jego opis, ciekawostkę, czynsz i właściciela.</li>
        </ul>

        <h3>Kupowanie pól</h3>
        <ul>
            <li>Gdy staniesz na wolnym polu (miasto, dworzec albo zakład), możesz je kupić.
                <b>Najpierw musisz poprawnie odpowiedzieć na pytanie</b> o to miejsce.</li>
            <li>Zła odpowiedź oznacza, że nie kupujesz. Następny gracz, który stanie na tym polu, dostanie inne pytanie.</li>
            <li>Kupione pole ma obramowanie w kolorze właściciela.</li>
        </ul>

        <h3>Czynsz i podatek</h3>
        <ul>
            <li>Gdy staniesz na cudzym polu, płacisz właścicielowi czynsz.</li>
            <li>Miasta: czynsz jest dwa razy większy, gdy właściciel ma całą grupę kolorów, i mocno rośnie z atrakcjami.</li>
            <li>Dworce: ${CZYNSZ_DWORZEC.map(zl).join(' / ')} zależnie od liczby dworców właściciela.</li>
            <li>Zakłady (${zaklady}): suma oczek z Twojego rzutu razy ${MNOZNIK_ZAKLADU[1]},
                a gdy właściciel ma oba zakłady, razy ${MNOZNIK_ZAKLADU[2]}.</li>
            <li>Pole „Podatek”: płacisz bankowi podaną kwotę.</li>
        </ul>

        <h3>Atrakcje (rozbudowa pól)</h3>
        <div class="wazne">
            <b>Atrakcje możesz budować tylko wtedy, gdy masz WSZYSTKIE pola danego koloru.</b>
            Przycisk „Rozbuduj pola (atrakcje)” pojawia się dopiero, gdy masz kompletną grupę.
        </div>
        <ul>
            <li>Atrakcje buduje się tylko w miastach, przed rzutem albo po rzucie.</li>
            <li>Budujesz równomiernie: najpierw po jednej atrakcji na każdym polu grupy, potem po drugiej itd.</li>
            <li>Poziomy 1–${MAX_POZIOM - 1} to atrakcje, poziom ${MAX_POZIOM} to wielka atrakcja. Każda podnosi czynsz.</li>
            <li>Na planszy atrakcje widać jako białe kwadraciki w kolorowym pasku pola,
                a wielką atrakcję jako jeden duży złoty kwadrat.</li>
        </ul>
        <p>Grupy kolorów:</p>
        <ul>${listaGrup()}</ul>

        <h3>Karty „Ciekawostka” i „Wydarzenie”</h3>
        <ul>
            <li>Na polach z kartami odkrywasz stos. Najpierw dostajesz pytanie.</li>
            <li><b>Dobra odpowiedź</b> daje zieloną, pozytywną kartę (np. pieniądze albo wyjście z aresztu).
                <b>Zła odpowiedź</b> daje czerwoną, negatywną kartę (np. opłatę, cofnięcie albo areszt).</li>
        </ul>

        <h3>Areszt (Zamek Lubelski)</h3>
        <ul>
            <li>Do aresztu trafiasz z pola „Idź do Zamku”, za trzeci dublet z rzędu albo z negatywnej karty.</li>
            <li>W areszcie nie rzucasz kostkami. W swojej turze możesz odpowiedzieć na pytanie
                (dobra odpowiedź to wolność i normalny rzut, zła kończy turę) albo czekać.</li>
            <li>Po ${TURY_W_ARESZCIE} przesiedzianych turach wychodzisz za darmo.</li>
            <li>Karta wyjścia z aresztu chroni Cię przed jednym aresztem.</li>
        </ul>

        <h3>Pieniądze i bankructwo</h3>
        <ul>
            <li>Gdy nie masz czym zapłacić, możesz sprzedać bankowi atrakcję albo pole za
                ${Math.round(ODKUP_BANKU * 100)}% jego ceny. Pole sprzedasz dopiero wtedy, gdy w jego grupie nie ma atrakcji.</li>
            <li>Jeśli to nie wystarcza albo wolisz się poddać, ogłaszasz bankructwo: odpadasz,
                a Twój majątek przejmuje wierzyciel.</li>
        </ul>
    `;

    // Style okna (osobny element, żeby nie zmieniać style.css)
    const style = document.createElement('style');
    style.textContent = `
        .okno.jak-grac h3 { font-size: 1rem; color: var(--akcent); margin-top: 6px; }
        .okno.jak-grac p, .okno.jak-grac li { color: var(--tekst); font-size: .92rem; line-height: 1.45; }
        .okno.jak-grac ul { padding-left: 18px; display: flex; flex-direction: column; gap: 6px; }
        .okno.jak-grac .wazne {
            border: 1px solid var(--akcent); border-radius: 8px; padding: 10px 12px;
            background: var(--pole); font-size: .92rem; line-height: 1.45;
        }
        .okno.jak-grac .kropka {
            display: inline-block; width: 10px; height: 10px; border-radius: 50%; margin-right: 6px;
        }

        /* Pasek przewijania w stylu gry: ciemny, cienki, turkusowy po najechaniu.
           Chrome, Edge i Safari: pseudoelementy ::-webkit-scrollbar */
        .okno.jak-grac::-webkit-scrollbar { width: 10px; }
        .okno.jak-grac::-webkit-scrollbar-track { background: transparent; margin: 14px 0; }
        .okno.jak-grac::-webkit-scrollbar-thumb {
            background: #3a3a46;
            border-radius: 10px;
            border: 3px solid transparent;      /* przezroczysta ramka + background-clip = cieńszy suwak */
            background-clip: padding-box;
        }
        .okno.jak-grac::-webkit-scrollbar-thumb:hover { background: var(--akcent); background-clip: padding-box; }
        /* Firefox (nie zna ::-webkit-scrollbar): cienki pasek w tych samych kolorach */
        @supports not selector(::-webkit-scrollbar) {
            .okno.jak-grac { scrollbar-width: thin; scrollbar-color: #3a3a46 transparent; }
        }
    `;
    document.head.appendChild(style);

    // Okno z zasadami (używa istniejących klas .nakladka i .okno)
    const nakladka = document.createElement('div');
    nakladka.className = 'nakladka ukryty';
    nakladka.innerHTML = `<div class="okno jak-grac">${TRESC}<button class="btn glowny" type="button">Rozumiem, gram</button></div>`;
    const okno = nakladka.firstElementChild;
    okno.style.width = 'min(94vw, 480px)';
    document.body.appendChild(nakladka);

    function otworz() {
        nakladka.classList.remove('ukryty');
        okno.scrollTop = 0;
    }
    function zamknij() {
        nakladka.classList.add('ukryty');
    }

    okno.querySelector('button').addEventListener('click', zamknij);
    nakladka.addEventListener('click', (e) => {
        if (e.target === nakladka) zamknij();       // kliknięcie poza oknem
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') zamknij();
    });

    function przycisk(klasa) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = klasa;
        b.textContent = 'Jak grać?';
        b.addEventListener('click', otworz);
        return b;
    }

    // przycisk na ekranie startowym (nad "Zacznij grę")
    const start = document.getElementById('btn-start');
    if (start) start.before(przycisk('btn'));

    // przycisk w panelu (cały pierwszy rząd nad "Zakończ grę" i "Nowa gra")
    const dolne = document.querySelector('.dolne');
    if (dolne) {
        const b = przycisk('btn maly');
        b.style.flex = '1 0 100%';
        b.style.color = 'var(--akcent)';
        dolne.style.flexWrap = 'wrap';
        dolne.prepend(b);
    }
})();