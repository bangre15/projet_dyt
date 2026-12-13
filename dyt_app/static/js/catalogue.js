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

      window.toggleMobileFilters = function () {
        var panel = document.getElementById('filters-panel');
        if (panel) panel.classList.toggle('hidden');
      };

      window.syncSearch = function (val) {
        var input = document.getElementById('catalog-search');
        if (input) input.value = val;
        applyFilters();
      };

      window.setCategoryPill = function (cat, btn) {
        var select = document.getElementById('filter-category');
        if (select) select.value = cat;

        document.querySelectorAll('.cat-pill').forEach(function (pill) {
          pill.classList.remove('bg-brand-black', 'text-brand-white');
          pill.classList.add('bg-surface-container-low', 'text-on-surface', 'border', 'border-outline-variant');
        });
        if (btn) {
          btn.classList.remove('bg-surface-container-low', 'text-on-surface', 'border', 'border-outline-variant');
          btn.classList.add('bg-brand-black', 'text-brand-white');
        }
        applyFilters();
      };

      window.applyFilters = function () {
        var query = (document.getElementById('catalog-search').value || '').trim().toLowerCase();
        var cat = document.getElementById('filter-category').value;
        var maxPrice = document.getElementById('filter-price').value;
        var sort = document.getElementById('sort-select').value;

        var avails = Array.from(document.querySelectorAll('.avail-check:checked')).map(function (c) { return c.value; });
        var conds = Array.from(document.querySelectorAll('.cond-check:checked')).map(function (c) { return c.value; });

        var grid = document.getElementById('catalog-grid');
        var items = Array.from(document.querySelectorAll('.catalog-item'));
        var visibleCount = 0;

        items.sort(function (a, b) {
          if (sort === 'price-asc') return Number(a.dataset.price) - Number(b.dataset.price);
          if (sort === 'price-desc') return Number(b.dataset.price) - Number(a.dataset.price);
          return Number(a.dataset.order) - Number(b.dataset.order);
        });

        items.forEach(function (item) {
          grid.appendChild(item);
          var matchQuery = !query || item.dataset.title.toLowerCase().indexOf(query) !== -1;
          var matchCat = cat === 'all' || item.dataset.cat === cat;
          var matchAvail = avails.length === 0 || avails.indexOf(item.dataset.avail) !== -1;
          var matchCond = conds.length === 0 || conds.indexOf(item.dataset.cond) !== -1;
          var matchPrice = maxPrice === 'all' || Number(item.dataset.price) <= Number(maxPrice);

          if (matchQuery && matchCat && matchAvail && matchCond && matchPrice) {
            item.classList.remove('hidden');
            visibleCount += 1;
          } else {
            item.classList.add('hidden');
          }
        });

        document.getElementById('results-count').textContent = visibleCount + ' article' + (visibleCount > 1 ? 's' : '') + ' affiché' + (visibleCount > 1 ? 's' : '') + ' sur ' + items.length;
        var emptyState = document.getElementById('empty-state');
        if (visibleCount === 0) {
          emptyState.classList.remove('hidden');
        } else {
          emptyState.classList.add('hidden');
        }
      };

      window.resetFilters = function () {
        document.getElementById('catalog-search').value = '';
        var headerSearch = document.getElementById('header-search');
        if (headerSearch) headerSearch.value = '';
        document.getElementById('filter-category').value = 'all';
        document.getElementById('filter-price').value = 'all';
        document.getElementById('sort-select').value = 'newest';
        document.querySelectorAll('.avail-check, .cond-check').forEach(function (c) { c.checked = false; });
        var firstPill = document.querySelector('.cat-pill');
        setCategoryPill('all', firstPill);
      };
    })();
