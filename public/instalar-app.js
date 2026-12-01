// Instalar el juego como app (pantalla completa, con icono en el móvil).
// Añade el manifiesto si falta, registra un service worker mínimo y muestra un botón «Instalar app»
// mientras no se esté jugando ya como app. El botón se oculta al empezar a usar el juego.
(function () {
  var d = document, n = navigator;
  var guion = d.currentScript;
  var base = guion && guion.src ? guion.src.replace(/[^/]*(\?.*)?$/, '') : '/';
  var app = matchMedia('(display-mode: fullscreen)').matches || matchMedia('(display-mode: standalone)').matches || n.standalone === true;
  var en = !/^es|^ca|^gl|^eu/i.test(n.language || 'es');

  function meta(nombre, valor) { if (d.querySelector('meta[name="' + nombre + '"]')) return; var m = d.createElement('meta'); m.name = nombre; m.content = valor; d.head.appendChild(m); }
  function enlace(rel, href) { if (d.querySelector('link[rel="' + rel + '"]')) return; var l = d.createElement('link'); l.rel = rel; l.href = href; d.head.appendChild(l); }
  enlace('manifest', base + 'manifest-app.webmanifest');
  enlace('apple-touch-icon', base + 'icono-app-192.png');
  meta('mobile-web-app-capable', 'yes');
  meta('apple-mobile-web-app-capable', 'yes');
  meta('apple-mobile-web-app-status-bar-style', 'black-translucent');
  if ('serviceWorker' in n) n.serviceWorker.register(base + 'sw-app.js').catch(function () {});
  if (app) return;

  var aviso = null, boton = null;
  var ios = /iphone|ipad|ipod/i.test(n.userAgent) || (n.platform === 'MacIntel' && n.maxTouchPoints > 1);
  var estilo = 'position:fixed;z-index:2147483000;right:calc(env(safe-area-inset-right,0px) + 8px);font:500 11px system-ui,sans-serif;color:#f6e7c1;background:rgba(24,34,60,.72);border:1px solid rgba(240,181,69,.55);border-radius:14px;box-shadow:0 2px 8px rgba(0,0,0,.3);';

  function mostrar() {
    if (boton || app) return;
    boton = d.createElement('button');
    boton.type = 'button';
    boton.setAttribute('style', estilo + 'bottom:calc(env(safe-area-inset-bottom,0px) + 6px);padding:2px 8px;cursor:pointer;display:flex;align-items:center;gap:5px;opacity:.85;');
    boton.innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#f0b545" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M6 10l6 6 6-6M4 21h16"/></svg>' + (en ? 'Install app' : 'Instalar app');
    boton.addEventListener('click', function (e) {
      e.stopPropagation();
      if (aviso) { aviso.prompt(); aviso.userChoice.finally(function () { aviso = null; quitar(); }); }
      else if (ios) iosAyuda();
    });
    d.body.appendChild(boton);
    // se retira en cuanto se empieza a usar el juego
    setTimeout(function () { d.addEventListener('pointerdown', function f(e) { if (boton && !boton.contains(e.target)) { quitar(); d.removeEventListener('pointerdown', f, true); } }, true); }, 600);
  }
  function quitar() { if (boton) { boton.remove(); boton = null; } }
  function iosAyuda() {
    var c = d.createElement('div');
    c.setAttribute('style', estilo + 'bottom:calc(env(safe-area-inset-bottom,0px) + 34px);padding:8px 12px;display:flex;align-items:center;gap:10px;white-space:nowrap;');
    c.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f0b545" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3M7 8l5-5 5 5"/><path d="M5 12v8h14v-8"/></svg>' +
      '<span>→</span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f0b545" stroke-width="2.2" stroke-linecap="round"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/></svg>' +
      '<span>' + (en ? 'Add to Home Screen' : 'Añadir a pantalla de inicio') + '</span>';
    d.body.appendChild(c);
    setTimeout(function () { c.remove(); }, 6000);
    c.addEventListener('click', function () { c.remove(); });
  }
  addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); aviso = e; if (d.body) mostrar(); else addEventListener('DOMContentLoaded', mostrar); });
  addEventListener('appinstalled', function () { app = true; quitar(); });
  if (ios) { if (d.body) mostrar(); else addEventListener('DOMContentLoaded', mostrar); }
})();
