import type {Metadata} from "next";
import {Nav} from "@/components/landing/Nav";
import {Footer} from "@/components/landing/Footer";
import {SolutionsPricing} from "@/components/landing/Solutions";
export const metadata:Metadata={title:"Pricing | Dongy",description:"Request a custom quote for digital payments, menus, ordering, digital menu boards and AI restaurant solutions.",alternates:{canonical:"/pricing"}};
export default function PricingPage(){return <><Nav/><main id="main-content"><SolutionsPricing/></main><Footer/></>;}
