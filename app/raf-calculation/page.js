"use client";
import { useEffect, useState } from "react";
import { sendMessagePost } from "../ApiService/apiservice";
import Toaster from "../../components/toaster/page";
import Head from "next/head";
import Script from "next/script";
import dynamic from "next/dynamic";
import Link from "next/link";
import RafTableOne from "../raftable/page";
import RafTable2 from "../raftable2/page";
import { Form, Input, DatePicker, Select, Button } from "antd";
import moment from "moment";

const { Option } = Select;

const Layout = dynamic(() => import("@/components/layout/Layout"), {
  ssr: false,
});
export default function Home() {
  const [activeDiv, setActiveDiv] = useState(1);

  const handleButtonClick = (divNumber) => {
    setActiveDiv(divNumber);
  };
  const [form] = Form.useForm();

  const onFinish = (values) => {
    console.log("Success:", values);
  };

  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };

  const calculateAge = (dob) => {
    const today = moment();
    const birthDate = moment(dob);
    const age = today.diff(birthDate, "years");
    return age;
  };

  const handleDobChange = (date, datestring) => {
    if (date) {
      const age = calculateAge(datestring);
      form.setFieldsValue({ age });
    } else {
      form.setFieldsValue({ age: "" });
    }
  };
  return (
    <>
      <Head>
        <title>Contact Us | Encipher Health</title>
        <link rel="canonical" href="https://encipherhealth.com/contact"></link>
        <meta
          property="og:title"
          content="Contact Us | Encipher Health
"
        ></meta>
        <meta
          property="og:description"
          content="Eager to discover more about our company, healthcare technology, or risk adjustment coding & auditing solutions? Reach out to us now."
        />
        <meta
          property="og:url"
          content="https://encipherhealth.com/contact"
        ></meta>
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

      <Layout headerStyle={2} footerStyle={2} breadcrumbTitle="RAF Calculation">
        <div>
          <div className="client10-section-area  margin-b30 ">
            <div className="container">
              <div className="blog-11-section-area  margin-b30">
                <div className="column align-items-center">
                  <div
                    className="col-lg-12"
                    data-aos="fade-center"
                    data-aos-duration={800}
                  >
                    <div
                      className="theme-btn4 margin-t32 d-inline-block margn-left"
                      data-aos="fade-up"
                      data-aos-duration={1200}
                      style={{ width: "100%", textAlign: "center" }}
                    >
                      <div
                        className="theme-btn5 font-outfit font-14  weight-700 "
                        style={{
                          marginRight: "10px",
                          cursor: "pointer",
                          background:
                            activeDiv === 1
                              ? "linear-gradient(90deg,rgba(28, 8, 139, 254) 0%,rgba(0, 94, 224, 238) 100%)"
                              : "white",
                          color: activeDiv === 1 ? "white" : "black",
                        }}
                        onClick={() => handleButtonClick(1)}
                      >
                        Member Profile{" "}
                      </div>
                      <div
                        className="theme-btn5 font-outfit font-14  weight-700 "
                        onClick={() => handleButtonClick(2)}
                        style={{
                          cursor: "pointer",
                          background:
                            activeDiv === 2
                              ? "linear-gradient(90deg,rgba(28, 8, 139, 254) 0%,rgba(0, 94, 224, 238) 100%)"
                              : "white",
                          color: activeDiv === 2 ? "white" : "black",
                        }}
                      >
                        Compare Codes{" "}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {activeDiv === 1 && (
            <div
              className="contcatinner2-scetio-area "
              style={{ padding: "0px 0px 90px" }}
            >
              <Form
                form={form}
                name="basic"
                layout="vertical"
                onFinish={onFinish}
                onFinishFailed={onFinishFailed}
              >
                <div className="container">
                  <div className="row ">
                    <div className="col-lg-12">
                      <div className="contact2-all-contact contact2inner">
                        <div className="row align-items-center">
                          <div className="col-lg-4">
                            <div className="discriptionparrent">
                              <div className="contact-from-area">
                                <div className="row">
                                  <div className="col-lg-12">
                                    <div
                                      className="first-input-second"
                                      style={{ display: "flex" }}
                                    >
                                      <div>
                                        <Form.Item
                                          label="Conditions"
                                          name="conditions"
                                          rules={[
                                            {
                                              required: true,
                                              message:
                                                "Please input the Conditions!",
                                            },
                                          ]}
                                          required={false}
                                        >
                                          <Input placeholder="Conditions" />
                                        </Form.Item>
                                      </div>
                                      <div>
                                        <div className="contact5-btn5 margin-t40 text-left">
                                          <button
                                            className="font-ks font-16 lineh-16 weight-700 color margin-t10 contcat5"
                                            type="submit"
                                            style={{
                                              background:
                                                "inear-gradient(90deg, rgba(28,8,139,254) 0%, rgba(0,94,224,238) 100%)",
                                            }}
                                          >
                                            Add
                                          </button>
                                        </div>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="col-lg-12">
                                    <div className="textarea">
                                      <Input.TextArea
                                        cols={30}
                                        rows={10}
                                        id="message"
                                        name="message"
                                        placeholder="Message"
                                      />
                                      <span
                                        style={{ color: "red" }}
                                        className="error"
                                      ></span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="col-lg-8">
                            <div className="inputparent">
                              <div className="inputchild">
                                <div className="col-lg-12 inputputchildfirst">
                                  <div className="col-lg-4 spaceouterinput ">
                                    <Form.Item
                                      label="Date of Birth"
                                      name="dob"
                                      rules={[
                                        {
                                          required: true,
                                          message:
                                            "Please select your date of birth!",
                                        },
                                      ]}
                                      required={false}
                                    >
                                      <DatePicker
                                        format="MM-DD-YYYY"
                                        style={{ width: "100%" }}
                                        onChange={(date, datestring) =>
                                          handleDobChange(date, datestring)
                                        }
                                      />
                                    </Form.Item>
                                  </div>
                                  <div className="col-lg-4 spaceouterinput">
                                    <Form.Item
                                      label="Age"
                                      name="age"
                                      rules={[
                                        {
                                          required: true,
                                          message: "Please input your age!",
                                        },
                                      ]}
                                      required={false}
                                    >
                                      <Input placeholder="Age" />
                                    </Form.Item>
                                  </div>
                                  <div className="col-lg-4 spaceouterinput">
                                    <Form.Item
                                      label="Gender"
                                      name="gender"
                                      rules={[
                                        {
                                          required: true,
                                          message: "Please select your gender!",
                                        },
                                      ]}
                                      required={false}
                                    >
                                      <Select placeholder="Select your gender">
                                        <Option value="female">Female</Option>
                                        <Option value="male">Male</Option>
                                        <Option value="non-binary">
                                          Non-Binary
                                        </Option>
                                        <Option value="other">Other</Option>
                                        <Option value="prefer_not_to_answer">
                                          Prefer not to answer
                                        </Option>
                                      </Select>
                                    </Form.Item>
                                  </div>
                                </div>
                                <div className="col-lg-12 inputputchildsecond">
                                  <div className="col-lg-4 spaceouterinput ">
                                    <Form.Item
                                      label="DOS Year/Model"
                                      name="dosYearModel"
                                      rules={[
                                        {
                                          required: true,
                                          message:
                                            "Please select your DOS year/model!",
                                        },
                                      ]}
                                      required={false}
                                    >
                                      <Select placeholder="Select DOS Year/Model">
                                        <Option value="silver">Silver</Option>
                                        <Option value="female">Female</Option>
                                        <Option value="male">Male</Option>
                                        <Option value="non-binary">
                                          Non-Binary
                                        </Option>
                                        <Option value="other">Other</Option>
                                        <Option value="prefer_not_to_answer">
                                          Prefer not to answer
                                        </Option>
                                      </Select>
                                    </Form.Item>
                                  </div>
                                  <div className="col-lg-4 spaceouterinput">
                                    <Form.Item
                                      label="Original reason for entitlement"
                                      name="entitlementReason"
                                      rules={[
                                        {
                                          required: true,
                                          message:
                                            "Please select the original reason for entitlement!",
                                        },
                                      ]}
                                      required={false}
                                    >
                                      <Select placeholder="Select reason">
                                        <Option value="silver">Silver</Option>
                                        <Option value="female">Female</Option>
                                        <Option value="male">Male</Option>
                                        <Option value="non-binary">
                                          Non-Binary
                                        </Option>
                                        <Option value="other">Other</Option>
                                        <Option value="prefer_not_to_answer">
                                          Prefer not to answer
                                        </Option>
                                      </Select>
                                    </Form.Item>
                                  </div>
                                  <div className="col-lg-4 spaceouterinput">
                                    <Form.Item
                                      label="Calculation Year"
                                      name="calculationYear"
                                      rules={[
                                        {
                                          required: true,
                                          message:
                                            "Please input the calculation year!",
                                        },
                                      ]}
                                      required={false}
                                    >
                                      <Input placeholder="Calculation Year" />
                                    </Form.Item>
                                  </div>
                                </div>
                                <div className="col-lg-12 inputputchildthird">
                                  <div className="col-lg-4 spaceouterinput">
                                    <Form.Item
                                      label="Risk Model"
                                      name="riskModel"
                                      rules={[
                                        {
                                          required: true,
                                          message:
                                            "Please select your risk model!",
                                        },
                                      ]}
                                      required={false}
                                    >
                                      <Select placeholder="Select Risk Model">
                                        <Option value="silver">Silver</Option>
                                        <Option value="female">Female</Option>
                                        <Option value="male">Male</Option>
                                        <Option value="non-binary">
                                          Non-Binary
                                        </Option>
                                        <Option value="other">Other</Option>
                                        <Option value="prefer_not_to_answer">
                                          Prefer not to answer
                                        </Option>
                                      </Select>
                                    </Form.Item>
                                  </div>
                                  <div className="col-lg-4 spaceouterinput">
                                    <Form.Item
                                      label="Base Rate"
                                      name="baseRate"
                                      rules={[
                                        {
                                          required: true,
                                          message:
                                            "Please input the base rate!",
                                        },
                                      ]}
                                      required={false}
                                    >
                                      <Input placeholder="Base Rate" />
                                    </Form.Item>
                                  </div>
                                  <div className="col-lg-4 spaceouterinput">
                                    <Form.Item
                                      label="Enrollment Duration"
                                      name="enrollmentDuration"
                                      rules={[
                                        {
                                          required: true,
                                          message:
                                            "Please select the enrollment duration!",
                                        },
                                      ]}
                                      required={false}
                                    >
                                      <Select placeholder="Select Enrollment Duration">
                                        <Option value="silver">Silver</Option>
                                        <Option value="female">Female</Option>
                                        <Option value="male">Male</Option>
                                        <Option value="non-binary">
                                          Non-Binary
                                        </Option>
                                        <Option value="other">Other</Option>
                                        <Option value="prefer_not_to_answer">
                                          Prefer not to answer
                                        </Option>
                                      </Select>
                                    </Form.Item>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div
                          style={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            marginTop: "20px",
                            marginBottom: "20px",
                          }}
                        >
                          <Form.Item>
                            <div style={{ display: "flex" }}>
                              <div className="contact5-btn5  ">
                                <Button
                                  htmlType="submit"
                                  className="font-ks font-16 lineh-16 weight-700 color  contcat5 "
                                  style={{
                                    marginRight: "10px",
                                    marginBottom: "20px",
                                    textAlign: "center",
                                  }}
                                >
                                  Submit
                                </Button>
                              </div>
                              <div>
                                <Button
                                  className="font-ks font-16 lineh-16 weight-700 color  contcat5 "
                                  htmlType="button"
                                  onClick={() => form.resetFields()}
                                >
                                  Clear
                                </Button>
                              </div>
                            </div>
                          </Form.Item>
                        </div>
                        {/* <div
                          className="client10-section-area "
                          style={{ marginBottom: "40px" }}
                        >
                          <div className="container">
                            <div className="blog-11-section-area  ">
                              <div className="column align-items-center">
                                <div
                                  className="col-lg-12"
                                  data-aos="fade-center"
                                  data-aos-duration={800}
                                >
                                  <div
                                    className="theme-btn4 margin-t32 d-inline-block margn-left"
                                    data-aos="fade-up"
                                    data-aos-duration={1200}
                                    style={{
                                      width: "100%",
                                      textAlign: "center",
                                    }}
                                  >
                                    <Link
                                      href="/cogentai"
                                      className="theme-btn5 font-outfit font-14  weight-700 "
                                      style={{ marginRight: "10px" }}
                                    >
                                      Submit{" "}
                                    </Link>
                                    <Link
                                      href="sedateai"
                                      className="theme-btn5 font-outfit font-14  weight-700 "
                                    >
                                      Clear{" "}
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div> */}
                        <div
                          className="blogleft-section-area "
                          style={{ marginTop: "30px" }}
                        >
                          <div className="container">
                            <div className="row">
                              <div className="col-lg-1" />
                              <div className="col-lg-10">
                                <div className="blogleftinner3-area p-0">
                                  <div className="about7-section-area  margin-b30">
                                    <div className="container">
                                      <div className="row align-items-start">
                                        <div className="col-lg-6">
                                          <RafTableOne />
                                        </div>
                                        <div className="col-lg-6">
                                          <RafTable2 />
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Form>
            </div>
          )}

          {activeDiv === 2 && (
            <div
              className="contcatinner2-scetio-area "
              style={{ padding: "0px 0px 90px" }}
            >
              <Form
                form={form}
                name="basic"
                layout="vertical"
                onFinish={onFinish}
                onFinishFailed={onFinishFailed}
              >
                <div className="container">
                  <div className="row ">
                    <div className="col-lg-12">
                      <div className="contact2-all-contact contact2inner">
                        <div className="row align-items-center">
                          <div className="col-lg-7">
                            <div className="discriptionparrent">
                              <div className="comparecode">
                                <div
                                  className="contact-from-area"
                                  style={{ margin: "10px" }}
                                >
                                  <div className="row">
                                    <div className="col-lg-12">
                                      <div
                                        className="first-input-second"
                                        style={{ display: "flex" }}
                                      >
                                        <div>
                                          <Form.Item
                                            label="Base Conditions"
                                            name="baseconditions"
                                            rules={[
                                              {
                                                required: true,
                                                message:
                                                  "Please input the Base Conditions!",
                                              },
                                            ]}
                                            required={false}
                                          >
                                            <Input placeholder="Base Conditions" />
                                          </Form.Item>
                                        </div>
                                        <div>
                                          <div className="contact5-btn5 margin-t40 text-left">
                                            <button
                                              className="font-ks font-16 lineh-16 weight-700 color margin-t10 contcat5"
                                              type="submit"
                                              style={{
                                                background:
                                                  "inear-gradient(90deg, rgba(28,8,139,254) 0%, rgba(0,94,224,238) 100%)",
                                              }}
                                            >
                                              Add
                                            </button>
                                          </div>
                                        </div>
                                      </div>
                                    </div>

                                    <div className="col-lg-12">
                                      <div className="textarea">
                                        <Input.TextArea
                                          cols={30}
                                          rows={10}
                                          id="message"
                                          name="message"
                                          placeholder="Message"
                                        />
                                        <span
                                          style={{ color: "red" }}
                                          className="error"
                                        ></span>
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                <div
                                  className="contact-from-area"
                                  style={{ margin: "10px" }}
                                >
                                  <div className="row">
                                    <div className="col-lg-12">
                                      <div
                                        className="first-input-second"
                                        style={{ display: "flex" }}
                                      >
                                        <div>
                                          <Form.Item
                                            label="New Conditions"
                                            name="newconditions"
                                            rules={[
                                              {
                                                required: true,
                                                message:
                                                  "Please input the New Conditions!",
                                              },
                                            ]}
                                            required={false}
                                          >
                                            <Input placeholder="New Conditions" />
                                          </Form.Item>
                                        </div>
                                        <div>
                                          <div className="contact5-btn5 margin-t40 text-left">
                                            <button
                                              className="font-ks font-16 lineh-16 weight-700 color margin-t10 contcat5"
                                              type="submit"
                                              style={{
                                                background:
                                                  "inear-gradient(90deg, rgba(28,8,139,254) 0%, rgba(0,94,224,238) 100%)",
                                              }}
                                            >
                                              Add
                                            </button>
                                          </div>
                                        </div>
                                      </div>
                                    </div>

                                    <div className="col-lg-12">
                                      <div className="textarea">
                                        <Input.TextArea
                                          cols={30}
                                          rows={10}
                                          id="message"
                                          name="message"
                                          placeholder="Message"
                                        />
                                        <span
                                          style={{ color: "red" }}
                                          className="error"
                                        ></span>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="col-lg-5">
                            <div className="inputparenttwo">
                              <div className="inputchild">
                                <div className="col-lg-12  inputputchildfirst ">
                                  <div className="col-lg-6 spaceouterinput">
                                    {" "}
                                    <div className="first-input-second ">
                                      <Form.Item
                                        label="Date of Birth"
                                        name="dob"
                                        rules={[
                                          {
                                            required: true,
                                            message:
                                              "Please select your date of birth!",
                                          },
                                        ]}
                                        required={false}
                                      >
                                        <DatePicker
                                          style={{
                                            width: "100%",
                                            marginTop: "8px",
                                          }}
                                        />
                                      </Form.Item>
                                    </div>
                                  </div>
                                  <div className="col-lg-6 spaceouterinput">
                                    <div className="first-input-second">
                                      <Form.Item
                                        label="Age"
                                        name="age"
                                        rules={[
                                          {
                                            required: true,
                                            message: "Please input your age!",
                                          },
                                        ]}
                                        required={false}
                                      >
                                        <Input placeholder="Age" />
                                      </Form.Item>
                                    </div>
                                  </div>
                                </div>
                                <div className="col-lg-12 inputputchildsecond">
                                  <div className="col-lg-6 spaceouterinput">
                                    {" "}
                                    <div className="first-input-second">
                                      <Form.Item
                                        label="Gender"
                                        name="gender"
                                        rules={[
                                          {
                                            required: true,
                                            message:
                                              "Please select your gender!",
                                          },
                                        ]}
                                        required={false}
                                      >
                                        <Select placeholder="Select your gender">
                                          <Option value="female">Female</Option>
                                          <Option value="male">Male</Option>
                                          <Option value="non-binary">
                                            Non-Binary
                                          </Option>
                                          <Option value="other">Other</Option>
                                          <Option value="prefer_not_to_answer">
                                            Prefer not to answer
                                          </Option>
                                        </Select>
                                      </Form.Item>
                                    </div>
                                  </div>
                                  <div className="col-lg-6 spaceouterinput">
                                    {" "}
                                    <div className="first-input-second">
                                      <Form.Item
                                        label="DOS Year/Model"
                                        name="dosYearModel"
                                        rules={[
                                          {
                                            required: true,
                                            message:
                                              "Please select your DOS year/model!",
                                          },
                                        ]}
                                        required={false}
                                      >
                                        <Select placeholder="Select DOS Year/Model">
                                          <Option value="silver">Silver</Option>
                                          <Option value="female">Female</Option>
                                          <Option value="male">Male</Option>
                                          <Option value="non-binary">
                                            Non-Binary
                                          </Option>
                                          <Option value="other">Other</Option>
                                          <Option value="prefer_not_to_answer">
                                            Prefer not to answer
                                          </Option>
                                        </Select>
                                      </Form.Item>
                                    </div>
                                  </div>
                                </div>
                                <div className="col-lg-12 inputputchildthird">
                                  <div className="col-lg-6 spaceouterinput">
                                    {" "}
                                    <div className="first-input-second">
                                      <Form.Item
                                        label="Risk Model"
                                        name="riskModel"
                                        rules={[
                                          {
                                            required: true,
                                            message:
                                              "Please select your risk model!",
                                          },
                                        ]}
                                        required={false}
                                      >
                                        <Select placeholder="Select Risk Model">
                                          <Option value="silver">Silver</Option>
                                          <Option value="female">Female</Option>
                                          <Option value="male">Male</Option>
                                          <Option value="non-binary">
                                            Non-Binary
                                          </Option>
                                          <Option value="other">Other</Option>
                                          <Option value="prefer_not_to_answer">
                                            Prefer not to answer
                                          </Option>
                                        </Select>
                                      </Form.Item>
                                    </div>
                                  </div>
                                  <div className="col-lg-6 spaceouterinput">
                                    {" "}
                                    <div className="first-input-second">
                                      <Form.Item
                                        label="Enrollment Duration"
                                        name="enrollmentDuration"
                                        rules={[
                                          {
                                            required: true,
                                            message:
                                              "Please select the enrollment duration!",
                                          },
                                        ]}
                                        required={false}
                                      >
                                        <Select placeholder="Select Enrollment Duration">
                                          <Option value="silver">Silver</Option>
                                          <Option value="female">Female</Option>
                                          <Option value="male">Male</Option>
                                          <Option value="non-binary">
                                            Non-Binary
                                          </Option>
                                          <Option value="other">Other</Option>
                                          <Option value="prefer_not_to_answer">
                                            Prefer not to answer
                                          </Option>
                                        </Select>
                                      </Form.Item>
                                    </div>
                                  </div>
                                </div>
                                <div className="col-lg-12 inputputchildfour">
                                  <div className="col-lg-6">
                                    {" "}
                                    <div className="first-input-second">
                                      <Form.Item
                                        label="Calculation Year"
                                        name="calculationYear"
                                        rules={[
                                          {
                                            required: true,
                                            message:
                                              "Please input the calculation year!",
                                          },
                                        ]}
                                        required={false}
                                      >
                                        <Input placeholder="Calculation Year" />
                                      </Form.Item>
                                    </div>
                                  </div>
                                  <div className="col-lg-6 ">
                                    {" "}
                                    <div className="first-input-second">
                                      <Form.Item
                                        label="Base Rate"
                                        name="baseRate"
                                        rules={[
                                          {
                                            required: true,
                                            message:
                                              "Please input the base rate!",
                                          },
                                        ]}
                                        required={false}
                                      >
                                        <Input placeholder="Base Rate" />
                                      </Form.Item>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            marginTop: "20px",
                            marginBottom: "20px",
                          }}
                        >
                          <Form.Item>
                            <div style={{ display: "flex" }}>
                              <div className="contact5-btn5  ">
                                <Button
                                  htmlType="submit"
                                  className="font-ks font-16 lineh-16 weight-700 color  contcat5 "
                                  style={{
                                    marginRight: "10px",
                                    marginBottom: "20px",
                                    textAlign: "center",
                                  }}
                                >
                                  Submit
                                </Button>
                              </div>
                              <div>
                                <Button
                                  className="font-ks font-16 lineh-16 weight-700 color  contcat5 "
                                  htmlType="button"
                                  onClick={() => form.resetFields()}
                                >
                                  Clear
                                </Button>
                              </div>
                            </div>
                          </Form.Item>
                        </div>

                        <div className="blogleft-section-area ">
                          <div className="container">
                            <div className="row">
                              <div className="col-lg-1" />
                              <div className="col-lg-10">
                                <div className="blogleftinner3-area p-0">
                                  <div className="about7-section-area  margin-b30">
                                    <div className="container">
                                      <div className="row align-items-start">
                                        <div className="col-lg-6">
                                          <RafTableOne />
                                        </div>
                                        <div className="col-lg-6">
                                          <RafTable2 />
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Form>
            </div>
          )}
        </div>
      </Layout>
      <noscript>
        <iframe
          src="https://www.googletagmanager.com/ns.html?id=GTM-592TFMH6"
          title="Google Tag Manager"
          height={0}
          width={0}
          style={{ display: "none", visibility: "hidden" }}
        ></iframe>
      </noscript>

      {/* <ScheduleEvents open={isModalOpen} setOpen={setIsModalOpen} /> */}
    </>
  );
}
