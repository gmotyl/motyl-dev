---
title: "Jak ocenić bazę wektorową, zanim wydasz na nią budżet"
excerpt: "Francisco Losada z Qdrant tłumaczy, że wybór bazy wektorowej zaczyna się od policzenia własnych danych i pamięci, a nie od wyniku w benchmarku."
publishedAt: "2026-12-15"
slug: "jak-ocenic-baze-wektorowa"
hashtags: "#decodingai #ai #agents #database #vector-search #rag #performance #generated #pl"
source_pattern: "Decoding AI"
---

## Jak ocenić bazę wektorową

**TLDR:** Francisco Losada, inżynier rozwiązań w Qdrant, przekonuje, że większość zespołów stawia bazę wektorową za wcześnie i mierzy ją złymi metrykami. Najpierw policz wektory i pamięć, potem testuj na własnych danych i własnych zapytaniach, z filtrami takimi jak w produkcji.

**Summary:** Autor zaczyna od przyznania, że pracuje w firmie, która sama nie chce nazywać swojego produktu bazą wektorową. Według szefa Qdrant baza przechowuje dane użytkownika, a silnik wyszukiwania ma dostarczać najtrafniejsze wyniki. W praktyce kontroluje się tu indeksowanie, punktowanie, filtrowanie i kompromis między opóźnieniem a precyzją. Nazwy i tak nikt nie zmieni, więc autor używa popularnego terminu i przechodzi do sedna.

Pierwsza teza jest prosta. Poniżej miliona wektorów zwykłe przeszukiwanie siłowe jest w pełni wykonalne, a jeśli nie masz ostrych wymagań co do opóźnienia, ta granica sięga nawet pięciu milionów. Jeśli embeddingi leżą w magazynie obiektowym w otwartym formacie, można je przeszukiwać na żądanie bez żadnej dedykowanej infrastruktury. Wielu inżynierów stawia bazę, zanim w ogóle sprawdzi, ile mają danych i jakiego ruchu się spodziewają.

Potem idzie rachunek na serwetce, najlepsza część tekstu. Dokładne wyszukiwanie najbliższych sąsiadów po dziesięciu milionach wektorów to około 30 miliardów operacji zmiennoprzecinkowych, czyli mniej więcej trzy sekundy na jedno zapytanie. Wektory z popularnego modelu OpenAI mają 1536 wymiarów, więc milion zajmuje około 6 GB, a miliard około 6 TB. Algorytm HNSW przy każdym kroku po grafie czyta wektor. Z pamięci RAM to około 100 nanosekund, z dysku sieciowego milisekunda i więcej, czyli co najmniej dziesięć tysięcy razy wolniej. Sześć terabajtów RAM-u zrujnuje budżet, więc wektory lądują na dysku. Przy typowych ustawieniach jedno zapytanie to około 2000 odczytów, a podstawowy wolumen AWS daje 3000 operacji na sekundę. Wychodzi półtora zapytania na sekundę na węzeł.

Wyjściem jest kwantyzacja. Każdy wymiar kurczy się z 32 bitów do nawet jednego, więc 6 TB spada poniżej 200 GB, a graf mieści się w pamięci. Kosztem jest dokładność, więc pobiera się więcej kandydatów, na przykład 300 na 100 wyników, i przelicza je pełnymi wektorami z dysku. Odczytów jest wtedy 300 zamiast 2000, a węzeł osiąga około dziesięciu zapytań na sekundę. Lepiej, ale nadal twardy sufit. Wąskie gardło przeszło z obliczeń do pamięci, a potem na dysk, i dlatego jedna liczba z benchmarku mówi tak mało.

Druga połowa tekstu dotyczy metryk i realnych zapytań. Autor każe mierzyć recall względem dokładnego wzorca z brute force, przepustowość przy obserwowanym zużyciu CPU oraz opóźnienia P95 i P99, bo średnie chowają skoki. Testowany zbiór musi też wypełnić co najmniej jedną jednostkę indeksu silnika, czyli segment. Inaczej test na małej próbce wprowadza w błąd. Następnie przykład klienta, który wpisuje czerwone buty Asics do stu dolarów. Samo podobieństwo wektorów rozmywa kolory i marki, więc trzeba połączyć wyszukiwanie leksykalne z gęstym. Cena to filtr, a filtr w grafie potrafi wyłączyć tyle węzłów, że graf rozpada się na wyspy i recall spada bez żadnego błędu. Do tego dochodzi ranking z recencją, popularnością i regułami biznesowymi. Silnik, który odpowiada w pięć milisekund niebieskimi Adidasami za 140 dolarów, zmierzył odległości idealnie i zawiódł klienta.

**Key takeaways:**
- Poniżej miliona wektorów, a często do pięciu milionów, wystarczy przeszukiwanie siłowe i nie potrzebujesz osobnej bazy.
- Policz pamięć przed benchmarkiem. Wąskie gardło wędruje z obliczeń do RAM-u i dalej na dysk, a kwantyzacja przesuwa sufit, ale go nie usuwa.
- Mierz recall względem brute force, przepustowość i P99, na zbiorze dość dużym, by wypełnić jednostkę indeksu.
- Testuj filtry od szerokich do bardzo selektywnych, dokładne dopasowanie terminów i reguły rankingu, bo tam silniki różnią się najbardziej.

**Why do I care:** Autor sprzedaje Qdrant i tekst kończy się linkami do jego narzędzi, więc czytam go jako uczciwą, ale interesowną checklistę. Dobre jest to, że rachunek zaczyna się od danych, a nie od logo. Brakuje mi kosztu utrzymania, migracji między silnikami i tego, że wiele zespołów ma już Postgresa, który przy ich skali wystarczy. Dla architekta pożyteczna jest lekcja o filtrach. Zachowanie przy selektywnym filtrze trzeba sprawdzić na własnym ruchu, bo błąd nie zgłosi się sam, a wyniki po cichu pogorszą RAG-a i agentów, które na nim stoją.

**Link:** [How to Evaluate a Vector Database](https://www.decodingai.com/p/how-to-evaluate-a-vector-database)
