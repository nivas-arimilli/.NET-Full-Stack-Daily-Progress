// Encapsulation: all data fields are private and accessed through getters/setters.
export class Product {
  constructor(
    private productId: number,
    private productName: string,
    private price: number
  ) {
    this.setPrice(price);
  }

  public getProductId(): number {
    return this.productId;
  }

  public getProductName(): string {
    return this.productName;
  }

  public setProductName(productName: string): void {
    const cleanedName = productName.trim();
    if (!cleanedName) {
      throw new Error("Product name cannot be empty.");
    }
    this.productName = cleanedName;
  }

  public getPrice(): number {
    return this.price;
  }

  public setPrice(price: number): void {
    if (!Number.isFinite(price) || price < 0) {
      throw new Error("Product price cannot be negative or invalid.");
    }
    this.price = price;
  }

  public displayProduct(): void {
    console.log(`ID: ${this.productId} | ${this.productName} | ₹${this.price.toFixed(2)}`);
  }
}
