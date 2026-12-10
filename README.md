# Supply Room
A first-semester Applications of Information Technology inventory project.

Open index.html in a browser. Keep style.css and inventory.js in the same folder. The page works offline and starts with five fictional supplies.

Search by product name, add a product, or choose Edit to change its name or quantity. Remove asks for confirmation. Quantities from one to five are low stock. Zero means out of stock. The summary covers the whole register even while searching.

The browser saves changes in localStorage when available. Use the same browser and file location to return to your inventory. Classmates opening their own copies have separate inventories.

## JavaScript guide

- loadProducts reads saved products or starts with sample data.
- render filters the table, calculates totals and displays stock badges.
- actionButton creates each row's Edit and Remove buttons.
- submitProduct checks names and quantities, then adds or updates the product.
- editProduct loads a row into the form. resetForm restores add mode.
- removeProduct confirms and deletes a row.
- saveProducts stores the list and refreshes the display.
- byId looks up a page element by its HTML id.
