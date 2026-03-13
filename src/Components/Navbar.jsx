import { Link, NavLink } from 'react-router-dom'
import { LuMapPin } from "react-icons/lu";
import { IoIosArrowDown } from "react-icons/io";
import { IoCartOutline } from "react-icons/io5";
import { SignedIn, SignedOut, SignInButton, UserButton, useUser } from '@clerk/clerk-react';
import { useEffect, useState } from 'react';
import Buttons from './Buttons';
import LoaderImg from '../assets/loader.gif'
import { useCart } from '../Context/CartContext';
import { LuAlignCenter } from "react-icons/lu";
import { MdClose } from "react-icons/md"

const Navbar = ({location, setLocation, getLocation, locationLoading}) => {
  const {user} = useUser();
  const {cartProduct} = useCart();
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const toggleLocationDropdown = () => {
    setShowLocationDropdown(!showLocationDropdown)
  }

  const [isLocation, setIsLocation] = useState(()=>{
    const savedButton = localStorage.getItem('userLocation');
    return savedButton ? JSON.parse(savedButton) : false
  });
  const displayLocation = () => {
    setShowLocationDropdown(false)
    
    if(isLocation) {
      setIsLocation(false)
      setLocation(null)
    }else {
      getLocation();
      setIsLocation(true)
    }
  }

  const headerMenu = [
    {text: 'Home', url: '/' },
    {text: 'Products', url: '/products' },
    {text: 'About', url: '/about' },
    {text: 'Contact', url: '/contact' },
  ]

  useEffect(()=>{
    localStorage.setItem('userLocation', JSON.stringify(location, isLocation));
  },[location, isLocation])

  return (
    <>
      <div className='flex bg-white shadow-xl px-4 sm:px-8 lg-px-5 min-h-20 z-10 relative'>
        <div className='w-full sm:w-6xl mx-auto py-4 flex justify-between items-center'>
          <div className='flex items-center gap-5'>
            <Link to={'/'}>
              <h1 className='text-2xl font-bold tracking-wide'><span className='text-emerald-500 font-serif'>Z</span>entro</h1>
            </Link>
            <div className='relative min-w-32 sm:min-w-40'>
              <div className={`flex items-center gap-1.5 sm:gap-3 cursor-pointer p-2 border border-gray-300 rounded-md bg-white w-max relative z-10 ${showLocationDropdown ? 'border-b-white rounded-b-none': ''}`} onClick={toggleLocationDropdown}>
                <LuMapPin className='text-emerald-500 text-xl' />
                {location === null ? 
                  (locationLoading ? 
                    <div className='flex items-center'>
                      Loading
                      <img src={LoaderImg} alt="" className="w-4" />
                    </div>
                    : 'Add Address') :
                  <div className='flex flex-col'>
                    <span>{location.county}</span>
                    <span>{location.state_district}</span>
                  </div>
                }
                <IoIosArrowDown className='relative top-0.5' />
              </div>
              {showLocationDropdown && 
                <div className='absolute top-full bg-white px-2 py-3 border border-gray-300 rounded-b-md w-full -mt-0.5'>
                  <h1 className='text-md font-bold pb-3'>Detect my Location</h1>
                  <Buttons btnClass="text-sm px-3 py-2 rounded-sm" onBtnClick={displayLocation} btnText={isLocation ? 'Hide Location': 'Detect Location'} />                  
                </div>
              }
            </div>
          </div>

          <nav className='flex gap-5 items-center'>
            <ul className='lg:flex gap-7 text-xl hidden'>
              {headerMenu.map((menu, index)=>{
                return (
                  <li key={index}><NavLink className={({isActive})=> `border-emerald-500 ${isActive ? 'border-b-3 transition duration-300': ''}`} to={menu.url}>{menu.text}</NavLink></li>
                )
              })}              
            </ul>

            <Link to={'/cart'} className='relative'>
              <IoCartOutline className='w-8 h-8' />
              <span className='text-[10px] bg-red-500 inline-flex justify-center items-center w-5 h-5 rounded-full text-white absolute -top-1.5 -right-1.5'>{cartProduct ? cartProduct.length : '0'}</span>
            </Link>

            {/* Show the sign-in and sign-up buttons when the user is signed out */}
            <div className='lg:block hidden'>
              <SignedOut>
                <SignInButton className="bg-emerald-500 shadow-md shadow-emerald-700 uppercase font-semibold px-4 py-1.5 rounded-sm cursor-pointer hover:bg-emerald-600" />
              </SignedOut>
              {/* Show the user button when the user is signed in */}
              <SignedIn>
                <UserButton />
              </SignedIn>
            </div>

            {/* Mobile Menu */}
            <div className='block lg:hidden'>
              <LuAlignCenter className='text-3xl ml-1 sm:ml-2' onClick={()=>{setIsNavOpen(true)}} />
              {isNavOpen && <div className='bg-black/70 fixed w-full h-full left-0 top-0 z-10' onClick={()=>{setIsNavOpen(false)}}></div>}
              <div className={`fixed h-full w-100 top-0 bg-white z-10 shadow-lg shadow-gray-900 transition-all duration-300 pt-18 px-6 ${isNavOpen ? 'left-0': '-left-105'}`}>
                <MdClose className='text-3xl ml-2 absolute right-3 top-3' onClick={()=>{setIsNavOpen(false)}} />
                {user ? (
                  <div className='flex gap-4 mb-10'>
                    <UserButton />
                    <div className='flex flex-col'>
                      <span className='font-semibold text-lg'>Hello, {user.fullName}</span>
                      <span className='text-gray-700'>Premium User</span>
                    </div>
                  </div>
                ) : <SignInButton className="bg-emerald-500 shadow-md shadow-emerald-700 uppercase font-semibold px-4 py-1.5 rounded-sm cursor-pointer hover:bg-emerald-600 mb-8" /> }
                <ul className='flex flex-col gap-2 text-xl'>
                  {headerMenu.map((menu, index)=>{
                    return (
                      <li key={index}>
                        <NavLink 
                          className={({isActive})=> `border-emerald-500 ${isActive ? 'text-emerald-600': ''} py-2 flex`} 
                          to={menu.url}
                          onClick={()=>{setIsNavOpen(false)}}>
                            {menu.text}
                        </NavLink>
                      </li>
                    )
                  })}              
                </ul>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </>
  )
}

export default Navbar
