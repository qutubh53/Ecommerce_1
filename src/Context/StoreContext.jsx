import axios from "axios";
import { createContext, useContext, useState } from "react";
export const DataContext = createContext();

export const ProvideContext = ({children}) => {
  const [productData, setProductData] = useState([])

  const getProduct = async () => {
    try {
      const res = await axios.get('https://fakestoreapi.com/products')
      setProductData(res.data)
    } catch (error) {
      console.log(error);
    }
  }

  const prodCategory = () => {
    if(productData.length === 0) return;

    const prodData = productData.map((item)=>{
      return item.category;
    })
    const dataProd = ['All', ...new Set(prodData)];
    return dataProd;
  }

  const categoryData = prodCategory();

  return (
    <DataContext.Provider value={{productData, setProductData, getProduct, categoryData}}>
      {children}
    </DataContext.Provider>
  )
}

export const productDataHook = () => {
  return useContext(DataContext)
}
