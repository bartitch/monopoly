// Kolory grup pól (w ciemnej palecie)
const GRUPY = {
    brazowa:        '#92624a',
    jasnoniebieska: '#7dd3fc',
    rozowa:         '#f472b6',
    pomaranczowa:   '#fb923c',
    czerwona:       '#ef4444',
    zolta:          '#facc15',
    zielona:        '#22c55e',
    granatowa:      '#3b5bdb'
};

// 40 pól planszy, numerowanych od 0 (Start) zgodnie z ruchem pionków.
// cena   = koszt zakupu pola (dla pól typu "podatek" – kwota podatku)
// czynsz = podstawowy czynsz miasta (podwójny, gdy właściciel ma całą grupę kolorów).
//          Czynsz dworców i zakładów liczy game.js (patrz CZYNSZ_DWORZEC i MNOZNIK_ZAKLADU).
// Opisy, ciekawostki i pytania quizowe są niżej, w obiekcie TRESCI (klucz = numer pola).
const POLA = [
    /* 0  */ { nazwa: 'Start', podpis: 'Pobierz 200 zł', typ: 'start', ikona: '⬅️' },
    /* 1  */ { nazwa: 'Lubartów', typ: 'miasto', grupa: 'brazowa', cena: 60, czynsz: 2 },
    /* 2  */ { nazwa: 'Ciekawostka', typ: 'szansa', ikona: '❓' },
    /* 3  */ { nazwa: 'Parczew', typ: 'miasto', grupa: 'brazowa', cena: 60, czynsz: 4 },
    /* 4  */ { nazwa: 'Podatek', typ: 'podatek', ikona: '💸', cena: 200 },
    /* 5  */ { nazwa: 'Lublin Główny', typ: 'dworzec', ikona: '🚉', cena: 200 },
    /* 6  */ { nazwa: 'Biłgoraj', typ: 'miasto', grupa: 'jasnoniebieska', cena: 100, czynsz: 6 },
    /* 7  */ { nazwa: 'Wydarzenie', typ: 'wydarzenie', ikona: '🎪' },
    /* 8  */ { nazwa: 'Krasnystaw', typ: 'miasto', grupa: 'jasnoniebieska', cena: 100, czynsz: 6 },
    /* 9  */ { nazwa: 'Radzyń Podlaski', typ: 'miasto', grupa: 'jasnoniebieska', cena: 120, czynsz: 8 },

    /* 10 */ { nazwa: 'Zamek Lubelski', podpis: 'areszt', typ: 'areszt', ikona: '🏰' },
    /* 11 */ { nazwa: 'Łuków', typ: 'miasto', grupa: 'rozowa', cena: 140, czynsz: 10 },
    /* 12 */ { nazwa: 'Kopalnia Bogdanka', typ: 'zaklad', ikona: '⛏️', cena: 150 },
    /* 13 */ { nazwa: 'Włodawa', typ: 'miasto', grupa: 'rozowa', cena: 140, czynsz: 10 },
    /* 14 */ { nazwa: 'Hrubieszów', typ: 'miasto', grupa: 'rozowa', cena: 160, czynsz: 12 },
    /* 15 */ { nazwa: 'Dęblin', typ: 'dworzec', ikona: '🚉', cena: 200 },
    /* 16 */ { nazwa: 'Biała Podlaska', typ: 'miasto', grupa: 'pomaranczowa', cena: 180, czynsz: 14 },
    /* 17 */ { nazwa: 'Ciekawostka', typ: 'szansa', ikona: '❓' },
    /* 18 */ { nazwa: 'Świdnik', typ: 'miasto', grupa: 'pomaranczowa', cena: 180, czynsz: 14 },
    /* 19 */ { nazwa: 'Łęczna', typ: 'miasto', grupa: 'pomaranczowa', cena: 200, czynsz: 16 },

    /* 20 */ { nazwa: 'Jarmark Jagielloński', typ: 'parking', ikona: '🛍️' },
    /* 21 */ { nazwa: 'Chełm', typ: 'miasto', grupa: 'czerwona', cena: 220, czynsz: 18 },
    /* 22 */ { nazwa: 'Wydarzenie', typ: 'wydarzenie', ikona: '🎪' },
    /* 23 */ { nazwa: 'Puławy', typ: 'miasto', grupa: 'czerwona', cena: 220, czynsz: 18 },
    /* 24 */ { nazwa: 'Nałęczów', typ: 'miasto', grupa: 'czerwona', cena: 240, czynsz: 20 },
    /* 25 */ { nazwa: 'Dworzec Chełm', typ: 'dworzec', ikona: '🚉', cena: 200 },
    /* 26 */ { nazwa: 'Szczebrzeszyn', typ: 'miasto', grupa: 'zolta', cena: 260, czynsz: 22 },
    /* 27 */ { nazwa: 'Kozłówka', typ: 'miasto', grupa: 'zolta', cena: 260, czynsz: 22 },
    /* 28 */ { nazwa: 'Zalew Zemborzycki', typ: 'zaklad', ikona: '🌊', cena: 150 },
    /* 29 */ { nazwa: 'Janowiec', typ: 'miasto', grupa: 'zolta', cena: 280, czynsz: 24 },

    /* 30 */ { nazwa: 'Idź do Zamku', typ: 'idz', ikona: '👮' },
    /* 31 */ { nazwa: 'Zwierzyniec', typ: 'miasto', grupa: 'zielona', cena: 300, czynsz: 26 },
    /* 32 */ { nazwa: 'Lublin – Zamek', typ: 'miasto', grupa: 'zielona', cena: 300, czynsz: 26 },
    /* 33 */ { nazwa: 'Ciekawostka', typ: 'szansa', ikona: '❓' },
    /* 34 */ { nazwa: 'Lublin – Stare Miasto', typ: 'miasto', grupa: 'zielona', cena: 320, czynsz: 28 },
    /* 35 */ { nazwa: 'Dworzec Zamość', typ: 'dworzec', ikona: '🚉', cena: 200 },
    /* 36 */ { nazwa: 'Wydarzenie', typ: 'wydarzenie', ikona: '🎪' },
    /* 37 */ { nazwa: 'Kazimierz Dolny', typ: 'miasto', grupa: 'granatowa', cena: 350, czynsz: 35 },
    /* 38 */ { nazwa: 'Podatek', typ: 'podatek', ikona: '💸', cena: 100 },
    /* 39 */ { nazwa: 'Zamość', typ: 'miasto', grupa: 'granatowa', cena: 400, czynsz: 50 }
];

// ================== TREŚCI POLE PO POLU ==================
// Klucz = numer pola z tablicy POLA.
//   opis         = 1-2 zdania o miejscu (pokazuje się w oknie pola)
//   ciekawostka  = jedno zdanie "Ciekawostka: ..."
//   quizy        = lista pytań (zalecane 3), z których gracz dostaje jedno przy kupnie pola.
//                  Każde pytanie: pytanie, odpowiedzi (3), dobra = numer dobrej odpowiedzi (od 0), wyjasnienie.
//                  Pytania danego pola nie powtarzają się, dopóki wszystkie nie zostaną użyte, więc jeśli ktoś
//                  odpowie źle i nie kupi pola, następny gracz dostanie inne pytanie.
//                  (Stare pole "quiz" z jednym pytaniem też działa.)
//   obraz        = (opcjonalnie) ścieżka do ilustracji, np. 'img/lubartow.jpg' – dodamy w etapie 4
//   zrodlo       = skąd pochodzą informacje. Zaczyna się od "SPRAWDZONE:" (fakt potwierdzony w źródle)
//                  albo "DO SPRAWDZENIA:" (z wiedzy ogólnej – przed zgłoszeniem sprawdź w źródłach i zmień na "SPRAWDZONE:").
//                  To pole nie wyświetla się w grze, służy do README i weryfikacji.
// Wszystkie pytania z pól są też losowane jako pytania do kart i do aresztu.
const TRESCI = {
    /* 1 Lubartów */
    1: {
        opis: 'Miasto nad Wieprzem, na północ od Lublina. Dawna magnacka rezydencja – pałac Sanguszków – jest dziś siedzibą władz powiatu.',
        ciekawostka: 'Miasto lokowano w 1543 roku jako Lewartów. Obecną nazwę nadał mu w 1744 roku król August III, na prośbę Pawła Karola Sanguszki.',
        quizy: [
            {
                pytanie: 'Jak pierwotnie nazywał się Lubartów?',
                odpowiedzi: ['Lewartów', 'Lubertów', 'Lubartowo'],
                dobra: 0,
                wyjasnienie: 'Do 1744 roku miasto nazywało się Lewartów.'
            },
            {
                pytanie: 'Który król nadał miastu nazwę Lubartów w 1744 roku?',
                odpowiedzi: ['Jan III Sobieski', 'August III', 'Zygmunt I Stary'],
                dobra: 1,
                wyjasnienie: 'Obecną nazwę nadał miastu w 1744 roku król August III, na prośbę Pawła Karola Sanguszki.'
            },
            {
                pytanie: 'W którym roku Lubartów lokowano jako Lewartów?',
                odpowiedzi: ['1394', '1543', '1744'],
                dobra: 1,
                wyjasnienie: 'Miasto lokowano w 1543 roku jako Lewartów.'
            }
        ],
        zrodlo: 'SPRAWDZONE: rmf24.pl (Twoje miasto w faktach: Lubartów); powiatlubartowski.pl (historia)'
    },
    /* 3 Parczew */
    3: {
        opis: 'Stolica powiatu parczewskiego na północy województwa. Miasto lokowano w 1401 roku, ale osada istniała tu jeszcze wcześniej.',
        ciekawostka: 'W XVI–XVIII wieku w puszczy parczewskiej rozwijało się pszczelarstwo.',
        quizy: [
            {
                pytanie: 'Który król lokował Parczew w 1401 roku?',
                odpowiedzi: ['Kazimierz Wielki', 'Władysław Jagiełło', 'Zygmunt I Stary'],
                dobra: 1,
                wyjasnienie: 'Parczew lokował w 1401 roku król Władysław Jagiełło.'
            },
            {
                pytanie: 'W którym roku lokowano Parczew?',
                odpowiedzi: ['1401', '1569', '1795'],
                dobra: 0,
                wyjasnienie: 'Parczew lokowano w 1401 roku.'
            },
            {
                pytanie: 'Co rozwijało się w XVI–XVIII wieku w puszczy parczewskiej?',
                odpowiedzi: ['Żegluga', 'Górnictwo', 'Pszczelarstwo'],
                dobra: 2,
                wyjasnienie: 'W puszczy parczewskiej rozwijało się wtedy pszczelarstwo.'
            }
        ],
        zrodlo: 'SPRAWDZONE: lokacja 1401 (ojs.tnkul.pl, Roczniki Humanistyczne; Wikipedia). Pszczelarstwo: tytuł artykułu S. Jopa o puszczy parczewskiej, do sprawdzenia w treści'
    },
    /* 5 Lublin Główny */
    5: {
        opis: 'Główna stacja kolejowa Lublina – dla wielu podróżnych brama do Lubelszczyzny.',
        ciekawostka: 'W Lublinie w 1569 roku podpisano unię lubelską, która połączyła Królestwo Polskie i Wielkie Księstwo Litewskie w jedno państwo – Rzeczpospolitą Obojga Narodów.',
        quizy: [
            {
                pytanie: 'W którym mieście podpisano unię polsko-litewską w 1569 roku?',
                odpowiedzi: ['W Krakowie', 'W Warszawie', 'W Lublinie'],
                dobra: 2,
                wyjasnienie: 'Unię lubelską podpisano w Lublinie w 1569 roku.'
            },
            {
                pytanie: 'W którym roku podpisano unię lubelską?',
                odpowiedzi: ['1410', '1569', '1683'],
                dobra: 1,
                wyjasnienie: 'Unię lubelską podpisano w 1569 roku.'
            },
            {
                pytanie: 'Jakie państwo powstało na mocy unii lubelskiej?',
                odpowiedzi: ['Rzeczpospolita Obojga Narodów', 'Królestwo Kongresowe', 'Wolne Miasto Gdańsk'],
                dobra: 0,
                wyjasnienie: 'Unia lubelska połączyła Królestwo Polskie i Wielkie Księstwo Litewskie w Rzeczpospolitą Obojga Narodów.'
            }
        ],
        zrodlo: 'DO SPRAWDZENIA: unia lubelska 1569 (np. encyklopedia.pwn.pl)'
    },
    /* 6 Biłgoraj */
    6: {
        opis: 'Miasto na Roztoczu nad rzeką Ładą. Przed wojną mieszkało tu wielu Żydów, a miasto opisywał w swoich książkach pisarz Isaac Bashevis Singer.',
        ciekawostka: 'W latach 1917–1921 w Biłgoraju mieszkał Isaac Bashevis Singer, późniejszy laureat Literackiej Nagrody Nobla (1978). Stąd pochodziła jego matka.',
        quizy: [
            {
                pytanie: 'Który późniejszy noblista mieszkał w młodości w Biłgoraju?',
                odpowiedzi: ['Czesław Miłosz', 'Isaac Bashevis Singer', 'Henryk Sienkiewicz'],
                dobra: 1,
                wyjasnienie: 'Singer, laureat Nagrody Nobla z 1978 roku, mieszkał w Biłgoraju w latach 1917–1921.'
            },
            {
                pytanie: 'W którym roku Isaac Bashevis Singer dostał Literacką Nagrodę Nobla?',
                odpowiedzi: ['1958', '1978', '1998'],
                dobra: 1,
                wyjasnienie: 'Singer dostał Nagrodę Nobla w 1978 roku.'
            },
            {
                pytanie: 'Nad jaką rzeką leży Biłgoraj?',
                odpowiedzi: ['Nad Sanem', 'Nad Ładą', 'Nad Narwią'],
                dobra: 1,
                wyjasnienie: 'Biłgoraj leży nad rzeką Ładą.'
            }
        ],
        zrodlo: 'SPRAWDZONE: archiwum.radio.lublin.pl (Warszawa Singera rozpoczęła się w Biłgoraju); forward.com; dzieje.pl'
    },
    /* 8 Krasnystaw */
    8: {
        opis: 'Miasto nad Wieprzem. Prawa miejskie otrzymało w 1394 roku od Władysława Jagiełły, a od 1490 roku było siedzibą biskupów chełmskich.',
        ciekawostka: 'W herbie Krasnegostawu są dwa złote karpie na niebieskim tle.',
        quizy: [
            {
                pytanie: 'Jakie zwierzęta są w herbie Krasnegostawu?',
                odpowiedzi: ['Złoty jeleń', 'Dwa złote karpie', 'Srebrny łabędź'],
                dobra: 1,
                wyjasnienie: 'W herbie Krasnegostawu są dwa złote karpie na niebieskim polu.'
            },
            {
                pytanie: 'Który król nadał Krasnemustawowi prawa miejskie w 1394 roku?',
                odpowiedzi: ['Władysław Jagiełło', 'Kazimierz Wielki', 'Stefan Batory'],
                dobra: 0,
                wyjasnienie: 'Prawa miejskie nadał w 1394 roku Władysław Jagiełło.'
            },
            {
                pytanie: 'Siedzibą jakich biskupów był Krasnystaw od 1490 roku?',
                odpowiedzi: ['Krakowskich', 'Chełmskich', 'Poznańskich'],
                dobra: 1,
                wyjasnienie: 'Od 1490 roku Krasnystaw był siedzibą biskupów chełmskich.'
            }
        ],
        zrodlo: 'SPRAWDZONE: rmf24.pl (Krasnystaw twoim miastem w faktach); greenvelo.pl; Wikipedia'
    },
    /* 9 Radzyń Podlaski */
    9: {
        opis: 'Miasto słynie z pałacu Potockich – rokokowej rezydencji zbudowanej dla Eustachego Potockiego i przebudowanej przez Jakuba Fontanę.',
        ciekawostka: 'W Radzyniu Podlaskim w 1790 roku urodził się skrzypek i kompozytor Karol Lipiński.',
        quizy: [
            {
                pytanie: 'Który architekt nadał rokokowy kształt pałacowi Potockich w Radzyniu Podlaskim?',
                odpowiedzi: ['Tylman z Gameren', 'Jakub Fontana', 'Dominik Merlini'],
                dobra: 1,
                wyjasnienie: 'Rokokowy kształt pałacowi nadał w XVIII wieku Jakub Fontana.'
            },
            {
                pytanie: 'Jaki ród magnacki zbudował pałac w Radzyniu Podlaskim?',
                odpowiedzi: ['Potoccy', 'Radziwiłłowie', 'Zamoyscy'],
                dobra: 0,
                wyjasnienie: 'Pałac zbudowano dla Eustachego Potockiego.'
            },
            {
                pytanie: 'Który skrzypek i kompozytor urodził się w Radzyniu Podlaskim w 1790 roku?',
                odpowiedzi: ['Fryderyk Chopin', 'Henryk Wieniawski', 'Karol Lipiński'],
                dobra: 2,
                wyjasnienie: 'W Radzyniu Podlaskim w 1790 roku urodził się Karol Lipiński.'
            }
        ],
        zrodlo: 'SPRAWDZONE: rmf24.pl; national-geographic.pl (Cuda Polski: Pałac Potockich w Radzyniu Podlaskim). Rok urodzenia Lipińskiego: Wikipedia, do sprawdzenia'
    },
    /* 11 Łuków */
    11: {
        opis: 'Miasto na północy województwa, ośrodek Ziemi Łukowskiej. Osada była grodem już w średniowieczu.',
        ciekawostka: 'Nazwa miasta pojawiła się w dokumentach w 1233 roku. Według jednej z wersji pochodzi od słowa „łuk” – miejsce położone na podmokłym terenie.',
        quizy: [
            {
                pytanie: 'Z którego roku pochodzi najstarsza wzmianka o Łukowie w dokumentach?',
                odpowiedzi: ['1065', '1233', '1469'],
                dobra: 1,
                wyjasnienie: 'Najstarsza wzmianka o Łukowie pochodzi z 1233 roku.'
            },
            {
                pytanie: 'Od czego według jednej z wersji pochodzi nazwa Łuków?',
                odpowiedzi: ['Od słowa „łuk” – miejsca na podmokłym terenie', 'Od imienia księcia Łuka', 'Od cechu łuczników'],
                dobra: 0,
                wyjasnienie: 'Według jednej z wersji nazwa pochodzi od słowa „łuk”, oznaczającego miejsce na podmokłym terenie.'
            },
            {
                pytanie: 'Ośrodkiem jakiej ziemi jest Łuków?',
                odpowiedzi: ['Ziemi Chełmskiej', 'Ziemi Łukowskiej', 'Ziemi Zamojskiej'],
                dobra: 1,
                wyjasnienie: 'Łuków to ośrodek Ziemi Łukowskiej.'
            }
        ],
        zrodlo: 'SPRAWDZONE: wikiwand.com/en/Łuków (wzmianka z 1233 r.)'
    },
    /* 12 Kopalnia Bogdanka */
    12: {
        opis: 'Lubelski Węgiel Bogdanka to jedyna działająca kopalnia węgla kamiennego w regionie, położona koło Łęcznej w Lubelskim Zagłębiu Węglowym.',
        ciekawostka: 'W 2020 roku kopalnia uruchomiła ścianę wydobywczą o długości 7 km, według spółki najdłuższą eksploatowaną na świecie.',
        quizy: [
            {
                pytanie: 'Jaką długość ma ściana wydobywcza uruchomiona w Bogdance w 2020 roku?',
                odpowiedzi: ['70 km', 'ok. 700 m', '7 km'],
                dobra: 2,
                wyjasnienie: 'Ściana o długości 7 km, według spółki najdłuższa eksploatowana na świecie, ruszyła w 2020 roku.'
            },
            {
                pytanie: 'W którym zagłębiu węglowym leży kopalnia Bogdanka?',
                odpowiedzi: ['W Górnośląskim Zagłębiu Węglowym', 'W Lubelskim Zagłębiu Węglowym', 'W Dolnośląskim Zagłębiu Węglowym'],
                dobra: 1,
                wyjasnienie: 'Bogdanka leży w Lubelskim Zagłębiu Węglowym.'
            },
            {
                pytanie: 'Koło którego miasta leży kopalnia Bogdanka?',
                odpowiedzi: ['Koło Zamościa', 'Koło Chełma', 'Koło Łęcznej'],
                dobra: 2,
                wyjasnienie: 'Kopalnia Bogdanka leży koło Łęcznej.'
            }
        ],
        zrodlo: 'SPRAWDZONE: forsal.pl (Kopalnia Bogdanka rozpoczęła eksploatację najdłuższej ściany węgla na świecie); se.pl (jedyna kopalnia w regionie)'
    },
    /* 13 Włodawa */
    13: {
        opis: 'Miasto nad Bugiem, tuż przy granicy z Białorusią. Znane z zespołu dawnych synagog, w którym działa muzeum.',
        ciekawostka: 'Włodawa leży na Pojezierzu Łęczyńsko-Włodawskim, wśród jezior, lasów i torfowisk.',
        quizy: [
            {
                pytanie: 'Nad którą rzeką leży Włodawa?',
                odpowiedzi: ['Nad Wisłą', 'Nad Bugiem', 'Nad Wieprzem'],
                dobra: 1,
                wyjasnienie: 'Włodawa leży nad Bugiem, który wyznacza tu granicę z Białorusią.'
            },
            {
                pytanie: 'Z jakim państwem graniczy Włodawa?',
                odpowiedzi: ['Z Litwą', 'Z Białorusią', 'Ze Słowacją'],
                dobra: 1,
                wyjasnienie: 'Włodawa leży tuż przy granicy z Białorusią.'
            },
            {
                pytanie: 'Na jakim pojezierzu leży Włodawa?',
                odpowiedzi: ['Na Pojezierzu Mazurskim', 'Na Pojezierzu Kaszubskim', 'Na Pojezierzu Łęczyńsko-Włodawskim'],
                dobra: 2,
                wyjasnienie: 'Włodawa leży na Pojezierzu Łęczyńsko-Włodawskim.'
            }
        ],
        zrodlo: 'DO SPRAWDZENIA: synagogi i muzeum we Włodawie, Pojezierze Łęczyńsko-Włodawskie (strona miasta, Wikipedia)'
    },
    /* 14 Hrubieszów */
    14: {
        opis: 'Miasto nad Huczwą, niedaleko granicy z Ukrainą. Z jego dziejami związany jest Stanisław Staszic.',
        ciekawostka: 'W 1816 roku Stanisław Staszic założył w Hrubieszowie Towarzystwo Rolnicze – jedną z pierwszych polskich organizacji tego typu.',
        quizy: [
            {
                pytanie: 'Kto założył w Hrubieszowie Towarzystwo Rolnicze w 1816 roku?',
                odpowiedzi: ['Hugo Kołłątaj', 'Jan Zamoyski', 'Stanisław Staszic'],
                dobra: 2,
                wyjasnienie: 'Towarzystwo Rolnicze w Hrubieszowie założył Stanisław Staszic.'
            },
            {
                pytanie: 'Nad jaką rzeką leży Hrubieszów?',
                odpowiedzi: ['Nad Huczwą', 'Nad Pilicą', 'Nad Odrą'],
                dobra: 0,
                wyjasnienie: 'Hrubieszów leży nad Huczwą.'
            },
            {
                pytanie: 'W którym roku Staszic założył Towarzystwo Rolnicze w Hrubieszowie?',
                odpowiedzi: ['1766', '1816', '1866'],
                dobra: 1,
                wyjasnienie: 'Towarzystwo Rolnicze w Hrubieszowie założono w 1816 roku.'
            }
        ],
        zrodlo: 'DO SPRAWDZENIA: Staszic i Hrubieszowskie Towarzystwo Rolnicze, rok 1816; Huczwa (Wikipedia, muzeum w Hrubieszowie)'
    },
    /* 15 Dęblin */
    15: {
        opis: 'Miasto lotników: mieści się tu Lotnicza Akademia Wojskowa, zwana Szkołą Orląt.',
        ciekawostka: 'W pobliżu Dęblina rzeka Wieprz uchodzi do Wisły.',
        quizy: [
            {
                pytanie: 'Jak potocznie nazywa się szkoła lotnicza w Dęblinie?',
                odpowiedzi: ['Akademia Sokołów', 'Szkoła Jastrzębi', 'Szkoła Orląt'],
                dobra: 2,
                wyjasnienie: 'Dęblińska uczelnia lotnicza jest znana jako Szkoła Orląt.'
            },
            {
                pytanie: 'Jaka uczelnia mieści się w Dęblinie?',
                odpowiedzi: ['Akademia Morska', 'Lotnicza Akademia Wojskowa', 'Akademia Górniczo-Hutnicza'],
                dobra: 1,
                wyjasnienie: 'W Dęblinie mieści się Lotnicza Akademia Wojskowa.'
            },
            {
                pytanie: 'Do jakiej rzeki uchodzi Wieprz w pobliżu Dęblina?',
                odpowiedzi: ['Do Bugu', 'Do Sanu', 'Do Wisły'],
                dobra: 2,
                wyjasnienie: 'W pobliżu Dęblina Wieprz uchodzi do Wisły.'
            }
        ],
        zrodlo: 'DO SPRAWDZENIA: Szkoła Orląt (wsosp.pl / Wikipedia); ujście Wieprza do Wisły'
    },
    /* 16 Biała Podlaska */
    16: {
        opis: 'Miasto na Podlasiu, od XVI wieku związane z rodem Radziwiłłów, którzy ufundowali tu pałac z parkiem.',
        ciekawostka: 'W pobliżu leży Janów Podlaski, znany ze stadniny koni arabskich.',
        quizy: [
            {
                pytanie: 'Który ród magnacki był właścicielem Białej Podlaskiej?',
                odpowiedzi: ['Czartoryscy', 'Zamoyscy', 'Radziwiłłowie'],
                dobra: 2,
                wyjasnienie: 'Biała Podlaska była rezydencją Radziwiłłów.'
            },
            {
                pytanie: 'Z czego słynie Janów Podlaski, położony w pobliżu Białej Podlaskiej?',
                odpowiedzi: ['Z kopalni węgla', 'Ze stadniny koni arabskich', 'Z huty szkła'],
                dobra: 1,
                wyjasnienie: 'Janów Podlaski jest znany ze stadniny koni arabskich.'
            },
            {
                pytanie: 'Na jakiej krainie historycznej leży Biała Podlaska?',
                odpowiedzi: ['Na Mazowszu', 'Na Pomorzu', 'Na Podlasiu'],
                dobra: 2,
                wyjasnienie: 'Biała Podlaska leży na Podlasiu.'
            }
        ],
        zrodlo: 'DO SPRAWDZENIA: Radziwiłłowie w Białej Podlaskiej; stadnina w Janowie Podlaskim (strony miasta, Wikipedia)'
    },
    /* 18 Świdnik */
    18: {
        opis: 'Miasto tuż obok Lublina, znane z zakładów lotniczych, w których produkuje się śmigłowce. Obok działa Port Lotniczy Lublin.',
        ciekawostka: 'W lipcu 1980 roku strajki w Świdniku i Lublinie (Lubelski Lipiec) były sygnałem do strajków na Wybrzeżu i powstania Solidarności.',
        quizy: [
            {
                pytanie: 'Co produkuje się m.in. w zakładach lotniczych w Świdniku?',
                odpowiedzi: ['Statki', 'Śmigłowce', 'Lokomotywy'],
                dobra: 1,
                wyjasnienie: 'W Świdniku od dziesięcioleci produkuje się śmigłowce.'
            },
            {
                pytanie: 'W którym roku w Świdniku i Lublinie wybuchły strajki zwane Lubelskim Lipcem?',
                odpowiedzi: ['1970', '1980', '1989'],
                dobra: 1,
                wyjasnienie: 'Lubelski Lipiec to strajki z lipca 1980 roku.'
            },
            {
                pytanie: 'Co działa obok Świdnika i obsługuje Lublin?',
                odpowiedzi: ['Port morski', 'Port Lotniczy Lublin', 'Port rzeczny'],
                dobra: 1,
                wyjasnienie: 'Obok Świdnika działa Port Lotniczy Lublin.'
            }
        ],
        zrodlo: 'SPRAWDZONE: Lubelski Lipiec 1980 (Partyka, yadda.icm.edu.pl). DO SPRAWDZENIA: śmigłowce i lotnisko (strona miasta / PZL-Świdnik)'
    },
    /* 19 Łęczna */
    19: {
        opis: 'Miasto na Pojezierzu Łęczyńsko-Włodawskim. W pobliżu działa kopalnia Bogdanka, która ukształtowała rozwój okolicy.',
        ciekawostka: 'W Łęcznej gra piłkarski klub Górnik Łęczna, związany z tutejszym górnictwem.',
        quizy: [
            {
                pytanie: 'Która kopalnia działa w pobliżu Łęcznej?',
                odpowiedzi: ['Budryk', 'Bogdanka', 'Bełchatów'],
                dobra: 1,
                wyjasnienie: 'W pobliżu Łęcznej działa kopalnia Bogdanka.'
            },
            {
                pytanie: 'Jaki klub piłkarski gra w Łęcznej?',
                odpowiedzi: ['Lech Łęczna', 'Wisła Łęczna', 'Górnik Łęczna'],
                dobra: 2,
                wyjasnienie: 'W Łęcznej gra Górnik Łęczna, związany z tutejszym górnictwem.'
            },
            {
                pytanie: 'Na jakim pojezierzu leży Łęczna?',
                odpowiedzi: ['Na Pojezierzu Suwalskim', 'Na Pojezierzu Łęczyńsko-Włodawskim', 'Na Pojezierzu Drawskim'],
                dobra: 1,
                wyjasnienie: 'Łęczna leży na Pojezierzu Łęczyńsko-Włodawskim.'
            }
        ],
        zrodlo: 'DO SPRAWDZENIA: Łęczna – Pojezierze Łęczyńsko-Włodawskie, Górnik Łęczna (strona miasta, Wikipedia)'
    },
    /* 20 Jarmark Jagielloński (bez quizu) */
    20: {
        opis: 'Coroczny jarmark w Lublinie nawiązuje do dawnych jarmarków, dzięki którym miasto słynęło jako ośrodek handlu.',
        ciekawostka: 'Lublin jest nazywany stolicą Lubelszczyzny i leży na styku kultur Zachodu i Wschodu.',
        zrodlo: 'DO SPRAWDZENIA: Jarmark Jagielloński (lublin.eu); sformułowania o handlu i styku kultur do uzasadnienia źródłem'
    },
    /* 21 Chełm */
    21: {
        opis: 'Miasto ze słynnymi Podziemiami Kredowymi – siecią tuneli wydrążonych w kredzie pod wzgórzem.',
        ciekawostka: 'Na Górze Chełmskiej stoi bazylika Narodzenia Najświętszej Maryi Panny, a w miejskiej legendzie pojawia się Biała Dama.',
        quizy: [
            {
                pytanie: 'W jakiej skale wydrążono słynne podziemia w Chełmie?',
                odpowiedzi: ['W granicie', 'W kredzie', 'W piaskowcu'],
                dobra: 1,
                wyjasnienie: 'Chełmskie podziemia wydrążono w kredzie.'
            },
            {
                pytanie: 'Jak nazywa się wzgórze w Chełmie, na którym stoi bazylika?',
                odpowiedzi: ['Łysa Góra', 'Góra Chełmska', 'Góra Świętej Anny'],
                dobra: 1,
                wyjasnienie: 'Bazylika Narodzenia Najświętszej Maryi Panny stoi na Górze Chełmskiej.'
            },
            {
                pytanie: 'Jaka postać pojawia się w chełmskiej legendzie?',
                odpowiedzi: ['Czarny Rycerz', 'Złota Rybka', 'Biała Dama'],
                dobra: 2,
                wyjasnienie: 'W miejskiej legendzie Chełma pojawia się Biała Dama.'
            }
        ],
        zrodlo: 'DO SPRAWDZENIA: Chełmskie Podziemia Kredowe, bazylika i legenda Białej Damy (chelm.pl, Wikipedia)'
    },
    /* 23 Puławy */
    23: {
        opis: 'Miasto nad Wisłą. W XVIII wieku należało do Czartoryskich, którzy wznieśli tu pałac i park.',
        ciekawostka: 'W puławskiej Świątyni Sybilli Izabela Czartoryska otworzyła muzeum, uważane za pierwsze polskie.',
        quizy: [
            {
                pytanie: 'Jaka rodzina magnacka miała rezydencję w Puławach?',
                odpowiedzi: ['Radziwiłłowie', 'Czartoryscy', 'Sanguszkowie'],
                dobra: 1,
                wyjasnienie: 'Puławy były w XVIII wieku rezydencją Czartoryskich.'
            },
            {
                pytanie: 'Nad którą rzeką leżą Puławy?',
                odpowiedzi: ['Nad Wieprzem', 'Nad Wisłą', 'Nad Bugiem'],
                dobra: 1,
                wyjasnienie: 'Puławy leżą nad Wisłą.'
            },
            {
                pytanie: 'Kto otworzył muzeum w puławskiej Świątyni Sybilli?',
                odpowiedzi: ['Maria Skłodowska', 'Izabela Czartoryska', 'Helena Modrzejewska'],
                dobra: 1,
                wyjasnienie: 'Muzeum w Świątyni Sybilli otworzyła Izabela Czartoryska.'
            }
        ],
        zrodlo: 'SPRAWDZONE: Czartoryscy w Puławach w XVIII w. (czasopisma.pan.pl). DO SPRAWDZENIA: Świątynia Sybilli jako pierwsze muzeum'
    },
    /* 24 Nałęczów */
    24: {
        opis: 'Uzdrowisko z parkiem zdrojowym i pałacem Małachowskich, znane z wód mineralnych.',
        ciekawostka: 'W Nałęczowie często odpoczywał Bolesław Prus, a w mieście działa jego muzeum.',
        quizy: [
            {
                pytanie: 'Który pisarz, autor „Lalki”, często odpoczywał w Nałęczowie?',
                odpowiedzi: ['Henryk Sienkiewicz', 'Stefan Żeromski', 'Bolesław Prus'],
                dobra: 2,
                wyjasnienie: '„Lalkę” napisał Bolesław Prus, związany z Nałęczowem.'
            },
            {
                pytanie: 'Jaką miejscowością jest Nałęczów?',
                odpowiedzi: ['Portem morskim', 'Uzdrowiskiem', 'Miastem górniczym'],
                dobra: 1,
                wyjasnienie: 'Nałęczów to uzdrowisko z parkiem zdrojowym.'
            },
            {
                pytanie: 'Czyje muzeum działa w Nałęczowie?',
                odpowiedzi: ['Adama Mickiewicza', 'Jana Matejki', 'Bolesława Prusa'],
                dobra: 2,
                wyjasnienie: 'W Nałęczowie działa muzeum Bolesława Prusa.'
            }
        ],
        zrodlo: 'DO SPRAWDZENIA: Prus w Nałęczowie, Muzeum Bolesława Prusa, pałac Małachowskich (naleczow.pl)'
    },
    /* 25 Dworzec Chełm */
    25: {
        opis: 'Stacja kolejowa w Chełmie, mieście położonym niedaleko granicy z Ukrainą.',
        ciekawostka: 'Województwo lubelskie graniczy na wschodzie z Ukrainą i Białorusią.',
        quizy: [
            {
                pytanie: 'Z jakimi państwami graniczy na wschodzie województwo lubelskie?',
                odpowiedzi: ['Z Litwą i Łotwą', 'Z Ukrainą i Białorusią', 'Z Czechami i Słowacją'],
                dobra: 1,
                wyjasnienie: 'Na wschodzie województwo lubelskie sąsiaduje z Ukrainą i Białorusią.'
            },
            {
                pytanie: 'Niedaleko granicy z którym państwem leży Chełm?',
                odpowiedzi: ['Z Czechami', 'Z Niemcami', 'Z Ukrainą'],
                dobra: 2,
                wyjasnienie: 'Chełm leży niedaleko granicy z Ukrainą.'
            },
            {
                pytanie: 'Z którym z tych państw NIE graniczy województwo lubelskie?',
                odpowiedzi: ['Z Ukrainą', 'Z Niemcami', 'Z Białorusią'],
                dobra: 1,
                wyjasnienie: 'Województwo lubelskie graniczy z Ukrainą i Białorusią, ale nie z Niemcami.'
            }
        ],
        zrodlo: 'DO SPRAWDZENIA: granice województwa lubelskiego (Wikipedia)'
    },
    /* 26 Szczebrzeszyn */
    26: {
        opis: 'Miasteczko na Roztoczu, znane z wiersza Jana Brzechwy o chrząszczu.',
        ciekawostka: '„W Szczebrzeszynie chrząszcz brzmi w trzcinie” – ten trudny do wymówienia zwrot pochodzi z wiersza „Chrząszcz”, a w mieście stoi pomnik chrząszcza.',
        quizy: [
            {
                pytanie: 'Kto napisał wiersz „Chrząszcz” o Szczebrzeszynie?',
                odpowiedzi: ['Julian Tuwim', 'Jan Brzechwa', 'Jan Kochanowski'],
                dobra: 1,
                wyjasnienie: 'Wiersz „Chrząszcz” napisał Jan Brzechwa.'
            },
            {
                pytanie: 'Jaki owad ma pomnik w Szczebrzeszynie?',
                odpowiedzi: ['Motyl', 'Chrząszcz', 'Pszczoła'],
                dobra: 1,
                wyjasnienie: 'W Szczebrzeszynie stoi pomnik chrząszcza.'
            },
            {
                pytanie: 'Na jakiej krainie leży Szczebrzeszyn?',
                odpowiedzi: ['Na Kaszubach', 'Na Kurpiach', 'Na Roztoczu'],
                dobra: 2,
                wyjasnienie: 'Szczebrzeszyn to miasteczko na Roztoczu.'
            }
        ],
        zrodlo: 'DO SPRAWDZENIA: Brzechwa „Chrząszcz”, pomnik chrząszcza w Szczebrzeszynie (strona miasta)'
    },
    /* 27 Kozłówka */
    27: {
        opis: 'Pałac Zamoyskich w Kozłówce, niedaleko Lubartowa. Dziś mieści się w nim muzeum z zachowanymi wnętrzami rezydencji.',
        ciekawostka: 'W dawnej wozowni działa Galeria Sztuki Socrealistycznej – rzadka w Polsce kolekcja z czasów PRL.',
        quizy: [
            {
                pytanie: 'Jaki rodzaj sztuki pokazuje galeria w dawnej wozowni pałacu w Kozłówce?',
                odpowiedzi: ['Impresjonizm', 'Pop-art', 'Socrealizm'],
                dobra: 2,
                wyjasnienie: 'W Kozłówce można zobaczyć Galerię Sztuki Socrealistycznej.'
            },
            {
                pytanie: 'Który ród był właścicielem pałacu w Kozłówce?',
                odpowiedzi: ['Sanguszkowie', 'Czartoryscy', 'Zamoyscy'],
                dobra: 2,
                wyjasnienie: 'Pałac w Kozłówce należał do Zamoyskich.'
            },
            {
                pytanie: 'Koło jakiego miasta leży Kozłówka?',
                odpowiedzi: ['Koło Zamościa', 'Koło Lubartowa', 'Koło Chełma'],
                dobra: 1,
                wyjasnienie: 'Kozłówka leży niedaleko Lubartowa.'
            }
        ],
        zrodlo: 'DO SPRAWDZENIA: Muzeum Zamoyskich w Kozłówce, Galeria Sztuki Socrealistycznej (muzeumzamoyskich.pl)'
    },
    /* 28 Zalew Zemborzycki */
    28: {
        opis: 'Sztuczny zbiornik na rzece Bystrzycy, ok. 7 km od centrum Lublina, o powierzchni ok. 280 ha.',
        ciekawostka: 'Zalew powstał w 1974 roku. Dziś to popularne miejsce wypoczynku mieszkańców Lublina.',
        quizy: [
            {
                pytanie: 'Na której rzece powstał Zalew Zemborzycki?',
                odpowiedzi: ['Na Wieprzu', 'Na Bystrzycy', 'Na Bugu'],
                dobra: 1,
                wyjasnienie: 'Zalew Zemborzycki powstał w 1974 roku na rzece Bystrzycy.'
            },
            {
                pytanie: 'W którym roku powstał Zalew Zemborzycki?',
                odpowiedzi: ['1954', '1974', '1994'],
                dobra: 1,
                wyjasnienie: 'Zalew Zemborzycki powstał w 1974 roku.'
            },
            {
                pytanie: 'Jaką powierzchnię ma Zalew Zemborzycki?',
                odpowiedzi: ['ok. 28 ha', 'ok. 280 ha', 'ok. 2800 ha'],
                dobra: 1,
                wyjasnienie: 'Zalew ma ok. 280 ha powierzchni.'
            }
        ],
        zrodlo: 'SPRAWDZONE: lublin.wody.gov.pl (dokumentacja zbiornika: 1974, Bystrzyca, 280 ha); czasopisma.pan.pl. Wypoczynek: do sprawdzenia'
    },
    /* 29 Janowiec */
    29: {
        opis: 'Renesansowy zamek na skarpie nad Wisłą, dziś muzeum. Z jego murów roztacza się widok na dolinę rzeki.',
        ciekawostka: 'Po drugiej stronie Wisły leży Kazimierz Dolny, który z zamku w Janowcu widać z daleka.',
        quizy: [
            {
                pytanie: 'Nad jaką rzeką stoi zamek w Janowcu?',
                odpowiedzi: ['Nad Narwią', 'Nad Sanem', 'Nad Wisłą'],
                dobra: 2,
                wyjasnienie: 'Zamek w Janowcu stoi na skarpie nad Wisłą.'
            },
            {
                pytanie: 'W jakim stylu zbudowano zamek w Janowcu?',
                odpowiedzi: ['W gotyckim', 'W renesansowym', 'W modernistycznym'],
                dobra: 1,
                wyjasnienie: 'Zamek w Janowcu jest renesansowy.'
            },
            {
                pytanie: 'Które miasteczko leży po drugiej stronie Wisły naprzeciw Janowca?',
                odpowiedzi: ['Zamość', 'Biłgoraj', 'Kazimierz Dolny'],
                dobra: 2,
                wyjasnienie: 'Po drugiej stronie Wisły leży Kazimierz Dolny.'
            }
        ],
        zrodlo: 'DO SPRAWDZENIA: zamek w Janowcu (zamek-janowiec.pl, Wikipedia); widok na Kazimierz Dolny do sprawdzenia'
    },
    /* 31 Zwierzyniec */
    31: {
        opis: 'Miasto na Roztoczu z siedzibą Roztoczańskiego Parku Narodowego.',
        ciekawostka: 'W parku żyją konie z rasy konik polski. Park utworzono w 1974 roku.',
        quizy: [
            {
                pytanie: 'W którym roku utworzono Roztoczański Park Narodowy?',
                odpowiedzi: ['1948', '1974', '1992'],
                dobra: 1,
                wyjasnienie: 'Park utworzono rozporządzeniem Rady Ministrów z 10 maja 1974 roku.'
            },
            {
                pytanie: 'Który park narodowy ma siedzibę w Zwierzyńcu?',
                odpowiedzi: ['Poleski Park Narodowy', 'Białowieski Park Narodowy', 'Roztoczański Park Narodowy'],
                dobra: 2,
                wyjasnienie: 'W Zwierzyńcu ma siedzibę Roztoczański Park Narodowy.'
            },
            {
                pytanie: 'Jaka rasa koni żyje w Roztoczańskim Parku Narodowym?',
                odpowiedzi: ['Arab', 'Konik polski', 'Fryz'],
                dobra: 1,
                wyjasnienie: 'W parku żyją konie rasy konik polski.'
            }
        ],
        zrodlo: 'SPRAWDZONE: eli.gov.pl (rozporządzenie z 10.05.1974); Wikipedia (Roztocze National Park: siedziba w Zwierzyńcu, koniki polskie)'
    },
    /* 32 Lublin – Zamek */
    32: {
        opis: 'Zamek Lubelski z kaplicą Trójcy Świętej, zdobioną bizantyjsko-ruskimi freskami z 1418 roku.',
        ciekawostka: 'W czasie II wojny światowej zamek był więzieniem gestapo, a po wojnie więzieniem UB. Dziś mieści się w nim muzeum.',
        quizy: [
            {
                pytanie: 'Jakie freski zdobią kaplicę Trójcy Świętej na Zamku Lubelskim?',
                odpowiedzi: ['Secesyjne', 'Barokowe włoskie', 'Bizantyjsko-ruskie'],
                dobra: 2,
                wyjasnienie: 'Kaplicę zdobią freski w stylu bizantyjsko-ruskim.'
            },
            {
                pytanie: 'Jak nazywa się kaplica na Zamku Lubelskim ze słynnymi freskami?',
                odpowiedzi: ['Kaplica Zygmuntowska', 'Kaplica Trójcy Świętej', 'Kaplica Czaszek'],
                dobra: 1,
                wyjasnienie: 'To kaplica Trójcy Świętej.'
            },
            {
                pytanie: 'Czym zamek lubelski był w czasie II wojny światowej?',
                odpowiedzi: ['Szpitalem polowym', 'Szkołą wojskową', 'Więzieniem gestapo'],
                dobra: 2,
                wyjasnienie: 'W czasie II wojny światowej zamek był więzieniem gestapo.'
            }
        ],
        zrodlo: 'SPRAWDZONE: więzienie gestapo i UB (Partyka, yadda.icm.edu.pl). DO SPRAWDZENIA: freski z 1418 r. i nazwa kaplicy (Muzeum Narodowe w Lublinie)'
    },
    /* 34 Lublin – Stare Miasto */
    34: {
        opis: 'Zabytkowe serce Lublina: Rynek, wąskie uliczki i Brama Krakowska, która łączy Stare Miasto z Krakowskim Przedmieściem.',
        ciekawostka: 'Od 1578 roku w Lublinie zasiadał Trybunał Koronny – najwyższy sąd szlachecki dla Małopolski.',
        quizy: [
            {
                pytanie: 'Jak nazywa się brama łącząca lubelskie Stare Miasto z Krakowskim Przedmieściem?',
                odpowiedzi: ['Brama Floriańska', 'Brama Krakowska', 'Brama Opatowska'],
                dobra: 1,
                wyjasnienie: 'To Brama Krakowska, jeden z symboli Lublina.'
            },
            {
                pytanie: 'Który sąd zasiadał w Lublinie od 1578 roku?',
                odpowiedzi: ['Sąd Najwyższy', 'Trybunał Stanu', 'Trybunał Koronny'],
                dobra: 2,
                wyjasnienie: 'Od 1578 roku w Lublinie zasiadał Trybunał Koronny.'
            },
            {
                pytanie: 'Dla jakiej części kraju Trybunał Koronny w Lublinie był najwyższym sądem szlacheckim?',
                odpowiedzi: ['Dla Mazowsza', 'Dla Małopolski', 'Dla Pomorza'],
                dobra: 1,
                wyjasnienie: 'Trybunał w Lublinie był najwyższym sądem szlacheckim dla Małopolski.'
            }
        ],
        zrodlo: 'DO SPRAWDZENIA: Brama Krakowska, Trybunał Koronny 1578 (lublin.eu, Wikipedia)'
    },
    /* 35 Dworzec Zamość */
    35: {
        opis: 'Stacja kolejowa w Zamościu – mieście wpisanym na listę światowego dziedzictwa UNESCO.',
        ciekawostka: 'Zamość założył w 1580 roku kanclerz Jan Zamoyski.',
        quizy: [
            {
                pytanie: 'Który kanclerz założył Zamość?',
                odpowiedzi: ['Stefan Batory', 'Jan III Sobieski', 'Jan Zamoyski'],
                dobra: 2,
                wyjasnienie: 'Zamość założył kanclerz i hetman Jan Zamoyski.'
            },
            {
                pytanie: 'W którym roku Jan Zamoyski założył Zamość?',
                odpowiedzi: ['1480', '1580', '1680'],
                dobra: 1,
                wyjasnienie: 'Zamość założono w 1580 roku.'
            },
            {
                pytanie: 'Na liście jakiej organizacji światowego dziedzictwa jest Zamość?',
                odpowiedzi: ['WHO', 'UNESCO', 'NATO'],
                dobra: 1,
                wyjasnienie: 'Zamość jest wpisany na listę światowego dziedzictwa UNESCO.'
            }
        ],
        zrodlo: 'DO SPRAWDZENIA: założenie Zamościa w 1580 r., wpis na listę UNESCO (zamosc.pl, UNESCO)'
    },
    /* 37 Kazimierz Dolny */
    37: {
        opis: 'Malownicze miasteczko nad Wisłą z renesansowymi kamienicami Przybyłów, Wzgórzem Trzech Krzyży i ruinami zamku.',
        ciekawostka: 'Symbolem miasteczka jest kogut kazimierski – wypiek w kształcie koguta.',
        quizy: [
            {
                pytanie: 'Jaki wypiek jest symbolem Kazimierza Dolnego?',
                odpowiedzi: ['Obwarzanek', 'Rogal świętomarciński', 'Kogut'],
                dobra: 2,
                wyjasnienie: 'To kogut kazimierski.'
            },
            {
                pytanie: 'Nad którą rzeką leży Kazimierz Dolny?',
                odpowiedzi: ['Nad Narwią', 'Nad Wisłą', 'Nad Wartą'],
                dobra: 1,
                wyjasnienie: 'Kazimierz Dolny leży nad Wisłą.'
            },
            {
                pytanie: 'Jak nazywa się wzgórze z krzyżami w Kazimierzu Dolnym?',
                odpowiedzi: ['Góra Kalwaria', 'Krzyżowa Góra', 'Wzgórze Trzech Krzyży'],
                dobra: 2,
                wyjasnienie: 'To Wzgórze Trzech Krzyży.'
            }
        ],
        zrodlo: 'DO SPRAWDZENIA: kamienice Przybyłów, Wzgórze Trzech Krzyży, kogut kazimierski (kazimierzdolny.pl)'
    },
    /* 39 Zamość */
    39: {
        opis: '„Padwa Północy” – renesansowe miasto idealne zaprojektowane przez Bernarda Moranda dla Jana Zamoyskiego i wpisane na listę UNESCO.',
        ciekawostka: 'Na Listę światowego dziedzictwa UNESCO Zamość wpisano w 1992 roku.',
        quizy: [
            {
                pytanie: 'Który włoski architekt zaprojektował Zamość?',
                odpowiedzi: ['Jakub Fontana', 'Tylman z Gameren', 'Bernardo Morando'],
                dobra: 2,
                wyjasnienie: 'Zamość zaprojektował Bernardo Morando na zlecenie Jana Zamoyskiego.'
            },
            {
                pytanie: 'Jak nazywany jest Zamość?',
                odpowiedzi: ['Wenecją Północy', 'Perłą Bałtyku', 'Padwą Północy'],
                dobra: 2,
                wyjasnienie: 'Zamość nazywany jest „Padwą Północy”.'
            },
            {
                pytanie: 'W którym roku Zamość wpisano na Listę światowego dziedzictwa UNESCO?',
                odpowiedzi: ['1972', '1992', '2012'],
                dobra: 1,
                wyjasnienie: 'Zamość wpisano na Listę UNESCO w 1992 roku.'
            }
        ],
        zrodlo: 'DO SPRAWDZENIA: Zamość, Bernardo Morando, wpis UNESCO 1992 (whc.unesco.org, zamosc.pl)'
    }
};

// ================== PYTANIA DO KART ==================
// Pytania, które gracz dostaje PRZED odkryciem karty ze stosu. Pytania nie są związane z konkretną kartą:
// o tym, czy gracz dostanie kartę pozytywną czy negatywną, decyduje tylko to, czy odpowie dobrze.
// Do puli każdego stosu dochodzą też wszystkie pytania z pól (TRESCI).
// Format: { pytanie, odpowiedzi: [3 odpowiedzi], dobra: numer od 0, wyjasnienie, zrodlo }
// szansa = stos "Ciekawostka", wydarzenie = stos "Wydarzenie".
const PYTANIA = {
    szansa: [
        {
            pytanie: 'W którym roku podpisano unię lubelską, łączącą Koronę i Litwę?',
            odpowiedzi: ['1410', '1569', '1683'],
            dobra: 1,
            wyjasnienie: 'W 1569 roku w Lublinie podpisano unię polsko-litewską, która połączyła Koronę i Litwę w Rzeczpospolitą Obojga Narodów.',
            zrodlo: 'DO SPRAWDZENIA: unia lubelska 1569 (np. encyklopedia.pwn.pl)'
        },
        {
            pytanie: 'Jak nazywał się Lubartów do 1744 roku?',
            odpowiedzi: ['Lubertów', 'Lewartów', 'Lubartowo'],
            dobra: 1,
            wyjasnienie: 'Miasto lokowano w 1543 roku jako Lewartów. Obecną nazwę nadano mu w 1744 roku.',
            zrodlo: 'SPRAWDZONE: rmf24.pl (Twoje miasto w faktach: Lubartów); powiatlubartowski.pl'
        },
        {
            pytanie: 'W którym mieście ma siedzibę Roztoczański Park Narodowy?',
            odpowiedzi: ['W Chełmie', 'W Zwierzyńcu', 'W Biłgoraju'],
            dobra: 1,
            wyjasnienie: 'Roztoczański Park Narodowy utworzono w 1974 roku. Jego siedziba jest w Zwierzyńcu, a w parku żyją konie rasy konik polski.',
            zrodlo: 'SPRAWDZONE: eli.gov.pl (rozporządzenie z 10.05.1974); Wikipedia (Roztocze National Park)'
        },
        {
            pytanie: 'W którym roku powstał Zalew Zemborzycki w Lublinie?',
            odpowiedzi: ['1954', '1974', '1994'],
            dobra: 1,
            wyjasnienie: 'Zalew Zemborzycki powstał w 1974 roku na rzece Bystrzycy i ma ok. 280 ha powierzchni.',
            zrodlo: 'SPRAWDZONE: lublin.wody.gov.pl (dokumentacja zbiornika); czasopisma.pan.pl'
        },
        {
            pytanie: 'Jaką długość ma ściana wydobywcza uruchomiona w kopalni Bogdanka w 2020 roku?',
            odpowiedzi: ['7 km', '700 m', '70 km'],
            dobra: 0,
            wyjasnienie: 'W 2020 roku kopalnia Bogdanka uruchomiła ścianę o długości 7 km, według spółki najdłuższą eksploatowaną na świecie.',
            zrodlo: 'SPRAWDZONE: forsal.pl (Kopalnia Bogdanka rozpoczęła eksploatację najdłuższej ściany węgla na świecie)'
        },
        {
            pytanie: 'W którym roku Isaac Bashevis Singer dostał Literacką Nagrodę Nobla?',
            odpowiedzi: ['1958', '1978', '1998'],
            dobra: 1,
            wyjasnienie: 'Singer dostał Nagrodę Nobla w 1978 roku. W latach 1917–1921 mieszkał w Biłgoraju.',
            zrodlo: 'SPRAWDZONE: archiwum.radio.lublin.pl (Warszawa Singera rozpoczęła się w Biłgoraju); forward.com'
        },
        {
            pytanie: 'Kto jest autorem wiersza „Chrząszcz”, w którym pada nazwa Szczebrzeszyna?',
            odpowiedzi: ['Julian Tuwim', 'Jan Brzechwa', 'Jan Kochanowski'],
            dobra: 1,
            wyjasnienie: '„W Szczebrzeszynie chrząszcz brzmi w trzcinie” – tak zaczyna się wiersz Jana Brzechwy „Chrząszcz”.',
            zrodlo: 'DO SPRAWDZENIA: Brzechwa „Chrząszcz” (np. wolnelektury.pl)'
        },
        {
            pytanie: 'Który kanclerz założył Zamość?',
            odpowiedzi: ['Stefan Batory', 'Jan Zamoyski', 'Jan III Sobieski'],
            dobra: 1,
            wyjasnienie: 'Zamość, zwany „Padwą Północy”, założył w 1580 roku kanclerz Jan Zamoyski, a zaprojektował Bernardo Morando.',
            zrodlo: 'DO SPRAWDZENIA: założenie Zamościa w 1580 r., Bernardo Morando (zamosc.pl, UNESCO)'
        }
    ],
    wydarzenie: [
        {
            pytanie: 'Która rzeka przepływa przez Lublin?',
            odpowiedzi: ['Narew', 'Bystrzyca', 'Warta'],
            dobra: 1,
            wyjasnienie: 'Przez Lublin płynie Bystrzyca.',
            zrodlo: 'DO SPRAWDZENIA: Bystrzyca w Lublinie (Wikipedia)'
        },
        {
            pytanie: 'Które z tych miast leży nad Bugiem?',
            odpowiedzi: ['Puławy', 'Włodawa', 'Zamość'],
            dobra: 1,
            wyjasnienie: 'Włodawa leży nad Bugiem, który wyznacza tu granicę z Białorusią.',
            zrodlo: 'DO SPRAWDZENIA: Włodawa nad Bugiem (Wikipedia)'
        },
        {
            pytanie: 'Nad którą rzeką leży Kazimierz Dolny?',
            odpowiedzi: ['Nad Wisłą', 'Nad Wieprzem', 'Nad Sanem'],
            dobra: 0,
            wyjasnienie: 'Kazimierz Dolny leży nad Wisłą.',
            zrodlo: 'DO SPRAWDZENIA: Kazimierz Dolny nad Wisłą (Wikipedia)'
        },
        {
            pytanie: 'Który pisarz, autor „Lalki”, często odpoczywał w Nałęczowie?',
            odpowiedzi: ['Bolesław Prus', 'Henryk Sienkiewicz', 'Stefan Żeromski'],
            dobra: 0,
            wyjasnienie: '„Lalkę” napisał Bolesław Prus, który często odpoczywał w Nałęczowie.',
            zrodlo: 'DO SPRAWDZENIA: Prus w Nałęczowie (naleczow.pl)'
        },
        {
            pytanie: 'Jak nazywa się park narodowy z siedzibą w Zwierzyńcu?',
            odpowiedzi: ['Poleski Park Narodowy', 'Roztoczański Park Narodowy', 'Wigierski Park Narodowy'],
            dobra: 1,
            wyjasnienie: 'W Zwierzyńcu ma siedzibę Roztoczański Park Narodowy.',
            zrodlo: 'SPRAWDZONE: Wikipedia (Roztocze National Park: siedziba w Zwierzyńcu)'
        },
        {
            pytanie: 'Jak nazywa się brama łącząca lubelskie Stare Miasto z Krakowskim Przedmieściem?',
            odpowiedzi: ['Brama Floriańska', 'Brama Opatowska', 'Brama Krakowska'],
            dobra: 2,
            wyjasnienie: 'To Brama Krakowska, jeden z symboli Lublina.',
            zrodlo: 'DO SPRAWDZENIA: Brama Krakowska (lublin.eu)'
        },
        {
            pytanie: 'Z jakim miastem kojarzy się cebularz?',
            odpowiedzi: ['Z Gdańskiem', 'Z Lublinem', 'Z Poznaniem'],
            dobra: 1,
            wyjasnienie: 'Cebularz lubelski pochodzi z Lublina.',
            zrodlo: 'DO SPRAWDZENIA: cebularz lubelski (lublin.eu, Wikipedia)'
        },
        {
            pytanie: 'W którym mieście działa Lotnicza Akademia Wojskowa, zwana Szkołą Orląt?',
            odpowiedzi: ['W Dęblinie', 'W Zamościu', 'W Chełmie'],
            dobra: 0,
            wyjasnienie: 'Szkoła Orląt działa w Dęblinie.',
            zrodlo: 'DO SPRAWDZENIA: Lotnicza Akademia Wojskowa w Dęblinie (wsosp.pl)'
        }
    ]
};

// ================== KARTY ==================
// Karty działają jak w klasycznym Monopoly: "Ciekawostka" to odpowiednik Szansy, "Wydarzenie" – Kasy społecznej.
// Przebieg: gracz odkrywa stos → NAJPIERW dostaje pytanie (PYTANIA + pytania z pól) →
//   dobra odpowiedź = jedna karta z talii "dobre" (zawsze pozytywna, zielona),
//   zła odpowiedź   = jedna karta z talii "zle" (zawsze negatywna, czerwona).
// Karty są losowane bez powtórzeń do przetasowania talii.
//
// Każda karta to obiekt: { tekst, ...efekty }. Efekty (można łączyć):
//   kasa      = + gracz dostaje z banku, − gracz płaci bankowi
//   zaPole    = kwota za każde pole gracza (np. 15 = dostaje 15 zł za pole, −25 = płaci 25 zł za pole)
//   odKazdego = każdy inny gracz płaci temu graczowi tyle zł
//   doKazdego = ten gracz płaci każdemu innemu graczowi tyle zł
//   idzNa     = numer pola, na które idzie gracz (do przodu, mijając Start dostaje premię; 0 = Start)
//   cofnij    = cofnięcie o tyle pól (bez premii za Start); potem działa pole, na którym gracz stanął
//   areszt    = true: gracz idzie do aresztu
//   ochrona   = true: gracz zachowuje kartę wyjścia z aresztu (zużywa się, gdy miałby trafić do aresztu)
//   akcja     = własna funkcja async (g) => { ... }
// Zasada: w talii "dobre" tylko pozytywne efekty, w talii "zle" tylko negatywne.
const KARTY = {
    // ---------- Ciekawostka (odpowiednik Szansy) ----------
    szansa: {
        dobre: [
            { tekst: 'Wyruszasz w podróż po Lubelszczyźnie. Idź na Start i pobierz 200 zł.', idzNa: 0 },
            { tekst: 'Bank wypłaca Ci dywidendę.', kasa: 50 },
            { tekst: 'Wygrywasz regaty na Zalewie Zemborzyckim. Odbierasz nagrodę.', kasa: 80 },
            { tekst: 'Karta wyjścia z aresztu. Zachowaj ją na później.', ochrona: true },
            { tekst: 'Zwrot nadpłaconego podatku.', kasa: 20 },
            { tekst: 'Premia za dbałość o zabytki: dostajesz 15 zł za każde swoje pole.', zaPole: 15 },
            { tekst: 'Wygrywasz konkurs na najlepszego cebularza lubelskiego! Każdy gracz płaci Ci za degustację.', odKazdego: 10 },
            { tekst: 'Dostajesz spadek po ciotce z Roztocza.', kasa: 100 }
        ],
        zle: [
            { tekst: 'Cofnij się o 3 pola.', cofnij: 3 },
            { tekst: 'Idź do aresztu. Nie przechodź przez Start, nie pobieraj 200 zł.', areszt: true },
            { tekst: 'Mandat za przekroczenie prędkości.', kasa: -40 },
            { tekst: 'Burza uszkodziła dachy w Twoich miastach. Płacisz 25 zł za każde swoje pole.', zaPole: -25 },
            { tekst: 'Naprawa samochodu po wyprawie na Roztocze.', kasa: -60 },
            { tekst: 'Zostajesz przewodniczącym komitetu festiwalu! Płacisz każdemu graczowi za poczęstunek.', doKazdego: 20 },
            { tekst: 'Burza zalewa Ci piwnicę. Płacisz za osuszanie.', kasa: -80 },
            { tekst: 'Kara za jazdę bez biletu.', kasa: -30 }
        ]
    },

    // ---------- Wydarzenie (odpowiednik Kasy społecznej) ----------
    wydarzenie: {
        dobre: [
            { tekst: 'Błąd banku na Twoją korzyść. Pobierz 150 zł.', kasa: 150 },
            { tekst: 'Dotacja unijna na remont zabytku w Twoim mieście.', kasa: 100 },
            { tekst: 'Wygrywasz konkurs wiedzy o regionie. Odbierasz nagrodę.', kasa: 60 },
            { tekst: 'Urodziny! Każdy gracz daje Ci prezent.', odKazdego: 10 },
            { tekst: 'Zwrot podatku dochodowego.', kasa: 30 },
            { tekst: 'Sprzedajesz pamiątki na Jarmarku Jagiellońskim ze sporym zyskiem.', kasa: 70 },
            { tekst: 'Przejdź na Start i pobierz 200 zł.', idzNa: 0 },
            { tekst: 'Karta wyjścia z aresztu. Zachowaj ją na później.', ochrona: true }
        ],
        zle: [
            { tekst: 'Idź do aresztu. Nie przechodź przez Start, nie pobieraj 200 zł.', areszt: true },
            { tekst: 'Opłata za wizytę u lekarza.', kasa: -50 },
            { tekst: 'Opłata za szkołę.', kasa: -60 },
            { tekst: 'Wizyta w szpitalu.', kasa: -100 },
            { tekst: 'Weekend w uzdrowisku w Nałęczowie. Płacisz za pobyt.', kasa: -80 },
            { tekst: 'Remont chodników w Twoich miastach. Płacisz 20 zł za każde swoje pole.', zaPole: -20 },
            { tekst: 'Zbiórka na miejski festyn: wpłacasz każdemu graczowi.', doKazdego: 10 },
            { tekst: 'Awaria pociągu. Cofnij się o 3 pola.', cofnij: 3 }
        ]
    }
};

// ================== DODATKOWE PYTANIA DO ARESZTU ==================
// Pytania do aresztu są losowane z pytań przy polach (TRESCI), z pytań do kart (PYTANIA) oraz z tej listy.
// Format taki sam jak quiz: { pytanie, odpowiedzi: [3 odpowiedzi], dobra: numer od 0, wyjasnienie }
const PYTANIA_ARESZT = [
    // { pytanie: '...', odpowiedzi: ['A', 'B', 'C'], dobra: 0, wyjasnienie: '...' },
];