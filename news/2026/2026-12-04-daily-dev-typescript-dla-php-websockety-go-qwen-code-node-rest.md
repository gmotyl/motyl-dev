---
title: "daily.dev: TypeScript dla programistów PHP, WebSockety w Go od zera, Qwen Code 0.29.3 i Node.js z TypeScriptem do REST API"
excerpt: "Cztery krótkie lektury: typy z PHP przenoszone do TypeScriptu, serwer WebSocket w samej bibliotece standardowej Go, wydanie Qwen Code i argumenty za Node.js w API."
publishedAt: "2026-12-04"
slug: "daily-dev-typescript-dla-php-websockety-go-qwen-code-node-rest"
hashtags: "#dailydev #frontend #typescript #php #go #nodejs #agents #generated #pl"
source_pattern: "daily.dev"
---

## TypeScript dla programistów PHP

**TLDR:** Kto pisze w PHP z typami, ma w TypeScripcie łatwy start, bo pojęcia mapują się prawie jeden do jednego. Autor przekonuje, że opłaca się to przy kodzie JavaScript z prawdziwą logiką.

Poradnik opiera się na prostych odpowiednikach. Nullowalny typ ze znakiem zapytania w PHP staje się w TypeScripcie unią z null, opisy kształtu tablic w PHPDoc zamieniają się w interfejsy, a adnotacja szablonu w prawdziwe generyki. Dla WordPressa autor wskazuje wp-scripts, który buduje TypeScript na podstawie pliku tsconfig, i radzi włączyć tryb strict od pierwszego dnia.

Wartość pokazuje na dwóch przykładach: kompilator łapie nulle zwracane przez wyszukiwanie elementu w DOM oraz literówki w unii napisów opisującej status wpisu. Wdrożenie można robić stopniowo, bo opcja allowJs pozwala mieszać stare pliki z nowymi.

Warto zapytać, czego tu brakuje. Artykuł traktuje typy jak darmowy zysk, a pomija koszt narzędzi budujących, utrzymania konfiguracji i faktu, że typy znikają w runtime. Dla zespołu WordPressowego z kilkoma skryptami frontendowymi to może być więcej ceremonii niż korzyści.

**Key takeaways:**
- Typy PHP przenoszą się do TypeScriptu niemal jeden do jednego.
- Strict warto włączyć od początku, a migrację robić przez allowJs.
- Zysk jest największy tam, gdzie JavaScript ma realną logikę, nie pojedyncze skrypty.

**Why do I care:** Dla mnie to dobry materiał do wysłania komuś z backendu, kto boi się frontendu. Typowanie to wspólny język i obniża próg wejścia do kodu po stronie przeglądarki. Ale nie uwierzę w "opłaca się zawsze": przy trzydziestu liniach JavaScriptu w motywie narzut konfiguracji bywa większy niż zysk.

**Link:** [TypeScript for PHP Developers: Practical Guide](https://daily.dev/posts/0ycUVMDbr)

## WebSockety w Go od zera, bez zewnętrznych pakietów

**TLDR:** Tutorial pokazuje, jak zbudować serwer zgodny z RFC 6455, hub czatu grupowego i router wiadomości prywatnych, używając wyłącznie biblioteki standardowej Go.

Autor dzieli pracę na pięć etapów. Zaczyna od uścisku dłoni przy aktualizacji połączenia HTTP, który wymaga dowodu opartego na SHA-1 i Base64 oraz przejęcia surowego gniazda TCP. Potem dekoduje ramki binarne, odmaskowuje dane operacją XOR i wprowadza limit rozmiaru ładunku 10 MB. Kolejny krok to rozdzielenie odczytu i zapisu na osobne gorutyny.

Czat grupowy opiera się na hubie, którego stan należy do jednej gorutyny i komunikuje się kanałami. Dodatkowy etap dokłada routing wiadomości prywatnych w formacie JSON oraz obsługę Ping i Pong. Autor opisuje też typowe pułapki: końcówki linii CRLF, czytanie z bufora zamiast z surowego połączenia i kolejność uruchamiania gorutyn.

Brakuje tu rozmowy o skali. Hub z jednym właścicielem stanu jest elegancki, ale nic nie mówi o backpressure, wolnych klientach ani o tym, kiedy sięgnąć jednak po sprawdzoną bibliotekę.

**Key takeaways:**
- Handshake WebSocket to zwykłe HTTP, po którym przejmujesz gniazdo.
- Jedna gorutyna jako właściciel stanu upraszcza hub czatu.
- Najczęstsze błędy to bufor, CRLF i kolejność startu gorutyn.

**Why do I care:** Nie napiszę własnego serwera WebSocket w produkcji, ale taki tutorial naprawdę uczy, co robi biblioteka, którą wywołuję. Gdy debuguję zrywające się połączenia w aplikacji frontendowej, rozumienie ramek i Ping z Pong oszczędza godziny.

**Link:** [What Are WebSockets? A Comprehensive Go TutorialFrom](https://daily.dev/posts/4zcQPtpFA)

## Qwen Code 0.29.3

**TLDR:** Wydanie poprawia Web Shell i tryb Harness typu pull-only, bez znanych zmian łamiących zgodność. Obejmuje 72 pull requesty.

W Web Shell pasek stanu strumieniowania dostał podpowiedź z szacunkiem, klikalny przycisk zatrzymania, czytelniejsze wskazówki dla anulowania klawiszem Esc oraz czas trwania w czterech wersjach językowych. Uzupełniono luki w chińskiej lokalizacji, a kod narzędzia exec pokazuje się z podświetlaniem składni JavaScript.

Pule Harness w trybie pull-only mogą teraz przygotowywać zarządzane pakiety rozszerzeń przez magazyn obiektowy, zamiast kończyć się błędem 503. Wersja na Intela uruchamiana pod Rosettą 2 na Apple Silicon podpowiada pobranie wersji natywnej.

To notatki wydania, więc nie dowiemy się z nich, czy te zmiany rozwiązują realne problemy użytkowników. Liczba 72 pull requestów mówi o aktywności, nie o jakości.

**Key takeaways:**
- Web Shell dostaje lepsze sterowanie strumieniem.
- Harness pull-only radzi sobie z pakietami rozszerzeń przez magazyn obiektowy.
- Brak znanych zmian łamiących zgodność.

**Why do I care:** Śledzę takie wydania, bo agenci kodujący z otwartym kodem są realną alternatywą dla płatnych narzędzi. Dla architekta ważniejsze od paska stanu jest to, że Harness da się zasilać pakietami z własnego magazynu, co ułatwia pracę w zamkniętych środowiskach.

**Link:** [Release v0.29.3 · QwenLM/qwen-code](https://daily.dev/posts/KDi6j8wgW)

## Dlaczego Node.js i TypeScript dobrze pasują do REST API

**TLDR:** Node.js z TypeScriptem to produktywny wybór dla nowego API JSON, zwłaszcza przy frontendzie w TypeScripcie, choć nie dla każdego backendu.

Autor wskazuje trzy atuty: natywną obsługę JSON, async i await oraz wspólne kontrakty między frontendem a backendem, dzięki którym kod jest krótki. Od razu zastrzega, że typy TypeScriptu nie są walidacją w czasie działania, więc przychodzące żądania trzeba sprawdzać schematem, na przykład w Zod. Zwraca też uwagę, że praca obciążająca procesor blokuje pętlę zdarzeń nawet w funkcji asynchronicznej.

Tekst porównuje Pythona, Go, Javę i Kotlin, a kończy małym API zadań na Fastify i Zod.

Brakuje tu spojrzenia na koszt utrzymania: zależności z npm, wersje Node i dyscyplinę przy rosnącym monolicie. Argument o wspólnych typach działa najlepiej w małym zespole, który naprawdę dzieli kod.

**Key takeaways:**
- Wspólny język frontendu i backendu skraca kod i kontrakty.
- Typy nie zastępują walidacji danych wejściowych.
- Zadania CPU-bound blokują pętlę zdarzeń.

**Why do I care:** Zgadzam się z częścią o walidacji, bo to najczęstszy błąd w projektach, które widzę: ktoś ufa typom z TypeScriptu na granicy systemu. Zod albo podobny schemat to wymóg, nie opcja.

**Link:** [Why Node.js and TypeScript Are Great for REST APIs](https://daily.dev/posts/mXLhdNly9)
