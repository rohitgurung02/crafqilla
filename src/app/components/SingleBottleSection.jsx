const features = [
  {
    title: "Quality first",
    desc: "From our beautiful smooth bottle to the clarity of great tequila, this product and every element is made to your delight with 100% agave, top-shelf taste.",
    icon: "/icons/quality.svg", 
  },
  {
    title: "Free shipping",
    desc: "Fast, free shipping on every order. No hidden handling costs. Just add to cart, and you’ll have a personalized bottle delivered straight to your door.",
    icon: "/icons/shipping.svg",
  },
  {
    title: "Customer focused",
    desc: "Our creative process helps us see and treat every bottle like the first. We're here for sharing joy — reach out via email or our customer service to contact us.",
    icon: "/icons/customer.svg",
  },
];

export default function SingleBottleSection() {
  return (
    <section className="py-20 px-6 text-center max-w-7xl mx-auto">
       <div className="w-full flex justify-center mb-12">
       <h1 className="text-4xl md:text-8xl font-bold leading-tight max-w-4xl">
        Let’s make a great tequila, one bottle at a time
      </h1>
</div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((item, idx) => (
          <div
            key={idx}
            className="bg-white border  border-gray-100 rounded-xl p-8 shadow-sm text-center hover:shadow-md transition"
          >
            {/* SVG Icon */}
            <div className="mb-4 flex justify-center">
              <img
                src={item.icon}
                alt={item.title}
                className="w-25 h-25 object-contain"
              />
            </div>

            {/* Title */}
            <h3 className="font-semibold text-lg">{item.title}</h3>

            {/* Description */}
            <p className="text-sm text-gray-600 mt-3">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
