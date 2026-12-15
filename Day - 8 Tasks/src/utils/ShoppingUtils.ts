// Exported namespace groups related shopping helper functions together.
export namespace ShoppingUtils {
  export function calculateDiscount(amount: number, percentage: number): number {
    if (amount < 0 || percentage < 0 || percentage > 100) {
      throw new Error("Invalid amount or discount percentage.");
    }
    return amount * percentage / 100;
  }

  export function calculateTotal(unitPrice: number, quantity: number): number {
    if (unitPrice < 0 || !Number.isInteger(quantity) || quantity < 0) {
      throw new Error("Invalid price or quantity.");
    }
    return unitPrice * quantity;
  }

  export function generateOrderId(): string {
    // Timestamp plus a random suffix provides a readable demo order identifier.
    return `ORD-${Date.now()}-${Math.floor(Math.random() * 900 + 100)}`;
  }
}
