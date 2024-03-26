import Link from "next/link";

export default function Team3() {
  return (
    
      <div className="team11-section-area section-padding8">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 m-auto">
              <div className="team11-header text-center margin-b60">
                {/* <span className="font-outfit font-16 lineh-16 weight-500 color-h11 aropaln2 d-inline-block margin-b24">
                  <img src="/assets/images/icons/aroplanicons2.svg" alt="" />
                  Our Team
                </span> */}
                <h1 className="font-outfit font-40 lineh-52 weight-600 colorhp11 text-capitalize">
                  Meet Our Core Team
                </h1>
              </div>
            </div>
          </div>
          <div className="row">
          <div
              className="col-lg-4 col-md-6"
              data-aos="zoom-in"
              data-aos-duration={1200}
              data-aos-easing="linear"
            >
              <div className="team11-parent-boxarea">
                <div className="team11-boxarea">
                  <div className="team11imges">
                    <img loading="lazy"
                     
                      style={{height:"500px",borderRadius:"50%", border:"1px solid #d9d9d9"}}
                      src="/assets/images/icons1/image-028.jpg"
                      alt=""
                    />
                  </div>
                  <div className="team11-social-links">
                    <ul>
                      <li>
                      <a href="https://www.linkedin.com/in/prem-kumar-p-b8488727/	"
                      target="blanlk"
                      >
                          <i className="fa-brands fa-linkedin" />
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="team11-textarea">
                  <div className="teamsname">
                    <Link
                      href="#"
                      className="font-outfit font-20 lineh-26 weight-600 colorhp12 d-inline-block margin-b12"
                    >
                      Prem Kumar
                    </Link>
                    <p className="font-outfit font-16 lineh-16 weight-400 colorhp11">
                    Chairman /Co-Founder
                    </p>
                  </div>
                  <div className="shareicon">
                    <Link href="#">
                      <i className="fa-solid fa-share-nodes" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="col-lg-4 col-md-6"
              data-aos="zoom-in"
              data-aos-duration={1000}
              data-aos-easing="linear"
            >
              <div className="team11-parent-boxarea">
                <div className="team11-boxarea">
                  <div className="team11imges">
                    <img loading="lazy"
                      
                       style={{height:"500px", borderRadius:"50%", border:"1px solid #d9d9d9"}}
                      src="/assets/images/icons1/image-027.jpg"
                      alt=""
                    />
                  </div>
                  <div className="team11-social-links">
                    <ul>
                     
                      {/* <li>
                        <Link href="#">
                          <i className="fa-brands fa-linkedin" />
                        </Link>
                      </li>
                      <li>
                        <Link href="#">
                          <i className="fa-brands fa-instagram" />
                        </Link>
                      </li> */}
                      <li>
                      <li>
                      <a href="https://www.linkedin.com/in/prem-kumar-p-b8488727/	"
                      target="blanlk"
                      >
                          <i className="fa-brands fa-linkedin" />
                        </a>
                      </li>
                      </li>
                       {/* <li>
                        <Link href="#">
                          <i className="fa-brands fa-x-twitter" />
                        </Link>
                      </li> */}
                    </ul>
                  </div>
                </div>
                <div className="team11-textarea">
                  <div className="teamsname">
                    <Link
                      href="#"
                      className="font-outfit font-20 lineh-26 weight-600 colorhp12 d-inline-block margin-b12"
                    >
                      Sanjeeth Jayabalan
                    </Link>
                    <p className="font-outfit font-16 lineh-16 weight-400 colorhp11">
                    CEO/Co-founder
                    </p>
                  </div>
                  <div className="shareicon">
                    <Link href="#">
                      <i className="fa-solid fa-share-nodes" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
           
            <div
              className="col-lg-4 col-md-6"
              data-aos="zoom-in"
              data-aos-duration={1400}
              data-aos-easing="linear"
            >
              <div className="team11-parent-boxarea">
                <div className="team11-boxarea">
                  <div className="team11imges">
                    <img loading="lazy"
                    
                      style={{height:"500px", borderRadius:"50%", border:"1px solid #d9d9d9"}}
                      src="/assets/images/icons1/image-030.jpg"
                      alt=""
                    />
                  </div>
                  <div className="team11-social-links">
                    <ul>
                      {/* <li>
                        <Link href="#">
                          <i className="fa-brands fa-x-twitter" />
                        </Link>
                      </li> */}
                      <li>
                      <a href="https://www.linkedin.com/in/mike-lazar-191165270/"
                      target="blanlk"
                      >
                          <i className="fa-brands fa-linkedin" />
                        </a>
                          
                      </li>
                      {/* <li>
                        <Link href="#">
                          <i className="fa-brands fa-instagram" />
                        </Link>
                      </li>
                      <li>
                        <Link href="#">
                          <i className="fa-brands fa-facebook-f" />
                        </Link>
                      </li> */}
                    </ul>
                  </div>
                </div>
                <div className="team11-textarea">
                  <div className="teamsname">
                    <Link
                      href="#"
                      className="font-outfit font-20 lineh-26 weight-600 colorhp12 d-inline-block margin-b12"
                    >
                      Mike Lazar
                    </Link>
                    <p className="font-outfit font-16 lineh-16 weight-400 colorhp11">
                    COO /Co-Founder
                    </p>
                  </div>
                  <div className="shareicon">
                    <Link href="#">
                      <i className="fa-solid fa-share-nodes" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    
  );
}
