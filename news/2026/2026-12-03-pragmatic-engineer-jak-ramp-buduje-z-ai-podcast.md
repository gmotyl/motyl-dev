---
title: "Jak Ramp buduje z AI: dwanaście wniosków z rozmowy z CTO i szefem Applied AI"
excerpt: "Rahul Sengottuvelu i Veeral Patel opowiadają o Inspect, Laminar i Router, o tanich tokenach nocą, kosztach AI i dlaczego Ramp nie ma menedżerów inżynierii."
publishedAt: "2026-12-02"
slug: "pragmatic-engineer-jak-ramp-buduje-z-ai-podcast"
hashtags: "#pragmaticengineer #ai #agents #engineering #management #productivity #generated #pl"
source_pattern: "Pragmatic engineer"
---

## Jak Ramp buduje z AI

**TLDR:** Podcast uzupełnia wczorajszy materiał o AI-natywnej transformacji Ramp. Rozmówcy to CTO Rahul Sengottuvelu i Veeral Patel, szef Applied AI, a główne wątki to własna infrastruktura, koszty i przegląd kodu przez agentów.

**Summary:** Ramp zbudował własne systemy: Inspect, czyli chmurowe środowisko i harness dla agenta kodującego, Laminar, czyli platformę zarządzanych agentów, oraz Router do inteligentnego wyboru modeli. Część z nich trafiła już do klientów. Sengottuvelu mówi, że sam scala od stu do trzystu pull requestów miesięcznie, głównie z automatyzacji Inspecta i z drobiazgów, które kiedyś zleciłby inżynierom.

Ciekawa jest część o kosztach. Ramp kupuje tokeny od wszystkich dużych laboratoriów i kilku dostawców modeli otwartych, a mniejsze modele, jak embeddingi czy rerankery, uruchamia sam na SGLang i vLLM. Obaj dostawcy mają tańsze poziomy bez gwarantowanego czasu do pierwszego tokenu, a poza szczytem ich wydajność zbliża się do standardowej mniej więcej w połowie przypadków. Ramp przełącza się na nie automatycznie, więc tokeny są praktycznie o połowę tańsze nocą i w weekendy.

Gość podkreśla też, że wydatki na AI mają długi ogon. Kilka dobrze wycelowanych optymalizacji daje więcej niż dziesiątki drobnych poprawek. Model Luna jest według nich około pięćdziesiąt razy tańszy na zadanie niż Astra, więc setki użytkowników Luny kosztują mniej niż garstka użytkowników Astry.

Po otwarciu pull requesta przez Inspect agent recenzent może się spierać z agentem, który napisał zmianę. Review Buddy robi recenzję, a Stamp Buddy decyduje, czy potrzebny jest człowiek. To ten sam agent z różną konfiguracją. Ramp eksperymentuje z pull requestami wysyłanymi na produkcję bez udziału człowieka, na razie tylko dla zmian o gwarantowanie niskim ryzyku. Zrezygnował za to z fine-tuningu, bo trzeba go powtarzać przy każdej nowej wersji modelu. Firma nie ma i nigdy nie miała stanowiska menedżera inżynierii, a oceny pracowników opierają się na wpływie biznesowym, nie na liczbie pull requestów.

**Key takeaways:**
- Nowi pracownicy nie konfigurują środowiska lokalnego, pracują w Inspect
- Dokładność przeglądu kodu to kompromis z kosztem, bo debata agentów może kosztować dziesiątki tysięcy dolarów na jeden PR
- Fine-tuning to zakład przeciwko postępowi modeli, więc Ramp robi go rzadko
- Nowe abstrakcje jak skills czy MCP dawały podobny skok produktywności co lepsze modele

**Why do I care:** Warto zapamiętać, że to relacja dwóch ludzi z firmy, która sprzedaje część tych narzędzi, więc tezy o skuteczności trzeba czytać z tym zastrzeżeniem. Praktyczna wartość jest w liczbach o kosztach i w pomyśle tanich poziomów nocnych. Mało kto mówi głośno, ile naprawdę kosztuje dokładny przegląd kodu przez agentów, a tutaj wprost pada ostrzeżenie, że to wybór budżetowy, a nie techniczny.

**Link:** [How Ramp builds with AI](https://newsletter.pragmaticengineer.com/p/how-ramp-builds-with-ai)
