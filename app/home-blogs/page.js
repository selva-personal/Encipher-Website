import { ArrowRightOutlined } from "@ant-design/icons";
import Link from "next/link";

export default function HomeBlogs() {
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
                    href="blogs/ai-advancements-in-revenue-cycle-management"
                    className="font-lora font-24 lineh-30 weight-500 color-h7 margin-b d-inline-block link-hover ts"
                  >
                    AI Advancements in Revenue Cycle Management
                  </Link>
                  <p
                    className="font-16 font-ks lineh-26 weight-500 color-hp margin-b ts text-justify"
                    style={{ textAlign: "justify" }}
                  >
                    AI integration transforms healthcare, driving efficiency and
                    precision. AI is significantly improving the accuracy and
                    efficiency of this process.
                  </p>
                  <Link
                    href="blogs/ai-advancements-in-revenue-cycle-management"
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
                          Medical Coding
                        </p>
                      </span>
                    </div>
                  </div>
                  <Link
                    href="blogs/icd-10-what-medical-coders-need-to-know"
                    className="font-lora font-24 lineh-30 weight-500 color-h7 margin-b d-inline-block link-hover ts"
                  >
                    ICD-10: What Medical Coders Need to Know
                  </Link>

                  <p
                    className="font-16 font-ks lineh-26 weight-500 color-hp margin-b ts"
                    style={{ textAlign: "justify" }}
                  >
                    WHO introduced ICD-10, replacing ICD-9 for classification
                    needs. Alphanumeric coding enhances specificity in medical
                    classification.
                  </p>
                  <Link
                    href="blogs/icd-10-what-medical-coders-need-to-know"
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
                          Security
                        </p>
                      </span>
                    </div>
                  </div>
                  <Link
                    href="blogs/how-encipher-ai-ensures-healthcare-law-compliance"
                    className="font-lora font-24 lineh-30 weight-500 color-h7 margin-b d-inline-block link-hover ts"
                  >
                    How ENCIPHER AI Ensures Healthcare Law Compliance
                  </Link>
                  <p
                    className="font-16 font-ks lineh-26 weight-500 color-hp margin-b ts"
                    style={{ textAlign: "justify" }}
                  >
                    Tech transfer, compliance vital for modern healthcare's
                    integrity. At the heart of this transition is the location
                    of the health index.
                  </p>
                  <Link
                    href="blogs/how-encipher-ai-ensures-healthcare-law-compliance"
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
          <div className="row">
            <div
              className="col-lg-12 text-center"
              data-aos="fade-up"
              data-aos-duration={1200}
              style={{}}
            >
              <div
                className="theme-btn4  d-inline-block margin-left service-center"
                style={{ marginBottom: "61px" }}
              >
                <Link
                  href="/blogs"
                  className="theme-btn5 font-outfit font-16  weight-700 margin-t10"
                >
                  View More{" "}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
