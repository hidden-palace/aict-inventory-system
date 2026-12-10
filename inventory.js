const byId = id => document.getElementById(id);
const key = "aict-supply-room-v1";
const samples = [
  { name: "Graph notebooks", quantity: 24 },
  { name: "Whiteboard markers", quantity: 4 },
  { name: "USB cables", quantity: 12 },
  { name: "Binder clips", quantity: 35 },
  { name: "Drawing rulers", quantity: 0 }
];
let products = loadProducts();
let editing = -1;

function loadProducts() {
  try {
    const saved = localStorage.getItem(key);
    if (saved === null) return samples;
    const list = JSON.parse(saved);
    if (Array.isArray(list) && list.every(p => p && typeof p.name === "string" &&
        Number.isInteger(p.quantity) && p.quantity >= 0 && p.quantity <= 99999)) return list;
  } catch {
    // The browser may block storage for local files.
  }
  byId("message").textContent = "Saved inventory is unavailable. Showing sample products.";
  return samples;
}

function saveProducts(message) {
  try {
    localStorage.setItem(key, JSON.stringify(products));
  } catch {
    message += " Changes are available for this session only.";
  }
  byId("message").textContent = message;
  render();
}

function actionButton(label, handler) {
  const button = document.createElement("button");
  button.textContent = label;
  button.addEventListener("click", handler);
  return button;
}

function render() {
  const rows = byId("rows");
  rows.replaceChildren();
  const search = byId("search").value.trim().toLowerCase();
  let units = 0;
  let low = 0;
  products.forEach((product, index) => {
    units += product.quantity;
    if (product.quantity <= 5) low++;
    if (!product.name.toLowerCase().includes(search)) return;
    const row = rows.insertRow();
    row.insertCell().textContent = product.name;
    row.insertCell().textContent = product.quantity;
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = "In stock";
    if (product.quantity <= 5) {
      badge.classList.add("low");
      badge.textContent = product.quantity === 0 ? "Out of stock" : "Low stock";
    }
    row.insertCell().append(badge);
    row.insertCell().append(actionButton("Edit", () => editProduct(index)),
      actionButton("Remove", () => removeProduct(index)));
  });
  byId("summary").textContent = products.length + " products  ·  " + units + " total units  ·  " + low + " at or below 5 units";
  byId("empty").hidden = rows.rows.length > 0;
}

function editProduct(index) {
  editing = index;
  byId("name").value = products[index].name;
  byId("quantity").value = products[index].quantity;
  byId("form-title").textContent = "Edit product";
  byId("submit").textContent = "Save changes";
  byId("cancel").hidden = false;
  byId("name").focus();
}

function resetForm() {
  editing = -1;
  byId("product-form").reset();
  byId("form-title").textContent = "Add product";
  byId("submit").textContent = "Add product";
  byId("cancel").hidden = true;
}

function removeProduct(index) {
  if (!confirm("Remove " + products[index].name + "?")) return;
  products.splice(index, 1);
  if (editing === index) resetForm();
  if (editing > index) editing--;
  saveProducts("Product removed.");
}

function submitProduct(event) {
  event.preventDefault();
  const name = byId("name").value.trim();
  const quantity = byId("quantity").valueAsNumber;
  if (!name || !Number.isInteger(quantity) || quantity < 0 || quantity > 99999) {
    byId("message").textContent = "Enter a name and a whole quantity from 0 to 99999.";
    return;
  }
  if (products.some((p, i) => i !== editing && p.name.toLowerCase() === name.toLowerCase())) {
    byId("message").textContent = "This product already exists. Edit its quantity in the register.";
    return;
  }
  const message = editing === -1 ? "Product added." : "Changes saved.";
  if (editing === -1) products.push({ name, quantity });
  else products[editing] = { name, quantity };
  resetForm();
  byId("search").value = "";
  saveProducts(message);
}

byId("search").addEventListener("input", render);
byId("product-form").addEventListener("submit", submitProduct);
byId("cancel").addEventListener("click", resetForm);
render();