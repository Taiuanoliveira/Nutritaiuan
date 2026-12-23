# Integrações futuras e modelo de dados

**Projeto:** plataforma digital para futuro consultório de Nutrição
**Status:** protótipo visual. Nenhuma integração está ativa. Nenhum dado real é usado.
**Fase:** 6 (integrações) · atualizado na Fase 8 com as decisões do Módulo 1

---

## 0. Decisões já tomadas (Fase 8)

- **Banco e login:** Firebase (Authentication + Firestore), região São Paulo.
- **Login:** Google e e-mail/senha. Em ambos, nome completo e WhatsApp são obrigatórios.
- **Imagens:** Cloudinary (somente imagens não sensíveis).
- **Segurança:** regras do Firestore em `firestore.rules`.
- **Já implementado:** coleção `users` (perfil, papel, número permanente do paciente) e `meta/contadorPacientes`.

---

## 1. Princípios

1. **O servidor manda.** Horários, status de pagamento e envios são decididos pelo servidor. O navegador só mostra.
2. **Segredos fora do navegador.** Chaves de API (OpenAI, WhatsApp, Google, pagamentos) ficam só em variáveis de ambiente do servidor.
3. **Provedores trocáveis.** O sistema fala com "contratos" (ver `integracoes.js`), não com um fornecedor específico.
4. **Números por código, texto pela IA.** IMC, variações e comparações são calculados por regras fixas. A IA só interpreta dados estruturados.
5. **Nada de decisão clínica automática.** Toda saída de IA é rascunho. Vale somente após validação do profissional.
6. **Dados mínimos.** Envie a cada serviço externo apenas o necessário.
7. **Todo registro pertence a um profissional** (`profissional_id`), para permitir expansão futura sem misturar dados.

---

## 2. Arquitetura recomendada para a versão real

```
Navegador (site, portal, painel)
        │  HTTPS
        ▼
Aplicação web (Next.js + TypeScript)
        │
        ▼
Servidor / funções (regras de negócio, webhooks, agendador)
   │        │         │          │          │
   ▼        ▼         ▼          ▼          ▼
Banco       Imagens   OpenAI   WhatsApp   Pagamentos
Firestore   Cloudinary         Cloud API  Google Calendar/Meet
(Firebase)
```

- **Autenticação:** login com e-mail e senha, com verificação em duas etapas para o profissional.
- **Permissões no banco:** regras do Firestore (já implementadas no Módulo 1). O paciente só lê o próprio perfil.
- **Arquivos** (exames, PDFs, e-books pagos): armazenamento privado com links temporários.
- **Agendador:** uma fila de tarefas programadas (por exemplo, "enviar lembrete às 14h"), que pode ser cancelada.

**Atenção ao servidor:** webhooks de pagamento, agendador de lembretes, WhatsApp e chamadas de IA precisam de código que roda fora do navegador. No Firebase isso é feito com Cloud Functions, que exigem o plano pago (Blaze, com cota gratuita e cartão cadastrado). Alternativas: um servidor próprio ou um serviço serverless de outro provedor. Decida isso antes do módulo de pagamentos.

**Custos e escolhas a revisar antes de construir:** plano do Firebase, mensagens do WhatsApp (cobradas por conversa/modelo), tarifas do provedor de pagamento, uso da API de IA.

---

## 3. Modelo conceitual de dados

Todas as tabelas têm `id`, `profissional_id`, `criado_em`, `atualizado_em`.

| Grupo | Tabela | Campos principais |
|---|---|---|
| Pessoas | `profissional` (futuro) | nome, registro, contato, preferências |
| | `usuario` | e-mail, papel (profissional, paciente), situação |
| | `users` (**implementado**) | `numero` (vira PAC-000128, nunca reutilizado), nome, whatsapp, e-mail, foto, papel, situação, consentimento |
| Clínico | `prontuario_secao` | paciente, seção (19 tipos), conteúdo, visível_ao_paciente |
| | `medida` | paciente, tipo (peso, altura, cintura…), valor, unidade, método, data, responsável |
| | `consulta` | paciente, serviço, início, fim, modalidade, situação, link_meet |
| | `plano_alimentar` | paciente, número da versão, conteúdo, vigente (versões antigas nunca são apagadas) |
| | `documento` | paciente, tipo, arquivo, visível_ao_paciente |
| | `analise_ia` | paciente, período, tipo, dados enviados (resumo), rascunho, validada_por, validada_em |
| Comercial | `servico` | nome, preço, duração, modalidade, consultas incluídas, validade, regras |
| | `proposta` | paciente, serviço, condições, situação (enviada, aceita, recusada) |
| | `cobranca` | paciente, descrição, valor, vencimento, forma, id_no_provedor, situação |
| | `pagamento_evento` | cobrança, evento recebido, assinatura válida, recebido_em |
| Conteúdo | `material` | tipo (e-book, vídeo, PDF…), título, preço, acesso, url_youtube |
| | `acesso_material` | paciente, material, liberado_em |
| Comunicação | `modelo_mensagem` | gatilho, texto, antecedência, canal, ativo |
| | `envio` | paciente, modelo, programado_para, situação, chave_de_deduplicação |
| Sistema | `integracao_conta` | provedor, situação, credenciais criptografadas |
| | `log_auditoria` | usuário, ação, tabela, registro, antes/depois, data |

**Regra de separação:** dados clínicos, financeiros e administrativos têm permissões diferentes. Um assistente administrativo, por exemplo, não vê prontuário.

---

## 4. Integração: OpenAI (ou outro provedor de IA)

**Objetivo:** gerar rascunhos de análise de paciente (resumo, tendências, pontos ausentes, perguntas para a próxima consulta).

**Fluxo**
1. O profissional escolhe paciente, período, tipo e informações.
2. O servidor busca os dados e **calcula os indicadores por código**.
3. O servidor monta um pacote estruturado, **sem nome nem contato**, só com o identificador interno.
4. O provedor devolve um texto em formato fixo (JSON).
5. O texto é salvo como rascunho. O profissional revisa, edita e valida.
6. O PDF só é gerado depois da validação.

**Cuidados**
- Chave de API somente no servidor.
- Obter consentimento do paciente para esse tratamento e informar na política de privacidade (LGPD: dado de saúde é dado sensível).
- Conferir os termos do provedor sobre retenção e uso de dados antes de ativar.
- Registrar no `log_auditoria` cada análise gerada.
- A IA não diagnostica e não prescreve. A tela deve repetir esse aviso.

**Para ativar:** conta no provedor, chave, limite de gasto, texto de consentimento, adaptador que implementa `ProvedorIA.analisar`.

---

## 5. Integração: WhatsApp Business Platform (Cloud API oficial)

**Objetivo:** confirmações, lembretes, link da consulta, avisos de pagamento e documentos.

**Fluxo (consulta às 15h)**
1. Paciente agenda. O servidor grava a consulta e cria quatro envios programados: confirmação imediata, lembrete 24 h antes, lembrete 1 h antes e link do Meet 10 min antes.
2. O agendador dispara cada envio na hora certa.
3. Se a consulta mudar ou for cancelada, o servidor cancela os envios pendentes pela `chave_de_deduplicação` e cria novos.
4. O WhatsApp devolve o status (enviado, entregue, lido, falhou) por webhook.

**Cuidados**
- Usar apenas a API oficial. Não usar automações não oficiais.
- Mensagens iniciadas pela empresa exigem **modelos aprovados** pela Meta.
- Exigir consentimento do paciente (opt-in) e permitir cancelar o recebimento.
- Não enviar informação clínica pelo WhatsApp. Enviar só lembretes e avisos, com link para o portal.
- Conferir custos e regras atuais da Meta antes de ativar.

**Para ativar:** conta Meta Business, número verificado, modelos aprovados, webhook configurado, adaptador `CanalMensagem`.

---

## 6. Integração: Google Calendar e Google Meet

**Objetivo:** criar o evento da consulta com link de videoconferência e manter tudo sincronizado.

**Fluxo**
1. Ao confirmar a consulta, o servidor cria o evento no Google Calendar do profissional, pedindo a criação de uma sala do Meet.
2. O link volta na resposta e é guardado em `consulta.link_meet`.
3. Remarcar atualiza o evento. Cancelar remove o evento.
4. O link entra no portal e no envio de 10 minutos antes.

**Cuidados**
- Autorização OAuth do profissional, com o menor escopo possível. O token fica criptografado no servidor.
- Tratar falhas: se o Google não responder, a consulta fica salva e uma nova tentativa é programada.
- O Google Calendar não é a fonte da verdade. A agenda do sistema é.

**Para ativar:** projeto no Google Cloud, tela de consentimento OAuth, adaptador `Calendario`.

---

## 7. Integração: pagamentos (Asaas ou Mercado Pago)

**Objetivo:** cobrar consultas, acompanhamentos, e-books e cursos por Pix, cartão, débito e boleto, com recorrência.

**Fluxo**
1. O servidor cria a cobrança no provedor e recebe o link de pagamento (e o QR Code Pix).
2. O paciente paga na página do provedor.
3. O provedor avisa o servidor por **webhook**.
4. O servidor **valida a assinatura**, confere o valor e atualiza a cobrança. Só então libera consulta ou material.
5. O retorno do navegador após o pagamento não prova nada. Vale só o webhook.

**Cuidados**
- Nunca guardar número de cartão. O provedor cuida disso.
- Webhook **idempotente**: o mesmo aviso recebido duas vezes não pode liberar nada duas vezes.
- Guardar todo evento recebido em `pagamento_evento`.
- Emitir recibos e atender às obrigações fiscais do profissional (consultar contador).

**Para ativar:** conta no provedor, chaves de teste (sandbox) primeiro, endereço público de webhook, adaptador `Pagamentos`.

---

## 8. Sistema de notificações interno

Camada única entre as regras do sistema e os canais. Um evento (consulta criada, pagamento confirmado, documento novo) gera uma notificação programada. Cada notificação tem `chave_de_deduplicação`, canal, horário e situação. Hoje só existe o desenho. No futuro, canais possíveis: WhatsApp, e-mail e aviso dentro do portal.

---

## 9. Geração de PDF

**Objetivo:** relatórios do paciente (identificação, período, indicadores, gráficos, tabelas, interpretação validada, observações, data).

**Caminho recomendado:** o servidor monta uma página de relatório e a converte em PDF. O arquivo vai para armazenamento privado e o acesso é por link temporário. O gráfico do PDF usa os mesmos dados calculados por código.

**Cuidado:** o PDF com texto de IA só é gerado depois da validação do profissional.

---

## 10. Ordem sugerida para construir a versão real

1. Banco, login e permissões (o alicerce).
2. Cadastro de pacientes e prontuário.
3. Agenda e consultas.
4. Pagamentos (em modo de teste).
5. Notificações e WhatsApp.
6. Google Calendar e Meet.
7. Conteúdos e e-books.
8. Relatórios e PDF.
9. IA, por último, porque depende de dados bem organizados.

---

## 11. Antes de atender de verdade

- Concluir a formação e obter o **registro profissional** no conselho.
- Conferir as regras do **conselho profissional** sobre atendimento online e publicidade.
- Elaborar **política de privacidade** e **termos de uso**, com revisão jurídica.
- Definir **base legal e consentimentos** da LGPD para dados de saúde.
- Fazer testes de segurança e plano de backup.

*Este documento é um guia técnico de planejamento, não substitui orientação jurídica ou fiscal.*
