import React from "react";
import Head from "next/head";
import CoderootComponent from "./coderootComponent";
export const metadata = {
  title: "Streamline Healthcare Coding with CodeRoot Automation.",
  description:
    "Enhance coding efficiency and accuracy with CodeRoot's automation. Reduce manual tasks, ensure compliance, and improve financial outcomes in healthcare.",
};

function page() {
  return (
    <div>
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={`${metadata.description}`} />
        <link rel="canonical" href="https://encipherhealth.com/blogs" />
      </Head>
      <CoderootComponent />
    </div>
  );
}

export default page;
