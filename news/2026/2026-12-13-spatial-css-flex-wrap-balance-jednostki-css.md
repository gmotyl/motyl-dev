---
title: "Spatial CSS w Safari, flex-wrap: balance i jednostki CSS bez magii"
excerpt: "Tailwind Weekly #243 o przestrzennym CSS od WebKit, wyrównywaniu zawijanych elementów we flexboxie, porządku w jednostkach CSS i narzędziach dla agentów AI."
publishedAt: "2026-12-12"
slug: "spatial-css-flex-wrap-balance-jednostki-css"
hashtags: "#tailwindweekly #tailwindcss #css #html #container-queries #accessibility #ai #agents #shadcn #generated #pl"
source_pattern: "Tailwind Weekly"
---

## Spatial CSS: WebKit chce, żeby 3D w sieci pisało się w CSS

**TLDR:** Safari na visionOS 27.3 dostało ograniczony podgląd przestrzennego CSS, skupiony na elemencie model z obiektami 3D. Zamiast sterować sceną w JavaScripcie, opisujesz ją deklaratywnie w stylach.

**Summary:** Zespół WebKit pokazuje, jak mógłby wyglądać przestrzenny CSS. Punktem wyjścia jest element model, który od Safari 27 działa na wszystkich platformach i pokazuje obiekty 3D. Nowość polega na tym, że element z deklaracją portalu staje się wspólną przestrzenią dla wszystkich modeli w środku. Każdy model możesz potem przesuwać, obracać i skalować niezależnie, zwykłą właściwością transform, która tu działa jako prawdziwa transformacja trójwymiarowa.

Najciekawszy jest mechanizm kotwiczenia. Model jest elementem pustym, więc nie da się zagnieździć jednego w drugim jak zwykłego DOM-u. Autorzy pożyczyli więc pomysł z anchor positioning. Projektant w Blenderze oznacza na planszy puste obiekty jako punkty docelowe, a w CSS dopasowujesz do nich klocki, bez kopiowania liczb z edytora i bez zgadywania transformacji. Dochodzi jeszcze reguła na oświetlenie otoczenia, wzorowana na keyframes, tryb orbity do oglądania sceny w miejscu oraz wywołanie, które wyciąga scenę z okna przeglądarki i stawia ją w pokoju użytkownika.

Przekonuje mnie założenie, że media queries, preferencje koloru i reduced motion mają działać także dla przestrzeni, a wartości liczbowe da się animować jak każde inne. Tylko że całość działa dziś wyłącznie na Vision Pro i w symulatorze, po włączeniu flagi w ustawieniach Safari. To demo, nie standard. Autorzy sami mówią, że przed nimi długa droga, a o zgodę pozostałych silników nawet nie pytają.

**Key takeaways:**
- Przestrzenny CSS to podgląd w Safari na visionOS 27.3, włączany flagą.
- Portal, transform i kotwice pozwalają składać sceny 3D deklaratywnie.
- Działa tylko w jednej przeglądarce na jednym urządzeniu, więc to sygnał kierunku, nie technika do wdrożenia.

**Why do I care:** Nie przepisujesz jutro produkcji pod headset, ale warto zobaczyć, jak WebKit chce rozwiązać 3D. Jeśli wygra podejście deklaratywne, komponenty 3D będą wyglądały jak zwykłe komponenty ze stylami, a nie jak osobny świat z własnym silnikiem. Dla architekta pytanie brzmi, czy twój design system w ogóle ma miejsce na tę warstwę. Na razie obserwuję i nie inwestuję.

**Link:** [Introducing spatial CSS: A developer preview](https://webkit.org/blog/18621/introducing-spatial-css-a-developer-preview/)

## flex-wrap: balance i koniec z osieroconym elementem

**TLDR:** Ahmad Shadeed pokazuje nową wartość flex-wrap, która rozkłada zawijane elementy równomiernie między linie. Dochodzi do tego flex-line-count, czyli minimalna liczba linii. Na razie działa w Chrome 150.

**Summary:** Każdy to widział. Menu albo rząd ikon zawija się i w drugiej linii ląduje jeden samotny element. Dotychczas łatało się to media queries, które pękały przy pierwszej zmianie treści. Wartość balance sprawia, że przeglądarka dzieli elementy na linie mniej więcej po równo, więc rozwiązanie sprowadza się do jednej linijki zamiast kombinowania.

Autor uczciwie pokazuje też, jak to obejść bez nowej funkcji, bo wsparcie jest na razie tylko w Chrome. Pierwszy sposób to container queries z wyliczoną maksymalną szerokością. Drugi to warunkowy clamp, który wymaga znajomości rozmiaru ikony, odstępu i liczby elementów. Trzeci to dzielenie elementów na dwie grupy i spłaszczanie ich przez display contents na małych ekranach. Czwarty, ze sztucznym elementem pośrodku, jak sam przyznaje, nie działa dobrze. Każde z tych obejść wymaga wiedzy o treści z góry, a to jest dokładnie to, czego flexbox miał nas oszczędzić.

Prawdziwa niespodzianka to flex-line-count. Pozwala wymusić minimalną liczbę linii nawet wtedy, gdy wszystko zmieściłoby się w jednej. Autor robi z tego nawigację zawsze w dwóch liniach, z tłem rozciągniętym na całą szerokość, czego nie dawało ograniczanie max-width. Idzie też dalej i buduje coś na kształt masonry, z kolumnami liczonymi z szerokości kontenera. Sam zaznacza ograniczenie. Kolejność czytania nie zgadza się wtedy z kolejnością wizualną, a to problem dla czytników ekranu i nawigacji klawiaturą, którym poświęcił tylko zdanie.

**Key takeaways:**
- Balance eliminuje osierocone elementy w zawijanym flexboxie bez media queries.
- Flex-line-count wymusza minimalną liczbę linii niezależnie od dostępnego miejsca.
- Wsparcie jest na razie tylko w Chrome, więc potrzebny jest zapasowy wariant.
- Masonry na flexboxie psuje zgodność kolejności czytania z wizualną.

**Why do I care:** To jest ta klasa funkcji, które usuwają kod, a nie dodają. Włączyłbym balance jako progresywne ulepszenie tam, gdzie osierocony element jest tylko kosmetyczny, np. w nawigacji. Masonry na flex-line-count zostawiłbym w spokoju, dopóki nikt nie sprawdzi dostępności. Z mojego doświadczenia prezentacyjny trik, który łamie kolejność czytania, wraca później w audycie jako błąd.

**Link:** [Balancing flex items with flex-wrap: balance](https://ishadeed.com/article/flex-wrap-balance/)

## Jednostki CSS według Kirupy: pytanie brzmi "względem czego?"

**TLDR:** Kirupa porządkuje px, em, rem, procenty, jednostki viewportu i funkcję clamp. Jedna zasada wystarcza, każda jednostka odpowiada na pytanie, względem czego jest liczona.

**Summary:** To tekst podstawowy, ale dobrze poukładany. Piksel jest stały i ignoruje ustawienia przeglądarki, więc zostawia się go dla ramek i cieni. Em liczy się od rozmiaru czcionki rodzica, więc przy zagnieżdżonych listach się kumuluje. Trzy poziomy po 1,2 em dają 19,2, potem 23,04, a w końcu 27,65 piksela. Rem liczy się od elementu głównego, nic się nie mnoży, a do tego szanuje to, co użytkownik ustawił w przeglądarce. Dwa rem to 32 piksele domyślnie, a przy czcionce ustawionej na 20 pikseli już 40.

Są tu też drobiazgi, o które potykają się nawet doświadczeni. Pionowy padding w procentach liczy się od szerokości rodzica, nie wysokości. Sto vw obejmuje pasek przewijania, więc daje poziomy scroll. Na telefonach zwykłe vh zachowuje się jak lvh, przez co dół sekcji chowa się pod paskiem narzędzi. Bezpieczny jest svh, a dvh pasuje, ale zmienia rozmiar w trakcie przewijania i strona potrafi skakać. Na koniec clamp z rem i vw, który trzyma nagłówek między 24 a 48 pikseli i nadal reaguje na zoom i ustawienia czcionki.

Czego tu brakuje? Odpowiedzi na to, jak w ogóle robić fluidową typografię w zespole. Clamp z magicznymi liczbami wklejany w każdym komponencie to dług, który rośnie po cichu. Autor nie wspomina o skali typograficznej w zmiennych ani o tym, jak narzędzia takie jak Tailwind to opakowują. Sam tekst zresztą kończy uczciwym zdaniem, że pasek narzędzi na telefonach to nadal najbardziej kłopotliwa część i trzeba testować na prawdziwym urządzeniu.

**Key takeaways:**
- Rem dla tekstu, em dla odstępów zależnych od tekstu, px dla ramek i cieni.
- Pionowy padding i margines w procentach liczą się od szerokości rodzica.
- Dla sekcji na pełny ekran na telefonie wybieraj svh albo dvh, nie vh.
- Clamp z domieszką rem szanuje zoom i ustawienia użytkownika.

**Why do I care:** Wrzuciłbym ten tekst do onboardingu juniorów i do code review jako argument. Kiedy ktoś ustawia czcionkę w pikselach, nie jest to kwestia gustu, tylko dostępności. W projektach z Tailwindem większość tych decyzji zapadła w konfiguracji, więc dobrze, żeby ktoś w zespole wiedział, dlaczego tam stoją rem, a nie piksele.

**Link:** [CSS Units Explained: px, em, rem, %, vw, and clamp()](https://www.kirupa.com/html5/css_units.htm)

## UI SDK, shadscan i RenderPixels, czyli narzędzia dla agentów

**TLDR:** Trzy narzędzia z numeru łączy jedno założenie, że użytkownikiem jest agent AI. UI SDK daje agentom zachowania zamiast gotowych komponentów, shadscan audytuje komponenty shadcn, a RenderPixels generuje obrazy w dokładnych rozmiarach.

**Summary:** UI SDK wychodzi od pytania, co by było, gdyby agentowi dać nie komponent Select, tylko jego składniki. Czyli otwieranie okna, wybór z listy i wyszukiwanie po wpisywanych literach. Z takich klocków agent złoży też autocomplete, combobox, a nawet coś, czego jeszcze nikt nie wymyślił. Twórcy mówią o ponad pięćdziesięciu zachowaniach, od nawigacji strzałkami przez przeciąganie i zmianę kolejności po wirtualizację list, a biblioteka komponentów ma działać w React, Vue, Svelte, Solid, Angular i web components. Twierdzą też, że agent pracujący na stronie bez zrzutów ekranu jest ponad dwa razy szybszy i ponad dwa razy tańszy. To liczby od sprzedawcy i nie widziałem metodyki.

Shadscan, w wersji 0.18.0, to statyczna analiza komponentów shadcn pod kątem dostępności, stanów i kompozycji. Wynik ma być deterministyczny, więc nadaje się do terminala i CI. RenderPixels to usługa, w której prosisz asystenta o obraz, na przykład grafikę Open Graph, baner czy zestaw favicon, a dostajesz plik w rozmiarze wymaganym przez platformę, przez zdalny MCP.

Moja wątpliwość dotyczy pierwszego z tych narzędzi. Dostępność w komponentach to w dużej mierze drobne decyzje o fokusie, rolach i komunikatach, i właśnie te agent zwykle psuje po cichu. Rozbicie na zachowania pomaga, ale nikt nie pokazuje, kto weryfikuje, czy złożony przez agenta combobox naprawdę działa z czytnikiem ekranu. Shadscan wygląda mi na naturalne uzupełnienie, bo tańszy od przeglądu ręcznego, tyle że statyczna analiza nie zastąpi testu z prawdziwym czytnikiem.

**Key takeaways:**
- UI SDK dzieli interfejs na ponad 50 zachowań, które agent składa w komponenty.
- Shadscan to deterministyczny audyt komponentów shadcn w CLI i CI.
- RenderPixels generuje obrazy w rozmiarach platform przez MCP.
- Deklarowana szybkość i koszt UI SDK pochodzą od autorów i wymagają sprawdzenia.

**Why do I care:** Jeśli twój zespół już pracuje z agentami, to właśnie takie narzędzia decydują, czy dostajesz spójny interfejs, czy dziesięć wariantów dropdowna. Zacząłbym od shadscan w CI, bo jest tani, a daje barierę jakości niezależną od tego, kto kod napisał, człowiek czy agent. UI SDK potraktowałbym jako eksperyment na jednym module, a nie decyzję architektoniczną.

**Link:** [UI SDK](https://ui-sdk.dev/)
