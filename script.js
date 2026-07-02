const menuItems = [
  // Burgers & wraps
  { id: 1, name: 'Veg Burger', price: 80, description: 'Crispy patty with lettuce and special sauce.', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=900&auto=format&fit=crop', category: 'Burgers', rating:4.6, restaurant:'Canteen Express', eta:20 },
  { id: 2, name: 'Paneer Wrap', price: 95, description: 'Stuffed wrap with grilled paneer and veggies.', image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=900&auto=format&fit=crop', category: 'Wraps', rating:4.4, restaurant:'Paneer Point', eta:18 },

  // Indian snacks
  { id: 7, name: 'Vada Pav', price: 40, description: 'Spiced potato fritter sandwiched in a soft bun.', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=900&auto=format&fit=crop', category: 'Snacks', rating:4.5, restaurant:'Mumbai Bites', eta:12 },
  { id: 8, name: 'Samosa', price: 30, description: 'Crispy pastry filled with spicy potato and peas.', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=900&auto=format&fit=crop', category: 'Snacks', rating:4.4, restaurant:'Snack Shack', eta:10 },
  { id: 9, name: 'Pav Bhaji', price: 90, description: 'Mixed vegetable curry served with buttered pav.', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=900&auto=format&fit=crop', category: 'Main', rating:4.6, restaurant:'Pav Bhaji Corner', eta:20 },
  { id: 10, name: 'Pani Puri', price: 50, description: 'Crispy puris filled with tamarind water and potato.', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=900&auto=format&fit=crop', category: 'Snacks', rating:4.3, restaurant:'Street Flavors', eta:8 },
  { id: 11, name: 'Aloo Vada', price: 45, description: 'Soft potato vada served with chutney.', image: 'https://images.unsplash.com/photo-1593005524517-85ef8b3d13b0?q=80&w=900&auto=format&fit=crop', category: 'Snacks', rating:4.2, restaurant:'Snack Shack', eta:11 },

  // South Indian
  { id: 12, name: 'Poha', price: 50, description: 'Light and fluffy flattened rice with spices and peanuts.', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=900&auto=format&fit=crop', category: 'Breakfast', rating:4.1, restaurant:'South Delights', eta:10 },
  { id: 13, name: 'Upma', price: 55, description: 'Savory semolina porridge with vegetables and mustard seeds.', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=900&auto=format&fit=crop', category: 'Breakfast', rating:4.0, restaurant:'South Delights', eta:10 },
  { id: 14, name: 'Idli', price: 60, description: 'Steamed rice cakes served with sambar and chutney.', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=900&auto=format&fit=crop', category: 'Breakfast', rating:4.5, restaurant:'Dosa & Co', eta:12 },
  { id: 15, name: 'Dosa', price: 80, description: 'Crispy rice and lentil crepe with potato masala.', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=900&auto=format&fit=crop', category: 'Breakfast', rating:4.6, restaurant:'Dosa & Co', eta:15 },

  // Chinese (veg)
  { id: 16, name: 'Veg Noodles', price: 90, description: 'Stir-fried noodles with mixed vegetables and soy.', image: 'https://images.unsplash.com/photo-1555126634-323283e090fa?q=80&w=900&auto=format&fit=crop', category: 'Chinese', rating:4.3, restaurant:'Noodle House', eta:18 },
  { id: 17, name: 'Veg Manchurian', price: 95, description: 'Fried vegetable dumplings in tangy schezwan sauce.', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=900&auto=format&fit=crop', category: 'Chinese', rating:4.4, restaurant:'Chinese Express', eta:20 },

  // Non-veg
  { id: 18, name: 'Chicken Biryani', price: 160, description: 'Aromatic basmati rice layered with spiced chicken.', image: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=900&auto=format&fit=crop', category: 'Non-Veg', rating:4.7, restaurant:'Hyderabad Kitchen', eta:30 },
  { id: 19, name: 'Chicken 65', price: 150, description: 'Crispy spicy deep-fried chicken appetizer.', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=900&auto=format&fit=crop', category: 'Non-Veg', rating:4.5, restaurant:'Spice Villa', eta:18 },
  { id: 20, name: 'Fish Fry', price: 170, description: 'Marinated fish fillet, shallow fried to perfection.', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=900&auto=format&fit=crop', category: 'Non-Veg', rating:4.6, restaurant:'Seafood Corner', eta:22 },
  { id: 21, name: 'Mutton Kebab', price: 190, description: 'Grilled spiced mutton skewers.', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=900&auto=format&fit=crop', category: 'Non-Veg', rating:4.6, restaurant:'Kebab House', eta:25 },

  // New additions
  { id: 22, name: 'Malabar Fish Curry', price: 180, description: 'Rich coastal fish curry with coconut and aromatic spices.', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=900&auto=format&fit=crop', category: 'Curries', rating:4.8, restaurant:'Coastal Spice', eta:25 },
  { id: 23, name: 'Rogan Josh', price: 170, description: 'Slow-cooked lamb curry with bold Kashmiri spices.', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=900&auto=format&fit=crop', category: 'Curries', rating:4.7, restaurant:'Kashmir House', eta:28 },
  { id: 24, name: 'Palak Paneer', price: 130, description: 'Creamy spinach curry with soft paneer cubes.', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=900&auto=format&fit=crop', category: 'Curries', rating:4.6, restaurant:'Paneer Paradise', eta:20 },
  { id: 25, name: 'Dal Makhani', price: 120, description: 'Slow-simmered black lentils in rich buttery gravy.', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=900&auto=format&fit=crop', category: 'Curries', rating:4.7, restaurant:'Desi Delight', eta:18 },
  { id: 26, name: 'Aloo Paratha', price: 70, description: 'Stuffed whole wheat flatbread filled with spiced potatoes.', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=900&auto=format&fit=crop', category: 'Breakfast', rating:4.4, restaurant:'North Indian Kitchen', eta:15 },
  { id: 27, name: 'Masala Dosa', price: 95, description: 'Crispy dosa filled with spiced potato masala.', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=900&auto=format&fit=crop', category: 'Breakfast', rating:4.7, restaurant:'Dosa & Co', eta:16 },
  { id: 28, name: 'Gulab Jamun', price: 60, description: 'Soft milk dumplings soaked in fragrant sugar syrup.', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=900&auto=format&fit=crop', category: 'Desserts', rating:4.8, restaurant:'Sweet Corner', eta:10 },
  { id: 29, name: 'Ras Malai', price: 70, description: 'Chilled cheese dumplings in sweetened milk.', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=900&auto=format&fit=crop', category: 'Desserts', rating:4.7, restaurant:'Sweet Corner', eta:10 },
  { id: 30, name: 'Ice Cream', price: 65, description: 'Classic vanilla scoop served chilled.', image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?q=80&w=900&auto=format&fit=crop', category: 'Desserts', rating:4.5, restaurant:'Frozen Treats', eta:8 },
  { id: 31, name: 'Chocolates', price: 80, description: 'Assorted premium chocolates for a sweet craving.', image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?q=80&w=900&auto=format&fit=crop', category: 'Desserts', rating:4.6, restaurant:'Choco House', eta:7 },
  { id: 32, name: 'Jalebi', price: 55, description: 'Crispy spirals dipped in sugar syrup.', image: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c2b7?q=80&w=900&auto=format&fit=crop', category: 'Desserts', rating:4.6, restaurant:'Sweet Corner', eta:9 },
  { id: 33, name: 'Dal Dhokli', price: 110, description: 'A wholesome wheat flour dumpling curry with lentils.', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=900&auto=format&fit=crop', category: 'Main', rating:4.3, restaurant:'Home Style Kitchen', eta:20 },
  { id: 34, name: 'Dhokla', price: 75, description: 'Steamed gram flour cake with chutney and sev.', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=900&auto=format&fit=crop', category: 'Snacks', rating:4.5, restaurant:'Gujarat Special', eta:12 },
  { id: 35, name: 'Rasgulla', price: 60, description: 'Soft spongy syrupy dumplings from fresh chenna.', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=900&auto=format&fit=crop', category: 'Desserts', rating:4.7, restaurant:'Sweet Corner', eta:10 },
  { id: 36, name: 'Rabdi', price: 65, description: 'Slow-cooked sweetened milk topped with nuts and saffron.', image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?q=80&w=900&auto=format&fit=crop', category: 'Desserts', rating:4.6, restaurant:'Milk & Sweets', eta:10 },

  // keep original items to preserve ids
  { id: 3, name: 'Masala Fries', price: 70, description: 'Hot and crunchy fries with spice mix.', image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?q=80&w=900&auto=format&fit=crop', category: 'Fries', rating:4.2, restaurant:'Fry House', eta:15 },
  { id: 4, name: 'Cold Coffee', price: 60, description: 'Chilled coffee with rich flavor.', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=900&auto=format&fit=crop', category: 'Beverages', rating:4.5, restaurant:'Coffee Corner', eta:8 },
  { id: 5, name: 'Pizza Slice', price: 110, description: 'Cheesy slice with tomato and herbs.', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=900&auto=format&fit=crop', category: 'Burgers', rating:4.7, restaurant:'Pizza Hub', eta:25 },
  { id: 6, name: 'Fruit Juice', price: 55, description: 'Fresh seasonal juice.', image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?q=80&w=900&auto=format&fit=crop', category: 'Beverages', rating:4.3, restaurant:'Fresh Sips', eta:10 }
];

const storageKey = 'canteen-orders';
const cartStorageKey = 'canteen-cart';
let cart = JSON.parse(localStorage.getItem(cartStorageKey)) || [];
let orders = JSON.parse(localStorage.getItem(storageKey)) || [];

const menuContainer = document.getElementById('menu-items');
const cartContainer = document.getElementById('cart-items');
const orderForm = document.getElementById('order-form');
const ordersList = document.getElementById('orders-list');
const historyList = document.getElementById('history-orders');

function renderMenu() {
  menuContainer.innerHTML = '';
  const query = document.getElementById('search')?.value?.toLowerCase() || '';
  menuItems.filter(it => it.name.toLowerCase().includes(query) || it.description.toLowerCase().includes(query) || it.category.toLowerCase().includes(query)).forEach(item => {
    const card = document.createElement('article');
    card.className = 'menu-card';
    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="menu-image" data-id="${item.id}" onclick="showModal(${item.id})" />
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
        <h3>${item.name}</h3>
        <div class="rating">${item.rating} ★</div>
      </div>
      <div class="restaurant-info">${item.restaurant} • ${item.eta} mins</div>
      <p class="short-desc">${item.description.substring(0, 80)}</p>
      <div class="price-row">
        <strong>₹${item.price}</strong>
        <button class="small-btn" data-id="${item.id}">Add</button>
      </div>
    `;
    menuContainer.appendChild(card);
  });
}

// Modal handling
function showModal(id) {
  const item = menuItems.find(m => m.id === Number(id));
  if (!item) return;
  document.getElementById('modal-image').src = item.image;
  document.getElementById('modal-name').textContent = item.name;
  document.getElementById('modal-desc').textContent = item.description;
  document.getElementById('modal-price').textContent = `₹${item.price} • ${item.rating} ★ • ${item.restaurant}`;
  const modal = document.getElementById('item-modal');
  modal.classList.add('show');

  const addBtn = document.getElementById('modal-add');
  addBtn.onclick = () => { addToCart(item.id); hideModal(); };
}

function persistCart(){
  try{ localStorage.setItem(cartStorageKey, JSON.stringify(cart)); }catch(e){ console.warn('persist cart failed', e); }
}

// Search and filter
document.getElementById('search')?.addEventListener('input', () => renderMenu());
function filterBy(cat) {
  if (cat === 'All') {
    document.getElementById('search').value = '';
  } else {
    document.getElementById('search').value = cat;
  }
  renderMenu();
}

// Cart drawer
function toggleCart() {
  const drawer = document.getElementById('cart-drawer');
  drawer.classList.toggle('open');
}

function renderDrawer() {
  const container = document.getElementById('drawer-items');
  container.innerHTML = '';
  if (!orders) orders = JSON.parse(localStorage.getItem(storageKey)) || [];
  const subtotal = cart.reduce((s,it) => s + it.price*it.quantity,0);
  document.getElementById('drawer-total').textContent = `₹${subtotal}`;
  document.getElementById('cart-count').textContent = cart.reduce((s,it)=>s+it.quantity,0);
  cart.forEach(it => {
    const el = document.createElement('div'); el.className='drawer-item'; el.innerHTML = `<div>${it.name} x ${it.quantity}</div><div>₹${it.price*it.quantity}</div>`; container.appendChild(el);
  });
}

function checkout() {
  // open the dedicated cart page for review and checkout
  window.location.href = 'cart.html';
}

// update cart hooks
const originalAddToCart = addToCart;
addToCart = function(id){ originalAddToCart(id); renderDrawer(); };
const originalChangeQuantity = changeQuantity;
changeQuantity = function(id,delta){ originalChangeQuantity(id,delta); renderDrawer(); };

function hideModal(event) {
  if (event) { event.stopPropagation && event.stopPropagation(); }
  const modal = document.getElementById('item-modal');
  modal.classList.remove('show');
}

function addToCart(id) {
  const item = menuItems.find(entry => entry.id === Number(id));
  if (!item) return;

  const existing = cart.find(entry => entry.id === item.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...item, quantity: 1 });
  }

  renderCart();
  persistCart();
}

function removeFromCart(id) {
  cart = cart.filter(entry => entry.id !== Number(id));
  renderCart();
  persistCart();
}

function changeQuantity(id, delta) {
  const entry = cart.find(item => item.id === Number(id));
  if (!entry) return;

  entry.quantity += delta;
  if (entry.quantity <= 0) {
    removeFromCart(id);
    return;
  }

  renderCart();
  persistCart();
}

function renderCart() {
  if (!cart.length) {
    cartContainer.innerHTML = '<div class="empty-state">Your cart is empty. Add items from the menu.</div>';
    updateSummary();
    return;
  }

  cartContainer.innerHTML = '';

  cart.forEach(entry => {
    const row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML = `
      <div>
        <strong>${entry.name}</strong>
        <div class="empty-state">₹${entry.price} × ${entry.quantity}</div>
      </div>
      <div style="display:flex; gap:8px; align-items:center;">
        <button class="small-btn" onclick="changeQuantity(${entry.id}, -1)">-</button>
        <span>${entry.quantity}</span>
        <button class="small-btn" onclick="changeQuantity(${entry.id}, 1)">+</button>
      </div>
    `;
    cartContainer.appendChild(row);
  });

  updateSummary();
}

function updateSummary() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const serviceCharge = Math.round(subtotal * 0.05);
  const total = subtotal + serviceCharge;

  document.getElementById('subtotal').textContent = `₹${subtotal}`;
  document.getElementById('service-charge').textContent = `₹${serviceCharge}`;
  document.getElementById('total').textContent = `₹${total}`;
}

function renderOrders() {
  if (!ordersList) return;

  if (!orders.length) {
    ordersList.innerHTML = '<div class="empty-state">No orders yet. Place the first order.</div>';
    updateStats();
    return;
  }

  ordersList.innerHTML = '';
  const sortedOrders = [...orders].sort((a, b) => b.id - a.id);

  sortedOrders.forEach(order => {
    const card = document.createElement('div');
    card.className = 'order-card';
    card.innerHTML = `
      <div class="top-row">
        <strong>#${order.id}</strong>
        <span class="badge ${order.status === 'Served' ? 'done' : ''}">${order.status}</span>
      </div>
      <p><strong>${order.customerName}</strong> • Table ${order.tableNo}</p>
      <p>${order.items.map(item => `${item.name} × ${item.quantity}`).join(', ')}</p>
      <div class="top-row">
        <span>₹${order.total}</span>
        <button class="small-btn" onclick="toggleOrderStatus(${order.id})">${order.status === 'Served' ? 'Reopen' : 'Serve'}</button>
      </div>
    `;
    ordersList.appendChild(card);
  });

  updateStats();
}

function renderHistoryPage() {
  if (!historyList) return;

  const historyOrders = [...orders].sort((a, b) => b.id - a.id);
  historyList.innerHTML = '';

  if (!historyOrders.length) {
    historyList.innerHTML = '<div class="empty-state">No history yet. Your placed orders will appear here.</div>';
    return;
  }

  historyOrders.forEach(order => {
    const card = document.createElement('div');
    card.className = 'order-card history-card';
    card.innerHTML = `
      <div class="top-row">
        <strong>#${order.id}</strong>
        <span class="badge ${order.status === 'Served' ? 'done' : ''}">${order.status}</span>
      </div>
      <p><strong>${order.customerName}</strong> • Table ${order.tableNo} • ${order.paymentType}</p>
      <p>${order.items.map(item => `${item.name} × ${item.quantity}`).join(', ')}</p>
      <div class="top-row">
        <span>₹${order.total}</span>
        <span class="muted-text">${new Date(order.id).toLocaleString()}</span>
      </div>
    `;
    historyList.appendChild(card);
  });

  if (document.getElementById('history-count')) {
    document.getElementById('history-count').textContent = historyOrders.length;
  }
  if (document.getElementById('history-revenue')) {
    document.getElementById('history-revenue').textContent = `₹${historyOrders.reduce((sum, order) => sum + order.total, 0)}`;
  }
  if (document.getElementById('history-pending')) {
    document.getElementById('history-pending').textContent = historyOrders.filter(order => order.status !== 'Served').length;
  }
}

function updateStats() {
  const ordersToday = orders.length;
  const revenue = orders.reduce((sum, order) => sum + order.total, 0);
  const pending = orders.filter(order => order.status !== 'Served').length;

  document.getElementById('orders-count').textContent = ordersToday;
  document.getElementById('revenue-count').textContent = `₹${revenue}`;
  document.getElementById('pending-count').textContent = pending;
}

function toggleOrderStatus(id) {
  const order = orders.find(entry => entry.id === Number(id));
  if (!order) return;
  order.status = order.status === 'Served' ? 'Preparing' : 'Served';
  localStorage.setItem(storageKey, JSON.stringify(orders));
  renderOrders();
}

function placeOrder(event) {
  event.preventDefault();
  if (!cart.length) {
    alert('Please add at least one item to the cart.');
    return;
  }

  const name = document.getElementById('customer-name').value.trim();
  const tableNo = document.getElementById('table-no').value.trim();
  const paymentType = document.getElementById('payment-type').value;

  if (!name || !tableNo) {
    alert('Please fill in your details before placing the order.');
    return;
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const serviceCharge = Math.round(subtotal * 0.05);
  const total = subtotal + serviceCharge;

  const newOrder = {
    id: Date.now(),
    customerName: name,
    tableNo,
    paymentType,
    items: cart.map(item => ({ name: item.name, quantity: item.quantity })),
    total,
    status: 'Preparing'
  };

  orders.push(newOrder);
  localStorage.setItem(storageKey, JSON.stringify(orders));
  cart = [];
  persistCart();
  orderForm.reset();
  renderCart();
  renderOrders();
  window.location.href = `history.html?orderId=${newOrder.id}`;
}

if (menuContainer) {
  menuContainer.addEventListener('click', event => {
    if (event.target.matches('[data-id]')) {
      addToCart(event.target.getAttribute('data-id'));
    }
  });
}

if (orderForm) { orderForm.addEventListener('submit', placeOrder); }

if (menuContainer) renderMenu();
if (cartContainer) renderCart();
if (ordersList) renderOrders();
if (historyList) renderHistoryPage();
if (document.getElementById('cart-drawer')) renderDrawer();
