# Acervo livre e proveniência — v0.31.0

Verificação editorial em 17/10/2026. **Esta não é uma declaração jurídica definitiva.** A autorização para disponibilizar um link não implica automaticamente autorização para copiar, armazenar, transmitir ou modificar o arquivo que está na fonte. Licenças e restrições podem variar por país e por componente (texto original, edição revisada, tradução, gravação, interpretação, trilha sonora, fotografia).

## Regras da curadoria

1. Nunca classificar como livre por estar no YouTube, ter muitos anos, ser gratuito, estar no Internet Archive ou não ter recebido reclamação.
2. Cadastrar fonte primária e URL de direitos **por item**, identificando titular/autor e tipo de autorização.
3. Usar apenas o original antigo de textos literários de autores falecidos há mais de 70 anos. Sem versões traduzidas/ilustradas modernas ou adaptações recentes. O Project Gutenberg declara domínio público *nos EUA*; verificar jurisdição aplicável antes de reproduzir.
4. Os trechos embutidos são curtos; perguntas, interpretações e tarefas são autorais. O texto integral fica na fonte externa.
5. Gravações, músicas e filmes **não** são copiados para o ZIP nem para o Firebase. Aparecem como links em nova aba, com aviso de conexão externa.
6. Separar filmes mudos de gravações narradas: o aluno não recebe uma falsa atividade de listening de um filme silencioso.
7. Toda eventual cópia futura terá revisão de direitos **da composição e da gravação/execução**, suporte a atribuição CC quando aplicável, registro de autoria e data, e conferência em Brasil e outros mercados pretendidos.
8. Se o item perder o acesso ou houver dúvida de licença, retirá-lo do catálogo até revisão. Não automatizar espelhamento ou downloads.

## Fontes do acervo integrado

| ID | Tipo e nível | Fonte oficial | Status observado | Modo de uso atual |
|---|---|---|---|---|
| `alice-bank` | Texto A2, Lewis Carroll (1898†) | https://www.gutenberg.org/ebooks/11 | Project Gutenberg: domínio público nos EUA | Trecho curto + duas questões |
| `dickens-marley` | Texto B1, Charles Dickens (1870†) | https://www.gutenberg.org/ebooks/46 | Project Gutenberg: domínio público nos EUA | Trecho curto + duas questões |
| `austen-opening` | Texto B2, Jane Austen (1817†) | https://www.gutenberg.org/ebooks/1342 | Project Gutenberg: domínio público nos EUA | Trecho curto + duas questões |
| `holmes-woman` | Texto C1, Conan Doyle (1930†) | https://www.gutenberg.org/ebooks/1661 | Project Gutenberg: domínio público nos EUA | Trecho curto + duas questões |
| `shelley-letter` | Texto C2, Mary Shelley (1851†) | https://www.gutenberg.org/ebooks/84 | Project Gutenberg: domínio público nos EUA | Trecho curto + duas questões |
| `librivox-alice` | Audiolivro A2 | https://librivox.org/alices-adventures-in-wonderland-by-lewis-carroll/ | LibriVox declara seus áudios PD nos EUA | Link, sem cópia |
| `librivox-dickens` | Audiolivro B1 | https://librivox.org/a-christmas-carol-by-charles-dickens/ | LibriVox declara seus áudios PD nos EUA | Link, sem cópia |
| `librivox-holmes` | Audiolivro C1 | https://librivox.org/the-adventures-of-sherlock-holmes/ | LibriVox declara seus áudios PD nos EUA | Link, sem cópia |
| `loc-market` | Filme mudo B1 | https://www.loc.gov/item/00694408 | Library of Congress declara a coleção 1897–1916 PD | Link, descrição visual |
| `loc-quake` | Filme mudo B2 | https://www.loc.gov/item/00694432/ | Biblioteca declara coleção PD | Link, relato histórico |
| `loc-tamalpais` | Filme mudo A2 | https://www.loc.gov/item/00694422 | Biblioteca declara coleção PD | Link, descrição visual |
| `navy-anthem` | Música vocal B1 | https://commons.wikimedia.org/wiki/File:%22The_Star-Spangled_Banner%22_-_Solo_vocalist_-_U.S._Navy_Band.oga | Commons identifica letra/composição/performance como PD nos EUA | Link, escuta e análise de símbolos |
| `marine-band` | Música instrumental A2 | https://commons.wikimedia.org/wiki/File:The_Star-Spangled_Banner_(USMC_Band).ogg | Commons identifica composição/performance oficial como PD nos EUA | Link, comparação instrumental-vocal |

† Ano da morte do autor, não o ano de publicação. Todos os textos são do original em inglês, não de traduções contemporâneas.

### Fonte excluída após verificação

O audiobook do Project Gutenberg nº 9551 foi **recusado**, embora o texto de Sherlock Holmes seja antigo, porque sua ficha própria declara **“Copyrighted. Read the copyright notice inside this book for details.”** Usamos em seu lugar uma gravação do LibriVox cuja política de disponibilização é explícita. Isso mostra por que a licença do texto não cobre automaticamente o áudio.

## Contexto jurídico e operacional

- Brasil: Lei nº 9.610/1998, art. 41, prazo geral de 70 anos contados de 1º de janeiro do ano subsequente à morte do autor; art. 44 rege proteção de obras audiovisuais e fotográficas. Fontes: https://www.planalto.gov.br/ccivil_03/leis/l9610.htm e https://www2.camara.leg.br/legin/fed/lei/1998/lei-9610-19-fevereiro-1998-365399-normaatualizada-pl.html
- Library of Congress: as coleções variam; filmes disponíveis para assistir **não** são todos livres para reutilização. A coleção selecionada de filmes históricos de San Francisco tem declaração explícita de PD: https://www.loc.gov/item/2006572568/
- LibriVox: política de domínio público **nos EUA**, com aviso sobre outros países: https://librivox.org/pages/public-domain/
- Musopen e outros sites não garantem automaticamente o domínio público de todo arquivo, mesmo que um catálogo permita download: https://musopen.org/faq/
- O acervo não copia/redistribui gravações, letras ou trilhas. `media-src` na CSP permanece restrito a recursos locais/blob, não aos acervos externos.

## Fluxo para ampliar o catálogo com segurança

Cadastrar item → conferir licenciamento original, versão e país → registrar autoria e fonte → aprovar modo (trecho, link, embed autorizado, arquivo local) → criar atividade autoral → revisão factual/pedagógica → testes de link e licença → registrar data de verificação → disponibilizar no site.

**Pendentes:** verificação jurídica formal por mercado, testes de acessibilidade e de dispositivos reais, acompanhamento de links externos e parcerias para vozes/entrevistas espontâneas com permissão escrita específica.
