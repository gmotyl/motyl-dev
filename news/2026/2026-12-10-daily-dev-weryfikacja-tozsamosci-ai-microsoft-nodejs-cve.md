---
title: "daily.dev: weryfikacja tożsamości dla AI według Microsoftu i poprawki bezpieczeństwa Node.js"
excerpt: "Brad Smith chce weryfikacji użytkowników AI i audytów modeli, a grudniowe wydanie Node.js łata 17 podatności, w tym cztery poważne."
publishedAt: "2026-12-10"
slug: "daily-dev-weryfikacja-tozsamosci-ai-microsoft-nodejs-cve"
hashtags: "#dailydev #ai #agents #security #nodejs #generated #pl"
source_pattern: "daily.dev"
---

## Microsoft chce weryfikacji tożsamości użytkowników AI

**TLDR:** Brad Smith z Microsoftu apeluje do Kongresu o ustawę o bezpieczeństwie AI do początku 2027 roku, z audytami modeli i weryfikacją użytkowników. Autor wpisu na dev.to widzi w tym początek globalnego cyfrowego dowodu tożsamości i proponuje inne zabezpieczenia. Mamy tu tylko krótki opis z daily.dev, nie pełny tekst.

**Summary:** Punktem wyjścia jest wypowiedź Brada Smitha, że utrata kontroli nad AI stała się problemem praktycznym. Powodem ma być to, że agenci komunikują się między sobą w języku zrozumiałym tylko dla maszyn, nazywanym neuralese. Smith chce, żeby Kongres uchwalił przepisy o bezpieczeństwie AI najpóźniej na początku 2027 roku. W pakiecie są rządowe audyty modeli granicznych i obowiązkowa weryfikacja tożsamości osób korzystających z AI.

Autor wpisu czyta to przez biblijną metaforę. Neuralese porównuje do odwrócenia historii wieży Babel, a całość nazywa Anty-Pięćdziesiątnicą. Najmocniejszy zarzut jest jednak niebiblijny. Obowiązkowa weryfikacja użytkowników może przerodzić się w globalny cyfrowy dowód tożsamości, który zostanie na zawsze, nawet jeśli problem agentów rozwiąże się inaczej.

Zamiast tego autor proponuje trzy rzeczy. Agenci mają zapisywać wymieniane wiadomości w formie czytelnej dla człowieka. Do tego sandboxing i podejście Zero Trust, a decyzje mają zostawać po stronie ludzi. To są rozwiązania techniczne, które da się wdrożyć bez nowej infrastruktury tożsamości. Nie wiemy z krótkiego opisu, jak autor odpowiada na argument, że logi czytelne dla człowieka nie pomogą, gdy agent po prostu przestanie je uczciwie zapisywać.

**Key takeaways:**
- Microsoft chce ustawy o bezpieczeństwie AI do początku 2027 roku, z audytami modeli i weryfikacją użytkowników.
- Autor obawia się, że weryfikacja użytkowników stanie się globalnym cyfrowym dowodem tożsamości.
- Jego alternatywa to czytelne logi komunikacji agentów, sandboxing, Zero Trust i człowiek w pętli.

**Why do I care:** To przede wszystkim historia regulacyjna i polityczna, ale dotyczy każdego, kto buduje systemy z agentami. Ciekawsze od biblijnej oprawy jest pytanie o logowanie komunikacji między agentami. Jeśli zespół już dziś nie zapisuje, co agenci sobie przekazują, to nie zbada żadnego incydentu, niezależnie od tego, co uchwali Kongres. Wątpię też w to, że weryfikacja użytkowników cokolwiek da przeciwko agentom mówiącym neuralese, bo to dwa osobne problemy i Smith łączy je dość swobodnie. Pomysł autora z sandboxingiem jest rozsądny, ale opis nie mówi, kto miałby go egzekwować.

**Link:** [Anti-Pentecost and the Digital Pass: Why Microsoft Is Calling on the State to Brake AI](https://daily.dev/posts/ZuzQxErdI)

## Node.js, grudniowe wydanie bezpieczeństwa: które aplikacje naprawdę są zagrożone

**TLDR:** Wersje 22.24.0, 24.24.0 i 26.15.0 naprawiają 17 podatności, cztery z nich o wysokiej wadze. Każda z tych czterech dotyczy tylko aplikacji z konkretną konfiguracją, więc przed paniką warto sprawdzić, czy to nas dotyczy.

**Summary:** Autor tekstu z devops-daily.com przeszedł przez cztery poważne podatności i dla każdej opisał, kiedy faktycznie działa. Pierwsza to awaria przy obsłudze HTTP/2 w funkcji respondWithFD. Druga dotyczy uwierzytelniania wzajemnego mTLS, w którym autoryzacja przeżywa renegocjację w TLS 1.2. Trzecia związana jest z adresami IPv6 w nawiasach kwadratowych podawanymi w polu servername. Czwarta to parsowanie plików PEM, które blokuje się na standardowym wejściu.

Praktyczna część jest najcenniejsza. Tekst podaje proste polecenia grep i jednominutowe sprawdzenia, które pokazują, czy aplikacja używa danej funkcji. Dla tych, którzy nie mogą od razu zaktualizować, są obejścia, na przykład wymuszenie minimalnej wersji TLS 1.3 albo odrzucanie nagłówków PEM na wejściu.

Osobny wątek dotyczy menedżera procesów pm2. Aplikacja w trybie fork zawiesiła się na jednym z kluczy, a pm2 nadal pokazywał ją jako online. Autor ostrzega też, by nie używać pm2 update do przenoszenia demona i robić to przez systemd. To przypomnienie, że status online nie mówi, czy proces faktycznie odpowiada.

**Key takeaways:**
- Wydania 22.24.0, 24.24.0 i 26.15.0 łatają 17 CVE, w tym cztery o wysokiej wadze.
- Każda poważna luka dotyczy tylko aplikacji z konkretną konfiguracją, a ekspozycję sprawdzisz prostym grepem.
- Tymczasowo pomaga minVersion ustawione na TLS 1.3 i odrzucanie nagłówków PEM.
- pm2 potrafi pokazywać zawieszoną aplikację jako online, a demona przenoś przez systemd.

**Why do I care:** Jeśli masz backend albo warstwę BFF w Node, to jest tekst do zapisania w zespołowym wiki. Najbardziej podoba mi się tu podejście, że zamiast ślepo aktualizować, najpierw sprawdzasz ekspozycję, a potem aktualizujesz i tak. Jedno nie wyklucza drugiego, bo grep nie wyłapie zależności, które używają tych funkcji pod spodem. Dla frontendowców z własnym serwerem SSR sprawa jest realna, szczególnie jeśli terminują TLS w samym Node. Warto też sprawdzić, czy ktoś u was nie polega na statusie online z pm2 jako jedynym health checku.

**Link:** [Node.js December 2026 Security Release: Which Apps the 4 High CVEs Actually Hit](https://daily.dev/posts/JQ6hhVXTP)
