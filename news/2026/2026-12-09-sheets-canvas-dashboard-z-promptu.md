---
title: "Sheets canvas w Google Sheets: dashboard z promptu, ale z haczykiem przy udostępnianiu"
excerpt: "Gemini potrafi zamienić arkusz Google Sheets w interaktywny dashboard, który sam się aktualizuje, a autorka testuje to na własnym logu wzrostu publiczności."
publishedAt: "2026-12-08"
slug: "sheets-canvas-dashboard-z-promptu"
hashtags: "#techtiff #ai #productivity #devtools #workflow #generated #pl"
source_pattern: "TechTiff"
---

## Turn Your Google Sheets Into Custom Dashboards with Sheets Canvas

**TLDR:** Google dodał do Gemini w Arkuszach funkcję Sheets canvas, która z jednego promptu buduje interaktywny dashboard na bazie danych z arkusza. Dashboard czyta i zapisuje dane w tym samym arkuszu, a kolejne prompty zmieniają układ, wykresy i styl.

**Summary:** Autorka wzięła swój arkusz z logiem wzrostu publiczności na różnych platformach i dała Gemini prosty prompt, żeby stworzył dashboard. Pierwsza wersja miała linię trendu dla każdej platformy, kafelki ze wzrostami i log migawek, a wszystko czytało dane bezpośrednio z arkusza. Potem poprosiła o wykres kołowy z podziałem odbiorców na platformy, a na końcu zmieniła czcionkę na bezszeryfową i dobrała własną paletę kolorów.

Całość działa tak, że w arkuszu na komputerze wybiera się z menu Gemini opcję utworzenia canvasu i opisuje, co chce się zobaczyć. Każdy canvas to osobna zakładka w tym samym skoroszycie. Panel boczny Gemini trzyma całą historię promptów, więc widać, która prośba wprowadziła jaką zmianę, a można też rozwinąć rozumowanie modelu przed napisaniem następnego polecenia. Dashboard potrafi też mieć formularz, który dopisuje nowy wiersz do arkusza, na przykład przycisk do wpisania aktualnej liczby obserwujących. Zmiana w jednym miejscu od razu pojawia się w drugim.

Autorka podaje też praktyczny przykład z wydatkami. Wystarczy arkusz z kolumnami data, karta, sprzedawca, kwota i kategoria, a potem kolejne prompty o wydatkach na kartę w bieżącym miesiącu, rankingu sprzedawców, sumie narastającej czy osobnym wykresie subskrypcji. Jedna uwaga techniczna jest cenna. Nazwy kategorii muszą być identyczne w arkuszu i w każdym skrócie, który do niego pisze, bo inaczej Gemini uzna ten sam typ zakupu za dwie różne kategorie.

Najciekawsza jest część o udostępnianiu. Link do canvasu ma te same uprawnienia co arkusz. Opcja publikacji tworzy osobny link z własnymi ustawieniami odbiorców, a widzowie dostają interaktywny dashboard tylko do odczytu, bez dostępu do arkusza. Jest też automatyczna ponowna publikacja przy zmianach. Autorka zaznacza na końcu, że arkusz pozostaje prywatny, ale osoby oglądające opublikowany canvas mogą mieć dostęp do danych, które za nim stoją. Tego zdania nie należy przegapić. Funkcja jest dostępna w planach Workspace lub Google AI, a na koncie osobistym w ograniczonym zakresie.

Tekst jest w gruncie rzeczy ciepłą recenzją produktu i to widać. Autorka testuje funkcję na jednym, prostym arkuszu, więc nie wiemy nic o tym, co się dzieje przy dużych zbiorach, danych w wielu zakładkach czy formułach, które Gemini musiałby zrozumieć. Brakuje też odpowiedzi na pytanie, jak powtarzalne są wyniki. Ten sam prompt może dać inny dashboard następnego dnia, a nikt nie mówi, jak to wersjonować albo przeglądać.

**Key takeaways:**
- Sheets canvas buduje dashboard z promptu i trzyma go jako osobną zakładkę w arkuszu.
- Dashboard czyta i zapisuje do arkusza, w tym przez formularz do wpisywania nowych danych.
- Opublikowany canvas ma osobny link i jest tylko do odczytu, ale może ujawniać dane źródłowe.
- Spójne nazwy kategorii w arkuszu i skrótach to warunek poprawnych agregacji.

**Why do I care:** To jest głównie historia o produktywności i narzędziach biznesowych, ale deweloper powinien ją znać, bo zespoły produktowe zaczną budować takie dashboardy zamiast prosić nas o mały panel administracyjny. Ucieszy mnie mniej pracy przy prostych raportach. Martwi mnie za to model uprawnień, bo "tylko do odczytu" i "bez dostępu do arkusza" nie znaczą, że dane są bezpieczne. Przed wpuszczeniem tego do firmy sprawdziłbym, co dokładnie widzi odbiorca opublikowanego canvasu.

**Link:** [Turn Your Google Sheets Into Custom Dashboards with Sheets Canvas](https://techtiff.substack.com/p/google-sheets-canvas-dashboard)
