# TypeScript OOP — Inheritance & Polymorphism

Practical assignment implemented from the supplied class-diagram reference using TypeScript, classes, interfaces, constructors, `extends`, `implements`, `super()` and method overriding.

## Project structure

```text
TypeScript-OOP/
├── inheritance/
│   ├── single.ts
│   ├── multilevel.ts
│   ├── hierarchical.ts
│   ├── multiple.ts
│   └── hybrid.ts
├── polymorphism/
│   └── method-overriding.ts
└── README.md
```

## Diagrams implemented

### Inheritance
1. **Single:** `Person → Student` (included as a separate fundamental example).
2. **Multilevel:** `Person → Student → GraduateStudent`.
3. **Hierarchical:** `BankAccount → SavingsAccount` and `BankAccount → CurrentAccount`.
4. **Multiple:** `SmartPhone implements Camera, MusicPlayer`; also `Payment implements Printable, Refundable`.
5. **Hybrid — University:** `Person` is the base for `Student` and `Teacher`; `ResearchStudent` extends `Student` and implements `Researcher`.
6. **Hybrid — E-commerce:** `User` is the base for `Customer` and `Seller`; `PremiumCustomer` extends `Customer`; `PremiumBuyer` extends `PremiumCustomer` and implements `Payable`.

### Runtime polymorphism
1. **Online payment:** `Payment` is the base type; `UPI`, `CreditCard` and `NetBanking` override `pay()`.
2. **Food delivery:** `Restaurant` is the base type; `PizzaRestaurant`, `BiryaniRestaurant` and `BurgerRestaurant` override `prepareFood()`.

The class names, attributes and method names follow the readable labels in the supplied diagram. `single.ts` is an additional basic single-inheritance demonstration because the supplied inheritance image labels its Person–Student–GraduateStudent chain as multilevel inheritance.

## Requirements

- Install Node.js.
- Install TypeScript and ts-node once (if not already installed):

```bash
npm install -g typescript ts-node
```

## Compile and run

Open a terminal in the `TypeScript-OOP` folder. Each file is independent and can be run separately.

```bash
ts-node inheritance/single.ts
ts-node inheritance/multilevel.ts
ts-node inheritance/hierarchical.ts
ts-node inheritance/multiple.ts
ts-node inheritance/hybrid.ts
ts-node polymorphism/method-overriding.ts
```

Alternatively, compile an individual file to JavaScript and run it:

```bash
tsc inheritance/multilevel.ts --target ES2020 --module commonjs
node inheritance/multilevel.js
```

Repeat with any other `.ts` file.

## Concepts demonstrated

- Classes, objects, properties, methods and constructors
- Single, multilevel and hierarchical inheritance
- Multiple inheritance through implementing multiple interfaces (TypeScript classes cannot extend multiple classes)
- Hybrid inheritance using class inheritance and interfaces
- `extends`, `implements` and `super()`
- Method overriding and runtime polymorphism through base-class references
- Meaningful console output for every example

No external libraries or frameworks are used by the application source.
