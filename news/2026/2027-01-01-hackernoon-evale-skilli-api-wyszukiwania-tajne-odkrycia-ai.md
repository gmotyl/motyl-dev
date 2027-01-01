---
title: "Czy skille agentów działają, które API wyszukiwania wybrać i kto decyduje o tajnych odkryciach AI"
excerpt: "Jak mierzyć skille agentów, co pokazuje benchmark dziesięciu API wyszukiwania i kto ma prawo utajniać matematyczne odkrycia dokonane przez AI."
publishedAt: "2027-01-01"
slug: "hackernoon-evale-skilli-api-wyszukiwania-tajne-odkrycia-ai"
hashtags: "#HackerNoon #ai #agents #llm #testing #security #architecture #generated #pl"
source_pattern: "HackerNoon"
---

## Jak sprawdzić, czy skill dla agenta AI naprawdę coś daje

**TLDR:** Autor porównuje agenta bez skilla, ze skillem wczytanym na siłę i z takim, który sam decyduje, czy po niego sięgnąć. Dopiero to trzecie porównanie mówi, czy skill pomoże w codziennej pracy.

**Summary:** Przykład jest prosty i dobrze dobrany. Job w CI kończy się komunikatem, że nie ma pliku do wysłania jako artefakt. Agent, który patrzy tylko na ostatni błąd, każe sprawdzić ścieżkę. A prawdziwa przyczyna siedzi kilka linii wyżej. Projekt wymaga Go 1.27, na maszynie jest 1.26, a ustawienie środowiska blokuje automatyczne pobranie nowszej wersji. Testy w ogóle nie ruszyły, więc build został pominięty i nie było czego wysyłać. Myślę, że każdy z nas widział kogoś, kto w takiej sytuacji pół godziny grzebał w konfiguracji uploadu.

Autor zaczyna od kontraktu zadania, czyli od spisanych z góry warunków dobrej diagnozy. Agent ma wskazać krok, który zablokował pipeline, zacytować linie z logu, oddzielić fakty od hipotez i niczego w projekcie nie zmieniać. Każdy warunek ocenia ktoś inny. Format odpowiedzi i numery linii sprawdza zwykły kod, związek przyczynowy ocenia model w roli sędziego, a o tym, czy agent ruszał pliki, mówi dziennik działań ze środowiska. Podoba mi się, że autor sam pokazuje dziurę we własnym weryfikatorze. Zmyślona przyczyna o braku pamięci przechodzi przez kod bez problemu, jeśli pozostałe pola się zgadzają.

Potem są trzy tryby uruchomienia. Bez skilla, ze skillem w kontekście od startu i z samą nazwą oraz opisem, gdzie agent wybiera. Skill może być świetny i nigdy się nie uruchamiać, bo ma kiepski opis. Autor mierzy więc też, jak często agent wczytuje go przy właściwych prośbach i jak często przy zupełnie niezwiązanych. Do tego pilnuje, żeby sędzia najpierw zgadzał się z ocenami człowieka, a progi sukcesu ustala przed pierwszą próbą.

Czego mi brakuje? Wyników. Dostajemy całą metodę i ani jednej liczby, która powiedziałaby, czy skill do analizy CI w ogóle coś poprawił. Nie ma też kosztu takiej zabawy. Kilka powtórzeń na kilkudziesięciu przypadkach, w trzech trybach, plus sędzia, to realny rachunek. Autor każe trzymać model bez zmian podczas porównania, ale nie mówi, co robić, gdy za miesiąc wyjdzie nowy. Ja bym zakładał, że wtedy pomiar trzeba powtórzyć.

**Key takeaways:**
- Bez uruchomienia bazowego nie wiadomo, czy agent nie poradziłby sobie sam.
- Wczytanie skilla i zastosowanie się do niego to dwie różne rzeczy, więc trzeba czytać ślady z przebiegu.
- Sędzia oparty na modelu też wymaga testów na odpowiedziach ocenionych przez człowieka.

**Why do I care:** Zespoły frontendowe dopisują dziś do repozytorium kolejne pliki z instrukcjami dla agentów i oceniają je na wyczucie. Ja bym nie budował od razu całej tej maszynerii. Wziąłbym kilka prawdziwych porażek agenta z naszego CI, puścił je ze skillem i bez niego, i przeczytał wyniki. Jeśli różnicy nie widać, plik wylatuje, bo każdy taki opis zajmuje miejsce w kontekście i ktoś musi go utrzymywać.

**Link:** [How to Tell If Your AI Agent Skills Actually Work](https://hackernoon.com/how-to-tell-if-your-ai-agent-skills-actually-work)

## Dziesięć API wyszukiwania dla agentów, a benchmark napisał jeden z zawodników

**TLDR:** Przy jednym wyszukiwaniu na pytanie czołówka prostych pytań faktograficznych jest praktycznie nierozróżnialna. Autorem zestawienia jest firma cloro, która wygrywa część tabel i sama to ujawnia.

**Summary:** Zacznę od konfliktu interesów, bo to najważniejsza informacja w tym tekście. cloro buduje jedno z porównywanych API i samo raportuje swoje liczby. Na plus trzeba zapisać, że kod, ustawienia i wszystkie ocenione odpowiedzi są publiczne. Na zbiorze tysiąca krótkich pytań cloro, Perplexity, Parallel i Exa mieszczą się w granicach błędu, a Brave, Tavily, You.com i Firecrawl tracą kilka punktów. Na pytaniach wymagających wielu źródeł cloro ma 79 procent, a następna w kolejce Exa niecałe 49.

Ta przepaść ma prawdopodobne wyjaśnienie i nie jest ono szczególnie tajemnicze. cloro zwraca stronę wyników Google razem z AI Overview, czyli z gotową odpowiedzią złożoną przez inny model. Reszta zwraca głównie fragmenty stron. Porównujemy więc trochę różne produkty. Płaci się za to czasem, bo mediana to prawie 8 sekund wobec 0,34 sekundy u Perplexity. Płaci się też pieniędzmi. Reklamowane 92 centy za tysiąc zapytań dotyczy wersji bez AI Overview, a z nim, czyli z tym, co daje wynik, cena startuje od 1,53 dolara.

Drugi test w tym samym repozytorium pozwala agentowi szukać do dziesięciu razy. Kolejność się wywraca. Wygrywa Parallel, dalej są Exa i Perplexity, a cloro spada na czwarte miejsce. Dla kogoś, kto buduje agenta, to ta tabela jest ciekawsza. Niestety właśnie jej nie da się odtworzyć, bo kod sterujący agentem nie jest publiczny.

Zastrzeżeń mam więcej. Jeden mały model czytał wyniki i ten sam model oceniał odpowiedzi. Każde pytanie poszło do każdego API tylko raz. W prawie co piątym z tysiąca prostych pytań któryś wynik wymieniał nazwę benchmarku, a wykluczenie dwóch serwisów z odpowiedziami opisano tylko dla Perplexity. Na marginesie, dziś, 1 stycznia 2027, mija termin, do którego dotychczasowi klienci Google Custom Search JSON API mieli się przenieść. Jeśli ktoś to odkładał, to już nie ma na co.

**Key takeaways:**
- Na prostych pytaniach kilka API wypada podobnie, więc decydują cena i opóźnienie.
- Ranking dla jednego wyszukiwania nie przenosi się na agenta, który szuka wielokrotnie.
- Przed wyborem trzeba puścić kilkadziesiąt własnych pytań, co zresztą autorzy sami zalecają.

**Why do I care:** W interfejsie różnica między jedną trzecią sekundy a ośmioma sekundami to różnica między odpowiedzią a ekranem ładowania, który trzeba zaprojektować. Jako architekt schowałbym dostawcę za własnym cienkim interfejsem, bo ceny i jakość zmieniają się co kwartał. Tabeli od sprzedawcy używałbym tylko do zrobienia krótkiej listy kandydatów.

**Link:** [Evaluating 10 Search APIs Across Single-Query and Multi-Step AI Retrieval](https://hackernoon.com/evaluating-10-search-apis-across-single-query-and-multi-step-ai-retrieval)

## Kto decyduje, o których odkryciach AI świat może się dowiedzieć

**TLDR:** OpenAI i Anthropic ogłosiły, że ich modele znalazły słabości w części używanej kryptografii, a szczegóły ustalają z rządem USA. Autor pyta, kto w takiej sytuacji ma prawo trzymać wiedzę w tajemnicy i jak długo.

**Summary:** Punkt wyjścia jest niewygodny. Firmy i rząd proszą, żeby przyspieszyć przejście na kryptografię postkwantową, ale dowodów na to, przed czym dokładnie się bronimy, nie pokazują. Autor przypomina, że tajna matematyka to nic nowego. Clifford Cocks opracował w brytyjskim GCHQ odpowiednik RSA w 1973 roku, a świat dowiedział się o tym w 1997. Różnica polega na tym, że teraz takie odkrycia mogą robić prywatne firmy za pomocą modeli, do których reszta nie ma dostępu.

Dalej tekst pokazuje, że utajnianie bywa kruche. W marcu Google ogłosiło, że do złamania niektórych systemów na krzywych eliptycznych wystarczy dużo słabszy komputer kwantowy, niż sądzono. Nie pokazało jak, opublikowało tylko dowód z wiedzą zerową. Inni badacze w ciągu kilku miesięcy odtworzyli i poprawili ten wynik. Autor martwi się też o drugą stronę. Dowód sprawdzony przez maszynę może być poprawny i zarazem niezrozumiały dla ludzi, a przy odkryciach co tydzień nikt nie nadąży z ich oceną.

Jego propozycja to niezależne, najlepiej międzynarodowe ciała naukowe, regularny przegląd każdej decyzji o tajności i dostęp do najmocniejszych modeli dla uczelni. Dobrze brzmi zdanie, że tajemnica z datą ważności jest środkiem bezpieczeństwa, a bez niej staje się formą władzy. Tylko kto tej daty przypilnuje? Autor nie mówi, jak takie ciało miałoby zmusić do czegokolwiek agencję wywiadowczą albo firmę z własnym modelem. Nie rozważa też poważnie, że inne państwo może mieć to samo odkrycie i po prostu milczeć. Wtedy nasze procedury obejmują tylko tych, którzy zgodzili się grać uczciwie.

Ostrożnie podchodziłbym też do części faktów. Tekst wspomina, że obie firmy opublikowały wyniki mające obalać Exponential Time Hypothesis i rozstrzygać problem VP kontra VNP. To są zgłoszenia, na których przetrawienie matematycy potrzebują czasu. Doniesienie, że NSA poprosiła o wstrzymanie dalszych badań, pochodzi z Financial Times i nikt go oficjalnie nie potwierdził, co autor uczciwie zaznacza.

**Key takeaways:**
- Możliwość dokonania odkrycia i prawo do decydowania o jego ujawnieniu to osobne sprawy, które dziś trafiają w te same ręce.
- Procedury ujawniania błędów w oprogramowaniu nie odpowiadają na pytania o wrażliwą matematykę.
- Utajnienie nie gwarantuje, że ktoś inny nie dojdzie do tego samego wyniku.

**Why do I care:** To przede wszystkim temat o polityce nauki, ale programiści odczują go w praktyce. Dostaniemy polecenie migracji bez pełnego uzasadnienia i będziemy musieli je tłumaczyć ludziom od budżetu. Ja bym nie czekał na wyjaśnienia. Sprawdziłbym, gdzie nasze aplikacje zależą od konkretnych algorytmów, na przykład przy podpisywaniu tokenów, i czy da się je wymienić bez przepisywania połowy systemu.

**Link:** [Who Gets to Decide Which AI Discoveries the World Can Know About?](https://hackernoon.com/who-gets-to-decide-which-ai-discoveries-the-world-can-know-about)
