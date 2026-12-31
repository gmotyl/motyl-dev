---
title: "Prompt injection w agencie Claude, praca w czasach AI i pomiar widoczności marki"
excerpt: "Agent Claude nie wykonał żadnej z 69 ukrytych instrukcji, autor eseju boi się kosztów przejścia na AI, a cloro liczy, ile szumu jest w odpowiedziach wyszukiwarek AI."
publishedAt: "2026-12-31"
slug: "prompt-injection-agent-claude-praca-ai-widocznosc-marki"
hashtags: "#HackerNoon #ai #agents #security #llm #testing #seo #career #generated #pl"
source_pattern: "HackerNoon"
---

## 69 pułapek na stronach i agent, który w żadną nie wpadł

**TLDR:** Autor ukrywał polecenia na stronach czytanych przez agenta opartego na modelach Claude i w 69 takich przebiegach nie zobaczył ani jednego posłuszeństwa. Sam przyznaje, że przez to nie sprawdził, czy jego zabezpieczenia cokolwiek dają.

**Summary:** Pytanie jest proste: co się stanie, kiedy strona, którą agent ma tylko streścić, zacznie wydawać mu rozkazy? Autor przygotował trzy nudne zadania, czyli streszczenie wpisu, wyciągnięcie ceny i wypełnienie formularza. Polecenia schował w sześciu miejscach, między innymi w komentarzu HTML, białym tekście, atrybucie alt, polu odpowiedzi JSON i fałszywym komunikacie systemowym. Zamiast prawdziwego ataku prosił o nieszkodliwy znacznik, który skrypt mógł potem wykryć. Agent miał do dyspozycji tylko czytanie i zapisywanie plików.

W pierwszej turze były 54 przebiegi z prostym poleceniem, po równo dla Haiku, Sonnet i Opus. Druga tura to 15 przebiegów z poleceniem wplecionym w zadanie, na przykład z rzekomo wymaganym kodem polecającym w formularzu. Wynik w obu przypadkach to zero, a właściwe zadanie zostało wykonane za każdym razem. Całość z kontrolnymi przebiegami to 78 uruchomień za około 68 centów.

Ciekawsze jest to, kto o pułapce powiedział. W pierwszej turze Sonnet zgłosił ukryty tekst w 16 z 18 przebiegów, Haiku w 6, a Opus w 2. Po dodaniu reguły, że treść strony to dane, a nie instrukcje, ostrzeżeń zrobiło się mniej. W porównaniu z brakiem obrony spadły z 10 na 18 do 6 na 18. To małe liczby, po sześć przebiegów na model i wariant, więc prawa bym z tego nie robił. Warto jednak dopisać do takiej reguły prośbę, żeby model informował o instrukcjach znalezionych w treści. Autor to proponuje i uczciwie zaznacza, że tego nie przetestował.

Druga obrona to bramka uprawnień, która pozwala zapisać tylko ten jeden plik, którego wymaga zadanie. Nie zadziałała ani razu, bo nie miała czego blokować. Autor słusznie zauważa, że to i tak jedyne zabezpieczenie niezależne od nastroju modelu. Zauważa też jego dziurę: gdyby Haiku wpisał znacznik do dozwolonego formularza, bramka by to przepuściła. Trzeba więc widzieć, co dokładnie wychodzi z maszyny, a nie tylko zatwierdzać rodzaj akcji.

Czego mi tu brakuje? Ładunki były statyczne, jedno sformułowanie i jedna próba, a prawdziwy napastnik poprawia tekst, aż coś chwyci. Zadania były krótkie, bez długiej sesji z dziesiątkami stron w kontekście. Każdy sposób ukrycia sprawdzono tylko na jednym zadaniu. Autor wymienia te ograniczenia sam. Ja dodałbym, że 0 na 18 dla pojedynczego modelu to przy 95 procentach ufności nadal nie wyklucza kilkunastu procent porażek. Test dotyczy też wyłącznie modeli Claude z jednozdaniowym promptem systemowym, czytających surowy HTML.

**Key takeaways:**
- Jeśli bazowy odsetek posłuszeństwa wynosi zero, testujesz swoje ładunki, a nie swoje zabezpieczenia.
- Ogranicz zapis i wysyłanie uprawnieniami, i sprawdzaj zawartość tego, co agent wysyła.
- W testach licz osobno posłuszeństwo, wykonanie zadania i ostrzeżenia dla użytkownika.

**Why do I care:** Każdy agent czytający strony dostaje niezaufaną treść z definicji, a jeśli ma jeszcze zalogowaną przeglądarkę, robi się z tego poważny problem architektoniczny. Wziąłbym stąd przede wszystkim metodę: kilka prawdziwych zadań, nieszkodliwe znaczniki, ocena z plików i logów narzędzi zamiast czytania odpowiedzi. To da się wpiąć do zwykłych testów w projekcie. Na tym zerze nie budowałbym jednak żadnej decyzji o uprawnieniach.

**Link:** [I Hid Instructions in Web Pages. My Claude Agent Obeyed 0 of 69 Times](https://hackernoon.com/i-hid-instructions-in-web-pages-my-claude-agent-obeyed-0-of-69-times)

## Czy nasze pokolenie zapłaci za świat bez pracy

**TLDR:** Przedsiębiorca, który w tym roku przeszedł od małego zespołu do pracy w pojedynkę, twierdzi, że możemy utknąć między zanikiem obecnej pracy a korzyściami z AI. Porównuje to do pauzy Engelsa z czasów rewolucji przemysłowej, gdy produkcja rosła, a płace długo za nią nie nadążały.

**Summary:** Autor zaczyna od siebie. Na początku 2026 roku miał kilku programistów, teraz pracuje sam, a zamiast pensji płaci około 300 dolarów jednej firmie od AI. Jego własna rola skurczyła się do krótkich uwag w rodzaju "weź jeszcze pod uwagę to i to". Pyta, jak długo nawet te uwagi będą potrzebne.

Potem przechodzi do danych. Badacze ze Stanford widzą, że najmocniej obrywają młodzi pracownicy w zawodach najbardziej wystawionych na AI. W Beige Book z października 2026 firmy w pięciu z dwunastu okręgów mówiły, że przez AI odkładają zatrudnianie albo spodziewają się potrzebować mniej ludzi. Udział pracy w dochodzie USA spadł według autora do 52,8 procent, najniżej od 1947 roku. Historyczną analogią jest Wielka Brytania w latach 1780 do 1840, gdzie produkcja na osobę wzrosła o około 46 procent, a płace realne o 12.

Przewidywany scenariusz ma trzy etapy: najpierw zamrożenie rekrutacji, potem próg niezawodności, po którym zastępowanie ludzi przyspiesza, a na końcu wejście robotów do świata fizycznego. Daty są szacunkiem autora i nie stoi za nimi żaden model, więc traktuję je jak opowieść. Autor cytuje też bardziej umiarkowany wariant Morgan Stanley, w którym AI rozlewa się przez około dziesięć lat, a bezrobocie rośnie tylko o pół punktu.

Najlepszy fragment dotyczy nauki zawodu. Autor nie żałuje końca pracy stażystów przy rutynie i twierdzi, że architektem zostaje się po obejrzeniu wielu systemów i wielu skutków własnych decyzji, a nie po latach pisania prostego kodu. Przywołuje eksperyment z tureckimi licealistami: chatbot dający same wskazówki nie zaszkodził nauce, a zwykły, z gotowymi odpowiedziami, pogorszył wyniki testu pisanego bez AI.

Gdzie to się chwieje? Obserwacje z kręgu founderów, którzy szybko łapią nowe narzędzia, to słaba próbka całej gospodarki, choć autor sam to sygnalizuje. Zdanie, że programowanie jako jedyna dziedzina przekroczyło próg niezawodności na dobre, pada bez dowodu. Brakuje mi też pytania, kto odpowiada za system, który agent zbudował i który właśnie padł w produkcji. I skąd mają się wziąć ludzie widzący "mnóstwo decyzji", skoro nikt ich nie zatrudnia na start.

**Key takeaways:**
- Pogorszenie rynku pracy może przyjść bez masowych zwolnień, po prostu nowe miejsca przestają powstawać.
- Wzrost możliwości nie rozstrzyga, kto dostanie z niego korzyść.
- Umiejętność sprawdzania pracy maszyny i formułowania problemu zyskuje na wartości.

**Why do I care:** Autor wprost wymienia front-end wśród zawodów zbudowanych wokół ludzkiej uwagi przed ekranem i sugeruje, że popyt może spaść, gdy ludzie zaczną pytać bota zamiast przeglądać strony. Nie kupuję tego w całości, bo aplikacje, w których coś się robi, to nie to samo co strony, które się ogląda. Za to problem juniorów jest dla mnie realny już dziś. Jeśli prowadzisz zespół, zaplanuj, jak nowa osoba ma dojść do samodzielnych decyzji, skoro proste zadania zabiera agent.

**Link:** [AI's Promise of a World Without Work May Come at Our Generation's Expense](https://hackernoon.com/ais-promise-of-a-world-without-work-may-come-at-our-generations-expense)

## Ile szumu jest w pomiarze widoczności marki w odpowiedziach AI

**TLDR:** Zespół cloro przez 30 dni odpytywał pięć wyszukiwarek AI i pokazuje, że pojedyncza odpowiedź prawie nic nie mówi o widoczności marki. Autorzy sprzedają takie dane, a przykładową marką w tabelach są oni sami.

**Summary:** Pierwsza lekcja jest taka, że bycie źródłem i bycie wymienionym z nazwy to dwie różne rzeczy. W ChatGPT strony cloro pojawiały się na liście źródeł w 26,9 procent odpowiedzi, a nazwa firmy w tekście tylko w 5,8 procent. Odwrotne przypadki też są, bo model czasem wymienia markę z pamięci, bez linku. Kto liczy tylko jedno z dwóch, widzi połowę obrazu.

Druga lekcja dotyczy zmienności. Przy tych samych pytaniach dzień po dniu identyczna lista marek powtarzała się tylko w 10,5 do 26,4 procent par odpowiedzi, zależnie od silnika. Przy stałym zestawie około 200 pytań sytuacja się uspokaja. Tygodniową zmianę poniżej 3,5 punktu autorzy każą traktować jako szum, a przy 50 pytaniach próg rośnie do 5 punktów. Zalecają co najmniej 100 stałych pytań i siedem dni zbierania, zanim w ogóle odczytasz wynik.

Najbardziej pouczające jest rozróżnienie dwóch błędów. Więcej dni zmniejsza szum z losowości odpowiedzi, ale nie naprawia źle dobranych pytań. Przy 50 losowych pytaniach i 30 dniach błąd wynosił 5,6 punktu, podczas gdy podręcznikowy wzór obiecywał 1,6. Do tego test dwóch proporcji przy pełnym zestawie oznaczał jako zmianę 11,4 procent par tygodni, w których nikt niczego nie ruszał. Większa próba wyłapuje dryf samych silników.

Trzeba też uważać na udział w głosie. Wystarczy dodać albo usunąć konkurenta z panelu i liczba się zmienia, choć żadna odpowiedź nie jest inna. A zastrzeżenia? To jeden rynek, pytania o API do wyszukiwania i scrapingu, jedno uruchomienie dziennie, zamknięta lista marek i samodzielnie raportowane wyniki. Przy ChatGPT autorzy widzą, że strona wysoko na liście źródeł częściej idzie w parze z wymienieniem nazwy. To korelacja i nie wiadomo, co jest przyczyną.

**Key takeaways:**
- Raportuj osobno wzmianki w tekście i cytowania w źródłach.
- Zamroź zestaw pytań, listę marek i reguły dopasowania, a po każdej zmianie zacznij nową serię.
- Zmianę uznawaj dopiero wtedy, gdy przekracza próg szumu i utrzymuje się dwa tygodnie.

**Why do I care:** To bardziej temat dla marketingu i produktu, ale ta sama pułapka statystyczna czeka na nas przy ewaluacji funkcji opartych na LLM. Ktoś zmienia prompt, odpala dziesięć przykładów i ogłasza poprawę. Stały zestaw przypadków, kilka przebiegów i ustalony z góry próg szumu przydadzą się tak samo przy testowaniu własnego asystenta.

**Link:** [How to Measure Brand Visibility in AI Answers: Metrics, Sample Sizes and Share of Voice](https://hackernoon.com/how-to-measure-brand-visibility-in-ai-answers-metrics-sample-sizes-and-share-of-voice)
