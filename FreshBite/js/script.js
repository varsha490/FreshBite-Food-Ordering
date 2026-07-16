/* ============================================
   FreshBite - Core JavaScript
   Data layer, utilities, shared UI functions
   Storage: localStorage only (no database)
   ============================================ */

/* ---------- Data: Food Items ---------- */
const FOOD_ITEMS = [
  { id: 'f1', name: 'Margherita Pizza', category: 'pizza', restaurant: 'r1', price: 249, oldPrice: 299, rating: 4.6, reviewsCount: 218, veg: true, desc: 'Classic wood-fired pizza with fresh mozzarella, basil and tangy tomato sauce.', img: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=800', time: '25 min', calories: 280, spicy: 1 },
  { id: 'f2', name: 'Pepperoni Pizza', category: 'pizza', restaurant: 'r1', price: 329, oldPrice: 389, rating: 4.8, reviewsCount: 342, veg: false, desc: 'Loaded with spicy pepperoni slices and double cheese on a hand-tossed crust.', img: 'https://images.pexels.com/photos/803290/pexels-photo-803290.jpeg?auto=compress&cs=tinysrgb&w=800', time: '28 min', calories: 320, spicy: 2 },
  { id: 'f3', name: 'Veggie Supreme Pizza', category: 'pizza', restaurant: 'r2', price: 299, oldPrice: 349, rating: 4.5, reviewsCount: 156, veg: true, desc: 'Bell peppers, onions, olives, mushrooms and sweet corn on a cheesy base.', img: 'https://images.pexels.com/photos/2147491/pexels-photo-2147491.jpeg?auto=compress&cs=tinysrgb&w=800', time: '30 min', calories: 260, spicy: 1 },
  { id: 'f4', name: 'Classic Cheeseburger', category: 'burger', restaurant: 'r3', price: 189, oldPrice: 229, rating: 4.7, reviewsCount: 489, veg: false, desc: 'Juicy beef patty, melted cheddar, crisp lettuce and house sauce in a brioche bun.', img: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=800', time: '18 min', calories: 540, spicy: 1 },
  { id: 'f5', name: 'Veg Burger', category: 'burger', restaurant: 'r3', price: 149, oldPrice: 179, rating: 4.4, reviewsCount: 201, veg: true, desc: 'Crispy potato and veg patty with fresh veggies and tangy mayo.', img: 'https://images.pexels.com/photos/1854652/pexels-photo-1854652.jpeg?auto=compress&cs=tinysrgb&w=800', time: '16 min', calories: 420, spicy: 1 },
  { id: 'f6', name: 'Double Chicken Burger', category: 'burger', restaurant: 'r4', price: 259, oldPrice: 299, rating: 4.8, reviewsCount: 372, veg: false, desc: 'Two grilled chicken patties, smoky BBQ sauce, cheese and caramelised onions.', img: 'https://images.pexels.com/photos/2974495/pexels-photo-2974495.jpeg?auto=compress&cs=tinysrgb&w=800', time: '22 min', calories: 610, spicy: 2 },
  { id: 'f7', name: 'Chicken Biryani', category: 'biryani', restaurant: 'r5', price: 219, oldPrice: 259, rating: 4.9, reviewsCount: 612, veg: false, desc: 'Fragrant basmati rice layered with marinated chicken and authentic spices.', img: 'https://images.pexels.com/photos/12737942/pexels-photo-12737942.jpeg?auto=compress&cs=tinysrgb&w=800', time: '35 min', calories: 480, spicy: 3 },
  { id: 'f8', name: 'Veg Biryani', category: 'biryani', restaurant: 'r5', price: 179, oldPrice: 209, rating: 4.5, reviewsCount: 188, veg: true, desc: 'Aromatic rice cooked with mixed vegetables, saffron and herbs.', img: 'https://images.pexels.com/photos/1340116/pexels-photo-1340116.jpeg?auto=compress&cs=tinysrgb&w=800', time: '30 min', calories: 380, spicy: 2 },
  { id: 'f9', name: 'Mutton Biryani', category: 'biryani', restaurant: 'r6', price: 289, oldPrice: 339, rating: 4.8, reviewsCount: 421, veg: false, desc: 'Slow-cooked mutton with seeraga samba rice and traditional spices.', img: 'https://images.pexels.com/photos/14133541/pexels-photo-14133541.jpeg?auto=compress&cs=tinysrgb&w=800', time: '40 min', calories: 540, spicy: 3 },
  { id: 'f10', name: 'Pad Thai Noodles', category: 'noodles', restaurant: 'r7', price: 199, oldPrice: 239, rating: 4.6, reviewsCount: 167, veg: false, desc: 'Stir-fried rice noodles with peanuts, lime, sprouts and tamarind sauce.', img: 'https://images.pexels.com/photos/12561621/pexels-photo-12561621.jpeg?auto=compress&cs=tinysrgb&w=800', time: '22 min', calories: 390, spicy: 2 },
  { id: 'f11', name: 'Hakka Noodles', category: 'noodles', restaurant: 'r7', price: 169, oldPrice: 199, rating: 4.4, reviewsCount: 134, veg: true, desc: 'Wok-tossed noodles with crunchy vegetables and soy sauce.', img: 'https://images.pexels.com/photos/12561621/pexels-photo-12561621.jpeg?auto=compress&cs=tinysrgb&w=800', time: '18 min', calories: 340, spicy: 1 },
  { id: 'f12', name: 'Schezwan Noodles', category: 'noodles', restaurant: 'r8', price: 179, oldPrice: 219, rating: 4.5, reviewsCount: 145, veg: true, desc: 'Spicy schezwan sauce tossed noodles with veggies and chilli flakes.', img: 'https://images.pexels.com/photos/12561621/pexels-photo-12561621.jpeg?auto=compress&cs=tinysrgb&w=800', time: '20 min', calories: 360, spicy: 3 },
  { id: 'f13', name: 'Chocolate Donut', category: 'dessert', restaurant: 'r9', price: 89, oldPrice: 109, rating: 4.7, reviewsCount: 298, veg: true, desc: 'Fluffy donut dipped in rich chocolate glaze and colourful sprinkles.', img: 'https://images.pexels.com/photos/2955819/pexels-photo-2955819.jpeg?auto=compress&cs=tinysrgb&w=800', time: '12 min', calories: 290, spicy: 0 },
  { id: 'f14', name: 'Cheesecake Slice', category: 'dessert', restaurant: 'r9', price: 159, oldPrice: 189, rating: 4.8, reviewsCount: 211, veg: true, desc: 'Creamy New York-style cheesecake with a buttery graham crust.', img: 'https://images.pexels.com/photos/4040692/pexels-photo-4040692.jpeg?auto=compress&cs=tinysrgb&w=800', time: '10 min', calories: 410, spicy: 0 },
  { id: 'f15', name: 'Ice Cream Sundae', category: 'dessert', restaurant: 'r10', price: 129, oldPrice: 149, rating: 4.6, reviewsCount: 187, veg: true, desc: 'Vanilla and chocolate ice cream with hot fudge, nuts and a cherry.', img: 'https://images.pexels.com/photos/1132558/pexels-photo-1132558.jpeg?auto=compress&cs=tinysrgb&w=800', time: '8 min', calories: 350, spicy: 0 },
  { id: 'f16', name: 'Cold Coffee', category: 'beverages', restaurant: 'r10', price: 99, oldPrice: 119, rating: 4.5, reviewsCount: 142, veg: true, desc: 'Blended cold coffee with milk, ice cream and a chocolate drizzle.', img: 'https://images.pexels.com/photos/2074122/pexels-photo-2074122.jpeg?auto=compress&cs=tinysrgb&w=800', time: '6 min', calories: 220, spicy: 0 },
  { id: 'f17', name: 'Fresh Orange Juice', category: 'beverages', restaurant: 'r11', price: 79, oldPrice: 99, rating: 4.3, reviewsCount: 96, veg: true, desc: 'Hand-pressed fresh orange juice with no added sugar.', img: 'https://images.pexels.com/photos/904616/pexels-photo-904616.jpeg?auto=compress&cs=tinysrgb&w=800', time: '5 min', calories: 110, spicy: 0 },
  { id: 'f18', name: 'Masala Chai', category: 'beverages', restaurant: 'r11', price: 49, oldPrice: 59, rating: 4.7, reviewsCount: 312, veg: true, desc: 'Aromatic Indian tea brewed with milk, cardamom and ginger.', img: 'https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=800', time: '7 min', calories: 90, spicy: 1 },
  { id: 'f19', name: 'Paneer Tikka', category: 'starters', restaurant: 'r2', price: 209, oldPrice: 249, rating: 4.7, reviewsCount: 256, veg: true, desc: 'Marinated paneer cubes grilled in the tandoor with peppers and onions.', img: 'https://images.pexels.com/photos/769289/pexels-photo-769289.jpeg?auto=compress&cs=tinysrgb&w=800', time: '24 min', calories: 320, spicy: 2 },
  { id: 'f20', name: 'Chicken Wings', category: 'starters', restaurant: 'r4', price: 179, oldPrice: 219, rating: 4.6, reviewsCount: 198, veg: false, desc: 'Crispy fried chicken wings tossed in spicy buffalo sauce.', img: 'https://images.pexels.com/photos/60616/fried-chicken-chicken-fried-crunchy-60616.jpeg?auto=compress&cs=tinysrgb&w=800', time: '20 min', calories: 410, spicy: 3 },
  { id: 'f21', name: 'Spring Rolls', category: 'starters', restaurant: 'r7', price: 139, oldPrice: 169, rating: 4.4, reviewsCount: 112, veg: true, desc: 'Crispy rolls filled with shredded vegetables and sweet chilli dip.', img: 'https://images.pexels.com/photos/5409009/pexels-photo-5409009.jpeg?auto=compress&cs=tinysrgb&w=800', time: '15 min', calories: 220, spicy: 1 },
  { id: 'f22', name: 'Margherita Pasta', category: 'pasta', restaurant: 'r12', price: 219, oldPrice: 259, rating: 4.5, reviewsCount: 143, veg: true, desc: 'Penne pasta in a creamy tomato basil sauce with parmesan.', img: 'https://images.pexels.com/photos/1438672/pexels-photo-1438672.jpeg?auto=compress&cs=tinysrgb&w=800', time: '26 min', calories: 450, spicy: 1 },
  { id: 'f23', name: 'Alfredo Pasta', category: 'pasta', restaurant: 'r12', price: 239, oldPrice: 279, rating: 4.6, reviewsCount: 167, veg: true, desc: 'Fettuccine in a rich parmesan cream sauce with garlic and herbs.', img: 'https://images.pexels.com/photos/4518843/pexels-photo-4518843.jpeg?auto=compress&cs=tinysrgb&w=800', time: '28 min', calories: 520, spicy: 0 },
  { id: 'f24', name: 'South Indian Thali', category: 'thali', restaurant: 'r5', price: 199, oldPrice: 249, rating: 4.7, reviewsCount: 234, veg: true, desc: 'Complete meal with rice, sambar, rasam, curries, curd and papad.', img: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=800', time: '20 min', calories: 650, spicy: 2 }
];

/* ---------- Data: Restaurants ---------- */
const RESTAURANTS = [
  { id: 'r1', name: 'Bella Italia', cuisine: 'Italian', rating: 4.7, deliveryTime: '25-35 min', deliveryFee: 20, priceLevel: 2, img: 'https://images.pexels.com/photos/260922/pexels-photo-260922.jpeg?auto=compress&cs=tinysrgb&w=800', tags: ['Italian', 'Pizza', 'Pasta'], featured: true },
  { id: 'r2', name: 'Spice Garden', cuisine: 'North Indian', rating: 4.6, deliveryTime: '30-40 min', deliveryFee: 15, priceLevel: 2, img: 'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=800', tags: ['North Indian', 'Veg', 'Tandoor'], featured: true },
  { id: 'r3', name: 'Burger Barn', cuisine: 'American', rating: 4.8, deliveryTime: '15-25 min', deliveryFee: 25, priceLevel: 1, img: 'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=800', tags: ['Burgers', 'Fast Food', 'American'], featured: true },
  { id: 'r4', name: 'Grill House', cuisine: 'Barbecue', rating: 4.7, deliveryTime: '20-30 min', deliveryFee: 30, priceLevel: 2, img: 'https://images.pexels.com/photos/675951/pexels-photo-675951.jpeg?auto=compress&cs=tinysrgb&w=800', tags: ['BBQ', 'Chicken', 'Grill'], featured: true },
  { id: 'r5', name: 'Royal Biryani', cuisine: 'Hyderabadi', rating: 4.9, deliveryTime: '35-45 min', deliveryFee: 10, priceLevel: 2, img: 'https://images.pexels.com/photos/2456435/pexels-photo-2456435.jpeg?auto=compress&cs=tinysrgb&w=800', tags: ['Biryani', 'South Indian', 'Mughlai'], featured: true },
  { id: 'r6', name: 'Laziz Kitchen', cuisine: 'Mughlai', rating: 4.6, deliveryTime: '40-50 min', deliveryFee: 20, priceLevel: 3, img: 'https://images.pexels.com/photos/5409010/pexels-photo-5409010.jpeg?auto=compress&cs=tinysrgb&w=800', tags: ['Mughlai', 'Kebabs', 'Curry'] },
  { id: 'r7', name: 'Wok & Roll', cuisine: 'Asian', rating: 4.5, deliveryTime: '20-30 min', deliveryFee: 25, priceLevel: 2, img: 'https://images.pexels.com/photos/1907244/pexels-photo-1907244.jpeg?auto=compress&cs=tinysrgb&w=800', tags: ['Chinese', 'Thai', 'Noodles'], featured: true },
  { id: 'r8', name: 'Dragon Wok', cuisine: 'Chinese', rating: 4.4, deliveryTime: '25-35 min', deliveryFee: 20, priceLevel: 1, img: 'https://images.pexels.com/photos/2092506/pexels-photo-2092506.jpeg?auto=compress&cs=tinysrgb&w=800', tags: ['Chinese', 'Schezwan', 'Asian'] },
  { id: 'r9', name: 'Sweet Tooth', cuisine: 'Desserts', rating: 4.8, deliveryTime: '10-20 min', deliveryFee: 15, priceLevel: 1, img: 'https://images.pexels.com/photos/1855214/pexels-photo-1855214.jpeg?auto=compress&cs=tinysrgb&w=800', tags: ['Desserts', 'Bakery', 'Ice Cream'], featured: true },
  { id: 'r10', name: 'Cafe Mocha', cuisine: 'Cafe', rating: 4.5, deliveryTime: '8-15 min', deliveryFee: 10, priceLevel: 1, img: 'https://images.pexels.com/photos/1859073/pexels-photo-1859073.jpeg?auto=compress&cs=tinysrgb&w=800', tags: ['Cafe', 'Coffee', 'Desserts'] },
  { id: 'r11', name: 'Juice Junction', cuisine: 'Beverages', rating: 4.3, deliveryTime: '5-12 min', deliveryFee: 10, priceLevel: 1, img: 'https://images.pexels.com/photos/2255935/pexels-photo-2255935.jpeg?auto=compress&cs=tinysrgb&w=800', tags: ['Juices', 'Beverages', 'Healthy'] },
  { id: 'r12', name: 'Pasta Planet', cuisine: 'Italian', rating: 4.5, deliveryTime: '25-35 min', deliveryFee: 20, priceLevel: 2, img: 'https://images.pexels.com/photos/1487511/pexels-photo-1487511.jpeg?auto=compress&cs=tinysrgb&w=800', tags: ['Italian', 'Pasta', 'Continental'] }
];

/* ---------- Data: Categories ---------- */
const CATEGORIES = [
  { id: 'all', name: 'All', emoji: '🍽️' },
  { id: 'pizza', name: 'Pizza', emoji: '🍕' },
  { id: 'burger', name: 'Burgers', emoji: '🍔' },
  { id: 'biryani', name: 'Biryani', emoji: '🍚' },
  { id: 'noodles', name: 'Noodles', emoji: '🍜' },
  { id: 'pasta', name: 'Pasta', emoji: '🍝' },
  { id: 'starters', name: 'Starters', emoji: '🥗' },
  { id: 'dessert', name: 'Desserts', emoji: '🍰' },
  { id: 'beverages', name: 'Beverages', emoji: '🥤' },
  { id: 'thali', name: 'Thali', emoji: '🍱' }
];

/* ---------- Data: Coupons ---------- */
const COUPONS = [
  { code: 'FRESH10', discount: 10, type: 'percent', minOrder: 200, desc: '10% off on orders above ₹200' },
  { code: 'FRESH20', discount: 20, type: 'percent', minOrder: 500, desc: '20% off on orders above ₹500' },
  { code: 'FLAT50', discount: 50, type: 'flat', minOrder: 250, desc: '₹50 off on orders above ₹250' },
  { code: 'WELCOME', discount: 75, type: 'flat', minOrder: 300, desc: '₹75 off for new users (above ₹300)' }
];

/* ---------- Data: Reviews ---------- */
const REVIEWS = [
  { foodId: 'f1', user: 'Aarav Sharma', rating: 5, date: '2025-06-12', text: 'Best pizza in town! The crust was perfectly crisp and the cheese was melting.' },
  { foodId: 'f1', user: 'Priya Patel', rating: 4, date: '2025-06-08', text: 'Loved the fresh basil. Delivery was quick too. Will order again.' },
  { foodId: 'f1', user: 'Rohan Mehta', rating: 5, date: '2025-05-29', text: 'Authentic Italian taste. The tomato sauce had the right tanginess.' },
  { foodId: 'f2', user: 'Sneha Reddy', rating: 5, date: '2025-06-15', text: 'Pepperoni was spicy and the double cheese made it heavenly.' },
  { foodId: 'f2', user: 'Karan Singh', rating: 4, date: '2025-06-02', text: 'Great taste, slightly expensive but worth it for the quality.' },
  { foodId: 'f4', user: 'Ananya Gupta', rating: 5, date: '2025-06-18', text: 'Juiciest burger I have had in a long time. Highly recommend!' },
  { foodId: 'f7', user: 'Vikram Nair', rating: 5, date: '2025-06-20', text: 'The biryani was aromatic and the chicken was perfectly tender.' },
  { foodId: 'f7', user: 'Divya Iyer', rating: 5, date: '2025-06-10', text: 'Tastes like home. Generous portion and great packaging.' },
  { foodId: 'f13', user: 'Arjun Kapoor', rating: 5, date: '2025-06-22', text: 'Donuts were fresh and the chocolate glaze was rich. My kids loved it.' },
  { foodId: 'f14', user: 'Meera Joshi', rating: 4, date: '2025-06-05', text: 'Creamy and delicious. Would have loved a bigger portion though.' }
];

/* ---------- Storage Helpers ---------- */
const Store = {
  get(key, fallback) {
    try { const v = localStorage.getItem('fb_' + key); return v ? JSON.parse(v) : fallback; }
    catch (e) { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem('fb_' + key, JSON.stringify(value)); } catch (e) {}
  },
  remove(key) { try { localStorage.removeItem('fb_' + key); } catch (e) {} }
};

/* ---------- Utility Helpers ---------- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
const formatPrice = (n) => '₹' + Number(n).toFixed(0);
const initials = (name) => name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
const randomId = (prefix = 'ord') => prefix + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

function stars(rating) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - (half ? 1 : 0));
}
function spicyLevel(n) { if (!n) return ''; return '🌶️'.repeat(n); }
function vegBadge(veg) {
  return veg ? '<span class="badge badge-success">🟢 Veg</span>' : '<span class="badge badge-error">🔴 Non-Veg</span>';
}

/* ---------- Cart Manager ---------- */
const Cart = {
  items() { return Store.get('cart', []); },
  save(items) { Store.set('cart', items); this.updateBadge(); },
  add(foodId, qty = 1) {
    const items = this.items();
    const ex = items.find(i => i.foodId === foodId);
    if (ex) ex.qty += qty;
    else items.push({ foodId, qty });
    this.save(items);
  },
  updateQty(foodId, qty) {
    let items = this.items();
    if (qty <= 0) { items = items.filter(i => i.foodId !== foodId); }
    else { const it = items.find(i => i.foodId === foodId); if (it) it.qty = qty; }
    this.save(items);
  },
  remove(foodId) { this.save(this.items().filter(i => i.foodId !== foodId)); },
  clear() { this.save([]); },
  count() { return this.items().reduce((s, i) => s + i.qty, 0); },
  subtotal() {
    return this.items().reduce((s, i) => {
      const f = FOOD_ITEMS.find(x => x.id === i.foodId);
      return s + (f ? f.price * i.qty : 0);
    }, 0);
  },
  updateBadge() {
    const c = this.count();
    $$('.cart-count').forEach(el => { el.textContent = c; el.style.display = c > 0 ? 'grid' : 'none'; });
  }
};

/* ---------- Wishlist Manager ---------- */
const Wishlist = {
  ids() { return Store.get('wishlist', []); },
  save(ids) { Store.set('wishlist', ids); this.updateBadge(); },
  toggle(foodId) {
    let ids = this.ids();
    if (ids.includes(foodId)) ids = ids.filter(i => i !== foodId);
    else ids.push(foodId);
    this.save(ids);
    return ids.includes(foodId);
  },
  has(foodId) { return this.ids().includes(foodId); },
  remove(foodId) { this.save(this.ids().filter(i => i !== foodId)); },
  updateBadge() {
    const c = this.ids().length;
    $$('.wishlist-count').forEach(el => { el.textContent = c; el.style.display = c > 0 ? 'grid' : 'none'; });
  }
};

/* ---------- Auth Manager ---------- */
const Auth = {
  current() { return Store.get('user', null); },
  users() { return Store.get('users', []); },
  register(name, email, password) {
    const users = this.users();
    if (users.find(u => u.email === email)) return { ok: false, msg: 'An account with this email already exists.' };
    const user = { id: randomId('usr'), name, email, password, phone: '', address: '', createdAt: Date.now() };
    users.push(user);
    Store.set('users', users);
    Store.set('user', { id: user.id, name: user.name, email: user.email, phone: '', address: '' });
    this.updateUI();
    return { ok: true, user };
  },
  login(email, password) {
    const user = this.users().find(u => u.email === email && u.password === password);
    if (!user) return { ok: false, msg: 'Invalid email or password.' };
    Store.set('user', { id: user.id, name: user.name, email: user.email, phone: user.phone || '', address: user.address || '' });
    this.updateUI();
    return { ok: true, user };
  },
  logout() { Store.remove('user'); this.updateUI(); },
  update(profile) {
    const cur = this.current();
    if (!cur) return;
    const merged = { ...cur, ...profile };
    Store.set('user', merged);
    const users = this.users();
    const idx = users.findIndex(u => u.id === cur.id);
    if (idx >= 0) { users[idx] = { ...users[idx], ...profile }; Store.set('users', users); }
    this.updateUI();
  },
  updateUI() {
    const user = this.current();
    $$('.auth-guest').forEach(el => el.style.display = user ? 'none' : '');
    $$('.auth-user').forEach(el => el.style.display = user ? '' : 'none');
    $$('.user-name-display').forEach(el => { if (user) el.textContent = user.name; });
    $$('.user-email-display').forEach(el => { if (user) el.textContent = user.email; });
    $$('.user-initials-display').forEach(el => { if (user) el.textContent = initials(user.name); });
  }
};

/* ---------- Orders Manager ---------- */
const Orders = {
  all() { return Store.get('orders', []); },
  add(order) { const orders = this.all(); orders.unshift(order); Store.set('orders', orders); },
  get(id) { return this.all().find(o => o.id === id); },
  update(id, patch) {
    const orders = this.all();
    const idx = orders.findIndex(o => o.id === id);
    if (idx >= 0) { orders[idx] = { ...orders[idx], ...patch }; Store.set('orders', orders); }
  }
};

/* ---------- Toast Notifications ---------- */
function toast(message, type = 'success', duration = 2800) {
  let wrap = $('.toast-wrap');
  if (!wrap) { wrap = document.createElement('div'); wrap.className = 'toast-wrap'; document.body.appendChild(wrap); }
  const icons = { success: '✅', error: '⛔', warn: '⚠️', info: 'ℹ️' };
  const el = document.createElement('div');
  el.className = 'toast ' + type;
  el.innerHTML = '<span class="ic">' + (icons[type] || '') + '</span><span>' + message + '</span>';
  wrap.appendChild(el);
  setTimeout(() => { el.classList.add('hide'); setTimeout(() => el.remove(), 320); }, duration);
}

/* ---------- Form Validation Helpers ---------- */
function setError(input, msg) {
  input.classList.add('error');
  const err = input.parentElement.querySelector('.form-error');
  if (err) { err.textContent = msg; err.classList.add('show'); }
}
function clearError(input) {
  input.classList.remove('error');
  const err = input.parentElement.querySelector('.form-error');
  if (err) err.classList.remove('show');
}
function validateEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
function validatePhone(v) { return /^[0-9]{10}$/.test(v.replace(/\D/g, '')); }
function validatePincode(v) { return /^[0-9]{6}$/.test(v.replace(/\D/g, '')); }

/* ---------- Scroll reveal ---------- */
function initReveal() {
  const els = $$('.reveal');
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
}

/* ---------- Header / Navigation ---------- */
function initHeader() {
  const header = $('.site-header');
  if (header) {
    window.addEventListener('scroll', () => { header.classList.toggle('scrolled', window.scrollY > 20); }, { passive: true });
  }
  const toggle = $('.nav-toggle');
  const mobileNav = $('.mobile-nav');
  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      mobileNav.classList.toggle('open');
      document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
    });
    $$('a', mobileNav).forEach(a => a.addEventListener('click', () => {
      toggle.classList.remove('open'); mobileNav.classList.remove('open'); document.body.style.overflow = '';
    }));
  }
  const page = document.body.dataset.page;
  if (page) { $$('.nav-links a[data-page="' + page + '"], .mobile-nav a[data-page="' + page + '"]').forEach(a => a.classList.add('active')); }
}

/* ---------- Loader ---------- */
function hideLoader() { const loader = $('.loader'); if (loader) { setTimeout(() => loader.classList.add('hide'), 400); } }

/* ---------- Render shared footer ---------- */
function renderLayout() {
  const footerSlot = $('#footer-slot');
  if (footerSlot) footerSlot.innerHTML = footerHTML();
}

function footerHTML() {
  return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-col">
          <div class="footer-brand"><span class="logo">🍴</span> Fresh<span style="color:var(--primary-400)">Bite</span></div>
          <p>Delivering happiness, one meal at a time. Order from your favourite restaurants with fast delivery and great prices.</p>
          <div class="social-links">
            <a href="#" aria-label="Facebook">📘</a>
            <a href="#" aria-label="Instagram">📷</a>
            <a href="#" aria-label="Twitter">🐦</a>
            <a href="#" aria-label="YouTube">▶️</a>
            <a href="#" aria-label="LinkedIn">💼</a>
          </div>
        </div>
        <div class="footer-col">
          <h4>Company</h4>
          <ul>
            <li><a href="about.html">About Us</a></li>
            <li><a href="contact.html">Contact</a></li>
            <li><a href="restaurants.html">Restaurants</a></li>
            <li><a href="menu.html">Menu</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Support</h4>
          <ul>
            <li><a href="contact.html">Help Center</a></li>
            <li><a href="contact.html">FAQs</a></li>
            <li><a href="profile.html">My Orders</a></li>
            <li><a href="profile.html">Track Order</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Newsletter</h4>
          <p>Subscribe for exclusive deals and offers.</p>
          <div class="newsletter">
            <input type="email" placeholder="Your email address" id="newsletter-input" aria-label="Email">
            <button class="btn btn-primary btn-block" id="newsletter-btn">Subscribe</button>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2025 FreshBite. Built for Web Development Internship. All rights reserved.</p>
      </div>
    </div>
  </footer>`;
}

/* ---------- Newsletter ---------- */
function initNewsletter() {
  const btn = $('#newsletter-btn');
  if (btn) {
    btn.addEventListener('click', () => {
      const input = $('#newsletter-input');
      const v = input.value.trim();
      if (!validateEmail(v)) { toast('Please enter a valid email.', 'error'); return; }
      input.value = '';
      toast('Subscribed! Watch your inbox for deals.', 'success');
    });
  }
}

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  renderLayout();
  initHeader();
  initReveal();
  initNewsletter();
  Cart.updateBadge();
  Wishlist.updateBadge();
  Auth.updateUI();
  hideLoader();
});
