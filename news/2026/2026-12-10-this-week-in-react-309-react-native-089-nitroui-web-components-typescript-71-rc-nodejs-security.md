---
title: "This Week In React 309: React Native 0.89, NitroUI, web components w Reakcie, TypeScript 7.1 RC i poprawki bezpieczeństwa Node.js"
excerpt: "Swift Package Manager domyślnie w React Native 0.89, NitroUI uruchamia Reacta na wątku UI, a TypeScript 7.1 RC i Node.js dostarczają zmiany, które trzeba sprawdzić przed aktualizacją."
publishedAt: "2026-12-10"
slug: "this-week-in-react-309-react-native-089-nitroui-web-components-typescript-71-rc-nodejs-security"
hashtags: "#thisweekinreact #react #reactnative #expo #swift #web-components #typescript #nodejs #security #animation #css #performance #generated #pl"
source_pattern: "This Week In React"
---

## React Native 0.89 z Swift Package Manager jako domyślnym menedżerem pakietów

**TLDR:** React Native 0.89 przełącza nowe projekty na Swift Package Manager, włącza domyślnie Shared Animation Backend i dodaje globalne structuredClone. Wersja usuwa też kolejne elementy starej architektury, więc aktualizacja wymaga uwagi.

**Summary:** Najgłośniejsza zmiana dotyczy iOS. Nowe aplikacje tworzone przez Community CLI nie korzystają już z CocoaPods. Komenda init uruchamia konfigurację SwiftPM i nie wywołuje pod install. Istniejące projekty zostają na CocoaPods, dopóki ktoś sam nie uruchomi migracji, a powrót też jest możliwy. Zespół prosi tylko o zgłoszenie powodu w RFC, jeśli ktoś będzie wracał. Przy aktualizacji z wersji 0.88 trzeba dopisać pakiet community-cli-plugin do devDependencies i raz wyczyścić katalog budowania w Xcode, bo inaczej pierwszy build potrafi paść z błędem o prekompilowanym module.

Druga duża rzecz to Shared Animation Backend, znany od wersji 0.85, teraz włączony domyślnie razem z implementacją Native Animated w C++. W praktyce właściwości layoutu, takie jak wymiary, marginesy czy gap, można animować na natywnym sterowniku bez schodzenia do wątku JavaScript. Pojawia się też globalne structuredClone, hook useAppState oraz nowe narzędzia w DevTools, czyli ścieżka z klatkami z zrzutami ekranu i panel Suspense w React DevTools 8. Metro 0.88 przyspiesza start serwera deweloperskiego mniej więcej dwu-, trzykrotnie na Linuksie i Windowsie.

Sporo jest zmian łamiących. Zniknęły stare API mostu na iOS, a na Androidzie targetSdk wynosi teraz 37. Padding w contentContainerStyle na listach z automatycznym dopasowaniem do bezpiecznych obszarów traktowany jest jako minimum, więc odstępy na krawędziach list mogą wyglądać inaczej. Do tego dochodzi zmiana sposobu rozwiązywania pola exports w Metro, która wpływa na własne resolvery.

**Key takeaways:**
- Nowe projekty iOS startują z SwiftPM, a istniejące zostają na CocoaPods do czasu ręcznej migracji.
- Layoutowe właściwości animuje teraz natywny sterownik, co usuwa często spotykane obejście z useNativeDriver ustawionym na false.
- Biblioteki, które nadal odwołują się do RCTNativeAnimatedModule albo mają wygenerowany kod JNI ze starszego codegenu, przestaną się budować.
- Expo udostępni tę wersję razem z SDK 59.

**Why do I care:** Jeśli utrzymujesz aplikację mobilną, ta wersja nie jest aktualizacją na piątek po południu. Sam SwiftPM nic ci nie zmieni, dopóki nie zdecydujesz się na migrację, ale usunięcie starej architektury uderzy w każdą zależność, która jeszcze na niej stoi. Zanim ruszysz, przejrzyj listę bibliotek natywnych i sprawdź, które z nich mają wydanie zgodne z 0.89. Dla zespołu startującego nowy projekt wniosek jest prostszy, bo domyślna ścieżka jest już ta właściwa.

**Link:** [React Native 0.89 - Swift Package Manager by Default, iPhone Duo Improvements, structuredClone and Shared Animation Backend by Default](https://reactnative.dev/blog/2026/12/09/react-native-0.89)

## NitroUI uruchamia Reacta na wątku UI, ale to nie jest React Native

**TLDR:** Callstack i Margelo wypuściły open source'owy framework NitroUI, w którym React działa bezpośrednio na wątku UI i renderuje widoki UIKit oraz Androida synchronicznie. Autorzy podkreślają, że to nowy fundament, a nie nowa wersja React Native.

**Summary:** Pomysł jest prosty do opisania i trudny do zrealizowania. Zamiast przepychać aktualizacje między wątkiem JavaScript a natywnym, cały render, commit i zmiana widoku dzieją się w tej samej klatce na wątku UI. Dzięki temu natywny kod może zawołać funkcję napisaną w JavaScripcie i użyć wyniku od razu. Autorzy pokazują to na przykładach, takich jak natywny gest cofania na Androidzie z interpolatorem napisanym w JS albo kontrolowane pola tekstowe, które nigdy nie są rozsynchronizowane.

Pod spodem pracuje Nitro Modules, a w buildach produkcyjnych React, reconciler i renderer są kompilowane przez Static Hermes do kodu natywnego. Kod aplikacji ładuje się jako bytecode Hermesa, co zachowuje fast refresh i aktualizacje OTA. Istniejące moduły Nitro mają działać po drobnych zmianach, a framework da się uruchomić wewnątrz istniejącej aplikacji natywnej, zaczynając od jednego ekranu. Na liście otwartych pytań zostały wsparcie dla weba oraz porównanie rozmiaru paczki i zużycia pamięci, bo liczby są dopiero zapowiedziane.

Warto zachować rezerwę. To tekst wydawcy o własnym produkcie, a pierwsze aplikacje, które autorzy wymieniają, to głównie demonstracje i eksperymenty, jeden zespół testuje go wewnętrznie. Biblioteki, nawigacja poza podstawami i narzędzia ekosystemu dopiero powstają.

**Key takeaways:**
- React działa na wątku UI, więc render i aktualizacja widoku odbywają się synchronicznie w jednej klatce.
- To odrębny framework z własnym rendererem, nie gałąź React Native.
- Moduły Nitro w wersji V1 mają działać prawie bez zmian.
- Brakuje jeszcze porównań rozmiaru i pamięci oraz wsparcia dla weba.

**Why do I care:** Nie zamierzam przepisywać produkcyjnej aplikacji na framework, który ma tydzień. Za to jako architekt widzę tu sensowny kierunek dla ekranów, na których wątek JS jest wąskim gardłem, czyli długich list, gestów i edytorów tekstu. Dopóki nie ma liczb o pamięci i wielkości paczki, traktuj to jako ciekawy eksperyment do jednego ekranu, a nie decyzję strategiczną.

**Link:** [NitroUI Puts React on the UI Thread](https://www.callstack.com/blog/nitroui-puts-react-on-the-ui-thread)

## Web components w Reakcie 19 działają, ale z pułapkami

**TLDR:** Marmelab zbudował laboratorium z dziewięcioma eksperymentami i sprawdził, czy da się dostarczać design system jako web components dla aplikacji w React 19. Odpowiedź brzmi tak, ale zdarzenia, kolejność ładowania i renderowanie po stronie serwera wymagają osobnej uwagi.

**Summary:** React 19 dostał pełne wsparcie dla custom elements i wynik w teście Custom Elements Everywhere skoczył do stu procent. Autor chciał jednak sprawdzić, czy to wystarcza w praktyce. Reguła przekazywania propsów jest prosta. Jeśli element ma daną właściwość, React ją ustawia, a jeśli nie ma, ustawia atrybut. Obiekty przechodzą więc właściwościami i nie zamieniają się w napis z obiektem. Częste rerendery rodzica nie resetują stanu wewnętrznego komponentu, kontrolki formularza działają z akcjami formularzy, a żywy element wideo można przenieść do innego kontenera bez zatrzymywania odtwarzania.

Problemy zaczynają się przy zdarzeniach. React 19 odcina przedrostek on i nasłuchuje na resztę nazwy dokładnie tak, jak ją napisano, więc onPlayStateChange nigdy nie zadziała dla zdarzenia o nazwie z myślnikami, i to bez żadnego ostrzeżenia. Dodatkowo prop jest zapisywany tylko wtedy, gdy zmieni się jego wartość, więc nie jest to kontrolowany komponent w stylu natywnego inputa. Jeśli element zostanie zdefiniowany po pierwszym renderze, obiekty trafiają do atrybutów jako napis. Sortowanie listy z kluczami wywołuje disconnectedCallback i connectedCallback, więc sprzątanie w tym callbacku psuje komponent.

Najtrudniejszy jest SSR. Klasa dziedzicząca po HTMLElement wywala Node'a już przy imporcie, a hydratacja nie ustawia właściwości ani nie podpina handlerów zdarzeń. Autor sugeruje, żeby na razie trzymać web components z dala od ścieżki renderowanej na serwerze. Zaskoczeniem jest też wydajność. Na buildach deweloperskich web components wypadały lepiej, ale na produkcyjnych czysty React montuje się szybciej. React Compiler wyrównuje wynik przy rerenderach bez zmian.

**Key takeaways:**
- Propsy, formularze i przenoszenie elementów między kontenerami działają dobrze.
- Nazwy zdarzeń trzeba nadawać po platformowemu, na przykład bez myślników, albo podpinać nasłuch przez ref.
- Elementy trzeba zdefiniować przed pierwszym renderem Reacta.
- Przy SSR hydratacja nie przenosi propsów obiektowych ani handlerów, więc wymaga obejść.
- Benchmarki warto robić tylko na buildach produkcyjnych.

**Why do I care:** Jeśli twoja firma ma design system używany w Reakcie, Vue i Angularze, to jest najbardziej konkretna lista pułapek, jaką widziałem. Wniosek jest taki, że web components nadają się do samodzielnych widgetów, takich jak odtwarzacze czy edytory, ale słabo do komponentów z bogatym API zdarzeń i do stron renderowanych na serwerze. Zanim to zaproponujesz zespołowi, przeczytaj sekcję o SSR, bo tam się kończy łatwa część.

**Link:** [React Loves Web Components (Mostly)](https://marmelab.com/blog/2026/12/03/react-loves-web-components-mostly.html)

## TypeScript 7.1 RC przynosi content mappers, nowe API i atrybuty importu

**TLDR:** Kandydat na wydanie TypeScript 7.1 jest funkcjonalnie kompletny, a stabilna wersja ma się pojawić w ciągu dwóch tygodni. Najważniejsze zmiany to wtyczki content mappers, nowe API kompilatora, szybsze sprawdzanie typów i zaostrzone reguły dla typów dystrybucyjnych.

**Summary:** Content mappers pozwalają zarejestrować dla danego rozszerzenia pliku wtyczkę, która tworzy wirtualną reprezentację pliku i mapuje jej fragmenty z powrotem na oryginał. Dzięki temu TypeScript sam obsłuży pliki takie jak Vue, Svelte, Astro, MDX czy Ember, zamiast polegać na obejściach z Volara. Ma to znaczenie także dla linii poleceń, bo wcześniej sprawdzanie tych formatów w CI wymagało osobnych narzędzi. Ponieważ mapper to w gruncie rzeczy dowolny plik wykonywalny, tsc wymaga jawnej flagi runExternalCode, a edytor pyta o zaufanie do workspace'u.

Nowe API jest podzielone na kilka punktów wejścia, ma wersję synchroniczną i asynchroniczną, wirtualne systemy plików oraz migawki, które pozwalają pochodzić z poprzedniego stanu programu bez budowania wszystkiego od nowa. Obiekty trzeba zwalniać, bo pamięć żyje po stronie Go, więc kluczowe staje się słowo using. Doszły eksperymentalna kompilacja do WebAssembly, atrybuty importu w deklaracjach modułów ambientowych, import source oraz cel es2026.

W liczbach, na pięciu dużych repozytoriach, czas sprawdzania typów spadł o 17 do 54 procent względem siódemki, a zużycie pamięci o 27 do 49 procent. Największy zysk widać w dokumentacji MUI. Uwaga na zmianę zachowania. TypeScript traktuje teraz parametr typu w gałęziach typu warunkowego jako węższy podtyp i część istniejącego kodu zacznie zgłaszać błędy o niespełnionym ograniczeniu.

**Key takeaways:**
- Stabilna wersja ma wyjść w ciągu około dwóch tygodni, a po niej zespół przechodzi do 7.2.
- Content mappers dla Vue, Svelte, Astro, MDX i innych mają działać także w tsc.
- Nowe API używa migawek i wymaga jawnego zwalniania zasobów.
- Typy dystrybucyjne są sprawdzane ostrzej, więc możliwe są nowe błędy w kodzie z zaawansowanymi typami warunkowymi.

**Why do I care:** Zainstaluj RC na gałęzi i puść type-check w CI. Zyskasz konkretne liczby dla swojego repozytorium, a przy okazji szybko znajdziesz miejsca, gdzie nowa reguła dystrybucyjna wymaga poprawek. Jeśli budujesz narzędzia wokół kompilatora, nowe API jest tym, co warto przeczytać w całości, bo stare podejście przestanie być rozwijane.

**Link:** [Announcing TypeScript 7.1 RC](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1-rc/)

## Node.js: duża paczka poprawek bezpieczeństwa dla wersji 22, 24 i 26

**TLDR:** Wydania Node.js 22.24.0, 24.24.0 i 26.15.0 zamykają szereg luk, w tym kilka o wysokim priorytecie dotyczących HTTP/2 i TLS. Jeśli wystawiasz serwer Node'a do internetu, aktualizacja nie powinna czekać.

**Summary:** Najpoważniejsza luka dotyczy HTTP/2. Zdalny, nieuwierzytelniony klient może zresetować strumień, gdy trwa odczyt pliku w respondWithFD, co kończy się użyciem zwolnionej pamięci i awarią procesu. Dwie kolejne poważne sprawy leżą w TLS. W jednej klient po renegocjacji może zmienić certyfikat na niezaufany i nadal być uznany za autoryzowanego, w drugiej weryfikacja nazwy hosta pomija adresy IPv6 zapisane w nawiasach, co umożliwia podszycie się pod serwer.

Reszta to głównie niepełne poprawki wcześniejszych CVE, przede wszystkim w obsłudze sesji TLS, kontekstów SNI i listy blokad w net.Server, która po przekazaniu serwera do Workera przestaje działać bez żadnego ostrzeżenia. Są też obejścia Permission Model, na przykład wyścig przy odczycie plików. Do tego aktualizacje zależności, czyli llhttp, openssl, undici i zstd. Ciekawostką jest, że jedną z luk zgłosił badacz we współpracy z Claude i Anthropic Research.

Dla większości aplikacji frontendowych lub serwerów za reverse proxy ryzyko jest mniejsze, bo część luk wymaga bezpośredniego terminowania TLS albo HTTP/2 w samym Node. Zagrożone są natomiast serwery, które same obsługują mTLS, wiele domen przez SNI albo HTTP/2 z plikami.

**Key takeaways:**
- Poprawki dotyczą linii 22.x, 24.x i 26.x, a wersje po końcu wsparcia są podatne zawsze.
- Trzy luki mają wysoki priorytet i dotyczą HTTP/2 oraz weryfikacji certyfikatów TLS.
- Wiele pozostałych to niedokończone poprawki wcześniejszych CVE.
- Blokady w net.Server mogą po przekazaniu serwera do Workera przestać działać.

**Why do I care:** To jest wiadomość głównie dla zespołów backendowych i DevOps, ale frontendowcy z serwerami Node'a, na przykład z SSR, powinni sprawdzić, kto terminuje TLS. Jeśli robi to proxy, ryzyko spada. Jeśli robi to sam Node, podbij wersję dzisiaj, a przy okazji sprawdź, czy nie siedzisz na wersji bez wsparcia.

**Link:** [Node.js — Wednesday, December 9, 2026 Security Releases](https://nodejs.org/en/blog/vulnerability/december-2026-security-releases)

## Motion Performance Lab pokazuje, że akceleracja sprzętowa nie zawsze przyspiesza animacje

**TLDR:** Autorzy Motion zbudowali laboratorium urządzeń do mierzenia animacji i znaleźli wyniki sprzeczne z obiegową wiedzą. Akceleracja sprzętowa potrafi spowolnić animację, a translate3d nie zastępuje will-change.

**Summary:** Pierwszy wynik dotyczy sytuacji, gdy animuje się jednocześnie transform i właściwość wymagającą ponownego malowania, na przykład box-shadow. Animacja CSS tworzy wtedy warstwę kompozytora, a każda klatka wymaga nowego zrzutu i wysłania do GPU. Na słabym telefonie wersja z JavaScriptem, bez warstwy, trzymała 47 klatek na sekundę, a połączona animacja CSS spadała do 6. Rozdzielenie jej na dwie osobne animacje dawało około 12 klatek, czyli dwa razy lepiej.

Drugi wynik dotyczy starego triku z translateZ albo translate3d. Dawniej wymuszał warstwę i działał jak will-change. W Chrome translacja warstwy o ułamek piksela powoduje jej ponowne malowanie, żeby tekst pozostał ostry, więc translate3d nie daje przewagi i zużywa tyle samo czasu GPU co brak warstwy. Zaokrąglenie wartości do pełnych pikseli przywraca efekt, ale ruch staje się widocznie schodkowy, a na telefonie ze skalowaniem 2,8 nawet to nie pomagało. Realnie działa tylko will-change.

Trzecia część to zimna prawda o benchmarkach. Zimny telefon był o 40 procent wolniejszy, a rozrzut wyników między uruchomieniami różni się mocno dla animacji na głównym wątku i w CSS. Autorzy obiecują publikować wszystkie benchmarki razem z wariancją. Wnioski trafiły do Motion 15 jako adaptacyjna akceleracja, a animacje layoutu i przeciągania ładują się teraz na żądanie, co zmniejsza paczkę o około 30 procent, jeśli ich nie używasz. Warto pamiętać, że to biblioteka reklamująca własny produkt, a audyt stron Framera mówi, że rzadko animuje się więcej niż 11 elementów naraz, więc testy na tysiącach elementów to przypadek skrajny.

**Key takeaways:**
- Łączenie animacji transform i box-shadow w jednym keyframes bywa gorsze niż rozdzielenie ich na dwie.
- translate3d nie jest już zamiennikiem will-change w Chrome.
- Wyniki benchmarków animacji mocno zależą od temperatury i rodzaju urządzenia.
- Motion 15 ładuje animacje layoutu i gesty przeciągania na żądanie.

**Why do I care:** Jeśli w kodzie masz jeszcze translateZ(0) jako sposób na wymuszenie warstwy, zamień go na will-change i zmierz na słabym telefonie, a nie na laptopie. Najważniejsza lekcja jest jednak metodologiczna. Przed optymalizacją animacji zmierz ją na urządzeniu średniej klasy, bo twoje wrażenie z MacBooka niewiele mówi o użytkownikach.

**Link:** [The surprising findings of Motion Performance Lab](https://motion.dev/magazine/surprising-findings-of-motion-performance-lab)

## Jeden selektor :has() podnosił INP na stronie Shopify o ponad 20 procent

**TLDR:** Zespół Shopify zamienił jedną regułę z :has() na atrybut ustawiany w kodzie i obniżył INP na mobilnych stronach listingów o 20 do 23 procent. Problem widać głównie w Chrome, bo tylko tam te reguły wywołują restyl prawie całej strony.

**Summary:** Stuknięcia w szufladę filtrów na liście produktów były wolne, choć JavaScript nie był przyczyną. Przy p75 opóźnienie prezentacji wynosiło 123 ms, trzy razy więcej niż czas przetwarzania. Przeglądarka przeliczała style około 7700 z 9300 elementów, bo reguła pogrubiająca nagłówek zakładki kończyła się gwiazdką, czyli dotyczyła wszystkiego pod nagłówkiem. W Chromium cele wszystkich takich reguł trafiają na wspólną listę, więc jedna gwiazdka rozciąga ją na wszystko, a kilka reguł zakotwiczonych na body, które reagowały na atrybut otwarcia szuflady, uruchamiało całą machinę przy każdym stuknięciu.

Autorzy opisują zasadę, którą warto zapamiętać. Koszt reguły zależy od tego, co ona stylizuje, a nie od tego, jak jest szczegółowa. Żadna z trzech przeglądarek nie sprawdza, czy wynik :has() faktycznie się zmienił, zanim przeliczy style celów. Chromium dodaje swoją warstwę, bo ponownie sprawdza także niepowiązane kotwice. W teście na 24 tysiącach elementów klatka po stuknięciu trwała 168 ms w Chromium i około 6 do 14 ms w Safari i Firefoksie.

Naprawa to cztery linijki JavaScriptu, które zapisują stan jako atrybut na przodku, w tej samej funkcji, która ten stan zmienia. Kolejność pytań jest sensowna. Najpierw sprawdź, czy sąsiad może przenieść wygląd przez selektor rodzeństwa, potem czy zrobi to platforma, na przykład focus-within, a dopiero na końcu zapisz stan sam.

**Key takeaways:**
- Duża kotwica, jak body, z regułą stylizującą wnętrze przez :has() jest drogim wzorcem.
- Gwiazdka jako cel reguły zamienia wspólną listę w wszystko pod kotwicą.
- Problem dotyczy głównie Chromium, a w Safari i Firefoksie jest znacznie mniejszy.
- W DevTools patrz na liczbę elementów w zdarzeniach Recalculate Style.

**Why do I care:** Nie ma tu zakazu :has(), jest za to konkretna lista wzorców do wyszukania w twoim CSS. Zacznij od reguł zakotwiczonych na body albo main i kończących się gwiazdką. Jeśli wolne interakcje na mobile mają niski czas skryptu, a wysokie opóźnienie prezentacji, to jest pierwszy trop do sprawdzenia.

**Link:** [How swapping a CSS selector for an attribute improved mobile INP by 20](https://performance.shopify.com/blogs/blog/how-swapping-a-css-selector-for-an-attribute-improved-mobile-inp-by-20)

## Jak naprawdę działa React Fiber

**TLDR:** Ben Gubler opisuje architekturę Fiber od strony faz triggera, renderu i commitu oraz tego, jak lane'y i baseQueue pozwalają Reactowi przerywać i wznawiać pracę bez zmiany kolejności aktualizacji.

**Summary:** Render buduje drzewo robocze, idąc w głąb i wywołując funkcje komponentów, a commit synchronicznie stosuje zmiany w DOM. Każdy fiber ma flagi opisujące pracę do wykonania, a hooki są listą powiązaną w fiberze, dlatego kolejność wywołań hooków musi być stała. Najważniejsza zdolność to przerywalny render. Zaplanowana praca ma budżet około pięciu milisekund, po którym React zapisuje miejsce i oddaje sterowanie przeglądarce, żeby ta mogła malować i obsługiwać input.

Priorytety realizują lane'y, czyli bity w 32-bitowej masce. Aktualizacja z kliknięcia ma wyższy priorytet niż ta z transition, a fiber pomija rerender, jeśli jego lane'y nie pokrywają się z renderowanymi i dzieci też są czyste. Gdy nadejdzie ważniejsza aktualizacja, React porzuca drzewo robocze i zaczyna od nowa.

Trudna część to kolejność. Autor pokazuje licznik z przyciskami podwajania i dodawania dziesięciu w transition. Sync render pomija wcześniejszą aktualizację, przypina baseState na 1 i zapisuje ją w baseQueue. Po commicie wyniku 2 renderowanie transition powtarza się od stanu bazowego i daje 22, czyli wynik zgodny z kolejnością wywołań. Ekran pokazuje różne wartości w różnym czasie, ale stan końcowy jest spójny.

**Key takeaways:**
- Fiber to jednostka pracy, a także struktura przechowująca stan hooków.
- Przerywalny render daje budżet około 5 ms i priorytety przez lane'y.
- baseState i baseQueue pozwalają odtworzyć pominięte aktualizacje w pierwotnej kolejności.
- Renderowanie synchroniczne nie jest dzielone na kawałki.

**Why do I care:** Nie musisz tego wiedzieć, żeby pisać komponenty, ale pomaga w debugowaniu dziwnych przypadków, takich jak stan, który na chwilę pokazuje inną wartość niż się spodziewasz. Jeśli prowadzisz warsztaty z Reacta albo wdrażasz nowych ludzi, ten tekst tłumaczy zagadnienie lepiej niż większość slajdów, bo ma jeden konkretny przykład z liczbami.

**Link:** [How React Fiber Works](https://www.bengubler.com/posts/2026-12-05-react-fiber-architecture)
