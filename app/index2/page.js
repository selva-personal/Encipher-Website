
import Layout from "@/components/layout/Layout"
import Link from "next/link"

import About2 from "@/components/sections/About2"
// import Blog2 from "@/components/sections/Blog2"
import Casestudy1 from "@/components/sections/Casestudy1"
import Client2 from "@/components/sections/Client2"
// import Company1 from "@/components/sections/Company1"
import Contact2 from "@/components/sections/Contact2"
import Counter1 from "@/components/sections/Counter1"
import Cta3 from "@/components/sections/Cta3"
import Events from "@/components/sections/events"
import Certificate from "@/components/sections/Certificate"
import Location from "@/components/sections/Location"


// import Pricing1 from "@/components/sections/Pricing1"
<<<<<<< HEAD
import Service2 from "@/components/sections/Service2"
import Testimonial6 from "@/components/sections/Testimonial6"
import Testimonial2 from "@/components/sections/Testimonial2"
import Welcome2 from "@/components/sections/Welcome2"
import Client6 from "@/components/sections/Client6"
import Client3 from "@/components/sections/Client3"
import NotificationEvents from "@/components/toaster/page"

export default function Home() {
=======
<<<<<<< HEAD
import Service2 from "@/components/sections/Service2";

import Testimonial2 from "@/components/sections/Testimonial2";
import Welcome2 from "@/components/sections/Welcome2";
import Client6 from "@/components/sections/Client6";
import Client3 from "@/components/sections/Client3";
import NotificationEvents from "@/components/toaster/page";

export default function Home() {
  const background = "url(/_next/static/media/background3.af0d7641.png)";
  return (
    <>
      <Layout headerStyle={2} footerStyle={2} color="black">
        <NotificationEvents />
        <Welcome2 />
        <About2 />

        {/* <Company1 /> */}

        {/* <Client2 /> */}
        <Client3 />
        <Service2 />
        <Counter1 />
        <Client6 />
        <Certificate />
        <Casestudy1 />
        {/* <Pricing1 /> */}
        <Testimonial2 />

        {/* <Blog2 /> */}
        {/* <Contact2 /> */}
        {/* <Location/>  */}
        <Cta3 background="url(/_next/static/media/background3.af0d7641.png)" />
        {/* <Events /> */}
      </Layout>
    </>
  );
}
=======
import Service2 from "@/components/sections/Service2"
import Testimonial6 from "@/components/sections/Testimonial6"
import Testimonial2 from "@/components/sections/Testimonial2"
import Welcome2 from "@/components/sections/Welcome2"
import Client6 from "@/components/sections/Client6"
import Client3 from "@/components/sections/Client3"
import NotificationEvents from "@/components/toaster/page"

export default function Home() {
>>>>>>> d623f57 (add testimonal and add time zone)
const background="url(/_next/static/media/background3.af0d7641.png)"
    return (
        <>
            <Layout headerStyle={2} footerStyle={2} color="black">
                <NotificationEvents/>
                <Welcome2 />
                <About2 />
              
                {/* <Company1 /> */}
                
                {/* <Client2 /> */}
 <Client3/>
 <Service2 />
 <Counter1 />
                <Client6/>
                <Certificate/>
                <Casestudy1 />
                {/* <Pricing1 /> */}
                <Testimonial2 />
                <Testimonial6 />
              
                
                {/* <Blog2 /> */}
                {/* <Contact2 /> */}
                {/* <Location/>  */}
                <Cta3 background="url(/_next/static/media/background3.af0d7641.png)"/>
                {/* <Events /> */}
            </Layout>
        </>
    )
<<<<<<< HEAD
}
=======
}
>>>>>>> 7dee989 (add testimonal and add time zone)
>>>>>>> d623f57 (add testimonal and add time zone)
