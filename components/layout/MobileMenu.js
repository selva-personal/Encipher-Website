import ScheduleEventss from "@/app/scheduleEventMobile/page";
import Link from "next/link";
import { useState } from "react";
export default function MobileMenu({ isMobileMenu, handleMobileMenu }) {
  const [isActive, setIsActive] = useState({
    status: false,
    key: "",
  });
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openEventScdule = () => {
    // setIsModalOpen(true);
    window.open("https://calendly.com/contact-encipherhealth/ai-transforming-healthcare-reimbursements", "_blank")
  };
  const handleToggle = (key) => {
    if (isActive.key === key) {
      setIsActive({
        status: false,
      });
    } else {
      setIsActive({
        status: true,
        key,
      });
    }
  };
  return (
    <>
      <div className="mobile-header mobile-header-4 d-block d-lg-none homepagesmall">
        <div className="container-fluid">
          <div className="col-12">
            <div className="mobile-header-elements">
              <div className="mobile-logo">
                <Link href="/">
                  <div style={{ width: "129px" }}>
                    <img
                      src="/assets/images/icons1/Untitled design 6.png"
                      alt=""
                    />
                  </div>
                </Link>
              </div>
              <div
                className="mobile-nav-icon dots-menu"
                onClick={handleMobileMenu}
              >
                <i className="fa-solid fa-bars" style={{ color: "black" }} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`mobile-sidebar ${isMobileMenu ? "mobile-menu-active" : ""}`}
      >
        <div className="logoicons-area">
          <div className="logos">
            <Link href="/home">
              <div style={{ width: "129px" }}>
                <img src="/assets/images/icons1/Untitled design 6.png" alt="" />
              </div>
            </Link>
          </div>
          <div className="menu-close" onClick={handleMobileMenu}>
            <i className="fa-solid fa-xmark" style={{ color: "white" }} />
          </div>
        </div>
        <div className="mobile-nav">
          <ul className="mobile-nav-list mobile-nav-list2">
            <li className="has-sub hash-has-sub">
              {/* <span
                className={
                  isActive.key == 1
                    ? "submenu-button submenu-opened"
                    : "submenu-button"
                }
                onClick={() => handleToggle(1)}
              >
                <em />
              </span> */}
              <Link href="/" className="font-ks font-16 weight-500 color">
                Home{" "}
              </Link>
              {/* <ul
                className="sub-menu"
                style={{ display: `${isActive.key == 1 ? "block" : "none"}` }}
              >
                <li>
                  <Link
                    href="/index1"
                    className="font-ks font-16 weight-500 color"
                  >
                    Law Consulting 01
                  </Link>
                </li>
                <li>
                  <Link
                    href="/index7"
                    className="font-ks font-16 weight-500 color"
                  >
                    Law Consulting 02
                  </Link>
                </li>
                <li>
                  <Link
                    href="/index3"
                    className="font-ks font-16 weight-500 color"
                  >
                    Tax Consulting 01
                  </Link>
                </li>
                <li>
                  <Link
                    href="/index8"
                    className="font-ks font-16 weight-500 color"
                  >
                    Tax Consulting 02
                  </Link>
                </li>
                <li>
                  <Link
                    href="/index2"
                    className="font-ks font-16 weight-500 color"
                  >
                    Business Consulting 01
                  </Link>
                </li>
                <li>
                  <Link
                    href="/index5"
                    className="font-ks font-16 weight-500 color"
                  >
                    Business Consulting 02
                  </Link>
                </li>
                <li>
                  <Link
                    href="/index4"
                    className="font-ks font-16 weight-500 color"
                  >
                    Finance Consulting 01
                  </Link>
                </li>
                <li>
                  <Link
                    href="/index6"
                    className="font-ks font-16 weight-500 color"
                  >
                    Finance Consulting 02
                  </Link>
                </li>
                <li>
                  <Link
                    href="/index9"
                    className="font-ks font-16 weight-500 color"
                  >
                    Insurance Consulting 01
                  </Link>
                </li>
                <li>
                  <Link
                    href="/index10"
                    className="font-ks font-16 weight-500 color"
                  >
                    Insurance Consulting 02
                  </Link>
                </li>
                <li>
                  <Link
                    href="/index11"
                    className="font-ks font-16 weight-500 color"
                  >
                    Visa Consulting 01
                  </Link>
                </li>
                <li>
                  <Link
                    href="/index12"
                    className="font-ks font-16 weight-500 color"
                  >
                    Visa Consulting 02
                  </Link>
                </li>
              </ul> */}
            </li>

            <li className="has-sub hash-has-sub">
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div>
                  <Link
                    href="/solutions"
                    className="font-ks font-16 weight-500 color"
                  >
                    Solution{" "}
                  </Link>
                </div>
                {/* <div style={{color:"white"}}  
        
        
        className={
                  isActive.key == 2
                    ? "submenu-button submenu-opened"
                    : "submenu-button"
                }  onClick={() => {
              console.log("click")
              handleToggle(2)}}>
                
                +
                
                </div> */}
                <div
                  style={{ color: "white" }}
                  className="submenu-button"
                  onClick={() => {
                    console.log("click");
                    handleToggle(2);
                  }}
                >
                  {isActive.key === 2 && (
                    <span style={{ fontSize: "30px" }}>-</span>
                  )}
                  {isActive.key !== 2 && (
                    <span style={{ fontSize: "30px" }}>+</span>
                  )}
                </div>
              </div>

              {/* <div  onClick={() => {
              console.log("click")
              handleToggle(2)}}>
             <span
                className={
                  isActive.key == 2
                    ? "submenu-button submenu-opened"
                    : "submenu-button"
                }
               
              >
                <em />
              </span>
             </div> */}

              <ul
                className="sub-menu"
                style={{ display: `${isActive.key == 2 ? "block" : "none"}` }}
              >
                <li>
                  <Link
                    href="/cogentAI"
                    className="font-ks font-16 weight-500 color-1"
                  >
                    Cogent AI
                  </Link>
                </li>
              
                <li>
                  <Link
                    href="/sedateAI"
                    className="font-ks font-16 weight-500 color"
                  >
                    Sedate AI
                  </Link>
                </li>
                {/* <li>
                  <Link
                    href="/serviceleft"
                    className="font-ks font-16 weight-500 color"
                  >
                    {" "}
                    Service Details Left
                  </Link>
                </li> */}
                {/* <li>
                  <Link
                    href="/serviceright"
                    className="font-ks font-16 weight-500 color"
                  >
                    Service Details Right
                  </Link>
                </li> */}
                {/* <li>
                  <Link
                    href="/servicemiddle"
                    className="font-ks font-16 weight-500 color"
                  >
                    {" "}
                    Single Service
                  </Link>
                </li> */}
              </ul>
            </li>
            <li className="has-sub hash-has-sub">
              {/* <span
                className={
                  isActive.key == 3
                    ? "submenu-button submenu-opened"
                    : "submenu-button"
                }
                onClick={() => handleToggle(3)}
              >
                <em />
              </span> */}
              {/* <Link
                href="/servicev2"
                className="font-ks font-16 weight-500 color"
              >
                Product{" "}
              </Link> */}
              {/* <ul
                className="sub-menu"
                style={{ display: `${isActive.key == 3 ? "block" : "none"}` }}
              >
                <li>
                  <Link
                    href="/casestudy1"
                    className="font-ks font-16 weight-500 color-1"
                  >
                    Case Study
                  </Link>
                </li>
                <li>
                  <Link
                    href="/caseleft"
                    className="font-ks font-16 weight-500 color"
                  >
                    Case Details Left
                  </Link>
                </li>
                <li>
                  <Link
                    href="/caseright"
                    className="font-ks font-16 weight-500 color"
                  >
                    Case Details Right
                  </Link>
                </li>
                <li>
                  <Link
                    href="/casemiddle"
                    className="font-ks font-16 weight-500 color"
                  >
                    Case Single{" "}
                  </Link>
                </li>
              </ul> */}
            </li>

            <li className="has-sub hash-has-sub">
              {/* <span
                className={
                  isActive.key == 5
                    ? "submenu-button submenu-opened"
                    : "submenu-button"
                }
                onClick={() => handleToggle(5)}
              >
                <em />
              </span> */}
              <Link
                href="/services"
                className="font-ks font-18 weight-600 color"
              >
                Services
              </Link>
              {/* <ul
                className="sub-menu"
                style={{ display: `${isActive.key == 5 ? "block" : "none"}` }}
              >
                <li>
                  <Link
                    href="/testimonials"
                    className="font-ks font-16 weight-500 color"
                  >
                    Testimonials{" "}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/team"
                    className="font-ks font-16 weight-500 color"
                  >
                    Our Team
                  </Link>
                </li>
                <li>
                  <Link
                    href="/team-details"
                    className="font-ks font-16 weight-500 color"
                  >
                    Single Team
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact1"
                    className="font-ks font-16 weight-500 color"
                  >
                    Contact 1
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact2"
                    className="font-ks font-16 weight-500 color"
                  >
                    Contact 2
                  </Link>
                </li>
              </ul> */}
            </li>
            <li className="has-sub hash-has-sub">
              {/* <span
                className={
                  isActive.key == 4
                    ? "submenu-button submenu-opened"
                    : "submenu-button"
                }
                onClick={() => handleToggle(4)}
              >
                <em />
              </span>
              <Link href="#" className="font-ks font-16 weight-500 color">
                {" "}
                Resources{" "}
              </Link> */}
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div>
                  <div
                    style={{
                      fontSize: "18px",
                      lineHeight: "24px",
                      color: "#fff",
                      padding: "10px 0",
                      display: "block",
                    }}
                    href=""
                    className="font-ks font-16 weight-500 color"
                  >
                    Resources{" "}
                  </div>
                  
                </div>
                {/* <div style={{color:"white"}}  
        
        
        className={
                  isActive.key == 2
                    ? "submenu-button submenu-opened"
                    : "submenu-button"
                }  onClick={() => {
              console.log("click")
              handleToggle(2)}}>
                
                +
                
                </div> */}
                <div
                  style={{ color: "white" }}
                  className="submenu-button"
                  onClick={() => {
                    console.log("click");
                    handleToggle(4);
                  }}
                >
                  {isActive.key === 4 && (
                    <span style={{ fontSize: "30px" }}>-</span>
                  )}
                  {isActive.key !== 4 && (
                    <span style={{ fontSize: "30px" }}>+</span>
                  )}
                </div>
              </div>
              <ul
                className="sub-menu"
                style={{ display: `${isActive.key == 4 ? "block" : "none"}` }}
              >
                <li>
                  <Link
                    href="/blogs"
                    className="font-ks font-16 weight-500 color-1"
                  >
                    Our Blog
                  </Link>
                </li>
                <li>
                  <Link
                    href="/casestudy"
                    className="font-ks font-16 weight-500 color"
                  >
                    Case Study
                  </Link>
                </li>
                <li>
                  <Link
                    href="/infographics"
                    className="font-ks font-16 weight-500 color"
                  >
                    Infographics
                  </Link>
                </li>
                {/* <li>
                  <Link
                    href="/blogright"
                    className="font-ks font-16 weight-500 color"
                  >
                    BLog Details Right
                  </Link>
                </li>
                <li>
                  <Link
                    href="/blogmiddle"
                    className="font-ks font-16 weight-500 color"
                  >
                    {" "}
                    Single Blog
                  </Link>
                </li> */}
              </ul>
            </li>
            <li className="has-sub hash-has-sub">
              <Link href="/about" className="font-ks font-18 weight-600 color">
                About
              </Link>
            </li>
            <li className="has-sub hash-has-sub">
              {/* <span
                className={
                  isActive.key == 5
                    ? "submenu-button submenu-opened"
                    : "submenu-button"
                }
                onClick={() => handleToggle(5)}
              >
                <em />
              </span> */}
              <Link
                href="/contact"
                className="font-ks font-18 weight-600 color"
              >
                Contact Us
              </Link>
              {/* <ul
                className="sub-menu"
                style={{ display: `${isActive.key == 5 ? "block" : "none"}` }}
              >
                <li>
                  <Link
                    href="/testimonials"
                    className="font-ks font-16 weight-500 color"
                  >
                    Testimonials{" "}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/team"
                    className="font-ks font-16 weight-500 color"
                  >
                    Our Team
                  </Link>
                </li>
                <li>
                  <Link
                    href="/team-details"
                    className="font-ks font-16 weight-500 color"
                  >
                    Single Team
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact1"
                    className="font-ks font-16 weight-500 color"
                  >
                    Contact 1
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact2"
                    className="font-ks font-16 weight-500 color"
                  >
                    Contact 2
                  </Link>
                </li>
              </ul> */}
            </li>
          </ul>
          <div className="allmobilesection">
            <div
              onClick={() => {
                openEventScdule();
              }}
              className="font-ks font-18 lineh-18 weight-700 color mobilemenubtn"
            >
              Schedule a Demo
            </div>

            <div className="single-footer single-footer-menu single-footer4">
              <div className="single-footer single-footer-menu single-footer4">
                <h3 className="font-ks font-24 lineh-24 weight-600 color margin-b margin-t24">
                  Useful Links
                </h3>
                <div className="contact-info-single">
                  {/* <div className="contact-info-icon">
                      <img src="/assets/images/icons/location2.png" alt="" />
                    </div> */}
                  <div className="contact-info-text">
                    <Link
                      href="/solutions"
                      className="font-ks font-16 lineh-26 weight-500 color-21"
                    >
                      Solution
                    </Link>
                  </div>
                </div>
                <div className="contact-info-single">
                  {/* <div className="contact-info-icon">
                      <img src="/assets/images/icons/location2.png" alt="" />
                    </div> */}
                  <div className="contact-info-text">
                    <Link
                      href="/cogentAI"
                      className="font-ks font-16 lineh-26 weight-500 color-21"
                    >
                      Cogent AI
                    </Link>
                  </div>
                </div>
                <div className="contact-info-single">
                  {/* <div className="contact-info-icon">
                      <img src="/assets/images/icons/location2.png" alt="" />
                    </div> */}
                  <div className="contact-info-text">
                    <Link
                      href="/sedateAI"
                      className="font-ks font-16 lineh-26 weight-500 color-21"
                    >
                      Sedate AI
                    </Link>
                  </div>
                </div>
                <div className="contact-info-single">
                  {/* <div className="contact-info-icon">
                      <img src="/assets/images/icons/location2.png" alt="" />
                    </div> */}
                  <div className="contact-info-text">
                    <Link
                      href="/services"
                      className="font-ks font-16 lineh-26 weight-500 color-21"
                    >
                      Services
                    </Link>
                  </div>
                </div>
               

                <div className="contact-info-single">
                  {/* <div className="contact-info-icon">
                      <img src="/assets/images/icons/location2.png" alt="" />
                    </div> */}
                  <div className="contact-info-text">
                    <Link
                      href="/about"
                      className="font-ks font-16 lineh-26 weight-500 color-21"
                    >
                      Our Vision
                    </Link>
                  </div>
                </div>
              </div>

              <h3 className="font-ks font-24 lineh-24 weight-600 color margin-b margin-t24">
                Contact Info
              </h3>
              <div className="footer4-contact-info">
                <div className="contact-info-single">
                  <div className="contact-info-icon">
                    <img src="/assets/images/icons/phone5.svg" alt="" />
                  </div>
                  <div className="contact-info-text">
                    <div className="font-ks font-16 lineh-26 weight-500 color-21">
                      +1 (302) 956-4566
                    </div>
                  </div>
                </div>
                <div className="contact-info-single">
                  <div className="contact-info-icon">
                    <img src="/assets/images/icons/email4.svg" alt="" />
                  </div>
                  <div className="contact-info-text">
                    <div className="font-ks font-16 lineh-26 weight-500 color-21">
                      contact@encipherhealth.com
                    </div>
                  </div>
                </div>
                <div className="single-footer single-footer-menu single-footer4">
                  <h3 className="font-ks font-24 lineh-24 weight-600 color margin-b margin-t24">
                    USA Address
                  </h3>
                  <div className="contact-info-single">
                    <div className="contact-info-icon">
                      <img src="/assets/images/icons/location2.png" alt="" />
                    </div>
                    <div className="contact-info-text">
                      <div className="font-ks font-16 lineh-26 weight-500 color-21">

                        1007 N Orange St. 4th Floor
                        <br /> Ste. 1382 Wilmington, New Castle, DE- 19801
                      </div>
                    </div>
                  </div>
                </div>
                <div className="single-footer single-footer-menu single-footer4">
                  <h3 className="font-ks font-24 lineh-24 weight-600 color margin-b margin-t24">
                    India Address
                  </h3>
                  <div className="contact-info-single">
                    <div className="contact-info-icon">
                      <img src="/assets/images/icons/location2.png" alt="" />
                    </div>
                    <div className="contact-info-text">
                      <div className="font-ks font-16 lineh-26 weight-500 color-21">
          

                      No 11, Ground Floor, Tek Tower,
                              OMR, Thoraipakkam, Chennai {" "},
                        <br />  TN- 600097
                      </div>
                    </div>
                  </div>
                </div>
                <div className="single-footer single-footer-menu single-footer4">
                  <h3 className="font-ks font-24 lineh-24 weight-600 color margin-b margin-t24">
                    Social Links
                  </h3>
                  <div className="social social4-menu social4">
                    <ul>
                      <li>
                        <a
                          data-bs-toggle="tooltip"
                          title="Linked in"
                          href="https://www.facebook.com/profile.php?id=61555319109778"
                        >
                          <svg
                            className="svg-inline--fa fa-facebook"
                            aria-hidden="true"
                            focusable="false"
                            data-prefix="fab"
                            data-icon="facebook"
                            role="img"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 512 512"
                            data-fa-i2svg
                          >
                            <path
                              fill="currentColor"
                              d="M504 256C504 119 393 8 256 8S8 119 8 256c0 123.8 90.69 226.4 209.3 245V327.7h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.3 482.4 504 379.8 504 256z"
                            ></path>
                          </svg>
                          {/* <i class="fa-brands fa-facebook"></i> Font Awesome fontawesome.com */}
                        </a>
                      </li>
                      <li>
                        <a
                          data-bs-toggle="tooltip"
                          title="Facebook"
                          href="https://www.linkedin.com/company/encipher-health-private-limited/?viewAsMember=true"
                        >
                          <svg
                            className="svg-inline--fa fa-linkedin-in"
                            aria-hidden="true"
                            focusable="false"
                            data-prefix="fab"
                            data-icon="linkedin-in"
                            role="img"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 448 512"
                            data-fa-i2svg
                          >
                            <path
                              fill="currentColor"
                              d="M100.3 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.6 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.3 61.9 111.3 142.3V448z"
                            ></path>
                          </svg>
                          {/* <i class="fa-brands fa-linkedin-in"></i> Font Awesome fontawesome.com */}
                        </a>
                      </li>
                      {/* <li>
                        <Link
                          data-bs-toggle="tooltip"
                          title="Instagram"
                          href="#"
                        >
                          <svg
                            className="svg-inline--fa fa-youtube"
                            aria-hidden="true"
                            focusable="false"
                            data-prefix="fab"
                            data-icon="youtube"
                            role="img"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 576 512"
                            data-fa-i2svg
                          >
                            <path
                              fill="currentColor"
                              d="M549.7 124.1c-6.281-23.65-24.79-42.28-48.28-48.6C458.8 64 288 64 288 64S117.2 64 74.63 75.49c-23.5 6.322-42 24.95-48.28 48.6-11.41 42.87-11.41 132.3-11.41 132.3s0 89.44 11.41 132.3c6.281 23.65 24.79 41.5 48.28 47.82C117.2 448 288 448 288 448s170.8 0 213.4-11.49c23.5-6.321 42-24.17 48.28-47.82 11.41-42.87 11.41-132.3 11.41-132.3s0-89.44-11.41-132.3zm-317.5 213.5V175.2l142.7 81.21-142.7 81.2z"
                            ></path>
                          </svg>
                          <i class="fa-brands fa-youtube"></i> Font Awesome fontawesome.com
                        </Link>
                      </li> */}
                      <li>
                        <a
                          data-bs-toggle="tooltip"
                          title="instagram"
                          href="https://www.instagram.com/encipher_health/"
                        >
                          <svg className="svg-inline--fa fa-instagram"
                            aria-hidden="true"
                            focusable="false"
                            data-prefix="fab"
                            data-icon="linkedin-in"
                            role="img"
                            xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
                            <path  fill="currentColor"
                             d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"/></svg>
                          {/* <i class="fa-brands fa-x-twitter"></i>

                      Font Awesome fontawesome.com */}
                        </a>
                      </li>
                    </ul>

                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ScheduleEventss open={isModalOpen} setOpen={setIsModalOpen} />
    </>
  );
}
