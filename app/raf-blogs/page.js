import React from "react";
import Link from "next/link";
import Image from "next/image";
import "./styles.css";
import { blogFeatureData } from "./data";
import { ArrowRightOutlined } from "@ant-design/icons";

const LatestBlogRAF = () => {
  return (
    <section className=" font-outfit related-blog-list ptb-120 bg-light">
      <div className="container">
        <div className="row">
          {blogFeatureData.slice(0, 3).map((blog, i) => (
            <div key={i + 1} className="col-lg-4 col-md-6">
              <div className="single-article rounded-custom mb-4 mb-lg-0">
                <Link href="/blog-single">
                  <div className="article-img">
                    <Image
                      width={414}
                      height={224}
                      src={blog.image}
                      alt="article"
                    />
                  </div>
                </Link>
                <div className="article-content p-4">
                  <div className="article-category mb-4 d-block">
                    <div
                      className={`d-inline-block font-outfit text-dark badge headtypecolor ${blog.class}`}
                    >
                      <div className="text-white font-outfit">{blog.type}</div>
                    </div>
                  </div>
                  <Link href={blog.class}>
                    <div className="link-container">
                      <h2
                        className="font-outfit h5 article-title limit-2-line-text"
                        style={{ color: "black" }}
                      >
                        {blog.header}
                      </h2>
                    </div>
                  </Link>
                  <p className="font-outfit limit-2-line-text">{blog.info}</p>
                  <Link href={blog.class}>
                    <div
                      className="font-outfit link-with-icon text-decoration-none mt-3 "
                      style={{ fontSize: "16px" }}
                    >
                      View Details{" "}
                      <i className="far mb-1">
                        <ArrowRightOutlined />
                      </i>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="row align-items-center justify-content-between mt-4">
          <div className="col-lg-12">
            <div
              className="theme-btn4 margin-t32 margn-left"
              data-aos="fade-up"
              data-aos-duration={800}
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Link
                href="/blogs"
                className="theme-btn5 font-outfit font-14  weight-700 font-outfit"
                style={{ marginRight: "10px" }}
              >
                View All Article
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LatestBlogRAF;
