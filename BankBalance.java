
class BankAccount {

    
    String accountHolder;
    int balance;

    
    BankAccount(String name, int amount) {
        accountHolder = name;
        balance = amount;
    }

    
    void deposit(int amount) {
        balance = balance + amount;

        System.out.println("Amount Deposited: " + amount);
    }


    void displayBalance() {
        System.out.println("Account Holder: " + accountHolder);
        System.out.println("Current Balance: " + balance);
    }

    public static void main(String[] args) {

        
        BankAccount b1 = new BankAccount("Gautam", 10000);

        
        b1.displayBalance();

    
        b1.deposit(5000);

    
        b1.displayBalance();
    }
}
