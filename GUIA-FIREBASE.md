# Guia de configuração — Módulo 1 (contas)

**Fase 8.** Faça os passos **na ordem**. Cada passo termina com uma verificação.
Os menus do Firebase e do Cloudinary mudam de nome de vez em quando; se algo estiver com outro nome, procure o equivalente.
Dica: o console do Firebase é bem mais fácil no computador, mas funciona no celular (use "Versão para computador" do navegador).

---

## Passo 0 — Arquivos no GitHub

Todos na **raiz** do repositório (sem pastas). **Novos:**
`conta.html`, `conta.css`, `conta-tela.js`, `conta-logica.js`, `conta-config.js`, `conta-firebase.js`, `conta-validacao.js`, `conta-cloudinary.js`, `identidade.js`, `firestore.rules`, `GUIA-FIREBASE.md`.

**Substituem os de mesmo nome:** `index.html`, `portal.html`, `painel.html`, `site.js`, `INTEGRACOES.md`.

✔ Verificação: abra `.../conta.html`. Deve aparecer "Firebase ainda não configurado". Isso é o esperado nesta etapa.

---

## Passo 1 — Criar o projeto no Firebase

1. Entre em **console.firebase.google.com** com sua conta Google.
2. **Criar um projeto** → escolha um nome (ex.: `consultorio-nutri`).
3. Google Analytics: pode **desativar** (coleta menos dados).
4. Aguarde a criação.

## Passo 2 — Registrar o app da Web e copiar a configuração

1. Na tela inicial do projeto, clique no ícone **`</>` (Web)**.
2. Apelido: `site`. **Não** marque "Firebase Hosting". Clique em **Registrar app**.
3. Aparece um bloco `const firebaseConfig = { ... }`. Copie os valores.
4. No GitHub, edite **`conta-config.js`** e cole cada valor entre as aspas de `FIREBASE_CONFIG` (`apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`).

Esses valores **não são segredos**. A proteção está nas regras (Passo 7).

✔ Verificação: ao abrir `conta.html`, agora aparece a tela de Entrar / Criar conta.

## Passo 3 — Ativar os métodos de login

**Build → Authentication → Começar → Método de login**

1. **E-mail/senha**: ativar (deixe "Link por e-mail" desativado). Salvar.
2. **Google**: ativar, escolher o **e-mail de suporte** do projeto. Salvar.

## Passo 4 — Autorizar o endereço do seu site

**Authentication → Configurações → Domínios autorizados → Adicionar domínio**

Adicione: `taiuanoliveira.github.io` (só o domínio, sem `https://` e sem `/Nutritaiuan`).

Sem isso, o login com Google dá erro de "domínio não autorizado".

## Passo 5 — E-mails em português

**Authentication → Modelos** (ou "Templates") → "Verificação de endereço de e-mail" → ícone de lápis → idioma **Português (Brasil)**. Faça o mesmo em "Redefinição de senha". Aproveite para trocar o nome do remetente para o nome do projeto.

## Passo 6 — Criar o banco de dados (Firestore)

**Build → Firestore Database → Criar banco de dados**

1. ID do banco: deixe `(default)`.
2. **Local: `southamerica-east1` (São Paulo).** ⚠️ **Não dá para mudar depois.**
3. Modo: **Produção** (começa fechado; as regras do próximo passo liberam o necessário).

## Passo 7 — Publicar as regras de segurança

1. Firestore → aba **Regras**.
2. Apague tudo e cole **todo** o conteúdo do arquivo `firestore.rules`.
3. Clique em **Publicar**.

## Passo 8 — Criar o contador de pacientes (obrigatório)

O contador gera os números permanentes (PAC-000001, PAC-000002…). Sem ele, o cadastro falha.

Firestore → aba **Dados** → **Iniciar coleção**:
- ID da coleção: `meta`
- ID do documento: `contadorPacientes`
- Campo: `ultimo` · tipo **número** · valor `0`

✔ Verificação: o campo deve aparecer como `ultimo: 0` (número, não texto).

## Passo 9 — Cloudinary (fotos)

1. No painel do Cloudinary, anote o **Cloud name**.
2. **Settings → Upload → Upload presets → Add upload preset**:
   - Signing mode: **Unsigned**
   - Folder: `perfil`
   - Allowed formats: `jpg, png, webp`
   - Salve e anote o **nome do preset**.
3. No GitHub, edite `conta-config.js` e preencha `CLOUDINARY.cloudName` e `CLOUDINARY.uploadPreset`.

⚠️ Limitações importantes:
- Upload "unsigned" significa que quem souber o nome do preset pode enviar imagens para a sua conta (consome a cota gratuita). Por isso, o preset só aceita imagens e vai para uma pasta própria. Quando houver servidor, trocamos por upload assinado.
- **Não use o Cloudinary para exames e documentos de saúde.** Os links são públicos. Esses arquivos precisarão de armazenamento privado em um módulo futuro.

## Passo 10 — Proteger a chave do navegador (recomendado)

1. Abra **console.cloud.google.com** → seu projeto → **APIs e serviços → Credenciais**.
2. Abra a chave **"Browser key"** (criada pelo Firebase).
3. **Restrições de aplicativo → Sites** → adicione `https://taiuanoliveira.github.io/*`.
4. Salve.

Isso impede que outros sites usem a sua chave.

---

## Passo 11 — Teste completo (nesta ordem)

1. `conta.html` → **Criar conta** com e-mail e senha, nome completo e WhatsApp.
2. Abra o e-mail de confirmação e clique no link. Volte à página (ela detecta sozinha em até 5 segundos, ou clique em "Já confirmei").
3. Deve aparecer sua conta com **PAC-000001**.
4. No Firestore → `users` → seu documento: confira `nome`, `whatsapp` (formato `+5575…`), `numero: 1`, `papel: paciente`. Em `meta/contadorPacientes`, `ultimo` deve ser `1`.
5. Saia e entre de novo (e-mail/senha).
6. Saia e use **Continuar com o Google** com **outra** conta Google: ela deve pedir nome completo e WhatsApp e receber **PAC-000002**.
7. Edite nome e WhatsApp e salve. Envie uma foto.

## Passo 12 — Tornar-se profissional

Por segurança, ninguém vira "profissional" pelo site. Para você:
1. Crie sua conta normalmente (vira paciente).
2. Firestore → `users` → seu documento → altere o campo `papel` de `paciente` para `profissional`.
3. Recarregue `conta.html`: aparece o botão "Painel".

---

## Teste das regras (Simulador do Firebase)

Firestore → Regras → **Simulador de regras** (Rules Playground). Rode estes cenários; **todos** os "Negado" devem ser negados:

| Operação | Autenticado como | Caminho | Esperado |
|---|---|---|---|
| get | paciente A | `/users/UID_DO_PACIENTE_A` | Permitido |
| get | paciente A | `/users/UID_DO_PACIENTE_B` | **Negado** |
| list | paciente A | `/users` | **Negado** |
| update (mudar `papel`) | paciente A | `/users/UID_A` | **Negado** |
| update (mudar só `nome` e `atualizadoEm`) | paciente A | `/users/UID_A` | Permitido |
| delete | qualquer um | `/users/UID_A` | **Negado** |
| get | sem login | `/users/UID_A` | **Negado** |
| qualquer | qualquer | `/outra/coisa` | **Negado** |

---

## Erros comuns

| Mensagem na tela | Causa | Solução |
|---|---|---|
| "endereço do site não está autorizado" | Passo 4 | Adicionar `taiuanoliveira.github.io` |
| "método de entrada não está ativado" | Passo 3 | Ativar E-mail/senha e Google |
| "Sem permissão…" ao concluir cadastro | Regras não publicadas, ou e-mail ainda não confirmado | Passo 7 / confirmar e-mail e tentar de novo |
| "contador de pacientes não foi criado" | Passo 8 | Criar `meta/contadorPacientes` com `ultimo = 0` (número) |
| Tela fica em "Carregando" | `conta-config.js` com valor errado | Recopiar a configuração do Passo 2 |
| E-mail de confirmação não chega | Spam, ou limite de envios | Conferir spam; esperar e usar "Reenviar" |
| Foto não envia | Preset não é Unsigned, ou nome errado | Revisar o Passo 9 |

## Custos e limites

O plano gratuito do Firebase (Spark) cobre bem a fase de testes e o início. **Não** troque para o plano pago (Blaze) sem necessidade: ele é o que permite cobrança por uso. Confira as cotas atuais no console antes de crescer.

## LGPD — o que já está feito e o que falta

- Já feito: banco na região de São Paulo, só os dados necessários (nome, WhatsApp, e-mail), consentimento registrado com data e versão, acesso restrito por regras, sem exclusão pelo navegador.
- Falta antes de uso real: **política de privacidade e termos** (texto jurídico), procedimento para pedidos de acesso/exclusão de dados, e revisão jurídica. O texto de consentimento na tela é provisório.
