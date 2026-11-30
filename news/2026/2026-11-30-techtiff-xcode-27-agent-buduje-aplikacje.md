---
title: "TechTiff: Xcode 27 i agent kodujący, który buduje aplikację na własny użytek"
excerpt: "Poradnik budowy własnej aplikacji na iPhone'a, iPada i Maca z agentem kodującym w Xcode 27, w tym z lokalnym modelem przez ACP."
publishedAt: "2026-11-30"
slug: "techtiff-xcode-27-agent-buduje-aplikacje"
hashtags: "#techtiff #ai #agents #swift #mobile #devtools #llm #generated #pl"
source_pattern: "TechTiff"
---

## Zamiast szukać aplikacji, pozwól Macowi ją zbudować

**TLDR:** W Xcode 27 opisujesz aplikację, a agent kodujący (Codex, Claude Agent, Antigravity albo model lokalny) tworzy plan, pisze kod i testuje. Mail kończy się przed pełnym poradnikiem, który jest za paywallem.

**Summary:** Autorka chciała systemu do planowania treści: szybkie zapisywanie pomysłów, podział na platformy i śledzenie postępu na kilku urządzeniach. Zamiast szukać gotowej aplikacji, opisała ją w Xcode i dała agentowi przygotować plan. Efekt to prosty widok do zapisywania pomysłów na złożonym telefonie i pełna tablica po rozłożeniu, zsynchronizowana z Makiem i działająca ze Skrótami.

Konfiguracja wymaga Maca z układem M i macOS Tahoe 26.6 lub nowszego. W ustawieniach Xcode, w sekcji Intelligence, instalujesz wybranego agenta i logujesz się kontem albo kluczem API. Zapisane wcześniej umiejętności i wtyczki Xcode importuje sam. Uprawnienia dzielą się na narzędzia MCP, polecenia i system plików, a osobne ustawienie decyduje, czy zewnętrzni agenci mogą używać narzędzi Xcode.

Ciekawy jest wątek modeli lokalnych. Przez Agent Client Protocol podłączasz agenta, który uruchamia model na Macu. Autorka radzi dać mu wąskie zadanie sprawdzające, na przykład czy aplikacja jest gotowa do instalacji i czy nazwa, ikona i zespół podpisujący się zgadzają, bez prawa zmiany plików. Gotową aplikację instalujesz na swoim iPhonie, bezpłatnie na 7 dni lub dłużej z płatnym członkostwem Apple Developer Program.

**Key takeaways:**
- Agent najpierw zadaje pytania i pokazuje plan, a buduje po akceptacji.
- Uprawnienia obejmują narzędzia MCP, polecenia i pliki.
- Model lokalny najlepiej sprawdza się jako recenzent tylko do odczytu.

**Why do I care:** Dla programisty Apple to dowód, że agenci stają się warstwą wbudowaną w IDE, a nie dodatkiem. Tekst pomija jakość wygenerowanego kodu, utrzymanie aplikacji po 7 dniach i koszty, a pełny poradnik jest płatny, więc oceniamy tylko zajawkę. Dla zespołów ważniejsze jest ustawienie uprawnień niż samo generowanie.

**Link:** [Stop Downloading Apps. Let Your Mac Build Them.](https://techtiff.substack.com/p/xcode-guide)
