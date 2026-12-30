# Ligar o App Check

O App Check faz o Firebase aceitar pedidos só do site do Fale Fácil, e não de programas feitos para gastar a cota
gratuita. É gratuito. Só faz sentido depois que o projeto Firebase existir e a conta estiver ligada no app.
Hoje `firebase-config.js` ainda está com `null`: o app funciona só no aparelho e nada disto é necessário ainda.

Leva uns 15 minutos. Você só mexe em páginas do Google; a parte do código o Claude faz.

## 1. Criar a chave do reCAPTCHA

1. Abra https://www.google.com/recaptcha/admin e entre com a mesma conta Google do Firebase.
2. Clique em **+** para criar um site.
3. **Rótulo:** Fale Fácil.
4. **Tipo:** reCAPTCHA v3 (o que não mostra quadradinho para clicar).
5. **Domínios:** o endereço do site, sem `https://`. Se o site for do Firebase Hosting, coloque os dois:
   `SEU-PROJETO.web.app` e `SEU-PROJETO.firebaseapp.com`, trocando SEU-PROJETO pelo nome do projeto.
6. Envie. Aparecem duas chaves:
   - **Chave do site:** pode ser pública. É ela que vai para o app.
   - **Chave secreta:** não mande para ninguém nem cole no app. Ela só vai para o console do Firebase.

## 2. Registrar no Firebase

1. Abra https://console.firebase.google.com e escolha o projeto.
2. Procure **App Check** no menu da esquerda (o nome do grupo onde ele fica pode mudar com o tempo).
3. Na aba **Apps**, abra o app da Web, escolha **reCAPTCHA v3**, cole a **chave secreta** e salve.
4. Não ative a proteção ainda (o botão costuma se chamar **Aplicar** ou **Enforce**).

## 3. Pôr a chave do site no app

Mande a **chave do site** para o Claude e peça para colocá-la em `appCheckSiteKey` no `firebase-config.js`.
A partir daí o app manda a prova do App Check junto de cada pedido. Isso só vale depois de publicado, e
publicar continua sendo decisão sua.

## 4. Esperar alguns dias

No App Check, abra a parte das APIs, depois **Cloud Firestore**, e veja o gráfico. Quando quase todos os
pedidos aparecerem como verificados, siga para o passo 5. Se ativar antes, quem ainda está com a versão antiga
do app instalada não consegue salvar na conta até o app se atualizar.

## 5. Ligar a proteção

Na mesma parte das APIs, ative a proteção (**Aplicar** / **Enforce**) em **Cloud Firestore** e em **Authentication**.

Se o Tutor online estiver ligado (`docs/TUTOR_IA.md`), a proteção de **Firebase AI Logic** vai logo no começo, sem esperar.

## Se algo der errado

Desative a proteção no mesmo lugar. O progresso de ninguém se perde: tudo continua salvo nos aparelhos e volta
a ir para a conta assim que a proteção for desligada ou o app se atualizar.
