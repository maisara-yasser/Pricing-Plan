import { data } from "../data/data";
import type { BillingType } from "../pages/PricingPlan";


export default function AddOns({ selectedAddonIds, onSelectAddon, billingValue  }: { selectedAddonIds: string[], onSelectAddon: (addon: string) => void, billingValue: BillingType }) {
    return (
        <>
            <div>
                <div className="flex justify-between">
                    <h2 className="text-lg font-bold text-textColor">Available Add-ons</h2>
                    <p className="text-DescColor text-xs">{selectedAddonIds.length} selected</p>
                    
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 ">
                    {data.addons.map((addon) => {
                        const isChecked = selectedAddonIds.includes(addon.id);
                        return (
                            <div key={addon.id} className={`flex items-start gap-3 md:gap-3.5  rounded-lg border border-border-color p-3.5 md:p-4 ${isChecked ? "ring-2 ring-mainColor bg-[#EFF6FF]" : 'bg-white'}`}>
                                <input
                                    onChange={() => onSelectAddon(addon.id)}
                                    type="checkbox"
                                    checked={isChecked}
                                    className="cursor-pointer pt-0.5 w-6 h-6 appearance-none border rounded-xs border-[#767676] checked:bg-mainColor checked:border-mainColor" />
                                <div className="flex flex-1 justify-between items-start gap-3 ">
                                    <div className="">
                                        <h6 className="font-bold md:font-semibold text-sm md:text[15px] text-textColor">{addon.name}</h6>
                                        <p className="text-xs text-DescColor">{addon.description}</p>
                                    </div>
                                    <span className={` text-sm font-bold ${isChecked ? "text-mainColor" : "text-textColor"}`}>
                                        {billingValue === "yearly" ? `$${addon.yearlyPrice}` : `$${addon.monthlyPrice}`}
                                        <span className="text-DescColor text-sm font-normal ms-1">{billingValue === "yearly" ? "/yr" : "/mo"}</span>
                                    </span>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </>
    )
}
