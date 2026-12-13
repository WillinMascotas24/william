document.addEventListener('DOMContentLoaded', function () {

  // Agrega o cambia aquí los nombres de tus imágenes guardadas en la carpeta img/.
  var portadaSlides = [
    { src: 'img/banner-1.jpeg', alt: 'Cachorros de Willin Mascotas' },
    { src: 'img/banner-4.jpeg', alt: 'Cachorros buscando un hogar' },
    { src: 'img/banner-2.jpeg', alt: 'Cachorros de Willin Mascotas' },
  ];
  var carousel = document.getElementById('heroCarousel');
  if (carousel) {
    var track = document.getElementById('heroCarouselTrack');
    var dots = document.getElementById('heroCarouselDots');
    var currentSlide = 0;
    var timer;

    track.innerHTML = portadaSlides.map(function (slide, index) {
      return '<div class="hero-carousel-slide" role="group" aria-roledescription="diapositiva" aria-label="' + (index + 1) + ' de ' + portadaSlides.length + '">' +
        '<img src="' + slide.src + '" alt="' + slide.alt + '" onerror="this.onerror=null;this.src=\'images/portada.jpeg\'"' + (index ? ' loading="lazy"' : '') + '>' +
      '</div>';
    }).join('');
    dots.innerHTML = portadaSlides.map(function (_, index) {
      return '<button class="hero-carousel-dot" type="button" aria-label="Ir a imagen ' + (index + 1) + '" aria-current="' + (index === 0 ? 'true' : 'false') + '"></button>';
    }).join('');

    var dotButtons = dots.querySelectorAll('button');
    function showSlide(index) {
      currentSlide = (index + portadaSlides.length) % portadaSlides.length;
      track.style.transform = 'translateX(-' + (currentSlide * 100) + '%)';
      dotButtons.forEach(function (dot, dotIndex) {
        dot.setAttribute('aria-current', dotIndex === currentSlide ? 'true' : 'false');
      });
    }
    function restartTimer() {
      window.clearInterval(timer);
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        timer = window.setInterval(function () { showSlide(currentSlide + 1); }, 3000);
      }
    }

    carousel.querySelector('.hero-carousel-prev').addEventListener('click', function () {
      showSlide(currentSlide - 1); restartTimer();
    });
    carousel.querySelector('.hero-carousel-next').addEventListener('click', function () {
      showSlide(currentSlide + 1); restartTimer();
    });
    dotButtons.forEach(function (dot, index) {
      dot.addEventListener('click', function () { showSlide(index); restartTimer(); });
    });
    carousel.addEventListener('mouseenter', function () { window.clearInterval(timer); });
    carousel.addEventListener('mouseleave', restartTimer);
    carousel.addEventListener('focusin', function () { window.clearInterval(timer); });
    carousel.addEventListener('focusout', restartTimer);
    restartTimer();
  }

  var gallery = document.getElementById('gallery');
  if (gallery && typeof CACHORROS !== 'undefined') {
    gallery.innerHTML = CACHORROS.map(function (c) {
      var detalle = c.detalle.split('\n').join('<br>');

      var mensaje = encodeURIComponent(
        'Hola 👋, me interesa el cachorro ' + c.nombre + '. ¿Podrían brindarme más información? 🐶'
      );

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
