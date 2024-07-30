"use client";
import React, { useEffect, useState } from "react";
import styles from "./styles.module.css";
import { usePathname } from "next/navigation";

const Toaster = ({ open }) => {
  const [eventsOpen, setEventsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (pathname == "/") {
      setEventsOpen(true);
    }
  }, [open]);

  return (
    <>
      {eventsOpen && (
        <div
          className={`toasterGrid_cust ${styles.toasterGrid_cust} ${styles.sucToaster_Gre}`}
        >
          <img
            loading="lazy"
            onClick={() => setEventsOpen(false)}
            className={styles.close_icon}
            src="/assets/images/events/cancel.png"
            alt="noImage"
          />
          <img
            loading="lazy"
            src="/assets/images/events/events_demo.png"
            alt="noImage"
          />
        </div>
      )}
    </>
  );
};

export default Toaster;
