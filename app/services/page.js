import React from "react";
import Head from "next/head";
import ServiceCamp from "./serviceComp";
export const metadata = {
  title: "SERVICE2",
  description: "DESC SERV.",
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
