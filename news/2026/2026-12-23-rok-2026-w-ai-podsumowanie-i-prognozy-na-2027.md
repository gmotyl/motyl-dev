---
title: "Rok 2026 w AI: modele łamią kod, a w 2027 muszą wreszcie pracować"
excerpt: "Paweł Jóźwiak podsumowuje rok w AI: wyścig luk bezpieczeństwa, wyrównanie sił OpenAI i Anthropic, osobiste agenty oraz prognozy na 2027."
publishedAt: "2026-12-22"
slug: "rok-2026-w-ai-podsumowanie-i-prognozy-na-2027"
hashtags: "#joozio #ai #llm #agents #security #regulation #generated #pl"
source_pattern: "PawelJozefiak"
---

## Ten rok AI nauczyło się psuć. W przyszłym musi zacząć pracować

**TLDR:** Autor spisał własne tezy o mijającym roku i kazał swojemu agentowi je zweryfikować. Wyszło, że AI jest świetne w znajdowaniu luk, ale ludzie nie nadążają z ich łataniem, że OpenAI dogoniło Anthropic w modelach, a Anthropic nadal trzyma biznesowe wydatki. Na 2027 zapowiada rok produktywności i regulacji.

**Summary:** Tekst jest zapisem tez, które autor sformułował sam, a potem dał agentowi do sprawdzenia. Część się obroniła, część okazała się w połowie prawdziwa i autor uczciwie pokazuje, która jest która. Najmocniejszy wątek dotyczy bezpieczeństwa. Anthropic w kwietniu ogłosiło Claude Mythos Preview i nie udostępniło go publicznie, bo model znalazł dwudziestosiedmioletnią lukę w OpenBSD i zbudował 181 działających exploitów na Firefoksa, podczas gdy Opus 4.6 zbudował dwa. Google w maju opisało pierwszy zero-day, który według jego zespołu powstał z pomocą AI, a w listopadzie pierwszy w pełni zautomatyzowany potok znajdujący i wykorzystujący podatności bez człowieka. VulnCheck do połowy listopada naliczył ponad sto tysięcy CVE w 2026 roku, czyli więcej niż dwa razy tyle co rok wcześniej.

Autor poprawia też własną tezę o kryptografii postkwantowej. Myślał, że AI psuje całe oprogramowanie, więc trzeba przejść na post-quantum. W rzeczywistości laboratoria ujawniły nowe ustalenia dotyczące matematyki stojącej za dzisiejszym szyfrowaniem i to wywołało zalecenie NSA. Microsoft przesunął swój termin na koniec 2027 roku. Największy problem to różnica między znalezieniem a naprawieniem błędu. Projekt Glasswing daje Mythosa obrońcom i znajduje tysiące realnych błędów, ale do października załatano tylko około 8 procent ujawnionych. Znajdowanie stało się tanie, a naprawianie nadal robią ludzie.

W drugiej części autor porównuje laboratoria. Jego początkowa teza brzmiała, że Anthropic było mocne w pierwszej połowie roku dzięki Claude Code, a OpenAI szybko nadrobiło. Dane JetBrains pokazują wzrost użycia Claude Code w pracy z 18 do 39 procent, a Codexa z 3 do 16 procent. Po premierze GPT-6 Astra we wrześniu autor, wcześniej fan Anthropic, wrócił do subskrypcji Codexa. Poprawka wynika z danych Ramp: Anthropic ma 58,7 procent wydatków firm na tokeny AI, OpenAI 37,2 procent. Model OpenAI dogonił, ale biznes został przy Anthropic. Wszystkie trzy duże laboratoria mają teraz plany za 100 i 200 dolarów, a walka toczy się równie mocno na limitach użycia, co na benchmarkach.

Anthropic weszło na giełdę 18 listopada po 83 dolary za akcję, z wyceną około 1,5 biliona dolarów. Autor był sceptyczny, ale finanse wyglądają lepiej, niż sądził: przychód z pierwszych dziewięciu miesięcy to 33 miliardy dolarów, a strata operacyjna tylko 1,26 miliarda. Obawy budzą zobowiązania na moc obliczeniową rzędu 637 miliardów dolarów do 2036 roku. Do tego dochodzi zapowiedź, że 2027 będzie rokiem produktywności, bo Forrester spodziewa się, że ponad połowa dyrektorów IT nie osiągnie celów zwrotu z inwestycji w AI. Będzie też rokiem regulacji, z terminami w Nowym Jorku, Kolorado i w UE. Autor przyznaje przy tym, że osobiste agenty od laboratoriów go nie przekonują, bo jego własny workflow zna jego projekty, zasady i błędy.

**Key takeaways:**
- Znajdowanie podatności przez AI jest tanie, a ich łatanie nadal wolne: do października załatano około 8 procent zgłoszonych błędów.
- OpenAI dogoniło Anthropic w modelach, ale według danych Ramp Anthropic ma większość biznesowych wydatków na tokeny.
- Forrester prognozuje, że w 2027 to harnessy, a nie modele, zdecydują o 75 procentach wyborów platform AI.
- Autor stawia na własny agentowy workflow zamiast masowych agentów od laboratoriów.

**Why do I care:** Dla architekta najważniejsza jest luka między wykrywaniem a naprawą. Jeśli AI generuje lawinę zgłoszeń, a zespół ma stałą przepustowość, to proces łatania i priorytetyzacji staje się wąskim gardłem, nie skaner. Autor jednak opiera sporo wniosków na własnych odczuciach i danych dostawców, a pomija koszt utrzymania własnego agenta, który zna tylko jego. W zespole to się nie skaluje i właśnie to prognoza Forrestera o harnessach sugeruje: trzeba spiąć uprawnienia, właścicieli systemów i narzędzia AI. Fragment o zwolnieniach i młodszych pracownikach to bardziej temat biznesowy, ale frontendowcy na początku kariery powinni go znać. Końcówka z ofertą rocznej subskrypcji jest promocją i ją pomijam.

**Link:** [This Year AI Learned to Break Things. Next Year It Has to Get Work Done.](https://thoughts.jock.pl/p/ai-2026-year-review-2027-outlook)
