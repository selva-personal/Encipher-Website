import Link from "next/link";

export default function Casestudy1() {
  return (
   
   
      <div className=" " style={{ display:'flex' ,justifyContent:'center',backgroundColor: "#F5F6FE",}}>
        {/* <img
          src="/assets/images/icons2/halfcircle.png"
          alt=""
          className="elementor-5 aniamtion-key-1"
        /> */}
        <div className="container " >
          <div className="row">
            <div
              className="col-lg-12"
              data-aos="fade-down"
              data-aos-duration={800}
              style={{}}
            >
              <div className="case-study-header text-center margin-b60">
                {/* <span className="maximum font-outfit font-16 lineh-16 color-12 weight-500 margin-b20 d-inline-block">
                  Case Study
                </span> */}
                <h1 className="font-outfit font-44 weight-600 lineh-52 color-17" style={{marginTop:"70px"}}>
                  View Our Blogs 
                </h1>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-4">
              <div className="single-portfolio singlecase">
                <div className="portfolio-images singleportfolio">
                  <img  loading="lazy" src="/assets/images/home-blog/ai-advancements-in-revenue-cycle-management.png" alt="" />
                </div>
                <div className="portfolio-textarea portfolio-textarea1">
                  <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14">
                    <div className="color-17">
                      AI Advancements in Revenue Cycle Management
                    </div>
                  </h1>
                  <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                    AI integration transforms healthcare, driving efficiency and
                    precision.{" "}
                  </p>
                  <div className="portfolio-visible-textarea margin-t">
                    <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      AI is significantly improving the accuracy and efficiency
                      of this process.
                    </p>
                    <Link
                      href="/blog/ai-advancements-in-revenue-cycle-management"
                      className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more"
                    >
                      LEARN MORE{" "}
                      <span>
                        <i className="fa-solid fa-arrow-right-long" />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="single-portfolio singlecase">
                <div className="portfolio-images singleportfolio">
                  <img loading="lazy" src="/assets/images/home-blog/icd-10-what-medical-coders-need-to-know.png" alt="" />
                </div>
                <div className="portfolio-textarea portfolio-textarea1">
                  <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14">
                    <div className="color-17">
                      ICD-10: What Medical Coders Need to Know
                    </div>
                  </h1>
                  <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                    WHO introduced ICD-10, replacing ICD-9 for classification
                    needs.{" "}
                  </p>
                  <div className="portfolio-visible-textarea margin-t">
                    <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      Alphanumeric coding enhances specificity in medical
                      classification.
                    </p>
                    <Link
                      href="/blog/icd-10-what-medical-coders-need-to-know"
                      className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more"
                    >
                      LEARN MORE{" "}
                      <span>
                        <i className="fa-solid fa-arrow-right-long" />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="single-portfolio singlecase">
                <div className="portfolio-images singleportfolio">
                  <img loading="lazy" src="/assets/images/home-blog/Elevating-Healthcare.png" alt="" />
                </div>
                <div className="portfolio-textarea portfolio-textarea1">
                  <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14">
                    <div className="color-17">
                      How ENCIPHER AI Ensures Healthcare Law Compliance
                    </div>
                  </h1>
                  <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                    Tech transfer, compliance vital for modern healthcare's
                    integrity.{" "}
                  </p>
                  <div className="portfolio-visible-textarea margin-t">
                    <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      At the heart of this transition is the location of the
                      health index.
                    </p>
                    <Link
                      href="/blog/how-encipher-ai-ensures-healthcare-law-compliance"
                      className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more"
                    >
                      LEARN MORE{" "}
                      <span>
                        <i className="fa-solid fa-arrow-right-long" />
                      </span>
                    </Link>
                  </div>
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
              <div className="theme-btn4  d-inline-block margin-left service-center" style={{marginBottom:"61px"}}>
                <Link
                  href="/blogs"
                  className="theme-btn5 font-outfit font-16  weight-700 margin-t32"
                >
                  View More{" "}
                  {/* <span>
                    <i className="fa-solid fa-arrow-right-long" />
                  </span> */}
                </Link>
              </div>
            </div>
          </div>
        </div>
        {/* <img
          src="/assets/images/icons2/line4.png"
          alt=""
          className="elementor-11"
        /> */}
      </div>
  
  );
}
