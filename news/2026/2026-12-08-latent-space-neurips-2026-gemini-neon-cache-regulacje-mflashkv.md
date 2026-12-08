---
title: "NeurIPS 2026 w Sydney, ceny cache Gemini 4 Neon, regulacje i inferencja na dyskach NVMe"
excerpt: "Raport z NeurIPS 2026, ekonomika cache w Gemini 4 Neon, spór o tempo wydań i nadzór rządowy, nowe harnessy agentów i otwarte modele."
publishedAt: "2026-12-08"
slug: "latent-space-neurips-2026-gemini-neon-cache-regulacje-mflashkv"
hashtags: "#latent #ai #llm #ml #agents #caching #performance #security #open-source #generated #pl"
source_pattern: "Latent Space"
---

## NeurIPS 2026 w Sydney i prace, które polecają goście podcastu

**TLDR:** Konferencja dostała 30 709 zgłoszeń do głównej ścieżki, o 42 procent więcej niż rok wcześniej. Goście Latent Space wskazali cztery prace, a nagrodę Best Paper dostał Nemotron-Cascade.

**Summary:** Liczba zgłoszeń rośnie szybciej, niż ktokolwiek jest w stanie je przeczytać, i to zostaje po tym raporcie najmocniej w pamięci. Ponad trzydzieści tysięcy prac w jednej ścieżce oznacza, że selekcja przestaje być oceną jakości, a zaczyna przypominać loterię z filtrem. Dlatego pytanie podcastu o jedną polecaną pracę ma sens. Padły cztery tytuły, czyli Finetuning with Sampling, LeJEPA, Recursive Language Models oraz MiMo-V2.6 od Xiaomi.

Wśród nagrodzonych wyróżnia się Nemotron-Cascade, który dostał Best Paper za trenowanie uczenia ze wzmocnieniem domena po domenie, zamiast mieszania wszystkiego naraz. To praktyczny pomysł i łatwo go zrozumieć. Każdy, kto widział, jak jedna nagroda w treningu psuje drugą umiejętność, od razu rozumie, po co sekwencjonować etapy. Nagrodę Sejnowskiego i Hintona dostała z kolei praca z 2017 roku o elastycznej konsolidacji wag, czyli o tym, jak sieć ma nie zapominać starych zadań. Wraca ona w modnej formie ciągłego uczenia agentów.

Czego tu brakuje? Żadnej informacji, jak te prace sprawdzają się poza własnymi benchmarkami. Lista poleceń od gości podcastu to rekomendacje, a nie replikacje, i warto je tak traktować.

**Key takeaways:**
- Główna ścieżka NeurIPS 2026 miała 30 709 zgłoszeń, o 42 procent więcej niż rok temu.
- Nemotron-Cascade dostał Best Paper za etapowe RL, jedna domena po drugiej.
- Nagrodę Sejnowskiego i Hintona dostała praca o elastycznej konsolidacji wag z 2017 roku.

**Why do I care:** Jako konsultant mam z tego jedną praktyczną lekcję. Etapowe trenowanie i unikanie zapominania to dokładnie ten problem, który zobaczycie przy dostrajaniu małych modeli pod własny produkt. Nie musicie czytać trzydziestu tysięcy prac, ale warto przeczytać dwie lub trzy z tej listy.

**Link:** [Latent Space, Top 100 Papers of 2026 i raport z NeurIPS 2026](https://latent.space/p/ainews-top-100-papers-of-2026-and-neurips-2026-field-report/)

## Gemini 4 Neon, czyli ile naprawdę kosztuje cache

**TLDR:** Antigravity ma według doniesień 5 milionów tygodniowych użytkowników, a Replit ustawił Neon jako model domyślny. SemiAnalysis pokazał, że współczynnik trafień w cache zmienia koszt ponad dwukrotnie.

**Summary:** Replit przeszedł na Neon jako domyślny model i szacuje oszczędności na poziomie 10 do 20 procent względem Opus 5.5. To nie jest rewolucja cenowa, ale przy skali agentów kodujących procenty zamieniają się w poważne pieniądze. Antigravity ma przekraczać 5 milionów aktywnych użytkowników tygodniowo, więc adopcja nie jest tylko deklaracją.

Ciekawsza jest analiza SemiAnalysis. Podniesienie współczynnika trafień w cache z około 70 do 94 procent obniża koszt z 1129 do 445 dolarów za miliard tokenów wejściowych. Różnica jest większa niż między wieloma modelami, które ludzie porównują tygodniami. Haczyk polega na tym, że poprawka nie dotarła jeszcze do publicznego API, więc zwykły klient tych oszczędności nie zobaczy.

Autor streszczenia unika pytania, kto za tę różnicę płaci. Jeśli dostawca ma 94 procent trafień u siebie, a klient 70, to cena katalogowa przestaje mówić cokolwiek o koszcie realnym.

**Key takeaways:**
- Replit uczynił Neon modelem domyślnym i liczy na 10 do 20 procent oszczędności względem Opus 5.5.
- Wzrost trafień w cache z 70 do 94 procent obniża koszt z 1129 do 445 dolarów za miliard tokenów.
- Poprawka cache nie jest jeszcze dostępna w API.

**Why do I care:** Jeśli budujecie funkcje na LLM, mierzcie własny współczynnik trafień w cache. Stabilny, niezmienny początek promptu jest tańszy niż wybór modelu. To zmiana w architekturze promptów, którą możecie zrobić od ręki.

**Link:** [SemiAnalysis o kosztach cache](https://x.com/SemiAnalysis_/status/2129380384475349205)

## Tempo wydań, regulacje i rządowy przegląd modeli

**TLDR:** Dario Amodei wymienił pięć środków, które Anthropic poprawnie poprze, w tym obowiązkowe testy i okres oczekiwania spowalniający pętlę RSI. Według doniesień rządowy urząd opóźnił premierę GPT 6.2 Astra i Sol o około tydzień.

**Summary:** Amodei opisał pięć rozwiązań, które Anthropic gotów jest poprzeć, między innymi obowiązkowe testowanie i audyty oraz okres oczekiwania mający spowolnić rekurencyjne samoulepszanie. Jednocześnie uznał, że przeciekający projekt ustawy federalnej jest zbyt szeroki w kwestii nadrzędności nad prawem stanowym. To ciekawe, bo firma prosi o regulacje, ale chce wybierać te, które jej odpowiadają.

The Information pisze, że federalne biuro przeglądu opóźniło listopadową premierę GPT 6.2 Astra i Sol o około tydzień. To pojedyncze doniesienie, więc trzeba je traktować ostrożnie. Reddit natychmiast zaczął się spierać, czy rząd już po cichu hamuje wydania frontier. Do tego dochodzą kalifornijskie projekty ASSURE Act i Keep Human Control of AI Act oraz analiza prawna 108-stronicowego SAFE AI Act, według której mógłby on zagrozić otwartym wagom. To interpretacja jednego autora, nie ustalony fakt.

Czego brakuje? Kryterium, kiedy okres oczekiwania miałby się kończyć. Bez tego pięć środków to deklaracja intencji.

**Key takeaways:**
- Anthropic poprze obowiązkowe testy, audyty i okres oczekiwania spowalniający pętlę RSI.
- Doniesienie mówi o tygodniowym opóźnieniu GPT 6.2 Astra i Sol przez federalny przegląd.
- Analiza SAFE AI Act ostrzega przed skutkami dla otwartych wag, ale to opinia autora.

**Why do I care:** Dla architekta to kwestia ryzyka dostawcy. Jeśli daty premier modeli mogą się przesuwać z powodów regulacyjnych, nie planujcie roadmapy produktu na konkretny model, który ma wyjść za dwa tygodnie. Warto też mieć wymienialnego dostawcę.

**Link:** [Wpis Dario Amodei](https://x.com/DarioAmodei/status/2129813875638100084)

## Freehand, HyMath i NeDO, czyli agenci i nauka

**TLDR:** Harness Freehand od Microsoftu oparty na samym bashu ma bić pierwszopartyjne harnessy o 5,1 punktu przy 49 procent niższym koszcie. Obok tego Tencent i NVIDIA pokazały wyniki w matematyce i symulacji fizyki.

**Summary:** Freehand to minimalistyczny harness agenta, który daje modelowi tylko basha. Według pracy na arXiv wypada o 5,1 punktu lepiej niż harnessy dostarczane przez producentów modeli i kosztuje o 49 procent mniej. Jeśli to się utrzyma poza benchmarkiem, to mocny argument przeciwko rozbudowanym zestawom narzędzi, które każdy dostawca dokłada do swojego agenta.

Tencent opublikował HyMath, zestaw 140 otwartych problemów, z których Hy4 rozwiązał 52, a HyProver dołożył kolejne 13. Z kolei OpenAI według doniesień opublikowało sześć manuskryptów o nieskończenie wielu egzotycznych 4-sferach, ale dowód w Lean obejmuje tylko jedną sferę, a recenzja ekspertów trwa. NeDO od NVIDIA i DUT to solver fizyki z 110 tysiącami parametrów, rzekomo 100 razy szybszy od VBD. Niezależne streszczenie uważa, że "problem tkanin jest rozwiązany" to uczciwsze sformułowanie niż szersze deklaracje.

Wszystkie te liczby pochodzą od samych autorów, więc na weryfikację zewnętrzną trzeba poczekać.

**Key takeaways:**
- Freehand, harness oparty na bashu, bije pierwszopartyjne o 5,1 punktu przy 49 procent niższym koszcie.
- HyMath ma 140 problemów, a Hy4 rozwiązał 52, HyProver dołożył 13.
- Dowód w Lean od OpenAI obejmuje jedną egzotyczną sferę, nie nieskończenie wiele.

**Why do I care:** Dla mnie najważniejszy jest Freehand. Jeśli prosty harness wygrywa z rozbudowanym, to zanim zbudujecie zestaw dwudziestu narzędzi dla agenta, sprawdźcie, czy sam shell nie robi tego samego taniej.

**Link:** [Freehand, arXiv:2612.02442](https://arxiv.org/abs/2612.02442)

## MFlashKV i inferencja z dysków NVMe

**TLDR:** MiniMax otworzył MFlashKV, silnik cache KV na NVMe. SemiAnalysis zmierzył niezależnie, że przy 1152 sesjach decode zwalnia tylko o 0,8 procent.

**Summary:** Argument ekonomiczny jest prosty. Według wydania MiniMax pamięć HBM kosztuje około 220 dolarów za GB, a SSD około 1,25 dolara. Jeśli cache KV da się trzymać na dysku bez zauważalnej straty prędkości, koszt obsługi długich sesji spada o rzędy wielkości. SemiAnalysis zmierzył stall dekodowania na poziomie 0,8 procent przy 1152 sesjach, co potwierdza, że to nie jest tylko slajd marketingowy.

W tle toczy się wyścig sprzętowy. Zgłoszenie na TPUv7 ma być konkurencyjne wobec GB300 NVL72 dla modelu Kimi K3.1 Pro, a vLLM przyspieszył DeepSeek V4.1 Flash na GB300 o ponad 1,7 raza w sześć tygodni. Dwa różne rodzaje oszczędności, sprzętowe i programowe, działają tu jednocześnie.

Brakuje informacji o opóźnieniu ogona przy zimnych sesjach. Średnia 0,8 procent nic nie mówi o najgorszym przypadku.

**Key takeaways:**
- MFlashKV przenosi cache KV na NVMe, a HBM kosztuje około 220 dolarów za GB wobec 1,25 dolara za SSD.
- Niezależny pomiar to 0,8 procent stallu decode przy 1152 sesjach.
- vLLM przyspieszył DeepSeek V4.1 Flash na GB300 o ponad 1,7 raza w sześć tygodni.

**Why do I care:** Dla większości z nas to wiadomość o cenach, nie o kodzie. Długi kontekst staje się tańszy, więc funkcje, które dziś odrzucacie jako zbyt drogie, warto policzyć na nowo za kwartał.

**Link:** [MiniMax o MFlashKV](https://x.com/RyanLeeMiniMax/status/2129608621751505135)

## Nowe otwarte modele i monitoring jailbreaków od Goodfire

**TLDR:** Cohere wydało Transcribe 2.0 na licencji Apache 2.0, Reflection pokazało Beam 2 z 839 mld parametrów, a Goodfire zbiło liczbę jailbreaków z 138 do zera.

**Summary:** Cohere Transcribe 2.0 jest na Apache 2.0 i ma wariant Nano, więc można go legalnie wbudować w produkt. Beam 2 od Reflection to model MoE z 839 miliardami parametrów, z czego 39 miliardów aktywnych, trenowany na 30,7 biliona tokenów. Wokół Qwen4-35B-A3B społeczność wydała kwantyzacje GGUF, zaktualizowany moduł MTP i niecenzurowany wariant Unbound.

Najciekawszy wynik dotyczy bezpieczeństwa. Goodfire twierdzi, że monitory oparte na sondach aktywacji zmniejszyły liczbę uniwersalnych jailbreaków FAR.AI ze 138 do 0, dodając 1,2 procent obliczeń. To obiecujące, ale zero jailbreaków w jednym zestawie ataków nie znaczy zero w ogóle.

**Key takeaways:**
- Cohere Transcribe 2.0 jest na Apache 2.0 i ma wariant Nano.
- Beam 2 ma 839 mld parametrów i 39 mld aktywnych, trening na 30,7 biliona tokenów.
- Monitory sond aktywacji obniżyły jailbreaki ze 138 do 0 kosztem 1,2 procent obliczeń.

**Why do I care:** Licencja Apache 2.0 przy transkrypcji oznacza, że możecie przestać płacić za zewnętrzne API do notatek ze spotkań. A narzut 1,2 procent na monitor bezpieczeństwa to koszt, który zespół produktowy może zaakceptować bez dyskusji.

**Link:** [Goodfire o monitorach sond aktywacji](https://x.com/GoodfireAI/status/2130003890968113238)

## Nvidia pod lupą i nowe zasady eksportu do Chin

**TLDR:** Departament Sprawiedliwości mówi, że nie ma dowodów przestępstwa Nvidii ani Huanga. Reguła BIS z 19 listopada wymaga licencji na zdalną moc obliczeniową powyżej 12 mln TPP dla firm z Chin.

**Summary:** DOJ oświadczył, że nie ma dowodów na przestępstwo ze strony Nvidii czy Jensena Huanga, a CBS wskazuje na poufne zobowiązanie z 2020 roku wobec chińskiego regulatora. To dwa różne wątki i nie warto ich łączyć w jedną historię.

Ważniejsza praktycznie jest reguła BIS z 19 listopada. Zastępuje ona limity krajowe z AI Diffusion Rule. Zdalny dostęp do mocy powyżej 12 milionów TPP dla firm z siedzibą w Chinach wymaga licencji, a istniejące wdrożenia mają 90 dni na dostosowanie się. Dotyczy to więc nie tylko sprzedaży chipów, ale też wynajmu chmury.

**Key takeaways:**
- DOJ nie widzi dowodów przestępstwa Nvidii ani Huanga.
- Reguła BIS z 19 listopada wymaga licencji na zdalną moc powyżej 12 mln TPP dla firm z Chin.
- Istniejące wdrożenia mają 90 dni na zgodność.

**Why do I care:** To przede wszystkim historia regulacyjna i biznesowa. Programiści powinni ją znać, bo jeśli wasz zespół lub klient korzysta z GPU w chmurze na rzecz podmiotu powiązanego z Chinami, termin 90 dni dotyczy także was.

**Link:** [SemiAnalysis o regule BIS](https://x.com/SemiAnalysis_/status/2130030806638714975)
