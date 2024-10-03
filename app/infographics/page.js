"use client";

import Cta3 from "@/components/sections/Cta3";
import Link from "next/link";
import Head from "next/head";
import Script from "next/script";
import dynamic from "next/dynamic";

const Layout = dynamic(() => import("@/components/layout/Layout"), {
  ssr: false,
});
export default function Home() {
  return (
    <>
      <Head>
        <title>
          Maximize Risk Management Efficiency with AI and Predictive Analytics |
          Encipher Health
        </title>
        <meta
          name="description"
          content="Embrace AI and predictive analytics to fortify risk management strategies. Utilize real-time insights for proactive threat detection, agile adaptation, and enhanced efficiency in tackling emerging challenges."
        />
        <link rel="canonical" href="https://encipherhealth.com/infographics" />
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

      <Layout headerStyle={2} footerStyle={2} breadcrumbTitle="Infographics">
        <div className=" section-padding8" style={{ padding: "34px 0 33px" }}>
          <div className="container " style={{ marginBottom: "36px" }}>
            <div className="row" style={{ width: "100%" }}>
              <div
                className="col-lg-12"
                data-aos="fade-down"
                data-aos-duration={800}
              >
                <div className="case-study-header text-center margin-b60"></div>
              </div>
            </div>
            <div className="row">
              <div
                className="col-lg-4"
                data-aos="fade-right"
                data-aos-duration={800}
              >
                <div className="single-portfolio singlecase ">
                  <div className="portfolio-images singleportfolio">
                    <img
                      src="/assets/images/infographics/doctors-discussing.png"
                      alt="noImage"
                      style={{ height: "390px", borderRadius: "5px" }}
                    />
                  </div>
                  <div className="portfolio-textarea">
                    <h1 className="font-24 weight-600 font-outfit lineh-29 color-17 margin-b14">
                      <div className="color-17">
                        Key Benefits of Risk Adjustment
                      </div>
                    </h1>
                    <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      Optimise healthcare with Risk Adjustment! Boost financial
                      stability, ensure accurate reimbursement, and enhance
                      patient care{" "}
                    </p>
                    <div className="portfolio-visible-textarea margin-t">
                      <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                        Target interventions, allocate resources efficiently,
                        and stay compliant.
                      </p>
                      <Link
                        href="/key-benefits-of-risk-adjustment"
                        className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more"
                        style={{ color: "rgb(10, 88, 202)" }}
                      >
                        LEARN MORE{" "}
                        <span>
                          <i className="fa-solid fa-arrow-right-long" />
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="col-lg-4"
                data-aos="fade-down"
                data-aos-duration={800}
              >
                <div className="single-portfolio singlecase">
                  <div className="portfolio-images singleportfolio">
                    <img
                      src="/assets/images/infographics/doctor-monitoring.png"
                      alt="noImage"
                      style={{ height: "390px", borderRadius: "5px" }}
                    />
                  </div>
                  <div className="portfolio-textarea">
                    <h1 className="font-24 weight-600 font-outfit lineh-29 color-17 margin-b14">
                      <div className="color-17">
                        How AI helps in Risk Management
                      </div>
                    </h1>
                    <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      Revolutionise risk management with AI! Harness predictive
                      analytics for proactive threat identification.{" "}
                    </p>
                    <div className="portfolio-visible-textarea margin-t">
                      <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                        Embrace AI to safeguard your future.
                      </p>
                      <Link
                        href="/how-ai-helps-in-risk-management"
                        style={{ color: "rgb(10, 88, 202)" }}
                        className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more"
                      >
                        LEARN MORE{" "}
                        <span>
                          <i className="fa-solid fa-arrow-right-long" />
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="col-lg-4"
                data-aos="fade-left"
                data-aos-duration={800}
              >
                <div className="single-portfolio singlecase">
                  <div className="portfolio-images singleportfolio">
                    <img
                      src="/assets/images/infographics/patient-recovers.png"
                      alt="noImage"
                      style={{ height: "390px", borderRadius: "5px" }}
                    />
                  </div>
                  <div className="portfolio-textarea">
                    <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14">
                      <div className="color-17">Key Features of HCC Coding</div>
                    </h1>
                    <p className="font-outfit weight-400 color-17 lineh-29 font-16">
                      Unveil the power of HCC coding! Accurate risk
                      stratification for patient populations. Capture
                      comprehensive health data for optimal reimbursement.{" "}
                    </p>
                    <div className="portfolio-visible-textarea margin-t">
                      <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                        Leverage AI-assisted coding for precision and
                        efficiency.
                      </p>
                      <Link
                        href="/key-features-of-hcc-coding"
                        className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more"
                        style={{ color: "rgb(10, 88, 202)" }}
                      >
                        LEARN MORE{" "}
                        <span>
                          <i className="fa-solid fa-arrow-right-long" />
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="col-lg-4"
                data-aos="fade-up"
                data-aos-duration={800}
              >
                <div className="single-portfolio singlecase">
                  <div className="portfolio-images singleportfolio">
                    <img
                      src="/assets/images/infographics/doctors-discussing-meat-valitation.png"
                      alt="noImage"
                      style={{ height: "390px", borderRadius: "5px" }}
                    />
                  </div>
                  <div className="portfolio-textarea">
                    <h1 className="font-24 weight-600 font-outfit lineh-29 color-17 margin-b14">
                      <div className="color-17">MEAT Criteria</div>
                    </h1>
                    <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      MEAT Validation Unleashed! Scrutinize the clinical
                      indicators - Monitor, Evaluate, Assess, Treat.Transform
                      your validation process with MEAT excellence!.{" "}
                    </p>
                    <div className="portfolio-visible-textarea margin-t">
                      <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                        Boost compliance, mitigate risks, and elevate healthcare
                        precision.
                      </p>
                      <Link
                        href="/meat-criteria"
                        className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more"
                        style={{ color: "rgb(10, 88, 202)" }}
                      >
                        LEARN MORE{" "}
                        <span>
                          <i className="fa-solid fa-arrow-right-long" />
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              {/* <div
                className="col-lg-4"
                data-aos="fade-up"
                data-aos-duration={800}
              >
                <div className="single-portfolio singlecase">
                  <div className="portfolio-images singleportfolio">
                    <img
                      src="/assets/images/infographics/addressing-challenges.png"
                      alt="noImage"
                      style={{ height: "390px", borderRadius: "5px" }}
                    />
                  </div>
                  <div className="portfolio-textarea">
                    <h1 className="font-24 weight-600 font-outfit lineh-29 color-17 margin-b14">
                      <div className="color-17">Solution of Encipherhealth</div>
                    </h1>
                    <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      Addressing the challenges related to data integration,
                      aggregation, risk identification, coding accuracy,
                      predictive analytics, and documentation improvements{" "}
                    </p>
                    <div className="portfolio-visible-textarea margin-t">
                      <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                        Here's a solution framework for each of these areas.
                      </p>
                      <Link
                        href="/solution-of-encipherhealth"
                        className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more"
                      >
                        LEARN MORE{" "}
                        <span>
                          <i className="fa-solid fa-arrow-right-long" />
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div> */}
              <div
                className="col-lg-4"
                data-aos="fade-up"
                data-aos-duration={800}
              >
                <div className="single-portfolio singlecase">
                  <div className="portfolio-images singleportfolio">
                    <img
                      src="/assets/images/infographics/discussing-hcc-codes.png"
                      alt="noImage"
                      style={{ height: "390px", borderRadius: "5px" }}
                    />
                  </div>
                  <div className="portfolio-textarea">
                    <h1 className="font-24 weight-600 font-outfit lineh-29 color-17 margin-b14">
                      <div className="color-17">
                        HCC risk adjustment coding services
                      </div>
                    </h1>
                    <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      HCC codes are instrumental in accurately categorising
                      health statuses by leveraging diagnostic codes found in
                      medical records.{" "}
                    </p>
                    <div className="portfolio-visible-textarea margin-t">
                      <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                        This critical process significantly enhances risk
                        adjustment methodologies, ultimately leading to
                        increased payment accuracy.
                      </p>
                      <Link
                        href="/hcc-risk-adjustment-coding-services"
                        className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more"
                      >
                        LEARN MORE{" "}
                        <span>
                          <i className="fa-solid fa-arrow-right-long" />
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Cta3 />
      </Layout>
    </>
  );
}

{
  /* <meta
property="og:title"
content="Maximize Risk Management Efficiency with AI and Predictive Analytics | Encipher Health"
/>
<meta
property="og:description"
content="Embrace AI and predictive analytics to fortify risk management strategies. Utilize real-time insights for proactive threat detection, agile adaptation, and enhanced efficiency in tackling emerging challenges."
/>
<meta
property="og:url"
content="https://encipherhealth.com/infographics"
/> */
}
