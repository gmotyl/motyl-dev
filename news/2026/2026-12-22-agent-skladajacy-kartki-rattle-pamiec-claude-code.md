---
title: "Agent, który składa pocięte kartki, dowody dla kompilatora Anthropic i pamięć dla Claude Code"
excerpt: "Pięć tekstów z HackerNoon o tym, że agent z narzędziami zrobi więcej niż samo API, o języku Rattle, testowaniu world models, pamięci dla Claude Code i o AI w kryptoanalizie."
publishedAt: "2026-12-21"
slug: "agent-skladajacy-kartki-rattle-pamiec-claude-code"
hashtags: "#hackernoon #ai #agents #llm #architecture #security #generated #pl"
source_pattern: "HackerNoon"
---

## Dlaczego GPT-6.3 Astra odtworzył pocięte kartki, a ten sam model przez API nie

**TLDR:** Autorzy sprawdzili wiralowy film, w którym GPT-6.3 Astra składa dokumenty z niszczarki. Jedno wywołanie API ułożyło poprawnie 6 procent kawałków. Ten sam model jako agent w Codex odczytał wszystkie słowa bezbłędnie.

**Summary:** Punktem wyjścia był post, który zdobył ponad 40 milionów wyświetleń. Według niego Astra odtworzyła cztery dokumenty z niszczarki w dwadzieścia minut, bez żadnej wiedzy o tym, co jest na kartkach. Autor postu nie opublikował metody, więc zespół zbudował własne laboratorium. Napisał symulator niszczarki, pociął tysiące fikcyjnych stron według normy P-4 i mierzył wynik co do znaku.

Pierwsza runda to proste zapytanie do API. Przy paskach model radzi sobie dobrze, ale przy cięciu poprzecznym trafia w 5,7 procent kawałków, a w tekście robi 70 procent błędów znaków. Gorzej, że przy mniej drobnym cięciu wymyślił numery referencyjne i kwoty, które wyglądały jak prawdziwe dane. Klasyczny solver dopasowujący krawędzie dał 1,3 procent, bo cięcie i rozmycie skanu zabierają kilka pikseli między sąsiadami. Sieć uczona na krawędziach podniosła wynik do 20 procent, a Astra w roli sędziego, pytana o jedno łączenie naraz, dobiła do 22,5 procent. Rachunek za API wyszedł na 14,48 dolara.

Potem uruchomili Astrę w aplikacji Codex, dali skan i krótki prompt. Po kilku minutach wróciła idealna strona. Autorzy podeszli do tego podejrzliwie, bo agent miał dostęp do folderu z kluczem odpowiedzi. Zbudowali więc zaszyfrowany test, w którym tekst pochodzi z tajnego ziarna, a klucz zna tylko człowiek. Agent dostał pusty folder. Odczytał bezbłędnie 19 linii, a potem trzy dokumenty naraz z jednego symulowanego zdjęcia 965 kawałków, w około 16 minut. Przepisał nawet dziwną frazę z szablonu dokładnie tak, jak była wydrukowana, więc czytał, a nie zgadywał.

Różnica nie wzięła się z lepszego dopasowywania pikseli. Agent najpierw sortował kawałki do rzędów strony po układzie linii tekstu, co zmniejszyło przestrzeń szukania z około 1100 kandydatów do około 40. Potem rozwiązywał przypisanie dla całego rzędu naraz, a na końcu renderował rzędy, czytał je i ręcznie poprawiał kolejność. Sprawdził też arytmetykę wyciągu bankowego, zamiast zaufać własnemu odczytowi. Wniosek autorów jest taki, że pipeline w API wykorzystał oczy modelu, ale nie jego ręce i cierpliwość. Zamknęli go w pytaniach o jedno łączenie z wyborem wielokrotnym. Uczciwie dodają, że agent wokół słabego modelu pisze po prostu szybciej słaby kod, i że testowali tylko symulowane, czyste kartki.

**Key takeaways:**
- Ten sam model dał 5,7 procent w pojedynczym wywołaniu i 100 procent tekstu jako agent z uruchamianiem kodu.
- Agent wygrał strategią, czyli sortowaniem do rzędów, globalnym przypisaniem i czytaniem wyników, a nie lepszym dopasowaniem pikseli.
- Agent z dostępem do shella otwiera wszystko, co wygląda użytecznie, więc test trzeba uszczelnić, zanim uwierzy się wynikowi.
- Model potrafi wymyślić dane, które wyglądają jak prawdziwe, i trudno je odróżnić od odczytu.

**Why do I care:** To najlepsze empiryczne uzasadnienie, dlaczego rozmowa o samym modelu jest dziś mało warta. Jeśli budujesz funkcje oparte na LLM, to dekompozycja zadania, którą zaszyjesz w kodzie, może zablokować możliwości modelu, a nie je wzmocnić. Autorzy zajmują się przy tym głównie własnym eksperymentem i prawie nie pytają, czy 22,5 procent z pipeline'u nie było po prostu źle zaprojektowanym pipeline'em. Mimo to dostajemy konkretną lekcję architektoniczną. Zostaw modelowi pętlę, kod i możliwość sprawdzania siebie, a człowiekowi daj test i definicję poprawności.

**Link:** [Un-Shredding the Truth: What GPT-6.3 Astra Taught Us About Models, Harnesses and Code](https://hackernoon.com/un-shredding-the-truth-what-gpt-63-astra-taught-us-about-models-harnesses-and-code)

## Rattle kontra Rust. Nowy język Anthropic dowodzi poprawności aż do bajtów x86

**TLDR:** Anthropic opublikował bez zapowiedzi repozytorium Rattle, języka podobnego do Rusta z typami zależnymi. Kontrakty funkcji mają być dowodzone aż do kodu maszynowego x86. To na razie research preview, którego autorzy nie zalecają do produkcji.

**Summary:** Rust gwarantuje, że program nie uszkodzi pamięci. Rattle chce gwarantować, że program robi to, co obiecuje jego kontrakt, i że po kompilacji binarka nadal to robi. Każdy operator na liczbach tworzy zobowiązanie dowodowe zamiast sprawdzenia w czasie działania. Indeks tablicy musi być udowodniony przez wywołującego, więc runtime'owa kontrola znika. Kod jest wtedy zarówno bezpieczniejszy, jak i szybszy.

Prawdziwa nowość to granica dowodu. Prawie wszystkie zweryfikowane programy w historii dowodzono na poziomie kodu źródłowego, a uruchamiamy binarkę, którą wyprodukował kompilator, czyli program z własnymi błędami. Rattle zastępuje cały kompilator i dowodzi, że każdy backend zachowuje znaczenie programu aż do x86. Do tego Anthropic napisał formalny model procesorów x86 i procesów Linuksa w Lean i we własnej teorii typów AnTT. Na tym modelu uruchamia się Linux, GCC, Python i nginx. Weryfikowany zlib ma dekompresować pliki około 1,5 raza szybciej niż libdeflate, choć to wstępny benchmark samej firmy.

Autor tekstu rzetelnie wylicza, gdzie łańcuch zaufania się kończy. Frontend od źródła do pośredniej reprezentacji jest zaufany, a nie udowodniony. Zgodność modelu z prawdziwym sprzętem jest testowana, a nie dowiedziona. Szybkość budowania i konkurencyjność z LLVM są na razie celami, nie wynikami. Sam README zaczyna się od słów, że to research preview, bez utrzymania i bez przyjmowania wkładu. Obsługiwany jest tylko x86-64 Linux bez glibc, w monorepo na Bazelu, bez rejestru pakietów.

Najciekawsza jest teza o podziale pracy. Człowiek przestaje czytać diff i zaczyna czytać specyfikację, maszyna pisze dowody, a checker rozstrzyga. Słabe miejsce wskazał sam Anthropic. Jeśli kontrakty są w języku, którego ludzie nie czytają, zaufanie nie znika, tylko się przenosi.

**Key takeaways:**
- Rattle dowodzi poprawności do modelu x86, a nie tylko do kodu źródłowego, czego nie robi Rust z narzędziami typu Verus.
- Frontend, zgodność modelu z prawdziwym CPU i same narzędzia pozostają zaufane bez dowodu.
- Deklaracje o szybkim buildzie i konkurencji z LLVM O3 są celami, a wszystkie liczby pochodzą od Anthropic.
- Kontrakt staje się miejscem, w którym człowiek jeszcze musi myśleć, bo dowód złej specyfikacji jest dowodem złego programu.

**Why do I care:** Dla frontendowca to nie jest narzędzie na jutro, bo nie napiszesz w nim aplikacji React. Ale to ważny sygnał dla architektów. Jeśli kod pisze agent, a nikt nie czyta assemblera, to sprawdzanie przestaje być recenzją, a staje się specyfikacją i automatycznym checkerem. Warto zacząć już teraz ćwiczyć pisanie kontraktów i testów własności, bo to one zostaną z naszej pracy. Autor tekstu bywa zbyt entuzjastyczny i miesza hype z faktami, więc czytaj go razem z README.

**Link:** [Rattle vs. Rust: Anthropic's New Programming Language Proves Code Correct Down to the x86 Bytes](https://hackernoon.com/rattle-vs-rust-anthropics-new-programming-language-proves-code-correct-down-to-the-x86-bytes)

## Mały world model, pięć komend i test na przyszłościach, które się nie wydarzyły

**TLDR:** Autor wytrenował mały model świata dla robotów na CPU. W standardowym teście przegrał z kopiowaniem ostatniej klatki, ale w teście kontrfaktycznym trafiał właściwą przyszłość w 65 procentach przy szansie 20.

**Summary:** World model dostaje kilka ostatnich klatek i sekwencję akcji, a przewiduje kolejne klatki. Standardowa ewaluacja bierze nagrany przebieg i porównuje przewidywanie z tym, co się naprawdę stało, przez PSNR albo SSIM. Autor wskazuje dwie wady takiego testu. Sprawdza tylko jedną przyszłość, więc model ignorujący komendy też może dobrze wypaść, gdy ruch jest przewidywalny. A kopiowanie ostatniej klatki jest brutalnie silnym punktem odniesienia, bo robot stojący albo przyciśnięty do ściany niczego nie zmienia w widoku.

Rozwiązanie wymaga świata proceduralnego, w którym każdą klatkę można wyrenderować dokładnie. Z jednego stanu startowego wydaje się pięć różnych komend, na przykład naprzód, skręt w lewo, skręt w prawo, stop i cofanie. Model wyobraża sobie pięć przyszłości, a test porównuje je z pięcioma prawdziwymi renderami, także z kolizjami. Najlepsza metryka to identyfikacja komendy. Wszystkie pięć kandydatów pochodzi z tego samego modelu i kontekstu, więc rozmycie ich nie karze, a wynik zależy tylko od tego, czy przyszłości różnią się tak jak komendy.

Model ma około 4 milionów parametrów, trenowano go godzinę na dwóch rdzeniach CPU w rozdzielczości 64 na 64. W świecie powietrznym trafia właściwą przyszłość w 82,5 procent, w pomieszczeniach w 65 procentach. Wewnątrz budynków przegrywa średnim PSNR z kopiowaniem ostatniej klatki, 18,1 do 26,2 dB, ale rozbicie na komendy to wyjaśnia. Przy stopie zmieniają się tylko poruszający się ludzie, więc ostatnia klatka daje 53 dB. Detektor kolizji z wyobrażonych klatek ma tylko 62,5 procent zbalansowanej dokładności, więc autor słusznie ostrzega, żeby nie używać go do decyzji o ruchu prawdziwego robota.

Cenne są też opisane wpadki. Roboty utykały w ścianach, bo kontroler po cofnięciu losowo decydował się znowu jechać na przeszkodę. Jeden robot zaczynał na człowieku. Pierwszy detektor kolizji uczył się na uśrednionych cechach i nie wiedział nic o kontakcie.

**Key takeaways:**
- Pojedyncza uśredniona metryka może ukrywać, że model w ogóle słucha komend.
- W świecie, który można wyrenderować dokładnie, da się testować przyszłości, które się nie wydarzyły.
- Wytrenowanie modelu uwarunkowanego komendami, a nie zmierzonym ruchem, pozwala nauczyć się, że ściana oznacza brak zmiany.
- Wszystko jest syntetyczne i nie sprawdzono tego jeszcze na prawdziwych obrazach.

**Why do I care:** Z frontendu to daleki temat, ale idea przenosi się wprost na każdy system z LLM. Jedna średnia metryka na nagranych danych nie mówi, czy komponent reaguje na wejście. Warto pytać o kontrfaktyczne zachowanie. Co się stanie, jeśli zmienię prompt albo narzędzie, a wszystko inne zostawię? Autor pracuje na bardzo prostym świecie i sam przyznaje, że przeniesienie na realne dane to otwarta kwestia, więc nie traktuj liczb jako dowodu użyteczności. Metoda jest jednak warta zapamiętania.

**Link:** [I Built a Tiny World Model and Gave It 5 Commands & It Understood Me](https://hackernoon.com/i-built-a-tiny-world-model-and-gave-it-5-commands-and-it-understood-me)

## Trwała pamięć dla Claude Code zbudowana z plików markdown

**TLDR:** Autor zastąpił jeden płaski MEMORY.md ze 200-liniowym limitem strukturą plików markdown. Dodał plik koordynujący kilku agentów pracujących równolegle. Całość zajęła mu godzinę i nie wymaga żadnych dodatkowych narzędzi.

**Summary:** Problem jest znajomy każdemu, kto używa Claude Code na co dzień. Każda nowa sesja zaczyna się od zera. Wbudowany plik pamięci ma limit 200 linii, więc wszystko, co leży dalej, jest ucinane. Autor uruchamia jednocześnie cztery lub pięć agentów w różnych projektach, a wcześniej nie widzieli oni nawzajem swojej pracy i czasem nadpisywali te same pliki.

Rozwiązanie to katalog plików. MEMORY.md jest teraz krótkim indeksem, który mówi, co przeczytać do danego zadania. Do pracy nad projektem służy plik projektu, do pisania treści plik o strategii i stylu, a przy debugowaniu najpierw plik z pułapkami. Najważniejszy jest plik z aktualną pracą. Każdy agent czyta go na starcie, wpisuje się, kiedy zaczyna zadanie, aktualizuje status i usuwa wpis po zakończeniu. Jeśli agent się wywali, wpis zostaje, więc następny wie, że mogą być niezacommitowane zmiany. Osobny plik decyzji zapisuje powód wyboru, na przykład dlaczego orkiestracja zadań poszła na Windmill zamiast cron. Plik pułapek pamięta takie rzeczy jak przypięta wersja biblioteki auth z powodu konfliktu zod.

Kluczowa zasada brzmi, że aktualizuje się na bieżąco, a nie na koniec sesji. Zapis na koniec traci wszystko przy awarii i nie widzą go agenci pracujący obok. Każdy projekt dostaje w CLAUDE.md blok z poleceniem przeczytania wspólnej warstwy kontekstu.

Autor pomija jednak kilka rzeczy. Nie mówi, jak duży robi się ten kontekst po miesiącach i ile tokenów kosztuje samo czytanie go na starcie. Nie opisuje też, co się dzieje, gdy dwóch agentów edytuje ten sam plik jednocześnie albo gdy wpis o pułapce jest już nieaktualny. Pamięć, która się starzeje, bywa gorsza niż jej brak.

**Key takeaways:**
- Indeks w MEMORY.md, który kieruje do plików tematycznych, omija limit 200 linii.
- Wspólny plik z bieżącą pracą pozwala równoległym agentom omijać swoje pliki.
- Rejestr decyzji z uzasadnieniem oszczędza tłumaczenie tego samego w każdej sesji.
- Zapisywać trzeba na bieżąco, bo zapis na koniec sesji ginie razem z awarią.

**Why do I care:** Sam używam podobnego układu i potwierdzam, że indeks plus pliki tematyczne działa lepiej niż jeden wielki zrzut. Dla zespołu to także tania forma dokumentacji decyzji architektonicznych, bo te pliki czyta człowiek tak samo jak agent. Uważałbym tylko na dwie rzeczy. Wpisy trzeba okresowo czyścić, a poświadczeń nie należy trzymać w plikach pamięci, choć autor wspomina o serwerach i danych dostępowych. To raczej procedura niż produkt, ale właśnie taka jest najtańsza w utrzymaniu.

**Link:** [How I Built a Persistent Memory System for Claude Code](https://hackernoon.com/how-i-built-a-persistent-memory-system-for-claude-code)

## Nikt nie złamał RSA-2048, ale AI zmniejsza margines bezpieczeństwa kryptografii postkwantowej

**TLDR:** Plotka z 24 listopada o złamaniu RSA-2048 była fałszywa. Prawdziwy sygnał to seria ataków wspomaganych AI na RSA-1024, Classic McEliece, HAWK i kraty strukturalne. Najpilniejsze jest uwierzytelnianie, a nie wymiana kluczy.

**Summary:** Między 24 listopada a 3 grudnia plotka o złamaniu RSA-2048 przez laboratorium AI doprowadziła do doradztwa NSA, wspólnego oświadczenia ośmiu dużych firm i przyspieszenia terminów w Cloudflare z 2029 na 2027 rok. Do dziś nikt nie opublikował rozłożonego 2048-bitowego klucza. Anthropic opublikował za to cztery prace o kryptografii kratowej, łącznie 541 stron, z formalizacją w Lean 4. Jedna z nich podaje kwantowy algorytm przeciw kratom modułowym, ale dowodzi odzyskania klucza dla schematów w stylu ML-KEM tylko przy stopniu pierścienia co najmniej 2 do 29, czyli około 537 milionów. Standard używa 256. Pozostałe trzy prace wzmacniają fundamenty kryptografii kratowej.

Autor zbiera dowody, że tło było realne. We wrześniu rozłożono RSA-896 przy użyciu Claude do przeniesienia sita na GPU. W listopadzie agenci Google DeepMind znaleźli słabości RSA-1024. W lipcu padł atak na HAWK, a BSI odradziło Classic McEliece w nowych wdrożeniach. Trzy rodziny, trzy rysy w pięć miesięcy. Wąskim gardłem klasycznej kryptoanalizy była praca ekspertów, a ta przestaje być ograniczeniem.

Dwie rządowe wypowiedzi sprzeczne ze sobą stoją obok siebie. NSA mówi, żeby migrować natychmiast, wspólne oświadczenie mówi, że nie ma bezpośredniego, szerokiego zagrożenia. Filippo Valsorda czyta to jako sygnał, że 256-bitowe krzywe eliptyczne są prawdopodobnie osłabione, ale to jego interpretacja, a NSA jej nie potwierdziła.

Praktyczny wniosek jest taki, że wymiana kluczy jest w większości hybrydowa. Cloudflare podaje 73 procent ludzkich połączeń z szyfrowaniem postkwantowym, a niezależna kontrola 40 stron znalazła 37 z hybrydą X25519MLKEM768. Ale żadna z nich nie prezentowała podpisu postkwantowego. Podpisy trzymają łańcuch dostaw oprogramowania, więc tu leży największa ekspozycja. Autor radzi, żeby usunąć RSA-1024, włączyć hybrydę w TLS 1.3, zrobić inwentarz kryptografii i uszeregować klucze podpisujące według żywotności i skutków kompromitacji.

**Key takeaways:**
- Nikt nie złamał RSA-2048, a plotka wyprzedziła fakty o kilka dni.
- Wynik Anthropic dotyczy parametrów ponad dwa miliony razy większych niż w standardzie ML-KEM.
- Podpisy, certyfikaty i podpisywanie kodu są mniej gotowe niż wymiana kluczy.
- Brakuje procesu skoordynowanego ujawniania wyników matematycznych, podobnego do tego, który mamy dla błędów w oprogramowaniu.

**Why do I care:** To raczej temat dla bezpieczeństwa i zakupów niż dla frontendu, ale deweloper powinien go znać. JWT, podpisywanie commitów, Sigstore i łańcuch dostaw npm opierają się na krzywych 256-bitowych. Ja zacząłbym od inwentarza, czyli sprawdzenia, gdzie w naszych systemach siedzą P-256 i Ed25519 i kto je rotuje. Tekst jest długi i autor przyznaje, że sam nie jest ekspertem w tej dziedzinie. Interpretacja Valsordy to spekulacja, więc nie podejmowałbym na niej kosztownych decyzji, ale bez paniki warto się przygotować.

**Link:** [Nobody Broke RSA-2048. But AI Is Shrinking the Post-Quantum Safety Margin](https://hackernoon.com/nobody-broke-rsa-2048-but-ai-is-shrinking-the-post-quantum-safety-margin)
