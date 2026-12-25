# Shopping Cart: Object-Oriented JavaScript

**Author:** Mohamed Ghamraoui

## Goal
Rewrite the shopping cart from the "JavaScript and the DOM" superskill using an object-oriented approach.

## Run
```bash
node shopping-cart.js
```
The code can also be pasted into the browser console.

## Classes
| Class | Properties | Methods |
|---|---|---|
| `Product` | id, name, price | |
| `ShoppingCartItem` | product, quantity | `getTotalPrice()` |
| `ShoppingCart` | items | `getTotalItems()`, `getTotalPrice()`, `addItem()`, `removeItem()`, `displayItems()` |

## Choices
- Adding a product already in the cart increases its quantity instead of creating a second line.
- `addItem` rejects a quantity that is not a positive integer.
- `removeItem` removes the whole line of the product.

## Tests
The end of the script creates three products and a cart, adds items, displays the cart, removes one item and displays it again.

## Expected output
```
--- Cart ---
Laptop: 1 x $900.00 = $900.00
Mouse: 3 x $25.00 = $75.00
Keyboard: 1 x $45.00 = $45.00
Items: 5 | Total: $1020.00

--- After removing the keyboard ---
Laptop: 1 x $900.00 = $900.00
Mouse: 3 x $25.00 = $75.00
Items: 4 | Total: $975.00
```
