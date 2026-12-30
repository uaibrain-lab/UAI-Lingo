# Ligar o Tutor online (Gemini, de graça)

Com isto, o Tutor responde pelo Gemini, a IA do Google, sempre que houver internet. Ninguém precisa baixar
nada no aparelho. Sem internet, ou quando a cota grátis do dia acabar, o Tutor usa a IA do aparelho (se a
pessoa a tiver baixado pelo menu ⋯) ou avisa numa linha e continua funcionando com as respostas das lições.

Custa zero: o projeto fica no plano **Spark** (sem cartão) e usa a **Gemini Developer API** no nível gratuito.
Leva uns 20 minutos. Você só mexe em páginas do Google; o código já está pronto.

## 1. Criar o projeto (pule se já existir)

1. Abra https://console.firebase.google.com e clique em **Criar projeto**. Nome: Fale Fácil.
2. O Google Analytics pode ficar desligado.
3. No projeto, clique no ícone **</>** (Web) para registrar o app. Apelido: Fale Fácil.
4. Aparece um bloco `firebaseConfig = { apiKey: ..., authDomain: ..., projectId: ..., appId: ... }`.
   Esses valores são públicos (vão no site de qualquer jeito). Guarde a página aberta.

## 2. Ligar a IA

1. No menu da esquerda, procure **AI Logic** (às vezes fica dentro de "Criação" ou "Build").
2. Clique em **Começar** e escolha **Gemini Developer API** (a opção sem cobrança). Não escolha a outra
   (Vertex AI / Agent Platform), que pede o plano pago.
3. Confirme. O Firebase cria sozinho a chave da IA; ela **não** vai para o app nem para o GitHub.

## 3. Ligar o App Check (obrigatório para a IA)

Sem o App Check, quem copiasse a configuração pública poderia gastar a cota grátis do app. Por isso o Tutor
online só liga quando há chave do App Check.

1. Siga os passos 1 e 2 de `docs/APP_CHECK.md` (criar a chave do reCAPTCHA v3 e registrá-la no Firebase).
2. Ainda no App Check, na parte das APIs, ative a proteção (**Aplicar** / **Enforce**) em **Firebase AI Logic**
   logo de uma vez. Aqui não precisa esperar: nenhuma versão antiga do app usa a IA online.

## 4. Mandar a configuração

Mande para o Claude os valores `apiKey`, `authDomain`, `projectId`, `appId` (passo 1) e a **chave do site**
do reCAPTCHA (nunca a chave secreta). Ele cola em `firebase-config.js`, assim:

```js
window.UAIBRAIN_LINGUAS_FIREBASE_CONFIG = {
  apiKey: "...", authDomain: "seu-projeto.firebaseapp.com",
  projectId: "seu-projeto", appId: "...",
  appCheckSiteKey: "...",
  appCheckProvider: "enterprise"   // só se a chave for do reCAPTCHA Enterprise
};
```

O Tutor online passa a funcionar quando o site for publicado, e publicar continua sendo decisão sua.

## Situação em 30/12/2026

Projeto `falefacil` no Spark, Gemini Developer API ativada, chave do reCAPTCHA Enterprise já no app
(`appCheckProvider: "enterprise"`). Falta salvar o registro no App Check e ligar a proteção de Firebase AI Logic.
Tire `localhost` dos domínios da chave antes de publicar: com ele, qualquer pessoa poderia rodar o app no próprio
computador e gastar a cota grátis.

## O que saber antes de publicar

- **Dados:** no nível gratuito, o Google pode usar as mensagens enviadas ao Gemini para melhorar seus
  produtos, e pessoas da equipe do Google podem lê-las (sem ligação com a conta). O Tutor avisa isso numa
  linha abaixo do campo de texto e pede para não escrever dados pessoais. Termos:
  https://ai.google.dev/gemini-api/terms
- **Idade:** os termos do Gemini pedem 18 anos ou mais e proíbem apps feitos para menores de 18. Se o app
  for divulgado para escolas ou adolescentes, a IA online não pode ser usada nesse público.
- **Europa e Reino Unido:** no plano gratuito, o Gemini não atende o Espaço Econômico Europeu, a Suíça e o
  Reino Unido. O app não sabe o país, então usa o fuso horário do aparelho: nessas regiões o Tutor fica só com a
  IA do aparelho e as respostas das lições.
- **Cota:** o nível gratuito tem limite de pedidos por minuto e por dia. Quando acaba, o Tutor avisa e segue
  com a IA do aparelho ou as respostas das lições; no dia seguinte volta sozinho.
- **Modelo:** o padrão é `gemini-3.5-flash-lite`, o mais leve indicado na documentação do Firebase. Para trocar,
  acrescente `aiModel: "nome-do-modelo"` na configuração. Para desligar a IA online sem mexer no resto,
  acrescente `aiTutor: false`.
