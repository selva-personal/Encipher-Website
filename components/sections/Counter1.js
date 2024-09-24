import React, { useEffect, useRef, useState } from "react";

export default function Counter1() {
  const [count, setCount] = useState(0);
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);
  const [count3, setCount3] = useState(0);

  const targetCount = 98;
  const targetCount1 = 10;
  const targetCount2 = 300;
  const targetCount3 = 70;

  const increment = Math.ceil(targetCount / 100); // Adjust the increment value as needed
  const increment1 = Math.ceil(targetCount1 / 100);
  const increment2 = Math.ceil(targetCount2 / 100);
  const increment3 = Math.ceil(targetCount3 / 100);

  const counterRef = useRef(null);

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: "0px",
      threshold: 0.5,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          startCountAnimation();
          observer.unobserve(entry.target);
        }
      });
    }, options);

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => {
      if (counterRef.current) {
        observer.unobserve(counterRef.current);
      }
    };
  }, []);

  const startCountAnimation = () => {
    const interval = setInterval(() => {
      if (count < targetCount) {
        setCount((prevCount) => {
          const nextCount = prevCount + increment;
          return nextCount > targetCount ? targetCount : nextCount;
        });
      } else {
        clearInterval(interval);
      }
    }, 20);
    const interval1 = setInterval(() => {
      if (count1 < targetCount1) {
        setCount1((prevCount) => {
          const nextCount = prevCount + increment1;
          return nextCount > targetCount1 ? targetCount1 : nextCount;
        });
      } else {
        clearInterval(interval1);
      }
    }, 20);
    const interval2 = setInterval(() => {
      if (count2 < targetCount2) {
        setCount2((prevCount) => {
          const nextCount = prevCount + increment2;
          return nextCount > targetCount2 ? targetCount2 : nextCount;
        });
      } else {
        clearInterval(interval2);
      }
    }, 20);
    const interval3 = setInterval(() => {
      if (count3 < targetCount3) {
        setCount3((prevCount) => {
          const nextCount = prevCount + increment3;
          return nextCount > targetCount3 ? targetCount3 : nextCount;
        });
      } else {
        clearInterval(interval3);
      }
    }, 20);
  };

  return (
    <div className="counter2-section-area">
      <div className="container ">
        <div className="row" ref={counterRef}>
          <div
            className="col-lg-3 col-md-6"
            data-aos="zoom-in"
            data-aos-duration={800}
            ref={counterRef}
          >
            <div
              className="countre2-boxarea text-center"
              style={{
                borderRadius: "20px",
                boxShadow: "rgba(0, 0, 0, 0.15) 1.95px 1.95px 2.6px",
              }}
            >
              <div className="counter-box">
                <h1 className="font-outfit font-44 lineh-52 color-17 weight-600">
                  {/* <CounterUp count={95} />  */}
                  <span>{count}%</span>
                </h1>
                <p className="font-outfit font-20 lineh-16 color-15 weight-400 margin-t">
                  Accuracy
                </p>
              </div>
            </div>
          </div>
          <div
            className="col-lg-3 col-md-6"
            data-aos="zoom-in"
            data-aos-duration={1000}
            ref={counterRef}
          >
            <div
              className="countre2-boxarea text-center"
              style={{
                borderRadius: "20px",
                boxShadow: "rgba(0, 0, 0, 0.15) 1.95px 1.95px 2.6px",
              }}
            >
              <div className="counter-box">
                <h1 className="font-outfit font-44 lineh-52 color-17 weight-600">
                  {/* <CounterUp count={10} /> */}
                  <span>{count1}X</span>
                </h1>
                <p className="font-outfit font-20 lineh-16 color-15 weight-400 margin-t">
                  Faster
                </p>
              </div>
            </div>
          </div>
          <div
            className="col-lg-3 col-md-6"
            data-aos="zoom-in"
            data-aos-duration={1200}
            ref={counterRef}
          >
            <div
              className="countre2-boxarea text-center"
              style={{
                borderRadius: "20px",
                boxShadow: "rgba(0, 0, 0, 0.15) 1.95px 1.95px 2.6px",
              }}
            >
              <div className="counter-box">
                <h1 className="font-outfit font-44 lineh-52 color-17 weight-600">
                  {/* <CounterUp count={300} /> */}
                  <span>{count2}%</span>
                </h1>
                <p className="font-outfit font-20 lineh-16 color-15 weight-400 margin-t">
                  Increase in the productivity
                </p>
              </div>
            </div>
          </div>
          <div
            className="col-lg-3 col-md-6"
            data-aos="zoom-in"
            data-aos-duration={1400}
            ref={counterRef}
          >
            <div
              className="countre2-boxarea text-center"
              style={{
                borderRadius: "20px",
                boxShadow: "rgba(0, 0, 0, 0.15) 1.95px 1.95px 2.6px",
              }}
            >
              <div className="counter-box">
                <h1 className="font-outfit font-44 lineh-52 color-17 weight-600">
                  {/* <CounterUp count={70} /> */}
                  <span>{count3}%</span>
                </h1>
                <p className="font-outfit font-20 lineh-16 color-15 weight-400 margin-t">
                  Gaps and Care Revealed
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
