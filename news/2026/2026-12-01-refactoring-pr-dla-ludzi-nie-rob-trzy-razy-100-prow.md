---
title: "Refactoring: pisz PR-y dla ludzi, zasada nie rób tego trzeci raz i 100 PR-ów w tydzień"
excerpt: "Luca Rossi o PR-ach rosnących dwukrotnie, o systemowym myśleniu przy pracy z agentami i trzech lekturach tygodnia."
publishedAt: "2026-11-30"
slug: "refactoring-pr-dla-ludzi-nie-rob-trzy-razy-100-prow"
hashtags: "#refactoring #ai #agents #code-review #productivity #engineering #generated #pl"
source_pattern: "🌀 Refactoring"
---

## Pisz PR-y dla ludzi

**TLDR:** Raport DX pokazuje, że deweloperzy otwierają dużo więcej PR-ów, ale każdy jest ponad dwa razy większy i czeka dwa razy dłużej na pierwsze review. Lara Hogan radzi pisać PR-y tak, by człowiek mógł je czytać.

**Summary:** Kwartalny raport DX o wpływie AI obejmuje dane z ponad 500 organizacji inżynierskich. Dwa wskaźniki wyglądają źle: wielkość PR-a wzrosła ponad dwukrotnie, a czas oczekiwania na pierwsze review też. Luca zapowiada osobne omówienie, ale ten fragment uznał za zbyt ważny, by czekać.

Lara Hogan rozmawiała ze Staff+ inżynierami o AI i PR-y wracają jako stały punkt tarcia. Frustruje ich płytkie testowanie, brak sprawdzenia istniejących wzorców i kod, który nie ma sensu w kontekście. Zespoły, które ustaliły jasno, co znaczy gotowe dla kodu z AI, miały mniej frustracji.

Moim zdaniem to najuczciwsza rada w całym mailu: nie przerzucaj niechlujstwa AI na recenzenta. Jeśli człowiek ma to przeczytać, PR ma być krótki, opisany i czytelny.

**Key takeaways:**
- PR-y urosły ponad dwukrotnie, a czas do pierwszego review też.
- Główne problemy to płytkie testy i brak reużycia wzorców.
- Jasna definicja gotowości dla kodu z AI zmniejsza tarcie.

**Why do I care:** To dotyczy każdego zespołu z agentami w pipeline. Warto wpisać do szablonu PR-a sekcję o tym, co autor sprawdził sam, zanim poprosi kogoś o czas.

**Link:** [Human PRs, repetitions, and weekly readings!](https://refactoring.fm/p/human-prs-repetitions-and-weekly)

## Nie rób tego trzy razy

**TLDR:** Gdy inżynier działa jak menedżer agentów, większą dźwignię daje poprawa systemu niż zamykanie biletu przed nosem. Reguła: gdy robisz coś drugi raz, nie rób tego trzeciego.

**Summary:** Luca opisuje napięcie, które pojawia się przy terminach: inwestować w automatyzację, harness i pipeline, czy po prostu dowieźć zadanie znanymi narzędziami. Przed wejściem w zadanie warto zapytać, czy to problem systemowy do naprawienia raz na zawsze, czy jednorazowa prośba.

Jego praktyczna zasada brzmi: kiedy robisz coś po raz drugi, upewnij się, że nie zrobisz tego po raz trzeci. Temat wrócił na sesji społeczności o produktywności deweloperów, z której jest pełne podsumowanie.

Nie powiedział jednak, jak ocenić koszt takiej automatyzacji przy napiętym terminie. To jest właśnie moment, w którym ta reguła przegrywa z rzeczywistością.

**Key takeaways:**
- Przed zadaniem zapytaj, czy to problem systemowy.
- Drugie powtórzenie to sygnał do automatyzacji.

**Why do I care:** Dobra zasada dla techleadów, ale wymaga przyzwolenia na czas inwestycji. Bez niego zostaje piękna teoria i kolejne ręczne powtórki.

**Link:** [Human PRs, repetitions, and weekly readings!](https://refactoring.fm/p/human-prs-repetitions-and-weekly)

## Lektury tygodnia

**TLDR:** Will Larson o 100 PR-ach w tydzień, Simon Willison o trzech przełomach w modelach kodujących i James Stanier o skupieniu jako krzywej wypukłej.

**Summary:** Will Larson opisuje, jak w sześcioletniej firmie fintechowej Imprint doszedł do ponad stu zmergowanych PR-ów tygodniowo, usuwając kolejne wąskie gardła: CI/CD, nieaktualne dokumenty, śledzenie zadań, agentów w chmurze, akceptacje i weryfikację, aż skończyła się łatwa praca.

Simon Willison wskazuje trzy momenty ostatniego roku, kiedy agenty wyraźnie się poprawiły: Opus 4.5 uczynił Claude Code niezawodnym, modele klasy Fable pozwalają dać cel i narzędzia i zostawić je same, a ostatnie modele dobrze radzą sobie z 3D i robieniem zabawnych gier.

James Stanier pożycza ideę od Nicka Sleepa, który zarobił 921% w trzynaście lat, trzymając kilka akcji i prawie nic nie robiąc. Zyski ze skupienia rosną im dłużej zostajesz przy problemie, więc zespoły stale zmieniające priorytety nigdy nie dochodzą do stromej części krzywej.

**Key takeaways:**
- Sto PR-ów tygodniowo wymaga usuwania wąskich gardeł po kolei.
- Trzy skoki jakości agentów w dwanaście miesięcy.
- Skupienie daje przyspieszające zwroty.

**Why do I care:** Tekst Larsona czytam jako listę kontrolną wąskich gardeł dla własnego zespołu. Krzywa skupienia to z kolei dobry argument przeciwko zmianie priorytetów co sprint.

**Link:** [Human PRs, repetitions, and weekly readings!](https://refactoring.fm/p/human-prs-repetitions-and-weekly)
