---
title: "Solar Mini 4.5 za darmo w Kilo do 21 grudnia"
excerpt: "Model Upstage z 34 mld parametrów i 3 mld aktywnych, oknem 512K tokenów i bardzo niską ceną, darmowy w Kilo przez tydzień."
publishedAt: "2026-12-15"
slug: "kilo-solar-mini-4-5-darmowy"
hashtags: "#kilo #ai #llm #agents #devtools #generated #pl"
source_pattern: "Kilo"
---

## Solar Mini 4.5 jest darmowy w Kilo przez ograniczony czas

**TLDR:** Upstage wypuściło Solar Mini 4.5, model Mixture-of-Experts z 34 mld parametrów, z których 3 mld jest aktywnych na token. W Kilo jest darmowy od 14 do 21 grudnia, potem kosztuje 0,10 dolara za milion tokenów wejściowych.

**Summary:** To komunikat produktowy Kilo, więc czytajmy go jako reklamę. Fakty są następujące. Model ma okno kontekstu 512 tysięcy tokenów i do 128 tysięcy tokenów wyjścia, natywne wywoływanie narzędzi i konfigurowalne rozumowanie. Jest dystrybuowany jako własnościowe API, nie jako otwarte wagi, więc nie uruchomisz go lokalnie obok modelu GGUF.

Po zakończeniu darmowego tygodnia cena to 0,10 dolara za milion tokenów wejściowych, 0,40 za wyjściowych i 0,01 za wejściowe z cache, bez marży Kilo. Autorzy proponują układ, w którym duży model projektuje architekturę, a Solar Mini obsługuje równoległe sesje w osobnych drzewach roboczych gita: fragmenty funkcji, poprawki i testy jednostkowe. Podobnie z roją agentów, gdzie robotnicy mogą korzystać z taniego modelu.

Model wybiera się w selektorze, z dostawcą Kilo Gateway i wariantem darmowym, w Kilo Desktop, VS Code, JetBrains i CLI.

**Key takeaways:**
- 34 mld parametrów, 3 mld aktywnych, okno 512K, wyjście do 128K.
- Darmowy od 14 do 21 grudnia, potem 0,10 / 0,40 dolara za milion tokenów.
- Tylko API, bez otwartych wag.
- Sugerowany podział: frontier planuje, Solar Mini wykonuje równolegle.

**Why do I care:** Tani model do pracy równoległej ma sens, bo koszty tokenów w rojach agentów rosną szybko. Ale to tekst sprzedażowy bez jednego wyniku testu na prawdziwym kodzie. Nie ma porównania jakości z innymi małymi modelami ani informacji, jak model radzi sobie z naprawianiem własnych błędów w długich pętlach. Przetestuj go przez ten darmowy tydzień na własnym repozytorium, zanim zbudujesz na nim workflow.

**Link:** [Solar Mini 4.5 Is Free in Kilo for a Limited Time](https://blog.kilo.ai/p/solar-mini-45-is-free-in-kilo-for)
