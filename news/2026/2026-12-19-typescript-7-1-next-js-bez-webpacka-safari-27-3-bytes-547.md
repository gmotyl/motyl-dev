---
title: "TypeScript 7.1, koniec webpacka w Next.js i Safari 27.3, czyli podsumowanie roku w Bytes"
excerpt: "TypeScript 7.1 z content mapperami, Next.js 17 bez webpacka, Safari 27.3 z Temporal i adaptacyjnym trybem ciemnym oraz zwycięzcy i przegrani roku 2026."
publishedAt: "2026-12-18"
slug: "typescript-7-1-next-js-bez-webpacka-safari-27-3-bytes-547"
hashtags: "#uidev #frontend #webdev #typescript #nextjs #webpack #turbopack #css #ai #go #generated #pl"
source_pattern: "ui.dev"
---

## Bytes #547: zwycięzcy i przegrani 2026

**TLDR:** Ostatni numer Bytes w tym roku to satyryczne podsumowanie. Rust, Cloudflare i TanStack wygrywają, GitHub przegrywa przez awarie, a o wygodę programisty (DevEx) coraz mniej się dba, bo liczy się wygoda agenta.

**Summary:** Autorzy rozdają tytuły zwycięzców i przegranych, a większość z nich to żart pomieszany z całkiem poważną obserwacją. Rust wygrywa, bo kolejne duże projekty, takie jak Bun czy runtime Copilota, przeszły migrację na ten język, a agenci sprawiają, że pisanie w Rauście przestało być domeną wąskiego grona. GitHub przegrywa, bo rój agentów generuje tyle pull requestów, że GitHub Actions miało według autorów 57 awarii w ciągu dwunastu miesięcy. Według newslettera OpenAI podobno buduje własny hosting gita, a Cursor już taki wypuścił.

Dalej jest Cloudflare, którego akcje prawie się podwoiły od przejęcia Astro w styczniu, i TanStack, który według autorów coraz poważniej zagraża pozycji Next.js. Największą tezą jest jednak ta o przegranej frazie "Developer Experience". Agent nie przejmuje się tym, jak przyjemnie pisze się abstrakcję, więc agentowa wygoda (AgEx) ma teraz ważyć więcej niż DevEx. To ma być zła wiadomość dla React Native, Electrona i PHP.

Cały tekst opiera się na odczuciach, nie na danych. Liczba awarii GitHub Actions jest podana bez źródła, a "Fred Premium" na akcjach Cloudflare to żart, nie analiza. Autorzy nie pytają też, czy agenci naprawdę wolą Rusta i natywne aplikacje, czy po prostu tak się teraz mówi. Teza o śmierci DevEx jest efektowna, ale kod nadal czytają i utrzymują ludzie, a to akurat DevEx opisuje.

**Key takeaways:**
- Rust i Cloudflare to według autorów główni zwycięzcy roku.
- GitHub Actions ma być narzędziem w stosie, które najczęściej się psuje, bo agenci zalewają je pull requestami.
- Tekst twierdzi, że wygoda agenta (AgEx) wypiera wygodę programisty (DevEx).
- To podsumowanie opiera się na opiniach i żartach, nie na twardych danych.

**Why do I care:** Z całego numeru warto zabrać jedno pytanie. Jeśli kod pisze głównie agent, to dla kogo optymalizujemy API i abstrakcje w naszych bibliotekach? Ja bym nie wyrzucał DevEx, bo ktoś nadal musi przejrzeć diff i go zrozumieć. Ale jeśli Twój CI pada pod naporem pull requestów od agentów, to jest realny problem architektoniczny, a nie anegdota z newslettera.

**Link:** [Bytes #547 - 2026 Winners & Losers](https://bytes.dev/archives/547)

## Announcing TypeScript 7.1

**TLDR:** TypeScript 7.1 jest stabilny. Dodaje wsparcie dla atrybutów importu w deklaracjach modułów, nowe API, content mappery dla plików takich jak Vue czy Svelte oraz wyraźnie szybsze sprawdzanie typów.

**Summary:** Największa nowość to content mappery, czyli punkt rozszerzenia, który pozwala TypeScriptowi zajrzeć do plików zawierających osadzony kod, na przykład .vue, Astro, Svelte czy MDX. Mapper tworzy wirtualną reprezentację pliku i mapuje fragmenty z powrotem na oryginał. Dzięki temu błędy i podpowiedzi trafiają we właściwe miejsca. To w praktyce przeniesienie modelu znanego z projektu Volar do samego TypeScripta. Mapper rejestruje się w pliku tsconfig, a z linii poleceń trzeba dodać flagę, która wprost pozwala uruchamiać zewnętrzny kod. To rozsądne, bo mapper to w gruncie rzeczy dowolny plik wykonywalny.

Druga rzecz to atrybuty importu w ambientowych deklaracjach modułów. Do tej pory deklarowało się typ dla wszystkich plików z danym rozszerzeniem, co ignorowało fakt, że o interpretacji importu decyduje runtime, a nie nazwa pliku. Teraz można wymagać konkretnego atrybutu, a brak go w imporcie skończy się błędem. Do tego dochodzi stabilny cel es2026 z takimi rzeczami jak Math.sumPrecise, Array.fromAsync czy metody getOrInsert dla Map, nowe, podzielone na punkty wejścia API do budowania narzędzi oraz eksperymentalny pakiet WebAssembly, dzięki któremu TypeScript działa w przeglądarce.

Liczby są konkretne. Na testowanych bazach kodu czas sprawdzania typów spadł od 17 do 54 procent względem wersji 7.0, a zużycie pamięci od około 27 do 49 procent. Największy zysk zanotowano w dokumentacji MUI, gdzie czas spadł z 19,1 do 8,77 sekundy. Jest też zmiana, która może zaboleć. Sprawdzanie parametrów typu w rozdzielnych typach warunkowych jest ostrzejsze, więc część skomplikowanych typów w bibliotekach przestanie się kompilować.

**Key takeaways:**
- Content mappery oferują oficjalne wsparcie dla plików z osadzonym kodem, ale wymagają zgody na uruchamianie zewnętrznego kodu.
- Atrybuty importu można teraz opisać w deklaracjach modułów.
- Wersja 7.1 skraca sprawdzanie typów o 17 do 54 procent i zmniejsza zużycie pamięci.
- Zaostrzone reguły dla rozdzielnych typów warunkowych mogą wywołać nowe błędy w istniejącym kodzie.

**Why do I care:** Jeśli masz monorepo z mieszanką Vue, Astro i CSS modules, content mappery mogą w końcu dać jedno narzędzie do sprawdzania typów w CI, zamiast osobnych wrapperów. Ja bym jednak poczekał z wdrożeniem, aż mappery wyjdą z wersji przedpremierowych, bo część z nich jeszcze nimi jest. Warto za to od razu zrobić próbny build, żeby sprawdzić, czy zaostrzone typy warunkowe nie wywrócą Waszych bibliotek wewnętrznych.

**Link:** [Announcing TypeScript 7.1](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/)

## Next.js porzuca webpacka na rzecz Turbopacka

**TLDR:** Next.js 17 na początku 2027 roku usunie wsparcie dla webpacka, a Turbopack będzie jedynym bundlerem. Wersja 16 dostanie wydłużone wsparcie LTS co najmniej do końca 2028.

**Summary:** Zespół Next.js podaje, że w ostatnim miesiącu ponad 90 procent produkcyjnych buildów i sesji deweloperskich w wersji 16 działało już na Turbopacku. Wśród około 9 procent sesji nadal używających webpacka ponad połowa nie ma żadnej własnej konfiguracji. Według autorów ci ludzie nie są zablokowani przez wtyczki, więc często wystarczy aktualizacja do wersji 16.5 i usunięcie flagi ze skryptów.

Argumenty za zmianą są techniczne. Webpack wymaga osobnych instancji kompilatora dla serwera, przeglądarki i edge, a Turbopack opiera się na jednym grafie modułów dla wielu środowisk. Utrzymywanie dwóch bundlerów to też dwa protokoły Fast Refresh, w których ukrywają się błędy przestarzałego stanu, oraz zdublowane transformacje Babel i SWC. Zdalny cache między deploymentami i eksperymentalny kompilator React w Rauście już dziś wymagają Turbopacka. Benchmarki mówią o skróceniu mediany czasu builda o 70 procent na maszynach czterordzeniowych i o 85 procent na trzydziestordzeniowych.

Jest tu jednak punkt, który autorzy omijają. Dane pochodzą od samego Vercela i dotyczą projektów, które uruchomiły oba bundlery, a to nie jest reprezentatywna próba dla dużych firm z mocno dostosowanymi pipeline'ami. Same 9 procent to w skali Next.js bardzo dużo projektów. Zespół przyznaje to pośrednio, wydłużając LTS dla wersji 16 i dodając obsługę własnych wersji webpacka.

**Key takeaways:**
- Next.js 17 w pierwszej połowie 2027 roku usunie webpacka.
- Next.js 16 LTS dostanie poprawki krytyczne i bezpieczeństwa przez co najmniej 18 miesięcy po premierze wersji 17.
- Turbopack ma skracać czas builda o 70 do 85 procent, zależnie od liczby rdzeni.
- Migracja bez własnej konfiguracji webpacka sprowadza się zwykle do usunięcia flagi.

**Why do I care:** To vendor lock-in w nowej formie. Dopóki Next.js i bundler są rozdzielone, możesz pomyśleć o zmianie jednego z nich. Gdy framework zaczyna zależeć od jednego bundlera, wyjście z Next.js staje się droższe. Jeśli masz niestandardowe loadery, zrób migrację próbną teraz, a nie w kwartale premiery wersji 17. Osiemnaście miesięcy LTS to dużo czasu, ale nie na zawsze.

**Link:** [Deprecating webpack support as Next.js moves to Turbopack](https://nextjs.org/blog/deprecating-webpack-support-as-nextjs-moves-to-turbopack)

## Safari 27.3 z Temporal i adaptacyjnym trybem ciemnym

**TLDR:** Safari 27.3 dodaje Temporal, nowe funkcje CSS takie jak @function i if(), a użytkownikom daje adaptacyjny tryb ciemny i pionowe karty. Ma 90 nowych funkcji i 435 poprawek błędów.

**Summary:** Dla programistów najważniejszy jest Temporal, czyli nowe wbudowane API do dat i czasu, które WebKit nazywa jednym z największych dodatków do JavaScriptu od lat. Rozwiązuje ono problem, że "data" może oznaczać dzień w kalendarzu, moment wysłania wiadomości albo godzinę spotkania w konkretnej strefie czasowej, a stary obiekt Date traktuje wszystko jednakowo. W CSS pojawiają się własne funkcje, warunki w postaci if(), odczyt atrybutów przez attr() oraz losowy wybór elementu. W HTML dochodzą między innymi popover w trybie hint i atrybut closedby.

Dla zwykłych użytkowników główną nowością jest adaptacyjny tryb ciemny. Jeśli system ma ciemny motyw, a strona go nie wspiera, Safari sam przyciemni jasną stronę. Strony, które już obsługują tryb ciemny, zostają bez zmian. To będzie miało realny wpływ na to, jak wyglądają Wasze strony, jeśli nie dodaliście wsparcia dla ciemnego motywu albo zrobiliście je niedbale. Do tego Siri potrafi teraz odpowiadać na pytania o treść całej strony i zarządzać kartami.

Warto pamiętać, że to wpis o funkcjach, a nie o pokryciu między przeglądarkami. Temporal w Safari to dobra wiadomość, ale zanim wyrzucicie bibliotekę do dat, trzeba sprawdzić, jak wygląda sytuacja w pozostałych przeglądarkach i w waszych użytkownikach.

**Key takeaways:**
- Safari 27.3 wspiera Temporal, czyli nowoczesne API do dat i czasu.
- W CSS są nowe @function, if(), attr() i corner-shape.
- Adaptacyjny tryb ciemny automatycznie przyciemnia strony bez własnego motywu ciemnego.
- Wersja zawiera 90 nowych funkcji i 435 poprawek błędów.

**Why do I care:** Adaptacyjny tryb ciemny to rzecz, którą trzeba przetestować od razu. Jeśli Twoja strona ma jasne tło z obrazkami albo logo na białym tle, algorytm Safari może je zepsuć. Dodaj prawdziwy dark mode albo świadomie go wyłącz, zanim zrobi to za Ciebie przeglądarka. Temporal i CSS-owe funkcje traktuję jako rzeczy do progresywnego wdrażania, a nie powód do przepisywania kodu.

**Link:** [WebKit Features for Safari 27.3](https://webkit.org/blog/18661/webkit-features-for-safari-27-3/)

## SDK Anthropic i OpenAI dodały 75 MB do binarki w Go

**TLDR:** Autor wpisu odkrył, że oficjalne SDK Anthropic i OpenAI odpowiadały za 75 MB w jego binarce w Go. Przyczyną jest połączenie ograniczenia linkera Go i sposobu, w jaki SDK rejestrują typy w funkcjach init.

**Summary:** Autor pisał mały projekt używający API modeli językowych i zdziwił się, że binarka przekroczyła 100 MB. Okazało się, że 75 MB to dwa SDK. Pierwszy problem leży w Go. Jeśli gdziekolwiek w programie używa się refleksji do wyszukiwania metody po nazwie, linker nie może usunąć martwego kodu dla wszystkich eksportowanych metod. W jego projekcie refleksji używał standardowy pakiet szablonów HTML, więc do binarki trafiło około 500 metod serwisowych, choć wywoływana była jedna. Po usunięciu szablonów SDK Anthropic spadło z 25 do 8 MB, a OpenAI z 51 do 25 MB.

Drugi problem to wybór twórców SDK. Typy unijne, rozróżniane polem tagu, są rejestrowane w funkcji init, która uruchamia się zawsze przy starcie pakietu. Dlatego nawet nieużywany typ pozostaje referencją w czasie działania i linker go zachowuje. Autor nie zgadza się z tezą, że winny jest tylko linker albo generator kodu. Uważa, że firmy z takimi zasobami powinny to naprawić, i zauważa, że model, którego użył, zaproponował sensowną poprawkę niemal od razu. Sam w końcu wrócił do zwykłych wywołań HTTP.

Wpis jest sensowny, ale autor coś pomija. Jego przypadek to bardzo prosty klient, który nie korzysta ze strumieniowania ani większości funkcji. Nie ma też porównania z SDK w innych językach, więc "75 MB" nie jest wprost miarą jakości samych bibliotek. Mimo to wniosek, że nie warto brać wielkiego SDK do jednego wywołania, jest trafny.

**Key takeaways:**
- Dwa SDK dodały do binarki około 75 MB.
- Refleksja w dowolnym miejscu programu wyłącza w Go eliminację martwego kodu dla eksportowanych metod.
- Rejestracja typów w funkcjach init sprawia, że nieużywany kod trafia do binarki.
- Zastąpienie SDK zwykłymi wywołaniami HTTP rozwiązało problem w tym projekcie.

**Why do I care:** To lekcja o kosztach zależności i dotyczy też frontendu. Pytanie, ile ważą SDK, które dodajemy do bundla, powinno paść przed instalacją, a nie po. Jeśli potrzebujesz jednego endpointu, cienki klient na fetchu często wystarczy. Dotyczy to również paczek npm od dostawców AI, bo ich SDK też bywają większe, niż wygląda na pierwszy rzut oka.

**Link:** [The Anthropic and OpenAI SDKs blew up my Go binary size by 75 MB](https://jo3-l.dev/posts/chonky-sdk/)

## TasteLab, czyli kalibracja gustu dla agentów kodujących

**TLDR:** TasteLab od PostHog to lokalny serwer MCP z interfejsem w przeglądarce. Agent wysyła szkice UI, warianty tekstów i pytania, a Ty oceniasz je, zanim agent napisze właściwy kod.

**Summary:** Pomysł jest prosty. Agent, zamiast od razu generować komponenty, otwiera rundę w TasteLab przez narzędzie MCP o nazwie create_round. W przeglądarce widzisz szkice interfejsu i animacji w izolowanych ramkach, możesz je oceniać jako zaakceptowane, może lub odrzucone, a tekst edytujesz bezpośrednio na stronie. Można też narysować własny układ na płótnie, który agent dostanie jako obraz PNG. Po kliknięciu przycisku wysyłającego opinie agent dostaje ustrukturyzowaną informację zwrotną, a kod pisze dopiero po niej.

Narzędzie działa lokalnie, nasłuchuje tylko na adresie 127.0.0.1, a szkice działają w ramkach bez dostępu do lokalnych endpointów. Można zdefiniować własne tokeny CSS i fonty projektu, żeby szkice wyglądały jak Twoja aplikacja. Obsługuje m.in. Claude Code, Codex, Cursor i OpenCode.

Pytanie, którego tu nie zadano, brzmi, czy to naprawdę jest rozwiązanie. Jeśli agent proponuje trzy układy, a ja wybieram jeden, to nadal zależę od tego, co agent w ogóle wygenerował. To dobrze działa przy wyborze kierunku, ale nie zastąpi projektanta, który potrafi zaproponować coś, czego żaden model nie podpowie. Instalacja przez skrypt pobierany z curl i uruchamiany w powłoce też nie jest rzeczą, którą wklejałbym bezrefleksyjnie.

**Key takeaways:**
- TasteLab to lokalny serwer MCP z interfejsem do oceniania szkiców UI, animacji i tekstów.
- Agent dostaje ustrukturyzowane opinie, w tym narysowane szkice jako obrazy.
- Narzędzie działa tylko lokalnie, a szkice są izolowane w sandboxowanych ramkach.
- Obsługuje Claude Code, Codex, Cursor, OpenCode i innych klientów MCP.

**Why do I care:** Największy koszt pracy z agentami przy UI to dla mnie poprawianie kierunku po fakcie. Jeśli ten etap da się przesunąć przed generowanie kodu, oszczędza się sporo iteracji. Jako zespół i tak potrzebujemy wspólnego systemu projektowego, więc tokeny CSS z pliku konfiguracyjnego to dobry pomysł. Przetestowałbym to na jednym ekranie, zanim zrobię z tego proces.

**Link:** [GitHub - PostHog/tastelab](https://github.com/PostHog/tastelab)

## Tablice mieszające potrzebują losowości

**TLDR:** Nowa praca z arXiv dowodzi, że żadna deterministyczna struktura nie obsłuży dynamicznego słownika ze stałym czasem wstawiania i wyszukiwania w liniowej pamięci. Autorzy zamknęli w ten sposób problem, który był otwarty od ponad 35 lat.

**Summary:** Pytanie brzmi, czy tablice mieszające mogą być w pełni deterministyczne. Dla zbioru kluczy znanego z góry takie rozwiązanie istnieje od dawna. Dla słownika dynamicznego, do którego klucze dochodzą w czasie działania, było to otwarte i nawet wpisane na listę problemów ku pamięci Pătraşcu. Autorzy pokazują, że nie da się mieć jednocześnie stałego czasu wstawiania i wyszukiwania oraz liniowej pamięci bez losowości, nawet w sensie zamortyzowanym.

Dowód idzie przez przeciwnika, który widzi zawartość pamięci, zanim wybierze kolejną operację. Z tego wynika kompromis, w którym stały czas wyszukiwania oznacza wielomianowy czas wstawiania. Praca klasyfikuje też długości kluczy, dla których stały czas jest możliwy. Wszystkie główne wyniki zweryfikowano formalnie w języku Lean.

Jako programista frontendu nie zmienię przez to żadnej linijki kodu. Newsletter żartuje, że wynik nie pozwoli ukraść kodu PIN, i trzeba przyznać, że to akurat prawda. Interesujące jest co innego, a mianowicie formalna weryfikacja w Lean, która staje się w teorii informatyki coraz bardziej normalna.

**Key takeaways:**
- Deterministyczny słownik dynamiczny ze stałym czasem operacji i liniową pamięcią nie istnieje.
- Dolna granica wynosi Omega od N log log log N dla ciągu O od N operacji.
- Praca klasyfikuje długości kluczy, dla których stały czas jest możliwy.
- Główne wyniki zostały sprawdzone formalnie w Lean.

**Why do I care:** To ciekawostka teoretyczna, która nie zmieni Twojej architektury. Potwierdza, że losowe funkcje mieszające w Mapach i Setach, z których korzystamy na co dzień, nie są tylko wygodnym skrótem. Są potrzebne z powodów matematycznych, nie dla wygody. Jeśli ktoś w zespole pyta, po co losowość w tablicach mieszających, możesz teraz podać konkretną pracę.

**Link:** [Constant-Time Dynamic Dictionaries Need Randomness](https://arxiv.org/abs/2612.15100v1)
