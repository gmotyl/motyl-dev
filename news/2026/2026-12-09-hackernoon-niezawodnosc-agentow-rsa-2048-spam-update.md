---
title: "Niezawodność agentów, RSA-2048 i grudniowy spam update Google"
excerpt: "Matematyka zawodnych agentów, panika wokół RSA-2048 i piąty w tym roku spam update Google."
publishedAt: "2026-12-08"
slug: "hackernoon-niezawodnosc-agentow-rsa-2048-spam-update"
hashtags: "#hackernoon #ai #agents #security #database #testing #seo #generated #pl"
source_pattern: "HackerNoon"
---

## Jeśli agent myli się w 5 procentach przypadków, czy można mu ufać

**TLDR:** Autor przepuścił czternaście sztucznych dokumentów przez ekstrakcję danych wiele razy. Błędy były rzadkie, ale ciche, a wyłapały je dopiero proste reguły arytmetyczne, nie kolejna wersja modelu.

**Summary:** Punkt wyjścia to matematyka. Jeśli proces ma sześć kroków i każdy działa w dziewięćdziesięciu pięciu procentach, całość kończy się poprawnie w około siedemdziesięciu czterech procentach przypadków. Nawet przy dziewięćdziesięciu dziewięciu procentach na krok, przy dziesięciu tysiącach faktur miesięcznie wychodzi około sześciuset wadliwych przebiegów.

W teście sporo rzeczy, których autor się obawiał, działało bez zarzutu. Przekrzywione zdjęcie paragonu, tabela rozbita na dwie strony i odręczny formularz wyszły poprawnie. Awarie pojawiły się gdzie indziej. Najgorszy przypadek to faktura frachtowa, gdzie model wziął liczbę palet za ilość, a stawkę za cenę jednostkową. Obie liczby są na stronie, cytowanie źródła się zgadza, suma też, a mimo to pola są pomylone, i to w pięciu na pięć przebiegów. Porównywanie wyników między uruchomieniami niczego by tu nie wykryło, bo model konsekwentnie się mylił.

Rozwiązanie jest przyziemne. Dokumenty mają własne reguły. Ilość razy cena ma dać kwotę, pozycje plus podatek mają dać sumę, numer routingowy ma przechodzić sumę kontrolną, wiek ma pasować do daty urodzenia. Krótka funkcja sprawdzająca arytmetykę przeszła przez dziewięćdziesiąt sześć pozycji faktur, oznaczyła szesnaście i wszystkie były prawdziwymi błędami. Reszta ścieżki to kierowanie wyjątków do człowieka wraz ze wskazaniem miejsca na stronie oraz poprawianie schematu dla powtarzalnych układów dokumentów.

**Key takeaways:**
- Błędy wielokrokowych procesów się mnożą, więc dziewięćdziesiąt pięć procent na krok to około trzy czwarte całości.
- Najgroźniejsze są błędy ciche, na przykład poprawna liczba w złym polu.
- Deterministyczne reguły dokumentu wyłapują to, czego model nie widzi.

**Why do I care:** Test jest mały, na czternastu dokumentach i jednym dostawcy API, a autor sam to przyznaje. Co więcej, tekst pochodzi od firmy sprzedającej to narzędzie, więc wynik pierwszych dwóch tygodni zawsze wyglądałby tak dobrze. Mimo to wniosek architektoniczny jest solidny. Nie traktujcie wyjścia modelu jako danych, tylko jako wejście niezaufane, walidowane tak samo jak formularz od użytkownika. To samo dotyczy agentów piszących kod. Brakuje tu jeszcze pytania o koszt ludzkiej weryfikacji przy dużej skali.

**Link:** [If Your Agents Fail Even 5% of the Time, Can You Trust Them at All?](https://hackernoon.com/if-your-agents-fail-even-5percent-of-the-time-can-you-trust-them-at-all)

## Nikt nie złamał RSA-2048, ale AI zmniejsza margines bezpieczeństwa

**TLDR:** Plotka o złamaniu RSA-2048 okazała się fałszywa. Prawdziwy problem to seria osłabień kryptografii w 2026 roku, odkrytych z pomocą AI, i rozjazd w komunikatach rządowych.

**Summary:** Między końcem listopada a początkiem grudnia plotka o złamaniu RSA-2048 dotarła do doradztwa NSA, wspólnego oświadczenia ośmiu dużych firm i wypowiedzi szefa Cloudflare. Autor sprawdził fakty. Nikt nie opublikował rozłożonego klucza 2048-bitowego. Anthropic wydał cztery prace o kratach, z dowodami w Lean 4. Jedna z nich pokazuje kwantowy atak na struktury stojące za ML-KEM i ML-DSA, ale działa dopiero przy rozmiarach pierścienia ponad dwa miliony razy większych niż w standardzie. Trzy pozostałe wzmacniają fundamenty kryptografii opartej na kratach.

Prawdziwy sygnał to trend. W tym roku AI pomogło rozłożyć RSA-896, znaleźć słabości w RSA-1024 i zaatakować HAWK oraz Classic McEliece. Rząd mówił równocześnie dwie rzeczy. NSA kazała migrować natychmiast, a wspólne oświadczenie stwierdzało brak bezpośredniego, powszechnego zagrożenia. Filippo Valsorda czyta zalecenia jako sygnał, że 256-bitowe krzywe eliptyczne mogą być słabsze, niż sądzono. To jego interpretacja, NSA jej nie potwierdziła.

Najciekawszy jest wniosek praktyczny. Wymiana kluczy jest już w dużej mierze hybrydowa i postkwantowa, na przykład X25519MLKEM768 w TLS. Natomiast w sprawdzonych czterdziestu serwisach nie było ani jednego podpisu postkwantowego. A to podpisy chronią łańcuch dostaw oprogramowania, od certyfikatów po firmware. Autor radzi więc zinwentaryzować kryptografię, pozbyć się RSA-1024, uszeregować klucze podpisujące wedle żywotności i zasięgu szkód oraz planować postkwantowe urzędy certyfikacji.

**Key takeaways:**
- RSA-2048 nie został złamany, ale margines bezpieczeństwa kilku rodzin algorytmów w 2026 roku się zmniejszył.
- Wymiana kluczy jest w dużej mierze zabezpieczona hybrydowo, podpisy i certyfikaty praktycznie nie.
- Pierwszy krok to inwentaryzacja kryptografii i usunięcie RSA-1024.

**Why do I care:** Dla frontendowca to wygląda na temat dla zespołów bezpieczeństwa, ale dotyka nas bezpośrednio. Tokeny JWT, podpisywanie commitów, certyfikaty w CDN i pakiety npm z podpisami opierają się na krzywych, o których tu mowa. Tekst jest niepewny co do własnej wiedzy, autor sam to zaznacza, i ma przydługi wątek o czasie do wykorzystania luki, który rozmywa przekaz. Zastrzeżenie warto zapamiętać. Część wniosków to czytanie między wierszami i nie warto kupować na ich podstawie paniki ani produktów.

**Link:** [Nobody Broke RSA-2048. But AI Is Shrinking the Post-Quantum Safety Margin](https://hackernoon.com/nobody-broke-rsa-2048-but-ai-is-shrinking-the-post-quantum-safety-margin)

## Grudniowy spam update Google, piąty w tym roku

**TLDR:** Google zaczął 8 grudnia wdrażać kolejną aktualizację antyspamową, piątą w 2026 roku, w porównaniu z jedną w 2025. Poprzednie rundy pokazują, że wahania pozycji bywają duże, ale często częściowo wracają.

**Summary:** Aktualizacja obejmuje wszystkie języki i ma trwać do tygodnia. Google nie podaje, jakie taktyki celuje. Autor zestawia cztery wcześniejsze edycje. Marcowa trwała nieco ponad dziewiętnaście godzin i nałożyła się na aktualizację rdzenia, przez co trudno było cokolwiek rozdzielić. Czerwcowa trwała dwa dni, a właściciele stron zgłaszali gwałtowne spadki ruchu. Konsultant Glenn Gabe opisał przypadek automatycznie tłumaczonych stron Reddita, które straciły widoczność na kilku rynkach.

Sierpniowa edycja pokazała, że wahania trwały po jej formalnym zakończeniu. Według analizy SE Ranking 16,7 procent adresów z pierwszej dziesiątki wypadło poza setkę, wobec 9,2 procent w porównywalnym oknie lipcowym. Gabe wskazywał między innymi na witrynę afiliacyjną generującą automatycznie strony z danych Amazona. Wrześniowa była najdłuższa, bo trwała prawie dwa tygodnie. Agencja iSocialWeb zanotowała w swoim portfolio największe dzienne wahania, ale po tygodniu trwałe straty były dużo mniejsze.

Wniosek autora jest rozsądny. Porównujcie straty z własną linią bazową i nie kasujcie ani nie przepisujcie stron hurtowo na podstawie jednego zrzutu. Dodatkowo Google zapowiedział na listopad aktualizację rdzenia, więc raport z końca miesiąca może mieszać skutki obu zmian.

**Key takeaways:**
- To piąta aktualizacja antyspamowa w 2026 roku, a wcześniejsze trwały od dziewiętnastu godzin do prawie dwóch tygodni.
- Wahania po zakończeniu wdrożenia bywają równie duże jak w jego trakcie.
- Decyzje o zmianach na stronie warto opierać na trwałych stratach, nie na najgorszym dniu.

**Why do I care:** To temat bardziej biznesowy niż inżynierski, ale zespoły frontendowe odpowiadają za strony generowane szablonowo, tłumaczone maszynowo i produkowane programowo. To dokładnie te wzorce, które Gabe wskazuje jako ryzykowne. Jeśli wasz ruch organiczny zależy od tysięcy automatycznie tworzonych stron, kolejny update to nie ciekawostka, tylko zagrożenie dla przychodów. Tekst opisuje dane z cudzych portfeli, więc nie traktowałbym ich jak reguły. Dobrze natomiast mieć w kalendarzu daty wdrożeń i porównywać je z własnymi metrykami.

**Link:** [Google Rolls Out Its December 2026 Spam Update, the Fifth This Year](https://hackernoon.com/google-rolls-out-its-december-2026-spam-update-the-fifth-this-year)
