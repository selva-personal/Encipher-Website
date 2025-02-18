"use client";
import { useState } from "react";

import Script from "next/script";
import Head from "next/head";

export default function Home() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [shouldAutoplay, setShouldAutoplay] = useState(false);

  const toggleVideo = () => {
    setIsPlaying(true);
    setShouldAutoplay(true);
  };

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
      <div style={{ width: "100%", height: "100%" }}>
        <div className="client10-section-area ">
          <div className="container">
            <div className="blog-11-section-area  margin-b30">
              <div className="column align-items-center">
                <div
                  className="col-lg-12"
                  data-aos="fade-center"
                  data-aos-duration={800}
                ></div>
              </div>
              <div className="container">
                <div
                  className="row"
                  style={{ marginTop: "42px", marginBottom: "36px" }}
                >
                  <div
                    className="col-lg-12"
                    data-aos="fade-down"
                    data-aos-duration={800}
                    style={{ marginTop: "30px" }}
                  >
                    <div className="case-study-header text-center ">
                      <h2 className="font-outfit font-44 weight-600 lineh-52 color-17">
                        AI-Enhanced Touchless Transparency
                      </h2>
                    </div>
                  </div>
                </div>

                <div className="row">
                  <div
                    className="col-lg-12"
                    data-aos="fade-down"
                    data-aos-duration={800}
                    style={{}}
                  >
                    <div
                      className="case-study-header text-center margin-b60"
                      style={{ marginBottom: "30px" }}
                    >
                      <p className="font-outfit font-16 lineh-26 color-26 weight-500 margin-b"  style={{ textAlign: "justify" }}>
                        Touchless automation, empowered by the latest AI
                        progress, ensures that every step of the process is
                        visible and accountable, thanks to its ability to
                        operate without physical contact and leverage advanced
                        artificial intelligence technologies.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      width: "100%",
                    }}
                  >
                    <div className="row align-items-center">
                      <div className="col-lg-12 col-md-12">
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                          }}
                        >
                          <div>
                            <div className="containermain">
                              {!isPlaying ? (
                                <>
                                  <img
                                    loading="lazy"
                                    src="/assets/images/video/video-cover-image.png"
                                    alt="Snow"
                                  />
                                  <button
                                    className="btn"
                                    onClick={toggleVideo}
                                    style={{
                                      display: "flex",
                                      justifyContent: "center",
                                      alignItems: "center",
                                    }}
                                  >
                                    <img
                                      loading="lazy"
                                      src="/assets/images/video/button-pause.png"
                                      style={{ height: "60px" }}
                                      alt="noImage"
                                    ></img>
                                  </button>
                                </>
                              ) : (
                                <div
                                  className="videoposter"
                                  style={{
                                    width: "50%",
                                    height: "50%",
                                    margin: "auto",
                                    boxShadow: "0 3px 10px rgb(0 0 0 / 0.2)",
                                  }}
                                >
                                  <video
                                    id="videoPlayer"
                                    controls
                                    width="100%"
                                    height="100%"
                                    controlsList="nodownload"
                                    autoPlay={shouldAutoplay}
                                    onEnded={() => setShouldAutoplay(false)}
                                  >
                                    <source
                                      src="/assets/images/video/product-explanation-video.mp4"
                                      type="video/mp4"
                                    />
                                  </video>
                                </div>
                              )}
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
      </div>
    </>
  );
}
