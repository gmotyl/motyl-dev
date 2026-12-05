---
title: "TechTiff: twoje AI nie potrzebuje centrum danych"
excerpt: "Jak uruchomić lokalny model w Ollamie lub LM Studio, jaki dobrać do ilości RAM i co z lokalnym AI na iPhonie."
publishedAt: "2026-12-04"
slug: "techtiff-lokalne-ai-bez-centrum-danych"
hashtags: "#techtiff #ai #llm #ollama #mobile #generated #pl"
source_pattern: "TechTiff"
---

## Lokalne AI na laptopie i iPhonie

**TLDR:** Lokalne modele działają na twoim komputerze bez internetu i subskrypcji, a prompty i pliki zostają na urządzeniu. Model dobierasz do ilości pamięci RAM.

Autorka tłumaczy różnicę prostą analogią: płyta kontra streaming. Model lokalny to własna kopia, która gra na twoim sprzęcie. Model chmurowy żyje na cudzym serwerze i każde żądanie przechodzi przez centrum danych. Wątek wody pojawia się jako kontekst. W 2023 roku amerykańskie centra danych zużyły według Lawrence Berkeley National Laboratory 17,4 miliarda galonów wody, a autorka porównuje to z zużyciem wody przez sieć restauracji z burgerami i godzinę streamingu. Zastrzega, że wszystko ma jakiś ślad, więc nie ma tu moralizowania.

Praktyka wygląda tak. Pobierasz model przez Ollamę lub LM Studio albo z Hugging Face. Rozmiar wyrażony w miliardach parametrów musi pasować do pamięci, a kwantyzacja zmniejsza wymagania, przy czym wersja 4-bitowa jest zwykle domyślna i daje odpowiedzi bliskie pełnemu modelowi. Rekomendacje: 8 GB RAM to Gemma 4 E4B przy zamkniętych innych aplikacjach, 16 lub 32 GB to Gemma 4 12B, a 64 GB i więcej to Qwen 3.8 27B. Na Apple Silicon lub z dedykowaną kartą graficzną odpowiedzi są szybsze, a na samym procesorze wolniejsze.

Na iPhonie od modelu 15 Pro działa model Apple Intelligence na urządzeniu. W Skrótach akcja "Użyj modelu" pozwala wybrać tryb na urządzeniu, w chmurze Apple, w wersji Pro albo przez ChatGPT. Aplikacja Locally AI pozwala pobrać małe modele i uruchamiać je offline, a LM Link łączy telefon z modelami pobranymi na komputerze, z szyfrowaniem end-to-end, choć wymaga darmowego konta i internetu przy konfiguracji.

Czego tu brakuje? Porównania jakości lokalnych modeli z modelami z czołówki, bo to właśnie ona decyduje, czy do pracy zawodowej to wystarczy. Argument o prywatności jest też prawdziwy tylko przy pełnym lokalnym przetwarzaniu, bez zewnętrznych narzędzi, co autorka zaznacza, ale tylko mimochodem.

**Key takeaways:**
- Dobór modelu zaczyna się od ilości RAM, nie od rankingów.
- Prywatność działa tylko wtedy, gdy nic nie wychodzi do chmury.
- Na iPhonie można wymusić tryb na urządzeniu w Skrótach.

**Why do I care:** Lokalne modele coraz częściej nadają się do zadań, na które nie chcemy wysyłać kodu klienta. Dla zespołów z restrykcyjnymi umowami to realna alternatywa, pod warunkiem że zmierzysz jakość na własnych zadaniach.

**Link:** [Your AI Doesn't Need a Data Center](https://techtiff.substack.com/p/local-ai-guide)
