---
title: "Bytes #542: Effect UI przywraca architekturę Elm do TypeScriptu"
excerpt: "Zespół Effect wypuszcza Effect UI, framework oparty na architekturze Elm, z typowanymi efektami, wbudowanym cache danych i testami bez przeglądarki."
publishedAt: "2026-12-01"
slug: "bytes-542-effect-ui-architektura-elm"
hashtags: "#uidev #frontend #typescript #architecture #testing #generated #pl"
source_pattern: "ui.dev"
---

## Effect UI: architektura Elm wraca w TypeScripcie

**TLDR:** Zespół Effect zapowiedział Effect UI, framework do budowy interfejsów oparty na architekturze Elm. Model, widok i aktualizacja przez wiadomości mają dać typowane błędy, współbieżność i testy bez przeglądarki.

**Summary:** Architektura Elm składa się z modelu, widoku, który zamienia stan w HTML, oraz funkcji aktualizacji reagującej na wiadomości. To wzorzec, który zainspirował Reduxa. Elm powstał czternaście lat temu i obiecywał silne typowanie oraz brak błędów w czasie działania, ale przez skojarzenia z programowaniem funkcyjnym nigdy nie trafił do głównego nurtu.

Effect, biblioteka znana z serwera, zamienia mętne obszary aplikacji, czyli błędy, współbieżność i zależności, w typowane wartości. Effect UI przenosi te zasady na front. Komponenty to małe aplikacje Elm z własnym modelem i API opartym na wiadomościach. Wiadomość może zmienić tylko komponent, do którego należy, a stan współdzielony przechodzi przez Provider, zamiast wędrować przez propsy i callbacki pośrednich komponentów.

Framework ma wbudowany cache danych, który współdzieli zapytania między komponentami i trzyma stany ładowania oraz błędu poza modelem. Testy polegają na „odgrywaniu” interfejsu bez przeglądarki, mocków modułów i prawdziwych timerów. Komponenty montują się na hoście testowym, uruchamiają prawdziwe komendy, zapytania i subskrypcje na warstwach w pamięci, a opóźnione przepływy wykonują się natychmiast dzięki zegarowi testowemu.

Autor biuletynu zauważa, że agenty sprawiły, iż ludzie chętniej próbują nowych rzeczy. To może tłumaczyć, dlaczego pomysł wraca akurat teraz. Nie pada za to nic o rozmiarze paczki, wydajności renderowania ani integracji z Reactem, czyli o rzeczach, od których zależy przyjęcie takiego frameworka.

**Key takeaways:**
- Effect UI opiera się na modelu, widoku i aktualizacji przez wiadomości.
- Wbudowany cache danych oddziela stany ładowania i błędu od modelu.
- Testy działają bez przeglądarki, na warstwach w pamięci i zegarze testowym.

**Why do I care:** Z perspektywy architekta ciekawe jest testowanie bez przeglądarki, bo to największy koszt w dużych aplikacjach React. Nie przesiadałbym się jednak na nowy framework dla samej elegancji. Zobaczę, jak zespół Effect rozwiąże SSR i co z ekosystemem komponentów.

**Link:** [Introducing Effect UI](https://ui.effect.website/)

## Inne pozycje z numeru

**TLDR:** W numerze są też linki do tekstu Anthropic o migracji Messages API do Rusta, biblioteki Datadog do testów opartych na właściwościach i systemu projektowego ROFL.

**Summary:** Poza tematem głównym mail wymienia kilka odnośników bez opisu: migrację Messages API do Rusta, bibliotekę testów property-based Ephyra od Datadog, pięć zastosowań śledzenia agentów w Sentry, analizę osiągalności funkcji w Rust od Socket, prywatną fabrykę oprogramowania w LaunchDarkly oraz system projektowy ROFL zaprojektowany z myślą o AI. Sekcje sponsorowane i reklamy pominąłem.

**Key takeaways:**
- Testowanie oparte na właściwościach zyskuje na znaczeniu przy kodzie pisanym przez LLM.
- Systemy projektowe zaczynają powstawać z myślą o agentach.

**Why do I care:** Warto zajrzeć w ROFL, jeśli pracujesz nad design systemem, który mają obsługiwać agenty.

**Link:** [Migrating our Messages API to Rust](https://www.anthropic.com/research/migrating-api-to-rust)
