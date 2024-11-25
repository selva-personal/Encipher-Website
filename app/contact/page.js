import React from "react";
import Head from "next/head";
import ContactComponent from "./contactComponent";
export const metadata = {
  title: "Contact Us | Encipher Health",
  description:
    "Eager to discover more about our company, healthcare technology, or risk adjustment coding & auditing solutions? Reach out to us now.",
};
function page() {
  return (
    <div>
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={`${metadata.description}`} />
      </Head>
      <ContactComponent />
    </div>
  );
}

export default page;
