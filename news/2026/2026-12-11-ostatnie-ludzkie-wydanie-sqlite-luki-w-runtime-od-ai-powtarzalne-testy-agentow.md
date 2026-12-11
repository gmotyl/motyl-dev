---
title: "Ostatnie ludzkie wydanie SQLite, luki w runtime od AI i powtarzalne testy agentów"
excerpt: "Richard Hipp o tym, jak 100% pokrycia MC/DC pozwala małemu zespołowi SQLite wytrzymać zalew zgłoszeń od AI, do tego audyt bezpieczeństwa deskhatch i próba ujarzmienia niedeterministycznych agentów testowych."
publishedAt: "2026-12-10"
slug: "ostatnie-ludzkie-wydanie-sqlite-luki-w-runtime-od-ai-powtarzalne-testy-agentow"
hashtags: "#hackernoon #ai #agents #security #testing #rust #tauri #langchain #architecture #generated #pl"
source_pattern: "HackerNoon"
---

## Ostatnie ludzkie wydanie SQLite

**TLDR:** D. Richard Hipp mówi, że wersja 3.54.1 była ostatnim wydaniem SQLite napisanym w całości przez ludzi. Od października zespół tonie w zgłoszeniach błędów generowanych przez AI i radzi sobie dzięki testom, które budował przez prawie dwie dekady.

**Summary:** Tekst to rozbudowany profil twórcy SQLite, oparty na rozmowie z 3 grudnia 2026. Hipp opowiada, że w połowie października nagle zaczęła się lawina zgłoszeń. Zamiast trzech czterech błędów dziennie jego mały zespół obsługuje dziś kilkanaście, a czasem ponad czterdzieści. Większość zgłoszeń to drobiazgi, których żaden człowiek by nie trafił, a część wynika po prostu z błędnego odczytania dokumentacji przez maszynę. Każde i tak trzeba przeanalizować i sklasyfikować.

Autor pokazuje, skąd bierze się odporność projektu. SQLite powstał w 2000 roku, bo serwer bazy na okręcie wojennym potrafił się wyłączyć, a oprogramowanie od kontroli uszkodzeń miało działać także po trafieniu. Stąd pomysł bazy jako biblioteki linkowanej do programu, bez serwera. Potem przyszło domena publiczna, utrzymanie finansowane z umów wsparcia, a od czasu Androida i Rockwell Collins także 100% pokrycia MC/DC, na które Hipp poświęcił rok sześćdziesięciogodzinnych tygodni. Około 156 tysięcy linii kodu w C pilnuje około 92 milionów linii testów i skryptów. Pełny przebieg regresji trwa mniej więcej trzydzieści sekund, więc poprawkę można sprawdzić od razu.

Najciekawsza część dotyczy tego, jak zespół używa agentów. Hipp podaje agentowi zgłoszenie, dostaje propozycję łatki i testów, a potem kilka razy się z nim spiera. Typowa łatka to jedna czy dwie linie kodu i trzydzieści, czterdzieści linii testów. Puszczone bez nadzoru agenty zostawiały, jak to ujął, kulę błota, więc pracują tylko pod ścisłą kontrolą i tylko na jednorazowych serwerach bez haseł i danych. Do tego dochodzi założenie, że kod napisany przez agenta jest w domenie publicznej, choć to niesprawdzony grunt prawny. Hipp dopuszcza też, że za rok wystarczy napisać w prompcie prośbę o mniejszy i szybszy klon SQLite, i wtedy jego praca się skończy. Na drugiej szali stoi Turso, przepisujące SQLite w Rust, które w październiku przejęło Supabase.

**Key takeaways:**
- Wersja 3.54.1 jest ostatnim wydaniem SQLite w całości napisanym przez człowieka.
- 100% pokrycia MC/DC i szybka regresja pozwalają przyjmować dwadzieścia zgłoszeń dziennie bez regresji.
- Agenty działają tylko pod ścisłym nadzorem i na odizolowanych maszynach bez sekretów.
- Zespół zakłada, że kod agentów jest w domenie publicznej, co nie zostało przetestowane prawnie.

**Why do I care:** To najlepszy argument za testami, jaki ostatnio czytałem. Zespół, który ma pokrycie pozwalające ufać zielonemu wynikowi, może wpuścić agenta do projektu. Zespół bez takiego pokrycia dostanie tylko szybciej produkowany bałagan. Mam jednak zastrzeżenie. Hipp sam przyznaje, że to jego wrażenie, a nie badanie, i nie mówi, ile z tych dwudziestu poprawek dziennie to realne luki, a ile fałszywe alarmy. Autor też omija pytanie o koszt, bo jeden człowiek w ciągłej obronie biegający mniej niż rok temu to nie jest model do skalowania. Dla architekta wniosek jest prosty. Zanim zaczniesz rozmawiać o agentach w repozytorium, zainwestuj w testy, które potrafią je złapać za rękę.

**Link:** [The Last Human Release of SQLite](https://hackernoon.com/the-last-human-release-of-sqlite)

## AI pisze aplikację, ty ją instalujesz. Zaatakowałem własny runtime dzień po premierze

**TLDR:** Autor deskhatch, runtime na Tauri 2 do uruchamiania stron HTML jako aplikacji desktopowych, dzień po premierze zaatakował własny produkt jak złośliwy autor pliku .hatch. Znalazł poważne dziury we wszystkich wersjach do 0.2.3 i opisuje poprawki z wersji 0.2.4.

**Summary:** Punktem wyjścia jest funkcja Anthropic "Install as app" dla Claude, która zamienia artefakt z czatu w aplikację na Maca lub Windowsa, bez wcześniejszego przeglądu kodu. Autor uznał, że strona napisana przez model to z punktu widzenia bezpieczeństwa skrypt obcej osoby. Jego deskhatch działa podobnie, ale z dowolnym HTML-em, offline, z jednym runtime w Rust i aplikacjami podzielonymi na poziomy uprawnień od web, przez desktop, po full.

Lista znalezionych błędów jest pouczająca, bo żaden nie jest egzotyczny. Znak nowej linii w nazwie aplikacji pozwalał wstrzyknąć drugą linię Exec do pliku .desktop na Linuksie, więc kliknięcie ikony uruchamiało cudzą komendę. Plik app.json mógł wskazać własny endpoint modelu, więc runtime dołączał klucz API z keychaina do żądania wysyłanego na serwer atakującego. Okno zgody przy instalacji paczki czytało manifest prosto z archiwum, a późniejszy wpis ze ścieżką z kropkami nadpisywał go, więc użytkownik widział niewinną aplikację, a instalowała się ta z pełnymi uprawnieniami. Wszystkie aplikacje dzieliły też jeden origin, czyli localStorage, więc jedna mogła czytać dane drugiej. Do tego doszły symlinki kopiujące klucz SSH, zip bomb, hotkeye zamieniające aplikację w keyloggera i zapis do plików startowych.

Wspólny mianownik autor nazywa dobrze. Prawie każdy błąd wynikał z traktowania danych wejściowych jako konfiguracji, czyli nazwy, pola manifestu, wpisu w archiwum. Poprawka zawsze polegała na tym, że decyzję podejmuje runtime poza stroną, a każdy atak ma teraz test regresyjny. Autor uczciwie pisze też, czego nie obiecuje. Poziomy to własne kontrole deskhatch, a nie sandbox systemu operacyjnego, tryb full pozwala zmieniać pliki w katalogu domowym, a model jest dostępny na każdym poziomie, więc nawet aplikacja web może wydać płatny klucz.

**Key takeaways:**
- Strona wygenerowana przez model to niezaufany skrypt i trzeba ją tak traktować.
- Pola manifestu, nazwy i wpisy w archiwach to dane wejściowe, a nie konfiguracja.
- Okno zgody musi czytać dokładnie to, co zostanie zainstalowane, a nie inną kopię manifestu.
- Każda aplikacja potrzebuje własnego origin, żeby nie czytać cudzych danych.

**Why do I care:** Jeśli budujesz cokolwiek, co uruchamia kod wygenerowany przez AI, ta lista jest gotową checklistą do przejrzenia, od izolacji originów po obsługę archiwów. Na minus jest to, że to tekst autora o własnym produkcie, z linkiem do instalacji na końcu, więc ton jest odrobinę reklamowy. Brakuje też niezależnego audytu, bo oba przeglądy robił ten sam człowiek. Najmocniejsza jest uwaga, że poziomy uprawnień bez sandboxa systemowego to tylko kontrola w kodzie. Dla niezaufanych aplikacji i tak zostaje maszyna wirtualna.

**Link:** [AI Writes the App, You Install It - I Attacked My Own Runtime the Day After Launch](https://hackernoon.com/ai-writes-the-app-you-install-it-i-attacked-my-own-runtime-the-day-after-launch)

## Ten sam prompt, inny test. Workspace'y agentów AI i powtarzalność testów

**TLDR:** Agent testowy dostaje to samo polecenie dwa razy i potrafi pójść inną ścieżką, a to rozbija testy regresyjne. Autor proponuje workspace agentów z zapisanymi workflow, ograniczonymi narzędziami i bramkami akceptacji człowieka.

**Summary:** Punkt wyjścia to liczba z eksperymentu zespołu Slacka, według którego tylko około 20 procent uruchomień przechodzi dokładnie tę samą sekwencję akcji, nawet przy identycznym, szczegółowym prompcie. Dla testów regresyjnych i audytów to problem, bo po czerwonym wyniku trzeba wiedzieć, czy zmieniła się aplikacja, czy test. Workspace to jedno miejsce, gdzie projektuje się agentów, ich workflow i narzędzia do Jiry, GitHuba czy systemu zarządzania testami, i gdzie można zapisać kroki, by uruchamiały się tak samo za każdym razem.

Autor opisuje dwie drogi. Można zbudować własny workspace na LangGraph, ale trzeba samemu napisać obsługę błędów, generowanie testów, wykrywanie duplikatów i historię uruchomień do audytu. Albo wziąć gotowe rozwiązanie, a on pokazuje na przykładzie Tricentis AI Workspace. Scenariusz to historyjka dodająca kody promocyjne do checkoutu, z której agent generuje przypadki testowe, porównuje je z istniejącymi w qTest i proponuje utworzenie, zmianę lub usunięcie. Powtarzalność bierze się z konfiguracji każdego agenta. Każdy dostaje tylko potrzebne narzędzia, zapis do qTest ma tylko ostatni krok, temperatura jest niska, a instrukcje mają sztywny format i próg dopasowania 70 procent.

Najlepsza część tekstu to końcówka o tym, czego automatyzować nie warto. Zapisany błąd w workflow powtarza się przy każdym uruchomieniu, więc bramki akceptacji zostają. Człowiek ma też rozstrzygać, czy test sprawdza właściwą rzecz. Autor powołuje się na badanie asercji generowanych przez LLM w 24 projektach Javy, w którym modele głównie utrwalały faktyczne zachowanie kodu jako poprawne. Szacowane pokrycie z szablonu też ktoś powinien zweryfikować, zanim trafi do raportu.

**Key takeaways:**
- Ten sam prompt nie gwarantuje tej samej ścieżki testowej, a w eksperymencie Slacka tylko około 20 procent przebiegów było identycznych.
- Powtarzalność daje zapisany workflow, wąskie uprawnienia narzędzi, niska temperatura i sztywny format wyjścia.
- Nawet temperatura zero nie gwarantuje identycznych odpowiedzi.
- Człowiek zostaje przy ocenie, czy test sprawdza właściwe zachowanie, bo LLM chętnie uznaje to, co robi kod, za poprawne.

**Why do I care:** Problem jest prawdziwy i każdy, kto próbował agentów w QA, widział go na własne oczy. Tekst jest jednak w dużej mierze demonstracją produktu Tricentis, a rozdział o budowie własnego rozwiązania to kilka akapitów. Autor nie pokazuje liczb, czyli o ile powtarzalność faktycznie poprawia się po tych ustawieniach, więc to deklaracja, a nie wynik. Moim zdaniem ważniejsza od narzędzia jest uwaga o problemie wyroczni. Jeśli testy generuje model, który czyta kod, to testujesz, że kod robi to, co robi. Dla architekta oznacza to, że wymagania muszą pozostać osobnym, ludzkim źródłem prawdy.

**Link:** [Same Prompt, Different Test: Using AI Agent Workspaces to Make Testing Repeatable](https://hackernoon.com/same-prompt-different-test-using-ai-agent-workspaces-to-make-testing-repeatable)
