---
title: "daily.dev: Skills over MCP w SMTPfast i CodeAF na szczycie Harness Leaderboard"
excerpt: "Dwa teksty z daily.dev: serwowanie umiejętności agentów przez MCP zamiast plików na dysku oraz CodeAF jako lider rankingu harnessów kodujących."
publishedAt: "2026-11-30"
slug: "daily-dev-skills-over-mcp-harness-leaderboard-codeaf"
hashtags: "#dailydev #agents #ai #llm #devtools #open-source #generated #pl"
source_pattern: "daily.dev"
---

## Skills over MCP: umiejętności agentów serwowane na żywo

**TLDR:** SMTPfast udostępnia cztery umiejętności do obsługi poczty przez swój serwer MCP, więc agent dostaje wersję wdrożoną, a nie nieaktualną kopię z dysku. Wsparcie jest na razie w becie.

**Summary:** Pomysł jest prosty. Zamiast kopiować pliki z umiejętnościami do każdego projektu, serwer MCP wystawia je na żądanie. SMTPfast ma cztery takie umiejętności: konfigurację domeny nadawczej, wysyłkę maili transakcyjnych, bezpieczne rozsyłanie kampanii i debugowanie dostarczalności.

Całość opiera się na oficjalnym rozszerzeniu Skills over MCP, czyli SEP-2640. Każdy plik ma w manifeście skrót SHA-256, który klient sprawdza przed użyciem. Claude Code obsługuje to od wersji 2.1.331 w becie, ale nie w trybie nieinteraktywnym, w GitHub Actions ani w Agent SDK.

Sam autor przyznaje, że pliki na dysku nadal mają sens w przebiegach bez interfejsu i przy zadaniach, w których agent pisze kod. To uczciwe zastrzeżenie, bo właśnie te scenariusze są dziś najczęstsze w CI.

**Key takeaways:**
- Agent dostaje wersję umiejętności, która jest aktualnie wdrożona.
- Integralność plików pilnuje manifest ze skrótami SHA-256.
- Wsparcie jest w becie i nie obejmuje trybów headless.

**Why do I care:** Dryf między kopią umiejętności w repozytorium a tym, co naprawdę działa w usłudze, to realny problem w zespołach. Autor nie mówi jednak, co się dzieje, gdy serwer padnie albo zmieni umiejętność w trakcie sesji. Dopóki tryby headless są poza zasięgiem, traktowałbym to jako ciekawy eksperyment, nie standard.

**Link:** [Skills Over MCP: Serving Agent Skills Live Instead of as Files on Disk](https://daily.dev/posts/IENjp9jHy)

## CodeAF na pierwszym miejscu Harness Leaderboard

**TLDR:** CodeAF zajmuje pierwsze miejsce na 15 w rankingu harnessów Hugging Face z wynikiem 80,0 procent. Lider tablicy, Grok Build, ma 72,0 procent. Wiersze CodeAF pochodzą z własnych uruchomień AgentField.

**Summary:** Ranking porównuje harnessy agentów kodujących na tym samym otwartym modelu. Model, wagi i poziom rozumowania są ustalone, a każdy harness biegnie trzy razy na Terminal-Bench 2.1 i DeepSWE. Wszystkie trajektorie są publiczne, a tablica raportuje remisy zamiast ścisłej kolejności, bo ponowny przebieg potrafi przestawić część zadań.

CodeAF osiągnął 82,0 procent na Terminal-Bench 2.1 i rozwiązał 88 z 113 zadań DeepSWE, na modelu DeepSeek-V4.1-Flash z wysokim wysiłkiem. W Terminal-Bench 72,4 procent zadań zostało rozwiązanych we wszystkich trzech próbach.

Jest tu haczyk, który autor sam zaznacza: wiersze CodeAF to własne przebiegi twórców, a pozostałe wiersze to opublikowane wyniki tablicy. Porównanie nie jest więc w pełni symetryczne.

**Key takeaways:**
- CodeAF ma 80,0 procent przy 72,0 procentach lidera tablicy.
- Ranking stały model i trzy przebiegi ogranicza szum, ale go nie usuwa.
- Wyniki CodeAF pochodzą z uruchomień jego twórców.

**Why do I care:** Wybór harnessu to dziś decyzja architektoniczna, bo wpływa na koszt i niezawodność całego workflow. Różnica 8 punktów procentowych robi wrażenie, ale dopóki wynik nie zostanie powtórzony przez kogoś trzeciego, patrzyłbym na niego jak na materiał marketingowy z danymi.

**Link:** [Harness Leaderboard, with CodeAF added (2026)](https://daily.dev/posts/lDPJ8C2kc)
