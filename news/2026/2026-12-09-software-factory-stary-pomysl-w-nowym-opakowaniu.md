---
title: "Software factory, czyli stary pomysł w nowym opakowaniu"
excerpt: "Gergely Orosz sprawdza, skąd wzięło się hasło software factory, dlaczego kolejne fabryki oprogramowania upadały od lat 70. i czy agenci AI naprawdę coś tu zmieniają."
publishedAt: "2026-12-08"
slug: "software-factory-stary-pomysl-w-nowym-opakowaniu"
hashtags: "#pragmaticengineer #ai #agents #architecture #engineering #cicd #generated #pl"
source_pattern: "Pragmatic Engineer"
---

## Czym właściwie jest "software factory"?

**TLDR:** Hasło "software factory" w 2026 roku jest wszędzie, ale sam pomysł ma ponad pół wieku i do tej pory kończył się porażkami. Autor przegląda historię od Hitachi i SDC po dzisiejsze systemy agentowe w OpenAI, Ramp czy Stripe i pyta, czy to nowa jakość, czy po prostu lepsze narzędzia pod nową nazwą.

**Summary:** Autor zaczyna od tego, że pierwsze użycie terminu pochodzi z 1968 roku. Bob Bemer, pracując w General Electric, opisał fabrykę oprogramowania jako środowisko sterowane przez komputer, z miarami produktywności i jakości oraz z danymi do szacowania kosztów. Kilka miesięcy później Douglas McIlroy zaproponował na konferencji NATO produkcję gotowych modułów, które klienci mogliby składać jak klocki. Pomysł zderzył się z brakiem warstw abstrakcji i z tym, że kod pisano wtedy pod konkretne maszyny.

Pierwsze prawdziwe fabryki powstały w połowie lat 70. Hitachi poszło w standaryzację sposobu projektowania programów i szkolenie programistów oraz menedżerów. Efekt był zaskakujący. Odsetek projektów z opóźnieniem spadł z 74 procent w 1970 roku do 7 procent w 1974, prawie bez automatyzacji. Kiedy firma zaczęła inwestować w narzędzia, wskaźnik wrócił do poziomu 13 do 19 procent. Amerykańskie SDC zbudowało własną fabrykę dla około dwustu programistów w Santa Monica. Dziewięć z dziesięciu projektów skończyło się w terminie, ale dziesiąty, system dla policji z Los Angeles, ją rozbił. Zespół nie znał dziedziny, wymagania rosły, sama analiza trwała dwa lata, a sprzęt fabryki zdążył się zestarzeć. SDC wróciło do dedykowanych zespołów projektowych. Cusumano podsumował to tak, że każda firma wprowadzająca fabryczne metody trafiała na problemy, od IBM po Toshibę.

Potem terminu prawie nikt nie używał. Raport amerykańskiego Departamentu Obrony z 2018 roku nazwał "software factory" zwykły zestaw dobrych praktyk, czyli testy automatyczne, CI/CD i testy fuzzingowe. Autor przyznaje, że nikt wtedy w branży tak tego nie nazywał. Do mody wróciło dopiero, gdy modele AI zaczęły dobrze pisać kod, a programiści zaczęli uruchamiać wielu agentów naraz i poczuli się ich menedżerami. Naturalnym krokiem było pytanie, czy agenci mogą weryfikować swoją pracę, gdy człowiek śpi. Stąd pętle Ralpha Geoffreya Huntleya, czyli w najczystszej formie bashowa pętla karmiąca agenta tym samym promptem, a potem krótkotrwała moda na "loop engineering". Moda przeszła, bo Claude Code i Codex wchłonęły tę funkcję i ukryły ją za jednym poleceniem.

Od połowy 2026 firmy takie jak OpenAI, Ramp, Uber, Stripe i Monzo pokazują własne fabryki. Wchodzą w to chmurowe środowiska dla agentów kodujących, automatyczne code review, testy z nagrywanymi filmami z poprawek interfejsu, agentowe wdrożenia i feature flagi, monitoring logów produkcyjnych oraz pomoc w dyżurach. Autor ocenia to trzeźwo. Widzi lepsze narzędzia, które generują dużo więcej kodu, więc recenzji ręcznej będzie za dużo i wraca zainteresowanie weryfikacją formalną. Dex Horthy opowiada, że jego "ciemna fabryka" działała kilka miesięcy, aż baza kodu stała się tak złożona, że nikt nie umiał naprawiać błędów, więc ją wyrzucił. Jego rada to ciemne pętle w małej skali, na przykład agent recenzent odsyłający uwagi do agenta budującego, ale z ludźmi w całym procesie. Dostawcy, jak Factory czy Warp, już sprzedają konfigurowalne fabryki, a Lauren Tan z zespołu Grok Bot twierdzi, że 10 tysięcy PR miesięcznie to zasługa rygoru inżynierskiego, analizy statycznej i metod formalnych, a samo hasło należy wycofać.

Czego tu brakuje? Artykuł świetnie pokazuje historię, ale prawie nie mówi o kosztach. Nikt nie liczy, ile tokenów i ile uwagi człowieka pochłania weryfikowanie tego, co fabryka wypluwa. Teza, że to tylko lepsze narzędzia, jest rozsądna, ale autor sam zauważa, że to nie wystarcza, bo skala generowania kodu zmienia charakter problemu. Opis SDC powinien niepokoić każdego, kto dziś buduje fabrykę, bo jej słabym punktem były wymagania spoza standardowego przepływu, a nie sam kod.

**Key takeaways:**
- Pomysł fabryki oprogramowania wraca od 1968 roku i wcześniejsze wcielenia upadały na zmiennych wymaganiach oraz braku wiedzy domenowej.
- Hitachi poprawiło terminowość głównie szkoleniem ludzi i standaryzacją, a nie automatyzacją.
- Dzisiejsze fabryki agentowe to w praktyce lepsze narzędzia wokół kodowania, CI/CD i monitoringu.
- Pełna ciemna fabryka bez człowieka kończy się kodem, którego nikt nie rozumie. Lepiej budować pojedyncze ciemne pętle.
- Przy rosnącej ilości kodu od agentów rośnie znaczenie weryfikacji, także formalnej.

**Why do I care:** Jako architekt widzę tu przede wszystkim ostrzeżenie przed kupowaniem etykiety. Zanim ktoś w firmie zacznie zamawiać "fabrykę", warto zapytać, co z wymaganiami spoza typowego przypadku, bo właśnie na tym wywróciło się SDC. Praktycznie oznacza to inwestycję w testy, analizę statyczną i szybki feedback, czyli rzeczy, które i tak powinniśmy mieć, a dopiero potem dokładanie agentów. Dla zespołów frontendowych największy problem to nadmiar kodu do przeglądu, więc zacznijmy od tego, jak będziemy weryfikować wynik, a nie jak go produkować.

**Link:** [What's a "software factory" anyway?](https://newsletter.pragmaticengineer.com/p/what-is-a-software-factory)
