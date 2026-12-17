import type {MetadataRoute} from "next";
import {SOLUTIONS} from "@/lib/solutions";
export default function sitemap():MetadataRoute.Sitemap{return ["","/pricing","/privacy","/terms",...SOLUTIONS.map(s=>"/solutions/"+s.slug)].map(path=>({url:"https://dongypay.com"+(path||"/")}));}
