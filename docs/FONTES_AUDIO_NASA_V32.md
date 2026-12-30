# V0.32 — Escuta autêntica: acervo NASA (sem redistribuição)

**Verificado para curadoria em 17/10/2026.** Seis atividades autorais com 24 questões independentes, transcrição oficial na página de origem e reprodução de áudio exclusivamente no site da NASA. Uma ficha de curadoria **não** equivale à autorização para armazenar ou redistribuir o arquivo audiovisual no Brasil.

## Direitos e limites

- Política oficial: https://www.nasa.gov/nasa-brand-center/images-and-media/
- A NASA explica que conteúdo produzido pela agência geralmente não é protegido por copyright nos EUA e pode ser usado em contextos educativos/informativos. **Músicas, imagens, participações e materiais de terceiros podem constituir exceções.** Os identificadores e logotipos da NASA têm proteções adicionais. O UaiBrain não implica patrocínio, parceria ou aprovação da NASA.
- Nenhum MP3, arquivo de vídeo, fotografia, faixa musical, transcrição integral ou player externo é copiado para a distribuição. O aplicativo traz apenas metadados, links e enunciados próprios. Assim evitamos redistribuir gravações com direitos não examinados, especialmente no Brasil.
- A reprodução do arquivo exige internet e depende do player oficial, de disponibilidade externa e de eventuais restrições regionais. Os enunciados, notas e respostas ficam offline após o pré-cache do app.
- A transcrição existe **na mesma página externa do áudio**. É impossível ao aplicativo escondê-la naquele site. A interface orienta a escutar primeiro, responder sem consultar a transcrição e só então conferir evidências. Portanto as perguntas são **formativas e não provas invioláveis**.
- As gravações não foram baixadas nem examinadas por medição de duração/timecodes; as referências de escuta apontam para trechos por tema/interlocutor e não para segundos exatos. Deve-se revisar o áudio efetivamente reproduzido antes da homologação.

## Fontes por nível

| Nível | Episódio | Fonte oficial com áudio e transcrição | Foco validado na transcrição |
|---|---|---|---|
| B1 | Only on Earth, *Curious Universe* (2020) | https://www.nasa.gov/podcasts/curious-universe/only-on-earth/ | Abertura na Amazônia, Doug Morton, apresentação de Padi Boyd |
| B1 | Crew-7, *Houston We Have a Podcast* (2023) | https://www.nasa.gov/podcasts/houston-we-have-a-podcast/ep-301-crew-7/ | Quatro agências espaciais, apresentação de Jasmin Moghbeli |
| B2 | Mission Control: Crew Health Consoles (2025) | https://www.nasa.gov/podcasts/houston-we-have-a-podcast/mission-control-crew-health-consoles/ | Flight Surgeon, BME, ETHOS e saúde da tripulação |
| B2 | Mission Control: Eye of the Storm (2025) | https://www.nasa.gov/podcasts/houston-we-have-a-podcast/mission-control-eye-of-the-storm/ | Flight Director, CAPCOM e cadeia de comunicação |
| C1 | Mission Control: Station in Motion (2025) | https://www.nasa.gov/podcasts/houston-we-have-a-podcast/mission-control-station-in-motion/ | ADCO, TOPO, SPARTAN, movimento e energia da ISS |
| C2 | Artemis II: The Crew (2026) | https://www.nasa.gov/podcasts/houston-we-have-a-podcast/artemis-ii-the-crew/ | Apresentadores, tripulação internacional, relação Artemis I/II |

## Verificações incorporadas

- Cada atividade: 4 questões autorais com alternativas únicas, gabarito, explicação e tarefas antes/durante/depois.
- Correção explícita somente após quatro respostas válidas; alternativas corretas balanceadas entre posições A–D (6 em cada posição ao todo).
- Três campos livres (hipótese, evidência, síntese) e campo de notas, salvos em `state.writing` com prefixo `archive:` e incluídos no backup JSON. Não são enviados para NASA.
- Os IDs das 13 obras da v0.31 e todos os IDs das 87 unidades inglesas e 31 francesas permanecem idênticos.
- `node tools/nasa-listening-smoke.mjs`; `node tools/open-archive-smoke.mjs`; `python tools/e2e-open-archive-dom.py` em Chromium.

## Pendências pedagógicas e de operação

1. Revisar por um professor o nível, a dificuldade e os distratores de cada áudio.
2. Conferir no player oficial que o trecho selecionado está audível, com ou sem restrição geográfica, e registrar timecodes; o teste automatizado **não escutou** os episódios.
3. Ampliar o acervo com conversas naturais de diferentes origens regionais e situações cotidianas, evitando concentrar o curso em conteúdo espacial norte-americano.
4. Testar offline/online, links externos e leitor de tela no navegador de celular real; sem homologação CEFR ou autorização adicional para cópia de arquivos.
