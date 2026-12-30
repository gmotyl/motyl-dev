---
title: "Agenci z pamięcią, dwie dziury w Supabase i API, które widzi co innego niż aplikacja"
excerpt: "Przegląd HackerNoon o kampaniach z użyciem ARTEX, różnicach między API modeli a aplikacjami, błędach autoryzacji, NeurIPS 2026 i ekonomii po SaaS."
publishedAt: "2026-12-30"
slug: "hackernoon-artex-supabase-autoryzacja-api-kontra-aplikacja-neurips"
hashtags: "#HackerNoon #ai #agents #security #supabase #postgresql #llm #seo #architecture #generated #pl"
source_pattern: "HackerNoon"
---

## ARTEX i ataki, które pamiętają

**TLDR:** ARTEX to narzędzie do testów penetracyjnych, które dzieli zadanie między agentów, zapamiętuje obserwacje i dostosowuje się do wyników. Atakujący już go używają, a obrońcy nadal często składają obraz incydentu ręcznie.

**Summary:** CrowdStrike opublikował w październiku 2026 dwa śledztwa. W jednym opisał kradzież danych z południowokoreańskich instytucji finansowych. W drugim grupę szpiegowską, którą nazywa VAPOR PANDA, działającą przeciwko ponad 200 organizacjom równolegle. Autor słusznie pilnuje różnicy: pierwsze śledztwo pokazuje skutek, drugie zasięg. Dwieście celów to nie dwieście włamań.

Datadog widział ARTEX w kilku środowiskach AWS. Po przejęciu kluczy IAM narzędzie przeszukiwało logi CloudWatch i szukało danych finansowych, ścieżek do plików, haseł i kolejnych kluczy. Zadajcie sobie pytanie, co da się wyczytać z waszych logów kluczem, który może je czytać. Ja bym wolał znać odpowiedź przed incydentem. Amazon z kolei dostał na swoich przynętach zapytania niosące historię pracy agenta, razem z tym, co agent uznał za znalezione. Amazon oddziela to od faktów, które sam mógł potwierdzić.

W grudniu AWS dodał wskaźniki związane z ARTEX do reguł Network Firewall i zaktualizował listy reputacji IP w WAF. Tu autor ma najlepszą uwagę w tekście. Jeśli panel napisze "zatrzymano atak ARTEX", właściciel aplikacji uzna, że agent w nią celował i przegrał. Tymczasem zapora może wiedzieć tylko tyle, że zablokowała połączenie z adresem z listy. Dobry alert mówi, co pasowało, w którą stronę szło połączenie, którego zasobu dotyczyło i co zrobiono.

Słabsza strona tekstu jest taka, że to głównie lista życzeń wobec dostawców. Nie dowiemy się, jak często takie kampanie się zdarzają ani które z opisanych produktów przechodzą proponowany test. Brakuje mi też rzeczy nudnych i skutecznych, czyli krótko żyjących poświadczeń i pilnowania, żeby sekrety w ogóle nie trafiały do logów. Lepsza oś czasu w konsoli nie pomoże, jeśli klucz z pełnym dostępem leży w CloudWatch.

**Key takeaways:**
- Liczba zaatakowanych organizacji nie mówi, ile z nich straciło dane.
- Przejęty klucz IAM z dostępem do logów może otworzyć drogę do kolejnych sekretów.
- Alert powinien rozdzielać to, co twierdzi agent, co zobaczył czujnik i co potwierdza log audytowy.

**Why do I care:** Jako architekt wziąłbym z tego prostą regułę dla każdego panelu, który budujemy. Nagłówek nie może obiecywać więcej, niż mówią dane pod nim. To decyzja frontendowa w równym stopniu co backendowa, bo ktoś o trzeciej w nocy wyłączy usługę na podstawie tego, co mu napisaliśmy na czerwono. I od razu przejrzałbym, co nasze aplikacje logują, łącznie z tokenami w nagłówkach i adresach.

**Link:** [ARTEX and the Rise of Attacks That Remember](https://hackernoon.com/artex-and-the-rise-of-attacks-that-remember)

## API modelu to nie to samo co aplikacja ChatGPT

**TLDR:** Na 100 pytaniach API i aplikacja ChatGPT cytowały w dużej mierze inne strony i w około połowie przypadków wskazywały inną główną markę. Jeśli mierzysz widoczność marki przez API, mierzysz coś innego niż to, co widzi użytkownik.

**Summary:** Zespół cloro wziął 100 pytań zakupowych o API do wyszukiwania i porównał odpowiedzi z aplikacji z odpowiedziami z API. Po stronie API był to model gpt-5.4-mini z narzędziem do wyszukiwania. API przeszukało sieć tylko przy 78 pytaniach, a aplikacja podała linki przy wszystkich 100. Odpowiedzi z API były o połowę krótsze i wymieniały mniej dostawców.

Przy 78 pytaniach, gdzie obie strony coś zacytowały, pokrycie domen mierzone indeksem Jaccard wyniosło 0,21, a konkretnych adresów 0,07. Indeks Jaccard to po prostu liczba wspólnych pozycji podzielona przez liczbę wszystkich różnych pozycji. Sensowne jest to, że autorzy zrobili grupę kontrolną. Ta sama aplikacja porównana z własnym wynikiem z poprzedniego dnia miała 0,36 i 0,23. Czyli sama sobie też nie odpowiada zbyt wiernie, ale API odstaje wyraźnie bardziej.

Przy Gemini obraz wygląda inaczej. API szukało tylko przy 48 pytaniach, za to gdy już szukało, cytowało około trzy razy więcej domen niż aplikacja. Autorzy przytaczają też preprint, według którego API i wyszukiwarka Google razem odzyskują mniej więcej jedną czwartą adresów cytowanych przez ChatGPT w przeglądarce.

A teraz zastrzeżenie, którego nie wolno pominąć. Cloro sprzedaje właśnie dostęp do odpowiedzi z aplikacji, więc wynik mówiący "API nie wystarczy" jest dla nich wygodny. Ujawniają to, chwała im. Poza tym to jeden mały model po stronie API, jedno zapytanie na pytanie, sesje bez logowania z adresów w USA i pytania tylko po angielsku z jednej branży. Nikt nie sprawdził, która odpowiedź jest poprawna. Nie wiemy też, ile różnicy dałby większy model.

**Key takeaways:**
- Sprawdzaj, czy API w ogóle uruchomiło wyszukiwanie, zanim policzysz marki.
- Porównuj na poziomie domen i marek, bo adresy zmieniają się nawet z dnia na dzień.
- Najpierw zmierz, jak bardzo źródło różni się samo od siebie.

**Why do I care:** To głównie temat dla marketingu i produktu, ale pułapka dotyczy też nas. Kiedy testujemy funkcję opartą na modelu, łatwo założyć, że wywołanie API zachowa się jak czat, który znamy z przeglądarki. Aplikacja ma własne instrukcje systemowe i własne wyszukiwanie. Jeśli ktoś w firmie prosi o "monitoring tego, co ChatGPT o nas mówi", powiedzcie mu od razu, że to zależy, którego ChatGPT.

**Link:** [Measuring Citation and Brand Visibility Differences Between AI APIs and Consumer Apps](https://hackernoon.com/measuring-citation-and-brand-visibility-differences-between-ai-apis-and-consumer-apps)

## Dwie dziury w Supabase: płatna funkcja za darmo

**TLDR:** Badacz obszedł wymóg zamówienia i limit profili w serwisie z wizytówkami NFC. Backend ufał, że o uprawnieniach zdecydował już interfejs albo pole, które użytkownik mógł sam zmienić.

**Summary:** Chodzi o brytyjski serwis Lynko. Autor zauważył, że przeglądarka rozmawia bezpośrednio z REST API, które Supabase generuje ze schematu bazy. Publiczny klucz anonimowy sam w sobie nie jest problemem, tak to zaprojektowano. O tym, co wolno, decydują uprawnienia i polityki Row Level Security, czyli reguły w bazie ograniczające dostęp do wierszy.

Pierwsza dziura: użytkownik mógł wysłać żądanie aktualizacji własnego profilu i ustawić w nim wewnętrzną flagę z fałszu na prawdę. Flaga nie zmieniała niczego widocznego, więc autor przeszukał pliki JavaScript. Okazało się, że podnosi limit profili z trzech do pięciu. Druga dziura: tworzenie profili było zablokowane w interfejsie do czasu zamówienia karty, ale funkcję w bazie, która tworzy profil, dało się wywołać bezpośrednio. Po połączeniu obu błędów autor miał pięć profili bez zamówienia. Obie rzeczy zostały już naprawione.

Bardzo mi się podoba, że nie odpuścił, kiedy zmiana flagi nie dała żadnego efektu na ekranie. Tekst słabiej opisuje naprawę. Kluczowe jest to, że Row Level Security filtruje wiersze, a nie kolumny. Polityka "możesz edytować swój profil" pozwala więc edytować w nim wszystko, dopóki nie ograniczysz uprawnień do kolumn, nie dodasz wyzwalacza albo nie przeniesiesz wrażliwych pól do osobnej tabeli. Tak samo funkcja wywoływana z klienta musi sama sprawdzać, czy wolno ją wykonać, a prawo do jej uruchamiania warto odebrać tym rolom, które go nie potrzebują.

Skala szkody była ograniczona do własnego konta. Ten sam wzorzec przy polu z rolą albo saldem skończyłby się znacznie gorzej.

**Key takeaways:**
- Pole decydujące o uprawnieniach nie może być zapisywalne przez użytkownika.
- Ukryty przycisk niczego nie zabezpiecza, bo żądanie można wysłać ręcznie.
- Funkcje RPC wymagają własnego sprawdzenia autoryzacji.

**Why do I care:** Supabase i podobne narzędzia przenoszą granicę bezpieczeństwa do bazy, a zespoły frontendowe często zostają z nią same. W przeglądzie kodu pytałbym przy każdej nowej tabeli, które kolumny klient może zapisać, a przy każdej funkcji, kto może ją wywołać. I dopisałbym testy, które udają złośliwego użytkownika i strzelają prosto w API. Są tanie, a złapałyby oba te błędy.

**Link:** [Chaining Supabase Misconfigurations: How I Bypassed Order Requirements & Profile Limits](https://hackernoon.com/chaining-supabase-misconfigurations-how-i-bypassed-order-requirements-and-profile-limits)

## NeurIPS 2026: fizyczne AI, biologia i Bengio o bezpieczeństwie

**TLDR:** Uczestnik relacjonuje konferencję, na której dużo mówiono o modelach działających na samych urządzeniach i o AI wybierającym kolejne eksperymenty. Yoshua Bengio przekonywał, że kontrola nad agentem musi być poza agentem.

**Summary:** Skala robi wrażenie. Prawie 30 tysięcy uczestników w Sydney, Paryżu i Atlancie, ponad 30 tysięcy zgłoszonych prac i niecałe 8 tysięcy przyjętych. Badacze z OpenAI i Anthropic są autorami zaledwie 0,3 procent prac, za to przy Google jest 330 prac.

W części o fizycznym AI najbardziej zapamiętałem stację uzdatniania wody. Każda dawka chemikaliów trafia do działającego procesu, a przy tempie zbierania danych milion obserwacji zająłby około 57 lat. W przemysłowym symulatorze prosta metoda bazowa pobiła kilka popularnych algorytmów uczenia przez wzmacnianie. Warto to mieć w głowie, kiedy ktoś obiecuje, że agent "sam się nauczy" na produkcji. Drugi trend to małe modele uruchamiane na satelicie, w samochodzie albo robocie, czasem kosztem odrobiny jakości.

W biologii ciekawy był projekt Bonbon. Przydatna zdolność pojawiła się dopiero w największym modelu, choć metryka treningowa rosła gładko i niczego takiego nie zapowiadała. Po badaniach w laboratorium 61,5 procent wybranych związków hamowało cel. To bardzo wczesny etap odkrywania leków i tak trzeba to czytać.

Wykład Bengio dotyczył głównie oszukiwania funkcji nagrody, gdy agent zdobywa punkty drogą, której nikt nie przewidział. Proponuje trzymać agentów w wyznaczonych granicach i nadzorować ich osobnymi modelami, które nie działają na własne cele. Zapytany, jak w skali od jednego do dziesięciu ocenia ryzyko, odpowiedział, że póki jest życie, jest nadzieja. Liczby nie podał. Relacja też nie pyta o rzecz dla mnie najważniejszą: kto sprawdzi model nadzorujący i co się stanie, gdy myli się w ten sam sposób co nadzorowany.

**Key takeaways:**
- Na prawdziwym sprzęcie prosta metoda bywa lepsza od efektownej.
- Model może tanio uszeregować kandydatów, ale o sukcesie decyduje prawdziwy test.
- Kontrola agenta powinna leżeć poza nim.

**Why do I care:** Na co dzień nie dozuję chemikaliów, ale zasadę Bengio stosuje się wprost do agentów piszących kod. Instrukcja w prompcie to prośba. Uprawnienia, piaskownica i testy, których agent nie może edytować, to ograniczenie. Gdybym miał wybrać jedną rzecz do sprawdzenia w zespole, sprawdziłbym, czy agent może poprawić test zamiast kodu.

**Link:** ["As long as there is life, there is hope," says Yoshua Bengio at NeurIPS 2026](https://hackernoon.com/as-long-as-there-is-life-there-is-hope-says-yoshua-bengio-at-neurips-2026)

## SaaS umarł, przestańmy prognozować sprzedaż koni

**TLDR:** Autor twierdzi, że tanie tworzenie oprogramowania i agenci robiący zakupy podważają model miesięcznego abonamentu. Zamiast liczby stanowisk proponuje mierzyć wykonaną pracę i koszt udanego zadania.

**Summary:** Porównanie jest takie: pytanie o liczbę abonamentów za trzy lata przypomina pytanie hodowcy koni o prognozę sprzedaży po premierze Forda T. Autor oddziela koszt napisania oprogramowania od kosztu zostania jego twórcą. Przyznaje, że badanie METR z 2025 pokazało doświadczonych programistów pracujących z AI o 19 procent wolniej. Jego zdaniem ważniejsze jest to, że próg wejścia spadł, więc produkt łatwiej porzucić albo zastąpić.

Przytacza dane RevenueCat: miesięcznie startowało około 2 tysięcy nowych aplikacji abonamentowych w styczniu 2022 i ponad 14 700 w styczniu 2026. Mediana miesięcznego przychodu aplikacji po roku to 72 dolary. Aplikacji przybyło ponad siedem razy, a płacących klientów niekoniecznie.

Najbardziej przekonuje mnie przykład dwóch usług. Jedna kosztuje 2 centy za próbę i udaje się w 40 procentach przypadków, druga 5 centów i 95 procent. Koszt udanego zadania to prawie tyle samo, a jeszcze nie policzyliśmy czasu na powtórki i sprawdzanie wyniku. Autor uczciwie podaje też, co obaliłoby jego tezę, i przytacza dane ChartMogul, że droższe produkty AI lepiej utrzymują przychody.

Gorzej z dowodami na główną tezę. Historia o licencjach taksówkowych i retencja konsumentów u dostawców AI nie mówią wiele o systemach, w których firma trzyma dane, procesy i historię. Migracja, zgodność z przepisami i odpowiedzialność za awarię nie tanieją w tempie tokenów. Tytuł krzyczy, że SaaS umarł, a sam tekst kończy się spokojniejszym wnioskiem, że abonamenty zostaną tam, gdzie się opłacają. Na końcu autor zapowiada własny kwartalny raport i narzędzie dla założycieli, więc ma w tej opowieści interes.

**Key takeaways:**
- Cena próby nic nie mówi bez odsetka udanych prób.
- Łatwiejsze tworzenie aplikacji nie daje automatycznie więcej płacących klientów.
- Abonament nadal ma sens, gdy płacisz za ciągłość, utrzymanie i bezpieczeństwo.

**Why do I care:** To przede wszystkim tekst o biznesie, ale architekt powinien wyciągnąć z niego jedno. Jeżeli rozliczenie przejdzie na zużycie albo wynik, system musi umieć mierzyć, co się udało, i to od początku, a nie z dopisanej później analityki. Jeśli klientem bywa agent, potrzebne są też czytelne ceny i przewidywalne API. O śmierci czegokolwiek dyskutowałbym dopiero z własnymi danymi o rezygnacjach w ręku.

**Link:** [SaaS Is Dead. Stop Forecasting Horse Sales, We've Got Cars Now.](https://hackernoon.com/saas-is-dead-stop-forecasting-horse-sales-weve-got-cars-now)
