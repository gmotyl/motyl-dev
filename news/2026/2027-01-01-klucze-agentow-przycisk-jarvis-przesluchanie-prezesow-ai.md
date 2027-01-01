---
title: "Klucze, które trzyma twój agent, przycisk od Jarvis i przesłuchanie prezesów AI"
excerpt: "The AI Break o uprawnieniach agentów po włamaniu po kod Gemini 4, etui na iPhone'a z agentem i lutowym przesłuchaniu szefów firm AI."
publishedAt: "2027-01-01"
slug: "klucze-agentow-przycisk-jarvis-przesluchanie-prezesow-ai"
hashtags: "#theaibreak #ai #agents #security #auth #devtools #mobile #generated #pl"
source_pattern: "The AI Break"
---

## Ile kluczy trzyma twój agent

**TLDR:** Po włamaniu po kod Gemini 4 autorzy The AI Break radzą odebrać agentom wszystkie dostępy, których nie potrzebują do pracy. Do tego dochodzi dwuskładnikowe logowanie i zmiana klucza w dniu, w którym ktoś odchodzi z zespołu.

**Summary:** Punktem wyjścia jest atak z 24 i 25 grudnia. Ktoś wykorzystał lukę związaną z poświadczeniem jednego pracownika i skopiował kod modeli Gemini 4 Hydrogen i Carbon. Alphabet zgłosił do SEC, że zdarzenie jest istotne, ale nie powiedział, czy napastnik zabrał wagi. Wniosek autorów jest taki, że jeśli jedno logowanie otworzyło drogę do czołowego modelu Google, to loginy i klucze twojego zespołu i twoich agentów są równie łatwym wejściem do twojej firmy.

Rada brzmi sensownie. Spisz każdą aplikację i każdy klucz, do których sięga agent, a potem usuń to, czego jego zadanie nie wymaga. Agent od porządkowania zgłoszeń nie potrzebuje prawa do wdrożeń. Autorzy proponują też, żeby zaczynać od powtarzalnej roboty, na przykład od odpowiedzi na te same maile albo przypominania o niezapłaconych fakturach. AI pisze szkic, a przycisk "wyślij" zostaje u ciebie, dopóki mu nie zaufasz.

Rozumowanie ma jednak dziurę. Z tego, co napisano o ataku, nie wynika, jaka to była luka, więc przeskok od Google do małej firmy jest skrótem. Brakuje mi też odpowiedzi, co z agentem, który czyta cudzą treść i może dostać w niej polecenie. Dwuskładnikowe logowanie ludzi tu nie pomoże, bo agent działa na własnym tokenie. Nikt nie mówi też, jak często robić przegląd uprawnień, a lista spisana raz szybko się starzeje.

**Key takeaways:**
- Zakres dostępu agenta powinien wynikać z jego zadania, nie z wygody przy konfiguracji.
- Przy odejściu osoby z zespołu trzeba zmienić klucze, które znała.
- Akcje widoczne na zewnątrz, jak wysłanie maila, warto na początku zatwierdzać ręcznie.

**Why do I care:** Widzę to w zwykłych repozytoriach: agent kodujący dostaje terminal, w którym leży plik ze zmiennymi środowiskowymi i zalogowane narzędzia chmurowe. Dałbym mu osobne, wąskie tokeny z krótkim czasem życia i trzymał produkcyjne sekrety poza jego zasięgiem. To godzina konfiguracji, a zespół powinien mieć ją w checkliście na start projektu.

**Link:** [A hacker copied Gemini 4 code with one employee login, The AI Break](https://theaibreak.substack.com/p/a-hacker-copied-gemini-4-code-with)

## Jarvis, czyli agent pod przyciskiem w etui

**TLDR:** Jarvis to etui na iPhone'a za 99 dolarów z przyciskiem, który przywołuje agenta AI klikającego i piszącego w aplikacjach za użytkownika. W demie producenta agent przewija 20 profili na Hinge.

**Summary:** W newsletterze to odpowiedź na poniedziałkową zagadkę "prawdziwe czy fałszywe". Okazało się prawdziwe. Pomysł jest prosty: wciskasz przycisk, mówisz, o co chodzi, a agent obsługuje interfejs tak, jak zrobiłby to twój palec.

Opis kończy się tam, gdzie zaczynają się pytania. Nie wiadomo, jak agent dostaje kontrolę nad telefonem, co widzi i dokąd trafia obraz ekranu. Nie wiadomo też, czy regulaminy aplikacji na to pozwalają. A demo producenta pokazuje tylko to, co producent chciał pokazać. Przewijanie profili randkowych to zadanie, w którym pomyłka mało kosztuje. Przy przelewie byłbym dużo mniej spokojny.

**Key takeaways:**
- Agenci coraz częściej obsługują gotowy interfejs zamiast API.
- O bezpieczeństwie i prywatności tego urządzenia z newslettera nie dowiemy się niczego.

**Why do I care:** Jeśli agent klika w naszą aplikację, to semantyczne przyciski, czytelne etykiety i przewidywalne stany zaczynają służyć kolejnemu odbiorcy. To ta sama praca, którą od dawna powinniśmy robić dla dostępności. Warto też pomyśleć, które akcje wymagają potwierdzenia przez człowieka.

**Link:** [Wydanie The AI Break z odpowiedzią o Jarvis](https://theaibreak.substack.com/p/a-hacker-copied-gemini-4-code-with)

## Prezesi AI przed komisją i pięć lat na utratę pracy

**TLDR:** Musk, Altman, Amodei, Zuckerberg i Pichai mają 9 lutego zeznawać razem przed komisją Izby Reprezentantów. Mustafa Suleyman w swoich prognozach na 2027 rok pisze, że utrata miejsc pracy rozłoży się na ponad pięć lat.

**Summary:** Newsletter podaje o przesłuchaniu tylko datę i listę nazwisk. Nie mówi, która to komisja ani czego chce się dowiedzieć, więc nie będę zgadywał. Sam skład jest ciekawy, bo to konkurenci, którzy rzadko muszą odpowiadać na te same pytania w jednej sali.

Suleyman ujął swoją prognozę zdaniem, że zadania to nie to samo co stanowiska, i spodziewa się, że utrata pracy potrwa ponad pięć lat. Rozróżnienie jest trafne. Automatyzacja części obowiązków nie usuwa od razu całej roli. Tyle że zespół, który oddał agentom połowę zadań, może po prostu przestać zatrudniać, i żadne zwolnienie nie pojawi się w statystykach. O tym w tym jednym cytacie nie ma ani słowa, podobnie jak o juniorach. To też prognoza człowieka z branży, która ma interes w spokojnym tonie.

**Key takeaways:**
- Przesłuchanie 9 lutego warto śledzić pod kątem tego, do czego prezesi się zobowiążą.
- Prognoza o pięciu latach to opinia jednej osoby, bez pokazanych danych.

**Why do I care:** To głównie temat polityczny i biznesowy. Dla zespołów frontendowych praktyczne jest rozróżnienie zadań od ról: warto spisać, które zadania już oddajemy modelom, i zdecydować, na czym teraz mają uczyć się młodsi programiści.

**Link:** [Wydanie The AI Break o przesłuchaniu i prognozie Suleymana](https://theaibreak.substack.com/p/a-hacker-copied-gemini-4-code-with)
