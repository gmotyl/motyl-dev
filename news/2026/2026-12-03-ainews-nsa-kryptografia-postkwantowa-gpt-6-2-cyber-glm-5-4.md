---
title: "AINews: NSA i laboratoria frontowe każą przechodzić na kryptografię postkwantową już teraz, GPT-6.2 Cyber i GLM-5.4"
excerpt: "NSA ostrzega przed odkryciami laboratoriów AI w kryptografii, OpenAI wchodzi w cyberbezpieczeństwo przez AWS, a nowe modele otwarte walczą o uwagę."
publishedAt: "2026-12-03"
slug: "ainews-nsa-kryptografia-postkwantowa-gpt-6-2-cyber-glm-5-4"
hashtags: "#latentspace #ainews #ai #security #llm #aws #generated #pl"
source_pattern: "Latent Space"
---

## NSA i laboratoria frontowe: przechodźcie na kryptografię postkwantową natychmiast

**TLDR:** NSA kazała właścicielom systemów bezpieczeństwa narodowego USA przyspieszyć przejście na kryptografię postkwantową. Powodem są odkrycia, które laboratoria AI zgłosiły prywatnie. Wspólne stanowisko dodaje, że nie ma bezpośredniego i szerokiego zagrożenia.

**Summary:** Ostrzeżenie pojawiło się tuż po artykule Anthropic o kryptografii kratowej, choć szef Cloudflare Matthew Prince twierdzi, że sprawy są niezwiązane. Cloudflare, Amazon, Anthropic, Apple, Google, Microsoft, OpenAI i Oracle wspólnie poparły szybsze wdrażanie standardów NIST. Oddzielne oświadczenie NSA, CISA i Białego Domu stwierdza, że ostatnie postępy w AI nie stanowią natychmiastowego i szerokiego zagrożenia dla obecnej kryptografii, ale wymagają przyspieszenia modernizacji.

Których algorytmów to dotyczy, nie podano. Większość komentatorów nie sądzi, że chodzi o pełne złamanie RSA czy ECDSA. Filippo Valsorda czyta komunikat jako możliwe ostrzeżenie o powszechnie używanych 256-bitowych krzywych eliptycznych. Członkowie grupy przeglądu incydentów kryptograficznych uznali, że nowy algorytm kwantowy wymaga znacznie więcej obliczeń niż istniejące ataki. Cloudflare mówi, że 73 procent ruchu ludzkiego już używa szyfrowania postkwantowego, ale flota urządzeń z zaufanymi korzeniami w sprzęcie to inne zadanie.

**Key takeaways:**
- Dotknięte algorytmy pozostają nieujawnione
- Oficjalna ocena: brak natychmiastowego, szerokiego zagrożenia
- Wąskim gardłem jest wdrożenie w bibliotekach, certyfikatach, systemach i przeglądarkach

**Why do I care:** Dla frontendowca to na razie sygnał, by sprawdzić, czy twój CDN i serwery wspierają hybrydowe wymiany kluczy. Autor newslettera przyznaje też, że szczegółów brakuje, więc nie ma sensu budować paniki na plotkach.

**Link:** [Filippo Valsorda o doradztwie NSA](https://words.filippo.io/nsa-advisory/)

## Dystrybucja OpenAI: GPT-6.2 Cyber, AWS lokalnie i agenci Dots

**TLDR:** OpenAI zapowiedziało model GPT-6.2 Cyber w ramach rozszerzonej współpracy z AWS, uruchamianie modeli w centrach danych klientów i szersze udostępnienie proaktywnych agentów Dots.

**Summary:** OpenAI oferuje do 25 milionów dolarów kredytów AWS na zastosowania cyber w sektorach usług kluczowych. Uprawnieni klienci dostaną wczesny dostęp przez API, Codex i Amazon Bedrock. Greg Brockman twierdzi, że modele OpenAI rosną na Bedrock szybciej niż u jakiegokolwiek innego dostawcy w niecałe pół roku. Dzięki AWS AI Factories klienci mogą uruchamiać modele we własnych centrach danych, a wnioskowanie zostaje w ich obwodzie bezpieczeństwa.

Dots, czyli proaktywni agenci OpenAI, trafiają do planów Plus, Pro, Business i Enterprise na całym świecie. Mogą triażować błędy, pisać i testować poprawki oraz otwierać PR-y. Dochodzi logowanie przez 1Password i Portfel ChatGPT dla wybranych użytkowników w USA. Doniesienia o wewnętrznych metrykach mówią, że mediana dziennych wydatków na agenta wzrosła z 1500 do 2400 dolarów, a bezinterwencyjny sukces przy zadaniach trwających dwie do czterech godzin z 23 do 46 procent.

**Key takeaways:**
- Modele na własnym sprzęcie klienta przez Bedrock
- Dots zyskują integracje z hasłami i płatnościami
- Metryki o wydatkach i sukcesie agentów są doniesieniami, nie danymi oficjalnymi

**Why do I care:** Dla architektów liczy się opcja lokalnego uruchamiania modeli w regulowanych branżach. Pamiętaj, że to ogłoszenia dostawcy, a część liczb pochodzi z doniesień.

**Link:** [AWS AI Factories](https://aws.amazon.com/about-aws/global-infrastructure/ai-factories/)

## Modele otwarte: GLM-5.4, Amazon Ergo, Flint 1.1 i Step 5

**TLDR:** Z.ai wydało GLM-5.4 z architekturą pętlową, a w tle pojawiły się Amazon Ergo, Flint 1.1 do lokalnych agentów i Step 5 od StepFun.

**Summary:** GLM-5.4 to pierwszy flagowy model pętlowy Z.ai, który używa ponownie wspólnych warstw, by dodać głębokość bez dodawania parametrów. Ma 753 miliardy parametrów i milion tokenów kontekstu. Na Code Arena WebDev zdobył 1692 punkty. Niezależnych ewaluacji było mało, co zauważyli obserwatorzy, a jeden z testerów twierdzi, że pętla daje mniej niż zamknięte modele pętlowe.

Amazon Ergo, o którym piszemy osobno, ma według Vals Index wynik 56,2 procent przy 2,18 dolara za test, a Kimi K3.1 Pro 60,9 procent przy około trzykrotnie wyższym koszcie. Flint 1.1 to model około 40 miliardów parametrów w architekturze MoE na licencji Apache 2.0, nastawiony na lokalnych agentów, z deklarowanym błędem wywołań narzędzi poniżej 0,4 procent. Step 5 ma 600 miliardów parametrów łącznie i 27 aktywnych oraz obiecane otwarte wagi.

**Key takeaways:**
- Większość wyników to deklaracje autorów modeli
- Niezależnych ewaluacji GLM-5.4 jest mało
- Lokalne modele agentowe stają się tematem samym w sobie

**Why do I care:** Jeśli wybierasz model do zadań agentowych, poczekaj na niezależne testy. Warto obserwować, które z tych modeli trafią do popularnych harnessów.
