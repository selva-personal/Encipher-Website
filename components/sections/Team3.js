import Link from "next/link";

export default function Team3() {
  return (
    <>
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
                  Meet Our Expert Consultants
                </h1>
              </div>
            </div>
          </div>
          <div className="row">
            <div
              className="col-lg-4 col-md-6"
              data-aos="zoom-in"
              data-aos-duration={1000}
              data-aos-easing="linear"
            >
              <div className="team11-parent-boxarea">
                <div className="team11-boxarea">
                  <div className="team11imges">
                    <img
                      height={100}
                      style={{height:"535px"}}
                      src="/assets/images/icons1/image-027.jpg"
                      alt=""
                    />
                  </div>
                  <div className="team11-social-links">
                    <ul>
                     
                      <li>
                        <Link href="#">
                          <i className="fa-brands fa-linkedin" />
                        </Link>
                      </li>
                      <li>
                        <Link href="#">
                          <i className="fa-brands fa-instagram" />
                        </Link>
                      </li>
                      <li>
                        <Link href="#">
                          <i className="fa-brands fa-facebook-f" />
                        </Link>
                      </li>
                       <li>
                        <Link href="#">
                          <i className="fa-brands fa-x-twitter" />
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="team11-textarea">
                  <div className="teamsname">
                    <Link
                      href="/team-details"
                      className="font-outfit font-20 lineh-26 weight-600 colorhp12 d-inline-block margin-b12"
                    >
                      Sanjeeth Jayabalan
                    </Link>
                    <p className="font-outfit font-16 lineh-16 weight-400 colorhp11">
                      Coding Expert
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
              data-aos-duration={1200}
              data-aos-easing="linear"
            >
              <div className="team11-parent-boxarea">
                <div className="team11-boxarea">
                  <div className="team11imges">
                    <img
                      height={200}
                      style={{height:"535px"}}
                      src="/assets/images/icons1/image-028.jpg"
                      alt=""
                    />
                  </div>
                  <div className="team11-social-links">
                    <ul>
                      <li>
                        <Link href="#">
                          <i className="fa-brands fa-x-twitter" />
                        </Link>
                      </li>
                      <li>
                        <Link href="#">
                          <i className="fa-brands fa-linkedin" />
                        </Link>
                      </li>
                      <li>
                        <Link href="#">
                          <i className="fa-brands fa-instagram" />
                        </Link>
                      </li>
                      <li>
                        <Link href="#">
                          <i className="fa-brands fa-facebook-f" />
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="team11-textarea">
                  <div className="teamsname">
                    <Link
                      href="/team-details"
                      className="font-outfit font-20 lineh-26 weight-600 colorhp12 d-inline-block margin-b12"
                    >
                      Prem Kumar
                    </Link>
                    <p className="font-outfit font-16 lineh-16 weight-400 colorhp11">
                      Technology & Performance & Quality Expert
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
                    <img
                      height={200}
                      style={{height:"535px"}}
                      src="/assets/images/icons1/image-030.jpg"
                      alt=""
                    />
                  </div>
                  <div className="team11-social-links">
                    <ul>
                      <li>
                        <Link href="#">
                          <i className="fa-brands fa-x-twitter" />
                        </Link>
                      </li>
                      <li>
                        <Link href="#">
                          <i className="fa-brands fa-linkedin" />
                        </Link>
                      </li>
                      <li>
                        <Link href="#">
                          <i className="fa-brands fa-instagram" />
                        </Link>
                      </li>
                      <li>
                        <Link href="#">
                          <i className="fa-brands fa-facebook-f" />
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="team11-textarea">
                  <div className="teamsname">
                    <Link
                      href="/team-details"
                      className="font-outfit font-20 lineh-26 weight-600 colorhp12 d-inline-block margin-b12"
                    >
                      Mike Lazar
                    </Link>
                    <p className="font-outfit font-16 lineh-16 weight-400 colorhp11">
                      Billing Expert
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
    </>
  );
}
