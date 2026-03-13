import { LuTruck } from "react-icons/lu";
import { LuLockKeyhole } from "react-icons/lu";
import { LuRotateCcw } from "react-icons/lu";
import { LuClock } from "react-icons/lu";

const Services = () => {
  const serviceData = [
    {
      icon: <LuTruck />,
      title: "Free Shipping",
      desc: "On orders over $100"
    },
    {
      icon: <LuLockKeyhole />,
      title: "Secure Payment",
      desc: "100% protected payments"
    },
    {
      icon: <LuRotateCcw />,
      title: "Easy Returns",
      desc: "30-day return policy"
    },
    {
      icon: <LuClock />,
      title: "24/7 Support",
      desc: "Dedicated customer service"
    }
  ]

  return (
    <div className="py-8 bg-purple-100">
      <div className="max-w-6xl grid grid-cols-2 lg:grid-cols-4 px-8 lg:px-6 mx-auto gap-x-4 gap-y-8 sm:gap-8 lg:gap-0">
        {serviceData.map((serve, index)=>{
          return(
            <div key={index} className="flex items-center gap-3">
              <span className="text-4xl text-purple-950">{serve.icon}</span>
              <div>
                <h4 className="font-bold">{serve.title}</h4>
                <p>{serve.desc}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Services