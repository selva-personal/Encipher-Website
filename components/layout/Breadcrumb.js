import { Button } from "antd";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Breadcrumb({ breadcrumbTitle, img }) {
  const pathname = usePathname();

  return (
    <>
      <div className={img ? "welcomeabout-area1" : "welcomeabout-area"} >
        <div className="row" >
          <div className="col-lg-12">
            <div className="welcomeaboiut2 text-center">
              <h1 className="font-outfit font-60 lineh-64 weight-500 color margin-b24">
                {breadcrumbTitle}
              </h1>

              {pathname == "/product" || pathname == "/product2" ? (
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
                  <div
                    className="about-pages-area"
                    style={{ marginLeft: "60px" }}
                  >
                    <div className="about-textarea">
                      <p
                        style={{
                          textAlign: "start",
                          marginBottom: "20px",
                          fontSize: "20px",
                        }}
                      >
                        Optimize Efficiency and Reduce Costs with AI-Driven
                        Coding and Auditing Solutions
                      </p>
                      <p
                        style={{
                          textAlign: "start",
                          marginBottom: "20px",
                          fontSize: "15px",
                        }}
                      >
                        Elevate your retrospective, prospective, and concurrent
                        risk adjustment accuracy, efficiency, and significance
                        with AI-powered solutions that ensure consistent
                        results. reduction in Laborious work load
                      </p>
                      <div style={{ display: "flex" }}>
                        <a
                          href="contact2"
                          style={{
                            textAlign: "start",
                            textDecoration: "none",
                            color: "inherit",
                          }}
                        >
                          <Button>
                            <b>Talk to an expert</b>
     
                          </Button>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}
              {/* <p className="font-20 weight-500 font-ks lineh-20 color"><Link href="/" className="color">Home</Link><span><i className="fa-solid fa-angle-right" /></span>{breadcrumbTitle}</p> */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
