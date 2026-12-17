"use client";
import { useEffect } from "react";
export default function ErrorPage({error,reset}:{error: Error & {digest?:string};reset:()=>void}) {
  useEffect(()=>{console.error("dongy_route_error",error.digest ?? "unknown");},[error]);
  return <main className="mx-auto max-w-xl p-8"><h1 className="text-2xl font-bold">Something went wrong / Er ging iets mis</h1><button className="mt-5 rounded-full bg-primary px-5 py-3 text-primary-foreground" onClick={reset}>Try again / Probeer opnieuw</button></main>;
}
