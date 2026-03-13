import { LuFacebook, LuInstagram, LuTwitter, LuLinkedin } from "react-icons/lu";
import { Link } from "react-router-dom";

const Footer = () => {
  const footerNav = [
    {text: 'Contact Us', url: '/contact'},
    {text: 'Shipping & Returns', url: ''},
    {text: 'FAQs', url: ''},
    {text: 'Order Tracking', url: ''},
    {text: 'Size Guide', url: ''}
  ]
  const footerIcons = [<LuFacebook />, <LuInstagram/>, <LuTwitter/>, <LuLinkedin/>]
  return (
    <div className="bg-[#200730] text-white">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-flow-col grid-cols-1 sm:grid-cols-2 lg:grid-cols-none gap-10 lg:gap-0 text-sm py-8">
        <div>
          <Link className="text-3xl flex mb-3 font-bold text-emerald-500" to={'/'}>Zentro</Link>
          <p className="pb-3">Powering Your World with the Best in Products.</p>
          <p>123 Electronics St, Style City, NY 10001 <br/>Email: support@Zaptro.com <br/>Phone: (123) 456-7890</p>
        </div>
        <div>
          <h4 className="text-xl font-semibold pb-2.5">Customer Service</h4>
          <ul>
            {footerNav.map((fNav,index)=>{
              return <li key={index} className="mb-1.5 hover:text-emerald-500"><Link to={fNav.url}>{fNav.text}</Link></li>
            })}
          </ul>
        </div>
        <div>
          <h4 className="text-xl font-semibold pb-2.5">Follow Us</h4>
          <ul className="flex gap-3">
            {footerIcons.map((fNav,index)=>{
              return <li key={index} className="mb-1.5 hover:text-emerald-500"><Link>{fNav}</Link></li>
            })}
          </ul>
        </div>
        <div>
          <h4 className="text-xl font-semibold pb-2.5">Stay in the Loop</h4>
          <p className="pb-4">Subscribe to get special offers, free giveaways, and more</p>
          <div className="flex">
            <input type="text" placeholder="Your email address" className="bg-white text-gray-800 py-2.5 px-3 rounded-l text-[16px] flex-1 focus:outline-0" />
            <button className="bg-emerald-500 p-4 rounded-r uppercase font-semibold text-black cursor-pointer hover:bg-linear-to-b hover:bg-emerald-400">Subscribe</button>
          </div>
        </div>
      </div>
      <div className="border-white/15 border-t py-6 text-center">
        <p className="text-sm">&copy; {new Date().getFullYear()} <span className="text-emerald-500">Zentro</span>. All rights reserved</p>
      </div>
    </div>
  )
}

export default Footer