import Buttons from '../Components/Buttons';
import { useCart } from '../Context/CartContext'
import { LuTrash2 } from "react-icons/lu";
import { LuLocate } from "react-icons/lu";
import emptyCart from '../assets/empty-cart.png'
import { useUser } from '@clerk/clerk-react';
import { useEffect, useState } from 'react';
import  smallLoader from '../assets/small-loader.gif'
import { LuNotebookText } from "react-icons/lu";
import { MdOutlineDeliveryDining } from "react-icons/md";
import { LuShoppingBag } from "react-icons/lu";
import { MdOutlineDiscount } from "react-icons/md";
import { MdOutlineShoppingBag } from "react-icons/md";
import { useNavigate } from 'react-router-dom';

const Cart = ({getLocation, location, locationLoading}) => {
  const {cartProduct, deleteProduct, cartItemPrice, promoInput, applyPromo, setPromoInput, promoDiscount, setPromoDiscount, inputMsg, setInputMsg,changeQty} = useCart();
  const {user} = useUser();
  const [userName, setUserName] = useState();
  const deliveryCharge = cartItemPrice > 500 && 25;
  const HandlingCharge = cartItemPrice === 0 ? 0 : 5;
  const navigate = useNavigate();

  const detectLocation = ()=> {
    getLocation();
    setUserName(user?.fullName)
  }

  useEffect(()=>{
    inputMsg === 'success' && setPromoDiscount(Math.ceil(cartItemPrice * 5 / 100));
    cartItemPrice === 0 && setInputMsg('');
  },[inputMsg, cartItemPrice])
  
  return (
    <div className='max-w-6xl mx-auto py-10 px-6'>
      {cartProduct.length > 0 ? 
        <>
          <h3 className='font-semibold text-2xl mb-6 px-2'>My Cart ({cartProduct.length})</h3>
          <div className='max-h-110 overflow-y-auto px-2'>
            {cartProduct.map((item)=>{
              return (
                <div key={item.id} className='bg-stone-100 mb-4 rounded-lg p-2 sm:p-4 shadow-md shadow-gray-300'>
                  <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-4'>
                      <div className='w-18 h-18 sm:w-24 sm:h-24 bg-white p-2 flex justify-center items-center rounded-lg'><img src={item.image} className='max-h-full' /></div>
                      <div>
                        <h4 className='text-lg line-clamp-2 font-semibold mb-0.5 w-30 sm:w-65'>{item.title}</h4>
                        <span className='text-emerald-500 font-semibold text-lg'>${Math.ceil(item.price)}</span>
                      </div>
                    </div>

                    <div className='bg-emerald-500 rounded-md text-xl font-semibold flex items-center gap-3'>
                      <button onClick={()=>{changeQty(item, 'decrease')}} className='py-1.5 px-1.5 sm:px-3 cursor-pointer hover:bg-emerald-400 rounded-l-md outline-0'>&#8722;</button>
                      {item.quantity}
                      <button onClick={()=>{changeQty(item, 'increase')}} className='py-1.5 px-1.5 sm:px-3 cursor-pointer hover:bg-emerald-400 rounded-r-md outline-0'>&#43;</button>
                    </div>

                    <LuTrash2 className='text-5xl hover:text-red-500 cursor-pointer hover:bg-red-500/10 p-3 rounded-full' onClick={()=>{deleteProduct(item)}} />
                  </div>
                </div>
              )
            })}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 mt-4 sm:mt-10 gap-8 lg:gap-18">
            <div className="bg-stone-100 py-5 rounded-xl">
              <div className='flex items-center justify-between border-b border-gray-300 px-6 pb-5 mb-5'>
                <h3 className='font-bold text-xl'>Delivery Info</h3>
                <Buttons 
                  btnText={locationLoading? 
                    (<div className='flex gap-2'>
                      Loading Data 
                      <img src={smallLoader} alt='Loader' className='w-5' />
                    </div>) : 'Detect Location'} 
                  btnIconLeft={locationLoading ? '' : <LuLocate />} 
                  btnClass={`px-4 py-2 min-w-25 flex items-center gap-2 ${locationLoading ? 'opacity-50 cursor-not-allowed!':''}`} 
                  disableBtn={locationLoading} 
                  onBtnClick={()=>detectLocation()}
                />
              </div>
              <div className='px-6'>
                <div className='mb-3'>
                  <label htmlFor='fullName'>Full Name</label>
                  <input type='text' id='fullName' placeholder='Enter your Full Name' className='w-full border border-gray-300 mt-1.5 px-4 py-2.5 bg-white outline-0 focus:border-emerald-500 rounded-sm' readOnly value={userName} />
                </div>
                <div className='mb-3'>
                  <label htmlFor='address'>Address</label>
                  <input type='text' id='address' placeholder='Enter your Address' className='w-full border border-gray-300 mt-1.5 px-4 py-2.5 bg-white outline-0 focus:border-emerald-500 rounded-sm' readOnly value={location ? location.county + ', ' + location.state_district : ''} />
                  {}
                </div>

                <div className='grid grid-cols-2 gap-4'>
                  <div className='mb-3'>
                    <label htmlFor='state'>State</label>
                    <input type='text' id='state' placeholder='Enter your State' className='w-full border border-gray-300 mt-1.5 px-4 py-2.5 bg-white outline-0 focus:border-emerald-500 rounded-sm' readOnly value={location ? location.state : ''} />
                  </div>
                  <div className='mb-3'>
                    <label htmlFor='postCode'>PostCode</label>
                    <input type='text' id='postCode' placeholder='Enter your PostCode' className='w-full border border-gray-300 mt-1.5 px-4 py-2.5 bg-white outline-0 focus:border-emerald-500 rounded-sm' readOnly value={location ? location.postcode : ''} />
                  </div>
                </div>

                <div className='grid grid-cols-2 gap-4'>
                  <div className='mb-3'>
                    <label htmlFor='country'>Country</label>
                    <input type='text' id='country' placeholder='Enter your Country' className='w-full border border-gray-300 mt-1.5 px-4 py-2.5 bg-white outline-0 focus:border-emerald-500 rounded-sm' readOnly value={location ? location.country : ''} />
                  </div>
                  <div className='mb-3'>
                    <label htmlFor='phoneNo'>Phone No.</label>
                    <input type='text' id='phoneNo' placeholder='Enter your Number' className='w-full border border-gray-300 mt-1.5 px-4 py-2.5 bg-white outline-0 focus:border-emerald-500 rounded-sm' />
                  </div>
                </div>
                <div className='text-center mb-4'>
                  <Buttons btnType='submit' btnText='Submit' btnClass='px-5 py-3 min-w-35 mx-auto mt-3' />
                </div>
              </div>
            </div>
            <div className='p-6 rounded-lg shadow-md shadow-gray-300 h-fit border border-gray-200'>
              <h3 className='font-bold text-xl mb-2'>Bill Details</h3>
              <div className='flex justify-between mb-2'>
                <span className='flex items-center gap-1.5'>
                  <LuNotebookText />
                  Items total
                </span> 
                ${cartItemPrice}
              </div>
              <div className='flex justify-between mb-2'>
                <span className='flex items-center gap-1.5'>
                  <MdOutlineDeliveryDining />
                  Delivery charge
                </span>
                {cartItemPrice > 500 ? `$${deliveryCharge}` : 
                (<div>
                  <span className='line-through mr-1.5'>$25</span>
                  <span className='text-emerald-500 uppercase'>Free</span>
                </div>)
                }
              </div>
              <div className='flex justify-between mb-2'>
                <span className='flex items-center gap-1.5'>
                  <LuShoppingBag />
                  Handling charge
                </span>
                ${HandlingCharge}
              </div>
              <div className='flex justify-between mb-2'>
                <span className='flex items-center gap-1.5'>
                  <MdOutlineDiscount />
                  Promo Discount
                </span> 
                (-) ${promoDiscount === 0 ? '0' : promoDiscount}
              </div>
              <div className='border-t border-gray-200 pt-2 flex justify-between text-lg font-semibold'>
                Grand total 
                <span>${cartItemPrice + deliveryCharge + HandlingCharge - promoDiscount}</span>
              </div>

              <div className='mt-8'>
                <label>Apply Promo Code</label>
                <div className='flex gap-3 mt-2'>
                  <input 
                    type='text' 
                    placeholder='Enter code' 
                    value={cartItemPrice === 0 ? '' : promoInput} 
                    className='w-full border border-gray-300 px-4 py-2 bg-white outline-0 focus:border-emerald-500 rounded-sm' 
                    onChange={(e)=>{setPromoInput(e.target.value); setInputMsg('')}} 
                    readOnly={inputMsg === 'success'}
                  />
                  <Buttons 
                    btnText='Apply' 
                    btnClass={`px-5 py-0 ${inputMsg === 'success' || cartItemPrice === 0 ? 'opacity-50 cursor-not-allowed!': ''}`} 
                    disableBtn={inputMsg === 'success' || cartItemPrice === 0} 
                    onBtnClick={applyPromo} />
                                  
                </div>
                <div className='mt-1 font-semibold'>
                  {inputMsg === 'success' && (<p className='text-emerald-500'>Your Promo Code Applied!</p>)}
                  {inputMsg === 'empty' && (<p className='text-red-500'>Your Field is Empty</p>)} 
                  {inputMsg === 'reject' && (<p className='text-red-500'>Your Promo Code is Invalid</p>)}
                </div>
              </div>
              <Buttons btnText='Proceed to Checkout' btnClass='px-5 py-3 w-full mt-5' />
            </div>
          </div>
        </> :
        <div className='flex items-center flex-col py-8'>
          <div className='text-4xl font-semibold text-gray-800'>
            Oh No!, Your Cart is 
            <span className='text-red-500'> Empty!</span>
          </div>
          <img src={emptyCart} alt='Empty Cart' className='w-70 my-5' />
          <Buttons btnText='Continue Shopping' btnClass='px-6 py-3 flex items-center gap-1.5 text-lg' btnIconRight={<MdOutlineShoppingBag className='text-2xl' />} onBtnClick={()=>navigate('/products')} />
        </div>
      }
    </div>
  )
}

export default Cart