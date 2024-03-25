import Link from "next/link";

export default function Footer2() {
  return (
    
      <div className="footer2-section-area">
        <div className="col-11 m-auto">
          <div className="row">
            <div className="col-lg-12" style={{marginTop:'27px'}}>
              <div className="footer-all-padding section-padding5 container">
                <div className="row" >
                  <div className=" col-md-6" style={{width:'48p%'}}>
                    <div className="footer-logo2">
                      <div style={{ width: "163px" }}>
                        <img loading="lazy"
                          // width={140}
                          // height={55}

                          src="/assets/images/icons1/Untitled design 6.png "
                          alt=""
                        />
                      </div>

                      <p className="font-16 lineh-26 color weight-400 font-outfit margin-b24 margin-t">
                        {" "}
                        {/* Include any additional information that may <br /> be
                        relevant or helpful for visitors, such as <br /> FAQs,
                        pricing options, or service packages. <br /> Provide
                        contact details. */}
                      </p>
                      <div className="social2-links">
                        <ul className="space-between" >
                          <li>
                            {/* <Link href="#">
                              <i className="fa-brands fa-facebook-f" />
                            </Link> */}
                            <a
                              href="https://www.facebook.com/profile.php?id=61555319109778" aria-label="facebook"
                              target="_blank"
                            >
                              <i className="fa-brands fa-facebook-f"></i>
                            </a>
                          </li>
                          <li style={{marginLeft:"5px"}}>
                          <a
                              href="https://www.linkedin.com/company/encipher-health-private-limited/?viewAsMember=true" aria-label="linkedin"
                              target="_blank"
                            >
                                 <i className="fa-brands fa-linkedin-in" />
                             
                            </a>
                          </li>
                          <li style={{marginLeft:"5px"}}>
                          
                          <a
                              href="https://www.instagram.com/encipher_health/" aria-label="instagram"
                              target="_blank"
                            >
                           <i className="fa-brands fa-instagram" />
                          </a>
                          </li>
                          {/* <li>
                            <Link href="#" className="ml1">
                              <i className="fa-brands fa-youtube" />
                            </Link>
                          </li> */}
                        </ul>
                      </div>
                    </div>
                  </div>
                
                  <div className=" col-md-6 userfull footeSpace" style={{width:'29%', }}>
                    <div className="our-service-area">
                      <h1 className="font-20 color-21 lineh-20 font-outfit margin-b24 weight-600">
                        Useful Links
                      </h1>
                      <div className="servicefooter-list">
                        <ul>
                          <li>
                            <Link
                              href="/solutions"
                              className="font-outfit font-16 color-21 lineh-16 weight-400"
                            >
                              Solutions
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/cogentai"
                              className="font-outfit font-16 color-21 lineh-16 weight-400 margin-t d-inline-block"
                            >
                              Cogent AI
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/sedateai"
                              className="font-outfit font-16 color-21 lineh-16 weight-400 margin-t d-inline-block"
                            >
                             Sedate AI
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/services"
                              className="font-outfit font-16 color-21 lineh-16 weight-400 margin-t d-inline-block"
                            >
                             Services
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/about-us"
                              className="font-outfit font-16 color-21 lineh-16 weight-400 margin-t d-inline-block"
                            >
                             Our Vision
                            </Link>
                          </li>
                         
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-2 col-md-6" >
                    <div className="our-service-area" style={{width:"266px"}}>
                      <h1 className="font-20 color-21 lineh-20 font-outfit margin-b24 weight-600">
                        Contact Us
                      </h1>
                      <div className="servicefooter-list" >
                        <ul>
                          <li>
                            <div className="email4">
                              <img loading="lazy"
                                src="/assets/images/icons/email4.svg"
                                alt=""
                              />
                              <div
                             
                                className="font-16 lineh-24 color-21 weight-400 font-outfit" style={{marginLeft:'13px'}}
                              >
                                contact@encipherhealth.com
                              </div>
                            </div>
                          </li>
                          <li style={{marginBottom:"36px"}}>
                            <div className="email4 margin-t margin-b10">
                              <img loading="lazy"
                               style={{marginTop:"-48px"}}
                                src="/assets/images/icons/location3.svg"
                                alt=""
                              />
                              <div
                                className="font-16 lineh-24 color-21 weight-400 font-outfit"
                                style={{ marginLeft: "18px" }}
                              >
                                1007 N Orange St. 4th Floor Ste. 1382 Wilmington,
                                <br />  New Castle, DE- 19801
                              </div>
                            </div>
                          </li>
                          {/* <li>
                            <div className="email4 margin-t">
                              <img
                                style={{marginTop:"-67px"}}
                                src="/assets/images/icons/location3.svg"
                                alt=""
                              />
                              <div
                                className="font-16 lineh-24 color-21 weight-400 font-outfit"
                                style={{ marginLeft: "18px", marginTop:"-20px" }}
                              >
                                Flat No: 4, Vallalar Street Pallikaranai, Chennai<br/>
                               TN- 600100
                              </div>
                            </div>
                          </li> */}
                          <li>
                            <div className="email4 margin-t">
                              <img loading="lazy"
                                style={{marginTop:"-48px"}}
                                src="/assets/images/icons/location3.svg"
                                alt=""
                              />
                              <div
                                className="font-16 lineh-24 color-21 weight-400 font-outfit"
                                style={{ marginLeft: "18px", marginTop:"-7px" }}
                              >
                               No 11, Ground Floor, Tek Tower, <br></br> OMR, Thoraipakkam, <br/>Chennai, 
                               TN- 600097
                              </div>
                            </div>
                          </li>
                          <li>
                            <div className="email4 margin-t">
                              <img loading="lazy"
                                src="/assets/images/icons/phone5.svg"
                                alt=""
                              />
                              <div
                                className="font-16 lineh-24 color-21 weight-400 font-outfit "
                                style={{marginLeft:"9px"}}
                              >
                                +1 (302) 956-4566
                              </div>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

  {/* <div className="col-lg-3 col-md-6">
                    <div className="our-service-area">
                      <h1 className="font-20 color-21 lineh-20 font-outfit margin-b24 weight-600">
                        Our services
                      </h1>
                      <div className="servicefooter-list">
                        <ul>
                          <li>
                            <Link
                              href="/servicev2"
                              className="font-outfit font-16 color-21 lineh-16 weight-400 margin-t d-inline-block "
                            >
                              Precision HCC code detection
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/servicev2"
                              className="font-outfit font-16 color-21 lineh-16 weight-400 margin-t d-inline-block"
                            >
                            
                              Diligence in RAF Score
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/servicev2"
                              className="font-outfit font-16 color-21 lineh-16 weight-400 margin-t d-inline-block"
                            >
                             
                              Error Scrutiny
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/servicev2"
                              className="font-outfit font-16 color-21 lineh-16 weight-400 margin-t d-inline-block"
                            >
                              Proactive Health Assessment
                            </Link>
                          </li>
                       
                        </ul>
                      </div>
                    </div>
                  </div> */}
                  {/* <div className="col-lg-3 col-md-6">
                    <div className="our-service-area">
                      <h1 className="font-20 color-21 lineh-20 font-outfit margin-b24 weight-600">
                        Contact Us
                      </h1>
                      <div className="email4">
                        <img src="/assets/images/icons/email4.svg" alt="" />
                        <Link
                          href="/mailto:info@taxvice.com"
                          className="font-16 lineh-24 color-21 weight-400 font-outfit"
                        >
                          contact@encipherhealth.com
                        </Link>
                      </div>
                      <div className="email4 margin-t">
                        <img src="/assets/images/icons/location3.svg" alt="" />
                        <Link
                          href="/mailto:info@taxvice.com"
                          className="font-16 lineh-24 color-21 weight-400 font-outfit"
                        >
                          Encipher Health Inc. 1007 N<br /> Orange St. 4th Floor Ste.
                          1382<br /> Wilmington, New Castle - 19801 
                        
                        
                        </Link>
                      </div>
                      <div className="email4 margin-t">
                        <img src="/assets/images/icons/location3.svg" alt="" />
                        <Link
                          href="/mailto:info@taxvice.com"
                          className="font-16 lineh-24 color-21 weight-400 font-outfit"
                        >
                          Flat No:4, Vallalar Street
                          <br /> Pallikaranai, chennai <br /> Tamil Nadu -
                          600100
                        </Link>
                      </div>
                      <div className="email4 margin-t">
                        <img src="/assets/images/icons/phone5.svg" alt="" />
                        <Link
                          href="/tel:123-456-7890"
                          className="font-16 lineh-24 color-21 weight-400 font-outfit "
                        >
                          +91-4447835097
                        </Link>
                      </div>
                    </div>
                  </div>
                   */}
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* <div className="border-10" /> */}
        <div className="copyright">
          <div className="row">
            <div className="col-lg-12 text-center">
              <div className="copyright1">
                <p className="font-outfit font-16 lineh-26 weight-400 ">
                  {/* © {new Date().getFullYear()} Business Consulting Consalt. All
                  Rights Reserved Designed By Fleexstudio */}{" "}
                  <div className="font-outfit font-16 lineh-26 weight-400 ">
                    {" "}
                    © 2024 Encipher Health Inc. All rights reserved.
                    {/* <Link href="/about1">&nbsp;Privacy Policy</Link>. */}
                  </div>
                </p>
              </div>
            </div>
          </div>
        </div>
        <img loading="lazy"
          src="/assets/images/elementor/elementor14.png"
          alt=""
          className="elementor-14"
        />
      </div>
    
  );
}
