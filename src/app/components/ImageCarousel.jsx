"use client";
import { useEffect, useRef } from "react";

export default function ImageCarousel() {
  const images = [
    { id: 1, src: "/images/i1.png" },
    { id: 2, src: "/images/i2.png" },
    { id: 3, src: "/images/i3.png" },
    { id: 4, src: "/images/i4.png" },
    { id: 5, src: "/images/i1.png" },
    { id: 6, src: "/images/i2.png" },
    { id: 7, src: "/images/i3.png" },
    { id: 8, src: "/images/i4.png" },
  ];

  const trackRef = useRef(null);

  useEffect(() => {
    let animation;
    const track = trackRef.current;
    let pos = 0;

    const step = () => {
      pos -= 1; // speed
      // Reset once a full set has scrolled away
      if (Math.abs(pos) >= track.scrollWidth / 2) {
        pos = 0;
      }
      track.style.transform = `translateX(${pos}px)`;
      animation = requestAnimationFrame(step);
    };

    animation = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animation);
  }, []);

  // two sets rendered (no manual reset needed)
  const doubled = [...images, ...images];

  return (
    <div className="w-full overflow-hidden py-10">
      <div
        ref={trackRef}
        className="flex items-center gap-6 w-max"
        style={{ willChange: "transform" }}
      >
        {doubled.map((img, idx) => {
          const cycle = idx % 4;
          let variant =
            cycle === 0 ? "peek" :
            cycle === 1 ? "big" :
            cycle === 2 ? "center" :
            cycle === 3 ? "big" : "peek";

          return <Card key={idx} variant={variant} src={img.src} />;
        })}
      </div>
    </div>
  );
}

function Card({ variant, src }) {
  const map = {
    peek: "basis-[6%] h-[570px]",
    big: "basis-[6%] h-[450px]",
    center: "basis-[6%] h-[570px]",
  };

  return (
    <div
      className={`flex-shrink-0 ${map[variant]}
        rounded-4xl bg-gray-200 flex items-center justify-center
        transition-all duration-700 overflow-hidden`}
    >
      <img
        src={src}
        alt=""
        className="w-full h-full object-cover"
      />
    </div>
  );
}
