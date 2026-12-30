# Ligar o App Check

Reduz o abuso da cota por scripts fora do site. Passos no console, só se o projeto Firebase existir.

1. Crie uma chave reCAPTCHA v3 para o domínio do site (https://www.google.com/recaptcha/admin).
2. Console do Firebase → App Check → registre o app Web com a chave secreta.
3. Coloque a chave **de site** em `appCheckSiteKey` no `firebase-config.js` e publique.
4. Acompanhe as métricas do App Check por alguns dias.
5. Só então ative **Enforce** para Firestore e Authentication. Ativar antes derruba quem ainda usa a versão antiga.
