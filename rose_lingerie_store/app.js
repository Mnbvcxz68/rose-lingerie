const fa = n => new Intl.NumberFormat("fa-IR").format(n);
const extraKey="roseExtraProducts", cartKey="roseCart";
let extras=JSON.parse(localStorage.getItem(extraKey)||"[]"), cart=JSON.parse(localStorage.getItem(cartKey)||"[]"), active="همه";
const products=()=>[...defaultProducts,...extras];
const grid=document.getElementById("productGrid");
function renderProducts(){const list=products().filter(p=>active==="همه"||p.category===active);grid.innerHTML=list.map(p=>`<article class="product-card"><div class="product-image"><img src="${p.image}" alt="${p.name}" onerror="this.src='images/product-1.svg'"><span class="product-heart">♡</span></div><div class="product-info"><div><h3>${p.name}</h3><small>${p.category}</small></div><b>${fa(p.price)} <small>تومان</small></b></div><p>${p.description||""}</p><button class="add-button" data-id="${p.id}">افزودن به سبد <span>＋</span></button></article>`).join("")||'<p>در این دسته محصولی وجود ندارد.</p>';}
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("button[data-category]");if(!b)return;active=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});
grid.addEventListener("click",e=>{const b=e.target.closest("[data-id]");if(!b)return;const p=products().find(x=>String(x.id)===b.dataset.id);if(p){cart.push({...p});localStorage.setItem(cartKey,JSON.stringify(cart));renderCart();toast("محصول به سبد خرید اضافه شد ♡");}});
const drawer=document.getElementById("cartDrawer"),overlay=document.getElementById("overlay");
function toggleCart(show){drawer.classList.toggle("open",show);overlay.classList.toggle("show",show);drawer.setAttribute("aria-hidden",String(!show));}
document.getElementById("cartButton").onclick=()=>toggleCart(true);document.getElementById("closeCart").onclick=()=>toggleCart(false);overlay.onclick=()=>toggleCart(false);
function renderCart(){document.getElementById("cartCount").textContent=fa(cart.length);document.getElementById("cartItems").innerHTML=cart.length?cart.map((p,i)=>`<div class="cart-line"><img src="${p.image}" alt=""><div><b>${p.name}</b><small>${fa(p.price)} تومان</small></div><button data-remove="${i}">حذف</button></div>`).join(""):'<p class="empty-cart">سبد خریدت هنوز خالیه ♡</p>';document.getElementById("cartTotal").textContent=fa(cart.reduce((s,p)=>s+p.price,0))+" تومان";}
document.getElementById("cartItems").onclick=e=>{const b=e.target.closest("[data-remove]");if(!b)return;cart.splice(+b.dataset.remove,1);localStorage.setItem(cartKey,JSON.stringify(cart));renderCart();};
document.getElementById("checkoutButton").onclick=()=>toast("برای نهایی‌کردن سفارش، شماره تماس و درگاه پرداخت فروشگاه را به سایت متصل کن.");
let toastTimer;function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("visible");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("visible"),2600);}
renderProducts();renderCart();