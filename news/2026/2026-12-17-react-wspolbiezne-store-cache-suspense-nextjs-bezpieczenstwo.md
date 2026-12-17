---
title: "React: współbieżne store'y, cache() na kliencie, throttle dla Suspense i luki w Next.js"
excerpt: "Ostatni numer roku pokazuje eksperymentalne store'y i cache() w Reakcie, grudniowe poprawki bezpieczeństwa Next.js, pomiary startTransition oraz React Native ExecuTorch 1.0."
publishedAt: "2026-12-16"
slug: "react-wspolbiezne-store-cache-suspense-nextjs-bezpieczenstwo"
hashtags: "#thisweekinreact #react #reactnative #nextjs #security #performance #server-components #expo #tanstack #generated #pl"
source_pattern: "This Week In React"
---

## Eksperymentalne createStore i use(store) w Reakcie

**TLDR:** Zespół Reacta dodał za flagą eksperymentalną createStore oraz odczyt store'a przez use(). Aktualizacje store'a domyślnie idą jako transition. Ricky Hanlon opublikował też benchmarki porównujące to podejście z react-redux.

**Summary:** Pull request Ricky'ego Hanlona i Andrew Clarka wprowadza do Reacta własną pierwotną abstrakcję stanu zewnętrznego. Store tworzy się przez unstable_createStore, a czyta w renderze przez use(store), bez selektorów. Zapisy są domyślnie planowane jako transition, a flushSync dołącza oczekujące zapisy do tego samego store'a. React zapamiętuje wartości dla pierwszych odczytów w danym przebiegu renderu, więc przerwany render nie pokazuje niespójnego stanu.

Sporo pracy poszło w brzegowe przypadki. Odczyty z zawieszonych ścieżek są przenoszone razem z obiektami oczekującymi, hydracja renderuje początkową wartość po stronie serwera, a odczyt store'a w Server Components jest odrzucany. Store może należeć tylko do jednego roota naraz. Do tego dochodzi wsparcie w DevTools, profilerze i regułach lintera.

Osobny pull request w repozytorium react-redux-benchmarks stawia tę propozycję obok react-redux. Autor przepisał scenariusze tak, jak proponuje React, bez selektorów i bez React.memo, i podkręcił zarówno kompilator, jak i wersję Reduxa, żeby porównanie było uczciwe. Ten PR sam notuje, że część wygranej wzięła się z optymalizacji, które da się dać też Reduxowi, dlatego dopisano wersję 9.3.0 z ręcznym tuningiem. Warto czytać te liczby z tą świadomością.

**Key takeaways:**
- Store czytany przez use() jest eksperymentem dostępnym tylko w kanale experimental.
- Zapisy domyślnie są transition, co zmienia semantykę względem zwykłego dispatcha.
- Benchmarki są ciekawe, ale porównują dwie różnie zoptymalizowane architektury.

**Why do I care:** To pierwszy poważny sygnał, że React chce mieć własną odpowiedź na useSyncExternalStore i całą rodzinę bibliotek stanu. Jeśli trzymasz stan w Reduxie lub Zustandzie, na razie nic nie zmieniaj. Ale przy projektowaniu nowych modułów lepiej nie zakładać, że biblioteki stanu zostaną niezmienione w ciągu dwóch lat. Autorzy nie mówią też nic o migracji istniejących store'ów, a to dla zespołów z dużym kodem jest pytanie numer jeden.

**Link:** [[React] Add experimental createStore and use(store)](https://github.com/react/react/pull/38728)

## cache() działa teraz także na kliencie

**TLDR:** Andrew Clark zaimplementował deduplikację wywołań cache() po stronie klienta, za flagą w buildach eksperymentalnych. Wyniki są współdzielone tam, gdzie React i tak grupowałby aktualizacje.

**Summary:** Do tej pory cache() znali głównie użytkownicy Server Components. Nowa implementacja przenosi je do Fibera. Wywołania dzielą wynik w obrębie aktualizacji pilnych, transition, wywołań poza renderem i rootów tego samego renderera. Kontynuacje zachowują wyniki pracy, którą kontynuują, także po przerwaniu, fallbacku Suspense, ponowieniu, selektywnej hydracji czy odsłonięciu wyrenderowanego z wyprzedzeniem Activity.

Opis PR jest szczery co do ograniczeń. To jest deduplikacja, nie magazyn. Nie ma API do odświeżania, cacheSignal() zwraca null, rzucone błędy zostają w cache, a rzucone thenable wygasają po rozstrzygnięciu. Hooki, łącznie z use, w funkcji opakowanej cache() kończą się błędem, bo trafienie w cache pomija ciało funkcji.

**Key takeaways:**
- cache() deduplikuje, ale niczego nie trzyma na stałe i nie ma ręcznego unieważniania.
- Hooki wewnątrz funkcji w cache() rzucają błąd.
- Funkcja jest dostępna tylko w eksperymentalnych buildach OSS.

**Why do I care:** Wiele zespołów będzie próbowało użyć tego jako zamiennika React Query. Nie wolno. Brak odświeżania i brak unieważniania to wyraźna granica, a autor PR sam ją nazywa. Jako architekt widzę tu raczej fundament pod ładowanie danych w routerach i frameworkach niż narzędzie dla kodu aplikacji.

**Link:** [[Fiber] Implement `cache` on the client](https://github.com/react/react/pull/38698)

## Konfigurowalny throttle dla Suspense

**TLDR:** React dostał eksperymentalną opcję unstable_suspenseThrottle dla roota i serwera, a potem prop unstable_throttle dla pojedynczej granicy Suspense. Dotychczas 300 ms było zaszyte na sztywno.

**Summary:** Throttle to czas, jaki React czeka po pokazaniu lub ukryciu fallbacku, zanim odsłoni kolejną treść. Treść, która rozwiąże się w tym oknie, trafia do jednego odsłonięcia. Opcja pozwala zmienić to okno dla całego roota, zarówno w createRoot i hydrateRoot, jak i w API serwerowych Fizz. Zero wyłącza throttle, większe wartości grupują więcej treści w jedno odsłonięcie.

Opis zwraca uwagę na pułapki. Serwer i hydrateRoot muszą dostać tę samą wartość, inaczej throttle zmieni się po hydracji. Funkcja resume nie przyjmuje opcji i używa wartości z prerender. Heurystyka LCP w Fizz nadal próbuje odsłaniać treść do 2,3 sekundy, więc duża wartość poszerza okno, w którym granica czeka na to wyznaczone odsłonięcie. Kolejny PR dodaje prop per granica, który nadpisuje wartość z roota. Autorzy przyznają znane ograniczenia, na przykład możliwą kolejność odsłaniania elementów listy poza porządkiem na serwerze.

**Key takeaways:**
- Domyślne 300 ms nadal jest zalecane przez zespół Reacta.
- Wartość trzeba ustawić spójnie na serwerze i w hydrateRoot.
- Są znane ograniczenia przy SuspenseList i różnych terminach odsłonięć.

**Why do I care:** To długo oczekiwana prośba, bo od Reacta 19 throttle łapie więcej przypadków niż wcześniej. Zanim ktoś ustawi zero w całej aplikacji, niech zmierzy, ile malowań dochodzi i czy układ nie skacze. Sensowny pierwszy krok to wyjątek dla pojedynczej lazy route, a nie zmiana globalna.

**Link:** [[suspense] add an unstable_suspenseThrottle root option](https://github.com/react/react/pull/38688)

## Grudniowe poprawki bezpieczeństwa Next.js

**TLDR:** Next.js 16.5.2 i 15.5.31 naprawiają osiem luk, w tym pięć o wysokiej wadze. Zespół jednocześnie przestaje klasyfikować obejścia Proxy (middleware) jako podatności.

**Summary:** Lista obejmuje wyciek poświadczeń platformy przez łańcuch przekierowań z Server Action, ujawnienie kluczy szyfrowania Server Action przy nieostrożnej konfiguracji distDir, nieograniczoną alokację pamięci przy żądaniu HEAD do strumieniującego Route Handlera oraz dwa ataki DoS przez Image Optimization, jeden przez TIFF i jeden przez PNG o skrajnych proporcjach. Do tego dochodzi XSS przy prefetchu cross-origin linku w App Router, obejście autoryzacji w middleware przez zduplikowane parametry zapytania i zaufanie Turbopacka do skompromitowanych urzędów certyfikacji przy pobieraniu fontów.

Najciekawsza jest decyzja o klasyfikacji. Vercel oświadcza, że Proxy nie jest granicą autoryzacji i od teraz obejście Proxy to zwykły błąd, a nie luka. Dwie z zapowiedzianych wcześniej poprawek przeklasyfikowano na błędy i nie ma ich w wydaniu. Zalecenie brzmi, żeby sprawdzać uprawnienia blisko danych, w Server Components, Server Actions, Route Handlers lub warstwie dostępu do danych.

**Key takeaways:**
- Trzeba zaktualizować do 16.5.2 lub 15.5.31.
- Autoryzacja w middleware nie jest już chroniona przez politykę bezpieczeństwa projektu.
- Część luk wymaga konkretnej konfiguracji, ale DoS przez obrazy dotyka każdego, kto przyjmuje treści użytkowników.

**Why do I care:** Jeśli twoja aplikacja ma jedyną kontrolę dostępu w middleware, to jest sygnał do przeglądu, niezależnie od łatek. Zmiana klasyfikacji jest uczciwa w sensie architektonicznym, ale zrzuca ciężar na zespoły, które przez lata kopiowały wzorce z dokumentacji. Z perspektywy biznesu to kwestia ryzyka i compliance, więc warto mieć to w backlogu security, a nie tylko w zadaniach deweloperów.

**Link:** [December 2026 Security Release](https://nextjs.org/blog/december-2026-security-release)

## Jak Next.js pilnuje, żeby kolejne wydania niczego nie psuły

**TLDR:** Vercel opisuje swój system dziennych benchmarków kanarkowych, blokowanie wydań przy regresjach i nowe evale z agentami kodującymi. Przy ostrzejszej mierze pass@1 wyniki modeli spadły do 8-42 procent.

**Summary:** Wpis zaczyna się od tezy, że przy tempie wydań i rosnącej liczbie zgłoszeń bezpieczeństwa framework wygrywa zaufaniem do aktualizacji. W ciągu sześciu miesięcy przed 16.5 liczba zmergowanych PR wzrosła o 38 procent, a około 78 procent potwierdzonych regresji nadal znajdowali ludzie po wydaniu. Dlatego powstał Release Safety Net. Codziennie uruchamia 48 aplikacji testowych, razem około 18 milionów linii kodu, w izolowanych Sandboxach. Agent maintainer wykrywa PR odpowiedzialny za regresję i pinguje właściwe osoby na Slacku. Zespół mierzy szum, uruchamiając poprzednią wersję dwa razy, i dodaje cotygodniowe porównanie stabilnej z prerelease, żeby wyłapać stopniowy dryf.

Druga część dotyczy agentów. Stare evale z AGENTS.md były nasycone, więc zespół zbudował prywatne zadania pełnych aplikacji ze sprawdzaniem w Playwright. Frontier modele dostają tam od 8 do 42 procent, a mniejsze 0 do 4. Pass rate na siedmiu modelach wzrósł z 12 do 17 procent między 16.4.6 a 16.5.1. Liczby są jednak z własnych testów Vercela i pokazują głównie to, że zadania są trudne.

**Key takeaways:**
- Regresje są teraz blokowane przed stabilnym wydaniem przez automatyczny bisect.
- Agent Feedback zebrał ponad 6100 raportów i 89 poprawek od wersji 16.4.
- Publiczne wyniki evali są pod adresem nextjs.org/evals.

**Why do I care:** To jest tekst częściowo marketingowy, i autor niewiele mówi o tym, jak często te benchmarki fałszywie alarmują. Mimo to wartościowy dla każdego, kto utrzymuje bibliotekę. Pomysł z uruchamianiem poprzedniej wersji dwukrotnie, żeby zmierzyć szum, można ukraść od razu do własnego CI. Brakuje mi jednak odpowiedzi na pytanie, ile z tych ulepszeń wynika z poprawek w frameworku, a ile z tego, że Vercel zna własne fixture'y.

**Link:** [How Next.js makes your apps safer, faster, and better with every release](https://nextjs.org/blog/how-nextjs-makes-your-apps-safer-faster-and-better-with-every-release)

## Dlaczego "use cache" nie działa na Vercelu

**TLDR:** Inżynierowie Sentry zauważyli, że zwykłe "use cache" nie zapisuje wyników liczonych w trakcie żądania na Vercelu. Rozwiązaniem jest "use cache: remote".

**Summary:** Przykład to strona produktu z dwiema funkcjami w cache. Pierwsza zależy tylko od identyfikatora, więc Next.js może ją policzyć przed żądaniem i wysłać w powłoce strony. Druga zależy od waluty z cookie, więc wykonuje się w trakcie żądania. Nagłówek x-vercel-cache: HIT oznacza tylko, że CDN zwrócił powłokę, i nic nie mówi o drugiej funkcji, która dalej odpytuje bazę. W ich wdrożeniu domyślny handler nie przechowywał wpisów w pamięci, a dokumentacja zresztą ostrzega, że hostingi mogą go podmieniać.

"use cache: remote" zapisuje wpisy w Runtime Cache Vercela, regionalnym magazynie współdzielonym przez instancje. Płaci się za to odczytem przez sieć, około 10 ms w ich teście, plus rachunkiem za odczyty i zapisy. Autorzy radzą pominąć cache, gdy funkcja jest szybsza niż około 50 ms albo klucz rzadko się powtarza. Diagnostyka to log w funkcji albo spany cache.get i cache.put w @sentry/nextjs 11.9.0 i nowszych.

**Key takeaways:**
- Trafienie w CDN dla strony nie dowodzi, że dane z cache funkcji zostały użyte.
- Na Vercelu wyniki liczone w żądaniu wymagają "use cache: remote".
- Cookies i nagłówki czyta się poza funkcją w cache i przekazuje jako argumenty.

**Why do I care:** To klasyczna pułapka "u mnie działa" i dobry argument za mierzeniem zamiast zakładania. Tekst jest przy okazji reklamą Sentry, ale logika diagnostyki bez Sentry też się sprawdzi. Trzeba pamiętać, że wynik dotyczy Next.js 16.4 na konkretnej platformie, więc zespoły na własnym hostingu mają inne zachowanie i powinny sprawdzić swój handler.

**Link:** [Next.js 'use cache' not caching on Vercel? Here's why](https://blog.sentry.io/nextjs-use-cache/)

## Co startTransition naprawia w INP, a czego nie

**TLDR:** Pomiary na prostej stronie pokazują, że startTransition obniżył INP z 784 ms do 24 ms przy ciężkim renderowaniu, ale przy dużym DOM tylko z 520 do 408 ms.

**Summary:** Autor zbudował filtrowaną listę w Reakcie 19.3.1 i mierzył ją przez DevTools Protocol z czterokrotnym spowolnieniem CPU. W wersji, gdzie renderowanie wierszy pochłania procesor, transition przeniosło pracę do plasterków po 5 ms i usunęło długie klatki. React wyrzucał połowicznie wykonane rendery przy kolejnych klawiszach, więc profiler pokazywał 55 ms zamiast 1649 ms, co mylnie wyglądało na trzydziestokrotne przyspieszenie.

Przy liście z 54 tysiącami elementów DOM transition prawie nie pomogło. Render dało się przerwać, ale commit już nie, a następne naciśnięcie klawisza płaciło za sprzątanie po poprzednim, bo React przed nową aktualizacją czyści efekty pasywne, w tym odpina usunięte fibery. Ograniczenie do 200 zamontowanych wierszy zbiło INP do 64 ms bez żadnego transition. Autor sam podkreśla ograniczenia, czyli jedna syntetyczna strona, jedna przeglądarka i jeden laptop.

**Key takeaways:**
- Przed użyciem transition trzeba sprawdzić, czy czas leży w przetwarzaniu, czy w layoucie i commicie.
- Przy dużym DOM skuteczniejsze jest wirtualizowanie lub paginacja.
- Profiler Reacta nie liczy porzuconych renderów.

**Why do I care:** Rada "owiń w startTransition" krąży po zespołach jak talizman, zwykle bez liczb. Ten tekst daje konkretną metodę i pokazuje, że bez rozróżnienia kosztu renderu od kosztu DOM tylko zgadujesz. Brakuje testów na prawdziwych urządzeniach, więc traktowałbym liczby bezwzględne ostrożnie.

**Link:** [What startTransition can and can't do for INP](https://calendar.perfplanet.com/2026/what-starttransition-can-and-cant-do-for-inp/)

## Budowanie przyszłości Reacta wewnątrz aplikacji w Ember

**TLDR:** Zespół Fin opisuje migrację około 2 milionów linii kodu z Embera na Reacta, bez przepisywania wszystkiego naraz. W ostatnim tygodniu listopada zmergowano tam 1337 PR-ów do Reacta i 303 do Embera.

**Summary:** Zespół zaczął od zdefiniowania stanu docelowego, czyli dobrze zbudowanej aplikacji w Reakcie, i dopiero potem planował migrację. Wybrali React Router, TanStack Query, Lingui, Tailwind, React Hook Form, Vite i Vitest, a decyzje spisali w jednostronicowych rekordach. Nie dodali biblioteki stanu klienta, bo TanStack Query zjadł większość potrzeb. Z trzech podejść wybrali zmodyfikowane inside-out, czyli całe strony Reacta osadzone w aplikacji Ember, każda jako osobna trasa.

Pierwsza próba z iframe się nie sprawdziła, bo modale i popovery nie wychodziły poza ramkę, a wycieczki produktowe nie widziały wnętrza. Przeszli na wyspę zamontowaną w Shadow DOM z własnym routerem, żeby odciąć stare style Embera. Komunikacja idzie przez małą szynę zdarzeń, a każde dodane zdarzenie wymaga zgody zespołu, bo jest długiem do spłacenia. Gdy w grę weszli agenci, okazało się, że jasno opisane decyzje i wąski most dobrze nadają się do mechanicznej pracy, a około 360 inżynierów oddało kod Reacta, choć większość nie znała go wcześniej. Agent zatwierdzający PR-y przepuszcza 74 procent zmian automatycznie.

**Key takeaways:**
- Stan docelowy zdefiniowano przed migracją i pod niego powstały reguły dla agentów.
- Osadzanie przez Shadow DOM i własny router okazało się lepsze niż iframe.
- Most między aplikacjami ma być mały i każda zmiana na nim podlega przeglądowi.

**Why do I care:** Przy migracjach najczęściej brakuje właśnie stanu docelowego, więc ten tekst jest cenny jako wzorzec. Z drugiej strony 74 procent automatycznych zatwierdzeń to liczba, która mnie trochę niepokoi, a autorzy nic nie piszą o tym, jak mierzą jakość po zatwierdzeniu. To historia firmy, która ma wyspecjalizowany zespół platformowy, więc mniejsze organizacje nie powtórzą jej jeden do jednego.

**Link:** [Building the React future we want inside our Ember app](https://fin.ai/blog/building-the-react-future-inside-the-ember-app)

## TanStack Hotkeys 1.0

**TLDR:** TanStack Hotkeys wyszło w wersji 1.0 ze stabilnym API. Biblioteka ma typowane skróty, obsługę układów klawiatury, sekwencji, zakresów i nagrywania skrótów.

**Summary:** Tanner Linsley opisuje, że prosty opakowany keydown okazał się dużo trudniejszy, niż zakładał. Samo event.key psuje działanie na układach nielacińskich, a samo event.code psuje Dvoraka i AZERTY. Do tego dochodzą klawisze martwe, AltGr, Option na macOS, komponowanie tekstu w IME, brakujące zdarzenia keyup i dialogi, które powinny dostać Escape przed globalnym skrótem.

Biblioteka dopasowuje najpierw znak, a pozycję klawisza tylko wtedy, gdy znak nie może nazwać skrótu. Ma domyślną opcję ignorowania pól tekstowych, zakresy niezależne od celu DOM, sekwencje jako tablice akordów i helpery dla ARIA. Waży około 11,2 kB po gzip. Testy obejmują 132 rzeczywiste tablice układów i 159 sprawdzeń w trzech silnikach. Ważne zastrzeżenie, bo oba zestawy porównawcze autorzy napisali sami, więc wyniki z innymi bibliotekami trzeba traktować jak deklarację producenta.

**Key takeaways:**
- Ręczne nasłuchiwanie keydown zwykle pomija większość opisanych przypadków brzegowych.
- Rozmiar to około 11,2 kB gzip, więc przy jednym skrócie lepsze będzie tinykeys.
- Są adaptery dla Reacta, Preacta, Vue, Solida, Svelte, Angulara i innych.

**Why do I care:** Skróty klawiszowe wydają się trywialne dopóki nie wyślesz aplikacji do Japonii lub Niemiec. Dla produktów z paletą komend i ustawieniami skrótów ta biblioteka oszczędza tygodnie pracy. Dla prostych stron to przerost, więc nie dodawałbym jej z automatu.

**Link:** [Announcing TanStack Hotkeys 1.0](https://tanstack.com/blog/announcing-tanstack-hotkeys-v1)

## React Native deprecjonuje komponenty Touchable

**TLDR:** TouchableOpacity, TouchableHighlight, TouchableNativeFeedback i TouchableWithoutFeedback dostały oznaczenie @deprecated. Zalecanym zamiennikiem jest Pressable.

**Summary:** Zmiana jest na razie tylko w JSDoc, bez ostrzeżeń w czasie działania, żeby aplikacje nie utonęły w komunikatach z bibliotek trzecich. Plan to usunięcie komponentów z dokumentacji i definicji TypeScript, przy czym kod zostanie w rdzeniu jeszcze przez jakiś czas. Podobnie wcześniej potraktowano Clipboard.

Dokumentacja Pressable dostała przykłady zastąpienia każdego komponentu. Dla opacity ustawia się wartość zależną od stanu pressed, dla underlay zmienia się kolor tła, dla Androida używa się android_ripple. Autor PR sugeruje też codemod, bo niektóre aplikacje mają setki użyć. Warto zauważyć, że Pressable w ScrollView czeka 130 ms przed onPressIn, co można zmienić przez unstable_pressDelay.

**Key takeaways:**
- Deprecacja jest na razie tylko adnotacją, bez warningów w runtime.
- Dokumentacja Pressable zawiera gotowe zamienniki dla każdego Touchable.
- Przydałby się codemod, ale jeszcze go nie ma.

**Why do I care:** Przy dużym kodzie to dobre zadanie dla agenta lub codemoda, ale zrobione w jednym PR-ze będzie ciężkie do przeglądu. Zanim dokumentacja usunie Touchable, biblioteki trzecie będą je dalej importować, więc nie licz na szybkie wyczyszczenie zależności. Subtelne różnice w zachowaniu feedbacku dotykowego warto sprawdzić ręcznie.

**Link:** [Deprecate Touchable components](https://github.com/react/react-native/pull/60424)

## react-native-executorch 1.0

**TLDR:** Software Mansion wydał wersję 1.0 biblioteki do uruchamiania modeli ML na urządzeniu. Nowa architektura składa potoki z modułowych klocków w TypeScript, a stare API v0.9 jest usunięte.

**Summary:** Wersja przechodzi na ExecuTorch 1.6 i dodaje modele LFM 3, generowanie ograniczone schematem JSON, tłumaczenie z Opus-MT i EuroLLM, rozpoznawanie mowy Qwen3-ASR oraz segmentację pierwszego planu U2NetP. Usunięto wejście react-native-executorch/legacy i WebRTC. Modele eksportowane pod ExecuTorch 1.4 trzeba wyeksportować ponownie.

Najciekawsza jest zmiana wewnętrzna. Zamiast nieprzezroczystych modułów C++ warstwa natywna daje tylko szybkie operatory, a orkiestracja jest zwykłym TypeScriptem, który można przeczytać w IDE i zmienić. Zasoby natywne mają jawne dispose i createResourceScope. Wszystkie funkcje JSI są oznaczone jako worklety, więc można je odpalać na wątkach w tle lub w procesorze klatek kamery. Binaria backendów, takich jak Core ML, MLX i Vulkan, pobierają się przy instalacji, a nie są w pakiecie na stałe. Aplikacje na starym API mogą użyć v0.11.1 jako kroku pośredniego.

**Key takeaways:**
- API v0.9 zniknęło, więc migracja jest obowiązkowa.
- Potoki są w TypeScript, co pozwala podmieniać kroki bez dotykania C++.
- Biblioteka wymaga react-native-worklets i react-native-blob-util.

**Why do I care:** Lokalne ML na mobile zaczyna wyglądać dojrzale, ale pytanie o rozmiar aplikacji i baterię zostaje bez odpowiedzi w tych notatkach. Dla zespołu, który myśli o funkcjach prywatności bez wysyłania danych do chmury, to jest dobry moment na prototyp. Dla kogoś, kto jest na v0.9, to realny koszt migracji, który trzeba wcisnąć w planowanie.

**Link:** [react-native-executorch 1.0.0](https://swmansion.com/changelog/react-native-executorch-1-0-0/)

## React Native Web 0.22 w React Foundation

**TLDR:** Pierwsze wydanie react-native-web pod opieką React Foundation to duża zmiana. Kod jest przepisany na TypeScript, pakiet jest tylko ESM i wymaga Reacta 19.

**Summary:** Repozytorium przeniosło się do react/react-native-web, a dokumentacja na reactnativeweb.dev. Wsparcie przeglądarek zawęża się do Chrome i Edge 96, Firefoxa 94 oraz Safari 15.1. Usunięto Touchable, CheckBox, Picker, ProgressBar, InteractionManager i inne komponenty, które React Native porzucił wcześniej. Dodano PlatformColor, useAnimatedValue, useAppState i StyleSheet.firstThatWorks.

Jest długa lista zmian zachowania, między innymi onLayout nie wysyła już left i top, TextInput przepuszcza keydown w górę drzewa, a przy hydracji useColorScheme zwraca "light". Autorzy podają pomiary, według których zimny mount 500 wierszy spadł ze 145,9 do 122,8 ms, a pakiet Benchmark app zmniejszył się o 14 procent po gzip. Repozytorium przeszło też na pnpm, Vitest, Oxlint, Oxfmt i tsdown.

**Key takeaways:**
- Trzeba mieć React 19 i skonfigurować Jest do transformacji pakietu ESM.
- Deep importy poza mapą exports przestały działać.
- Typy są w pakiecie, więc trzeba usunąć @types/react-native-web.

**Why do I care:** Dla zespołów współdzielących kod między webem a mobile to wydanie jest konieczne, ale pracochłonne, szczególnie przez zmiany w onLayout i hydracji. Pozytywna wiadomość jest taka, że projekt ma teraz formalnego opiekuna i nie jest w rękach jednej osoby. Pomiary wydajności pochodzą z własnej aplikacji benchmarkowej, więc w prawdziwym produkcie wynik będzie inny.

**Link:** [Release 0.22.0 · react/react-native-web](https://github.com/react/react-native-web/releases/tag/0.22.0)

## Proxy Maven dla binariów React Native

**TLDR:** React Foundation uruchomiło repo.reactnative.dev, które odciąża Maven Central przy pobieraniu prekompilowanych binariów. Proxy obsługuje ponad 12 milionów żądań tygodniowo i serwuje ponad 240 TB danych.

**Summary:** Pobrania pakietu react-native na npm wzrosły z 0,63 miliona dziennie w listopadzie 2025 do 3,05 miliona w listopadzie 2026. Zespół przypisuje to głównie agentom kodującym, bo każdy z nich instaluje zależności w świeżej piaskownicy lub runnerze CI. Prekompilowane binaria skracają buildy, ale pakiet debug Androida dla React Native 0.86.3 waży około 279 MB, a wersja release na ARM64 około 7 MB. Przy tym tempie koszt dla Maven Central był za duży.

Maven Central przekierowuje teraz żądania o te binaria do nowego repozytorium, więc po stronie użytkownika nic się nie zmienia. W tekście brakuje informacji o kosztach i o tym, co się stanie, gdy proxy będzie niedostępne, a to dla CI jest istotne.

**Key takeaways:**
- Przekierowanie działa automatycznie, bez zmian w buildach.
- Duży ruch pochodzi z agentów i CI, które pobierają zależności od zera.
- Debug i release różnią się rozmiarem o dwa rzędy wielkości.

**Why do I care:** Jeśli twoje CI pobiera React Native przy każdym uruchomieniu, to właśnie jest powód, dla którego warto włączyć cache zależności. To także przykład kosztów ubocznych agentów, o których mało kto mówi, a infrastruktura open source płaci za nie z cudzej kieszeni. Dla firm to też kolejny punkt zależności od zewnętrznego hosta, który warto uwzględnić w planie awaryjnym.

**Link:** [Scaling React Native Binary Downloads with a Maven Proxy](https://reactnative.dev/blog/2026/12/10/scaling-react-native-binary-downloads)

## Ibex, maszyna wirtualna TypeScript od Expo

**TLDR:** Expo opublikowało Ibex, VM dla TypeScript bez JIT, w której Rust i TypeScript współdzielą dane. Ma być silnikiem dla frameworka Exact.

**Summary:** Pomysł to drabina kompilacji. Najniżej jest interpreter z bajtkodem .ibc, potem kompilacja AOT całego kodu lub gorących ścieżek, następnie ścisły podzbiór TypeScript .ibx.ts kompilowany do natywnego kodu bez VM i GC, a na końcu Rust. Autorzy twierdzą, że ten podzbiór mieści się średnio w 10 do 20 procentach wyniku idiomatycznego C i Rusta. Mają też model uprawnień per pakiet i tryb dla agentów z deterministycznym odtwarzaniem, punktami kontrolnymi sterty i limitem paliwa zamiast timeoutów.

Uruchamianie aplikacji Node jest eksperymentalne i wymaga jawnych zgód na pliki, sieć i importy. README zaznacza, że kontrola uprawnień nie izoluje kodu natywnego i nie ogranicza CPU ani pamięci. Wyniki benchmarków są własne i dotyczą Linuksa x86-64.

**Key takeaways:**
- Domyślna wersja nie ma JIT, a opcjonalny JIT działa tylko na Linuksie x86-64.
- Podzbiór .ibx.ts kompiluje się do natywnego kodu bez GC.
- Zgodność z Node jest eksperymentalna, a pakiety natywne wymagają zaufania.

**Why do I care:** Dla większości zespołów frontendowych to jeszcze ciekawostka, ale kierunek jest wyraźny, czyli TypeScript na gorącej ścieżce razem z Rustem. Zanim ktoś pomyśli o użyciu w produkcie, trzeba poczekać, aż Exact pokaże realne aplikacje. Pytanie bez odpowiedzi to dojrzałość debugowania, bo wszystkie obietnice w README dotyczą szybkości, a nie narzędzi dla człowieka.

**Link:** [GitHub - expo/ibex](https://github.com/expo/ibex)

## Safari 27.3 i Firefox 162 dowożą Temporal i widok przejść między dokumentami

**TLDR:** Safari 27.3 dodaje Temporal, funkcje CSS @function, if(), attr() i corner-shape oraz popover="hint". Firefox 162 wprowadza przejścia widoku między dokumentami.

**Summary:** Safari 27.3 przynosi 87 nowych funkcji i 435 poprawek. Obsługa Temporal w JavaScript to jedna z największych zmian języka od lat, bo zastępuje Date. Z CSS pojawiają się funkcje użytkownika @function, warunki if(), attr() w nowych rolach, random-item() i corner-shape, a z HTML popover="hint", closedby i interactive-widget. Safari dostaje też pionowe karty, adaptacyjny tryb ciemny i akcje Siri.

Firefox 162 dodaje przejścia widoku między dokumentami przez at-regułę @view-transition, atrybuty headingoffset i headingreset, blocking="render", wiele import map na jednej stronie i strumieniowanie ciała żądań. Poza tym przez wiadomość od autorów newslettera wiadomo, że oba wydania razem odblokowują Temporal, using i importy tekstu we wszystkich głównych przeglądarkach.

**Key takeaways:**
- Temporal jest teraz w Safari, więc można planować porzucenie bibliotek do dat.
- Przejścia widoku między dokumentami działają w Firefoxie 162.
- Wiele funkcji CSS jest w Safari, a w Firefoksie tylko pod flagami.

**Why do I care:** Dla frontendu najważniejsze jest to, że ostatni argument przeciwko Temporal bez polyfilla powoli znika, ale to nie znaczy, że można od razu wyrzucić date-fns. Trzeba sprawdzić minimalne wersje przeglądarek, które wasi użytkownicy faktycznie mają. Reszta, jak funkcje CSS, to raczej gra na później i warto je dodawać stopniowo.

**Link:** [WebKit Features for Safari 27.3](https://webkit.org/blog/18661/webkit-features-for-safari-27-3/)
