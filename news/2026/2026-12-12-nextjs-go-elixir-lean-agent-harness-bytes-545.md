---
title: "Next.js przesiada się na Go, Elixir dostaje dowody w Lean i agenci jako wtyczki"
excerpt: "Bytes #545 o natywnych językach w Next.js 16.5, formalnej weryfikacji typów w Elixirze, architekturze wtyczek dla agentów i procesie projektowania z AI."
publishedAt: "2026-12-11"
slug: "nextjs-go-elixir-lean-agent-harness-bytes-545"
hashtags: "#uidev #nextjs #go #turbopack #elixir #agents #architecture #ai #generated #pl"
source_pattern: "ui.dev"
---

## Native Languages in Next.js

**TLDR:** Next.js 16.5 dodaje eksperymentalne wsparcie dla Go. Plik route.go i plik proxy.go kompilują się do natywnego binarium, a serwer next start jest stopniowo przepisywany na Go. Zespół chwali się spadkiem zużycia CPU o 81 procent w jednym teście.

**Summary:** Przez dekadę Next.js trzymał się zasady jednego języka i jednego środowiska uruchomieniowego. Interfejs, renderowanie, trasy API i logika proxy żyły w TypeScripcie na Node.js. Teraz zespół mówi, że ta zasada się kończy. W wersji 16.5 można dodać do katalogu app plik route.go z handlerem opartym na standardowym pakiecie net/http, a obok aplikacji plik proxy.go, który działa przed routingiem. Turbopack kompiluje każdą taką trasę, a przy budowaniu produkcyjnym składa wszystkie w jeden samodzielny plik wykonywalny. Go na produkcji nie jest potrzebny, wystarczy go mieć lokalnie.

Uzasadnienie jest ciekawe. Autorzy twierdzą, że agenci kodujący zdjęli z zespołów koszt przełączania się między językami. Podają, że udział wdrożeń na Vercelu inicjowanych przez agentów urósł z 3 procent na początku roku do 60 procent w listopadzie. Skoro agent napisze idiomatyczne Go równie łatwo jak TypeScript, to jedyną barierą zostaje infrastruktura, czyli osobna usługa, osobny pipeline i osobne wdrożenie. Next ma tę barierę usunąć.

Liczby są efektowne. W benchmarku produkcyjnego endpointu na 200 żądań skumulowany czas CPU spadł z 23,4 sekundy dla route.ts do 4,5 sekundy dla route.go. Przepisany serwer next start, który kieruje żądania do Go z pominięciem Node.js, podniósł przepustowość z niecałych 6 tysięcy do ponad 25 tysięcy żądań na sekundę. Ograniczeń jest sporo. Trasy Go są zawsze dynamiczne, nie działa ISR ani generateStaticParams, nie ma wsparcia dla Webpacka, a renderowanie Reacta i Server Actions zostają w Node.js. Plan zakłada kolejne języki, na pierwszym miejscu Rust.

Mnie tu brakuje jednej rzeczy. Autorzy to Vercel, a przepisanie serwera na Go obniża przede wszystkim ich koszty hostingu. Benchmarki pochodzą od sprzedawcy, bez podania, jak wygląda zwykła aplikacja, gdzie wąskim gardłem jest baza danych, a nie CPU. Argument o agentach też jest wygodny, bo zakłada, że kod, którego nie piszesz sam, nie musi być przez ciebie utrzymywany. Ktoś będzie jednak debugował to Go o trzeciej w nocy.

**Key takeaways:**
- Next.js 16.5 wprowadza eksperymentalne route.go i proxy.go, wymagające Go 1.24 i Turbopacka.
- W benchmarkach producenta zużycie CPU spada o 81 procent, a przepustowość rośnie ponad czterokrotnie.
- Trasy Go są dynamiczne, bez ISR i bez statycznego eksportu.

**Why do I care:** Dla większości zespołów frontendowych to na razie ciekawostka, bo ich wąskim gardłem nie jest CPU. Dla architekta ważniejsze jest to, że granica między frontendem a backendem w jednym repozytorium właśnie się rozmywa. Spodziewam się pytań od zarządu, czy skoro się da, to nie przepisać webhooków na Go. Zanim ktoś to zrobi, niech zmierzy swój ruch, a nie cudzy benchmark.

**Link:** [Native Languages in Next.js](https://nextjs.org/blog/native-languages-in-nextjs)

## Next.js 16.5

**TLDR:** Poza Go wersja 16.5 przyspiesza budowanie w Turbopacku około czterokrotnie na zimnym cache, pozwala współdzielić wpisy cache między wdrożeniami i dodaje analizę paczek w trakcie budowania.

**Summary:** Na tle głośnego Go reszta wydania wygląda skromniej, ale dla codziennej pracy może znaczyć więcej. Zimna kompilacja panelu Vercela spadła z 183 do 44 sekund, a pełny build produkcyjny z 325 do 159 sekund. Szczytowe zużycie pamięci przy kompilacji spadło o 38 procent, a cache na dysku jest o 14 procent mniejszy. Zespół tłumaczy to światem, w którym jeden developer odpala na maszynie kilkanaście serwerów dla swoich agentów, a każdy agent zaczyna od świeżego checkoutu.

Druga zmiana to cache między wdrożeniami. Do tej pory każde wdrożenie unieważniało wpisy funkcji oznaczonych jako zdalny cache, bo identyfikator buildu był częścią klucza. Teraz Turbopack liczy klucz z samej funkcji, kodu, od którego zależy, i odczytywanych zmiennych środowiskowych. Jeśli zmieniłeś niepowiązaną stronę, zapytanie do bazy nie musi lecieć od nowa. Gdy narzędzie nie potrafi ustalić zależności, na przykład przy dynamicznym dostępie do zmiennych środowiskowych, wraca do starego zachowania.

Są też drobniejsze rzeczy. Flaga analyze przy budowaniu generuje raport paczek z tej samej kompilacji, która trafia na produkcję. Odśmiecanie cache Turbopacka jest teraz domyślnie włączone. Pojawiło się narzędzie Request Insights, które w trybie dev pokazuje, na co poszedł czas wolnego żądania. Pojedynczy link może mieć prefetch ustawiony na navigation, żeby pobrać także treści odroczone. Do tego komenda upgrade z flagą ci ustawia workflow GitHub Actions, w którym agent codziennie sprawdza nowe wydanie i otwiera pull request z aktualizacją. Jest wreszcie eksperymentalny tryb bezpiecznej optymalizacji obrazów z sandboxem i bezpiecznymi dekoderami.

Warto zapytać o jedno. Automatyczny agent aktualizujący framework w CI brzmi wygodnie, ale to ty dajesz mu klucz API i prawo do otwierania pull requestów. Autorzy nie mówią nic o tym, jak często taka aktualizacja się psuje i kto to wtedy łata.

**Key takeaways:**
- Zimna kompilacja w Turbopacku jest około 4,2 razy szybsza, a pamięci schodzi o 38 procent mniej.
- Zdalny cache funkcji przeżywa wdrożenia, jeśli kod i zmienne środowiskowe się nie zmieniły.
- Raport paczek można generować w normalnym buildzie produkcyjnym.

**Why do I care:** Cache między wdrożeniami i szybszy cold build to realne oszczędności w CI i na rachunku za bazę. Tego bym próbował w pierwszej kolejności, jeszcze przed jakimkolwiek Go. Automatyczne aktualizacje przez agenta włączyłbym najpierw tylko dla poprawek bezpieczeństwa.

**Link:** [Next.js 16.5](https://nextjs.org/blog/next-16-5)

## Formal verification of Elixir's set-theoretic types

**TLDR:** Zespół Elixira dowiódł w języku Lean, że implementacja operacji na typach spełnia 150 praw. Po drodze znalazł ponad tuzin błędów, w tym takie, które psuły poprawność systemu typów.

**Summary:** José Valim opisuje, jak system typów Elixira, zbudowany na zbiorach, unii, przecięciach i negacjach, dostał formalne dowody. Skoro typy są zbiorami, operacje na nich muszą spełniać prawa zbiorów, na przykład przemienność unii czy prawa de Morgana. Samo oparcie się na recenzowanych artykułach naukowych nie gwarantuje jednak, że kod je spełnia. Dlatego powstał Lynx, nowy projekt open source, który tłumaczy kod Erlanga i Elixira oraz prawa do Leana. Dowody pisze się potem w Leanie, więc dotyczą prawdziwej implementacji, a nie osobnego modelu, który może się z nią rozjechać.

Prawa pisał Valim, a dowody w dużej mierze agent kodujący. W ciągu dwóch tygodni powstało ponad 95 tysięcy linii kodu w Leanie. Spośród 150 praw tylko 41 dotyczy samych operacji na zbiorach, reszta opisuje projekcje i aktualizacje map, krotek i funkcji. Wśród błędów jest na przykład wywołanie funkcji w postaci negacji, które pomijało sprawdzenie arności. Typ przyjmował wywołanie, które na produkcji by się wywaliło. Inny błąd gubił klucz przy wstawianiu do map z negacjami. Większość problemów dotyczyła map i monotoniczności, czyli reguły, że bardziej precyzyjne typy nie mogą nagle produkować nowych błędów.

Autor uczciwie wylicza ograniczenia. Dowody są sprzężone z implementacją, więc każda zmiana kodu może wymagać poprawienia dowodu. Testy typów działają poniżej czterech sekund, a sprawdzanie dowodów zajmuje około czterech minut. Same prawa mówią też tylko o operacjach na typach, a nie o tym, jak sprawdzarka ich używa, więc błędy nadal mogą tam siedzieć. Część błędów znalazły zresztą wcześniej fuzzery i testowanie praw przez agenta, a dowody domknęły tylko resztę.

Nie wszystko tu jest przekonujące. Zdanie, że po dowodzie nie ma kontrprzykładu, dotyczy wyłącznie sformułowanych praw, a o wyborze tych praw decyduje człowiek. Jeśli pominiesz ważne prawo, dowód ci tego nie powie.

**Key takeaways:**
- 150 praw udowodniono na rzeczywistej implementacji, nie na modelu.
- Nieudane próby dowodu ujawniały błędy, których nie znalazły testy ani fuzzery.
- Dowody wymagają utrzymania razem z kodem i trwają około czterech minut.

**Why do I care:** Jako frontendowiec nie napiszę jutro dowodu w Leanie, ale ta historia dotyczy też TypeScripta. Systemy typów to złożone algorytmy na zbiorach i warto mieć wobec nich takie same wymagania jak wobec kompilatora. Zainteresuje mnie, jeśli agenci faktycznie obniżą koszt dowodów na tyle, że zaczną być opłacalne poza językami programowania.

**Link:** [Formal verification of Elixir's set-theoretic types](https://dashbit.co/blog/formal-verification-of-elixir-set-theoretic-types)

## What every Agent Harness is missing

**TLDR:** Autor z Ramp przekonuje, że prawdziwy harness agenta powinien być zbiorem wtyczek, a nie monolitem. Pozwala to zmieniać elementy bez przebudowy całości.

**Summary:** Alexander Osmonov kieruje w Ramp platformą Laminar, na której działają miliony sesji dziennie i ponad setka agentów. Zaczyna od rozróżnienia, które według niego większość ludzi myli. Produkt, taki jak Codex czy Claude Code, to nie to samo co harness, czyli bezgłowa pętla zarządzająca trwałością, wykonywaniem narzędzi i kontekstem. Porównuje to do Salesforce'a, który korzysta z bazy danych, ale nikt nie nazywa go bazą. Dzięki temu rozdziałowi wiadomo, którą warstwę poprawiać, gdy agent zachowuje się źle.

Główna teza jest taka, że wszystko w harnessie ma być wtyczką, zgodnie z ideą z artykułu DeepSeek o kompozycji w przestrzeni i czasie. Autor przeportował bibliotekę Cordis z TypeScripta do Pythona jako Pydis, żeby to zrozumieć. Sesje, narzędzia, pętle, rojenie agentów i dostawca modelu są osobnymi wtyczkami, a nową można dodać bez ruszania pozostałych. Pokazuje przykład zespołu prawnego pracującego nad przejęciem firmy, któremu potrzebne są sesje szyfrowane własnym kluczem w osobnym magazynie. Zwykłe narzędzie tego nie załatwi, bo wymaga to zmiany sposobu zapisu stanu. Wtyczka podmienia warstwę trwałości jedną linijką w konfiguracji.

Drugi argument dotyczy zmienności. Połowa tego, co zespoły budują dziś wokół modeli, zestarzeje się, gdy pojawią się większe okna kontekstu albo modele z równoległymi wywołaniami narzędzi. Dlatego warto inwestować w architekturę, w której zmiana zdania jest tania. Trzeci dotyczy skali firmy. Kilkadziesiąt zespołów powinno dzielić jeden harness, a każdy dopisuje własne ostatnie 20 procent bez czekania na roadmapę dostawcy.

Autor nie mówi o kosztach. Wtyczki z własnymi kontraktami trzeba wersjonować, testować pod kątem zgodności i ktoś musi być właścicielem platformy. Tekst jest też reklamą rozwiązania Ramp i jego produktu Glass, a argument, że każda firma potrzebuje własnego harnessa, dobrze pasuje do sprzedaży takiej platformy. Ostatni akapit o agencie piszącym wtyczki za klienta zostawia bez odpowiedzi pytanie o bezpieczeństwo.

**Key takeaways:**
- Produkt i harness to dwie różne warstwy, i warto je rozdzielać przy diagnozie.
- Architektura wtyczek obniża koszt zmiany zdania, gdy modele się zmieniają.
- Współdzielona platforma pozwala zespołom dopisywać własne zachowania bez forka.

**Why do I care:** To stary wzorzec z frontendu, znany z Webpacka i Vite'a, tylko przeniesiony na agentów. Jeśli budujesz w firmie więcej niż jednego agenta, zacznij od wydzielenia pętli, trwałości i narzędzi. Nie kupuj jednak tezy, że własny harness potrzebny jest każdemu. Większość zespołów lepiej wyjdzie na gotowym rozwiązaniu z dobrymi punktami rozszerzeń.

**Link:** [What every Agent Harness is missing](https://glass.ramp.com/news/what-every-agent-harness-is-missing)

## AI Design process

**TLDR:** George Vanjek opisuje swój proces projektowania z AI. Zaczyna od papieru, potem iteruje w narzędziu Paper z Claude'em, a na końcu buduje kodowany prototyp i wypuszcza go na Vercel.

**Summary:** Autor zaznacza, że proces zależy od źródła zadania, ale opisuje część wykonawczą. Zaczyna od szkiców na papierze, zwykle abstrakcyjnych kształtów i notatek, które pomagają mu pomyśleć. Następnie wciąga istniejący ekran lub przepływ do narzędzia Paper i prosi Claude'a o kilka kierunków bezpośrednio na projekcie. Zaletą jest to, że w kilka minut widać, jak pomysł wygląda na realnym ekranie.

Potem następuje pętla. Autor ręcznie dopracowuje projekt na kanwie, bo szybkość i wyczucie ręcznej pracy są według niego niezastąpione, i dopiero gdy wersja jest z grubsza dobra, prosi Claude'a o rozbudowanie przepływu i obsługę przypadków brzegowych. Kryterium końca jest przyznane wprost. To wyczucie oparte na badaniach i doświadczeniu, a nie ewaluacja. Dalej buduje w pełni kodowany prototyp, najczęściej w osobnym sandboxie, z danymi aplikacji wyciągniętymi do prostego pliku JSON. Używa własnego narzędzia do układania kilku wersji prototypu obok siebie wraz z uzasadnieniem, biblioteki z suwakami do regulacji parametrów oraz umiejętności Emila do animacji. Całość ląduje w repozytorium na Vercelu, a klienci komentują prosto na prototypie.

Najciekawsze jest to, czego tu nie ma. Autor sam pisze, że nie ma stosu skills, miliardów tokenów ani jednego promptu robiącego wszystko. Nie opisuje za to badań i testów z użytkownikami, więc to tylko wycinek procesu. Z jego tekstu wynika też, że ocena trafności pozostaje całkowicie subiektywna. Przy zespole z kilkoma decydentami to bywa słabe miejsce.

**Key takeaways:**
- Szkic na papierze i ręczne poprawki zostają, AI przyspiesza warianty i obsługę przypadków.
- Kodowany prototyp na danych z JSON wygląda jak prawdziwa aplikacja i ułatwia decyzję.
- Kryterium gotowości to nadal osąd projektanta, bez formalnej ewaluacji.

**Why do I care:** Dla frontendowca to znak, że granica między projektantem a deweloperem robi się cieńsza. Prototyp w kodzie, z prawdziwymi danymi, jest łatwiejszy do przejęcia niż plik z makietami. Ale ktoś nadal musi pilnować, żeby prototyp z sandboxa nie stał się produkcją bez przeglądu.

**Link:** [AI Design process](https://vanjek.co/bits/design-process)
