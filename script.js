const menuItems = [
  ["Paneer Tikka Masala", "North Indian", 360, "Chargrilled cottage cheese in a rich spiced tomato-cashew gravy.", "1631452180519-c014fe946bc7"],
  ["Signature Dal Makhani", "North Indian", 320, "Slow-cooked lentils with butter, cream, and spices.", "1546833999-b9f581a1996d"],
  ["Crispy Chilli Paneer", "Chinese", 310, "Cottage cheese wok-tossed with peppers and garlic soy glaze.", "1567188040759-fb8a883dc6d8"],
  ["Veg Hakka Noodles", "Chinese", 270, "Wok-fried noodles with crunchy vegetables.", "1585032226651-759b368d7246"],
  ["Thai Green Curry & Rice", "Asian", 420, "Coconut curry with lemongrass, basil, and jasmine rice.", "1455619452474-d2be8b1e70cd"],
  ["Steamed Crystal Dim Sum", "Asian", 340, "Handmade dumplings with sesame-chilli sauce.", "1496116218417-1a781b1c416c"],
  ["Herb Grilled Chicken Steak", "Continental", 480, "Rosemary chicken with mashed potatoes and vegetables.", "1532550907401-a500c9a57435"],
  ["Classic Baked Lasagna", "Continental", 410, "Pasta baked with béchamel, herbs, and mozzarella.", "1574894709920-11b28e7367e3"],
  ["Margherita Wood-Fired Pizza", "Italian", 430, "Thin-crust pizza with tomato, basil, and cheese.", "1604068549290-dea0e4a305ca"],
  ["Creamy Mushroom Alfredo", "Italian", 380, "Penne in parmesan garlic cream with mushrooms.", "1645112411341-6c4fd023714a"],
  ["Lebanese Mezze Platter", "Middle Eastern", 390, "Falafel, hummus, baba ganoush, pita, and pickles.", "1541518763669-27fef04b14ea"],
  ["Spiced Shawarma Bowl", "Middle Eastern", 420, "Marinated meat with saffron rice and garlic toum.", "1529006557810-274b9b2fc783"]
].map((d, i) => ({ id: i + 1, name: d[0], cuisine: d[1], price: d[2], description: d[3], image: `https://images.unsplash.com/photo-${d[4]}?auto=format&fit=crop&w=600&q=80` }));

let cart = [], signup = false;
const $ = id => document.getElementById(id);

function displayMenu(category) {
  $("menuGrid").innerHTML = menuItems.filter(d => category === "All" || d.cuisine === category).map(d => `
    <article class="dish-card">
      <img src="${d.image}" alt="${d.name}">
      <div class="dish-body"><span class="dish-cuisine">${d.cuisine}</span><h3>${d.name}</h3>
      <p>${d.description}</p><div class="dish-footer"><b>₹${d.price}</b>
      <button class="gold" onclick="addToCart(${d.id})">Add to Cart</button></div></div>
    </article>`).join("");
}

function filterMenu(category, button) {
  document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
  button.classList.add("active");
  displayMenu(category);
}

function addToCart(id) {
  const dish = menuItems.find(d => d.id === id), item = cart.find(i => i.id === id);
  item ? item.qty++ : cart.push({ id, name: dish.name, price: dish.price, qty: 1 });
  updateCart(); toast("Added to your cart!");
}

function changeQuantity(id, change) {
  const item = cart.find(i => i.id === id); if (!item) return;
  item.qty += change; if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  updateCart();
}

function updateCart() {
  const count = cart.reduce((n, i) => n + i.qty, 0);
  const subtotal = cart.reduce((n, i) => n + i.price * i.qty, 0);
  $("cartCount").textContent = count;
  $("subtotalAmount").textContent = subtotal;
  $("taxAmount").textContent = Math.round(subtotal * .05);
  $("totalAmount").textContent = subtotal + Math.round(subtotal * .05);
  $("cartItems").innerHTML = cart.length ? cart.map(i => `
    <div class="cart-item"><div><b>${i.name}</b><br><small>₹${i.price} × ${i.qty}</small></div>
    <div class="qty"><button onclick="changeQuantity(${i.id},-1)">−</button><b>${i.qty}</b>
    <button onclick="changeQuantity(${i.id},1)">+</button></div></div>`).join("") : "<p>Your cart is empty.</p>";
}

function placeOrder() {
  if (!cart.length) return alert("Please add at least one dish.");
  alert("Thank you! Your order was sent to Dine House Kitchen.");
  cart = []; updateCart(); closeModal("cartModal");
}

function bookTable(event) {
  event.preventDefault();
  $("bookingResult").className = "alert";
  $("bookingResult").innerHTML = `<b>Table Reserved!</b> Thank you, <b>${$("guestName").value}</b>. We look forward to hosting ${$("guestCount").value} on ${$("bookingDate").value} at ${$("bookingTime").value}.`;
  event.target.reset();
}

function toggleAuth(event) {
  event.preventDefault(); signup = !signup;
  $("authTitle").textContent = signup ? "Create Account" : "Welcome Back";
  $("authSubmitBtn").textContent = signup ? "Sign Up" : "Login";
  $("nameField").className = signup ? "" : "hidden";
  $("authSwitchText").textContent = signup ? "Already have an account?" : "New to Dine House?";
  $("authSwitchLink").textContent = signup ? "Login here" : "Create an account";
}

function handleAuth(event) {
  event.preventDefault();
  const name = signup && $("authName").value.trim() ? $("authName").value.trim().split(" ")[0] : $("authEmail").value.split("@")[0];
  $("loginNavBtn").textContent = `Hi, ${name}`; closeModal("loginModal"); toast(`Signed in as ${name}`);
}

function openModal(id) { $(id).classList.add("open") }
function closeModal(id) { $(id).classList.remove("open") }
function openLightbox(url, caption) { $("lightboxImg").src = url; $("lightboxCaption").textContent = caption; openModal("lightboxModal") }
function toggleMenu() { $("navLinks").classList.toggle("active") }
function toast(message) {
  $("toast").textContent = message; $("toast").classList.add("show");
  setTimeout(() => $("toast").classList.remove("show"), 2200);
}

displayMenu("All"); updateCart();
