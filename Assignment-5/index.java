public class Paperboy {

    public void collectPayment(Customer customer, double paymentAmount) {
        boolean isPaid = customer.pay(paymentAmount);

        if (isPaid) {
            System.out.println("Payment collected successfully.");
        } else {
            System.out.println("Not enough money. Will come back later.");
        }
    }
}
public class Customer {

    private String firstName;
    private String lastName;
    private Wallet myWallet;

    public Customer(String firstName, String lastName, double initialMoney) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.myWallet = new Wallet(initialMoney);
    }

    public String getFirstName() {
        return firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public boolean pay(double amount) {
        return myWallet.pay(amount);
    }
}
public class Wallet {

    private double value;

    public Wallet(double initialMoney) {
        this.value = initialMoney;
    }

    public boolean pay(double amount) {
        if (value >= amount) {
            value -= amount;
            return true;
        }
        return false;
    }

    public double getBalance() {
        return value;
    }
}
