import Link from "next/link";

export default function ServiceOne() {
  return (
    <div
      id="form_details"
      className="contact2-section-area2 "
      style={{ marginBottom: "100px" }}
    >
      <div className="about7-section-area section-padding5">
        <div className="container">
          <div className="row align-items-center">
            <div
              className="col-lg-6"
              data-aos="zoom-out"
              data-aos-duration={1000}
            >
              <div className="about7-images">
                <img
                  src="/assets/images/services/risk-adjustment.png"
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
                      Risk Adjustment Coding
                    </div>
                  </div>
                </div>
                <h1
                  className="font-lora font-22 lineh-17 weight-500 margin-b20 color-17"
                  data-aos="fade-left"
                  data-aos-duration={1000}
                >
                  Adjusts healthcare payments precisely based on varying medical
                  conditions
                </h1>
                <p className="font-ks font-16 weight-500 color-hp lineh-26 margin-b24">
                  <a
                    href="/blog/risk-adjustment-programs-for-providers-in-value-based-healthcare"
                    style={{ color: "rgb(39, 54, 255)" }}
                  >
                    Risk Adjustment Coding
                  </a>{" "}
                  and RADV Audits are integral for precise patient
                  documentation, revenue optimization, and compliance risk
                  reduction. They guarantee Medicare Advantage data precision,
                  minimizing overpayments and ensuring adherence to CMS
                  standards, thus enhancing healthcare quality.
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
                        {/* <span className="ts"> */}
                        {/* <i className="fa-solid fa-check" /> */}

                        {/* </span> */}
                        <div style={{ width: "11%", height: "11%" }}>
                          <img
                            src="/assets/images/services/pointing-hand-finger-svgrepo-com 1.svg"
                            alt="noImage"
                            className="about7images"
                          />
                        </div>
                        <p className="font-ks font-16 weight-600 color-h7 lineh-16">
                          Retrospective Reviews
                        </p>
                      </div>
                      <div className="listarea2">
                        <div style={{ width: "11%", height: "11%" }}>
                          <img
                            src="/assets/images/services/pointing-hand-finger-svgrepo-com 1.svg"
                            alt="noImage"
                            className="about7images"
                          />
                        </div>
                        <p className="font-ks font-16 weight-600 color-h7 lineh-16">
                          Concurrent Reviews
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="uncommonlist">
                      <div className="listarea1">
                        <div style={{ width: "11%", height: "11%" }}>
                          <img
                            src="/assets/images/services/pointing-hand-finger-svgrepo-com 1.svg"
                            alt="noImage"
                            className="about7images"
                          />
                        </div>
                        <p className="font-ks font-16 weight-600 color-h7 lineh-16">
                          Prospective Reviews
                        </p>
                      </div>
                      <div className="listarea2">
                        <div style={{ width: "11%", height: "11%" }}>
                          <img
                            src="/assets/images/services/pointing-hand-finger-svgrepo-com 1.svg"
                            alt="noImage"
                            className="about7images"
                          />
                        </div>

                        <p className="font-ks font-16 weight-600 color-h7 lineh-16">
                          RADV Audits
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="font-ks font-16 weight-500 color-hp lineh-26 margin-t28">
                  Encipher Health offers crucial Risk Adjustment Coding and RADV
                  Audit services for accurate documentation, revenue
                  optimization, and compliance risk mitigation.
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
