import React from "react";
import Head from "next/head";
import ServiceCamp from "./serviceComp";
export const metadata = {
  title: "Healthcare Risk Adjustment Coding Services",
  description: "Encipher Health provides vital Risk Adjustment Coding and RADV Audit services for accurate patient documentation, revenue optimization, and compliance risk mitigation.",
};
function page() {
  return (
    <div>
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={`${metadata.description}`} />
      </Head>
      <ServiceCamp />
    </div>
  );
}

export default page;
