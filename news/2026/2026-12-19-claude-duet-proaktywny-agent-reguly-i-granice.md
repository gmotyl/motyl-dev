---
title: "Claude Duet, czyli proaktywny agent, któremu trzeba dać pracę i granice"
excerpt: "TechTiff pokazuje, jak skonfigurować Claude Duet: reguły, uprawnienia do aplikacji i ochrona przed prompt injection."
publishedAt: "2026-12-18"
slug: "claude-duet-proaktywny-agent-reguly-i-granice"
hashtags: "#techtiff #ai #agents #security #productivity #prompt-engineering #generated #pl"
source_pattern: "TechTiff"
---

## Give Claude Duet a Job

**TLDR:** Claude Duet to proaktywny agent, który ma własny komputer, sam sprawdza podłączone aplikacje i pisze do ciebie, gdy potrzebuje decyzji. Autorka pokazuje, jak nauczyć go swoich reguł, ograniczyć jego dostęp i zlecić mu prawdziwą pracę, na przykład codzienne szkice odpowiedzi na maile.

**Summary:** Autorka zaczyna od rozróżnienia trzech rzeczy. Zwykły czat to pytanie i odpowiedź, a co dalej, decydujesz sam. Agent dostaje cel, przechodzi kolejne kroki z narzędziami, które mu dałeś, i wraca z gotową robotą. Agent proaktywny idzie jeszcze dalej: sam zagląda do podłączonych aplikacji, znajduje pracę do zrobienia i zaczyna ją, zanim cokolwiek zlecisz. Duet jest właśnie takim agentem. Ma własny komputer, pamięta twoją pracę, a gdy potrzebuje odpowiedzi, wysyła wiadomość. Pamięć, umiejętności i połączone aplikacje z Claude działają w nim od razu. Jest dostępny na iPhone'a, Androida, Maca i w przeglądarce.

Aplikacja dzieli się na cztery miejsca. Czat to główna rozmowa. Kanały służą do tematów, do których wracasz ciągle, żeby plany podróży nie mieszały się z projektami zawodowymi. Zadania pokazują pracę w toku, rzeczy czekające na twoją decyzję i skończone zlecenia do przejrzenia. W sekcji Make lądują gotowe dokumenty i narzędzia zbudowane z Claude.

Najważniejszy jest onboarding. Autorka radzi zacząć od pytania, co Duet już o tobie wie, a potem poprawić błędy i wytłumaczyć dlaczego, żeby model rozumiał powód, a nie tylko korektę. Reguły wysyła się w czacie, Claude powtarza je i prosi o potwierdzenie, a od tej pory obowiązują w każdej rozmowie. Znajdziesz je w ustawieniach. Kontrole bezpieczeństwa zawsze mają pierwszeństwo przed regułami. Przykłady są praktyczne: zostawiaj trzydzieści minut między spotkaniami, przy terminie linkuj mail, z którego pochodzi, i oznaczaj go jako proponowany, jeśli się na niego nie zgodziłem, pytaj przed umówieniem czegokolwiek za wcześnie. Dla modelu wolny slot w kalendarzu oznacza, że jesteś dostępny, więc reguły mówią mu, który wolny czas jest naprawdę wolny. Ton pisania też trzeba wyuczyć na przykładach, na przykład z wysłanych już maili.

Druga część dotyczy ryzyka. Agent, który czyta pocztę i surfuje po sieci bez ciebie, jest podatny na prompt injection, czyli ukryte w mailu lub na stronie polecenia dla modelu. Duet traktuje maile i strony jako same informacje, a gdy strona próbuje dawać mu rozkazy, zatrzymuje się i mówi ci o tym. Autorka i tak radzi dodać regułę, że słucha tylko ciebie. Dalej: podłączaj tylko aplikacje potrzebne do zadania, osobno ustaw czytanie i wysyłanie poczty, każ pytać przed wysłaniem i usunięciem. Dobry pomysł to osobne konto mailowe dla agenta, na które przekazujesz tylko wiadomości do obsłużenia. Hasła wpisuj w formularzu logowania wewnątrz aplikacji, bo tam model ich nie widzi. Hasło wpisane w rozmowie to zwykły tekst, tak samo numery kart i dokumentów. Jeśli coś prywatnego trafi do czatu, możesz kazać Claude to zapomnieć. Przed wysłaniem wiadomości lub wydaniem pieniędzy Duet pokazuje akcję i odbiorców, więc sprawdź adresatów, zanim klikniesz zatwierdzenie.

Czego tu brakuje? Autorka traktuje regułę "słuchaj tylko mnie" jak zabezpieczenie, ale to prośba do modelu, a nie mechanizm. Nie ma ani słowa o tym, jak często agent się myli, ani o tym, że zatwierdzanie dziesiątego szkicu z rzędu zamienia się w odruchowe klikanie. To jest realny problem tego wzorca. Brakuje też informacji o kosztach, limitach i o tym, co się dzieje z danymi na tym "własnym komputerze".

**Key takeaways:**
- Proaktywny agent sam szuka pracy w podłączonych aplikacjach i pisze, gdy potrzebuje decyzji.
- Reguły wysłane raz w czacie obowiązują we wszystkich rozmowach, a kontrole bezpieczeństwa mają pierwszeństwo.
- Prompt injection to główne ryzyko, więc ogranicz dostęp i oddziel czytanie od wysyłania poczty.
- Osobne konto mailowe dla agenta trzyma go z dala od twojej głównej skrzynki.
- Hasła i numery kart wpisuj tylko w formularzu logowania aplikacji, nie w czacie.

**Why do I care:** Dla architekta to przede wszystkim lekcja o modelu uprawnień agentów, bo za rok podobne rzeczy będziemy podpinać do firmowych repozytoriów i systemów ticketowych. Zasada najmniejszych uprawnień, rozdzielenie odczytu od zapisu i człowiek zatwierdzający akcje to nudne, sprawdzone wzorce i dobrze, że ktoś je przypomina. Jednocześnie nie wierzyłbym, że reguła napisana językiem naturalnym zatrzyma prompt injection. Prawdziwa granica musi siedzieć w uprawnieniach i kodzie, nie w prośbie do modelu. To tekst głównie dla użytkowników końcowych, ale developerzy powinni go czytać jako ściągawkę, jak nie projektować własnego agenta.

**Link:** [Give Claude Duet a Job](https://techtiff.substack.com/p/claude-duet)
