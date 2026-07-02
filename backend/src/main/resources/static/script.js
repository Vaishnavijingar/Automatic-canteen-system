let cart = [];
let menuItems = [];
let orders = [];

const menuContainer = document.getElementById('menu-items');
const cartContainer = document.getElementById('cart-items');
const orderForm = document.getElementById('order-form');
const ordersList = document.getElementById('orders-list');

async function loadMenu() {
  const response = await fetch('/api/menu');
  menuItems = await response.json();
  renderMenu();
}

async function loadOrders() {
  const response = await fetch('/api/orders');
  orders = await response.json();
  renderOrders();
}

function renderMenu() {
  if (!menuContainer) return;
  menuContainer.innerHTML = '';

  menuItems.forEach(item => {
    const card = document.createElement('article');
    card.className = 'menu-card';
    card.innerHTML = `
      <div class="emoji">${item.emoji}</div>
      <h3>${item.name}</h3>
      <p>${item.description}</p>
      <div class="price-row">
        <strong>₹${item.price}</strong>
        <button class="small-btn" data-id="${item.id}">Add</button>
      </div>
    `;
    menuContainer.appendChild(card);
  });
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
}

function changeQuantity(id, delta) {
  const entry = cart.find(item => item.id === Number(id));
  if (!entry) return;

  entry.quantity += delta;
  if (entry.quantity <= 0) {
    cart = cart.filter(item => item.id !== Number(id));
  }

  renderCart();
}

function renderCart() {
  if (!cartContainer) return;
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
    const itemsText = order.items?.map(item => `${item.menuItem?.name || item.name} × ${item.quantity}`).join(', ') || 'No items';
    card.innerHTML = `
      <div class="top-row">
        <strong>#${order.id}</strong>
        <span class="badge ${order.status === 'SERVED' ? 'done' : ''}">${order.status}</span>
      </div>
      <p><strong>${order.customerName}</strong> • Table ${order.tableNo}</p>
      <p>${itemsText}</p>
      <div class="top-row">
        <span>₹${order.total}</span>
        <button class="small-btn" onclick="toggleOrderStatus(${order.id})">${order.status === 'SERVED' ? 'Reopen' : 'Serve'}</button>
      </div>
    `;
    ordersList.appendChild(card);
  });

  updateStats();
}

function updateStats() {
  const ordersToday = orders.length;
  const revenue = orders.reduce((sum, order) => sum + order.total, 0);
  const pending = orders.filter(order => order.status !== 'SERVED').length;

  document.getElementById('orders-count').textContent = ordersToday;
  document.getElementById('revenue-count').textContent = `₹${revenue}`;
  document.getElementById('pending-count').textContent = pending;
}

async function toggleOrderStatus(id) {
  const response = await fetch(`/api/orders/${id}/status`, { method: 'PUT' });
  if (response.ok) {
    await loadOrders();
  }
}

async function placeOrder(event) {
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

  const payload = {
    customerName: name,
    tableNo,
    paymentType,
    items: cart.map(item => ({ menuItemId: item.id, quantity: item.quantity }))
  };

  const response = await fetch('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    alert(data.message || 'Order placement failed.');
    return;
  }

  cart = [];
  orderForm.reset();
  renderCart();
  await loadOrders();
  alert('Order placed successfully!');
}

menuContainer?.addEventListener('click', event => {
  if (event.target.matches('[data-id]')) {
    addToCart(event.target.getAttribute('data-id'));
  }
});

orderForm?.addEventListener('submit', placeOrder);

loadMenu();
loadOrders();
renderCart();
