---
title: "Drabina adopcji AI, fabryka oprogramowania i spór o monolit"
excerpt: "Trzy wpisy z daily.dev: prognoza Ido Shamuna na rok 2027, schemat AI Software Factory i ankieta o rozbijaniu monolitu na mikroserwisy."
publishedAt: "2026-12-22"
slug: "drabina-adopcji-ai-fabryka-oprogramowania-monolit"
hashtags: "#dailydev #ai #agents #engineering #career #architecture #devops #generated #pl"
source_pattern: "daily.dev"
---

## 2027 to rok, w którym programiści podzielą się na dwie grupy

**TLDR:** Ido Shamun przewiduje, że w 2027 roku różnica między programistami, którzy pracują z agentami AI, a tymi, którzy piszą ręcznie, stanie się nie do ukrycia. Opiera to na drabinie poziomów adopcji, od "rzemieślnika" po "władcę roju agentów". Teza jest odważna, ale liczby są szacunkowe i mocno optymistyczne.

**Summary:** Autor zaczyna od momentu, który jego zdaniem zamknął dyskusję. Przed Opus 4.5 dało się jeszcze uczciwie twierdzić, że człowiek koduje lepiej od modelu. Rok później, jak pisze, ręczne programowanie to "skill issue", a kto nie zwiększył swojej produktywności wielokrotnie, ten po prostu nie nauczył się narzędzi.

Główną częścią wpisu jest drabina adopcji AI, oparta na pomyśle Borisa Cherny'ego, twórcy Claude Code. Poziom zerowy to rzemieślnik, który pisze ręcznie, około dziesięciu PR-ów miesięcznie, i to mniej więcej trzydzieści procent programistów. Poziom pierwszy to niańka jednego agenta, który głównie recenzuje kod. Poziom drugi to orkiestrator, który prowadzi pięciu do dziesięciu agentów naraz i robi około stu PR-ów. Poziom trzeci to pętle, czyli rutyny działające codziennie bez nadzoru, które same otwierają PR-y i czekają na akceptację. Poziom czwarty to ktoś, kto wydaje cel, na przykład obniżenie rachunku za chmurę, a agenci sami ustalają, co robić. Takich osób ma być około procenta.

Shamun opisuje też własną drogę. Na poziomie drugim mu nie poszło, bo obciążenie poznawcze było zbyt duże. Dopiero oswojenie się z tym i dodanie pętli przesunęło go na poziom trzeci. Dziś robi setki PR-ów miesięcznie, nie tysiące. Z tej drabiny wyciąga kolejne prognozy. Różnice w wynikach będą rosły, powstanie więcej mniejszych firm, a czasem jednoosobowych, budowanie częściej wygra z kupowaniem, a wąskim gardłem przestanie być pisanie kodu. Zostanie nim decydowanie, co budować, czyli gust, rozmowy z użytkownikami i pomysły na marketing. Stąd wniosek, że wszyscy będą generalistami.

**Key takeaways:**
- Autor dzieli programistów na pięć poziomów według liczby PR-ów miesięcznie, od około dziesięciu do ponad tysiąca.
- Procenty w każdym poziomie to szacunki oparte na ankiecie Stack Overflow z kwietnia 2026 z optymistycznymi poprawkami.
- Na wyższych poziomach ważniejsze od pisania kodu stają się testy, guardraile, lintery i metryki produkcyjne.
- Wąskim gardłem ma być wybór tego, co budować, a nie samo budowanie.

**Why do I care:** Liczba PR-ów jako miara produktywności to najsłabszy punkt tego tekstu. Autor sam przyznaje, że to przybliżenie, a mimo to cała drabina na nim stoi. Pomija też pytanie, kto zapłaci za przeglądanie tysiąca PR-ów miesięcznie i jak uczyć juniorów, skoro pierwszy szczebel znika. Jako architekt wezmę stąd jedną rzecz. Jeśli agenci mają działać swobodnie, trzeba zainwestować w testy, statyczną analizę i obserwowalność, bo to one decydują, co trafi na produkcję. To praca, którą można zacząć w zespole już teraz, bez czekania na poziom czwarty.

**Link:** [2027 is the year developers split in two](https://daily.dev/posts/ZH0HtoeAj)

## Jak działa fabryka oprogramowania oparta na AI

**TLDR:** Pavan Belagatti rysuje uproszczony schemat AI Software Factory. Człowiek wyznacza intencję, agenci piszą i recenzują kod, a istniejące CI/CD i monitoring pilnują jakości. Pomysł nie ma zastąpić programistów, tylko zorganizować pracę ludzi, agentów i procesów.

**Summary:** Wszystko zaczyna się od intencji, którą zgłasza programista albo właściciel produktu. Może to być nowa funkcja, poprawka błędu albo incydent na produkcji. Agenci przygotowują specyfikację i plan wdrożenia, a ludzie je zatwierdzają. Autor podkreśla, że bramki z udziałem człowieka są potrzebne na każdym krytycznym etapie.

Potem wyspecjalizowani agenci pracują razem. Jedni piszą kod, inni go recenzują, jeszcze inni szukają problemów z bezpieczeństwem. Samo generowanie kodu to jednak tylko część procesu. Zmiany przechodzą przez automatyczne testy, kontrole jakości, skany bezpieczeństwa i sprawdzanie polityk. Gdy coś się nie powiedzie, agenci próbują naprawić to w granicach ustalonych zabezpieczeń albo eskalują sprawę do człowieka. Wdrożeniami zajmuje się dotychczasowe CI/CD, a narzędzia do obserwowalności dostarczają informacji zwrotnej z produkcji.

Wpis jest krótkim opisem diagramu, więc szczegółów jest mało. Autor odsyła do własnych materiałów wideo, a w komentarzach pojawia się słuszna uwaga. Cykle życia oprogramowania istniały przed AI i każdy może zbudować własną fabrykę po swojemu. Inny komentujący zauważa z praktyki, że wąskim gardłem rzadko bywa generowanie. Częściej jest nim weryfikacja, i pyta, gdzie postawić bramkę z człowiekiem, przed merge'em czy dopiero przed wdrożeniem.

**Key takeaways:**
- Proces zaczyna się od intencji człowieka, a plany i specyfikacje zatwierdza człowiek.
- Agenci piszą, recenzują i sprawdzają bezpieczeństwo, ale kod i tak przechodzi zwykłe testy i skany.
- Nieudane kroki wracają do agentów w ramach guardrailów albo trafiają do człowieka.
- Wdrożenia i monitoring zostają w istniejących narzędziach.

**Why do I care:** To raczej mapa myślowa niż przepis. Nie ma w niej odpowiedzi na pytania, które w praktyce bolą najbardziej, czyli ile kosztuje taka fabryka, kto odpowiada za błąd agenta i gdzie dokładnie leży granica "guardraili". Pytanie o to, gdzie postawić ludzką bramkę, jest zresztą ważniejsze niż sam diagram. Z mojego doświadczenia lepiej zacząć od bramki przed merge'em i rozluźniać ją dopiero wtedy, gdy testy zaczną wyłapywać realne regresje. Dla zespołów frontendowych oznacza to przede wszystkim solidne testy komponentów i E2E, bo bez nich nie ma czego automatyzować.

**Link:** [This Is How an AI Software Factory Works!](https://daily.dev/posts/Oaw5QiCqz)

## Dwunastu inżynierów i monolit w Railsach. Co mówisz na pomysł piętnastu mikroserwisów

**TLDR:** Bobby Iliev w ostatnim dniu serii o problemach DevOps stawia scenariusz. Startup z dwunastoma inżynierami i jednym monolitem w Rails, dziesięć wdrożeń dziennie, a nowy CTO chce piętnastu mikroserwisów. Komentarze w większości wybierają utrzymanie monolitu.

**Summary:** Scenariusz jest dobrze dobrany. Zespół wdraża dziesięć razy dziennie, p99 opóźnień jest w normie, jest jedna baza Postgres i jeden pipeline CI. CTO uzasadnia rozbicie tym, że tak robią duże firmy i że trzeba będzie skalować. Do wyboru są cztery odpowiedzi. Zostać przy monolicie, wymusić granice modułów i wydzielać tylko pod zmierzoną potrzebę. Zgodzić się na piętnaście usług od razu. Rozbić na cztery usługi według domen w ciągu kwartału. Albo najpierw przepisać wszystko w Go.

W komentarzach przeważa pierwsza odpowiedź. Jedna osoba opisuje projekt, który rozbijano na mikroserwisy i który nie trafił na produkcję. Testy pokazały wiele luk, a zmarnowano mnóstwo godzin. Inny komentarz ironicznie wylicza skutki. Piętnaście baz danych, rozproszone i zduplikowane dane, utracone śledzenie i monitoring oraz wysokie opóźnienia przez wywołania REST wszędzie. Ktoś z doświadczeniem DevOps dodaje najbardziej konkretną uwagę. Wydzielenie, które się opłaciło, dotyczyło zawsze hałaśliwego sąsiada, czyli modułu zjadającego CPU albo wymagającego niezależnego skalowania, a nie decyzji podjętej według kalendarza.

Warto zauważyć, czego scenariusz nie mówi. Nie ma w nim żadnych danych o tym, co faktycznie ogranicza zespół. Jeśli deploye idą dobrze, a opóźnienia są w normie, to argument "będziemy musieli skalować" jest hipotezą, a nie problemem. Odpowiedź z przepisaniem w Go jest zaś przykładem tego, jak łatwo pomylić zmianę technologii z rozwiązaniem problemu.

**Key takeaways:**
- Przy dwunastu inżynierach piętnaście usług oznacza głównie piętnaście pipeline'ów, rozproszone śledzenie i dyżury za problemy, których jeszcze nie ma.
- Dobry powód do wydzielenia usługi to zmierzona potrzeba, na przykład moduł obciążający zasoby albo wymagający osobnego skalowania.
- Granice modułów wewnątrz monolitu można wymusić bez rozbijania wdrożeń.
- Przepisywanie w nowym języku przed jakąkolwiek zmianą architektury nie rozwiązuje problemu skalowania.

**Why do I care:** To temat dla architektów i liderów technicznych, ale frontend dotyka go bezpośrednio. Każde rozbicie backendu zmienia liczbę kontraktów API, które trzeba utrzymywać i testować. Sam wybrałbym odpowiedź pierwszą, z jedną poprawką. Wyznaczyłbym zawczasu konkretne sygnały, przy których wracamy do dyskusji o wydzielaniu, na przykład czas builda, kolizje w zespołach albo jeden moduł zużywający większość zasobów. Bez takiej listy każda rozmowa o mikroserwisach zamienia się w spór o gust.

**Link:** [Day 30/30 Real-World DevOps Problems](https://daily.dev/posts/RoQj6tJLg)
