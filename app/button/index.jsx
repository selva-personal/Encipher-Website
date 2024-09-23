import React from "react";
import { ArrowRightOutlined } from "@ant-design/icons";
import { Button } from "antd";

const CustomButton = ({
  name,
  onClick,
  width = "100%",
  height = "50px",
  fontSize = "20px",
  disabled = false,
  loading = false,
}) => {
  return (
    <div
      className="theme-btn4 margin-t32 d-inline-block margn-left  w-100 sidehover"
      data-aos="fade-up"
      data-aos-duration={800}
      onClick={onClick}
      style={{ cursor: "pointer" }}
    >
      <button
        className="theme-btn5 font-outfit font-14 weight-700 d-flex align-items-center justify-content-center"
        style={{
          width: width,
          height: height,
          fontSize: fontSize,
          marginRight: "10px",
        }}
        disabled={disabled || loading}
        loading={loading}
      >
        <div className="d-flex align-items-center">
          <div>{loading ? "Loading..." : name}</div>
          {!loading && (
            <div
              className="button_white_right_arrow"
              style={{ marginLeft: "8px", marginTop: "0px" }}
            >
              {/* <ArrowRightOutlined /> */}
            </div>
          )}
        </div>
      </button>
    </div>
  );
};

export default CustomButton;
