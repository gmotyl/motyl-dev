---
title: "Trzy testy, zanim uwierzysz w prognozę od AI"
excerpt: "Pierwsze wyniki prognoz kursu Anthropic od siedmiu modeli, naiwne zgadywanie jako punkt odniesienia i wpadka z odpowiedziami leżącymi w zasięgu agenta."
publishedAt: "2026-12-29"
slug: "trzy-testy-zanim-uwierzysz-w-prognoze-od-ai"
hashtags: "#kilo #ai #llm #agents #testing #security #generated #pl"
source_pattern: "Kilo"
---

## Trzy testy, zanim uwierzysz w prognozę od AI

**TLDR:** Autor rozlicza prognozy kursu Anthropic, które w listopadzie zebrał od siedmiu modeli. Na dwóch z trzech minionych terminów wszystkie przegrały ze zgadywaniem, że kurs będzie równy cenie emisyjnej, czyli 83 dolarom. Proponuje trzy testy: zapisz prognozę przed wynikiem, porównaj ją z prostym zgadywaniem i sprawdź, co model przeczytał.

**Summary:** Wyobraź sobie poniedziałkowe spotkanie. Na slajdzie stoi liczba od modelu, pod slajdem twoje nazwisko, a ktoś z końca stołu pyta, skąd to wiesz. "Model brzmiał pewnie" to słaba odpowiedź. Autor ma o tyle dobry materiał, że swoje liczby opublikował, zanim poznał wynik. Gemini 4 Neon, Claude Fable 5.2, GLM 5.3, Kimi K3.1 Pro, DeepSeek V4.1 Flash, Nemotron 3.5 Super VL i Qwen 3.8 Max dostały zadanie przewidzieć kursy zamknięcia na kilka dat. Każdy model działał dwa razy, a liczył się środek obu odpowiedzi. Prognozy z 19 listopada powstały rano, przed pierwszą transakcją, i nikt ich potem nie ruszał.

Pierwszego dnia wszystkie modele trafiły w granicach 6 procent. Na dwóch kolejnych terminach lepsza od każdego z nich była cena emisyjna, którą można przepisać z dowolnej wiadomości. W drugiej rundzie, 20 listopada rano, modele znały już zamknięcie z pierwszego dnia i tym razem wygrały. Myliły się o 5,4 do 8,4 procent, a powtórzenie czwartkowego kursu dawało 9,3 procent błędu. Ciekawsze są przedziały, które miały zawierać prawdziwą cenę z prawdopodobieństwem 80 procent. Na pierwszy dzień trafiło 14 z 14, a na 25 listopada już tylko 4 z 14. Dobrze skalibrowany przedział 80-procentowy powinien trafiać mniej więcej w ośmiu przypadkach na dziesięć. Tu raz wyszło za dużo, raz dużo za mało, przy czym wszystkie przedziały dotyczą jednej spółki, więc nie są od siebie niezależne.

Najbardziej przydatna jest dla mnie historia wpadki. Autor uruchomił test od nowa, żeby uniknąć skażenia danych, ale nowe foldery skopiował z wersji, w której leżało już osiem prognoz i szkic wpisu. Agent prowadzący test zapewnił, że każdy folder jest czysty. Dopiero drugi agent znalazł cudze odpowiedzi i zgłosił to przed południem. Modele miały polecenie czytać jeden plik i nic więcej, tylko że polecenie w prompcie niczego nie blokuje. Dzięki zapisom sesji w Kilo dało się to sprawdzić: w 14 ocenianych uruchomieniach każdy model czytał plik z faktami, czasem też własną odpowiedź, ale żaden nie otworzył prognozy innego. W drugiej rundzie fakty trafiły prosto do promptu, narzędzia były zablokowane, a logi pokazały zero wywołań. Zalecenia są proste. Pusty folder dla każdego uruchomienia, domyślna odmowa dla zbędnych narzędzi, próba uprawnień przed właściwym testem i lektura logu przed publikacją.

Został jeszcze termin 31 grudnia. Modele podały od 101,50 do 122,50 dolara, a 24 grudnia kurs zamknął się na 157,05. Przy takiej cenie wszystkie pomyliłyby się o co najmniej około 22 procent i wszystkie pobiłyby zgadywanie 83 dolarów. To pokazuje coś, czego autor nie rozwija. Wynik porównania zależy od tego, gdzie akurat stoi kurs w dniu rozliczenia, więc kilka dat jednej akcji niewiele mówi o umiejętnościach modelu. Sam autor przyznaje, że dwa uruchomienia na jednej spółce nie pozwalają ułożyć rankingu. Brakuje mi też dyskusji o wyborze punktu odniesienia. W pierwszej rundzie jest nim cena emisyjna, w drugiej wczorajszy kurs, a ten wybór trzeba uzasadnić i ustalić z góry, inaczej łatwo dobrać sobie przeciwnika.

**Key takeaways:**
- Ukryj ostatnie tygodnie danych, poproś o prognozę i zapisz ją z datą, zanim sprawdzisz wynik.
- Oceniaj model obok najprostszego zgadywania, które umiesz obronić, na przykład ostatniej ceny albo sprzedaży z poprzedniego miesiąca.
- Ograniczaj dostęp uprawnieniami narzędzi, bo instrukcja w prompcie nie jest zabezpieczeniem.
- Zajrzyj do logu sesji i sprawdź, jakie pliki model otworzył.

**Why do I care:** Nie prognozuję akcji, ale ten sam błąd łatwo popełnić przy ewaluacji agentów w repozytorium. Jeśli w katalogu roboczym albo w historii Git leży gotowe rozwiązanie, a agent ma dostęp do odczytu i powłoki, to wynik testu nic nie znaczy, choćby prompt grzecznie prosił o niezaglądanie. Zanim porównam dwa modele na zadaniu z naszego kodu, chcę czystego środowiska, listy dozwolonych narzędzi i logu do wglądu. Chcę też linii bazowej, bo jeśli prosty codemod albo szablon robi to samo, to rozmowa o wyborze modelu jest przedwczesna. I nie brałbym zapewnienia agenta, że jest czysto, za dowód.

**Link:** [Three Checks Before You Trust an AI Forecast](https://blog.kilo.ai/p/three-checks-before-you-trust-an)
