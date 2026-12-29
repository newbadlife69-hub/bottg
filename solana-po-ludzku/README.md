# Solana po ludzku: odcinek 1

Gotowy film: `odcinek-01.mp4` (1080x1920, 60 kl./s, ok. 43 s).

## Opis do wklejenia na TikToka
Zamknij oczy i otwórz. Tyle trwa przelew na Solanie 👀 Ale jest haczyk… Materiał edukacyjny, nie porada inwestycyjna.
#solana #krypto #kryptowaluty #blockchain #edukacja

Przy publikacji włącz oznaczenie treści AI (głos jest syntetyczny).

## Jak zrobić kolejny odcinek
1. Tekst lektora: lista `L` w `voice.py`. Sceny: obiekt `S` w `film.html`.
2. `pip install sherpa-onnx sherpa-onnx-core numpy soundfile`, potrzebne też ffmpeg, Node i Playwright.
3. Do katalogu `models/` rozpakuj z https://github.com/k2-fsa/sherpa-onnx/releases :
   `sherpa-onnx-supertonic-3-tts-int8-2026-05-11` (tts-models) i `sherpa-onnx-whisper-small` (asr-models).
4. `./build.sh 7` (numer głosu 0-9) generuje lektora i film, `./build.sh` renderuje sam obraz i dźwięk.

## Źródła faktów (stan: grudzień 2026)
- Opłata bazowa 5000 lamportów (0,000005 SOL) za podpis: https://solana.com/docs/core/fees
- Finalizacja ok. 12,8 s dawniej, cel 150 ms, 80% stake'u w jednej rundzie: https://solana.com/alpenglow
- Pomiary po aktualizacji ok. 0,2-0,4 s: https://blog.stake.fish/solana-after-alpenglow-data/ , https://www.tokenpost.com/news/technology/41854

Uproszczenie: „80% głosów" to 80% stake'u, nie liczby komputerów.

Muzyka i efekty wygenerowane w `audio.py`. Font Unbounded: OFL (`fonts/LICENSE`).
