(function () {
  var cartCount = 2;
  var currentQty = 1;
  var badge = document.getElementById('cart-count-badge');
  var toast = document.getElementById('cart-toast');
  var menuToggle = document.getElementById('mobile-menu-toggle');
  var mobileMenu = document.getElementById('mobile-menu');

    if (menuToggle && mobileMenu) {
      menuToggle.addEventListener('click', function () {
        var isHidden = mobileMenu.classList.contains('hidden');
        mobileMenu.classList.toggle('hidden');
        menuToggle.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
      });
    }

    window.selectPhoto = function (src, btn) {
      document.getElementById('main-product-img').src = src;
      document.querySelectorAll('.thumb-btn').forEach(function (b) {
        b.classList.remove('border-2', 'border-primary');
        b.classList.add('border', 'border-outline-variant');
      });
      if (btn) {
        btn.classList.remove('border', 'border-outline-variant');
        btn.classList.add('border-2', 'border-primary');
      }
    };

    window.changeQty = function (delta) {
      currentQty = Math.max(1, currentQty + delta);
      document.getElementById('product-qty').textContent = currentQty;
    };

    function notifyCart(label) {
      if (badge) badge.innerHTML = '<span data-design-text-token="label-sm">' + cartCount + '</span>';
      if (toast) {
        toast.textContent = label + ' (' + cartCount + ')';
        toast.classList.remove('hidden');
        clearTimeout(window._dytToastTimer);
        window._dytToastTimer = setTimeout(function () { toast.classList.add('hidden'); }, 2600);
      }
    }

    window.addCurrentToCart = function () {
      cartCount += currentQty;
      notifyCart('iPhone 14 Pro 256 Go × ' + currentQty + ' ajouté au panier');
    };

    window.quickAdd = function (name) {
      cartCount += 1;
      notifyCart(name + ' ajouté au panier');
    };
})();
