---
title: "Rekomendacje gier z perspektywy kodu: jak Astrocade uczy się gustów graczy"
excerpt: "CEO Astrocade opisuje, dlaczego rekomendowanie gier tworzonych z promptu to inny problem niż rekomendowanie wideo i jak platforma go rozwiązuje."
publishedAt: "2026-12-08"
slug: "rekomendacje-gier-astrocade-significant-play-rate"
hashtags: "#decodingai #ai #ml #architecture #product #generated #pl"
source_pattern: "Decoding AI"
---

## Building at the Frontier of Recommendation Systems

**TLDR:** Amir Sadeghian z Astrocade pokazuje, jak wygląda system rekomendacji dla gier, które każdy może stworzyć opisem w zwykłym języku. Czas oglądania nie działa tu jako sygnał, więc platforma mierzy głębokość zaangażowania i czyta kod gier, żeby rozwiązać problem zimnego startu.

**Summary:** Punkt wyjścia jest prosty. Na Astrocade jest ponad sto tysięcy gier od twórców z 191 krajów, grane ponad dwieście milionów razy miesięcznie, a dziesięć milionów aktywnych użytkowników co miesiąc szuka czegoś dla siebie. Każda gra trafia na platformę jako tytuł i miniatura, bez marki studia i bez marketingu. Autor porównuje to do wideo. Gdy każdy dostał kamerę w kieszeni, problemem przestało być tworzenie, a zaczęło być znalezienie czegoś wartego obejrzenia. Z grami dzieje się to samo, tylko gotowe rekomendery z innych mediów prawie się tu nie przenoszą.

Najciekawsza jest część o sygnałach. Czas oglądania jest rozsądnym przybliżeniem zadowolenia przy treści liniowej, ale w grze dwie osoby mogą spędzić tak samo dziesięć minut, a jedna z nich bada każdy zakątek, druga zaś utknęła na pierwszym poziomie i wyłącza w złości. Samo kliknięcie też nie wystarczy, bo wystarczy efektowna miniatura, żeby je zawyżyć. Dlatego Astrocade liczy Significant Play Rate, czyli odsetek sesji z wystarczającą liczbą aktywnych akcji, żeby uznać je za prawdziwe zaangażowanie. Do tego dochodzą mediana czasu gry, poziom aktywności w sesji i powrót następnego dnia.

Drugi wątek to zimny start. Nowa gra nie ma historii zachowań, więc system analizuje jej kod i wyciąga gatunek, krzywą trudności, styl graficzny, sposób sterowania i długość pętli rozgrywki. Ten sygnał treściowy łączy się z danymi behawioralnymi w uczonym rankerze. Autor słusznie zauważa przewagę. Wideo trzeba interpretować, a kod już opisuje, co gra robi. Ponieważ wszystkie gry powstają w narzędziach platformy i działają na niej, widać też, co gracz robił w sekundach przed wyjściem, albo co powtórzył dziesięć razy z rzędu.

Architektura jest klasyczna, ale dobrze opisana. Retrieval zawęża katalog do kilku tysięcy kandydatów, mieszając gry popularne z dopasowanymi do gustu. Model rankingowy ocenia je na podstawie historii gracza i cech gry. Reranker dba o różnorodność, żeby nie przewijać dziesięciu wersji tej samej gry. Całość mieści się w kilkuset milisekundach, a zdarzenia trafiają do systemu w ciągu minut i na bieżąco douczają modele.

Są też decyzje produktowe. Każda opublikowana gra dostaje gwarantowane kilkaset odsłon i potem jest oceniana po tym, jak ludzie w nią grają, a nie po tym, kto ją zrobił. Różnorodność autor traktuje jako decyzję danych, bo ktoś, komu pokazujesz same strzelanki, uczy cię tylko jednej rzeczy o sobie. Do tego dochodzi problem słownika. Gracze nie mają nazw dla nowych form interaktywnych treści, więc platforma uczy się ich gustów z zachowania, a nie z deklaracji. Anegdota o kobiecie, która nie gra, bo nie jest nastoletnim chłopcem, ale ma Candy Crush na telefonie, ilustruje to świetnie.

**Key takeaways:**
- Czas gry nie jest dobrym sygnałem dla gier, dlatego Astrocade mierzy odsetek sesji z realną aktywnością oraz powroty następnego dnia.
- Kod gry daje sygnał treściowy przed pierwszą rozgrywką i pomaga w zimnym starcie.
- Nowa gra dostaje gwarantowaną pulę odsłon i jest oceniana po zachowaniu graczy, a nie po pozycji twórcy.
- Różnorodność w feedzie jest też sposobem zbierania danych o gustach.

**Why do I care:** To jest tekst CEO o własnym produkcie, więc czytam go ostrożnie. Brakuje liczb. Nie wiemy, jak wygląda próg istotnej gry w Significant Play Rate, jak duży jest zysk z sygnału z kodu ani co z grami, które psują się dopiero po publikacji. Autor też omija pytanie o jakość, bo gwarantowane odsłony dla każdej gry przy takiej skali oznaczają dużo ruchu na treści, które nikogo nie zainteresują. Mimo to dla architekta lekcja jest konkretna. Jeśli produkujesz treści z generatora, masz wgląd w ich wnętrze i warto to wykorzystać zamiast zgadywać z zewnątrz. To samo dotyczy każdej platformy z komponentami lub aplikacjami generowanymi przez AI, a metryka, którą wybierzesz na start, zdecyduje, czego system się nauczy.

**Link:** [Building at the Frontier of Recommendation Systems](https://www.decodingai.com/p/recommendation-system-games)
