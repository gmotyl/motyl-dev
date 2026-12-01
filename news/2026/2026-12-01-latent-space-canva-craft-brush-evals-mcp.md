---
title: "Latent Space: jak Canva konkuruje w erze AI, czyli modele Craft i Brush, ewaluacje i MCP"
excerpt: "Szef badań AI w Canva opowiada o własnym modelu obrazu trenowanym od zera, modelu Brush i otwarciu produktu przez MCP."
publishedAt: "2026-11-30"
slug: "latent-space-canva-craft-brush-evals-mcp"
hashtags: "#latentspace #ai #llm #agents #mcp #product #generated #pl"
source_pattern: "Latent Space"
---

## Jak Canva konkuruje w erze AI: modele, ewaluacje i MCP

**TLDR:** Canva wypuściła dwa własne modele, Craft do generowania i edycji obrazów oraz Brush do edycji projektów, stale zbiera ewaluacje z feedbacku użytkowników i udostępnia produkty asystentom AI przez MCP. Rozmowa z Stefem Corazzą, szefem badań AI.

**Summary:** Canva miała pod koniec 2025 roku 260 milionów aktywnych użytkowników miesięcznie i wycenę około 33 miliardów dolarów, ponad trzy razy wyższą niż Figma. Presja ze strony laboratoriów frontier jest jednak duża. Autor wywiadu przyznaje, że sam przeniósł większość pracy graficznej do Claude Design i darmowych aplikacji, a Canvy dawno nie otwierał.

Craft to model generowania i edycji obrazów trenowany od zera, projekt wystartował pod koniec 2025 roku. Dane pochodziły z wielu źródeł: część zakupiono, część to treści stworzone przez Canvę, część od użytkowników, którzy na to pozwolili. Zespół badawczy wyrósł z przejęcia Leonardo AI w 2024 roku. Model najpierw planuje układ jako graf sceny, z relacjami hierarchicznymi i przestrzennymi, a potem dyfuzja zamienia plan w piksele. Podobnie planują układ Reve i Ideogram. Ocena obrazu opiera się na dziewięcioczęściowej rubryce projektowej, między innymi czytelność i kontrast, która wraca do treningu.

Na rankingu DesignArena Craft był przy premierze czwarty, za trzema modelami OpenAI, a miesiąc później jest dwunasty. Cena to 3 centy za obraz, taniej niż czołowe modele OpenAI i Microsoftu. Corazza twierdzi, że zmienność wśród pięciu czy dziesięciu najlepszych modeli jest mniejsza niż zmienność ludzkiego gustu. Przewagę widzi w szczegółowości danych o preferencjach użytkowników pracujących w edytorze, a nie tylko w kciuku w górę czy w dół. Ewaluacje według niego są integralną częścią budowania modelu, bo tworzą pętlę zwrotną.

Brush to model wizualno-językowy do edycji tekstu, układu i innych elementów projektu. Nie jest trenowany od zera, ale oparty na modelu z otwartymi wagami, którego Canva nie nazywa i który zmieniał się często. Według firmy Craft generuje obraz, a Brush dopracowuje projekt wokół niego. Jest dostępny w planie Pro.

Wobec Claude Design Corazza podkreśla, że Claude nie ma własnego modelu obrazu, więc komponuje elementy w HTML albo używa zdjęć stockowych czy innych modeli. Canva wbudowuje swój model w agenta projektowania. Wideo nie buduje od zera, tylko łączy się z zewnętrznymi modelami przez MCP, na przykład Seedance 2.5 od ByteDance. MCP jest już ogólnie dostępne i ma te same możliwości co interfejs użytkownika.

Brakuje w rozmowie odpowiedzi na pytanie, czy użytkownik, który już pracuje w Claude Design, ma powód wracać do Canvy. Spadek z czwartego miejsca na dwunaste w miesiąc też zostaje bez wyjaśnienia.

**Key takeaways:**
- Craft jest trenowany od zera, Brush opiera się na modelu z otwartymi wagami.
- Ewaluacje to część budowy modelu, nie dodatek.
- Canva woli łączyć się z zewnętrznymi modelami wideo przez MCP.
- Craft spadł w rankingu DesignArena z czwartego na dwunaste miejsce.

**Why do I care:** To dobry przykład firmy produktowej, która odpowiada na presję laboratoriów własnymi modelami i otwarciem funkcji przez MCP. Dla frontendowca ważne jest to, że ta sama funkcjonalność jest w interfejsie i w API. Uczy to, żeby projektować produkty tak, by agent miał takie same możliwości jak człowiek.

**Link:** [How Canva Competes in the AI Era: Models, Evals & MCP](https://lspace.beehiiv.com/p/canva)
