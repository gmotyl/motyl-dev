---
title: "Kilo: kto naprawdę decyduje, jakiego modelu AI używa twój zespół"
excerpt: "Historia Cursora, zakaz DeepSeek i wnioski z konferencji All Day AI: otwórz listę modeli i miej własne reguły."
publishedAt: "2026-12-04"
slug: "kilo-kto-decyduje-o-modelu-ai-w-zespole"
hashtags: "#kilo #ai #llm #agents #architecture #security #generated #pl"
source_pattern: "Kilo"
---

## Kto decyduje o modelu AI w twoim zespole

**TLDR:** Dostęp do modelu może zniknąć przez negocjacje dostawców, decyzję rządu albo zwykłe przestarzenie. Autorzy radzą otworzyć listę modeli i trzymać reguły w jednym miejscu, które kontrolujesz.

Tekst zaczyna się od historii Cursora. Sierpniowa decyzja OpenAI o odcięciu modeli po przejęciu Cursora przez SpaceX miała wejść w życie 12 listopada, dostała tymczasowe przedłużenie bez nowej daty, a 2 grudnia OpenAI ogłosiło nową umowę, która zostawia modele w Grok Build, czyli dawnym Cursorze. Przez trzy miesiące to, czego zespoły mogły używać w narzędziu, zależało od rozmów dwóch firm. Drugi przykład to październikowy nakaz amerykańskiego DHS, by agencje federalne przestały kupować produkty DeepSeek. Trzeci sposób utraty modelu nie ma ogłoszenia: po prostu przestaje pasować do pracy. Dane OpenRouter pokazują, że u połowy organizacji najczęściej używany model zmienił się w ciągu miesiąca, a w tym roku wyszło ponad 400 nowych modeli. Autor sam zaznacza, że OpenRouter sprzedaje dostęp do wielu modeli, więc ma tu interes.

Prelegenci konferencji All Day AI zgadzali się co do jednego. Jeden zatwierdzony model nie usuwa wyboru, tylko przenosi go tam, gdzie go nie widać, czyli do shadow AI. Przykład z handlu detalicznego: sieć około 160 sklepów uruchomiła otwarte modele na małym serwerze we własnym budynku, zostawiła część modeli chmurowych i dała ludziom jedno narzędzie z listą rozwijaną. Szacują, że modele otwarte obsłużą około 80 procent zadań. Kolejny krok to router, który sam wybiera, dokąd skierować żądanie. Inny prelegent opisał wspólną warstwę kontrolną, przez którą przechodzi każda aplikacja z autoryzacją, limitami i routingiem, żeby nie czekać miesiąca na akceptację bezpieczeństwa przy każdej nowej aplikacji.

To jest oczywiście tekst reklamowy Kilo, które sprzedaje dokładnie to rozwiązanie: ponad 500 modeli, reguły właścicieli organizacji, własne klucze API bez narzutu. Samą radę da się jednak oddzielić od produktu. Autorzy proponują test: weź zadanie z ulubionego agenta, uruchom je z innym dostawcą i zapisz, co się psuje, czyli prompty, uprawnienia, logi, budżety, umowę. Pomijają koszt tej elastyczności, bo każdy dodatkowy model to dodatkowa powierzchnia do testowania i zabezpieczenia.

**Key takeaways:**
- Modelu możesz stracić przez umowę, regulację albo zwykłe zestarzenie.
- Zakaz jednego modelu przesuwa wybór do shadow AI.
- Przetestuj zamianę dostawcy, zanim będziesz do niej zmuszony.

**Why do I care:** To jest tekst o zależnościach, nie o modelach. Jeśli twoja architektura zakłada konkretnego dostawcę, jesteś w sytuacji zespołów Cursora. Warstwa abstrakcji nad modelem i zestaw własnych testów jakości to dziś taka sama higiena jak przypinanie wersji bibliotek.

**Link:** [Who Really Decides Which AI Model Your Team Uses?](https://blog.kilo.ai/p/who-really-decides-which-ai-model)
