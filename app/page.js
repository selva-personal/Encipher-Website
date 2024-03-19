import Layout from "@/components/layout/Layout";
import Link from "next/link";
import Welcome from "./home/page";
import GoogleAnalytics from "@/util/GoogleAnalytics";
import Head from "next/head";
import Script from "next/script";

export default function Home() {
  return (
    <>
      <Head>
        <title>Design Your Signature Look: Thooni Custom Clothing App</title>
        <meta
          name="description"
          content="Design Your Signature Look: Thooni Custom Clothing App"
        />
      </Head>

      <Script src="https://www.googletagmanager.com/gtag/js?id=G-D3BLE12QN0" />
      <Script id="google-analytics">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-D3BLE12QN0');
        `}
      </Script>

   

      <Welcome />
      <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-592TFMH6"
            height={0}
            width={0}
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
    </>
  );
}
