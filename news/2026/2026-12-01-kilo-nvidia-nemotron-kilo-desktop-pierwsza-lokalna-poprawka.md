---
title: "Kilo: pierwsza lokalna poprawka kodu z NVIDIA Nemotron w Kilo Desktop"
excerpt: "Jak sprawdzić lokalny model kodujący na małym, weryfikowalnym zadaniu: mierzyć czas, pamięć i to, ile poprawek potrzebuje wynik."
publishedAt: "2026-11-30"
slug: "kilo-nvidia-nemotron-kilo-desktop-pierwsza-lokalna-poprawka"
hashtags: "#kilo #ai #llm #agents #testing #devtools #generated #pl"
source_pattern: "Kilo"
---

## NVIDIA Nemotron w Kilo Desktop: pierwsza lokalna poprawka kodu

**TLDR:** Kilo radzi zacząć lokalnego agenta od jednego zadania, które możesz sprawdzić samemu, na przykład wyszukiwania ignorującego wielkość liter. Kluczowe jest zmierzenie czasu, pamięci i nakładu na poprawki.

**Summary:** Przykładowe zadanie jest proste: wyszukiwarka w projekcie nie znajduje wyniku, bo ktoś wpisał wielką literę. Agent ma znaleźć porównanie w kodzie i naprawić je bez zmiany tekstu widocznego dla użytkownika. Wynik łatwo zweryfikować, więc to dobry pierwszy test modelu na własnym sprzęcie.

NVIDIA publikuje model Nemotron 3.5 Bolt 74B-A9B jako plik GGUF z instrukcją uruchomienia przez llama.cpp. Kilo Desktop potrafi zaimportować GGUF albo połączyć się ze zgodnym serwerem modelu. Trzeba jednak sprawdzić, czy ładowanie i wywoływanie narzędzi działa w zainstalowanych wersjach.

Pamięć trzeba zaplanować z zapasem. Mniejszy wariant celuje w 64 GB RTX Spark albo osobną kartę RTX z co najmniej 32 GB pamięci, a oznaczenie 24 GB w nazwie nie pokrywa całego środowiska uruchomieniowego. Zapisz GPU, RAM, system, wolne miejsce, nazwę pliku modelu i wersje narzędzi, żeby móc odtworzyć konfigurację.

W Kilo zarządzana ścieżka to uruchomienie lokalnego serwera modelu w ustawieniach i import GGUF. Narzędzia kodujące są domyślnie wyłączone i włącza się je tylko wtedy, gdy model obsługuje wywoływanie narzędzi. Gdy wbudowane środowisko nie załaduje modelu, można połączyć działający serwer llama.cpp przez własnego dostawcę zgodnego z OpenAI.

Samo sprawdzenie tego, że model radzi poleceniem, to za mało. W jednorazowym projekcie poproś go o przeczytanie README i uruchomienie dokumentowanych testów, a potem sprawdź, czy Kilo pokazuje wywołanie narzędzia i wynik. Odpowiedź z samym zaleceniem komendy nie dowodzi, że model ją wykona.

Do właściwej poprawki warto mieć cztery przypadki akceptacyjne poza workspace agenta: zapytanie z mieszaną wielkością liter ma znaleźć wynik, puste zapytanie ma działać jak wcześniej, brak wyników ma dawać oczekiwany pusty stan, a wyniki mają zachować oryginalną wielkość liter. W projektach wielojęzycznych zwykłe zamienianie na małe litery może ominąć zasady zależne od języka, więc agent ma najpierw opisać niejasności.

Mierzysz czas od zlecenia do przejścia testów i przeglądu, osobno czas ładowania modelu, minuty przeglądu i poprawek, szczytową pamięć i liczbę dodatkowych promptów. Cały diff trzeba obejrzeć pod kątem usuniętych testów, zmienionych zależności i osłabionych asercji.

Kilo twierdzi, że lokalna inferencja nie wysyła promptów do hostowanego dostawcy. Komendy deweloperskie i podłączone narzędzia nadal mogą robić zewnętrzne zapytania, na przykład pobierać pakiety.

**Key takeaways:**
- Zacznij od zadania, które da się samemu zweryfikować.
- Nazwa modelu z 24 GB nie oznacza, że wystarczy 24 GB pamięci.
- Sprawdź wywoływanie narzędzi, a nie tylko odpowiedzi tekstowe.
- Akceptacyjne testy trzymaj poza zasięgiem agenta.
- Lokalna inferencja nie wyłącza ruchu sieciowego narzędzi.

**Why do I care:** Podoba mi się nacisk na pomiar i brak entuzjazmu bez dowodów. Pomija jednak koszt energii i czas właściciela sprzętu. Dla zespołów z wrażliwym kodem lokalny model może być realną opcją, ale decyzję trzeba oprzeć na własnej liście zadań, nie na benchmarku.

**Link:** [NVIDIA Nemotron in Kilo Desktop: A First Local Code Fix](https://blog.kilo.ai/p/nvidia-nemotron-in-kilo-desktop-a)
