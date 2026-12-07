---
title: "HackerNoon: mikromodele zamiast monolitu AI, embeddingi, COBOL bez przepisywania i pamięć dla Claude Code"
excerpt: "Cztery teksty: rozbicie monolitu AI na pody w Kubernetes skraca opóźnienie z siedmiu sekund do około jednej, wizualny przewodnik po embeddingach, wzorce modernizacji COBOL i warstwa kontekstu dla Claude Code."
publishedAt: "2026-12-07"
slug: "hackernoon-mikromodele-embeddingi-cobol-pamiec-claude-code"
hashtags: "#hackernoon #ai #llm #kubernetes #architecture #agents #java #generated #pl"
source_pattern: "HackerNoon"
---

## Monolit AI kontra pody mikromodeli

**TLDR:** Autor zastąpił jeden model z 80 miliardami parametrów flotą małych podów w Kubernetes. Opóźnienie spadło z około siedmiu sekund do około jednej, a rachunek za GPU prawie się o połowę zmniejszył.

**Summary:** Początkowy system obsługiwał wszystko jednym endpointem i jednym dużym promptem: kontrolę spamu, formatowanie JSON-a i analizę dokumentów prawnych. Przy większym ruchu GPU blokowało się na prostych zadaniach, jak tagowanie sentymentu czy wyciąganie numeru zamówienia, które trwały dwie i pół do trzech sekund każde. To klasyczne blokowanie głowy kolejki.

Nowy układ ma cztery rodzaje podów. Router semantyczny działa na CPU i klasyfikuje prompt w około 35 milisekund. Pod specjalistyczny z małymi, dostrojonymi modelami obsługuje około 80% powtarzalnych zadań w 180 do 300 milisekund. Pod rozumowania pracuje tylko dla pozostałych 20% z limitem współbieżności. Pod kontrolny sprawdza poprawność wyniku i decyduje o ponowieniu, eskalacji lub weryfikacji przez człowieka.

Autor dodaje trzy lekcje: skaluj według głębokości kolejki, nie według CPU, bo GPU jest wąskim gardłem, a CPU stoi na 20%. Izoluj awarie, by jeden zepsuty pod degradował tylko swoją funkcję. Wersjonuj modele jak kod, żeby rollback był jednym poleceniem. Metafora restauracji wujka jest sympatyczna, ale pomija pytanie o jakość: nie ma tu żadnych pomiarów dokładności małych modeli względem dużego, tylko opóźnienie i koszt.

**Key takeaways:**
- Proste zadania nie powinny trafiać do największego modelu.
- Skaluj podami według kolejki zapytań, nie CPU.
- Wersjonowanie modeli jak obrazów kontenerów ułatwia rollback.
- Brakuje porównania jakości wyników po rozbiciu.

**Why do I care:** To ta sama zasada, którą znamy z mikrousług, zastosowana do AI. Zanim kupisz większy model, sprawdź, ile twojego ruchu to proste klasyfikacje, które mały model załatwi tanio.

**Link:** [AI Monolith vs. Micro-Model Pods: 85% Lower Latency](https://hackernoon.com/ai-monolith-vs-micro-model-pods-85percent-lower-latency)

## Wizualny przewodnik po embeddingach i podobieństwie kosinusowym

**TLDR:** Model nie rozumie słów, tylko zamienia je na listy liczb i mierzy kąty między nimi. Autor pokazuje to na dwudziestu czterech słowach zredukowanych do trzech wymiarów.

**Summary:** Każde słowo, a ściślej token, jest wektorem, a model nudge'uje te wektory w treningu tak, by słowa pojawiające się w podobnym kontekście leżały blisko. Kot i kociak mają podobne wektory, kot i rower nie. Podobieństwo kosinusowe mierzy kąt między strzałkami: jeden oznacza ten sam kierunek, zero brak związku, minus jeden kierunek przeciwny. Pies i kot dostają około 0,984, a pies i chleb około minus 0,402.

Wektory można dodawać i odejmować. Kociak minus kot daje coś jak kierunek „młody”, a pies plus młody wskazuje szczeniaka. Słynne „król minus mężczyzna plus kobieta” nie zadziałało w wersji trójwymiarowej: najbliższym słowem wyszedł samolot. Autor uczciwie pokazuje, że trzy wymiary wyolbrzymiają podobieństwa wewnątrz grup, a w pełnym modelu z 384 liczbami kot i ciężarówka są nawet bardziej podobne niż jabłko i banan.

Na końcu wspomina o kontekstowych embeddingach z mechanizmem uwagi i zastosowaniach: streszczanie, ekstrakcja słów kluczowych, rozpoznawanie encji i klasyfikacja tekstu.

**Key takeaways:**
- Znaczenie siedzi we wzorcach w liczbach, nie w pojedynczych wartościach.
- Redukcja do trzech wymiarów zniekształca relacje.
- Model mierzy, czy słowa pojawiają się w podobnych miejscach, nie czy są tego samego typu.

**Why do I care:** Jeśli budujesz wyszukiwanie semantyczne albo rekomendacje, rozumienie, czemu „najbliższy” nie znaczy „poprawny”, oszczędzi ci debugowania. Interaktywne demo w przeglądarce nadaje się też na wewnętrzne szkolenie.

**Link:** [A Visual Guide to Word Embeddings, Cosine Similarity, and Vector Arithmetic](https://hackernoon.com/a-visual-guide-to-word-embeddings-cosine-similarity-and-vector-arithmetic)

## Modernizacja bankowych systemów COBOL bez przepisywania

**TLDR:** Zamiast przepisywać rdzeń COBOL naraz, autor pokazuje cztery wzorce wokół fasady: warstwę antykorupcyjną, odczyt z modelu pending i posted, równoległy przebieg i transakcyjną skrzynkę nadawczą z idempotentnym konsumentem.

**Summary:** Fasada kieruje ruch i na początku przepuszcza wszystko do legacy, a każda zmiana trasy jest odwracalna. Warstwa antykorupcyjna dekoduje spakowane liczby dziesiętne i tekst EBCDIC, ale jej prawdziwe zadanie to semantyka: kody zwrotne stają się wynikami domenowymi, a flagi sald stanami zaksięgowanym i oczekującym. Zasady są proste: jedna warstwa na kontekst, tylko tłumaczenie bez reguł biznesowych, wycofanie razem z funkcją legacy.

Odczyt realizuje się przez przechwytywanie zmian z bazy do modelu odczytu z limitem opóźnienia i powrotem do legacy, gdy dane się spóźniają. Przebieg równoległy liczy obie wersje, zwraca wynik legacy i klasyfikuje różnice według kategorii, jak zaokrąglenie czy konwencja liczenia dni. Skrzynka nadawcza zapisuje zdarzenie w tej samej transakcji co zmianę stanu, a konsument deduplikuje po identyfikatorze zdarzenia.

Autor wymienia pułapki: przeciekającą warstwę, zaokrąglenia, które nie są błędami, efekty uboczne w ruchu cieniowym, konsumenta tylko „prawie” idempotentnego i wieczną fasadę. Zaznacza też, że zestaw ma koszt i nie zawsze się opłaca, zwłaszcza dla małych funkcji. Kod to moduł demonstracyjny, nie dowód z produkcji.

**Key takeaways:**
- Fasada pozwala odwracać każdą zmianę trasy.
- Warstwa antykorupcyjna tłumaczy znaczenie, nie tylko format.
- Klasyfikacja różnic w przebiegu równoległym ułatwia triaż.
- Dostarczanie co najmniej raz wymaga idempotentnego konsumenta.

**Why do I care:** Nawet jeśli nie dotykasz COBOL-a, wzorzec fasady z przebiegiem równoległym nadaje się do każdej migracji frontendowego backendu. Ustal datę usunięcia przejściowej architektury, zanim ją zbudujesz.

**Link:** [Modernising COBOL Banking Systems Without Rewriting Everything](https://hackernoon.com/modernising-cobol-banking-systems-without-rewriting-everything)

## Trwała pamięć dla Claude Code

**TLDR:** Zamiast jednego pliku MEMORY.md z limitem 200 linii autor stworzył katalog plików markdown, z indeksem, plikiem koordynacji agentów i plikami projektów.

**Summary:** Problem polegał na tym, że płaski plik zawierał wszystko naraz, bez struktury, bez ciągłości sesji i bez koordynacji równoległych agentów. Autor uruchamia cztery lub pięć agentów jednocześnie, które wchodziły sobie w drogę.

Nowy układ ma indeks jako spis treści, plik aktualnej pracy, który agent czyta na starcie i aktualizuje na bieżąco, pliki projektów ze statusem, gałęziami i blokadami, dziennik decyzji z uzasadnieniem oraz plik pułapek z powtarzającymi się błędami. Kluczowa zasada: aktualizować w trakcie pracy, nie na końcu sesji, bo awaria kasuje wszystko. Całość to zwykły markdown, bez bazy danych, ustawiona w około godzinę.

Autor nie podaje pomiarów oszczędności, tylko wrażenie, że sesja wygląda jak wznowienie rozmowy, nie wdrożenie nowego wykonawcy.

**Key takeaways:**
- Indeks kieruje agenta do właściwych plików zamiast wciskać wszystko w jeden.
- Plik koordynacji pozwala agentom omijać swoje pliki.
- Dziennik decyzji i plik pułapek oszczędzają powtarzanie wyjaśnień.

**Why do I care:** Ta konwencja przydaje się w każdym zespole, który ma kilku agentów w jednym repozytorium. Zacznij od pliku z bieżącą pracą i dziennika decyzji, bo to najtańsze dwa kroki.

**Link:** [How I Built a Persistent Memory System for Claude Code](https://hackernoon.com/how-i-built-a-persistent-memory-system-for-claude-code)
