---
title: "Kilo: ten sam wynik w benchmarku, dziesięć razy niższa cena i lista zatwierdzonych modeli"
excerpt: "Kilo porównuje ceny otwartych i zamkniętych modeli do kodowania i przekonuje, że oszczędności blokuje polityka zatwierdzania narzędzi."
publishedAt: "2026-12-31"
slug: "kilo-ceny-otwartych-modeli-i-lista-zatwierdzonych"
hashtags: "#kilo #ai #llm #agents #security #devtools #open-source #generated #pl"
source_pattern: "Kilo"
---

## Najtańsze ulepszenie kodowania z AI to ustawienie w polityce firmy

**TLDR:** Według Kilo DeepSeek V4.1 Flash 1214 ma w indeksie agentów kodujących wynik zbliżony do GPT-6.2 Sol, a tokeny wyjściowe są dziesięć razy tańsze. Firmy z listą zatwierdzonych modeli nie mogą z tego skorzystać bez nowego przeglądu bezpieczeństwa.

Punktem wyjścia jest Artificial Analysis Coding Agent Index, który testuje modele wewnątrz narzędzi, w których ludzie ich używają. DeepSeek V4.1 Flash 1214, wydany 14 grudnia, dostał w nim 49,0, a GPT-6.2 Sol 48,6, oba przy maksymalnym poziomie wysiłku. Milion tokenów wyjściowych przez Kilo Gateway kosztuje odpowiednio 1 dolara i 10 dolarów, wejściowych 25 centów i 2 dolary. Cena tokena to jednak nie cena zadania i autorzy sami to przyznają. Średnie zadanie kosztuje 43 centy na DeepSeek, 1,22 dolara na GPT-6.2 Sol i 1,88 dolara na Claude Opus 5.5 przy średnim wysiłku. Z dziesięciokrotnej różnicy robi się mniej więcej trzykrotna.

Ja zatrzymałem się na czymś innym. Ten remis w łącznym wyniku składa się z dwóch bardzo różnych profili. W pytaniach o kod DeepSeek wygrywa 63 do 46, a w zadaniach z inżynierii oprogramowania przegrywa 29 do 42. Jeśli twój agent głównie tłumaczy cudze repozytorium, świetnie. Jeśli ma dowozić zmiany w kodzie, to "pół punktu różnicy" mówi ci bardzo niewiele. Tytułowe tanie ulepszenie może się wtedy okazać tanim pogorszeniem, a poprawianie po modelu też kosztuje, tylko że w godzinach ludzi.

Na niższych półkach obraz jest mieszany. GLM 5.3 ma w indeksie 40,1 wobec 41,6 dla Grok 4.7, a zadanie kosztuje 5,41 dolara zamiast 15,35, przy czym każdy model działał we własnym narzędziu. Te kwoty są wielokrotnie wyższe niż w przypadku GPT-6.2 Sol, który ma lepszy wynik, i tekst tego nie tłumaczy. W segmencie budżetowym GLM 5.3 Flash i GPT-6 Luna mają taką samą cenę tokenów wyjściowych, po 50 centów za milion, i GLM wypada w indeksie dużo lepiej, 36,8 do 25,9. Tyle że zadanie kosztuje na nim średnio 83 centy, a na Luna 19 centów. Na samej górze otwarte modele nie mają na razie odpowiednika: Claude Opus 5.6 prowadzi z wynikiem około 60, Gemini 4 Neon ma 59, czyli o jakieś dziesięć punktów więcej niż najlepsze modele otwarte.

Główny argument dotyczy zarządzania. Jeśli bezpieczeństwo zatwierdza narzędzia razem z konkretnymi modelami, każdy nowy model to nowy wyjątek i nowa kolejka. Otwarte wagi pozwalają uruchomić ten sam model u dostawcy, któremu firma już ufa, w dozwolonym regionie, więc obawy o to, gdzie trafiają dane przy korzystaniu z API DeepSeek, można obejść. Kilo proponuje, żeby reguły stały przed wszystkimi modelami naraz. Prosta zasada routingu brzmi wtedy tak: zadania średniej klasy, dla których jest otwarty odpowiednik, idą do niego przez zatwierdzonego dostawcę, a najtrudniejsza praca zostaje przy modelach zamkniętych.

Trzeba pamiętać, kto to pisze. Kilo sprzedaje właśnie taką bramkę: niemal 500 modeli za jednym adresem, w cenach dostawców, a reguły o dozwolonych dostawcach, modelach i regionach są w planie Enterprise. W tekście jest też szczegół, który łatwo przeoczyć. Reguły dotyczące regionu i zbierania danych działają dla żądań opłacanych kredytami Kilo, a przy własnych kluczach API decyduje umowa z dostawcą. Brakuje mi też odpowiedzi, ile ten sam DeepSeek kosztuje u dostawcy, którego twój dział bezpieczeństwa faktycznie zaakceptuje, bo cena z tabeli nie musi tam obowiązywać. Nowa pozycja na liście nie zwalnia też nikogo z oceny, jak model zachowuje się jako agent z dostępem do repozytorium. Licencja MIT tego nie załatwia.

**Key takeaways:**
- Porównuj koszt wykonanego zadania, a nie cenę tokena.
- Łączny wynik w indeksie potrafi ukryć dużą przewagę w jednej kategorii i dużą stratę w drugiej.
- Otwarte wagi dają wybór dostawcy i ścieżki danych, ale cenę i warunki trzeba sprawdzić u tego konkretnego dostawcy.
- Zanim ruszysz budżet, uruchom to samo zadanie na obu modelach we własnym repozytorium.

**Why do I care:** Jako architekt wolę mieć jedną politykę dla modeli niż osobny przegląd przy każdym nowym wydaniu, i tu się z autorami zgadzam, z bramką od Kilo czy bez niej. Routing według klasy zadania brzmi dobrze na slajdzie, ale ktoś musi w praktyce rozstrzygnąć, czy refaktor komponentu w React to "średnia klasa", i mieć zestaw własnych zadań, który to sprawdzi. Bez takiego zestawu oszczędzasz na fakturze i nie wiesz, ile dopłacasz w code review.

**Link:** [Your cheapest AI coding upgrade is a policy setting](https://blog.kilo.ai/p/open-weight-ai-coding-price-gap)
