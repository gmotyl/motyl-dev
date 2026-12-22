---
title: "Kent Beck o zmęczeniu pracą z AI i szukaniu piękna w kodzie"
excerpt: "Relacja z sesji na żywo, podczas której Kent Beck pytał, jak wyglądałyby narzędzia dopasowane do ludzkich potrzeb, a nie do potrzeb modelu."
publishedAt: "2026-12-22"
slug: "kent-beck-genie-session-piekno-w-kodzie"
hashtags: "#kentbeck #ai #agents #rust #dx #refactoring #generated #pl"
source_pattern: "Kent Beck"
---

## Genie Session Recap: Using Google's Antigravity to Search for Beauty

**TLDR:** Kent Beck po całym dniu pracy z AI poczuł się wypalony i zapytał, jak wyglądałyby narzędzia dostosowane do człowieka. Na sesji z blisko 300 osobami szukał z modelem piękna i brzydoty w swoim drzewie B+ napisanym w Rust.

**Summary:** Beck opisuje dzień, po którym poczuł się wyczerpany i jakby odrętwiały. Z programowania zniknęło wiele rzeczy, które go wcześniej karmiły, kiedy pisał kod własnymi rękami. Czasem model działa jak magia. Innym razem człowiek godzinami kłóci się z nim o rzecz, którą sam napisałby w pięć minut: "zrób to", "zrobiłem", "nie, nie zrobiłeś". Do tego odpowiedzi przychodzą akurat na tyle wolno, że rozbijają flow i kuszą, żeby robić coś innego obok. Beck uważa to za zły pomysł dla energii i dla efektów pracy.

Jego diagnoza jest taka, że coraz częściej to my dopasowujemy się do potrzeb modelu, a nie odwrotnie. Dlatego zapytał, jak wyglądałyby narzędzia, w których to model dostosowuje się do ludzkich potrzeb. Na sesji na żywo zebrało się prawie 300 osób, a tematem była potrzeba doświadczania piękna w kodzie. Beck wybrał ją celowo, bo trudno o coś dalszego od argumentu o zwrocie z inwestycji.

Materiałem była szósta iteracja jego drzewa B+ w Rust, pierwotnie wygenerowana jednym strzałem przez Gemini i dostrojona tak, by bić BTreeMap ze standardowej biblioteki. Beck lubi to drzewo jako benchmark, bo zewnętrzne API jest malutkie, czyli get, put, delete i iteracja po zakresie, a w środku siedzą ostre niezmienniki i surowa pamięć upakowana pod linie cache. Skoro najszybszy sposób na prototyp przyszłego środowiska to kazać obecnemu modelowi je zasymulować, użyli go do szukania zarówno piękna, jak i brzydoty.

Za piękne uznali kilka rzeczy. Cała arytmetyka na surowych wskaźnikach siedzi w jednym module węzła i nigdzie indziej. Liście i węzły wewnętrzne są upakowane tak, by mieściły się w linii cache, bez niczego do usunięcia. Szybka ścieżka wstawiania do liścia omija śledzenie podziałów rodzica w 19 przypadkach na 20, bo liść zwykle nie jest pełny. Pięciosłowowy kursor RawCursor mieści się w rejestrach, a cienkie typy uprawnień dookoła niego sprawiają, że pięć trudnych przypadków brzegowych trzeba poprawnie obsłużyć tylko w jednym miejscu.

Potem zapytali model o najbrzydszy kod, który został. Zamiast wykładu o estetyce wskazał zagnieżdżoną zupę z wbudowanych strażników zwalniania w dwóch funkcjach, drop_nodes i clone_tree. Wszyscy zgodzili się, że wygląda kiepsko. Poprosili o czystszą strukturę, zagnieżdżenia zastąpiły dwa małe prymitywy na najwyższym poziomie, a kolejnością zwalniania zajął się odwrotny porządek dropów w Rust. Zmiana poszła do repozytorium.

**Key takeaways:**
- Praca z AI przez cały dzień może męczyć, bo opóźnienia odpowiedzi rozbijają flow, a spory z modelem o drobiazgi zjadają energię.
- Pytanie "jaki jest najbrzydszy kod w projekcie" dało lepszy efekt niż prośba o wykład o estetyce.
- Izolowanie kodu unsafe w jednym module i cienkie typy uprawnień wokół kursora ograniczają miejsca, w których łatwo o błąd.
- Beck traktuje model jako symulator przyszłego środowiska programisty.

**Why do I care:** Zgadzam się z diagnozą zmęczenia, bo widzę je w zespołach, które przeszły na pracę z agentami. Mam jednak zastrzeżenie. Beck zakłada, że piękno kodu jest potrzebą, której narzędzia powinny służyć, ale nie mówi, jak to zmierzyć ani jak obronić przed kimś, kto liczy koszty. Pomija też, że sesja odbyła się na kodzie jednego doświadczonego autora, w małej bibliotece z maleńkim API. W typowej aplikacji frontendowej z piętnastoma osobami "piękno" będzie sporne. Praktyczna lekcja jest za to prosta: pytaj model o najbrzydsze miejsca w repozytorium i zawęź refaktoryzację do jednego konkretnego miejsca. To działa od jutra. Warto też pamiętać, że sesję sponsorował Google Antigravity, więc entuzjazm dla tego środowiska czytałbym z tą wiedzą.

**Link:** [Genie Session Recap: Using Google's Antigravity to Search for Beauty](https://newsletter.kentbeck.com/p/genie-session-recap-using-googles)
