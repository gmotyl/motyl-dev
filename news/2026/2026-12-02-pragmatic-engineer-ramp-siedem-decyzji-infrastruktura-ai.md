---
title: "Ramp i siedem decyzji, dzięki którym firma fintech zbudowała własną infrastrukturę AI"
excerpt: "Pragmatic Engineer opisuje, jak Ramp zbudował własny harness do kodowania, router modeli i runtime agentów, a część z nich sprzedaje jako produkty."
publishedAt: "2026-12-01"
slug: "pragmatic-engineer-ramp-siedem-decyzji-infrastruktura-ai"
hashtags: "#pragmaticengineer #ai #agents #architecture #engineering #devtools #generated #pl"
source_pattern: "Pragmatic engineer"
---

## Wewnątrz transformacji AI w Ramp

**TLDR:** Ramp, firma finansowa z około 2000 pracowników i 300 inżynierami, zbudowała własną infrastrukturę AI: harness do kodowania Inspect, router modeli i runtime agentów. Adopcja Inspect osiągnęła 99% inżynierów.

**Summary:** Autor pojechał do Nowego Jorku, żeby zrozumieć, dlaczego firma z regulowanego sektora robi to wszystko we własnym zakresie. Ramp sprzedaje już część rozwiązań jako osobne produkty: Ramp Router do routingu modeli, Inspect jako agenta kodującego i Glass jako przestrzeń roboczą AI. Od sierpnia adopcja Inspect wzrosła z 75% do 99%, a liczba sesji kodowania wzrosła sześciokrotnie od czerwca.

Pierwsza decyzja to budowa infrastruktury AI we własnym zakresie, bez żalu. Firma miała półtora roku przewagi dzięki wcześniejszemu przejęciu startupu AI, a eksperymenty zaczęła rok przed ChatGPT. Druga: najpierw bramki jakości, potem agenci. Agenty działają na systemie walidacji zbudowanym przed erą AI, ze statyczną analizą, testami jednostkowymi i dużym zestawem testów end-to-end. Trzecia dotyczy nowych cech wytwarzania oprogramowania: inżynierowie odpowiadają za systemy, których kodu nie czytali, a przepisywanie jest tańsze niż kiedykolwiek.

Czwarta decyzja jest kontrintuicyjna: brak mandatu na narzędzia i brak centralnego zespołu AI na początku, choć niedawno zaczęto konsolidować powielone prace. Piąta to automatyczne naprawianie: problemy CI rozwiązują się na miejscu, błędy produkcyjne tworzą PR-y, a agent dyżurny proponuje poprawki podczas incydentów. Szósta: rozwój „multiplayer”, bo każda sesja Inspect jest publiczna i każdy kolega może ją przejąć. Siódma: zamiana osób nietechnicznych w twórców, przez platformę Ramplify, przestrzeń Glass i repozytorium umiejętności Dojos.

Mail kończy się w miejscu opisu rzeczy, które nie zadziałały, więc tej części nie znam. Autor ostrzega, żeby czerpać inspirację, ale nie kopiować praktyk bezmyślnie, i zaznacza, że Ramp wydaje więcej na AI, a inżynierowie wrzucają sześć razy więcej kodu.

**Key takeaways:**
- Własny harness i router modeli opłaciły się firmie, która zaczęła wcześnie.
- Bramki jakości sprzed ery AI są fundamentem pracy agentów.
- Publiczne sesje agentów zmieniają współpracę z review na wspólną pracę.
- Brak mandatu narzędzi nie przeszkodził w osiągnięciu 99% adopcji.

**Why do I care:** Dla architekta kluczowa jest decyzja numer dwa: bez solidnych testów agenty tylko zwiększają dług. Decyzję „buduj”, jeśli nie masz półtora roku przewagi i 300 inżynierów, potraktowałbym ostrożnie.

**Link:** [Inside Ramp's AI Transformation](https://newsletter.pragmaticengineer.com/p/inside-ramps-ai-transformation)
