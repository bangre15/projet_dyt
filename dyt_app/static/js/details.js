(function () {
  var currentQty = 1;
  window.selectPhoto = function (src, btn) {
    document.getElementById('main-product-img').src = src;
    document.querySelectorAll('.thumb-btn').forEach(function (button) {
      button.classList.remove('border-2', 'border-primary');
      button.classList.add('border', 'border-outline-variant');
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

  window.addCurrentToCart = function () {
    window.addToCart('iPhone 14 Pro 256 Go', currentQty);
  };
})();
