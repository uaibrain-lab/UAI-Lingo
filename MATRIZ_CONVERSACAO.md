# Conversação guiada — matriz pedagógica (v0.20.0)

Cada cenário tem **três turnos autorais** de interlocução, uma situação contextualizada, objetivo comunicativo e sugestões de expressões. O estudante ouve o interlocutor (síntese de voz), produz texto ou dita a resposta, salva e compara com uma referência. Essa comparação **não é nota de fala ou de gramática**: o sistema só identifica pistas lexicais, que podem deixar passar respostas igualmente válidas.

| Nível | Situação 1 | Situação 2 | Competências observadas |
|---|---|---|---|
| A1 | Primeiro encontro | Na cafeteria | Saudações, apresentação, pedidos, agradecimento |
| A2 | Mudança de planos | Um convite | Reformulação de horários, justificativas e coordenação simples |
| B1 | Resolvendo um problema | Um relato inesperado | Narrativa de acontecimentos e decisões, prioridades |
| B2 | Debate de trabalho | Notícia controversa | Posição fundamentada, objeções, limites causais |
| C1 | Negociação diplomática | Uma reportagem ambígua | Nuances, moderação, enquadramento de evidências |
| C2 | Uma escolha ética difícil | O que ficou implícito | Síntese de tensões, retórica, ironia e inferência |

## Regras do motor

- A resposta é livre, não se limita ao exemplo; o exemplo aparece **depois** do salvamento, para evitar revelar uma resposta antes do treino.
- O botão do microfone usa a API de reconhecimento do **navegador**, que pode não existir, depender de rede, exigir HTTPS ou interpretar incorretamente a fala. A alternativa escrita permanece sempre disponível.
- Os registros ficam no navegador, fazem parte da exportação de backup, não concedem XP, não desbloqueiam níveis, não são enviados automaticamente a uma IA e **não são sincronizados no Firestore atual**.
- Atividades guiadas não substituem conversa espontânea, escuta autêntica ou correção especializada. Continuar desenvolvendo essas competências permanece prioritário.

## Extensão v0.20 — trajetórias alternativas

Após o primeiro turno, há dois percursos editoriais: conversa original e situação inesperada. Em cada uma das 12 situações, **as duas falas posteriores e suas tarefas, dicas e respostas-modelo mudam** conforme a escolha. Os percursos são roteiros curados, não diálogos com geração automática ou classificação de intenção. Um caminho já salvo é preservado. Trocar o caminho após responder aos turnos 2–3 solicita confirmação antes de apagar essas respostas, preservando a primeira.

A autorrevisão apresenta três questões de controle por turno, ajustadas ao nível do estudante. São nove seleções possíveis ao longo da conversa, sem notas, XP ou conclusões automáticas. Respostas, direção e seleção do checklist podem ser exportadas no backup. A gravação de voz funciona apenas em navegadores compatíveis com MediaRecorder, mediante consentimento e contexto seguro; o arquivo é temporário, não transmitido nem incluído no backup.
