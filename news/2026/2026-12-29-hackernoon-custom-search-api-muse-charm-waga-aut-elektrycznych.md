---
title: "Koniec Google Custom Search API, brelok Mety za 299 dolarów i waga aut elektrycznych"
excerpt: "Przegląd HackerNoon o migracji z wyszukiwarkowego API przed 1 stycznia 2027, sensie noszenia osobnego gadżetu AI i kompromisach w bateriach samochodów."
publishedAt: "2026-12-29"
slug: "hackernoon-custom-search-api-muse-charm-waga-aut-elektrycznych"
hashtags: "#HackerNoon #ai #backend #architecture #rest #agents #llm #security #mobile #generated #pl"
source_pattern: "HackerNoon"
---

## Google wyłącza Custom Search JSON API. Dokąd się przenieść

**TLDR:** Custom Search JSON API jest zamknięte dla nowych klientów, a obecni mają czas do 1 stycznia 2027, czyli zostały trzy dni. Microsoft wyłączył Bing Search API już w sierpniu 2025, a żaden z oficjalnych następców nie jest prostą podmianą adresu.

**Summary:** Jeżeli gdzieś w waszym backendzie siedzi zapytanie do Custom Search z kluczem i identyfikatorem wyszukiwarki, to jest ostatni moment. Google proponuje w zamian rozwiązanie do przeszukiwania wybranych witryn, do 50 domen. W sprawie przeszukiwania całego internetu każe się kontaktować. Autor zwraca uwagę, że Google nie napisało, co stary klucz zwróci po wyznaczonej dacie. Radzi założyć, że przestanie działać tego samego dnia, i ja bym zrobił tak samo.

Po stronie Microsoftu są dwie drogi i obie wymagają Azure. Grounding with Bing Search oddaje gotową odpowiedź napisaną przez model, z cytatami, bez surowych wyników, za 14 dolarów za tysiąc transakcji plus tokeny. Web IQ zwraca uporządkowane wyniki za 7 dolarów, ale warunki zabraniają ich przechowywania i cache'owania. Ten drugi punkt łatwo przeoczyć, a potrafi wywrócić architekturę aplikacji, która zapisuje wyniki w bazie.

Poza tym są dostawcy zwracający stronę wyników Google albo Bing jako JSON, na przykład SerpApi, DataForSEO, Serper i cloro. Brave ma własny indeks za 5 dolarów za tysiąc, a Exa, Tavily i You.com podają tekst pod model językowy. Migracja to zwykle inne uwierzytelnianie i inne nazwy pól w odpowiedzi. Autor przypomina też, że wyniki Google i Bing mocno się różnią. W małej próbie pięciu zapytań pierwsze strony miały średnio 4 wspólne domeny na 10, więc monitoring pozycji w Bing potrzebuje źródła z Bing.

Teraz najważniejsze zastrzeżenie. Tekst napisał dostawca cloro i sam to ujawnia. W jego benchmarku na 824 pytaniach wymagających kilku kroków cloro z AI Overview od Google odpowiedziało poprawnie na 79,1 procent, Exa na 48,9, a SerpApi na niecałe 8. SerpApi zwraca jednak AI Overview dopiero w drugim zapytaniu, a test pozwalał na jedno. Autor o tym pisze, ale taka reguła sprzyja jego produktowi. Oceniał też ten sam model, który odpowiadał. A cloro było w tym teście najwolniejsze, z medianą prawie 8 sekund.

Czego mi brakuje? Ryzyka prawnego. Usługi oddające wyniki Google zbierają je ze strony wyszukiwarki, a w grudniu 2025 Google pozwał za to SerpApi. Przed wyborem dostawcy sprawdziłbym, jak ta sprawa stoi. Ceny też trzeba zweryfikować samemu, bo tekst nosi datę 15 grudnia, a przy DataForSEO przywołuje już zmiany z późniejszych dni.

**Key takeaways:**
- Custom Search JSON API kończy się dla obecnych klientów 1 stycznia 2027.
- Oficjalny następca od Google obsługuje do 50 wskazanych domen i nie zastępuje wyszukiwania w całym internecie.
- Warunki Web IQ i Grounding with Bing zabraniają przechowywania wyników.
- Benchmark pochodzi od jednego z porównywanych dostawców.

**Why do I care:** To zwykle jest ta integracja, o której nikt nie pamięta, bo działa od lat w jakimś endpoincie wyszukiwarki na stronie albo w narzędziu agenta. Przeszukałbym dzisiaj repozytoria i zmienne środowiskowe. Potem schowałbym dostawcę za własnym interfejsem z jednym formatem wyniku, żeby frontend nie znał cudzych nazw pól. Dwa wyłączone oficjalne API w półtora roku to dla mnie wystarczający argument, żeby następnej zmiany też się spodziewać. Jeśli potrzebujesz tylko szukać po własnej dokumentacji, rozważyłbym zwykły indeks u siebie, o którym autor nie wspomina.

**Link:** [Google Is Retiring Its Custom Search API. Where Do Developers Go Next?](https://hackernoon.com/google-is-retiring-its-custom-search-api-where-do-developers-go-next)

## Muse Charm, czyli po co mi drugie urządzenie do tego samego agenta

**TLDR:** Autor uważa, że brelok Mety za 299 dolarów nie robi nic lepiej niż skrót do aplikacji w telefonie. Przewiduje, że sam agent Muse może odnieść sukces, a gadżet przepadnie.

**Summary:** O samym urządzeniu było już w grudniu głośno, więc przypomnę tylko tyle, że to breloczek z małym ekranem, dwiema kamerami i 5G, przez który rozmawia się z agentem Mety. Ciekawsza jest argumentacja. Autor ma od dwóch lat jedno kryterium: osobne urządzenie musi być lepsze od aplikacji na smartfonie. Charm oblewa je na komunikacji. Na małym ekranie trudno sprawdzić, co agent zrozumiał, albo przeczytać dłuższą odpowiedź drugi raz, a jedynym wejściem jest głos.

Przytacza też cudze testy. Recenzentka The Verge uznała pomoc ze skrzynką mailową za zaskakująco przydatną, ale co dzień traciła połączenie, a przy szukaniu leasingu auta CAPTCHA odesłała ją do telefonu. Ostatecznie radziła zostać przy aplikacji. WIRED dał urządzeniu 3 na 10. W cenie jest rok łączności 5G od Verizon, a o kosztach w drugim roku nic nie wiadomo.

Mocniejszy wątek to dane. Deklaracje w App Store obejmują między innymi historię przeglądania, lokalizację, dane finansowe i informacje o zdrowiu, a trenowanie AI jest domyślnie włączone. Autor cytuje raport bezpieczeństwa Mety, według którego niewłaściwe ujawnienia danych pojawiły się w 78 procentach testów, wobec 5 procent dla GPT-5.4 i 25 procent dla Gemini 3.1 Pro. Te liczby brzmią fatalnie, ale tekst nie mówi, co dokładnie testowano, więc nie przenosiłbym ich wprost na codzienne użycie. Zarabiać Meta chce na prowizjach od zakupów u partnerów, czyli doradca ma interes w tym, co ci poleci.

Słabość tekstu widzę taką, że autor wygląda na kogoś, kto breloka sam nie używał i opiera się na recenzjach oraz drobnym druku. Nie mówi też, jaka sprzedaż oznaczałaby porażkę, więc prognozę trudno będzie rozliczyć. Pomija ludzi, dla których wyjęcie telefonu jest realnym kłopotem, na przykład przy pracy rękami albo przy problemach ze wzrokiem czy motoryką. Sam przyznaje natomiast, że zmieniłby zdanie, gdyby sprzęt był darmowym dodatkiem do abonamentu, który ludzie już płacą.

**Key takeaways:**
- Według autora aplikacja na telefonie lub zegarku jest szybsza i wygodniejsza niż osobny brelok.
- Problemy z zaufaniem do Mety w sprawie danych podważają sens urządzenia od pierwszego dnia.
- Autor przesuwa swoją prognozę popularności gadżetów AI na 2028 rok.

**Why do I care:** To bardziej historia o produkcie niż o kodzie, ale jeden wniosek biorę do siebie. Jeśli projektujesz interfejs agenta, użytkownik musi widzieć, co agent zrozumiał i co zaraz zrobi, i musi móc to poprawić bez mówienia na głos w tramwaju. Zwykły czat w przeglądarce daje na to miejsce, o ile go nie zepsujemy. Przy doradzaniu firmie zapytałbym też o uprawnienia: agent z dostępem do skrzynki i płatności to decyzja o bezpieczeństwie, niezależnie od tego, czy siedzi w breloku, czy w aplikacji.

**Link:** [Meta’s Muse Charm Is a $299 Exercise in Redundancy](https://hackernoon.com/metas-muse-charm-is-a-$299-exercise-in-redundancy)

## Dlaczego auta elektryczne tyle ważą

**TLDR:** Elektryki są ciężkie głównie przez baterie, które mają dużo mniejszą gęstość energii niż benzyna. Mniejsza bateria to mniejsza masa, ale też mniejszy zasięg, a kupujący oczekują dziś około 300 mil na jednym ładowaniu.

**Summary:** To pierwsza część cyklu i czyta się ją jak dobry opis kompromisu inżynierskiego. Silnik elektryczny zamienia na ruch 77 do 82 procent energii, a spalinowy od 12 do 30. Mimo to przewaga benzyny w ilości energii na kilogram jest tak duża, że trzeba składać setki albo tysiące ogniw. Starszy pakiet 85 kWh w Tesla Model S waży około 545 kilogramów, mniej więcej jedną czwartą auta. W elektrycznym Hummerze sama bateria to ponad 1300 kilogramów, więcej niż cała bazowa Honda Civic.

Do ogniw dochodzi wszystko, co ma je utrzymać przy życiu. Grafitowa anoda puchnie przy ładowaniu nawet o 10 procent, więc potrzebne są przekładki i płyty dociskowe. Przegrzanie grozi niekontrolowaną reakcją cieplną, stąd chłodzenie i bariery między ogniwami. Pakiet leży nisko w podłodze, co pomaga w stabilności, ale wymaga solidnej obudowy przeciw kamieniom, wodzie i uderzeniom.

Nadzieją są baterie ze stałym elektrolitem, które mogłyby dać ten sam zasięg przy mniejszej masie. Na razie są drogie i trudne w produkcji, więc autor nie podaje terminu i słusznie. Odrzuca też tezę, że ciężkie elektryki zniszczą mosty, a resztę sporu o drogi i bezpieczeństwo zostawia na kolejny odcinek.

Jedna rzecz mi się tu nie zgadza. Autor pisze, że Hummer bez baterii nadal ważyłby 7000 funtów. Z jego własnych liczb wynika 9063 minus 2923, czyli 6140 funtów, około 2800 kilogramów. Teza zostaje, rachunek do poprawki. Porównanie pakietu baterii z samym silnikiem Camry też przesadza różnicę, bo pomija resztę układu napędowego i paliwo. Brakuje mi również pytania, czy gęstsza sieć szybkich ładowarek nie pozwoliłaby po prostu kupować mniejszych baterii.

**Key takeaways:**
- Masa elektryków wynika głównie z baterii oraz z elementów, które ją chronią i chłodzą.
- Kupujący wybierają zasięg pod najdłuższą trasę, choć większość codziennych przejazdów jest krótka.
- Lżejsze baterie ze stałym elektrolitem nie mają jeszcze pewnego terminu.

**Why do I care:** To nie jest temat frontendowy i nie będę udawał, że jest. Widzę w nim jednak znajomy mechanizm: projektujemy pod rzadki przypadek skrajny, a koszt płacimy codziennie. Tak samo wygląda paczka JavaScript z biblioteką dołączoną dla jednego ekranu, który odwiedza garstka ludzi. W przeglądarce możemy taki kawałek doładować później, czego z baterią w aucie zrobić się łatwo nie da.

**Link:** [The Weight Problem With Electric Vehicles](https://hackernoon.com/the-weight-problem-with-electric-vehicles)
