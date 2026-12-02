"use client";
import { useEffect } from "react";
export default function ErrorPage({error,reset}:{error:Error&{digest?:string};reset:()=>void}){
 useEffect(()=>{console.error(error)},[error]);
 return <main className="grid min-h-screen place-content-center px-6 text-center"><p className="text-xs font-bold tracking-[2px] text-[#8b7552]">SOMETHING WENT WRONG</p><h1 className="mt-4 text-3xl font-black">We hit a little snag.</h1><p className="mt-3 max-w-md text-sm leading-7 text-stone-500">The page could not be loaded. Check your connection and try again.</p><button onClick={reset} className="primary-button mx-auto mt-7">Try again</button></main>
}
