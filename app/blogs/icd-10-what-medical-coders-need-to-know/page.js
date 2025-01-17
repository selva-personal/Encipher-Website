import React from "react";
import Icd10WhatMedicalCodersNeedToKnow from "./Icd10WhatMedicalCodersNeedToKnow";
import Head from "next/head";
export const metadata = {
  title: "ICD-10: Essential Guide for Medical Coders.",
  description:
    "Learn about the transition to ICD-10 and its impact on medical coding. Discover key features, challenges, training needs, and future developments.",
};
function page() {
  return (
    <div>
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={`${metadata.description}`} />
        <link
          rel="canonical"
          href="https://encipherhealth.com/blogs/the-5-essential-features-of-ai-medical-coding-solutions"
        />
      </Head>
      <Icd10WhatMedicalCodersNeedToKnow />
    </div>
  );
}

export default page;
