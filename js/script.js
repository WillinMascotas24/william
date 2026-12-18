document.addEventListener('DOMContentLoaded', function () {

  var gallery = document.getElementById('gallery');
  if (gallery && typeof CACHORROS !== 'undefined') {
    gallery.innerHTML = CACHORROS.map(function (c) {
      var detalle = c.detalle.split('\n').join('<br>');

      var mensaje = encodeURIComponent(
        'Hola 👋, me interesa el cachorro ' + c.nombre + '. ¿Podrían brindarme más información? 🐶'
      );

      if (typeof c.precio !== 'undefined') {
        var tamano = c.tamano || 'Mediana';
        var tamanoClave = tamano.toLowerCase();
        var tamanoActivo = tamanoClave.indexOf('peque') !== -1 ? 1 : tamanoClave.indexOf('grande') !== -1 ? 3 : 2;
        var perros = [1, 2, 3].map(function (numero) {
          return '<span class="tamano-perro' + (numero <= tamanoActivo ? ' activo' : '') + '" aria-hidden="true">🐕</span>';
        }).join('');
        var videoBoton = c.video ? '<button class="card-video-btn" type="button" data-video="' + c.video + '" data-nombre="' + c.nombre + '">VIDEO</button>' : '';
        var fotosAdicionales = c.fotos ? (Array.isArray(c.fotos) ? c.fotos : [c.fotos]) : [];
        var fotos = [c.img].concat(fotosAdicionales).filter(function (foto, index, lista) {
          return foto && lista.indexOf(foto) === index;
        });
        var carruselFotos = (
          '<div class="pet-card-photo carousel-photo' + (fotos.length > 1 ? ' has-multiple-photos' : '') + '">' +
            (fotos.length > 1 ? '<button class="pet-photo-prev" type="button" aria-label="Imagen anterior">&#10094;</button>' : '') +
            '<div class="pet-photo-track">' +
              fotos.map(function (foto) {
                return '<div class="pet-photo-slide"><img src="' + foto + '" alt="' + c.nombre + '" loading="lazy"></div>';
              }).join('') +
            '</div>' +
            (fotos.length > 1 ? '<button class="pet-photo-next" type="button" aria-label="Imagen siguiente">&#10095;</button>' : '') +
            (fotos.length > 1 ? '<div class="pet-photo-dots">' + fotos.map(function (_, index) {
              return '<button type="button" class="pet-photo-dot" data-slide="' + index + '" aria-label="Ir a imagen ' + (index + 1) + '"' + (index === 0 ? ' aria-current="true"' : '') + '></button>';
            }).join('') + '</div>' : '') +
          '</div>'
        );
        var comprarBoton = '<a class="card-buy-btn" href="https://wa.me/593993586596?text=' + mensaje + '" target="_blank" rel="noopener">COMPRAR AHORA</a>';
        var detalle = c.detalle ? c.detalle.split('\n').map(function (linea) {
          return '<span>' + linea.replace(/💎Precio:[^\n]*/g, '').trim() + '</span>';
        }).filter(function (linea) {
          return linea !== '<span></span>';
        }).join('') : '';

        return '<article class="pet-card">' +
          carruselFotos +
          '<div class="pet-card-content">' +
            '<h3>' + c.nombre + '</h3>' +
            (detalle ? '<div class="pet-detail">' + detalle + '</div>' : '') +
            '<div class="pet-price">Precio: USD <strong>$' + Number(c.precio).toLocaleString('en-US') + '</strong></div>' +
            '<p class="pet-installments">Tarjeta de crédito: 6 cuotas de $' + (c.precio / 6).toFixed(0) + ' / 12 cuotas de $' + (c.precio / 12).toFixed(0) + '</p>' +
            '<div class="pet-size"><div class="tamano-iconos">' + perros + '</div><span>Tamaño: ' + tamano + '</span></div>' +
            (c.caracter ? '<p class="pet-character">Carácter: ' + c.caracter + '</p>' : '') +
            videoBoton +
            comprarBoton +
          '</div>' +
        '</article>';
      }

      return '<a href="https://wa.me/593993586596?text=' + mensaje + '" target="_blank" rel="noopener" style="text-decoration:none;color:inherit;display:block;">' +
        '<figure>' +
          '<div class="thumb">' +
            '<img src="' + c.img + '" alt="' + c.nombre + '" loading="lazy">' +
          '</div>' +
          '<figcaption>' +
            '<h3>' + c.nombre + '</h3>' +
            '<p>' + detalle + '</p>' +
          '</figcaption>' +
        '</figure>' +
        '</a>';
    }).join('');

    gallery.querySelectorAll('.carousel-photo.has-multiple-photos').forEach(function (photoCarousel) {
      var track = photoCarousel.querySelector('.pet-photo-track');
      var slides = photoCarousel.querySelectorAll('.pet-photo-slide');
      var dots = photoCarousel.querySelectorAll('.pet-photo-dot');
      var current = 0;

      function showPhoto(index) {
        current = (index + slides.length) % slides.length;
        track.style.transform = 'translateX(-' + (current * 100) + '%)';
        dots.forEach(function (dot, dotIndex) {
          if (dotIndex === current) dot.setAttribute('aria-current', 'true');
          else dot.removeAttribute('aria-current');
        });
      }

      photoCarousel.querySelector('.pet-photo-prev').addEventListener('click', function () {
        showPhoto(current - 1);
      });
      photoCarousel.querySelector('.pet-photo-next').addEventListener('click', function () {
        showPhoto(current + 1);
      });
      dots.forEach(function (dot) {
        dot.addEventListener('click', function () {
          showPhoto(Number(dot.getAttribute('data-slide')));
        });
      });
    });

    var videoModal = document.createElement('div');
    videoModal.className = 'pet-video-modal';
    videoModal.setAttribute('aria-hidden', 'true');
    videoModal.innerHTML =
      '<div class="pet-video-dialog" role="dialog" aria-modal="true" aria-label="Video del cachorro">' +
        '<button class="pet-video-close" type="button" aria-label="Cerrar video">&times;</button>' +
        '<h3 class="pet-video-title"></h3>' +
        '<div class="pet-video-content"></div>' +
      '</div>';
    document.body.appendChild(videoModal);

    function closeVideoModal() {
      videoModal.setAttribute('aria-hidden', 'true');
      videoModal.querySelector('.pet-video-content').innerHTML = '';
    }

    gallery.addEventListener('click', function (event) {
      var boton = event.target.closest('.card-video-btn');
      if (!boton) return;

      var video = boton.getAttribute('data-video');
      var content = videoModal.querySelector('.pet-video-content');
      videoModal.querySelector('.pet-video-title').textContent = boton.getAttribute('data-nombre');

      var youtube = video.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([^?&]+)/);
      var vimeo = video.match(/vimeo\.com\/(\d+)/);
      if (youtube) {
        content.innerHTML = '<iframe src="https://www.youtube.com/embed/' + youtube[1] + '" title="Video" allowfullscreen></iframe>';
      } else if (vimeo) {
        content.innerHTML = '<iframe src="https://player.vimeo.com/video/' + vimeo[1] + '" title="Video" allowfullscreen></iframe>';
      } else {
        content.innerHTML = '<video src="' + video + '" controls autoplay></video>';
      }

      videoModal.setAttribute('aria-hidden', 'false');
    });

    videoModal.querySelector('.pet-video-close').addEventListener('click', closeVideoModal);
    videoModal.addEventListener('click', function (event) {
      if (event.target === videoModal) closeVideoModal();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeVideoModal();
    });
  }

  var navToggle = document.getElementById('navToggle');
  var mainNav = document.getElementById('mainNav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      mainNav.classList.toggle('open');
    });
    mainNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { mainNav.classList.remove('open'); });
    });
  }


  var tabs = document.querySelectorAll('.faq-tab');
  var items = document.querySelectorAll('.faq-item');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var cat = tab.getAttribute('data-cat');
      tabs.forEach(function (t) { t.setAttribute('data-active', t === tab ? 'true' : 'false'); });
      items.forEach(function (it) {
        it.hidden = it.getAttribute('data-cat') !== cat;

        var q = it.querySelector('.faq-q');
        var a = it.querySelector('.faq-a');
        q.setAttribute('aria-expanded', 'false');
        a.style.maxHeight = null;
      });
    });
  });


  document.querySelectorAll('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      var answer = btn.nextElementSibling;
      btn.setAttribute('aria-expanded', (!expanded).toString());
      answer.style.maxHeight = expanded ? null : answer.scrollHeight + 'px';
    });
  });
});
