---
title: "AINews: Amazon Ergo, otwarty model 1,1T, i ataki Anthropic na kryptografię kratową"
excerpt: "AINews z 1 grudnia: Amazon wypuszcza otwarty model Ergo z 1,1 biliona parametrów, a Anthropic publikuje prace o kryptografii kratowej bez praktycznego zagrożenia."
publishedAt: "2026-12-02"
slug: "ainews-amazon-ergo-anthropic-kryptografia-kratowa"
hashtags: "#latentspace #ai #llm #security #agents #generated #pl"
source_pattern: "Latent Space"
---

## Amazon Ergo: otwarty model 1,1T na Trainium3

**TLDR:** Czwartego dnia re:Invent Amazon wypuścił Ergo, model z 1,1 biliona parametrów, 55 miliardami aktywnymi na token i kontekstem do miliona tokenów. Artificial Analysis dało mu 38 punktów, najwięcej wśród amerykańskich modeli otwartych.

**Summary:** Ergo wyprzedza Inkling 2 Small o siedem punktów w Intelligence Index i ustępuje tylko Kimi K3.1 Pro, obecnemu liderowi modeli otwartych. Na poziomie ogólnym dorównuje GPT-6.1 Terra przy średnim rozumowaniu, ale zużywa około 139 tysięcy tokenów wyjściowych na zadanie, wobec około 11 tysięcy u Terry. To duża różnica kosztowa, którą trzeba mieć na uwadze, patrząc na niską cenę za token.

AWS podaje ponad 400 tokenów na sekundę na Trainium3 i ceny 1 dolara za milion tokenów wejściowych oraz 3 dolary za wyjściowe na Bedrock. Ograniczona wersja Turbo ma osiągać 2200 tokenów na sekundę na nowym chipie Trainium3SR z pamięcią SRAM, który może, ale nie musi, pochodzić od Cerebras. Licencja wymaga osobnej umowy dla usług modelowych, których operator przekracza 20 milionów dolarów rocznego przychodu.

**Key takeaways:**
- Ergo to najwyżej oceniany amerykański model otwarty w zestawieniu Artificial Analysis.
- Wynik na poziomie Terry okupiono 12-krotnie większym zużyciem tokenów wyjściowych.
- Licencja ogranicza oferowanie modelu jako usługi przez duże firmy.

**Why do I care:** Cena za token to połowa historii. Przy modelu, który „myśli” 12 razy dłużej, koszt zadania może być wyższy niż u droższego, zwięzłego konkurenta.

**Link:** [Amazon Ergo](https://www.aboutamazon.com/amazon-ergo)

## Anthropic publikuje ataki na kryptografię kratową

**TLDR:** Anthropic opublikował cztery teoretyczne prace o kryptografii kratowej, znalezione z użyciem niepublikowanych modeli Claude. Praktyczne zagrożenie dla ML-KEM i ML-DSA wykluczono na razie.

**Summary:** Główny wynik to kwantowy algorytm atakujący Module-LWE, problem leżący u podstaw ML-KEM i ML-DSA, asymptotycznie szybszy od znanych metod, ale tylko przy rozmiarach kluczy znacznie większych niż używane w praktyce. Dla wdrożonych parametrów pozostaje dramatycznie wolniejszy od istniejących ataków. Anthropic testował rozszerzenia przeciw wdrożonym schematom i nie znalazł praktycznego zagrożenia, ale ocenia, że wyniki obniżają długoterminowe zaufanie do struktur kratowych, a pozostałe prace podnoszą je dla niestrukturalnych.

Szkice trafiły przed publikacją do zewnętrznych kryptografów i rządu USA, około dwa tygodnie wcześniej. Niezależna grupa przeglądowa uznała atak za „galaktyczny” i mniej praktyczny niż znane. Przed publikacją krążyła plotka o „złamaniu ML-KEM”, a opublikowane twierdzenie jest znacznie węższe. Zalecenie ekspertów to migracja do kryptografii postkwantowej z możliwością zmiany algorytmu i zapasem opartym na innej matematyce, jak SLH-DSA lub HQC. Niepotwierdzone doniesienia mówią też, że OpenAI ograniczyło wewnętrznie prace modeli nad faktoryzacją i kratami.

**Key takeaways:**
- Wynik jest teoretyczny i nie zagraża obecnym wdrożeniom ML-KEM i ML-DSA.
- Zalecana jest migracja z elastycznością algorytmów, a nie panika.
- Plotki przed publikacją znacznie przesadzały.

**Why do I care:** To w większości historia dla bezpieczeństwa. Warto jednak, żeby warstwa TLS i podpisów w twoim systemie dało się wymienić bez przepisywania aplikacji.

**Link:** [AINews, 1 grudnia 2026](https://news.smol.ai/)
