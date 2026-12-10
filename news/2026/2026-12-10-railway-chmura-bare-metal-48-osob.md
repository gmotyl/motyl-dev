---
title: "Railway: chmura na własnych serwerach, 48 osób i agenci jako większość użytkowników"
excerpt: "Jake Cooper opowiada, jak Railway zbudował własną infrastrukturę bare metal, dlaczego 70 procent użytkowników to agenci AI i czego nauczył go październikowy incydent."
publishedAt: "2026-12-09"
slug: "railway-chmura-bare-metal-48-osob"
hashtags: "#pragmaticengineer #railway #devops #architecture #rust #agents #security #startup #generated #pl"
source_pattern: "Pragmatic Engineer"
---

## Jak zbudować chmurę na własnych serwerach z zespołem poniżej 50 osób: Railway

**TLDR:** Gergely Orosz rozmawia z Jakiem Cooperem, założycielem Railway, firmy z ponad pięcioma milionami użytkowników i 48 pracownikami. Firma projektuje własne racki, uruchamia je zdalnie i twierdzi, że serwer zwraca się po dwóch i pół miesiąca.

**Summary:** Railway powstał w 2020 roku, kiedy Jake Cooper zgłosił się na listę zwolnień w Uberze i dostał wypowiedzenie. Wcześniej irytował go dashboard AWS, więc napisał narzędzie, które stawiało Postgresa przez REST API, a potem dorzucił Redisa i MySQL. Pierwsza obietnica firmy brzmiała, że każda baza ma być gotowa w mniej niż pięć sekund, i ta zasada szybkiej infrastruktury została do dziś.

Największa decyzja to przejście na własny sprzęt. Seria awarii w Google Cloud podsunęła Cooperowi pomysł własnych centrów danych, a członkowie zarządu uznali go za szalonego. Zwykle mówi się, że serwer zwraca się po czterech latach. Cooper policzył to dla cen sprzętu i stawek Railway i wyszło mu dwa i pół miesiąca. Przyznaje, że przy droższym sprzęcie ten czas się wydłużył, ale rachunek nadal się spina. Serwery działają bez inżynierów na miejscu, bo Railway sam zaprojektował racki, w których karta sieciowa, procesor, zasilacz i dyski są podwojone lub potrojone. Kiedyś inżynier wyzwał Coopera, żeby wyciągnął kabel z maszyny z ruchem produkcyjnym. Wyciągnął i nic się nie stało. Firma kupuje też moc w chmurze, gdy popyt wyprzedza dostawy sprzętu, a z niedoborem procesorów ma realny problem, bo ceny zmieniają się o 20 do 30 procent między wyceną a potwierdzeniem zamówienia.

Drugi wątek to agenci. Według Coopera 70 procent użytkowników Railway to agenci AI, a w styczniu było to 5 procent. Zarządzanie platformą przez Claude'a albo Cursora jest dziś częstsze niż klikanie w panelu. Pomaga forum wsparcia Central Station, zbudowane bardziej jak Stack Overflow niż system zgłoszeń. Odpowiedzi inżynierów dały bazę wiedzy o setkach tysięcy dokumentów, na której uczyły się modele. Cooper powtarza, że inferencja robi tokeny, tokeny robią kod, a kod trzeba gdzieś hostować.

Zespół stawia też na formalną weryfikację. Używa Stateright, TLA+ i Antithesis, a własny rozproszony system plików w Rust napisał z agentami i walidacją formalną. Pliki trafiają na NVMe, potem są potwierdzane przez kworum, a na końcu kopiowane do NAS. Cooper chciałby zacząć od Rusta i planuje usunąć Go z całego stosu w przyszłym roku, bo kompilator wyłapuje więcej klas błędów, co dobrze pasuje do pętli walidacji agenta. Z październikowego włamania wyniósł zasadę, żeby atakować samych siebie, łącznie z uruchamianiem zmodyfikowanych modeli na własnym kodzie przed napastnikami, oraz publikować szczegółowe raporty. Do tego dochodzi sześciotygodniowy onboarding, brak pracy w weekendy i nielimitowane wydatki na AI. Cooper uważa, że systemy w firmach hiperwzrostu żyją dziś 6 do 9 miesięcy zamiast 18, a testy są praktycznie darmowe. Za wyróżnik dobrych inżynierów uznaje gust, strukturę i sprawczość.

**Key takeaways:**
- Własne serwery zwracają się według Coopera po 2,5 miesiąca, choć drożejący sprzęt wydłuża ten czas.
- 70 procent użytkowników Railway to agenci AI, a w styczniu było to 5 procent.
- Firma weryfikuje systemy formalnie (TLA+, Stateright, Antithesis) i planuje przejście z Go na Rust.
- Po incydencie z października Railway sam atakuje własny kod i publikuje szczegółowe raporty.

**Why do I care:** Łatwo się zachwycić, ale to rozmowa z założycielem o jego własnej firmie, więc liczby takie jak 2,5 miesiąca czy 70 procent agentów warto traktować jako deklaracje, bez niezależnego sprawdzenia. Brakuje tu kosztu błędu: co się dzieje, gdy sprzęt zdrożeje o kolejne 30 procent, a klienci przywykli do taniej platformy. Dla architekta najciekawsze jest co innego. Jeśli większość ruchu w narzędziach infrastrukturalnych idzie od agentów, to dokumentacja, API i komunikaty błędów są dziś produktem dla maszyn, a dopiero potem dla ludzi. Frontendowcy powinni zadać sobie pytanie, co to znaczy dla panelu, który po cichu przestaje być głównym interfejsem. Wątek o skróceniu życia systemów do 6 do 9 miesięcy też daje do myślenia przy decyzjach o abstrakcjach, które miały służyć pięć lat.

**Link:** [Building a bare-metal cloud provider with 48 people: Railway](https://newsletter.pragmaticengineer.com/p/building-a-bare-metal-cloud-provider)
