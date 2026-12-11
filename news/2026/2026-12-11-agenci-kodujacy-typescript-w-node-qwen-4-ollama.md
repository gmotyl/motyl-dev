---
title: "Agenci kodujący w praktyce: większe zadania, uruchamianie TypeScriptu w Node i lokalny Qwen 4"
excerpt: "Jak prosić agenta o większe zadania, dlaczego kod przechodzący tsc potrafi wywrócić Node i co daje lokalne uruchomienie Qwen 4 przez Ollamę."
publishedAt: "2026-12-11"
slug: "agenci-kodujacy-typescript-w-node-qwen-4-ollama"
hashtags: "#dailydev #frontend #webdev #ai #agents #typescript #nodejs #ollama #llm #prompt-engineering #generated #pl"
source_pattern: "daily.dev"
---

## Anthropic Engineer Just Released A New Way Of Using Claude Code

**TLDR:** Addy Osmani twierdzi, że większość ludzi dostaje z agentów kodujących około dwukrotne przyspieszenie zamiast dziesięciokrotnego, bo zlecają im zbyt małe zadania. Jego rada to prompt, który każe agentowi podzielić własne szacunki czasu przez trzydzieści i rozpisać, co naprawdę blokuje robotę.

**Summary:** Punkt wyjścia jest taki, że modele uczyły się na ludzkich planach z ludzkimi terminami. Kiedy agent mówi, że coś zajmie tydzień, to w dużej mierze echo tego, jak szacowali ludzie. Do tego dochodzi nasz własny nawyk. Po kilku łatwych sukcesach przestajemy sprawdzać, czy agent udźwignie coś większego, więc zostajemy przy drobnych zleceniach i uznajemy to za sufit możliwości.

Osmani proponuje prompt, który każe agentowi najpierw podzielić swoje oszacowanie przez trzydzieści. Potem agent ma posortować przeszkody na trzy rodzaje. Pierwsze to realne ograniczenia, drugie to ograniczenia odziedziczone po poprzednich założeniach, a trzecie to braki w weryfikacji, czyli sytuacje, w których po prostu nie wiemy, jak sprawdzić wynik. Do tego dochodzą dwa pliki robocze. Jeden zbiera wnioski i poprawki z kolejnych podejść, drugi loguje zadania, które się nie udały.

Autor mówi, że jego własna trzymiesięczna robota zajmuje teraz dwa tygodnie. Warto pamiętać, że to deklaracja jednej osoby, o bardzo dobrych umiejętnościach i bardzo dobrym kontekście. Film zawiera też segment sponsorowany, który pomijam.

**Key takeaways:**
- Agent powtarza ludzkie szacunki czasu, więc warto kazać mu je skorygować.
- Blokady dzielą się na realne, odziedziczone i wynikające z braku weryfikacji.
- Plik z wnioskami i plik z nieudanymi zadaniami budują pamięć między podejściami.
- Deklarowane przyspieszenie z dwóch tygodni zamiast trzech miesięcy to jeden przypadek, nie benchmark.

**Why do I care:** Najciekawsze jest dla mnie to trzecie pudełko, braki w weryfikacji. W projektach frontendowych agent rzadko staje na pisaniu kodu. Staje na tym, że nikt nie umie szybko sprawdzić, czy zmiana nie psuje zachowania, bo brakuje testów albo środowiska. Autor nie mówi, co z kosztem przeglądu tak dużych zmian. Dziesięciokrotnie więcej kodu to dziesięciokrotnie więcej do przeczytania przez człowieka, a to zwykle prawdziwe wąskie gardło w zespole.

**Link:** [Anthropic Engineer Just Released A New Way Of Using Claude Code](https://daily.dev/posts/dNC0wDKx6)

## The TypeScript That Passed tsc and Crashed Node Five Times

**TLDR:** Node potrafi uruchamiać pliki z rozszerzeniem ts bez budowania, ale tylko wycina typy i ignoruje tsconfig. Przez to kod, który przechodzi tsc, może wywrócić się przy ładowaniu.

**Summary:** Autor pokazuje przykładową usługę na Node 24.18.0, w której pięć różnych błędów wychodziło po kolei, po jednym na każdy restart. Wszystkie wynikają z tej samej przyczyny. Node nie czyta konfiguracji kompilatora i nie rozumie niczego, co wymaga przekształcenia kodu, a nie tylko wycięcia adnotacji.

Pierwszy kłopot to importy względne bez rozszerzenia ts. Drugi to właściwości zadeklarowane w parametrach konstruktora. Trzeci to aliasy ścieżek z konfiguracji. Czwarty to enumy, a piąty to importy typów zapisane bez słowa type, przez co Node szuka w module wartości, której nie ma.

Rozwiązanie jest konfiguracyjne. Wystarczy ustawić tryb modułów nodenext, włączyć opcje wymuszające składnię dającą się po prostu wyciąć oraz jawne importy typów, a aliasy ścieżek usunąć. Do tego tsc w trybie bez emitowania plików uruchamiany w CI. Według autora łapie to cztery z pięciu problemów w jednym przebiegu. Etap budowania nadal ma sens dla publikowanych pakietów, dla frameworków opartych na dekoratorach, jak NestJS, i dla paczek przeglądarkowych.

**Key takeaways:**
- Node usuwa typy, ale nie czyta tsconfig, więc zgodność z tsc nie gwarantuje startu.
- Pięć typowych pułapek to importy bez rozszerzeń, właściwości w parametrach, aliasy ścieżek, enumy i importy typów bez słowa type.
- Odpowiednie flagi kompilatora i tsc w CI łapią większość problemów z góry.
- Budowanie zostaje dla bibliotek, dekoratorów i kodu przeglądarkowego.

**Why do I care:** Pokusa jest oczywista, bo wyrzucenie kroku budowania upraszcza skrypty i skraca pętlę zwrotną. Ale widzę tu ukryty koszt. Zespół, który zakazuje enumów i aliasów, de facto przepisuje swoje konwencje pod runtime. W monorepo z frontendem, gdzie aliasy ścieżek są wszędzie, to nie jest kosmetyka. Artykuł nie mówi też, co z wydajnością i z debugowaniem, a to powinno być częścią decyzji.

**Link:** [The TypeScript That Passed tsc and Crashed Node Five Times](https://daily.dev/posts/dJ8vKNYmM)

## Ollama + Qwen 4 Is a Really Good AI You Can Run for Free

**TLDR:** Qwen 4 można uruchomić lokalnie przez Ollamę bez subskrypcji, a pliki nie opuszczają komputera. Wymaga to jednak sporo pamięci, około 24 GB VRAM.

**Summary:** Film przekonuje, że model klasy Qwen 4 da się mieć na własnej maszynie za darmo. Wymagania są konkretne. Potrzeba około 24 GB VRAM, albo 16 GB VRAM razem z 32 GB zwykłej pamięci, albo około 48 GB na Macu. Dla słabszych kart autor poleca Qwen 3.5, który zajmuje około 7 GB.

Sporo uwagi poświęca przyspieszaniu. Można zmniejszyć okno kontekstu, sprawdzić poleceniem ollama ps, czy model nie wylewa się z karty graficznej do zwykłej pamięci, zmniejszyć liczbę spekulatywnych tokenów z czterech do dwóch w własnym pliku konfiguracyjnym modelu albo obniżyć poziom myślenia modelu.

Na koniec są demonstracje. Model sprawdza umowę najmu, weryfikuje faktury, generuje raport z pliku CSV przy pomocy agenta Smol i buduje prostą aplikację do faktur.

**Key takeaways:**
- Qwen 4 działa lokalnie przez Ollamę, bez opłat i bez wysyłania plików na zewnątrz.
- Przy 24 GB VRAM jest wygodnie, a Mac potrzebuje około 48 GB.
- Mniejszy kontekst i kontrola, czy model nie przelewa się do RAM, dają największy zysk szybkości.
- Dla słabszego sprzętu zostaje Qwen 3.5 w okolicach 7 GB.

**Why do I care:** Prywatność jest tu prawdziwym argumentem, szczególnie przy kodzie klienta, którego nie wolno wysyłać do chmury. Ale hasło "za darmo" pomija koszt karty z 24 GB pamięci i prąd. Autor nie porównuje też jakości z modelami hostowanymi, a demonstracje na fakturach i umowach to mało miarodajny test dla pracy nad kodem frontendowym. Traktowałbym to jako dobrą opcję na zadania poufne, nie jako zamiennik codziennego asystenta.

**Link:** [Ollama + Qwen 4 Is a Really Good AI You Can Run for Free](https://daily.dev/posts/0yedNLhvU)
