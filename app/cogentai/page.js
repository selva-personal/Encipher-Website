import React from "react";
import CogentAiComponent from "./cogentAiComponent";
import Head from "next/head";
export const metadata = {
  title: "Healthcare Specialized Multi speciality Coding Solutions",
  description:
    "Encipher Health ensures accurate medical code location across various specialties like E/M and General Surgery, ensuring compliance and precision in documenting medical services.",
};
function page() {
  return (
    <div>
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={`${metadata.description}`} />
        <link rel="canonical" href="https://encipherhealth.com/blogs" />
      </Head>
      <CogentAiComponent />
    </div>
  );
}

export default page;
