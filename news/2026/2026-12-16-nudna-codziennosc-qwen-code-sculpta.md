---
title: "Nudna codzienność programisty, agenci Qwen Code i modele 3D od Sculpty"
excerpt: "O nieefektownej części pracy programisty, wydaniu Qwen Code 0.30.1 z narzędziami do wielu sesji agentów oraz narzędziu Sculpta, które pozwala agentom budować modele 3D bez Blendera."
publishedAt: "2026-12-16"
slug: "nudna-codziennosc-qwen-code-sculpta"
hashtags: "#dailydev #frontend #webdev #ai #agents #oauth #devtools #career #generated #pl"
source_pattern: "daily.dev"
---

## Nobody Talks About the Boring Parts of Being a Developer

**TLDR:** Hadil Ben Abdallah przypomina, że spora część pracy programisty to rzeczy bez blasku. Czytanie cudzego kodu, czekanie na buildy, dokumentacja, spotkania. Do tej listy doszło sprawdzanie kodu wygenerowanego przez AI.

**Summary:** Autorka robi listę rzeczy, o których nikt nie opowiada na konferencjach. Wchodzenie w obcą bazę kodu, w której nic nie wygląda znajomo. Godzina szukania błędu, który okazuje się brakującą zmienną środowiskową. Czekanie na build. Pisanie dokumentacji, spotkania, zmieniające się wymagania i utrzymywanie systemów, których nie budowałeś. Do tego dochodzi nowy obowiązek, czyli czytanie kodu od asystenta AI i sprawdzanie, czy faktycznie robi to, o co prosiliśmy.

Najciekawsze jest dla mnie to ostatnie zdanie jej tekstu. Dobry dzień to taki, w którym poprawiasz błąd, testy przechodzą i produkcja stoi. Brzmi skromnie, ale zgadzam się z tym bardziej, niż chciałbym przyznać.

Tekst jest jednak łagodny. To zbiór uwag z końca dnia i zaproszenie, żeby czytelnicy dopisali własne historie. Autorka nie pyta, dlaczego tyle tej nudy jest w ogóle potrzebne. Czekanie na wolny build to często problem narzędzi, a nie cecha zawodu. Spotkania i zmienne wymagania to z kolei kwestia tego, jak zespół jest zorganizowany, i da się to zmienić. Nazwanie czegoś nudnym nie jest diagnozą. Brakuje też liczb, na przykład ile czasu tygodniowo zjada review kodu od AI i czy to rzeczywiście oszczędza pracę.

**Key takeaways:**
- Duża część pracy programisty to czytanie, debugowanie prostych błędów, dokumentacja i spotkania.
- Asystenci AI dodają nowy obowiązek, czyli weryfikację wygenerowanego kodu.
- Tekst opisuje problem, ale nie szuka jego przyczyn w narzędziach i organizacji pracy.

**Why do I care:** Jako architekt widzę, że ta nuda to dobry wskaźnik zdrowia zespołu. Jeśli czekanie na buildy i nieczytelny kod dominują nad dniem pracy, to są konkretne rzeczy do naprawy, a nie los programisty. Review kodu z AI warto policzyć jak każdy inny koszt, bo inaczej szybko wyląduje w niewidocznej części sprintu.

**Link:** [Nobody Talks About the Boring Parts of Being a Developer](https://daily.dev/posts/BAG296uYy)

## Release v0.30.1 · QwenLM/qwen-code

**TLDR:** Qwen Code 0.30.1 dodaje narzędzia do prowadzenia wielu sesji agentów naraz oraz logowanie OAuth dla zdalnych serwerów. Wydanie nie ma zmian łamiących kompatybilność, poza kodem wyjścia po aktualizacji.

**Summary:** Główną nowością jest Web Shell, czyli panel do pracy z wieloma sesjami agentów jednocześnie. Podsesje dostają osobne drzewa robocze z zachowaniem powiązań między pull requestami. Jest kreator do hurtowego sprzątania sesji oraz Live Monitor Wall, ekran do obserwowania od dwunastu do dwudziestu sesji naraz.

Druga część wydania dotyczy zdalnych wdrożeń komendy serve. Dostają wbudowane logowanie przez GitHub i OIDC w standardzie OAuth 2.0, z krótko żyjącymi ciasteczkami sesji oznaczonymi jako HttpOnly. Markdown w czacie obsługiwanym przez demona pokazuje teraz zdalne obrazki przez uwierzytelniane proxy. Twórcy zaznaczają, że nie ma zmian łamiących, ale kod wyjścia przy ponownym uruchomieniu CLI po aktualizacji zmienia się z 44 na 79.

Zatrzymałbym się przy tym ostatnim szczególe. Jeśli ktoś ma skrypty, które czekają na kod 44, to dla niego jest to zmiana łamiąca, niezależnie od tego, co mówi nota wydania. Z kolei ściana z dwudziestoma sesjami agentów to pomysł, którego sensu nie widzę. Ktoś musi to wszystko przeczytać i ocenić. Nota nie mówi nic o tym, kto to robi i jak.

**Key takeaways:**
- Web Shell pozwala monitorować wiele sesji agentów, a podsesje mają własne drzewa robocze.
- Zdalny serve dostaje logowanie GitHub i OIDC przez OAuth 2.0.
- Kod wyjścia po aktualizacji zmienia się z 44 na 79, co może zepsuć skrypty.

**Why do I care:** To głównie temat dla ludzi, którzy już pracują z agentami w terminalu i zaczynają je skalować. Dla frontendowca ważniejsze jest pytanie, czy zespół ma w ogóle zdolność ocenić tyle równoległych zmian. Logowanie OAuth na zdalnym serwerze agenta to natomiast rzecz, którą należało mieć od początku, jeśli ktokolwiek wystawia go poza własną maszynę.

**Link:** [Release v0.30.1 · QwenLM/qwen-code](https://daily.dev/posts/xEjwiO9jv)

## GitHub's #1 Trending Repo Just Changed How To Make 3D Models

**TLDR:** Sculpta to narzędzie, które pozwala agentom AI tworzyć modele 3D bez otwartego Blendera. Agent pisze przepis z kroków, a Sculpta po każdym kroku mierzy model i cofa ten, który go psuje.

**Summary:** Pomysł jest taki, że agent nie steruje programem graficznym, tylko układa przepis. Po każdym kroku narzędzie sprawdza wymiary i kształt, a jeśli krok zepsuł model, wycofuje go. Wynikiem jest plik GLB oraz zapisany przepis, więc całość da się powtórzyć.

Twórcy mówią o około trzykrotnie i pół mniejszym zużyciu limitów w porównaniu z Blenderem i o budowaniu około osiemdziesiąt razy szybszym niż Blender w tle. To są deklaracje autorów, a w opisie nie widać metodyki pomiaru. Film pokazuje trzy modele samochodów z animacją przy przewijaniu, użyte na stronie salonu. Duże pliki zmniejszono o około osiemdziesiąt procent narzędziem GLTF transform.

Podoba mi się mechanizm cofania kroków, bo rozwiązuje prawdziwy problem, czyli agent, który nie widzi własnych błędów. Czego tu brakuje? Jakości modeli. Pomiar po każdym kroku wykryje zepsutą geometrię, ale nie powie, czy samochód wygląda dobrze. Nie ma też słowa o tym, ile prób potrzeba na jeden użyteczny model. Pozycja numer jeden w trendach na GitHubie mówi o popularności, nie o jakości.

**Key takeaways:**
- Agent tworzy przepis z kroków, a narzędzie mierzy model i cofa kroki, które go psują.
- Efekt to plik GLB razem z zapisanym przepisem.
- Liczby o szybkości i zużyciu limitów pochodzą od twórców i nie mają opisanej metodyki.

**Why do I care:** Dla frontendu najciekawszy jest praktyczny wniosek z filmu. Model do strony produktowej z animacją przy przewijaniu trzeba odchudzić, a zmniejszenie pliku o osiemdziesiąt procent robi różnicę w czasie ładowania. Samo generowanie 3D przez agenta potraktowałbym jako prototyp, dopóki nie zobaczę, ile ręcznych poprawek wymaga wynik.

**Link:** [GitHub's #1 Trending Repo Just Changed How To Make 3D Models](https://daily.dev/posts/IehYGzvM2)
