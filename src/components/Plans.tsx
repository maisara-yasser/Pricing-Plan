import { data } from "../data/data";
import { FaCheck } from "react-icons/fa6";
import type { BillingType } from "../pages/PricingPlan";

export default function Plans({ selectedPlan, onChangePlan,billingValue }: { selectedPlan: string, onChangePlan: (plan: string) => void ,billingValue: BillingType}) {

  return (

    <div className="grid gap-4 ">
      <h2 className="text-lg font-bold text-textColor">Plans</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.plans.map((plan) => (
          <div key={plan.id}
          className={`flex flex-col justify-between gap-4 md:gap-7.25 lg:gap-23.5 relative border border-border-color rounded-lg p-4 md:p-5 lg:p-6  ${selectedPlan === plan.id ? "ring-2 ring-mainColor bg-[#EFF6FF]" : "bg-white"}`}
          >
            {plan.recommended && <span className="absolute -top-2.5 inset-s-1/2 py-0.5 px-2.5 text-[#FFFFFF] rounded-sm bg-[#F59E0B] text-[11px] font-bold uppercase ">Recommended</span>}
            <div className="flex flex-col pb-4 gap-px md:gap-1 md:pb-5 lg:gap-2 lg:pb-6">
              <h3 className="text-[17px] md:text-lg font-bold">{plan.name}</h3>
              <p className="text-DescColor text-[13px] md:text-sm">{plan.description}</p>
              <div className="pt-2.75 pb-3.75 md:pt-3 md:pb-4 ">
                <p className="text-textColor text-[26px] md:text-[28px] lg:text-3xl font-bold ">${plan.monthlyPrice}
                  <span className="text-DescColor text-sm font-normal ms-1">/mo</span>
                </p>
                <p className={`mt-2  text-xs md:text-[13px] text-DescColor ${selectedPlan === plan.id && billingValue === "yearly" ? "text-mainColor font-semibold" : ""}`}>Billed annually (${plan.yearlyPrice}/yr)</p>
              </div>
              <div className="flex flex-col lg:gap-3 gap-2 border-t border-border-color pt-3 md:pt-4 lg:pt-5">
                <h4 className=" uppercase hidden lg:block text-xs font-semibold text-DescColor">included features:</h4>
                <ul>
                  {plan.features.map((feature, index) => (
                    <li className="flex items-center gap-2 lg:gap-2.5" key={index}><FaCheck color="#059669" />{feature}</li>
                  ))}
                </ul>
              </div>
            </div>
            <button
              onClick={() => onChangePlan(plan.id)}
              className={`flex items-center justify-center gap-2 cursor-pointer rounded-lg py-2.5 font-semibold text-mainColor border border-mainColor hover:bg-mainColor hover:text-white ${selectedPlan === plan.id ? "bg-mainColor text-white  " : ""}`}>
              { selectedPlan === plan.id && <FaCheck />}
              <span>Select {plan.name}</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
