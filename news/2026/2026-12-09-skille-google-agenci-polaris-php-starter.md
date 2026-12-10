---
title: "Skille od Google dla agentów i starter PHP pod AI"
excerpt: "Google uczy agentów kodujących projektować strony bez typowych wpadek, a Polaris pokazuje tani starter PHP z kontraktem dla agentów."
publishedAt: "2026-12-09"
slug: "skille-google-agenci-polaris-php-starter"
hashtags: "#dailydev #agents #google #claude-code #ux #php #architecture #generated #pl"
source_pattern: "daily.dev"
---

## Google's New Way Of Designing With AI Is Actually Insane

**TLDR:** Google opublikowało skille dla agentów kodujących, które mają ograniczyć typowe błędy w stronach generowanych przez AI. W testach autora Claude Code trafiał w szczegóły w 54 procentach przypadków bez skilla i w 94 procentach z nim.

**Summary:** Film opisuje zestaw skilli od Google, które dokładają agentowi wiedzę o nowoczesnym webie. Najgłośniejszy z nich nazywa się Modern Web Guidance. Według autora, bez niego Claude Code poprawnie robił szczegóły w nieco ponad połowie prób, a z nim w ponad dziewięćdziesięciu procentach. To duża różnica, ale pochodzi z testów samego autora i nie wiemy, jak były dobrane zadania.

Drugi element to skill do projektowania frontendu w duchu Gemini. Zakazuje on najbardziej rozpoznawalnych oznak strony zrobionej przez AI, na przykład beżu połączonego z rdzawą pomarańczą albo ciemnych tła z fioletową poświatą. Do tego dochodzi Chrome DevTools MCP, dzięki któremu agent sam mierzy czas ładowania zamiast zgadywać, oraz narzędzie extractdesign.md, które kopiuje wygląd istniejącej strony do pliku design.md.

Ciekawy jest drobny trik na końcu. Jeśli agent ignoruje zainstalowany skill, wystarczą dwie krótkie linijki w pliku z instrukcjami projektu, a w trzech testowych przebiegach agent użył skilla za każdym razem. Pokazuje to, że samo zainstalowanie skilla niczego nie gwarantuje, a agent i tak decyduje, czy go sięgnie.

**Key takeaways:**
- Skille Google podnoszą w testach autora poprawność szczegółów z 54 do 94 procent.
- Zakaz typowych palet kolorów ma odciąć wygląd rozpoznawalny jako wygenerowany.
- Dwie linijki w pliku instrukcji projektu potrafią wymusić użycie skilla.

**Why do I care:** Zakazanie beżu i fioletu to kosmetyka. Prawdziwa wartość jest w tym, że agent mierzy wydajność przez DevTools, bo to zamyka pętlę, której większości zespołów brakuje. Statystyka 54 do 94 procent to jednak jedno źródło i własny benchmark, więc traktowałbym ją jako kierunek, nie dowód. Jako architekt zapytałbym też, kto utrzymuje te skille, gdy zmieni się przeglądarka albo framework. Warto je wypróbować, ale zapisać w repo, czego od nich oczekujemy.

**Link:** [Google's New Way Of Designing With AI Is Actually Insane](https://daily.dev/posts/pcqBPAjgW)

## Polaris, starter AI dla PHP

**TLDR:** Polaris to wielokrotnego użytku baza dla aplikacji w PHP, która oszczędza powtarzania logowania, CSRF i uploadu plików. Działa na tanim hostingu współdzielonym przez FTP i ma plik AGENTS.md jako kontrakt dla agentów.

**Summary:** Autor zbudował własną bazę pod nowe projekty, żeby za każdym razem nie pisać od zera tych samych elementów. Użył Slim, Twig i PDO, bez ORM, bez budowania w Node i bez Dockera. Całość da się wdrożyć na hostingu za kilka euro miesięcznie zwykłym wgraniem plików przez FTP, co w 2026 roku brzmi prawie buntowniczo.

Najciekawszy jest plik AGENTS.md, który działa jak umowa z agentami kodującymi. Każe im najpierw pokazać plan, szanować warstwy aplikacji i uruchomić komendę composer check przed zakończeniem pracy. To prosty pomysł, ale właśnie takie granice sprawiają, że agent nie rozlewa logiki po całym projekcie.

Autor chwali się też benchmarkiem, w którym wyrenderowana strona jest serwowana do czterech razy szybciej niż w Laravelu. Zaznacza jednak, że test robił na jednej maszynie, i uczciwie dodaje, że projekt ma wersję 0.x, więc API będzie się zmieniać, a sesje działają tylko na jednym serwerze. To ostatnie ogranicza skalowanie poziome na starcie.

**Key takeaways:**
- Polaris opiera się na Slim, Twig i PDO i działa na hostingu współdzielonym.
- AGENTS.md wymusza plan, podział na warstwy i uruchomienie composer check.
- Benchmark z jednej maszyny pokazuje do czterech razy szybsze serwowanie niż Laravel, ale projekt jest w wersji 0.x.

**Why do I care:** Porównanie z Laravelem jest nieuczciwe, bo zestawia cienki szkielet z frameworkiem pełnym funkcji. Szybszy będzie prawie każdy, kto robi mniej. Autor omija pytanie, co się dzieje, gdy trzeba kolejki, cache albo drugi serwer. To, co warto zabrać dla własnych projektów, to sam kontrakt AGENTS.md, bo działa w każdym stosie, także we frontendzie. Jeśli prowadzisz małe projekty poboczne, taki starter może być sensowny. W zespole produktowym ograniczenie do jednego serwera przekreśla go od razu.

**Link:** [Polaris – AI Starter Template for PHP](https://daily.dev/posts/lwIqaxLT3)
