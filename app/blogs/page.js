
// import BlogPost from "@/components/blog/BlogPost"
// import Layout from "@/components/layout/Layout"
// import Cta3 from "@/components/sections/Cta3"
import Head from "next/head"
import Link from "next/link"
import Script from "next/script"
import dynamic from 'next/dynamic';


const Layout = dynamic(() => import('@/components/layout/Layout'), {
  ssr: false
});
const BlogPost = dynamic(() => import('@/components/blog/BlogPost'), {
    ssr: false
  });
  const Cta3 = dynamic(() => import('@/components/sections/Cta3'), {
    ssr: false
  });


export default function Home() {

    return (
        <>
         <Head>
        {/* <title>hii</title>
        <meta
          name="description"
          content="hiii"
        /> */}
          <link rel="canonical" href="https://encipherhealth.com/blogs"></link>
     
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
     
      <title>Blogs Covering Healthcare Technology and Industry
</title>
      <meta property="og:title" content="Blogs Covering Healthcare Technology and Industry
"></meta>
        <meta property="og:description" content="Explore the transformative influence of AI on healthcare revenue cycles, examining its role in guaranteeing coding accuracy, utilizing predictive analytics, automating claims processing, tailoring patient financial solutions, and detecting fraud, leading to a redefined landscape of revenue cycle management."/>
        <meta property="og:url" content="https://encipherhealth.com/blogs"></meta>


            <Layout headerStyle={2} footerStyle={2} breadcrumbTitle="Our Blogs">
                <div>
                    <div className="cloginner-3-sevtion-area  " >
                        <div className="container"  style={{marginTop:'80px',marginBottom:'80px'}}>
                            <div className="row">
                                <BlogPost showItem={9} style={2} showPagination />
                            </div>                                                      
                        </div>
                    </div>
                    {/*===== BLOG 3 END=======*/}
                    {/*===== CTA STARST=======*/}
                    {/* <div className="cta5-section-area section-padding4">
                        <img src="/assets/images/elementor/elementor72.png" alt="" className="elementors72" />
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-6">
                                    <div className="cta5-auhtor6-area">
                                        <h1 className="font-lora font-48 lineh-52 color weight-600 margin-b text-capitalize">Get expert Law
                                            advice on criminal strategies</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-21">We believe that informed clients make
                                            better Law decisions. As part of our service, we'll provide educational resources and
                                            workshops to help.</p>
                                    </div>
                                </div>
                                <div className="col-lg-2" />
                                <div className="col-lg-4">
                                    <div className="cta5-btn5-sexction">
                                        <Link href="/contact1" className="theme6-btn6 bakgrnd5 font-ks lineh-16 weight-700 color font-16">Get Law Advice
                                            <span><i className="fa-solid fa-arrow-right" /></span></Link>
                                        <Link href="/contact2" className="theme6-btn6 backgrnd6 font-ks lineh-16 weight-700 color-29 font-16">Contact Us
                                            <span><i className="fa-solid fa-arrow-right" /></span></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <img src="/assets/images/elementor/elementor72.png" alt="" className="elementors73" />
                    </div> */}
                     <Cta3/>
                </div>
               

            </Layout>
        </>
    )
}