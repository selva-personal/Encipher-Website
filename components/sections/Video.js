"use client";
import Link from "next/link";
import posterImage from "../../public/assets/images/icons1/videoposter.jpg";
import { useState } from "react";
import { PlayCircleOutlined } from "@ant-design/icons";

export default function Video() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [shouldAutoplay, setShouldAutoplay] = useState(false);

  const toggleVideo = () => {
    setIsPlaying(true);
    setShouldAutoplay(true);
  };
  return (
    <div
      id="videowork"
      className="client2-scetion-area service2-section-areas"
      style={{ paddingBottom: "50px", paddingTop: "70px" }}
    >
      {/* <img
          src="/assets/images/icons2/line2.png"
          alt=""
          className="elementoe5"
        /> */}
      <div className="container">
        <div
          className="row align-items-center    "
          style={{ marginBottom: "25px" }}
        >
          <div
            className="col-lg-6"
            data-aos="fade-left"
            data-aos-duration={1000}
          >
            <div className="client2-textarea">
              <h1 className="font-lora font-44 weight-600 color-ni lineh-54 margin-b">
                AI-Enhanced Touchless Transparency{" "}
              </h1>
              <p className="font-outfit font-16 lineh-26 color-26 weight-500 margin-b">
                Touchless automation, empowered by the latest AI progress,
                ensures that every step of the process is visible and
                accountable, thanks to its ability to operate without physical
                contact and leverage advanced artificial intelligence
                technologies.
              </p>

              <div
                className="col-lg-12 text-start"
                data-aos="fade-up"
                data-aos-duration={1200}
              >
                <div
                  className=" d-inline-block margin-left service-center"
                  style={{ marginTop: "5px" }}
                >
                  <Link
                    href="/contact"
                    className="theme-btn5 font-outfit font-14  weight-700 margin-t10"
                  >
                    Start Now{" "}
                    {/* <span>
                    <i className="fa-solid fa-arrow-right-long" />
                  </span> */}
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6 ">
            {/* <video width="100%" height="100%" className="zoomefect"  poster="/assets/images/video/videoposter.jpg" controls  >
                  <source
                    src="/assets/images/video/EncipherHealthvideo.mp4"
                    type="video/mp4"
                  />
                </video> */}
            <div>
              <div className="containermain">
                {!isPlaying ? (
                  <>
                    <img loading="lazy"
                      src="/assets/images/video/cogentAIcoverimage1.png"
                      alt="Snow"
                    />
                    <button className="btn" onClick={toggleVideo}>
                      {/* <PlayCircleOutlined /> */}
                      <img loading="lazy" src="/assets/images/icons/buttonPause.png" style={{height:"60px"}}></img>
                    </button>
                  </>
                ) : (
                  <div
                    className="videoposter"
                    style={{ width: "100%", height: "100%", margin: "auto", boxShadow: "0px 0px 9px 4px #888888" }}
                  >
                    <video
                      id="videoPlayer"
                      controls
                      width="100%"
                      height="100%"
                      controlsList="nodownload"
                      autoPlay={shouldAutoplay}
                      onEnded={() => setShouldAutoplay(false)}
                    >
                      <source
                        src="/assets/images/video/EncipherHealthvideo.mp4"
                        type="video/mp4"
                      />
                    </video>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <img
          src="/assets/images/icons2/halfcircle.png"
          alt=""
          className="elementor-7 aniamtion-key-2"
        /> */}
    </div>
  );
}
