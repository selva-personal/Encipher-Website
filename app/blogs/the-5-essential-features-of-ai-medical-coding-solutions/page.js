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
      </Head>
      <The5EssentialFeaturesOfAiMedicalCodingSolutions />
    </div>
  );
}

export default page;
