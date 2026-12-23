---
title: "Agenci AI w praktyce: gałęzie bazy, lokalne modele, Code Mode i testy bez specyfikacji"
excerpt: "Pięć tekstów o agentach AI: osobne gałęzie Neon dla zadań, lokalny agent na 16 GB VRAM, Code Mode w MCP, książki o AI i testy pisane przez LLM bez PRD."
publishedAt: "2026-12-23"
slug: "agenci-ai-w-praktyce-neon-lokalne-modele-code-mode"
hashtags: "#dailydev #agents #ai #postgresql #neon #llm #mcp #cloudflare #testing #generated #pl"
source_pattern: "daily.dev"
---

## Neon: osobna gałąź bazy dla każdego zadania agenta AI

**TLDR:** Autorzy z DevOps Daily zmierzyli, jak wygląda baza Neon z osobną gałęzią na każde zadanie agenta. Pojedyncza gałąź odpowiadała po 1,9 sekundy, a dwadzieścia naraz po około 22 sekundach.

**Summary:** Pomysł jest prosty. Zamiast jednej wspólnej bazy stagingowej, w której agenci wchodzą sobie w drogę, każde zadanie dostaje własną gałąź bazy. Autorzy sprawdzili, czy to działa na tyle szybko, żeby miało sens w praktyce.

Mediana czasu odpowiedzi pojedynczej gałęzi wyniosła 1,9 sekundy. Przy dwudziestu gałęziach tworzonych równocześnie całość zamknęła się w około 22 sekundach. Projekt na planie Scale utrzymywał jednocześnie najwyżej dwadzieścia obliczeń agentów, więc to jest realny sufit, który trzeba mieć w głowie.

Najciekawszy jest koszt migracji. Na świeżej gałęzi migracja trwała średnio 4,4 sekundy, a na gałęzi głównej 0,14. Różnica wynika z zimnego cache'a. Wcześniejsze uruchomienie pg_prewarm skracało ten czas o około dwie trzecie. Do tego dochodzą zalecenia porządkowe: usypiać obliczenia na czas review, ustawiać expires_at i kasować gałęzie po zakończeniu zadania.

**Key takeaways:**
- Gałąź na zadanie jest wystarczająco szybka, by zastąpić wspólny staging.
- Zimna gałąź spowalnia migracje prawie trzydziestokrotnie, a pg_prewarm odzyskuje większość tej straty.
- Limit około dwudziestu równoległych obliczeń na planie Scale jest twardy.
- Bez wygaszania i sprzątania gałęzi rachunek szybko urośnie.

**Why do I care:** Jako architekt widzę tu odpowiedź na pytanie, które wraca przy każdym wdrożeniu agentów: gdzie oni mają pisać do danych. Izolowana baza na zadanie jest rozsądniejsza niż uprawnienia nałożone na wspólny staging. Zwróciłbym jednak uwagę, że to pomiary jednego dostawcy na jednym zestawie danych. Nikt nie pyta, co się dzieje przy dużej bazie i realnym ruchu produkcyjnym.

**Link:** [Neon Branch per AI Agent Task: 20 Parallel Agents, Measured](https://daily.dev/posts/CMzibK7hR)

## Lokalny agent kodujący na karcie z 16 GB VRAM

**TLDR:** Karta Radeon RX 9070 XT z modelem Qwen4-35B-A3B w Claude Code zbudowała system dla serwisu terenowego na około 14 300 linii z jednego briefu. Własne testy agenta pominęły realne błędy.

**Summary:** Autor sprawdzał, jak daleko zajdzie lokalny agent na konsumenckiej karcie. Z jednego opisu model wytworzył system do obsługi serwisu terenowego, mniej więcej 14 300 linii kodu. Logika serwera wypadła dobrze. Dwa zamówienia walczące o ostatnią część zapasową skończyły się jedną rezerwacją i jedną odmową, a ten sam zwycięzca przetrwał restart.

Gorzej poszło z interfejsem. Wszystkie dziewiętnaście słupków na wykresie przeglądowym miało zero pikseli wysokości, a model uznał, że wyblakłe słupki są w porządku. Podobnie w porównaniu trzech kwantyzacji na przykładzie Kanbana: żaden z trzech końcowych raportów nie wspomniał o wadach, które wyszły dopiero w kontroli w przeglądarce.

Liczby wydajnościowe są konkretne. Sesja trwała 5 godzin i 48 minut, a przetworzono w niej tylko 288 063 z 65,2 miliona tokenów promptu dzięki ponownemu użyciu prefiksu. Podniesienie budżetu pamięci RAM dla ekspertów z 10 do 12 GiB zwiększyło generowanie z 13 do 29 tokenów na sekundę.

**Key takeaways:**
- Lokalny model na 16 GB VRAM potrafi dowieźć duży projekt, jeśli ma dobry brief.
- Testy napisane przez agenta nie wyłapały błędów wizualnych.
- Ponowne użycie prefiksu ogranicza przetwarzanie tokenów o kilka rzędów wielkości.
- Kilka gigabajtów więcej RAM dla ekspertów potrafi podwoić prędkość generowania.

**Why do I care:** Dla frontendowca najważniejszy jest fragment o słupkach z zerową wysokością. Agent sam sobie ocenił wynik i się pomylił, a raporty końcowe tego nie zauważyły. Wniosek jest praktyczny: weryfikację wizualną trzeba robić osobnym krokiem, z prawdziwą przeglądarką, a nie wierzyć w samoocenę modelu. Autor nie pyta natomiast, ile godzin ludzkiej kontroli kosztowało dojście do tych 14 300 linii.

**Link:** [How far can a local coding agent go on an RX 9070 XT?](https://daily.dev/posts/5C1gtKdiI)

## Cloudflare Code Mode: 2500 endpointów w tysiącu tokenów

**TLDR:** Serwer MCP Cloudflare w trybie Code Mode zmniejsza startowe definicje narzędzi z około 1,17 miliona tokenów do mniej więcej tysiąca. Autor ostrzega, że całkowity koszt zadania nie spada o te same 99,9 procent.

**Summary:** Zamiast ładować do kontekstu definicje tysięcy narzędzi, serwer daje agentowi dwie funkcje. Pierwsza szuka endpointów, druga wywołuje je za pomocą JavaScriptu uruchamianego w izolacie V8. Według pomiarów Cloudflare startowy narzut spada z około 1,17 miliona tokenów do około tysiąca.

Naveed Ahmed zaznacza jednak, że to nie to samo co spadek kosztu całych zadań. Agent nadal musi szukać, czytać odpowiedzi i pisać kod, więc oszczędność jest mniejsza niż nagłówkowa liczba. Teza o umieraniu MCP jest według niego chybiona, bo Code Mode sam działa na MCP.

Rekomendacja jest hybrydowa. Code Mode służy do odkrywania API, a ryzykowne zmiany idą przez natywne narzędzia MCP z zatwierdzaniem. Małe, dobrze zaprojektowane zestawy narzędzi powinny zostać natywne. Sam sandbox nie wystarcza, więc nie należy dawać szerokich tokenów administracyjnych.

**Key takeaways:**
- Narzut startowy spada z około 1,17 miliona tokenów do około tysiąca.
- Całkowity koszt zadania spada mniej niż ten wynik sugeruje.
- Odkrywanie przez kod, zmiany ryzykowne przez natywne narzędzia z zatwierdzaniem.
- Sandbox nie zastępuje wąskich uprawnień.

**Why do I care:** Jeśli projektujesz API pod agentów, to jest pytanie architektoniczne, nie modowe. Mały zestaw jasnych endpointów lepiej zostawić jako narzędzia, a duże API udostępniać przez wyszukiwanie i kod. Autor ma rację w sprawie kosztów, ale pomija ryzyko: kod pisany przez model i wykonywany na prawdziwym API to powierzchnia ataku, której zwykły MCP nie otwiera.

**Link:** [Cloudflare Code Mode MCP: 2,500 APIs in 1,000 Tokens](https://daily.dev/posts/q1YiLJUOQ)

## Które książki o AI kupić jako programista

**TLDR:** Flavio Copes poleca na start książkę Sebastiana Raschki o budowie LLM od zera. Do oceny jakości aplikacji z LLM wskazuje „AI Engineering" Chip Huyen.

**Summary:** Pierwszy zakup według Copesa to „Build a Large Language Model (From Scratch)" Raschki. Czytelnik buduje w niej model w stylu GPT w Pythonie z PyTorchem, więc dowiaduje się, jak to działa, a nie tylko jak to wywołać.

Jeśli wypuszczasz aplikację z LLM i nie umiesz powiedzieć, czy nowa wersja modelu działa lepiej, Copes kieruje do „AI Engineering" Chip Huyen. Do czytania z dala od komputera poleca Melanie Mitchell. Podręcznik Russella i Norviga nadal by kupił, a do pracy z agentami kodującymi wskazuje rozdziały 2, 3 i 11 czwartego wydania amerykańskiego.

Autor promuje też własne podręczniki, darmowe po zapisaniu się na jego newsletter. To warto mieć z tyłu głowy przy czytaniu listy.

**Key takeaways:**
- Na początek książka o budowie LLM od zera.
- Do ewaluacji aplikacji z LLM książka o inżynierii AI.
- Rozdziały 2, 3 i 11 podręcznika Russella i Norviga dotyczą agentów.
- Tekst częściowo promuje własne materiały autora.

**Why do I care:** To lista lektur, nie analiza techniczna, więc wartość jest skromna. Najbardziej użyteczny jest wątek ewaluacji. Zespoły wdrażają modele bez żadnego sposobu, by sprawdzić, czy aktualizacja cokolwiek poprawiła, i to jest realny problem w projektach. Brakuje tu uzasadnienia, dlaczego akurat te pozycje, poza opinią jednej osoby.

**Link:** [The best AI books to keep on your bookshelf as a programmer](https://daily.dev/posts/BxCX3CpOq)

## Jak uczyć LLM specyfikacji aplikacji bez PRD i Figmy

**TLDR:** Zespół SDET w Hyperconnect uporządkował źródła wiedzy i zabronił agentom zgadywania. Nowe przypadki testowe powstają ponad trzy razy szybciej.

**Summary:** Agenci LLM pisali sporo błędnych testów, gdy nie było kompletnych PRD ani dokumentów projektowych. Zespół ułożył źródła prawdy. Przypadki testowe pełnią rolę kontraktu, glosariusz w wiki ustala nazwy elementów, a rzeczywiste ekrany z urządzenia są ostateczną referencją. Jeśli żadne źródło nie odpowiada, agent ma przerwać i zapytać.

Efekt jest mierzalny. Nowe przypadki testowe implementuje się ponad trzy razy szybciej. W jednym porównaniu zrzutów ekranu na tym samym modelu zadeklarowane ścieżki nawigacji i umiejętność zrzucania ekranu skróciły czas z 5 minut 20 sekund do 3 minut 4 sekund. Liczba tokenów spadła z 52,6 tysiąca do 2,8 tysiąca.

Zespół zakazał też ponawiania kliknięć, bo retry potrafi ukryć prawdziwy błąd w aplikacji.

**Key takeaways:**
- Przypadki testowe działają jak kontrakt.
- Glosariusz nazw elementów usuwa niejednoznaczność.
- Agent ma zatrzymać się i zapytać, gdy brakuje odpowiedzi.
- Zakaz retry na kliknięciach chroni przed ukrywaniem błędów.

**Why do I care:** Zasada "nie zgaduj, zapytaj" jest tu najcenniejsza i dotyczy każdego agenta, nie tylko testowego. Zakaz retry też uważam za słuszny, bo flaky testy bardzo często maskują prawdziwe wyścigi w UI. Artykuł nie mówi, kto utrzymuje glosariusz i kontrakty, gdy aplikacja się zmienia, a to zwykle tam umiera takie podejście.

**Link:** [PRD와 Figma 없이 LLM에게 앱 스펙을 가르치는 법](https://daily.dev/posts/pizUGDOG6)
