---
title: "HackerNoon: fail2ban zbanował Cloudflare, pamięć trwała dla Claude Code i izolacja pulpitu przed keyloggerami"
excerpt: "Trzy teksty o tym, jak własne zabezpieczenia wyłączają stronę, jak nadać Claude'owi pamięć między sesjami i jak odciąć keyloggery osobnym pulpitem Windows."
publishedAt: "2026-12-03"
slug: "hackernoon-fail2ban-cloudflare-pamiec-claude-code-izolacja-pulpitu"
hashtags: "#hackernoon #security #devops #cloudflare #agents #csharp #generated #pl"
source_pattern: "HackerNoon"
---

## fail2ban zbanował Cloudflare i położył własną stronę

**TLDR:** Autor wdrożył zmianę i uruchomił crawler SEO. Nginx widział ruch z kilku adresów Cloudflare, ograniczył go, a fail2ban zbanował te adresy na firewallu. Strona zwracała 500 przez 13 minut.

Za Cloudflare nginx nie widzi adresu odwiedzającego, tylko adres węzła brzegowego. Cały ruch crawlera, prawdziwych użytkowników i własnego frontendu wyglądał więc jak cztery klienty wysyłające za dużo żądań. Po zbanowaniu Cloudflare dostawał odmowę połączenia, zwracał 521, a frontend zamieniał to na 500.

Naprawa to moduł realip z listą zakresów Cloudflare w set_real_ip_from i nagłówkiem CF-Connecting-IP. Autor odtworzył problem w Dockerze i znalazł drugi, cichszy. Po naprawie bany nadal trafiały do firewalla pod prawdziwym adresem odwiedzającego, ale firewall nigdy go nie widzi, bo pakiety przychodzą z Cloudflare. Ban był dekoracją. Rozwiązania to akcja fail2ban zapisująca linie deny do pliku nginxa albo ban przez API Cloudflare. Jest też ciekawostka, że lokalizacja z return omija limit_req, bo działa w fazie rewrite przed limiterem, więc testy limitów na takim endpointcie wyglądają na zepsute.

**Key takeaways:**
- Ustaw prawdziwe IP, zanim cokolwiek ograniczysz lub zbanujesz.
- Dodaj zakresy CDN do ignoreip jako siatkę bezpieczeństwa.
- Bany na firewallu nie działają na ruch przez proxy.

**Why do I care:** Dla każdego, kto stawia API za CDN, to lista kontrolna do przejrzenia dziś. Szczególnie przypomnienie, że panel hostingowy może po cichu nadpisać konfigurację vhosta i usunąć linie realip.

**Link:** [My fail2ban Banned Cloudflare and Took My Own Site Down](https://hackernoon.com/my-fail2ban-banned-cloudflare-and-took-my-own-site-down)

## Trwały system pamięci dla Claude Code

**TLDR:** Autor zastąpił jeden płaski plik MEMORY.md z limitem 200 linii strukturą plików markdown. Indeks wskazuje, co czytać, a osobny plik koordynuje kilku agentów pracujących równolegle.

Płaska pamięć miała limit 200 linii, brak struktury, brak ciągłości sesji i brak koordynacji. Autor uruchamia cztery do pięciu agentów naraz i wchodzili sobie w pliki. Nowy układ ma indeks poniżej 100 linii, plik active-work.md z bieżącymi zadaniami, pliki projektów, rolling worklog z ostatnich 30 sesji, decisions.md z uzasadnieniami i gotchas.md z błędami, które wracają. Najważniejsza zasada brzmi, żeby aktualizować na bieżąco, nie na końcu sesji, bo awaria agenta zgubi wszystko, a pozostali agenci nie widzą zmian.

System to zwykłe pliki markdown, bez bazy. Konfiguracja zajęła godzinę. To, co autor pomija, to koszt tokenów za czytanie tych plików na starcie i ryzyko, że nieaktualny wpis wprowadzi agenta w błąd bardziej niż brak wpisu.

**Key takeaways:**
- Indeks jako tablica routingu zamiast jednego worka faktów.
- Plik koordynacji pozwala agentom omijać cudze pliki.
- Wpis w gotchas oszczędza dwadzieścia minut debugowania.

**Why do I care:** Sam mam podobny układ i potwierdzam, że plik decyzji z uzasadnieniem jest najcenniejszy. Dodałbym datę ważności do wpisów, żeby stare ustalenia nie zostawały w obiegu.

**Link:** [How I Built a Persistent Memory System for Claude Code](https://hackernoon.com/how-i-built-a-persistent-memory-system-for-claude-code)

## Izolacja pulpitu Windows przed keyloggerami w C#

**TLDR:** Zamiast wykrywać hooki, aplikacja Speedcrypt tworzy osobny pulpit Win32 i tam zbiera hasło. Malware w domyślnym pulpicie nie dostaje zdarzeń klawiatury.

Mechanizm opiera się na CreateDesktop, SwitchDesktop i SetThreadDesktop. Wątek z oknem logowania musi zostać związany z nowym pulpitem, bo komunikaty okien są przypięte do wątku. Hasło trafia do tablicy znaków, bufory są czyszczone w bloku finally przez Array.Clear, a na końcu wymuszane jest GC.Collect, by ograniczyć ślad w pamięci.

Autor uczciwie zaznacza granicę. Przeciwnik w jądrze, rootkit w hypervisorze albo skompromitowany system nadal widzą wszystko. Chroni to więc tylko przed malware'em w trybie użytkownika. Brakuje porównania z Secure Desktop systemu Windows, którego używa UAC, i odpowiedzi na to, czemu nie użyć go.

**Key takeaways:**
- Hooki i GetAsyncKeyState działają w obrębie jednego pulpitu.
- Okno trzeba uruchomić w wątku związanym z nowym pulpitem.
- Zerowanie buforów ma sens, ale string w C# i tak bywa kopiowany.

**Why do I care:** To niszowy temat dla desktopowych aplikacji z hasłami, ale wzorzec pokazuje, że izolacja jest silniejsza niż wykrywanie. Dla zwykłego frontendowca to głównie ciekawostka.

**Link:** [Defeating User-Mode Keyloggers: Implementing Windows Desktop Isolation in C#](https://hackernoon.com/defeating-user-mode-keyloggers-implementing-windows-desktop-isolation-in-c)
