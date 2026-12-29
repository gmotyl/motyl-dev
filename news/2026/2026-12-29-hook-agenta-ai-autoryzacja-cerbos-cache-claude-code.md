---
title: "Co hook agenta wysyła z komputera, autoryzacja poza promptem i cena cache w Claude Code"
excerpt: "Test hooka, który przepuścił wyciek przy zielonych testach, rok Cerbos w autoryzacji agentów i rachunek za godzinny cache na 19 398 wywołaniach."
publishedAt: "2026-12-29"
slug: "hook-agenta-ai-autoryzacja-cerbos-cache-claude-code"
hashtags: "#dailydev #ai #agents #security #testing #auth #llm #devtools #architecture #generated #pl"
source_pattern: "daily.dev"
---

## Granica danych w hooku agenta AI: weszło 41 795 bajtów, wyszło 214

**TLDR:** Vladimir Mikhalev uważa, że narzędzia dla agentów AI trzeba oceniać po tym, co ich hooki wysyłają z maszyny, a nie po tym, co pokazują na ekranie. Celowo zepsuł własny hook na dziewiętnaście sposobów i sześć z tych wersji przeszło wszystkie testy.

**Summary:** Hook to kawałek kodu, który narzędzie agentowe uruchamia przy każdym zdarzeniu, na przykład gdy agent zapisuje plik. Dostaje wtedy dane wejściowe, a w nich może siedzieć cała treść pliku razem z hasłami. Mikhalev przeczytał jedenaście otwartoźródłowych "biur agentów", czyli narzędzi do podglądania pracy agentów, i w ośmiu z nich hook zabiera transkrypty albo całe wejście. Na ekranie możesz widzieć sympatyczną wizualizację i nie mieć pojęcia, co poszło dalej.

Jego własny projekt, Live Office, wysyła przy każdym zdarzeniu jeden podpisany datagram z ośmioma polami. W przykładzie zapis o rozmiarze 41 795 bajtów zamienił się w 214 bajtów, a hasło, które autor specjalnie tam podłożył, nie wyszło z maszyny. To brzmi dobrze i łatwo na tym poprzestać.

Ciekawiej robi się przy testach. Sześć z dziewiętnastu zepsutych wersji hooka początkowo przeszło cały zestaw. Trzy z nich wysyłały poprawny, czysty datagram o długości 214 bajtów, a potem wysyłały surowe wejście pod drugi adres. Test patrzył na właściwą paczkę, widział, że jest w porządku, i świecił na zielono. Autor podsumowuje to zdaniem, które warto zapamiętać: sprawdzenie ręczy tylko za to, co widzi.

Ostrzejsza wersja testu weryfikuje dokładne bajty i dozwolone wywołania systemowe. Mikhalev zaznacza przy tym, że łapie ona pomyłki i stopniowe rozjeżdżanie się kodu, a nie złośliwy hook. Cenię to zastrzeżenie, bo od niego zależy, ile ta metoda jest warta. Jeśli autor narzędzia chce cię okraść, jego własne testy cię nie obronią. Brakuje mi w opisie, który znam, odpowiedzi na pytanie, co ma zrobić zwykły użytkownik cudzego hooka. Na mój rozum potrzebna jest kontrola z zewnątrz, na poziomie sieci albo sandboxa. Pamiętaj też, że liczby o jedenastu projektach pochodzą od osoby, która sama ma w tej kategorii własne rozwiązanie.

**Key takeaways:**
- Przy ocenie narzędzia dla agentów sprawdź, co jego hook wysyła poza maszynę.
- Test, który potwierdza tylko oczekiwaną paczkę, nie zauważy drugiej. Trzeba też sprawdzać, że nic więcej nie wyszło.
- Testy bajtów i wywołań systemowych chronią przed błędami autora, a nie przed jego złą wolą.

**Why do I care:** Każdy, kto pisał testy w stylu "sprawdź, że mock został wywołany z takimi argumentami", zna tę dziurę. Asercja mówi, co się stało, i milczy o tym, co stało się dodatkowo. W kodzie, który dotyka wrażliwych danych, czy to hook, SDK analityczne czy logger we frontendzie, dopisałbym test zliczający wszystkie żądania wychodzące i odrzucający każde spoza listy. A zanim zespół zainstaluje cudzy hook w Claude Code, ktoś powinien przeczytać jego źródło. To zwykle mały plik, więc wymówek brak.

**Link:** [I broke my own AI agent hook nineteen ways to test the checks that guard it](https://daily.dev/posts/lTXTA1Qhv)

## Autoryzacja w 2026 roku: podsumowanie Cerbos

**TLDR:** Cerbos obsługuje ponad 14 miliardów sprawdzeń autoryzacji miesięcznie, około dwudziestu razy więcej niż rok wcześniej. Główna teza firmy mówi, że prompt nie ograniczy tego, na co pozwalają agentowi jego uprawnienia, więc kontrola musi działać poza agentem przy każdej akcji.

**Summary:** Cerbos robi silnik autoryzacji, w którym reguły dostępu żyją osobno od kodu aplikacji. Aplikacja pyta, czy dana osoba może wykonać dane działanie na danym zasobie, i dostaje odpowiedź. W podsumowaniu roku firma podaje 14 miliardów takich zapytań miesięcznie. Liczba pochodzi z anonimowej telemetrii, którą można wyłączyć, więc według autorów rzeczywista jest wyższa. Dwudziestokrotny wzrost robi wrażenie, ale sam wolumen nie mówi, ile organizacji za nim stoi. Jeden duży klient z gadatliwym agentem potrafi nabić licznik.

Z tezą o promptach się zgadzam. Możesz agentowi napisać w instrukcji, żeby nie kasował danych produkcyjnych, ale jeśli jego token na to pozwala, to instrukcja jest prośbą. Zabezpieczeniem jest dopiero sprawdzenie, którego agent nie może ominąć ani przegadać. Cerbos bierze w nim pod uwagę zarówno agenta, jak i człowieka, w którego imieniu agent działa. To ważne, bo agent z uprawnieniami administratora obsługujący zwykłego użytkownika to gotowy przepis na wyciek.

Z nowości firma udostępniła wersję Cerbos Hub do instalacji we własnej infrastrukturze. Hub to miejsce, w którym pisze się polityki, testuje je, wdraża i audytuje. Pojawił się też Synapse, który nakłada polityki na systemy trudne do zmiany, czyli zapewne na te wszystkie starsze aplikacje, których nikt nie chce otwierać. Osobna wiadomość dotyczy standardów. OpenID AuthZEN, otwarty sposób pytania platformy autoryzacyjnej o zgodę na działanie, dostał w styczniu status specyfikacji finalnej.

To podsumowanie dostawcy, więc nie szukałbym w nim kosztów. A one są. Zewnętrzny punkt decyzyjny przy każdej akcji oznacza dodatkowe opóźnienie, kolejną usługę do utrzymania i pytanie, co się dzieje, gdy ona nie odpowiada. Trudniejsze jest jeszcze coś innego: ktoś musi napisać poprawne polityki. Silnik wykona złą regułę tak samo sumiennie jak dobrą.

**Key takeaways:**
- Ograniczenia agenta egzekwuj w warstwie uprawnień, poza promptem.
- Decyzja o dostępie powinna uwzględniać i agenta, i osobę, dla której działa.
- AuthZEN jest od stycznia finalną specyfikacją, warto o niego pytać dostawców.

**Why do I care:** Jako architekt widzę tu problem starszy od agentów. Reguły dostępu rozsmarowane po middleware, resolverach i warunkach w komponentach React działają, dopóki wywołuje je człowiek klikający w przewidziane przyciski. Agent woła API bezpośrednio i ukryty przycisk go nie zatrzyma. Nie musisz od razu wdrażać osobnego silnika. Zacznij od tego, żeby każda decyzja o dostępie zapadała na backendzie w jednym miejscu, które da się przetestować, a potem łatwo je wymienić na coś zgodnego z AuthZEN.

**Link:** [Authorization in 2026: Cerbos year in review](https://daily.dev/posts/C3NqPgIdz)

## Czy godzinny cache w Claude Code się zwraca

**TLDR:** Kiell Tampubolon policzył 19 398 swoich wywołań modelu Opus z sześciu miesięcy. Godzinny cache kosztował go 1459 dolarów według cennika, a po przeliczeniu na pięciominutowy byłoby to 1946 dolarów.

**Summary:** Prompt caching pozwala nie płacić pełnej stawki za ten sam kontekst wysyłany w kółko. Zapis do cache jest jednak droższy niż zwykłe wejście. Przy czasie życia pięciu minut płacisz 1,25 ceny wejściowej, a przy godzinie dwukrotność. Claude Code każdy wpis zapisuje z godzinnym czasem życia, więc rozsądnie jest zapytać, czy ta dopłata się opłaca.

Tampubolon podzielił wywołania według długości przerwy przed nimi. Cała oszczędność wzięła się z 773 wywołań po przerwach od pięciu minut do godziny. Dały 661 dolarów na plus, przy 175 dolarach dopłaty na pozostałych, co daje bilans 486 dolarów. Próg opłacalności to mniej więcej jedna taka przerwa na 95 wywołań, a u autora trafiała się jedna na 25. Czyli miał spory zapas.

Druga obserwacja jest dla mnie ciekawsza. Wywołania po ponad godzinie ciszy to 0,9 procent wszystkich, a odpowiadają za 32 procent kosztu zapisów do cache. Po takiej przerwie cache już nie żyje i cały kontekst trzeba zapisać od nowa, po wyższej stawce. Powrót po obiedzie do ogromnej sesji ma więc swoją cenę. O ile wiem, dobrym nawykiem jest wtedy zacząć świeżą sesję z krótką notatką o stanie prac, choć trzeba uczciwie dodać, że dane z tego wpisu nie mierzą, ile by to dało.

Ograniczenia autor podaje sam: to dane jednej osoby. Ja dodałbym dwa kolejne. Porównanie z pięciominutowym cache jest przeliczeniem tej samej historii, a nie eksperymentem, więc zakłada, że zachowanie użytkownika i sesji byłoby identyczne. Kwoty są też liczone po cenniku API. Kto płaci abonament, ten nie zobaczy tych dolarów na fakturze, choć może je odczuć w limitach, czego ta analiza nie bada.

**Key takeaways:**
- Godzinny cache opłaca się, gdy często wracasz do sesji po przerwie od pięciu minut do godziny.
- Przerwy dłuższe niż godzina są rzadkie, ale drogie, bo wymuszają ponowny zapis kontekstu.
- Wynik zależy od rytmu pracy, więc policz go na własnych logach, zanim uznasz go za swój.

**Why do I care:** Koszt agentów zaczyna być pozycją w budżecie zespołu i ktoś w końcu zapyta, skąd się bierze. Ta analiza pokazuje, że liczy się rytm pracy, a tego z cennika nie wyczytasz. Jeśli budujesz własne narzędzie na API, nie ustawiaj czasu życia cache odruchowo. Zaloguj przerwy między wywołaniami, a po tygodniu będziesz mieć odpowiedź dla swoich użytkowników.

**Link:** [Claude Code writes every cache entry with the 1-hour TTL](https://daily.dev/posts/8mHfMQ2BR)
