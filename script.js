let cart={};
function addToCart(name,price){
if(!cart[name]) cart[name]={price:price,qty:0};
cart[name].qty++;
renderCart();
}
function renderCart(){
const list=document.getElementById('cartList');
list.innerHTML='';
let total=0;
let count=0;
for(let item in cart){
const li=document.createElement('li');
li.innerHTML=`${item} (${cart[item].price} so'm)
<div class='qty'>
<button onclick=\"changeQty('${item}',-1)\">-</button>
<span>${cart[item].qty}</span>
<button onclick=\"changeQty('${item}',1)\">+</button>
</div>`;
list.appendChild(li);
total+=cart[item].price*cart[item].qty;
count+=cart[item].qty;
}
document.getElementById('total').textContent=total;
document.getElementById('cartCount').textContent=count;
}
function changeQty(name,delta){
cart[name].qty+=delta;
if(cart[name].qty<=0) delete cart[name];
renderCart();
}
const toggle=document.getElementById('themeToggle');
if(toggle){
toggle.onclick=()=>{
document.body.classList.toggle('dark');
toggle.textContent=document.body.classList.contains('dark')?'☀️':'🌙';
};
}


function clearCart(){cart={};renderCart();}