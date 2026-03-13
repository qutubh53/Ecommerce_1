import { useNavigate } from "react-router-dom";
import { productDataHook } from "../Context/StoreContext";
import Buttons from "./Buttons";

const Category = () => {
  const {productData} = productDataHook();
  const navigate = useNavigate()

  const prodCategory = () => {
    if(productData.length === 0) return;

    const prodData = productData.map((item)=>{
      return item.category;
    })
    const dataProd = [...new Set(prodData)];
    return dataProd;
  }
  const categoryData = prodCategory();

  return (
    <div className="py-10 bg-[#200730]">
      <div className="max-w-6xl flex justify-center gap-4 sm:gap-8 lg:gap-0 lg:justify-between flex-wrap mx-auto px-5">
        {categoryData && categoryData.map((item, index)=>{
          return(
            <Buttons btnClass='px-1.5 sm:px-2.5 py-4 min-w-45 sm:min-w-50' key={index} btnText={item} onBtnClick={()=>{navigate(`/products/category/${item}`)}} />
          )
        })}
      </div>
    </div>
  )
}

export default Category