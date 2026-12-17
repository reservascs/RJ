// Menu suspenso de idiomas no celular
(function () {
  var box = document.querySelector('.lang-flags');
  if (!box) return;
  var css = document.createElement('style');
  css.textContent =
    '.lang-atual{display:none}' +
    '@media (max-width:760px){' +
    '.lang-flags{position:relative!important;display:block!important}' +
    '.lang-flags .lang-atual{display:flex;align-items:center;gap:5px;background:#fff;color:#0d3b2e;border:0;border-radius:6px;padding:5px 8px;font-size:12px;cursor:pointer}' +
    '.lang-flags .lang-flag{display:none!important}' +
    '.lang-flags.aberto .lang-flag:not([style*="none"]){display:flex!important;align-items:center;gap:8px;width:100%;height:auto!important;margin:0!important;padding:10px 12px!important;background:none!important;border:0!important;opacity:1!important;color:#0d3b2e;font-size:14px;white-space:nowrap}' +
    '.lang-flags.aberto .lang-menu{display:block}' +
    '.lang-flags img{width:22px!important;height:15px!important;object-fit:cover}' +
    '.lang-menu{display:none;position:absolute;right:0;top:calc(100% + 4px);min-width:140px;background:#fff;border-radius:8px;box-shadow:0 6px 18px rgba(0,0,0,.2);overflow:hidden;z-index:1000}' +
    '}' +
    '@media (min-width:761px){.lang-menu{display:contents}}';
  document.head.appendChild(css);

  var menu = document.createElement('div');
  menu.className = 'lang-menu';
  box.querySelectorAll('.lang-flag').forEach(function (b) {
    var nome = document.createElement('span');
    nome.className = 'lang-nome';
    nome.textContent = b.getAttribute('aria-label');
    b.appendChild(nome);
    menu.appendChild(b);
  });
  css.textContent += '@media (min-width:761px){.lang-nome{display:none}}';

  var atual = document.createElement('button');
  atual.type = 'button';
  atual.className = 'lang-atual';
  atual.setAttribute('aria-label', 'Idioma');
  box.appendChild(atual);
  box.appendChild(menu);

  function atualizar() {
    var lang = document.documentElement.lang.slice(0, 2);
    var b = menu.querySelector('[data-lang="' + lang + '"]') || menu.querySelector('[data-lang="pt"]');
    atual.innerHTML = '🌐 <img src="' + b.querySelector('img').getAttribute('src') + '" alt=""> ' + b.dataset.lang.toUpperCase() + ' ▾';
  }
  new MutationObserver(atualizar).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  atualizar();

  document.addEventListener('click', function (e) {
    if (atual.contains(e.target)) box.classList.toggle('aberto');
    else box.classList.remove('aberto');
  });
})();
