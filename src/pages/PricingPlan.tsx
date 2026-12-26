import { useState } from "react";
import BillingToggle from "../components/BillingToggle";
import Plans from "../components/Plans";
import AddOns from "../components/Add-ons";
import OrderSummary from "../components/Order-Summary";
import PlanConfirmation from "./PlanConfirmation";

export type BillingType = "monthly" | "yearly";
export type planType = string;

export default function PricingPlan() {

    const [billing, setBilling] = useState<BillingType>("yearly");
    const [selectedPlan, setSelectedPlan] = useState("professional");
    const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
    const toggleAddon = (id: string) => {
        setSelectedAddonIds((ids) =>
            ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]
        );
    };
    const [confirmed, setConfirmed] = useState(false);

    if (confirmed) {
        return (
            <PlanConfirmation
                billingValue={billing}
                selectedPlan={selectedPlan}
                selectedAddonIds={selectedAddonIds}
                backToPricingPlan={() => setConfirmed(false)}
            />
        );
    }

    return (
        <>
            <main className="flex flex-col gap-6 p-5 md:p-6 lg:p-12 ">
                <section className="">
                    <h1 className="uppercase text-[12px] md:text-[14px] font-semibold text-mainColor">Rafiq Saas</h1>
                    <h2 className=" text-2xl lg:text-[32px] md:text-[28px] font-bold text-textColor">Choose your plan</h2>
                    <p className="text-DescColor text-sm md:text-[16px]">Compare plans, select add-ons, and review your {billing === "yearly" ? "yearly" : "monthly"} subscription.</p>
                </section>
                <BillingToggle billingValue={billing} onBillingChange={setBilling} />
                <section className="grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-6 items-start">
                    <section className="grid gap-5 md:gap-8 lg:gap-10">
                        <Plans
                            selectedPlan={selectedPlan}
                            onChangePlan={setSelectedPlan}
                            billingValue={billing}
                        />
                        <AddOns
                            selectedAddonIds={selectedAddonIds}
                            onSelectAddon={toggleAddon}
                            billingValue={billing}
                        />
                    </section>
                    <OrderSummary
                        selectedPlan={selectedPlan}
                        billingValue={billing}
                        selectedAddonIds={selectedAddonIds}
                        continueConfirm = {()=> setConfirmed(true)}
                    />
                </section>
            </main>
        </>
    )
}
