---
title: "Jak znaleźć wzorce błędów w śladach aplikacji AI: analiza błędów przed budową evali"
excerpt: "Antaripa Saha i Shreya Shankar pokazują, jak czytać ślady aplikacji AI, grupować uwagi w kategorie błędów i dopiero potem decydować, które z nich warto mierzyć."
publishedAt: "2026-12-22"
slug: "wzorce-bledow-w-sladach-ai-analiza-bledow-evals"
hashtags: "#decodingai #ai #llm #testing #engineering #workflow #generated #pl"
source_pattern: "Decoding AI"
---

## Jak znaleźć wzorce błędów w śladach aplikacji AI

**TLDR:** Autorka opisuje, jak przed napisaniem jakiegokolwiek evala przeczytać własne ślady aplikacji, zapisać uwagi i pogrupować je w kategorie błędów. Claude pomaga w grupowaniu i wyszukiwaniu podobnych przypadków, ale to człowiek decyduje, co jest błędem.

**Summary:** Punktem wyjścia jest prosty eksperyment. Autorka poprosiła Claude'a o ocenę 33 artykułów wygenerowanych przez jej asystenta pisania. Claude zauważył, że prawie połowa tekstów zaczyna się od osobistej anegdoty, a co piąty od tej samej frazy. Raport wyglądał rozsądnie, ale jednym z zarzutów był powtarzalny głos, czyli dokładnie to, czego autorka chce: żeby wszystkie teksty brzmiały jak ona. Claude potrafi wskazać różnice, lecz nie wie, które uznajesz za błędy i które naprawiłbyś najpierw.

Jest też problem z powtarzalnością. Jeśli po poprawkach poprosisz model o kolejną ocenę i dany zarzut zniknie, nie wiesz, czy go naprawiłeś, czy model po prostu zajął się czymś innym. Dlatego autorka chce zdefiniować błąd, zapisać kilka przykładów i sprawdzać je po każdej zmianie w aplikacji. Żeby do tego dojść, trzeba najpierw samemu czytać dane.

W tym celu napisała skill dla agenta kodującego, który ogląda dane, rozpoznaje ich strukturę i buduje aplikację do przeglądania. Dla asystenta pisania to czytelny widok artykułu z zaznaczaniem fragmentów i komentarzami na marginesie, a dla agenta wsparcia klienta byłaby to rozmowa z wynikami wywołań narzędzi. Pierwsza wersja działała po niecałych pięciu minutach. Z 33 artykułów agent wybiera 21 do czytania. Początkowo używał embeddingów i k-means, ale embeddingi grupują po temacie, a autorkę interesuje styl, więc teraz agent sam proponuje cechy, takie jak liczba nagłówków, długość zdań czy interpunkcja.

Czytając, autorka zapisuje to, co zauważa, bez z góry ustalonych kategorii. W metodologii badań jakościowych to otwarte kodowanie. Zaznaczyła dwukropki, urwane zdania typu "Honestly underrated" i konstrukcję "to nie X, to Y". Potem następuje kodowanie osiowe, czyli nazwanie kategorii i opisanie, co jest w niej porażką. Claude robi pierwsze grupowanie w tle, a autorka sprawdza, czy podział ma sens. Po dwóch artykułach miała już pomysły na poprawę promptu systemowego, o którym wcześniej nie pomyślała.

Ważny wątek to wracanie do przeczytanych tekstów. Przy trzecim artykule zauważyła nadużywanie słowa "matters" i po powrocie znalazła je w nagłówku, który już wcześniej przeczytała. Badacze nazywają to dryfem kryteriów: żeby ocenić wynik, trzeba mieć pojęcie o tym, co dobre, ale samo ocenianie to pojęcie kształtuje. Claude przydaje się tu do szukania w już przeczytanych tekstach miejsc podobnych do nowo zgłoszonego problemu. Autorka zrezygnowała natomiast z tego, by model sam proponował nowe kategorie błędów, bo traciła czas na ocenianie jego gustu.

Na końcu przychodzi priorytetyzacja i budowa evaluatorów. Zmyślony cytat w jednym artykule jest groźniejszy niż słowo "matters" w każdym. Poziom starań zależy od tego, kto używa aplikacji, i warto z góry rozpisać najgorsze scenariusze, na przykład ujawnienie informacji off the record przez narzędzie dla dziennikarzy. Proste kontrole, jak liczba słów czy nagłówek ze słowem "matters", załatwia kod. Konstrukcję kontrastową ocenia LLM jako sędzia, a jego pracę sprawdza się na oznaczonych danych podzielonych na zbiór deweloperski i testowy, bo dostrajanie promptu na tych samych przykładach zawyża wynik.

**Key takeaways:**
- Zanim zbudujesz evala, przeczytaj własne ślady i zapisz uwagi, a kategorie błędów wyprowadź z tych notatek.
- Agent kodujący świetnie nadaje się do zbudowania własnego narzędzia do przeglądu danych i do wyszukiwania podobnych przypadków, ale nie do decydowania, co jest błędem.
- Kryteria oceny zmieniają się w trakcie czytania, więc wracaj do wcześniej ocenionych przykładów.
- Wybór błędów do mierzenia zależy od ryzyka dla użytkownika, a sędzię LLM waliduj na osobnym zbiorze testowym.

**Why do I care:** Większość zespołów, które znam, zaczyna od dashboardu z gotowymi metrykami i dopiero potem zastanawia się, co one mierzą. Ten tekst odwraca kolejność i słusznie. Jako architekt dostaję z niego praktyczny argument, że niewielkie, własne narzędzie do przeglądu śladów jest tańsze niż zakup kolejnej platformy do obserwowalności. Autorka nie rozważa jednak jednej rzeczy. Cała metoda opiera się na jednym recenzencie z wyrobionym gustem, a w zespole kilku osób kategorie błędów będą się różnić i ktoś musi je uzgodnić. Przykład z asystentem pisania jest też wygodny, bo autorka sama jest użytkownikiem, a w produktach dla klientów nikt nie czyta śladów za nich.

**Link:** [How to Find Failure Patterns in Your AI Traces](https://www.decodingai.com/p/failure-patterns-in-ai-traces)
