/* =====================================================================
   PONTOS DE INTEGRAÇÃO — PROTÓTIPO (Fase 6)
   Nenhum serviço real é chamado aqui. Cada integração tem:
   - uma INTERFACE (o "contrato" que o sistema usa);
   - um adaptador "NaoConectado" (o único que existe hoje);
   Na versão real, cada adaptador será trocado por um que roda no SERVIDOR.
   Chaves secretas NUNCA ficam em arquivos do navegador.
   Este arquivo não é carregado pelas páginas do protótipo.
   ===================================================================== */
(function (raiz) {
  'use strict';

  function naoConectado(nome) {
    var e = new Error(nome + ': integração não conectada (protótipo).');
    e.codigo = 'NAO_CONECTADO';
    return e;
  }
  function adaptadorVazio(nome, metodos) {
    var o = { nome: nome, conectado: false };
    metodos.forEach(function (m) { o[m] = function () { return Promise.reject(naoConectado(nome + '.' + m)); }; });
    return o;
  }

  /* ---------- 1) Cálculos determinísticos (sem IA) ----------
     Regra do projeto: números são calculados por código; a IA só interpreta
     dados já estruturados. */
  var Calculos = {
    imc: function (pesoKg, alturaM) { return alturaM > 0 ? +(pesoKg / (alturaM * alturaM)).toFixed(1) : null; },
    variacao: function (inicial, final) { return +(final - inicial).toFixed(1); },
    resumoPeso: function (registros) { /* [{data, valor}] em ordem cronológica */
      if (!registros.length) return null;
      var a = registros[0].valor, z = registros[registros.length - 1].valor;
      return { inicial: a, atual: z, variacao: this.variacao(a, z), registros: registros.length };
    }
  };

  /* ---------- 2) Provedor de IA (OpenAI ou outro) ----------
     entrada:  { pacienteRef, periodo, tipoAnalise, dadosEstruturados, indicadores }
     saida:    { resumo, tendencias[], inconsistencias[], ausentes[], perguntasSugeridas[], aviso }
     Regras: nunca enviar nome/contato; usar identificador interno; a saída é
     RASCUNHO e só vira registro após validação do profissional. */
  var ProvedorIA = adaptadorVazio('ProvedorIA', ['analisar']);

  /* ---------- 3) Canal de mensagens (WhatsApp Cloud API oficial) ----------
     enviar({ para, modelo, variaveis, agendarPara?, chaveDeduplicacao })
     cancelar(idEnvio)  /  consultarStatus(idEnvio) */
  var CanalMensagem = adaptadorVazio('CanalMensagem', ['enviar', 'cancelar', 'consultarStatus']);

  /* ---------- 4) Calendário e videoconferência (Google Calendar + Meet) ----------
     criarEvento({ titulo, inicio, fim, participantes, comMeet })  -> { idEvento, linkMeet }
     atualizarEvento(idEvento, mudancas) / cancelarEvento(idEvento) */
  var Calendario = adaptadorVazio('Calendario', ['criarEvento', 'atualizarEvento', 'cancelarEvento']);

  /* ---------- 5) Pagamentos (Asaas ou Mercado Pago) ----------
     criarCobranca({ pacienteRef, descricao, valorCentavos, vencimento, forma, recorrencia? })
        -> { idCobranca, linkPagamento, qrCodePix? }
     consultar(idCobranca)
     tratarWebhook(requisicao) -> valida assinatura, é idempotente, atualiza status */
  var Pagamentos = adaptadorVazio('Pagamentos', ['criarCobranca', 'consultar', 'tratarWebhook']);

  /* ---------- 6) Notificações internas (fila e agendador) ----------
     programar({ tipo, destino, quando, dados, chave }) / cancelarPorChave(chave) */
  var Notificacoes = adaptadorVazio('Notificacoes', ['programar', 'cancelarPorChave']);

  /* ---------- 7) Gerador de PDF ----------
     gerar({ modelo, dados }) -> { arquivoId }  (guardado em armazenamento privado) */
  var GeradorPdf = adaptadorVazio('GeradorPdf', ['gerar']);

  /* ---------- Registro central ---------- */
  var Integracoes = {
    Calculos: Calculos,
    ProvedorIA: ProvedorIA,
    CanalMensagem: CanalMensagem,
    Calendario: Calendario,
    Pagamentos: Pagamentos,
    Notificacoes: Notificacoes,
    GeradorPdf: GeradorPdf,
    status: function () {
      return {
        ProvedorIA: ProvedorIA.conectado, CanalMensagem: CanalMensagem.conectado,
        Calendario: Calendario.conectado, Pagamentos: Pagamentos.conectado,
        Notificacoes: Notificacoes.conectado, GeradorPdf: GeradorPdf.conectado
      };
    },
    /* Na versão real: Integracoes.registrar('Pagamentos', adaptadorAsaas) */
    registrar: function (nome, adaptador) {
      if (!Integracoes[nome] || nome === 'Calculos') throw new Error('Integração desconhecida: ' + nome);
      Integracoes[nome] = adaptador;
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = Integracoes;
  else raiz.Integracoes = Integracoes;
})(typeof window !== 'undefined' ? window : this);
