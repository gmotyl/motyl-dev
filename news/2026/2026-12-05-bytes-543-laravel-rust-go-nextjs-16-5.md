---
title: "Bytes #543: Laravel wchodzi w Rusta i Go, Next.js 16.5 z handlerami w Go"
excerpt: "Laravel ogłasza wersje dla Rusta i Go, a reszta numeru to AI SDK 7.1, React Aria z Wizardem i workerd do samodzielnego hostowania."
publishedAt: "2026-12-04"
slug: "bytes-543-laravel-rust-go-nextjs-16-5"
hashtags: "#uidev #javascript #frontend #rust #go #nextjs #react #cloudflare #generated #pl"
source_pattern: "ui.dev"
---

## Duży zakład Laravela: Rust i Go

**TLDR:** Zespół Laravela zapowiedział Laravel Rust i Laravel Go. Autor Bytes czyta to jako sygnał, że język staje się szczegółem implementacji, a liczy się framework i jego konwencje.

Przez lata PHP był w środowisku programistów obiektem żartów. Teraz Laravel zapowiada wersje swojego frameworka dla Rusta i Go. Autor zauważa, że w żadnym z tych ekosystemów nie było dotąd popularnego frameworka typu "wszystko w zestawie". Kiedy DHH ogłosił swoje podejście do Rusta w świecie Rails, wielu programistów zaczęło szukać nowego domu. Laravel próbuje nim zostać.

Są tu trzy wnioski. Pierwszy: skoro framework da się wydać równolegle w kilku językach, to język jest szczegółem, a wartość leży w architekturze i konwencjach. Autor przewiduje powrót wojen frameworków. Drugi: Laravel Cloud może stać się bezpośrednim konkurentem Vercela, bo to samo połączenie frameworka z infrastrukturą zbudowało miliardowy biznes. Pytanie, czy Vercel zdąży zrobić z Nexta rozwiązanie "natywne", zanim ludzie zmienią framework. Trzeci, już żartobliwy: wydajny Rust, framework z baterią i agenci pożrą dysk i pamięć w twoim Macu.

Warto jednak zapytać o to, czego tekst unika. Zapowiedź to na razie deklaracja, a nie dowód, że konwencje przeżyją przeniesienie do innego języka i innego modelu współbieżności. Teza o agentach, którzy chętniej sięgną po framework z gotowymi opiniami, jest rozsądna, ale nikt jej tu nie zmierzył.

**Key takeaways:**
- Framework może być ważniejszy niż język, w którym go napisano.
- Laravel Cloud celuje w ten sam model biznesowy co Vercel.
- To na razie ogłoszenie, bez danych o tym, jak konwencje działają w Ruście i Go.

**Why do I care:** Jako architekt patrzę na to jak na kolejny dowód, że agenci premiują frameworki z mocnymi konwencjami, bo mniej zgadują. Jeśli wybierasz stack na następne lata, pytanie "w jakim języku" schodzi na drugi plan wobec pytania "jakie opinie dostaję za darmo".

**Link:** [Bytes #543 - Laravel's Big Bet](https://bytes.dev/archives/543)

## Krótkie newsy z numeru

**TLDR:** Next.js 16.5 dodaje eksperymentalne handlery tras w Go, React Aria 1.23.0 dostaje Wizard i ProgressList, a Vercel wypuszcza AI SDK 7.1.

Next.js 16.5 przynosi eksperymentalne handlery tras napisane w Go. Devon Govett wydał React Aria 1.23.0 z dwoma nowymi komponentami do wieloetapowych procesów, ProgressList i Wizard. Vercel opublikował AI SDK 7.1 z nowymi adapterami dla harnessów, obsługą dźwięku w czasie rzeczywistym i obietnicą jednego dużego wydania rocznie. Ry połączył projekt celld z workerd, co pozwala hostować własne środowisko uruchomieniowe Cloudflare. Robert Balicki pokazał Pico, który nazywa najszybszą biblioteką sygnałów. Patrick Brosset napisał o urodzie mixinów w CSS, a Stanislav Zmiev o gorzkiej lekcji z budowy fabryki oprogramowania.

W numerze jest też zadanie "znajdź błąd": kod wysyła do Web Workera stan zawierający Mapę z funkcją. Wiadomości do workerów używają algorytmu structured clone, który obsługuje Mapy, ale nie potrafi sklonować funkcji, więc wywołanie kończy się błędem DataCloneError. Rozwiązanie to usunięcie wpisu z funkcją przed wysłaniem.

**Key takeaways:**
- Do Workera można wysłać Mapę, ale nie funkcję.
- AI SDK 7.1 obiecuje jedno duże wydanie rocznie.
- workerd pozwala hostować własne środowisko Cloudflare.

**Why do I care:** Obietnica jednego głównego wydania rocznie w AI SDK to dla zespołów produktowych ważniejsza wiadomość niż nowe adaptery. Migracje co kilka miesięcy to realny koszt.

**Link:** [Next.js 16.5](https://nextjs.org/blog/next-16-5)

**Link:** [The Bitter Lesson Ate Your AI Factory](https://zmievsa.org/posts/the-bitter-lesson-ate-your-ai-factory/)

**Link:** [Why Is Everything Moving to Rust?](https://www.elian.codes/blog/26-12-03-why-is-everything-moving-to-rust)
