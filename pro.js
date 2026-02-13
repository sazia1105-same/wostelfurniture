
let products = {
  101: {
    name: "Wooden Chair",
    price:  1999,
    image: "image/chair.webp",
    desc: "Comfortable wooden chair, perfect for living room"
  },

102: {
    name: "comfort sofa",
    price:   3499, 
    image: "image/sofa1.webp",
    desc: "Stylish and comfortable sofa ,Strong, durable, and stylish design"
  },

 103: {
    name: "table",
    price: 7999,
    image: "image/table1.jpg",
    desc: "Comfortable wooden chair"
  },
  104: {
    name: "wooden sofa",
    price:   9499, 
    image: "image/wsofa1.webp",
    desc: "Stylish sofa"
  },

105: {
    name: "Bed",
    price:  15499,
    image: "image/b1.jpg",
    desc: "Strong, durable, and stylish design"
  
  },
  106: {
    name: "sofa",
    price:  8499, 
    image: "image/s3.webp",
    desc: "Stylish sofa"
  },

107: {
    name: "study table",
    price:  9999,
    image: "image/sd1.webp",
    desc: "Comfortable wooden study table"
  },
  108: {
    name: "wooden sofa",
    price: 10999, 
    image: "image/s4.jpg",
    desc: "Stylish wooden sofa"
  },


109: {
    name: "office chair",
    price: 8499,
    image: "image/of1.webp",
    desc: "Comfortable office chair"
  },
  110: {
    name: "sofa",
    price:  9499, 
    image: "image/s1.jpg",
    desc: "Stylish sofa"
  },

111: {
    name: "wardrobe",
    price:  15499, 
    image: "image/war1.jpg",
    desc: "Stylish wardrobe"
  },

112: {
    name: "bed",
    price:  18999, 
    image: "image/bed1.jpg",
    desc: "comfort bed"
  },

113: {
    name: "table",
    price:  9499, 
    image: "image/table3.jpg",
    desc: "Stylish table"
  },

114: {
    name: "chair",
    price:  2499, 
    image: "image/chair3.webp",
    desc: " modern Stylish chair"
  },

115: {
    name: "waedrobe",
    price:  10499, 
    image: "image/war2.jpg",
    desc: "Stylish wardrobe"
  },

116: {
    name: "bed",
    price:  22499, 
    image: "image/bed2.jpg",
    desc: "Stylish bed"
  },

117: {
    name: "chair",
    price:  3499, 
    image: "image/chair4.webp",
    desc: "Stylish chair"
  },

118: {
    name: "table",
    price:  5499, 
    image: "image/table4.jpg",
    desc: "Stylish table"
  },

119: {
    name: "bed",
    price:  18499, 
    image: "image/bed3.png",
    desc: "comfort bed"
  },

120: {
    name: "wardrobe",
    price:  16499, 
    image: "image/war3.jpg",
    desc: "Stylish wardrobe"
  },

121: {
    name: "chair",
    price:  4499, 
    image: "image/chair5.jpg",
    desc: "modern chair"
  },

122: {
    name: "wardrobe",
    price:  14499, 
    image: "image/war5.webp",
    desc: "Stylish wardrobe"
  },

123: {
    name: "bed",
    price:  17499, 
    image: "image/bed4.jpg",
    desc: "Comfort Stylish bed"
  },

124: {
    name: "wardrobe",
    price:  15499, 
    image: "image/war4.jpg",
    desc: "Stylish wardrobe"
  },


125: {
    name: "table",
    price:  3499, 
    image: "image/table5.jpg",
    desc: "Comfort Stylish table"
  }




};


let materialTypes={
Wood:["Teak Wood","Rose Wood","Plywood","Oak Wood"],
Steel:["Stainless Steel","Mild Steel","Carbon Steel","Alloy Steel"]
};

document.addEventListener("DOMContentLoaded",()=>{

let params=new URLSearchParams(window.location.search);
let id=params.get("id");
let product=products[id];

document.getElementById("name").innerText=product.name;
document.getElementById("price").innerText="₹ "+product.price;
document.getElementById("desc").innerText=product.desc;
document.getElementById("img").src=product.image;

document.getElementById("material").addEventListener("change",function(){

let typeSelect=document.getElementById("type");
typeSelect.innerHTML='<option value="">-- Select Type --</option>';

let selected=this.value;

if(materialTypes[selected]){
materialTypes[selected].forEach(t=>{
let opt=document.createElement("option");
opt.value=t;
opt.textContent=t;
typeSelect.appendChild(opt);
});
}

});

document.getElementById("addCart").addEventListener("click",()=>{
addToCart(product);
});

});

function addToCart(product){

let material=document.getElementById("material").value;
let type=document.getElementById("type").value;

if(material===""||type===""){
alert("Please select material and type");
return;
}

let cart=JSON.parse(localStorage.getItem("cart"))||[];

cart.push({
name:product.name,
price:product.price,
image:product.image,
material:material,
type:type,
qty:1
});

localStorage.setItem("cart",JSON.stringify(cart));
window.location.href="cart.html";
}
