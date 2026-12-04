---
title: "Paweł Józefiak: jeden leniwy prompt wysłany do 37 konfiguracji AI, rok temu działał, dziś ma gust"
excerpt: "Test Make No Mistakes pokazuje, że modele sprzed roku kończyły zadania, ale dopiero nowe robią to z gustem, a maksymalne rozumowanie potrafi zakończyć się pustym plikiem."
publishedAt: "2026-12-04"
slug: "pawel-jozefiak-make-no-mistakes-37-konfiguracji-ai"
hashtags: "#joozio #ai #llm #agents #claude #generated #pl"
source_pattern: "PawelJozefiak"
---

## Make No Mistakes, czyli jeden prompt do 37 konfiguracji

**TLDR:** Autor wysłał ośmiosłowny prompt do 37 konfiguracji modeli i porównał 222 wyniki. Starsze modele kończyły każde zadanie, ale wyglądało to jak szablon. Najwięcej psuło maksymalne rozumowanie.

Prompt brzmiał "Recreate Windows XP. Single HTML file. Make no mistakes." i było sześć zadań. Roguelike z kartami, aplikacja to-do, strona o historii kawy, strona o procencie składanym, landing page dla producenta syntezatorów i Windows XP. Modele to Fable 5.2 i 5.1, Opus 5.5, Sonnet 5.5, Haiku 5.5, GPT-6.1 Sol i Terra, plus cztery konfiguracje sprzed roku z Opusem i Haiku 4.5. Bez promptu systemowego, bez poprawek, wprost przez API. Runner i stronę napisał agent autora, Wiz.

Pierwszy wynik zaskakuje. Modele sprzed roku skończyły wszystkie 24 buildy za pierwszym razem, a cała ta linia kosztowała 4.95 dolara. "Działa" było więc prawdą już wtedy. Różnica to gust. Opus 4.5 zrobił landing page SYNTHRA z gradientowym nagłówkiem, który widziałem tysiąc razy. Opus 5.5 na niskim rozumowaniu dał Voltę z ceną przedsprzedaży i działającą klawiaturą na stronie, w 2 minuty 6 sekund za 0.34 dolara. GPT-6.1 Sol na wysokim rozumowaniu odtworzył XP z zielonym wzgórzem i Eksploratorem za 35 centów. Przy prostych zadaniach, jak to-do, różnicy prawie nie widać.

Drugi wynik jest ważniejszy. Na maksymalnym rozumowaniu Opus 5.5, Sonnet 5.5 i Haiku 5.5 sześć razy na sześć wykorzystały cały limit 128 tysięcy tokenów na myślenie i nie napisały ani linijki HTML. Fable 5.2 nie skończył żadnego z sześciu, a Fable 5.1 skończył dwa. Razem pięć modeli Claude na max ukończyło 2 z 30 zadań. Po dodaniu budżetu tokenów wszystkie 36 powtórzeń wygenerowało plik, choć dwa z Sonneta 5.5 wywalały się przy ładowaniu. Najtańsza konfiguracja, Haiku 5.5 bez rozumowania, zrobiła wszystkie sześć zadań za 0.031 dolara łącznie.

Wniosek autora jest taki, że umiejętność przesunęła się z opisywania rzeczy na pięć sposobów do wybrania właściwego pokrętła. Ciekawe, że to wniosek z jednego eksperymentu na sześciu zadaniach i jednej ocenie człowieka. Gust jest tu subiektywny i autor nie ukrywa, że wybiera "co bym pokazał ludziom bez przepraszania".

**Key takeaways:**
- Modele sprzed roku kończyły zadania, nowe dodają charakter.
- Maksymalne rozumowanie bez budżetu tokenów potrafi dać pusty plik.
- Najtańsza konfiguracja często wystarcza do prostych zadań.

**Why do I care:** Dla każdego, kto płaci rachunki za API, to argument, żeby nie ustawiać wszędzie "max". Ustawiłbym w zespole domyślny poziom średni i budżet tokenów, a eskalację zostawił na wyjątki. Zadań z małą kreatywnością jak to-do nie ma sensu kierować do najdroższego modelu.

**Link:** [I Sent One Lazy Prompt to 37 AI Setups](https://thoughts.jock.pl/p/make-no-mistakes-one-lazy-prompt-2026)
