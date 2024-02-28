
"use client"
import React, { useState } from 'react';
import { Button, Modal } from 'antd';
import Link from 'next/link';
import styles from "./style.module.css";
const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const showModal = () => {
    setIsModalOpen(true);
  };
  const handleOk = () => {
    setIsModalOpen(false);
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };
  return (
    <>
     
<Link 
href="/mailmodal"
>

  <Button type="primary" onClick={showModal}>
    Open Modal
  </Button>
</Link>
      <Modal  open={isModalOpen}
      
      
    //   onOk={handleOk} onCancel={handleCancel}
      
      >




        <div className={styles.mainContent}>
           <div className={styles.mainContent2}>

<div className={styles.topheadings}>Encipher Health</div>
<div className={styles.schedules}>
    <div className={styles.tickimage}><img  src="/assets/images/icons1/images.png"/></div>
    <div className={styles.contentschedules}><p>You are scheduled</p></div>
</div>
<div ><p>A calendar invitation has been sent to your email address.</p></div>
<div className={styles.cardsitem}>
    <div className={styles.medicodiodtyle}>MEDICODIO, AI-Powered Medical Coding <span>Consultation</span></div>
    <div>
        <div className={styles.fonticons}></div>
        <div>MediCodio</div>

    </div>
    <div>
        <div></div>
        <div>5:00pm - 5:30pm, Thursday, February 29, 2024</div>

    </div>
    <div>
        <div></div>
        <div>India Standard Time</div>

    </div>
</div>
           </div>
        </div>
      </Modal>
    </>
  );
};
export default App;