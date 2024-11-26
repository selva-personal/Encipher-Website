import React from "react";
import AiRevolutionInProspectiveRiskAdjustmentStrategies from "./8AiRevolutionInProspectiveRiskAdjustmentStrategies";
import Head from "next/head";
export const metadata = {
  title: "8 AI Revolution in Prospective Risk Adjustment Strategies.",
  description:
    "Explore how AI transforms healthcare risk management with predictive analytics, enhanced coding accuracy, and real-time monitoring to improve patient outcomes.",
};
function page() {
  return (
    <div>
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={`${metadata.description}`} />
      </Head>
      <AiRevolutionInProspectiveRiskAdjustmentStrategies />
    </div>
  );
}

export default page;
