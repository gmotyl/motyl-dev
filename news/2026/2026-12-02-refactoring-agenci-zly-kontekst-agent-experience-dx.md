---
title: "Wciąż nie dajemy agentom dobrego kontekstu: Agent Experience od DX"
excerpt: "Refactoring i DX pokazują, że wydatki na AI na programistę wzrosły 20 razy, a zysk produktywności jest skromny. Winny jest zły kontekst."
publishedAt: "2026-12-01"
slug: "refactoring-agenci-zly-kontekst-agent-experience-dx"
hashtags: "#refactoring #ai #agents #productivity #dx #engineering #generated #pl"
source_pattern: "Refactoring"
---

## Wciąż nie dajemy agentom dobrego kontekstu

**TLDR:** Raport DX za trzeci kwartał pokazuje, że wydatki na AI na programistę wzrosły 20 razy w rok, a przepustowość PR-ów o 75%, ale ogólne zyski są skromne. Autor uważa, że wąskim gardłem jest jakość kontekstu.

**Summary:** Tekst powstał z Justinem Reockiem i zespołem DX. Dane z trzeciego kwartału idą w tym samym kierunku co poprzednie: wydatki rosną szybciej niż zwrot. W organizacjach o wysokiej adopcji PR-y czekają na review ponad dwa razy dłużej, łatwość dostarczania wzrosła tylko o 3%, a udział czasu na nowe funkcje o 2 punkty, z 57% do 59%. Autor przyznaje, że stały udział czasu nie oznacza stałej innowacyjności, ale wskazuje, że coś poza możliwościami modeli hamuje agentów.

Jego hipoteza, zgodna z zakładem DX, to kontekst. Gdy agent się gubi w jego projekcie Tolaria, zwykle zawinił kiepski ticket, z niejasnymi kryteriami sukcesu. DX wprowadza więc Agent Experience (AX), miarę jakości kontekstu, z jakim pracują agenty, na wzór od lat mierzonego devexu.

W pierwszym eksperymencie to samo zadanie analizy danych uruchomiono dwanaście razy: raz z czystym kontekstem i jedenaście razy z celowo wprowadzonymi błędami kontekstu. Po ludzkich korektach wszystkie dały poprawny wynik, ale zepsute konteksty zużyły średnio dwa razy więcej tokenów, 900 tysięcy wobec 470 tysięcy. Autor przyznaje, że to korelacja, a nie dowód przyczynowości.

Mail urywa się na wstępie do miary CAFE(S) i AX. Pozostałe sekcje, o działaniu agentów na briefie i poprawianiu dokumentacji zamiast promptu, są dostępne tylko w pełnej wersji.

**Key takeaways:**
- Wydatki na AI na programistę wzrosły 20-krotnie, a łatwość dostarczania tylko o 3%.
- Zły kontekst działa jak podatek: wynik poprawny, ale koszt podwójny.
- AX ma mierzyć jakość kontekstu agentów tak, jak devex mierzy pracę ludzi.

**Why do I care:** To argument, żeby inwestować w tickety, dokumentację i opisy kryteriów akceptacji zanim kupimy kolejne narzędzie. Oceniałbym jednak ostrożnie dane DX, bo firma sprzedaje właśnie tę miarę.

**Link:** [We are (still) not giving agents good context](https://refactoring.fm/p/we-are-still-not-giving-agents-good)
