// HIERARCHICAL INHERITANCE
// SavingsAccount and CurrentAccount both inherit from BankAccount.

class BankAccount {
  constructor(public accountNumber: number, protected balance: number) {}

  deposit(amount: number): void {
    this.balance += amount;
    console.log(`Deposited ₹${amount}. Balance: ₹${this.balance}`);
  }

  withdraw(amount: number): void {
    if (amount <= this.balance) {
      this.balance -= amount;
      console.log(`Withdrawn ₹${amount}. Balance: ₹${this.balance}`);
    } else {
      console.log("Insufficient balance.");
    }
  }

  getBalance(): number {
    return this.balance;
  }
}

class SavingsAccount extends BankAccount {
  constructor(accountNumber: number, balance: number, public interestRate: number) {
    super(accountNumber, balance);
  }

  calculateInterest(): number {
    const interest = this.balance * this.interestRate / 100;
    console.log(`Savings interest (${this.interestRate}%): ₹${interest.toFixed(2)}`);
    return interest;
  }
}

class CurrentAccount extends BankAccount {
  constructor(accountNumber: number, balance: number, public overdraftLimit: number) {
    super(accountNumber, balance);
  }

  checkOverdraft(): void {
    console.log(`Available overdraft: ₹${this.overdraftLimit}`);
  }
}

const savings = new SavingsAccount(1001001, 25000, 4);
console.log(`Savings account: ${savings.accountNumber}`);
savings.deposit(5000);
savings.calculateInterest();
savings.withdraw(3000);

console.log("\nCurrent account:");
const current = new CurrentAccount(2002002, 40000, 15000);
current.deposit(2000);
current.checkOverdraft();
current.withdraw(5000);
