(() => {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];

  const grid = $("#productsGrid");
  const cartBtn = $("#cartBtn");
  const cartPanel = $("#cartPanel");
  const cartOverlay = $("#cartOverlay");
  const cartClose = $("#cartClose");
  const cartItems = $("#cartItems");
  const cartCount = $("#cartCount");
  const cartTotal = $("#cartTotal");
  const checkoutBtn = $("#checkoutBtn");
  const toast = $("#toast");
  const year = $("#year");

  const CART_KEY = "stylehub-cart";
  let cart = loadCart();
  let activeFilter = "all";

  if (year) year.textContent = String(new Date().getFullYear());

  function loadCart() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }

  function formatPrice(amount) {
    return `LKR ${amount.toLocaleString("en-LK")}`;
  }

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { toast.hidden = true; }, 2200);
  }

  function renderProducts() {
    if (!grid) return;
    const list = activeFilter === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeFilter);

    grid.innerHTML = list.map((p) => `
      <article class="product" data-id="${p.id}">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
        <div class="product-img" style="--c:${p.color}"></div>
        <div class="product-body">
          <span class="product-cat">${p.category}</span>
          <h3>${p.name}</h3>
          <div class="product-foot">
            <span class="product-price">${formatPrice(p.price)}</span>
            <button class="add-btn" type="button" data-id="${p.id}" aria-label="Add ${p.name} to cart">
              <i class="fa-solid fa-plus"></i>
            </button>
          </div>
        </div>
      </article>
    `).join("");
  }

  function getCartTotal() {
    return cart.reduce((sum, item) => {
      const product = PRODUCTS.find((p) => p.id === item.id);
      return sum + (product ? product.price * item.qty : 0);
    }, 0);
  }

  function updateCartUI() {
    const count = cart.reduce((n, i) => n + i.qty, 0);
    if (cartCount) cartCount.textContent = String(count);
    if (cartTotal) cartTotal.textContent = formatPrice(getCartTotal());

    if (!cartItems) return;

    if (!cart.length) {
      cartItems.innerHTML = `<p class="cart-empty">Your cart is empty.</p>`;
      return;
    }

    cartItems.innerHTML = cart.map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.id);
      if (!product) return "";
      return `
        <div class="cart-item" data-id="${item.id}">
          <div class="cart-item-img" style="--c:${product.color}"></div>
          <div class="cart-item-info">
            <strong>${product.name}</strong>
            <span>${formatPrice(product.price)}</span>
            <div class="qty-controls">
              <button type="button" class="qty-btn" data-action="minus" data-id="${item.id}">−</button>
              <span>${item.qty}</span>
              <button type="button" class="qty-btn" data-action="plus" data-id="${item.id}">+</button>
            </div>
          </div>
          <button type="button" class="remove-btn" data-id="${item.id}" aria-label="Remove"><i class="fa-solid fa-trash"></i></button>
        </div>
      `;
    }).join("");
  }

  function addToCart(id) {
    const existing = cart.find((i) => i.id === id);
    if (existing) existing.qty += 1;
    else cart.push({ id, qty: 1 });
    saveCart();
    updateCartUI();
    const product = PRODUCTS.find((p) => p.id === id);
    showToast(`${product?.name || "Item"} added to cart`);
  }

  function setQty(id, delta) {
    const item = cart.find((i) => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter((i) => i.id !== id);
    saveCart();
    updateCartUI();
  }

  function removeFromCart(id) {
    cart = cart.filter((i) => i.id !== id);
    saveCart();
    updateCartUI();
  }

  function openCart() {
    cartPanel?.removeAttribute("hidden");
    cartOverlay?.removeAttribute("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeCart() {
    cartPanel?.setAttribute("hidden", "");
    cartOverlay?.setAttribute("hidden", "");
    document.body.style.overflow = "";
  }

  grid?.addEventListener("click", (e) => {
    const btn = e.target.closest(".add-btn");
    if (!btn) return;
    addToCart(Number(btn.dataset.id));
  });

  cartItems?.addEventListener("click", (e) => {
    const minus = e.target.closest('[data-action="minus"]');
    const plus = e.target.closest('[data-action="plus"]');
    const remove = e.target.closest(".remove-btn");
    if (minus) setQty(Number(minus.dataset.id), -1);
    if (plus) setQty(Number(plus.dataset.id), 1);
    if (remove) removeFromCart(Number(remove.dataset.id));
  });

  $$(".filter").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".filter").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.dataset.filter || "all";
      renderProducts();
    });
  });

  cartBtn?.addEventListener("click", openCart);
  cartClose?.addEventListener("click", closeCart);
  cartOverlay?.addEventListener("click", closeCart);

  checkoutBtn?.addEventListener("click", () => {
    if (!cart.length) {
      showToast("Your cart is empty");
      return;
    }
    showToast("Demo checkout — connect a payment API to go live!");
    cart = [];
    saveCart();
    updateCartUI();
    closeCart();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCart();
  });

  renderProducts();
  updateCartUI();
})();
