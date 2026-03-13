import { useEffect, useState } from "react";
import Buttons from "./Buttons"

const Pagination = ({currPage, setCurrPage, totalPages}) => {
  const [pagesNum, setPagesNum] = useState([]);  
  const pageFun = () => {
    const pageArr = [];
    if(totalPages <= 4) {
      for(let i=1; i <= totalPages; i++ ) {      
        pageArr.push(i)
      }
    }
    else {
      if(currPage <= 3){
        pageArr.push(1,2,3,'...', totalPages)
      }
      else if(currPage >= totalPages-2){
        pageArr.push(1,'...', totalPages-2, totalPages-1, totalPages)
      }
      else {
        pageArr.push(1,'...', currPage-1, currPage, currPage+1,'...',totalPages)
      }
    }
    setPagesNum(pageArr)
  }

  useEffect(()=>{
    pageFun();
  },[totalPages, currPage])

  return (
    <div className="flex justify-center mt-6 gap-2">
      <Buttons btnClass={`px-3 py-2 shadow-none ${currPage === 1 ? 'opacity-70 hover:bg-emerald-500 cursor-not-allowed!': ''}`} btnText={'Prev'} disableBtn={currPage === 1} onBtnClick={()=>{setCurrPage(currPage - 1)}} />
      <span className="flex gap-1">
        {pagesNum?.map((num, index)=>{
          return(
            <button key={index} className={`py-2 min-w-10 flex-1 rounded-md cursor-pointer font-semibold ${typeof num === 'number' ? 'hover:bg-emerald-200' : ''} ${currPage === num && typeof num === 'number' ? 'bg-emerald-200 ': ''}`} 
            onClick={()=>{
                if(typeof num === 'number') {
                  setCurrPage(num)
                }
              }
            }>{num}</button>
          )
        })}
      </span>
      <Buttons btnClass={`px-3 py-2 shadow-none ${currPage === totalPages ? 'opacity-70 hover:bg-emerald-500 cursor-not-allowed! ': ''}`} disableBtn={currPage === totalPages} btnText={'Next'} onBtnClick={()=>{setCurrPage(currPage + 1)}} />
    </div>
  )
}

export default Pagination