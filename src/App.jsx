import Navbar from './Components/Navbar'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import Products from './Pages/Products'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Cart from './Pages/Cart'
import { useState } from 'react'
import axios from "axios";
import Footer from './Components/Footer'
import SingleProduct from './Pages/SingleProduct'
import CheckRoute from './Components/CheckRoute'
import { Slide, ToastContainer } from 'react-toastify'
import ProductsByCategory from './Pages/ProductsByCategory'
import ScrollToTop from "react-scroll-to-top";

const App = () => {
  /* Set and Detect User Location */
  const [location, setLocation] = useState(()=>{
    const savedLocation = localStorage.getItem('userLocation');
    return savedLocation ? JSON.parse(savedLocation) : null
  });
  const [locationLoading, setLocationLoading] = useState(false);
  const getLocation = () => {
    setLocationLoading(true);

    navigator.geolocation.getCurrentPosition(async pos=> {
      const url = `https://nominatim.openstreetmap.org/reverse?lat=${pos.coords.latitude}&lon=${pos.coords.longitude}&format=json`;

      try {
        const res = await axios.get(url);          
        const exactLocation = res.data.address
        setLocation(exactLocation)
        if(res.status === 200) {
          setLocationLoading(false);
        }
      } catch (error) {
        console.log(error);
      }
    })
  }

  return (    
    <BrowserRouter>
      <Navbar location={location} setLocation={setLocation} getLocation={getLocation} locationLoading={locationLoading} setLocationLoading={setLocationLoading}/>
      <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/products' element={<Products />} />
          <Route path='/products/:id' element={<SingleProduct />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/cart' element={<CheckRoute>
            <Cart getLocation={getLocation} location={location} locationLoading={locationLoading} />
          </CheckRoute>} />
          <Route path='/products/category/:category' element={<ProductsByCategory />} />
      </Routes>
      <ToastContainer
        position="bottom-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Slide}
        />
        <ScrollToTop smooth style={{ background: '#00bc7d', display: 'flex', alignItems: 'center', justifyContent: 'center' }} />
      <Footer />
    </BrowserRouter>
  )
}

export default App