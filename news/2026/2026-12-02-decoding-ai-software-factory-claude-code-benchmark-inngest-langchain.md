---
title: "Software factory podwoiła rachunek za Claude Code i nie poprawiła wyniku"
excerpt: "Benchmark 90 prób Claude Code pokazuje, że goły setup uzyskał 95%, a pełna fabryka oprogramowania 90% przy potrójnym koszcie i czasie."
publishedAt: "2026-12-01"
slug: "decoding-ai-software-factory-claude-code-benchmark-inngest-langchain"
hashtags: "#decodingai #ai #agents #devtools #testing #productivity #generated #pl"
source_pattern: "Decoding AI"
---

## Software factory podwoiła mój rachunek za Claude Code

**TLDR:** Autor przeprowadził 90 prób Claude Code na Opus 5.5 z różnymi skillami, serwerami MCP i plikami AGENTS.md. Goły setup zdobył 95%, a pełna fabryka oprogramowania 90%, przy około trzykrotnie wyższej cenie i czasie.

**Summary:** Benchmark porównuje dwie osie: Inngest kontra LangChain jako stos do budowy trwałych agentów oraz jednorazowy workflow kontra software factory. Testowym zadaniem była implementacja od zera CodeClimb, długo działającego agenta opartego na ewaluacjach, który pracuje od 12 godzin do dwóch dni. Autor przyznaje, że w głębi chciał, żeby fabryka wygrała.

Uruchomił 30 scenariuszy po trzy próby, razem 90 prób za około 560 dolarów subskrypcji, na Apple M2 Max, przez pięć dni. Użył otwartego silnika Harbor, a każda próba wykorzystywała dwa sprzężone kontenery Dockera plus trzeci, osobny kontener weryfikujący. Dostęp agenta do GitHuba zablokowano, żeby nie mógł podejrzeć referencyjnych implementacji. Wyniki liczono tylko na testach ukrytych i prawdziwych, których agent nie widział, spośród 92 testów end-to-end.

Koszt między stosami niewiele się różnił, ale czas implementacji był 1,6 do 1,8 razy dłuższy na LangChain, poza wariantem mcp-docs. Dodanie skilli, MCP i dokumentacji nie dało mierzalnego zysku, a setup bare zwykle wypadał najlepiej. Dla LangChain pełny setup na prawdziwych testach kompletnie się załamał. Autor tłumaczy to zapchanym oknem kontekstu i zauważa, że agent w bare czytał kod pakietu w node_modules zamiast polegać na rozmytych skillach. Podobne wnioski o plikach kontekstowych w stylu AGENTS.md opisali badacze z ETH Zurich i LogicStar.ai.

Wnioski są ciekawe, ale ograniczone: jedno zadanie, jeden model, jedna implementacja, a autor ma sponsora w postaci Inngest i sam o tym pisze.

**Key takeaways:**
- Dodatkowy kontekst w postaci skilli i MCP nie poprawił wyników w tym teście.
- Agent najlepiej uczył się z kodu źródłowego w node_modules.
- Pełny setup potrafi pogorszyć wynik przez zapchany kontekst.
- Agent pracował 1,6 do 1,8 razy szybciej z Inngest niż z LangChain.

**Why do I care:** Zanim dodasz kolejne skille do repozytorium, zmierz, czy cokolwiek poprawiają. Dla bibliotek z dobrze typowanym kodem w TypeScripcie agent może radzić sobie sam.

**Link:** [A Software Factory Doubled My Claude Code Bill](https://www.decodingai.com/p/inngest-vs-langchain-coding-agents-benchmark)
