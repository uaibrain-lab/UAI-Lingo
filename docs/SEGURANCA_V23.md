# Registro de segurança e limitações — v0.23.0

Este registro não é certificação de segurança. É uma relação de mudanças verificáveis.

| Achado | Tratamento | Situação |
|---|---|---|
| `validateCourse` sem `unit.level`/`theory` | Exige A1–C2, teoria válida e limite de tamanho | Corrigido e testado em Node |
| Leitor de tela lendo francês em português | `lang=fr-FR` em exemplos e passagens; UI portuguesa conserva pt-BR | Corrigido em trechos principais; auditoria WCAG pendente |
| Abas inglesas com francês ativo | Abas inglesas ocultas para francês, que mantém aula/prática TTS fr-FR | Corrigido; bibliotecas francófonas pendentes |
| Ausência de CSP | Headers Firebase com CSP, `object-src none`, frame YouTube limitado | Implementado; teste Hosting pendente |
| 35 módulos estáticos | Plano de build e carregamento sob demanda | Pendente |
| Persistência regrava curso sempre | IndexedDB v2: store de cursos separada, write com marcação de alteração | Implementado; E2E migração pendente |
| `skipWaiting`/`clients.claim` e rewrite global | Sem ativação forçada, recursos do cache ativo, sem rewrite global | Implementado; testes multiaba pendentes |
| JS difícil de manter | Separação dos módulos e build reprodutível planejados | Pendente |
| Falta E2E real | Esqueleto Playwright opcional incluído | Execução real pendente |
| XP e provas manipuláveis | Mantidos como gamificação, sem certificados | Risco conhecido, sem solução no Spark puramente cliente |
| Firestore reviews sem limite | Revisões remotas compactadas e limite de bytes total | Proteção no cliente, migração remota robusta pendente |

**Observação CSP:** a política permite `style-src unsafe-inline` porque a interface utiliza atributos `style` dinâmicos. A remoção dessa exceção depende da refatoração de estilos. A política foi definida em `firebase.json` e não é aplicada automaticamente pelo servidor Python local.
