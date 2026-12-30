# Situação atual — v0.37.0 (17/10/2026)

**Francês A1–C2 está disponível como curso complementar com 31 unidades, 93 lições, 651 exercícios e agora 24 oficinas adicionais (12 diálogos guiados de três turnos + 12 propostas de escrita).** A redação histórica abaixo foi feita durante o planejamento da v0.11–v0.25 e permanece registrada por rastreabilidade; seus avisos de indisponibilidade não representam o estado atual do software. A v0.37 ainda não tem homologação linguística humana, materiais auditivos humanos de todo o mundo francófono ou certificação.

Veja `RELATORIO_AVANCO_V37.md` e `MATRIZ_HOMOLOGACAO_FRANCES.md`.

---

# Atualização v0.25.0 — francês complementar A1–C2

O curso recebido **já contém todos os seis níveis**: A1 6 unidades/18 aulas, A2 6/18, B1 6/18, B2 5/15, C1 4/12 e C2 4/12. Total: 31 unidades, 93 lições e 651 exercícios. Na v0.25.0 a estrutura integral está acessível, embora sem revisão docente, conteúdo de avaliação independente nem garantia de certificação. O inglês continua prioritário.

O ID `fr-pt-a1` foi mantido propositalmente, apesar do sufixo histórico A1, para não perder o progresso das versões anteriores.

---

# Próximo curso: francês para falantes de português

**Decisão de produto:** após consolidar e validar o inglês, o próximo idioma da plataforma será o **francês**. Este documento define preparação técnica e pedagógica; **não anuncia um curso de francês pronto ou disponível**.

## Identidade do curso

- ID sugerido: `fr-pt-a1`, distinto de `en-pt-a1`.
- Idioma de ensino: francês (`locale: fr-FR`), explicações e interface inicialmente em português do Brasil.
- Progressão A1, A2, B1, B2, C1 e C2 do CEFR, com escuta, leitura, escrita, interação e compreensão de fala real.
- Pacote de conteúdo separado do motor; nenhum progresso ou XP do inglês deve ser reinterpretado como progresso em francês.
- Teoria específica para gênero gramatical, artigos, liaison, *élision*, tempos verbais, pronomes, registros, negação e variação francófona.

## Preparação implementada na v0.11.0

- O motor de pontuação passou a receber o `locale` do curso. A comparação francesa preserva diacríticos relevantes: `ou` não é a mesma resposta que `où`, nem `a` que `à`.
- As telas iniciais de diagnóstico e seleção usam o nome do idioma ativo nos principais títulos, em vez de fixar “inglês”.
- O editor já permite `fr-FR` e cursos locais com IDs independentes. **Isso não equivale à produção de um curso francês.**
- A busca de lições usa metadados da unidade e da aula, tornando-se reutilizável com futuros pacotes de conteúdo.

## Checklist antes de disponibilizar francês

1. Definir matriz de competências e sequência de tópicos A1–C2 para falantes de português.
2. Produzir conteúdo original, exemplificação e avaliações independentes; não usar traduções mecânicas do inglês como currículo.
3. Validar TTS e microfone `fr-FR` em Android Chrome e Safari iOS; oferecer respostas alternativas quando a transcrição não estiver disponível.
4. Revisar homófonos, acentos, contrações e múltiplas respostas legítimas com professor(a) de francês.
5. Adicionar materiais francófonos autorizados, com fontes verificáveis e reprodução incorporada nos termos permitidos.
6. Testar persistência, isolamento por curso, importação e exportação do progresso.
7. Liberar somente após revisão pedagógica e testes de acessibilidade/mobile, sem interferir no inglês.

**Infraestrutura:** manter Firebase Spark quando publicado com autorização, sem APIs de inferência pagas. Mídias de terceiros continuarão externas e poderão depender de internet.
