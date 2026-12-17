---
title: "Feature flagi w czasach agentów AI: deploy to nie release"
excerpt: "Luca Rossi tłumaczy, dlaczego przy kodzie pisanym przez agentów trzeba oddzielić wdrożenie od udostępnienia zmiany użytkownikom i jak zarządzać flagami."
publishedAt: "2026-12-16"
slug: "feature-flagi-agenci-ai-deploy-release"
hashtags: "#refactoring #ai #agents #devops #cicd #engineering #workflow #generated #pl"
source_pattern: "Refactoring"
---

## Feature management w erze AI

**TLDR:** Gdy agenci produkują dużo więcej kodu, każda zmiana dostaje mniej uwagi człowieka. Autor proponuje oddzielić deploy od release za pomocą flag, podzielić zmiany według ryzyka i sprzątać flagi automatycznie. Tekst powstał we współpracy z LaunchDarkly, więc część wniosków jest podana w ich stronę.

**Summary:** Punkt wyjścia jest prosty. Zespoły wypychają dziś znacznie więcej kodu niż rok temu, więc na pojedynczą zmianę przypada mniej ludzkiej uwagi. Autor pisał już o review i o CI/CD, a teraz patrzy na moment po merge'u, czyli na to, co dzieje się, gdy zmiana trafia do prawdziwych użytkowników. Deploy to położenie kodu na serwerach produkcyjnych. Release to udostępnienie go użytkownikom. W większości zespołów dzieje się to jednocześnie, ale to dwie różne rzeczy, a przełącznikiem między nimi są feature flagi.

Flagi umożliwiają kilka znanych praktyk. Niedokończona praca trafia do głównej gałęzi za flagą, więc nie ma długo żyjących branchy. Zmiana może wyjść najpierw do jednego procenta użytkowników, potem do dziesięciu, potem do wszystkich. Wadliwą funkcję da się wyłączyć od razu, bez cofania kodu. Autor twierdzi, że to wszystko nie jest nowe, ale zmieniła się skala. Kiedyś człowiek wypuszczał kilka PR-ów dziennie i review oraz staging łapały większość problemów. Teraz zmian jest więcej, więcej może się zepsuć i więcej może wymagać rollbacku. Dlatego autor nie ufa samemu stagingowi i stawia na małe diffy, flagi, stopniowe wdrażanie i dobrą obserwowalność na produkcji.

Druga część dotyczy roli człowieka. Jonathan Nolen z LaunchDarkly nazywa pełną autonomię uwodzicielską pułapką. Autor proponuje skalę jak sygnalizacja świetlna. Zielone zmiany, jak teksty, narzędzia wewnętrzne i drobne poprawki UI, agent wdraża sam. Żółte, czyli nowa funkcja dla wycinka użytkowników, idą za flagą z automatycznym rollbackiem i kimś, kto patrzy na metryki. Czerwone, jak płatności, autoryzacja i migracje danych, wymagają zatwierdzenia przez człowieka. Samą klasyfikację też można zautomatyzować, na początku jako rekomendację, którą ktoś zatwierdza, a z czasem z coraz większym zaufaniem.

Trzecia część to dług flagowy: stare flagi, niespójne nazwy i brak właściciela. Autor uważa, że AI jednocześnie pogarsza i poprawia sytuację, ale poprawia mocniej, bo sprzątanie da się zautomatyzować. Podaje cztery pomysły. Przy tworzeniu flagi od razu otwierać PR, który ją usuwa. Ustawić limit flag tymczasowych sprawdzany przy PR-ze. Wydzielić stały czas na sprzątanie. Rozdzielić nazewniczo flagi stałe i tymczasowe. Na koniec porównuje budowanie własnego systemu flag z kupnem gotowego. Pierwsza wersja jest dziś tania, ale pojawia się rozrost zakresu (testy A/B, targetowanie, audyt zmian), a usługa musi być bardzo niezawodna, bo wywołuje ją każde żądanie. Dla większości zespołów to instalacja, nie przewaga konkurencyjna, więc autor poleca usługę zarządzaną, na przykład Unleash, GrowthBook albo LaunchDarkly.

**Key takeaways:**
- Deploy i release to dwie osobne decyzje, a flagi pozwalają kontrolować, mierzyć i wyłączać każdą zmianę z osobna.
- Zmiany warto podzielić według ryzyka i spisać, które mogą wychodzić bez człowieka.
- Agent, który dodaje flagę, powinien od razu otwierać PR usuwający ją później.
- Własny system flag łatwo zacząć, a trudno utrzymać przy dużej skali i wymaganej niezawodności.

**Why do I care:** Zgadzam się z podstawą, czyli że flagi to najtańszy sposób, żeby błąd agenta został małym incydentem. Od strony frontendu to jest codzienność, bo flaga w UI to też dodatkowe gałęzie w komponentach, które ktoś musi potem usunąć, i tu pomysł z PR-em sprzątającym jest naprawdę praktyczny. Słabsza jest strona argumentacyjna. Tekst jest sponsorowany przez LaunchDarkly i deklaracja "kup infrastrukturę" pasuje do ich oferty. Autor pomija koszt samych flag w testach, bo każda flaga mnoży kombinacje stanów, i nie mówi, kto realnie ocenia ryzyko, gdy klasyfikuje je ten sam system, który pisał kod. Weź podział na zielone, żółte i czerwone, ale decyzję o kupnie narzędzia podejmij osobno.

**Link:** [Feature management in the age of AI](https://refactoring.fm/p/how-to-separate-deploy-and-release)
