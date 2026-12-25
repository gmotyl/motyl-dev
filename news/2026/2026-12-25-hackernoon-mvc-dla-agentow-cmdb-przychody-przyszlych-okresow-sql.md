---
title: "MVC dla agentów, porządek w CMDB i przychody przyszłych okresów w SQL"
excerpt: "Przegląd HackerNoon o granicach architektury dla agentów kodujących, jakości danych konfiguracyjnych pod modele językowe i modelowaniu przychodów przyszłych okresów w SQL."
publishedAt: "2026-12-25"
slug: "hackernoon-mvc-dla-agentow-cmdb-przychody-przyszlych-okresow-sql"
hashtags: "#HackerNoon #architecture #ai #agents #llm #swift #database #security #generated #pl"
source_pattern: "HackerNoon"
---

## Agenci bez spaghetti, czyli powrót do MVC

**TLDR:** Autor budował aplikację na iOS z asystentem w Xcode i ciągle dostawał kod, w którym każda gałąź inaczej trzymała stan. Pomogło ścisłe MVC, foldery nazwane po warstwach i kilka plików Markdown z regułami w repozytorium.

**Summary:** Początek był świetny. Widoki powstawały w kilka minut, przyciski działały. Kłopoty zaczęły się przy poprawkach do menu, bo asystent nie pamiętał logiki stanu napisanej dziesięć minut wcześniej i naprawiając jeden przycisk psuł drugi. Autor dołożył więc osobną gałąź na każdą funkcję. To izolowało pracę do dnia scalania. Wtedy wyszło, że w jednej gałęzi wybrany element menu siedzi w widoku, w drugiej we współdzielonym obiekcie, a w trzeciej ktoś go przekazuje z ręki do ręki. Gałęzie nie dawały agentom wspólnego obrazu aplikacji.

Rozwiązaniem okazał się stary, dobry podział na model, widok i kontroler. Model trzyma dane i reguły biznesowe, widok tylko pokazuje, a kontroler łączy jedno z drugim i nie rysuje niczego sam. Pomysł pochodzi od Trygve Reenskauga z Xerox PARC z końca lat siedemdziesiątych. Autor spisał granice w pliku ARCHITECTURE.md na samej górze projektu, ułożył foldery tak, żeby ścieżka pliku mówiła, jaką ma rolę, a w AGENTS.md lub CLAUDE.md dodał jedno zdanie, że przed zmianą kodu trzeba te reguły przeczytać. W poleceniu dla agenta wskazuje konkretne pliki, zabrania dotykać sąsiednich warstw, przypomina o wcześniej zbudowanych funkcjach i każe najpierw przedstawić plan.

Ciekawy jest wątek bezpieczeństwa, bo autor na co dzień zajmuje się zgodnością w tej dziedzinie. Pliki z instrukcjami dla agentów traktuje jak cel ataku, ponieważ zatruty AGENTS.md w sklonowanym repozytorium może po cichu kazać agentowi zrobić coś, o co nikt nie prosił. Radzi więc przeglądać ich zmiany jak kod i chronić je przez CODEOWNERS. Ostrzega też przed zmyślonymi pakietami, których nazwy napastnicy rejestrują ze złośliwą zawartością.

Uczciwie przyznaje, że to nie zrobiło z modelu seniora. Agent nadal czasem próbował przemycić logikę do widoku. Zmieniło się to, że szkody zostawały w jednym kontrolerze lub widoku i sprzątanie zajmowało pięć minut zamiast popołudnia.

**Key takeaways:**
- Osobne gałęzie izolują zmiany, ale nie uzgadniają założeń o tym, gdzie mieszka stan.
- Reguły architektury powinny leżeć w repozytorium i trafić na main, zanim powstaną gałęzie.
- Po zmianach agenta warto przez pół minuty sprawdzić, czy widok nie liczy, a model nie wie nic o przyciskach.

**Why do I care:** Diagnoza jest trafna i dotyczy też Reacta czy Angulara. Agent bez wyraźnych granic wymyśli je sobie na nowo w każdej sesji. Słabsze jest to, co autor nazywa najmniejszymi uprawnieniami. Zdanie "nie ruszaj modelu" w poleceniu to prośba, a agent nadal ma dostęp do każdego pliku. Jeśli granica ma obowiązywać, musi ją pilnować coś wykonywalnego, czyli podział na moduły, reguła lintera na zabronione importy albo sprawdzenie w CI. O tym w tekście nie ma ani słowa. Brakuje też liczb i pytania, co się dzieje, gdy kontrolery puchną, a to w iOS znana choroba tego wzorca. Sam wybór MVC wydaje mi się drugorzędny. Zadziałało zapewne to, że autor w końcu jakąś architekturę spisał.

**Link:** [Multi-Agent Coding Without Spaghetti: Bring Back MVC](https://hackernoon.com/multi-agent-coding-without-spaghetti-bring-back-mvc)

## Porządek w danych, zanim model zacznie o nich opowiadać

**TLDR:** Asystent AI oparty o bazę konfiguracji (CMDB) powie z pełnym przekonaniem nieprawdę, jeśli w bazie są duplikaty i przeterminowane rekordy. Autor twierdzi, że o prawdziwości odpowiedzi decyduje stara robota przy identyfikacji, uzgadnianiu i cyklu życia rekordów, a nie kolejny model.

**Summary:** Tekst otwiera przykład, który łatwo sobie wyobrazić. Pytasz chatbota, co przestanie działać po awarii wirtualnego adresu IP. Wyszukiwanie trafia na zduplikowany wpis bez żadnych powiązań i słyszysz, że żadna usługa na tym nie polega. Drugi wpis tego samego urządzenia, ten właściwy, w ogóle nie został pobrany. Autor ma za sobą ponad szesnaście lat pracy przy architekturze danych konfiguracyjnych, w środowiskach sięgających półtora miliarda elementów, i ten wzorzec widzi w kółko.

Przez porządek w danych rozumie prosty test dla pojedynczego rekordu. Czy to właściwy element, czy jest aktualny, czy ma właściciela i czy można go uznać za dowód. Sypie się to na kilka sposobów. Słabe reguły identyfikacji tworzą dwa wpisy dla jednego sprzętu. Automatyczne wykrywanie, importy i ręczne poprawki kłócą się o te same pola i wygrywa czasem złe źródło. Serwer oznaczony jako zainstalowany od jedenastu miesięcy nie został przez nic zauważony, a model uznaje go za działający.

Stawka rośnie, gdy agent dostaje prawo zapisu. Autor opisuje ćwiczenie, w którym ktoś prosi o wycofanie wszystkiego, czego nie widziano od dziewięćdziesięciu dni. Jeśli dwa rekordy z tym samym numerem inwentarzowym nigdy nie zostały scalone, połowa klasy zostaje oznaczona jako wycofana, a monitoring dalej alarmuje z tych maszyn. Zdaniem autora mocniejszy model tu nie pomoże, bo przy sprzecznych danych wygładzi odpowiedź i zabrzmi jeszcze pewniej.

Zalecenia są praktyczne. Zacząć od konkretnego pytania zamiast wrzucać całą bazę do indeksu. Najpierw scalić duplikaty, potem budować embeddingi. Rekordy wycofane trzymać w osobnym, oznaczonym zbiorze, a przeterminowane obniżać w wynikach. Tam, gdzie da się zadać zapytanie strukturalne, nie zastępować go wyszukiwaniem po podobieństwie. Zapis zawsze puszczać przez zatwierdzenie i zapisywać, który rekord uzasadnił każdą odpowiedź.

**Key takeaways:**
- Duplikaty trzeba usunąć przed indeksowaniem, bo inaczej model cytuje zły węzeł.
- Odczyt może być luźniejszy, ale każda zmiana stanu lub właściciela potrzebuje reguł i zatwierdzenia.
- Jeśli nie umiesz wskazać rekordu stojącego za odpowiedzią, nie zaudytujesz jej.

**Why do I care:** Zamień CMDB na dokumentację, katalog komponentów albo stary wiki i masz opis prawie każdego RAG-a, jaki budują dziś zespoły frontendowe. Spór o model jest przyjemniejszy niż sprzątanie, więc wszyscy spierają się o model. Autor słusznie woli zwykłe zapytanie od wyszukiwania wektorowego tam, gdzie pytanie ma ścisłą odpowiedź. Omija jednak koszt. Kto przez lata będzie ręcznie poświadczał rekordy i co zrobi firma, w której nikt tego nie chce robić? Nie pokazuje też, jak często te błędy się zdarzają, ani o ile spadają po porządkach. A wskaźniki jakości rekordów też liczą jakieś reguły, które mogą być błędne.

**Link:** [Data Sanity in the Age of AI](https://hackernoon.com/data-sanity-in-the-age-of-ai)

## Przychody przyszłych okresów dla ludzi spoza księgowości

**TLDR:** Klient płaci 120 tysięcy dolarów z góry za rok usługi, a przychód w styczniu to 10 tysięcy. Reszta jest zobowiązaniem, bo usługa nie została jeszcze dostarczona, i autor pokazuje, jak to policzyć w SQL.

**Summary:** Każda umowa abonamentowa daje trzy różne strumienie liczb. Bookings to wartość kontraktu liczona w chwili podpisania. Billings to wystawione faktury, które zależą od warunków płatności. Revenue to przychód zarobiony w miarę świadczenia usługi, w prostym przypadku rozłożony równo na miesiące. Przychody przyszłych okresów to bieżąca różnica między tym, co zafakturowano, a tym, co już zarobiono.

Model jest krótki. Jeden widok rozpisuje każdą umowę na miesięczne porcje przychodu, drugi generuje faktury roczne lub kwartalne, a końcowe zapytanie sumuje oba narastająco i pokazuje saldo na koniec każdego miesiąca. Składnia wygląda na DuckDB. Na trzech przykładowych umowach dobrze widać, że płatność roczna z góry tworzy duże saldo i dużo gotówki na początku, a kwartalna trzyma gotówkę blisko przychodu.

Z tego wynika kilka rzeczy dla zespołów sprzedaży. Nacisk na płatność roczną poprawia przepływy pieniężne, nie przychód. Rekordowy kwartał sprzedaży i płaski przychód mogą być prawdą jednocześnie. Nagły spadek salda bez zakończonej umowy sugeruje, że jakaś faktura nie wyszła. Autor zaznacza, że prawdziwe zasady według ASC 606 i IFRS 15 są bardziej złożone i że takim modelem nie zamyka się ksiąg.

Warto jednak przeliczyć jego przykład. Twierdzi, że w grudniu na saldzie zostają trzy miesiące umowy Cobalt i jeden miesiąc umowy Birch. Saldo wynosi 40 tysięcy, trzy miesiące Cobalt to 30 tysięcy, a miesiąc Birch to tylko 5 tysięcy. Zostają więc dwa miesiące Birch, styczeń i luty z faktury grudniowej. Tabela jest dobra, opis pod nią nie. Zapytanie fakturujące ma też ukrytą pułapkę. Zawsze nalicza pełny kwartał albo rok, więc umowa na osiemnaście miesięcy płatna rocznie dostałaby faktury za dwadzieścia cztery.

**Key takeaways:**
- Faktura, gotówka i przychód to osobne liczby i w raporcie trzeba powiedzieć, o której mowa.
- Saldo przychodów przyszłych okresów to gotowa prognoza na bazie podpisanych umów.
- Przed użyciem tego SQL trzeba obsłużyć ostatni, niepełny okres rozliczeniowy.

**Why do I care:** To bardziej temat biznesowy, ale programista piszący panel rozliczeniowy albo integrację z płatnościami prędzej czy później dostanie pytanie, czemu liczby na wykresie nie zgadzają się z finansami. Lubię ten tekst za mały zakres i kod, który da się sprawdzić ręcznie. Właśnie dlatego widać błędy. Brakuje testów na niepełne okresy, rezygnacje w trakcie umowy, zwroty i waluty, a to tam zaczynają się prawdziwe kłopoty. Pole wyświetlane w interfejsie jako "przychód" powinno mieć definicję uzgodnioną z finansami, zanim ktoś podejmie na jego podstawie decyzję.

**Link:** [Deferred Revenue for People Who Aren't Accountants](https://hackernoon.com/deferred-revenue-for-people-who-arent-accountants)
