# Áudio gravado

As frases são gravadas automaticamente com o [Piper](https://github.com/rhasspy/piper) (voz neural livre) por
`.github/workflows/audio.yml`. Vozes e licenças dos dados de treino:

- Inglês: `en_US-ljspeech-medium`, LJ Speech Dataset (domínio público).
- Francês: `fr_FR-siwis-medium`, SIWIS French Speech Synthesis Database (CC BY 4.0), Universidade de Edimburgo.
- Espanhol: `es_ES-davefx-medium`, OHF-Voice voice-datasets (CC0).

Os nomes dos arquivos vêm de `src/audio-key.js`. Quando uma frase não tem arquivo, o app usa a voz do aparelho.
