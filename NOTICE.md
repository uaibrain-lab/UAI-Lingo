# Licenciamento e atribuições

O código de autoria do projeto UAI-Lingo nesta versão é disponibilizado sob a **GNU Affero General Public License v3.0** (AGPL-3.0). Consulte o arquivo [LICENSE](LICENSE). Obras de terceiros conservam seus respectivos direitos e licenças; esta autorização não pretende relicenciar material que o proprietário do UAI-Lingo não possui.

## FreeLingo

- Projeto e contribuidores: [ArtCC/FreeLingo](https://github.com/ArtCC/freelingo).
- Revisão incorporada: [3eb525375ca7285c8443dc1fd66bd39321332970](https://github.com/ArtCC/freelingo/tree/3eb525375ca7285c8443dc1fd66bd39321332970).
- Licença original: GNU AGPL v3. Veja [licença upstream](https://github.com/ArtCC/freelingo/blob/3eb525375ca7285c8443dc1fd66bd39321332970/LICENSE).
- Materiais originais: captura integral dos arquivos Python da camada de dados e da licença, em `sources/freelingo/*.zip`; `sources/freelingo/index.json` identifica os caminhos, tamanhos e hashes Git SHA-1 originais. Arquivos extraídos dos ZIPs são os mesmos blobs upstream.
- Modificação de 2026-12-16: `tools/build-immersion.py` converte os dados para o motor UAI-Lingo, cria exercícios determinísticos de prática complementar e preserva o banco original. `tools/build-course-packs.mjs` empacota o currículo e verifica artefatos; `content/fl-*.json.gz` é a distribuição compilada em pacotes por nível.
- O material continua em seu idioma original, com notas/traduções disponíveis no upstream. Não representa endosso dos autores originais nem revisão profissional das novas atividades.
- 31/12/2026: os cursos de imersão (japonês, russo e mandarim) saíram do app e do site publicado, porque quase todo o material estava sem tradução. Os pacotes `content/fl-*` e `content/pt/fl-*` continuam neste repositório. Do FreeLingo, o app publicado ainda usa o vocabulário por tema (seção abaixo).

O código-fonte correspondente, arquivos originais e instruções de compilação estão no [repositório UAI-Lingo](https://github.com/uaibrain-lab/UAI-Lingo/tree/feat/local-first-study-plan-v056), também vinculado na interface. Os modelos opcionais de IA e bibliotecas externas continuam sujeitos a suas próprias licenças.

## Laboratório de caracteres (v0.6.0)
- `vendor/hanzi-writer.esm.js`: Hanzi Writer 3.7.3, licença MIT (`vendor/hanzi-writer.LICENSE.txt`).
- `content/chars/ja-kanji.json`, `zh-hanzi.json`: traços de Make Me a Hanzi / Arphic Public License (`content/chars/ARPHICPL.TXT`).
- `content/chars/ja-kana.json`: traços do animCJK, LGPL (`content/chars/LGPL.txt`). Detalhes em `content/chars/LICENSES.md`.
- Textos de origem, histórias e esboços SVG: autoria do projeto; os esboços são didáticos, não formas históricas.
- Regenerar os traços: `node tools/build-character-strokes.mjs <zh-dir> <ja-dir> <graphicsJaKana.txt>`.

## Vocabulário por tema (inglês e francês)
- `content/vocab/*.json`: palavras, transcrição fonética e frases do FreeLingo (AGPL-3.0); traduções para o português em `sources/vocab-*.txt`, feitas com IA e ainda sem revisão de professor. Gerar com `node tools/build-vocab.mjs`.

## Traduções em inglês (alemão, francês, espanhol, italiano e coreano)
- `content/en/*.json`: traduções de palavras e frases escritas pelo próprio FreeLingo (AGPL-3.0). A maioria foi removida do projeto original em 15/06/2026 (commit `5a4d1d53`) e recuperada do histórico público com `tools/build-english-help.py`, que descarta textos misturados ou ambíguos.

## Teoria em português (cursos de imersão)
- `content/pt/fl-ja-jp-a1.json` e `content/pt/fl-zh-cn-a1.json`: tradução e adaptação didática, feitas com IA, do material FreeLingo (AGPL-3.0). Os pacotes originais em `content/fl-*.json.gz` não foram alterados.
- Leituras (romaji e pinyin) geradas com fugashi/UniDic e pypinyin, com correções manuais. Ainda sem revisão por falante nativo ou professor.
