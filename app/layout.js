"use client";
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
import { useRouter } from "next/navigation";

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

const getMetaContent = (path) => {
  switch (path) {
    case "/":
      return {
        title: "AI Transforming Healthcare Reimbursements | Encipher Health ",
        description:
          "Explore the impact of AI on healthcare reimbursements, streamlining processes and improving accuracy to ensure timely payments and better patient care.",
      };
    case "/solutions":
      return {
        title: "Explore Our Healthcare Data Integration & Analytics Solutions",
        description:
          "DIntegrate data from various healthcare systems, ensure coding accuracy with AI, and utilize predictive analytics for proactive interventions and compliance.",
      };

    case "/cogentai":
      return {
        title: "Efficient Healthcare Coding Enabled by Real-Time Documentation",
        description:
          "Cogent AI conducts real-time clinical documentation assessment, ensuring accuracy in coding, compliance, and efficiency in healthcare workflows.",
      };
    case "/sedateai":
      return {
        title: "Precise Anesthesia Coding with Sedate AI: ASA Code Precision",
        description:
          "Ensuring accurate ASA code determination for precise billing and compliance in anesthesia coding workflows, it boosts efficiency and accuracy for improved patient care.",
      };
    case "/contact":
      return {
        title: "Contact Us | Encipher Health",
        description:
          "Eager to discover more about our company, healthcare technology, or risk adjustment coding & auditing solutions? Reach out to us now.",
      };
    case "/about-us":
      return {
        title:
          "About Us | Encipher Health - AI Transforming Healthcare Reimbursements",
        description:
          "We are revolutionizing the healthcare risk adjustment arena for payers, providers, and medical coders through our AI-powered solutions.",
      };
    case "/services":
      return {
        title: "Healthcare Risk Adjustment Coding Services",
        description:
          "Encipher Health provides vital Risk Adjustment Coding and RADV Audit services for accurate patient documentation, revenue optimization, and compliance risk mitigation",
      };
    case "/casestudy":
      return {
        title: "Case Study Precision Coding Challenge",
        description:
          "Discover how Encipher Health's automated coding solution transformed a healthcare provider's manual coding challenges, leading to accurate RAF scores and revenue optimization.",
      };
    case "/infographics":
      return {
        title:
          "Maximize Risk Management Efficiency with AI and Predictive Analytics",
        description:
          "Embrace AI and predictive analytics to fortify risk management strategies. Utilize real-time insights for proactive threat detection, agile adaptation, and enhanced efficiency in tackling emerging challenges.",
      };

    case "/key-benefits-of-risk-adjustment":
      return {
        title: "Key Benefits of Risk Adjustment",
        description:
          "Embrace AI to enhance risk management. Utilize predictive analytics and real-time insights for efficiency and accuracy in tackling emerging challenges.",
      };
    case "/how-i-helps-in-risk-management":
      return {
        title: "How AI helps in Risk Management",
        description:
          "Embrace AI to fortify risk management. Utilize predictive analytics and real-time insights for proactive threat detection and agile adaptation.",
      };
    case "/key-features-of-hcc":
      return {
        title: "Elevate Coding Strategy: HCC Methodologies",
        description:
          "Unlock new avenues for optimizing patient care and financial stability with HCC coding. Achieve accuracy, efficiency, and compliance for improved outcomes.",
      };
    case "/meat-validation":
      return {
        title: "MEAT Validation: Ensure Maximum Validity",
        description:
          "Examine clinical indicators for precise documentation and coding. Enhance compliance, mitigate risks, and improve healthcare precision with MEAT Validation excellence.",
      };
    case "/solution-of-encipherhealth":
      return {
        title: "Encipherhealth Solutions: Comprehensive Healthcare Solutions",
        description:
          "Explore Encipherhealth's tailored solution framework addressing data integration, risk identification, coding accuracy, predictive analytics, and documentation improvements in healthcare.",
      };
    case "/hcc-risk-adjustment-coding-services":
      return {
        title: "HCC Risk Adjustment Coding: Enhancing Payment Accuracy",
        description:
          "Mastering HCC coding is essential for healthcare providers and payers to optimize reimbursement strategies and ensure payments accurately reflect patients' health conditions.",
      };

    default:
      return {
        title: "AI Transforming Healthcare Reimbursements | Encipher Health ",
        description:
          "Explore the impact of AI on healthcare reimbursements, streamlining processes and improving accuracy to ensure timely payments and better patient care.",
      };
  }
};

// export const metadata = {
//   keywords:
//     "raf, hcc coding, risk adjustment, cms hcc, hcc medical coding, hcc coding examples, hcc coding meaning, hcc meaning in coding, raf page, raf score, hcc coding for risk adjustment, risk adjustment search tool, importance of risk adjustment, risk adjustment solution, hcc assistant for better coding, Hierarchical Condition Category Coding,encipher,encipher health,encipherhealth",
// };

export default function RootLayout({ children }) {
  const router = useRouter();
  const meta = getMetaContent(router.pathname);
  return (
    <html lang="en">
      <Head>
        <title>{meta.title}</title>
        <meta property="og:title" content={meta.title} />
        <meta property="og:description" content={meta.description} />
        <meta
          name="google-site-verification"
          content="S69gmgYqbHa32qMpypFn6yQ1N21KI8yuBvJvXpgLyKQ"
        />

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
