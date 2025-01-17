import React from "react";
import SedateAiComponent from "./sedateAiComponent";
import Head from "next/head";
export const metadata = {
  title: "Precise Anesthesia Coding with Sedate AI: ASA Code Precision.",
  description:
    "Ensuring accurate ASA code determination for precise billing and compliance in anesthesia coding workflows, it boosts efficiency and accuracy for improved patient care.",
};
function page() {
  return (
    <div>
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={`${metadata.description}`} />
        <link rel="canonical" href="https://encipherhealth.com/blogs" />
      </Head>
      <SedateAiComponent />
    </div>
  );
}

export default page;
