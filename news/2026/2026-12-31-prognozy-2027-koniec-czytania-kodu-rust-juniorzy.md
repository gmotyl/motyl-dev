---
title: "Prognozy na 2027: koniec czytania kodu, Rust i juniorzy z dobrym smakiem"
excerpt: "Autor newslettera Refactoring podsumowuje rok i przewiduje, że w zdrowych zespołach ludzie przestaną czytać większość kodu, a juniorzy okażą się cenniejsi, niż sugeruje rynek pracy."
publishedAt: "2026-12-31"
slug: "prognozy-2027-koniec-czytania-kodu-rust-juniorzy"
hashtags: "#ai #agents #testing #architecture #performance #rust #career #generated #pl"
source_pattern: "🌀 Refactoring"
---

## Refleksje na koniec roku i prognozy na 2027

**TLDR:** Luca, autor newslettera Refactoring, uważa, że w 2027 roku zdrowe zespoły przestaną czytać większość kodu pisanego przez agentów, a zaoszczędzony czas pójdzie w automatyczne kontrole jakości. Przewiduje też większą rolę Rust i języków bliższych sprzętowi oraz przyznaje, że mylił się, wróżąc juniorom kłopoty.

Tekst jest w dużej części o samym newsletterze. Luca wydał w kwietniu Tolaria, darmową i otwartą aplikację do zarządzania bazami wiedzy w markdown. Podaje, że ma ona 20 tysięcy gwiazdek na GitHub i tysiące codziennych użytkowników, a rozwija ją na razie sam. Stara się poświęcać około połowy czasu na budowanie produktu, choć ręcznie pisze już niewiele kodu. Uważa, że bez tego nie rozumiałby, jak dziś wygląda praca na froncie tych zmian. W 2027 roku chce dalej budować narzędzia, a podcast ma wychodzić co tydzień. Tyle z ogłoszeń, ciekawsze są prognozy.

Pierwsza mówi, że w zdrowych zespołach normą stanie się nieczytanie kodu, a przynajmniej ogromnej jego większości. Jeśli nadal czujesz, że musisz go czytać, masz zapytać dlaczego i zaplanować, jak z tego wyjść. Może brakuje zabezpieczeń, dokumentacji albo ewaluacji. Podoba mi się jego przykład z wydajnością. Zmierzył w edytorze czas najczęstszych akcji, takich jak otwarcie notatki czy przełączenie widoku, i zamienił te pomiary w testy z progami. Gdy zmiana coś spowalnia, agent musi wrócić i to poprawić. To konkret, który da się wdrożyć w poniedziałek.

Tylko że wydajność jest wygodnym przykładem, bo łatwo ją zmierzyć. Czytelność modelu domeny, sensowne granice modułów, przypadkowe zdublowanie logiki czy dziura w autoryzacji nie mają jednego progu w milisekundach. Autor wspomina o językach takich jak Lean, które pozwalają formalnie dowodzić własności kodu, i liczy, że dowody napisze agent. Tyle że ktoś musi sprawdzić, czy dowodzimy właściwej rzeczy. I brakuje mi pytania, kto za pół roku będzie umiał debugować system, którego nikt z zespołu nie czytał. Słowo "zdrowy" też robi tu dużo roboty. Łatwo powiedzieć, że komu się nie udaje, ten po prostu nie jest dość zdrowy.

Druga prognoza idzie dalej. Skoro ludzie nie muszą czytać kodu, to w wielu aplikacjach języki wysokiego poziomu, jak Python czy Ruby, przestaną mieć sens. Zwycięzcą ma być Rust, bo jest szybki, ma dobre zabezpieczenia i daje agentom czytelne informacje o błędach. Luca wymienia też Blood, nowy język od twórców OpenCode z wbudowanymi narzędziami weryfikacji, oraz zerolang od Vercel, gdzie opisujesz wymagania w pliku markdown, a agent pisze od razu kod maszynowy, z pominięciem kompilatora. Spodziewa się wręcz szalonych przepisywań na języki, które mało kto z nas rozumie. Tu jestem najbardziej sceptyczny. Języki wysokiego poziomu to także biblioteki, ludzie na rynku i lata działającego kodu. Autor powołuje się na badania o przewadze Rust, ale w tekście, który dostałem, nie mówi, jakie to badania. A pominięcie kompilatora oznacza rezygnację z jednego z niewielu sprawdzających, który zawsze daje ten sam wynik.

Trzecia rzecz to przyznanie się do błędu. Dwa lata temu Luca przewidywał, że upowszechnią się product engineerowie i że juniorzy będą mieli kłopoty. Teraz uważa, że w drugiej sprawie się mylił właśnie z powodu pierwszej. Zakładał, że junior przychodzi głównie z umiejętnością kodowania, a wyczucie produktu nabywa później. Tymczasem ktoś może mieć zero lat doświadczenia w budowaniu aplikacji mobilnych i dziesięć lat używania najlepszych z nich. Z pomocą AI ten smak da się wykorzystać dużo wcześniej. Autor sądzi, że rynek pracy długo tego nie zauważy, więc zatrudnianie absolwentów będzie okazją. Kupuję to częściowo. Używanie dobrych produktów nie uczy jeszcze, dlaczego są dobre ani ile kosztowały ich kompromisy. Nie ma tu też nic o tym, jak junior ma nabrać osądu technicznego w zespole, który przestał czytać kod. Te dwie prognozy trochę sobie przeszkadzają.

**Key takeaways:**
- Zanim przestaniesz czytać kod, zbuduj kontrole, które sprawdzają każdą zmianę pod kątem cech, na których ci zależy.
- Pomiary wydajności najczęstszych akcji użytkownika można zamienić w testy z progami, które agent musi przejść.
- Teza, że Rust i języki bliższe sprzętowi wyprą języki wysokiego poziomu w wielu aplikacjach, to na razie zakład autora.
- Przy ocenie juniorów warto patrzeć na szerokość zainteresowań i wyczucie produktu, ale ktoś nadal musi ich nauczyć inżynierii.

**Why do I care:** Na frontendzie pomysł z testami wydajności da się wziąć od ręki: wybierz kilka interakcji, które użytkownik robi najczęściej, ustaw budżety i niech pipeline zatrzymuje regresje, obojętne czy zrobił je człowiek, czy agent. Do tego granice modułów pilnowane narzędziem, testy dostępności i testy kontraktów z backendem. Z czytania kodu nie rezygnowałbym jednak hurtem. Poluzuj przegląd tam, gdzie błąd jest tani i łatwo go cofnąć, a autoryzację, płatności i publiczne API oglądaj dalej. Rozmowę o przepisywaniu aplikacji na Rust, bo agentom tak wygodniej, odłożyłbym do czasu, aż ktoś pokaże, kto to będzie utrzymywał. No i zaplanuj, jak juniorzy w twoim zespole mają się uczyć, bo przegląd kodu był dotąd jedną z głównych dróg.

**Link:** [End of the year reflections ✨](https://refactoring.fm/p/end-of-the-year-reflections)
