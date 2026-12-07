---
title: "Latent Space: argument za inżynierią systemów AI, cztery ograniczenia i punkty dźwigni"
excerpt: "Swyx przekłada Teorię Ograniczeń i myślenie systemowe na inżynierię AI: cztery ograniczenia (inteligencja, efektywność, kontekst, przepustowość) oraz dźwignie Donelli Meadows zamiast zgadywania opartego na wrażeniach."
publishedAt: "2026-12-06"
slug: "latent-space-inzynieria-systemow-ai-ograniczenia"
hashtags: "#latentspace #ai #agents #architecture #engineering #llm #generated #pl"
source_pattern: "Latent Space"
---

## Argument za inżynierią systemów AI

**TLDR:** Autor, zmęczony dyskusją o AI opartą na wrażeniach, proponuje cztery ograniczenia, które tłumaczą, czemu nie możemy użyć AI do zadania, oraz sięga po Teorię Ograniczeń i myślenie systemowe. Nazywa to inżynierią systemów AI.

**Summary:** Tekst to esejowa wersja wystąpienia z konferencji AI Engineer w Sydney. Punktem wyjścia jest pytanie, gdzie jest wpływ, skoro mówimy o tak dużej produktywności. Autor twierdzi, że widać go w laboratoriach modeli, które potroiły przychód na pracownika, w laboratoriach agentowych i w małych zespołach. Dla szerszego świata sytuacja jest gorsza: dyrektorzy finansowi nie umieją pokazać zwrotu z wydatków na AI, a szacunki mówią o wzroście PKB o zaledwie 0,1% w 2026.

Zamiast szukać winnych, autor proponuje model czterech ograniczeń. Pierwsze to inteligencja: model jest za słaby do zadania, nawet gdyby dać mu wszystko. Drugie to efektywność: zadanie jest za drogie w czasie lub pieniądzach. Trzecie to kontekst: agent nie dostaje tego, czego potrzebuje, na poziomie organizacji (RAG, graf wiedzy) lub osoby (pamięć, uczenie ciągłe). Czwarte to przepustowość: brakuje mocy obliczeniowej lub infrastruktury, czyli GPU albo limity zapytań. Ograniczenie niezawodności autor świadomie sprowadza do efektywności, bo więcej agentów podnosi niezawodność kosztem ceny.

Potem następuje Teoria Ograniczeń Goldratta z pięcioma krokami: zidentyfikuj, wykorzystaj, podporządkuj, podnieś, powtarzaj. Autor zwraca uwagę, że większość ograniczeń jest polityczna, a nie fizyczna: struktury organizacji, reguły wsadowania, rytuały i przekazania. Przywołuje prawo Little'a i wzór Kingmana, które mówią, że gdy AI zalewa wąskie gardło pracą w toku, czas cyklu rośnie nieliniowo, szczególnie przy dużej wariancji, którą modele dają na długich zadaniach. Cytuje też Ackoffa o rozwiązywaniu problemu w ramach systemu wobec rozpuszczeniu go przez przebudowę systemu.

Ostatnia część opiera się na dwunastu punktach interwencji Donelli Meadows. Główna teza: tweaking niskich punktów, jak poziom wysiłku rozumowania, umiejętności czy uprząż, daje dużo mniejszy zwrot niż brakujące przepływy informacji, pętle zwrotne i samoorganizacja. Przykład to holenderskie domy, które zużywały o 30% mniej prądu, gdy licznik wisiał w holu. Dla agentów oznacza to dostęp do własnych logów wydajności i kosztów oraz uprzęże, które same zmieniają swój kod i cele.

Czego tu brakuje? Autor sam przyznaje, że model jest nieformalny i nie podaje, jak zmierzyć, które ograniczenie ci dokucza. Brak też danych, że poprawa „wyższej dźwigni” faktycznie wygrywa z poprawą niskiej w praktyce.

**Key takeaways:**
- Cztery ograniczenia: inteligencja, efektywność, kontekst, przepustowość.
- Większość ograniczeń jest politycznych i organizacyjnych, nie technicznych.
- Napływ pracy przy wąskim gardle wydłuża czas cyklu nieliniowo.
- Wyższe punkty dźwigni to przepływy informacji i samoorganizacja, nie parametry.

**Why do I care:** Dla architekta to użyteczny język do dyskusji o tym, czemu agenty nie przyspieszają zespołu. Jeśli jedynym wąskim gardłem jest code review, kolejne PR-y wygenerowane przez AI tylko wydłużą kolejkę. Najpierw znajdź ograniczenie, potem wybieraj narzędzie.

**Link:** [The Case for AI Systems Engineering](https://lspace.beehiiv.com/p/aisys)
