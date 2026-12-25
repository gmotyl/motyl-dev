---
title: "Przeprojektowana Tolaria i dług poznawczy, czyli co oddać AI, a co zostawić sobie"
excerpt: "Luca Rossi opisuje nowy układ paneli w Tolarii i proponuje prostą zasadę pracy z AI: wiedzę można zlecić, rozumowanie trzeba chronić."
publishedAt: "2026-12-25"
slug: "tolaria-redesign-ai-dlug-poznawczy-tryb-tworzenia"
hashtags: "#refactoring #ai #ux #frontend #productivity #agents #open-source #generated #pl"
source_pattern: "🌀 Refactoring"
---

## Przeprojektowanie Tolarii i droga na Androida

**TLDR:** Desktopowa Tolaria dostała pod koniec listopada dużą przebudowę interfejsu. Rossi twierdzi, że stary wygląd był czysty, ale trudny do rozbudowy, bo brakowało mu warstwy między tokenami a dużymi układami ekranu. Rozwiązaniem są trzy panele, które zachowują się jak fizyczne płaszczyzny leżące jedna na drugiej.

**Summary:** To comiesięczny raport autora o tym, jak pracuje z AI przy rozwijaniu Tolarii, darmowej aplikacji open source. Zapowiada w nim kilka tematów: przebudowę wyglądu, wersję na Androida, testy na prawdziwych urządzeniach przez BrowserStack, feature flagi dla kanału alpha i to, kiedy pracuje z agentem bezpośrednio, a kiedy przez tablicę Kanban. Dostępny tekst urywa się w części o przebudowie, więc o pozostałych punktach nie da się powiedzieć nic więcej.

Diagnoza jest ciekawa. Aplikacja miała tokeny dla kolorów, odstępów, typografii i przycisków, a nad nimi prawie nic. Każdy większy widok, na przykład Kanban albo Kalendarz, trzeba było wymyślać od zera i nie było jasne, jak ma pasować do reszty. W języku Atomic Design wyglądało to tak, jakby zespół miał jony i atomy, a potem od razu organizmy, bez molekuł.

Nowy układ to panel w tle, panel środkowy i panel na wierzchu. Przesuwają się, rzucają cienie i mają stałą skalę szarości, w której wyższa warstwa jest jaśniejsza. Zaznaczenie elementu też podnosi go o jeden poziom. Trzymanie się tej metafory bywa kłopotliwe. Kolumny Kanbana leżą fizycznie nad paskiem bocznym, więc przy przewijaniu w poziomie nie powinny chować się pod nim. Autor kazał im układać się na sobie jak talia kart i jest z tego bardzo zadowolony.

Kupuję diagnozę o brakującej warstwie pośredniej. Widziałem ją w wielu systemach projektowych, gdzie dokumentacja przycisku ma dziesięć stron, a nikt nie wie, jak zbudować widok z listą i panelem szczegółów. Gorzej z dowodami. W przeczytanym fragmencie nie ma opinii użytkowników ani żadnego pomiaru, jest za to zachwyt autora własnym dziełem. Nie ma też słowa o kontraście. Hierarchia oparta na odcieniach szarości i cieniach potrafi zniknąć na słabym monitorze albo dla osoby z gorszym wzrokiem. A talia kart zasłania to, co pod spodem, więc chciałbym wiedzieć, jak to działa przy dwunastu kolumnach.

**Key takeaways:**
- Same tokeny i atomowe komponenty nie wystarczą, gdy trzeba składać duże układy ekranu
- Spójna metafora przestrzenna ułatwia decyzje, ale narzuca ograniczenia w miejscach takich jak przewijany Kanban
- Fragment nie pokazuje, czy przebudowa pomogła użytkownikom, ani jak wypada pod względem dostępności

**Why do I care:** Jeśli każdy nowy ekran w waszym produkcie kończy się godzinną dyskusją o tym, gdzie co położyć, sprawdźcie, czy macie nazwane wzorce układu, a nie tylko bibliotekę przycisków. To ma znaczenie także przy pracy z agentami, bo agent bez takich reguł będzie zgadywał układ za każdym razem inaczej. Zanim przyjmiecie metaforę warstw, zróbcie audyt kontrastu w obu motywach i przejdźcie cały Kanban klawiaturą.

**Link:** [Redesigning Tolaria and shipping Android!](https://refactoring.fm/p/redesigning-tolaria-and-shipping?publication_id=64099&post_id=230293156&isFreemail=true&triedRedirect=true)

## AI i dług poznawczy

**TLDR:** AI przyspiesza pracę Rossiego albo poprawia jej jakość, ale często zostawia go z poczuciem, że jest mniej zaangażowany. Jego zasada brzmi tak, żeby zlecać modelowi wiedzę, a rozumowanie zostawiać sobie. To przypomniany starszy tekst, udostępniony za darmo w ramach serii sponsorowanej przez Google Antigravity.

**Summary:** Autor zaczyna od zdjęcia plaży w Rio z lat siedemdziesiątych, na którym prawie wszyscy są w dobrej formie, choć mało kto wtedy chodził na siłownię. Dziś forma wymaga świadomego wysiłku. Rossi obawia się, że AI zrobi to samo z umysłem. Niekoniecznie nas ogłupi, ale zmusi do dbania o higienę poznawczą tak, jak dbamy o ciało.

Rozróżnia dwa tryby. W trybie tworzenia budujesz coś, na co nie ma gotowej procedury, na przykład algorytm, esej albo ważny mail. Jest to męczące i działa jak trening. W trybie recenzji porównujesz gotowy szkic z regułami i go poprawiasz. Kosztuje to dużo mniej energii, ale trudno wtedy radykalnie zmienić kierunek, bo szkic działa jak kotwica. Rossi przywołuje Kahnemana i eksperyment z kołem fortuny. Ludzie, którym wypadło 10, szacowali udział państw afrykańskich w ONZ średnio na 25 procent, a ci, którym wypadło 65, na 45 procent. Dlatego autor nie wierzy, że można wziąć szkic od AI i pracować nad nim równie głęboko jak od zera. Próbował przy własnych artykułach i nie umiał się od propozycji modelu oderwać.

Nie każde zadanie zasługuje na tryb tworzenia i nudną robotę warto oddawać bez żalu. Przy pracy umysłowej Rossi oddziela wiedzę od rozumowania. Modele wiedzą więcej niż jakikolwiek człowiek, a ludzie nadal rozumują lepiej. Stąd pytanie kontrolne: czy sięgam po AI, bo czegoś nie wiem, czy dlatego, że nie chce mi się tego przemyśleć? Drugie pytanie dotyczy tego, co się stanie, jeśli będę tak robić zawsze.

Proponuje też praktyczny trik. Najpierw piszesz własny szkic i dajesz go modelowi do oceny. Jeszcze lepiej, prosisz model, żeby rozwiązał to samo od zera, bez zaglądania do twojej wersji, bo modele słabo się z nami nie zgadzają i same łatwo się zakotwiczają.

Z zasadą się zgadzam, z jej czystością mniej. Autor nazywa wiedzę i rozumowanie zupełnie niezależnymi, a to mocne uproszczenie. Rozumuje się na tym, co się ma w głowie. Kto zawsze pyta model o wzorce współbieżności, ten nie zauważy, że właśnie ich potrzebuje. Przekonanie, że ludzie są wyraźnie lepsi w rozumowaniu, dostajemy bez dowodu. Badanie o pisaniu esejów z ChatGPT, na które autor się powołuje, dotyczy jednego rodzaju zadania. Brakuje też zespołu i juniorów. Twórca z dziesięcioletnim stażem ma czego bronić, a ktoś na początku drogi dopiero musi te umiejętności zbudować. Tekst omija również presję terminów. Łatwo wybrać tryb tworzenia, gdy sam ustalasz sobie plan tygodnia.

**Key takeaways:**
- Szkic od AI zakotwicza myślenie, więc przy ważnych rzeczach warto napisać swój jako pierwszy
- Zlecanie wiedzy jest bezpieczniejsze niż zlecanie rozumowania, choć granica między nimi bywa nieostra
- Niezależne rozwiązanie od modelu daje lepsze porównanie niż prośba o ocenę gotowej pracy

**Why do I care:** W code review siedzimy w trybie recenzji z definicji, a przy kodzie od agenta kotwicą jest cały pull request. Dlatego przy decyzjach architektonicznych, takich jak podział stanu czy granice modułów, naszkicowałbym własne podejście na kartce, zanim poproszę agenta o implementację. Formularze, mapowanie typów i migracje konfiguracji niech robi model. Lider zespołu powinien też zapytać, kiedy juniorzy ostatnio sami coś zaprojektowali, bo z samych zmergowanych PR-ów tego nie odczyta.

**Link:** [AI & Cognitive Debt](https://refactoring.fm/p/ai-and-cognitive-debt-76d?publication_id=64099&post_id=230755105&isFreemail=true&triedRedirect=true)
