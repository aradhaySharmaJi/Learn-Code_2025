public class OrderProcessor 
{ 
    private readonly IPaymentGateway _paymentGateway; 
    private readonly IInventoryService _inventoryService; 
    private readonly INotificationService _notificationService; 
 
    public OrderProcessor(IPaymentGateway paymentGateway, 
        IInventoryService inventoryService, 
        INotificationService notificationService) 
    { 
        _paymentGateway = paymentGateway; 
        _inventoryService = inventoryService; 
        _notificationService = notificationService; 
    } 
 
    public async Task<OrderResult> ProcessOrder(Order order) 
    { 
        if (order == null) 
        { 
            throw new ArgumentNullException(nameof(order)); 
        } 
 
        if (!IsValidOrder(order)) 
        { 
            return OrderResult.Invalid("Order validation failed"); 
        } 
 
        bool hasInventory = await _inventoryService.CheckAvailability(order.Items); 
 
        if (!hasInventory) 
        { 
            return OrderResult.Failed("Insufficient inventory"); 
        } 
 
        // Reserve inventory 
        await _inventoryService.ReserveItems(order.Items); 
 
        try 
        { 
            var paymentResult = await _paymentGateway.ProcessPayment( 
                order.CustomerId, 
                order.TotalAmount, 
                order.PaymentMethod); 
 
            if (paymentResult.IsSuccessful) 
            { 
                await _inventoryService.CommitReservation(order.Items); 
 
                await _notificationService.SendOrderConfirmation(order); 
 
                return OrderResult.Success(paymentResult.TransactionId); 
            } 
            else 
            { 
                // Payment failed, release inventory 
                await _inventoryService.ReleaseReservation(order.Items); 
 
                return OrderResult.Failed($"Payment failed: {paymentResult.ErrorMessage}"); 
            } 
        } 
        catch (Exception ex) 
        { 
            await _inventoryService.ReleaseReservation(order.Items); 
 
            Console.WriteLine($"Error: {ex.Message}"); 
 
            throw; 
        } 
    } 
 
    private bool IsValidOrder(Order order) 
    { 
        // TODO: Fix this later 
        return order.Items?.Count > 0 && order.TotalAmount > 0; 
    } 
 
    public async Task CancelOrder(string orderId) 
    { 
        var order = await GetOrderById(orderId); 
 
        if (order.Status == OrderStatus.Paid) 
        { 
            await _paymentGateway.RefundPayment(order.TransactionId); 
 
            await _inventoryService.RestoreInventory(order.Items); 
        } 
 
        order.Status = OrderStatus.Cancelled; 
 
        await SaveOrder(order); 
    } 
 
    private async Task<Order> GetOrderById(string orderId) 
    { 
        return await Task.FromResult(new Order()); 
    } 
 
    private async Task SaveOrder(Order order) 
    { 
        await Task.CompletedTask; 
    } 
} 
 
 

// 1) Redundant comments:-

// This method processes an order
// Check if order is null
// Validate the order
// Check inventory
// Process payment
// Check if payment succeeded
// Update inventory
// Send confirmation email
// Refund the payment
// Give back the items
// Update status
// Gets order by ID
// Saves the order

// 2) Noise Comments:-

// If no inventory, return failure
// Return success
// Return failure
// Throw it
// This is important!!!
// implementation here

// 3)Misleading Comments

// Something went wrong
// catch (Exception ex)

// 4)TODO comments

// TODO: Fix this later
// private bool IsValidOrder(Order order)

// 5) Blame Comments

// Added by John on 12/15/2023 - needed for the new feature
// John says we need to refund here

// 6) Good Comments 

// Reserve inventory

// Question:- Write brief reflection on learning 
// I realized there are few comments which should be there in order to find them and improve them for future. 
// Here the TODO comment helps in finding the issue and resolving them in future, therefore it acts like a bookmark.
// The 'Reserve inventory' and 'Payment failed, release inventory' comment reflects a business-critical step and clarifies why this happens before payment. It explains workflow and not syntax.
// Rest comments are not good and can be removed.