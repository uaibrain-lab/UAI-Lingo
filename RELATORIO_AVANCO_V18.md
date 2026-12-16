# Relatório técnico — UaiBrain Línguas v0.18.0

## Entrega

- Base: v0.17.0 (87 unidades, 175 lições, 1.214 exercícios).
- Nova implementação: `capstone-labs.js` com 17 oficinas autorais nas unidades que ainda tinham uma aula.
- Cada oficina: teoria original, 3 exemplos traduzidos, erro comum, produção orientada, leitura contextualizada, diálogo sintetizado, atividades de fala e escrita.
- São **119 novas atividades de prática** (17 × 7) e **68 novas questões independentes de superteste** (17 × 4), além dos itens de nivelamento correspondentes.
- Os textos e diálogos das provas são distintos dos usados na prática; mantidos os IDs das aulas e das questões anteriores.
- O cache PWA inclui o novo módulo e tem nova versão, `uaibrain-linguas-v18a`.

## Métricas

| Medida | v0.17.0 | v0.18.0 |
|---|---:|---:|
| Unidades | 87 | 87 |
| Lições | 175 | 192 |
| Exercícios práticos | 1.214 | 1.333 |
| Unidades com ≥2 lições | 70 | 87 |
| Cobertura estrutural de ≥2 lições | 80,5% | 100% |
| Unidades com banco independente | 87 | 87 |
| Suítes automatizadas | 19 | 20 |

A **porcentagem de conclusão pedagógica A1–C2 continua indeterminada**. Duas lições por unidade é uma meta de estrutura, não demonstra proficiência nem substitui qualidade editorial, escuta autêntica e avaliação oral.

## Verificações

- As 20 suítes automatizadas passaram, incluindo nova suíte de integridade das 17 oficinas.
- IDs únicos de questões, respostas válidas, opções sem duplicatas, provas cobrindo todas as lições, conteúdos de prova não repetidos da prática e compatibilidade de dispensas anteriores.
- Validada a disponibilidade por HTTP dos arquivos essenciais e a integridade do ZIP.
- **Ainda pendente:** revisão humana linguística das novas questões; validação visual e microfone em Android/iPhone, testes com alunos; segurança da sincronização remota e homologação do Firebase.

## Próximos passos prioritários

Aprofundar leitura e áudio reais, escrever e falar com rubricas honestas, calibrar testes e fazer testes físicos em celular. Francês é o próximo idioma, mas não foi iniciado. UaiBrain principal inalterado. Nenhum deploy.
