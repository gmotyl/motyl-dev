---
title: "Sagi z 1987 roku i orkiestracja agentów: po co wracać do starego papera"
excerpt: "Oskar Dudycz poleca pracę \"Sagas\" Hectora Garcia-Moliny i Kennetha Salema jako lekturę dla każdego, kto próbuje od zera wymyślić orkiestrację agentów."
publishedAt: "2026-12-28"
slug: "sagi-garcia-molina-salem-orkiestracja-agentow"
hashtags: "#oskardudycz #architecture #database #backend #agents #ai #generated #pl"
source_pattern: "OskarDudycz"
---

## Sagas: praca o długich transakcjach, którą warto przeczytać przy budowaniu agentów

**TLDR:** Dudycz robi sobie wolne i zamiast nowego tekstu podsuwa klasykę, pracę "Sagas" Hectora Garcia-Moliny i Kennetha Salema. Jego zdaniem wielu ludzi wymyśla dziś koło na nowo przy orkiestracji agentów, choć podstawy opisano dawno temu.

**Summary:** Sam mail jest krótki i szczery. Autor pisze, że tego dnia nie pracuje i nie pali tokenów, bo po intensywnej końcówce roku musi odpocząć. Zostawia za to lekturę, którą uważa za jedną z najbardziej wpływowych w branży, a obok niej wymienia Enterprise Integration Patterns Gregora Hohpe. Dołącza też swoje starsze nagranie, w którym czyta pracę na głos, komentuje ją i sprawdza, czy dobrze się zestarzała. Jego werdykt brzmi: tak. Pyta przy okazji czytelników, czy chcieliby więcej takich materiałów wideo.

Mail nie streszcza samej pracy, więc dopowiem to od siebie. Punktem wyjścia w 1987 roku były długo żyjące transakcje w bazie danych. Taka transakcja przez minuty albo godziny trzyma blokady, a wszyscy inni czekają. Autorzy proponują, żeby ją pociąć na ciąg mniejszych transakcji, z których każda zatwierdza się osobno. Do każdego kroku dopisujesz transakcję kompensującą. Jeśli coś padnie w połowie, system uruchamia kompensacje dla wykonanych kroków w odwrotnej kolejności. Praca opisuje też drugą drogę, czyli odzyskiwanie w przód: zapisujesz punkty kontrolne i po awarii wznawiasz proces od ostatniego z nich, zamiast wszystko cofać.

Najważniejsze jest dla mnie to, że kompensacja nie przywraca bazy do stanu sprzed operacji. Ona naprawia skutek w sensie biznesowym. Anulowanie rezerwacji miejsca nie wymazuje faktu, że przez chwilę było zajęte i ktoś inny mógł dostać odmowę. Płacisz za to izolacją, bo inni widzą stany pośrednie. Kto wdraża sagę i tego nie przemyślał, dowie się o tym od klienta.

Czego mi w tym poleceniu brakuje? Praca dotyczy jednej bazy danych, a nie sieci usług, w której wiadomość może przyjść dwa razy albo wcale. Idempotencja i niezawodne dostarczanie komunikatów to robota, którą musisz wykonać sam. Z agentami jest jeszcze trudniej. Model sagi zakłada, że kroki i ich kompensacje znasz, zanim uruchomisz proces. Agent często wybiera kolejny krok w locie, a wysłanego maila nie cofniesz, możesz najwyżej wysłać drugi z przeprosinami. Zgadzam się więc, że warto to czytać przed pisaniem własnego orkiestratora. Nie traktowałbym tego jednak jako gotowej odpowiedzi. Zdanie, że praca dobrze się zestarzała, mail zostawia bez uzasadnienia i po argumenty trzeba sięgnąć do nagrania.

**Key takeaways:**
- Saga dzieli długą transakcję na krótsze, z których każda ma własną akcję kompensującą.
- Kompensacja naprawia skutek biznesowy i nie daje izolacji, więc inni widzą stany pośrednie.
- Przy agentach najpierw sprawdź, które działania w ogóle da się skompensować. Reszta wymaga zatwierdzenia przez człowieka albo przesunięcia na koniec procesu.

**Why do I care:** Każdy checkout z płatnością i rezerwacją towaru to proces, który może się wysypać w połowie, a użytkownik zobaczy to na ekranie. Jako frontendowiec chcę wiedzieć, jakie stany pośrednie istnieją, żeby interfejs nie pokazywał "gotowe", gdy system dopiero kompensuje płatność. To samo dotyczy narzędzi, które dajesz agentowi. Przy każdym zapytałbym na przeglądzie architektury, jak je odkręcić i co się stanie, gdy odkręcanie też się nie uda. Brak odpowiedzi oznacza, że projekt nie jest skończony.

**Link:** [Sagas, Hector Garcia-Molina i Kenneth Salem (PDF)](https://www.cs.cornell.edu/andru/cs711/2002fa/reading/sagas.pdf)
