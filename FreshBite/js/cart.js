/* ============================================
   FreshBite - Cart, Checkout & Order Logic
   ============================================ */

/* ---------- Food card HTML (shared) ---------- */
function foodCardHTML(f) {
  const fav = Wishlist.has(f.id);
  const discount = f.oldPrice ? Math.round((1 - f.price / f.oldPrice) * 100) : 0;
  return `<article class="card food-card reveal" data-id="${f.id}" data-category="${f.category}">
    <div class="img-wrap">
      <img src="${f.img}" alt="${f.name}" loading="lazy">
      ${discount > 0 ? `<span class="tag-discount">${discount}% OFF</span>` : ''}
      <button class="fav-btn ${fav ? 'active' : ''}" data-fav="${f.id}" aria-label="Toggle wishlist">♥</button>
    </div>
    <div class="body">
      <div class="rating-row"><span class="stars">${stars(f.rating)}</span><span>${f.rating} (${f.reviewsCount})</span></div>
      <h3>${f.name}</h3>
      <p class="desc">${f.desc}</p>
      <div class="price-row">
        <div class="price">${formatPrice(f.price)}${f.oldPrice ? `<span class="old">${formatPrice(f.oldPrice)}</span>` : ''}</div>
        <button class="add-btn" data-add="${f.id}">＋ Add</button>
      </div>
    </div>
  </article>`;
}

/* ---------- Init card actions (fav + add) ---------- */
function initCardActions() {
  $$('[data-fav]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault(); e.stopPropagation();
      const id = btn.dataset.fav;
      const active = Wishlist.toggle(id);
      btn.classList.toggle('active', active);
      toast(active ? 'Added to wishlist' : 'Removed from wishlist', active ? 'success' : 'warn', 1600);
    });
  });
  $$('[data-add]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault(); e.stopPropagation();
      const id = btn.dataset.add;
      Cart.add(id);
      toast('Added to cart', 'success', 1600);
    });
  });
}

/* ---------- Render a single cart item row ---------- */
function cartItemHTML(item, food) {
  const lineTotal = food.price * item.qty;
  return `
  <div class="cart-item" data-id="${food.id}">
    <img src="${food.img}" alt="${food.name}" loading="lazy">
    <div>
      <div class="name">${food.name}</div>
      <div class="price">${formatPrice(food.price)}</div>
      <div class="qty">
        <button onclick="cartDec('${food.id}')" aria-label="Decrease">−</button>
        <span class="val">${item.qty}</span>
        <button onclick="cartInc('${food.id}')" aria-label="Increase">+</button>
      </div>
    </div>
    <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px;">
      <button class="remove" onclick="cartRemove('${food.id}')" aria-label="Remove">🗑️</button>
      <div class="line-total">${formatPrice(lineTotal)}</div>
    </div>
  </div>`;
}

/* ---------- Render cart page ---------- */
function renderCart() {
  const list = $('#cart-items');
  const summaryWrap = $('#cart-summary');
  if (!list) return;
  const items = Cart.items();
  if (!items.length) {
    list.innerHTML = `<div class="empty-state">
      <div class="icon">🛒</div>
      <h3>Your cart is empty</h3>
      <p>Looks like you haven't added anything yet. Let's fix that!</p>
      <a href="menu.html" class="btn btn-primary">Browse Menu</a>
    </div>`;
    if (summaryWrap) summaryWrap.classList.add('hidden');
    return;
  }
  list.innerHTML = items.map(it => {
    const f = FOOD_ITEMS.find(x => x.id === it.foodId);
    return f ? cartItemHTML(it, f) : '';
  }).join('');
  if (summaryWrap) summaryWrap.classList.remove('hidden');
  renderSummary();
}

/* ---------- Render summary / totals ---------- */
let activeCoupon = null;

function renderSummary() {
  const el = $('#summary-rows');
  if (!el) return;
  const subtotal = Cart.subtotal();
  const deliveryFee = subtotal >= 500 || subtotal === 0 ? 0 : 30;
  let discount = 0;
  if (activeCoupon) {
    if (activeCoupon.type === 'percent') discount = Math.round(subtotal * activeCoupon.discount / 100);
    else discount = activeCoupon.discount;
    if (discount > subtotal) discount = subtotal;
  }
  const tax = Math.round((subtotal - discount) * 0.05);
  const total = Math.max(0, subtotal - discount + deliveryFee + tax);
  el.innerHTML = `
    <div class="summary-row"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div>
    <div class="summary-row"><span>Delivery Fee</span><span>${deliveryFee === 0 ? 'FREE' : formatPrice(deliveryFee)}</span></div>
    ${discount > 0 ? `<div class="summary-row" style="color:var(--secondary-600)"><span>Discount (${activeCoupon.code})</span><span>−${formatPrice(discount)}</span></div>` : ''}
    <div class="summary-row"><span>Taxes (5%)</span><span>${formatPrice(tax)}</span></div>
    <div class="summary-row total"><span>Total</span><span>${formatPrice(total)}</span></div>`;
  Store.set('checkout-totals', { subtotal, deliveryFee, discount, tax, total, coupon: activeCoupon ? activeCoupon.code : null });
}

/* ---------- Cart actions ---------- */
function cartInc(id) { const it = Cart.items().find(i => i.foodId === id); if (it) { Cart.updateQty(id, it.qty + 1); renderCart(); toast('Quantity updated', 'success', 1500); } }
function cartDec(id) { const it = Cart.items().find(i => i.foodId === id); if (it) { Cart.updateQty(id, it.qty - 1); renderCart(); } }
function cartRemove(id) { Cart.remove(id); renderCart(); toast('Item removed from cart', 'warn', 1800); }

/* ---------- Coupon ---------- */
function applyCoupon() {
  const input = $('#coupon-input');
  const msg = $('#coupon-msg');
  if (!input) return;
  const code = input.value.trim().toUpperCase();
  if (!code) { msg.className = 'coupon-msg err'; msg.textContent = 'Enter a coupon code.'; return; }
  const cp = COUPONS.find(c => c.code === code);
  if (!cp) { activeCoupon = null; msg.className = 'coupon-msg err'; msg.textContent = 'Invalid coupon code.'; renderSummary(); return; }
  const subtotal = Cart.subtotal();
  if (subtotal < cp.minOrder) { activeCoupon = null; msg.className = 'coupon-msg err'; msg.textContent = `Minimum order ${formatPrice(cp.minOrder)} required.`; renderSummary(); return; }
  activeCoupon = cp;
  msg.className = 'coupon-msg ok';
  msg.textContent = '🎉 ' + cp.desc + ' applied!';
  renderSummary();
  toast('Coupon applied successfully!', 'success');
}

/* ---------- Checkout ---------- */
function renderCheckout() {
  const itemsWrap = $('#checkout-items');
  const totalsWrap = $('#checkout-totals');
  if (!itemsWrap) return;
  const items = Cart.items();
  if (!items.length) {
    itemsWrap.innerHTML = '<p class="muted">Your cart is empty. <a href="menu.html" style="color:var(--primary-600)">Add items</a>.</p>';
    if (totalsWrap) totalsWrap.classList.add('hidden');
    const btn = $('#place-order-btn'); if (btn) btn.disabled = true;
    return;
  }
  itemsWrap.innerHTML = items.map(it => {
    const f = FOOD_ITEMS.find(x => x.id === it.foodId);
    if (!f) return '';
    return `<div class="order-summary-item">
      <img src="${f.img}" alt="${f.name}">
      <div class="info"><div class="name">${f.name}</div><div class="qty">Qty: ${it.qty}</div></div>
      <div class="price">${formatPrice(f.price * it.qty)}</div>
    </div>`;
  }).join('');
  const t = Store.get('checkout-totals', null);
  if (t && totalsWrap) {
    totalsWrap.innerHTML = `
      <div class="summary-row"><span>Subtotal</span><span>${formatPrice(t.subtotal)}</span></div>
      <div class="summary-row"><span>Delivery Fee</span><span>${t.deliveryFee === 0 ? 'FREE' : formatPrice(t.deliveryFee)}</span></div>
      ${t.discount > 0 ? `<div class="summary-row" style="color:var(--secondary-600)"><span>Discount (${t.coupon})</span><span>−${formatPrice(t.discount)}</span></div>` : ''}
      <div class="summary-row"><span>Taxes</span><span>${formatPrice(t.tax)}</span></div>
      <div class="summary-row total"><span>Total</span><span>${formatPrice(t.total)}</span></div>`;
  }
}

/* ---------- Delivery slots ---------- */
function buildDeliverySlots() {
  const wrap = $('#delivery-slots');
  if (!wrap) return;
  const days = ['Today', 'Tomorrow'];
  const times = ['12:00 PM', '1:00 PM', '2:00 PM', '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM'];
  let html = '';
  let first = true;
  days.forEach((d, di) => {
    times.forEach((t, ti) => {
      if (di === 1 && ti < 3) return;
      const val = `${d}, ${t}`;
      html += `<div class="delivery-slot ${first ? 'selected' : ''}" data-val="${val}" onclick="selectSlot(this)"><div class="day">${d}</div><div class="time">${t}</div></div>`;
      first = false;
    });
  });
  wrap.innerHTML = html;
}
function selectSlot(el) {
  $$('.delivery-slot').forEach(s => s.classList.remove('selected'));
  el.classList.add('selected');
}
function getSelectedSlot() {
  const el = $('.delivery-slot.selected');
  return el ? el.dataset.val : 'Today, 7:00 PM';
}

/* ---------- Payment method ---------- */
function initPaymentMethods() {
  $$('.payment-method').forEach(m => {
    m.addEventListener('click', () => {
      $$('.payment-method').forEach(x => x.classList.remove('selected'));
      m.classList.add('selected');
      const radio = m.querySelector('input'); if (radio) radio.checked = true;
      $$('.payment-detail').forEach(d => d.classList.add('hidden'));
      const detail = $('#' + m.dataset.detail); if (detail) detail.classList.remove('hidden');
    });
  });
}
function getSelectedPayment() {
  const el = $('.payment-method.selected');
  return el ? el.dataset.method : 'card';
}

/* ---------- Place order ---------- */
function placeOrder() {
  if (!Cart.items().length) { toast('Your cart is empty.', 'error'); return; }
  const form = $('#checkout-form');
  if (form) {
    const required = ['co-name', 'co-phone', 'co-address', 'co-pincode'];
    let ok = true;
    required.forEach(id => {
      const inp = $('#' + id);
      if (inp) {
        const v = inp.value.trim();
        if (!v) { setError(inp, 'This field is required.'); ok = false; }
        else clearError(inp);
      }
    });
    const phone = $('#co-phone'); if (phone && phone.value.trim() && !validatePhone(phone.value)) { setError(phone, 'Enter a valid 10-digit phone.'); ok = false; }
    const pin = $('#co-pincode'); if (pin && pin.value.trim() && !validatePincode(pin.value)) { setError(pin, 'Enter a valid 6-digit pincode.'); ok = false; }
    if (!ok) { toast('Please fix the errors in the form.', 'error'); return; }
  }
  const btn = $('#place-order-btn');
  if (btn) { btn.disabled = true; btn.innerHTML = 'Processing Payment...'; }
  setTimeout(() => {
    const totals = Store.get('checkout-totals', { subtotal: Cart.subtotal(), deliveryFee: 30, discount: 0, tax: 0, total: Cart.subtotal() + 30 });
    const user = Auth.current();
    const order = {
      id: randomId('ord').toUpperCase(),
      items: Cart.items().map(i => {
        const f = FOOD_ITEMS.find(x => x.id === i.foodId);
        return { foodId: i.foodId, name: f ? f.name : '', price: f ? f.price : 0, qty: i.qty, img: f ? f.img : '' };
      }),
      customer: {
        name: $('#co-name') ? $('#co-name').value.trim() : (user ? user.name : 'Guest'),
        phone: $('#co-phone') ? $('#co-phone').value.trim() : '',
        address: $('#co-address') ? $('#co-address').value.trim() : '',
        pincode: $('#co-pincode') ? $('#co-pincode').value.trim() : '',
        city: $('#co-city') ? $('#co-city').value.trim() : ''
      },
      deliverySlot: getSelectedSlot(),
      paymentMethod: getSelectedPayment(),
      totals,
      status: 'confirmed',
      progress: 1,
      placedAt: Date.now(),
      userId: user ? user.id : null
    };
    Orders.add(order);
    Cart.clear();
    Store.remove('checkout-totals');
    if (btn) { btn.disabled = false; btn.innerHTML = 'Place Order'; }
    sessionStorage.setItem('fb_last_order', order.id);
    window.location.href = 'checkout.html?track=' + encodeURIComponent(order.id);
  }, 1800);
}

/* ---------- Order tracking ---------- */
function renderTracking() {
  const wrap = $('#tracking-wrap');
  if (!wrap) return;
  const orderId = new URLSearchParams(window.location.search).get('track');
  if (!orderId) return;
  const order = Orders.get(orderId);
  if (!order) { wrap.innerHTML = '<div class="empty-state"><div class="icon">📦</div><h3>Order not found</h3><p>We could not find this order.</p><a href="menu.html" class="btn btn-primary">Order Something</a></div>'; return; }
  const steps = [
    { icon: '✅', title: 'Order Confirmed', desc: 'Your order has been placed successfully.', at: order.placedAt },
    { icon: '👨‍🍳', title: 'Preparing', desc: 'The restaurant is preparing your food.', at: order.placedAt + 60000 },
    { icon: '🛵', title: 'Out for Delivery', desc: 'Our delivery partner is on the way.', at: order.placedAt + 180000 },
    { icon: '🏠', title: 'Delivered', desc: 'Enjoy your meal!', at: order.placedAt + 360000 }
  ];
  const now = Date.now();
  const currentIdx = clamp(Math.floor((now - order.placedAt) / 90000), 0, 3);
  const progress = ((currentIdx + 1) / 4) * 100;
  wrap.innerHTML = `
    <div class="card" style="padding:24px;margin-bottom:20px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:8px;">
        <div><strong>Order ID:</strong> ${order.id}</div>
        <span class="badge badge-success">${order.status}</span>
      </div>
      <p class="muted">Estimated delivery: <strong>${order.deliverySlot}</strong></p>
      <div class="progress-bar"><div class="fill" style="width:0%" id="progress-fill"></div></div>
      <div class="tracker">
        ${steps.map((s, i) => {
          const cls = i < currentIdx ? 'done' : (i === currentIdx ? 'current' : '');
          return `<div class="step ${cls}"><div class="dot">${s.icon}</div><div class="content"><h4>${s.title}</h4><p>${s.desc}</p><div class="time">${new Date(s.at).toLocaleString()}</div></div></div>`;
        }).join('')}
      </div>
      <div class="text-center mt-3">
        <a href="profile.html" class="btn btn-outline">View All Orders</a>
        <a href="menu.html" class="btn btn-primary">Order More</a>
      </div>
    </div>`;
  setTimeout(() => { const f = $('#progress-fill'); if (f) f.style.width = progress + '%'; }, 100);
  let step = currentIdx;
  const interval = setInterval(() => {
    step++;
    if (step > 3) { clearInterval(interval); Orders.update(order.id, { status: 'delivered', progress: 4 }); return; }
    const allSteps = $$('#tracking-wrap .tracker .step');
    if (allSteps[step]) {
      allSteps.forEach(s => s.classList.remove('current'));
      allSteps.forEach((s, i) => { if (i < step) s.classList.add('done'); });
      allSteps[step].classList.add('current');
      const fill = $('#progress-fill'); if (fill) fill.style.width = (((step + 1) / 4) * 100) + '%';
      const statuses = ['confirmed', 'preparing', 'out_for_delivery', 'delivered'];
      Orders.update(order.id, { progress: step + 1, status: statuses[step] });
    }
  }, 8000);
}

/* ---------- Profile orders ---------- */
function renderProfileOrders() {
  const wrap = $('#profile-orders');
  if (!wrap) return;
  const user = Auth.current();
  let orders = Orders.all();
  if (user) orders = orders.filter(o => o.userId === user.id);
  if (!orders.length) {
    wrap.innerHTML = '<div class="empty-state"><div class="icon">📦</div><h3>No orders yet</h3><p>When you place an order it will appear here.</p><a href="menu.html" class="btn btn-primary">Start Ordering</a></div>';
    return;
  }
  const statusMap = { confirmed: 'badge-warning', preparing: 'badge-warning', out_for_delivery: 'badge-primary', delivered: 'badge-success' };
  const statusLabel = { confirmed: 'Confirmed', preparing: 'Preparing', out_for_delivery: 'On the way', delivered: 'Delivered' };
  wrap.innerHTML = orders.map(o => {
    const items = o.items.map(i => `${i.name} ×${i.qty}`).join(', ');
    return `<div class="order-card">
      <div class="top">
        <div><div class="oid">${o.id}</div><div class="muted" style="font-size:0.8rem">${new Date(o.placedAt).toLocaleDateString()} · ${o.deliverySlot}</div></div>
        <span class="badge ${statusMap[o.status] || 'badge-neutral'}">${statusLabel[o.status] || o.status}</span>
      </div>
      <div class="items">${items}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <strong>${formatPrice(o.totals.total)}</strong>
        <a href="checkout.html?track=${encodeURIComponent(o.id)}" class="btn btn-sm btn-outline">Track</a>
      </div>
    </div>`;
  }).join('');
}

/* ---------- Wishlist render ---------- */
function renderWishlistPage() {
  const wrap = $('#wishlist-grid');
  if (!wrap) return;
  const ids = Wishlist.ids();
  if (!ids.length) {
    wrap.innerHTML = '<div class="empty-state" style="grid-column:1/-1"><div class="icon">❤️</div><h3>Your wishlist is empty</h3><p>Tap the heart on any dish to save it for later.</p><a href="menu.html" class="btn btn-primary">Browse Menu</a></div>';
    return;
  }
  const items = ids.map(id => FOOD_ITEMS.find(f => f.id === id)).filter(Boolean);
  wrap.innerHTML = items.map(foodCardHTML).join('');
  initCardActions();
}

/* ---------- DOM ready: init page-specific renderers ---------- */
document.addEventListener('DOMContentLoaded', () => {
  if ($('#cart-items')) renderCart();
  if ($('#checkout-items')) { renderCheckout(); buildDeliverySlots(); initPaymentMethods(); renderTracking(); }
  if ($('#profile-orders')) renderProfileOrders();
  if ($('#wishlist-grid')) renderWishlistPage();
});
