---
title: "TechTiff: lunchbox jako recepcja dla asystenta AI"
excerpt: "Autorka zbudowała na Raspberry Pi 5 i z narzędziem Codex lunchbox, który pokazuje pocztę oraz zadania i nagradza ich odhaczanie cyfrowym lunchem."
publishedAt: "2026-12-26"
slug: "techtiff-lunchbox-cyberdeck-raspberry-pi-codex"
hashtags: "#techtiff #ai #agents #raspberry-pi #productivity #security #generated #pl"
source_pattern: "TechTiff"
---

## Twoje AI potrzebuje recepcji

**TLDR:** Autorka TechTiff zrobiła z lunchboxa mały komputer, który pokazuje liczbę maili, spotkania i listę zadań. Za wykonaną pracę dostaje w aplikacji kawę, kanapkę, jabłko i ciastko, a kod i grafiki przygotował Codex.

Zaczęło się od znudzenia nudnymi mailami i od zestawu z Raspberry Pi, który autorka dostała od OpenAI w programie Codex Physical Builds. Warto o tym pamiętać przy czytaniu, bo to producent narzędzia dostarczył sprzęt. Pomysł jest prosty. Otwierasz lunchbox i widzisz, co na ciebie czeka. Każde skończone zadanie dolewa kawy do termosu, pusta skrzynka daje kanapkę, a przygotowanie do spotkań jabłko. Zamknięta lista zadań to ciastko. Spakowany lunch przedłuża serię dni z rzędu. Jest też książka przepisów z powtarzalnymi czynnościami, na przykład przygotowaniem agendy, a do całości można mówić.

W środku siedzi Raspberry Pi 5 z ekranem dotykowym Touch Display 2, płytką z mikrofonem ReSpeaker Lite, głośnikiem, kartą microSD i powerbankiem. Autorka wycenia taki zestaw na 170 do 245 dolarów, a sam lunchbox kupuje się osobno. Nigdy wcześniej nie składała komputera, więc założyła okulary Meta i pozwoliła, żeby Meta AI patrzyło na te same części i prowadziło ją przez montaż. To mi się podoba bardziej niż sama grywalizacja. Ręce masz zajęte kablami, więc instrukcja głosowa, która widzi to co ty, ma tu konkretny sens.

Oprogramowanie powstało w rozmowie z narzędziem Codex. Dobierało części, napisało aplikację, zaprojektowało interfejs i grafiki, a potem pomogło naprawić głośnik, który zaczął gadać na pełnej głośności. Skrypt łączy aplikację ze skrzynką, kalendarzem i listą zadań. Mowę na tekst zamienia Whisper, a odpowiedzi czyta Piper, oba lokalnie na urządzeniu. Autorka proponuje też szablon polecenia: podajesz posiadany komputer i części, opisujesz, co ma robić i jak wyglądać, i prosisz model o pytania przed rozpoczęciem pracy. Ta ostatnia prośba to najlepsza rada w całym tekście.

Na koniec model Claude zaprojektował obudowę do druku 3D pod te konkretne części, z pochylonym ekranem i miejscem na termos, i przeprowadził symulację wytrzymałości uchwytu. Uchwyt przeszedł. Obudowa nie została jednak wydrukowana, a część wymiarów to szacunki, co autorka sama przyznaje. Zielony wynik symulacji na zgadywanych wymiarach niewiele mi mówi.

Mocniej przeszkadza mi to, co tekst pomija. Lokalne rozpoznawanie mowy brzmi prywatnie, ale urządzenie ma dostęp do poczty i kalendarza, a w opisie nie ma słowa o tym, gdzie leżą tokeny, jaki zakres uprawnień dostał skrypt i co się stanie, gdy ktoś wyniesie lunchbox z biura. Nie wiemy też, co z treścią, którą podczas montażu i budowy widziały usługi w chmurze. Druga sprawa to sama nagroda. Kanapka za pustą skrzynkę premiuje opróżnianie skrzynki, także przez pośpieszne archiwizowanie maila, który wymagał pół godziny myślenia. I nie ma żadnej informacji, czy po miesiącu ta zabawa nadal działa, ani jak długo sprzęt wytrzymuje na powerbanku.

**Key takeaways:**
- Zacznij od jednej konkretnej czynności, którą urządzenie ma wykonywać, a dopiero potem kupuj części.
- Aplikacja w samodzielnej wersji z przykładowymi danymi jest na GitHub i działa na zwykłym komputerze, bez Raspberry Pi i bez podłączania kont.
- Przed podpięciem prawdziwej skrzynki sprawdź, jakie uprawnienia ma skrypt i gdzie trzyma dane logowania.
- Projekt obudowy nie przeszedł próby wydruku, więc zmierz własne części.

**Why do I care:** Frontendowiec zobaczy tu tani poligon dla interfejsu, który łączy dotyk, głos i jeden mały ekran, a taki projekt da się z agentem postawić w weekend. Architekta powinno interesować co innego. Hobbystyczna zabawka z dostępem do firmowej poczty to nowy klient w systemie, często bez przeglądu uprawnień, aktualizacji i właściciela. Jeśli głosem można dopisywać zadania i uruchamiać przepisy, to prędzej czy później ktoś pozwoli agentowi czytać treść maili, a wtedy trzeba myśleć o prompt injection. Ja bym to zbudował, ale na osobnym koncie i z dostępem tylko do odczytu.

**Link:** [Your AI Needs a Front Desk](https://techtiff.substack.com/p/raspberry-pi-cyberdeck)
