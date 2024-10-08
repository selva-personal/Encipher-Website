"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Form,
  Input,
  Select,
  Modal,
  Tooltip,
  Empty,
  Spin,
  notification,
  Result,
} from "antd/lib";
// import RegularButton from "../../components/button";
import RegularButton from "../button";
import Style from "./style.module.css";
import { Switch } from "antd";
import ApiData from "../rafCalculationDesign/page";
import CustomButton from "../button";
import Swal from "sweetalert2";

const { TextArea } = Input;
const modalOptions = [
  { label: "CNA - Community, Non Dual, Aged", value: "CNA" },
  { label: "CND - Community, Non Dual, Disabled", value: "CND" },
  { label: "CPA - Community, Partial Dual, Aged", value: "CPA" },
  { label: "CPD - Community, Partial Dual, Disabled", value: "CPD" },
  { label: "CFA - Community, Full Dual, Aged", value: "CFA" },
  { label: "INS - Institutional", value: "INS" },
  { label: "NE - CMS New Enrollee", value: "NE" },
];

const options = [
  { label: "HCC/2020/V24", value: "2020/v24" },
  { label: "HCC/2021/V24", value: "2021/v24" },
  { label: "HCC/2022/V24", value: "2022/v24" },
  { label: "HCC/2023/V24", value: "2023/v24" },
  { label: "HCC/2024/V24", value: "2024/v24" },
  { label: "HCC/2024/V28", value: "2024/v28" },
];
const gender = [
  { label: "Male", value: "M" },
  { label: "Female", value: "F" },
];

const RafScoreCalculator = () => {
  const [baseRate, setBaseRate] = useState(5);
  const [error, setError] = useState(false);
  const [apiData, setApiData] = useState([]);
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedVersion, setSelectedVersion] = useState(null);
  const [selectedRiskModel, setSelectedRiskModel] = useState(null);
  const [ageValidationMessage, setAgeValidationMessage] = useState("");
  const [load, setLoad] = useState(false);
  const [isEditable, setIsEditable] = useState(false);
  const [showModals, setShowModal] = useState(false);
  const [countAPI, setCountAPI] = useState("");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    message: "",
  });

  useEffect(() => {
    if (!localStorage.getItem("hitCount")) {
      localStorage.setItem("hitCount", "0");
    }
    fetchRAFCount();
  }, []);

  const incrementHitCount = () => {
    let hitCount = parseInt(localStorage.getItem("hitCount"), 10);
    hitCount += 1;
    localStorage.setItem("hitCount", hitCount.toString());
    return hitCount;
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
    }
  };

  const generateRAf = async (data) => {
    try {
      const response = await fetch(
        "https://encipherhealth.com/api/raf_calculator",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      const result = await response.json();

      return result;
    } catch (error) {
      console.error("Error fetching RAF score:", error);
      throw error;
    }
  };
  const fetchRAFCount = async () => {
    try {
      const response = await fetch(
        "https://encipherhealth.com/api/get/raf_calculator/ip/Count",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      setCountAPI(result);
      return result;
    } catch (error) {
      console.error("Error fetching RAF count:", error);
      throw error;
    }
  };

  const [baseRate1, setBaseRate1] = useState(8000);

  const onChange = (checked) => {
    setIsEditable(checked);
    if (!checked) {
      setBaseRate1(800);
    }
  };

  const handleSave = async (values) => {
    const { age, Gender, RiskModel, RiskFactor, diagnosiCode } = values;

    const isAgeValid =
      (RiskModel === "CNA" || RiskModel === "CPA" || RiskModel === "CFA") &&
      age > 75;

    if (RiskModel === "CNA" || RiskModel === "CPA" || RiskModel === "CFA") {
      if (!isAgeValid) {
        setAgeValidationMessage(
          "Age must be greater than 75 for the selected risk model**"
        );
        return;
      } else {
        setAgeValidationMessage("");
      }
    }

    const conditionList = diagnosiCode
      .split(",")
      .map((code) => code.trim().toUpperCase())
      .filter((code) => code !== "");

    if (conditionList.length > 0) {
      const lastItem = conditionList[conditionList.length - 1];
      if (lastItem.endsWith(",")) {
        conditionList[conditionList.length - 1] = lastItem.slice(0, -1);
      }
    }

    const data = {
      conditionList,
      calculationYear: 2024,
      age: parseInt(age, 10),
      model: RiskModel,
      version: RiskFactor,
      sex: Gender,
      medicAid: true,
      orec: "0",
    };

    try {
      setLoad(true);
      setError(false);
      const response = await generateRAf(data);

      if (response.status === "SUCCESS") {
        console.log(response, "response.response");
        setApiData(response.response.response);
        setBaseRate(baseRate - 1);
        fetchRAFCount();
        Swal.fire({
          icon: "success",
          title: "Generated successfully!",
          showConfirmButton: false,
          timer: 2000,
        });
      } else if (response.status === "USER_DEFINED_ERROR") {
        setError(true);
        console.log(response.message, "user-defined error message");

        Swal.fire({
          icon: "error",
          title: "Error!",
          text: response.message, // Show the specific error message from the response
          showConfirmButton: true,
        });
      } else {
        setError(true);
        console.log("An unexpected error occurred");

        Swal.fire({
          icon: "error",
          title: "Error!",
          text: "Please check the code!",
          showConfirmButton: true,
        });
      }
    } catch (error) {
      setError(true);
      console.error("There was an error making the API request", error);

      Swal.fire({
        icon: "error",
        title: "API Error!",
        text: "There was an error making the API request.",
        showConfirmButton: true,
      });
    } finally {
      setLoad(false);
    }
  };

  // const handleSave = async (values) => {
  //   const { age, Gender, RiskModel, RiskFactor, diagnosiCode } = values;

  //   const isAgeValid =
  //     (RiskModel === "CNA" || RiskModel === "CPA" || RiskModel === "CFA") &&
  //     age > 75;

  //   if (RiskModel === "CNA" || RiskModel === "CPA" || RiskModel === "CFA") {
  //     if (!isAgeValid) {
  //       setAgeValidationMessage(
  //         "Age must be greater than 75 for the selected risk model**"
  //       );
  //       return;
  //     } else {
  //       setAgeValidationMessage("");
  //     }
  //   }
  //   console.log(RiskModel, "RiskModel");
  //   const conditionList = diagnosiCode
  //     .split(",")
  //     .map((code) => code.trim().toUpperCase())
  //     .filter((code) => code !== "");

  //   if (conditionList.length > 0) {
  //     const lastItem = conditionList[conditionList.length - 1];
  //     if (lastItem.endsWith(",")) {
  //       conditionList[conditionList.length - 1] = lastItem.slice(0, -1);
  //     }
  //   }

  //   const data = {
  //     conditionList,
  //     calculationYear: 2024,
  //     age: parseInt(age, 10),
  //     model: RiskModel,
  //     version: RiskFactor,
  //     sex: Gender,
  //     medicAid: true,
  //     orec: "0",
  //     // baseRate: "800",
  //   };

  //   try {
  //     setLoad(true);
  //     setError(false);
  //     const response = await generateRAf(data);

  //     if (response.status === "success") {
  //       setApiData(response.response);
  //       setBaseRate(baseRate - 1);
  //       notification.success({
  //         description: "Generated successfully!",
  //         duration: 2,
  //       });
  //     } else if (response.status === "USER_DEFINED_ERROR") {
  //       // Display custom backend error message
  //       notification.error({
  //         description: response.message || "An error occurred.",
  //         duration: 3,
  //       });
  //     } else {
  //       setError(true);
  //       notification.error({
  //         description: "Please check the code!",
  //         duration: 1,
  //       });
  //     }
  //   } catch (error) {
  //     setError(true);
  //     console.error("There was an error making the API request", error);
  //     notification.error({
  //       description: "An unexpected error occurred. Please try again later.",
  //       duration: 3,
  //     });
  //   } finally {
  //     setLoad(false);
  //   }
  // };

  const handleFormChange = (changedValues, allValues) => {
    if (changedValues.RiskFactor) {
      setSelectedVersion(changedValues.RiskFactor);
    }
    if (changedValues.RiskModel) {
      setSelectedRiskModel(changedValues.RiskModel);
      if (
        allValues.age &&
        (changedValues.RiskModel === "CNA" ||
          changedValues.RiskModel === "CPA" ||
          changedValues.RiskModel === "CFA")
      ) {
        if (allValues.age <= 75) {
          setAgeValidationMessage(
            "Age must be greater than 75 for the selected risk model**"
          );
        } else {
          setAgeValidationMessage("");
        }
      } else {
        setAgeValidationMessage("");
      }
    }
    if (changedValues.age !== undefined) {
      validateAge(changedValues.age);
    }
  };
  console.log(apiData, "apiDataapiData");
  const validateAge = (value) => {
    if (
      (selectedRiskModel === "CNA" ||
        selectedRiskModel === "CPA" ||
        selectedRiskModel === "CFA") &&
      value <= 75
    ) {
      setAgeValidationMessage(
        "Age must be greater than 75 for the selected risk model**"
      );
    } else {
      setAgeValidationMessage("");
    }
  };

  const renderTable = () => {
    if (!selectedVersion) {
      console.warn("No version selected.");
      return null;
    }

    if (!apiData || !Array.isArray(apiData)) {
      console.warn("API data is not available or not in expected format.");
      return <div>No data available.</div>;
    }

    switch (selectedVersion) {
      case "2024/v28":
        return (
          <div className={Style.v28} style={{ flex: 1 }}>
            <table border={1} style={{ width: "100%" }}>
              <thead>
                <tr style={{ background: "#5662EB", color: "#fff" }}>
                  <th>
                    <div
                      style={{
                        backgroundColor: "#0C1364",
                        color: "#FFFF",
                        borderRadius: "3px",
                        padding: "5px",
                        width: "110px",
                      }}
                    >
                      CMS-HCC-V28
                    </div>
                  </th>
                  <th>RAF Score</th>
                </tr>
              </thead>
              <tbody>
                {apiData?.map((item, index) => (
                  <tr key={index}>
                    <td>{item.hcc_code}</td>
                    <td>{item.hcc_raf}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      default:
        return (
          <div className={Style.v24} style={{ flex: 1 }}>
            <table border={1} style={{ width: "100%" }}>
              <thead>
                <tr style={{ background: "#00AD94", color: "#fff" }}>
                  <th>
                    <div
                      style={{
                        backgroundColor: "#075C24",
                        color: "#FFFF",
                        borderRadius: "3px",
                        padding: "5px",
                        width: "110px",
                      }}
                    >
                      CMS-HCC-V24
                    </div>
                  </th>
                  <th>RAF Score</th>
                </tr>
              </thead>
              <tbody>
                {apiData?.map((item, index) => (
                  <tr key={index}>
                    <td style={{ backgroundColor: "#e5fffb" }}>
                      {item.hcc_code}
                    </td>
                    <td style={{ backgroundColor: "#e5fffb" }}>
                      {item.hcc_raf}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
    }
  };

  const showSuccessMessage = () => {
    setShowModal(true);
  };

  return (
    <div style={{ paddingBottom: "50px" }}>
      <div className={`container ${Style.containerAligned}`}>
        <div className={`py-5`}>
          {/* <div className="d-flex justify-content-between"\
            <div></div>
            <div
              className="border rounded p-2 px-4"
              style={{ background: "#9DAAEC", color: "#FFFF" }}
            >
              Remaining hits for this user: {baseRate}
            </div>
          </div> */}

          <div
            className="case-study-header text-center "
            style={{ marginBottom: "23px" }}
          >
            <h1 className="font-outfit font-44 weight-600 lineh-52 color-17">
              RAF Totalizer
            </h1>
          </div>
          <div className="my-2">
            <Form
              form={form}
              name="basic"
              layout="vertical"
              autoComplete="off"
              onValuesChange={handleFormChange}
              onFinish={handleSave}
              onKeyDown={handleKeyDown}
              onFinishFailed={() => {}}
            >
              <div
                className="row"
                style={{
                  justifyContent: "space-between",
                }}
              >
                <div className="col-md-5">
                  <div
                    className="row"
                    style={{
                      borderRight: "1px solid gray",
                    }}
                  >
                    <div
                      // className="col-12 d-flex align-items-center mb-3 hoverSelect"
                      className={`${Style.hoverSelect} col-12 d-flex align-items-center mb-3`}
                      style={{
                        height: "60px",
                        marginTop: "60px",
                      }}
                    >
                      <label className={Style.labelStyle}>
                        <b>Risk Model</b>{" "}
                        <span style={{ color: "red" }}>*</span>
                      </label>
                      <span className="" style={{ width: "70%" }}>
                        <Form.Item
                          name="RiskModel"
                          rules={[
                            {
                              required: true,
                              message: "Please select risk model",
                            },
                          ]}
                          className="flex-grow-1"
                        >
                          <Select
                            className={`${Style.custom} custom-select-version`}
                            name="RiskModel"
                            size="large"
                            options={modalOptions}
                            // style={{ width: "250px" }}
                          />
                        </Form.Item>
                      </span>
                    </div>
                    <div
                      className={`${Style.hoverSelect} col-12 d-flex align-items-center mb-3`}
                      style={{ height: "60px" }}
                    >
                      <label className={Style.labelStyle}>
                        <b>Version</b> <span style={{ color: "red" }}>*</span>
                      </label>
                      <span className="customSelect" style={{ width: "70%" }}>
                        <Form.Item
                          name="RiskFactor"
                          rules={[
                            {
                              required: true,
                              message: "Please select version",
                            },
                          ]}
                          className="flex-grow-1"
                        >
                          <Select
                            className={`${Style.custom} custom-select-version`}
                            name="RiskFactor"
                            size="large"
                            options={options}
                          />
                        </Form.Item>
                      </span>
                    </div>
                    <div
                      className={`${Style.hoverSelect} col-12 d-flex align-items-center mb-3`}
                      style={{ height: "60px" }}
                    >
                      <label className={Style.labelStyle}>
                        <b>Gender</b> <span style={{ color: "red" }}>*</span>
                      </label>
                      <span className="customSelect" style={{ width: "70%" }}>
                        <Form.Item
                          name="Gender"
                          rules={[
                            { required: true, message: "Please select gender" },
                          ]}
                          className="flex-grow-1"
                        >
                          <Select
                            className={`${Style.custom} custom-select-version`}
                            name="Gender"
                            size="large"
                            options={gender}
                          />
                        </Form.Item>
                      </span>
                    </div>
                    <div
                      className={`${Style.hoverSelect} col-12 d-flex align-items-center mb-3`}
                      style={{ height: "60px" }}
                    >
                      <label className={Style.labelStyle}>
                        <b>Age</b> <span style={{ color: "red" }}>*</span>
                      </label>
                      <span className="customSelect" style={{ width: "70%" }}>
                        <Form.Item
                          name="age"
                          rules={[
                            {
                              required: ageValidationMessage ? false : true,
                              message: "Please enter age",
                            },
                            // { required: { maxLength: 3, message: "max " } },
                          ]}
                          className="flex-grow-1"
                        >
                          <Input
                            className={`${Style.custom} ${Style.age}`}
                            name="age"
                            type="number"
                            maxLength={3}
                          />
                        </Form.Item>
                      </span>
                    </div>
                    <div style={{ margin: "3px 0 0 30px", color: "#ff4d4f" }}>
                      {ageValidationMessage}
                    </div>
                    <div style={{ marginLeft: "10px", marginTop: "10px" }}>
                      {" "}
                      <span style={{ color: "red" }}>*</span>Default{" "}
                      <b>base rate</b> for RAF calculation is <b>800</b>
                    </div>
                  </div>
                </div>
                <div className="col-md-7">
                  <div className="row">
                    <div className="col-12 d-flex mb-3 mt-2 d-flex align-items-center justify-content-between">
                      <div
                        className="border d-flex align-items-center justify-content-start  fs-4  p-2 w-100"
                        style={{
                          background:
                            "linear-gradient(90deg, #0c1887, #3b78f0)",
                          color: "white",
                          borderRadius: "30px",
                          height: "50px",
                        }}
                      >
                        <label
                          style={{
                            fontSize: "15px",
                            marginLeft: "25px",
                            textAlign: "center",
                          }}
                          className="fs-7"
                        >
                          Sample Data: I5020, E1122, J449
                        </label>
                      </div>
                    </div>
                    <div
                      className="col-11 align-items-center mb-3"
                      
                      style={{
                        marginTop: "14px",
                        background: "#E5F1FF",
                        borderRadius: "10px",
                        marginLeft: "25px",
                      }}
                    >
                      <div
                        style={{
                          marginBottom: "10px",
                          marginTop: "10px",
                        }}
                      >
                        <label>
                          <b>Diagnosis code</b>{" "}
                        </label>
                        <span style={{ color: "red" }}>*</span>
                      </div>
                      <Form.Item
                        name="diagnosiCode"
                        rules={[
                          {
                            required: true,
                            message: "Please enter diagnosis codes",
                          },
                          {
                            validator: (_, value) => {
                              if (value && value.includes(".")) {
                                return Promise.reject(
                                  "Diagnosis codes should not contain dots (.)"
                                );
                              }
                              return Promise.resolve();
                            },
                          },
                        ]}
                        className="w-100"
                      >
                        <TextArea
                          placeholder="Enter or copy paste the codes"
                          autoSize={{ minRows: 5, maxRows: 5 }}
                          style={{
                            width: "100%",
                            borderRadius: "10px",
                            border: "0.5px solid #4F33BD",
                          }}
                        />
                      </Form.Item>
                    </div>

                    {/* <div className="col-12 d-flex align-items-center justify-content-center mt-3 ">
                      <RegularButton
                        name="Get RAF"
                        disabled={load}
                        loading={load}
                        width={"100%"}
                        height={"50px"}
                        fontSize={"20px"}
                      />
                    </div> */}
                    <div className="col-12 d-flex align-items-center justify-content-center mt-3 w-100">
                      <CustomButton
                        name="Get RAF"
                        width={"100%"}
                        height={"50px"}
                        fontSize={"16px"}
                        disabled={load}
                        loading={load}
                      />
                    </div>

                    <div className="col-12 d-flex align-items-center justify-content-center mt-3">
                      <p>
                        Free Trail{" "}
                        <b style={{ color: "blue" }}>{countAPI.response}/5</b>{" "}
                        times
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Form>
          </div>
          {error ? (
            <div className={`card`}>
              <table>
                <thead>
                  <tr style={{ background: "#0A99DB", color: "#fff" }}>
                    <th className="p-2">Serial No</th>
                    <th>ICD/Category</th>
                    <th>Codes & Descriptions</th>
                    <th>
                      CMS-HCC-{apiData?.length > 0 ? apiData[0]?.version : "24"}
                    </th>
                    <th>RAF Score</th>
                  </tr>
                </thead>
              </table>
              <div className="card-body d-flex justify-content-center align-items-center">
                <Empty />
              </div>
            </div>
          ) : load ? (
            <div className={`card`}>
              <table>
                <thead>
                  <tr style={{ background: "#0A99DB", color: "#fff" }}>
                    <th className="p-2">Serial No</th>
                    <th>ICD/Category</th>
                    <th>Codes & Descriptions</th>
                    <th>
                      CMS-HCC-{apiData?.length > 0 ? apiData[0]?.version : "24"}
                    </th>
                    <th>RAF Score</th>
                  </tr>
                </thead>
              </table>

              <div className="card-body d-flex justify-content-center align-items-center">
                <Spin />
              </div>
            </div>
          ) : (
            <div
              style={
                {
                  // display: "flex",
                  // justifyContent: "space-between",
                }
              }
            >
              {apiData && apiData.length > 0 && !load && (
                <>
                  <div
                    className={`${Style.rafTable} ${Style.table}`}
                    style={{ flex: 1, marginRight: "1rem" }}
                  >
                    <ApiData apiData={apiData} />
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RafScoreCalculator;

{
  /* <div
className="col-12 d-flex align-items-center "
style={{ height: "80px" }}
>
<label className={Style.labelStyle}>
  <b> Base Rate</b>
  <span style={{ color: "red" }}>*</span>
</label>
<span className="customSelect" style={{ width: "70%" }}>
  <Form.Item
    name="baseRate"
   
    className="flex-grow-1"
  >
   
    <Input
      className={`${Style.custom} ${Style.age}`}
      name="baseRate"
      type="number"
      disabled={!isEditable}
      value={baseRate}
      onChange={(e) => setBaseRate(e.target.value)}
      defaultValue={800}
    />
  </Form.Item>
</span>
</div>
<div className="d-flex ">
                      <Switch defaultChecked={false} onChange={onChange} />
                      <p style={{ marginLeft: "10px", marginTop: "3px" }}>
                        Enable to edit base rate
                      </p>
                    </div> */
}
