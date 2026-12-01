---
title: "Oskar Dudycz: jeden trik do debugowania testów e2e z LLM, czyli OpenTelemetry i Grafana LGTM"
excerpt: "Trasy z OpenTelemetry otwierają czarną skrzynkę testów integracyjnych, a LLM potrafi z nich wyciągnąć przyczynę niestabilnych testów."
publishedAt: "2026-11-30"
slug: "oskar-dudycz-troubleshooting-e2e-llm-opentelemetry"
hashtags: "#oskardudycz #testing #observability #opentelemetry #llm #architecture #generated #pl"
source_pattern: "OskarDudycz"
---

## Jeden trik do rozwiązywania problemów z testami e2e i LLM

**TLDR:** Zainstrumentuj kod przez OpenTelemetry, uruchom obraz Grafana LGTM i poproś narzędzie LLM o analizę śladów z testów. Oskar mówi, że znacznie mniej kręci się w kółko i dopisuje logi.

**Summary:** Oskar rzadko daje magiczne rady, szczególnie o LLM, ale tym razem robi wyjątek. Przy testach integracyjnych, niestabilnych testach, sprawdzaniu wydajności albo czymś bardziej złożonym proponuje trzy kroki. Najpierw upewnij się, że kod jest zainstrumentowany przez OpenTelemetry, a jeśli nie, włącz chociaż automatyczną instrumentację i eksport. Potem poproś narzędzie LLM, by użyło obrazu Dockera Grafana LGTM i pobrało ślady z uruchomień testów. Na koniec zadawaj pytania: pokaż najwolniejsze fragmenty, zbadaj, czemu test jest niestabilny, uruchamiaj testy aż do porażki.

Sposób wypróbował na przebudowie własnego narzędzia BDD o nazwie Ogooreck, żeby zdiagnozować jego zachowanie, i wynik go zaskoczył. Potem zrobił to samo w zwykłych projektach i też pomogło, z dużo mniejszą liczbą kręcenia się w kółko i logowania na konsolę.

Jego teza: testy outside-in z kontekstem zachowania jako czarną skrzynką, której ślady ją otwierają, to mocne połączenie. Takie było już wcześniej, ale z LLM daje jeszcze więcej możliwości. Szczegóły obiecuje w tekście za tydzień, na razie podaje trzy lektury: o tym, że projektowanie sterowane zachowaniem to coś więcej niż testy, o przewidywalnej obserwowalności systemu oraz repozytorium Ogooreck.

Brakuje tu liczb. Nie wiemy, o ile skróciło się debugowanie ani na jakich projektach, więc to na razie anegdota autora, choć wiarygodna.

**Key takeaways:**
- Instrumentacja OpenTelemetry to warunek konieczny.
- Obraz Grafana LGTM zbiera ślady z uruchomień testów lokalnie.
- LLM dobrze radzi sobie z pytaniami o najwolniejsze miejsca i niestabilność.
- Brak pomiarów, tylko doświadczenie autora.

**Why do I care:** Dla frontendowca to też użyteczne: ślady z testów Playwright połączone z backendem pokazują, gdzie naprawdę ginie czas. Zainwestowałbym w instrumentację, bo przydaje się nie tylko agentowi, ale też ludziom przy debugowaniu.

**Link:** [One trick for troubleshooting with e2e tests and LLMs](https://www.architecture-weekly.com/)
