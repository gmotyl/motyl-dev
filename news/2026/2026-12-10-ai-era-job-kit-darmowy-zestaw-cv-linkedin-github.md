---
title: "AI-era job kit, czyli darmowy zestaw do punktowania CV, LinkedIna i GitHuba"
excerpt: "Vets Who Code opublikowali otwarty zestaw skilli, agentów i skryptów dla Claude Code, który ocenia CV, LinkedIna, GitHuba i portfolio na podstawie danych O*NET i BLS."
publishedAt: "2026-12-09"
slug: "ai-era-job-kit-darmowy-zestaw-cv-linkedin-github"
hashtags: "#frontendmasters #frontend #ai #agents #career #open-source #github #generated #pl"
source_pattern: "Frontend Masters"
---

## ai-era-job-kit, darmowy zestaw do szukania pracy w erze AI

**TLDR:** Vets Who Code wypuścili otwarty zestaw dla Claude Code do szukania pracy programisty. Ocenia CV, LinkedIna, GitHuba i portfolio na żywych danych z O*NET i BLS, a potem pomaga przebudować te materiały. Powstał na potrzeby warsztatu o szukaniu pracy w erze AI na Master.dev, czyli dawnym Frontend Masters.

**Summary:** Zestaw opiera się na pomyśle, że bazą jest portfolio, a CV, profil na LinkedInie i GitHub są z niego budowane i muszą się z nim zgadzać. Autorzy nazywają to czterema źródłami prawdy. Gdy zdarzy się jakiś sukces, trafia on najpierw do prywatnej bazy osiągnięć, potem do pliku z portfolio, a dopiero na tej podstawie odświeża się resztę. Osobny skrypt sprawdza spójność wszystkich powierzchni i każe poprawiać rozjazdy od portfolio, nie od końca.

Sercem projektu jest łańcuch siedmiu skilli. Pierwszy ocenia CV w skali od zera do stu względem wybranej roli, na podstawie żywych danych o umiejętnościach z O*NET, prognoz z BLS i zapisanych ogłoszeń. Każda umiejętność dostaje stopień dowodu. Najwyższy dostaje ta, która pojawia się w punkcie z liczbą, na przykład o obcięciu rachunku o trzydzieści pięć procent, i jest jeszcze potwierdzona w przypiętym repozytorium albo na LinkedInie. Kolejne skille oceniają LinkedIna, GitHuba i portfolio, a potem łączą wyniki w dwa odczyty. Pierwszy to odczyt maszynowy, czyli system ATS, drugi to odczyt ludzki. Dochodzi do tego bramka na CV poniżej siedemdziesięciu punktów, bo słabe CV oznacza, że człowiek nie zobaczy reszty. Ostatnie kroki to plan poprawek od największego zysku oraz przebudowa CV na podstawie portfolio.

Osobna ocena, Screen Grade od A do D, naśladuje sposób działania Workday HiredScore. Dla jednego ogłoszenia każda kwalifikacja jest oznaczana jako spełniona albo nie, z dosłownym cytatem z CV. Skrypt odrzuca cytat, którego w CV nie ma. Do tego zestaw ma agentów, którzy odgrywają rekrutera, mentora od portfolio, a nawet panel finałowej rozmowy z pytaniami o każdą linijkę CV. Całość jest ułożona według modułów warsztatu, od oceny umiejętności przez LinkedIna i portfolio po lejek aplikacji i oferty.

Techniczne wykonanie jest zaskakująco skromne. Skrypty są w czystym Pythonie bez zależności, dane są publiczne i bez kluczy API, a jeśli O*NET albo BLS nie odpowiedzą, narzędzie się zatrzymuje i nie zgaduje liczb z pamięci. Zasada prywatności jest też rozsądna. Skrypty odmawiają czytania i zapisu CV wewnątrz repozytorium git, żeby nie wylądowało w historii, a nic nie wysyła ani nie aplikuje za użytkownika.

**Key takeaways:**
- Portfolio jest głównym źródłem prawdy, a CV, LinkedIn i GitHub mają się z nim zgadzać, co pilnuje osobny skrypt.
- Ocena CV opiera się na żywych danych O*NET i BLS oraz zapisanych ogłoszeniach, a umiejętność jest "udowodniona" dopiero z liczbą i zewnętrznym potwierdzeniem.
- Wynik łączy odczyt maszynowy i ludzki, z bramką na CV poniżej 70 punktów.
- Wagi, bramka i dziesięciopunktowa kalibracja to autorskie decyzje projektowe, a nie badania, i autorzy sami to zaznaczają.
- Zestaw działa jako plugin do Claude Code, ale skille to zwykły markdown, więc da się je załadować do innych asystentów.

**Why do I care:** To jest bardziej materiał dla ludzi szukających pracy niż dla architektów, ale warto spojrzeć na sposób zbudowania. Skille, agenci i skrypty z jasnym kontraktem JSON to całkiem dobry wzorzec na własne narzędzia zespołowe. Mam za to dwa zastrzeżenia. Wyniki opierają się na własnych wagach i kalibracji, więc liczba z narzędzia mówi o zgodności z modelem autorów, a nie o szansach na rozmowę. Autorzy sami przyznają, że udział LinkedIna i GitHuba w odczycie maszynowym opiera się na twierdzeniu z czatu, a nie na źródle. Do tego README raz mówi o trzech komendach, a raz o czterech, więc przed zaufaniem liczbom przejrzałbym kod. Jako pomoc w uporządkowaniu własnego portfolio i CV nadaje się dobrze, jako wyrocznia już nie.

**Link:** [Vets-Who-Code/ai-era-job-kit](https://github.com/Vets-Who-Code/ai-era-job-kit)
