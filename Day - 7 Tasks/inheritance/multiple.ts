// MULTIPLE INHERITANCE USING INTERFACES
// TypeScript classes cannot extend more than one class.
// SmartPhone implements both Camera and MusicPlayer interfaces.

interface Camera {
  takePhoto(): void;
  recordVideo(): void;
}

interface MusicPlayer {
  playMusic(): void;
  stopMusic(): void;
}

class SmartPhone implements Camera, MusicPlayer {
  constructor(public brand: string) {}

  makeCall(): void {
    console.log(`${this.brand} smartphone is making a call.`);
  }

  takePhoto(): void {
    console.log("Photo captured.");
  }

  recordVideo(): void {
    console.log("Video recording started.");
  }

  playMusic(): void {
    console.log("Music is playing.");
  }

  stopMusic(): void {
    console.log("Music stopped.");
  }
}

const phone = new SmartPhone("Pixel");
phone.makeCall();
phone.takePhoto();
phone.recordVideo();
phone.playMusic();
phone.stopMusic();

// SECOND DIAGRAM: Payment implements two interfaces.
interface Printable {
  printReceipt(): void;
}

interface Refundable {
  processRefund(): void;
}

class Payment implements Printable, Refundable {
  constructor(public amount: number, public transactionId: string) {}

  makePayment(): void {
    console.log(`Payment of ₹${this.amount} completed. Transaction: ${this.transactionId}`);
  }

  printReceipt(): void {
    console.log(`Receipt printed for transaction ${this.transactionId}.`);
  }

  processRefund(): void {
    console.log(`Refund of ₹${this.amount} processed.`);
  }
}

const payment = new Payment(1499, "TXN2026A01");
payment.makePayment();
payment.printReceipt();
payment.processRefund();
