---
title: "Frontend Focus 770: CSS Wrapped 2026, historia ARIA, MPA zamiast SPA i spadek WordPressa"
excerpt: "Chrome pokazuje 33 nowe funkcje CSS i UI, Alex Russell żąda MPA jako domyślnej architektury, a dane HTTP Archive pokazują, że nowe strony coraz rzadziej powstają na WordPressie."
publishedAt: "2026-12-09"
slug: "frontend-focus-770-css-wrapped-aria-mpa-wordpress"
hashtags: "#frontendfocus #css #html #accessibility #aria #architecture #performance #wordpress #design-systems #ai #career #generated #pl"
source_pattern: "Frontend Focus"
---

## CSS Wrapped 2026

**TLDR:** Zespół Chrome DevRel opublikował czwartą coroczną odsłonę CSS Wrapped. W 2026 roku jest w niej 33 funkcji CSS, HTML i UI, które trafiły do Chrome, podczas gdy w 2025 było ich 22, a w 2024 17.

**Summary:** CSS Wrapped to roczne podsumowanie tego, co w przeglądarce Chrome doszło w warstwie stylów, HTML i interfejsu. Tegoroczna edycja grupuje 33 funkcje w pięć kategorii. Pierwsza to podstawowe komponenty interfejsu, w tym kontrolki formularzy, które mają zmniejszać zależność od JavaScriptu i własnych rozwiązań. Druga to dynamiczne interakcje, czyli deklaratywne przejścia, efekty przewijania i wywoływanie elementów bez skryptu.

Trzecia kategoria dotyczy układu strony i typografii, czwarta produktywności w samym CSS, a piąta nowych API i zmian w tym, jak powstają i są dostarczane strony. Każda funkcja ma interaktywne demo i fragmenty kodu na dedykowanej stronie, a w blogu Chrome jest tylko krótki opis całości. Sama liczba rośnie z roku na rok, ale autorzy przyznają, że to wybór, a nie pełna lista.

Zastrzeżenie jest oczywiste. To zestawienie jednego producenta przeglądarki, więc dotyczy Chrome, a nie wspólnej bazy wsparcia. Przy każdej funkcji trzeba osobno sprawdzić Safari i Firefoksa, zanim wejdzie do produkcyjnego CSS.

**Key takeaways:**
- W 2026 roku Chrome pokazuje 33 funkcje, wobec 22 rok wcześniej i 17 dwa lata temu.
- Funkcje podzielono na pięć kategorii, od komponentów po nowe API.
- Zestawienie dotyczy Chrome, więc wsparcie w innych przeglądarkach trzeba sprawdzić osobno.

**Why do I care:** To dobra lista kontrolna przy planowaniu roku. Przejdźcie ją z zespołem i zaznaczcie, które kawałki JavaScriptu w waszych komponentach da się już zastąpić natywnym rozwiązaniem. Nie traktowałbym jej jednak jako rekomendacji do wdrożenia, bo to materiał marketingowy autora przeglądarki, który nie mówi nic o kosztach migracji.

**Link:** [CSS Wrapped 2026](https://developer.chrome.com/blog/css-wrapped-2026)

## The History of WAI-ARIA

**TLDR:** Vale opisuje, jak ARIA powstała w latach 2004 do 2014, od Accessible DHTML po rekomendację W3C. Na końcu zwraca uwagę na nowy problem, czyli używanie ARIA do wydawania poleceń agentom AI.

**Summary:** ARIA wzięła się z potrzeby, którą stworzył AJAX. Strony zaczęły udawać aplikacje, a przeglądarki nie miały jak przekazać czytnikom ekranu, że dany div jest zakładką albo menu. IBM i Mozilla zaczęły pracę około 2004 roku, a w 2006 pojawił się pierwszy roboczy szkic. Firefox 1.5 miał wczesne wsparcie z dziwną składnią w rodzaju wairole:checkbox, a pełne wsparcie z żywymi regionami przyszło w Firefoksie 3 w 2008 roku.

Droga nie była gładka. Ian Hickson, Anne van Kesteren i Henri Sivonen krytykowali ARIA jako nakładkę na HTML, która dopuszcza konflikt między semantyką a znaczeniem dla dostępności. Przełom przyszedł w 2009 roku, gdy ARIA trafiła do szkicu HTML5, a Internet Explorer 8 i Safari 4 dodały wsparcie. Rekomendacją W3C stała się w marcu 2014 roku. Reguły użycia, które znamy dziś, dochodziły po kolei. Najpierw natywny element zamiast roli, potem klawiatura, a na końcu zakaz ukrywania fokusowalnych elementów i wymóg nazwy dostępnej.

Najciekawsza jest końcówka. Agenci przeglądarkowi czytają drzewo dostępności, bo jest tańsze w tokenach niż zagnieżdżone divy. Część osób zaczęła więc wpisywać w aria-label instrukcje dla modeli językowych, które słyszą też użytkownicy czytników ekranu. Autor zwraca uwagę, że OpenAI zachęcało do dodawania ARIA dla swojej przeglądarki Atlas, a Google uwzględnia drzewo dostępności w ocenie Lighthouse.

**Key takeaways:**
- ARIA powstała, bo HTML nie miał jak opisać własnych widżetów, a pierwsze wsparcie było w Firefoksie i czytnikach ekranu około 2005 roku.
- Spór z WHATWG trwał do 2009 roku, a rekomendacja W3C 1.0 pojawiła się w 2014.
- Używanie aria-label jako kanału komunikacji z agentami AI szkodzi osobom korzystającym z czytników ekranu.

**Why do I care:** Reguła numer jeden, czyli natywny element zamiast roli ARIA, ma dziś więcej sensu niż kiedykolwiek, bo teraz łatwo ulec pokusie dopisywania atrybutów "dla AI". Autor słusznie ostrzega, ale nie mówi, czym zastąpić ten kanał. Jeśli agent ma czytać stronę, potrzebuje osobnego mechanizmu, na przykład WebMCP, a nie podpierania się narzędziem dla ludzi. W code review zacznijcie pytać, dla kogo dany atrybut jest napisany.

**Link:** [The History of WAI-ARIA](https://vale.rocks/posts/aria-history)

## Contemporary Web Architecture Guidance

**TLDR:** Alex Russell, na podstawie ponad stu audytów produktów Microsoftu, zaleca MPA i progresywne ulepszanie jako domyślną architekturę nowych projektów. React i Angular odrzuca jako kulturę, nie tylko technologię.

**Summary:** Punkt wyjścia jest taki, że jakość, czyli wydajność, bezpieczeństwo i dostępność, wynika z opanowania własnego systemu. Zespoły z kiepską wydajnością zwykle nie rozumieją, co zbudowały. Russell proponuje więc zacząć od prostszych narzędzi, bo zostaje wtedy mniej złożoności do opanowania. Domyślnie MPA, bo sesje na większości stron są krótkie, a SPA zwraca koszt początkowego JavaScriptu dopiero po około dziesięciu nawigacjach w sesji.

Dalej idą konkretne praktyki. Porównywać rozwiązania w testach, w których ten sam produkt budowany jest na kilka sposobów. Zakładać współczesne przeglądarki i najgorszy sprzęt oraz sieć. Pytać, czy mapa obrazu byłaby mniejsza niż ładunek LCP. Wyliczyć krytyczne ścieżki użytkownika i automatycznie je testować. Przy tym dyrektorzy i liderzy powinni sami mieć słabe urządzenia. Dla menedżerów lista kończy się wymaganiami, takimi jak progi LCP i INP ostrzejsze niż p75 Google'a i oceniane na p90 lub p95.

Ton jest bardzo ostry. Next.js, Nuxt i TanStack nazwano wzbudzającymi "abject terror", a SPA na Reakcie w 2026 roku "categorical malpractice". Tekst bywa polemiczny, ale większość jego zaleceń da się sprawdzić pomiarem.

**Key takeaways:**
- Domyślnie MPA i progresywne ulepszanie, a SPA tylko z danymi o głębokości sesji.
- Cele wydajnościowe trzeba wyznaczać na percentylach p90 lub p95, na urządzeniach z dolnego końca rynku.
- Rekrutacja powinna sprawdzać znajomość platformy webowej, a nie frameworków.
- Każdy kilobajt JavaScriptu to dług do spłacenia.

**Why do I care:** Z częścią tez się zgadzam. Dane o krótkich sesjach i wymóg porównań w teście to najcenniejsze elementy, bo zamieniają religijny spór o frameworki w pomiar. Słabość jest taka, że doświadczenie Russella pochodzi z dużych produktów Microsoftu, a jego liczby o dziesięciu nawigacjach nie przeniosą się automatycznie na panel administracyjny, w którym użytkownik spędza osiem godzin. Mimo to zróbcie jedno ćwiczenie, czyli zmierzcie mediany głębokości sesji w waszym produkcie, zanim zatwierdzicie kolejny projekt SPA.

**Link:** [Contemporary Web Architecture Guidance](https://infrequently.org/2026/12/contemporary-web-architecture-guidance/)

## Only 22% of new sites run WordPress, down from 31%

**TLDR:** Joost de Valk analizuje dane HTTP Archive i pokazuje, że w listopadzie 2026 WordPress działał na 22% nowych stron wobec 31% rok wcześniej. Ponad 60% nowych stron nie ma żadnego CMS, a zyskują frameworki JavaScript.

**Summary:** Udział WordPressa we wszystkich stronach spadł z 35% do 31%, ale to wolno reagująca liczba, bo liczy też strony sprzed lat. Autor patrzy więc tylko na nowe strony, czyli takie, których nie było w crawlu sprzed dokładnie 12 miesięcy. W listopadzie 2026 to 4 939 835 z 14 810 238 witryn. Wśród nich WordPress ma 21,93%, a strony bez CMS 62,99%, wobec 52,09% rok wcześniej.

Zamiast CMS pojawiają się frameworki. Wśród nowych stron bez CMS React wzrósł z 15,45% do 23,30%, a Next.js z 7,14% do 13,51%. Liczba nowych stron na Next.js poszła z 176 tysięcy do 420 tysięcy. Autor sprawdził, czy to nie błąd detekcji. Strony nie siedzą głównie na vercel.app, a ponad połowa wzrostu przejść z WordPressa na brak CMS to strony, w których crawl znajduje teraz framework.

Przyczyny autor nie zna. Podejrzewa narzędzia AI, które z promptu generują projekty w Reakcie lub Next.js, ale dane pokazują framework, a nie narzędzie. Warto też pamiętać o ograniczeniach. Crawl obejmuje tylko strony z wystarczającym ruchem, a zmiana domeny czyni stronę nową.

**Key takeaways:**
- Udział WordPressa wśród nowych stron spadł z 30,73% do 21,93% w rok.
- Liczba nowych stron na Next.js wzrosła z 176 do 420 tysięcy.
- Shopify rośnie, a WooCommerce na nowych stronach jest już za nim.
- Wskazanie AI jako przyczyny to hipoteza autora, nie pomiar.

**Why do I care:** Dla frontendowca to sygnał rynkowy. Coraz więcej zleceń będzie dotyczyć wygenerowanych projektów w Reakcie, które ktoś musi utrzymać, i to bez CMS, więc treść trafia do kodu lub do headless CMS, jak Sanity, którego liczba nowych stron się podwoiła. Połączcie to z tekstem Russella. Ten sam ruch, który on krytykuje jako zły wybór, jest dziś domyślnym wyborem nowych stron.

**Link:** [Only 22% of new sites run WordPress, down from 31%](https://joost.blog/share-of-new/)

## Event Timing saw a 208 ms click. WebMCP left zero entries.

**TLDR:** Autor testuje, jak przeglądarka mierzy wywołania narzędzi WebMCP. Event Timing nie widzi ich wcale, a gdy zablokowane wątkiem kliknięcie użytkownika czeka, INP wskazuje tylko timer, a nie narzędzie.

**Summary:** WebMCP pozwala stronie rejestrować funkcje, które agent przeglądarkowy wywołuje bezpośrednio. Autor sprawdził w Chrome 158 z włączonymi flagami, co zobaczy monitoring użytkowników. W 110 próbach, 60 wywołań funkcji i formularzy oraz 50 testów atrybucji, obserwator Event Timing nie dostał żadnego wpisu. Czas pracy widać jednak w długich klatkach animacji, na przykład 200 ms dla funkcji synchronicznej.

Praktyczny problem pojawia się, gdy człowiek kliknie w czasie, gdy narzędzie zajmuje wątek. Kliknięcie z 20 ms obsługi ma wtedy INP równy 248 ms, z czego 225 ms to opóźnienie wejścia. Jeśli praca narzędzia biegnie synchronicznie, raport wskazuje ToolExecuteCallback. Jeśli została wznowiona po timerze, widać tylko TimerHandler:setTimeout, bez połączenia z wywołaniem WebMCP.

Autor opisuje też, jak różni dostawcy radzą sobie z rozróżnianiem ruchu automatycznego. Część bibliotek RUM po prostu wyłącza zbieranie dla webdrivera, a eksperyment Datadog z wykrywaniem został zamknięty. Prosi o to, by przeglądarka dawała łącze między blokującym callbackiem a wywołaniem, które go zaplanowało. Pomiary pochodzą z jednej wersji Chrome na fladze testowej, więc wyniki mogą się zmienić.

**Key takeaways:**
- Wywołania narzędzi WebMCP nie tworzą wpisów Event Timing, widać je tylko w długich klatkach.
- Kliknięcie człowieka w czasie pracy narzędzia daje INP około 248 ms przy 20 ms obsługi.
- Po przejściu pracy do timera atrybucja gubi powiązanie z WebMCP.

**Why do I care:** Jeśli wystawicie narzędzia WebMCP w produkcie, wasze dashboardy INP zaczną pokazywać regresje, których nie umiecie wytłumaczyć, bo ruch agenta miesza się z ruchem ludzi. Na razie to eksperymentalna funkcja i nie przebudowywałbym pod nią monitoringu. Warto jednak już teraz trzymać obsługę narzędzi krótką i dzielić ją na małe zadania, bo to ten sam zysk dla człowieka klikającego obok.

**Link:** [Event Timing saw a 208 ms click. WebMCP left zero entries.](https://calendar.perfplanet.com/2026/event-timing-208-ms-click-webmcp/)

## How To Make Your Design System Documentation AI-Ready

**TLDR:** Luke Murphy na podstawie około tysiąca uruchomień agentów pokazuje, że dokumentacje design systemów zawodzą przede wszystkim przez sposób pisania, a nie przez brak MCP czy llms.txt. Agent czyta dosłownie i nie dopyta autora.

**Summary:** Według raportu zeroheight 82% z 123 ankietowanych zespołów używa AI, a 59% mówi, że UI powstaje poza design systemem. Prawie połowa ma serwer MCP, ale tylko 17% ocenia swoją dokumentację jako bardzo gotową dla AI. Autor zbudował narzędzie DS ARC, które daje agentowi osiem zadań, takich jak wybór komponentu, lista propsów czy skróty klawiszowe, i uruchamia je na dokumentacji pobranej zwykłym HTTP.

Błędy dzielą się na luki, niejednoznaczność i ryzyko halucynacji. Największą luką są propsy. W pilotażu trzy z czterech systemów nie umiały odpowiedzieć na pytanie o nie, bo informacja nie była tekstem na stronie. Przy odpowiedziach długich i opisowych te same pytania dawały odpowiedzi pokrywające się w 28 do 61% słów. Dokumentacja pisząca "klawiaturowo dostępne" bez wymienienia klawiszy nic agentowi nie mówi.

Zalecenia są konkretne. Propsy, typy i tokeny jako tekst generowany z kodu. Poziom reguły jako must, must-not, should lub should-not. Zapisane niedozwolone kombinacje. Wymienione klawisze. Autor zastrzega, że to jedno uruchomienie na system z próbki 40 stron, wyniki dla granicznych systemów się wahały, więc zrezygnował z oceny. Co ważne, wynik strukturalny nie przekłada się wprost na wykonanie zadań, bo system z 44% zaliczył wszystkie osiem.

**Key takeaways:**
- Najpierw wypełnić luki w treści, dopiero potem przebudowywać strukturę.
- Propsy, tokeny i klawisze powinny być tekstem, najlepiej generowanym z kodu.
- Reguły mają jawny poziom obowiązywania, a niedozwolone kombinacje są zapisane.
- Agent flagujący rozjazd między Figmą a kodem powinien się zatrzymać, a nie wybierać stronę.

**Why do I care:** To ten przypadek, w którym praca dla agentów poprawia dokumentację dla ludzi. Zapisanie, które klawisze obsługuje dialog i której kombinacji wariantów nie wolno użyć, pomaga też nowej osobie w zespole. Zastrzeżenie dotyczy autora, który sprzedaje podobne narzędzia, i próbki, która jest mała. Zacząłbym od sześciu kroków kontrolnych z końca artykułu, czyli od zwykłego sprawdzenia, czy propsy da się skopiować jako tekst.

**Link:** [How To Make Your Design System Documentation AI-Ready](https://www.smashingmagazine.com/2026/12/how-make-design-system-documentation-ai-ready/)

## Strings in text-overflow: A Win for Truncated Text!

**TLDR:** Chrome 157 dodał text-overflow ze znakowym ciągiem zamiast słowa ellipsis, a Safari 27.3 Beta też to ma. Firefox obsługuje to od 2011 roku. Wkrótce pojawią się też fade i dwuwartościowa składnia.

**Summary:** Zwykle text-overflow ucina tekst wielokropkiem albo wcale. Nowa wartość pozwala wstawić dowolny ciąg, na przykład pauzę, znak w rodzaju strzałki albo pusty napis, który po prostu ucina tekst bez ułamków znaków, jakie zostawia clip. Działa to tylko dla pojedynczej linii, więc musi być ustawione white-space nowrap i overflow inny niż visible. Dla wielu linii służy line-clamp.

Autor zwraca uwagę, że ciąg nie jest klikalny. Napis w rodzaju "read more" w nawiasach kwadratowych wygląda jak przycisk, ale nim nie jest. Rozwijanie trzeba więc zrobić na samym elemencie, na przykład przez hover, a wartość nie jest animowalna. Składnia dwuwartościowa, która pozwala oznaczyć początek i koniec przewijanego tekstu, działa na razie tylko w Firefoksie.

Na horyzoncie jest fade, czyli płynne wygaszanie końca linii, określane długością lub procentem. Autor myśli, że razem z line-clamp zrobi to przydatne zestawienie, gdy wsparcie dojdzie do wszystkich przeglądarek.

**Key takeaways:**
- text-overflow z ciągiem jest w Chrome 157, Firefoksie i Safari 27.3 Beta.
- Działa tylko dla jednej linii, wielolinijkowy tekst obsługuje line-clamp.
- Ciąg nie jest klikalny ani animowalny.
- Dwuwartościowa składnia jest na razie tylko w Firefoksie.

**Why do I care:** To drobiazg, ale tani. Zastępuje obejścia z pseudoelementami przy obcinaniu nazw w tabelach i listach. Czekałbym jeszcze z zależnością od niego, bo do Baseline brakuje stabilnego Safari, a zła degradacja polega tu na tym, że ciąg po prostu się nie pokaże i zostanie zwykłe obcięcie, więc ryzyko jest małe.

**Link:** [Strings in text-overflow: A Win for Truncated Text!](https://css-tricks.com/css-text-overflow-strings/)

## Anchored Auto Layout

**TLDR:** Adam Argyle wydał bibliotekę CSS, która pozwala opisywać pozycjonowanie kotwic atrybutami data na elemencie. Daje przejścia, zapytania o wybraną pozycję zapasową i morfowanie, ale wymaga typowanego attr().

**Summary:** Biblioteka opakowuje natywny anchor positioning. Nadajesz elementowi nazwę kotwicy atrybutem, a drugi element przypinasz do niej i mówisz, z której strony ma się pojawić i jak ma się odwracać, gdy brakuje miejsca. Tam, gdzie kotwica się przesuwa, element może płynnie za nią jechać, bo to zwykłe przejście na insetach. Dochodzą zapytania kontenerowe o to, która pozycja zapasowa wygrała, więc strzałkę podpowiedzi można ustawić zależnie od strony.

Autor pokazuje też morfowanie, czyli dopasowanie szerokości i wysokości elementu do komórki siatki, oraz zakres nazw, który pozwala powtarzać te same nazwy w każdej komórce. Przykłady to lista z archiwizacją, tabela z przesuwanym podziałem i lustrzane odbicie interfejsu dla RTL bez dodatkowego CSS.

Ograniczenia są jasno opisane. Potrzebny jest typowany attr(), czyli Chrome i Edge 133 lub nowsze oraz Firefox 155, a zapytanie o kotwicę wymaga Chrome i Edge 143. Przełączanie krawędzi skacze, bo inset nie interpoluje z auto, a elementy są absolutne, więc po przewinięciu nie odwracają się względem okna. Komentujący skarżą się na nazwy atrybutów z emoji.

**Key takeaways:**
- Pozycjonowanie kotwic opisuje się atrybutami data na elemencie.
- Zapytanie kontenerowe pozwala sprawdzić, która pozycja zapasowa wygrała.
- Wymaga typowanego attr(), więc nie działa jeszcze w Safari.
- Przełączanie krawędzi nie animuje się płynnie bez dodatkowej opcji.

**Why do I care:** Anchor positioning rozwiązuje stary problem tooltipów i menu bez Popper.js, ale ta biblioteka stawia zakład na składnię, która jeszcze nie działa wszędzie. Do eksperymentów i wewnętrznych narzędzi to dobry pomysł. Do produktu dla klientów poczekałbym na Safari, a atrybuty z emoji w nazwach są dla mnie przeszkodą, której zespół nie będzie chciał utrzymywać.

**Link:** [Anchored Auto Layout](https://nerdy.dev/anchored-auto-layout)

## AI made me quit my developer career

**TLDR:** Francesco Schwarz po 13 latach pracy odchodzi z zawodu. Twierdzi, że AI odebrało mu to, co lubił w pracy, i opisuje napady lęku, które z tego wynikły.

**Summary:** Autor opisuje spotkanie, na którym kolega ogłosił emeryturę, a on poczuł zazdrość. Według niego każda rozmowa w pracy trafia w końcu na temat AI. Zanikają spory oparte na doświadczeniu, bo ktoś wkleja wygenerowaną odpowiedź i dyskusja się kończy. Zrezygnowałby też z wygłaszania wykładu o samym CSS, bo nie dotyczy AI. Dla niego radość była w drodze do wyniku, w dopracowywaniu API komponentu i szukaniu dostępnego rozwiązania, a nie w samym wyniku.

Dalej opisuje objawy. Od czerwca napady lęku i problemy z koncentracją, w październiku silny atak. Poprosił o pomoc, zmniejszył etat do 80%, poszedł na zwolnienie, zaczął leki i terapię. Mimo to objawy utrzymały się ponad pięć miesięcy, więc za radą lekarza odchodzi z firmy i z zawodu. Pochwala przy tym kolegów z firmy jambit za wsparcie.

Tekst jest osobisty, a nie argumentem o AI. Autor sam zaznacza, że nie jest przeciwko AI i widzi, jak współpracownicy zyskują na produktywności. Cytuje Terence'a Tao o dowodzie wygenerowanym przez model, z którego "nauczyliśmy się prawie niczego", oraz socjologa Hartmuta Rosę o przyspieszeniu społecznym.

**Key takeaways:**
- Autor opuszcza zawód po 13 latach pracy jako deweloper, nie tylko firmę.
- Głównym powodem jest utrata sensu pracy, która polegała na rzemiośle, a nie na wyniku.
- Pomogły mu rozmowa z przełożonymi, mniejszy etat, zwolnienie i terapia.
- Nie wzywa do odrzucenia AI, tylko opisuje, że sam nie chce w tym uczestniczyć.

**Why do I care:** To nie jest tekst o technologii, tylko o zespołach. Jeśli prowadzicie ludzi, zadajcie sobie pytanie, czy w waszej kulturze jest jeszcze miejsce na rozmowę o rzemiośle, bez uzasadniania jej związkiem z AI. Nie wyciągałbym z jednej historii wniosków o całej branży, ale jest wyraźnym sygnałem, że presja na szybkość kosztuje niektórych bardziej, niż pokazują wskaźniki produktywności. Uwagi o zdrowiu psychicznym traktuję poważnie i szanuję, że autor poprosił o pomoc wcześnie.

**Link:** [AI made me quit my developer career](https://isellsoap.net/articles/ai-made-me-quit-my-developer-career/)
