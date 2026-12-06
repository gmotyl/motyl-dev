---
title: "HackerNoon: ostatnie ludzkie wydanie SQLite, diagnozowanie TCP/IP i Kotlin przeciw gałęziom utrzymaniowym"
excerpt: "Wywiad z twórcą SQLite o falach zgłoszeń błędów od AI, siedem problemów TCP/IP z metodą diagnozy oraz jak jedna gałąź i Gradle zastąpiły pięć gałęzi utrzymaniowych."
publishedAt: "2026-12-05"
slug: "hackernoon-ostatnie-ludzkie-wydanie-sqlite-tcpip-kotlin-gradle"
hashtags: "#hackernoon #sqlite #database #ai #testing #networking #kotlin #devops #generated #pl"
source_pattern: "HackerNoon"
---

## Ostatnie ludzkie wydanie SQLite

**TLDR:** D. Richard Hipp mówi, że SQLite 3.54.1 było ostatnim wydaniem napisanym w całości przez ludzi. Od połowy października dostaje po kilkanaście, a czasem ponad czterdzieści zgłoszeń dziennie, głównie od AI, i radzi sobie dzięki testom z 100% pokryciem MC/DC.

**Summary:** Tekst to profil oparty na wideorozmowie z 3 grudnia 2026. Hipp opowiada, że w połowie października coś się zmieniło i zaczęły spływać zgłoszenia pisane przez maszyny. Często dotyczą drobiazgów, których człowiek by nie trafił, a część wynika z błędnego rozumienia dokumentacji. Wszystkie trzeba i tak przeanalizować. Zespół obsługiwał kiedyś trzy lub cztery błędy dziennie, teraz około dwudziestu.

Historia sięga roku 2000, kiedy Hipp pracował przy oprogramowaniu kontroli uszkodzeń dla niszczyciela. Serwer bazy danych mógł paść w chwili, gdy okręt dostał trafienie, więc pomysłem była baza jako biblioteka, bez serwera, sieci i administratora. Hipp oddał kod do domeny publicznej, a utrzymanie sfinansował wsparciem i certyfikatami tytułu prawnego. Dziś SQLite ma około 156 tysięcy linii kodu produkcyjnego w C i około 92 miliony linii testów i skryptów. Zobowiązanie do 100% MC/DC zajęło mu rok pracy po sześćdziesiąt godzin tygodniowo, a po jego spełnieniu zgłoszenia od Androida ustały. Pełny przebieg testów trwa dziś około trzydziestu sekund.

W obecnej fali zespół oddaje zgłoszenia agentom AI, które proponują łatkę i testy, ale pod ścisłym nadzorem. Praca w trybie otwartej pętli, jak mówi Hipp, nie wyszła, bo agenci produkują "kulę błota". Agenci działają tylko na jednorazowych serwerach bez haseł i danych. Zespół zakłada, że kod agentów jest w domenie publicznej, i przyznaje, że to niesprawdzony grunt prawny. Hipp nie wyklucza, że kiedyś ktoś jednym promptem wygeneruje lepszą bazę, a on sam nie wie, czy będzie wtedy dalej pracował do 2050.

**Key takeaways:**
- Pełne pokrycie MC/DC pozwala poprawiać błędy bez obawy o nowe regresje i skraca pętlę do pół minuty.
- Agenci AI sprawdzają się pod nadzorem człowieka, bez nadzoru produkują bałagan.
- SQLite ma wsparcie deklarowane do 2050 roku, więc każda nowa funkcja to wieloletnie zobowiązanie.

**Why do I care:** To najlepszy argument za testami, jaki ostatnio czytałem. Zespół dwóch aktywnych osób wytrzymuje zalew zgłoszeń, bo zainwestował w weryfikację sprzed lat, a nie w armię recenzentów. Tekst jest jednak profilem napisanym z sympatią. Nie ma w nim niezależnej opinii o jakości łatek od agentów ani liczby zgłoszeń, które okazały się prawdziwymi lukami. Dla mnie wniosek jest praktyczny: jeśli twój projekt nie ma testów, które dają zaufanie do zmiany, to AI w zespole przyspieszy chaos.

**Link:** [The Last Human Release of SQLite](https://hackernoon.com/the-last-human-release-of-sqlite)

## Siedem problemów TCP/IP i diagnoza bez zgadywania

**TLDR:** Poradnik pokazuje, że ping nie dowodzi działania aplikacji. Proponuje przejście warstwami przez siedem klas problemów, od interfejsu po utratę pakietów i MTU, oraz laboratorium z lokalnym serwerem Pythona.

**Summary:** Punkt wyjścia to stanowisko, które pinguje serwer aplikacji, ma adres IP i działającą bramę, a mimo to nie otwiera aplikacji. Autor twierdzi, że najważniejsza umiejętność to wiedza, którą część komunikacji sprawdza dana komenda i co jej wynik naprawdę dowodzi. Udany ping nie oznacza, że serwer przyjmuje połączenia TCP, a połączenie TCP nie gwarantuje udanego TLS.

Siedem kategorii to awarie interfejsu, błędna konfiguracja IP, problemy z DHCP, routing, DNS, nieudane połączenia TCP oraz utrata pakietów, opóźnienia i MTU. Dla każdej autor podaje polecenia z Windows i Linuksa, na przykład Get-NetAdapter i ip link, route print i ip route, Test-NetConnection i nc. Przydatna jest uwaga, że adres z zakresu 169.254 sugeruje brak dzierżawy DHCP, ale sam nie wskazuje przyczyny, oraz że brak odpowiedzi pośredniego routera w traceroute nie dowodzi, że router gubi ruch aplikacji. Laboratorium jest proste: uruchamiasz serwer HTTP w Pythonie na 127.0.0.1, sprawdzasz ping, TCP i HTTP, zatrzymujesz serwer i powtarzasz testy. Ping nadal działa, a TCP i HTTP już nie.

**Key takeaways:**
- Każdy test sprawdza inną warstwę i nie wolno z jednego wyniku wnioskować o pozostałych.
- Zbieraj dowody przed zmianą konfiguracji i zmieniaj jedną rzecz naraz.
- Wyłączenie zapory jako pierwszy ruch zwykle ukrywa prawdziwą przyczynę.

**Why do I care:** To materiał raczej dla administratorów niż frontendowców, ale każdy, kto debuguje "u mnie działa", zna ten scenariusz. Warto go przeczytać przy okazji awarii na proxy, CDN albo VPN. Autor sam zaznacza, że wyniki w tabeli lab to oczekiwania, a nie niezależnie wykonany pomiar. Za długość tekstu brakuje mi też przykładu, jak odróżnić problem MTU od przeciążenia, bo tu zostaje na poziomie ogólnych objawów.

**Link:** [7 TCP/IP Networking Problems and How to Diagnose Them Without Guessing](https://hackernoon.com/7-tcpip-networking-problems-and-how-to-diagnose-them-without-guessing)

## Kotlin i Gradle zamiast pięciu gałęzi utrzymaniowych

**TLDR:** Autor musiał backportować wtyczkę z Javy 21 aż do Javy 8 i miał pięć gałęzi. Zastąpił je jedną gałęzią, przepisując kod na Kotlina i dobierając w Gradle pliki zgodne ze starszym API platformy.

**Summary:** Autor pracuje nad wtyczką do dwudziestoletniej platformy w Javie, wspierającej wiele wersji. Miał zachować zgodność z najstarszą wersją używaną przez klientów, więc zmiany w konstrukcjach języka, API Javy i API platformy oraz konfiguracji CI trzeba było obsłużyć w pięciu gałęziach. Prawdziwy ból przyszedł z PR-ami od Renovate. Każdy trzeba było zatwierdzić na głównej gałęzi, a potem cherry-pickować do pozostałych, a kolega musiał zatwierdzać każdy z nich osobno.

Różnice w Javie i jej API rozwiązał Kotlin, który generuje bytecode zgodny z Javą 8. Migrację zrobiono z pomocą AI, najpierw testy, potem kod produkcyjny, z podniesieniem wyniku mutacyjnego, żeby testy łapały regresje. Różnice w API platformy obsłużył Gradle. Główny kod jest zgodny z aktualnymi wersjami, a w osobnym katalogu legacy leżą pliki o tej samej nazwie i sygnaturze dla starego API. Przy budowaniu pod starą platformę plik legacy jest kopiowany nad fasadę przed kompilacją. Kod skryptów przeniesiono do buildSrc, żeby plik budowania został deklaratywny.

**Key takeaways:**
- Kotlin pozwolił uniknąć bazy kodu w Javie 8, której nikt nie chciał utrzymywać.
- Podmiana plików przed kompilacją rozwiązuje różnice w API platformy bez osobnych gałęzi.
- Autor świadomie wymienił prostszy build na jedną gałąź.

**Why do I care:** Zamiana pięciu gałęzi na jedną to realna oszczędność, ale tekst zbywa koszty. Mechanizm podmiany plików przed kompilacją utrudnia nawigację w IDE i może ukryć błąd w wariancie, którego nie ma w lokalnym buildzie. Brakuje informacji, jak zespół testuje każdy wariant w CI. Dla mnie to dobry wzorzec fasady dla jednego, dwóch breaking changes, ale przy większej liczbie zmian zacząłbym od pytania, czy tak długie wsparcie wstecz ma jeszcze sens.

**Link:** [Kotlin and Gradle Saved Me From Maintenance Branch Hell](https://hackernoon.com/kotlin-and-gradle-saved-me-from-maintenance-branch-hell)
