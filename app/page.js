
import Layout from "@/components/layout/Layout"
import Link from "next/link";
import Welcome from "./home/page"
import GoogleAnalytics from '../util/GoogleAnalytics';

export default function Home() {

    return (
        <>
         <GoogleAnalytics />
           <Welcome/>
        </>
    )
}