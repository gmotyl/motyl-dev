---
title: "Audyt intencji agentów AI, przegląd narzędzi do projektowania i MCP w Things"
excerpt: "Jak audytować skrypty pisane przez agentów, które z 24 narzędzi AI do designu naprawdę się sprawdzają i co oznacza MCP w aplikacji do zadań."
publishedAt: "2026-12-24"
slug: "audyt-intencji-agentow-ai-narzedzia-designu-things-mcp"
hashtags: "#dailydev #ai #agents #security #mcp #devtools #productivity #generated #pl"
source_pattern: "daily.dev"
---

## Dlaczego agenci AI potrzebują audytu intencji

**TLDR:** Autor twierdzi, że agent, który sam pisze skrypty, wymaga audytu dwóch rzeczy naraz, czyli tego, co zrobił, i dlaczego to zrobił. Proponuje do tego trzy warstwy, od proxy w piaskownicy po telemetrię w czasie działania.

**Summary:** Punkt wyjścia jest prosty. Jeśli agent generuje własne skrypty i je uruchamia, to logowanie samych wywołań API mówi nam o skutkach, ale nic o drodze, którą agent do nich doszedł. Z kolei zapisanie samego skryptu pokazuje, co agent zamierzał, ale nie to, co odpowiedziały endpointy i jaki stan systemu faktycznie się zmienił. Nikolai K opisuje to na przykładzie incydentu o drugiej w nocy, kiedy ktoś próbuje odtworzyć, co się właściwie stało, i ma tylko połowę obrazu.

Jego rozwiązanie ma trzy warstwy. W piaskownicy działa proxy, które zapisuje każde wychodzące wywołanie, a te zmieniające stan blokuje albo wysyła do zatwierdzenia przez człowieka. Każdy skrypt dostaje przed uruchomieniem skrót SHA-256, powiązany ze śladem rozumowania agenta, więc później da się sprawdzić, który skrypt wyszedł z której decyzji. Do tego dochodzi telemetria uruchomieniowa, która łapie próby wykonania czegoś, zanim żądanie w ogóle dotrze do proxy.

Podoba mi się ten podział, bo jest konkretny. Brakuje mi za to kilku rzeczy. Ślad rozumowania, który agent sam produkuje, nie musi odpowiadać temu, dlaczego naprawdę wybrał dane działanie, a cały model zakłada, że można mu ufać jako dowodowi. Autor nie mówi też nic o koszcie. Zatwierdzanie każdej zmiany stanu przez człowieka działa przy kilku wywołaniach dziennie, a przy tysiącu zamienia się w odruchowe klikanie. I wreszcie nikt tu nie pyta, czy agent w ogóle powinien mieć uprawnienia, które wymagają takiego aparatu kontroli.

**Key takeaways:**
- Samo logowanie wywołań API albo samo logowanie skryptu daje tylko połowę obrazu.
- Proxy w piaskownicy może blokować lub wstrzymywać operacje zmieniające stan.
- Skrót skryptu powiązany ze śladem rozumowania pozwala odtworzyć decyzję po fakcie.
- Ślad rozumowania agenta nie jest niezależnym dowodem, bo pochodzi od samego agenta.

**Why do I care:** Jeśli wpuszczasz agentów do repozytorium albo pipeline'u, prędzej czy później ktoś zapyta, co dokładnie zrobili. Warto mieć na to odpowiedź zanim się coś zepsuje, a nie po. Dla architekta to argument za tym, żeby ograniczać uprawnienia agenta u źródła, a audyt traktować jako drugą linię obrony, nie pierwszą.

**Link:** [A 2 AM Incident and the Sermon on the Mount: Why AI Agents Need Intent Auditing](https://daily.dev/posts/lgu7P6wNu)

## 24 narzędzia AI do designu w 2026 roku

**TLDR:** Autor przetestował 24 narzędzia w sześciu kategoriach, używając tego samego promptu w każdej z nich. Wygrywają Flowstep w przejściu od UI do kodu, Lovable w szybkim generowaniu aplikacji i Cursor jako asystent kodowania.

**Summary:** To długi, około 39-minutowy przegląd, w którym narzędzia podzielono na projektowanie interfejsu z eksportem kodu, generatory aplikacji, grafikę, generowanie obrazów, agentów kodujących i narzędzia wspierające workflow. W pierwszej grupie są między innymi Flowstep, Google Stitch i Figma Make. Wśród generatorów aplikacji autor testował Lovable, Bolt.new, Replit i v0, a wśród agentów Cursor, Cline, Devin Desktop i GitHub Copilot.

Metoda jest sensowna, bo w każdej kategorii użyto jednego promptu, więc wyniki da się porównać. Według autora Flowstep najlepiej radzi sobie z przejściem od projektu do kodu, Lovable najszybciej generuje aplikację full-stack, Canva AI jest najmocniejsza przy materiałach marketingowych, Leonardo AI daje najlepszą jakość obrazów, a Cursor wygrywa tam, gdzie asystent musi znać cały codebase.

Warto jednak patrzeć na to z dystansem. Jeden prompt na kategorię to bardzo wąska próba, a wyniki generatywnych narzędzi różnią się między uruchomieniami. Artykuł ma też datę lipcową, a w tej branży po pół roku ranking może wyglądać zupełnie inaczej. Nie widać tu również testu tego, co zawodzi najczęściej, czyli utrzymania wygenerowanego kodu po kilku tygodniach, kiedy ktoś musi go zmienić.

**Key takeaways:**
- Przegląd obejmuje 24 narzędzia w sześciu kategoriach z jednym promptem na kategorię.
- Flowstep prowadzi w przejściu z UI do kodu, Lovable w generowaniu aplikacji, Cursor wśród asystentów kodowania.
- Wyniki z jednego promptu i jednego momentu w czasie trzeba traktować jako punkt wyjścia, nie werdykt.

**Why do I care:** Jako konsultant często słyszę pytanie, czym zastąpić ręczne przepisywanie makiet na komponenty. Taki przegląd pomaga zawęzić listę do dwóch, trzech narzędzi do własnego testu na prawdziwym projekcie. Sam ranking niczego nie rozstrzyga, ale oszczędza pierwszy tydzień szukania.

**Link:** [24 Best AI Design Tools for Designers and Developers in 2026](https://daily.dev/posts/KpkXIalnu)

## Things dostaje MCP

**TLDR:** Aplikacja do zadań Things wydała serwer MCP, więc agenci AI mogą w pełni korzystać z systemu zadań autora. Była to ostatnia z jego głównych aplikacji, która tego brakowała.

**Summary:** To krótka notka z bloga Rands in Repose. Autor mówi wprost, że wymaga teraz od aplikacji, z których najczęściej korzysta, programistycznego dostępu do danych. Things był ostatnim wyjątkiem. Wcześniej radził sobie z nim przez AppleScript, a kilka tygodni temu kazał nawet Claude Code zrobić klon Things.

Sam fakt, że ktoś uznaje brak API za wadę dyskwalifikującą, dużo mówi o tym, jak zmienia się podejście do oprogramowania. Jeszcze niedawno wystarczyło ładne UI. Teraz część użytkowników pyta, czy agent może to obsłużyć.

Notka jest jednak bardzo krótka i nie mówi, co dokładnie agent może zrobić z zadaniami ani jak zabezpieczono dostęp. Dając agentowi pełny dostęp do listy zadań, przekazujemy mu też kontekst całego życia zawodowego, a o tym autor nie wspomina.

**Key takeaways:**
- Things ma teraz oficjalny serwer MCP.
- Dla autora programistyczny dostęp do danych stał się wymogiem przy głównych aplikacjach.
- Notka nie opisuje zakresu uprawnień ani kwestii prywatności.

**Why do I care:** To sygnał dla każdego, kto buduje produkt. Jeśli użytkownicy zaczynają traktować brak interfejsu dla agentów jak brak eksportu danych, to MCP trafia na listę wymagań obok API. Dla frontendowca to dodatkowy kanał, w którym aplikacja będzie używana bez ekranu.

**Link:** [Things MCP, Now We're Cooking](https://daily.dev/posts/NEQfBhTsq)
