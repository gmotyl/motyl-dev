---
title: "Agent bez klucza API, Qwen Code 0.31 i koszt utraconego zaufania do Claude"
excerpt: "Jak wpuścić agenta z odciętej sieci do modelu Claude na dziesięciominutowym tokenie, co zmienia Qwen Code v0.31.0 i dlaczego jeden programista rezygnuje po blokadzie Anthropic."
publishedAt: "2026-12-25"
slug: "agent-bez-klucza-api-qwen-code-031-zaufanie-do-claude"
hashtags: "#dailydev #ai #agents #llm #security #devops #kubernetes #github-actions #generated #pl"
source_pattern: "daily.dev"
---

## Agent w odciętej sieci, jedna reguła firewalla i żadnego klucza API

**TLDR:** Autor z heyvaldemar.com pokazuje agenta AI w odciętej sieci, który łączy się z Claude przez jedną regułę firewalla i nie przechowuje klucza API. Zamiast klucza dostaje token ważny dziesięć minut. To, co agent wysyła do modelu, i tak opuszcza sieć.

**Summary:** Klucz API wrzucony do sekretów zwykle leży tam miesiącami i działa, dopóki ktoś go nie unieważni. Tutaj zadanie w GitHub Actions wymienia swój token OIDC na token do API, który żyje dziesięć minut. Do tego dochodzi limit wydatków w wysokości 10 dolarów miesięcznie. Jeśli coś wycieknie albo agent wpadnie w pętlę, szkody mają dość niski sufit.

Sieciowo wygląda to tak. Jedna reguła na jednym węźle otwiera port 443 do jednego z zakresów adresów IP publikowanych przez Anthropic. Kubernetes pilnuje, żeby na ten węzeł nie trafiły pody spoza dwóch przestrzeni nazw, i robi to przez kontrolę dopuszczania, a sam taint uznano za niewystarczający. To rozsądne rozróżnienie, bo taint łatwo obejść, dodając do poda odpowiednią tolerancję.

Mam jednak zastrzeżenie do nazwy. Odcięta sieć z otwartym wyjściem do chmury dostawcy modelu nie jest już odcięta w tym sensie, którego oczekiwałby audytor. Autor zresztą sam pisze, że prompty i zapisy z wywołań narzędzi trafiają do Anthropic. W tych zapisach potrafią siedzieć logi, nazwy hostów albo fragmenty konfiguracji, a krótki token w niczym tu nie pomaga. Reguła oparta na zakresie IP nie sprawdza też, co dokładnie płynie tym kanałem.

Trzeba też znać skalę. Całość działa raz w tygodniu na dwuwęzłowym klastrze testowym kind w CI i nie była uruchamiana w sieci chmurowej. Znam streszczenie wpisu, więc nie wiem, jak autor radzi sobie ze zmianą adresów po stronie dostawcy albo z filtrowaniem treści przed wysłaniem. Tych dwóch odpowiedzi szukałbym w pełnym tekście przed skopiowaniem czegokolwiek na produkcję.

**Key takeaways:**
- Federacja OIDC pozwala pozbyć się długowiecznego klucza API z sekretów.
- Token ważny dziesięć minut i limit 10 dolarów miesięcznie ograniczają szkody.
- Dane z promptów i narzędzi nadal wychodzą na zewnątrz.
- Rozwiązanie sprawdzono na klastrze testowym w CI.

**Why do I care:** Wielu z nas ma agenta w pipeline i klucz do modelu w sekretach repozytorium, bo tak było najszybciej. Wymiana tokenu OIDC to rzecz, którą zespół frontendowy może wziąć bez budowania odciętej sieci, o ile dostawca ją obsługuje. Limit wydatków ustawiłbym jeszcze tego samego dnia. A przy rozmowie z działem bezpieczeństwa mówiłbym wprost, że kontrolujemy dostęp, natomiast treść promptów opuszcza firmę.

**Link:** [One Way Out for a Frontier Model: An Air Gap, One Firewall Rule and No API Key](https://daily.dev/posts/Dpj0kR1SR)

## Qwen Code v0.31.0 pyta, zanim przeczyta coś spoza projektu

**TLDR:** W trybie zatwierdzania AUTO Qwen Code wymaga teraz ręcznej zgody, gdy narzędzie chce czytać ścieżki poza aktywnym katalogiem roboczym. W uruchomieniach bez interakcji takie odczyty są odrzucane. Do tego dochodzą zmiany w trybie serwera i szybszy start zarządzanego procesu roboczego.

**Summary:** Najważniejsza zmiana dotyczy uprawnień. Dotąd tryb AUTO kojarzył się z tym, że agent po prostu robi swoje. Teraz wyjście poza katalog projektu zatrzymuje go i czeka na człowieka. Pliki z poświadczeniami zwykle leżą właśnie poza repozytorium, więc to sensowna granica.

Wydanie nie ma znanych zmian łamiących zgodność, ale ja bym temu zdaniu nie ufał bez testu. Jeśli masz w CI zadanie, które czyta wspólną konfigurację z katalogu obok, po aktualizacji dostanie odmowę. Formalnie to poprawka bezpieczeństwa, a w praktyce może wyglądać jak zepsuty pipeline.

Polecenie uruchamiające serwer w trybie zarządzanym może teraz korzystać z bazy MySQL w wersji 8 lub nowszej, choć domyślnie nadal działa wbudowane H2. Zerwane strumienie SSE łączą się ponownie z nagłówkiem Last-Event-ID, czyli klient mówi serwerowi, na czym skończył. Doszło pełnotekstowe przeszukiwanie treści sesji oraz obsługa kanałów Microsoft Teams i Aone. Leniwe ładowanie w zarządzanym procesie roboczym zmniejszyło jego początkową paczkę o 87,5% i przyspieszyło zimny import 4,9 raza.

Ta ostatnia liczba brzmi dobrze, tylko streszczenie nie podaje czasu w milisekundach ani sprzętu. Szybszy import to też jeszcze nie szybsza odpowiedź agenta, bo koszt załadowania modułów może wrócić przy pierwszym użyciu funkcji.

**Key takeaways:**
- Odczyt poza katalogiem roboczym w trybie AUTO wymaga zgody.
- Uruchomienia bez interakcji odrzucają takie odczyty, więc sprawdź swoje zadania w CI.
- Tryb zarządzany obsługuje MySQL 8+, a domyślne pozostaje H2.
- Początkowa paczka procesu roboczego jest mniejsza o 87,5%.

**Why do I care:** Nawet jeśli nie używasz Qwen Code, zadaj to samo pytanie swojemu agentowi. Czy może bez pytania przeczytać plik z tokenami w katalogu domowym? Sprawdziłbym to na własnym laptopie, a nie w dokumentacji. Technika leniwego ładowania jest dobrze znana z frontendu i cieszy, że narzędzia pisane w JavaScript zaczynają traktować swój start tak poważnie, jak my traktujemy rozmiar paczki w przeglądarce.

**Link:** [Release v0.31.0 · QwenLM/qwen-code](https://daily.dev/posts/qLxxOi9XT)

## Odejść od Claude Code jest łatwo, trudniej odzyskać zaufanie

**TLDR:** David Clabaugh pisze, że blokada dotycząca budowania modeli uderzyła w jego własny silnik inferencji. Twierdzi, że przez rok Claude napisał większość kerneli, które teraz są w dużej części zablokowane. Wrócił do ChatGPT i anulował albo przynajmniej obniżył subskrypcję.

**Summary:** O zapowiedzi, że Anthropic ograniczy Claude'a przy budowie modeli językowych, było już głośno. Ten wpis pokazuje, jak wygląda to od strony kogoś, kto twierdzi, że ograniczenie już go dotknęło. Autor pracuje w Zig i ma domową sieć urządzeń, od Jetsonów po stare karty AMD, na których uruchamia modele. Interesuje go wdrażanie na sprzęcie o ograniczonym GPU. Nie brzmi to jak laboratorium, które trenuje konkurenta dla Claude'a.

Pisze, że Claude z dnia na dzień przestał się nadawać do jego pracy. Miał przy tym szczęście, bo silnik był prawie gotowy, a model Astra pokonał przeszkody, z którymi Claude męczył się miesiącami. Dodaje, że może wrócić do wyższego planu dla innych potrzeb biznesowych, ale tak pracować się nie da.

ChatGPT też próbował go blokować, bo ciężka matematyka w kernelach może kojarzyć się z cyberbezpieczeństwem. Autor opisuje, że obszedł to, zawężając zakres pracy i dodając ścisłe reguły, a czat miał przyznać, że blokada była nieuzasadniona. Tu byłbym ostrożny. Zgoda modelu, że filtr się pomylił, niczego nie dowodzi, a obejście, które działa dziś, może przestać działać jutro. Zmiana dostawcy nie usuwa więc problemu, o którym on sam pisze.

To jedna relacja z jednego wpisu. Nie znamy treści odrzuconych próśb ani tego, jak często odmowy się zdarzały. Tytuł dobrze jednak nazywa rzecz, którą dostawcy łatwo przeoczyć. Subskrypcję anuluje się jednym kliknięciem, a decyzję o powrocie ktoś podejmuje dopiero wtedy, gdy uwierzy, że narzędzie nie zniknie mu w połowie projektu.

**Key takeaways:**
- Autor twierdzi, że blokada zatrzymała dużą część pracy nad jego silnikiem inferencji.
- Przeniósł się do ChatGPT, gdzie też trafił na odmowy i je obchodził.
- To pojedyncze świadectwo, którego nie da się zweryfikować z samego wpisu.
- Kod napisany z pomocą jednego modelu powinien dać się rozwijać bez niego.

**Why do I care:** Frontendowiec raczej nie pisze kerneli GPU, ale zasady dostawcy mogą się zmienić także w naszym obszarze. Trzymałbym instrukcje dla agentów, testy i kontekst projektu w repozytorium, w formie, którą przeczyta inne narzędzie. I pilnowałbym, żeby ktoś w zespole rozumiał najtrudniejszy kod, który napisał model. Inaczej w dniu odmowy zostajemy z plikami, których nikt nie umie poprawić.

**Link:** [Leaving Claude Code is cheap. Winning trust back isn't](https://daily.dev/posts/uOp57z2Ae)
