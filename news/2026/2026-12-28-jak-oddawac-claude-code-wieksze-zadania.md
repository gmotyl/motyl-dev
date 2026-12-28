---
title: "Jak oddawać Claude Code większe zadania i nie stracić kontroli"
excerpt: "Addy Osmani daje dwanaście rad o zlecaniu agentowi większej pracy, od weryfikacji w działającej aplikacji po zadania w chmurze, a ja sprawdzam, gdzie te rady mają luki."
publishedAt: "2026-12-28"
slug: "jak-oddawac-claude-code-wieksze-zadania"
hashtags: "#AddyOsmani #ai #agents #devtools #workflow #testing #productivity #generated #pl"
source_pattern: "Addy Osmani"
---

## Jak oddawać Claude Code większe zadania

**TLDR:** Addy Osmani twierdzi, że agent radzi sobie z większą pracą dopiero wtedy, gdy sam może sprawdzić jej wynik. Jego dwanaście rad obejmuje uruchamianie aplikacji, opisywanie oczekiwanego efektu zamiast kroków, reguły bezpieczeństwa, pracę w chmurze i mądrzejszy przegląd zmian.

**Summary:**

Punkt wyjścia jest prosty i moim zdaniem trafny. Zielone testy nie dowodzą, że aplikacja w ogóle wstaje. Osmani radzi więc, żeby Claude raz nauczył się ją uruchamiać, z tokenem, bazą i dziwnymi komendami startowymi, a potem zapisał to jako skill w repozytorium. Na małym serwerze demonstracyjnym zajęło to około pół minuty i przy okazji wyszło, że zapytanie o nieznany port wywraca cały serwer. Autor słusznie dodaje, żeby ten skill przeczytać przed commitem, bo będzie go wykonywał cały zespół i każda kolejna sesja. Do tego dochodzi Stop hook, który odpala testy, zanim agent ogłosi koniec pracy. Ma to swoją cenę. Gdy polecenie pozwalało zmienić tylko jeden plik, a poprawka wymagała dwóch, agent i hook zapętlili się, aż Claude Code sam to przerwał. Po ośmiu blokadach z rzędu kolejna jest ignorowana, przy czym licznik zeruje się po każdym użyciu narzędzia.

Druga grupa rad dotyczy tego, jak formułować zlecenia. Zamiast prosić o naprawę jednej awarii, poproś o aplikację, która się nie wywala, i daj agentowi raporty o błędach oraz informację, która wersja pochodzi z którego commita. W przykładzie z dwunastoma raportami Claude sprowadził jedenaście do dwóch przyczyn, a przy ostatnim napisał, jakiego dostępu mu brakuje. Przy wydajności autor proponuje podać liczbę i nie dyktować procesu. Eksport CSV trwał około 3,2 sekundy, po pracy agenta około 40 milisekund, z tym samym wynikiem. Przed długim zadaniem warto też kazać Claude przeczytać kod i przepytać Cię po jednym pytaniu, a w trakcie prowadzić plik z notatkami o odstępstwach od ustaleń. Podoba mi się również pomysł, żeby wnioski jednego subagenta próbował obalić drugi, ze świeżym kontekstem, uruchamiając kod. Przy błędach typu race condition Osmani idzie dalej i sugeruje symulację w TLA+.

Trzecia rzecz to pamięć i uprawnienia. Jeśli poprawiasz to samo drugi raz, zrób z tego regułę w pliku CLAUDE.md, najlepiej trzymając go poniżej mniej więcej dwustu linii. Czasem reguła nic nie da, bo agentowi brakowało logu, ticketu albo dokumentu projektowego, więc lepiej podłączyć źródło. W trybie auto można zwykłym językiem opisać, czego nie wolno ruszać. Tu jest ważny haczyk. Edycje plików wewnątrz projektu zwykle przechodzą bez sprawdzania tych miękkich reguł, więc katalog, którego agent ma nigdy nie zmieniać, potrzebuje jeszcze twardej odmowy w uprawnieniach. Gdybym miał zapamiętać z całego tekstu jedno ostrzeżenie, wybrałbym właśnie to.

Potem robi się autonomicznie. Długie zadania można przenieść do chmury i zamknąć laptopa, prowadzić wiele sesji równolegle albo zlecić je przez Projects, które są jeszcze w becie. Autor pisze, że wielu ludzi w jego zespole robi tak ponad 90 procent pracy. Powtarzalne obowiązki, na przykład cotygodniowe polowanie na niestabilny test, da się ustawić jako zadanie cykliczne. Osmani przytacza liczby Borisa Cherny. Jego codzienne zadania otworzyły 388 pull requestów, a zmergowano 180. Autor podaje to jako dowód, że nie trzeba mergować wszystkiego. Ja widzę ponad dwieście pull requestów, które nie weszły, a które ktoś musiał przynajmniej przejrzeć i odrzucić albo zostawić w kolejce. Komenda /ship ma z kolei doprowadzić zmianę do pull requesta, ale potrafi zacommitować także zapomniany plik tymczasowy, a sekretów szuka tylko po nazwach plików, nie po zawartości.

Na koniec przegląd. Zanim zaczniesz czytać kod, zapytaj agenta, które zmiany najtrudniej cofnąć, jak je sprawdził i czego nie sprawdził. Uwagę skup na autoryzacji, płatnościach, usuwaniu danych i migracjach. W przykładzie z eksportem wyszło, że dwie stacje o tej samej nazwie zlewają się w jeden wiersz. To stare zachowanie zostało, bo polecenie wymagało identycznego wyniku. Świetna ilustracja, jak warunek akceptacji może zabetonować błąd. Pod tekstem jeden z czytelników dorzuca jeszcze, żeby przed kodowaniem spisać dokumentację, podzielić projekt na moduły i na końcu kazać Claude je ze sobą połączyć.

Czego mi brakuje? Kosztów. Autor wspomina, że dwóch subagentów jest droższych niż jeden i że zadania cykliczne zużywają limit, ale nie pokazuje żadnych liczb. Przykłady są małe, serwer demo i dwanaście raportów o awariach, więc nie wiadomo, jak to się zachowa w dużym monorepo z niestabilnym CI. Zadania w chmurze domyślnie dostają wszystkie Twoje konektory i działają na GitHubie pod Twoim nazwiskiem, a to zasługuje na więcej niż jedno zdanie o usunięciu niepotrzebnych. Jest też ciche założenie, że Twoje testy są coś warte. Jeśli nie są, Stop hook tylko przypieczętuje złudzenie. Samoocena agenta przed przeglądem pomaga, ale to nadal jego własna relacja, co autor zresztą uczciwie przyznaje.

**Key takeaways:**
- Najpierw daj agentowi sposób na sprawdzenie pracy w działającej aplikacji, a dopiero potem zwiększaj zakres zadań.
- Opisuj oczekiwany wynik, ograniczenia i mierzalne kryterium sukcesu. Kroki narzucaj tylko tam, gdzie kolejność ma znaczenie.
- Miękkie reguły trybu auto nie wystarczą do ochrony plików. Potrzebna jest twarda odmowa w uprawnieniach.
- Przegląd zaczynaj od zmian, których cofnięcie będzie drogie, i sam powtórz przynajmniej jedną weryfikację agenta.

**Why do I care:** Jako frontendowiec i architekt widzę tu przede wszystkim listę zaległości w naszych repozytoriach. Jeśli nowa osoba w zespole nie umie uruchomić aplikacji bez pytania kolegi, agent też tego nie zrobi. Testy end-to-end, powtarzalny start środowiska i krótki plik z regułami opłacają się niezależnie od tego, czy używasz Claude Code, czy czegoś innego. Zacząłbym od jednego nudnego, łatwego do przejrzenia zadania w jednym repozytorium i od początku liczył, ile czasu zajmuje przegląd, bo 46 procent zmergowanych pull requestów w cudzym przykładzie to żadna obietnica dla Twojego zespołu.

**Link:** [How to hand Claude Code bigger work](https://addyo.substack.com/p/how-to-hand-claude-code-bigger-work)
