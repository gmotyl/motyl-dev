---
title: "Sandbox dla agenta, język Blood, głosowe AI i test, który potrafi oblać"
excerpt: "Gdzie uruchamiać kod pisany przez agenta, czy warto już próbować języka Blood, jak budować głosowe AI i dlaczego test sprawdzający tylko wynik końcowy przepuszcza błędy."
publishedAt: "2026-12-28"
slug: "sandbox-dla-agenta-jezyk-blood-glosowe-ai-claude-code"
hashtags: "#dailydev #ai #agents #docker #security #testing #rust #architecture #generated #pl"
source_pattern: "daily.dev"
---

## Co się dzieje, gdy dajesz agentowi AI dostęp do terminala

**TLDR:** Agent, który instaluje paczki i uruchamia komendy, powinien pracować w odizolowanym środowisku z jawnie nadanymi uprawnieniami. Zwykły kontener Docker to dopiero początek i nie wystarcza do uruchamiania wrogiego kodu.

**Summary:** Savi Saluwadana stawia proste pytanie: gdzie właściwie agent ma wykonywać swój kod? Na twoim laptopie z pełnym dostępem raczej nie. Jedna błędna komenda, złośliwa zależność albo prompt injection i masz kłopot. Na początek autor pokazuje kontener z limitami pamięci, procesora i liczby procesów, bez sieci, z systemem plików tylko do odczytu, bez uprawnień administratora i usuwany po zakończeniu pracy.

Dalej pojawia się Docker Sandboxes, który zamiast współdzielić jądro z gospodarzem stawia lekką maszynę wirtualną. Jest tu jednak haczyk, który łatwo przeoczyć. Domyślnie agent dostaje twój bieżący katalog roboczy, więc jego zmiany lądują od razu na dysku. Dopiero tryb klonowania daje mu prywatną kopię repozytorium, którą przeglądasz przed przeniesieniem zmian do siebie.

Autor proponuje też architekturę platformy, w której agent planuje, osobna warstwa zasad decyduje, co mu wolno, a wykonanie dzieje się w sandboxie z pełnym zapisem tego, co się działo. Sam przyznaje, że sandbox nie oceni, czy dozwolona akcja ma sens. To najuczciwsze zdanie w tekście.

Brakuje mi konkretów tam, gdzie zaczynają się schody. Zarządzanie sekretami i ruch wychodzący z sieci trafiają na listę otwartych problemów i tyle. Przykład z całkowicie wyłączoną siecią jest wygodny, bo agent kodujący zwykle musi coś pobrać. W komentarzach Naveed Kumbhar pisze, że o bezpieczeństwie decydują właśnie ruch wychodzący i poświadczenia, bardziej niż wybór między kontenerem a microVM. Zgadzam się. System plików tylko do odczytu niewiele daje, jeśli agent może użyć długo żyjącego tokena.

**Key takeaways:**
- Sprawdź, czy twój sandbox pracuje na kopii repozytorium, czy na oryginale.
- Ustal listę dozwolonych adresów i dawaj agentowi tylko krótko żyjące tokeny.
- Do kodu wyższego ryzyka rozważ izolację z osobnym jądrem, czyli microVM.

**Why do I care:** Każde instalowanie paczek przez agenta to uruchamianie cudzych skryptów na maszynie, na której często leżą tokeny do npm i chmury. W zespole frontendowym zacząłbym od tego, zanim ktokolwiek włączy tryb automatycznego zatwierdzania. Pięć komponentów platformy możesz sobie na razie darować. Kopia repozytorium, brak produkcyjnych sekretów i przegląd diffa załatwią sporą część sprawy.

**Link:** [What Happens When You Give an AI Agent Access to Your Terminal?](https://daily.dev/posts/9o3EWHtcR)

## Gra napisana w Blood, nowym języku dla agentów

**TLDR:** OrcDev uważa, że Blood warto wypróbować z agentem kodującym, ale nie nadaje się jeszcze do przepisywania produkcyjnych aplikacji. Sam zbudował w nim trójwymiarową grę przeglądarkową w godzinę lub dwie.

**Summary:** Blood to język systemowy na licencji MIT od firmy Anomaly, znanej z OpenCode. Opisywana wersja ma numer 0.0.19. Kompiluje się do kodu natywnego i do WebAssembly, a własność pamięci sprawdza bez garbage collectora i bez parametrów czasu życia, które w Rust potrafią dać w kość.

Najciekawszy wydaje mi się plik SKILL.md, w którym agent dostaje reguły i składnię języka. Nowy język ma zawsze ten sam problem: modele prawie go nie znają, bo nie mają się z czego nauczyć. Dołączenie instrukcji dla agenta to rozsądne obejście. Czy wystarczy przy większym projekcie, tego gra zrobiona w jedno popołudnie nie pokaże.

Zastrzeżenia są poważne. Blood jest w fazie pre-alpha, mechanizm sprawdzania własności ma luki, a kryptografia nie przeszła audytu. Skoro obietnicą jest bezpieczeństwo pamięci bez garbage collectora, dziurawe sprawdzanie własności uderza w sam środek tej obietnicy. Pada też argument, przypisany osobie o imieniu Palani, że wiele przewag w szybkości bierze się z porównywania z niezoptymalizowanym kodem w Rust i z ustawień kompilatora. Zanim ktoś pokaże uczciwy benchmark, traktowałbym liczby o wydajności z dużą rezerwą.

Zaznaczę, że opieram się na krótkim streszczeniu wpisu z daily.dev, więc szczegółów budowy gry nie znam.

**Key takeaways:**
- Blood nadaje się na eksperyment po godzinach, produkcja musi poczekać.
- Plik z instrukcjami dla agenta to dobry sposób na język, którego model nie zna.
- Deklaracje o szybkości wymagają porównania z porządnie zoptymalizowanym Rust.

**Why do I care:** Dla frontendu ciekawy jest tu WebAssembly, ale przy wersji 0.0.19 nie ma czego planować. Bardziej interesuje mnie wzorzec: autorzy bibliotek mogą dostarczać instrukcje dla agentów razem z kodem. Twój wewnętrzny design system też jest dla modelu nieznanym językiem i taki plik by mu się przydał.

**Link:** [I built my own game in Blood, the new language agents love](https://daily.dev/posts/Epdnz4Um1)

## Głosowe AI w 2026 roku: potok albo full-duplex

**TLDR:** Klasyczny potok, czyli zamiana mowy na tekst, model językowy i synteza mowy, prawie dorównuje najlepszemu modelowi full-duplex w rankingu Speech Agent Arena. Zestawienie dwunastu technologii radzi wybierać pod konkretny problem.

**Summary:** Asif Razzaq z Marktechpost zebrał dwanaście technologii głosowych z mijającego roku. Model full-duplex słucha i mówi jednocześnie, więc można mu wejść w słowo. Potok kaskadowy składa się z osobnych klocków. W rankingu Gemini Live Duplex 1 ma 1107 punktów Elo, a Cartesia Managed Agents 1106. Jeden punkt różnicy to dla mnie remis, choć streszczenie nie mówi nic o marginesie błędu.

Za kaskadą przemawiają rzeczy bardzo przyziemne. Możesz podmienić sam model językowy, przeczytać transkrypt i poprawić jeden etap naraz. Kiedy użytkownik mówi, że bot gada bzdury, chcesz wiedzieć, czy źle usłyszał, czy źle pomyślał. Jest też układ z delegowaniem, w którym szybki model głosowy podtrzymuje rozmowę, a wolniejszy agent w tle robi trudniejszą część.

Gorzej wygląda wykrywanie deepfake'ów. Najlepszy z ośmiu detektorów na zbiorze VoxENES 2026 miał equal error rate na poziomie 28,98 procent. To punkt, w którym odsetek przepuszczonych fałszywek zrównuje się z odsetkiem odrzuconych prawdziwych głosów. Z takim wynikiem nie oparłbym na detektorze żadnej decyzji o pieniądzach czy dostępie.

Miałem do dyspozycji tylko streszczenie piętnastominutowego artykułu, więc nie wiem, co autor mówi o kosztach i opóźnieniach. Bez tych dwóch liczb wybór architektury jest zgadywaniem, a ranking preferencji ich nie zastąpi.

**Key takeaways:**
- Potok kaskadowy łatwiej debugować i wymieniać po kawałku.
- Delegowanie pozwala rozmawiać płynnie, gdy trudne zadanie liczy się w tle.
- Głos przestał być wiarygodnym potwierdzeniem tożsamości, a detektory tego nie naprawiają.

**Why do I care:** Jeśli dokładasz głos do aplikacji webowej, zaprojektuj warstwę tak, żeby dało się zmienić dostawcę bez przepisywania interfejsu. Zacząłbym od kaskady, bo transkrypt możesz pokazać użytkownikowi, zapisać w logach i przetestować. Full-duplex brałbym wtedy, gdy naturalne przerywanie jest sednem produktu.

**Link:** [From Full-Duplex Models to Voice Computer Use: Top 12 Voice AI Technologies of 2026](https://daily.dev/posts/epAOtWuck)

## Dwanaście porad do Claude Code i test, który musi umieć oblać

**TLDR:** Vladislav Guzey przeszedł przez dwanaście porad Borisa Cherny, twórcy Claude Code, i za najważniejszą na start uznał danie agentowi sposobu na sprawdzenie własnej pracy. Pokazuje to na liczniku zadań, którego błąd przechodzi test patrzący tylko na wynik końcowy.

**Summary:** Przykład jest mały i dlatego dobry. Licznik pokazuje, ile zadań zostało. Masz dwa, odhaczasz jedno i cofasz. Poprawna wersja pokazuje kolejno dwa, jeden, dwa. Zepsuta pokazuje trzy razy dwa. Test sprawdzający samą końcówkę zaliczy obie. Przyczyna błędu to liczba zadań zapisana raz na początku i zwracana potem bez końca.

Wniosek dla pracy z agentem jest taki, że test trzeba sprawdzać po każdym kroku i najpierw zobaczyć, jak oblewa. Guzey w swoim prompcie każe uruchomić test przed zmianą, nie ruszać pliku z testem, naprawić błąd i pokazać oba wyniki. Zakaz ruszania testu ma znaczenie, bo inaczej agent może poprawić sprawdzian zamiast kodu.

Pozostałe porady to między innymi trzymanie powiązanej pracy w jednym projekcie, długie testy w chmurze, tryb automatyczny na kopii bez produkcyjnych sekretów, dostęp przez MCP tylko do odczytu do nieudanego przebiegu na GitHubie i zapisywanie w CLAUDE.md reguł, których model sam nie zgadnie. Autor radzi też, żeby recenzent kodu pokazywał błąd, który da się odtworzyć.

Czego mi brakuje? Licznik z dwoma zadaniami mieści się w głowie, a prawdziwe błędy interfejsu biorą się z asynchroniczności, cache i kolejności zdarzeń. Tam napisanie testu, który oblewa z właściwego powodu, jest najtrudniejszą częścią zadania i sam prompt tego nie załatwi. Nie ma też słowa o tym, ile kosztuje takie ciągłe sprawdzanie.

**Key takeaways:**
- Testuj stany pośrednie, bo poprawny wynik końcowy może ukrywać martwy licznik.
- Zobacz czerwony test, zanim zaufasz zielonemu.
- Powiedz agentowi wprost, że pliku z testem nie wolno mu zmieniać.

**Why do I care:** Nieodświeżający się stan to chleb powszedni w React i jego okolicach. Test, który klika jak użytkownik i sprawdza ekran po każdej akcji, przyda ci się także bez agenta. Z agentem staje się warunkiem, żeby w ogóle wierzyć w jego "naprawione".

**Link:** [Which of Boris Cherny's 12 Claude Code tips would you try first?](https://daily.dev/posts/6k6ntYGxr)
