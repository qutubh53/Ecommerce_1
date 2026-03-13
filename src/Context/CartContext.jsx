import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

export const cartContext = createContext();

export const CartProvider = ({children}) => {
  const [cartProduct, setCartProduct] = useState(()=> {
    const savedCartItems = localStorage.getItem('cartItem');
    return savedCartItems ? JSON.parse(savedCartItems) : [];
  });
  const [singleProCartQty, SetSingleProCartQty] = useState();
  
  /* Add Products into the Cart */
  const addToCart = (product) => {
    const checkDup = cartProduct?.some((cartItem) => cartItem.id === product.id)
    if(checkDup) {
      const updateQtyProduct = cartProduct.map((item) => {
        return item.id === product.id ? {...item, quantity: item.quantity + 1} : item;
      })
      setCartProduct(updateQtyProduct);
      SetSingleProCartQty({...product, quantity: product.quantity + 1});
      toast.success("Quantity increased in the cart")
    }
    else {
      setCartProduct([...cartProduct, {...product, quantity: 1}]);
      SetSingleProCartQty({...product, quantity: 1})
      toast.success("Item added to the cart")
    }
  }

  /* Change Cart product Quantity */
  const changeQty = (prodItem,qtyBtn) => {
    if(qtyBtn === 'increase'){
      const increaseQty = cartProduct.map((item)=> item.id === prodItem.id ? {...item, quantity: item.quantity + 1} : item)
      setCartProduct(increaseQty)
      SetSingleProCartQty(prev=>prev + 1)
      toast.success("Quantity increased in the cart")
    }
    if(qtyBtn === 'decrease'){
      const decreaseQty = cartProduct.map((item)=> item.id === prodItem.id ? {...item, quantity: item.quantity - 1} : item)
      setCartProduct(decreaseQty)
      SetSingleProCartQty(prev=>prev - 1)

      if(prodItem.quantity <= 1 ) {
        const deleteItem = cartProduct.filter((item)=> prodItem.id !== item.id)
        setCartProduct(deleteItem)
        toast.success("Item removed from the cart")
      }
      else {
        toast.success("Quantity decreased in the cart")
      }
    }
  }

  /* Delete Cart Product */
  const deleteProduct = (prodItem) => {
    const deleteFilter = cartProduct.filter((item)=>item.id !== prodItem.id);
    setCartProduct(deleteFilter);
    toast.success("Item removed from the cart")
  }
  
  /* Calculate Product Price */
  const cartItemPrice = cartProduct?.reduce((accPrice, itemPrice)=>{
    accPrice = Math.ceil(accPrice + (itemPrice.price * itemPrice.quantity));
    return accPrice
  }, 0)

  /* Apply Promo Code */
  const promoCodes = ['INDIA1', 'INDIA2', 'INDIA3']
  const [promoInput, setPromoInput] = useState('');
  const [promoDiscount, setPromoDiscount] = useState(0)
  const [inputMsg, setInputMsg] = useState('');

  const applyPromo = () => {
    const promoMatch = promoCodes.some((promo)=> promo === promoInput);

    if(promoMatch){
      setInputMsg('success');
    }
    else if(promoInput.trim() === ''){
      setInputMsg('empty');
    }
    else {
      setInputMsg('reject');
    }
  }
  
  useEffect(()=>{
    localStorage.setItem('cartItem', JSON.stringify(cartProduct))
  },[cartProduct])

  return (
    <cartContext.Provider value={{addToCart, cartProduct, setCartProduct, deleteProduct, cartItemPrice, promoInput, setPromoInput, applyPromo, promoDiscount, setPromoDiscount, inputMsg, setInputMsg, changeQty, singleProCartQty}}>
      {children}
    </cartContext.Provider>
  )
} 

export const useCart = () =>{
  return useContext(cartContext);
}