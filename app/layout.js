import { Kumbh_Sans, Nunito, Outfit, Lora } from "next/font/google";
import Head from "next/head";
import "../public/assets/css/plugins/bootstrap.min.css";
import "../public/assets/css/plugins/font-awesome-pro.css";
import "../public/assets/css/plugins/nice-select.css";
import "../public/assets/css/plugins/swiper.bundle.css";
import "../public/assets/icon/font-awesome/css/all.css";
// import "/public/assets/css/plugins/owl.carousel.min.css"
import "../public/assets/css/plugins/modal-video.min.css";
import "../public/assets/css/plugins/mobile.css";
import "../public/assets/css/plugins/aos.css";
import "../public/assets/css/typography.css";
import "../public/assets/css/master.css";
import "../public/assets/css/plugins/responsive.css";
import Script from "next/script";

const nunito = Nunito({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--nunito-font-family",
  display: "swap",
});
const outfit = Outfit({
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--outfit-font-family",
  display: "swap",
});
const kumbh = Kumbh_Sans({
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--kumbh-font-family",
  display: "swap",
});
const lora = Lora({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--lora-font-family",
  display: "swap",
});

export const metadata = {
  title: "home",
  description: "AI Transforming Healthcare Reimbursements",
  keywords:
    "raf, hcc coding, risk adjustment, cms hcc, hcc medical coding, hcc coding examples, hcc coding meaning, hcc meaning in coding, raf page, raf score, hcc coding for risk adjustment, risk adjustment search tool, importance of risk adjustment, risk adjustment solution, hcc assistant for better coding, Hierarchical Condition Category Coding,encipher,encipher health,encipherhealth",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <Head>
        <title>
          AI Transforming Healthcare Reimbursements | Encipher Health
        </title>
        <meta
          name="description"
          content="Explore the impact of AI on healthcare reimbursements, streamlining processes and improving accuracy to ensure timely payments and better patient care."
        />
        <meta
          name="google-site-verification"
          content="S69gmgYqbHa32qMpypFn6yQ1N21KI8yuBvJvXpgLyKQ"
        />

        <meta name="keywords" content={metadata.keywords} />
        <link rel="stylesheet" href="../public/assets/css/master.css"></link>
        <link
          rel="import"
          href="../public/assets/css/plugins/bootstrap.min.css"
        ></link>
        <link
          rel="import"
          href="../public/assets/css/plugins/font-awesome-pro.css"
        ></link>
        <link
          rel="import"
          href="../public/assets/css/plugins/nice-select.css"
        ></link>
        <link
          rel="import"
          href="../public/assets/css/plugins/swiper.bundle.css"
        ></link>
        <link
          rel="import"
          href="../public/assets/icon/font-awesome/css/all.css"
        ></link>
        <link
          rel="import"
          href="../public/assets/css/plugins/modal-video.min.css"
        ></link>
        <link
          rel="import"
          href="../public/assets/css/plugins/mobile.css"
        ></link>
        <link rel="import" href="../public/assets/css/plugins/aos.css"></link>
        <link rel="import" href="../public/assets/css/typography.css"></link>
        <link
          rel="import "
          href="../public/assets/css/plugins/responsive.css"
        ></link>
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
      </Head>

      <body
        className={`${nunito.variable} ${outfit.variable} ${kumbh.variable} ${lora.variable}`}
        style={{
          background: "white",
          margin: 0,
          padding: 0,
          width: "100%",
        }}
      >
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-592TFMH6"
            title="Google Tag Manager"
            height={0}
            width={0}
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        {children}
      </body>
    </html>
  );
}
