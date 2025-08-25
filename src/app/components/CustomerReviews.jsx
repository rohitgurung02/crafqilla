"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Courtney C.",
    stars: 5,
    date: "3 days ago",
    headline: "Love the tequila, so classy",
    text: "It was so easy to upload the picture and set up my premium tequila brand, yay!",
  },
  {
    name: "Sam A.",
    stars: 5,
    date: "2 weeks ago",
    headline: "My friends screamed, perfection!",
    text: "Super smooth process from start to finish. Looked better than I even expected!",
  },
  {
    name: "Dennise M.",
    stars: 5,
    date: "3 months ago",
    headline: "Fast delivery, flawless bottle!",
    text: "Didn’t expect much, but it turned out amazing premium look and fast shipping!",
  },
  {
    name: "Alex P.",
    stars: 5,
    date: "1 month ago",
    headline: "Perfect gift idea!",
    text: "Bought one for my friend’s birthday and it was the star of the party.",
  },
];

export default function CustomerReviews() {
  const [index, setIndex] = useState(0);

  const next = () => {
    if (index < testimonials.length - 3) setIndex(index + 1);
  };

  const prev = () => {
    if (index > 0) setIndex(index - 1);
  };

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto relative">
      <h2 className="text-2xl md:text-5xl font-bold text-center mb-12">
        See what our customers are saying
      </h2>

      <div className="relative">
        {/* Slides container */}
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 p-2"
            style={{ transform: `translateX(-${index * (100 / 3)}%)` }}
          >
            {testimonials.map((review, idx) => (
              <div
                key={idx}
                className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 px-3"
              >
                <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6 h-full flex flex-col justify-between">
                  <div className="text-center">
                    <h3 className="font-semibold">{review.name}</h3>
                    <div className="flex justify-center gap-1 text-yellow-400 my-2">
                      {Array.from({ length: review.stars }).map((_, i) => (
                        <span key={i}>★</span>
                      ))}
                    </div>
                    <p className="text-xs text-gray-500">{review.date}</p>
                  </div>
                  <div className="mt-4 text-center">
                    <p className="font-bold mb-2">{review.headline}</p>
                    <p className="text-sm text-gray-600">{review.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Left arrow */}
        <button
          onClick={prev}
          disabled={index === 0}
          className="absolute -left-10 top-1/2 -translate-y-1/2 bg-white border border-gray-200 rounded-full p-2 shadow hover:bg-gray-50 disabled:opacity-30"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Right arrow */}
        <button
          onClick={next}
          disabled={index >= testimonials.length - 3}
          className="absolute -right-10 top-1/2 -translate-y-1/2 bg-white border border-gray-200 rounded-full p-2 shadow hover:bg-gray-50 disabled:opacity-30"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}
