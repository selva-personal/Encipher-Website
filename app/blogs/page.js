import Head from "next/head";

import Script from "next/script";
import dynamic from "next/dynamic";

const Layout = dynamic(() => import("@/components/layout/Layout"), {
  ssr: false,
});
const BlogPost = dynamic(() => import("@/components/blog/BlogPost"), {
  ssr: false,
});
const Cta3 = dynamic(() => import("@/components/sections/Cta3"), {
  ssr: false,
});

export default function Home() {
  return (
    <>
      <Head>
        <link rel="canonical" href="https://encipherhealth.com/blogs" />
        <title>Blogs Covering Healthcare Technology and Industry</title>
        <meta
          name="description"
          content="Explore the transformative influence of AI on healthcare revenue cycles, examining its role in guaranteeing coding accuracy, utilizing predictive analytics, automating claims processing, tailoring patient financial solutions, and detecting fraud, leading to a redefined landscape of revenue cycle management."
        />
        <meta
          property="og:title"
          content="Blogs Covering Healthcare Technology and Industry"
        />
        <meta
          property="og:description"
          content="Explore the transformative influence of AI on healthcare revenue cycles, examining its role in guaranteeing coding accuracy, utilizing predictive analytics, automating claims processing, tailoring patient financial solutions, and detecting fraud, leading to a redefined landscape of revenue cycle management."
        />
        <meta property="og:url" content="https://encipherhealth.com/blogs" />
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

      <Layout headerStyle={2} footerStyle={2} breadcrumbTitle="Our Blogs">
        <div>
          <div className="cloginner-3-sevtion-area  ">
            <div
              className="container"
              style={{ marginTop: "80px", marginBottom: "80px" }}
            >
              <div className="row">
                <BlogPost showItem={10} style={2} showPagination />
              </div>
            </div>
          </div>

          <Cta3 />
        </div>
      </Layout>
    </>
  );
}
