"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import ScheduleEvents from "../../../app/scheduleEvents/page";
import ScheduleEventsMobile from "@/app/scheduleEventMobile/page";
import { usePathname } from "next/navigation";

export default function Header2({ scroll }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openEventScdule = () => {
    window.open(
      "https://calendly.com/encipher-demo/ai-transforming-healthcare-reimbursements",
      "_blank"
    );
  };

  const pathname = usePathname();
  const [isModalOpenMobile, setIsModalOpenMobile] = useState(false);

  useEffect(() => {
    if (pathname === "/demo") {
      if (window.innerWidth < 992) {
        setIsModalOpenMobile(true);
      } else {
        setIsModalOpen(true);
      }
    }
  }, []);
  return (
    <>
      <header className="header  about-bg d-none d-lg-block">
        <div
          className={`header-area  header ${scroll ? "sticky" : ""}`}
          style={{ color: "white" }}
          id="header"
        >
          <div className="col-11 hedmar  m-auto">
            <div className="row">
              <div className="col-12" style={{ padding: "0px" }}>
                <div
                  className={
                    pathname == "/"
                      ? "header-elements header-index-2"
                      : "header-elements"
                  }
                >
                  <div className="site-logo main-menu-ex homepage5 mainmenuex">
                    <ul>
                      <li>
                        <Link
                          href="/"
                          style={{ paddingLeft: "0px" }}
                          aria-label="Encipher Health logo"
                        >
                          <div className="withlarg" style={{ width: "163px" }}>
                            <img
                              loading="lazy"
                              // src="/assets/images/icons1/ELogo2.png"
                              src="/assets/images/header/encipherlogo.webp"
                              alt="noImage"
                            />
                          </div>
                        </Link>
                      </li>
                      <li></li>
                    </ul>
                  </div>
                  <div className="main-menu-ex homepage5 mainmenuex ">
                    <ul style={{ display: "flex", flexDirection: "row" }}>
                      <li>
                        <Link
                          className={`mega-dropdawn font-outfit font-18 weight-500 hov ${
                            pathname === "/" ? " havlink" : ""
                          } `}
                          href="/"
                          style={{ paddingLeft: "0px" }}
                        >
                          Home
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/solutions"
                          className={`font-ks font-16 weight-500 color-1 hov ${
                            pathname === "/solutions" ||
                            pathname === "/cogentai" ||
                            pathname === "/sedateai"
                              ? " havlink"
                              : ""
                          }`}
                          style={{}}
                        >
                          Solutions{" "}
                          <span
                            style={{
                              fontSize: "13px",
                            }}
                          >
                            <i className="fa-solid fa-angle-down" />
                          </span>
                        </Link>
                        <ul
                          className="dropdown-padding"
                          style={{ padding: "0px 0px" }}
                        >
                          <li>
                            <a
                              className="font-ks font-16 weight-500 color"
                              style={{ cursor: "pointer" }}
                            >
                              Risk Adjustment{" "}
                              <span>
                                <i
                                  className="fa-solid fa-angle-right"
                                  style={{ marginRight: "10px" }}
                                />
                              </span>
                            </a>
                            <ul style={{ padding: "10px 0px" }}>
                              <li>
                                <Link
                                  href="/cogentai"
                                  className="font-ks font-16 weight-500 color"
                                >
                                  Cogent AI
                                </Link>

                                <p
                                  style={{
                                    color: "#787777",
                                    marginLeft: "20px",
                                    width: "250px",
                                  }}
                                >
                                  AI based HCC Risk Adjustment with greater
                                  accuracy and efficiency.
                                </p>
                              </li>
                              {/* <li>
                                <Link
                                  href="/raf-totalizer"
                                  className="font-ks font-16 weight-500 color"
                                >
                                  RAF Totalizer
                                </Link>

                                <p
                                  style={{
                                    color: "#787777",
                                    marginLeft: "20px",
                                    width: "250px",
                                  }}
                                >
                                  Precision Risk Adjustment: AI-Powered
                                  Calculator for Enhanced Revenue Cycle.
                                </p>
                              </li>
                              <li>
                                <Link
                                  href="/codeRoot"
                                  className="font-ks font-16 weight-500 color"
                                >
                                  CodeRoot
                                </Link>

                                <p
                                  style={{
                                    color: "#787777",
                                    marginLeft: "20px",
                                    width: "250px",
                                  }}
                                >
                                  ICD-10 Navigator: AI-Powered Guidance for
                                  Accurate Code Selection.
                                </p>
                              </li> */}
                            </ul>
                          </li>

                          <li>
                            <a
                              className="font-ks font-16 weight-500 color"
                              style={{ cursor: "pointer" }}
                            >
                              {" "}
                              Data Solution{" "}
                              <span>
                                <i
                                  className="fa-solid fa-angle-right"
                                  style={{ marginRight: "10px" }}
                                />
                              </span>
                            </a>
                            <ul>
                              {/* <li>
                                <Link
                                  href="/sedateai"
                                  className="font-ks font-16 weight-500 color"
                                >
                                  Sedate AI
                                </Link>
                                <p
                                  style={{
                                    color: "#787777",
                                    marginLeft: "20px",
                                    width: "250px",
                                  }}
                                >
                                  AI based solution for anesthesia centred
                                  extraction.
                                </p>
                              </li> */}
                              <li>
                                <Link
                                  href="/conradAI"
                                  className="font-ks font-16 weight-500 color"
                                >
                                  Conrad AI
                                </Link>
                                <p
                                  style={{
                                    color: "#787777",
                                    marginLeft: "20px",
                                    width: "250px",
                                  }}
                                >
                                  Transforming Radiology Coding: AI-Driven
                                  Accuracy, Speed, and Compliance.
                                </p>
                              </li>
                            </ul>
                          </li>
                        </ul>
                      </li>

                      <li>
                        <Link
                          href="/services"
                          className={`font-outfit font-18 weight-500 hov color-1 ${
                            pathname === "/services" ? " havlink" : ""
                          }`}
                          style={{}}
                        >
                          Services
                        </Link>
                      </li>

                      <li>
                        <a
                          className={`font-outfit font-18 weight-500 color-1 hov ${
                            pathname === "/blogs" ||
                            pathname === "/casestudy" ||
                            pathname === "/infographics" ||
                            pathname ===
                              "/blog/ai-advancements-in-revenue-cycle-management" ||
                            pathname ===
                              "/blog/icd-10-what-medical-coders-need-to-know" ||
                            pathname ===
                              "/blog/how-encipher-ai-ensures-healthcare-law-compliance" ||
                            pathname ===
                              "/blog/healthcare-efficiency-the-5-essential-features-of-ai-medical-coding-solutions" ||
                            pathname ===
                              "/blog/beyond-boundaries-the-uncharted-potential-of-ai-in-health-plans" ||
                            pathname ===
                              "/blog/ai-powered-precision-the-modern-approach-to-medical-coding-and-billing" ||
                            pathname ===
                              "/blog/risk-adjustment-programs-for-providers-in-value-based-healthcare" ||
                            pathname ===
                              "/blog/decoding-reimbursement-the-crucial-role-of-hcc-coding-in-health-plans" ||
                            pathname ===
                              "/blog/elevating-healthcare-8-ai-revolution-in-prospective-risk-adjustment-strategies"
                              ? " havlink"
                              : ""
                          }`}
                        >
                          {" "}
                          Resources{" "}
                          <span
                            style={{
                              fontSize: "13px",
                            }}
                          >
                            <i className="fa-solid fa-angle-down" />
                          </span>
                        </a>
                        <ul>
                          <li>
                            <Link
                              href="/blogs"
                              className="font-outfit font-16 weight-500 color"
                            >
                              Our Blogs
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/casestudy"
                              className="font-outfit font-16 weight-500 color"
                            >
                              Case Study{" "}
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/infographics"
                              className="font-outfit font-16 weight-500 color"
                            >
                              Infographics{" "}
                            </Link>
                          </li>
                        </ul>
                      </li>

                      <li>
                        <Link
                          href="/about-us"
                          className={`font-outfit font-18 weight-500 hov color-1 ${
                            pathname === "/about-us" ? " havlink" : ""
                          }`}
                        >
                          About Us
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/contact"
                          className={`font-outfit font-18 weight-500 color-1 hov ${
                            pathname === "/contact" ? " havlink" : ""
                          }`}
                          style={{}}
                        >
                          Contact{" "}
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="https://encipherhealth.com/rafscore"
                          className={`font-outfit font-18 weight-500 color-1 hov ${
                            pathname === "/raf-calculation" ? " havlink" : ""
                          }`}
                          style={{}}
                        >
                          RAF Calculation{" "}
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <div
                    className="contact-3 d-lg-block d-none"
                    style={{ marginRight: "34px" }}
                  >
                    <div className="all-3-btn theme-btn1">
                      <div
                        className="theme-btn4  d-inline-block margn-left"
                        data-aos="fade-up"
                        data-aos-duration={1000}
                      >
                        <div
                          style={{ display: "flex", alignItems: "center" }}
                          onClick={() => {
                            openEventScdule();
                          }}
                        >
                          <Link
                            href=""
                            className="theme-btn5 font-outfit   weight-700  "
                            style={{ fontSize: "14px" }}
                          >
                            Schedule a Demo{" "}
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      <ScheduleEvents open={isModalOpen} setOpen={setIsModalOpen} />
      <ScheduleEventsMobile
        open={isModalOpenMobile}
        setOpen={setIsModalOpenMobile}
      />
    </>
  );
}
