let order = JSON.parse(localStorage.getItem("lastOrder")) || null;
let box = document.getElementById("order-summary");

if(!order){
  box.innerHTML = "<p style='text-align:center;margin-top:50px;font-size:20px'>No order found</p>";
}else{
  box.innerHTML = `
    <div class="product-image">
      <img src="${order.image}" alt="${order.product}">
    </div>
    <div class="product-details">
      <h2>${order.product}</h2>
      <p>Quantity: ${order.qty}</p>
      <p>Price per item: ₹${order.price}</p>
      <h3>Total: ₹${order.total}</h3>

      <h3>Buyer Details</h3>
      <p>Name: ${order.buyerName}</p>
      <p>Phone: ${order.buyerPhone}</p>
      <p>Address: ${order.buyerAddress}</p>
      ${order.buyerEmail? `<p>Email: ${order.buyerEmail}</p>` : ""}
      <p>Payment Method: ${order.payment}</p>

      <p style="margin-top:15px;color:green;font-weight:bold;">Your order has been successfully placed ✅</p>
      <button class="buy-btn" onclick="goHome()">Go to Home</button>
    </div>
  `;
}

function goHome(){
  localStorage.removeItem("lastOrder");
  localStorage.removeItem("buyNowItem"); // just to be safe
  window.location.href = "index.html";
}
