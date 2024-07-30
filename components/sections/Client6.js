"use client";

import { useEffect, useState } from "react";

export default function Client6() {
  const [gifSrc, setGifSrc] = useState(
    "/assets/images/meat valitation/meat-validation.gif"
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setGifSrc("/assets/images/meat valitation/meat-validation-image.png");
    }, 5000); // Change the GIF after 5 seconds (5000 milliseconds)

    // Clear the timer on unmount to avoid memory leaks
    return () => clearTimeout(timer);
  }, []);
  return (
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
                // data-aos="fade-down"
                // data-aos-duration={800}
                style={{ marginTop: "15px" }}
              >
                <div className="case-study-header text-center ">
                  <h1 className="font-outfit font-44 weight-600 lineh-52 color-17">
                    MEAT Validation
                  </h1>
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
                  <p className="font-outfit font-16 lineh-26 color-26 weight-500 margin-b">
                    Encipherhealth validates the M.E.A.T. criteria and detects
                    Clinical Documentation Improvement (CDI) prospects in
                    accordance with CMS guidelines. This entire procedure is
                    accomplished in less than 5 minutes daily, simplifying a
                    traditionally outsourced and time-intensive undertaking.
                  </p>
                </div>
              </div>
            </div>
            <div className="row">
              <div
                className="col-lg-6"
                data-aos="fade-left"
                data-aos-duration={1000}
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  width: "100%",
                }}
              >
                <div className="blogsection-divided">
                  <div className="row align-items-center">
                    <div className="col-lg-12 col-md-12">
                      <div
                        className="blog-divided1 margin-b20"
                        style={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <img
                          loading="lazy"
                          src={gifSrc}
                          alt="noImage"
                          className="  h-100"
                          style={{ width: "100%" }}
                        />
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
  );
}
