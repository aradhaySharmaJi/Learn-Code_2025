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
