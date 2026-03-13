import { useEffect, useState } from "react";
import { productDataHook } from "../Context/StoreContext"
import LoaderImg from '../assets/loader.gif'
import ProductCard from "../Components/ProductCard";
import ProductFilter from "../Components/ProductFilter";
import Pagination from "../Components/Pagination";
import noProduct from '../assets/no-items-found.png'
import { LuFilter } from "react-icons/lu";

const Products = () => {
  const {productData, getProduct } = productDataHook();
  const [searchInput, setSearchInput] = useState('');
  const [categoryCheck, setCategoryCheck] = useState('All');
  const [priceRange, setPriceRange] = useState([0,1000]);
  const [currPage, setCurrPage] = useState(1);

  /* Category change filter Function */
  const handleCatCheck = (e) => {
    setCategoryCheck(e.target.value);
    setCurrPage(1);
  }

  /* Price Range change filter Function */
  const handlePriceRange = (e) => {
    setPriceRange([priceRange[0], e.target.value]);
    setCurrPage(1);
  }

  /* Product Filter */
  const dataProductFilter = productData?.filter(data=> {
    return (
      data.title.toLowerCase().includes(searchInput.toLowerCase()) &&
      (categoryCheck === 'All' || categoryCheck === data.category) &&
      (data.price >= priceRange[0] && data.price <= priceRange[1])
    )
  })

  const pageSteps = 4;
  const totalPages = Math.ceil(dataProductFilter.length / pageSteps)
  
  useEffect(()=>{
    getProduct();
    window.scroll(0,0);
  },[])

  const [isFilter, setIsFilter] = useState(true)

  return (
    <div className='bg-gray-100'>
      <div className="max-w-6xl mx-auto py-15 px-6">
        {productData?.length > 0 ? (
          <div className="flex flex-wrap sm:flex-nowrap gap-5">
            <div className="w-full sm:w-2/5 lg:w-1/5">
              <div className="flex items-center justify-between text-xl bg-emerald-600/75 py-3 px-4 rounded-lg mb-4 md:hidden font-bold">
                <h3>Filters</h3>
                <LuFilter onClick={()=>{setIsFilter(!isFilter)}} />
              </div>

              {isFilter && 
                <ProductFilter searchInput={searchInput} setSearchInput={setSearchInput} categoryCheck={categoryCheck} setCategoryCheck={setCategoryCheck} priceRange={priceRange} setPriceRange={setPriceRange} handlePriceRange={handlePriceRange} handleCatCheck={handleCatCheck} />
              }
            </div>
            <div className="w-full sm:w-4/5">
              {dataProductFilter.length !== 0 ? 
                <div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {dataProductFilter.slice(currPage*pageSteps-pageSteps,currPage*pageSteps).map((prod)=>{
                      return(
                        <ProductCard key={prod.id} prod={prod} />
                      )
                    })}
                  </div>
                  <Pagination currPage={currPage} setCurrPage={setCurrPage} totalPages={totalPages} />
                </div> :
                <div className="flex flex-col items-center justify-center h-100">
                  <img src={noProduct} alt='No Product' className="w-100 mb-7" />
                  <div className="text-3xl font-semibold text-gray-800">No Item Found</div>
                </div>
              }
            </div>
          </div>
        ) : (
          <div className="h-80 flex items-center justify-center">
            <img src={LoaderImg} alt="" className="w-24" />
          </div>
        )}
      </div>
    </div>
  )
}

export default Products