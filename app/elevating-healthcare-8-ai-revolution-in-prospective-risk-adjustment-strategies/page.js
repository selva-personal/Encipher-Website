"use client";
import data from "../elevating-healthcare-8-ai-revolution-in-prospective-risk-adjustment-strategies/blogrevaolution.json";
import Link from "next/link";
import { HomeOutlined, UserOutlined } from "@ant-design/icons";
import Head from "next/head";
import Script from "next/script";
import { Breadcrumb } from "antd";
import ContactFormDesignBlogs from "@/app/blogs-contact-form/page";
import Layout from "@/components/layout/Layout";
import BlogDetailsComments from "../blogComments/page";

// const Layout = dynamic(() => import("@/components/layout/Layout"), {
//   ssr: false,
// });

export default function BlogDetails() {
  return (
    <>
      <>
        <Head>
          <title>AI Revolution in Risk Adjustment: 8 Strategies</title>
          <meta
            name="description"
            content="Discover how AI is transforming prospective risk adjustment in healthcare, from predictive analytics to real-time monitoring and automated documentation."
          />
          <link
            rel="canonical"
            href="https://encipherhealth.com/blog/elevating-healthcare-8-ai-revolution-in-prospective-risk-adjustment-strategies"
          ></link>
          <Script src="https://www.googletagmanager.com/gtag/js?id=G-GJHSNQ0VR0" />
          <Script id="google-analytics" strategy="lazyOnload">
            {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-GJHSNQ0VR0');
        `}
          </Script>
          <Script type="application/ld+json">
            {`
         "@context": "http://www.schema.org",
         "@type": "WebSite",
         "name": "Encipher Health",
         "alternateName": "Encipher Health Inc.",
          "url": "https://encipherhealth.com/"
         `}
          </Script>
        </Head>

        <Layout
          headerStyle={2}
          footerStyle={2}
          breadcrumbTitle="8 AI Revolution in Prospective Risk Adjustment Strategies"
        >
          <>
            <div className="blogleft-section-area section-padding5">
              <div className="col-11 m-auto">
                <div className="row">
                  <div className="col-lg-1" />
                  <div className="col-lg-10">
                    {data.map((blogPost) => (
                      <div className="blogleftinner3-area p-0">
                        <div className="breadlittle1">
                          <div className="breadlittle">
                            <Breadcrumb
                              items={[
                                {
                                  href: "/",
                                  title: <HomeOutlined />,
                                },
                                {
                                  href: "/blogs",
                                  title: (
                                    <>
                                      {/* <UserAddOutlined /> */}
                                      <span>Blogs</span>
                                    </>
                                  ),
                                },
                                {
                                  title: blogPost.title,
                                },
                              ]}
                            />
                          </div>
                        </div>
                        <img
                          loading="lazy"
                          //
                          src={`/assets/images/sectionimg/${blogPost.img}`}
                          alt="noImage"
                          className="w-100 innerimg"
                        />
                        <div className="afteralex-area">
                          <div className="alex">
                            <div className="color-29">
                              <div style={{ display: "flex" }}>
                                {" "}
                                <div style={{ marginRight: "12px" }}>
                                  {" "}
                                  <UserOutlined />
                                </div>
                                <div>
                                  {" "}
                                  <p className="font-ks font-16 lineh-24 weight-600 color-29 spaceChange">
                                    {blogPost.author}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="alex">
                            <img
                              loading="lazy"
                              src="/assets/images/icons/daterane.png"
                              alt="noImage"
                            />
                            <div className="font-16 lineh-16 font-ks weight-600 color-29">
                              {blogPost.date}
                            </div>
                          </div>
                          <div className="alex">
                            <img
                              loading="lazy"
                              src="/assets/images/icons/tag1.png"
                              alt="noImage"
                            />
                            <div className="color-29">
                              <p className="font-ks font-16 lineh-24 weight-600 color-29 spaceChange ">
                                {blogPost.colorTag
                                  ? blogPost.colorTag
                                  : "HealthCare"}
                              </p>
                            </div>
                          </div>
                          <div className="alex alex1">
                            <img
                              loading="lazy"
                              src="/assets/images/icons/cmnt1.svg"
                              alt="noImage"
                            />
                            <Link href="#blog_details" className="color-29">
                              <p className="font-ks font-16 lineh-24 weight-600 color-29 spaceChange">
                                2 Comments
                              </p>
                            </Link>
                          </div>
                        </div>

                        <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                          <pre
                            dangerouslySetInnerHTML={{
                              __html: blogPost.paragraph,
                            }}
                          ></pre>
                        </p>

                        <h2 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                          {" "}
                          {blogPost.question1}
                        </h2>

                        <p className="font-ks  weight-500 lineh-26 color-30  margin-b20">
                          <pre
                            dangerouslySetInnerHTML={{
                              __html: blogPost.answer1,
                            }}
                          ></pre>
                        </p>

                        <h2 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                          {" "}
                          {blogPost.question2}
                        </h2>

                        <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                          <pre
                            dangerouslySetInnerHTML={{
                              __html: blogPost.answer2,
                            }}
                          ></pre>
                        </p>

                        <h2 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                          {" "}
                          {blogPost.question3}
                        </h2>

                        <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                          <pre
                            dangerouslySetInnerHTML={{
                              __html: blogPost.answer3,
                            }}
                          ></pre>
                        </p>

                        <h2 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                          {" "}
                          {blogPost.question4}
                        </h2>

                        <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                          <pre
                            dangerouslySetInnerHTML={{
                              __html: blogPost.answer4,
                            }}
                          ></pre>
                        </p>

                        <h2 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                          {" "}
                          {blogPost.question5}
                        </h2>

                        <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                          {/* {blogPost.answer5} */}
                          <pre
                            dangerouslySetInnerHTML={{
                              __html: blogPost.answer5,
                            }}
                          ></pre>
                        </p>

                        {blogPost.question6 && (
                          <h2 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                            {" "}
                            {blogPost.question6}
                          </h2>
                        )}

                        <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                          {/* {blogPost.answer6} */}
                          <pre
                            dangerouslySetInnerHTML={{
                              __html: blogPost.answer6,
                            }}
                          ></pre>
                        </p>

                        <h2 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                          {" "}
                          {blogPost.question7}
                        </h2>

                        <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                          <pre
                            dangerouslySetInnerHTML={{
                              __html: blogPost.answer7,
                            }}
                          ></pre>
                        </p>

                        <h2 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                          {" "}
                          {blogPost.question8}
                        </h2>

                        <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                          <pre
                            dangerouslySetInnerHTML={{
                              __html: blogPost.answer8,
                            }}
                          ></pre>
                        </p>

                        <h2 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                          {" "}
                          {blogPost.question9}
                        </h2>

                        <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                          {/* {blogPost.answer9} */}
                          <pre
                            dangerouslySetInnerHTML={{
                              __html: blogPost.answer9,
                            }}
                          ></pre>
                        </p>

                        <div className="border30" />

                        <div
                          className="postsocial-area"
                          style={{ marginBottom: "35px" }}
                        >
                          <div
                            style={{ display: "flex", flexDirection: "row" }}
                          >
                            <div>
                              {" "}
                              <p className="font-ks fon-16 lineh-16 weight-600 color-29">
                                Tags:
                              </p>
                            </div>

                            <div>
                              <div className="font-ks font-16 lineh-16 weight-500 color-29 flex-direction-column">
                                <div className="posttagfirst">
                                  {blogPost.tag1}&nbsp;&nbsp;&nbsp;&nbsp;{" "}
                                </div>
                                <div className="postTagHide">
                                  {" "}
                                  {blogPost.tag2}&nbsp;&nbsp;&nbsp;&nbsp;{" "}
                                </div>
                                <div className="postTagHide">
                                  {" "}
                                  {blogPost.tag3}&nbsp;&nbsp;&nbsp;&nbsp;{" "}
                                </div>
                                <div className="postTagHide">
                                  {" "}
                                  {blogPost.tag4}&nbsp;&nbsp;&nbsp;&nbsp;{" "}
                                </div>
                                <div
                                  style={{
                                    marginBottom: "10px",
                                    marginLeft: "10px",
                                  }}
                                >
                                  {" "}
                                  {blogPost.tag5}&nbsp;&nbsp; &nbsp;&nbsp;
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <BlogDetailsComments blogCommentsIDName="elevatinghealthcare" />
                        <ContactFormDesignBlogs blogidentify="elevatinghealthcare" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <noscript>
              <iframe
                src="https://www.googletagmanager.com/ns.html?id=GTM-592TFMH6"
                title="Google Tag Manager"
                height={0}
                width={0}
                style={{ display: "none", visibility: "hidden" }}
              ></iframe>
            </noscript>
          </>
        </Layout>
      </>
    </>
  );
}
