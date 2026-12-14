/* Podcasts y videos de Filosofía práctica.
   Para agregar un video: pega su código de YouTube en "yt" (lo que va después de /shorts/ o de v=).
   Para agregar un podcast: sube el MP3 a la carpeta audio/ y escribe su nombre en "mp3". */
var FP_MEDIA = {
  "semana-0": { temas: [
    { n: 0, titulo: "Bienvenida", mp3: "tema-0.mp3", podcast: "Bienvenida al taller",
      videos: [
        { t: "La bitácora", tipo: "La idea", yt: "IcGPwoSlaPQ" },
        { t: "Séneca", tipo: "Una vida", yt: "TwuBYyPMebk" },
        { t: "Estrena tu diario", tipo: "La práctica", yt: "9Ht0od9qLqw" } ] } ] },
  "semana-1": { temas: [
    { n: 1, titulo: "Lo que está en tus manos", mp3: "tema-1.mp3", podcast: "Qué depende de ti, según Epicteto",
      videos: [
        { t: "El arquero", tipo: "La idea", yt: "E15QzW0UoUQ" },
        { t: "Epicteto", tipo: "Una vida", yt: "mL8UQ6-cAJA" },
        { t: "Dos columnas", tipo: "La práctica", yt: "s0fTjPzdzOo" },
        { t: "Un día sin tu transporte de siempre", tipo: "El reto", yt: "TDA0arv1kNM" } ] },
    { n: 2, titulo: "El instante entre lo que pasa y lo que haces", mp3: "tema-2.mp3", podcast: "Cómo frenar la ira antes de reaccionar",
      videos: [
        { t: "El primer impulso", tipo: "La idea", yt: "JLCIwirCfcY" },
        { t: "Nelson Mandela", tipo: "Una vida", yt: "JbgohrPrmTk" },
        { t: "SABIO por escrito", tipo: "La práctica", yt: "A1cwjxxtGWA" },
        { t: "Un día sin quejarte", tipo: "El reto", yt: "Z--2JE5dxko" } ] } ] },
  "semana-2": { temas: [
    { n: 3, titulo: "El carácter se entrena", mp3: "tema-3.mp3", podcast: "El carácter es un oficio diario",
      videos: [
        { t: "El carácter es un oficio", tipo: "La idea", yt: "2Hr7x5kDCd4" },
        { t: "Débora Arango", tipo: "Una vida", yt: "0FalDN52bkw" },
        { t: "Una virtud para hoy", tipo: "La práctica", yt: "-mgnXNS1K3o" },
        { t: "Treinta segundos de agua fría", tipo: "El reto", yt: "VB57-0hU3VE" } ] },
    { n: 4, titulo: "Cuidarte para poder cuidar", mp3: "tema-4.mp3", podcast: "Cuidarte primero para cuidar a otros",
      videos: [
        { t: "El corazón se alimenta primero", tipo: "La idea", yt: "SrRreKHc4oU" },
        { t: "Héctor Abad Gómez", tipo: "Una vida", yt: "NQvj6MP2gng" },
        { t: "Acerca un círculo", tipo: "La práctica", yt: "-7Xh0FiVuuU" },
        { t: "Un servicio que cueste algo", tipo: "El reto", yt: "rNAAJM-cFPw" } ] } ] },
  "semana-3": { temas: [
    { n: 5, titulo: "Mira desde más arriba", mp3: "tema-5.mp3", podcast: "Mira tus problemas desde arriba",
      videos: [
        { t: "Aleja el mapa", tipo: "La idea", yt: "EPAW0WDpM2Q" },
        { t: "Yuri Gagarin", tipo: "Una vida", yt: "6zAIMpIwEhU" },
        { t: "La visión desde arriba", tipo: "La práctica", yt: "nDTqys-0ttA" },
        { t: "Un día sin redes ni noticias", tipo: "El reto", yt: "oKaopRa2coM" } ] },
    { n: 6, titulo: "Otra idea del éxito", mp3: "tema-6.mp3", podcast: "Otra idea del éxito",
      videos: [
        { t: "La meta que se aleja", tipo: "La idea", yt: "rqHUxIUteNE" },
        { t: "Carlos Finlay", tipo: "Una vida", yt: "j0iIEfbiwe0" },
        { t: "Tres columnas", tipo: "La práctica", yt: "0wkoNw6unSU" },
        { t: "Un día sin compras", tipo: "El reto", yt: "hl33d-8Jw_o" } ] } ] },
  "semana-4": { temas: [
    { n: 7, titulo: "Tu fórmula para seguir", mp3: "tema-7.mp3", podcast: "Cómo armar tu fórmula al alta",
      videos: [
        { t: "La fórmula al alta", tipo: "La idea", yt: "aj5uwxKVTA0" },
        { t: "Marco Aurelio", tipo: "Una vida", yt: "hDgxgjnMplk" },
        { t: "Escribe tu fórmula", tipo: "La práctica", yt: "1xcMcMtZ0B4" },
        { t: "Tu reto del mes", tipo: "El reto", yt: "trXeHKo9eDw" } ] } ] }
};

(function () {
  var semanaBox = document.querySelector('[data-media]');
  var temaBoxes = document.querySelectorAll('[data-media-tema]');
  if (!semanaBox && !temaBoxes.length) return;
  var box = document.body;
  function buscarTema(n) {
    for (var k in FP_MEDIA) { var ts = FP_MEDIA[k].temas; for (var i = 0; i < ts.length; i++) if (String(ts[i].n) === String(n)) return ts[i]; }
    return null;
  }

  var css = document.createElement('style');
  css.textContent = [
    '.fpm{max-width:1120px;margin:0 auto;box-sizing:border-box;padding:64px 24px;display:flex;flex-direction:column;gap:48px}',
    '.fpm h2,.fpm-in h2{margin:0;font-family:Newsreader,Georgia,serif;font-weight:300;font-size:clamp(30px,4.4vw,48px);line-height:1.1;letter-spacing:-.02em}',
    '.fpm h3,.fpm-in h3{margin:0;font-family:Newsreader,Georgia,serif;font-weight:400;font-size:24px}',
    '.fpm-in{display:flex;flex-direction:column;gap:16px;margin:8px 0}','.fpm-in .tema{border-top:0;padding-top:0}','.fpm .eyebrow,.fpm-in .eyebrow{margin:0;font-size:14px;letter-spacing:.08em;text-transform:uppercase;color:#5A6468}',
    '.fpm .tema,.fpm-in .tema{display:flex;flex-direction:column;gap:20px;border-top:1px solid #1D2327;padding-top:20px}',
    '.fpm .pod,.fpm-in .pod{background:#E9EDEA;border-radius:14px;padding:18px;display:flex;flex-direction:column;gap:12px}',
    '.fpm .pod p,.fpm-in .pod p{margin:0}',
    '.fpm audio,.fpm-in audio{width:100%;height:48px}',
    '.fpm .pod p.ia,.fpm-in .pod p.ia{font-size:14px;color:#5A6468}',
    '.fpm .row,.fpm-in .row{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;font-size:15px;color:#4A5559}',
    '.fpm .vel,.fpm-in .vel{min-height:40px;min-width:52px;border:1px solid #9FB0AC;background:#fff;border-radius:999px;font:inherit;color:#1D2327;cursor:pointer}',
    '.fpm .vel[aria-pressed=true],.fpm-in .vel[aria-pressed=true]{background:#2F4B52;color:#fff;border-color:#2F4B52}',
    '.fpm .row a,.fpm-in .row a{color:#2F4B52;font-weight:500}',
    '.fpm .aviso,.fpm-in .aviso{font-size:15px;color:#2F383C;border-left:2px solid #2F4B52;padding-left:12px}',
    '.fpm .vids,.fpm-in .vids{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:16px}',
    '.fpm .vid,.fpm-in .vid{margin:0;display:flex;flex-direction:column;gap:6px}',
    '.fpm .frame,.fpm-in .frame{position:relative;aspect-ratio:9/16;border-radius:12px;overflow:hidden;background:#2F4B52;color:#E8EDEB}',
    '.fpm .frame button,.fpm-in .frame button{all:unset;cursor:pointer;position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background-size:cover;background-position:center}',
    '.fpm .frame button span,.fpm-in .frame button span{width:56px;height:56px;border-radius:50%;background:rgba(29,35,39,.72);display:flex;align-items:center;justify-content:center}',
    '.fpm .frame iframe,.fpm-in .frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0}',
    '.fpm .pronto,.fpm-in .pronto{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:12px;font-size:14px}',
    '.fpm figcaption,.fpm-in figcaption{font-size:15px;line-height:1.35}',
    '.fpm figcaption small,.fpm-in figcaption small{display:block;color:#5A6468;font-size:13px}'
  ].join('');
  document.head.appendChild(css);

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem('fpm-' + k); localStorage.setItem('fpm-' + k, v); } catch (e) { return null; } }

  // Navegadores internos de Instagram, Facebook, WhatsApp o TikTok: allí el audio se corta al bloquear la pantalla.
  var ua = navigator.userAgent || '';
  var interno = /Instagram|FBAN|FBAV|FB_IAB|WhatsApp|TikTok|musical_ly|Line\//i.test(ua);

  function temaHTML(t, conTitulo) {
    var html = '<div class="tema">';
    if (conTitulo) html += '<p class="eyebrow">Tema ' + t.n + '</p><h3>' + esc(t.titulo) + '</h3>';
    html += '<div class="pod"><p style="font-weight:500">Podcast · ' + esc(t.podcast) + '</p>';
    if (t.mp3) {
      html += '<p class="ia">Guion revisado por el autor. Voces generadas con inteligencia artificial.</p>' +
        '<audio controls preload="metadata" data-n="' + t.n + '" data-titulo="' + esc(t.podcast) + '" src="audio/' + esc(t.mp3) + '"></audio>' +
        '<div class="row"><span>Velocidad</span>' +
        ['1', '1.25', '1.5'].map(function (v) { return '<button type="button" class="vel" data-v="' + v + '" aria-pressed="' + (v === '1') + '">' + v.replace('.', ',') + '×</button>'; }).join('') +
        '<a href="audio/' + esc(t.mp3) + '" download>Descargar</a></div>' +
        '<p style="font-size:15px;color:#4A5559">Sigue sonando con la pantalla apagada. Si cierras la página, al volver retoma donde ibas.</p>';
      if (interno) html += '<p class="aviso">Abriste esta página desde una aplicación como Instagram o WhatsApp. Ahí el audio se detiene al bloquear el celular. Para escuchar con la pantalla apagada, toca los tres puntos y elige «Abrir en el navegador» (Chrome o Safari).</p>';
    } else {
      html += '<p style="color:#4A5559">Muy pronto aquí.</p>';
    }
    html += '</div><div class="vids">';
    t.videos.forEach(function (v) {
      html += '<figure class="vid"><div class="frame">';
      if (v.yt) {
        html += '<button type="button" data-yt="' + esc(v.yt) + '" aria-label="Ver el video ' + esc(v.t) + '" style="background-image:url(https://i.ytimg.com/vi/' + esc(v.yt) + '/oar2.jpg),url(https://i.ytimg.com/vi/' + esc(v.yt) + '/hqdefault.jpg)">' +
          '<span><svg width="22" height="22" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span></button>';
      } else {
        html += '<div class="pronto">Muy pronto</div>';
      }
      html += '</div><figcaption>' + esc(v.t) + '<small>' + esc(v.tipo) + '</small></figcaption></figure>';
    });
    return html + '</div></div>';
  }

  if (semanaBox) {
    var data = FP_MEDIA[semanaBox.getAttribute('data-media')];
    if (data) {
      var html = '<div class="fpm"><div style="display:flex;flex-direction:column;gap:12px">' +
        '<p class="eyebrow">Escucha y mira</p><h2>El podcast y los videos de la semana</h2></div>';
      data.temas.forEach(function (t) { html += temaHTML(t, data.temas.length > 1); });
      semanaBox.innerHTML = html + '</div>';
    }
  }
  temaBoxes.forEach(function (el) {
    var t = buscarTema(el.getAttribute('data-media-tema'));
    if (t) el.innerHTML = '<div class="fpm-in"><p class="eyebrow" style="margin:0">Escucha y mira</p>' + temaHTML(t, false) + '</div>';
  });

  // El video carga solo cuando la persona lo toca: así la página abre rápido y no gasta datos.
  box.querySelectorAll('button[data-yt]').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(b.dataset.yt) + '?autoplay=1&playsinline=1&rel=0&modestbranding=1';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      f.title = b.getAttribute('aria-label');
      b.replaceWith(f);
    });
  });

  box.querySelectorAll('audio').forEach(function (a) {
    var key = 'pos-' + a.dataset.n;
    var vel = parseFloat(ls('vel') || '1');
    var row = a.nextElementSibling;
    function marcar(v) { row.querySelectorAll('.vel').forEach(function (b) { b.setAttribute('aria-pressed', String(parseFloat(b.dataset.v) === v)); }); }
    a.addEventListener('loadedmetadata', function () {
      var p = parseFloat(ls(key) || '0');
      if (p > 5 && p < a.duration - 10) a.currentTime = p;
      a.playbackRate = vel; marcar(vel);
    });
    row.querySelectorAll('.vel').forEach(function (b) {
      b.addEventListener('click', function () { vel = parseFloat(b.dataset.v); a.playbackRate = vel; ls('vel', String(vel)); marcar(vel); });
    });
    var ultimo = 0;
    a.addEventListener('timeupdate', function () { if (Math.abs(a.currentTime - ultimo) > 5) { ultimo = a.currentTime; ls(key, String(a.currentTime)); } });
    a.addEventListener('ended', function () { ls(key, '0'); });
    a.addEventListener('play', function () {
      // Solo un audio a la vez.
      box.querySelectorAll('audio').forEach(function (o) { if (o !== a) o.pause(); });
      // Controles y título en la pantalla bloqueada.
      if ('mediaSession' in navigator) {
        try {
          navigator.mediaSession.metadata = new MediaMetadata({ title: a.dataset.titulo, artist: 'Filosofía práctica', album: 'Tema ' + a.dataset.n,
            artwork: [{ src: 'icono-512.png', sizes: '512x512', type: 'image/png' }] });
          navigator.mediaSession.setActionHandler('seekbackward', function () { a.currentTime = Math.max(0, a.currentTime - 15); });
          navigator.mediaSession.setActionHandler('seekforward', function () { a.currentTime = Math.min(a.duration, a.currentTime + 30); });
          navigator.mediaSession.setActionHandler('play', function () { a.play(); });
          navigator.mediaSession.setActionHandler('pause', function () { a.pause(); });
        } catch (e) {}
      }
    });
  });
})();
