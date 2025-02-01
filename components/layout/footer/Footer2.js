import { useState } from "react";
import Link from "next/link";
import { CaretDownOutlined } from "@ant-design/icons";

export default function Footer2() {
  const [isRiskAdjustmentClicked, setIsRiskAdjustmentClicked] = useState(false);
  const [isDataExtraction, setIsDataExtraction] = useState(false);

  const handleRiskAdjustmentClicked = () => {
    setIsRiskAdjustmentClicked((prev) => !prev);
    if (!isRiskAdjustmentClicked) setIsDataExtraction(false);
  };

  const handleDataExtractionClicked = () => {
    setIsDataExtraction((prev) => !prev);
    if (!isDataExtraction) setIsRiskAdjustmentClicked(false);
  };
  return (
    <div className="footer2-section-area">
      <div className="col-11 m-auto">
        <div className="row">
          <div className="col-lg-12" style={{ marginTop: "27px" }}>
            <div className="footer-all-padding section-padding5 container">
              <div className="row">
                <div className=" col-md-6" style={{ width: "48%" }}>
                  <div className="footer-logo2">
                    <div style={{ width: "163px" }}>
                      <img
                        loading="lazy"
                        src="/assets/images/footer/footer-logo.webp"
                        alt="noImage"
                      />
                    </div>

                    <p className="font-16 lineh-26 color weight-400 font-outfit margin-b24 margin-t">
                      {" "}
                    </p>
                    <div className="social2-links">
                      <ul className="space-between">
                        <li>
                          <a
                            href="https://www.facebook.com/profile.php?id=61555319109778"
                            aria-label="facebook"
                            target="_blank"
                          >
                            <i className="fa-brands fa-facebook-f"></i>
                          </a>
                        </li>
                        <li style={{ marginLeft: "5px" }}>
                          <a
                            href="https://www.linkedin.com/company/encipher-health-private-limited/?viewAsMember=true"
                            aria-label="linkedin"
                            target="_blank"
                          >
                            <i className="fa-brands fa-linkedin-in" />
                          </a>
                        </li>
                        <li style={{ marginLeft: "5px" }}>
                          <a
                            href="https://www.instagram.com/encipher_health/"
                            aria-label="instagram"
                            target="_blank"
                          >
                            <i className="fa-brands fa-instagram" />
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div
                  className=" col-md-6 userfull footeSpace"
                  style={{ width: "29%" }}
                >
                  <div className="our-service-area">
                    <h2 className="font-20 color-21 lineh-20 font-outfit margin-b24 weight-600">
                      Useful Links
                    </h2>
                    <h3 className="font-18 color-21 lineh-20 font-outfit weight-600 cursor-pointer margin-b">
                      <Link
                        className="font-20 color-21 lineh-20 font-outfit weight-600 cursor-pointer"
                        href="/solutions"
                      >
                        Solutions
                      </Link>
                    </h3>
                    <div className="servicefooter-list">
                      <ul>
                        <div className="relative">
                          <h3
                            className="font-18 color-21 lineh-20 font-outfit weight-600 cursor-pointer"
                            onClick={handleRiskAdjustmentClicked}
                          >
                            Risk Adjustment{" "}
                            <CaretDownOutlined style={{ fontSize: "18px" }} />
                          </h3>

                          {isRiskAdjustmentClicked && (
                            <ul className="absolute left-0 bg-red-500 text-white shadow-lg rounded-md">
                              <li>
                                <Link
                                  href="/cogentai"
                                  className="font-outfit mt-3 font-16 color-21 lineh-16 weight-400 d-inline-block"
                                >
                                  Cogent AI
                                </Link>
                              </li>
                              <li>
                                <Link
                                  href="/raf-totalizer"
                                  className="font-outfit font-16 color-21 lineh-16 weight-400 mt-3 d-inline-block"
                                >
                                  Raf Totalizer
                                </Link>
                              </li>
                              <li>
                                <Link
                                  href="/coderoot"
                                  className="font-outfit font-16 color-21 lineh-16 weight-400 mt-3 d-inline-block"
                                >
                                  Coderoot
                                </Link>
                              </li>
                            </ul>
                          )}
                        </div>
                      </ul>
                      <div className="mt-3"></div>
                      <div className="relative">
                        <h3
                          className="font-18 color-21 lineh-20 font-outfit weight-600 cursor-pointer"
                          onClick={handleDataExtractionClicked}
                        >
                          Data Extraction{" "}
                          <CaretDownOutlined style={{ fontSize: "18px" }} />
                        </h3>

                        {isDataExtraction && (
                          <ul className="absolute left-0 bg-red-500 text-white shadow-lg rounded-md">
                            <li>
                              <Link
                                href="/sedateai"
                                className="font-outfit font-16 color-21 lineh-16 weight-400 mt-3 d-inline-block"
                              >
                                Sedate AI
                              </Link>
                            </li>
                            <li>
                              <Link
                                href="/conradai"
                                className="font-outfit font-16 color-21 lineh-16 weight-400 mt-3 d-inline-block"
                              >
                                Conrad AI
                              </Link>
                            </li>
                          </ul>
                        )}
                      </div>
                      <h3 className="font-18 color-21 lineh-20 font-outfit weight-600 cursor-pointer mt-3">
                        <Link
                          className="font-18 color-21 lineh-20 font-outfit weight-600 cursor-pointer"
                          href="/services"
                        >
                          Services
                        </Link>
                      </h3>
                      <h3 className="font-18 color-21 lineh-20 font-outfit weight-600 cursor-pointer mt-3">
                        <Link
                          className="font-18 color-21 lineh-20 font-outfit weight-600 cursor-pointer"
                          href="/about-us"
                        >
                          Our Vision
                        </Link>
                      </h3>
                    </div>
                  </div>
                </div>
                <div className="col-lg-2 col-md-6">
                  <div className="our-service-area" style={{ width: "266px" }}>
                    <h2 className="font-20 color-21 lineh-20 font-outfit margin-b24 weight-600">
                      Contact Us
                    </h2>
                    <div className="servicefooter-list">
                      <ul>
                        <li>
                          <div className="email4 row align-items-center">
                            <a
                              href="mailto:contact@encipherhealth.com"
                              className="d-flex align-items-center text-decoration-none w-100"
                            >
                              <div className="col-auto">
                                <img
                                  loading="lazy"
                                  className="img-fluid"
                                  style={{ width: "20px" }}
                                  src="/assets/images/icons/email4.webp"
                                  alt="Email"
                                />
                              </div>
                              <div className="col">
                                <div className="font-16 lineh-24 color-21 weight-400 font-outfit">
                                  <span style={{ marginLeft: "12px" }}>
                                    contact@encipherhealth.com
                                  </span>
                                </div>
                              </div>
                            </a>
                          </div>
                        </li>
                        <li style={{ marginBottom: "36px" }}>
                          <div className="email4 margin-t margin-b10">
                            <img
                              loading="lazy"
                              style={{ marginTop: "-48px" }}
                              src="/assets/images/icons/location3.svg"
                              alt="noImage"
                            />
                            <div
                              className="font-16 lineh-24 color-21 weight-400 font-outfit"
                              style={{ marginLeft: "18px" }}
                            >
                              1007 N Orange St. 4th Floor Ste. 1382 Wilmington,
                              <br /> New Castle, DE- 19801
                            </div>
                          </div>
                        </li>

                        <li>
                          <div className="email4 margin-t">
                            <img
                              loading="lazy"
                              style={{ marginTop: "-48px" }}
                              src="/assets/images/icons/location3.svg"
                              alt="noImage"
                            />
                            <div
                              className="font-16 lineh-24 color-21 weight-400 font-outfit"
                              style={{ marginLeft: "18px", marginTop: "-7px" }}
                            >
                              No 11, Ground Floor, Tek Tower, <br></br> OMR,
                              Thoraipakkam, <br />
                              Chennai, TN- 600097
                            </div>
                          </div>
                        </li>
                        <li>
                          <div className="email4 margin-t">
                            <img
                              loading="lazy"
                              style={{ width: "7%" }}
                              // src="/assets/images/icons/phone5.svg"
                              src="/assets/images/icons/phone5.webp"
                              alt="noImage"
                            />
                            <div
                              className="font-16 lineh-24 color-21 weight-400 font-outfit "
                              style={{ marginLeft: "9px" }}
                            >
                              +1 (302) 353-1211
                            </div>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="copyright">
        <div className="row">
          <div className="col-lg-12 text-center">
            <div className="copyright1">
              <p className="font-outfit font-16 lineh-26 weight-400 ">
                {" "}
                <div className="font-outfit font-16 lineh-26 weight-400 ">
                  {" "}
                  © {new Date().getFullYear()} Encipher Health Inc. All rights
                  reserved.
                </div>
              </p>
            </div>
          </div>
        </div>
      </div>
      <img
        loading="lazy"
        src="/assets/images/elementor/elementor14.png"
        alt="noImage"
        className="elementor-14"
      />
    </div>
  );
}
