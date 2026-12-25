// Shopping cart, Object-Oriented JavaScript
// Author: Mohamed Ghamraoui

class Product {
  constructor(id, name, price) {
    this.id = id;
    this.name = name;
    this.price = price;
  }
}

class ShoppingCartItem {
  constructor(product, quantity = 1) {
    this.product = product;
    this.quantity = quantity;
  }

  getTotalPrice() {
    return this.product.price * this.quantity;
  }
}

class ShoppingCart {
  constructor() {
    this.items = []; // ShoppingCartItem instances
  }

  // Number of units in the cart
  getTotalItems() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  // Price of the whole cart
  getTotalPrice() {
    return this.items.reduce((sum, item) => sum + item.getTotalPrice(), 0);
  }

  // Adds a product, or increases its quantity if already in the cart
  addItem(product, quantity = 1) {
    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new Error("Quantity must be a positive integer");
    }
    const item = this.items.find((i) => i.product.id === product.id);
    if (item) {
      item.quantity += quantity;
    } else {
      this.items.push(new ShoppingCartItem(product, quantity));
    }
  }

  // Removes the whole line of a product
  removeItem(productId) {
    this.items = this.items.filter((i) => i.product.id !== productId);
  }

  displayItems() {
    if (this.items.length === 0) {
      console.log("The cart is empty.");
      return;
    }
    this.items.forEach((item) => {
      const { name, price } = item.product;
      console.log(`${name}: ${item.quantity} x $${price.toFixed(2)} = $${item.getTotalPrice().toFixed(2)}`);
    });
    console.log(`Items: ${this.getTotalItems()} | Total: $${this.getTotalPrice().toFixed(2)}`);
  }
}

// --- Tests ---

// 1. Create products
const laptop = new Product(1, "Laptop", 900);
const mouse = new Product(2, "Mouse", 25);
const keyboard = new Product(3, "Keyboard", 45);

// 2. Create a shopping cart
const cart = new ShoppingCart();

// 3. Add items
cart.addItem(laptop);
cart.addItem(mouse, 2);
cart.addItem(keyboard);
cart.addItem(mouse); // same product: quantity goes to 3

// 4. Display the cart
console.log("--- Cart ---");
cart.displayItems();

// 5. Remove an item
cart.removeItem(keyboard.id);
console.log("\n--- After removing the keyboard ---");
cart.displayItems();
