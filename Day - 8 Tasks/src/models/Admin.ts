import { User } from "./User";
import { Product } from "./Product";
import { ProductOperations } from "../interfaces/ProductOperations";

export class Admin extends User implements ProductOperations {
  // protected: subclasses of Admin can access this collection.
  protected products: Product[] = [];

  public displayRole(): void {
    console.log(`${this.name} is an Administrator.`);
  }

  public addProduct(product: Product): void {
    if (this.products.some((item) => item.getProductId() === product.getProductId())) {
      console.log(`Product ID ${product.getProductId()} already exists.`);
      return;
    }
    this.products.push(product);
    console.log(`Added product: ${product.getProductName()}`);
  }

  public updateProduct(productId: number, productName: string, price: number): void {
    const product = this.products.find((item) => item.getProductId() === productId);
    if (!product) {
      console.log(`Product ID ${productId} not found.`);
      return;
    }
    product.setProductName(productName);
    product.setPrice(price);
    console.log(`Updated product ID ${productId}.`);
  }

  public deleteProduct(productId: number): void {
    const index = this.products.findIndex((item) => item.getProductId() === productId);
    if (index === -1) {
      console.log(`Product ID ${productId} not found.`);
      return;
    }
    const [deleted] = this.products.splice(index, 1);
    console.log(`Deleted product: ${deleted.getProductName()}`);
  }

  public getProducts(): Product[] {
    return [...this.products];
  }
}
