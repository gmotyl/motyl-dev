---
title: "This Week In React #308: Next.js 16.5, Storybook 11 i Zalando stawia na jeden codebase"
excerpt: "Szybsze buildy Turbopack, Storybook skupiony na agentach oraz historia migracji Zalando na React Native z aktualizacjami over the air."
publishedAt: "2026-12-03"
slug: "this-week-in-react-308-nextjs-16-5-storybook-11-zalando"
hashtags: "#thisweekinreact #react #reactnative #nextjs #storybook #agents #generated #pl"
source_pattern: "This Week In React"
---

## Next.js 16.5

**TLDR:** Wydanie przyspiesza zimne buildy Turbopack około czterokrotnie, pozwala współdzielić cache między wdrożeniami i dodaje automatyczne aktualizacje przez agenta w CI.

**Summary:** Zespół mierzył kompilację dashboardu Vercel na maszynie z trzydziestoma rdzeniami. Zimna kompilacja spadła ze 183 do 44 sekund, a pełny build produkcyjny z 325 do 159 sekund. Szczytowe zużycie pamięci spadło o 38 procent, a cache na dysku zmalał o 14 procent. Uzasadnieniem jest praca agentów, którzy startują ze świeżego checkoutu i uruchamiają wiele serwerów naraz.

Funkcje z dyrektywą use cache w trybie remote mogą teraz czytać wpisy z poprzedniego wdrożenia, jeśli kod i zależności się nie zmieniły. Wcześniej każdy deploy zerował ten cache, bo klucz zawierał identyfikator buildu. Dynamiczny dostęp do zmiennych środowiskowych nadal wymusza klucz zależny od wdrożenia.

Link może teraz prefetchować całą zawartość z cache dla przewidywanego przejścia. Polecenie upgrade w trybie CI konfiguruje workflow w GitHub Actions, w którym agent, Codex lub Claude Code, aktualizuje aplikację i otwiera pull request. Są też eksperymenty: natywne handlery tras w Go oraz tryb bezpiecznej optymalizacji obrazów z sandboxingiem.

**Key takeaways:**
- Zimny build prawie dwukrotnie szybszy, kompilacja około 4,2 raza
- Cache remote przeżywa wdrożenia, jeśli kod się nie zmienił
- Automatyczne aktualizacje przez agenta w CI to opcja, nie wymóg

**Why do I care:** Pomiary pochodzą od autora frameworka i z jego własnej aplikacji, więc potraktuj je jako górną granicę. Mimo to przeniesienie cache między wdrożeniami to konkretna oszczędność na zapytaniach do bazy po każdym deployu.

**Link:** [Next.js 16.5](https://nextjs.org/blog/next-16-5)

## Storybook 11

**TLDR:** Nowa wersja stawia na doświadczenie agenta: oficjalne skills, bezgłowe narzędzia CLI i strona przeglądu zmian w UI.

**Summary:** Storybook ma dawać agentom kontekst o komponentach, tokenach i wzorcach oraz sposób sprawdzenia własnej pracy. Skills prowadzą agenta przez cztery kroki: poznaj komponenty, napisz stories, uruchom je jako testy w prawdziwej przeglądarce z kontrolą dostępności, a potem przygotuj przegląd tylko tego, co się zmieniło.

Autorzy podają, że agent z Storybookiem popełnia o połowę mniej błędów przy ponownym użyciu komponentów systemu projektowego, około cztery procent wobec ośmiu. Benchmark to 650 uruchomień na Opus 5. Pakiet jest o 29 procent mniejszy, a dostarczanie kontekstu do dziewiętnastu razy szybsze niż w wersji 10.

W CSF 4 dochodzi funkcja fabryczna, która poprawia typowanie i skraca zapis. Ekosystem rośnie: jest wsparcie dla Astro, rozszerzenie do WebStorm i dodatek na tokeny projektowe. Zapowiedziane są wersje dla React Native.

**Key takeaways:**
- Skills działają bez ręcznego startu Storybooka
- Tryb headless przydaje się przy równoległych agentach na worktree
- Migrację do CSF 4 robi automigracja, plik po pliku lub całościowo

**Why do I care:** Porównanie dwóch wartości procentowych pochodzi od autorów narzędzia i dotyczy ich benchmarku. Trzeba je sprawdzić we własnym systemie projektowym. Jeśli masz już Storybooka i agenta piszącego UI, to rozsądne miejsce, żeby sprawdzić, czy mniej błędów faktycznie oznacza mniej sprzątania.

**Link:** [Storybook 11](https://storybook.js.org/blog/storybook-11/)

## Zalando: dlaczego podwajamy stawkę na jeden codebase

**TLDR:** Zalando migruje aplikacje mobilne do React Native na własnym Rendering Engine i uważa, że agenci kodujący nie osłabiają, a wzmacniają sens jednego kodu.

**Summary:** Przez lata każda funkcja powstawała trzy razy: na web, iOS i Android. Ponad dziewięćdziesiąt procent z około stu ekranów na platformę działa już na React Native, a zmiany JavaScript lecą do aplikacji przez OTA co jeden do dwóch tygodni. Wskaźnik sesji bez awarii na zmigrowanych ekranach przekracza 99,95 procent.

Powody są cztery, w kolejności ważności: aktualizacje over the air, znany zespołom framework, spójność między platformami i skuteczność agentów. Przy specyfikacji, z której powstaje jeden kod, trzeba przejrzeć jedną implementację, a nie trzy. Podobnie z kontekstem agentów: jeden zestaw skills, serwerów MCP i dokumentacji zamiast trzech.

Architektura to rdzeń Rendering Engine plus adaptery dla każdej platformy. OTA działa na własnej infrastrukturze, z różnicowymi łatami, podpisanymi odpowiedziami i fallbackiem do ostatniego działającego bundla. Szczere są też koszty: dwa stosy HTTP i dwa systemy nawigacji w trakcie migracji, mosty natywne dłuższe od planu, a po React Native 0.84 Hermes zużywał około 100 MB więcej pamięci na iOS. Profilowanie strony produktu dało około dziesięć procent szybszego renderowania na iOS i około trzydzieści sześć na Androidzie.

**Key takeaways:**
- OTA skraca drogę zmiany z około trzech tygodni do kilku dni, celem jest trzy dni
- Wąskie gardła siedziały we wspólnej infrastrukturze, np. synchroniczne wywołania mostu przy śladach OpenTelemetry
- Dalszy krok to jeden kod także dla weba

**Why do I care:** Rzadko widać tak otwarte rozliczenie kosztów migracji. Argument o agentach jest ciekawy, ale to rozumowanie firmy, która już zainwestowała w jeden codebase, więc nie jest neutralnym dowodem. Najbardziej przydatne są jednak szczegóły profilowania.

**Link:** [Why We're Doubling Down on One Codebase: Zalando's Mobile Apps on React Native](https://engineering.zalando.com/posts/2026/11/doubling-down-on-one-codebase.html)

## Reszta wydania

Newsletter wspomina też o zapowiedzi grudniowej aktualizacji bezpieczeństwa Next.js, Vite 8.4, Node.js 26.14.0, narzędziu tidy, Rolldown 1.4, Effect UI, Jotai 3.1, Redux Toolkit 2.16, Expo Router SDK 58 oraz kilku RFC w społeczności React Native.

**Link:** [This Week In React #308](https://thisweekinreact.com/newsletter)
