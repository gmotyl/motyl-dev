---
title: "Frontend Focus 769: skosy z corner-shape, mixiny CSS, style w body i szybkość jako decyzja projektowa"
excerpt: "Josh Comeau o fazowanych rogach, Patrick Brosset o natywnych mixinach CSS, style w body jest już poprawnym HTML, a Shanna Dige o tym, że wydajność to decyzja projektowa."
publishedAt: "2026-12-03"
slug: "frontend-focus-769-corner-shape-mixiny-css-style-w-body"
hashtags: "#frontendfocus #css #html #performance #ux #generated #pl"
source_pattern: "Frontend Focus"
---

## Skośne rogi z właściwością corner-shape

**TLDR:** Josh Comeau pokazuje, jak zbudować skośne rogi przy pomocy nowej właściwości corner-shape. Trzeba przy tym użyć jej dość nieoczywiście.

**Summary:** Po ustawieniu kształtu rogu na skos promień zaokrąglenia rysuje przekątną zamiast ćwierć okręgu. Największa zaleta to zmiana rzeczywistego pudełka elementu, więc obrys i cień respektują skosy. Wycinanie kształtu przez clip-path działa dopiero po narysowaniu ramek, obrysów i cieni.

Autor nie lubi domyślnego zachowania przy różnych kolorach boków, bo przejście jest ostre. Zamiast tego stosuje ramki na pseudoelementach: górna część w jaśniejszym kolorze, dolna w ciemniejszym, a pionowe boki robi obrysem przesuniętym do środka. Zagnieżdżone pudełka dają efekt wgłębienia. Jest też pułapka czasowa. Błąd w Chrome powoduje nakładanie się sąsiednich ramek w różnych kolorach, a poprawka trafi do Chrome 159 ósmego grudnia, więc dziś potrzebne są osobne elementy.

Na koniec różne promienie poziome i pionowe dają skosy pod kątem, a wartość squircle z promieniami eliptycznymi daje ładniejsze zaokrąglenia.

**Key takeaways:**
- Skos zmienia faktyczny kształt pudełka, więc cień i obrys za nim podążają
- Do czasu Chrome 159 kolorowe sąsiednie ramki wymagają obejścia na pseudoelementach
- Różne promienie poziome i pionowe pozwalają na skosy pod kątem

**Why do I care:** Dla interfejsów z charakterem to bardzo użyteczna rzecz, ale technika jest dość pracochłonna. Na produkcji wstrzymałbym się, aż poprawka trafi do stabilnego Chrome, i sprawdził wsparcie w pozostałych przeglądarkach.

**Link:** [Creating Beveled Corners with "corner-shape"](https://www.joshwcomeau.com/css/bevel-corners/)

## Piękno mixinów CSS

**TLDR:** Patrick Brosset z zespołu Microsoftu pokazuje natywne mixiny CSS, które wkrótce trafią do przeglądarek opartych na Chromium.

**Summary:** Mixin to nazwany kawałek CSS, który definiuje się raz i stosuje wielokrotnie. W odróżnieniu od zmiennej, która trzyma jedną wartość, mixin może zawierać dowolną liczbę deklaracji, także zagnieżdżone reguły. Definiuje się go jedną regułą, a stosuje drugą, a nazwy zaczynają się od dwóch myślników.

Mixiny przyjmują parametry z typami i wartościami domyślnymi, mogą zawierać reguły warunkowe i przyjmować cały blok CSS z miejsca wywołania. Dzięki temu da się wreszcie stworzyć nazwane punkty przerwania w jednym miejscu. Mixin może też mieć prywatne zmienne, niewidoczne dla elementu, który go stosuje.

Brosset przetestował pomysł motywów dla białej etykiety. Strona ma neutralny CSS i stosuje niezdefiniowane mixiny w logicznych miejscach, a klient definiuje je własnym arkuszem. Autor zbudował demo na wzór CSS Zen Garden z sześcioma wyglądami. Zaznacza ograniczenia: wszystko jest eksperymentalne, działa tylko w Chromium za flagą, a zagnieżdżone selektory w mixinie mogą znowu wystawić strukturę HTML jako publiczne API.

**Key takeaways:**
- Mixin zawiera wiele deklaracji, a nie jedną wartość jak zmienna
- Nazwane punkty przerwania w jednym miejscu to realna korzyść
- Nazywaj mixiny według roli elementu, nie według wyglądu

**Why do I care:** Z perspektywy architekta najciekawsze jest to, że mixiny leżą pomiędzy ujawnieniem całego HTML a udostępnieniem samych zmiennych. To użyteczny kompromis dla systemów wielu marek. Do produkcji jeszcze daleko, ale warto śledzić.

**Link:** [The beauty of CSS mixins](https://patrickbrosset.com/articles/2026-11-25-the-beauty-of-css-mixins/)

## Element style w body jest już poprawnym HTML

**TLDR:** Walidator HTML uznaje teraz element style w body, ale pod dwoma warunkami: ma być pierwszym dzieckiem rodzica, a wszystkie reguły muszą siedzieć w regule scope.

**Summary:** W przeglądarkach to zawsze działało, ale formalnie nie było poprawne. Teraz walidator akceptuje takie użycie, jeśli element jest pierwszym dzieckiem swojego rodzica i wszystkie reguły wewnątrz są opakowane w scope. Przykład z elementem na końcu rodzica i regułami bez scope jest nadal niepoprawny.

**Key takeaways:**
- Style musi być pierwszym dzieckiem rodzica
- Wszystkie reguły muszą być w regule scope

**Why do I care:** To ułatwia komponenty, które niosą własny CSS bez dodatkowych narzędzi. Dla aplikacji z jednym arkuszem nie zmienia to nic, ale dla komponentów osadzanych na cudzych stronach to wygodne.

**Link:** [style in body is now valid HTML](https://olliewilliams.xyz/blog/style-in-body-now-valid/)

## Szybkość to decyzja projektowa

**TLDR:** Shanna Dige przekonuje, że większość kosztownych decyzji wydajnościowych to decyzje projektowe. Dodaje sześć pytań, które warto zadać agentowi budującemu stronę.

**Summary:** Wychodzi od obserwacji, że dziś strona to akapit w polu promptu i generator rzadko pyta o wydajność. Wszystko wygląda dobrze na laptopie z zapełnionym cache, a prawdziwy test to trzyletni telefon w pociągu. Autorka rozbija czas ładowania na odległość, źródło HTML, cache, kolejność i główny wątek.

Własne błędy opisuje szczerze. Wszystkie pliki miały nagłówek max-age zero, więc każde wejście na stronę pytało o około czterdzieści plików. Największy obraz był ładowany leniwie, a jego poprawienie skróciło największe malowanie na wolnym telefonie z 2544 do 1320 milisekund. Animacja w hero wciąż rysowała się poza ekranem i zjadała około 446 milisekund na pięć sekund.

Jej lista pytań do agenta obejmuje: skąd pochodzi HTML, skąd jest serwowany, co jest w cache i jak długo, co jest największe na pierwszym ekranie, ile JavaScriptu wysyłamy i jak to działa na wolnym telefonie. Zaleca też spisanie budżetu, który kolejne prompty będą widzieć.

**Key takeaways:**
- Pełnoekranowe wideo, cztery grubości fontu czy karuzela nad zgięciem to decyzje projektowe z ceną
- Plik z hashem w nazwie warto cache'ować na rok, a HTML krótko
- Budżet wydajności trzeba zapisać tam, gdzie zobaczy go agent

**Why do I care:** Dobry argument, żeby projektanci byli przy stole, gdy ustala się, na co wydajemy czas użytkownika. Warto też zaznaczyć, że pomiary pochodzą z jednej strony osobistej, więc to bardziej checklista niż dowód.

**Link:** [Fast is a design decision](https://shannadige.com/blog/performance-is-design/)

## Krótko z reszty wydania

W numerze są też: kalendarz adwentowy HTMHell, propozycja trwałych iframe'ów od WICG, 20. Blue Beanie Day, timeline-scope dla wielu karuzel, ostrożne użycie light-dark, wyzwanie Noscript November oraz narzędzie sidebyside do uruchamiania prawdziwych przeglądarek w WebAssembly w jednej karcie.

**Link:** [Why do sites all look the same, and is AI making it worse?](https://frontendfoc.us/issues/769)
