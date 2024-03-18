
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
  keywords: "raf, hcc coding, risk adjustment, cms hcc, hcc medical coding, hcc coding examples, hcc coding meaning, hcc meaning in coding, raf page, raf score, hcc coding for risk adjustment, risk adjustment search tool, importance of risk adjustment, risk adjustment solution, hcc assistant for better coding, Hierarchical Condition Category Coding"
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
      <body
        className={`${nunito.variable} ${outfit.variable} ${kumbh.variable} ${lora.variable}`}
        style={{
          background: "white",
          margin: "0px",
          padding: "0px",
          width: "100%",
        }}
      >
        {children}
      </body>
    </html>
  );
}
