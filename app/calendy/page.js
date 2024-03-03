
'use client'

import React, { useEffect } from "react";

import dynamic from "next/dynamic";

const PopupButton = dynamic(() => import("react-calendly").then((mod) => mod.PopupButton), { ssr: false });

const App = () => {
  useEffect(() => {
    const rootElement = document.getElementById("root");
    if (rootElement) {
      rootElement.innerHTML = ""; // Clear root element to avoid duplicate rendering
    }
  }, []);

  return (
    <div className="App">
      <PopupButton
        url="https://calendly.com/your_scheduling_page"
        text="Click here to schedule!"
      />
    </div>
  );
};

export default App;
