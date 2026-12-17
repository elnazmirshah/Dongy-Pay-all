import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {SOLUTIONS} from "@/lib/solutions";
import {Nav} from "@/components/landing/Nav";
import {Footer} from "@/components/landing/Footer";
import {SolutionDetail} from "@/components/landing/Solutions";

type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return SOLUTIONS.map(s=>({slug:s.slug}));}
export const dynamicParams=false;
export async function generateMetadata({params}:Props):Promise<Metadata>{const{slug}=await params;const s=SOLUTIONS.find(x=>x.slug===slug);if(!s)return {};return {title:s.en.title+" | Dongy",description:s.en.summary,alternates:{canonical:"/solutions/"+slug}};}
export default async function SolutionPage({params}:Props){const{slug}=await params;if(!SOLUTIONS.some(s=>s.slug===slug))notFound();return <><Nav/><main id="main-content"><SolutionDetail slug={slug}/></main><Footer/></>;}
