---
title: "The Batch: Ergo od Amazona, ostrzeżenie NSA o kryptografii, Muse Charm i pamięć agentów"
excerpt: "Czatboty szkodzą nauce, Amazon otwiera wagi modelu Ergo, NSA każe przyspieszyć migrację na kryptografię postkwantową, Meta sprzedaje Muse Charm, a WikiTrace uczy agentów weryfikować własne wspomnienia."
publishedAt: "2026-12-11"
slug: "the-batch-ergo-nsa-kryptografia-muse-charm-wikitrace"
hashtags: "#thebatch #ai #llm #agents #security #open-source #generated #pl"
source_pattern: "The Batch"
---

## Czatboty są złe do nauki

**TLDR:** Andrew Ng przekonuje, że asystenci AI świetnie dają odpowiedzi, ale uczą gorzej niż brak asystenta. Powołuje się na badania, w których studenci po odebraniu czatbota wypadali słabiej od grupy kontrolnej.

**Summary:** Punktem wyjścia jest badanie z University of Pennsylvania. Uczniowie, którzy ćwiczyli matematykę z interfejsem GPT-4, rozwiązywali zadania treningowe o 48 procent lepiej. Na egzaminie bez dostępu do czatbota mieli jednak o 17 procent gorsze wyniki niż grupa kontrolna. Co ciekawe, sami nie zauważyli, że nauczyli się mniej. Ich ocena własnej wiedzy nie różniła się statystycznie od oceny osób, które z AI nie korzystały.

Ng dokłada kolejne przykłady. Studenci z University of Maryland, którzy korzystali z agenta kodującego, gorzej rozumieli własny kod. Anthropic pokazał, że programiści pracujący z AI tracili dwie oceny na quizie zrobionym tuż po zadaniu. W badaniu brazylijskich gimnazjalistów uczniowie, którym odebrano dostęp do AI, wypadli gorzej niż ci, którzy nigdy go nie mieli. Autor nazywa to cognitive offloading prowadzącym do cognitive atrophy, czyli oddawaniem myślenia maszynie, po którym myślenie słabnie.

Jego diagnoza jest taka, że problem tkwi w projekcie produktów. Czatboty zaprojektowano tak, żeby angażowały i wykonywały pracę za użytkownika, a nie uczyły. Dlatego dodawane na doczepkę tryby nauki nie działają, skoro nadal nagradza się podanie odpowiedzi. Ng zapowiada, że pracuje nad AI zaprojektowaną pod uczenie i opowie o tym w najbliższych miesiącach.

Brakuje tu trzech rzeczy. Wszystkie cytowane badania mierzą krótki horyzont, więc skala "katastrofalnej utraty wiedzy w całym społeczeństwie" to ekstrapolacja, nie wynik. Nie ma też porównania z kalkulatorem czy wyszukiwarką, które wywołały ten sam lament. Poza tym autor sam sprzedaje kursy i właśnie zapowiada własny produkt edukacyjny, co warto mieć z tyłu głowy.

**Key takeaways:**
- Studenci z czatbotem robili lepsze zadania, ale po jego odebraniu pisali egzamin o 17 procent gorzej.
- Użytkownicy nie wyczuwają własnej utraty wiedzy.
- Tryby nauki dodane do czatbotów nie zmieniają ich podstawowej motywacji, czyli dawania odpowiedzi.

**Why do I care:** Jako konsultant widzę to w zespołach co tydzień. Junior z agentem oddaje pull requesty szybciej, a potem nie umie wyjaśnić, dlaczego kod działa. Przy przeglądach kodu i onboardingu warto wprost wymagać, żeby ktoś potrafił opisać zmianę bez asystenta. Inaczej płacimy za tempo długiem, którego nie widać w metrykach.

**Link:** [The Batch, wydanie z 11 grudnia 2026](https://info.deeplearning.ai/amazons-open-model-a-cryptic-warning-metas-latest-ai-gadget-research-on-agentic-memory)

## Ergo od Amazona, otwarte wagi dla agentów kodujących

**TLDR:** Amazon opublikował wagi modelu Ergo, mieszanki ekspertów z 1,1 biliona parametrów, zbudowanej pod agentów kodujących. Wśród modeli z otwartymi wagami ustępuje w indeksie Artificial Analysis tylko Kimi K3.1 Pro, a zadania kończy szybciej.

**Summary:** Ergo ma 1,1 biliona parametrów, z czego 55 miliardów jest aktywnych na token. Przyjmuje do miliona tokenów kontekstu i ma stałe rozumowanie na pięciu poziomach. W indeksie Artificial Analysis dostał 38 punktów, przy 47 dla Kimi K3.1 Pro i 35 dla Tencent Hy4. Według tych testów Ergo wykonuje zadania indeksu w mniej więcej jednej piątej czasu Kimi i za mniej niż połowę kosztu na zadanie. Na FrontierCode-AA 2.0 wygrywa z Kimi, a na Terminal-Bench 4.1 przegrywa.

Amazon ujawnił mało o samym treningu. Wiadomo, że infrastrukturę zbudowano w 11 miesięcy, a pretrening działał mimo awarii sprzętu i dawał powtarzalne wyniki. Firma twierdzi, że 96 procent czasu treningu poszło na postęp, który został zachowany. Zespół trenował też serię małych modeli i na podstawie krzywej strat przewidział stratę docelową, a prognoza sprawdziła się przy modelach wytrenowanych na około stukrotnie większych obliczeniach. Szczegółów danych i architektury brak.

Licencja jest własna. Pozwala na użytek komercjalny, modyfikacje i redystrybucję. Osobnej umowy wymagają tylko firmy powyżej 20 milionów dolarów przychodu w ciągu 12 miesięcy, które same sprzedają dostęp do modelu. Licencja Meta dla Muse Spark Open wymaga oznaczenia "Built with Muse Spark Open", a Kimi też każe wyświetlać nazwę modelu w większych produktach. Najszybszy tryb Turbo działa tylko na sprzęcie Amazona, na Trainium3 z drugim układem opartym na SRAM, i według firmy daje 2200 tokenów na sekundę. Cennik Bedrock to 1 dolar za milion tokenów wejściowych i 3 dolary za wyjściowe.

Autorzy newslettera zwracają uwagę, że wagi są darmowe, a za najszybszą wersję i tak się płaci Amazonowi. Dodają też, że Andrew Ng zasiada w zarządzie Amazona. Wszystkie liczby wydajności pochodzą z jednego niezależnego źródła i od producenta, więc warto je sprawdzić na własnych zadaniach.

**Key takeaways:**
- Ergo ma 1,1 biliona parametrów i otwarte wagi, a w indeksie Artificial Analysis jest drugi wśród takich modeli.
- Licencja ogranicza głównie dostawców hostowanych usług z przychodem powyżej 20 milionów dolarów.
- Najszybszy tryb wymaga sprzętu Amazona.

**Why do I care:** To historia głównie dla zespołów platformowych i architektów. Model o takiej skali nie wyląduje na laptopie frontendowca, ale 4-bitowa wersja ma 626 GB, więc firma z własnym klastrem może mieć agenta kodującego bez wysyłania repozytorium na zewnątrz. Zanim się ucieszycie, przeczytajcie licencję i zmierzcie model na własnym kodzie, bo benchmark nie zna waszego monorepo.

**Link:** [The Batch, wydanie z 11 grudnia 2026](https://info.deeplearning.ai/amazons-open-model-a-cryptic-warning-metas-latest-ai-gadget-research-on-agentic-memory)

## NSA ostrzega przed słabościami kryptografii

**TLDR:** NSA wezwała operatorów systemów wrażliwych do przyspieszenia migracji na kryptografię postkwantową. OpenAI i Anthropic przyznały, że same odkryły ryzyko podczas testów niewydanych modeli i zgłosiły je agencji.

**Summary:** Na początku grudnia NSA poprosiła operatorów systemów wojskowych i niejawnych, w tym agencje i kontraktorów, o szybkie przejście na kryptografię postkwantową. OpenAI i Anthropic w wspólnym oświadczeniu podały, że zidentyfikowane słabości tkwią w matematyce, na której stoi kryptografia. Istniały od zawsze, tylko nikt ich nie znalazł. Obie firmy mają przenieść własne systemy w pierwszej połowie 2027 roku, a nie za kilka lat.

Według New York Timesa NSA kazała obu firmom wstrzymać badania AI nad kryptografią, a nad tym tematem pracuje tylko mały zespół w bezpośrednim kontakcie z agencją. Obawy dotyczą przede wszystkim kryptografii krzywych eliptycznych. Źródła gazety twierdzą, że problem nie jest teoretyczny i nie wymaga komputera kwantowego. Do tego dochodzą wcześniejsze wyniki matematyczne uzyskane z pomocą AI, w tym dowód hipotezy Riemanna.

Wokół sprawy narosło sporo zamieszania. Cloudflare przyspiesza migrację na szyfrowanie postkwantowe i chce skończyć do końca przyszłego roku zamiast w 2029. Szef firmy Matthew Prince napisał, że to duża sprawa i że nie można jeszcze podać wszystkich szczegółów. Kursy bitcoina i innych kryptowalut spadły na fali spekulacji. Publikacja Anthropic z 30 listopada o teoretycznych słabościach kryptografii kratowej okazała się niezwiązana z alarmem NSA, bo zależy od maszyn kwantowych znacznie potężniejszych niż obecne.

Newsletter porównuje to do problemu roku 2000. Trzeba przyznać, że porównanie jest wygodne, ale nikt publicznie nie pokazał szczegółów ataku, więc oceniamy ostrzeżenie opisem z drugiej ręki. NSA wprost objęła wezwaniem tylko systemy wojskowe, a resztę zostawiła ocenie własnego ryzyka.

**Key takeaways:**
- NSA wezwała do przyspieszenia migracji na kryptografię postkwantową, ale tylko systemy wojskowe i niejawne.
- OpenAI i Anthropic zapowiadają własną migrację w pierwszej połowie 2027 roku.
- Największe obawy dotyczą krzywych eliptycznych, a atak według źródeł nie wymaga komputera kwantowego.

**Why do I care:** Dla frontendowca i architekta to brzmi odległe, dopóki nie przypomnimy sobie, ile mamy ECDSA i ECDH w JWT, WebAuthn i TLS. Dobry moment, żeby zrobić inwentarz, gdzie w naszych systemach siedzą krzywe eliptyczne i czy dostawcy mają plan migracji. Cloudflare i przeglądarki zrobią sporo za nas, ale własne podpisy i klucze trzeba znać.

**Link:** [The Batch, wydanie z 11 grudnia 2026](https://info.deeplearning.ai/amazons-open-model-a-cryptic-warning-metas-latest-ai-gadget-research-on-agentic-memory)

## Muse Charm, agent Mety z twarzą

**TLDR:** Meta wprowadziła do sprzedaży w USA urządzenie Muse Charm za 299 dolarów, wielkości tarczy smartwatcha. Ma ekran z animowaną postacią i daje dostęp do agenta Muse bez telefonu.

**Summary:** Muse Charm ma kwadratową obudowę z zaokrąglonymi rogami, ekran OLED dotykowy i postać w stylu Tamagotchi, którą wybiera się z oferty Mety albo tworzy z opisu. Urządzenie ma dwie kamery, czytnik linii papilarnych, sterowanie głosem, 5G, Wi-Fi i Bluetooth, 24 godziny pracy na baterii i rok darmowej łączności Verizon. Po skonfigurowaniu z telefonem może działać samodzielnie w ciągu dnia. Agent zajmuje się pocztą i zakupami oraz rozbija długoterminowe cele na zadania, a użytkownik wybiera aplikacje i zakres dostępu.

Za urządzeniem stoi agent Muse z września, działający na modelu Muse Spark 1.3 w dedykowanej maszynie wirtualnej Muse Secure VM. Później ma dojść Muse Confidential VM z szyfrowaniem całej maszyny kluczem trzymanym tylko przez użytkownika. Muse miał 5,2 miliona dziennych użytkowników pod koniec listopada i jest najwyżej w kategorii produktywności w App Store.

Newsletter przypomina, że podobne próby zawiodły. Humane AI Pin zniknął ze sprzedaży, a Rabbit R1 został niszową ciekawostką. Alexa w Echo działała, ale to inna klasa urządzenia. OpenAI ma wypuścić domowego towarzysza AI w 2027 roku. Redakcja zakłada, że Meta, która zrobiła z Ray-Banów sensowny produkt, może tu odnieść sukces.

To optymistyczna teza bez dowodu. Sprzedaż trwa od kilku dni, a prawdziwe pytanie brzmi, czy ktoś będzie chciał agenta z dostępem do poczty i płatności na kluczach, skoro telefon robi to samo. Meta ma za to największy kanał dystrybucji i dużo danych o użytkownikach, co nie jest zaletą w rozmowie o zaufaniu.

**Key takeaways:**
- Muse Charm kosztuje 299 dolarów i działa 24 godziny na baterii.
- Agent Muse ma 5,2 miliona dziennych użytkowników, a zaszyfrowana maszyna wirtualna dopiero ma się pojawić.
- Poprzednie dedykowane urządzenia AI, Humane AI Pin i Rabbit R1, nie przyjęły się.

**Why do I care:** To wiadomość głównie produktowa i biznesowa. Dla twórców interfejsów ciekawe jest co innego, bo agent z twarzą i bez klawiatury zmienia założenia o tym, czym jest ekran aplikacji. Jeśli klienci zaczną zlecać zakupy i rezerwacje agentowi, nasze strony będą obsługiwać nie człowieka, tylko jego pełnomocnika, i trzeba pomyśleć o dostępności dla agentów tak, jak myślimy o dostępności dla ludzi.

**Link:** [The Batch, wydanie z 11 grudnia 2026](https://info.deeplearning.ai/amazons-open-model-a-cryptic-warning-metas-latest-ai-gadget-research-on-agentic-memory)

## WikiTrace, czyli agent sprawdza własne wspomnienia

**TLDR:** Badacze z KAIST i DeepAuto.ai zbudowali system pamięci dla agentów, który przed użyciem wspomnienia sprawdza, czy nie jest sprzeczne albo niepełne. Jeśli budzi wątpliwości, wraca do zapisu decyzji i śladu, który je wytworzył.

**Summary:** Pamięć zwykle pomaga agentom, ale potrafi też zaszkodzić. Wspomnienia mogą być ze sobą sprzeczne, błędne albo źle zinterpretowane w nowym kontekście. WikiTrace to otwarty backend pamięci na licencji Apache 2.0, dodany do harnessu kodującego Pi z modelem DeepSeek-V4-Flash. Po każdym zadaniu agent zapisuje do czterech wpisów. Jeden to podsumowanie kluczowych decyzji i powodów sukcesu lub porażki, a pozostałe to maksymalnie trzy wskazówki z opisem procedury i warunków jej użycia.

Przy nowym zadaniu agent najpierw wybiera istotne wskazówki. Potem sprawdza trzy rzeczy, czyli czy któraś nie przeczy innej, czy nie pochodzi z nieudanego przebiegu i czy ma dość szczegółów, żeby dało się według niej działać. Jeśli test przejdą, agent z nich korzysta. Jeśli nie, czyta podsumowanie decyzji i ślad za wskazówką, a następnie interpretuje ją na nowo albo ją odrzuca.

Testowano to na zadaniach domowych, naukowych, w crafcie Minecrafta i w używaniu narzędzi, porównując z Agent Workflow Memory, ReasoningBank i ExpeL. WikiTrace wygrał ze wszystkimi. Na PlanCraft osiągnął 81,3 procent sukcesów wobec 73 procent dla samych wskazówek. Średni zysk wyniósł 65 procent wobec 58, a regresja 5 procent wobec 7. Zysk to odsetek zadań wcześniej nieudanych, które teraz się udały, a regresja to odsetek wcześniej udanych, które teraz się nie udały.

Wniosek metodologiczny jest cenniejszy niż sam system. Liczenie zysków i regresji osobno pokazuje porażki, które średnia ukrywa. Ograniczenie jest takie, że testy robiono na jednym modelu i jednym harnessie, więc nie wiadomo, czy wynik przeniesie się na dłuższe, mniej uporządkowane zadania.

**Key takeaways:**
- Pamięć agenta może pogorszyć wyniki, jeśli wspomnienia są błędne lub źle dobrane.
- WikiTrace weryfikuje wskazówki i w razie wątpliwości wraca do śladu decyzji.
- Warto mierzyć zysk i regresję osobno, bo średnia ukrywa porażki.

**Why do I care:** Jeśli budujecie agentów z pamięcią, a coraz więcej zespołów to robi, to ten artykuł mówi, żeby traktować wspomnienia jak niezaufane dane wejściowe. Prosty test z dwóch liczb, ile razy pamięć pomogła i ile razy zaszkodziła, możecie dodać do własnej ewaluacji już teraz. Kod jest otwarty i da się go przejrzeć w godzinę.

**Link:** [The Batch, wydanie z 11 grudnia 2026](https://info.deeplearning.ai/amazons-open-model-a-cryptic-warning-metas-latest-ai-gadget-research-on-agentic-memory)
