// المنتجات
let products = [
  { id: 1, name: "iPhone 17 Pro Max", category: "mobiles", price: 1200, image: "https://picsum.photos/seed/iphone/300/300", description: "أحدث إصدار iPhone" },
  { id: 2, name: "Samsung Galaxy", category: "mobiles", price: 1100, image: "https://picsum.photos/seed/samsung/300/300", description: "هاتف Samsung قوي" },
  { id: 3, name: "Pixel Phone", category: "mobiles", price: 1000, image: "https://picsum.photos/seed/pixel/300/300", description: "هاتف Pixel متطور" },
  { id: 4, name: "Wireless Earbuds", category: "accessories", price: 100, image: "https://picsum.photos/seed/earbuds/300/300", description: "سماعات لاسلكية ممتازة" },
  { id: 5, name: "Power Bank", category: "accessories", price: 50, image: "https://picsum.photos/seed/powerbank/300/300", description: "شاحن متنقل عالي السعة" },
  { id: 6, name: "Phone Case", category: "accessories", price: 40, image: "https://picsum.photos/seed/phonecase/300/300", description: "غطاء حماية جميل" },
  { id: 7, name: "Charger", category: "accessories", price: 30, image: "https://picsum.photos/seed/charger/300/300", description: "شاحن جداري سريع" }
];




// تحميل المنتجات
const productsContainer = document.getElementById('products-container');
function loadProducts(list=products){
    productsContainer.innerHTML="";
    list.forEach(product=>{
        productsContainer.innerHTML+=`
        <div class="product-card">
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <p>السعر: $${product.price}</p>
        <button onclick="addToCart(${product.id})">أضف للعربة</button>
        </div>`;
    });
    revealProductsOnScroll();
}

// Fade-in عند Scroll
function revealProductsOnScroll(){
    document.querySelectorAll('.product-card').forEach(card=>{
        if(card.getBoundingClientRect().top < window.innerHeight - 50) card.classList.add('visible');
    });
}
window.addEventListener('scroll',revealProductsOnScroll);

// Cart
let cart = JSON.parse(localStorage.getItem('cart')) || [];
function displayCart(){
    const container = document.getElementById('cart-container');
    const totalEl = document.getElementById('cart-total');
    container.innerHTML="";
    let total=0;
    cart.forEach(item=>{
        total+=item.price*item.qty;
        container.innerHTML+=`<div class="cart-item"><h4>${item.name}</h4><p>السعر:$${item.price}</p><p>الكمية: <button onclick="updateQty(${item.id},${item.qty-1})">-</button> ${item.qty} <button onclick="updateQty(${item.id},${item.qty+1})">+</button></p></div>`;
    });
    totalEl.textContent=`الإجمالي: $${total}`;
}
function addToCart(id){
    const p = products.find(p=>p.id===id);
    const c = cart.find(c=>c.id===id);
    if(c) c.qty++; else cart.push({...p,qty:1});
    localStorage.setItem('cart',JSON.stringify(cart));
    displayCart();
}
function updateQty(id,qty){
    const item = cart.find(c=>c.id===id);
    if(qty<=0) cart=cart.filter(c=>c.id!==id); else item.qty=qty;
    localStorage.setItem('cart',JSON.stringify(cart));
    displayCart();
}
function clearCart(){cart=[]; localStorage.setItem('cart',JSON.stringify(cart)); displayCart();}

// Initialize
window.addEventListener('load',()=>{
    loadProducts();
    displayCart();
});
