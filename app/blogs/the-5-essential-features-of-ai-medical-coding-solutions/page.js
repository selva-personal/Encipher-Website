import React from "react";
import The5EssentialFeaturesOfAiMedicalCodingSolutions from "./The5EssentialFeaturesOfAiMedicalCodingSolutions";
import Head from "next/head";
export const metadata = {
  title: "Essential Features of AI Medical Coding.",
  description:
    "Discover the key components of AI medical coding, including NLP, machine learning, EHR integration, real-time feedback, and strong security.",
};
function page() {
  return (
    <div>
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={`${metadata.description}`} />
        ICD-10: What Medical Coders Need to Know
        <link
          rel="canonical"
          href="https://encipherhealth.com/blogs/icd-10-what-medical-coders-need-to-know"
        />
      </Head>
      <The5EssentialFeaturesOfAiMedicalCodingSolutions />
    </div>
  );
}

export default page;
