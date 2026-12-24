---
title: "Zły zegar kryptografii, phishing w Web3 i cognitive offloading"
excerpt: "HackerNoon o tym, jak AI przyspiesza odkrycia zagrażające szyfrowaniu, o wieloetapowym phishingu w Web3 i o oddawaniu myślenia maszynom."
publishedAt: "2026-12-23"
slug: "zly-zegar-kryptografii-web3-phishing-cognitive-offloading"
hashtags: "#HackerNoon #security #ai #agents #web3 #devtools #cognition #generated #pl"
source_pattern: "HackerNoon"
---

## Obserwowaliśmy zły zegar

**TLDR:** Autor twierdzi, że przez lata liczyliśmy czas do pojawienia się komputerów kwantowych, a ryzyko może przyjść szybciej z innej strony. AI przyspiesza odkrycia matematyczne, a organizacje wymieniają kryptografię w tempie ludzkim, nie maszynowym.

**Summary:** Punkt wyjścia to wspólne oświadczenie ośmiu dużych firm technologicznych z 2 grudnia, w którym między innymi Amazon, Anthropic, Apple, Google, Microsoft i OpenAI wzywają do szybszego przejścia na silniejszą kryptografię. Wcześniej Anthropic opublikował badania matematyczne wykonane z pomocą niewydanych modeli Claude, dotyczące podstaw kryptografii opartej na kratach, czyli tej, która ma przetrwać atak kwantowy. Autor zaznacza, że wyniki są teoretyczne i nie łamią żadnego wdrożonego systemu. Dwa dni później amerykańskie służby przyznały, że firmy z czołówki AI zgłosiły im prywatnie kolejne odkrycia dotyczące niektórych systemów szyfrowania.

Z tego wyrasta jego model trzech zegarów. Pierwszy mierzy, jak szybko da się znaleźć nową podatność, i tu AI przyspiesza najbardziej. Drugi mierzy, jak szybko organizacje potrafią zaktualizować systemy, a ten ogranicza budżet, kultura i procesy decyzyjne. Trzeci mówi, jak długo dane muszą pozostać tajne, i dla dokumentacji medycznej czy własności intelektualnej to bywają dekady. Do tego dochodzi znany scenariusz zbierania zaszyfrowanych danych teraz, żeby odczytać je później. Hasło można zmienić, historii choroby nie.

Autor dodaje wątek Web3. Cała idea „nie ufaj, weryfikuj" opiera się na założeniu, że matematyka pod spodem jest twarda. Pytanie, jak zdecentralizowana sieć miałaby skoordynować awaryjną zmianę kryptografii i co zrobić z uśpionymi portfelami, których właściciele nigdy nie zmigrują. Jego praktyczna rada to crypto-agility, czyli projektowanie systemów tak, żeby mechanizm kryptograficzny dało się wymienić. Proponuje też cztery pytania dla zespołów produktowych. Gdzie używamy kryptografii, jak długo dane muszą być bezpieczne, jak przygotowani są nasi dostawcy i jak szybko wymienilibyśmy fundamentalny mechanizm.

**Key takeaways:**
- Dotychczasowe odkrycia AI w kryptografii są teoretyczne, ale kilka firm i NSA potraktowało je poważnie.
- Odkrycia przyspieszają do tempa maszyn, a wymiana infrastruktury zostaje w tempie ludzi.
- Crypto-agility, czyli możliwość wymiany algorytmów, staje się wymaganiem projektowym.

**Why do I care:** To jest głównie temat dla architektów i zespołów bezpieczeństwa, ale frontendowiec też dotknie go w praktyce. Hardkodowane założenia o algorytmach podpisów, tokenach czy certyfikatach w aplikacjach klienckich będą trudne do zmiany. Autor trochę przesadza z dramatyzmem, bo sam przyznaje, że nic nie zostało złamane. Mimo to pytanie „jak szybko to wymienimy" warto zadać przy następnym przeglądzie architektury.

**Link:** [We Were Watching the Wrong Clock](https://hackernoon.com/we-were-watching-the-wrong-clock)

## Co jeśli AI już złamało szyfrowanie, a nikt nam nie mówi

**TLDR:** Autor pyta, czy na pewno dowiedzielibyśmy się o przełomie w łamaniu kryptografii, skoro rządy przez dekady ukrywały takie odkrycia. Jego wskaźnikiem ostrzegawczym są uśpione adresy bitcoinowe, w tym te przypisywane Satoshiemu.

**Summary:** Tekst zaczyna się od przypomnienia, że to nie pierwszy raz, gdy państwo trzyma matematykę w tajemnicy. Brytyjscy badacze z GCHQ opracowali podstawy kryptografii klucza publicznego na początku lat siedemdziesiątych, a świat dowiedział się o tym dopiero w 1997 roku. W Stanach działa też ustawa z 1951 roku, która pozwala nakładać tajemnicę na patenty zagrażające bezpieczeństwu narodowemu, nawet gdy wynalazek powstał w prywatnej firmie. Na tym tle autor wspomina o zgłoszonym przez matematyka z Anthropic dowodzie hipotezy Riemanna z pomocą AI, który nadal czeka na weryfikację. Przyznaje, że sam dowód nie łamie żadnego szyfru, ale pokazuje, jak słabo przewidujemy, które problemy zostaną trudne.

Dalej rozważa scenariusz, w którym ktoś ma praktyczną metodę łamania szeroko używanej kryptografii. Państwo, które to odkryło, miałoby ogromną przewagę wywiadowczą i niewielką motywację, żeby informować świat. Nie wiedziałoby też, czy rywal nie doszedł do tego samego niezależnie. Bitcoin jest tu o tyle ciekawy, że to publiczny rejestr. Wczesne adresy mają ujawnione klucze publiczne, więc masowy, niewyjaśniony ruch na wielu dawno uśpionych portfelach byłby sygnałem. Pojedynczy ruch nic nie dowodzi, bo klucze się odnajduje, dziedziczy albo kradnie.

Najciekawsze są fragmenty o skutkach. Poprawki bezpieczeństwa mogą same podpowiadać atakującym, gdzie szukać, a AI robi analizę łatek szybciej niż ludzie. Jeśli złamana matematyka stoi także za podpisami aktualizacji, trzeba się zastanowić, jak uwierzytelnić samą poprawkę. Autor kończy względnie optymistycznie. Uważa, że możemy wyjść z tego z lepszym bezpieczeństwem niż dziś, ale coraz bardziej zależnym od inteligencji, której nie umiemy ocenić.

**Key takeaways:**
- Rządy mają precedensy i prawne narzędzia, żeby utrzymać odkrycia kryptograficzne w tajemnicy.
- Nie ma dowodu, że AI złamało jakikolwiek szyfr, autor pyta tylko, czy zostalibyśmy poinformowani.
- Masowy ruch na uśpionych portfelach bitcoinowych byłby publicznie widocznym sygnałem.

**Why do I care:** Z perspektywy konsultanta to bardziej esej niż analiza, i warto go czytać krytycznie. Cała konstrukcja stoi na hipotezie bez dowodów, a autor sam to przyznaje, więc łatwo wyciągnąć z niej zbyt mocne wnioski. Praktyczny wniosek jest jednak zbieżny z poprzednim tekstem. Systemy, w których nie da się wymienić algorytmu bez przepisywania połowy kodu, są dziś wyraźnym długiem.

**Link:** [What If AI Has Already Broken Encryption and Nobody Is Telling Us?](https://hackernoon.com/what-if-ai-has-already-broken-encryption-and-nobody-is-telling-us)

## Wieloetapowy phishing w Web3 z komunikacją przez blockchain

**TLDR:** Analiza kampanii podszywającej się pod airdrop Hyperliquid pokazuje pięcioetapowy lejek w serwisie X i ładunek, który pobiera adres serwera sterującego z kontraktu w sieci Base. Skrypt omija skanery i wyciąga środki przez podpisy Permit.

**Summary:** Kampania zaczyna się od fałszywego konta z literówką w nazwie i sztucznie nadmuchaną liczbą obserwujących. Zamiast zewnętrznego linku, który wyłapałyby filtry spamu, używa łańcucha natywnych funkcji platformy. Skrócony adres udaje oficjalną transmisję, prowadzi do wpisu, potem do artykułu o rzekomym głosowaniu społeczności, a dalej do osadzonej karty ze skracaczem linków, który rotuje świeżo zarejestrowane domeny. Dopiero tam użytkownik trafia na stronę z przyciskami do zgłoszenia airdropu.

Strona jest przygotowana także przeciw skanerom. Główny adres ma restrykcyjną politykę bezpieczeństwa treści i nie zawiera aktywnych skryptów, więc wygląda niewinnie. W kodzie jest za to tekst skierowany do klasyfikatorów opartych na LLM, który zapewnia, że nie ma żadnych próśb o połączenie portfela. Prawdziwy ładunek ukrywa się w skrypcie udającym bibliotekę graficzną w wersji, która nigdy nie istniała. Zanim skrypt cokolwiek zrobi, sprawdza, czy działa w przeglądarce bez interfejsu i czy zainstalowano portfele deweloperskie, jak MetaMask Flask. Jeśli tak, kończy działanie.

Potem następuje technika zwana EtherHiding. Zaszyfrowany adres serwera sterującego leży w kontrakcie w sieci Base i skrypt odczytuje go zwykłym zapytaniem tylko do odczytu, więc zablokowanie domeny niczego nie przerywa. Pobrany pakiet zawiera nagrywanie sesji ofiary i ukryty iframe o zerowym rozmiarze, który przekazuje żądania podpisu przez inną domenę. Dzięki temu rozszerzenia portfeli widzą czystą domenę zamiast domeny phishingowej. Konfiguracja odłącza portfele z mniej niż 70 dolarami, blokuje zamknięcie karty i do pięćdziesięciu razy ponawia prośbę o podpis, gdy ofiara odrzuca. Autor kończy listą wskaźników kompromitacji oraz radą, by wallety pokazywały zarówno domenę strony nadrzędnej, jak i ramki.

**Key takeaways:**
- Lejek wykorzystuje natywne funkcje serwisu X, żeby uniknąć filtrów linków.
- Adres serwera sterującego jest w kontrakcie w blockchainie, więc zablokowanie domen go nie wyłącza.
- Ukryty iframe maskuje domenę, z której wychodzi żądanie podpisu.

**Why do I care:** To jest tekst dla ludzi od bezpieczeństwa i autorów portfeli, ale technika z iframe i postMessage dotyczy każdego, kto pracuje z Web3 w przeglądarce. Dla frontendowca jest to przypomnienie, że polityka bezpieczeństwa treści i izolacja ramek to realna obrona, a nie checkbox. Warto też zauważyć, że ostrzeżenia portfeli oparte wyłącznie na reputacji domeny dają tu fałszywe poczucie bezpieczeństwa.

**Link:** [Anatomy of a Multi-Stage Web3 Phishing Campaign: 5-Hop Funnels and On-Chain C2](https://hackernoon.com/anatomy-of-a-multi-stage-web3-phishing-campaign-5-hop-funnels-and-on-chain-c2)

## Cognitive offloading i myślenie własną głową w erze AI

**TLDR:** Autor opisuje zmęczenie poznawcze po całym dniu przetwarzania treści wygenerowanych przez AI. Proponuje świadome przerwy bez produkcji wyników oraz używanie AI do porządkowania własnych myśli, a nie do ich zastępowania.

**Summary:** Punkt wyjścia to doświadczenie, które wielu z nas zna. Dzięki AI robimy więcej w ciągu dnia, ale większość energii idzie na czytanie, porównywanie i weryfikowanie cudzych wyników. Autor powołuje się na pracę Risko i Gilberta o odciążaniu poznawczym oraz na badanie z konferencji CHI z 2025 roku, w którym ankietowano 319 pracowników umysłowych. Wynika z niego, że generatywna AI nie usuwa wysiłku, tylko przesuwa go z tworzenia na sprawdzanie, składanie i nadzór. Dokłada do tego pojęcie resztek uwagi Sophie Leroy, czyli części uwagi, która zostaje przy poprzednim zadaniu po przełączeniu.

Z tego wynikają proste zalecenia. Trzeba świadomie wyznaczać czas, w którym nic nie jest do rozwiązania i niczego nie trzeba zamieniać w użyteczny wynik. Potem warto skierować uwagę do wewnątrz i zapytać, co się dziś czuło, gdzie było napięcie, co stało za reakcją. Autor proponuje też użyć AI do zewnętrznego zapisu myśli, na przykład rozbić trudną rozmowę na fakty, interpretacje, emocje, reakcje i założenia. Sens nadawać może jednak tylko człowiek.

Z perspektywy krytycznej tekst jest szczery, ale ma luki. Opiera się głównie na osobistym doświadczeniu i jednym badaniu ankietowym, a zalecenia nie mają żadnego pomiaru skuteczności. Na końcu autor reklamuje własne narzędzie DriftLens, o którym wcześniej nie wspominał, co każe czytać tezę o AI wspierającej introspekcję ostrożniej. Brakuje też rozmowy o tym, że organizacje wymagają dziś większego tempa, więc rada „zrób przerwę" trafia w jednostkę, a nie w system pracy.

**Key takeaways:**
- AI przesuwa wysiłek poznawczy z tworzenia na weryfikację i nadzór.
- Częste przełączanie między narzędziami zostawia resztki uwagi na poprzednich zadaniach.
- Zewnętrzny zapis myśli pomaga w introspekcji, ale interpretacja zostaje po stronie człowieka.

**Why do I care:** Każdy, kto prowadzi kilka sesji agentów naraz, zna ten stan po południu. Wniosek jest praktyczny. Jeśli review wygenerowanego kodu jest dziś główną częścią pracy, to trzeba ją planować jak pracę głęboką, z blokami czasu i ograniczeniem liczby równoległych wątków. To też argument dla zespołów, żeby nie mierzyć produktywności samą liczbą wygenerowanych zmian.

**Link:** [Cognitive Offloading and the Art of Thinking for Ourselves in the AI Era](https://hackernoon.com/cognitive-offloading-and-the-art-of-thinking-for-ourselves-in-the-ai-era)
