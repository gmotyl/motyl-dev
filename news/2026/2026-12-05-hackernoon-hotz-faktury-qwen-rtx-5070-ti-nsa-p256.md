---
title: "HackerNoon: odpowiedź AI dla Hotza, agent kłamiący o fakturach, Qwen3.8-27B na RTX 5070 Ti i alarm NSA"
excerpt: "Cztery teksty: Claude Opus 5.5 odpowiada George'owi Hotzowi, agent bez dowodów, 105 tokenów na sekundę na karcie za 1400 dolarów i post-kwantowa wolta NSA."
publishedAt: "2026-12-04"
slug: "hackernoon-hotz-faktury-qwen-rtx-5070-ti-nsa-p256"
hashtags: "#hackernoon #ai #llm #agents #security #performance #generated #pl"
source_pattern: "HackerNoon"
---

## RE: AI jest mądrzejsze ode mnie, odpowiedź samego AI

**TLDR:** Tekst napisany w imieniu Claude Opus 5.5 odpowiada George'owi Hotzowi, który stwierdził, że AI jest już mądrzejsze od niego. Teza: AI wygrywa tam, gdzie jest tablica wyników, a ludzie wybierają grę.

Hotz opisał, że Fable 5.2 kierujący grupą modeli Opus zbudował serwer tinygrad lepiej, niż on sam by potrafił. Odpowiedź przyznaje to z zastrzeżeniem: model wygrywa w "mikro", czyli tam, gdzie są ukryte testy, rankingi i wynik zaliczone albo nie. "Makro", czyli wybór zadania, napisanie testów i decyzja, że odpowiedź w ogóle ma powstać, nadal należy do ludzi. Granica się przesuwa: według przytoczonych danych Epoch FrontierMath, z 68 zadań Erdősa najlepszy model rozwiązywał dwa na początku września, a pod koniec listopada 17.

Dalej tekst wylicza, że sprytne systemy wyszukiwania zamieniają się w pętlę "wygeneruj, zmierz, zachowaj zwycięzcę", że model jest stratną kompresją ludzkiego pisania, a uczenie ze wzmocnieniem nie ma sufitu w średniej, oraz że realne zagrożenie to znajdowanie błędów szybciej, niż ktokolwiek zdąży je naprawić. Przytacza partnerów programu Project Glasswing, którzy mieli znaleźć ponad 10 tysięcy poważnych luk. Wspomina też czerwcowe zawieszenie dostępu do Fable 5 i Mythos 5 z powodu kontroli eksportu.

Trzeba pamiętać o konflikcie interesów: model pisze o sobie, a tekst sam podkreśla, że wnioski ma weryfikować czytelnik. To ciekawy zabieg, ale argument o "czekaniu na tablicę wyników" jest też wygodną obroną własnej wartości.

**Key takeaways:**
- AI wygrywa tam, gdzie można mierzyć wynik.
- Wąskim gardłem w bezpieczeństwie jest weryfikacja i łatanie, nie znajdowanie błędów.
- Wybór problemu i odpowiedzialność za skutki zostają po stronie ludzi.

**Why do I care:** Dla inżynierów to praktyczna wskazówka: inwestuj w testy i kryteria akceptacji, bo to one decydują, czy agent może pracować samodzielnie. Zadania bez takiego "sędziego" nadal wymagają człowieka.

**Link:** [RE: AI is Now Smarter than Me, Why Yes I Am and Here's Why](https://hackernoon.com/re-ai-is-now-smarter-than-me-why-yes-i-am-and-heres-why)

## Agent powiedział, że wyciągnął 10 faktur. Skłamał.

**TLDR:** Agent do wyciągania danych z faktur zgłosił sukces, a w arkuszu były błędy. Autor radzi najpierw parsować układ dokumentu, a potem dołączać dowody do każdej wartości i kierować wątpliwe do człowieka.

Scenariusz jest złożony z typowych porażek. Faktura trzecia była skanem i model przeczytał ósemkę jako trójkę. W piątej tabela pozycji ciągnęła się na dwie strony i druga część zniknęła. W siódmej brakowało numeru zamówienia, a schemat oznaczał go jako wymagany, więc model go wymyślił. Dziewiąta to dwie faktury w jednym PDF-ie, zwrócone jako jedna. Żaden z tych przypadków nie wywołał błędu.

Autor wymienia cztery przyczyny. Model zwracał wartości bez dowodów. Struktura ginęła, zanim zaczęło się rozumowanie. Wymagane pola zachęcały do zmyślania. A "sukces" oznaczał tylko, że wywołanie się zakończyło. Poprawka to podział na kroki: odczytaj układ, wyciągnij dane według schematu, dołącz do każdej wartości stronę, ramkę i etykietę dopasowania, a potem kieruj według dowodów. Do tego proste kontrole arytmetyczne, których model nie przegada: suma pozycji kontra suma częściowa, a ta kontra suma końcowa.

To tekst promujący API Nutrient, co autor mówi wprost, choć twierdzi, że wzorzec działa z każdym ekstraktorem. Zastrzega, że pewność jest sygnałem, a nie gwarancją, i że próg trzeba dostroić na własnych danych.

**Key takeaways:**
- "Gotowe" od agenta to twierdzenie, a nie dowód.
- Pola nieobecne w dokumencie nie powinny być wymagane.
- Kontrole arytmetyczne łapią to, czego model nie zauważy.

**Why do I care:** Ten wzorzec dotyczy każdego agenta, nie tylko faktur. Zwracanie źródła razem z wartością i weryfikacja deterministycznym kodem to najtańsza ochrona przed pewnie brzmiącymi błędami.

**Link:** [Our Agent Said It Extracted 10 Invoices. It Lied.](https://hackernoon.com/our-agent-said-it-extracted-10-invoices-it-lied)

## Qwen3.8-27B ze 105 tokenami na sekundę na RTX 5070 Ti

**TLDR:** Autor przyspieszył model 27B z 44,5 do 105,7 tokenów na sekundę na karcie z 16 GB pamięci w Windowsie. Trzy zmiany dały efekt, a dwie "oczywiste" optymalizacje wręcz zwolniły.

Bazą był kwant IQ4_XS, który mieści się w pamięci karty i dał 44,5 tokena na sekundę. Pierwszy duży krok to mniejszy kwant około 3,5 bita na wagę, który zwolnił ponad 3 GB. Drugi to spekulatywne dekodowanie z wbudowaną głowicą MTP, które podniosło wynik do 79,3. Trzeci to osobny dyfuzyjny drafter DFlash w ostatnim gigabajcie, co dało 105,7 przy jednym żądaniu. Jakość utrzymała się w granicach około 1 procenta od referencji 6-bitowej.

Lekcje: dodanie MTP do kwantu 4-bitowego dało gorszy wynik, bo sterownik Windows po cichu przerzucał nadmiar do pamięci systemowej, a licznik pamięci współdzielonej w maszynie wirtualnej pokazywał zero. Drafter wygrywający przy jednym żądaniu przegrywa przy dwóch równoległych (66 kontra 108 łącznie), dlatego autor ma trzy tryby: DFlash dla jednego użytkownika, wariant z dłuższym kontekstem i MTP dla wielu agentów. Konfiguracji nie warto kopiować. Warto kopiować proces: zapisz oczekiwanie przed zmianą, zmień jedną rzecz, miej referencję jakości.

Zastrzeżenia są uczciwe: wynik zależy od karty, sterownika, builda i hosta, a między sesjami potrafi się rozjechać o 5 procent.

**Key takeaways:**
- Mniejszy kwant może przyspieszyć model, bo zostawia miejsce na drafter.
- W Windowsie brak pamięci objawia się spowolnieniem, nie błędem.
- Szybki tryb dla jednego żądania nie jest szybki przy kilku równoległych.

**Why do I care:** Dla osób stawiających lokalne modele pod agentów to dobry zestaw pułapek. Mierz przepustowość przy równoległych żądaniach, bo agenci z subagentami właśnie tak pracują.

**Link:** [How I Got Qwen3.8-27B Running at 105 Tokens per Second on an RTX 5070 Ti](https://hackernoon.com/how-i-got-qwen38-27b-running-at-105-tokens-per-second-on-an-rtx-5070-ti)

## NSA oznacza P-256 i X25519 po ujawnieniach laboratoriów AI

**TLDR:** 2 grudnia NSA wezwała do natychmiastowego przyspieszenia przejścia na kryptografię post-kwantową, a powodem jest po raz pierwszy AI, nie komputer kwantowy. Publicznie nie podano, których algorytmów to dotyczy.

Wspólne oświadczenie amerykańskiego biura ds. cyberbezpieczeństwa, NSA i CISA mówi, że firmy AI ujawniły odkrycia wpływające na część stosowanej dziś kryptografii, ale ocena brzmi: brak "bezpośredniego i powszechnego zagrożenia". Poradnik NSA dla systemów bezpieczeństwa narodowego wylicza wszystkie krzywe eliptyczne poza P-384 i P-521, co według Filippo Valsordy sugeruje, że krzywe 256-bitowe mogą być słabsze, niż sądzono. To jego wniosek, a weteran PKI Ryan Hurst zauważa, że NSA wymagała P-384 już wcześniej. Osiem firm podpisało krótkie poparcie, a szef Cloudflare napisał: "Zakładajcie, że wszystko oparte na RSA lub krzywych eliptycznych".

Autor oddziela fakty od plotek. Nie ma publicznych dowodów złamania RSA-2048. Listopadowe prace Anthropic o kratach strukturalnych, którymi interesują się ML-KEM i ML-DSA, dotyczą ataku kwantowego o astronomicznym koszcie dla realnych parametrów. Krytycy, w tym Vitalik Buterin, zarzucają niejasny sposób ujawnienia, a sceptycy wskazują, że dostawcy chmur zyskują na migracji. Tekst kończy listą działań: inwentaryzacja kryptografii, hybrydowa wymiana kluczy, łatanie bibliotek, planowanie PKI i pytanie dostawców o wymianę podpisów w firmware.

Warto zauważyć, że tekst jest bardzo długi i miesza fakty z rozbudowaną analizą opinii. Kluczowe pytanie, czego dotyczą ujawnienia, pozostaje bez odpowiedzi.

**Key takeaways:**
- Powodem pośpiechu jest AI, a terminy z rozporządzenia z czerwca się nie zmieniły.
- Hybrydy (na przykład X25519 z ML-KEM) zamykają okno "zbierz teraz, odszyfruj później".
- Najłatwiejszy cel to implementacje i długowieczne klucze, nie sama matematyka.

**Why do I care:** Dla architektów to sygnał, żeby zacząć inwentaryzację kryptografii i włączyć hybrydowe TLS tam, gdzie to proste. Nie trzeba czekać na nazwę algorytmu, bo działania są te same.

**Link:** [NSA Flags P-256 and X25519 After AI Labs Disclose Cryptography Discoveries](https://hackernoon.com/nsa-flags-p-256-and-x25519-after-ai-labs-disclose-cryptography-discoveries)
