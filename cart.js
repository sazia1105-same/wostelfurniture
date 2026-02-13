let cart = JSON.parse(localStorage.getItem("cart")) || [];
let container = document.getElementById("cart-container");
let totalBox = document.getElementById("total");

// Render Cart
function renderCart(){
  container.innerHTML="";
  let total=0;

  if(cart.length===0){
    container.innerHTML="<p class='empty'>Your cart is empty</p>";
    totalBox.innerText="₹ 0";
    return;
  }

  cart.forEach((item,i)=>{
    let price = Number(item.price.toString().replace(/[^0-9]/g,""));
    let itemTotal = price * item.qty;
    total += itemTotal;

    container.innerHTML += `
      <div class="cart-item">
        <img src="${item.image}">
        <div class="cart-info">
          <h3>${item.name}</h3>
          <p class="desc">${item.desc || "Premium quality furniture product"}</p>
          <p>Price: ₹${price}</p>

          <div class="qty-box">
            <button onclick="decrease(${i})">-</button>
            <span>${item.qty}</span>
            <button onclick="increase(${i})">+</button>
          </div>

          <p class="item-total">Item Total: ₹${itemTotal}</p>

          
          <!-- Buy Now button -->
          <button class="buy-now-btn" onclick="buyNow(${i})">Buy Now</button>
        </div>

        <button class="remove-btn" onclick="removeItem(${i})">Remove</button>
      </div>
    `;
  });

  totalBox.innerText = "₹ " + total;
}

// Increase qty
function increase(i){
  cart[i].qty++;
  update();
}

// Decrease qty
function decrease(i){
  if(cart[i].qty>1) cart[i].qty--;
  update();
}

// Remove item
function removeItem(i){
  cart.splice(i,1);
  update();
}

// Add to cart button inside cart
function addToCartFromCart(i){
  cart[i].qty++;
  update();
}

// Buy Now function (redirect to buy page)
function buyNow(i){
  localStorage.setItem("buyNowItem", JSON.stringify([cart[i]])); // only clicked product
  window.location.href = "buy.html";
}

// Update cart
function update(){
  localStorage.setItem("cart",JSON.stringify(cart));
  renderCart();
}

renderCart();
