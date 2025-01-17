import React from "react";
import SolutionsComponent from "./solutionsComponent";
import Head from "next/head";
export const metadata = {
  title: "Explore Our Healthcare Data Integration & Analytics Solutions",
  description:
    "Integrate data from various healthcare systems, ensure coding accuracy with AI, and utilize predictive analytics for proactive interventions and compliance.",
};
function page() {
  return (
    <div>
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={`${metadata.description}`} />
        <link rel="canonical" href="https://encipherhealth.com" />
      </Head>
      <SolutionsComponent />
    </div>
  );
}

export default page;
