

'use client'
import { Swiper, SwiperSlide,useSwiper } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { ArrowLeftOutlined,ArrowRightOutlined } from "@ant-design/icons";



const swiperOptions = {
    // modules: [Autoplay, Pagination, Navigation],
    slidesPerView: 5,
    spaceBetween: 30,
    autoplay: {
        // delay: 60000,
        delay: 2500,

        disableOnInteraction: false,
    },
    loop: false,

    // Navigation
    pagination: {
        clickable: false
      },
      navigation: {
        nextEl: ".next-slide",
        prevEl: ".prev-slide"
      },
      

    breakpoints: {
        320: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        575: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        767: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        991: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        1199: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
        1350: {
            slidesPerView: 5,
            spaceBetween: 30,
        },
    }
}

const swiperOptionsMobile = {
    modules: [Autoplay, Pagination, Navigation],
    slidesPerView: 1,
    spaceBetween: 30,
    autoplay: {
        // delay: 60000,
        delay: 2000,

        disableOnInteraction: false,
    },
    loop: false,

    // Navigation
    pagination: {
        clickable: true
      },
      navigation: {
        nextEl: ".next-slide",
        prevEl: ".prev-slide"
      },
      

    breakpoints: {
        320: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        575: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        767: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        991: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        1199: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
        1350: {
            slidesPerView: 5,
            spaceBetween: 30,
        },
    }
}
export default function Testimonial2() {
    const swiper = useSwiper();

    return (
        <>

            <div className="testimonial2-scetion-area ">
                {/* <img src="/assets/images/elementor/elementor8.png" alt="" className="elementor-5 aniamtion-key-1" /> */}
                <div className="container">
                    {/* <div className="row">
                        <div className="col-lg-12" data-aos="fade-down" data-aos-duration={800}>
                            <div className="testimonial2-header text-center margin-b60">
                                <span className="maximum font-outfit font-16 lineh-16 color-12 weight-500 margin-b20 d-inline-block">Our
                                    Clients</span>
                            </div>
                        </div>
                    </div> */}
                    <div className="row clinet-desktop">
                     {/* <div className="col-lg-1 testomoniaBtn">
                     <button type="button" class="btn btn-default btn-sm prev-slide testomoniaPrvBtn"> <ArrowLeftOutlined /></button>
                     </div> */}
                     <div className="col-lg-12" data-aos="fade-down" data-aos-duration={1200}>
                            <Swiper {...swiperOptions} className="testomonial2-carousel-area owl-carousel mySwiper row">
                          
                                <SwiperSlide className="testimonial-autor-area col-sm-12" style={{width:'340.2px'}}>
                                    <div className="qutio1  clinet_logo" style={{
                                        width:'94px'}}>
                                        <img src="/assets/images/clients/3470healthcare.png" alt="" style={{width:'100%'}}/>
                                    </div>                                 
                                </SwiperSlide>
                                <SwiperSlide className="testimonial-autor-area col-sm-12" style={{width:'340.2px'}}>
                                    <div className="qutio1 margin-b clinet_logo" style={{
                                        width:'70px'}}>
                                        <img src="/assets/images/clients/alpine_pro.png" alt="" />
                                    </div>                                 
                                </SwiperSlide>
                                {/* <SwiperSlide className="testimonial-autor-area col-sm-12">
                                    <div className="qutio1 margin-b clinet_logo" style={{
                                        width:'158px'}}>
                                        <img src="/assets/images/clients/clientlogo.png" alt=""  style={{width:'100%'}}/>
                                    </div>                                 
                                </SwiperSlide> */}
                                <SwiperSlide className="testimonial-autor-area col-sm-12" style={{width:'340.2px'}}>
                                    <div className="qutio1 margin-b clinet_logo" style={{
                                        width:'122px'}}>
                                        <img src="/assets/images/clients/healthmedpro.png" alt=""  style={{width:'100%'}}/>
                                    </div>                                 
                                </SwiperSlide>
                                <SwiperSlide className="testimonial-autor-area col-sm-12" style={{width:'340.2px'}}>
                                    <div className="qutio1 margin-b clinet_logo" style={{
                                        width:'70px'}}>
                                        <img src="/assets/images/clients/tbd.png" alt="" />
                                    </div>                                 
                                </SwiperSlide>                             
                            </Swiper>
                        </div>
                     {/* <div className="col-lg-1 testomoniaBtn">
                     <button type="button" class="btn btn-default btn-sm next-slide testomoniaPrvBtn"><ArrowRightOutlined /></button>

                     </div> */}
                      
                    </div>
                    <div className="row clinet-mobile">
                     {/* <div className="col-lg-1 testomoniaBtn">
                     <button type="button" class="btn btn-default btn-sm prev-slide testomoniaPrvBtn"> <ArrowLeftOutlined /></button>
                     </div> */}
                     <div className="col-lg-12" data-aos="fade-down" data-aos-duration={1200}>
                            <Swiper {...swiperOptionsMobile} className="testomonial2-carousel-area owl-carousel mySwiper row">
                          
                                <SwiperSlide className="testimonial-autor-area col-sm-12" style={{width:'340.2px'}}>
                                    <div className="qutio1 margin-b clinet_logo">
                                        <img src="/assets/images/clients/3470healthcare.png" alt="" />
                                    </div>                                 
                                </SwiperSlide>
                                <SwiperSlide className="testimonial-autor-area col-sm-12" style={{width:'340.2px'}}>
                                    <div className="qutio1 margin-b clinet_logo">
                                        <img src="/assets/images/clients/alpine_pro.png" alt="" />
                                    </div>                                 
                                </SwiperSlide>
                                <SwiperSlide className="testimonial-autor-area col-sm-12" style={{width:'340.2px',}}>
                                    <div className="qutio1 margin-b clinet_logo">
                                        <img src="/assets/images/clients/clientlogo.png" alt="" />
                                    </div>                                 
                                </SwiperSlide>
                                <SwiperSlide className="testimonial-autor-area col-sm-12 clinet-mobile-logo" style={{width:'340.2px',marginTop:"90px"}}>
                                    <div className="qutio1 margin-b clinet_logo">
                                        <img src="/assets/images/clients/healthmedpro.png" alt="" />
                                    </div>                                 
                                </SwiperSlide>
                                <SwiperSlide className="testimonial-autor-area col-sm-12 clinet-mobile-logo" style={{width:'340.2px',marginTop:"90px"}}>
                                    <div className="qutio1 margin-b clinet_logo">
                                        <img src="/assets/images/clients/tbd.png" alt="" />
                                    </div>                                 
                                </SwiperSlide>                             
                            </Swiper>
                        </div>
                     {/* <div className="col-lg-1 testomoniaBtn">
                     <button type="button" class="btn btn-default btn-sm next-slide testomoniaPrvBtn"><ArrowRightOutlined /></button>

                     </div> */}
                      
                    </div>
                </div>
                {/* <img src="/assets/images/elementor/elementor11.png" alt="" className="elementor-11" /> */}
            </div>
        </>
    )
}
