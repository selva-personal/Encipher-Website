import { ArrowRightOutlined } from "@ant-design/icons";
import Link from "next/link";

export default function SedateAIBlogs() {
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
                  <img src="/assets/images/sectionimg/blog4.png" alt="" />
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
                    href="/blog/healthcare-efficiency-the-5-essential-features-of-ai-medical-coding-solutions"
                    className="font-lora font-24 lineh-30 weight-500 color-h7 margin-b d-inline-block link-hover ts"
                  >
                    The 5 Essential Features of AI Medical Coding Solutions
                  </Link>
                  <p className="font-16 font-ks lineh-26 weight-500 color-hp margin-b ts" style={{textAlign:"justify"}}>
                    Artificial intelligence reshapes medical coding amidst
                    evolving healthcare landscapes.
                  </p>
                  <Link
                    href="/blog/healthcare-efficiency-the-5-essential-features-of-ai-medical-coding-solutions"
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
                  <img src="/assets/images/sectionimg/blog5.png" alt="" />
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
                    href="/blog/icd-10-what-medical-coders-need-to-know"
                    className="font-lora font-24 lineh-30 weight-500 color-h7 margin-b d-inline-block link-hover ts"
                  >
                    ICD-10: What Medical Coders Need to Know
                  </Link>
                  <p className="font-16 font-ks lineh-26 weight-500 color-hp margin-b ts">
                    Alphanumeric coding enhances specificity in medical
                    classification.
                  </p>
                  <Link
                    href="/blog/icd-10-what-medical-coders-need-to-know"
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
                  <img src="/assets/images/sectionimg/blog6.png" alt="" />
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
                    href="/blog/ai-powered-precision-the-modern-approach-to-medical-coding-and-billing"
                    className="font-lora font-24 lineh-30 weight-500 color-h7 margin-b d-inline-block link-hover ts"
                  >
                    The Modern Approach to Medical Coding and Billing
                  </Link>
                  <p className="font-16 font-ks lineh-26 weight-500 color-hp margin-b ts">
                    Rapid healthcare evolution sees AI transforming medical
                    coding and billing.
                  </p>
                  <Link
                    href="/blog/ai-powered-precision-the-modern-approach-to-medical-coding-and-billing"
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
