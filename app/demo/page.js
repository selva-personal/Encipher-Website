
'use client'
import { useEffect } from 'react';
// import Home from '../home/page';
import { usePathname } from 'next/navigation';


export default function Demo() {
  const router = usePathname()

  useEffect(()=>{
    window.open("https://cogentai.encipherhealth.com/login","_self")

     
     },[])
  

  return (
    <>
    {/* <Home/> */}
    </>
  );
}
