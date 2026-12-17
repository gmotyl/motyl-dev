---
title: "Ostatnie ręcznie pisane wydanie SQLite i Fable 5.2, który bywa tańszy, niż wygląda"
excerpt: "Twórca SQLite opowiada, jak testy z pełnym pokryciem pozwalają małemu zespołowi odpierać zalew zgłoszeń od AI, a autor drugiego tekstu radzi porównywać wyniki zamiast tokenów."
publishedAt: "2026-12-16"
slug: "ostatnie-reczne-wydanie-sqlite-fable-5-2-koszt-wyniku"
hashtags: "#HackerNoon #database #testing #agents #ai #llm #open-source #security #generated #pl"
source_pattern: "HackerNoon"
---

## Ostatnie ręcznie pisane wydanie SQLite

**TLDR:** D. Richard Hipp mówi, że SQLite 3.54.1 było ostatnim wydaniem napisanym w 100% przez ludzi. Od października zespół dostaje kilkanaście do kilkudziesięciu zgłoszeń błędów dziennie, głównie od maszyn, i odpiera je dzięki testom oraz nadzorowanym agentom.

**Summary:** Tekst jest wywiadem z Hippem, nagranym 3 grudnia 2026. W połowie października, jak mówi, nie wiadomo dlaczego, ruszyła lawina zgłoszeń. Zespół, który wcześniej obsługiwał trzy albo cztery błędy dziennie, dostaje dziś dziesięć, dwadzieścia, a czasem ponad czterdzieści. Wiele z nich to drobiazgi, na które człowiek nigdy by nie trafił, a część wynika z tego, że model źle zrozumiał dokumentację. Każde trzeba i tak przeanalizować.

Autor pokazuje, dlaczego SQLite wytrzymuje taki ostrzał. Biblioteka powstała w 2000 roku, bo Hipp nie chciał, żeby oprogramowanie do kontroli uszkodzeń na niszczycielu przestawało działać, gdy padnie serwer bazy danych. Dlatego baza to zwykła biblioteka w procesie, bez sieci i bez administratora. Kod trafił do domeny publicznej, a utrzymanie finansują umowy wsparcia i konsorcjum, bez inwestorów. Zespół jest celowo malutki, sześciu committerów, z czego aktywnych trzech, i pilnuje rozmiaru kodu co do bajtu. Hipp wprost żałuje funkcji dodanych dla płacących klientów, na przykład trybu wspólnego cache.

Kluczowa decyzja zapadła lata temu, kiedy zdecydował się na stuprocentowe pokrycie MC/DC, standard znany z awioniki. Kosztowało to rok pracy po sześćdziesiąt godzin tygodniowo. Dziś na około 156 tysięcy linii kodu produkcyjnego w C przypada około 92 milionów linii testów i skryptów. Pełny przebieg testów trwa około trzydziestu sekund na dużych maszynach, więc poprawkę można sprawdzić od razu. Hipp zaznacza, że to jego wrażenie, a nie badanie, ale uważa, że bez tego dwadzieścia zgłoszeń dziennie byłoby nie do obsłużenia.

Agentów też używa, ale bez zaufania. Dają propozycję łatki i testów, on dopytuje i poprawia, zwykle kilka razy. Puszczone bez nadzoru produkowały, jak to ujął, kulę błota. Działają na jednorazowych serwerach w chmurze bez haseł i danych klientów. Zespół zakłada, że kod agentów jest w domenie publicznej, co sam nazywa niesprawdzonym gruntem prawnym. Hipp przyznaje też, że kiedyś ktoś może wpisać w prompt polecenie napisania mniejszego i szybszego klona SQLite, i wtedy jego praca będzie skończona.

**Key takeaways:**
- Wydanie 3.54.1 było według Hippa ostatnim w pełni ludzkim wydaniem SQLite.
- Pełne pokrycie MC/DC i testy około 590 razy większe od kodu pozwalają szybko sprawdzić każdą poprawkę.
- Agenci proponują łatki, ale tylko pod ścisłym nadzorem i na odizolowanych maszynach.
- Zespół zakłada, że kod pisany przez agentów jest w domenie publicznej, choć nie ma na to prawnego precedensu.

**Why do I care:** To najlepszy argument przeciwko opowieści, że AI zastąpi inżynierię. Odwrotnie, im więcej kodu generują maszyny, tym bardziej liczy się to, co dawno temu zainwestowano w testy. Jeśli twój projekt nie ma suity, która w pół minuty powie, że poprawka niczego nie zepsuła, agent tylko szybciej doda ci błędy. Trzeba jednak zachować dystans, bo to wywiad z jednym człowiekiem, który sam o sobie mówi jak o Johnie Henrym. Autor nie pyta, ile z tych zgłoszeń to realne podatności, ani co się stanie, gdy te same narzędzia ktoś skieruje przeciwko mniej przetestowanym projektom. Tam obrona nie będzie trwała pół minuty.

**Link:** [The Last Human Release of SQLite](https://hackernoon.com/the-last-human-release-of-sqlite)

## Claude Fable 5.2 i dlaczego najdroższy model bywa najtańszy

**TLDR:** Autor, prowadzący podcast o AI, przekonuje, że Fable 5.2 trzeba oceniać po kosztach gotowego wyniku, a nie po cenie tokena. Tryb Max potrafi wypaść gorzej od Medium i kosztować kilka razy więcej.

**Summary:** Tekst to osobista opowieść zbudowana wokół jednej tezy. Fable 5.2 wygląda na drobną aktualizację po wersji 5.1, ale według autora zachowuje się jak system innej klasy. Utrzymuje długie zadania, sam sprawdza swoją pracę i uruchamia równoległe sesje. Powołuje się przy tym na przewodnik Anthropic, który mówi, że na najwyższych poziomach wysiłku Fable 5.2 używa podagentów do przeglądu własnej pracy, czego wersja 5.1 nie robiła.

Druga część dotyczy różnicy między modelem a trybem. Autor twierdzi, że większość ludzi, nawet z płatnym planem, nie wie, na jakim modelu i trybie pracuje, a to decyduje o wyniku. Zadanie na słabszym trybie może zająć trzy godziny i zostać rozwiązane w trzydziestu procentach, a na mocniejszym w dziesięć minut i w całości. Dlatego droższy model bywa tańszy. Jednocześnie Max, według jego szacunków kosztujący około trzy i pół raza więcej niż Medium, potrafi odpłynąć w złą stronę i odpalić zbędnych agentów. Sam przewodnik Anthropic mówi, że większość zysku jest już na poziomie High.

Autor podaje też liczby. Fable 5.2 kosztuje 8 dolarów za milion tokenów wejściowych i 40 za wyjściowe, czyli o 20% mniej niż 5.1 i dwa razy więcej niż Opus 5.5. Na planie za 200 dolarów model potrafił zjeść limit w cztery lub pięć godzin. Przez API, jak pisze, trzeba liczyć się z dziesiątkami tysięcy dolarów. Radzi więc używać go tam, gdzie liczy się wynik: do umów, finansów, analizy reklam i trudnej automatyzacji, a do rutyny wystarczy Opus 5.5.

**Key takeaways:**
- Porównuj gotowe wyniki, a nie tokeny i rankingi.
- Tryb Max nie zawsze wygrywa z Medium, a według autora kosztuje kilka razy więcej.
- Fable 5.2 ma sens przy zadaniach wymagających najlepiej zweryfikowanego rezultatu, a do rutyny wystarcza Opus 5.5.
- Dodatkowe instrukcje pisane pod starsze modele mogą w Fable 5.2 podnosić koszty lub przestać działać.

**Why do I care:** Dla zespołu, który płaci za agentów, to praktyczne przypomnienie, że budżet planuje się na zadanie, a nie na token. Warto zmierzyć na własnym repozytorium, ile kosztuje zamknięty ticket w Medium i w High, zanim ktoś ustawi Max jako domyślny. Z drugiej strony tekst ma słabe punkty. Autor sam przyznaje, że jego porównania to anegdoty, a potem radzi, żeby nie wierzyć porównaniom, w tym jego własnym. Liczby kosztów to jego odczucia z jednego planu, nie pomiar, a kończący test od 0 do 100 jest sprytnym hakiem na komentarze. Czytaj to jako zbiór hipotez do sprawdzenia u siebie.

**Link:** [Claude Fable 5.2: Why Anthropic's Most Expensive Model Can End Up the Cheapest](https://hackernoon.com/claude-fable-52-why-anthropics-most-expensive-model-can-end-up-the-cheapest)
