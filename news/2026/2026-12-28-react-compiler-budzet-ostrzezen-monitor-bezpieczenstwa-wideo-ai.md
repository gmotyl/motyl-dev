---
title: "React Compiler z budżetem ostrzeżeń, lokalny monitor bezpieczeństwa i sitcom za 18 dolarów"
excerpt: "Cztery teksty z HackerNoon o migracji aplikacji Next.js na React Compiler, pilnowaniu własnego Linuksa, kosztach wideo z AI i śledzeniu zmian w dokumentach klauzula po klauzuli."
publishedAt: "2026-12-28"
slug: "react-compiler-budzet-ostrzezen-monitor-bezpieczenstwa-wideo-ai"
hashtags: "#hackernoon #react #react-compiler #nextjs #frontend #security #ai #generated #pl"
source_pattern: "HackerNoon"
---

## React Compiler zgłosił setki problemów. Jak zespół zbija tę liczbę

**TLDR:** Zespół włączył React Compiler w aplikacji Next.js dla klientów i jego tryb lintowania zgłosił setki problemów. Zamiast naprawiać wszystko naraz, ustawili w CI limit na plik, który może tylko maleć. Większość poprawek usuwała kod.

**Summary:** Włączenie kompilatora to jedna linijka w konfiguracji. Zespół przypiął wersję 1.0.0 i zostawił wszystkie ręczne memoizacje, tak jak radzi dokumentacja Reacta. Build nigdy nie pada. Kompilator po cichu pomija to, czego nie uznaje za bezpieczne, więc każda diagnostyka oznacza komponent działający bez optymalizacji. To wygodne i trochę zdradliwe, bo nikt nie zauważy braku optymalizacji, jeśli nie będzie jej liczył.

Najciekawszy przypadek to teksty w rodzaju "2 minuty temu", które zamarzły. Funkcja formatująca czas sama czytała zegar, a kompilator zakłada, że importowane funkcje są czyste, i zapamiętuje ich wynik dla tych samych argumentów. Poprawka polegała na przekazaniu aktualnego czasu jako argumentu, z jednego wspólnego zegara odświeżanego co 30 sekund. Podobnie zachowałyby się licznik minut sesji, edytor tekstu z mutowalną instancją i hook stronicowania czytający cache zapytań. Dwa ostatnie dostały jawne wyłączenie z kompilacji. Autor pisze, że kompilator pomija to, czego nie potrafi udowodnić jako bezpieczne, a chwilę później sam pokazuje, że czystości cudzych funkcji nikt tu nie dowodzi. To założenie. Jeśli ktoś czyta pierwsze zdanie jak gwarancję, skończy z zamrożonymi danymi na ekranie.

Mechanizm budżetu jest prosty i bardzo mi się podoba. Skrypt uruchamia regułę Biome, która działa jeszcze w eksperymentalnej grupie, liczy diagnostyki w każdym pliku i porównuje je z zapisanym limitem. Plik ponad limit przewraca kontrolę. Plik poniżej limitu też, dopóki ktoś nie zaktualizuje zapisanej liczby. Dzięki temu postęp nie cofa się po cichu. Użytkownicy ESLint mają te same reguły we wtyczce dla hooków Reacta.

Najwięcej problemów dotyczyło refów i efektów. Stan kopiowany z propsów w efekcie zastąpili wzorcem, w którym lokalny szkic istnieje dopiero od chwili, gdy użytkownik zacznie pisać, a przeniesienie pól z automatycznym zapisem do wspólnego komponentu usunęło 626 linii. Formularze w dialogach montują się od nowa przy każdym otwarciu. Refy trzymające najnowszy callback zastąpił Effect Event z Reacta 19.2. Uważałbym przy tym szkicu. Dawny efekt przy zmianie wartości z serwera nadpisywał pole i czyścił błąd, a nowa wersja trzyma to, co użytkownik wpisał. Może tak jest lepiej, ale to zmiana zachowania, a tekst jej tak nie nazywa.

W przeglądzie kodu wyszły cztery błędy i wszystkie siedziały w ścieżkach obsługi niepowodzeń, na przykład po nieudanym zapisie kolejności elementów. To mówi sporo o takich refaktorach. Brakuje mi dwóch rzeczy. Nie ma ani słowa o testach, które miałyby te błędy wyłapać, i nie ma żadnego pomiaru wydajności przed i po. Wiemy, że liczba ostrzeżeń spadła do ułamka. Nie wiemy, czy użytkownik cokolwiek poczuł.

**Key takeaways:**
- Limit diagnostyk na plik, który tylko maleje, pozwala migrować stopniowo i blokuje regresje w każdym pull requeście.
- Funkcje czytające zegar lub inny zewnętrzny stan podczas renderowania mogą po kompilacji pokazywać stare wartości.
- Usunięcie efektu zmienia czasem zachowanie, więc ścieżki błędów trzeba przejrzeć osobno.

**Why do I care:** Ten tekst biorę do następnej migracji niemal w całości, bo budżet w CI działa też dla typów w trybie strict czy reguł dostępności. Architektonicznie ważniejsza jest jednak druga lekcja. React Compiler zamienia bałagan w czystości funkcji, który dotąd uchodził na sucho, w widoczne błędy, więc przed włączeniem warto przeszukać kod pod kątem odczytów zegara i mutowalnych obiektów. I zmierzyć interakcje przed oraz po, żeby po kwartale pracy mieć coś więcej niż mniejszą liczbę w pliku.

**Link:** [React Compiler Flagged Hundreds of Problems in Our Next.js App: Here's How We're Cutting Them Down](https://hackernoon.com/react-compiler-flagged-hundreds-of-problems-in-our-nextjs-app-heres-how-were-cutting-them-down)

## Lokalny monitor bezpieczeństwa w Pythonie i na narzędziach Linuksa

**TLDR:** Autor zbudował w Pythonie i FastAPI narzędzie RADAR, które zbiera w jednym miejscu kontrole hosta i sieci domowej lub firmowej. Większość włamań bierze się z banalnych zaniedbań, takich jak usługa wystawiona na świat albo nieczytane logi. Tekst jest pełen praktycznych zabezpieczeń, ale pomija pytanie, ile uprawnień ma sam monitor.

**Summary:** Punkt wyjścia jest trzeźwy. Zanim zaczniesz się bać nowej kryptoanalizy, sprawdź, co na twoich maszynach działa i nasłuchuje. Wykrywanie urządzeń zaczyna się od pasywnego odczytu tablicy sąsiadów w jądrze, bez wysłania choćby pakietu. Aktywne skanowanie jest ograniczone do podsieci z 254 hostami, bo przeczesanie dużej sieci firmowej o ponad 260 tysiącach adresów jest powolne i hałaśliwe. Fajny szczegół dotyczy wykrywania przez SSDP. Urządzenie podaje adres pliku z opisem, a pobieranie go na ślepo pozwala wrogiemu sprzętowi zmusić twoje narzędzie do odpytania dowolnego serwera.

Na hoście monitor szuka procesów uruchomionych z usuniętych plików lub z katalogów tymczasowych, a także serwerów WWW i baz danych, które nagle odpalają powłokę. Porównuje też stan usług, gniazd i ważnych plików z zapisanym punktem odniesienia. Na nieużywanych portach stawia wabiki. Jedno połączenie to tylko sonda, a trzy różne porty w ciągu dwóch minut to już skan. Autor nazywa te wabiki pułapką bez fałszywych alarmów i tu się nie zgadzam. Firmowy skaner inwentaryzacyjny albo źle skonfigurowany klient bazy też w nie wpadnie.

Dobrze wypadają fragmenty o obronie. Nagłówkowi z adresem klienta wolno ufać tylko wtedy, gdy połączenie przyszło od znanego proxy. Reguły zapory domyślnie działają na sucho, omijają adresy z listy dozwolonych, mieszkają w osobnej tablicy i wygasają w jądrze, nawet gdy program padnie. Sam panel nasłuchuje tylko lokalnie. Autor przypomina też, że nazwy kontenerów i nagłówki przeglądarki kontroluje atakujący, więc przeglądarka logów łatwo staje się dziurą XSS.

Teraz to, o czym tekst milczy. Proces bez uprawnień roota nie sprawdzi ścieżek programów należących do innych użytkowników, więc część obiecanych kontroli będzie ślepa. Żeby odpytywać Dockera, potrzebuje dostępu do jego gniazda, a to w praktyce uprawnienia roota. I wreszcie nadanie surowych gniazd bezpośrednio programowi nmap daje je każdemu lokalnemu użytkownikowi, który może go uruchomić, razem z silnikiem skryptów. Hasło o działaniu bez roota brzmi lepiej niż ten model uprawnień na to zasługuje. Kod jest otwarty na licencji MIT, więc można to sprawdzić samemu.

**Key takeaways:**
- Pasywne źródła i twardy limit zakresu skanowania pozwalają poznać sieć bez zalewania jej pakietami.
- Automatyczne blokady wymagają trybu na sucho, listy dozwolonych adresów i wygasania po stronie jądra.
- Narzędzie bezpieczeństwa potrzebuje własnego modelu zagrożeń, łącznie z pytaniem o dostęp do Dockera i uprawnienia programu nmap.

**Why do I care:** Deweloperzy frontendu uruchamiają serwery deweloperskie, kontenery i bazy na laptopach, często dostępne dla całej sieci w kawiarni. Już sama lista kontroli z tego tekstu nadaje się na godzinny przegląd własnej maszyny. Dla architekta najcenniejsze są uwagi o wewnętrznych panelach, czyli o zaufaniu do nagłówków proxy, tokenach w adresach URL i niezabezpieczonym renderowaniu logów. Te błędy widuję w narzędziach pisanych "tylko dla nas" znacznie częściej niż w produktach dla klientów. Zanim zainstalowałbym RADAR na czymś ważnym, przejrzałbym, z jakimi uprawnieniami naprawdę działa.

**Link:** [Building a Local-First Security Monitor With Python, FastAPI and Linux Primitives](https://hackernoon.com/building-a-local-first-security-monitor-with-python-fastapi-and-linux-primitives)

## Wideo z AI pod koniec 2026 roku, test za 18 dolarów

**TLDR:** Autor nakręcił ten sam trzydziestosekundowy skecz dwa razy, w Gemini Omni i w Kling, za łącznie 18 dolarów i 5 centów. Twarze i dialogi wychodzą dobrze, ale trzysekundowa cisza przed puentą okazała się najtrudniejsza do wyreżyserowania.

**Summary:** Skecz to parodia klasyka Monty Pythona. Programista zastąpiony przez agentów kodujących chce zostać mechanikiem, a doradczyni tłumaczy mu, że samochody aktualizują się dziś same. Potem ma być cisza i pytanie, czy jest może coś z lwami. Całość zajęła około godziny i pięćdziesięciu minut, z czego 41 minut to czekanie na maszyny. Kosztorys obejmuje 21 obrazów referencyjnych, a potem generowanie w obu narzędziach, gdzie Kling wyszedł ponad dwa razy drożej od Google.

Oba narzędzia powiedziały bezbłędnie wszystkie 48 sprawdzanych słów i utrzymały spójne postacie. Różniły się sposobem porażki. Kling trzymał plan ujęć co do sekundy, po czym w scenie ciszy wygłosił puentę prosto do kamery. Skopiował też niezgrabny gest palca przy nosie z klatki kluczowej. Omni sam złapał komiczny rytm, ale raz oddał kwestię niewłaściwej postaci, a po prośbie o gesty trzymania klucza wręczył bohaterowi prawdziwy klucz. Edycja konwersacyjna zmieniała obraz, lecz nie potrafiła ruszyć ścieżki głosu.

Praktyczne wnioski są konkretne. Wygląd ustal na nieruchomych klatkach, szkice rób w najtańszej rozdzielczości i podnoś jakość dokładnie tego ujęcia, które zaakceptowałeś, bo nowy render to nowe aktorstwo. Poprawka, która zadziałała w krótkim fragmencie, zawiodła w pełnych 30 sekundach z identycznym promptem. Obie finalne wersje trzeba było skleić z dwóch generacji. Autor dopisał później, że Kling 4.5 wprowadził tryb szkicu z podbiciem do 1080p, ale stracił narzędzia referencyjne, a GPT-6.3 Astra wbrew nagłówkom wideo nie generuje.

Autor sam przyznaje, że to jeden skecz i jedno podejście, a jakość oceniał model AI. Ja dodałbym, że 18 dolarów to tylko rachunek za API. Nie ma w nim czasu kogoś, kto umie napisać skrypty, dobrać ujęcia i wyłapać błędną kwestię, a jego automatyczna kontrola raz ją przegapiła. Teza, że przy zbliżonych modelach wygrywa proces, brzmi rozsądnie, choć jego własny eksperyment pokazuje, że narzędzia mylą się w zupełnie różny sposób, więc wybór nadal ma znaczenie. Długa część o dystrybucji i zasadach monetyzacji YouTube oraz TikTok słusznie przypomina, że tania produkcja nie daje widowni.

**Key takeaways:**
- Spójność postaci i dosłowny dialog przestały być głównym problemem, a kłopot przeniósł się na wyczucie czasu.
- Budżetuj liczbę podejść, zwykle trzy do czterech na użyteczne ujęcie, zamiast samych sekund gotowego filmu.
- Własne referencje, prompty i log generacji trzymaj u siebie, bo model może zniknąć, tak jak zniknęła Sora.

**Why do I care:** To głównie historia dla twórców i ludzi od produktu, ale programiści budujący funkcje generatywne powinni ją przeczytać. Interfejs takiej funkcji musi pozwalać zachować zaakceptowane ujęcie, porównać warianty i pokazać koszt przed kliknięciem, bo ponowne generowanie nie jest operacją idempotentną. Model traktowałbym jako wymienny moduł za własną warstwą, a nie fundament architektury. Jeśli potrzebujesz filmu demonstracyjnego produktu, spróbuj, tylko doliczaj swoje popołudnie do tych osiemnastu dolarów.

**Link:** [The State of AI Video Generation in Late 2026: Tools, Costs and Workflows, Tested for $18](https://hackernoon.com/the-state-of-ai-video-generation-in-late-2026-tools-costs-and-workflows-tested-for-$18)

## Rejestr zmian klauzula po klauzuli, zanim powstanie streszczenie

**TLDR:** Zdanie "zaktualizowano proces akceptacji" nic nie daje osobie, która ma zmianę wdrożyć. Autor proponuje najpierw zbudować tabelę zmian ze starym i nowym brzmieniem oraz lokalizacją, a dopiero z niej wyprowadzić streszczenie.

**Summary:** Przykładem są dwie wymyślone wersje polityki przyjmowania dostawców. Próg wymagający zgody spada z 10 tysięcy do 5 tysięcy jednostek, pojawia się tryb awaryjny, zapis o dokumentacji przesuwa się bez zmiany treści, a odesłanie wskazuje inny załącznik. Ogólne streszczenie wrzuciłoby to wszystko do jednego worka. Rejestr trzyma każdą zmianę osobno i oddziela to, co widać w tekście, od interpretacji, którą ktoś musi potwierdzić.

Metoda zaczyna się od zapisania, który plik jest bazowy, który nowy i czego brakuje. Nie zgaduje się kolejności po słowie "final" w nazwie. Potem dopasowuje się klauzule. Zwykły diff linia po linii nie odróżni przeniesienia od usunięcia, więc trzeba patrzeć na nagłówki i treść, a niepewne pary zostawić do przeglądu. Przy normalizacji tekstu nie wolno zgubić liczb, przeczeń ani różnicy między "musi" a "może". Bardzo podoba mi się obserwacja o załącznikach. Zmiana odesłania jest faktem, ale bez obu załączników nie wiadomo, czy zmieniła się sama lista kontrolna.

Asystent AI ma tu proponować interpretacje dla już dopasowanych fragmentów i cytować źródła, a każde zdanie streszczenia ma wskazywać wiersz tabeli. Słabość tekstu jest taka, że nic tu nie zostało sprawdzone na prawdziwych dokumentach. Przykład ma cztery zmiany i został zbudowany tak, żeby metoda go obsłużyła. Nie dowiemy się, jak często model myli dopasowanie, ile trwa przegląd stustronicowej polityki ani kto ma to robić co kwartał. Porządnie wyglądająca tabela może też uśpić czujność, jeśli ekstrakcja zgubiła przypis. Autor o tym ostrzega, ale nie pokazuje, jak to wykryć poza ręcznym czytaniem.

**Key takeaways:**
- Streszczenie zmian powinno wynikać z rejestru, w którym każda pozycja ma stare i nowe brzmienie oraz miejsce w dokumencie.
- Przeniesienie bez zmiany treści trzeba oznaczać osobno, żeby nie udawało nowego obowiązku.
- Brakujące lub nieczytelne materiały należy zapisać jako niezweryfikowane, a nie jako niezmienione.

**Why do I care:** Ten sam problem mamy przy zmianach w kontraktach API, notatkach do wydań i przeglądzie dużych pull requestów pisanych przez agentów. Streszczenie "zaktualizowano walidację" jest tak samo bezużyteczne jak w przykładzie z polityką. Wymagałbym od narzędzia AI, żeby każde twierdzenie miało odnośnik do konkretnego fragmentu diffa, bo wtedy recenzent odrzuca jedno zdanie zamiast powtarzać całą analizę. Dla kontraktów z formalnym schematem użyłbym jednak najpierw deterministycznego porównania, a model zostawił do opisu skutków.

**Link:** [Build a Clause-Level Policy Change Log Before Writing the Summary](https://hackernoon.com/build-a-clause-level-policy-change-log-before-writing-the-summary)
