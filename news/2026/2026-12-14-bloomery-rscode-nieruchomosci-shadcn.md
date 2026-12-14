---
title: "Bloomery pilnuje agentów, RSCode klonuje VS Code w Rust, a szablon shadcn dla nieruchomości"
excerpt: "Pipeline kontrolny dla agentów kodujących, edytor VS Code przepisany w Rust przez agentów AI i układ serwisu nieruchomości w Next.js z shadcn/ui."
publishedAt: "2026-12-14"
slug: "bloomery-rscode-nieruchomosci-shadcn"
hashtags: "#dailydev #agents #security #rust #vscode #ai #nextjs #shadcn #generated #pl"
source_pattern: "daily.dev"
---

## Bloomery: pipeline, który pilnuje agenta kodującego

**TLDR:** Bloomery to open source'owa warstwa kontrolna, która przepuszcza agentów takich jak Claude Code przez proces review, z podpisanymi atestacjami każdego kroku. Autor opisuje pierwszy prawdziwy przebieg i przyznaje, że role oraz podpisy działały, a psuły się pieniądze i pliki.

**Summary:** Pomysł jest prosty: nie ufam agentowi, więc buduję wokół niego proces. Bloomery to jeden plik wykonywalny w Go z Postgresem. Uruchamia agenta w piaskownicy, ogranicza go politykami, wymaga ludzkich akceptacji i podpisuje każdy krok tak, żeby dało się go zweryfikować offline.

Najciekawsza jest lista tego, co się wysypało. Role, odrzucenia i podpisy zadziałały od razu. Zawiodła księgowość kosztów. Claude Code oszacował przebieg na 2,33 dolara, bo nie wiedział, że po drugiej stronie stoi DeepSeek, a kolejny przebieg tego samego workflow'u przez bramkę LiteLLM kosztował 0,081 dolara. Zapisane wydatki były o około 23 procent za niskie, ponieważ LiteLLM zapisuje koszty partiami. Do tego ponowiona próba zadania mogła wydać budżet kilka razy, bo każda dzierżawa dostawała nowy klucz z pełnym limitem. Pliki cache Pythona z testów runnera trafiły zaś do commita.

Autor uczciwie zaznacza, że żaden zespół nie używa tego jeszcze produkcyjnie.

**Key takeaways:**
- Kontrola procesu wokół agenta działa szybciej, niż działa kontrola jego kosztów.
- Budżet przypięty do klucza, który się odnawia przy ponowieniu, w praktyce nie jest budżetem.
- Dane o kosztach z bramki proxy mogą się spóźniać, więc nie nadają się do twardych limitów.

**Why do I care:** Każdy zespół, który wpuszcza agentów do repozytorium, prędzej czy później zbuduje coś podobnego, tylko mniej porządnie. Warto ukraść stąd listę błędów, a nie sam projekt. Brakuje mi w tekście odpowiedzi na pytanie, kto weryfikuje podpisy i czy człowiek przy akceptacji w ogóle czyta diff, bo to zwykle tam przestaje działać cała ochrona.

**Link:** [Bloomery: open-source control plane for coding agents](https://daily.dev/posts/FoCWp6gW9)

## RSCode: klon VS Code w Rust, napisany przez agentów

**TLDR:** RSCode przepisuje VS Code 1.150.0 jako natywną aplikację w Rust na GPUI, a rozszerzenia dalej działają w oryginalnym hoście na Bun. Cały port wykonały agenty AI w prawie dwóch tysiącach sesji za ponad 10 tysięcy dolarów.

**Summary:** W benchmarku autora otwarcie projektu z 21 627 plikami zajmuje 1,9 sekundy, przy 12,6 sekundy w VS Code i 2,7 w Zed. Szczytowe zużycie pamięci to 199 MiB wobec 1153 MiB. Według opisu 442 elementy zgadzają się z oryginałem jeden do jednego, a funkcje AI, telemetria i praca zdalna zostały celowo pominięte. Działa na macOS i Linuksie, Windows jest w toku.

Dyskusja pod postem jest sceptyczna. Połowa komentujących nie wierzy w projekt za 10 tysięcy dolarów generowany maszynowo, pytają o utrzymanie i porównują z Zed. Część widzi jednak sens w wynikach wydajności i zgodności rozszerzeń.

**Key takeaways:**
- Przepisanie powłoki edytora na Rust daje kilkukrotnie szybszy start i mniejszą pamięć.
- Rozszerzenia nadal potrzebują hosta z ekosystemu Node, więc część narzutu zostaje.
- Koszt portu jest łatwy do policzenia, koszt utrzymania nie.

**Why do I care:** Liczby z jednego benchmarku na jednej maszynie to jeszcze nie dowód, a autor nie mówi, kto będzie nadążał za upstreamem po każdym wydaniu VS Code. To jest raczej studium przypadku tego, co agenty potrafią zrobić z dobrze zdefiniowaną specyfikacją, niż edytor, na który bym dziś przesiadał zespół.

**Link:** [RScode: A VSCode Clone in Rust](https://daily.dev/posts/7oVcDaR8Y)

## Serwis nieruchomości w Next.js z shadcn/ui

**TLDR:** Poradnik z shadcndeck.com buduje serwis nieruchomości tak, żeby wyszukiwarka publiczna i panel agenta dzieliły jeden identyfikator oferty. Gotowy jest tylko frontend, bez backendu, logowania i integracji z MLS.

**Summary:** Układ ma cztery trasy: kupno, wynajem, strona oferty i dashboard. Filtry wyszukiwania siedzą w adresie URL, więc kupujący może je udostępnić, a mapa MapLibre korzysta z tych samych przefiltrowanych rekordów. Dzięki wspólnemu identyfikatorowi agent widzi, o który dom ktoś pytał i kiedy może go obejrzeć.

Ciekawy detal to nieznane opłaty zapisywane jako brak wartości i pomijane w sumach, zamiast cichego liczenia ich jako zero. Kod bazy lub feedu siedzi za adapterem tylko po stronie serwera. Szablon EstateDeck wprost wyłącza z zakresu produkcyjny backend, uwierzytelnianie, żywy feed ofert i wysyłkę maili.

**Key takeaways:**
- Stan filtrów w URL daje linkowanie i udostępnianie za darmo.
- Brak danych to nie zero, a model danych powinien to rozróżniać.
- Szablon to wizytówka frontendu, a nie gotowy produkt.

**Why do I care:** Dwie rzeczy są tu warte skopiowania: filtry w URL i null zamiast zera przy opłatach. Reszta to reklama szablonu, a najtrudniejsze części domeny nieruchomości zostały poza zakresem, czyli dokładnie to, co zajmuje większość pracy.

**Link:** [How to Build a Real Estate Website with shadcn](https://daily.dev/posts/UBEe2m3oW)
