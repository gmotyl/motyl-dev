---
title: "Nowości AI dla deweloperów, koszt agentowego kodowania i agent w przeglądarce"
excerpt: "Przegląd tygodnia z AI od OpenAI, Google i Anthropic, refleksja o utracie praktyki przy agentowym kodowaniu, zasady dawania agentowi dostępu do przeglądarki oraz biblioteka PreciseKit."
publishedAt: "2026-12-17"
slug: "nowosci-ai-koszt-agentowego-kodowania-agent-w-przegladarce"
hashtags: "#dailydev #ai #agents #typescript #open-source #security #generated #pl"
source_pattern: "daily.dev"
---

## AI News for Devs #37: Skydive, nowy agent Gemini i głos w Claude Code

**TLDR:** Vladislav Guzey zbiera sześć nowości AI z jednego tygodnia. Najciekawsze to Skydive w aplikacji ChatGPT na Maca, agent Gemini pracujący na poczcie i kalendarzu oraz głosowe rozmowy w Claude Code.

**Summary:** OpenAI wprowadziło Skydive w aplikacji desktopowej ChatGPT na Maca. Zamiast opierać się na serii zrzutów ekranu, narzędzie korzysta z podglądu ekranu na żywo, więc steruje komputerem szybciej. Autor ostrzega, że nasłuchiwanie w tle może się wliczać do limitu użycia, nawet gdy nikt nic nie mówi. Warto to sprawdzić przed aktualizacją.

Google dodało do Gemini zakładkę Agent, która potrafi oznaczać pilne maile, wyłapywać konflikty w kalendarzu i zlecać w tle drobne sprawy w sieci. Na razie działa w USA, Kanadzie, Australii i Korei Południowej. Autor radzi zacząć od czegoś łatwego do sprawdzenia, na przykład konfliktu w kalendarzu albo szkicu odpowiedzi. Do tego Google pokazało dwa modele głosowe, Gemini Live 1 i Gemini Live Duplex 1. Drugi potrafi jednocześnie widzieć, słuchać i mówić, a deweloperzy mogą go wypróbować w AI Studio przez Live Interactions API. Pojawił się też Gemini Decision 2, który nie pisze odpowiedzi, tylko ocenia punktowo podane opcje dla klipu lub dokumentu.

Anthropic uruchomiło płatną betę rozmów głosowych w Claude Code na webie i desktopie. Działa zarówno w sesjach w chmurze, jak i lokalnych, więc można omówić zmianę na głos, a potem poczekać na raport. OpenAI wypuszcza też dla użytkowników Plus adres mailowy, na który przekazuje się wątki i załączniki, żeby dostać odpowiedź bez podłączania skrzynki.

To zwykły tygodniowy przegląd. Brakuje w nim jakiejkolwiek oceny jakości tych narzędzi. Autor opisuje, co się pojawiło i od czego zacząć, ale nie pokazuje, ile z tego działa w prawdziwej pracy.

**Key takeaways:**
- Skydive używa podglądu ekranu na żywo, a nasłuchiwanie w tle może zużywać limit.
- Agent Gemini działa na poczcie i kalendarzu, na razie w czterech krajach.
- Claude Code ma płatną betę rozmów głosowych w sesjach lokalnych i w chmurze.
- Gemini Decision 2 punktuje odpowiedzi zamiast je generować.

**Why do I care:** Dla frontendowca największy sens ma wątek głosu. Live Interactions API i modele duplex to podstawa interfejsów, w których użytkownik mówi i przerywa. To nowy rodzaj stanu w UI, z którym trzeba się zmierzyć w architekturze. Reszta to raczej ciekawostki produktowe, a głos w Claude Code wygląda mi na gadżet, dopóki nie zobaczę, że nie psuje kontekstu sesji.

**Link:** [AI News for Devs #37: Skydive, the New Gemini Agent, and What's Next for Voice AI](https://daily.dev/posts/hEPnSJe4l)

## Agentic coding kosztuje coś jeszcze oprócz tokenów

**TLDR:** M. Fakhar Sultan twierdzi, że prawdziwym kosztem agentowego kodowania jest utrata praktyki w myśleniu i rozwiązywaniu problemów. Tokeny i subskrypcje mogą stanieć, ale umiejętności, których nie ćwiczymy, nie wrócą same.

**Summary:** Autor zaczyna od obserwacji, że o koszcie kodowania z AI mówimy głównie w tokenach, subskrypcjach i mocy obliczeniowej. Jego zdaniem to nie jest największy koszt, bo ceny prawdopodobnie spadną wraz z rozwojem modeli i konkurencji. Droższa jest utrata zdolności samodzielnego myślenia, rozumienia i budowania.

Kiedy agent robi prawie wszystko, przestajemy sami przechodzić przez trudne problemy. Rozumiemy mniej kodu, który wypuszczamy, mniej debugujemy i rzadziej podejmujemy decyzje architektoniczne. Z czasem coraz trudniej ruszyć bez agenta. Autor podkreśla, że programowanie to nie tylko dostarczanie działającego oprogramowania, ale też zmaganie się z problemem, popełnianie błędów i uczenie się kompromisów. Przy zbyt dużym delegowaniu można dowozić szybciej, a uczyć się wolniej.

Sultan zaznacza, że nie jest przeciwnikiem agentów i uważa je za nieodłączną część przyszłego rozwoju oprogramowania. Rozróżnia jednak używanie AI do przyspieszania myślenia od używania go w zastępstwie myślenia. Kończy pytaniem, czy stajemy się lepszymi inżynierami, czy tylko lepszymi menedżerami agentów. Pod wpisem komentator zauważa, że im wyższy plan subskrypcji, tym trudniej z niego nie korzystać, bo człowiek chce wykorzystać to, za co płaci.

Argument jest słuszny, ale słabo uzasadniony. To teza poparta intuicją, bez żadnych danych o tym, czy umiejętności faktycznie spadają. Autor pomija też, że część praktyki przenosi się na przeglądanie kodu i definiowanie granic dla agenta, a to też są umiejętności.

**Key takeaways:**
- Koszt w tokenach może spaść, koszt utraconej praktyki nie.
- Zbyt duże delegowanie oznacza rozumienie mniejszej części wypuszczanego kodu.
- Warto odróżniać przyspieszanie myślenia od zastępowania go.
- Droższy plan subskrypcji zachęca do nadużywania agenta.

**Why do I care:** Jako konsultant widzę to w zespołach. Juniorzy, którzy nigdy nie debugowali sami, nie potrafią ocenić diffu od agenta. To problem dla liderów, bo review staje się jedyną barierą jakości. Pomaga proste ustalenie, że decyzje architektoniczne i pierwsza diagnoza błędu zostają po stronie człowieka. Sam wpis jest jednak bardziej felietonem niż analizą.

**Link:** [Agentic Coding costs you something else. Not just tokens.](https://daily.dev/posts/45y5KAp1E)

## Agent AI w przeglądarce, ale nie z dostępem do wszystkiego

**TLDR:** Ambuj Sharma postawił Nod, darmowego agenta AI od n8n, na Macu i Windowsie. Łatwa była konfiguracja, trudniejsze okazało się pytanie, ile dostępu mu oddać.

**Summary:** Nod to otwartoźródłowy agent od n8n, który działa na lokalnej maszynie. Otwiera strony, loguje się i wypełnia formularze w przeglądarce użytkownika. Autor przygotował wideo z konfiguracją, po hindusku, na obu systemach i uznaje, że sama instalacja nie sprawiła kłopotu.

Większą część wpisu zajmuje kwestia dostępu. Sharma radzi użyć osobnego profilu przeglądarki zamiast głównego, w którym są zapisane wszystkie hasła. Agent nie powinien dotykać bankowości, płatności ani głównej skrzynki mailowej. Pierwsze kilka uruchomień warto obserwować na żywo, a zaczynać od nudnych zadań, jak wypełnianie formularzy czy wpisywanie danych.

Lista jest rozsądna, ale to minimum. Autor nie mówi nic o tym, co się dzieje przy wstrzyknięciu poleceń przez stronę, którą agent odwiedza. Osobny profil nie chroni przed tym, że agent zostanie nakłoniony do wysłania danych z formularza w niewłaściwe miejsce. Brakuje też wzmianki o logowaniu akcji agenta.

**Key takeaways:**
- Nod to darmowy, otwartoźródłowy agent od n8n działający lokalnie.
- Agent powinien pracować w osobnym profilu przeglądarki.
- Bankowość, płatności i główna poczta powinny pozostać poza jego zasięgiem.
- Pierwsze uruchomienia warto obserwować i zaczynać od prostych zadań.

**Why do I care:** Dla architekta to przykład zasady najmniejszych uprawnień zastosowanej do agentów. Zanim zespół pozwoli komuś uruchomić takie narzędzie na laptopie z dostępem do repozytoriów i paneli produkcyjnych, powinien mieć jasną politykę dla profili i sekretów. Wpis jest dobrym punktem startowym, ale nie zastępuje modelowania zagrożeń, zwłaszcza prompt injection.

**Link:** [Gave an AI agent access to my browser. Not everything though.](https://daily.dev/posts/rMS1gleoQ)

## PreciseKit 0.8.4, biblioteka TypeScript bez zależności

**TLDR:** PreciseKit to otwartoźródłowa biblioteka narzędziowa dla TypeScript z 254 eksportami i zerem zależności w runtime. Wersja 0.8.4 dodaje ustrukturyzowane argumenty błędów i dziewięć testów własności.

**Summary:** Autor, Phan Hoàng Quốc Tú, opisuje bibliotekę podzieloną na 12 modułowych punktów wejścia. Obejmuje dokładną arytmetykę dziesiętną i na BigInt, podział kwot pieniężnych i podatki, formatowanie zależne od ustawień regionalnych, konwersje stref czasowych z uwzględnieniem czasu letniego oraz pomocniki do współbieżności asynchronicznej.

Nowa wersja dodaje funkcję getErrorArgument do pobierania strukturalnych argumentów błędów. Dochodzi też dziewięć testów własności z ustalonym ziarnem, sprawdzających poprawność arytmetyki, zachowanie sumy przy podziale pieniędzy i konwersje w obie strony. Biblioteka wspiera tree-shaking, jest dostępna w ESM i CommonJS, działa na Node.js 18 lub nowszym, Bun i nowoczesnych przeglądarkach, na licencji MIT.

Warto pamiętać, że to wpis autora o własnym projekcie, zakończony prośbą o opinie i gwiazdki na GitHubie. Wersja 0.8.x oznacza, że API może się jeszcze zmieniać, a liczba eksportów sama nic nie mówi o jakości.

**Key takeaways:**
- 254 eksporty w 12 punktach wejścia, bez zależności w runtime.
- Obejmuje arytmetykę dziesiętną, pieniądze, formatowanie i strefy czasowe.
- Wersja 0.8.4 dodaje getErrorArgument i dziewięć testów własności.
- Licencja MIT, ESM i CommonJS, Node.js 18 lub nowszy.

**Why do I care:** Obliczenia na pieniądzach i strefach czasowych to klasyczne źródło błędów w frontendzie i bibliotekę z testami zachowania sumy warto obejrzeć. Przed wdrożeniem w produkcji sprawdziłbym jednak stabilność API, bo to wersja przed 1.0 prowadzona przez jedną osobę.

**Link:** [I built a zero-dependency TypeScript utility library with 254 exports, PreciseKit v0.8.4](https://daily.dev/posts/onDTRoJUE)
