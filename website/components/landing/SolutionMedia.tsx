"use client";
import {useState} from "react";
import type {Solution} from "@/lib/solutions";

// Contextual stock photography, not photos of Dongy customers or installations.
// If the image CDN is unavailable, the original website image is used.
export function SolutionMedia({solution:s,nl=false,compact=false}:{solution:Solution;nl?:boolean;compact?:boolean}){
  const [failed,setFailed]=useState(false);
  return <figure className="relative min-w-0 overflow-hidden rounded-2xl border border-border bg-card">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={failed?s.fallback:s.photoUrl} alt={failed?(nl?"Restaurantomgeving":"Restaurant setting"):s.alt[nl?1:0]} onError={()=>setFailed(true)} loading={compact?"lazy":"eager"} decoding="async" width={1200} height={800} className={"block w-full object-cover "+(compact?"aspect-[16/10]":"aspect-[4/3] sm:aspect-[5/4]")}/>
    <figcaption className="absolute inset-x-0 bottom-0 bg-black/70 px-3 py-2 text-[11px] text-white/90">{failed?(nl?"Sfeerbeeld":"Context image"):<a href={s.source} target="_blank" rel="noreferrer" className="underline underline-offset-2">{nl?"Illustratieve foto · Pexels":"Illustrative photo · Pexels"}</a>}</figcaption>
  </figure>;
}
