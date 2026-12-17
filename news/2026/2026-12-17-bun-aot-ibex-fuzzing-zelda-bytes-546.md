---
title: "Bun 1.5 kompiluje TypeScript z wyprzedzeniem, Ibex bez JIT i fuzzing na przykładzie Zeldy"
excerpt: "Bytes #546 opisuje kompilację AOT w Bun 1.5, maszynę wirtualną Ibex od Expo, kryptografię krzywych eliptycznych, silnik animacji gl-flip, DialKit, narzędzie bump i fuzzing na przykładzie Zeldy."
publishedAt: "2026-12-16"
slug: "bun-aot-ibex-fuzzing-zelda-bytes-546"
hashtags: "#uidev #bun #typescript #javascript #performance #rust #expo #security #planetscale #animation #testing #generated #pl"
source_pattern: "ui.dev"
---

## Bun 1.5 i kompilacja AOT dla TypeScriptu

**TLDR:** Bun 1.5 dodaje opcjonalną kompilację z wyprzedzeniem, która używa typów z TypeScriptu zamiast zgadywania typów w czasie działania. Autorzy podają szybszy start i wyraźnie mniejsze zużycie pamięci oraz procesora, ale kod bez typów może działać wolniej niż pod JIT.

**Summary:** Silnik JavaScriptu w przeglądarce kompiluje gorące ścieżki kodu dopiero w trakcie działania, bo typ wartości poznaje się dopiero po jej zobaczeniu. Dlatego aplikacja startuje wolno i przyspiesza po rozgrzewce. Jarred Sumner poszedł w drugą stronę. Kompilator w Bun 1.5 robi tę pracę podczas budowania, sprawdza typy TypeScriptu, wylicza, jakie obiekty trafiają do każdej zmiennej, i generuje kod maszynowy dla każdej osiągalnej funkcji, razem z pakietami z npm. Wynik trafia do kopii środowiska Bun, a samo środowisko działa już bez JIT.

Liczby z newslettera i dokumentacji są konkretne. Claude Code startuje o 20 procent szybciej, OpenClaw trzy razy szybciej. Zużycie pamięci spada o około 40 procent w Claude Code i o 41 procent w OpenCode, a obciążenie procesora w Claude Code o około 40 procent. W dokumentacji jest jeszcze przykład dużego CLI, w którym zimny start spadł z 1,67 do 0,69 sekundy po ułożeniu pliku według nagranego profilu startu. Dostajemy też tryb utwardzony, który dodaje sprawdzenia w czasie działania. Kosztuje to od 1,7 do 5 razy więcej czasu, zależnie od rodzaju sprawdzeń.

Cena też jest jasno opisana. Budowanie trwa dłużej i nic nie jest cache'owane między buildami. Błąd typu zatrzymuje build. Wbudowane prototypy, na przykład tablic, są zamrożone, więc biblioteka, która je nadpisuje, rzuci błędem. Nie zbudujemy też pliku na inną platformę, nie ma breakpointów, a kod generowany w locie przez new Function jest tylko interpretowany. Funkcja jest oznaczona jako eksperymentalna i w wersji 1.5 trzeba ją włączyć samemu, choć Sumner sugeruje, że w przyszłości stanie się domyślna.

Warto zauważyć, czego brakuje w tych liczbach. Wszystkie dotyczą dużych aplikacji CLI z typowanym kodem, a dokumentacja przyznaje, że mała aplikacja zużywa tyle samo pamięci co wcześniej. Nikt nie pokazuje, ile AOT kosztuje, gdy gorący kod pochodzi z nietypowanych paczek npm, a to przecież typowy stan prawdziwych projektów. Typy w TypeScripcie są tu tylko podpowiedzią dla spekulacji, więc skok wydajności zależy od tego, jak uczciwie je utrzymujemy.

**Key takeaways:**
- AOT w Bun 1.5 jest opcjonalne i eksperymentalne, a typy z TypeScriptu decydują o jakości wygenerowanego kodu.
- Raportowane zyski to szybszy start, około 40 procent mniej pamięci i procesora w dużych CLI.
- Build trwa dłużej, bez cache, zatrzymuje go błąd typu, a wbudowane prototypy są zamrożone.
- Nietypowany kod z npm, kod z new Function i budowanie na inną platformę to powody, by zostać przy JIT.

**Why do I care:** Jeśli piszesz narzędzia CLI lub serwerowy TypeScript, to jest pierwszy poważny argument za tym, żeby typy traktować jak kontrakt wydajnościowy, a nie dekorację. Zanim cokolwiek przełączysz, zbuduj aplikację obiema drogami i puść ten sam ruch, tak jak radzi dokumentacja. Pamiętaj, że projekty ze sprytnym monkey patchingiem i paczkami bez typów mogą wyjść na tym gorzej.

**Link:** [Ahead-of-time compilation | Bun Docs](https://bun.com/docs/compiler/aot)

## Ibex od Expo, czyli TypeScript bez JIT w parze z Rustem

**TLDR:** Expo wypuściło Ibex, małą maszynę wirtualną dla TypeScriptu bez JIT, która współdzieli dane z Rustem bez serializacji do JSON. Wersja 0.1.1 jest jeszcze przedprodukcyjna, a benchmarki pochodzą od autorów.

**Summary:** Charlie Cheever też rezygnuje z JIT, tym razem w projekcie Ibex. Idea jest taka, że gorące części aplikacji piszemy w Rust, a te, które często zmieniamy, w TypeScripcie. Autorzy dają drabinkę. Na dole jest interpreter z bajtkodem, który działa na iOS bez JIT i można go aktualizować przez internet. Wyżej jest natywna kompilacja AOT, potem ścisły podzbiór TypeScriptu kompilowany do kodu natywnego bez GC, a na szczycie czysty Rust.

Wynik w benchmarku v8-v7 na Apple M5 Ultra to 6882 punkty dla Ibex AOT, przy 5191 dla Hermesa i 2963 dla QuickJS. Bun z JIT dostaje 93 038, więc Ibex nie konkuruje z pełnym JIT, tylko z innymi maszynami bez JIT. Binarka waży około 2,7 MiB. Przekazanie 10 tysięcy obiektów z Rusta do JS zajmuje 197 mikrosekund, co autorzy porównują do V8 z wynikiem 28 razy lepszym. Do tego dochodzi model uprawnień per pakiet. Skompromitowany left-pad nie przeczyta zmiennych środowiskowych, jeśli nikt mu na to nie pozwolił.

Ciekawe jest uzasadnienie. Codex jest w całości w Rust, Claude Code w całości w TypeScripcie, i każde podejście ma swój ból. Tyle że to marketingowa opowieść zespołu, który sprzedaje własny framework Exact. Strona sama zaznacza, że API i bajtkod mogą się zmienić do wersji 1.0, a niezaufany kod trzeba i tak zamknąć w sandboksie na poziomie systemu.

**Key takeaways:**
- Ibex to maszyna wirtualna bez JIT, z interpreterem, AOT i ścisłym podzbiorem TypeScriptu.
- Dane między Rustem i TypeScriptem przechodzą bez JSON, a binarka ma około 2,7 MiB.
- Benchmarki porównują Ibex z innymi silnikami bez JIT, a pełny JIT nadal jest wielokrotnie szybszy.
- To wersja 0.1.1 i wymaga zewnętrznego sandboksa dla niezaufanego kodu.

**Why do I care:** Dla większości zespołów frontendowych to jeszcze ciekawostka. Interesujący jest wzorzec, czyli szybka warstwa w Rust i szybko zmieniana warstwa w TypeScripcie, bo wraca w narzędziach agentowych i aplikacjach mobilnych. Zanim ktokolwiek uwierzy w liczby, trzeba je powtórzyć na własnym kodzie.

**Link:** [Ibex, the fastest JIT-less TypeScript VM](https://ibex.expo.dev/)

## Kryptografia krzywych eliptycznych od podstaw

**TLDR:** Ben Dicken z PlanetScale tłumaczy krok po kroku, jak działają szyfry symetryczne, wymiana kluczy X25519 i podpisy Ed25519. Na końcu dodaje, że ostatnie ogłoszenia NSA i firm AI sugerują osłabienie części popularnych algorytmów.

**Summary:** Tekst zaczyna się od szyfru Cezara, który zostawia wzorce w tekście, i od XOR-a z kluczem. Z tego wynika, dlaczego nowoczesne szyfry, jak AES, generują z klucza długi strumień bitów bez powtórzeń. Pozostaje problem, jak dwie strony mają uzgodnić klucz przez publiczny kanał. Tu wchodzi krzywa eliptyczna. Dodawanie punktów ma sensowne reguły, mnożenie przez ogromną liczbę da się policzyć przez kolejne podwajanie, a odwrócenie tego mnożenia jest praktycznie niewykonalne.

Alicja i Robert wymieniają punkty A i B, a oboje dochodzą do tego samego punktu Q, którego podsłuchujący nie policzy. To jest X25519. Autor od razu wskazuje lukę, bo samo uzgodnienie klucza nie mówi, z kim rozmawiasz. Dlatego Ed25519 podpisuje wiadomość tym samym matematycznym narzędziem, i to właśnie ten algorytm trafia do pliku id_ed25519 w katalogu ssh.

Ostatni akapit jest najważniejszy, choć najkrótszy. NSA i kilka firm przyznało, że nowe odkrycia osłabiają część używanych algorytmów, ale komunikaty są celowo mgliste. Autor sam zastrzega, że to czytanie między wierszami, i opiera się na opinii jednego eksperta, że najbardziej ucierpią 256-bitowe krzywe typu P-256. AES na razie wygląda na bezpieczny. Brakuje konkretów, więc trudno ocenić, czy to realne ryzyko, czy ostrożność.

**Key takeaways:**
- AES szyfruje większość ruchu, ale potrzebuje wcześniej uzgodnionego klucza.
- X25519 służy do uzgodnienia klucza, a Ed25519 do podpisu i uwierzytelnienia nadawcy.
- Bezpieczeństwo opiera się na tym, że odwrócenie mnożenia punktu na krzywej jest zbyt kosztowne.
- Ostrzeżenia o osłabieniu krzywych eliptycznych są na razie niejasne i niepotwierdzone szczegółami.

**Why do I care:** Rzadko piszemy własną kryptografię, ale wybieramy typy kluczy SSH, algorytmy JWT i konfigurację TLS. Warto poznać mechanikę choćby po to, żeby wiedzieć, co oznaczają zalecenia o przejściu na kryptografię postkwantową. Dopóki nie ma szczegółów, dobrym ruchem jest inwentaryzacja miejsc, gdzie używasz P-256 i Ed25519.

**Link:** [Elliptic curve cryptography, PlanetScale](https://planetscale.com/blog/elliptic-curve-cryptography)

## gl-flip, czyli animacje FLIP ze sprężynami na WebGL2

**TLDR:** Adam Argyle opublikował bibliotekę bez zależności, która animuje zmiany układu DOM przez wspólną warstwę WebGL2 i sprężyny fizyczne. Animacje można przerywać w trakcie lotu bez utraty pędu.

**Summary:** gl-flip mierzy prawdziwe elementy DOM, a elementy, które się ruszają, przenosi na jeden pełnoekranowy canvas WebGL2. Ruch napędzają sprężyny, a efekty, jak szkło z refrakcją, rozmycie ruchu czy zawinięcie strony, to shadery GLSL. Dzięki temu karty w układzie bento, filtrowany katalog, kanban z przeciąganiem czy karty powiadomień da się przerwać i zmienić cel w połowie animacji, a prędkość się zachowuje.

Biblioteka ma trzy poziomy działania. Najlepszy używa HTML-in-Canvas w Chrome, gdzie rysuje prawdziwy element, razem z kursorem tekstowym i fokusem. Drugi rasteryzuje DOM do tekstury w Canvas2D. Trzeci to zwykły FLIP z Web Animations API, gdy nie ma WebGL2. Autor podaje też zużycie. W spoczynku animacja kosztuje około pół milisekundy zadań głównego wątku, ale przy zaparkowanym elemencie z włączoną pętlą rysowania jest to 61 do 75 ms w ciągu trzech sekund.

Zastrzeżenia są uczciwe. Biblioteki nie ma w npm, a element przeniesiony do canvasu traci część relacji z poprzednim rodzicem, na przykład selektory potomków i focus-within. Przy ruchu dotykowym i bez WebGL2 przeciąganie w ogóle nie działa. To wygląda na świetny eksperyment i demo, nie na coś, co wrzucisz jutro do produkcji.

**Key takeaways:**
- Biblioteka projektuje tylko poruszające się elementy na wspólną warstwę WebGL2.
- Trzy poziomy renderowania dają fallback aż do zwykłego CSS FLIP.
- Zaparkowane elementy zmieniają kontekst DOM, więc niektóre selektory CSS przestają działać.
- Pakiet nie jest opublikowany w npm i wymaga instalacji z lokalnej ścieżki.

**Why do I care:** Interruptible animation to dziś cecha, której użytkownicy oczekują od interfejsów, a CSS jej nie daje za darmo. Warto przejrzeć demo i sposób obsługi fallbacku, nawet jeśli nie użyjesz biblioteki. Sprawdź wcześniej, jak zachowuje się z czytnikami ekranu i prefers-reduced-motion, bo to są pytania, na które README odpowiada tylko częściowo.

**Link:** [argyleink/gl-flip](https://github.com/argyleink/gl-flip)

## DialKit do strojenia animacji w czasie rzeczywistym

**TLDR:** DialKit to zestaw kontrolek, które pojawiają się w aplikacji i pozwalają na żywo zmieniać parametry animacji i stylów, a potem zapisać wartości do kodu.

**Summary:** Josh Puckett wypuścił nową wersję DialKit. W Reactcie wywołujemy hook z domyślnymi wartościami, na przykład promień zaokrąglenia czy kolor, a w aplikacji pojawia się panel z suwakami. Poza podstawowymi kontrolkami są też krzywe sprężyn i easingu, wybór kąta, wektory, ścieżki Béziera, a nawet oś czasu z klipami. Wtyczka dla Vite zapisuje zmiany bezpośrednio w kodzie źródłowym.

Panel pozwala zapisywać warianty i przełączać się między nimi, a wartości mogą przetrwać przeładowanie strony. Strona sugeruje też użycie z agentem kodującym, który dodaje DialKit do konkretnej animacji i wystawia potrzebne parametry. To dobry pomysł, bo strojenie wartości metodą zmiana, zapis, odświeżenie jest zwyczajnie wolne.

**Key takeaways:**
- DialKit daje panel kontrolek, który steruje wartościami w kodzie na żywo.
- Wtyczka Vite zapisuje zmiany z powrotem do plików.
- Są kontrolki dla sprężyn, easingu i osi czasu animacji.
- Warianty można zapisać i porównać.

**Why do I care:** Jeśli pracujesz z designerami nad detalami ruchu, to skraca pętlę zwrotną, bo oni mogą sami dokręcić wartości. Pilnuj tylko, żeby panel nie trafił do produkcyjnego bundla.

**Link:** [DialKit](https://www.dialkit.dev/)

## bump, wersjonowanie paczek w monorepo

**TLDR:** Luke Edwards stworzył narzędzie, które sprawdza, co zmieniło się od ostatniego wydania, podnosi wersje zmienionych paczek i ich zależnych, a potem robi jeden commit z tagami.

**Summary:** bump czyta paczki z package.json, pnpm-workspace.yaml lub Cargo.toml, więc działa też w repozytoriach mieszających JS i Rust. Porównuje aktualną wersję z tagiem ostatniego wydania, podbija zmienione paczki zgodnie z podanym typem, a paczkom zależnym daje patch i przepisuje zakresy zależności. Aktualizuje też pliki lockfile w tym samym commicie. Publikowanie i push zostają po twojej stronie.

Są tryby lockstep, gdzie wszystkie paczki mają jedną wersję, i independent, w którym każda ma własną. Jeśli któryś krok się nie powiedzie, narzędzie cofa pliki, commit i tagi. Do tego jest tryb dryrun, który pokazuje plan bez zapisu. Narzędzie wymaga Buna w wersji 1.4 lub nowszej.

**Key takeaways:**
- bump podbija zmienione paczki i ich zależne oraz poprawia zakresy wersji.
- Obsługuje package.json i Cargo.toml, także w jednym repozytorium.
- Całość kończy się jednym commitem i tagiem na wydanie, a błąd cofa wszystko.
- Wymaga Buna 1.4 lub nowszego.

**Why do I care:** Utrzymanie monorepo zwykle oznacza skrypty sklejone z Changesets i własnymi hackami. Jeśli twój zespół już używa Buna, warto sprawdzić tryb dryrun na istniejącym repo. Brak publikacji w pakiecie to plus, bo nie dostajesz niespodzianek w CI.

**Link:** [bump, version, commit, and tag the packages that changed](https://bump.lukeed.com/)

## Fuzzing z feedbackiem na przykładzie Zeldy Ocarina of Time

**TLDR:** Dominik Tornow pokazuje na zagadce z trzema Deku Scrubami, że fuzzing z feedbackiem i rozgałęzianiem znajduje rozwiązanie około 174 razy szybciej niż losowe wejścia. Replit widzi w tym sposób weryfikacji kodu generowanego przez agentów.

**Summary:** Gra ma trzy pokoje, a w każdym trzeba uderzyć trzech przeciwników w ukrytej kolejności. Przegrana wraca do pierwszego pokoju. Fuzzer widzi tylko status i numer pokoju. Losowy fuzzer musi trafić wszystkie dziewięć uderzeń w jednej grze, więc potrzebuje średnio 19 395 gier i 60 421 uderzeń. Dla ziarna zero było to aż 83 879 gier.

Wersja z feedbackiem zapisuje pierwszą ścieżkę prowadzącą do każdego nowego pokoju i za każdym razem wraca do najrzadziej odwiedzanego. Odtwarza prefiks i dopiero potem losuje dalej. Iloczyn 27 razy 27 razy 27 zamienia się w sumę, więc potrzeba średnio 112 gier i 608 uderzeń. Działa to tylko dla systemów deterministycznych, bo stan trzeba móc odtworzyć przez powtórzenie wejść.

Replit idzie dalej i proponuje, żeby agent tylko proponował implementację, a o wpuszczeniu jej do kodu decydował fuzzer i właściwości poprawności napisane przez inżynierów. Brzmi rozsądnie, ale cały ciężar spada na jakość tych właściwości. Zła specyfikacja da pewny werdykt o niewłaściwej rzeczy, a post o tym milczy.

**Key takeaways:**
- Losowy fuzzing rzadko dociera głęboko, bo ciekawe stany wymagają konkretnych sekwencji.
- Feedback plus rozgałęzianie zmniejszyło liczbę gier ze średnio 19 395 do 112.
- Metoda wymaga deterministycznego systemu i kosztuje pamięć na zapisane prefiksy.
- Wartość weryfikatora zależy od jakości napisanych właściwości poprawności.

**Why do I care:** Kod generowany przez agentów trzeba czymś sprawdzać, a testy jednostkowe pisane przez tego samego agenta niewiele dowodzą. Fuzzing z oracle napisanym przez człowieka to sensowna alternatywa dla protokołów, parserów i warstw zapisu. Dla typowego frontendu jest to raczej inspiracja, ale model myślenia o stanach i prefiksach przydaje się też przy testach e2e.

**Link:** [Fuzzing with Zelda Ocarina of Time](https://frontier.replit.com/fuzzing-with-zelda-ocarina-of-time/)
