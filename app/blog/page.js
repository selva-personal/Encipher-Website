import BlogPost from '@/components/blog/BlogPost'
import Layout from '@/components/layout/Layout'
import Head from 'next/head'
import Script from 'next/script'

export default function Blog() {
    return (
        <>
          <Head>
        <title>hii</title>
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
      </Script>
      </Head>
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="title">
                <BlogPost showItem={9} style={1} showPagination />
           
            </Layout>
         
        </>
    )
}
