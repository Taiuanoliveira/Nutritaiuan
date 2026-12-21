/* Portal do paciente — PROTÓTIPO. Todos os dados são fictícios. */
(function () {
  'use strict';

  var P = {
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
    file: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>',
    leaf: '<path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15"/><path d="M5 19c3-5 6-8 10-10"/>',
    book: '<path d="M4 4h10a4 4 0 0 1 4 4v13H8a4 4 0 0 1-4-4z"/><path d="M4 17a4 4 0 0 1 4-4h10"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.5A8 8 0 1 1 21 12z"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
    out: '<path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9"/>'
  };
  function ic(n, s) {
    s = s || 18;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[n] + '</svg>';
  }

  var MENU = [
    ['visao-geral', 'Visão geral', 'home'], ['perfil', 'Meu perfil', 'user'],
    ['consultas', 'Minhas consultas', 'clock'], ['agenda', 'Minha agenda', 'cal'],
    ['pagamentos', 'Meus pagamentos', 'card'], ['documentos', 'Meus documentos', 'file'],
    ['planos', 'Planos e materiais', 'leaf'], ['ebooks', 'E-books e conteúdos', 'book'],
    ['mensagens', 'Mensagens', 'chat'], ['historico', 'Histórico', 'chart'],
    ['config', 'Configurações', 'gear']
  ];

  /* ---------- Dados fictícios ---------- */
  var CONSULTAS = [
    ['18/03/2026', 'Consulta individual', 'Online', 'Realizada'],
    ['15/04/2026', 'Consulta de retorno', 'Online', 'Realizada'],
    ['20/05/2026', 'Consulta de retorno', 'Presencial', 'Realizada'],
    ['24/06/2026', 'Consulta de retorno', 'Online', 'Agendada'],
    ['22/07/2026', 'Reavaliação', 'Online', 'A confirmar']
  ];
  var PESO = [['mar', 82.4], ['abr', 80.9], ['mai', 79.8], ['jun', 79.1]];
  var PAGTOS = [
    ['Acompanhamento mensal — março', '05/03/2026', 'R$ 000,00', 'Pago', 'Pix'],
    ['Acompanhamento mensal — abril', '05/04/2026', 'R$ 000,00', 'Pago', 'Cartão'],
    ['Acompanhamento mensal — maio', '05/05/2026', 'R$ 000,00', 'Pago', 'Pix'],
    ['Acompanhamento mensal — junho', '05/06/2026', 'R$ 000,00', 'Pendente', '—']
  ];
  var DOCS = [
    ['Orientações da consulta de 20/05', 'PDF', '20/05/2026', 'Orientações'],
    ['Plano alimentar — revisão 2', 'PDF', '20/05/2026', 'Plano'],
    ['Resultados de exame (exemplo)', 'PDF', '12/05/2026', 'Exame'],
    ['Termo de consentimento (exemplo)', 'PDF', '18/03/2026', 'Termo']
  ];
  var VERSOES = [
    ['Plano inicial', '18/03/2026', 'Versão inicial do plano'],
    ['Revisão 1', '15/04/2026', 'Ajustes após o primeiro retorno'],
    ['Revisão 2', '20/05/2026', 'Versão atual']
  ];
  var MSGS = [
    ['ela', 'Olá! Lembrete: sua consulta de retorno está marcada para 24/06.', '10:02'],
    ['eu', 'Obrigado! Posso remarcar para o período da tarde?', '10:15'],
    ['ela', 'Pode sim. Veja os horários disponíveis na aba Minha agenda.', '10:20']
  ];
  var EVENTOS = [
    ['18/03/2026', 'Primeira consulta', 'Conversa inicial e definição de objetivos.'],
    ['18/03/2026', 'Plano inicial disponibilizado', 'Documento enviado ao portal.'],
    ['15/04/2026', 'Retorno e Revisão 1', 'Ajustes combinados na consulta.'],
    ['12/05/2026', 'Exame anexado', 'Documento enviado pelo paciente.'],
    ['20/05/2026', 'Retorno e Revisão 2', 'Plano atualizado.']
  ];

  var corStatus = { 'Realizada': 's-ok', 'Agendada': 's-info', 'A confirmar': 's-pend', 'Pago': 's-ok', 'Pendente': 's-pend' };
  function st(t) { return '<span class="status ' + (corStatus[t] || 's-cinza') + '">' + t + '</span>'; }
  function titulo(h, p, extra) {
    return '<div class="titulo-pg"><div><span class="etiqueta">Portal do paciente · demonstrativo</span><h1 style="font-size:1.9rem">' + h + '</h1>' + (p ? '<p>' + p + '</p>' : '') + '</div>' + (extra || '') + '</div>';
  }
  function tabela(cab, linhas) {
    return '<div class="rolagem"><table class="tabela"><thead><tr>' + cab.map(function (c) { return '<th>' + c + '</th>'; }).join('') + '</tr></thead><tbody>' + linhas.join('') + '</tbody></table></div>';
  }

  /* ---------- Gráfico SVG simples ---------- */
  function grafico() {
    var w = 520, h = 220, pl = 44, pr = 16, pt = 16, pb = 30;
    var min = 78, max = 84, n = PESO.length;
    function x(i) { return pl + i * (w - pl - pr) / (n - 1); }
    function y(v) { return pt + (max - v) * (h - pt - pb) / (max - min); }
    var s = '<svg class="grafico" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="Gráfico demonstrativo de peso ao longo de quatro meses">';
    [78, 80, 82, 84].forEach(function (g) {
      s += '<line x1="' + pl + '" x2="' + (w - pr) + '" y1="' + y(g) + '" y2="' + y(g) + '" stroke="#DCE4DF"/><text x="' + (pl - 8) + '" y="' + (y(g) + 4) + '" font-size="11" fill="#5E6A63" text-anchor="end">' + g + '</text>';
    });
    var pts = PESO.map(function (p, i) { return x(i) + ',' + y(p[1]); }).join(' ');
    s += '<polyline points="' + pts + '" fill="none" stroke="#28A66A" stroke-width="3" stroke-linejoin="round"/>';
    PESO.forEach(function (p, i) {
      s += '<circle cx="' + x(i) + '" cy="' + y(p[1]) + '" r="5" fill="#fff" stroke="#123D2D" stroke-width="2.5"/>' +
        '<text x="' + x(i) + '" y="' + (y(p[1]) - 11) + '" font-size="11" fill="#123D2D" text-anchor="middle" font-weight="600">' + String(p[1]).replace('.', ',') + '</text>' +
        '<text x="' + x(i) + '" y="' + (h - 8) + '" font-size="11" fill="#5E6A63" text-anchor="middle">' + p[0] + '</text>';
    });
    return s + '</svg>';
  }

  /* ---------- Calendário fictício (junho) ---------- */
  function calendario() {
    var nomes = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'], h = nomes.map(function (n) { return '<b>' + n + '</b>'; }).join('');
    var inicio = 1; /* junho de 2026 começa na segunda */
    for (var i = 0; i < inicio; i++) h += '<div class="vazio"></div>';
    for (var d = 1; d <= 30; d++) {
      var c = d === 24 ? ' marcado' : (d === 5 ? ' passado' : '');
      h += '<div class="' + c.trim() + '">' + d + '</div>';
    }
    return '<div class="cal">' + h + '</div>';
  }

  /* ---------- Páginas ---------- */
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function simAg() { return window.Demo ? Demo.get().agendamento : null; }
  function msgsSim() { return (window.Demo ? Demo.get().mensagens || [] : []).map(function (m) { return ['eu', esc(m[1]), m[2]]; }); }
  function kpiProx() {
    var a = simAg();
    return a ? '<div class="kpi"><small>Próxima consulta</small><b>' + esc(a.data) + ' · ' + esc(a.hora) + '</b>' + st('A confirmar') + '</div>' : '<div class="kpi"><small>Próxima consulta</small><b>24/06 · 15:30</b>' + st('Agendada') + '</div>';
  }
  function avisoSim() {
    var a = simAg();
    return a ? '<div class="privado"><p><strong>Simulação feita no site:</strong> ' + esc(a.servico) + ', ' + esc(a.data) + ' às ' + esc(a.hora) + '. Nada foi agendado de verdade.</p></div>' : '';
  }
  var PAGINAS = {};

  PAGINAS['visao-geral'] = function () {
    return titulo('Olá, Paciente Exemplo', 'Resumo do seu acompanhamento.') + avisoSim() +
      '<div class="kpis">' +
      kpiProx() +
      '<div class="kpi"><small>Pendência financeira</small><b>1 cobrança</b>' + st('Pendente') + '</div>' +
      '<div class="kpi"><small>Documentos disponíveis</small><b>4</b><span class="status s-cinza">2 novos</span></div>' +
      '<div class="kpi"><small>Materiais recebidos</small><b>3</b><span class="status s-cinza">demonstrativo</span></div></div>' +
      '<div class="grade g2">' +
      '<article class="cartao"><h3>Evolução do peso (exemplo)</h3><p style="margin-bottom:.6rem">Dado isolado não é diagnóstico. Valores fictícios.</p>' + grafico() + '</article>' +
      '<div class="grade">' +
      '<article class="cartao"><h3>Comunicados</h3><ul class="lista-simples">' +
      '<li><span>Novo plano disponível em Meus documentos<small>20/05/2026</small></span></li>' +
      '<li><span>Lembrete: consulta em 24/06<small>18/06/2026</small></span></li></ul></article>' +
      '<article class="cartao"><h3>Informações do acompanhamento</h3><ul class="lista-simples">' +
      '<li><span>Modalidade</span><b>Acompanhamento mensal</b></li>' +
      '<li><span>Consultas realizadas</span><b>3</b></li>' +
      '<li><span>Versão do plano</span><b>Revisão 2</b></li></ul></article></div></div>';
  };

  PAGINAS.perfil = function () {
    return titulo('Meu perfil', 'Seus dados cadastrais. Os campos abaixo são fictícios.') +
      '<div class="privado"><p><strong>Privacidade:</strong> você só vê as suas informações. Registros clínicos internos do profissional não aparecem aqui, a menos que ele os compartilhe.</p></div>' +
      '<article class="cartao"><form class="form-linha" onsubmit="return false">' +
      campo('Nome', 'Paciente Exemplo') + campo('Identificador', 'PAC-000128', true) + campo('E-mail', 'exemplo@email.com') +
      campo('Telefone', '(00) 00000-0000') + campo('Data de nascimento', '00/00/0000') + campo('Cadastro desde', '18/03/2026', true) +
      '</form><p style="margin-top:1rem"><button class="btn btn-primario btn-sm" data-toast="Demonstração: nada foi salvo.">Salvar alterações</button></p></article>';
  };
  function campo(l, v, ro) {
    return '<div><label>' + l + '</label><input type="text" value="' + v + '"' + (ro ? ' readonly' : '') + '></div>';
  }

  PAGINAS.consultas = function () {
    return titulo('Minhas consultas', 'Histórico e próximos atendimentos.') +
      tabela(['Data', 'Tipo', 'Modalidade', 'Status', ''], CONSULTAS.concat(simAg() ? [[simAg().data + ' (simulação)', simAg().servico, 'Online', 'A confirmar']] : []).map(function (c) {
        var meet = c[3] === 'Agendada' ? '<button class="btn btn-contorno btn-sm" data-toast="Demonstração: o link do Meet seria exibido aqui.">Link da consulta</button>' : '';
        return '<tr><td>' + c[0] + '</td><td>' + c[1] + '</td><td>' + c[2] + '</td><td>' + st(c[3]) + '</td><td>' + meet + '</td></tr>';
      }));
  };

  PAGINAS.agenda = function () {
    return titulo('Minha agenda', 'Junho de 2026 (exemplo).') +
      '<div class="grade g2"><article class="cartao">' + calendario() +
      '<p style="margin-top:1rem;font-size:.82rem"><span class="status s-ok">verde claro</span> consulta realizada · <span class="status" style="background:var(--verde);color:#fff">verde</span> consulta agendada</p></article>' +
      '<article class="cartao"><h3>Próxima consulta</h3><p>24/06/2026 às 15:30 · Online</p><p style="margin:1rem 0 .4rem"><b>Pedir remarcação</b></p>' +
      '<div class="opcoes" id="horarios">' + ['25/06 · 09:00', '25/06 · 14:00', '26/06 · 10:30'].map(function (h) { return '<button class="opcao" data-hor="' + h + '">' + h + '</button>'; }).join('') + '</div>' +
      '<p style="margin-top:1rem"><button class="btn btn-primario btn-sm" id="remarcar">Solicitar remarcação</button></p></article></div>';
  };

  PAGINAS.pagamentos = function () {
    return titulo('Meus pagamentos', 'Valores ilustrativos. Não existe cobrança real.') +
      '<div class="aviso" style="margin-bottom:1.2rem"><p>Futuramente, o status será confirmado pelo provedor de pagamento e validado pelo sistema. Nenhum dado de cartão é guardado aqui.</p></div>' +
      tabela(['Descrição', 'Vencimento', 'Valor', 'Status', 'Forma', ''], PAGTOS.map(function (p) {
        var b = p[3] === 'Pendente' ? '<button class="btn btn-primario btn-sm" data-toast="Demonstração: nenhum pagamento é processado.">Pagar (demo)</button>' : '<button class="btn btn-contorno btn-sm" data-toast="Demonstração: o recibo seria baixado aqui.">Recibo</button>';
        return '<tr><td>' + p[0] + '</td><td>' + p[1] + '</td><td>' + p[2] + '</td><td>' + st(p[3]) + '</td><td>' + p[4] + '</td><td>' + b + '</td></tr>';
      }));
  };

  PAGINAS.documentos = function () {
    return titulo('Meus documentos', 'Arquivos compartilhados com você pelo profissional.') +
      tabela(['Documento', 'Tipo', 'Data', 'Categoria', ''], DOCS.map(function (d) {
        return '<tr><td>' + d[0] + '</td><td>' + d[1] + '</td><td>' + d[2] + '</td><td><span class="status s-cinza">' + d[3] + '</span></td><td><button class="btn btn-contorno btn-sm" data-toast="Demonstração: não há arquivo real.">Baixar</button></td></tr>';
      }));
  };

  PAGINAS.planos = function () {
    return titulo('Planos e materiais', 'Cada revisão é guardada. Versões anteriores nunca são sobrescritas.') +
      '<div class="grade g2"><article class="cartao"><h3>Histórico de versões do plano</h3><div class="linha-tempo" style="margin-top:1rem">' +
      VERSOES.map(function (v) { return '<div class="evento"><b>' + v[0] + '</b> ' + (v[0] === 'Revisão 2' ? st('Agendada').replace('s-info', 's-ok').replace('Agendada', 'Atual') : '') + '<br><small>' + v[1] + ' · ' + v[2] + '</small></div>'; }).join('') + '</div></article>' +
      '<article class="cartao"><h3>Materiais de apoio</h3><ul class="lista-simples">' +
      ['Checklist de exemplo', 'Guia prático de exemplo', 'Receitas de exemplo'].map(function (m) { return '<li><span>' + m + '<small>Material demonstrativo</small></span><button class="btn btn-contorno btn-sm" data-toast="Demonstração: sem arquivo real.">Abrir</button></li>'; }).join('') +
      '</ul></article></div>';
  };

  PAGINAS.ebooks = function () {
    return titulo('E-books e conteúdos adquiridos', 'Materiais liberados para a sua conta (exemplos).') +
      '<div class="grade g3">' + ['Título do e-book 1', 'Título do e-book 2'].map(function (t) {
        return '<article class="cartao"><div class="capa" style="max-width:180px">' + t + '<small>Exemplo</small></div><h3>' + t + '</h3><p style="margin-bottom:.8rem">Acesso liberado (demonstração).</p><button class="btn btn-primario btn-sm" data-toast="Demonstração: não há arquivo real.">Ler / baixar</button></article>';
      }).join('') +
      '<article class="cartao"><div class="video-box" style="margin-bottom:.8rem">Vídeo exclusivo (exemplo)</div><h3>Aula exclusiva</h3><p>Área futura de vídeos para pacientes e compradores.</p></article></div>';
  };

  PAGINAS.mensagens = function () {
    return titulo('Mensagens', 'Conversa demonstrativa. Nenhuma mensagem é enviada.') +
      '<article class="cartao"><div class="chat" id="chat">' + MSGS.concat(msgsSim()).map(balao).join('') + '</div>' +
      '<form class="campo" style="margin-top:1rem" id="form-msg"><input type="text" id="txt-msg" placeholder="Escreva uma mensagem (apenas demonstração)" aria-label="Mensagem"><button class="btn btn-primario btn-sm" type="submit">Enviar</button></form></article>';
  };
  function balao(m) { return '<div class="msg ' + m[0] + '">' + m[1] + '<small>' + m[2] + '</small></div>'; }

  PAGINAS.historico = function () {
    return titulo('Histórico de acompanhamento', 'Linha do tempo do seu processo.') +
      '<div class="grade g2"><article class="cartao"><div class="linha-tempo">' +
      EVENTOS.map(function (e) { return '<div class="evento"><b>' + e[1] + '</b><br><small>' + e[0] + '</small><p style="font-size:.88rem">' + e[2] + '</p></div>'; }).join('') + '</div></article>' +
      '<article class="cartao"><h3>Evolução registrada</h3>' + grafico() + '<p style="font-size:.82rem;margin-top:.5rem">Gráfico ilustrativo. Interpretação de resultados é feita pelo profissional.</p></article></div>';
  };

  PAGINAS.config = function () {
    function sw(t, on) { return '<label class="interruptor" style="font-weight:400;color:var(--grafite);margin:0"><span>' + t + '</span><input type="checkbox"' + (on ? ' checked' : '') + '></label>'; }
    return titulo('Configurações da conta', 'Preferências demonstrativas.') +
      '<div class="grade g2"><article class="cartao"><h3>Notificações</h3>' +
      sw('Lembrete de consulta', true) + sw('Aviso de novo documento', true) + sw('Aviso de pagamento', false) + sw('Comunicados', true) +
      '<p style="font-size:.8rem;margin-top:.8rem">Futuramente poderão ser enviadas por WhatsApp. Nada é enviado agora.</p></article>' +
      '<article class="cartao"><h3>Segurança e privacidade</h3><div class="form-linha" style="grid-template-columns:1fr"><div><label>Senha atual</label><input type="password" value="••••••••"></div><div><label>Nova senha</label><input type="password"></div></div>' +
      '<p style="margin-top:1rem"><button class="btn btn-primario btn-sm" data-toast="Demonstração: nada foi alterado.">Atualizar</button></p></article>' +
      '<article class="cartao"><h3>Simulações</h3><p>Limpa agendamento, mensagens e remarcação simulados.</p><p style="margin-top:.8rem"><button class="btn btn-contorno btn-sm" id="limpar">Limpar simulações</button></p></article></div>';
  };

  /* ---------- Roteador ---------- */
  function rota() {
    var h = (location.hash || '#/visao-geral').replace('#/', '').split('?')[0];
    return PAGINAS[h] ? h : 'visao-geral';
  }
  function render() {
    var r = rota();
    document.getElementById('app').innerHTML = PAGINAS[r]();
    document.getElementById('nav').innerHTML = MENU.map(function (m) {
      return '<a href="#/' + m[0] + '"' + (m[0] === r ? ' class="ativo" aria-current="page"' : '') + '>' + ic(m[2]) + m[1] + '</a>';
    }).join('') + '<a class="sair" href="index.html#/entrar">' + ic('out') + 'Sair (demo)</a>';
    document.getElementById('lateral').classList.remove('aberta');
    var nome = MENU.filter(function (m) { return m[0] === r; })[0];
    document.title = (nome ? nome[1] : 'Portal') + ' — Portal do paciente (protótipo)';
    window.scrollTo(0, 0);
  }
  function toast(t) {
    var el = document.createElement('div');
    el.className = 'toast'; el.setAttribute('role', 'status'); el.textContent = t;
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 2600);
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.id === 'abrir') { document.getElementById('lateral').classList.toggle('aberta'); return; }
    if (b.id === 'remarcar') {
      var sel = document.querySelector('#horarios .sel');
      if (!sel) { toast('Escolha um horário primeiro.'); return; }
      if (window.Demo) Demo.set('remarcacao', sel.dataset.hor);
      toast('Solicitação registrada (demonstração). Aparece no painel.'); return;
    }
    if (b.id === 'limpar') { if (window.Demo) Demo.reset(); toast('Simulações limpas.'); render(); return; }
    if (b.dataset.toast) { toast(b.dataset.toast); return; }
    if (b.dataset.hor) {
      document.querySelectorAll('#horarios .opcao').forEach(function (o) { o.classList.remove('sel'); });
      b.classList.add('sel');
    }
  });
  document.addEventListener('submit', function (e) {
    if (e.target.id !== 'form-msg') return;
    e.preventDefault();
    var i = document.getElementById('txt-msg'), v = i.value.trim();
    if (!v) return;
    var c = document.getElementById('chat');
    var d = document.createElement('div'); d.className = 'msg eu';
    d.textContent = v;
    var s = document.createElement('small'); s.textContent = 'agora (demo — não enviada)';
    d.appendChild(s); c.appendChild(d); c.scrollTop = c.scrollHeight; i.value = '';
    if (window.Demo) { var l = Demo.get().mensagens || []; l.push(['eu', v, 'enviada (demo)']); Demo.set('mensagens', l); }
  });
  window.addEventListener('hashchange', render);
  render();
})();
