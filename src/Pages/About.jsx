import { useNavigate } from "react-router-dom";
import Buttons from "../Components/Buttons";

const About = () => {
  const navigate = useNavigate();
  return (
    <div className="bg-gray-100 py-10 px-8">
      <div className="max-w-4xl p-8 bg-white shadow-md mx-auto rounded-xl">
        <h1 className="text-3xl font-bold text-center">About Zentro</h1>
        <p className="mt-6">Welcome to <span className="text-emerald-700">Zentro</span>, your one-stop destination for the latest and greatest in electronics and clothes. From cutting-edge gadgets to must have accessories, we're here to power up your tech life with premium products and unbeatable service.</p>

        <h2 className="text-emerald-700 text-2xl mt-6 font-semibold">Our Mission</h2>
        <p className="mt-3">At Zentro, our mission is to make innovative technology accessible to everyone. We're passionate about connecting people with the tools and tech they need to thrive in a digital world - all at competitive prices and delivered with speed and care.</p>
        
        <h2 className="text-emerald-700 text-2xl mt-6 font-semibold">Why Choose Zentro?</h2>
        <ul className="mt-3 list-disc list-inside">
          <li>Top-quality electronic and clothes products from trusted brands</li>
          <li>Lightning-fast and secure shipping</li>
          <li>Reliable customer support, always ready to help</li>
          <li>Easy returns and hassle-free shopping experience</li>
        </ul>

        <h2 className="text-emerald-700 text-2xl mt-6 font-semibold">Our Vision</h2>
        <p className="mt-3">We envision a future where technology elevates everyday life. At Zentro, we're committed to staying ahead of the curve, offering cutting-edge solutions that are both practical and affordable.</p>

        <div className="text-center">
          <h3 className="text-emerald-700 text-xl mt-7 font-semibold mb-2">Join the Zentro Family</h3>
          <p>Whether you're a tech enthusiast, a professional, or just looking for something cool and functional - Zentro has something for everyone.</p>
          <Buttons btnText={'Start Shopping'} btnClass="px-5 py-3 mt-4" onBtnClick={()=> navigate('/products')} />
        </div>
      </div>
    </div>
  )
}

export default About