/* Painel profissional — PROTÓTIPO. Todos os dados são fictícios. */
(function () {
  'use strict';

  /* ---------- Ícones ---------- */
  var P = {
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-5.5 7-5.5s7 2 7 5.5"/><path d="M16 5a3.5 3.5 0 0 1 0 7M18 14.5c2.5.5 4 2 4 5.5"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
    doc: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>',
    book: '<path d="M4 4h10a4 4 0 0 1 4 4v13H8a4 4 0 0 1-4-4z"/><path d="M4 17a4 4 0 0 1 4-4h10"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.5A8 8 0 1 1 21 12z"/>',
    spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 17l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
    out: '<path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>'
  };
  function ic(n, s) {
    s = s || 18;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[n] + '</svg>';
  }

  /* ---------- Dados fictícios ---------- */
  var PAC = [
    ['PAC-000121', 'Paciente Exemplo 01', '(00) 00000-0001', 'p01@exemplo.com', '12/01/2026', 'Ativo', '20/05/2026', '24/06/2026', 'Reeducação alimentar', 84.0, 1.62],
    ['PAC-000122', 'Paciente Exemplo 02', '(00) 00000-0002', 'p02@exemplo.com', '03/02/2026', 'Ativo', '22/05/2026', '25/06/2026', 'Rotina e organização', 71.5, 1.70],
    ['PAC-000123', 'Paciente Exemplo 03', '(00) 00000-0003', 'p03@exemplo.com', '18/02/2026', 'Ativo', '10/06/2026', '08/07/2026', 'Hábitos alimentares', 92.3, 1.78],
    ['PAC-000124', 'Paciente Exemplo 04', '(00) 00000-0004', 'p04@exemplo.com', '25/02/2026', 'Pausado', '02/04/2026', '—', 'Ajuste de plano', 68.9, 1.65],
    ['PAC-000125', 'Paciente Exemplo 05', '(00) 00000-0005', 'p05@exemplo.com', '09/03/2026', 'Ativo', '12/06/2026', '26/06/2026', 'Reeducação alimentar', 77.2, 1.74],
    ['PAC-000126', 'Paciente Exemplo 06', '(00) 00000-0006', 'p06@exemplo.com', '14/03/2026', 'Encerrado', '30/04/2026', '—', 'Objetivo concluído', 64.8, 1.60],
    ['PAC-000127', 'Paciente Exemplo 07', '(00) 00000-0007', 'p07@exemplo.com', '01/04/2026', 'Ativo', '15/06/2026', '29/06/2026', 'Planejamento de refeições', 88.6, 1.80],
    ['PAC-000128', 'Paciente Exemplo', '(00) 00000-0008', 'exemplo@email.com', '18/03/2026', 'Ativo', '20/05/2026', '24/06/2026', 'Reeducação alimentar', 82.4, 1.70]
  ];
  var MESES = ['mar', 'abr', 'mai', 'jun'];
  function serie(p) { var b = p[9]; return [b, +(b - 1.5).toFixed(1), +(b - 2.6).toFixed(1), +(b - 3.3).toFixed(1)]; }
  function fmt(n) { return String(n).replace('.', ','); }
  function imc(peso, alt) { return (peso / (alt * alt)).toFixed(1).replace('.', ','); }
  function acharPac(id) { return PAC.filter(function (p) { return p[0] === id; })[0] || PAC[7]; }

  var corSt = { 'Ativo': 's-ok', 'Pausado': 's-pend', 'Encerrado': 's-cinza', 'Pago': 's-ok', 'Pendente': 's-pend', 'Atrasado': 's-pend', 'Publicado': 's-ok', 'Rascunho': 's-cinza', 'Confirmada': 's-ok', 'A confirmar': 's-pend', 'Realizada': 's-ok', 'Agendada': 's-info', 'Ativa': 's-ok', 'Inativa': 's-cinza' };
  function st(t) { return '<span class="status ' + (corSt[t] || 's-cinza') + '">' + t + '</span>'; }
  function tabela(cab, linhas) {
    return '<div class="rolagem"><table class="tabela"><thead><tr>' + cab.map(function (c) { return '<th>' + c + '</th>'; }).join('') + '</tr></thead><tbody>' + linhas.join('') + '</tbody></table></div>';
  }
  function titulo(h, p, extra) {
    return '<div class="titulo-pg"><div><span class="etiqueta">Painel profissional · dados fictícios</span><h1 style="font-size:1.9rem">' + h + '</h1>' + (p ? '<p>' + p + '</p>' : '') + '</div>' + (extra || '') + '</div>';
  }
  function kpi(t, v, s) { return '<div class="kpi"><small>' + t + '</small><b>' + v + '</b>' + (s || '') + '</div>'; }
  function btn(t, msg, cls) { return '<button class="btn ' + (cls || 'btn-contorno') + ' btn-sm" data-toast="' + (msg || 'Demonstração: nada foi realizado.') + '">' + t + '</button>'; }
  function campo(l, v, ro) { return '<div><label>' + l + '</label><input type="text" value="' + v + '"' + (ro ? ' readonly' : '') + '></div>'; }
  function ficha(pares) { return '<div class="ficha">' + pares.map(function (p) { return '<div><small>' + p[0] + '</small><span>' + p[1] + '</span></div>'; }).join('') + '</div>'; }

  /* ---------- Gráficos SVG ---------- */
  function linha(dados, rotulos, min, max, cor) {
    var w = 520, h = 210, pl = 40, pr = 14, pt = 18, pb = 28, n = dados.length;
    function x(i) { return pl + i * (w - pl - pr) / (n - 1 || 1); }
    function y(v) { return pt + (max - v) * (h - pt - pb) / (max - min); }
    var s = '<svg class="grafico" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="Gráfico de linha demonstrativo">';
    [0, 1, 2, 3].forEach(function (k) {
      var g = min + (max - min) * k / 3;
      s += '<line x1="' + pl + '" x2="' + (w - pr) + '" y1="' + y(g) + '" y2="' + y(g) + '" stroke="#DCE4DF"/><text x="' + (pl - 6) + '" y="' + (y(g) + 4) + '" font-size="10" fill="#5E6A63" text-anchor="end">' + Math.round(g * 10) / 10 + '</text>';
    });
    s += '<polyline fill="none" stroke="' + (cor || '#28A66A') + '" stroke-width="3" stroke-linejoin="round" points="' + dados.map(function (v, i) { return x(i) + ',' + y(v); }).join(' ') + '"/>';
    dados.forEach(function (v, i) {
      s += '<circle cx="' + x(i) + '" cy="' + y(v) + '" r="4.5" fill="#fff" stroke="#123D2D" stroke-width="2.4"/><text x="' + x(i) + '" y="' + (y(v) - 10) + '" font-size="10.5" fill="#123D2D" text-anchor="middle" font-weight="600">' + fmt(v) + '</text><text x="' + x(i) + '" y="' + (h - 8) + '" font-size="10.5" fill="#5E6A63" text-anchor="middle">' + rotulos[i] + '</text>';
    });
    return s + '</svg>';
  }
  function barras(dados, rotulos, sufixo) {
    var max = Math.max.apply(null, dados);
    return '<div class="barras" role="img" aria-label="Gráfico de barras demonstrativo">' + dados.map(function (v) {
      return '<div>' + v + (sufixo || '') + '<span style="height:' + Math.round(v / max * 120) + 'px"></span></div>';
    }).join('') + '</div><div class="rotulos">' + rotulos.map(function (r) { return '<div>' + r + '</div>'; }).join('') + '</div>';
  }

  /* ---------- Menu ---------- */
  var MENU = [
    ['Geral'], ['dashboard', 'Dashboard', 'home'],
    ['Pacientes'], ['pacientes', 'Pacientes e prontuários', 'users'], ['agenda', 'Agenda e consultas', 'cal'],
    ['Gestão'], ['financeiro', 'Financeiro', 'card'], ['servicos', 'Serviços e contratos', 'tag'], ['conteudos', 'E-books e conteúdos', 'book'],
    ['Inteligência'], ['comunicacao', 'Comunicação', 'chat'], ['ia', 'Inteligência artificial', 'spark'], ['relatorios', 'Relatórios', 'chart'],
    ['Sistema'], ['config', 'Configurações', 'gear']
  ];

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function sim() { return window.Demo ? Demo.get() : {}; }
  function alertasSim() {
    var d = sim(), h = '';
    if (d.agendamento) h += '<li><span>Solicitação de agendamento (simulação)<small>' + esc(d.agendamento.servico) + ' · ' + esc(d.agendamento.data) + ' ' + esc(d.agendamento.hora) + '</small></span><a class="btn btn-contorno btn-sm" href="#/agenda">Ver</a></li>';
    if (d.remarcacao) h += '<li><span>Pedido de remarcação (simulação)<small>Paciente Exemplo · ' + esc(d.remarcacao) + '</small></span><a class="btn btn-contorno btn-sm" href="#/comunicacao">Ver</a></li>';
    if (d.mensagens && d.mensagens.length) h += '<li><span>' + d.mensagens.length + ' mensagem(ns) do portal (simulação)<small>Comunicação</small></span><a class="btn btn-contorno btn-sm" href="#/comunicacao">Ver</a></li>';
    return h;
  }
  function msgsSimHtml() {
    var d = sim(), h = '';
    if (d.remarcacao) h += '<li><span>Paciente Exemplo<small>Pede remarcação para ' + esc(d.remarcacao) + ' (simulação)</small></span>' + st('Pendente') + '</li>';
    (d.mensagens || []).forEach(function (m) { h += '<li><span>Paciente Exemplo<small>' + esc(m[1]) + ' (simulação)</small></span>' + st('Pendente') + '</li>'; });
    return h;
  }

  var PAGINAS = {};

  /* ---------- Dashboard ---------- */
  PAGINAS.dashboard = function () {
    var ativos = PAC.filter(function (p) { return p[5] === 'Ativo'; }).length;
    return titulo('Dashboard', 'Visão geral da atividade. Todos os números são fictícios.') +
      '<div class="kpis">' + kpi('Total de pacientes', PAC.length) + kpi('Pacientes ativos', ativos) + kpi('Consultas previstas (mês)', 18) + kpi('Consultas realizadas (mês)', 11) +
      kpi('Pagamentos pendentes', '3', st('Pendente')) + kpi('Receita demonstrativa', 'R$ 0.000', '<span class="status s-cinza">fictício</span>') + kpi('Mensagens pendentes', 4) + kpi('Alertas', 3, st('Pendente')) + '</div>' +
      '<div class="grade g2"><article class="cartao"><h3>Receita demonstrativa (mil R$)</h3>' + barras([3.2, 3.8, 4.1, 4.6, 4.4, 5.0], ['jan', 'fev', 'mar', 'abr', 'mai', 'jun']) + '</article>' +
      '<article class="cartao"><h3>Próximos atendimentos</h3><ul class="lista-simples">' +
      [['24/06 · 09:00', 'Paciente Exemplo 01', 'Retorno'], ['24/06 · 15:30', 'Paciente Exemplo', 'Retorno'], ['25/06 · 10:30', 'Paciente Exemplo 02', 'Retorno'], ['26/06 · 14:00', 'Paciente Exemplo 05', 'Individual']].map(function (a) { return '<li><span>' + a[1] + '<small>' + a[0] + '</small></span>' + st('Agendada').replace('Agendada', a[2]) + '</li>'; }).join('') + '</ul></article>' +
      '<article class="cartao"><h3>Alertas administrativos</h3><ul class="lista-simples">' + alertasSim() + '<li><span>3 cobranças vencidas<small>Financeiro</small></span><a class="btn btn-contorno btn-sm" href="#/financeiro">Ver</a></li><li><span>2 consultas sem confirmação<small>Agenda</small></span><a class="btn btn-contorno btn-sm" href="#/agenda">Ver</a></li><li><span>1 paciente com dados ausentes<small>Prontuário</small></span><a class="btn btn-contorno btn-sm" href="#/pacientes">Ver</a></li></ul></article>' +
      '<article class="cartao"><h3>Atividades recentes</h3><ul class="lista-simples"><li><span>Plano alimentar revisado<small>Paciente Exemplo · hoje</small></span></li><li><span>Pagamento confirmado<small>Paciente Exemplo 02 · ontem</small></span></li><li><span>Novo cadastro<small>Paciente Exemplo 07 · 01/04</small></span></li></ul></article></div>';
  };

  /* ---------- Pacientes ---------- */
  PAGINAS.pacientes = function () {
    return titulo('Pacientes', 'Cadastro, busca e acesso ao prontuário.', btn('Novo paciente', 'Demonstração: o cadastro não é criado.', 'btn-primario')) +
      '<div class="barra-filtros"><input type="text" id="busca" placeholder="Buscar por nome ou identificador" aria-label="Buscar"><select id="fil-st" aria-label="Status"><option value="">Todos os status</option><option>Ativo</option><option>Pausado</option><option>Encerrado</option></select></div>' +
      '<div id="lista-pac"></div>';
  };
  function pintarPacientes() {
    var el = document.getElementById('lista-pac');
    if (!el) return;
    var q = document.getElementById('busca').value.toLowerCase(), s = document.getElementById('fil-st').value;
    var f = PAC.filter(function (p) { return (!s || p[5] === s) && (!q || (p[1] + p[0]).toLowerCase().indexOf(q) > -1); });
    el.innerHTML = f.length ? tabela(['ID', 'Nome', 'Contato', 'E-mail', 'Cadastro', 'Status', 'Último', 'Próximo', ''], f.map(function (p) {
      return '<tr><td>' + p[0] + '</td><td><b>' + p[1] + '</b></td><td>' + p[2] + '</td><td>' + p[3] + '</td><td>' + p[4] + '</td><td>' + st(p[5]) + '</td><td>' + p[6] + '</td><td>' + p[7] + '</td><td><a class="btn btn-primario btn-sm" href="#/paciente/' + p[0] + '/identificacao">Abrir</a></td></tr>';
    })) : '<p>Nenhum paciente encontrado.</p>';
  }

  /* ---------- Prontuário ---------- */
  var SECOES = [
    ['identificacao', '1. Identificação'], ['anamnese', '2. Anamnese nutricional'], ['saude', '3. Histórico de saúde'], ['habitos', '4. Hábitos alimentares'],
    ['rotina', '5. Rotina e estilo de vida'], ['objetivos', '6. Objetivos'], ['alergias', '7. Alergias e intolerâncias'], ['medicamentos', '8. Medicamentos informados'],
    ['antropometria', '9. Avaliação antropométrica'], ['composicao', '10. Composição corporal'], ['exames', '11. Exames e documentos'], ['consultas', '12. Consultas realizadas'],
    ['evolucao', '13. Evolução clínica'], ['planos', '14. Planos alimentares'], ['orientacoes', '15. Orientações'], ['alteracoes', '16. Histórico de alterações'],
    ['comunicacao', '17. Comunicação'], ['financeiro', '18. Financeiro e contratos'], ['linha', '19. Linha do tempo']
  ];
  var EX = 'Campo demonstrativo. Em uso real, seria preenchido pelo profissional durante o atendimento.';
  function simples(lista) {
    return '<article class="cartao">' + ficha(lista.map(function (l) { return [l, EX]; })) + '</article>';
  }
  var CONTEUDO = {
    identificacao: function (p) {
      return '<article class="cartao">' + ficha([['Identificador', p[0]], ['Nome', p[1]], ['Contato', p[2]], ['E-mail', p[3]], ['Cadastro', p[4]], ['Status', p[5]], ['Altura (exemplo)', p[10].toFixed(2).replace('.', ',') + ' m'], ['Objetivo principal', p[8]]]) + '</article>';
    },
    anamnese: function () { return simples(['Queixa principal', 'Histórico alimentar', 'Preferências e aversões', 'Local e horário das refeições', 'Ingestão de líquidos', 'Observações']); },
    saude: function () { return '<div class="so-prof"><p>Área exclusiva do profissional. Não aparece no portal do paciente.</p></div>' + simples(['Histórico pessoal', 'Histórico familiar relevante', 'Acompanhamentos paralelos']); },
    habitos: function () { return simples(['Café da manhã', 'Almoço', 'Lanches', 'Jantar', 'Consumo fora de casa', 'Frequência de preparo em casa']); },
    rotina: function () { return simples(['Trabalho e horários', 'Sono', 'Atividade física', 'Nível de estresse relatado', 'Disponibilidade para preparo']); },
    objetivos: function (p) { return '<article class="cartao">' + ficha([['Objetivo principal', p[8]], ['Prazo desejado', EX], ['Expectativas', EX], ['Barreiras percebidas', EX]]) + '</article>'; },
    alergias: function () { return '<div class="so-prof"><p>Registre apenas o que o paciente relata. Campo crítico: conferir antes de qualquer plano.</p></div>' + simples(['Alergias relatadas', 'Intolerâncias relatadas', 'Restrições por escolha (ex.: vegetariano)']); },
    medicamentos: function () { return '<article class="cartao"><p>Registro do que o paciente informa. O sistema não interpreta nem sugere condutas.</p>' + tabela(['Item', 'Dose/uso informado', 'Origem'], ['<tr><td>Exemplo</td><td>—</td><td>Relato do paciente</td></tr>']) + '</article>'; },
    antropometria: function (p) {
      var s = serie(p);
      return '<div class="grade"><article class="cartao"><h3>Registros</h3>' + tabela(['Data', 'Peso', 'Altura', 'IMC', 'Método', 'Responsável'], s.map(function (v, i) {
        return '<tr><td>' + ['18/03', '15/04', '20/05', '17/06'][i] + '/2026</td><td>' + fmt(v) + ' kg</td><td>' + p[10].toFixed(2).replace('.', ',') + ' m</td><td>' + imc(v, p[10]) + '</td><td>Balança (exemplo)</td><td>Profissional (exemplo)</td></tr>';
      })) + '<p style="font-size:.8rem;margin-top:.6rem">IMC calculado por regra fixa. Um indicador isolado não é diagnóstico.</p></article>' +
        '<article class="cartao"><h3>Evolução do peso (kg)</h3>' + linha(s, MESES, Math.floor(Math.min.apply(null, s)) - 1, Math.ceil(Math.max.apply(null, s)) + 1) + '</article></div>';
    },
    composicao: function (p) {
      return '<article class="cartao"><p>Registrar apenas quando houver método apropriado (ex.: bioimpedância ou dobras cutâneas), informando equipamento e condições.</p>' +
        tabela(['Data', '% gordura', 'Massa magra', 'Método', 'Observação'], ['<tr><td>20/05/2026</td><td>00,0 %</td><td>00,0 kg</td><td>Método (exemplo)</td><td>Valores fictícios</td></tr>']) + '</article>';
    },
    exames: function () { return '<article class="cartao">' + tabela(['Documento', 'Data', 'Visível ao paciente', ''], [['Exame de exemplo', '12/05/2026', 'Sim'], ['Relatório externo (exemplo)', '02/04/2026', 'Não']].map(function (d) { return '<tr><td>' + d[0] + '</td><td>' + d[1] + '</td><td>' + d[2] + '</td><td>' + btn('Abrir') + '</td></tr>'; })) + '</article>'; },
    consultas: function (p) {
      return '<article class="cartao">' + tabela(['Data', 'Tipo', 'Modalidade', 'Status'], [['18/03/2026', 'Individual', 'Online', 'Realizada'], ['15/04/2026', 'Retorno', 'Online', 'Realizada'], ['20/05/2026', 'Retorno', 'Presencial', 'Realizada'], [p[7], 'Retorno', 'Online', 'Agendada']].map(function (c) { return '<tr><td>' + c[0] + '</td><td>' + c[1] + '</td><td>' + c[2] + '</td><td>' + st(c[3]) + '</td></tr>'; })) + '</article>';
    },
    evolucao: function () { return simples(['Resumo da evolução', 'Adesão relatada', 'Dificuldades', 'Ajustes combinados', 'Pontos para a próxima consulta']); },
    planos: function () {
      return '<article class="cartao"><h3>Versões do plano alimentar</h3><p>Versões anteriores nunca são sobrescritas.</p><div class="linha-tempo" style="margin-top:1rem">' +
        [['Plano inicial', '18/03/2026'], ['Revisão 1', '15/04/2026'], ['Revisão 2', '20/05/2026 · atual']].map(function (v) { return '<div class="evento"><b>' + v[0] + '</b><br><small>' + v[1] + '</small> ' + btn('Ver') + ' ' + btn('Comparar') + '</div>'; }).join('') + '</div><p style="margin-top:.8rem">' + btn('Criar nova revisão', null, 'btn-primario') + '</p></article>';
    },
    orientacoes: function () { return simples(['Orientações gerais', 'Orientações específicas', 'Materiais indicados', 'Compartilhado com o paciente?']); },
    alteracoes: function () {
      return '<article class="cartao"><p>Todo registro guarda quem alterou, quando e o que mudou.</p>' + tabela(['Data/hora', 'Usuário', 'Registro', 'Alteração'], [['20/05 14:32', 'Profissional (exemplo)', 'Plano alimentar', 'Criada revisão 2'], ['20/05 14:10', 'Profissional (exemplo)', 'Peso', 'Valor registrado'], ['15/04 10:05', 'Profissional (exemplo)', 'Objetivos', 'Campo atualizado']].map(function (r) { return '<tr><td>' + r.join('</td><td>') + '</td></tr>'; })) + '</article>';
    },
    comunicacao: function () {
      return '<article class="cartao"><ul class="lista-simples"><li><span>Lembrete de consulta enviado<small>18/06/2026 · automático (demo)</small></span>' + st('Realizada').replace('Realizada', 'Enviado') + '</li><li><span>Aviso de novo documento<small>20/05/2026</small></span>' + st('Realizada').replace('Realizada', 'Enviado') + '</li></ul><p class="nao-conectado">Nenhuma mensagem real foi enviada.</p></article>';
    },
    financeiro: function () {
      return '<div class="so-prof"><p>Informações financeiras ficam separadas das clínicas, com acesso próprio.</p></div><article class="cartao">' + ficha([['Serviço contratado', 'Acompanhamento mensal'], ['Valor', 'R$ 000,00'], ['Situação', 'Em dia (exemplo)'], ['Contrato', 'Aceite em 18/03/2026 (exemplo)']]) + '</article>';
    },
    linha: function () {
      return '<article class="cartao"><div class="linha-tempo">' + [['18/03/2026', 'Primeira consulta'], ['18/03/2026', 'Plano inicial'], ['15/04/2026', 'Retorno e revisão 1'], ['12/05/2026', 'Exame anexado'], ['20/05/2026', 'Retorno e revisão 2']].map(function (e) { return '<div class="evento"><b>' + e[1] + '</b><br><small>' + e[0] + '</small></div>'; }).join('') + '</div></article>';
    }
  };

  function paginaPaciente(id, sec) {
    var p = acharPac(id), isIA = sec === 'ia';
    var conteudo = isIA ? iaPainel(p[0]) : (CONTEUDO[sec] ? CONTEUDO[sec](p) : CONTEUDO.identificacao(p));
    var nome = isIA ? 'Análise inteligente' : (SECOES.filter(function (s) { return s[0] === sec; })[0] || SECOES[0])[1];
    return '<p style="margin-bottom:.6rem"><a href="#/pacientes">← Pacientes</a></p>' +
      titulo(p[1], p[0] + ' · ' + p[5] + ' · Prontuário', btn('Exportar PDF', 'Demonstração: nenhum PDF é gerado.')) +
      '<div class="pront"><nav class="pront-menu" aria-label="Seções do prontuário"><a class="ia' + (isIA ? ' ativo' : '') + '" href="#/paciente/' + p[0] + '/ia">✦ Análise inteligente</a>' +
      SECOES.map(function (s) { return '<a href="#/paciente/' + p[0] + '/' + s[0] + '"' + (s[0] === sec ? ' class="ativo"' : '') + '>' + s[1] + '</a>'; }).join('') + '</nav>' +
      '<section aria-label="' + nome + '"><h2 style="font-size:1.3rem;margin-bottom:1rem">' + nome + '</h2>' + conteudo + '</section></div>';
  }

  /* ---------- IA (demonstrativa) ---------- */
  var PERIODOS = ['Últimos dias', 'Última semana', 'Últimos 30 dias', 'Últimos três meses', 'Últimos quatro meses', 'Últimos seis meses', 'Um ano', 'Dois anos', 'Três anos', 'Todo o histórico', 'Período personalizado'];
  var TIPOS = ['Análise geral', 'Evolução antropométrica', 'Comparação entre avaliações', 'Evolução clínica', 'Histórico de consultas', 'Análise de exames registrados', 'Histórico alimentar', 'Evolução de planos', 'Adesão relatada', 'Identificação de inconsistências', 'Informações ausentes', 'Preparação para próxima consulta'];
  var INFOS = ['Antropometria', 'Consultas', 'Exames registrados', 'Planos alimentares', 'Anamnese', 'Orientações', 'Comunicação'];
  function iaPainel(pid) {
    var opt = function (a, sel) { return a.map(function (x) { return '<option' + (x === sel ? ' selected' : '') + '>' + x + '</option>'; }).join(''); };
    return '<div class="aviso" style="margin-bottom:1rem"><p><strong>Não conectado.</strong> Esta tela só mostra o layout. A IA não substitui o julgamento profissional, não diagnostica e não prescreve. Os cálculos são feitos por código; a IA apenas interpretaria dados estruturados.</p></div>' +
      '<article class="cartao"><div class="form-linha"><div><label>Paciente</label><select id="ia-pac">' + PAC.map(function (p) { return '<option value="' + p[0] + '"' + (p[0] === pid ? ' selected' : '') + '>' + p[1] + '</option>'; }).join('') + '</select></div>' +
      '<div><label>Período</label><select id="ia-per">' + opt(PERIODOS, 'Últimos três meses') + '</select></div>' +
      '<div><label>Tipo de análise</label><select id="ia-tipo">' + opt(TIPOS, 'Análise geral') + '</select></div></div>' +
      '<p style="margin:1rem 0 .4rem"><b>Informações a considerar</b></p><div class="checks">' + INFOS.map(function (i, k) { return '<label><input type="checkbox"' + (k < 4 ? ' checked' : '') + '> ' + i + '</label>'; }).join('') + '</div>' +
      '<p style="margin-top:1rem"><button class="btn btn-primario btn-sm" id="ia-gerar">Gerar análise (demonstração)</button></p></article><div id="ia-saida" style="margin-top:1rem"></div>';
  }
  function gerarIA() {
    var p = acharPac(document.getElementById('ia-pac').value), s = serie(p);
    var per = document.getElementById('ia-per').value, tipo = document.getElementById('ia-tipo').value;
    var dif = +(s[3] - s[0]).toFixed(1);
    var infos = [].slice.call(document.querySelectorAll('.checks input:checked')).map(function (i) { return i.parentNode.textContent.trim(); });
    document.getElementById('ia-saida').innerHTML = '<div class="relat"><span class="tag demo">Modelo de relatório — texto ilustrativo</span>' +
      '<h3 style="margin-top:.6rem">Relatório: ' + tipo + '</h3>' + ficha([['Paciente', p[1] + ' (' + p[0] + ')'], ['Período', per], ['Gerado em', '21/12/2026 (exemplo)'], ['Fontes', infos.join(', ') || 'nenhuma']]) +
      '<h4>Indicadores (calculados por código)</h4><ul><li>Peso inicial: ' + fmt(s[0]) + ' kg · peso mais recente: ' + fmt(s[3]) + ' kg</li><li>Variação no período: ' + fmt(dif) + ' kg</li><li>IMC mais recente: ' + imc(s[3], p[10]) + '</li><li>Consultas registradas: 4</li></ul>' +
      '<div style="margin:.8rem 0">' + linha(s, MESES, Math.floor(Math.min.apply(null, s)) - 1, Math.ceil(Math.max.apply(null, s)) + 1) + '</div>' +
      '<h4>Resumo do histórico (texto ilustrativo)</h4><p>Aqui a IA descreveria, em linguagem clara, a sequência de consultas e registros do período.</p>' +
      '<h4>Tendências observadas</h4><ul><li>Texto ilustrativo sobre a direção dos indicadores registrados.</li></ul>' +
      '<h4>Informações ausentes e possíveis inconsistências</h4><ul><li>Exemplo: composição corporal sem registro no período.</li></ul>' +
      '<h4>Perguntas sugeridas para a próxima consulta</h4><ul><li>Como foi a rotina de refeições nas últimas semanas?</li><li>Houve alguma dificuldade com o plano atual?</li></ul>' +
      '<h4>Observações do profissional</h4><p style="border:1px dashed var(--linha);padding:.8rem;border-radius:10px">Espaço para validação e comentários do profissional antes de qualquer uso.</p>' +
      '<p style="margin-top:1rem">' + btn('Gerar PDF', 'Demonstração: nenhum PDF é gerado.', 'btn-primario') + '</p></div>';
  }
  PAGINAS.ia = function () {
    return titulo('Inteligência artificial', 'Análise assistida de pacientes (futura integração).') + iaPainel(PAC[7][0]) +
      '<article class="cartao" style="margin-top:1rem"><h3>Provedores (arquitetura)</h3><ul class="lista-simples"><li><span>OpenAI API<small>Provedor previsto</small></span><span class="nao-conectado">Não conectado</span></li><li><span>Outro provedor<small>A arquitetura não depende de um único provedor</small></span><span class="nao-conectado">Não conectado</span></li></ul></article>';
  };

  /* ---------- Agenda ---------- */
  var visao = 'semana';
  var EVS = { '1-09': ['Exemplo 01'], '1-15': ['Exemplo', 'alt'], '2-10': ['Exemplo 02'], '3-14': ['Exemplo 05'], '4-08': ['Bloqueado', 'bloq'], '4-16': ['Exemplo 07', 'alt'], '5-11': ['Exemplo 03'] };
  PAGINAS.agenda = function () {
    return titulo('Agenda e consultas', 'Semana de 22 a 26/06/2026 (exemplo).', btn('Nova consulta', 'Demonstração: nenhum horário foi criado.', 'btn-primario')) +
      '<div class="abas" id="abas-agenda">' + [['dia', 'Dia'], ['semana', 'Semana'], ['mes', 'Mês'], ['lista', 'Lista']].map(function (a) { return '<button class="aba' + (visao === a[0] ? ' ativo' : '') + '" data-visao="' + a[0] + '">' + a[1] + '</button>'; }).join('') + '</div>' +
      '<article class="cartao">' + agendaCorpo() + '</article>' +
      '<div class="grade g3" style="margin-top:1rem"><article class="cartao"><h3>Disponibilidade</h3><p>Segunda a sexta, 08:00–17:00 (exemplo)</p><p style="margin-top:.6rem">' + btn('Configurar') + '</p></article><article class="cartao"><h3>Regras futuras</h3><p>Bloqueio de horários, cancelamentos, remarcações, consultas recorrentes e duração por serviço. O sistema impedirá conflitos e duplicidade.</p></article><article class="cartao"><h3>Google Calendar / Meet</h3><p class="nao-conectado">Não conectado. O link da consulta será criado e guardado no agendamento.</p></article></div>';
  };
  function agendaCorpo() {
    if (visao === 'semana') {
      var h = '<div class="rolagem"><div class="semana"><div></div>' + ['Seg 22', 'Ter 23', 'Qua 24', 'Qui 25', 'Sex 26'].map(function (d) { return '<div class="cab">' + d + '</div>'; }).join('');
      for (var hr = 8; hr <= 17; hr++) {
        var hh = ('0' + hr).slice(-2);
        h += '<div class="hora">' + hh + ':00</div>';
        for (var d = 1; d <= 5; d++) { var e = EVS[d + '-' + hh]; h += '<div class="cel">' + (e ? '<div class="ev ' + (e[1] || '') + '">' + e[0] + '</div>' : '') + '</div>'; }
      }
      return h + '</div></div>';
    }
    if (visao === 'dia') {
      return '<h3>Quarta, 24/06/2026</h3><ul class="lista-simples" style="margin-top:.6rem"><li><span>09:00 · Paciente Exemplo 01<small>Retorno · Online</small></span>' + st('Confirmada') + '</li><li><span>15:30 · Paciente Exemplo<small>Retorno · Online</small></span>' + st('A confirmar') + '</li></ul>';
    }
    if (visao === 'mes') {
      var m = '<div class="mes">' + ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(function (n) { return '<b>' + n + '</b>'; }).join('') + '<div></div>';
      for (var i = 1; i <= 30; i++) { m += '<div class="cel2">' + i + ([3, 10, 17, 24].indexOf(i) > -1 ? '<i>2 consultas</i>' : ([8, 15, 22, 29].indexOf(i) > -1 ? '<i>1 consulta</i>' : '')) + '</div>'; }
      return '<h3 style="margin-bottom:.8rem">Junho de 2026</h3>' + m + '</div>';
    }
    return tabela(['Data', 'Hora', 'Paciente', 'Tipo', 'Modalidade', 'Status'], [['24/06', '09:00', 'Paciente Exemplo 01', 'Retorno', 'Online', 'Confirmada'], ['24/06', '15:30', 'Paciente Exemplo', 'Retorno', 'Online', 'A confirmar'], ['25/06', '10:30', 'Paciente Exemplo 02', 'Retorno', 'Online', 'Confirmada'], ['26/06', '14:00', 'Paciente Exemplo 05', 'Individual', 'Presencial', 'Confirmada']].concat(sim().agendamento ? [[sim().agendamento.data + ' (sim.)', sim().agendamento.hora, 'Paciente Exemplo', sim().agendamento.servico, 'Online', 'A confirmar']] : []).map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td><td>' + r[4] + '</td><td>' + st(r[5]) + '</td></tr>'; }));
  }

  /* ---------- Financeiro ---------- */
  PAGINAS.financeiro = function () {
    var COB = [['Paciente Exemplo', 'Acompanhamento mensal', '05/06', 'R$ 000,00', 'Pendente', '—'], ['Paciente Exemplo 01', 'Consulta de retorno', '24/06', 'R$ 000,00', 'Pendente', '—'], ['Paciente Exemplo 02', 'Acompanhamento trimestral', '03/06', 'R$ 000,00', 'Pago', 'Pix'], ['Paciente Exemplo 05', 'Consulta individual', '10/06', 'R$ 000,00', 'Pago', 'Cartão'], ['Paciente Exemplo 07', 'E-book (exemplo)', '12/06', 'R$ 000,00', 'Atrasado', '—']];
    return titulo('Financeiro', 'Cobranças e recebimentos. Valores fictícios.', btn('Nova cobrança', 'Demonstração: nenhuma cobrança foi criada.', 'btn-primario')) +
      '<div class="kpis">' + kpi('Recebido no mês', 'R$ 0.000') + kpi('A receber', 'R$ 0.000') + kpi('Em atraso', 'R$ 000') + kpi('Ticket médio', 'R$ 000') + '</div>' +
      tabela(['Paciente', 'Descrição', 'Vencimento', 'Valor', 'Status', 'Forma', ''], COB.map(function (c) { return '<tr><td>' + c[0] + '</td><td>' + c[1] + '</td><td>' + c[2] + '</td><td>' + c[3] + '</td><td>' + st(c[4]) + '</td><td>' + c[5] + '</td><td>' + btn('Link de pagamento', 'Demonstração: nenhum link foi criado.') + '</td></tr>'; })) +
      '<div class="grade g3" style="margin-top:1rem"><article class="cartao"><h3>Formas de pagamento</h3><ul class="lista-simples"><li>Pix e QR Code</li><li>Cartão de crédito</li><li>Débito e boleto, quando disponíveis</li></ul></article>' +
      '<article class="cartao"><h3>Modalidades de cobrança</h3><p>Consulta, retorno, mensal, trimestral, pacotes, e-books, cursos, materiais e cobranças avulsas. Valores fixos ou personalizados, com recorrência.</p></article>' +
      '<article class="cartao"><h3>Segurança</h3><p>Dados de cartão nunca ficam no sistema. O pagamento só é considerado confirmado quando o provedor avisa (webhook) e o servidor valida.</p><p class="nao-conectado" style="margin-top:.5rem">Asaas / Mercado Pago: não conectado</p></article></div>';
  };

  /* ---------- Serviços e contratos ---------- */
  PAGINAS.servicos = function () {
    var SV = [['Consulta individual', '60 min', 'Online/Presencial', '1', 'Avulsa'], ['Consulta de retorno', '40 min', 'Online/Presencial', '1', 'Avulsa'], ['Acompanhamento mensal', '—', 'Online', '2', 'Mensal'], ['Acompanhamento trimestral', '—', 'Online', '6', 'Trimestral'], ['Programa personalizado', 'Variável', 'Variável', 'Variável', 'Sob medida']];
    return titulo('Serviços e contratos', 'Cadastro de serviços e propostas personalizadas.', btn('Novo serviço', 'Demonstração: nada foi criado.', 'btn-primario')) +
      tabela(['Serviço', 'Duração', 'Modalidade', 'Consultas incluídas', 'Frequência', 'Preço', ''], SV.map(function (s) { return '<tr><td><b>' + s[0] + '</b></td><td>' + s[1] + '</td><td>' + s[2] + '</td><td>' + s[3] + '</td><td>' + s[4] + '</td><td>R$ 000,00</td><td>' + btn('Editar') + '</td></tr>'; })) +
      '<article class="cartao" style="margin-top:1rem"><h3>Proposta personalizada</h3><p style="margin-bottom:1rem">O profissional monta uma proposta; o paciente analisa e aceita no portal.</p><form class="form-linha" onsubmit="return false"><div><label>Paciente</label><select>' + PAC.map(function (p) { return '<option>' + p[1] + '</option>'; }).join('') + '</select></div>' + campo('Valor', 'R$ 000,00') + campo('Duração', '3 meses') + campo('Consultas incluídas', '6') + campo('Validade', '30 dias') + campo('Regra de cancelamento', 'Exemplo: 24h de antecedência') + '</form><p style="margin-top:1rem">' + btn('Enviar proposta (demo)', 'Demonstração: nenhuma proposta foi enviada.', 'btn-primario') + '</p></article>';
  };

  /* ---------- Conteúdos ---------- */
  PAGINAS.conteudos = function () {
    var IT = [['E-book de exemplo 1', 'E-book', 'Publicado'], ['E-book de exemplo 2', 'E-book', 'Rascunho'], ['Guia prático de exemplo', 'Guia', 'Publicado'], ['Checklist de exemplo', 'Checklist', 'Publicado'], ['Aula gravada de exemplo', 'Vídeo (YouTube)', 'Rascunho'], ['Apostila de exemplo', 'PDF', 'Rascunho']];
    return titulo('E-books e conteúdos', 'Gerencie materiais, vídeos e coleções.', btn('Adicionar material', 'Demonstração: nada foi criado.', 'btn-primario')) +
      tabela(['Título', 'Tipo', 'Acesso', 'Status', ''], IT.map(function (i, k) { return '<tr><td><b>' + i[0] + '</b></td><td>' + i[1] + '</td><td>' + (k % 2 ? 'Pacientes/compradores' : 'Gratuito') + '</td><td>' + st(i[2]) + '</td><td>' + btn('Editar') + ' ' + btn(i[2] === 'Publicado' ? 'Despublicar' : 'Publicar', 'Demonstração: o status não foi alterado.') + '</td></tr>'; })) +
      '<div class="grade g2" style="margin-top:1rem"><article class="cartao"><h3>Novo e-book (campos)</h3><form class="form-linha" onsubmit="return false">' + campo('Título', '') + campo('Subtítulo', '') + campo('Autor', '') + campo('Categoria', '') + campo('Preço', 'R$ 000,00') + campo('Link do sumário/prévia', '') + '</form></article>' +
      '<article class="cartao"><h3>Vídeo do YouTube</h3><p style="margin-bottom:.8rem">Cole a URL para incorporar. Pode ficar gratuito ou exclusivo.</p><div class="campo"><input type="text" id="yt-url" placeholder="https://www.youtube.com/watch?v=..." aria-label="URL do YouTube"><button class="btn btn-primario btn-sm" id="yt-btn">Visualizar</button></div><div class="video-box" id="yt-box" style="margin-top:1rem">O vídeo aparecerá aqui</div><p style="font-size:.8rem;margin-top:.6rem">Coleções e playlists, PDFs, apostilas, receitas e cursos seguem o mesmo cadastro.</p></article></div>';
  };

  /* ---------- Comunicação ---------- */
  PAGINAS.comunicacao = function () {
    var AUT = [['Confirmação de agendamento', 'Logo após agendar', true], ['Lembrete de consulta', '24 horas antes', true], ['Lembrete de consulta', '1 hora antes', true], ['Link do Meet', '10 minutos antes', true], ['Alteração/cancelamento', 'Imediato; cancela envios anteriores', true], ['Confirmação de pagamento', 'Após validação do servidor', true], ['Lembrete de vencimento', '2 dias antes', false], ['Aviso de novo documento', 'Imediato', true], ['Lembrete de retorno', 'Configurável', false]];
    return titulo('Comunicação e automações', 'Central de mensagens. Nada é enviado nesta fase.') +
      '<div class="grade g2"><article class="cartao"><h3>Central de automações</h3>' + AUT.map(function (a) { return '<label class="interruptor" style="font-weight:400;color:var(--grafite);margin:0"><span>' + a[0] + '<small style="display:block;color:var(--cinza)">' + a[1] + '</small></span><input type="checkbox"' + (a[2] ? ' checked' : '') + '></label>'; }).join('') + '<p class="nao-conectado" style="margin-top:.8rem">WhatsApp Business Cloud API (oficial): não conectado</p></article>' +
      '<div class="grade"><article class="cartao"><h3>Exemplo de fluxo — consulta às 15h</h3><div class="fluxo"><div><b>Ao agendar</b>Confirmação</div><div><b>14h do dia anterior</b>Lembrete de 24 horas</div><div><b>14h</b>Lembrete de 1 hora</div><div><b>14h50</b>Link do Meet</div></div><p style="font-size:.82rem;margin-top:.6rem">Se o horário mudar ou a consulta for cancelada, os envios programados são atualizados ou cancelados. O servidor controla os horários; a API do WhatsApp só envia.</p></article>' +
      '<article class="cartao"><h3>Caixa de entrada (exemplo)</h3><ul class="lista-simples">' + msgsSimHtml() + '<li><span>Paciente Exemplo<small>Posso remarcar para a tarde?</small></span>' + st('Pendente') + '</li><li><span>Paciente Exemplo 02<small>Obrigada pelo material!</small></span></li></ul></article></div></div>';
  };

  /* ---------- Relatórios ---------- */
  var relTipo = 'administrativos';
  PAGINAS.relatorios = function () {
    return titulo('Relatórios e indicadores', 'Administrativos, financeiros e clínicos ficam separados.') +
      '<div class="abas" id="abas-rel">' + [['administrativos', 'Administrativos'], ['financeiros', 'Financeiros'], ['clinicos', 'Clínicos']].map(function (a) { return '<button class="aba' + (relTipo === a[0] ? ' ativo' : '') + '" data-rel="' + a[0] + '">' + a[1] + '</button>'; }).join('') + '</div>' + relCorpo();
  };
  function relCorpo() {
    if (relTipo === 'financeiros') {
      return '<div class="grade g2"><article class="cartao"><h3>Receitas por mês (mil R$)</h3>' + barras([3.2, 3.8, 4.1, 4.6, 4.4, 5.0], ['jan', 'fev', 'mar', 'abr', 'mai', 'jun']) + '</article><article class="cartao"><h3>Serviços mais contratados</h3>' + barras([12, 9, 7, 4], ['Mensal', 'Retorno', 'Trimestral', 'Individual']) + '</article><article class="cartao"><h3>Materiais digitais vendidos</h3>' + barras([6, 4, 2], ['E-book 1', 'Guia', 'E-book 2']) + '</article><article class="cartao"><h3>Pagamentos pendentes</h3>' + kpi('Total pendente', 'R$ 000') + '</article></div>';
    }
    if (relTipo === 'clinicos') {
      return '<div class="so-prof"><p>Relatórios clínicos usam dados de prontuário. Acesso restrito ao profissional.</p></div><div class="grade g2"><article class="cartao"><h3>Evolução do peso — Paciente Exemplo</h3>' + linha(serie(PAC[7]), MESES, 78, 84) + '</article><article class="cartao"><h3>Comparação entre avaliações</h3>' + tabela(['Indicador', 'Mar', 'Jun'], ['<tr><td>Peso (kg)</td><td>82,4</td><td>79,1</td></tr>', '<tr><td>Cintura (cm)</td><td>00</td><td>00</td></tr>', '<tr><td>% gordura</td><td>00,0</td><td>00,0</td></tr>']) + '</article></div>';
    }
    return '<div class="grade g2"><article class="cartao"><h3>Consultas por mês</h3>' + barras([14, 16, 17, 19, 18, 21], ['jan', 'fev', 'mar', 'abr', 'mai', 'jun']) + '</article><article class="cartao"><h3>Frequência de atendimentos</h3>' + barras([9, 5, 3, 1], ['Semanal', 'Quinzenal', 'Mensal', 'Eventual']) + '</article><article class="cartao"><h3>Indicadores operacionais</h3><ul class="lista-simples"><li>Taxa de comparecimento<b>92%</b></li><li>Cancelamentos<b>3</b></li><li>Novos pacientes (mês)<b>2</b></li></ul></article></div>';
  }

  /* ---------- Configurações ---------- */
  PAGINAS.config = function () {
    return titulo('Configurações', 'Perfil profissional, integrações e segurança.') +
      '<div class="grade g2"><article class="cartao"><h3>Perfil profissional</h3><form class="form-linha" onsubmit="return false" style="grid-template-columns:1fr">' + campo('Nome profissional', 'A definir') + campo('Registro profissional', 'A definir') + campo('Logotipo e fotografia', 'A definir') + '</form><p class="nao-conectado" style="margin-top:.6rem">Nenhum dado profissional foi inventado.</p></article>' +
      '<article class="cartao"><h3>Integrações futuras</h3><ul class="lista-simples">' + ['OpenAI API', 'WhatsApp Business Cloud API', 'Google Calendar', 'Google Meet', 'Asaas / Mercado Pago', 'Geração de PDF'].map(function (i) { return '<li><span>' + i + '</span><span class="nao-conectado">Não conectado</span></li>'; }).join('') + '</ul></article>' +
      '<article class="cartao"><h3>Permissões</h3><ul class="lista-simples"><li><span>Profissional<small>Acesso total ao próprio ambiente</small></span>' + st('Ativa') + '</li><li><span>Assistente administrativo<small>Agenda e financeiro, sem prontuário</small></span>' + st('Inativa') + '</li><li><span>Paciente<small>Apenas as próprias informações</small></span>' + st('Ativa') + '</li></ul></article>' +
      '<article class="cartao"><h3>Segurança e LGPD</h3><ul class="lista-simples"><li>Autenticação e controle de acesso</li><li>Registro de operações</li><li>Criptografia e backups</li><li>Separação entre dados clínicos e administrativos</li><li>Dados de cada profissional isolados (preparado para expansão)</li></ul></article>' +
      '<article class="cartao"><h3>Simulações</h3><p>Limpa agendamentos, mensagens e remarcações simulados.</p><p style="margin-top:.8rem"><button class="btn btn-contorno btn-sm" id="limpar">Limpar simulações</button></p></article></div>';
  };

  /* ---------- Roteador ---------- */
  function rota() {
    var partes = (location.hash || '#/dashboard').replace('#/', '').split('?')[0].split('/');
    if (partes[0] === 'paciente') return { nome: 'paciente', id: partes[1], sec: partes[2] || 'identificacao' };
    return { nome: PAGINAS[partes[0]] ? partes[0] : 'dashboard' };
  }
  function render() {
    var r = rota(), ativoMenu = r.nome === 'paciente' ? 'pacientes' : r.nome;
    document.getElementById('app').innerHTML = r.nome === 'paciente' ? paginaPaciente(r.id, r.sec) : PAGINAS[r.nome]();
    document.getElementById('nav').innerHTML = MENU.map(function (m) {
      if (m.length === 1) return '<div class="grupo">' + m[0] + '</div>';
      return '<a href="#/' + m[0] + '"' + (m[0] === ativoMenu ? ' class="ativo" aria-current="page"' : '') + '>' + ic(m[2]) + m[1] + '</a>';
    }).join('') + '<a class="sair" href="index.html#/entrar">' + ic('out') + 'Sair (demo)</a>';
    document.getElementById('lateral').classList.remove('aberta');
    if (r.nome === 'pacientes') { pintarPacientes(); }
    var m = MENU.filter(function (x) { return x[0] === ativoMenu; })[0];
    document.title = (m ? m[1] : 'Painel') + ' — Painel profissional (protótipo)';
    window.scrollTo(0, 0);
  }
  function toast(t) {
    var el = document.createElement('div');
    el.className = 'toast'; el.setAttribute('role', 'status'); el.textContent = t;
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 2600);
  }
  function youtubeId(u) { var m = String(u).match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/); return m ? m[1] : null; }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.id === 'abrir') { document.getElementById('lateral').classList.toggle('aberta'); return; }
    if (b.id === 'limpar') { if (window.Demo) Demo.reset(); toast('Simulações limpas.'); render(); return; }
    if (b.dataset.toast) { toast(b.dataset.toast); return; }
    if (b.dataset.visao) { visao = b.dataset.visao; render(); return; }
    if (b.dataset.rel) { relTipo = b.dataset.rel; render(); return; }
    if (b.id === 'ia-gerar') { gerarIA(); return; }
    if (b.id === 'yt-btn') {
      var id = youtubeId(document.getElementById('yt-url').value), box = document.getElementById('yt-box');
      box.innerHTML = id ? '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '" title="Vídeo incorporado" allowfullscreen loading="lazy"></iframe>' : 'Link inválido. Use um link do YouTube.';
    }
  });
  document.addEventListener('input', function (e) { if (e.target.id === 'busca') pintarPacientes(); });
  document.addEventListener('change', function (e) { if (e.target.id === 'fil-st') pintarPacientes(); });
  window.addEventListener('hashchange', render);
  render();
})();
