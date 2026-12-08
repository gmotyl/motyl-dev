---
title: "Serwer MCP dla darmowych API, ArkType 3.0 i dlaczego AI nie powinno trzymać ręki na wyłączniku awaryjnym"
excerpt: "Samouczek budowy serwera MCP w TypeScript, prekompilacja w ArkType 3.0 oraz argument przeciwko oddawaniu modelowi kontroli nad krytycznymi akcjami."
publishedAt: "2026-12-08"
slug: "serwer-mcp-darmowe-api-arktype-3-ai-wylacznik-awaryjny"
hashtags: "#dailydev #typescript #ai #arktype #zod #security #agents #generated #pl"
source_pattern: "daily.dev"
---

## Serwer MCP dla dowolnego darmowego API w TypeScript

**TLDR:** Samouczek pokazuje, jak raz opakować darmowe API w serwer MCP i używać go w Claude Desktop, Claude Code, Cursorze czy VS Code. Nie trzeba pisać osobnej integracji dla każdej aplikacji.

**Summary:** Autor buduje w TypeScript serwer o nazwie travel-helper z dwoma narzędziami, które nie wymagają kluczy API. Pierwsze zwraca pogodę z Open-Meteo, drugie święta publiczne z Nager.Date. Cały pomysł polega na tym, że integrację piszesz raz, a każdy klient obsługujący MCP korzysta z niej bez dodatkowej pracy.

Najciekawsze są szczegóły, które odróżniają zabawkę od czegoś używalnego. Dane wejściowe walidują schematy Zod, więc szerokość geograficzna równa 200 zostaje odrzucona, zanim zapytanie w ogóle trafi do zewnętrznego API. Błędy wracają z flagą isError, dzięki czemu model widzi, że coś poszło nie tak, i może poprawić wywołanie zamiast udawać, że wszystko działa. Klucze API, gdy już będą potrzebne, trzymasz w zmiennych środowiskowych przekazywanych przez konfigurację klienta. Nigdy nie wpisujesz ich w parametry narzędzi ani w opisy, bo te trafiają do modelu. Całość testuje się w MCP Inspector.

Brakuje tu rozmowy o tym, co dzieje się z darmowymi API w produkcji. Limity zapytań, brak gwarancji dostępności i zmiany w odpowiedziach to codzienność, a samouczek traktuje te usługi jak stabilny fundament.

**Key takeaways:**
- Jeden serwer MCP obsługuje wielu klientów, bez integracji per aplikacja.
- Walidacja wejścia w Zod odrzuca błędne dane przed wywołaniem zewnętrznego API.
- Błędy zwracane z flagą isError pozwalają modelowi samemu się poprawić.
- Sekrety należą do zmiennych środowiskowych, nie do opisów narzędzi.

**Why do I care:** Z perspektywy architekta to dobry wzorzec na wewnętrzne narzędzia zespołu. Jedna warstwa MCP zamiast pięciu wtyczek do pięciu edytorów. Pamiętaj jednak, że opis narzędzia to prompt, a walidacja to jedyna realna granica zaufania. Ten samouczek to punkt startowy, nie gotowa produkcja.

**Link:** [Build an MCP Server for Any Free API (TypeScript Tutorial)](https://daily.dev/posts/RORCvBWQu)

## ArkType 3.0 i prekompilacja walidatorów

**TLDR:** ArkType 3.0 dodaje prekompilację. Jeden plugin do buildu zamienia każdy typ w samodzielny walidator, a definicje zostają bez zmian. Według własnych benchmarków autorów wersja prekompilowana jest szybsza od Zod 4 w każdym z 32 scenariuszy.

**Summary:** Nowość to plugin do buildu, który generuje z każdego typu osobny, wyspecjalizowany walidator. Kod, który piszesz, wygląda tak samo jak wcześniej. Zmienia się to, co trafia do bundla. Autorzy podają, że mediana przewagi nad Zod 4 wynosi 15 razy, a najmniejszy prekompilowany build waży średnio 1,19 kB po kompresji gzip, wobec 1,52 kB u Typii.

Warto czytać liczby uważnie, bo to benchmark własny. W raportowaniu błędów ajv okazał się szybszy w 8 z 15 wierszy. Wersja dynamiczna, bez pluginu, urosła do 98,1 kB gzip z 47,8 kB w wersji 2.2.9. Jeśli ktoś nie włączy prekompilacji, płaci dwukrotnie większym rozmiarem. To nie jest drobiazg dla frontendu.

Ciekawym dodatkiem są skill i przewodnik migracji, dzięki którym agent AI może przepisać schematy Zod na ArkType. Wpis wymienia też domyślne ustawienia, które różnią się między bibliotekami. Właśnie tam migracje zwykle się wykładają, bo schemat kompiluje się, a zachowuje inaczej.

**Key takeaways:**
- Prekompilacja zamienia typy w samodzielne walidatory przez plugin do buildu.
- Własny benchmark: mediana 15 razy szybciej niż Zod 4 w 32 scenariuszach.
- Bez pluginu paczka waży 98,1 kB gzip, wobec 47,8 kB w 2.2.9.
- ajv wygrywał w 8 z 15 testów raportowania błędów.

**Why do I care:** Walidacja rzadko bywa wąskim gardłem w aplikacji frontendowej, więc przepisywanie całego Zod na ArkType dla samej szybkości mi się nie spina. Rozmiar bundla to już realny argument, ale tylko z pluginem. Zanim ruszysz migrację, zmierz własne schematy, bo benchmark autora nie jest twoim obciążeniem.

**Link:** [Announcing ArkType 3.0](https://daily.dev/posts/XdPFUcsz6)

## Otwórz się, Sezamie: dlaczego AI przy wyłączniku awaryjnym to pułapka architektoniczna

**TLDR:** Oddanie modelowi językowemu kontroli nad wyłącznikiem awaryjnym to błąd, bo prompt injection wygląda dla niego jak każde inne polecenie administratora. Autor proponuje rozdzielenie ról i deterministyczną bramkę.

**Summary:** Autor porównuje sytuację do bajki o Alibabie i czterdziestu rozbójnikach. Szyfrowanie i firewalle trzymają, ale interfejs głosowy nie odróżnia bandyty od właściciela. Model, który dostaje tekst od użytkownika i ma uprawnienia do krytycznej akcji, jest dokładnie takimi drzwiami.

Rozwiązanie jest proste. Przy bramie stawiasz deterministyczny gateway, który w razie wątpliwości odmawia, ma na stałe wpisane uprawnienia i limity częstotliwości. Przy akcjach nieodwracalnych wymagasz człowieka, a najlepiej dwóch osób według zasady dwóch kluczy. AI zostaje analitykiem, który wskazuje anomalie w logach, i działa za izolacją w sandboxie.

Tekst jest krótki i mało mu do pełnej analizy. Nie mówi, co zrobić z sytuacją, gdy człowiek zatwierdza wszystko bez czytania, a to w praktyce częsty scenariusz. Pomija też koszt operacyjny, bo dwa klucze spowalniają reakcję dokładnie wtedy, kiedy liczy się czas.

**Key takeaways:**
- Model nie odróżnia prawowitego polecenia od wstrzykniętego.
- Krytyczne akcje powinna obsługiwać bramka z twardymi uprawnieniami i limitami.
- Nieodwracalne operacje wymagają człowieka lub dwóch osób.
- AI sprawdza się jako analityk logów w sandboxie, nie jako wykonawca.

**Why do I care:** To zasada, którą stosuję w każdej rozmowie o agentach. Agent może proponować, ale uprawnienia egzekwuje kod, który da się przeczytać i przetestować. Jeśli twój agent ma narzędzie do usuwania, wdrażania lub wyłączania czegokolwiek, sprawdź dzisiaj, co stoi między nim a tą akcją.

**Link:** [Open Sesame: Why Putting AI at the Kill Switch Is an Architectural Trap](https://daily.dev/posts/LHip4LUcq)
