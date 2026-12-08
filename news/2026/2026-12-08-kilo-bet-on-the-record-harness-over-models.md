---
title: "Postaw na swoje wyniki: dlaczego liczy się narzędzie wokół modelu, a nie sam model"
excerpt: "Blog Kilo przekonuje, że przy ciągłych zmianach modeli AI warto inwestować w stabilne środowisko pracy agenta i oceniać modele po własnych wynikach."
publishedAt: "2026-12-08"
slug: "kilo-bet-on-the-record-harness-over-models"
hashtags: "#kilo #ai #agents #llm #devtools #productivity #open-source #generated #pl"
source_pattern: "Kilo"
---

## Bet on the Record

**TLDR:** Autor zaczyna od Warrena Buffetta, który przez lata omijał Google, bo go nie rozumiał, a w końcu kupił akcje Alphabet. Z tej historii wyciąga radę dla programistów. Modele zmieniają się co miesiąc, więc trzeba trzymać się warstwy, która zostaje, czyli kontekstu, narzędzi i reguł pracy, i oceniać modele po własnych wynikach.

**Summary:** Tekst otwiera anegdota o Geico, które w pierwszych latach Google płaciło za każde kliknięcie reklamy kilkanaście dolarów. Buffett widział od środka, że ten biznes działa, a mimo to nie kupił akcji. Na zgromadzeniu akcjonariuszy w 2017 roku przyznał, że to zmarnował. Później powiedział w wywiadzie dla CNBC, że udział Berkshire w Alphabet wart 31 miliardów dolarów to jego decyzja. Dodał też, że wielkie firmy w wyścigu AI grają w grę, w którą nie chcą grać, ale nie mają wyboru.

Autor przenosi to na codzienność programistów. Co miesiąc pojawia się nowy model, ranking się przesuwa i ktoś w zespole chce zmieniać narzędzie, przenosić konfigurację, przepisywać prompty i uczyć się skrótów od nowa. Każda taka runda to dni pracy, które nie idą na dostarczanie produktu. Powołuje się na prognozy Forrestera, według których to warstwa uprzęży wokół modelu, a nie sam model, będzie decydować o trzech czwartych wyborów platform AI. Ta warstwa trzyma kontekst, narzędzia i reguły, kiedy model pod spodem się zmienia.

Praktyczna rada brzmi tak. Wybierz jedno zadanie, które wykonujesz co tydzień, i przez kilka dni uruchamiaj je z dwoma różnymi modelami w tym samym środowisku. Potem zapisz, czy zadanie przeszło testy, ile wymagało poprawek, ile kosztowało i co trzeba było przekonfigurować. W Kilo służy do tego Agent Manager, który uruchamia ten sam prompt na dwóch modelach obok siebie, każdy w osobnym git worktree, więc porównujesz dwa diffy. Firma podkreśla też otwarty kod rozszerzeń i CLI na licencji MIT, ponad pięćset dostępnych modeli oraz obietnicę, że nie podmienia modelu po cichu.

Warto jednak zauważyć, że to wpis na blogu producenta narzędzia, więc wniosek, że trzeba wybrać warstwę pośrednią, jest wygodny dla sprzedawcy takiej warstwy. Autor niewiele mówi o kosztach uzależnienia się od samej uprzęży. Przenosisz zależność z modelu na narzędzie, a to także jest wiązanie się z jednym dostawcą. Pomija też to, że przy małej próbie jednego zadania przez kilka dni łatwo o szum, nie o dowód. Analogia z Buffettem jest zgrabna, ale on oceniał rekord firmy z dekad, my dysponujemy tygodniami.

**Key takeaways:**
- Modele zmieniają się szybko, więc stabilną część stanowią kontekst, narzędzia i reguły pracy, a nie konkretny model.
- Forrester radzi oceniać dostawców po kontroli nad środowiskiem uruchomieniowym i kontekstem, a benchmarki traktować jako punkt wyjścia.
- Najlepszym dowodem jest własny rekord, czyli wyniki agenta na twoim kodzie, z twoimi narzędziami, tydzień po tygodniu.
- Proste porównanie dwóch modeli na jednym zadaniu, z zapisem testów, poprawek, kosztu i konfiguracji, daje dane do decyzji.
- Tekst jest częściowo reklamą Kilo, więc trzeba brać poprawkę na interes autora.

**Why do I care:** Z perspektywy architekta sensowna jest tu jedna rzecz. Nie wiąż procesu zespołu z jednym modelem i trzymaj prompty, reguły oraz konfigurację w repozytorium, a nie w czyjejś zakładce. Ale nie kupuję pełnej narracji. Zamiana zależności od modelu na zależność od narzędzia to ten sam problem w innym miejscu, więc sprawdzaj, jak łatwo wyeksportować swoją konfigurację. Eksperyment z dwoma modelami i zapisem wyników jest tani i warto go zrobić, tylko na więcej niż jednym zadaniu.

**Link:** [Bet on the Record](https://blog.kilo.ai/p/bet-on-the-record)
