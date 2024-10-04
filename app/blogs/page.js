import Head from "next/head";
import data from "../../util/blog.json";
import Script from "next/script";
import dynamic from "next/dynamic";
import { ArrowRightOutlined } from "@ant-design/icons";
import Link from "next/link";

const Layout = dynamic(() => import("@/components/layout/Layout"), {
  ssr: false,
});
const Cta3 = dynamic(() => import("@/components/sections/Cta3"), {
  ssr: false,
});

export default function Home({ item }) {
  return (
    <>
      <Head>
        <link rel="canonical" href="https://encipherhealth.com/blogs" />
        <title>Blogs Covering Healthcare Technology and Industry</title>
        <meta
          name="description"
          content="Explore the transformative influence of AI on healthcare revenue cycles, examining its role in guaranteeing coding accuracy, utilizing predictive analytics, automating claims processing, tailoring patient financial solutions, and detecting fraud, leading to a redefined landscape of revenue cycle management."
        />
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
                {data.map((item) => (
                  <div
                    className="col-lg-4 col-md-6"
                    data-aos="fade-right"
                    data-aos-duration={1200}
                  >
                    <div
                      className=" blog7boxarea"
                      style={{ boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px" }}
                    >
                      <div className="blog1-img">
                        <img
                          src={`/assets/images/sectionimg/${item.img}`}
                          alt="NoImage"
                        />
                      </div>
                      <div className=" blog-pdding2">
                        <div className="blog1-text">
                          <span className="font-outfit font-16 lineh-16 weight-500  aropaln222 d-inline-block  ">
                            <p style={{ color: "white", marginBottom: "0px" }}>
                              {item.colorTag ? item.colorTag : "Health Care"}
                            </p>
                          </span>
                        </div>
                        <Link
                          href={item.id}
                          className="font-lora font-24 lineh-30 weight-500 color-h7 margin-b d-inline-block link-hover ts"
                        >
                          {item.title}
                        </Link>
                        <p className="font-16 font-ks lineh-26 weight-500 color-hp margin-b ts">
                          {item.category}
                        </p>
                        <Link
                          href={item.id}
                          className="read-more-link1 font-ks font-16 lineh-16 color-h7 weight-700 d-inline-block ts"
                          style={{ color: "#0a58ca" }}
                        >
                          Learn More
                          <ArrowRightOutlined
                            className="icon-arrow"
                            style={{ marginLeft: "5px" }}
                          />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <Cta3 />
        </div>
      </Layout>
    </>
  );
}

// <meta
// property="og:title"
// content="Blogs Covering Healthcare Technology and Industry"
// />
// <meta
// property="og:description"
// content="Explore the transformative influence of AI on healthcare revenue cycles, examining its role in guaranteeing coding accuracy, utilizing predictive analytics, automating claims processing, tailoring patient financial solutions, and detecting fraud, leading to a redefined landscape of revenue cycle management."
// />
// <meta property="og:url" content="https://encipherhealth.com/blogs" />
