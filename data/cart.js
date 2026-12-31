export const cart = [];

 export function add_to_cart(productId)
{

  const cartQuantityValue = Number(document.querySelector(`.js-quantity-selector-${productId}`).value);

    let machingItem;

  cart.forEach((item) => 
  {
    if(productId === item.productId){
      machingItem = item;
    }
  })

  if(machingItem)
  {
    machingItem.quantity += cartQuantityValue;
  }
  else
  {
    cart.push(
      {
        productId : productId,
        quantity: cartQuantityValue
      }
    )
  }

  let cartQuantity = 0;

  cart.forEach((item) => 
  {
    cartQuantity += item.quantity;
  })

  document.querySelector(".js-cart-quantity").innerHTML = cartQuantity;

}