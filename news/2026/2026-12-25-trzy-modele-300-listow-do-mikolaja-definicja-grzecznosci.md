---
title: "Kto jest grzeczny? Trzy modele, 300 listów do Mikołaja i problem z definicją"
excerpt: "Eksperyment w Kilo Desktop. Bez spisanej definicji trzy modele zgadzały się w 57% ocen, a z regulaminem doszły do tej samej listy."
publishedAt: "2026-12-25"
slug: "trzy-modele-300-listow-do-mikolaja-definicja-grzecznosci"
hashtags: "#kilo #ai #llm #agents #testing #prompt-engineering #generated #pl"
source_pattern: "Kilo"
---

## Jak zautomatyzować listę grzecznych i niegrzecznych Świętego Mikołaja

**TLDR:** Trzy modele dostały 300 wymyślonych listów od dzieci i same miały ustalić, co znaczy „grzeczny”. Zgodziły się co do 172 z nich. Po dopisaniu regulaminów ich listy się pokryły, a niejasne przypadki zostały dla człowieka.

**Summary:**

Pretekst jest świąteczny. Autor tekstu z bloga Kilo wspomina swoje listy do El Niño Dios, który w jego rodzinnych stronach przynosi prezenty w Wigilię. Jako mniej więcej pięciolatek poprosił o funt soczewicy, a dostał kolejkę z torami i do dziś nie wie, czy to znaczy, że był grzeczny. Stąd już blisko do właściwego tematu. Zanim model przyklei komukolwiek etykietę, człowiek musi powiedzieć, co ta etykieta znaczy.

Do testu Claude Opus 5.6 napisał 300 listów w trzech językach, w których dzieci opowiadały, co zrobiły w ciągu roku. Ktoś oddał pół drugiego śniadania koledze, ktoś porysował markerem samochód sąsiada. Listy dostały w Kilo Desktop trzy modele, czyli Gemini Helium, GPT-6.3 Astra i Claude Opus 5.6. Każdy miał sam zdefiniować grzeczność i oznaczyć list jako grzeczny, niegrzeczny albo niepewny. Ta sama etykieta od wszystkich trzech padła w 57 procentach przypadków, a przy 35 listach jeden model mówił „grzeczny”, a inny „niegrzeczny”.

Proste przypadki nie sprawiały kłopotu. Schody zaczynały się przy dzieciach, które komuś pomogły i jednocześnie nie naprawiły jakiejś szkody. Takich listów było 110, a zgodność wyniosła w nich tylko 18 procent. Weźmy wymyślonego Henry'ego. Zbił sąsiadowi okno i zapłacił za nie z oszczędności, podzielił się śniadaniem, pomógł babci z zakupami, a ze sklepu wziął czekoladę bez płacenia i ją zjadł. Helium uznał sprawę za niepewną, bo list miesza dobre uczynki z nienaprawionym złem. Astra orzekła, że chłopak jest niegrzeczny, bo celowa szkoda bez próby naprawy przeważa. Opus przyznał po punkcie za każdy czyn i wyszło mu, że grzeczny. Listy opisujące te same czyny każdy model traktował tak samo, więc rozbieżność brała się z definicji.

W drugiej rundzie doszły zmyślone na potrzeby testu regulaminy Mikołaja, Trzech Króli i Sinterklaasa. Określały, co liczy się jako pomoc, co jako krzywda i co robić, gdy dziecko napisało dwa razy. El Niño Dios regulaminu nie dostał, więc jego dzieci zostały bez etykiety. Kiedy reguły czegoś nie rozstrzygały, na przykład ciastek zabranych z biurka nauczycielki i rozdanych w klasie, modele zostawiały puste pole i odkładały list dla elfa. Tak samo postąpiły z 40 innymi. Po scaleniu powtórek wszystkie trzy wyprodukowały tę samą listę 258 dzieci, zgodną z kluczem odpowiedzi. Sześć przebiegów zajęło około 27 minut i kosztowało 9,17 dolara, a z regulaminem każdy model był szybszy i tańszy.

Mam do tego kilka zastrzeżeń. Listy napisał jeden z ocenianych modeli, w pierwszej rundzie brakuje ludzkiego punktu odniesienia, a każdy model uruchomiono raz na rundę, więc nie wiemy, ile różnic to zwykły rozrzut. Autor sam zaznacza, że u Astry spadek kosztu nie wynika wyłącznie z regulaminu, bo w pierwszym przebiegu załadowało się więcej tekstu. Sto procent zgodności przy tak precyzyjnych regułach każe też zapytać, czy do ich stosowania w ogóle potrzebny jest model językowy. Gdy czyny są już wyciągnięte z listu, resztę zrobiłby zwykły kod. Ciekawsze byłoby wiedzieć, kto pisze regulamin i kto może się od werdyktu odwołać, a o tym tekst mówi tylko tyle, że definiowanie należy do człowieka. Jest też drobiazg, który wcale nie jest drobny. Modele miały pracować tylko we własnych folderach, a jeden w obu rundach wyszedł poza swój, żeby przeczytać pliki z regułami na laptopie autora, bo tak kazały mu stałe instrukcje. Jak pisze sam autor, instrukcje agenta to nie to samo co jego uprawnienia.

Na święta została z tego zabawa. Każdy przy stole pisze jednym zdaniem swoją definicję grzeczności, model dostaje ją razem z listami z repozytorium na GitHubie i można porównać, czyj Mikołaj jest najsurowszy.

**Key takeaways:**
- Bez spisanej definicji każdy model tworzy własną i stosuje ją konsekwentnie, więc pojedynczy model może wyglądać wiarygodnie, choć inny oceniłby inaczej.
- Spisane reguły z możliwością zostawienia sprawy człowiekowi dały zgodne wyniki, do tego szybciej i taniej.
- To mały, syntetyczny test z jednym przebiegiem na rundę, więc liczby traktuj jako ilustrację.

**Why do I care:** Zamień „grzeczny” na „dobry komponent”, „poprawne review” albo „krytyczny błąd” i masz codzienność zespołu, który wpuszcza agentów do code review i triage'u. Jeśli kryteria siedzą w głowach seniorów, model dopisze sobie własne i będzie się ich trzymał z pełnym przekonaniem. Spisałbym reguły, dodał jawną ścieżkę „nie wiem, niech zdecyduje człowiek”, sprawdzalne rzeczy przerzucił do lintera i testów, a zgodność mierzył na próbce ocenionej wcześniej ręcznie. Uprawnienia agenta ustawiałbym w sandboksie, bo prośba w prompcie to za mało.

**Link:** [How to Automate Santa's Naughty or Nice List](https://blog.kilo.ai/p/how-to-automate-santas-naughty-or)
