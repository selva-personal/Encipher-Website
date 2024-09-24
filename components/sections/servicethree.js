import Link from "next/link";

export default function ServiceThree() {
  return (
    <div
      id="form_details"
      className="contact2-section-area2 "
      style={{ marginBottom: "86px" }}
    >
      <div className="about7-section-area ">
        <div className="container">
          <div className="row align-items-center">
            <div
              className="col-lg-6"
              data-aos="zoom-out"
              data-aos-duration={1000}
            >
              <div className="about7-images">
                <img
                  src="/assets/images/services/value-added.png"
                  alt="noImage"
                  className="about7images"
                />
              </div>
            </div>
            <div
              className="col-lg-6"
              data-aos="fade-left"
              data-aos-duration={1400}
            >
              <div className="about-7textarea">
                <div
                  className="theme-btn2  margin-b30"
                  data-aos="fade-left"
                  data-aos-duration={1200}
                >
                  <div style={{ width: "100%" }}>
                    <div className="font-16 weight-700 lineh-26 color font-ks theme-get-tex">
                      Value Added Services
                    </div>
                  </div>
                </div>
                <h1
                  className="font-lora font-22 lineh-17 weight-500 margin-b20 color-17"
                  data-aos="fade-left"
                  data-aos-duration={1000}
                >
                  Improving healthcare through data analysis, remote monitoring,
                  and chronic management
                </h1>
                <p className="font-ks font-16 weight-500 color-hp lineh-26 margin-b24">
                  <a
                    href="/blog/ai-powered-precision-the-modern-approach-to-medical-coding-and-billing"
                    style={{ color: "rgb(39, 54, 255)" }}
                  >
                    Predictive Risk Analysis
                  </a>{" "}
                  employs data for future event forecasting, aiding risk
                  mitigation and informed decision-making. Remote Patient
                  Monitoring (RPM) technology enables healthcare providers to
                  monitor patients remotely, improving care and reducing clinic
                  visits. Chronic Care Management (CCM) coordinates care, plans,
                  and manages medications to enhance outcomes for chronic
                  patients.
                </p>

                <span
                  className="font-outfit font-20 lineh-16 weight-500  aropaln2 d-inline-block "
                  style={{ color: "#ffffff", marginBottom: "20px" }}
                >
                  Sub Type
                </span>

                <div className="row">
                  <div className="col-lg-6">
                    <div className="uncommonlist">
                      <div className="listarea1">
                        <span className="ts">
                          <i className="fa-solid fa-check" />
                        </span>
                        <p className="font-ks font-16 weight-600 color-h7 lineh-16">
                          Remote Patient Monitoring
                        </p>
                      </div>
                      <div className="listarea2">
                        <span>
                          <i
                            className="fa-solid fa-check"
                            style={{ fontSize: "13px" }}
                          />
                        </span>
                        <p className="font-ks font-16 weight-600 color-h7 lineh-16">
                          Chronic Care Management
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="uncommonlist">
                      <div className="listarea1">
                        <span>
                          <i className="fa-solid fa-check" />
                        </span>
                        <p className="font-ks font-16 weight-600 color-h7 lineh-16">
                          Principle Care Management
                        </p>
                      </div>
                      <div className="listarea2">
                        <span>
                          <i className="fa-solid fa-check" />
                        </span>
                        <p className="font-ks font-16 weight-600 color-h7 lineh-16">
                          Annual Wellness Visit
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="font-ks font-16 weight-500 color-hp lineh-26 margin-t28">
                  Encipher Health uses Predictive Risk Analysis, Remote Patient
                  Monitoring (RPM), and Chronic Care Management (CCM) for
                  enhanced healthcare outcomes.
                </p>
                <div data-aos="fade-up" data-aos-duration={1400}>
                  <Link
                    href="/contact"
                    className="font-ks font-20 weight-700 color lineh-16 shedulebtn3 margin-t32"
                  >
                    Inquire Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
