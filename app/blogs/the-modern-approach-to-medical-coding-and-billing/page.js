import React from "react";
import TheModernApproachToMedicalCodingAndBilling from "./TheModernApproachToMedicalCodingAndBilling";
import Head from "next/head";
export const metadata = {
  title: "Provider Benefits of Risk Adjustment Programs.",
  description:
    "Explore the advantages of participating in risk adjustment programs for healthcare providers, from increased diagnosis accuracy to enhanced care management efficiency.",
};
function page() {
  return (
    <div>
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={`${metadata.description}`} />
        <link
          rel="canonical"
          href="https://encipherhealth.com/blogs/the-crucial-role-of-hcc-coding-in-health-plans"
        />
      </Head>
      <TheModernApproachToMedicalCodingAndBilling />
    </div>
  );
}

export default page;
