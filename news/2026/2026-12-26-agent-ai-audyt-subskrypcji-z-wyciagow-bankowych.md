---
title: "Agent AI jako audytor subskrypcji: dobry pomysł z dziurami w instrukcji"
excerpt: "Jak za pomocą Claude Cowork albo ChatGPT przejrzeć wyciągi z konta i znaleźć powtarzające się opłaty, oraz czego ta metoda nie wyłapie."
publishedAt: "2026-12-26"
slug: "agent-ai-audyt-subskrypcji-z-wyciagow-bankowych"
hashtags: "#theaibreak #ai #agents #llm #productivity #security #prompt-engineering #generated #pl"
source_pattern: "The AI Break"
---

## Agent, który czyta twoje wyciągi i szuka zapomnianych subskrypcji

**TLDR:** The AI Break pokazuje, jak zlecić agentowi w Claude Cowork albo ChatGPT przegląd trzech miesięcy wyciągów, żeby wyłapać cykliczne opłaty i przygotować rezygnacje. Pomysł jest praktyczny, ale trzymiesięczne okno i kilka założeń w prompcie sprawiają, że wynik trzeba traktować jako listę do sprawdzenia.

**Summary:** Punkt wyjścia zna chyba każdy. 14,99 dolara tu, 29 dolarów tam, żadna kwota nie boli, dopóki nie pomnożysz jej przez dwanaście. Autorzy obiecują w tytule, że znajdziesz tysiąc dolarów rocznie, które przepalasz. W publicznej części tekstu nie ma żadnych danych na poparcie tej liczby, więc czytam ją jako nagłówek. Twój wynik może być dziesięć razy mniejszy i nadal będzie wart pół godziny, bo tyle według nich zajmuje całość, głównie czekanie.

Podział pracy jest rozsądny. Ty logujesz się do banku, pobierasz wyciągi z ostatnich trzech miesięcy ze wszystkich kont i kart, najlepiej w CSV, i wrzucasz je do osobnego folderu na dysku. Agent dostaje dostęp do tego folderu i nigdy do samego banku. Potem czyta każdą transakcję, szuka opłat, które wracają w co najmniej dwóch miesiącach z podobną kwotą, i tłumaczy tajemnicze nazwy z wyciągu na nazwy produktów. Gdy widzi pośrednika płatności, na przykład Paddle albo Apple, ma zgadnąć, za co płacisz, i oznaczyć to jako przypuszczenie. To mi się podoba najbardziej, bo model dostaje wprost przyzwolenie na przyznanie, że nie wie.

Prompt każe też pilnować tej samej usługi opłacanej z dwóch kart, podwyżek w badanym okresie i drobnych kwot, które łatwo przeoczyć. Na końcu powstaje arkusz z kosztem rocznym liczonym formułą i sumą. Dalej agent ma cię przepytać, czego faktycznie używasz, i wydać werdykt, czy zostawić, obniżyć plan, czy zrezygnować. Zapowiedziane są jeszcze tańsze alternatywy, gotowe maile z rezygnacją i comiesięczna kontrola. Te prompty siedzą jednak za paywallem, więc nie wiem, jak są napisane ani jak dobrze działają.

Teraz dziury. Przy trzech miesiącach wyciągów większość opłat rocznych po prostu się nie pojawi. Prompt prosi o oznaczanie pojedynczych płatności wyglądających na roczne odnowienia, ale domena odnowiona pół roku temu jest poza zasięgiem. Weź dwanaście miesięcy, plik CSV i tak nic cię nie kosztuje. Kryterium "podobnej kwoty" może też zgubić opłaty zależne od zużycia oraz płatności w obcej walucie, gdy kurs mocno się ruszy. Z kolei pakiet z App Store widać na wyciągu jako jedno obciążenie i żaden model nie rozbije go z samej kwoty. Musisz otworzyć listę subskrypcji na koncie Apple albo Google.

Prywatność autorzy załatwiają radą, żeby nie podawać agentowi loginu i ewentualnie zamazać numer konta. To za mało. Wyciąg mówi, gdzie się leczysz, komu przelewasz pieniądze i gdzie bywasz, a to wszystko trafia do dostawcy modelu. Czarny prostokąt narysowany na PDF często zostawia tekst pod spodem. Wolałbym wyeksportować CSV, usunąć zbędne kolumny oraz wiersze z przelewami prywatnymi i dopiero wtedy oddać plik agentowi.

Brakuje mi też kontroli kompletności. Agent, który przeczytał 80 procent transakcji z długiego PDF, odda arkusz wyglądający tak samo porządnie jak pełny. Poproś go o liczbę transakcji i sumę obciążeń dla każdego pliku, a potem porównaj sumę z tym, co pokazuje bank. To minuta pracy.

**Key takeaways:**
- Daj agentowi pliki, nigdy login do banku, i wytnij z nich wszystko, czego do audytu nie potrzebuje.
- Trzy miesiące to za krótko na opłaty roczne, lepiej pobrać cały rok.
- Koszt roczny i nazwy oznaczone jako przypuszczenie sprawdź ręcznie przed rezygnacją.
- Sumy kontrolne dla każdego pliku pokażą, czy model czegoś nie pominął.

**Why do I care:** To nie jest temat stricte frontendowy, ale dotyczy każdego, kto trzyma kilka planów na narzędzia AI, hosting i domeny, czasem z firmowej karty, o której nikt nie pamięta. Bardziej interesuje mnie sam wzorzec. Folder z danymi, wąsko opisane zadanie, wynik w arkuszu i człowiek podejmujący decyzję to układ, który przeniósłbym na przegląd licencji SaaS w zespole albo rachunków za chmurę. Dodałbym tylko to, czego tu zabrakło, czyli automatyczne sprawdzenie, że wszystkie rekordy zostały przeczytane. Samo dodawanie i grupowanie transakcji z CSV zrobiłbym zwykłym skryptem, który model może napisać, a model zostawiłbym do rozszyfrowywania nazw.

**Link:** [Tutorial: Find the $1,000 a Year You're Wasting on Subscriptions (Let AI Audit Your Statements)](https://theaibreak.substack.com/p/tutorial-find-the-1000-a-year-youre)
