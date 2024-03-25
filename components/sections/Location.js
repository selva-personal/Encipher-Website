
"use client";
import GoogleMapReact from 'google-map-react';
import { GoogleMap, Marker, useLoadScript } from "@react-google-maps/api";
import { useMemo } from "react";

const AnyReactComponent = ({ text }) => <div>{text}</div>;
export default function Location() {

    const { isLoaded } = useLoadScript({
        googleMapsApiKey: "AIzaSyAOylHI8qbd_T0P-twsgmuPrEIgnoCBAUI",
      });
      const center = useMemo(() => ({ lat: 18.52043, lng: 73.856743 }), []);

    const defaultProps = {
        center: {
          lat: 10.99835602,
          lng: 77.01502627
        },
        zoom: 11
      };

  return (
    <>
      <div className="counter2-section-area">
        <img loading="lazy"
          src="/assets/images/icons2/line3.png"
          alt=""
          className="elementor-10"
        />
        <div className="container ">
          <div className="row">
         
                <div className="col-lg-12 margin-t60"  data-aos="zoom-in"
              data-aos-duration={800}>
                  <div className="map-section-area">
                    <div className="mapouter">
                      <div className="gmap_canvas">
               
        {/* <GoogleMap
          mapContainerClassName="map-container"
          center={center}
          zoom={10}
        /> */}
                        
                       <div style={{ height: '100vh', width: '100%' }}>
      <GoogleMapReact
        bootstrapURLKeys={{ key: "AIzaSyAOylHI8qbd_T0P-twsgmuPrEIgnoCBAUI" }}
        defaultCenter={defaultProps.center}
        defaultZoom={defaultProps.zoom}
      >
        <AnyReactComponent
          lat={59.955413}
          lng={30.337844}
          text="My Marker"
        />
      </GoogleMapReact>
    </div> 
                        {/* <iframe
                          className="gmap_iframe"
                           src="https://www.google.com/maps/place/Encipher+Health/@12.4455562,80.499449,8.07z/data=!4m14!1m7!3m6!1s0x3a525dc501d68601:0xb59cc36e10278386!2sEncipher+Health!8m2!3d12.9445615!4d80.2384494!16s%2Fg%2F11vs27w701!3m5!1s0x3a525dc501d68601:0xb59cc36e10278386!8m2!3d12.9445615!4d80.2384494!16s%2Fg%2F11vs27w701?entry=ttu"
                         
                        ></iframe> */}
                      </div>
                    </div>
                  </div>
                </div>
          </div>
        </div>
        <img loading="lazy"
          src="/assets/images/icons2/halfcircle.png"
          alt=""
          className="elementor-3 aniamtion-key-2"
        />
      </div>
    </>
  );
}
