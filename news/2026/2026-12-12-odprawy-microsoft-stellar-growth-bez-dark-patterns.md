---
title: "Odprawy w Microsofcie, Stellar w pomocy humanitarnej i growth bez dark patterns"
excerpt: "Trzy teksty z HackerNoon: co naprawdę znaczy 60 tysięcy ofert odejścia w Microsofcie, jak Stellar wypłaca pomoc przez blockchain i jak inżynier z Instagrama i Rednote rozumie growth."
publishedAt: "2026-12-11"
slug: "odprawy-microsoft-stellar-growth-bez-dark-patterns"
hashtags: "#HackerNoon #ai #agents #career #engineering #blockchain #i18n #mobile #generated #pl"
source_pattern: "HackerNoon"
---

## Co naprawdę mówią o nas odprawy w Microsofcie

**TLDR:** Microsoft zaproponował dobrowolne odejście około 60 tysiącom pracowników, czyli mniej więcej jednej czwartej załogi. Autor twierdzi, że to nie jest koniec inżynierów, tylko przebudowa zawodu wokół oceny i weryfikacji, a nie samego pisania kodu.

**Summary:** Punktem wyjścia jest ogłoszenie z 26 października 2026. Microsoft oferuje dobrowolne odejście pracownikom do poziomu 70 w wybranych zespołach w Stanach, Kanadzie, Wielkiej Brytanii i Indiach, a decyzję trzeba podjąć do początku grudnia. Autor zwraca uwagę, że to nie są zwolnienia, tylko oferty. Mniejsza wersja tego samego programu we wcześniejszej części roku przyciągnęła zaledwie około trzydziestu procent uprawnionych. Liczba ofert niewiele więc mówi, ciekawsze jest to, co firma w ten sposób robi ze swoją strukturą.

Główna teza brzmi tak, że pytanie o to, czy AI zastąpi inżynierów, jest źle postawione, bo nie istnieje jeden zawód o nazwie inżynier. Jest praca implementacyjna, czyli boilerplate, spinanie API i testy, w której modele są już naprawdę dobre. Jest też praca oparta na osądzie: co budować, czego system nie może nigdy zrobić i co zrobić o drugiej w nocy, gdy naprawa zaproponowana przez agenta wygląda dobrze, ale nie da się tego udowodnić. Firmy przesuwają budżet z etatów na infrastrukturę AI, Microsoft wydaje w tym roku rzędu 175 miliardów dolarów na centra danych, i jednocześnie podnoszą poprzeczkę dla ludzi, którzy zostają.

Autor wspiera to danymi. Do maja 2026 pracodawcy wskazali AI jako powód prawie 88 tysięcy zapowiedzianych w USA redukcji, choć to tylko powód podawany publicznie. Badacze ze Stanforda znaleźli zatrudnienie osób w wieku 22 do 25 lat w zawodach najbardziej narażonych na AI około 13 procent poniżej trendu, a u starszych pracowników spadku nie widać. Przyjęcia absolwentów w dużych firmach technologicznych spadły o około 65 procent względem 2019, a 71 procent odbicia w ofertach dla programistów pochodzi z ról seniorskich. Dolne szczeble drabiny się kurczą, górne drożeją.

Prognoza na pięć lat jest dość konkretna. Zespoły dwunastu inżynierów i managera stają się zespołami sześciu seniorów i floty agentów. Agenci przejmują rolę juniorów i piszą pierwszy szkic, więc junior, który przetrwa, musi umieć kierować agentem, recenzować jego wyniki i debugować je. Weryfikacja staje się samym zawodem. Firmy tnące zbyt głęboko będą ponownie zatrudniać, czego przykładem ma być Klarna. Rady dla inżyniera są proste: być właścicielem całego systemu, wypuścić produkcyjne AI z ewaluacją i obserwowalnością, nauczyć się weryfikacji, wejść głęboko w jedną domenę i traktować agentów jak juniorów, którymi trzeba zarządzać.

**Key takeaways:**
- Microsoft złożył oferty odejścia, a nie zwolnił 60 tysięcy ludzi, i poprzednia runda przyciągnęła tylko około 30 procent uprawnionych.
- Najbardziej cierpią najmłodsi pracownicy w zawodach narażonych na AI, a oferty dla seniorów rosną.
- Premia rynkowa przesuwa się w stronę weryfikacji, własności całego systemu i wiedzy domenowej.

**Why do I care:** Z tekstem zgadzam się w połowie. Teza o weryfikacji jest trafna i znam ją z projektów, w których review stało się wąskim gardłem, bo agent pisze szybciej, niż ktokolwiek zdąży czytać. Ale autor sam buduje systemy wieloagentowe i sprzedaje nam historię, w której ludzie z jego profilu wygrywają. O jednym milczy: skąd wezmą się seniorzy za dziesięć lat, skoro dziś przestajemy zatrudniać juniorów. Dane o zatrudnieniu są też korelacją i trudno z nich wyciągnąć przyczynę. Dla architekta praktyczny wniosek jest taki, że warto już teraz projektować granice uprawnień agentów i procesy odbioru, bo to będzie realna praca zespołów frontendowych.

**Link:** [AI vs. Engineers: What the Microsoft Buyouts Really Signal](https://hackernoon.com/ai-vs-engineers-what-the-microsoft-buyouts-really-signal)

## Stellar w pomocy humanitarnej: blockchain tam, gdzie banki nie sięgają

**TLDR:** Wywiad z dwiema osobami ze Stellar Development Foundation z czasu Devconu w Bangkoku. Opowiadają o wypłatach pomocy dla uchodźców, niskich opłatach i o tym, dlaczego wiele startupów upada na dystrybucji, a nie na kodzie.

**Summary:** Rozmówczynie to Anke Liu, odpowiedzialna za rozwój ekosystemu, i Anna Whitson-Diaz, która prowadzi portfolio pomocowe fundacji. Punkt wyjścia to liczba, że około jedna trzecia ludzi na świecie nie ma konta bankowego. Stellar ma tym osobom dać dostęp do globalnego systemu płatności bez potrzeby zaufania pośrednikowi. Podają przykłady portfeli działających lokalnie. Decaf łączy z systemem finansowym kobiety i wsie w Kolumbii, HoneyCoin w Kenii współpracuje z M-Pesa, a ClickPesa prowadzi fundusz kredytowy dla małych firm w Tanzanii. Bousol na Haiti przeniosło na blockchain tradycyjne wspólne kasy oszczędnościowe.

Najmocniejszy argument dotyczy kosztów. Transakcja w sieci Stellar kosztuje około jednej dziesięciotysięcznej centa, więc wypłaty po sto czy siedemset dolarów dla tysięcy osób mają sens ekonomiczny, a w innych sieciach opłaty by to zjadły. Na tym stoi Stellar Disbursement Platform, otwartoźródłowe narzędzie zbudowane z UNHCR po wybuchu wojny w Ukrainie. Według rozmówczyń dostarczyło prawie 5 milionów dolarów ponad 2500 rodzinom. Odbiorca dostaje link w SMS-ie albo mailu, a gotówkę wypłaca przez MoneyGram. W Syrii program płac dla pracowników szpitali skrócił się z miesięcy do bezpośrednich wypłat, a w Libanie koszt wprowadzenia pieniędzy do kraju spadł z do 40 procent do niewielkiej opłaty.

Druga część rozmowy jest o budowaniu produktów. Dziś prototyp powstaje w kilka godzin, więc trudne jest udowodnienie, że ktoś go potrzebuje. Fundacja wymaga od projektów rozmów z użytkownikami i walidacji rynkowej, zanim da granty. Rozmówczynie radzą wypuszczać produkt, zanim będzie gotowy, i przyjąć, że pierwszy pomysł rzadko jest najlepszy. Na koniec mówią o governance, a konkretnie o głosowaniu opartym na reputacji z opcjonalną delegacją, oraz o tym, że fundacje blockchainowe mogą brać na siebie ryzyko, którego nie wezmą organizacje pomocowe odpowiadające przed darczyńcami.

**Key takeaways:**
- Opłata rzędu jednej dziesięciotysięcznej centa za transakcję umożliwia masowe, drobne wypłaty pomocowe.
- Realnym ograniczeniem są punkty wypłaty gotówki, dlatego partnerstwo z MoneyGram jest ważniejsze niż sama technologia.
- Najczęstszy błąd budowniczych to brak dowodu rynku i dystrybucji, a nie brak kodu.

**Why do I care:** To jest historia głównie biznesowa i humanitarna, a nie frontendowa. Rozmowa jest jednak wywiadem z ludźmi z fundacji, więc nikt tu nie zadaje niewygodnych pytań. Nie ma słowa o regulacjach w krajach wypłat, o kursach wymiany po drodze ani o tym, ilu odbiorców faktycznie korzysta z portfeli po pierwszej wypłacie. Liczby o Ukrainie i Syrii pochodzą od samej fundacji. Warto to przeczytać, bo pokazuje, jak wygląda produkt, w którym UX musi działać na słabym telefonie, z SMS-em jako jedynym kanałem. Dla architekta to dobra lekcja projektowania pod brzydkie warunki brzegowe.

**Link:** [Blockchain Bridges Gaps Where Traditional Finance Fails, Says Stellar Development Foundation](https://hackernoon.com/blockchain-bridges-gaps-where-traditional-finance-fails-says-stellar-development-foundation)

## Growth bez dark patterns: profil inżyniera z Instagrama i Rednote

**TLDR:** Profil Willa Jianga, inżyniera, który przeszedł od Expedii przez Instagram do Rednote. Opowiada o przebudowie przełączania kont i o i18n oraz tłumaczeniach opartych na LLM, które pomogły platformie przyjąć falę użytkowników spoza Chin.

**Summary:** Jiang studiował informatykę na Berkeley, a statystykę i interakcję człowiek-komputer uznaje za fundament swojego podejścia do wzrostu. Karierę opisano jako ciąg projektów, w których rozwiązanie realnego problemu użytkownika miało przynieść wzrost. Na stażu w Expedii na hackathonie zrobił zmianę kolejności wyników wyszukiwania hoteli i lotów na podstawie zachowania użytkownika, a logika podobno działa na produkcji prawie dekadę.

Na Instagramie zajmował się wzrostem na mobile. Najważniejszy projekt to przeprojektowanie obsługi wielu kont. Według tekstu liczba aktywnych kont wzrosła o dziesiątki milionów, a projekt Instagrama stał się wzorem, gdy Meta ujednolicała przełączanie kont w swoich aplikacjach. Do tego ponad pięćdziesiąt drobnych poprawek w tworzeniu konta, logowaniu i odzyskiwaniu dostępu. Autor podkreśla, że Jiang świadomie unikał dark patterns.

W Xiaohongshu, czyli Rednote, jako tech lead manager odpowiadał za wzrost międzynarodowy. Na początku 2025 niepewność wokół TikToka w USA spowodowała napływ nowych użytkowników spoza Chin. Zespół przebudował wewnętrzne SDK do i18n, żeby szybciej wdrażać tłumaczone zasoby, i wypuścił tłumaczenia postów oraz komentarzy oparte na LLM, głównie między mandaryńskim a angielskim. Na koniec Jiang mówi o produkcyjnym użyciu Kotlin Multiplatform i Compose Multiplatform do ograniczania zdublowanej pracy.

**Key takeaways:**
- Przebudowa przełączania kont na Instagramie miała według tekstu zwiększyć aktywne użycie o dziesiątki milionów kont.
- Tłumaczenia oparte na LLM dały bardziej kontekstowe wyniki niż klasyczne maszynowe, ale tekst nie podaje żadnych metryk.
- Infrastruktura i18n była warunkiem szybkiego lokalizowania aplikacji, zanim pojawiły się tłumaczenia z LLM.

**Why do I care:** To jest tekst o osobie, a nie analiza techniczna, i czyta się go jak materiał promocyjny, zakończony linkiem do LinkedIna. Liczby są ogólne, bez grup kontrolnych i bez wyników testów A/B, więc trudno ocenić, ile wzrostu dało przełączanie kont, a ile sama pora roku i rozpędzona platforma. Mimo to dwie rzeczy są praktyczne dla frontendowca. Po pierwsze, pipeline i18n robi się strategicznym zasobem dopiero w dniu, gdy ruch nagle rośnie. Po drugie, tłumaczenie w locie przez LLM jest rozsądnym kandydatem do funkcji produktowej, o ile mierzy się jego jakość. Hasło o etycznym growth hackingu jest miłe, ale nikt nie pokazuje, co by się stało, gdyby metryki spadły.

**Link:** [Inside Will Jiang's Ethical Growth Hacking Strategy for Social Media](https://hackernoon.com/inside-will-jiangs-ethical-growth-hacking-strategy-for-social-media)
