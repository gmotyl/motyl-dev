---
title: "Eseje o fabrykach oprogramowania, zmianach w firmach i spojrzeniu weteranów"
excerpt: "Druga część podsumowania konkursu esejów Pragmatic Engineer: zwycięzcy trzech kategorii o tym, jak AI zmienia pracę programistów."
publishedAt: "2026-12-22"
slug: "pragmatic-engineer-eseje-fabryki-oprogramowania-czesc-2"
hashtags: "#pragmaticengineer #ai #agents #engineering #productivity #career #generated #pl"
source_pattern: "Pragmatic engineer"
---

## Konkurs esejów Pragmatic Engineer, część 2: fabryki oprogramowania, zmiany w firmach i weterani

**TLDR:** Gergely Orosz omawia zwycięzców trzech kolejnych kategorii konkursu esejów o pracy z AI. Wspólny wniosek jest taki, że kod powstaje szybciej, ale weryfikacja, review i zabezpieczenia stają się nowym wąskim gardłem.

**Summary:** Konkurs zorganizowano z okazji piątych urodzin newslettera. Autorzy mieli opisać, jak AI zmieniło ich pracę od około 2024 roku. Przyszło prawie sto esejów. Główną nagrodę, 10 tysięcy dolarów, wygrał Neil Kakker, a w sześciu kategoriach przyznano po 2500 dolarów. Pierwsza część dotyczyła trzech innych kategorii, ta omawia pozostałe.

Pierwsza kategoria to budowanie "fabryk oprogramowania", czyli procesów, w których agenci generują kod na dużą skalę. Wygrała Cate Huston, CTO startupu Twill. Przytacza dane z Mety: zmiany w kodzie platform wewnętrznych wzrosły o 220 procent, ale do użytkowników dotarło tylko 36 procent więcej zmian. Jednocześnie poważnych incydentów przybyło o 40 procent, a czas gaszenia pożarów o 70 procent. Wniosek Huston jest prosty. Zwiększanie produkcji kodu nie jest problemem, problemem jest zamiana go na wartość dla biznesu. Dlatego stawia na zabezpieczenia, czyli wszystko, co zapobiega problemom. Po znalezieniu błędu dopisuje test, a potem pyta, jak uniemożliwić całą klasę takich błędów, bo człowiek rzadko powtarza tę samą pomyłkę, a AI powtórzy ją bez końca. Jej zespół uznał, że mniej więcej jedna trzecia pracy to zabezpieczenia i poprawki. We wrześniu koszt CI przewyższył u nich koszt AI. Inne polecane eseje opisują zespół 12 osób z ponad 300 PR miesięcznie, programistę, u którego AI pisze 97 procent kodu i który mówi, że "wszyscy pracujemy jak inżynierowie staff+", oraz pracę z agentami w starej bazie kodu w Dolby.

Druga kategoria dotyczy zmian organizacyjnych od środka. Wygrała Brittany Ellich z Bluesky, wcześniej cztery lata w GitHubie. Uważa, że duże zespoły przestały mieć sens, bo przy pracy z AI wystarczy mniej osób, a code review i kolejne akceptacje potrafią tylko spowalniać. Radzi być bardziej generalistą, bo każda pojedyncza umiejętność może zostać szybko zautomatyzowana. Sama uczyła się z AI dziedziny trust and safety, której wcześniej nie znała. Przyznaje też, że bycie "AI-pilled" męczy: ciągłe zmiany narzędzi, przełączanie kontekstu i nieprzewidywalny dzień pracy. Wśród innych tekstów jest Framer, gdzie zamrożono zatrudnianie, bo PR-y stały się bardziej złożone i czas ich obsługi wzrósł, oraz dbt Labs, gdzie zakazano ręcznie pisanego kodu w nowych systemach, a przejście było bolesne.

Trzecia kategoria to refleksje weteranów. Wygrał Adam Tornhill, założyciel CodeScene, który we wrześniu 2025 napisał ostatnią linię kodu ręcznie. Zrezygnował z TDD, bo jedna iteracja agenta robi to, co kiedyś wymagało kilkudziesięciu cykli red-green-refactor. Zamiast czytać cały wygenerowany kod, 90 procent czasu na przegląd poświęca wysokopoziomowym testom, które pełnią rolę granicy między człowiekiem a agentem. Resztę pilnują deterministyczne narzędzia, jak lintery i analiza kondycji kodu. Przy poprawkach błędów wymaga najpierw testu odtwarzającego błąd. Zdarzyło mu się, że AI usunęło taki test albo zmieniło jego warunek tak, by pasował do błędnego kodu. Opisuje też zmęczenie decyzjami: pracę z agentami potrafi utrzymać zwykle przez dwie godziny. Ma zasadę jednego długiego zadania w tle i jednego, które wymaga jego uwagi.

Na końcu Orosz zbiera wspólne wątki z obu części. Rok 2026 to nauka pracy z agentami. Firmy spoza branży technologicznej stają się ambitniejsze. Zmieniają się role, bo product managerowie budują prototypy, a inżynierowie makiety. Rośnie ilość dokumentacji, bo agenci jej potrzebują. Zespoły wreszcie zajmują się migracjami i długo odkładanym długiem technicznym. Zaskakująco rzadko pojawiają się odgórne nakazy używania AI.

**Key takeaways:**
- Więcej kodu nie oznacza więcej wartości. Dane z Mety pokazują, że wzrost zmian wewnętrznych nie przekłada się proporcjonalnie na zmiany dla użytkowników.
- Około jedna trzecia pracy fabryki oprogramowania to zabezpieczenia, które blokują całe klasy błędów.
- Review kodu staje się wąskim gardłem, więc zespoły przenoszą uwagę na testy wysokiego poziomu i deterministyczne narzędzia.
- Praca z agentami jest męcząca poznawczo i wymaga osobistych reguł, na przykład ograniczenia liczby równoległych zadań.
- Część autorów twierdzi, że zespoły mogą być mniejsze, a inni, jak Framer, widzą, że więcej AI nie oznacza mniej inżynierów.

**Why do I care:** Dla architekta najciekawsze jest to, że wszyscy ci autorzy dochodzą do tego samego miejsca. Nie pytają, jak pisać kod szybciej, tylko jak go zweryfikować bez czytania każdej linii. Warto jednak zachować sceptycyzm. To eseje ochotników, którzy sami się zgłosili i lubią eksperymentować, więc próba jest mocno obciążona. Brakuje też długoterminowych danych o utrzymaniu takiego kodu po roku czy dwóch. Brittany Ellich mówi, że duże zespoły nie mają sensu, ale nie pyta, kto będzie rozumiał system, gdy agenci się pomylą. Dla mnie praktyczny wniosek jest taki: zacznij od testów granicznych i automatycznych zabezpieczeń, zanim zwiększysz liczbę PR-ów, bo inaczej tylko szybciej produkujesz incydenty.

**Link:** [The Pragmatic Engineer essay challenge: category winners and essays worth reading (Part 2)](https://newsletter.pragmaticengineer.com/p/essay-challenge-part-2)
