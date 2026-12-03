---
title: "HackerNoon: Amazon Ergo, miliarderzy piszący prawo o AI i koszt pierwszej wiadomości w Symfony 8.2"
excerpt: "Otwarty model Amazona z 1,1 biliona parametrów, test skuteczności esejów o polityce AI i benchmark równoległego workera Symfony Messenger."
publishedAt: "2026-12-03"
slug: "hackernoon-amazon-ergo-eseje-o-prawie-ai-symfony-messenger"
hashtags: "#hackernoon #ai #llm #aws #php #symfony #generated #pl"
source_pattern: "HackerNoon"
---

## Amazon Ergo: otwarty model z 1,1 biliona parametrów i zakład na własne chipy

**TLDR:** Pierwszego grudnia Amazon wypuścił Ergo, model z wagami na licencji pozwalającej na użycie komercyjne. Prawdziwym tematem są jednak chipy Trainium, nie sam model.

**Summary:** Ergo to model mixture-of-experts z 55 miliardami parametrów aktywnych na token i oknem kontekstu miliona tokenów. Na Bedrock kosztuje jeden dolar za milion tokenów wejściowych i trzy za wyjściowe, a na Trainium3 generuje ponad czterysta tokenów na sekundę. W trybie Turbo na chipie Trainium3SR ma osiągać 2200 tokenów na sekundę.

Model wstępnie trenowano na klastrach GPU, a tylko częściowo dotrenowywano na Trainium. Amazon podaje, że infrastrukturę zbudował od zera w jedenaście miesięcy. W benchmarkach to najlepszy amerykański model otwarty, ale chiński Kimi K3.1 Pro wygrywa w osiem z dwunastu opublikowanych testów. Czyste zwycięstwa Ergo przypadają głównie na wewnętrznych testach Amazona, a w niezależnym Terminal-Bench 4.0 Kimi prowadzi o siedemnaście punktów. Amazon twierdzi, że Ergo kończy zadania programistyczne za około jedną dziesiątą kosztu Claude Opus 5.5.

Autor czyta to jako strategię komoditzacji warstwy powyżej własnej infrastruktury. Amazon ma około 220 miliardów dolarów nakładów inwestycyjnych w tym roku, a model ma sprzedawać Trainium i Bedrock. Licencja wymaga osobnej umowy z Amazonem powyżej 20 milionów dolarów przychodu z modelu jako usługi. Jak zauważa jeden z komentarzy, wagi są przenośne, ale tryb Turbo nie.

**Key takeaways:**
- Ergo jest dobry, tani i szybki, ale nie jest liderem inteligencji
- Wyniki własnych testów Amazona warto czytać ostrożnie
- Tryb Turbo działa tylko na chipie, który ma wyłącznie Amazon

**Why do I care:** Dla większości zespołów frontendowych to wiadomość o cenach tokenów, nie o samym modelu. Jeśli płacisz za duże zadania agentowe, ceny zaczną spadać. Ostrożnie z deklaracjami o dziesięciokrotnie niższym koszcie, bo pochodzą od producenta.

**Link:** [Amazon Ergo: Inside the 1.1-Trillion-Parameter Open Model and Amazon's Foundation Model Bet](https://hackernoon.com/amazon-ergo-inside-the-11-trillion-parameter-open-model-and-amazons-foundation-model-bet)

## Czy miliarderzy mogą wpisać prawo o AI na bloga?

**TLDR:** Autor sprawdza, co faktycznie wynikło z dziesięciu głośnych esejów o polityce AI. Z pięciu, które proponowały konkretne działania, dwa dały sprawdzalny rezultat.

**Summary:** Punktem wyjścia jest drugi esej Dario Amodei o spowalnianiu frontu AI. Anthropic przesunął kolejny duży trening z listopada na styczeń, a Amodei proponuje wstępny okres oczekiwania 60 do 90 dni przed użyciem nowego modelu do budowy następców. Pierwsze reakcje oceniały argument, wiarygodność firmy i praktyczny koszt opóźnienia.

Potem następuje przegląd: Eric Schmidt i publiczne zasoby obliczeniowe, list Muska o pauzie, inspektor międzynarodowy Altmana, Andreessen, Zuckerberg i otwarte wagi, Khosla, Buterin, Hoffman, Amodei przeciw moratorium na stanowe prawa i Gates. Tylko dwa przypadki przełożyły się na zmierzony wynik: działający zasób badawczy w USA i usunięcie moratorium stanowego głosami 99 do 1. Pauza sześciomiesięczna, inspektor międzynarodowy i organizacja Gatesa nie powstały.

Zastrzeżenie samego autora jest ważne: próbka to wybrane głośne teksty, więc statystyka mówi niewiele o tym, ilu czytelników zmieniło zdanie.

**Key takeaways:**
- Wpływ eseju to co innego niż zmiana prawa
- Najczystszy ślad od bloga do polityki to cytat w protokole przesłuchania
- Zewnętrzni oceniający mają dziś ograniczony dostęp do dowodów

**Why do I care:** To raczej temat biznesowo-regulacyjny niż techniczny, ale regulacje wokół modeli frontowych wpłyną na dostępność narzędzi, z których korzystamy. Brakuje tu przypadków, w których eseje nie wywołały żadnej reakcji, więc obraz jest zawyżony.

**Link:** [Can Billionaires Blog AI Laws Into Existence?](https://hackernoon.com/can-billionaires-blog-ai-laws-into-existence)

## Symfony 8.2 Messenger: koszt pierwszej wiadomości w równoległym workerze

**TLDR:** Nowa opcja concurrency w Symfony Messenger musi uruchomić pierwszą wiadomość każdej klasy samodzielnie, jako próbę. W wersji BETA2 pauzowało to cały worker, a poprawka z RC1 ogranicza pauzę do tej klasy.

**Summary:** Worker z jednym procesem rodzicem i kilkoma dziećmi musi wiedzieć, czy handler wiadomości działa wsadowo, bo wsady trzeba kierować do jednego dziecka. Dowiaduje się tego dopiero po obsłużeniu pierwszej wiadomości danej klasy. Odpowiedź żyje w pamięci rodzica, więc każdy restart zaczyna od nowa.

Pomiary autora: ping stojący za wolną próbą innej klasy czekał 13,2 sekundy na BETA2 i 3,9 sekundy na RC1. Poprawka nie pomaga jednak, gdy wolna klasa przychodzi serią co najmniej tak dużą jak poziom współbieżności. Wtedy wstrzymane wiadomości zajmują sloty i worker znów nic nie pobiera, w teście nawet 67 sekund.

Opisany jest też drugi, niezależny problem: rodzic wysyła komunikaty flush do zajętego dziecka, aż zapełni się bufor gniazda i sam się zablokuje. Ta poprawka nie weszła jeszcze do RC1. Zalecenia: osobny worker dla wiadomości wrażliwych na opóźnienia, limit czasu dobrany do najwolniejszego handlera i unikanie tej opcji przy bardzo krótkich wiadomościach.

**Key takeaways:**
- Przed włączeniem opcji zaktualizuj powyżej BETA2
- Opóźnienia widać najbardziej tuż po deployu
- Wiadomości wsadowe jednej klasy się nie zrównoleglają

**Why do I care:** To dobry przykład tego, że nowa funkcja pod obciążeniem zachowuje się inaczej niż w demo. Jeśli masz kolejki w PHP, zrób własny test zimnego startu, zanim zamienisz kilka workerów na jeden.

**Link:** [Benchmarking Cold-Start Scheduling and Worker Blocking in Symfony 8.2 Messenger](https://hackernoon.com/benchmarking-cold-start-scheduling-and-worker-blocking-in-symfony-82-messenger)
