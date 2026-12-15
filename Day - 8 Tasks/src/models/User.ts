// Abstract base class: common details and behavior for every user.
export abstract class User {
  // public: available wherever the object is accessible.
  public userId: number;
  public name: string;
  public email: string;

  // protected: available inside User and its subclasses, but not from outside.
  protected accountStatus: "active" | "inactive" = "active";

  // private: available only inside this class.
  private password: string;

  constructor(userId: number, name: string, email: string, password: string) {
    this.userId = userId;
    this.name = name;
    this.email = email;
    this.password = password;
  }

  // Abstract method: every child class must provide its own implementation.
  abstract displayRole(): void;

  public login(passwordAttempt: string): boolean {
    const success = this.password === passwordAttempt && this.accountStatus === "active";
    console.log(success ? `${this.name} logged in successfully.` : "Login failed.");
    return success;
  }

  public deactivateAccount(): void {
    this.accountStatus = "inactive";
    console.log(`${this.name}'s account has been deactivated.`);
  }
}
