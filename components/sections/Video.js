"use client";
import Link from "next/link";

import { useState } from "react";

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
              <h2 className="font-lora font-44 weight-600 color-ni lineh-54 margin-b">
                AI-Enhanced Touchless Transparency{" "}
              </h2>
              <p
                className="font-outfit font-16 lineh-26 color-26 weight-500 margin-b text-justify"
                style={{ textAlign: "justify" }}
              >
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
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6 ">
            <div>
              <div className="containermain">
                {!isPlaying ? (
                  <>
                    <img
                      loading="lazy"
                      src="/assets/images/video/video-cover-image.png"
                      alt="Snow"
                    />
                    <button className="btn" onClick={toggleVideo}>
                      <img
                        loading="lazy"
                        src="/assets/images/video/button-pause.png"
                        alt="noImage"
                        style={{ height: "60px" }}
                      ></img>
                    </button>
                  </>
                ) : (
                  <div
                    className="videoposter"
                    style={{
                      width: "100%",
                      height: "100%",
                      margin: "auto",
                      boxShadow: "0px 0px 9px 4px #888888",
                    }}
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
                        src="/assets/images/video/product-explanation-video.mp4"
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
    </div>
  );
}
