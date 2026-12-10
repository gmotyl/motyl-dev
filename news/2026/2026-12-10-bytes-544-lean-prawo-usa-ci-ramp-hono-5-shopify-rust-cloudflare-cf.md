---
title: "Bytes 544: Lean w prawie USA, szybki CI w Ramp, Hono 5, Rust w Shopify i CLI Cloudflare"
excerpt: "Przegląd numeru 544 Bytes, od formalnej weryfikacji ustaw USA w Lean, przez trzykrotnie szybszy CI w Ramp i Hono 5, po przepisanie Storefront Renderera w Shopify na Rusta."
publishedAt: "2026-12-09"
slug: "bytes-544-lean-prawo-usa-ci-ramp-hono-5-shopify-rust-cloudflare-cf"
hashtags: "#uidev #typescript #hono #rust #shopify #cloudflare #cicd #testing #css #agents #generated #pl"
source_pattern: "ui.dev"
---

## Lean sprawdza amerykańskie prawo jak kompilator kod

**TLDR:** Zespół Lexifina zapisał całe obowiązujące prawo federalne USA w Lean i znalazł tysiące błędów logicznych, od martwych odwołań po sprzeczne definicje. Podobny kierunek widać u Vjeux, który zaczął pisać szybką implementację Lean 4 w Rust.

**Summary:** Autorzy Bytes przekonują, że formalna weryfikacja przestała być wyłącznie sprawą matematyków. Lean działa trochę jak kompilator TypeScript, tylko dla dowodów. Twierdzenie, które chcesz udowodnić, jest typem, a jądro sprawdza, czy twój dowód do tego typu pasuje. Dla programisty webowego brzmi to abstrakcyjnie, dopóki nie zobaczy się, co z tym zrobiono w praktyce.

Lexifina przepisała Konstytucję, Kodeks Stanów Zjednoczonych i Code of Federal Regulations do Lean. Wyszło ponad 300 tysięcy sekcji i 2,6 miliona podpunktów. Dowody sprawdzają, czy każde odwołanie wskazuje przepis, który istnieje i obowiązuje. Reszta błędów wychodzi z czytania tekstu, a każde znalezisko potwierdza drugie, niezależne czytanie. Zostało 2365 błędów logicznych, w tym sprzeczne liczby, sprzeczne reguły i definicje, które się wykluczają. Dobry przykład to manekin do testów zderzeniowych, którego ruch klatki piersiowej podano jako 1,50 i 1,46 cala dla tych samych 38 milimetrów. Albo antybiotyk dla świń z dwoma różnymi okresami karencji, pięć dni i dwadzieścia cztery godziny.

Najciekawsza jest część o lintowaniu ustaw. Autorzy zastosowali te same sprawdzenia do projektu ustawy H.R. 930 i dostali dziewięć znalezisk z siedmiu błędów. Jeden z nich byłby kosztowny, bo niewidomy kandydat na świadczenie straciłby przepis zwalniający go z testu ostatniej pracy, a sam przepis przestałby mówić, z czego zwalnia. Po poprawkach lint zwraca pustą listę.

Projekt slean Vjeux, byłego członka zespołu React, to dopiero początek, a w README stoi, że na razie nic nie działa. Profilowanie dużych projektów w Lean pokazuje jednak, że 42 procent czasu budowania idzie na samo importowanie plików, a niezależne jądra sprawdzają te same dowody na ułamku instrukcji oficjalnego. To wystarczy, żeby ktoś próbował przepisać całość w Rust.

**Key takeaways:**
- Lexifina znalazła 2365 potwierdzonych błędów logicznych w prawie federalnym USA.
- Lint ustawy przed jej uchwaleniem działa jak lint kodu i wyłapał błędy w H.R. 930.
- slean to eksperymentalna implementacja Lean 4 w Rust i na razie nic w nim nie działa.

**Why do I care:** To nie jest historia o frontendzie i nie będę udawał, że jest. Interesuje mnie wzorzec. Duży, stary, pełen wyjątków zbiór reguł da się sparsować, nadać mu typy i zacząć sprawdzać automatycznie. Każdy, kto utrzymuje dwudziestoletni system z regułami biznesowymi rozsianymi po kodzie, powinien o tym pomyśleć. Zastrzeżenie jest takie, że część znalezisk to ocena modelu potwierdzona drugą oceną modelu, a nie dowód. Autorzy uczciwie to rozdzielają, ale czytając liczby, trzeba pamiętać, ile z nich to kernel, a ile czytanie tekstu.

**Link:** [Formally detecting logical errors in US law](https://lexifina.com/blog/logical-errors-in-us-law)

## Jak Ramp skrócił CI z sześciu minut do niecałych dwóch

**TLDR:** Pełny build Glass w Ramp trwał sześć minut, a teraz trwa 1 minutę 50 sekund, a zmiana tylko we frontendzie daje wynik w około 50 sekund. Największe zyski przyszły z przesiadki na jedno narzędzie, Bun, oraz z naprawienia rzeczy, których nikt nie miał na liście.

**Summary:** Większość kodu w Ramp pisze dziś agent Inspect, więc zmian jest dużo i każda przechodzi przez CI. Każda minuta builda jest płacona przy każdej zmianie. Zespół ustalił trzy zasady ważniejsze od szybkości. Pełny zestaw testów musi przejść w kolejce scalania przed wejściem na main. Nie wolno ukrywać błędów retry'ami ani dłuższymi timeoutami. Nie wolno sprawdzać mniej.

Dalej jest mniej oczywiście, bo zaczęli od zmierzenia, gdzie ucieka czas. Okazało się, że testy backendu to jedno zadanie na ponad pięć minut, a jeden plik testowy frontendu trwał 121 sekund, więc żadna liczba maszyn nie mogła skończyć wcześniej. Po pierwszej rundzie, czyli podziale testów, pocięciu gigantycznych plików i zrównolegleniu niezależnych kroków, było około trzech minut.

Druga runda to Bun. Formatowanie, lint, sprawdzanie typów i testy robi teraz jedno narzędzie, a test frontendu spadł z 1:50 do 0:42. Przesiadka była tania, bo bun test implementuje moduł vitest, więc pliki testowe zostały bez zmian. Koszt to zależność od wersji przedpremierowej Buna, przypięta do dokładnej wersji. Połowa czasu testów to było liczenie stylów w jsdom, więc zespół załatał jsdom tak, by pomijał reguły, które nie mogą pasować. W testach backendowych w Pythonie z kolei prawie każdy test budował od nowa aplikację z 266 trasami, co kosztowało 18 procent całego CPU.

Na koniec shardy układane są według zarejestrowanych czasów plików, a na pull requestach uruchamiają się tylko testy, do których dociera zmiana. Pełen zestaw i tak leci w kolejce scalania. Codzienna automatyzacja pilnuje, żeby build nie wracał do dawnej powolności.

**Key takeaways:**
- Najpierw podziel każdy job na czekanie, setup i działanie, a dopiero potem równoległość.
- Dwa największe zyski, jsdom i budowanie aplikacji w każdym teście, nie były na niczyjej liście.
- Najdłuższy plik testowy wyznacza dolną granicę czasu, więc dziel go, zanim kupisz maszyny.

**Why do I care:** Ta historia jest o tym, że szybki CI to pomiar, a nie heroizm. Mnie przekonuje pomysł testowania selekcji testów, czyli ukrycia prawdziwej zmiany i sprawdzenia, że build zrobi się czerwony. Mniej przekonuje mnie przypięcie całego zespołu do przedpremierowego Buna, bo to dług, który ktoś kiedyś spłaci przy najgorszej możliwej okazji. Pomysł z hookiem zamiast zapisu w AGENTS.md uważam za trafny, bo agenci pomijają kroki, które są tylko prośbą.

**Link:** [How we made our CI 3x faster](https://glass.ramp.com/news/how-we-made-our-ci-3x-faster)

## Hono 5 jest mniejsze i ma być "agent-first"

**TLDR:** Hono 5.0.0 ma o około 46 procent mniejszy rozmiar instalacji, jest tylko w ESM, a adaptery środowisk wyniesiono do osobnych pakietów. Dochodzą defineHandler, sygnały w JSX i Hono CLI 1.0 dla agentów kodujących.

**Summary:** Główna zmiana jest porządkowa. Zniknął build CommonJS, adaptery do Buna, Deno, Cloudflare Workers, Vercela i innych przeniesiono do pakietów @hono, a z opublikowanych plików usunięto JSDoc. Na Node trzeba teraz wersji 22.12 lub nowszej, bo wtedy require potrafi wczytać moduł ESM. Pakiet schudł z 1,32 do 0,71 MB.

Nowością jest defineHandler, czyli sposób definiowania handlera poza aplikacją. Zwrócony obiekt staje się odpowiedzią JSON, a napis lub JSX odpowiedzią HTML. Przekazując schematy w standardzie Standard Schema, walidujesz żądanie i odpowiedź w jednym miejscu, z Zod, Valibot lub ArkType, bez nowej zależności. Błędne żądanie daje 400, a niezgodna odpowiedź 500. Całość jest oznaczona jako eksperymentalna. Eksperymentalne są też sygnały w Hono JSX, które aktualizują tylko konkretny tekst lub atrybut, bez ponownego renderowania komponentu.

Część o agentach to w dużej mierze Hono CLI. Ładuje on aplikację bezpośrednio, więc agent może wysłać żądanie, wylistować trasy albo porównać odpowiedzi przed zmianą i po niej, bez uruchamiania serwera deweloperskiego. Autorzy podają własne pomiary. Bez CLI agent stawiał serwer w 15 z 15 prób, a z CLI i skillem w 0 z 15. W 24 z 44 przebiegów bez CLI agent ubijał serwery innych projektów poleceniem pkill, z CLI w 0 z 84. Do tego dochodzą bezpieczniejsze domyślne ustawienia. Wywołanie json na żądaniu zwraca unknown zamiast any, a podpisane ciasteczka v4 przestają przechodzić weryfikację.

**Key takeaways:**
- Hono 5 jest tylko w ESM i wymaga Node 22.12 lub nowszego.
- Adaptery środowisk żyją w pakietach @hono i działają też z wersją 4.13.9 i nowszą.
- Podpisane ciasteczka z v4 trzeba wystawić ponownie.
- Wersja 4 dostaje poprawki bezpieczeństwa do końca kwietnia 2027.

**Why do I care:** Migracja będzie nudna, ale konieczna, a wyniesienie adapterów to rzecz, którą można zrobić już na v4. Najbardziej sceptycznie patrzę na liczby o agentach, bo to pomiary autorów frameworka na własnym zestawie zadań. Mimo to zauważam, że "agent ubija cudze serwery" to realny problem, a nie marketing. Jeśli twój zespół używa agentów przy backendzie, kilka godzin na ocenę CLI i skilli ma sens, tylko nie przyjmuj procentów za pewnik.

**Link:** [Release v5.0.0 · honojs/hono](https://github.com/honojs/hono/releases/tag/v5.0.0)

## Shopify przepisuje Storefront Renderer z Ruby na Rust w 90 dni

**TLDR:** Shopify zastąpił Ruby'owy renderer sklepów rendererem w Rust i przeniósł na niego ruch przed Black Friday. Przy połowie zużycia CPU i o 48 procent krótszym medianowym czasie odpowiedzi obsłużył 80 miliardów żądań w jeden dzień.

**Summary:** Punkt wyjścia był prosty. Po latach optymalizacji Ruby'ego, w tym YJIT i strojenia garbage collectora, zysków było coraz mniej. Maszyna wirtualna Liquid już była w Rust, ale każdy odczyt wartości ze sklepu oznaczał skok z Rusta do Ruby'ego przez granicę FFI. Ten koszt był rozsmarowany po tylu miejscach, że nie było jednej rzeczy do poprawienia. Dołożenie wątków nie pomagało przez globalną blokadę VM i dużo czekania na dane.

Najważniejsze w tej historii jest to, jak weryfikowano zgodność. Zamiast pisać specyfikację z góry, uznano, że poprawność oznacza te same bajty HTML co w Ruby dla tego samego żądania i stanu. Zbudowano deklaratywne specyfikacje w JSON, każdą z konkretnym żądaniem, wierszami w bazie i sprawdzeniami odpowiedzi. Połowę z nich zaimportowano z istniejących testów Ruby, drugą połowę wygenerowano z różnic wykrytych na ruchu produkcyjnym. Pętla lokalna skróciła sprawdzenie zgadnięcia z ponad 40 minut do ułamka sekundy. Flota agentów dostawała niespełnione specyfikacje jako zadania, a drugi agent na innym modelu recenzował zmiany. Do końca scalono prawie 20 tysięcy pull requestów.

Architektura też pilnowała agentów. Żądanie przechodzi przez typowane etapy, a endpoint dostaje tylko deklarowane wejścia, więc czytanie niezadeklarowanego nagłówka nie skompiluje się. Odczyty z bazy idą przez jednego klienta, który batchuje je jak w GraphQL. Odbudowano też zabezpieczenia, które w Ruby były darmowe dzięki procesom roboczym. Wyłącznik awaryjny oparto na teście dwumianowym zamiast stałej liczby błędów, a limity współbieżności na sklep i sygnał ciśnienia dla autoskalowania zastąpiły liczbę workerów. Ruch przenoszono regułami routingu, a przed pierwszym sklepem skopiowano ponad 50 milionów żądań na Rust, żeby znaleźć luki.

Efekt to ponad milion żądań na sekundę w szczycie i około 350 miliardów żądań w pięć dni bez incydentu. Część dużych sprzedawców zobaczyła do trzech razy szybsze FCP i LCP.

**Key takeaways:**
- Weryfikacja zgodności z istniejącym systemem była ważniejsza niż samo pisanie kodu w Rust.
- Specyfikacje z oznaczeniem znanej porażki nie pozwalają zapomnieć o zdjęciu oznaczenia, gdy test zaczyna przechodzić.
- Zasady odporności z procesów roboczych Ruby trzeba było zbudować od nowa, bo w jednym wielowątkowym procesie nie działają.
- Zużycie CPU spadło o połowę, a mediana czasu odpowiedzi o 48 procent.

**Why do I care:** To najbardziej pouczający tekst w tym numerze, ale uważaj na wniosek "agenci przepiszą każdy system". Shopify miało dwie dekady testów, mocną infrastrukturę replay i zespół, który najpierw zbudował pętlę weryfikacji, a dopiero potem pisał kod. Bez tego agenci produkowaliby zielone testy i niepoprawny system. Dla architekta wniosek jest taki, że wartość leży w specyfikacji zachowania i bezpiecznym wdrażaniu, a język docelowy jest tu drugorzędny. Autorzy nie piszą też, ile kosztowała flota agentów, a to pytanie, które zadałbym pierwsze.

**Link:** [Rewriting Shopify's Storefront Renderer in Rust (2026)](https://shopify.engineering/rust)

## Cloudflare CLI cf 1.0 jest już dostępne

**TLDR:** Cloudflare wypuściło cf 1.0, domyślne CLI dla wszystkich projektów, z ponad 2900 poleceniami generowanymi ze schematu API. Konfigurację z wrangler.jsonc zastępuje typowany plik cloudflare.config.ts, a migrację robi jedno polecenie.

**Summary:** Każde polecenie API zwraca ustrukturyzowany JSON na standardowe wyjście, a pytania, postęp i paginację wysyła na standardowe wyjście błędów. Dzięki temu działa tak samo interaktywnie, w potokach i z agentami. Każde ma też tryb dry-run, który pokazuje żądanie przed wysłaniem. Zamiast uczyć się tysięcy poleceń, można wyszukać polecenie opisem zadania albo obejrzeć schemat konkretnego wywołania.

Dla zespołów frontendowych ważniejsza jest zmiana w repozytorium. Plik cloudflare.config.ts jest sprawdzany przez TypeScript, typy bindingów są wnioskowane z punktu wejścia Workera, a zamiast powielania bloków środowisk rozgałęzia się po trybie w jednej funkcji. Build i deploy są rozdzielone. Komenda build zapisuje standardowy artefakt, który deploy może wziąć z flagą prebuilt, więc CI buduje raz i wdraża dokładnie to samo.

Projekty startują na Vite 8 i Rolldown, a cf init tworzy Workera z Vite+. Są też łamiące zmiany względem kandydatów do wydania, na przykład zmienione nazwy poleceń bez aliasów i odmowa wdrożenia, gdy identyfikator konta w środowisku różni się od zapisanego w artefakcie.

**Key takeaways:**
- cf zastępuje Wranglera jako zalecane CLI, a cf migrate przepisuje konfigurację automatycznie.
- Konfiguracja w TypeScript daje sprawdzanie typów i bindingów w edytorze.
- Build raz i deploy tego samego artefaktu skracają CI.
- Część poleceń API zmieniła nazwy bez aliasów.

**Why do I care:** Jeśli wdrażasz na Cloudflare, zrób cf migrate z dry-run na gałęzi testowej jeszcze w tym tygodniu, bo to i tak będzie kierunek. Konfiguracja jako kod z typami to rzeczywista poprawa, a build raz i wdrożenie bez przebudowy ucieszy każdego, kto płaci za minuty CI. Nie podoba mi się za to, że opis całej reklamuje się liczbą 2900 poleceń, jakby to była zaleta samego narzędzia. To po prostu wygenerowane wrappery, a użyteczne jest wyszukiwanie i schemat.

**Link:** [Cloudflare CLI (cf) 1.0 is now generally available](https://developers.cloudflare.com/changelog/post/2026-12-08-general-availability/)

## CSS Hooks v4 i flagi przenoszone przez dziedziczenie CSS

**TLDR:** CSS Hooks v4 dodaje flagi, czyli wartości logiczne propagowane przez dziedziczenie CSS, które zastępują kontekst Reacta tam, gdzie chodzi tylko o styl. Dochodzą też mergeStyles z kontrolą konfliktów właściwości na poziomie typów, serializowalne style warunkowe i wsparcie dla scope.

**Summary:** Autor zaczyna od pytania, jak zbudować komponent Panel, który na każdym poziomie zagnieżdżenia odwraca motyw, jasny w ciemnym i ciemny w jasnym. Kontekst Reacta by to rozwiązał, ale zmiana czysto stylistycznego stanu nie powinna wymuszać renderowania każdego potomka, który zna motyw.

Flagi to odpowiedź. Deklaruje się je jak inne hooki z prefiksem procenta, a funkcje enable i disable ustawiają je na elemencie i jego potomkach. Element może zmienić wygląd zależnie od flagi albo wyznaczyć nową wartość z odziedziczonej, na przykład ją odwrócić. Warunek przy ustawianiu flagi sprawdza się względem odziedziczonych wartości, co omija zapętlenie. Kilka flag naraz pozwala cyklicznie zmieniać kolory na kolejnych poziomach.

Pozostałe zmiany są praktyczne. mergeStyles scala obiekty stylu, a kompilator odrzuca konflikty, na przykład margines skrótowy razem z marginTop w warunku, który po cichu nadpisałby górny margines. Wykrywa też kolizje fizyczne z logicznymi, jak marginLeft i marginInlineStart. Funkcja on zwraca zwykły obiekt, więc warunkowy styl można przekazać przez granicę komponentu serwerowego do klienckiego. Warunki można zagnieżdżać, a hooki scope pozwalają stylować element tylko w konkretnym obszarze dokumentu.

**Key takeaways:**
- Flagi propagują się przez dziedziczenie CSS, bez ponownego renderowania komponentów.
- Kompilator wykrywa konflikty skrótowych i szczegółowych właściwości.
- Style warunkowe są serializowalne, więc przejdą przez granicę React Server Components.
- Integracje wymagają Preact 10.27.2 lub nowszego, Solid 2 i Qwik 2.

**Why do I care:** Pomysł podoba mi się, bo przesuwa stan czysto wizualny tam, gdzie jego miejsce, czyli do CSS. Ma to znaczenie, jeśli renderujesz komponenty na serwerze i nie chcesz dokładać kolejnego dostawcy kontekstu. Z drugiej strony inline style z warstwą hooków to nadal niszowy wybór, a zespół musi zaakceptować jego ograniczenia. Dla większości projektów zmienne CSS i container queries załatwią podobne przypadki prościej, więc to narzędzie ma sens głównie tam, gdzie już używasz inline styles.

**Link:** [Introducing CSS Hooks v4](https://nsaunders.dev/posts/css-hooks-v4/)

## Panda CSS uruchamia kompilator Rust w przeglądarce

**TLDR:** Panda CSS v2 ma jeden silnik w Rust, wystawiony przez dwa cienkie wiązania. Natywne obsługuje CLI i bundlery, a WebAssembly działa w przeglądarce, w playgroundzie i w Studio.

**Summary:** W wersji pierwszej silnik był napisany w TypeScript i działał tylko w Node. Playground, narzędzia edytora i diagnostyka miały więc własne kopie logiki ekstrakcji, które z czasem się rozjeżdżały. Playground mógł pokazać coś innego niż build. W wersji drugiej rdzeń to zestaw crate'ów Rust, a każde z wiązań tylko przenosi wartości przez granicę JavaScriptu.

Przeglądarka stawia dwa problemy. Pierwszy to brak dysku, więc dostęp do plików idzie przez jeden crate z dwiema funkcjami. Jedna czyta prawdziwy dysk, druga trzyma pliki w mapie w pamięci, a strona hosta wypełnia ją przed ekstrakcją. Drugi to konfiguracja, bo panda.config.ts jest TypeScriptem, który importuje inny TypeScript, a bundler Rolldown działa tylko w Node. Przeglądarka dostaje więc gotowy, rozwiązany snapshot w formacie bezpiecznym dla JSON, a funkcje, które nie są danymi, jadą obok jako callbacki.

Wiązania celowo różnią się kosztem przekroczenia granicy. Natywne deklaruje typy lustrzane dla każdej wartości i przekazuje konfigurację jako jeden napis JSON, bo to ścieżka gorąca przy każdym buildzie. Wersja wasm używa serde-wasm-bindgen, jest odrobinę wolniejsza na wywołanie i dużo mniej kodu do utrzymania. Istnieje też trzeci build, WASI, dla środowisk takich jak WebContainers StackBlitza, gdzie pliki natywne nie działają.

**Key takeaways:**
- Jeden silnik w Rust zastąpił osobne kopie logiki w playgroundzie, edytorze i buildzie.
- Pamięciowy system plików i snapshot konfiguracji omijają brak dysku i bundlera w przeglądarce.
- Rozjazd między playgroundem a buildem jest teraz traktowany jako błąd.

**Why do I care:** Do codziennej pracy nie musisz tego instalować, bo twój build i tak używa wiązania natywnego. Ważne jest raczej, że wzorzec jednego rdzenia w Rust z cienkimi wiązaniami staje się standardem w narzędziach frontendowych, a rozjeżdżanie się playgroundu z buildem to znajomy ból. Jeśli budujesz własne narzędzie wokół Pandy, bierz compiler-wasm zamiast kopiować ekstrakcję. Szkoda tylko, że w tekście nie ma liczb o rozmiarze modułu wasm i czasie startu, a to pierwsze, o co zapyta zespół wybierający narzędzie do przeglądarki.

**Link:** [Running the Rust compiler in the browser](https://lope.adebesin.com/blog/the-compiler-in-your-browser)
