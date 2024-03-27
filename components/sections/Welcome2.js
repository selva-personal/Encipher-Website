import Link from "next/link";

export default function Welcome2() {
  return (
    
      <div className="welcome2-section-area">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-5">
              <div
                className="welcome2-textarea"
                data-aos="fade-right"
                data-aos-duration={1000}
              >
                {/* <span className="maximum font-outfit font-16 lineh-16 color-12 weight-500 margin-b24 d-inline-block">
                  Maximize Your Potential with Expert Consultation
                </span> */}
                <span className="font-outfit font-16 lineh-16 weight-500  aropaln2 d-inline-block margin-b24 bg-color-voilet" >
                   
                   Maximize Your Potential with Expert Consultation
                    </span>
                <h1 className="font-outfit font-56 weight-600 lineh-64 color-17 margin-b18">
                  Empower Revenue Growth With <span className="succes">AI</span>
                  <br /> Enabled Medical Coding Assistance
                </h1>
                <p className="font-16 lineh-26 color-17 weight-400 font-outfit">
                  Enhance Precision, Boost Efficiency, Expedite Results
                </p>
                <div
                  className="theme-btn4 margin-t32 d-inline-block margn-left"
                  data-aos="fade-up"
                  data-aos-duration={1200}
                >
                  <Link
                    href="/contact"
                    className="theme-btn5 font-outfit font-14  weight-700 "
                    style={{marginRight:"10px"}}
                  >
                    Get Start{" "}
                    {/* <span>
                      <i className="fa-solid fa-arrow-right-long" />
                    </span> */}
                  </Link>
                  <Link
                    href="#videowork"
                    className="theme-btn5 font-outfit font-14  weight-700 "
                  >
                  Watch Now  {" "}
                    {/* <span>
                      <i className="fa-solid fa-arrow-right-long" />
                    </span> */}
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-lg-1" />
            <div
              className="col-lg-6"
              data-aos="zoom-out"
              data-aos-duration={1200}
            >
              <div className="welcome2-images-area margin-b40">
                <div className="welcome-imgs-area">
                  <div className="main-img">
                 
                    <img loading="lazy"
                    tabIndex="-1"
                      // src="/assets/images/welcome/welcome-encipher.png"
                      src="/assets/images/welcome/welcome-encipher.webp"
                      alt=""
                      height='auto'

                      className="main-imgs"
                    />
                  <div className="ecommer ecommer-img" >
                    <img loading="lazy"
                    tabIndex="-1"
                      // src="/assets/images/welcome/Cogentai-Dashboard.png"
                      src="/assets/images/welcome/Cogentai-Dashboard.webp"
                      alt=""
                      className=" aniamtion-key-2 img-welcome1"
                      data-aos="fade-left"
                      data-aos-duration={1400}
                      width={350}
                      // min-height='auto'  
                      style={{borderRadius:"10px"}}
                    />
                    </div>
                  </div>
                  <img
                  tabIndex="-1"
                    // src="/assets/images/icons2/round.png"
                    src="/assets/images/welcome/round.webp"
                    alt=""
                    className="elementor-8 aniamtion-key-1"
                  />
                  <img
                  tabIndex="-1"
                    // src="/assets/images/icons2/halfcircle.png"
                    src="/assets/images/welcome/halfcircle.webp"
                    alt=""
                    className="elementor9 aniamtion-key-2"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <img
          src="/assets/images/icons2/line1(1).png"
          alt=""
          className="elementor-6"
        />
      </div>
    
  );
}
