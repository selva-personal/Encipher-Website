"use client";

import Link from "next/link";

export default function Service2() {
  return (

      <div
        className="service2-section-areas section-padding8 pt-5 pb-5"
        // style={{ background: "none" }}
      >
        {/* <img
          src="/assets/images/icons2/line2.png"
          alt=""
          className="elementoe5"
        /> */}
          <img loading="lazy"
          src="/assets/images/icons2/line3.png"
          alt=""
          className="elementor-10"
        />
        <div className="container">
          <div
            className="row"
            style={{ display: "flex", justifyContent: "center" }}
          >
            <div
              className="col-lg-12"
              data-aos="fade-down"
              data-aos-duration={800}
            >
              <div className="service-haeder-text text-center margin-b60">
                {/* <span className="maximum font-outfit font-16 lineh-16 color-12 weight-500 margin-b20 d-inline-block">
                  Our Services
                </span> */}
                <h1 className="font-outfit font-44 weight-600 lineh-52 color-17 margin-b20">
                  AI Driven HCC Risk Adjustment Coding Product
                </h1>
              </div>
            </div>
          </div>
          <div
            className="row"
            style={{ display: "flex", justifyContent: "center" }}
          >
            <div
              className="col-lg-6 col-md-8"
              data-aos="fade-down"
              data-aos-duration={1000}
            >
              <div
                className="service-after-before"
                style={{ boxShadow: "0px 0px 16px 0px #888888" }}
              >
                <div className="service2-icon">
                  <img loading="lazy"
                    width={60}
                    // src="/assets/images/al-driven/cogentai-logo.png"
                    src="/assets/images/al-driven/cogentai-logo.webp"
                    alt=""
                  />
                </div>
                <div>
                  <h1 className="font-outfit font-22 weight-600 lineh-22 color-17 margin-b">
                    Cogent AI
                  </h1>
                </div>
                <p className="font-outfit font-16 lineh-26 weight-400 color-15">
                  Cogent AI, a Provider Assistant tool designed for concurrent assessment
                  of clinical documentation within Electronic Health Record
                  (EHR) systems in real-time.
                </p>
                <Link
                  href="/cogentai"
                  className="font-16 font-outfit weight-700 color-17 lineh-26 text-uppercase margin-t32 d-inline-block learn-more"
                >
                  LEARN MORE{" "}
                  <span>
                    <i className="fa-solid fa-arrow-right-long" />
                  </span>
                </Link>
              </div>
            </div>
            <div
              className="col-lg-6 col-md-8"
              data-aos="fade-down"
              data-aos-duration={1200}
            >
              <div
                className="service-after-before"
                style={{ boxShadow: "0px 0px 16px 0px #888888" }}
              >
                <div className="service2-icon">
                  <img loading="lazy"
                    width={60}
                    // src="/assets/images/al-driven/Sedateai-logo.png"
                    src="/assets/images/al-driven/Sedateai-logo.webp"
                    alt=""
                  />
                </div>
                <div>
                  <h1 className="font-outfit font-22 weight-600 lineh-22 color-17 margin-b">
                    Sedate AI
                  </h1>
                </div>
                <p className="font-outfit font-16 lineh-26 weight-400 color-15">
                  Sedate AI, swiftly identifies crucial components including the
                  Anesthesia Procedure, Diagnosis, Postoperative Pain Blocks,
                  and other relevant Anesthesia-related codes.
                </p>
                <Link
                  href="/sedateai"
                  className="font-16 font-outfit weight-700 color-17 lineh-26 text-uppercase margin-t32 d-inline-block learn-more"
                >
                  LEARN MORE{" "}
                  <span>
                    <i className="fa-solid fa-arrow-right-long" />
                  </span>
                </Link>
              </div>
            </div>

            {/* <div className="col-lg-4 col-md-6">
              <div
                className="service-after-before"
                data-aos="fade-up"
                data-aos-duration={1400}
                data-aos-easing="linear"
              >
                <div className="service2-icon">
                  <img src="/assets/images/icons/icon5.png" alt="" />
                </div>
                <Link href="/servicemiddle">
                  <h1 className="font-outfit font-22 weight-600 lineh-22 color-17 margin-b">
                    Change Managment
                  </h1>
                </Link>
                <p className="font-outfit font-16 lineh-26 weight-400 color-15">
                  Consultants analyze current operations and identify areas for
                  improvement in efficiency, productivity, and cost reduction.
                </p>
                <Link
                  href="/servicemiddle"
                  className="font-16 font-outfit weight-700 color-17 lineh-26 text-uppercase margin-t32 d-inline-block learn-more"
                >
                  LEARN MORE{" "}
                  <span>
                    <i className="fa-solid fa-arrow-right-long" />
                  </span>
                </Link>
              </div>
            </div> */}
            {/* <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-duration={1600} data-aos-easing="linear">
                            <div className="service-after-before">
                                <div className="service2-icon">
                                    <img src="/assets/images/icons/icon6.png" alt="" />
                                </div>
                                <Link href="/servicemiddle">
                                    <h1 className="font-outfit font-22 weight-600 lineh-22 color-17 margin-b">Process Improvement
                                    </h1>
                                </Link>
                                <p className="font-outfit font-16 lineh-26 weight-400 color-15">Consultants analyze current
                                    operations and identify areas for improvement in efficiency, productivity, and cost
                                    reduction.</p>
                                <Link href="/servicemiddle" className="font-16 font-outfit weight-700 color-17 lineh-26 text-uppercase margin-t32 d-inline-block learn-more">LEARN
                                    MORE <span><i className="fa-solid fa-arrow-right-long" /></span></Link>
                            </div>
                        </div> */}
          </div>
          {/* <div className="row">
            <div
              className="col-lg-6 col-md-8"
              data-aos="fade-down"
              data-aos-duration={1400}
            >
              <div className="service-after-before">
                <div className="service2-icon">
                  <img width={40} src="/assets/images/icons1/risk-management_9188094.png" alt="" />
                </div>
                <Link href="/servicev2">
                  <h1 className="font-outfit font-22 weight-600 lineh-22 color-17 margin-b">
                    Error Scrutiny
                  </h1>
                </Link>
                <p className="font-outfit font-16 lineh-26 weight-400 color-15">
                  Vigilant scrutiny of medical records is paramount to identify
                  missing diagnoses or potential errors.
                </p>
                <Link
                  href="/servicemiddle"
                  className="font-16 font-outfit weight-700 color-17 lineh-26 text-uppercase margin-t32 d-inline-block learn-more"
                >
                  LEARN MORE{" "}
                  <span>
                    <i className="fa-solid fa-arrow-right-long" />
                  </span>
                </Link>
              </div>
            </div>
            <div
              className="col-lg-6 col-md-8"
              data-aos="fade-up"
              data-aos-duration={1200}
              data-aos-easing="linear"
            >
              <div className="service-after-before">
                <div className="service2-icon">
                  <img width={40} src="/assets/images/icons1/health-screening_12193829.png" alt="" />
                </div>
                <Link href="/servicev2">
                  <h1 className="font-outfit font-22 weight-600 lineh-22 color-17 margin-b">
                    Proactive Health Assessment
                  </h1>
                </Link>
                <p className="font-outfit font-16 lineh-26 weight-400 color-15">
                  Enciphercare Apperception is an analytics solution designed to
                  assist health plans and providers in identifying critical
                  patient health insights
                </p>
                <Link
                  href="/servicemiddle"
                  className="font-16 font-outfit weight-700 color-17 lineh-26 text-uppercase margin-t32 d-inline-block learn-more"
                >
                  LEARN MORE{" "}
                  <span>
                    <i className="fa-solid fa-arrow-right-long" />
                  </span>
                </Link>
              </div>
            </div>
          </div> */}
          {/* <div className="row">
            <div
              className="col-lg-12 text-center"
              data-aos="fade-up"
              data-aos-duration={1200}
            >
              <div className="theme-btn4  d-inline-block margin-left service-center">
                <Link
                  href="/servicev2"
                  className="theme-btn5 font-outfit font-16  weight-700 margin-t32"
                >
                  Learn More{" "}
                  <span>
                    <i className="fa-solid fa-arrow-right-long" />
                  </span>
                </Link>
              </div>
            </div>
          </div> */}
        </div>
        <img loading="lazy"
          src="/assets/images/icons2/halfcircle.png"
          alt=""
          className="elementor-3 aniamtion-key-2"
        />
        {/* <img
          src="/assets/images/icons2/halfcircle.png"
          alt=""
          className="elementor-7 aniamtion-key-2"
        /> */}
      </div>

  );
}

