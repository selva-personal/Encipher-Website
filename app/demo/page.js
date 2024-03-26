
'use client'
import { useEffect } from 'react';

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
