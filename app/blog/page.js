import BlogPost from '@/components/blog/BlogPost'
import Layout from '@/components/layout/Layout'
import Head from 'next/head'
import Script from 'next/script'

export default function Blog() {
    return (
        <>
          <Head>
        {/* <title>hii</title>
        <meta
          name="description"
          content="hiii"
        />
           <Script src="https://www.googletagmanager.com/gtag/js?id=G-D3BLE12QN0" />
      <Script id="google-analytics" strategy="lazyOnload">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-D3BLE12QN0');
        `}
      </Script> */}
       <link rel="canonical" href="https://encipherhealth.com/blogs"></link>

{/* <link>https://encipherhealth.com/blog/decoding-reimbursement-the-crucial-role-of-hcc-coding-in-health-plans</link> */}
<title>Blogs Covering Healthcare Technology and Industry
</title>
<meta property="og:title" content="Blogs Covering Healthcare Technology and Industry
"></meta>
  <meta property="og:description" content="Explore the transformative influence of AI on healthcare revenue cycles, examining its role in guaranteeing coding accuracy, utilizing predictive analytics, automating claims processing, tailoring patient financial solutions, and detecting fraud, leading to a redefined landscape of revenue cycle management."/>
  <meta property="og:url" content="https://encipherhealth.com/blogs"></meta>

      </Head>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-D3BLE12QN0" />
      <Script id="google-analytics" strategy="lazyOnload">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-D3BLE12QN0');
        `}
      </Script>
      <link rel="canonical" href="https://encipherhealth.com/blogs"></link>

      {/* <link>https://encipherhealth.com/blog/decoding-reimbursement-the-crucial-role-of-hcc-coding-in-health-plans</link> */}
      <title>Blogs Covering Healthcare Technology and Industry
</title>
      <meta property="og:title" content="Blogs Covering Healthcare Technology and Industry
"></meta>
        <meta property="og:description" content="Explore the transformative influence of AI on healthcare revenue cycles, examining its role in guaranteeing coding accuracy, utilizing predictive analytics, automating claims processing, tailoring patient financial solutions, and detecting fraud, leading to a redefined landscape of revenue cycle management."/>
        <meta property="og:url" content="https://encipherhealth.com/blogs"></meta>


            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="title">
                <BlogPost showItem={9} style={1} showPagination />
           
            </Layout>
         
        </>
    )
}
