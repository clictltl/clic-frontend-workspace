// Página dos guias: sumário recolhível em telas pequenas e marcação da seção que está na tela.
// Embutido em cada página pelo appDocs.ts. Sem ele, a página e o sumário continuam funcionando.
(function () {
  // Imprimir ou salvar PDF: a janela de impressão do navegador
  document.querySelectorAll('[data-print]').forEach(function (button) {
    button.addEventListener('click', function () { window.print(); });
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
