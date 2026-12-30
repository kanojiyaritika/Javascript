const starterProducts = [
  { id: "1", title: "Mobile", price: 12345, quantity: 10, category: "Electronics" },
  { id: "2", title: "Headphones", price: 1345, quantity: 15, category: "Electronics" },
  { id: "3", title: "Classic T-Shirt", price: 945, quantity: 20, category: "Clothing" },
  { id: "4", title: "Everyday Backpack", price: 799, quantity: 8, category: "Other" }
];

// Keep products and cart in LocalStorage so they remain available across pages and refreshes.
const PRODUCTS_KEY = "simple_ecommerce_products";
const CART_KEY = "simple_ecommerce_cart";

function readStoredData(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    console.warn(`Could not read ${key} from LocalStorage:`, error);
    return fallback;
  }
}

let products = readStoredData(PRODUCTS_KEY, starterProducts.map(product => ({ ...product })));
let cart = readStoredData(CART_KEY, []);

function saveData() {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}
let editID = null;

const money = amount => `₹${Number(amount).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}

function updateCartBadge() {
  const badge = document.getElementById("cartLength");
  if (badge) badge.textContent = cart.reduce((sum, item) => sum + item.prod_quantity, 0);
}

function renderProducts() {
  const container = document.getElementById("renderProducts");
  if (!container) return;

  container.innerHTML = products.map((product, index) => `
    <div class="col-sm-6 col-xl-4">
      <article class="product-card h-100">
        <div class="product-visual visual-${index % 4}"><i class="${product.category === "Electronics" ? "bi bi-headphones" : product.category === "Clothing" ? "bi bi-handbag" : product.category === "Books" ? "bi bi-book" : product.category === "Furniture" ? "bi bi-lamp" : product.category === "Grocery" ? "bi bi-basket2" : "bi bi-box-seam"}"></i></div>
        <div class="p-3">
          <div class="d-flex justify-content-between align-items-start gap-2"><span class="category-pill">${escapeHTML(product.category)}</span><span class="stock-label">${product.quantity > 0 ? `${product.quantity} in stock` : "Out of stock"}</span></div>
          <h5 class="mt-3 mb-1">${escapeHTML(product.title)}</h5>
          <div class="product-price">${money(product.price)}</div>
          <div class="d-flex flex-wrap gap-2 mt-3">
            <button class="btn btn-sm btn-primary flex-grow-1" onclick="addToCart('${product.id}')" ${product.quantity <= 0 ? "disabled" : ""}><i class="bi bi-cart-plus me-1"></i>Add to cart</button>
            <button class="btn btn-sm btn-outline-secondary" title="Edit" onclick="editProduct('${product.id}')"><i class="bi bi-pencil"></i></button>
            <button class="btn btn-sm btn-outline-danger" title="Delete" onclick="deleteProduct('${product.id}')"><i class="bi bi-trash"></i></button>
          </div>
        </div>
      </article>
    </div>`).join("");
}

function clearProductForm() {
  document.getElementById("productForm")?.reset();
  editID = null;
  const button = document.getElementById("add-and-update");
  if (button) button.innerHTML = '<i class="bi bi-plus-circle me-1"></i> Add product';
}

function editProduct(id) {
  const product = products.find(item => String(item.id) === String(id));
  if (!product) return;
  document.getElementById("title").value = product.title;
  document.getElementById("category").value = product.category;
  document.getElementById("price").value = product.price;
  document.getElementById("quantity").value = product.quantity;
  editID = String(id);
  document.getElementById("add-and-update").innerHTML = '<i class="bi bi-check2-circle me-1"></i> Update product';
  document.getElementById("title").focus();
  document.getElementById("productForm").scrollIntoView({ behavior: "smooth", block: "center" });
}

function deleteProduct(id) {
  if (!confirm("Are you sure you want to delete this product?")) return;
  products = products.filter(item => String(item.id) !== String(id));
  cart = cart.filter(item => String(item.prod_id) !== String(id));
  saveData();
  renderProducts();
  updateCartBadge();
}

function addToCart(id) {
  const product = products.find(item => String(item.id) === String(id));
  if (!product) return alert("Product not found.");
  const existing = cart.find(item => String(item.prod_id) === String(id));
  const alreadyInCart = existing ? existing.prod_quantity : 0;
  if (alreadyInCart >= product.quantity) return alert("You have added all available stock to your cart.");
  if (existing) existing.prod_quantity += 1;
  else cart.push({ prod_id: product.id, prod_title: product.title, prod_price: Number(product.price), prod_quantity: 1 });
  saveData();
  updateCartBadge();
  alert(`${product.title} added to cart!`);
}

function changeCartQuantity(id, change) {
  const item = cart.find(row => String(row.prod_id) === String(id));
  if (!item) return;
  const product = products.find(row => String(row.id) === String(id));
  const next = item.prod_quantity + change;
  if (next <= 0) cart = cart.filter(row => String(row.prod_id) !== String(id));
  else if (product && next <= product.quantity) item.prod_quantity = next;
  else alert("Requested quantity is higher than available stock.");
  saveData();
  renderCart();
  updateCartBadge();
}

function removeFromCart(id) {
  cart = cart.filter(item => String(item.prod_id) !== String(id));
  saveData();
  renderCart();
  updateCartBadge();
}

function renderCart() {
  const body = document.getElementById("cartList");
  if (!body) return;
  const summary = document.getElementById("amtDetails");
  if (!cart.length) {
    body.innerHTML = `<tr><td colspan="6"><div class="empty-state py-5"><i class="bi bi-cart-x"></i><h5>Your cart is empty</h5><p>Browse products and add something you like.</p><a class="btn btn-primary" href="./index.html">Explore products</a></div></td></tr>`;
    summary.innerHTML = `<p class="text-secondary mb-0">Your cart total will appear here when you add products.</p>`;
    const checkout = document.getElementById("checkoutBtn");
    if (checkout) checkout.disabled = true;
    return;
  }

  body.innerHTML = cart.map((item, index) => `
    <tr>
      <td>${index + 1}</td><td><strong>${escapeHTML(item.prod_title)}</strong></td><td>${money(item.prod_price)}</td>
      <td><div class="quantity-control"><button aria-label="Decrease quantity" onclick="changeCartQuantity('${item.prod_id}', -1)">−</button><span>${item.prod_quantity}</span><button aria-label="Increase quantity" onclick="changeCartQuantity('${item.prod_id}', 1)">+</button></div></td>
      <td class="fw-semibold">${money(item.prod_price * item.prod_quantity)}</td>
      <td><button class="btn btn-sm btn-outline-danger" aria-label="Remove item" onclick="removeFromCart('${item.prod_id}')"><i class="bi bi-trash"></i></button></td>
    </tr>`).join("");

  const total = cart.reduce((sum, item) => sum + Number(item.prod_price) * Number(item.prod_quantity), 0);
  summary.innerHTML = `<div class="summary-line total-line"><span>Total amount</span><strong>${money(total)}</strong></div>`;
  const checkout = document.getElementById("checkoutBtn");
  if (checkout) checkout.disabled = false;
}

document.addEventListener("DOMContentLoaded", () => {
  if (!Array.isArray(products)) products = starterProducts.map(product => ({ ...product }));
  if (!Array.isArray(cart)) cart = [];
  saveData();

  const productForm = document.getElementById("productForm");
  if (productForm) {
    productForm.addEventListener("submit", event => {
      event.preventDefault();
      const title = document.getElementById("title").value.trim();
      const category = document.getElementById("category").value;
      const price = Number(document.getElementById("price").value);
      const quantity = Number(document.getElementById("quantity").value);
      if (!title || !category || !Number.isFinite(price) || price <= 0 || !Number.isInteger(quantity) || quantity < 0) {
        alert("Please enter valid product details.");
        return;
      }
      if (editID !== null) {
        const index = products.findIndex(item => String(item.id) === editID);
        if (index !== -1) products[index] = { ...products[index], title, category, price, quantity };
      } else {
        products.push({ id: String(Date.now()), title, category, price, quantity });
      }
      saveData();
      clearProductForm();
      renderProducts();
    });
    document.getElementById("clearForm")?.addEventListener("click", clearProductForm);
    renderProducts();
  }

  renderCart();
  updateCartBadge();

  document.getElementById("checkoutBtn")?.addEventListener("click", () => {
    if (!cart.length) return;
    alert("Thank you! This is a demo checkout. No payment has been processed.");
    cart = [];
    saveData();
    renderCart();
    updateCartBadge();
  });

  document.getElementById("contactForm")?.addEventListener("submit", event => {
    event.preventDefault();
    alert("Thank you for contacting ShopEase! This demo form does not send messages to a server.");
    event.target.reset();
  });
});
