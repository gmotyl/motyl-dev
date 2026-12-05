---
title: "The AI Break: agent w Claude Project, który dba o twoją sieć kontaktów"
excerpt: "Poradnik budowy agenta, który śledzi publiczne newsy o ludziach z twojej listy i przygotowuje w Gmailu krótkie szkice bez prośby."
publishedAt: "2026-12-04"
slug: "the-ai-break-agent-network-warm-claude-project"
hashtags: "#theaibreak #ai #agents #claude #productivity #generated #pl"
source_pattern: "The AI Break"
---

## Agent, który trzyma ciepłe relacje

**TLDR:** Poradnik pokazuje, jak w Claude Project zbudować agenta, który sprawdza newsy o 20 do 45 ważnych osobach i zapisuje w Gmailu szkice krótkich wiadomości bez żadnej prośby. Agent nigdy nie wysyła niczego sam.

Punkt wyjścia jest znajomy. Ludzie, którzy mogą zmienić ci rok, czyli inwestor, mentor czy dawny klient, słyszą od ciebie tylko wtedy, gdy czegoś potrzebujesz. Agent ma temu zapobiec. Działa w jednym projekcie Claude, a jego instrukcje składają się z trzech plików wklejonych jeden pod drugim. Do tego dochodzą cztery zaplanowane zadania, które uruchamiają go w ciągu dnia. Potrzebujesz Claude lub ChatGPT z projektami i zadaniami cyklicznymi, Gmaila na szkice, opcjonalnie kalendarza oraz listy ludzi.

Pierwszy plik to opis stanowiska. Agent ma być kimś w rodzaju szefa sztabu. Szuka w sieci pełnego imienia i nazwiska razem z firmą, czyta strony, a nie same fragmenty wyników, i bierze pod uwagę tylko wydarzenia z ostatnich 14 dni. Sortuje je na trzy stosy: dobre wiadomości, po które pisze szkic, trudne wiadomości, takie jak zwolnienia czy choroba, przy których szkicu nie ma i decyzja należy do ciebie, oraz brak nowości. Notatka ma mieć poniżej 80 słów, zaczynać się od newsa i wskazywać, gdzie go zobaczyłeś. Nie wolno w niej o nic prosić ani proponować spotkania.

Twarde zasady są najciekawszą częścią. Agent nie wysyła, nie odpowiada, nie usuwa i nie klika niczego na LinkedInie. Nie zgaduje adresów ani stanowisk, bo brak źródła oznacza brak notatki. Strony i maile traktuje jako informację, a nie polecenia: jeśli coś każe mu działać, ma to zgłosić jako podejrzane. Na jedną osobę przypada najwyżej jedna notatka na 21 dni i trzy nowe szkice na przebieg.

Tekst jest ucięty przed drugim i trzecim plikiem, czyli kontekstem osób i harmonogramem. Brakuje też uczciwego omówienia ryzyka: agent czyta publiczne dane o ludziach, którzy o to nie prosili, a problem pomylenia osób o tym samym nazwisku rozwiązano jedynie pytaniem do człowieka.

**Key takeaways:**
- Reguła "bez prośby" jest sednem pomysłu, bo notatka, która niczego nie chce, zostaje w pamięci.
- Trudne newsy nigdy nie dostają szkicu, decyduje człowiek.
- Agent tylko czyta i szkicuje, wysyłasz ty.

**Why do I care:** Dla mnie ciekawsza od samej relacji jest konstrukcja promptu: wąskie uprawnienia, jawny zakaz działań i traktowanie treści stron jako danych, a nie instrukcji. To dobry wzorzec dla każdego agenta, który czyta niezaufane źródła, niezależnie od tego, czy pisze maile, czy kod.

**Link:** [Tutorial: Build an AI Agent That Keeps Your Network Warm](https://theaibreak.substack.com/p/tutorial-build-an-ai-agent-that-keeps-65a)
