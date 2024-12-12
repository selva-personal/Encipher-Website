import { ArrowRightOutlined } from "@ant-design/icons";
import Link from "next/link";

export default function CogentAIBlogs() {
  return (
    <>
      <div className="blog-7-section-area section-padding8">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 m-auto">
              <div className="blog-7-header text-center margin-b60">
                <h2 className="font-lora font-44 lineh-52 weight-500  margin-b20">
                  Our Latest Blog News
                </h2>
              </div>
            </div>
          </div>
          <div className="row">
            <div
              className="col-lg-4 col-md-6"
              data-aos="fade-right"
              data-aos-duration={1200}
            >
              <div className=" blog7boxarea">
                <div className="blog1-img">
                  <img src="/assets/images/sectioning/blog4.png" alt="blog4" />
                </div>
                <div className=" blog-pdding2">
                  <div className="blog1-text">
                    <span className="font-outfit font-16 lineh-16 weight-500  aropaln222 d-inline-block  ">
                      <p style={{ color: "white", marginBottom: "0px" }}>
                        Healthcare
                      </p>
                    </span>
                  </div>
                  <Link
                    href="blogs/risk-adjustment-programs-for-providers-in-value-based-care"
                    className="font-lora font-24 lineh-30 weight-500 color-h7 margin-b d-inline-block link-hover ts"
                  >
                    Risk Adjustment Programs for Providers in Value-Based Care
                  </Link>
                  <p
                    className="font-16 font-ks lineh-26 weight-500 color-hp margin-b ts"
                    style={{ textAlign: "justify" }}
                  >
                    Expanding value-based contracts with payers burdens clinical
                    teams administratively.
                  </p>
                  <Link
                    href="blogs/risk-adjustment-programs-for-providers-in-value-based-care"
                    className="read-more-link1 font-ks font-16 lineh-16 color-h7 weight-700 d-inline-block ts"
                    style={{ color: "#0a58ca" }}
                  >
                    Read More
                    <ArrowRightOutlined
                      className="icon-arrow"
                      style={{ marginLeft: "5px" }}
                    />
                  </Link>
                </div>
              </div>
            </div>
            <div
              className="col-lg-4 col-md-6"
              data-aos="fade-right"
              data-aos-duration={1000}
            >
              <div className=" blog7boxarea">
                <div className="blog1-img">
                  <img src="/assets/images/sectioning/blog5.png" alt="blog5" />
                </div>
                <div className=" blog-pdding2">
                  <div className="blog1-text">
                    <div className="">
                      <span className="font-outfit font-16 lineh-16 weight-500  aropaln222 d-inline-block  ">
                        <p style={{ color: "white", marginBottom: "0px" }}>
                          Security
                        </p>
                      </span>
                    </div>
                  </div>
                  <Link
                    href="blogs/the-crucial-role-of-hcc-coding-in-health-plans"
                    className="font-lora font-24 lineh-30 weight-500 color-h7 margin-b d-inline-block link-hover ts"
                  >
                    The Crucial Role of HCC Coding in Health Plans
                  </Link>
                  <p
                    className="font-16 font-ks lineh-26 weight-500 color-hp margin-b ts"
                    style={{ textAlign: "justify" }}
                  >
                    The healthcare landscape is rapidly changing, and artificial
                    intelligence (AI) is playing a crucial role.
                  </p>
                  <Link
                    href="blogs/the-crucial-role-of-hcc-coding-in-health-plans"
                    className="read-more-link1 font-ks font-16 lineh-16 color-h7 weight-700  d-inline-block  ts"
                    style={{ color: "#0a58ca" }}
                  >
                    Read More
                    <ArrowRightOutlined
                      className="icon-arrow"
                      style={{ marginLeft: "5px" }}
                    />
                  </Link>
                </div>
              </div>
            </div>
            <div
              className="col-lg-4 col-md-6"
              data-aos="fade-right"
              data-aos-duration={800}
            >
              <div className=" blog7boxarea">
                <div className="blog1-img">
                  <img src="/assets/images/sectioning/blog6.png" alt="blog6" />
                </div>
                <div className=" blog-pdding2">
                  <div className="blog1-text">
                    <div className="">
                      <span className="font-outfit font-16 lineh-16 weight-500  aropaln222 d-inline-block  ">
                        <p style={{ color: "white", marginBottom: "0px" }}>
                          Artificial Intelligence
                        </p>
                      </span>
                    </div>
                  </div>
                  <Link
                    href="blogs/8-ai-revolution-in-prospective-risk-adjustment-strategies"
                    className="font-lora font-24 lineh-30 weight-500 color-h7 margin-b d-inline-block link-hover ts"
                  >
                    8 AI Revolution in Prospective Risk Adjustment Strategies
                  </Link>
                  <p
                    className="font-16 font-ks lineh-26 weight-500 color-hp margin-b ts"
                    style={{ textAlign: "justify" }}
                  >
                    AI integration transforms healthcare, driving efficiency and
                    precision.
                  </p>
                  <Link
                    href="blogs/8-ai-revolution-in-prospective-risk-adjustment-strategies"
                    className="read-more-link1 font-ks font-16 lineh-16 color-h7 weight-700  d-inline-block  ts"
                    style={{ color: "#0a58ca" }}
                  >
                    Read More
                    <ArrowRightOutlined
                      className="icon-arrow"
                      style={{ marginLeft: "5px" }}
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
