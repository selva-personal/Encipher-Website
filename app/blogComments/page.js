"use client";
// import "./styles.css";
import { BlogComments } from "../ApiService/apiservice";
// import data from "../elevating-healthcare-8-ai-revolution-in-prospective-risk-adjustment-strategies/blogrevaolution.json";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import moment from "moment";

// const Layout = dynamic(() => import("@/components/layout/Layout"), {
//   ssr: false,
// });

export default function BlogDetailsComments({ blogCommentsIDName }) {
  let Router = useParams();

  const [click, setClick] = useState(false);
  const id = Router.id;
  const [count, setCount] = useState(0);
  const [coments, setComents] = useState([]);
  const [comentssetup, setComentssetup] = useState(false);
  const clogscomments = async (blogName) => {
    const result = await BlogComments(blogName);
    if (result?.status == 200) {
      setComents(result.data.leaveAReplyResponseDTOList);
      setCount(result.data.count);
    }
  };
  console.log(blogCommentsIDName, "data");
  useEffect(() => {
    clogscomments(blogCommentsIDName);
  }, []);

  useEffect(() => {
    setComentssetup(true);
  }, [id]);

  return (
    <>
      <div className="blogleftinner3-area p-0">
        <div id="blog_details" style={{ marginBottom: "35px" }}>
          <h1
            className="font-24 weight-600 color-29 font-lora "
            style={{ marginBottom: "25px" }}
          >
            {console.log(count, "count")}
            Blog Comments ({count})
          </h1>

          <div>
            {coments?.slice(0, 2).map((item, index) => {
              return (
                <div className="reply-section-area" key={index}>
                  <div className="replyfleex-area">
                    <div className="repl-boxarea">
                      <div
                        className="replyimg"
                        style={{
                          fontWeight: "600px",
                          width: "50px",
                          height: "50px",
                          display: "flex",
                          alignItems: "center",
                          borderRadius: "50%",
                          background:
                            "linear-gradient(90deg, rgba(28,8,139,254) 0%, rgba(0,94,224,238) 100%)",
                        }}
                      >
                        <b
                          style={{
                            textAlign: "center",
                            width: "100%",
                            color: "white",
                          }}
                        >
                          {item.lastName.charAt(0).toUpperCase()}{" "}
                          {item.firstName.charAt(0).toUpperCase()}
                        </b>
                      </div>
                      <div className="reply-text">
                        <p className="color-29">
                          <h1 className="font-lora font-20 lineh-20 weight-600 color-29 margin-b13">
                            {item.lastName} {item.firstName}
                          </h1>
                        </p>
                        <a className="color-30">
                          <p className="font-ks font-16 lineh-26 weight-500 color-30">
                            {moment(item.createdDate).format("MM-DD-YYYY")}
                          </p>
                        </a>
                      </div>
                    </div>
                    <div className="color-30"></div>
                  </div>

                  <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                    {item.message}
                  </p>
                </div>
              );
            })}
            {click &&
              coments?.slice(2).map((item, index) => {
                return (
                  <div className="reply-section-area" key={index}>
                    <div className="replyfleex-area">
                      <div className="repl-boxarea">
                        <div
                          className="replyimg"
                          style={{
                            fontWeight: "600px",
                            width: "50px",
                            height: "50px",
                            display: "flex",
                            alignItems: "center",
                            borderRadius: "50%",
                            background:
                              "linear-gradient(90deg, rgba(28,8,139,254) 0%, rgba(0,94,224,238) 100%)",
                          }}
                        >
                          <b
                            style={{
                              textAlign: "center",
                              width: "100%",
                              color: "white",
                            }}
                          >
                            {item.lastName.charAt(0).toUpperCase()}{" "}
                            {item.firstName.charAt(0).toUpperCase()}
                          </b>
                        </div>
                        <div className="reply-text">
                          <p className="color-29">
                            <h1 className="font-lora font-20 lineh-20 weight-600 color-29 margin-b13">
                              {item.lastName} {item.firstName}
                            </h1>
                          </p>
                          <a className="color-30">
                            <p className="font-ks font-16 lineh-26 weight-500 color-30">
                              {moment(item.createdDate).format("MM-DD-YYYY")}
                            </p>
                          </a>
                        </div>
                      </div>
                      <div className="color-30"></div>
                    </div>
                    <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                      {item.message}
                    </p>
                  </div>
                );
              })}
            <div
              className="w-[100%] "
              style={{ display: "flex", justifyContent: "end" }}
            >
              {count <= 2 ? (
                " "
              ) : (
                <div
                  className="contact-3 d-lg-block d-none"
                  style={{ marginRight: "34px" }}
                >
                  <div className="all-3-btn theme-btn1">
                    <div
                      className="theme-btn4  d-inline-block margn-left"
                      data-aos="fade-up"
                      data-aos-duration={1200}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                        }}
                        onClick={() => {
                          setClick(!click);
                        }}
                      >
                        <a
                          className="theme-btn5 font-outfit   weight-700  "
                          style={{
                            fontSize: "14px",
                            padding: "7px 20px",
                          }}
                        >
                          {click ? "Less" : "More"}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

{
  /* <title>{blogPost.metatitile}</title>
<meta property="og:title" content={blogPost.metatitile}></meta>
<meta
  property="og:description"
  content={blogPost.metadiscription}
/>
<meta property="og:url" content={blogPost.metalink}></meta> */
}
