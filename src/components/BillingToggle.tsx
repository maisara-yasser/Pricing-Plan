import type { BillingType } from "../pages/PricingPlan";

export default function BillingToggle({billingValue, onBillingChange}: {billingValue: BillingType, onBillingChange: (value: BillingType) => void}) {
    return (
        <div className='bg-white border border-border-color rounded-lg p-1 xs:w-fit '>
            <button onClick={() => onBillingChange("monthly")} className={`py-2 px-5 text-[14px] rounded-md text-DescColor ${billingValue === 'monthly' ?" text-white bg-mainColor" : ''}`}>Monthly</button>
            <button onClick={() => onBillingChange("yearly")} className={`py-2 px-5 text-[14px] rounded-md text-DescColor  ${billingValue === 'yearly' ?" text-white bg-mainColor" : ''}`} >Yearly
                <span className='bg-bgColor ms-1 text-mainColor py-0.5 px-2 rounded-sm'>save 17%</span>
            </button>
        </div>
    )
}
