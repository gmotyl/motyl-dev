---
title: "Agent kontra agent w rozliczeniach, nowe odciski palców w Claude Desktop i kłopoty z retencją danych"
excerpt: "Commure o agentach walczących z ubezpieczycielami oraz przegląd AI z 29 i 30 grudnia: prywatność u Anthropic, modele Qwen, kradzież kodu Gemini i badania o agentach."
publishedAt: "2026-12-31"
slug: "agent-kontra-agent-claude-desktop-fingerprinting-retencja-danych"
hashtags: "#Latent #ai #llm #agents #security #architecture #testing #open-source #devtools #generated #pl"
source_pattern: "Latent Space"
---

## Agent po jednej stronie, agent po drugiej

**TLDR:** Commure twierdzi, że jego agenci piszą i wysyłają około 70 procent odwołań do ubezpieczycieli. Po drugiej stronie telefonu też coraz częściej czeka agent.

**Summary:** Dhruv Parthasarathy, współzałożyciel i CTO Commure, opowiedział w podcaście Latent Space, jak wygląda dostawanie pieniędzy za leczenie w USA. Jego firma zaczynała jako Athelas, od urządzenia do domowego badania krwi z dopuszczeniem FDA. Potem pomagała lekarzom wystawiać za nie rachunki i odkryła, że rozliczenia są dużo większym problemem niż samo urządzenie.

Skala jest konkretna. Nawet w dobrze prowadzonych gabinetach od 15 do 20 procent roszczeń wraca za pierwszym razem z odmową. Ubezpieczyciel może mieć w umowie 20 dolarów za usługę, zapłacić 15 i czekać, czy ktoś to zauważy. Agenci Commure robią też około 90 procent sprawdzania decyzji w portalach płatników. Przy telefonach jest gorzej, bo niektóre umowy zakazują botów, a wykrycie może skończyć się wypowiedzeniem kontraktu.

Parthasarathy sam przyznaje, że siły są nadal mniej więcej wyrównane. Twierdzi, że prawdziwe pieniądze leżą w poprawnym przygotowaniu roszczenia od początku, a nie w automatyzowaniu późniejszej przepychanki. Brakuje mi w tej rozmowie pytania o pacjenta. Kiedy dwie armie agentów produkują odmowy i odwołania, ktoś płaci za moc obliczeniową i opóźnienia, a system wcale nie musi od tego stanieć. To także opowieść dostawcy narzędzia, więc liczby o skuteczności traktuję jak deklaracje.

**Key takeaways:**
- Automatyzacja po obu stronach sporu może tylko podnieść próg wejścia dla tych, którzy jej nie mają.
- Zapobieganie błędom przed wysłaniem roszczenia daje więcej niż walka po odmowie.

**Why do I care:** Jeśli budujesz agenta, który dzwoni albo klika w cudzym systemie, sprawdź najpierw regulamin drugiej strony. Zakaz botów potrafi wywrócić cały pomysł, a tego nie naprawisz lepszym promptem. Walidację danych przy wejściu formularza traktowałbym tu jako część produktu, nie dodatek.

**Link:** [How AI Agents are Transforming Healthcare, Latent Space z Dhruvem Parthasarathym](https://lspace.beehiiv.com/p/how-ai-agents-are-transforming-healthcare-dhruv-parthasarathy-commure)

## Szybciej, ale czy w dobrą stronę

**TLDR:** Commure spędza dziś więcej czasu na projektowaniu przed budową, bo z AI można bardzo szybko pobiec w złym kierunku. Firma trzyma też inżynierów pracujących bezpośrednio u klientów.

**Summary:** Parthasarathy przywołuje porównanie, które przypisuje Elonowi Muskowi. Każda osoba w zespole to strzałka, a zadaniem kierownika jest ustawić je w jedną stronę. AI wydłuża strzałki, więc źle ustawiona odjeżdża dalej. Prototyp powstaje w jeden dzień, dzięki czemu można obejrzeć pomysł w działaniu, zanim zespół się w niego zaangażuje. Role się przy tym rozmywają i frontendowiec robi także design system oraz backend.

Forward deployed engineers działają w Commure od co najmniej trzech lat. Prezes szpitala chce efektów z AI, ale nikt nie wie, co kupić, więc ktoś musi usiąść z ludźmi i znaleźć miejsce, gdzie to ma sens. Warunek jest taki, że rozwiązanie zrobione dla jednego klienta musi wrócić do platformy. Inaczej firma zamienia się w doradztwo.

Gość przewiduje też, że szpitale zmęczą się zbieraniem osobnych narzędzi i będą chciały jednej platformy, a firmy zbudowane na systemie Epic zaczną z nim konkurować. To wygodna prognoza dla kogoś, kto sprzedaje platformę. Nie usłyszałem, jak trudna jest migracja szpitala z systemu, w którym żyje od lat.

**Key takeaways:**
- Tańsze pisanie kodu podnosi koszt złej decyzji o kierunku.
- Praca u klienta ma sens, gdy jej wyniki stają się częścią produktu.

**Why do I care:** To opisuje mój codzienny problem z zespołami, które dostały agentów i zaczęły produkować więcej funkcji. Krótki dokument projektowy przed pierwszym promptem kosztuje godzinę, a wyrzucony tydzień pracy kosztuje tydzień. Szerszy zakres ról jest fajny, o ile ktoś nadal odpowiada za jakość każdej warstwy.

**Link:** [Rozmowa o zespole inżynierskim Commure, od 1:19:53](https://youtu.be/RlczppXDDs8?t=4793)

## Po Umber Finch przyszły Sift i Glistening Summit

**TLDR:** Po usunięciu modułu Umber Finch programiści opisali w Claude Desktop dwa kolejne mechanizmy zbierania odcisków urządzenia. To ustalenia z analizy kodu, częściowo bez potwierdzenia w ruchu sieciowym.

**Summary:** Pierwszy to Sift, zewnętrzny dostawca ochrony przed nadużyciami. Według relacji przesyła 77 lub 78 parametrów, w tym odciski audio i karty graficznej, na subdomenę Anthropic za pomocą obrazka o rozmiarze jeden na jeden piksel, jeszcze przed wysłaniem pierwszego promptu. Anthropic wymienia Sift na swojej stronie dla wszystkich produktów poza Claude for Government.

Drugi, nazwany Glistening Summit, wygląda na własny kod firmy. Korzysta z tego samego punktu końcowego co Umber Finch, czyta 23 cechy przeglądarki i urządzenia, a część logiki siedzi w zaszyfrowanym module WebAssembly. Osoba, która opisała go na Reddicie, zaznacza, że nie ma przechwyconych pakietów dowodzących wysłania danych.

Osobno ktoś ostrzegł, że sandbox do kodu w Claude odszyfrowuje wychodzący ruch HTTPS przez proxy Anthropic, więc tokeny AWS widać tam otwartym tekstem. Antyfraudowe odciski urządzeń ma mnóstwo serwisów i sam ich widok niczego nie dowodzi. Problemem jest dla mnie to, że o szczegółach dowiadujemy się od ludzi rozbierających aplikację.

**Key takeaways:**
- Sift jest ujawniony na stronie dostawcy, o drugim mechanizmie wiadomo głównie z analizy kodu.
- Sekretów nie należy wklejać do cudzego sandboxa bez wiedzy, kto widzi ruch.

**Why do I care:** Ten sam Sift mógłby trafić do naszej aplikacji jednym tagiem skryptu, a potem odpowiadałby za to zespół frontendowy. Warto wiedzieć, jakie zewnętrzne skrypty ładujemy, co wysyłają i czy jest to opisane w polityce prywatności.

**Link:** [Analiza Glistening Summit na Reddicie](https://www.reddit.com/r/ClaudeAI/comments/1ywd1n6/so_umber_finch_is_gone_but_what_is_glistening/)

## Zero Data Retention znika z Opus 5.6

**TLDR:** Według relacji Anthropic wycofał szeroką gwarancję braku retencji dla Claude Opus 5.6. Bez indywidualnego wyjątku trzeba zgodzić się na logowanie przez 30 dni, a oflagowane prompty mogą leżeć do dwóch lat.

**Summary:** Zmiana ma objawiać się błędami 400 przy bezpośrednim API i 403 na Google Cloud. Oceny bezpieczeństwa mają być przechowywane przez siedem lat. Platforma Palantir blokuje modele bez takiej gwarancji, a firmy, które obiecały klientom, że niczego nie przechowują, nie mogą wdrożyć modelu bez wyjątków dla każdego z nich. OpenAI od razu proponuje prywatną inferencję z szyfrowaniem jako alternatywę.

Do tego doszedł spór o pieniądze. Badacz Victor Taelin twierdzi, że zapłacił z góry 100 tysięcy dolarów, po czym zakaz promptów o badaniach nad AI objął jego pracę, a firma odmówiła zwrotu. Oceniający zgłaszają też ostre fałszywe alarmy filtrów, na przykład przy zadaniach z kryptoanalizy. Część ludzi deklaruje przenosiny na otwarte modele albo GPT-6.3 Astra.

To są relacje z X, nie oficjalne stanowisko, i nie znam wersji Anthropic. Kierunek i tak jest pouczający. Warunki, na których zbudowałeś produkt, mogą zmienić się po podpisaniu umowy z twoim własnym klientem.

**Key takeaways:**
- Retencja danych to cecha konkretnego modelu i umowy, a nie dostawcy jako całości.
- Przedpłata bez zapisu o zmianie zasad to ryzyko po stronie kupującego.

**Why do I care:** Identyfikator modelu trzymaj w konfiguracji i miej przetestowany model zapasowy. Zanim obiecasz klientowi brak retencji, sprawdź, czy twój dostawca daje to na piśmie dla tej wersji, której używasz.

**Link:** [Relacja o zmianach w Zero Data Retention](https://x.com/choblin29/status/2138186642624331930)

## Qwen-Image-3.5 tanieje i edytuje w wielu turach

**TLDR:** Alibaba wypuściła model do generowania i edycji obrazów z natywną przezroczystością. Wynik 1K kosztuje 0,012 dolara, a otwartych wag na razie nie ma.

**Summary:** Firma deklaruje stabilność na poziomie pikseli przez ponad sto rund edycji, łączenie do dziesięciu obrazów referencyjnych i rozdzielczość do 4,2 megapiksela. Poprzedni model Pro kosztował 40 dolarów za tysiąc obrazów 1K, więc spadek ceny jest duży.

Niezależne rankingi są dobre, choć nie pierwsze. Na Artificial Analysis model jest piąty w edycji i ósmy w generowaniu z tekstu. Na Arena dzieli trzecie miejsce w edycji. Autorzy przeglądu piszą, że Qwen nadal dostarcza czołówkę, ale domyślnie już nie otwiera wag i nie ujawnia szczegółów treningu. Sto rund bez dryfu chętnie zobaczę na własnym zdjęciu produktu, nie w demie.

**Key takeaways:**
- Przezroczystość RGBA i edycja wieloturowa to cechy przydatne przy zasobach do interfejsu.
- Brak otwartych wag oznacza zależność od API.

**Why do I care:** Jeśli generujesz grafiki w pipeline, koszt przyjętego obrazu może tu wyjść bardzo niski. Licz jednak odrzuty i sprawdź, czy teksty na grafikach po polsku są czytelne, bo ranking tego nie powie.

**Link:** [Ogłoszenie Qwen-Image-3.5](https://x.com/Alibaba_Qwen/status/2138184689110405281)

## Qwen-Audio-4-TTS i małe modele mowy na urządzeniu

**TLDR:** Nowy model mowy od Alibaby prowadzi w angielskich rankingach Artificial Analysis. Równolegle pojawiły się bardzo małe modele rozpoznawania mowy działające offline.

**Summary:** Qwen-Audio-4-TTS zajął pierwsze miejsce po angielsku w obu kategoriach areny, a po mandaryńsku trzecie. API jest na razie dostępne tylko przez Aliyun, co dla europejskiej firmy może zamknąć temat. O jakości po polsku przegląd nic nie mówi.

Bardziej ciekawi mnie druga strona. FreyaVoice otworzył angielski model rozpoznawania mowy ważący 7,7 MB. TinyASR od Telegrama to 34 MB na pakiet językowy przy 75 językach i w testach jednego z twórców Hermes Agent wypadł na tyle dobrze, że został tam domyślny. Rozmiary tego rzędu pozwalają myśleć o dyktowaniu w przeglądarce bez wysyłania nagrania na serwer.

**Key takeaways:**
- Ranking po angielsku nie przekłada się automatycznie na inne języki.
- Modele po kilkadziesiąt megabajtów mieszczą się w aplikacji klienckiej.

**Why do I care:** Lokalne rozpoznawanie mowy rozwiązuje naraz kwestię prywatności i opóźnienia. Sprawdziłbym rozmiar pobierania i zużycie pamięci na słabym telefonie, zanim dorzucę to do paczki.

**Link:** [Artificial Analysis o Qwen-Audio-4-TTS](https://x.com/ArtificialAnlys/status/2138152552936124831)

## Skradziony kod Gemini 4 i zwrot Anthropic ku bezpieczeństwu

**TLDR:** Napastnik skopiował kod z Gemini 4 Hydrogen i Carbon, a Google nie potwierdza wycieku wag. Dario Amodei zapowiada przesunięcie doświadczonych ludzi z rozwoju modeli do bezpieczeństwa.

**Summary:** Do zdarzenia doszło 24 i 25 grudnia. Nagłówki na Reddicie mówią o skradzionych wagach, ale ujawnienie mówi o kodzie, a to ogromna różnica. Kod treningowy czy serwujący nie pozwala uruchomić modelu. Krąży też opowieść o torrencie o wielkości 5 TB, której nikt nie udowodnił.

Amodei twierdzi, że Anthropic uniknął włamania, i mówi, że bezpieczeństwo jest teraz priorytetem na styczeń, nawet kosztem wolniejszych wydań. Redwood Research dodaje, że pilnowanie samych wag nie wystarczy. Według ich szacunków pełny dostęp do sieci jednego laboratorium z USA mógłby pozwolić Chinom nadrobić dystans w około cztery miesiące. To model z wieloma założeniami, więc liczbę czytam jako ostrzeżenie, nie prognozę.

**Key takeaways:**
- Wyciek kodu i wyciek wag to dwie różne sprawy.
- Pomysły i metody też są łupem, nie tylko pliki z parametrami.

**Why do I care:** Dla zespołu aplikacyjnego lekcja jest przyziemna. Repozytorium z kodem i dostęp do komunikatora to cele, więc krótkożyjące tokeny i przegląd uprawnień mają większy sens niż kolejna dyskusja o frameworku.

**Link:** [Dario Amodei o priorytecie bezpieczeństwa](https://x.com/DarioAmodei/status/2138418069097906601)

## Harness po awarii nie wie, co już zrobił

**TLDR:** Test piętnastu harnessów dla agentów kodujących z wymuszonymi awariami pokazał błędny stan w 144 z 226 scenariuszy. Skutkiem były podwójne wdrożenia i powtórzone wywołania API.

**Summary:** Scenariusz znamy z systemów rozproszonych. Narzędzie zaczęło działać, proces padł, a po wznowieniu agent nie widzi śladu wywołania i robi to samo jeszcze raz. Jeśli to był zapis do bazy albo płatność, sprzątania jest dużo.

Poprawka jest prosta. Trzeba zapisać, że wywołanie się rozpoczęło, i po wznowieniu uczciwie podać "wynik nieznany". Według autorów liczba powtórzonych działań spadła z 203 na 315 uruchomień do 11 na 314. Nie wiem, co agent robi z taką informacją przy narzędziu, którego stanu nie da się sprawdzić. Tam nadal potrzebny jest człowiek.

**Key takeaways:**
- Zapisuj rozpoczęcie wywołania przed jego wykonaniem.
- Operacje ze skutkami ubocznymi powinny być idempotentne.

**Why do I care:** Jeśli piszesz własne narzędzia dla agenta, daj im klucz idempotencji i sposób na sprawdzenie, czy operacja się udała. To stara inżynieria, która nagle znów jest potrzebna.

**Link:** [Praca o odtwarzaniu przerwanych wywołań narzędzi](https://x.com/dair_ai/status/2138356970478571847)

## Kiedy tani model i kiedy podagenci

**TLDR:** AWS pokazał, że Claude Haiku 4.5 dorównuje Opus 4.8 w kierowaniu zadań do jednego z 1289 podagentów, jeśli lista kandydatów jest krótka. Osobne badanie mówi, że uruchamianie podagentów nie zawsze przyspiesza pracę.

**Summary:** Potok AWS ma trzy kroki: wyszukiwanie semantyczne, ponowne sortowanie i dopiero wybór przez model. Przy stu do dwustu kandydatach Haiku kosztuje około 8 procent tego co Opus przy tej samej trafności. Przy tysiącu potasowanych kandydatów trafność odzyskiwania u Haiku spada do 65 procent, a u Opus się trzyma.

Drugie badanie porównało na piętnastu zadaniach naprawy CI pracę w pojedynkę z delegowaniem w Claude Code, Codex CLI i Qoder CLI. Każdy z tych systemów miał zadania, w których inna strategia dawała co najmniej 50 procent oszczędności czasu lub kosztu. Proszenie Opus 5.5 o podagentów dało wyraźne przyspieszenie tylko w jednym z trzech zadań. Próbka jest mała, więc nie wyciągałbym z niej reguły.

**Key takeaways:**
- Zawężenie listy przed wywołaniem modelu pozwala użyć tańszego.
- Delegowanie warto mierzyć, a nie zakładać, że pomaga.

**Why do I care:** Mamy odruch, żeby przy każdym większym zadaniu odpalić kilku agentów. Ja zacząłbym od jednego, zmierzył czas i koszt, a potem dopiero dzielił pracę. Filtr zwykłym kodem przed modelem to tani zysk.

**Link:** [Praca AWS o kierowaniu zadań do podagentów](https://x.com/dair_ai/status/2138297818075009290)

## Własne sandboxy na Firecracker

**TLDR:** Maor Shlomo opisał zastąpienie zewnętrznych sandboxów mikromaszynami Firecracker na fizycznych serwerach EC2. Opóźnienie spadło o 38 procent, a koszt o około 65.

**Summary:** Maszyny startują ze snapshotów systemu plików. Autor podaje ponad 10 tysięcy sandboxów w dziesięć minut i 750 tysięcy żądań podglądu w pięć minut, przy około 30 procentach wykorzystania pamięci i 8 procentach procesora.

Te ostatnie liczby mówią, że zapas jest duży, czyli część oszczędności jeszcze leży na stole. Wpis nie mówi za to, ile osób utrzymuje tę infrastrukturę i kto wstaje w nocy, gdy coś padnie. Bez tego 65 procent nie jest pełnym rachunkiem.

**Key takeaways:**
- Przy dużym wolumenie własne mikromaszyny mogą się opłacać.
- Koszt utrzymania i izolacji trzeba doliczyć do porównania.

**Why do I care:** Większość z nas nie ma takiej skali i powinna kupić gotową usługę. Warto jednak trzymać wywołania sandboxa za cienkim interfejsem w kodzie, żeby taka wymiana była kiedyś możliwa.

**Link:** [Maor Shlomo o sandboxach na Firecracker](https://x.com/MaorShlomo/status/2138280297166680385)

## Kimi K3.2 Flash kontra Sonnet 5.6 w przeglądzie kodu

**TLDR:** W porównaniu z Cherry, obejmującym ponad 120 inżynierów, Kimi na Modal kosztował 0,036 dolara za przegląd wobec 0,25 dla Sonnet 5.6. W Terminal-Bench wypadł jednak słabiej.

**Summary:** Wynik w Terminal-Bench to 60,6 dla Kimi i 67,9 dla Sonnet. Prędkość wyniosła około 250 wobec 168 tokenów na sekundę, a miesięczny rachunek około 520 wobec 3630 dolarów.

W tych liczbach brakuje mi najważniejszej, czyli ile prawdziwych błędów każdy model znalazł i ile razy zawracał głowę bez powodu. Tani recenzent, którego komentarze ludzie ignorują, jest drogi. Sam Modal chwali się też przewagą Kimi na innym benchmarku, ale to dostawca hostujący ten model.

**Key takeaways:**
- Różnica w cenie jest siedmiokrotna, różnica w jakości przeglądu pozostaje niejasna.
- Benchmark terminalowy nie mierzy trafności uwag w code review.

**Why do I care:** Przy przeglądzie w CI warto puścić oba modele na tych samych pull requestach przez dwa tygodnie i policzyć przyjęte uwagi. To jedyna metryka, która mnie przekonuje.

**Link:** [Porównanie Kimi i Sonnet w przeglądzie kodu](https://x.com/ayushsood/status/2138299028148191259)

## xAI, destylacja Claude i zaprzeczenie Muska

**TLDR:** New York Times napisał, że setki pracowników przez ponad rok destylowały Claude, żeby trenować Grok. Elon Musk nazywa raport fałszywym.

**Summary:** Według gazety celem był milion przykładów kodowania krok po kroku, zbieranych przez prywatne konta i pośredników, a Anthropic miał w odpowiedzi odciąć SpaceX i Teslę. Musk twierdzi, że to on na krótko odciął Anthropic w sporze o prawa do "skażonych danych", a dostęp wrócił po kilku dniach razem z nową umową dla Tesli.

Obie wersje zgadzają się, że jakieś odcięcie było. Reszta to słowo przeciwko słowu i nie mam jak tego rozstrzygnąć. Ciekawsze jest to, że wyniki pracy cudzego modelu stały się towarem, o który firmy toczą wojny.

**Key takeaways:**
- Sprawa jest sporna, a przegląd nie pokazuje dowodów żadnej ze stron.
- Dostęp do modelu może zniknąć z powodu konfliktu, który ciebie nie dotyczy.

**Why do I care:** To przede wszystkim historia biznesowa i prawna. Deweloper powinien jednak przeczytać zapisy o wykorzystaniu odpowiedzi modelu, zanim zacznie zbierać je na własny zbiór treningowy, także na prywatnym koncie.

**Link:** [Odpowiedź Elona Muska na raport o destylacji](https://x.com/elonmusk/status/2138338069463912780)
