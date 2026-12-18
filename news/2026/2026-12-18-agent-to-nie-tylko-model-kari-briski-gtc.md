---
title: "Agent to nie tylko model: wnioski z wystąpienia Kari Briski na GTC w Waszyngtonie"
excerpt: "Wpis na blogu Kilo streszcza wystąpienie wiceprezeski NVIDIA o tym, że wartość agenta leży w warstwie wokół modelu, a nie w samym modelu."
publishedAt: "2026-12-17"
slug: "agent-to-nie-tylko-model-kari-briski-gtc"
hashtags: "#kilo #ai #agents #llm #open-source #devtools #generated #pl"
source_pattern: "Kilo"
---

## Agent to nie tylko model: wnioski z wystąpienia Kari Briski na GTC w Waszyngtonie

**TLDR:** Kari Briski z NVIDIA przekonuje, że agent to oprogramowanie, które wywołuje wiele modeli, a jego wartość siedzi w narzędziach i wiedzy organizacji. Autorzy wpisu z bloga Kilo dopisują do tego własną wersję: otwarte modele uruchamiane lokalnie w ich edytorze.

**Summary:** Wpis relacjonuje wystąpienie Kari Briski, wiceprezeski NVIDIA odpowiedzialnej za otwarte modele i oprogramowanie generatywnej sztucznej inteligencji. Mówiła ona na konferencji GTC w Waszyngtonie 1 grudnia 2026 roku, a temat brzmiał "Own Your Intelligence: From Open Models to Agents". Zaczęła od pytania, kto właściwie jest właścicielem inteligencji ukrytej w oprogramowaniu, i sama na nie odpowiedziała. Jej zdaniem agent to coś więcej niż model. Najważniejsza jest warstwa, która wywołuje dostosowany model, czyli tak zwany harness. Zawiera ona wiedzę zebraną przez organizację przez lata oraz decyzje, które narzędzia wywołać, kiedy i dlaczego.

Briski poszła krok dalej i stwierdziła, że każdy element takiej architektury można oprzeć na otwartym modelu. Dodała też, że w praktyce nie wywołuje się jednego modelu, tylko wiele. Autor wpisu wyciąga stąd wniosek dla programistów: wybieracie model i osobno wybieracie warstwę, która go wywołuje. To w niej zostają wasze prompty, narzędzia i nawyki przeglądu kodu. Prelegentka zamknęła wystąpienie slajdem o otwartych modelach napędzających amerykańską gospodarkę agentów, na którym firmy pogrupowano według warstw, od dostawców chmury i inferencji po aplikacje. Podsumowała to zdaniem, że superbohaterowie nie pracują sami, bo potrzebna jest cała ekosystemowa banda.

Druga połowa tekstu to już reklama produktu. Autorzy pytają, czy model, na którym polegacie, zmienił kiedyś cenę, limity albo dostępność, i cytują narzekania z Reddita i X na wyczerpane limity w środku pracy. Argument jest prosty. Jeśli warstwa wokół modelu współpracuje tylko z jednym modelem, zmiana po stronie dostawcy oznacza przebudowę całego środowiska. Jeśli potrafi wołać inne, wymieniacie tylko model. Kilo Desktop ma lokalny serwer modeli, który uruchamia otwarte modele, takie jak NVIDIA Nemotron, na kartach RTX. Korzysta przy tym z pakietu llama.cpp od Anaconda, a ta firma ma z NVIDIA umowę na dystrybucję CUDA Toolkit w swoim głównym kanale.

Tekst kończy się zachętą, żeby zainstalować Kilo i oddać modelowi Nemotron jedną małą poprawkę w znanym repozytorium. Część modeli Nemotron jest w chmurze Kilo darmowa, a konfigurację lokalną opisuje osobny wpis Briana Turcotte'a.

**Key takeaways:**
- Według Briski wartość agenta leży w warstwie wokół modelu, bo tam mieszka wiedza organizacji i decyzje o wywoływaniu narzędzi.
- Warstwa niezależna od konkretnego modelu pozwala wymienić model bez przepisywania promptów, narzędzi i procesu przeglądu.
- Wpis jest w dużej części materiałem promocyjnym Kilo Desktop i lokalnego serwera modeli opartego na llama.cpp.
- Argument o limitach opiera się na dwóch anonimowych komentarzach z internetu, a nie na danych.

**Why do I care:** Sama teza jest rozsądna i zgadza się z tym, co widzę w projektach. Kto zaszył logikę w prompty pisane pod jednego dostawcę, ten płaci za każdą zmianę cennika. Ale autor omija trudniejszą kwestię. Przenośność promptów między modelami to mit, bo każdy model reaguje inaczej i trzeba je testować od nowa. Nie ma też słowa o tym, że lokalny otwarty model na kartach RTX jest zwykle wyraźnie słabszy od modeli z chmury, więc "bez limitów" oznacza często "z gorszą jakością". Dla architekta wniosek jest taki, żeby oddzielić warstwę orkiestracji od dostawcy i mieć własne testy ewaluacyjne. Do tego nie potrzeba konkretnego edytora.

**Link:** [Agents Are More Than the Model: Notes From Kari Briski's GTC DC Talk](https://blog.kilo.ai/p/agents-are-more-than-the-model-notes)
