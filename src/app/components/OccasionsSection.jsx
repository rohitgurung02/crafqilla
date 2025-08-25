"use client";
 
import { useState, useEffect } from "react";
 
const occasions = [
  { title: "Weddings", description: "Valentine's day, mother's/father's day, thank you, retirement", color: "#24C4E6", image: "/homepage/i1.png" },
  { title: "Business", description: "Real estate closings, client gifts, employee recognition, product launches", color: "#FF596D", image: "/homepage/i2.png" },
  { title: "Favorites", description: "Pets, besties, you, just because, family", color: "#879AFF", image: "/homepage/i3.png" },
  { title: "Parties", description: "Bachelor/bachelorette, girls/boys night out, vacation, dinner parties", color: "#00CA72", image: "/homepage/i4.png" },
  { title: "Birthday", description: "Celebrate special days with personalized tequila bottles", color: "#FF9E6D", image: "/homepage/i2.png" },
  { title: "Engagement", description: "Memorable gifts for your special moment of commitment", color: "#C4A5FF", image: "/homepage/i3.png" },
  { title: "Baby Shower", description: "Celebrate upcoming arrivals with custom drinks", color: "#4CD97B", image: "/homepage/i4.png" }
];
 
export default function OccasionsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(4);
 
  // Responsive
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setCardsToShow(1);
      } else if (window.innerWidth < 1024) {
        setCardsToShow(2);
      } else {
        setCardsToShow(4);
      }
    };
 
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
 
  // Autoplay every 3s
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const maxIndex = occasions.length - cardsToShow;
        return prev >= maxIndex ? 0 : prev + 1;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, [cardsToShow]);
 
  return (
    <section className="w-full py-16 px-4 text-center relative overflow-hidden">
      <h2 className="text-5xl font-bold mb-4">Personalized tequila for any occasion</h2>
      <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto">
        Whatever the reason, make it yours. Fit to tequila, made personal.
      </p>
 
      <div className="overflow-hidden w-full">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * (100 / cardsToShow)}%)` }}
        >
          {occasions.map((item, idx) => (
            <div
              key={idx}
              className="flex-shrink-0 px-3"
              style={{ width: `${100 / cardsToShow}%` }}
            >
              <div
                className="p-8 rounded-xl h-[500px] flex flex-col items-center justify-between transition-all duration-300"
                style={{ backgroundColor: item.color }}
              >
                <div className="w-full text-center space-y-4">
                  <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                  <p className="text-white/90 text-base leading-relaxed">{item.description}</p>
                </div>
                <div className="w-full flex justify-center items-end flex-grow mt-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="max-h-60 object-contain drop-shadow-2xl"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
 <div className="w-full flex justify-center">
      <button className="mt-15 bg-indigo-600 hover:bg-indigo-700 text-white w-75 py-4 rounded-full text-sm font-medium transition flex items-center gap-3 justify-center">
    CREATE MY BOTTLE <svg width="28" height="15" viewBox="0 0 28 15" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M27.8149 6.58599L21.4515 0.222445C21.2229 -0.0444798 20.8211 -0.0755963 20.5542 0.153048C20.2873 0.381638 20.2562 0.783365 20.4848 1.05029C20.5061 1.07517 20.5293 1.09841 20.5542 1.11969L25.8295 6.40142H0.636333C0.284917 6.40142 0 6.68634 0 7.03781C0 7.38928 0.284917 7.67414 0.636333 7.67414H25.8295L20.5542 12.9495C20.2873 13.1781 20.2562 13.5798 20.4848 13.8467C20.7135 14.1136 21.1151 14.1448 21.3821 13.9161C21.4069 13.8948 21.4302 13.8716 21.4515 13.8467L27.815 7.48318C28.0617 7.23506 28.0617 6.83421 27.8149 6.58599Z" fill="white"/>
</svg>
  </button>
  </div>
    </section>
  );
}
 