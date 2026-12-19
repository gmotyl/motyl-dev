---
title: "Ostatnie ludzkie wydanie SQLite, strategia jako dzielenie niedoboru i Kafka z Flinkiem bez złudzeń"
excerpt: "Hipp o botach zgłaszających błędy w SQLite, o tym, że strategia to wybór ograniczenia, o idempotentnych zapisach w pipeline Kafka, Flink i Postgres oraz o 131 skillach dla agentów."
publishedAt: "2026-12-18"
slug: "ostatnie-ludzkie-wydanie-sqlite-strategia-niedoboru-kafka-flink"
hashtags: "#hackernoon #sqlite #ai #agents #architecture #database #postgresql #devtools #engineering #generated #pl"
source_pattern: "HackerNoon"
---

## Ostatnie ludzkie wydanie SQLite

**TLDR:** D. Richard Hipp mówi, że wersja 3.54.1 była ostatnim wydaniem SQLite napisanym w całości przez ludzi. Od października zespół tonie w zgłoszeniach błędów generowanych przez AI i radzi sobie dzięki testom, które budował przez dwadzieścia lat.

**Summary:** Tekst to wywiad z twórcą SQLite, przeprowadzony 3 grudnia 2026 roku. Hipp opowiada, że w połowie października coś się zmieniło i zgłoszeń zaczęło przybywać lawinowo. Kiedyś zespół obsługiwał trzy albo cztery błędy dziennie, teraz zdarzają się dni z czterdziestoma. Większość zgłoszeń pisze maszyna, wiele z nich to nie błędy, tylko źle zrozumiana dokumentacja, ale każde trzeba przeczytać, sklasyfikować i zamknąć.

Autor cofa się do roku 2000 i okrętu USS Oscar Austin. Hipp pisał wtedy oprogramowanie do kontroli uszkodzeń, które opierało się na serwerze bazodanowym. Gdy serwer padał, marynarze dostawali komunikat o braku połączenia, a oprogramowanie miało działać właśnie po trafieniu. Stąd pomysł na bazę jako bibliotekę linkowaną do programu, bez serwera, sieci i administratora. Hipp oddał kod do domeny publicznej, a zarabia na wsparciu, certyfikatach pochodzenia kodu i członkostwie w konsorcjum. Od 2008 roku to jego jedyne zajęcie.

Najciekawsza jest część o jakości. SQLite ma stuprocentowe pokrycie MC/DC, czyli każdy warunek w każdej decyzji musi osobno wpływać na wynik. Hipp poświęcił na to rok sześćdziesięciogodzinnych tygodni. Około 156 tysięcy linii C pilnuje około 92 milionów linii testów i skryptów. Pełny przebieg regresji trwa około trzydziestu sekund na dużej maszynie. Dzięki temu zespół może poprawić błąd i mieć rozsądną pewność, że nie wprowadził trzech nowych. Do tego dochodzi obietnica wsparcia do 2050 roku, dana Airbusowi dla A350, i filozofia, w której postęp mierzy się tym, czego nie dodajesz.

Hipp sam sięga po agentów. Przekazuje im zgłoszenie, dostaje poprawkę i testy, potem kłóci się z nimi kilka razy, zanim coś wejdzie. Agenci chodzą tylko na jednorazowych serwerach bez haseł i danych, a puszczone bez nadzoru produkują, jak to ujął, kulę błota. Zespół zakłada, że kod agentów jest w domenie publicznej, choć to niesprawdzony grunt prawny. Rozważa też, że pewnego dnia ktoś wpisze w prompt prośbę o mniejszy i szybszy klon SQLite.

**Key takeaways:**
- Od października 2026 SQLite dostaje po kilkanaście do ponad czterdziestu zgłoszeń dziennie, głównie od AI.
- Stuprocentowe pokrycie MC/DC pozwala poprawiać błędy bez strachu o regresje.
- Agenci przy poprawkach działają tylko pod ścisłym nadzorem i w odizolowanym środowisku.
- Rewrite w Rust, jak robi Turso, to druga droga, której zespół SQLite nie wybiera.

**Why do I care:** Wielu zespołów nie stać na dwadzieścia lat inwestowania w testy, ale ta historia pokazuje, kiedy to się zwraca. Dopiero gdy ktoś zaleje projekt automatycznymi zgłoszeniami, widać, że pokrycie i szybka regresja to jedyne, co pozwala przyjąć poprawkę bez modlitwy. Autor jest jednak zbyt łagodny wobec dwóch spraw. Po pierwsze, Hipp przyznaje, że połowa zgłoszeń nie wymaga zmian w kodzie, a nikt nie liczy, ile to kosztuje ludzi, którzy je czytają. Po drugie, założenie, że kod agentów jest w domenie publicznej, jest zwykłym zakładem, nie decyzją prawną. Jeśli pracujesz nad open source, zacznij od testów, bo agenci zrobią z tobą to samo.

**Link:** [The Last Human Release of SQLite](https://hackernoon.com/the-last-human-release-of-sqlite)

## Strategia to dzielenie niedoboru

**TLDR:** Autor przekonuje, że firmy nie cierpią na brak pomysłów, tylko na brak diagnozy, który problem jest teraz ograniczeniem. Opisuje cztery mity strategiczne i pokazuje, że AI robi z nich jeszcze droższe błędy.

**Summary:** Tekst opiera się na teorii ograniczeń Goldratta. Firma jest systemem przepływu, a jego przepustowość wyznacza jedno wąskie gardło. Poprawianie czegokolwiek poza nim nie zwiększa wyniku całości. Autor, który doradza firmom i zasiada w radach nadzorczych, mówi, że najdroższy błąd to rozwiązywanie nie tego problemu we właściwym czasie. Pieniądze, czas zarządu i miesiące opóźnienia przepadają, a przepływ gotówki przesuwa się w przyszłość.

Pierwszy mit mówi, że trzeba skopiować cenę dumpingową konkurenta. Autor zestawia Webvan, który spalił 1,2 miliarda dolarów na dedykowane magazyny, z Tesco, które realizowało zamówienia ze sklepów, jakie już miało. Uczciwie zastrzega, że to nie dowód jednej przyczyny, bo liczyły się też czas, rynek kapitałowy i wykonanie. Drugi mit twierdzi, że skupienie na jednym wąskim gardle zagłusza innowacje. Odpowiedzią jest sekwencjonowanie, a jako przykład służy Apple po powrocie Jobsa, choć autor sam zaznacza, że zwrot zawdzięczano też cięciom kosztów.

Najmocniejsza część dotyczy równoległych inicjatyw. Firma to nie portfel finansowy, bo projekty walczą o tych samych ludzi, te same zatwierdzenia i ten sam dział bezpieczeństwa. Autor przywołuje badania nad przełączaniem zadań, w tym pomiar około 1200 przełączeń między aplikacjami na osobę dziennie, co daje blisko cztery godziny tygodniowo. Przy wdrożeniach AI cytuje McKinseya, MIT i KPMG. Pilotów jest dużo, na produkcję trafia garstka, bo wspólna ścieżka przeglądu, integracji i mapowania danych się nie poszerza. Czwarty mit, że więcej zasobów przyspiesza pracę, kończy się obserwacją, że zespół może być coraz bardziej zajęty i coraz wolniejszy.

**Key takeaways:**
- Pytanie nie brzmi, co warto zrobić, tylko który problem jest ograniczeniem teraz.
- Równoległe inicjatywy są skorelowane przez wspólnych ludzi i wspólne kroki, więc nie dywersyfikują ryzyka.
- Aktywność nie jest przepustowością, a dodawanie mocy przed wąskim gardłem tylko wydłuża kolejkę.
- AI obniża koszt zaczynania nowych rzeczy, ale nie zwiększa zdolności organizacji do ich przyjęcia.

**Why do I care:** To przede wszystkim tekst dla zarządu i produktu, ale architekt i lider techniczny powinni go przeczytać, bo opisuje to, co widzę w zespołach frontendowych. Wdrażamy trzy narzędzia AI naraz, a code review i tak jest jedno. Autor jest jednak wygodny w jednym punkcie. Teoria ograniczeń pasuje do przepływu z jednym krokiem limitującym, a on sam przyznaje, że w prawdziwej firmie ograniczeniem bywa polityka albo rynek, nie maszyna. Diagnoza jest więc trudniejsza, niż sugerują cztery tak zgrabne mity. Zanim dołożysz agenta do pipeline, sprawdź, co faktycznie zatyka przegląd kodu.

**Link:** [Strategy = The Allocation of Scarcity](https://hackernoon.com/strategy-the-allocation-of-scarcity)

## Kafka, Flink i Postgres bez drogiego exactly-once

**TLDR:** Autor pokazuje, jak zbudować pipeline, który nie jest dosłownie exactly-once, ale kończy w tym samym stanie co takowy. Kluczem jest wersja na encji i warunkowy upsert w Postgresie.

**Summary:** Punkt wyjścia jest uczciwy. Kafka daje exactly-once między tematami, Flink daje je dla własnego stanu, ale w chwili zapisu do bazy poza checkpointem wracamy do at-least-once. Po awarii Flink wczytuje ostatni checkpoint i odtwarza dane z Kafki, więc zapisy wykonane po tym checkpoincie lecą do bazy drugi raz. Dla metryk to jedno przekłamanie o jeden. Dla danych o encjach, takich jak rekord firmy, to zła siedziba albo liczba pracowników widoczna dla klienta.

Rozwiązanie składa się z trzech elementów. Temat Kafki jest partycjonowany po identyfikatorze encji, żeby aktualizacje jednej encji trafiały na jedną partycję. Zadanie Flinka trzyma w stanie klucza najwyższą widzianą wersję i odrzuca wszystko, co jest równe lub starsze, a stan wygasa po trzydziestu dniach, by rozmiar zależał od liczby aktywnych encji. Na końcu sink do Postgresa wykonuje wstawienie z klauzulą konfliktu, która aktualizuje wiersz tylko wtedy, gdy wersja przychodząca jest większa niż zapisana. Powtórka tego samego zdarzenia niczego nie zmienia, a spóźniony stary rekord jest odrzucany.

Wersja musi rosnąć monotonicznie dla encji i nie może być wymyślana w momencie przetwarzania, bo powtórka dałaby wtedy inne wersje dla tych samych zdarzeń. Autor opisuje też awarię krok po kroku, od checkpointu 41, przez 250 powtórzonych zdarzeń, z których 180 już było w bazie, po identyczny stan końcowy. Na koniec wylicza sytuacje, w których transakcyjny sink XA jest jednak potrzebny. To zapisy wielowierszowe, księgi tylko do dopisywania i agregacje w bazie, takie jak dodawanie do sumy.

**Key takeaways:**
- Exactly-once to właściwość pojedynczego etapu, a nie całego pipeline.
- Wersja na encji plus warunkowy upsert czyni zapisy idempotentnymi i odpornymi na zmianę kolejności.
- Stan Flinka z TTL odrzuca duplikaty wcześnie, a baza jest drugą, niezależną zaporą.
- XA i dwufazowy commit zostawiamy na przypadki bez naturalnego klucza i bez monotonicznej wersji.

**Why do I care:** To tekst backendowy, ale kto robi BFF albo warstwę danych pod aplikację frontendową, ten wie, jak wygląda ekran z nieaktualnymi danymi po restarcie. Wzorzec jest tani i działa też w DynamoDB czy Elasticsearchu. Autor pomija jednak, skąd wziąć porównywalną wersję, gdy źródła mają rozjechane zegary, i tylko wspomina o priorytecie źródła. W praktyce to największa pułapka. Ustal wersję w systemie źródłowym, zanim napiszesz pierwszą linię Flinka.

**Link:** [Building Effectively-Once Data Pipelines With Kafka, Flink, and PostgreSQL](https://hackernoon.com/building-effectively-once-data-pipelines-with-kafka-flink-and-postgresql)

## 131 skilli dla agentów, które planują i recenzują kod

**TLDR:** HackerNoon spakował 131 skilli z licencjami MIT i Apache od Tech Leads Club, Matta Pococka, Cloudflare, Thomasa Ricouarda, Jessego Vincenta i Anthropica w jedną wtyczkę. Instaluje się ją jedną komendą w Claude Code i innych agentach.

**Summary:** Skill to folder z plikiem SKILL.md i opcjonalnymi skryptami, który agent ładuje dopiero wtedy, gdy zadanie tego wymaga. Format jest otwartym standardem obsługiwanym przez ponad trzydzieści narzędzi. Zestaw nazwano Dev Workflow i wystawiono w marketplace Cuttlefish.MD, prowadzonym przez HackerNoon. Tekst to w głównej mierze katalog pogrupowany według autorów, żeby było widać, czyje nawyki instalujesz.

Największy pakiet, 53 skille, pochodzi od Tech Leads Club. Obejmuje architekturę, wdrożenia, monorepa Nx, wydajność webową i potok od planu do implementacji. Matt Pocock dostarcza 29 skilli, które każą agentowi najpierw przesłuchać użytkownika, a dopiero potem budować, i zamieniają odpowiedzi w specyfikacje, tickety i kod. Cloudflare ma 17 skilli o własnej platformie, Ricouard 15, w większości pod Swift i iOS, a Jesse Vincent 13 z serii Superpowers. Ta ostatnia wymusza burzę mózgów, plan, testy i weryfikację, zanim agent powie, że coś działa. Anthropic dokłada cztery.

Trzeba jasno powiedzieć, że to częściowo materiał promocyjny własnego marketplace'u, z odnośnikiem do repozytorium i prośbą o gwiazdkę. Treści merytorycznej jest tu tyle, ile w liście z opisami, bez żadnej oceny, który skill faktycznie coś zmienia.

**Key takeaways:**
- Skill to folder z instrukcjami ładowany na żądanie, w otwartym standardzie agentskills.io.
- Najliczniejsze zestawy to Tech Leads Club z 53 skillami i Matt Pocock z 29.
- Całość instaluje się jedną komendą w Claude Code, a w innych agentach przez skopiowanie folderu.
- Każdy skill zachowuje własną licencję i plik z autorem oraz commitem źródłowym.

**Why do I care:** Dla frontendowca najciekawsze są skille o React, Core Web Vitals i przeglądzie zmian, bo od razu widać, jak ktoś inny zapisał swoje zasady pracy. Ale instalowanie stu trzydziestu jedynek naraz to zły pomysł. Każdy skill to instrukcja, która wpływa na zachowanie agenta, a nikt tu nie sprawdza, czy się nawzajem nie gryzą. Przejrzyj listę, weź pięć, które pasują do twojego repo, i zmierz, czy agent faktycznie pisze lepiej. Gdyby to była lista bez marki, nikt by jej nie przeczytał.

**Link:** [131 Agent Skills That Plan, Debug and Review Code Like a Staff Engineer](https://hackernoon.com/131-agent-skills-that-plan-debug-and-review-code-like-a-staff-engineer)
