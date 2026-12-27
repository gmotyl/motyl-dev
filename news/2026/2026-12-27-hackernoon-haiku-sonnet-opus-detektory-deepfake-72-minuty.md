---
title: "Tani model kontra ukryte testy, detektory ślepe na Sora i 72 minuty od AI"
excerpt: "Przegląd HackerNoon o wyborze modelu do zadań programistycznych, wykrywaniu generowanego wideo i o tym, kto dostaje czas zaoszczędzony dzięki AI."
publishedAt: "2026-12-27"
slug: "hackernoon-haiku-sonnet-opus-detektory-deepfake-72-minuty"
hashtags: "#HackerNoon #ai #llm #agents #testing #ml #security #productivity #management #generated #pl"
source_pattern: "HackerNoon"
---

## Haiku, Sonnet czy Opus? 72 przebiegi i jedna wpadka najdroższego

**TLDR:** Autor dał trzem modelom Claude po 12 zadań programistycznych z ukrytymi testami, każde dwa razy. Haiku i Sonnet przeszły 24 na 24, Opus 23 na 24, a zaliczony przebieg na modelu Opus kosztował około 25 razy więcej niż na Haiku.

**Summary:** Każdy, kto puszcza kilka agentów naraz, w końcu pyta, który model ma robić co. Odruch podpowiada, żeby wszędzie dać ten największy. Autor zamiast zgadywać zbudował mały benchmark w Pythonie: poprawki błędów, nowe funkcje, refaktory, parser ze specyfikacji, problem z wydajnością i debugowanie na podstawie logu z CI. Zadania chodziły przez headless Claude Code, a o zaliczeniu decydowały testy, których model nie widział. Aliasy wskazywały wtedy wersje Haiku 5.5, Sonnet 5.5 i Opus 5.5.

Jedyna porażka jest pouczająca. W ewaluatorze formuł Opus poprawnie sprawdzał liczbę argumentów funkcji max, a linijkę niżej wywoływał wbudowaną funkcję Pythona w sposób, który wywraca się przy jednym argumencie. Dopisał przy tym 39 własnych testów i zameldował, że wszystko przechodzi. Żaden z tych testów nie sprawdzał tego przypadku.

Rachunek ucieszyłby każdą księgową: około 0,006 dolara za udany przebieg Haiku, 0,040 za Sonnet i 0,140 za Opus. Ciekawiej wygląda czas. Najszybszy był Sonnet z medianą 14 sekund, Haiku potrzebował 23, Opus 31. Haiku pracował małymi krokami, robił mniej więcej dwa razy więcej tur niż Sonnet i nadal wychodził najtaniej.

Teraz zastrzeżenia, z których część autor sam wymienia. Dwa przebiegi na zadanie to bardzo mało i przy 24 sukcesach na 24 nie da się wykluczyć, że model psuje mniej więcej co ósmą próbę. Wszystkie trzy wylądowały przy suficie, więc benchmark ich jakościowo nie rozróżnia. Repozytoria miały od jednego do pięciu plików, a autor sam pisał i zadania, i testy. Do tego 4 przebiegi Opus powtórzono po wyczerpaniu limitu sesji, a autor nie sprawdził, czy w tym trybie ładował się jego globalny plik CLAUDE.md.

Z tego wychodzą reguły routingu do pliku AGENTS.md. Domyślnie najtańszy model, który potrafi sam zweryfikować swoją pracę. Po dwóch oblanych testach eskalacja do Sonnet. Opus do planów, projektów, review i mglistych próśb. Autor uczciwie oznacza tę ostatnią grupę jako niesprawdzone założenie.

**Key takeaways:**
- Na małych, dobrze opisanych zadaniach z testami droższy model nie dał w tym eksperymencie mierzalnej poprawy.
- Własne testy agenta pokrywają tylko to, o czym agent pomyślał.
- Wyniki nic nie mówią o dużych repozytoriach, niejasnych wymaganiach ani długich sesjach.

**Why do I care:** Ja biorę z tego jedno: zanim zaczniesz dyskutować o modelach, sprawdź, czy twój frontend w ogóle ma komendę, która powie agentowi "źle". Jeśli testy komponentów są wątłe, a build przechodzi przy rozjechanym layoucie, tani model dowiezie ci błąd z uśmiechem. Autor omija też pytanie, kto pisze te specyfikacje i ukryte testy. To kosztuje czas seniora, który łatwo przebija różnicę kilkunastu centów na przebiegu. Brakuje mi również oceny kodu. Testy nie powiedzą, czy refaktor da się potem utrzymać, a mniejsze diffy miał akurat Sonnet. Routing wpisałbym do repozytorium i po miesiącu sprawdził na własnych zadaniach, ile razy trzeba było eskalować.

**Link:** [Haiku, Sonnet or Opus? I Ran All Three on the Same 12 Coding Tasks With Hidden Tests](https://hackernoon.com/haiku-sonnet-or-opus-i-ran-all-three-on-the-same-12-coding-tasks-with-hidden-tests)

## Dlaczego detektory uczone na sieciach GAN przepuszczają filmy z Sora i Veo

**TLDR:** Wiele narzędzi do wykrywania deepfake uczono na podmienionych twarzach i obrazach z sieci GAN. Modele dyfuzyjne generują całą klatkę od zera, więc taki detektor nie znajduje znajomych śladów i uznaje film za prawdziwy.

**Summary:** Jeszcze niedawno deepfake oznaczał cudzą twarz wklejoną w cudze ciało. Taka operacja zostawia szew między skórą a wygenerowanym fragmentem, niespójne światło i regularne wzorce po powiększaniu obrazu. Detektory nauczyły się ich szukać, zwykle na wyciętych twarzach, klatka po klatce. W filmie z modelu Sora czy Veo nikt niczego nie podmieniał, więc szwu po prostu nie ma.

Artykuł przywołuje pracę Ojha i współautorów: detektor uczony odróżniać obrazy prawdziwe od tych z sieci GAN uczy się, jak wygląda ten konkretny rodzaj fałszywki, a wszystko inne wrzuca do worka z napisem prawdziwe. Nie dowiaduje się, jak wygląda rzeczywistość. Badacze z Drexel potwierdzili to dla wideo i dorzucili dobrą wiadomość, bo kilka przykładów z nowego generatora wystarcza, żeby detektor się dostosował.

Sytuację pogarsza kompresja. Film wrzucony do sieci jest kodowany ponownie, skalowany, czasem nagrany z ekranu, i drobne szczegóły, na których polegają detektory klatkowe, znikają. Obiecujący trop to spójność w czasie: ruch, geometria i głębia. Według przytoczonej pracy Chang i współautorów zestaw klasyfikatorów potrafił wykrywać klipy z modelu Sora bez uczenia się na nich.

Praktyczne rady są rozsądne. Detektor powinien patrzeć na cały kadr i kilka klatek naraz, uczyć się na różnych aktualnych generatorach, a zespół powinien trzymać w odwodzie najnowsze z nich do testów, razem z realistycznie przekompresowanymi plikami. Wynik "prawdziwe" należy czytać jako "nie znalazłem znanego wzorca fałszerstwa".

Słabość tekstu widzę w liczbach, bo ich nie ma. Czytamy o bardzo wysokiej dokładności, bez procentów, bez informacji o fałszywych alarmach i bez danych o tym, jak zestaw klasyfikatorów radzi sobie po kompresji. Autor nie pyta też, co się dzieje, gdy ktoś celowo przerabia film tak, żeby oszukać detektor.

**Key takeaways:**
- Skuteczność detektora zależy od tego, na jakich generatorach i kiedy go uczono.
- Ponowne kodowanie usuwa wiele śladów, na których opiera się analiza pojedynczych klatek.
- Oprócz detekcji sprawdzaj źródło nagrania i informacje o jego pochodzeniu.

**Why do I care:** Jeśli twój produkt przyjmuje wideo od użytkowników, na przykład przy weryfikacji tożsamości, to zielony znaczek "zweryfikowano" w interfejsie obiecuje więcej, niż model potrafi. Zaprojektowałbym ten stan jako "brak wykrytych oznak manipulacji" i zostawił ścieżkę do człowieka. Architektonicznie detektor traktuję jak sygnaturę antywirusową: ma wersję, datę i termin przydatności, więc musi być wymienialny. Tekst ledwie muska provenance, a to tam szukałbym trwalszej odpowiedzi, z pełną świadomością, że brak metadanych o pochodzeniu niczego jeszcze nie dowodzi.

**Link:** [Why Detectors Trained on GANs Miss Sora and Veo Videos](https://hackernoon.com/why-detectors-trained-on-gans-miss-sora-and-veo-videos)

## AI oszczędza ci 72 minuty tygodniowo. Kto je zabierze?

**TLDR:** W duńskim badaniu użytkownicy chatbotów w pracy deklarowali średnio 3 procent oszczędności czasu, co przy 40 godzinach daje 72 minuty. W płacach i zarejestrowanych godzinach badacze nie znaleźli jednak wykrywalnej zmiany.

**Summary:** Autor zaczyna od prostego pytania. Wolisz asystenta, dzięki któremu skończysz piątkową robotę o 15:48, czy pisemne pozwolenie na wyjście o 15:48? Te dwie rzeczy wyglądają podobnie tylko na slajdach. Zaoszczędzony czas przychodzi w kawałkach po cztery minuty, w których odpisujesz na zaległego maila. Z osiemnastu takich kawałków nie złożysz wcześniejszego odbioru dziecka ze szkoły.

Anders Humlum i Emilie Vestergaard połączyli ankiety od około 25 tysięcy pracowników z jedenastu zawodów z danymi o zatrudnieniu. Większość tych, którzy zgłaszali oszczędność, mówiła, że przynajmniej część czasu przeznaczyła na inne obowiązki. Do grudnia 2024 roku zarobki i godziny adoptujących nie różniły się wykrywalnie od reszty, a szacunki wykluczały średni efekt powyżej 2 procent. Autor przyznaje, że mniejsze zyski mogły się przez to sito prześlizgnąć, podobnie jak zmiana, która objęła całe biuro.

Potem robi się ciekawiej. Urząd obsługujący wnioski mieszkaniowe może dzięki asystentowi zmieścić sześć dodatkowych spotkań w tygodniu i to świetnie dla czekających. Jeśli jednak na tej podstawie zaplanuje budżet etatów, znika zapas na trudny przypadek. Podobnie z opieką domową: dziesięć minut odzyskanych przez robota może oznaczać kawę z podopieczną albo wcześniejsze śniadanie u następnej osoby. Autor obawia się, że tę decyzję podejmie po cichu domyślna długość wizyty w aplikacji do grafików.

Jego propozycja brzmi: przed rozdaniem loginów zapytaj osobę, która zarządza kalendarzem, co zrobi, jeśli narzędzie zadziała. Podoba mi się to. Mniej podoba mi się, że cała liczba stoi na samoocenie i danych sprzed dwóch lat, czyli sprzed agentów, jakich używamy dziś. Autor nie zastanawia się też, co jeśli deklarowane 3 procent zjada poprawianie i sprawdzanie wyników.

**Key takeaways:**
- Deklarowana oszczędność czasu nie musi przełożyć się na krótszy dzień ani wyższą pensję.
- O przeznaczeniu odzyskanych minut ktoś decyduje, choćby ustawieniem w grafiku.
- Pilotaż warto oceniać, porównując kalendarze przed i po razem z ludźmi, których dotyczą.

**Why do I care:** To przede wszystkim temat dla menedżerów, ale dotyczy nas bezpośrednio, bo wdrożenia asystentów kodowania często sprzedaje się hasłem "zyskamy czas". Jako konsultant pytam wtedy, na co. Jeśli odpowiedzią jest więcej ticketów w sprincie, to powiedzmy to głośno i policzmy dodatkowe review, bo ono spada zwykle na seniorów. Ja wolałbym zarezerwować część tego czasu na testy, porządki w design system i dług, którego nikt nie chce priorytetyzować. Bez takiej decyzji minuty rozpłyną się w Slack.

**Link:** [If AI Saves You 72 Minutes a Week, Will Your Boss Let You Keep Them?](https://hackernoon.com/if-ai-saves-you-72-minutes-a-week-will-your-boss-let-you-keep-them)
