let cart = [];

let products = [
{id:1,name:"Kemeja",price:120.000,img:"https://down-id.img.susercontent.com/file/id-11134207-7rbk5-m9ybkxv6fxb210"},
{id:2,name:"Spatu",price:650.000,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRy6RfhUpJcu0WShuOZnpvUwjvMb__f3crkmA&s"},
{id:3,name:"Hoodie",price:250.000,img:"https://www.footlocker.id/media/catalog/product/0/1/01-FANATICS-AYAHDNBXA-NBXMO54B0501-Black.jpg?width=300&height=300&quality=80&fit=cover"},
{id:4,name:"Jaket",price:300.000,img:"https://bimg.akulaku.net/goods/spu/fc4424b63f07442ebe3273f0e1a441104179.jpg?w=726&q=80&fit=1"},
{id:5,name:"Kaos",price:90.000,img:"https://down-id.img.susercontent.com/file/id-11134207-7rbk4-ma5rsow7zyff72"},
{id:6,name:"Celana",price:200.000,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPga39jrNal2iT2aOBgJNUFuEREHNWz1sgVQ&s"},
];

/* INIT */
window.onload=()=>{
document.getElementById("loader").style.display="none";
loadProducts();
loadGallery();
startSlider();
};

/* PAGE */
function showPage(id){
document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
document.getElementById(id).classList.add("active");
}

/* PRODUCTS */
function loadProducts(){
let html="";
products.forEach(p=>{
html+=`
<div class="card">
<img src="${p.img}">
<h3>${p.name}</h3>
<p>Rp ${p.price}</p>
<button onclick="addCart(${p.id})">Tambah</button>
<button onclick="favorite('${p.name}')">❤️</button>
</div>`;
});
document.getElementById("products").innerHTML=html;
}

/* CART */
function addCart(id){
let item=products.find(p=>p.id===id);
cart.push(item);
updateCart();
toast("Ditambahkan");
}

function updateCart(){
document.getElementById("cartCount").innerText=cart.length;

let html="";
let total=0;

cart.forEach((c,i)=>{
total+=c.price;
html+=`
<p>${c.name} - Rp ${c.price}
<button onclick="removeCart(${i})">x</button>
</p>`;
});

document.getElementById("cartItems").innerHTML=html;
document.getElementById("total").innerText=total;
}

function removeCart(i){
cart.splice(i,1);
updateCart();
}

/* CHECKOUT (FIX: barang hilang) */
function checkout(){
if(cart.length===0)return toast("Kosong");

cart=[];
updateCart();
closeCart();
toast("Checkout sukses");
}

/* SEARCH */
function searchProduct(){
let val=document.getElementById("search").value.toLowerCase();
let f=products.filter(p=>p.name.toLowerCase().includes(val));

let html="";
f.forEach(p=>{
html+=`
<div class="card">
<img src="${p.img}">
<h3>${p.name}</h3>
<p>Rp ${p.price}</p>
<button onclick="addCart(${p.id})">Tambah</button>
</div>`;
});
document.getElementById("products").innerHTML=html;
}

/* FAVORITE */
function favorite(n){
toast(n+" wishlist");
}

/* GALLERY */
function loadGallery(){
let g=document.getElementById("galleryGrid");
products.forEach(p=>{
g.innerHTML+=`<img src="${p.img}" onclick="openImg(this.src)">`;
});
}

/* CART */
function toggleCart(){
document.getElementById("cart").classList.toggle("active");
}
function closeCart(){
document.getElementById("cart").classList.remove("active");
}

/* MODAL */
function openImg(src){
document.getElementById("modal").style.display="flex";
document.getElementById("modalImg").src=src;
}
function closeImg(){
document.getElementById("modal").style.display="none";
}

/* DARK MODE */
function darkMode(){
document.body.classList.toggle("dark");
}

/* SIDEBAR */
function toggleSidebar(){
document.getElementById("sidebar").classList.toggle("active");
}

/* TOAST */
function toast(msg){
let t=document.getElementById("toast");
t.innerText=msg;
t.style.display="block";
setTimeout(()=>t.style.display="none",2000);
}

/* SLIDER */
function startSlider(){
let i=0;
setInterval(()=>{
i=(i+1)%products.length;
document.getElementById("slide").src=products[i].img;
},3000);
}
/* PROFILE */
function toggleProfile(){
document.getElementById("profileMenu")
.classList.toggle("active");
}

function saveProfile(){

let name = document.getElementById("username").value;
let bio = document.getElementById("bio").value;

localStorage.setItem("profileName", name);
localStorage.setItem("profileBio", bio);

toast("Profil disimpan");
}

/* LOAD PROFILE */
window.addEventListener("load", ()=>{

let savedName = localStorage.getItem("profileName");
let savedBio = localStorage.getItem("profileBio");

if(savedName){
document.getElementById("username").value = savedName;
}

if(savedBio){
document.getElementById("bio").value = savedBio;
}

});