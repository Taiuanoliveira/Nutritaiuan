/* Estado compartilhado da DEMONSTRAÇÃO (guardado só neste navegador). Nada é enviado. */
(function () {
  'use strict';
  var K = 'nutri-demo', mem = {};
  function ler() { try { return JSON.parse(localStorage.getItem(K)) || {}; } catch (e) { return mem; } }
  window.Demo = {
    get: function () { return ler(); },
    set: function (k, v) { var d = ler(); d[k] = v; mem = d; try { localStorage.setItem(K, JSON.stringify(d)); } catch (e) {} },
    reset: function () { mem = {}; try { localStorage.removeItem(K); } catch (e) {} }
  };
})();
