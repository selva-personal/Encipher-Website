import Layout from "@/components/layout/Layout";
import { HomeOutlined, UserAddOutlined } from "@ant-design/icons";
import { Breadcrumb } from "antd";
import Head from "next/head";
import Script from "next/script";
export default function Home() {
  return (
    <>
      <Head>
        <title>How AI Helps in Risk Management</title>
        <meta
          name="description"
          content="Embrace AI to fortify risk management. Utilize predictive analytics and real-time insights for proactive threat detection and agile adaptation."
        />
        <link
          rel="canonical"
          href="https://encipherhealth.com/how-ai-helps-in-risk-management"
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

      <Layout
        headerStyle={2}
        footerStyle={2}
        breadcrumbTitle="How AI helps in Risk Management"
      >
        <div>
          <div className="serviceleft-section-area section-padding5">
            <div className="container">
              <div className="row">
                <div className="col-lg-1" />
                <div className="col-lg-10">
                  <div className="breadlittle1">
                    <div className="breadlittle">
                      <Breadcrumb
                        items={[
                          {
                            href: "/",
                            title: <HomeOutlined />,
                          },
                          {
                            href: "/infographics",
                            title: (
                              <>
                                {/* <UserAddOutlined /> */}
                                <span>Infographics</span>
                              </>
                            ),
                          },
                          {
                            title: "How AI helps in Risk Management",
                          },
                        ]}
                      />
                    </div>
                  </div>
                  <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b30">
                    Transform risk management with AI! Harness predictive
                    analytics for proactive threat identification. Enhance
                    decision-making through real-time insights. Improve
                    efficiency and accuracy in risk assessment. Embrace AI to
                    safeguard your future.
                  </p>{" "}
                  <div className="serviceauthior-area p-0 serviceauthior-area34 ">
                    <div style={{ display: "flex", justifyContent: "center" }}>
                      <img
                        loading="lazy"
                        src="/assets/images/infographics/how-ai-helps-in-risk-management.png"
                        alt="noImage"
                        style={{ marginBottom: "20px" }}
                      />
                    </div>
                    <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b20">
                      Revolutionize{" "}
                      <a
                        href="/cogentai"
                        style={{
                          color: "rgb(39, 54, 255)",
                          marginRight: "3px",
                        }}
                      >
                        risk management
                      </a>{" "}
                      with AI! Employ predictive analytics for proactive threat
                      detection, enabling swift response to potential risks.
                      Leverage real-time insights to enhance decision-making,
                      ensuring agile adaptation to evolving scenarios. Boost
                      efficiency and accuracy in risk assessment, mitigating
                      vulnerabilities effectively. Embrace AI as your strategic
                      ally in safeguarding your organization's future. By
                      harnessing the power of artificial intelligence, you can
                      stay ahead of threats, optimize operations, and maintain
                      resilience in the face of uncertainty.
                    </p>
                    <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b20">
                      Embrace this transformative technology to elevate your
                      risk management capabilities and fortify your organization
                      against emerging challenges.
                    </p>{" "}
                    <div
                      className="postsocial-area"
                      style={{ marginBottom: "86px" }}
                    >
                      <div style={{ display: "flex", flexDirection: "row" }}>
                        <div>
                          {" "}
                          <p className="font-ks fon-16 lineh-16 weight-600 color-30">
                            Tags:
                          </p>
                        </div>

                        <div>
                          <div className="font-ks font-16 lineh-16 weight-500 color-30 flex-direction-column">
                            <div style={{ marginBottom: "10px" }}>
                              Risk Adjustment&nbsp;&nbsp;&nbsp;&nbsp;{" "}
                              <span>|</span>
                              &nbsp;&nbsp;&nbsp;&nbsp;
                            </div>
                            <div style={{ marginBottom: "10px" }}>
                              {" "}
                              Coding Accuracy&nbsp;&nbsp;&nbsp;&nbsp;{" "}
                              <span>|</span>
                              &nbsp;&nbsp;&nbsp;&nbsp;
                            </div>
                            <div style={{ marginBottom: "10px" }}>
                              {" "}
                              Data Integration&nbsp;&nbsp;&nbsp;&nbsp;{" "}
                              <span>|</span>
                              &nbsp;&nbsp;&nbsp;&nbsp;
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
}

{
  /* <meta
property="og:title"
content="How AI Helps in Risk Management | Encipher Health"
/>
<meta
property="og:description"
content="Embrace AI to fortify risk management. Utilize predictive analytics and real-time insights for proactive threat detection and agile adaptation."
/>
<meta
property="og:url"
content="https://encipherhealth.com/how-ai-helps-in-risk-management"
/> */
}
