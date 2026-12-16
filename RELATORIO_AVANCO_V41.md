# Entrega UaiBrain Línguas v0.41.0 — 17/10/2026

**Natureza do produto:** UaiBrain Línguas é aplicativo independente, desvinculado do Firebase do UaiBrain principal. **Nenhum deploy realizado.** Configuração Firebase real não informada; o pacote inicia em modo visitante/offline, com login remoto indisponível até configuração.

## Desenvolvimento do francês — estimativas editoriais

| Dimensão | v0.40 | v0.41 | Meta | Peso |
|---|---:|---:|---|---:|
| Currículo-base | 100% | 100% | 31 unidades, 93 lições, 651 exercícios | 30% |
| Conversação e escrita | 100% | 100% | 48 oficinas (24+24) | 20% |
| Escuta, música e vídeo | 46% | **71%** | 17/24 materiais | 20% |
| Fonética e teoria | 100% | 100% | 24/24 oficinas | 10% |
| Validação técnica integrada | 60% | 60% | 3/5 etapas editoriais | 10% |
| Revisão pedagógica humana | 0% | 0% | 0 validações externas | 10% |
| **Total ponderado** | **75%** | **80%** | Aproximação editorial, não proficiência | **100%** |

Cálculo atual: 0,30×100 + 0,20×100 + 0,20×(17/24×100) + 0,10×100 + 0,10×60 + 0,10×0 = **80,17%**, arredondado para **80%**. Não indica que francês já é tão profundo quanto inglês: **651 exercícios curriculares franceses vs. 1.333 ingleses**, abrangência de testes e avaliações pedagógicas ainda não equivalentes. Nenhuma homologação linguística por professor.

## Conteúdo pedagógico produzido

- **6 atividades oficiais TV5MONDE** novas (uma A1, duas A2 e três B1), com vídeos e músicas acessados somente por links oficiais externos. Total francês: **17 atividades externas** (antes 11).
- Para cada novo material, autoria própria de: conceito teórico explícito; explicação linguística; contraste que previne falso cognato/generalização; prática de aplicação; três roteiros de escuta em etapas com checagem de evidências.
- Não foram copiadas letras, áudios, vídeos, transcrições nem exercícios de terceiros. Não foram inventadas vozes ou sotaques. Fontes e licenças em `FONTES_MUSICA_FRANCES_V41.md`.
- A navegação permanece **conteúdo → teoria opcional → questões de compreensão**; notas escritas e evidências persistem offline.
- Cursos-base de inglês e francês preservados e arquivos de conteúdo permanecem inalterados (com exceção das novas bibliotecas e testes).

## Infraestrutura independente preparada

- Configuração pública do Firebase isolada pela variável `window.UAIBRAIN_LINGUAS_FIREBASE_CONFIG`, **null por padrão** para não reutilizar credenciais do UaiBrain principal.
- Login com Google, e-mail/senha, criação de conta e recuperação de senha; funcionalidades entram em operação só depois de configurar Auth no projeto Firebase independente.
- `firestore.rules` com isolamento por UID; sincronização manual de sessões, revisões, domínio, dispensas e marcações de vídeos, e até 400 anotações/revisões escritas via oito blocos. Histórico corrente de até 500 sessões em oito blocos remotos adicionais, preservando a estrutura antiga de 180 no documento principal para compatibilidade.
- Cópias de entradas textuais em conflito usam prefixo `recovered:` no backup em vez de descartar texto. Uma conta não absorve automaticamente dados marcados com UID diferente; o usuário vincula conscientemente os dados locais da primeira vez.
- Cursos personalizados importados e gravações pessoais não são enviados ao Firebase nesta versão. Sem automação periódica de sync: usuário solicita **Sincronizar agora**; há recuperação na retomada de sessão já vinculada, mas **a sincronização em duas direções, o comportamento concorrente e as regras não foram testados em Firestore Emulator/produção**.
- Mudança de domínio não migra IndexedDB: **exportar backup no endereço antigo e restaurá-lo no novo** é obrigatório. Sem capacidade de sincronizar enquanto Firebase não for configurado.

## Evidência técnica local

- **46/46 suítes Node aprovadas**, incluindo a nova `tools/account-sync-smoke.mjs`.
- **106 arquivos JS/MJS** sem erro de sintaxe.
- **53/53 recursos de pré-cache** presentes.
- `node tools/build-course-packs.mjs --check`: **13 artefatos determinísticos preservados (12 pacotes)**.
- Chromium DOM, viewport 390 px: franceses 17 recursos/24 sons, oficinas 24 conversas+24 escritas, ordem conteúdo/pergunta/resposta em inglês/francês e acervo inglês. Testes utilizam módulos simulados e não são E2E Firebase.
- Regras Firestore verificadas por teste de contrato/texto **somente** — sem execução real no Emulator; NÃO declarar regras homologadas.
- Provas não realizadas: autenticação Google/e-mail real, Firebase Emulator multiusuário, login remoto, regras com solicitações reais, sincronização entre dispositivos, HTTPS/CSP/SW/IndexedDB em conjunto, celular físico, revisão docente, disponibilidade real de reprodução por região.

## Arquivos principais

- `account-sync-model.js`, `firebase-sync.js`, `firebase-config.js`, `firestore.rules`, `firebase.json`.
- `francais-escuta.js`, `app.js`, `styles.css`, `sw.js`.
- `FIREBASE_INDEPENDENTE_V41.md`, `FONTES_MUSICA_FRANCES_V41.md`.
- `tools/account-sync-smoke.mjs`, `tools/e2e-french-listening-dom.py`.

**Operação e custos:** Plano Spark sem cartão pode funcionar sem cobrança dentro das cotas e limites de serviço. Não há garantia de uso ilimitado. Sem Firebase configurado, recursos educacionais locais continuam disponíveis. Nenhuma ação de deploy foi realizada ou autorizada.
