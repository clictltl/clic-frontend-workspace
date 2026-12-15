// Página dos guias: botões do cabeçalho, sumário recolhível em telas pequenas e marcação da seção que
// está na tela. Embutido em cada página pelo appDocs.ts. Sem ele, a página e o sumário continuam funcionando.
(function () {
  // Aberto pelo botão "Guia" do app (aba 'clic-guide', ver AppHeader.vue): "Abrir o app" vira "Voltar ao app",
  // que fecha esta aba e devolve o editor como estava. Nunca abre um segundo editor.
  var back = document.querySelector('[data-back-to-app]');
  var appTab = function () {
    try {
      return window.name === 'clic-guide' && window.opener && !window.opener.closed ? window.opener : null;
    } catch (e) {
      return null;
    }
  };
  if (back && appTab()) {
    var label = back.getAttribute('data-back-to-app');
    back.querySelector('.label').textContent = label;
    back.title = label;
    back.classList.add('is-back');
    back.addEventListener('click', function (e) {
      var opener = appTab();
      if (!opener) return; // o editor foi fechado: segue o link e abre o app
      e.preventDefault();
      opener.focus();
      window.close();
    });
  }

  // Imprimir ou salvar PDF: a janela de impressão do navegador. As imagens do texto carregam só perto da
  // tela (loading="lazy"); antes de imprimir, todas são pedidas, e a impressão espera (no máximo 15 s).
  var loadAllImages = function () {
    var pending = [];
    document.querySelectorAll('img[loading="lazy"]').forEach(function (img) {
      img.loading = 'eager';
      if (!img.complete) {
        pending.push(new Promise(function (done) {
          img.addEventListener('load', done, { once: true });
          img.addEventListener('error', done, { once: true });
        }));
      }
    });
    return Promise.all(pending);
  };
  // Ctrl+P ou o menu do navegador: pede as imagens (as que chegarem a tempo saem no papel)
  window.addEventListener('beforeprint', loadAllImages);
  document.querySelectorAll('[data-print]').forEach(function (button) {
    var label = button.querySelector('.label');
    var text = label.textContent;
    button.addEventListener('click', function () {
      if (button.disabled) return;
      button.disabled = true;
      label.textContent = button.getAttribute('data-print');
      var timeout = new Promise(function (done) { setTimeout(done, 15000); });
      Promise.race([loadAllImages(), timeout]).then(function () {
        button.disabled = false;
        label.textContent = text;
        window.print();
      });
    });
  });

  var details = document.querySelector('.toc details');
  if (!details) return;
  var small = window.matchMedia('(max-width: 900px)');
  var sync = function () { details.open = !small.matches; };
  sync();
  small.addEventListener('change', sync);
  // Em telas pequenas, escolher uma seção fecha o sumário
  details.addEventListener('click', function (e) {
    if (small.matches && e.target.closest('a')) details.open = false;
  });

  var links = {};
  details.querySelectorAll('a[href^="#"]').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
  var headings = Array.prototype.slice.call(document.querySelectorAll('.doc h2[id], .doc h3[id]'));
  var current = null;
  var update = function () {
    var limit = document.querySelector('.doc-header').offsetHeight + 24;
    var found = null;
    for (var i = 0; i < headings.length; i++) {
      if (headings[i].getBoundingClientRect().top <= limit) found = headings[i]; else break;
    }
    var link = found && links[found.id];
    if (link === current) return;
    if (current) current.classList.remove('active');
    if (link) link.classList.add('active');
    current = link;
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
})();
