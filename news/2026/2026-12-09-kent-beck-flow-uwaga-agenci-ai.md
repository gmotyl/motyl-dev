---
title: "Kent Beck o przepływie i uwadze człowieka w pracy z agentami AI"
excerpt: "Kent Beck pyta, jak wyglądałby agent AI, który szanuje ludzką uwagę, i proponuje mierzyć długość tur, wariancję oraz jakość pytań."
publishedAt: "2026-12-08"
slug: "kent-beck-flow-uwaga-agenci-ai"
hashtags: "#kentbeck #ai #agents #dx #productivity #workflow #generated #pl"
source_pattern: "Kent Beck"
---

## Human Need: Flow

**TLDR:** Kent Beck zastanawia się, jak wyglądałby agent AI, który szanuje ludzką uwagę, skoro obecny trend to dłuższe tury i mniej udziału człowieka. Proponuje mierzyć długość tur, czas oczekiwania na człowieka, ich rozrzut i jakość zadawanych pytań, a potem eksperymentować.

**Summary:** Beck zaczyna od prostej obserwacji, że uwaga działa skokowo. Opóźnienie rzędu jednej dziesiątej sekundy jest dla nas natychmiastowe. Przy sekundzie nadal łatwo zostać w zadaniu. Przy dziesięciu sekundach gubimy wątek, a po minucie scrollujemy cokolwiek. Z tego punktu pyta, jak wyglądałby dżin, czyli agent kodujący, który faktycznie oszczędza naszą uwagę.

Problem w tym, że trend idzie w przeciwną stronę. Beck przywołuje pomysł "dark factory", czyli kodowania, które angażuje człowieka tylko wtedy, gdy coś pójdzie źle. Branża chce, żeby agent robił więcej, nawet kosztem dłuższych tur. Tymczasem ludzie narzekają, że stracili flow, który mieli, pisząc kod własnymi palcami albo programując w parze z kimś, komu ufają. Beck przyznaje, że początkowo odpowiadał na to wzruszeniem ramion: taka cena, flow zniknął. Sam napisał nawet tekst chwalący powrót wielozadaniowości, choć teraz mówi, że to było raczej racjonalizowanie.

Teraz uważa, że flow jest zarówno przyjemny, jak i produktywny, więc nie zamierza go oddawać bez sprawdzenia, jak wyglądałoby jego zachowanie. Proponuje cztery liczby, które powinny poprawić się jako skutek uboczny szanowania uwagi, a nie jako cel sam w sobie. Pierwsza to długość tury, od promptu, przez pracę, do oczekiwania na człowieka. Krótsza jest lepsza, bo minuta jest lepsza od dziesięciu minut, a sekunda od dziesięciu sekund. Druga to czas, który system spędza na czekaniu na decyzje człowieka. Beck zaznacza, że nie musi to być czas stracony, bo agent mógłby w tym czasie robić coś w rodzaju spekulatywnego wykonania. Trzecia to wariancja. Średnia nic nie mówi bez rozkładu, a im mniej tur typu "ile to jeszcze potrwa", tym lepiej. Czwarta to jakość pytań. Skracanie tury przez pytanie, czy wpisać teraz literę "a", nie wchodzi w grę.

Na koniec są dwa praktyczne kroki. Najpierw świadomość: przypomnij sobie ostatni moment flow i zastanów się, jakie były jego warunki. Do tego zbieraj statystyki własnego użycia agenta. Potem eksperyment, na przykład polecenie dla agenta, żeby nigdy nie przekraczał określonego czasu tury, a po przekroczeniu porzucił pracę i poprosił o pomoc. Dla ambitniejszych jest budowa własnego agenta z wbudowanymi metrykami. Beck dodaje myślenie w stylu Thinkies, czyli "Can't Because". Zarzut "to nie zadziała, bo agent nie potrafi dzielić zadań na tak małe kawałki" zamieniamy na cel: gdy agent nauczy się dzielić zadania drobniej, będą możliwe krótsze tury.

**Key takeaways:**
- Uwaga ma progi: 0,1 sekundy, sekunda, 10 sekund i minuta, a każdy próg zmienia sposób pracy.
- Warto śledzić długość tur, czas czekania na człowieka, wariancję oraz jakość pytań agenta.
- Metryki mają być skutkiem szanowania uwagi, a nie celem, bo inaczej wchodzi prawo Goodharta.
- Zarzuty typu "to nie zadziała, bo X" warto zamieniać na cele typu "zadziała, gdy nie będzie X".

**Why do I care:** To jest rzadki głos przeciwko dominującemu kierunkowi, w którym wszyscy mierzą, ile agent zrobi sam. Beck słusznie zauważa, że nikt nie mierzy kosztu dla człowieka, ale sam też tego nie udowadnia. Jego liczby to na razie intuicja, bez danych, a wniosek, że flow zwiększa produktywność przy pracy z agentem, jest założeniem. Brakuje też odpowiedzi na to, co z zadaniami, w których długa autonomiczna tura jest po prostu tańsza. Mimo to jako architekt wezmę stąd jedno: zacznijcie w zespole mierzyć rozkład długości tur i liczbę zbędnych pytań agenta, bo to realny koszt DX, którego dziś nikt nie widzi w dashboardach.

**Link:** [Human Need: Flow](https://newsletter.kentbeck.com/p/human-need-flow)
