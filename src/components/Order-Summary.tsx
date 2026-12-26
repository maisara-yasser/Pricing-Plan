
import { data } from "../data/data";
import type { BillingType } from "../pages/PricingPlan";
import { FaArrowRightLong } from "react-icons/fa6";

export default function OrderSummary({ selectedPlan, billingValue, selectedAddonIds ,continueConfirm}: { selectedPlan: string, billingValue: BillingType, selectedAddonIds: string[], continueConfirm: () => void }) {
    const plan = data.plans.find((plan) => plan.id === selectedPlan);
    if (!plan) return null;
    const chosenAddons = data.addons.filter((addon) => selectedAddonIds.includes(addon.id));
    const planPrice = billingValue === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;
    const totalAddonsPrice = chosenAddons.reduce((sum, addons) => sum + (billingValue === "monthly" ? addons.monthlyPrice : addons.yearlyPrice), 0);
    return (
        <aside className="grid gap-3 bg-white rounded-lg border border-border-color p-6">
            <h2 className=" text-lg font-bold text-textColor border-b border-border-color pb-3">Order Summary</h2>
            <div className="flex flex-col gap-2 border-b border-border-color pt-1 pb-5">
                <h4 className=" uppercase hidden md:block text-xs font-semibold  text-DescColor">Selected Plan</h4>
                <div className="flex flex-wrap gap-y-0.5 justify-between">
                    <h3 className="w-[50%] md:w-full lg:w-[50%] order-1 font-bold text-textColor capitalize ">{selectedPlan} plan</h3>
                    <p className="w-[50%] md:w-full lg:w-[50%] order-2 md:order-3 lg:order-2 text-end lg:text-end md:text-start font-bold lg:text-textColor md:text-mainColor">
                        ${planPrice}
                        <span className="text-DescColor text-xs font-normal">{billingValue === 'monthly' ? '/mo' : '/yr'}</span>
                    </p>
                    <h6 className="w-[50%] md:w-full lg:w-[50%] order-3 md:order-2 lg:order-3 text-DescColor text-xs">
                        <span className="hidden md:inline ">Billing Period:</span>
                        <span className="md:text-textColor capitalize">
                            <span className="md:hidden">Billing</span> {billingValue}
                        </span>
                    </h6>
                </div>
            </div>
            {chosenAddons.length > 0 &&   
            <div className={`flex flex-col gap-2.5 border-b border-b-border-color pt-2 pb-5`}>
                <h4 className=" uppercase text-xs font-semibold  text-DescColor">Selected Add-ons ({selectedAddonIds.length})</h4>
                <div className="flex flex-col gap-2">
                    {chosenAddons.map((chosenAddon) => (
                        <h6 key={chosenAddon.id} className="flex justify-between text-sm text-textColor">
                            {chosenAddon.name}
                            <span className="font-medium">
                                ${billingValue === 'monthly' ? chosenAddon.monthlyPrice : chosenAddon.yearlyPrice}
                                {billingValue === 'monthly' ? '/mo' : '/yr'}
                            </span>
                        </h6>
                    ))}
                </div>
            </div>
}
            <div className="py-3 flex flex-col gap-2.5">
                <div className="flex flex-col gap-2.5">
                    <h6 className="flex justify-between text-sm text-DescColor">
                        Base plan
                        <span className="font-medium text-textColor">
                            ${planPrice}
                            {billingValue === 'monthly' ? '/mo' : '/yr'}</span>
                    </h6>
                    {totalAddonsPrice > 0 &&
                        <h6 className="flex justify-between text-sm text-DescColor">
                            Add-ons
                            <span className="font-medium text-textColor">
                                ${totalAddonsPrice}{billingValue === 'monthly' ? '/mo' : '/yr'}
                            </span>
                        </h6>
                    }
                </div>
                <div className="flex justify-between text-DescColor border-t border-t-border-color">
                    <h4 className="font-bold text-textColor mt-5 mb-1">Final total</h4>
                    <p className="mt-3.25 me-13.25"><span className="font-bold text-mainColor text-2xl ">
                        ${totalAddonsPrice + planPrice} </span>{billingValue === 'monthly' ? '/mo' : '/yr'}
                    </p>
                </div>
            </div>
            <button
                onClick={continueConfirm}
                className={`flex items-center justify-center gap-2 cursor-pointer rounded-lg py-2.5 font-semibold  border border-mainColor hover:bg-white hover:text-mainColor bg-mainColor text-white `}
            >
                Continue With this plan
                <FaArrowRightLong />
            </button>
        </aside>
    )
}
