

let products = {
  101: {
    name: "Wooden chair",
    price: " ₹  1,999",
    image: "image/chair.webp",
    desc: "Comfortable wooden chair ,perfect for living room"
  },
  102: {
    name: "comfort sofa",
    price: " ₹ 3,499", 
    image: "image/sofa1.webp",
    desc: "Stylish and comfortable sofa ,Strong, durable, and stylish design"
  },

 103: {
    name: "table",
    price:"₹  7,999",
    image: "image/table1.jpg",
    desc: "Comfortable wooden chair"
  },
  104: {
    name: "wooden sofa",
    price: " ₹ 9,499", 
    image: "image/wsofa1.webp",
    desc: "Stylish sofa"
  },

105: {
    name: "Bed",
    price:"₹ 15,499",
    image: "image/b1.jpg",
    desc: "Strong, durable, and stylish design"
  
  },
  106: {
    name: "sofa",
    price: " ₹ 8,499", 
    image: "image/s3.webp",
    desc: "Stylish sofa"
  },

107: {
    name: "study table",
    price:"₹ 9,999",
    image: "image/sd1.webp",
    desc: "Comfortable wooden study table"
  },
  108: {
    name: "wooden sofa",
    price: " ₹ 10,999", 
    image: "image/s4.jpg",
    desc: "Stylish wooden sofa"
  },


109: {
    name: "office chair",
    price:"₹ 8,499",
    image: "image/of1.webp",
    desc: "Comfortable office chair"
  },
  110: {
    name: "sofa",
    price: " ₹ 9,499", 
    image: "image/s1.jpg",
    desc: "Stylish sofa"
  }}




  // SHOW PRODUCT
  document.getElementById("name").innerText = product.name;
  document.getElementById("price").innerText = "₹ " + product.price;
  document.getElementById("desc").innerText = product.desc;
  document.getElementById("img").src = product.image;




/* =========================
   SEARCH SYSTEM
========================= */

function searchProduct() {
  const input = document.getElementById("search").value.toLowerCase();
  const products = document.querySelectorAll(".product");

  products.forEach(product => {
    const title = product.querySelector("h3").innerText.toLowerCase();

    if (title.includes(input)) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
}


/* =========================
   CATEGORY FILTER SYSTEM
========================= */

function filterCategory(category) {
  const products = document.querySelectorAll(".product");

  products.forEach(product => {
    const title = product.querySelector("h3").innerText.toLowerCase();

    if (title.includes(category)) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
}


/* =========================
   SHOW ALL PRODUCTS
========================= */

function showAll() {
  const products = document.querySelectorAll(".product");

  products.forEach(product => {
    product.style.display = "block";
  });

  // clear search input
  document.getElementById("search").value = "";
}



































