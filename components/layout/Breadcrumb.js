import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Breadcrumb({ breadcrumbTitle, img }) {
  const pathname = usePathname();

  return (
    <div className={img ? "welcomeabout-area1" : "welcomeabout-area"}>
      <div className="row" style={{ width: "100%" }}>
        <div className="col-lg-12">
          <div
            className="welcomeaboiut2 text-center "
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              width: "100%",
              flexDirection: "column",
            }}
          >
            <h1
              className="font-outfit font-60 lineh-64 weight-500 color breadcrum-tittle "
              style={{ width: "80%" }}
            >
              {breadcrumbTitle}
            </h1>

            {pathname == "/cogentai" ||
            pathname == "/sedateai" ||
            pathname == "/rafCalculator" ||
            pathname == "/conradAI" ||
            pathname == "/codeRoot" ? (
              <div
                style={{
                  width: "100%",
                  marginTop: "70px",
                  marginRight: "auto", // Use auto for centering on mobile
                  marginLeft: "auto", // Use auto for centering on mobile
                  color: "white",
                  padding: "0 20px",
                }}
              >
                {pathname == "/cogentai" ? (
                  <div className="about-pages-area breadcrub-page-one main-content-area2">
                    <div
                      className="about-textarea font-outfit main-content-area"
                      style={{
                        width: "100%",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <h3 className="top-head font-outfit">
                        Optimize Efficiency and Reduce Costs with AI-Driven
                        Coding and Auditing Solutions
                      </h3>
                      <p className="second-head font-outfit">
                        Elevate your retrospective, prospective, and concurrent
                        risk adjustment accuracy, efficiency, and significance
                        with AI-powered solutions that ensure consistent
                        results.
                      </p>
                      <div
                        style={{
                          display: "flex",
                          marginBottom: "25px",
                          marginTop: "20px",
                        }}
                      >
                        <div style={{ display: "flex" }}>
                          <div
                            className="col-lg-12 text-start"
                            data-aos="fade-up"
                            data-aos-duration={1200}
                          >
                            <div>
                              <Link
                                href="/contact"
                                className="font-outfit font-16 weight-700 theme-btn57"
                              >
                                TALK TO AN EXPERT
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : pathname == "/sedateai" ? (
                  <div className="about-pages-area breadcrub-page-one main-content-area2">
                    <div
                      className="about-textarea font-outfit main-content-area"
                      style={{
                        width: "100%",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <h3 className="top-head font-outfit">
                        Seamless Electronic Medical Data Aggregation
                      </h3>
                      <p className="second-head font-outfit">
                        Efficiently gather the data your organization needs with
                        flexible data acquisition services from EHRs, designed
                        to suit your organization and healthcare partners.
                      </p>
                      <div style={{ display: "flex", marginBottom: "25px" }}>
                        <div
                          className="col-lg-12 text-start"
                          data-aos="fade-up"
                          data-aos-duration={1200}
                        >
                          <div style={{ marginTop: "30px" }}>
                            <Link
                              href="/contact"
                              className="font-outfit font-16 weight-700 theme-btn57"
                            >
                              TALK TO AN EXPERT
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : pathname == "/rafCalculator" ? (
                  <div className="about-pages-area breadcrub-page-one main-content-area2">
                    <div
                      className="about-textarea font-outfit main-content-area"
                      style={{
                        width: "100%",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <h3 className="top-head font-outfit">
                        Transform Patient Care Delivery with Accurate Risk
                        Adjustments
                      </h3>
                      <p className="second-head font-outfit">
                        Optimize patient care and secure reimbursements with
                        precise RAF scoring. Enhance compliance and streamline
                        operations for effective healthcare delivery.
                      </p>
                      <div style={{ display: "flex", marginBottom: "25px" }}>
                        <div
                          className="col-lg-12 text-start"
                          data-aos="fade-up"
                          data-aos-duration={1200}
                        >
                          <div style={{ marginTop: "30px" }}>
                            <Link
                              href="/contact"
                              className="font-outfit font-16 weight-700 theme-btn57"
                            >
                              TALK TO AN EXPERT
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : pathname == "/conradAI" ? (
                  <div className="about-pages-area breadcrub-page-one main-content-area2">
                    <div
                      className="about-textarea font-outfit main-content-area"
                      style={{
                        width: "100%",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <h3 className="top-head font-outfit">
                        Revolutionizing Healthcare with AI Powered Radiology
                        Automation Solutions
                      </h3>
                      <p className="second-head font-outfit">
                        Streamline your radiology operations with Conrad AI,
                        ensuring precision and efficiency while managing
                        increasing study volumes in modern healthcare.
                      </p>
                      <div style={{ display: "flex", marginBottom: "25px" }}>
                        <div
                          className="col-lg-12 text-start"
                          data-aos="fade-up"
                          data-aos-duration={1200}
                        >
                          <div style={{ marginTop: "30px" }}>
                            <Link
                              href="/contact"
                              className="font-outfit font-16 weight-700 theme-btn57"
                            >
                              TALK TO AN EXPERT
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : pathname == "/codeRoot" ? (
                  <div className="about-pages-area breadcrub-page-one main-content-area2">
                    <div
                      className="about-textarea font-outfit main-content-area"
                      style={{
                        width: "100%",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <h3 className="top-head font-outfit">
                        Streamline Healthcare Coding Processes for Better
                        Outcomes
                      </h3>
                      <p className="second-head font-outfit">
                        Enhance coding efficiency and accuracy with Coderoot's
                        automation, reducing manual effort and administrative
                        burdens while boosting productivity and ensuring
                        compliance for better financial outcomes in healthcare
                        settings.
                      </p>
                      <div style={{ display: "flex", marginBottom: "25px" }}>
                        <div
                          className="col-lg-12 text-start"
                          data-aos="fade-up"
                          data-aos-duration={1200}
                        >
                          <div style={{ marginTop: "30px" }}>
                            <Link
                              href="/contact"
                              className="font-outfit font-16 weight-700 theme-btn57"
                            >
                              TALK TO AN EXPERT
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
