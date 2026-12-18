---
title: "Anthropic i Microsoft kontra otwarte modele? Ustawa TRACE i weryfikacja tożsamości"
excerpt: "Otwarte modele szybko zabierają zamkniętym laboratoriom budżety na AI, a lobbing wokół ustawy TRACE może utrudnić ich używanie w USA."
publishedAt: "2026-12-17"
slug: "anthropic-microsoft-otwarte-modele-trace"
hashtags: "#pragmaticengineer #ai #llm #open-source #security #architecture #generated #pl"
source_pattern: "Pragmatic engineer"
---

## Anthropic i Microsoft kontra otwarte modele?

**TLDR:** Otwarte modele przejmują coraz większą część wydatków na AI. Gergely Orosz widzi w tym powód, dla którego Anthropic i Microsoft popierają regulacje, w tym ustawę TRACE, która wymagałaby weryfikacji tożsamości przy pobieraniu i wgrywaniu modeli.

**Summary:** Punkt wyjścia to dane z OpenRouter, według których użycie otwartych modeli rośnie bardzo szybko, a latem nastąpił moment przecięcia z modelami zamkniętymi. Firmy przenoszą na tańsze modele duże, ale mniej krytyczne obciążenia. Uber mocno obniżył koszt tokenów, Pinterest mówi o redukcji o 90 procent, a nawet AT&T zamieniło Claude'a na modele otwarte. Dane Vercela pokazują to samo od strony pieniędzy. Wydatki na modele otwarte wzrosły z 3 procent w maju do 31 procent teraz, więc zamknięci dostawcy stracili prawie jedną trzecią swojego udziału w kilka miesięcy.

Dla Anthropic, które jest już spółką publiczną wartą 1,5 biliona dolarów, to poważny problem. Modele takie jak GLM 5.3 czy DeepSeek 4.1 zastępują Opusa 5.5 w większości zadań. Autor wymienia dwie zwykłe odpowiedzi, czyli obniżkę cen, która zjadłaby własne przychody, albo zbudowanie modelu wyraźnie lepszego od otwartych. Ta druga droga jest zawodna, bo modele otwarte historycznie gonią liderów z kilkumiesięcznym opóźnieniem. Zostaje trzecia dźwignia, czyli regulacje.

Orosz opisuje sekwencję zdarzeń z grudnia. Dario Amodei przyznał, że czyta projekty ustaw i mocno działa na rzecz silnych zabezpieczeń, w tym możliwości blokowania premier modeli. Satya Nadella opublikował pięciopunktowy apel o bezpieczeństwo AI, w którym chce między innymi, żeby dostawcy chmury znali klientów korzystających z modeli. Dzień później pojawił się dwupartyjny projekt TRACE. Nakazuje on platformom takim jak Hugging Face i GitHub weryfikować tożsamość osób wgrywających i pobierających modele, pod groźbą kar do 50 tysięcy dolarów. Formalnie celuje w modele z krajów uznanych za przeciwników, ale może objąć też modele powyżej pewnego rozmiaru lub z określonymi zdolnościami. Ponieważ prawie wszystkie zdolne otwarte modele są chińskie, skutek byłby szeroki. Autor porównuje to do wymogu pokazania dowodu tożsamości, żeby użyć menedżera pakietów Node.

Po drugiej stronie stoi między innymi Tim Sweeney z Epic Games, który nazywa to regulacyjnym przechwyceniem rynku i przekonuje, że matematyka nie powinna być licencjonowana. Orosz wskazuje też, kto by na tym ucierpiał. Dostawcy inferencji jak Fireworks AI, Modal i Baseten, router OpenRouter oraz narzędzia oparte na modelach otwartych, na przykład OpenCode i Factory, nie mają dziś miejsca przy stole. Skutki byłyby globalne. Europejskie firmy korzystają z amerykańskiej chmury, więc przepisy dotknęłyby je pośrednio, a hosting modeli mógłby przenieść się poza USA.

**Key takeaways:**
- Udział otwartych modeli w wydatkach na AI na platformie Vercel wzrósł z 3 do 31 procent w ciągu kilku miesięcy.
- TRACE wymagałby weryfikacji tożsamości przy pobieraniu i wgrywaniu modeli na amerykańskich platformach, z karami do 50 tysięcy dolarów.
- Anthropic, OpenAI i Microsoft zyskałyby na ograniczeniu otwartej konkurencji, a ucierpieliby dostawcy inferencji i narzędzia oparte na modelach otwartych.
- Region USA mógłby przestać być głównym miejscem hostingu otwartych modeli, co dałoby przewagę dostawcom spoza Stanów.

**Why do I care:** Jeśli twoja architektura zakłada, że możesz podmienić drogi model zamknięty na tańszy otwarty, to ta ustawa uderza prosto w to założenie. Warto już teraz oddzielić warstwę dostępu do modeli od logiki aplikacji i sprawdzić, skąd faktycznie ściągasz wagi i kto je hostuje. Muszę jednak zaznaczyć, że to felieton z wyraźną tezą. Autor zakłada motywy konkretnych firm i niewiele mówi o realnych ryzykach, przed którymi regulacje mają chronić, więc traktuj go jako ostrzeżenie o ryzyku biznesowym, a nie dowód zmowy. Głównie jest to historia o prawie i rynku, ale koszty i dostępność modeli trafiają do zespołów dość szybko.

**Link:** [The Pulse: Anthropic & Microsoft teaming up to stop capable open models?](https://newsletter.pragmaticengineer.com/p/the-pulse-anthropic-and-microsoft-3ae)
