import { productDataHook } from "../Context/StoreContext";
import Buttons from "./Buttons";

const ProductFilter = ({searchInput, setSearchInput, categoryCheck, setCategoryCheck, priceRange, setPriceRange, handlePriceRange, handleCatCheck}) => {
  const {categoryData} = productDataHook();

  return (
    <div className="bg-white p-4 rounded-md">
      <input type="search" placeholder="Search..." className="border border-gray-300 bg-white w-full rounded-sm p-2.5 outline-0 mb-4" value={searchInput} onChange={e=> {setSearchInput(e.target.value);
      }} />
      <div className="mb-4">
        <h4 className="mb-2 text-xl font-semibold">Category</h4>
        {categoryData?.map((cat,index)=> {
          return(
            <div key={index}>
              <label className="flex gap-2 mb-2 accent-emerald-400 cursor-pointer">
                <input type="checkbox" value={cat} checked={cat === categoryCheck} onChange={handleCatCheck} className="outline-0 w-4" />
                {cat.toUpperCase()}
              </label>
            </div>
          )
        })}
      </div>

      <div className="mb-3">
        <h4 className="mb-2 text-xl font-semibold">Price Range</h4>
        <div>
          <label>Price Range: ${priceRange[0]} - ${priceRange[1]}</label>
          <input type="range" min={0} max={1000} value={priceRange[1]} onChange={handlePriceRange} className="mt-2 w-full accent-emerald-400" />
        </div>
      </div>
      
      <Buttons btnClass='px-5 py-2 mt-2' btnText={'Reset Filters'} onBtnClick={()=> {
        setSearchInput("")
        setCategoryCheck("All")
        setPriceRange([0,1000])
      }} />
    </div>
  )
}

export default ProductFilter