import React from "react";
import Head from "next/head";
import ConradAiComponent from "./conradAiComponent";
export const metadata = {
  title: "Revolutionize Radiology coding with Conrad AI Automation.",
  description:
    "Transform your radiology coding with Conrad AI. Enhance diagnostic accuracy, streamline workflows, and improve patient care through advanced automation and AI.",
};
function page() {
  return (
    <div>
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={`${metadata.description}`} />
        <link rel="canonical" href="https://encipherhealth.com/blogs" />
      </Head>
      <ConradAiComponent />
    </div>
  );
}

export default page;
