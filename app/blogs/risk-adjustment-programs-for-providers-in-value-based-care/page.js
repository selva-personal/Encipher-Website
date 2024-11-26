import React from 'react'
import RiskAdjustmentProgramsForProvidersInValueBasedCare from './RiskAdjustmentProgramsForProvidersInValueBasedCare'
import Head from "next/head";
export const metadata = {
  title: "Risk Adjustment Programs for Providers in Value-Based Care.",
  description:
    "Discover how risk adjustment programs alleviate administrative burdens in value-based care, enhancing documentation, diagnosis, and operational efficiency.",
};
function page() {
  return (
    <div>
       <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={`${metadata.description}`} />
      </Head>
      <RiskAdjustmentProgramsForProvidersInValueBasedCare />
    </div>
  )
}

export default page