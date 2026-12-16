---
title: "Z Claude Desktop do Kilo Desktop, czyli gdzie co się podziało"
excerpt: "Kilo publikuje mapę przejścia z Claude Desktop, od sesji i trybów uprawnień po skille i serwery MCP."
publishedAt: "2026-12-15"
slug: "z-claude-desktop-do-kilo-desktop-mapa-przejscia"
hashtags: "#kilo #ai #agents #devtools #dx #generated #pl"
source_pattern: "Kilo"
---

## Z Claude Desktop do Kilo Desktop, czyli gdzie co się podziało

**TLDR:** Kilo opublikowało przewodnik dla ludzi, którzy przesiadają się z Claude Desktop. Pokazuje, gdzie trafiły sesje, tryby uprawnień, skille i serwery MCP, oraz co Kilo dokłada od siebie. Dużo w tym praktycznej mapy, ale to nadal tekst sprzedażowy producenta.

**Summary:** Autorzy zaczynają od uspokojenia. Claude nie znika, bo Opus, Sonnet i Haiku nadal siedzą w wyborze modeli. Jeśli firma ma organizację w API Anthropic, rachunek za Claude'a może iść prosto na jej konto. Kilo dokłada do tego ponad pięćset modeli w jednej liście, routery Auto, które same wybierają model w czterech wariantach od darmowego po najmocniejszy, własne klucze API i lokalny serwer modeli. Do tego dochodzą przestrzenie robocze obejmujące kilka repozytoriów naraz, wbudowane notebooki z condą i kod aplikacji dostępny publicznie na GitHubie.

Potem idzie tłumaczenie pojęć jeden do jednego. Folder projektu staje się przestrzenią roboczą, lista sesji paskiem bocznym z żywym statusem, a plan mode osobnym agentem Plan. CLAUDE.md Kilo nadal czyta, ale docelowo warto zmienić nazwę na AGENTS.md, bo ten format rozumie więcej narzędzi. Skille mają ten sam format SKILL.md, więc wystarczy skopiować katalog do folderu Kilo. Konfigurację MCP trzeba lekko przerobić. Klucz mcpServers zamienia się w mcp, każdy serwer dostaje typ lokalny albo zdalny, komenda i argumenty łączą się w jedną tablicę, a sekrety zamiast wpisanych tokenów czytane są ze zmiennych środowiskowych.

Trzy rzeczy działają inaczej. Uprawnienia rozbito na dwie kontrolki, czyli wybór agenta (Code, Plan, Ask, Debug) i osobny tryb zatwierdzania, który decyduje, jak często Kilo pyta o zgodę. Można też dodać własnych agentów, na przykład recenzenta, który nie może edytować kodu. Plan trafia do osobnego panelu obok czatu, a po zatwierdzeniu przejmuje go agent Code. Wreszcie modele mają znaczek kosztu, a stopka sesji liczy tokeny i pieniądze na bieżąco.

Zwróciłbym uwagę na to, czego tu nie ma. Przewodnik nie mówi nic o tym, co się dzieje z historią istniejących sesji, ani czy zachowanie agenta przy tym samym modelu będzie takie samo, bo prompty systemowe są inne. Nie ma słowa o kosztach ukrytych w routerach Auto, gdzie nie wiesz, który model naprawdę odpowiedział. Ciekawe jest też stwierdzenie, że konfiguracja projektu ignoruje odwołania do zmiennych środowiskowych. To sensowna ochrona przed repozytorium, które chciałoby podejrzeć twoje sekrety, ale oznacza, że współdzielona konfiguracja zespołu nie zadziała bez ręcznego kroku.

**Key takeaways:**
- Claude pozostaje dostępny w Kilo, a CLAUDE.md i skille działają bez przeróbek lub z prostym kopiowaniem.
- Konfiguracja MCP wymaga trzech zmian, a tokeny należy brać ze zmiennych środowiskowych.
- Uprawnienia dzielą się na wybór agenta i tryb zatwierdzania, a plany mają własny panel.

**Why do I care:** Jako architekt widzę tu ciekawszą rzecz niż samo narzędzie. AGENTS.md i SKILL.md stają się wspólnym formatem, więc instrukcje dla agentów przestają być przywiązane do jednego dostawcy. Jeśli twój zespół trzyma reguły w repozytorium, przesiadka kosztuje godzinę, a nie tydzień. To jednak materiał promocyjny, więc przed przeniesieniem zespołu sprawdziłbym na własnym repo, jak Kilo radzi sobie z realnym zadaniem i ile naprawdę kosztuje.

**Link:** [Coming From Claude Desktop? Here's Where Everything Is in Kilo Desktop](https://blog.kilo.ai/p/coming-from-claude-desktop-heres)
