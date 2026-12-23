---
title: "GPT-6.3 Astra buduje grę 3D: pociąg świąteczny, solver i błędy kamery"
excerpt: "Zespół Kilo kazał GPT-6.3 Astra zaprojektować i wdrożyć grę świąteczną, a potem opisał, co w tym projekcie zadziałało i co trzeba było poprawiać ręcznie."
publishedAt: "2026-12-22"
slug: "gpt-63-astra-long-way-north-gra-3d"
hashtags: "#kilo #ai #llm #testing #playwright #generated #pl"
source_pattern: "Kilo"
---

## Co GPT-6.3 Astra zbudował, gdy ładne demo nie wystarczało

**TLDR:** Zespół Kilo dał modelowi GPT-6.3 Astra dłuższe zadanie niż jednorazowe demo. Miał zaprojektować i wdrożyć grę świąteczną z zasadami, powodem do ponownej gry i publicznym adresem URL. Model zrobił dwie wersje, turową planszę 2D i grę 3D w czasie rzeczywistym, a autorzy opisali też błędy, przy których potrzebny był człowiek.

**Summary:** Punkt wyjścia jest rozsądny. Pierwszy ładny render prawie niczego nie sprawdza, więc zamiast prosić o efektowny ekran, autorzy zażądali całego produktu. Gra nazywa się The Long Way North. Prowadzisz nakręcany pociąg pocztowy przez trzy wioski, zbierasz prezenty na nazwanych przystankach i wracasz z nimi na pocztę, zanim skończy się klucz. Prawdziwa zagadka polega na tym, ile prezentów zabrać naraz. Każdy prezent dodaje wagon, wagon blokuje wyjścia z przystanków, a rozładunek kilku prezentów jednocześnie zwraca tury. Jeden prezent nie daje nic, dwa dają jedną turę, trzy dwie. Można więc zyskać tylko przez ryzykowne łączenie dostaw, a przy zbyt dużym ładunku pociąg zamyka sobie wszystkie wyjścia i utyka.

Pierwsza wersja była planszą 2D i miała coś, co mnie przekonuje bardziej niż grafika. Model napisał do niej solver przeszukujący stany gry w głąb i sprawdzający, czy da się ukończyć każdą miejscowość. Solver przeszedł po wszystkich 15 kombinacjach miasta, rozkładu i ulepszenia. Za pierwszym razem 7 z nich okazało się nie do wygrania. Model przesunął prezenty i poprawił budżety tur, aż każda kombinacja miała zwycięską ścieżkę, a te 15 ścieżek stało się testami regresji. To jest rozsądna inżynieria, a nie sztuczka pod demo.

Potem ludzie zagrali i wyszło, że to planszówka widziana z góry, a miał być pociąg. Poprosili o wersję z kamerą z trzeciej osoby i grą w czasie rzeczywistym. Model przebudował prezentację i sterowanie, ale zostawił silnik reguł bez zmian. Gracz wybiera zjazd na następnej zwrotnicy, gdy pociąg już jedzie. Karty na dole pokazują wyjścia, zablokowane są oznaczone kłódką, pasek odlicza dystans, a jedno cofnięcie pozwala naprawić zły wybór. Cała geometria opiera się na jednej funkcji krzywej, która ustawia tory, lokomotywę, kamerę, minimapę i każdy wagon. Wszystkie modele powstały proceduralnie, bez pobranych zasobów, a dźwięk jest syntezowany przez WebAudio.

Najciekawsza jest lista błędów. Kamera strojona pod jeden szeroki viewport wycinała lokomotywę na telefonie. Pierwsza poprawka odsunęła ją dalej, co zadziałało na 1366 pikselach, ale na innych rozmiarach kamera wpadała w sosnę. Drugi problem pojawił się po skręcie, bo kierunek lokomotywy spóźnia się za torem, więc kamera na chwilę wypadała w stronę drzew. Rozwiązanie polegało na zakotwiczeniu kamery do toru za pociągiem i przesunięciu jednej sosny. Autorzy sami piszą, że obie poprawki wzięły się z mierzenia sceny i oglądania klatek, a nie z lepszego promptu.

Testy obejmowały 21 przypadków reguł, 9 testów jazdy oraz pełne przejścia kampanii w Playwright na wdrożonym adresie, na desktopie i emulowanym telefonie. Layout sprawdzono na 20 rozmiarach ekranu. Autorzy uczciwie dodają, że nikt jeszcze nie zbadał, czy gra jest zabawna, bo automat zna wygrywające trasy z reguł, a gracz musi je odkryć sam. Sesja kosztowała 60,61 dolara, z czego 59,35 przypadło na GPT-6.3 Astra.

Wnioski autorów są trzeźwe. Model utrzymał spójność dużej ilości stanu, ale robił pewne siebie błędy drugiego rzędu. Nie zauważył też sam, że plansza nie pasuje do pomysłu jazdy pociągiem. To wymagało człowieka, który zagra i powie, że coś jest nie tak.

**Key takeaways:**
- Solver sprawdzający wygrywalność wykrył, że 7 z 15 konfiguracji nie da się ukończyć, i dał gotowe testy regresji.
- Błędy kamery dało się naprawić dopiero po zmierzeniu geometrii i obejrzeniu klatek na wielu rozmiarach ekranu.
- Model dobrze zamienia uwagi na działający kod, ale sam nie uznał, że wynik wymaga przemyślenia od nowa.
- Testy automatyczne nie mówią nic o tym, czy gra jest zabawna.

**Why do I care:** Dla mnie najcenniejsze jest to, że wartość tej historii leży w pętli weryfikacji, a nie w samym modelu: solver, testy jazdy, Playwright na produkcji i zrzuty ekranu. To dokładnie to, co powinienem wymagać od zespołu pracującego z agentami. Autorzy omijają jednak pytania o koszt utrzymania takiego kodu i o to, ile razy człowiek musiał poprawiać kierunek, a przecież 60 dolarów za jedną małą grę to nie jest zaniedbywalna liczba. Jeśli architekt ma wyciągnąć jedną lekcję, to taką, że ostatnie słowo o jakości nadal należy do człowieka, który gra i patrzy.

**Link:** [What GPT-6.3 Astra Built When a Pretty Demo Wasn't Enough](https://blog.kilo.ai/p/what-gpt-63-astra-built-when-a-pretty)
