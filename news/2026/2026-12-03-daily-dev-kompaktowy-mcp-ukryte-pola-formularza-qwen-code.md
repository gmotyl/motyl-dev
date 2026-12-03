---
title: "109 narzędzi MCP zastąpione dwoma, ukryte pola formularza w żądaniach API i Qwen Code 0.29.2"
excerpt: "Tryb kompaktowy MCP w SMTPfast tnie listę narzędzi z 33 743 do 634 tokenów, ukryte pola w Reakcie mogą wyciekać do API, a Qwen Code przyspiesza hooki o prawie 80 procent."
publishedAt: "2026-12-03"
slug: "daily-dev-kompaktowy-mcp-ukryte-pola-formularza-qwen-code"
hashtags: "#dailydev #frontend #agents #react #testing #devtools #generated #pl"
source_pattern: "daily.dev"
---

## 109 narzędzi MCP kontra 2: co daje i co kosztuje tryb kompaktowy

**TLDR:** SMTPfast zastąpił 109 narzędzi MCP dwoma, wyszukiwarką i wywołaniem API. Lista narzędzi skurczyła się z 33 743 do 634 tokenów, ale każde zadanie trwa dłużej.

**Summary:** Autorzy zmierzyli, co się dzieje, gdy agent zamiast ponad stu osobnych narzędzi dostaje tylko dwa. Pierwsze pozwala przeszukać opis API, drugie wywołać wybrany endpoint. Dzięki temu sam opis narzędzi, który wcześniej zajmował ponad trzydzieści tysięcy tokenów, mieści się w kilkuset.

Test obejmował sto uruchomień na Claude Opus 5.5 i Sonnet 5.5. Wszystkie przeszły, a zużycie tokenów wejściowych spadło od 6,6 do 7,1 razy. Cena jest jednak wyraźna: model musi najpierw poszukać, potem wywołać, więc zadania trwały około połowy dłużej na Opusie i o trzy czwarte dłużej na Sonnecie.

Z kosztami jest ciekawie. Przy rozgrzanym cache promptów wychodzi mniej więcej tak samo, bo duża lista narzędzi i tak była tania w cache. Bez cache kompaktowy tryb jest około sześciu razy tańszy. Autorzy zaznaczają też różnicę wobec Code Mode z Cloudflare: tu model nie pisze kodu, więc nie da się łączyć wywołań ani filtrować wyników w jednym kroku.

**Key takeaways:**
- Lista narzędzi spadła z 33 743 do 634 tokenów, czyli około 53 razy
- Opóźnienie rośnie o 50 procent na Opusie i 75 procent na Sonnecie
- Oszczędność kosztu zależy od tego, czy cache promptów jest ciepły

**Why do I care:** Ten wynik mówi coś ważnego o tym, jak zbyt wiele narzędzi psuje agentom życie. Jeśli projektujesz własny serwer MCP, nie wystawiaj każdego endpointu osobno. Pamiętaj jednak, że autorzy mierzą tylko własne API na swoich zadaniach, a bez porównania z podejściem opartym na skills trudno powiedzieć, że dwa narzędzia to optimum.

**Link:** [109 MCP Tools vs 2: What Compact Mode Saves (and Costs), Measured](https://daily.dev/posts/3usxhSRZl)

## Ukryte pola formularza mogą trafić do żądań API

**TLDR:** W Reakcie odmontowanie pola warunkowego nie usuwa jego wartości ze stanu. Jeśli wysyłasz cały obiekt formularza, stare dane mogą trafić do API.

**Summary:** Przykład jest prosty. Użytkownik wybiera konsultację na 60 minut, wpisuje czas, a potem przełącza się na subskrypcję. Pole z czasem znika z ekranu, ale wartość sześćdziesięciu minut zostaje w stanie. Gdy formularz wysyła cały obiekt, backend dostaje parametr, który do subskrypcji nie pasuje.

Rozwiązaniem jest funkcja budująca ładunek osobno dla każdego planu. Dzięki niej wartość może zostać w stanie, żeby przywrócić ją, gdy użytkownik wróci do poprzedniego wyboru, ale do żądania nie trafia. Autor pilnuje też pułapki z pustym polem liczbowym, bo konwersja pustego napisu na liczbę daje zero zamiast braku wartości.

Alternatywą jest czyszczenie ukrytych pól przy zmianie planu. Backend i tak powinien walidować dane względem schematu wybranego planu. Do artykułu dołączono plik testów dla budowniczego ładunku.

**Key takeaways:**
- Stan formularza i ładunek żądania to dwie różne rzeczy
- Pusty napis zamieniony na liczbę daje zero, a nie brak wartości
- Walidacja po stronie serwera jest obowiązkowa niezależnie od frontendu

**Why do I care:** To klasyczny błąd, który widzę w code review co kilka miesięcy. Wysyłanie całego stanu formularza wygląda wygodnie, a potem ktoś odkrywa, że serwer zapisał rzecz, której użytkownik już nie widział. Funkcja budująca ładunek per wariant to tani nawyk, który warto wprowadzić do zespołowych konwencji.

**Link:** [Hidden Form Fields Can Still End Up in Your API Requests](https://daily.dev/posts/2EoazMuPH)

## Qwen Code 0.29.2: równoległe hooki i Session Skills API

**TLDR:** Wydanie 0.29.2 uruchamia niezależne hooki PreToolUse równolegle. W teście z sześcioma odczytami mediana spadła z 1897 do 385 milisekund.

**Summary:** Qwen Code dodaje tylko do odczytu Session Skills API i skraca czas hooków przed wywołaniem narzędzia. Wynik to spadek o 79,7 procent w opisanym teście. Wydanie nie ma znanych zmian łamiących zgodność.

Web Shell dostaje ustawienia myślenia, wysiłku i okna kontekstu dla każdego modelu, pozycję menu do przenoszenia do workspace oraz panel zużycia i czasu. CLI i Web Shell obsługują teraz arabski z układem od prawej do lewej. Hooki PreCompact mogą blokować kompaktowanie kontekstu, a subagenci domyślnie działają na jądrze opartym na magistrali zdarzeń. Całość to 96 pull requestów.

**Key takeaways:**
- Równoległe hooki dają prawie pięciokrotne przyspieszenie w teście syntetycznym
- Hook PreCompact może zablokować kompaktowanie
- Pełne wsparcie RTL dla arabskiego w CLI i Web Shell

**Why do I care:** To głównie wiadomość dla osób, które budują własne harnessy i hooki wokół agentów. Liczba 79,7 procent dotyczy konkretnego fixture z sześcioma odczytami, więc u siebie zobaczysz mniej. Warto jednak sprawdzić, czy twoje hooki naprawdę muszą działać szeregowo.

**Link:** [Release v0.29.2 · QwenLM/qwen-code](https://daily.dev/posts/qcc24AXbP)
