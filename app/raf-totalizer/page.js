import React from 'react'
import Head from "next/head";
import RafTotalComponent from './rafTotalComponent'
export const metadata = {
  title: "Achieve precise risk adjustment scores using RAF Totalizer.",
  description:
    "Optimize patient care and secure reimbursements with precise RAF scoring. Enhance compliance and streamline operations for effective healthcare delivery.",
};
function page() {
  return (
    <div>
       <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={`${metadata.description}`} />
      </Head>
      <RafTotalComponent />
    </div>
  )
}

export default page