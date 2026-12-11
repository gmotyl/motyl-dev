---
title: "Agenci, którzy przetrwają noc: CodeClimb, Inngest kontra LangChain i 90 prób z Claude Code"
excerpt: "Paul Iusztin opisuje nocnego agenta kodującego CodeClimb, porównanie dwóch stosów oraz benchmark pięciu konfiguracji Claude Code."
publishedAt: "2026-12-10"
slug: "agenci-ktorzy-przetrwaja-noc-codeclimb-inngest-langchain"
hashtags: "#decodingai #ai #agents #llm #architecture #testing #ml #generated #pl"
source_pattern: "Decoding AI"
---

## Trwali i bezpieczni agenci działający długo

**TLDR:** Paul Iusztin zbudował CodeClimb, agenta kodującego pracującego przez noc, i dołożył mu zabezpieczenia, których sam agent nie może wyłączyć. Najlepsza noc trwała 11,8 godziny i kosztowała 74,63 dolara.

**Summary:** Punktem wyjścia jest bardzo przyziemna historia. Autor doładowywał konto w OpenRouter po dziesięć dolarów, a po szóstej rundzie CodeClimb zjadł cały kredyt i wywrócił się w środku tury. Cała praca poszła w błoto. Z tej wpadki wyrosła reszta projektu.

Poprawki są cztery. Pierwsza to ograniczenia, których agent nie jest w stanie nadpisać, czyli limity po stronie infrastruktury, a nie prośba w prompcie. Druga to proxy, które trzyma poświadczenia i przepuszcza tylko cztery modele, więc agent nigdy nie widzi kluczy. Trzecia to punkty kontrolne w Inngest, dzięki którym po awarii praca wznawia się od ostatniego kroku. Czwarta to pauza z udziałem człowieka, gdy trzeba zdecydować.

Liczby wyglądają przekonująco. Najlepsza noc to 26 rund w 11,8 godziny, prawie bez ingerencji człowieka, za 74,63 dolara. Awaria kosztuje teraz najwyżej 2,87 dolara na rundę, bo tylko bieżąca runda przepada.

Brakuje mi tu dwóch rzeczy. Nie wiemy, jak wyglądała jakość wyników po tych 26 rundach, bo newsletter podaje czas i koszt, a nie to, ile z tej pracy ktoś realnie wdrożyłby. Poza tym pytanie otwierające tekst dotyczy zaufania, a odpowiedzią są głównie budżety i checkpointy. To konieczne, ale zaufanie do kodu to osobny problem.

**Key takeaways:**
- Limity kosztów i dostępu muszą żyć poza agentem, bo agent, który może je zmienić, w końcu je zmieni.
- Proxy z poświadczeniami i krótką listą dozwolonych modeli upraszcza kontrolę wydatków.
- Punkty kontrolne zamieniają awarię w koszt jednej rundy, tu najwyżej 2,87 dolara.

**Why do I care:** Dla mnie to lekcja z architektury, nie z AI. Agent długo działający to zwykły proces w tle, więc potrzebuje tego samego, co każdy inny worker, czyli idempotentnych kroków, wznawiania i twardych budżetów. Jeśli planujesz puszczać agenta na noc, zacznij od limitu wydatków i checkpointów, a dopiero potem dopracowuj prompty.

**Link:** [Build Durable, Secure Long-Running Agents](https://www.decodingai.com/p/build-durable-secure-long-running-agents)

## Inngest czy LangChain dla długo działającego agenta

**TLDR:** Autor zbudował ten sam długo działający agent dwa razy i ocenił oba stosy w sześciu wymiarach. Inngest wygrał cztery, w tym trwałość i koszty, a LangChain wygrał obserwowalność i wdrażanie.

**Summary:** Pytanie, które autor stawia na początku, jest dobre. Jeśli przebieg padnie po sześciu godzinach, czy wznowienie zapłacę drugi raz? Żeby to sprawdzić, napisał CodeClimb na dwóch stosach i porównał je w sześciu wymiarach.

Inngest wygrał w czterech z nich, w tym w trwałości i w kosztach. To spójne z jego modelem, w którym kroki są zapamiętywane i po awarii nie wykonuje się ich ponownie. LangChain wygrał w obserwowalności i we wdrażaniu, czyli tam, gdzie dostajemy gotowe narzędzia i platformę.

Rekomendacja jest prosta. Inngest wybierz, gdy masz już istniejący kod albo budujesz coś niestandardowego. LangChain wybierz, gdy zaczynasz od zera.

Widzę tu słabość. Wyniki pochodzą od jednej osoby, która zbudowała jeden agent, więc to bardziej studium przypadku niż porównanie. Wagi wymiarów też są arbitralne, a zespół, który najbardziej potrzebuje obserwowalności, może uznać wynik 4 do 2 za mylący.

**Key takeaways:**
- Ten sam agent zbudowano na dwóch stosach i oceniono w sześciu wymiarach.
- Inngest wygrał cztery wymiary, w tym trwałość i koszty.
- LangChain wygrał obserwowalność i wdrażanie.
- Inngest pasuje do istniejącego kodu, LangChain do projektu od zera.

**Why do I care:** Jako konsultant często widzę, że wybór stosu zapada na podstawie demo. Tu jest przynajmniej jedno kryterium, które boli w produkcji, czyli ile kosztuje wznowienie po awarii. Zanim wybierzesz framework, zadaj to samo pytanie swojemu zespołowi i zmierz je na prawdziwym zadaniu.

**Link:** [Inngest vs. LangChain: I Built the Same Long-Running Agent Twice](https://www.decodingai.com/p/inngest-vs-langchain-durable-agent-stack)

## Fabryka oprogramowania podwoiła rachunek za Claude Code

**TLDR:** W 90 próbach z Claude Code goły setup uzyskał 95 procent na testach, których agent nie widział, a pełna fabryka oprogramowania 90 procent. Fabryka kosztowała 1,9 do 2,6 razy więcej.

**Summary:** Autor porównał pięć konfiguracji Claude Code w 90 próbach. Najciekawszy wynik jest taki, że konfiguracja bez dodatków zdobyła 95 procent na ukrytych testach, a pełna fabryka oprogramowania tylko 90 procent.

Dodatki od dostawców, czyli skille, serwery MCP i dokumentacja, nie dały mierzalnej poprawy. Fabryka podniosła pokrycie testami z około 30 do 70 procent, ale za cenę 1,9 do 2,6 razy wyższego rachunku. Wniosek autora brzmi, że przy szybkich prototypach i eksperymentach najlepszym setupem jest brak setupu.

Chcę tu postawić kilka znaków zapytania. Pokrycie testami wzrosło dwukrotnie, a to, co agent napisał, nie dało się wyżej ocenić na testach ukrytych. To sugeruje, że pokrycie mierzy tu głównie ilość testów, a nie jakość kodu. Zadania w benchmarku też były prawdopodobnie małe, więc nie wiemy, czy wynik przeniesie się na duży, długo żyjący system, gdzie konwencje i dokumentacja zaczynają mieć znaczenie.

**Key takeaways:**
- Goły Claude Code dostał 95 procent na testach ukrytych, pełna fabryka 90 procent.
- Skille, serwery MCP i dokumentacja od dostawców nie dały mierzalnego zysku.
- Fabryka podniosła pokrycie testami z około 30 do 70 procent i kosztowała 1,9 do 2,6 razy więcej.

**Why do I care:** To dobry kubeł zimnej wody dla każdego, kto dokłada kolejne warstwy konfiguracji do agenta. Mierzę własne setupy podobnie, na zadaniach, których agent nie widział, i zdarzało mi się odkrywać, że połowa mojej konfiguracji nie robi nic. Przed dodaniem kolejnego skilla sprawdź, czy wynik naprawdę się poprawia, bo rachunek na pewno rośnie.

**Link:** [A Software Factory Doubled My Claude Code Bill](https://www.decodingai.com/p/inngest-vs-langchain-coding-agents-benchmark)

## Systemy rekomendacji na froncie technologii

**TLDR:** Gość newslettera, Amir Sadeghian z Astrocade, tłumaczy, dlaczego rekomendowanie gier jest trudne. Dziesięć minut w grze może znaczyć świetną zabawę albo utknięcie na pierwszym poziomie.

**Summary:** Astrocade ma ponad 100 tysięcy gier, które łącznie są uruchamiane 200 milionów razy w miesiącu. Przy takiej skali rekomendator musi odgadnąć, czego chce gracz, a sygnały są mało czytelne.

Podstawowy problem polega na tym, że czas spędzony w grze nie mówi wprost, czy gracz się bawi. Dziesięć minut może oznaczać zaangażowanie, ale też frustrację przy poziomie, którego nie da się przejść. Prosta miara, jak czas sesji, wprowadzi system w błąd.

Z opisu w newsletterze nie wynika, jak dokładnie Astrocade rozwiązuje ten problem. Dostajemy tylko zapowiedź, że gość pokazuje działanie rekomendatora w tej skali. Szczegóły są w pełnym odcinku.

**Key takeaways:**
- Astrocade ma ponad 100 tysięcy gier i 200 milionów uruchomień miesięcznie.
- Czas gry sam w sobie nie odróżnia dobrej zabawy od utknięcia.
- Rekomendacje gier wymagają lepszych sygnałów niż prosty czas sesji.

**Why do I care:** To temat głównie dla osób od danych i produktu, ale problem jest uniwersalny. Każdy, kto buduje metryki zaangażowania w aplikacji, ma ten sam kłopot, że łatwa do zmierzenia liczba mówi o intencji użytkownika mniej, niż się wydaje. Przed zaufaniem metryce zapytaj, jakie dwa przeciwstawne zachowania dają ten sam wynik.

**Link:** [Building at the Frontier of Recommendation Systems](https://www.decodingai.com/p/recommendation-system-games)
