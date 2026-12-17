---
title: "Remix: komponent Portal, demo sklepu z płytami i nagłówki odpowiedzi w RSC"
excerpt: "Numer 49 newslettera Remix pokazuje komponent Portal w Remix 3, rozbudowane demo record-store oraz nowe API do ustawiania nagłówków w React Router RSC."
publishedAt: "2026-12-16"
slug: "remix-portal-record-store-rsc-response-headers"
hashtags: "#remixrun #react #webdev #remix #react-router #server-components #view-transitions #generated #pl"
source_pattern: "Remix newsletter"
---

## Komponent Portal w remix/component

**TLDR:** Biblioteka remix/component dostała Portal, czyli komponent renderujący dzieci do document.body albo do wskazanego elementu. Pozwala to wyjść z przycinania i kontekstu stosu ancestora, ale ma kilka istotnych ograniczeń po stronie serwera.

**Summary:** Remix 3 opiera model komponentów na domknięciach. Stan to zwykłe zmienne, a ponowne renderowanie wywołujesz ręcznie przez handle.update(). W tym modelu Portal jest naturalnym uzupełnieniem. Domyślnie wrzuca swoje dzieci do document.body, dzięki czemu modale, powiadomienia czy podpowiedzi nie są obcinane przez overflow rodzica ani uwięzione w jego kontekście warstw.

Można też wskazać inny kontener w tym samym dokumencie. Dokumentacja pokazuje wzorzec, w którym element docelowy łapie się przez mixin ref, a Portal renderuje się dopiero, gdy ten element już istnieje. To wymaga dodatkowego wywołania aktualizacji, więc nie jest to tak gładkie, jak w Reakcie.

Najciekawsze są szczegóły zachowania. Zdarzenia DOM bubblują przez przodków miejsca docelowego, a nie miejsca w drzewie komponentów. Dziedziczenie stylów, przynależność do formularza i nawigacja klawiaturą też idą za docelowym DOM. Portal zmienia tylko umiejscowienie, więc pozycjonowanie i zachowanie trzeba dopisać samemu. Na serwerze nie renderuje nic, a dzieci pojawiają się w przeglądarce dopiero w trakcie hydracji wewnątrz client entry.

**Key takeaways:**
- Portal domyślnie renderuje do document.body, a opcjonalnie do wskazanego elementu HTML.
- Zdarzenia, style dziedziczone i obsługa formularzy podążają za docelowym DOM, nie za miejscem w drzewie komponentów.
- Po stronie serwera Portal nic nie renderuje, treść pojawia się po hydracji w client entry.

**Why do I care:** Dokumentacja nie mówi o tym wprost, ale brak renderu po stronie serwera oznacza, że treść w Portalu nie trafi do HTML-a i nie pomoże SEO ani dostępności bez JavaScriptu. Dla kogoś, kto buduje system projektowy na Remix 3, to ważna uwaga przy modalach i dropdownach. Dobrze, że zachowanie bubblowania opisano jawnie, bo to zwykle źródło zagadkowych błędów przy migracji z Reacta.

**Link:** [remix/component | Remix Docs](https://docs.remix.run/api/component/#portals)

## Demo record-store: ramki, prefetch i optymistyczny UI

**TLDR:** Repozytorium Remix zawiera pełny sklep internetowy z płytami winylowymi, który pokazuje konwencje Remix 3 w praktyce. Najciekawsze są ramki, czyli frames, prefetching i obsługa mutacji koszyka działająca także bez JavaScriptu.

**Summary:** Demo to kompletna aplikacja: przeglądanie katalogu 50 fikcyjnych płyt z lat dziewięćdziesiątych, koszyk, zamówienia, konto klienta i panel administracyjny. Dane trzymane są w SQLite z typowanymi definicjami tabel, migracjami i seedami, a zamówienie tworzy się razem z pozycjami w jednej transakcji. Strony renderują się na serwerze, a interakcje dochodzą tam, gdzie mają sens.

Najbardziej pouczająca jest część o ramkach. Każda ramka ma stały adres źródłowy, na przykład elementy koszyka ładują się z jednego URL-a, a mutacje nie zmieniają ani tego adresu, ani adresu dokumentu. Metody HTTP wybierają handlery: GET renderuje, PATCH zmienia ilość, DELETE usuwa, POST przywraca zapisaną ilość. Ulepszone formularze przechwytują wysłanie i przeładowują ramkę, a ten sam handler zwraca fragment HTML albo przekierowanie 303, zależnie od tego, czy żądanie przyszło z JavaScriptu. Dzięki temu logika mutacji istnieje w jednym miejscu, a koszyk działa także bez skryptów.

Linki w nagłówku prefetchują się po najechaniu lub fokusie, a szczegóły albumów, gdy link wchodzi w viewport. Odpowiedzi ramek można cache'ować przez 30 sekund jako prywatne, a mutacje koszyka zmieniają cookie sesji, co unieważnia wcześniej zbuforowany HTML. Usunięcie pozycji skraca wiersz do przycisku Cofnij na dwie sekundy, z poprawnym przeniesieniem fokusu. Przejścia widoku animują tylko okładkę albumu, a reszta strony robi cross-fade, z zachowaniem preferencji ograniczonego ruchu.

**Key takeaways:**
- Mutacje i odczyty współdzielą jeden adres ramki, a metody HTTP rozdzielają handlery.
- Ten sam handler obsługuje wersję z JavaScriptem i bez niego, różni się tylko forma odpowiedzi.
- Cache 30 sekund dla ramek, prefetch na intencję i View Transitions są zbudowane na standardowych API przeglądarki.

**Why do I care:** To pokazuje, jak autorzy sami piszą aplikację w Remix 3. Jako architekt patrzę na koszt. Kolejka prefetchu, menedżer żądań ramek i maszyny stanów przycisków to dużo kodu własnego, a demo nie mówi, ile z tego powinno trafić do biblioteki. Warto przeczytać przed oceną, czy zespół udźwignie taki model utrzymaniowo.

**Link:** [remix/demos/record-store](https://github.com/remix-run/remix/tree/9e2ac05c6eac8f03412eccb53afe242147154e29/demos/record-store#frames)

## React Router 8.5.4: nagłówki i status odpowiedzi w funkcjach serwerowych RSC

**TLDR:** React Router 8.5.4 dodaje niestabilne API unstable_responseHeaders i unstable_responseStatus dla trybów RSC. Rozwiązuje to problem ustawiania ciasteczek i kodów 4xx z funkcji serwerowych bez przekierowania.

**Summary:** Funkcje serwerowe w Reactcie nie zwracają obiektu Response, więc dotąd nie było sensownego sposobu, by ustawić cookie albo zwrócić błąd walidacji ze statusem 400 bez redirectu. Wydanie z 9 grudnia wprowadza dwie funkcje, które ustawiają nagłówki i status odpowiedzi tworzonej przez router. Ta sama odpowiedź niesie też odświeżony interfejs po rewalidacji, więc nie potrzeba dodatkowego żądania.

Przewodnik po RSC opisuje szczegóły. Set-Cookie jest zawsze dopisywany, nie nadpisywany. Nagłówków zarządzanych przez router, jak Content-Type czy Location, ustawić nie można, a próba zapisu po utworzeniu odpowiedzi rzuca wyjątek, także w trakcie renderowania komponentów serwerowych. Status nie działa dla przekierowań i błędów, bo tam obowiązuje status błędu. Ważne ostrzeżenie dotyczy bezpieczeństwa: każda funkcja serwerowa to publiczny endpoint, więc nie wolno polegać na middleware do autoryzacji, a walidację wejścia trzeba robić samemu. Dokumentacja przypomina też, że całe wsparcie RSC jest eksperymentalne i może się łamać w wersjach minor i patch.

**Key takeaways:**
- Dwa nowe, niestabilne API pozwalają ustawić nagłówki i status z funkcji serwerowych, loaderów, akcji i middleware.
- Nagłówki zarządzane przez router są zablokowane, a zapis po utworzeniu odpowiedzi kończy się wyjątkiem.
- Funkcje serwerowe są publicznymi endpointami i wymagają własnej kontroli dostępu.

**Why do I care:** Brakowało tego od początku, bo bez cookie nie zrobisz sensownie motywu, sesji ani zgód. Ale prefiks unstable i ostrzeżenie o łamiących zmianach w patchach mówią jasno, że na produkcji trzeba pilnować notatek wydań. Najbardziej praktyczna lekcja jest bezpieczeństwa: jeśli zespół przesiada się na funkcje serwerowe, warto od razu ustalić zasadę, że autoryzacja żyje w samej funkcji, a nie w middleware trasy.

**Link:** [React Server Components | React Router](https://reactrouter.com/how-to/react-server-components#setting-response-headers-and-status)
