import React from "react";
import Style from "./style.module.css";

const RegularButton = ({
  buttonNo,
  type,
  name,
  onClick,
  width,
  background,
  color,
  disabled,
  loading,
  cursor,
  height,fontSize
}) => {
  return (
    <button
      // className={`btn mx-1 ${
      //   type === "outline" ? Style.outer : Style.btnColor
      // }`}
      className={`btn mx-1 ${buttonNo ? Style.alternateBackground : Style.btnColor} `}
      onClick={onClick}
      style={{ width: width, background: background, color: color, cursor:cursor, height:height, fontSize:fontSize }}
      disabled={disabled || loading}
    >
      {loading ? "Loading...!" : name}
    </button>
  );
};

export default RegularButton;
