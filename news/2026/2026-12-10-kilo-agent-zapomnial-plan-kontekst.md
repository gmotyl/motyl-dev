---
title: "Agent znowu zapomniał plan? Problem zwykle leży w kontekście, nie w pamięci"
excerpt: "Blog Kilo zbiera wnioski z konferencji All Day AI o tym, dlaczego długie sesje z agentem się psują i co zrobić, zanim po raz trzeci wytłumaczysz ten sam plan."
publishedAt: "2026-12-10"
slug: "kilo-agent-zapomnial-plan-kontekst"
hashtags: "#kilo #ai #agents #llm #devtools #productivity #generated #pl"
source_pattern: "Kilo"
---

## Your Agent Forgot the Plan Again?

**TLDR:** Im dłużej trwa rozmowa z agentem, tym częściej cytuje on stary plan i łamie twoje reguły. Autor zebrał wystąpienia z konferencji All Day AI i pokazuje, że winny jest zwykle kontekst. Czasem agentowi brakuje informacji, a czasem ma ich za dużo albo trzyma się nieaktualnej decyzji.

**Summary:** Tekst zaczyna się od znanej frustracji. Długa sesja z agentem robi się coraz gorsza, mimo że intuicyjnie więcej kontekstu powinno pomagać. Autor przywołuje test Chroma na 18 modelach, w którym wyniki przy dłuższym wejściu stawały się mniej stabilne, oraz benchmark agentów z 2026 roku, gdzie zarządzanie kontekstem poprawiało rezultaty. Dorzuca prognozę Forrestera, według której w 2027 roku tylko jedna na cztery firmowe próby zbudowania warstwy kontekstu uniesie agentów na skalę produkcyjną.

Dalej jest przegląd wystąpień. Josh Walker z Ren opisał wymyślony start produktu. W poniedziałek zatwierdzono premierę w USA i Europie, we wtorek Europę wstrzymano, a w środę pojawiła się luźna notatka sugerująca, że Europa jednak wraca, choć nikt jej nie zatwierdził. Agent, który waży wszystkie cztery wpisy tak samo, poleci zły krok. Jego rada brzmi tak, że system ma zapisywać, kiedy decyzja zaczęła obowiązywać, a nie tylko kiedy system się o niej dowiedział. Gdy zatwierdzenia nie rozstrzygają sporu, ma odpowiedzieć, że nie wie, albo eskalować. Dinesh Pamcheti pokazał to samo na liczbach. Dwie osoby pytają agenta, ile firma zbierze gotówki w tym kwartale, i dostają różne sumy, bo zapytanie nie wiedziało, czy chodzi o kwartał kalendarzowy czy finansowy. Jego agent w takiej sytuacji pyta właściciela metryki i nie zgaduje. Abdullah Rashid z Cleartraced dodaje do instrukcji linijkę, żeby przy braku danych zwracać null. Bez niej agent pytany o numer zamówienia na fakturze, która go nie ma, wpisuje numer faktury.

Brakujący element bywa też poza wszystkimi systemami. Sanjeev Sharma z StackGen opowiedział o awarii u klienta z wieloma chmurami, gdzie każdy z ponad ośmiu dostawców świecił na zielono. Przyczyną było opóźnienie w sieci podwykonawcy, której telemetrii nikt nie zbierał, bo przepisany kontrakt tego nie wymagał. Szukanie przyczyny zajęło cztery dni i według niego kosztowało pewnie kilka milionów dolarów. Dmitry Orlyakov sprawdził na laptopie z małym lokalnym modelem, że ten sam agent z tym samym kodem zgadywał przyczynę z logów tekstowych, a przy logach strukturalnych z identyfikatorami śladów, wersją builda, plikiem i linią wskazywał ją trafnie. Cel to nie więcej danych, tylko dane lepiej ze sobą połączone.

Są też wystąpienia o drugiej stronie, czyli o nadmiarze. Adam Ribaudo mówi, że dwadzieścia definicji metryk działa, a przy dwustu zaczynają ginąć, więc ogranicza nawet liczbę wierszy, jakie zapytanie może zwrócić. Instrukcje systemowe nazywa grzeczną sugestią, więc ważne reguły należą do mechanizmów deterministycznych. Herbert Maschke zapisuje najpierw co, dlaczego i jak w Markdownie, tnie pracę na paczki na miarę jednego agenta i numeruje każdą decyzję z planowania. Jego hasło brzmi, że kontekst to budżet, nie wiadro, i radzi trzymać sesję poniżej około 20 procent okna. Siddharth Arun z Salesforce proponuje, żeby po awarii w połowie zadania nie zaczynać od zera, tylko zachować ukończone kroki, sprawdzić, co się zmieniło, i powtórzyć tylko to, na co zmiana wpływa.

Autor sprowadza to do jednego pytania diagnostycznego. Agentowi brakuje dowodów, trzyma się starej decyzji, czy siedzi w rozmowie tak długiej, że obowiązującą decyzję trudno w niej znaleźć? Opisuje własny przypadek z pisania tego wpisu. Agent z czasem pomijał jego reguły, dawał konspekt przed researchem i brał tytuły z programu zamiast ze slajdów. Pomogło odesłanie go do plików z regułami i wymuszenie zapisu każdego kroku w pliku statusu. Na koniec jest lista pięciu praktyk i opis nowości w Kilo Desktop 1.0.1 z 7 grudnia, czyli licznika zapełnienia okna kontekstu, opcji rozwidlenia rozmowy z dowolnej wiadomości, trybu czytania planów na pełnym ekranie i okna z opcją naprawy w czacie po nieudanym commicie.

**Key takeaways:**
- Długa sesja psuje się z trzech powodów. Agentowi brakuje dowodów, trzyma się starej decyzji albo za bardzo zapchał okno kontekstu.
- Agent powinien mieć wolno odpowiedzieć "nie wiem", zostawić pole puste albo zatrzymać się i zapytać, gdy dwie instrukcje się wykluczają.
- Twarde reguły lepiej trzymać w sprawdzeniach, których agent nie może zmienić, a nie w prompcie.
- Zamiast zaczynać od zera, rozwidl rozmowę od ostatniej poprawnej wiadomości albo cofnij się i popraw ją w repozytorium Git.
- Decyzję, która obowiązuje, zapisz w pliku czytanym przez agenta, a pozostałą część rozmowy zostaw w spokoju.
- Wpis pełni też funkcję reklamy Kilo Desktop 1.0.1, więc końcowa lista funkcji ma sprzedawać narzędzie.

**Why do I care:** To jest wpis o czymś, co każdy z nas już przeżył, a najbardziej przydatne są tu rzeczy tanie. Plik z decyzjami w repozytorium, plik statusu, który agent czyta na początku, i reguły egzekwowane przez CI zamiast prośby w prompcie. To nie wymaga żadnego konkretnego narzędzia. Mam za to zastrzeżenie. Większość tez opiera się na pojedynczych anegdotach z konferencji i jednym eksperymencie na laptopie, bez liczb o tym, ile naprawdę dają. Granica 20 procent okna też jest czyjąś regułą kciuka, nie wynikiem pomiaru. Zrób więc test, który autor podsuwa na końcu. Zadaj to samo pytanie w długim czacie i w nowym, z samą obowiązującą decyzją, i zobacz, co się stanie u ciebie.

**Link:** [Your Agent Forgot the Plan Again?](https://blog.kilo.ai/p/your-agent-forgot-the-plan-again)
