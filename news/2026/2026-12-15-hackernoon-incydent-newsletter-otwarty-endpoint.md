---
title: "Włamanie na newsletter HackerNoon: otwarty endpoint dał atakującemu uprawnienia staffu"
excerpt: "Raport HackerNoon o incydencie z 11 grudnia: endpoint zapisujący dowolne pola konta pozwolił nadać sobie rolę pracownika i wysłać około 43 spamowych newsletterów."
publishedAt: "2026-12-15"
slug: "hackernoon-incydent-newsletter-otwarty-endpoint"
hashtags: "#HackerNoon #security #backend #api #devops #generated #pl"
source_pattern: "HackerNoon"
---

## Incydent 11 grudnia: co stało się z jednym z newsletterów HackerNoon

**TLDR:** Atakujący znalazł otwarty endpoint API, który zapisywał wszystko, co mu wysłano, także flagę oznaczającą konto pracownika. Dzięki temu świeżo założone konto dało dostęp do narzędzia newslettera i około 43 wysyłek w niecałe dwie godziny.

**Summary:** Endpoint miał pozwalać użytkownikom zmieniać własne ustawienia konta. Zamiast przyjmować kilka dozwolonych pól, zapisywał cokolwiek dostał, w tym ustawienie nadające rolę staffu. Jedno żądanie wystarczyło, żeby nowe konto dostało uprawnienia pracownika. Według raportu atakujący znalazł dziurę prawdopodobnie przez automatyczne skanowanie wspomagane AI, które od 3 grudnia wysyłało tysiące żądań.

Między 11:20 a 12:59 UTC 11 grudnia atakujący wysyłał wiadomości do listy "Tech, What the Heck?!" z tematami i treścią wybranymi przez siebie. Zespół zauważył spam około 12:49, poprawka trafiła na produkcję o 13:39, a adresy sieciowe atakującego zablokowano do 14:18. Lista adresów nie została pobrana, bo pozostała u dostawcy poczty. Atakujący obejrzał jednak logi e-mail i rekordy zamówień usług, takich jak promowanie tekstów i tłumaczenia. Każda wysyłka publikowała też stronę newslettera w serwisie, te strony usunięto. Ponad 8000 osób wypisało się z listy w czasie incydentu, choć sam newsletter był nieaktywny od grudnia 2024.

W ramach naprawy zespół zamknął endpoint, tak że przyjmuje tylko krótką listę bezpiecznych pól, a resztę odrzuca i loguje. Zablokował konta atakującego, anulował zakolejkowane maile, dodał kontrole administratora do narzędzia wysyłki, zgłosił sprawę FBI i planuje audyt pozostałych endpointów, limit lub drugą akceptację dla wysyłek do całych list oraz rotację kluczy.

**Key takeaways:**
- Endpoint zapisujący dowolne pola umożliwił samodzielne nadanie roli staffu.
- Około 43 wysyłki w mniej niż dwie godziny, wykryte po ponad godzinie.
- Lista adresów nie wyciekła, ale logi e-mail i zamówienia były przeglądane.
- Poprawka to biała lista pól, kontrole administratora i drugi stopień akceptacji dla wysyłek do list.

**Why do I care:** To podręcznikowy mass assignment, czyli błąd, który widziałem w kodzie wielu zespołów, także frontendowych z backendem w Next.js. Jeśli twoje API robi spread obiektu z body do bazy, masz ten sam problem. Dobrze, że raport jest szczery, ale brakuje mi odpowiedzi, dlaczego flaga roli leżała w tym samym modelu co ustawienia użytkownika i dlaczego uśpiony newsletter nadal miał działające narzędzie wysyłki. To problem architektury uprawnień, nie jednego endpointu.

**Link:** [Incident Report December 11: What Happened to One of Our Newsletters, and What We've Done About It](https://hackernoon.com/incident-report-december-11-what-happened-to-one-of-our-newsletters-and-what-weve-done-about-it)
