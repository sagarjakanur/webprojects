function getParam(name){
  const url = new URL(window.location.href);
  return url.searchParams.get(name);
}

function formatCurrency(cents){
  return new Intl.NumberFormat(undefined,{style:'currency',currency:'USD'}).format(cents/100);
}

function productCardHTML(p){
  return `
  <div class="card product-card">
    <a class="thumb" href="product.html?id=${p.id}"><img src="${p.thumb}" alt="${p.name}"></a>
    <h3><a class="link" href="product.html?id=${p.id}">${p.name}</a></h3>
    <div class="muted small">${p.category}</div>
    <div class="price">${formatCurrency(p.price)}</div>
    <button class="btn" onclick="addItemToCart(${p.id},1);renderCartBadge();">Add to cart</button>
  </div>`;
}

function renderCartBadge(){
  const el = document.getElementById('cart-count');
  if(!el) return;
  const cart = getCart();
  el.textContent = String(cart.items.reduce((n,i)=>n+i.quantity,0));
}

