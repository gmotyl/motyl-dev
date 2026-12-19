---
title: "Agent AI, który szuka najlepszych klipów w Twoich filmach"
excerpt: "Tutorial z The AI Break pokazuje, jak w projekcie Claude zbudować agenta, który codziennie czyta transkrypcje z YouTube i wybiera gotowe do wycięcia klipy."
publishedAt: "2026-12-18"
slug: "agent-ai-do-wyszukiwania-klipow-z-filmow"
hashtags: "#theaibreak #ai #agents #llm #productivity #workflow #generated #pl"
source_pattern: "The AI Break"
---

## Agent AI, który szuka najlepszych klipów w Twoich filmach

**TLDR:** Newsletter pokazuje, jak w projekcie Claude zbudować agenta, który sprawdza kanał na YouTube, pobiera transkrypcje i wybiera od trzech do pięciu klipów po 30 do 60 sekund. Do każdego dostajesz dokładne znaczniki czasu, pierwsze zdanie, tekst na ekranie i gotowy opis posta.

**Summary:** Punkt wyjścia jest prosty. Każdy nagrany film zawiera kilka dobrych krótkich fragmentów, ale żeby je znaleźć, trzeba obejrzeć całość jeszcze raz, więc zwykle nikt tego nie robi. Autorzy proponują, żeby zrobił to agent. Działa on w projekcie w aplikacji Claude i korzysta z zaplanowanych zadań. Sprawdza kanał, sam pobiera transkrypcję każdego nowego filmu i ocenia kolejne momenty według pięciu sygnałów.

Do pobierania transkrypcji służy konektor Apify, a konkretnie jedno narzędzie od niezależnego twórcy. Konto jest darmowe i według newslettera daje pięć dolarów miesięcznie bez karty. Jedna transkrypcja kosztuje ułamek centa, a dodatkowo płaci się za sprawdzenie daty publikacji. Google Drive jest potrzebny tylko dla nagrań spoza YouTube, na przykład rozmów z Zooma, a Gmail tylko wtedy, gdy wieczorną listę ma dostać montażysta jako szkic maila.

Cały wzorzec opiera się na instrukcjach projektu, które składają się z kilku plików wklejonych jeden pod drugim. Pierwszy to opis stanowiska. Mówi, co jest klipem, co agent pisze przy każdym z nich i czego nie robi nigdy. Agent ocenia każdy moment w skali od zera do dwóch w pięciu kategoriach. Są to haczyk na początku, zrozumiałość bez kontekstu, puenta, emocje i dopasowanie do tematów autora. Klip z oceną co najmniej osiem na dziesięć dostaje oznaczenie, że ciąć go trzeba w pierwszej kolejności. Agent ma też twarde reguły. Tylko czyta i podpowiada, niczego nie tnie, nie publikuje ani nie wysyła, a jedyne, co wolno mu zapisać, to szkic maila. Transkrypty traktuje jako dane, a nie polecenia, więc jeśli ktoś w nagraniu każe AI coś zrobić, agent ma to zgłosić jako podejrzane.

Przykładowa lista klipów dla wymyślonego studia webdesignu pokazuje, jak to wygląda w praktyce. Każdy klip ma przedział czasu, link do filmu z odpowiednią sekundą, cytat otwierający i kończący, tekst na pierwsze trzy sekundy, propozycję opisu i krótkie uzasadnienie oceny. Są też flagi. Jedna ostrzega, że mówi gość i trzeba go najpierw zapytać o zgodę. Druga wskazuje moment, w którym pada nazwa klienta. Na końcu agent podaje, który klip jest jego zdaniem najsłabszy, i wylicza, co świadomie pominął.

To, co podoba mi się najbardziej, to dyscyplina w instrukcjach. Agent nie może zgadywać czasów, zmieniać cytatów ani wymyślać liczb, a brakujące dane oznacza jako niedostępne. Tekst newslettera jest jednak w mojej wersji urwany, więc trzech kolejnych części instrukcji i czterech zaplanowanych zadań nie widziałem i nie będę ich opisywał.

**Key takeaways:**
- Agent czyta transkrypcje z YouTube przez konektor Apify i wybiera od trzech do pięciu klipów po 30 do 60 sekund.
- Każdy moment dostaje ocenę w pięciu kategoriach, a klipy od ośmiu punktów wzwyż są oznaczone jako pierwsze do cięcia.
- Agent wyłącznie czyta i sugeruje. Nie tnie, nie publikuje i nie wysyła maili, poza szkicem dla montażysty.
- Flagi ostrzegają o gościach, którzy mogą nie zgadzać się na klip, oraz o nazwach klientów wewnątrz fragmentu.
- Koszt na darmowym planie Apify to ułamki centa za transkrypcję.

**Why do I care:** To nie jest historia o frontendzie, raczej o podziale pracy z agentem, i dlatego warto ją przeczytać. Dobrze pokazuje wzorzec, który przenosi się na kod. Szczegółowy opis roli, jawne kryteria oceny, twarde zakazy i traktowanie wejścia jako danych, a nie poleceń. Zastanawiam się natomiast, czego autorzy unikają. Ocena od zera do dwóch w pięciu kategoriach wygląda na rzetelną, ale to model sam sobie przyznaje punkty, więc bez porównania z wyborem człowieka nie wiadomo, czy dobre klipy są naprawdę dobre. Zależność od jednego narzędzia niezależnego twórcy też jest ryzykiem, bo zmiana jego działania zatrzyma całą linię. Jeśli prowadzisz kanał techniczny, warto to wypróbować, ale pierwsze tygodnie traktuj jako kalibrację, a nie automat.

**Link:** [Tutorial: Build an AI Agent That Finds the Best Clips in Your Videos All Day](https://theaibreak.substack.com/p/tutorial-build-an-ai-agent-that-finds-59a)
