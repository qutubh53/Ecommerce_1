import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom"
import Buttons from "../Components/Buttons";
import { IoCartOutline } from "react-icons/io5";
import { useCart } from "../Context/CartContext";
import { MdArrowBackIos } from "react-icons/md";

const ProductsByCategory = () => {
  const [catData, setCatData] = useState([]);
  const {addToCart} = useCart();
  const params = useParams();
  const navigate = useNavigate();

  const categoryProduct = async () => {
    try {
      const res = await axios.get(`https://fakestoreapi.com/products/category/${params.category}`)
      setCatData(res.data);      
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(()=>{
    categoryProduct();
  },[])

  return (
    <div className="max-w-6xl mx-auto py-10 px-8 lg:px-0">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-7">
        <h1 className="text-3xl font-semibold mb-6 sm:mb-0">Products by Category - <span className="capitalize">{params.category}</span></h1>
        <Buttons btnText='Back' btnIconLeft={<MdArrowBackIos />} btnClass="flex items-center px-4 py-1.5" onBtnClick={()=>{navigate('/')}} />
      </div>

      {catData?.map((item,index)=>{        
        return(
          <div key={index} className="bg-gray-100 flex flex-col sm:flex-row items-center mb-2 p-6 sm:p-3 rounded-md gap-6">
            <div className="bg-white rounded-md flex-[0_0_240px] h-60 p-4 flex justify-center cursor-pointer" onClick={()=>navigate(`/products/${item.id}`)}>
              <img src={item.image} alt={item.title} />
            </div>
            <div className="flex-1">
              <h2 className='text-2xl font-bold mb-3 cursor-pointer hover:text-emerald-700' onClick={()=>navigate(`/products/${item.id}`)}>{item.title}</h2>
              <div className="font-semibold text-lg mb-2">$<span className="text-4xl align-middle">{item.price}</span> (5% off)</div>
              <p className="mb-3">FREE delivery Fri, 18 Apr <br/>Or fastest delivery Tommorrow, 17 Apr</p>
              <Buttons 
                btnIconLeft={<IoCartOutline className="text-2xl" />}
                btnClass='px-4 py-2 flex gap-2 items-center justify-center shadow-md'
                btnText={'Add to Cart'}
                onBtnClick={()=> addToCart(item)}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default ProductsByCategory