"use client";
import data from "../beyond-boundaries-the-uncharted-potential-of-ai-in-health-plans/beyond-boundaries.json";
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
          <title>
            Beyond Boundaries: The Uncharted Potential of AI in Health Plans
          </title>
          <meta
            name="description"
            content="Explore AI's influence on health plans: predictive analytics, engaging members, fraud prevention, personalized care. Transform your strategy today!"
          />
          <link
            rel="canonical"
            href="https://encipherhealth.com/blog/how-encipher-ai-ensures-healthcare-law-compliance"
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
          breadcrumbTitle="Beyond Boundaries: The Uncharted Potential of AI in Health Plans"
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
                          {/* {blogPost.paragraph} */}
                          <pre
                            dangerouslySetInnerHTML={{
                              __html: blogPost.paragraph,
                            }}
                          ></pre>
                        </p>

                        {blogPost.blog9head && (
                          <h2 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                            {" "}
                            {blogPost.blog9head}
                          </h2>
                        )}
                        {blogPost.blog12subhead && (
                          <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                            {/* {blogPost.paragraph} */}
                            <pre
                              dangerouslySetInnerHTML={{
                                __html: blogPost.blog12subhead,
                              }}
                            ></pre>
                          </p>
                        )}

                        {blogPost.blog12head2 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b10 h3fontsize">
                            {" "}
                            {blogPost.blog12head2}
                          </h3>
                        )}

                        {blogPost.blo912para && (
                          <p className="font-ks  weight-500 lineh-26 color-30  margin-b20">
                            <pre
                              dangerouslySetInnerHTML={{
                                __html: blogPost.blo912para,
                              }}
                            ></pre>
                          </p>
                        )}

                        {blogPost.question1 && (
                          <h2 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                            {" "}
                            {blogPost.question1}
                          </h2>
                        )}
                        {blogPost.question11010 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question11010}
                          </h3>
                        )}

                        {blogPost.answer1 && (
                          <p className="font-ks  weight-500 lineh-26 color-30  margin-b20">
                            <pre
                              dangerouslySetInnerHTML={{
                                __html: blogPost.answer1,
                              }}
                            ></pre>
                          </p>
                        )}

                        {blogPost.question2 && (
                          <h2 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                            {" "}
                            {blogPost.question2}
                          </h2>
                        )}
                        {blogPost.question21010 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question21010}
                          </h3>
                        )}
                        {blogPost.question2888 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question2888}
                          </h3>
                        )}
                        {blogPost.question2666 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question2666}
                          </h3>
                        )}
                        {blogPost.question2555 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question2555}
                          </h3>
                        )}
                        {blogPost.question2222 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question2222}
                          </h3>
                        )}
                        {blogPost.id ===
                          "navigating-the-transition-from-v24-to-v28-risk-adjustment-model" && (
                          <img
                            loading="lazy"
                            //
                            src={`/assets/images/sectionimg/${blogPost.img2}`}
                            alt=""
                            className="w-100 innerimg"
                          />
                        )}
                        {blogPost.answer2 && (
                          <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                            <pre
                              dangerouslySetInnerHTML={{
                                __html: blogPost.answer2,
                              }}
                            ></pre>
                          </p>
                        )}

                        {blogPost.question3 && (
                          <h2 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                            {" "}
                            {blogPost.question3}
                          </h2>
                        )}
                        {blogPost.question3666 && (
                          <h4 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                            {" "}
                            {blogPost.question3666}
                          </h4>
                        )}
                        {blogPost.question31010 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question31010}
                          </h3>
                        )}
                        {blogPost.question3555 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question3555}
                          </h3>
                        )}
                        {blogPost.question3888 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question3888}
                          </h3>
                        )}

                        {blogPost.question3333 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question3333}
                          </h3>
                        )}
                        {blogPost.answer3 && (
                          <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                            <pre
                              dangerouslySetInnerHTML={{
                                __html: blogPost.answer3,
                              }}
                            ></pre>
                          </p>
                        )}
                        {blogPost.blog12common && (
                          <h2 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                            {" "}
                            {blogPost.blog12common}
                          </h2>
                        )}
                        {blogPost.question4 && (
                          <h2 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                            {" "}
                            {blogPost.question4}
                          </h2>
                        )}
                        {blogPost.question4666 && (
                          <h4 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                            {" "}
                            {blogPost.question4666}
                          </h4>
                        )}
                        {blogPost.question44444 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question44444}
                          </h3>
                        )}
                        {blogPost.question4555 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question4555}
                          </h3>
                        )}
                        {blogPost.question41010 && (
                          <h4 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                            {" "}
                            {blogPost.question41010}
                          </h4>
                        )}
                        {blogPost.question4888 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question4888}
                          </h3>
                        )}
                        {blogPost.question4333 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question4333}
                          </h3>
                        )}
                        {blogPost.answer4 && (
                          <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                            <pre
                              dangerouslySetInnerHTML={{
                                __html: blogPost.answer4,
                              }}
                            ></pre>
                          </p>
                        )}
                        {blogPost.blog12common2 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.blog12common2}
                          </h3>
                        )}
                        {blogPost.subhead2 && (
                          <h2 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                            {" "}
                            {blogPost.subhead2}
                          </h2>
                        )}
                        {blogPost.question5 && (
                          <h2 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                            {" "}
                            {blogPost.question5}
                          </h2>
                        )}
                        {blogPost.question5666 && (
                          <h4 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                            {" "}
                            {blogPost.question5666}
                          </h4>
                        )}
                        {blogPost.question5888 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question5888}
                          </h3>
                        )}
                        {blogPost.question555555 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question555555}
                          </h3>
                        )}
                        {blogPost.question51010 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question51010}
                          </h3>
                        )}

                        {blogPost.question5555 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question5555}
                          </h3>
                        )}
                        {blogPost.question5333 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question5333}
                          </h3>
                        )}
                        {blogPost.answer5 && (
                          <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                            {/* {blogPost.answer5} */}
                            <pre
                              dangerouslySetInnerHTML={{
                                __html: blogPost.answer5,
                              }}
                            ></pre>
                          </p>
                        )}
                        {blogPost.blog12common3 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.blog12common3}
                          </h3>
                        )}
                        {blogPost.question6 && (
                          <h2 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                            {" "}
                            {blogPost.question6}
                          </h2>
                        )}
                        {blogPost.question6666 && (
                          <h4 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                            {" "}
                            {blogPost.question6666}
                          </h4>
                        )}
                        {blogPost.question6555 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question6555}
                          </h3>
                        )}
                        {blogPost.question61010 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question61010}
                          </h3>
                        )}
                        {blogPost.question6888 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question6888}
                          </h3>
                        )}
                        {blogPost.question6444 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question6444}
                          </h3>
                        )}
                        {blogPost.question666 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question666}
                          </h3>
                        )}
                        {blogPost.question6333 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question6333}
                          </h3>
                        )}
                        {blogPost.answer6 && (
                          <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                            {/* {blogPost.answer6} */}
                            <pre
                              dangerouslySetInnerHTML={{
                                __html: blogPost.answer6,
                              }}
                            ></pre>
                          </p>
                        )}
                        {blogPost.question7 && (
                          <h2 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                            {" "}
                            {blogPost.question7}
                          </h2>
                        )}
                        {blogPost.question77777 && (
                          <h2 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                            {" "}
                            {blogPost.question77777}
                          </h2>
                        )}
                        {blogPost.question7666 && (
                          <h4 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                            {" "}
                            {blogPost.question7666}
                          </h4>
                        )}
                        {blogPost.question7555 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question7555}
                          </h3>
                        )}
                        {blogPost.question71010 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question71010}
                          </h3>
                        )}
                        {blogPost.question7888 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question7888}
                          </h3>
                        )}

                        {blogPost.question777 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question777}
                          </h3>
                        )}
                        {blogPost.question7333 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question7333}
                          </h3>
                        )}
                        {blogPost.blog12common4 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.blog12common4}
                          </h3>
                        )}
                        {blogPost.answer7 && (
                          <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                            <pre
                              dangerouslySetInnerHTML={{
                                __html: blogPost.answer7,
                              }}
                            ></pre>
                          </p>
                        )}
                        {blogPost.subanswer && (
                          <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                            <pre
                              dangerouslySetInnerHTML={{
                                __html: blogPost.subanswer,
                              }}
                            ></pre>
                          </p>
                        )}
                        {blogPost.blog12common5 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.blog12common5}
                          </h3>
                        )}
                        {blogPost.subhead3 && (
                          <h2 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                            {" "}
                            {blogPost.subhead3}
                          </h2>
                        )}

                        {blogPost.question8 && (
                          <h2 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                            {" "}
                            {blogPost.question8}
                          </h2>
                        )}
                        {blogPost.question8666 && (
                          <h4 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                            {" "}
                            {blogPost.question8666}
                          </h4>
                        )}
                        {blogPost.question8555 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question8555}
                          </h3>
                        )}
                        {blogPost.question81010 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question81010}
                          </h3>
                        )}
                        {blogPost.question8888 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question8888}
                          </h3>
                        )}
                        {blogPost.question8333 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question8333}
                          </h3>
                        )}
                        {blogPost.answer8 && (
                          <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                            <pre
                              dangerouslySetInnerHTML={{
                                __html: blogPost.answer8,
                              }}
                            ></pre>
                          </p>
                        )}
                        {blogPost.question9 && (
                          <h2 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                            {" "}
                            {blogPost.question9}
                          </h2>
                        )}
                        {blogPost.question9666 && (
                          <h4 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                            {" "}
                            {blogPost.question9666}
                          </h4>
                        )}
                        {blogPost.question9555 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question9555}
                          </h3>
                        )}
                        {blogPost.question9888 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question9888}
                          </h3>
                        )}
                        {blogPost.question91010 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question91010}
                          </h3>
                        )}
                        <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                          {" "}
                          {blogPost.question9333}
                        </h3>
                        <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                          {" "}
                          {blogPost.blog12common6}
                        </h3>
                        <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                          {/* {blogPost.answer9} */}
                          <pre
                            dangerouslySetInnerHTML={{
                              __html: blogPost.answer9,
                            }}
                          ></pre>
                        </p>
                        <h2 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                          {" "}
                          {blogPost.question10}
                        </h2>
                        {blogPost.question10666 && (
                          <h4 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                            {" "}
                            {blogPost.question10666}
                          </h4>
                        )}
                        {blogPost.question10555 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question10555}
                          </h3>
                        )}
                        {blogPost.question101010 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question101010}
                          </h3>
                        )}
                        {blogPost.question10333 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question10333}
                          </h3>
                        )}
                        {blogPost.answer10 && (
                          <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                            {/* {blogPost.answer10} */}
                            <pre
                              dangerouslySetInnerHTML={{
                                __html: blogPost.answer10,
                              }}
                            ></pre>
                          </p>
                        )}
                        {blogPost.question11 && (
                          <h2 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                            {" "}
                            {blogPost.question11}
                          </h2>
                        )}
                        {blogPost.question11666 && (
                          <h4 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                            {" "}
                            {blogPost.question11666}
                          </h4>
                        )}
                        {blogPost.question111010 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question111010}
                          </h3>
                        )}
                        {blogPost.question11555 && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.question11555}
                          </h3>
                        )}
                        {blogPost.answer11 && (
                          <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                            {/* {blogPost.answer11} */}
                            <pre
                              dangerouslySetInnerHTML={{
                                __html: blogPost.answer11,
                              }}
                            ></pre>
                          </p>
                        )}
                        {blogPost.question12 && (
                          <h2 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                            {" "}
                            {blogPost.question12}
                          </h2>
                        )}
                        {blogPost.question12666 && (
                          <h4 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                            {" "}
                            {blogPost.question12666}
                          </h4>
                        )}
                        {blogPost.answer12 && (
                          <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                            {/* {blogPost.answer12} */}
                            <pre
                              dangerouslySetInnerHTML={{
                                __html: blogPost.answer12,
                              }}
                            ></pre>
                          </p>
                        )}
                        {blogPost.subhead4 && (
                          <h2 className="font-lora font-35 lineh-50 weight-600 color-29 margin-b20">
                            {" "}
                            {blogPost.subhead4}
                          </h2>
                        )}
                        {blogPost.id ===
                          "strengthening-healthcare-security-the-vital-importance-of-penetration-testing-in-hcc-coding-and-risk-adjustment" && (
                          <ul style={{ paddingLeft: "21px" }}>
                            <li className="circle-list font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                              {blogPost.bullentPoints1}
                            </li>
                            <li className="circle-list font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                              {blogPost.bullentPoints2}
                            </li>
                            <li className="circle-list font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                              {blogPost.bullentPoints3}
                            </li>
                            <li className="circle-list font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                              {blogPost.bullentPoints4}
                            </li>
                            <li className="circle-list font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                              {blogPost.bullentPoints5}
                            </li>
                          </ul>
                        )}
                        {blogPost.id ===
                          "how-to-avoid-pain-points-in-radiology-coding" && (
                          <ul style={{ paddingLeft: "21px" }}>
                            <li className="circle-list font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                              {blogPost.bullentPoints1}
                            </li>
                            <li className="circle-list font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                              {blogPost.bullentPoints2}
                            </li>
                            <li className="circle-list font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                              {blogPost.bullentPoints3}
                            </li>
                          </ul>
                        )}
                        {blogPost.blog12two && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.blog12two}
                          </h3>
                        )}
                        {blogPost.answertwo && (
                          <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                            {/* {blogPost.answer12} */}
                            <pre
                              dangerouslySetInnerHTML={{
                                __html: blogPost.answertwo,
                              }}
                            ></pre>
                          </p>
                        )}
                        {blogPost.id ===
                          "how-to-avoid-pain-points-in-radiology-coding" && (
                          <ul style={{ paddingLeft: "21px" }}>
                            <li className="circle-list font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                              {blogPost.bullentPointstwo1}
                            </li>
                            <li className="circle-list font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                              {blogPost.bullentPointstwo2}
                            </li>
                            <li className="circle-list font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                              {blogPost.bullentPointstwo3}
                            </li>
                          </ul>
                        )}

                        {blogPost.blog12three && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.blog12three}
                          </h3>
                        )}
                        {blogPost.answerthree && (
                          <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                            {/* {blogPost.answer12} */}
                            <pre
                              dangerouslySetInnerHTML={{
                                __html: blogPost.answerthree,
                              }}
                            ></pre>
                          </p>
                        )}
                        {blogPost.id ===
                          "how-to-avoid-pain-points-in-radiology-coding" && (
                          <ul style={{ paddingLeft: "21px" }}>
                            <li className="circle-list font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                              {blogPost.bullentPointsthree1}
                            </li>
                            <li className="circle-list font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                              {blogPost.bullentPointsthree2}
                            </li>
                          </ul>
                        )}

                        {blogPost.blog12four && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.blog12four}
                          </h3>
                        )}
                        {blogPost.answerfour && (
                          <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                            {/* {blogPost.answer12} */}
                            <pre
                              dangerouslySetInnerHTML={{
                                __html: blogPost.answerfour,
                              }}
                            ></pre>
                          </p>
                        )}
                        {blogPost.id ===
                          "how-to-avoid-pain-points-in-radiology-coding" && (
                          <ul style={{ paddingLeft: "21px" }}>
                            <li className="circle-list font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                              {blogPost.bullentPointsFour1}
                            </li>
                            <li className="circle-list font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                              {blogPost.bullentPointsFour2}
                            </li>
                          </ul>
                        )}

                        {blogPost.blog12five && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.blog12five}
                          </h3>
                        )}
                        {blogPost.answerfive && (
                          <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                            {/* {blogPost.answer12} */}
                            <pre
                              dangerouslySetInnerHTML={{
                                __html: blogPost.answerfive,
                              }}
                            ></pre>
                          </p>
                        )}
                        {blogPost.id ===
                          "how-to-avoid-pain-points-in-radiology-coding" && (
                          <ul style={{ paddingLeft: "21px" }}>
                            <li className="circle-list font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                              {blogPost.bullentPointsfive1}
                            </li>
                            <li className="circle-list font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                              {blogPost.bullentPointsfive2}
                            </li>
                            <li className="circle-list font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                              {blogPost.bullentPointsfive3}
                            </li>
                          </ul>
                        )}

                        {blogPost.blog12six && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.blog12six}
                          </h3>
                        )}
                        {blogPost.answersix && (
                          <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                            {/* {blogPost.answer12} */}
                            <pre
                              dangerouslySetInnerHTML={{
                                __html: blogPost.answersix,
                              }}
                            ></pre>
                          </p>
                        )}
                        {blogPost.id ===
                          "how-to-avoid-pain-points-in-radiology-coding" && (
                          <ul style={{ paddingLeft: "21px" }}>
                            <li className="circle-list font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                              {blogPost.bullentPointsSix1}
                            </li>
                            <li className="circle-list font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                              {blogPost.bullentPointsSix2}
                            </li>
                            <li className="circle-list font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                              {blogPost.bullentPointsSix3}
                            </li>
                          </ul>
                        )}

                        {blogPost.blog12seven && (
                          <h3 className="font-lora  lineh-50 weight-600 color-29 margin-b20 h3fontsize">
                            {" "}
                            {blogPost.blog12seven}
                          </h3>
                        )}
                        {blogPost.answerseven && (
                          <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                            {/* {blogPost.answer12} */}
                            <pre
                              dangerouslySetInnerHTML={{
                                __html: blogPost.answerseven,
                              }}
                            ></pre>
                          </p>
                        )}
                        {blogPost.id ===
                          "how-to-avoid-pain-points-in-radiology-coding" && (
                          <ul style={{ paddingLeft: "21px" }}>
                            <li className="circle-list font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                              {blogPost.bullentPointsSeven1}
                            </li>
                            <li className="circle-list font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                              {blogPost.bullentPointsSeven2}
                            </li>
                            <li className="circle-list font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                              {blogPost.bullentPointsSeven3}
                            </li>
                          </ul>
                        )}

                        {blogPost.conclusionHead && (
                          <h2 className="font-lora  lineh-50 weight-600 color-29 margin-b20">
                            {" "}
                            {blogPost.conclusionHead}
                          </h2>
                        )}
                        {blogPost.conclusion && (
                          <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                            {blogPost.conclusion}
                          </p>
                        )}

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
                        <BlogDetailsComments blogCommentsIDName="beyondboundaries" />
                        <ContactFormDesignBlogs blogidentify="beyondboundaries" />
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
