"use client";
import { useEffect, useState } from "react";

function useCountUp(target, duration = 1200, delay = 300, repeatDelay = 5000) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let raf;
    let startTime;

    const easeOut = (t) => 1 - Math.pow(1 - t, 3); // cubic ease-out

    const animate = (time) => {
      if (!startTime) startTime = time;
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOut(progress);
      setValue(Math.floor(eased * target));

      if (progress < 1) {
        raf = requestAnimationFrame(animate);
      } else {
        // wait and restart
        setTimeout(() => {
          startTime = null;
          raf = requestAnimationFrame(animate);
        }, repeatDelay);
      }
    };

    const timer = setTimeout(() => {
      raf = requestAnimationFrame(animate);
    }, delay);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [target, duration, delay, repeatDelay]);

  return value;
}

function CountUp({ target, suffix = "" }) {
  const value = useCountUp(target);
  return (
    <span>
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function TequilaFacts() {
  return (
    <section className="py-20 bg-facts">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Section */}
        <div>
          <h2 className="text-3xl md:text-8xl font-bold mb-4">Tequila facts</h2>
          <p className="text-gray-600 text-lg">By the taste, by the numbers</p>
        </div>

        {/* Right Section - Stats */}
        <div className="grid grid-cols-2 gap-10 text-center md:text-left">
          <div>
            <h3 className="text-4xl font-bold">
              <CountUp target={750} />
            </h3>
            <p className="text-sm mt-2 text-gray-600">Memories made</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold">
              <CountUp target={40} suffix="%" />
            </h3>
            <p className="text-sm mt-2 text-gray-600">Alc by vol</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold">
              <CountUp target={10000} suffix="+" />
            </h3>
            <p className="text-sm mt-2 text-gray-600">Shots taken</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold">
              {/* You can still keep the SVG or replace with a CountUp */}
              <svg
                width="67"
                height="33"
                viewBox="0 0 67 33"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M61.2725 16.7324C61.2723 10.4525 56.1608 5.3418 49.8809 5.3418C48.7197 5.34192 47.3602 5.8367 45.8633 6.78223C44.3834 7.71704 42.8921 9.01405 41.499 10.4277C39.2314 12.729 37.3225 15.2384 36.251 16.7324C37.3229 18.2267 39.2321 20.7366 41.5 23.0381C42.893 24.4517 44.3835 25.7488 45.8633 26.6836C47.3602 27.6291 48.7198 28.1239 49.8809 28.124C56.1609 28.124 61.2725 23.0125 61.2725 16.7324ZM5.3418 16.7627C5.3418 23.0427 10.4525 28.1541 16.7324 28.1543C17.8936 28.1543 19.253 27.6595 20.75 26.7139C22.2299 25.779 23.7211 24.4822 25.1143 23.0684C27.3819 20.767 29.2903 18.257 30.3623 16.7627C29.2903 15.2683 27.3816 12.7591 25.1143 10.458C23.7211 9.0442 22.2299 7.74732 20.75 6.8125C19.253 5.86689 17.8936 5.37207 16.7324 5.37207C10.4526 5.37224 5.34203 10.4829 5.3418 16.7627ZM66.1143 16.7324C66.1143 25.6841 58.8326 32.9658 49.8809 32.9658C47.8384 32.9657 45.8473 32.2389 44.0322 31.2031C42.21 30.1633 40.4782 28.7624 38.9277 27.29C36.647 25.1243 34.6838 22.7308 33.3184 20.9258C31.9574 22.7269 29.9961 25.1224 27.7148 27.293C26.1615 28.7709 24.4257 30.1795 22.5986 31.2246C20.7788 32.2656 18.7811 32.9961 16.7324 32.9961C7.78084 32.9959 0.5 25.7143 0.5 16.7627C0.500237 7.81128 7.78099 0.530442 16.7324 0.530273C18.775 0.530273 20.7668 1.25712 22.582 2.29297C24.4043 3.33287 26.136 4.73372 27.6865 6.20605C29.9669 8.37146 31.9296 10.7644 33.2949 12.5693C34.6559 10.7681 36.6181 8.37275 38.8994 6.20215C40.4527 4.72425 42.1886 3.31657 44.0156 2.27148C45.8353 1.23061 47.8324 0.500106 49.8809 0.5C58.8325 0.5 66.1141 7.78084 66.1143 16.7324Z"
                  fill="#1A1A1A"
                />
              </svg>
            </h3>
            <p className="text-sm mt-2 text-gray-600">Memories made</p>
          </div>
        </div>
      </div>
    </section>
  );
}
