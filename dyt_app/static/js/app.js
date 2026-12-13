(function () {
  var badge = document.getElementById('cart-count-badge');
  var toast = document.getElementById('cart-toast');
  var menuToggle = document.getElementById('mobile-menu-toggle');
  var mobileMenu = document.getElementById('mobile-menu');
  var cartCount = 0;

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      var isHidden = mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden');
      menuToggle.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
    });
  }

  window.setCartCount = function (count) {
    cartCount = Math.max(0, Math.floor(Number(count) || 0));
    if (badge) {
      badge.textContent = cartCount;
      badge.style.display = cartCount === 0 ? 'none' : 'inline-flex';
    }
  };

  window.addToCart = function (productName, quantity) {
    var amount = Math.max(1, Math.floor(Number(quantity) || 1));
    window.setCartCount(cartCount + amount);

    if (toast) {
      var quantityLabel = amount > 1 ? ' × ' + amount : '';
      toast.textContent = productName + quantityLabel + ' ajouté au panier (' + cartCount + ')';
      toast.classList.remove('hidden');
      clearTimeout(window._dytToastTimer);
      window._dytToastTimer = setTimeout(function () {
        toast.classList.add('hidden');
      }, 2600);
    }
  };

  var cartRows = document.querySelectorAll('.cart-row');
  if (cartRows.length) {
    var itemCount = Array.from(cartRows).reduce(function (total, row) {
      return total + (parseInt(row.getAttribute('data-qty'), 10) || 1);
    }, 0);
    window.setCartCount(itemCount);
  } else {
    window.setCartCount(0);
  }
})();
