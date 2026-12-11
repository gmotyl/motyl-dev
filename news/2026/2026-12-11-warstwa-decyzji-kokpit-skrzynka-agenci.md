---
title: "Warstwa decyzji: skrzynka, do której wszystko wpada, a wychodzą z niej tylko decyzje"
excerpt: "Paweł Jóźwiak pokazuje kokpit, w którym agenci zbierają maile, Slacka i notatki ze spotkań, a jemu zostawiają gotowe do zatwierdzenia karty decyzji."
publishedAt: "2026-12-10"
slug: "warstwa-decyzji-kokpit-skrzynka-agenci"
hashtags: "#joozio #ai #agents #workflow #productivity #architecture #claude #generated #pl"
source_pattern: "PawelJozefiak"
---

## Kokpit z warstwą decyzji: agenci przygotowują karty, człowiek mówi tak albo nie

**TLDR:** Autor od miesięcy pisze o warstwie decyzji, a teraz pokazuje działający kokpit. Agenci zbierają wiadomości z maila, komunikatorów i spotkań, a on dostaje karty z opcjami i gotową odpowiedzią do zatwierdzenia. Nic nie wychodzi w jego imieniu bez jego zgody na konkretny tekst.

**Summary:** Punkt wyjścia jest prosty. Wszyscy produkują dziś więcej szkiców, propozycji i zmian, bo mają agentów. Ktoś musi to jeszcze przejrzeć i powiedzieć "ta wersja". Autor dzieli ludzi na dających opinie i podejmujących decyzje. Agenci i koledzy z zespołu dają opinie, szybciej niż kiedyś. Wartość przesuwa się na tego, kto wybiera. Pierwszą aplikacją, z której to wyrosło, był Draftland, narzędzie do przeglądania cudzych materiałów, gdzie pięć osób i jedna AI wyrażają opinie, a on wybiera, co wchodzi.

Kokpit to lokalna strona w przeglądarce. Na górze są kierunki pracy ze statusem, na przykład spóźniony, dryfujący, zablokowany albo na torze. Dalej leży lista rzeczy, które sam wybrał do pracy, oraz sekcja "Twój ruch", gdzie agent ustawia trzy pierwsze pozycje według tego, kto czeka najdłużej. Pojedyncza karta zaczyna się od akapitu o tym, czego wymaga ode mnie ta sprawa, razem z rekomendacją i uzasadnieniem. Potem jest historia w trzech liniach z podpisanymi źródłami i dwie lub trzy opcje, każda z opisem, co dokładnie się stanie po jej wybraniu. Na końcu widać pełną treść wiadomości, która wyjdzie, z adresatem i kanałem. Przyciski to zatwierdź i wyślij, coś innego, zrób to za mnie, nie dzisiaj i nie moje. Autor zaznacza, że to czwarta lub piąta wersja pomysłu. Pierwsza była mapą cieplną z zadaniami i okazała się złym konceptem, którego żaden projekt graficzny by nie uratował.

Architektura ma sześć warstw. Źródła to narzędzia, w których już się pracuje, i kokpit żadnego z nich nie zastępuje. Warstwa łapania to zwykły skrypt bez AI, który co dwie minuty w godzinach pracy przegląda źródła i zapisuje każdy nowy element do księgi, zanim zajmie się nim jakikolwiek model. Dzięki temu element może się spóźnić, ale nie zniknie po cichu. Potem mały, szybki model robi pierwszy odczyt, czyli czy to pytanie do mnie, jak pilne i o co chodzi w jednym zdaniu. Warstwa pamięci trzyma projekty, zadania, kierunki, ludzi i bibliotekę materiałów, bo pojedyncza wiadomość ma sens dopiero w kontekście projektu. Agenci sortujący otwierają każdy element w źródle, wiążą go z zadaniem i przygotowują kartę, a główny agent sprawdza każdą kartę jeszcze raz. Skrypty pilnują prawdziwości faktów, więc jeśli ktoś już odpowiedział albo termin minął, karta znika. Całość ląduje na jednej stronie.

Najciekawsza jest droga powrotna. Po kliknięciu strona zapisuje odcisk dokładnie tego tekstu, który autor widział. Agent, zanim cokolwiek wyśle, musi poprosić o token zgody. Token powstaje tylko wtedy, gdy zatwierdzono ten sam tekst, a zgoda jest świeża. Obejmuje jedno polecenie, jednego adresata i trzysta sekund. Przed każdym poleceniem agenta stoi strażnik, który odrzuca wszystko, co wysyła, publikuje albo edytuje coś na zewnątrz, jeśli nie ma pasującego tokenu. Zmiana jednego słowa wymaga nowej zgody. Reguły pilnuje więc maszyna, a nie prompt. Autor zauważył też, że w pierwszych tygodniach prawie połowa jego odpowiedzi to były jego własne słowa, a nie przygotowane opcje, więc ta ścieżka musi być zawsze o jedno kliknięcie.

Dodatkowa korzyść pojawiła się niespodziewanie. Kiedy Basecamp, Jira, mail, czat i spotkania trafiają pod jeden dach i są sprowadzone do decyzji, widać wzorce. Który kierunek ciągle się zatrzymuje, na kogo zawsze czekam, jakie pytania wracają do mnie. W dziesięciu aplikacjach tego nie było widać. Pod spodem działają trzy modele Claude, od małego do dużego, które można wymienić. Całość stoi na agentowym IDE, używanym jako backend. Na końcu jest wskazówka, jak zbudować własną pierwszą wersję. Wybierz dwa lub trzy źródła, w których ludzie na ciebie czekają, zapisuj wszystko do prostej księgi, trzymaj po jednym pliku markdown na projekt i każ agentowi pisać karty w stałym formacie. Przed pokazaniem karty agent otwiera źródło jeszcze raz, a przez pierwsze tygodnie niczego nie wysyła, tylko szkicuje.

**Key takeaways:**
- Księga zapisująca każdy element przed oceną przez model gwarantuje, że wiadomość może się spóźnić, ale nie zginie.
- Zgoda na wysyłkę jest związana z odciskiem dokładnego tekstu, jednym poleceniem, jednym adresatem i oknem 300 sekund, a pilnuje jej skrypt, nie prompt.
- Prawie połowa odpowiedzi autora to jego własne słowa, więc ścieżka "napiszę po swojemu" musi być zawsze pod ręką.
- Zebranie wszystkiego w jednym miejscu ujawnia wzorce, które w rozproszonych narzędziach są niewidoczne.

**Why do I care:** Jako architekt widzę tu dobrze przemyślany wzorzec bezpieczeństwa, który przydałby się w każdym produkcie z agentami, czyli wymuszanie zgody na poziomie kodu, a nie instrukcji w prompcie. Z drugiej strony autor omija kilka pytań. Kokpit obsługuje jedną osobę, a nikt nie mówi, co się dzieje, gdy ten sam wątek dotyczy trzech kokpitów w zespole. Nie ma też liczb o tym, ile czasu to faktycznie oszczędza i jak często agent myli się w rekomendacji. Fragment o tym, że rozumiesz to, jeśli jesteś w górnym 1 procencie ludzi, to zwykła autopromocja. Warto wziąć stąd księgę, pamięć projektową i tokeny zgody, a resztę potraktować jako dobrą demonstrację jednego człowieka.

**Link:** [The New Inbox: Everything Comes In, Decisions Come Out](https://thoughts.jock.pl/p/decision-layer-cockpit-inbox-2026)
