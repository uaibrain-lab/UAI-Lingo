# Licenças dos dados de traços

Os arquivos `ja-kana.json`, `ja-kanji.json` e `zh-hanzi.json` contêm a forma e a ordem dos traços de cada caractere.

| Arquivo | Origem | Licença |
|---|---|---|
| `zh-hanzi.json` | [Make Me a Hanzi](https://github.com/skishore/makemeahanzi) via `hanzi-writer-data` (fontes da Arphic Technology) | Arphic Public License (`ARPHICPL.TXT`) |
| `ja-kanji.json` | [animCJK](https://github.com/parsimonhi/animCJK) via `hanzi-writer-data-jp` | Arphic Public License (`ARPHICPL.TXT`) |
| `ja-kana.json` | [animCJK](https://github.com/parsimonhi/animCJK), pasta `svgsJaKana` | GNU LGPL v3 (`LGPL.txt`) |

O motor de desenho `vendor/hanzi-writer.esm.js` é o [Hanzi Writer](https://github.com/chanind/hanzi-writer) 3.7.3 (MIT, `vendor/hanzi-writer.LICENSE.txt`).

Os textos de origem, significado e leitura (`character-data.js`) são conteúdo próprio do UAI-Lingo.
Os dados são regenerados com `node tools/build-character-strokes.mjs`.
