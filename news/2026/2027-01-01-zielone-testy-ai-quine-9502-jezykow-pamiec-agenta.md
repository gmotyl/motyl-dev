---
title: "Zielone testy od AI, quine w 9502 językach i pamięć agenta jako konfiguracja"
excerpt: "Co agent naprawdę sprawdza, pisząc testy, ile dowodzi pętla w 9502 językach i dlaczego zapis do pamięci agenta warto traktować jak zmianę w konfiguracji."
publishedAt: "2027-01-01"
slug: "zielone-testy-ai-quine-9502-jezykow-pamiec-agenta"
hashtags: "#dailydev #ai #agents #testing #react #devops #llm #math #security #generated #pl"
source_pattern: "daily.dev"
---

## Czy DevOps straci znaczenie w 2027 roku?

**TLDR:** Pavan Belagatti odpowiada, że nie. Agenci mają przejąć wykonywanie kolejnych kroków dostarczania oprogramowania, ludzie mają nimi zarządzać, a całość nadal potrzebuje solidnych podstaw DevOps.

**Summary:** Autor porównuje dwa sposoby pracy. W klasycznym DevOps człowiek prowadzi każdy krok, narzędzia wykonują zadane z góry czynności, a awarie diagnozują ludzie. W tym, co nazywa fabryką oprogramowania opartą na AI, agent sam zbiera kontekst, ustala właściciela usługi i jej zależności, szuka przyczyny, pisze poprawkę, uruchamia testy i wystawia pull request do akceptacji. Ludzie pilnują bramek w krytycznych momentach.

Obiecuje przy tym, że problem, nad którym programista siedział godziny albo dni, zniknie w kilka minut. Nie podaje żadnego przykładu z pomiarem. Warto też wiedzieć, że wpis kończy się odesłaniem do poradnika autora o budowaniu takich fabryk, więc ma on interes w tym, żeby temat brzmiał pilnie.

Najciekawsza uwaga padła w komentarzu. Naveed Kumbhar pisze, że agent jest tylko tak dobry, jak dane o właścicielach, logi i historia wdrożeń, do których ma dostęp, a w większości firm brakuje ich albo są nieaktualne. Widział automat, który z pełnym przekonaniem zrestartował nie tę usługę, bo katalog wskazywał zespół, który już nie istniał. Akceptacja przez człowieka niewiele pomoże, jeśli człowiek ocenia wniosek zbudowany na złych danych.

Tego właśnie autor nie rozważa. Kto utrzymuje katalog usług, ile to kosztuje i kto odpowiada, gdy zatwierdzona poprawka położy produkcję? Bez odpowiedzi na te pytania diagram z agentami jest tylko diagramem.

**Key takeaways:**
- Zdaniem autora DevOps się zmienia, ale pozostaje fundamentem pracy z agentami
- Aktualność danych o usługach i właścicielach decyduje o jakości diagnozy agenta
- Obietnica naprawy w kilka minut nie jest we wpisie poparta pomiarami

**Why do I care:** Zanim wpuściłbym agenta do obsługi incydentów, sprawdziłbym, czy nowy człowiek w zespole potrafi z naszej dokumentacji ustalić, czyja jest usługa i co ostatnio na nią wdrożono. Jeśli nie potrafi, agent też nie będzie, tylko że zrobi to szybciej i z większą pewnością siebie. We frontendzie dotyczy to choćby map źródeł, wersji wydań i powiązania błędu z konkretnym wdrożeniem.

**Link:** [Is DevOps Going To Be Irrelevant in 2027?](https://daily.dev/posts/ainPLU3lx)

## 20 błędów w aplikacji React i testy, które świecą na zielono

**TLDR:** Testy pisane przez AI mogą przechodzić i jednocześnie ukrywać istniejące błędy. W eksperymencie z 12 przebiegami Claude Code to, ile z nich agent zgłosił, mocno zależało od promptu.

**Summary:** Chris Ebube Roland wziął małą aplikację w React, dołożył do niej celowo wprowadzone błędy i kazał Claude Code pisać testy. Gdy agent dostawał sam kod, zgłosił tylko 1 z 11 znanych problemów. Po dodaniu spisanych wymagań i trzech reguł testowania zgłaszał 10 albo 11.

Ta różnica ma proste wyjaśnienie. Jeśli jedynym źródłem prawdy jest kod, to test opisuje, co kod robi, a nie co powinien robić. Błąd zostaje wtedy zapisany w asercji jako oczekiwane zachowanie i od tej chwili pipeline go broni.

Testy wyłapały 228 z 240 sprawdzeń przeciwko dołożonym błędom. Brzmi dobrze, ale to osobna miara od tego, czy agent powiedział człowiekowi, że coś w aplikacji jest nie tak. Autor radzi dać agentowi wymagania, poprosić o raportowanie problemów, a potem samemu zepsuć jakąś linię i zobaczyć, czy test obleje.

Zastrzeżenia są poważne i widać je już w opisie. To jedna aplikacja i jeden model, a najlepszy prompt powstał po obejrzeniu wcześniejszych wpadek. To trochę jak pisanie pytań egzaminacyjnych po przeczytaniu odpowiedzi. Nie wiemy, jak te same trzy reguły zadziałają na dużym kodzie, w którym wymagań nikt nigdy nie spisał. A to jest zwykła sytuacja, nie wyjątek.

**Key takeaways:**
- Sam kod jako kontekst dał 1 zgłoszony problem z 11
- Spisane wymagania z trzema regułami testowania podniosły wynik do 10 lub 11
- Celowe zepsucie linii to tani sposób sprawdzenia, czy test potrafi oblać
- Wynik pochodzi z jednej małej aplikacji, więc nie przenosiłbym liczb na swój projekt

**Why do I care:** Pokrycie kodu z testów generowanych przez agenta nie mówi mi prawie nic. W przeglądzie chcę widzieć, z jakiego wymagania wynika asercja, a przy ważnych ścieżkach chcę zobaczyć test, który oblał po celowej zmianie. Jeśli zespół nie ma spisanych wymagań, to od tego zacząłbym, bo lepszy prompt ich nie zastąpi.

**Link:** [I seeded 20 bugs into a React app across 12 Claude Code runs. Here is what prompt rules catch real bugs and why green AI test suites still hide failures.](https://daily.dev/posts/2yxSlG9Em)

## 9502 języki programowania w jednej pętli

**TLDR:** Geoffrey Huntley zbudował łańcuch programów w 9502 językach, w którym każdy wypisuje następny, aż wraca oryginał co do bajta. Twierdzi, że modele potrafią już programować we wszystkich istniejących językach, i z tym twierdzeniem mam problem.

**Summary:** Projekt nazywa się Blood Ouroboros i jest tak zwaną sztafetą quine'ów. Quine to program, który wypisuje własny kod. Tutaj program w pierwszym języku wypisuje program w drugim, ten w trzecim i tak dalej, aż pętla się domyka. Całość działa w odciętych od sieci środowiskach Wasmer 7.6.0. Poprzedni rekord wynosił 128 języków, więc skok jest ogromny.

Kod we wszystkich tych językach napisał i zdebugował rój agentów. Huntley wyciąga z tego wniosek, że składnia przestała być wąskim gardłem, a liczy się pętla, w której agent dostaje piaskownicę i porównuje wynik z oczekiwanym bajt po bajcie, aż się zgodzi. Kod jest dostępny na GitHubie.

Z pierwszą częścią trudno się spierać. Agent z piaskownicą i jednoznaczną informacją zwrotną potrafi wydusić działający kod z bardzo egzotycznych języków. Szerszy wniosek jest słabszy i część komentujących to wytknęła. Quine w sztafecie ma wypisać tekst. Nic nie mówi o obsłudze błędów, bibliotekach, współbieżności ani o tym, czy ktokolwiek chciałby ten kod utrzymywać.

Brakuje mi też rachunku. Opis nie podaje, ile kosztowały te przebiegi ani ile razy człowiek musiał coś popchnąć. No i sukces zależał od tego, że poprawność dało się sprawdzić automatycznie i w stu procentach. Większość zadań biznesowych nie ma takiego luksusu.

**Key takeaways:**
- Łańcuch obejmuje 9502 języki wobec wcześniejszego rekordu 128
- Dokładna, automatyczna informacja zwrotna pozwoliła agentom dokończyć zadanie
- Wypisanie tekstu w danym języku to za mało, by mówić o umiejętności programowania w nim

**Why do I care:** Dla mnie lekcja dotyczy projektowania pętli. Tam, gdzie mam twarde kryterium, na przykład porównanie migawek, kontrakt API albo kompilator typów, mogę dać agentowi dużo swobody. Tam, gdzie kryterium brzmi "ma wyglądać dobrze i być czytelne", ten rekord niczego mi nie obiecuje.

**Link:** [9,502 programming languages in one self-reproducing loop](https://daily.dev/posts/qbqD9Gpnj)

## AI tworzy matematykę, która dziwi samych ekspertów

**TLDR:** Według TechCrunch, powołującego się na New York Times, agenci OpenAI złamali hipotezę Riemanna metodą, której czołowi matematycy jeszcze w pełni nie rozumieją. Trzy tygodnie wcześniej badacz z Anthropic ogłosił dowód zrobiony z Claude zupełnie inną drogą.

**Summary:** Podejście OpenAI nazywa się teraz geometrią tensorową i wyrosło z pracy nad problemem dotyczącym układów logicznych w chipach. To ciekawa droga, bo punkt wyjścia leżał daleko od teorii liczb.

James Maynard, teoretyk liczb z Oksfordu i wcześniejszy sceptyk, mówi, że te systemy zaczynają budować prawdziwe teorie. To mocniejsze stwierdzenie niż to, że maszyna przeszukała dużo wariantów i trafiła. Jednocześnie autorzy doniesienia zaznaczają, że w fizyce i biologii będzie trudniej, bo nowe idee trzeba tam sprawdzić w świecie rzeczywistym.

Czytałem tu tylko krótkie streszczenie, więc jestem ostrożny. Nie wynika z niego, w jakim zakresie metodę OpenAI niezależnie zweryfikowano ani czy twierdzenie obejmuje hipotezę w pełnym brzmieniu. Przy tak dużym roszczeniu to pierwsze rzeczy, które chciałbym wiedzieć. Brakuje też pytania, co daje wynik, którego ludzie nie potrafią wyjaśnić. Poprawny dowód odpowiada na pytanie, czy coś jest prawdą, ale matematycy chcą również wiedzieć dlaczego.

**Key takeaways:**
- Doniesienie mówi o metodzie OpenAI, której eksperci jeszcze nie rozumieją w pełni
- Claude miał dojść do dowodu zupełnie inną drogą
- Streszczenie nie opisuje zakresu niezależnej weryfikacji

**Why do I care:** To przede wszystkim wiadomość dla nauki, na mój backlog nie wpływa. Widzę w niej jednak znajomy problem: dostajesz rozwiązanie, które prawdopodobnie działa, i nikt w zespole nie umie powiedzieć dlaczego. W matematyce można nad tym siedzieć latami. W kodzie, który utrzymujesz o trzeciej w nocy, nie bardzo.

**Link:** [AI is coming up with math that even experts find strange](https://daily.dev/posts/k0bXrPVxk)

## Pamięć agenta to powolna zmiana konfiguracji

**TLDR:** Nikolai K proponuje traktować pamięć agenta jak infrastrukturę pod kontrolą wersji. Zapisy, których nikt nie przegląda, mogą sprawić, że prompt injection albo halucynacja przetrwa do kolejnych sesji.

**Summary:** Problem jest prosty. Agent zapisuje sobie notatkę, a w następnej sesji czyta ją jako coś, co wie. Jeśli ta notatka powstała z zatrutej strony internetowej albo z błędnego wniosku modelu, to błąd dostaje drugie życie i nikt nie pamięta, skąd się wziął.

Autor chce, żeby każdy zapis był przed utrwaleniem oznaczony jednym z trzech źródeł. To, czego chciał użytkownik, zostaje na długo. Wyniki narzędzi są niezaufane, wygasają razem z zadaniem i nigdy nie trafiają do pamięci jako instrukcje. Przemyślenia samego modelu żyją krótko, na przykład od godziny do doby, a żeby je utrwalić, człowiek musi zatwierdzić różnicę. Zmiany w stałych instrukcjach agent też proponuje jako diff.

Najważniejsze jest miejsce egzekwowania tych reguł. Mają siedzieć w programie, który uruchamia agenta, poza zasięgiem modelu. Prośba w prompcie, żeby agent uważał na to, co zapamiętuje, nie jest żadnym zabezpieczeniem.

Widzę jednak dziury. Co z notatką, która miesza życzenie użytkownika z treścią wklejoną z maila? Kto naprawdę przeczyta dwudziesty diff w tym tygodniu, zanim kliknie "zatwierdź"? Opis nie pokazuje też danych, że ten schemat zatrzymał jakiś atak w praktyce. To rozsądny projekt, który trzeba jeszcze sprawdzić.

**Key takeaways:**
- Każdy zapis do pamięci powinien mieć oznaczone pochodzenie
- Wyniki narzędzi nie powinny nigdy stawać się trwałymi instrukcjami
- Reguły musi egzekwować kod poza modelem
- Ręczne zatwierdzanie działa tylko wtedy, gdy zmian jest na tyle mało, że ktoś je czyta

**Why do I care:** Pliki z instrukcjami dla agentów i katalogi z pamięcią już leżą w naszych repozytoriach i wpływają na to, jaki kod powstaje. Przeglądałbym je tak samo jak konfigurację CI, z historią zmian i osobą odpowiedzialną. Przy okazji warto je co jakiś czas przyciąć, bo stara notatka o architekturze, której już nie ma, szkodzi nawet bez żadnego atakującego.

**Link:** [The Cut-Twig Syndrome: Why Agent Memory Is a Slow-Motion Config Change](https://daily.dev/posts/L5Qii10FQ)
