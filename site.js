/* Site público — PROTÓTIPO. Todos os dados abaixo são demonstrativos. */
(function () {
  'use strict';
  var ID = window.IDENTIDADE || {}, SB = ID.sobre || {}, CT = ID.contato || {};
  var esc = (window.Ident && Ident.esc) || function (t) { return String(t); };

  /* ---------- Ícones ---------- */
  var P = {
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.5A8 8 0 1 1 21 12z"/>',
    repeat: '<path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    book: '<path d="M4 4h10a4 4 0 0 1 4 4v13H8a4 4 0 0 1-4-4z"/><path d="M4 17a4 4 0 0 1 4-4h10"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    heart: '<path d="M12 21c-4-3-7-6.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 3.5-3 7-7 10z"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
    video: '<rect x="3" y="5" width="13" height="14" rx="2"/><path d="M16 10l5-3v10l-5-3z"/>',
    file: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>',
    check: '<path d="M5 13l4 4L19 7"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3v12H4z"/><circle cx="12" cy="13" r="3.5"/>'
  };
  function ic(n, s) {
    s = s || 22;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[n] + '</svg>';
  }
  function icone(n) { return '<div class="icone">' + ic(n) + '</div>'; }

  /* ---------- Dados demonstrativos ---------- */
  var SERVICOS = [
    { n: 'Consulta individual', d: 'Primeiro encontro para entender sua história, rotina e objetivos.', i: 'user', f: 'Avulsa' },
    { n: 'Consulta de retorno', d: 'Reavaliação do que foi combinado, com ajustes quando necessário.', i: 'repeat', f: 'Avulsa' },
    { n: 'Acompanhamento mensal', d: 'Consultas e contato organizados dentro de um ciclo de um mês.', i: 'cal', f: 'Mensal' },
    { n: 'Acompanhamento trimestral', d: 'Ciclo mais longo, para quem prefere um processo contínuo.', i: 'chart', f: 'Trimestral' },
    { n: 'Programas personalizados', d: 'Formato montado conforme a necessidade e a frequência de cada pessoa.', i: 'star', f: 'Sob medida' },
    { n: 'Avaliações nutricionais', d: 'Registro organizado de medidas e indicadores ao longo do tempo.', i: 'heart', f: 'Avulsa' },
    { n: 'Serviços e materiais digitais', d: 'E-books, guias e conteúdos para estudar no seu ritmo.', i: 'book', f: 'Digital' }
  ];

  var ETAPAS = [
    ['Conhecimento inicial', 'Você conhece o serviço e tira dúvidas administrativas. Essa conversa não é uma consulta nutricional.'],
    ['Necessidades e objetivos', 'Definição do que você busca e de qual formato faz mais sentido.'],
    ['Contratação', 'Escolha da modalidade adequada, com condições apresentadas de forma clara.'],
    ['Agendamento', 'Seleção de serviço, data e horário disponíveis.'],
    ['Atendimento', 'Consulta com avaliação e orientações individualizadas.'],
    ['Acompanhamento e avaliações', 'Registro da evolução e acesso ao seu material no portal.'],
    ['Reavaliações e ajustes', 'Revisão periódica e atualização das orientações.']
  ];

  var BENEFICIOS = [
    ['Atendimento individualizado', 'Cada pessoa tem rotina, preferências e necessidades próprias.', 'user'],
    ['Organização', 'Consultas, documentos e materiais reunidos em um só lugar.', 'file'],
    ['Evolução visível', 'Gráficos e histórico para acompanhar o processo ao longo do tempo.', 'chart'],
    ['Acolhimento', 'Linguagem clara e respeito ao seu ritmo.', 'heart'],
    ['Privacidade', 'Suas informações ficam disponíveis apenas para você e para o profissional.', 'shield'],
    ['Flexibilidade', 'Modalidades com frequências diferentes, sem presumir um modelo único.', 'repeat']
  ];

  var FAQ = [
    ['Este site já atende pacientes?', 'Não. Este é um protótipo visual. Nenhum atendimento, pagamento ou agendamento é realizado.'],
    ['Como serão os valores?', 'Os valores serão configurados futuramente para cada modalidade de serviço.'],
    ['O atendimento será online ou presencial?', 'A estrutura prevê diferentes modalidades. As opções reais serão definidas antes de qualquer funcionamento.'],
    ['Como meus dados serão tratados?', 'O projeto considera a LGPD desde o início: acesso restrito, separação entre dados clínicos e administrativos e registro de operações.'],
    ['Posso comprar e-books e materiais?', 'No protótipo, os materiais são ilustrativos e não há compra real. Futuramente haverá uma área de acesso ao que for adquirido.'],
    ['A conversa inicial é uma consulta?', 'Não. A conversa inicial é administrativa, para explicar os serviços. A consulta nutricional é um atendimento à parte.']
  ];

  var DEPOS = [
    ['Texto ilustrativo para mostrar onde ficará um depoimento real, com autorização da pessoa.', 'Nome do paciente'],
    ['Segundo exemplo de layout. Nenhum depoimento real foi inventado ou atribuído a alguém.', 'Nome do paciente'],
    ['Terceiro espaço reservado, apenas para visualizar a composição da seção.', 'Nome do paciente']
  ];

  var MATERIAIS = [
    { t: 'E-book de exemplo 1', c: 'E-book', tema: 'Rotina alimentar' },
    { t: 'E-book de exemplo 2', c: 'E-book', tema: 'Planejamento' },
    { t: 'Guia prático de exemplo', c: 'Guia', tema: 'Planejamento' },
    { t: 'Checklist de exemplo', c: 'Checklist', tema: 'Rotina alimentar' },
    { t: 'Receitas de exemplo', c: 'Receitas', tema: 'Receitas' },
    { t: 'Aula gravada de exemplo', c: 'Vídeo', tema: 'Educação' }
  ];

  var EBOOKS = [
    ['Título do e-book 1', 'Subtítulo demonstrativo'],
    ['Título do e-book 2', 'Subtítulo demonstrativo'],
    ['Título do e-book 3', 'Subtítulo demonstrativo']
  ];

  /* ---------- Menu e rotas ---------- */
  var MENU = [
    ['inicio', 'Início'], ['sobre', 'Sobre mim'], ['servicos', 'Serviços'],
    ['acompanhamento', 'Acompanhamento'], ['conteudos', 'Conteúdos'], ['ebooks', 'E-books'],
    ['como-funciona', 'Como funciona'], ['agendamento', 'Agendamento']
  ];

  function cabecalho(titulo, texto, etiqueta) {
    return '<div class="cabecalho-pagina"><div class="container"><span class="etiqueta">' + (etiqueta || 'Protótipo') + '</span><h1>' + titulo + '</h1><p>' + texto + '</p></div></div>';
  }
  function fotoBox(clara) {
    var u = window.Ident ? Ident.urlSegura(ID.fotoUrl) : '';
    if (u) return '<img src="' + esc(u) + '" alt="Foto de ' + esc(Ident.nome()) + '" loading="lazy" style="width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:24px">';
    return '<div class="foto' + (clara ? ' clara' : '') + '">' + ic('camera', 40).replace('width="40" height="40"', 'width="40" height="40"') + '<div><strong>Espaço para fotografia profissional</strong><br>Imagem demonstrativa</div></div>';
  }
  function cartaoServico(s) {
    return '<article class="cartao">' + icone(s.i) + '<h3>' + s.n + '</h3><p>' + s.d + '</p><div class="preco">Valor: configurável futuramente · ' + s.f + '</div></article>';
  }
  function faqHtml() {
    return FAQ.map(function (f) { return '<details><summary>' + f[0] + '</summary><p>' + f[1] + '</p></details>'; }).join('');
  }
  function etapasHtml() {
    return '<div class="etapas">' + ETAPAS.map(function (e) { return '<div class="etapa"><div><h3>' + e[0] + '</h3><p>' + e[1] + '</p></div></div>'; }).join('') + '</div>';
  }
  function ctaFinal() {
    return '<section class="bloco"><div class="container centro"><h2>Conheça os serviços</h2><p class="sub">Veja as modalidades previstas e simule o fluxo de agendamento.</p><a class="btn btn-primario" href="#/servicos">Ver serviços</a> <a class="btn btn-contorno" href="#/agendamento">Simular agendamento</a></div></section>';
  }

  var PAGINAS = {};

  PAGINAS.inicio = function () {
    return '' +
      '<section class="hero"><div class="container"><div>' +
      '<span class="etiqueta" style="color:#8be0b3">Nutrição · protótipo</span>' +
      '<h1>' + (ID.heroTitulo ? esc(ID.heroTitulo) : 'Cuidado nutricional <em>claro</em>, organizado e feito para você') + '</h1>' +
      '<p>' + (ID.heroTexto ? esc(ID.heroTexto) : 'Texto demonstrativo de apresentação. Aqui ficará a proposta de trabalho, com linguagem acolhedora e profissional.') + '</p>' +
      '<div class="acoes"><a class="btn btn-primario" href="#/servicos">Conhecer serviços</a><a class="btn btn-contorno" href="#/como-funciona">Como funciona</a></div>' +
      '</div>' + fotoBox(false) + '</div></section>' +

      '<section class="bloco"><div class="container"><div class="centro"><span class="etiqueta">Proposta</span><h2>Uma forma organizada de acompanhar sua alimentação</h2><p class="sub">Espaço reservado para a proposta real de trabalho, a ser escrita futuramente.</p></div>' +
      '<div class="grade g3">' + BENEFICIOS.slice(0, 3).map(function (b) { return '<article class="cartao">' + icone(b[2]) + '<h3>' + b[0] + '</h3><p>' + b[1] + '</p></article>'; }).join('') + '</div></div></section>' +

      '<section class="bloco alt"><div class="container"><div class="centro"><span class="etiqueta">Serviços</span><h2>Modalidades previstas</h2><p class="sub">Nem todo paciente tem a mesma frequência. Por isso há formatos diferentes.</p></div>' +
      '<div class="grade g3">' + SERVICOS.slice(0, 6).map(cartaoServico).join('') + '</div>' +
      '<p class="centro" style="margin-top:1.5rem"><a class="btn btn-contorno" href="#/servicos">Ver todas as modalidades</a></p></div></section>' +

      '<section class="bloco"><div class="container"><div class="centro"><span class="etiqueta">Passo a passo</span><h2>Como funciona o acompanhamento</h2></div><div style="max-width:760px;margin:1.5rem auto 0">' + etapasHtml() + '</div></div></section>' +

      '<section class="bloco alt"><div class="container"><div class="centro"><span class="etiqueta">Benefícios</span><h2>O que você encontra</h2></div>' +
      '<div class="grade g3" style="margin-top:1.5rem">' + BENEFICIOS.map(function (b) { return '<article class="cartao">' + icone(b[2]) + '<h3>' + b[0] + '</h3><p>' + b[1] + '</p></article>'; }).join('') + '</div></div></section>' +

      '<section class="bloco"><div class="container"><div class="centro"><span class="etiqueta">Conteúdos</span><h2>Materiais educativos</h2><p class="sub">Vídeos, guias e checklists organizados por tema.</p></div>' +
      '<div class="grade g3">' + MATERIAIS.slice(2, 5).map(function (m) { return '<article class="cartao"><span class="tag demo">Demonstrativo</span><h3>' + m.t + '</h3><p>' + m.c + ' · ' + m.tema + '</p></article>'; }).join('') + '</div>' +
      '<p class="centro" style="margin-top:1.5rem"><a class="btn btn-contorno" href="#/conteudos">Abrir biblioteca</a></p></div></section>' +

      '<section class="bloco alt"><div class="container"><div class="centro"><span class="etiqueta">E-books</span><h2>Materiais digitais</h2></div>' +
      '<div class="grade g3" style="max-width:820px;margin:1.5rem auto 0">' + EBOOKS.map(function (e) { return '<div><div class="capa">' + e[0] + '<small>' + e[1] + '</small></div></div>'; }).join('') + '</div>' +
      '<p class="centro" style="margin-top:1.5rem"><a class="btn btn-primario" href="#/ebooks">Ver e-books</a></p></div></section>' +

      '<section class="bloco"><div class="container"><div class="centro"><span class="etiqueta">Depoimentos</span><h2>Espaço para relatos reais</h2><p class="sub">Os textos abaixo são apenas ilustrativos.</p></div>' +
      '<div class="grade g3">' + DEPOS.map(function (d) { return '<article class="cartao depo"><span class="tag demo">Exemplo ilustrativo</span><blockquote>“' + d[0] + '”</blockquote><div class="quem">' + d[1] + '</div></article>'; }).join('') + '</div></div></section>' +

      '<section class="bloco alt"><div class="container" style="max-width:780px"><div class="centro"><span class="etiqueta">Dúvidas</span><h2>Perguntas frequentes</h2></div><div style="margin-top:1.5rem">' + faqHtml() + '</div></div></section>' +
      ctaFinal();
  };

  PAGINAS.sobre = function () {
    var campos = [
      ['Apresentação pessoal', 'Texto sobre você, escrito futuramente com informações verdadeiras.', SB.apresentacao],
      ['Formação acadêmica', 'Instituição, curso e ano — a preencher.', SB.formacao],
      ['Especializações', 'Cursos e pós-graduações — a preencher.', SB.especializacoes],
      ['Experiência profissional', 'Locais e períodos — a preencher.', SB.experiencia],
      ['Filosofia de trabalho', 'Seus princípios de atendimento — a preencher.', SB.filosofia],
      ['Informações profissionais e registro', 'Registro profissional, quando aplicável — a preencher.', SB.registro || ID.registro]
    ];
    var algum = campos.some(function (c) { return c[2]; });
    return cabecalho('Sobre mim', algum ? 'Quem atende você.' : 'Todos os campos desta página são demonstrativos. Nenhuma formação, registro ou especialização foi atribuída.', algum ? (ID.nome ? esc(ID.nome) : 'Perfil') : null) +
      '<section class="bloco"><div class="container"><div class="grade g2" style="align-items:start"><div>' + fotoBox(true) + '</div><div class="grade">' +
      campos.map(function (c) { return c[2] ? '<article class="cartao"><h3>' + c[0] + '</h3><p>' + esc(c[2]) + '</p></article>' : '<article class="cartao"><span class="tag demo">Campo a preencher</span><h3>' + c[0] + '</h3><p>' + c[1] + '</p></article>'; }).join('') +
      '</div></div></div></section>';
  };

  PAGINAS.servicos = function () {
    return cabecalho('Serviços', 'Modalidades previstas. Valores, duração e regras serão configuráveis futuramente.') +
      '<section class="bloco"><div class="container"><div class="grade g3">' + SERVICOS.map(cartaoServico).join('') + '</div>' +
      '<div class="aviso" style="margin-top:2rem"><p><strong>Importante:</strong> nenhuma contratação está disponível. Esta página apenas mostra a estrutura.</p></div></div></section>' + ctaFinal();
  };

  PAGINAS.acompanhamento = function () {
    var blocos = [
      ['Acompanhamento mensal', 'Ciclo de um mês com consultas e contato organizados.', ['Consultas conforme o plano combinado', 'Avaliações registradas no portal', 'Materiais de apoio']],
      ['Acompanhamento trimestral', 'Ciclo de três meses para um processo contínuo.', ['Reavaliações periódicas', 'Histórico de evolução', 'Ajustes ao longo do período']],
      ['Programa personalizado', 'Formato montado conforme a necessidade de cada pessoa.', ['Frequência definida individualmente', 'Proposta com condições específicas', 'Aceite pelo próprio portal (futuro)']]
    ];
    return cabecalho('Acompanhamento', 'Como o processo contínuo é organizado. A frequência varia de pessoa para pessoa.') +
      '<section class="bloco"><div class="container"><div class="grade g3">' + blocos.map(function (b) {
        return '<article class="cartao"><h3>' + b[0] + '</h3><p>' + b[1] + '</p><ul style="list-style:none;margin-top:1rem">' + b[2].map(function (i) { return '<li style="display:flex;gap:.5rem;font-size:.9rem;color:var(--cinza);margin-bottom:.5rem"><span style="color:var(--verde);flex:none">' + ic('check', 18) + '</span>' + i + '</li>'; }).join('') + '</ul></article>';
      }).join('') + '</div></div></section>' +
      '<section class="bloco alt"><div class="container"><div class="centro"><h2>Etapas do acompanhamento</h2></div><div style="max-width:760px;margin:1.5rem auto 0">' + etapasHtml() + '</div></div></section>';
  };

  var filtroCat = 'Todos';
  PAGINAS.conteudos = function () {
    var cats = ['Todos', 'E-book', 'Guia', 'Checklist', 'Receitas', 'Vídeo'];
    return cabecalho('Conteúdos', 'Biblioteca com filtros por tipo de material. Todos os itens são exemplos.') +
      '<section class="bloco"><div class="container">' +
      '<div class="filtros" id="filtros">' + cats.map(function (c) { return '<button class="chip' + (c === filtroCat ? ' ativo' : '') + '" data-cat="' + c + '">' + c + '</button>'; }).join('') + '</div>' +
      '<div class="grade g3" id="lista-materiais"></div>' +
      '<div class="cartao" style="margin-top:2.5rem"><h3>Testar incorporação de vídeo do YouTube</h3><p>Cole o link de um vídeo para ver como ele ficará incorporado. Nada é salvo.</p>' +
      '<div class="campo" style="margin:1rem 0"><input type="text" id="yt-url" placeholder="https://www.youtube.com/watch?v=..." aria-label="Link do YouTube"><button class="btn btn-primario btn-sm" id="yt-btn">Visualizar</button></div>' +
      '<div class="video-box" id="yt-box">O vídeo aparecerá aqui</div></div>' +
      '</div></section>';
  };
  function pintarMateriais() {
    var el = document.getElementById('lista-materiais');
    if (!el) return;
    var itens = MATERIAIS.filter(function (m) { return filtroCat === 'Todos' || m.c === filtroCat; });
    el.innerHTML = itens.length ? itens.map(function (m) {
      var video = m.c === 'Vídeo';
      return '<article class="cartao"><span class="tag demo">Demonstrativo</span>' + (video ? '<div class="video-box" style="margin-top:.8rem">' + ic('video', 34) + '</div>' : '') + '<h3>' + m.t + '</h3><p>' + m.c + ' · ' + m.tema + '</p><div class="preco">Acesso: gratuito (exemplo)</div></article>';
    }).join('') : '<p>Nenhum material neste filtro.</p>';
  }
  function youtubeId(u) {
    var m = String(u).match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : null;
  }

  PAGINAS.ebooks = function () {
    return cabecalho('E-books e materiais digitais', 'Vitrine demonstrativa. Não há venda real e os botões estão desativados.') +
      '<section class="bloco"><div class="container"><div class="grade g3">' + EBOOKS.map(function (e, i) {
        return '<article class="cartao"><div class="capa" style="max-width:220px">' + e[0] + '<small>' + e[1] + '</small></div><h3>' + e[0] + '</h3><p>Descrição demonstrativa, com sumário ou prévia a ser inserido futuramente.</p><div class="preco">Preço: configurável futuramente</div><p style="margin-top:1rem"><button class="btn btn-primario btn-sm" disabled>Compra indisponível (demo)</button></p></article>';
      }).join('') + '</div></div></section>';
  };

  PAGINAS['como-funciona'] = function () {
    return cabecalho('Como funciona', 'As etapas previstas de um acompanhamento, da apresentação aos ajustes.') +
      '<section class="bloco"><div class="container" style="max-width:760px">' + etapasHtml() + '</div></section>' + ctaFinal();
  };

  /* ---------- Agendamento simulado ---------- */
  var ag = { passo: 1, servico: null, data: null, hora: null };
  function proximosDias() {
    var out = [], d = new Date(), n = 0;
    var sem = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
    while (out.length < 6 && n < 20) {
      d = new Date(d.getTime() + 86400000); n++;
      if (d.getDay() !== 0 && d.getDay() !== 6) {
        out.push(sem[d.getDay()] + ' ' + ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2));
      }
    }
    return out;
  }
  var HORAS = ['08:00', '09:00', '10:30', '14:00', '15:30', '17:00'];
  PAGINAS.agendamento = function () {
    return cabecalho('Agendamento', 'Simulação do fluxo. Os horários são fictícios e nada é agendado.') +
      '<section class="bloco"><div class="container" style="max-width:820px"><div class="aviso" style="margin-bottom:1.5rem"><p><strong>Simulação:</strong> nenhum dado é enviado ou salvo.</p></div><div id="ag"></div></div></section>';
  };
  function pintarAgendamento() {
    var el = document.getElementById('ag');
    if (!el) return;
    var nomes = ['Serviço', 'Data', 'Horário', 'Condições', 'Confirmação'];
    var h = '<div class="passos">' + nomes.map(function (n, i) {
      var c = i + 1 === ag.passo ? ' ativo' : (i + 1 < ag.passo ? ' feito' : '');
      return '<div class="passo' + c + '">' + (i + 1) + '. ' + n + '</div>';
    }).join('') + '</div>';
    if (ag.passo === 1) {
      h += '<h3>Escolha o serviço</h3><div class="opcoes" style="margin-top:1rem">' + SERVICOS.slice(0, 5).map(function (s) {
        return '<button class="opcao' + (ag.servico === s.n ? ' sel' : '') + '" data-serv="' + s.n + '">' + s.n + '</button>';
      }).join('') + '</div>';
    } else if (ag.passo === 2) {
      h += '<h3>Escolha a data</h3><div class="opcoes" style="margin-top:1rem">' + proximosDias().map(function (d) {
        return '<button class="opcao' + (ag.data === d ? ' sel' : '') + '" data-data="' + d + '">' + d + '</button>';
      }).join('') + '</div>';
    } else if (ag.passo === 3) {
      h += '<h3>Horários disponíveis (fictícios)</h3><div class="opcoes" style="margin-top:1rem">' + HORAS.map(function (x) {
        return '<button class="opcao' + (ag.hora === x ? ' sel' : '') + '" data-hora="' + x + '">' + x + '</button>';
      }).join('') + '</div>';
    } else if (ag.passo === 4) {
      h += '<h3>Condições comerciais</h3><div class="cartao" style="margin-top:1rem"><p><strong>' + ag.servico + '</strong><br>' + ag.data + ' às ' + ag.hora + '<br>Valor: a configurar futuramente<br>Pagamento: não haverá cobrança nesta simulação</p></div>';
    } else {
      h += '<div class="cartao centro"><div class="icone" style="margin:0 auto">' + ic('check') + '</div><h3>Simulação concluída</h3><p>' + ag.servico + ' · ' + ag.data + ' às ' + ag.hora + '<br><strong>Nenhum agendamento foi realizado.</strong></p><p style="margin-top:.8rem;font-size:.88rem">Veja essa simulação no <a href="portal.html#/consultas" style="color:var(--verde);font-weight:600">portal do paciente</a> e no <a href="painel.html#/agenda" style="color:var(--verde);font-weight:600">painel profissional</a>.</p><p style="margin-top:1rem"><button class="btn btn-contorno btn-sm" data-acao="reiniciar">Recomeçar</button></p></div>';
    }
    if (ag.passo < 5) {
      var pode = (ag.passo === 1 && ag.servico) || (ag.passo === 2 && ag.data) || (ag.passo === 3 && ag.hora) || ag.passo === 4;
      h += '<div style="display:flex;gap:.6rem;margin-top:1.5rem">' +
        (ag.passo > 1 ? '<button class="btn btn-contorno btn-sm" data-acao="voltar">Voltar</button>' : '') +
        '<button class="btn btn-primario btn-sm" data-acao="avancar"' + (pode ? '' : ' disabled') + '>' + (ag.passo === 4 ? 'Concluir simulação' : 'Continuar') + '</button></div>';
    }
    el.innerHTML = h;
  }

  PAGINAS.entrar = function () {
    return cabecalho('Entrar', 'Login real (módulo em teste) e acesso demonstrativo aos ambientes do protótipo.') +
      '<section class="bloco"><div class="container"><article class="cartao" style="max-width:820px;margin:0 auto 1.2rem"><span class="tag">Módulo em teste</span><h3>Minha conta (login real)</h3><p>Entre com o Google ou com e-mail e senha, ou crie sua conta. O cadastro pede nome completo e WhatsApp. Só funciona depois de configurar o Firebase.</p><p style="margin-top:1rem"><a class="btn btn-primario btn-sm" href="conta.html">Entrar</a> <a class="btn btn-contorno btn-sm" href="conta.html?aba=cadastro">Criar conta</a></p></article><div class="grade g2" style="max-width:820px;margin:auto">' +
      '<article class="cartao">' + icone('user') + '<h3>Portal do paciente</h3><p>Visão do paciente, com dados fictícios.</p><p style="margin-top:1rem"><a class="btn btn-primario btn-sm" href="portal.html">Abrir portal (demonstração)</a></p></article>' +
      '<article class="cartao">' + icone('chart') + '<h3>Painel profissional</h3><p>Área administrativa, com dados fictícios.</p><p style="margin-top:1rem"><a class="btn btn-primario btn-sm" href="painel.html">Abrir painel (demonstração)</a></p></article>' +
      '</div><p class="centro" style="margin-top:1.5rem;font-size:.85rem">O portal e o painel usam dados fictícios e ainda não estão ligados à conta real.</p></div></section>';
  };

  /* ---------- Rodapé ---------- */
  function rodape() {
    var linhasContato = [];
    if (CT.email) linhasContato.push('<a href="mailto:' + esc(CT.email) + '">' + esc(CT.email) + '</a>');
    var wa = String(CT.whatsapp || '').replace(/\D/g, '');
    if (wa) linhasContato.push('<a href="https://wa.me/55' + wa + '" rel="noopener">WhatsApp</a>');
    if (CT.instagram) linhasContato.push('<a href="https://instagram.com/' + encodeURIComponent(CT.instagram) + '" rel="noopener">Instagram</a>');
    if (CT.cidade) linhasContato.push('<p>' + esc(CT.cidade) + '</p>');
    var bloco1 = ID.nome ? '<div><h3>' + esc(ID.nome) + '</h3><p>' + esc(ID.areaAtuacao || 'Nutrição') + (ID.registro ? ' · ' + esc(ID.registro) : '') + '</p>' + linhasContato.join('') + '</div>' : '<div><h3>Seu Nome Profissional</h3><p>Espaço demonstrativo para um futuro consultório de Nutrição. Nome, logotipo e dados profissionais serão inseridos futuramente.</p>' + linhasContato.join('') + '</div>';
    return '<div class="container"><div class="grade g3">' + bloco1 +
      '<div><h3>Navegação</h3>' + MENU.slice(0, 5).map(function (m) { return '<a href="#/' + m[0] + '">' + m[1] + '</a>'; }).join('') + '</div>' +
      '<div><h3>Mais</h3>' + MENU.slice(5).map(function (m) { return '<a href="#/' + m[0] + '">' + m[1] + '</a>'; }).join('') + '<a href="#/entrar">Entrar</a></div></div>' +
      '<div class="base">Protótipo sem atendimento nem pagamentos reais. A página Minha conta é um módulo em teste e só funciona depois de configurar o Firebase. Política de privacidade: a definir.</div></div>';
  }

  /* ---------- Roteador ---------- */
  function rota() {
    var h = (location.hash || '#/inicio').replace('#/', '').split('?')[0];
    return PAGINAS[h] ? h : 'inicio';
  }
  function render() {
    var r = rota();
    document.getElementById('app').innerHTML = PAGINAS[r]();
    document.getElementById('menu').innerHTML = MENU.map(function (m) {
      return '<a href="#/' + m[0] + '"' + (m[0] === r ? ' class="ativo" aria-current="page"' : '') + '>' + m[1] + '</a>';
    }).join('') + '<a href="#/entrar" class="entrar">Entrar</a>';
    document.getElementById('menu').classList.remove('aberto');
    document.getElementById('burger').setAttribute('aria-expanded', 'false');
    document.getElementById('rodape').innerHTML = rodape();
    if (r === 'conteudos') pintarMateriais();
    if (r === 'agendamento') pintarAgendamento();
    window.scrollTo(0, 0);
    var t = PAGINAS[r] && MENU.filter(function (m) { return m[0] === r; })[0];
    document.title = (t ? t[1] : r === 'entrar' ? 'Entrar' : 'Início') + ' — Protótipo Nutrição';
  }

  /* ---------- Eventos ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('button, a');
    if (!t) return;
    if (t.id === 'burger') {
      var m = document.getElementById('menu'), ab = m.classList.toggle('aberto');
      t.setAttribute('aria-expanded', ab ? 'true' : 'false');
      return;
    }
    if (t.dataset && t.dataset.cat) { filtroCat = t.dataset.cat; render(); return; }
    if (t.id === 'yt-btn') {
      var id = youtubeId(document.getElementById('yt-url').value), box = document.getElementById('yt-box');
      box.innerHTML = id ? '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '" title="Vídeo incorporado" allowfullscreen loading="lazy"></iframe>' : 'Link inválido. Use um link do YouTube.';
      return;
    }
    if (t.dataset && t.dataset.serv) { ag.servico = t.dataset.serv; pintarAgendamento(); return; }
    if (t.dataset && t.dataset.data) { ag.data = t.dataset.data; pintarAgendamento(); return; }
    if (t.dataset && t.dataset.hora) { ag.hora = t.dataset.hora; pintarAgendamento(); return; }
    if (t.dataset && t.dataset.acao) {
      var a = t.dataset.acao;
      if (a === 'avancar' && !t.disabled) { ag.passo++; if (ag.passo === 5 && window.Demo) Demo.set('agendamento', { servico: ag.servico, data: ag.data, hora: ag.hora }); }
      if (a === 'voltar') ag.passo--;
      if (a === 'reiniciar') ag = { passo: 1, servico: null, data: null, hora: null };
      pintarAgendamento();
    }
  });
  window.addEventListener('hashchange', render);
  render();
})();
