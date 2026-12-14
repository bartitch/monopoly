// Ekran końca gry: podium, tabela statystyk, wyróżnienia i przyciski.
// Plik ładujemy w index.html; game.js wywołuje pokazEkranKonca(dane) na końcu gry (funkcja zakonczGre).
// Całość jest w funkcji, żeby nie kolidować z nazwami z game.js.
(function () {
    const esc = (t) =>
        String(t)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');

    const zl = (n) => n.toLocaleString('pl-PL') + ' zł';
    const procent = (trafione, wszystkie) => (wszystkie > 0 ? Math.round((trafione / wszystkie) * 100) : 0);

    // polska odmiana liczebnika: 1 pole, 2-4 pola, 5+ pól
    const mnoga = (n, jedna, kilka, wiele) => {
        if (n === 1) return jedna;
        const d = n % 10;
        const dd = n % 100;
        return d >= 2 && d <= 4 && !(dd >= 12 && dd <= 14) ? kilka : wiele;
    };

    // Style (osobny element, żeby nie zmieniać style.css)
    const style = document.createElement('style');
    style.textContent = `
        #ekran-koniec .okno { width: min(94vw, 520px); }
        .kk-opis { color: var(--tekst); }
        .kk-podium { display: flex; align-items: flex-end; justify-content: center; gap: 8px; margin-top: 4px; }
        .kk-kol { flex: 1; min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 4px; }
        .kk-medal { font-size: 1.6rem; line-height: 1; }
        .kk-nazwa { font-weight: 600; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .kk-kasa { color: var(--przygaszony); font-size: .85rem; }
        .kk-slup {
            width: 100%; display: grid; place-items: center;
            font-size: 1.6rem; font-weight: 700; color: var(--przygaszony);
            background: var(--pole); border-top: 4px solid var(--kolor); border-radius: 8px 8px 0 0;
        }
        .kk-tabela-opakowanie { overflow-x: auto; }
        .kk-tabela { width: 100%; border-collapse: collapse; font-size: .85rem; }
        .kk-tabela th { color: var(--przygaszony); font-weight: 500; text-align: right; padding: 4px 6px; border-bottom: 1px solid var(--linia); }
        .kk-tabela td { text-align: right; padding: 6px; border-bottom: 1px solid var(--linia); color: var(--tekst); white-space: nowrap; }
        .kk-tabela th:first-child, .kk-tabela td:first-child { text-align: left; }
        .kk-tabela tr.bankrut td { opacity: .5; }
        .kk-kropka { display: inline-block; width: 10px; height: 10px; border-radius: 50%; margin-right: 6px; }
        .kk-nagrody { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 6px; }
        .kk-nagrody li { background: var(--pole); border-radius: 8px; padding: 8px 10px; font-size: .9rem; color: var(--tekst); }
        .kk-przyciski { display: flex; gap: 8px; margin-top: 4px; }
        .kk-przyciski .btn { flex: 1; }
    `;
    document.head.appendChild(style);

    // Podium: 1. miejsce na środku, 2. po lewej, 3. po prawej
    function podium(ranking) {
        const miejsca = ranking.slice(0, 3);
        const kolejnosc = miejsca.length >= 3 ? [1, 0, 2] : miejsca.length === 2 ? [1, 0] : [0];
        const wysokosc = [110, 80, 60];
        const medale = ['🥇', '🥈', '🥉'];

        return (
            '<div class="kk-podium">' +
            kolejnosc
                .map((m) => {
                    const g = miejsca[m];
                    return (
                        '<div class="kk-kol">' +
                        `<span class="kk-medal">${medale[m]}</span>` +
                        `<span class="kk-nazwa">${esc(g.nazwa)}</span>` +
                        `<span class="kk-kasa">${zl(g.majatek)}</span>` +
                        `<div class="kk-slup" style="--kolor:${g.kolor};height:${wysokosc[m]}px">${m + 1}</div>` +
                        '</div>'
                    );
                })
                .join('') +
            '</div>'
        );
    }

    // Tabela ze statystykami wszystkich graczy (kolejność jak w rankingu)
    function tabela(gracze) {
        const wiersze = gracze
            .map(
                (g) =>
                    `<tr class="${g.bankrut ? 'bankrut' : ''}">` +
                    `<td><span class="kk-kropka" style="background:${g.kolor}"></span>${esc(g.nazwa)}</td>` +
                    `<td>${g.bankrut ? 'bankrut' : zl(g.majatek)}</td>` +
                    `<td>${g.pola}</td>` +
                    `<td>${g.atrakcje}</td>` +
                    `<td>${g.trafione}/${g.odpowiedzi}</td>` +
                    '</tr>'
            )
            .join('');

        return (
            '<div class="kk-tabela-opakowanie"><table class="kk-tabela">' +
            '<thead><tr><th>Gracz</th><th>Majątek</th><th>Pola</th><th>Atrakcje</th><th>Quiz</th></tr></thead>' +
            `<tbody>${wiersze}</tbody></table></div>`
        );
    }

    // Wyróżnienia: pojawiają się tylko wtedy, gdy ktoś na nie zasłużył
    function nagrody(gracze) {
        const lista = [];

        const znawca = gracze
            .filter((g) => g.odpowiedzi >= 3)
            .sort(
                (a, b) =>
                    procent(b.trafione, b.odpowiedzi) - procent(a.trafione, a.odpowiedzi) || b.trafione - a.trafione
            )[0];
        if (znawca) {
            lista.push(
                `🧠 <b>Znawca regionu:</b> ${esc(znawca.nazwa)} ` +
                `(${procent(znawca.trafione, znawca.odpowiedzi)}% poprawnych odpowiedzi, ${znawca.trafione} z ${znawca.odpowiedzi})`
            );
        }

        const budowniczy = gracze.filter((g) => !g.bankrut && g.atrakcje > 0).sort((a, b) => b.atrakcje - a.atrakcje)[0];
        if (budowniczy) {
            lista.push(
                `🏗️ <b>Budowniczy:</b> ${esc(budowniczy.nazwa)} ` +
                `(${budowniczy.atrakcje} ${mnoga(budowniczy.atrakcje, 'atrakcja', 'atrakcje', 'atrakcji')})`
            );
        }

        const wlasciciel = gracze.filter((g) => !g.bankrut && g.pola > 0).sort((a, b) => b.pola - a.pola)[0];
        if (wlasciciel) {
            lista.push(
                `🏠 <b>Największy właściciel:</b> ${esc(wlasciciel.nazwa)} ` +
                `(${wlasciciel.pola} ${mnoga(wlasciciel.pola, 'pole', 'pola', 'pól')})`
            );
        }

        return lista.length ? `<ul class="kk-nagrody">${lista.map((t) => `<li>${t}</li>`).join('')}</ul>` : '';
    }

    // dane = { powod: tekst, gracze: [{ nazwa, kolor, bankrut, majatek, pola, atrakcje, odpowiedzi, trafione }] }
    // Lista graczy jest już posortowana: najpierw ci, którzy nie zbankrutowali, od największego majątku.
    window.pokazEkranKonca = function (dane) {
        const nakladka = document.getElementById('ekran-koniec');
        const okno = nakladka && nakladka.querySelector('.okno');
        if (!okno) return;

        const ranking = dane.gracze.filter((g) => !g.bankrut);
        const odpowiedziRazem = dane.gracze.reduce((s, g) => s + g.odpowiedzi, 0);
        const trafioneRazem = dane.gracze.reduce((s, g) => s + g.trafione, 0);

        okno.innerHTML =
            '<h2>Koniec gry</h2>' +
            `<p class="kk-opis">${esc(dane.powod)}</p>` +
            podium(ranking) +
            tabela(dane.gracze) +
            nagrody(dane.gracze) +
            (odpowiedziRazem > 0
                ? `<p>W tej grze padło ${odpowiedziRazem} ${mnoga(odpowiedziRazem, 'pytanie', 'pytania', 'pytań')}, ` +
                `poprawnych odpowiedzi: ${trafioneRazem} (${procent(trafioneRazem, odpowiedziRazem)}%).</p>`
                : '') +
            '<div class="kk-przyciski">' +
            '<button class="btn" type="button" data-akcja="plansza">Zobacz planszę</button>' +
            '<button class="btn glowny" type="button" data-akcja="nowa">Zagraj ponownie</button>' +
            '</div>';

        okno.querySelector('[data-akcja="nowa"]').addEventListener('click', () => location.reload());
        okno.querySelector('[data-akcja="plansza"]').addEventListener('click', () => nakladka.classList.add('ukryty'));
    };
})();