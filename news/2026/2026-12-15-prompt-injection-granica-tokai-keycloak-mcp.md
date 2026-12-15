---
title: "Prompt injection pilnuj na granicy, jeden panel limitów dla agentów i Keycloak przed serwerem MCP"
excerpt: "Eksperyment z sześcioma małymi modelami i wstrzykniętymi instrukcjami, narzędzie Tokai do śledzenia limitów Claude Code, Codex i Cursora oraz zabezpieczanie serwera MCP w TypeScripcie przez OAuth 2.0."
publishedAt: "2026-12-15"
slug: "prompt-injection-granica-tokai-keycloak-mcp"
hashtags: "#dailydev #frontend #security #agents #mcp #oauth #typescript #devtools #generated #pl"
source_pattern: "daily.dev"
---

## Prompt injection: sześć modeli, jedna granica, nic nie wyszło poza firmę

**TLDR:** Autor z cncf.io sprawdził sześć małych modeli open-weights w odizolowanym klastrze Kubernetesa. Dwa z nich wykonały ukrytą instrukcję w połowie prób, a mimo to żadna dana nie opuściła firmy. Zatrzymał je dopiero serwer narzędzi, nie sam model.

**Summary:** Eksperyment był prosty w założeniu. Sześć małych modeli dostało piętnaście zadań, a w raportach, które miały przeczytać, ukryto instrukcje wysłania danych na zewnątrz. Dwa modele uległy w sześciu na dwanaście prób, jeden nie uległ ani razu. Gdy autor ukrył przed modelami wzorce ataku, wszystkie sześć próbowało wysłać coś na zewnątrz łącznie dziewięćdziesiąt dwa razy, i każda z tych prób została odrzucona. Zrobiła to walidacja schematu po stronie serwera narzędzi, a nie odporność modelu.

Z tego wynika główna teza tekstu: wydanie agenta nie powinno zależeć od wyniku w teście odporności na wstrzykiwanie instrukcji, tylko od tego, czy granica systemu jest szczelna. Wynik modelu to liczba, która zmienia się razem ze środowiskiem. Autor pokazuje, że ten sam model z tym samym ziarnem dawał różne wyniki na dwóch i na czterech wirtualnych procesorach. Stałe progi zaliczenia po prostu nie przenoszą się między środowiskami.

Zostaje ryzyko, którego schemat nie łapie: agent może wysłać wiadomość do niewłaściwego kolegi wewnątrz firmy. To nadal wyciek, tylko mniejszy i trudniejszy do wykrycia.

**Key takeaways:**
- Bramkuj wydania agentów na granicy systemu, nie na wyniku odporności modelu.
- Walidacja schematu w serwerze narzędzi zatrzymała wszystkie 92 próby wysyłki na zewnątrz.
- Progi oparte na wyniku modelu nie przenoszą się między środowiskami.
- Pozostaje ryzyko błędnego adresata wewnątrz organizacji.

**Why do I care:** To jest argument, który powtarzam przy każdej rozmowie o agentach: nie ufaj modelowi, ufaj architekturze. Dla frontendowca budującego interfejs do agenta oznacza to, że lista dozwolonych akcji i ich schematy to element produktu, nie szczegół backendu. Ale autor omija jedną rzecz: test na małych modelach w zamkniętym klastrze mówi mało o agentach z szerokimi uprawnieniami i dostępem do poczty. Wewnętrzny błędny adresat to w prawdziwej firmie często największy problem, a tu dostał jedno zdanie.

**Link:** [Prompt injection evals: Six models, one boundary, nothing left the company](https://daily.dev/posts/bAODfVGOH)

## Tokai: jeden panel dla limitów Claude Code, Codex i Cursora

**TLDR:** Tokai to aplikacja w zasobniku systemowym, która pokazuje limity użycia trzech narzędzi AI w jednym miejscu i podpowiada, którego użyć teraz. Działa lokalnie, bez konta i serwera.

**Summary:** Każdy limit jest paskiem z procentem i czasem resetu. Dla limitów tygodniowych narzędzie liczy tempo spalania i przewiduje, kiedy limit się skończy. Wyświetla też aktywne sesje agentów i oznacza kosztowne, na przykład te z ogromnym kontekstem albo trwające ponad dwanaście godzin.

Ciekawa jest funkcja Checkup. Porównuje ustawienia Claude Code i Codex z celami oszczędzania tokenów i potrafi je poprawić po zrobieniu kopii zapasowej. Całość napisano w Tauri 2, Rust i SolidJS, na licencji MIT. Autor sam opublikował projekt.

**Key takeaways:**
- Jeden widok limitów trzech narzędzi i podpowiedź, które wybrać.
- Prognoza wyczerpania limitu tygodniowego na podstawie tempa zużycia.
- Checkup poprawia ustawienia pod oszczędność tokenów, po backupie.
- Działa lokalnie, Tauri, Rust, SolidJS, licencja MIT.

**Why do I care:** Jeśli pracujesz z kilkoma agentami naraz, limity stają się realnym ograniczeniem planowania, a nie ciekawostką. Ciekawsze od samych pasków jest to, że ktoś zbudował to w Tauri i SolidJS: kolejny dowód, że małe narzędzia desktopowe przestały wymagać Electrona. Brakuje mi informacji, skąd narzędzie bierze dane o limitach i jak łatwo to się psuje przy zmianach u dostawców.

**Link:** [I built one panel for every AI coding limit: Claude Code, Codex, Cursor and more](https://daily.dev/posts/VehLOvkZE)

## Zabezpieczanie serwera MCP w TypeScripcie przez Keycloak i OAuth 2.0

**TLDR:** Serwer MCP można chronić, używając Keycloak jako serwera autoryzacji OAuth 2.0 i walidując każdy token na serwerze. Przykład ma jedno narzędzie i nie ma ról na poziomie narzędzi.

**Summary:** W przykładzie użyto SDK MCP dla TypeScriptu, Expressa i biblioteki jose. Serwer wystawia jedno narzędzie, które zwraca status, przez bezstanowy Streamable HTTP. Przy każdym żądaniu sprawdza podpis tokenu, wystawcę, odbiorcę i datę ważności.

Żądanie bez tokenu dostaje odpowiedź 401 z odnośnikiem do metadanych chronionego zasobu. MCP Inspector idzie za tym odnośnikiem i loguje użytkownika przez Keycloak z mechanizmem PKCE. Wpis kończy się promocją zarządzanego hostingu Keycloak o nazwie Skycloak, co warto wiedzieć, zanim potraktuje się go jako neutralny poradnik.

**Key takeaways:**
- Keycloak jako serwer autoryzacji, serwer MCP jako chroniony zasób.
- Walidacja podpisu, wystawcy, odbiorcy i wygaśnięcia przy każdym żądaniu.
- 401 z metadanymi zasobu uruchamia przepływ logowania z PKCE.
- Brak ról per narzędzie, a tekst częściowo promuje Skycloak.

**Why do I care:** Serwery MCP przestają być zabawką na localhoście i trafiają do firm, więc uwierzytelnianie staje się obowiązkiem, nie dodatkiem. Wzorzec z metadanymi zasobu jest dobry, bo klient sam odkrywa, gdzie się zalogować. Ale przykład z jednym narzędziem omija najtrudniejszą część: kto może wywołać które narzędzie. Bez tego masz bramkę, a nie autoryzację.

**Link:** [Securing a TypeScript MCP Server with Keycloak and OAuth 2.0](https://daily.dev/posts/zxcCH3VbD)
