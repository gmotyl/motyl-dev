---
title: "Twarde reguły dla agentów zamiast krzyku w CLAUDE.md, Superpowers, MinerU i skrzynka e-mail dla agenta"
excerpt: "Dlaczego zakazy w prompcie nie wystarczają w długich sesjach, co daje zestaw skilli Superpowers i jak MinerU, SMTPfast oraz AI Badger przygotowują grunt pod pracę z agentami."
publishedAt: "2026-12-31"
slug: "twarde-reguly-dla-agentow-superpowers-mineru-agents-api"
hashtags: "#dailydev #ai #agents #llm #architecture #testing #security #devtools #generated #pl"
source_pattern: "daily.dev"
---

## MinerU zamienia trudne dokumenty w dane dla modeli

**TLDR:** MinerU to narzędzie open source, które przerabia PDF, skany i pliki biurowe na Markdown albo JSON z zachowaną strukturą. Działa lokalnie, na CPU lub GPU. Wpis to prezentacja projektu, bez własnych pomiarów jakości.

**Summary:** Kto próbował karmić model tekstem wyciągniętym z PDF, ten zna ten ból. Tabela rozsypuje się w ciąg liczb, wzory znikają, a dwie kolumny mieszają się w jedno zdanie bez sensu. MinerU próbuje to rozwiązać przez analizę układu strony i odtworzenie struktury dokumentu, razem z tabelami, wzorami i obrazami. Obsługuje PDF, skany, formaty Microsoft Office, LaTeX, EPUB oraz strony internetowe.

Przy skanach i zdjęciach narzędzie korzysta z OCR i poprawia przekrzywienie czy zniekształconą perspektywę. Najbardziej podoba mi się zachowanie współrzędnych stron i bloków. Dzięki temu agent może wskazać, z którego miejsca dokumentu wziął odpowiedź. W systemie RAG dla prawników albo księgowych to różnica między odpowiedzią do sprawdzenia a odpowiedzią do przyjęcia na słowo.

Do tego dochodzą demo w przeglądarce, SDK dla Pythona, narzędzie wiersza poleceń, interfejs webowy i osobny skill dla agentów kodujących. Według wpisu wydanie 4.5 poprawia dokładność parsowania, rozszerza listę formatów i przyspiesza pracę. Żadnej z tych obietnic autor nie popiera liczbami.

I to jest mój główny zarzut. Gwiazdki na GitHubie, w tym przypadku ponad 89 tysięcy, mówią o popularności, a nie o tym, czy parser poradzi sobie z Twoją fakturą z pieczątką na środku tabeli. Brakuje porównania z innymi parserami, informacji o wymaganiach sprzętowych i przykładów porażek. Zanim wpiąłbym to w produkcję, przepuściłbym przez niego pięćdziesiąt własnych, najbrzydszych dokumentów i sprawdził wynik ręcznie.

**Key takeaways:**
- MinerU zwraca Markdown lub strukturalny JSON gotowy do użycia w potokach RAG.
- Współrzędne bloków pozwalają cytować konkretne miejsce w źródle.
- Parsowanie można uruchomić lokalnie, więc poufne dokumenty nie muszą trafiać do zewnętrznego API.
- Wpis nie zawiera benchmarków, dokładność trzeba zmierzyć na własnych danych.

**Why do I care:** Jako frontendowiec i architekt widzę to tak, że jakość funkcji opartej na dokumentach zależy od parsera bardziej niż od modelu i ładnego czatu. Jeśli dane wejściowe są popsute, żaden interfejs tego nie uratuje. Współrzędne bloków to też prezent dla UI, bo można podświetlić użytkownikowi fragment strony, z którego pochodzi odpowiedź. Sprawdź tylko licencję i koszt utrzymania modeli u siebie, o czym wpis milczy.

**Link:** [This Is the Tool That Turns Complex Documents Into AI-Ready Data](https://daily.dev/posts/YSXgtBAQM)

## Superpowers, czyli metoda pracy dla agenta kodującego

**TLDR:** Superpowers to zestaw skilli na licencji MIT, który każe agentowi najpierw dopytać i zaplanować, a dopiero potem pisać kod. Narzuca TDD, przeglądy po każdym kroku i metodyczne debugowanie. Działa z Claude Code, Codex, Cursor i wieloma innymi narzędziami.

**Summary:** Agenci piszą kod bardzo szybko i często od razu w złą stronę. Superpowers odpowiada na to procesem. Zaczyna się od pytań o wymagania i specyfikacji projektu. Potem powstaje plan rozbity na małe zadania z dokładnymi ścieżkami plików i krokami weryfikacji, a dopiero na końcu implementacja.

W środku jest cykl RED, GREEN, REFACTOR, więc najpierw test, który nie przechodzi, a potem minimalny kod, który go zalicza. Zadania trafiają do wyspecjalizowanych subagentów, a po każdym kroku następuje przegląd. Błędy agent ma badać od przyczyny, zamiast zmieniać losowe linie, aż coś zadziała. Osobne gałęzie robocze w Git worktrees trzymają równoległą pracę w porządku. Skille uruchamiają się same, gdy pasują do sytuacji.

Sporo z tego to po prostu porządna inżynieria, której od ludzi wymagamy od lat. Tyle że skill to nadal instrukcja dla modelu. Model może ją pominąć, skrócić albo uznać, że tym razem test nie jest potrzebny. Wpis mówi, że framework wymusza TDD, a ja bym powiedział, że o nie mocno prosi. Jak to się ma do twardych zabezpieczeń, pokazuje następny tekst.

Autor nie pisze też nic o koszcie. Subagenci, przeglądy po każdym zadaniu i długie plany to tokeny i czas. Przy poprawce literówki w etykiecie przycisku cały ten rytuał byłby przesadą. Brakuje też porównania efektów z agentem bez skilli, a 345 tysięcy gwiazdek i jeden zadowolony komentarz to za mało na dowód.

**Key takeaways:**
- Proces prowadzi od doprecyzowania wymagań przez plan do implementacji i weryfikacji.
- TDD i przeglądy są wpisane w skille, ale pozostają instrukcjami, które model może zignorować.
- Projekt działa z wieloma narzędziami, więc zespół nie musi wybierać jednego agenta.
- Brakuje danych o koszcie i o wpływie na liczbę błędów.

**Why do I care:** W zespole frontendowym największy zysk widzę we wspólnym sposobie pracy. Bez niego każdy prowadzi agenta po swojemu i pull requesty wyglądają jak z pięciu różnych firm. Zacząłbym od jednego większego zadania, przeczytał skille przed włączeniem i wyciął to, co nie pasuje do projektu. Cudzy proces wrzucony bez czytania to zależność, której nikt potem nie rozumie.

**Link:** [This Is the Framework That Gives Your AI Coding Agent a Real Software Development Workflow](https://daily.dev/posts/Xy3vMQWQj)

## Deterministyczne narzędzia zamiast promptów

**TLDR:** Everton Resende zbiera wnioski Anthropic, Stripe, OpenAI i Thoughtworks i stawia tezę, że reguły, których nie wolno złamać, muszą żyć poza promptem. Proponuje warstwy w postaci izolacji, reguł deny, hooka Stop oraz obowiązkowego CI z CODEOWNERS. Żadna z tych warstw osobno nie jest szczelna.

**Summary:** Przez pierwszą falę agentów reagowaliśmy na wpadki dopisywaniem wielkich liter do CLAUDE.md. NIGDY, ZAWSZE, WAŻNE. Autor pokazuje, czemu to zawodzi w długich sesjach. Nowsze modele stosują takie hasła zbyt szeroko, ustalenia z rozmowy giną po kompresji kontekstu, a ręczne opisy repozytorium się starzeją. Do tego dochodzi prosta arytmetyka. Jeśli model przestrzega reguły w 98 procentach kroków, to po 25 krokach szansa na sesję bez ani jednego naruszenia spada do około 60 procent, a po 100 krokach do 13 procent. Autor sam zaznacza, że to model ilustracyjny z niezależnymi krokami, a nie pomiar.

Ciekawsze są liczby z badania Anthropic z sierpnia, w którym wzięło udział 1053 płatnych testerów. W trakcie sesji podmieniono im zwykłą prośbę o zgodę na wyraźnie niebezpieczną komendę. Zablokowało ją tylko około 14 procent ludzi, a klasyfikator w Auto Mode zatrzymał 89 procent. Czyli człowiek klikający "zezwól" po raz pięćdziesiąty nie jest zabezpieczeniem, a klasyfikator nadal przepuszcza co dziesiątą pułapkę. To test z celowo podłożoną komendą, więc nie mówi, jak często takie rzeczy dzieją się na co dzień.

Autor nie udaje, że reguły deny załatwiają sprawę. Dopasowują tekst komendy, więc zakaz jednej formy polecenia git da się obejść inną formą albo wywołaniem przez powłokę. Zakaz czytania pliku ze zmiennymi środowiskowymi nie zatrzyma skryptu, który przeszukuje katalog. Sandbox obejmuje tylko komendy powłoki i ich procesy potomne, a narzędzia plikowe, serwery MCP i hooki działają poza nim. Przy długich sesjach bez nadzoru autor zaleca jednorazowe maszyny w chmurze z ograniczonym ruchem wychodzącym i sekretami trzymanymi poza maszyną.

Bardzo praktyczny jest szczegół o hooku Stop w Claude Code. Kod wyjścia 2 blokuje zakończenie pracy i oddaje agentowi treść błędu. Kod 1, którym zwykle kończą się testy, jest traktowany jak zepsuty hook i agent po prostu kończy. Trzeba więc jawnie zamienić porażkę testów na dwójkę. Hook pozostaje jednak pętlą zwrotną, a bramką przed scaleniem jest CI z ochroną gałęzi. Agent z prawem zapisu może przecież zazielenić build przez osłabienie testów, poluzowanie konfiguracji TypeScript albo edycję własnych hooków. Stąd CODEOWNERS na katalogu workflow, ustawieniach agenta, testach akceptacyjnych i plikach konfiguracyjnych. W komentarzach pod wpisem ktoś dorzuca dobry pomysł, żeby montować testy tylko do odczytu i uruchamiać w CI testy pobrane z głównej gałęzi.

Co autor pomija? Utrzymanie. Listy zakazów, skrypty hooków i reguły właścicieli też się starzeją, a zespół, który ciągle trafia na fałszywe blokady, szybko zacznie je wyłączać. Przykłady ze Stripe, gdzie powstaje ponad 1300 pull requestów od agentów tygodniowo, i z OpenAI pochodzą z firm, które stać na budowanie takiej infrastruktury. Trzy osoby z jednym repozytorium mają inny budżet. Całość opiera się też na cudzych publikacjach, których sam nie sprawdzałem. Testy też mogą być po prostu słabe, a wtedy deterministyczna bramka przepuszcza zły kod z pełną powtarzalnością.

**Key takeaways:**
- Jeśli regułę da się sprawdzić kodem, systemem operacyjnym albo CI, nie powinna zależeć od promptu.
- Ręczne zatwierdzanie komend i klasyfikator zmniejszają ryzyko, ale go nie usuwają.
- W hooku Stop w Claude Code porażka testów musi kończyć się kodem 2.
- Testy, konfigurację i ustawienia agenta warto chronić przez CODEOWNERS i obowiązkowy przegląd.

**Why do I care:** To tekst, który wysłałbym całemu zespołowi. Większość frontendowych repozytoriów ma już linter, typy i CI, więc fundament leży gotowy i kosztuje jedno popołudnie, żeby dopiąć ochronę gałęzi oraz właścicieli plików. Prompt zostawiłbym na rzeczy, których maszyna nie oceni, czyli intencję, kompromisy i sens architektury. A jeśli jedyną ochroną przed skasowaniem czegoś ważnego jest zdanie wielkimi literami, to tej ochrony nie masz.

**Link:** [Deterministic tools over prompts: harness engineering for agents](https://evertonresende.com/en/blog/deterministic-tools-over-probabilistic-prompts)

## Agents API od SMTPfast, czyli własna skrzynka dla agenta

**TLDR:** SMTPfast pozwala jednym wywołaniem API utworzyć dla agenta adres e-mail, skrzynkę i klucz ograniczony do tej skrzynki. Domyślne limity to 20 wiadomości na godzinę i 100 dziennie. To ogłoszenie samego dostawcy, więc czytaj je z tą poprawką.

**Summary:** Dotąd konfiguracja wymagała trzech kroków, czyli założenia skrzynki, wygenerowania klucza do niej i ustawienia limitów. Ostatni łatwo było pominąć i wręczyć agentowi klucz z pełnymi uprawnieniami. Teraz wszystko dzieje się naraz, a bezpieczne limity są włączone od początku. Jeśli któryś etap się nie uda, nic nie powstaje i nie zostaje żaden osierocony klucz.

Agent może czytać, przygotowywać i wysyłać pocztę tylko ze swojej skrzynki. Można też wskazać dozwolonych odbiorców lub domeny. Właściciel zespołu może agenta zawiesić, wymienić mu klucz albo go usunąć, a klucz agenta nie pozwala tworzyć kolejnych agentów ani luzować własnych limitów. Serwer MCP firmy udostępnia te same operacje i prosi o potwierdzenie przy tworzeniu, wymianie klucza i usuwaniu.

Ten kierunek mi się podoba, bo bezpieczne ustawienia domyślne działają lepiej niż akapit w dokumentacji. Ogłoszenie omija jednak najtrudniejszy problem. Agent czytający pocztę czyta treści od obcych ludzi, a więc także potencjalny prompt injection. Ograniczony klucz chroni resztę konta, ale nie powstrzyma agenta przed odesłaniem danych z rozmowy na adres, który podsunął napastnik, jeśli lista odbiorców jest pusta. Ustawiłbym ją od pierwszego dnia.

Komentujący pod wpisem zwraca też uwagę, że przy takim podejściu rekordy SPF, DKIM i DMARC stają się infrastrukturą agentów. Popsuta konfiguracja domeny oznacza, że poczta agenta jest niewiarygodna, zanim ktokolwiek przeczyta treść. W ogłoszeniu nie ma nic o reputacji domeny ani o tym, co widzi audytor po incydencie.

**Key takeaways:**
- Jedno wywołanie tworzy skrzynkę i klucz z limitami włączonymi domyślnie.
- Klucz agenta nie pozwala mu rozszerzać własnych uprawnień.
- Listę dozwolonych odbiorców trzeba ustawić samemu i warto to zrobić.
- Ryzyko prompt injection z przychodzącej poczty zostaje po Twojej stronie.

**Why do I care:** Dla architekta to dobry wzorzec do skopiowania, nawet jeśli nie korzystasz z tego dostawcy. Agent dostaje osobną tożsamość, wąski klucz, limity i przycisk zawieszenia. Tak samo projektowałbym dostęp agenta do dowolnego wewnętrznego API. Współdzielony klucz administratora w zmiennej środowiskowej to proszenie się o kłopoty.

**Link:** [Agents API: an email address and an API key for an AI agent, in one call](https://smtpfa.st/blog/agents-api)

## AI Badger 0.9.4, czyli mapa kodu przed pracą z AI

**TLDR:** AI Badger to lokalne narzędzie wiersza poleceń, które pomaga wybrać kontekst z repozytorium i przekazać go modelowi bez dawania mu dostępu do całości. Nowe polecenie generuje raport HTML z mapą kodu i układem pakietów. Raport otwiera się w przeglądarce bez serwera i chmury.

**Summary:** Zanim poprosisz model o przegląd kodu albo zmianę, musisz wiedzieć, co mu pokazać. AI Badger ma w tym pomagać przy przeglądach, dyskusjach o projekcie i zadaniach implementacyjnych. Wybierasz pliki i sam decydujesz, co opuszcza Twój komputer.

Nowość to dwa widoki z jednego polecenia. Pierwszy jest interaktywną mapą prostokątów, która pokazuje, gdzie leży kod, ile zajmują foldery i jak rozkładają się języki. Drugi to przeszukiwalna lista pakietów i modułów z filtrami języków, metadanymi projektu i przykładowymi plikami. W serii 0.9 doszły też konfiguracja na poziomie projektu, przegląd pojedynczych commitów i zakresów, lepsze wykrywanie modułów oraz mniejsze zużycie pamięci.

Ręczne wybieranie kontekstu brzmi trochę staroświecko, skoro agenci sami przeszukują repozytorium. Ma jednak sens tam, gdzie polityka firmy zabrania dawać narzędziu pełny dostęp. Autor nie wyjaśnia natomiast, czy narzędzie pilnuje, by w wybranym kontekście nie wylądowały sekrety, i nie pokazuje, że ręcznie dobrany kontekst daje lepsze odpowiedzi niż automatyczny. Rozmiar folderu też nie mówi, które miejsca są ważne. Duży katalog z wygenerowanym kodem zdominuje mapę, a mały moduł z logiką płatności prawie zniknie.

**Key takeaways:**
- Narzędzie działa lokalnie i nie wymaga dawania modelowi dostępu do repozytorium.
- Polecenie mapy tworzy samodzielny raport HTML z dwoma widokami struktury.
- Mapa rozmiarów pomaga się zorientować, ale nie wskazuje, co jest istotne.

**Why do I care:** Przydałoby mi się to przy wejściu w obcy monorepo, niezależnie od AI. Jako konsultant w pierwszym tygodniu chcę zobaczyć, gdzie jest masa kodu i jak pakiety się dzielą. W codziennej pracy z agentem, który sam czyta pliki, zysk będzie mniejszy. Warto spróbować, jeśli masz ograniczenia dotyczące tego, co może trafić do modelu.

**Link:** [AI Badger 0.9.4: Explore your codebase before working with AI](https://daily.dev/posts/u8pBRPBij)
