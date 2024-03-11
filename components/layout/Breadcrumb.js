import { Button } from "antd";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Breadcrumb({ breadcrumbTitle, img }) {
  const pathname = usePathname();

  return (
    <>
      <div className={img ? "welcomeabout-area1" : "welcomeabout-area"} >
        <div className="row" style={{width:'100%'}}>
          <div className="col-lg-12">
            <div className="welcomeaboiut2 text-center " style={{display:'flex',justifyContent:'center',alignItems:'center',width:"100%",flexDirection:'column'}} >
              <h1 className="font-outfit font-60 lineh-64 weight-500 color breadcrum-tittle " style={{width:'80%'}} >
                {breadcrumbTitle}
              </h1>

              {pathname == "/cogentAI" || pathname == "/sedateAI" ? (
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
                    {pathname == "/cogentAI"  ? ( 
                    
                    
                    <div
                    className="about-pages-area breadcrub-page-one main-content-area2"
                    
                  >
                    <div className="about-textarea font-outfit  main-content-area" style={{width:'100%',display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center'}}>
                      <h3
                      className="top-head font-outfit"
                       
                      >
                        Optimize Efficiency and Reduce Costs with AI-Driven
                        Coding and Auditing Solutions
                      </h3>
                      <p
                      className="second-head font-outfit"
                      >
                        Elevate your retrospective, prospective, and concurrent
                        risk adjustment accuracy, efficiency, and significance
                        with AI-powered solutions that ensure consistent
                        results.
                      </p>
                      <div style={{ display: "flex",marginBottom:'25px' ,marginTop:'20px'}}>
                      <div style={{ display: "flex" }}>
                      
                      <div
         className="col-lg-12 text-start"
         data-aos="fade-up"
         data-aos-duration={1200}
       > 
        <div  > 
             <Link
            href="/contact2"
               className=" font-outfit font-16  weight-700 theme-btn57"
             >
                TALK TO AN EXPERT{" "}
               {/* <span>
                 <i className="fa-solid fa-arrow-right-long" />
               </span> */}
             </Link>
             </div>
         {/* <div className=" d-inline-block margin-left service-center" style={{marginTop:'-40px'}}>
           <Link
             href="/contact2"
             className="theme-btn54 font-outfit font-16  weight-700 margin-t32"
           >
              Talk to an expert{" "}
            
           </Link>
         </div> */}
       </div>
               
               </div>
                      </div>
                    </div>
                  </div>
                  
                  )
                  
                  : 
                  
                  <div
                  className="about-pages-area breadcrub-page-one main-content-area2"
                  
                >
                  <div className="about-textarea font-outfit  main-content-area" style={{width:'100%',display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center'}}>
                    <h3
                    className="top-head font-outfit"
                     
                    >
                Seamless Electronic Medical Data Aggregation 
                    </h3>
                    <p
                    className="second-head font-outfit"
                    >
                      Efficiently gather the data your organization needs with flexible data acquisition services from EHRs, designed to suit your organization and healthcare partners.
                    </p>
                    <div style={{ display: "flex" ,   marginBottom:'25px',marginBottom:'20px'}}>
                      
                           <div
              className="col-lg-12 text-start"
              data-aos="fade-up"
              data-aos-duration={1200}
            > 
             <div  style={{marginTop:"30px"}}> 
                  <Link
                 href="/contact2"
                    className=" font-outfit font-16  weight-700 theme-btn57"
                  >
                     TALK TO AN EXPERT{" "}
                    {/* <span>
                      <i className="fa-solid fa-arrow-right-long" />
                    </span> */}
                  </Link>
                  </div>
              {/* <div className=" d-inline-block margin-left service-center" style={{marginTop:'-40px'}}>
                <Link
                  href="/contact2"
                  className="theme-btn54 font-outfit font-16  weight-700 margin-t32"
                >
                   Talk to an expert{" "}
                 
                </Link>
              </div> */}
            </div>
                    
                    </div>
                  </div>
                </div>
                    }
                 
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
