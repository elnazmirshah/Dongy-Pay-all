"use client";
// The marketing site is dark-only. Kept for compatibility with any internal imports.
export function ThemeProvider({children}:{children:React.ReactNode}){return <>{children}</>;}
export function useTheme(){return {theme:"dark" as const,setTheme:()=>{},toggle:()=>{}};}
