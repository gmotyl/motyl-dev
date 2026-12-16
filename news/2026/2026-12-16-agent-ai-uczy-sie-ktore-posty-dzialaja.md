---
title: "Agent AI, który uczy się, które z Twoich postów działają"
excerpt: "Poradnik budowy analityka postów w Claude Project, który ocenia każdy wpis względem Twojej własnej normy i podpowiada pomysły na kolejne."
publishedAt: "2026-12-15"
slug: "agent-ai-uczy-sie-ktore-posty-dzialaja"
hashtags: "#theaibreak #ai #agents #claude #productivity #prompt-engineering #generated #pl"
source_pattern: "The AI Break"
---

## Tutorial: zbuduj agenta AI, który uczy się, które z Twoich postów działają

**TLDR:** Autorzy pokazują, jak w Claude Project zbudować analityka postów. Czyta on na żywo Twoje wpisy i statystyki w Chrome, ocenia każdy post względem Twojej własnej mediany i co wieczór podsuwa trzy pomysły na jutro. Pomysł jest rozsądny, ale cała jego wartość zależy od tego, czy masz wystarczająco dużo postów.

**Summary:** Punkt wyjścia jest znajomy każdemu, kto publikuje regularnie. Wrzucasz posty co tydzień i nie umiesz powiedzieć, czemu jeden wystrzelił, a drugi przepadł. Autorzy proponują więc agenta zamkniętego w Claude Project. Do instrukcji projektu wklejasz trzy pliki, dodajesz cztery zaplanowane zadania i gotowe. Agent korzysta z rozszerzenia Claude in Chrome, otwiera Twoje własne strony z postami i analityką, a więc nie ma żadnego eksportu danych ani pliku do aktualizowania. W południe widzi dzisiejszy post takim, jaki jest w tej chwili.

Najciekawsze jest tu podejście do oceny. Agent nie porównuje Cię z nikim innym. Bierze główną liczbę, którą sam wybierasz, na przykład komentarze albo wyświetlenia, i dzieli ją przez Twoją normę. Normą jest mediana ostatnich trzydziestu postów na danej platformie, takich, które mają co najmniej trzy dni. Mediana jest tu ważna, bo jeden viralowy wpis nie zawyży poprzeczki i nie sprawi, że wszystkie normalne posty będą wyglądać na porażki. Wynik 2,0x oznacza dwa razy więcej niż zwykle. Posty dzielą się na trzy stosy. Powyżej półtora raza normy to wygrana, poniżej połowy to słabizna, reszta to zwykły poziom. Młodsze posty dostają status "jeszcze rośnie".

Do tego dochodzi tagowanie. Każdy post agent opisuje według haka, czyli pierwszej linijki, formatu i tematu, a także dnia i godziny. Wzorzec liczy się dopiero wtedy, gdy stoją za nim co najmniej trzy posty. Przy mniejszej liczbie agent ma napisać, że to może być przypadek. Wieczorny raport z przykładu, wymyślonego założyciela małego biura księgowego na LinkedInie, pokazuje to dobrze. Historie o podjętej decyzji biły normę cztery razy na cztery, a posty z linkiem lądowały poniżej normy pięć razy na pięć. Z tego agent wyciąga trzy pomysły na jutro, każdy z gotową pierwszą linijką, formatem, tematem, godziną i uzasadnieniem.

Jest też sensowny rozdział uprawnień. Agent tylko czyta. Nie lajkuje, nie komentuje, nie pisze i nie zmienia żadnych ustawień. Treść stron i komentarzy traktuje jak informację, a nie polecenie, więc jeśli ktoś w komentarzu spróbuje nim sterować, agent ma to zgłosić jako podejrzane. Przy agencie z dostępem do zalogowanej przeglądarki to nie jest detal, tylko warunek, żeby w ogóle go uruchomić.

Teraz o tym, czego w tekście brakuje. Po pierwsze, korelacja nie jest przyczyną. Cztery udane historie o decyzjach mogły wyjść dobrze, bo były o czymś, co akurat interesowało Twoich obserwujących w tym miesiącu, a nie dlatego, że miały taki hak. Próg trzech postów to bardzo niski próg. Po drugie, algorytm platformy sam decyduje o zasięgu, a agent go nie widzi. Jeśli LinkedIn obniży zasięg linków, agent nauczy Cię nie publikować linków, i być może będzie miał rację, ale nie dowie się dlaczego. Po trzecie, optymalizacja pod własną medianę zamyka w pętli. Nowe formaty z definicji wypadają słabo, bo nie masz dla nich historii. Autorzy nie mówią też, ile kosztuje taki codzienny przebieg w limitach Claude.

**Key takeaways:**
- Ocena względem własnej mediany z ostatnich trzydziestu postów jest odporna na pojedyncze viralowe wpisy.
- Agent tagował każdy post według haka, formatu, tematu i godziny, a wzorzec uznaje dopiero od trzech postów.
- Agent ma uprawnienia tylko do odczytu, a treść stron traktuje jako dane, nie polecenia.
- Wnioski opierają się na korelacji i małych próbkach, więc traktuj je jako hipotezy do sprawdzenia.

**Why do I care:** To jest przede wszystkim historia o treściach i marce osobistej, ale architektonicznie jest w niej coś, co przydaje się każdemu, kto buduje agentów. Prosty, jawny kontrakt w instrukcji, czyli co wolno czytać, co jest zakazane i jak liczyć wynik, robi więcej niż sprytny model. Dla mnie to wzorzec na agenta, który działa w zalogowanej przeglądarce bez ryzyka, że coś kliknie. Ale nie wierzyłbym ślepo liczbom z kilkunastu postów. Użyj tego do generowania hipotez, a potem je testuj.

**Link:** [Tutorial: Build an AI Agent That Learns Which of Your Posts Work](https://theaibreak.substack.com/p/tutorial-build-an-ai-agent-that-learns)
