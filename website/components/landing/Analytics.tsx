"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { recordPageView } from "@/app/_actions/analytics";
export function Analytics(){const path=usePathname();const previous=useRef<string|null>(null);useEffect(()=>{if(previous.current===path)return;previous.current=path;void recordPageView(path).catch(()=>{});},[path]);return null;}
