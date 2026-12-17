---
title: "Platforma zjada biblioteki, a AI nadal pisze frontend jak w 2019 roku"
excerpt: "Przegląd tego, co CSS i HTML potrafią dziś bez JavaScriptu, co szykuje Interop 2026 i dlaczego agenci AI wciąż nie nadążają za platformą."
publishedAt: "2026-12-16"
slug: "platforma-zjada-biblioteki-ai-pisze-frontend-jak-w-2019"
hashtags: "#frontendfocus #css #html #webdev #ai #accessibility #performance #popover-api #view-transitions #generated #pl"
source_pattern: "Frontend Focus"
---

## Wielka ekspansja CSS, czyli ile JavaScriptu można dziś wyrzucić

**TLDR:** Autor przechodzi przez natywne funkcje CSS i HTML, które zastępują popularne biblioteki JavaScript. Według jego wyliczeń 16 bibliotek waży razem około 322 kB po kompresji, a natywne odpowiedniki nie kosztują nic.

**Summary:** Zacznijmy od obrazka, który każdy zna. Zaglądasz do node_modules przeciętnej aplikacji i znajdujesz tam Floating UI do tooltipa, Radix do okna modalnego, GSAP do animacji przy przewijaniu i React Select, bo natywny select nie dawał się ostylować. Artykuł zbiera te przypadki w jednym miejscu i pokazuje, czym je zastąpić.

Pozycjonowanie tooltipów przejmuje CSS Anchor Positioning, razem z automatycznym przerzucaniem elementu, gdy brakuje miejsca. Za pokazywanie i chowanie paneli odpowiada atrybut popover, który daje zamykanie po kliknięciu obok, obsługę Escape i warstwę top layer bez walki o z-index. Prawdziwe modale to element dialog z metodą showModal, która sama pilnuje fokusu i blokuje tło. Animacje zależne od przewijania obsługuje animation-timeline, a przejścia między widokami View Transitions. Do tego dochodzą field-sizing dla rosnących textarea, zapytania o stan przewijania i przyszły układ Grid Lanes zamiast Masonry.

Autor uczciwie wskazuje też, czego CSS nie ruszy. Drag and drop zostaje w JavaScripcie, bo natywne API jest kiepskie na dotyku, a prawdziwe nakładkowe paski przewijania na Windowsie nadal nie mają specyfikacji. Focusgroup i część funkcji z select to jeszcze propozycje albo eksperymenty.

Słabszy punkt tekstu to liczby. Suma 322 kB bierze pod uwagę wszystkie biblioteki naraz, a żaden projekt nie używa ich wszystkich. Realistyczne scenariusze autora, od 44 do 146 kB, są dużo bardziej wiarygodne. Pominięto też koszt migracji i testów na przeglądarkach, które jeszcze nie dowiozły danej funkcji.

**Key takeaways:**
- Popover, dialog i Anchor Positioning pokrywają większość tego, po co sięgano do Radix czy Headless UI.
- Scroll-driven animations i View Transitions zdejmują pracę z głównego wątku.
- Drag and drop oraz nakładkowe scrollbary zostają w JavaScripcie.
- Część funkcji działa tylko w Chrome, więc potrzebny jest progresywny fallback.

**Why do I care:** Jako architekt traktuję to jak listę kontrolną przed każdym nowym dodaniem zależności do design systemu. Zanim wciągniesz bibliotekę do tooltipów czy modali, sprawdź, czy platforma już to robi. Ale nie wierz ślepo w oszczędności kilobajtów, bo prawdziwy zysk to mniej kodu do utrzymania i mniej konfliktów wersji.

**Link:** [The Great CSS Expansion](https://blog.gitbutler.com/the-great-css-expansion)

## Dlaczego tak mało programistów "używa platformy"

**TLDR:** Nolan Lawson odwraca zwykłe hasło "use the platform" i sprawdza, skąd bierze się opór. Wniosek jest taki, że często winna jest historia, przyzwyczajenie, a czasem zwykła frajda z budowania własnych rzeczy.

**Summary:** Autor przez lata sam namawiał do korzystania z platformy, więc tym razem broni drugiej strony. Przeglądarki długo goniły ekosystem, jQuery i polyfille były rozsądnym wyborem, a dokumentacja platformy była rozproszona po blogach i StackOverflow, podczas gdy paczki z npm miały ładne README. Do tego dochodzi odruch, żeby najpierw szukać komponentu na npm, bo nikt tam nie napisze "użyj position sticky".

Ciekawsza jest część o motywacji. Dla wielu osób zbudowanie własnego modala to świetna zabawa, bo uczy fokusu, dostępności i animacji, a efekt IKEA sprawia, że własny kod jest mu miły. Lawson przyznaje, że sam wyrósł na takich projektach, bo pracując nad PouchDB, nauczył się IndexedDB na tyle, że zaczął poprawiać specyfikację. Dodaje też historię z ClickHouse, gdzie on i kolega zbudowali własne kompresowanie danych, choć baza robiła to lepiej sama.

Na końcu pojawia się AI. Optymistyczny scenariusz mówi, że model zna całą platformę i wybierze natywne API. Pesymistyczny, że agenci kopiują kod, dokładają kolejne warstwy i nikt tego nie testuje. Autor widział oba.

Czego tu brakuje? Kosztu ryzyka. Zespół często omija natywne API nie z lenistwa, tylko dlatego, że wsparcie w Safari bywa niepewne, a własny kod przynajmniej da się naprawić samemu.

**Key takeaways:**
- Opór wobec platformy ma korzenie historyczne, dokumentacyjne i psychologiczne.
- Budowanie własnych rozwiązań uczy, ale rzadko należy je wdrażać do produkcji.
- AI może wzmocnić dobre nawyki albo pomnożyć niepotrzebny kod.

**Why do I care:** W code review warto częściej zadawać pytanie, czy to nie jest już w przeglądarce. Jako konsultant widzę, że zespoły często bronią własnych komponentów, bo je napisały, a nie dlatego, że są lepsze. Zasady w stylu "najpierw platforma, potem biblioteka" powinny trafić do ustaleń zespołu.

**Link:** [Why don't more developers "use the platform"?](https://nolanlawson.com/2026/10/03/why-dont-more-developers-use-the-platform/)

## Interop 2026, czyli nad czym pracują wszystkie przeglądarki

**TLDR:** WebKit ogłasza Interop 2026 z dwudziestoma obszarami, z których piętnaście jest nowych. Obejmują Anchor Positioning, zaawansowane attr(), contrast-color(), Navigation API i wiele innych.

**Summary:** Interop to wspólny projekt Apple, Google, Microsoftu, Mozilli i Igalii, w którym każdy obszar jest mierzony testami Web Platform Tests. Ten rok to dwadzieścia obszarów, w tym pięć przeniesionych z poprzedniej edycji. Safari wyprzedziło resztę przy contrast-color(), pseudoklasach multimediów, funkcji shape() i zakresowych rejestrach elementów niestandardowych.

Dla pracy frontendowej najciekawsze są cztery rzeczy. Zaawansowane attr() pozwala wziąć wartość atrybutu HTML i użyć jej jako koloru, długości czy kąta w dowolnej własności. Contrast-color() sam wybiera czerń lub biel, żeby tekst był czytelny na danym tle. Dialog i popover dostają closedby, popover hint dla tooltipów oraz pseudoklasę open. Scoped custom element registries rozwiązują konflikty, gdy dwie biblioteki rejestrują ten sam tag, co znają zwłaszcza zespoły od mikrofrontendów.

Ważne jest też to, co to ogłoszenie mówi o procesie. Funkcje, które trafiają do Interop, zwykle w ciągu roku dochodzą do wsparcia we wszystkich przeglądarkach. To ogłoszenie pisze jednak zespół Safari, więc lista funkcji, w których Safari jest pierwsze, jest wyeksponowana. Czytaj to z tą świadomością.

**Key takeaways:**
- Interop 2026 ma dwadzieścia obszarów, z czego piętnaście nowych.
- Zaawansowane attr(), contrast-color() i dialog z popoverem upraszczają design systemy.
- Navigation API i view transitions dostają kolejne ulepszenia, w tym przejścia między dokumentami.
- Wśród obszarów badawczych są JPEG XL, dostępność i WebVTT.

**Why do I care:** Ta lista pokazuje, które funkcje CSS można planować w roadmapie z rozsądnym ryzykiem. Jeśli budujesz design system, zwróć uwagę na contrast-color() i style queries. Dla mikrofrontendów realna zmiana to scoped registries.

**Link:** [Announcing Interop 2026](https://webkit.org/blog/17818/announcing-interop-2026/)

## Przyszłość CSS według Josha Comeau

**TLDR:** Josh Comeau opisuje dziesięć funkcji CSS, na które zagłosował do Interop 2027. Wśród nich są funkcje CSS, corner-shape, border-shape, reading-flow i dekoracje przerw w gridzie.

**Summary:** Autor zaczyna od tego, że Interop działa. Subgrid czekał latami w samym Firefoksie, a po wpisaniu do Interop 2023 w rok trafił do wszystkich przeglądarek. Teraz Mozilla zbiera głosy na przyszłoroczną listę i Comeau pokazuje swoje typy.

Pierwsza propozycja to własne funkcje CSS definiowane przez at-function, które zwracają wartość, na przykład gradient albo transformację z współrzędnych biegunowych. Corner-shape pozwala ściąć narożniki zamiast zaokrąglać je, a w odróżnieniu od clip-path obramowanie i cień podążają za nowym kształtem. Border-shape idzie dalej i pozwala narysować dowolny obrys. Dalej jest reading-flow, który dopasowuje kolejność tabulatora do układu wizualnego, co przy responsywnych gridach naprawia realny problem dostępności. Do tego anchored container queries, interpolate-size do animowania wysokości od zera do auto, dekoracje przerw w gridzie i zapytania o stan przewijania.

Najciekawszy jest ostatni akapit. Comeau pisze, że mimo delegowania pracy modelom wiedza o nowych funkcjach CSS jest ważniejsza niż kiedykolwiek, bo dane treningowe są stare i agent sam nie sięgnie po nowości. To spójne z tezą, że ktoś musi agentom o nich powiedzieć.

**Key takeaways:**
- Interop szybko doprowadza funkcje do wsparcia we wszystkich przeglądarkach.
- Corner-shape i interpolate-size można już stosować jako progresywne ulepszenie.
- Reading-flow rozwiązuje rozjazd między kolejnością DOM a układem wizualnym.
- Wiedza o nowym CSS jest potrzebna, żeby prowadzić agentów AI.

**Why do I care:** To dobra ściągawka, co za rok przestanie wymagać obejść. Reading-flow warto znać już teraz, jeśli masz układy zmieniające kolejność na mobile. A głosowanie na Interop to rzadka okazja, żeby realnie wpłynąć na platformę.

**Link:** [The Future of CSS](https://www.joshwcomeau.com/css/interop-2027/)

## Złota zasada dostosowywanego selecta

**TLDR:** Safari 27 dostanie dostosowywany element select. WebKit podaje jedną zasadę, której warto się trzymać. Każda opcja musi mieć tekst albo dostępny odpowiednik.

**Summary:** Dzięki appearance base-select można w pełni stylować select, dodawać ikony, próbki kolorów i własny układ opcji, bez bibliotek i stosu elementów div. Wbudowana kontrolka zachowuje nawigację klawiaturą i semantykę dostępności.

Zasada brzmi tak. Nie zastępuj tekstu ikoną. Gdy opcja ma tylko obrazek, użytkownik nie rozpozna jej od razu, czytnik ekranu może nic nie przeczytać, a w przeglądarce bez wsparcia dostaniesz listę pustych pozycji. Tekst można ukryć wizualnie, ale ma zostać w drzewie dostępności. Obrazki dekoracyjne dostają pusty alt, a całość najlepiej opakować w warunek supports dla base-select.

Przykład z galerią fotografa jest dobry, bo pokazuje to na najprostszym przypadku. Ikona kolibra bez podpisu to zgadywanka.

**Key takeaways:**
- Dostosowywany select trafia do Safari 27.
- Tekst opcji ma zostać, nawet gdy jest ukryty wizualnie.
- Ulepszenia wizualne owijaj w supports, a bazą niech będzie zwykły tekst.

**Why do I care:** To dobra wiadomość dla design systemów, bo wreszcie można wyrzucić własne selecty. Ale dodaj to do checklisty przeglądu kodu, bo designerzy pokochają ikony bez podpisów, a ktoś potem zgłosi problem z dostępnością.

**Link:** [The golden rule of Customizable Select](https://webkit.org/blog/18117/the-golden-rule-of-customizable-select/)

## JPEG XL kontra AVIF w zastosowaniach webowych

**TLDR:** Jake Archibald porównał oba formaty, gdy JPEG XL trafił do wszystkich głównych przeglądarek. W większości przypadków AVIF daje mniejsze pliki.

**Summary:** Dla zdjęć stratnych AVIF zwykle wygrywa. Przy domyślnych ustawieniach najlepszy JPEG XL jest o 15 do 25 procent większy, przy maksymalnym wysiłku różnica spada do 6 do 20 procent. Są wyjątki, więc dla ważnego obrazu warto spróbować obu.

Przy zrzutach ekranu i ilustracjach różnica rośnie. Odpowiednik w JPEG XL jest większy o 30 do 90 procent. Dla obrazów z przezroczystością AVIF też jest wyraźnie lepszy, a nowy koder jixel zawsze koduje przezroczystość bezstratnie, więc pliki są dwa do trzech razy większe. Archibald zauważa również, że jixel potrafi oszukiwać metrykę i dawać gorszy wizualnie wynik. AVIF jest też zwykle szybszy w kodowaniu, jeśli porównać z rozmiarem pliku.

Warto pamiętać, że to autor, który od lat promuje AVIF, a metryki jakości obrazu nie są ostatecznym sądem. Ale dane i przykłady są pokazane, więc można je sprawdzić.

**Key takeaways:**
- Dla zdjęć, zrzutów, ilustracji i przezroczystości AVIF zwykle daje mniejsze pliki.
- Wybór kodera JPEG XL ma duże znaczenie.
- Dla pojedynczych ważnych obrazów warto porównać oba formaty.

**Why do I care:** Nie przepisuj pipeline'u obrazów pod JPEG XL tylko dlatego, że jest nowy. Jeśli masz AVIF, zostań przy nim. Bardziej opłaca się zadbać o responsywne rozmiary i lazy loading.

**Link:** [JPEG XL vs AVIF for web use-cases](https://jakearchibald.com/2026/jpeg-xl-vs-avif/)

## Asteroida uderzająca we frontend

**TLDR:** Nolan Lawson zastanawia się, co AI robi z edukacją frontendową i samą dziedziną. Jego wnioski są ponure, ale kończy trzema kierunkami, w których wiedza nadal ma wartość.

**Summary:** Zaczyna od obserwacji, że wielu edukatorów, których ceni, wycofuje się albo przechodzi do tematów AI. Sam zapytał Claude'a o analizę śladu Chrome z kosztowną kalkulacją stylów i dostał dobrą odpowiedź, taką, z którą wielu doświadczonych programistów miałoby kłopot.

Wymienia kilka trendów. Frontend jest mniej ryzykowny, więc częściej oddaje się go agentowi bez nadzoru. Doświadczenie programisty traci na wadze, bo liczy się to, czy agent zna framework, stąd przejścia Cursora i Viget na Reacta. Standardy będą się skupiać na nowych możliwościach, a mniej na ergonomii składni, bo agentowi jest obojętne, czy napisze trzy linie CSS czy jedną.

Co zostaje? Po pierwsze edukowanie agentów, żeby nie budowali SPA tam, gdzie wystarczy Astro. Po drugie strony przyjazne agentom, co sprowadza się do dobrych podstaw, czyli renderowania na serwerze, dostępności i szybkości. Po trzecie konsulting dla "vibe-codowanych potworków". Autor sam nazywa ten trzeci punkt najsłabszym.

Warto zauważyć, że tekst pisze osoba, która nie pracuje już nad frontendem, więc jej perspektywa jest częściowo z zewnątrz. Brakuje tu głosu zespołów, które widzą, że agent wygenerował kod, którego nikt nie umie utrzymać.

**Key takeaways:**
- Frontend jest uznawany za bezpieczny do oddania agentowi, więc nadzór maleje.
- Znajomość frameworka przez model zaczyna ważyć więcej niż komfort pracy programisty.
- Dobre podstawy, takie jak SSR i dostępność, są też podstawą dla agentów.

**Why do I care:** Jako konsultant widzę, że ta teza się sprawdza, ale w drugą stronę. Im więcej generowanego frontendu, tym więcej klientów z problemami wydajności i dostępności. Specjalizacja w audycie i naprawie takich aplikacji to realny rynek.

**Link:** [The asteroid currently hitting frontend web development](https://nolanlawson.com/2026/08/23/the-asteroid-currently-hitting-frontend-web-development/)

## Dziesięć rzeczy, w których AI myli się w web developmencie

**TLDR:** Zespół Chrome opublikował wyniki testów agentów kodujących. Bez dodatkowych wskazówek zdają średnio około 50 procent sprawdzeń z najlepszych praktyk webowych, a z Modern Web Guidance około 90 procent.

**Summary:** Chrome wydał wersję 1.0 pakietu Modern Web Guidance, czyli zestawu umiejętności dla agentów z wiedzą o platformie i zgodności przeglądarek. Test polega na tym, że ten sam prompt dostaje agent z pakietem i bez niego, a wynik jest sprawdzany względem listy oczekiwań.

Wśród błędów dominuje dostępność. Agenci ręcznie robią pułapki fokusu zamiast dialog lub inert, zapominają o prefers-reduced-motion przy płynnym przewijaniu i view transitions, a walidację formularzy piszą w JavaScripcie, choć jest user-invalid. W wydajności brakuje content-visibility, scheduler.yield i font-size-adjust, a hero sekcje używają vh zamiast dvh. W bezpieczeństwie modele nie dodają Content Security Policy bez prośby, a przy passkeys ręcznie kodują base64url zamiast użyć wbudowanych metod.

Trzeba zachować czujność. Chrome sprzedaje tu własny produkt i sam układa testy, więc 90 procent to wynik na ich zestawie. Ale lista błędów jest konkretna i każdy z nich da się sprawdzić w swoim kodzie.

**Key takeaways:**
- Agenci bez dodatkowych wskazówek zdają mniej więcej połowę sprawdzeń.
- Najczęstsze luki dotyczą dostępności, ruchu, formularzy i bezpieczeństwa.
- Nowe funkcje CSS i HTML rzadko trafiają do kodu generowanego przez modele.

**Why do I care:** Użyj tej listy jako checklisty do przeglądu kodu z AI. Nawet bez instalowania pakietu można ją wkleić do instrukcji agenta. A jeśli pracujesz na zespole, który ufa wygenerowanemu kodowi, zrób przegląd dostępności, bo tam jest najwięcej braków.

**Link:** [Top 10 things AI gets wrong in web development](https://developer.chrome.com/blog/top-10-things-ai-gets-wrong-in-web-dev?hl=en)

## Zależności w sieci są zepsute

**TLDR:** Lea Verou twierdzi, że platforma webowa nie ma sensownego zarządzania zależnościami, więc bundlery stały się obowiązkowe. Proponuje kierunki zmian, ale głównie chce, żeby problem został zauważony.

**Summary:** Bundler robi cztery rzeczy, czyli optymalizację, transpilację, zarządzanie zależnościami i ułatwienia debugowania. Autorka pokazuje, że tylko zależności są naprawdę niezbędne, a pozostałe da się dołożyć później. W Node, Pythonie i Ruście zależności dodaje się jedną komendą, a w przeglądarce od pierwszej biblioteki wpada się w klif złożoności.

Przegląda dostępne ścieżki i każdą krytykuje. Importowanie z node_modules łamie zależności przechodnie. Kopiowanie plików wymusza własnego bundlera. CDN to ryzyko bezpieczeństwa i dodatkowy punkt awarii, a argument o współdzielonym cache przestał działać wraz z podwójnym kluczowaniem. Import maps dają specyfikatory, ale muszą być w HTML na każdej stronie i trzeba wpisać każde mapowanie, więc znów potrzebne jest narzędzie.

Dane z ankiet są ciekawe. Zarządzanie zależnościami jest trzecim największym bólem w State of JS, a w jej ankietach od jednej trzeciej do połowy użytkowników bundlerów chciałoby ich nie używać. Propozycje to zewnętrzne import maps, import maps ładowane z JavaScriptu lub nagłówka HTTP, pole clientDependencies w package.json i specyfikatory poza JavaScriptem.

Słabość tekstu to brak pomysłu na graf zależności i tree shaking, co autorka sama przyznaje. Ankiety na X i Mastodonie są też mało reprezentatywne.

**Key takeaways:**
- Zarządzanie zależnościami jest jedynym niezbędnym zadaniem bundlera.
- Import maps są potrzebne, ale same nie wystarczają.
- Zewnętrzne import maps od lat stoją w miejscu.
- Brakuje sposobu na wystawienie na URL tylko tej części node_modules, która jest potrzebna.

**Why do I care:** To dobry argument przy dyskusji o tym, po co zespołowi cała konfiguracja buildów dla prostej strony. Dopóki platforma tego nie rozwiąże, bundler zostaje, ale warto wiedzieć, że problem leży w standardach, a nie w twojej nieumiejętności.

**Link:** [Web dependencies are broken. Can we fix them?](https://lea.verou.me/blog/2026/web-deps/)

## WebAIM Million 2026, dostępność się pogorszyła

**TLDR:** Raport WebAIM pokazuje, że średnia liczba wykrytych błędów na stronie głównej wzrosła do 56,1, o 10 procent względem poprzedniego roku. Pierwszy raz od lat trend poprawy się odwrócił.

**Summary:** Przebadano milion stron głównych narzędziem WAVE. Błędy WCAG wykryto na 95,9 procent stron, wobec 94,8 procent rok wcześniej. Sześć kategorii odpowiada za 96 procent błędów i są to od lat te same. Niski kontrast tekstu występuje na 83,9 procent stron, brakujące alty na 53,1 procent, brakujące etykiety pól na 51 procent, a puste linki i przyciski na wyższym poziomie niż rok temu.

Złożoność rośnie. Średnia strona ma 1437 elementów, o 14,3 procent więcej niż rok temu, a użycie ARIA wzrosło o 27 procent. Strony z ARIA mają średnio 59,1 błędu, a bez ARIA 42. Autorzy zaznaczają, że to korelacja, bo takie strony są też bardziej skomplikowane. Wśród frameworków najlepiej wypada Astro z 9 błędami na stronę, a Next.js i React mają mniej niż średnia. Jeśli chodzi o biblioteki, prawie wszystkie popularne wtyczki do karuzel i lightboxów korelują z większą liczbą błędów.

Wniosek autorów jest ostrożny. Za pogorszenie mogą odpowiadać frameworki, biblioteki zewnętrzne i kod generowany przez AI, ale z danych nie da się tego wprost wykazać.

**Key takeaways:**
- Średnio 56,1 błędu na stronę, o 10,1 procent więcej niż w 2025 roku.
- Sześć powtarzających się kategorii błędów odpowiada za 96 procent problemów.
- Więcej ARIA wiąże się z większą liczbą błędów.
- Prostsze strony i mniej zewnętrznych bibliotek idą w parze z lepszą dostępnością.

**Why do I care:** Te sześć kategorii można naprawić w jedną iterację, więc jeśli twój zespół nie ma jeszcze lintera dostępności w CI, dodaj go teraz. Kontrast, etykiety i alty to nie problem złożoności, tylko dyscypliny. Dla biznesu to też temat zgodności z europejskim aktem o dostępności.

**Link:** [The WebAIM Million: 2026 report](https://webaim.org/projects/million/)
