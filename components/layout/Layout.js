"use client";
import AOS from "aos";
import { useEffect, useState } from "react";
import BackToTop from "../elements/BackToTop";
import Breadcrumb from "./Breadcrumb";
import MobileMenu from "./MobileMenu";
import Script from "next/script";
import Head from "next/head";
import dynamic from "next/dynamic";

const Header2 = dynamic(() => import("./header/Header2"), {
  ssr: false,
});
const Footer2 = dynamic(() => import("./footer/Footer2"), {
  ssr: false,
});

export default function Layout({
  headerStyle,
  footerStyle,
  headTitle,
  breadcrumbTitle,
  children,
  color,
  img,
}) {
  const [scroll, setScroll] = useState(0);
  // Moblile Menu
  const [isMobileMenu, setMobileMenu] = useState(false);
  const handleMobileMenu = () => setMobileMenu(!isMobileMenu);

  useEffect(() => {
    AOS.init();

    document.addEventListener("scroll", () => {
      const scrollCheck = window.scrollY > 100;
      if (scrollCheck !== scroll) {
        setScroll(scrollCheck);
      }
    });
  }, []);
  return (
    <>
      <Head>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-GJHSNQ0VR0" />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-GJHSNQ0VR0');
        `}
        </Script>
        <Script type="application/ld+json">
          {`
         "@context": "http://www.schema.org",
         "@type": "WebSite",
         "name": "Encipher Health",
         "alternateName": "Encipher Health Inc.",
          "url": "https://encipherhealth.com/"
         `}
        </Script>
        <script type="application/ld+json">
          {`{
            "@context": "https://schema.org/",
            "@type": "WebSite",
            "name": "Encipher Health",
            "url": "https://encipherhealth.com/",
            "description": "Explore the impact of AI on healthcare reimbursements, streamlining processes and improving accuracy to ensure timely payments and better patient care.",
            "publisher": {
              "@type": "Organization",
              "name": "Encipher Health",
              "logo": {
                "@type": "ImageObject",
                "url": "https://encipherhealth.com/logo.png",
                "width": 600,
                "height": 60
              }
            },
            "potentialAction": {
              "@type": "SearchAction",
              "target": "https://encipherhealth.com/search?q={search_term_string}",
              "query-input": "required name=search_term_string"
            }
          }`}
        </script>
      </Head>

      {headerStyle == 2 ? (
        <Header2
          scroll={scroll}
          isMobileMenu={isMobileMenu}
          handleMobileMenu={handleMobileMenu}
          color={color}
        />
      ) : null}

      <MobileMenu
        isMobileMenu={isMobileMenu}
        handleMobileMenu={handleMobileMenu}
      />

      {breadcrumbTitle && (
        <Breadcrumb breadcrumbTitle={breadcrumbTitle} img={img} />
      )}

      {children}

      {footerStyle == 2 ? <Footer2 /> : null}

      <BackToTop />
    </>
  );
}
