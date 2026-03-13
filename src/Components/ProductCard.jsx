import { IoCartOutline } from "react-icons/io5";
import Buttons from "./Buttons";
import { useNavigate } from "react-router-dom";
import { useCart } from "../Context/CartContext";

const ProductCard = ({prod}) => {
  const navigate = useNavigate();
  const {addToCart} = useCart();
  
  return (
    <div className="bg-white shadow-md rounded-lg p-4 transition-all hover:scale-105">
      <img 
        src={prod.image} 
        alt={prod.title} 
        className="max-w-full aspect-square object-contain pb-4 cursor-pointer" 
        onClick={()=> navigate(`/products/${prod.id}`)}
      />
      <h4 className="text-2xl sm:text-lg font-medium line-clamp-2 sm:min-h-14 mb-2 cursor-pointer" title={prod.title} onClick={()=> navigate(`/products/${prod.id}`)}>{prod.title}</h4>
      <span className="flex text-lg font-bold my-5 sm:mt-0 sm:mb-2">${prod.price}</span>
      <Buttons 
        btnIconLeft={<IoCartOutline className="text-2xl" />} 
        btnClass='min-w-full p-3 flex gap-2 items-center justify-center shadow-md'
        btnText={'Add to Cart'}
        onBtnClick={()=> addToCart(prod)} 
      />
    </div>
  )
}

export default ProductCard