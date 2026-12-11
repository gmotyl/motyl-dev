---
title: "Kilo Desktop 1.0.1 trzy tygodnie po premierze: fork czatu, okno kontekstu i tryb czytania"
excerpt: "Kilo Desktop 1.0.1 dodaje licznik okna kontekstu, rozgałęzianie czatu, tryb czytania planów i zakładkę zapisanych fragmentów."
publishedAt: "2026-12-10"
slug: "kilo-desktop-1-0-1-fork-czatu-okno-kontekstu"
hashtags: "#kilo #ai #agents #devtools #workflow #generated #pl"
source_pattern: "Kilo"
---

## Kilo Desktop 1.0.1: What's New Three Weeks After GA

**TLDR:** Kilo Desktop wszedł w wersję ogólnie dostępną 17 listopada, a wersja 1.0.1 pojawiła się 7 grudnia. Dodaje pokazywanie zajętości okna kontekstu, forkowanie czatu od wybranej wiadomości, tryb czytania planów i stronę z zapisanymi fragmentami. Całość jest sprzedawana jako lekarstwo na niańczenie agentów.

**Summary:** Autor zaczyna od problemu, który zna każdy, kto uruchamia kilku agentów naraz. Trzeba pilnować, która odpowiedź nie trzyma standardów, ile kontekstu już zużyto i które reguły agent pominął. Czasem na takie pilnowanie schodzi więcej czasu niż na samo programowanie. Wersja 1.0.1 ma to ograniczyć i autor pokazuje ją na przykładzie jednej długiej sesji.

Na początku tworzy się workspace, klonując repozytorium z GitHuba albo z dowolnego adresu Git. Jeśli instalacja przez conda zostanie zablokowana przez politykę pakietów w firmie albo wymaga logowania do Anaconda, aplikacja mówi teraz, dlaczego. Instalacje wolą też kanał Main od conda-forge. Sesje można grupować według kolumn tablicy workspace'u. Długie plany agentów trudno czytać w wąskim panelu czatu, więc tryb czytania otwiera czat, plan albo plik Markdown na całe okno.

Największy ciężar dotyczy kontekstu. Pod polem wiadomości widać teraz, ile okna kontekstu zajmuje rozmowa, na przykład dziewięć procent. Gdy odpowiedź pójdzie w złą stronę, można zrobić fork nowego czatu od konkretnej wiadomości, a oryginał zostaje nietknięty. W repozytorium Git da się też edytować wcześniejszą wiadomość, ale potwierdzenie usuwa kolejne wiadomości i cofa ich zmiany w plikach. Autor opisuje własny przypadek z zespołem siedmiu agentów marketingowych. Agent od obrazów chybił za pierwszym razem, bo cała wiedza o publikacji i preferencjach siedziała w głowie autora, a nie w zleceniu. Poprawką było przekazanie kontekstu w każdym zleceniu, a z 1.0.1 autor po prostu rozwidliłby czat i ponowił zlecenie z dołączonym opisem.

Do tego dochodzą drobiazgi. Gdy commit się nie powiedzie, błąd i wynik hooków pokazują się w oknie z przyciskiem naprawy w czacie, więc nie trzeba kopiować komunikatów z terminala. Fragmenty odpowiedzi i całe czaty można zapisywać na stronie Saved. Pojawił się pakiet rpm dla Fedory i RHEL 9, logowanie przez przeglądarkę u części dostawców, na przykład OpenAI z ChatGPT Plus lub Pro, oraz raporty błędów bez kluczy API i tokenów.

**Key takeaways:**
- Pasek pod polem wiadomości pokazuje zajętość okna kontekstu, więc utratę wcześniejszych decyzji widać, zanim nastąpi.
- Fork czatu pozwala wypróbować inny kierunek bez utraty oryginalnej rozmowy.
- Edycja wcześniejszej wiadomości kasuje późniejsze wiadomości i cofa zmiany w plikach.
- Klonowanie z GitHuba wymaga zalogowanego GitHub CLI.

**Why do I care:** To jest głównie wpis produktowy, premiera na Product Hunt wisi w tle jak neon. Mimo to dwie rzeczy są praktyczne. Licznik kontekstu i fork to realne narzędzia higieny pracy z agentami, a ja i tak je sobie robię ręcznie. Przykład z agentem od obrazów jest ciekawszy niż reklama. Autor sam przyznaje, że agent nie zapomniał, tylko nigdy nie dostał kontekstu. To problem zlecenia, a nie narzędzia, i żaden licznik tego nie naprawi. O tym, jak dobrze Kilo radzi sobie z tym w praktyce, tekst milczy, nie ma żadnych liczb ani porównań.

**Link:** [Kilo Desktop 1.0.1: What's New Three Weeks After GA](https://blog.kilo.ai/p/kilo-desktop-101-whats-new-three)
