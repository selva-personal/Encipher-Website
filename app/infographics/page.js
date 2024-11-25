import React from "react";
import Head from "next/head";
import InfographicsComponent from "./infographicsComponent";
export const metadata = {
  title: "Key Benefits of Risk Adjustment",
  description:
    "Embrace AI to enhance risk management. Utilize predictive analytics and real-time insights for efficiency and accuracy in tackling emerging challenges.",
};
function page() {
  return (
    <div>
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={`${metadata.description}`} />
      </Head>
      <InfographicsComponent />
    </div>
  );
}

export default page;
