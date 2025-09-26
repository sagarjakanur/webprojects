const CART_KEY = 'shopco_cart_v1';

function getCart(){
  try{
    const raw = localStorage.getItem(CART_KEY);
    if(!raw) return { items: [] };
    const parsed = JSON.parse(raw);
    if(!parsed || !Array.isArray(parsed.items)) return { items: [] };
    return { items: parsed.items };
  }catch(e){
    return { items: [] };
  }
}

function setCart(cart){
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function addItemToCart(productId, quantity){
  const cart = getCart();
  const existing = cart.items.find(i => i.productId === productId);
  if(existing){
    existing.quantity += quantity;
  }else{
    cart.items.push({ productId, quantity });
  }
  setCart(cart);
}

function updateItemQuantity(productId, quantity){
  const cart = getCart();
  const item = cart.items.find(i => i.productId === productId);
  if(item){
    item.quantity = Math.max(1, quantity);
    setCart(cart);
  }
}

function removeItemFromCart(productId){
  const cart = getCart();
  cart.items = cart.items.filter(i => i.productId !== productId);
  setCart(cart);
}

function clearCart(){
  setCart({ items: [] });
}

function getCartTotals(){
  const cart = getCart();
  let subtotal = 0;
  let count = 0;
  for(const item of cart.items){
    const product = PRODUCTS.find(p => p.id === item.productId);
    if(!product) continue;
    subtotal += product.price * item.quantity;
    count += item.quantity;
  }
  return { subtotal, count };
}

