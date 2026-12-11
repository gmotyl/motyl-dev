---
title: "Jak product manager prowadzi Kilo Desktop z poziomu Kilo Desktop"
excerpt: "Product manager opisuje workspace z kilkoma repozytoriami, skill do zgłaszania feedbacku do Jiry i notebook liczący instalacje."
publishedAt: "2026-12-10"
slug: "pm-kilo-desktop-z-poziomu-kilo-desktop"
hashtags: "#kilo #ai #agents #workflow #productivity #generated #pl"
source_pattern: "Kilo"
---

## How I PM Kilo Desktop From Inside Kilo Desktop

**TLDR:** Product manager Kilo Desktop pokazuje, jak używa własnego produktu do pracy nad nim. Ma workspace z kilkoma repozytoriami, skill kierujący feedback do Jiry i osobny workspace do codziennego raportu o instalacjach.

**Summary:** Autor zaczyna od workspace'u o nazwie KD Product. Dodał do niego lokalny folder roboczy oraz repozytoria Kilo Desktop, Kilo Code i Kilo Cloud. Dzięki temu pytania o zgodność klientów, użycie czy implementację zadaje w jednej sesji, albo jednemu agentowi, który uruchamia subagentów, albo kilku osobnym czatom. Taki workspace buduje się przez opcję istniejących folderów, dodanie każdego repozytorium i wskazanie głównego.

Drugi element to dogfooding. Autor uważa, że skoro chcemy produktu, którego ludzie chcą używać, to sami musimy go chcieć używać. Wewnętrzni użytkownicy zgłaszają feedback prosto do Jiry, a żeby trafiał tam w przewidywalnej formie, powstał skill dogfooding-feedback-triage. Agent sprawdza, czy zgłoszenie już istnieje. Jeśli tak, dodaje plus jeden i komentarz, a jeśli nie, zakłada nową historyjkę. Skill korzysta z oficjalnego serwera MCP Atlassiana skonfigurowanego w konfiguracji workspace'u. Drobne poprawki w pliku skilla i konfiguracji autor robi ręcznie, bo od zakładki Files można teraz od razu otworzyć sesję roboczą.

Trzeci przykład to analiza użycia. W pierwszych tygodniach po premierze autor potrzebował codziennej odpowiedzi, ilu ludzi zainstalowało Kilo Desktop z banera w Anaconda Desktop. Dane siedzą w hurtowni, więc po ręcznym ustaleniu odpowiedzi poprosił agenta o mały pakiet Pythona z gotowymi zapytaniami. Agent stworzył środowisko z repozytorium pakietów Anaconda, napisał pakiet łączący się z hurtownią i zbudował notebook, który pobiera dane, zapisuje je lokalnie i generuje codzienny raport dla zarządu. Kilo Desktop łączy zresztą dorobek Kilo Code, na przykład agenta, z dorobkiem Anaconda Desktop, na przykład lokalnym serwerem modeli.

**Key takeaways:**
- Jeden workspace z kilkoma repozytoriami pozwala zadawać pytania o cały produkt w jednej sesji.
- Skill plus serwer MCP Atlassiana ujednolica zgłaszanie feedbacku do Jiry i deduplikuje zgłoszenia.
- Powtarzalne pytanie o dane warto zamienić w pakiet zapytań i notebook z raportem.

**Why do I care:** To tekst dla product managerów i analityków, ale architekt też coś z niego zabierze. Workspace obejmujący klienta, bibliotekę i chmurę pozwala sprawdzić zgodność funkcji bez przekopywania trzech repozytoriów, a ja bym tak robił przy każdym większym systemie. Skill do deduplikacji zgłoszeń jest sensowny, choć autor nie mówi, jak często agent błędnie uznaje dwa zgłoszenia za to samo. Brakuje też jakiejkolwiek wzmianki o kontroli dostępu do hurtowni i Jiry. Dajemy agentowi klucze do danych firmy, a o uprawnieniach nie ma ani słowa. Całość jest też reklamą, bo kończy się zaproszeniem na Product Hunt.

**Link:** [How I PM Kilo Desktop From Inside Kilo Desktop](https://blog.kilo.ai/p/using-kilo-desktop-to-pm-kilo-desktop)
