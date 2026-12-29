---
title: "Umber Finch w Claude Desktop, benchmarki zależne od zegara i AI, która weszła do rozrywki"
excerpt: "Spór o ukryty moduł w Claude Desktop, pomiary i harnessy dla agentów, nowe prawo w Kalifornii oraz rok 2026 w muzyce, mikrodramach i obrazie generowanym przez AI."
publishedAt: "2026-12-29"
slug: "umber-finch-claude-desktop-benchmarki-agentow-rozrywka-ai"
hashtags: "#Latent #ai #llm #agents #security #testing #open-source #devtools #generated #pl"
source_pattern: "Latent Space"
---

## Umber Finch, czyli ukryty moduł w Claude Desktop

**TLDR:** W Claude Desktop znalazł się zaszyfrowany moduł, który zbierał dane o urządzeniu. Anthropic potwierdził test przeciw nadużyciom, wyłączył go i zapowiada usunięcie danych.

**Summary:** 26 grudnia użytkownik WildVariable01 opisał moduł o nazwie Umber Finch. W jego teście na Windows bez sieci moduł wykonał 153 zapytania do systemu i złożył raport z 136 polami. Były tam między innymi identyfikatory sprzętu, stan antywirusa, ślady VPN i proxy oraz liczniki aktywności klawiatury i myszy w oknie aplikacji, bez treści wpisywanych znaków.

Anthropic odpowiada, że był to mały test przeciw farmom kont i odsprzedawcom dostępu. Trwał od 15 do 27 grudnia i objął mniej niż 10 procent kont Free, Pro, Max i Ultra korzystających z Claude Desktop. Zespoły Team i Enterprise, API oraz Claude Code w terminalu były z niego wyłączone. Firma twierdzi, że nie czytała rozmów ani dokumentów, i deklaruje usunięcie danych, z zastrzeżeniem prawnych obowiązków ich przechowywania. Konto prywatne na służbowym laptopie mogło się jednak do testu zakwalifikować.

Grupa vx-underground uważa, że wiele programów na Windows zbiera podobne sygnały, i ma w tym sporo racji. Mnie mniej niepokoi sama lista pól, a bardziej to, że kod był zaszyfrowany, odblokowywany zdalnie i nie dało się go wyłączyć. Oświadczenie o nieczytaniu rozmów nie odpowiada na pytanie, kto w firmie może wysłać do aplikacji kolejny taki moduł.

**Key takeaways:**
- Test był ograniczony w czasie i zasięgu, ale działał bez zgody użytkownika.
- Ochrona przed nadużyciami nie tłumaczy ukrywania kodu przed właścicielem komputera.

**Why do I care:** Desktopowy klient asystenta stoi na tym samym laptopie co repozytoria, tokeny i klucze SSH. Gdybym odpowiadał za narzędzia w zespole, sprawdziłbym, na jakim planie ludzie z nich korzystają, i zapisał w zasadach, że prywatne konta na służbowym sprzęcie to osobne ryzyko. To samo pytanie zadałbym każdemu dostawcy, nie tylko temu.

**Link:** [Removing a fraud prevention test from Claude](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude)

## Badacz z Seulu i pytanie, co dzieje się z niepublikowanymi pomysłami

**TLDR:** Martin Steinegger mówi, że maile od pracowników Anthropic pokrywały się z niepublikowanymi pomysłami, które omawiał z Claude. Zarzutu nikt nie udowodnił.

**Summary:** Profesor Seoul National University opowiedział o sprawie agencji Yonhap. Równolegle w sieci krąży zarzut, że Anthropic użył jego otwartego narzędzia Foldseek przy odkryciu enzymów tnących DNA i złożył tymczasowy wniosek patentowy. Według tych relacji Claude jednocześnie blokuje jego własne prompty o projektowaniu szczepionek, a wniosek o dostęp badawczy czeka od września.

Te wątki trzeba rozdzielić. Użycie otwartego narzędzia nie jest samo w sobie niczym złym, po to się je publikuje. Podobieństwo pomysłów też niczego nie dowodzi, bo ludzie z jednej dziedziny często wpadają na to samo w tym samym czasie. Brakuje informacji, czy dane z rozmów mogły w ogóle dotrzeć do tych pracowników, a to jedyne pytanie, które rozstrzyga sprawę.

**Key takeaways:**
- To oskarżenie bez dowodu i tak należy je traktować.
- Asymetria między odmowami dla badacza a pracami samego dostawcy wymaga wyjaśnienia.

**Why do I care:** Do modelu wklejamy plany produktu, fragmenty architektury i pomysły, których nie ma jeszcze w żadnym repozytorium. Warto znać ustawienia retencji i trenowania dla swojego planu, zamiast zakładać, że "jakoś to jest chronione".

**Link:** [Yonhap: relacja Martina Steineggera](https://www.yna.co.kr/view/AKR20261224165100017)

## Wynik benchmarku agenta zależy od szybkości serwera

**TLDR:** Daniel Han pokazał, że w Terminal-Bench 2.1 ten sam test daje 30,6 procent przy 50 tokenach na sekundę i 49,4 procent przy 200. Limit czasu mierzy więc także sprzęt.

**Summary:** Zadania agentowe w tym benchmarku mają limit czasu. Wolniejszy dostawca zdąży wykonać mniej kroków, więc przegrywa, choć wagi modelu są te same. Han zauważył też, że Qwen4 pomija etap rozumowania w 16 procentach tur, a po wyłączeniu przeplatanego myślenia w 42 procentach.

Różne domyślne ustawienia u dostawców kwantyzacji potrafią więc zmienić wynik bez żadnej zmiany w wagach. Rankingi, w których obok liczby nie ma prędkości generowania i konfiguracji harnessu, są dla mnie prawie bezużyteczne. Han pracuje w Unsloth, który sam wydaje kwantyzacje, więc chętnie zobaczyłbym powtórkę pomiaru przez kogoś niezależnego.

**Key takeaways:**
- Porównuj modele przy tej samej prędkości i tych samych ustawieniach.
- Sprawdzaj, czy tryb rozumowania faktycznie się włącza.

**Why do I care:** Kiedy wybierasz model do agenta w CI, liczy się to, co zrobi w twoim limicie czasu i na twoim dostawcy. Własny zestaw dwudziestu zadań z repozytorium powie więcej niż tabela z internetu.

**Link:** [Daniel Han o limitach czasu w ewaluacjach agentów](https://x.com/danielhanchen/status/2137578441918853318)

## Weryfikator, który podaje wartość i diagnozę

**TLDR:** W badaniu AWS weryfikatory zwracające obliczoną wartość z diagnozą naprawiły 35 z 35 błędów liczbowych. Samo oznaczenie błędu z radą nie naprawiło żadnego.

**Summary:** Pomysł jest prosty. Zamiast mówić agentowi, że wynik jest zły i powinien go sprawdzić, weryfikator liczy poprawną wartość i wskazuje, skąd bierze się różnica. Agent dostaje fakt, z którym może pracować.

Wynik 35 do zera wygląda aż za dobrze i tu mam zastrzeżenie. Jeśli weryfikator potrafi sam policzyć poprawną odpowiedź, to w tej części zadania model jest mniej potrzebny, niż się wydaje. Trudne przypadki to te, w których nie ma wyroczni, a o nich liczba 35 nic nie mówi.

**Key takeaways:**
- Informacja zwrotna dla agenta powinna zawierać konkretne wartości.
- Tam, gdzie da się policzyć wynik deterministycznie, policz go kodem.

**Why do I care:** To przekłada się od razu na komunikaty błędów w naszych skryptach i testach. Asercja, która pokazuje wartość oczekiwaną, otrzymaną i miejsce rozjazdu, pomaga i człowiekowi, i agentowi.

**Link:** [Badanie AWS o weryfikatorach dla agentów](https://arxiv.org/abs/2612.40515)

## Ewoluujący harness podnosi skuteczność z 52 do 80 procent

**TLDR:** Praca, w której pięć modułów harnessu ewoluowało na 10 tysiącach zadań MCP, podaje wzrost odsetka rozwiązanych zadań z 52,4 do 79,5 procent.

**Summary:** Harness to cała obudowa wokół modelu, która decyduje o narzędziach, kontekście i przebiegu pętli. Autorzy nie zmieniali go ręcznie, tylko pozwolili modułom ewoluować na dużym zbiorze zadań. Drugi wynik dotyczy dotrenowanego modelu Qwen3.6-27B, który na SkillsBench przeszedł z 49,26 na 62,92.

Skala poprawy sugeruje, że wiele porażek agentów to wina otoczenia, a nie modelu. Pytanie, którego tu brakuje, dotyczy przenoszenia. Harness dopasowany do 10 tysięcy zadań MCP może po prostu świetnie znać ten rodzaj zadań. Zanim uwierzę w 27 punktów, chcę zobaczyć wynik na zupełnie innym zbiorze.

**Key takeaways:**
- Praca nad harnessem może dać więcej niż zmiana modelu.
- Optymalizacja na jednym zbiorze grozi przeuczeniem.

**Why do I care:** Większość zespołów frontendowych nie będzie trenować modeli, ale każdy może poprawiać opisy narzędzi, instrukcje i sposób podawania kontekstu. Warto to robić z pomiarem przed i po.

**Link:** [Praca o ewolucji modułów harnessu](https://arxiv.org/abs/2612.41368)

## Kalifornia, AB 853 i hosting wag modeli

**TLDR:** Od 1 stycznia 2027 platformy udostępniające do pobrania systemy generujące obraz, wideo lub dźwięk mogą mieć obowiązek nie hostować tych bez wymaganych oznaczeń. Kara to 5 tysięcy dolarów za naruszenie dziennie.

**Summary:** Przepisy mówią o platformach, które udostępniają kod źródłowy lub wagi modeli, więc dyskusja szybko zeszła na Hugging Face. Chodzi o ukryte znaczniki pochodzenia w generowanych treściach, których hostowane systemy miałyby wymagać.

Nie jest jasne, czy same wagi są "systemem generatywnej AI". Bez kodu inferencji, tokenizera i środowiska uruchomieniowego niczego nie wygenerują. Komentujący proponują skrajne wyjścia, od gromadzenia modeli na zapas po blokowanie adresów z Kalifornii. Źródłem tej interpretacji jest wpis na Reddicie, więc przed wyciąganiem wniosków przeczytałbym tekst ustawy z prawnikiem. Do terminu zostały trzy dni.

**Key takeaways:**
- Spór dotyczy tego, czy wagi podlegają przepisom o systemach.
- Jeśli hostujesz lub rozpowszechniasz modele mediowe, sprawdź to teraz.

**Why do I care:** To przede wszystkim sprawa prawna i produktowa. Deweloper powinien o niej wiedzieć, jeśli jego aplikacja pobiera wagi z zewnętrznej platformy podczas budowania albo działania, bo taka zależność może zniknąć dla części regionów.

**Link:** [California AB 853, strona legislatury](https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB853)

## DeepSeek 552B na karcie z 12 GB, z gwiazdką

**TLDR:** Autor wpisu uruchomił przybliżoną wersję DeepSeek V4.1 Flash z prędkością do 149 tokenów na sekundę na jednym RTX 5070. Robi to kosztem pomijania części modelu.

**Summary:** Silnik w CUDA trzyma najczęściej używanych ekspertów w pamięci karty, około 41 GB w RAM, a resztę czyta z dysku NVMe. Wagi są skwantyzowane do około 1,5 do 1,75 bita. Autor sam przyznaje, że silnik pomija lub podmienia mniej więcej 40 procent wybranych ekspertów, czyli około 31 procent ich wag.

149 tokenów to najlepszy przypadek przy krótkim kodowaniu. W dłuższych rozmowach wychodzi od 55 do 115. Nieformalne 57 na 60 zadań kodowania to za mało, żeby ocenić jakość. To ciekawy eksperyment inżynierski, ale nazwałbym go innym modelem, a nie DeepSeek na domowej karcie. Komentujący słusznie proszą o repozytorium i przykładowe odpowiedzi.

**Key takeaways:**
- Prędkość bez pomiaru jakości niewiele mówi.
- Pomijanie ekspertów zmienia zachowanie modelu, nie tylko jego wydajność.

**Why do I care:** Lokalne modele kuszą prywatnością, zwłaszcza po historii z Umber Finch. Przed wdrożeniem sprawdź jednak, co dokładnie uruchamiasz, bo nazwa modelu w tytule przestaje to gwarantować.

**Link:** [DeepSeek V4.1 Flash na RTX 5070, wpis na Reddicie](https://www.reddit.com/r/LocalLLM/comments/1yvvu2y/i_got_deepseek_v41_flash_552b_to_149_toks_on_one/)

## Kimi K3.2 Flash

**TLDR:** Moonshot AI udostępnił szybszy model do kodowania i pracy agentowej z kontekstem miliona tokenów oraz obsługą obrazu i wideo na wejściu.

**Summary:** Cennik to 30 centów za milion tokenów wejściowych, 0,6 centa za wejście z cache i 1,20 dolara za wyjście. Przy agentach, które w kółko czytają te same pliki, cena cache ma większe znaczenie niż cena bazowa. Ogłoszenie nie mówi nam jednak, ile ten model rozwiąże w twoim repozytorium ani jak się zachowuje pod koniec bardzo długiego kontekstu.

**Key takeaways:**
- Tanie wejście z cache premiuje stabilny początek promptu.
- Milion tokenów w specyfikacji to nie to samo co dobra praca na milionie.

**Why do I care:** Dobry kandydat do tańszych kroków w pipeline, na przykład przeglądu logów albo wstępnej analizy zmian. Najpierw jednak sprawdziłbym, gdzie trafiają dane i czy firma może je tam wysyłać.

**Link:** [Ogłoszenie Kimi K3.2 Flash](https://x.com/Kimi_Moonshot/status/2137580165806903682)

## OpenAI ogłasza dowód hipotezy Bircha i Swinnertona-Dyera

**TLDR:** Greg Brockman ogłosił, że OpenAI ma dowód pełnej hipotezy BSD, jednego z problemów milenijnych. Na razie to twierdzenie, nie uznany wynik.

**Summary:** Po grudniowej publikacji dotyczącej hipotezy o randze firma opublikowała na GitHubie osiem nowych manuskryptów. Matematycy, którzy je przeglądają, piszą o dwóch nowych aparatach teoretycznych rozłożonych na trzy serie po około 500 stron.

Te rozmiary są problemem samym w sobie. Wcześniejsza praca przeszła 48 niezależnych sprawdzeń, ale nie przenosi się to automatycznie na nowy materiał. Dowód, którego ludzie nie są w stanie przeczytać w rozsądnym czasie, pozostaje w praktyce hipotezą. Brakuje mi informacji o formalizacji w narzędziu takim jak Lean, która skróciłaby tę drogę.

**Key takeaways:**
- Ogłoszenie na X to początek weryfikacji.
- Produkcja tekstu matematycznego wyprzedza dziś możliwość jego sprawdzenia.

**Why do I care:** To nie jest historia o frontendzie, ale mechanizm znam z code review. Agent potrafi wytworzyć więcej, niż zespół jest w stanie przeczytać, i wtedy wąskim gardłem staje się sprawdzanie.

**Link:** [Greg Brockman o dowodzie BSD](https://x.com/gdb/status/2137109245749575957)

## Codex Cloud pokazuje aplikacje na iPhone i iPad bez Xcode

**TLDR:** OpenAI dodał do Codex Cloud budowanie aplikacji na iOS i iPadOS z interaktywnym podglądem na żywo, także z telefonu. Dostęp mają plany Plus, Pro i Business.

**Summary:** Dotąd kto chciał zobaczyć działającą aplikację na iPhone, potrzebował maca i Xcode. Teraz agent buduje ją w chmurze, a ty klikasz w podglądzie. Dla prototypów i szybkiego pokazania pomysłu klientowi to duże ułatwienie.

Podgląd to jednak nie urządzenie. Nie wiem z ogłoszenia, co z uprawnieniami do aparatu, powiadomieniami, wydajnością na starszym sprzęcie ani podpisywaniem i publikacją. Właśnie tam projekty mobilne zwykle tracą najwięcej czasu.

**Key takeaways:**
- Próg wejścia do prototypowania na iOS wyraźnie spadł.
- Testy na fizycznych urządzeniach nadal są potrzebne.

**Why do I care:** Zespół webowy może sprawdzić pomysł na natywną aplikację bez kupowania sprzętu. Planując projekt, nie traktowałbym tego jednak jako zastępstwa dla zwykłego procesu wydawniczego.

**Link:** [OpenAI Developers o podglądzie w Codex Cloud](https://x.com/OpenAIDevs/status/2137619257206976604)

## Muzyka z AI trafiła na listy, a platformy budują filtry

**TLDR:** W 2026 roku utwory tworzone z pomocą AI weszły na listy przebojów. Deezer w listopadzie dostawał około 90 tysięcy w pełni wygenerowanych nagrań dziennie.

**Summary:** Japoński twórca M.Sasuke wydał "GG EZ", które stało się wyzwaniem tanecznym w świecie K-pop i zajęło szóste miejsce w rocznym zestawieniu Heatseekers od Billboard Japan. Potem ludzie nagrali własną wersję, a ta stała się memem. IngaRose z "Celebrate Me" trafiła na pierwsze miejsce iTunes w pięciu krajach.

Platformy reagują różnie. Deezer wyklucza wykryte utwory z rekomendacji i daje słuchaczom filtry. Spotify wprowadził oznaczenia i do października usunął z rekomendacji ponad 50 milionów nagrań uznanych za spam lub niskiej jakości treści z AI. Apple Music polega na metadanych od wytwórni i dystrybutorów, a Bandcamp od stycznia zakazuje muzyki w dużej mierze generowanej.

Przegląd cieszy się hitami, a mało mówi o tym, kto traci, gdy przy takim zalewie trudniej się przebić. Deklaracje od dystrybutorów działają też tylko wobec uczciwych.

**Key takeaways:**
- Skala przesłanych nagrań wymusza automatyczne wykrywanie.
- Oznaczenia oparte na samodeklaracji są najsłabszym zabezpieczeniem.

**Why do I care:** Każdy produkt z treściami od użytkowników ma ten sam problem w mniejszej skali. Pole na pochodzenie treści, status moderacji i filtr w interfejsie lepiej zaprojektować od razu.

**Link:** [Reuters o filtrze muzyki AI w Deezer](https://www.reuters.com/business/media-telecom/deezer-launch-ai-music-filter-survey-finds-user-demand-transparency-2026-11-17/)

## Mikrodramy w dużej części robi już AI

**TLDR:** Według Owl & Co udział treści AI wśród nowości w 16 aplikacjach z mikrodramami poza Chinami wzrósł z 3 procent w pierwszym kwartale do 67 w trzecim.

**Summary:** Impulsem było lutowe wydanie Seedance 2.0 od ByteDance, po którym chińskie studia mocno przyspieszyły produkcję. W samych Chinach od stycznia do sierpnia udział wyniósł 91 procent. W trzecim kwartale 18 z 20 najchętniej oglądanych tytułów w płatnych aplikacjach było wygenerowanych.

Jest jednak haczyk. Produkcje z aktorami na ReelShort częściej utrzymywały popularność w czasie. Nowość i ogromna liczba tytułów mogą wygrywać ranking kwartału, a niekoniecznie przywiązywać widzów. Nie dowiadujemy się też, jakie są przychody i koszty pozyskania widza, a bez tego trudno mówić o zdrowym biznesie.

**Key takeaways:**
- Krótkie, seryjne formaty dobrze znoszą tanią i szybką produkcję.
- Popularność w rankingu nie mówi, jak długo widz zostaje.

**Why do I care:** To przede wszystkim temat biznesowy. Od strony technicznej pokazuje, że gdy tworzenie tanieje, ciężar przenosi się na katalog, rekomendacje i mierzenie retencji, a to są nasze systemy.

**Link:** [Raport Owl & Co o mikrodramach](https://docsend.com/view/dxf6mdqhk2r6kzjb)

## Netflix kupuje InterPositive

**TLDR:** Netflix przejął w marcu startup Bena Afflecka, według doniesień za 587 milionów dolarów. Szesnastoosobowy zespół buduje modele trenowane na materiale z konkretnej produkcji.

**Summary:** Zamiast generować film od zera, InterPositive pomaga w postprodukcji. Model uczy się na ujęciach nakręconych na planie i pozwala zmienić oświetlenie, przekadrować scenę albo podmienić tło. To podejście wydaje mi się rozsądniejsze niż obietnice pełnometrażowych filmów z promptu, bo ma wąskie zadanie i własne dane.

Otwarte pozostaje, co na to ekipy, których pracę te narzędzia skracają, i jakie prawa mają aktorzy do modelu uczonego na ich twarzach. O tym w przeglądzie nie ma ani słowa.

**Key takeaways:**
- Modele wyspecjalizowane na danych jednej produkcji to osobna kategoria produktu.
- Kwestie zgód i praw są równie ważne jak jakość obrazu.

**Why do I care:** Wzorzec "mały model na własnych danych, wpięty w istniejący proces" sprawdza się też poza filmem. W produkcie łatwiej obronić taką funkcję niż ogólny czat doklejony z boku.

**Link:** [Why InterPositive is joining Netflix](https://about.netflix.com/en/news/why-interpositive-is-joining-netflix)

## Nano Banana 3 nie wygrywa we wszystkim

**TLDR:** Grudniowy model Google lepiej edytuje pojedyncze obiekty i obsługuje przezroczyste tła oraz warstwy. W części zastosowań starszy Nano Banana Pro nadal wypada lepiej.

**Summary:** W porównaniu na identycznych promptach Nano Banana 3 dawał czytelniejsze infografiki, a roczny Pro prowadził przy niektórych fotorealistycznych portretach, zdjęciach produktów i japońskiej typografii. To test z bloga firmy trzeciej, więc traktuję go jako wskazówkę, nie pomiar.

W rankingu Artificial Analysis nowy model zajął piąte miejsce przy cenie za obraz około sześć razy niższej niż prowadzący GPT Image 2.6 Sunburst. Dla wielu zastosowań to lepsze pytanie niż "który jest najlepszy". Brakuje mi danych o powtarzalności, czyli ile prób trzeba, żeby dostać obraz nadający się do publikacji, bo to ona ustala prawdziwy koszt.

**Key takeaways:**
- Nowsza wersja nie musi być lepsza dla twojego typu grafik.
- Licz koszt przyjętego obrazu, a nie pojedynczego wywołania.

**Why do I care:** Warstwy i przezroczyste tła to rzeczy, które realnie skracają drogę od generatora do interfejsu. Jeśli masz pipeline z grafikami, trzymaj identyfikator modelu w konfiguracji i testuj na własnych przykładach przed zmianą.

**Link:** [Nano Banana 3 vs Pro vs 2](https://clipia.ai/en/blog/nano-banana-3-vs-pro-vs-2)
