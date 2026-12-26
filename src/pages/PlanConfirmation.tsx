import { FaCheck } from "react-icons/fa6";
import { IoCheckmarkCircleSharp } from "react-icons/io5";
import { MdOutlineFileDownload } from "react-icons/md";
import type { BillingType } from "./PricingPlan";
import { data } from "../data/data";
import { BiArrowBack } from "react-icons/bi";


export default function PlanConfirmation({ billingValue, selectedPlan, selectedAddonIds, backToPricingPlan }: { billingValue: BillingType, selectedPlan: string, selectedAddonIds: string[], backToPricingPlan: () => void }) {
    const plan = data.plans.find((plan) => plan.id === selectedPlan);
    if (!plan) return null;
    const chosenAddons = data.addons.filter((addon) => selectedAddonIds.includes(addon.id));
    const planPrice = billingValue === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;
    const totalAddonsPrice = chosenAddons.reduce((sum, addons) => sum + (billingValue === "monthly" ? addons.monthlyPrice : addons.yearlyPrice), 0);

    const printOrder = () => {
        window.print();
    }
    return (
        <main className="py-6 md:py-9.5 lg:py-12.5 px-5 md:px-9.5 lg:px-12 bg-[#F8F9FF] ">
            <section className="max-w-170 mx-auto">
                <h1 className="uppercase text-center pt-1 pb-4 md:pb-9 font-semibold text-xs text-text2Color ">Rafiq Saas</h1>
                <div className="pb-8">
                    <div className="pb-4 md:pb-8 ">
                        <div className="bg-[#82F5C166] md:bg-transparent lg:bg-[#82F5C166] w-14 h-14 mx-auto md:border-0 border lg:border border-[#006C4A33] rounded-full flex justify-center items-center">
                            <IoCheckmarkCircleSharp color="#006C4A" className="size-7 md:size-full lg:size-7" />
                        </div>
                    </div>
                    <h2 className="text-center mb-2 text-[22px] md:text-[28px] font-semibold  text-headText">Subscription confirmed</h2>
                    <p className="text-text2Color text-center max-w-130 mx-auto">Thank you for subscribing to Rafiq SaaS. Your plan is now active and
                        a receipt has been sent to your email.</p>
                    <div className="pt-5 ">
                        <div className="py-1.5 px-3.5 rounded-full w-fit mx-auto flex justify-center items-center gap-2 bg-[#EFF4FF] border border-[#C3C6D7]">
                            <span className="hidden md:block bg-[#006C4A] w-2 h-2  rounded-full"></span>
                            <p className="text-xs font-medium text-text2Color capitalize">Order #RF-2025-8492 • {billingValue} Billing • Active immediately</p>
                        </div>
                    </div>
                </div>
                <div className=" pb-6">
                    <div className="bg-white rounded-lg p-5 md:p-8 border border-[#C3C6D7]">
                        <div className="flex gap-3 flex-col pb-5 border-b border-b-[#C3C6D7]">
                            <h4 className="font-medium text-xs text-text2Color">Selected Plan</h4>
                            <div className="flex justify-between items-center w-full rounded-lg border border-[#2563EB33] lg:bg-[#EFF4FF] p-4">
                                <div className="flex gap-3 items-center">
                                    <div className="hidden lg:flex bg-[#2563EB1A] w-9 h-9 justify-center items-center rounded-lg">
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M8.0625 11.4167L8.79167 9.04167L6.875 7.5H9.25L10 5.16667L10.75 7.5H13.125L11.1875 9.04167L11.9167 11.4167L10 9.9375L8.0625 11.4167ZM5 19.1667V12.7292C4.47222 12.1458 4.0625 11.4792 3.77083 10.7292C3.47917 9.97917 3.33333 9.18056 3.33333 8.33333C3.33333 6.47222 3.97917 4.89583 5.27083 3.60417C6.5625 2.3125 8.13889 1.66667 10 1.66667C11.8611 1.66667 13.4375 2.3125 14.7292 3.60417C16.0208 4.89583 16.6667 6.47222 16.6667 8.33333C16.6667 9.18056 16.5208 9.97917 16.2292 10.7292C15.9375 11.4792 15.5278 12.1458 15 12.7292V19.1667L10 17.5L5 19.1667ZM10 13.3333C11.3889 13.3333 12.5694 12.8472 13.5417 11.875C14.5139 10.9028 15 9.72222 15 8.33333C15 6.94444 14.5139 5.76389 13.5417 4.79167C12.5694 3.81944 11.3889 3.33333 10 3.33333C8.61111 3.33333 7.43056 3.81944 6.45833 4.79167C5.48611 5.76389 5 6.94444 5 8.33333C5 9.72222 5.48611 10.9028 6.45833 11.875C7.43056 12.8472 8.61111 13.3333 10 13.3333ZM6.66667 16.6875L10 15.8333L13.3333 16.6875V14.1042C12.8472 14.3819 12.3229 14.6007 11.7604 14.7604C11.1979 14.9201 10.6111 15 10 15C9.38889 15 8.80208 14.9201 8.23958 14.7604C7.67708 14.6007 7.15278 14.3819 6.66667 14.1042V16.6875ZM10 15.3958V15.3958V15.3958V15.3958V15.3958V15.3958V15.3958V15.3958V15.3958Z" fill="#2563EB" />
                                        </svg>
                                    </div>
                                    <div className="block md:flex lg:block gap-2">
                                        <h5 className="font-semibold text-headText capitalize">{selectedPlan} plan</h5>
                                        <p className="text-[13px] bg:transparent md:bg-[#EFF4FF] p-0  md:py-0.5 md:px-2.5 lg:p-0  rounded-full text-[#004AC6] lg:text-text2Color capitalize">{billingValue} Billing</p>
                                    </div>
                                </div>
                                <span className="font-semibold">${planPrice}/{billingValue === 'monthly' ? 'mo' : 'yr'}</span>
                            </div>
                        </div>
                        {chosenAddons.length > 0 &&
                            <div className="flex flex-col gap-3 py-5 border-b border-b-[#C3C6D7]">
                                <h4 className="font-medium text-xs text-text2Color">Selected Add-ons ({chosenAddons.length})</h4>
                                <div className="">
                                    {chosenAddons.map((addon) => (
                                        <div key={addon.id} className="py-2.5 flex justify-between">
                                            <div className="flex gap-2.5 items-center">
                                                <FaCheck size={14} color="#006C4A" />
                                                <p className="text-headText text-sm">{addon.name}</p>
                                            </div>
                                            <span className="text-sm text-headText">
                                                ${billingValue === 'monthly' ? addon.monthlyPrice : addon.yearlyPrice}/{billingValue === 'monthly' ? 'mo' : 'yr'}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        }
                        <div className="flex flex-col gap-2.5 pt-5">
                            <div className="flex justify-between">
                                <h6 className="text-headText text-sm">Base plan</h6>
                                <span className="text-sm text-headText">${planPrice}/{billingValue === 'monthly' ? 'mo' : 'yr'}</span>
                            </div>
                            <div className="flex justify-between">
                                <h6 className="text-headText text-sm">Add-ons</h6>
                                <span className="text-sm text-headText">${totalAddonsPrice}/{billingValue === 'monthly' ? 'mo' : 'yr'}</span>
                            </div>
                            <div className="flex justify-between border-t border-t-[#C3C6D7] pt-3">
                                <h6 className="text-headText text-sm">Final total</h6>
                                <span className="text-lg font-semibold text-headText">${totalAddonsPrice + planPrice}/{billingValue === 'monthly' ? 'mo' : 'yr'} </span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="pb-8 flex justify-between ">
                    <button
                        className="flex print:hidden cursor-pointer items-center gap-2 text-white bg-mainColor hover:bg-blue-500 border border-[#C3C6D7] rounded-lg py-2.5 px-4"
                        onClick={backToPricingPlan}
                    >
                        <BiArrowBack /> Back
                    </button>
                    <button onClick={printOrder}
                    
                        className="flex print:hidden cursor-pointer items-center gap-2 bg-white hover:bg-[#C3C6D7] border border-[#C3C6D7] rounded-lg py-2.5 px-4">
                        <MdOutlineFileDownload />
                        Download Invoice
                    </button>
                </div>
            </section>
        </main >
    )
}
