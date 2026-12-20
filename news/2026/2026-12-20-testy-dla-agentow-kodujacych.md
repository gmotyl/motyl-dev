---
title: "Testy dla agentów kodujących: jak zbudować pętlę weryfikacji, żeby agent sam łapał własne błędy"
excerpt: "Addy Osmani tłumaczy, jakie testy i jakie zasady pozwalają bezpiecznie oddać agentom duże zmiany w kodzie."
publishedAt: "2026-12-20"
slug: "testy-dla-agentow-kodujacych"
hashtags: "#addyosmani #ai #agents #testing #playwright #typescript #workflow #generated #pl"
source_pattern: "Addy Osmani"
---

## Testy dla agentów kodujących

**TLDR:** Najlepsze, co możesz zrobić dla skuteczności agenta, to dać mu automatyczny sposób sprawdzenia własnej pracy. Autor przechodzi przez typy testów, od jednostkowych po specyfikacje TLA+, i pokazuje, które z nich agent najtrudniej oszukać.

**Summary:** Punkt wyjścia jest prosty. Agent bez walidacji zatrzymuje się wtedy, gdy kod wygląda na poprawny, a ty dalej szukasz błędu, opisujesz go i czekasz na kolejną próbę. Z walidacją agent widzi, że sprawdzenie nie przeszło, czyta komunikat i poprawia się, zanim w ogóle się zaangażujesz. Autor podaje, że około 90 procent kodu zespołu Claude Code jest pisane i recenzowane przez Claude'a. Przy takiej skali jeden diff na raz da się przejrzeć, ale dziesięciu równolegle już nie. Bez pętli weryfikacji uruchomisz jednego czy dwóch agentów, z nią kilkudziesięciu.

Walidacja musi spełniać kilka warunków. Agent uruchamia ją jednym poleceniem, bez ręcznego logowania i bez stawiania usług. Wynik jest jednoznaczny, a komunikat błędu mówi coś konkretnego, na przykład że oczekiwano sumy 40 dolarów, a wyszło 45. Test jest deterministyczny, więc nie da się go przejść przez ponowne uruchomienie, i na tyle szybki, żeby odpalać go wiele razy. Kompilator typów, linter i build już to spełniają, więc zaczynasz od nich. Nie powiedzą jednak, czy aplikacja działa poprawnie. Od tego są testy.

Testy jednostkowe mają znany problem. Jeśli agent pisze i kod, i test, może się pomylić w tę samą stronę. Autor daje przykład rabatu 10 procent dla zamówień powyżej 100 dolarów. Agent zinterpretuje to jako sto lub więcej, napisze porównanie większe lub równe i test, który potwierdza rabat dla zamówienia za dokładnie 100. Wszystko zielone, a dowiedziałeś się tylko, jak agent zrozumiał polecenie. Lekarstwo to podanie konkretnych wejść i wyjść, na przykład że zamówienie za 101 kosztuje 90,90. Do tego test pisany najpierw i widziany na czerwono, a przy poprawkach błędów test odtwarzający problem przed samą poprawką. Testy integracyjne łapią to, co leży między modułami, jak zmieniona nazwa kolumny bez migracji, strefy czasowe przy zapisie i odczycie albo null zamiast pustej listy. Tu autor radzi używać prawdziwych usług, na przykład Postgresa w kontenerze, a mockować tylko to, czego nie kontrolujesz, jak dostawca płatności, najlepiej w jego trybie testowym.

Testy end-to-end są według autora najlepszym sposobem przekazania dużej zmiany. Kontrakt brzmi: nie zmieniaj testu, spraw, żeby przeszedł. Agent może przepisać koszyk, zmienić bibliotekę stanu i przebudować API, a test dalej sprawdza tylko to, że użytkownik kupi produkt. Można go oszukać, na przykład na sztywno wpisując odpowiedź, więc warto sprawdzać wynik w kilku miejscach, jak suma na stronie potwierdzenia i zamówienie w historii. Ścieżki wybiera się pytaniem, o co obudziłbyś się w nocy. Rejestracja, logowanie i zakup tak, zmiana avatara nie. Przeciw niestabilności pomagają dane zasiewane osobno dla każdego testu, selektory po etykiecie jak u użytkownika, środowisko hermetyczne i równoległe uruchamianie. Sztuczne czekanie dwóch sekund zastępujesz czekaniem na konkretny komunikat. Niestabilny test to błąd, bo agent nie odróżni flaka od prawdziwej usterki.

Dalej są testy oparte na właściwościach, w których zamiast przypadków opisujesz to, co zawsze musi być prawdą, a biblioteki takie jak fast-check czy Hypothesis generują dane. Agentowi trudniej dopasować kod do wejść, których nie zna, a po porażce narzędzie zmniejsza przypadek do najprostszego, na przykład pustego koszyka z kuponem na jeden grosz. Typowe wzorce to zapis i odczyt dający to samo, granice, idempotentność i zgodność szybkiej implementacji z wolną, ale pewną. Jedna właściwość nie wystarczy, bo funkcja zawsze zwracająca zero też nie da ujemnej sumy. Na końcu są specyfikacje TLA+ dla współbieżności i kolejek. Przykład to kolejka zadań, w której wygasły claim podejmuje drugi worker, a pierwszy akurat kończy pracę i klient płaci dwa razy. Model checker znajdzie taką kolejność zdarzeń przed napisaniem kodu. Agenci dobrze piszą takie specyfikacje, ale musisz sprawdzić, czy mówią to, co chciałeś, na przykład prosząc o celowe zepsucie projektu. Dla większości aplikacji to przesada, ale przy płatnościach, blokadach czy synchronizacji urządzeń może się opłacić.

Jeśli nie masz zestawu e2e, autor proponuje przepis dla Claude Code. Agent wskazuje krytyczne ścieżki na podstawie kodu, ty sprawdzasz listę, stawiacie Playwrighta, jedna ścieżka przechodzi na danych zasianych i jednym poleceniem, potem dochodzą pozostałe. Polecenie testowe trafia do CLAUDE.md, a hooki blokują edycję testów bez pytania i uruchamiają testy po każdej turze. Pierwsza ścieżka powinna być złożona, jak checkout. Autor zastrzega, że hook chroni tylko przed narzędziami edycji, a nie przed sed w shellu, więc potrzebny jest CI i ręczny przegląd zmian w folderze e2e. Pozostaje jeszcze to, że wiedza w głowie zespołu dla agenta nie istnieje, więc każdą rzecz, którą byś sprawdził, a której nie ma w testach, zamieniasz w test.

**Key takeaways:**
- Agent potrzebuje walidacji, którą uruchomi jednym poleceniem, z jednoznacznym wynikiem, czytelnym błędem, deterministycznej i szybkiej.
- Testy jednostkowe pisane przez agenta mogą się mylić razem z kodem, więc podawaj konkretne wejścia i wyjścia i oglądaj test na czerwono.
- Testy e2e z zasadą "nie zmieniaj testu" są najlepszym kontraktem przy dużych zmianach, a niestabilne testy trzeba traktować jak błędy.
- Testy właściwości i TLA+ mają sens tam, gdzie błędy wynikają z rzadkich kolejności zdarzeń, jak płatności czy retry.

**Why do I care:** Zgadzam się z tezą, ale zauważ, co autor omija. Cały wywód zakłada, że ktoś ma czas i dyscyplinę, żeby ten zestaw testów zbudować i utrzymać, a w większości zespołów, z którymi pracuję, to właśnie jest wąskie gardło. Nie mówi też, ile kosztuje wolny pipeline, gdy dziesięciu agentów odpala e2e równolegle, ani kto recenzuje testy pisane przez agenta, skoro sam ostrzega, że potrafią się mylić w tę samą stronę co kod. Dla architekta praktyczny wniosek jest taki: zacznij od jednej krytycznej ścieżki, hooka chroniącego testy i CI z wymaganym przeglądem folderu e2e, zanim dasz agentom cokolwiek większego.

**Link:** [Testing for coding agents](https://addyo.substack.com/p/testing-for-coding-agents)
