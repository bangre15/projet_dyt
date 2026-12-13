(function () {
  var cartCount = 2;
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

  window.addToCart = function (productName) {
    cartCount += 1;
    if (badge) {
      badge.innerHTML = '<span data-design-text-token="label-sm">' + cartCount + '</span>';
    }
    if (toast) {
      toast.textContent = productName + ' ajouté au panier (' + cartCount + ')';
      toast.classList.remove('hidden');
      clearTimeout(window._dytToastTimer);
      window._dytToastTimer = setTimeout(function () {
        toast.classList.add('hidden');
      }, 2600);
    }
  };
})();
