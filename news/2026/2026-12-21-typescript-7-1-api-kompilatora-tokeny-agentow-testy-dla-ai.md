---
title: "TypeScript 7.1 z API kompilatora, tokeny agentów i testy dla AI"
excerpt: "TypeScript 7.1 przywraca programistyczne API kompilatora, a obok tego o kosztach tokenów w agentach, testach dla agentów kodujących i ekonomii po AI."
publishedAt: "2026-12-21"
slug: "typescript-7-1-api-kompilatora-tokeny-agentow-testy-dla-ai"
hashtags: "#dailydev #typescript #tsc #agents #testing #ai #claude-code #generated #pl"
source_pattern: "daily.dev"
---

## TypeScript 7.1 z powrotem z API kompilatora

**TLDR:** TypeScript 7.1 przywraca programistyczne API kompilatora, którego zabrakło w wersji 7.0 opartej na Go. Dochodzą też Content Mappers, cel kompilacji ES2026 i eksperymentalny build WebAssembly.

**Summary:** Przepisanie kompilatora na Go dało szybkość, ale w wersji 7.0 kosztem czegoś, na czym opiera się cały ekosystem narzędzi, czyli API do programowego sterowania kompilatorem. Wersja 7.1 to naprawia. Nowe API jest modułowe i ma osobne punkty wejścia, na przykład synchroniczny, asynchroniczny, systemu plików i drzewa składniowego. Dzięki temu na przykład typescript-eslint może korzystać bezpośrednio z silnika w Go i nie musi już trzymać obok drugiej zależności w postaci TypeScript 6.0.

Druga rzecz to Content Mappers. Narzędzia do frameworków mogą pokazać kompilatorowi pliki vue czy svelte, a kompilator zachowuje dokładne mapowanie linii i kolumn do oryginalnego źródła. Błędy typów w szablonach wskazują więc właściwe miejsce, a nie wygenerowany kod pośredni.

Do tego dochodzi opcja docelowa ES2026, atrybuty importu w modułach ambient, obsługa importów fazy źródłowej i niższe szczytowe zużycie pamięci niż w 7.0. Pojawił się też eksperymentalny build wasip1 w WebAssembly. Instalacja jak zwykle, przez npm, w wersji 7.1.

**Key takeaways:**
- API kompilatora wraca w nowej, modułowej formie.
- Content Mappers pozwalają obsługiwać pliki vue i svelte z poprawnymi pozycjami błędów.
- Wersja 7.1 dodaje cel ES2026 i zużywa mniej pamięci niż 7.0.

**Why do I care:** Jeśli aktualizacja do 7.0 utknęła u Ciebie na lintingu albo własnych narzędziach opartych na API kompilatora, to jest wersja, na którą czekałeś. Zanim jednak ruszysz migrację, sprawdź, czy wtyczki, których używasz, faktycznie przeszły na nowe API. Autor streszcza wydanie, ale nie mówi, ile kodu trzeba przepisać i które narzędzia są jeszcze zablokowane. Dopóki to nie jest jasne, zakładałbym, że w monorepo z kilkoma narzędziami czeka Cię dłuższy pilotaż, a nie szybka podmiana wersji.

**Link:** [TypeScript 7.1 Released: Native Compiler API Returns, Content Mappers & ES2026 Support](https://daily.dev/posts/At3jPWX2w)

## Agenci spalili 190 tysięcy tokenów na sprawdzanie odpowiedzi

**TLDR:** Autor zauważył, że większość kosztu koordynacji agentów to ponowne czytanie tych samych danych, a nie myślenie. Strumień zmian zamiast pełnego skanu obniżył jeden odczyt z 99 329 do 2 512 tokenów.

**Summary:** Zespół pracuje z agentami kodującymi, które regularnie sprawdzają tracker zadań, czy ktoś odpowiedział. Problem w tym, że tracker przy każdym zapytaniu zwracał wszystkie komentarze i zmiany statusów, a znacznik ostatniej aktualizacji nie zmieniał się po dodaniu nowego komentarza. Agent nie miał więc jak stwierdzić, czy coś się zmieniło, i czytał wszystko od nowa. Pełny skan kosztował od 190 do 290 tysięcy tokenów.

Poprawka jest prosta i dobrze znana z innych systemów. Dodano strumień zmian oparty na kursorze, czytanie komentarzy oknami oraz typowane pola mówiące, na kogo zadanie czeka i czy wymaga odpowiedzi. Pusty odczyt kosztuje teraz kilkaset tokenów, a jeden podgląd spadł z blisko stu tysięcy do niecałych dwóch i pół tysiąca.

Wniosek jest rozsądny, ale nie nowy. To polling kontra zdarzenia, tylko że rachunek wystawia dostawca modelu, a nie serwer. Cieszy mnie, że ktoś w ogóle to zmierzył.

**Key takeaways:**
- Koszt agentów to często powtarzane czytanie, nie rozumowanie.
- Znacznik aktualizacji, który nie reaguje na komentarze, jest bezużyteczny do wykrywania zmian.
- Strumień zmian z kursorem i pola w rodzaju oczekiwania na odpowiedź zmniejszyły odczyt ponad 39 razy.

**Why do I care:** Każde API, które wystawiasz agentom, projektuj tak, jakby płacił za nie ktoś, kto liczy tokeny. Kursor, filtr od zadanego momentu i pola stanu to standardowy dobry kontrakt, tylko teraz widać, ile pieniędzy marnuje się bez nich. Autor pomija jedno pytanie, a mianowicie dlaczego agent w ogóle odpytuje tracker, zamiast dostać zdarzenie. Webhook załatwiłby sprawę taniej niż najlepszy strumień zmian.

**Link:** [My agents burned 190K tokens just checking if anyone had replied](https://daily.dev/posts/Q8wZ2oeL3)

## AI i przyszłość ekonomii

**TLDR:** Autor twierdzi, że jeśli AI i roboty wykonają większość pracy, przyzwoite życie nie powinno zależeć od posiadania etatu. Proponuje dzielenie zysków przez fundusze publiczne i dywidendy społeczne.

**Summary:** Tekst zaczyna od scenariusza, w którym automatyzacja ogranicza zatrudnienie, a bogactwo koncentruje się u właścicieli technologii. Siła nabywcza ludzi bez pracy maleje, nierówności rosną. Rozwiązaniem ma być dzielenie zysków z automatyzacji przez publiczne fundusze inwestycyjne, dywidendy społeczne i szerszy dostęp do podstawowych usług. Prywatne firmy i spółdzielnie nadal miałyby swoją rolę.

Druga część dotyczy władzy. Gdy AI skupia się w kilku korporacjach lub rządach, daje im narzędzia do nadzoru i kontroli. Autor postuluje przejrzysty nadzór nad systemami o dużym wpływie, niezależne audyty i prawo do zakwestionowania decyzji podjętej automatycznie.

Całość czyta się jak esej polityczny, nie analiza ekonomiczna. Brakuje liczb i odpowiedzi na podstawowe pytanie, kto sfinansuje te fundusze i jak je wdrożyć bez wsparcia państw, które mają na to najmniejszą ochotę. Założenie, że AI rzeczywiście zabierze większość pracy, jest przyjęte bez dowodu.

**Key takeaways:**
- Autor chce oddzielić godne życie od posiadania pracy zarobkowej.
- Proponuje fundusze publiczne i dywidendy społeczne finansowane zyskami z automatyzacji.
- Domaga się audytów i prawa do odwołania od decyzji algorytmów.

**Why do I care:** To raczej temat dla polityki i biznesu niż dla codziennej pracy z kodem. Developer powinien go jednak znać, bo prawo do zakwestionowania automatycznej decyzji wcześniej czy później trafi do wymagań produktowych. Jeśli budujesz systemy podejmujące decyzje o ludziach, loguj ich uzasadnienia już teraz.

**Link:** [AI and the Future of Economics](https://daily.dev/posts/VB1NzZVIY)

## Testy dla agentów kodujących

**TLDR:** Agent, który potrafi sam sprawdzić swoją pracę, poprawi błędy, zanim ktokolwiek zajrzy do wyniku. Addy Osmani opisuje, jakie muszą być te sprawdzenia i jak ułożyć je w warstwy.

**Summary:** Punkt wyjścia jest taki, że agent potrzebuje sprawdzenia uruchamianego jednym krokiem, z jasnym wynikiem, czyli zdał albo nie. Musi ono dawać użyteczne komunikaty o błędach, być deterministyczne i szybkie. Kolejność też ma znaczenie. Najpierw sprawdzanie typów i linter, potem testy.

W testach jednostkowych agent powinien dostawać dokładne dane wejściowe i oczekiwane wyniki. W integracyjnych używa się prawdziwych usług, a nie atrap. Testy end to end są takie, których agentowi wolno nie zmieniać, bo inaczej przepisze test pod własny błąd. Trudniejsze przypadki pokrywają testy oparte na własnościach i specyfikacje w TLA+. Autor pokazuje też przepływ w Claude Code z Playwrightem i hookami, które chronią pliki testów.

Najciekawsze jest zdanie zamykające. To, co możesz delegować agentowi, zależy od jakości zestawu testów. To uczciwe ujęcie, ale zostawia otwarte pytanie, kto ocenia jakość samych testów, skoro agent potrafi je pisać.

**Key takeaways:**
- Sprawdzenia dla agenta muszą być szybkie, deterministyczne i dawać czytelne błędy.
- Testy end to end trzeba chronić przed zmianą przez agenta, na przykład hookami.
- Zestaw testów wyznacza granicę tego, co można delegować.

**Why do I care:** To dobry argument, żeby wreszcie spłacić dług w testach, bo teraz ma on konkretną cenę w postaci agentów, którym nie możesz ufać. Zacząłbym od typów i lintera, bo to najtańsze. Uwaga na pułapkę. Jeśli agent pisze i kod, i testy, zielony wynik niewiele dowodzi.

**Link:** [Testing for coding agents](https://daily.dev/posts/cYvxs2aem)

## Qwen Code v0.30.9

**TLDR:** Nowe wydanie Qwen Code dodaje logowanie przez DingTalk, wstępnie rozgrzaną pulę procesów roboczych i kilka usprawnień podglądu webowego. Naprawiono też błąd w ponawianiu po odpowiedzi 429.

**Summary:** Qwen Code v0.30.9 dodaje logowanie OAuth 2.0 przez DingTalk do trybu serwera, razem z bramką logowania w Web Shell i banerem ponownego logowania po odpowiedzi 401, na desktopie i mobilnie. Największa zmiana wydajnościowa to opcjonalna pula rozgrzanych procesów roboczych dla zarządzanych agentów lokalnych. Przekazanie gotowego procesu trwa średnio 13,2 milisekundy, wobec 780 milisekund przy zimnym starcie.

Podgląd webowy dostał opcjonalny wybór elementów kliknięciem i zbieranie diagnostyki konsoli. W Web Shell pojawił się panel z widokiem pull requesta i pełną historią dyskusji. Instalacje AOT uruchamiają teraz procesy robocze JavaScript we wbudowanym interpreterze. Naprawiono też wzmacnianie opóźnienia przy ponawianiu po błędzie 429, wprowadzone w v0.30.8. Znanych zmian łamiących zgodność nie ma.

To zwykłe wydanie narzędzia, bez fajerwerków. Ciekawy jest raczej sam błąd z ponawianiem, który pokazuje, jak łatwo agent może zaostrzyć problem z limitami, zamiast go złagodzić.

**Key takeaways:**
- Pula rozgrzanych procesów skraca przekazanie z 780 do 13,2 ms.
- Dochodzi logowanie przez DingTalk i panel pull requesta w Web Shell.
- Naprawiono błąd w ponawianiu po 429 z poprzedniej wersji.

**Why do I care:** Jeśli nie używasz Qwen Code, możesz to pominąć. Jeśli budujesz własnego agenta, przyjrzyj się dwóm rzeczom. Rozgrzewanie procesów wygrywa opóźnieniem, a błędy w logice ponawiania potrafią bardzo szybko zużyć limity.

**Link:** [Release v0.30.9 · QwenLM/qwen-code](https://daily.dev/posts/gMUrY0KWe)
