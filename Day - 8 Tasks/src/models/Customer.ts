import { User } from "./User";
import { Product } from "./Product";
import { ShoppingUtils } from "../utils/ShoppingUtils";

export interface Order {
  orderId: string;
  customerId: number;
  productName: string;
  quantity: number;
  total: number;
  couponCode?: string;
}

export class Customer extends User {
  private orders: Order[] = [];

  // Method overload signatures.
  public placeOrder(productName: string): Order;
  public placeOrder(productName: string, quantity: number): Order;
  public placeOrder(productName: string, quantity: number, couponCode: string): Order;

  // Single implementation handles all supported call formats.
  public placeOrder(
    productName: string,
    quantity: number = 1,
    couponCode?: string
  ): Order {
    if (!productName.trim()) {
      throw new Error("Product name cannot be empty.");
    }
    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new Error("Quantity must be a positive whole number.");
    }

    const unitPrice = 500; // Demonstration price for this practical task.
    const subtotal = ShoppingUtils.calculateTotal(unitPrice, quantity);
    const discount = couponCode ? ShoppingUtils.calculateDiscount(subtotal, 10) : 0;
    const order: Order = {
      orderId: ShoppingUtils.generateOrderId(),
      customerId: this.userId,
      productName,
      quantity,
      total: subtotal - discount,
      ...(couponCode ? { couponCode } : {})
    };

    this.orders.push(order);
    console.log(
      `Order ${order.orderId}: ${quantity} x ${productName}; ` +
      `Subtotal ₹${subtotal.toFixed(2)}; Discount ₹${discount.toFixed(2)}; ` +
      `Total ₹${order.total.toFixed(2)}`
    );
    return order;
  }

  public displayRole(): void {
    console.log(`${this.name} is a Customer.`);
  }

  public viewProducts(products: Product[]): void {
    console.log("\nAvailable products:");
    products.forEach((product) => product.displayProduct());
  }

  public getOrders(): Order[] {
    return [...this.orders];
  }
}
