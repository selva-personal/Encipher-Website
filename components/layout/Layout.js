
'use client'
import AOS from 'aos'
import { useEffect, useState } from "react"
import BackToTop from '../elements/BackToTop'
import Breadcrumb from './Breadcrumb'
import MobileMenu from './MobileMenu'

// import Footer2 from './footer/Footer2'

// import Header2 from './header/Header2'
import Script from 'next/script'
import Head from 'next/head'

import dynamic from 'next/dynamic';


const Header2 = dynamic(() => import('./header/Header2'), {
  ssr: false
});
const Footer2 = dynamic(() => import('./footer/Footer2'), {
    ssr: false
  });


export default function Layout({ headerStyle, footerStyle, headTitle, breadcrumbTitle, children ,color,img}) {
    const [scroll, setScroll] = useState(0)
    // Moblile Menu
    const [isMobileMenu, setMobileMenu] = useState(false)
    const handleMobileMenu = () => setMobileMenu(!isMobileMenu)

    useEffect(() => {
        // const WOW = require('wowjs')
        // window.wow = new WOW.WOW({
        //     live: false
        // })
        // window.wow.init()
        AOS.init()

        document.addEventListener("scroll", () => {
            const scrollCheck = window.scrollY > 100
            if (scrollCheck !== scroll) {
                setScroll(scrollCheck)
            }
        })
    }, [])
    return (
        <> 
         <Head>

      
     
      </Head>
      <Script src="https://www.googletagmanager.com/gtag/js?id=G-D3BLE12QN0" />
      <Script id="google-analytics" strategy="lazyOnload"> 
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-D3BLE12QN0');
        `}
      </Script>
      
           
            {headerStyle == 2 ? <Header2 scroll={scroll} isMobileMenu={isMobileMenu} handleMobileMenu={handleMobileMenu}  color={color}/> : null}
         
            <MobileMenu  isMobileMenu={isMobileMenu} handleMobileMenu={handleMobileMenu}/>


            {breadcrumbTitle && <Breadcrumb breadcrumbTitle={breadcrumbTitle}  img={img}/>}

            {children}

            
            {footerStyle == 2 ? < Footer2 /> : null}
           

            <BackToTop />
        </>
    )
}
