(() => {
  const CATALOG = [
    {
      id: 'pelucia-sonora',
      name: 'Pelúcia Sonora Divertida',
      category: 'brinquedos',
      categoryLabel: 'Brinquedos',
      rating: 5,
      reviews: 128,
      price: 59.90,
      image: './assets/prod-squeaky.jpg',
      featured: true,
      variants: ['Único (24 cm)', 'Grande (34 cm)'],
      desc: 'Pelúcia macia com apito interno resistente que estimula o instinto natural de brincadeira sem machucar os dentes.'
    },
    {
      id: 'caminha-nuvem',
      name: 'Caminha Nuvem Luxo',
      category: 'caminhas',
      categoryLabel: 'Caminhas',
      rating: 5,
      reviews: 96,
      price: 189.90,
      image: './assets/prod-bed.jpg',
      featured: true,
      variants: ['P (50 cm)', 'M (65 cm)', 'G (80 cm)'],
      desc: 'Pelúcia hipoalergênica de toque extra macio com borda elevada relaxante e base antiderrapante lavável.'
    },
    {
      id: 'petiscos-frango',
      name: 'Petiscos Naturais de Frango',
      category: 'alimentacao',
      categoryLabel: 'Alimentação',
      rating: 5,
      reviews: 74,
      price: 49.90,
      image: './assets/prod-treats.jpg',
      featured: true,
      variants: ['Pack 200g', 'Combo 2x 200g'],
      desc: 'Biscoitos assados lentamente com peito de frango 100% natural, sem corantes nem conservantes artificiais.'
    },
    {
      id: 'kit-bolinhas',
      name: 'Kit Bolinhas Divertidas',
      category: 'brinquedos',
      categoryLabel: 'Brinquedos',
      rating: 5,
      reviews: 112,
      price: 69.90,
      image: './assets/prod-balls.jpg',
      featured: true,
      variants: ['Kit 6 Bolinhas', 'Kit 10 Bolinhas'],
      desc: 'Mix colorido de bolinhas de borracha natural e feltro macio para corridas no parque ou diversão dentro de casa.'
    },
    {
      id: 'racao-natural',
      name: 'Ração Natural Premium 3kg',
      category: 'alimentacao',
      categoryLabel: 'Alimentação',
      rating: 5,
      reviews: 89,
      price: 129.90,
      image: './assets/cat-food.jpg',
      featured: false,
      variants: ['Sabor Frango & Ervas', 'Sabor Salmão'],
      desc: 'Fórmula equilibrada com prebióticos, ômega 3 e 6 e proteína selecionada para pelos brilhantes e digestão leve.'
    },
    {
      id: 'kit-banho',
      name: 'Kit Banho & Escovação Pet',
      category: 'higiene',
      categoryLabel: 'Higiene e Banho',
      rating: 5,
      reviews: 64,
      price: 89.90,
      image: './assets/cat-grooming.jpg',
      featured: false,
      variants: ['Completo (5 peças)', 'Shampoo + Condicionador'],
      desc: 'Shampoo e condicionador suaves com pH balanceado para pets, acompanhados de escovas de cerdas naturais e pente desembaraçador.'
    },
    {
      id: 'ursinho-corda',
      name: 'Ursinho & Corda Interativa',
      category: 'brinquedos',
      categoryLabel: 'Brinquedos',
      rating: 5,
      reviews: 83,
      price: 54.90,
      image: './assets/cat-toys.jpg',
      featured: false,
      variants: ['Kit Ursinho + Corda'],
      desc: 'Dupla clássica que combina conforto e higiene bucal leve através das fibras naturais de algodão trançado.'
    },
    {
      id: 'caminha-donut',
      name: 'Caminha Donut Conforto M',
      category: 'caminhas',
      categoryLabel: 'Caminhas',
      rating: 5,
      reviews: 105,
      price: 149.90,
      image: './assets/cat-beds.jpg',
      featured: false,
      variants: ['Taupe M (60 cm)', 'Taupe G (75 cm)'],
      desc: 'Design envolvente que acolhe cães e gatos reduzindo o estresse com enchimento em fibra siliconada macia.'
    }
  ];

  // Estado inicial com 2 itens (refletindo o badge "2" do layout)
  let cart = [
    { id: 'pelucia-sonora', name: 'Pelúcia Sonora Divertida', price: 59.90, image: './assets/prod-squeaky.jpg', variant: 'Único (24 cm)', qty: 1 },
    { id: 'kit-bolinhas', name: 'Kit Bolinhas Divertidas', price: 69.90, image: './assets/prod-balls.jpg', variant: 'Kit 6 Bolinhas', qty: 1 }
  ];

  let activeCategory = 'all';
  let showAll = false;
  let searchQuery = '';
  let couponApplied = false;

  const formatBRL = (val) => val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  const productsGrid = document.getElementById('productsGrid');
  const toggleAllBtn = document.getElementById('toggleAllBtn');
  const activeFilterChip = document.getElementById('activeFilterChip');
  const activeFilterLabel = document.getElementById('activeFilterLabel');
  const clearFilterBtn = document.getElementById('clearFilterBtn');
  const cartBadge = document.getElementById('cartBadge');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartBackdrop = document.getElementById('cartBackdrop');
  const cartItemsList = document.getElementById('cartItemsList');
  const drawerItemCount = document.getElementById('drawerItemCount');
  const cartSubtotalEl = document.getElementById('cartSubtotal');
  const cartDiscountEl = document.getElementById('cartDiscount');
  const discountRow = document.getElementById('discountRow');
  const cartTotalEl = document.getElementById('cartTotal');
  const shippingText = document.getElementById('shippingText');
  const shippingBar = document.getElementById('shippingBar');
  const searchDrawer = document.getElementById('searchDrawer');
  const searchToggleBtn = document.getElementById('searchToggleBtn');
  const searchInput = document.getElementById('searchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const searchCountHint = document.getElementById('searchCountHint');
  const toastContainer = document.getElementById('toastContainer');
  const modalBackdrop = document.getElementById('modalBackdrop');

  function showToast(msg) {
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    toastContainer.appendChild(t);
    setTimeout(() => {
      t.style.opacity = '0';
      t.style.transform = 'translateY(8px)';
      t.style.transition = 'all 0.25s ease';
      setTimeout(() => t.remove(), 260);
    }, 3000);
  }

  function getFilteredProducts() {
    let list = CATALOG.filter((item) => {
      const matchCat = activeCategory === 'all' || item.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchQuery = !q || item.name.toLowerCase().includes(q) || item.categoryLabel.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });

    if (activeCategory === 'all' && !showAll && !searchQuery.trim()) {
      list = list.filter((p) => p.featured);
    }
    return list;
  }

  function renderProducts() {
    const items = getFilteredProducts();
    if (searchCountHint) {
      searchCountHint.textContent = searchQuery.trim()
        ? `${items.length} produto(s) encontrado(s) para "${searchQuery.trim()}"`
        : 'Mostrando todos os produtos';
    }

    if (activeCategory !== 'all') {
      const catNames = { brinquedos: 'Brinquedos', alimentacao: 'Alimentação', caminhas: 'Caminhas', higiene: 'Higiene e Banho' };
      activeFilterLabel.textContent = catNames[activeCategory] || activeCategory;
      activeFilterChip.hidden = false;
    } else {
      activeFilterChip.hidden = true;
    }

    toggleAllBtn.innerHTML = showAll ? 'Ver Menos <span aria-hidden="true">&uarr;</span>' : 'Ver Todos <span aria-hidden="true">&rarr;</span>';

    if (!items.length) {
      productsGrid.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;background:#fff;padding:34px;border-radius:20px;">
          <p style="margin:0 0 12px;font-weight:700;">Nenhum produto encontrado com esses filtros.</p>
          <button type="button" class="btn-card-olive" id="resetFiltersInline">Mostrar Mais Vendidos</button>
        </div>`;
      document.getElementById('resetFiltersInline')?.addEventListener('click', () => {
        activeCategory = 'all';
        searchQuery = '';
        searchInput.value = '';
        clearSearchBtn.hidden = true;
        renderProducts();
      });
      return;
    }

    productsGrid.innerHTML = items.map((item) => `
      <article class="product-card" data-product-id="${item.id}">
        <div class="product-img-well" data-quick-view="${item.id}">
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
          <span class="qv-pill">Ver Detalhes</span>
        </div>
        <h3 class="product-title" data-quick-view="${item.id}">${item.name}</h3>
        <div class="product-rating" aria-label="Avaliação ${item.rating} de 5">
          <span class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
          <span>(${item.reviews})</span>
        </div>
        <div class="product-price">${formatBRL(item.price)}</div>
        <button type="button" class="btn-add-cart" data-add-id="${item.id}">
          <span class="btn-ico-cart" aria-hidden="true"></span>
          <span>ADICIONAR</span>
        </button>
      </article>
    `).join('');
  }

  function addToCart(productId, variant, qty = 1, btnEl = null) {
    const product = CATALOG.find((p) => p.id === productId);
    if (!product) return;
    const chosenVariant = variant || product.variants[0];
    const existing = cart.find((c) => c.id === productId && c.variant === chosenVariant);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        variant: chosenVariant,
        qty
      });
    }
    updateCartUI(true);
    showToast(`${product.name} adicionado ao carrinho!`);

    if (btnEl) {
      btnEl.classList.add('added');
      const label = btnEl.querySelector('span:last-child');
      if (label) label.textContent = 'ADICIONADO ✓';
      setTimeout(() => {
        btnEl.classList.remove('added');
        if (label) label.textContent = 'ADICIONAR';
      }, 1100);
    }
  }

  function updateCartUI(bounce = false) {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    cartBadge.textContent = totalCount;
    if (bounce) {
      cartBadge.classList.remove('bump');
      void cartBadge.offsetWidth;
      cartBadge.classList.add('bump');
    }

    drawerItemCount.textContent = `${totalCount} ${totalCount === 1 ? 'item selecionado' : 'itens selecionados'}`;

    const subtotal = Math.round(cart.reduce((sum, item) => sum + item.price * item.qty, 0) * 100) / 100;
    const discount = couponApplied ? Math.round(subtotal * 0.30 * 100) / 100 : 0;
    const finalTotal = Math.max(0, Math.round((subtotal - discount) * 100) / 100);

    cartSubtotalEl.textContent = formatBRL(subtotal);
    if (couponApplied && subtotal > 0) {
      discountRow.hidden = false;
      cartDiscountEl.textContent = `- ${formatBRL(discount)}`;
    } else {
      discountRow.hidden = true;
    }
    cartTotalEl.textContent = formatBRL(finalTotal);

    const freeThreshold = 149;
    const remaining = Math.max(0, freeThreshold - finalTotal);
    const pct = Math.min(100, (finalTotal / freeThreshold) * 100);
    shippingBar.style.width = `${pct}%`;
    shippingText.innerHTML = remaining === 0
      ? '<strong>Parabéns!</strong> Você ganhou Frete Grátis!'
      : `Faltam <strong>${formatBRL(remaining)}</strong> para Frete Grátis!`;

    if (!cart.length) {
      cartItemsList.innerHTML = `
        <div style="text-align:center;padding:38px 14px;color:#685647;">
          <p style="font-weight:700;margin:0 0 8px;">Seu carrinho está vazio.</p>
          <p style="font-size:0.85rem;margin:0;">Escolha mimos especiais para o seu pet!</p>
        </div>`;
      return;
    }

    cartItemsList.innerHTML = cart.map((item, idx) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div>
          <h4>${item.name}</h4>
          <small style="color:#685647;font-size:0.74rem;display:block;">${item.variant}</small>
          <div class="cart-item-price">${formatBRL(item.price)}</div>
          <div class="qty-controls">
            <button type="button" class="qty-btn" data-qty-idx="${idx}" data-delta="-1" aria-label="Diminuir">-</button>
            <span style="font-size:0.84rem;font-weight:700;">${item.qty}</span>
            <button type="button" class="qty-btn" data-qty-idx="${idx}" data-delta="1" aria-label="Aumentar">+</button>
          </div>
        </div>
        <button type="button" class="remove-item-btn" data-remove-idx="${idx}" aria-label="Remover item">&times;</button>
      </div>
    `).join('');
  }

  function openCart() {
    cartDrawer.classList.add('open');
    cartDrawer.setAttribute('aria-hidden', 'false');
    cartBackdrop.hidden = false;
  }

  function closeCart() {
    cartDrawer.classList.remove('open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    cartBackdrop.hidden = true;
  }

  function openModal(id) {
    document.querySelectorAll('.modal-box').forEach((m) => (m.hidden = true));
    const target = document.getElementById(id);
    if (target) {
      target.hidden = false;
      modalBackdrop.hidden = false;
    }
  }

  function closeModals() {
    document.querySelectorAll('.modal-box').forEach((m) => (m.hidden = true));
    modalBackdrop.hidden = true;
  }

  function openQuickView(productId) {
    const item = CATALOG.find((p) => p.id === productId);
    if (!item) return;
    let selectedVariant = item.variants[0];
    const body = document.getElementById('quickViewBody');
    body.innerHTML = `
      <div class="qv-img-box"><img src="${item.image}" alt="${item.name}" /></div>
      <div>
        <span style="color:#547330;font-weight:700;font-size:0.82rem;">${item.categoryLabel}</span>
        <h3 style="margin:4px 0 6px;font-family:'Nunito',sans-serif;font-weight:900;font-size:1.45rem;">${item.name}</h3>
        <div class="product-rating" style="justify-content:flex-start;"><span class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span><span>(${item.reviews} avaliações)</span></div>
        <p style="font-size:0.9rem;color:#685647;margin:6px 0 12px;">${item.desc}</p>
        <div style="font-family:'Nunito',sans-serif;font-weight:900;font-size:1.45rem;color:#46301E;">${formatBRL(item.price)}</div>
        <div class="qv-options">
          ${item.variants.map((v, i) => `<button type="button" class="qv-opt-btn ${i === 0 ? 'active' : ''}" data-variant="${v}">${v}</button>`).join('')}
        </div>
        <button type="button" class="btn-checkout" id="qvAddBtn">ADICIONAR AO CARRINHO</button>
      </div>`;

    body.querySelectorAll('.qv-opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        body.querySelectorAll('.qv-opt-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        selectedVariant = btn.dataset.variant;
      });
    });

    document.getElementById('qvAddBtn').addEventListener('click', () => {
      addToCart(item.id, selectedVariant, 1);
      closeModals();
      openCart();
    });

    openModal('quickViewModal');
  }

  // Event Listeners
  productsGrid.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add-id]');
    if (addBtn) {
      addToCart(addBtn.dataset.addId, null, 1, addBtn);
      return;
    }
    const qvTrigger = e.target.closest('[data-quick-view]');
    if (qvTrigger) {
      openQuickView(qvTrigger.dataset.quickView);
    }
  });

  document.querySelectorAll('.cat-card').forEach((card) => {
    card.addEventListener('click', () => {
      activeCategory = card.dataset.filterCategory;
      showAll = true;
      renderProducts();
      document.getElementById('loja').scrollIntoView({ behavior: 'smooth' });
    });
  });

  clearFilterBtn.addEventListener('click', () => {
    activeCategory = 'all';
    showAll = false;
    renderProducts();
  });

  toggleAllBtn.addEventListener('click', () => {
    if (activeCategory !== 'all') {
      activeCategory = 'all';
      showAll = true;
    } else {
      showAll = !showAll;
    }
    renderProducts();
  });

  document.getElementById('applyPromoBtn').addEventListener('click', () => {
    couponApplied = true;
    document.getElementById('couponInput').value = 'PATA30';
    updateCartUI(true);
    showToast('Cupom PATA30 (30% OFF) ativado no seu carrinho!');
    document.getElementById('loja').scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('applyCouponBtn').addEventListener('click', () => {
    const code = document.getElementById('couponInput').value.trim().toUpperCase();
    if (code === 'PATA30') {
      couponApplied = true;
      updateCartUI();
      showToast('Cupom PATA30 aplicado! 30% de desconto garantido.');
    } else {
      showToast('Use o cupom PATA30 para ganhar 30% OFF.');
    }
  });

  document.getElementById('cartOpenBtn').addEventListener('click', openCart);
  document.getElementById('cartCloseBtn').addEventListener('click', closeCart);
  cartBackdrop.addEventListener('click', closeCart);

  cartItemsList.addEventListener('click', (e) => {
    const qtyBtn = e.target.closest('[data-qty-idx]');
    if (qtyBtn) {
      const idx = Number(qtyBtn.dataset.qtyIdx);
      const delta = Number(qtyBtn.dataset.delta);
      cart[idx].qty += delta;
      if (cart[idx].qty <= 0) cart.splice(idx, 1);
      updateCartUI();
      return;
    }
    const remBtn = e.target.closest('[data-remove-idx]');
    if (remBtn) {
      cart.splice(Number(remBtn.dataset.removeIdx), 1);
      updateCartUI();
    }
  });

  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (!cart.length) {
      showToast('Adicione itens ao carrinho antes de finalizar.');
      return;
    }
    const orderNum = Math.floor(10000 + Math.random() * 90000);
    cart = [];
    couponApplied = false;
    document.getElementById('couponInput').value = '';
    updateCartUI();
    closeCart();
    showToast(`Pedido #${orderNum} confirmado! Obrigado por comprar na PataFeliz.`);
  });

  // Search Toggle & Live Filter
  searchToggleBtn.addEventListener('click', () => {
    const isHidden = searchDrawer.hidden;
    searchDrawer.hidden = !isHidden;
    searchToggleBtn.setAttribute('aria-expanded', String(isHidden));
    if (isHidden) {
      searchInput.focus();
      document.getElementById('loja').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  searchInput.addEventListener('input', () => {
    searchQuery = searchInput.value;
    clearSearchBtn.hidden = !searchQuery;
    renderProducts();
  });

  clearSearchBtn.addEventListener('click', () => {
    searchQuery = '';
    searchInput.value = '';
    clearSearchBtn.hidden = true;
    renderProducts();
    searchInput.focus();
  });

  // Mobile Menu
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mainNav = document.getElementById('mainNav');
  mobileMenuBtn.addEventListener('click', () => {
    mainNav.classList.toggle('open');
  });
  mainNav.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => mainNav.classList.remove('open'));
  });

  // Modals & Forms
  document.getElementById('accountBtn').addEventListener('click', () => openModal('accountModal'));
  document.querySelectorAll('[data-open-modal]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(el.dataset.openModal);
    });
  });
  document.querySelectorAll('[data-close-modal]').forEach((el) => el.addEventListener('click', closeModals));
  modalBackdrop.addEventListener('click', closeModals);

  document.querySelectorAll('[data-toast]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      showToast(el.dataset.toast);
    });
  });

  document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('newsletterEmail');
    if (!emailInput.value.includes('@')) {
      showToast('Por favor, informe um e-mail válido.');
      return;
    }
    emailInput.value = '';
    showToast('Inscrição confirmada! Bem-vindo à família PataFeliz.');
  });

  document.getElementById('accountForm').addEventListener('submit', (e) => {
    e.preventDefault();
    closeModals();
    showToast('Bem-vindo ao Clube PataFeliz! Seus benefícios estão ativos.');
  });

  document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    closeModals();
    showToast('Mensagem enviada! Nossa equipe responderá em instantes.');
  });

  // Scroll Reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  // Init
  renderProducts();
  updateCartUI();
})();
