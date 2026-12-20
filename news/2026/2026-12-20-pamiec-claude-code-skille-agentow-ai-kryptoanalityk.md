---
title: "Pamięć dla Claude Code, umiejętności agentów i AI jako kryptoanalityk"
excerpt: "Jak działa głowa decyzyjna Clef, jak zbudować trwałą pamięć dla Claude Code, 45 skilli dla analityka danych oraz zamieszanie wokół NSA, RSA i kryptografii po-kwantowej."
publishedAt: "2026-12-19"
slug: "pamiec-claude-code-skille-agentow-ai-kryptoanalityk"
hashtags: "#HackerNoon #ai #llm #agents #cursor #security #architecture #devtools #generated #pl"
source_pattern: "HackerNoon"
---

## Jak działają modele decyzyjne, na przykładzie Clef od Cloudflare

**TLDR:** Autor rozbiera na części Clef, model, który w jednym przebiegu odpowiada na kilka pytań wielokrotnego wyboru naraz. Na przykładzie zgłoszenia "zostałem obciążony dwa razy" pokazuje, skąd bierze się prawdopodobieństwo odpowiedzi "billing".

**Summary:** Punkt wyjścia jest prosty. Klient pisze, że zapłacił dwa razy, a system ma wybrać zespół, czyli wsparcie techniczne, rozliczenia albo sprzedaż. Słowo "billing" w wiadomości nie pada, więc model musi powiązać "obciążony dwa razy" z opisem opcji "płatności i zwroty". Clef robi to tak, że wkłada zgłoszenie, pytanie i wszystkie dozwolone odpowiedzi do jednej sekwencji dla szkieletu Qwen. Dostaje po jednym wektorze na każdy token, a potem uśrednia wektory należące do pytania i do każdej opcji.

Najciekawsze jest to, że każda opcja ma dwa wektory. Jeden pochodzi z warstw kontekstowych i zależy od tego, co model przeczytał wcześniej. Drugi to uśrednione wiersze z macierzy wyjściowej Qwena, wybrane po identyfikatorach tokenów, więc nie zależy od zgłoszenia. Dzięki temu "billing" znaczy coś innego przy zgłoszeniu o awarii aplikacji, a opis opcji nadal jest dostępny w stałej postaci. Następnie każda opcja szuka w pamięci całej sekwencji dowodów na swoją rzecz, przechodzi przez kilka warstw routingu i trafia do dekodera, który łączy pytania między sobą. Jeśli drugie pytanie brzmi "czy to duplikat płatności", odpowiedź "tak" pomaga też wybrać zespół.

Na końcu każda opcja dostaje wynik z podobieństwa kosinusowego i małej sieci, a softmax liczony osobno dla każdego pytania daje procenty. W przykładzie autora billing ma 84,4 procent. Autor uczciwie zaznacza, że liczby są ilustracyjne, a nie zmierzone na prawdziwym checkpointcie.

**Key takeaways:**
- Clef odpowiada na wiele pytań w jednym przebiegu modelu, co obniża koszt klasyfikacji.
- Każda opcja ma wektor kontekstowy i wektor niezależny od kontekstu.
- Pytania wymieniają informacje przez self-attention i cross-attention, więc odpowiedzi się wzajemnie wspierają.

**Why do I care:** Dla mnie to dobre przypomnienie, że "klasyfikator na LLM" nie musi oznaczać jednego promptu na jedno pytanie. Jeśli budujecie routing zgłoszeń albo ekstrakcję pól, jeden przebieg na pięć pytań to realna oszczędność. Brakuje mi tu jednak pomiarów. Autor sam przyznaje, że liczby są wymyślone, więc nie dowiemy się, czy to działa lepiej niż zwykły prompt z listą opcji.

**Link:** [How Decision Models Work: A Quick Guide](https://hackernoon.com/how-decision-models-work-a-quick-guide)

## Trwała pamięć dla Claude Code z samych plików markdown

**TLDR:** Autor zastąpił jeden płaski plik MEMORY.md ograniczony do 200 linii katalogiem plików tematycznych. Dodał też plik koordynujący kilku agentów pracujących równolegle.

**Summary:** Problem znamy wszyscy, którzy używają agentów codziennie. Każda nowa sesja zaczyna się od tłumaczenia, nad czym pracowaliśmy wczoraj. Wbudowana pamięć Claude Code czyta jeden plik i go obcina, więc fakty o sześciu projektach, infrastrukturze i zasadach pisania leżą razem, a agent pomija połowę.

Rozwiązanie autora to indeks i pliki tematyczne. MEMORY.md jest krótką tabelą przekierowań. Pracujesz nad konkretnym projektem, agent czyta plik tego projektu. Debugujesz, zaczyna od pliku z pułapkami. Najważniejszy jest plik active-work.md. Każdy agent czyta go na starcie i wpisuje tam, co robi i które pliki rusza. Gdy kończy, usuwa wpis. Jeśli agent się wywali, wpis zostaje i kolejny wie, że mogą być niezacommitowane zmiany. Do tego dochodzi dziennik decyzji z uzasadnieniem, plik z pułapkami typu "ta wersja biblioteki musi zostać przypięta" oraz krótki worklog.

Autor podkreśla jedną zasadę. Aktualizować na bieżąco, a nie na końcu sesji, bo koniec sesji często nie następuje. Całość wymaga też wskaźników w CLAUDE.md każdego projektu, inaczej agent odpalony w podkatalogu nie znajdzie wspólnej pamięci. Konfiguracja zajęła mu około godziny.

**Key takeaways:**
- Indeks plus pliki tematyczne omija limit 200 linii i sprawia, że agent czyta to, co potrzebne.
- Plik active-work.md zapobiega edytowaniu tych samych plików przez równoległych agentów.
- Zapisy trzeba robić w trakcie pracy, nie na końcu sesji.

**Why do I care:** Sam tego używam i potwierdzam, że dziennik decyzji oraz plik z pułapkami to najlepszy zysk za najmniej pracy. Mam jednak zastrzeżenie. Autor nie mówi, co się dzieje, gdy te pliki puchną i zaczynają sobie przeczyć, a przy czterech czy pięciu agentach zapisujących jednocześnie to tylko kwestia czasu. Pamięć bez sprzątania szybko zamienia się w kolejny nieczytany plik.

**Link:** [How I Built a Persistent Memory System for Claude Code](https://hackernoon.com/how-i-built-a-persistent-memory-system-for-claude-code)

## 45 skilli, które robią z Claude analityka danych

**TLDR:** HackerNoon zebrał 45 skilli w formacie SKILL.md dotyczących ładowania danych, SQL, statystyki, wykresów i inżynierii danych. Wszystkie mają licencję MIT lub Apache 2.0.

**Summary:** Teza jest rozsądna. Model zna statystykę, ale brakuje mu nawyków analityka. Nie wie, że plik 40 GB nie pasuje do pandas, że test t bywa złym wyborem i że wykres powinien mieć paletę bezpieczną dla osób z zaburzeniami widzenia barw. Skill to folder z instrukcją, który agent ładuje tylko wtedy, gdy zadanie tego wymaga.

Lista jest podzielona według etapów pracy. Na początku są narzędzia do dużych danych, czyli Polars, Dask i Vaex, a także skill do arkuszy, który nie niszczy formuł w Excelu. Dalej jest SQL, między innymi wzorce optymalizacji i dobre praktyki Postgresa od Supabase. Najciekawsza część to statystyka i uczenie maszynowe. Skill statistical-analysis sprawdza założenia testów i raportuje wielkość efektu oraz przedziały ufności, a nie tylko wartość p. Są też modele bayesowskie w PyMC, wyjaśnianie przewidywań przez SHAP i generowanie hipotez. Reszta to wizualizacja, dbt, testy jakości danych i analityka produktowa z testami A/B.

Autorzy sugerują zestaw startowy z trzech skilli. Polars do ładowania, statistical-analysis do testów i data-storytelling do wyjaśniania wyników.

**Key takeaways:**
- Skill ładuje się na żądanie, więc nie zaśmieca kontekstu agenta.
- Większość skilli pochodzi od kilku autorów i jest dostępna przez jedną wtyczkę.
- Na start wystarczą trzy skille, reszta ma sens dopiero przy konkretnych potrzebach.

**Why do I care:** To lista kuratorska, więc jakość poszczególnych pozycji jest nierówna, a opisy są streszczeniami, nie recenzjami. Nikt nie pokazał, że agent z tymi skillami robi lepszą analizę niż bez nich. Zainstalowanie 45 skilli naraz to też zły pomysł dla frontendowca. Wybrałbym dwa, przetestował na własnych danych i dopiero potem szedł dalej. Przy okazji warto zauważyć, że HackerNoon promuje własną bibliotekę Cuttlefish, więc to także materiał marketingowy.

**Link:** [45 Agent Skills Turn Claude Into a Data Analyst That Writes SQL, Runs Stats and Builds Charts](https://hackernoon.com/45-agent-skills-turn-claude-into-a-data-analyst-that-writes-sql-runs-stats-and-builds-charts)

## Nikt nie złamał RSA-2048, ale AI zmniejsza zapas bezpieczeństwa kryptografii po-kwantowej

**TLDR:** Plotka o złamaniu RSA-2048 była fałszywa. Anthropic opublikował jednak wyniki dotyczące krat strukturalnych, a AI w 2026 roku osłabiło kilka innych schematów. Autor radzi zająć się teraz uwierzytelnianiem i podpisami.

**Summary:** Między 24 listopada a 3 grudnia plotka o złamaniu RSA-2048 doprowadziła do ostrzeżenia NSA i wspólnego oświadczenia ośmiu dużych firm. Faktycznie Anthropic opublikował cztery prace o kryptografii kratowej, w sumie 541 stron, z dowodami sprawdzonymi w Lean 4. Jedna z nich pokazuje algorytm kwantowy przeciwko kratom modułowym, z których korzystają ML-KEM i ML-DSA. Działa jednak dopiero przy rozmiarach pierścienia ponad dwa miliony razy większych niż w standardzie. Pozostałe trzy prace wzmacniają fundamenty kryptografii kratowej.

Autor uważa, że prawdziwy sygnał to trend. W 2026 roku agenci AI przenieśli na GPU sito ciała liczbowego i rozłożyli RSA-896, znaleźli słabości w RSA-1024, a także osłabili HAWK i Classic McEliece. Rezerwa algorytmów po-kwantowych kurczy się, gdy właśnie na nie migrujemy. Wymianę klucza większość serwisów już ma w wersji hybrydowej. Podpisy i certyfikaty nie, i tam autor widzi największe ryzyko, bo zepsuty podpis pozwala dziś podszyć się pod serwer albo wypchnąć fałszywą aktualizację.

Dużo miejsca zajmuje krytyka procesu. Nie mamy koordynowanego ujawniania dla matematyki. Cloudflare dostał briefing, a niemiecki BSI dowiedział się z mediów społecznościowych. Brakuje też wyników negatywnych, czyli informacji, ile miesięcy GPU poszło na atak na ML-KEM bez efektu.

**Key takeaways:**
- RSA-2048 nie został złamany, a atak na kraty działa tylko przy nierealistycznych parametrach.
- AI jako kryptoanalityk skraca czas potrzebny na ataki na starsze schematy.
- Priorytetem są podpisy, certyfikaty i podpisywanie firmware, a nie wymiana klucza.

**Why do I care:** Dla architekta to przede wszystkim lista roboty. Inwentarz kryptografii, usunięcie RSA-1024, włączenie hybrydowego TLS i oznaczenie wszystkiego, co używa P-256 i Ed25519. Autor sam przyznaje, że nie jest ekspertem od kryptografii, i to widać. Tekst miesza fakty z interpretacją, na przykład czytaniem między wierszami porady NSA, które potem traktuje jak ustalenie. Czytałbym go jako dobre podsumowanie wydarzeń, ale nie jako analizę techniczną.

**Link:** [Nobody Broke RSA-2048. But AI Is Shrinking the Post-Quantum Safety Margin](https://hackernoon.com/nobody-broke-rsa-2048-but-ai-is-shrinking-the-post-quantum-safety-margin)

## NSA wskazuje P-256 i X25519 po ujawnieniu odkryć kryptograficznych przez laboratoria AI

**TLDR:** 2 grudnia NSA kazała przyspieszyć migrację na kryptografię po-kwantową, a jej lista kontrolna obejmuje wszystkie krzywe eliptyczne poza P-384 i P-521. Po raz pierwszy powodem jest AI, a nie komputer kwantowy.

**Summary:** Rząd USA wydał trzy dokumenty tego samego dnia. NSA opublikowała zalecenia, ONCD, NSA i CISA wspólne oświadczenie, a osiem firm, w tym Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI i Oracle, krótkie poparcie dla standardów NIST. Żaden dokument nie wymienia algorytmu ani firmy. Oświadczenie mówi jednocześnie, że odkrycia dotyczą "pewnej kryptografii w użyciu", a jednocześnie, że nie ma bezpośredniego i powszechnego zagrożenia.

Filippo Valsorda odczytał zalecenia tak, że krzywe 256-bitowe, czyli P-256, X25519 i Ed25519, są prawdopodobnie słabsze, niż sądzono, i to wobec ataku klasycznego. To jego wniosek, nie potwierdzenie NSA. Ryan Hurst zwraca uwagę, że NSA wymagała P-384 i RSA-3072 już w 2025 roku, więc lista może nie oznaczać niczego nowego. Sceptycy, wśród nich Ciaran Martin i Adam Back, mówią o sprzedaży przebranej za alarm, bo Cloudflare i chmury zarabiają na migracji. Matthew Prince przyznał to zresztą publicznie.

Vitalik Buterin ma rację w jednym punkcie. Zaufanie do tej matematyki wzięło się z tego, że przez pięćdziesiąt lat każdy mógł ją atakować publicznie. Jeśli najważniejsze ataki pojawiają się najpierw w prywatnych briefingach, to ten proces przestaje działać. W części praktycznej tekst proponuje to samo co wszyscy. Inwentarz, hybrydowa wymiana klucza, łatanie bibliotek, plan dla PKI i pytanie do dostawców o możliwość zmiany algorytmu podpisu w firmware bez wymiany sprzętu.

**Key takeaways:**
- Terminy z rozporządzenia z czerwca 2026 się nie zmieniły, zmienił się tylko uzasadniony powód pośpiechu.
- Interpretacja o krzywych 256-bitowych to hipoteza Valsordy, nie fakt.
- Najbardziej miękkie cele to błędy implementacji, nagrany ruch i długo żyjące klucze podpisujące.

**Why do I care:** To historia głównie dla ludzi od bezpieczeństwa i zakupów, ale deweloper powinien znać jedną konsekwencję. JWT, podpisy commitów i łańcuch dostaw oparte na P-256 trzeba będzie kiedyś wymienić, więc warto projektować kod tak, żeby algorytm dało się zmienić bez przepisywania. Autor tekstu ma sporo cytatów z X i Bluesky, a mało własnej oceny, co z tego wynika dla zwykłego zespołu. Ostatecznie wniosek jest taki sam jak w poprzednim artykule. Nic się nie zepsuło, zegar tyka szybciej i trzeba robić inwentarz.

**Link:** [NSA Flags P-256 and X25519 After AI Labs Disclose Cryptography Discoveries](https://hackernoon.com/nsa-flags-p-256-and-x25519-after-ai-labs-disclose-cryptography-discoveries)
