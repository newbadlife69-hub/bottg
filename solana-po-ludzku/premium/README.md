# Odcinek: calle i memecoiny (styl premium)

Film: `odcinek-01-calle.mp4`. Tekst: `tekst.json`, sceny: `sceny.js`, budowa: `python3 voice.py`, potem `./build.sh`.
Wymaga: piper-tts, praat-parselmouth, sherpa-onnx, soundfile, ffmpeg, Node + Playwright, font Inter Display oraz katalogu `models/`
(vits-piper-pl_PL-mc_speech-medium w `v_mc_speech/` i sherpa-onnx-whisper-small z wydań k2-fsa/sherpa-onnx).

## Prawdziwe screeny
Pliki PNG do `screeny/`, kadry w `screeny/kadry.json` (klucze: `pumpfun`, `pnut_logo`, `pnut`):
`{"pnut":{"plik":"pnut.png","from":[x,y,szer],"to":[x,y,szer],"foc":[x,y,w,h],"src":"coingecko.com"}}`
Bez pliku film pokazuje własną grafikę.

## Fakty
- PNUT: szczyt 2,44 $ (listopad 2024), 29.12.2026: 0,011 $, kapitalizacja 11,07 mln $, -99,5% (CoinGecko API)
- 100 $ przy kapitalizacji 100 tys. $ = x24 400 na szczycie: wyliczenie teoretyczne, bez opłat, poślizgu i podatku
- Poniżej 1% tokenów opuszcza pump.fun: Cointelegraph, DEXTools (2026)
- „Większość traderów traci": 62,5% traderów pump.fun na stracie (Dune, sześć miesięcy danych)
- Kształt wykresów jest poglądowy, prawdziwe są wartości skrajne

## Logotypy (`grafika/`)
- Solana: repozytorium solana-foundation/solana-com
- PNUT: trustwallet/assets, wpis dla adresu tokena 2qEHjDLDLbuBgRYvsxhc5D6uDWAivNFZGan56P1tpump
