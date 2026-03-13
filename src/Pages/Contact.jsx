import Buttons from "../Components/Buttons";
import { LuMapPin } from "react-icons/lu";
import { LuMail } from "react-icons/lu";
import { LuPhone } from "react-icons/lu";
import { LuRocket } from "react-icons/lu";

const Contact = () => {
  return (
    <div className="bg-gray-100 py-10 px-8">
      <div className="max-w-4xl bg-[#200730]/90 mx-auto py-10 px-6 sm:px-8 lg:p-10 text-white rounded-3xl">
        <h2 className="text-3xl font-bold mb-6 text-center">Get in Touch with <span className="text-emerald-500">Zentro</span></h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <h3 className="text-xl font-bold">Contact Info</h3>
            <p className="mb-5">Have a question or need support? We're here to help you with your products journey.</p>
            <div className="flex items-center gap-2 mb-1"><LuMapPin className="text-emerald-500" /><span className="font-bold">Address:</span> 123 Tech Lane, Mumbai, India</div>
            <div className="flex items-center gap-2 mb-1"><LuMail className="text-emerald-500" /><span className="font-bold">Email:</span> support@zentro.com</div>
            <div className="flex items-center gap-2"><LuPhone className="text-emerald-500" /><span className="font-bold">Phone:</span> +91 98765 43210</div>
          </div>
          <div>
            <form>
              <div className="flex flex-col mb-5">
                <label htmlFor="name">Your Name</label>
                <input type="text" placeholder="John Doe" id="name" className="bg-white/20 px-4 py-2 mt-2 rounded-md outline-0 text-gray-950 font-semibold border border-transparent focus:border-emerald-500" />
              </div>

              <div className="flex flex-col mb-5">
                <label htmlFor="email">Email Address</label>
                <input type="email" placeholder="john@example.com" id="email" className="bg-white/20 px-4 py-2 mt-2 rounded-md outline-0 text-gray-950 font-semibold border border-transparent focus:border-emerald-500" />
              </div>

              <div className="flex flex-col">
                <label htmlFor="message">Your Message</label>
                <textarea placeholder="Type your message..." id="message" rows={4} className="bg-white/20 px-4 py-2.5 mt-2 rounded-md outline-0 text-gray-950 font-semibold border border-transparent focus:border-emerald-500" />
              </div>

              <Buttons btnText={'Send Message'} btnIconRight={<LuRocket className="w-5 h-5" />} btnClass="px-5 py-3 mt-6 w-full flex items-center justify-center gap-2" />
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact