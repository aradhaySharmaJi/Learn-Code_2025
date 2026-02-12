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
