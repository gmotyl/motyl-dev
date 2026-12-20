---
title: "Kontrastowy kolor tekstu w czystym CSS, 20% lepszy INP po wycięciu jednego :has() i słownik elementów UI"
excerpt: "Lea Verou liczy kolor tekstu względem tła samym CSS, Shopify skraca INP o 20% po wymianie reguły :has() na atrybut, a Basecoat dostaje serię poprawek wydajności."
publishedAt: "2026-12-19"
slug: "kontrast-tekstu-css-inp-has-basecoat"
hashtags: "#tailwindweekly #tailwindcss #css #accessibility #performance #shadcn #web-components #generated #pl"
source_pattern: "Tailwind Weekly"
---

## Automatyczny kontrast tekstu w CSS przez relative color syntax

**TLDR:** Lea Verou pokazuje, jak już dziś zastąpić funkcję contrast-color(), która jeszcze nie jest dostępna w przeglądarkach. Wystarczy relative color syntax w przestrzeni OKLCh i próg jasności, powyżej którego tekst robi się czarny, a poniżej biały.

**Summary:** Problem jest stary. Masz kolor tła, którego nie kontrolujesz, bo wybrał go użytkownik, inny programista albo zewnętrzny system projektowy, i chcesz, żeby tekst na nim był czytelny. Klasyczny przykład to etykiety na GitHubie, gdzie kolor tekstu dobiera się automatycznie i często kiepsko. Specyfikacja funkcji contrast-color() jest już zawężona do wersji minimalnej, ale w przeglądarkach to jeszcze potrwa. Verou proponuje obejście na składni względnych kolorów, która według niej jest już dostępna u ponad 93 procent użytkowników.

Pomysł polega na tym, żeby odczytać jasność tła w OKLCh i zamienić ją na zero albo jeden, czyli na czarny albo biały tekst. Wersja z października 2026 używa do tego funkcji sign(), więc wzór jest krótszy niż w oryginale z 2024 roku. Najciekawsza jest część o progu. Autorka przeliczyła zakresy jasności dla algorytmów WCAG 2.1 i APCA i wyszło jej, że te dwa standardy nie zgadzają się ze sobą. Jeśli musisz przejść WCAG, najwyższy bezpieczny próg to 62,3 procent. Jeśli liczy się faktyczna czytelność według APCA, można podnieść go do okolic 70 procent. Dla węższych zakresów kolorów, na przykład tylko sRGB, próg wychodzi trochę wyżej, około 65 procent.

Jest też wariant liczony przez luminancję w przestrzeni XYZ, który dokładniej odpowiada WCAG 2, ale daje wyraźnie gorsze wyniki wizualne. Autorka sama go nie poleca, jeśli nie zmusza cię do niego prawo albo regulamin organizacji.

**Key takeaways:**
- Relative color syntax w OKLCh pozwala dziś wyliczyć czarny lub biały tekst na dowolnym tle.
- Próg 62,3% gwarantuje zgodność z WCAG 2.1 AA, a około 70% daje lepszą czytelność według APCA.
- Dla węższych gamutów lub palet próg można podnieść, o ile zmierzysz to na swoich kolorach.

**Why do I care:** Jeśli budujesz design system na Tailwindzie z motywami nadawanymi przez użytkownika, to jest to gotowy wzór na klasę pomocniczą bez JavaScriptu. Zwróciłbym jednak uwagę na to, czego tekst unika. Tylko czarny i biały to w prawdziwych projektach rzadkość, bo zwykle chcemy ciemnego odcienia koloru tła, a to zostało tu otwartym pytaniem. I jedna kłopotliwa rzecz. Zgodność z WCAG i realna czytelność to według tego tekstu dwie różne rzeczy, więc zespół musi zdecydować, której mierze ufa, zanim ktoś audytor zapyta.

**Link:** [On automatically generating contrasting text colors with CSS](https://lea.verou.me/blog/2024/contrast-color/)

## Jedna reguła :has() zamieniona na atrybut poprawiła mobilny INP o 20%

**TLDR:** Na dużym sklepie opartym na motywie Shopify jedna reguła :has() kończąca się gwiazdką sprawiała, że Chrome przeliczał style prawie całej strony przy każdym dotknięciu w szufladzie filtrów. Zapisanie stanu w atrybucie obniżyło INP na stronach kolekcji z 360 do 288 milisekund.

**Summary:** Wolne były tapnięcia w mobilnym panelu filtrów, czyli około jednej piątej interakcji na stronach kolekcji. Winny nie był JavaScript. Przy 75. percentylu dane z realnych użytkowników pokazywały 123 milisekundy opóźnienia prezentacji, czyli stylów, layoutu i malowania, przy zaledwie 42 milisekundach przetwarzania. Przeglądarka przeliczała style około 7700 z 9300 elementów po to, żeby pogrubić jeden nagłówek zakładki.

Autorka rozkłada :has() na kotwicę, warunek i cel. Koszt zależy od tego, co reguła stylizuje, a nie od jej specyficzności. Reguła stylizująca sam element z :has() jest tania. Reguła stylizująca coś wewnątrz dużej kotwicy, jak body albo main, jest droga, a końcowa gwiazdka oznacza dosłownie wszystko. W Chromium cele wszystkich takich reguł trafiają do jednej wspólnej listy, więc jedna reguła z gwiazdką rozdmuchuje pracę dla pozostałych. Safari i Firefox w tym samym teście na stronie z 24 tysiącami elementów trzymały ramkę po tapnięciu na poziomie 6 i 13 milisekund, a Chromium potrzebował 168.

Poprawka to cztery linie JavaScriptu, które zapisują stan jako atrybut na przodku, tam gdzie kod i tak już wie, że stan się zmienił. Po wdrożeniu INP dla kolekcji spadł o 20 procent, dla wyszukiwarki o 23, a opóźnienie prezentacji przy tapnięciach w szufladzie o 39. Przetwarzanie wzrosło o 15 milisekund, ale to drobiazg w porównaniu z zyskiem. Wskazówka diagnostyczna jest warta zapamiętania. Wysokie opóźnienie prezentacji przy szybkich handlerach i braku skryptu w długiej ramce oznacza pracę renderowania, a liczbę dotkniętych elementów zobaczysz w DevTools w kolumnie Elements affected.

**Key takeaways:**
- Koszt reguły :has() zależy od tego, co stylizuje, a zwłaszcza od dużej kotwicy i końcowej gwiazdki.
- Chromium ma własną warstwę amplifikacji, której Safari i Firefox nie mają.
- Najpierw sprawdź selektor sąsiedni, potem natywne pseudoklasy, a dopiero na końcu zapis stanu w atrybucie.

**Why do I care:** To jedna z tych historii, które naprawdę zmieniają codzienne code review. Reguła z :has() wygląda elegancko i nie ma w niej nic, co kojarzyłoby się z kosztem, a profil pokazuje pół strony do przeliczenia. Warto wpisać do zespołowych zasad, że :has() na body lub main ze stylizacją potomków wymaga pomiaru. Autor trochę omija to, że wynik zależy od strony z 9000 elementów. Na małej stronie nikt tego nie zauważy, więc nie przepisywałbym wszystkiego na zapas.

**Link:** [How swapping a CSS selector for an attribute improved mobile INP by 20%](https://performance.shopify.com/blogs/blog/how-swapping-a-css-selector-for-an-attribute-improved-mobile-inp-by-20)

## Ukrywanie elementów wymagających JavaScriptu bez JavaScriptu

**TLDR:** Zamiast listy nadpisań dla każdego elementu wystarczy jedna klasa i blok style wewnątrz noscript. Wszystko, co ma tę klasę, znika, gdy JavaScript jest wyłączony.

**Summary:** Autor buduje przycisk udostępniania, który przy włączonym JavaScripcie ma pokazywać ikonę, a przy wyłączonym zwykły link do skopiowania. Link ukryć łatwo, wystarczy go owinąć w noscript. Odwrotnie jest trudniej, bo nie ma żadnego znacznika, który działa tylko wtedy, gdy skrypt jest dostępny.

Pierwszy pomysł to dopisanie klasy do elementu html z poziomu skryptu i stylowanie wszystkiego przez tę klasę. Działa, ale wymaga dwóch reguł na każdy element. Drugi pomysł to blok style w noscript z listą ukrywanych klas. Też działa, ale lista rośnie razem ze stroną i trzeba pilnować nazw. Wersja finalna to jedna klasa o nazwie d-js-required. Blok noscript ustawia dla niej display none i tyle. Każdy element wymagający skryptu dostaje tę klasę i nic więcej nie trzeba utrzymywać.

**Key takeaways:**
- Blok style w noscript działa tylko wtedy, gdy JavaScript jest wyłączony.
- Jedna klasa zamiast rosnącej listy nadpisań to mniej rzeczy do pilnowania.
- Nie wymaga to ani linijki dodatkowego skryptu.

**Why do I care:** To drobiazg, ale bardzo praktyczny przy progresywnym wzbogacaniu stron. W projektach opartych na Tailwindzie klasę można po prostu zdefiniować jako własny wariant. Przyznam, że ruch bez JavaScriptu to dziś margines, więc traktuję to bardziej jako higienę niż potrzebę biznesową. Natomiast boty, wolne łącza i błędy ładowania skryptu też wpadają w ten przypadek, i to jest dla mnie lepszy argument niż same wyłączone skrypty.

**Link:** [Hiding elements that require JavaScript without JavaScript](https://0xda.de/blog/2025/04/hiding-elements-that-require-javascript-without-javascript/)

## Basecoat 1.4.6 i 1.4.7 przyspiesza komponenty i przywraca Kitchen Sink

**TLDR:** Basecoat, biblioteka komponentów w stylu shadcn dla zwykłego HTML, przyspiesza Select, Combobox, Command, Carousel i mobilny Sidebar. Wraca strona Kitchen Sink z żywymi przykładami wszystkich komponentów.

**Summary:** Wersja 1.4.6 zmniejsza liczbę kontroli komponentów podczas aktualizacji DOM i upraszcza selektory dla Input i Tabs we wszystkich ośmiu stylach. Select i Combobox szybciej ustawiają i przywracają wiele wartości, a Carousel i mobilny Sidebar wykonują mniej sprawdzeń layoutu. Command filtruje mniej elementów i przy zmianie aktywnej pozycji sprawdza tylko te, które są potrzebne. To akurat dobrze pasuje do historii o :has(), bo changelog wcześniej mówił już o zawężaniu selektorów, które dawały szerokie przeliczanie stylów.

Wersja 1.4.7 naprawia coś, co użytkownicy klawiatury odczuwają od razu. Zaznaczony element zostaje widoczny, gdy otwierasz przewijalne menu klawiaturą, w Menubar, Context Menu i Dropdown Menu. Poprawiono też Resizable, które zachowuje podział po wymianie separatora. W momencie pisania changelog ma już nowsze wydania, 1.4.8 i 1.4.9, z poprawkami dla separatorów w menu w Sidebarze i dla wyszukiwania w Comboboxie.

**Key takeaways:**
- Wersja 1.4.6 przyspiesza Select, Combobox, Command, Carousel i mobilny Sidebar.
- Kitchen Sink wrócił z przykładami wszystkich komponentów w ośmiu stylach.
- Wersja 1.4.7 poprawia nawigację klawiaturą w przewijalnych menu.

**Why do I care:** Jeśli chcesz mieć wygląd shadcn bez Reacta, na przykład w aplikacji na szablonach Jinja albo Nunjucks, Basecoat jest rozsądną opcją. Changelog to głównie poprawki dostępności i focusu, więc widać, że autor poważnie traktuje szczegóły. Z drugiej strony tak częste wydania w kilka dni oznaczają, że biblioteka jeszcze się układa, więc przypiąłbym wersję i czytał notatki przed każdą aktualizacją.

**Link:** [basecoat/CHANGELOG.md at main](https://github.com/hunvreus/basecoat/blob/main/CHANGELOG.md)

## NameThatUI, wizualny słownik elementów interfejsu

**TLDR:** NameThatUI to strona, na której opisujesz własnymi słowami element interfejsu, a dostajesz jego prawdziwą nazwę, symbol z API i prompt do wklejenia agentowi. Obejmuje 101 elementów dla webu i macOS.

**Summary:** Każdy, kto prosił agenta kodującego o "te kropki do przeciągania" i dostał coś zupełnie innego, zna ten problem. Narzędzie odpowiada na niego prosto. Wpisujesz opis, strona podaje nazwę, na przykład Resize Handle albo Waffle Menu, odpowiadający mu atrybut czy komponent oraz gotowy prompt. Słownik obejmuje elementy od znacznika dialog po NSSlider, a część wpisów porównuje podobne wzorce, jak Modal Dialog, Drawer i Sheet, albo Badge, Chip, Pill i Tag.

Jest też strona Name That Vibe, która szuka elementu po wyglądzie, oraz przewodniki mapujące zwykłe nazwy na AppKit i SwiftUI. Autor to studio Fowl Labs, które przy okazji oferuje płatne ikony aplikacji, ale zawartość słownika jest darmowa.

**Key takeaways:**
- Opis własnymi słowami zamienia się w nazwę elementu, symbol API i prompt.
- Słownik ma 101 elementów dla webu i macOS.
- Wpisy porównują podobne wzorce, które łatwo pomylić.

**Why do I care:** To przydatne w zespole, a nie tylko dla agentów. Połowa sporów między projektantem a programistą zaczyna się od tego, że obie strony nazywają to samo inaczej. Wspólne słownictwo skraca ticket i prompt. Zaznaczam jednak, że nazwa z katalogu nie zastępuje decyzji o zachowaniu, więc po nazwaniu elementu i tak trzeba opisać, jak ma działać z klawiatury.

**Link:** [NameThatUI](https://namethatui.com/)
