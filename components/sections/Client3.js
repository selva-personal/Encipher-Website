import Link from "next/link";

export default function Client3() {
  return (
    
      <div className="client2-scetion-area service2-section-areas-first " style={{paddingBottom:"86px", paddingTop:"86px"}}>
        <img loading="lazy"
          src="/assets/images/icons2/line2.png"
          alt=""
          className="elementoe5"
        />
        <div className="container">
          <div className="row align-items-center " style={{marginBottom:'25px'}}>
            <div
              className="col-lg-6"
              // data-aos="fade-left"
              // data-aos-duration={1000}
            >
              <div className="client2-textarea">
                {/* <span className="finance1 font-16 font-nunito lineh-16 weight-600 color-25 margin-b24">
                  Practice Areas
                </span> */}
                <h1 className="font-lora font-44 weight-600 color-ni lineh-54 margin-b">
                  Healthcare Data Integration: Enhancing Information Management{" "}
                  <span className="success font-44 lineh-54 color-25" 
                  style={{border:"none"}}
                  >
                    Solutions
                  </span>
                </h1>
                <p className="font-outfit font-16 lineh-26 color-26 weight-500 margin-b">
                  AI-driven coding enhances documentation accuracy, while
                  predictive analytics support proactive interventions and
                  personalized care management strategies. These practices not
                  only facilitate better documentation but also aid in
                  compliance with regulatory requirements, helping providers
                  understand their patient population's risk distribution and
                  areas for improvement.
                  {/* We believe that informed clients make
                  better financial decisions. As <br /> part of our service,
                  we'll provide educational resources and <br /> workshops to
                  help you enhance your financial knowledge. */}
                </p>
                <p className="font-outfit font-16 lineh-26 color-26 weight-500">
                  By employing algorithms and analytics, healthcare providers
                  can efficiently identify patients at risk for chronic
                  conditions or high-risk medical issues. 
{/*                   
                  After gaining insights
                  into your goals, we'll conduct a thorough <br /> analysis of
                  your current financial statusto go any consultants. */}
                </p>
                {/* <Link
                  href="/casestudy1"
                  className="font-16 lineh-16 font-outfit weight-700 color unlock-btn margin-t32"
                  style={{ background:" linear-gradient(90deg, rgba(28,8,139,254) 0%, rgba(0,94,224,238) 100%)"}}
                 
                >
                  Discover Our Solutions{" "}
                  <span>
                      <i className="fa-solid fa-arrow-right-long" />
                    </span>
                </Link> */}
               
                <div
              className="col-lg-12 text-start"
              data-aos="fade-up"
              data-aos-duration={1200}
            >
              <div className=" d-inline-block margin-left service-center" style={{marginTop:'5px'}}>
                <Link
                  href="/solutions"
                  className="theme-btn5 font-outfit font-14  weight-700 margin-t32"
                >
                   Discover Our Solutions{" "}
                  {/* <span>
                    <i className="fa-solid fa-arrow-right-long" />
                  </span> */}
                </Link>
              </div>
            </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div
                className="animation-3ss"
                data-aos="fade-left"
                data-aos-duration={1000}
              >
                <div className="service3-boxarea1 margin-b30">
                  <div className="service3-icon">
                    <img loading="lazy" width={40} src="/assets/images/management-solution/Data-Integration.png" alt="" />
                  </div>
                  <div className="service3-auhtor3">
                    <div
                     className="color-ni">
                      <h1 className="font-outfit font-24 lineh-30 weight-600 color-ni margin-b">
                        Data Integration & Aggregation
                      </h1>
                    </div>
                    <p className="font-16 font-outfit lineh-26 color-26">
                      Integrate data from multiple sources, such as Electronic
                      Health Records (EHRs), claims data, lab results and other
                      relevant healthcare systems.
                    </p>
                  </div>
                </div>
              </div>
              <div
                className="animation-3ss"
                data-aos="fade-left"
                data-aos-duration={1200}
              >
                <div className="service3-boxarea1 margin-b30">
                  <div className="service3-icon">
                    <img loading="lazy" width={40} src="/assets/images/management-solution/Risk -dentification.png" alt="" />
                  </div>
                  <div className="service3-auhtor3">
                    <div
                     className="color-ni">
                      <h1 className="font-outfit font-24 lineh-30 weight-600 color-ni margin-b">
                        Risk Identification & Stratification
                      </h1>
                    </div>
                    <p className="font-16 font-outfit lineh-26 color-26">
                      Utilize algorithms and analytics to identify patients with
                      potential chronic conditions or high-risk medical
                      conditions.
                    </p>
                  </div>
                </div>
              </div>
              <div
                className="animatin-3ss"
                data-aos="fade-left"
                data-aos-duration={1400}
              >
                <div className="service3-boxarea1">
                  <div className="service3-icon">
                    <img loading="lazy" width={40} src="/assets/images/management-solution/Coding-Accuracy.png" alt="" />
                  </div>
                  <div className="service3-auhtor3">
                    <div
                     className="color-ni">
                      <h1 className="font-lora font-24 lineh-30 weight-600 color-ni margin-b">
                        Coding Accuracy
                      </h1>
                    </div>
                    <p className="font-16 font-nunito lineh-26 color-26">
                      AI driven capability to assign appropriate codes to
                      patients based on their health status and medical
                      conditions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
         <img  loading="lazy" 
          src="/assets/images/icons2/halfcircle.png"
          alt=""
          className="elementor-7 aniamtion-key-2"
        />
      </div>
  
  );
}
