// RUNTIME POLYMORPHISM — METHOD OVERRIDING
// A base-class reference can call the overridden method of the actual child object.

// 1. ONLINE PAYMENT APPLICATION
class Customer {
  constructor(public customerId: number, public name: string) {}

  makePayment(payment: Payment): void {
    console.log(`${this.name} selected a payment method.`);
    payment.pay();
  }
}

abstract class Payment {
  constructor(public amount: number) {}

  abstract pay(): void;
}

class UPI extends Payment {
  constructor(amount: number, public upiId: string) {
    super(amount);
  }

  override pay(): void {
    console.log(`₹${this.amount} paid using UPI ID ${this.upiId}.`);
  }
}

class CreditCard extends Payment {
  constructor(amount: number, public cardNumber: number) {
    super(amount);
  }

  override pay(): void {
    console.log(`₹${this.amount} paid using credit card ending ${String(this.cardNumber).slice(-4)}.`);
  }
}

class NetBanking extends Payment {
  constructor(amount: number, public bankName: string) {
    super(amount);
  }

  override pay(): void {
    console.log(`₹${this.amount} paid through ${this.bankName} Net Banking.`);
  }
}

console.log("ONLINE PAYMENT APPLICATION");
const onlineCustomer = new Customer(101, "Nivas");
const paymentMethods: Payment[] = [
  new UPI(1200, "nivas@upi"),
  new CreditCard(2500, 1234567812345678),
  new NetBanking(1800, "State Bank of India")
];

paymentMethods.forEach((method) => onlineCustomer.makePayment(method));

// 2. FOOD DELIVERY APPLICATION
// Restaurant subclasses provide their own prepareFood() implementation.

class FoodCustomer {
  constructor(public customerId: number, public name: string) {}

  placeOrder(restaurant: Restaurant): void {
    console.log(`${this.name} placed an order at ${restaurant.restaurantName}.`);
    restaurant.prepareFood();
  }
}

abstract class Restaurant {
  constructor(public restaurantName: string) {}

  abstract prepareFood(): void;
}

class PizzaRestaurant extends Restaurant {
  constructor(restaurantName: string, public pizzaType: string) {
    super(restaurantName);
  }

  override prepareFood(): void {
    console.log(`${this.restaurantName} is preparing ${this.pizzaType} pizza.`);
  }
}

class BiryaniRestaurant extends Restaurant {
  constructor(restaurantName: string, public biryaniType: string) {
    super(restaurantName);
  }

  override prepareFood(): void {
    console.log(`${this.restaurantName} is preparing ${this.biryaniType} biryani.`);
  }
}

class BurgerRestaurant extends Restaurant {
  constructor(restaurantName: string, public burgerType: string) {
    super(restaurantName);
  }

  override prepareFood(): void {
    console.log(`${this.restaurantName} is preparing a ${this.burgerType} burger.`);
  }
}

console.log("\nFOOD DELIVERY APPLICATION");
const foodCustomer = new FoodCustomer(202, "Ananya");
const restaurants: Restaurant[] = [
  new PizzaRestaurant("Slice House", "Margherita"),
  new BiryaniRestaurant("Spice Hub", "Hyderabadi"),
  new BurgerRestaurant("Burger Point", "Cheese")
];

restaurants.forEach((restaurant) => foodCustomer.placeOrder(restaurant));
