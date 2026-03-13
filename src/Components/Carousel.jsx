import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useEffect } from "react";
import { productDataHook } from '../Context/StoreContext'
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import Buttons from "./Buttons";
import { useNavigate } from "react-router-dom";

const Carousel = () => {
  const {productData, getProduct} = productDataHook()

  const SampleNextArrow = (props) => {
    const {className, onClick} = props
    return (
      <div onClick={onClick} className={className} style={{right: '20px', width: '45px', height: '45px', borderRadius: '50%', overflow: 'hidden' }}>
        <IoIosArrowForward className="w-full h-full bg-emerald-500 absolute top-0 fill-white p-3 rounded-full hover:bg-emerald-400" />
      </div>
    )
  }

  const SamplePrevArrow = (props) => {
    const {className, onClick} = props
    return (
      <div onClick={onClick} className={className} style={{left: '20px', width: '45px', height: '45px', borderRadius: '50%', overflow: 'hidden', zIndex: '9' }}>
        <IoIosArrowBack className="w-full h-full bg-emerald-500 absolute top-0 fill-white p-3 rounded-full hover:bg-emerald-400" />
      </div>
    )
  }

  useEffect(()=>{
    getProduct();
  }, [])

  var settings = {
    dots: false,
    infinite: true,
    autoplay: true,
    pauseOnHover: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />
  };

  const navigate = useNavigate();
  
  return (
    <Slider {...settings}>
      {productData &&
        productData.slice(0,10).map((item, index)=>{
          return (
            <div key={index} className="bg-linear-to-b from-[#300330] to-[#4c0b77] h-200 sm:h-220 lg:h-120">
              <div className="grid grid-col-1 lg:grid-cols-2 items-center p-12 lg:px-6 lg:py-8 h-full max-w-6xl mx-auto">
                <div className="order-2 lg:order-1">
                  <h6 className="text-emerald-500 text-sm mb-6">Powering your world with the Best in Products</h6>
                  <h3 className="uppercase text-white text-4xl font-semibold line-clamp-3 mb-4">{item.title}</h3>
                  <p className="text-gray-300 mb-8 line-clamp-3">{item.description}</p>
                  <Buttons btnClass='px-2.5 py-4 min-w-50' btnText='Shop Now' onBtnClick={()=> navigate(`/products/${item.id}`) } />
                </div>
                <div className="order-1 lg:order-2">
                  <div className="flex items-center justify-center p-10 rounded-full bg-white/20 w-80  h-80 sm:w-100 sm:h-100 mx-auto mb-6">
                    <img src={item.image} alt={item.title} className="h-full" />
                  </div>
                </div>
              </div>
            </div>
          )
      })}
    </Slider>
  )
}

export default Carousel