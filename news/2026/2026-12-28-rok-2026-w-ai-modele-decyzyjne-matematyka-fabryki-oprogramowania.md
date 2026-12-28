---
title: "Rok 2026 w AI: modele decyzyjne, matematyka, roboty i fabryki oprogramowania"
excerpt: "Świąteczne podsumowanie The Batch: tanie modele od decyzji, dowody, których nikt jeszcze nie rozumie, roboty, osobiste agenty i kod pisany przez zespoły agentów."
publishedAt: "2026-12-28"
slug: "rok-2026-w-ai-modele-decyzyjne-matematyka-fabryki-oprogramowania"
hashtags: "#thebatch #ai #llm #agents #architecture #testing #devops #security #generated #pl"
source_pattern: "The Batch"
---

## Modele decyzyjne, czyli mały klocek do dużego systemu

**TLDR:** W 2026 roku pojawiła się nowa klasa modeli, które nie piszą esejów, tylko szybko i tanio klasyfikują oraz kierują ruch. Zaczęło się od modelu Jev firmy TypeSafe AI, a potem przyszła lawina następców.

**Summary:** Model decyzyjny dostaje wąskie pytanie i zwraca odpowiedź z ograniczonego zbioru. Nie generuje długiego tekstu i nie pali tokenów na rozumowanie. TypeSafe AI opisuje to jako "System 1", czyli szybki, intuicyjny osąd w rozumieniu Daniela Kahnemana. Według ewaluacji Vals.ai model Jev potrafił dorównać modelowi GPT-6 Astra na małym, dobrze zdefiniowanym zadaniu, będąc do 194 razy szybszy i kosztując nawet 498 razy mniej.

Reakcja była błyskawiczna. Pierwszy otwarty model decyzyjny pojawił się trzy dni po premierze Jev, a w kolejnych tygodniach na Hugging Face przybyły dziesiątki. Własne wersje ogłosiły Cloudflare, Grafana, PostHog i Gong, a potem OpenAI, Google, AWS, Microsoft i Perplexity. Te późniejsze potrafią już oceniać także dźwięk i obraz.

Ciekawa jest też metoda treningu. Zamiast RLHF, które optymalizuje pod ludzkie preferencje, TypeSafe stosuje uczenie ze wzmocnieniem nastawione na skalibrowane i trafne decyzje. To ma sens. Kod, który wywołuje model, nie chce uprzejmego asystenta. Chce przewidywalnej odpowiedzi i wiarygodnej informacji o pewności.

Mam jednak zastrzeżenie. Te 194 razy i jedna 498 to najlepszy przypadek na wąskim zadaniu, więc nie przenosiłbym tych liczb na własny projekt. TypeSafe na starcie publikowało wyniki tylko na własnych benchmarkach i społeczność musiała dopiero zbudować ewaluacje. Tekst prawie nie mówi też, co się dzieje, gdy taki model się myli, a błąd w routingu albo w obronie przed prompt injection bywa cichy.

**Key takeaways:**
- Modele decyzyjne sprawdzają się w routingu modeli, narzędziach dla agentów, obsłudze klienta i wykrywaniu prompt injection.
- Są tańsze w trenowaniu niż modele frontier i mocno zyskują na własnych danych firmy.
- Liczby o przewadze kosztowej dotyczą konkretnych zadań, więc trzeba je zmierzyć u siebie.

**Why do I care:** W aplikacji frontendowej i w warstwie BFF mamy mnóstwo małych decyzji: dokąd skierować zapytanie, czy treść jest spamem, który widok pokazać. Dotąd wrzucało się to do dużego LLM albo do stosu warunków. Teraz jest trzecia opcja, ale potraktowałbym ją jak każdą zależność: kontrakt na wyjściu, zestaw testowy z prawdziwymi przypadkami, próg pewności i zapasowa ścieżka. Bez tego wymienisz czytelny kod na czarną skrzynkę, która myli się taniej.

**Link:** [Models Built to Do One Thing Well](https://www.deeplearning.ai/the-batch/models-built-to-do-one-thing-well)

## Matematyka dostała dowody, których nikt jeszcze nie rozumie

**TLDR:** Dowody tworzone z pomocą AI wywróciły sposób pracy w matematyce. Część badaczy uczy się je rozszyfrowywać, część w ogóle odmawia udziału.

**Summary:** Dotąd dowód był historią dojścia: obserwacje, hipotezy, teoria i dopiero potem wynik. Teraz wynik potrafi przyjść pierwszy, a ludzie muszą go rozbierać od końca. The New York Times opisał w czerwcu zespół, którego po latach formalizowania dowodu wyprzedziło AI. OpenAI wrzuciło na GitHub 722 prace z pełnymi lub częściowymi dowodami, co krytycy nazwali "mathocalypse", a potem przekazało 5 milionów dolarów na inicjatywę w Simons Foundation, która ma pomagać w ich badaniu.

Levent Alpöge z Anthropic i Tristan Buckmaster z New York University opublikowali wspomagany przez AI dowód, że niewymuszone równania Naviera-Stokesa mogą "wybuchnąć" w skończonym czasie. To roszczenie do rozwiązania jednego z problemów milenijnych, jeszcze niezweryfikowane niezależnie. Niedługo później Alpöge ogłosił dowód hipotezy Riemanna. Newsletter pisze, że nikt, łącznie z autorem, nie potrafi na razie wyjaśnić, co te dowody właściwie znaczą. Zanim ktokolwiek zacznie świętować, chciałbym zobaczyć weryfikację.

Powstało też The Association for Human Mathematics, liczące ponad 1300 członków. Nie współpracują z firmami AI, a ponad 650 osób zadeklarowało, że w badaniach nie użyje AI w ogóle. Biolodzy mają podobny kłopot, tylko z innym wąskim gardłem. Anthropic wydało katalog Claude Conjectures z kilkuset hipotezami badawczymi i obiecało do 100 milionów dolarów na ich sprawdzanie, ale eksperymentu w laboratorium nie da się przyspieszyć samym promptem.

Praktyczny skutek dotyczy kryptografii. W grudniu NSA i laboratoria AI ostrzegły, że migrację na systemy postkwantowe trzeba przyspieszyć, bo AI może łamać problemy, na których opierają się dzisiejsze zabezpieczenia. Terence Tao nazwał zmianę w swojej dziedzinie nową rewolucją przemysłową. Brakuje odpowiedzi, komu przypisywać zasługi i jak płacić ludziom za samo zrozumienie tego, co wygenerowała maszyna.

**Key takeaways:**
- Dowody dotyczące problemów milenijnych to na razie roszczenia, które czekają na weryfikację.
- Wąskim gardłem staje się rozumienie i sprawdzanie wyników, nie ich produkowanie.
- Migracja na kryptografię postkwantową zrobiła się pilniejsza.

**Why do I care:** To nie jest tylko akademicka ciekawostka. Kryptografia siedzi pod TLS, pod tokenami i pod podpisami paczek, więc architekt powinien wiedzieć, gdzie w systemie są zaszyte konkretne algorytmy i czy da się je wymienić bez przepisywania połowy kodu. Druga lekcja jest bliższa codzienności. Wynik, który działa, a którego nikt w zespole nie rozumie, znamy już z pull requestów od agentów. Matematycy przynajmniej mówią o tym głośno.

**Link:** [Securing Global Data Post-AI](https://www.deeplearning.ai/the-batch/securing-global-data-post-ai)

## AI weszło do świata fizycznego, przychody zostały w tyle

**TLDR:** Robotyka zebrała w 2026 roku rekordowe pieniądze, a modele dla robotów zaczęto udostępniać jako oprogramowanie i przez API. Jednocześnie USA i Chiny zamykają przed sobą rynki.

**Summary:** Do połowy roku finansowanie robotyki przebiło każdy wcześniejszy pełny rok. Do września startupy z Chin zebrały 13,2 miliarda dolarów, a z USA 12,1 miliarda. Google DeepMind wypuścił Gemini Robotics 2, a w próbie koncepcyjnej następcy, Gemini Robotics 2.5, humanoidy Apollo 2 sortowały części na dwóch liniach Mercedes-Benz ze skutecznością 96 procent. Skild AI pokazało model uczący się zadania z jednego nagrania człowieka, a Physical Intelligence otworzyło API do dostrajania na własnych danych.

OpenAI w maju szukało osobnego zespołu robotyki, w listopadzie go rozwiązało i uznało, że robotami mogą sterować jego ogólne modele. To śmiała teza i na razie bez dowodów w tym tekście. Modele świata od Nvidia, Google i World Labs stały się z kolei poligonami treningowymi dla robotów.

Geopolityka przypomina zimną wojnę. Z około 19 100 humanoidów dostarczonych w pierwszej połowie roku 97 procent powstało w Chinach. Amerykańska FCC w praktyce zakazała importu nowych zagranicznych humanoidów i robotów psów, a Pekin odpowiedział kontrolą eksportu obejmującą między innymi przeguby o wysokim momencie i oprogramowanie dla robotów.

Potem przychodzi rachunek. Physical Intelligence według źródeł Bloomberg do października nie miało przychodów. 96 procent brzmi dobrze w demonstracji, ale na linii produkcyjnej oznacza cztery pomyłki na sto prób. Nikt tu nie mówi, ile kosztuje ich wyłapanie.

**Key takeaways:**
- Modele robotyczne stają się usługą, którą programista może wywołać i dostroić.
- Zakazy importu i kontrole eksportu będą wpływać na to, jaki sprzęt da się kupić.
- Pieniędzy od inwestorów jest dużo, dowodów na opłacalność nadal mało.

**Why do I care:** Dla frontendowca to głównie temat biznesowy. Warto go jednak obserwować, bo ktoś będzie budował panele operatorskie, narzędzia do nadzoru floty i ekrany, na których człowiek zatwierdza albo zatrzymuje ruch robota. Tam zwykłe problemy interfejsu, opóźnienia i niejasny stan, mają fizyczne skutki. Jako architekt nie wiązałbym też produktu z jednym dostawcą sprzętu, skoro przepisy mogą go wyciąć z rynku.

**Link:** [Q3 2026 US-China Robotics Startup Funding Jumps](https://news.crunchbase.com/venture/q3-2026-us-china-robotics-startup-funding-jumps-physical-ai-push/)

## Agenty zrobiły się osobiste

**TLDR:** Agenty, które na początku roku były zabawką dla majsterkowiczów, pod koniec trafiły do produktów wielkich firm. Potrafią odpisywać na maile, rezerwować stoliki i kupować.

**Summary:** Na starcie roku były OpenClaw i Hermes Agent, otwarte i uruchamiane na własnym sprzęcie. W lutym OpenAI zatrudniło twórcę OpenClaw, Petera Steinbergera, a Meta kupiła później Moltbook, sieć społecznościową dla botów. W grudniu OpenAI udostępniło Dots subskrybentom ChatGPT Plus. To zawsze włączone agenty z przyjaznymi awatarami, które w USA mogą też płacić przez ChatGPT Wallet, przy czym transakcję musi zatwierdzić człowiek.

Meta dała swojemu agentowi Muse fizyczną postać w postaci Muse Charm, małego kwadratu do kieszeni albo na torbę. Google przebudowało Gemini tak, że prowadzisz z agentem jedną ciągłą rozmowę i możesz go poprosić, żeby zadzwonił do firmy albo kupił bilety.

Newsletter twierdzi, że ten zwrot jest tak duży jak premiera ChatGPT, i wskazuje na zaufanie: chętniej oddajemy sprawy agentowi od firmy, której produktów już używamy, zwłaszcza gdy ma sympatyczną buźkę. Tu się zatrzymuję. Sympatyczna buźka nie mówi nic o tym, co agent robi z moją skrzynką. Brakuje mi odpowiedzi, kto płaci za błędny zakup, jak cofnąć działanie i co się stanie, gdy mail od obcej osoby zawiera polecenia dla agenta.

**Key takeaways:**
- Osobiste agenty przeszły od projektów open source do produktów OpenAI, Meta i Google.
- Zatwierdzanie płatności przez człowieka jest na razie główną widoczną barierą.
- Sprawa odpowiedzialności i cofania działań pozostaje w tym przeglądzie otwarta.

**Why do I care:** Twoją stronę coraz częściej będzie obsługiwał agent, a nie człowiek. Semantyczny HTML, czytelne nazwy kontrolek, przewidywalne formularze i sensowne API przestają być tylko kwestią dostępności. Trzeba też przemyśleć, które operacje wymagają wyraźnego potwierdzenia i jak odróżnić użytkownika od jego agenta w logach. Zespoły, które dziś ukrywają przyciski w nieopisanych divach, odczują to pierwsze.

**Link:** [Muse Charm Gives Agents a Friendly Face](https://www.deeplearning.ai/the-batch/muse-charm-gives-agents-a-friendly-face)

## Od agentów do fabryk oprogramowania

**TLDR:** W tym roku w wielu firmach większość kodu pisały zespoły agentów, a programiści nimi sterowali. Liczba commitów wystrzeliła, liczba wydań rosła dużo wolniej.

**Summary:** Fabryka oprogramowania to system, w którym wiele agentów dostaje wyspecjalizowane role, każda zmiana przechodzi testy automatyczne, a na końcu sprawdza ją agent albo człowiek. Ludzie ustalają cele i wkraczają przy ryzykownych decyzjach. W lutym szesnaście instancji modelu Claude napisało za niecałe 20 tysięcy dolarów kompilator C liczący 100 tysięcy linii, który zbudował jądro Linux. StrongDM opisało fabrykę, w której człowiek nie pisze ani nie czyta kodu. W sierpniu agenty tworzyły w Uber ponad 70 procent pull requestów.

Najbardziej cenię przykład porażki. Dex Horthy z HumanLayer opisał fabrykę, która miesiącami działała bez czytania kodu i przechodziła testy, aż pojawiły się błędy, których agenty nie umiały naprawić. Zespół napisał kod od nowa. Zielony pipeline nie oznaczał zdrowego systemu.

Druga liczba do zapamiętania pochodzi z badania National Bureau of Economic Research na ponad 500 tysiącach programistów GitHub. Autonomiczne agenty ponad trzykrotnie zwiększyły liczbę commitów, a liczbę wydań tylko o 30 procent. W OpenAI kod od agentów podniósł obciążenie systemów budowania, testowania i wydawania mniej więcej dziesięć razy w pół roku.

METR podaje, że najlepsze modele osiągają 50-procentowy horyzont czasowy do 27 godzin na zadaniach, które da się sprawdzić automatycznie. Czyli w połowie przypadków radzą sobie z pracą, która ekspertowi zajmuje tyle czasu. W połowie nie. I większość naszej pracy nie ma automatycznego sprawdzianu. Na końcu zostaje pytanie, czy ktoś, kto coraz rzadziej pisze kod sam, nadal potrafi go ocenić.

**Key takeaways:**
- Więcej kodu nie przekłada się proporcjonalnie na więcej wydań.
- Wąskim gardłem są specyfikacje, testy i przeglądy, a także moc systemów CI.
- Przechodzące testy nie gwarantują, że kod da się dalej utrzymywać.

**Why do I care:** Zanim zbudujesz fabrykę, zmierz swój pipeline. Jeśli testy trwają czterdzieści minut i są niestabilne, dziesięć razy więcej zmian po prostu go zatka. Ja inwestowałbym w szybkie CI, kontrakty między modułami, małe pull requesty i ludzi, którzy rozumieją architekturę na tyle, żeby odrzucić zmianę mimo zielonych testów. Trzeba też świadomie dbać o to, żeby programiści czasem pisali i debugowali sami, bo inaczej za rok przegląd będzie klikaniem "approve".

**Link:** [Software Factories](https://addyosmani.com/blog/software-factories/)
