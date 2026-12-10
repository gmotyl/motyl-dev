---
title: "Jak AI zmienia CI/CD, czyli dlaczego agenci utykają na buildzie"
excerpt: "Agenci piszą kod szybciej niż pipeline zdąży go sprawdzić, więc wąskim gardłem staje się CI, a nie samo programowanie."
publishedAt: "2026-12-09"
slug: "jak-ai-zmienia-ci-cd-agenci-utykaja-na-buildzie"
hashtags: "#refactoring #cicd #ai #agents #devops #productivity #caching #generated #pl"
source_pattern: "Refactoring"
---

## How AI is changing CI/CD

**TLDR:** Agenci AI generują kod szybciej, niż tradycyjne CI jest w stanie go zweryfikować, więc czas oczekiwania na build zjada zyski z szybszego pisania. Autor proponuje trzy rzeczy. Uruchamianie CI na żądanie z linii poleceń, cache oparty na zawartości plików i pipeline w formie grafu zadań zamiast jednej maszyny na każdy job.

**Summary:** Punkt wyjścia jest prosty. Agenci są szybcy, a mimo to całość nie dowozi funkcji wyraźnie szybciej. Część winy leży po stronie review i kontekstu, ale spora część to zwykłe czekanie na build. Autor cytuje raport Liz Fong-Jones z Honeycomb, którego zespół zwiększył przepustowość około 2,5 raza dzięki AI. Jedna z głównych lekcji brzmi, że szybkie CI przestało być miłym dodatkiem, a stało się warunkiem, by przyspieszenie z AI miało jakąkolwiek wartość.

Matematyka jest bezlitosna. Dla człowieka piętnastominutowy build jest irytujący, ale do przeżycia, bo przełącza się na inne zadanie. Dla agenta jest odwrotnie, bo napisanie kodu trwa krócej niż CI. Sześćdziesiąt minut pracy nad zmianą przy piętnastu minutach builda to rozsądna proporcja. Pięć minut generowania przy tych samych piętnastu oznacza, że kolejka buildów dyktuje tempo wszystkiego. W Honeycomb build przez lata mieścił się w dziesięciu minutach, a po napływie kodu generowanego przez AI P95 przekroczyło trzynaście minut i gwałtownie przybyło niestabilnych testów. Stripe ma to samo w większej skali. Około pięćdziesięciu tysięcy buildów tygodniowo, a ich autonomiczni agenci Minions wypuszczają ponad tysiąc zmergowanych PR-ów tygodniowo. Każdy przebieg Minion dostaje najwyżej dwie rundy CI, bo CI kosztuje tokeny, moc obliczeniową i czas.

Pierwszy pomysł to uruchamianie prawdziwego pipeline'u na lokalnych, niezacommitowanych zmianach, jedną komendą. Dziś CI startuje na zdarzeniach z gita, więc agent musi zacommitować, wypchnąć zmiany i otworzyć PR, żeby w ogóle się czegoś dowiedzieć. Testy lokalne to półśrodek, bo środowisko jest inne, brakuje usług, a pełnego zestawu często nie da się odpalić na laptopie. Trigger na PR zostaje, ale jest tylko jednym ze sposobów startu. Wynik musi być czytelny dla agenta, żeby ten wiedział, czy zmiana przechodzi, bez otwierania PR-a.

Drugi pomysł to cache oparty na zawartości. Każdy krok jest identyfikowany przez komendę i dokładną zawartość plików, od których zależy. Jeśli ten sam krok już działał na tych samych danych, CI bierze gotowy wynik i go pomija. To idea znana z warstw Dockera, tylko zastosowana do całego pipeline'u. Autor przyznaje, że ręcznie konfigurował cache na Jenkinsie z kluczami z lockfile'ów i często go wyłączał dla świętego spokoju. Stripe doszło do podobnego efektu inną drogą. Selektywne uruchamianie testów zapisuje, których plików dotyka każdy test, i odpala tylko te, których pliki się zmieniły. Średnio to około 5 procent zestawu w Ruby, mediana 0,5 procent, za mniej niż 10 procent kosztu pełnego przebiegu. Trzeci pomysł z agendy, czyli graf zadań zamiast jednej maszyny wirtualnej na job, w dostępnym fragmencie tekstu jest tylko zapowiedziany.

**Key takeaways:**
- Przy agentach to czas builda, a nie pisanie kodu, wyznacza liczbę iteracji na godzinę.
- CI powinno dać się uruchomić z CLI na niezacommitowanych zmianach, z wynikiem czytelnym dla agenta.
- Cache po zawartości plików i selektywne testy tną koszt i czas bez ręcznego żonglowania kluczami.
- Limit rund CI, jak w Stripe, to obejście kosztów, a nie rozwiązanie problemu.

**Why do I care:** Widzę tu temat architektoniczny, nie narzędziowy. Jeśli zespół wpuszcza agentów do repo, a pipeline trwa kwadrans i bywa flaky, to dokłada paliwo do silnika, który stoi na światłach. Artykuł powstał we współpracy z RWX, więc trzeba czytać go z poprawką na to, że autor sprzedaje konkretny typ platformy. Tego, że te same efekty da się uzyskać na obecnym CI przez lepszy podział na kroki i rzetelny cache, nie da się wykluczyć, i tu brakuje liczb porównawczych. Mimo to kierunek jest słuszny. Zacząłbym od zmierzenia, ile procent buildów powtarza niezmienioną pracę, bo to najtańszy zysk.

**Link:** [How AI is changing CI/CD](https://refactoring.fm/p/how-ai-is-changing-cicd)
