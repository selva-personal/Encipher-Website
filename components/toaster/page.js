import React, { useEffect } from "react";
import styles from "./styles.module.css";

const Toaster = ({ open, setOpen, message, condition }) => {
  useEffect(() => {
    setTimeout(() => {
    //   setOpen(false);
    }, 1000);
  }, [open]);

  return (
    <>
      {open ? (
        <>
          {condition == "SUCCESS" ?
          <div
            className={`${styles.toasterGrid_cust} ${styles.sucToaster_Gre}`}
          >
            <h5 className="font-outfit">Success</h5>
            <p className="font-outfit">{message}</p>
          </div> :condition == "FAILURE" ?
          <div
            className={`${styles.toasterGrid_cust} ${styles.warnToaster_red}`}
          >
            <h5 className="font-outfit">Error</h5>
            <p className="font-outfit">{message}</p>
          </div>:null}
        </>
      ) : null}
    </>
  );
};

export default Toaster;
