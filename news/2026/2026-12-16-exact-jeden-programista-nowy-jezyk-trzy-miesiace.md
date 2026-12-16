---
title: "Exact: jeden programista, nowy język i trzy miesiące pracy"
excerpt: "Charlie Cheever z Expo zbudował w trzy miesiące język Contract i framework Exact dla agentów AI, który ma dorównywać wydajnością natywnym aplikacjom."
publishedAt: "2026-12-15"
slug: "exact-jeden-programista-nowy-jezyk-trzy-miesiace"
hashtags: "#pragmaticengineer #engineering #ai #agents #rust #react-native #mobile #performance #generated #pl"
source_pattern: "Pragmatic engineer"
---

## Jeden programista, nowy język, trzy miesiące: historia Exact

**TLDR:** Charlie Cheever, współzałożyciel Expo, w trzy miesiące zbudował prawie sam nowy język Contract oraz framework Exact, napisany z myślą o agentach AI. Twierdzi, że aplikacje z jednej bazy kodu działają na sześciu platformach z wydajnością zbliżoną do SwiftUI i UIKit.

**Summary:** Punkt wyjścia jest ciekawy. Rok temu Chris Lattner, twórca Swifta, mówił, że optymalizowanie języka pod model to zły pomysł, bo najważniejsze jest czytanie kodu. Dziś wiele zespołów generuje tyle kodu, że ludzki code review zaczyna znikać. Cheever uznał więc, że nowy język dla agentów przestał być fanaberią. Zwykła mądrość mówi, że agent pisze dobrze tylko w językach, które zna z danych treningowych, więc nowy język jest martwy na starcie. On to obalił. Agenci świetnie czytają komunikaty kompilatora i uczą się metodą prób i błędów, więc zainwestował w to, żeby błędy były naprawdę użyteczne.

Sam przebieg prac to seria przepisywań od zera. W styczniu 2026 były weekendowe eksperymenty z jądrem odpowiedzialnym za layout, jeszcze na JavaScripcie i Reakcie. Około czerwca, gdy pojawiły się wystarczająco zdolne modele, powstał Contract i Reacta porzucono. We wrześniu przyszła druga wersja, w Rouście i Contracie, bo okazało się, że celem wydajnościowym jest SwiftUI i Jetpack Compose, a nie React Native. W listopadzie projekt wyszedł publicznie jako pre-alfa, a w grudniu pojawiła się trzecia wersja, z własnym silnikiem JavaScript zamiast Hermesa. Sam listopad to ponad 5 tysięcy commitów, około 180 dziennie, z czego trzy czwarte od Cheevera.

Najciekawsza jest metoda pracy. Cheever nazywa ją Linked Literate Programming i sięga po pomysł Knutha z lat osiemdziesiątych. Całość definiuje około dwóch tysięcy powiązanych plików markdown. Są tam notatki z badań, propozycje RFC, specyfikacje, plany i zasady. Agent nie musi ładować wszystkiego, bo dokumenty linkują się z kodem i między sobą. To specyfikacje są tu prawdziwym kodem źródłowym, a kod się z nich generuje. Dlatego zewnętrznym kontrybutorom woli opisane dobrze zgłoszenia niż pull requesty. Agenci pracują na flocie 19 maszyn, od Maców przez Linuksy po Windowsy, plus fizyczne telefony. Maszyny łączy Tailscale, a zadania leżą jako pliki markdown w repozytorium. Przy orkiestracji pracują Fable i Opus, kod pisze Codex, a przeglądają go dwaj upierdliwi recenzenci.

Wydajność robi się tak, że Contract opisuje w jednym miejscu interfejs, stan, akcje i prostą logikę biznesową. Kompilator wie więc, które dane czyta która część UI. Runtime nie robi różnicowania drzewa komponentów, które znamy z Reacta. Benchmark płynności przewijania pokazuje wynik lepszy niż SwiftUI i zbliżony do UIKit, a na Androidzie podobnie względem Jetpack Compose. Wnioski idą dalej. Stare argumenty za wieloplatformowością, czyli spójność i efektywność, słabną, bo agent potrafi utrzymać kilka natywnych baz. Shopify wraca z React Native do natywnego kodu właśnie z tego powodu. Exact chce mieć jedno i drugie.

Teraz trochę krytycznie. Benchmarki pochodzą od autora i dotyczą wybranych scenariuszy, a projekt to pre-alfa działająca w pełni tylko na webie i iOS. Publikacja pomija też kilka rzeczy. Nie mówi, kto ma utrzymywać język, gdy zniknie jego jedyny główny autor. Nie mówi, jak debugować kod, którego nikt z ludzi nie czytał. Nie mówi, jaki jest koszt tokenów przy 180 commitach dziennie. Do tego Exact ma natywnie współpracować z usługami chmurowymi Expo, więc to także pomysł na biznes. Teza, że specyfikacja jest kodem, brzmi pięknie, dopóki nie trzeba zweryfikować, czy specyfikacja rzeczywiście mówi to, co zamierzaliśmy.

**Key takeaways:**
- Nowy język dla agentów jest możliwy do zbudowania w miesiące, jeśli komunikaty kompilatora są dobre.
- Specyfikacje i RFC połączone linkami z kodem zastępują prompty feature po feature.
- Znajomość zależności UI w czasie kompilacji pozwala pominąć różnicowanie drzewa komponentów.
- Dane wydajnościowe pochodzą od autora, a projekt jest we wczesnej fazie.

**Why do I care:** Jako architekt widzę tu dwie lekcje. Pierwsza dotyczy wyboru stosu, bo argument "jedna baza kodu kosztem wydajności" traci siłę, skoro agenci tanio utrzymują kilka baz albo kompilują wszystko. Druga jest ważniejsza. Dokumentacja decyzji, RFC i specyfikacje stają się materiałem produkcyjnym, a nie dodatkiem, więc warto zacząć je porządkować już teraz. Do produkcji bym Exact jeszcze nie brał, ale sposób pracy Cheevera jest wart skopiowania w małej skali.

**Link:** [One dev, a new language, three months: the story of Exact](https://newsletter.pragmaticengineer.com/p/exact-deepdive)
