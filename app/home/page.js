'use client'

import Layout from "@/components/layout/Layout";
import Link from "next/link";

// import About2 from "@/components/sections/About2";
// import Blog2 from "@/components/sections/Blog2"
// import Casestudy1 from "@/components/sections/Casestudy1";
import Client2 from "@/components/sections/Client2";
// import Company1 from "@/components/sections/Company1"
import Contact2 from "@/components/sections/Contact2";
// import Counter1 from "@/components/sections/Counter1";
// import Cta3 from "@/components/sections/Cta3";

// import Certificate from "@/components/sections/Certificate";



// import Service2 from "@/components/sections/Service2";
// import Testimonial6 from "@/components/sections/Testimonial6";
// import Testimonial2 from "@/components/sections/Testimonial2";
// import Welcome2 from "@/components/sections/Welcome2";
// import Client6 from "@/components/sections/Client6";
// import Client3 from "@/components/sections/Client3";
// import NotificationEvents from "@/components/toaster/page";
// import WorksFlow from "../workflow/page";
// import Video from "@/components/sections/Video";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Head from "next/head";
import Script from "next/script";
import dynamic from 'next/dynamic';
// import WhoWeServe from "../who-we-serve/page";


const NotificationEvents = dynamic(() => import('@/components/toaster/page'), {
  ssr: false
});


const Welcome2 = dynamic(() => import('@/components/sections/Welcome2'), {
  ssr: false
});
const About2 = dynamic(() => import('@/components/sections/About2'), {
  ssr: false
});
const WhoWeServe = dynamic(() => import('../who-we-serve/page'), {
  ssr: false
});
const Client3 = dynamic(() => import('@/components/sections/Client3'), {
  ssr: false
});
const WorksFlow = dynamic(() => import('../workflow/page'), {
  ssr: false
});
const Service2 = dynamic(() => import('@/components/sections/Service2'), {
  ssr: false
});
const Counter1 = dynamic(() => import('@/components/sections/Counter1'), {
  ssr: false
});
const Video = dynamic(() => import('@/components/sections/Video'), {
  ssr: false
});
const Client6 = dynamic(() => import('@/components/sections/Client6'), {
  ssr: false
});
const Certificate = dynamic(() => import('@/components/sections/Certificate'), {
  ssr: false
});

const Casestudy1 = dynamic(() => import('@/components/sections/Casestudy1'), {
  ssr: false
});
const Testimonial2 = dynamic(() => import('@/components/sections/Testimonial2'), {
  ssr: false
});
const Testimonial6 = dynamic(() => import('@/components/sections/Testimonial6'), {
  ssr: false
});
const Cta3 = dynamic(() => import('@/components/sections/Cta3'), {
  ssr: false
});
// const Layout = dynamic(() => import('@/components/layout/Layout'), {
//   ssr: false
// });




export default function Home() {

 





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
    {/* <NotificationEvents /> */}
    <Welcome2 />
    <About2 />
    <WhoWeServe/>

    
    <Client3 />
    <Service2 />
    <WorksFlow />
 

    <Counter1 />
  

    <Client6 />
    <Video />
    <Certificate />
    <Casestudy1 />
    {/* <Pricing1 /> */}
    <Testimonial6 />
    <Testimonial2 />
   

    {/* <Blog2 /> */}
    {/* <Contact2 /> */}
    {/* <Location/>  */}
    <Cta3 background="url(/_next/static/media/background3.af0d7641.png)" />
    {/* <Events /> */}
  </Layout>
    
    </>
   
    
  );
}
