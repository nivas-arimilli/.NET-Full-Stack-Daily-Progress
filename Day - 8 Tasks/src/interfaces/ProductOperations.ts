// Contract that an Admin must implement to manage products.
export interface ProductOperations {
  addProduct(product: import("../models/Product").Product): void;
  updateProduct(productId: number, productName: string, price: number): void;
  deleteProduct(productId: number): void;
}
