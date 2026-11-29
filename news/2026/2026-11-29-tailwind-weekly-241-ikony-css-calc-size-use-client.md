---
title: "Tailwind Weekly #241: ikony jako tokeny CSS, calc-size() pod wzór tła i use client według Dana Abramova"
excerpt: "Lea Verou przenosi ikony do tokenów CSS, Ahmad Shadeed dopasowuje wysokość sekcji do kafelka tła, a Dan Abramov tłumaczy, czym naprawdę jest use client."
publishedAt: "2026-11-28"
slug: "tailwind-weekly-241-ikony-css-calc-size-use-client"
hashtags: "#tailwindweekly #tailwindcss #css #react #server-components #shadcn #frontend #generated #pl"
source_pattern: "Tailwind Weekly"
---

## Najlepszy sposób na ikony w interfejsach webowych

**TLDR:** Lea Verou proponuje, żeby wybierać i stylować ikony wyłącznie w CSS. Każda ikona to token projektowy, a rysuje ją pseudoelement z maską.

**Summary:** Pomysł jest prosty. Ikony dostają nazwy w stylu zmiennych projektowych, na przykład ikona kosza jako jedna zmienna, a komponent wskazuje wybraną ikonę przez własną właściwość. Pseudoelement z maską CSS rysuje kształt w kolorze bieżącego tekstu, więc ikona dziedziczy kolor i rozmiar bez dodatkowego kodu.

Autorka porównuje to podejście z wstawianym SVG, sprite'ami, czcionkami ikon i klasami w stylu Iconify. Rozwiązanie trafia do biblioteki @nudeui/icons. Największa zaleta to przeniesienie decyzji o ikonie z markupu do warstwy stylów, gdzie motyw może ją podmienić.

Brakuje tu rozmowy o dostępności i o kosztach. Ikona narysowana maską jest niewidoczna dla technologii asystujących, a każdy wariant to osobny zasób do pobrania. Tekst nie mówi też, jak to wygląda przy setkach ikon w dużym systemie.

**Key takeaways:**
- Ikony mogą być tokenami projektowymi, wybieranymi właściwością CSS.
- Maska w pseudoelemencie daje dziedziczenie koloru z currentColor.
- Podejście ma gotową implementację w @nudeui/icons.

**Why do I care:** Dla zespołów z własnym design systemem to ciekawa droga do tego, żeby motyw zmieniał ikony bez dotykania komponentów. Sprawdziłbym jednak dostępność i liczbę żądań, zanim przepiszę na to istniejący zestaw.

**Link:** [The best way to use icons in web UIs](https://tailwindweekly.com/r/e3a13268?m=b0a7958e-574c-478b-add6-36056b98c876)

## Wysokość sekcji dopasowana do wzoru tła dzięki calc-size()

**TLDR:** Ahmad Shadeed chce, żeby powtarzający się wzór tła kończył się pełnym kafelkiem na dole. Wysokość sekcji zaokrągla więc do wielokrotności wysokości kafelka.

**Summary:** Wartość round dla powtarzania tła usuwa ucięcie, ale rozciąga wzór. Autor idzie inną drogą i łączy calc-size z funkcją round, żeby wysokość z automatu zaokrąglała się do całkowitej liczby kafelków. Wzór zostaje nieodkształcony i nie ma przerwanego rzędu u dołu.

Haczyk jest taki, że działa to na razie tylko w Chrome. Jako dopracowanie wizualne bywa to w porządku, bo w innych przeglądarkach sekcja po prostu zachowa się jak dawniej.

**Key takeaways:**
- Calc-size z round zaokrągla wysokość auto do wielokrotności kafelka.
- Wzór nie jest rozciągany, jak przy background-repeat round.
- Obsługa to na razie tylko Chrome.

**Why do I care:** To dobry przykład progresywnego ulepszenia: efekt kosmetyczny, który w innych przeglądarkach niczego nie psuje. Użyłbym go tylko tam, gdzie brak zaokrąglenia nie zaszkodzi.

**Link:** [Fit height to background pattern size with calc-size()](https://tailwindweekly.com/r/f27541aa?m=b0a7958e-574c-478b-add6-36056b98c876)

## Czym naprawdę jest "use client"

**TLDR:** Dan Abramov twierdzi, że dyrektywy use client i use server należą do systemu modułów, a nie tylko do Reacta. Jedna działa jak typowany fetch, druga jak typowany tag script.

**Summary:** Według autora use server zastępuje ręcznie pisane trasy API, bo funkcja po stronie serwera jest wołana jak zwykła, z zachowaniem typów. Use client działa odwrotnie: to typowany tag script, do którego serwer może się odwołać. Obie dyrektywy robią granicę między klientem a serwerem jawną i widoczną dla narzędzi.

Ta interpretacja ma sens, ale pomija koszty. Typowany fetch ukrywa fakt, że to wciąż wywołanie sieciowe z opóźnieniem i błędami. Zespoły, które o tym zapominają, dostają zaskakujące problemy z wydajnością i bezpieczeństwem.

**Key takeaways:**
- Dyrektywy to element systemu modułów, nie tylko Reacta.
- Use server zastępuje ręczne trasy API typowanym wywołaniem.
- Granica klient-serwer staje się jawna dla narzędzi.

**Why do I care:** Takie ujęcie pomaga tłumaczyć zespołowi, dlaczego granica jest w kodzie, a nie w konfiguracji. Ale każde wywołanie server action to nadal żądanie HTTP, więc walidacja i autoryzacja muszą tam być.

**Link:** [What does "use client" do?](https://tailwindweekly.com/r/2efdfe9e?m=b0a7958e-574c-478b-add6-36056b98c876)

## Basecoat 1.2 i 1.3 oraz tailwind-variants 4.1.0

**TLDR:** Basecoat dodaje komponenty do interfejsów czatu i aktywności oraz blok kodu z numerami linii. Tailwind-variants dostaje pomocnik defineVariants.

**Summary:** Wersja 1.2 Basecoat wprowadza komponenty Attachment, Bubble, Marker, Message i Trace, a także blok kodu z przyciskami kopiowania, karuzelę ze scroll-snap i przykład tabeli danych. Toasty się układają i znikają po przesunięciu. Kompilacja źródłowych arkuszy wymaga Tailwind CSS 4.3 lub nowszego, a wersja 1.3 dodaje wyszukiwanie przez wpisywanie w Select i Dropdown Menu.

Tailwind-variants 4.1.0 dodaje pomocnik defineVariants do definiowania typowanych opcji wariantów poza tv, z odczytem przez VariantProps. Przekazywane właściwości, takie jak onClick, nie unieważniają już pamięci podręcznej.

**Key takeaways:**
- Basecoat 1.2 dodaje komponenty pod interfejsy czatu i bloki kodu.
- Źródła Basecoat wymagają Tailwind CSS 4.3 lub nowszego.
- Tailwind-variants 4.1.0 dodaje defineVariants.

**Why do I care:** Podniesienie minimalnej wersji Tailwinda w zależności to rzecz, którą warto zauważyć przed aktualizacją. Poprawka cache w tailwind-variants może dać mierzalny zysk w gęstych listach.

**Link:** [Basecoat 1.2 and 1.3](https://tailwindweekly.com/r/b7fce0ff?m=b0a7958e-574c-478b-add6-36056b98c876)

## opendesk i Lucide Extended

**TLDR:** Opendesk to otwartoźródłowy helpdesk do samodzielnego hostowania. Lucide Extended dodaje wypełnione i dwukolorowe wersje ikon Lucide.

**Summary:** Opendesk łączy maile wsparcia, czat na żywo, centrum pomocy i skrzynki zespołu w jednej kolejce. Ma asystenta AI, który szkicuje odpowiedzi na podstawie artykułów pomocy, a także automatyzacje, SLA i raporty CSAT. Samodzielny hosting jest darmowy i bez limitów: jeden binarny plik w Go z Postgresem jako jedyną zależnością, na licencji Apache-2.0.

Lucide Extended ma 3005 ikon w zestawie na Iconify, choć nie każda ma oba style. Ikony używają currentColor, więc przejmują kolor tekstu z klas Tailwinda, a w wersji dwukolorowej tło ma przezroczystość 0,15. Licencja to ISC, a projekt nie jest powiązany z Lucide.

**Key takeaways:**
- Opendesk to helpdesk w jednym pliku Go z Postgresem, na Apache-2.0.
- Lucide Extended ma wypełnione i dwukolorowe ikony.
- Ikony przejmują kolor tekstu przez currentColor.

**Why do I care:** Helpdesk na własnym serwerze kusi kosztami, ale przejmujesz utrzymanie, kopie zapasowe i obsługę poczty. Rozszerzone ikony Lucide to praktyczna oszczędność, jeśli i tak używasz tej biblioteki.

**Link:** [opendesk](https://tailwindweekly.com/r/427fe141?m=b0a7958e-574c-478b-add6-36056b98c876)
