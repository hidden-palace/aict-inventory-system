const places = ["Shop Floor", "Storage Room", "Cold Room"];
const storageKey = "stem-and-shelf-v1";
let products = sampleProducts;
let transactions = [];
let storedText;

function field(id) {
  return document.getElementById(id);
}

function load() {
  try {
    storedText = localStorage.getItem(storageKey);
    if (storedText) {
      const saved = JSON.parse(storedText);
      products = saved.products;
      transactions = saved.transactions;
    }
  } catch {
    field("summary").textContent = "Browser storage could not be opened.";
    return false;
  }
  return true;
}

function total(product) {
  return product.stock[0] + product.stock[1] + product.stock[2];
}

function reorderLevel(product) {
  if (product.reorder === undefined) return 5;
  return product.reorder;
}

function addRow(body, values) {
  const row = body.insertRow();
  for (const value of values) {
    row.insertCell().textContent = value;
  }
  return row;
}

function showStock() {
  const body = field("rows");
  body.replaceChildren();
  const search = field("search").value.trim().toLowerCase();
  const location = places.indexOf(field("filter").value);
  let units = 0;
  for (const p of products) {
    const count = total(p);
    units += count;
    const low = count <= reorderLevel(p);
    const details = (p.name + " " + p.sku + " " + p.code).toLowerCase();
    if (!details.includes(search)) continue;
    if (location >= 0 && p.stock[location] === 0) continue;
    const row = addRow(body, [p.name, p.sku, p.code, p.category, p.stock[0], p.stock[1], p.stock[2], count]);
    if (low) {
      row.cells[7].className = "low";
      row.cells[7].textContent = count + " · Low";
    }
  }
  field("summary").textContent = products.length + " products · " + units + " units across three locations";
  field("count").textContent = body.rows.length + " matching products";
}

function addChoice(p) {
  for (const id of ["item", "labelItem"]) {
    field(id).add(new Option(p.name + " · " + p.sku, p.sku));
  }
}

function findItem(sku) {
  for (const p of products) {
    if (p.sku === sku) return p;
  }
}

function showHistory() {
  const body = field("log");
  body.replaceChildren();
  for (const entry of transactions) {
    const item = findItem(entry.sku);
    addRow(body, [new Date(entry.date).toLocaleString(), entry.type, item.name + " · " + item.sku, entry.place, entry.quantity]);
  }
  field("noHistory").hidden = body.rows.length > 0;
}

function showLabel() {
  const item = findItem(field("labelItem").value);
  field("labelName").textContent = item.name;
  field("labelSku").textContent = "SKU " + item.sku;
  field("labelCode").textContent = "Item code " + item.code;
  drawBarcode(item.sku);
}

function record(item, type, place, quantity, message) {
  const entry = { date: new Date().toISOString(), type, sku: item.sku, place, quantity };
  transactions.unshift(entry);
  try {
    if (localStorage.getItem(storageKey) !== storedText) {
      field(message).textContent = "Inventory changed in another tab. Reload before saving.";
      transactions.shift();
      return false;
    }
    const next = JSON.stringify({ products, transactions });
    localStorage.setItem(storageKey, next);
    storedText = next;
  } catch {
    transactions.shift();
    field(message).textContent = "Could not save. Check browser storage and try again.";
    return false;
  }
  showStock();
  showHistory();
  field(message).textContent = type + " saved for " + item.name + ".";
  return true;
}

function addProduct(event) {
  event.preventDefault();
  const name = field("name").value.trim();
  const sku = field("sku").value;
  const code = field("code").value.trim().toUpperCase();
  if (!name || !code) {
    field("addMsg").textContent = "Enter a product name and item code.";
    return;
  }
  for (const p of products) {
    if (p.sku === sku || p.code === code || p.code === sku || p.sku === code || code === sku) {
      field("addMsg").textContent = "Use different, unused identifiers for SKU and item code.";
      return;
    }
  }
  const quantity = Number(field("initial").value);
  const reorder = Number(field("reorder").value || 5);
  const item = { name, sku, code, category: field("category").value, stock: [0, 0, 0], reorder };
  const location = field("start").selectedIndex;
  item.stock[location] = quantity;
  products.push(item);
  if (!record(item, "New Product", places[location], quantity, "addMsg")) {
    products.pop();
    return;
  }
  addChoice(item);
  field("item").value = sku;
  field("labelItem").value = sku;
  showLabel();
  field("add").reset();
}

function moveStock(event) {
  event.preventDefault();
  const item = findItem(field("item").value);
  const location = field("place").selectedIndex;
  const quantity = field("amount").valueAsNumber;
  const type = field("type").value;
  const before = item.stock[location];
  let after = before + quantity;
  if (type === "Damaged") after = before - quantity;
  if (after < 0 || after > 9999) {
    field("moveMsg").textContent = "This location has " + before + " units. Its balance must stay between 0 and 9999.";
    return;
  }
  item.stock[location] = after;
  if (!record(item, type, places[location], quantity, "moveMsg")) {
    item.stock[location] = before;
    return;
  }
  field("amount").value = "";
}

if (load()) {
  for (const item of products) addChoice(item);
  showStock();
  showHistory();
  showLabel();
  field("search").oninput = showStock;
  field("filter").onchange = showStock;
  field("labelItem").onchange = showLabel;
  field("print").onclick = () => window.print();
  field("add").onsubmit = addProduct;
  field("move").onsubmit = moveStock;
} else {
  for (const button of document.querySelectorAll("button")) button.disabled = true;
}
