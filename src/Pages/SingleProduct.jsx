import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import Breadcrumb from "../Components/Breadcrumb";
import Rating from "react-rating";
import { FaStar } from "react-icons/fa";
import Buttons from '../Components/Buttons'
import { IoCartOutline } from "react-icons/io5";
import LoaderImg from '../assets/loader.gif'
import { useCart } from "../Context/CartContext";

const SingleProduct = () => {
  const params = useParams();
  const [singleProductData, setSingleProductData] = useState();
  const {addToCart} = useCart();

  const productById = async () => {
    try {
      const res = await axios.get(`https://fakestoreapi.com/products/${params.id}`)
      const data = res.data
      setSingleProductData(data);      
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(()=>{
    productById();
  },[])
  
  return (
    <>
      {singleProductData ? 
        <div className="max-w-6xl p-8 mx-auto">
          <Breadcrumb title={singleProductData.title} />
          <div className="grid grid-cols-1 sm:grid-cols-2 mt-12 mb-6">
            <div className="flex items-center justify-center mb-8 sm:mb-0">
              <img src={singleProductData.image} alt={singleProductData.title} className="max-h-100 mx-auto px-12" />
            </div>
            <div>
              <h1 className="text-4xl font-semibold mb-4">{singleProductData.title}</h1>
              <div className="uppercase mb-2">{singleProductData.category}</div>
              <div className="flex items-center gap-2 mb-3 font-semibold">
                <Rating 
                  initialRating={singleProductData.rating?.rate}
                  readonly
                  emptySymbol={<FaStar className="text-gray-300" />}
                  fullSymbol={<FaStar className="text-yellow-400" />}
                  fractions={10}
                  className="mt-0.5"
                />
                <span className="text-gray-700 text-sm">{singleProductData.rating?.rate} / ({singleProductData.rating?.count})</span>
              </div>
              <div className="flex gap-3 mb-3 font-semibold text-xl"><span className="text-emerald-700">${Math.ceil(singleProductData.price)}</span> <span className="line-through">${Math.ceil(singleProductData.price + (singleProductData.price * 5) / 100)}</span> <span className="text-sm bg-emerald-300 px-3 pt-1.5 pb-2 rounded-sm ml-2">5% Discount</span></div>
              <p className="mb-5">{singleProductData.description}</p>
              <div>
                <label>Quantity : </label>
                <input type="number" value={0} className="border border-gray-400 px-3 py-2 ml-4 rounded-sm w-20 outline-0 focus:border-emerald-500" readOnly />
              </div>
              <Buttons btnIconLeft={<IoCartOutline className="text-2xl" />} btnClass='px-8 py-3 flex gap-2 items-center justify-center shadow-md mt-5' btnText={'Add to Cart'} onBtnClick={()=> addToCart(singleProductData)} />
            </div>
          </div>
        </div> :
        <div className="h-80 flex items-center justify-center">
          <img src={LoaderImg} alt="" className="w-24" />
        </div>
      }
    </>
  )
}

export default SingleProduct