'use client'

import Layout from "@/components/layout/Layout";
import Link from "next/link";

import About2 from "@/components/sections/About2";
// import Blog2 from "@/components/sections/Blog2"
import Casestudy1 from "@/components/sections/Casestudy1";
import Client2 from "@/components/sections/Client2";
// import Company1 from "@/components/sections/Company1"
import Contact2 from "@/components/sections/Contact2";
import Counter1 from "@/components/sections/Counter1";
import Cta3 from "@/components/sections/Cta3";
import Events from "@/components/sections/events";
import Certificate from "@/components/sections/Certificate";
import Location from "@/components/sections/Location";

// import Pricing1 from "@/components/sections/Pricing1"
import Service2 from "@/components/sections/Service2";
import Testimonial6 from "@/components/sections/Testimonial6";
import Testimonial2 from "@/components/sections/Testimonial2";
import Welcome2 from "@/components/sections/Welcome2";
import Client6 from "@/components/sections/Client6";
import Client3 from "@/components/sections/Client3";
import NotificationEvents from "@/components/toaster/page";
import WorksFlow from "../workflow/page";
import Video from "@/components/sections/Video";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Head from "next/head";
import Script from "next/script";


export default function Home() {

  const router=useRouter()


  useEffect(() => {
     const currentPath = window.location.pathname;
     fetch(currentPath)
       .then((response) => {
         if (!response.ok) {
           if (response.status === 404) {
          //  setShowTerminal(false);
          console.log("not found")
           }
       
           
         } 
       })
       .catch((error) => {
         console.error("Error fetching data:", error);
       });
   }, [router]);





  const background = "url(/_next/static/media/background3.af0d7641.png)";
  return (
    <>
     {/* <Head>
     <title>hii</title>
        <meta
          name="description"
          content="hi"
        />
           <Script  src="https://www.googletagmanager.com/gtag/js?id=G-D3BLE12QN0" />
      <Script id="google-analytics" strategy="lazyOnload">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-D3BLE12QN0');
        `}
      </Script>
</Head> */}
     <Script src="https://www.googletagmanager.com/gtag/js?id=G-D3BLE12QN0" />
      <Script id="google-analytics" strategy="lazyOnload">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-D3BLE12QN0');
        `}
      </Script>
      {/* <title>Introduction Video: AI-Powered Touchless Transparency
</title> */}
      <meta property="og:title" content="Introduction Video: AI-Powered Touchless Transparency
"></meta>
        <meta property="og:description" content="Explore how contact-free automation, powered by state-of-the-art AI, ensures visibility and accountability in every process step."/>
  <Layout headerStyle={2} footerStyle={2} color="black">
    <NotificationEvents />
    <Welcome2 />
    <About2 />

    {/* <Company1 /> */}


    {/* <Client2 /> */}
    <Client3 />
    <WorksFlow />
    <Service2 />

    <Counter1 />
    <Video />

    <Client6 />
    <Certificate />
    <Casestudy1 />
    {/* <Pricing1 /> */}
    <Testimonial2 />
    <Testimonial6 />

    {/* <Blog2 /> */}
    {/* <Contact2 /> */}
    {/* <Location/>  */}
    <Cta3 background="url(/_next/static/media/background3.af0d7641.png)" />
    {/* <Events /> */}
  </Layout>
    
    </>
   
    
  );
}
