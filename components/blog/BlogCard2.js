import { ArrowRightOutlined } from "@ant-design/icons";
import Link from "next/link";

export default function BlogCard2({ item }) {
  return (
    <div
      className="col-lg-4 col-md-6"
      data-aos="fade-right"
      data-aos-duration={1200}
    >
      <div
        className=" blog7boxarea"
        style={{ boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px" }}
      >
        <div className="blog1-img">
          <img src={`/assets/images/sectionimg/${item.img}`} alt="NoImage" />
        </div>
        <div className=" blog-pdding2">
          <div className="blog1-text">
            <span className="font-outfit font-16 lineh-16 weight-500  aropaln222 d-inline-block  ">
              <p style={{ color: "white", marginBottom: "0px" }}>
                {item.colorTag ? item.colorTag : "Health Care"}
              </p>
            </span>
          </div>
          <Link
            href={`/blog/${item.id}`}
            className="font-lora font-24 lineh-30 weight-500 color-h7 margin-b d-inline-block link-hover ts"
          >
            {item.title}
          </Link>
          <p className="font-16 font-ks lineh-26 weight-500 color-hp margin-b ts">
            {item.category}
          </p>
          <Link
            href={`/blog/${item.id}`}
            className="read-more-link1 font-ks font-16 lineh-16 color-h7 weight-700 d-inline-block ts"
            style={{ color: "#0a58ca" }}
          >
            Learn More
            <ArrowRightOutlined
              className="icon-arrow"
              style={{ marginLeft: "5px" }}
            />
          </Link>
        </div>
      </div>
    </div>
  );
}

{
  /* <div className="col-lg-4 col-md-6">
<div className="blog1-boxarea">
  <div className="blog1-img" style={{ height: "279px" }}>
    <img
      loading="lazy"
      src={`assets/images/sedateai/${item.img}`}
      alt="noImage"
    />
  </div>
  <div className="blog1-padding height-content">
    <div className="blog1-text">
      <img
        loading="lazy"
        src="/assets/images/icons/vector1.png"
        alt="noImage"
      />
      <div className="color-29">
        <p className="font-ks font-16 weight-600 color-29 lineh-26 spaceChange">
          {item.date}
        </p>
      </div>
    </div>
    <div className="font-lora font-20 lineh-30 weight-600 color-29 margin-b d-inline-block link-hover">
      {item.title}{" "}
    </div>
    <p className="font-16 font-ks lineh-26 weight-500 color-26 margin-b">
      {item.category}
    </p>
    <Link
      href={`/blog/${item.id}`}
      className="font-ks font-16 lineh-16 color-29 weight-700  d-inline-block laearnmore2 bloginnerhover"
    >
      Learn More{" "}
      <span>
        <i className="fa-solid fa-arrow-right" />
      </span>
    </Link>
  </div>
</div>
</div> */
}
