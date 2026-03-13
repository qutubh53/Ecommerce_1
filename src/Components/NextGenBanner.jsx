import { useNavigate } from 'react-router-dom'
import productBg from '../assets/product-bg.jpg'
import Buttons from './Buttons'

const NextGenBanner = () => {
  const navigate = useNavigate()
  return (
    <div className='py-10 px-8 lg:py-16 lg:px-14'>
      <div className="h-120 sm:h-150 rounded-4xl text-white bg-size-[100%] bg-center bg-fixed" style={{backgroundImage: `url(${productBg})`}}>
        <div className='flex flex-col justify-center items-center h-full bg-black/60 rounded-4xl px-4 sm:px-8 text-center lg:text-left'>
          <h3 className='text-4xl sm:text-5xl lg:text-6xl font-bold pb-5'>Next-Gen Products at Your Fingertips</h3>
          <p className='text-xl pb-8'>Discover the latest tech innovations with unbeatable prices and free shipping on all orders.</p>
          <Buttons btnClass='px-2.5 py-4 min-w-50' btnText='Shop Now' onBtnClick={()=>{navigate('/products')}} />
        </div>
      </div>
    </div>
  )
}

export default NextGenBanner