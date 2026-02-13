let item = JSON.parse(localStorage.getItem("buyNowItem")) || [];
if(item.length === 0){
  document.body.innerHTML = "<p style='text-align:center;margin-top:50px;font-size:20px'>No product selected</p>";
}else{
  let product = item[0];
  let price = Number(product.price.toString().replace(/[^0-9]/g,""));
  let qty = product.qty || 1;

  const img = document.getElementById("product-img");
  const nameEl = document.getElementById("product-name");
  const descEl = document.getElementById("product-desc");
  const priceEl = document.getElementById("product-price");
  const qtyEl = document.getElementById("product-qty");
  const totalEl = document.getElementById("product-total");
  const paymentInfo = document.getElementById("payment-info");

  img.src = product.image;
  nameEl.innerText = product.name;
  descEl.innerText = product.desc || "Premium quality furniture product";
  priceEl.innerText = price;
  qtyEl.innerText = qty;

  function updateTotal(){
    let total = price * qty;
    totalEl.innerText = total;

    let paymentType = document.querySelector('input[name="payment"]:checked').value;
    if(paymentType === "Cash on Delivery"){
      paymentInfo.innerText = "Online Payment: ₹0 (Pay on delivery)";
    } else {
      paymentInfo.innerText = "Online Payment: ₹" + total + " (Pay now)";
    }
  }

  updateTotal();

  // Quantity controls
  document.getElementById("increase").onclick = ()=>{
    qty++;
    qtyEl.innerText = qty;
    updateTotal();
  }

  document.getElementById("decrease").onclick = ()=>{
    if(qty>1) qty--;
    qtyEl.innerText = qty;
    updateTotal();
  }

  // Payment option change
  document.querySelectorAll('input[name="payment"]').forEach(radio=>{
    radio.onchange = updateTotal;
  });

  // Buyer Form submission
  document.getElementById("buyer-form").onsubmit = (e)=>{
    e.preventDefault();

    let buyerName = document.getElementById("buyer-name").value.trim();
    let buyerPhone = document.getElementById("buyer-phone").value.trim();
    let buyerAddress = document.getElementById("buyer-address").value.trim();
    let buyerEmail = document.getElementById("buyer-email").value.trim();
    let payment = document.querySelector('input[name="payment"]:checked').value;

    if(!buyerName || !buyerPhone || !buyerAddress){
      alert("Please fill all required details!");
      return;
    }

    // Simulate online payment
    if(payment === "Online Payment"){
      let confirmPayment = confirm("Proceed to pay ₹" + (price*qty) + " online?");
      if(!confirmPayment){
        alert("Payment cancelled!");
        return;
      }
      alert("Payment Successful! ✅");
    }

    // Save order details
    let orderDetails = {
      product: product.name,
      image: product.image,
      qty: qty,
      price: price,
      total: price*qty,
      buyerName,
      buyerPhone,
      buyerAddress,
      buyerEmail,
      payment
    };

    localStorage.setItem("lastOrder", JSON.stringify(orderDetails));

    // Redirect to order confirmation page
    window.location.href = "order.html";
  }

  // Remove from Buy Now page only
  document.getElementById("remove-item").onclick = ()=>{
    localStorage.removeItem("buyNowItem");
    document.body.innerHTML = "<p style='text-align:center;margin-top:50px;font-size:20px'>Product removed from this page</p>";
  }
}
