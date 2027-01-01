---
title: "Lokalny model w Kilo Desktop: sprawdź, czy naprawia błąd, zanim zachwycisz się prędkością"
excerpt: "Kilo udostępnia małe repozytorium, które mierzy, jak szybko lokalny model naprawi prawdziwy, choć bardzo mały błąd w Pythonie na twoim komputerze."
publishedAt: "2027-01-01"
slug: "lokalny-model-kilo-desktop-test-naprawy-bledu"
hashtags: "#kilo #ai #llm #agents #testing #python #devtools #security #generated #pl"
source_pattern: "Kilo"
---

## Test lokalnych modeli kodujących w Kilo Desktop

**TLDR:** Liczba tokenów na sekundę mówi, jak szybko model pisze, ale nie mówi, czy jego kod działa. Kilo proponuje prosty pomiar. Daj modelowi jeden błąd, zmierz czas do poprawnej wersji pliku i porównaj wyniki w arkuszu CSV.

**Summary:** Punkt wyjścia bardzo mi się podoba. Zamiast chwalić się prędkością generowania, autorzy sprawdzają, czy model doprowadzi robotę do końca. W publicznym repozytorium leży krótka funkcja w Pythonie, która ma czyścić listę etykiet i wyrzucać puste. Błąd polega na tym, że napis złożony z samych spacji przechodzi przez filtr, po przycięciu robi się pusty i ląduje w wyniku. Model dostaje polecenie, żeby to naprawić, zachować kolejność, duplikaty i napis "0", zmienić tylko funkcję i nie ruszać asercji.

Potrzebujesz Kilo Desktop, Git i Pythona w wersji co najmniej 3.9. Modele pobierasz w ustawieniach lokalnego serwera modeli. Posiadacze kart NVIDIA RTX mają katalog NVIDIA z przykładem Nemotron 3.5 Bolt, pozostali mogą skorzystać z katalogu Anaconda, który wymaga konta. Warto ściągnąć przynajmniej dwa modele, bo jeden wynik bez punktu odniesienia niewiele znaczy. Potem uruchamiasz skrypt przygotowujący, ręcznie nadajesz etykietę testowanemu modelowi i w nowej sesji wysyłasz komendę uruchamiającą test. Każdy model dobrze jest puścić mniej więcej trzy razy.

Zegar rusza w chwili wysłania komendy i staje, gdy model zapisze plik, który przejdzie kontrolę. Skrypt sprawdza, czy zmieniła się wyłącznie ta funkcja, czy oryginalne asercje przechodzą i czy działają dodatkowe przypadki, na przykład tabulatory i znaki nowej linii. Rozwiązania z importami albo dostępem do plików odrzuca bez uruchamiania. Po 10 minutach próba kończy się porażką. Raport pokazuje wynik, czas, liczbę zapisanych wersji pliku i powód ostatniej porażki. Autorzy rozsądnie radzą, żeby najpierw patrzeć, czy model przechodzi, a dopiero potem na czas. Szybki model, który udaje się co któryś raz, zje ci więcej popołudnia niż wolniejszy i przewidywalny.

Teraz to, co mi się nie klei. Zegar liczy też czas, w którym czytasz prośby o uprawnienia. Autorzy mówią o tym otwarcie i słusznie wolą czytanie od klikania w ciemno, ale wtedy kolumna z czasem mierzy model razem z twoim refleksem i przerwą na kawę. Przy różnicy kilkunastu sekund między modelami nie wiedziałbym, kto naprawdę wygrał. Trzy próby to też mało. Do tego artykuł nie każe notować kwantyzacji, pamięci ani tego, co jeszcze obciążało komputer, a etykietę wpisujesz ręcznie, więc łatwo przypisać wynik nie temu modelowi. Samo zadanie jest tak małe, a polecenie tak dokładne, że spodziewam się, iż wiele modeli je zaliczy i tabela będzie różnić się głównie sekundami. Autorzy przyznają, że o pracy w dużej bazie kodu ten test nic nie mówi. Brakuje mi jednak czegoś o wyszukiwaniu właściwego pliku, dłuższym kontekście czy błędzie, którego opis nie zdradza rozwiązania. Pamiętaj też, że to blog producenta narzędzia, więc test z natury prowadzi cię do Kilo Desktop.

Druga sprawa to bezpieczeństwo i tu warto przeczytać ostrzeżenia dwa razy. Ustawienia z repozytorium ładują się do Kilo Desktop od razu po otwarciu workspace, zanim cokolwiek klikniesz. Komenda testowa uruchamia w tle skrypt w Pythonie bez pytania o zgodę i działa on do zaliczenia, nowej próby albo upływu 10 minut, nawet po zamknięciu aplikacji. Można go wcześniej zatrzymać osobną komendą. Dlatego najpierw przejrzyj na GitHubie folder z ustawieniami Kilo i oba skrypty, a dopiero potem klonuj. Jest jeszcze komenda wyświetlająca wyniki na czacie. Jeśli masz wtedy wybrany model w chmurze, wyniki trafią do jego dostawcy.

**Key takeaways:**
- Oceniaj lokalny model najpierw po tym, czy poprawka przechodzi kontrolę, a dopiero potem po czasie.
- Czas z tego testu obejmuje twoje zatwierdzanie uprawnień, więc małe różnice między modelami traktuj jako szum.
- Przed sklonowaniem cudzego repozytorium dla agenta przeczytaj jego ustawienia i skrypty, bo mogą zadziałać, zanim zdążysz zareagować.
- Zwycięzcę sprawdź jeszcze na własnym kodzie.

**Why do I care:** Jako architekt frontendu wziąłbym z tego przede wszystkim metodę. Wybierz prawdziwy błąd z własnego projektu, na przykład w TypeScript, napisz testy poza zasięgiem agenta i puść na nim każdy model, który ktoś w zespole chce wprowadzić. Taki zestaw kilku zadań, powtarzany przy każdej nowej wersji, da więcej niż dyskusja o rankingach. Skrypt od Kilo traktowałbym jako test dymny, czy model na tym laptopie w ogóle potrafi wykonać polecenie. Decyzji o narzędziu dla zespołu na jednej funkcji w Pythonie bym nie oparł. Przy okazji ustaliłbym zasadę, że obce repozytorium z konfiguracją agenta przeglądamy tak samo uważnie jak nową zależność.

**Link:** [Test local coding models in Kilo Desktop](https://blog.kilo.ai/p/test-local-coding-models-in-kilo)
