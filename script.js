// ================= RESTAURANT CONFIG =================
const RESTAURANT_PHONE = "919801599721"; // Client ke number se replace karein

// ================= MENU DATA =================
const menuItems = [
  {
    id: 1,
    name: "Paneer Tikka Angara",
    category: "starters",
    isVeg: true,
    price: 340,
    desc: "Smoky tandoori cottage cheese marinated in spiced hung curd.",
    img: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 2,
    name: "Murgh Malai Kebab",
    category: "starters",
    isVeg: false,
    price: 380,
    desc: "Creamy, melt-in-the-mouth chicken kebabs infused with cardamom.",
    img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 3,
    name: "Crispy Dahi Ke Sholay",
    category: "starters",
    isVeg: true,
    price: 290,
    desc: "Golden bread pockets stuffed with spiced hung yogurt and herbs.",
    img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 4,
    name: "Butter Chicken Royale",
    category: "mains",
    isVeg: false,
    price: 420,
    desc: "Tandoori chicken simmered in rich tomato, butter, and cashew gravy.",
    img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 5,
    name: "Dal Makhani 24-Hour",
    category: "mains",
    isVeg: true,
    price: 320,
    desc: "Black lentils slow-cooked overnight over charcoal with white butter.",
    img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 6,
    name: "Paneer Lababdar",
    category: "mains",
    isVeg: true,
    price: 360,
    desc: "Soft paneer cubes in a tangy, creamy onion-tomato masala.",
    img: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 7,
    name: "Royal Saffron Dum Biryani",
    category: "breads",
    isVeg: false,
    price: 390,
    desc: "Fragrant basmati rice layered with spiced chicken and saffron.",
    img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 8,
    name: "Garlic Butter Naan Basket",
    category: "breads",
    isVeg: true,
    price: 160,
    desc: "Assortment of Garlic Naan, Lachha Paratha, and Tandoori Roti.",
    img: "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 9,
    name: "Saffron Pistachio Rasmalai",
    category: "desserts",
    isVeg: true,
    price: 180,
    desc: "Chilled cottage cheese dumplings soaked in cardamom saffron milk.",
    img: "https://images.unsplash.com/photo-1589119908995-c6837fa14848?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 10,
    name: "Smoked Masala Chaas",
    category: "desserts",
    isVeg: true,
    price: 120,
    desc: "Refreshing churned buttermilk tempered with roasted cumin and mint.",
    img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=400&q=80"
  }
];

// ================= STATE =================
let cart = JSON.parse(localStorage.getItem("urbanTandoorCart")) || [];
let currentCategory = "all";
let vegOnly = false;

// ================= DOM ELEMENTS =================
const menuGrid = document.getElementById("menu-grid");
const categoryBtns = document.querySelectorAll(".filter-btn");
const vegToggle = document.getElementById("veg-only-toggle");
const cartCount = document.getElementById("cart-count");
const cartItemsContainer = document.getElementById("cart-items");
const cartSubtotalEl = document.getElementById("cart-subtotal");
const cartTaxEl = document.getElementById("cart-tax");
const cartTotalEl = document.getElementById("cart-total");
const cartDrawer = document.getElementById("cart-drawer");
const cartOverlay = document.getElementById("cart-overlay");

// ================= RENDER MENU =================
function renderMenu() {
  const filtered = menuItems.filter(item => {
    const matchCategory = currentCategory === "all" || item.category === currentCategory;
    const matchVeg = !vegOnly || item.isVeg;
    return matchCategory && matchVeg;
  });

  if (filtered.length === 0) {
    menuGrid.innerHTML = `<p style="color: var(--text-muted);">No dishes match this filter.</p>`;
    return;
  }

  menuGrid.innerHTML = filtered.map(item => `
    <article class="menu-card">
      <img src="${item.img}" alt="${item.name}" loading="lazy" />
      <div class="menu-card-body">
        <div>
          <h3>
            <span class="diet-indicator ${item.isVeg ? '' : 'non-veg'}"></span>
            ${item.name}
          </h3>
          <p>${item.desc}</p>
        </div>
        <div class="menu-card-footer">
          <span class="price">₹${item.price}</span>
          <button class="add-btn" onclick="addToCart(${item.id})">+ Add to Cart</button>
        </div>
      </div>
    </article>
  `).join("");
}

// ================= FILTER EVENTS =================
categoryBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    categoryBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentCategory = btn.dataset.category;
    renderMenu();
  });
});

vegToggle.addEventListener("change", (e) => {
  vegOnly = e.target.checked;
  renderMenu();
});

// ================= CART LOGIC =================
function saveCart() {
  localStorage.setItem("urbanTandoorCart", JSON.stringify(cart));
  updateCartUI();
}

window.addToCart = function(id) {
  const item = menuItems.find(dish => dish.id === id);
  const existing = cart.find(c => c.id === id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  saveCart();
  openCart();
};

window.changeQty = function(id, delta) {
  const index = cart.findIndex(c => c.id === id);
  if (index === -1) return;

  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  saveCart();
};

function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCount.textContent = totalItems;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p class="empty-cart-msg">Your cart is empty. Add delicious dishes from the menu!</p>`;
    cartSubtotalEl.textContent = "₹0";
    cartTaxEl.textContent = "₹0";
    cartTotalEl.textContent = "₹0";
    return;
  }

  cartItemsContainer.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <span>₹${item.price} × ${item.qty} = ₹${item.price * item.qty}</span>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
        <span>${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
      </div>
    </div>
  `).join("");

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;

  cartSubtotalEl.textContent = `₹${subtotal}`;
  cartTaxEl.textContent = `₹${tax}`;
  cartTotalEl.textContent = `₹${total}`;
}

// ================= CART DRAWER TOGGLE =================
function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
}

document.getElementById("open-cart-btn").addEventListener("click", openCart);
document.getElementById("close-cart-btn").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

// ================= WHATSAPP CHECKOUT =================
document.getElementById("whatsapp-order-btn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Please add at least one item to your cart first!");
    return;
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;

  const orderLines = cart
    .map((item, idx) => `${idx + 1}. ${item.name} x${item.qty} - ₹${item.price * item.qty}`)
    .join("\n");

  const message = `Hello *The Urban Tandoor*! I would like to place a direct order:\n\n${orderLines}\n\n*Subtotal:* ₹${subtotal}\n*GST (5%):* ₹${tax}\n*Grand Total:* ₹${total}\n\nPlease confirm my order!`;

  window.open(`https://wa.me/${RESTAURANT_PHONE}?text=${encodeURIComponent(message)}`, "_blank");
});

// ================= TABLE BOOKING FORM =================
const bookingDateInput = document.getElementById("booking-date");
bookingDateInput.min = new Date().toISOString().split("T")[0];

document.getElementById("booking-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("guest-name").value.trim();
  const guests = document.getElementById("guest-count").value;
  const date = bookingDateInput.value;
  const time = document.getElementById("booking-time").value;

  const confirmationBox = document.getElementById("booking-confirmation");
  confirmationBox.hidden = false;
  confirmationBox.innerHTML = `<strong>Table Reserved!</strong> Thank you, ${name}. Your table for <strong>${guests}</strong> on <strong>${date} at ${time}</strong> is confirmed. Redirecting to WhatsApp...`;

  const bookingMessage =
    `Hello *The Urban Tandoor*! I would like to reserve a table:\n\n` +
    `*Name:* ${name}\n` +
    `*Guests:* ${guests}\n` +
    `*Date:* ${date}\n` +
    `*Time:* ${time}\n\n` +
    `Please confirm my reservation!`;

  window.open(`https://wa.me/${RESTAURANT_PHONE}?text=${encodeURIComponent(bookingMessage)}`, "_blank");
  e.target.reset();
});

// ================= MOBILE MENU =================
document.getElementById("mobile-menu-btn").addEventListener("click", () => {
  document.getElementById("nav-links").classList.toggle("show");
});

// ================= INIT =================
renderMenu();
updateCartUI();