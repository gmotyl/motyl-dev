---
title: "Amazon Ergo i otwarte wagi: ile naprawdę kosztuje uruchomienie modelu"
excerpt: "Amazon wypuścił otwarty model Ergo o 1,1 biliona parametrów, a zespół Kilo sprawdził go w teście z warsztatem Mikołaja i policzył rachunek."
publishedAt: "2026-12-18"
slug: "amazon-ergo-otwarte-wagi-koszt-uruchomienia"
hashtags: "#kilo #ai #llm #open-source #agents #devtools #generated #pl"
source_pattern: "Kilo"
---

## Otwarte wagi i deficyt mocy obliczeniowej: co Amazon Ergo oznacza dla otwartych modeli

**TLDR:** Amazon opublikował Ergo, model mixture-of-experts z 1,1 biliona parametrów i otwartymi wagami, który można dotrenowywać i komercyjnie wdrażać. Kilo porównało go z Kimi K3.1 Pro i GLM 5.3 w jednym dużym zadaniu programistycznym i pokazało, że o wyniku decyduje nie tylko ranking z benchmarków, ale też rachunek za uruchomienie.

**Summary:** Ergo pochodzi z Amazon Frontier Model Research. To model typu mixture-of-experts, który ma 1,1 biliona parametrów łącznie i 55 miliardów aktywnych na token. Okno kontekstu to milion tokenów, a model przyjmuje wyłącznie tekst. Amazon zbudował go z myślą o inżynierii oprogramowania i pracy agentowej. Autorzy przyznają uczciwie, że to jeszcze nie jest model z czołówki. Wyniki to 74,2 punktu w DeepSWE i 46,2 w Terminal-Bench 4.0, czyli solidnie, ale bez pokonywania wszystkich zamkniętych laboratoriów.

Licencja jest otwarta, ale nie bezwarunkowa. Pozwala używać, dotrenowywać, modyfikować, dystrybuować i sprzedawać kopie. Jeśli ktoś prowadzi biznes typu model jako usługa, czyli daje osobom trzecim dostęp do inferencji lub dotrenowywania, potrzebuje osobnej umowy z Amazonem. Dotyczy to jednak tylko firm z przychodem powyżej 20 milionów dolarów w ciągu 12 miesięcy. Użycie wewnętrzne i wbudowanie Ergo we własny produkt są wyłączone z tego ograniczenia. Autorzy zwracają też uwagę, że największe otwarte modele potrafią się zamknąć z dnia na dzień. Alibaba wypuściła Qwen4-Max z zamkniętymi wagami, otworzyła tylko mniejszy Qwen4-35B-A3B, a Cognition zbudowało model na otwartych wagach i własne zachowało zamknięte.

W praktycznym teście Kilo dało Ergo, Kimi K3.1 Pro i GLM 5.3 ten sam prompt w Kilo Desktop. Zadanie polegało na zbudowaniu od zera interaktywnego, trójwymiarowego warsztatu Mikołaja, z elfami stawiającymi halę, saniami płynącymi po zamarzniętej rzece, tunelami, skarbcami na zabawki i trybem spaceru z perspektywy pierwszej osoby. Każdy model dostał osobny worktree i nie dostał żadnych dodatkowych wiadomości w trakcie. Ergo zbudował halę, bramę, przystań i skarbce, ale dach przy stu procentach nadal był samymi krokwiami, a elfy chodziły przez ściany. Kimi miał jedyny w pełni skończony dach i dwa doki z dźwigami, ale podziemia pokazał tylko jako schemat w bocznym panelu. GLM, najniżej w tabeli Amazona, zbudował najbardziej kompletne podziemia z rampą i skarbcami, choć część dachu została otwarta.

Najciekawszy jest rachunek. GLM po 46 minutach miał gotową pierwszą pełną aplikację i wydał do tego momentu 8,19 dolara. Potem przez około pięć i pół godziny debugował i testował własny wynik, bez nadzoru, przez noc, i końcowy koszt wyniósł 34,71 dolara. Autorzy przyznają, że to ich wina, bo zostawili agenta bez limitu wydatków. Kilo pozwala ustawić dzienny limit na członka organizacji oraz alerty o wydatkach. Pamiętajmy też, że to były pojedyncze przebiegi, a Ergo działał z trybem Thinking, jedynym dostępnym w Kilo, podczas gdy Kimi i GLM pracowały na poziomie Max.

Z tego wynika główna teza tekstu. Tanie wagi nie oznaczają taniego serwowania. Skwantyzowany model o 2,8 biliona parametrów kosztuje od 500 tysięcy do 4 milionów dolarów w GPU, a gdy na Kimi K3 był duży ruch, przepustowość spadła z około 30 do 13 tokenów na sekundę. Ergo jest mniejszy, ale ekonomia jest ta sama. Amazon rozdaje wagi i sprzedaje miejsce do ich uruchomienia, czyli Bedrock na własnych chipach Trainium. Jeśli modele staną się wymienne, Amazon nie musi wygrać wyścigu modeli, wystarczy mu, że będzie właścicielem ekonomii uruchamiania zwycięzcy.

**Key takeaways:**
- Ergo ma 1,1 biliona parametrów, 55 miliardów aktywnych na token i milion tokenów kontekstu, ale nie dorównuje jeszcze najlepszym zamkniętym modelom.
- Licencja wymaga osobnej umowy tylko od dużych firm oferujących model jako usługę, powyżej 20 milionów dolarów rocznego przychodu.
- W teście GLM 5.3, najsłabszy w benchmarkach, zbudował najlepsze podziemia, a Kimi K3.1 Pro najlepszy dach, więc kolejność z tabeli nie przewidziała wszystkiego.
- Nocna, nienadzorowana sesja agenta podniosła koszt jednego przebiegu z 8,19 do 34,71 dolara.

**Why do I care:** Ten tekst jest z bloga producenta narzędzia, więc wniosek o modelo-agnostycznym podejściu jest dla autorów wygodny i warto o tym pamiętać. Test na jednym przebiegu na model to anegdota, nie benchmark, i nikt nie mówi, jak oceniano jakość poza oglądaniem zrzutów ekranu. Mimo to dwie rzeczy są praktyczne. Po pierwsze, limit wydatków na agenta trzeba ustawić zanim zostawisz go na noc, bo agent bez budżetu będzie się sprawdzał w nieskończoność. Po drugie, nie wiąż architektury z jednym dostawcą modelu, bo licencje, ceny i dostępność zmieniają się szybciej niż Twój kod. Autor omija pytanie, ile z tych 34 dolarów dało realną poprawę jakości, a to jest ważniejsze niż sama cena.

**Link:** [Open weights and scarce compute: what Amazon's Ergo means for open models](https://blog.kilo.ai/p/open-weights-and-scarce-compute-what)
