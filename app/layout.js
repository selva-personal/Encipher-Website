import Head from "next/head";
import { Outfit } from "next/font/google";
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

const outfit = Outfit({
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--outfit-font-family",
  display: "swap",
});

export const metadata = {
  title: "AI-Powered Risk Adjustment Solutions for Healthcare",
  description:
    "Transform healthcare coding with AI-driven insights. Enhance accuracy, boost efficiency, and empower revenue growth with Encipher Health.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />

        {/* <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
        <link
          href="https://fonts.googleapis.com/css?family=Open+Sans:400,600,300"
          rel="stylesheet"
          type="text/css"
        /> */}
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
        className={`${outfit.variable}`}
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
