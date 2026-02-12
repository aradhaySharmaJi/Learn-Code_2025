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
