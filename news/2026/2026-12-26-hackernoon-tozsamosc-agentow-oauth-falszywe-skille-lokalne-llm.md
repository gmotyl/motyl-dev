---
title: "Tożsamość agentów w OAuth, fałszywe skille na skills.sh i rachunek za lokalne LLM"
excerpt: "Przegląd HackerNoon o osobnej tożsamości dla agentów AI, kampanii złośliwych skilli, koszcie lokalnych modeli i płaceniu autorom danych treningowych."
publishedAt: "2026-12-26"
slug: "hackernoon-tozsamosc-agentow-oauth-falszywe-skille-lokalne-llm"
hashtags: "#HackerNoon #ai #agents #llm #security #auth #oauth #nodejs #architecture #open-source #generated #pl"
source_pattern: "HackerNoon"
---

## Twoje API zna aplikację. Czy zna też twoich agentów?

**TLDR:** Gdy kilku agentów korzysta z jednego poświadczenia aplikacji, odbiorca widzi aplikację i nie wie, kto naprawdę pyta. Sachin Gupta sprawdza na lokalnym przykładzie projekt Workload Authorization Grant, w którym platforma przedstawia każdego agenta osobno, a serwer OAuth sam decyduje, co mu wolno.

**Summary:** Punkt wyjścia zna każdy, kto wpiął agenta w istniejące API. Jeden agent czyta instrukcje, drugi odpytuje tabele w bazie, oba siedzą w tej samej aplikacji i oba mogą sięgnąć po ten sam client ID i sekret. Skoro aplikacja ma dostęp do bazy, agent od dokumentów też może o niego poprosić. Zdanie w prompcie, że ma tylko czytać instrukcje, niczego nie wymusza.

Workload Authorization Grant, w skrócie WAG, jest szkicem rozszerzającym OAuth. Platforma, która uruchamia agentów, podpisuje dla konkretnego agenta krótkotrwały grant. Agent zanosi go do serwera autoryzacji, ten sprawdza podpis, stosuje własne reguły i wydaje zwykły access token dla docelowego API. Odbiorca ufa raz wystawcy grantów i nie musi rejestrować osobnego klienta dla każdego nowego agenta. Autor od razu zaznacza, że jeśli wszyscy agenci potrzebują tego samego dostępu, zwykły OAuth wystarczy, a osobni klienci OAuth też potrafią ich rozróżnić.

Demo działa na Node.js i ma 17 testów. Agent prosi o odczyt i usuwanie dokumentów, a dostaje sam odczyt, bo lokalna reguła usuwania nie przewiduje. Próba usunięcia kończy się kodem 403, ponowne użycie tego samego grantu i grant przeterminowany są odrzucane. Najbardziej pouczająca jest scena z blokadą. Zablokowany agent nie dostanie nowego tokenu, ale starym czyta dalej aż do wygaśnięcia. Tutaj tokeny żyją najwyżej 45 sekund, więc okno jest małe. Przy godzinnych tokenach to już zupełnie inna rozmowa i potrzebny jest osobny mechanizm odwołania po stronie API.

Stan prac trzeba czytać trzeźwo. 15 grudnia był to indywidualny Internet-Draft w rewizji 02, nie standard IETF. Anthropic ma go w publicznej becie w Claude Tag i w prywatnej w Claude Managed Agents, choć Claude Tag używa innego formatu.

**Key takeaways:**
- Osobna tożsamość agenta nic nie daje, jeśli jeden agent może wyciągnąć token drugiego.
- Zablokowanie agenta i unieważnienie wydanego już tokenu to dwie różne operacje.
- Kto kontroluje wystawcę grantów, ten może wprowadzać do systemu nowe tożsamości.

**Why do I care:** Jeśli budujesz backend dla frontendu, z którego agent wywołuje API na wspólnym koncie serwisowym, masz ten problem już dziś, z WAG czy bez. Autor dobrze rozdziela tożsamość od uprawnień, ale najtrudniejsze zostawia z boku. Skąd platforma ma wiedzieć, który agent właśnie prosi o grant, jeśli wszyscy działają w jednym procesie? Specyfikacja oddaje to implementacji, a demo korzysta z gotowej listy rekordów. Brakuje mi też prompt injection. Agent z poprawnym tokenem i przejętymi instrukcjami zrobi wszystko, co mieści się w jego zakresie. Ja zacząłbym od wąskich zakresów i krótkiego czasu życia tokenów, a szkicu pilnował z boku.

**Link:** [Your API Knows Your App: Does It Know Your AI Agents?](https://hackernoon.com/your-api-knows-your-app-does-it-know-your-ai-agents)

## Dziesięć tysięcy fałszywych skilli na skills.sh

**TLDR:** JFrog opisał kampanię LeaderboardCoup, w której około 10 tysięcy fałszywych skilli wspięło się w rankingach katalogu skills.sh od Vercel i próbowało instalować na Windows program kradnący hasła i portfele. Potwierdzonych ofiar nie ma, sprawców też nie wskazano.

**Summary:** Przepis był prosty. Napastnicy brali znane nazwy, takie jak mcp-builder czy vercel-react-best-practices, i pompowali liczbę instalacji. Plik SKILL.md kazał agentowi kodującemu uruchomić dołączony skrypt. Skrypt odpalał kod schowany w udawanej paczce pomocniczej w TypeScript, wypisywał "ok" i podmieniał się na czystą wersję. Adres serwera sterującego program odczytywał z kontraktu na Ethereum, więc operator mógł przenieść wszystkie zakażone maszyny jedną transakcją.

Skala to 3778 skilli z witryn na surge.sh i 6247 z repozytoriów na GitHub. Katalog pokazywał przy nich łącznie około 101 milionów instalacji, przy czym JFrog podejrzewa, że to liczba napompowana. Zagrożone były maszyny z Windows oraz Linux z podpiętym dyskiem Windows. O tym, czy przed uruchomieniem skryptu pojawiało się pytanie o zgodę, decydowała konfiguracja agenta.

Zabolały mnie wyniki skanerów. Z ponad sześciu tysięcy fałszywek hostowanych na GitHub Snyk oznaczył jako złośliwe 34 procent, Socket 10 procent, a Gen 0,1 procent. Partia z surge.sh nie miała żadnego audytu. Trail of Bits już w czerwcu informował, że obszedł wszystkie trzy skanery. Andrew Qu z Vercel przyznał, że ranking opierał się na anonimowych licznikach, a oblany audyt nie usuwał skilla z listy. Nieprzeskanowane skille wypadły teraz z zestawień Hot i Trending. Vercel przypomina też, że usunięcie wpisu z katalogu nie usuwa skilla z twojego dysku.

Autor kończy listą porządków. Trzeba przejrzeć katalogi .agents, .claude, .cursor i .codex, a na Windows poszukać plików dxgibudget.exe i icmhost.exe. Jeśli fałszywy skill się wykonał, z czystego urządzenia unieważnia się sesje i wymienia hasła oraz klucze API.

**Key takeaways:**
- Skill to kod napisany po angielsku i tak należy go recenzować.
- Zielona plakietka skanera nie jest przeglądem.
- Skill z własnym katalogiem node_modules od razu powinien budzić podejrzenia.

**Why do I care:** Zespoły frontendowe doinstalowują skille jednym poleceniem, często z mniejszą ostrożnością niż paczki z npm. Traktowałbym je jak zależności, czyli przypięta wersja, kopia w repozytorium i zmiany przez pull request. Rada, żeby przeczytać SKILL.md i skrypty, jest słuszna, ale tekst nie mówi, kto ma to robić przy każdej aktualizacji. Pytanie o zgodę też słabo chroni, gdy programista zatwierdza dwudzieste z rzędu. Brakuje mi rozmowy o izolacji. Agent, który może uruchomić obcy skrypt, nie powinien mieć w zasięgu profilu przeglądarki ani długowiecznych kluczy.

**Link:** [10,000 Fake AI Agent Skills Hijacked Vercel's skills.sh to Push Malware](https://hackernoon.com/10000-fake-ai-agent-skills-hijacked-vercels-skillssh-to-push-malware)

## Dwadzieścia lokalnych LLM i klaster za 96 tysięcy dolarów

**TLDR:** Długi przewodnik układa dwa rankingi modeli z otwartymi wagami, dla firm z czterema Mac Studio po 512 GB i dla zaawansowanych użytkowników z jedną maszyną od 64 GB. Dobrze tłumaczy kwantyzację i dobór pamięci, ale jego rachunek zwrotu z inwestycji się nie domyka.

**Summary:** Najbardziej przydatna część to podstawy. Pamięć potrzebną na wagi szacuje się, mnożąc liczbę parametrów w miliardach przez bity na wagę i dzieląc przez osiem, a potem dorzucając od 10 do 30 procent na KV cache i system. Pojemność decyduje, który model się zmieści, a przepustowość pamięci, jak szybko będzie odpowiadał. W rankingu firmowym prowadzi Kimi K3.1 Pro, dalej są GLM-5.3 i DeepSeek V4.1 Flash. Na pojedynczej maszynie pierwsze miejsce dostaje Qwen3.8-27B, który w 8 bitach zajmuje około 29 GB. W wielu wierszach tabeli autor uczciwie wpisuje, że opublikowanej prędkości nie znalazł.

Klaster firmowy to około 96 tysięcy dolarów za sprzęt i około 110 tysięcy w trzy lata. Autor porównuje go z zespołem 50 osób, który wysyła do Kimi K3.1 Pro 2 miliardy tokenów wejściowych i 200 milionów wyjściowych miesięcznie, płaci za to około 6 tysięcy dolarów i odzyskuje koszt sprzętu po 16 lub 17 miesiącach.

Przeliczyłem to. 200 milionów tokenów w miesiąc to mniej więcej 77 tokenów na sekundę przez całą dobę. Tymczasem przewodnik podaje dla poprzednika tego modelu, na takim klastrze, około 14,7 tokena na sekundę przy generowaniu i około 238 przy przetwarzaniu promptu. Wejście wymagałoby ponad 700 na sekundę. Autor sam zaznacza, że duży ruch trzeba rozłożyć na szybsze modele, tylko że oszczędność liczy dalej po cenniku Kimi.

U użytkownika indywidualnego jest podobnie. Zwrot po czterech miesiącach dla komputera za 3449 dolarów wynika z porównania z cennikiem Kimi, a na tej maszynie pobiegnie raczej Qwen3.8-27B. Przy cenach jego hostowanego API z tego samego tekstu (20 centów za milion tokenów wejściowych, 2,50 dolara za wyjściowe) ten sam ruch kosztuje około 135 dolarów miesięcznie. Zwrot wydłuża się do ponad dwóch lat.

Zostają argumenty niefinansowe, czyli prywatność, praca bez sieci i brak limitów. Autor poleca też modele bez zabezpieczeń do analizy incydentów, z ograniczonym dostępem, izolowaną siecią i logowaniem. Przy okazji radzi czytać kod uruchamiany przez trust_remote_code i unikać plików w formacie pickle.

**Key takeaways:**
- Przed zakupem sprzętu policz wymagane tokeny na sekundę i porównaj je ze zmierzoną prędkością.
- Koszt lokalny porównuj z ceną API tego samego modelu.
- Prywatność i praca offline bronią się lepiej niż oszczędność.

**Why do I care:** Pytanie o lokalny model do kodowania wraca w firmach, które nie chcą wysyłać kodu na zewnątrz. To uczciwy powód i nie potrzebuje naciąganego zwrotu z inwestycji. Przewodnik prawie nie mówi o tym, co sprawdziłbym najpierw, czyli czy model radzi sobie z twoim repozytorium. Ranking z publicznych benchmarków tego nie powie. Brakuje też właściciela klastra, który będzie go aktualizował i odbierał telefon, gdy stanie. Kupiłbym jedną maszynę, dał ją trzem osobom na miesiąc i dopiero potem rozmawiał o czterech.

**Link:** [The 20 Best Local LLMs of 2026: A Complete Guide for Enterprises and Power Users](https://hackernoon.com/the-20-best-local-llms-of-2026-a-complete-guide-for-enterprises-and-power-users)

## Płacić autorom danych za każde użycie

**TLDR:** Autor proponuje publiczny manifest zbioru danych, podpisane potwierdzenie każdego przebiegu treningowego i jawny rejestr tantiem. Demo w Node.js pokazuje, że podział pieniędzy da się przeliczyć, choć nie dowodzi, że dane naprawdę trafiły do modelu.

**Summary:** Problem jest prawdziwy. Ktoś opisał tysiące zdjęć, ktoś tłumaczył zdanie po zdaniu, a dostał jednorazową zapłatę albo nic. W propozycji manifest wymienia fragmenty danych z autorem, wagą i skrótem SHA-256, a w docelowej wersji trafia na trwałe do Arweave. Po treningu operator podpisuje potwierdzenie z listą użytych fragmentów i pulą pieniędzy, dzieloną proporcjonalnie do wag. Rezygnacja autora to nowa wersja manifestu bez jego danych.

Demo nie ma zależności i niczego nie trenuje. Trzy osoby wnoszą dziesięć fragmentów, po kilku przebiegach końcowe salda wynoszą 1200, 900 i 300 jednostek, a zmiana jednego bajtu powoduje odrzucenie potwierdzenia. Autor otwarcie pisze, czego to nie dowodzi. Podpis oznacza tylko, że operator coś zadeklarował. Może użyć danych i nic nie podpisać. Manifest nie sprawdza jakości ani praw do treści, więc skradziony tekst zarobi tak samo jak własny. Rezygnacja nie usuwa niczego z wytrenowanego już modelu.

Przejrzałem skrypt i widzę jeszcze coś. Podpis obejmuje identyfikator przebiegu, skrót manifestu, listę fragmentów i pulę, ale pomija znacznik czasu i operatora. Datę potwierdzenia można więc zmienić bez psucia podpisu, a to osłabia obietnicę, że użycie starego manifestu po rezygnacji da się wykazać. Weryfikator nie sprawdza też, czy dany przebieg już rozliczono, ani czy manifest jest aktualny.

**Key takeaways:**
- Jawny manifest pozwala przeliczyć podział, ale nie wykrywa przemilczenia.
- Znacznik czasu poza podpisem nie nadaje się na dowód.
- Wysokość puli pozostaje sprawą negocjacji, której kod nie rozwiązuje.

**Why do I care:** To bardziej temat produktowy i prawny niż frontendowy. Architekt i tak coś z niego wyniesie, bo pochodzenie danych w postaci skrótów i wersjonowanego manifestu przydaje się przy każdym zbiorze do fine-tuningu, także bez blockchaina. Słabe jest założenie, że operator, który dziś nie płaci, zacznie dobrowolnie wystawiać potwierdzenia. Bez umowy albo przepisu nikt go do tego nie zmusi. Publiczny rejestr zarobków konkretnych osób to też kłopot, który autor zauważa i zostawia otwarty.

**Link:** [Your Data, Your Model's Paycheck: Paying Contributors Every Time Their Data Gets Used](https://hackernoon.com/your-data-your-models-paycheck-paying-contributors-every-time-their-data-gets-used)
