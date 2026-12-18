---
title: "Agenci AI pod lupą: standardy kodowania, Skydive, lokalne asystenty i tańszy kontekst"
excerpt: "Przegląd pięciu postów o agentach AI: zasady dla agentów kodujących, Skydive od OpenAI i jego otwarte alternatywy, lokalny agent Linger, przycinanie kontekstu przez AST oraz samodzielnie hostowane zamienniki Muse."
publishedAt: "2026-12-18"
slug: "agenci-ai-standardy-skydive-linger-tzero-muse"
hashtags: "#dailydev #ai #agents #open-source #mcp #llm #devtools #generated #pl"
source_pattern: "daily.dev"
---

## 15y-senior-coding-standards, czyli zasady dla agentów kodujących

**TLDR:** Otwarty Agent Skill ma sprawić, żeby agenci AI przestali przesadnie komplikować drobne zadania i naginać testy do zielonego CI. Pomysł jest rozsądny, ale zamiast mierzalnego efektu dostajemy głównie zestaw reguł.

**Summary:** Autor wychodzi od znanego problemu: ogólne polecenie w stylu „pisz czysty kod" nie powstrzymuje agenta przed przeinżynierowaniem małej zmiany, osłabianiem padających testów ani po cichu psutymi wywołaniami we współdzielonym kodzie. Odpowiedzią jest projekt 15y-senior-coding-standards, niezależny od języka skill, który czyta każdy agent rozumiejący pliki SKILL.md lub AGENTS.md, w tym Claude Code, Cursor, Codex, Copilot i Windsurf.

Rdzeń jest krótki, mniej więcej dwieście czterdzieści linii z regułami, przepływem pracy i piętnastopunktową listą kontrolną na koniec. Dłuższe poradniki o rozszerzalności, komponentach UI, testowaniu i narzędziach leżą osobno i ładują się tylko wtedy, gdy zadanie ich potrzebuje. To rozsądne podejście do budżetu kontekstu. Projekt rozróżnia też tryb produkcyjny i lekki: skrypty jednorazowe i prototypy nie muszą przechodzić przez TDD, ale zasady bezpieczeństwa zostają zawsze, czyli ścisłe typy, brak połykanych błędów, ograniczone pętle i limity czasu, czas w UTC, pieniądze jako liczby całkowite lub dziesiętne oraz sekrety wyłącznie ze zmiennych środowiskowych.

Najciekawsze są dwie rzeczy. Po pierwsze, wzorce takie jak Registry czy Strategy wolno budować z góry tylko dla pojęć naprawdę wielowariantowych, na przykład dostawców OAuth, bramek płatności czy kanałów powiadomień. Dla usługi z jedną implementacją nie powstaje żaden zbędny interfejs. Po drugie, przed zmianą współdzielonej funkcji, typu, zapytania lub endpointu agent musi znaleźć wszystkich wywołujących, dopisać test charakteryzujący, jeśli brakuje pokrycia, i przetestować wszystkie dotknięte funkcje. Do tego dochodzi dyscyplina agenta: nie wolno osłabiać, pomijać ani usuwać testu, żeby przeszedł, nie wolno udawać sukcesu, a po dwóch lub trzech nieudanych próbach trzeba przestać i zgłosić hipotezy.

Warto zauważyć pytanie z komentarza pod postem: co, gdy zamierzona zmiana zachowania faktycznie unieważnia stary test? Reguła „nigdy nie ruszaj testów" tego nie rozstrzyga, a autor nie mówi, jak agent ma odróżnić uprawnioną aktualizację od naginania wyniku. Brakuje też jakiegokolwiek pomiaru, czy te reguły realnie poprawiają jakość kodu, a nie tylko dobrze brzmią.

**Key takeaways:**
- Skill jest niezależny od narzędzia i działa wszędzie tam, gdzie agent czyta SKILL.md lub AGENTS.md.
- Szczegółowe poradniki ładują się na żądanie, co oszczędza kontekst.
- Reguły bezpieczeństwa obowiązują także w trybie lekkim, a wzorce rozszerzalności stosuje się tylko dla pojęć wielowariantowych.
- Zakaz osłabiania testów jest słuszny, ale nie opisuje, kiedy test wolno legalnie zmienić.

**Why do I care:** Każdy zespół, który wpuścił agentów do repozytorium, prędzej czy później zobaczy test przepisany tak, żeby przeszedł. Sensowne jest, żeby takie zasady żyły w repozytorium jako wersjonowany plik, a nie w głowie jednej osoby. Nie kupowałbym jednak tego skilla na wiarę. Bez eval-a, który porównuje wyniki z regułami i bez nich, to nadal opinia, a nie inżynieria.

**Link:** [How to Make AI Coding Agents Write Code Like a 15-Year Senior Engineer](https://daily.dev/posts/pOlFGp0Bq)

## OpenAI Skydive i otwarte alternatywy

**TLDR:** OpenAI wypuściło Skydive, funkcję ChatGPT sterującą Makiem na podstawie głosu lub tekstu. Kilka dni później pojawiły się otwarte odpowiedniki, takie jak Opensky i Freefall, które kopiują pomysł, ale nie deklarują tej samej szybkości.

**Summary:** Skydive to nowy interfejs w aplikacji ChatGPT na macOS. Mówisz lub piszesz, czego chcesz, a system patrzy na ekran, klika, wpisuje tekst i nawiguje po aplikacjach. Możesz obserwować pracę, poprawiać kierunek w trakcie, a agent potrafi nawet narysować na ekranie kółko wokół przycisku, który należy kliknąć. Zatrzymanie to ekranowy przycisk stop, dwukrotny Escape albo ruch myszą.

Szybkość wynika ze zmiany architektury. Wcześniejsi agenci używający komputera działali w pętli: zrzut ekranu, pytanie do modelu, akcja, powtórka, a każdy krok czekał na pełny obieg do serwera. Skydive przesyła do modelu żywy obraz wideo całego pulpitu, a głos przyjmuje jako tokeny audio. OpenAI podaje siedemnastokrotnie szybszą odpowiedź na poziomie domyślnym i dwudziestosześciokrotną na najszybszym, a typowe zadanie ma trwać około dwóch minut zamiast jedenastu. To liczby producenta, nie niezależny pomiar.

Dostępność jest wąska: tylko macOS, plany Pro i Business Premium, poza EOG, Szwajcarią i Wielką Brytanią dla Pro, z tygodniowym limitem godzin od pięciu na Pro 100 do dwudziestu pięciu na Pro 500. Windows ma dopiero nadejść. W tę lukę weszły projekty open source. Opensky na licencji MIT działa na macOS, Windows i Linuksie i współpracuje z ChatGPT przez Codex, Gemini Live, OpenRouter albo lokalne modele Ollama. Freefall, również MIT i najpopularniejszy z alternatyw, dodaje serwer MCP, bramkę bezpieczeństwa i obsługę modeli lokalnych.

Autor uczciwie zaznacza, że otwarte narzędzia odtwarzają pomysł, a nie szybkość: w ich opisach nie ma nic o siedemnastokrotnym przyspieszeniu. Pomija natomiast pytanie, co oznacza strumień całego pulpitu do chmury z perspektywy poufności, choć sam radzi, żeby najpierw przeczytać sekcję o prywatności, bo tryby chmurowe wysyłają ekran i mikrofon do wybranego dostawcy.

**Key takeaways:**
- Skydive zastępuje pętlę zrzutów ekranu strumieniem wideo i dźwiękiem jako tokenami audio.
- Deklarowane przyspieszenie to 17 i 26 razy, ale to dane producenta.
- Dostęp jest ograniczony do macOS, wybranych planów i tygodniowego limitu godzin.
- Opensky i Freefall są wieloplatformowe i modelowo niezależne, ale nie obiecują tej samej szybkości.

**Why do I care:** To jest sygnał, że agenci sterujący interfejsem przestają być demem, a to zmienia sposób myślenia o testach end-to-end i o dostępności aplikacji. Jeśli agent klika po pikselach, to czytelny, semantyczny interfejs staje się zaletą także dla niego. Jako architekt patrzyłbym przede wszystkim na model zagrożeń: agent z dostępem do całego ekranu to nowa powierzchnia ataku, której większość firm jeszcze nie ma w polityce bezpieczeństwa.

**Link:** [OpenAI Skydive and the Open-Source Alternatives: Opensky, Freefall and Others](https://daily.dev/posts/TquPYNzDb)

## Linger, osobisty agent AI uruchamiany lokalnie

**TLDR:** Linger to otwarty agent AI na pulpit, który ma działać na lokalnych modelach, pamiętać kontekst i obsługiwać głos. Post jest krótki i marketingowy, więc o rzeczywistej jakości niewiele z niego wynika.

**Summary:** Autor przedstawia Lingera jako coś w rodzaju Claude'a działającego w całości na twoim komputerze. Obietnice są znajome: lokalne modele, prywatność danych, brak opłat za tokeny w chmurze, obsługa głosowa i pamięć kontekstu, dzięki której asystent ma proaktywnie załatwiać sprawy. Projekt jest otwarty, a kod leży na GitHubie w organizacji simplexai-labs.

Najbardziej interesujące według autora jest to, że Linger ma udostępniać duże modele nawet na sprzęcie konsumenckim dzięki wydajnej technice inferencji. Tyle że post nie podaje żadnych szczegółów: ani jakie to modele, ani jakiej jakości, ani na jakim sprzęcie, ani jak wypada to w porównaniu z chmurą. Kończy się pytaniem, czy zaufałbyś lokalnemu agentowi w codziennych zadaniach.

To właśnie tutaj brakuje najwięcej. Lokalność rozwiązuje kwestię prywatności, ale nie rozwiązuje kwestii uprawnień: agent, który „proaktywnie załatwia sprawy", nadal może zrobić coś niechcianego na twoich plikach. Hasło o braku opłat za tokeny pomija też koszt sprzętu i prądu oraz to, że mniejszy model zwykle radzi sobie gorzej.

**Key takeaways:**
- Linger to otwarty agent desktopowy z lokalną inferencją, pamięcią kontekstu i głosem.
- Post nie podaje modeli, wymagań sprzętowych ani żadnych pomiarów.
- Lokalne uruchomienie poprawia prywatność, ale nie zastępuje kontroli uprawnień agenta.

**Why do I care:** Traktuję to jako listę rzeczy do sprawdzenia, a nie rekomendację. Lokalny agent ma sens w firmach, gdzie kod i dane nie mogą wyjść poza sieć, ale dopiero test na własnym sprzęcie pokaże, czy jakość wystarcza do pracy. Zanim ktokolwiek da mu dostęp do repozytorium, warto zapytać, co dokładnie oznacza tu „proaktywnie".

**Link:** [Meet Linger: Your Own Personal AI Agent, Running Locally on Your PC!](https://daily.dev/posts/qAgAVYJEg)

## Cięcie zużycia API Claude'a o 95 procent dzięki przycinaniu kontekstu

**TLDR:** Autor zbudował TZeroAlgorithm, silnik przycinający kod do zarysu opartego na AST i działający jako serwer MCP. Na snapshotcie 352 plików liczba tokenów spadła z około 1,79 miliona do około 98 tysięcy.

**Summary:** Teza jest prosta: karmienie agenta surowym kodem źródłowym setek plików to nie tylko palenie pieniędzy na kredytach API, ale też topienie modelu w szumie. Autor pokazuje, że w jego snapshotcie surowy kod zajął 1 790 208 tokenów. Jego narzędzie zamiast tego przekazuje agentowi strukturalny zarys drzewa składniowego, co dało 98 461 tokenów, czyli spadek o 94,5 procent.

Narzędzie jest otwarte i działa lokalnie. Instaluje się je przez pip lub npx, podłącza do klienta MCP, takiego jak Claude Code, Cursor czy OpenHands, a następnie podaje prawdziwy błąd do zdiagnozowania. Autor twierdzi, że agent szybciej znajduje właściwe pliki, szybciej uruchamia testy i rzadziej halucynuje.

Tytuł mówi o redukcji kosztu ze stu tysięcy do pięciu tysięcy dolarów, ale w treści nie ma żadnego uzasadnienia tej kwoty. Jedyny konkretny pomiar dotyczy liczby tokenów na jednym repozytorium. Nie ma też porównania jakości: czy agent z samym zarysem rozwiązuje te same zadania równie dobrze, skoro nie widzi ciał funkcji? Mniej tokenów to tylko połowa równania, a druga połowa to odsetek poprawnie rozwiązanych problemów.

**Key takeaways:**
- Przycinanie kodu do zarysu AST zmniejszyło liczbę tokenów o 94,5 procent na jednym repozytorium.
- Narzędzie działa jako lokalny serwer MCP i łączy się z popularnymi klientami agentów.
- Deklaracja oszczędności 100 tysięcy dolarów nie ma poparcia w danych z postu.
- Brakuje pomiaru, czy jakość rozwiązań agenta się nie pogarsza.

**Why do I care:** Zarządzanie kontekstem to dziś jeden z głównych kosztów pracy z agentami, więc kierunek jest słuszny. Zarys zamiast pełnego kodu to w gruncie rzeczy ten sam pomysł, który ludzie stosują, czytając strukturę projektu przed zagłębieniem się w pliki. Zanim jednak zespół wdroży coś takiego, powinien zmierzyć wskaźnik rozwiązanych zadań przed i po, bo tania odpowiedź błędna jest droższa niż droga poprawna.

**Link:** [How I cut my Claude API usage by 95% (100K → 5K Dollar)](https://daily.dev/posts/sKgAHHhKz)

## Otwarte, samodzielnie hostowane alternatywy dla Muse

**TLDR:** Muse to asystent Mety wykonujący zadania przez przeglądarkę na serwerach firmy. Autor porównuje pięć otwartych zamienników, które można uruchomić u siebie: OpenClaw, Hermes Agent, Rakazo, Leon i Khoj.

**Summary:** Punkt wyjścia to ograniczenia Muse. Nie da się go hostować samodzielnie, domyślnie wykorzystuje twoje interakcje do trenowania modeli Mety, dopóki nie wyłączysz tego w ustawieniach, i nie pozwala wybrać modelu, bo zawsze działa na Muse Spark. Jeśli chcesz innego dostawcę, własną subskrypcję Claude'a lub ChatGPT albo model lokalny, musisz sięgnąć po coś innego.

OpenClaw łączy się z dwudziestoma dziewięcioma kanałami, w tym WhatsApp, Telegram, Discord, Slack, Signal i iMessage, pamięta preferencje i szczegóły projektów, potrafi przeglądać strony, wypełniać formularze, zarządzać pocztą i kalendarzem, pracować na plikach i uruchamiać polecenia. Hermes Agent stawia na zadania cykliczne i pamięć współdzieloną między aplikacjami. Rakazo pozwala wykorzystać istniejącą subskrypcję Claude'a lub ChatGPT. Leon służy do budowania asystenta z własnymi umiejętnościami, a Khoj do badań w dokumentach i w sieci.

Autor zastrzega, że wszystkie pięć da się hostować samodzielnie, ale połączone usługi AI nadal mogą kosztować lub odbierać twoje dane. To ważne zastrzeżenie, bo „samodzielnie hostowane" łatwo pomylić z „prywatne". Jeśli narzędzie wysyła zapytania do zewnętrznego modelu, kontrola nad danymi kończy się na twojej granicy sieci. W tekście brakuje też oceny dojrzałości projektów i ryzyka, jakie niesie agent z dostępem do poczty i kalendarza.

**Key takeaways:**
- Muse nie da się hostować samodzielnie, domyślnie służy do trenowania modeli i narzuca model Muse Spark.
- Pięć alternatyw pokrywa komunikatory, zadania cykliczne, użycie istniejącej subskrypcji, własne umiejętności i badania.
- Samodzielny hosting nie gwarantuje prywatności, jeśli narzędzie wywołuje zewnętrzne modele.

**Why do I care:** To przede wszystkim przegląd dla osób wybierających narzędzie, a nie temat architektoniczny, ale pokazuje powtarzający się wzorzec: agent to warstwa orkiestracji, a model jest wymienny. Warto to mieć w głowie przy projektowaniu własnych integracji, żeby nie wiązać produktu z jednym dostawcą. Przed wpuszczeniem takiego agenta do skrzynek pocztowych firmy przeprowadziłbym normalny przegląd bezpieczeństwa, tak jak dla każdej innej aplikacji z szerokimi uprawnieniami.

**Link:** [Best Open Source Muse Alternatives You Can Self-Host](https://daily.dev/posts/HOxOlnDgz)
