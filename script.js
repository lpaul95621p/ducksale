document.addEventListener('DOMContentLoaded', () => {
    // Pricing constants
    const PRICE_PER_DUCK = 400; // ₹400 per piece
    const DELIVERY_CHARGE_PER_KM = 10; // ₹10 per km
    const WHATSAPP_NUMBER = "919745324889"; // +919745324889

    // Element references
    const qtyInput = document.getElementById('duck-quantity');
    const distanceInput = document.getElementById('delivery-distance');
    
    const ducksCostSpan = document.getElementById('ducks-cost');
    const deliveryCostSpan = document.getElementById('delivery-cost');
    const grandTotalSpan = document.getElementById('grand-total');
    
    const orderBtn = document.getElementById('order-btn');

    // Calculate details and update UI
    function calculateTotal() {
        let quantity = parseInt(qtyInput.value) || 0;
        let distance = parseInt(distanceInput.value) || 0;

        // Ensure non-negative inputs
        if (quantity < 0) { quantity = 0; qtyInput.value = 0; }
        if (distance < 0) { distance = 0; distanceInput.value = 0; }

        const ducksTotal = quantity * PRICE_PER_DUCK;
        const deliveryTotal = distance * DELIVERY_CHARGE_PER_KM;
        const grandTotal = ducksTotal + deliveryTotal;

        // Update DOM
        ducksCostSpan.textContent = `₹${ducksTotal}`;
        deliveryCostSpan.textContent = `₹${deliveryTotal}`;
        grandTotalSpan.textContent = `₹${grandTotal}`;

        return {
            quantity,
            distance,
            ducksTotal,
            deliveryTotal,
            grandTotal
        };
    }

    // Input listeners
    qtyInput.addEventListener('input', calculateTotal);
    distanceInput.addEventListener('input', calculateTotal);

    // Launch WhatsApp on click
    orderBtn.addEventListener('click', () => {
        const orderDetails = calculateTotal();
        
        if (orderDetails.quantity <= 0) {
            alert("Please enter a valid quantity to order.");
            return;
        }

        const messageText = `Hello! I would like to order Kuttandan ducks.\n\n*Order Details:*\n- Quantity: ${orderDetails.quantity} pieces\n- Distance: ${orderDetails.distance} km\n\n*Cost Breakdown:*\n- Ducks: ₹${orderDetails.ducksTotal}\n- Delivery: ₹${orderDetails.deliveryTotal}\n*Total Price: ₹${orderDetails.grandTotal}*\n\nPlease confirm my order.`;
        
        // Encode message for URL
        const encodedMessage = encodeURIComponent(messageText);
        
        // WhatsApp API URL scheme
        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
        
        // Open WhatsApp in a new tab or trigger app
        window.open(whatsappUrl, '_blank');
    });

    // Initialize initial values
    calculateTotal();
});
