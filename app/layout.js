import { Kumbh_Sans, Nunito, Outfit, Lora } from "next/font/google";
import "/public/assets/css/plugins/bootstrap.min.css";
import "/public/assets/css/plugins/font-awesome-pro.css";
import "/public/assets/css/plugins/nice-select.css";
import "/public/assets/css/plugins/swiper.bundle.css";
import "/public/assets/icon/font-awesome/css/all.css";
// import "/public/assets/css/plugins/owl.carousel.min.css"
import "/public/assets/css/plugins/modal-video.min.css";
import "/public/assets/css/plugins/mobile.css";
import "/public/assets/css/plugins/aos.css";
import "/public/assets/css/typography.css";
import "/public/assets/css/master.css";
import "/public/assets/css/plugins/responsive.css";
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
  title: "Encipher Health",
  description: "AI Transforming Healthcare Reimbursements",
  keywords:
    "raf, hcc coding, risk adjustment, cms hcc, hcc medical coding, hcc coding examples, hcc coding meaning, hcc meaning in coding, raf page, raf score, hcc coding for risk adjustment, risk adjustment search tool, importance of risk adjustment, risk adjustment solution, hcc assistant for better coding, Hierarchical Condition Category Coding, meat, meat criteria",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {" "}
        <meta
          name="google-site-verification"
          content="S69gmgYqbHa32qMpypFn6yQ1N21KI8yuBvJvXpgLyKQ"
        />
        <meta name="keywords" content={metadata.keywords} />
      </head>
      <script id="google-tag-manager" strategy="afterInteractive">
  {typeof window !== 'undefined' && (function (w, d, s, l, i) {
    w[l] = w[l] || [];
    w[l].push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
    var f = d.getElementsByTagName(s)[0],
      j = d.createElement(s),
      dl = l != "dataLayer" ? "&l=" + l : "";
    j.async = true;
    j.src = "https://www.googletagmanager.com/gtm.js?id=" + i + dl;
    f.parentNode.insertBefore(j, f);
  })(window, document, "script", "dataLayer", "GTM-592TFMH6")}
</script>


      <body
        className={`${nunito.variable} ${outfit.variable} ${kumbh.variable} ${lora.variable} antialiased text-gray-800 dark:bg-black dark:text-gray-400`}
        style={{
          background: "white",
          margin: "0px",
          padding: "0px",
          width: "100%",
        }}
      >
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-592TFMH6"
            height="0"
            width="0"
            style="display:none;visibility:hidden"
          ></iframe>
        </noscript>
        {children}
      </body>
    </html>
  );
}
