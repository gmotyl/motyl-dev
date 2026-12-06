---
title: "Tailwind Weekly #242: testy dostępności nie nadążają za AI, customizowany select w CSS i dźwięki przycisków"
excerpt: "Dlaczego testowanie dostępności zostaje w tyle za budowaniem z AI, jak działa appearance: base-select oraz które narzędzia z numeru 242 warto zobaczyć."
publishedAt: "2026-12-05"
slug: "tailwind-weekly-242-testy-dostepnosci-ai-select-css-tailscan"
hashtags: "#tailwindweekly #tailwindcss #css #accessibility #testing #ai #generated #pl"
source_pattern: "Tailwind Weekly"
---

## Testy dostępności nie nadążają za budowaniem z AI

**TLDR:** Według raportu Level Access AI przyspieszyło planowanie, design i development, ale tylko 30% respondentów widzi szybsze testowanie. Andrew Chung radzi wpiąć ludzką ocenę w trzy miejsca, które zespół i tak ma: handoff, pull request i review.

**Summary:** Autor bierze za punkt wyjścia raport Level Access z 2026 roku, w którym zapytano ponad 2500 osób, gdzie AI skraca im pracę w cyklu wytwarzania oprogramowania. Planowanie przyspieszyło u 58% badanych, design u 61%, development u 51%. Testy i QA tylko u 30%. Wychodzi z tego dwie prędkości: build leci, a walidacja jedzie jak dotąd. Do tego WebAIM policzył, że liczba automatycznie wykrywanych błędów na stronie głównej wzrosła w rok z 51 do 56,1, czyli o 10,1%. Jako możliwą przyczynę wskazano kod pisany z pomocą AI.

Najciekawszy wniosek dotyczy firm, które poprawiają się we wszystkich metrykach dostępności. Używają AI w podobnym stopniu jak reszta. Różni je dojrzałość otoczenia: szkolenia, komunikacja i kultura dostępności. W dojrzałych programach prawie sześć razy częściej mówi się, że AI pomaga priorytetyzować problemy. Autor uczciwie zaznacza, że to ankieta, więc widać korelację, a nie przyczynę.

Praktyczna rada jest trójstopniowa. Najpierw znajdź problemy blisko miejsca tworzenia, czyli opisz w handoffie kolejność fokusu, nazwy dostępne i stany, i zapisz to tam, gdzie czyta model: w komponentach design systemu, plikach z regułami agenta i szablonach promptów. Potem napraw je, gdy kontekst jest świeży, z poprawką od AI traktowaną jak szkic, bo asystent optymalizuje pod zielony wynik testu, a nie pod dobre doświadczenie. Na końcu zostaw dowód: test regresyjny razem z poprawką i krótką notkę w PR, co sprawdzono i jakim czytnikiem ekranu. Narzędzia takie jak eslint-plugin-jsx-a11y, Pa11y, Lighthouse CI czy axe-core robią przegląd, ale to człowiek ocenia, czy rozwijane menu działa z klawiatury.

**Key takeaways:**
- Testy to wąskie gardło, bo AI przyspieszyło budowanie, a walidację znacznie mniej.
- Przewagę mają zespoły z dojrzałą praktyką dostępności, a nie te, które po prostu używają więcej AI.
- Każde sprawdzenie powinno mieć właściciela i zostawiać ślad w PR oraz teście regresyjnym.

**Why do I care:** Autor to osoba z firmy sprzedającej narzędzia do dostępności, więc dane są wygodne dla jego oferty, a ankieta nie dowodzi przyczyny. Mimo to wzorzec znam z własnych projektów: PR-y z AI przychodzą szybciej, niż ktokolwiek zdąży je przeczytać, więc automatyczna bramka w CI przestaje być dodatkiem. Zabrakło mi liczby, ile realnie kosztuje ręczny test z czytnikiem ekranu. Bez niej "zadbaj o ludzką ocenę" brzmi jak apel, a nie plan.

**Link:** [AI Sped Up The Build: How Can Accessibility Testing Keep Up?](https://www.smashingmagazine.com/2026/11/ai-sped-up-build-how-can-accessibility-testing-keep-up/)

## Select stylowany w CSS dzięki appearance: base-select

**TLDR:** Od Chrome 135 element select można stylować w całości przez właściwość appearance z wartością base-select. Opcje mogą zawierać obrazki i SVG, a lista otwiera się w top layer i jest pozycjonowana przez anchor.

**Summary:** Adam Argyle opisuje coś, na co frontendowcy czekali latami. Po ustawieniu base-select przeglądarka zmienia sposób parsowania zawartości selecta, wystawia jego wewnętrzne części i stany oraz daje minimalny wygląd pod dalsze dopasowanie. Do tej pory obrazek lub SVG wewnątrz opcji był po prostu wycinany z DOM. Teraz zostaje, a każdy element da się wymienić, ostylować i animować.

Jest też cena. Select przestaje wychodzić poza obszar okna przeglądarki, nie uruchamia natywnych kontrolek mobilnych systemów i nie przyjmuje już szerokości najdłuższej opcji. Zmiana parsera niesie ryzyko dla istniejących stron, więc Chrome trzyma funkcję za eksperymentem Finch, który pozwala ją awaryjnie wyłączyć. Interfejsy JavaScript się nie zmieniają, ale jeśli wkładasz do opcji bogaty HTML, sprawdź wartości wybranej opcji, bo zmieniła się logika wyznaczania tekstu. Jeśli używasz atrybutu value, nic ci nie grozi. Starsze przeglądarki dostają zwykły select, więc nic się nie psuje.

**Key takeaways:**
- Wystarczy jedna właściwość CSS, żeby odblokować stylowanie selecta i bogate opcje.
- Tracisz natywny picker na telefonach i automatyczną szerokość.
- W przeglądarkach bez wsparcia komponent wraca do zwykłego wyglądu.

**Why do I care:** To jedna z rzeczy, za które do tej pory płaciliśmy biblioteką komponentów z własnym comboboxem i całym długiem dostępności. Natywny element z klawiaturą i czytnikami ekranu w pakiecie to realna oszczędność. Artykuł jest jednak z marca 2025, więc brakuje w nim aktualnej mapy wsparcia w Safari i Firefoksie. Zanim wyrzucisz bibliotekę, sprawdź to u siebie, a utratę natywnego pickera na mobile policz jako koszt UX.

**Link:** [The select element can now be customized with CSS](https://developer.chrome.com/blog/a-customizable-select?hl=en)

## Narzędzia z numeru 242

**TLDR:** Tailscan to inspektor klas Tailwinda w przeglądarce, a Button Sounds daje ponad 50 darmowych dźwięków kliknięć. Do tego kilka drobnych narzędzi, w tym microlighter oparty na CSS Custom Highlight API.

**Summary:** Tailscan to rozszerzenie do Chrome i przeglądarek na Chromium, w którym zmieniasz klasy i od razu widzisz efekt. Możesz też podejrzeć klasy za dowolnym komponentem na cudzej stronie i dodać klasę lub wariant z własnej konfiguracji, nawet taki, który został wycięty przy purge. Wersja 3 dodaje AI: opisujesz zmianę po angielsku, a narzędzie dobiera klasy. Tailscan Core kosztuje 79 dolarów jednorazowo na trzy urządzenia, a wariant z AI 15 dolarów miesięcznie przy płatności rocznej.

Button Sounds to darmowy zestaw ponad 50 dźwięków kliknięć i przełączników, nagranych profesjonalnie i dystrybuowanych przez npm. Jeśli przyciski wydają się płaskie, delikatny dźwięk przy naciśnięciu zmienia odczucie, choć zadbałbym o to, żeby dało się go wyłączyć. W numerze jest też Coding in Public o CSS Anchor Positioning, z wątkami fallbacków position-try i współpracy z Popover API. Z drobnych rzeczy: microlighter Dave'a Ruperta, czyli kolorowanie składni bez zależności, około 2 KiB z 37 językami ładowanymi na żądanie, oraz RenderPixels do generowania grafik OG przez MCP.

**Key takeaways:**
- Tailscan przyspiesza strojenie klas w devtools, ale wersja z AI jest płatna miesięcznie.
- Button Sounds to gotowy zestaw dźwięków z npm.
- Microlighter koloruje kod przez CSS Custom Highlight API, bez dodatkowego DOM.

**Why do I care:** Tailscan oszczędzi czas, jeśli dużo siedzisz w devtools, ale pamiętaj, że zmiany w przeglądarce i tak musisz przepisać do kodu. Dźwięki przycisków to rzecz marginalna i łatwo ją zrobić źle dla użytkowników biur otwartych. Za to microlighter jest wart uwagi, bo pokazuje, że kolorowanie składni da się zrobić bez dokładania węzłów do DOM.

**Link:** [Tailwind Weekly #242](https://tailwindweekly.com/issue-242/)
