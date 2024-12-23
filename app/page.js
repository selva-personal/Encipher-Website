"use client";
import Layout from "@/components/layout/Layout";
import Script from "next/script";
import dynamic from "next/dynamic";
import Head from "next/head";

const Welcome2 = dynamic(() => import("@/components/sections/Welcome2"), {
  ssr: false,
});
const About2 = dynamic(() => import("@/components/sections/About2"), {
  ssr: false,
});
const WhoWeServe = dynamic(() => import("../app/who-we-serve/page"), {
  ssr: false,
});
const Client3 = dynamic(() => import("@/components/sections/Client3"), {
  ssr: false,
});
const WorksFlow = dynamic(() => import("../app/workflow/page"), {
  ssr: false,
});
const Service2 = dynamic(() => import("@/components/sections/Service2"), {
  ssr: false,
});
const Counter1 = dynamic(() => import("@/components/sections/Counter1"), {
  ssr: false,
});
const Video = dynamic(() => import("@/components/sections/Video"), {
  ssr: false,
});
const Client6 = dynamic(() => import("@/components/sections/Client6"), {
  ssr: false,
});
const Certificate = dynamic(() => import("@/components/sections/Certificate"), {
  ssr: false,
});

const Casestudy1 = dynamic(() => import("@/components/sections/Casestudy1"), {
  ssr: false,
});
const Testimonial2 = dynamic(
  () => import("@/components/sections/Testimonial2"),
  {
    ssr: false,
  }
);
const Testimonial6 = dynamic(
  () => import("@/components/sections/Testimonial6"),
  {
    ssr: false,
  }
);
const Cta3 = dynamic(() => import("@/components/sections/Cta3"), {
  ssr: false,
});
const HomeBlogs = dynamic(() => import("../app/home-blogs/page"), {
  ssr: false,
});

export default function Home() {
  return (
    <>
      <Head>
        <title>
          AI Transforming Healthcare Reimbursements | Encipher Health{" "}
        </title>
        <meta
          name="description"
          content="Explore the impact of AI on healthcare reimbursements, streamlining processes and improving accuracy to ensure timely payments and better patient care."
        />
        <link rel="canonical" href="https://encipherhealth.com/" />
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

        <Script src="https://www.googletagmanager.com/gtag/js?id=G-GJHSNQ0VR0" />
        <Script id="google-analytics">
          {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-GJHSNQ0VR0');
        `}
        </Script>
        <Script
          key="unwantedChunk"
          src="/_next/static/chunks/app/layout.js"
          defer={true}
        ></Script>
      </Head>

      {/* <Welcome /> */}

      <Layout headerStyle={2} footerStyle={2} color="black">
        {/* <NotificationEvents /> */}
        <Welcome2 />
        <About2 />
        <WhoWeServe />

        <Client3 />
        <Service2 />
        <WorksFlow />

        <Counter1 />

        <Client6 />
        <Video />
        <Certificate />
        {/* <Casestudy1 /> */}
        <HomeBlogs />
        {/* <Pricing1 /> */}
        <Testimonial6 />
        <Testimonial2 />

        {/* <Blog2 /> */}
        {/* <Contact2 /> */}
        {/* <Location/>  */}
        <Cta3 background="url(/_next/static/media/background3.af0d7641.png)" />
        {/* <Events /> */}
      </Layout>
      <noscript>
        <iframe
          src="https://www.googletagmanager.com/ns.html?id=GTM-592TFMH6"
          title="Google Tag Manager"
          height={0}
          width={0}
          style={{ display: "none", visibility: "hidden" }}
        ></iframe>
      </noscript>
    </>
  );
}

{
  /* <meta
property="og:title"
content="Introduction Video: AI-Powered Touchless Transparency"
/>
<meta
property="og:description"
content="Explore how contact-free automation, powered by state-of-the-art AI, ensures visibility and accountability in every process step."
/>
<meta property="og:url" content="https://encipherhealth.com/" /> */
}
