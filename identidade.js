/* =====================================================================
   IDENTIDADE PROFISSIONAL — o ÚNICO arquivo que você edita para colocar
   seus dados reais. Tudo que ficar vazio ('') continua mostrando o texto
   demonstrativo. Nada aqui é inventado: só preencha com informações
   verdadeiras e só depois de ter o direito de usá-las (formação concluída,
   registro profissional ativo etc.).

   Como editar no GitHub: abra este arquivo, clique no lápis, troque os
   textos entre aspas e confirme (Commit changes). Não apague aspas,
   vírgulas nem chaves.
   ===================================================================== */
window.IDENTIDADE = {
  /* Marca */
  nome: '',              /* Ex.: 'Maria da Silva'. Vazio = "Seu Nome Profissional" */
  areaAtuacao: '',       /* Ex.: 'Nutrição'. Vazio = "Nutrição" */
  registro: '',          /* Ex.: 'CRN-0 00000'. Só preencha se for real */
  logoUrl: '',           /* Link da imagem do logotipo (pode ser do Cloudinary) */
  fotoUrl: '',           /* Link da sua foto profissional (Cloudinary) */

  /* Página inicial (se vazio, usa o texto demonstrativo) */
  heroTitulo: '',
  heroTexto: '',

  /* Página "Sobre mim" (cada campo vazio continua demonstrativo) */
  sobre: {
    apresentacao: '',
    formacao: '',
    especializacoes: '',
    experiencia: '',
    filosofia: '',
    registro: ''
  },

  /* Contato (aparece no rodapé quando preenchido) */
  contato: {
    email: '',
    whatsapp: '',        /* Só números, com DDD. Ex.: '75999999999' */
    instagram: '',       /* Só o nome de usuário, sem @ */
    cidade: ''
  }
};

/* Aplica a marca nos elementos marcados com data-ident (não edite). */
(function () {
  'use strict';
  var ID = window.IDENTIDADE || {};
  var SVG = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21c-4-3-7-6.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 3.5-3 7-7 10z"/></svg>';
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function urlSegura(u) { return /^https:\/\//i.test(u || '') ? u : ''; }

  window.Ident = {
    nome: function () { return ID.nome || 'Seu Nome Profissional'; },
    area: function () { return ID.areaAtuacao || 'Nutrição'; },
    esc: esc,
    urlSegura: urlSegura,
    logoHtml: function () {
      var u = urlSegura(ID.logoUrl);
      return u ? '<img src="' + esc(u) + '" alt="Logotipo de ' + esc(this.nome()) + '" style="width:36px;height:36px;border-radius:10px;object-fit:cover">' : SVG;
    },
    aplicar: function () {
      var self = this;
      [].forEach.call(document.querySelectorAll('[data-ident="nome"]'), function (el) { el.textContent = self.nome(); });
      [].forEach.call(document.querySelectorAll('[data-ident="logo"]'), function (el) {
        if (urlSegura(ID.logoUrl)) { el.innerHTML = self.logoHtml(); el.style.background = 'none'; }
      });
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { window.Ident.aplicar(); });
  else window.Ident.aplicar();
})();
