let foods = JSON.parse(localStorage.getItem("foods")) || [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const menu = document.getElementById("menu");
const cartModal = document.getElementById("cartModal");

function save() {
  localStorage.setItem("foods", JSON.stringify(foods));
  localStorage.setItem("cart", JSON.stringify(cart));
}

function renderMenu() {
  menu.innerHTML = "";
  foods.forEach((f, i) => {
    menu.innerHTML += `
      <div class="card1">
        <img src="${f.img}">
        <div class="info1">
          <h3>${f.name}</h3>
          <p>$${f.price}</p>
          <button onclick="addToCart(${i})">Add</button>
        </div>
      </div>
    `;
  });
}

function addFood() {
  const name = document.getElementById("nameInput").value;
  const price = document.getElementById("priceInput").value;
  const file = document.getElementById("imageInput").files[0];

  if (!name || !price || !file) return alert("To‘ldir!");

  const reader = new FileReader();
  reader.onload = function(e) {
    foods.push({
      name,
      price,
      img: e.target.result
    });
    save();
    renderMenu();
  };
  reader.readAsDataURL(file);
}

function addToCart(i) {
  cart.push(foods[i]);
  updateCart();
}

function updateCart() {
  document.getElementById("cartCount").innerText = cart.length;

  let items = document.getElementById("cartItems");
  let total = 0;

  items.innerHTML = "";
  cart.forEach((c, i) => {
    total += Number(c.price);
    items.innerHTML += `
      <div>
        ${c.name} - $${c.price}
        <button onclick="removeItem(${i})">❌</button>
      </div>
    `;
  });

  document.getElementById("total").innerText = total;
  save();
}

function removeItem(i) {
  cart.splice(i,1);
  updateCart();
}

document.getElementById("cartBtn").onclick = () => {
  cartModal.style.display = "block";
  updateCart();
};

function closeCart() {
  cartModal.style.display = "none";
}

renderMenu();
updateCart();