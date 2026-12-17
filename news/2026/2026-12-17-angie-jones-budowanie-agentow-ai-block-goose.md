---
title: "Angie Jones o budowaniu agentów AI: dlaczego 95% adopcji w Block nie przyspieszyło wdrożeń"
excerpt: "Rozmowa z Angie Jones z Agentic AI Foundation o tym, czemu powszechne użycie AI w Block nie skróciło drogi na produkcję i jak samemu zbudować, przetestować i zabezpieczyć agenta."
publishedAt: "2026-12-16"
slug: "angie-jones-budowanie-agentow-ai-block-goose"
hashtags: "#pragmaticengineer #ai #agents #mcp #open-source #productivity #testing #generated #pl"
source_pattern: "Pragmatic Engineer"
---

## Building AI agents with Angie Jones

**TLDR:** W Block prawie 95% z około 3500 inżynierów korzystało z AI, a tempo dostarczania zmian wcale nie wzrosło. Poprawa przyszła dopiero, gdy agenci zaczęli samodzielnie brać zadania z tablicy, a Angie Jones radzi inżynierom, żeby zaczęli budować własnych agentów od zera.

**Summary:** Gergely Orosz rozmawia w swoim podcaście z Angie Jones, wiceprezeską do spraw developer experience w Agentic AI Foundation, Java Champion i maintainerką Goose, otwartoźródłowego agenta AI. W Block kierowała edukacją w zakresie AI i uczyła inżynierów oraz osoby nietechniczne, jak pracować z agentami. Najciekawsza liczba z rozmowy to właśnie ta adopcja. Około 95% z mniej więcej 3500 inżynierów używało AI, a prędkość dostarczania zostawała w miejscu. Jones sprawdziła, o co chodzi, i okazało się, że pod koniec 2025 roku większość ludzi wykorzystywała AI głównie do autouzupełniania. Zespół postawił więc cel, żeby agenci stali się pełnoprawnymi członkami zespołów sprintowych i sami podejmowali zadania z tablicy. Dopiero gdy zespoły zaczęły delegować pracę agentom w Slacku i w CI, produktywność inżynierów poszła w górę.

Jones ma własną skalę dojrzałości. Poziom zero to brak użycia, jedynka to autouzupełnianie, dwójka to rozmowa z modelem, trójka to delegowanie fragmentu większego zadania, czwórka to delegowanie całych kawałków pracy, a piątka to agent, który sam wybiera zadania i je wdraża. Do tego dochodzi jej model budowy agenta. Jest pętla, czyli sama uprząż uruchamiająca model, jest model, który nie ma stanu i jest niedeterministyczny, są instrukcje systemowe, narzędzia w postaci CLI i serwerów MCP oraz kontekst z pamięcią na to, co nie mieści się w oknie kontekstu. Rozmowa dotyka też wyboru między skillami a plikiem AGENTS.md, routingu modeli i tego, jak Goose łączy zwykłe testy jednostkowe z ewaluacjami. Osobny wątek to red teaming, który zespół bezpieczeństwa w Block przeprowadził na Goose.

Jest też trochę historii. Goose był podobno pierwszym klientem MCP na świecie. Inżynier ML z Block, Bradley Axen, zbudował agenta jeszcze przed pojawieniem się tool callingu w modelach i pisał ręcznie integracje z każdym systemem. Zobaczył, że przydałby się protokół, a Anthropic akurat szukał partnera projektowego dla MCP. Block mocno wpłynął na pierwszą wersję specyfikacji. Jones sama została maintainerką projektu napisanego w Ruście, choć nigdy się go nie uczyła. Zna C++ i Javę, a składnię pilnuje agent. Jest piątą osobą pod względem liczby zmienionych linii w repozytorium. Już w 2018 roku pisała, że systemy oparte na AI wymagają znacznie więcej testowania niż deterministyczne, i dziś ta teza dotyczy także systemów na LLM-ach.

Rozmowa nie omija trudnych tematów. W lutym Block zwolnił 40% pracowników, co do dziś jest największym zwolnieniem w branży przypisywanym AI, a Jones i jej zespół też stracili pracę. Przyznaje, że zastanawiała się, czy wysoka adopcja nie zwiększyła skali cięć. Wszyscy z zespołu szybko znaleźli nowe posady, bo eksperci od wdrażania AI są na rynku poszukiwani. Jones uważa, że rozmowy rekrutacyjne z zadaniami programistycznymi będą tracić na znaczeniu, a liczyć się będzie praktyka w budowaniu i wdrażaniu agentów. Radzi wybrać framework (sama lubi Mastrę) i zbudować agenta, który robi cokolwiek poza kodowaniem.

**Key takeaways:**
- Wysoka adopcja AI nie oznacza szybszego dostarczania, jeśli ludzie używają jej głównie do autouzupełniania.
- Prędkość w Block wzrosła, gdy agenci zaczęli samodzielnie podejmować zadania z tablicy i działać w Slacku oraz CI.
- Agent to pętla, model, instrukcje, narzędzia oraz kontekst z pamięcią, a testy jednostkowe trzeba łączyć z ewaluacjami.
- Agentic AI Foundation ma ponad 300 firm członkowskich i opiekuje się między innymi MCP, AGENTS.md i Goose.
- Warto zbudować własnego agenta od zera i to niekoniecznie do kodowania.

**Why do I care:** Lubię tę historię, bo mówi coś niewygodnego. Liczba osób z włączonym Copilotem to metryka próżności, a wąskim gardłem jest to, co dzieje się po napisaniu kodu: review, CI, wdrożenie. Zastrzeżenie mam jedno. Poprawa po delegowaniu pracy agentom to relacja jednej osoby, bez twardych liczb, a lutowe zwolnienia zaburzają każdą ocenę tego przypadku. Gergely też niewiele pyta o koszt przeglądania pracy agentów i o to, kto odpowiada za ich błędy. Dla frontendowca i architekta wniosek jest praktyczny. Zacznij od agenta, który robi coś małego w twoim pipeline, napisz do niego ewaluacje i pilnuj uprawnień narzędzi, bo bezpieczeństwo agentów zostanie tematem, który wróci do nas przy audycie.

**Link:** [Building AI agents with Angie Jones](https://newsletter.pragmaticengineer.com/p/building-ai-agents-with-angie-jones)
