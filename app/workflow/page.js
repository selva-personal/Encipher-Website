"use client";
import Head from "next/head";
import Script from "next/script";
export default function WorksFlow() {
  return (
    <>
      <Head>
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
      <div>
        <div
          className="serviceleft-section-area "
          style={{ marginBottom: "40px", marginTop: "40px" }}
        >
          <div className="container">
            <div className="row">
              <div className="col-lg-1" />
              <div className="col-lg-10">
                <div
                  className="col-lg-12"
                  // data-aos="fade-down"
                  // data-aos-duration={800}
                  style={{ marginTop: "30px" }}
                >
                  <div
                    className="case-study-header text-center "
                    style={{ marginBottom: "36px" }}
                  >
                    <h2 className="font-outfit font-44 weight-600 lineh-52 color-17">
                      Process Flow
                    </h2>
                  </div>
                  <div
                    className="case-study-header text-center margin-b60"
                    style={{ marginBottom: "30px" }}
                  >
                    <p className="font-outfit font-16 lineh-26 color-26 weight-500 margin-b">
                      A Provider Assistant tool in EHR systems swiftly
                      identifies coding deficiencies, aligns documentation with
                      HCC criteria, ensuring accurate billing, compliance, and
                      improved documentation.
                    </p>
                  </div>
                </div>

                <div className="serviceauthior-area p-0 margin-b20 serviceauthior-area34">
                  <div style={{ display: "flex", justifyContent: "center" }}>
                    <img
                      loading="lazy"
                      src="/assets/images/work flow/Process-flow.gif"
                      alt="noImage"
                      style={{
                        marginBottom: "20px",
                        width: "100%",
                        height: "auto",
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
