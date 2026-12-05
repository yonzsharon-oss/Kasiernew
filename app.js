const rupiah = (n) => "Rp" + n.toLocaleString("id-ID");

let products = [
  { id: 1, name: "Kopi", price: 15000 },
  { id: 2, name: "Teh Manis", price: 8000 },
  { id: 3, name: "Roti", price: 12000 },
  { id: 4, name: "Nasi Goreng", price: 25000 },
  { id: 5, name: "Mie Goreng", price: 20000 },
  { id: 6, name: "Air Mineral", price: 5000 },
];

let cart = {}; // id -> qty
let nextId = products.length + 1;

const productList = document.getElementById("product-list");
const cartList = document.getElementById("cart-list");
const cartEmpty = document.getElementById("cart-empty");
const totalEl = document.getElementById("total");
const paidEl = document.getElementById("paid");
const changeEl = document.getElementById("change");
const messageEl = document.getElementById("message");

function total() {
  return Object.entries(cart).reduce((sum, [id, qty]) => {
    const p = products.find((x) => x.id === Number(id));
    return p ? sum + p.price * qty : sum;
  }, 0);
}

function renderProducts() {
  productList.innerHTML = "";
  products.forEach((p) => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `<strong></strong><p></p>`;
    div.querySelector("strong").textContent = p.name;
    div.querySelector("p").textContent = rupiah(p.price);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "+ Keranjang";
    btn.addEventListener("click", () => {
      cart[p.id] = (cart[p.id] || 0) + 1;
      renderCart();
    });
    div.appendChild(btn);
    productList.appendChild(div);
  });
}

function renderCart() {
  cartList.innerHTML = "";
  const ids = Object.keys(cart);
  cartEmpty.style.display = ids.length ? "none" : "block";
  ids.forEach((id) => {
    const p = products.find((x) => x.id === Number(id));
    if (!p) return;
    const li = document.createElement("li");
    const name = document.createElement("span");
    name.textContent = `${p.name} — ${rupiah(p.price * cart[id])}`;
    const qty = document.createElement("span");
    qty.className = "qty";
    const minus = document.createElement("button");
    minus.type = "button";
    minus.textContent = "-";
    minus.addEventListener("click", () => {
      cart[id]--;
      if (cart[id] <= 0) delete cart[id];
      renderCart();
    });
    const count = document.createElement("span");
    count.textContent = ` ${cart[id]} `;
    const plus = document.createElement("button");
    plus.type = "button";
    plus.textContent = "+";
    plus.addEventListener("click", () => {
      cart[id]++;
      renderCart();
    });
    qty.append(minus, count, plus);
    li.append(name, qty);
    cartList.appendChild(li);
  });
  totalEl.textContent = rupiah(total());
  renderChange();
}

function renderChange() {
  const paid = Number(paidEl.value) || 0;
  const change = paid - total();
  changeEl.textContent = rupiah(change > 0 ? change : 0);
}

paidEl.addEventListener("input", renderChange);

document.getElementById("clear-btn").addEventListener("click", () => {
  cart = {};
  paidEl.value = "";
  messageEl.textContent = "";
  renderCart();
});

document.getElementById("pay-btn").addEventListener("click", () => {
  const t = total();
  const paid = Number(paidEl.value) || 0;
  if (t === 0) {
    messageEl.textContent = "Keranjang masih kosong.";
    return;
  }
  if (paid < t) {
    messageEl.textContent = "Uang dibayar kurang dari total.";
    return;
  }
  messageEl.textContent = `Pembayaran berhasil. Kembalian: ${rupiah(paid - t)}`;
  cart = {};
  paidEl.value = "";
  renderCart();
  // Pesan sukses tetap ditampilkan setelah render ulang
  messageEl.textContent = `Pembayaran berhasil. Kembalian: ${rupiah(paid - t)}`;
});

document.getElementById("add-product-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("new-name").value.trim();
  const price = Number(document.getElementById("new-price").value);
  if (!name || price < 0) return;
  products.push({ id: nextId++, name, price });
  e.target.reset();
  renderProducts();
});

renderProducts();
renderCart();
