---
title: "Kilo: nie każdy prompt wymaga takiego samego poziomu zaufania do modelu"
excerpt: "Darmowe i tanie modele nadają się do zadań o niskiej stawce, ale ryzyko leży w kontekście, który agent wysyła razem z promptem."
publishedAt: "2026-12-03"
slug: "kilo-poziomy-zaufania-modele-darmowe-open-weight"
hashtags: "#kilo #ai #agents #security #llm #open-source #generated #pl"
source_pattern: "Kilo"
---

## Poziomy zaufania dla modeli w stacku z agentami

**TLDR:** Darmowe, tanie i "stealth" modele są dobre do wielu zadań, ale trzeba wiedzieć, którędy idzie żądanie, gdzie są przetwarzane dane i czy model pasuje do pracy. Ryzyko leży w kontekście, nie w samym zadaniu.

Autorzy zaczynają od prostej obserwacji. Wiele pracy agentów ma niską stawkę, na przykład zmiana nazwy funkcji, boilerplate, dokumentacja czy testy w publicznej bibliotece. Można ją oddać tanim modelom i uruchomić więcej agentów równolegle. Darmowe modele często mają jednak warunki. Zasady programu stealth w OpenRouter mówią, że dostawca może zbierać prompty do treningu, a niektóre wpisy zaznaczają pełne logowanie treści.

Pytanie "czy zadanie jest ryzykowne" jest więc złe. "Zmień nazwę funkcji" brzmi niewinnie, ale plik wokół może zawierać klucz API, adres e-mail klienta w fixture albo prywatną regułę biznesową. Agent wysyła to wszystko razem z promptem. Do tego model jest zwykle kilka przeskoków dalej, przez narzędzie, router, hosting i czasem reselera, a każdy ma własne warunki.

Autorzy powołują się na badanie Dragos z listopada. Wysłano około dwóch milionów promptów z "kanarkami" do dostawców i routerów i znaleziono ślady wycieku danych od co najmniej trzech dostawców, w tym przy żądaniach oznaczonych jako Zero Data Retention. OpenRouter usunął dostawców i 125 endpointów z ZDR i zaczął stale sprawdzać trasy tą samą metodą.

Proponowany podział ma cztery poziomy. Własny model open-weight na własnym sprzęcie dla wrażliwych repozytoriów. Wynajęty serwer GPU z modelem open-weight w wybranym regionie. Sprawdzony model frontier od zweryfikowanego dostawcy do trudnego rozumowania. Darmowy model do dokumentacji i testów na publicznym kodzie. Jako przykład podano Bending Spoons, które w wynikach za trzeci kwartał 2026 opisało kierowanie większości zadań do własnych modeli open-weight, a najtrudniejszych do zamkniętych.

Tekst jest oczywiście reklamą Kilo, bo kończy się zachętą do instalacji. Koszt własnego sprzętu i fakt, że modele open-weight bywają słabsze, są jednak przyznane wprost.

**Key takeaways:**
- Dziel pracę według tego, co model zobaczy, nie według trudności zadania.
- Trzymaj sekrety poza plikami czytanymi przez agenta i wybieraj poziom per projekt.
- Testuj dostawcę tokenami-kanarkami i traktuj ich użycie jako incydent.

**Why do I care:** Najbardziej praktyczna jest rada o wyborze poziomu na projekt, nie na prompt. Nikt nie będzie pamiętał o tym przy każdym żądaniu. Dodałbym do tego skanowanie repozytorium pod kątem sekretów, zanim w ogóle pozwolimy agentowi je czytać.

**Link:** [Not every prompt needs the same trust level](https://blog.kilo.ai/p/not-every-prompt-needs-the-same-trust)
