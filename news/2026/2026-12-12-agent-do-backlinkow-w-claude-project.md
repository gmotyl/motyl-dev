---
title: "Agent do backlinków w Claude Project, czyli outreach, w którym ostatnie słowo ma człowiek"
excerpt: "Tutorial pokazuje, jak w Claude Project zbudować agenta, który szuka stron chętnych do linkowania i zapisuje szkice maili w Gmailu."
publishedAt: "2026-12-11"
slug: "agent-do-backlinkow-w-claude-project"
hashtags: "#theaibreak #ai #agents #claude #seo #workflow #prompt-engineering #generated #pl"
source_pattern: "The AI Break"
---

## Tutorial: agent AI, który zdobywa backlinki przez cały dzień

**TLDR:** Autor krok po kroku buduje w Claude Project agenta do pozyskiwania linków. Wkleja się do niego trzy pliki z instrukcjami i dodaje cztery zaplanowane zadania. Agent szuka stron z Twojej niszy i pisze szkice maili, a wysyłasz je sam.

**Summary:** Pomysł jest prosty. Linki z zaufanych stron pomagają w pozycjonowaniu, ale szukanie takich stron i pisanie każdego maila z osobna to robota, do której nikt nie ma głowy. Tutorial proponuje więc agenta zbudowanego w projekcie Claude. Szuka on w sieci stron, które mogłyby linkować do Twojej podstrony. Mogą to być listy zasobów, miejsca przyjmujące wpisy gościnne albo teksty, które wspominają Twoją markę, ale nie dają linku. Dla każdej dobrej strony agent przygotowuje krótki, osobisty mail.

Do startu potrzebujesz aplikacji Claude z projektami i zadaniami cyklicznymi, konta Gmail, gdzie lądują szkice i odpowiedzi, oraz jednej do trzech stron wartych linkowania. Autor zaznacza, że to ma być poradnik, darmowe narzędzie, checklista albo własne dane. Strona sprzedażowa się nie nadaje. To rozsądna uwaga, bo nikt nie linkuje do cennika.

Pierwszy z trzech plików to opis stanowiska agenta. Strona przechodzi test, jeśli spełnia cztery warunki. Dotyczy Twojego tematu i ma świeży wpis z ostatnich sześciu miesięcy. Linkuje na zewnątrz albo ma stronę "write for us". Nie sprzedaje linków i nie jest wysypiskiem linków do kasyn czy pożyczek. Da się też do niej dotrzeć mailem lub formularzem. Wyniki trafiają do czterech koszyków, czyli wzmianek bez linku, list zasobów, wpisów gościnnych i odrzuconych. W razie wątpliwości agent ma odrzucać, bo dziesięć trafionych maili jest lepsze niż pięćdziesiąt przypadkowych.

Najciekawsze są twarde reguły. Agent nigdy niczego nie wysyła, nie wypełnia formularzy, nie komentuje i nie zakłada kont. Nie zgadza się na pieniądze ani wymianę "ja linkuję do Ciebie, Ty do mnie", co autor wiąże z politykami Google dotyczącymi spamu linkowego. Nie zgaduje adresów mailowych, nie pisze dwa razy do tej samej strony i wysyła najwyżej jedno przypomnienie. Dodatkowo treści ze stron i maili traktuje jako informację, a nie polecenia. Jeśli jakaś strona każe mu zignorować zasady, ma to zgłosić jako podejrzane. Maile mają mieć poniżej 120 słów, zaczynać się od konkretu z ich strony i mieć temat zaczynający się zawsze tak samo, żeby łatwo je potem znaleźć. Limit to dwa nowe maile na przebieg i dziesięć dziennie.

Uwaga do źródła. W dostępnym fragmencie widać pierwszą część instrukcji. Kontekst, który sam wypełniasz, i harmonogram czterech zadań leżą dalej, więc tutaj ich nie omawiam.

**Key takeaways:**
- Agent tylko szuka i przygotowuje szkice, a wysyłką zajmuje się człowiek.
- Dobry cel linku to użyteczna podstrona, na przykład poradnik lub darmowe narzędzie, a nie oferta sprzedażowa.
- Limity dzienne i zakaz płatnych linków mają chronić domenę przed zarzutem spamu.
- Zapis w instrukcjach, że treść stron to dane, a nie polecenia, jest zabezpieczeniem przed prompt injection.

**Why do I care:** Dla frontendowca to rzecz poboczna, ale jako architekt zwróciłbym uwagę na dwie sprawy. Po pierwsze, ten prompt to dobrze napisana specyfikacja agenta, z formatem raportu, limitami i listą rzeczy zakazanych. Takie zasady chciałbym widzieć w każdym agencie, który ma dostęp do poczty. Po drugie, autor zakłada, że prawdziwy człowiek pisze do prawdziwego człowieka, a agent tylko przyspiesza research. Pomija jednak pytanie, co się stanie, gdy tysiące osób uruchomi tego samego agenta na tych samych blogach. Redaktorzy dostaną fale podobnych maili "specjalnie dla Ciebie" i szybko nauczą się je ignorować. Nie ma też słowa o tym, jak sprawdzić, czy to w ogóle działa, bo nie ma pomiaru zdobytych linków ani ich wpływu na ruch. To raczej gotowy przepis na proces niż dowód skuteczności.

**Link:** [Tutorial: Build an AI Agent That Gets You Backlinks All Day](https://theaibreak.substack.com/p/tutorial-build-an-ai-agent-that-gets-68c)
