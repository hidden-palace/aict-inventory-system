# Stem & Shelf

Open index.html in Edge with all six project files in the same folder. This first-semester flower shop demo works offline. Its 60 fictional products start with stock for Shop Floor, Storage Room and Cold Room.

Search the register by name, SKU or item code. “Stocked at” shows products with a positive balance at that location. The total always includes all three locations. The reorder level is the minimum desired total. A Low label appears when the total reaches or falls below this level (default 5).

At the stock desk, add a new product or record received and damaged units. Use whole quantities, up to 9999 units per location. Each SKU uses 4–8 digits, including any leading zeros. Each SKU and item code must be unique. Transaction history lists all entries, newest first.

Select a product in Product label and choose Print label. The offline Code 39 barcode encodes the numeric SKU. The item code is printed as text. Print at actual size with browser headers and footers off.

Inventory and history are saved together in localStorage. Each browser and device has its own copy. Use the same browser and file location to see your changes. Clearing browser data removes the saved inventory. Use one editing tab at a time. The earlier classroom supply demo uses a separate storage key.

## Main functions

- data.js contains the sample products. Each stock array follows the location order above.
- load reads saved inventory. showStock builds the table and applies the filters.
- addProduct checks identifiers and sets the initial stock. moveStock checks a location balance before updating it.
- record saves a dated transaction and stock together. showHistory displays entries, newest first.
- showLabel displays the chosen product. drawBarcode in barcode.js draws alternating narrow and wide bars and spaces with start and stop symbols.
