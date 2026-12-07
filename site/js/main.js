/* Studio Victoria Augusto · interações e movimento */
(function () {
  'use strict';

  var CONFIG = {
    whatsapp: '5519995309968', // número com DDI + DDD, só dígitos
    nome: 'Victoria'
  };

  var calmo = document.documentElement.classList.contains('calmo');
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var linkWa = function (msg) { return 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(msg); };

  /* ---------- Links de WhatsApp ---------- */
  $$('[data-wa]').forEach(function (a) {
    a.href = linkWa(a.getAttribute('data-msg') || 'Oi, ' + CONFIG.nome + '!');
    a.target = '_blank';
    a.rel = 'noopener';
  });

  /* ---------- Menu do celular ---------- */
  var menu = $('[data-menu]');
  var abre = $('[data-abre-menu]');
  var fecha = $('[data-fecha-menu]');
  var main = $('main');
  function abrirMenu() {
    menu.hidden = false;
    requestAnimationFrame(function () { menu.classList.add('is-aberto'); });
    abre.setAttribute('aria-expanded', 'true');
    main.inert = true;
    document.body.style.overflow = 'hidden';
    if (window.lenis) window.lenis.stop();
    setTimeout(function () { var p = $('a', menu); if (p) p.focus(); }, 50);
  }
  function fecharMenu(foco) {
    menu.classList.remove('is-aberto');
    abre.setAttribute('aria-expanded', 'false');
    main.inert = false;
    document.body.style.overflow = '';
    if (window.lenis) window.lenis.start();
    setTimeout(function () { menu.hidden = true; }, calmo ? 0 : 650);
    if (foco !== false) abre.focus();
  }
  abre.addEventListener('click', abrirMenu);
  fecha.addEventListener('click', function () { fecharMenu(); });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { fecharMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) fecharMenu(); });

  /* ---------- Montador do pedido ---------- */
  var form = $('[data-pedido]');
  var msgEl = $('[data-pedido-msg]');
  var linkEl = $('[data-pedido-link]');
  function juntar(lista) {
    if (lista.length <= 1) return lista.join('');
    return lista.slice(0, -1).join(', ') + ' e ' + lista[lista.length - 1];
  }
  function montar() {
    var servicos = $$('input[name="servico"]:checked', form).map(function (i) { return i.value; });
    var periodo = ($('input[name="periodo"]:checked', form) || {}).value;
    var nome = form.nome.value.trim();
    var msg = 'Oi, ' + CONFIG.nome + '!' + (nome ? ' Aqui é ' + nome + '.' : '') + ' Vi seu site e quero agendar';
    msg += servicos.length ? ' ' + juntar(servicos) : ' um horário';
    if (periodo) msg += ', de preferência à ' + (periodo === 'manhã' ? 'manhã' : periodo === 'tarde' ? 'tarde' : 'noite');
    msg += '. Quais horários você tem livres?';
    msgEl.textContent = msg;
    linkEl.href = linkWa(msg);
  }
  form.addEventListener('input', montar);
  form.addEventListener('change', montar);
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  montar();

  /* ---------- Depoimentos ---------- */
  var vozes = $$('.voz');
  var conta = $('[data-vozes-conta]');
  var atual = 0;
  function mostrar(n, dir) {
    var velho = vozes[atual];
    atual = (n + vozes.length) % vozes.length;
    var novo = vozes[atual];
    conta.textContent = (atual + 1) + ' de ' + vozes.length;
    if (velho === novo) return;
    if (!calmo && window.gsap) {
      gsap.killTweensOf([velho, novo]);
      gsap.to(velho, { clipPath: dir > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)', duration: .6, ease: 'power3.inOut', onComplete: function () { velho.classList.remove('is-ativa'); gsap.set(velho, { clearProps: 'clipPath' }); } });
      novo.classList.add('is-ativa');
      gsap.fromTo(novo, { clipPath: dir > 0 ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)' }, { clipPath: 'inset(0 0% 0 0%)', duration: .8, ease: 'power3.inOut', delay: .15 });
    } else {
      velho.classList.remove('is-ativa');
      novo.classList.add('is-ativa');
    }
  }
  $('[data-vozes-prox]').addEventListener('click', function () { mostrar(atual + 1, 1); });
  $('[data-vozes-ant]').addEventListener('click', function () { mostrar(atual - 1, -1); });

  /* ---------- Topo some ao descer ---------- */
  var topo = $('[data-topo]');
  var ultimo = 0;
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    topo.classList.toggle('is-oculto', y > 300 && y > ultimo && menu.hidden);
    ultimo = y;
  }, { passive: true });

  /* ---------- Brilho rosé (como os stories) ---------- */
  $$('[data-brilho]').forEach(function (cv) {
    var ctx = cv.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var pontos = [], w, h, visivel = true, raf;
    function medir() {
      w = cv.offsetWidth; h = cv.offsetHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(110, w * h / 14000));
      pontos = [];
      for (var i = 0; i < n; i++) {
        pontos.push({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.4 + .3, f: Math.random() * Math.PI * 2, v: Math.random() * .8 + .2, s: Math.random() * .12 + .02 });
      }
    }
    function desenhar(t) {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < pontos.length; i++) {
        var p = pontos[i];
        var a = calmo ? .35 : (Math.sin(t * .001 * p.v + p.f) * .5 + .5) * .7;
        if (!calmo) { p.y -= p.s; if (p.y < -4) p.y = h + 4; }
        ctx.beginPath();
        ctx.fillStyle = 'rgba(232,180,195,' + a.toFixed(3) + ')';
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        if (p.r > 1.45 && a > .55) {
          ctx.fillStyle = 'rgba(247,241,238,' + (a * .5).toFixed(3) + ')';
          ctx.fillRect(p.x - p.r * 3, p.y - .25, p.r * 6, .5);
          ctx.fillRect(p.x - .25, p.y - p.r * 3, .5, p.r * 6);
        }
      }
    }
    function laco(t) { desenhar(t); if (visivel && !calmo) raf = requestAnimationFrame(laco); }
    medir();
    if (calmo) { desenhar(0); }
    else {
      new IntersectionObserver(function (e) {
        visivel = e[0].isIntersecting;
        cancelAnimationFrame(raf);
        if (visivel) raf = requestAnimationFrame(laco);
      }).observe(cv);
    }
    var tempo;
    window.addEventListener('resize', function () { clearTimeout(tempo); tempo = setTimeout(function () { medir(); if (calmo) desenhar(0); }, 200); });
  });

  /* ---------- Movimento ---------- */
  if (calmo || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  if (window.SplitText) gsap.registerPlugin(SplitText);

  // Rolagem suave
  if (window.Lenis) {
    var lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    window.lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var alvo = a.getAttribute('href');
        if (alvo.length < 2) return;
        var el = $(alvo);
        if (!el) return;
        e.preventDefault();
        lenis.scrollTo(el, { offset: -80 });
      });
    });
  }

  // Entrada do topo da página
  var mapa = $('[data-mapa]');
  var arco = $('.mapa__arco', mapa);
  gsap.set(arco, { strokeDasharray: 1, strokeDashoffset: 1 });
  var ent = gsap.timeline({ defaults: { ease: 'expo.out' } });
  ent.from('[data-linha]', { yPercent: 60, opacity: 0, duration: 1.3, stagger: .12 })
     .from('.hero__arco', { clipPath: 'inset(100% 0 0 0 round 999px 999px 24px 24px)', duration: 1.5, ease: 'expo.inOut' }, 0)
     .from('.hero__arco img', { scale: 1.35, duration: 2, ease: 'expo.out' }, .2)
     .from('.mapa__guia', { scaleY: 0, transformOrigin: '50% 0%', duration: 1.2, stagger: .12, ease: 'power3.inOut' }, .9)
     .to(arco, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut' }, 1.2)
     .from('.mapa__ponto', { scale: 0, transformOrigin: '50% 50%', transformBox: 'fill-box', duration: .6, stagger: .15, ease: 'back.out(3)' }, 1.6)
     .from('.hero__marcas li', { y: 10, opacity: 0, duration: .7, stagger: .1 }, 1.7)
     .from('[data-sobe]', { y: 24, opacity: 0, duration: 1, stagger: .1 }, .6)
     .from('.regua__traco', { scaleX: 0, duration: 1.6, ease: 'expo.inOut' }, .5)
     .from('.regua__itens li', { opacity: 0, y: 8, stagger: .08, duration: .8 }, 1.4)
     .from('.topo', { opacity: 0, duration: 1 }, .3);

  // Foto do topo com leve paralaxe
  gsap.to('.hero__arco img', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero__texto', { y: -60, opacity: .2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // Títulos por linha
  document.fonts.ready.then(function () {
    if (window.SplitText) {
      $$('[data-split]').forEach(function (el) {
        var s = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'linha-split' });
        gsap.from(s.lines, { yPercent: 105, duration: 1.1, stagger: .09, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
      });
    }
    ScrollTrigger.refresh();
  });

  // Manifesto: palavras acendem
  var manif = $('[data-palavras]');
  if (manif) {
    var partes = [];
    (function quebrar(no) {
      Array.prototype.slice.call(no.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
            var sp = document.createElement('span'); sp.className = 'palavra'; sp.textContent = p;
            frag.appendChild(sp); partes.push(sp);
          });
          no.replaceChild(frag, n);
        } else if (n.nodeType === 1) { quebrar(n); }
      });
    })(manif);
    gsap.fromTo(partes, { opacity: .14 }, { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: manif, start: 'top 78%', end: 'bottom 45%', scrub: true } });
  }
  gsap.from('.manifesto__assina', { opacity: 0, y: 20, duration: 1, scrollTrigger: { trigger: '.manifesto__assina', start: 'top 90%' } });

  // Serviços
  gsap.from('.serv', { y: 70, opacity: 0, duration: 1.1, stagger: .1, ease: 'expo.out', scrollTrigger: { trigger: '.servicos__grade', start: 'top 82%' } });
  gsap.from('.serv__foto img', { scale: 1.25, duration: 1.8, ease: 'expo.out', scrollTrigger: { trigger: '.serv--destaque', start: 'top 82%' } });

  // Faixa que acelera com a rolagem
  var trilho = $('[data-faixa]');
  if (trilho) {
    var x = 0, vel = 1, extra = 0;
    ScrollTrigger.create({ trigger: '.faixa', start: 'top bottom', end: 'bottom top', onUpdate: function (s) { extra = gsap.utils.clamp(-6, 6, s.getVelocity() / 300); } });
    gsap.ticker.add(function (t, dt) {
      var metade = trilho.scrollWidth / 2;
      extra *= .94;
      x -= (vel + Math.abs(extra)) * (extra < -.4 ? -1 : 1) * dt * .06;
      if (x <= -metade) x += metade;
      if (x > 0) x -= metade;
      trilho.style.transform = 'translate3d(' + x + 'px,0,0)';
    });
  }

  // Processo: régua se desenha
  gsap.fromTo('[data-linha-processo] span', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.passos', start: 'top 85%', end: 'top 35%', scrub: true } });
  gsap.from('.passo', { y: 50, opacity: 0, duration: 1, stagger: .14, ease: 'expo.out', scrollTrigger: { trigger: '.passos', start: 'top 80%' } });

  // Galeria com máscara
  $$('[data-revela]').forEach(function (el, i) {
    gsap.from(el, { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut', delay: (i % 3) * .08, scrollTrigger: { trigger: el, start: 'top 88%' } });
    var img = $('img', el);
    if (img) gsap.from(img, { scale: 1.3, duration: 1.8, ease: 'expo.out', delay: (i % 3) * .08, scrollTrigger: { trigger: el, start: 'top 88%' } });
  });

  // Dicas
  gsap.from('.dica', { y: 60, rotate: function (i) { return [-3, 2, -2, 3][i % 4]; }, opacity: 0, duration: 1.1, stagger: .1, ease: 'expo.out', scrollTrigger: { trigger: '.dicas__grade', start: 'top 82%' } });

  // Sobre, agendar, visita
  gsap.from('.sobre__texto > *', { y: 30, opacity: 0, duration: 1, stagger: .08, ease: 'expo.out', scrollTrigger: { trigger: '.sobre__texto', start: 'top 80%' } });
  gsap.from('.pedido fieldset', { y: 30, opacity: 0, duration: 1, stagger: .1, ease: 'expo.out', scrollTrigger: { trigger: '.pedido', start: 'top 85%' } });
  gsap.from('.bilhete', { y: 60, rotate: 3, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.bilhete', start: 'top 88%' } });
  gsap.from('.visita__onde > *', { y: 30, opacity: 0, duration: 1, stagger: .08, ease: 'expo.out', scrollTrigger: { trigger: '.visita__onde', start: 'top 82%' } });
  gsap.from('.duvida', { y: 20, opacity: 0, duration: .8, stagger: .07, ease: 'expo.out', scrollTrigger: { trigger: '.duvidas', start: 'top 82%' } });
  gsap.from('.final .btn', { y: 30, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.final', start: 'top 70%' } });

  // Botões magnéticos (só com mouse)
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    $$('.btn--rose, .redondo').forEach(function (b) {
      var xTo = gsap.quickTo(b, 'x', { duration: .5, ease: 'power3' });
      var yTo = gsap.quickTo(b, 'y', { duration: .5, ease: 'power3' });
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * .25);
        yTo((e.clientY - r.top - r.height / 2) * .35);
      });
      b.addEventListener('pointerleave', function () { xTo(0); yTo(0); });
    });
  }
})();
