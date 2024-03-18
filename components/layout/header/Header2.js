'use client'
import { useEffect, useState } from "react";
import Link from "next/link";
import ScheduleEvents from "../../../app/scheduleEvents/page";
import ScheduleEventsMobile from "@/app/scheduleEventMobile/page";
import { usePathname } from 'next/navigation';


export default function Header2({
  scroll,
  isMobileMenu,
  handleMobileMenu,
  color,
  img
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const router = usePathname()

  const openEventScdule = () => {
    // setIsModalOpen(true);    
    window.open("https://calendly.com/contact-encipherhealth/ai-transforming-healthcare-reimbursements", "_blank")
    // router.push("ScheduleEvents")
    
  };

  console.log(scroll, "scroll");
  const pathname = usePathname();
  // const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalOpenMobile, setIsModalOpenMobile] = useState(false);

  useEffect(()=>{
 if(pathname==='/demo'){
  // setIsModalOpen(true)
 
    if (window.innerWidth <992) {
      setIsModalOpenMobile(true);
    } else {
      setIsModalOpen(true);
    }
  
 }
  },[])
  return (
    <>
    <div style={{width:"100%", height:"50px", backgroundColor:"#860dcc ", display:"flex", justifyContent:"center", alignItems:"center"}}><p  className="font-ks font-16 weight-500 color spaceChange"><b>UPCOMING EVENT:</b> We are Excited to Meet You at RISE National in Music City Center Nashville, TN on March 17 – 19, 2024 | <Link href="/contact" style={{color:"#6bbecd"}}> Learn More</Link></p></div>
      <header className="header  about-bg d-none d-lg-block">
        <div
          className={`header-area  header ${scroll ? "sticky" : ""}`}
          style={{ color: "white" }}
          id="header"
        >
          <div className="col-11 hedmar  m-auto">
            <div className="row">
              <div className="col-12" style={{padding:'0px'}}>
                {/* <div className="header-elements"> */}
                <div className={ pathname == "/home" || pathname == "/" ? "header-elements header-index-2" : "header-elements"}>
                  <div className="site-logo main-menu-ex homepage5 mainmenuex" >
                    
                  <ul >
                    <li>
                    <Link href="/" style={{paddingLeft:'0px'}} >
                      <div className="withlarg" style={{width:"163px"}}>
                      <img
                      // width={140}
                      // height={55}
  //                       style={{marginTop : "5px"
  // ,                      marginBottom: "0px"}}
                        src="/assets/images/icons1/ELogo2.png"
                        alt=""
                      />
                      </div>
                    </Link>
                    </li>
                    <li>
                    {/* <Link href="/index2">
                      <h5 style={{marginLeft:"-19px", color:"black", fontSize:"20px", color: scroll || color ? "black" : "white"}}>Encipher Health</h5>
                      </Link> */}
                    </li>
                  </ul>
                  </div>
                  <div className="main-menu-ex homepage5 mainmenuex ">
                    <ul style={{display:'flex',flexDirection:'row'}}>
                      <li >
                        <Link className={ `mega-dropdawn font-outfit font-18 weight-500 hov ${ pathname === "/home" || pathname === "/" ? ' havlink' : ''} `} 
                          href="/" 
                          style={{paddingLeft:'0px'}}
                          // style={{ color: scroll || color ? "black" : "white" }}
                        >
                          Home 
                          {/* <i className="fa-solid fa-angle-down" /> */}
                        </Link>
                        {/* <ul className="mega-dropdawn-ul backgroundnone">
                          <div className="mega-menu-all">
                            <div className="row">
                              <div className="col-lg-3">
                                <div className="mega-menu-item-box">
                                  <div className="mega-menu-box-img img100">
                                    <img
                                      src="/assets/images/alldemo/demo4.png"
                                      alt=""
                                    />
                                  </div>
                                  <div className="mega-menu-items-button mega-menu-items-button6">
                                    <Link
                                      href="/index1"
                                      className="theme-btn11 font-f-3 consultingbtn2"
                                    >
                                      <span className="font-outfit font-16 lineh-16 weight-600 color">
                                        Multipage
                                        <span>
                                          <i className="fa-solid fa-arrow-right" />
                                        </span>
                                      </span>
                                    </Link>
                                    <Link
                                      href="/single-index1"
                                      className="theme-btn11 font-f-3 consultingbtn2 d-inline-block margin-t"
                                    >
                                      <span className="font-outfit font-16 lineh-16 weight-600 color">
                                        Landing Page{" "}
                                        <span>
                                          <i className="fa-solid fa-arrow-right" />
                                        </span>
                                      </span>
                                    </Link>
                                  </div>
                                </div>
                                <Link
                                  href="/index1"
                                  className="font-outfit font-40 lineh-52 weight-500 colorhp3 colorpera"
                                >
                                  Law Consulting O1
                                </Link>
                              </div>
                              <div className="col-lg-3">
                                <div className="mega-menu-item-box">
                                  <div className="mega-menu-box-img img100">
                                    <img
                                      src="/assets/images/alldemo/demo7.png"
                                      alt=""
                                    />
                                  </div>
                                  <div className="mega-menu-items-button mega-menu-items-button6">
                                    <Link
                                      href="/index7"
                                      className="theme-btn11 font-f-3 consultingbtn2"
                                    >
                                      <span className="font-outfit font-16 lineh-16 weight-600 color">
                                        Multipage
                                        <span>
                                          <i className="fa-solid fa-arrow-right" />
                                        </span>
                                      </span>
                                    </Link>
                                    <Link
                                      href="/single-index2"
                                      className="theme-btn11 font-f-3 consultingbtn2 d-inline-block margin-t"
                                    >
                                      <span className="font-outfit font-16 lineh-16 weight-600 color">
                                        Landing Page{" "}
                                        <span>
                                          <i className="fa-solid fa-arrow-right" />
                                        </span>
                                      </span>
                                    </Link>
                                  </div>
                                </div>
                                <Link
                                  href="/index7"
                                  className="font-outfit font-40 lineh-52 weight-500 colorhp3 colorpera"
                                >
                                  Law Consulting O2
                                </Link>
                              </div>
                              <div className="col-lg-3">
                                <div className="mega-menu-item-box">
                                  <div className="mega-menu-box-img img100">
                                    <img
                                      src="/assets/images/alldemo/demo2.png"
                                      alt=""
                                    />
                                  </div>
                                  <div className="mega-menu-items-button mega-menu-items-button6">
                                    <Link
                                      href="/index3"
                                      className="theme-btn11 font-f-3 consultingbtn2"
                                    >
                                      <span className="font-outfit font-16 lineh-16 weight-600 color">
                                        Multipage
                                        <span>
                                          <i className="fa-solid fa-arrow-right" />
                                        </span>
                                      </span>
                                    </Link>
                                    <Link
                                      href="/single-index3"
                                      className="theme-btn11 font-f-3 consultingbtn2 d-inline-block margin-t"
                                    >
                                      <span className="font-outfit font-16 lineh-16 weight-600 color">
                                        Landing Page{" "}
                                        <span>
                                          <i className="fa-solid fa-arrow-right" />
                                        </span>
                                      </span>
                                    </Link>
                                  </div>
                                </div>
                                <Link
                                  href="/index3"
                                  className="font-outfit font-40 lineh-52 weight-500 colorhp3 colorpera"
                                >
                                  Tax Consulting O1
                                </Link>
                              </div>
                              <div className="col-lg-3">
                                <div className="mega-menu-item-box">
                                  <div className="mega-menu-box-img img100">
                                    <img
                                      src="/assets/images/alldemo/demo8.png"
                                      alt=""
                                    />
                                  </div>
                                  <div className="mega-menu-items-button mega-menu-items-button6">
                                    <Link
                                      href="/index8"
                                      className="theme-btn11 font-f-3 consultingbtn2"
                                    >
                                      <span className="font-outfit font-16 lineh-16 weight-600 color">
                                        Multipage
                                        <span>
                                          <i className="fa-solid fa-arrow-right" />
                                        </span>
                                      </span>
                                    </Link>
                                    <Link
                                      href="/single-index4"
                                      className="theme-btn11 font-f-3 consultingbtn2 d-inline-block margin-t"
                                    >
                                      <span className="font-outfit font-16 lineh-16 weight-600 color">
                                        Landing Page{" "}
                                        <span>
                                          <i className="fa-solid fa-arrow-right" />
                                        </span>
                                      </span>
                                    </Link>
                                  </div>
                                </div>
                                <Link
                                  href="/index8"
                                  className="font-outfit font-40 lineh-52 weight-500 colorhp3 colorpera"
                                >
                                  Tax Consulting O2
                                </Link>
                              </div>
                              <div className="col-lg-3">
                                <div className="space40" />
                                <div className="mega-menu-item-box">
                                  <div className="mega-menu-box-img img100">
                                    <img
                                      src="/assets/images/alldemo/demo1.png"
                                      alt=""
                                    />
                                  </div>
                                  <div className="mega-menu-items-button mega-menu-items-button6">
                                    <Link
                                      href="/index2"
                                      className="theme-btn11 font-f-3 consultingbtn2"
                                    >
                                      <span className="font-outfit font-16 lineh-16 weight-600 color">
                                        Multipage
                                        <span>
                                          <i className="fa-solid fa-arrow-right" />
                                        </span>
                                      </span>
                                    </Link>
                                    <Link
                                      href="/single-index5"
                                      className="theme-btn11 font-f-3 consultingbtn2 d-inline-block margin-t"
                                    >
                                      <span className="font-outfit font-16 lineh-16 weight-600 color">
                                        Landing Page{" "}
                                        <span>
                                          <i className="fa-solid fa-arrow-right" />
                                        </span>
                                      </span>
                                    </Link>
                                  </div>
                                </div>
                                <Link
                                  href="/index2"
                                  className="font-outfit font-40 lineh-52 weight-500 colorhp3 colorpera"
                                >
                                  Bussiness Consulting O1
                                </Link>
                              </div>
                              <div className="col-lg-3">
                                <div className="space40" />
                                <div className="mega-menu-item-box">
                                  <div className="mega-menu-box-img img100">
                                    <img
                                      src="/assets/images/alldemo/demo5.png"
                                      alt=""
                                    />
                                  </div>
                                  <div className="mega-menu-items-button mega-menu-items-button6">
                                    <Link
                                      href="/index5"
                                      className="theme-btn11 font-f-3 consultingbtn2"
                                    >
                                      <span className="font-outfit font-16 lineh-16 weight-600 color">
                                        Multipage
                                        <span>
                                          <i className="fa-solid fa-arrow-right" />
                                        </span>
                                      </span>
                                    </Link>
                                    <Link
                                      href="/single-index6"
                                      className="theme-btn11 font-f-3 consultingbtn2 d-inline-block margin-t"
                                    >
                                      <span className="font-outfit font-16 lineh-16 weight-600 color">
                                        Landing Page{" "}
                                        <span>
                                          <i className="fa-solid fa-arrow-right" />
                                        </span>
                                      </span>
                                    </Link>
                                  </div>
                                </div>
                                <Link
                                  href="/index5"
                                  className="font-outfit font-40 lineh-52 weight-500 colorhp3 colorpera"
                                >
                                  Business Consulting O2
                                </Link>
                              </div>
                              <div className="col-lg-3">
                                <div className="space40" />
                                <div className="mega-menu-item-box">
                                  <div className="mega-menu-box-img img100">
                                    <img
                                      src="/assets/images/alldemo/demo3.png"
                                      alt=""
                                    />
                                  </div>
                                  <div className="mega-menu-items-button mega-menu-items-button6">
                                    <Link
                                      href="/index4"
                                      className="theme-btn11 font-f-3 consultingbtn2"
                                    >
                                      <span className="font-outfit font-16 lineh-16 weight-600 color">
                                        Multipage
                                        <span>
                                          <i className="fa-solid fa-arrow-right" />
                                        </span>
                                      </span>
                                    </Link>
                                    <Link
                                      href="/single-index7"
                                      className="theme-btn11 font-f-3 consultingbtn2 d-inline-block margin-t"
                                    >
                                      <span className="font-outfit font-16 lineh-16 weight-600 color">
                                        Landing Page{" "}
                                        <span>
                                          <i className="fa-solid fa-arrow-right" />
                                        </span>
                                      </span>
                                    </Link>
                                  </div>
                                </div>
                                <Link
                                  href="/index4"
                                  className="font-outfit font-40 lineh-52 weight-500 colorhp3 colorpera"
                                >
                                  Finance Consulting O1
                                </Link>
                              </div>
                              <div className="col-lg-3">
                                <div className="space40" />
                                <div className="mega-menu-item-box">
                                  <div className="mega-menu-box-img img100">
                                    <img
                                      src="/assets/images/alldemo/demo6.png"
                                      alt=""
                                    />
                                  </div>
                                  <div className="mega-menu-items-button mega-menu-items-button6">
                                    <Link
                                      href="/index6"
                                      className="theme-btn11 font-f-3 consultingbtn2"
                                    >
                                      <span className="font-outfit font-16 lineh-16 weight-600 color">
                                        Multipage
                                        <span>
                                          <i className="fa-solid fa-arrow-right" />
                                        </span>
                                      </span>
                                    </Link>
                                    <Link
                                      href="/single-index8"
                                      className="theme-btn11 font-f-3 consultingbtn2 d-inline-block margin-t"
                                    >
                                      <span className="font-outfit font-16 lineh-16 weight-600 color">
                                        Landing Page{" "}
                                        <span>
                                          <i className="fa-solid fa-arrow-right" />
                                        </span>
                                      </span>
                                    </Link>
                                  </div>
                                </div>
                                <Link
                                  href="/index6"
                                  className="font-outfit font-40 lineh-52 weight-500 colorhp3 colorpera"
                                >
                                  Finance Consulting O2
                                </Link>
                              </div>
                              <div className="col-lg-3">
                                <div className="space40" />
                                <div className="mega-menu-item-box">
                                  <div className="mega-menu-box-img img100">
                                    <img
                                      src="/assets/images/alldemo/demo9.png"
                                      alt=""
                                    />
                                  </div>
                                  <div className="mega-menu-items-button mega-menu-items-button6">
                                    <Link
                                      href="/index9"
                                      className="theme-btn11 font-f-3 consultingbtn2"
                                    >
                                      <span className="font-outfit font-16 lineh-16 weight-600 color">
                                        Multipage
                                        <span>
                                          <i className="fa-solid fa-arrow-right" />
                                        </span>
                                      </span>
                                    </Link>
                                    <Link
                                      href="/single-index9"
                                      className="theme-btn11 font-f-3 consultingbtn2 d-inline-block margin-t"
                                    >
                                      <span className="font-outfit font-16 lineh-16 weight-600 color">
                                        Landing Page{" "}
                                        <span>
                                          <i className="fa-solid fa-arrow-right" />
                                        </span>
                                      </span>
                                    </Link>
                                  </div>
                                </div>
                                <Link
                                  href="/index9"
                                  className="font-outfit font-40 lineh-52 weight-500 colorhp3 colorpera"
                                >
                                  Insurance Consulting O1
                                </Link>
                              </div>
                              <div className="col-lg-3">
                                <div className="space40" />
                                <div className="mega-menu-item-box">
                                  <div className="mega-menu-box-img img100">
                                    <img
                                      src="/assets/images/alldemo/demo10.png"
                                      alt=""
                                    />
                                  </div>
                                  <div className="mega-menu-items-button mega-menu-items-button6">
                                    <Link
                                      href="/index10"
                                      className="theme-btn11 font-f-3 consultingbtn2"
                                    >
                                      <span className="font-outfit font-16 lineh-16 weight-600 color">
                                        Multipage
                                        <span>
                                          <i className="fa-solid fa-arrow-right" />
                                        </span>
                                      </span>
                                    </Link>
                                    <Link
                                      href="/single-index10"
                                      className="theme-btn11 font-f-3 consultingbtn2 d-inline-block margin-t"
                                    >
                                      <span className="font-outfit font-16 lineh-16 weight-600 color">
                                        Landing Page{" "}
                                        <span>
                                          <i className="fa-solid fa-arrow-right" />
                                        </span>
                                      </span>
                                    </Link>
                                  </div>
                                </div>
                                <Link
                                  href="/index10"
                                  className="font-outfit font-40 lineh-52 weight-500 colorhp3 colorpera"
                                >
                                  Insurance Consulting O2
                                </Link>
                              </div>
                              <div className="col-lg-3">
                                <div className="space40" />
                                <div className="mega-menu-item-box">
                                  <div className="mega-menu-box-img img100">
                                    <img
                                      src="/assets/images/alldemo/demo11.png"
                                      alt=""
                                    />
                                  </div>
                                  <div className="mega-menu-items-button mega-menu-items-button6">
                                    <Link
                                      href="/index11"
                                      className="theme-btn11 font-f-3 consultingbtn2"
                                    >
                                      <span className="font-outfit font-16 lineh-16 weight-600 color">
                                        Multipage
                                        <span>
                                          <i className="fa-solid fa-arrow-right" />
                                        </span>
                                      </span>
                                    </Link>
                                    <Link
                                      href="/single-index11"
                                      className="theme-btn11 font-f-3 consultingbtn2 d-inline-block margin-t"
                                    >
                                      <span className="font-outfit font-16 lineh-16 weight-600 color">
                                        Landing Page{" "}
                                        <span>
                                          <i className="fa-solid fa-arrow-right" />
                                        </span>
                                      </span>
                                    </Link>
                                  </div>
                                </div>
                                <Link
                                  href="/index11"
                                  className="font-outfit font-40 lineh-52 weight-500 colorhp3 colorpera"
                                >
                                  Visa Consulting O1
                                </Link>
                              </div>
                              <div className="col-lg-3">
                                <div className="space40" />
                                <div className="mega-menu-item-box">
                                  <div className="mega-menu-box-img img100">
                                    <img
                                      src="/assets/images/alldemo/demo12.png"
                                      alt=""
                                    />
                                  </div>
                                  <div className="mega-menu-items-button mega-menu-items-button6">
                                    <Link
                                      href="/index12"
                                      className="theme-btn11 font-f-3 consultingbtn2"
                                    >
                                      <span className="font-outfit font-16 lineh-16 weight-600 color">
                                        Multipage
                                        <span>
                                          <i className="fa-solid fa-arrow-right" />
                                        </span>
                                      </span>
                                    </Link>
                                    <Link
                                      href="/single-index12"
                                      className="theme-btn11 font-f-3 consultingbtn2 d-inline-block margin-t"
                                    >
                                      <span className="font-outfit font-16 lineh-16 weight-600 color">
                                        Landing Page{" "}
                                        <span>
                                          <i className="fa-solid fa-arrow-right" />
                                        </span>
                                      </span>
                                    </Link>
                                  </div>
                                </div>
                                <Link
                                  href="/index12"
                                  className="font-outfit font-40 lineh-52 weight-500 colorhp3 colorpera"
                                >
                                  Visa Consulting O2
                                </Link>
                              </div>
                            </div>
                          </div>
                        </ul> */}
                      </li>
                      <li>
                      <Link
                          href="/solutions"
                          className={`font-ks font-16 weight-500 color-1 hov ${pathname === "/solutions" || pathname === "/cogentAI" || pathname === "/sedateAI"  ? ' havlink' : ''}`}
                        style={{}}
                        >

                          Solutions{" "}
                          <span style={{
                            // position:'absolute',
                            // top:'16px',
                            // left:'94px',fontSize:'15px'
                            fontSize:'13px'
                          }}>
                            <i className="fa-solid fa-angle-down" />
                          </span>
                          </Link>
                        <ul className="dropdown-padding" style={{padding:'0px 0px'}} >
                          <li >
                            <a
                              className="font-ks font-16 weight-500 color"
                              style={{cursor:"pointer"}}
                            >
                              {" "}
                              Risk Adjustment{" "}
                              <span>
                                <i className="fa-solid fa-angle-right" style={{marginRight:'10px'}}/>
                              </span>
                            </a>
                            <ul style={{padding:'10px 0px'}}>
                              <li  >
                                <Link
                                  href="/cogentAI"  
                                  className="font-ks font-16 weight-500 color"
                                >
                                
                                Cogent AI
                                 
                               
                                </Link>

                                <p style={{color:"#787777", marginLeft:"20px", width:"250px"}}>AI based Solution for concurrent, retrospective, prospective.</p>
                              </li>
                           
                            </ul>
                          </li>
                         
                          <li>
                            <a
                              className="font-ks font-16 weight-500 color"
                              style={{cursor:"pointer"}}
                            >
                              {" "}
                              Data Solution{" "}
                              <span>
                                <i className="fa-solid fa-angle-right" style={{marginRight:'10px'}}/>
                              </span>
                            </a>
                            <ul>
                            
                              <li>
                                <Link
                                  href="/sedateAI"  
                                  className="font-ks font-16 weight-500 color"
                                >
                                Sedate AI
                                </Link>
                                <p style={{color:"#787777", marginLeft:"20px", width:"250px"}}>AI based solution for anesthesia centred extraction.</p>

                              </li>
                            </ul>
                          </li>
                        </ul>
                      </li>
                    
                      <li>
                        <Link 
                          href="/services"
                          className={`font-outfit font-18 weight-500 hov color-1 ${  pathname === "/services" ? ' havlink' : ''}`}
                          style={{}}
                          // style={{ color: scroll || color ? "black" : "white" }}
                         
                        >
                          Services
                        </Link>
                      </li>
                      {/* <li> */}
                        {/* <Link
                          href="/product"
                          className="font-outfit font-18 weight-500 color-1"
                          style={{ color: scroll || color ? "black" : "white" }}
                        >
                          Product{" "} */}
                          {/* <span>
                            <i className="fa-solid fa-angle-down" />
                          </span> */}
                        {/* </Link> */}
                        {/* <ul className="dropdown-padding">
                          <li>
                            <Link
                              href="/about"
                              className="font-outfit font-16 weight-500 color"
                            >
                              {" "}
                              Our Service{" "}
                              <span>
                                <i className="fa-solid fa-angle-right" />
                              </span>
                            </Link>
                            <ul>
                              <li>
                                <Link
                                  href="/servicev1"
                                  className="font-outfit font-16 weight-500 color-1"
                                >
                                  Service V1
                                </Link>
                              </li>
                              <li>
                                <Link
                                  href="/servicev2"
                                  className="font-outfit font-16 weight-500 color-1"
                                >
                                  Service V2
                                </Link>
                              </li>
                            </ul>
                          </li>
                          <li>
                            <Link
                              href="/about"
                              className="font-outfit font-16 weight-500 color"
                            >
                              Service Details{" "}
                              <i className="fa-solid fa-angle-right" />
                            </Link>
                            <ul>
                              <li>
                                <Link
                                  href="/serviceleft"
                                  className="font-outfit font-16 weight-500 color-1"
                                >
                                  Service Details Left
                                </Link>
                              </li>
                              <li>
                                <Link
                                  href="/serviceright"
                                  className="font-outfit font-16 weight-500 color-1"
                                >
                                  Service Details Right
                                </Link>
                              </li>
                              <li>
                                <Link
                                  href="/servicemiddle"
                                  className="font-outfit font-16 weight-500 color-1"
                                >
                                  Service Single
                                </Link>
                              </li>
                            </ul>
                          </li>
                        </ul> */}
                      {/* </li> */}
                    
                      <li>
                        <a
                          className={`font-outfit font-18 weight-500 color-1 hov ${  pathname === "/blogs" ||pathname === "/casestudy" ||  pathname === "/infographics" ||pathname === "/blog/1" ||pathname === "/blog/2"||pathname === "/blog/3" ||pathname === "/blog/4" ||pathname === "/blog/5" ||pathname === "/blog/6"? ' havlink' : ''}`}
                          // style={{ color: scroll || color ? "black" : "white" }}
                          style={{}}
                        >
                          {" "}
                          Resources{" "}
                          <span style={{
                            // position:'absolute',
                            // top:'16px',
                            // left:'102px',fontSize:'15px'
                            fontSize:'13px'
                          }}> 
                            <i className="fa-solid fa-angle-down" />
                          </span>
                        </a>
                        <ul>
                          <li>
                            <Link
                              href="/blogs"  
                              className="font-outfit font-16 weight-500 color"
                            >
                              Our Blog
                              {/* <i className="fa-solid fa-angle-right" /> */}
                            </Link>
                            {/* <ul>
                              <li>
                                <Link
                                  href="/blog2"
                                  className="font-outfit font-16 weight-500 color"
                                >
                                  Blog One
                                </Link>
                              </li>
                              <li>
                                <Link
                                  href="/blog3"
                                  className="font-outfit font-16 weight-500 color"
                                >
                                  Blog Two
                                </Link>
                              </li>
                            </ul> */}
                          </li>
                          <li>
                            <Link
                              href="/casestudy" 
                              className="font-outfit font-16 weight-500 color"
                            >
                              Case Study{" "}
                              {/* <i className="fa-solid fa-angle-right" /> */}
                            </Link>
                            {/* <ul>
                              <li>
                                <Link
                                  href="/blogleft"
                                  className="font-outfit font-16 weight-500 color"
                                >
                                  Blog Details Left
                                </Link>
                              </li>
                              <li>
                                <Link
                                  href="/blogright"
                                  className="font-outfit font-16 weight-500 color"
                                >
                                  BLog Details Right
                                </Link>
                              </li>
                              <li>
                                <Link
                                  href="/blogmiddle"
                                  className="font-outfit font-16 weight-500 color"
                                >
                                  Single Blog
                                </Link>
                              </li>
                            </ul> */}
                          </li>
                          <li>
                            <Link
                              href="/infographics"  
                              className="font-outfit font-16 weight-500 color"
                            >
                              Infographics{" "}
                              {/* <i className="fa-solid fa-angle-right" /> */}
                            </Link>
                            {/* <ul>
                              <li>
                                <Link
                                  href="/blogleft"
                                  className="font-outfit font-16 weight-500 color"
                                >
                                  Blog Details Left
                                </Link>
                              </li>
                              <li>
                                <Link
                                  href="/blogright"
                                  className="font-outfit font-16 weight-500 color"
                                >
                                  BLog Details Right
                                </Link>
                              </li>
                              <li>
                                <Link
                                  href="/blogmiddle"
                                  className="font-outfit font-16 weight-500 color"
                                >
                                  Single Blog
                                </Link>
                              </li>
                            </ul> */}
                          </li>
                        </ul>
                      </li>
                      
                      {/* <li></li> */}
                      <li>
                        <Link
                          href="/about"
                          className={`font-outfit font-18 weight-500 hov color-1 ${  pathname === "/about" ? ' havlink' : ''}`}
                          style={{}}
                          // style={{ color: scroll || color ? "black" : "white" }}
                         
                        >
                          About Us
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/contact"  
                          className={`font-outfit font-18 weight-500 color-1 hov ${  pathname === "/contact2" ? ' havlink' : ''}`}
                          // style={{ color: scroll || color ? "black" : "white" }}
                          style={{}}
                        >
                          Contact {" "}
                          <span>
                            {/* <i className="fa-solid fa-angle-down" /> */}
                          </span>
                        </Link>
                        {/* <ul>
                          <li>
                            <Link
                              href="/testimonials"
                              className="font-outfit font-18 weight-500 color-1"
                            >
                              Testimonials
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/team"
                              className="font-outfit font-16 weight-500 color"
                            >
                              Our Team
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/team-details"
                              className="font-outfit font-16 weight-500 color"
                            >
                              Single Team
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/contact1"
                              className="font-outfit font-16 weight-500 color"
                            >
                              Contact 1
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/contact2"
                              className="font-outfit font-16 weight-500 color"
                            >
                              Contact 2
                            </Link>
                          </li>
                        </ul> */}
                      </li>
                    </ul>
                  </div>
                  <div className="contact-3 d-lg-block d-none" style={{marginRight:"34px"}}>
                    <div className="all-3-btn theme-btn1">


                    <div
                  className="theme-btn4  d-inline-block margn-left"
                  data-aos="fade-up"
                  data-aos-duration={1200}
                >
                  <div  
                  style={{display:"flex", alignItems:"center"}}
                  
                  onClick={() => {
                      openEventScdule();
                    }}>
                  <Link
                 href=""
                    className="theme-btn5 font-outfit   weight-700  " style={{fontSize:'14px'}}
                  >
                     Schedule a Demo{" "}
                    {/* <span>
                      <i className="fa-solid fa-arrow-right-long" />
                    </span> */}
                  </Link>
                  </div>
                
                </div>

                      {/* <div className="theme-btn-2">
                        <img
                          src="/assets/images/icons/phone2.svg"
                          alt=""
                          className="imgic
                          cdon"
                        />
                        <Link
                          href="/tel:123-456-7890"
                          className="font-outfit font-18 lineh-18 weight-600 color-17"
                         style={{ color: scroll || color ? "black" : "white" }}
                        >
                          123-456-7890
                        </Link>
                      </div> */}
               
                      {/* <div className="theme-btn4 schedule_btn margin-t20 d-inline-block margn-left" style={{marginRight:"-21px"}}>
                        <div
                          onClick={() => {
                            openEventScdule();
                          }}
                          className="theme-btn5 font-outfit font-35  weight-700  "
                          style={{ color: "white" }}
                        >
                          Schedule a Demo{" "}
                          <span>
                    <i className="fa-solid fa-arrow-right-long" />
                  </span>
                        </div>
                      </div> */}
                      {/* <div
                  className="theme-btn4 margin-t32 d-inline-block margn-left"
                  data-aos="fade-up"
                  data-aos-duration={1200}
                >
                  <Link
                    href="/contact2"
                    className="theme-btn5 font-outfit font-16  weight-700 "
                  >
                    Get Start{" "}
                    <span>
                      <i className="fa-solid fa-arrow-right-long" />
                    </span>
                  </Link>
                </div> */}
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
