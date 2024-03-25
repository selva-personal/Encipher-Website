"use client";
import React, { useEffect, useState } from "react";
import styles from "./styles.module.css";
import { usePathname } from 'next/navigation';
import Lottie from "lottie-react";
import welcomeSparkle from "../../public/assets/animation/spark_2.json"


const Toaster = ({ open, setOpen, message, condition }) => {
  const [eventsOpen ,setEventsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if(pathname == "/" ){
      setEventsOpen(true)
    }

    // setTimeout(() => {
    //   setOpen(false);
    // }, 3000);
  }, [open]);

  return (
    // <>
    //   {open ? (
    //     <>
    //       {condition == "SUCCESS" ?
    //       <div
    //         className={`${styles.toasterGrid_cust} ${styles.sucToaster_Gre}`}
    //       >
    //         <h5 className="font-outfit">Success</h5>
    //         <p className="font-outfit">{message}</p>
    //       </div> :condition == "FAILURE" ?
    //       <div
    //         className={`${styles.toasterGrid_cust} ${styles.warnToaster_red}`}
    //       >
    //         <h5 className="font-outfit">Error</h5>
    //         <p className="font-outfit">{message}</p>
    //       </div>:null}
    //     </>
    //   ) : null}
    // </>
    <>
     {eventsOpen &&
     
        <div
          className={`toasterGrid_cust ${styles.toasterGrid_cust} ${styles.sucToaster_Gre}`}
        >
         
           <img loading="lazy" onClick={()=> setEventsOpen(false)} className={styles.close_icon} src="/assets/images/events/cancel.png" alt="" />
           <img loading="lazy" src="/assets/images/events/events_demo.png" alt="" />
           {/* <div className="events_lottifile">
          <Lottie animationData={welcomeSparkle} loop={true} />
          </div> */}
        </div>}
      </>
  );
};

export default Toaster;
