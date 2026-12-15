import { Admin } from "./models/Admin";
import { Customer, Order } from "./models/Customer";
import { Product } from "./models/Product";
import { Storage } from "./generics/Storage";
import { ShoppingUtils } from "./utils/ShoppingUtils";

console.log("========== ONLINE SHOPPING MANAGEMENT SYSTEM ==========\n");

// 1. Create users and demonstrate abstraction, inheritance and roles.
const admin = new Admin(1, "Nivas Admin", "admin@shop.com", "admin123");
const customer = new Customer(2, "Ananya", "ananya@example.com", "cust123");

admin.displayRole();
customer.displayRole();
admin.login("admin123");
customer.login("cust123");

// 2. Admin performs product operations through ProductOperations.
console.log("\n========== ADMIN: PRODUCT MANAGEMENT ==========");
const laptop = new Product(101, "Laptop", 55000);
const headphones = new Product(102, "Wireless Headphones", 2500);
const keyboard = new Product(103, "Mechanical Keyboard", 3200);

admin.addProduct(laptop);
admin.addProduct(headphones);
admin.addProduct(keyboard);
admin.updateProduct(102, "Noise-Cancelling Headphones", 2800);
admin.deleteProduct(103);

// 3. Customer views available products and uses all overload signatures.
console.log("\n========== CUSTOMER: SHOPPING ==========");
const availableProducts = admin.getProducts();
customer.viewProducts(availableProducts);

console.log("\nPlacing orders using method overloading:");
const order1 = customer.placeOrder("Laptop");
const order2 = customer.placeOrder("Wireless Mouse", 2);
const order3 = customer.placeOrder("Headphones", 3, "SAVE10");

// 4. Demonstrate Product encapsulation and price validation.
console.log("\n========== ENCAPSULATION ==========");
const product = availableProducts[0];
console.log(`Product name through getter: ${product.getProductName()}`);
product.setProductName("Business Laptop");
product.setPrice(52999);
product.displayProduct();

try {
  product.setPrice(-100);
} catch (error) {
  console.log(`Validation message: ${(error as Error).message}`);
}

// 5. Demonstrate generic Storage<T> with products, customers and orders.
console.log("\n========== GENERIC STORAGE ==========");
const productStorage = new Storage<Product>();
availableProducts.forEach((item) => productStorage.addItem(item));
console.log("Stored products:");
productStorage.getAllItems().forEach((item) => item.displayProduct());

const customerStorage = new Storage<Customer>();
customerStorage.addItem(customer);
console.log("Stored customers:");
customerStorage.getAllItems().forEach((item) => {
  console.log(`${item.name} (${item.email})`);
});

const orderStorage = new Storage<Order>();
[order1, order2, order3].forEach((order) => orderStorage.addItem(order));
console.log("Stored orders:");
orderStorage.getAllItems().forEach((order) => {
  console.log(`${order.orderId}: ${order.productName} x ${order.quantity} = ₹${order.total}`);
});
console.log(`First stored order: ${orderStorage.getItem(0).orderId}`);

// 6. Demonstrate namespace utility methods directly.
console.log("\n========== SHOPPING UTILITIES / NAMESPACE ==========");
const amount = ShoppingUtils.calculateTotal(1200, 3);
const discount = ShoppingUtils.calculateDiscount(amount, 15);
console.log(`Subtotal: ₹${amount.toFixed(2)}`);
console.log(`15% discount: ₹${discount.toFixed(2)}`);
console.log(`Total after discount: ₹${(amount - discount).toFixed(2)}`);
console.log(`Generated order ID: ${ShoppingUtils.generateOrderId()}`);

console.log("\n========== APPLICATION COMPLETED ==========");
