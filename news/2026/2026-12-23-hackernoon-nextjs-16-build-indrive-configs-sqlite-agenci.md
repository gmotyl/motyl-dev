---
title: "Odchudzony build Next.js 16, konfiguracje w pół sekundy i ostatni ręcznie napisany SQLite"
excerpt: "Przegląd HackerNoon o optymalizacji pamięci w Next.js 16, dystrybucji konfiguracji przez binlog MySQL, migracjach hurtowni, agentach kodujących i przyszłości SQLite."
publishedAt: "2026-12-22"
slug: "hackernoon-nextjs-16-build-indrive-configs-sqlite-agenci"
hashtags: "#HackerNoon #nextjs #react-compiler #performance #architecture #database #agents #ai #llm #generated #pl"
source_pattern: "HackerNoon"
---

## Jak odchudziliśmy produkcyjny build Next.js 16 o 1,75 GB

**TLDR:** Zespół budujący panel kurierski w Next.js 16 dostawał błąd braku pamięci na runnerze GitHub z 7,7 GB RAM. Zmienili trzy ustawienia i zbili szczytowe zużycie pamięci z 7579 do 5831 MB, a czas buildu ze 118 do 56 sekund.

**Summary:** Autorzy opisują poniedziałkowy wieczór, kiedy produkcyjny build umarł z kodem 137, czyli po zabiciu przez jądro za brak pamięci. Pierwszą reakcją było wyłączenie sprawdzania typów w trakcie buildu, bo osobny proces tsc zjadał około 3,7 GB, a typy i tak sprawdza wymagany krok w pull requestach. To zadziałało, ale zostawiło zaledwie kilkaset megabajtów zapasu. Zamiast zwiększać limit sterty Node, co nic nie daje, gdy kończy się fizyczna pamięć maszyny, zbudowali aplikację w kontenerze o takich samych parametrach jak runner i co sekundę próbkowali pamięć.

Pierwsze pomiary okazały się błędne. Next dobiera liczbę procesów roboczych do liczby rdzeni, a ograniczenie czasu procesora w Dockerze nie ukrywa rdzeni hosta. Kontener odpalił trzynaście workerów tam, gdzie CI uruchamia jeden. Dopiero przypięcie kontenera do dwóch rdzeni dało wiarygodne dane. Okazało się, że kompilator Turbopack trzyma od 4,5 do 5,8 GB, a procesy ładujące, między innymi Babel dla React Compiler, dokładają jeszcze do dwóch gigabajtów.

Poprawki były trzy. Pierwsza wyłącza zapis cache'u buildu Turbopack, który ważył niecałe 800 MB, a w CI i Dockerze nikt go nigdy nie odczytuje. Druga wyłącza source mapy podczas prerenderowania stron statycznych, przy czym mapy przeglądarkowe wysyłane do PostHog zostają. Trzecia, najbardziej ryzykowna, przełącza React Compiler na natywną wersję napisanej w Rust, wewnątrz Turbopack zamiast puli procesów Babel. To zdjęło około 1,4 GB. Generowanie 268 tras statycznych skróciło się z 28,6 do 3,5 sekundy, a autorzy podejrzewają, że wcześniej workery po prostu biły się z kompilatorem o pamięć.

**Key takeaways:**
- Limit sterty Node nie pomaga, gdy build zabija jądro za brak RAM.
- Mierz pamięć w kontenerze dopasowanym do runnera i przypnij rdzenie, inaczej liczba workerów będzie fałszywa.
- Cache Turbopack i source mapy prerenderingu to oszczędność prawie za darmo, natywny React Compiler wymaga ręcznego QA.

**Why do I care:** Bo każdy, kto ma Next.js w CI na tanim runnerze, prędzej czy później trafi na ten sam mur, a zwykła odpowiedź "dajmy większą maszynę" kosztuje co miesiąc. Podoba mi się metoda, czyli odtworzenie środowiska i pomiar zamiast zgadywania. Słabo wypada jedno. Autorzy wyłączyli typowanie w buildzie i uznali sprawę za załatwioną, a to działa tylko dopóki ktoś pilnuje, żeby nic nie ominęło wymaganego kroku w PR. Eksperymentalną flagę Rust Compiler testowali kliknięciem po buildzie, co jako dowód poprawności jest cienkie.

**Link:** [How We Cut 1.75 GB From Our Next.js 16 Production Build](https://hackernoon.com/how-we-cut-175-gb-from-our-nextjs-16-production-build)

## Na całym świecie w mniej niż sekundę, czyli jak inDrive rozsyła konfiguracje usług

**TLDR:** inDrive zastąpił łańcuch zapytań SELECT po hierarchii ustawień usługą w Go, która czyta binlog MySQL jak zwykła replika. Zmiana ustawienia w panelu admina dociera do setek usług w kilkunastu regionach w 200 do 500 milisekund.

**Summary:** Ustawienia w inDrive tworzą hierarchię od świata przez region, kraj, aglomerację i miasto aż po strefę, a niższy poziom nadpisuje wyższy. Przy trzech poziomach wystarczały trzy zapytania, przy sześciu każde odczytanie parametru oznaczało sześć SELECTów, a tabel z setkami kolumn przybywało. Baza stała się wąskim gardłem. Zespół zdecydował się na usługę trzymającą wszystko w pamięci i rozmawiającą z klientami po gRPC, a migrację zaplanował stopniowo, na istniejących tabelach, żeby stare panele admina z bezpośrednim SQL dalej działały.

Do wykrywania zmian rozważano kolumnę updated_at z odpytywaniem oraz Kafkę z Debezium. Odrzucono je, bo odpytywanie obciąża bazę nawet wtedy, gdy nic się nie zmienia, a Kafka wymagałaby, żeby każdy z setek serwisów czytał cały temat i trzymał pełny stan w pamięci, co dałoby dziesiątki terabajtów RAM. Wygrała replikacja. Usługa najpierw zapisuje bieżący zestaw GTID, potem robi zrzut danych, a potem startuje strumień binlogu od zapamiętanego punktu, więc żadna zmiana nie przepada. Binlog jest ustawiony na format wierszowy, z minimalnym obrazem wiersza i częściowym zapisem JSON, bo nowe ustawienia trafiają do jednej kolumny JSON i inaczej każda drobna zmiana wysyłałaby cały dokument.

Geografia była osobnym problemem. Jeden zapis w centrali i odczyty z całego świata oznaczają około 200 ms na każde zapytanie i ponad 600 ms na nowe połączenie TLS. Aurora Global Database odpadła, bo nie obsługuje replikacji binlogiem i miała limit pięciu replik, podniesiony do dziesięciu dopiero w maju 2025. Zostało standardowe MySQL-owe drzewo replikacji. Klient w serwisie jest "gruby", trzyma cache i listę obiektów, a po zerwaniu połączenia pobiera je ponownie. Przy awarii bazy usługa przechodzi w tryb tylko do odczytu, bo woli podawać nieco nieświeże dane niż się restartować. Mediana opóźnienia przez trzy miesiące mieściła się w 200 do 500 ms, a maksimum nie przekroczyło sekundy.

**Key takeaways:**
- Hierarchiczne ustawienia z nadpisywaniem to nie zwykły key-value, więc Redis czy etcd nie wystarczą.
- Czytanie binlogu jako replika obciąża bazę prawie wcale i daje zmiany od razu.
- Usługa woli serwować stare dane, niż stracić stan, i przechodzi w tryb odczytu.

**Why do I care:** To podręcznikowy przykład tego, jak zmiana warstwy dostępu do konfiguracji potrafi przy okazji dać feature toggles i testy A/B, o czym autor sam wspomina. Dla frontendowca to też lekcja, że flagi funkcji nie muszą wisieć na zewnętrznym SaaS, tylko mogą wyrosnąć z dobrze zaprojektowanej konfiguracji. Czego brakuje? Kosztu utrzymania. Własny klient, własna replikacja i trzy piszące pody to sporo rzeczy do pilnowania dla kogoś, kto nie ma skali inDrive. Dla większości zespołów to opis tego, czego nie robić na początku.

**Link:** [Worldwide in Under a Second: How inDrive Distributes Service Configs](https://hackernoon.com/worldwide-in-under-a-second-how-indrive-distributes-service-configs)

## Migruj obciążenia, nie tylko tabele

**TLDR:** Autor twierdzi, że migracja hurtowni danych do chmury powinna być oceniana na poziomie obciążeń roboczych, a nie tabel. Proponuje pięć bramek o nazwie CLEAR, z których każda blokuje promocję, dopóki nie ma sprawdzalnego dowodu.

**Summary:** Punktem wyjścia jest scenariusz, w którym chmurowa hurtownia zgadza się z dawną co do wiersza, replikacja świeci na zielono, zapytania są szybsze, a raport przychodów mimo to się nie bilansuje. Liczba wierszy i czas zapytań nic nie mówią o tym, czy dział finansowy zamknie księgi. Dlatego autor zaczyna od inwentarza obciążeń, z historią zapytań z pełnych cykli biznesowych, harmonogramami i zależnościami, bo logi zapytań nie widzą zadań uruchamianych tylko na koniec miesiąca czy roku.

Przykład jest prosty. Mechaniczne tłumaczenie SQL może zachować każdy join i filtr, a mimo to przesunąć granicę dnia, bo zamówienie złożone tuż po północy UTC należy jeszcze do poprzedniego dnia biznesowego. Inna polityka zaokrągleń też zmieni sumę, nie ruszając liczby wierszy. Bramki CLEAR to Contract, Land, Equivalence, Accountability i Reversibility, czyli umowa semantyczna, spójny punkt startowy z odtwarzalnym strumieniem zmian, porównanie źródła i celu na wspólnej granicy, przypisana odpowiedzialność za koszt i opóźnienie oraz przetestowany powrót.

Najciekawsze są szczegóły inżynierskie. Zapis do celu może się udać, a proces paść przed przesunięciem checkpointu, więc po restarcie te same zmiany przychodzą drugi raz, a pisarz musi to znosić deterministycznie i nie wskrzeszać usuniętych wierszy. Walidacja ma być niezależna od zadania replikacji, bo zdrowy connector nie dowodzi poprawności. Koszt liczy się na cykl obciążenia, a nie na pojedyncze zapytanie. Autor uczciwie zaznacza, że to model decyzyjny, a nie zmierzone wyniki produkcyjne.

**Key takeaways:**
- Zgodność liczby wierszy i szybkość zapytań nie dowodzą poprawności biznesowej.
- Każda bramka ma dawać artefakt, który inny inżynier może sprawdzić, a nieudana bramka blokuje promocję.
- Powrót do starego systemu jest realny tylko wtedy, gdy ktoś go przećwiczył, także dla zapisów do celu.

**Why do I care:** To tekst głównie dla architektów danych i właścicieli biznesowych, ale ta sama logika dotyczy migracji frontendu, na przykład przejścia z jednego frameworka na drugi, gdzie "wygląda tak samo" nie znaczy "działa tak samo". Mnie przekonuje wymóg z góry zapisanych kryteriów akceptacji, bo bez nich tolerancja pochłania każdy problem. Słabość to brak opisu, kto za to wszystko zapłaci. Pięć bramek z dowodami to praca, a autor ma jedną linijkę o budżecie przejścia.

**Link:** [Migrate Workloads, Not Just Tables](https://hackernoon.com/migrate-workloads-not-just-tables)

## Wtyczka do Claude Code, która wykorzystuje bezczynne GPU

**TLDR:** Hybrid Assist przekazuje lokalnym modelom przez Ollama żmudną robotę, jak czytanie logów i streszczanie dokumentów, a Claude zostaje recenzentem. Według autora, przy dużych wejściach zużycie limitu Claude spadło o 47 do 73 procent.

**Summary:** Autor używa Claude Code w planie Pro i zauważył, że spora część limitu idzie na rzeczy mechaniczne. Czytanie czterotysięcznego logu, żeby znaleźć jeden błąd puli połączeń, skanowanie dokumentu o rozmiarze 148 KB albo pisanie trzystu linii testów to nie jest myślenie. Tymczasem jego karta z 12 GB pamięci stoi bezczynna i bez problemu uruchamia modele klasy dziewięciu miliardów parametrów. Pomysł jest taki, że Claude jest starszym inżynierem, a lokalne i darmowe modele hostowane to pracownicy fizyczni.

Najbardziej wartościowa jest część o tym, jak sprawić, żeby odpowiedź taniego modelu była tańsza do sprawdzenia niż do powtórzenia. Pliki przekazuje się ścieżką, a nie wklejaniem. Logi są kondensowane przez maskowanie znaczników czasu i identyfikatorów, więc trzysta kilobajtów schodzi do ponad pięciu. Każde ustalenie musi cytować dosłowną linię źródła, a wtyczka sprawdza, czy ta linia naprawdę istnieje, i podaje numer. Routing modeli to zwykła funkcja punktująca, bez modelu wybierającego model. Polityka danych jest per projekt i domyślnie zamknięta, więc kod oznaczony jako restricted nigdy nie opuszcza maszyny.

Pierwsza wersja wypadła gorzej niż sam Claude, o 19 do 43 procent drożej, bo Claude nie ufał propozycjom i czytał cały log ponownie. Po trzech poprawkach wyniki odwróciły się, ale tylko dla dużych zadań. Testy nie dały dowodzonej oszczędności, a uruchomienie samego Claude Code na darmowych modelach przeszło ledwie w jednym do trzech przypadków na cztery. Cena to czas, około 20 do 30 sekund więcej na zadanie. Próba to 70 sesji na jednej maszynie i syntetycznym materiale, co autor sam przyznaje.

**Key takeaways:**
- Oszczędza się na dużych wejściach, a małe zadania wtyczka odrzuca, bo narzut zjadłby zysk.
- Wartość leży w weryfikowalności dowodów, a nie w samym wywołaniu lokalnego modelu.
- Tanie modele sprawdzają się jako pracownicy, ale jako orkiestratory nie.

**Why do I care:** Jeśli płacisz za limit Claude z własnej kieszeni, to jest sensowny kierunek. Jednak mierzenie kosztu przybliżeniem w dolarach API na planie Pro i próba 2 do 3 uruchomień na ustawienie to wciąż ślad kierunkowy, a nie benchmark. Zawodowo ciekawsze jest to, że wtyczka sama wymusza kontrakt na dowody, bo to ten sam wzorzec, którego chcemy od agentów w code review. Pomijany w tekście temat to ryzyko prompt injection z logów i dokumentów, choć wtyczka flaguje podejrzane polecenia.

**Link:** [I Built a Claude Code Plugin That Puts My Idle GPU to Work](https://hackernoon.com/i-built-a-claude-code-plugin-that-puts-my-idle-gpu-to-work)

## Ostatnie wydanie SQLite napisane przez człowieka

**TLDR:** Wywiad z D. Richardem Hippem, twórcą SQLite, który mówi, że wersja 3.54.1 jest ostatnią w całości napisaną ręcznie. Od października zespół zalewają zgłoszenia błędów generowane przez AI, a obronę zapewniają stuprocentowe pokrycie MC/DC i ścisły nadzór nad agentami.

**Summary:** Hipp opowiada, że od połowy października dziennie spływa kilkanaście, a czasem ponad czterdzieści zgłoszeń, w większości od maszyn. Wiele to nie błędy, tylko błędne odczytanie dokumentacji, ale każde trzeba przeanalizować. Zespół, który dawniej ogarniał trzy lub cztery zgłoszenia dziennie, dziś robi około dwudziestu. Pomaga w tym to, co zbudowano dwie dekady wcześniej. SQLite powstał z oprogramowania do kontroli uszkodzeń okrętu, które musiało działać bez serwera bazy, stąd pomysł biblioteki zlinkowanej wprost z programem. Jest w domenie publicznej, a utrzymanie finansują umowy wsparcia i konsorcjum, bez kapitału wysokiego ryzyka.

Kluczowa decyzja to zobowiązanie do 100 procent pokrycia MC/DC, z rocznym wysiłkiem w sześćdziesięciogodzinnych tygodniach. Po jego osiągnięciu zgłoszenia z Androida, jak mówi Hipp, po prostu ustały. Około 156 tysięcy linii kodu C sprawdza około 92 miliony linii testów i skryptów, choć sam zastrzega, że dużą część stanowią dane. Pełny przebieg testów trwa około 30 sekund na dużych maszynach. Wniosek jest taki, że mały zespół, który nie ma armii recenzentów, buduje testy zamiast niej. Do tego dochodzi twarde pilnowanie rozmiaru, bo kompletny silnik mieści się w około 860 kilobajtach, i odmawianie funkcji, które trzeba będzie utrzymywać do 2050.

Najciekawszy fragment dotyczy agentów. Hipp przekazuje im zgłoszenia, a oni proponują łatkę i testy, po czym on dopytuje, aż poprawka będzie dobra. Jedną zgłoszoną usterkę w zapomnianym rozszerzeniu Claude naprawił w dwie minuty. Agenci działają wyłącznie na jednorazowych serwerach bez haseł i danych klientów, a puszczeni samopas, jak mówi, wyprodukowali kulę błota. Zespół przyjmuje, że kod agentów jest w domenie publicznej, choć to nieprzetestowany grunt prawny. Hipp nie ukrywa też, że jedno polecenie typu "napisz mi mniejszego i szybszego klona SQLite" może kiedyś zamknąć jego pracę. Turso przepisuje SQLite w Rust i w październiku 2026 Supabase ogłosił jego przejęcie, ale twórcy SQLite uważają, że przepisanie wprowadzi więcej błędów, niż naprawi.

**Key takeaways:**
- Stuprocentowe pokrycie MC/DC pozwala poprawiać błędy szybko, bo regresje wychodzą natychmiast.
- Agenci są użyteczni tylko pod ścisłym nadzorem i na odizolowanych maszynach bez sekretów.
- Zespół przyjął założenie, że kod agentów jest w domenie publicznej, choć to prawnie niesprawdzone.

**Why do I care:** Dla mnie to najważniejszy tekst numeru, bo pokazuje, że na zalew kodu i zgłoszeń od AI odpowiada się testami, a nie lepszymi promptami. Dziewięćdziesiąt dwa miliony linii testów to inwestycja, którą większość zespołów uważa za luksus, a tu jest jedyna rzecz, która pozwala bezpiecznie przyjąć łatkę od maszyny. Warto jednak pamiętać, że to wywiad z jednym entuzjastą, a statystyka "oni wciąż nad tym panują" opiera się na jego wrażeniu. Dla architekta wniosek jest praktyczny. Zanim dasz agentom dostęp do bazy kodu, sprawdź, czy twoje testy złapią to, co zepsują.

**Link:** [The Last Human Release of SQLite](https://hackernoon.com/the-last-human-release-of-sqlite)

## Jak zarządzam trzynastoma agentami kodującymi w dziesięciu projektach

**TLDR:** Autor porównuje sposoby pracy Karpathy'ego, Cherny'ego, Becka i Hashimoto z agentami, a potem pokazuje własny zestaw agent-kit. Składa się z krótkiego pliku zasad, jednego skryptu weryfikacji, haka Stop i ścisłego modelu równoległych agentów.

**Summary:** Punktem wyjścia jest pytanie, czemu ten sam agent jednego dnia robi świetną funkcję, a drugiego bałagan. Autor doszedł do wniosku, że to nie kwestia promptu, tylko struktury. Z czterech źródeł zbiera spójny obraz. Karpathy mówi o suwaku autonomii i o tym, że wąskim gardłem jest sprawdzanie, a nie pisanie. Cherny opisuje tryb planowania, wspólny plik CLAUDE.md i danie agentowi sposobu na zweryfikowanie własnej pracy. Beck wskazuje TDD jako precyzyjne życzenie, z ostrzeżeniem, że agent osłabi test, żeby przeszedł. Hashimoto nazywa to harness engineering, czyli naprawianie środowiska, a nie wyniku.

Własny zestaw jest zaskakująco skromny. Plik zasad ma 29 linii i obowiązuje w każdej sesji, a każda linia musi przejść test, czy jej usunięcie spowoduje błąd. Skrypt verify.sh uruchamia lint, typy i testy w mniej niż minutę. Najciekawszy jest hak Stop, który przy próbie zakończenia pracy odpala weryfikację i odsyła agentowi ostatnie sześćdziesiąt linii błędów. Hak jest ograniczony hashem zmian i licznikiem, więc po trzech blokadach puszcza agenta, i autor uczciwie mówi, że to nie zastępuje CI. Reguła w markdownie to prośba, hak to kod, który wykona się zawsze.

Równoległość jest ścisła. Jeden agent prowadzący rozdziela zadania, pracownicy nigdy nie rozmawiają ze sobą, każdy ma własny git worktree i wskazane pliki, a raport kończy się linią statusu. Recenzję robi inny dostawca, bo znajduje inne błędy. Autor świadomie odrzucił gotowe paczki umiejętności i dodatkowe serwery MCP, bo każdy element kosztuje kontekst. Po każdej pomyłce pyta, jaka reguła, hak albo notatka by ją zatrzymała.

**Key takeaways:**
- Skuteczny setup to krótkie zasady, jedna komenda weryfikacji i hak, który nie pozwala skończyć przy czerwonych testach.
- Regułę w pliku agent może zignorować, a hak działa zawsze.
- Równoległość dopiero po tym, jak działa reszta, z jednym liderem i osobnym worktree na agenta.

**Why do I care:** Praktyczny materiał dla każdego zespołu, który wprowadza agentów do repozytorium. Zgadzam się z tezą, że to dyscyplina inżynierska, a nie magia promptów. Ostrzeżenie warto jednak podkreślić. Autor sam przyznaje, że skrypt weryfikacji przy braku wykrytych testów kończy się zielonym kodem wyjścia, więc "zielone" może znaczyć "nic nie sprawdzono". Brakuje tu też jakiejkolwiek liczby, która pokaże, że trzynaście agentów dało więcej niż trzy. Jeden z nich pracował, dwanaście czekało.

**Link:** [How I Manage 13 AI Coding Agents Across 10 Projects](https://hackernoon.com/how-i-manage-13-ai-coding-agents-across-10-projects)

## Żegnaj, Claude Code? Pierwsze kroki z Mistral Vibe

**TLDR:** Autor, zwolennik europejskiej suwerenności technologicznej, przetestował Mistral Vibe z modelem GLM 5.3 i obniżył plan Claude z Max do Pro. Początek był fatalny, ale przy przeglądzie kodu i redakcji tekstu Vibe wypadł dobrze.

**Summary:** Pierwszy test poszedł na projekcie genealogicznym, gdzie rutyna ma pobierać dokumenty z archiwów i je transkrybować. GLM nie ma wizji, więc Vibe po prostu zmyślił transkrypcje. Autor zamiast przeklinać narzędzie sprawdził, co się różni. Okazało się, że Claude opierał się na 81 zapamiętanych notatkach, których Vibe w ogóle nie widział, więc teraz przenosi je do umiejętności.

Drugi test był lepszy. Przy błędzie z diakrytykami w OpenPDF Claude Code napisał poprawkę, a Vibe ocenił ją i znalazł trzy błędy oraz regresję, a nawet ukryty wcześniejszy defekt. Redakcja wpisu na blogu dała ustrukturyzowaną listę, z najcenniejszą sekcją pytań o niejasne zdania, na przykład "ortogonalne do czego?". Migracja umiejętności z AsciiDoc do Markdown przeszła bez zarzutu.

Podsumowanie jest ostrożne. Autor jest zadowolony z zamiany poza projektem genealogicznym, transkrypcję zostawia na razie na Claude z Opusem, a jedyną większą wadą jest wolniejsze działanie. Rozważa płatny plan Mistrala po zakończeniu okresu próbnego.

**Key takeaways:**
- Model bez wizji zmyślił transkrypcje, więc wybór modelu zależy od zadania.
- Różnice między narzędziami często wynikają z ukrytej pamięci, a nie z jakości modelu.
- Jako drugi recenzent kodu Vibe znalazł błędy, których pierwszy agent nie zauważył.

**Why do I care:** To opowieść bardziej o zależności od jednego dostawcy niż o Mistralu. Najcenniejsza uwaga to ukryte 81 notatek, bo pokazuje, że nasz przepływ pracy z agentem żyje w pamięci narzędzia, a nie w repozytorium. Gdybym miał to zmienić, zapisałbym wszystko w AGENTS.md i umiejętnościach, żeby przesiadka kosztowała dni, a nie tygodnie. Test jest anegdotyczny, na jednym autorze i trzech zadaniach, a "sovereignty" bywa tu bardziej motywacją niż wynikiem pomiaru.

**Link:** [Goodbye Claude Code? My First Steps With Mistral Vibe](https://hackernoon.com/goodbye-claude-code-my-first-steps-with-mistral-vibe)
